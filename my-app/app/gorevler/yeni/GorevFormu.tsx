"use client";

import { useActionState } from "react";
import { gorevEkle, type FormDurumu } from "../actions";

const baslangic: FormDurumu = {};

export default function GorevFormu() {
  const [durum, formAction, bekliyor] = useActionState(gorevEkle, baslangic);
  const h = durum.hatalar;
  const d = durum.degerler;

  return (
    <form action={formAction} className="grid gap-3 max-w-md">
      <label className="grid gap-1">
        Başlık
        <input
          name="baslik"
          defaultValue={d?.baslik}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.baslik && (
          <span className="text-sm text-red-600 dark:text-red-400">
            {h.baslik[0]}
          </span>
        )}
      </label>

      <label className="grid gap-1">
        Açıklama
        <textarea
          name="aciklama"
          defaultValue={d?.aciklama}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.aciklama && (
          <span className="text-sm text-red-600 dark:text-red-400">
            {h.aciklama[0]}
          </span>
        )}
      </label>

      <label className="grid gap-1">
        XP
        <input
          name="xp"
          type="number"
          defaultValue={d?.xp}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.xp && (
          <span className="text-sm text-red-600 dark:text-red-400">
            {h.xp[0]}
          </span>
        )}
      </label>

      <label className="grid gap-1">
        Zorluk
        <select
          key={d?.zorluk ?? "kolay"}
          name="zorluk"
          defaultValue={d?.zorluk ?? "kolay"}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        >
          <option value="kolay">Kolay</option>
          <option value="orta">Orta</option>
          <option value="zor">Zor</option>
        </select>
        {h?.zorluk && (
          <span className="text-sm text-red-600 dark:text-red-400">
            {h.zorluk[0]}
          </span>
        )}
      </label>

      <label className="flex items-center gap-2">
        <input
          key={d?.aktif ?? "true"}
          name="aktif"
          type="checkbox"
          defaultChecked={d?.aktif !== "false"}
        />{" "}
        Aktif
      </label>

      {durum.mesaj && (
        <p aria-live="polite" className="text-sm text-red-600 dark:text-red-400">
          {durum.mesaj}
        </p>
      )}

      <button
        disabled={bekliyor}
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded transition disabled:opacity-50 cursor-pointer"
      >
        {bekliyor ? "Kaydediliyor…" : "Görevi ekle"}
      </button>
    </form>
  );
}
