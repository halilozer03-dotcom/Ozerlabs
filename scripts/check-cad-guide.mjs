import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { posts, CAD_GUIDE, guideTitle } from '../src/content/blog.js'
import { quick, related, examples } from '../src/content/cadGuide/map.js'
import { build, controlCheck, outline, source } from './cad-guide/build.mjs'

// Sözlüğü diskte değiştirmeden her düğmeyi benzersiz bir adla yeniden üret.
// Aynı düğmenin adım içindeki her tekrarını da sırasıyla kontrol et.
const controls = JSON.parse(await readFile(new URL('./cad-guide/app-labels.json', import.meta.url), 'utf8'))
const marked = structuredClone(controls)
const structure = await outline()
for (const [lang, dict] of Object.entries(marked)) {
  for (const key of Object.keys(dict)) dict[key] = '⟦' + key + '⟧'
  const raw = await source(lang)
  const probe = await build(lang, structure, marked, controls)
  const verify = controlCheck(lang, marked, controls)
  for (const [n, { id, steps }] of structure.entries()) {
    for (const [i, keys] of steps.entries()) {
      const expected = []
      const ref = lang + ' ' + id + '/' + (i + 1)
      for (const [, slot] of raw.chapters.get(id).steps[i].matchAll(/\{(\d+)\}/g)) {
        const key = keys[slot - 1]
        if (!dict[key]) continue
        expected.push(dict[key])
        const old = controls[lang][key].en
        if (old) assert.throws(() => verify('“' + old.replace(/\s*[:：]$/, '') + '”', ref), /elle yazılmış/)
      }
      assert.deepEqual(probe[n].steps[i][1].match(/⟦[^⟧]*⟧/g) || [], expected, ref)
    }
  }
}
const checkGerman = controlCheck('de', marked, controls)
for (const name of ['CAD Drawing', 'As saved (count per bay)']) {
  assert.throws(() => checkGerman(name, 'de'), /elle yazılmış/)
}

