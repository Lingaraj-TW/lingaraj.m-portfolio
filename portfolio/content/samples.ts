export type WorkSampleSummary = {
  slug: "loan-payment-api" | "docs-as-code-hugo" | "release-notes-agent";
  href: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
};

export const workSamples: WorkSampleSummary[] = [
  {
    slug: "loan-payment-api",
    href: "/samples/loan-payment-api",
    category: "API Reference",
    title: "Fictional Loan Payment API",
    summary:
      "REST API documentation for a fictional PayPulse loan payment endpoint with auth, parameters, request/response examples, errors, and an OpenAPI 3.0 file.",
    highlights: ["Bearer Auth", "POST /v1/loans/{loanId}/payments", "OpenAPI 3.0 YAML"],
    ctaLabel: "View API sample",
  },
  {
    slug: "docs-as-code-hugo",
    href: "/samples/docs-as-code-hugo",
    category: "Docs-as-Code Demo",
    title: "Hugo + Git Documentation Workflow",
    summary:
      "Sample static documentation setup using Hugo, Markdown frontmatter, Git pull requests, folder structure, and a publishing flow diagram.",
    highlights: ["Hugo", "Git Workflow", "Folder Tree & Diagram"],
    ctaLabel: "View Docs-as-Code demo",
  },
  {
    slug: "release-notes-agent",
    href: "/samples/release-notes-agent",
    category: "AI Agent Case Study",
    title: "Release Notes Generator",
    summary:
      "Case study showing how an AI workflow turns raw ticket notes into draft release notes with human review before publishing.",
    highlights: ["Problem & Role", "Workflow", "Human Review"],
    ctaLabel: "View case study",
  },
];

