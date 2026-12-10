"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/content";

// The quotes are "fetched" after load, so the section appears late and pushes the page down.
export function Testimonials() {
  const [items, setItems] = useState<typeof testimonials>([]);
  const [i, setI] = useState(0);
  const reviewsRef = useRef<HTMLDivElement>(null);
  // The reviews script draws into #reviews, so it loads only when that element nears the screen.
  useEffect(() => {
    const el = reviewsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const script = document.createElement("script");
        script.src = "/vendor/reviews-widget.js";
        document.body.appendChild(script);
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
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
