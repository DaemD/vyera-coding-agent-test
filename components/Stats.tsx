"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";

// The numbers count up when the section scrolls into view.
export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [values, setValues] = useState(() => stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const duration = 1200;
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 0.5 - Math.cos(p * Math.PI) / 2;
        setValues(stats.map((s) => Math.round(s.to * eased)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        run();
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className="stats">
      {stats.map((s, i) => (
        <div key={s.label} className="stat">
          <span className="stat-num">{values[i]}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
