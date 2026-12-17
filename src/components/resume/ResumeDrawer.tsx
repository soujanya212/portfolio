import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Printer, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { STMonogram } from '../brand/STMonogram';

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Document-inspired unfolding dark-mode Resume Sheet.
 * Intentionally omits phone number per privacy preference while exposing
 * verified academic, project, skill, and certification records.
 */
export function ResumeDrawer({ open, onClose }: ResumeDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const { identity, education, achievements, certifications, skillGroups, contact, projects } =
    portfolioData;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Soujanya Tikare Resume Document"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-void/85 backdrop-blur-sm"
        >
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%', scaleY: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0, scaleY: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ transformOrigin: 'top right' }}
            className="relative flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-hairline bg-obsidian text-ink shadow-2xl"
          >
            {/* Top sticky toolbar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-hairline bg-obsidian/95 px-6 py-4 backdrop-blur-md sm:px-8 print:hidden">
              <div className="flex items-center gap-3">
                <STMonogram size={28} />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
                    Curriculum Vitae
                  </p>
                  <p className="text-xs text-muted">{identity.name} · Redacted Contact Mode</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
                >
                  <Printer className="h-3.5 w-3.5 text-lavender" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume drawer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-hairline bg-surface text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Document sheet content */}
            <div className="space-y-8 p-6 sm:p-10 print:bg-white print:text-black">
              {/* Header */}
              <header className="border-b border-hairline pb-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                      {identity.name}
                    </h2>
                    <p className="mt-1 text-sm text-silver">{identity.role}</p>
                  </div>
                  <span className="rounded-sm border border-hairline bg-surface px-3 py-1 font-mono text-xs text-lavender">
                    CGPA {identity.cgpa}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1 text-silver transition-colors hover:text-lavender"
                  >
                    {contact.email}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <span>{identity.location}</span>
                </div>
              </header>

              {/* Education */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender">
                  Education
                </h3>
                <div className="mt-3 divide-y divide-hairline border-y border-hairline">
                  {education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                    >
                      <div>
                        <p className="font-display text-base font-medium text-ink">
                          {edu.institution}
                        </p>
                        <p className="text-sm text-muted">{edu.degree}</p>
                      </div>
                      <div className="text-right font-mono text-xs">
                        <p className="text-silver">{edu.duration}</p>
                        <p className="text-muted">
                          {edu.scoreLabel}: {edu.scoreValue}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Highlighted Projects */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender">
                  Selected Projects
                </h3>
                <div className="mt-3 space-y-5">
                  {projects.slice(0, 6).map((proj) => (
                    <div key={proj.id} className="border-l border-hairline pl-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-base font-medium text-ink">
                          {proj.title}
                        </h4>
                        <span className="font-mono text-[11px] text-dim">{proj.category}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{proj.summary}</p>
                      <p className="mt-1.5 font-mono text-[11px] text-silver/80">
                        Stack: {proj.caseStudy.technologies.slice(0, 6).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender">
                  Technical Skills
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {skillGroups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-sm border border-hairline bg-surface/60 p-3.5"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                        {group.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {group.items.map((i) => i.name).join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Achievements & Certifications */}
              <section className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender">
                    Achievements
                  </h3>
                  <div className="mt-3 space-y-3">
                    {achievements.map((ach) => (
                      <div key={ach.title} className="border-l border-hairline pl-3">
                        <p className="text-sm font-medium text-ink">{ach.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {ach.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender">
                    Certifications
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-xs text-muted">
                    {certifications.map((cert) => (
                      <li key={cert.title} className="border-l border-hairline pl-3">
                        <span className="block font-medium text-silver">{cert.title}</span>
                        <span>
                          {cert.issuer} · {cert.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
