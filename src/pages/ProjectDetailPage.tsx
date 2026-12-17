import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FileCode2,
  Github,
  Play,
} from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../data/portfolio';
import { MediaAsset } from '../types/portfolio';
import { MediaFrame } from '../components/media/MediaFrame';
import { MobileDeviceFrame } from '../components/media/MobileDeviceFrame';
import { GalleryLightbox } from '../components/media/GalleryLightbox';
import { AccessibleVideoPlayer } from '../components/media/AccessibleVideoPlayer';
import { TextReveal } from '../components/ui/TextReveal';
import { HairlineRule, RevealBlock, SpotlightSurface } from '../components/ui/MotionPrimitives';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxAsset, setLightboxAsset] = useState<MediaAsset | null>(null);

  const project = slug ? getProjectBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentProjects(slug) : { prev: null, next: null };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-start justify-center px-5 py-24 sm:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-lavender">404</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Project case study not found.
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-silver hover:border-[#3F3F46] hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to Selected Work
        </Link>
      </main>
    );
  }

  const handleBackToWork = () => {
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const hasAnyExternalLink =
    Boolean(project.links.googleSitesUrl) ||
    Boolean(project.links.githubUrl) ||
    Boolean(project.links.researchUrl) ||
    Boolean(project.links.documentationUrl) ||
    Boolean(project.videoDemo);

  return (
    <motion.main
      key={project.slug}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
      className="mx-auto max-w-5xl overflow-x-hidden px-5 pb-24 pt-10 sm:px-8 lg:px-12 lg:pt-14"
    >
      {/* Breadcrumb & Back */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6"
      >
        <button
          type="button"
          onClick={handleBackToWork}
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-x-1" />
          Back to Selected Work
        </button>

        <span className="font-mono text-xs text-dim">
          Project {project.index} · {project.year}
        </span>
      </motion.div>

      {/* Header */}
      <header className="mt-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
            {project.category}
          </span>
          <span className="rounded-sm border border-hairline bg-obsidian px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {project.statusBadge}
          </span>
        </motion.div>

        <TextReveal
          text={project.title}
          as="h1"
          delay={0.08}
          className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
        />

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: EDITORIAL_EASE }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {project.caseStudy.intro}
        </motion.p>

        {hasAnyExternalLink && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.26, ease: EDITORIAL_EASE }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            {project.links.googleSitesUrl && (
              <a
                href={project.links.googleSitesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-void transition-colors hover:bg-silver"
              >
                Explore Full Project
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {project.links.githubUrl && (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-lavender/60 hover:text-lavender"
              >
                <Github className="h-3.5 w-3.5 text-lavender" />
                GitHub Repository
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}

            {project.links.researchUrl && (
              <a
                href={project.links.researchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
              >
                <BookOpen className="h-3.5 w-3.5 text-lavender" />
                Read Research
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}

            {project.links.documentationUrl && (
              <a
                href={project.links.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-[#3F3F46] hover:text-ink"
              >
                <FileCode2 className="h-3.5 w-3.5 text-lavender" />
                View Documentation
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}

            {project.videoDemo && (
              <button
                type="button"
                onClick={() =>
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-obsidian px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-lavender/60 hover:text-ink"
              >
                <Play className="h-3.5 w-3.5 text-lavender" />
                Watch Demo
              </button>
            )}
          </motion.div>
        )}
      </header>

      {/* Single Primary Project Image */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22, ease: EDITORIAL_EASE }}
        className="mt-10"
      >
        {project.heroImage.orientation === 'mobile' ? (
          <div className="flex justify-center rounded-sm border border-hairline bg-obsidian/60 py-8">
            <MobileDeviceFrame
              asset={project.heroImage}
              onInspect={(a) => setLightboxAsset(a)}
            />
          </div>
        ) : (
          <MediaFrame
            asset={project.heroImage}
            priority
            showCaption
            onInspect={(a) => setLightboxAsset(a)}
          />
        )}
      </motion.section>

      {/* Concise Problem & Solution */}
      <HairlineRule className="mt-14" />
      <section className="grid gap-8 pt-10 md:grid-cols-2 md:gap-12">
        <RevealBlock>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
            Problem
          </span>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.caseStudy.problemStatement}
          </p>
        </RevealBlock>

        <RevealBlock delay={0.08}>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
            Solution
          </span>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.caseStudy.proposedSolution}
          </p>
        </RevealBlock>
      </section>

      {/* Compact Architecture Flow */}
      <HairlineRule className="mt-14" />
      <section className="pt-10">
        <RevealBlock>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
            Architecture Flow
          </span>
        </RevealBlock>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.caseStudy.architectureNodes.map((node, idx) => (
            <RevealBlock key={node.id} delay={idx * 0.06}>
              <SpotlightSurface className="h-full rounded-sm border border-hairline bg-obsidian transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F3F46]">
                <div className="flex h-full flex-col justify-between p-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lavender">
                      {node.step}
                    </span>
                    <h2 className="mt-1.5 font-display text-sm font-medium text-ink">
                      {node.title}
                    </h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{node.detail}</p>
                </div>
              </SpotlightSurface>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Experimental Results (when applicable) */}
      {project.caseStudy.experimentalResults && (
        <>
          <HairlineRule className="mt-14" />
          <section className="pt-10">
            <RevealBlock>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
                {project.caseStudy.experimentalResults.label}
              </span>
              <p className="mt-2 max-w-2xl text-xs text-dim sm:text-sm">
                {project.caseStudy.experimentalResults.disclaimer}
              </p>
            </RevealBlock>

            {project.caseStudy.experimentalResults.metrics.length > 0 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {project.caseStudy.experimentalResults.metrics.map((m, idx) => (
                  <RevealBlock key={m.label} delay={idx * 0.06}>
                    <SpotlightSurface className="h-full rounded-sm border border-hairline bg-obsidian transition-colors hover:border-[#3F3F46]">
                      <div className="p-4">
                        <p className="font-mono text-xl font-medium text-ink">{m.value}</p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-lavender">
                          {m.label}
                        </p>
                        {m.context && <p className="mt-1 text-xs text-muted">{m.context}</p>}
                      </div>
                    </SpotlightSurface>
                  </RevealBlock>
                ))}
              </div>
            )}

            {project.caseStudy.experimentalResults.datasetGroups && (
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {project.caseStudy.experimentalResults.datasetGroups.map((group, idx) => (
                  <RevealBlock key={group.datasetName} delay={idx * 0.08}>
                    <SpotlightSurface className="h-full rounded-sm border border-hairline bg-obsidian transition-colors hover:border-[#3F3F46]">
                      <div className="p-5">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lavender">
                          {group.algorithm}
                        </span>
                        <h3 className="mt-1 font-display text-base font-medium text-ink">
                          {group.datasetName}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted">{group.setting}</p>

                        <div className="mt-4 grid grid-cols-2 gap-4 border-t border-hairline pt-3">
                          {group.metrics.map((m) => (
                            <div key={m.label}>
                              <p className="font-mono text-xl font-medium text-ink">{m.value}</p>
                              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </SpotlightSurface>
                  </RevealBlock>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Key Capabilities & Stack */}
      <HairlineRule className="mt-14" />
      <section className="grid gap-8 pt-10 md:grid-cols-12">
        <RevealBlock className="md:col-span-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
            Highlights
          </span>
          <ul className="mt-4 space-y-2.5">
            {project.caseStudy.keyFeatures.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-3 text-sm leading-relaxed text-muted"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </RevealBlock>

        <RevealBlock delay={0.08} className="md:col-span-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
            Technologies
          </span>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.caseStudy.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-sm border border-hairline bg-obsidian px-3 py-1.5 font-mono text-xs text-silver transition-all duration-150 hover:-translate-y-0.5 hover:border-lavender/60 hover:text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* Video Demonstration (Project 07) */}
      {project.videoDemo && (
        <>
          <HairlineRule className="mt-14" />
          <RevealBlock className="scroll-mt-24 pt-10">
            <section id="demo">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
                Demonstration
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                {project.videoDemo.title}
              </h2>
              <p className="mt-1.5 text-sm text-muted">{project.videoDemo.caption}</p>
              <div className="mt-5 max-w-2xl">
                <AccessibleVideoPlayer video={project.videoDemo} />
              </div>
            </section>
          </RevealBlock>
        </>
      )}

      {/* Individual Role (only when verified) */}
      {project.caseStudy.individualRole && (
        <>
          <HairlineRule className="mt-14" />
          <RevealBlock className="pt-10">
            <div className="max-w-2xl rounded-sm border border-hairline bg-obsidian p-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
                Individual Role
              </span>
              <p className="mt-2 text-sm leading-relaxed text-silver">
                {project.caseStudy.individualRole}
              </p>
            </div>
          </RevealBlock>
        </>
      )}

      {/* Previous / Next Directional Navigation */}
      <HairlineRule className="mt-16" />
      <nav
        aria-label="Adjacent project navigation"
        className="grid gap-4 pt-10 sm:grid-cols-2"
      >
        {prev && (
          <RevealBlock>
            <SpotlightSurface className="rounded-sm border border-hairline bg-obsidian transition-colors hover:border-[#3F3F46]">
              <Link to={`/work/${prev.slug}`} className="group flex flex-col justify-between p-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <ArrowLeft className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:-translate-x-1" />
                  Previous · {prev.index}
                </span>
                <span className="mt-2 font-display text-lg font-medium text-ink group-hover:text-silver">
                  {prev.shortTitle}
                </span>
              </Link>
            </SpotlightSurface>
          </RevealBlock>
        )}

        {next && (
          <RevealBlock delay={0.06}>
            <SpotlightSurface className="rounded-sm border border-hairline bg-obsidian transition-colors hover:border-[#3F3F46]">
              <Link
                to={`/work/${next.slug}`}
                className="group flex flex-col items-end justify-between p-5 text-right"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Next · {next.index}
                  <ArrowRight className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:translate-x-1" />
                </span>
                <span className="mt-2 font-display text-lg font-medium text-ink group-hover:text-silver">
                  {next.shortTitle}
                </span>
              </Link>
            </SpotlightSurface>
          </RevealBlock>
        )}
      </nav>

      {/* Single-Image Lightbox */}
      <GalleryLightbox
        assets={[project.heroImage]}
        activeAsset={lightboxAsset}
        onClose={() => setLightboxAsset(null)}
        onSelect={(a) => setLightboxAsset(a)}
      />
    </motion.main>
  );
}
