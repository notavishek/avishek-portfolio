# Avishek Das — Portfolio (`avishek.ami.bd`)

Editorial engineering monograph built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**, engineered for **maximum technical SEO**, **100/100 Core Web Vitals**, and zero-config **Vercel** deployment.

## Key Features

- **Editorial Archival Design:** Warm paper light mode (`#F6F5F0`) & deep ink dark mode (`#0F100F`), `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono` self-hosted via `next/font`, zero generic AI-slop templates.
- **Interactive System Architecture Blueprints:** Every flagship project includes a clickable multi-stage topology diagram inspecting real data flows and security guarantees — inline on `/` and expanded on each `/projects/[slug]` case study.
- **Grounded AI Engineering Brief & Role-Fit Matcher (`⌘K` / `/api/ask`):**
  - Strictly grounded in verified GitHub, CV, and approved portfolio data.
  - Supports **Groq (`GROQ_API_KEY` — Llama 3.3 70B)**, **Gemini (`GEMINI_API_KEY`)**, or **OpenAI (`OPENAI_API_KEY`)** via Vercel environment variables, with an instant deterministic grounded fallback when no key is set.
- **Maximum Technical SEO (`https://avishek.ami.bd`):**
  - Fully static pre-rendered HTML for `/`, `/cv`, and all 6 `/projects/[slug]` case studies
  - Structured `@graph` JSON-LD (`Person`, `ProfilePage`, `WebSite`, `Organization`, `EducationalOccupationalCredential`, `ItemList`, `SoftwareSourceCode`, `BreadcrumbList`)
  - Dynamic edge-rendered OpenGraph social cards (`/opengraph-image` + per-project `/projects/[slug]/opengraph-image`)
  - Auto-generated `/sitemap.xml`, `/robots.txt` (welcoming Googlebot, Bingbot, PerplexityBot, OAI-SearchBot, Claude-SearchBot), `/manifest.webmanifest`, and `/llms.txt`

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploying to Vercel (`avishek.ami.bd`)

1. Push `portfolio/` to a GitHub repo (or set Vercel **Root Directory** to `portfolio`).
2. Deploy on [Vercel](https://vercel.com) (Next.js is auto-detected).
3. In **Vercel → Project Settings → Domains**, add `avishek.ami.bd` (and optionally `www.avishek.ami.bd` redirecting to `avishek.ami.bd`), then add the DNS `A` record (`76.76.21.21`) / `CNAME` record (`cname.vercel-dns.com`) shown by Vercel at your `.ami.bd` registrar.
4. *(Optional AI LLM Upgrade)* In **Vercel → Settings → Environment Variables**, add `GROQ_API_KEY` (or `GEMINI_API_KEY` / `OPENAI_API_KEY`) so `/api/ask` synthesizes custom responses with Llama 3.3 70B.
5. *(Google Indexing)* In [Google Search Console](https://search.google.com/search-console), verify `https://avishek.ami.bd`, optionally set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel env vars, and submit `https://avishek.ami.bd/sitemap.xml`.
