/* Adresin dili (23.12.2026). Fransızca kök adreste (/cad), İngilizce /en/cad,
   Türkçe /tr/cad: kendi içeriği olan üç dil Google'da ayrı ayrı dizine girer.
   Ön ek yönlendiricinin basename'idir, bileşenler onu bilmez.

   Ön eksiz adres insana eskisi gibi uyarlanır (kendi seçimi > ülke > tarayıcı
   dili, 18 dil). Arama ve paylaşım botlarına uyarlanmaz: onlar herkese giden
   HTML'in dilini (Fransızca) görür, yoksa ABD'den gelen Googlebot Fransızca
   adresi İngilizce sayardı.

   Bu dosya Node'dan da import edilir (prerender). index.html'deki lang-wait
   betiği aynı kuralı elle tekrarlar; biri değişirse öteki de değişir. */
export const URL_LANGS = ['en', 'tr']

export const prefixOf = (code) => (URL_LANGS.includes(code) ? `/${code}` : '')

/** '/en/cad' → 'en'; ön ek yoksa null. */
export const langOfPath = (pathname) => pathname.match(/^\/(en|tr)(?=\/|$)/)?.[1] || null

/** Aynı sayfanın verilen dildeki adresi: ('/en/cad', 'tr') → '/tr/cad'. */
export function pathIn(pathname, code) {
  const bare = pathname.replace(/^\/(en|tr)(?=\/|$)/, '') || '/'
  const prefix = prefixOf(code)
  return bare === '/' ? prefix || '/' : prefix + bare
}

export const isBot = (ua) => /bot|crawl|spider|slurp|google-inspectiontool|facebookexternalhit/i.test(ua || '')
