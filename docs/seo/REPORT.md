# UK SEO audit and implementation report

Prepared 28 December 2026 for Moxin Sterling Advisory, https://moxinadvisory.com.

The owner reports that Search Console is verified, the sitemap submitted and the homepage has passed Google's live inspection. Those account-side results were not independently accessible here. This audit covers the actual Astro source and generated production build. Live public-site crawling, current GOV.UK retrieval, competitor research, Google indexing/field Core Web Vitals and search-performance data remain limited by network/account access. It does not claim a ranking improvement or a complete live SERP audit.

## Implemented

- Preserved the navy/gold/white branding, logo, existing routes, package prices, contact channels, fictional financial dashboard, downloadable sample PDF and app privacy route. Work is on `feat/uk-seo-conversion`, based on the previously deployed source.
- Six new commercial landing pages, with distinct content and intent. Expanded five existing priority pages, including the financial health reporting page. No duplicate URL was created for an established service merely to insert another keyword.
- Self Assessment from £99 with £99–£299 scope/eligibility, the standard 31 January 2027 online deadline for 2025/26, documents, preparation/review/authorised submission process, self-employed and rental-income coverage, expense discussion, useful FAQs and consultation/enquiry links.
- Unique page titles, descriptions and H1s; contextual internal links; visible breadcrumbs and BreadcrumbList JSON-LD; AccountingService/Organization JSON-LD and Service entities; retained priced offers and the package offer catalogue. No fabricated review ratings or credentials were added to schema. FAQs are useful visible content; no Google FAQ rich result is promised.
- Production canonicals use HTTPS and the existing non-www domain. The sitemap covers all 29 indexable pages. The app privacy wrapper and custom 404 retain noindex. robots.txt allows the production site and identifies the sitemap. No new Google verification token or DNS record was invented.
- One regional page covers the actual Bangor/Gwynedd base and remote support for Anglesey, North Wales, Chester and the UK. It explicitly does not claim other physical offices or automatic walk-in availability.
- An insights hub and four original guides establish starting points around Self Assessment records, restaurant performance, cash forecasts and MTD record/software readiness. A 26-item editorial calendar covers the next 90 days; planned articles are not automatically published.
- A My Money app landing page and context-relevant promotions link to the exact supplied Android listing. Offline expense tracking, budgeting and no required bank connections are user-provided product features, not independently tested app functionality. No claim of MTD compatibility or automatic tax filing was added.
- Consultation requests use the existing contact route, email, phone or WhatsApp. No appointment is represented as booked. All service enquiry links select a valid service. The form remains an explicitly labelled email-draft workflow until an approved endpoint is configured; it does not falsely claim direct delivery.
- GA4 integration is prepared but disabled because no measurement ID exists. When configured, basic opt-in consent prevents the Google loader before permission; Reject and withdrawal are supported. Contact intent and confirmed form-service acceptance are separate event types, with no form text or query parameters passed by the custom events.
- Critical local fonts are preloaded, fonts retain swap rendering, the existing responsive WebP images/dimensions/lazy loading are preserved, and social sharing now references the approximately 40 KB social image instead of the approximately 1.5 MB original logo. No heavyweight charting dependency or unnecessary animation was added.

## Priority page and keyword map

| Status | URL | Main keyword intent |
| --- | --- | --- |
| Expanded | https://moxinadvisory.com/services/self-assessment/ | Self Assessment tax returns from £99 |
| New | https://moxinadvisory.com/services/small-business-accounting/ | small business accounting UK |
| New | https://moxinadvisory.com/services/sole-trader-accounting/ | sole trader accounting UK |
| New | https://moxinadvisory.com/services/restaurant-takeaway-accounting/ | restaurant and takeaway accountant |
| Expanded | https://moxinadvisory.com/services/bookkeeping/ | virtual bookkeeping services UK |
| Expanded | https://moxinadvisory.com/services/vat/ | VAT return services |
| Expanded | https://moxinadvisory.com/services/payroll/ | payroll services for small employers |
| New | https://moxinadvisory.com/services/limited-company-accounting/ | limited company accounting UK |
| New | https://moxinadvisory.com/services/monthly-management-accounts/ | monthly management accounts UK |
| Expanded | https://moxinadvisory.com/services/monthly-financial-health-reports-business-advisory/ | financial health reports for small businesses |
| New | https://moxinadvisory.com/services/cash-flow-forecasting-business-advisory/ | cash flow forecasting and business advisory |
| New | https://moxinadvisory.com/areas-we-serve/ | Bangor, Gwynedd, Anglesey, North Wales and Chester accounting support |
| New | https://moxinadvisory.com/my-money/ | My Money Android expense tracking and budgeting |
| New | https://moxinadvisory.com/insights/ | practical UK small business accounting guides |

