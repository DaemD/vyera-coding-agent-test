"use client";

import { useEffect, useRef } from "react";
import { stats } from "@/lib/content";

// The numbers count up when the section comes into view.
export function Stats() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    let frame = 0;
    const run = () => {
      const els = Array.from(section.querySelectorAll<HTMLElement>(".stat-num"));
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1200, 1);
        const eased = 0.5 - Math.cos(p * Math.PI) / 2;
        els.forEach((el) => {
          el.textContent = String(Math.round(Number(el.dataset.to) * eased));
        });
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        run();
      }
    });
    io.observe(section);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section className="stats" ref={ref}>
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat-num" data-to={s.to}>0</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
