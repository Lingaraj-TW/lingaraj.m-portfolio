import type { Metadata } from "next";

import { CopyCodeButton } from "@/components/samples/CopyCodeButton";
import { SampleShell } from "@/components/samples/SampleShell";
import { loanPaymentApiSample } from "@/content/samples";

export const metadata: Metadata = loanPaymentApiSample.metadata;

function ParamTable({
  caption,
  rows,
}: {
  caption: string;
  rows: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-card bg-card">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border-card bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <th scope="col" className="px-4 py-3 font-semibold">
              Field
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Type
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Required
            </th>
            <th scope="col" className="px-4 py-3 font-semibold">
              Description
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.name}
              className="border-t border-border-card/70 align-top"
            >
              <td className="px-4 py-3 font-mono text-xs font-semibold text-foreground">
                {row.name}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                {row.type}
              </td>
              <td className="px-4 py-3 text-xs">
                <span
                  className={
                    row.required
                      ? "font-semibold text-accent"
                      : "text-muted-foreground"
                  }
                >
                  {row.required ? "Required" : "Optional"}
                </span>
              </td>
              <td className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LoanPaymentApiSamplePage() {
  const s = loanPaymentApiSample;

  return (
    <SampleShell
      category="API Reference Sample"
      title={s.serviceName}
      description="Original, fictional REST API documentation showing authentication, endpoint definition, parameters, request/response examples, error handling, and an OpenAPI 3.0 YAML specification."
    >
      {/* Endpoint summary */}
      <section className="home-card p-6 space-y-3" aria-labelledby="endpoint-heading">
        <h2 id="endpoint-heading" className="font-display text-lg font-semibold text-foreground">
          Endpoint
        </h2>
        <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-border bg-background/80 px-4 py-3 font-mono text-xs sm:text-sm">
          <span className="rounded-md bg-accent px-2 py-0.5 font-bold text-accent-foreground">
            {s.endpoint.method}
          </span>
          <span className="text-foreground break-all">
            {s.baseUrl}
            {s.endpoint.path}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{s.endpoint.summary}</p>
      </section>

      {/* Authentication */}
      <section className="space-y-4" aria-labelledby="auth-heading">
        <div>
          <h2 id="auth-heading" className="font-display text-xl font-semibold text-foreground">
            Authentication &amp; Headers
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {s.authNote}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border-card bg-card">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-card bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Header
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Example
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {s.authHeaders.map((h) => (
                <tr key={h.name} className="border-t border-border-card/70">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-foreground">
                    {h.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-accent">
                    {h.example}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {h.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Parameters */}
      <section className="space-y-4" aria-labelledby="params-heading">
        <h2 id="params-heading" className="font-display text-xl font-semibold text-foreground">
          Parameters
        </h2>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Path Parameters</h3>
          <ParamTable caption="Path parameters" rows={s.pathParams} />
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Request Body (JSON)</h3>
          <ParamTable caption="Request body parameters" rows={s.bodyParams} />
        </div>
      </section>

      {/* Request & Response */}
      <section className="grid gap-6 lg:grid-cols-2" aria-labelledby="examples-heading">
        <h2 id="examples-heading" className="sr-only">
          Request and Response Examples
        </h2>

        <div className="home-card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">
              Sample Request (cURL)
            </h3>
            <CopyCodeButton text={s.curlExample} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{s.curlExample}</code>
          </pre>
        </div>

        <div className="home-card flex flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">
              Success Response (201 Created)
            </h3>
            <CopyCodeButton text={s.responseExample} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{s.responseExample}</code>
          </pre>
        </div>
      </section>

      {/* Errors */}
      <section className="space-y-4" aria-labelledby="errors-heading">
        <h2 id="errors-heading" className="font-display text-xl font-semibold text-foreground">
          Error Responses
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border-card bg-card">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-card bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <th scope="col" className="px-4 py-3 font-semibold">
                  HTTP Status
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Error Code
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Cause
                </th>
              </tr>
            </thead>
            <tbody>
              {s.errors.map((err) => (
                <tr key={err.code} className="border-t border-border-card/70">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-foreground">
                    {err.code}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-accent">
                    {err.name}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {err.meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="home-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-border-card px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">
              Sample Error Payload (422)
            </h3>
            <CopyCodeButton text={s.errorExample} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{s.errorExample}</code>
          </pre>
        </div>
      </section>

      {/* OpenAPI YAML */}
      <section className="home-card overflow-hidden" aria-labelledby="openapi-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-card px-4 py-3">
          <div>
            <h2 id="openapi-heading" className="font-display text-base font-semibold text-foreground">
              OpenAPI 3.0 File (openapi.yaml)
            </h2>
            <p className="text-xs text-muted-foreground">
              Fictional specification for the PayPulse Loan Payment endpoint.
            </p>
          </div>
          <CopyCodeButton
            text={s.openApiYaml}
            label="Copy YAML"
            downloadFilename="paypulse-loan-api.openapi.yaml"
          />
        </div>
        <pre className="max-h-[28rem] overflow-auto p-4 font-mono text-xs leading-relaxed text-foreground">
          <code>{s.openApiYaml}</code>
        </pre>
      </section>
    </SampleShell>
  );
}
