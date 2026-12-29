# Sources, authorship and financial model review

Prepared 29 December 2026. This is a record of checks and limitations, not a claim that all live tax guidance was retrieved.

## Current HMRC access remains blocked

The task's observed policy is restricted with no custom web domains. A normal request for GOV.UK MTD eligibility guidance could not reach the proxy. The outside-sandbox retry reached it but received CONNECT 403. No web research connector is available. The source pages, dates, thresholds and current individual exceptions therefore **have not been freshly verified against live GOV.UK content**. Official primary references are linked rather than represented as successfully fetched. This limitation was disclosed while work continued and remains an outstanding action.

Before relying on tax details for individual advice, verify these against current guidance and any client notice:

| Article | Claims requiring current-source check | Reference |
| --- | --- | --- |
| Deadline 2027 | Standard 2025/26 tax-year dates; 5 October notification, 31 October paper, 31 January online/payment and applicable July payment; standard annual-return penalty structure and different digital regimes | https://www.gov.uk/self-assessment-tax-returns/deadlines ; https://www.gov.uk/self-assessment-tax-returns/penalties ; https://www.gov.uk/pay-self-assessment-tax-bill |
| 25 expenses | Business purpose, mixed use, travel/vehicle methods, home working, clothing, training, equipment, capital/private restrictions and property distinctions | https://www.gov.uk/expenses-if-youre-self-employed ; https://www.gov.uk/simpler-income-tax-simplified-expenses ; https://www.gov.uk/self-employed-records |
| MTD 2027 | Relevant gross qualifying income; £50,000/£30,000 phases and earlier tax years; announced £20,000 phase; eligibility/exemptions, records/software, update and annual obligations | https://www.gov.uk/government/collections/making-tax-digital-for-income-tax |
| Restaurant | Supply-specific VAT treatment and digital records | https://www.gov.uk/guidance/catering-takeaway-food-and-vat-notice-7091 ; https://www.gov.uk/vat-record-keeping |

No mileage rates, VAT threshold, income-tax bands, current interest rate or guaranteed penalty calculation has been invented. The penalty discussion identifies the ordinary annual-return context and directs readers to the current notice/guidance. The MTD article distinguishes individual Income Tax from VAT/company work and labels the 2028 expansion as announced, subject to current scope/legislation checks. Links are not a substitute for the outstanding live verification.

## Authorship

The owner supplied “CPA and ACA”, then “UK”. This does not establish the awarding bodies, the individual's membership numbers, current status or practising entitlement. No CPA/ACA suffix, membership badge, verification date, fictitious reviewer or professional qualification was added. Article schema and visible bylines use the existing organisation attribution, Moxin Sterling Advisory, linked to About. The original founder identity/contact information is preserved. Registry evidence is needed before credentials can be described as verified.

Three earlier articles retain their established URLs and original publication date from the prior 28 December deployment; they display an update date of 29 December. Four new articles show 29 December publication. Dates mean publication/update, not a claimed HMRC review or credential verification date.

## Prices and scope

Package prices resolve from src/data/pricing.ts, and standalone fees resolve from business-services.ts. At this release: Essential £94.05/50 transactions; Business £189.05/100; Premium £331.55/100 with inherited Business features plus defined planning/advisory. Standalone bookkeeping £149 monthly; reporting £199 monthly; Self Assessment £99–£299 per return; virtual finance director £299–£499 monthly; business plans £199–£399 per project. The fee guide explicitly identifies these as this firm's published prices, not UK averages or a 2027 price freeze. Tax returns, payroll, year-end accounts, complex VAT, extra volume, catch-up work and software/VAT assumptions remain separately agreed as applicable. No tax-saving guarantee is made.

## Fictional model checks

Restaurant: revenue £45,000; direct food/packaging £18,000; gross profit £27,000. Variable costs including delivery/card fees £22,950; contribution margin 49%. Fixed costs in the stated model £19,250; operating profit £2,800; operating margin approximately 6.2%; break-even £19,250 / 0.49 = approximately £39,286. Classification and fixed/variable assumptions are explicit and not industry benchmarks.

Financial health: current revenue £18,500 less direct costs £8,500 = gross profit £10,000; less operating expenses £4,200 = operating profit £5,800, margin approximately 31.4%. Prior month revenue £17,200 less £8,100 and £4,050 = profit £5,050. Every displayed change is independently checked. Forecast £8,400 + £15,000 - £18,000 = £5,400; separate bank reconciliation £8,300 + £600 - £500 = £8,400. All companies/figures are clearly fictional. No client results, margin norms, savings or forecasts are promised.

The automated financial tests use independent Decimal arithmetic; they do not certify tax law or actual client data. See validation.json for results.
