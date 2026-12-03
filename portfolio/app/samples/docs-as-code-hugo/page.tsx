import type { Metadata } from "next";
import { ArrowDown, ArrowRight, ExternalLink, GitBranch } from "lucide-react";

import { CopyCodeButton } from "@/components/samples/CopyCodeButton";
import { SampleShell } from "@/components/samples/SampleShell";
import { docsAsCodeSample } from "@/content/samples";

export const metadata: Metadata = docsAsCodeSample.metadata;

export default function DocsAsCodeHugoSamplePage() {
  const s = docsAsCodeSample;

  return (
    <SampleShell
      category="Docs-as-Code Demo"
      title={s.portalName}
      description="Original example showing how I organize a Hugo static documentation site with Git branches, pull request reviews, and automated builds."
    >
      {/* GitHub repo link */}
      <section className="home-card flex flex-wrap items-center justify-between gap-4 p-5" aria-labelledby="repo-heading">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
            <GitBranch className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h2 id="repo-heading" className="text-sm font-semibold text-foreground">
              GitHub Repository
            </h2>
            <p className="text-xs text-muted-foreground">
              View the source repository ({s.githubRepoLabel}) on GitHub
            </p>
          </div>
        </div>
        <a
          href={s.githubRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent transition hover:border-accent hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          View on GitHub
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
      </section>

      {/* Flow diagram */}
      <section className="space-y-4" aria-labelledby="flow-heading">
        <h2 id="flow-heading" className="font-display text-xl font-semibold text-foreground">
          Hugo + Git Publishing Flow
        </h2>

        <div className="grid gap-3 md:grid-cols-4 md:items-stretch">
          {s.workflowSteps.map((item, idx) => (
            <div key={item.step} className="flex flex-col md:flex-row md:items-center">
              <div className="home-card flex-1 p-4">
                <p className="font-mono text-xs font-semibold text-accent">
                  Step {item.step}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
              {idx < s.workflowSteps.length - 1 ? (
                <div className="flex justify-center py-1.5 md:px-1.5 md:py-0" aria-hidden>
                  <ArrowDown className="h-4 w-4 text-accent/60 md:hidden" />
                  <ArrowRight className="hidden h-4 w-4 text-accent/60 md:block" />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* Folder structure & Frontmatter */}
      <section className="grid gap-6 lg:grid-cols-2" aria-labelledby="structure-heading">
        <h2 id="structure-heading" className="sr-only">
          Repository Structure and Markdown Example
        </h2>

        <div className="home-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">
              Hugo Folder Structure
            </h3>
            <CopyCodeButton text={s.folderTree} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{s.folderTree}</code>
          </pre>
        </div>

        <div className="home-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">
              Sample Markdown Page
            </h3>
            <CopyCodeButton text={s.frontmatterExample} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{s.frontmatterExample}</code>
          </pre>
        </div>
      </section>
    </SampleShell>
  );
}
