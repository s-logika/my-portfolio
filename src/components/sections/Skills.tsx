import { skillCategories, skills } from "@/data/skills";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SkillChip from "@/components/ui/SkillChip";

const accents = ["primary", "secondary", "accent"] as const;

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-secondary">
            Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            What I work with
          </h2>
        </RevealOnScroll>

        <div className="mt-12 flex flex-col gap-10">
          {skillCategories.map((category, categoryIndex) => (
            <RevealOnScroll key={category} delay={categoryIndex * 0.08}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
                {category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill, index) => (
                    <SkillChip
                      key={skill.name}
                      name={skill.name}
                      accent={accents[index % accents.length]}
                    />
                  ))}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
