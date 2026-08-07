import Reveal from "./Reveal";
import type { FactItem } from "@/content/types";

interface FactStripProps {
  title: string;
  items: FactItem[];
}

export default function FactStrip({ title, items }: FactStripProps) {
  return (
    <section className="border-y border-line bg-sand-50">
      <div className="container-page py-14">
        <Reveal>
          <p className="eyebrow mb-8">{title}</p>
        </Reveal>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="flex h-full items-start gap-3 border-l-2 border-primary/30 pl-4">
                <p className="text-sm leading-snug text-ink">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
