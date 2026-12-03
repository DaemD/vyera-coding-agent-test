import { CTA } from "./CTA";

type HeroProps = { title: string; subtitle: string; ctaText: string; ctaHref: string };

export function Hero({ title, subtitle, ctaText, ctaHref }: HeroProps) {
  return (
    <section className="hero">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <CTA text={ctaText} href={ctaHref} />
    </section>
  );
}
