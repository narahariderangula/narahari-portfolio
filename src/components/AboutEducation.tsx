import { GraduationCap, BookOpen, Cpu } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function AboutEducation() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              <Cpu className="w-3.5 h-3.5" />
              <span>01 · About &amp; Foundation</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Engineering intelligence with full-stack precision.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              I am pursuing my B.Tech in Computer Science and Engineering (AI &amp; ML) at Anurag
              Engineering College with a <strong className="text-[var(--text-primary)]">9.30 CGPA</strong>. My
              focus sits at the intersection of deep learning research, Generative AI workflows, and
              production-ready web engineering.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              Whether training hybrid ResNet + SRM-ResNet pipelines in PyTorch to uncover image
              steganography, engineering prompt-driven code transformation tools with Gemini API, or
              shipping responsive web interfaces and Streamlit apps, I value clean architecture,
              quantifiable evaluation, and rapid execution.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                <p className="font-mono text-xs text-[var(--accent)]">Primary Focus</p>
                <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                  AI, Deep Learning &amp; GenAI
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
                <p className="font-mono text-xs text-[var(--accent)]">Web Stack</p>
                <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">
                  Full Stack, Flask &amp; Streamlit
                </p>
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
                <span>Academic Journey</span>
              </h3>
              <span className="font-mono text-xs text-[var(--text-muted)]">2022 – 2028</span>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                    index === 0
                      ? 'border-[var(--accent)]/35 bg-[var(--bg-card)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/70 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs text-[var(--accent)]">{edu.period}</span>
                      <h4 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] mt-0.5">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)] mt-0.5">
                        {edu.institution} · <span className="text-[var(--text-muted)]">{edu.location}</span>
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] font-mono text-xs font-medium text-[var(--text-primary)]">
                      {edu.score}
                    </span>
                  </div>

                  {edu.coursework && (
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] mr-1">
                        <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                        Coursework:
                      </span>
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-md bg-[var(--bg-secondary)] text-xs text-[var(--text-secondary)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

