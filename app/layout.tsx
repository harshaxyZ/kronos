import type { Metadata } from "next";
import { Tenor_Sans, Jost } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { MobileNav } from "@/components/layout/MobileNav";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const tenor = Tenor_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tenor",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KRONOS STREETWEAR — Wear the Silence",
  description: "Premium Indian streetwear crafted for those who refuse to blend in.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${tenor.variable} ${jost.variable} font-body bg-white text-text-primary antialiased`}>
        <SmoothScroll />
        <Navbar />
        <main className="pb-[56px] lg:pb-0">{children}</main>
        <Footer />
        <CartDrawer />
        <MobileNav />
      </body>
    </html>
  );
}
