"use client";

import { motion } from "motion/react";

type SkillChipProps = {
  name: string;
  accent: "primary" | "secondary" | "accent";
};

const accentClasses = {
  primary: "hover:border-primary hover:shadow-primary/20",
  secondary: "hover:border-secondary hover:shadow-secondary/20",
  accent: "hover:border-accent hover:shadow-accent/20",
};

export default function SkillChip({ name, accent }: SkillChipProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`inline-flex items-center rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground/90 shadow-sm transition-colors hover:shadow-md ${accentClasses[accent]}`}
    >
      {name}
    </motion.span>
  );
}
