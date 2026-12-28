import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type {
  ContactFormErrors,
  ContactFormValues,
  PortfolioProfile,
  SavedInquiry,
} from '../types/portfolio';
import {
  buildMailtoHref,
  hasValidationErrors,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactFooterProps {
  profile: PortfolioProfile;
  scopes: string[];
}

const STORAGE_KEY = 'echo_portfolio_last_inquiry_v1';

function loadSavedInquiry(): SavedInquiry | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedInquiry;
    if (parsed && typeof parsed.name === 'string' && typeof parsed.email === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function ContactFooter({ profile, scopes }: ContactFooterProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    scope: scopes[0] ?? 'Internship Opportunity',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(() => loadSavedInquiry());
  const [showFormAfterSubmit, setShowFormAfterSubmit] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    const receipt: SavedInquiry = {
      ...formValues,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      message: formValues.message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(receipt));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(receipt);
    setShowFormAfterSubmit(false);
    setFormValues({
      name: '',
      email: '',
      scope: scopes[0] ?? 'Internship Opportunity',
      message: '',
    });
  };

  const mailtoLink = submitted ? buildMailtoHref(profile.email, submitted) : '';

  return (
    <footer
      id="contact"
      className="scroll-mt-16 border-t border-[#1E2937] bg-[#06080B] text-[#F1F5F9]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#38BDF8]">06. Contact</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F1F5F9]">
                Let’s connect and build safely.
              </h2>
              <p className="mt-5 text-sm leading-[1.72] text-[#9AA7B8]">
                I am open to cybersecurity internships, collaborative builds, and thoughtful feedback on my projects. Every contact option below is wrapped cleanly so you can reach out directly in one click.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#08111A] transition-colors hover:bg-[#7DD3FC]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2A3748] bg-[#10151C] px-4 py-2.5 text-sm font-medium text-[#F1F5F9] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      Email copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#9AA7B8]" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 border-t border-[#1E2937] pt-6 text-sm text-[#CBD5E1]">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#38BDF8]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7B8B9E]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1E2937] bg-[#0D1219] p-6 sm:p-8">
              {submitted && !showFormAfterSubmit ? (
                <div data-testid="contact-confirmation" className="space-y-5">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#38BDF8]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message draft saved · {submitted.submittedAt}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F1F5F9]">
                    Thank you, {submitted.name}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B4C0CF]">
                    Because this portfolio is hosted statically on GitHub Pages, your note is saved locally and prepared below to send straight through your email client.
                  </p>
                  <div className="rounded-xl border border-[#1E2937] bg-[#090C10] p-4 text-sm text-[#CBD5E1]">
                    <p className="text-xs text-[#8A98A9]">{submitted.scope}</p>
                    <p className="mt-2 leading-relaxed">{submitted.message}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoLink}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#08111A] transition-colors hover:bg-[#7DD3FC]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in email app
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowFormAfterSubmit(true)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#2A3748] px-4 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-[#F1F5F9]"
                    >
                      Write another note
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[#CBD5E1]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formValues.name}
                        onChange={(event) => {
                          setFormValues((prev) => ({ ...prev, name: event.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Alex Morgan"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="min-h-[44px] w-full rounded-lg border border-[#1E2937] bg-[#090C10] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-[#5F6F82] focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[#CBD5E1]"
                      >
                        Your email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formValues.email}
                        onChange={(event) => {
                          setFormValues((prev) => ({ ...prev, email: event.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="min-h-[44px] w-full rounded-lg border border-[#1E2937] bg-[#090C10] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-[#5F6F82] focus:border-[#38BDF8] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="mb-1.5 block text-xs font-medium text-[#CBD5E1]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-scope"
                      name="scope"
                      value={formValues.scope}
                      onChange={(event) =>
                        setFormValues((prev) => ({ ...prev, scope: event.target.value }))
                      }
                      className="min-h-[44px] w-full rounded-lg border border-[#1E2937] bg-[#090C10] px-3.5 py-2.5 text-sm text-[#F1F5F9] focus:border-[#38BDF8] focus:outline-none"
                    >
                      {scopes.map((scope) => (
                        <option key={scope} value={scope}>
                          {scope}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[#CBD5E1]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formValues.message}
                      onChange={(event) => {
                        setFormValues((prev) => ({ ...prev, message: event.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about the opportunity, project, or question."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full resize-y rounded-lg border border-[#1E2937] bg-[#090C10] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder:text-[#5F6F82] focus:border-[#38BDF8] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#7D8C9F]">
                      Prepares a private email draft without exposing links.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#08111A] transition-colors hover:bg-[#7DD3FC] whitespace-nowrap shrink-0"
                    >
                      Prepare message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-[#1E2937] pt-8 text-xs text-[#8A98A9] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.alias} — {profile.fullName}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="transition-colors hover:text-[#F1F5F9]">About</a>
            <a href="#skills" className="transition-colors hover:text-[#F1F5F9]">Skills</a>
            <a href="#projects" className="transition-colors hover:text-[#F1F5F9]">Projects</a>
            <a href="#credentials" className="transition-colors hover:text-[#F1F5F9]">Education</a>
            <a href="#writeups" className="transition-colors hover:text-[#F1F5F9]">Write-ups</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
