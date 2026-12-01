"use client";

import { analyticsConfigured, setConsent } from "@/lib/consent";
import styles from "./ConsentBanner.module.css";

/** Reopens the consent banner so a visitor can change their choice. */
export default function CookieSettingsButton() {
  if (!analyticsConfigured) return null;
  return (
    <>
      <span aria-hidden="true">|</span>
      <button type="button" className={styles.settings} onClick={() => setConsent("unset")}>
        Cookie settings
      </button>
    </>
  );
}
