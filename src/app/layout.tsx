import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallBar from "@/components/StickyCallBar";
import JsonLd from "@/components/schema/JsonLd";
import { localBusinessSchema } from "@/lib/schema";
import { business } from "@/config/business";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.domain),
  title: {
    default: `${business.name} | 24/7 Locksmith in Newmarket, ON`,
    template: `%s | ${business.name}`,
  },
  description:
    "Licensed 24/7 locksmith in Newmarket & York Region. Emergency lockouts, lock changes, rekeying, auto & commercial locksmith. Fast 20–40 min response. Call now.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
