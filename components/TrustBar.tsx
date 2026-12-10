import Image from "next/image";
import { clients } from "@/lib/content";

export function TrustBar() {
  return (
    <section className="trust">
      <p className="muted">Trusted by offices, shops and builders across London</p>
      <div className="logos">
        {clients.map((src) => (
          <Image key={src.src} src={src} alt="" style={{ width: "auto" }} sizes="144px" />
        ))}
      </div>
    </section>
  );
}
