import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Diaspora Express - Your Trusted Hands and Eyes in Nigeria",
  description:
    "Handle everything you need back home - verified business investments, project monitoring, errands, and personal assistance. Get things done in Nigeria without worrying about trust or distance.",
  keywords:
    "Nigeria services, diaspora assistance, Nigerian business help, project monitoring, errands Nigeria, personal assistant Nigeria, verified investments Nigeria",
  authors: [{ name: "Diaspora Express" }],
  openGraph: {
    title: "Diaspora Express - Your Trusted Hands and Eyes in Nigeria",
    description:
      "Handle everything you need back home - verified business investments, project monitoring, errands, and personal assistance. Get things done in Nigeria without worrying about trust or distance.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diaspora Express - Your Trusted Hands and Eyes in Nigeria",
    description:
      "Handle everything you need back home - verified business investments, project monitoring, errands, and personal assistance. Get things done in Nigeria without worrying about trust or distance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17714023551"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17714023551');
            
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-17714023551/ocnkCOvVzL0bEP-Y2v5B',
                'event_callback': callback
              });
              return false;
            }
            window.gtag_report_conversion = gtag_report_conversion;
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
