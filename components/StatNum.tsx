"use client";

import { useEffect, useState } from "react";

// Counts from 0 up to `to` once the page has loaded.
export function StatNum({ to }: { to: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(p * to));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return (
    <span className="stat-num" data-to={to}>
      {value}
    </span>
  );
}
