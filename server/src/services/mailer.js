import nodemailer from 'nodemailer';
import { env, isSmtpConfigured } from '../config/env.js';

let cachedTransporter = null;

const getTransporter = () => {
  if (!isSmtpConfigured) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return cachedTransporter;
};

export const sendNotificationMail = async ({ subject, text, replyTo, category, payload }) => {
  const transporter = getTransporter();

  if (!transporter) {
    console.info(`[mail:fallback] SMTP not configured — captured ${category} submission:`, {
      subject,
      replyTo,
      payload,
      timestamp: new Date().toISOString(),
    });
    return { delivered: false, mode: 'logged' };
  }

  const info = await transporter.sendMail({
    from: env.mail.from,
    to: env.mail.to,
    replyTo,
    subject,
    text,
  });

  return { delivered: true, mode: 'smtp', messageId: info.messageId };
};
