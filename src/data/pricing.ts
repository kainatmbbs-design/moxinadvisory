export const packages = [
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
    name: "MSA Growth",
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
export const packageAssumptions =
  "Payroll, tax returns, year-end accounts and complex VAT work are quoted separately. Packages cover current-month work within the stated transaction limits. Catch-up work, historical corrections and additional volume are agreed and priced separately. Your quote confirms the scope, total payable and any applicable VAT or software charges.";
export const transactionDefinition =
  "For these packages, one transaction means one bank or card statement entry requiring processing. MSA Growth includes the MSA Business allowance of up to 100 monthly transactions. Higher volumes and more complex records need a tailored quote.";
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
  Premium: "MSA Growth",
};
