import { act, render, screen } from '@ttoss/test-utils/react';
import * as React from 'react';
import { useWizard, Wizard } from 'src/index';
import type { WizardStep } from 'src/types';

/** Buttons in every step that drive the wizard through `useWizard`. */
const Controls = () => {
  const { goToStep, currentStep, setStepValidation } = useWizard();
  const [blocked, setBlocked] = React.useState(false);

  React.useEffect(() => {
    if (blocked) {
      setStepValidation(() => {
        return false;
      });
    }
  }, [blocked, setStepValidation]);

  return (
    <div>
      <div data-testid="current">{currentStep}</div>
      {[0, 1, 2, 3].map((stepIndex) => {
        return (
          <button
            key={stepIndex}
            onClick={() => {
              void goToStep({ stepIndex });
            }}
          >
            {`go ${stepIndex}`}
          </button>
        );
      })}
      <button
        onClick={() => {
          setBlocked(true);
        }}
      >
        block
      </button>
    </div>
  );
};

const fourSteps = (onNext: Partial<Record<number, WizardStep['onNext']>>) => {
  return [0, 1, 2, 3].map((index): WizardStep => {
    return {
      title: `Step ${index + 1}`,
      content: <Controls />,
      onNext: onNext[index],
    };
  });
};

const current = () => {
  return screen.getByTestId('current').textContent;
};

const click = async (name: string) => {
  await act(async () => {
    screen.getByText(name).click();
  });
};

describe('Wizard forward navigation to a step already reached', () => {
  test('opened on its last step, goes back, then returns to it, running each onNext on the way in order', async () => {
    const calls: number[] = [];
    const onNext = (index: number) => {
      return () => {
        calls.push(index);
        return true;
      };
    };
    const onStepChange = jest.fn();
    render(
      <Wizard
        steps={fourSteps({ 1: onNext(1), 2: onNext(2), 3: onNext(3) })}
        initialStep={3}
        onStepChange={onStepChange}
      />
    );

    await click('go 1');
    expect(current()).toBe('1');

    await click('go 3');
    expect(current()).toBe('3');
    expect(calls).toEqual([1, 2]);
    expect(onStepChange).toHaveBeenLastCalledWith({ stepIndex: 3 });
  });

  test('stops on the first step whose onNext refuses, so the user sees why', async () => {
    const onNext = jest.fn().mockResolvedValue(false);
    render(<Wizard steps={fourSteps({ 2: onNext })} initialStep={3} />);

    await click('go 1');
    await click('go 3');

    expect(current()).toBe('2');
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  test("stays when the current step's validation refuses", async () => {
    render(<Wizard steps={fourSteps({})} initialStep={3} />);

    await click('go 1');
    await click('block');
    await click('go 3');

    expect(current()).toBe('1');
  });

  test('never skips ahead to a step not reached yet', async () => {
    render(<Wizard steps={fourSteps({})} />);

    await click('go 2');
    expect(current()).toBe('0');

    await click('Next');
    await click('go 3');
    expect(current()).toBe('1');
  });

  test('keeps the steps reached marked done and clickable after going back', async () => {
    render(<Wizard steps={fourSteps({})} initialStep={3} />);

    await click('go 0');

    const indicators = screen.getAllByRole('button').filter((button) => {
      return button.textContent?.startsWith('✓');
    });
    expect(indicators).toHaveLength(3);

    await act(async () => {
      indicators[2].click();
    });
    expect(current()).toBe('3');

    await click('go 0');
    await click('Step 4');
    expect(current()).toBe('3');
  });
});
