export type Certification = {
  name: string;
  issuer: string;
  count?: number;
};

export const certifications: Certification[] = [
  { name: "JavaScript", issuer: "Certification" },
  { name: "HP LIFE", issuer: "HP LIFE", count: 2 },
  { name: "Sololearn Certificate", issuer: "Sololearn" },
  { name: "Python", issuer: "Certification" },
];
