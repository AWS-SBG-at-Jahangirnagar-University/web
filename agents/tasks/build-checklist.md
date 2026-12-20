# Build Checklist — AWS SBG JU Website

## Assets & Setup
- [x] Copy `aws-sbg.png`, `aws-logo.svg`, `JU_logo.png`, and `svg/1.svg–10.svg` to `client/public/assets/`
- [x] Add `viewBox` attributes to copied block SVGs for crisp scaling
- [x] Generate multi-size `client/public/favicon.ico` from `aws-sbg.png`
- [x] Create `.gitignore`, `README.md`, `agents/AGENTS.md`

## Server (`server/`)
- [x] Express app with CORS, JSON parsing, security headers, health endpoint
- [x] `config/env.js` with defaults and SMTP detection
- [x] `middleware/validate.js` (Zod) and `middleware/rateLimit.js`
- [x] `GET /api/events`
- [x] `POST /api/contact` (graceful Nodemailer fallback)
- [x] `POST /api/join` (graceful Nodemailer fallback)
- [x] `server/.env.example`

## Client Foundation (`client/`)
- [x] `package.json`, `vite.config.js` (with `/api` proxy to `:4000`), `tailwind.config.js`, `postcss.config.js`, `.env.example`
- [x] `index.html` with Google Fonts, favicons, OG/Twitter tags, canonical, theme-color
- [x] `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`
- [x] `src/styles/globals.css` with Cloud Canopy CSS variables, typography, preloader keyframes, reduced motion
- [x] `src/data/links.js`, `events.js`, `team.js` (empty), `advisors.js` (empty)
- [x] `src/hooks/` and `src/lib/`

## Shared Components
- [x] `Preloader` (exact 2.9s sequence, session-only on Home, reduced motion + manual toggle, aria-live)
- [x] `Navbar` (fixed 72px/64px, lockup, 5 links + Join Us CTA, active green dot, NO Constitution, mobile drawer)
- [x] `Footer` (motif rail of white CanopyTiles, 5 columns, required links, legal strip)
- [x] `CanopyTile` (white `#FFFFFF` square wrapper with 1px `--line` border)
- [x] `Button`, `SectionHeading`, `FormField`, `EventCard`, `TeamCard`, `AdvisorCard`, `Seo`

## Pages
- [x] `/` Home (hero + draggable tile field, metrics strip, welcome split, what we do 01–04, global community band, CTA)
- [x] `/events` Events (filters, featured card, grid, skeleton, empty state, API hydration)
- [x] `/team` Team (advisors section above team, both empty placeholders with reusable cards wired)
- [x] `/about` About (mission, what we do recap, global community 600+/63, 2×2 principles, CTA)
- [x] `/contact` Contact (contact links + light `--paper` form → `POST /api/contact`)
- [x] `/join` Join (benefits, who can join, full form → `POST /api/join`, email + Meetup links)
- [x] `/constitution` Constitution (footer-only, single centered "Soon will be updated." empty state)

## QA & Verification
- [x] `npm run build` succeeds in `client/`
- [x] Server starts and passes `/api/health`, `/api/events`, `/api/contact`, `/api/join` validation & submission checks
- [x] Vite dev proxy `/api` → `http://localhost:4000` verified
- [x] Solid dark editorial styling (no blobs, glassmorphism, neon glow, emoji icons, slash motifs)
- [ ] Visual check across 1440 / 1024 / 768 / 390 viewports in browser (recommended post-commit)
- [ ] Git commits created cleanly (no push)
