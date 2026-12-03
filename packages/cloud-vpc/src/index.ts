import type {
  CloudFormationTemplate,
  Outputs,
  Resources,
} from '@ttoss/cloudformation';

export type { CloudFormationTemplate };

const NUMBER_OF_AVAILABILITY_ZONES = 3;

const PUBLIC_ROUTER_TABLE_LOGICAL_ID = 'PublicRouteTable';

const PRIVATE_ROUTER_TABLE_LOGICAL_ID = 'PrivateRouteTable';

const TOTAL_OF_SUBNETS_ON_EACH_TYPE = 2;

const getNameTags = (name: string) => {
  return [
    {
      Key: 'Name',
      Value: {
        'Fn::Sub': name,
      },
    },
  ];
};

const getSubnetCidrBlock = ({
  cidrBlock,
  index,
}: {
  cidrBlock: string;
  index: number;
}) => {
  const cidrSubBlockCount = 2 * TOTAL_OF_SUBNETS_ON_EACH_TYPE;

  const cidrPrefixLength = parseInt(cidrBlock.split('/')[1], 10);

  const cidrSubBlockBits =
    32 - cidrPrefixLength - Math.ceil(Math.log2(cidrSubBlockCount));

  return {
    'Fn::Select': [
      index,
      { 'Fn::Cidr': [cidrBlock, cidrSubBlockCount, cidrSubBlockBits] },
    ],
  };
};

const getSubnetResource = ({
  cidrBlock,
  number,
  isPublic,
}: {
  cidrBlock: string;
  number: number;
  isPublic: boolean;
}): Resources => {
  const subnetType = isPublic ? 'Public' : 'Private';

  const key = `${subnetType}Subnet${number}`;

  const routerTableAssociationKey = `${subnetType}Subnet${number}RouteTableAssociation`;

  const index = (isPublic ? 0 : 1) * TOTAL_OF_SUBNETS_ON_EACH_TYPE + number - 1;

  /**
   * It's because AWS infrastructure has a minimum of 3 availability zones
   * in each region. So, we need to calculate the index of the availability
   * zone based on the number of subnets and the type of subnet.
   *
   * https://aws.amazon.com/about-aws/global-infrastructure/regions_az/
   */
  const azIndex = index % NUMBER_OF_AVAILABILITY_ZONES;

  return {
    [key]: {
      Type: 'AWS::EC2::Subnet',
      Properties: {
        AvailabilityZone: {
          'Fn::Select': [azIndex, { 'Fn::GetAZs': '' }],
        },
        CidrBlock: getSubnetCidrBlock({ cidrBlock, index }),
        MapPublicIpOnLaunch: isPublic,
        VpcId: {
          Ref: 'Vpc',
        },
        Tags: getNameTags(
          `\${Project}-${subnetType.toLowerCase()}-subnet-${number}-\${AWS::Region}`
        ),
      },
    },
    [routerTableAssociationKey]: {
      Type: 'AWS::EC2::SubnetRouteTableAssociation',
      Properties: {
        RouteTableId: {
          Ref: isPublic
            ? PUBLIC_ROUTER_TABLE_LOGICAL_ID
            : PRIVATE_ROUTER_TABLE_LOGICAL_ID,
        },
        SubnetId: {
          Ref: key,
        },
      },
    },
  };
};

const getRouteTableResource = ({ name }: { name: string }) => {
  return {
    Type: 'AWS::EC2::RouteTable',
    Properties: {
      VpcId: {
        Ref: 'Vpc',
      },
      Tags: getNameTags(name),
    },
  };
};

const getSubnetOutput = ({
  number,
  isPublic,
}: {
  number: number;
  isPublic: boolean;
}): Outputs => {
  const subnetType = isPublic ? 'Public' : 'Private';

  return {
    [`${subnetType}Subnet${number}`]: {
      Description: `The ${subnetType.toLowerCase()} subnet ${number} ID`,
      Value: {
        Ref: `${subnetType}Subnet${number}`,
      },
    },
  };
};

