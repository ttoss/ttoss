import { defineMessages, useI18n } from '@ttoss/react-i18n';
import { Box, Button, Flex } from '@ttoss/ui';
import * as React from 'react';

import type { WizardLayout, WizardProps, WizardStepStatus } from './types';
import {
  getWizardPrimaryButtonVariant,
  getWizardShellSx,
} from './Wizard.styles';
import { WizardContext } from './WizardContext';
import { WizardStepList } from './WizardStepList';

const messages = defineMessages({
  previous: {
    defaultMessage: 'Previous',
    description: 'Label for the previous step button in the wizard.',
  },
  next: {
    defaultMessage: 'Next',
    description: 'Label for the next step button in the wizard.',
  },
  finish: {
    defaultMessage: 'Finish',
    description: 'Label for the finish button on the last wizard step.',
  },
  cancel: {
    defaultMessage: 'Cancel',
    description: 'Label for the cancel button in the wizard.',
  },
});

const getFlexDirection = (layout: WizardLayout) => {
  switch (layout) {
    case 'top':
      return 'column' as const;
    case 'bottom':
      return 'column-reverse' as const;
    case 'left':
      return 'row' as const;
    case 'right':
      return 'row-reverse' as const;
  }
};

const useButtonLabels = (labels: WizardProps['labels']) => {
  const { intl } = useI18n();

  return React.useMemo(() => {
    return {
      previous: labels?.previous ?? intl.formatMessage(messages.previous),
      next: labels?.next ?? intl.formatMessage(messages.next),
      finish: labels?.finish ?? intl.formatMessage(messages.finish),
      cancel: labels?.cancel ?? intl.formatMessage(messages.cancel),
    };
  }, [intl, labels]);
};

const useWizardNavigation = ({
  steps,
  initialStep,
  onComplete,
  onStepChange,
}: Pick<WizardProps, 'steps' | 'onComplete' | 'onStepChange'> & {
  initialStep: number;
}) => {
  const [currentStep, setCurrentStep] = React.useState(initialStep);
  /**
   * The furthest step the user has reached (the initial one counts): going
   * back keeps every step up to it completed, so the user can return to it
   * without clicking "Next" through each one.
   */
  const [furthestStep, setFurthestStep] = React.useState(initialStep);
  const [isNavigating, setIsNavigating] = React.useState(false);
  /**
   * The state above re-renders the buttons; this ref is what refuses a second
   * click that lands before that render.
   */
  const navigatingRef = React.useRef(false);
  const stepValidationRef = React.useRef<
    (() => boolean | Promise<boolean>) | null
  >(null);

  const totalSteps = steps.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const getStepStatus = React.useCallback(
    ({ stepIndex }: { stepIndex: number }): WizardStepStatus => {
      if (stepIndex < currentStep) {
        return 'completed';
      }

      if (stepIndex === currentStep) {
        return 'active';
      }

      return stepIndex <= furthestStep ? 'completed' : 'upcoming';
    },
    [currentStep, furthestStep]
  );

  const moveTo = React.useCallback(
    ({ stepIndex }: { stepIndex: number }) => {
      // A step registers its own validation when it mounts.
      stepValidationRef.current = null;
      setCurrentStep(stepIndex);
      setFurthestStep((furthest) => {
        return Math.max(furthest, stepIndex);
      });
      onStepChange?.({ stepIndex });
    },
    [onStepChange]
  );

  const canLeaveStep = React.useCallback(async () => {
    // Check step validation from setStepValidation first
    if (stepValidationRef.current && !(await stepValidationRef.current())) {
      return false;
    }

    // Then check the step's onNext callback
    const { onNext } = steps[currentStep];

    return !onNext || (await onNext());
  }, [currentStep, steps]);

  const goToNext = React.useCallback(async () => {
    if (navigatingRef.current) {
      return;
    }

    navigatingRef.current = true;
    setIsNavigating(true);

    try {
      if (!(await canLeaveStep())) {
        return;
      }

      if (isLastStep) {
        onComplete?.();
      } else {
        moveTo({ stepIndex: currentStep + 1 });
      }
    } finally {
      navigatingRef.current = false;
      setIsNavigating(false);
    }
  }, [canLeaveStep, currentStep, isLastStep, onComplete, moveTo]);

  const goToPrevious = React.useCallback(() => {
    if (!isFirstStep && !navigatingRef.current) {
      moveTo({ stepIndex: currentStep - 1 });
    }
  }, [currentStep, isFirstStep, moveTo]);

  /**
   * Forward to a step already reached, as if clicking "Next" through each
   * step on the way: the current step's validation and `onNext`, then each
   * step's `onNext` in order. The first refusal stops there, on the step that
   * refused, so the user sees why.
   */
  const goForwardTo = React.useCallback(
    async ({ stepIndex }: { stepIndex: number }) => {
      navigatingRef.current = true;
      setIsNavigating(true);

      try {
        if (!(await canLeaveStep())) {
          return;
        }

        for (let index = currentStep + 1; index < stepIndex; index += 1) {
          const { onNext } = steps[index];

          if (onNext && !(await onNext())) {
            moveTo({ stepIndex: index });
            return;
          }
        }

        moveTo({ stepIndex });
      } finally {
        navigatingRef.current = false;
        setIsNavigating(false);
      }
    },
    [canLeaveStep, currentStep, steps, moveTo]
  );

  const goToStep = React.useCallback(
    async ({ stepIndex }: { stepIndex: number }) => {
      if (navigatingRef.current || stepIndex < 0 || stepIndex >= totalSteps) {
        return;
      }

      if (stepIndex <= currentStep) {
        moveTo({ stepIndex });
        return;
      }

      if (stepIndex <= furthestStep) {
        await goForwardTo({ stepIndex });
      }
    },
    [currentStep, furthestStep, totalSteps, moveTo, goForwardTo]
  );

  const setStepValidation = React.useCallback(
    (validate: () => boolean | Promise<boolean>) => {
      stepValidationRef.current = validate;
    },
    []
  );

  return React.useMemo(() => {
    return {
      currentStep,
      totalSteps,
      goToNext,
      goToPrevious,
      goToStep,
      isFirstStep,
      isLastStep,
      isNavigating,
      getStepStatus,
      setStepValidation,
    };
  }, [
    currentStep,
    totalSteps,
    goToNext,
    goToPrevious,
    goToStep,
    isFirstStep,
    isLastStep,
    isNavigating,
    getStepStatus,
    setStepValidation,
  ]);
};

