export const primaryServices = [
  {
    slug: "monthly-financial-health-reports-business-advisory",
    title: "Monthly financial reporting",
    short: "A clearer view every month",
    minPrice: 199,
    maxPrice: 199,
    fee: "£199",
    unit: "per month",
    description:
      "Monthly profit and loss reporting, margin and expense analysis, cash flow summaries and financial performance commentary.",
    audience:
      "Small limited companies, restaurants, retailers and contractors that want a regular view of business performance.",
    includes: [
      "Monthly profit and loss reports",
      "Revenue and gross margin analysis",
      "Expense analysis",
      "Cash flow summaries",
      "Financial performance commentary",
    ],
    needs: [
      "Complete and reconciled accounting records",
      "Your reporting period and business priorities",
      "Relevant bank balances and outstanding customer and supplier information",
    ],
    note: "Standalone reporting assumes complete, reconciled records. If you also need bookkeeping, discuss MSA Business and its transaction limit. Services already included in a package are not charged twice.",
    faq: "Is bookkeeping included in the reporting fee?",
    answer:
      "The standalone reporting service uses your complete, reconciled records. MSA Business combines monthly bookkeeping and reporting for up to 100 transactions. We will agree the right scope and avoid charging twice for work included in your package.",
  },
  {
    slug: "bookkeeping",
    title: "Virtual bookkeeping",
    short: "Organised records, maintained remotely",
    minPrice: 149,
    maxPrice: 149,
    fee: "£149",
    unit: "per month",
    description:
      "Remote bookkeeping support for sole traders, tradespeople and small businesses. Keep income, expenses and balances organised.",
    audience:
      "Sole traders, tradespeople and small businesses that need help maintaining day-to-day records.",
    includes: [
      "Income and expense categorisation",
      "Bank reconciliations",
      "Debtor and creditor reconciliations",
      "Monthly bookkeeping reports",
      "VAT preparation support",
    ],
    needs: [
      "Bank and card statements",
      "Sales and purchase records with supporting receipts",
      "Access to your agreed bookkeeping system through a secure process",
    ],
    note: "The £149 monthly service covers the agreed bookkeeping scope and volume. MSA Essential is a narrower package for up to 50 monthly transactions. VAT preparation support does not include tax submissions or complex VAT work.",
    faq: "How is this different from MSA Essential?",
    answer:
      "MSA Essential is £94.05 per month for straightforward sole-trader finances and up to 50 monthly transactions. Virtual bookkeeping is a separate £149 monthly service including debtor and creditor reconciliations, monthly reports and VAT preparation support, with volume and scope agreed in your quote.",
  },
  {
    slug: "self-assessment",
    title: "Self Assessment services",
    short: "A clear route through your return",
    minPrice: 99,
    maxPrice: 299,
    fee: "£99–£299",
    unit: "per return",
    description:
      "Income and expense review, allowable expense assessment, tax calculations, and Self Assessment return preparation and submission.",
    audience:
      "Uber drivers, Amazon Flex drivers, freelancers, landlords and contractors who need help with a Self Assessment return.",
    includes: [
      "Income and expense review",
      "Allowable expense assessment based on your circumstances",
      "Tax calculations",
      "Tax return preparation and submission with your authorisation",
    ],
    needs: [
      "Income and expense records for the relevant tax year",
      "Details of other income, including rental income where relevant",
      "Previous return information and relevant changes, shared securely after engagement",
    ],
    note: "The £99–£299 fee is per return. Your quote depends on income sources, complexity and the records provided. Self Assessment is not included in monthly packages.",
    faq: "Will you submit my return?",
    answer:
      "Return preparation and submission can be included in the agreed scope. We review the information with you and obtain your authorisation before submitting. Allowable expenses depend on your circumstances; no tax saving is guaranteed.",
  },
  {
    slug: "virtual-finance-director",
    title: "Virtual finance director",
    short: "Regular financial direction",
    minPrice: 299,
    maxPrice: 499,
    fee: "£299–£499",
    unit: "per month",
    description:
      "Financial performance reviews, budgeting, forecasting and monthly advisory support for growing businesses without an internal finance manager.",
    audience:
      "Growing businesses that want regular financial support without an internal finance manager.",
    includes: [
      "Financial performance reviews",
      "Budgeting and forecasting",
      "Cost reduction analysis",
      "Cash flow planning",
      "Monthly advisory meeting",
    ],
    needs: [
      "Up-to-date management and bookkeeping records",
      "Business plans, budgets and forecast assumptions",
      "Expected receipts, payment commitments and your priorities",
    ],
    note: "The monthly fee depends on the agreed advisory scope and complexity. MSA Premium is a £331.55 monthly package that combines MSA Business reporting with defined forecasting and advisory support.",
    faq: "Is this an appointment as a company director?",
    answer:
      "This is a financial reporting and advisory service, not an appointment as a statutory company director. We agree responsibilities and the scope before work starts. It does not include investment advice or guaranteed business outcomes.",
  },
  {
    slug: "business-plans-financial-forecasts",
    title: "Business plans & financial forecasts",
    short: "Put your plans into figures",
    minPrice: 199,
    maxPrice: 399,
    fee: "£199–£399",
    unit: "per project",
    description:
      "Professional business plans, three-year financial forecasts, cash flow projections and break-even analysis for new ventures and funding conversations.",
    audience:
      "Start-ups, entrepreneurs and businesses seeking funding that need a structured plan and financial forecasts.",
    includes: [
      "Professional business plans",
      "Three-year financial forecasts",
      "Cash flow projections",
      "Break-even analysis",
      "Profitability assessments",
    ],
    needs: [
      "An outline of your business, market and plans",
      "Expected sales, direct costs and operating expenses",
      "Funding requirements and the assumptions behind your forecast",
    ],
    note: "The £199–£399 project fee depends on the scope and information required. Forecasts are based on agreed assumptions and do not guarantee profitability, lending or funding approval.",
    faq: "Does a business plan guarantee funding?",
    answer:
      "No. Lenders and other funding providers make their own decisions. We help organise the plan and financial projections, making assumptions clear so they can be reviewed and discussed.",
  },
];
export const serviceBySlug = (slug: string) =>
  primaryServices.find((service) => service.slug === slug);
export const serviceEnquiryHref = (title: string) =>
  `/contact/?service=${encodeURIComponent(title)}`;
export const legacyServiceNames: Record<string, string> = {
  Bookkeeping: "Virtual bookkeeping",
  "Self Assessment": "Self Assessment services",
  "Monthly Financial Health Reports & Business Advisory":
    "Monthly financial reporting",
};
