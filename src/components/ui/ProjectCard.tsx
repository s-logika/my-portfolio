"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import { GithubIcon } from "@/components/ui/icons";

const categoryAccent: Record<ProjectCategory, string> = {
  "full-stack": "from-primary to-secondary",
  frontend: "from-secondary to-accent",
  backend: "from-accent to-primary",
};

const categoryLabel: Record<ProjectCategory, string> = {
  "full-stack": "Full-Stack",
  frontend: "Frontend",
  backend: "Backend",
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, rotate: -0.3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${categoryAccent[project.category]}`} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold">{project.title}</h3>
          {project.featured && (
            <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
              Featured
            </span>
          )}
        </div>

        <span className="mt-1 text-xs font-medium uppercase tracking-wide text-muted">
          {categoryLabel[project.category]}
        </span>

        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
          {project.repos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <GithubIcon size={16} />
              {project.repos.length > 1 ? repo.label : "View Repo"}
            </a>
          ))}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
