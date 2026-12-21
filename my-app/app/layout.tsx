import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import TemaSaglayici from "./components/TemaSaglayici";
import TemaButonu from "./components/TemaButonu";
import { mevcutKullanici } from "@/lib/dal";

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

async function OturumNav() {
  const kullanici = await mevcutKullanici();

  if (kullanici) {
    return (
      <Link
        href="/profil"
        className="hover:text-blue-600 dark:hover:text-blue-400 transition font-medium"
      >
        {kullanici.ad}
      </Link>
    );
  }

  return (
    <>
      <Link
        href="/giris"
        className="hover:text-blue-600 dark:hover:text-blue-400 transition"
      >
        Giriş
      </Link>
      <Link
        href="/kayit"
        className="hover:text-blue-600 dark:hover:text-blue-400 transition"
      >
        Kayıt
      </Link>
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-white transition-colors duration-200 antialiased`}
      >
        <TemaSaglayici>
          <header className="border-b dark:border-slate-700">
            <nav className="flex flex-wrap items-center justify-between gap-4 p-4 max-w-7xl mx-auto">
              <Link href="/" className="text-lg font-bold">
                Oyun Portalı
              </Link>
              <div className="flex flex-wrap items-center gap-5">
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
                <Suspense fallback={null}>
                  <OturumNav />
                </Suspense>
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
