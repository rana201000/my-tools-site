import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import SecretAdminTrigger from "@/components/SecretAdminTrigger";

export const metadata: Metadata = {
  title: "SmartTools 30 - Free Online Web Tools",
  description: "30+ Free Online Calculators, Converters, Text & SEO Tools",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-white border-b sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-blue-600">
              SmartTools<span className="text-slate-800">30</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium">
              <Link href="/" className="text-slate-600 hover:text-blue-600">All Tools</Link>
            </nav>
          </div>
        </header>

        <div className="max-w-6xl mx-auto w-full px-4 mt-4">
          <AdSlot slotName="headerAd" />
        </div>

        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
          {children}
        </main>

        <div className="max-w-6xl mx-auto w-full px-4 mb-4">
          <AdSlot slotName="footerAd" />
        </div>

        <footer className="bg-white border-t py-6 text-center text-sm text-slate-500">
          <SecretAdminTrigger />
        </footer>
        <AdSlot slotName="globalScript" isScript />
      </body>
    </html>
  );
}
