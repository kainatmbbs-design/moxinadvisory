import test from "node:test";
import assert from "node:assert/strict";
import {
  packages,
  packageMoney,
  packageCoverage,
  legacyPackageNames,
} from "../src/data/pricing.ts";
import { primaryServices } from "../src/data/business-services.ts";
test("all three monthly package prices are exactly 5% lower with two decimal places", () => {
  assert.deepEqual(
    packages.map((p) => [p.name, p.previousPrice, p.price]),
    [
      ["MSA Essential", 99, 94.05],
      ["MSA Business", 199, 189.05],
      ["MSA Premium", 349, 331.55],
    ],
  );
  for (const p of packages) {
    assert.equal(Math.round(p.price * 100), Math.round(p.previousPrice * 95));
    assert.match(packageMoney(p.price), /^£\d+\.\d{2}$/);
  }
  assert.deepEqual(
    packages.map((p) => p.transactions),
    [50, 100, 100],
  );
});
test("service links identify the correct packages without bundling separate work", () => {
  assert.deepEqual(
    packageCoverage("bookkeeping").plans.map((p) => p.name),
    ["MSA Essential", "MSA Business", "MSA Premium"],
  );
  assert.deepEqual(
    packageCoverage(
      "monthly-financial-health-reports-business-advisory",
    ).plans.map((p) => p.name),
    ["MSA Business", "MSA Premium"],
  );
  assert.deepEqual(
    packageCoverage("virtual-finance-director").plans.map((p) => p.name),
    ["MSA Premium"],
  );
  assert.equal(packageCoverage("self-assessment").plans.length, 0);
  assert.equal(
    packageCoverage("business-plans-financial-forecasts").plans.length,
    0,
  );
  assert.equal(packageCoverage("payroll").plans.length, 0);
  assert.equal(
    packageCoverage("annual-accounts-corporation-tax").plans.length,
    0,
  );
  assert.match(
    packageCoverage("business-plans-financial-forecasts").note,
    /not the full business-plan project/,
  );
});
test("old Growth links select Premium while standalone service fees stay unchanged", () => {
  assert.equal(legacyPackageNames["MSA Growth"], "MSA Premium");
  assert.equal(legacyPackageNames.Premium, "MSA Premium");
  assert.deepEqual(
    primaryServices.map((s) => [s.minPrice, s.maxPrice]),
    [
      [199, 199],
      [149, 149],
      [99, 299],
      [299, 499],
      [199, 399],
    ],
  );
});
