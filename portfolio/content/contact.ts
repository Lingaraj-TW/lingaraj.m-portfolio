/** Portfolio card — set NEXT_PUBLIC_SITE_URL after Vercel deploy (e.g. https://lingaraj-m-portfolio.vercel.app). */
export function getPortfolioContactLink(): { value: string; href: string } {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  const href = raw
    ? raw.startsWith("http")
      ? raw.replace(/\/$/, "")
      : `https://${raw.replace(/\/$/, "")}`
    : "https://lingaraj-m-portfolio.vercel.app";

  return {
    href,
    value: href.replace(/^https?:\/\//, ""),
  };
}

/** Rotating focus topics in the contact section hero. */
export const contactOpportunityRoles = [
  "API Documentation",
  "Docs-as-Code",
  "AI Documentation",
] as const;

export const contactSubjectOptions = [
  { value: "collaboration", label: "Collaboration" },
  { value: "knowledge-sharing", label: "Knowledge Sharing" },
  { value: "api-docs", label: "API & Docs-as-Code" },
  { value: "ai-docs", label: "AI Documentation" },
  { value: "other", label: "Other" },
] as const;

export type ContactSubjectValue = (typeof contactSubjectOptions)[number]["value"];

export const contactSocialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lingarajm/",
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    href: "https://github.com/Lingaraj-TW",
    icon: "github" as const,
  },
] as const;

export const contactPage = {
  metadata: {
    title: "Contact",
    description:
      "Open to collaboration and knowledge sharing. Get in touch about API docs, Docs-as-Code, or AI documentation.",
  },
  heading: "Contact",
  intro: "Open to collaboration and knowledge sharing.",
  connectLead: "Let's connect on",
  directContactLabel: "Direct Contact",
  madeInIndia: "Made with ♥ in India",
  links: [
    {
      icon: "mail" as const,
      label: "Email",
      value: "lingaraj.m.tw@gmail.com",
      href: "mailto:lingaraj.m.tw@gmail.com?subject=Portfolio%20Inquiry",
      external: false,
    },
    {
      icon: "globe" as const,
      label: "Portfolio",
      value: "lingaraj-m-portfolio.vercel.app",
      href: "https://lingaraj-m-portfolio.vercel.app",
      external: true,
    },
    {
      icon: "linkedin" as const,
      label: "LinkedIn",
      value: "linkedin.com/in/lingarajm",
      href: "https://www.linkedin.com/in/lingarajm/",
      external: true,
    },
  ],
};

export const quickFacts = {
  title: "Quick Facts",
  footerNote:
    "Built by Linga Raj M — Senior Technical Writer | AI Documentation.",
  rows: [
    {
      label: "Availability",
      values: [
        { text: "Open to collaboration and knowledge sharing.", muted: false },
      ],
    },
    {
      label: "Languages",
      values: [{ text: "English · Tamil", muted: true }],
    },
    {
      label: "Domains",
      values: [
        {
          text: "Healthcare SaaS · SAP Enterprise Resource Planning (ERP) · Enterprise B2B · E-commerce Applications",
          muted: true,
        },
      ],
    },
    {
      label: "AI Tools",
      accent: true,
      values: [
        {
          text: "Claude AI · ChatGPT · Microsoft Copilot Studio · Cursor",
          muted: true,
        },
        {
          text: "AI Agents · Grammarly Business · Notion AI",
          muted: true,
        },
      ],
    },
    {
      label: "Formats",
      values: [
        {
          text: "Docs-as-Code · Hugo · Docusaurus · XML · DITA · Markdown · OpenAPI · JSON · YAML",
          muted: true,
        },
      ],
    },
  ],
};

export const footer = {
  brand: {
    description:
      "Clear Docs. Better Products. API docs, Docs-as-Code workflows, and AI-assisted documentation.",
  },
  navigate: [
    { label: "Home", href: "/" },
    { label: "Samples", href: "/#samples" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
  connect: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/lingarajm/",
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com/Lingaraj-TW",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:lingaraj.m.tw@gmail.com?subject=Portfolio%20Inquiry",
    },
  ],
  builtWith: {
    philosophy: "Clear Docs. Better Products.",
    powered: "API Docs · Docs-as-Code · AI Documentation",
  },
  /** @deprecated Use footer.builtWith — kept for simple consumers */
  tagline: "Clear Docs. Better Products.",
  copyright: "Linga Raj M — Senior Technical Writer | AI Documentation",
};
