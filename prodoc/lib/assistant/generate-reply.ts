import type { ChatTurn } from "./types";

export type { ChatTurn };

export type AssistantReply = {
  reply: string;
  scrollTo?: "prodoc-demo" | "ecosystem" | "products";
};

function includesAny(text: string, terms: string[]) {
  return terms.some((t) => text.includes(t));
}

function excerpt(text: string, max = 72) {
  const t = text.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max).trim()}…`;
}

function wantsNavigation(text: string) {
  return includesAny(text, [
    "show",
    "take me",
    "go to",
    "scroll",
    "open",
    "where is",
    "find",
    "jump",
  ]);
}

export function generateAssistantReply(
  userMessage: string,
  _history: ChatTurn[] = [],
): AssistantReply {
  const raw = userMessage.trim();
  const text = raw.toLowerCase();

  if (!raw) {
    return {
      reply: "Type a question and I'll help — ProDoc, ProAPI, ProFeed, ProInsights, or documentation workflows.",
    };
  }

  if (includesAny(text, ["thank", "thanks", "thx", "appreciate"])) {
    return {
      reply: "You're welcome. Let me know if you want to explore another part of ProDoc.",
    };
  }

  if (
    /^(hi|hello|hey|howdy|good (morning|afternoon|evening)|yo)\b/.test(text) ||
    text === "help"
  ) {
    return {
      reply:
        "Hello! Ask me about ProDoc's architecture, Docs-as-Code guides, ProAPI developer portal, ProFeed, or ProInsights.",
    };
  }

  if (includesAny(text, ["prodoc", "flagship", "demo", "ecosystem", "profeed", "proinsights"])) {
    const nav = wantsNavigation(text);
    return {
      reply:
        "ProDoc connects structured MDX docs, AI assistance (ProAssist), reader feedback (ProFeed), analytics (ProInsights), and developer docs (ProAPI).",
      scrollTo: nav ? "ecosystem" : undefined,
    };
  }

  if (includesAny(text, ["docs-as-code", "docs as code", "mdx", "docusaurus", "mkdocs"])) {
    return {
      reply: `For Docs-as-Code, versioning docs with your codebase keeps reviews and releases aligned. Regarding "${excerpt(raw)}": check /documentation or /prodoc to see MDX guides in action.`,
    };
  }

  if (includesAny(text, ["api doc", "openapi", "swagger", "rest api", "graphql", "endpoint", "proapi"])) {
    return {
      reply: `ProAPI combines OpenAPI references with authentication guides, SDK examples, and an interactive try-it playground at /proapi.`,
      scrollTo: wantsNavigation(text) ? "products" : undefined,
    };
  }

  return {
    reply: `You can explore the ProDoc ecosystem diagram, individual product pages under /products, or live docs at /documentation.`,
  };
}
