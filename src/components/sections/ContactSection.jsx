import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { profile } from '../../data/profile';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // hidden honeypot
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = () => {
    const errors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';
    if (subject.length < 3) errors.subject = 'Please enter a brief subject (at least 3 characters).';
    if (message.length < 10) errors.message = 'Please enter a message (at least 10 characters).';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error ||
            'Message delivery service is unavailable right now. Please email me directly below.'
        );
      }

      setStatus({
        type: 'success',
        message: data?.message || 'Message sent! I will get back to you shortly.',
      });
      setFormData(initialForm);
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.message ||
          'Unable to send via the server right now. You can use the direct email link instead.',
      });
    }
  };

  const directMailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    formData.message.trim()
      ? `${formData.message.trim()}\n\n— ${formData.name.trim() || 'Visitor'}`
      : ''
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#111915]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have a Project in Mind? Let's Build Something Together."
          description="Available for Software Engineering Internships and freelance full-stack web, API, and automation projects."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details & Recruiter/Client CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6">
              <h3 className="text-lg font-bold text-[#F5F7F5]">Let&apos;s Connect</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA8A0]">
                Whether you are hiring a Software Engineering Intern or looking for a developer to
                build a responsive web app, REST API, POS/inventory system, or automated workflow,
                feel free to reach out directly.
              </p>

              <ul className="mt-6 space-y-4">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-xl border border-[#26352C] bg-[#111915] p-3.5 transition-colors hover:border-[#10B981]/60"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#10B981]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#9CA8A0] uppercase">Email</p>
                      <p className="truncate text-sm font-medium text-[#F5F7F5]">{profile.email}</p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-[#26352C] bg-[#111915] p-3.5 transition-colors hover:border-[#10B981]/60"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#10B981]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-[#9CA8A0] uppercase">Phone</p>
                      <p className="text-sm font-medium text-[#F5F7F5]">{profile.phone}</p>
                    </div>
                  </a>
                </li>

                <li className="flex items-center gap-3 rounded-xl border border-[#26352C] bg-[#111915] p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#10B981]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-[#9CA8A0] uppercase">Location</p>
                    <p className="text-sm font-medium text-[#F5F7F5]">{profile.location}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#26352C] pt-5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-4 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399]"
                >
                  <Github className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-4 py-2.5 text-sm font-medium text-[#F5F7F5] transition-colors hover:border-[#10B981]/60 hover:text-[#34D399]"
                >
                  <Linkedin className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (Vercel Serverless Function: /api/contact) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#26352C] bg-[#151F19] p-6 sm:p-8"
            >
              {/* Honeypot field for spam bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#F5F7F5]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-2 w-full rounded-lg border border-[#26352C] bg-[#090D0B] px-3.5 py-2.5 text-sm text-[#F5F7F5] placeholder-[#9CA8A0]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#F5F7F5]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-2 w-full rounded-lg border border-[#26352C] bg-[#090D0B] px-3.5 py-2.5 text-sm text-[#F5F7F5] placeholder-[#9CA8A0]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="block text-sm font-medium text-[#F5F7F5]">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Freelance project inquiry"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="mt-2 w-full rounded-lg border border-[#26352C] bg-[#090D0B] px-3.5 py-2.5 text-sm text-[#F5F7F5] placeholder-[#9CA8A0]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block text-sm font-medium text-[#F5F7F5]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-2 w-full resize-y rounded-lg border border-[#26352C] bg-[#090D0B] px-3.5 py-2.5 text-sm text-[#F5F7F5] placeholder-[#9CA8A0]/60 transition-colors focus:border-[#10B981] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.message}</p>
                )}
              </div>

              {/* Status feedback */}
              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 p-3.5 text-sm text-[#34D399]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-300"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={directMailtoHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#34D399] underline underline-offset-4"
                  >
                    <span>Send via your email client instead</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#9CA8A0]">
                  Delivered securely via <code className="font-mono text-[#10B981]">/api/contact</code>
                </p>

                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#090D0B] transition-all hover:bg-[#34D399] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

