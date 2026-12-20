import rateLimit from 'express-rate-limit';

export const formRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many submissions from this IP. Please try again in 15 minutes.',
  },
});

export const apiRateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Rate limit exceeded. Please slow down and try again shortly.',
  },
});
