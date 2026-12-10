"use client";

import { useEffect } from "react";
import { stats } from "@/lib/content";

// The numbers count up from 0 over 1200 ms once the stats section renders.
export function Stats() {
  useEffect(() => {
    const duration = 1200;
    document.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => {
      const target = Number(el.dataset.to);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 0.5 - Math.cos(p * Math.PI) / 2;
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, []);

  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat-num" data-to={s.to}>0</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
