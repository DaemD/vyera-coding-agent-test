import Image from "next/image";
import { team } from "@/lib/content";
import team1 from "@/public/images/team/team-1.jpg";
import team2 from "@/public/images/team/team-2.jpg";
import team3 from "@/public/images/team/team-3.jpg";
import team4 from "@/public/images/team/team-4.jpg";

const teamImages = [team1, team2, team3, team4];

export function Team() {
  return (
    <section className="section">
      <h2>Meet the team</h2>
      <div className="team">
        {team.map((m, n) => (
          <figure key={m.name}>
            <Image
              src={teamImages[n]}
              alt={m.name}
              sizes="(max-width: 767px) 172px, 260px"
              style={{ height: "auto" }}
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
