# SEO & Analytics

[← Documentation index](index.md)

## Structured Data (JSON-LD)

[`src/components/JsonLd.astro`](../src/components/JsonLd.astro) emits one Schema.org `@graph` per page, built from shared data and linked by `@id`:

- `WebSite` (`/#website`): name, `inLanguage`, and the person as publisher
- `ProfilePage` on `/` (main entity: the person, primary image: the share card) or `WebPage` plus `BreadcrumbList` (Home > Resume) on `/resume/`
- `Person` (`/#person`):
  - name, `givenName`, `familyName`, handle as `alternateName`, `jobTitle` from `PROFILE`, and the LinkedIn headline as `description`
  - the square illustrated portrait (`/profile-image-sharing.jpeg`, 1024x1024) as `image`, `url` from the configured `Astro.site`, and email from `PROFILE`
  - social links (`SOCIALS`) as `sameAs`
  - `PostalAddress` from `PROFILE.address`
  - `worksFor` from `CURRENT_ROLE` (the `EXPERIENCES` entry whose period ends with `Present`), omitted if none exists
  - `alumniOf` from `EDUCATION`
  - `knowsAbout` from the six `SKILLS` categories, de-duplicated. Rust, Go and Python are deliberately left out: the site presents them as languages being explored.
  - `knowsLanguage` from `SPOKEN_LANGUAGES` (BCP 47 codes)

The serialized JSON escapes `<` so no data value can close the script element early. The 404 page passes `page="none"` and emits no JSON-LD.

## Meta Tags

Configured in `src/layouts/RootLayout.astro`:

| Tag | Current value / source |
|---|---|
| Canonical, Open Graph URL, hreflang alternates | `new URL(canonical, Astro.site)`; `hreflang="en"` and `x-default` both point at the current page. Skipped when `noindex`. |
| Default canonical path | `/` |
| Default title | `Jonathan Peris — Software Engineer \| .NET · C# · Azure`, built from `PROFILE` |
| Default description | Built from `PROFILE.title`, `CURRENT_ROLE.company`, `YEARS_OF_EXPERIENCE` and `AVAILABILITY.short`, kept near 155 characters |
| Resume title / description | `Resume — Jonathan Peris, Software Engineer`; description names the current employer and the fintech, automotive and edtech scope (set in `src/pages/resume.astro`) |
| Keywords | Name, role, .NET, C#, ASP.NET Core, Azure, Azure DevOps, Fintech, Backend Architecture, Microservices, CQRS, DDD, Clean Architecture, Blazor, Remote |
| Author / robots | `author` is the profile name; `robots` is `index, follow, max-image-preview:large`, or `noindex, follow` for the 404 page |
| Open Graph type | `profile`, with `profile:first_name`, `profile:last_name` and `profile:username` |
| Open Graph image | `/share-card.png` resolved against the configured site, `image/png`, `1200x630` (lossless PNG). Vector Career Metro Map schematic on station-sign black (`#161616`): 2px white top rule, the five line roundels (ink `4`), name, `Senior/Staff .NET · C# · Azure & AWS · SQL Server` stack line, five colored lines converging into a `10+ YRS` interchange capsule with `ITANHAÉM` and `DERIVATIVE PATH` on Line 1, a Line 1 divider, and the paper status strip with `#007e5e` square marker, domain, and `Remote · Brazil (US Overlap) · US Fintech & Architecture`. `/profile-image-sharing.jpeg` (1024x1024) stays referenced exclusively as `Person.image` in JSON-LD. |
| Image alt | Describes the card's text (name, role, stack, focus, domain) on both `og:image:alt` and `twitter:image:alt` |
| Twitter card | `summary_large_image` with the same card; `twitter:site` and `twitter:creator` use the X handle from `SOCIALS` |
| Icons | `<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">` (571 B SVG with exact Overpass 800 `JP` `<path>` outlines, zero `<text>`), `<link rel="icon" href="/icon-192.png" sizes="192x192">`, and `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` (180x180) |
| Identity links | One `<link rel="me">` per entry in `SOCIALS` |
| Theme color | `#161616` (the sign black) |
| Sitemap link | `<link rel="sitemap" href="/sitemap-index.xml">` |
| Fonts | Self-hosted via the Astro Fonts API; `<Font>` preloads the latin subset of Overpass and Overpass Mono |

Pages can override `title`, `description` and `canonical`, and set `page` (`home`, `resume` or `none`) and `noindex`; the share image is fixed in the layout. The `/resume/` route overrides title, description, canonical path and page kind in `src/pages/resume.astro`. The configured trailing-slash policy, resume navigation, page-specific metadata, and generated sitemap all use `/resume/`. The alternate links refer to the current page; they are not evidence of a translated route.

## 404 page and llms.txt

- [`src/pages/404.astro`](../src/pages/404.astro) builds `404.html`, which GitHub Pages serves for unknown paths. Styled as a zero-JS São Paulo Metrô "Station Not Found / End of Line" recovery page (compact sign bar, yellow warning advisory strip, `404` + Line 1 roundel, build-time SVG Line 1 → dashed spur → T-bumper diagram, and "Available transfers" card linking to `/`, `/resume/`, `/cv_jonathan_peris.pdf`, and `/#info`). It sets `noindex` (`robots: noindex, follow`) and `page="none"`, emits no JSON-LD, canonical, or alternate links, and `@astrojs/sitemap` leaves it out of the sitemap.
- [`src/pages/llms.txt.ts`](../src/pages/llms.txt.ts) generates `/llms.txt`, a plain-text summary (headline, summary, current role, pages, experience, skills, profiles, contact) for language-model crawlers. It reads the same `src/lib/data.ts` exports as the pages and the JSON-LD, so there is nothing to keep in sync by hand.

