import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SmartTools 30 - Free Online Web Tools",
  description: "30 free, fast, and easy-to-use online tools right in your browser.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <Footer />

        {/* Adsterra Ad Unit 1 */}
        <Script
          id="adsterra-ad-1"
          strategy="afterInteractive"
          src="https://bauval.org/14/29a91144b8ac8b59387e23c97900d3a8"
          data-cfasync="false"
        />

        {/* Adsterra Ad Unit 2 */}
        <Script
          id="adsterra-ad-2"
          strategy="afterInteractive"
          src="https://abscloud.org/1/10c6a86e780954c729bf949bb92f97e8"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}
