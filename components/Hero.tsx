import Image from "next/image";
import hero from "@/public/hero.jpg";
import { CTA } from "./CTA";

type HeroProps = { title: string; subtitle: string; ctaText: string; ctaHref: string };

export function Hero({ title, subtitle, ctaText, ctaHref }: HeroProps) {
  return (
    <section className="hero">
      <Image
        src={hero}
        alt="Abstract pattern of overlapping coloured circles in blue, green, purple and gold"
        className="hero-img"
        priority
        fetchPriority="high"
        sizes="(max-width: 412px) 348px, 960px"
      />
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <CTA text={ctaText} href={ctaHref} />
    </section>
  );
}
