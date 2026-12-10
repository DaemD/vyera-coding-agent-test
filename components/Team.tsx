import Image from "next/image";
import { team } from "@/lib/content";

export function Team() {
  return (
    <section className="section">
      <h2>Meet the team</h2>
      <div className="team">
        {team.map((m) => (
          <figure key={m.name}>
            <Image
              src={m.img}
              alt={m.name}
              loading="lazy"
              sizes="(max-width: 700px) calc((100vw - 68px) / 2), (max-width: 1148px) calc((100vw - 108px) / 4), 260px"
            />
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
