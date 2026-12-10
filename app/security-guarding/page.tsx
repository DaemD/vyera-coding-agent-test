import type { Metadata } from "next";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Security Guarding in London | SIA-Licensed Officers | Northgate",
  description:
    "SIA-licensed, BS 7858-screened security officers for offices, retail and construction sites across London. Officers on site within 2 hours.",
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
