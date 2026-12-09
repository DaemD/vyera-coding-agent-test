import { stats } from "@/lib/content";
import { StatNumber } from "./StatNumber";

// The numbers count up when they scroll into view (see StatNumber).
export function Stats() {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <StatNumber to={s.to} />
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
