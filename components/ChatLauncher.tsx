"use client";

import { useState } from "react";

// Stand-in for the chat launcher. The chat script loads only when a visitor clicks it.
export function ChatLauncher() {
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  if (done) return null;
  const start = () => {
    if (started) return;
    setStarted(true);
    const script = document.createElement("script");
    script.src = "/vendor/legacy-widget.js";
    script.onload = () => {
      (window as unknown as { NorthgateWidget: { init: (sel: string) => void } }).NorthgateWidget.init("#chat");
      setDone(true);
    };
    document.body.appendChild(script);
  };
  return (
    <button
      type="button"
      className="btn"
      onClick={start}
      disabled={started}
      style={{ position: "fixed", right: 16, bottom: 90, zIndex: 15, boxShadow: "0 6px 24px rgba(0, 0, 0, 0.12)" }}
    >
      Chat with us
    </button>
  );
}
