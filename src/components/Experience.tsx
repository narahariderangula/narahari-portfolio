import { Briefcase, BadgeCheck } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>02 · Industry Experience</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Internships &amp; Applied Training
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Hands-on industry experience across Artificial Intelligence task delivery and intensive
            Full Stack Development engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 hover:border-[var(--accent)]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono text-xs font-medium">
                    {exp.duration}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{exp.period}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[var(--text-secondary)] mt-1">{exp.company}</p>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-secondary)] text-[11px] font-mono text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {exp.credentialId && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)]">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
                    ID: {exp.credentialId}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

