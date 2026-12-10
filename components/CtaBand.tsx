import Image from "next/image";
import ctaBg from "@/public/images/cta-bg.jpg";

export function CtaBand() {
  return (
    <section className="cta-band">
      <Image
        src={ctaBg}
        alt=""
        fill
        sizes="(max-width: 1148px) 100vw, 1148px"
        style={{ objectFit: "cover" }}
        className="cta-bg"
      />
      <h2>Need cover this week?</h2>
      <p>Tell us about your site and we will send a quote within one working day.</p>
      <a href="/about" className="btn btn-light">Request a quote</a>
    </section>
  );
}
