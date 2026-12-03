import { Hero } from "@/components/Hero";

export default function HomePage() {
  return (
    <>
      <Hero
        title="SIA-licensed security officers on site within 2 hours"
        subtitle="Manned guarding, mobile patrols and key holding across London, with no minimum contract."
        ctaText="Get a quote in one business day"
        ctaHref="/about"
      />
      <section>
        <h2>Our services</h2>
        <p>Manned guarding, mobile patrols and key holding for offices, retail and construction sites across London.</p>
      </section>
    </>
  );
}
