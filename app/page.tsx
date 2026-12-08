import Link from "next/link";
import { Hero } from "@/components/Hero";

const services = [
  { name: "Manned guarding", href: "/security-guarding", img: "/services/service-1.jpg" },
  { name: "Mobile patrols", href: "/security-guarding", img: "/services/service-2.jpg" },
  { name: "Key holding", href: "/security-guarding", img: "/services/service-3.jpg" },
];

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
        <p className="muted">Manned guarding, mobile patrols and key holding for offices, retail and construction sites across London.</p>
        <div className="services">
          {services.map((s) => (
            <div className="service" key={s.name}>
              <img src={s.img} />
              <h3>{s.name}</h3>
              <Link href={s.href}>Read more</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
