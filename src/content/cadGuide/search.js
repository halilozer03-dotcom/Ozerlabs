const normal = s => s.toLowerCase().normalize('NFKC').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()

// Common workshop vocabulary, including inflected Turkish and plural forms.
// Canonical tokens are internal only. Display the actual labels in results.
const families = [
  ['post', /^(dikme|direk|direg|poteau|montant|posts?$|uprights?$)/],
  ['stairs', /^(merdiven|stairs?$|staircase|stairway|escalier)/],
  ['balcony', /^(balkon|balcon)/],
  ['railing', /^(demir|korkuluk|korkulug|railings?$|balustrade|garde|rampe)/],
  ['angle', /^(aci(li|si|sini|yi|lar)?$|angle[ds]?$|egim|egik|yokus|slop|pitch|pente|inclin|rampant|corner|kose)/],
  ['profile', /^(profil|kesit|section)/],
  ['material', /^(malzeme|materia|materie|materiau|fourniture)/],
  ['missing', /^(eksik|missing|manqu|manquante)/],
  ['iron', /^(ferforje|forge|wrought)/],
]
const ignore = new Set('a an how do i can to is the of on in are for my find where what du de des dans l les le la un une en ou comment est il t je trouver nasil nerede nerde hangisi var mi mu bulamadim istiyorum yapilir olusturulur ve'.split(' '))
function words(text) {
  return normal(text).split(' ').filter(t => t && !ignore.has(t)).map(t => families.find(([, re]) => re.test(t))?.[0] || t)
}

const terms = {
  posts: 'balcony railing post profile',
  stairs: 'stairs railing post profile',
  missing: 'missing material parca parts pieces',
  slope: 'angle balcony railing',
  ferforje: 'iron post profile',
  quote: 'teklif devis quote quotation',
  takeoff: 'metraj metre takeoff quantities',
}
const cache = new WeakMap()
function index(book) {
  if (cache.has(book)) return cache.get(book)
  const rows = book.map(({id, group, title, steps}) => ({
    id, group, title,
    heading: words(title),
    tags: words(terms[id] || ''),
    groupTerms: words(group),
    items: steps.map(([labels, body]) => ({
      body, labels, fields: labels.map(words), sentence: words(body),
    })),
  }))
  cache.set(book, rows)
  return rows
}

export function chapterLinks(book, query) {
  const tokens = [...new Set(words(query))]
  if (!tokens.length) return book.map(({id, title, group}) => ({id, title, group}))
  const matches = (list, t) => list.some(w => w === t || (t.length >= 3 && w.startsWith(t)) || (/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}\p{Script=Hangul}]/u.test(t) && w.includes(t)))
  const ranked = []
  for (const { id, title, group, heading, tags, groupTerms, items } of index(book)) {
    const inHeading = t => matches(heading, t) || matches(tags, t)
    const hits = tokens.filter(inHeading).length
    const relevant = []
    let best = 0
    items.forEach(({labels, fields, sentence, body}, i) => {
      const match = fields.map(field => tokens.filter(t => matches(field, t)).length)
      const content = tokens.filter(t => matches(sentence, t)).length
      const score = Math.max(...match) * 4 + content
      best = Math.max(best, score)
      if (!score || !tokens.every(t => inHeading(t) || matches(sentence, t) || fields.some(f => matches(f,t)))) return
      const names = labels.filter((_, n) => match[n])
      relevant.push({id: id + '-' + (i + 1), group: title, title: (i + 1) + '. ' + (names.length ? names.join(' · ') : body), score})
    })
    if (!hits && !best && !tokens.every(t => matches(groupTerms,t))) continue
    // A named product takes precedence over a shared control, such as a post.
    const topic = {stairs: 'stairs', missing: 'missing', slope: 'angle', ferforje: 'iron', posts: 'post'}[id]
    const weight = topic === 'post' ? 8 : 20
    const score = (normal(title) === normal(query) ? 1000 : 0) + hits * 12 + best + (tokens.includes(topic) ? weight : 0)
    ranked.push({id, group, title, score, exact: hits === tokens.length || relevant.length > 0, relevant})
  }
  const exact = ranked.filter(c => c.exact)
  return (exact.length ? exact : ranked.slice().sort((a,b) => b.score - a.score).slice(0, 6))
    .sort((a,b) => b.score - a.score)
    .flatMap(({id, group, title, relevant}) => [{id, group, title}, ...relevant.sort((a,b) => b.score - a.score)])
}
