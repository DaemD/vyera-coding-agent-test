import Image from "next/image";
import hero from "@/public/hero.jpg";
import { CTA } from "./CTA";

type HeroProps = { title: string; subtitle: string; ctaText: string; ctaHref: string };

export function Hero({ title, subtitle, ctaText, ctaHref }: HeroProps) {
  return (
    <section className="hero">
      <Image
        src={hero}
        alt={title}
        priority
        fetchPriority="high"
        sizes="(max-width: 767px) 348px, 960px"
        className="hero-img"
        style={{ height: "auto" }}
      />
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <CTA text={ctaText} href={ctaHref} />
    </section>
  );
}
