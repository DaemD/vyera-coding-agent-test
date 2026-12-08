import Image from "next/image";
import { CTA } from "./CTA";

type HeroProps = { title: string; subtitle: string; ctaText: string; ctaHref: string };

export function Hero({ title, subtitle, ctaText, ctaHref }: HeroProps) {
  return (
    <section className="hero">
      <Image
        src="/hero.jpg"
        alt="Northgate security services"
        width={2800}
        height={1800}
        priority
        sizes="(max-width: 768px) 100vw, 609px"
        className="hero-img"
        style={{ height: "auto" }}
      />
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <CTA text={ctaText} href={ctaHref} />
    </section>
  );
}
