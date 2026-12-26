# Monthly Financial Health Reports & Business Advisory

Implemented on `feat/monthly-financial-health` from `design/navy-gold-rebuild` (`54f33b9`), the latest editable source corresponding to the deployed `gh-pages` site (`e6f6ff7`). Main still contains the original React draft and is not the application's source branch.

## Review before production deployment

The initial review did not change production. The owner subsequently approved publication; see [DEPLOYMENT.md](DEPLOYMENT.md) for the successful production rollout. The retained review build uses `PUBLIC_INDEXING=false` and preserves the production canonical origin. No DNS, CNAME, production branch or deployment workflow was modified.

- Download `review-preview.zip`, extract the whole ZIP, and open `index.html` in a normal browser. No Node installation or commands should be needed. The export uses relative `.html` navigation, embedded scripts and embedded font/CSS resources so package enquiries and dashboard selection can be reviewed separately from production.
- The new service is at `services/monthly-financial-health-reports-business-advisory/index.html` inside the ZIP.
- Screenshots show the new page and dashboard at 375px, 768px and 1440px, plus the homepage and package enquiry on mobile.
- The sample PDF is in `public/reports/moxin-sterling-sample-financial-health-report.pdf` in the source, or `reports/` inside the ZIP.
- Direct `file://` browser launch is blocked by policy in this managed Chromium. The exported files were instead checked over HTTP for relative navigation, embedded resources and interactive behaviour; opening the ZIP on the owner's computer remains a handover check.

The local review server runs on `0.0.0.0:3000` serving `dist`. There is no configured HTTP preview portal in this environment. To obtain an authenticated hosted review link, add HTTP Preview port 3000 in Edit Environment and choose Apply to this chat. The platform restart helper is unavailable on this machine; the review server needs a manual restart after sleep:

```text
python3 -m http.server 3000 --bind 0.0.0.0 --directory dist
```

## Implementation

- Added a homepage section, the dedicated service, an entry in the existing services list, a footer link, a related link from the existing management accounts page, and a monthly package section on the existing pricing page.
- Existing service URLs, navigation items, pricing offers, images, social links, WhatsApp and My Money privacy integration remain in place. No new testimonials or client performance claims were added.
- Nine reporting areas and a six-month fictional dashboard use lightweight SVG and TypeScript. The month selector updates all KPIs, trend series, expense bars, comparisons, management commentary and recommendations.
- `src/data/financial-demo.json` is the shared source for demonstration figures and the PDF. Gross profit = revenue minus cost of sales; operating profit = gross profit minus operating expenses; operating margin = operating profit divided by revenue. Customer invoices include overdue amounts; supplier balances and cash are separate balance measures.
- `src/data/financial-health.ts` holds the service route and monthly packages. All prices and scope come from the brief. Quotes confirm total payable and any applicable VAT/software charges. No unconfirmed VAT status is asserted.
- Existing service catalog entries still generate their existing pages. The dedicated new route is excluded from the generic dynamic route to prevent duplication.
- Unique title/description, production canonical URL, Service/OfferCatalog structured data and the existing data-driven sitemap include the new service. Production indexing behaviour is unchanged; the review build is deliberately noindex.

## Enquiries and required configuration

Enquiries use the existing email-draft adapter addressed to `contact@moxinadvisory.com`. There is no confirmed server-side submission provider configured in the source. Nothing is automatically sent by the website.

The new service's contact flow requires full name, business name, email, business type, preferred package and additional requirements. Package buttons preselect the correct service and plan. Sample-report requests prepare a relevant message. Ordinary service enquiries retain their existing behaviour, including optional business name.

If a managed endpoint is configured later, the existing `PUBLIC_FORM_ENDPOINT` adapter expects JSON `{ "ok": true }` only after actual acceptance. Adapt it to the approved provider's real contract and field allowlist (including `package`), enforce server validation, rate limits and spam handling, update privacy, and test actual delivery before enabling it. Tests of mocked requests do not establish delivery to the mailbox. No credentials are needed for the current email-draft mode.

## Validation

Passed:

- `npm ci` using the existing lockfile; no dependencies or lockfile changes.
- `npm test`: six individual tests, including existing enquiry tests and new financial reconciliation, commentary, package routing and package email tests.
- `npm run check`: zero errors, warnings or hints.
- `PUBLIC_INDEXING=false npm run build`: 16 HTML pages, plus robots and sitemap.
- Chromium: 15 normal routes at 375/768/1440 widths; no page overflow or uncaught page errors. All local links and fragment IDs resolve.
- All six dashboard months, January's no-prior-month case, comparison figures, PDF download and structured offer prices.
- Premium preselection, required reporting fields, email draft content, preserved text on a mocked provider rejection, sample request prefill and switching back to a legacy service.
- No-JavaScript navigation, June summary, all-month data table and report download.
- axe-core A/AA checks on the new service and conditional contact form at mobile and desktop: no detected violations after increasing existing footer contact touch targets. Some colour-contrast cases remain marked for manual review by axe; this is not a WCAG certification. New layouts were visually reviewed.
- Three-page PDF rendered and checked for page breaks, totals, calculations and readable embedded typography. It is selectable-text PDF; it is not a fully tagged accessible PDF. The equivalent figures, commentary and actions are available in HTML.

No Lighthouse score is claimed. No live-domain fetch was possible because the environment blocks that hostname. The current live site was inspected through its deployed Git branch, and the review site was exercised locally.

## Reproduce or maintain

```text
npm ci
npm test
npm run check
npm run build
```

For review builds set `PUBLIC_INDEXING=false` in the process or local `.env`. In this managed environment also use `ASTRO_TELEMETRY_DISABLED=1`.

To refresh the PDF after changing fictional data, run `python3 scripts/generate-sample-report.py` with ReportLab installed. It embeds system Open Sans fonts when available and otherwise uses the standard PDF Helvetica fonts. ReportLab and PDF font handling are development tools, not website runtime dependencies. The generated PDF is committed, so normal Node builds do not require Python. Recheck page breaks if changing report content or fonts.

Run the browser regression suite against the built site with `SITE_TEST_URL` set to its origin:

```text
python3 scripts/check-monthly-financial-health.py
```

It requires Playwright/Chromium as development tools. `python3 scripts/package-review-preview.py` packages an existing noindex `dist` build into the downloadable ZIP. Do not copy the offline export onto the production publishing branch; it is specifically a local review format.

After the owner approves review, generate an ordinary domain-root production build from this feature branch and update `gh-pages`, preserving its CNAME and `.nojekyll`. Do not replace production with the stale main branch. Recheck the domain, navigation, PDF and enquiry paths after deployment.
