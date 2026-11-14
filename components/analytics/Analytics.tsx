"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

/**
 * Loads GA4 and/or Google Tag Manager when NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_GTM_ID are set,
 * and reports WhatsApp, email, phone and quote-cart clicks.
 */
export default function Analytics() {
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

  if (!GA_ID && !GTM_ID) return null;
  return (
    <>
      {GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
