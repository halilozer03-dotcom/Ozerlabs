// Build the same reader and translations as the site. No CDN or network requests to read a book.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { build } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = resolve(process.argv[2] || 'Ozerlabs-CAD-Kilavuz.html')
const folder = resolve(root, 'src/content/cadGuide')
const json = async name => JSON.parse(await readFile(resolve(folder, name + '.json'), 'utf8'))
const url = async (path, mime) => 'data:image/' + mime + ';base64,' + (await readFile(resolve(root, 'public/cad', path))).toString('base64')
const images = { flags: {} }
for (const lang of Object.keys(await json('interface'))) {
  images.flags[lang] = await url('flags/' + lang + '.svg', 'svg+xml')
  images[lang] = {}
  const targets = await json('targets/' + lang)
  const controls = await json('controls/' + lang)
  const names = [...Object.values(targets).map(([name]) => name), ...controls.map(([, name]) => name)]
  for (const image of new Set(names)) {
    images[lang][image] = await url(lang + '/steps/' + image + '.webp', 'webp')
  }
}
const entry = `
import React from 'react'
import { createRoot } from 'react-dom/client'
import languages from '/src/content/cadGuide/interface.json'
import '/src/styles/tokens.css'
import '/src/styles/base.css'
import CadManual from '/src/components/CadManual.jsx'

const loadImages = key => JSON.parse(document.getElementById('images-' + key).textContent)
const flags = loadImages('flags')
const reader = createRoot(document.getElementById('root'))
function show(lang) {
  const images = {flags, [lang]: loadImages(lang)}
  const [title, intro] = [languages[lang].strings[0], languages[lang].strings[17]]
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = title
  reader.render(<main><h1>{title}</h1><CadManual key={lang} lang={lang} intro={intro} images={images} switchLanguage={switchLanguage} /></main>)
}
function switchLanguage(lang) {
  try {
    localStorage.setItem('cad-offline-lang', lang)
    const address = new URL(location.href)
    address.searchParams.set('lang', lang)
    history.replaceState(null, '', address)
  } catch { /* Local files may lack storage permission. */ }
  show(lang)
}
const candidates = [new URL(location.href).searchParams.get('lang')]
try { candidates.push(localStorage.getItem('cad-offline-lang')) } catch { /* private tab */ }
candidates.push(...navigator.languages.map(code => code.split('-')[0]), 'tr')
show(candidates.find(code => Object.hasOwn(languages, code)))
`
const id = resolve(root,'src/offline-reader.jsx').replaceAll('\\', '/')
const { output: files } = await build({
  configFile: false, root, publicDir: false, logLevel: 'error',
  plugins: [react(), {
    name: 'offline-guide',
    resolveId(source) { if (source === id) return id },
    load(source) { if (source === id) return entry },
  }],
  build: {
    write: false, cssCodeSplit: false, modulePreload: false,
    rollupOptions: { input: id, output: { inlineDynamicImports: true, format: 'iife' } },
  },
})
const js = files.find(file => file.type === 'chunk').code.replace(/<\/script/gi, '<\\/script')
const css = files.find(file => file.fileName.endsWith('.css')).source
// Decode only the selected locale, including when opening a local file on a phone.
const imageData = Object.entries(images).map(([key, data]) =>
  '<script type="application/json" id="images-' + key + '">' + JSON.stringify(data) + '</script>'
).join('\n')
await writeFile(output, `<!doctype html><html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ozerlabs CAD</title><style>${css}
html{scroll-padding-top:0}main{width:min(1360px,94%);margin:2rem auto 5rem}h1{font-size:clamp(1.7rem,4vw,3rem);margin-bottom:1.6rem}
.manual aside{top:1rem;max-height:calc(100vh - 2rem)}.manual [id]{scroll-margin-top:1rem}
@media(max-width:900px){.manual aside{max-height:none;position:static}}
</style></head><body><div id="root"></div>${imageData}
<script>${js}</script></body></html>`)
console.log(output)
