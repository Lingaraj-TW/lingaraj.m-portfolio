export type PrimaryNavItem =
  | {
      href: string;
      label: string;
      sectionId: "samples" | "experience" | "skills" | "contact";
    }
  | { href: string; label: string; sectionId?: undefined };

export const primaryNav: PrimaryNavItem[] = [
  { href: "#samples", label: "Samples", sectionId: "samples" },
  { href: "#experience", label: "Experience", sectionId: "experience" },
  { href: "#skills", label: "Skills", sectionId: "skills" },
  { href: "#contact", label: "Contact", sectionId: "contact" },
];

export const scrollSections = [
  { id: "samples", label: "Samples" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
