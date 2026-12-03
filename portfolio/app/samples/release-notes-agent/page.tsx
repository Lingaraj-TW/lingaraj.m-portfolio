import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

import { CopyCodeButton } from "@/components/samples/CopyCodeButton";
import { SampleShell } from "@/components/samples/SampleShell";
import { releaseNotesAgentSample } from "@/content/samples";

export const metadata: Metadata = releaseNotesAgentSample.metadata;

export default function ReleaseNotesAgentSamplePage() {
  const s = releaseNotesAgentSample;

  return (
    <SampleShell
      category="AI Agent Case Study"
      title="Release Notes Generator"
      description="Original case study showing how an AI-assisted workflow turns raw engineering notes into structured release notes with human review."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <section className="home-card p-6" aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="font-display text-lg font-semibold text-foreground">
            Problem
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {s.problem}
          </p>
        </section>

        <section className="home-card p-6" aria-labelledby="role-heading">
          <h2 id="role-heading" className="font-display text-lg font-semibold text-foreground">
            My Role
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {s.myRole}
          </p>
        </section>
      </div>

      {/* Workflow */}
      <section className="space-y-4" aria-labelledby="workflow-heading">
        <h2 id="workflow-heading" className="font-display text-xl font-semibold text-foreground">
          Workflow
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {s.workflowSteps.map((step) => (
            <div key={step.step} className="home-card p-4">
              <h3 className="text-sm font-semibold text-accent">{step.step}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="home-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
              <h3 className="text-sm font-semibold text-foreground">
                Example Input (Fictional Sprint Notes)
              </h3>
              <CopyCodeButton text={s.sampleInput} />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{s.sampleInput}</code>
            </pre>
          </div>

          <div className="home-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
              <h3 className="text-sm font-semibold text-foreground">
                AI Draft Output (Before Review)
              </h3>
              <CopyCodeButton text={s.sampleDraft} />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{s.sampleDraft}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Human Review */}
      <section className="home-card p-6" aria-labelledby="review-heading">
        <h2 id="review-heading" className="font-display text-lg font-semibold text-foreground">
          Human Review
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Every AI-generated draft goes through this writer checklist before publishing:
        </p>
        <ul className="mt-4 space-y-2.5">
          {s.humanReviewChecklist.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-foreground/90"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Result */}
      <section className="home-card p-6" aria-labelledby="result-heading">
        <h2 id="result-heading" className="font-display text-lg font-semibold text-foreground">
          Result
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          {s.result}
        </p>
        <ul className="mt-4 space-y-2.5">
          {s.resultPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-foreground/90"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </SampleShell>
  );
}
