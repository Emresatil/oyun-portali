import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { gorevleriListele } from "@/lib/gorevler";

async function GorevListesi() {
  await connection();
  const gorevler = await gorevleriListele();

  if (gorevler.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Henüz görev eklenmemiş.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {gorevler.map((g) => (
        <li
          key={g.id}
          className="p-3 rounded-lg border dark:border-slate-700 bg-white dark:bg-slate-800/50"
        >
          <div className="font-semibold">{g.baslik}</div>
          {g.aciklama && (
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              {g.aciklama}
            </p>
          )}
          <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {g.zorluk} · {g.xp} XP {g.aktif ? "" : "· pasif"}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function GorevlerSayfasi() {
  return (
    <main className="p-6 space-y-4 max-w-xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Görevler</h1>
        <Link
          href="/gorevler/yeni"
          className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
        >
          + Yeni görev
        </Link>
      </div>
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
