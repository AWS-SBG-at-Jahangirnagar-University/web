import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { formRateLimit } from '../middleware/rateLimit.js';
import { submitJoin } from '../controllers/joinController.js';

const router = Router();

const joinSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  studentId: z.string().trim().min(3, 'Please enter your JU student ID.').max(60),
  department: z.string().trim().min(2, 'Please enter your department.').max(120),
  year: z.string().trim().min(1, 'Please select your year or batch.').max(60),
  interests: z
    .array(z.string().trim().min(1))
    .min(1, 'Please choose at least one area of interest.')
    .max(8),
  experienceLevel: z.enum(['Beginner', 'Exploring', 'Intermediate', 'Builder'], {
    errorMap: () => ({ message: 'Please select your experience level.' }),
  }),
  whyJoin: z
    .string()
    .trim()
    .min(15, 'Share a sentence or two about why you want to join.')
    .max(2000),
  consent: z.literal(true, {
    errorMap: () => ({
      message:
        'Please agree to be contacted about AWS Student Builder Group at Jahangirnagar University sessions and updates.',
    }),
  }),
});

router.post('/', formRateLimit, validate(joinSchema), submitJoin);

export default router;
