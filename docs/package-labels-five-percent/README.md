# Package labels and 5% lower monthly prices

Review branch: `feat/package-labels-five-percent`. This implements the owner's request to mention Essential, Business and Premium alongside relevant services and lower package prices by 5%. The owner approved deployment; [DEPLOYMENT.md](DEPLOYMENT.md) records the successful production rollout.

| Package | Previous monthly fee | Revised monthly fee | Included transaction allowance |
| --- | --- | --- | --- |
| MSA Essential | £99 | £94.05 | Up to 50 |
| MSA Business | £199 | £189.05 | Up to 100 |
| MSA Premium (formerly Growth) | £349 | £331.55 | Up to 100 |

The reduction is exact, not rounded to whole pounds. It is applied once to the previous package fee in `src/data/pricing.ts`, which supplies the displayed amounts, enquiries and structured data. Public copy describes a 5% reduction without inventing an offer expiry date. Standalone service fees, package scope, transaction limits and separately quoted work are unchanged.

## Package associations

The homepage, core-service summaries and individual service pages now identify the applicable packages and fees.

- Bookkeeping: Essential, Business and Premium, subject to their defined transaction allowances and scope.
- Monthly reporting: Business and Premium. Essential is explicitly bookkeeping only.
- Virtual finance director: Premium is shown as a related package with a defined reporting/advisory scope; standalone director support remains separately scoped.
- Self Assessment, payroll and year-end accounts/tax: quoted separately from the monthly packages.
- Business plans: the full business plan/three-year forecast project is separate. Premium is shown only as related ongoing budgeting/forecasting support.
- VAT: submissions and complex VAT work are separately quoted; no package filing entitlement is invented.

The former `MSA Growth` enquiry parameter maps to `MSA Premium`, showing the current fee. Older short Premium links still work. Standalone service prices were not reduced because the requested reduction referred to the monthly packages.

## Review

See pricing, services, homepage and bookkeeping screenshots at desktop and mobile sizes. The ZIP is a noindex offline review export: extract it and open `index.html` in a normal browser. Do not publish this offline export as the production site.

## Validation

- 16 automated tests passed: exact 5% arithmetic, two-decimal currency display, unchanged transaction limits and standalone fees, correct service associations and legacy Growth/Premium links, plus existing financial and enquiry checks.
- Astro check: zero errors, warnings or hints. Static review build: 18 pages.
- Browser checks at 375/768/1440: all service-page package labels, pricing cards, structured offer data, selected enquiry prices, legacy Growth link, separately quoted tax/project work, and no horizontal overflow or page errors.
- Automated A/AA checks on pricing, service and enquiry layouts detected no violations. Some contrast cases require manual review; this is not a full accessibility certification. Screenshots were visually inspected.

Existing data, dashboard, PDF, app privacy integration and contact methods are retained. No email was sent during testing. No dependencies or lockfile changes.

To maintain: build the app with the existing npm commands; reviews use `PUBLIC_INDEXING=false`. Run `npm test`, `npm run check`, `python3 scripts/check-package-reduction.py` against the built local site, and `python3 scripts/package-review-preview.py docs/package-labels-five-percent` to refresh the ZIP. Browser checks require the existing development Playwright/Chromium tools.
