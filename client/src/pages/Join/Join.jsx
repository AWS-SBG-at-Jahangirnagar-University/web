import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { ConsentCheckbox, FormField } from '../../components/FormField';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { links } from '../../data/links';
import { postJoin } from '../../lib/api';
import { cn } from '../../lib/cn';

const INTEREST_OPTIONS = [
  'Cloud Architecture',
  'AI / ML',
  'Serverless & Backend',
  'Security & IAM',
  'DevOps & CI/CD',
  'Data & Analytics',
];

const YEAR_OPTIONS = [
  { value: '', label: 'Select year / batch' },
  { value: '1st Year', label: '1st Year' },
  { value: '2nd Year', label: '2nd Year' },
  { value: '3rd Year', label: '3rd Year' },
  { value: '4th Year', label: '4th Year' },
  { value: 'Masters', label: 'Masters' },
  { value: 'Recent Graduate / Independent', label: 'Recent Graduate / Independent' },
];

const EXPERIENCE_OPTIONS = [
  { value: '', label: 'Select experience level' },
  { value: 'Beginner', label: 'Beginner — brand new to AWS & cloud' },
  { value: 'Exploring', label: 'Exploring — tried a few tutorials or labs' },
  { value: 'Intermediate', label: 'Intermediate — built small deployed projects' },
  { value: 'Builder', label: 'Builder — comfortable shipping on AWS' },
];

const BENEFITS = [
  'Hands-on workshops and guided AWS sandbox labs on campus',
  'Peer study groups toward AWS Cloud Practitioner and Associate certs',
  'Open project sprints where you ship real architectures together',
  'Direct connection with mentors, builders, and the global SBG network',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  studentId: '',
  department: '',
  year: '',
  interests: [],
  experienceLevel: '',
  whyJoin: '',
  consent: false,
};

function validateJoin(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.studentId.trim() || values.studentId.trim().length < 3) {
    errors.studentId = 'Please enter your JU student ID.';
  }
  if (!values.department.trim() || values.department.trim().length < 2) {
    errors.department = 'Please enter your department.';
  }
  if (!values.year) {
    errors.year = 'Please select your year or batch.';
  }
  if (values.interests.length === 0) {
    errors.interests = 'Please choose at least one area of interest.';
  }
  if (!values.experienceLevel) {
    errors.experienceLevel = 'Please select your experience level.';
  }
  if (!values.whyJoin.trim() || values.whyJoin.trim().length < 15) {
    errors.whyJoin = 'Share a sentence or two about why you want to join.';
  }
  if (!values.consent) {
    errors.consent =
      'Please agree to be contacted about AWS Student Builder Group at Jahangirnagar University sessions and updates.';
  }
  return errors;
}

export function Join() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError('');
  };

  const toggleInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      const nextInterests = exists
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests: nextInterests };
    });
    if (errors.interests) {
      setErrors((prev) => ({ ...prev, interests: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateJoin(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      const response = await postJoin(form);
      setSubmittedMessage(
        response.message || "You're on the list. We'll reach out with the next build session."
      );
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err.fields) {
        setErrors(err.fields);
      }
      setServerError(err.message || 'Unable to submit application right now. Please email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Join Us"
        description="Join the AWS Student Builder Group at Jahangirnagar University. Curious is enough."
        path="/join"
      />

      {/* Page Hero */}
      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            as="h1"
            kicker="Membership - AWS Student Builder Group at Jahangirnagar University"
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
                  Open to post-secondary students from every department at Jahangirnagar University as well as independent learners interested in cloud computing, AI, and building real projects. No prior AWS experience required.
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

            {/* Right column: Light --paper application form */}
            <div className="lg:col-span-7">
              <div className="border border-line bg-paper p-6 text-void md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                  Application
                </p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-void sm:text-[28px]">
                  Tell us a bit about you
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

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-name"
                        label="Full Name"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange('name')}
                        error={errors.name}
                        placeholder="Your full name"
                      />
                      <FormField
                        id="join-email"
                        label="Email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        error={errors.email}
                        placeholder="you@example.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-student-id"
                        label="Student ID"
                        required
                        value={form.studentId}
                        onChange={handleChange('studentId')}
                        error={errors.studentId}
                        placeholder="e.g. 20220654321"
                      />
                      <FormField
                        id="join-department"
                        label="Department"
                        required
                        value={form.department}
                        onChange={handleChange('department')}
                        error={errors.department}
                        placeholder="e.g. CSE, IIT, Physics"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <FormField
                        id="join-year"
                        label="Year / Batch"
                        type="select"
                        required
                        value={form.year}
                        onChange={handleChange('year')}
                        error={errors.year}
                        options={YEAR_OPTIONS}
                      />
                      <FormField
                        id="join-experience"
                        label="Experience Level"
                        type="select"
                        required
                        value={form.experienceLevel}
                        onChange={handleChange('experienceLevel')}
                        error={errors.experienceLevel}
                        options={EXPERIENCE_OPTIONS}
                      />
                    </div>

                    {/* Interests multi-select */}
                    <fieldset className="space-y-2">
                      <legend className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-void/80">
                        Interests
                        <span className="ml-1 text-[#C81E5A]" aria-hidden="true">*</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {INTEREST_OPTIONS.map((interest) => {
                          const selected = form.interests.includes(interest);
                          return (
                            <button
                              key={interest}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleInterest(interest)}
                              className={cn(
                                'paper-input rounded-sharp border px-3 py-1.5 font-mono text-[11px] transition-colors',
                                selected
                                  ? 'border-void bg-void text-ivory'
                                  : 'border-[#C6CFC8] bg-white text-void/85 hover:border-void'
                              )}
                            >
                              {interest}
                            </button>
                          );
                        })}
                      </div>
                      {errors.interests && (
                        <p role="alert" className="font-mono text-[11px] font-medium text-[#C81E5A]">
                          {errors.interests}
                        </p>
                      )}
                    </fieldset>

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

                    <ConsentCheckbox
                      id="join-consent"
                      checked={form.consent}
                      onChange={handleChange('consent')}
                      error={errors.consent}
                    >
                      I agree to be contacted by AWS Student Builder Group at Jahangirnagar University about build sessions, workshops, and community updates.
                    </ConsentCheckbox>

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
