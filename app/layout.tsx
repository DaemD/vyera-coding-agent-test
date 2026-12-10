import type { Metadata } from "next";
import { Merriweather, Dancing_Script } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatLauncher } from "@/components/ChatLauncher";
import { ReviewsLoader } from "@/components/ReviewsLoader";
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
        <div id="chat">
          <ChatLauncher />
        </div>
        <Footer />
        <CookieBanner />
        <ReviewsLoader />
        <Script src="/vendor/analytics.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
