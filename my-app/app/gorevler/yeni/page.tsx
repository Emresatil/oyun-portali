import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { girisGerekli } from "@/lib/dal";
import GorevFormu from "./GorevFormu";

async function YeniGorevIcerigi() {
  const kullanici = await girisGerekli();
  if (kullanici.rol !== "yonetici") redirect("/gorevler");

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Yeni görev</h1>
        <Link
          href="/gorevler"
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Görevlere dön
        </Link>
      </div>
      <GorevFormu />
    </>
  );
}

export default function YeniGorevSayfasi() {
  return (
    <main className="p-6 space-y-4 max-w-xl mx-auto w-full">
      <Suspense
        fallback={
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Yetki kontrol ediliyor…
          </p>
        }
      >
        <YeniGorevIcerigi />
      </Suspense>
    </main>
  );
}
