import Image from "next/image";
import { team } from "@/lib/content";

export function Team() {
  return (
    <section className="section">
      <h2>Meet the team</h2>
      <div className="team">
        {team.map((m) => (
          <figure key={m.name}>
            <Image src={m.img} alt={m.name} loading="lazy" sizes="(min-width: 768px) 260px, 172px" style={{ height: "auto" }} />
            <figcaption>
              <strong>{m.name}</strong>
              <span className="muted">{m.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
