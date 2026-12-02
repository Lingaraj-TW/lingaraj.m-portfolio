# Portfolio & ProDoc — Divided Websites

This repository has been split into **two standalone Next.js websites** so each can be hosted independently:

| Folder | Website | Purpose |
|--------|---------|---------|
| [`portfolio/`](./portfolio) | **Linga Raj M — Portfolio** | Personal portfolio, experience timeline, skills/tech stack, resume download, and contact form (`/api/contact`). |
| [`prodoc/`](./prodoc) | **ProDoc — Documentation Intelligence Platform** | Standalone product suite: ProDoc (`/products/prodoc`, `/documentation`, `/docs`), ProAssist, ProFeed (`/profeed`), ProInsights (`/proinsights`), and ProAPI (`/proapi`). |

---

## Hosting Both Websites on Vercel (from this single repo)

You can deploy both sites directly from this repository by creating **two separate Vercel projects**:

### 1. Portfolio Website
1. In Vercel, click **Add New → Project** and select this repository.
2. Set **Root Directory** to `portfolio`.
3. Add environment variables from `portfolio/.env.example`:
   - `NEXT_PUBLIC_SITE_URL` (your deployed portfolio URL)
   - `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL` (for the contact form)
4. Deploy!

### 2. ProDoc Product Website
1. In Vercel, click **Add New → Project** again and select the same repository.
2. Set **Root Directory** to `prodoc`.
3. Add environment variables from `prodoc/.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - `PRODOC_ALLOWED_ORIGINS` (your deployed ProDoc origin)
   - `GEMINI_API_KEY` (for ProAssist)
   - `NEXT_PUBLIC_GITHUB_DOCS_REPO`, `NEXT_PUBLIC_GITHUB_DOCS_BRANCH`
4. Deploy!

> **Optional:** If you later want two separate GitHub repositories, you can copy `portfolio/` into one repo and `prodoc/` into another — both folders have their own `package.json`, `next.config.ts`, `tsconfig.json`, `public/`, and `.env.example`.

---

## Local Development

Run either app independently:

```bash
# Portfolio (http://127.0.0.1:3000)
cd portfolio
npm install
npm run dev

# ProDoc (e.g. http://127.0.0.1:3001)
cd prodoc
npm install
npx next dev --webpack -H 127.0.0.1 -p 3001
```
