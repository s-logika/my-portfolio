export type SkillCategory =
  | "Languages"
  | "Frameworks & Libraries"
  | "Tools & Platforms"
  | "Professional";

export type Skill = {
  name: string;
  category: SkillCategory;
};

export const skills: Skill[] = [
  { name: "JavaScript", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },

  { name: "Next.js", category: "Frameworks & Libraries" },
  { name: "React", category: "Frameworks & Libraries" },
  { name: "Flask", category: "Frameworks & Libraries" },
  { name: "Tailwind CSS", category: "Frameworks & Libraries" },
  { name: "Bootstrap 5", category: "Frameworks & Libraries" },

  { name: "Git & GitHub", category: "Tools & Platforms" },
  { name: "MySQL", category: "Tools & Platforms" },
  { name: "JWT Auth", category: "Tools & Platforms" },
  { name: "Vercel", category: "Tools & Platforms" },

  { name: "Leadership", category: "Professional" },
  { name: "Team Building", category: "Professional" },
];

export const skillCategories: SkillCategory[] = [
  "Languages",
  "Frameworks & Libraries",
  "Tools & Platforms",
  "Professional",
];