const getVpcAndPrivateResources = ({
  cidrBlock,
}: {
  cidrBlock: string;
}): Resources => {
  return {
    Vpc: {
      Type: 'AWS::EC2::VPC',
      Properties: {
        CidrBlock: cidrBlock,
        EnableDnsHostnames: true,
        EnableDnsSupport: true,
        Tags: getNameTags('${Project}-vpc'),
      },
    },
    ...getSubnetResource({ cidrBlock, number: 1, isPublic: false }),
    ...getSubnetResource({ cidrBlock, number: 2, isPublic: false }),
    [PRIVATE_ROUTER_TABLE_LOGICAL_ID]: getRouteTableResource({
      name: '${Project}-private-rtb',
    }),
  };
};

const getVpcAndPrivateOutputs = (): Outputs => {
  return {
    DefaultSecurityGroup: {
      Description: 'The default security group ID',
      Value: {
        'Fn::GetAtt': ['Vpc', 'DefaultSecurityGroup'],
      },
    },
    VpcId: {
      Description: 'The VPC ID',
      Value: {
        Ref: 'Vpc',
      },
    },
    ...getSubnetOutput({ number: 1, isPublic: false }),
    ...getSubnetOutput({ number: 2, isPublic: false }),
  };
};

const getPublicResources = ({
  cidrBlock,
}: {
  cidrBlock: string;
}): Resources => {
  return {
    ...getSubnetResource({ cidrBlock, number: 1, isPublic: true }),
    ...getSubnetResource({ cidrBlock, number: 2, isPublic: true }),
    InternetGateway: {
      Type: 'AWS::EC2::InternetGateway',
      Properties: {
        Tags: getNameTags('${Project}-igw'),
      },
    },
    [PUBLIC_ROUTER_TABLE_LOGICAL_ID]: getRouteTableResource({
      name: '${Project}-public-rtb',
    }),
    InternetGatewayAttachment: {
      Type: 'AWS::EC2::VPCGatewayAttachment',
      Properties: {
        InternetGatewayId: {
          Ref: 'InternetGateway',
        },
        VpcId: {
          Ref: 'Vpc',
        },
      },
    },
    PublicRoute: {
      Type: 'AWS::EC2::Route',
      DependsOn: 'InternetGatewayAttachment',
      Properties: {
        DestinationCidrBlock: '0.0.0.0/0',
        GatewayId: {
          Ref: 'InternetGateway',
        },
        RouteTableId: {
          Ref: PUBLIC_ROUTER_TABLE_LOGICAL_ID,
        },
      },
    },
  };
};

const getPublicOutputs = (): Outputs => {
  return {
    ...getSubnetOutput({ number: 1, isPublic: true }),
    ...getSubnetOutput({ number: 2, isPublic: true }),
  };
};

export type NatInstanceOptions = {
  /**
   * EC2 instance type of the NAT instance. Default is `t4g.nano`. A Graviton
   * type (`t4g`, `c7g`, …) boots the arm64 Amazon Linux 2023 image; any other
   * type boots the x86_64 one.
   */
  instanceType?: string;
};

const DEFAULT_NAT_INSTANCE_TYPE = 't4g.nano';

const isGravitonInstanceType = (instanceType: string) => {
  return /^[a-z]+\d+[a-z]*g[a-z]*\./.test(instanceType);
};

