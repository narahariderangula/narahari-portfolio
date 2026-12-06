import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, Github, Linkedin, FileDown } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('AI / ML Internship');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Narahari,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nInquiry: ${topic}\n\n${message.trim()}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                <Mail className="w-3.5 h-3.5" />
                <span>06 · Get in Touch</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Let&apos;s build something impactful.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Currently seeking internships and entry-level opportunities in Python, Full Stack
                Development, Machine Learning, and Generative AI. Reach out directly or send a
                message via the form.
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-[var(--text-muted)]">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent)] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[var(--text-muted)]">Location</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Narahari-Derangula-Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FileDown className="w-4 h-4 text-[var(--accent)]" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Send a Direct Message
                </h3>
                <span className="font-mono text-xs text-emerald-500">● Fast Response</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-mono text-[var(--text-secondary)]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-mono text-[var(--text-secondary)]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-mono text-[var(--text-secondary)] block">
                  Opportunity / Topic
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'AI / ML Internship',
                    'Full Stack Role',
                    'Generative AI Project',
                    'Collaboration',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        topic === option
                          ? 'bg-[var(--accent)] text-[#0b0b0d] font-semibold'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-mono text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-mono text-rose-400" role="alert">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-mono text-emerald-400">
                  Draft prepared in your mail client! You can also email directly at{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline">
                    {PROFILE.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-[#0b0b0d] text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Compose &amp; Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

