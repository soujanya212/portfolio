# DESIGN_SPEC.md — Portfolio Design System & Architecture Specification

**Subject:** Soujanya Tikare — Computer Science & Artificial Intelligence Engineering Portfolio  
**Target Standard:** Awwwards / Framer Showcase / CSS Design Awards editorial engineering standard  
**Theme Mode:** Dark-Mode Only (`#080808` primary canvas)

---

## 1. Visual Research & Aesthetic Synthesis

### Primary Direction: Framer *Xabed* Inspiration
- **Structural clarity:** Monolithic dark surfaces layered with hairline `1px` structural borders (`#292929`), generous negative space, and stark typographic contrast between oversized grotesk display titles and quiet tabular/monospace metadata.
- **Editorial rhythm:** Asymmetric two-column splits (left sticky/indexed label column, right content narrative), numbered section indices (`01 / ABOUT`, `02 / FEATURED WORK`), and unhurried vertical pacing.

### Secondary Refinements
- **Brittany Chiang:** Disciplined engineering scannability, sticky contextual anchors, restrained single-line technology tags without noisy pill clutter, and clear distinction between primary work and supporting projects.
- **Rauno Freiberg:** Tactile, OS-grade micro-interactions — crisp spring physics, subtle keyboard hints, interactive visualizers that reward inspection, and precision surface elevation without heavy shadows or glassmorphism.
- **Dennis Snellenberg:** Masked line-by-line editorial typography reveals on initial entry, directional cursor/arrow micro-shifts on links, and intentional route transitions between index and project case studies.

### Anti-Patterns Explicitly Excluded
- No light mode toggle; dark surfaces persist across all routes, loading states, lightboxes, and resume drawers.
- No neon cyber/AI gradients, glowing orbs, or glassmorphism cards.
- No skill percentage bars, fabricated metrics, or fake contact forms.
- No uniform 7-card grid; Featured Work (01–03), Additional Selected Work (04–06), and the Embedded Prototype (07) each have distinct visual weight and layout geometry.
- No personal photograph anywhere; replaced by a custom geometric **ST** monogram and a lightweight generative **Harmonic Neural Lattice** Canvas/SVG visual.

---

## 2. Color System & Surface Hierarchy

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-primary` | `#080808` | Main viewport canvas, footer, page transition curtain |
| `--bg-secondary` | `#111111` | Section bands, resume document drawer, lightbox stage |
| `--bg-surface` | `#151515` | Elevated showcase containers, interactive labs, media frames |
| `--bg-surface-hover` | `#1B1B1B` | Interactive surface hover/focus states |
| `--text-primary` | `#F5F5F5` | Headlines, primary titles, key metrics |
| `--text-secondary` | `#A1A1AA` | Body copy, descriptions, supporting metadata |
| `--text-muted` | `#71717A` | Index numerals, timestamps, captions |
| `--border-subtle` | `#292929` | Hairline dividers, architectural rules, structural containers |
| `--border-active` | `#3F3F46` | Focused inputs, active interactive borders |
| `--accent-silver` | `#E4E4E7` | Primary crisp highlights, active underline indicators |
| `--accent-lavender` | `#B2AED8` | Restrained muted lavender for active nodes, subtle telemetry indicators, focus rings |

A subtle SVG `feTurbulence` grain overlay at `2.5%` opacity (`pointer-events: none`) adds tactile print-like depth across `#080808` surfaces.

---

## 3. Typography System

- **Display / Editorial Headings:** `Syne` or `Space Grotesk` (tight tracking `-0.03em`, line-height `1.02`–`1.15`, weights 500–700) for monumental hero and project titles.
- **UI & Long-form Body:** `Inter` / `Plus Jakarta Sans` (clean neo-grotesk legibility, `16px–18px` base, `1.65` line-height, max measure `65ch`).
- **Technical Metadata / Indices / Metrics:** `JetBrains Mono` (`11px–13px`, uppercase tracked labels `0.12em`, tabular numerals for experimental results like `0.812`, `35.22 dB`, `8.29`).

---

## 4. Personal Branding & Generative Visual

- **ST Monogram:** Custom architectural SVG mark combining an angular geometric `S` and cantilevered `T` inside a `1px` precision bounding frame (`viewBox="0 0 40 40"`). Deployed in:
  1. Top navigation bar (interactive reset/home trigger)
  2. Browser favicon (`public/favicon.svg`)
  3. Initial non-blocking brand reveal (`STLoader`)
  4. Footer colophon
