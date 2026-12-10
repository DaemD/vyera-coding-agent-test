"use client";

import { useState } from "react";

type NorthgateWindow = Window & {
  NorthgateWidget?: { init: (sel: string) => void };
};

// Chat stand-in: the chat script loads only when the visitor clicks it.
export function ChatLauncher() {
  const [opened, setOpened] = useState(false);

  function openChat() {
    setOpened(true);
    const script = document.createElement("script");
    script.src = "/vendor/legacy-widget.js";
    script.onload = () => {
      (window as NorthgateWindow).NorthgateWidget?.init("#chat");
    };
    document.body.appendChild(script);
  }

  if (opened) return null;

  return (
    <button type="button" className="btn chat-launcher" onClick={openChat}>
      Chat with us
    </button>
  );
}
