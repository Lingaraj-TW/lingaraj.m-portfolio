import type { FeedPost } from "@/lib/types/feed";

/**
 * Demo posts used when no Supabase project is reachable.
 * ProFeed is a public portfolio surface, so it falls back to labelled sample
 * content rather than rendering an empty page.
 */

const CATEGORY_NOTES = {
  id: "demo-cat-notes",
  name: "Documentation notes",
  slug: "documentation-notes",
};

const CATEGORY_PLATFORM = {
  id: "demo-cat-platform",
  name: "Platform",
  slug: "platform",
};

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
}

export const DEMO_FEED_POSTS: FeedPost[] = [
  {
    id: "demo-post-1",
    title: "Why I built the docs portal as MDX instead of a hosted tool",
    slug: "mdx-over-hosted-docs-tool",
    excerpt:
      "Hosted documentation tools optimise for getting started. Docs-as-code optimises for staying correct over years of releases — here is the tradeoff I actually care about.",
    body: "Hosted tools give you a WYSIWYG editor and a publish button. That is genuinely useful for a small team with no engineering support.\n\nThe problem shows up later. Once documentation has to track a release train, you need review, versioning, and the ability to diff what changed between two releases. That is the job git already does well.\n\nOn this platform every page is MDX in version control. Review happens in pull requests alongside the code, search is built at compile time, and the portal is deployed by the same pipeline as the product. Nothing is locked inside a vendor database.\n\nThe cost is real: contributors need to understand a branch and a pull request. For a documentation team embedded with engineers, that cost is worth paying.",
    category_id: CATEGORY_PLATFORM.id,
    published: true,
    created_at: daysAgo(4),
    updated_at: daysAgo(4),
    categories: CATEGORY_PLATFORM,
    tags: [
      { id: "demo-tag-dac", name: "Docs-as-Code", slug: "docs-as-code" },
      { id: "demo-tag-mdx", name: "MDX", slug: "mdx" },
    ],
  },
  {
    id: "demo-post-2",
    title: "Feedback widgets fail when nobody owns the queue",
    slug: "feedback-widgets-need-an-owner",
    excerpt:
      "Adding a thumbs-up control to every page is the easy part. The reason most documentation feedback programmes die is that no one is accountable for triage.",
    body: "Almost every documentation site has some form of \"Was this helpful?\" Very few teams can tell you what they changed because of it.\n\nThe widget is not the hard part. The hard part is the operating model behind it: who reads the responses, how often, what counts as actionable, and what happens to a comment that is really a product bug rather than a documentation bug.\n\nWhen I designed ProFeed I started from the triage workflow and worked backwards to the widget. Feedback arrives with a page path and a section anchor so it is immediately routable. Every item has a status, so an unreviewed queue is visible rather than invisible.\n\nIf you cannot name the person who looks at the queue on Monday, the widget is decoration.",
    category_id: CATEGORY_NOTES.id,
    published: true,
    created_at: daysAgo(11),
    updated_at: daysAgo(11),
    categories: CATEGORY_NOTES,
    tags: [
      { id: "demo-tag-feedback", name: "Feedback", slug: "feedback" },
      { id: "demo-tag-ops", name: "Content Ops", slug: "content-ops" },
    ],
  },
  {
    id: "demo-post-3",
    title: "A documentation health score is only useful if it can go down",
    slug: "documentation-health-score",
    excerpt:
      "Most content dashboards measure output — pages shipped, words written. Useful health metrics measure decay, which means they have to be allowed to get worse.",
    body: "Output metrics always trend upward, which makes them comfortable and useless. You can publish two hundred pages and still have documentation nobody trusts.\n\nThe metrics I care about are the ones that degrade on their own: how many pages have not been touched since the release they describe, how many features shipped with no documentation at all, and where readers tell us the page did not answer their question.\n\nEach of those can get worse without anyone doing anything wrong, which is exactly why they are worth tracking. A score that only improves is a vanity number.\n\nIn ProInsights the health score is deliberately composed of decay signals — freshness, coverage, and reader feedback — so a quiet quarter shows up as a decline rather than as silence.",
    category_id: CATEGORY_NOTES.id,
    published: true,
    created_at: daysAgo(19),
    updated_at: daysAgo(19),
    categories: CATEGORY_NOTES,
    tags: [
      { id: "demo-tag-analytics", name: "Analytics", slug: "analytics" },
      { id: "demo-tag-strategy", name: "Content Strategy", slug: "content-strategy" },
    ],
  },
];

export function getDemoPostBySlug(slug: string): FeedPost | null {
  return DEMO_FEED_POSTS.find((post) => post.slug === slug) ?? null;
}
