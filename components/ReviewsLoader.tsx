"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

// Loads the reviews script only when the reviews element comes near the screen.
export function ReviewsLoader() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = document.getElementById("reviews");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  if (!visible) return null;
  return <Script src="/vendor/reviews-widget.js" />;
}
