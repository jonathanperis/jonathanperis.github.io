# Resume Page

[← Documentation index](index.md)

## Overview

The `/resume/` route renders a **print-optimized resume** from shared portfolio data. The page can be printed or saved to PDF from the browser, and the downloadable `/cv_jonathan_peris.pdf` is a checked-in print of this route.

## How It Works

- `src/pages/resume.astro` imports `PROFILE`, `SKILLS`, `EXPLORING_LANGUAGES`, `RESUME_HIGHLIGHTS`, `FEATURED_PROJECTS`, `LANGUAGES_SPOKEN`, `EDUCATION`, `EXPERIENCES`, and `YEARS_OF_EXPERIENCE` from `src/lib/data.ts`.
- The page is wrapped in `RootLayout` with resume-specific title, description, and canonical path (`/resume/`). Canonical, Open Graph, and English alternate URLs all identify this route.
- It renders header, summary + 3-column executive highlights strip, technical skills, primary experience entries (`2018 — Present`) + compact Earlier Engineering & IT Experience (`Aug 2011 — Sep 2018`), Selected Open Source & Systems Projects, and Education & Languages inside `<main id="main-content" class="sheet">` (wired to `RootLayout`'s skip link), followed by a screen-only `.sheet-foot` note. Email, website, LinkedIn, and GitHub in the header contact row are real links (`mailto:`/`https://`); location is plain text.
- The sticky screen-only `.toolbar` matches the site's dark signage (`--color-sign`, 2px white top rule via `::before`, `#ffd94d` focus ring): `← Back to portfolio`, a Line 1 `RouteBullet` + `A4 · 2-page timetable` mono badge (hidden ≤760px), a direct outlined **Download PDF** link (`/cv_jonathan_peris.pdf`, `cta_click` / `resume_download_pdf`), and a red **Print / Save as PDF** button (`data-print`, `cta_click` / `resume_print`) wired by an Astro-processed page script that calls `window.print()`.

## Sections

| Section | Data Source |
|---|---|
| Header | `PROFILE.name`; red title line; mono contact rows with `PROFILE.email`, `PROFILE.location`, `PROFILE.website`, `PROFILE.linkedin`, `PROFILE.github`; short red accent bar |
| Summary & Highlights | `PROFILE.summary` (with `${YEARS_OF_EXPERIENCE} years of experience` in bold) + 3-column `RESUME_HIGHLIGHTS` executive strip |
| Technical Skills | Label/value grid from `SKILLS` and `EXPLORING_LANGUAGES` (C11, Rust, Go, Python), plus Azure, SQL Server, and AI-assisted tooling details |
| Experience | Primary roles (`EXPERIENCES.slice(0, 6)`) with red-dot bullets and mono `Stack` line, followed by a compact `Earlier Engineering & IT Experience (Aug 2011 — Sep 2018)` timeline (`EXPERIENCES.slice(6, 10)`) |
| Selected Projects | `FEATURED_PROJECTS[]`: Solar System Simulator, Itaverso, csharpc, cpnucleo, and super-mango-editor with live `jonathanperis.dev` links |
| Education & Languages | `EDUCATION` alongside `LANGUAGES_SPOKEN` (Portuguese native, English C1) |

## Print Styling

Print rules live in [`src/pages/resume.astro`](../src/pages/resume.astro), alongside the resume markup. The page has dual styles:

- **Screen:** an A4-width (`210mm`) white sheet on the site's paper background under the harmonized black (`--color-sign`) toolbar. `@media screen` frames `.sheet` with `1px solid #cbc8be`, a `3px solid var(--color-line-1)` top bar, and a subtle dual drop/offset shadow, followed by the centered mono `.sheet-foot` (`Formatted for exact 2-page A4 print · Synced from portfolio data`). Section heads are small red caps followed by a hairline rule. The mobile layout (`@media screen and (max-width: 760px)`) hides `.toolbar-meta`, removes side borders/shadow on `.sheet` (keeping the 3px red top bar), stacks the highlights/skills/education grids, and moves dates under titles; it is screen-only because an A4 print area is also narrower than 760px.
- **Print:** `@page { size: A4; margin: 10.5mm 14.5mm 12mm 14.5mm }` with running 7.1pt mono `@bottom-left` (`"Jonathan Peris  ·  jonathanperis.dev"`) and `@bottom-right` (`counter(page) " / " counter(pages)`). Inside `@media print`, `.toolbar` and `.sheet-foot` are hidden, `.sheet` clears margins/padding/border/`box-shadow` and sets `Helvetica Neue, Helvetica, Arial, sans-serif` at `9pt` (`line-height: 1.38`) in full color (`print-color-adjust: exact`) with Line 1 red accents kept so the current data fits cleanly on two pages. Entry headers, locations, and section heads avoid page breaks after them; entries, highlights, projects, education, and bullets avoid breaking inside.

## Navigation

- The SiteSign navigation (`Resume`), the Customer Information bottom action bar (`View Resume →`), the SiteFooter (`Resume`), and `/404/` Available Transfers (`Timetable / Resume`) link to `/resume/`, the HTML resume.
- The resume page has a `← Back to portfolio` link to `/`.

## Downloadable PDF

[`public/cv_jonathan_peris.pdf`](../public/cv_jonathan_peris.pdf), served at `/cv_jonathan_peris.pdf`, is a checked-in A4 print of `/resume/`. Since 2026-10-07 it replaces the older, separately written Google Docs CV (still in git history). Customer Information links to it via the `Download PDF ↓` button (`cta_click` / `info_pdf`), the `/resume/` toolbar links to it via `Download PDF` (`cta_click` / `resume_download_pdf`), and `/404/` Available Transfers includes a direct `Download PDF CV` link.

The build does not regenerate it. After changing `data.ts` resume content or `resume.astro`, rebuild, serve `out/`, and print the route with headless Chrome (real Node first on `PATH`, as for any build):

```sh
bun run build
(cd out && python3 -m http.server 4599) &
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --virtual-time-budget=6000 --print-to-pdf=public/cv_jonathan_peris.pdf http://localhost:4599/resume/
```

Run these from the repository root (adjust the Chrome path on other systems) and stop the server afterwards. Check that the PDF still fits on two pages.

When updating approved profile facts, also inspect presentation literals in `src/components/` (notably `SiteSign.astro`, the `MetroMap.astro` lede, and `CustomerInfo.astro`), station captions in `src/lib/metro.ts`, `src/lib/terminal-commands.ts`, and `resume.astro`. Metadata descriptions and JSON-LD derive years, employer, and address from `data.ts`, but shared data does not cover every sign, caption, or terminal string. Adding, removing, or renaming a role in `EXPERIENCES` requires a matching `STATIONS` update in `metro.ts`: a new role appears on the map and in the Station Index only once a station references it, and a station whose role is missing fails the build.
