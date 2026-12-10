import type { Metadata } from "next";
import { Merriweather, Dancing_Script } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatLauncher } from "@/components/ChatLauncher";
import { LazyScripts } from "@/components/LazyScripts";
import "./globals.css";

const merriweather = Merriweather({
  weight: ["400", "700"],
  subsets: ["latin"],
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${merriweather.variable} ${dancingScript.variable}`}>
      <head>
        <script src="/vendor/cookie-consent.js"></script>
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <div id="chat">
          <ChatLauncher />
        </div>
        <Footer />
        <CookieBanner />
        <LazyScripts />
      </body>
    </html>
  );
}
