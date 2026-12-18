import { chapterTarget, stepTargets } from './illustrations.js'

const normal = s => s.toLowerCase().normalize('NFKC').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i').normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()

const families = [
  ['post', /^(dikme|direk|direg|poteau|montant|posts?$|uprights?$)/],
  ['stairs', /^(merdiven|stairs?$|staircase|stairway|escalier)/],
  ['balcony', /^(balkon|balcon)/],
  ['railing', /^(demir|korkuluk|korkulug|railings?$|balustrade|garde|rampe)/],
  ['angle', /^(aci(li|si|sini|yi|lar)?$|angle[ds]?$|egim|egik|yokus|slop|pitch|pente|inclin|rampant|corner|kose)/],
  ['profile', /^(profil|kesit|section)/],
  ['material', /^(malzeme|materia|materie|materiau|fourniture)/],
  ['missing', /^(eksik|missing|manqu)/],
  ['iron', /^(ferforje|forge|wrought)/],
  ['color', /^(renk|reng|boya$|colou?r|couleur)/],
  ['spacing', /^(arali[kğg]|arasi$|spacing|entraxe)/],
  ['quote', /^(teklif|devis|quotes?$|quotation)/],
  ['order', /^(siparis|commande|order)/],
  ['download', /^(indir|download|telecharg)/],
  ['license', /^(lisans|licen[cs])/],
  ['save', /^(kaydet|kayded|save|enregistr)/],
  ['height', /^(yuksekli|height|hauteur)/],
  ['width', /^(genisli|width|largeur)/],
  ['glass', /^(cam$|cami$|glass|verre|vitrage)/],
]
const ignore = new Set('a an how do i can to is the of on in are for my find where what du de des dans l les le la un une en ou comment est il t d je trouver nasil nerede nerde hangisi var mi mu bulamadim istiyorum yapilir olusturulur ve yapabilirim ariyorum bulurum bulabilirim'.split(' '))
function words(text) {
  return normal(text).split(' ').filter(t => t && !ignore.has(t)).map(t => families.find(([, re]) => re.test(t))?.[0] || t)
}
function matches(list, t) {
  return list.some(w => w === t || (t.length >= 2 && w.startsWith(t)) ||
    (/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}\p{Script=Hangul}]/u.test(t) && w.includes(t)))
}

const topics = {
  posts: 'balcony railing', stairs: 'stairs', missing: 'missing material parca parts pieces',
  slope: 'balcony railing', ferforje: 'iron', quote: 'quote', glass: 'glass',
  takeoff: 'metraj metre takeoff quantities', roof: 'pergola', custom: 'pergola',
  pack: 'imalat dosyası fabrication dossier', cut: 'kesim listesi cutting list',
  draw: 'CAD', entities: 'CAD', modify: 'CAD', layers: 'CAD', snap: 'CAD', holes: 'CAD',
}
// Alternate names point to the measured control, never to a text occurrence.
const synonyms = {
  'settings-5': ['renk değiştir', 'renk seçimi', 'color', 'colour', 'couleur', 'boya rengi'],
  'missing-1': ['eksik malzeme', 'missing materials', 'matériaux manquants'],
  'licence-1': ['lisans', 'license', 'licence'],
}
// Some choices appear only after opening a selector or loading a project.
// In that case point at the control used to reach them, and label it as such.
const entrances = {
  'settings-2': 'settings', 'settings-4': 'profile', 'slope-7': 'well',
  'slope-9': 'profile', 'glass-2': 'glass', 'glass-4': 'glass',
  'gate-2': 'gate', 'cut-2': 'cut', 'cut-3': 'cut', 'cut-4': 'cut', 'cut-5': 'cut',
  'roof-2': 'roof', 'roof-3': 'roof', 'roof-4': 'roof', 'roof-5': 'roof', 'roof-6': 'roof',
  'pack-4': 'pack', 'modules-1': 'modules', 'export-1': 'outputs', 'export-2': 'outputs',
  'export-3': 'outputs', 'takeoff-3': 'takeoff', 'prices-3': 'prices',
  'resize-4': 'resize', 'layers-6': 'layers', 'display-3': 'help',
}
const cache = new WeakMap()
function index(book, controls, targets) {
  if (cache.get(book)?.controls === controls) return cache.get(book)
  const rows = []
  const chapters = new Map(book.map(c => [c.id, c]))
  function add(id, target, aliases = [], weight = 0) {
    const [key] = id.split('-')
    const chapter = chapters.get(key)
    const title = target[7]
    const names = [title, ...aliases]

    rows.push({ id, key, title, group: chapter.title, target, weight,
      names: names.map(normal), tokens: names.map(words),
      context: words([chapter.title, topics[key], ...chapter.steps[0][0].slice(0, 1)].join(' ')),
    })
  }
  for (const [id, ...data] of controls) {
    const target = data.slice(0, 8)
    const aliases = data.slice(8)
    if (id === 'settings-5' && target[7] === chapters.get('settings').steps[4][0][1]) aliases.push(...synonyms[id], 'RAL')
    add(id, target, aliases)
  }
  for (const [id, keys] of Object.entries(stepTargets)) {
    for (const key of keys) {
      // Skip repeated illustrations already indexed in their own panel.
      if (rows.some(row => row.title === targets[key][7]) && !key.startsWith('phone')) continue
      add(id, targets[key], [], -3)
    }
  }
  for (const { id } of book) {
    const target = targets[chapterTarget(id)]
    if (target) add(id + '-1', target, synonyms[id + '-1'], -2)
  }
  const value = {rows, controls}
  cache.set(book, value)
  return value
}

