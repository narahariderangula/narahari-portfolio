import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {PROFILE.name}
          </p>
          <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
            B.Tech CSE (AI &amp; ML) · Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

