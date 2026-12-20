import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './Icon';

export type StepperStep = {
  id: string;
  label: ReactNode;
  optional?: ReactNode;
};

export type StepperOrientation = 'horizontal' | 'vertical';

export function Stepper({
  steps,
  activeStep,
  onStepClick,
  orientation = 'horizontal',
  linear = false,
}: {
  steps: StepperStep[];
  activeStep: number;
  onStepClick?: (index: number) => void;
  orientation?: StepperOrientation;
  linear?: boolean;
}) {
  return (
    <ol className={cx('tsui-stepper', `tsui-stepper-${orientation}`)} aria-label="Progress">
      {steps.map((step, index) => {
        const state = index < activeStep ? 'done' : index === activeStep ? 'active' : 'todo';
        const clickable = Boolean(onStepClick) && (!linear || index <= activeStep);
        const Head = clickable ? 'button' : 'span';
        return (
          <li
            key={step.id}
            className={cx('tsui-step', `tsui-step-${state}`)}
            aria-current={state === 'active' ? 'step' : undefined}
          >
            <Head
              {...(clickable
                ? { type: 'button' as const, onClick: () => onStepClick?.(index) }
                : {})}
              className="tsui-step-head"
            >
              <span className="tsui-step-index" aria-hidden>
                {state === 'done' ? <Icon name="check" size={14} /> : index + 1}
              </span>
              <span className="tsui-step-copy">
                <span className="tsui-step-label">{step.label}</span>
                {step.optional ? <span className="tsui-step-optional">{step.optional}</span> : null}
                <span className="tsui-sr-only">
                  {state === 'done' ? 'Completed' : state === 'active' ? 'Current' : 'Upcoming'}
                </span>
              </span>
            </Head>
            {index < steps.length - 1 ? <span className="tsui-step-line" aria-hidden /> : null}
          </li>
        );
      })}
    </ol>
  );
}
