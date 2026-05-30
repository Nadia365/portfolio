# Nadia Youssef — Portfolio Website

Personal portfolio for **Nadia Youssef**, Data Analyst & Data Engineer. Built with React, Vite, TypeScript, and Tailwind CSS.

## Live Site

[nadiayoussef.dev](https://nadiayoussef.dev) *(update after deployment)*

## About

Self-taught data professional with a background spanning telecom engineering, neurotech research, and implementation analysis. Specialises in healthcare data pipelines (FHIR), event-driven architectures (Kafka), workflow orchestration (Airflow), ML deployment (Azure), and data visualisation.

## Features

- Dark-first design with light mode toggle (stored in `localStorage`)
- Smooth scroll navigation with active section tracking
- Framer Motion scroll-triggered animations
- Fully responsive — mobile, tablet, desktop
- SEO-optimised: meta tags, Open Graph, Twitter Card, JSON-LD structured data, sitemap, robots.txt
- Security headers via `vercel.json`
- Immutable asset caching for fast repeat visits

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Animation | Framer Motion |
| Icons | Lucide React + React Icons |
| Package manager | pnpm (workspace monorepo) |
| Hosting | Vercel |

## Project Structure

```
artifacts/portfolio/
├── public/
│   ├── favicon.svg
│   ├── opengraph.jpg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/
    │   ├── sections/       # One file per page section
    │   │   ├── Hero.tsx
    │   │   ├── About.tsx
    │   │   ├── Skills.tsx
    │   │   ├── Experience.tsx
    │   │   ├── Projects.tsx
    │   │   ├── Writing.tsx
    │   │   └── Contact.tsx
    │   ├── Navbar.tsx
    │   └── ThemeProvider.tsx
    ├── pages/
    │   └── Home.tsx
    ├── App.tsx
    └── index.css
```

## Local Development

This project lives inside a pnpm monorepo. From the repo root:

```bash
# Install all workspace dependencies
pnpm install

# Start the portfolio dev server
pnpm --filter @workspace/portfolio run dev
```

The dev server requires `PORT` and `BASE_PATH` environment variables (set automatically by the Replit workflow). For local development outside Replit:

```bash
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/portfolio run dev
```

## Deployment

The site deploys automatically to Vercel on every push to `main`. See [Deployment Guide](#deployment-guide) below.

### Build Locally

```bash
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/portfolio run build
# Output: artifacts/portfolio/dist/public/
```

## Deployment Guide

### 1. Push to GitHub

```bash
# In the repo root (first time only)
git remote add origin https://github.com/Nadia365/portfolio.git
git branch -M main
git push -u origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your `portfolio` GitHub repo
3. **Leave Root Directory empty** (the `vercel.json` at the root handles everything)
4. Click **Deploy** — no environment variables needed
5. Your site will be live at `https://portfolio-xxx.vercel.app`

### 3. Add a Custom Domain (Namecheap)

**In Vercel:**
1. Open your project → **Settings** → **Domains**
2. Click **Add Domain** → type your domain (e.g. `nadiayoussef.dev`) → **Add**
3. Vercel shows you two DNS records to add

**In Namecheap:**
1. Log in → **Domain List** → click **Manage** next to your domain
2. Click **Advanced DNS** tab
3. Delete any existing A records or CNAME records for `@` and `www`
4. Add the records Vercel gave you:
   - **A Record**: Host `@`, Value `76.76.21.21` (Vercel's IP)
   - **CNAME Record**: Host `www`, Value `cname.vercel-dns.com.`
5. Save — DNS propagates in 5–30 minutes
6. Vercel auto-provisions your SSL certificate (HTTPS) — no setup needed

### 4. Continuous Deployment

Once connected, every `git push origin main` automatically triggers a new Vercel deployment. No further action needed.

## Updating Content

All content is in `artifacts/portfolio/src/components/sections/`. Edit the relevant file, commit, and push — Vercel deploys automatically.

| Section | File |
|---------|------|
| Hero | `sections/Hero.tsx` |
| About | `sections/About.tsx` |
| Skills | `sections/Skills.tsx` |
| Experience | `sections/Experience.tsx` |
| Projects | `sections/Projects.tsx` |
| Writing / Medium articles | `sections/Writing.tsx` |
| Contact / Social links | `sections/Contact.tsx` |

## SEO Checklist

- [x] Title and meta description
- [x] Open Graph tags (LinkedIn/Facebook previews)
- [x] Twitter Card
- [x] JSON-LD structured data (Person schema)
- [x] `robots.txt` with sitemap reference
- [x] `sitemap.xml`
- [x] Canonical URL
- [ ] Update `og:url` and `link[canonical]` in `index.html` once you have your final domain
- [ ] Update `sitemap.xml` URL once you have your final domain
- [ ] Replace `/opengraph.jpg` with a real 1200×630 preview image

## License

All rights reserved — Nadia Youssef.
