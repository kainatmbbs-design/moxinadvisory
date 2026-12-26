import test from "node:test";
import assert from "node:assert/strict";
import {
  demoMonths,
  summarise,
  commentary,
  recommendations,
  money,
} from "../src/lib/financial-demo.ts";
import {
  monthlyPackages,
  advisoryHref,
  financialHealth,
} from "../src/data/financial-health.ts";
import { createEmailDraft } from "../src/lib/enquiry.ts";
test("every fictional month reconciles and working-capital balances remain distinct", () => {
  assert.equal(demoMonths.length, 6);
  for (const month of demoMonths) {
    const s = summarise(month);
    assert.equal(s.grossProfit, month.revenue - month.costOfSales);
    assert.equal(
      s.profit,
      month.revenue -
        month.costOfSales -
        Object.values(month.expenses).reduce((a, b) => a + b, 0),
    );
    assert.equal(s.margin, (s.profit / month.revenue) * 100);
    assert.ok(month.overdue <= month.invoices);
    assert.ok(month.cash >= 0 && month.creditors >= 0);
  }
  const june = demoMonths.at(-1);
  const summary = summarise(june);
  assert.deepEqual(
    [
      june.revenue,
      summary.grossProfit,
      summary.profit,
      summary.margin.toFixed(1),
      june.cash,
      june.invoices,
    ],
    [18500, 10000, 5800, "31.4", 8400, 6200],
  );
});
test("commentary and recommended actions use the selected month, with no invented prior January comparison", () => {
  assert.match(commentary(0), /no previous-month comparison/);
  assert.match(commentary(5), /3.4% higher/);
  for (let i = 0; i < demoMonths.length; i++) {
    assert.ok(commentary(i).includes(money(summarise(demoMonths[i]).profit)));
    assert.ok(recommendations(i)[0].includes(money(demoMonths[i].overdue)));
  }
});
test("all package links reach the existing contact flow with the correct service and price", () => {
  assert.deepEqual(
    monthlyPackages.map((p) => p.price),
    [94.05, 189.05, 331.55],
  );
  for (const plan of monthlyPackages) {
    const url = new URL(advisoryHref(plan.name), "https://moxinadvisory.com");
    assert.equal(url.pathname, "/contact/");
    assert.equal(url.searchParams.get("service"), plan.service);
    assert.equal(url.searchParams.get("package"), plan.name);
  }
});
test("financial enquiry email draft includes package and additional requirements", () => {
  const draft = new URL(
    createEmailDraft("contact@moxinadvisory.com", {
      name: "Example Owner",
      email: "owner@example.com",
      business: "Example & Co",
      type: "Limited company",
      service: financialHealth.title,
      package: "MSA Premium",
      message: "Please discuss forecasting.",
    }),
  );
  assert.equal(draft.pathname, "contact@moxinadvisory.com");
  assert.match(
    draft.searchParams.get("body"),
    /Preferred package: MSA Premium/,
  );
  assert.match(draft.searchParams.get("body"), /Example & Co/);
  assert.match(draft.searchParams.get("body"), /Please discuss forecasting/);
});
