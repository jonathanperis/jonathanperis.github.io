# Project Structure

[← Documentation index](index.md)

```text
jonathanperis.github.io/
├── src/
│   ├── pages/
│   │   ├── index.astro              # Home page: fetches repos, composes sign, status strip, sections, footer, terminal
│   │   ├── resume.astro             # Print-optimized A4 resume route with harmonized screen framing
│   │   ├── 404.astro                # noindex SP Metrô "Station Not Found / End of Line" page (404.html)
│   │   └── llms.txt.ts              # Plain-text crawler summary derived from src/lib/data.ts
│   ├── components/
│   │   ├── sections/
│   │   │   ├── MetroMap.astro       # Build-time SVG career map, 3×2 legend + key before scroller, train, "You are here"
│   │   │   ├── StationIndex.astro   # Experience as stations, newest first, 4-line vertical strip + active-filter ribbon
│   │   │   ├── Connections.astro    # Emerald-framed pinned-repo departures board and "Later departures" ledger
│   │   │   ├── LineGuide.astro      # Trunk (2, 3, 4) and Branch (6, 7, 8) skill lines with interchanges & exploring segment
│   │   │   ├── ServiceNotes.astro   # Engineering principles as color-accented advisories
│   │   │   └── CustomerInfo.astro   # Availability, Resume/PDF bar, icon-backed Primary + 2×2 Elsewhere contact layout
│   │   ├── Analytics.astro          # GA4 conditional loader + delegated data-track-event clicks
│   │   ├── JsonLd.astro             # Schema.org Person structured data
│   │   ├── RouteBullet.astro        # Colored line roundel (≥13px floor)
│   │   ├── ScrollProgress.astro     # 3px scroll-driven progress bar (active-line coupled) with rAF fallback
│   │   ├── SectionHead.astro        # Black section sign with 6px line accent bar and roundel or symbol
│   │   ├── SiteFooter.astro         # Diagram note, keyboard-only <kbd> Konami hint, nav, copyright
│   │   ├── SiteSign.astro           # Station-sign header: fluid h1, line roundels (filter + All × reset), nav
│   │   ├── StatusStrip.astro        # Service status, availability, Contact → link, live local clock
│   │   └── Terminal.astro           # Keyboard-Konami <dialog> CCO console (quick chips, Tab autocomplete)
│   ├── layouts/
│   │   └── RootLayout.astro         # HTML shell, skip link, metadata, self-hosted fonts, JSON-LD, analytics
│   ├── lib/
│   │   ├── data.ts                  # Shared profile, address, availability, experience, skills, socials
│   │   ├── metro.ts                 # Metro lines, stations, map coordinates, interchange helpers
│   │   ├── metro-geometry.ts        # Build-time SVG path math (offsets, per-corner rounded corners, capsules, ticks)
│   │   ├── github.ts                # GitHub GraphQL + REST client with fallback repo data
│   │   ├── terminal-commands.ts     # Build-time terminal command table from data.ts + metro.ts
│   │   └── terminal.ts              # Client-side terminal command resolver
│   └── styles/
│       └── globals.css              # Tailwind import, design/focus tokens, skip link, bullets, terminal, line filter
├── public/
│   ├── CNAME                        # Custom domain (jonathanperis.dev)
│   ├── cv_jonathan_peris.pdf        # Print of /resume/ (regenerated manually)
│   ├── manifest.json                # Web app metadata and icons
│   ├── robots.txt                   # Advertises generated sitemap-index.xml + project sitemaps
│   ├── sitemap.xml                  # Compatibility index pointing to generated sitemap-0.xml
│   ├── share-card.png               # 1200x630 lossless vector metro schematic OG / Twitter share card
│   ├── profile-image-sharing.jpeg   # 1024x1024 illustrated portrait for JSON-LD Person.image
│   ├── favicon.svg                  # SVG favicon (Overpass 800 "JP" <path> outlines on red Line 1 roundel)
│   ├── apple-touch-icon.png         # Lossless 180x180 iOS icon
│   ├── icon-192.png / icon-512.png  # Lossless manifest PNG icons (purpose: any)
│   ├── icon-maskable-192.png / icon-maskable-512.png # Lossless maskable PNG icons (90% safe zone)
│   └── .nojekyll                    # Disables Jekyll processing on GitHub Pages
├── wiki/                            # Repository documentation; not a deployed route
├── README.md / AGENTS.md             # Project entry point and agent guide
├── PRODUCT.md / DESIGN.md            # Implementation status and proposed enhancements
├── .agents/memory/                  # Concise architecture reference
├── .github/workflows/
│   ├── build-check.yml              # PR check: frozen install + audit + lint + build
│   ├── main-release.yml             # GitHub Pages build job + deploy job on push to main
│   └── codeql.yml                   # JavaScript/TypeScript and Actions analysis
├── renovate.json                    # Extends the shared dependency-update preset
├── astro.config.ts                  # Astro site URL, outDir, sitemap/Tailwind, Fonts API config
├── tsconfig.json                    # Astro strict TS config and @/* alias
├── .node-version                    # Node major for version managers and CI
├── package.json                     # Bun scripts, dependencies, packageManager, engines
└── bun.lock                         # Bun lockfile
```

