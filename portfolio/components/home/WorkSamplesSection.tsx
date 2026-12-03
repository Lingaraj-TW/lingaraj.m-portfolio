import Link from "next/link";
import { ArrowRight, Bot, Code2, GitBranch } from "lucide-react";

import { workSamplesSection } from "@/content/homepage";
import { workSamples, type WorkSampleSummary } from "@/content/samples";

const sampleIcons: Record<WorkSampleSummary["slug"], typeof Code2> = {
  "loan-payment-api": Code2,
  "docs-as-code-hugo": GitBranch,
  "release-notes-agent": Bot,
};

export function WorkSamplesSection() {
  return (
    <section
      id="samples"
      className="scroll-mt-24"
      aria-labelledby="work-samples-heading"
    >
      <div className="home-panel relative overflow-hidden p-6 sm:p-8 lg:p-10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          aria-hidden
        />

        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {workSamplesSection.eyebrow}
          </p>
          <h2
            id="work-samples-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {workSamplesSection.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {workSamplesSection.description}
          </p>
        </div>

        <div className="relative mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
          {workSamples.map((sample) => {
            const Icon = sampleIcons[sample.slug];
            return (
              <article
                key={sample.slug}
                className="home-card group flex flex-col justify-between p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 sm:p-6"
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

                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                    {sample.title}
                  </h3>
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
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition group-hover:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                >
                  {sample.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
