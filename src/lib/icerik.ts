// İçerik okuma yardımcıları: taslakları gizler, tarihe göre sıralar.
import { getCollection } from 'astro:content';
import type { Tur } from './site';

export async function yazilar<T extends Tur>(tur: T) {
  const hepsi = await getCollection(tur, ({ data }) => !data.taslak);
  return hepsi.sort((a, b) => b.data.tarih.valueOf() - a.data.tarih.valueOf());
}

export async function sonYazilar(adet = 5) {
  const turler: Tur[] = ['lab', 'yapayZeka', 'guncellemeler'];
  const listeler = await Promise.all(turler.map(async (t) => (await yazilar(t)).map((y) => ({ tur: t, y }))));
  return listeler
    .flat()
    .sort((a, b) => b.y.data.tarih.valueOf() - a.y.data.tarih.valueOf())
    .slice(0, adet);
}

export async function oneCikanProjeler() {
  const p = await yazilar('projeler');
  return p.filter((x) => x.data.oneCikan).sort((a, b) => a.data.sira - b.data.sira);
}

// Bir yazının listede önceki (daha eski) ve sonraki (daha yeni) komşuları
export function komsular<T extends { id: string }>(liste: T[], id: string) {
  const i = liste.findIndex((x) => x.id === id);
  return { sonraki: i > 0 ? liste[i - 1] : undefined, onceki: i >= 0 ? liste[i + 1] : undefined };
}
