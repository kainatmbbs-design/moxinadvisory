import rawArticles from "./priority-insights.json";
import { packages, packageMoney } from "./pricing";
import { primaryServices } from "./business-services";
import type { InsightArticle } from "./insights";

const fee = (slug: string) => {
  const service = primaryServices.find(service=>service.slug===slug);
  if (!service) throw new Error(`Missing published service price: ${slug}`);
  return service.fee;
};
const prices: Record<string,string> = {
  essential:packageMoney(packages[0].price), business:packageMoney(packages[1].price), premium:packageMoney(packages[2].price),
  bookkeeping:fee('bookkeeping'), reporting:fee('monthly-financial-health-reports-business-advisory'),
  selfAssessment:fee('self-assessment'), vfd:fee('virtual-finance-director'), plans:fee('business-plans-financial-forecasts'),
};
// All prose is original static editorial content. Resolve fees from the live source of truth.
const resolved = JSON.stringify(rawArticles).replace(/\{\{([A-Za-z]+)\}\}/g, (_match,key:string) => {
  if (!prices[key]) throw new Error(`Unresolved editorial price token: ${key}`);
  return prices[key];
});
export const priorityArticles = JSON.parse(resolved) as InsightArticle[];

export const insightCategories = [
  {id:'taxation',label:'Taxation',description:'Self Assessment dates, expense records and tax-return decisions.'},
  {id:'bookkeeping',label:'Bookkeeping',description:'Digital records, practical routines and choosing appropriate accounting support.'},
  {id:'hospitality-accounting',label:'Hospitality accounting',description:'Restaurant margins, delivery fees, staffing and cash decisions.'},
  {id:'business-advisory',label:'Business advisory',description:'Service fees, management accounts, financial health and forward planning.'},
] as const;