/**
 * Turns Amazon Linux 2023 into a NAT router: IP forwarding on, outbound
 * traffic masqueraded behind the instance's address. The steps follow AWS's
 * NAT instance guide for AL2023; the interface name is read at boot because
 * it differs between instance families (`ens5`, `eth0`).
 *
 * `dnf` needs more memory than a `t4g.nano` has (512 MiB): a sandbox boot
 * had it OOM-killed loading the repository metadata. A temporary 1 GiB swap
 * file covers the install and is removed after it; the NAT itself runs in the
 * kernel and needs none. The install also retries: the Elastic IP
 * association replaces the instance's public address while user data runs,
 * which can cut a download in flight. Only this file's sysctl is applied
 * (`sysctl --system` exits non-zero when any file in the image sets a key the
 * kernel lacks, which would stop the script), and the rules are saved with
 * `iptables-save`, not `service`. The script writes `NAT_INSTANCE_READY` or
 * `NAT_INSTANCE_FAILED line <n>` to the console, readable with
 * `aws ec2 get-console-output --latest`; the trap splits the failure marker
 * so `set -x` echoing the trap line does not print it.
 */
const NAT_INSTANCE_USER_DATA = [
  '#!/bin/bash',
  'set -euxo pipefail',
  'trap \'echo "NAT_INSTANCE_""FAILED line $LINENO" > /dev/console\' ERR',
  'dd if=/dev/zero of=/swapfile bs=1M count=1024',
  'chmod 600 /swapfile',
  'mkswap /swapfile',
  'swapon /swapfile',
  'for attempt in $(seq 1 20); do',
  '  dnf install -y iptables-services && break',
  '  sleep 15',
  'done',
  'rpm -q iptables-services',
  'swapoff /swapfile',
  'rm -f /swapfile',
  'systemctl enable --now iptables',
  "echo 'net.ipv4.ip_forward = 1' > /etc/sysctl.d/90-nat.conf",
  'sysctl -p /etc/sysctl.d/90-nat.conf',
  "IFACE=$(ip route show default | awk '{print $5}' | head -n 1)",
  'iptables -t nat -A POSTROUTING -o "$IFACE" -j MASQUERADE',
  'iptables -F FORWARD',
  'iptables-save > /etc/sysconfig/iptables',
  'echo NAT_INSTANCE_READY > /dev/console',
  '',
].join('\n');

const getStatusCheckAlarm = ({
  metricName,
  action,
}: {
  metricName: string;
  action: 'recover' | 'reboot';
}) => {
  return {
    Type: 'AWS::CloudWatch::Alarm',
    Properties: {
      AlarmDescription: `${action} the NAT instance when ${metricName} fails`,
      Namespace: 'AWS/EC2',
      MetricName: metricName,
      Dimensions: [{ Name: 'InstanceId', Value: { Ref: 'NatInstance' } }],
      Statistic: 'Maximum',
      Period: 60,
      EvaluationPeriods: action === 'recover' ? 2 : 3,
      Threshold: 0,
      ComparisonOperator: 'GreaterThanThreshold',
      AlarmActions: [
        { 'Fn::Sub': `arn:aws:automate:\${AWS::Region}:ec2:${action}` },
      ],
    },
  };
};

