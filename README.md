# Cove & Louvre Shading — coastal blinds, sheers and shutters

A static Next.js website for a window-furnishings studio that measures, supplies and installs roller
blinds, sheer curtains and plantation shutters. Visitors compare the three side by side, browse a
fabric and finish guide, learn how the free measure-and-quote visit works, and send a
measure-and-quote enquiry. The business, contact details and address are fictitious sample content.

The design is a "window schedule and swatch book": draughting sheets with title blocks and dimension
lines, pinked linen swatches on a brass screw post, and late-afternoon light falling through louvres
onto timber floors. Type is Young Serif (display), Instrument Sans (body) and IBM Plex Mono
(annotations), all self-hosted from `@fontsource` under the SIL Open Font License. The five main pages
and the home-page Light Test Window use generated coastal photographs with matching light and dark
compositions in `public/images/`. Technical drawings, swatches and the shopfront use inline SVG
drawn for this site.

Local development needs Node 24 or later: run `npm ci`, then `npm run dev`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Bay-window hero, the Light Test Window, the swatch fan, the room plan, the measure steps and the showroom |
| `/compare/` | Static Light Test Window triptych, the window schedule (comparison table) and a spec sheet per family |
| `/fabrics/` | Opacity ladder, openness loupes, the filterable swatch rail, shutter finishes and salt-air care |
| `/measure-and-quote/` | The five steps, how to measure, what's on the quote, where we measure and FAQs |
| `/contact/` | Measure-and-quote enquiry (hosted form or email), message checklist, hours and map |
| `/404.html` | "This page is behind the blind." |

## Where to edit

| What you want to change | File and field |
| --- | --- |
| Business name | `site.config.json` → `name` (header, footer, title, metadata, structured data and the shopfront fascia all read it) |
| Meta description | `site.config.json` → `description` |
| Email, phone, showroom address, "Find us" sentence, service area, hours | `content/business.ts` → `publicEmail`, `publicPhone`, `showroomAddress`, `findUs`, `serviceArea`, `openingSchedule` (blank optional values hide the corresponding details) |
| Time zone for open-now and today's hours | `site.config.json` → `timeZone` |
| Products: prices, lead times, availability, ratings, rooms | `content/products.ts` → `products` |
| Product family names, summaries, schedule "Operation" row | `content/products.ts` → `families` |
| Fabrics: stock, colourways, care | `content/fabrics.ts` → `fabrics` |
| Shutter paint finishes | `content/fabrics.ts` → `shutterFinishes` |
| Rating, opacity and child-safety labels | `content/products.ts` → `ratingLabels`, `childSafetyLabels`; `content/fabrics.ts` → `opacityLabels` |
| Guide-price note | `components/price-note.tsx` |
| Home headline and introduction | `content/business.ts` → `headline`, `introduction` (one plain string each; the last word of the headline is set in italic automatically) |
| Hero and Light Test Window photographs | `public/images/` → matching `-light.webp` and `-dark.webp` files per scene |
| Home room tags | `app/page.tsx` → `RoomPlan rooms` (`name`, `hint`, position) |
| Page copy, headings, FAQs, checklist, calls to action | the route's `app/**/page.tsx`, in page order |
| Compare field labels ("Lead time", "NOT TAKING ORDERS"…) | `app/compare/page.tsx` → `specLabels` and the `WindowSchedule labels` |
| Swatch-rail filter labels | `app/fabrics/page.tsx` → `FabricRail labels` |
| Navigation | `components/site-header.tsx` (`nav`) and `components/site-footer.tsx` |
| Colours, textures and fonts | `app/tailwind.input.css` (light, media-dark and explicit-dark token blocks) and `app/layout.tsx` (font imports) |
| Structured data (HomeGoodsStore) | `lib/structured-data.ts`, derived from `content/` |

Family values on the window schedule — rating ranges, the lowest "from" price, the shortest–longest
lead time, the largest size — are derived from the products in `lib/catalogue.ts`, so you only edit
products. `npm test` validates the catalogue and names the item to fix: duplicate or non-URL-safe
IDs, ratings outside 1–5, non-positive prices or sizes, lead-time ranges the wrong way round, fabrics
pointing at unknown or shutter products, finishes pointing at non-shutter products, `opennessPct` on a
non-sunscreen fabric, unavailable products or out-of-stock fabrics without a note, and products with
no fabric or finish.

Keep the labelled lines in `showroomAddress` in order: Street, Locality, Region, Postcode, Country.
Region and Postcode can have empty values. `openingSchedule` accepts entries such as
`Tu-Fr 09:00–17:00; Sa 09:00–14:00`. Omit a day to mark it closed, or leave the entire string blank
to hide the opening hours.

### Common edits

- **A fabric is back in stock:** in `content/fabrics.ts`, set `seafoam-voile`'s `inStock: true` and
  delete its `stockNote`. Its tag on Fabrics changes to "In stock" and it's still counted under the
  Sheer filter.
- **A product is taking orders again:** in `content/products.ts`, set `shutter-aluminium-89`'s
  `available: true` and delete its `note`. The hatched overlay and "NOT TAKING ORDERS" stamp disappear
  from Compare.
- **A price changes:** edit `guidePriceFrom` (whole dollars, installed, for a 1200 × 1500 mm window).
  The product row, the Light Test Window list, the family "from" price on the schedule and the
  structured-data offers all update.

## Behaviour

- **Light Test Window** (`components/light-test-window.tsx`): family tabs are a radio group that swaps
  the fitted window and rating panel with CSS `:checked`, so it works without JavaScript at half open.
  With JavaScript the tilt-rod slider lowers the roller, draws the sheer or closes the louvres, and the
  floor light pattern follows. Arrow keys work on both controls, and transitions stop under reduced
  motion. When replacing the room photographs, match the position of the glass and floor in both
  files, then update `.light-test-glass` and `.light-test-sun` in `app/tailwind.input.css` to align the
  overlays. Compare shows a static illustrated triptych.
- **Swatch rail** (`components/fabric-rail.tsx`): opacity chips and a wet-areas toggle, an `aria-live`
  count and the filter mirrored in the URL (`/fabrics/#rail?opacity=sheer&wet=1`). Without JavaScript,
  every fabric is shown grouped under its opacity. Each card's anchor is its fabric ID.
- **Room plan** (`components/room-plan.tsx`): from 768px with JavaScript, room tags open callouts on the
  plan; otherwise each room is a `<details>` list.
- **Open now and today's hours** (`components/open-badge.tsx`, `components/hours-table.tsx`): computed in
  the browser in the configured time zone and refreshed every minute. Static output says "See showroom hours".
  Same-day intervals only; overnight hours fail validation.
- **Contact** uses full-document navigation in and out, renders the hosted Jamstacks form only when a
  site ID is configured, and always shows the email with a copy button. Measures, quotes and installs
  are always worded as enquiries.

## Public configuration

```json
{
  "name": "Business name",
  "description": "Public description",
  "domain": "next-business-minimal.jamstacks.net",
  "timeZone": "America/New_York",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

The starter itself leaves domain/timeZone unset. Gallery templates use their folder name plus
`.jamstacks.net`; customers replace the demo domain with their own. Do not invent canonical URLs when
the deployed address is unknown.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover config/provisioner compatibility, embed state, content rules, optional opening hours,
and structured-data escaping. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. To publish a gallery template, create [its manifest](jamstacks/README.md) and capture
genuine screenshots before running its separate publishing test:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-type-style --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

`public/og.png` is a text-free crop of the bay-window art, so it suits any business using this design. `app/icon.svg` is the louvred-window mark.
