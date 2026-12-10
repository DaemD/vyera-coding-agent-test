import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Northgate Guarding",
  description: "Northgate Guarding was founded in 2012 and now has 140 officers across London.",
};

export default function AboutPage() {
  return (
    <>
      <h1>About us</h1>
      <p>Northgate Guarding was founded in 2012 and now has 140 officers across London.</p>
      <Image src="/team.jpg" alt="Northgate Guarding team" width={640} height={360} sizes="640px" priority fetchPriority="high" />
    </>
  );
}
