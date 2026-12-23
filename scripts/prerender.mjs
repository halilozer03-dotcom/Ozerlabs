/**
 * Rota başına statik HTML üretimi (derleme sonrası).
 *
 * Site tek bir dist/index.html ile sunuluyordu (Cloudflare SPA fallback), bu
 * yüzden her adres aynı <head>'i ve aynı kanonik etiketi alıyordu: Google
 * blog sayfalarını ana sayfanın kopyası sayıp dizine almıyordu.
 *
 * Bu betik taze dist/index.html'i kabuk olarak alır, <head> içindeki
 * adres/başlık/açıklama sinyallerini rotaya göre değiştirir ve her rota için
 * gerçek bir dosya yazar. Gövdeyi (<div id="root">) src/entry-server.jsx ile
 * adresin dilinde (fr kökte, en /en, tr /tr) çizip yerleştirir (23.12.2026): JS çalıştırmayan tarayıcılar
 * (Bing, paylaşım ve yapay zekâ botları) boş sayfa görüyordu. Tarayıcıda React
 * bu gövdenin yerine ziyaretçinin dilindeki kendi çizimini koyar.
 *
 * Rota listesi ve sitemap src/content/blog.js'ten türetilir; yeni yazı
 * eklendiğinde başka hiçbir dosyaya dokunmak gerekmez.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { build as viteBuild } from 'vite'

const HERE = dirname(fileURLToPath(import.meta.url))
const DIST = join(HERE, '..', 'dist')
const ORIGIN = 'https://ozerlabs.com'
const LANG = 'fr' // sunucudan giden HTML sitenin varsayılan dilindedir (index.html lang="fr")

const { posts } = await import(new URL('../src/content/blog.js', import.meta.url).href)
const { translations } = await import(new URL('../src/i18n/translations.js', import.meta.url).href)
const { LEGACY_SLUGS } = await import(new URL('../src/content/redirects.js', import.meta.url).href)
const { BRAND, blogListTitle, blogPostTitle } = await import(
  new URL('../src/content/brand.js', import.meta.url).href
)

const OG_LOCALE = { fr: 'fr_FR', en: 'en_US', tr: 'tr_TR' }

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

/**
 * Kalıbı TAM OLARAK bir kez değiştirir. Sıfır eşleşme şablonun değiştiğini,
 * birden fazla eşleşme belirsizliği gösterir; ikisinde de derleme kırılır.
 */
function swapOnce(html, pattern, replacement, label) {
  const all = html.match(new RegExp(pattern.source, pattern.flags + 'g'))
  if (!all || all.length !== 1) {
    throw new Error(
      `prerender: index.html içinde "${label}" için beklenen tek eşleşme yok (bulunan: ${all ? all.length : 0}) — şablon değişmiş olabilir`,
    )
  }
  return html.replace(pattern, () => replacement)
}

function pageHtml(shell, { url, title, description, image, ld, body, lang = LANG, alternates }) {
  const t = esc(title)
  const d = esc(description)
  let out = shell
  out = swapOnce(out, /<title>[^<]*<\/title>/, `<title>${t}</title>`, 'title')
  out = swapOnce(out, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical')
  out = swapOnce(out, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`, 'description')
  out = swapOnce(out, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url')
  out = swapOnce(out, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`, 'og:title')
  out = swapOnce(out, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`, 'og:description')
  out = swapOnce(out, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`, 'twitter:title')
  out = swapOnce(out, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`, 'twitter:description')
  if (lang !== LANG) {
    out = swapOnce(out, /<html lang="fr">/, `<html lang="${lang}">`, 'html lang')
    out = swapOnce(out, /<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`, 'og:locale')
    out = swapOnce(out, new RegExp(`<meta property="og:locale:alternate" content="${OG_LOCALE[lang]}" />`), `<meta property="og:locale:alternate" content="${OG_LOCALE.fr}" />`, 'og:locale:alternate')
  }
  if (alternates) {
    const links = alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`).join('\n    ')
    out = swapOnce(out, /(?=<meta property="og:type")/, `${links}\n    `, 'og:type')
  }
  if (image) {
    out = swapOnce(out, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`, 'og:image')
    out = swapOnce(out, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${image}" />`, 'twitter:image')
  }
  if (ld) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')
    out = swapOnce(out, /<\/head>/, `  <script type="application/ld+json">${json}</script>\n  </head>`, '</head>')
  }
  return withBody(out, body)
}

