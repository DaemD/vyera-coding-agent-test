import Image from "next/image";
import { team } from "@/lib/content";

export function Team() {
  return (
    <section className="section">
      <h2>Meet the team</h2>
      <div className="team">
        {team.map((m) => (
          <figure key={m.name}>
            <Image src={m.img} alt={m.name} loading="lazy" style={{ height: "auto" }} sizes="(max-width: 700px) 172px, 260px" />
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
