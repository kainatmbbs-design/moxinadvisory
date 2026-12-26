export const financialHealth = {
  slug: "monthly-financial-health-reports-business-advisory",
  title: "Monthly financial reporting",
  path: "/services/monthly-financial-health-reports-business-advisory/",
  report: "/reports/moxin-sterling-sample-financial-health-report.pdf",
};
export { packages as monthlyPackages, packageAssumptions } from "./pricing.ts";
import { packageEnquiryHref } from "./pricing.ts";
export const advisoryHref = (plan = "", intent = "quote") =>
  plan
    ? packageEnquiryHref(plan)
    : `/contact/?service=${encodeURIComponent(financialHealth.title)}&intent=${intent}`;
export const reportingAreas = [
  {
    title: "Monthly profit and loss reports",
    text: "A regular summary of business income, direct costs, overheads and operating profit.",
    icon: "M4 3h16v18H4zM8 7h8M8 11h8M8 15h3",
  },
  {
    title: "Revenue and gross margin analysis",
    text: "Understand sales movements and what remains after direct costs, using your reconciled records.",
    icon: "M4 19h16M6 14l4-5 4 3 4-7",
  },
  {
    title: "Expense analysis",
    text: "Review spending categories, changes and questions to discuss before adjusting costs.",
    icon: "M5 20V10M12 20V4M19 20v-7",
  },
  {
    title: "Cash flow summaries",
    text: "Bring cash balances, customer invoices and supplier amounts into a clear monthly view.",
    icon: "M4 8h16v12H4zM8 8V4h8v4M8 14h8",
  },
  {
    title: "Financial performance commentary",
    text: "Explain the figures, highlight trends and identify practical questions and next steps for review.",
    icon: "M5 5h14v16H5zM9 3h6v4H9zM8 12l2 2 5-5M8 18h8",
  },
];
