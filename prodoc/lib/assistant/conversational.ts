import { INITIAL_CHIPS, chipsAfterCommand, getCommandLabel } from "./commands";
import type { AssistantChip, AssistantCommandId, ChatTurn } from "./types";

export type ConversationalResponse = {
  reply: string;
  chips: AssistantChip[];
  command?: AssistantCommandId;
};

function includesAny(text: string, terms: string[]) {
  return terms.some((t) => text.includes(t));
}

function suggestChips(...ids: AssistantCommandId[]): AssistantChip[] {
  const seen = new Set<string>();
  const out: AssistantChip[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const chip =
      INITIAL_CHIPS.find((c) => c.id === id) ??
      chipsAfterCommand(id).find((c) => c.id === id) ?? {
        id,
        label: getCommandLabel(id),
      };
    out.push(chip);
  }
  return out.slice(0, 4);
}

export function generateConversationalResponse(
  userMessage: string,
  _history: ChatTurn[] = [],
): ConversationalResponse {
  const text = userMessage.trim().toLowerCase();
  const raw = userMessage.trim();

  if (!raw) {
    return {
      reply: "Ask me about ProDoc, ProAPI, ProFeed, ProInsights, or where to go on the platform.",
      chips: INITIAL_CHIPS.slice(0, 4),
    };
  }

  if (includesAny(text, ["thank", "thanks", "thx"])) {
    return {
      reply: "Happy to help. Anything else on ProDoc or its ecosystem apps?",
      chips: INITIAL_CHIPS.slice(0, 3),
    };
  }

  if (/^(hi|hello|hey|howdy|good (morning|afternoon|evening))\b/.test(text) || text === "help") {
    return {
      reply:
        "Hi! I can answer documentation questions and guide you to ProDoc, ProAPI, ProFeed, or ProInsights. What are you exploring?",
      chips: INITIAL_CHIPS.slice(0, 4),
    };
  }

  if (includesAny(text, ["github"])) {
    return {
      reply: "GitHub: https://github.com/Lingaraj-TW/prodoc",
      chips: suggestChips("explore-prodoc", "go-docs", "open-products"),
    };
  }

  if (includesAny(text, ["profeed", "pro feed", "feedback"])) {
    return {
      reply:
        "ProFeed is the reader-feedback layer in the ecosystem — triage, tags, and attachments tied to docs. Live feedback widgets appear on doc pages.",
      chips: suggestChips("go-profeed", "go-proinsights", "explore-prodoc"),
      command: includesAny(text, ["where", "see", "show", "go"]) ? "go-profeed" : undefined,
    };
  }

  if (includesAny(text, ["proinsights", "analytics", "insights"])) {
    return {
      reply:
        "ProInsights covers documentation analytics — trends, ratings, and content health scores so teams know what to improve.",
      chips: suggestChips("go-proinsights", "go-profeed", "doc-architecture"),
      command: includesAny(text, ["where", "see", "show", "go"]) ? "go-proinsights" : undefined,
    };
  }

  if (includesAny(text, ["prodoc", "flagship", "ecosystem"])) {
    return {
      reply:
        "ProDoc is the docs-as-code hub — MDX guides, API references, and embedded feedback connected to ProFeed and ProInsights.",
      chips: suggestChips("explore-prodoc", "doc-architecture", "go-profeed"),
      command: includesAny(text, ["where", "see", "demo", "show"]) ? "explore-prodoc" : undefined,
    };
  }

  if (includesAny(text, ["docs-as-code", "docs as code", "mdx", "docusaurus", "mkdocs"])) {
    return {
      reply:
        "Docs-as-Code keeps docs in Git with your app — review in PRs, publish via CI, and author in MDX with reusable components.",
      chips: suggestChips("docs-as-code", "go-docs", "explore-prodoc"),
      command: includesAny(text, ["where", "see", "show"]) ? "docs-as-code" : undefined,
    };
  }

  if (includesAny(text, ["api doc", "openapi", "swagger", "rest api", "graphql", "endpoint", "proapi"])) {
    return {
      reply:
        "ProAPI pairs OpenAPI references with interactive try-it requests, authentication guides, and SDK snippets.",
      chips: suggestChips("show-api-docs", "docs-as-code", "go-docs"),
      command: includesAny(text, ["where", "sample", "see", "show", "open"]) ? "show-api-docs" : undefined,
    };
  }

  if (includesAny(text, ["ai ", "automation", "llm", "gemini", "proassist"])) {
    return {
      reply:
        "ProAssist brings citation-backed AI answers and semantic search directly into the documentation portal.",
      chips: suggestChips("ai-workflows", "explore-prodoc", "doc-architecture"),
      command: includesAny(text, ["where", "see", "workflow"]) ? "ai-workflows" : undefined,
    };
  }

  if (includesAny(text, ["architecture", "information architecture", " ia ", "taxonomy", "platform"])) {
    return {
      reply:
        "The ProDoc platform connects authoring (ProDoc), AI assistance (ProAssist), reader feedback (ProFeed), analytics (ProInsights), and developer docs (ProAPI).",
      chips: suggestChips("doc-architecture", "docs-as-code", "open-products"),
      command: includesAny(text, ["where", "see", "show"]) ? "doc-architecture" : undefined,
    };
  }

  return {
    reply:
      "I can help you explore ProDoc, ProAssist, ProFeed, ProInsights, and ProAPI. What would you like to dig into?",
    chips: INITIAL_CHIPS.slice(0, 4),
  };
}
