"use client";

import Script from "next/script";

declare global {
  interface Window {
    NorthgateWidget?: { init: (sel: string) => void };
  }
}

export function ChatWidget() {
  return (
    <Script
      src="/vendor/legacy-widget.js"
      strategy="afterInteractive"
      onLoad={() => {
        window.NorthgateWidget?.init("#chat");
      }}
    />
  );
}
