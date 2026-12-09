"use client";

import { useState } from "react";

type NorthgateWidgetApi = { init: (selector: string) => void; open?: () => void };

const WIDGET_SRC = "/vendor/legacy-widget.js";

export function ChatLauncher() {
  const [state, setState] = useState<"idle" | "loading" | "ready">("idle");

  function loadChat() {
    if (state !== "idle") return;
    if (document.querySelector(`script[src="${WIDGET_SRC}"]`)) return;
    setState("loading");
    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.onload = () => {
      const widget = (window as unknown as { NorthgateWidget?: NorthgateWidgetApi }).NorthgateWidget;
      if (widget) {
        widget.init("#chat");
        widget.open?.();
      }
      setState("ready");
    };
    script.onerror = () => setState("idle");
    document.body.appendChild(script);
  }

  return (
    <>
      <div id="chat"></div>
      {state !== "ready" && (
        <button type="button" onClick={loadChat} aria-label="Chat with us" disabled={state === "loading"}>
          Chat with us
        </button>
      )}
    </>
  );
}
