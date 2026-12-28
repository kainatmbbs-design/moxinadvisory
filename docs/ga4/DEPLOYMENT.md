# GA4 production deployment

The user authorised implementation, validation and deployment using measurement ID G-XS4043F1BR.

- Source application: `38e0a352cf6aa4ebdee7c8c326f561889982454c` on `feat/ga4-live-tracking`.
- Production publishing commit: `84d3867f9a69fa6d2e97a820c752c1b0a90635ed` on `gh-pages`.
- Previous publishing commit: `1d6f08c244f03bf4d4859ca4d5e5f2d401b13e8b`.
- GitHub Pages run #22: https://github.com/kainatmbbs-design/moxinadvisory/actions/runs/52402559326 . The actual run summary confirmed **Success** with the exact publishing SHA and a duration of **33 seconds**. A cached listing showed Queued and was not used as the final status.
- Website: https://moxinadvisory.com . Existing CNAME, .nojekyll and older hashed assets were preserved. No DNS changes were made.

The final production build hash-matched all 60 tested output files. GA4 is configured across 31 website pages. The additional analytics transport is sandboxed, noindex and excluded from the 29-URL sitemap. Type checks, seven test files, the static crawl and browser/privacy/regression tests passed; see checks.json and the validation JSON files. No secret measurement API token was requested or embedded.

The actual Google script could not be retrieved from this cloud environment (proxy CONNECT 403), and no Google Analytics account tool is connected. Browser tests mocked the loader and emitted no real test hits. Thus successful publication is verified, but receipt inside the user's GA4 property is not. Accept analytics on the live site and check GA4 Reports → Realtime. Review the account settings in README.md.

Current limitations: the enquiry form remains an email-draft flow, with success measurement reserved for a configured endpoint's confirmed acceptance. Consultation CTA tracking records requests; a real booking provider is needed to confirm completed bookings. Google Play link clicks do not establish app downloads or installations. These limitations are explicitly documented rather than reported as conversions.

Post-deployment documentation commits do not change the deployed application. Future builds must use this branch or a successor containing it, rather than older source branches.