const guide = posts.find(p => p.slug === CAD_GUIDE)
let reference
const languages = JSON.parse(await readFile(new URL('../src/content/cadGuide/interface.json', import.meta.url), 'utf8'))
assert.equal(Object.keys(languages).length, 16)
// Chapters opened by the help links of the app (written by scripts/cad-guide/build.mjs --app).
const anchors = JSON.parse(await readFile(new URL('./cad-guide/app-anchors.json', import.meta.url), 'utf8'))
for (const lang of Object.keys(languages)) {
  if (guide[lang]) assert.ok(guide[lang].title && guide[lang].excerpt)
  assert.equal(languages[lang].strings.length, 19)
  assert.ok(languages[lang].strings.every(s => s.trim()))
  if (guideTitle[lang]) assert.equal(guideTitle[lang], languages[lang].strings[0], lang + ' title')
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
  for (const id of [...Object.values(anchors), ...quick, ...Object.entries(related).flat(2)]) assert.ok(ids.has(id), lang + ' #' + id)
  assert.deepEqual([...ids].filter(id => !related[id]), [], 'chapters without a next step')
  // A value to copy must be the value the step tells the reader to type.
  for (const [ref, values] of Object.entries(examples(lang))) {
    const [id, step] = ref.split('-')
    const plain = s => s.replace(/[\u2066-\u2069]/g, '')
    const body = plain(book.find(c => c.id === id).steps[step - 1][1])
    if (id !== 'slope') for (const value of values) assert.ok(body.includes(value), lang + ' ' + ref + ' ' + value)
  }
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
  de: {
    posts: ['Pfosten', 'Wo sind die Pfosten?', 'Balkongeländer Pfosten', 'Pfostenprofil'], stairs: ['Treppe erstellen', 'Treppen'],
    missing: ['fehlendes Material'], slope: ['Neigungswinkel', 'schräges Geländer'], ferforje: ['Schmiedeeisen'],
    quote: ['Angebote'], cut: ['Zuschnittliste'], resize: ['STEP'],
  },
  es: {
    posts: ['postes', '¿Dónde están los postes?', 'perfil del poste'], stairs: ['escaleras', 'cómo hacer una escalera'],
    missing: ['material que falta'], slope: ['ángulo de inclinación', 'barandilla inclinada'], ferforje: ['forja'], quote: ['presupuestos'], resize: ['STEP'],
  },
  it: {
    posts: ['montanti', 'dove sono i montanti del balcone', 'profilo del montante'], stairs: ['scala', 'come fare una scala'],
    missing: ['materiale mancante'], slope: ['angolo di pendenza', 'ringhiera inclinata'], ferforje: ['ferro battuto'], quote: ['preventivi'], resize: ['STEP'],
  },
  pt: {
    posts: ['prumos', 'onde estão os prumos da varanda', 'perfil do prumo'], stairs: ['escadas', 'como fazer uma escada'],
    missing: ['material em falta'], slope: ['ângulo de inclinação', 'guarda-corpo inclinado'], ferforje: ['ferro forjado'], quote: ['orçamentos'], resize: ['STEP'],
  },
  pl: {
    posts: ['słupki', 'gdzie są słupki balustrady balkonowej', 'profil słupka', 'slupek'], stairs: ['schodów', 'jak zrobić schody'],
    missing: ['brakujący materiał'], slope: ['kąt nachylenia', 'pochyła balustrada'], ferforje: ['balustrada kuta'], quote: ['oferty'], resize: ['STEP'],
  },
  nl: {
    posts: ['staanders', 'waar zijn de staanders van het balkon', 'staanderprofiel'], stairs: ['trappen', 'hoe maak ik een trap'],
    missing: ['ontbrekend materiaal'], slope: ['hellingshoek', 'schuine balustrade'], ferforje: ['smeedijzer'], quote: ['offertes'], resize: ['STEP'],
  },
  ro: {
    posts: ['montanți', 'unde sunt montanții balustradei de balcon', 'profilul montantului', 'stâlpi balcon'], stairs: ['scară', 'cum fac o scară', 'scari'],
    missing: ['material lipsă'], slope: ['unghi de pantă', 'balustradă în pantă'], ferforje: ['fier forjat'], quote: ['oferte'], cut: ['lista de debitare'], resize: ['STEP'],
  },
  ru: {
    posts: ['стойки', 'где стойки балконного ограждения', 'профиль стойки', 'стоек балкона'], stairs: ['лестницу', 'как сделать лестницу'],
    missing: ['не хватает материала'], slope: ['угол наклона', 'наклонные перила'], ferforje: ['ковка'], quote: ['предложения'], cut: ['раскроя'], resize: ['STEP'],
  },
  ar: {
    posts: ['القوائم', 'أين قوائم درابزين الشرفة', 'مقطع القائم'], stairs: ['سلم', 'كيف أصنع سلم', 'السلالم'],
    missing: ['مواد ناقصة'], slope: ['زاوية الميل', 'درابزين مائل'], ferforje: ['الحديد المشغول'], quote: ['عرض سعر'], cut: ['قائمه القص'], resize: ['STEP'],
  },
  zh: {
    posts: ['立柱', '阳台栏杆的立柱在哪里', '立柱型材'], stairs: ['楼梯', '怎么做楼梯'], missing: ['缺少材料'],
    slope: ['坡度角', '斜栏杆'], ferforje: ['铁艺'], quote: ['报价'], cut: ['下料单'], resize: ['STEP'],
  },
  ja: {
    posts: ['支柱', 'バルコニー手すりの支柱はどこ', '支柱の材料'], stairs: ['階段', '階段の作り方'], missing: ['部材が足りない'],
    slope: ['勾配角度', '斜めの手すり'], ferforje: ['ロートアイアン'], quote: ['見積書'], cut: ['切断リスト'], resize: ['STEP'],
  },
  ko: {
    posts: ['기둥', '발코니 난간 기둥은 어디에 있나요', '기둥 단면'], stairs: ['계단을', '계단은 어떻게 만드나요'], missing: ['빠진 자재'],
    slope: ['경사각', '경사 난간'], ferforje: ['단조'], quote: ['견적'], cut: ['절단 목록'], resize: ['STEP'],
  },
  hi: {
    posts: ['पोस्ट', 'बालकनी रेलिंग की पोस्ट कहाँ हैं', 'पोस्ट प्रोफ़ाइल', 'खंभे'], stairs: ['सीढ़ी', 'सीढ़ियाँ', 'सीढी कैसे बनाएं'], missing: ['गायब सामग्री'],
    slope: ['ढलान का कोण', 'तिरछी रेलिंग'], ferforje: ['रॉट आयरन'], quote: ['कोटेशन'], cut: ['कटिंग सूची'], resize: ['STEP'],
  },
}
assert.equal(Object.keys(queries).length, 16)
const failures = []
for (const [lang, topics] of Object.entries(queries)) {
  const file = new URL('../src/content/cadGuide/' + lang + '.json', import.meta.url)
  const book = JSON.parse(await readFile(file, 'utf8'))
  for (const [id, phrases] of Object.entries(topics)) {
    for (const phrase of phrases) {
      const first = chapterLinks(book, phrase, lang).filter(r => book.some(c => c.id === r.id)).slice(0, 4).map(r => r.id)
      if (first[0] !== id) failures.push(`${lang} "${phrase}": #${id} expected, found ${first.join(', ') || 'nothing'}`)
    }
  }
  // Every button can be found by the name shown on screen.
  for (const { id, title, steps } of book) {
    assert.ok(chapterLinks(book, title, lang).some(r => r.id === id), lang + ' title ' + title)
    for (const label of steps.flatMap(([labels]) => labels)) {
      if (/[\p{L}\p{N}]/u.test(label)) assert.ok(chapterLinks(book, label, lang).length, lang + ' label ' + label)
    }
  }
  assert.equal(chapterLinks(book, 'zzzzzzz', lang).length, 0)
  assert.equal(chapterLinks(book, '', lang).length, book.length)
  console.log(lang, Object.values(topics).flat().length, 'searches')
}
assert.deepEqual(failures, [])
