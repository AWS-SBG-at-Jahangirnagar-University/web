import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '../..');
const repoRoot = path.resolve(serverRoot, '..');

// Load local env files without overriding already-set environment variables
for (const envPath of [
  path.join(serverRoot, '.env.local'),
  path.join(serverRoot, '.env'),
  path.join(repoRoot, '.env.local'),
  path.join(repoRoot, '.env'),
]) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
  }
}

const parseBoolean = (value, fallback = false) => {
  if (value === undefined || value === '') return fallback;
  return String(value).toLowerCase() === 'true' || value === '1';
};

export const env = {
  port: Number.parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  databaseUrl: (process.env.DATABASE_URL || '').trim(),
  databaseUrlUnpooled: (process.env.DATABASE_URL_UNPOOLED || '').trim(),
  smtp: {
    host: (process.env.SMTP_HOST || '').trim(),
    port: Number.parseInt(process.env.SMTP_PORT || '587', 10),
    secure: parseBoolean(process.env.SMTP_SECURE, false),
    user: (process.env.SMTP_USER || '').trim(),
    pass: process.env.SMTP_PASS || '',
  },
  mail: {
    from: (
      process.env.MAIL_FROM ||
      'AWS Student Builder Group at Jahangirnagar University <awssbgju@gmail.com>'
    ).trim(),
    to: (process.env.MAIL_TO || 'awssbgju@gmail.com').trim(),
  },
};

export const isDbConfigured = Boolean(env.databaseUrl);

export const isSmtpConfigured = Boolean(
  env.smtp.host && env.smtp.user && env.smtp.pass && env.mail.to
);
