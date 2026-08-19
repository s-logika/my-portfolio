import { projects } from "@/data/projects";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-secondary">
            Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Things I&apos;ve built
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            A selection of projects from my GitHub — spanning full-stack
            apps, hackathon builds, and frontend experiments.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <RevealOnScroll
              key={project.slug}
              delay={index * 0.08}
              className={project.featured ? "lg:col-span-2" : undefined}
            >
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
