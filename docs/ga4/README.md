# GA4 activation and event measurement

Measurement ID: **G-XS4043F1BR**, supplied by the owner. This public identifier is committed as the default so production rebuilds retain the integration. Set `PUBLIC_GA_MEASUREMENT_ID=` explicitly to disable analytics in a staging/local build. The identifier is not a secret. The site's existing design, domain, metadata, canonical URLs and 29-URL sitemap are preserved. Future rebuilds must use `feat/ga4-live-tracking` or a successor containing this branch; the older `main` and SEO-only branches do not contain this activation.

## Consent and privacy design

Analytics starts only after affirmative opt-in. Accept and Reject have equally visible controls. The footer reopens preferences. Rejection/withdrawal removes the analytics frame and pseudonymous visitor/session identifiers; withdrawal also propagates to other open tabs. Expired preferences ask again. No Google loader or visitor/session identifier is created before consent. Basic consent mode is used, without denied-consent pings.

The Google tag runs in an empty `/analytics-frame/` document, sandboxed with `allow-scripts` only, with no referrer. It cannot access the parent DOM, contact fields, parent URL, first-party cookies or first-party browser storage. The internal transport has noindex and is excluded from navigation and the sitemap. It does not track a pageview when opened on its own.

Only fixed event names/method labels, build-time known page paths, timing, pseudonymous visitor/session IDs, and approved source/medium labels are passed over a private MessageChannel. The receiver validates the vocabulary, route list, numeric fields and sequence numbers and rebuilds each payload. It does not forward arbitrary data. Client information, names, email addresses, financial details, tax identifiers, form text, raw link URLs, raw referrers, search terms, query strings, fragments, advertising click IDs and campaign names are excluded. Unknown referrers are grouped as `other_referral`; unknown campaign values are discarded. Traffic classification deliberately trades granular attribution for client privacy.

Google can still receive network/device information such as the visitor's IP address when consented analytics is used. Pseudonymous identifiers are not anonymous data. Review the GA4 property retention, access, data processing and international-transfer settings in line with the business's actual privacy arrangements. The website privacy page explains the active implementation. No credentials or claim of anonymous analytics has been invented.

Storage after opt-in:

| Key | Purpose | Duration |
| --- | --- | --- |
| msa-analytics-consent-v1 | Remember accept/reject | Up to 180 days |
| msa-analytics-visitor-v1 | Pseudonymous visitor ID and session counter | Up to 180 days |
| msa-analytics-session-v1 | Session ID, approved source/medium and activity time | Reused within a 30-minute inactivity window; expired record replaced at the next consented visit |

The identifiers are held by the first-party controller, passed explicitly to the tag and cleared on withdrawal. No first-party Google cookie access is available to the sandbox. Accessible legacy _ga/_gid/_gat cookies are also removed when rejecting. If browser storage is unavailable, consent and IDs work in memory for that page without cross-page persistence.

## Event map

| Event | Trigger | Meaning |
| --- | --- | --- |
| page_view | One consented view of a known website page | Actual website page, not the hidden transport; automatic config pageviews disabled |
| contact_intent, method=email_draft | Email draft requested from the form | Intent only; sending/delivery unconfirmed |
| contact_intent, method=email_link | Direct email link clicked | Intent only |
| telephone_click | Telephone link clicked | Does not prove a completed call |
| whatsapp_click | WhatsApp link clicked | Does not prove a sent message |
| consultation_request | Consultation CTA clicked | Request/intent, not a completed booking |
| app_store_click | Exact My Money Google Play listing clicked | Store-link click, not a download or installation |
| generate_lead, method=enquiry_form | Approved form endpoint returns successful HTTP and JSON `{ok:true}` | Form-service acceptance; no event for failed/malformed responses |
| user_engagement | Consented page becomes hidden | Timing only, with the same sanitised fields |

No event claiming a successful consultation booking or app installation is fabricated. The current static site has no booking platform and the contact form still opens an email draft. A genuine booking provider must supply a documented completion callback or server integration before `consultation_booked` can be implemented. An approved direct form endpoint is required before production `generate_lead` events can occur. Those limitations already existed and the current contact flow is preserved.

Duplicate controls: one initialisation per document, one tag frame/loader, one custom pageview, receiver sequence deduplication, rapid-click suppression, in-flight form guarding, unchanged successful-form resubmission prevention, and per-submission callback deduplication. Do not create additional account-side copies of these events.

## GA4 account actions

1. In the web stream for G-XS4043F1BR, disable Enhanced Measurement, especially automated form, outbound-link, history and download measurements. The sandbox cannot inspect real page interactions, but disabling unnecessary automatic measurements prevents transport-only noise. Do not create duplicate custom pageview or lead events, or install an additional Google tag/GTM container alongside this integration.
2. Leave Google Signals, advertising personalisation, user-provided data collection and automatic user-ID collection disabled. Review retention (use the shortest useful period), permissions, privacy and processor settings.
3. Open the live site in a fresh private browser, accept analytics, then visit GA4 **Reports → Realtime**. Navigate between pages and test phone/WhatsApp, consultation and the My Money store link. Visitors who reject analytics are intentionally absent from GA4.
4. Mark `generate_lead` as a key event when a direct form provider is actually enabled. Consultation requests and contact clicks may be measured as intent but should not be labelled confirmed bookings, deliveries or paying clients. No app install measurement is possible from a website click alone.
5. Source/medium reports use approved categories. Supported UTM sources include google, bing, facebook, instagram, linkedin, x, whatsapp, newsletter and google_business_profile, with approved medium values none, organic, cpc, social, email or referral. Other campaign text is never forwarded. Unknown referring domains are grouped together.

## Verification limits

`validation.json` records local integration testing, with the real public measurement ID and a mocked Google loader so tests do not pollute production analytics. It tests actual browser sandbox isolation, consent, individual event payloads, duplicate handling, identifiers/attribution across pages, withdrawal/expiry/cross-tab behaviour, responsive controls and all 31 website pages. Static/type/unit checks and the production build also run.

This environment's real Google tag request returned a proxy CONNECT 403. There is no connected GA4 account tool. Thus the production tag's delivery to Google and appearance in this property cannot be independently confirmed here. Do the Realtime check above from your browser. Do not treat mocked transport tests as evidence of account receipt. GitHub Pages publication is independently checked via its deployment run.