export const loanPaymentApiSample = {
  metadata: {
    title: "Loan Payment API Reference",
    description:
      "Fictional REST API reference for PayPulse Loan Payments — authentication, parameters, request/response examples, errors, and OpenAPI 3.0 YAML.",
  },
  serviceName: "PayPulse Loan API (Fictional Sample)",
  baseUrl: "https://api.paypulse.example.com/v1",
  endpoint: {
    method: "POST",
    path: "/loans/{loanId}/payments",
    summary: "Submit a repayment toward an active loan account.",
  },
  authNote:
    "Send your API token in the Authorization header using the Bearer scheme. Requests without a valid token return HTTP 401. Include an Idempotency-Key header to safely retry requests without charging twice.",
  authHeaders: [
    {
      name: "Authorization",
      required: true,
      example: "Bearer pp_live_9f8a2c4b1e7d",
      description: "Server-side secret API key.",
    },
    {
      name: "Content-Type",
      required: true,
      example: "application/json",
      description: "Must be application/json.",
    },
    {
      name: "Idempotency-Key",
      required: true,
      example: "pay-20261203-001",
      description: "Unique UUID or key per payment attempt (valid for 24 hours).",
    },
  ],
  pathParams: [
    {
      name: "loanId",
      type: "string",
      required: true,
      description: "Unique identifier of the loan account (for example, ln_10482).",
    },
  ],
  bodyParams: [
    {
      name: "amount",
      type: "integer",
      required: true,
      description: "Payment amount in the smallest currency unit (for example, 25000 = $250.00).",
    },
    {
      name: "currency",
      type: "string",
      required: true,
      description: "Three-letter ISO 4217 currency code in uppercase (for example, USD).",
    },
    {
      name: "paymentMethodId",
      type: "string",
      required: true,
      description: "Saved bank account or card token (for example, pm_bank_8821).",
    },
    {
      name: "reference",
      type: "string",
      required: false,
      description: "Optional note up to 64 characters shown on the borrower statement.",
    },
  ],
  curlExample: `curl -X POST "https://api.paypulse.example.com/v1/loans/ln_10482/payments" \\
  -H "Authorization: Bearer pp_live_9f8a2c4b1e7d" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: pay-20261203-001" \\
  -d '{
    "amount": 25000,
    "currency": "USD",
    "paymentMethodId": "pm_bank_8821",
    "reference": "December installment"
  }'`,
  responseExample: `{
  "paymentId": "pay_90341",
  "loanId": "ln_10482",
  "status": "succeeded",
  "amount": 25000,
  "currency": "USD",
  "remainingBalance": 175000,
  "createdAt": "2026-12-03T10:15:00Z"
}`,
  errors: [
    {
      code: "400",
      name: "bad_request",
      meaning: "Malformed JSON body or missing required header such as Idempotency-Key.",
    },
    {
      code: "401",
      name: "unauthorized",
      meaning: "API key is missing, expired, or invalid.",
    },
    {
      code: "404",
      name: "loan_not_found",
      meaning: "No active loan matches the provided loanId.",
    },
    {
      code: "422",
      name: "payment_exceeds_balance",
      meaning: "Submitted amount is zero, negative, or higher than the remaining loan balance.",
    },
    {
      code: "429",
      name: "rate_limited",
      meaning: "Too many requests in a short window. Wait for the Retry-After header duration.",
    },
  ],
  errorExample: `{
  "error": {
    "code": "payment_exceeds_balance",
    "message": "Payment amount (300000) exceeds remaining loan balance (175000).",
    "param": "amount",
    "requestId": "req_7721ab"
  }
}`,
  openApiYaml: `openapi: 3.0.3
info:
  title: PayPulse Loan API (Fictional Sample)
  version: 1.0.0
  description: Fictional REST API for recording borrower loan payments.
servers:
  - url: https://api.paypulse.example.com/v1
security:
  - BearerAuth: []
paths:
  /loans/{loanId}/payments:
    post:
      summary: Create a loan payment
      operationId: createLoanPayment
      parameters:
        - name: loanId
          in: path
          required: true
          schema:
            type: string
          example: ln_10482
        - name: Idempotency-Key
          in: header
          required: true
          schema:
            type: string
          example: pay-20261203-001
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: "#/components/schemas/CreatePaymentRequest"
      responses:
        "201":
          description: Payment recorded
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/PaymentReceipt"
        "400":
          description: Bad request
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ApiError"
        "401":
          description: Unauthorized
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ApiError"
        "404":
          description: Loan not found
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ApiError"
        "422":
          description: Invalid payment amount
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/ApiError"
components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
  schemas:
    CreatePaymentRequest:
      type: object
      required: [amount, currency, paymentMethodId]
      properties:
        amount:
          type: integer
          minimum: 1
          example: 25000
        currency:
          type: string
          example: USD
        paymentMethodId:
          type: string
          example: pm_bank_8821
        reference:
          type: string
          maxLength: 64
          example: December installment
    PaymentReceipt:
      type: object
      properties:
        paymentId:
          type: string
          example: pay_90341
        loanId:
          type: string
          example: ln_10482
        status:
          type: string
          enum: [succeeded, pending]
        amount:
          type: integer
        currency:
          type: string
        remainingBalance:
          type: integer
        createdAt:
          type: string
          format: date-time
    ApiError:
      type: object
      properties:
        error:
          type: object
          properties:
            code:
              type: string
            message:
              type: string
            param:
              type: string
            requestId:
              type: string`,
};

