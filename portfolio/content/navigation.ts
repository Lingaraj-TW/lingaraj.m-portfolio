export type PrimaryNavItem =
  | {
      href: string;
      label: string;
      sectionId: "experience" | "skills" | "contact";
    }
  | { href: string; label: string; sectionId?: undefined };

export const primaryNav: PrimaryNavItem[] = [
  { href: "#experience", label: "Experience", sectionId: "experience" },
  { href: "#skills", label: "Skills", sectionId: "skills" },
  { href: "#contact", label: "Contact", sectionId: "contact" },
];

export const scrollSections = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