function withBody(html, body) {
  if (!body || !/<h1[\s>]/.test(body)) throw new Error('prerender: çizilen gövde boş ya da h1 yok')
  return swapOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, '#root')
}

const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
})
const faqLd = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})


/**
 * Kardeş .html dosyası yazılır (dist/blog.html, dist/blog/<slug>.html).
 * Cloudflare'in varsayılan html_handling modu bu dosyaları slash'sız adreste
 * 200 ile sunar; /blog/ ve /blog.html biçimleri 307 ile kanonik biçime döner.
 * Bu yüzden wrangler.toml'a dokunmak gerekmiyor.
 */
async function writePage(relPath, html) {
  const file = join(DIST, `${relPath}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html, 'utf8')
}

const shell = await readFile(join(DIST, 'index.html'), 'utf8')
const { pathIn } = await import(new URL('../src/i18n/urlLang.js', import.meta.url).href)

/* Gövde çizicisi: aynı bileşenler Node için derlenir, iş bitince silinir. */
const SSR_DIR = join(HERE, '..', 'node_modules', '.ozerlabs-ssr')
await viteBuild({
  root: join(HERE, '..'),
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: SSR_DIR, emptyOutDir: true, copyPublicDir: false },
})
const { render } = await import(new URL(`file:///${join(SSR_DIR, 'entry-server.js').replace(/\\/g, '/').replace(/^\//, '')}`).href)

const REPO = join(HERE, '..')

/* Diller (src/i18n/locales.js). LANGS = sitenin 18 dili: metin şeması hepsinde
   aynı olmalı. CORE = kendi görselleri, kılavuzu ve blog yazıları olan fr/en/tr;
   ek diller bunlarda İngilizceye düşer, o yüzden dosya denetimleri yalnız CORE'da.
   Ek dil paketleri tarayıcıda ayrı parça olarak yüklenir; burada hepsi okunup
   aynı sözlüklere eklenir ki şema denetimleri onları da görsün. */
const { LANG_CODES, CORE_LANGS, EXTRA_LANGS } = await import(
  new URL('../src/i18n/locales.js', import.meta.url).href
)
const { bendiqPage, BENDIQ_PATH, BENDIQ_SHOTS } = await import(
  new URL('../src/content/bendiqPage.js', import.meta.url).href
)
const { cadPage, CAD_PATH, CAD_SHOTS } = await import(new URL('../src/content/cadPage.js', import.meta.url).href)
const { BLOG_LABELS } = await import(new URL('../src/content/blogLabels.js', import.meta.url).href)
const LANGS = LANG_CODES
const ekKaynaklar = []
for (const l of EXTRA_LANGS) {
  const yol = join(REPO, 'src', 'i18n', 'extra', `${l}.js`)
  let mod
  try {
    mod = await import(new URL(`../src/i18n/extra/${l}.js`, import.meta.url).href)
  } catch (e) {
    throw new Error(`prerender: ek dil paketi src/i18n/extra/${l}.js yüklenemedi — ${e.message}`)
  }
  for (const alan of ['site', 'bendiq', 'blog']) {
    if (!mod[alan]) throw new Error(`prerender: src/i18n/extra/${l}.js "${alan}" dışa aktarmıyor`)
  }
  translations[l] = mod.site
  bendiqPage[l] = mod.bendiq
  BLOG_LABELS[l] = mod.blog
  ekKaynaklar.push(await readFile(yol, 'utf8'))
}

/* ---------------------------------------------------------------------
   DERLEME DENETİMLERİ

   Bu projede test, lint ve typecheck YOK. Tek kapı `npm run build`.
   Aşağıdaki denetimler, derlemeyi KIRMADAN yanlış çalışabilecek hataları
   kapatır — sessiz yanlış çıktı üretilmez:
     1. index.html'in marka adı brand.js ile ayrışması
     2. 18 dilden birinin marka yazımını kaçırması
     3. eski "Ozer Labs" yazımının kaynakta kalması
     4. ana sayfanın fr <head> metninin translations.fr.meta ile ayrışması
     5. 18 dilin anahtar/tip şemasının ayrışması (ör. bir dilde meta'nın
        eksik olması -> o dilde sekme başlığı sessizce güncellenmez)
     6. bir blog yazısının fr/en/tr'den birinde eksik olması
     7. sitede gösterilen sosyal profillerle JSON-LD sameAs'in ayrışması
   --------------------------------------------------------------------- */

/* 1) index.html kabuğu marka adıyla uyumlu mu? */
for (const [needle, label] of [
  [`<title>${BRAND} `, '<title>'],
  [`"name": "${BRAND}"`, 'JSON-LD name'],
  [`<meta property="og:site_name" content="${BRAND}" />`, 'og:site_name'],
]) {
  if (!shell.includes(needle)) {
    throw new Error(
      `prerender: index.html marka adı "${BRAND}" ile uyuşmuyor (${label}) — src/content/brand.js ile birlikte güncelleyin`,
    )
  }
}

/* 2) Üç dilde marka yazımı */
for (const l of LANGS) {
  const T = translations[l]
  if (T.eyebrow.brand.value !== BRAND) {
    throw new Error(
      `prerender: translations.${l}.eyebrow.brand.value = "${T.eyebrow.brand.value}" — beklenen "${BRAND}"`,
    )
  }
  if (!T.footer.copyright.includes(BRAND.toUpperCase())) {
    throw new Error(
      `prerender: translations.${l}.footer.copyright "${BRAND.toUpperCase()}" içermiyor: ${T.footer.copyright}`,
    )
  }
}

/* 3) Eski yazım taraması (metin kaynakları) */
const metinKaynaklari = await Promise.all([
  readFile(join(REPO, 'src', 'i18n', 'translations.js'), 'utf8'),
  readFile(join(REPO, 'src', 'content', 'blog.js'), 'utf8'),
])
const eskiYazim = [...metinKaynaklari, ...ekKaynaklar].join('\n').match(/Ozer\s+Labs/gi)
if (eskiYazim) {
  throw new Error(
    `prerender: eski marka yazımı kalmış (${eskiYazim.length} yer) — translations.js / blog.js içinde "${BRAND}" kullanın`,
  )
}

/* 4) Ana sayfanın fr <head> metni ile translations.fr.meta eşitliği.
     Ana sayfa başlığı iki yerde yaşıyor: index.html (sunucudan giden kabuk,
     prerender'ın temeli) ve translations.fr.meta (dil değişince çalışma
     anında yazılan değer). Ayrışırlarsa aynı sayfa iki farklı fr başlık
     gösterir ve bunu ne build ne konsol söyler. */
function readOnce(pattern, label) {
  const found = shell.match(pattern)
  if (!found) {
    throw new Error(`prerender: index.html içinde "${label}" okunamadı — şablon değişmiş olabilir`)
  }
  return found[1]
}

const homeMeta = translations[LANG].meta
const shellTitle = readOnce(/<title>([^<]*)<\/title>/, 'title')
const shellDesc = readOnce(/<meta name="description" content="([^"]*)" \/>/, 'description')

if (esc(homeMeta.title) !== shellTitle || esc(homeMeta.description) !== shellDesc) {
  throw new Error(
    `prerender: ana sayfanın ${LANG} <head> metni translations.${LANG}.meta ile ayrışmış.\n` +
      `  index.html   title: ${shellTitle}\n` +
      `  translations title: ${esc(homeMeta.title)}\n` +
      `  index.html   desc : ${shellDesc}\n` +
      `  translations desc : ${esc(homeMeta.description)}`,
  )
}

/* 5) Üç dilin şema eşitliği (anahtar adı + tip).
     Diziler yaprak kabul edilir (tip + uzunluk): içerikleri dile göre
     meşru olarak farklıdır, sayıları değil. */
function sekil(o, p = '') {
  if (Array.isArray(o)) return [`${p}:array(${o.length})`]
  if (o === null || typeof o !== 'object') return [`${p}:${typeof o}`]
  return Object.keys(o)
    .sort()
    .flatMap((k) => sekil(o[k], `${p}.${k}`))
}

const refSekil = sekil(translations[LANG])
const refSet = new Set(refSekil)
for (const l of LANGS.filter((x) => x !== LANG)) {
  const curSekil = sekil(translations[l])
  if (curSekil.join('|') !== refSekil.join('|')) {
    const curSet = new Set(curSekil)
    throw new Error(
      `prerender: translations.${l} şekli ${LANG} ile ayrışıyor.\n` +
        `  eksik/farklı: ${refSekil.filter((x) => !curSet.has(x)).join(', ') || '-'}\n` +
        `  fazla/farklı: ${curSekil.filter((x) => !refSet.has(x)).join(', ') || '-'}`,
    )
  }
}

/* 6) Her blog yazısı üç dilde tam mı? Eksik bir dil derlemeyi KIRMIYORDU:
     prerender yalnızca fr'yi okur, o dilde okuyan ziyaretçi ise yarım bir
     sayfa görürdü. */
for (const p of posts) {
  for (const l of CORE_LANGS) {
    for (const alan of ['title', 'excerpt', 'content']) {
      const v = p[l]?.[alan]
      if (typeof v !== 'string' || !v.trim()) {
        throw new Error(`prerender: blog.js — "${p.slug}" yazısında ${l}.${alan} eksik`)
      }
    }
  }
}

/* 7) Sosyal profiller: sitede gösterilen liste ile JSON-LD sameAs aynı mı?
     Aynı adresler iki yerde yaşıyor — Footer'ın beslendiği links.js ve
     index.html'deki yapısal veri. Biri güncellenip diğeri unutulursa ne
     derleme ne konsol uyarır: Google'a sayfada olmayan bir profil bildirilmiş
     ya da sayfadaki profil Google'dan gizlenmiş olur. Karşılaştırma varlık
     bazında yapılır; BENDIQ'in ürün hesabını stüdyonun sameAs'ine kaydırmak
     da kimlik hatasıdır ve burada yakalanır. */
const { SOCIAL_PROFILES, CONTACT_EMAIL, PLAY_BENDIQ } = await import(
  new URL('../src/content/links.js', import.meta.url).href
)

const ldBlok = shell.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
if (!ldBlok) throw new Error('prerender: index.html içinde JSON-LD bloğu bulunamadı')
let ld
try {
  ld = JSON.parse(ldBlok[1])
} catch (e) {
  throw new Error(`prerender: JSON-LD geçerli JSON değil — ${e.message}`)
}
const dugumler = ld['@graph'] || [ld]
const dugumBul = (tip) => {
  const d = dugumler.filter((n) => n['@type'] === tip)
  if (d.length !== 1) throw new Error(`prerender: JSON-LD içinde tek bir ${tip} düğümü beklenir (bulunan: ${d.length})`)
  return d[0]
}
const studio = dugumBul('ProfessionalService')
const bendiq = dugumBul('SoftwareApplication')

const kume = (arr) => [...new Set(arr)].sort().join(' | ')
for (const [entity, dugum] of [
  ['studio', studio],
  ['bendiq', bendiq],
]) {
  const beklenen = kume(SOCIAL_PROFILES.filter((pr) => pr.entity === entity).map((pr) => pr.href))
  const bulunan = kume(dugum.sameAs || [])
  if (beklenen !== bulunan) {
    throw new Error(
      `prerender: "${entity}" profilleri links.js ile index.html JSON-LD arasında ayrışmış.
` +
        `  links.js : ${beklenen || '-'}
` +
        `  JSON-LD  : ${bulunan || '-'}`,
    )
  }
}

if (bendiq.url !== PLAY_BENDIQ) {
  throw new Error(`prerender: JSON-LD BENDIQ url'i links.js ile ayrışmış: ${bendiq.url} != ${PLAY_BENDIQ}`)
}
if (studio.email !== CONTACT_EMAIL) {
  throw new Error(`prerender: JSON-LD e-postası links.js ile ayrışmış: ${studio.email} != ${CONTACT_EMAIL}`)
}

/* Footer'da gösterilen her profilin ikonu Icon.jsx'te tanımlı olmalı —
   tanımsız ad sessizce boş bir bağlantı çizer. */
const ikonKaynak = await readFile(join(REPO, 'src', 'components', 'Icon.jsx'), 'utf8')
for (const pr of SOCIAL_PROFILES.filter((x) => x.footer)) {
  if (!new RegExp('^  ' + pr.icon + ':', 'm').test(ikonKaynak)) {
    throw new Error(`prerender: Icon.jsx içinde "${pr.icon}" ikonu yok — ${pr.label} bağlantısı boş çizilir`)
  }
}

/* 8) BENDIQ sayfası üç dilde aynı şekilde mi? Metni translations.js'te değil
     kendi dosyasında (src/content/bendiqPage.js) durduğu için 5. denetim onu
     görmez; aynı karşılaştırma burada yapılır. Görsel sayısı da kare listesiyle
     eşleşmeli: eksik alt metin sessizce boş kalırdı. */
const bqRef = sekil(bendiqPage[LANG])
for (const l of LANGS) {
  if (!bendiqPage[l]) throw new Error(`prerender: bendiqPage.${l} yok`)
  const cur = sekil(bendiqPage[l])
  if (cur.join('|') !== bqRef.join('|')) {
    const curSet = new Set(cur)
    throw new Error(
      `prerender: bendiqPage.${l} şekli ${LANG} ile ayrışıyor — eksik/farklı: ${bqRef.filter((x) => !curSet.has(x)).join(', ')}`,
    )
  }
  // Ek dilde kılavuz İngilizce gösterilir: bunu söyleyen not boş olamaz.
  if (!CORE_LANGS.includes(l) && !bendiqPage[l].guideLangNote.trim()) {
    throw new Error(`prerender: bendiqPage.${l}.guideLangNote boş — ek dilde kılavuzun İngilizce olduğu yazılmalı`)
  }
  // Ana sayfa BENDIQ kartındaki Windows karesi her dilde var olan bir dosyayı göstermeli.
  const kare = translations[l].projects[0].platformShot
  try {
    await readFile(join(REPO, 'public', kare))
  } catch {
    throw new Error(`prerender: translations.${l} BENDIQ kartı karesi yok: public${kare}`)
  }
  if (!CORE_LANGS.includes(l)) continue
  // win = Windows yeni arayüz karesi (platform kartı + ana sayfa BENDIQ kartı).
  for (const key of [...BENDIQ_SHOTS, 'win']) {
    try {
      await readFile(join(REPO, 'public', 'bendiq', l, `${key}.webp`))
    } catch {
      throw new Error(`prerender: public/bendiq/${l}/${key}.webp yok`)
    }
  }
}

/* 9. denetim — kullanım kılavuzu (src/content/bendiqGuide.js). Üç dilin şekli
   aynı; her karenin dosyası dilde var; işaretli karede madde sayısı işaret
   sayısına eşit (numara ile madde kayarsa kılavuz yanlış tuşu anlatır). */
const { bendiqGuide, GUIDE_DIAGRAMS } = await import(new URL('../src/content/bendiqGuide.js', import.meta.url).href)
const { GUIDE_MARKERS } = await import(new URL('../src/content/bendiqGuideMarkers.js', import.meta.url).href)
const gRef = sekil(bendiqGuide[LANG])
for (const l of CORE_LANGS) {
  const gl = bendiqGuide[l]
  if (!gl) throw new Error(`prerender: bendiqGuide.${l} yok`)
  if (sekil(gl).join('|') !== gRef.join('|')) throw new Error(`prerender: bendiqGuide.${l} şekli ${LANG} ile ayrışıyor`)
  const kareler = [
    ...gl.chapters.flatMap((c) => c.screens),
    ...gl.calib.steps.filter((s) => s.shot),
    { shot: gl.calib.preview, items: null },
  ]
  for (const k of kareler) {
    try {
      await readFile(join(REPO, 'public', 'bendiq', 'kilavuz', l, `${k.shot}.webp`))
    } catch {
      throw new Error(`prerender: public/bendiq/kilavuz/${l}/${k.shot}.webp yok`)
    }
    const m = GUIDE_MARKERS[l]?.[k.shot]
    if (!m) throw new Error(`prerender: bendiqGuideMarkers ${l}.${k.shot} yok`)
    if (k.items && m.length && m.length !== k.items.length) {
      throw new Error(`prerender: kılavuz ${l}.${k.shot}: ${m.length} işaret, ${k.items.length} madde`)
    }
  }
  for (const s of gl.calib.steps) {
    if (!s.shot && !GUIDE_DIAGRAMS.includes(s.diagram)) throw new Error(`prerender: kılavuz ${l} adımında kare/çizim yok: ${s.title}`)
  }
}

/* 10. denetim — "Makineyi ölç" turu (src/content/bendiqMeasure.js). Üç dilin
   şekli aynı; her adımın karesi dilde var; kare listesi MEASURE_SHOTS ile
   birebir (uygulamanın 19 adımı + açılış + doğrulama). */
const { bendiqMeasure, MEASURE_SHOTS } = await import(new URL('../src/content/bendiqMeasure.js', import.meta.url).href)
const mRef = sekil(bendiqMeasure[LANG])
for (const l of CORE_LANGS) {
  const ml = bendiqMeasure[l]
  if (!ml) throw new Error(`prerender: bendiqMeasure.${l} yok`)
  if (sekil(ml).join('|') !== mRef.join('|')) throw new Error(`prerender: bendiqMeasure.${l} şekli ${LANG} ile ayrışıyor`)
  if (ml.steps.map((s) => s.shot).join('|') !== MEASURE_SHOTS.join('|')) throw new Error(`prerender: bendiqMeasure.${l} kare sırası MEASURE_SHOTS ile ayrışıyor`)
  for (const s of ml.steps) if (!ml.tags[s.tag]) throw new Error(`prerender: bendiqMeasure.${l} etiket yok: ${s.tag}`)
  if (!bendiqGuide[l].chapters.some((c) => c.measure)) throw new Error(`prerender: bendiqGuide.${l} "Makineyi ölç" bölümü yok`)
  for (const k of [...MEASURE_SHOTS, ml.preview]) {
    try {
      await readFile(join(REPO, 'public', 'bendiq', 'kilavuz', l, `${k}.webp`))
    } catch {
      throw new Error(`prerender: public/bendiq/kilavuz/${l}/${k}.webp yok`)
    }
  }
}

/* 11. denetim — blog arayüz metinleri 18 dilde aynı anahtarlarla; ek dilde
   yazının İngilizce olduğunu söyleyen not boş olamaz. */
const blRef = sekil(BLOG_LABELS[LANG])
for (const l of LANGS) {
  if (!BLOG_LABELS[l]) throw new Error(`prerender: BLOG_LABELS.${l} yok`)
  if (sekil(BLOG_LABELS[l]).join('|') !== blRef.join('|')) throw new Error(`prerender: BLOG_LABELS.${l} şekli ${LANG} ile ayrışıyor`)
  if (!CORE_LANGS.includes(l) && !BLOG_LABELS[l].langNote.trim()) throw new Error(`prerender: BLOG_LABELS.${l}.langNote boş`)
}

/* 12. denetim — Ozerlabs CAD sayfası (src/content/cadPage.js): fr/en/tr aynı
   şekilde; her ana dilde ekran kareleri var; ek dilde sayfa İngilizce
   gösterildiği için bunu söyleyen not (cadShowcase.pageNote) boş olamaz. */
const cadRef = sekil(cadPage[LANG])
for (const l of CORE_LANGS) {
  if (!cadPage[l]) throw new Error(`prerender: cadPage.${l} yok`)
  if (sekil(cadPage[l]).join('|') !== cadRef.join('|')) throw new Error(`prerender: cadPage.${l} şekli ${LANG} ile ayrışıyor`)
  for (const k of [...CAD_SHOTS, 'mobile']) {
    try {
      await readFile(join(REPO, 'public', 'cad', l, `${k}.webp`))
    } catch {
      throw new Error(`prerender: public/cad/${l}/${k}.webp yok`)
    }
  }
}
for (const l of EXTRA_LANGS) {
  if (!translations[l].cadShowcase.pageNote.trim()) throw new Error(`prerender: translations.${l}.cadShowcase.pageNote boş — ek dilde /cad sayfasının İngilizce olduğu yazılmalı`)
}

/* Dizine girmesi istenen sayfalar, verilen dilde — sitemap de bu listeden üretilir.
   path ön eksizdir ('/cad'); adres pathIn ile dile göre kurulur. */
const abs = (path, l) => ORIGIN + pathIn(path, l)
// Paylaşım görselinde yazı var: her ana dilin kendi görseli (fr'ninki ek almaz).
const og = (product, l) => `${ORIGIN}/og-${product}${l === LANG ? '' : `-${l}`}.jpg`

function pagesIn(l) {
  const T = translations[l]
  const blog = T.sections.blog
  const home = [BRAND, abs('/', l)]
  return [
    { path: '/', title: T.meta.title, description: T.meta.description, priority: '1.0', changefreq: 'monthly' },
    {
      path: BENDIQ_PATH,
      ...bendiqPage[l].meta,
      image: og('bendiq', l),
      ld: [faqLd(bendiqPage[l].faq.items), crumbs(home, ['BENDIQ', abs(BENDIQ_PATH, l)])],
      priority: '0.9',
      changefreq: 'monthly',
    },
    {
      path: CAD_PATH,
      ...cadPage[l].meta,
      image: og('cad', l),
      ld: [faqLd(cadPage[l].faq.items), crumbs(home, ['Ozerlabs CAD', abs(CAD_PATH, l)])],
      priority: '0.9',
      changefreq: 'monthly',
    },
    { path: '/blog', title: blogListTitle(blog.title), description: blog.sub, priority: '0.8', changefreq: 'weekly' },
    ...posts.map((p) => {
      const path = `/blog/${p.slug}`
      return {
        path,
        title: blogPostTitle(p[l]),
        description: p[l].excerpt,
        lastmod: p.date,
        image: p.product && og(p.product, l),
        ld: [
          {
            '@type': 'BlogPosting',
            headline: p[l].title,
            description: p[l].excerpt,
            datePublished: p.date,
            inLanguage: l,
            mainEntityOfPage: abs(path, l),
            image: p.product ? og(p.product, l) : `${ORIGIN}/og-image.jpg`,
            author: { '@id': `${ORIGIN}/#studio` },
            publisher: { '@id': `${ORIGIN}/#studio` },
          },
          crumbs(home, [blog.title, abs('/blog', l)], [p[l].title, abs(path, l)]),
        ],
        priority: '0.6',
        changefreq: 'monthly',
      }
    }),
  ]
}

/* Karşılıklı dil bağlantıları: her sayfada üçü de, ön eksiz adres x-default. */
const alternatesOf = (path) => [
  ...CORE_LANGS.map((l) => ({ lang: l, url: abs(path, l) })),
  { lang: 'x-default', url: abs(path, LANG) },
]

for (const p of posts.filter((x) => x.product)) {
  for (const l of CORE_LANGS) await readFile(join(DIST, og(p.product, l).slice(ORIGIN.length + 1)))
}

const entries = []
let aliasCount = 0
for (const lang of CORE_LANGS) {
  const file = (path) => (path === '/' ? pathIn('/', lang).slice(1) || 'index' : pathIn(path, lang).slice(1))
  for (const p of pagesIn(lang)) {
    const url = abs(p.path, lang)
    const alternates = alternatesOf(p.path)
    await writePage(file(p.path), pageHtml(shell, { ...p, url, lang, alternates, body: await render(p.path, lang) }))
    entries.push({ ...p, loc: url, alternates })
  }

  /* Bilinmeyen adres: gerçek 404 (wrangler.toml not_found_handling; Cloudflare
     klasörün en yakın 404.html'ini verir). Kanonik adresi yok, dizine girmez. */
  const nf = translations[lang].notFound
  const notFound = pageHtml(shell, {
    url: abs('/404', lang),
    lang,
    title: `${nf.title} — ${BRAND}`,
    description: nf.text,
    body: await render('/404', lang),
  })
  await writePage(file('/404'), swapOnce(notFound, /<link rel="canonical" href="[^"]*" \/>/, '<meta name="robots" content="noindex" />', 'canonical'))
}

/* Adresi değişmiş yazılar: _redirects 301 verir; sayfa yedek olarak kanonik
   YENİ adresle üretilir. Sitemap'e girmez. */
for (const [oldSlug, newSlug] of Object.entries(LEGACY_SLUGS)) {
  const target = posts.find((p) => p.slug === newSlug)
  if (!target) throw new Error(`prerender: LEGACY_SLUGS hedefi bulunamadı: ${newSlug}`)
  await writePage(`blog/${oldSlug}`, pageHtml(shell, {
    url: `${ORIGIN}/blog/${newSlug}`,
    title: blogPostTitle(target[LANG]),
    description: target[LANG].excerpt,
    body: await render(`/blog/${newSlug}`, LANG),
  }))
  aliasCount += 1
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map((e) =>
    [
      '  <url>',
      `    <loc>${e.loc}</loc>`,
      ...e.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.url}" />`),
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      `    <changefreq>${e.changefreq}</changefreq>`,
      `    <priority>${e.priority}</priority>`,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n'),
  )
  .join('\n')}
</urlset>
`

await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8')

/* Adresi değişen yazılar sunucuda da kalıcı yönlenir (301). */
const redirects = await readFile(join(DIST, '_redirects'), 'utf8')
await writeFile(
  join(DIST, '_redirects'),
  redirects.trimEnd() + '\n' + Object.entries(LEGACY_SLUGS).map(([o, n]) => `/blog/${o} /blog/${n} 301\n`).join(''),
  'utf8',
)
await rm(SSR_DIR, { recursive: true, force: true })

console.log(
  `prerender: ${CORE_LANGS.length} dilde ${entries.length} sayfa + ${aliasCount} eski adres yazıldı, sitemap ${entries.length} URL ile üretildi`,
)