export const docsAsCodeSample = {
  metadata: {
    title: "Docs-as-Code Demo (Hugo + Git)",
    description:
      "Fictional Hugo + Git Docs-as-Code workflow showing repository layout, publishing flow, and Markdown authoring conventions.",
  },
  portalName: "Northstar Docs (Fictional Demo)",
  githubRepoUrl: "https://github.com/Lingaraj-TW/lingaraj.m-portfolio",
  githubRepoLabel: "Lingaraj-TW/lingaraj.m-portfolio",
  folderTree: `northstar-docs/
├── hugo.toml                     # Site title, baseURL, menu, theme config
├── archetypes/
│   └── guide.md                  # Standard frontmatter template for new pages
├── content/
│   └── docs/
│       ├── _index.md             # Docs landing page
│       ├── getting-started/
│       │   ├── quickstart.md
│       │   └── authentication.md
│       └── api/
│           └── loan-payments.md
├── layouts/
│   └── shortcodes/
│       └── callout.html          # Reusable tip/warning component
├── static/
│   └── images/
└── .github/
    └── workflows/
        └── deploy-docs.yml       # Build check + publish on merge to main`,
  frontmatterExample: `---
title: "Quickstart: Record Your First Payment"
description: "Send a test payment request in under 5 minutes."
weight: 10
draft: false
---

## Before you begin
Create a sandbox API key in the developer dashboard.

{{< callout type="note" >}}
Never commit live API keys in Markdown examples.
{{< /callout >}}`,
  workflowSteps: [
    {
      step: "01",
      title: "Create a branch",
      detail: "Writer creates a feature branch (for example, docs/loan-payment-guide) from main.",
    },
    {
      step: "02",
      title: "Write & preview locally",
      detail: "Author Markdown in VS Code using archetypes and run `hugo server -D` to check layout and links.",
    },
    {
      step: "03",
      title: "Open a Pull Request",
      detail: "CI runs Markdown lint, link checks, and a test Hugo build; engineers and writers review the diff.",
    },
    {
      step: "04",
      title: "Merge & publish",
      detail: "Merging to main triggers `hugo --minify` and deploys the updated static portal automatically.",
    },
  ],
};

export const releaseNotesAgentSample = {
  metadata: {
    title: "AI Agent Case Study: Release Notes Generator",
    description:
      "Case study for a fictional AI Release Notes Generator workflow: Problem, My Role, Workflow, Human Review, and Result.",
  },
  problem:
    "Before every release, technical writers had to read dozens of engineering tickets, commit messages, and pull requests across tools. Writing consistent customer-facing release notes from scratch took significant manual effort and often delayed release readiness.",
  myRole:
    "I designed the Release Notes Generator workflow: defined the input structure (ticket title, summary, user impact, and docs link), wrote the system prompt and style rules, built the Markdown output template, and set up the human review checklist.",
  workflowSteps: [
    {
      step: "1. Collect Inputs",
      detail: "Export release-tagged ticket summaries, API changes, and bug fix descriptions.",
    },
    {
      step: "2. Classify Changes",
      detail: "AI groups items into New Features, Improvements, Bug Fixes, and Breaking Changes.",
    },
    {
      step: "3. Draft in Style",
      detail: "Prompt enforces plain English, active voice, and no internal ticket IDs or code jargon.",
    },
    {
      step: "4. Human Review",
      detail: "Technical writer verifies accuracy, edits tone, and signs off before publishing.",
    },
  ],
  sampleInput: `TICKET-412: Add Idempotency-Key support to POST /v1/loans/{loanId}/payments
TICKET-418: Fix 500 error when reference field is empty string; now returns 400
TICKET-425: Internal refactor of payment queue worker (no API change)`,
  sampleDraft: `### Release 2.4.0

**New**
- **Safe payment retries:** Added \`Idempotency-Key\` header support to \`POST /v1/loans/{loanId}/payments\` so retried requests do not create duplicate payments.

**Fixes**
- **Reference validation:** Passing an empty \`reference\` string now returns a clear \`400 Bad Request\` error instead of a server error.

*(Excluded \`TICKET-425\`: internal refactor with no customer-facing impact.)*`,
  humanReviewChecklist: [
    "Confirm every feature or fix matches merged code and QA sign-off.",
    "Check that internal refactor tickets and internal IDs are removed.",
    "Verify breaking changes and required customer actions appear at the top.",
    "Confirm plain English phrasing and consistent product/UI terms.",
    "Verify links to updated API docs and guides work before publishing.",
  ],
  result:
    "Turns scattered engineering tickets into a consistent Markdown release-notes draft ready for writer review — cutting down manual formatting while keeping customer notes clear and accurate.",
  resultPoints: [
    "Standardized structure across New Features, Fixes, and Breaking Changes sections",
    "Internal ticket IDs and background refactors filtered out before writer review",
    "Final technical accuracy, plain-English tone, and doc links confirmed via checklist",
  ],
};
