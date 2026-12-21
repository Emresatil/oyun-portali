import { revalidatePath } from "next/cache";
import { kullaniciRolGuncelle } from "@/lib/kullanicilar";
import { RolGuncelleSemasi } from "@/lib/semalar";
import { dogrulamaHatasi, govdeOku, hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// Bonus: PATCH /api/kullanicilar/[id] -> yalnızca yönetici bir kullanıcının rolünü değiştirir
export async function PATCH(request: Request, { params }: Baglam) {
  try {
    const yetki = await yetkiKontrol("yonetici");
    if ("yanit" in yetki) return yetki.yanit;

    const id = idOku((await params).id);
    if (id === null) return hata(400, "Geçersiz id");

    const govde = await govdeOku(request);
    if (govde === undefined) {
      return hata(400, "İstek gövdesi geçerli JSON olmalı");
    }

    const sonuc = RolGuncelleSemasi.safeParse(govde);
    if (!sonuc.success) return dogrulamaHatasi(sonuc.error);

    const guncel = await kullaniciRolGuncelle(id, sonuc.data.rol);
    if (!guncel) return hata(404, "Kullanıcı bulunamadı");

    revalidatePath("/profil");
    // DTO: parolaHash asla dönmez
    return Response.json({
      id: guncel.id,
      ad: guncel.ad,
      rol: guncel.rol,
    });
  } catch (e) {
    console.error("Kullanıcı rolü güncellenemedi:", e);
    return hata(500, "Beklenmeyen bir hata oluştu");
  }
}
