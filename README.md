# SellNexx website

Marketing site for **SellNexx** and its products **NettNexx** (Operate), **GuardNexx** (Protect) and **HRNexx** (Manage — coming soon).

Built with [Astro](https://astro.build): static HTML output, near-zero JavaScript (a few KB gzipped for all micro-interactions), self-hosted fonts.

## Run

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Pages

| Route | File | Content |
|---|---|---|
| `/` | `src/pages/index.astro` | `src/data/home.ts` |
| `/netnexx` | `src/pages/netnexx.astro` | `src/data/netnexx.ts` |
| `/guardnexx` | `src/pages/guardnexx.astro` | `src/data/guardnexx.ts` |
| `/hrnexx` | `src/pages/hrnexx.astro` | `src/data/pages.ts` |
| `/about` | `src/pages/about.astro` | `src/data/pages.ts` |
| `/contact` | `src/pages/contact.astro` | `src/data/pages.ts` |
| 404 | `src/pages/404.astro` | — |

Navigation, footer, sales email, domain and form endpoint: `src/data/site.ts`.

**Copy lives in `src/data/*.ts`**, so you can edit text without touching layout code.

## Structure

```
src/
  components/        Reusable UI
    Navbar, Footer, Container (ResponsiveContainer), Button, Icon
    PageHero (Hero), SectionHeader, ProductCard, FeatureCard, CapabilityCard
    CTASection, LogoGrid, Timeline, ComparisonBlock, DeploymentTabs
    Breadcrumbs (+ BreadcrumbList schema), Placeholder (dummy asset box), InquiryForm
    visuals/         Animated illustrations (NetworkField, HeroCore, MiniHR,
                     ProductWindow, Convergence, SelfHostedDiagram, CommandDemo,
                     TrustChain, ZtnaFlow, DefenseLoop, WhiteLabelDemo)
  data/              All page content
  layouts/Base.astro SEO head (title, description, canonical, OG/Twitter, JSON-LD)
  scripts/interactions.ts  All site-wide micro-interactions
  styles/global.css  Design tokens + base system
public/              Logo, favicon, robots.txt, og/ images
scripts/generate-brand-assets.cjs  Regenerates favicons, the PNG logo and all Open Graph images (needs Playwright)
```

## Layout rules

- Homepage banner: `HeroV2.astro` with the particle visual (`visuals/HeroParticles.astro`).
- Four-colour mark: the small blue/yellow/red/green bar before each section label (`.eyebrow::before` in `global.css`, `--brand-bar`). Card icons (and their hover edge) and the reading-progress line under the header also use the four logo colours. Everything else is purple.

- Bottom CTA (`CTASection.astro`): message and points on the left, the page's product screens on the right. It is the same purple on every page, and all primary buttons use `--cta` in `global.css` (SellNexx purple).
- The second section of each page (directly after the banner) keeps a left-text / right-visual layout. Every other section heading (except the banners and the bottom CTA) is centred, as is its description. From 1024px up the heading stays on one line: `.fit-line` plus `fitHeadings()` in `interactions.ts` shrink the font slightly if a heading would otherwise wrap. Below 1024px headings wrap normally.
- Homepage portfolio: live products use `ProductSpotlight.astro` (large, with real screenshot and product logo); products in development use `ComingSoonStrip.astro`.
- Homepage banner (`HeroV2.astro`): a 3-line headline (`home.hero.titleLines`) and the SellNexx brand core. Its motion is deliberately calm: the mark assembles once on load, the brand words drift slowly, and the mark reacts only when hovered or clicked.
- Product banners (NettNexx, GuardNexx) set the headline one sentence per line, so it is always 3 lines. The size scales with the column (`stackLines` on `PageHero`). Product pages output breadcrumb structured data but no visible breadcrumb trail.
- Every section has 80px vertical padding (`--section`; 64px on phones under 640px).
- Section headings are 36px (`--fs-h2`, scaling down to 28px on small screens). Card titles are 20px, leads 18px and body text 16px. Only the banners (`--fs-h1`) go larger.

## Design options (themes and variations)

`src/data/site.ts` → `design`:

| Setting | Values | What it controls |
|---|---|---|
| `theme` | `'purple'` | Every page uses the homepage's Royal Purple theme. Product accents (NettNexx, GuardNexx, HRNexx) are mapped to purple shades too. Only the SellNexx logo's own four colours remain. Tokens live in `src/styles/global.css`. |
| `button` | `1` (default) · `2` | CTA button style on every page: 1 = solid purple pill, 2 = Press (ink border, hard offset shadow; presses in and turns ink on hover; secondary buttons match). |
| `showSwitcher` | `true` · `false` | Floating **Design options** panel for reviewers |

While `showSwitcher` is `true`, all variants are rendered and reviewers can switch between them (the choice is remembered in their browser). **Before launch:** set the chosen values and `showSwitcher: false` — only the chosen variants are then rendered, with a single H1.

## Images

- Integration logos (`public/images/integrations/`): sourced from the vendors' own sites and the Dashboard Icons and selfh.st icon collections. Shown only to identify supported integrations; trademarks belong to their owners. Replace them with official files from each vendor if you have them.

Real product screenshots from sellnexx.com live in `public/images/` as 800w and 1600w WebP (`src/data/screens.ts` holds alt text and sizes; `src/components/Screenshot.astro` renders them responsively).

- `public/netnexx-logo.svg` is the supplied NettNexx logo.
- `public/guardnexx-logo.svg` is the supplied GuardNexx logo.

## SEO & brand assets

- Canonical domain: `https://sellnexx.com` (`www` redirects there). Set in `astro.config.mjs` and `src/data/site.ts`.
- Every page has its own title (≤ ~60 chars), meta description (≤ 160), canonical URL, Open Graph + Twitter tags, and JSON-LD (Organization on all pages; WebSite, SoftwareApplication, AboutPage, ContactPage and BreadcrumbList where relevant). 404 is `noindex`.
- `sitemap-index.xml` is generated on build; `robots.txt` points to it.
- Favicons: `favicon.ico`, `favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`.
- Social share images (1200×630) in `public/og/`: `sellnexx-enterprise-it-software.png` (home + default), `nettnexx-self-hosted-network-operations.png`, `guardnexx-device-identity-data-protection.png`, `hrnexx-workforce-management.png`, `about-sellnexx.png`, `contact-sellnexx.png`.
- Image files use descriptive names (e.g. `nettnexx-network-monitoring-dashboard-800.webp`) and every image has alt text and width/height.
- Regenerate icons and share images with `node scripts/generate-brand-assets.cjs`.

## Before launch

1. **Domain**: set `site` in `astro.config.mjs` and `url` in `src/data/site.ts` (currently `https://sellnexx.com`). Also update `public/robots.txt`.
2. **Forms**: contact and waitlist forms post to the SellNexx Google Sheet through the Google Apps Script URL in `formEndpoint` (`src/data/site.ts`), using the same fields as the old demo form (`fullName`, `workEmail`, `companyName`, `product`, `notes`).
3. **Remaining placeholder**: only the HRNexx visual (`Placeholder` in `hrnexx.astro`) still needs a real illustration.
4. **Design options**: choose the principle-section and CTA variations in `src/data/site.ts` and set `showSwitcher: false`.
5. **Integrations list** (`src/data/netnexx.ts`) and **implementation timelines** (`src/data/guardnexx.ts`): confirm they match what you support today.

## Content rules followed

- No invented testimonials, customer logos, awards, certifications or metrics.
- Product screenshots are the real ones from sellnexx.com.
- No GuardNexx prices are published; the page links to "Request Pricing".
- The compliance section says the workflows are *designed around* DPDP, GDPR and CCPA, with a note that this is not a certification.

## Hosting

**GitHub Pages (current):** `.github/workflows/deploy.yml` builds the site and deploys `dist/` on every push to `main`. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (one-time). The custom domain comes from `public/CNAME` (`sellnexx.com`).

Uses `build.format: 'file'`, so routes come out as `netnexx.html` and so on. Static hosts with clean URLs (Netlify, Vercel, Cloudflare Pages) serve these at `/netnexx`. On nginx, use `try_files $uri $uri.html $uri/ =404;`.

## Accessibility and motion

- Semantic landmarks, a skip link, one H1 per page and correct heading order.
- Keyboard-operable menus (Escape closes them), tabs that switch with the arrow keys, and an accessible form with inline errors.
- All animation turns off under `prefers-reduced-motion`. Looping animations pause when they scroll off-screen. Pointer effects (spotlight, magnetic buttons, tilt, parallax) only run on devices with a fine pointer such as a mouse.
- Content stays fully visible without JavaScript.
