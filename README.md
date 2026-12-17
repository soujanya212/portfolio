# Soujanya Tikare — Personal Engineering Portfolio

A dark-mode-only editorial engineering portfolio for **Soujanya Tikare** (B.E. Computer Science & Artificial Intelligence, KLE Technological University, 2023–2027), built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **React Router**.

## Highlights

- **Bespoke Dark Editorial System:** Monochromatic `#080808` / `#111111` / `#151515` surface hierarchy, hairline `#292929` structural borders, restrained cool silver & muted lavender accents, and subtle SVG grain texture.
- **Original Personal Branding:** Custom geometric **ST** monogram across navigation, favicon, entry reveal, and footer, paired with a lightweight interactive 2D Canvas neural-lattice visual (`NeuralLatticeCanvas`) instead of personal photographs.
- **Project-Specific Interactions & Differentiated Layouts:**
  - `01` **AG-RAG Cybersecurity Assistant:** Knowledge-graph node convergence transition & team benchmark metrics.
  - `02` **Smart Image Studio:** Pixel-grid transition, framed portrait mobile screenshots, and interactive draggable Before/After comparison slider.
  - `03` **Federated CT Scan Denoising:** Noise-to-clarity sweep, dataset-separated FedAvg vs. FedProx metrics, and interactive Before/After CT comparison slider.
  - `04` **Research Grant Management System:** Sequential multi-agent workflow activation strip.
  - `05` **Supply Chain Management System:** Connected blockchain block assembly transition.
  - `06` **Campus Lost & Found System:** Search-alignment reveal with verified Backend Layer role details.
  - `07` **Automatic Irrigation System:** Minimally prominent compact prototype strip with water-ripple reveal and accessible custom video player.
- **Centralized Typed Content:** All copy, metrics, skills, certifications, links, and media paths live in `src/data/portfolio.ts`.
- **Drop-In Media Architecture:** Supports landscape, portrait, mobile frames, diagrams, before/after pairs, galleries with fullscreen lightbox, and accessible video playback (see `MEDIA_GUIDE.md`).
- **Document-Style Resume Sheet:** Unfolding dark-mode CV drawer omitting private phone numbers while supporting clean print-to-PDF export.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
├── public/
│   ├── favicon.svg              # ST monogram SVG favicon
│   └── media/                   # Per-project drop-in media directories (01..07)
├── src/
│   ├── components/
│   │   ├── brand/               # STMonogram, EntryLoader, NeuralLatticeCanvas
│   │   ├── layout/              # Navbar, Footer
│   │   ├── media/               # MediaFrame, MobileDeviceFrame, BeforeAfterSlider, GalleryLightbox, AccessibleVideoPlayer
│   │   ├── projects/            # 7 differentiated project cards & transitions
│   │   ├── resume/              # ResumeDrawer
│   │   └── ui/                  # TextReveal
│   ├── data/portfolio.ts        # Centralized strongly typed content configuration
│   ├── pages/                   # HomePage, ProjectDetailPage
│   └── types/portfolio.ts       # TypeScript domain definitions
├── DESIGN_SPEC.md               # Aesthetic & motion system specification
├── MEDIA_GUIDE.md               # Drop-in media & Google Sites link guide
├── QA_REPORT.md                 # Browser & build verification report
└── vercel.json                  # SPA routing rewrites for Vercel deployment
```

## Deployment (Vercel)

Configured for zero-config static SPA deployment on Vercel (`npm run build` outputs `dist/`, `vercel.json` rewrites client-side `/work/:slug` routes to `/index.html`).
