/* Sitenin dilleri — tek kaynak (kullanıcı kararı 15.11.2026: "ozerlabs'ı da 16
   dile çevir, giren insan kendi dilini seçsin"). Liste BENDIQ Android/iPhone'un
   18 diliyle aynıdır (11.12.2026: az + fa eklendi, fa sağdan sola).

   - fr / en / tr ana paketle gelir (translations.js, bendiqPage.js) ve kendi
     görselleri, kullanım kılavuzu ve blog yazıları vardır.
   - Diğer 15 dil ayrı pakettir (src/i18n/extra/<kod>.js), yalnız o dil
     seçildiğinde indirilir. Uygulama ekran görüntüleri, kılavuz ve blog yazıları
     bu dillerde YOK: İngilizcesi gösterilir ve sayfada bu açıkça yazar
     (contentLang). Şema eşitliğini scripts/prerender.mjs denetler.

   Bu dosya Node'dan da import edilir (prerender) — içine React/JSX konulmaz. */

export const LOCALES = [
  { code: 'fr', label: 'Français', html: 'fr' },
  { code: 'en', label: 'English', html: 'en' },
  { code: 'tr', label: 'Türkçe', html: 'tr' },
  { code: 'de', label: 'Deutsch', html: 'de' },
  { code: 'es', label: 'Español', html: 'es' },
  { code: 'it', label: 'Italiano', html: 'it' },
  { code: 'pt', label: 'Português (Brasil)', html: 'pt-BR' },
  { code: 'pl', label: 'Polski', html: 'pl' },
  { code: 'ro', label: 'Română', html: 'ro' },
  { code: 'cs', label: 'Čeština', html: 'cs' },
  { code: 'ru', label: 'Русский', html: 'ru' },
  { code: 'ar', label: 'العربية', html: 'ar', dir: 'rtl' },
  { code: 'id', label: 'Bahasa Indonesia', html: 'id' },
  { code: 'zh', label: '简体中文', html: 'zh-CN' },
  { code: 'ja', label: '日本語', html: 'ja' },
  { code: 'ko', label: '한국어', html: 'ko' },
  { code: 'az', label: 'Azərbaycan dili', html: 'az' },
  { code: 'fa', label: 'فارسی', html: 'fa', dir: 'rtl' },
]

export const LANG_CODES = LOCALES.map((l) => l.code)

/* Kendi görseli, kılavuzu ve blog metni olan diller. */
export const CORE_LANGS = ['fr', 'en', 'tr']

export const EXTRA_LANGS = LANG_CODES.filter((c) => !CORE_LANGS.includes(c))

/* Görsel / kılavuz / blog için kullanılacak dil: ana dillerden biri değilse İngilizce. */
export const contentLang = (lang) => (CORE_LANGS.includes(lang) ? lang : 'en')

export const localeOf = (code) => LOCALES.find((l) => l.code === code) || LOCALES[0]
