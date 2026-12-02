import type { AssistantChip, AssistantCommandId, CommandResult } from "./types";

export const assistantMeta = {
  title: "ProAssist",
  subtitle: "Navigate & explore",
  greeting: "I can guide you through the ProDoc platform.",
  prompt: "What would you like to explore?",
  inputPlaceholder: "Ask about ProDoc, ProAPI, ProFeed, ProInsights…",
} as const;

export const INITIAL_CHIPS: AssistantChip[] = [
  { id: "explore-prodoc", label: "Explore ProDoc" },
  { id: "show-api-docs", label: "Show API Docs" },
  { id: "go-docs", label: "Open Docs Hub" },
  { id: "open-products", label: "Open Products" },
  { id: "go-profeed", label: "Go to ProFeed" },
  { id: "go-proinsights", label: "Go to ProInsights" },
  { id: "doc-architecture", label: "Doc Architecture" },
  { id: "ai-workflows", label: "See AI Workflows" },
];

const FOLLOW_UP: Partial<Record<AssistantCommandId, AssistantChip[]>> = {
  "explore-prodoc": [
    { id: "go-profeed", label: "Go to ProFeed" },
    { id: "go-proinsights", label: "Go to ProInsights" },
    { id: "show-api-docs", label: "API portal" },
    { id: "open-products", label: "All Products" },
  ],
  "go-profeed": [
    { id: "explore-prodoc", label: "ProDoc demo" },
    { id: "go-proinsights", label: "ProInsights" },
    { id: "open-products", label: "Products" },
  ],
  "go-proinsights": [
    { id: "go-profeed", label: "ProFeed" },
    { id: "explore-prodoc", label: "ProDoc" },
    { id: "doc-architecture", label: "Architecture" },
  ],
  "show-api-docs": [
    { id: "go-docs", label: "Docs Hub" },
    { id: "docs-as-code", label: "Docs-as-Code" },
    { id: "open-products", label: "Products" },
  ],
  "go-docs": [
    { id: "explore-prodoc", label: "ProDoc overview" },
    { id: "show-api-docs", label: "ProAPI" },
    { id: "go-profeed", label: "ProFeed" },
  ],
  "open-products": [
    { id: "explore-prodoc", label: "ProDoc" },
    { id: "go-profeed", label: "ProFeed" },
    { id: "go-proinsights", label: "ProInsights" },
  ],
  "ai-workflows": [
    { id: "explore-prodoc", label: "ProDoc" },
    { id: "doc-architecture", label: "Architecture" },
    { id: "go-profeed", label: "ProFeed" },
  ],
  "doc-architecture": [
    { id: "docs-as-code", label: "Docs-as-Code" },
    { id: "explore-prodoc", label: "ProDoc" },
    { id: "ai-workflows", label: "AI workflows" },
  ],
  "docs-as-code": [
    { id: "show-api-docs", label: "API docs" },
    { id: "go-docs", label: "Docs Hub" },
    { id: "explore-prodoc", label: "ProDoc" },
  ],
};

export const CHIP_GEMINI_MESSAGES: Partial<Record<AssistantCommandId, string>> = {
  "explore-prodoc": "Tell me about the ProDoc platform",
  "show-api-docs": "Explain ProAPI and the developer portal",
  "go-docs": "What is in the Documentation Hub and MDX portal?",
  "open-products": "What products are in the ProDoc ecosystem?",
  "ai-workflows": "Explain how ProAssist and AI workflows work",
  "doc-architecture": "Explain the documentation platform architecture",
  "docs-as-code": "What is the Docs-as-Code approach in ProDoc?",
  "go-profeed": "Tell me about the ProFeed product",
  "go-proinsights": "Tell me about ProInsights analytics",
};

export const commandReplies: Record<AssistantCommandId, string> = {
  "explore-prodoc": "Taking you to the ProDoc section.",
  "show-api-docs": "Opening the ProAPI developer portal.",
  "go-docs": "Opening the Documentation Hub.",
  "open-products": "Opening the Products menu.",
  "ai-workflows": "Showing the documentation workflow map.",
  "doc-architecture": "Opening the ecosystem architecture view.",
  "docs-as-code": "Opening the ProDoc product overview.",
  "go-profeed": "Highlighting ProFeed in the platform.",
  "go-proinsights": "Opening ProInsights analytics.",
};

export function chipsAfterCommand(
  commandId: AssistantCommandId,
): AssistantChip[] {
  return FOLLOW_UP[commandId] ?? INITIAL_CHIPS.slice(0, 4);
}

export function buildCommandResult(commandId: AssistantCommandId): CommandResult {
  return {
    reply: commandReplies[commandId],
    chips: chipsAfterCommand(commandId),
  };
}

export function getCommandLabel(commandId: AssistantCommandId): string {
  const direct = INITIAL_CHIPS.find((c) => c.id === commandId);
  if (direct) return direct.label;
  for (const list of Object.values(FOLLOW_UP)) {
    const found = list?.find((c) => c.id === commandId);
    if (found) return found.label;
  }
  return commandId
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** In-chat deep links — user taps to navigate; assistant never auto-redirects. */
export const COMMAND_ACTION_LINKS: Record<
  AssistantCommandId,
  { href: string; label: string }
> = {
  "explore-prodoc": { href: "/products/prodoc", label: "Go to ProDoc" },
  "show-api-docs": { href: "/proapi/api-reference", label: "Go to ProAPI" },
  "go-docs": { href: "/documentation", label: "Go to Documentation Hub" },
  "open-products": { href: "/products", label: "Go to Products" },
  "ai-workflows": { href: "/platform", label: "Go to Platform" },
  "doc-architecture": { href: "/platform", label: "Go to Platform" },
  "docs-as-code": { href: "/products/prodoc", label: "Go to ProDoc" },
  "go-profeed": { href: "/products/profeed", label: "Go to ProFeed" },
  "go-proinsights": { href: "/products/proinsights", label: "Go to ProInsights" },
};

export function getCommandActionLink(
  commandId: AssistantCommandId | null | undefined,
): { href: string; label: string } | undefined {
  if (!commandId) return undefined;
  return COMMAND_ACTION_LINKS[commandId];
}
