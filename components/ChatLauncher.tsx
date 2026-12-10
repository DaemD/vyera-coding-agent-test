"use client";

import { useState } from "react";

type NorthgateWidgetApi = { init: (sel: string) => void; open?: () => void };

declare global {
  interface Window {
    NorthgateWidget?: NorthgateWidgetApi;
  }
}

// Light stand-in for the chat: the real chat script loads only when it is clicked.
export function ChatLauncher() {
  const [state, setState] = useState<"idle" | "loading" | "ready">("idle");

  const start = () => {
    if (state !== "idle") return;
    setState("loading");
    const ready = () => {
      const widget = window.NorthgateWidget;
      if (widget) {
        widget.init("#chat");
        widget.open?.();
      }
      setState("ready");
    };
    if (window.NorthgateWidget) {
      ready();
      return;
    }
    const s = document.createElement("script");
    s.src = "/vendor/legacy-widget.js";
    s.async = true;
    s.onload = ready;
    s.onerror = () => {
      s.remove();
      setState("idle");
    };
    document.body.appendChild(s);
  };

  if (state === "ready") return null;

  return (
    <button
      type="button"
      className="btn"
      onClick={start}
      disabled={state === "loading"}
      style={{ position: "fixed", right: 16, bottom: 16, zIndex: 15, borderRadius: 999, boxShadow: "0 6px 24px rgba(0, 0, 0, 0.12)" }}
    >
      Chat with us
    </button>
  );
}
