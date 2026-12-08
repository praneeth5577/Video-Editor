import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Instagram,
  Youtube,
  Linkedin,
  AlertCircle,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SERVICE_OPTIONS } from '../data/projects';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle',
    detail: '',
  });

  const validate = () => {
    const nextErrors = {};
    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief project description (at least 15 characters).';
    }
    return nextErrors;
  };

  const buildInquiryText = () =>
    `Hi Praneeth,\n\nName: ${formValues.name.trim()}\nEmail: ${formValues.email.trim()}\nService: ${formValues.service}\n\nProject Brief:\n${formValues.message.trim()}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({ status: 'idle', detail: '' });
      return;
    }

    if (SITE_CONFIG.formEndpoint) {
      setSubmitState({ status: 'submitting', detail: '' });
      try {
        const response = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formValues),
        });

        const payload = await response.json().catch(() => ({}));

        if (!response.ok) {
          if (payload.fieldErrors && typeof payload.fieldErrors === 'object') {
            setErrors(payload.fieldErrors);
          }
          throw new Error(payload.error || `Submission failed (${response.status}).`);
        }

        setSubmitState({
          status: 'sent',
          detail:
            payload.message ||
            'Your project inquiry has been received. I will get back to you soon.',
        });
        setFormValues({
          name: '',
          email: '',
          service: SERVICE_OPTIONS[0],
          message: '',
        });
      } catch (err) {
        setSubmitState({
          status: 'error',
          detail:
            err instanceof Error
              ? err.message
              : 'Could not reach the configured form endpoint.',
        });
      }
      return;
    }

    const subject = encodeURIComponent(
      `[Video Editing Inquiry] ${formValues.service} — ${formValues.name.trim()}`
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;

    setSubmitState({
      status: 'handoff',
      detail: `Validation passed. Your email client has been prompted to send directly to ${SITE_CONFIG.email}.`,
    });
  };

  const SOCIAL_ICONS = {
    instagram: Instagram,
    youtube: Youtube,
    linkedin: Linkedin,
  };

  const socialLinks = Object.entries(SITE_CONFIG.socials)
    .filter(([, item]) => item && item.url)
    .map(([key, item]) => ({
      ...item,
      icon: SOCIAL_ICONS[key] || ArrowUpRight,
    }));

  const whatsappPrefillUrl = `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-white/10 bg-[#050505] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-[#D20A20] uppercase">
              03 / CONTACT
            </p>
            <h2 className="mt-4 font-condensed text-5xl leading-[0.92] tracking-[0.02em] text-white uppercase sm:text-6xl lg:text-7xl">
              LET&apos;S WORK <span className="text-[#D20A20]">TOGETHER.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-base">
              Available for freelance video editing projects and creative collaborations.
            </p>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#D20A20]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#D20A20]" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.22em] text-neutral-500 uppercase">
                      EMAIL
                    </span>
                    <span className="mt-0.5 block truncate text-sm text-white transition-colors group-hover:text-[#D20A20]">
                      {SITE_CONFIG.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D20A20]" />
              </a>

              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 transition-colors hover:text-[#D20A20]"
              >
                <div className="flex items-center gap-4">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#D20A20]" />
                  <div>
                    <span className="block font-mono text-[10px] tracking-[0.22em] text-neutral-500 uppercase">
                      WHATSAPP
                    </span>
                    <span className="mt-0.5 block text-sm text-white transition-colors group-hover:text-[#D20A20]">
                      {SITE_CONFIG.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D20A20]" />
              </a>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[10px] tracking-[0.24em] text-neutral-500 uppercase">
                SOCIAL CHANNELS
              </p>
              <div
                className={`mt-3 grid gap-3 ${
                  socialLinks.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-3'
                }`}
              >
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-white/10 bg-[#080808] px-4 py-3.5 font-mono text-[10px] tracking-[0.16em] text-neutral-300 uppercase transition-colors hover:border-[#D20A20] hover:text-white"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="h-4 w-4 shrink-0 text-[#D20A20]" />
                        <span className="min-w-0">
                          <span className="block text-white">{item.label}</span>
                          {item.handle && (
                            <span className="mt-0.5 block truncate text-[9px] tracking-[0.12em] text-neutral-500 normal-case">
                              {item.handle}
                            </span>
                          )}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D20A20]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 border border-white/10 bg-[#080808] p-6 sm:p-10"
            >
              <div className="border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
                PROJECT BRIEF // DIRECT INQUIRY
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] tracking-[0.22em] text-neutral-400 uppercase"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues({ ...formValues, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your full name"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-[#D20A20]"
                  />
                  {errors.name && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#D20A20]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] tracking-[0.22em] text-neutral-400 uppercase"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formValues.email}
                    onChange={(e) => {
                      setFormValues({ ...formValues, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@domain.com"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-[#D20A20]"
                  />
                  {errors.email && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#D20A20]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block font-mono text-[10px] tracking-[0.22em] text-neutral-400 uppercase"
                >
                  Project Type
                </label>
                <select
                  id="contact-service"
                  value={formValues.service}
                  onChange={(e) => setFormValues({ ...formValues, service: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-[#080808] py-3 text-sm text-white outline-none transition-colors focus:border-[#D20A20]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] tracking-[0.22em] text-neutral-400 uppercase"
                >
                  Project Brief *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formValues.message}
                  onChange={(e) => {
                    setFormValues({ ...formValues, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share footage scope, style references, and timeline..."
                  className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-[#D20A20]"
                />
                {errors.message && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#D20A20]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {submitState.status !== 'idle' && submitState.status !== 'submitting' && (
                <div
                  role="status"
                  className={`border p-4 text-xs leading-relaxed ${
                    submitState.status === 'error'
                      ? 'border-[#D20A20]/60 bg-[#D20A20]/10 text-red-200'
                      : submitState.status === 'sent'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                        : 'border-white/20 bg-white/[0.03] text-neutral-200'
                  }`}
                >
                  <p className="flex items-start gap-2">
                    {submitState.status === 'sent' && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    )}
                    {submitState.status === 'error' && (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D20A20]" />
                    )}
                    <span>{submitState.detail}</span>
                  </p>
                  {(submitState.status === 'handoff' || submitState.status === 'error') && (
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 border-b border-[#D20A20] pb-0.5 font-mono text-[11px] tracking-[0.18em] text-[#D20A20] uppercase"
                    >
                      OR SEND VIA WHATSAPP
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-3 bg-[#D20A20] px-8 py-4 font-mono text-xs font-medium tracking-[0.22em] text-white uppercase transition-colors hover:bg-[#b0081b] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                {submitState.status === 'submitting' ? 'SENDING...' : 'SEND PROJECT INQUIRY'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
