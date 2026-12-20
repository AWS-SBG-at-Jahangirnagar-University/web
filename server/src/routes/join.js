import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { formRateLimit } from '../middleware/rateLimit.js';
import { submitJoin } from '../controllers/joinController.js';

const router = Router();

const ALLOWED_DEPARTMENTS = [
  'Computer Science and Engineering',
  'Mathematics',
  'Physics',
  'Environmental Sciences',
  'Statistics and Data Science',
  'Geological Sciences',
  'Chemistry',
  'Botany',
  'Biochemistry & Molecular Biology',
  'Zoology',
  'Pharmacy',
  'Microbiology',
  'Biotechnology & Genetic Engineering',
  'Public Health and Informatics',
  'Economics',
  'Urban & Regional Planning',
  'Anthropology',
  'Geography & Environment',
  'Government & Politics',
  'Public Administration',
  'Finance & Banking',
  'Marketing',
  'Accounting and Information Systems',
  'Management Studies',
  'Law & Justice',
  'International Relations',
  'English',
  'History',
  'Philosophy',
  'Drama and Dramatics',
  'Archaeology',
  'Bangla',
  'Journalism and Media Studies',
  'Fine Art',
  'Institute of Business Administration',
  'Institute of Information Technology',
  'Institute of Remote Sensing and GIS',
  'Institute of Comparative Literature and Culture',
];

const ALLOWED_BATCHES = ['Batch 51', 'Batch 52', 'Batch 53', 'Batch 54', 'Batch 55'];

const isValidPastDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() + 1 !== m ||
    parsed.getUTCDate() !== d
  ) {
    return false;
  }
  const today = new Date();
  const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  return parsed.getTime() < todayUtc;
};

const joinSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name in capital letters.')
    .max(120)
    .regex(/^[A-Z][A-Z\s.'-]*$/, 'Please enter your full name in capital letters.'),
  dateOfBirth: z
    .string()
    .trim()
    .refine(isValidPastDate, 'Please enter a valid date of birth in the past.'),
  department: z
    .string()
    .trim()
    .refine((val) => ALLOWED_DEPARTMENTS.includes(val), 'Please select your department or institute.'),
  batch: z
    .string()
    .trim()
    .refine((val) => ALLOWED_BATCHES.includes(val), 'Please select your batch.'),
  registrationNumber: z
    .string()
    .trim()
    .min(1, 'Please enter a numeric registration number.')
    .max(40)
    .regex(/^\d+$/, 'Please enter a numeric registration number.'),
  contactNumber: z
    .string()
    .trim()
    .regex(
      /^01[3-9][0-9]{8}$/,
      'Enter a valid 11-digit Bangladeshi mobile number (e.g., 01612345678).'
    ),
  personalEmail: z.string().trim().email('Please enter a valid personal email address.').max(160),
  educationalEmail: z
    .string()
    .trim()
    .max(160)
    .refine(
      (val) => val === '' || z.string().email().safeParse(val).success,
      'Please enter a valid educational email address.'
    )
    .optional()
    .default(''),
  declarationAccepted: z.literal(true, {
    errorMap: () => ({
      message: 'You cannot continue without accepting this declaration.',
    }),
  }),
  whyJoin: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about why you want to join.')
    .max(2000),
});

router.post('/', formRateLimit, validate(joinSchema), submitJoin);

export default router;
