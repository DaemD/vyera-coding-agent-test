"use client";

import Script from "next/script";

declare global {
  interface Window {
    NorthgateWidget: { init: (selector: string) => void };
  }
}

export default function LegacyWidget() {
  return (
    <Script
      src="/vendor/legacy-widget.js"
      strategy="lazyOnload"
      onLoad={() => window.NorthgateWidget.init("#chat")}
    />
  );
}
