"use client";

import { useEffect, useRef } from "react";
import { stats } from "@/lib/content";

// The numbers count up once the stats section scrolls into view.
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      section.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => {
        const to = Number(el.dataset.to ?? 0);
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1200, 1);
          el.textContent = String(Math.round(to * p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat-num" data-to={s.to}>0</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
