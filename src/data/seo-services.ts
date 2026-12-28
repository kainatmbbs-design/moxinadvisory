export interface ServiceContent {
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; text: string; items?: string[] }[];
  faqs: [string, string][];
  related: string[];
}

// These pages address different needs, rather than creating near-identical town pages.
export const additionalServices = [
  {
    slug: "small-business-accounting", title: "Small business accounting", short: "Support that fits your working week",
    description: "Practical accounting for UK small businesses: organised bookkeeping, useful monthly reports and separately scoped tax and payroll support.",
    audience: "Owner-managed businesses that want a clear division of responsibilities and financial information they can use.",
    includes: ["An agreed bookkeeping and reporting routine", "Review of income, expenses and balances", "Coordination of separately agreed tax and payroll work"],
    needs: ["Your business structure and accounting period", "Current records, software and monthly transaction volume", "A list of upcoming reporting deadlines"],
    faq: "Is every accounting service included in a monthly fee?", answer: "No. Monthly packages have defined transaction limits. Payroll, tax returns, year-end accounts and complex VAT work are quoted separately.",
  },
  {
    slug: "sole-trader-accounting", title: "Sole trader accounting", short: "Your business, with clearer records",
    description: "Sole trader accounting and bookkeeping for UK freelancers, drivers and tradespeople, with Self Assessment returns quoted separately from £99.",
    audience: "Self-employed people who want a manageable record-keeping routine and help preparing information for their tax return.",
    includes: ["Income and expense records within an agreed scope", "Bank reconciliation and a business income summary", "Preparation for a separately quoted Self Assessment return"],
    needs: ["Sales, platform earnings or customer invoices", "Business receipts and bank statements", "Information about other income and mixed business/personal costs"],
    faq: "Does bookkeeping include my personal tax return?", answer: "No. The Self Assessment return is quoted separately at £99–£299 per return, depending on the agreed complexity and records.",
  },
  {
    slug: "restaurant-takeaway-accounting", title: "Restaurant & takeaway accounting", short: "Know what is left after a busy service",
    description: "Accounting for UK restaurants, cafés and takeaways. Reconcile delivery-platform sales, review food margins and plan cash, VAT and payroll support.",
    audience: "Independent restaurants, cafés, takeaways and hospitality owners who need clearer trading information.",
    includes: ["Reviewing till, card and delivery-platform records", "Food, packaging, commission and overhead analysis", "Monthly performance reporting within your agreed package"],
    needs: ["Till summaries, card settlement reports and platform statements", "Supplier invoices, stock information and wastage records", "Staff cost information and payment commitments"],
    faq: "Is a delivery-platform payout the same as turnover?", answer: "A net payout can include deductions and timing differences. We reconcile it to the sales and fees shown on the platform statement so the records reflect the underlying transactions.",
  },
  {
    slug: "limited-company-accounting", title: "Limited company accounting", short: "Keep company finances in view",
    description: "UK limited company accounting support covering bookkeeping and management reporting, with annual accounts, Corporation Tax, VAT and payroll scoped separately.",
    audience: "Small company directors who want clarity about monthly records, year-end preparation and the work covered by their accountant.",
    includes: ["Monthly records and balance reconciliations", "Management information for directors", "Year-end records and tax work where separately agreed"],
    needs: ["Company details and accounting period", "Previous accounts and current bookkeeping records", "Details of director balances, assets, loans and payroll"],
    faq: "Does a reporting package cover statutory accounts?", answer: "No. Management accounts support business decisions. Statutory annual accounts and Corporation Tax returns are separate work with a separate quote.",
  },
  {
    slug: "monthly-management-accounts", title: "Monthly management accounts", short: "A consistent view of business performance",
    description: "Monthly management accounts for UK small businesses: profit and loss reporting, reconciled balances, cash summaries and clear performance commentary.",
    audience: "Owners who need regular financial reporting rather than waiting for the year-end accounts.",
    includes: ["Monthly profit and loss reporting", "Revenue, margin and expense comparisons", "Cash flow summary and performance commentary"],
    needs: ["Complete, reconciled monthly records", "Your reporting cut-off and prior-period figures", "Budgets where a variance review is requested"],
    faq: "How quickly can monthly reports be prepared?", answer: "We agree a timetable after reviewing your records and reporting needs. Timing depends on complete information, reconciliations and resolving any queries; no universal turnaround is promised.",
  },
  {
    slug: "cash-flow-forecasting-business-advisory", title: "Cash flow forecasting & business advisory", short: "Plan when money moves",
    description: "Cash flow forecasting and business advisory for UK small businesses. Model receipts, supplier payments and scenarios to understand funding and working-capital needs.",
    audience: "Owners managing uneven receipts, seasonal demand, investment decisions or growing payment commitments.",
    includes: ["An agreed cash flow forecast and assumptions", "Base and alternative trading scenarios", "Practical actions for payment timing, costs and cash monitoring"],
    needs: ["Opening bank balances and outstanding invoices", "Expected sales, collections and payment dates", "Payroll, tax, borrowing and planned investment commitments"],
    faq: "Is a forecast a promise about future cash?", answer: "No. It is a planning model based on stated assumptions. Actual receipts and costs can differ, so we recommend updating the model as information changes.",
  },
];

