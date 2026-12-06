import { ArrowDownRight, FileDown, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden studio-grid border-b border-[var(--border-subtle)]"
    >
      {/* Ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/90 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[var(--text-primary)] font-medium">{PROFILE.availability}</span>
              <span className="text-[var(--text-muted)] hidden sm:inline">•</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[var(--text-muted)]">
                <MapPin className="w-3 h-3 text-[var(--accent)]" />
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--accent)]">
                {PROFILE.headlineRole}
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.15rem] font-bold leading-[1.03] text-[var(--text-primary)]">
                Narahari{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--text-primary)]">
                  Derangula
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-[#0b0b0d] text-sm font-semibold hover:brightness-110 transition-all shadow-lg shadow-amber-500/10"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Narahari-Derangula-Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
              >
                <FileDown className="w-4 h-4 text-[var(--accent)]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Social Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-5 border-t border-[var(--border-subtle)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/narahariderangula</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>linkedin.com/in/narahariderangula</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right Studio Portrait Column */}
          <div className="lg:col-span-5 animate-fade-up delay-200">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-3xl border border-[var(--border-strong)] bg-[#0e0e11] p-3 shadow-2xl overflow-hidden">
                {/* Top technical bar */}
                <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>B.Tech CSE (AI &amp; ML)</span>
                  </span>
                  <span className="text-[var(--accent)] font-semibold">CGPA 9.30</span>
                </div>

                {/* Portrait Container */}
                <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#0b0b0d]">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Studio portrait of Narahari Derangula"
                    className="w-full h-full object-cover object-top portrait-blend scale-[1.02] hover:scale-105 transition-transform duration-700"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/60 to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#121216]/85 backdrop-blur-md px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-white">Anurag Engineering College</p>
                      <p className="text-[11px] font-mono text-zinc-400">Class of 2028 · Kodad, IN</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[var(--accent)]/15 border border-[var(--accent)]/30 text-[11px] font-mono text-[var(--accent)]">
                      Best Student &apos;25
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Stats Strip */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 animate-fade-up delay-300">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-5 py-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

