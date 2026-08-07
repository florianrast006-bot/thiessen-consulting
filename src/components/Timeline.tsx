import Reveal from "./Reveal";
import type { TimelineItem } from "@/content/types";

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {items.map((item, i) => (
        <Reveal key={`${item.period}-${item.title}`} delay={i * 0.05} as="li">
          <div className="relative">
            <span className="absolute -left-[2.35rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-primary bg-sand-100" />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper-dark">{item.period}</p>
            <h3 className="mt-1.5 font-display text-lg font-medium text-ink">{item.title}</h3>
            <p className="mt-1 text-sm text-ink-muted">{item.place}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
