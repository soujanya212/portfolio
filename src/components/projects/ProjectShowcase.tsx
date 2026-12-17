import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play, Search, X } from 'lucide-react';
import { ProjectEntry } from '../../types/portfolio';
import { MediaFrame } from '../media/MediaFrame';
import { MobileDeviceFrame } from '../media/MobileDeviceFrame';
import { AccessibleVideoPlayer } from '../media/AccessibleVideoPlayer';

interface ProjectCardProps {
  project: ProjectEntry;
}

function useProjectNavigation(slug: string, delayMs = 240) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<number | null>(null);

  const triggerOpen = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) e.preventDefault();
    if (prefersReducedMotion || animating) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      navigate(`/work/${slug}`);
      return;
    }
    setAnimating(true);
    timerRef.current = window.setTimeout(() => {
      navigate(`/work/${slug}`);
    }, delayMs);
  };

  return { animating, triggerOpen };
}

/**
 * 01 — Featured: AG-RAG Cybersecurity Assistant
 * Clean media frame with editorial spotlight & click focus sweep
 */
export function FeaturedCyberCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 240);

  return (
    <article className="group relative overflow-hidden rounded-sm border border-hairline bg-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3F3F46]">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
        {/* Left: Clean Visual Staging */}
        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-sm border border-hairline bg-void">
            <MediaFrame asset={project.heroImage} priority />
            {animating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute inset-0 border border-lavender/70 bg-lavender/10"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
                {project.index} / {project.category}
              </span>
              <span className="rounded-sm border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {project.statusBadge}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
              <Link
                to={`/work/${project.slug}`}
                onClick={triggerOpen}
                className="transition-colors hover:text-silver focus-visible:text-lavender"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>

            {/* Experimental Research Results snapshot */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-y border-hairline py-4 sm:grid-cols-4 lg:grid-cols-2">
              <div>
                <p className="font-mono text-lg font-medium text-ink">0.812</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                  BERTScore F1
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-medium text-ink">0.880</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                  Context Precision
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-medium text-ink">0.717</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                  Faithfulness
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-medium text-lavender">100%</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                  Graph Fill · 25 Queries
                </p>
              </div>
            </div>
            <p className="mt-2 font-mono text-[10px] text-dim">
              * Experimental research metrics from team evaluation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.caseStudy.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-silver/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={`/work/${project.slug}`}
              onClick={triggerOpen}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:text-lavender"
            >
              Case Study
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * 02 — Featured: Smart Image Studio
 * Unique interaction: Pixel-Grid Matrix Sweep + Mobile Device Frame preview
 */
export function FeaturedMobileCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 260);

  return (
    <article className="group relative overflow-hidden rounded-sm border border-hairline bg-obsidian transition-colors duration-300 hover:border-[#3F3F46]">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
        {/* Left: Editorial Copy */}
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
                {project.index} / {project.category}
              </span>
              <span className="rounded-sm border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {project.statusBadge}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
              <Link
                to={`/work/${project.slug}`}
                onClick={triggerOpen}
                className="transition-colors hover:text-silver"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>

            {/* Reported team results */}
            <div className="mt-6 space-y-2.5 border-y border-hairline py-4 font-mono text-xs">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-dim">INT8 Quantized Model</span>
                <span className="text-ink">14 MB → 3.5 MB</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-dim">Artistic Transform Speed</span>
                <span className="text-ink">&lt; 3 s on mid-range Android</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-dim">Effective Classification Coverage</span>
                <span className="text-lavender">91.6% (with fallback)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.caseStudy.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-silver/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              to={`/work/${project.slug}`}
              onClick={triggerOpen}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:text-lavender"
            >
              Case Study
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right: Single Framed Mobile Screenshot + Pixel-Grid Reveal Overlay */}
        <div className="relative order-1 flex justify-center lg:order-2 lg:col-span-6">
          <MobileDeviceFrame asset={project.heroImage} />

          {/* Pixel-based transition overlay on click */}
          {animating && (
            <div
              className="pointer-events-none absolute inset-0 z-20 grid grid-cols-6 grid-rows-4 gap-0.5 bg-void/40 p-1"
              aria-hidden="true"
            >
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.14, delay: (i % 8) * 0.018 }}
                  className="rounded-[1px] bg-lavender/35 backdrop-blur-[1px]"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * 03 — Featured: Cross-Hospital Federated CT Scan Denoising
 * Unique interaction: Noise-to-Clarity Sweep
 */
export function FeaturedImagingCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 260);

  return (
    <article className="group relative overflow-hidden rounded-sm border border-hairline bg-obsidian transition-colors duration-300 hover:border-[#3F3F46]">
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
            {project.index} / {project.category}
          </span>
          <span className="rounded-sm border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {project.statusBadge}
          </span>
        </div>

        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
              <Link
                to={`/work/${project.slug}`}
                onClick={triggerOpen}
                className="transition-colors hover:text-silver"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-5 lg:justify-end">
            <Link
              to={`/work/${project.slug}`}
              onClick={triggerOpen}
              className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-lavender/60 hover:text-lavender"
            >
              Noise-to-Clarity Case Study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Wide visual + separate dataset metric columns */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-sm border border-hairline lg:col-span-7">
            <MediaFrame asset={project.heroImage} />

            {/* Noise-to-clarity horizontal sweep animation on click */}
            {animating && (
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-lavender/30 to-transparent"
                aria-hidden="true"
              />
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Explicitly separated datasets */}
            <div className="rounded-sm border border-hairline bg-surface/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  CT Low Dose Reconstruction
                </span>
                <span className="font-mono text-[10px] text-lavender">FedAvg · IID</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-xl font-medium text-ink">35.22 dB</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">PSNR</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium text-ink">0.9742</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">SSIM</p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-hairline bg-surface/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                  LoDoPaB-CT Benchmark
                </span>
                <span className="font-mono text-[10px] text-lavender">FedProx · non-IID</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-xl font-medium text-ink">21.156 dB</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">PSNR</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium text-ink">0.6096</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">SSIM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.caseStudy.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-silver/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * 04 — Additional Work: Research Grant Management System
 * Layout: Horizontal Multi-Agent Workflow Strip
 * Unique interaction: Sequential Workflow Node Activation
 */
export function WorkletFlowCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 280);
  const stages = ['Coordinator', 'Discovery', 'Literature', 'Drafting', 'Budget & Compliance', 'HITL Gate'];

  return (
    <article className="group rounded-sm border border-hairline bg-obsidian p-6 transition-colors duration-200 hover:border-[#3F3F46] sm:p-7">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
              {project.index} / {project.category}
            </span>
            <span className="rounded-sm border border-hairline bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              {project.statusBadge}
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            <Link to={`/work/${project.slug}`} onClick={triggerOpen} className="hover:text-silver">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        </div>

        <Link
          to={`/work/${project.slug}`}
          onClick={triggerOpen}
          className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-colors hover:text-lavender"
        >
          Inspect Worklet
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Sequential animated workflow nodes */}
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((stage, idx) => (
          <motion.div
            key={stage}
            animate={
              animating
                ? {
                    borderColor: '#B2AED8',
                    backgroundColor: 'rgba(178, 174, 216, 0.14)',
                  }
                : undefined
            }
            transition={{ duration: 0.14, delay: animating ? idx * 0.035 : 0 }}
            className="flex items-center gap-2 rounded-sm border border-hairline bg-surface/70 px-3 py-2"
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                animating ? 'bg-lavender' : 'bg-dim group-hover:bg-lavender/70'
              }`}
            />
            <span className="truncate font-mono text-[11px] text-silver">{stage}</span>
          </motion.div>
        ))}
      </div>
    </article>
  );
}

/**
 * 05 — Additional Work: Supply Chain Management System
 * Layout: Asymmetric Ledger Block Card
 * Unique interaction: Connected Blockchain Blocks Assemble
 */
export function LedgerBlocksCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 250);
  const blocks = ['0x01 · Origin', '0x02 · Smart Contract', '0x03 · Transit', '0x04 · Traceable'];

  return (
    <article className="group flex flex-col justify-between rounded-sm border border-hairline bg-obsidian p-6 transition-colors duration-200 hover:border-[#3F3F46] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
            {project.index} / {project.category}
          </span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          <Link to={`/work/${project.slug}`} onClick={triggerOpen} className="hover:text-silver">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>
      </div>

      {/* Connected blockchain block chain */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {blocks.map((blk, i) => (
            <motion.div
              key={blk}
              animate={
                animating
                  ? { x: 0, borderColor: '#B2AED8', opacity: 1 }
                  : { x: i % 2 === 0 ? 0 : 2 }
              }
              transition={{ duration: 0.18, delay: animating ? i * 0.04 : 0 }}
              className="flex items-center gap-1.5"
            >
              <span className="rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px] text-silver">
                {blk}
              </span>
              {i < blocks.length - 1 && (
                <span className="h-px w-3 bg-hairline transition-colors group-hover:bg-lavender/60" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
          <span className="font-mono text-[11px] text-dim">
            {project.caseStudy.technologies.slice(0, 4).join(' · ')}
          </span>
          <Link
            to={`/work/${project.slug}`}
            onClick={triggerOpen}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:text-lavender"
          >
            Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * 06 — Additional Work: Campus Lost & Found System
 * Layout: Search-Index Alignment Row
 * Unique interaction: Search Alignment Reveal
 */
export function SearchIndexCard({ project }: ProjectCardProps) {
  const { animating, triggerOpen } = useProjectNavigation(project.slug, 240);

  return (
    <article className="group flex flex-col justify-between rounded-sm border border-hairline bg-obsidian p-6 transition-colors duration-200 hover:border-[#3F3F46] sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-lavender">
            {project.index} / {project.category}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Backend Role
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          <Link to={`/work/${project.slug}`} onClick={triggerOpen} className="hover:text-silver">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>
      </div>

      {/* Staggered search-alignment rails */}
      <div className="mt-6 space-y-2">
        <motion.div
          animate={{
            x: animating ? 0 : 6,
            borderColor: animating ? '#B2AED8' : '#292929',
          }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 rounded-sm border border-hairline bg-void px-3 py-2 font-mono text-[11px] text-muted"
        >
          <Search className="h-3.5 w-3.5 text-lavender" />
          <span className="truncate">GET /api/items?query=campus&amp;auth=jwt</span>
        </motion.div>
        <div className="grid grid-cols-2 gap-2">
          <motion.div
            animate={{
              x: animating ? 0 : -6,
              borderColor: animating ? '#B2AED8' : '#292929',
            }}
            transition={{ duration: 0.2, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px] text-silver"
          >
            Auth · Listings
          </motion.div>
          <motion.div
            animate={{
              x: animating ? 0 : 6,
              borderColor: animating ? '#B2AED8' : '#292929',
            }}
            transition={{ duration: 0.2, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-sm border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px] text-silver"
          >
            Image Uploads · Search
          </motion.div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-hairline pt-4">
          <span className="font-mono text-[11px] text-dim">
            {project.caseStudy.technologies.slice(0, 4).join(' · ')}
          </span>
          <Link
            to={`/work/${project.slug}`}
            onClick={triggerOpen}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:text-lavender"
          >
            Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * 07 — Compact Hardware Prototype Strip: Automatic Irrigation System
 * Intentionally smaller prominence + Water-ripple reveal for video demonstration
 */
export function CompactIrrigationStrip({ project }: ProjectCardProps) {
  const [demoOpen, setDemoOpen] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  const handleToggleDemo = () => {
    setRippleKey((k) => k + 1);
    setDemoOpen((prev) => !prev);
  };

  return (
    <article className="rounded-sm border border-hairline bg-obsidian/70 px-5 py-4 transition-colors hover:border-[#3F3F46]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {project.index} / {project.category}
            </span>
            <span className="font-mono text-[10px] text-dim">
              · ATmega32 · &lt;40% Moisture Threshold Prototype
            </span>
          </div>
          <h3 className="mt-1 font-display text-base font-medium text-ink sm:text-lg">
            <Link to={`/work/${project.slug}`} className="transition-colors hover:text-lavender">
              {project.title}
            </Link>
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleToggleDemo}
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-sm border border-hairline bg-surface px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-silver transition-colors hover:border-lavender/60 hover:text-ink"
          >
            {rippleKey > 0 && (
              <motion.span
                key={rippleKey}
                initial={{ scale: 0.2, opacity: 0.65 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 m-auto h-8 w-8 rounded-full border border-lavender"
                aria-hidden="true"
              />
            )}
            {demoOpen ? (
              <>
                <X className="h-3.5 w-3.5 text-lavender" />
                Hide Demo
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-lavender" />
                Watch Demo
              </>
            )}
          </button>

          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
          >
            Specs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Compact inline responsive video demonstration */}
      <AnimatePresence>
        {demoOpen && project.videoDemo && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-4 border-t border-hairline pt-4 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <AccessibleVideoPlayer video={project.videoDemo} compact />
              </div>
              <div className="space-y-2 md:col-span-6">
                <p className="text-xs leading-relaxed text-muted">{project.summary}</p>
                <p className="font-mono text-[11px] text-dim">
                  Components: {project.caseStudy.technologies.slice(0, 5).join(' · ')}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
