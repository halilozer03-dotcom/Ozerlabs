import manuals from './interface.json'
import { CAD_GUIDE, guideTitle } from '../blog.js'
import { contentLang } from '../../i18n/locales.js'

/* The manual has 16 languages of its own. A visitor whose language has a book gets a link that
   names it; the others get the plain address and the page falls back to English by itself. */
export function guideLink(lang) {
  const own = Object.hasOwn(manuals, lang)
  const code = own ? lang : contentLang(lang)
  return {
    to: `/blog/${CAD_GUIDE}${own ? '?lang=' + lang : ''}`,
    lang: code,
    title: own ? manuals[lang].strings[0] : guideTitle[code],
    excerpt: manuals[code].strings[17],
  }
}
