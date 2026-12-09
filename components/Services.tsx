import { services } from "@/lib/content";
import { ServiceCard } from "./ServiceCard";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section className="section">
      <h2>Our services</h2>
      <p className="muted">Manned guarding, mobile patrols and key holding for offices, retail and construction sites.</p>
      <div className={styles.grid}>
        {services.map((s) => (
          <ServiceCard key={s.name} {...s} />
        ))}
      </div>
    </section>
  );
}
