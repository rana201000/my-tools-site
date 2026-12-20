import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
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
        {children}

        {/* Adsterra Ad Unit 1 */}
        <Script
          id="adsterra-ad-1"
          strategy="afterInteractive"
          src="https://bauval.org"
          data-cfasync="false"
        />

        {/* Adsterra Ad Unit 2 */}
        <Script
          id="adsterra-ad-2"
          strategy="afterInteractive"
          src="https://abscloud.org"
          data-cfasync="false"
        />
      </body>
    </html>
  );
}
