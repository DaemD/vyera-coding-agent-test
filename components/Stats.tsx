"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";

// The numbers count up with jQuery, which loads only when this section nears the screen.
// The numbers are shown through React state, so nothing writes into the DOM outside React.
export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [values, setValues] = useState<number[]>(() => stats.map(() => 0));

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js";
        script.onload = () => {
          const $ = (window as unknown as { jQuery: (target: object) => { animate: (props: object, opts: object) => void } }).jQuery;
          stats.forEach((s, i) => {
            $({ v: 0 }).animate(
              { v: s.to },
              {
                duration: 1200,
                step: (v: number) =>
                  setValues((prev) => prev.map((x, j) => (j === i ? Math.round(v) : x))),
              }
            );
          });
        };
        document.body.appendChild(script);
      },
      { rootMargin: "200px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats" ref={ref}>
      {stats.map((s, i) => (
        <div key={s.label} className="stat">
          <span className="stat-num" data-to={s.to}>{values[i]}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
