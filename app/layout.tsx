import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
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
  title: "Diaspora Invest - Invest Back Home with Confidence",
  description: "Discover verified business and investment opportunities in Nigeria. Get trusted hands to monitor your projects while you're abroad.",
  keywords: "Nigeria investment, diaspora investment, Nigerian business opportunities, project monitoring, verified investments",
  authors: [{ name: "Diaspora Invest" }],
  openGraph: {
    title: "Diaspora Invest - Invest Back Home with Confidence",
    description: "Discover verified business and investment opportunities in Nigeria. Get trusted hands to monitor your projects while you're abroad.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diaspora Invest - Invest Back Home with Confidence",
    description: "Discover verified business and investment opportunities in Nigeria. Get trusted hands to monitor your projects while you're abroad.",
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
        {children}
      </body>
    </html>
  );
}
