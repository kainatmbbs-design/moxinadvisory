export const financialHealth = {
  slug: "monthly-financial-health-reports-business-advisory",
  title: "Monthly Financial Health Reports & Business Advisory",
  path: "/services/monthly-financial-health-reports-business-advisory/",
  report: "/reports/moxin-sterling-sample-financial-health-report.pdf",
};
export const monthlyPackages = [
  {
    name: "Essential",
    price: 99,
    intro: "A clear monthly view of your finances.",
    features: [
      "Monthly financial summary",
      "Income and expense analysis",
      "Profitability review",
      "Monthly PDF report",
      "Practical recommendations",
    ],
  },
  {
    name: "Business",
    price: 199,
    intro: "More detail, with time to talk it through.",
    features: [
      "Everything in Essential",
      "Monthly management accounts",
      "Financial KPI dashboard",
      "Cash flow analysis",
      "Monthly variance analysis",
      "30-minute consultation",
    ],
  },
  {
    name: "Premium",
    price: 299,
    intro: "Reporting and planning with regular advice.",
    features: [
      "Everything in Business",
      "Budgeting and forecasting",
      "Cost reduction analysis",
      "Detailed profitability analysis",
      "Monthly advisory meeting",
      "Financial action plan",
    ],
  },
];
export const packageAssumptions =
  "Prices assume complete and reconciled accounting records. Bookkeeping, tax submissions and historical corrections are quoted separately. Your personalised quote will confirm the scope, total payable and any applicable VAT or software charges before you commit.";
export const advisoryHref = (plan = "", intent = "quote") =>
  `/contact/?service=${encodeURIComponent(financialHealth.title)}${plan ? `&package=${encodeURIComponent(plan)}` : ""}&intent=${intent}`;
export const reportingAreas = [
  {
    title: "Monthly management accounts",
    text: "A monthly profit and loss view, balance sheet information and a discussion of the figures within the agreed scope.",
    icon: "M4 3h16v18H4zM8 7h8M8 11h8M8 15h3",
  },
  {
    title: "Financial health reports",
    text: "A readable summary of trading, cash and working capital, highlighting the questions that deserve your attention.",
    icon: "M4 19h16M6 14l4-5 4 3 4-7",
  },
  {
    title: "Profitability & gross margins",
    text: "Understand what remains after direct costs, and where products, projects or services need a closer look.",
    icon: "M6 18 18 6M7 7h.01M17 17h.01",
  },
  {
    title: "Revenue & expense analysis",
    text: "See how sales and costs move each month. Separate changes in trading activity from changes in spending.",
    icon: "M5 20V10M12 20V4M19 20v-7",
  },
  {
    title: "Cash flow monitoring",
    text: "Review cash balances, expected receipts and upcoming payments. Identify potential pressure before making commitments.",
    icon: "M4 8h16v12H4zM8 8V4h8v4M8 14h8",
  },
  {
    title: "Budget versus actual analysis",
    text: "Compare results with your plan, investigate differences and revisit the assumptions behind your forecast.",
    icon: "M4 5h16v14H4zM4 10h16M11 5v14",
  },
  {
    title: "Financial KPI dashboards",
    text: "Follow a focused set of measures such as operating margin, revenue movements and outstanding customer balances.",
    icon: "M3 4h18v14H3zM8 22h8M12 18v4M6 14l4-4 4 2 4-5",
  },
  {
    title: "Debtor & creditor analysis",
    text: "Review unpaid customer invoices, overdue balances and supplier amounts due to support a practical payment routine.",
    icon: "M3 8h18M7 4 3 8l4 4M21 16H3M17 12l4 4-4 4",
  },
  {
    title: "Business performance recommendations",
    text: "Turn observations into a short action plan with priorities, owners and next steps. Recommendations depend on your circumstances.",
    icon: "M5 5h14v16H5zM9 3h6v4H9zM8 12l2 2 5-5M8 18h8",
  },
];
