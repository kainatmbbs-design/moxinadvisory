import demo from "../data/financial-demo.json" with { type: "json" };
export const demoMonths = demo.months;
export type DemoMonth = (typeof demoMonths)[number];
export const money = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(value);
export function summarise(month: DemoMonth) {
  const expenses = Object.values(month.expenses).reduce(
    (total, value) => total + value,
    0,
  );
  const grossProfit = month.revenue - month.costOfSales;
  const profit = grossProfit - expenses;
  return {
    expenses,
    grossProfit,
    profit,
    margin: (profit / month.revenue) * 100,
    grossMargin: (grossProfit / month.revenue) * 100,
  };
}
export function commentary(index: number) {
  const month = demoMonths[index];
  const stats = summarise(month);
  const previous = demoMonths[index - 1];
  const movement = previous
    ? `Revenue is ${((month.revenue / previous.revenue - 1) * 100).toFixed(1)}% higher than the previous month.`
    : "This is the first month in the demonstration series; no previous-month comparison is available.";
  return `${movement} Gross margin is ${stats.grossMargin.toFixed(1)}%, with operating costs of ${money(stats.expenses)}. Operating profit is ${money(stats.profit)}, ${money(Math.abs(stats.profit - month.budgetProfit))} ${stats.profit < month.budgetProfit ? "below" : "above"} the illustrative budget. Profit is not the same as available cash: ${money(month.invoices)} remains in unpaid customer invoices.`;
}
export function recommendations(index: number) {
  const month = demoMonths[index];
  return [
    `Agree a collection plan for ${money(month.overdue)} of overdue invoices. Assign a follow-up date and owner to each.`,
    `Review ${money(month.creditors)} owed to suppliers against agreed payment dates before committing the ${money(month.cash)} cash balance.`,
    `Investigate the ${money(Math.abs(month.revenue - month.budgetRevenue))} revenue gap to budget. Review sales mix and direct costs before changing prices.`,
  ];
}
