import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import TemaSaglayici from "./components/TemaSaglayici";
import TemaButonu from "./components/TemaButonu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oyun Portalı",
  description: "Tailwind CSS ile Responsive ve Dark Mode Destekli Oyun Tanıtım Sitesi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-white transition-colors duration-200 antialiased`}
      >
        <TemaSaglayici>
          <header className="border-b dark:border-slate-700">
            <nav className="flex items-center justify-between p-4 max-w-7xl mx-auto">
              <Link href="/" className="text-lg font-bold">
                Oyun Portalı
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Ana Sayfa
                </Link>
                <Link href="/oyunlar" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Oyunlar
                </Link>
                <Link href="/gorevler" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Görevler
                </Link>
                <Link href="/hakkinda" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Hakkında
                </Link>
                <TemaButonu />
              </div>
            </nav>
          </header>
          {children}
        </TemaSaglayici>
      </body>
    </html>
  );
}
