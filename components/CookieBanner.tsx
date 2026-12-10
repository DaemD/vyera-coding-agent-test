"use client";

import { useEffect, useState } from "react";

// Consent itself is recorded by /vendor/cookie-consent.js, which must run before analytics.
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      setShow(!localStorage.getItem("ng-consent"));
    } catch {
      setShow(true);
    }
  }, []);
  if (!show) return null;
  const close = (v: string) => {
    try {
      localStorage.setItem("ng-consent", v);
    } catch {}
    setShow(false);
  };
  return (
    <div className="cookie-banner">
      <p>We use cookies to understand how visitors use our site.</p>
      <button type="button" className="btn btn-small" onClick={() => close("yes")}>Accept</button>
      <button type="button" className="cookie-close" aria-label="Close cookie message" onClick={() => close("no")}>
        <svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
    </div>
  );
}
