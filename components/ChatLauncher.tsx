"use client";

import { useRef, useState } from "react";

declare global {
  interface Window {
    NorthgateWidget?: { init: (sel: string) => void };
  }
}

// Light stand-in for the chat launcher: the real widget script loads only when clicked.
export function ChatLauncher() {
  const [loaded, setLoaded] = useState(false);
  const loading = useRef(false);

  const open = () => {
    if (loading.current) return;
    loading.current = true;
    const s = document.createElement("script");
    s.src = "/vendor/legacy-widget.js";
    s.onload = () => {
      window.NorthgateWidget?.init("#chat");
      setLoaded(true);
    };
    s.onerror = () => {
      loading.current = false;
    };
    document.body.appendChild(s);
  };

  return (
    <div id="chat">
      {!loaded && (
        <button
          type="button"
          className="btn chat-launcher"
          onClick={open}
        >
          Chat with us
        </button>
      )}
    </div>
  );
}
