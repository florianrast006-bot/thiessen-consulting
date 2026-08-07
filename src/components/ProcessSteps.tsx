import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import type { ProcessStep } from "@/content/types";

interface ProcessStepsProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  statement: string;
  steps: ProcessStep[];
}

export default function ProcessSteps({ eyebrow, title, subtitle, statement, steps }: ProcessStepsProps) {
  return (
    <section className="section bg-primary-800 text-sand-100">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} tone="dark" />

        <div className="mt-16 grid gap-px overflow-hidden border border-sand-100/10 bg-sand-100/10 md:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col gap-4 bg-primary-800 p-6">
                <span className="font-mono text-sm text-copper-light">{step.number}</span>
                <h3 className="font-display text-lg font-medium">{step.title}</h3>
                <p className="text-sm leading-relaxed text-sand-200/75">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <blockquote className="mt-16 max-w-3xl border-l-2 border-copper pl-6 font-display text-xl italic leading-relaxed text-sand-100/90 md:text-2xl">
            &ldquo;{statement}&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
