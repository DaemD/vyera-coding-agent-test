import type { Metadata } from "next";
import Link from "next/link";
import { Merriweather } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  title: "Northgate Guarding",
  description: "Security services.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script src="/vendor/legacy-widget.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "window.NorthgateWidget.init('#chat');" }} />
      </head>
      <body className={merriweather.className}>
        <header className="site-header">
          <Link href="/" className="logo">Northgate Guarding</Link>
          <nav>
            <Link href="/security-guarding">Security Guarding</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <button className="menu-btn" type="button">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" /></svg>
            </button>
          </nav>
        </header>
        <main>{children}</main>
        <div id="chat"></div>
        <footer className="site-footer">
          <p>Northgate Guarding Ltd, 14 Example Street, London EC1A 1AA. Tel 020 7946 0000.</p>
        </footer>
      </body>
    </html>
  );
}
