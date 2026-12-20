import { useState } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { Button } from '../../components/Button';
import { CanopyTile } from '../../components/CanopyTile';
import { ConsentCheckbox, FormField } from '../../components/FormField';
import { SectionHeading } from '../../components/SectionHeading';
import { Seo } from '../../components/Seo';
import { links } from '../../data/links';
import { postContact } from '../../lib/api';

const FULL_NAME = 'AWS Student Builder Group at Jahangirnagar University';
const JU_MAPS_EMBED =
  'https://www.google.com/maps?q=Jahangirnagar+University,+Savar,+Dhaka&output=embed';

const CONNECT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    value: links.emailAddress,
    href: links.email,
    symbolId: 'svgrepo-349378',
    external: false,
    ariaLabel: `Email — ${FULL_NAME}`,
  },
  {
    id: 'meetup',
    label: 'Meetup',
    value: FULL_NAME,
    href: links.meetup,
    symbolId: 'svgrepo-349450',
    external: true,
    ariaLabel: `Meetup — ${FULL_NAME}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/company/awssbgju',
    href: links.linkedin,
    symbolId: 'svgrepo-448234',
    external: true,
    ariaLabel: `LinkedIn — ${FULL_NAME}`,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'facebook.com/AWSsbgJU',
    href: links.facebook,
    symbolId: 'svgrepo-448224',
    external: true,
    ariaLabel: `Facebook — ${FULL_NAME}`,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'AWS-SBG-at-Jahangirnagar-University',
    href: links.github,
    symbolId: 'svgrepo-439171',
    external: true,
    ariaLabel: `GitHub — ${FULL_NAME}`,
  },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
};

function validateContact(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm consent so we can reply to your message.';
  }
  return errors;
}

export function Contact() {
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateContact(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      const response = await postContact(form);
      setSubmittedMessage(response.message || "Message sent. We'll get back to you.");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err.fields) {
        setErrors(err.fields);
      }
      setServerError(err.message || 'Unable to send message right now. Please try emailing us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description={`Get in touch with the ${FULL_NAME}.`}
        path="/contact"
      />

      <section className="border-b border-line bg-void">
        <div className="canopy-container py-14 md:py-20">
          <SectionHeading
            as="h1"
            kicker="Contact"
            title="Start a conversation."
            description="Questions about workshops, collaborations, speaking, or joining the group? Reach out directly or send a note below."
            dotColor="cyan"
            titleClassName="text-[36px] sm:text-[52px]"
          />
        </div>
      </section>

      <section className="bg-forest">
        <div className="canopy-container py-14 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: connect channels + JU map + resources */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-line bg-surface p-6 md:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                    Connect
                  </h2>
                  <CanopyTile index={1} size={32} />
                </div>

                <ul className="divide-y divide-line-soft">
                  {CONNECT_CHANNELS.map((channel) => (
                    <li key={channel.id} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        {channel.label}
                      </p>
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        aria-label={channel.ariaLabel}
                        className="mt-1 inline-flex items-center gap-2.5 text-[15px] text-ivory transition-colors hover:text-canopy-green"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center">
                          <svg aria-hidden="true" className="h-5 w-5 shrink-0">
                            <use href={`#${channel.symbolId}`} />
                          </svg>
                        </span>
                        <span className="break-words">{channel.value}</span>
                        {channel.external && (
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Embedded Google Maps location for Jahangirnagar University */}
              <div className="border border-line bg-surface">
                <div className="h-[260px] w-full overflow-hidden bg-void">
                  <iframe
                    title="Jahangirnagar University, Savar, Dhaka, Bangladesh map"
                    src={JU_MAPS_EMBED}
                    className="h-full w-full border-0"
                    style={{ filter: 'grayscale(1) invert(0.92) contrast(0.92) brightness(0.92)' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="border border-line bg-surface p-6 md:p-8">
                <h2 className="mb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  Resources
                </h2>
                <ul className="space-y-3">
                  <li>
                    <a
                      href={links.skillBuilder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] text-ivory/90 transition-colors hover:text-canopy-cyan"
                    >
                      <span>AWS Skill Builder</span>
                      <span className="font-mono text-[12px] text-muted" aria-hidden="true">↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={links.builderCenter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] text-ivory/90 transition-colors hover:text-canopy-cyan"
                    >
                      <span>AWS Builder Center</span>
                      <span className="font-mono text-[12px] text-muted" aria-hidden="true">↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={links.aws}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] text-ivory/90 transition-colors hover:text-canopy-cyan"
                    >
                      <span>AWS Official</span>
                      <span className="font-mono text-[12px] text-muted" aria-hidden="true">↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={links.ju}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] text-ivory/90 transition-colors hover:text-canopy-cyan"
                    >
                      <span>Jahangirnagar University</span>
                      <span className="font-mono text-[12px] text-muted" aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right column: Light --paper form panel */}
            <div className="lg:col-span-7">
              <div className="border border-line bg-paper p-6 text-void md:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-void/70">
                  Inquiry Form
                </p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-void sm:text-[28px]">
                  Send a message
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
                        <p className="mt-1.5 text-[14px] text-void/70">
                          You can also reach us anytime at{' '}
                          <a href={links.email} className="underline hover:text-void">
                            {links.emailAddress}
                          </a>
                          .
                        </p>
                        <Button
                          variant="inverse"
                          className="mt-5"
                          onClick={() => setSubmittedMessage('')}
                        >
                          Send another message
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
                        id="contact-name"
                        label="Name"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange('name')}
                        error={errors.name}
                        placeholder="Your full name"
                      />
                      <FormField
                        id="contact-email"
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

                    <FormField
                      id="contact-subject"
                      label="Subject"
                      required
                      value={form.subject}
                      onChange={handleChange('subject')}
                      error={errors.subject}
                      placeholder="Workshop idea, collaboration, or question"
                    />

                    <FormField
                      id="contact-message"
                      label="Message"
                      type="textarea"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange('message')}
                      error={errors.message}
                      placeholder="Write your message here..."
                    />

                    <ConsentCheckbox
                      id="contact-consent"
                      checked={form.consent}
                      onChange={handleChange('consent')}
                      error={errors.consent}
                    >
                      I consent to AWS Student Builder Group at Jahangirnagar University using my name and email address to respond to this inquiry
                    </ConsentCheckbox>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="inverse"
                        disabled={submitting}
                        className="w-full sm:w-auto"
                      >
                        <span>{submitting ? 'Sending...' : 'Send message'}</span>
                        <span aria-hidden="true">↗</span>
                      </Button>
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
