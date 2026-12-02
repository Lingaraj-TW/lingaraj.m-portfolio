import Link from "next/link";

import { PostCard } from "@/components/feed/PostCard";
import { loadFeedPosts } from "@/lib/feed/queries";

export async function PublicFeedView() {
  const { posts, source } = await loadFeedPosts(50);

  return (
    <>
      <p className="text-sm leading-relaxed text-muted-foreground">
        A professional content feed embedded in my portfolio. Updates on
        documentation work, product writing, and docs-as-code experiments.
        No login required.
      </p>

      {source === "demo" ? (
        <p className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-accent/10 px-2 py-0.5 font-semibold uppercase tracking-wide text-accent">
            Sample posts
          </span>
          Showing sample content — this feed is not currently connected to a
          live database.
        </p>
      ) : null}

      <div className="mt-8 space-y-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <p className="mt-10 text-xs text-muted-foreground">
        Doc feedback triage for the ProDocs demo lives at{" "}
        <Link href="/profeed/inbox" className="text-accent hover:underline">
          /profeed/inbox
        </Link>{" "}
        (optional admin sign-in for status updates).
      </p>
    </>
  );
}
