import { chapterTarget, stepTargets } from '../src/content/cadGuide/illustrations.js'
import sharp from 'sharp'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { posts, CAD_GUIDE } from '../src/content/blog.js'

const guide = posts.find(p => p.slug === CAD_GUIDE)
let reference
const catalogs = new Map()
const lookup = (lang, phrase) => {
  const { book, controls, targets } = catalogs.get(lang)
  return chapterLinks(book, phrase, controls, targets)
}
const languages = JSON.parse(await readFile(new URL('../src/content/cadGuide/interface.json', import.meta.url), 'utf8'))
assert.equal(Object.keys(languages).length, 16)
for (const lang of Object.keys(languages)) {
  if (guide[lang]) assert.ok(guide[lang].title && guide[lang].excerpt)
  assert.equal(languages[lang].strings.length, 24)
  await access(new URL('../public/cad/flags/' + lang + '.svg', import.meta.url))
  const file = new URL('../src/content/cadGuide/' + lang + '.json', import.meta.url)
  const book = JSON.parse(await readFile(file, 'utf8'))
  const targets = JSON.parse(await readFile(new URL('../src/content/cadGuide/targets/' + lang + '.json', import.meta.url), 'utf8'))
  const controls = JSON.parse(await readFile(new URL('../src/content/cadGuide/controls/' + lang + '.json', import.meta.url), 'utf8'))
  catalogs.set(lang, {book, controls, targets})
  const dimensions = new Map()
  assert.ok(controls.length > 500, lang)
  const refs = new Set(book.flatMap(({ id, steps }) => steps.map((_, n) => id + '-' + (n + 1))))
  for (const [ref, name, width, height, x, y, w, h, label] of controls) {
    assert.ok(refs.has(ref), ref)
    assert.match(name, /^find\/[a-zA-Z0-9]+-\d+$/)
    const file = new URL('../public/cad/' + lang + '/steps/' + name + '.webp', import.meta.url)
    if (!dimensions.has(name)) dimensions.set(name, await sharp(await readFile(file)).metadata())
    const image = dimensions.get(name)
    assert.equal(image.width, width, name)
    assert.equal(image.height, height, name)
    assert.ok(label && w > 0 && h > 0 && x >= w / 2 && y >= h / 2 && x + w / 2 <= width && y + h / 2 <= height, lang + ' ' + name + ' ' + label)
  }
  for (const [id, n, field] of [['posts',4,0], ['stairs',8,1], ['glass',6,0], ['settings',5,1], ['licence',3,0]]) {
    const phrase = book.find(c => c.id === id).steps[n-1][0][field]
    const matches = lookup(lang, phrase)
    assert.ok(matches.some(r => r.id === id + '-' + n && r.target[0].startsWith('find/') && !r.entry), lang + ' ' + phrase)
  }
  const keys = new Set(book.map(({ id }) => chapterTarget(id)).filter(Boolean))
  for (const [ref, sequence] of Object.entries(stepTargets)) {
    const [id, step] = ref.split('-')
    assert.ok(book.find(c => c.id === id)?.steps[Number(step) - 1], ref)
    sequence.forEach(key => keys.add(key))
  }
  for (const key of keys) {
    const [name, width, height, x, y, w, h, label] = targets[key]
    const path = new URL('../public/cad/' + lang + '/steps/' + name + '.webp', import.meta.url)
    if (!dimensions.has(name)) dimensions.set(name, await sharp(await readFile(path)).metadata())
    const image = dimensions.get(name)
    assert.equal(image.width, width, name)
    assert.equal(image.height, height, name)
    assert.ok(label && w > 0 && h > 0 && x >= w / 2 && y >= h / 2 && x + w / 2 <= width && y + h / 2 <= height, lang + ' ' + key)
  }
  assert.ok(lookup(lang, 'PDF').some(r => r.target[7].includes('PDF')), lang)
  assert.equal(book.find(c => c.id === 'pdf').steps.length, 6)
  const outline = book.map(c => [c.id, c.image, c.steps.map(([labels]) => labels.length)])
  reference ??= outline
  assert.deepEqual(outline, reference, lang + ' chapter and control parity')
  const ids = new Set()
  for (const { id, group, title, image, steps } of book) {
    assert.match(id, /^[a-z]+$/)
    assert.ok(!ids.has(id) && group && title && steps.length)
    ids.add(id)
    if (image) await access(new URL('../public/cad/' + lang + '/' + image + '.webp', import.meta.url))
    for (const [controls, body] of steps) {
      assert.ok(controls.length && body.trim().length > 20)
      for (const text of [...controls, body]) {
        assert.ok(text.trim().length)
        assert.doesNotMatch(text, /\{\w+\}|undefined|\uFFFD/)
      }
    }
  }
  for (const id of ['stairs', 'posts', 'slope', 'missing', 'ferforje', 'quote', 'resize']) assert.ok(ids.has(id))
  const resize = book.find(c => c.id === 'resize')
  assert.equal(resize.steps.length, 6)
  assert.ok(resize.steps[0][1].includes('SLDASM') && resize.steps[3][1].includes('2640'))
  assert.ok(lookup(lang, 'STEP').some(item => item.id === 'resize-3'))
  console.log(lang, ids.size, 'chapters,', book.flatMap(c => c.steps).length, 'steps,', controls.length, 'controls,', dimensions.size, 'screenshots')
}
import { chapterLinks } from '../src/content/cadGuide/search.js'
const queries = {
  tr: {
    'pdf-1': ['PDF nerede', 'kesim listesi pdf'],
    'pack-4': ['imalat dosyası pdf'], 'quote-8': ['teklif pdf'],
    'posts-4': ['dikme aralığı'], 'glass-6': ['cam siparişi','Cam kesim DXF'],
    'settings-5': ['renk', 'RAL kartelasından seç'], 'slope-6': ['serbest plan'],
    'licence-3': ['lisans kodu'], 'modify-8': ['pah kır'], 'snap-3': ['teğet'],
    'holes-1': ['delik çapı'], 'stairs-8': ['merdiven dikme aralığı'],
    posts: ['dikme profili', 'DİKME', 'balkon demirinin dikmelerini bulamadım', 'balkon direği nerede', 'direk profili', 'balkon korkuluğunun direkleri'],
    stairs: ['merdiven nasıl oluşturulur', 'merdiven dikmesi', 'merdivenin dikme profili', 'merdıven dıkmesı'],
    missing: ['eksik malzeme', 'eksik malzemeler var mı'],
    slope: ['açılı balkon demiri', 'acili balkon', 'eğim açısı', 'köşeli balkon korkuluğu'],
    ferforje: ['ferforje dikmesi'],
  },
  en: {
    posts: ['post profile', 'balcony railing posts', 'Where can I find my balcony posts?'],
    stairs: ['staircase', 'stair post profile'], missing: ['missing materials'], slope: ['pitch angle', 'angled balcony railing'],
  },
  fr: {
    posts: ['section du montant', 'profil des poteaux', 'où trouver les montants du balcon ?'],
    stairs: ['escalier', 'montants d’escalier'], missing: ['matériaux manquants'], slope: ['angle de pente', 'balcon en pente'],
  },
}
for (const [lang, topics] of Object.entries(queries)) {
  const file = new URL('../src/content/cadGuide/' + lang + '.json', import.meta.url)
  const book = JSON.parse(await readFile(file, 'utf8'))
  for (const [id, phrases] of Object.entries(topics)) {
    for (const phrase of phrases) {
      const first = lookup(lang, phrase)[0]
      assert.equal(id.includes('-') ? first?.id : first?.id.split('-')[0], id, phrase)
      assert.ok(first.target && !first.entry, phrase)
    }
  }
  assert.equal(lookup(lang, 'zzzzzzz').length, 0)
  assert.equal(lookup(lang, '').length, book.length)
  console.log(lang, Object.values(topics).flat().length, 'searches')
}

for (const [phrase, label] of Object.entries({
  'merdiven dikmesi': 'Korkuluk dikme profili',
  'merdiven dikme aralığı': 'Korkuluk dikme aralığı (azami)',
  'dikme aralığı': 'Dikme aralığı (azami)',
  'serbest plan': 'Serbest plan',
  'cam siparişi': 'Cam siparişi',
  'renk': 'RAL kartelasından seç',
  'lisans kodu': 'Lisans kodu',
  'teğet': 'Teğet',
  'pah kır': 'Pah kır',
})) {
  const [first] = lookup('tr', phrase)
  assert.equal(first.target[7], label)
  assert.match(first.target[0], /^find\//)
}
