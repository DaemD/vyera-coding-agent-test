import type { Metadata } from "next";
import Script from "next/script";
import { Merriweather, Dancing_Script } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatLauncher } from "@/components/ChatLauncher";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-merriweather",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dancing-script",
});

export const metadata: Metadata = {
  title: "Northgate Guarding | Security services in London",
  description:
    "Manned guarding, mobile patrols and key holding for offices, retail and construction across London. SIA approved.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script src="/vendor/cookie-consent.js"></script>
      </head>
      <body className={`${merriweather.variable} ${dancingScript.variable}`}>
        <Header />
        <main>{children}</main>
        <ChatLauncher />
        <Footer />
        <CookieBanner />
        <Script src="/vendor/analytics.js" strategy="lazyOnload" />
        <Script src="/vendor/reviews-widget.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
