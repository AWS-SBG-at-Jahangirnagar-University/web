# AGENTS.md — AWS SBG JU Website

## Project Overview

Multi-page client–server web application for **AWS Student Builder Group at Jahangirnagar University (AWS SBG JU)** implementing the **Cloud Canopy** design system ("field notebook meets cloud infrastructure").

- **Tagline**: `Where Nature Meets the Cloud.`
- **Client**: `client/` (React + Vite + Tailwind CSS + React Router)
- **Server**: `server/` (Node.js + Express + Zod + Nodemailer + express-rate-limit)

## Folder Structure

```text
client/
  public/assets/         # aws-sbg.png, aws-logo.svg, JU_logo.png, svg/1.svg–10.svg
  public/                # favicon.ico, robots.txt, sitemap.xml, site.webmanifest
  src/components/        # Preloader, Navbar, Footer, CanopyTile, SectionHeading, Button, EventCard, TeamCard, AdvisorCard, FormField, Seo
  src/pages/             # Home, Events, Team, About, Contact, Join, Constitution
  src/data/              # links.js, events.js, team.js, advisors.js
  src/hooks/             # useScrollReveal.js, useReducedMotion.js
  src/lib/               # api.js, cn.js
  src/styles/globals.css # Cloud Canopy tokens, typography, animations
server/
  src/config/env.js      # Environment loading & defaults
  src/middleware/        # validate.js (Zod), rateLimit.js
  src/controllers/       # contactController.js, joinController.js, eventsController.js
  src/routes/            # contact.js, join.js, events.js
  src/services/          # mailer.js (Nodemailer with graceful degradation)
  src/data/events.js     # Seed events (placeholder entries)
  src/index.js           # Express bootstrap
```

## Commands

- Client dev: `cd client && npm run dev` (proxies `/api` → `http://localhost:4000`)
- Client build: `cd client && npm run build`
- Client preview: `cd client && npm run preview`
- Server dev: `cd server && npm run dev`
- Server start: `cd server && npm start`

## Design Tokens (Cloud Canopy)

- Neutrals (60%): `--bg-void #050706`, `--bg-forest #0A0F0C`, `--surface #111813`, `--surface-2 #151E18`, `--text #F4F7F1`, `--text-muted #9AA79D`, `--line #27352C`, `--line-soft #1A241E`, `--paper #F4F7F1`
- Nature/Cloud (30%): `--green #66E84B`, `--green-deep #2F7A3A`, `--cyan #48CAE4`, `--river #0C80FF`, `--teal #083D4D`
- Signal Accents (10%): `--orange #FF9900`, `--purple #A747F5`, `--pink #F73E82`
- Fonts: `Instrument Sans` (fallback `Manrope`) for display/body, `JetBrains Mono` (fallback `IBM Plex Mono`) for mono metadata/CTAs.
- Radius: sharp `0–4px` max. Borders: `1px` hairlines. Max width: `1280px` on a 12-column grid with `24px` gutters.

## Assets

- `client/public/assets/aws-sbg.png` — favicon source, navbar lockup, OG image
- `client/public/assets/aws-logo.svg` — AWS wordmark source (inline ivory + orange variant used on dark surfaces so `#252F3E` stays legible)
- `client/public/assets/JU_logo.png` — Jahangirnagar University emblem (transparent PNG; render on a clean light badge)
- `client/public/assets/svg/1.svg–10.svg` — Cloud Canopy block motifs (render directly on dark/transparent `--surface` tiles with no white border or white background box)

## Environment Variables

- Client (`client/.env.example`): `VITE_API_BASE_URL`, `VITE_SITE_URL`
- Server (`server/.env.example`): `PORT`, `CLIENT_ORIGIN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`

## Conventions

- React function components only (`.jsx`).
- Tailwind CSS utility-first styling referencing Cloud Canopy CSS variables.
- Avoid inline `style` attributes except for dynamic transforms (e.g., draggable tiles) or animation keyframes in CSS.
- All external links MUST be imported from `src/data/links.js` — never hardcode URLs.
- Use square dots and `·` separators, NOT decorative forward slashes or `[ ]` brackets.
- Constitution link appears ONLY in the Footer, never in the Header.
- Team and Advisor arrays remain empty placeholders until real data is provided — never invent real names.
- Preloader runs only on the Home route's first load per browser session (`sessionStorage`).
- Respect `prefers-reduced-motion` and support a manual `.reduced-motion` class on `<html>` or wrapper for testing.
