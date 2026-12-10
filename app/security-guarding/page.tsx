import type { Metadata } from "next";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SIA-licensed security guards for offices, retail units and construction sites across London, day and night. Usually on site within 2 hours.",
};

export default function SecurityGuardingPage() {
  return (
    <>
      <h1>Security Guarding</h1>
      <p>
        Our SIA-licensed officers guard offices, retail units and construction sites across London, day and night.
        Every officer is screened to BS 7858 before their first shift.
      </p>
      <p>We can usually have an officer on site within 2 hours of your call.</p>
      <CTA text="Get a quote" href="/pricing" />
    </>
  );
}
