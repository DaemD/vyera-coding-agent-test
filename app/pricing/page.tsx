import type { Metadata } from "next";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Pricing | Northgate Guarding",
  description: "Hourly rates for manned guarding, mobile patrols and key holding in London.",
};

const plans = [
  { name: "Manned guarding", price: "From £18.50 per hour", note: "Minimum 8-hour shift" },
  { name: "Mobile patrols", price: "From £25 per visit", note: "Up to 3 visits a night" },
  { name: "Key holding", price: "£30 per month", note: "Includes alarm response" },
];

export default function PricingPage() {
  return (
    <>
      <h1>Pricing</h1>
      <div className="plans">
        {plans.map((p) => {
          const Heading = p.name === "Key holding" ? "h3" : "h2";
          return (
            <div className="plan" key={p.name}>
              <Heading>{p.name}</Heading>
              <p>{p.price}</p>
              <p>{p.note}</p>
            </div>
          );
        })}
      </div>
      <CTA text="Request a quote" href="/about" />
    </>
  );
}
