export type Education = {
  institution: string;
  degree: string;
  field?: string;
  period: string;
};

export const education: Education[] = [
  {
    institution: "Uki Technology School",
    degree: "Full Stack Web Development",
    period: "Feb 2026 – Aug 2026",
  },
  {
    institution: "J/Uduvil Girl's College",
    degree: "G.C.E Advanced Level",
    field: "Physical Sciences",
    period: "2016 – 2024",
  },
];
