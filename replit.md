# Nadia Youssef Portfolio

Personal portfolio website for Nadia Youssef, Data Analyst & Data Engineer. Built with React 19, Vite 7, TypeScript, Tailwind CSS 4, and Framer Motion.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — start the portfolio dev server (requires PORT + BASE_PATH from workflow)
- `PORT=3000 BASE_PATH=/ pnpm --filter @workspace/portfolio run build` — production build (output: `artifacts/portfolio/dist/public/`)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- UI: React 19 + Vite 7 + Tailwind CSS 4 + shadcn/ui
- Animation: Framer Motion
- Icons: lucide-react + react-icons
- Hosting: Vercel (via `vercel.json` at root)

## Where things live

- **Sections**: `artifacts/portfolio/src/components/sections/` — one file per section
- **Theme**: `artifacts/portfolio/src/index.css` — CSS custom properties + dark/light vars
- **Theme toggle**: `artifacts/portfolio/src/components/ThemeProvider.tsx`
- **Navbar**: `artifacts/portfolio/src/components/Navbar.tsx`
- **SEO**: `artifacts/portfolio/index.html` (meta tags, JSON-LD) + `public/robots.txt` + `public/sitemap.xml`
- **Vercel config**: `vercel.json` at repo root

## Deployment

Deploys to Vercel via `vercel.json`. Build command: `pnpm --filter @workspace/portfolio run build`. Output: `artifacts/portfolio/dist/public/`.

GitHub → Vercel → auto-deploy on every push to `main`.

## User preferences

- Dark-first design with emerald green (`hsl(170, 80%, 50%)`) accent
- No emojis in UI
- All content is static — no backend required
- Keep code componentized: one file per section in `sections/`

## Gotchas

- `vite.config.ts` requires `PORT` and `BASE_PATH` for the dev server — these are injected by the Replit workflow. For local dev outside Replit, prefix: `PORT=3000 BASE_PATH=/`
- The Replit-specific plugins (`cartographer`, `devBanner`, `runtimeErrorOverlay`) are guarded by `REPL_ID` check and only load in development — they are never bundled in the production build
- `@workspace/api-client-react` was removed from portfolio `package.json` — it was a scaffold default and is not used
- Update `og:url`, `link[canonical]`, `sitemap.xml`, and `robots.txt` domain once the final domain is confirmed