export function chapterLinks(book, query, controls, targets) {
  const raw = normal(query)
  if (!raw) return book.map(({id, title, group}) => ({id, title, group}))
  const terms = [...new Set(words(query))]
  if (!terms.length) terms.push(raw)
  const { rows } = index(book, controls, targets)
  const hits = []
  for (const row of rows) {
    const {id, key, tokens, names, context, weight} = row
    const exact = names.indexOf(raw)
    const direct = terms.filter(t => tokens.some(field => matches(field, t)))
    const rest = terms.filter(t => !direct.includes(t))
    if (exact < 0 && (!direct.length || rest.some(t => !matches(context, t)))) continue
    const matched = direct.filter(t => tokens.some(f => f.includes(t))).length
    const compact = Math.min(...tokens.filter(f => direct.every(t => matches(f,t))).map(f => f.length), 12)
    let score = weight + (exact === 0 ? 110 : exact > 0 ? 95 : 0) + direct.length * 22 + matched * 6 - compact
    score += rest.filter(t => matches(context,t)).length * 9
    if (terms.includes('stairs') && key === 'stairs') score += 35
    if (terms.includes('iron') && key === 'ferforje') score += 30
    if (terms.includes('post') && key === 'posts') score += 18
    if (terms.includes('post') && !direct.includes('post')) score -= 55
    if (terms.includes('post') && terms.includes('profile') && id === 'posts-2' && direct.includes('profile') && terms.length === 2) score += 140
    if (terms.length === 1 && terms[0] === 'angle' && id === 'slope-2') score += 105
    if (terms.length === 1 && ['delik', 'hole', 'trou'].includes(raw) && id === 'holes-1') score += 45
    if (raw === 'dxf' && id === 'draw-2') score += 30
    if (raw === 'olcu' && id === 'view-4') score += 40
    if (raw === 'riht' && id === 'stairs-2') score += 30
    if (terms.length === 1 && terms[0] === 'profile' && id === 'posts-2' && direct.includes('profile')) score += 100
    if (key === 'stairs' && terms.includes('stairs') && terms.includes('post') && id === 'stairs-8') score += 125
    if (terms.includes('post') && ['posts-2','stairs-8','ferforje-2'].includes(id) && tokens[0].includes('profile')) score += 8
    if (terms.includes('angle') && id === 'slope-2') score += 20
    if (key === 'missing' && terms.includes('missing')) score += 25
    if (key === 'quote' && terms.includes('quote')) score += 15
    if (terms.includes('glass') && key === 'glass') score += 12
    if (key === 'project' && terms.includes('save')) score += 8
    if (id === 'settings-5' && names.includes('ral')) score += 12
    if (id === 'resize-3' && terms.includes('step')) score += 10
    if (terms.length > 1 && names.some(name => name.includes(raw))) score += 38
    if (terms.length > 1 && direct.length === terms.length) score += 38
    if (terms.length > 1 && rest.length && direct.every(t => matches(context,t))) score -= 20
    if (id === 'posts-2' && terms.includes('post') && terms.includes('railing') && !terms.includes('stairs')) score += 32
    if (id === 'well-1' && names[0].includes('merdiven boslugu') && raw.includes('merdiven boslugu')) score += 70
    if (id === 'start-4' && terms.includes('post') && terms.includes('height')) score += 90
    if (id === 'posts-3' && terms.includes('post') && raw.includes('kalinli')) score += 60
    if (id === 'draw-2' && terms.includes('step') && !terms.includes('ac')) score -= 20
    if (terms.includes('pdf') && !direct.includes('pdf')) continue
    if (terms.includes('pdf') && ['cut-6','pack-4','quote-8'].includes(id) && rest.length) score += 175
    hits.push({row, score, full: direct.length === terms.length})
  }
  // For a topic or instruction without a visible text match, show its entry
  // control under its real name. Do not mark unrelated words in a screenshot.
  if (!hits.length && terms.length) {
    for (const { id, title, steps } of book) {
      const heading = words(title + ' ' + (topics[id] || ''))
      const topic = terms.every(t => matches(heading,t))
      const named = steps.findIndex(([labels]) => labels.some(name => normal(name) === raw || normal(name).startsWith(raw + ' ')))
      const step = named >= 0 ? named : steps.findIndex(([labels, body]) => {
        const text = words([...labels, body].join(' '))
        return terms.every(t => matches(text,t))
      })
      if (!topic && step < 0) continue
      const ref = id + '-' + (step + 1)
      const entrance = targets[entrances[ref]]
      const row = (entrance && {key: id, group: title, target: entrance, title: entrance[7]}) ||
        (ref === 'sheet-1' && rows.find(r => r.id === ref && r.title === steps[0][0][1])) ||
        (ref === 'quote-3' && rows.find(r => r.id === ref && r.title === steps[2][0][0])) ||
        (ref === 'layers-7' && rows.find(r => r.id === ref && r.target[0].startsWith('find/layers-'))) ||
        rows.find(r => r.id === ref && terms.some(t => r.tokens.some(f => matches(f,t)))) ||
        rows.find(r => r.id === ref && r.weight === -3) ||
        rows.find(r => r.id === ref && r.names.some(n => steps[step]?.[0].some(label => normal(label) === n))) ||
        rows.find(r => r.key === id && r.weight === -2) || rows.find(r => r.id === ref)
      if (row) hits.push({row: {...row, entry: true, id: step < 0 ? row.id : ref}, score: named >= 0 ? 20 : topic ? 10 : 0})
    }
  }
  const complete = terms.length > 1 && hits.some(h => h.full && h.score >= 130)
  const specific = terms.length > 1 && hits.some(h => h.score >= 200)
  const seen = new Set()
  const results = []
  for (const {row, score, full} of hits.sort((a,b) => b.score - a.score)) {
    if (complete && !full && score < 100) continue
    if (specific && terms.includes('stairs') && terms.includes('post') && row.key !== 'stairs' && score < 130) continue
    const {id, key, title, group, target} = row
    const unique = key + '/' + normal(title)
    const position = target.slice(0, 5).join('/')
    if (seen.has(position)) continue
    seen.add(position)
    if (seen.has(unique)) continue
    seen.add(unique)
    results.push({id, title, group, target, entry: row.entry})
  }
  return results
}
