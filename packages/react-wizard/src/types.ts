import type * as React from 'react';

import type { WizardVariant } from './Wizard.styles';

/**
 * Position of the step list relative to the wizard content.
 */
export type WizardLayout = 'top' | 'right' | 'bottom' | 'left';

/**
 * Status of a wizard step.
 */
export type WizardStepStatus = 'completed' | 'active' | 'upcoming';

/**
 * Definition of a single wizard step.
 */
export interface WizardStep {
  /**
   * Title displayed in the step list.
   */
  title: string;
  /**
   * Optional description displayed below the title in the step list.
   */
  description?: string;
  /**
   * The content rendered when this step is active.
   */
  content: React.ReactNode;
  /**
   * Called when the user clicks "Next". If it returns false or
   * a Promise that resolves to false, the wizard will not advance. While a
   * returned Promise is pending, the next/finish button shows its loading
   * state and the wizard refuses any other navigation (`isNavigating`).
   */
  onNext?: () => boolean | Promise<boolean>;
}

/**
 * Props for the Wizard component.
 */
export interface WizardProps {
  /**
   * Array of steps to display in the wizard.
   */
  steps: WizardStep[];
  /**
   * Position of the step list. Defaults to 'top'.
   */
  layout?: WizardLayout;
  /**
   * Visual variant for the wizard shell, step accents, and primary action.
   * @default 'spotlight-accent'
   */
  variant?: WizardVariant;
  /**
   * Called when the wizard completes (user clicks "Finish" on the last step).
   */
  onComplete?: () => void;
  /**
   * Called when the user clicks "Cancel".
   * If not provided, the Cancel button is not rendered.
   */
  onCancel?: () => void;
  /**
   * Called whenever the active step changes.
   */
  onStepChange?: (params: { stepIndex: number }) => void;
  /**
   * The initially active step index. Defaults to 0.
   */
  initialStep?: number;
  /**
   * Allow clicking on completed steps to navigate to them: back, or forward
   * to a step already reached before going back.
   * Defaults to true.
   */
  allowStepClick?: boolean;
  /**
   * Optional custom labels for the navigation buttons.
   */
  labels?: Partial<WizardLabels>;
}

/**
 * Customizable labels used by the wizard navigation buttons.
 */
export interface WizardLabels {
  previous: string;
  next: string;
  finish: string;
  cancel: string;
}

/**
 * Context value exposed by WizardProvider.
 */
export interface WizardContextValue {
  /**
   * Current active step index.
   */
  currentStep: number;
  /**
   * Total number of steps.
   */
  totalSteps: number;
  /**
   * Navigate to the next step.
   */
  goToNext: () => Promise<void>;
  /**
   * Navigate to the previous step.
   */
  goToPrevious: () => void;
  /**
   * Navigate to a completed or active step. A step after the current one
   * (reached before, then left by going back) is reached as if clicking
   * "Next" through each step on the way: the first validation or `onNext`
   * that refuses stops there.
   */
  goToStep: (params: { stepIndex: number }) => Promise<void>;
  /**
   * Whether the wizard is on the first step.
   */
  isFirstStep: boolean;
  /**
   * Whether the wizard is on the last step.
   */
  isLastStep: boolean;
  /**
   * Whether `goToNext` is waiting on the step's validation or `onNext`. While
   * true, the next/finish button shows its loading state, and every
   * navigation (next, previous, a step click) is refused.
   */
  isNavigating: boolean;
  /**
   * Get the status of a step by index.
   */
  getStepStatus: (params: { stepIndex: number }) => WizardStepStatus;
  /**
   * Register a validation function for the current step.
   * This allows step content components to provide their own validation logic.
   */
  setStepValidation: (validate: () => boolean | Promise<boolean>) => void;
}
