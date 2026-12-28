import { services } from "../config";
import { insights } from "./insights";

export const indexablePaths = [
  "/", "/services/", "/pricing/", "/who-we-help/", "/about/", "/contact/", "/privacy/",
  "/areas-we-serve/", "/my-money/", "/insights/",
  ...insights.map(article => `/insights/${article.slug}/`),
  ...services.map(service => `/services/${service.slug}/`),
];
export const analyticsPaths = [...indexablePaths, "/my-money-privacy/", "/404.html"];
