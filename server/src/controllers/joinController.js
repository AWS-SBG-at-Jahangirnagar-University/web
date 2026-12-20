import { sendNotificationMail } from '../services/mailer.js';

export const submitJoin = async (req, res, next) => {
  try {
    const {
      fullName,
      dateOfBirth,
      department,
      batch,
      registrationNumber,
      contactNumber,
      personalEmail,
      educationalEmail,
      declarationAccepted,
      whyJoin,
    } = req.validatedBody;

    const mailText = [
      'New Member Application — AWS Student Builder Group at Jahangirnagar University Website',
      '---------------------------------------------------------------------------------------',
      `Full Name: ${fullName}`,
      `Date of Birth: ${dateOfBirth}`,
      `Department/Institute: ${department}`,
      `Batch: ${batch}`,
      `Registration Number: ${registrationNumber}`,
      `Contact Number: ${contactNumber}`,
      `Personal Email: ${personalEmail}`,
      `Educational Email: ${educationalEmail || 'N/A'}`,
      `Declaration Accepted: ${declarationAccepted ? 'Yes' : 'No'}`,
      '',
      'Why join AWS Student Builder Group at Jahangirnagar University:',
      whyJoin,
    ].join('\n');

    const result = await sendNotificationMail({
      category: 'join',
      subject: `[AWS Student Builder Group at Jahangirnagar University Join] ${fullName} (${department})`,
      replyTo: `${fullName} <${personalEmail}>`,
      text: mailText,
      payload: {
        fullName,
        dateOfBirth,
        department,
        batch,
        registrationNumber,
        contactNumber,
        personalEmail,
        educationalEmail: educationalEmail || null,
        declarationAccepted,
      },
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
