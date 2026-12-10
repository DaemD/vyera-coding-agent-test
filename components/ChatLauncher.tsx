"use client";

import { useState } from "react";

type NorthgateWindow = Window & {
  NorthgateWidget?: { init: (sel: string) => void };
};

// Light stand-in for the chat widget. The real script loads on the first click.
export function ChatLauncher() {
  const [opened, setOpened] = useState(false);

  if (opened) return null;

  const openChat = () => {
    setOpened(true);
    const w = window as NorthgateWindow;
    if (w.NorthgateWidget) {
      w.NorthgateWidget.init("#chat");
      return;
    }
    const script = document.createElement("script");
    script.src = "/vendor/legacy-widget.js";
    script.onload = () => {
      (window as NorthgateWindow).NorthgateWidget?.init("#chat");
    };
    document.body.appendChild(script);
  };

  return (
    <button type="button" className="btn" onClick={openChat}>
      Chat with us
    </button>
  );
}
