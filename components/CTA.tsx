import Link from "next/link";

export function CTA({ text, href }: { text: string; href: string }) {
  return <Link className="cta" href={href}>{text}</Link>;
}
