"use client";

import { useEffect } from "react";

function addScript(src: string) {
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  document.body.appendChild(script);
}

// Loads third-party scripts only when they are needed.
export function LazyScripts() {
  useEffect(() => {
    // Analytics: first tap, scroll or keypress.
    const events = ["pointerdown", "touchstart", "scroll", "keydown"];
    const onFirstInteraction = () => {
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
      addScript("/vendor/analytics.js");
    };
    events.forEach((e) =>
      window.addEventListener(e, onFirstInteraction, { once: true, passive: true })
    );

    // Reviews: load when the reviews area comes within 200px of the screen.
    const reviews = document.getElementById("reviews");
    if (!reviews || !("IntersectionObserver" in window)) {
      return () => {
        events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          addScript("/vendor/reviews-widget.js");
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(reviews);

    return () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    };
  }, []);

  return null;
}
