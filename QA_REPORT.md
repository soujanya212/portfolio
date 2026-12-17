# QA_REPORT.md — Portfolio Verification & Build Audit

**Target Application:** Soujanya Tikare Personal Portfolio (`http://localhost:5173/`)  
**Verification Scope:** TypeScript compilation, Vite production build, factual resume/paper alignment, desktop (`1440×900`) & mobile (`390×844`) browser inspection.

---

## 1. Type Check & Production Build (Post-Final Edit)

| Check | Command | Result | Details |
| --- | --- | --- | --- |
| TypeScript Check | `npm run lint` (`tsc --noEmit`) | **PASS** (exit 0) | Zero type errors across all strict TS files |
| Production Bundle | `npm run build` (`tsc -b && vite build`) | **PASS** (exit 0) | `dist/index.html` (1.64 kB), CSS (31.00 kB / 6.20 kB gzip), JS (413.77 kB / 124.13 kB gzip), built in 19.47s |

---

## 2. Browser Verification Summary (Observed Prior to User Takeover)

Browser verification ran against the live Vite dev server (`http://localhost:5173/`) via the browser subagent until user takeover occurred during the mobile project-detail check.

### Verified Passing Flows
1. **Desktop Hero & Generative Visual (`1440×900`):**
   - HTTP 200 load; ST monogram entry loader cleared cleanly; headline `"Turning curiosity into intelligent solutions."`, `"Explore My Work"`, `"View Resume"`, GitHub (`https://github.com/soujanya212`), LinkedIn (`https://www.linkedin.com/in/soujanya-t-7633692aa`), and the `NeuralLatticeCanvas` (`463.7×458.4px`) rendered cleanly.
2. **Homepage Sections & Differentiated Project Hierarchy:**
   - Verified `01 / About Me`, `02 / Featured Work` (Projects 01–03), `03 / Additional Selected Work` (Projects 04–07), `04 / Technical Capabilities`, `05 / Credentials`, and `06 / Contact` + Footer.
3. **Skills Origin Filter:**
   - Verified `"All (26)"`, `"Resume-Listed"`, and `"Team Project Stack"` filter buttons toggle active vs. dimmed (`opacity-35`) skill styling cleanly.
4. **Resume Drawer & Privacy Check:**
   - Clicking `"View Resume"` opened the dark-mode unfolding CV sheet (`"Curriculum Vitae · Redacted Contact Mode"`) and verified **no phone number** is displayed publicly. Closed cleanly.
5. **Project 07 Compact Irrigation Video Toggle:**
   - Clicking `"Watch Demo"` unfolded the compact video demonstration module with accessible Play, Seek slider, Mute, and Fullscreen controls plus the drop-in video path hint.
6. **All 7 Project Detail Routes (`/work/:slug`):**
   - Navigated and verified all 7 routes:
     - `/work/cybersecurity-incident-response`
     - `/work/smart-image-studio`
     - `/work/federated-ct-denoising`
     - `/work/research-grant-management`
     - `/work/supply-chain-management`
     - `/work/campus-lost-and-found`
     - `/work/automatic-irrigation-system`
   - Confirmed designed dark media placeholders render without broken image icons or layout shifts.
   - Tested fullscreen `GalleryLightbox` open/close on architecture diagram.
   - Tested interactive `BeforeAfterSlider`: mouse drag updated split (`50% → 78%` on Smart Image Studio; `50% → 25%` on Federated CT Denoising) and keyboard `ArrowRight` updated split (`25% → 29%`).
   - Verified three `MobileDeviceFrame` containers (`236.8×499.9px`) on Smart Image Studio.
   - Verified `Previous Project`, `Next Project`, and `"Back to Selected Work"` navigation.
7. **Mobile Homepage (`390×844`):**
   - Verified zero horizontal overflow (`body`, `header`, `main`, and `footer` all measured `384.8px` wide inside the `390px` viewport) and clean vertical stacking.

---

## 3. Issues Found During Browser QA & Fixes Applied

1. **Framer Motion `<motion.line>` Console Warning (`ProjectShowcase.tsx`):**
   - *Observed:* Browser console logged `<line> attribute x1: Expected length, "undefined"` and `y1: Expected length, "undefined"` on initial mount of `FeaturedCyberCard`.
   - *Fix Applied:* Added explicit `initial={{ x1: n.x, y1: n.y }}` on the `<motion.line>` elements in `src/components/projects/ProjectShowcase.tsx`.
2. **Compact Video Control Bar Wrapping (`AccessibleVideoPlayer.tsx`):**
   - *Observed:* In the compact inline demonstration view (`step_18` screenshot), the Fullscreen button wrapped onto a second line inside the control bar.
   - *Fix Applied:* Updated the control bar in `src/components/media/AccessibleVideoPlayer.tsx` to `flex-nowrap` with `min-w-0 flex-1` on the seek slider and `shrink-0` on action buttons so all controls align on a single row.

---

## 4. Note on Remaining Manual Check

- Because browser control was taken over by the user on the mobile project-detail step (`390×844` on `/work/smart-image-studio`) and two code fixes were applied afterward, re-checking the live browser console on `/` and inspecting `/work/smart-image-studio` on mobile is recommended when convenient. The dev server remains running at `http://localhost:5173/` for direct inspection.
