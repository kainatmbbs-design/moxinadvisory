import test from "node:test";
import assert from "node:assert/strict";
import {
  financialComparison,
  movement,
  movementTone,
} from "../src/lib/financial-comparison.ts";
test("February review separates trading, working capital and available budgets", () => {
  const report = financialComparison(1);
  assert.equal(report.trading.length, 4);
  assert.equal(report.balances.length, 3);
  assert.equal(report.budgets.length, 2);
  assert.equal(
    report.insight,
    "Revenue increased by £1,300; operating profit increased by £550.",
  );
  assert.equal(report.trading[0].movement.amount, "+£1,300");
  assert.equal(report.trading[0].movement.percentage, "9.0% increase");
  assert.equal(report.trading[3].movement.amount, "+£550");
  assert.equal(report.trading[3].movement.percentage, "16.2% increase");
  assert.equal(report.budgets[0].variance, "£200 below plan");
  assert.equal(report.budgets[1].variance, "£50 below plan");
  assert.equal(report.balances[1].value, 5400);
});
test("all six periods reconcile comparisons and budget attainment", () => {
  for (let i = 0; i < 6; i++) {
    const report = financialComparison(i);
    for (const row of [...report.trading, ...report.balances])
      assert.equal(
        row.movement.delta,
        row.previous === undefined ? null : row.value - row.previous,
      );
    for (const row of report.budgets) {
      assert.equal(
        row.attainment,
        `${((row.actual / row.budget) * 100).toFixed(1)}% of plan`,
      );
      assert.ok(row.progress >= 0 && row.progress <= 100);
    }
  }
  const january = financialComparison(0);
  assert.match(january.insight, /first month/);
  assert.ok(january.trading.every((row) => row.movement.delta === null));
});
test("movement labels handle reductions, unchanged balances and zero denominators", () => {
  assert.equal(movement(90, 100).percentage, "10.0% decrease");
  assert.equal(movement(100, 100).percentage, "No change");
  assert.equal(movement(100, 0).percentage, "No percentage comparison");
  assert.equal(movement(100).amount, "—");
  assert.equal(movementTone("expenses", 50), "attention");
  assert.equal(movementTone("expenses", -50), "positive");
  assert.equal(movementTone("revenue", 50), "positive");
  assert.equal(movementTone("operating-profit", -50), "attention");
  assert.throws(() => financialComparison(-1), RangeError);
  assert.throws(() => financialComparison(6), RangeError);
});
