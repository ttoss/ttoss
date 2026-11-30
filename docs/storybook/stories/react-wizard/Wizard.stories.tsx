import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { useWizard, Wizard } from '@ttoss/react-wizard';
import { Box, Flex, Heading, Input, Label, Text } from '@ttoss/ui';

const meta: Meta<typeof Wizard> = {
  title: 'React Wizard/Wizard',
  component: Wizard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A wizard component for guiding users through multi-step flows. Supports four layout variants (top, right, bottom, left), built-in navigation with step validation, and a `useWizard` hook for accessing wizard state from within step content.',
      },
    },
  },
  args: {
    variant: 'spotlight-accent',
    labels: {
      previous: 'Voltar',
      next: 'Avançar',
      finish: 'Concluir',
      cancel: 'Sair',
    },
  },
  argTypes: {
    layout: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'Position of the step list relative to the content.',
    },
    variant: {
      control: 'select',
      options: [
        'spotlight-accent',
        'spotlight-primary',
        'primary',
        'secondary',
        'accent',
      ],
      description:
        'Visual variant for the wizard shell, step accents, and primary action.',
    },
    allowStepClick: {
      control: 'boolean',
      description: 'Allow clicking on completed steps to navigate back.',
    },
    initialStep: {
      control: 'number',
      description: 'The initially active step index.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Wizard>;

const StepInfo = () => {
  const { currentStep, totalSteps } = useWizard();

  return (
    <Text sx={{ fontSize: 0, color: 'display.text.muted.default' }}>
      Step {currentStep + 1} of {totalSteps}
    </Text>
  );
};

const basicSteps = [
  {
    title: 'Personal Info',
    description: 'Enter your details',
    content: (
      <Box>
        <Heading as="h3" sx={{ marginBottom: '3' }}>
          Personal Information
        </Heading>
        <StepInfo />
        <Flex sx={{ flexDirection: 'column', gap: '3', marginTop: '3' }}>
          <Label>
            Full Name
            <Input placeholder="John Doe" />
          </Label>
          <Label>
            Email
            <Input placeholder="john@example.com" type="email" />
          </Label>
        </Flex>
      </Box>
    ),
  },
  {
    title: 'Address',
    description: 'Where do you live?',
    content: (
      <Box>
        <Heading as="h3" sx={{ marginBottom: '3' }}>
          Address
        </Heading>
        <StepInfo />
        <Flex sx={{ flexDirection: 'column', gap: '3', marginTop: '3' }}>
          <Label>
            Street
            <Input placeholder="123 Main St" />
          </Label>
          <Label>
            City
            <Input placeholder="Springfield" />
          </Label>
        </Flex>
      </Box>
    ),
  },
  {
    title: 'Review',
    description: 'Confirm your data',
    content: (
      <Box>
        <Heading as="h3" sx={{ marginBottom: '3' }}>
          Review & Confirm
        </Heading>
        <StepInfo />
        <Text sx={{ marginTop: '3' }}>
          Please review your information before submitting.
        </Text>
      </Box>
    ),
  },
];

/**
 * Default wizard with step list on top (horizontal).
 */
export const Top: Story = {
  args: {
    steps: basicSteps,
    layout: 'top',
    onComplete: () => {
      alert('Wizard completed!');
    },
    onCancel: () => {
      alert('Wizard cancelled!');
    },
  },
};

/**
 * Wizard with step list on the left side (vertical).
 */
export const Left: Story = {
  args: {
    steps: basicSteps,
    layout: 'left',
    variant: 'spotlight-primary',
    onComplete: () => {
      alert('Wizard completed!');
    },
    onCancel: () => {
      alert('Wizard cancelled!');
    },
  },
};

/**
 * Wizard with step list on the right side (vertical).
 */
export const Right: Story = {
  args: {
    steps: basicSteps,
    layout: 'right',
    variant: 'primary',
    onComplete: () => {
      alert('Wizard completed!');
    },
    onCancel: () => {
      alert('Wizard cancelled!');
    },
  },
};

/**
 * Wizard with step list at the bottom (horizontal).
 */
export const Bottom: Story = {
  args: {
    steps: basicSteps,
    layout: 'bottom',
    variant: 'accent',
    onComplete: () => {
      alert('Wizard completed!');
    },
    onCancel: () => {
      alert('Wizard cancelled!');
    },
  },
};

/**
 * Wizard with step validation. The first step's `onNext` always returns false,
 * preventing the user from advancing.
 */
export const WithValidation: Story = {
  args: {
    steps: [
      {
        title: 'Validate Me',
        description: 'Cannot proceed',
        content: (
          <Box>
            <Heading as="h3" sx={{ marginBottom: '3' }}>
              This step blocks navigation
            </Heading>
            <Text>
              The <code>onNext</code> callback returns <code>false</code>,
              preventing the wizard from advancing.
            </Text>
          </Box>
        ),
        onNext: () => {
          alert('Validation failed! Cannot proceed.');
          return false;
        },
      },
      {
        title: 'Unreachable',
        content: <Text>You should not see this step.</Text>,
      },
    ],
    layout: 'top',
    variant: 'secondary',
  },
};

/**
 * Wizard whose step saves before advancing. The first step's `onNext` resolves
 * after two seconds: meanwhile the Next button shows its loading state and the
 * wizard refuses every other navigation.
 */
export const WithAsyncOnNext: Story = {
  args: {
    steps: [
      {
        title: 'Save',
        description: 'Waits on a request',
        content: (
          <Box>
            <Heading as="h3" sx={{ marginBottom: '3' }}>
              This step saves before advancing
            </Heading>
            <Text>
              Click Next: the button loads for two seconds while{' '}
              <code>onNext</code> resolves.
            </Text>
          </Box>
        ),
        onNext: () => {
          return new Promise<boolean>((resolve) => {
            setTimeout(() => {
              resolve(true);
            }, 2000);
          });
        },
      },
      {
        title: 'Saved',
        content: <Text>The step saved and the wizard advanced.</Text>,
      },
    ],
    layout: 'top',
    variant: 'secondary',
  },
};

/**
 * Wizard without a Cancel button (no `onCancel` prop provided).
 */
export const WithoutCancel: Story = {
  args: {
    steps: basicSteps,
    layout: 'top',
    onComplete: () => {
      alert('Wizard completed!');
    },
  },
};

/**
 * Wizard starting at step 2 using `initialStep`.
 */
export const InitialStep: Story = {
  args: {
    steps: basicSteps,
    layout: 'top',
    initialStep: 1,
    onComplete: () => {
      alert('Wizard completed!');
    },
  },
};

/**
 * An edit opened on its last step: go back to any step, then click a step
 * after it (still marked done) to return, running each step's validation and
 * `onNext` on the way. The short steps keep their spacing in the vertical list.
 */
export const ReturnToReachedStep: Story = {
  args: {
    steps: [
      ...basicSteps,
      {
        title: 'Done',
        description: 'A short step',
        content: <Text>All set.</Text>,
      },
    ],
    layout: 'left',
    variant: 'spotlight-primary',
    initialStep: 3,
    onComplete: () => {
      alert('Wizard completed!');
    },
  },
};

/**
 * Wizard with step click navigation disabled.
 * Users cannot click on completed steps to go back.
 */
export const NoStepClick: Story = {
  args: {
    steps: basicSteps,
    layout: 'left',
    allowStepClick: false,
    onComplete: () => {
      alert('Wizard completed!');
    },
    onCancel: () => {
      alert('Wizard cancelled!');
    },
  },
};
