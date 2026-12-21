import Link from "next/link";
import GorevFormu from "./GorevFormu";

export default function YeniGorevSayfasi() {
  return (
    <main className="p-6 space-y-4 max-w-xl mx-auto w-full">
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
    </main>
  );
}
