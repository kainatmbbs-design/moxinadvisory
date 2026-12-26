import { financialComparison, movementTone } from "./financial-comparison";
import {
  demoMonths,
  summarise,
  money,
  commentary,
  recommendations,
} from "./financial-demo";
export function initFinancialDashboard(root: HTMLElement) {
  const select = root.querySelector<HTMLSelectElement>("#report-month")!;
  const text = (selector: string, value: string) => {
    root.querySelector<HTMLElement>(selector)!.textContent = value;
  };
  const svgNode = (
    tag: string,
    attributes: Record<string, string | number>,
    content?: string,
  ) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes))
      node.setAttribute(key, String(value));
    if (content !== undefined) node.textContent = content;
    return node;
  };
  function render(index: number, announce = false) {
    const month = demoMonths[index];
    const stats = summarise(month);
    const values = [
      money(month.revenue),
      money(stats.grossProfit),
      money(stats.profit),
      `${stats.margin.toFixed(1)}%`,
      money(month.cash),
      money(month.invoices),
    ];
    values.forEach((value, i) => text(`[data-metric="${i}"]`, value));
    text("[data-commentary]", commentary(index));
    text("[data-overdue]", money(month.overdue));
    text("[data-creditors]", money(month.creditors));
    const actions = root.querySelector("[data-recommendations]")!;
    actions.replaceChildren(
      ...recommendations(index).map((action) => {
        const li = document.createElement("li");
        li.textContent = action;
        return li;
      }),
    );
    const review = financialComparison(index);
    text("[data-review-month]", review.month);
    text("[data-insight-title]", review.title);
    text("[data-insight]", review.insight);
    text("[data-current-month]", review.month);
    text("[data-previous-month]", review.previous);
    for (const row of review.trading) {
      const element = root.querySelector<HTMLElement>(
        `[data-trading-row="${row.key}"]`,
      )!;
      element.querySelector("[data-row-current]")!.textContent = money(
        row.value,
      );
      element.querySelector(
        "[data-row-current]",
      )!.parentElement!.dataset.label = review.month;
      element.querySelector("[data-row-previous]")!.textContent =
        row.previous === undefined ? "—" : money(row.previous);
      element.querySelector(
        "[data-row-previous]",
      )!.parentElement!.dataset.label = review.previous;
      element.querySelector("[data-row-change]")!.textContent =
        row.movement.amount;
      element.querySelector("[data-row-percentage]")!.textContent =
        row.movement.percentage;
      element.querySelector("[data-row-movement]")!.className =
        `trading-movement tone-${movementTone(row.key, row.movement.delta)}`;
    }
    for (const row of review.balances) {
      const element = root.querySelector(`[data-balance-row="${row.key}"]`)!;
      element.querySelector("[data-balance-current]")!.textContent = money(
        row.value,
      );
      const change = element.querySelector("[data-balance-change]")!;
      const detail = document.createElement("small");
      detail.textContent = row.movement.percentage;
      change.replaceChildren(
        document.createTextNode(row.movement.amount + " "),
        detail,
      );
    }
    for (const row of review.budgets) {
      const element = root.querySelector(`[data-budget-row="${row.key}"]`)!;
      element.querySelector("[data-budget-actual]")!.textContent = money(
        row.actual,
      );
      element.querySelector("[data-budget-plan]")!.textContent = money(
        row.budget,
      );
      const variance = element.querySelector("[data-budget-variance]")!;
      variance.textContent = row.variance;
      variance.className = `tone-${row.tone}`;
      element.querySelector("[data-budget-detail]")!.textContent = row.detail;
      element.querySelector("[data-budget-attainment]")!.textContent =
        row.attainment;
      element.querySelector<HTMLElement>(
        "[data-budget-progress]",
      )!.style.width = `${row.progress}%`;
    }
    const chart = root.querySelector<SVGElement>("[data-trend]")!;
    chart.replaceChildren();
    chart.setAttribute(
      "aria-label",
      `Fictional revenue and operating profit trend from January to ${month.label}. Exact values are in the monthly data table.`,
    );
    const x = (i: number) => 68 + i * 99;
    const y = (value: number) => 220 - (value / 20000) * 185;
    for (let value = 0; value <= 20000; value += 5000) {
      chart.append(
        svgNode("line", {
          x1: 68,
          y1: y(value),
          x2: 563,
          y2: y(value),
          stroke: "#e4e0d8",
        }),
        svgNode(
          "text",
          {
            x: 56,
            y: y(value) + 4,
            "text-anchor": "end",
            fill: "#5c6875",
            "font-size": 12,
          },
          value ? `£${value / 1000}k` : "£0",
        ),
      );
    }
    const visible = demoMonths.slice(0, index + 1);
    visible.forEach((m, i) =>
      chart.append(
        svgNode(
          "text",
          {
            x: x(i),
            y: 248,
            "text-anchor": "middle",
            fill: "#23374a",
            "font-size": 13,
          },
          m.short,
        ),
      ),
    );
    const series = [
      { color: "#08233f", dash: "", values: visible.map((m) => m.revenue) },
      {
        color: "#85612b",
        dash: "6 5",
        values: visible.map((m) => summarise(m).profit),
      },
    ];
    for (const item of series) {
      chart.append(
        svgNode("polyline", {
          points: item.values
            .map((value, i) => `${x(i)},${y(value)}`)
            .join(" "),
          fill: "none",
          stroke: item.color,
          "stroke-width": 3,
          "stroke-dasharray": item.dash,
        }),
      );
      item.values.forEach((value, i) =>
        chart.append(
          svgNode("circle", { cx: x(i), cy: y(value), r: 4, fill: item.color }),
        ),
      );
    }
    const expenses = root.querySelector("[data-expenses]")!;
    expenses.replaceChildren(
      ...Object.entries(month.expenses).map(([label, value]) => {
        const row = document.createElement("div");
        row.className = "expense-row";
        const title = document.createElement("div");
        const name = document.createElement("span");
        name.textContent = label;
        const amount = document.createElement("strong");
        amount.textContent = money(value);
        title.append(name, amount);
        const track = document.createElement("div");
        track.className = "expense-track";
        const bar = document.createElement("span");
        bar.style.width = `${(value / stats.expenses) * 100}%`;
        track.append(bar);
        row.append(title, track);
        return row;
      }),
    );
    text(
      "[data-expense-total]",
      `Total operating expenses: ${money(stats.expenses)}. Cost of sales: ${money(month.costOfSales)} (excluded from this chart).`,
    );
    if (announce)
      text(
        ".dashboard-status",
        `Showing ${month.label}. Revenue ${money(month.revenue)}; operating profit ${money(stats.profit)}; margin ${stats.margin.toFixed(1)}%. All figures are fictional.`,
      );
  }
  select.addEventListener("change", () => render(Number(select.value), true));
  render(Number(select.value));
}