const getNatInstanceResources = ({
  cidrBlock,
  natInstance,
}: {
  cidrBlock: string;
  natInstance: NatInstanceOptions;
}): Resources => {
  const instanceType = natInstance.instanceType ?? DEFAULT_NAT_INSTANCE_TYPE;

  const architecture = isGravitonInstanceType(instanceType)
    ? 'arm64'
    : 'x86_64';

  return {
    NatSecurityGroup: {
      Type: 'AWS::EC2::SecurityGroup',
      Properties: {
        GroupDescription: 'NAT instance: accepts traffic from the VPC only',
        VpcId: { Ref: 'Vpc' },
        SecurityGroupIngress: [{ IpProtocol: '-1', CidrIp: cidrBlock }],
        SecurityGroupEgress: [{ IpProtocol: '-1', CidrIp: '0.0.0.0/0' }],
        Tags: getNameTags('${Project}-nat-sg'),
      },
    },
    NatInstance: {
      Type: 'AWS::EC2::Instance',
      DependsOn: 'PublicRoute',
      Properties: {
        ImageId: `{{resolve:ssm:/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-${architecture}}}`,
        InstanceType: instanceType,
        SubnetId: { Ref: 'PublicSubnet1' },
        SecurityGroupIds: [{ Ref: 'NatSecurityGroup' }],
        /**
         * A NAT instance forwards packets whose source or destination is
         * not itself, which EC2 drops unless the check is off.
         */
        SourceDestCheck: false,
        UserData: { 'Fn::Base64': NAT_INSTANCE_USER_DATA },
        Tags: getNameTags('${Project}-nat'),
      },
    },
    /**
     * The address third parties allowlist. It is its own resource, attached
     * through `NatEipAssociation`, so replacing the instance (a new AMI or
     * instance type) keeps the same address.
     */
    NatEip: {
      Type: 'AWS::EC2::EIP',
      DependsOn: 'InternetGatewayAttachment',
      Properties: {
        Domain: 'vpc',
        Tags: getNameTags('${Project}-nat-eip'),
      },
    },
    NatEipAssociation: {
      Type: 'AWS::EC2::EIPAssociation',
      Properties: {
        AllocationId: { 'Fn::GetAtt': ['NatEip', 'AllocationId'] },
        InstanceId: { Ref: 'NatInstance' },
      },
    },
    PrivateRoute: {
      Type: 'AWS::EC2::Route',
      Properties: {
        DestinationCidrBlock: '0.0.0.0/0',
        InstanceId: { Ref: 'NatInstance' },
        RouteTableId: { Ref: PRIVATE_ROUTER_TABLE_LOGICAL_ID },
      },
    },
    NatInstanceRecoverAlarm: getStatusCheckAlarm({
      metricName: 'StatusCheckFailed_System',
      action: 'recover',
    }),
    NatInstanceRebootAlarm: getStatusCheckAlarm({
      metricName: 'StatusCheckFailed_Instance',
      action: 'reboot',
    }),
  };
};

const getNatInstanceOutputs = (): Outputs => {
  return {
    NatInstanceId: {
      Description: 'The NAT instance ID',
      Value: { Ref: 'NatInstance' },
    },
    NatPublicIp: {
      Description:
        'The Elastic IP every request from the private subnets leaves from',
      Value: { Ref: 'NatEip' },
    },
  };
};

export const createVpcTemplate = ({
  cidrBlock,
  createPublicSubnets = true,
  natInstance,
}: {
  cidrBlock: string;
  createPublicSubnets?: boolean;
  /**
   * Gives the private subnets internet egress through a NAT instance in the
   * first public subnet, behind an Elastic IP: a fixed source address for
   * third parties that allowlist IPs. `true` uses the defaults.
   */
  natInstance?: boolean | NatInstanceOptions;
}) => {
  if (natInstance && !createPublicSubnets) {
    throw new Error(
      'natInstance needs createPublicSubnets: the NAT instance runs in a public subnet.'
    );
  }

  const template: CloudFormationTemplate = {
    AWSTemplateFormatVersion: '2010-09-09',
    Description: 'VPC, Subnets, and Route Tables for the project.',
    Parameters: {
      Project: {
        Type: 'String',
        Description: 'The name of the project',
      },
    },
    Resources: getVpcAndPrivateResources({ cidrBlock }),
    Outputs: getVpcAndPrivateOutputs(),
  };

  if (createPublicSubnets) {
    template.Resources = {
      ...template.Resources,
      ...getPublicResources({ cidrBlock }),
    };

    template.Outputs = {
      ...template.Outputs,
      ...getPublicOutputs(),
    };
  }

  if (natInstance) {
    template.Resources = {
      ...template.Resources,
      ...getNatInstanceResources({
        cidrBlock,
        natInstance: natInstance === true ? {} : natInstance,
      }),
    };

    template.Outputs = {
      ...template.Outputs,
      ...getNatInstanceOutputs(),
    };
  }

  return template;
};
