export type Certification = {
  code: string;
  name: string;
  description: string;
};

export const certifications: Certification[] = [
  {
    code: "FSC",
    name: "Forest Stewardship Council",
    description:
      "Wood sourced from responsibly managed forests. Chain-of-custody certified.",
  },
  {
    code: "BSCI",
    name: "Business Social Compliance Initiative",
    description:
      "Audited social standards across our production lines and supply chain.",
  },
  {
    code: "ISO 9001",
    name: "Quality Management",
    description:
      "Documented quality processes from sampling through container loading.",
  },
  {
    code: "TÜV",
    name: "TÜV Tested",
    description:
      "Independent durability and safety testing for outdoor furniture systems.",
  },
];
