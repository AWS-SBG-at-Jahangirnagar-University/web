import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { formRateLimit } from '../middleware/rateLimit.js';
import { submitContact } from '../controllers/contactController.js';

const router = Router();

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().min(3, 'Please add a short subject.').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'Please confirm consent so we can reply to your message.' }),
  }),
});

router.post('/', formRateLimit, validate(contactSchema), submitContact);

export default router;
