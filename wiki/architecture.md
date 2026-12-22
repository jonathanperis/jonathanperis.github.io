# Architecture

[← Documentation index](index.md)

## Overview

The site is an **Astro 7** static export deployed to **GitHub Pages**. Astro performs build-time data fetching in `src/pages/index.astro`, renders static HTML (including the inline SVG metro map) into `out/`, and ships only small client `<script>`s (status-strip clock, scroll-progress fallback, terminal, analytics click tracking) for browser interactivity. There is no UI framework runtime.

The source tree is built around three Astro pages (`/`, `/resume/`, and `/404/` → `404.html`) plus the `/llms.txt` static endpoint, all composed from Astro components. The `wiki/` directory is repository documentation, outside the published route tree.

## Component Architecture

```text
src/
├── pages/
│   ├── index.astro          # Build-time repo fetch; composes sign, status strip, sections, footer, terminal
│   ├── resume.astro         # Static A4 resume route with harmonized screen framing + print CSS
│   ├── 404.astro            # noindex SP Metrô "Station Not Found / End of Line" recovery page (404.html)
│   └── llms.txt.ts          # Plain-text crawler summary derived from src/lib/data.ts
├── layouts/
│   └── RootLayout.astro     # Shared document shell, skip link, metadata, self-hosted fonts, analytics, JSON-LD
├── components/
│   ├── sections/            # In page order
│   │   ├── MetroMap.astro     # Build-time SVG career map, 3×2 line-filter legend + key before scroller, train, "You are here"
│   │   ├── StationIndex.astro # EXPERIENCES as stations, newest first, 4-line vertical strip map + active-filter ribbon
│   │   ├── Connections.astro  # Emerald-framed pinned-repo departures board + "Later departures" <details>
│   │   ├── LineGuide.astro    # SKILLS by Trunk (2, 3, 4) and Branch (6, 7, 8) tiers, interchanges, exploring segment
│   │   ├── ServiceNotes.astro # ENGINEERING_PRINCIPLES as color-accented advisories
│   │   └── CustomerInfo.astro # Availability, Resume/PDF bar, icon-backed Primary + 2×2 Elsewhere channels
│   ├── SiteSign.astro       # Station-sign header: fluid h1, title, line roundels (filter + All × reset), nav
│   ├── StatusStrip.astro    # "Good service", availability, Contact → link, location, live local clock
│   ├── RouteBullet.astro    # Colored line roundel (≥13px floor)
│   ├── SectionHead.astro    # Black section sign with 6px line accent border and roundel or symbol slot
│   ├── ScrollProgress.astro # 3px CSS scroll-driven progress bar (active-line coupled) with rAF fallback
│   ├── SiteFooter.astro     # Diagram note, keyboard-only <kbd> Konami hint, nav, copyright
│   ├── Terminal.astro       # Keyboard-Konami <dialog> CCO console (quick-command chips, Tab autocomplete)
│   ├── Analytics.astro      # GA4 scripts when PUBLIC_GA_ID exists + delegated event tracking
│   └── JsonLd.astro         # Schema.org Person JSON-LD from shared data
├── lib/
│   ├── data.ts              # Shared profile/resume/social data
│   ├── metro.ts             # Map vocabulary: LINES, MAP_LINES, GUIDE_LINES, STATIONS, helpers
│   ├── metro-geometry.ts    # Build-time path math for the SVG map
│   ├── github.ts            # GitHub GraphQL + REST build-time data client
│   ├── terminal-commands.ts # Build-time static terminal command table (data.ts + metro.ts)
│   └── terminal.ts          # Client-side command resolver
└── styles/
    └── globals.css          # Tailwind v4, design/focus tokens, skip link, route bullets, terminal, line-filter rules
```

## Metro Model

[`src/lib/metro.ts`](../src/lib/metro.ts) adds only map vocabulary; content comes from `data.ts`.

