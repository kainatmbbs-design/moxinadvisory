import { packages, packageCoverage } from "./pricing.ts";
import { primaryServices } from "./business-services.ts";
const headings: Record<string, string> = {
  bookkeeping: "Choose your bookkeeping support.",
  "monthly-financial-health-reports-business-advisory":
    "Choose your reporting support.",
  "self-assessment": "A clear scope for your return.",
  "virtual-finance-director": "Choose your financial support.",
  "business-plans-financial-forecasts":
    "A defined package for your business plan.",
};
const standaloneNames: Record<string, string> = {
  bookkeeping: "Virtual Bookkeeping Service",
  "monthly-financial-health-reports-business-advisory":
    "Monthly Financial Reporting Service",
  "self-assessment": "Self Assessment Return",
  "virtual-finance-director": "Virtual Finance Director Service",
  "business-plans-financial-forecasts":
    "Business Plan & Financial Forecast Package",
};
export function expandedFeatures(name: string) {
  const plan = packages.find((p) => p.name === name);
  if (!plan) return [];
  if (name !== "MSA Premium") return plan.features;
  return [
    ...packages[1].features,
    ...plan.features.filter(
      (feature) =>
        !feature.startsWith("Everything in ") &&
        !feature.includes("100 monthly transactions"),
    ),
  ];
}
export function servicePackageDetails(slug: string) {
  const coverage = packageCoverage(slug);
  const offer = primaryServices.find((service) => service.slug === slug);
  return {
    ...coverage,
    heading: headings[slug] || "Agree the right scope for your business.",
    standalone: offer ? { ...offer, name: standaloneNames[slug] } : undefined,
  };
}
