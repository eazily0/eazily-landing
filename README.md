# Eazily Landing

Public customer homepage for **https://eazily.online/**.

## What this is

A lightweight static site with named HTML sections, a shared design system,
and small JavaScript controllers. The generated `index.html` and `assets/` are
ready for static hosting. React, Tailwind, and a production Node server are not
required for this surface.

## Structure

```
index.html                       Generated, deployable homepage
src/index.html                   Document shell and section order
src/components/icon-sprite.html  Shared line-icon definitions
src/sections/                    Named semantic homepage sections
assets/css/tokens.css            Brand and design tokens
assets/css/base.css              Reset, typography, containers, focus
assets/css/components.css        Reusable buttons, cards, forms, navigation
assets/css/home.css              Homepage section compositions
assets/css/eazily-unslop.css     Colourful lower-page brand refresh and interactions
assets/css/first-screen.css      Client mockup header, hero, cards, and dormant stats band; loaded last
assets/js/main.js                Controller initialization
assets/js/site-navigation.js     Responsive menu and keyboard handling
assets/js/service-discovery.js   Search, filters, and result announcements
assets/js/waitlist-signup.js     Validated, server-confirmed launch signup
assets/search.js                 Reused search matching and category rules
assets/images/{hero,people,services}/  Approved PNGs and WebP derivatives
assets/images/image-manifest.json     Image provenance, dimensions, and sizes
assets/fonts/                    Self-hosted Manrope and licence
assets/config.js                 Browser-safe runtime config (git-ignored)
scripts/                        Assembly, asset preparation, and checks
db/                             Existing waitlist migration
DESIGN.md / PRODUCT.md           Visual system and product constraints
```

## Deploy (Hostinger shared hosting)

1. Create `assets/config.js` from `assets/config.example.js` and fill in your
   Supabase values (URL + publishable key). This file is git-ignored.
2. Open the **File Manager** for your website in hPanel.
3. Go to **`public_html`**.
4. Upload `index.html` and `assets/` into `public_html` (not authoring sources or tests).
5. Enable free SSL and force HTTPS in hPanel (Security → SSL).
6. Visit `https://eazily.online` to verify.

No build step is required to deploy the checked-in page. After editing a section,
run `python scripts/build-site.py` to regenerate `index.html`. Cloudflare asset
deployment uses `.assetsignore` to exclude authoring files.

## Supabase setup (one-time)

Apply `db/20261108_waitlist_signups.sql` to your Supabase project. It creates a
`waitlist_signups` table with row-level security: anonymous visitors can **only
insert** an email; nothing can be read or changed without elevated access.
Reach the list later through the Supabase dashboard or an elevated API.

## Related repositories (one repo per website)

| Repo | Site | Domain |
|---|---|---|
| `eazily-landing` | This homepage | `eazily.online` |
| `eazily-web` | Staff console | `admin.eazily.online` |
| `eazily-react` | Customer/partner app | Coming soon |

## Notes

- The waitlist form posts to your Supabase `waitlist_signups` table (via
  `assets/config.js`). Missing configuration or a failed request shows a recovery
  message; it never claims an email was saved without a successful response.
- Confirm `admin.eazily.online`, `partners@eazily.online`, and
  `contact@eazily.online` are configured before publishing.
- The previous `assets/styles.css`, `assets/homepage.css`, `assets/app.js`,
  and `assets/motion.js` remain as legacy files, but the new homepage does not
  load them. Existing working search rules were reused; no admin source was changed.

## Homepage checks

```powershell
python scripts/build-site.py
node scripts/search-test.cjs
node scripts/components-test.cjs
python scripts/site-integrity-test.py
python -m http.server 8765
```

Open `http://localhost:8765` to preview. Check the layout at 375, 768, 1024, and
1440 CSS pixels before deployment; automated integrity checks are not browser tests.
Service enquiries open email; the site does not claim to place bookings or
approve loans. App launch signups require the configured Supabase table.

## Working with the approved image pack

`Eazily_Website_Image_Pack` is the supplied artwork source, in the parent workspace.
Its descriptive filenames are preserved under `assets/images`. All 21 PNGs remain
available; the browser receives lighter WebP files where supported. The hero has a
separate mobile crop that keeps the phone and face visible.

To regenerate the derivatives, install Pillow in your Python environment and run
`python scripts/prepare-image-pack.py`. This does not edit the source pack.
Only rerun this script when artwork changes; it is not part of normal deployment.

The artwork is campaign illustration, not evidence of real staff identities,
customer endorsements, or fulfilled bookings. Product truth is in `PRODUCT.md`.

## Client mockup first screen

`first-screen.css` follows the supplied reference for the compact white header,
lavender hero, pill controls, static chips, and pastel service cards. The rest
of the homepage retains the existing sections and assets. `src/sections/` remains
the source of truth; `scripts/build-site.py` regenerates `index.html`.

Services uses native disclosure with keyboard and no-JavaScript behavior.
The customer login and download links both go to the coming-soon launch list.
The location selector lists only Bhopal. The original assurance content is kept
below the service catalogue.

`#platform-stats` is intentionally hidden. Its four figures are `<!-- REAL DATA -->`
markers, not the mockup's invented metrics. Keep it hidden until actual figures
and the source/definition of each metric have been approved.
See `docs/first-screen-implementation.md` for the control and claim inventory.