- **Lines** — `LINES` defines lines 1–8: 1 Career, 2 .NET, 3 Cloud, 4 Architecture, 5 Side Projects, 6 Languages, 7 Data, 8 Frontend. Skill lines name the `SKILLS` group they carry. `MAP_LINES` (1–5) are drawn on the map; `GUIDE_LINES` (2, 3, 4, 6, 7, 8) appear in the Line Guide. Colors live in `globals.css` (`--color-line-1` … `--color-line-8`).
- **Stations** — `STATIONS` lists stops from origin to terminus with hand-placed coordinates in the map's 1440-wide viewBox, served lines, and a short caption. Each station's roles come from `EXPERIENCES` via `role(company, periodStart)`, which throws during the build if no matching role exists. The two T-Systems do Brasil roles from 2018–2021 merge into one station, so twelve roles become eleven stations. The Career line starts in 2008. `TERMINUS` is the last station.
- **Helpers** — `stationPeriod()` spans a station's oldest start to newest end, `stationTags()` merges role tags, and `interchangesFor()` finds skills that sit on more than one Line Guide line (for example Blazor on .NET and Frontend).
- **Geometry** — [`src/lib/metro-geometry.ts`](../src/lib/metro-geometry.ts) uses `LINE_WIDTH = 12`, `LINE_SPACING = 18`, and `CORNER_RADIUS = 38`, providing `offsetPolyline` (parallel lines), `roundedPath` (concentric arc corners with optional per-corner offsets so Azure's standalone 90° entry uses `r = 38` while bundled 45° bends stay concentric), `capsule` (`radius = 8.5`, terminus `10.5`), and `tick` (stop ticks). It runs only at build time.

`MetroMap.astro` uses the Career route as the reference; .NET, Cloud, and Architecture run parallel to it, with 4-tier node shapes (local stops `r = 8.5`, interchange capsules `r = 8.5`, terminus capsule `r = 10.5`, emerald-ringed Line 5 repo circles `r = 5.5`), expanded transparent hit targets (`r = 18` / capsule +20×16), SVG `.focus-halo` rings, and `<fieldset class="legend">` (3×2 grid + `Local stop · Interchange` key) placed before `.scroller` in the DOM. Cloud (Line 3) displays four explicit stops (`Azure & Bicep`, `AWS & CDK`, `Docker / K8s`, `Azure DevOps`) so tick spacing stays collision-free while `SKILLS.cloud` carries the full structured terms; Architecture skill ticks come from `SKILLS.architecture` (displaying `"Clean & Hexagonal"` on the map). The Side Projects line carries up to six pinned repositories.

`StationIndex.astro` mirrors the map bundle in a 4-line vertical strip (`4, 3, 1, 2`) using `[newest, oldest]` ranges so pass-through lines (notably Line 4 across `T-Systems` 2023) remain continuous and vivid under line filtering (`data-lines` sits on `.yr`, `.body`, `.side`, `.strip .cap`, and `.strip i` rather than `li.stn`), paired with a pure-CSS `.filter-bar` active-filter ribbon.

## Data Flow

```text
Build time:
  src/pages/index.astro
    -> fetchRepos() from src/lib/github.ts
    -> GitHub GraphQL: pinnedItems(first: 6) + first 100 recently updated public non-fork repositories
    -> filter owner/fork/metadata repos; pins keep pin order; ledger = recent repos minus pins
    -> GitHub REST: /repos/jonathanperis/{repo}/pages for live Pages URLs (concurrency 6)
    -> whole-list fallback if no token or GraphQL fetch fails/is unusable
    -> preserve fetched data and homepage fallback on individual Pages lookup failures
    -> <MetroMap pins={pins} /> draws pinned repos on the Side Projects line
    -> <Connections projects={projects} /> renders the departures board and "Later departures"
  src/lib/metro.ts + metro-geometry.ts
    -> STATIONS resolve roles from data.ts; SVG paths computed and emitted as static markup
  src/components/Terminal.astro
    -> buildCommandTable() from src/lib/terminal-commands.ts (derived from data.ts + LINES/MAP_LINES/TERMINUS in metro.ts, including `lines` / `status`)
    -> embedded as <script type="application/json" id="terminal-commands">

Runtime (static HTML + CSS + small inline scripts):
  globals.css           -> skip link, surface-aware --focus-ring, line filter via radio inputs + :has(), StationIndex filter ribbon, active-line scroll bar, :target framing/flashes, train/pulse animations
  StatusStrip.astro     -> Intl.DateTimeFormat clock (America/Sao_Paulo) with ISO dateTime, refreshed every 30 s
  ScrollProgress.astro  -> [0, 1]-clamped rAF fallback only when animation-timeline: scroll() is unsupported
  Terminal.astro        -> keyboard-only Konami listener, <dialog>.showModal(), quick-command chips, Tab autocomplete, runCommand() from src/lib/terminal.ts
  Analytics.astro       -> delegated click listener for data-track-event / data-track-label
```

## Key Design Decisions

- **Astro static export** — [`astro.config.ts`](../astro.config.ts) relies on Astro's default static output, sets `outDir: 'out'` and `trailingSlash: 'always'`; GitHub Pages serves the generated artifact at `/` and `/resume/`.
- **Hosting boundary** — Data fetching belongs to the build. Server adapters and server-side route caches are not part of this static hosting model. Background dev-server commands are documented in [Getting Started](getting_started.md).
- **Zero-framework UI** — Every section is server-rendered Astro markup. Client behavior lives in component `<script>` blocks that Astro processes and inlines (about 3 KB of JavaScript in total, no separate bundled JS files). SEO-critical metadata and the document shell remain Astro-rendered.
- **Interactivity without JavaScript** — The line filter is a radio group in the map legend (`#line-all`, `#line-1` … `#line-5`, placed before `.scroller` in DOM order); `:has()` rules in `globals.css` dim `[data-lines]` elements in the map (`0.12`), Station Index bars (`0.16`), and Station Index content (`0.3`), reveal the Station Index `.filter-bar` ribbon and SiteSign `All ×` reset pill, ring the active SiteSign roundel, and switch `.scroll-bar` to the active line color. Fine-pointer hover (`@media (hover: hover) and (pointer: fine)`) previews a line on the map while "All lines" is selected. Map stations link to `#stn-<id>` rows and repo stops to `#repo-<name>` rows with persistent `:target` framing plus timed arrival flashes.
- **Progressive enhancement** — All content is in the HTML; nothing is hidden until a script runs. A signage `.skip-link` in `RootLayout.astro` jumps to `#main-content` on every page. The status clock is server-rendered as `UTC−3` and upgraded to live local time by script. The train (`data-lines="1"`) is shown only under `@supports (offset-path: …)` and the terminus pulse falls back to a static dashed ring under `prefers-reduced-motion: reduce`.
- **Build-time failure for map drift** — `role()` in `metro.ts` fails the build if a station references a role that is missing from `data.ts`, instead of drawing a ghost station.
- **Self-hosted fonts** — The Astro Fonts API (`fonts` in `astro.config.ts`, `fontProviders.google()`) downloads Overpass and Overpass Mono at build time; `<Font>` tags in the layout preload the latin subset. There is no runtime request to Google Fonts.
- **Shared content with explicit exceptions** — [`src/lib/data.ts`](../src/lib/data.ts) supplies profile, address, years of experience, availability, engineering principles, skills and skill groups, education, experience, socials (with display handles), and `CURRENT_ROLE`. Terminal command output and JSON-LD are derived from it. The SiteSign subtitle, map lede, station captions in `metro.ts`, Service Notes advisory lines, Customer Information copy, and some terminal strings remain presentation literals; review them when changing facts. The checked-in CV PDF is a print of `/resume/`, so it reflects this data only as of its last regeneration.
- **Dynamic-but-build-time projects** — `src/lib/github.ts` fetches GitHub data during `bun run build`; no GitHub API calls happen from the deployed browser page.
- **Layered fallback** — Missing tokens and failed/unusable GraphQL fetches use `FALLBACK`. Failed Pages enrichment preserves the fetched repository and its standard Pages homepage fallback. Authenticated builds depend on live GitHub data; see [Dynamic Projects](dynamic_projects.md) for limits and ordering.
- **Analytics opt-in by environment** — GA4 scripts are emitted only when `PUBLIC_GA_ID` is present; tracked elements declare `data-track-event`/`data-track-label` attributes.
- **Crawler URLs** — The sitemap integration owns the route list; canonical, Open Graph, and English alternate URLs share a page-specific URL derived from the configured site. See [SEO & Analytics](seo_and_analytics.md).
