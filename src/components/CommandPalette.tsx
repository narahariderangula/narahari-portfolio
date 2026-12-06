import { useEffect, useState } from 'react';
import { Search, ArrowRight, FileDown, Github, Linkedin, Mail, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const actions = [
    { label: 'Jump to About & Education', kind: 'Section', run: () => (window.location.hash = '#about') },
    { label: 'Jump to Experience', kind: 'Section', run: () => (window.location.hash = '#experience') },
    { label: 'Jump to Featured Projects', kind: 'Section', run: () => (window.location.hash = '#projects') },
    { label: 'Jump to Skills Arsenal', kind: 'Section', run: () => (window.location.hash = '#skills') },
    { label: 'Jump to Certifications & Awards', kind: 'Section', run: () => (window.location.hash = '#credentials') },
    { label: 'Jump to Contact Form', kind: 'Section', run: () => (window.location.hash = '#contact') },
    {
      label: 'Download Resume PDF',
      kind: 'Action',
      icon: FileDown,
      run: () => {
        const a = document.createElement('a');
        a.href = PROFILE.resumeUrl;
        a.download = 'Narahari-Derangula-Resume.pdf';
        a.click();
      },
    },
    {
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
      kind: 'Theme',
      icon: theme === 'dark' ? Sun : Moon,
      run: onToggleTheme,
    },
    {
      label: 'Open GitHub Profile',
      kind: 'Link',
      icon: Github,
      run: () => window.open(PROFILE.github, '_blank', 'noreferrer'),
    },
    {
      label: 'Open LinkedIn Profile',
      kind: 'Link',
      icon: Linkedin,
      run: () => window.open(PROFILE.linkedin, '_blank', 'noreferrer'),
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      kind: 'Action',
      icon: Mail,
      run: () => navigator.clipboard?.writeText(PROFILE.email),
    },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.kind.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-4 h-4 text-[var(--text-muted)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section, action, or link..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="text-center py-6 text-xs font-mono text-[var(--text-muted)]">
              No matching commands.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon ?? ArrowRight;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-[var(--text-primary)] hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[var(--accent)]" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.kind}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

