import { stats } from "@/lib/content";

// The numbers count up with jQuery (inline script in the layout).
export function Stats() {
  return (
    <section className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <span className="stat-num" data-to={s.to}>0</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
