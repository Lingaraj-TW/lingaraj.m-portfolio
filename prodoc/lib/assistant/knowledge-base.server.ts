import "server-only";

import { footer } from "@/content/contact";
import {
  ecosystemSection,
  featuredProducts,
  portfolioSection,
  siteBrand,
} from "@/content/homepage";
import { primaryNav } from "@/content/navigation";
import { platformPage } from "@/content/platform";
import { productNavItems, productsOverview } from "@/content/products";
import { proapiContent } from "@/content/products/proapi";
import { proassistContent } from "@/content/products/proassist";
import { prodocContent } from "@/content/products/prodoc";
import { profeedContent } from "@/content/products/profeed";
import { proinsightsContent } from "@/content/products/proinsights";

let cachedKnowledge: string | null = null;

function formatProductContent(
  name: string,
  content: {
    hero: { title: string; tagline: string };
    features: { title: string; body: string }[];
  },
  href: string,
) {
  return [
    `## ${name} (${href})`,
    content.hero.tagline,
    ...content.features.map((f) => `- ${f.title}: ${f.body}`),
  ].join("\n");
}

function buildStructuredSiteKnowledge(): string {
  const productLines = featuredProducts
    .map((p) => `- ${p.title}: ${p.shortDescription} Demo: ${p.liveDemoHref}`)
    .join("\n");

  const navLines = primaryNav.map((n) => `- ${n.label}: ${n.href}`).join("\n");

  return `
# Site knowledge — ${siteBrand.name} (${siteBrand.subtitle})

## Platform overview
- ${platformPage.hero.title}: ${platformPage.hero.subtitle}
- Platform page: /platform
- Documentation Hub: /documentation
- Live Docs Portal: /prodoc (/docs)
- Developer Portal: /proapi

## Navigation / sections
${navLines}
- Ecosystem section: #ecosystem — ${ecosystemSection.heading}
- ProDoc flagship hero: #prodoc-demo
- Products grid: #products

## Ecosystem products
${portfolioSection.description}
${productLines}

## Product pages
${productsOverview.description}
${productNavItems.map((p) => `- ${p.name}: ${p.subtitle} → ${p.href}`).join("\n")}

${formatProductContent("ProDoc", prodocContent, "/products/prodoc")}
${formatProductContent("ProAssist", proassistContent, "/products/proassist")}
${formatProductContent("ProFeed", profeedContent, "/products/profeed")}
${formatProductContent("ProInsights", proinsightsContent, "/products/proinsights")}
${formatProductContent("ProAPI", proapiContent, "/products/proapi")}

## Governance (under ProDoc)
Style, editorial review, and docs-as-code operations are integrated into ProDoc — not standalone products.
${prodocContent.governanceFeatures?.map((f) => `- ${f.title}: ${f.body}`).join("\n") ?? ""}

## Links
${footer.connect.map((c) => `- ${c.label}: ${c.href}`).join("\n")}
`.trim();
}

/** Structured site knowledge for the assistant system prompt (cached). */
export function getAssistantKnowledge(): string {
  if (cachedKnowledge) return cachedKnowledge;
  cachedKnowledge = buildStructuredSiteKnowledge();
  return cachedKnowledge;
}

/** Lightweight keyword retrieval for non-LLM fallback. */
export function retrieveKnowledgeSnippets(query: string, maxSnippets = 4): string[] {
  const kb = getAssistantKnowledge();
  const terms = query
    .toLowerCase()
    .split(/\W+/)
    .filter((t) => t.length > 2);
  if (!terms.length) return [];

  const paragraphs = kb.split(/\n\n+/);
  const scored = paragraphs
    .map((p) => {
      const lower = p.toLowerCase();
      const score = terms.reduce((n, t) => n + (lower.includes(t) ? 1 : 0), 0);
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, maxSnippets).map((x) => x.p.trim());
}
