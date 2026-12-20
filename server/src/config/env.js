import dotenv from 'dotenv';

dotenv.config();

const parseBoolean = (value, fallback = false) => {
  if (value === undefined || value === '') return fallback;
  return String(value).toLowerCase() === 'true' || value === '1';
};

export const env = {
  port: Number.parseInt(process.env.PORT || '4000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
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

export const isSmtpConfigured = Boolean(
  env.smtp.host && env.smtp.user && env.smtp.pass && env.mail.to
);
