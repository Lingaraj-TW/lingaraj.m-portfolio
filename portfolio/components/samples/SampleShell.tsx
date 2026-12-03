import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { MarketingPageShell } from "@/components/layout/MarketingPageShell";

type SampleShellProps = {
  category: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function SampleShell({
  category,
  title,
  description,
  children,
}: SampleShellProps) {
  return (
    <MarketingPageShell>
      <div className="mx-auto max-w-4xl space-y-8">
        <div>
          <Link
            href="/#samples"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to Work Samples
          </Link>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        {children}
      </div>
    </MarketingPageShell>
  );
}
