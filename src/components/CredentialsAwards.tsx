import { useState } from 'react';
import { Award, ShieldCheck, ExternalLink, Trophy } from 'lucide-react';
import { CERTIFICATIONS, AWARDS } from '../data/portfolio';

const CERT_FILTERS = ['All', 'AI & GenAI', 'Full Stack', 'Python & CS'] as const;

export function CredentialsAwards() {
  const [filter, setFilter] = useState<(typeof CERT_FILTERS)[number]>('All');

  const visibleCerts =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === filter);

  return (
    <section id="credentials" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Awards & Honors */}
        <div>
          <div className="space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              <Trophy className="w-3.5 h-3.5" />
              <span>05 · Recognition &amp; Competitions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Awards &amp; Honors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {AWARDS.map((award) => (
              <div
                key={award.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:border-[var(--accent)]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-[11px]">
                      {award.badge}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{award.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {award.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                    {award.organization}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
                    {award.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] flex items-center gap-1.5 text-xs font-mono text-[var(--accent)]">
                  <Award className="w-3.5 h-3.5" />
                  <span>Verified Honor</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Credentials</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Certifications &amp; Bootcamps
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {CERT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    filter === cat
                      ? 'bg-[var(--accent)] text-[#0b0b0d] font-semibold'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] text-[var(--accent)]">{cert.date}</span>
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-secondary)] font-mono text-[10px] text-[var(--text-muted)]">
                      {cert.category}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-medium text-[var(--text-secondary)] mt-1">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-3 leading-relaxed">
                    {cert.details}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  {cert.credentialId ? (
                    <span className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                      ID: {cert.credentialId}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Completed
                    </span>
                  )}

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent)] hover:underline shrink-0"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

