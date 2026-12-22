# DESIGN.md — Jonathan Peris Portfolio (Career Metro Map)

_Implementation status reviewed: 2026-12-12 (source/configuration review). The May 2026 dark-UI overhaul specification is superseded; see [Superseded design](#superseded-design)._

[Documentation index](wiki/index.md) · [Product direction](PRODUCT.md) · [UI source](src/pages/index.astro) · [Components](src/components/) · [Metro model](src/lib/metro.ts) · [Styles](src/styles/globals.css)

## Implementation status

Everything under [Design system](#design-system) through [Accessibility notes](#accessibility-notes) describes shipped source. [Open proposals](#open-proposals) are not implemented. This review checked source and build artifacts, not browser screenshots or live screen-reader sessions.

| Area | Shipped | Verification gap / proposal |
|---|---|---|
| Visual system | Paper/ink/sign + neutral/highlight `@theme` tokens, `:root` rule/rhythm/focus tokens, eight São Paulo Metrô line colors, Overpass and Overpass Mono, Overpass-outlined `favicon.svg`, lossless PNG icons, and lossless `share-card.png` vector schematic | Browser contrast check across light and dark signage surfaces |
| Map | Build-time SVG diagram (`18px` line spacing, `38px` corner radius, 4-tier node grammar, `r=18` / expanded hit targets, SVG `.focus-halo`), 3×2 legend + stop key placed before `.scroller`, CSS-only line filter, train (`data-lines="1"`), concentric terminus pulse | Browser legibility and touch-target check below 1100px |
| Sections | 4-line Station Index (Line 4 pass-through + active-filter ribbon), emerald-framed Connections board (contextual link `aria-label`s, `Live site ↗` ticket badges, `updatedAt`), Trunk/Branch Line Guide, Service Notes, Customer Information (Resume/PDF bar + Primary/Elsewhere split), `/404/` End-of-Line page, `/resume/` screen framing | Browser visual checks; authored `signal`/`proof` copy and Station Index impact statements remain open proposals |
| Terminal | CCO "Control room" native `<dialog>` with 5-line top stripe, `cco@sp-metro:~$` prompt, `lines`/`status` table, quick-command chips, single-prefix `Tab` autocomplete, and strictly keyboard-only Konami trigger | Browser keyboard and screen-reader checks |
| Motion / focus | Signage `.skip-link` to `#main-content`, surface-aware `--focus-ring`, persistent `:target` framing and static dashed terminus ring under reduced motion, fine-pointer hover preview | Full browser keyboard and reduced-motion validation |

## Design intent

The page reads like transit signage in the Vignelli / São Paulo Metrô tradition: a black station sign, a service-status strip, a schematic map, and departure boards on warm paper. Every metaphor carries data. Stations are real roles, lines are real skill groups or pinned repositories, interchanges are computed from shared skills, and labels stay in plain English.

## Brand attributes

- Senior, not flashy.
- Technical, not cryptic.
- Calm under production pressure.
- Pragmatic architecture over architecture theater.
- Precise, operational, slightly playful.
- Brazilian remote-first engineer comfortable with US teams.

## Design system

### Color tokens

Defined in the `@theme` block of [`src/styles/globals.css`](src/styles/globals.css), so Tailwind utilities such as `bg-sign` and `text-line-1` exist for them.

| Token | Value | Use |
|---|---|---|
| `--color-paper` | `#fbfaf6` | Page background, manifest background, exploring stop hollow fill |
| `--color-paper-tint` | `#f3f1ea` | Active-filter ribbon, `:target` station background, channel headers, footer `<kbd>` chips, `/404/` card header |
| `--color-card` | `#ffffff` | Status strip, legend, Service Notes, Customer Information board, `/404/` transfers card |
| `--color-ink` | `#151515` | Primary text, rules, station outlines |
| `--color-ink-soft` | `#2a2a28` | Body copy on paper/card surfaces, footer `<kbd>` text |
| `--color-sign` | `#161616` | Station sign, section heads, Connections departures board, terminal, resume toolbar; theme color |
| `--color-sign-ink` | `#e9e9e6` | Primary light copy on dark signage and terminal output |
| `--color-sign-muted` | `#bdbdb8` | Secondary light labels/notes on dark signage and `/404/` hover notes |
| `--color-sign-rule` | `#3a3a37` | Hairline dividers on dark signage surfaces |
| `--color-grey` | `#5d5d5a` | Secondary text, captions, mono metadata |
| `--color-hair` | `#d8d6cf` | Hairline dividers on light surfaces |
| `--color-water` | `#d9e6ec` | Coast on the map |
| `--color-highlight` | `#ffd94d` | Text selection, hovered/focused stations, lede underline, `:target` flashes, dark-surface focus ring |

Structural, rhythm, and focus tokens in `:root`:

- `--pad`: `70px` (`28px` ≤ 1100px, `18px` ≤ 760px) and `--max: 1440px`
- `--rule-hair`: `1px solid var(--color-hair)`, `--rule-major`: `2px solid var(--color-ink)`, `--rule-sign`: `3px solid var(--color-ink)`
- `--section-gap`: `clamp(44px, 5vw, 68px)`
- `--overpass-cap-shift`: `0.1em` (optical vertical balance for Overpass uppercase/display headings)
- `--focus-ring`: `var(--color-line-3)` (`#0455a1`) on light surfaces, switched to `var(--color-highlight)` (`#ffd94d`) on matte dark signage surfaces (`.sign`, `.section-head`, `#connections .board`, `.terminal-dialog`, `.toolbar`, and `.skip-link`), while Customer Information's white `.board` keeps `--color-line-3`. `html` declares `color-scheme: light`.

### Line colors

Each line has a token `--color-line-N`; any element with `data-line="N"` gets `--line` set to it.

| Line | Name | Color | Roundel numeral | Where |
|---|---|---|---|---|
| 1 | Career | `#e2231a` | white | Map, Station Index, scroll bar (default), favicon, `/404/` spur |
| 2 | .NET | `#8f3b97` | white | Map, Station Index, Line Guide |
| 3 | Azure | `#0455a1` | white | Map, Station Index, Line Guide; default light-surface `--focus-ring` |
| 4 | Architecture | `#f08a00` | ink | Map, Station Index, Line Guide |
| 5 | Side Projects | `#007e5e` | white | Map, Connections (top rail + `Live site` tickets); "Good service" / live console dot |
| 6 | Languages | `#ffc20e` | ink | Line Guide; terminal prompt, platform badges, `:target` board bar |
| 7 | Data | `#8d989e` | ink | Line Guide |
| 8 | Frontend | `#00a39a` | ink | Line Guide |

Light line colors (4, 6, 7, 8) carry ink numerals for contrast. Dark signage surfaces (`.sign`, `.section-head`, `#connections .board`) add a subtle `inset 0 0 0 1px rgb(255 255 255 / 0.18)` enamel rim on roundels, and Line 6 roundels add `inset 0 0 0 1px rgb(21 21 21 / 0.16)` against light surfaces. Line definitions live in `LINES` in [`src/lib/metro.ts`](src/lib/metro.ts); colors live only in CSS.

### Typography

- **Overpass** (400–900) for everything readable: sign headings at 800–900 weight, body at 400–700. Small uppercase labels use 11–12.5px, weight 800, and 0.14–0.16em tracking.
- **Overpass Mono** (400–700) for dates, captions, handles, repository names, and section-head notes, with `font-variant-numeric: tabular-nums` on `.mono`, `.bullet`, clocks, platform badges, and star counts.
- Both are self-hosted through the Astro Fonts API with system fallbacks. The terminal body uses the system monospace stack because the `neofetch` art needs box-drawing glyphs Overpass Mono lacks.
- Separator dots are drawn in CSS (`.dsep`) because Overpass sets `·` off-centre; the character stays in the markup for copy/paste.

### Layout

- Content width `--max: 1440px`; side padding `--pad` of 70px, 28px below 1100px, and 18px below 760px.
- Breakpoints: `1100px` (map and status strip wrap), `1024px` (Station Index 3-column tablet grid), `960px` (Line Guide single-column vertical tracks), `900px` (Connections stacked rows, Service Notes and Customer Information single columns), `760px` (header stacks, status strip, Station Index 2-column mobile grid, section-head wrapping, resume screen mobile), `640px` (footer column stack, `/404/` mobile), `520px` (status strip hides location/separator, Customer Information Elsewhere single column).
- Wide map art never causes page-level horizontal scroll (`overflow-x: clip` on `html`/`body`).

## Components

| Component | Design |
|---|---|
| Skip link (`RootLayout`) | Signage-styled `.skip-link` (`#161616`, 2px white border, `#ffd94d` focus ring, hidden in print) that slides into view on `:focus-visible` and jumps to `#main-content` |
| `SiteSign` | Black sign band with a 2px white top rule; fluid `clamp(2.5rem, 1.5rem + 3.6vw, 4.875rem)` `h1` name, bold title and `.dsep`-separated subtitle parts; `LINES` mono label + roundels 1–5 (map-filter labels with `aria-hidden="true"` on the duplicate `<label>` and `title` on the inner span, `inset: -8px` invisible touch pads, active white double-ring + inactive dimming, and revealed `All ×` reset pill); arrow nav links (Stations, Connections, Lines, Information) + white-outlined `Resume` pill |
| `StatusStrip` | White strip (`padding: 8px var(--pad)`) under `--rule-sign` (3px ink): "Service status" tag, hairline separator, green `#007e5e` square "Good service" marker, availability, subtle underlined `Contact →` link (`#info`, `status_contact`), `Itanhaém, SP` (preserved on tablet, hidden ≤520px), and live `America/Sao_Paulo` mono clock with ISO `dateTime` |
| `RouteBullet` | Circular roundel sized in `em` with a 13px minimum floor and tabular numerals; decorative unless given a `label` |
| `SectionHead` | Black sign bar with a 6px left line-color accent border (`var(--line, var(--color-sign))`), roundel or symbol slot, 30px heading, and mono note (preserved beneath the heading on mobile ≤760px) |
| `MetroMap` | Build-time SVG on a `1440 × 692` viewBox (`LINE_SPACING = 18`, `CORNER_RADIUS = 38`, per-corner `roundedPath()` offsets keeping Azure's 90° entry at `r = 38` and bundled 45° corners concentric); 4-tier node grammar (local stops `r = 8.5`, interchange capsules `r = 8.5`, terminus capsule `r = 10.5`, emerald-ringed Line 5 repo circles `r = 5.5`), enlarged transparent hit targets (`r = 18` / capsule +20×16) and SVG `.focus-halo`; `1px`-overlapped terminal roundels (`r = 15`, Line 2 `r = 11` at Conecta); 42×15 train (`data-lines="1"`), derived terminus leader and concentric `<g>`-wrapped capsule pulse, red `YOU ARE HERE` dot + emerald `5` mini roundel + directional chevrons; compact `r = 18` compass with N/E/S/W hairlines; deepened `#3b5d6b` sea label, bathymetry, and square-dot Itanhaém depot emblem (`24°11′S`). `<fieldset class="legend">` sits before `.scroller` in the DOM (3×2 grid on desktop/tablet, 2-column on mobile, inverted checked pills, dashed `All lines` reset when filtered, `Local stop · Interchange` key bar) and overlays the bottom-middle empty corner on desktop via container-query units (`--u`) |
| `StationIndex` | Ordered list, newest first, preceded by a pure-CSS active-filter ribbon (`.filter-bar` with active line pill + `Show all lines ×` reset); 4-line vertical strip matching map bundle order (`4, 3, 1, 2`) using `[newest, oldest]` pass-through ranges so Line 4 runs continuously and stays vivid across `T-Systems` 2023 (`data-lines` sits on `.yr`, `.body`, `.side`, `.strip .cap`, and `.strip i` rather than `li.stn`); dashed dividers between multi-role entries; inline `You are here` badge with red dot; persistent `:target` left ink bar + paper-tint framing (plus yellow arrival flash when motion is allowed); Line-1-aligned depot square + `↑ System map` link closing the list |
| `Connections` | Departures board on `--color-sign` framed by a 3px Line 5 emerald top rail: recessed `.plat-badge` platform numbers, Line 5 roundel + destination, language dot with inset rim, solid emerald `Live site ↗` ticket badge + `Source` and separate `Homepage` links (each with contextual `aria-label`), tabular stars (`—` for 0), and persistent `:target` yellow left bar + olive flash. "Later departures" `<details>` ledger shows repo, description, language dot, stars, `YYYY-MM` `updatedAt`, and emerald `Live` pill |
| `LineGuide` | Two-tier skills guide: **Trunk lines** (`2, 3, 4` with `On map ↑` anchor) and **Branch lines** (`6, 7, 8`, guide only); horizontal tracks with stop ticks, outlined interchange capsules with `size={13}` roundels ("change for N"), dashed/hollow exploring track extension (`--core-pct`) for `EXPLORING_LANGUAGES` on Line 6, and top/bottom edge rims on light Line 6/7 tracks |
| `ServiceNotes` | Three advisories in a 3px-ink frame (`#warn-bar` dark-bar icon in `SectionHead`, ink-outlined `#warn` inside cards): `4px` color-coded top accents (`#ffc20e`, `#f08a00`, `#0455a1`), bordered `.scope` pills (`ALL LINES`, `Line 4`, `Line 3`), principle copy, and flex column layout keeping `p.eff` effect lines baseline-aligned |
| `CustomerInfo` | Bordered two-pane block: white left `.board` with "Now boarding", fluid `clamp()` `AVAILABILITY.short` headline, bio copy (preserving `"5+ years"` US remote tenure), `Based` / `Works` rows, and bottom action bar (`View Resume →` red primary + `Download PDF ↓` outlined secondary); right `.channels` split into icon-backed **Primary channels** (Email, LinkedIn, GitHub) and a 2×2 **Elsewhere** grid that invert to `--color-sign` on hover/focus |
| `SiteFooter` | Mono row under `--rule-major` (2px ink): diagram note, strictly keyboard-only Konami `<kbd>` keycap chips (`Hidden service: ↑↑↓↓←→←→BA`), `↑ Top`, `Resume`, and copyright |
| `Terminal` | CCO Operations Control Console `<dialog>` ("Control room · jonathan.sh"): 4px 5-line top stripe, green live dot, `[ESC]` cue + Close, `cco@sp-metro:~$` prompt with `:focus-within` yellow left accent, build-time `lines`/`status` table, single-prefix `Tab` autocomplete, bottom quick-command toolbar chips, ink border, and Line 1 red offset shadow |
| `/404/` | Zero-JS São Paulo Metrô "Station Not Found / End of Line" page (`noindex`, `page="none"`): compact sign bar, yellow warning advisory strip, `404` + Line 1 roundel, build-time SVG Career line → dashed spur → black/red T-bumper (`Itanhaém` → `Derivative Path` → `404 · END OF LINE`), 2px-framed "Available transfers" card, and `<SiteFooter topHref="#top" />` |
| `/resume/` | Harmonized sticky dark `.toolbar` (2px white top rule, Line 1 `A4 · 2-page timetable` badge, `Download PDF` + red `Print / Save as PDF`), screen-only `.sheet` framing (3px Line 1 red top border + subtle dual shadow) and `.sheet-foot` note; exact 2-page A4 print sheet (`@page { size: A4; margin: 10.5mm 14.5mm 12mm 14.5mm }`, `9pt`, `box-shadow: none`, toolbar/footer hidden) |

### Brand assets (`public/`)

- `favicon.svg` (`sizes="any"`, 571 B) renders the red Line 1 `JP` roundel on `#161616` using exact Overpass 800 `<path>` outlines (zero `<text>` elements) so glyph geometry never depends on system fonts.
- `icon-192.png`, `icon-512.png`, `icon-maskable-192.png` (90% safe zone), `icon-maskable-512.png` (90% safe zone), and `apple-touch-icon.png` (180×180) are lossless PNG exports matching the outlined SVG artwork.
- `share-card.png` (1200×630 lossless PNG) renders a vector Career Metro Map schematic on `#161616` (2px white top rule, five roundels with ink `4`, name, `Senior/Staff .NET · C# · Azure & AWS · SQL Server` stack line, five lines converging into a `10+ YRS` interchange capsule with `ITANHAÉM` and `DERIVATIVE PATH` on Line 1, Line 1 divider, and the paper status strip with `#007e5e` square marker, domain, and `Remote · Brazil (US Overlap) · US Fintech & Architecture`). `/profile-image-sharing.jpeg` (1024×1024) remains in `public/` exclusively as the JSON-LD `Person.image`.

## Interaction rules

- **Line filter** — The legend is a radio group (`#line-all`, `#line-1` … `#line-5`) with visually hidden inputs. `:has()` rules dim every `[data-lines]` element in the map (`--dim: 0.12`), Station Index strip bars (`--dim: 0.16`), and Station Index row content (`--dim: 0.3`) that the chosen line does not serve, reveal the Station Index `.filter-bar` ribbon and SiteSign `All ×` reset pill, ring the active SiteSign roundel while dimming inactive ones, and switch `.scroll-bar` to the active line color. Hovering any `[for="line-N"]` control previews that line on the map while "All lines" is selected on `@media (hover: hover) and (pointer: fine)` devices only. No JavaScript.
- **Map to detail** — Stations link to `#stn-<id>` Station Index rows and Line 5 repo stops link to `#repo-<name>` board rows. Targeted stations keep persistent left ink bar + paper-tint framing (and a yellow capsule fill) with a 1.6s yellow flash when motion is allowed; targeted board rows keep a persistent 4px yellow left bar + dark tint with an olive flash. Hover and focus fill map stops yellow, show the SVG `.focus-halo` on `:focus-visible`, and underline the label.
- **Train** — A 42×15 CSS motion-path train (`data-lines="1"`) rides the Career line once on load and waits before the terminus. It renders only under `@supports (offset-path: …)`.
- **You are here** — A concentric `<g>`-wrapped capsule ring pulses around the terminus after the train arrives when `prefers-reduced-motion: no-preference`, and becomes a static dashed ring (`opacity: 0.36`) under `prefers-reduced-motion: reduce`.
- **Clock** — The status strip renders `UTC−3` on the server; a small script shows live `America/Sao_Paulo` time with an ISO `dateTime` attribute, refreshed every 30 seconds.
- **Scroll progress** — A 3px bar (Line 1 red by default, coupled to the active line filter) uses `animation-timeline: scroll()`, with a `[0, 1]`-clamped JavaScript fallback.

## Responsive behavior

- **Below 1100px** — The map's title block and legend stop overlaying and stack above `.scroller` (`title-block` → 3×2 `legend` → `Swipe back to 2008` hint → `.scroller`), so mobile/keyboard users reach the filter before the SVG links. The map keeps a readable 1180px width inside `.scroller` (`overscroll-behavior-x: contain`, scroll-edge shadows, `direction: rtl` starting at "You are here"). Side padding drops to 28px and the status strip wraps cleanly while keeping `Itanhaém, SP`.
- **Below 1024px** — Station Index switches to a 3-column tablet grid (`120px 84px 1fr`) with `.side` tucked under `.body` so descriptions stay wide.
- **Below 960px** — Line Guide collapses to a single column and turns horizontal tracks into vertical left-rail strips with inline interchange capsules and exploring circles.
- **Below 900px** — The Connections table becomes stacked grid rows (preserving `:target` left-bar framing); Service Notes and Customer Information become single columns.
- **Below 760px** — Side padding drops to 18px; SiteSign stacks with wrapping nav; the map legend switches to a 2-column grid with `min-height: 36px` touch pills; Station Index moves dates into the body and narrows the 4-line strip (`64px 1fr`); section-head notes wrap under the heading instead of disappearing; `/resume/` stacks to single-column mobile layout.
- **Below 640px** — Footer stacks into a left-aligned column; `/404/` wraps header nav and transfer notes.
- **Below 520px** — StatusStrip hides location and trailing separator; Customer Information's Elsewhere grid stacks to one column.

## Accessibility notes

- Landmarks and skip navigation: signage `.skip-link` jumps straight to `#main-content` on `/`, `/resume/`, and `/404/`; header nav labeled "Primary navigation" ("Recovery navigation" on `/404/`), `<main id="main-content">`, and each section labeled by its `SectionHead` heading.
- Single canonical radio labels: `#line-all` and `#line-1`…`#line-5` carry explicit `aria-label` attributes (`"All lines"`, `"Line N: <Name>"`) so browsers never concatenate duplicate `<label for="line-...">` controls across `SiteSign`, the map legend, and the Station Index reset button, while `SiteSign` duplicate labels also carry `aria-hidden="true"` (with `title` moved onto an inner `<span>`).
- The map SVG is `role="group"` with a route label; decorative paths, ticks, chevrons, the train, the legend key, and the compass are `aria-hidden`. Each station and repo stop is a link with an `aria-label`, an expanded transparent hit target (`r=18` / capsule +20×16), and a `:focus-visible` `.focus-halo`.
- Connections board and ledger links carry contextual `aria-label`s (`Live site for <repo>`, `Source repository for <repo>`, `Homepage for <repo>`).
- Roundels enforce a 13px font-size floor, use ink numerals on light lines (4, 6, 7, 8), and remain decorative unless given a `label`.
- Focus-visible uses a 3px `--focus-ring` (`#0455a1` on light surfaces, `#ffd94d` on matte dark signage surfaces).
- Content, links, and the line filter work without JavaScript. Dimming changes opacity only, so dimmed elements stay in reading order.
- `prefers-reduced-motion: reduce` shortens animations and transitions to effectively none (the train rests at the terminus), replaces the terminus pulse with a static dashed ring, keeps persistent `:target` framing without timed flashes, and turns off smooth scrolling. The scroll bar still tracks scroll position.
- The terminal is a labeled native modal `<dialog>` with browser focus containment, Escape/close/backdrop exit, focus restoration, IME-safe `Enter`, and strictly keyboard-only Konami activation.

## Open proposals

Still applicable and not implemented:

- Authored `signal`/`proof` copy for pinned repositories on the Connections board.
- Owner-approved impact statements in the Station Index.
- Optional A/B experiment testing a primary header/title-block contact CTA against the current resume-first header + subtle `StatusStrip` `Contact →` link (see [PRODUCT](PRODUCT.md#open-proposals)).
- Lightweight variant support (query parameter, optional `localStorage` persistence, variant in analytics payloads) if experiments are run.

## QA checklist

Before merging UI changes:

- Run `bun run lint` and `bun run build`.
- With explicit browser-testing authorization, inspect 390px, 768px, 1024px, and 1440px; confirm no page-level horizontal overflow, that the mobile map places the legend above `.scroller`, and that `.scroller` opens on "You are here".
- Verify the line filter from both the legend and header roundels (including `All ×` reset, Station Index active-filter ribbon, and Line 4 pass-through), station and repo anchor links, and `:target` highlights.
- Verify `/resume/`, `/404/`, PDF downloads, external social/project links, and analytics labels.
- Verify the terminal opens strictly via keyboard Konami code, quick-command chips and `Tab` autocomplete work, `lines`/`status` prints all 8 lines, and closing returns focus.
- Verify reduced-motion behavior (static dashed terminus ring, persistent `:target` framing) and that a removed or renamed role fails the build rather than drawing a ghost station.

## Superseded design

The 2026-05-17 overhaul specification refined the previous dark terminal UI: OKLCH green-black palette, DM Sans and JetBrains Mono, an identity hero with a `deploy-ledger.yaml` card and operating signals, `TRACE NN` section labels, reveal-on-scroll motion, Workbench case-file cards, and a YAML contact packet. The Career Metro Map redesign replaced that UI and its components, so those specifications no longer apply. The original text is available in git history.
