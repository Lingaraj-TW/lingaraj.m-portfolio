import type { ConversationalResponse } from "./conversational";

function includesAny(text: string, terms: string[]) {
  return terms.some((t) => text.includes(t));
}

const FACTS: { match: (t: string) => boolean; answer: string }[] = [
  {
    match: (t) => includesAny(t, ["github"]),
    answer: "GitHub: https://github.com/Lingaraj-TW/prodoc",
  },
  {
    match: (t) => includesAny(t, ["docs hub", "documentation hub"]),
    answer: "Documentation Hub: /documentation · Live MDX docs portal: /prodoc",
  },
  {
    match: (t) => includesAny(t, ["proapi", "api reference", "openapi"]),
    answer: "ProAPI Developer Portal: /proapi (reference, playground, SDKs).",
  },
  {
    match: (t) => includesAny(t, ["profeed", "feedback"]),
    answer: "ProFeed: /profeed (public feed), /profeed/inbox (triage), /profeed/portal (portal).",
  },
  {
    match: (t) => includesAny(t, ["proinsights", "analytics"]),
    answer: "ProInsights analytics: /proinsights (and /products/proinsights overview).",
  },
];

/** Best-effort fallback when LLM is unavailable — uses facts + retrieved snippets. */
export function answerFromKnowledge(
  userMessage: string,
  base: ConversationalResponse,
): ConversationalResponse {
  const text = userMessage.trim().toLowerCase();

  for (const fact of FACTS) {
    if (fact.match(text)) {
      return {
        reply: fact.answer,
        chips: base.chips,
        command: base.command,
      };
    }
  }

  return base;
}
