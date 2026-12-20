# AWS Student Builder Group at Jahangirnagar University Website

Production-ready, responsive, multi-page website for the **AWS Student Builder Group at Jahangirnagar University** built with the **Cloud Canopy** design system.

> *Where Nature Meets the Cloud.*  
> Exploring the AWS Cloud and modern technologies ~ one project, one workshop, one commit at a time, together.

## Stack

- **Client (`client/`)**: React 18, Vite, React Router, Tailwind CSS
- **Server (`server/`)**: Node.js, Express, Zod validation, express-rate-limit, Nodemailer (with graceful dev fallback when SMTP is not configured)

## Folder Structure

```text
.
├── client/          # React + Vite + Tailwind frontend
│   ├── public/      # Static assets, favicon.ico, SEO files (robots, sitemap, manifest)
│   └── src/         # Components, pages, data, hooks, lib, styles
├── server/          # Node.js + Express API
│   └── src/         # Config, middleware, controllers, routes
├── agents/          # Agent conventions and build checklist
├── assets/          # Original source assets
├── LICENSE
└── README.md
```

## Getting Started

### 1. Server Setup

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The API runs on `http://localhost:4000` by default.

Endpoints:
- `GET /api/health` — service health check
- `GET /api/events` — event list (placeholder seed data)
- `POST /api/contact` — contact form submission
- `POST /api/join` — membership application submission

If SMTP environment variables are not set, the server logs submissions safely and returns a `200` confirmation response so the frontend flow remains testable.

### 2. Client Setup

In a second terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:4000`.

## Environment Variables

### `client/.env.example`
- `VITE_API_BASE_URL` — optional API base URL (leave empty in development to use the Vite `/api` proxy)
- `VITE_SITE_URL` — canonical site URL for SEO metadata

### `server/.env.example`
- `PORT` — API server port (default `4000`)
- `CLIENT_ORIGIN` — allowed CORS origin (default `http://localhost:5173`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` — SMTP credentials for Nodemailer
- `MAIL_FROM`, `MAIL_TO` — sender and recipient addresses

## Scripts

### Client (`client/`)
- `npm run dev` — start Vite dev server
- `npm run build` — production build to `client/dist/`
- `npm run preview` — preview production build locally

### Server (`server/`)
- `npm run dev` — start Express server with watch mode (`node --watch`)
- `npm start` — start Express server for production

## Routes

- `/` — Home (with session-only Cloud Canopy preloader & physics-enabled hero tile field)
- `/events` — Events directory (Coming Soon announcement for the inaugural session)
- `/team` — Organizing Team & Advisors (empty placeholder state ready for data)
- `/about` — Mission, community overview, and principles
- `/contact` — Contact details and light-paper inquiry form
- `/join` — Membership application page
- `/constitution` — Footer-only Constitution route (empty state)

## License

See [LICENSE](./LICENSE).
