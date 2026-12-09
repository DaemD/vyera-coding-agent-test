import Image from "next/image";
import { clients } from "@/lib/content";

export function TrustBar() {
  return (
    <section className="trust">
      <p className="muted">Trusted by offices, shops and builders across London</p>
      <div className="logos">
        {clients.map((src, n) => (
          <Image key={src.src} src={src} alt={`Client logo ${n + 1}`} sizes="144px" style={{ width: "auto" }} />
        ))}
      </div>
    </section>
  );
}
