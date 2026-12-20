/**
 * Ozerlabs CAD kılavuzu: metin dosyalarından 16 dilin kitabını üretir.
 *
 *   node scripts/cad-guide/build.mjs                    kitapları yazar (src/content/cadGuide/<dil>.json, interface.json)
 *   node scripts/cad-guide/build.mjs --app <cad-tool>   önce uygulamanın düğme adlarını okur (app-labels.json), sonra yazar
 *   node scripts/cad-guide/build.mjs --check [--app …]  hiçbir şey yazmaz; fark varsa listeler ve 1 ile çıkar
 *
 * Kaynak:
 *   labels.txt       bölüm sırası ve her adımda adı geçen düğmeler, uygulamanın çeviri anahtarıyla
 *   <dil>.txt        bölüm başlıkları ve adım metinleri; {1} {2} … o adımın düğme adının yerine geçer
 *   app-labels.json  canlı uygulamadan okunan adlar (elle düzeltilmez)
 *   app-anchors.json uygulamanın yardım bağlantılarının açtığı bölümler (elle düzeltilmez)
 *
 * Düğme adı hiçbir metinde elle yazılmaz. Uygulama adı değiştirirse --app ile yeniden üretmek yeterlidir.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
const out = fileURLToPath(new URL('../../src/content/cadGuide/', import.meta.url))
export const LANGS = ['tr', 'en', 'fr', 'de', 'es', 'it', 'pt', 'pl', 'nl', 'ro', 'ru', 'ar', 'zh', 'ja', 'ko', 'hi']
const NAMES = {
  tr: 'Türkçe', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano', pt: 'Português', pl: 'Polski',
  nl: 'Nederlands', ro: 'Română', ru: 'Русский', ar: 'العربية', zh: '中文', ja: '日本語', ko: '한국어', hi: 'हिन्दी',
}
const QUOTES = { fr: ['«\u00a0', '\u00a0»'], de: ['„', '“'], pl: ['„', '”'], ro: ['„', '”'], ru: ['«', '»'], ar: ['«', '»'], ja: ['「', '」'], zh: ['“', '”'] }

const args = process.argv.slice(2)
const check = args.includes('--check')
const app = args.includes('--app') ? resolve(args[args.indexOf('--app') + 1]) : null
const text = name => readFile(join(here, name), 'utf8').then(s => s.replace(/\r/g, ''))

// Ekranda değişken taşıyan ad: "PDF indir ({n} sayfa)" → "PDF indir"; "Et kalınlığı — {part}" → "Et kalınlığı — …".
export const clean = s => s.replace(/\s*[(（][^()（）]*\{\w+\}[^()（）]*[)）]/g, '').replace(/\{\w+\}/g, '…').replace(/\s+/g, ' ').trim()

export async function outline() {
  const chapters = []
  for (const line of (await text('labels.txt')).split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue
    const head = line.match(/^([a-z]+)\|(\d)\|([a-z-]*)$/)
    if (head) chapters.push({ id: head[1], group: +head[2], image: head[3] || null, steps: [] })
    else chapters.at(-1).steps.push(line.split(',').map(k => k.trim()))
  }
  return chapters
}

// Uygulamanın sözlüğü: çevrilmemiş anahtar ekranda İngilizce görünür (i18n.js makeT) — kılavuz da öyle yazar.
async function appLabels(chapters) {
  const url = p => pathToFileURL(join(app, 'src', p)).href
  const { STRINGS } = await import(url('i18n.js'))
  const { loadLanguage } = await import(url('i18nLoad.js'))
  const keys = [...new Set(chapters.flatMap(c => c.steps.flat()))].filter(k => !/^[=@]/.test(k)).sort()
  const labels = {}
  for (const lang of LANGS) {
    await loadLanguage(lang)
    labels[lang] = {}
    for (const key of keys) {
      const own = STRINGS[lang][key]
      const shown = own ?? (['tr', 'fr'].includes(lang) ? null : STRINGS.en[key])
      if (!shown) throw new Error(`Uygulamada yok: ${key} (${lang})`)
      labels[lang][key] = own == null ? { en: clean(shown) } : clean(shown)
    }
  }
  return labels
}

// Uygulamadaki "Yardım" bağlantıları: her ürün için guideLink(dil, ürün) ve kodda adı yazılı bölümler ("draw", "resize" …).
async function appAnchors() {
  const url = p => pathToFileURL(join(app, 'src', p)).href
  const { guideLink } = await import(url('components/navigation.js'))
  const { PRODUCT_TYPES } = await import(url('config/products.js'))
  const named = new Set()
  for (const file of await readdir(join(app, 'src'), { recursive: true })) {
    if (!/\.jsx?$/.test(file) || file.includes('.test.')) continue
    for (const m of (await readFile(join(app, 'src', file), 'utf8')).matchAll(/guideLink\([^()"]*"([a-z_]+)"\)/g)) named.add(m[1])
  }
  return Object.fromEntries([...Object.values(PRODUCT_TYPES), ...named].sort().map(key => [key, new URL(guideLink('en', key)).hash.slice(1)]))
}

export async function source(lang) {
  const book = { groups: null, ui: null, chapters: new Map() }
  let steps
  for (const line of (await text(lang + '.txt')).split('\n')) {
    if (!line.trim()) continue
    if (line.startsWith('g: ')) book.groups = line.slice(3).split(' | ')
    else if (line.startsWith('i: ')) book.ui = line.slice(3).split(' | ')
    else if (line.startsWith('#')) {
      const [, id, title] = line.match(/^#([a-z]+) (.+)$/)
      steps = []
      book.chapters.set(id, { title: title.trim(), steps })
    } else steps.push(line.trim())
  }
  return book
}

// Arapça paragrafta ölçü, işlem ve komut soldan sağa kalsın: "10 × 280 = 2800" ters dönmesin.
const isolate = s => s.replace(/(?:[@±−]?\d[\d.,]*|[A-Z]{2,}[\w-]*|\.[a-z]+(?:\.[a-z]+)+|#[0-9a-f]{6}|Ctrl)(?:(?:\s*[×+=:–<@,/-]\s*|\s(?=[RL]\b|\d))(?:[@±−]?[\d.,]+°?|[A-Z][\w]*))*[°%]?/g,
  m => (/^\d+$/.test(m) ? m : '\u2066' + m + '\u2069'))

export async function build(lang, chapters, labels) {
  const src = await source(lang)
  const [open, close] = QUOTES[lang] || ['“', '”']
  const say = key => key[0] === '=' ? key.slice(1) : key[0] === '@' ? src.chapters.get(key.slice(1)).title : labels[lang][key].en ?? labels[lang][key]
  if (src.chapters.size !== chapters.length) throw new Error(`${lang}: ${src.chapters.size} bölüm, beklenen ${chapters.length}`)
  return chapters.map(({ id, group, image, steps }) => {
    const own = src.chapters.get(id)
    if (!own || own.steps.length !== steps.length) throw new Error(`${lang} ${id}: ${own?.steps.length} adım, beklenen ${steps.length}`)
    return {
      id, group: src.groups[group], title: own.title, ...(image ? { image } : {}),
      ...(steps.flat().some(k => labels[lang][k]?.en) ? { english: true } : {}),
      steps: own.steps.map((body, i) => {
        const names = steps[i].map(say)
        const full = (lang === 'ar' ? isolate(body) : body).replace(/\{(\d+)\}/g, (m, n) => {
          if (!names[n - 1]) throw new Error(`${lang} ${id}-${i + 1}: ${m} karşılığı yok`)
          const name = names[n - 1].replace(/\s*[:：]$/, '')
          return open + (lang === 'ar' ? '\u2068' + name + '\u2069' : name) + close
        })
        return [names, full]
      }),
    }
  })
}

const json = x => JSON.stringify(x, null, 1) + '\n'
const same = async (path, next) => (await readFile(path, 'utf8').catch(() => '')).replace(/\r/g, '') === next

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const chapters = await outline()
  const stored = JSON.parse(await text('app-labels.json').catch(() => '{}'))
  const labels = app ? await appLabels(chapters) : stored
  const anchors = app ? await appAnchors() : JSON.parse(await text('app-anchors.json'))
  for (const [key, id] of Object.entries(anchors)) {
    if (!chapters.some(c => c.id === id)) throw new Error(`Uygulama "${key}" için #${id} bölümünü açıyor, kılavuzda yok`)
  }
  const files = [[join(here, 'app-labels.json'), json(labels)], [join(here, 'app-anchors.json'), json(anchors)]]
  const ui = {}
  let diff = 0
  if (app && check) for (const lang of LANGS) for (const [key, now] of Object.entries(labels[lang])) {
    if (JSON.stringify(stored[lang]?.[key]) !== JSON.stringify(now)) {
      diff++
      console.error(`${lang} ${key}: kılavuz ${JSON.stringify(stored[lang]?.[key])} ≠ uygulama ${JSON.stringify(now)}`)
    }
  }
  for (const lang of LANGS) {
    files.push([join(out, lang + '.json'), json(await build(lang, chapters, labels))])
    ui[lang] = { name: NAMES[lang], strings: (await source(lang)).ui }
  }
  files.push([join(out, 'interface.json'), json(ui)])
  for (const [path, next] of files) {
    if (await same(path, next)) continue
    if (check) { diff++; console.error('güncel değil: ' + path) } else await writeFile(path, next)
  }
  const names = chapters.flatMap(c => c.steps.flat()).length
  console.log(`${LANGS.length} dil × ${chapters.length} bölüm × ${chapters.flatMap(c => c.steps).length} adım, dil başına ${names} düğme adı` + (check ? `, fark ${diff}` : ''))
  if (diff) process.exit(1)
}