- **Abstract Hero Visual:** `NeuralLatticeCanvas` — a lightweight 2D `<canvas>` rendering subtle mathematical harmonic trajectories and interconnected graph nodes in `#292929` / `#B2AED8` (low alpha), responding smoothly to pointer proximity and completely static when `prefers-reduced-motion: reduce` is active.

---

## 5. Project Hierarchy & Bespoke Interactions

### Featured Work (Large Editorial Layouts)
1. **01 — Cybersecurity Incident Response Knowledge Assistant (AG-RAG)**  
   *Layout:* Full-width split editorial showcase with interactive dual-index telemetry preview.  
   *Unique Click Interaction:* **Knowledge Graph Node Convergence** — clicking triggers graph nodes (`FAISS`, `Neo4j`, `Router`, `Critic`) to converge along active edges before transitioning to `/work/cybersecurity-incident-response`.
2. **02 — Smart Image Studio**  
   *Layout:* Editorial showcase paired with an aspect-ratio-preserved mobile device frame & live interactive filter/before-after preview.  
   *Unique Click Interaction:* **Pixel-Grid Matrix Reveal** — clicking sweeps a quantized pixel-tile transition into `/work/smart-image-studio`. Detail page features a draggable Before/After image slider and framed mobile screenshots.
3. **03 — Generalizable Denoising of CT Scans via Cross-Hospital Federated Representation Learning**  
   *Layout:* Wide horizontal medical-imaging research feature separating IID (CT Low Dose Reconstruction) and non-IID (LoDoPaB-CT) results cleanly.  
   *Unique Click Interaction:* **Noise-to-Clarity Sweep** — clicking resolves simulated low-dose speckle into sharp anatomical contours before navigating to `/work/federated-ct-denoising`. Detail page features a draggable Low-Dose vs. Denoised CT comparison slider.

### Additional Selected Work (Varied Compact Architectural Layouts)
4. **04 — Research Grant Management System** *(Academic Agentic AI Worklet)*  
   *Layout:* Horizontal multi-stage agent strip.  
   *Unique Click Interaction:* **Sequential Workflow Node Activation** — nodes (`Discovery → Literature → Drafting → Budget/Compliance → HITL Approval`) ignite in rapid sequence before opening `/work/research-grant-management`.
5. **05 — Supply Chain Management System**  
   *Layout:* Asymmetric ledger-style dual-column entry.  
   *Unique Click Interaction:* **Connected Blockchain Block Assembly** — linked hash blocks snap into alignment before entering `/work/supply-chain-management`.
6. **06 — Campus Lost & Found System**  
   *Layout:* Crisp index-style interactive row with backend architecture tag.  
   *Unique Click Interaction:* **Search Alignment Reveal** — query tokens and UI metadata rails slide into crisp alignment before opening `/work/campus-lost-and-found`.
7. **07 — Soil Moisture-Based Automatic Irrigation System** *(Minimal Compact Strip)*  
   *Layout:* Intentionally smaller single-row hardware prototype strip at the base of the archive, keeping visual hierarchy proportional.  
   *Unique Click Interaction:* **Water-Ripple Reveal** — concentric CSS/SVG ripple expands from the `Watch Demo` trigger into an accessible inline/modal responsive video player with play/pause, scrub, mute, and fullscreen controls.

---

## 6. Motion & Accessibility Contract

- **Easing:** Custom architectural cubic-bezier `[0.22, 1, 0.36, 1]` (snappy entry, silk deceleration).
- **Speed:** Micro-interactions `150ms–260ms`; card click transitions `260ms–380ms` so navigation never feels sluggish.
- **Non-blocking Navigation:** Clicking any link or project card triggers immediate visual feedback and navigates cleanly even if the user interacts mid-animation or prefers reduced motion.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` and Framer Motion `<MotionConfig reducedMotion="user">` disable non-essential parallax, canvas animation, and spring translations.
- **Keyboard & Touch:** Every custom interactive slider (Before/After), lightbox, resume drawer, video player, and project trigger supports keyboard arrows/Enter/Escape and 44px+ touch targets.

---

## 7. Data & Media Architecture

- **Single Source of Truth:** `src/data/portfolio.ts` exports strictly typed interfaces (`PortfolioConfig`, `ProjectEntry`, `SkillGroup`, `CertificationEntry`, `MediaAsset`) controlling every piece of copy, order, featured flag, metric, link, animation variant, and media path.
- **Drop-In Media System:** Each project maps to `public/media/<project-slug>/` supporting landscape, portrait, mobile screenshots, architecture diagrams, before/after pairs, galleries, video demos, and poster thumbnails. When files are absent or fail to load, `MediaFrame` seamlessly renders a bespoke dark architectural placeholder displaying the asset title, aspect ratio, and project context without layout shift (`aspect-[...]`).
