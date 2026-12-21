import { revalidatePath } from "next/cache";
import {
  gorevGetir,
  gorevTamamla,
  kullaniciToplamXp,
} from "@/lib/gorevler";
import { hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// POST /api/gorevler/[id]/tamamla -> giriş yapmış herhangi bir kullanıcı (rol şartı yok)
export async function POST(_request: Request, { params }: Baglam) {
  try {
    const yetki = await yetkiKontrol();
    if ("yanit" in yetki) return yetki.yanit;

    const id = idOku((await params).id);
    if (id === null) return hata(400, "Geçersiz id");

    const gorev = await gorevGetir(id);
    if (!gorev) return hata(404, "Görev bulunamadı");
    if (!gorev.aktif) return hata(409, "Pasif görev tamamlanamaz");

    const kayit = await gorevTamamla(yetki.kullanici.id, gorev);
    if (!kayit) return hata(409, "Bu görevi zaten tamamladınız");

    revalidatePath("/gorevler");
    revalidatePath("/profil");

    const toplamXp = await kullaniciToplamXp(yetki.kullanici.id);

    return Response.json({
      oyuncu: yetki.kullanici.ad,
      kullaniciId: yetki.kullanici.id,
      gorevId: gorev.id,
      baslik: gorev.baslik,
      kazanilanXp: gorev.xp,
      toplamXp,
    });
  } catch (e) {
    console.error("Görev tamamlanamadı:", e);
    return hata(500, "Beklenmeyen bir hata oluştu");
  }
}