export const seoServices: Record<string, ServiceContent> = {
  "self-assessment": {
    title: "Self Assessment Tax Returns from £99", description: "Self Assessment tax returns from £99 for UK sole traders, drivers, freelancers and landlords. Prepare for the 31 January 2027 deadline. Request a quote.",
    heading: "Self Assessment tax returns from £99", intro: "A clear route from your income records to a return you understand. We review the information you provide, prepare the calculation and obtain your approval before an authorised submission.",
    sections: [
      { heading: "A defined fee for your return", text: "Returns are quoted at £99–£299. The £99 starting price is for an agreed straightforward return with complete, organised records. Several income sources, rental property, missing records or other complexity can change the fee. We confirm eligibility, scope and the total payable, including any applicable VAT, before you commit. Historical corrections and work beyond the agreed return need a separate quote." },
      { heading: "Self-employed and rental income", text: "We can discuss earnings from freelance work, driving, contracting or a trade, alongside rental income and other income that needs reporting. Platform summaries should be checked against statements and receipts. Rental property has its own expense rules; we review the relevant records rather than treating it as a self-employed trade." },
      { heading: "Reviewing allowable expenses", text: "For self-employment, costs must meet the applicable business-expense rules. Mixed personal and business spending needs an appropriate business-use allocation. Records of travel, business supplies, software and other claimed costs help us assess treatment. Private costs are not business expenses, and the rules for equipment, vehicles and property can differ. We explain the treatment based on your circumstances." },
    ],
    faqs: [
      ["What is the online deadline for the 2025/26 tax year?", "The standard online filing deadline for the tax year 6 April 2025 to 5 April 2026 is 31 January 2027. Tax due is normally payable by that date too. Different deadlines can apply if HMRC issues a later notice; check your own HMRC record and the official guidance."],
      ["Who is the £99 starting price suitable for?", "A straightforward return within an agreed scope, supported by complete, organised records. We assess the income sources and complexity first and confirm a £99–£299 quote before work starts."],
      ["Can you help with both self-employed and rental income?", "Yes. Tell us about every relevant income source so we can assess the records and agree an appropriate fee. Property expenses are reviewed under the applicable property-income rules."],
      ["Will you submit without showing me the return?", "No. We prepare the return and calculation for your review, resolve questions and obtain your approval and the required authorisation before submission."],
      ["Can I send my UTR or bank statements in the enquiry?", "Please do not send tax identifiers, identity documents, passwords or bank statements in the initial form. After engagement, we agree a secure way to share the records needed."],
    ], related: ["sole-trader-accounting", "bookkeeping", "small-business-accounting"],
  },
  "small-business-accounting": {
    title: "Small Business Accounting UK", description: "Practical UK small business accounting, bookkeeping and monthly reporting. Clear packages, defined transaction limits and separately scoped tax support.",
    heading: "Small business accounting that works with you", intro: "Bring the day-to-day records and the wider business picture together. We start with your structure, transaction volume and priorities, then agree which tasks you handle and which tasks we cover.",
    sections: [
      { heading: "Build a routine before deadlines build up", text: "A regular flow of invoices, receipts and bank information makes it easier to identify gaps early. We agree a record-sharing routine, discuss the questions that need your input and keep the scope clear as your business changes." },
      { heading: "Choose reporting that helps a decision", text: "An owner may need to understand rising supplier costs, slow customer payments or the cash effect of hiring. A useful reporting routine links the figures to those questions, rather than providing accounts without context." },
      { heading: "Monthly support with clear boundaries", text: "MSA Essential is £94.05 per month for straightforward sole-trader bookkeeping up to 50 transactions. MSA Business is £189.05 for up to 100 transactions with monthly reporting. MSA Premium is £331.55 with defined planning and advisory support. Payroll, tax returns, year-end accounts and complex VAT work are separate. See the pricing page for full scope and assumptions." },
    ], faqs: [
      ["Can you work with my existing records?", "We first review the system and condition of the records. If catch-up or historical corrections are needed, we agree that work separately before setting up ongoing support."],
      ["Can I switch from another accountant?", "We can discuss a handover and agree what information is needed from you and your previous accountant, with your permission."],
      ["Do you support businesses outside North Wales?", "Yes. We offer remote support across the UK, with a record-sharing process and communication routine agreed at the start."],
    ], related: ["sole-trader-accounting", "limited-company-accounting", "bookkeeping", "monthly-management-accounts"],
  },
  "sole-trader-accounting": {
    title: "Sole Trader Accounting & Tax Support", description: "Accounting for UK sole traders, freelancers, drivers and tradespeople. Keep records organised, understand expenses and get a separate Self Assessment quote from £99.",
    heading: "Sole trader accounting, without the guesswork", intro: "When you work for yourself, the bookkeeping still needs a routine. We help organise the income and expense picture so you can discuss tax reporting and business decisions with clearer information.",
    sections: [
      { heading: "Keep business spending identifiable", text: "Separate business records make it easier to reconcile receipts and identify mixed-use costs. Keep the original evidence and note what the purchase was for. We discuss gaps before using the figures in a report or tax-return preparation." },
      { heading: "Support for drivers, trades and freelancers", text: "Platform income, customer invoices and cash receipts can arrive in different formats. We agree how to collect the source records and reconcile the amounts received, including fees and timing differences where relevant." },
      { heading: "Bookkeeping and tax returns have different scopes", text: "MSA Essential is £94.05 per month for straightforward finances and up to 50 transactions. Standalone virtual bookkeeping is £149 per month within an agreed scope. Self Assessment is separately quoted at £99–£299 per return. Your quote sets out the work and any applicable extra charges." },
    ], faqs: [
      ["Do I need a limited company to use your service?", "No. This service is for sole traders. We consider your actual business structure when agreeing records and reporting support."],
      ["Can the My Money app replace my bookkeeping records?", "It can help organise personal spending and budgets. It is not presented as tax filing software or a replacement for business evidence, bookkeeping records or Making Tax Digital-compatible software."],
      ["What happens if I have missing receipts?", "Tell us which records are missing. We will discuss what evidence is available and whether additional record-reconstruction work needs a separate quote."],
    ], related: ["self-assessment", "bookkeeping", "small-business-accounting"],
  },
  "restaurant-takeaway-accounting": {
    title: "Restaurant & Takeaway Accounting UK", description: "Accounting for UK restaurants, cafés and takeaways. Review food margins, platform fees and cash flow, with bookkeeping and reporting scoped to your business.",
    heading: "Restaurant and takeaway accounting", intro: "A busy till does not tell you what the business has earned. Understand food costs, platform commissions, staffing and cash commitments with records and reporting that reflect hospitality trading.",
    sections: [
      { heading: "Reconcile the sales before analysing the margin", text: "Till totals, card settlements, delivery-platform statements and cash takings need to tell a consistent story. Net deposits alone can obscure commissions, refunds and payment timing. We agree a process for reconciling the underlying records." },
      { heading: "Understand food cost and operating profit", text: "Gross margin analysis depends on reliable sales and direct-cost information. Stock movements, waste, packaging and the way delivery fees are recorded can affect interpretation. We explain the assumptions and compare periods consistently before recommending changes." },
      { heading: "Plan the quieter weeks as well as the busy ones", text: "Supplier terms, rent, staff pay and tax payments can fall before customer receipts clear. A cash forecast can highlight the timing pressure and support discussions about ordering, payment collection or spending priorities." },
      { heading: "Price the work to your transaction volume", text: "Standalone monthly reporting is £199 using complete, reconciled records. MSA Business is £189.05 per month for up to 100 transactions with defined bookkeeping and reporting. Hospitality businesses with more transactions need a tailored quote. Payroll, VAT submissions and year-end tax work are separate." },
    ], faqs: [
      ["Can you review delivery-platform statements?", "Yes, within the agreed bookkeeping scope. We need statements showing sales, refunds, fees and payouts so we can reconcile the records."],
      ["Do restaurant VAT rules always treat every sale the same?", "No. Treatment can depend on what is supplied and the circumstances of the sale. We agree a separate VAT scope where required; the website does not assign a single VAT treatment to all food sales."],
      ["Is staff payroll included in monthly reporting?", "No. Payroll is quoted separately based on the team and pay routine. Reporting can use the payroll information supplied within the agreed scope."],
    ], related: ["bookkeeping", "vat", "payroll", "monthly-management-accounts", "cash-flow-forecasting-business-advisory"],
  },
  bookkeeping: {
    title: "Bookkeeping Services UK | Virtual Support", description: "Remote bookkeeping services for UK sole traders and small businesses. Categorisation, reconciliations and monthly reports, with clear packages and agreed scope.",
    heading: "Virtual bookkeeping services for UK businesses", intro: "Keep the records behind your business decisions organised. We agree the transaction volume, reconciliations and monthly output so you know what is included and what needs separate attention.",
    sections: [
      { heading: "From source records to reconciled balances", text: "Bank feeds or statements show payments, but invoices and receipts explain what those payments represent. We categorise the records, reconcile bank balances and raise questions about unmatched items rather than assuming every payment is a business expense." },
      { heading: "Spot the balances that need attention", text: "Customer and supplier reconciliations help identify unpaid invoices, duplicate entries and unexplained balances. The standalone service includes debtor and creditor reconciliations within the agreed scope; the narrower Essential package has its own stated inclusions." },
      { heading: "Keep VAT preparation and submission clear", text: "Standalone bookkeeping can include VAT preparation support. Filing VAT returns, specialist adjustments and complex VAT work need a separately agreed scope. The quote confirms software arrangements, volume and any catch-up work before you commit." },
    ], faqs: [
      ["Why are the £149 service and £94.05 package different?", "The £94.05 Essential package covers straightforward sole-trader bookkeeping up to 50 monthly transactions. The £149 standalone service has a separately agreed volume and broader scope, including debtor and creditor reconciliations and VAT preparation support."],
      ["Do you need my bank password?", "Do not send bank passwords. We agree an appropriate secure information-sharing or authorised software-access process after engagement."],
      ["Can you help with a backlog?", "We can assess it first. Catch-up work and historical corrections are quoted separately from the current-month package."],
    ], related: ["sole-trader-accounting", "vat", "monthly-management-accounts"],
  },
  vat: {
    title: "VAT Return Services for UK Businesses", description: "VAT return preparation and submission support within an agreed UK business scope. Review records, resolve queries and discuss Making Tax Digital requirements.",
    heading: "VAT return services with a clear process", intro: "Bring the sales, purchases and supporting evidence together before a return is prepared. We discuss your business, VAT arrangements and records, then confirm the preparation and submission responsibilities.",
    sections: [
      { heading: "Prepare from evidence, not just bank totals", text: "VAT records need the relevant transaction detail and supporting documents. We review the information provided, identify queries and discuss adjustments within the agreed scope before a return is finalised." },
      { heading: "Making Tax Digital and your records", text: "We can discuss digital record keeping and compatible software arrangements for your VAT work. A bookkeeping app or spreadsheet is not automatically a complete filing solution. Check the current HMRC requirements for your circumstances before choosing a process." },
      { heading: "A separate quote for VAT work", text: "VAT return submissions and complex VAT work are not included in the MSA monthly packages. Fees depend on the records, reporting periods and complexity. VAT preparation support in standalone bookkeeping is distinct from a return-submission engagement." },
    ], faqs: [
      ["Can you help me understand registration requirements?", "We can discuss your circumstances and the scope of advice needed. Use the current GOV.UK VAT registration guidance and get case-specific advice rather than relying on an old threshold or a single month's sales."],
      ["Will you file the return for me?", "Where submission is agreed, the quote confirms the responsibilities, authorisation and software process. Preparation support alone does not mean submission is included."],
      ["Can you help a restaurant with different types of sales?", "Tell us how and what you sell, including takeaway, on-premises and platform sales. Treatment can differ, so the VAT scope needs to reflect the business."],
    ], related: ["bookkeeping", "restaurant-takeaway-accounting", "limited-company-accounting"],
  },
  payroll: {
    title: "Payroll Services for UK Small Employers", description: "Payroll support for UK small employers: pay calculations, payslips and agreed submissions. Clear responsibilities, secure records and separately quoted fees.",
    heading: "Payroll services for small employers", intro: "Create a consistent pay routine with clear information deadlines and responsibilities. We discuss your team, pay frequency and required work before agreeing the scope and fee.",
    sections: [
      { heading: "Agree a reliable payroll cut-off", text: "Pay rates, hours, starters, leavers and changes need to arrive in time for review. We agree when you provide the information and how queries and approvals will be handled, so a rushed pay run is not the normal routine." },
      { heading: "Know what the payroll engagement covers", text: "The scope may include pay calculations, payslips, payroll reports and agreed submissions. Pension administration, benefits, corrections or unusual pay arrangements must be discussed explicitly; they are not assumed to be included." },
      { heading: "Protect employee information", text: "Employee details are shared through an agreed secure process after engagement. The public enquiry form is for an outline of your needs, not staff tax identifiers, identity documents or bank details." },
    ], faqs: [
      ["Is payroll included in an MSA monthly package?", "No. Payroll has a separate quote reflecting the team size, pay frequency and agreed tasks."],
      ["Can you help with my first employee?", "We can discuss the information and process needed and confirm which employer-registration, payroll or pension tasks are included before you engage us."],
      ["Who approves the payroll?", "We agree an approval process with the employer. You need to provide complete, accurate information and review the output as set out in the engagement."],
    ], related: ["limited-company-accounting", "restaurant-takeaway-accounting", "small-business-accounting"],
  },
  "limited-company-accounting": {
    title: "Limited Company Accounting UK", description: "Accounting support for UK limited companies. Organised books, management reporting and separately quoted annual accounts, Corporation Tax, VAT and payroll work.",
    heading: "Limited company accounting with clear responsibilities", intro: "Company records, director decisions and statutory reporting need to work together. We help you understand the work included in your accounting support and the information needed to prepare it.",
    sections: [
      { heading: "Keep company and personal transactions clear", text: "Director balances, loans and payments need careful records. We review the information within the agreed scope and raise questions about unexplained entries, rather than treating every withdrawal as pay or a business cost." },
      { heading: "Monthly information and year-end reporting", text: "Monthly management accounts can help directors review current trading. Annual accounts and Corporation Tax work serve separate reporting purposes and are quoted separately from the monthly packages." },
      { heading: "Choose support around the company", text: "We discuss transaction volume, VAT arrangements, payroll and reporting priorities. The quote sets out the services, software assumptions and what remains your responsibility. Statutory audit is not offered." },
    ], faqs: [
      ["Do you act as a statutory auditor?", "No. Statutory audit is not offered. The engagement explains the accounting and tax preparation work included."],
      ["Does a monthly package include Corporation Tax?", "No. Tax returns and year-end accounts are separately quoted. The monthly package covers only its stated bookkeeping, reporting and advisory scope."],
      ["Can you work alongside our existing payroll provider?", "We can discuss a limited accounting scope and an agreed information-sharing process with your permission, so responsibilities are clear."],
    ], related: ["annual-accounts-corporation-tax", "monthly-management-accounts", "payroll", "vat"],
  },
  "monthly-management-accounts": {
    title: "Monthly Management Accounts UK", description: "Monthly management accounts for UK small businesses. Review profit, gross margin, expenses and cash with practical commentary and clearly scoped reporting options.",
    heading: "Monthly management accounts for better decisions", intro: "See how the business performed while there is still time to act. A consistent monthly reporting routine connects revenue, direct costs, overheads and cash to the decisions on your desk.",
    sections: [
      { heading: "Build a consistent monthly comparison", text: "We review profit and loss figures, revenue, gross margin and expense movements using reconciled records. Consistent periods and accounting treatment matter: an apparent improvement can reflect timing, missing costs or one-off items." },
      { heading: "Turn the figures into commentary", text: "Useful commentary explains what changed, what needs checking and which practical action follows. We agree the reporting priorities with you; a dashboard is only helpful when its measures are defined and the underlying data is reliable." },
      { heading: "Reporting-only or combined monthly support", text: "Standalone monthly financial reporting is £199 per month from complete, reconciled records. MSA Business is £189.05 per month with defined bookkeeping and reporting for up to 100 transactions. Budgeting, forecasting and a monthly advisory meeting are part of MSA Premium at £331.55, within its agreed scope." },
    ], faqs: [
      ["How do management accounts differ from annual accounts?", "Management accounts are prepared for internal decisions at an agreed frequency. They do not replace statutory annual accounts or tax returns."],
      ["Does every report include a budget comparison?", "Only where it is included in the scope and a suitable budget is available. We agree the measures, comparisons and timetable before starting."],
      ["Can I see the reporting format?", "Yes. The financial health reporting page includes an interactive fictional dashboard and downloadable sample PDF. Your agreed scope determines the actual format and work provided."],
    ], related: ["monthly-financial-health-reports-business-advisory", "bookkeeping", "cash-flow-forecasting-business-advisory"],
  },
  "cash-flow-forecasting-business-advisory": {
    title: "Cash Flow Forecasting & Business Advisory UK", description: "UK cash flow forecasting and business advisory. Model cash receipts, supplier payments and business scenarios with clear assumptions and practical next steps.",
    heading: "Cash flow forecasting and business advisory", intro: "Profit and cash are different questions. Build a forward view of money arriving and leaving, then use it to test decisions before committing to spending or growth.",
    sections: [
      { heading: "Start with payment timing", text: "A sales invoice is not always cash in the bank. We consider expected collection dates alongside supplier terms, staff pay, tax commitments, finance payments and planned investment. The forecast horizon and level of detail are agreed around your decisions." },
      { heading: "Test assumptions and alternatives", text: "What if a customer pays later, sales are quieter or a supplier changes terms? A base case and alternative scenarios can show where headroom is tight. Forecasts support judgement and do not guarantee funding or future results." },
      { heading: "Agree practical actions", text: "Actions might include chasing overdue invoices, reviewing ordering patterns or adjusting the timing of discretionary spending. We discuss the evidence and trade-offs, then review actual cash against the assumptions as information changes." },
      { heading: "Planning support and fees", text: "MSA Premium is £331.55 per month and includes defined budgeting, forecasting and advisory support alongside Business package reporting for up to 100 transactions. Standalone virtual finance director support is £299–£499 per month. Business plan and forecast projects are separately scoped at £199–£399. We agree the appropriate route and avoid duplicate charges." },
    ], faqs: [
      ["Can a forecast help a seasonal business?", "Yes. It can map expected seasonal receipts and payment commitments, making assumptions and potential cash pressure visible for discussion."],
      ["Is this investment or lending advice?", "No. It supports business planning and operational decisions. It does not include regulated investment advice or a promise of lending approval."],
      ["What records do you need first?", "Opening cash balances, outstanding invoices, expected receipts, regular costs and planned payments. We agree a secure process and any additional information after discussing the scope."],
    ], related: ["virtual-finance-director", "business-plans-financial-forecasts", "monthly-management-accounts"],
  },
};
