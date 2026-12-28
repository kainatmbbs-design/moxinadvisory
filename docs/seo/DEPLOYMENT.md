# Production deployment

The owner authorised deployment after validation in the task instructions.

- Source: `b5ac79430ba50206318c2aab1112c54aeacabe7e`, branch `feat/uk-seo-conversion`.
- Previous publishing commit: `64e64f06ff85e56750acf9e4d40672984ea4a49b`.
- Publishing commit: `1d6f08c244f03bf4d4859ca4d5e5f2d401b13e8b`, branch `gh-pages`.
- GitHub Pages deployment #21: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/52395136841 . The actual run summary confirmed **Success**, the exact publishing SHA and a total duration of **56 seconds**. The separate workflow listing was cached as Queued and was not used as the final status.
- Site: https://moxinadvisory.com . The existing CNAME and `.nojekyll` were preserved; no DNS changes were made. Direct live-domain inspection remains blocked from this environment.

The production build used `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`, with no GA4 ID and no direct form endpoint. All 59 generated output files were hash-compared with the isolated publishing checkout before publication. Existing unused hashed assets were retained for cached-page compatibility. All original service URLs remain present.

Validation: zero Astro check diagnostics; six existing test files passed; static crawl of 31 HTML pages and 995 local anchors/fragments had zero errors/advisories; sitemap contained all 29 indexable pages. Responsive/browser and representative accessibility checks passed. The isolated GA4 test build used a clearly fictional test ID and mocked Google requests; it was never copied to production.

The code release is separate from post-deployment documentation commits. Future builds must use this source branch or a successor containing its changes, not the stale main branch. Public web research and current GOV.UK verification remain incomplete as described in REPORT.md and SOURCE-VERIFICATION.md.
