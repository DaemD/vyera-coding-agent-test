import type { Metadata } from "next";
import { HeroSlider } from "@/components/HeroSlider";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Team } from "@/components/Team";
import { BlogPreview } from "@/components/BlogPreview";
import { CtaBand } from "@/components/CtaBand";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  description: "Manned guarding, mobile patrols and key holding for offices, retail and construction sites across London. SIA approved, from Northgate Guarding.",
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustBar />
      <Services />
      <Stats />
      <Testimonials />
      <Team />
      <BlogPreview />
      <CtaBand />
      <ContactForm />
    </>
  );
}
