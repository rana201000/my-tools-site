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
          src="https://bauval.org"
          async
        ></script>
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col`}>
        {children}

        <script
          data-cfasync="false"
          src="https://abscloud.org"
          async
        ></script>
      </body>
    </html>
  );
}
