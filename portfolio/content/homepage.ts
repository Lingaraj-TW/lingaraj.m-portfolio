export const siteBrand = {
  name: "Linga Raj M",
  subtitle: "Senior Technical Writer | AI Documentation",
};

export const hero = {
  eyebrow: "Senior Technical Writer | AI Documentation • Chennai, India",
  tagline: "Clear Docs. Better Products.",
  headline:
    "I build API docs and AI-assisted documentation workflows for SaaS teams.",
  subtitle:
    "I write REST API references, Docs-as-Code guides, SaaS knowledge bases, and AI-assisted documentation workflows in plain, structured English.",
  primaryCta: {
    label: "View Work Samples",
    href: "#samples",
  },
  secondaryCta: {
    label: "Contact Me",
    href: "#contact",
  },
  capabilityPills: [
    "API Documentation",
    "AI Documentation",
    "Docs-as-Code",
    "SaaS Product Docs",
    "Knowledge Bases",
    "Structured Authoring",
  ],
};

export const workSamplesSection = {
  eyebrow: "Work Samples",
  title: "Fictional documentation samples and workflows",
  description:
    "Original, non-confidential examples showing how I structure API references, Hugo Docs-as-Code pipelines, and AI-assisted release notes.",
};

export const achievementsSection = {
  heading: "Key highlights",
  description:
    "Focused on clear writing, structured Docs-as-Code workflows, and practical AI-assisted documentation.",
};

export const highlights = [
  {
    icon: "bot" as const,
    title: "AI-assisted documentation workflows",
    body: "Design repeatable AI agent workflows for release notes, API doc drafts, and team updates with human editorial review before publishing.",
    featured: true,
  },
  {
    icon: "trendingUp" as const,
    title: "Docs-as-Code & knowledge bases",
    body: "Build version-controlled documentation portals using Hugo, Docusaurus, Git, and Markdown, plus structured SaaS knowledge bases.",
  },
  {
    icon: "award" as const,
    title: "REST API & developer guides",
    body: "Write clear endpoint references, request/response examples, authentication steps, and troubleshooting guides using OpenAPI and Postman.",
  },
] as const;

/** What I build — 3 core areas + collaboration CTA. */
export const closingSection = {
  eyebrow: "What I build",
  title: "Clear documentation for modern SaaS teams",
  description:
    "I create structured API guides, Docs-as-Code portals, and human-reviewed AI workflows that help developers and end users get answers fast.",
  pillars: [
    {
      icon: "fileCode" as const,
      title: "API & developer docs",
      body: "OpenAPI specifications, endpoint references, request/response examples, and clear error documentation.",
    },
    {
      icon: "sparkles" as const,
      title: "AI-assisted doc workflows",
      body: "Structured prompts and agent pipelines for release notes and doc drafts with mandatory human review.",
    },
    {
      icon: "loop" as const,
      title: "Docs-as-Code publishing",
      body: "Hugo and Docusaurus portals managed in Git with clean folder structures, templates, and peer reviews.",
    },
  ],
  cta: {
    headline: "Let's connect on documentation and AI workflows",
    subline: "Open to collaboration and knowledge sharing.",
    actions: [
      { label: "View Work Samples", href: "#samples", variant: "secondary" as const },
      {
        label: "Download resume",
        href: "/downloads/Linga_Raj_M_Resume.pdf",
        variant: "secondary" as const,
        download: true,
      },
      { label: "Contact me", href: "#contact", variant: "primary" as const },
    ],
  },
};
