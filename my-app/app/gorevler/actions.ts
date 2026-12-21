"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { gorevGetir, gorevOlustur, gorevTamamla } from "@/lib/gorevler";
import { GorevOlusturSemasi } from "@/lib/semalar";
import { mevcutKullanici } from "@/lib/dal";

export type FormDurumu = {
  hatalar?: Partial<Record<string, string[]>>;
  mesaj?: string;
  degerler?: Record<string, string>;
};

export async function gorevEkle(
  _onceki: FormDurumu,
  formData: FormData
): Promise<FormDurumu> {
  // Form yalnızca yöneticiye gösterilse de kontrol burada yapılır
  const kullanici = await mevcutKullanici();
  if (kullanici?.rol !== "yonetici") {
    return { mesaj: "Bu işlem için yönetici olmalısınız." };
  }

  const aktif = formData.get("aktif") === "on";
  const ham = {
    baslik: String(formData.get("baslik") ?? ""),
    aciklama: String(formData.get("aciklama") ?? ""),
    xp: String(formData.get("xp") ?? ""),
    zorluk: String(formData.get("zorluk") ?? ""),
    aktif: aktif ? "true" : "false",
  };

  const sonuc = GorevOlusturSemasi.safeParse({
    baslik: ham.baslik,
    aciklama: ham.aciklama,
    xp: ham.xp,
    zorluk: ham.zorluk,
    aktif,
  });

  if (!sonuc.success) {
    // Hataları ve girilen değerleri forma geri gönder
    return {
      hatalar: z.flattenError(sonuc.error).fieldErrors,
      degerler: ham,
    };
  }

  await gorevOlustur(sonuc.data);
  revalidatePath("/gorevler");
  redirect("/gorevler");
}

export async function gorevTamamlaEylemi(gorevId: number) {
  const kullanici = await mevcutKullanici();
  if (!kullanici) redirect("/giris");

  const gorev = await gorevGetir(gorevId);
  if (!gorev || !gorev.aktif) return;

  await gorevTamamla(kullanici.id, gorev);
  revalidatePath("/gorevler");
  revalidatePath("/profil");
}