## Sitemap

The `@astrojs/sitemap` integration in [`astro.config.ts`](../astro.config.ts) generates the authoritative route list during `bun run build`:

- `out/sitemap-index.xml` is the primary index advertised to crawlers.
- `out/sitemap-0.xml` lists `/` and `/resume/` for the current two-page site.
- [`public/sitemap.xml`](../public/sitemap.xml) preserves the previously published entry point as a compatibility index pointing to the generated `sitemap-0.xml`.

There are no handwritten page entries, priorities, change frequencies, or `lastmod` dates to maintain. When adding routes, verify the generated sitemap; if output ever spans multiple sitemap shards, update the compatibility index to include them.

## robots.txt

```txt
User-agent: *
Allow: /
Sitemap: https://jonathanperis.dev/sitemap-index.xml
Sitemap: https://jonathanperis.dev/super-mango-editor/sitemap-index.xml
Sitemap: https://jonathanperis.dev/solar-system-simulator/sitemap.xml
Sitemap: https://jonathanperis.dev/speedy-bird-lynx/sitemap-index.xml
Sitemap: https://jonathanperis.dev/blazor-mudblazor-starter/sitemap-index.xml
Sitemap: https://jonathanperis.dev/cpnucleo/sitemap-index.xml
```

Project sites under `/<repo>/` can't publish a root robots.txt of their own, so their sitemaps are listed here.

## Google Analytics 4

`src/components/Analytics.astro` loads GA4 conditionally with Google Consent Mode v2:

- Activates only when `PUBLIC_GA_ID` is a valid GA4 measurement ID.
- The workflows inject `PUBLIC_GA_ID` from the repository secret of the same name.
- Defaults all consent flags to `denied`, shows an opt-in banner (`Accept` / `Decline`), stores the choice under the shared `jonathanperis.analytics-consent` `localStorage` key, and requests `https://www.googletagmanager.com/gtag/js?id=...` only after the visitor accepts. A footer "Analytics settings" button reopens the banner.
- Always includes a delegated `click` listener (inlined script): the closest element with `data-track-event` sends `gtag('event', <data-track-event>, { label: <data-track-label> })`, only when `window.gtag` exists (after consent). To track a new link or button, add those two attributes; no per-component handler is needed.

### Implemented custom events

| Event | Parameters | Trigger |
|---|---|---|
| `cta_click` | `{ label: 'nav_resume' }` | Header "Resume" link (`SiteSign.astro`) |
| `cta_click` | `{ label: 'status_contact' }` | Status strip "Contact →" link (`StatusStrip.astro`) |
| `cta_click` | `{ label: 'info_resume' }` | Customer Information "View Resume" button (`CustomerInfo.astro`) |
| `cta_click` | `{ label: 'info_pdf' }` | Customer Information "Download PDF" button to `/cv_jonathan_peris.pdf` (`CustomerInfo.astro`) |
| `cta_click` | `{ label: 'info_email' }` | Customer Information Email primary channel row (`CustomerInfo.astro`) |
| `cta_click` | `{ label: 'resume_download_pdf' }` | "Download PDF" link in the `/resume/` toolbar (`resume.astro`) |
| `cta_click` | `{ label: 'resume_print' }` | "Print / Save as PDF" button in the `/resume/` toolbar (`resume.astro`) |
| `social_click` | `{ label: social.label }` | Customer Information primary (LinkedIn, GitHub) and Elsewhere social links (`CustomerInfo.astro`) |
| `project_click` | `{ label: project.title }` | Repository name link on the Connections board (`Connections.astro`) |
| `project_click` | `{ label: `${project.title}:live` }` | Live site badge on the Connections board (`Live site ↗`) and "Later departures" ledger (`Live`) (`Connections.astro`) |

The former `hero_resume` and `hero_linkedin` labels were retired with the previous hero. Board Source/Homepage links, "Later departures" repository links, map station and line-filter interactions, shell activation, section navigation, and scroll depth have no custom events. Variant parameters and persistence are proposals in [PRODUCT](../PRODUCT.md) and [DESIGN](../DESIGN.md). GA4 automatic/enhanced measurement depends on external property settings and is not established by this source inventory.

## Web App Manifest

`public/manifest.json` includes:

- `id` and `scope`: `/`; `lang`: `en`; `dir`: `ltr`
- App name: `Jonathan Peris — Software Engineer`; short name: `J. Peris`
- `description`: portfolio and resume of a Software Engineer building .NET, C# and Azure backends for fintech
- `start_url`: `/`; `display`: `standalone`
- Theme color: `#161616`; background color: `#fbfaf6` (the paper color)
- Icons: `favicon.svg` (`sizes: any`, exact Overpass 800 `JP` `<path>` outlines with zero `<text>`), `icon-192.png` and `icon-512.png` (`purpose: any`), `icon-maskable-192.png` and `icon-maskable-512.png` (`purpose: maskable`), and `apple-touch-icon.png` (180x180), all re-rendered as lossless PNGs from the red Line 1 `JP` roundel on `#161616`. The maskable pair scales the artwork to 90% of the canvas so the roundel stays inside the 40%-radius safe zone.

The layout links this manifest and the icons. No service worker or offline implementation is present. Browser installability and offline operation have not been validated by the manifest's presence alone.
