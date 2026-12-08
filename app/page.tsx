import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import service1 from "@/public/services/service-1.jpg";
import service2 from "@/public/services/service-2.jpg";
import service3 from "@/public/services/service-3.jpg";

const services = [
  { name: "Manned guarding", href: "/security-guarding", img: service1 },
  { name: "Mobile patrols", href: "/security-guarding", img: service2 },
  { name: "Key holding", href: "/security-guarding", img: service3 },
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
              <Image src={s.img} alt={s.name} sizes="(max-width: 412px) 105px, 309px" />
              <h3>{s.name}</h3>
              <Link href={s.href}>Read more about {s.name.toLowerCase()}</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
