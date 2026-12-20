import { sendNotificationMail } from '../services/mailer.js';

export const submitJoin = async (req, res, next) => {
  try {
    const {
      name,
      email,
      studentId,
      department,
      year,
      interests,
      experienceLevel,
      whyJoin,
    } = req.validatedBody;

    const mailText = [
      'New Member Application — AWS Student Builder Group at Jahangirnagar University Website',
      '-------------------------------------------',
      `Name: ${name}`,
      `Email: ${email}`,
      `Student ID: ${studentId}`,
      `Department: ${department}`,
      `Year / Batch: ${year}`,
      `Interests: ${interests.join(', ')}`,
      `Experience Level: ${experienceLevel}`,
      '',
      'Why join AWS Student Builder Group at Jahangirnagar University:',
      whyJoin,
    ].join('\n');

    const result = await sendNotificationMail({
      category: 'join',
      subject: `[AWS Student Builder Group at Jahangirnagar University Join] Application from ${name} (${department})`,
      replyTo: `${name} <${email}>`,
      text: mailText,
      payload: { name, email, studentId, department, year, interests, experienceLevel },
    });

    return res.status(200).json({
      ok: true,
      message: "You're on the list. We'll reach out with the next build session.",
      delivery: result.mode,
    });
  } catch (error) {
    return next(error);
  }
};
