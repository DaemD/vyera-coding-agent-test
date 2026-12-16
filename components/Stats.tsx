import { stats } from "@/lib/content";
import { CountUp } from "@/components/CountUp";

export function Stats() {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <CountUp to={s.to} />
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
