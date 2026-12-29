import { eventMethods, trafficSource, sources, media, type Traffic, type TrackedEvent } from "./analytics-policy";

type AnalyticsWindow = Window & { msaAnalyticsInitialised?: boolean };
const preferenceKey = "msa-analytics-consent-v1";
const visitorKey = "msa-analytics-visitor-v1";
const sessionKey = "msa-analytics-session-v1";
const lifetime = 180 * 24 * 60 * 60 * 1000;
const sessionLifetime = 30 * 60 * 1000;
type Visitor = { id: string; expires: number; sessions: number };
type Session = Traffic & { id: number; number: number; lastSeen: number };

export function trackEnquiry(kind: "email_draft_opened" | "form_accepted", submissionId: string) {
  document.dispatchEvent(new CustomEvent("msa-enquiry", { detail: { kind, submissionId } }));
}
export function initialiseAnalytics() {
  const panel = document.querySelector<HTMLElement>("#analytics-consent");
  const id = panel?.dataset.measurementId || "";
  const path = panel?.dataset.pagePath || "";
  const analytics = window as AnalyticsWindow;
  // The DOM path is generated at build time, not read from the visitor's URL.
  // The sandbox independently enforces the complete build-time route allowlist.
  const staticPath = /^\/(?:[a-z0-9-]+\/)*$/.test(path) || path === "/404.html";
  if (!panel || !/^G-[A-Z0-9]+$/.test(id) || !staticPath || analytics.msaAnalyticsInitialised) return;
  analytics.msaAnalyticsInitialised = true;
  let allowed = false;
  let frame: HTMLIFrameElement | undefined;
  let port: MessagePort | undefined;
  let ready = false;
  let sequence = 0;
  let visitor: Visitor | undefined;
  let session: Session | undefined;
  let previousEventTime = performance.now();
  const pending: Record<string, unknown>[] = [];
  const submissions = new Set<string>();
  const lastClicks = new Map<string, number>();
  const attribution = trafficSource(document.referrer, location.search, location.hostname);
  const read = (key: string) => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; } };
  const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Use an in-memory, page-only session if storage is unavailable. */ } };
  function establishSession() {
    const now = Date.now();
    if (!visitor) {
      const previous = read(visitorKey);
      visitor = previous && /^\d+\.\d+$/.test(previous.id) && previous.expires > now && Number.isSafeInteger(previous.sessions) && previous.sessions >= 0
        ? previous as Visitor
        : {id:`${crypto.getRandomValues(new Uint32Array(1))[0]}.${Math.floor(now/1000)}`,expires:now+lifetime,sessions:0};
    }
    const previous = session || read(sessionKey);
    if (previous && Number.isSafeInteger(previous.id) && Number.isSafeInteger(previous.number) && previous.number > 0 && previous.lastSeen > now-sessionLifetime && previous.lastSeen <= now && sources.includes(previous.source) && media.includes(previous.medium)) session = previous as Session;
    else {
      visitor.sessions += 1;
      session = {id:Math.floor(now/1000),number:visitor.sessions,lastSeen:now,...(attribution || {source:"direct",medium:"none"})};
    }
    session.lastSeen = now;
    write(visitorKey, visitor); write(sessionKey, session);
  }
  function send(name: TrackedEvent | "page_view" | "user_engagement", method?: string) {
    if (!allowed) return;
    if (name in eventMethods && !(eventMethods[name as TrackedEvent] as readonly string[]).includes(method || "")) return;
    establishSession();
    const now = performance.now();
    const payload = {name, ...(method ? {method} : {}), sequence:++sequence, sessionId:session!.id,sessionNumber:session!.number,source:session!.source,medium:session!.medium,engagementMs:Math.max(1,Math.round(now-previousEventTime))};
    previousEventTime = now;
    if (ready) port?.postMessage(payload); else pending.push(payload);
  }
  function enable() {
    if (allowed) return;
    allowed = true;
    previousEventTime = performance.now();
    establishSession();
    frame = document.createElement("iframe");
    frame.id = "msa-analytics-frame";
    frame.title = "Optional analytics transport";
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.referrerPolicy = "no-referrer";
    frame.src = "/analytics-frame/";
    frame.addEventListener("load", () => {
      if (!allowed || !frame?.contentWindow) return;
      const channel = new MessageChannel();
      port = channel.port1;
      port.onmessage = event => {
        if (!allowed || event.data?.type !== "msa-analytics-ready" || ready) return;
        ready = true;
        pending.splice(0).forEach(payload=>port!.postMessage(payload));
      };
      frame.contentWindow.postMessage({type:"msa-analytics-init",id,clientId:visitor!.id,path,sessionId:session!.id,sessionNumber:session!.number,source:session!.source,medium:session!.medium}, "*", [channel.port2]);
    }, {once:true});
    document.body.append(frame);
    send("page_view");
  }
  function clearIdentifiers() {
    try { localStorage.removeItem(visitorKey); localStorage.removeItem(sessionKey); } catch { /* Storage may be unavailable. */ }
    // Also remove accessible identifiers from an earlier conventional GA installation.
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) continue;
      const suffixes = ["", ...location.hostname.split(".").map((_, index, parts)=>parts.slice(index).join("."))];
      for (const domain of suffixes) document.cookie = `${name}=; Max-Age=0; Path=/;${domain ? ` Domain=${domain};` : ""} SameSite=Lax; Secure`;
    }
  }
  function disable() {
    allowed = false; ready = false;
    port?.close(); port = undefined;
    frame?.remove(); frame = undefined;
    pending.length = 0;
    visitor = undefined; session = undefined;
    clearIdentifiers();
  }
  function choose(accept: boolean) {
    write(preferenceKey, {accepted:accept,expires:Date.now()+lifetime});
    panel!.hidden = true;
    if (accept) enable(); else disable();
    if (document.activeElement === document.querySelector("#accept-analytics") || document.activeElement === document.querySelector("#reject-analytics")) document.querySelector<HTMLButtonElement>("[data-analytics-settings]")?.focus();
  }
  const previous = read(preferenceKey);
  const validChoice = previous && typeof previous.accepted === "boolean" && previous.expires > Date.now() && previous.expires <= Date.now()+lifetime;
  if (validChoice && previous.accepted) enable(); else clearIdentifiers();
  panel.hidden = Boolean(validChoice);
  document.querySelector("#accept-analytics")?.addEventListener("click", () => choose(true));
  document.querySelector("#reject-analytics")?.addEventListener("click", () => choose(false));
  document.querySelectorAll("[data-analytics-settings]").forEach(button => button.addEventListener("click", () => { panel.hidden = false; document.querySelector<HTMLButtonElement>("#accept-analytics")?.focus(); }));
  window.addEventListener("storage", event => {
    if (event.key !== preferenceKey) return;
    const choice = read(preferenceKey);
    if (!choice?.accepted || choice.expires <= Date.now()) { disable(); panel.hidden = Boolean(choice && choice.expires > Date.now()); }
  });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && allowed) send("user_engagement"); });
  document.addEventListener("msa-enquiry", ((event: CustomEvent<{kind: string;submissionId: string}>) => {
    if (!allowed) return;
    const detail = event.detail;
    if (!detail || !["form_accepted","email_draft_opened"].includes(detail.kind) || typeof detail.submissionId !== "string" || !/^[a-z0-9-]{1,80}$/i.test(detail.submissionId) || submissions.has(detail.submissionId)) return;
    submissions.add(detail.submissionId);
    if (detail.kind === "form_accepted") send("generate_lead", "enquiry_form");
    else send("contact_intent", "email_draft");
  }) as EventListener);
  document.addEventListener("click", event => {
    if (!allowed || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link || link.dataset.analytics === "email_draft_transport") return;
    let name: TrackedEvent | undefined; let method: string | undefined;
    if (link.dataset.analytics === "consultation_request") {name="consultation_request";method="website_cta";}
    else if (link.hostname === "play.google.com" && link.pathname === "/store/apps/details" && new URL(link.href).searchParams.get("id") === "com.moxinadvisory.mymoney") {name="app_store_click";method="google_play";}
    else if (link.protocol === "mailto:") {name="contact_intent";method="email_link";}
    else if (link.protocol === "tel:") {name="telephone_click";method="telephone";}
    else if (link.hostname === "wa.me") {name="whatsapp_click";method="whatsapp";}
    if (!name) return;
    const key = `${name}:${method}`; const now = performance.now();
    if (lastClicks.has(key) && now-lastClicks.get(key)! < 1000) return;
    lastClicks.set(key, now);
    send(name, method);
  });
}
