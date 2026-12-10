import Image from "next/image";
import { clients } from "@/lib/content";
import client1 from "@/public/images/clients/client-1.png";
import client2 from "@/public/images/clients/client-2.png";
import client3 from "@/public/images/clients/client-3.png";
import client4 from "@/public/images/clients/client-4.png";
import client5 from "@/public/images/clients/client-5.png";
import client6 from "@/public/images/clients/client-6.png";

const clientImages = {
  "/images/clients/client-1.png": client1,
  "/images/clients/client-2.png": client2,
  "/images/clients/client-3.png": client3,
  "/images/clients/client-4.png": client4,
  "/images/clients/client-5.png": client5,
  "/images/clients/client-6.png": client6,
} as const;

export function TrustBar() {
  return (
    <section className="trust">
      <p className="muted">Trusted by offices, shops and builders across London</p>
      <div className="logos">
        {clients.map((src) => (
          <Image key={src} src={clientImages[src as keyof typeof clientImages]} alt="" width={144} height={48} />
        ))}
      </div>
    </section>
  );
}
