import pg from 'pg';
import { env } from '../config/env.js';
import { comingSoonEvent } from '../data/events.js';

const { Client } = pg;

const connectionString = env.databaseUrlUnpooled || env.databaseUrl;

if (!connectionString) {
  console.error('[db:migrate] Missing DATABASE_URL_UNPOOLED / DATABASE_URL.');
  process.exit(1);
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming',
  status_label TEXT NOT NULL DEFAULT 'Coming Soon',
  featured BOOLEAN NOT NULL DEFAULT false,
  is_coming_soon BOOLEAN NOT NULL DEFAULT true,
  categories JSONB NOT NULL DEFAULT '[]'::jsonb,
  tile INTEGER NOT NULL DEFAULT 6,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  consent BOOLEAN NOT NULL,
  delivery_mode TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS membership_applications (
  id BIGSERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  department TEXT NOT NULL,
  batch TEXT NOT NULL,
  registration_number TEXT NOT NULL,
  contact_number TEXT NOT NULL,
  personal_email TEXT NOT NULL,
  educational_email TEXT,
  declaration_accepted BOOLEAN NOT NULL,
  why_join TEXT NOT NULL,
  delivery_mode TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

const SEED_EVENT_SQL = `
INSERT INTO events (
  id, slug, title, summary, status, status_label, featured, is_coming_soon, categories, tile
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10)
ON CONFLICT (id) DO NOTHING;
`;

async function migrate() {
  const client = new Client({ connectionString });
  await client.connect();
  try {
    await client.query(SCHEMA_SQL);
    await client.query(SEED_EVENT_SQL, [
      comingSoonEvent.id,
      comingSoonEvent.slug,
      comingSoonEvent.title,
      comingSoonEvent.summary,
      comingSoonEvent.status,
      comingSoonEvent.statusLabel,
      comingSoonEvent.featured,
      comingSoonEvent.isComingSoon,
      JSON.stringify(comingSoonEvent.categories || []),
      comingSoonEvent.tile || 6,
    ]);
    console.info('[db:migrate] Schema applied and events seeded on Lakebase Postgres.');
  } finally {
    await client.end();
  }
}

migrate().catch((err) => {
  console.error('[db:migrate] Failed:', err.message);
  process.exit(1);
});