## Key Files

| File | Role |
|---|---|
| `src/lib/data.ts` | Shared profile data — `YEARS_OF_EXPERIENCE`, `PROFILE` (with structured `address` and derived `location`), availability, engineering principles, `SKILLS`/`SKILL_GROUPS`, experiences and `CURRENT_ROLE`, education, and socials (label, display `handle`, link, icon). Some profile literals also live in presentation components and station captions. |
| `src/lib/metro.ts` | Map vocabulary: `LINES` 1–8, `MAP_LINES`, `GUIDE_LINES`, `STATIONS` with hand-placed coordinates, and helpers. Station roles are looked up in `EXPERIENCES` and fail the build if missing. |
| `src/lib/metro-geometry.ts` | Build-time path math for the SVG map: parallel offsets, rounded corners, interchange capsules, stop ticks. |
| `src/lib/github.ts` | Fetches up to six pinned repositories and the first 100 recent public non-fork repositories, filters owners/forks/metadata, resolves Pages URLs, and handles GraphQL/Pages fallbacks. |
| `src/components/sections/*.astro` | Home page sections — metro map, Station Index, Connections, Line Guide, Service Notes, and Customer Information — rendered to static HTML. |
| `src/components/Terminal.astro` + `src/lib/terminal*.ts` | Konami-code terminal: build-time command table, native `<dialog>`, and client-side command resolver. |
| `src/pages/resume.astro` | Print-optimized 2-page A4 resume page with harmonized screen toolbar/framing and scoped print CSS (`@page`, `9pt`). The "Print / Save as PDF" button triggers the browser print dialog. |
| `src/pages/404.astro` | Zero-JS `noindex` SP Metrô "Station Not Found / End of Line" recovery page (`404.html`) with build-time SVG spur diagram and Available Transfers. |
| `src/layouts/RootLayout.astro` | Shared page shell with signage skip link (`#main-content`), theme color, canonical links, Open Graph (`/share-card.png`) / Twitter tags, self-hosted fonts, JSON-LD (`Person.image` via `/profile-image-sharing.jpeg`), manifest, outlined SVG + PNG icons, and analytics. |
| `src/styles/globals.css` | Tailwind v4 import plus paper/ink/sign/highlight tokens and line colors 1–8, `:root` rule/rhythm/focus tokens (`--focus-ring` light/dark switching), skip link, route bullets + enamel rims, CSS separator dot (`.dsep`), active-line scroll progress, terminal dialog styles, responsive padding, reduced-motion rules, and the `:has()` line-filter & SiteSign feedback rules. Component-specific styles live in each `.astro` file. |

Generated `.astro/`, `out/`, and installed `node_modules/` are ignored. `out/` contains `/`, `/resume/`, `404.html`, and `llms.txt` (client scripts are inlined, so there are no separate JS files), built CSS, self-hosted font files, copied public files, and generated `sitemap-index.xml`/`sitemap-0.xml`; it is deployed by Actions rather than committed.
