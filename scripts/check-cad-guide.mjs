import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { posts, CAD_GUIDE } from '../src/content/blog.js'

const guide = posts.find(p => p.slug === CAD_GUIDE)
let reference
const languages = JSON.parse(await readFile(new URL('../src/content/cadGuide/interface.json', import.meta.url), 'utf8'))
assert.equal(Object.keys(languages).length, 16)
for (const lang of Object.keys(languages)) {
  if (guide[lang]) assert.ok(guide[lang].title && guide[lang].excerpt)
  assert.equal(languages[lang].strings.length, 24)
  await access(new URL('../public/cad/flags/' + lang + '.svg', import.meta.url))
  const file = new URL('../src/content/cadGuide/' + lang + '.json', import.meta.url)
  const book = JSON.parse(await readFile(file, 'utf8'))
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
  for (const id of ['stairs', 'posts', 'slope', 'missing', 'ferforje', 'quote']) assert.ok(ids.has(id))
  console.log(lang, ids.size, 'chapters,', book.flatMap(c => c.steps).length, 'steps')
}
import { chapterLinks } from '../src/content/cadGuide/search.js'
const queries = {
  tr: {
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
    for (const phrase of phrases) assert.equal(chapterLinks(book, phrase)[0]?.id, id, phrase)
  }
  assert.equal(chapterLinks(book, 'zzzzzzz').length, 0)
  assert.equal(chapterLinks(book, '').length, book.length)
  console.log(lang, Object.values(topics).flat().length, 'searches')
}
