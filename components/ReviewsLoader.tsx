"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Loads the reviews script only when the reviews box nears the screen.
export function ReviewsLoader() {
  const pathname = usePathname();

  useEffect(() => {
    const el = document.getElementById("reviews");
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (document.querySelector('script[src="/vendor/reviews-widget.js"]')) return;
        const script = document.createElement("script");
        script.src = "/vendor/reviews-widget.js";
        document.body.appendChild(script);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
