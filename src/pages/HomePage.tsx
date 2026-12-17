import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { NeuralLatticeCanvas } from '../components/brand/NeuralLatticeCanvas';
import { TextReveal } from '../components/ui/TextReveal';
import { HairlineRule, RevealBlock, SpotlightSurface } from '../components/ui/MotionPrimitives';
import {
  CompactIrrigationStrip,
  FeaturedCyberCard,
  FeaturedImagingCard,
  FeaturedMobileCard,
  LedgerBlocksCard,
  SearchIndexCard,
  WorkletFlowCard,
} from '../components/projects/ProjectShowcase';
import { ProjectEntry } from '../types/portfolio';

interface HomePageProps {
  onOpenResume: () => void;
}

export function HomePage({ onOpenResume }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [skillFilter, setSkillFilter] = useState<'all' | 'resume' | 'project'>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { identity, hero, about, projects, skillGroups, education, achievements, certifications, contact } =
    portfolioData;

  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);
  const featuredProjects = sortedProjects.filter((p) => p.featured);
  const additionalProjects = sortedProjects.filter((p) => !p.featured);

  const handleExploreClick = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const renderFeaturedCard = (proj: ProjectEntry) => {
    switch (proj.layoutVariant) {
      case 'featured-graph':
        return <FeaturedCyberCard key={proj.id} project={proj} />;
      case 'featured-mobile':
        return <FeaturedMobileCard key={proj.id} project={proj} />;
      case 'featured-imaging':
        return <FeaturedImagingCard key={proj.id} project={proj} />;
      default:
        return <FeaturedCyberCard key={proj.id} project={proj} />;
    }
  };

  const workletProject = additionalProjects.find((p) => p.layoutVariant === 'worklet-flow');
  const ledgerProject = additionalProjects.find((p) => p.layoutVariant === 'ledger-blocks');
  const searchProject = additionalProjects.find((p) => p.layoutVariant === 'search-index');
  const compactProject = additionalProjects.find((p) => p.layoutVariant === 'compact-video');

  return (
    <motion.main
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
    >
      {/* HERO SECTION */}
      <section className="grid min-h-[calc(100vh-76px)] items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs uppercase tracking-[0.22em] text-lavender"
          >
            {hero.eyebrow}
          </motion.p>

          <TextReveal
            text={hero.headline}
            as="h1"
            className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2.5 rounded-sm bg-ink px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em] text-void transition-all duration-200 hover:bg-silver"
            >
              {hero.primaryCta}
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="group inline-flex items-center gap-2.5 rounded-sm border border-hairline bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors duration-200 hover:border-lavender/70 hover:text-lavender"
            >
              <FileText className="h-3.5 w-3.5 text-lavender" />
              {hero.secondaryCta}
            </button>
          </motion.div>

          {/* Verified Links & Academic Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline pt-6 font-mono text-xs text-muted"
          >
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-silver transition-colors hover:text-lavender"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-silver transition-colors hover:text-lavender"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <span className="hidden text-hairline sm:inline">|</span>
            <span className="text-dim">
              {identity.university} · {identity.duration}
            </span>
          </motion.div>
        </div>

        {/* Right: Abstract Generative Neural Lattice Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="h-[320px] sm:h-[380px] lg:col-span-5 lg:h-[460px]"
        >
          <NeuralLatticeCanvas />
        </motion.div>
      </section>

      {/* 01 / ABOUT ME */}
      <HairlineRule />
      <section id="about" className="scroll-mt-24 py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealBlock className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              01 / About Me
            </span>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-2 border-l border-hairline pl-4 font-mono text-xs text-muted">
              <p className="text-silver">{identity.degree}</p>
              <p>{identity.university}</p>
              <p>
                {identity.duration} · CGPA {identity.cgpa}
              </p>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08} className="space-y-5 lg:col-span-8">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-2xl text-base leading-[1.75] text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-2 pt-3">
              {about.values.map((val) => (
                <span
                  key={val}
                  className="rounded-sm border border-hairline bg-obsidian px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-silver transition-colors hover:border-lavender/50 hover:text-ink"
                >
                  {val}
                </span>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 02 / FEATURED WORK */}
      <HairlineRule />
      <section id="work" className="scroll-mt-24 py-20 lg:py-28">
        <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              02 / Featured Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Research &amp; Intelligent Systems
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Select any project to trigger its architectural transition and explore full technical case studies.
          </p>
        </RevealBlock>

        <div className="mt-12 space-y-10">
          {featuredProjects.map((proj, idx) => (
            <RevealBlock key={proj.id} delay={idx * 0.06}>
              <SpotlightSurface>{renderFeaturedCard(proj)}</SpotlightSurface>
            </RevealBlock>
          ))}
        </div>

        {/* ADDITIONAL SELECTED WORK */}
        <div className="mt-20 pt-16">
          <HairlineRule className="mb-16" />
          <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
                03 / Additional Selected Work
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Workflows, Full-Stack Platforms &amp; Hardware
              </h3>
            </div>
          </RevealBlock>

          <div className="mt-10 space-y-6">
            {workletProject && (
              <RevealBlock>
                <SpotlightSurface>
                  <WorkletFlowCard project={workletProject} />
                </SpotlightSurface>
              </RevealBlock>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
              {ledgerProject && (
                <RevealBlock delay={0.05}>
                  <SpotlightSurface>
                    <LedgerBlocksCard project={ledgerProject} />
                  </SpotlightSurface>
                </RevealBlock>
              )}
              {searchProject && (
                <RevealBlock delay={0.1}>
                  <SpotlightSurface>
                    <SearchIndexCard project={searchProject} />
                  </SpotlightSurface>
                </RevealBlock>
              )}
            </div>

            {compactProject && (
              <RevealBlock delay={0.12} className="pt-2">
                <CompactIrrigationStrip project={compactProject} />
              </RevealBlock>
            )}
          </div>
        </div>
      </section>

      {/* 04 / TECHNICAL SKILLS */}
      <HairlineRule />
      <section id="skills" className="scroll-mt-24 py-20 lg:py-28">
        <RevealBlock className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              04 / Technical Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Tools, Frameworks &amp; Foundations
            </h2>
          </div>

          {/* Transparent origin filter distinguishing resume skills from project stack */}
          <div
            role="group"
            aria-label="Filter skills by source"
            className="inline-flex w-fit rounded-sm border border-hairline bg-obsidian p-1 font-mono text-[11px]"
          >
            {(
              [
                { key: 'all', label: 'All (26)' },
                { key: 'resume', label: 'Resume-Listed' },
                { key: 'project', label: 'Team Project Stack' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSkillFilter(tab.key)}
                className={`relative rounded-sm px-3 py-1.5 transition-colors ${
                  skillFilter === tab.key ? 'text-ink' : 'text-muted hover:text-silver'
                }`}
              >
                {skillFilter === tab.key && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-sm bg-surface"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </RevealBlock>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <RevealBlock key={group.id} delay={idx * 0.05}>
              <SpotlightSurface className="h-full rounded-sm border border-hairline bg-obsidian transition-colors hover:border-[#3F3F46]">
                <div className="p-6">
                  <h3 className="font-display text-lg font-medium text-ink">{group.title}</h3>
                  <p className="mt-1 text-xs text-muted">{group.subtitle}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const dimmed = skillFilter !== 'all' && item.origin !== skillFilter;
                      return (
                        <span
                          key={item.name}
                          tabIndex={0}
                          title={
                            item.origin === 'resume'
                              ? 'Listed on resume'
                              : 'Applied in collaborative project work'
                          }
                          className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-xs transition-all duration-150 focus-visible:outline-none ${
                            dimmed
                              ? 'border-hairline/40 bg-void text-dim opacity-35'
                              : 'border-hairline bg-surface text-silver hover:-translate-y-0.5 hover:border-lavender/70 hover:text-ink focus-visible:border-lavender'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.origin === 'resume' ? 'bg-silver' : 'bg-lavender'
                            }`}
                          />
                          {item.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </SpotlightSurface>
            </RevealBlock>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-[11px] text-dim">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-silver" />
            Core resume-listed skill
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lavender" />
            Applied in collaborative team projects
          </span>
        </div>
      </section>

      {/* 05 / EDUCATION, ACHIEVEMENTS & CERTIFICATIONS */}
      <HairlineRule />
      <section id="credentials" className="scroll-mt-24 py-20 lg:py-28">
        <RevealBlock>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
            05 / Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Education, Achievements &amp; Certifications
          </h2>
        </RevealBlock>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Education & Achievements */}
          <RevealBlock delay={0.05} className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-silver">
                Education
              </h3>
              <div className="mt-4 divide-y divide-hairline border-y border-hairline">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-wrap items-baseline justify-between gap-3 py-4"
                  >
                    <div>
                      <p className="font-display text-base font-medium text-ink">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">{edu.degree}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-dim">{edu.location}</p>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <p className="text-silver">{edu.duration}</p>
                      <p className="mt-0.5 text-lavender">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-silver">
                Achievements
              </h3>
              <div className="mt-4 space-y-3">
                {achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-sm border border-hairline bg-obsidian p-5 transition-colors hover:border-[#3F3F46]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-lavender">
                      {ach.context}
                    </span>
                    <h4 className="mt-1.5 font-display text-base font-medium text-ink">
                      {ach.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Certifications */}
          <RevealBlock delay={0.1} className="lg:col-span-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-silver">
              Certifications
            </h3>
            <div className="mt-4 divide-y divide-hairline rounded-sm border border-hairline bg-obsidian">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-surface/40 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-display text-base font-medium text-ink">{cert.title}</p>
                    <p className="mt-1 font-mono text-xs text-muted">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-lavender">{cert.date}</span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 06 / CONTACT */}
      <HairlineRule />
      <section id="contact" className="scroll-mt-24 py-24 lg:py-32">
        <RevealBlock className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">
              06 / Contact
            </span>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {contact.subheading}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-sm border border-hairline bg-obsidian px-4 py-3.5">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex min-w-0 items-center gap-3 text-sm text-ink transition-colors hover:text-lavender"
              >
                <Mail className="h-4 w-4 shrink-0 text-lavender" />
                <span className="truncate font-mono">{contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-silver transition-colors hover:border-[#3F3F46]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-lavender" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-hairline bg-obsidian px-4 py-3 font-mono text-xs text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-sm border border-hairline bg-obsidian px-4 py-3 font-mono text-xs text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="group flex items-center justify-between rounded-sm border border-hairline bg-obsidian px-4 py-3 font-mono text-xs text-silver transition-colors hover:border-lavender/60 hover:text-ink"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </RevealBlock>
      </section>
    </motion.main>
  );
}
