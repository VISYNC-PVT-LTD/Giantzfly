export type Consent = "granted" | "denied" | "unset";

const KEY = "gf-analytics-consent";
const CHANGE = "gf-consent-change";

/** Analytics is configured at build time; with no ID there is nothing to ask about. */
export const analyticsConfigured = Boolean(
  process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_GTM_ID,
);

// Used when the browser blocks storage, so the choice still holds for this visit.
let memory: Consent = "unset";

export function getConsent(): Consent {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {}
  return memory;
}

export function setConsent(value: Consent) {
  memory = value;
  try {
    if (value === "unset") window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Remove Google Analytics cookies after a visitor withdraws consent. */
export function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
