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
    icon: "award" as const,
    title: "Independent documentation ownership",
    body: "Served as sole Technical Writer at Evora and Grab A Grub, independently leading planning, content strategy, authoring, publishing, and maintenance with minimal supervision.",
    featured: true,
  },
  {
    icon: "trendingUp" as const,
    title: "Knowledge base from scratch",
    body: "Designed and built a customer-facing Document360 knowledge base for EvoSuite — information architecture, taxonomy, navigation, templates, and documentation governance.",
  },
  {
    icon: "bot" as const,
    title: "Developer docs & AI-assisted workflows",
    body: "Delivered API documentation, implementation guides, and troubleshooting content that improved customer self-service; introduced reusable templates and AI-assisted authoring for consistency.",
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
