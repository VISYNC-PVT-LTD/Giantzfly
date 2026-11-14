type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
};

/** Send a custom event to GA4 and the GTM data layer. Safe to call when analytics is off. */
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  try {
    w.gtag?.("event", name, params);
    w.dataLayer?.push({ event: name, ...params });
  } catch {
    // Analytics must never break the page.
  }
}
