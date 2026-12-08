// İçerik şemaları: her .md dosyasının en üstündeki alanların (frontmatter) kuralları.
// Bir alan eksik ya da yanlışsa `npm run build` hata verir ve hangi dosyada olduğunu söyler.
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Her yazı türünde ortak olan alanlar
const ortak = {
  baslik: z.string(),
  ozet: z.string(),
  tarih: z.coerce.date(),
  guncelleme: z.coerce.date().optional(),
  yazar: reference('yazarlar'),
  etiketler: z.array(z.string()).default([]),
  taslak: z.boolean().default(false),
};

const projeler = defineCollection({
  loader: glob({ base: './src/content/projeler', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      ...ortak,
      durum: z.enum(['fikir', 'devam-ediyor', 'tamamlandi']),
      kapak: image().optional(),
      kapakAlt: z.string().optional(),
      // kapla: kartı doldurur (fotoğraflar için). sigdir: kırpmadan sığdırır (şeffaf 3D render'lar için)
      kapakDuzen: z.enum(['kapla', 'sigdir']).default('kapla'),
      // Kapak görseli yoksa kartta çizilecek motif
      motif: z.enum(['denge', 'grafik', 'radar', 'devre', 'arac']).default('devre'),
      oneCikan: z.boolean().default(false),
      sira: z.number().default(99),
      baglantilar: z
        .array(
          z.object({
            ad: z.string(),
            // Tam adres (https://...) ya da site içi yol (/oyun/...)
            url: z.string().refine((u) => u.startsWith('/') || URL.canParse(u), 'Geçerli bir adres ya da / ile başlayan yol olmalı'),
          }),
        )
        .default([]),
    }),
});

const lab = defineCollection({
  loader: glob({ base: './src/content/lab', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      ...ortak,
      sema: image().optional(),
      semaAlt: z.string().optional(),
      malzemeler: z
        .array(
          z.object({
            ad: z.string(),
            deger: z.string().optional(),
            adet: z.number().default(1),
            not: z.string().optional(),
          }),
        )
        .default([]),
      olcumler: z
        .array(
          z.object({
            buyukluk: z.string(),
            deger: z.string(),
            kosul: z.string().optional(),
          }),
        )
        .default([]),
      fotograflar: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            aciklama: z.string().optional(),
          }),
        )
        .default([]),
      // "Orijinal tasarım / kaynak" alanı. Başkasının şemasıysa SADECE link ver.
      kaynak: z.object({
        tur: z.enum(['orijinal', 'uyarlama', 'birebir']),
        ad: z.string().optional(),
        url: z.url().optional(),
        not: z.string().optional(),
      }),
    }),
});

const yapayZeka = defineCollection({
  loader: glob({ base: './src/content/yapay-zeka', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      ...ortak,
      kapak: image().optional(),
      kapakAlt: z.string().optional(),
      araclar: z.array(z.string()).default([]),
    }),
});

const guncellemeler = defineCollection({
  loader: glob({ base: './src/content/guncellemeler', pattern: '**/*.md' }),
  schema: z.object({
    ...ortak,
    kaynakUrl: z.url().optional(),
  }),
});

const kaynaklar = defineCollection({
  loader: file('src/content/kaynaklar.yaml'),
  schema: z.object({
    baslik: z.string(),
    url: z.url(),
    aciklama: z.string(),
    kategori: z.string().default('Genel'),
  }),
});

const yazarlar = defineCollection({
  loader: file('src/content/yazarlar.yaml'),
  schema: z.object({
    isim: z.string(),
    bio: z.string(),
    github: z.string(),
    rol: z.string().optional(),
  }),
});

export const collections = {
  projeler,
  lab,
  yapayZeka,
  guncellemeler,
  kaynaklar,
  yazarlar,
};
