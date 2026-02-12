interface Step {
  title: string;
  body: string;
}

interface StepperProps {
  steps: Step[];
}

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="rounded-3xl border border-ink/10 bg-white p-6"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-ocean">
            Step {index + 1}
          </p>
          <h4 className="mt-4 text-xl font-display text-ink">
            {step.title}
          </h4>
          <p className="mt-2 text-sm text-slate">{step.body}</p>
        </div>
      ))}
    </div>
  );
}
