import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Northgate Guarding",
};

export default function AboutPage() {
  return (
    <>
      <h1>About us</h1>
      <p>Northgate Guarding was founded in 2012 and now has 140 officers across London.</p>
      <img src="/team.jpg" width={640} height={360} />
    </>
  );
}