const WizardNavigation = ({
  variant,
  onCancel,
  labels,
  isFirstStep,
  isLastStep,
  isNavigating,
  goToPrevious,
  goToNext,
}: {
  variant: NonNullable<WizardProps['variant']>;
  onCancel: WizardProps['onCancel'];
  labels: WizardProps['labels'];
  isFirstStep: boolean;
  isLastStep: boolean;
  isNavigating: boolean;
  goToPrevious: () => void;
  goToNext: () => Promise<void>;
}) => {
  const buttonLabels = useButtonLabels(labels);

  return (
    <Flex
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '3',
      }}
    >
      <Flex sx={{ gap: '3' }}>
        {onCancel && (
          <Button
            variant="secondary"
            onClick={onCancel}
            aria-label={buttonLabels.cancel}
          >
            {buttonLabels.cancel}
          </Button>
        )}
      </Flex>

      <Flex sx={{ gap: '3' }}>
        <Button
          variant="secondary"
          onClick={goToPrevious}
          disabled={isFirstStep || isNavigating}
          aria-label={buttonLabels.previous}
        >
          {buttonLabels.previous}
        </Button>
        <Button
          variant={getWizardPrimaryButtonVariant(variant)}
          onClick={goToNext}
          loading={isNavigating}
          disabled={isNavigating}
          aria-busy={isNavigating}
          aria-label={isLastStep ? buttonLabels.finish : buttonLabels.next}
        >
          {isLastStep ? buttonLabels.finish : buttonLabels.next}
        </Button>
      </Flex>
    </Flex>
  );
};

/**
 * Renders a multi-step wizard with step navigation, localized action labels,
 * and support for completion, cancellation, and step changes.
 *
 * @param props - Wizard configuration and step content.
 * @param props.steps - The ordered steps displayed in the wizard.
 * @param props.onComplete - Called when the user finishes the last step.
 * @param props.onCancel - Called when the user cancels the wizard.
 * @param props.onStepChange - Called when the current step changes.
 */
export const Wizard = ({
  steps,
  layout = 'top',
  variant = 'spotlight-accent',
  onComplete,
  onCancel,
  onStepChange,
  initialStep = 0,
  allowStepClick = true,
  labels,
}: WizardProps) => {
  const contextValue = useWizardNavigation({
    steps,
    initialStep,
    onComplete,
    onStepChange,
  });

  const { currentStep, getStepStatus, goToStep } = contextValue;

  return (
    <WizardContext.Provider value={contextValue}>
      <Flex
        data-variant={variant}
        sx={{
          flexDirection: getFlexDirection(layout),
          ...getWizardShellSx(variant),
        }}
      >
        <WizardStepList
          steps={steps}
          currentStep={currentStep}
          layout={layout}
          variant={variant}
          allowStepClick={allowStepClick}
          getStepStatus={getStepStatus}
          onStepClick={goToStep}
        />

        <Flex
          sx={{
            flexDirection: 'column',
            flex: 1,
            padding: '6',
          }}
        >
          {/* Step content */}
          <Box sx={{ flex: 1, marginBottom: '4' }}>
            {steps[currentStep].content}
          </Box>

          {/* Navigation buttons */}
          <WizardNavigation
            variant={variant}
            onCancel={onCancel}
            labels={labels}
            isFirstStep={contextValue.isFirstStep}
            isLastStep={contextValue.isLastStep}
            isNavigating={contextValue.isNavigating}
            goToPrevious={contextValue.goToPrevious}
            goToNext={contextValue.goToNext}
          />
        </Flex>
      </Flex>
    </WizardContext.Provider>
  );
};

Wizard.displayName = 'Wizard';
