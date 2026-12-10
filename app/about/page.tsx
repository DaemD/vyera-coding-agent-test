import type { Metadata } from "next";
import Image from "next/image";
import teamPhoto from "@/public/team.jpg";

export const metadata: Metadata = {
  title: "About | Northgate Guarding",
  description: "About Northgate Guarding, a London security firm since 2012. Meet the team behind our guarding, patrols and key holding.",
};

export default function AboutPage() {
  return (
    <>
      <h1>About us</h1>
      <p>Northgate Guarding was founded in 2012 and now has 140 officers across London.</p>
      <Image src={teamPhoto} alt="The Northgate Guarding team" />
    </>
  );
}
