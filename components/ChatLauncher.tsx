"use client";

import { useState } from "react";
import Script from "next/script";

type NorthgateWidgetWindow = Window & {
  NorthgateWidget?: { init: (sel: string) => void };
};

// Shows a light stand-in launcher. The chat widget script loads only when a visitor clicks it.
export function ChatLauncher() {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button
        type="button"
        className="btn btn-small"
        style={{ position: "fixed", right: 16, bottom: 90, zIndex: 21 }}
        onClick={() => setOpen(true)}
      >
        Chat with us
      </button>
    );
  }
  return (
    <Script
      src="/vendor/legacy-widget.js"
      onLoad={() => {
        (window as NorthgateWidgetWindow).NorthgateWidget?.init("#chat");
      }}
    />
  );
}
