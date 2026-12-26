import { demoMonths, summarise, money } from "./financial-demo.ts";

export function movement(current: number, previous?: number) {
  if (previous === undefined)
    return {
      delta: null,
      amount: "—",
      percentage: "First month",
      direction: "neutral",
    };
  const delta = current - previous;
  const direction =
    delta > 0 ? "increase" : delta < 0 ? "decrease" : "unchanged";
  return {
    delta,
    amount: `${delta > 0 ? "+" : delta < 0 ? "−" : ""}${money(Math.abs(delta))}`,
    percentage:
      previous === 0
        ? "No percentage comparison"
        : delta === 0
          ? "No change"
          : `${(Math.abs(delta / previous) * 100).toFixed(1)}% ${direction}`,
    direction,
  };
}
export function financialComparison(index: number) {
  if (!Number.isInteger(index) || index < 0 || index >= demoMonths.length)
    throw new RangeError("Unknown demonstration month");
  const month = demoMonths[index];
  const previous = demoMonths[index - 1];
  const current = summarise(month);
  const last = previous ? summarise(previous) : undefined;
  const trading = [
    {
      key: "revenue",
      label: "Revenue",
      value: month.revenue,
      previous: previous?.revenue,
    },
    {
      key: "gross-profit",
      label: "Gross profit",
      value: current.grossProfit,
      previous: last?.grossProfit,
    },
    {
      key: "expenses",
      label: "Operating expenses",
      value: current.expenses,
      previous: last?.expenses,
    },
    {
      key: "operating-profit",
      label: "Operating profit",
      value: current.profit,
      previous: last?.profit,
    },
  ].map((row) => ({ ...row, movement: movement(row.value, row.previous) }));
  const balances = [
    {
      key: "cash",
      label: "Cash balance",
      note: "Cash held at month end",
      value: month.cash,
      previous: previous?.cash,
    },
    {
      key: "invoices",
      label: "Customer invoices",
      note: "Unpaid customer balances",
      value: month.invoices,
      previous: previous?.invoices,
    },
    {
      key: "suppliers",
      label: "Supplier balances",
      note: "Amounts owed to suppliers",
      value: month.creditors,
      previous: previous?.creditors,
    },
  ].map((row) => ({ ...row, movement: movement(row.value, row.previous) }));
  const budgets = [
    {
      key: "revenue",
      label: "Revenue",
      actual: month.revenue,
      budget: month.budgetRevenue,
    },
    {
      key: "profit",
      label: "Operating profit",
      actual: current.profit,
      budget: month.budgetProfit,
    },
  ].map((row) => {
    const delta = row.actual - row.budget;
    const percentage = Math.abs(delta / row.budget) * 100;
    return {
      ...row,
      variance:
        delta === 0
          ? "On plan"
          : `${money(Math.abs(delta))} ${delta < 0 ? "below" : "above"} plan`,
      detail:
        delta === 0
          ? "No variance"
          : `${percentage.toFixed(1)}% ${delta < 0 ? "below" : "above"} plan`,
      tone: delta < 0 ? "attention" : delta > 0 ? "positive" : "neutral",
      progress: Math.max(0, Math.min(100, (row.actual / row.budget) * 100)),
      attainment: `${((row.actual / row.budget) * 100).toFixed(1)}% of plan`,
    };
  });
  const sentence = (label: string, value: number, lastValue: number) =>
    value === lastValue
      ? `${label} was unchanged`
      : `${label} ${value > lastValue ? "increased" : "decreased"} by ${money(Math.abs(value - lastValue))}`;
  const insight =
    previous && last
      ? `${sentence("Revenue", month.revenue, previous.revenue)}; ${sentence("operating profit", current.profit, last.profit)}.`
      : "January is the first month in this fictional series. Select another month to compare trading performance.";
  return {
    month: month.label,
    previous: previous?.label || "Previous month",
    trading,
    balances,
    budgets,
    insight,
    title: !last
      ? "Your first month in view."
      : current.profit > last.profit
        ? "A stronger month for trading."
        : current.profit < last.profit
          ? "A month to look at more closely."
          : "Operating profit held steady.",
  };
}
export function movementTone(key: string, delta: number | null) {
  if (delta === null || delta === 0) return "neutral";
  if (key === "expenses") return delta > 0 ? "attention" : "positive";
  return delta > 0 ? "positive" : "attention";
}
