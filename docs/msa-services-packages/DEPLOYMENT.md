# Approved production deployment

The owner approved deployment of the revised five-service model and MSA packages.

- Application source: `af751d21234c230472c4e5d07710c1dedbad0c34` on `feat/msa-services-packages`.
- Previous production: `5d9198637841ea6c1cc92f9e55015fe0226e8f4c` on `gh-pages`.
- Production publishing commit: `caeba0ec7768d99d6d461c4c4e0c1e24bcd66102`.
- Pages run: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/51968495268 . GitHub reported the run completed successfully (Pages run #18). A fresh filtered workflow listing confirmed success; the unfiltered run page initially showed a cached queued status.

Built with `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`. All 18 pages, local asset/link destinations, new package names/prices, sitemap, PDF, production indexing and refined dashboard were checked before pushing. Existing `CNAME` (`moxinadvisory.com`) and `.nojekyll` were preserved. No DNS changes were made. Existing pages and the My Money integration remain available; the My Money privacy page and custom 404 retain noindex.

The review build had already passed 13 unit tests, clean Astro diagnostics, responsive package/enquiry checks, the full site/dashboard regression suite and automated accessibility checks. No application code changed between review approval and this production build.

The managed environment blocks direct live-domain requests. Deployment completion was verified from the Pages workflow listing; the owner's device should still check the live site and email-draft handoff. The form continues to open an email draft addressed to `contact@moxinadvisory.com` and does not automatically send messages.

Future production builds must use this feature branch or a successor containing these changes, rather than the stale main/design or older monthly-reporting branches. Retained noindex offline ZIPs are review artifacts, not production output.
