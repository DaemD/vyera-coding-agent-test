import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";

const services = [
  { name: "Manned guarding", href: "/security-guarding", img: "/services/service-1.jpg", width: 583, height: 1000 },
  { name: "Mobile patrols", href: "/security-guarding", img: "/services/service-2.jpg", width: 589, height: 1000 },
  { name: "Key holding", href: "/security-guarding", img: "/services/service-3.jpg", width: 583, height: 1000 },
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
              <Image
                src={s.img}
                alt={s.name}
                width={s.width}
                height={s.height}
                sizes="(max-width: 768px) 33vw, 441px"
              />
              <h3>{s.name}</h3>
              <Link href={s.href}>Read more about {s.name.toLowerCase()}</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
