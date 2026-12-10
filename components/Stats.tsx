import { stats } from "@/lib/content";
import { StatNum } from "@/components/StatNum";

// The numbers count up in the StatNum client component.
export function Stats() {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <StatNum to={s.to} />
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
