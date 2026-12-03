import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northgate Guarding",
  description: "Security services.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <header className="site-header">
          <Link href="/" className="logo">Northgate Guarding</Link>
          <nav>
            <Link href="/security-guarding">Security Guarding</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>Northgate Guarding Ltd, 14 Example Street, London EC1A 1AA. Tel 020 7946 0000.</p>
        </footer>
      </body>
    </html>
  );
}
