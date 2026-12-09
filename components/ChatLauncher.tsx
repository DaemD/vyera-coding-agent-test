"use client";

import { useState } from "react";

declare global {
  interface Window {
    NorthgateWidget?: { init: (sel: string) => void };
  }
}

// Light stand-in for the chat widget: the real script loads only when a visitor clicks.
export function ChatLauncher() {
  const [state, setState] = useState<"idle" | "loading" | "open">("idle");

  const open = () => {
    if (state !== "idle") return;
    if (window.NorthgateWidget) {
      window.NorthgateWidget.init("#chat");
      setState("open");
      return;
    }
    setState("loading");
    const s = document.createElement("script");
    s.src = "/vendor/legacy-widget.js";
    s.async = true;
    s.onload = () => {
      window.NorthgateWidget?.init("#chat");
      setState("open");
    };
    s.onerror = () => setState("idle");
    document.body.appendChild(s);
  };

  return (
    <div id="chat">
      {state !== "open" && (
        <button
          type="button"
          className="btn chat-launcher"
          aria-label="Open chat"
          onClick={open}
          disabled={state === "loading"}
        >
          {state === "loading" ? "Loading chat…" : "Chat with us"}
        </button>
      )}
    </div>
  );
}
