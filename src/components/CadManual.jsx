import { useState, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import { chapterLinks } from '../content/cadGuide/search.js'
import languages from '../content/cadGuide/interface.json'
import '../styles/cadManual.css'

const loaders = import.meta.glob('../content/cadGuide/??.json')
const books = Object.fromEntries(Object.keys(languages).map(lang => [
  lang, lazy(async () => {
    const { default: book } = await loaders['../content/cadGuide/' + lang + '.json']()
    return { default: function LocalBook(props) { return <Reader {...props} book={book} /> } }
  }),
]))
export default function CadManual(props) {
  const Book = books[props.lang] || books.en
  return <Suspense fallback={<p role="status">{props.intro}</p>}><Book {...props} /></Suspense>
}
const examples = {
  'slope-6': ['2000 R 4000 R 2000', '3000@32 L 1200 L 3000@32'],
  'draw-3': ['REC', '0,0', '@200,100'],
  'entities-1': ['@100,0', '@100<30'],
  'holes-1': ['DELIK', '@20,20'],
  'settings-5': ['7016', '#383d42'],
}
const quick = ['start', 'stairs', 'posts', 'slope', 'quote', 'display']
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
  cut: ['takeoff', 'print'], pack: ['modules', 'print'], modules: ['slope', 'missing'],
  export: ['layers', 'licence'], takeoff: ['prices', 'quote'], prices: ['quote'],
  quote: ['takeoff', 'print', 'licence'], draw: ['entities', 'snap', 'layers'],
  entities: ['modify', 'holes'], modify: ['snap'], holes: ['layers'], layers: ['export'],
  licence: ['help'], help: ['start', 'display'], display: ['view', 'project', 'help'],
}
function Reader({ lang, book, intro, images, switchLanguage }) {
  const [checked, setChecked] = useState(() => {
    try { return new Set(JSON.parse(sessionStorage.getItem('cad-guide-steps-v1') || '[]')) }
    catch { return new Set() }
  })
  function update(done) {
    setChecked(done)
    try { sessionStorage.setItem('cad-guide-steps-v1', JSON.stringify([...done])) } catch { /* private tab */ }
  }
  const rtl = lang === 'ar'
  const flag = code => '/cad/flags/' + code + '.svg'
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState('')
  const [zoom, setZoom] = useState(null)
  const dialog = useRef(null)
  const [, find, hint, index, none, copy, done, enlarge, close, clear, count, launch, languageTitle, completed, reset, prev, next] = languages[lang].strings
  const results = chapterLinks(book, search)
  const shot = (image) => images?.[lang]?.[image] || '/cad/' + lang + '/' + image + '.webp'

  useLayoutEffect(() => {
    const restore = () => {
      const anchor = window.location.hash.slice(1)
      if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }
    restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [lang])

  function language(l) {
    if (switchLanguage) return switchLanguage(l)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', l)
    window.location.assign(url.href)
  }
  async function share(id) {
    const url = new URL(window.location.href)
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
            <input id="manual-query" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={hint}
              onKeyDown={e => {
                if (e.key === 'Escape') setSearch('')
                if (e.key === 'Enter' && results.length && !e.nativeEvent.isComposing) {
                  const ref = results[0].id
                  window.location.hash = ref
                  document.getElementById(ref)?.focus()
                }
              }} />
            {search && <button aria-label={clear} type="button" onClick={() => setSearch('')}>×</button>}
          </div>
          <p role="status">{search ? count : index} · {results.length}</p>
          <nav aria-label={index} key={search}>
            {!results.length && <p>{none}</p>}
            {results.map(({ id, title, group }, i) => (
              <div key={id}>
                {results[i - 1]?.group !== group && <strong>{group}</strong>}
                <a href={'#' + id}>{title}</a>
              </div>
            ))}
          </nav>
        </aside>
        <div className="manual-body">
          <div className="manual-quick">
            {quick.map(id => <a href={'#' + id} key={id}>{book.find(c => c.id === id).title} {rtl ? "←" : "→"}</a>)}
          </div>
          {book.map(({ id, title, group, image, steps }, n) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={id + '-heading'}>
              <div className="manual-tools">
                <span>{String(n + 1).padStart(2, '0')} / {group}</span>
                <button type="button" onClick={() => share(id)}>{copied === id ? done : copy}</button>
              </div>
              <h2 id={id + '-heading'}><a href={'#' + id}>{title}</a></h2>
              {image && (
                <button type="button" className="manual-shot" onClick={() => { setZoom({ image, title }); dialog.current.showModal() }}>
                  <img loading="lazy" src={shot(image)} alt={title}
                    width={image === 'mobile' ? 480 : image.startsWith('guide-') ? 1600 : 1200}
                    height={image === 'mobile' ? 1039 : image.startsWith('guide-') ? 1000 : 720} />
                  <span>{enlarge} ↗</span>
                </button>
              )}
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
        {zoom && <div><img src={shot(zoom.image)} alt={zoom.title} /></div>}
      </dialog>
    </div>
  )
}
