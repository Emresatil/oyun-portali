import Link from "next/link";
import OyunKarti from "./components/OyunKarti";

const oneCikanOyunlar = [
  { id: 1, baslik: "Uzay Avcısı", tur: "Aksiyon" },
  { id: 2, baslik: "Bulmaca Krallığı", tur: "Bulmaca" },
  { id: 3, baslik: "Orman Koşusu", tur: "Platform" },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center p-6 md:p-12 max-w-6xl mx-auto w-full">
      {/* Hero Alanı */}
      <section className="text-center py-12 max-w-3xl">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
          Web Programlama · Hafta 6
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 mb-4 text-slate-800 dark:text-white tracking-tight">
          Oyun Dünyasını Keşfedin
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
          Dijital Oyun Tasarımı lisans programı için hazırlanan modern, responsive ve dark mode destekli oyun tanıtım vitrini.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/oyunlar"
            className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition shadow-md hover:shadow-lg"
          >
            Oyunları İncele →
          </Link>
          <Link
            href="/hakkinda"
            className="px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium transition"
          >
            Hakkında Bilgi Al
          </Link>
        </div>
      </section>

      {/* Öne Çıkan Oyunlar Önizleme */}
      <section className="w-full mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            Öne Çıkan Oyunlar
          </h2>
          <Link
            href="/oyunlar"
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Tümünü Gör
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {oneCikanOyunlar.map((oyun) => (
            <OyunKarti key={oyun.id} baslik={oyun.baslik} tur={oyun.tur} />
          ))}
        </div>
      </section>

      {/* Geliştirici Bilgisi Kartı */}
      <section className="w-full mt-12">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 md:p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold mb-2 text-slate-800 dark:text-white">
            Geliştirici & Eğitim
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Kahramanmaraş İstiklal Üniversitesi <br />
            Dijital Oyun Tasarımı (4. Sınıf)
          </p>

          <h3 className="text-lg font-semibold mb-3 text-slate-800 dark:text-white">
            İlgi Alanları ve Yetkinlikler
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-300 text-sm">
            <li className="flex items-center gap-2">
              <span className="text-blue-500">✔</span> Unity ile Oyun Geliştirme & C#
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-500">✔</span> Blender ile 3D Modelleme
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-500">✔</span> Kullanıcı Arayüzü (UI) Tasarımı
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-500">✔</span> Web Programlama (Next.js & Tailwind CSS)
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}