New guide URLs:

- https://moxinadvisory.com/insights/self-assessment-records-checklist/
- https://moxinadvisory.com/insights/restaurant-profit-margin-sales-cash/
- https://moxinadvisory.com/insights/cash-flow-forecast-first-13-weeks/
- https://moxinadvisory.com/insights/making-tax-digital-records-software/

The existing annual-accounts/Corporation Tax, management-accounts/cash-flow overview, virtual finance director and business-plan routes remain valid. Search engines choose rankings and snippets; target keywords are not measured search-volume or ranking estimates.

## Validation evidence

The production build and `npm run check` passed with zero diagnostics, and `npm test` passed all six existing test files. See `technical-validation.json`, `browser-validation.json` and `analytics-validation.json` for the actual results. The technical validator checked 31 pages and 995 local anchor destinations/fragments, with zero errors or metadata-length advisories, and verified sitemap/indexing agreement for all 29 indexable URLs. It also checks canonicals, headings and structured-data JSON. Browser validation covers all 31 generated HTML pages at 375, 768 and 1440 pixels, navigation, service prefill, FAQ keyboard behaviour, no-JavaScript fallbacks, email drafts, the dashboard and sample PDF. Automated accessibility checks cover seven representative production templates and the analytics choice panel in a separate test build; they do not replace a full manual accessibility review.

Local LCP/CLS observations are unthrottled laboratory checks, not CrUX/real-user Core Web Vitals or a mobile-network performance guarantee. INP is not established by these observations. Review Search Console's Core Web Vitals and PageSpeed Insights after real users and the required sample are available.

## Remaining actions and limits

1. **Current-source verification:** direct GOV.UK access returned proxy CONNECT 403. The deadline and general expense/record guidance are linked to official sources, but a fresh current-source check was not completed. Confirm the standard 2025/26 online deadline and any individual HMRC notices, plus the expense/property/MTD guidance, before relying on the text for individual advice. No unverified tax rates, MTD thresholds or claimed HMRC accreditation were introduced. Source URLs are listed in `SOURCE-VERIFICATION.md`.
2. **Competitors and search data:** live competitor/SERP inspection and keyword-volume data were unavailable. `COMPETITOR-AND-KEYWORD-STRATEGY.md` separates observed project gaps from research candidates and hypotheses. Grant public web research access and/or provide Search Console exports to complete this part with actual evidence.
3. **Analytics:** create a GA4 property/web stream and provide the actual G-… ID. Follow `ANALYTICS.md`, including disabling Enhanced Measurement and reviewing privacy/provider settings before activation. No ID or tracking was invented or enabled.
4. **Contact delivery:** direct form submissions need an approved provider and tested secure endpoint. Current forms open a draft in the visitor's email app. Phone/email/WhatsApp remain available. A calendar booking service needs an actual provider/link before automatic scheduling can be added.
5. **Privacy and trust:** confirm the legal controller, correspondence retention, lawful basis and provider/transfer details for the business's actual practice. Verify consent and current accuracy for the existing owner-supplied testimonials. Supply evidence and permission before adding qualifications, memberships or quantified experience. No new unsupported claims were added.
6. **App privacy:** the existing privacy wrapper still links to the original external app policy. Its availability/content could not be checked. Confirm that it is current and reachable from the store listing. App promotion does not change or replace that policy.
7. **Search Console:** inspect the six new service URLs, the regional/app pages and insights. The existing submitted `/sitemap.xml` updates at the same address; request recrawling where appropriate. Check actual indexed/canonical status rather than assuming the build guarantees indexing. Record a baseline and review qualified enquiries weekly.
8. **Local search:** review genuine Google Business Profile eligibility and accurate business details. Do not create unstaffed/virtual branch offices. If eligible, use appropriate service-area/address visibility and request genuine client reviews without incentives or gating.
9. **Campaign maintenance:** review the 2025/26 campaign after 31 January 2027. Do not roll dates or tax years forward without source review. Keep package prices and scope synchronised with the central pricing data.
10. **Deployment verification:** see `DEPLOYMENT.md` for the publishing commit and GitHub Pages result. Live-domain crawling is blocked from this environment, so external redirects, headers, DNS and Google's indexing are not independently certified by local checks.

The website source branch, not the old `main`, contains this implementation and the preceding approved website updates. Future builds should use this branch or a merged successor. Do not deploy the older `main` source over this version accidentally.
