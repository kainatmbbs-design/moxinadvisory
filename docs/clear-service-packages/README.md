# Cleaner homepage and detailed service packages

Source branch: `feat/clear-service-packages`. This implements the owner's request to remove package details from the front page and place bold, clear package information on the appropriate service pages. The owner approved publication; [DEPLOYMENT.md](DEPLOYMENT.md) records the successful production rollout.

## Homepage

- Removed package lists, package names/prices, transaction breakdowns and standalone-fee messages from all five homepage service cards.
- Removed the separate three-price package strip.
- Removed the reporting teaser's fee text, leaving a service overview and a link to its options.
- Replaced the price strip with a short invitation to explore the services.
- Existing branding, hero, service links, testimonials, contact methods, WhatsApp and other sections are preserved.

The rendered homepage contains no package names, currency amounts or package breakdowns. Old homepage-only package styles were removed as well; the details are not merely hidden with CSS.

## Service pages

A new shared `ServicePackages.astro` component renders bold package names, agreed prices, audience, inclusions, transaction allowances and enquiry buttons.

- Bookkeeping: MSA Essential, MSA Business and MSA Premium, plus the existing separately scoped £149/month bookkeeping service.
- Reporting: MSA Business and MSA Premium, plus the existing £199/month reporting service. Essential is not incorrectly presented as including reporting.
- Virtual finance director: MSA Premium with all inherited Business inclusions stated, plus the existing £299–£499 monthly standalone scope. The single-package layout uses two columns on desktop and stacks on mobile.
- Self Assessment: a bold **Self Assessment Return** service package, £99–£299 per return, showing its existing approved deliverables. No fictional monthly tax tier is invented.
- Business plans: a bold **Business Plan & Financial Forecast Package**, £199–£399 per project, with its existing five deliverables. Premium is linked only as related ongoing forecasting support; the full business-plan project remains separate.
- VAT, payroll and annual accounts/tax: separately quoted service options with their existing deliverables, not invented monthly inclusions or fees.
- Existing management/cash-flow planning: relevant monthly packages plus a tailored service quote.

The detailed monthly package fees remain exactly £94.05 / £189.05 / £331.55, with the existing 50 / 100 / 100 transaction limits and exclusions. The central pricing comparison remains available. Existing service URLs, the original reporting page's `#monthly-packages` anchor, package selection, contact routing, sample PDF, dashboard and My Money integration are preserved.

Repeated inclusions were removed from the generic introductory text so each service's deliverables are grouped with its relevant option. The helper in `src/data/service-packages.ts` reuses the approved central data and expands Premium's inherited Business features without duplicating the transaction allowance.

## Review

- `home-services-1440.png` / `home-services-375.png`: the cleaned homepage service cards.
- `bookkeeping-1440.png` / `bookkeeping-375.png`: detailed monthly packages and standalone bookkeeping option.
- Reporting, virtual finance director, Self Assessment and business-plan desktop/mobile previews are included.
- `review-preview.zip`: extract it and open `index.html` in a normal browser. This is a noindex offline review export, not production output.

## Validation

- Astro check: zero errors, warnings or hints.
- 19 unit tests passed, including service-specific package eligibility, one-off fees/deliverables and Premium's inherited features.
- Static review build: 18 pages.
- Chromium checks at 375, 768 and 1440 widths: no homepage package names/prices/breakdowns, all nine service-page package sections, bold names, correct options and inclusions, package and standalone enquiry routing, central pricing preserved, original anchors/internal links resolve, no horizontal overflow or uncaught page errors.
- axe-core A/AA checks on the homepage and representative service pages at mobile/desktop: no detected violations. Some colour-contrast cases remain for manual review; this is not a full accessibility certification. Layout screenshots were visually reviewed.

No new prices, transaction limits, client claims, provider integrations, dependencies or lockfile changes. No messages were sent while testing.

Reproduce using `npm test`, `npm run check` and a build with `PUBLIC_INDEXING=false`. Run the built site on port 3000 and `python3 scripts/check-clear-service-packages.py` using the existing Playwright/Chromium development tools. Refresh the ZIP with `python3 scripts/package-review-preview.py docs/clear-service-packages`. Expanded offline files are ignored by Git and excluded from source type checking.

A hosted private preview still requires a configured HTTP preview portal. The local test server needs restarting after environment sleep. Review before publishing an ordinary domain-root build to `gh-pages`, preserving CNAME and `.nojekyll`.
