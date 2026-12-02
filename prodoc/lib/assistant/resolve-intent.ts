import { INITIAL_CHIPS, getCommandLabel } from "./commands";
import type { AssistantCommandId } from "./types";

function includesAny(text: string, terms: string[]) {
  return terms.some((t) => text.includes(t));
}

const NAVIGATION_CUES = [
  "go to",
  "take me",
  "show me",
  "show ",
  "open ",
  "view ",
  "see ",
  "jump to",
  "scroll to",
  "navigate",
  "bring me",
  "where is",
  "where can i find",
  "where do i find",
];

const INTENT_RULES: { id: AssistantCommandId; match: (t: string) => boolean }[] = [
  {
    id: "open-products",
    match: (t) =>
      includesAny(t, [
        "products menu",
        "product menu",
        "products dropdown",
        "open products",
        "view products",
      ]),
  },
  {
    id: "go-profeed",
    match: (t) => includesAny(t, ["profeed", "pro feed"]),
  },
  {
    id: "go-proinsights",
    match: (t) => includesAny(t, ["proinsights", "pro insights", "analytics dashboard"]),
  },
  {
    id: "explore-prodoc",
    match: (t) =>
      includesAny(t, ["explore prodoc", "prodoc demo", "concept demo", "go to prodoc"]),
  },
  {
    id: "show-api-docs",
    match: (t) =>
      includesAny(t, ["api doc", "api guide", "api sample", "show api", "openapi", "proapi"]),
  },
  {
    id: "go-docs",
    match: (t) =>
      includesAny(t, ["docs hub", "documentation hub", "open docs", "view docs"]),
  },
  {
    id: "ai-workflows",
    match: (t) => includesAny(t, ["ai workflow", "see ai", "show ai workflow", "ai workflows"]),
  },
  {
    id: "doc-architecture",
    match: (t) =>
      includesAny(t, ["doc architecture", "documentation architecture", "show architecture", "ecosystem map"]),
  },
  {
    id: "docs-as-code",
    match: (t) => includesAny(t, ["docs-as-code", "docs as code setup", "show docs-as-code"]),
  },
];

function matchesNavigationCue(text: string) {
  return NAVIGATION_CUES.some((cue) => text.includes(cue));
}

function matchesChipLabel(text: string): AssistantCommandId | null {
  for (const chip of INITIAL_CHIPS) {
    if (text === chip.label.toLowerCase()) return chip.id;
  }
  for (const id of [
    "explore-prodoc",
    "show-api-docs",
    "go-docs",
    "open-products",
    "ai-workflows",
    "doc-architecture",
    "docs-as-code",
    "go-profeed",
    "go-proinsights",
  ] as AssistantCommandId[]) {
    if (text === getCommandLabel(id).toLowerCase()) return id;
  }
  return null;
}

/** Only explicit navigation requests — not general questions mentioning a topic. */
export function resolveNavigationIntent(input: string): AssistantCommandId | null {
  const text = input.trim().toLowerCase();
  if (!text) return null;

  const chip = matchesChipLabel(text);
  if (chip) return chip;

  if (!matchesNavigationCue(text)) return null;

  for (const rule of INTENT_RULES) {
    if (rule.match(text)) return rule.id;
  }

  return null;
}
