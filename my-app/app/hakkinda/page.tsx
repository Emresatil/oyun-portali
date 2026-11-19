export default function HakkindaSayfasi() {
  return (
    <main className="p-6 max-w-4xl mx-auto w-full">
      <h1 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">
        Hakkında
      </h1>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700 space-y-4">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
          Oyun Portalı Projesi
        </h2>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Bu proje, Dijital Oyun Tasarımı Lisans Programı Web Programlama dersi kapsamında geliştirilmiştir.
          Next.js App Router ve Tailwind CSS kullanılarak modern, mobil öncelikli (mobile-first), responsive ve
          dark mode destekli bir oyun tanıtım vitrini oluşturulmuştur.
        </p>
        <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
          <h3 className="font-medium text-slate-700 dark:text-slate-200 mb-2">
            Kullanılan Teknolojiler & Özellikler:
          </h3>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
            <li>Next.js (App Router)</li>
            <li>Tailwind CSS Utility-First Tasarım</li>
            <li>Flexbox ile Duyarlı Navigasyon Çubuğu</li>
            <li>CSS Grid ile 1 / 2 / 3 Sütunlu Responsive Oyun Kataloğu</li>
            <li>React Context API ile Sınıf Tabanlı Açık / Koyu Tema (Dark Mode)</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
