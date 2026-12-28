// Closed vocabulary: no free text, form values, external URLs or campaign names.
export const sources = ["direct", "google", "bing", "yahoo", "duckduckgo", "facebook", "instagram", "linkedin", "x", "whatsapp", "newsletter", "google_business_profile", "other_referral"] as const;
export const media = ["none", "organic", "cpc", "social", "email", "referral"] as const;
export type Traffic = { source: typeof sources[number]; medium: typeof media[number] };
export const eventMethods = {
  contact_intent: ["email_link", "email_draft"],
  telephone_click: ["telephone"],
  whatsapp_click: ["whatsapp"],
  consultation_request: ["website_cta"],
  app_store_click: ["google_play"],
  generate_lead: ["enquiry_form"],
} as const;
export type TrackedEvent = keyof typeof eventMethods;
export function trafficSource(referrer: string, search: string, ownHostname: string): Traffic | null {
  const params = new URLSearchParams(search);
  const source = params.get("utm_source")?.toLowerCase();
  const medium = params.get("utm_medium")?.toLowerCase();
  if (source && sources.includes(source as Traffic["source"]) && medium && media.includes(medium as Traffic["medium"]))
    return { source: source as Traffic["source"], medium: medium as Traffic["medium"] };
  if (!referrer) return null;
  try {
    const hostname = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
    if (hostname === ownHostname.replace(/^www\./, "")) return null;
    if (/^(?:[a-z0-9-]+\.)?google\.(?:com|co\.uk)$/.test(hostname)) return {source:"google",medium:"organic"};
    if (hostname === "bing.com" || hostname.endsWith(".bing.com")) return {source:"bing",medium:"organic"};
    if (hostname === "duckduckgo.com") return {source:"duckduckgo",medium:"organic"};
    if (hostname === "yahoo.com" || hostname.endsWith(".yahoo.com")) return {source:"yahoo",medium:"organic"};
    for (const [domain, name] of [["facebook.com","facebook"],["instagram.com","instagram"],["linkedin.com","linkedin"],["t.co","x"],["x.com","x"],["twitter.com","x"]] as const)
      if (hostname === domain || hostname.endsWith(`.${domain}`)) return {source:name,medium:"social"};
    return {source:"other_referral",medium:"referral"};
  } catch { return null; }
}
