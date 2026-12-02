# Linga Raj M — Portfolio

Personal portfolio website for **Linga Raj M** (Senior Technical Writer & Documentation Platform Strategist).

## Features

- Hero, capability pills, and quick facts
- Career experience timeline (`/`, `/experience`) and key achievements
- Skills & tech stack marquee
- Resume PDF download (`/downloads/Linga_Raj_M_Resume.pdf`)
- Rich-text contact form powered by Tiptap and Resend (`/api/contact`)
- Light / dark theme toggle

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Build & Deploy

```bash
npm run build
npm run start
```

Deploy directly to [Vercel](https://vercel.com/) with Root Directory set to `portfolio` (or as a standalone repo). Configure the environment variables listed in `.env.example`.
