# Revised MSA services and monthly packages

Source branch: `feat/msa-services-packages`, based on the previous financial-comparison review. The owner reviewed and approved production deployment; see [DEPLOYMENT.md](DEPLOYMENT.md) for the successful rollout. The refined comparison layout is retained. No domain or DNS changes were needed.

## Approved service fees

| Service | Fee | Period |
| --- | --- | --- |
| Monthly financial reporting | £199 | Monthly |
| Virtual bookkeeping | £149 | Monthly |
| Self Assessment services | £99–£299 | Per return |
| Virtual finance director | £299–£499 | Monthly |
| Business plans & financial forecasts | £199–£399 | Per project |

Copy includes the audiences and deliverables supplied by the owner. The new virtual finance director and business-plan pages are linked from the service catalog, pricing page, homepage and relevant audience page. Existing bookkeeping, Self Assessment and financial-reporting URLs are preserved. Payroll, VAT, company accounts, management/cash-flow planning and My Money remain accessible.

## Monthly packages

| Package | Monthly fee | Transaction allowance |
| --- | --- | --- |
| MSA Essential | £99 | Up to 50 |
| MSA Business | £199 | Up to 100 |
| MSA Growth | £349 | Up to 100, inherited from MSA Business |

Package feature lists follow the owner's specification. MSA Essential is a limited sole-trader bookkeeping package, not the old financial-reporting package. MSA Growth replaces the former Premium package; it includes Business's features plus the requested planning and advisory deliverables.

Payroll, tax returns, year-end accounts and complex VAT work are explicitly quoted separately. Extra transaction volume, historical corrections and catch-up work also require an agreed quote. Written quotes confirm total payable and any applicable VAT/software charges. No unconfirmed VAT status is asserted.

The website defines a transaction as one bank or card statement entry requiring processing. Confirm the counting method and scope in each engagement. Standalone bookkeeping at £149 includes a broader agreed reconciliation/reporting/VAT-preparation scope than Essential. Standalone reporting at £199 uses complete, reconciled records. The site explains these distinctions and avoids duplicate charges for services already included in a package.

## Pricing and enquiry consistency

`src/data/business-services.ts` holds the five service fees, audiences and deliverables. `src/data/pricing.ts` holds package names, fees, limits, exclusions and enquiry links. The old £30/£90 packages, £100 Self Assessment starting fee, hourly bookkeeping fees and fixed payroll/year-end/VAT guide prices have been removed from current website copy. Historical review archives remain unchanged as snapshots.

Package links select the proper service:

- Essential → Virtual bookkeeping.
- Business → Monthly financial reporting.
- Growth → Virtual finance director.

The form collects the preferred package and optional monthly transaction estimate. Estimates above the allowance produce an honest additional-quote message rather than blocking a quote enquiry or implying automatic fixed-fee approval. All values are included in the existing email draft to `contact@moxinadvisory.com`. No email is automatically sent and no submission provider was added.

Older contact links naming Bookkeeping, Self Assessment or the former monthly financial health service are mapped to the new service labels. Older package names map to the new named packages, with current prices clearly shown. Visitors can choose standalone work instead of a package. Changing to a non-package service disables the package/transaction fields.

## AI applications

The requested AI-assisted delivery ideas and service priorities are recorded in [DELIVERY-GUIDANCE.md](DELIVERY-GUIDANCE.md). They are not exposed as client-facing automation claims. No model integration, client-record upload or automated tax submission was introduced. Actual AI use with client records needs a separately approved provider, data handling arrangements and professional review workflow.

## Review and checks

See `pricing-1440.png` and `pricing-375.png`, plus homepage and new service-page screenshots. Download `review-preview.zip`, extract it, and open `index.html` in a normal browser. The ZIP uses relative page navigation and embedded scripts/fonts/CSS; it is a noindex review format and must not replace the production build.

Passed:

- 13 automated tests, including package fees/limits/exclusions, standalone fees, intended audiences, package-to-service mapping, legacy labels and email inclusion of transaction estimates.
- Astro type checks with zero errors, warnings or hints, and a successful static build of 18 pages.
- New pricing/enquiry suite: 14 representative pages at 375/768/1440, package prices and structured data, transaction warnings, backward-compatible enquiry links, email-draft content, local links, no horizontal overflow and no uncaught page errors.
- Existing site suite: 17 normal pages at those widths, all six dashboard months, package routing, PDF download, no-JavaScript content, native menu and mocked submission failure handling.
- axe-core A/AA checks on pricing, the two new service pages and package enquiry at mobile/desktop detected no violations. Some contrast cases remain for manual review; this is not an accessibility certification. Screenshots were visually reviewed.

No dependencies or lockfiles changed. The existing PDF and fictional financial dataset are unchanged. The contact system remains email-draft based, with no client records sent automatically.

Reproduce with `npm test`, `npm run check` and `npm run build`. Build reviews with `PUBLIC_INDEXING=false`; the managed environment also needs `ASTRO_TELEMETRY_DISABLED=1`. Run the built site and use `python3 scripts/check-msa-packages.py` for browser checks (Playwright/Chromium development tools required).

Regenerate this ZIP after a review build:

```text
python3 scripts/package-review-preview.py docs/msa-services-packages
```

A hosted review link still needs a configured HTTP preview portal. The current local port-3000 server is a test server and needs restarting after environment sleep. Review before publishing an ordinary domain-root build to `gh-pages`; preserve its CNAME and `.nojekyll`.
