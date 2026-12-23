import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env, isDbConfigured, isSmtpConfigured } from './config/env.js';
import { checkDbHealth } from './db/pool.js';
import { apiRateLimit } from './middleware/rateLimit.js';
import contactRouter from './routes/contact.js';
import joinRouter from './routes/join.js';
import eventsRouter from './routes/events.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet());

const allowedOrigins = env.clientOrigin
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '100kb' }));
app.use('/api', apiRateLimit);

app.get('/api/health', async (_req, res) => {
  const database = await checkDbHealth();
  res.status(database.configured && !database.connected ? 503 : 200).json({
    ok: !database.configured || database.connected,
    service: 'awssbgju-server',
    database,
    smtpConfigured: isSmtpConfigured,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/events', eventsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/join', joinRouter);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((err, _req, res, _next) => {
  console.error('[server:error]', err?.message || err);
  res.status(500).json({
    ok: false,
    error: 'Something went wrong on the server. Please try again later.',
  });
});

app.listen(env.port, () => {
  console.info(
    `[awssbgju-server] listening on http://localhost:${env.port} (DB: ${
      isDbConfigured ? 'Lakebase Postgres' : 'not configured'
    }, SMTP: ${isSmtpConfigured ? 'configured' : 'graceful fallback / log mode'})`
  );
});
