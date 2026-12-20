import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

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
      <head>
        <script
          data-cfasync="false"
          src={"https://bauval.org" + "14/29a91144b8ac8b59387e23c97900d3a8"}
          async
        ></script>
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        {children}

        <script
          data-cfasync="false"
          src={"https://abscloud.org" + "1/10c6a86e780954c729bf949bb92f97e8"}
          async
        ></script>
      </body>
    </html>
  );
}
