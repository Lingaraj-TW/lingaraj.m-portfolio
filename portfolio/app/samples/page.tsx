import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, Code2, GitBranch } from "lucide-react";

import { MarketingPageShell } from "@/components/layout/MarketingPageShell";
import { workSamplesSection } from "@/content/homepage";
import { workSamples, type WorkSampleSummary } from "@/content/samples";

export const metadata: Metadata = {
  title: "Work Samples",
  description: workSamplesSection.description,
};

const sampleIcons: Record<WorkSampleSummary["slug"], typeof Code2> = {
  "loan-payment-api": Code2,
  "docs-as-code-hugo": GitBranch,
  "release-notes-agent": Bot,
};

export default function WorkSamplesPage() {
  return (
    <MarketingPageShell>
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to Home
          </Link>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {workSamplesSection.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {workSamplesSection.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {workSamplesSection.description}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {workSamples.map((sample) => {
            const Icon = sampleIcons[sample.slug];
            return (
              <article
                key={sample.slug}
                className="home-card group flex flex-col justify-between p-6 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="rounded-full border border-border-card bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {sample.category}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {sample.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {sample.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {sample.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border-card bg-background/70 px-2.5 py-0.5 text-[11px] font-medium text-foreground/85"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={sample.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:gap-2"
                >
                  {sample.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </MarketingPageShell>
  );
}
