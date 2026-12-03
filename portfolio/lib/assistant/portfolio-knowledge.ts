import { contactPage, quickFacts } from "@/content/contact";
import { education, experience, experiencePage } from "@/content/experience";
import {
  achievementsSection,
  closingSection,
  hero,
  highlights,
  siteBrand,
} from "@/content/homepage";
import { workSamples } from "@/content/samples";
import { techStackSection } from "@/content/skills";

export type AssistantAction = {
  label: string;
  href: string;
  sectionId?: "samples" | "experience" | "skills" | "contact";
  download?: boolean;
};

export type AssistantReplyPayload = {
  reply: string;
  followUps: string[];
  action?: AssistantAction;
};

export const PRESET_QUESTIONS: readonly string[] = [
  "Where can I see his work samples?",
  "What is Linga's work experience?",
  "What API & Docs-as-Code skills does he have?",
  "What AI documentation workflows does he build?",
  "How can I collaborate or connect with Linga?",
  "How can I contact him or get his resume?",
] as const;

export function buildPortfolioKnowledgeText(): string {
  const experienceLines = experience
    .map(
      (e) =>
        `- ${e.roleDetail ? `${e.role} (${e.roleDetail})` : e.role} at ${e.org}${e.orgContext ? ` (${e.orgContext})` : ""} (${e.period}, ${e.location}): ${e.bullets.join(" ")}`,
    )
    .join("\n");

  const sampleLines = workSamples
    .map((s) => `- ${s.title} (${s.category}, ${s.href}): ${s.summary}`)
    .join("\n");

  const skillLines = techStackSection.categories
    .map((cat) => `- ${cat.title}: ${cat.tools.map((t) => t.name).join(", ")}`)
    .join("\n");

  const factLines = quickFacts.rows
    .map((row) => `- ${row.label}: ${row.values.map((v) => v.text).join(" | ")}`)
    .join("\n");

  const highlightLines = highlights
    .map((h) => `- ${h.title}: ${h.body}`)
    .join("\n");

  const contactLines = contactPage.links
    .map((l) => `- ${l.label}: ${l.value} (${l.href})`)
    .join("\n");

  return `
# ${siteBrand.name} — ${siteBrand.subtitle}
Tagline: ${hero.tagline}
Summary: ${hero.headline} ${hero.subtitle}

## Work Samples (Fictional & Original)
${sampleLines}

## What He Builds
${closingSection.description}
${closingSection.pillars.map((p) => `- ${p.title}: ${p.body}`).join("\n")}
Collaboration: ${closingSection.cta.subline}

## Quick Facts
${factLines}

## Work History
${experiencePage.homeIntro}
${experienceLines}

## Education
- ${education.degree}, ${education.school} (${education.period})

## Key Highlights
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

  if (includesAny(q, ["sample", "api reference", "hugo", "release note", "case study"])) {
    return {
      action: { label: "View Work Samples", href: "#samples", sectionId: "samples" },
      followUps: [
        "What is Linga's work experience?",
        "What API & Docs-as-Code skills does he have?",
        "How can I contact him or get his resume?",
      ],
    };
  }

  if (
    includesAny(q, [
      "contact",
      "email",
      "linkedin",
      "github",
      "reach",
      "connect",
      "collaborat",
      "knowledge sharing",
      "available",
      "availability",
      "location",
    ])
  ) {
    return {
      action: { label: "Go to Contact", href: "#contact", sectionId: "contact" },
      followUps: [
        "Where can I see his work samples?",
        "How can I contact him or get his resume?",
        "What is Linga's work experience?",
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
        "Where can I see his work samples?",
        "What is Linga's work experience?",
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
        "Where can I see his work samples?",
        "What is Linga's work experience?",
        "How can I collaborate or connect with Linga?",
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
      "education",
      "degree",
      "college",
      "highlight",
    ])
  ) {
    return {
      action: {
        label: "View Experience",
        href: "#experience",
        sectionId: "experience",
      },
      followUps: [
        "Where can I see his work samples?",
        "What API & Docs-as-Code skills does he have?",
        "How can I collaborate or connect with Linga?",
      ],
    };
  }

  return {
    followUps: [
      "Where can I see his work samples?",
      "What is Linga's work experience?",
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
        "Ask me about Linga Raj M's work samples, experience, API & Docs-as-Code skills, AI documentation workflows, or contact details.",
      followUps: PRESET_QUESTIONS.slice(0, 3),
    };
  }

  if (
    /^(hi|hello|hey|howdy|good (morning|afternoon|evening))\b/.test(q) ||
    q === "help"
  ) {
    return {
      reply:
        "Hi! I'm Linga Raj M's portfolio assistant. Ask about his work samples, experience, API & Docs-as-Code skills, or AI documentation workflows.",
      followUps: PRESET_QUESTIONS.slice(0, 4),
    };
  }

  if (includesAny(q, ["thank", "thanks", "thx"])) {
    return {
      reply:
        "You're welcome! Let me know if you'd like to view his work samples or contact details.",
      followUps: PRESET_QUESTIONS.slice(0, 3),
    };
  }

  if (includesAny(q, ["sample", "case study", "loan", "release note", "hugo demo"])) {
    return {
      reply:
        "The **Work Samples** section has 3 original, fictional examples:\n- **Loan Payment API Reference:** Auth, parameters, cURL/JSON request & response, error codes, and an OpenAPI 3.0 YAML file.\n- **Hugo + Git Docs-as-Code Demo:** Folder tree, publishing flow diagram, and Markdown sample.\n- **AI Release Notes Generator Case Study:** Problem, My Role, Workflow, and Human Review checklist.",
      action: { label: "View Work Samples", href: "#samples", sectionId: "samples" },
      followUps,
    };
  }

  if (includesAny(q, ["cognizant", "trizetto", "qnxt", "senior associate", "hugo"])) {
    return {
      reply:
        "At **Cognizant Technology Solutions** (Oct 2024 – Present · Senior Technical Writer / Senior Associate, Chennai), Linga owns end-to-end documentation for **TriZetto QNXT** (Healthcare SaaS), writes REST API docs with Swagger/OpenAPI and Postman, builds AI documentation agents, and implemented a **Hugo, VS Code, and Git** Docs-as-Code workflow.",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["evora", "evosuite", "document360"])) {
    return {
      reply:
        "At **Evora IT Solutions Pvt. Ltd.** (Jun 2022 – Oct 2024 · Technical Writer, Bengaluru), Linga served as sole Technical Writer for **EvoSuite** (SAP ERP SaaS), launched a **Document360** customer knowledge base from scratch, authored installation/configuration guides and release notes, and prepared English source docs for German & Spanish translation teams.",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["grab", "cades", "xml", "dita", "arbortext", "flare"])) {
    return {
      reply:
        "Linga also served as Technical Writer at **Grab A Grub Services Pvt. Ltd.** (Aug 2021 – Jun 2022 · Bengaluru, user guides, PRDs/BRDs, release notes, KB articles) and **Cades Studec Technologies India Pvt. Ltd.** (Mar 2018 – Aug 2021 · Bengaluru, XML/DITA structured authoring and technical manuals using **Arbortext Editor** and **MadCap Flare**).",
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

  if (includesAny(q, ["experience", "work", "career", "background", "history", "years"])) {
    return {
      reply:
        "Linga has **8+ years of experience** across enterprise software and SaaS products:\n- **Cognizant Technology Solutions** — Senior Technical Writer · Senior Associate (Oct 2024 – Present)\n- **Evora IT Solutions Pvt. Ltd.** — Technical Writer (Jun 2022 – Oct 2024)\n- **Grab A Grub Services Pvt. Ltd.** — Technical Writer (Aug 2021 – Jun 2022)\n- **Cades Studec Technologies India Pvt. Ltd.** — Technical Writer (Mar 2018 – Aug 2021)",
      action: { label: "View Experience", href: "#experience", sectionId: "experience" },
      followUps,
    };
  }

  if (includesAny(q, ["ai ", "ai&", "ai &", "chatgpt", "claude", "copilot", "cursor", "notion", "agent"])) {
    return {
      reply:
        "Linga builds **AI-assisted documentation workflows** (such as a Release Notes Generator with human editorial review) using **Claude AI, ChatGPT, Microsoft Copilot Studio, Cursor, GitHub Copilot, Grammarly Business, and Notion AI**.",
      action: { label: "View Work Samples", href: "#samples", sectionId: "samples" },
      followUps,
    };
  }

  if (includesAny(q, ["api", "swagger", "openapi", "postman", "docs-as-code", "docs as code", "skill", "tool", "stack", "diataxis"])) {
    return {
      reply:
        "His core stack includes **Swagger/OpenAPI, Postman, Git, GitHub, Azure DevOps, VS Code**, and **Docs-as-Code** (`Hugo`, `Docusaurus`, `Markdown`, `XML`, `DITA`, `JSON`, `YAML`), plus **Confluence, Document360, MadCap Flare, Adobe RoboHelp, and Arbortext Editor**.",
      action: { label: "Explore Skills", href: "#skills", sectionId: "skills" },
      followUps,
    };
  }

  if (includesAny(q, ["collaborat", "knowledge sharing", "available", "availability", "connect", "location", "language", "domain"])) {
    return {
      reply:
        "Linga is **open to collaboration and knowledge sharing** on API documentation, Docs-as-Code, and AI documentation workflows. He works in **English & Tamil**.",
      action: { label: "Go to Contact", href: "#contact", sectionId: "contact" },
      followUps,
    };
  }

  if (includesAny(q, ["contact", "email", "linkedin", "github", "resume", "cv", "reach"])) {
    return {
      reply:
        "You can reach Linga directly:\n- **Email:** lingaraj.m.tw@gmail.com\n- **LinkedIn:** linkedin.com/in/lingarajm\n- **GitHub:** github.com/Lingaraj-TW\nYou can also use the contact form or download his resume PDF.",
      action:
        q.includes("resume") || q.includes("cv")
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
        "**Linga Raj M** is a **Senior Technical Writer | AI Documentation** based in Chennai, India. He builds API docs, Docs-as-Code workflows, and AI-assisted documentation for SaaS teams.",
      action: { label: "View Work Samples", href: "#samples", sectionId: "samples" },
      followUps,
    };
  }

  return {
    reply:
      "I can share Linga Raj M's **Work Samples** (Loan Payment API, Hugo + Git demo, AI Release Notes case study), his **work history**, **skills**, or **contact details**.",
    action,
    followUps: PRESET_QUESTIONS.slice(0, 4),
  };
}
