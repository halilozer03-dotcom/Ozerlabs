import { useState, useMemo, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import { chapterLinks } from '../content/cadGuide/search.js'
import { chapterTarget, stepTargets } from '../content/cadGuide/illustrations.js'
import languages from '../content/cadGuide/interface.json'
import '../styles/cadManual.css'

const loaders = import.meta.glob('../content/cadGuide/??.json')
const targetLoaders = import.meta.glob('../content/cadGuide/targets/??.json')
const controlLoaders = import.meta.glob('../content/cadGuide/controls/??.json')
const books = Object.fromEntries(Object.keys(languages).map(lang => [
  lang, lazy(async () => {
    const [{ default: book }, { default: targets }, { default: controls }] = await Promise.all([
      loaders['../content/cadGuide/' + lang + '.json'](),
      targetLoaders['../content/cadGuide/targets/' + lang + '.json'](),
      controlLoaders['../content/cadGuide/controls/' + lang + '.json'](),
    ])
    return { default: function LocalBook(props) { return <Reader {...props} book={book} targets={targets} controls={controls} /> } }
  }),
]))
export default function CadManual(props) {
  const lang = Object.hasOwn(books, props.lang) ? props.lang : 'en'
  const Book = books[lang]
  return <Suspense fallback={<p role="status">{props.intro}</p>}><Book {...props} lang={lang} /></Suspense>
}
const examples = {
  'slope-6': ['2000 R 4000 R 2000', '3000@32 L 1200 L 3000@32'],
  'draw-3': ['REC', '0,0', '@200,100'],
  'entities-1': ['@100,0', '@100<30'],
  'holes-1': ['DELIK', '@20,20'],
  'settings-5': ['7016', '#383d42'],
}
const firstOpen = {
  tr: 'Önce açın', en: 'Open first', fr: 'Ouvrir d’abord', de: 'Zuerst öffnen',
  es: 'Abrir primero', it: 'Apri prima', pt: 'Abrir primeiro', pl: 'Najpierw otwórz',
  nl: 'Eerst openen', ro: 'Deschide mai întâi', ru: 'Сначала откройте', ar: 'افتح أولاً',
  zh: '先打开', ja: '最初に開く', ko: '먼저 열기', hi: 'पहले खोलें',
}
const quick = ['start', 'stairs', 'posts', 'slope', 'quote', 'draw', 'layers', 'display']
// Connect steps that span different parts of the desktop and mobile layouts.
const related = {
  start: ['mobile', 'project', 'settings'], settings: ['posts', 'slope'],
  stairs: ['walk', 'missing', 'cut'], posts: ['ferforje', 'slope', 'missing'],
  ferforje: ['posts', 'missing'], missing: ['cut', 'pack', 'takeoff'],
  slope: ['posts', 'well', 'modules'], well: ['stairs', 'slope'], aluminium: ['posts', 'export'],
  glass: ['slope', 'missing'], door: ['gate', 'export'], gate: ['door', 'export'],
  storefront: ['window', 'cut'], window: ['storefront'], fence: ['posts', 'cut'],
  mezzanine: ['missing', 'pack'], walk: ['stairs', 'missing'], pergola: ['roof', 'quote'],
  roof: ['custom', 'pergola'], custom: ['roof'], sheet: ['export', 'print'],
  pdf: ['cut', 'pack', 'quote', 'print'], cut: ['pdf', 'takeoff', 'print'], pack: ['pdf', 'modules', 'print'], modules: ['slope', 'missing'],
  export: ['layers', 'licence'], takeoff: ['prices', 'quote'], prices: ['quote'],
  quote: ['pdf', 'takeoff', 'print', 'licence'], draw: ['resize', 'entities', 'snap', 'layers'],
  resize: ['draw', 'modify', 'export'],
  entities: ['modify', 'holes'], modify: ['snap'], holes: ['layers'], layers: ['export'],
  licence: ['help'], help: ['start', 'display'], display: ['view', 'project', 'help'],
}
// Coordinates are measured in pixels in the original localized screenshot.
// Keep the image and the highlight in the same coordinate system at any zoom.
function MarkedImage({ target, src, alt, focus }) {
  const [image, width, height, x, y, w, h] = target
  // Leave the corners of multi-line labels clear, even at phone scale.
  const wide = image.startsWith('find/') && w >= 100 && (h >= 44 || w >= 235)
  const rx = Math.min(w / 2 + 8, x - 2, width - x - 2)
  const ry = Math.min(h / 2 + (wide ? 6 : 5), y - 2, height - y - 2)
  const ring = wide
    ? <rect x={x - rx} y={y - ry} width={2 * rx} height={2 * ry} rx={Math.min(ry * .85, 24)} ry={ry} />
    : <ellipse cx={x} cy={y} rx={rx} ry={ry} />
  // Window the original screenshot without changing the SVG coordinate system.
  const vw = focus ? Math.min(width, Math.max(w + 90, 490)) : width
  const vh = focus ? Math.min(height, Math.max(h + 140, Math.round(vw * .68))) : height
  const left = Math.max(0, Math.min(width - vw, x - vw / 2))
  const top = Math.max(0, Math.min(height - vh, y - vh / 2))
  const style = { width: width / vw * 100 + '%', insetInlineStart: -left / vw * 100 + '%', top: -top / vh * 100 + '%' }
  return (
    <span className="manual-window" dir="ltr" style={{ aspectRatio: vw + ' / ' + vh }}>
      <span className="manual-frame" style={style}>
        <img key={target[0]} loading={focus ? 'eager' : 'lazy'} src={src} alt={alt} width={width} height={height} />
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
          {ring}
          {ring}
        </svg>
      </span>
    </span>
  )
}

function Reader({ lang, book, targets, controls: catalog, intro, images, switchLanguage }) {
  const [checked, setChecked] = useState(() => {
    try { return new Set(JSON.parse(sessionStorage.getItem('cad-guide-steps-v1') || '[]')) }
    catch { return new Set() }
  })
  function update(done) {
    setChecked(done)
    try { sessionStorage.setItem('cad-guide-steps-v1', JSON.stringify([...done])) } catch { /* private tab */ }
  }
  const rtl = lang === 'ar'
  const flag = code => images?.flags?.[code] || '/cad/flags/' + code + '.svg'
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState('')
  const [zoom, setZoom] = useState(null)
  const dialog = useRef(null)
  const [, find, hint, index, none, copy, done, enlarge, close, clear, count, launch, languageTitle, completed, reset, prev, next] = languages[lang].strings
  const [selected, setSelected] = useState(0)
  const results = useMemo(() => chapterLinks(book, search, catalog, targets), [book, search, catalog, targets])
  const active = results[selected]?.target ? results[selected] : null
  const currentStep = active && active.id.split('-')
  const preview = useRef(null)
  const changeQuery = value => {
    setSearch(value)
    setSelected(0)
    if (value && document.getElementById('manual-index').getBoundingClientRect().top < 0) {
      document.getElementById('manual-index').scrollIntoView({behavior: 'instant'})
    }
  }
  function selectResult(n) {
    setSelected(n)
    const card = preview.current
    if (card && (card.getBoundingClientRect().top < 0 || card.getBoundingClientRect().bottom > window.innerHeight)) {
      card.scrollIntoView({block: 'start', behavior: 'instant'})
    }
  }
  function goTo(id) {
    window.location.hash = id
    const node = document.getElementById(id)
    node?.focus({preventScroll: true})
    node?.scrollIntoView({behavior: 'instant'})
  }
  const [anchor, setAnchor] = useState(() => window.location.hash.slice(1))
  function shot(key, title, number, match) {
    const target = match || targets[key]
    const [image, , , , , , , label] = target
    const src = images?.[lang]?.[image] || '/cad/' + lang + '/steps/' + image + '.webp'
    const alt = title + ' · ' + label
    return (
      <button key={key} type="button" className="manual-shot" data-target={key}
        aria-label={enlarge + ' · ' + alt}
        onClick={() => { setZoom({ target, src, alt }); dialog.current.showModal() }}>
        <MarkedImage focus={!!match} target={target} src={src} alt={alt} />
        <span className="manual-caption">
          <strong>{number && <b>{number}</b>}<bdi>{label}</bdi></strong>
          <span>{enlarge} ↗</span>
        </span>
      </button>
    )
  }

  useLayoutEffect(() => {
    const restore = () => {
      const anchor = window.location.hash.slice(1)
      setAnchor(anchor)
      if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
    restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [lang])

  useLayoutEffect(() => {
    if (!zoom) return
    const container = dialog.current.querySelector('.manual-zoom')
    const [, width, , x, y] = zoom.target
    const scale = container.querySelector('img').clientWidth / width
    container.scrollLeft = x * scale - container.clientWidth / 2
    container.scrollTop = y * scale - container.clientHeight / 2
  }, [zoom])

  function language(l) {
    if (switchLanguage) return switchLanguage(l)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', l)
    window.location.assign(url.href)
  }
  async function share(id) {
    const url = new URL(window.location.protocol === 'file:' ? 'https://ozerlabs.com/blog/ozerlabs-cad-guide' : window.location.href)
    url.searchParams.set('lang', lang)
    url.hash = id
    try {
      await navigator.clipboard.writeText(url.href)
      setCopied(id)
      window.setTimeout(() => setCopied(''), 2200)
    } catch {
      window.prompt(copy, url.href)
    }
  }
  return (
    <div className="manual" lang={lang} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="manual-intro">
        <p>{intro}</p>
        <div className="manual-languages">
          <label className="manual-language">
            <img src={flag(lang)} width="24" height="18" alt="" />
            <select aria-label={languageTitle} value={lang} onChange={e => language(e.target.value)}>
              {Object.entries(languages).map(([code, item]) =>
                <option key={code} lang={code} value={code} style={{'--flag': 'url(' + flag(code) + ')'}}>{item.name}</option>)}
            </select>
          </label>
          <a target="_blank" rel="noopener noreferrer" href="https://cad.ozerlabs.com/">{launch} ↗</a>
        </div>
      </div>
      <div className="manual-grid" id="manual-index">
        <aside>
          <label htmlFor="manual-query">{find}</label>
          <div className="manual-input">
            <input id="manual-query" type="search" aria-controls={active ? 'manual-match' : undefined} value={search} onChange={e => changeQuery(e.target.value)} placeholder={hint}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing) return
                if (e.key === 'Escape') changeQuery('')
                if (!active) return
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  const n = (selected + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
                  selectResult(n)
                  const link = e.currentTarget.closest('aside').querySelectorAll('nav a')[n]
                  link?.scrollIntoView({block: 'nearest', behavior: 'instant'})
                }
                if (e.key === 'Enter') goTo(active.id)
              }} />
            {search && <button aria-label={clear} type="button" onClick={() => { changeQuery(''); document.getElementById('manual-query').focus() }}>×</button>}
          </div>
          <p role="status">{search ? count : index} · {results.length}</p>
          <nav aria-label={index} key={search}>
            {!results.length && <p>{none}</p>}
            {results.map(({ id, title, group }, i) => (
              <div key={id + i}>
                {results[i - 1]?.group !== group && <strong>{group}</strong>}
                <a href={active ? '#manual-match' : '#' + id}
                  onClick={active ? e => { e.preventDefault(); selectResult(i) } : undefined}
                  aria-current={(active ? i === selected : anchor === id || anchor.startsWith(id + '-')) ? 'location' : undefined}>{title}</a>
              </div>
            ))}
          </nav>
        </aside>
        {active && <div className="manual-match" id="manual-match" ref={preview}>
          <div className="manual-match-head" aria-live="polite" aria-atomic="true">
            <span>{active.group}{active.entry && <> · <bdi>{search}</bdi></>}</span>
            <a href={'#' + active.id} onClick={e => { e.preventDefault(); goTo(active.id) }}>
              {active.entry ? firstOpen[lang] : currentStep[1]} · {active.title} {rtl ? '←' : '→'}
            </a>
          </div>
          {shot('match', active.group, null, active.target)}
          <p>{book.find(c => c.id === currentStep[0]).steps[Number(currentStep[1]) - 1][1]}</p>
        </div>}
        <div className="manual-body">
          <div className="manual-quick">
            {quick.map(id => <a href={'#' + id} key={id}>{book.find(c => c.id === id).title} {rtl ? "←" : "→"}</a>)}
          </div>
          {book.map(({ id, title, group, steps }, n) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
              <div className="manual-tools">
                <span>{String(n + 1).padStart(2, '0')} / {group}</span>
                <button type="button" onClick={() => share(id)}>{copied === id ? done : copy}</button>
              </div>
              <h2 id={id + '-heading'}><a href={'#' + id}>{title}</a></h2>
              {chapterTarget(id) && shot(chapterTarget(id), title)}
              {id === 'start' && <p className="manual-notice">{languages[lang].strings[23]}</p>}
              <div className="manual-progress">
                <span aria-live="polite">{completed} · {steps.filter((_, i) => checked.has(id + '-' + (i + 1))).length} / {steps.length}</span>
                {steps.some((_, i) => checked.has(id + '-' + (i + 1))) &&
                  <button type="button" onClick={() => update(new Set([...checked].filter(key => !key.startsWith(id + '-'))))}>{reset}</button>}
              </div>
              <ol>
                {steps.map(([controls, body], i) => {
                  const ref = id + '-' + (i + 1)
                  return <li id={ref} key={ref} tabIndex={-1} className={checked.has(ref) ? 'manual-complete' : ''}>
                    <label className="manual-mark">
                      <input type="checkbox" checked={checked.has(ref)} aria-label={completed + ' · ' + title + ' · ' + (i + 1)}
                        onChange={e => {
                          const updated = new Set(checked)
                          if (e.target.checked) updated.add(ref)
                          else updated.delete(ref)
                          update(updated)
                        }} />
                      <span>{i + 1}</span>
                    </label>
                    <div>
                      <div className="manual-controls">{controls.map((s, j) => <span key={j}>{s}</span>)}</div>
                      <p>{body}</p>
                      {active?.id === ref ? shot('selected', title, null, active.target) :
                        stepTargets[ref] && <div className="manual-sequence">
                        {stepTargets[ref].map((key, j, list) => shot(key, title, list.length > 1 && !['pdf-1', 'print-1', 'mobile-2'].includes(ref) ? j + 1 : null))}
                      </div>}
                      {examples[ref] && <div dir="ltr" className="manual-examples">
                      {examples[ref].map(value => <code key={value}>{value}</code>)}
                      </div>}
                    </div>
                  </li>
                })}
              </ol>
              {related[id] && <div className="manual-related">
                {related[id].map(key => <a href={'#' + key} key={key}>{book.find(c => c.id === key).title} {rtl ? "←" : "→"}</a>)}
              </div>}
              <div className="manual-nav">
                {n > 0 && <a href={'#' + book[n - 1].id}>{rtl ? '→' : '←'} {prev}</a>}
                <a className="manual-top" href="#manual-index">↑ {index}</a>
                {n + 1 < book.length && <a href={'#' + book[n + 1].id}>{next} {rtl ? '←' : '→'}</a>}
              </div>
            </section>
          ))}
        </div>
      </div>
      <dialog ref={dialog} onClose={() => setZoom(null)} aria-label={enlarge}>
        <button type="button" onClick={() => dialog.current.close()}>{close} ×</button>
        {zoom && <>
          <strong>{zoom.alt}</strong>
          <div className="manual-zoom" dir="ltr">
            <MarkedImage {...zoom} />
          </div>
        </>}
      </dialog>
    </div>
  )
}
