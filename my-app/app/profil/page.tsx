import { Suspense } from "react";
import Link from "next/link";
import { girisGerekli } from "@/lib/dal";
import {
  kullanicininTamamlamalari,
  kullaniciToplamXp,
} from "@/lib/gorevler";
import { cikisYap } from "../hesap/actions";

async function ProfilIcerigi() {
  const kullanici = await girisGerekli(); // proxy olsa da olmasa da kontrol burada
  const tamamlananlar = await kullanicininTamamlamalari(kullanici.id);
  const toplamXp = await kullaniciToplamXp(kullanici.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b dark:border-slate-700 pb-4">
        <div>
          <h1 className="text-2xl font-bold">Merhaba, {kullanici.ad}</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Rolün:{" "}
            <b>{kullanici.rol === "yonetici" ? "Yönetici" : "Oyuncu"}</b>
          </p>
        </div>
        <form action={cikisYap}>
          <button className="border dark:border-slate-600 px-4 py-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer">
            Çıkış yap
          </button>
        </form>
      </div>

      {/* Özet XP ve Tamamlama Kartı */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800/60">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Toplam XP
          </div>
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">
            {toplamXp} XP
          </div>
        </div>
        <div className="p-4 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800/60">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Tamamlanan Görevler
          </div>
          <div className="text-3xl font-bold mt-1">{tamamlananlar.length}</div>
        </div>
      </div>

      {/* Tamamlanan Görevler Listesi */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Tamamladığın Görevler</h2>
          <Link
            href="/gorevler"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Görevlere git →
          </Link>
        </div>

        {tamamlananlar.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 p-4 rounded-lg border border-dashed dark:border-slate-700">
            Henüz tamamladığın bir görev yok. Görevler sayfasından aktif
            görevleri tamamlayarak XP kazanabilirsin.
          </p>
        ) : (
          <ul className="space-y-2">
            {tamamlananlar.map((t) => (
              <li
                key={t.gorevId}
                className="p-3 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800/50 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-semibold">{t.baslik}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {t.zorluk}
                  </div>
                </div>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  +{t.kazanilanXp} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function ProfilSayfasi() {
  return (
    <main className="p-6 max-w-2xl mx-auto w-full">
      <Suspense
        fallback={
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Profil yükleniyor…
          </p>
        }
      >
        <ProfilIcerigi />
      </Suspense>
    </main>
  );
}
