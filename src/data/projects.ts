export type ProjectCategory = "full-stack" | "frontend" | "backend";

export type ProjectRepo = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repos: ProjectRepo[];
  liveUrl?: string;
  category: ProjectCategory;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "startpitch",
    title: "StartPitch",
    description:
      "A startup pitch platform where founders can publish, refine, and share their ideas. The most substantial project in my portfolio, with a dedicated Next.js/TypeScript frontend and a Python backend.",
    tags: ["Next.js", "TypeScript", "Python"],
    repos: [
      { label: "Frontend", url: "https://github.com/s-logika/startpitch-frontend" },
      { label: "Backend", url: "https://github.com/s-logika/startpitch-backend" },
    ],
    category: "full-stack",
    featured: true,
  },
  {
    slug: "inventoryhub",
    title: "InventoryHub",
    description:
      "A full-stack inventory management system built at a hackathon, with a staff dashboard and JWT-authenticated REST API backed by MySQL.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Flask", "Python", "MySQL"],
    repos: [
      { label: "Frontend", url: "https://github.com/s-logika/inventory-hub-frontend" },
      { label: "Backend", url: "https://github.com/s-logika/inventory-hub-backend" },
    ],
    category: "full-stack",
  },
  {
    slug: "show-trackr",
    title: "ShowTrackr",
    description:
      "A movie and TV show tracker built with vanilla JavaScript and the TVmaze API — browse, filter, and save shows, with account registration and login backed by localStorage.",
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "TVmaze API"],
    repos: [{ label: "Repo", url: "https://github.com/s-logika/show-tracker" }],
    category: "frontend",
  },
  {
    slug: "smart-todo-app",
    title: "Smart Todo App",
    description:
      "A todo app built with Next.js and TypeScript that persists tasks straight to localStorage — no backend required.",
    tags: ["Next.js", "TypeScript"],
    repos: [{ label: "Repo", url: "https://github.com/s-logika/smart-todo-app" }],
    category: "frontend",
  },
  {
    slug: "school-mgt-sys",
    title: "School Management System",
    description:
      "A full-stack student management system with a JWT-authenticated frontend and backend for handling student records.",
    tags: ["JavaScript", "JWT"],
    repos: [{ label: "Repo", url: "https://github.com/s-logika/-school-mgt-sys" }],
    category: "full-stack",
  },
];
