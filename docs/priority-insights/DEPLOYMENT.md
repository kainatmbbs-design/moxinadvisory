# Seven-article production publication

Published Insights: https://moxinadvisory.com/insights/

- Application source: `b2cc714d8ab8ca59221ed4ad29c6d054adaa5bf2`, branch `feat/priority-insights-seven`.
- Previous publishing commit: `2a8bdb66e04f6569e9bca3bfb8b254c857fd0ef3`.
- Publishing commit: `2337e18f3fcf01064619a609d90c095c70d3864d`, branch `gh-pages`.
- GitHub Pages run #24: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/52542802154 . The actual run summary confirmed **Success**, the exact publishing SHA and a duration of **43 seconds**. The workflow listing was cached as Queued and was not used as the final status.

Four new guides and three expanded existing guides were published in one application release, together with four Insights categories. The two other existing articles remain available. No duplicate replacement URLs or invented offices were created. The sitemap has all 34 indexable URLs; the app privacy wrapper and analytics transport/custom 404 retain their existing noindex treatment.

The final production build used `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`. All 65 generated files were hash-compared with the isolated publishing checkout. Existing CNAME, .nojekyll and older hashed assets were preserved; no DNS changes were made. Analytics G-XS4043F1BR and cookie consent remain active, with a roughly 6 KB controller and the strict sandbox route allowlist.

Validation: seven article bodies of 1,272–1,752 words; 25 expense entries; five or six FAQs per priority guide; independent fictional-finance calculations; type checks with zero diagnostics; seven test files passed; 36 website pages, 1,225 local links and 34 sitemap URLs with zero errors/advisories; responsive/browser, accessibility and full analytics consent/privacy regression checks passed. Google requests were mocked in tests, so actual GA4 account receipt is not certified here.

Fresh current GOV.UK/HMRC verification remains incomplete because public source retrieval was blocked by the environment proxy. Official references and the exact claim checks are documented in FACT-REVIEW.md. CPA and ACA were supplied without awarding bodies/register evidence, so no qualification claims were published. Direct live-domain crawling and Google/AI indexing are not independently available from this environment. Publication success is based on the actual GitHub Pages run.

See REPORT.md for all published URLs, keywords, changes and manual actions. Future builds must use this branch or a successor containing it rather than the older main branch. Post-deployment documentation commits do not change the published application.
