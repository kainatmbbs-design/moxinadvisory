export const packageReductionPercent = 5;
const standardPackages = [
  {
    name: "MSA Essential",
    price: 99,
    transactions: 50,
    service: "Virtual bookkeeping",
    intro: "For sole traders with straightforward finances.",
    features: [
      "Bookkeeping",
      "Up to 50 monthly transactions",
      "Bank reconciliation",
      "Income and expense summary",
      "Email support",
    ],
  },
  {
    name: "MSA Business",
    price: 199,
    transactions: 100,
    service: "Monthly financial reporting",
    intro: "For established small businesses.",
    features: [
      "Up to 100 monthly transactions",
      "Monthly management accounts",
      "Bank reconciliations",
      "Profit and loss reporting",
      "Cash flow summary",
      "Financial performance commentary",
    ],
  },
  {
    name: "MSA Premium",
    price: 349,
    transactions: 100,
    service: "Virtual finance director",
    intro: "For growing businesses requiring financial support.",
    features: [
      "Everything in MSA Business",
      "Up to 100 monthly transactions included",
      "Budgeting and forecasting",
      "Financial KPI dashboard",
      "Cost and profitability analysis",
      "Monthly advisory meeting",
      "Business performance review",
    ],
  },
];
export const packages = standardPackages.map((plan) => ({
  ...plan,
  previousPrice: plan.price,
  price: Math.round(plan.price * (100 - packageReductionPercent)) / 100,
}));
export const packageMoney = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
export const packageAssumptions =
  "Payroll, tax returns, year-end accounts and complex VAT work are quoted separately. Packages cover current-month work within the stated transaction limits. Catch-up work, historical corrections and additional volume are agreed and priced separately. Your quote confirms the scope, total payable and any applicable VAT or software charges.";
export const transactionDefinition =
  "For these packages, one transaction means one bank or card statement entry requiring processing. MSA Premium includes the MSA Business allowance of up to 100 monthly transactions. Higher volumes and more complex records need a tailored quote.";
export const packageEnquiryHref = (name: string) => {
  const plan = packages.find((p) => p.name === name);
  return `/contact/?service=${encodeURIComponent(plan?.service || "Monthly financial reporting")}${plan ? `&package=${encodeURIComponent(plan.name)}` : ""}&intent=quote`;
};
export const separateServices = [
  "Payroll",
  "Tax returns",
  "Year-end accounts",
  "Complex VAT work",
];
export const legacyPackageNames: Record<string, string> = {
  Essential: "MSA Essential",
  Business: "MSA Business",
  Premium: "MSA Premium",
  "MSA Growth": "MSA Premium",
};

export function packageCoverage(slug: string) {
  const [, business, premium] = packages;
  switch (slug) {
    case "sole-trader-accounting":
      return { label: "Straightforward sole trader records", plans: [packages[0]], note: "MSA Essential covers straightforward sole-trader bookkeeping up to 50 monthly transactions. Self Assessment and other tax returns are quoted separately." };
    case "small-business-accounting":
    case "limited-company-accounting":
    case "restaurant-takeaway-accounting":
    case "monthly-management-accounts":
      return { label: "Monthly reporting options", plans: [business, premium], note: "These packages cover up to 100 monthly transactions. Higher volumes, payroll, tax returns, year-end accounts and complex VAT work require separate quotes. Standalone reporting uses complete, reconciled records." };
    case "cash-flow-forecasting-business-advisory":
      return { label: "Ongoing planning support", plans: [premium], note: "MSA Premium includes defined forecasting and advisory support with the Business reporting allowance. A standalone forecast or different advisory scope is quoted separately." };
    case "bookkeeping":
      return {
        label: "Monthly package options",
        plans: packages,
        note: "Package bookkeeping is limited to the stated monthly transaction allowance. Standalone virtual bookkeeping has its separately agreed scope.",
      };
    case "monthly-financial-health-reports-business-advisory":
      return {
        label: "Reporting included in",
        plans: [business, premium],
        note: "MSA Essential covers bookkeeping only. Choose MSA Business for monthly reporting or MSA Premium for additional planning and advisory support.",
      };
    case "virtual-finance-director":
      return {
        label: "Related monthly package",
        plans: [premium],
        note: "MSA Premium combines defined reporting, forecasting and a monthly advisory meeting. The standalone virtual finance director scope is agreed separately.",
      };
    case "business-plans-financial-forecasts":
      return {
        label: "Business plans quoted separately",
        plans: [],
        related: [premium],
        note: "A full business plan and three-year forecast project is quoted separately. MSA Premium includes ongoing budgeting and forecasting, not the full business-plan project.",
      };
    case "self-assessment":
      return {
        label: "Quoted separately from all packages",
        plans: [],
        note: "Self Assessment returns are charged per return and are not included in MSA Essential, MSA Business or MSA Premium.",
      };
    case "payroll":
      return {
        label: "Quoted separately from all packages",
        plans: [],
        note: "Payroll is not included in the monthly packages. We confirm its scope and fee separately.",
      };
    case "annual-accounts-corporation-tax":
      return {
        label: "Quoted separately from all packages",
        plans: [],
        note: "Year-end accounts and tax returns are not included in the monthly packages.",
      };
    case "vat":
      return {
        label: "Separate VAT scope",
        plans: [],
        note: "VAT submissions and complex VAT work are quoted separately. Standalone virtual bookkeeping can include VAT preparation support.",
      };
    case "management-accounts-cash-flow":
      return {
        label: "Related monthly packages",
        plans: [business, premium],
        note: "MSA Business includes monthly reporting and a cash flow summary. Budgeting, forecasting and advisory support are included in MSA Premium.",
      };
    default:
      return {
        label: "Discuss your scope",
        plans: [],
        note: "We will confirm the suitable package or separate service quote.",
      };
  }
}
