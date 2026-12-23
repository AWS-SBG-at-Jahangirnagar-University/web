import { isDbConfigured } from '../config/env.js';
import { query } from '../db/pool.js';
import { sendNotificationMail } from '../services/mailer.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message, consent } = req.validatedBody;

    const mailText = [
      'New Contact Inquiry — AWS Student Builder Group at Jahangirnagar University Website',
      '------------------------------------------------------------------------------------',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      '',
      'Message:',
      message,
    ].join('\n');

    const result = await sendNotificationMail({
      category: 'contact',
      subject: `[AWS Student Builder Group at Jahangirnagar University Contact] ${subject}`,
      replyTo: `${name} <${email}>`,
      text: mailText,
      payload: { name, email, subject, messageLength: message.length },
    });

    let submissionId = null;
    if (isDbConfigured) {
      const dbRes = await query(
        `INSERT INTO contact_submissions (name, email, subject, message, consent, delivery_mode)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id`,
        [name, email, subject, message, consent, result.mode]
      );
      submissionId = dbRes.rows[0]?.id ?? null;
    }

    return res.status(200).json({
      ok: true,
      id: submissionId,
      message: "Message sent. We'll get back to you.",
      delivery: result.mode,
    });
  } catch (error) {
    return next(error);
  }
};
