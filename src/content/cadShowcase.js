/* Ozerlabs CAD bölümünün medyası — dilden bağımsız TEK kaynak.
   Metinler translations.js → `cadShowcase`; buradaki `key` ile eşleşir.

   Hepsi çalışan araçtan çekildi (headless Chrome, gerçek GPU) — maket ya
   da çizim değil. Video kare kare kaydedildi; aracın üstteki marka satırı
   hiçbir karede yok. Belgeler aracın gerçek çıktısı (imalat dosyası PDF'i
   ve lazer panel DXF'i).

   Dosyalar /showcase/ altında kalmalı: Worker bayt aralığı (206) isteğini
   yalnız orada karşılıyor — iOS Safari onsuz videoyu oynatmaz. */
const BASE = '/showcase/ozerlabs-cad'

// 720 px genişliğindeki her ekran görüntüsünün kendi yüksekliği.
const tileHeights = {
  railing: 471,
  ferforge: 471,
  aluminium: 471,
  verre: 471,
  portail: 452,
  devanture: 452,
  grillage: 471,
  muret: 471,
  mezzanine: 471,
  escalier: 452,
  pergola: 432,
}

export const CAD_SHOWCASE_TYPES = Object.keys(tileHeights)

// İlk üç kesit aynı imalat dosyasından, lazer paneli ayrı bir DXF'ten.
const docRefs = {
  dossier: 'PDF · 1/5',
  platine: 'PDF · 4/5 · DP-01',
  module: 'PDF · 5/5 · SA-01',
  laser: 'DXF · SP-01',
}

export const CAD_SHOWCASE_MEDIA = {
  video: {
    src: `${BASE}/ozerlabs-cad-demo.mp4`,
    poster: `${BASE}/poster.webp`,
    width: 1280,
    height: 882,
  },
  tiles: CAD_SHOWCASE_TYPES.map((key) => ({
    key,
    src: `${BASE}/tiles/${key}.webp`,
    width: 720,
    height: tileHeights[key],
  })),
  // Kart için 4:3 kesit + yeni sekmede açılan tam sayfa.
  docs: Object.fromEntries(
    Object.entries(docRefs).map(([key, ref]) => [
      key,
      { ref, src: `${BASE}/docs/${key}.webp`, full: `${BASE}/docs/${key}-full.webp`, width: 800, height: 600 },
    ])
  ),
}
