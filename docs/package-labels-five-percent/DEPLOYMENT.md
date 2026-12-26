# Approved package-label and price deployment

The owner reviewed the exact 5% price reduction and approved publication.

- Application source: `70e7765f7698de44d4a96d87ff5406d28962e853` on `feat/package-labels-five-percent`.
- Previous publishing commit: `caeba0ec7768d99d6d461c4c4e0c1e24bcd66102` on `gh-pages`.
- New publishing commit: `7e476e5` on `gh-pages`.
- GitHub Pages run: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/51970517731 . GitHub confirmed **Success** for commit `7e476e5`, including the deploy job (29 seconds total).

Production was built from the approved application source with `ASTRO_TELEMETRY_DISABLED=1 PUBLIC_INDEXING=true npm run build`. All 18 pages, local links/assets, package amounts, service labels, production indexing and domain preservation were validated before publishing. The review had passed all 16 unit tests, clean type checks and responsive browser/accessibility checks.

Published package fees: MSA Essential £94.05/month, MSA Business £189.05/month and MSA Premium £331.55/month. Monthly transaction allowances, package scope and standalone service fees are unchanged. The former Growth name remains supported in old enquiry links.

The existing CNAME (`moxinadvisory.com`), `.nojekyll`, dashboard, sample PDF, other services and My Money privacy integration are preserved. No DNS changes were made. The My Money privacy page and custom 404 retain noindex. The enquiry system continues to open an email draft; it does not send email automatically.

This environment blocks direct live-domain checks. GitHub's Pages run is the deployment-status source; check the website on the owner's device if a cached page still shows old prices. Future application builds should use this feature branch or a successor containing these changes, rather than the old main/design/reporting branches. Retained offline ZIPs are noindex review artifacts and must not replace the ordinary domain-root production build.
