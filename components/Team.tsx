import Image from "next/image";
import { team } from "@/lib/content";
import team1 from "@/public/images/team/team-1.jpg";
import team2 from "@/public/images/team/team-2.jpg";
import team3 from "@/public/images/team/team-3.jpg";
import team4 from "@/public/images/team/team-4.jpg";

const teamImages = {
  "/images/team/team-1.jpg": team1,
  "/images/team/team-2.jpg": team2,
  "/images/team/team-3.jpg": team3,
  "/images/team/team-4.jpg": team4,
} as const;

export function Team() {
  return (
    <section className="section">
      <h2>Meet the team</h2>
      <div className="team">
        {team.map((m) => (
          <figure key={m.name}>
            <Image
              src={teamImages[m.img as keyof typeof teamImages]}
              alt={m.name}
              loading="lazy"
              sizes="(max-width: 700px) 172px, 260px"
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
