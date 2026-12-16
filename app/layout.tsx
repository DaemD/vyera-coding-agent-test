import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { ChatLauncher } from "@/components/ChatLauncher";
import { ReviewsLoader } from "@/components/ReviewsLoader";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northgate Guarding | Security services in London",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Dancing+Script&display=block" />
        <script src="/vendor/cookie-consent.js"></script>
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <div id="chat"><ChatLauncher /></div>
        <Footer />
        <CookieBanner />
        <ReviewsLoader />
        <Script src="/vendor/analytics.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
