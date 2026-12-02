import {
  contactPage,
  quickFacts,
} from "@/content/contact";
import { education, experience, experiencePage } from "@/content/experience";
import {
  achievementsSection,
  closingSection,
  hero,
  highlights,
  siteBrand,
} from "@/content/homepage";
import { techStackSection } from "@/content/skills";

export type AssistantAction = {
  label: string;
  href: string;
  sectionId?: "experience" | "skills" | "contact";
  download?: boolean;
};

export type AssistantReplyPayload = {
  reply: string;
  followUps: string[];
  action?: AssistantAction;
};

export const PRESET_QUESTIONS: readonly string[] = [
  "What is Linga's work experience?",
  "What API & Docs-as-Code skills does he have?",
  "Tell me about his key achievements",
  "What AI & documentation tools does he use?",
  "Is he available for full-time or contract roles?",
  "How can I contact him or get his resume?",
] as const;

export function buildPortfolioKnowledgeText(): string {
  const experienceLines = experience
    .map(
      (e) =>
        `- ${e.role}${e.roleDetail ? ` (${e.roleDetail})` : ""} at ${e.org}${e.orgContext ? ` [${e.orgContext}]` : ""} (${e.period}, ${e.location}): ${e.bullets.join(" ")}`,
    )
    .join("\n");

  const skillLines = techStackSection.categories
    .map(
      (cat) =>
        `- ${cat.title}: ${cat.tools.map((t) => t.name).join(", ")}`,
    )
    .join("\n");

  const factLines = quickFacts.rows
    .map(
      (row) =>
        `- ${row.label}: ${row.values.map((v) => v.text).join(" | ")}`,
    )
    .join("\n");

  const highlightLines = highlights
    .map((h) => `- ${h.title}: ${h.body}`)
    .join("\n");

  const contactLines = contactPage.links
    .map((l) => `- ${l.label}: ${l.value} (${l.href})`)
    .join("\n");

  return `
# ${siteBrand.name} — ${siteBrand.subtitle}
Summary: ${hero.eyebrow}. ${hero.subtitle}

## What He Builds
${closingSection.description}
${closingSection.pillars.map((p) => `- ${p.title}: ${p.body}`).join("\n")}
Availability note: ${closingSection.cta.subline}

## Quick Facts
${factLines}

## Work Experience (8+ years)
${experiencePage.homeIntro}
${experienceLines}

## Education
- ${education.degree}, ${education.school} (${education.period})

## Key Achievements
${achievementsSection.description}
${highlightLines}

## Skills & Tech Stack
${skillLines}

## Contact & Resume
${contactLines}
- GitHub: https://github.com/Lingaraj-TW
- Resume PDF: /downloads/Linga_Raj_M_Resume.pdf
`.trim();
}

function includesAny(text: string, terms: string[]): boolean {
  return terms.some((t) => text.includes(t));
}

export function inferActionAndFollowUps(query: string): {
  action?: AssistantAction;
  followUps: string[];
} {
  const q = query.toLowerCase();

  if (
    includesAny(q, [
      "contact",
      "email",
      "phone",
      "linkedin",
      "github",
      "reach",
      "hire",
      "available",
      "availability",
      "contract",
      "full-time",
      "freelance",
      "location",
    ])
  ) {
    return {
      action: { label: "Go to Contact", href: "#contact", sectionId: "contact" },
      followUps: [
        "How can I contact him or get his resume?",
        "What is Linga's work experience?",
        "What API & Docs-as-Code skills does he have?",
      ],
    };
  }

  if (includesAny(q, ["resume", "cv", "download", "pdf"])) {
    return {
      action: {
        label: "Download Resume (PDF)",
        href: "/downloads/Linga_Raj_M_Resume.pdf",
        download: true,
      },
      followUps: [
        "What is Linga's work experience?",
        "Is he available for full-time or contract roles?",
      ],
    };
  }

  if (
    includesAny(q, [
      "skill",
      "tool",
      "stack",
      "api",
      "openapi",
      "swagger",
      "postman",
      "docs-as-code",
      "dita",
      "xml",
      "markdown",
      "ai",
      "diataxis",
      "document360",
      "docusaurus",
      "confluence",
      "flare",
      "arbortext",
    ])
  ) {
    return {
      action: { label: "Explore Skills", href: "#skills", sectionId: "skills" },
      followUps: [
        "What is Linga's work experience?",
        "Tell me about his key achievements",
        "Is he available for full-time or contract roles?",
      ],
    };
  }

  if (
    includesAny(q, [
      "experience",
      "work",
      "career",
      "company",
      "companies",
      "cognizant",
      "evora",
      "grab",
      "cades",
      "trizetto",
      "evosuite",
      "education",
      "degree",
      "college",
      "achievement",
    ])
  ) {
    return {
      action: {
        label: "View Experience",
        href: "#experience",
        sectionId: "experience",
      },
      followUps: [
        "What API & Docs-as-Code skills does he have?",
        "What AI & documentation tools does he use?",
        "Is he available for full-time or contract roles?",
      ],
    };
  }

  return {
    followUps: [
      "What is Linga's work experience?",
      "What API & Docs-as-Code skills does he have?",
      "How can I contact him or get his resume?",
    ],
  };
}

