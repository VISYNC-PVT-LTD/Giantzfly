"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  analyticsConfigured,
  clearAnalyticsCookies,
  getConsent,
  setConsent,
  subscribeConsent,
} from "@/lib/consent";
import styles from "./ConsentBanner.module.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Google Consent Mode v2: analytics only, advertising signals stay off.
const CONSENT_COMMANDS =
  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;" +
  "gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});" +
  "gtag('consent','update',{analytics_storage:'granted'});";

/**
 * Asks for consent, then loads GA4 and/or Google Tag Manager when NEXT_PUBLIC_GA_ID /
 * NEXT_PUBLIC_GTM_ID are set. Nothing from Google loads before the visitor accepts.
 * Also reports WhatsApp, email, phone and quote-cart clicks.
 */
export default function Analytics() {
  // The server cannot know the choice, so it renders neither the banner nor the tags.
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const el = target?.closest("a, button");
      if (!el) return;
      const href = el instanceof HTMLAnchorElement ? el.href : "";
      const label = (el.textContent ?? "").trim().slice(0, 60);
      const page = window.location.pathname;
      if (href.includes("wa.me") || href.includes("whatsapp.com")) trackEvent("whatsapp_click", { page });
      else if (href.startsWith("mailto:")) trackEvent("email_click", { page });
      else if (href.startsWith("tel:")) trackEvent("phone_click", { page });
      else if (/add to quote/i.test(label)) trackEvent("quote_start", { page, label });
      else if (/download spec sheet/i.test(label)) trackEvent("spec_sheet_click", { page });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function decline() {
    const tagsLoaded = "gtag" in window;
    setConsent("denied");
    clearAnalyticsCookies();
    // Scripts already running can only be removed by reloading the page.
    if (tagsLoaded) window.location.reload();
  }

  if (!analyticsConfigured || consent === null || consent === "denied") return null;

  if (consent === "unset") {
    return (
      <section className={styles.banner} aria-label="Cookie consent">
        <p className={styles.text}>
          We use Google Analytics cookies to see which pages and products buyers find useful.
          They are set only if you accept. <Link href="/privacy-policy">Privacy Policy</Link>
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={decline}>
            Decline
          </button>
          <button type="button" className={styles.button} onClick={() => setConsent("granted")}>
            Accept
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <Script id="consent-mode" strategy="afterInteractive">
        {CONSENT_COMMANDS}
      </Script>
      {GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
