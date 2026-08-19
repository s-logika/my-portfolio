import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent">
            Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Where I&apos;ve studied
          </h2>
        </RevealOnScroll>

        <div className="relative mt-12 flex flex-col gap-10 border-l-2 border-border pl-8 sm:pl-10">
          {education.map((entry, index) => (
            <RevealOnScroll key={entry.institution} delay={index * 0.1}>
              <div className="relative">
                <span className="absolute -left-[calc(2rem+9px)] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-md sm:-left-[calc(2.5rem+9px)]">
                  <GraduationCap size={16} />
                </span>
                <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                  <span className="inline-block rounded-full bg-background px-3 py-1 font-mono text-xs text-muted">
                    {entry.period}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">
                    {entry.institution}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {entry.degree}
                    {entry.field ? ` · ${entry.field}` : ""}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
