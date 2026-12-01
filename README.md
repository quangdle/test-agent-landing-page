# slower-web

Slower company website: a static multi-page site built with [Vite](https://vite.dev) and deployed on Vercel.

| Route             | Page           | Source                                                                                                                     |
| ----------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `/`               | Career (index) | [index.html](index.html) → vendored bundle in [public/vendor/career/](public/vendor/career/)                               |
| `/about-us`       | About us       | [about-us/index.html](about-us/index.html) + Tailwind ([tailwind.config.js](tailwind.config.js))                           |
| `/life-at-slower` | Life at Slower | [life-at-slower/index.html](life-at-slower/index.html), photos in [public/images/life/](public/images/life/)               |
| `/job-portal`     | Job portal     | [job-portal/index.html](job-portal/index.html) → vendored bundle in [public/vendor/job-portal/](public/vendor/job-portal/) |

The UI is the product team's draft, taken over unchanged. The original drafts are kept in [design-drafts/](design-drafts/) as the visual reference.

## Run locally

Requires Node.js 20.11+.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs static site to dist/
npm run preview   # serves dist/ at http://localhost:4173
```

## Deploy to Vercel

Import the repo in Vercel; [vercel.json](vercel.json) sets everything (Vite preset, `npm run build`, `dist/`). No environment variables are needed.

- `cleanUrls` serves `/about-us` from `about-us/index.html`. The `clean-urls` plugin in [vite.config.js](vite.config.js) mirrors this in dev and preview.
- `/jobs` permanently redirects to `/job-portal`.

## How each page is built

**About us** was a single HTML file using the Tailwind Play CDN. The CDN script was replaced by build-time Tailwind v3 using the exact same theme config. The page's own `<style>` block and inline scripts are unchanged. Tailwind scans only this page, so its styles can't leak into others.

**Life at Slower** is the draft HTML with its 7 base64-embedded photos moved out to `public/images/life/` (page size went from 771 KB to 22 KB). Nothing else changed.

**Career** and **Job portal** were generated in Bolt as React apps, and we only received the compiled output, not the source. They are therefore **vendored pages**: the built JS/CSS is served as-is from `public/vendor/`, mounted into `<div id="root">` by a minimal HTML shell. Changes made to the build output:

- The "Made in Bolt" badge script and Bolt favicon/OG tags were dropped.
- In `public/vendor/career/index.js`, the "Join Us" and "Our Positions" buttons and the FAQ "Explore current job openings" link were repointed from `https://jobs.slower.vn` / `/jobs` to `/job-portal`.
- In the same file, the header nav was restructured to **Career ▾ · About Us · Life at Slower**, right-aligned next to "Join Us":
  - "Career" is a dropdown holding the draft's 7 in-page links (Our Positions … FAQ) plus "Jobs" → `/job-portal`. It opens on hover and keyboard focus.
  - "About Us" → `/about-us`, "Life at Slower" → `/life-at-slower`.
  - The dropdown styles (`.slower-nav-*`) and the right-alignment rule live in a `<style>` block in [index.html](index.html), because the bundle's prebuilt CSS only contains the classes Bolt used.
  - The nav is desktop-only (`lg:flex`, ≥1024px) in the draft; there is no mobile menu.
- The header "Slower." logo links to `/` (home) on every page: Career (`href:"#"` → `"/"`), Job portal (logo `span` → `a`, same classes), About us (`#about` → `/`), Life at Slower (logo text wrapped in a link that inherits color and size).

> Don't hand-edit the vendored bundles beyond small string patches like the above. To change Career or Job portal content (job listings, FAQ, copy), get the Bolt project source (Bolt → export / GitHub sync), add it as React pages, and delete `public/vendor/`.

## Known gaps before go-live

These are content decisions; the drafts don't provide them and no new UI or content was added:

1. **Forms are demo-only.** The job application (CV upload), candidate feedback survey and About "project inquiry" form show a success state but send nothing. They need a backend (email service, ATS or form endpoint) before launch.
2. **No cross-page navigation.** Each page has only in-page anchors; Career links to Job portal, nothing else links between pages.
3. **No favicon / social preview image.** Browsers will log a 404 for `/favicon.ico`.
4. **Placeholder assets.** Career and About load stock photos from Unsplash (including faces on employee testimonials), and Career's footer links to generic `linkedin.com` / `facebook.com`.

## Verifying UI parity

The drafts in `design-drafts/` still run as-is (serve that folder with any static server). Comparing full-page screenshots of each draft against the built site at 1440px and 390px gave ≤0.05% pixel difference; the only difference was the removed Bolt badge.
