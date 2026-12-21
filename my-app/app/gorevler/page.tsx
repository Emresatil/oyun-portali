import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import {
  gorevleriListele,
  kullanicininTamamlamalari,
} from "@/lib/gorevler";
import { mevcutKullanici } from "@/lib/dal";
import { gorevTamamlaEylemi } from "./actions";

async function GorevListesi() {
  await connection();
  const [gorevler, kullanici] = await Promise.all([
    gorevleriListele(),
    mevcutKullanici(),
  ]);
  const tamamlananIdler = new Set(
    kullanici
      ? (await kullanicininTamamlamalari(kullanici.id)).map((t) => t.gorevId)
      : []
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Görevler</h1>
        {kullanici?.rol === "yonetici" && (
          <Link
            href="/gorevler/yeni"
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
          >
            + Yeni görev
          </Link>
        )}
      </div>

      {gorevler.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Henüz görev eklenmemiş.
        </p>
      ) : (
        <ul className="space-y-2">
          {gorevler.map((g) => {
            const tamamlandi = tamamlananIdler.has(g.id);
            const tamamlaAction = gorevTamamlaEylemi.bind(null, g.id);

            return (
              <li
                key={g.id}
                className="p-3 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800/50 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-semibold">{g.baslik}</div>
                  {g.aciklama && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      {g.aciklama}
                    </p>
                  )}
                  <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {g.zorluk} · {g.xp} XP {g.aktif ? "" : "· pasif"}
                  </div>
                </div>

                {kullanici && g.aktif && (
                  tamamlandi ? (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 shrink-0">
                      ✓ Tamamlandı
                    </span>
                  ) : (
                    <form action={tamamlaAction}>
                      <button className="text-xs font-medium px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer shrink-0">
                        Tamamla (+{g.xp} XP)
                      </button>
                    </form>
                  )
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function GorevlerSayfasi() {
  return (
    <main className="p-6 space-y-4 max-w-xl mx-auto w-full">
      <Suspense
        fallback={
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Görevler yükleniyor…
          </p>
        }
      >
        <GorevListesi />
      </Suspense>
    </main>
  );
}
