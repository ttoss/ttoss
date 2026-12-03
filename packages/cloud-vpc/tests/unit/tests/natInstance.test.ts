import { createVpcTemplate } from 'src/index';

const cidrBlock = '10.3.0.0/18';

const decodeUserData = (userData: { 'Fn::Base64': string }) => {
  return userData['Fn::Base64'];
};

test('without natInstance, the template has no NAT resource and no default route on the private subnets', () => {
  const template = createVpcTemplate({ cidrBlock });

  expect(
    Object.keys(template.Resources).filter((key) => {
      return key.startsWith('Nat') || key === 'PrivateRoute';
    })
  ).toEqual([]);
  expect(template.Outputs).not.toHaveProperty('NatPublicIp');
});

test('natInstance routes the private subnets to the internet through a t4g.nano behind an Elastic IP', () => {
  const template = createVpcTemplate({ cidrBlock, natInstance: true });
  const { Resources, Outputs } = template;

  expect(Resources.NatInstance).toMatchObject({
    Type: 'AWS::EC2::Instance',
    Properties: {
      ImageId:
        '{{resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-arm64}}',
      InstanceType: 't4g.nano',
      SubnetId: { Ref: 'PublicSubnet1' },
      SecurityGroupIds: [{ Ref: 'NatSecurityGroup' }],
      SourceDestCheck: false,
    },
  });

  expect(Resources.PrivateRoute).toEqual({
    Type: 'AWS::EC2::Route',
    Properties: {
      DestinationCidrBlock: '0.0.0.0/0',
      InstanceId: { Ref: 'NatInstance' },
      RouteTableId: { Ref: 'PrivateRouteTable' },
    },
  });

  expect(Resources.NatEip).toMatchObject({
    Type: 'AWS::EC2::EIP',
    Properties: { Domain: 'vpc' },
  });
  expect(Resources.NatEipAssociation).toEqual({
    Type: 'AWS::EC2::EIPAssociation',
    Properties: {
      AllocationId: { 'Fn::GetAtt': ['NatEip', 'AllocationId'] },
      InstanceId: { Ref: 'NatInstance' },
    },
  });

  expect(Outputs).toMatchObject({
    NatPublicIp: { Value: { Ref: 'NatEip' } },
    NatInstanceId: { Value: { Ref: 'NatInstance' } },
  });
});

test('the Elastic IP is not tied to the instance, so replacing the instance keeps the address', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  expect(JSON.stringify(Resources.NatEip)).not.toContain('NatInstance');
});

test('the NAT instance accepts traffic only from the VPC', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  expect(Resources.NatSecurityGroup).toMatchObject({
    Type: 'AWS::EC2::SecurityGroup',
    Properties: {
      VpcId: { Ref: 'Vpc' },
      SecurityGroupIngress: [{ IpProtocol: '-1', CidrIp: cidrBlock }],
    },
  });
});

test('the user data turns on IP forwarding and masquerades outbound traffic', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  const userData = decodeUserData(Resources.NatInstance.Properties?.UserData);

  expect(userData.startsWith('#!/bin/bash\n')).toBe(true);
  expect(userData).toContain('net.ipv4.ip_forward = 1');
  expect(userData).toContain('-j MASQUERADE');
  expect(userData).toContain('iptables-save > /etc/sysconfig/iptables');
});

test('a swap file covers the package install on an instance with little memory, and is removed after it', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  const userData = decodeUserData(Resources.NatInstance.Properties?.UserData);

  const swapon = userData.indexOf('swapon /swapfile');
  const install = userData.indexOf('dnf install -y iptables-services');
  const swapoff = userData.indexOf('swapoff /swapfile');

  expect(swapon).toBeGreaterThan(-1);
  expect(swapon).toBeLessThan(install);
  expect(swapoff).toBeGreaterThan(install);
  expect(userData).toContain('rm -f /swapfile');
});

test('the user data retries the package install and reports its outcome on the console', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  const userData = decodeUserData(Resources.NatInstance.Properties?.UserData);

  expect(userData).toMatch(
    /for attempt in .*\n {2}dnf install -y iptables-services && break/
  );
  expect(userData).toContain('rpm -q iptables-services');
  expect(userData).toContain('NAT_INSTANCE_""FAILED line $LINENO');
  expect(userData).not.toContain('NAT_INSTANCE_FAILED');
  expect(
    userData.trimEnd().endsWith('echo NAT_INSTANCE_READY > /dev/console')
  ).toBe(true);
});

test('status check failures recover or reboot the instance', () => {
  const { Resources } = createVpcTemplate({ cidrBlock, natInstance: true });

  expect(Resources.NatInstanceRecoverAlarm).toMatchObject({
    Type: 'AWS::CloudWatch::Alarm',
    Properties: {
      MetricName: 'StatusCheckFailed_System',
      Dimensions: [{ Name: 'InstanceId', Value: { Ref: 'NatInstance' } }],
      AlarmActions: [
        { 'Fn::Sub': 'arn:aws:automate:${AWS::Region}:ec2:recover' },
      ],
    },
  });
  expect(Resources.NatInstanceRebootAlarm).toMatchObject({
    Type: 'AWS::CloudWatch::Alarm',
    Properties: {
      MetricName: 'StatusCheckFailed_Instance',
      AlarmActions: [
        { 'Fn::Sub': 'arn:aws:automate:${AWS::Region}:ec2:reboot' },
      ],
    },
  });
});

test.each([
  ['t4g.micro', 'arm64'],
  ['c7gn.medium', 'arm64'],
  ['m6gd.large', 'arm64'],
  ['t3.micro', 'x86_64'],
  ['c5n.large', 'x86_64'],
  ['g5.xlarge', 'x86_64'],
  ['m7i-flex.large', 'x86_64'],
])(
  'instance type %s boots the %s Amazon Linux 2023 image',
  (instanceType, architecture) => {
    const { Resources } = createVpcTemplate({
      cidrBlock,
      natInstance: { instanceType },
    });

    expect(Resources.NatInstance.Properties).toMatchObject({
      InstanceType: instanceType,
      ImageId: `{{resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-${architecture}}}`,
    });
  }
);

test('natInstance without public subnets is refused', () => {
  expect(() => {
    return createVpcTemplate({
      cidrBlock,
      createPublicSubnets: false,
      natInstance: true,
    });
  }).toThrow('natInstance needs createPublicSubnets');
});
