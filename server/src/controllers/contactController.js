import { sendNotificationMail } from '../services/mailer.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.validatedBody;

    const mailText = [
      'New Contact Inquiry — AWS Student Builder Group at Jahangirnagar University Website',
      '----------------------------------------',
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

    return res.status(200).json({
      ok: true,
      message: "Message sent. We'll get back to you.",
      delivery: result.mode,
    });
  } catch (error) {
    return next(error);
  }
};
