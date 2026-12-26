# Approved deployment: cleaner homepage and detailed service packages

The owner reviewed and approved publication.

- Application source: `c9b73e81ff3bb11ca40aef48bedf5242fd24f4eb` on `feat/clear-service-packages`.
- Previous publishing commit: `7e476e570191bc47fabecbb293095301085b3e5e`.
- Production publishing commit: `64e64f0` on `gh-pages`.
- GitHub Pages run: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/51995358776 . GitHub confirmed **Success** for publishing commit `64e64f0`, including the deployment job (31 seconds total).

Built with `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`. All 18 pages and local links/assets, production indexing, the clean homepage and detailed service-package content were verified before pushing. The reviewed code already passed 19 unit tests, clean type checks, responsive service/enquiry checks and automated accessibility checks.

The homepage has no package names, prices or detailed breakdowns. Each service page has bold, service-appropriate package or standalone-service names, prices, inclusions and enquiry links. Package fees and scope are unchanged. The original reporting `#monthly-packages` link remains valid.

The current domain CNAME (`moxinadvisory.com`), `.nojekyll`, central pricing, dashboard, sample PDF, My Money privacy integration and contact methods were preserved. No DNS changes were made. The My Money privacy page and custom 404 retain noindex.

Direct live-domain checks are blocked by this environment. GitHub Pages is the deployment-status source; the owner should inspect the live page and refresh cached content if needed. Future application builds must use this feature branch or a successor containing these changes, not older main/design/package branches. Offline review ZIPs remain noindex exports and are not production deployment output.
