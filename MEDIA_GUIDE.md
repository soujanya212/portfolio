# MEDIA_GUIDE.md — Adding Your Project Media (1 Image Per Project)

Each project uses **one primary image (`hero.png`)** inside its folder under `public/media/`. When a file is not added yet, the portfolio renders a clean dark placeholder. As soon as you place the file at the matching path, it renders automatically.

---

## Project Media Paths

| Project | Folder | File | Notes |
| --- | --- | --- | --- |
| `01` Cybersecurity IR Assistant | `public/media/01-cybersecurity-ir-assistant/` | `hero.png` | `16:10` landscape (`cover`) |
| `02` Smart Image Studio | `public/media/02-smart-image-studio/` | `hero.png` | `9:19` portrait Android screenshot (`contain`) |
| `03` Federated CT Scan Denoising | `public/media/03-federated-ct-denoising/` | `hero.png` | `16:9` landscape comparison/diagram (`contain`) |
| `04` Research Grant Management | `public/media/04-research-grant-management/` | `hero.png` | `16:10` landscape (`cover`) |
| `05` Supply Chain Management | `public/media/05-supply-chain-management/` | `hero.png` | `16:10` landscape (`cover`) |
| `06` Campus Lost & Found System | `public/media/06-campus-lost-and-found/` | `hero.png` | `16:10` landscape (`cover`) |
| `07` Automatic Irrigation System | `public/media/07-automatic-irrigation-system/` | `hero.png` + `demo.mp4` | `16:9` prototype photo + compact MP4 video |

---

## Using Different Filenames or Adding External Links

- If your image uses `.jpg` or `.webp`, update that project's `heroImage.src` in `src/data/portfolio.ts`.
- To add your Google Sites link (`Explore Full Project`), paste the URL into `links.googleSitesUrl` for that project in `src/data/portfolio.ts`.
