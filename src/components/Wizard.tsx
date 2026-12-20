import type { ReactNode } from 'react';
import { Button } from './Button';
import { Stepper } from './Stepper';

export type WizardStep = {
  id: string;
  title: string;
  content: ReactNode;
  invalid?: boolean;
  optional?: ReactNode;
};

export function Wizard({
  steps,
  activeStep,
  onStepChange,
  onFinish,
  nextLabel = 'Next',
  backLabel = 'Back',
  finishLabel = 'Finish',
  linear = true,
}: {
  steps: WizardStep[];
  activeStep: number;
  onStepChange: (step: number) => void;
  onFinish?: () => void;
  nextLabel?: string;
  backLabel?: string;
  finishLabel?: string;
  linear?: boolean;
}) {
  const current = steps[activeStep];
  const last = activeStep >= steps.length - 1;
  return (
    <div className="tsui-wizard">
      <Stepper
        linear={linear}
        activeStep={activeStep}
        onStepClick={onStepChange}
        steps={steps.map((step) => ({ id: step.id, label: step.title, optional: step.optional }))}
      />
      <div className="tsui-wizard-body">{current?.content}</div>
      <div className="tsui-wizard-actions">
        <Button variant="secondary" disabled={activeStep === 0} onClick={() => onStepChange(activeStep - 1)}>
          {backLabel}
        </Button>
        {last ? (
          <Button disabled={current?.invalid} onClick={onFinish}>
            {finishLabel}
          </Button>
        ) : (
          <Button disabled={current?.invalid} onClick={() => onStepChange(activeStep + 1)}>
            {nextLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
