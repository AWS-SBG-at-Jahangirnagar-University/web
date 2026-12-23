import { isDbConfigured } from '../config/env.js';
import { query } from '../db/pool.js';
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

    let applicationId = null;
    if (isDbConfigured) {
      const dbRes = await query(
        `INSERT INTO membership_applications (
           full_name, date_of_birth, department, batch, registration_number,
           contact_number, personal_email, educational_email, declaration_accepted,
           why_join, delivery_mode
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING id`,
        [
          fullName,
          dateOfBirth,
          department,
          batch,
          registrationNumber,
          contactNumber,
          personalEmail,
          educationalEmail || null,
          declarationAccepted,
          whyJoin,
          result.mode,
        ]
      );
      applicationId = dbRes.rows[0]?.id ?? null;
    }

    return res.status(200).json({
      ok: true,
      id: applicationId,
      message: "You're on the list. We'll reach out with the next build session.",
      delivery: result.mode,
    });
  } catch (error) {
    return next(error);
  }
};
