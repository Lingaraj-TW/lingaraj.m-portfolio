/**
 * Demo data for ProInsights.
 *
 * Two shapes are exported:
 * - `PROINSIGHTS_MOCK_*` — pre-aggregated chart payloads for the marketing and
 *   screenshot pages.
 * - `buildDemoFeedbackRows()` — synthetic rows in the same shape as the
 *   `feedback` table, so the live dashboard can fall back to them and run the
 *   identical aggregation path instead of rendering an error.
 */

/** Row shape returned by the ProInsights `feedback` query. */
export type ProInsightsFeedbackRow = {
  id: string;
  page_path: string;
  section_anchor: string | null;
  rating: number | null;
  star_rating: number | null;
  tagged_author: string | null;
  tagged_team: string | null;
  highlights: unknown;
  status: string;
  created_at: string;
  feedback_attachments?: { id: string }[];
};

const DEMO_PAGES = [
  "/prodoc/getting-started/intro",
  "/prodoc/documentation-samples/installation-guide",
  "/prodoc/documentation-samples/customer-payment-api",
  "/prodoc/changelog",
  "/prodoc/platform-overview/ecosystem-overview",
  "/prodoc/profeed/feedback-lifecycle",
  "/prodoc/proapi/api-standards",
  "/prodoc/troubleshooting/overview",
];

const DEMO_TEAMS = ["Engineering", "Docs", "Support", "Product", "QA"];
const DEMO_AUTHORS = ["Linga Raj M", "A. Sharma", "J. Park", "M. Kumar"];
const DEMO_STATUSES = ["open", "triaged", "closed"];

/** Deterministic PRNG so the dashboard is stable across renders and reloads. */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/**
 * Build a realistic feedback set spanning the last 14 days.
 * Deterministic: same input always yields the same dashboard.
 */
export function buildDemoFeedbackRows(count = 64): ProInsightsFeedbackRow[] {
  const rand = seeded(20260927);
  const rows: ProInsightsFeedbackRow[] = [];

  for (let i = 0; i < count; i += 1) {
    const daysAgo = Math.floor(rand() * 14);
    const created = new Date();
    created.setDate(created.getDate() - daysAgo);
    created.setHours(9 + Math.floor(rand() * 9), Math.floor(rand() * 60), 0, 0);

    const starRoll = rand();
    const star =
      starRoll > 0.55 ? 5 : starRoll > 0.3 ? 4 : starRoll > 0.15 ? 3 : starRoll > 0.06 ? 2 : 1;

    const highlightCount = rand() > 0.65 ? 1 + Math.floor(rand() * 3) : 0;

    rows.push({
      id: `demo-${i + 1}`,
      page_path: DEMO_PAGES[Math.floor(rand() * DEMO_PAGES.length)],
      section_anchor: rand() > 0.5 ? "overview" : null,
      rating: rand() > 0.22 ? 1 : -1,
      star_rating: rand() > 0.18 ? star : null,
      tagged_author: rand() > 0.25 ? DEMO_AUTHORS[Math.floor(rand() * DEMO_AUTHORS.length)] : null,
      tagged_team: rand() > 0.2 ? DEMO_TEAMS[Math.floor(rand() * DEMO_TEAMS.length)] : null,
      highlights: Array.from({ length: highlightCount }, (_, h) => ({
        id: `hl-${i}-${h}`,
      })),
      status: DEMO_STATUSES[Math.floor(rand() * DEMO_STATUSES.length)],
      created_at: created.toISOString(),
      feedback_attachments:
        rand() > 0.78 ? [{ id: `att-${i}` }] : [],
    });
  }

  return rows.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Static chart payloads for ProInsights marketing / screenshot pages — not wired to Supabase. */
export const PROINSIGHTS_MOCK_STATUS = [
  { name: "open", value: 14 },
  { name: "triaged", value: 9 },
  { name: "closed", value: 28 },
] as const;

export const PROINSIGHTS_MOCK_DAILY = (() => {
  const out: { day: string; count: number }[] = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    out.push({
      day: d.toISOString().slice(0, 10),
      count: 4 + ((13 - i) % 5) + Math.floor((13 - i) / 3),
    });
  }
  return out;
})();

export const PROINSIGHTS_MOCK_TOP_PAGES = [
  { name: "/prodoc/apis/reference", value: 24 },
  { name: "/prodoc/changelog", value: 18 },
  { name: "/prodoc/platform-overview/ecosystem-overview", value: 15 },
  { name: "/prodoc/concepts/diataxis", value: 11 },
  { name: "/prodoc/apis/feedback", value: 9 },
];

export const PROINSIGHTS_MOCK_TOP_TEAMS = [
  { name: "Engineering", value: 22 },
  { name: "Docs", value: 19 },
  { name: "Support", value: 8 },
  { name: "Product", value: 6 },
];

export const PROINSIGHTS_MOCK_TOP_AUTHORS = [
  { name: "A. Smith", value: 12 },
  { name: "J. Park", value: 10 },
  { name: "M. Kumar", value: 7 },
];

export const PROINSIGHTS_MOCK_STARS = [
  { stars: 1, count: 1 },
  { stars: 2, count: 2 },
  { stars: 3, count: 5 },
  { stars: 4, count: 12 },
  { stars: 5, count: 18 },
] as const;
