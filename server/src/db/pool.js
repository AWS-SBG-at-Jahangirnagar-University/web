import pg from 'pg';
import { env, isDbConfigured } from '../config/env.js';

const { Pool } = pg;

let pool = null;

if (isDbConfigured) {
  pool = new Pool({
    connectionString: env.databaseUrl,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

  pool.on('error', (err) => {
    console.error('[db:pool] unexpected idle client error:', err.message);
  });
}

export async function query(text, params = []) {
  if (!pool) {
    throw new Error('DATABASE_URL is not configured.');
  }
  return pool.query(text, params);
}

export async function checkDbHealth() {
  if (!pool) {
    return { configured: false, connected: false };
  }
  try {
    await pool.query('SELECT 1');
    return { configured: true, connected: true };
  } catch (err) {
    console.error('[db:health] check failed:', err.message);
    return { configured: true, connected: false };
  }
}

export { pool };
