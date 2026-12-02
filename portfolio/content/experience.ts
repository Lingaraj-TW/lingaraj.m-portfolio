export type ExperienceMetric = {
  value: string;
  label: string;
};

export type ExperienceEntry = {
  org: string;
  orgContext?: string;
  role: string;
  roleDetail?: string;
  employmentType: string;
  period: string;
  location: string;
  bullets: string[];
  tags?: string[];
  metrics?: ExperienceMetric[];
  current?: boolean;
};

export const experiencePage = {
  metadata: {
    title: "Experience",
    description:
      "Technical writing across healthcare SaaS, SAP ERP, and e-commerce — developer documentation, API references, Docs-as-Code (Hugo, Git), and AI documentation agents.",
  },
  heading: "Experience",
  homeIntro:
    "Eight-plus years leading end-to-end documentation for enterprise software — independently owning planning, authoring, reviews, and publishing across Healthcare and SAP ERP products, with a focus on developer documentation, API references, Docs-as-Code, and AI agents.",
  educationHeading: "Education",
};

export const experience: ExperienceEntry[] = [
  {
    org: "Cognizant Technology Solutions",
    orgContext: "TriZetto QNXT · Healthcare SaaS Platform",
    role: "Senior Technical Writer",
    roleDetail: "Senior Associate",
    employmentType: "Full-time",
    period: "Oct 2024 – Present",
    location: "Chennai, India",
    current: true,
    tags: [
      "Developer Documentation",
      "API Documentation",
      "Swagger / OpenAPI",
      "Postman",
      "AI Agents",
      "Docs-as-Code",
      "Hugo",
      "Git · VS Code",
      "Docusaurus",
      "Azure DevOps",
      "Confluence",
      "Claude",
    ],
    bullets: [
      "Independently own the end-to-end documentation lifecycle for TriZetto QNXT Healthcare SaaS releases, including planning, content development, technical reviews, publishing, and post-release maintenance.",
      "Develop REST API and web services documentation using Swagger/OpenAPI and Postman, covering endpoints, request/response models, authentication, and integration workflows.",
      "Designed and developed multiple AI agents to automate technical documentation workflows — including a Technical Writer Support Agent, Release Notes Generator, Communications Agent, and API Documentation Agents.",
      "Lead the AI-assisted API documentation initiative and implemented a Docs-as-Code workflow using Hugo, Visual Studio Code, and Git for version-controlled publishing to a customer-facing documentation portal.",
      "Partner with Product Managers, Software Engineers, QA Engineers, and SMEs in Agile sprint/release planning; lead SME review cycles and mentor writers on style guide compliance and peer review.",
    ],
  },
  {
    org: "Evora IT Solutions Pvt. Ltd.",
    orgContext: "EvoSuite · SAP ERP SaaS Platform",
    role: "Technical Writer",
    employmentType: "Full-time",
    period: "Jun 2022 – Oct 2024",
    location: "Bengaluru, India",
    tags: [
      "Sole Technical Writer",
      "Document360",
      "Knowledge Base",
      "Installation Guides",
      "Configuration Guides",
      "Release Notes",
      "Localization (DE/ES)",
      "Jira · Confluence",
    ],
    bullets: [
      "Served as sole Technical Writer for the EvoSuite product suite, independently owning the documentation lifecycle from planning and information gathering through authoring, publishing, and ongoing maintenance.",
      "Designed and launched a customer-facing knowledge base from scratch using Document360 — defining information architecture, navigation, taxonomy, templates, and documentation standards.",
      "Created installation, configuration, and administrator guides, release notes, troubleshooting guides, and FAQs aligned with Agile sprint releases, and performed hands-on product validation before publication.",
      "Produced English source documentation for German and Spanish localization, collaborating with translation teams to ensure technical accuracy and terminology consistency.",
    ],
  },
  {
    org: "Grab A Grub Services Pvt. Ltd.",
    role: "Technical Writer",
    employmentType: "Full-time",
    period: "Aug 2021 – Jun 2022",
    location: "Bengaluru, India",
    tags: [
      "Sole Technical Writer",
      "User Guides",
      "Knowledge Base",
      "PRDs & BRDs",
      "Release Notes",
      "Mobile & Web Apps",
    ],
    bullets: [
      "Served as sole Technical Writer for web and mobile products, owning documentation from SME requirement gathering through publishing and ongoing maintenance.",
      "Partnered with Product Managers, Business Analysts, Engineers, QA, and UI/UX Designers on feature discussions, UI reviews, and sprint activities to ship release-ready documentation.",
      "Created user guides, functional specifications, release notes, knowledge base articles, PRDs, BRDs, and process documentation for internal teams and end users.",
    ],
  },
  {
    org: "Cades Studec Technologies India Pvt. Ltd.",
    role: "Technical Writer",
    employmentType: "Full-time",
    period: "Mar 2018 – Aug 2021",
    location: "Bengaluru, India",
    tags: [
      "XML / DITA",
      "Structured Authoring",
      "Arbortext Editor",
      "MadCap Flare",
      "Technical Manuals",
      "DDLC",
    ],
    bullets: [
      "Managed the complete Document Development Lifecycle (DDLC) with XML/DITA structured authoring and single-source publishing across multiple output formats.",
      "Created and maintained technical manuals and procedural documentation with engineering SMEs, meeting customer, regulatory, and quality requirements.",
      "Used Arbortext Editor and MadCap Flare for structured publications while maintaining content reuse, consistency, and version control through review and QA cycles.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.)",
  school: "Adhiyamaan College of Engineering · Hosur",
  period: "2013–2017 · CGPA 8.0/10",
};
