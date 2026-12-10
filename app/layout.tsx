import type { Metadata } from "next";
import Script from "next/script";
import { Merriweather, Dancing_Script } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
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
  description:
    "Northgate Guarding provides security services in London, including manned guarding, mobile patrols and key holding. Get in touch for a quote.",
};

const countUp =
  "jQuery(function($){$('.stat-num').each(function(){var el=$(this),n=+el.data('to');$({v:0}).animate({v:n},{duration:1200,step:function(v){el.text(Math.round(v))}})});});";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script src="/vendor/cookie-consent.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jqueryui/1.13.2/jquery-ui.min.js"></script>
        <Script src="/vendor/analytics.js" strategy="lazyOnload" />
        <script src="/vendor/legacy-widget.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "window.NorthgateWidget.init('#chat');" }} />
      </head>
      <body className={`${merriweather.variable} ${dancingScript.variable}`}>
        <Header />
        <main>{children}</main>
        <div id="chat"></div>
        <Footer />
        <CookieBanner />
        <script src="/vendor/reviews-widget.js"></script>
        <script dangerouslySetInnerHTML={{ __html: countUp }} />
      </body>
    </html>
  );
}
