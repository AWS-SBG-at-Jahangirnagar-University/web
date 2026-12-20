import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { ConsentCheckbox, FormField } from '../../components/FormField';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { links } from '../../data/links';
import { postJoin } from '../../lib/api';

const DEPARTMENTS = [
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

const BATCHES = ['Batch 51', 'Batch 52', 'Batch 53', 'Batch 54', 'Batch 55'];

const DEPARTMENT_OPTIONS = [
  { value: '', label: 'Select one' },
  ...DEPARTMENTS.map((dept) => ({ value: dept, label: dept })),
];

const BATCH_OPTIONS = [
  { value: '', label: 'Select batch' },
  ...BATCHES.map((batch) => ({ value: batch, label: batch })),
];

const BENEFITS = [
  'Hands-on workshops and guided AWS sandbox labs on campus',
  'Peer study groups toward AWS Cloud Practitioner and Associate certs',
  'Open project sprints where you ship real architectures together',
  'Direct connection with mentors, builders, and the global SBG network',
];

const FULL_NAME_REGEX = /^[A-Z][A-Z\s.'-]*$/;
const BD_MOBILE_REGEX = /^01[3-9][0-9]{8}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_ORDER = [
  { key: 'fullName', id: 'join-full-name' },
  { key: 'dateOfBirth', id: 'join-dob' },
  { key: 'department', id: 'join-department' },
  { key: 'batch', id: 'join-batch' },
  { key: 'registrationNumber', id: 'join-registration-number' },
  { key: 'contactNumber', id: 'join-contact-number' },
  { key: 'personalEmail', id: 'join-personal-email' },
  { key: 'educationalEmail', id: 'join-educational-email' },
  { key: 'declarationAccepted', id: 'join-declaration' },
  { key: 'whyJoin', id: 'join-why' },
];

const INITIAL_FORM = {
  fullName: '',
  dateOfBirth: '',
  department: '',
  batch: '',
  registrationNumber: '',
  contactNumber: '',
  personalEmail: '',
  educationalEmail: '',
  declarationAccepted: false,
  whyJoin: '',
};

function isValidPastDate(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
  const parsed = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const [y, m, d] = dateString.split('-').map(Number);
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
}

function validateJoin(values) {
  const errors = {};
  const trimmedName = values.fullName.trim();

  if (!trimmedName || !FULL_NAME_REGEX.test(trimmedName)) {
    errors.fullName = 'Please enter your full name in capital letters.';
  }

  if (!values.dateOfBirth || !isValidPastDate(values.dateOfBirth)) {
    errors.dateOfBirth = 'Please enter a valid date of birth in the past.';
  }

  if (!values.department || !DEPARTMENTS.includes(values.department)) {
    errors.department = 'Please select your department or institute.';
  }

  if (!values.batch || !BATCHES.includes(values.batch)) {
    errors.batch = 'Please select your batch.';
  }

  if (!values.registrationNumber.trim() || !/^\d+$/.test(values.registrationNumber.trim())) {
    errors.registrationNumber = 'Please enter a numeric registration number.';
  }

  if (!BD_MOBILE_REGEX.test(values.contactNumber.trim())) {
    errors.contactNumber = 'Enter a valid 11-digit Bangladeshi mobile number (e.g., 01612345678).';
  }

  if (!EMAIL_REGEX.test(values.personalEmail.trim())) {
    errors.personalEmail = 'Please enter a valid personal email address.';
  }

  if (values.educationalEmail.trim() && !EMAIL_REGEX.test(values.educationalEmail.trim())) {
    errors.educationalEmail = 'Please enter a valid educational email address.';
  }

  if (!values.declarationAccepted) {
    errors.declarationAccepted = 'You cannot continue without accepting this declaration.';
  }

  if (!values.whyJoin.trim() || values.whyJoin.trim().length < 20) {
    errors.whyJoin = 'Please share at least 20 characters about why you want to join.';
  }

  return errors;
}

export function Join() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const maxDob = useMemo(() => {
    const yesterday = new Date(Date.now() - 86400000);
    return yesterday.toISOString().split('T')[0];
  }, []);

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError('');
  };

  const handleChange = (field) => (event) => {
    let value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;

    if (field === 'fullName' && typeof value === 'string') {
      value = value.toUpperCase();
    } else if (field === 'registrationNumber' && typeof value === 'string') {
      value = value.replace(/\D/g, '');
    } else if (field === 'contactNumber' && typeof value === 'string') {
      value = value.replace(/\D/g, '').slice(0, 11);
    }

    setForm((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  };

  const handleFullNameBlur = () => {
    setForm((prev) => ({ ...prev, fullName: prev.fullName.trim().toUpperCase() }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const normalized = {
      ...form,
      fullName: form.fullName.trim().toUpperCase(),
      registrationNumber: form.registrationNumber.trim(),
      contactNumber: form.contactNumber.trim(),
      personalEmail: form.personalEmail.trim(),
      educationalEmail: form.educationalEmail.trim(),
      whyJoin: form.whyJoin.trim(),
    };

    const validationErrors = validateJoin(normalized);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((item) => validationErrors[item.key]);
      if (firstInvalid) {
        document.getElementById(firstInvalid.id)?.focus();
      }
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      const response = await postJoin(normalized);
      setSubmittedMessage(
        response.message || "You're on the list. We'll reach out with the next build session."
      );
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err.fields) {
        setErrors(err.fields);
        const firstInvalid = FIELD_ORDER.find((item) => err.fields[item.key]);
        if (firstInvalid) {
          document.getElementById(firstInvalid.id)?.focus();
        }
      }
      setServerError(err.message || 'Unable to submit application right now. Please email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Membership"
        description="Join the AWS Student Builder Group at Jahangirnagar University. Curious is enough."
        path="/join"
      />

      {/* Page Hero */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            as="h1"
            kicker="Membership"
            title="Join the group."
            description="Curious is enough."
            dotColor="orange"
            titleClassName="text-[40px] sm:text-[56px]"
          />
        </div>
      </section>

      <section className="bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: benefits + who can join + direct links */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-line bg-surface p-6 md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                    Why join
                  </h2>
                  <CanopyTile index={6} size={32} />
                </div>
                <ul className="space-y-4">
                  {BENEFITS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-canopy-green"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-[1.6] text-ivory/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-line bg-surface p-6 md:p-8">
                <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-canopy-cyan">
                  Who can join
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                  Open to current students from every department at Jahangirnagar University interested in cloud computing, AI, and building real projects. No prior AWS experience required.
                </p>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-line-soft pt-5">
                  <Button href={links.email} variant="secondary" className="min-h-[40px] px-4 py-2 text-[12px]">
                    <span>Email us directly</span>
                  </Button>
                  <Button
                    href={links.meetup}
                    external
                    variant="secondary"
                    className="min-h-[40px] px-4 py-2 text-[12px]"
                  >
                    <span>Meetup</span>
                    <span aria-hidden="true">↗</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Right column: Light --paper Membership Form */}
            <div className="lg:col-span-7">
              <div className="border border-line bg-paper p-6 text-void md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                  Membership
                </p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-void sm:text-[28px]">
                  Membership Form
                </h2>

                {submittedMessage ? (
                  <div
                    role="status"
                    className="mt-8 border border-[#2F7A3A] bg-white p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2F7A3A]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[16px] font-semibold text-void">
                          {submittedMessage}
                        </p>
                        <p className="mt-2 text-[14px] text-void/75">
                          While you wait, RSVP on{' '}
                          <a
                            href={links.meetup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-void"
                          >
                            our Meetup page
                          </a>{' '}
                          so you never miss a session.
                        </p>
                        <Button
                          variant="inverse"
                          className="mt-5"
                          onClick={() => setSubmittedMessage('')}
                        >
                          Submit another response
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {serverError && (
                      <div
                        role="alert"
                        className="rounded-input border border-[#C81E5A] bg-[#FCE8F0] px-4 py-3 font-mono text-[12px] text-[#8A123C]"
                      >
                        {serverError}
                      </div>
                    )}

                    {/* 1. Full Name in Capital Letters */}
                    <FormField
                      id="join-full-name"
                      label="Full Name in Capital Letters"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      onBlur={handleFullNameBlur}
                      error={errors.fullName}
                      placeholder="YOUR FULL NAME IN CAPITALS"
                    />

                    {/* 2. Date of Birth & 4. Batch paired cleanly */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-dob"
                        label="Date of Birth"
                        type="date"
                        required
                        max={maxDob}
                        value={form.dateOfBirth}
                        onChange={handleChange('dateOfBirth')}
                        error={errors.dateOfBirth}
                      />
                      <FormField
                        id="join-batch"
                        label="Batch"
                        type="select"
                        required
                        value={form.batch}
                        onChange={handleChange('batch')}
                        error={errors.batch}
                        options={BATCH_OPTIONS}
                      />
                    </div>

                    {/* 3. Department/Institute */}
                    <FormField
                      id="join-department"
                      label="Department/Institute"
                      type="select"
                      required
                      value={form.department}
                      onChange={handleChange('department')}
                      error={errors.department}
                      options={DEPARTMENT_OPTIONS}
                    />

                    {/* 5. Registration Number & 6. Contact Number */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-registration-number"
                        label="Registration Number"
                        type="text"
                        inputMode="numeric"
                        required
                        value={form.registrationNumber}
                        onChange={handleChange('registrationNumber')}
                        error={errors.registrationNumber}
                        placeholder="e.g. 20220654321"
                      />
                      <FormField
                        id="join-contact-number"
                        label="Contact Number"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        value={form.contactNumber}
                        onChange={handleChange('contactNumber')}
                        error={errors.contactNumber}
                        placeholder="01612345678"
                      />
                    </div>

                    {/* 7. Personal Email & 8. Educational Email */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-personal-email"
                        label="Personal Email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.personalEmail}
                        onChange={handleChange('personalEmail')}
                        error={errors.personalEmail}
                        placeholder="you@gmail.com"
                      />
                      <FormField
                        id="join-educational-email"
                        label="Educational Email"
                        type="email"
                        required={false}
                        value={form.educationalEmail}
                        onChange={handleChange('educationalEmail')}
                        error={errors.educationalEmail}
                        placeholder="you@juniv.edu (optional)"
                      />
                    </div>

                    {/* 9. Declaration */}
                    <div className="rounded-input border border-[#C6CFC8] bg-white p-4">
                      <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-void/80">
                        Declaration
                        <span className="ml-1 text-[#C81E5A]" aria-hidden="true">
                          *
                        </span>
                      </p>
                      <p className="mb-3 text-[13px] leading-[1.6] text-void/85">
                        I declare that everything stated in this form is true and correct to the best of my knowledge, and I am joining this club / giving my consent to join with full consciousness and understanding of the club&apos;s rules and risks.
                      </p>
                      <ConsentCheckbox
                        id="join-declaration"
                        checked={form.declarationAccepted}
                        onChange={handleChange('declarationAccepted')}
                        error={errors.declarationAccepted}
                        required
                      >
                        <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-void">
                          Accept
                        </span>
                      </ConsentCheckbox>
                    </div>

                    {/* 10. Why join */}
                    <FormField
                      id="join-why"
                      label="Why join AWS Student Builder Group at Jahangirnagar University?"
                      type="textarea"
                      rows={4}
                      required
                      value={form.whyJoin}
                      onChange={handleChange('whyJoin')}
                      error={errors.whyJoin}
                      placeholder="What are you curious about, or what would you like to build?"
                    />

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Button
                        type="submit"
                        variant="orange"
                        disabled={submitting}
                        className="w-full sm:w-auto"
                      >
                        <span>{submitting ? 'Submitting...' : 'Submit application'}</span>
                        <span aria-hidden="true">↗</span>
                      </Button>
                      <a
                        href={links.email}
                        className="font-mono text-[12px] text-void/75 underline underline-offset-4 hover:text-void"
                      >
                        Email us directly
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
