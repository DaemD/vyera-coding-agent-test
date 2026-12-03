import { Hero } from "@/components/Hero";

export default function HomePage() {
  return (
    <>
      <Hero
        title="Welcome to Northgate"
        subtitle="We provide security."
        ctaText="Find out more"
        ctaHref="/about"
      />
      <section>
        <h2>Our services</h2>
        <p>Manned guarding, mobile patrols and key holding for offices, retail and construction sites across London.</p>
      </section>
    </>
  );
}
