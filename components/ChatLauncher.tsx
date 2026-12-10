"use client";

import { useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    NorthgateWidget?: { init: (sel: string) => void };
  }
}

// The chat widget script only loads when a visitor clicks the chat button.
export function ChatLauncher() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  return (
    <div id="chat">
      {!ready && (
        <button
          type="button"
          className="btn"
          style={{ position: "fixed", right: 16, bottom: 16, zIndex: 15, boxShadow: "0 6px 24px rgba(0, 0, 0, 0.18)" }}
          onClick={() => setLoad(true)}
          disabled={load}
        >
          Chat with us
        </button>
      )}
      {load && (
        <Script
          src="/vendor/legacy-widget.js"
          onLoad={() => {
            window.NorthgateWidget?.init("#chat");
            setReady(true);
          }}
        />
      )}
    </div>
  );
}
