import Image from "next/image";
import ctaBg from "@/public/images/cta-bg.jpg";

export function CtaBand() {
  return (
    <section className="cta-band">
      <Image
        src={ctaBg}
        alt=""
        fill
        loading="lazy"
        sizes="(max-width: 1100px) 100vw, 1100px"
        style={{ objectFit: "cover", zIndex: -1 }}
      />
      <h2>Need cover this week?</h2>
      <p>Tell us about your site and we will send a quote within one working day.</p>
      <a href="/about" className="btn btn-light">Request a quote</a>
    </section>
  );
}
