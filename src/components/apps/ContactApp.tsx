import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, isRealUrl } from '../../data/portfolio';

const ContactApp: React.FC = () => {
  const { profile, contact } = PORTFOLIO_CONFIG;
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): string | null => {
    if (!name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!subject.trim()) return 'Please add a subject line.';
    if (message.trim().length < 10) return 'Please write a message of at least 10 characters.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setErrorText(validationError);
      setStatus('error');
      return;
    }

    setErrorText('');
    setStatus('sending');

    try {
      if (contact.formEndpoint && isRealUrl(contact.formEndpoint)) {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        await new Promise((r) => setTimeout(r, 550));
      }
      setStatus('sent');
    } catch {
      setErrorText('Could not reach the configured form endpoint. Please try direct email.');
      setStatus('error');
    }
  };

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const resetForm = () => {
    setName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
    setStatus('idle');
    setErrorText('');
  };

  return (
    <div className="flex h-full flex-col sm:flex-row">
      {/* Mail Sidebar */}
      <aside className="flex shrink-0 flex-col gap-3 border-b border-[var(--glass-border)] bg-[var(--glass-sidebar)] p-4 sm:w-56 sm:border-r sm:border-b-0">
        <div>
          <div className="text-[11px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
            Direct Channels
          </div>
          <div className="mt-2 space-y-2">
            <div className="liquid-glass-pill rounded-xl p-2.5">
              <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--text-muted)]">
                <Mail size={12.5} /> Email
              </div>
              <div className="selectable-text mt-1 truncate text-[12.5px] font-semibold">
                {profile.email}
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-2 inline-flex items-center gap-1 rounded-md bg-[var(--surface-subtle)] px-2 py-1 text-[11px] font-medium hover:bg-[var(--surface-hover)]"
              >
                {copiedEmail ? (
                  <>
                    <Check size={12} className="text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} /> Copy Email
                  </>
                )}
              </button>
            </div>

            <div className="liquid-glass-pill rounded-xl p-2.5">
              <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--text-muted)]">
                <Phone size={12.5} /> Phone
              </div>
              <div className="selectable-text mt-1 truncate text-[12.5px] font-semibold">
                {profile.phone}
              </div>
            </div>

            <div className="liquid-glass-pill space-y-1.5 rounded-xl p-2.5 text-[12.5px]">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">Social Profiles</div>
              {isRealUrl(profile.github) ? (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    <Github size={14} /> GitHub
                  </span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              ) : (
                <div className="flex items-center gap-2 truncate px-1 py-0.5 text-[12px] text-[var(--text-secondary)]">
                  <Github size={14} className="shrink-0" />
                  <span className="truncate">{profile.github}</span>
                </div>
              )}

              {isRealUrl(profile.linkedin) ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg px-2 py-1 hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin size={14} /> LinkedIn
                  </span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              ) : (
                <div className="flex items-center gap-2 truncate px-1 py-0.5 text-[12px] text-[var(--text-secondary)]">
                  <Linkedin size={14} className="shrink-0" />
                  <span className="truncate">{profile.linkedin}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-auto hidden text-[11px] text-[var(--text-muted)] sm:block">
          {contact.responseExpectation}
        </p>
      </aside>

      {/* Compose Pane */}
      <div className="mac-scroll flex-1 overflow-y-auto p-5">
        {status === 'sent' ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 size={30} />
            </div>
            <h2 className="mt-3 text-[18px] font-semibold">Message Prepared & Sent</h2>
            <p className="mt-1 max-w-sm text-[13px] text-[var(--text-secondary)]">
              {contact.formEndpoint
                ? 'Your message has been submitted successfully.'
                : `Preview confirmation: configure contact.formEndpoint in src/data/portfolio.ts for live delivery, or email ${profile.email} directly.`}
            </p>
            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl bg-[var(--accent-color)] px-4 py-2 text-[13px] font-medium text-white"
              >
                Compose Another
              </button>
              {!contact.formEndpoint && (
                <a
                  href={`mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(message)}`}
                  className="rounded-xl bg-[var(--surface-subtle)] px-4 py-2 text-[13px] font-medium hover:bg-[var(--surface-hover)]"
                >
                  Open Mail Client
                </a>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div className="flex items-center justify-between border-b border-[var(--glass-border)] pb-2.5">
              <h2 className="text-[15px] font-semibold">New Message</h2>
              <span className="text-[12px] text-[var(--text-muted)]">To: {profile.email}</span>
            </div>

            {status === 'error' && errorText && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/35 bg-red-500/12 px-3.5 py-2 text-[12.5px] text-red-400"
              >
                {errorText}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-[var(--text-secondary)]">Your Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[12px] font-medium text-[var(--text-secondary)]">Your Email</span>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-[var(--text-secondary)]">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration or inquiry"
                className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[12px] font-medium text-[var(--text-secondary)]">Message</span>
              <textarea
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here…"
                className="w-full resize-none rounded-xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-3 py-2 text-[13px] focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-color)] px-4 py-2 text-[13px] font-medium text-white shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                <Send size={14} />
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactApp;
