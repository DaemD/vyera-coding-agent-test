"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { slides } from "@/lib/content";
import hero1 from "@/public/images/hero-1.jpg";
import hero2 from "@/public/images/hero-2.jpg";
import hero3 from "@/public/images/hero-3.jpg";

const slideImages = {
  "/images/hero-1.jpg": hero1,
  "/images/hero-2.jpg": hero2,
  "/images/hero-3.jpg": hero3,
} as const;

const slideSizes = "(max-width: 700px) 412px, 1148px";

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);
  return (
    <section className="hero-slider">
      {slides.map((s, n) => (
        <div key={s.img} className={n === i ? "slide active" : "slide"}>
          {n === 0 ? (
            <Image
              src={slideImages[s.img as keyof typeof slideImages]}
              alt=""
              priority
              fetchPriority="high"
              sizes={slideSizes}
              className="slide-img"
              style={{ height: "auto" }}
            />
          ) : (
            <Image
              src={slideImages[s.img as keyof typeof slideImages]}
              alt=""
              loading="lazy"
              sizes={slideSizes}
              className="slide-img"
              style={{ height: "auto" }}
            />
          )}
          <div className="slide-text">
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <a href="/about" className="btn">Get a free quote</a>
          </div>
        </div>
      ))}
      <button className="arrow prev" type="button" aria-label="Previous slide" onClick={() => go(-1)}>
        <svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
      </button>
      <button className="arrow next" type="button" aria-label="Next slide" onClick={() => go(1)}>
        <svg width="24" height="24" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
      </button>
    </section>
  );
}
