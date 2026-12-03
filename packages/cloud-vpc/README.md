# @ttoss/cloud-vpc

This module provides a set of resources to create a VPC on AWS.

## Installation

```bash
pnpm install @ttoss/cloud-vpc
```

## Usage

```typescript
import { createVpcTemplate } from '@ttoss/cloud-vpc';

const cidrBlock = '10.0.0.0/16';

const template = createVpcTemplate({
  cidrBlock,
});

export default template;
```

## API

### `createVpcTemplate`

Creates a VPC template.

#### Parameters

- `cidrBlock: string` - The CIDR block of the VPC.
- `createPublicSubnets: boolean` - Whether to create public subnets. Default is `true`.
- `natInstance: boolean | { instanceType?: string }` - Gives the private subnets internet egress through a NAT instance behind an Elastic IP, so every request they make leaves from one fixed address (for third parties that allowlist IPs). `true` uses the defaults. Default is no NAT instance. Requires `createPublicSubnets`.

### NAT instance

```typescript
const template = createVpcTemplate({
  cidrBlock: '10.0.0.0/16',
  natInstance: true, // or { instanceType: 't4g.micro' }
});
```

With `natInstance`, the template adds:

- `NatInstance`: an Amazon Linux 2023 EC2 instance (`t4g.nano` by default; a Graviton type boots the arm64 image, any other the x86_64 one) in `PublicSubnet1`, with source/destination check off and user data that turns on IP forwarding and masquerading.
- `NatEip` and `NatEipAssociation`: the Elastic IP, attached through its own association so replacing the instance (a new instance type, or a new AMI on a stack update) keeps the address.
- `NatSecurityGroup`: accepts traffic from the VPC CIDR only.
- `PrivateRoute`: `0.0.0.0/0` on `PrivateRouteTable` to the instance. **Everything in the private subnets gains internet egress.**
- `NatInstanceRecoverAlarm` and `NatInstanceRebootAlarm`: CloudWatch alarms that recover the instance on a failed system status check and reboot it on a failed instance status check. No Auto Scaling group or IAM role is created.
- Outputs `NatPublicIp` (the address to allowlist) and `NatInstanceId`.

The instance is a single point of failure in one Availability Zone: while it recovers, the private subnets have no egress. The AMI is resolved from the public SSM parameter when the instance is created; to move to a newer image, replace the instance. Removing `natInstance` releases the Elastic IP.
