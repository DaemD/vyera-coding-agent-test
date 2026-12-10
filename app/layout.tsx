import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northgate Guarding | Security services in London",
};

const countUp =
  "jQuery(function($){$('.stat-num').each(function(){var el=$(this),n=+el.data('to');$({v:0}).animate({v:n},{duration:1200,step:function(v){el.text(Math.round(v))}})});});";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Dancing+Script&display=block" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jqueryui/1.13.2/jquery-ui.min.js"></script>
        <script src="/vendor/cookie-consent.js"></script>
        <script src="/vendor/analytics.js"></script>
        <script src="/vendor/legacy-widget.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "window.NorthgateWidget.init('#chat');" }} />
      </head>
      <body>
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
