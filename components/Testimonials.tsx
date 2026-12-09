"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/content";

// The quotes are "fetched" after load, so the section appears late and pushes the page down.
export function Testimonials() {
  const [items, setItems] = useState<typeof testimonials>([]);
  const [i, setI] = useState(0);
  const reviewsRef = useRef<HTMLDivElement>(null);
  // Load the review score widget only when its box nears the screen.
  useEffect(() => {
    const el = reviewsRef.current;
    if (!el) return;
    const load = () => {
      if (document.querySelector('script[src="/vendor/reviews-widget.js"]')) return;
      const s = document.createElement("script");
      s.src = "/vendor/reviews-widget.js";
      s.async = true;
      document.body.appendChild(s);
    };
    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setItems(testimonials), 1200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!items.length) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items]);
  return (
    <section className="section testimonials">
      {items.length > 0 && (
        <>
          <h2>What our clients say</h2>
          <blockquote>
            <p>&ldquo;{items[i].quote}&rdquo;</p>
            <footer className="muted">{items[i].name}</footer>
          </blockquote>
        </>
      )}
      <div id="reviews" ref={reviewsRef}></div>
    </section>
  );
}
