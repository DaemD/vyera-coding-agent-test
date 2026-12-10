import type { Metadata } from "next";
import Script from "next/script";
import { Merriweather, Dancing_Script } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatLauncher } from "@/components/ChatLauncher";
import "./globals.css";

const merriweather = Merriweather({ weight: ["400", "700"], subsets: ["latin"], display: "swap" });
const dancingScript = Dancing_Script({ subsets: ["latin"], display: "swap", variable: "--font-dancing-script" });

export const metadata: Metadata = {
  title: "Northgate Guarding | Security services in London",
  description:
    "Northgate Guarding provides SIA-licensed manned guarding, mobile patrols and key holding across London, with alarm response within 30 minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script src="/vendor/cookie-consent.js"></script>
      </head>
      <body className={`${merriweather.className} ${dancingScript.variable}`}>
        <Header />
        <main>{children}</main>
        <div id="chat">
          <ChatLauncher />
        </div>
        <Footer />
        <CookieBanner />
        <Script src="/vendor/analytics.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
