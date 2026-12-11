import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import BackToTop from "@/components/ui/BackToTop";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteData = rawData as SiteData;

export const metadata: Metadata = {
  title: "Showfinity Event Management",
  description: "Entertainment Without Limits. Luxury event planning for weddings, corporate events, concerts and brand experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} scroll-smooth`}>
      <body className="bg-[#F8F5F0] text-[#151515] antialiased">
        <Header data={siteData.common.Header} />
        <main>{children}</main>
        <Footer data={siteData.common.Footer} />
        <BackToTop data={siteData.common.BackToTop} />
      </body>
    </html>
  );
}
