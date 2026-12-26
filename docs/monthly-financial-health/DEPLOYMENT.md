# Production deployment

The owner approved deployment after review.

- Application source: `775a433ba31d4f3c20bd41dd4a07cb89b5542c12` on `feat/monthly-financial-health`.
- Previous production: `e6f6ff76087f42aa5fdcca8475cfc12380911294` on `gh-pages`.
- Published production: `414ce1b` on `gh-pages`.
- GitHub Pages run: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/51963324795 . GitHub reported **Success**, including the deployment job.
- Canonical domain remains `https://moxinadvisory.com`. The existing CNAME (`moxinadvisory.com`) and `.nojekyll` were preserved. No DNS changes were made.

Production was built with `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`. All generated local links/assets, sitemap inclusion, production indexing, sample PDF and domain configuration were checked before pushing. The My Money privacy page and custom 404 retain noindex. The previously tested application code was unchanged from the reviewed commit.

The managed environment blocks direct requests to the live domain. Deployment completion was verified using GitHub's run page, rather than claiming a successful live-domain browser test. Check the live page and email-draft handoff on the owner's device.

The retained `review-preview.zip` is intentionally a noindex offline review export. Do not use it as the production build. Future application changes should build from this feature source (or a successor that contains it), not the stale main or original design branch. Keep published generated files on `gh-pages`; preserve its CNAME and deployment history.
