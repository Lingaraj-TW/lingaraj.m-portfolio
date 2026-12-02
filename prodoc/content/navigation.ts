export type PrimaryNavItem =
  | {
      href: string;
      label: string;
      sectionId: "prodoc-demo" | "ecosystem" | "products";
    }
  | { href: string; label: string; sectionId?: undefined };

export const primaryNav: PrimaryNavItem[] = [
  { href: "/platform", label: "Platform" },
  { href: "/documentation", label: "Docs" },
  { href: "/proapi", label: "ProAPI" },
  { href: "/profeed", label: "ProFeed" },
  { href: "/proinsights", label: "ProInsights" },
];

export const scrollSections = [
  { id: "prodoc-demo", label: "ProDoc" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "products", label: "Products" },
] as const;
