import { selfAssessmentFeesArticle } from "./self-assessment-fees-article";
import { priorityArticles } from "./priority-insights";
export type InsightCategory = "taxation" | "bookkeeping" | "hospitality-accounting" | "business-advisory";
export interface InsightArticle {
  slug: string; title: string; seoTitle?: string; description: string; intro: string;
  summary?: string; datePublished?: string; commercial?: boolean;
  dateModified?: string; category?: InsightCategory; primaryKeyword?: string; priority?: boolean; showApp?: boolean;
  cta?: {label: string; service: string};
  sections: {heading: string; paragraphs: string[]; items: string[]; entries?: {label:string;text:string}[]; comparison?: {caption: string; headers: string[]; rows: string[][]; numeric?: boolean; highlightRows?: string[]}}[];
  faqs?: [string,string][];
  links: string[][]; sources: string[][];
}
const existingInsights: InsightArticle[] = [
  selfAssessmentFeesArticle,
  {
    slug: "self-assessment-records-checklist", title: "Self Assessment records checklist for 2025/26",
    description: "Prepare income and expense records for your 2025/26 Self Assessment return. A practical checklist for self-employed people and landlords, with official HMRC links.",
    intro: "A return is easier to prepare when the evidence is organised before calculations begin. Use this checklist to start the conversation; the full information needed depends on your circumstances.",
    sections: [
      {heading:"Start with the tax year and your income sources",paragraphs:["The 2025/26 tax year runs from 6 April 2025 to 5 April 2026. Gather records for each relevant source, rather than sending only a total received into one bank account.","Your records may include self-employed sales, platform earnings, employment documents, pensions, rental statements and other reportable income. Tell your adviser about changes during the year and any HMRC notices."],items:["Group sales invoices and earnings statements by source.","Keep evidence of fees, refunds and adjustments alongside income records.","Locate previous return information and outstanding HMRC correspondence."]},
      {heading:"Keep expenses and supporting evidence together",paragraphs:["A bank entry identifies a payment but does not always explain its purpose. Retain the invoice or receipt and a note where the business purpose is not obvious.","Mixed personal and business use needs an appropriate allocation. Property income has its own rules. Do not assume every purchase, mortgage payment or vehicle cost can be deducted in full."],items:["Organise receipts and recurring business costs.","Identify private spending and mixed-use items.","Flag missing records and questions before preparation starts."]},
      {heading:"Agree the process before sharing sensitive records",paragraphs:["Use the initial enquiry to describe your needs. Do not include your UTR, National Insurance number, bank password or identity documents. After engagement, agree secure record sharing and authorisation.","The standard online filing deadline for 2025/26 is 31 January 2027. Check your own HMRC notice for any different deadline and allow time for review and approval. Filing and paying are separate tasks; check what you owe and when."],items:[]},
    ], links:[["Self Assessment returns from £99","/services/self-assessment/"],["What a £99 return includes","/insights/self-assessment-tax-returns-from-99/"],["Sole trader accounting","/services/sole-trader-accounting/"]],
    sources:[["GOV.UK: Self Assessment deadlines","https://www.gov.uk/self-assessment-tax-returns/deadlines"],["GOV.UK: records you must keep","https://www.gov.uk/self-assessment-tax-returns/records-you-must-keep"],["GOV.UK: self-employed expenses","https://www.gov.uk/expenses-if-youre-self-employed"]],
  },
  {
    slug: "restaurant-profit-margin-sales-cash", title: "Restaurant sales, profit and cash",
    description: "Understand restaurant gross margin, delivery-platform deductions and cash timing. Explore practical questions to ask about your hospitality management accounts.",
    intro: "A full restaurant can still face a difficult cash week. Separate sales, profit and cash to understand what the figures are actually telling you.",
    sections: [
      {heading:"Reconcile sales before drawing conclusions",paragraphs:["Card settlements and delivery-platform payouts can arrive after the sale and after deductions. Start with till and platform sales records, then reconcile fees, refunds and the amounts received.","Comparing net payouts with gross till sales can distort a trend. Use consistent periods and definitions so the comparison reflects trading rather than settlement timing."],items:[]},
      {heading:"Look beyond the headline gross margin",paragraphs:["Gross profit is revenue less the direct costs included in your reporting policy. Gross margin is gross profit divided by revenue, expressed as a percentage. Agree whether costs such as packaging and platform fees are treated consistently.","Stock movements and waste can change the cost picture. Operating profit then considers overheads such as rent and staffing under the agreed reporting approach. A single margin percentage is not a complete assessment of the business."],items:["Check stock and supplier information for the period.","Separate unusual costs from recurring trading changes.","Review the definitions before comparing two months."]},
      {heading:"Use cash timing to plan actions",paragraphs:["Receipts, supplier terms, staff pay and tax commitments follow different schedules. A forecast starts with opening cash and maps expected receipts and payments, making the assumptions visible.","The practical action may be to review ordering, chase missing settlements or adjust discretionary spending. The right action depends on the evidence; no universal food-cost target or promised profit improvement is assumed here."],items:[]},
    ],links:[["Restaurant and takeaway accounting","/services/restaurant-takeaway-accounting/"],["Monthly management accounts","/services/monthly-management-accounts/"],["Explore a fictional financial report","/services/monthly-financial-health-reports-business-advisory/#sample-report"]],sources:[],
  },
  {
    slug: "cash-flow-forecast-first-13-weeks", title: "How to start a 13-week cash flow forecast",
    description: "Build a short-term cash flow forecast using opening balances, expected receipts and payment commitments. Review assumptions, scenarios and weekly updates.",
    intro: "A 13-week forecast can give a short-term view of cash pressure. It is a planning tool based on assumptions, rather than a promise about what your bank balance will be.",
    sections: [
      {heading:"Start with a reliable opening balance",paragraphs:["Use the relevant bank and cash balances at the start date. Be clear about whether borrowing facilities are shown separately and avoid counting the same money twice.","List expected receipts by the date you think payment will arrive, not just the invoice date. Customer payment behaviour and known disputes can affect that assumption."],items:["Opening bank balances.","Outstanding customer invoices and likely collection dates.","Expected cash sales or other agreed receipts."]},
      {heading:"Map commitments to the weeks they fall due",paragraphs:["Include supplier payments, staff pay, rent, tax, finance payments and planned investment. Some payments do not appear as a current-period expense, so do not build the forecast from the profit and loss report alone.","For each week, add receipts to opening cash and subtract payments to calculate closing cash. The next week starts with that closing balance."],items:["Use actual due dates where known.","Show uncertain assumptions clearly.","Keep one-off and recurring commitments identifiable."]},
      {heading:"Review a base case and a less favourable case",paragraphs:["Test what changes if a large customer pays later or sales fall below plan. Discuss the response before a shortage becomes urgent. A scenario is useful because its assumptions are clear, not because its outcome is certain.","Replace estimates with actual movements each week and extend the forecast. Investigate differences and agree actions rather than letting the model become an unchanged spreadsheet."],items:[]},
    ],links:[["Cash flow forecasting and business advisory","/services/cash-flow-forecasting-business-advisory/"],["Virtual finance director support","/services/virtual-finance-director/"]],sources:[],
  },
  {
    slug: "making-tax-digital-records-software", title: "Making Tax Digital: records and software",
    description: "A practical Making Tax Digital preparation checklist. Discuss record keeping, compatible software and responsibilities, and check current HMRC eligibility guidance.",
    intro: "Making Tax Digital requirements depend on the tax and your circumstances. Start by checking which rules apply to you, then agree how digital records, software and responsibilities will work together.",
    sections: [
      {heading:"Check the relevant HMRC guidance first",paragraphs:["VAT and Income Tax have different requirements. Do not assume that the rules for one apply to the other, or that every business moves to the same process at the same time.","Use the current official guidance to check eligibility, timing and any applicable exemption process. The links below are a starting point; this page deliberately does not publish unverified thresholds or a universal migration date."],items:[]},
      {heading:"Review the path from evidence to submission",paragraphs:["Identify where invoices, receipts and bank records originate, how transactions are recorded and which software is used. A personal budgeting app is not automatically a compatible tax filing solution.","Discuss how adjustments and corrections are made, how information moves between systems and who reviews the output before a submission. Agree access permissions without sharing bank passwords."],items:["List the systems and record sources in use.","Check compatible software for your required tax process.","Agree who records, reviews, authorises and submits."]},
      {heading:"Keep the professional scope explicit",paragraphs:["Bookkeeping, VAT return submission and personal tax reporting are different services. Your quote should identify which tasks are included, any software costs and the work required to put historical records in order.","My Money is an Android personal finance app for offline expense tracking and budgeting without bank connections. It is not presented as MTD-compatible software."],items:[]},
    ],links:[["Bookkeeping support","/services/bookkeeping/"],["VAT return services","/services/vat/"],["Self Assessment support","/services/self-assessment/"]],sources:[["GOV.UK: Making Tax Digital for Income Tax","https://www.gov.uk/government/collections/making-tax-digital-for-income-tax"],["GOV.UK: Making Tax Digital for VAT","https://www.gov.uk/vat-record-keeping/making-tax-digital-for-vat"]],
  },
];
// Improve the three established guides in place. No replacement URL or duplicate page.
export const insights: InsightArticle[] = [
  ...priorityArticles,
  ...existingInsights.filter(article=>!priorityArticles.some(priority=>priority.slug===article.slug)).map(article=>({...article,category:article.slug==='self-assessment-tax-returns-from-99' ? 'taxation' as const : 'business-advisory' as const,datePublished:article.datePublished || '2026-12-28'})),
];
