> Activation update: the owner has now supplied G-XS4043F1BR. See [the current GA4 implementation](../ga4/README.md). The remaining text records the earlier preparation stage.

# GA4 and enquiry measurement

Status: prepared, disabled in production. The owner confirmed no GA4 property has been created. No measurement ID has been invented. No Google Analytics request, analytics cookie or consent-preference storage is created in the production build without an ID.

1. Create a GA4 property and a web stream for https://moxinadvisory.com. Copy the G-… measurement ID.
2. Disable Enhanced Measurement for the stream before enabling this integration. In particular, automatic form, outbound click, download and page-history measurement could collect information outside this site's deliberately restricted event model. Do not enable Google Signals, advertising features, user-provided data collection or user-ID collection.
3. Review the property time zone, data retention (use the shortest useful period), Google data processing terms, access permissions and applicable transfer arrangements. Review the privacy notice with the business's actual controller, retention and provider details.
4. Set PUBLIC_GA_MEASUREMENT_ID in the build environment, rebuild, run the consent tests and deploy. GitHub Pages cannot read newly added variables without a rebuild. The existing manual workflow needs that variable passed into its build if it is used later.
5. Test Reject: no Google request. Test Accept: script loads and a page_view appears. Test withdrawal in the footer: tracking is disabled, accessible analytics cookies removed and page reloaded. Clear consent and retest. Choice expires after 180 days.
6. Mark generate_lead as a key event only when a real approved form endpoint is configured and tested end to end. Currently the form opens an email draft; there are no confirmed website form leads to count.

Events:

| Event | Trigger | Interpretation |
| --- | --- | --- |
| page_view | Opted-in page visit | Page path/title, excluding query strings and referrer |
| contact_intent | Email/phone/WhatsApp click or opened email draft | Intent only; delivery, conversation and revenue unconfirmed |
| generate_lead | Configured form endpoint returns HTTP success and JSON {ok:true} | Form-service acceptance, not a sale |
| app_store_click | Explicit My Money Google Play link click | Store visit intention, not an install |

No names, email addresses, tax identifiers, message text, service-query parameters or destination contact URLs are passed by these events. GA4 itself can process network/device information after consent; do not describe it as anonymous. This is basic consent mode: Google is not loaded before opt-in and no denied-consent pings are sent. Reject has the same prominence as Accept. A browser preference stores the choice for up to 180 days only when analytics is configured. Withdrawal prevents this site's further collection; it does not erase previously processed data at Google.

The project remains a static GitHub Pages site. A direct submission service needs an approved HTTPS endpoint with server validation, spam controls, rate limits, origin restrictions, agreed data handling, and the response contract in src/lib/enquiry.ts. Update provider-specific privacy disclosures before activating. Never publish secret API credentials in PUBLIC_ variables. No booking platform has been invented: consultation buttons request a time through the existing contact route.

Monitoring: establish a 28-day Search Console baseline, then review UK impressions, clicks, query/page CTR, submitted vs indexed URLs and enquiries weekly. Filter branded queries separately. Track lead quality and paying clients in your business records; GA4 clicks are not revenue. Field Core Web Vitals require real-user data and enough visits; local tests cannot establish a CrUX pass.
