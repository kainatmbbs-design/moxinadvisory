# Seven priority Insights articles: implementation report

Published 29 December 2026. GitHub Pages confirmed success for publishing commit 2337e18 (43 seconds); evidence is recorded in DEPLOYMENT.md. The pages use the existing premium navy, gold and white design and the active GA4 consent integration.

## Article and keyword map

| Article | Published/canonical URL | Target keyword | Change |
| --- | --- | --- | --- |
| Self Assessment Deadline 2027: What You Must Do Before 31 January | https://moxinadvisory.com/insights/self-assessment-records-checklist/ | Self Assessment deadline 2027 | Expanded existing URL |
| 25 Allowable Expenses Every Self-Employed Person Should Know About | https://moxinadvisory.com/insights/self-employed-allowable-expenses-uk/ | Self-employed allowable expenses UK | New page |
| Making Tax Digital 2027: Is Your Small Business Ready? | https://moxinadvisory.com/insights/making-tax-digital-records-software/ | Making Tax Digital 2027 | Expanded existing URL |
| How Much Does an Accountant Cost for a Small Business in 2027? | https://moxinadvisory.com/insights/small-business-accountant-fees-2027/ | Small business accountant fees UK | New page |
| My Restaurant Is Busy, So Why Am I Not Making Money? | https://moxinadvisory.com/insights/restaurant-profit-margin-sales-cash/ | Restaurant accounting services UK | Expanded existing URL |
| How to Find the Right Accountant in Bangor, Anglesey and North Wales | https://moxinadvisory.com/insights/accountant-bangor-anglesey-north-wales/ | Accountants in Bangor Gwynedd | New page |
| Monthly Financial Health Reports: Understand Your Profit, Cash Flow and Business Performance | https://moxinadvisory.com/insights/monthly-financial-health-reports/ | Monthly financial reporting for small businesses UK | New page |

## Completed improvements

- Completed all seven priority articles in a single source release. Three existing guides were expanded in place, and four new URLs were added. The existing £99 service-fee article and 13-week cash guide remain available, making nine Insights articles in total.
- Organised Insights into Taxation, Bookkeeping, Hospitality accounting and Business advisory, with accessible category navigation and one category placement per guide. No thin category/location doorway pages were introduced.
- Added concise answers, original practical examples, relevant FAQs, comparison tables and checklists. The expense guide contains exactly 25 qualified expense categories. Fictional restaurant/report data is explicitly labelled and independently checked.
- Resolved published fees from the existing pricing/service data. Package allowances, exclusions, separate services, quote/VAT/software assumptions and the absence of future price guarantees are clear.
- Added publication/update dates, organisation author links, unique SEO titles/descriptions, canonical URLs, Article schema with category/date metadata and visible/schema breadcrumbs. No unverifiable CPA/ACA credentials were added.
- Maintained existing service and contact routes, sample PDF, dashboard, My Money app promotion and enquiry prefill. Each priority article links to relevant services and includes quote/consultation routes and contact@moxinadvisory.com. The app is not represented as MTD-compatible tax filing software.
- Updated the sitemap automatically through the shared catalogue. robots.txt explicitly permits Googlebot, OAI-SearchBot and PerplexityBot while preserving general access. Allowing crawlers does not guarantee indexing, rankings or AI citations.
- Kept all editorial content in rendered HTML for search and answer extraction. The page-level analytics script no longer imports the full article catalogue; it remains about 6 KB and passes only static-path metadata to the independently validated sandbox route allowlist.
- Updated matching calendar items as covered so later work extends the existing guides instead of creating duplicates.

## Verification

The build and type checks passed with zero diagnostics, and seven test files passed. The static audit checked 36 website pages, 1,225 local links and all 34 indexable sitemap URLs with zero errors/advisories. See validation.json, seo-validation.json, ga4-validation.json and regression-validation.json for actual results. Checks cover the seven word counts, 25 expense entries, maths, all enquiry-service prefills, mobile/tablet/desktop layouts, metadata/schema/canonicals, category counts, local links, sitemap coverage, representative accessibility, analytics consent/withdrawal/privacy and existing site functionality. Google collection is mocked in tests; no test visits are sent to the real property.

The publication/update dates reflect the website releases. They are not claimed tax-source review dates or author-credential verification dates.

## Outstanding actions and limits

1. **Fresh GOV.UK/HMRC verification remains incomplete.** Official access returned proxy CONNECT 403. Read FACT-REVIEW.md for each claim/source requiring current verification, especially MTD thresholds/phases, exemptions/software requirements, annual-return penalties and expense restrictions. The articles cite official references but do not claim that live guidance was freshly retrieved. Verify current rules and individual notices before relying on the text for a client case.
2. **Professional credentials remain unverified.** The owner supplied CPA and ACA, then UK, without awarding bodies, membership numbers or public-register evidence. These details are required before publishing qualification suffixes, badges or a verified-professional byline. Current attribution uses the firm, without fabricated memberships, reviewer names, years of experience or practice status.
3. **Google/AI monitoring requires external accounts.** Inspect new and updated URLs in Search Console and request recrawling where useful. The existing sitemap URL remains valid. Monitor UK query/page performance and actual qualified enquiries; no search volumes, traffic estimates or ranking improvements have been invented.
4. **Analytics receipt remains an account-side check.** Use GA4 Realtime after accepting analytics on the live site. The environment cannot reach Google collection. Current contact forms open email drafts, and consultation clicks request a conversation; they are not falsely counted as confirmed delivery or completed bookings.
5. **Maintain dated content.** Review the January deadline article after 31 January 2027 and the MTD guidance when official rules change. Use the existing guide URLs rather than creating annual near-duplicates. Check the central pricing source and quote scope before representing a future fee as fixed.
6. **Hosting observations are limited.** Local production-output checks and the GitHub Pages run verify build/publication; direct live-domain crawling, external-source availability, field Core Web Vitals and AI ingestion are not independently certified here.

Future builds must use feat/priority-insights-seven or a successor containing it. The older main branch does not include the preceding approved website, SEO, analytics and article updates.
