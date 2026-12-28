// Basic consent mode: no Google script or analytics request before opt-in.
// Deliberately excludes query strings, form contents, email addresses and link URLs.
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean;
};
const key = "msa-analytics-consent-v1";
const lifetime = 180 * 24 * 60 * 60 * 1000;
export function trackEnquiry(kind: "email_draft_opened" | "form_accepted") {
  document.dispatchEvent(new CustomEvent("msa-enquiry", { detail: kind }));
}
export function initialiseAnalytics() {
  const panel = document.querySelector<HTMLElement>("#analytics-consent");
  const id = panel?.dataset.measurementId || "";
  if (!panel || !/^G-[A-Z0-9]+$/.test(id)) return;
  const analytics = window as unknown as AnalyticsWindow;
  let allowed = false;
  let loaded = false;
  let savedChoice = false;
  const send = (name: string, details: Record<string, string> = {}) => {
    if (allowed) analytics.gtag?.("event", name, { page_location: location.origin + location.pathname, page_referrer: "", ...details });
  };
  function enable() {
    allowed = true;
    analytics[`ga-disable-${id}`] = false;
    if (loaded) return;
    loaded = true;
    analytics.dataLayer = analytics.dataLayer || [];
    // gtag's queue uses Arguments objects, as in Google's standard snippet.
    analytics.gtag = function () { analytics.dataLayer!.push(arguments); };
    analytics.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    analytics.gtag("js", new Date());
    analytics.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: "", cookie_expires: 60 * 60 * 24 * 180 });
    send("page_view", { page_title: document.title });
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script.async = true;
    script.referrerPolicy = "no-referrer";
    document.head.append(script);
  }
  function removeCookies() {
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) continue;
      const suffixes = ["", location.hostname, ...location.hostname.split(".").map((_, index, parts)=>parts.slice(index).join("."))];
      for (const domain of suffixes) document.cookie = `${name}=; Max-Age=0; Path=/;${domain ? ` Domain=${domain};` : ""} SameSite=Lax; Secure`;
    }
  }
  function choose(accept: boolean) {
    savedChoice = true;
    try { localStorage.setItem(key, JSON.stringify({ accepted: accept, expires: Date.now() + lifetime })); } catch { /* Session choice still applies without storage. */ }
    panel!.hidden = true;
    if (accept) enable();
    else {
      allowed = false;
      analytics[`ga-disable-${id}`] = true;
      removeCookies();
      // A loaded Google script is removed by the reload. No consent-denied pings are sent.
      if (loaded) location.reload();
    }
  }
  try {
    const previous = JSON.parse(localStorage.getItem(key) || "null");
    if (previous && typeof previous.accepted === "boolean" && previous.expires > Date.now()) {
      savedChoice = true;
      if (previous.accepted) enable();
      else { analytics[`ga-disable-${id}`] = true; removeCookies(); }
    }
  } catch { /* A missing or invalid choice requires a new choice. */ }
  panel.hidden = savedChoice;
  document.querySelector("#accept-analytics")?.addEventListener("click", () => choose(true));
  document.querySelector("#reject-analytics")?.addEventListener("click", () => choose(false));
  document.querySelectorAll("[data-analytics-settings]").forEach(button => button.addEventListener("click", () => { panel.hidden = false; document.querySelector<HTMLButtonElement>("#accept-analytics")?.focus(); }));
  document.addEventListener("msa-enquiry", ((event: CustomEvent<string>) => {
    if (event.detail === "form_accepted") send("generate_lead", { method: "enquiry_form" });
    else if (event.detail === "email_draft_opened") send("contact_intent", { method: "email_draft" });
  }) as EventListener);
  document.addEventListener("click", event => {
    const link = (event.target as Element)?.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    if (link.dataset.analytics === "email_draft_transport") return;
    if (link.dataset.analytics === "app_store_click") send("app_store_click");
    else if (link.protocol === "mailto:") send("contact_intent", { method: "email_link" });
    else if (link.protocol === "tel:") send("contact_intent", { method: "telephone" });
    else if (link.hostname === "wa.me") send("contact_intent", { method: "whatsapp" });
  });
}
