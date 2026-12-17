import { useState, useLayoutEffect, useRef } from 'react'
import { chapterLinks } from '../content/cadGuide/search.js'
import tr from '../content/cadGuide/tr.json'
import en from '../content/cadGuide/en.json'
import fr from '../content/cadGuide/fr.json'
import '../styles/cadManual.css'

const books = { tr, en, fr }
const ui = {
  tr: ['Kılavuzda ara', 'Dikme, merdiven, DXF…', 'İçindekiler', 'Eşleşme yok. Daha kısa bir sözcük deneyin.', 'Bağlantıyı kopyala', 'Kopyalandı', 'Ekranı büyüt', 'Kapat', 'Aramayı temizle', 'Sonuç', 'CAD’i aç'],
  en: ['Search the manual', 'Posts, stairs, DXF…', 'Contents', 'No results. Try a shorter word.', 'Copy link', 'Copied', 'Enlarge screenshot', 'Close', 'Clear search', 'Results', 'Open CAD'],
  fr: ['Rechercher dans le manuel', 'Poteaux, escalier, DXF…', 'Sommaire', 'Aucun résultat. Essayez un mot plus court.', 'Copier le lien', 'Lien copié', 'Agrandir la capture', 'Fermer', 'Effacer la recherche', 'Résultats', 'Ouvrir la CAO'],
}
const quick = ['stairs', 'slope', 'posts', 'ferforje', 'missing', 'quote']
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
  licence: ['help'], help: ['start'],
}
export default function CadManual({ lang, intro, images, switchLanguage }) {
  const book = books[lang]
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState('')
  const [zoom, setZoom] = useState(null)
  const dialog = useRef(null)
  const [find, hint, index, none, copy, done, enlarge, close, clear, count, launch] = ui[lang]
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
    <div className="manual" lang={lang} dir="ltr">
      <div className="manual-intro">
        <p>{intro}</p>
        <div className="manual-languages">
          {Object.keys(books).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => language(l)}>{l.toUpperCase()}</button>)}
          <a target="_blank" rel="noopener noreferrer" href="https://cad.ozerlabs.com/">{launch} ↗</a>
        </div>
      </div>
      <div className="manual-grid" id="manual-index">
        <aside>
          <label htmlFor="manual-query">{find}</label>
          <div className="manual-input">
            <input id="manual-query" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder={hint} />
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
            {quick.map(id => <a href={'#' + id} key={id}>{book.find(c => c.id === id).title} →</a>)}
          </div>
          {book.map(({ id, title, group, image, steps }, n) => (
            <section key={id} id={id} aria-labelledby={id + '-heading'}>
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
              <ol>
                {steps.map(([controls, body], i) => {
                  const ref = id + '-' + (i + 1)
                  return <li id={ref} key={ref}>
                    <a href={'#' + ref} className="manual-no">{i + 1}</a>
                    <div>
                      <div className="manual-controls">{controls.map((s, j) => <span key={j}>{s}</span>)}</div>
                      <p>{body}</p>
                    </div>
                  </li>
                })}
              </ol>
              {related[id] && <div className="manual-related">
                {related[id].map(key => <a href={'#' + key} key={key}>{book.find(c => c.id === key).title} →</a>)}
              </div>}
              <a className="manual-top" href="#manual-index">↑ {index}</a>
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