export function answerPortfolioQuestion(query: string): AssistantReplyPayload {
  const q = query.trim().toLowerCase();
  const { action, followUps } = inferActionAndFollowUps(q);

  if (!q) {
    return {
      reply:
        "Ask me anything about Linga Raj M's 8+ years of technical writing experience, API & Docs-as-Code skills, tools, or availability.",
      followUps: PRESET_QUESTIONS.slice(0, 3),
    };
  }

  if (
    /^(hi|hello|hey|howdy|good (morning|afternoon|evening))\b/.test(q) ||
    q === "help"
  ) {
    return {
      reply:
        "Hi! I'm Linga Raj M's portfolio assistant. You can ask about his work experience, API & Docs-as-Code skills, AI workflows, or how to get in touch.",
      followUps: PRESET_QUESTIONS.slice(0, 4),
    };
  }

  if (includesAny(q, ["thank", "thanks", "thx"])) {
    return {
      reply:
        "You're welcome! Let me know if you'd like to explore his experience, tech stack, or contact details.",
      followUps: PRESET_QUESTIONS.slice(0, 3),
    };
  }

  if (includesAny(q, ["cognizant", "trizetto", "qnxt", "current role", "present", "hugo"])) {
    return {
      reply:
        "Since Oct 2024, Linga has served as **Senior Technical Writer (Senior Associate)** at **Cognizant Technology Solutions** (Chennai) for TriZetto QNXT (Healthcare SaaS). He owns the end-to-end documentation lifecycle, writes REST API docs with Swagger/OpenAPI and Postman, built multiple **AI agents** (Technical Writer Support Agent, Release Notes Generator, Communications Agent, API Documentation Agents), and implemented a **Hugo, VS Code, and Git** Docs-as-Code portal.",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["evora", "evosuite", "document360", "sap"])) {
    return {
      reply:
        "At **Evora IT Solutions** (Jun 2022 – Oct 2024, Bengaluru), Linga was the sole Technical Writer for EvoSuite (SAP ERP SaaS). He designed and launched a customer-facing **Document360** knowledge base from scratch — covering IA, taxonomy, templates, governance, and localization-ready source docs (DE/ES).",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["grab", "cades", "xml", "dita", "arbortext", "flare"])) {
    return {
      reply:
        "Previously, Linga was sole Technical Writer at **Grab A Grub Services** (2021–2022) writing user guides, PRDs/BRDs, and KB articles, and worked at **CADES Studec Technologies** (2018–2021) managing the XML/DITA Document Development Lifecycle using **Arbortext Editor** and **MadCap Flare**.",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["education", "degree", "college", "hosur", "cgpa"])) {
    return {
      reply: `Linga holds a **${education.degree}** from **${education.school}** (${education.period}).`,
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["achievement", "highlight", "impact", "sole"])) {
    return {
      reply:
        "Key highlights:\n- **AI agents & automation:** Built Technical Writer Support, Release Notes Generator, Communications, and API Documentation Agents.\n- **Docs-as-Code portal:** Implemented a Hugo, Git, and VS Code publishing workflow at Cognizant.\n- **Knowledge base from scratch:** Built EvoSuite's Document360 KB (IA, taxonomy, templates, governance) and led documentation as sole Technical Writer across two organizations (plus DE/ES localization).",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["experience", "work", "career", "background", "year", "history"])) {
    return {
      reply:
        "Linga has **8+ years** of experience leading end-to-end documentation across Healthcare SaaS, SAP ERP, and B2B/e-commerce:\n- **Cognizant** (Oct 2024–Present): Senior Technical Writer — TriZetto QNXT, REST API docs, AI agents & Hugo Docs-as-Code\n- **Evora IT Solutions** (2022–2024): Sole Technical Writer — EvoSuite, Document360 KB & DE/ES localization\n- **Grab A Grub** (2021–2022): Sole Technical Writer — Web/mobile & PRDs/BRDs\n- **Cades Studec** (2018–2021): Technical Writer — XML/DITA structured authoring",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["ai ", "ai&", "ai &", "chatgpt", "claude", "copilot", "cursor", "notion", "agent"])) {
    return {
      reply:
        "Linga builds **AI agents** (Technical Writer Support Agent, Release Notes Generator, Communications Agent, API Documentation Agents) and uses **Claude, ChatGPT, Microsoft Copilot Studio, Cursor, GitHub Copilot, Grammarly Business, and Notion AI**, paired with **Hugo, Docusaurus, Document360, Confluence, MadCap Flare, Snagit, and Camtasia**.",
      action: { label: "Explore Skills", href: "#skills", sectionId: "skills" },
      followUps,
    };
  }

  if (includesAny(q, ["api", "swagger", "openapi", "postman", "docs-as-code", "docs as code", "skill", "tool", "stack", "diataxis"])) {
    return {
      reply:
        "His core technical stack spans **Swagger/OpenAPI, Postman, Git, GitHub, Azure DevOps, VS Code**, and **Docs-as-Code** (`Hugo`, `Docusaurus`, `Markdown`, `XML`, `DITA`, `JSON`, `YAML`, `HTML5/CSS3`), along with **Confluence, Document360, MadCap Flare, Adobe RoboHelp, Arbortext Editor**, and **Diátaxis / Information Architecture**.",
      action: { label: "Explore Skills", href: "#skills", sectionId: "skills" },
      followUps,
    };
  }

  if (includesAny(q, ["available", "availability", "hire", "hiring", "role", "contract", "full-time", "freelance", "remote", "location", "language", "domain"])) {
    return {
      reply:
        "Linga is open to **full-time, contract, and freelance** roles — on-site in **Chennai, Bangalore, or Hyderabad**, as well as **remote (India & International)**. He works in **English & Tamil** across Healthcare SaaS, SAP ERP, Enterprise B2B, and E-commerce.",
      action: { label: "Go to Contact", href: "#contact", sectionId: "contact" },
      followUps,
    };
  }

  if (includesAny(q, ["contact", "email", "phone", "linkedin", "github", "resume", "cv", "reach"])) {
    return {
      reply:
        "You can reach Linga directly:\n- **Email:** lingaraj.m.tw@gmail.com\n- **Phone:** +91 90038 63614\n- **LinkedIn:** linkedin.com/in/lingarajm\n- **GitHub:** github.com/Lingaraj-TW\nYou can also use the contact form or download his resume PDF directly.",
      action: q.includes("resume") || q.includes("cv")
        ? {
            label: "Download Resume (PDF)",
            href: "/downloads/Linga_Raj_M_Resume.pdf",
            download: true,
          }
        : { label: "Go to Contact", href: "#contact", sectionId: "contact" },
      followUps,
    };
  }

  if (includesAny(q, ["who is", "who's", "about linga", "summary", "overview"])) {
    return {
      reply:
        "**Linga Raj M** is a **Senior Technical Writer & Documentation Platform Strategist** based in Chennai, India with 8+ years of experience designing documentation platforms, API references, Docs-as-Code workflows, and AI-assisted knowledge systems.",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  return {
    reply:
      "I can tell you about Linga Raj M's **8+ years of technical writing experience** (Cognizant, Evora, Grab A Grub, CADES), his **API & Docs-as-Code skills** (OpenAPI, Postman, Docusaurus, XML/DITA), **AI workflows**, **availability**, or **contact details & resume**.",
    action,
    followUps: PRESET_QUESTIONS.slice(0, 4),
  };
}
