import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProcessIllustration } from "@/components/home/process-illustration";
import type { ProcessStep } from "@/components/home/how-it-works-content";

type ProcessStepCardProps = {
  step: ProcessStep;
};

export function ProcessStepCard({ step }: ProcessStepCardProps) {
  return (
    <Card className="group flex h-full flex-col border-border/80 bg-card/95 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-emerald-900/10">
      <CardHeader className="gap-3 pb-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary ring-1 ring-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
            {String(step.stepNumber).padStart(2, "0")}
          </span>
          <span className="text-[11px] font-semibold tracking-widest text-muted-foreground/60 uppercase">
            Step {step.stepNumber}
          </span>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden rounded-xl bg-linear-to-b from-emerald-50/90 to-lime-50/40 px-3 py-4 ring-1 ring-emerald-100/80">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <ProcessIllustration
            kind={step.illustration}
            className="relative h-auto w-full max-w-[150px] transition-transform duration-300 group-hover:scale-105 motion-safe:group-hover:-translate-y-0.5"
          />
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-2">
        <CardTitle className="text-base leading-snug font-semibold transition-colors group-hover:text-primary">
          {step.title}
        </CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">
          {step.description}
        </p>
      </CardContent>
    </Card>
  );
}
