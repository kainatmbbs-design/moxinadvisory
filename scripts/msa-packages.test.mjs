import test from "node:test";
import assert from "node:assert/strict";
import {
  packages,
  packageAssumptions,
  packageEnquiryHref,
  legacyPackageNames,
} from "../src/data/pricing.ts";
import {
  primaryServices,
  legacyServiceNames,
} from "../src/data/business-services.ts";
import { createEmailDraft } from "../src/lib/enquiry.ts";
test("MSA packages match the approved prices, allowances and scope", () => {
  assert.deepEqual(
    packages.map((p) => [p.name, p.price, p.transactions]),
    [
      ["MSA Essential", 94.05, 50],
      ["MSA Business", 189.05, 100],
      ["MSA Premium", 331.55, 100],
    ],
  );
  assert.ok(packages[0].features.includes("Bookkeeping"));
  assert.ok(packages[0].features.includes("Email support"));
  assert.ok(packages[1].features.includes("Monthly management accounts"));
  assert.ok(packages[1].features.includes("Financial performance commentary"));
  assert.ok(packages[2].features.includes("Everything in MSA Business"));
  assert.ok(packages[2].features.includes("Monthly advisory meeting"));
  for (const excluded of [
    "Payroll",
    "tax returns",
    "year-end accounts",
    "complex VAT work",
  ])
    assert.ok(packageAssumptions.includes(excluded));
});
test("five standalone offerings use the approved monthly, return and project fees", () => {
  assert.deepEqual(
    primaryServices.map((s) => [s.minPrice, s.maxPrice, s.unit]),
    [
      [199, 199, "per month"],
      [149, 149, "per month"],
      [99, 299, "per return"],
      [299, 499, "per month"],
      [199, 399, "per project"],
    ],
  );
  assert.ok(
    primaryServices[1].includes.includes("Debtor and creditor reconciliations"),
  );
  assert.ok(
    primaryServices[4].includes.includes("Three-year financial forecasts"),
  );
  assert.ok(primaryServices[2].audience.includes("Uber drivers"));
  assert.ok(primaryServices[2].audience.includes("Amazon Flex drivers"));
});
test("each package enquiry selects its proper service rather than offering reporting in Essential", () => {
  for (const p of packages) {
    const url = new URL(
      packageEnquiryHref(p.name),
      "https://moxinadvisory.com",
    );
    assert.equal(url.pathname, "/contact/");
    assert.equal(url.searchParams.get("package"), p.name);
    assert.equal(url.searchParams.get("service"), p.service);
    assert.ok(primaryServices.some((s) => s.title === p.service));
  }
  assert.equal(packages[0].service, "Virtual bookkeeping");
  assert.equal(packages[2].service, "Virtual finance director");
});
test("old enquiry names remain recognisable and transaction estimates reach the email draft", () => {
  assert.equal(legacyServiceNames["Bookkeeping"], "Virtual bookkeeping");
  assert.equal(legacyPackageNames.Premium, "MSA Premium");
  const data = {
    name: "Example owner",
    email: "example@example.com",
    business: "Example Ltd",
    type: "Limited company",
    service: "Virtual bookkeeping",
    package: "MSA Essential",
    transactions: "65",
    message: "Please quote for the additional volume.",
  };
  const body = new URL(
    createEmailDraft("contact@moxinadvisory.com", data),
  ).searchParams.get("body");
  assert.match(body, /Preferred package: MSA Essential/);
  assert.match(body, /Estimated monthly transactions: 65/);
  assert.match(body, /additional volume/);
});
