export const siteBrand = {
  name: "Linga Raj M",
  subtitle: "Documentation Platform Strategist",
};

export const hero = {
  eyebrow:
    "Documentation Platform Strategist | Senior Technical Writer • Chennai, India",
  headline: "Documentation Ecosystems for Modern SaaS Teams",
  subtitle:
    "I design documentation platforms, AI-powered knowledge experiences, developer portals, feedback systems, and analytics-driven content ecosystems that improve product adoption and customer success.",
  primaryCta: {
    label: "Contact Me",
    href: "#contact",
  },
  secondaryCta: {
    label: "View Experience",
    href: "#experience",
  },
  capabilityPills: [
    "Documentation Platforms",
    "AI Documentation",
    "Developer Experience",
    "Documentation Analytics",
    "Feedback Operations",
    "SaaS Product Docs",
  ],
};

export const achievementsSection = {
  heading: "Key achievements",
  description:
    "Documentation architecture, knowledge programs, and AI workflow automation — outcomes that scale documentation like a product.",
};

export const highlights = [
  {
    icon: "bot" as const,
    title: "AI agents & automated doc workflows",
    body: "Designed and implemented multiple AI agents — including a Technical Writer Support Agent, Release Notes Generator, Communications Agent, and API Documentation Agents — plus AI-assisted API workflows.",
    featured: true,
  },
  {
    icon: "trendingUp" as const,
    title: "Docs-as-Code & Document360 KB from scratch",
    body: "Implemented a Hugo, Git, and VS Code Docs-as-Code publishing workflow at Cognizant, and designed EvoSuite's Document360 knowledge base from scratch with IA, taxonomy, templates, and governance.",
  },
  {
    icon: "award" as const,
    title: "Independent ownership & localization",
    body: "Served as sole Technical Writer across two organizations (Evora and Grab A Grub), owning end-to-end documentation lifecycles and delivering English source content for German and Spanish localization.",
  },
] as const;

/** What I deliver — pillars and hiring CTA (toolkit lives in #skills). */
export const closingSection = {
  eyebrow: "What I build",
  title: "Documentation ecosystems that improve adoption and DX",
  description:
    "I build documentation platforms engineers trust and customers actually use — with AI assistance, feedback loops, and analytics that close the improvement cycle.",
  pillars: [
    {
      icon: "fileCode" as const,
      title: "Documentation platforms",
      body: "Docs-as-Code pipelines, MDX authoring, API references, and developer portals aligned with release trains.",
    },
    {
      icon: "sparkles" as const,
      title: "AI-powered knowledge systems",
      body: "Citation-based assistants, smart search, and content gap detection — not generic AI filler.",
    },
    {
      icon: "loop" as const,
      title: "Feedback-driven improvement",
      body: "Reader signals, triage workflows, and analytics loops that continuously raise documentation quality.",
    },
  ],
  cta: {
    headline: "Let's build documentation that scales with your product",
    subline: "Open to full-time, contract, and freelance roles — remote or on-site in India.",
    actions: [
      { label: "View skills", href: "#skills", variant: "secondary" as const },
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
