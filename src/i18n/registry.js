import { translations } from './translations.js'
import { bendiqPage } from '../content/bendiqPage.js'
import { BLOG_LABELS } from '../content/blogLabels.js'
import { LANG_CODES } from './locales.js'

/* Ek diller (de, es, it …) ana pakette değil: her biri kendi dosyasında ve
   Vite onu ayrı bir parça olarak üretir. Seçildiğinde bir kez indirilir ve
   sitenin üç metin sözlüğüne (ana sayfa, BENDIQ sayfası, blog etiketleri)
   eklenir; bileşenler sözlüğü her çizimde okuduğu için başka iş gerekmez. */
const loaders = import.meta.glob('./extra/*.js')

export const isLoaded = (code) => Boolean(translations[code] && bendiqPage[code] && BLOG_LABELS[code])

export async function loadLocale(code) {
  if (!LANG_CODES.includes(code)) return false
  if (isLoaded(code)) return true
  const load = loaders[`./extra/${code}.js`]
  if (!load) return false
  const mod = await load()
  translations[code] = mod.site
  bendiqPage[code] = mod.bendiq
  BLOG_LABELS[code] = mod.blog
  return true
}
