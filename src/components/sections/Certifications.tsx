import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-primary">
            Certifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Courses & credentials
          </h2>
        </RevealOnScroll>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <RevealOnScroll key={cert.name} delay={index * 0.08}>
              <div className="flex h-full flex-col items-start gap-3 rounded-2xl border border-border bg-background p-5 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white">
                  <Award size={18} />
                </span>
                <div>
                  <h3 className="font-semibold">{cert.name}</h3>
                  <p className="text-sm text-muted">{cert.issuer}</p>
                </div>
                {cert.count && cert.count > 1 && (
                  <span className="mt-auto rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                    ×{cert.count}
                  </span>
                )}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
