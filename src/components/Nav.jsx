import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { LOCALES, localeOf } from '../i18n/locales.js'
import { useScrolled, useActiveSection, useBodyScrollLock } from '../hooks/useScrollState.js'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

/** Menü tek kaynaktan üretilir: masaüstü ve çekmece aynı listeyi kullanır.
    BENDIQ ilk öğe (kullanıcı kararı 15.11.2026: BENDIQ yeniden ön planda;
    07.10'da METALIQ öne alınmıştı). Geri kalanı sayfadaki bölüm sırasıdır. */
export const NAV_ITEMS = [
  { key: 'bendiq', path: '/bendiq' },
  { key: 'projects', section: 'projeler' },
  { key: 'services', section: 'hizmetler' },
  { key: 'solutions', section: 'cozumler' },
  { key: 'metaliq', path: '/cad' }, // Ozerlabs CAD tanıtım sayfası (15.12.2026)
  { key: 'about', section: 'hakkimda' },
  { key: 'pricing', section: 'fiyatlandirma' },
  { key: 'blog', path: '/blog' },
]

const SECTION_IDS = NAV_ITEMS.filter((i) => i.section).map((i) => i.section)

const toTarget = (item) =>
  item.path ? item.path : { pathname: '/', hash: `#${item.section}` }

function Flag({ code }) {
  return <img className="lang__flag" src={`/cad/flags/${code}.svg`} alt="" width="20" height="15" />
}

// Sistem seçim listesi bazı tarayıcılarda bayrakları göstermez ve başlığın
// beyaz yazısını devralır. İki menü de aynı klavye ve odak davranışını kullanır.
function LanguageMenu({ wide = false }) {
  const { lang, setLang, t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const menu = useRef(null)
  const id = useId()
  const current = localeOf(lang)

  useEffect(() => {
    if (!expanded) return
    menu.current.querySelector('[aria-checked="true"]')?.focus()
    const outside = (e) => {
      if (!root.current?.contains(e.target)) setExpanded(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [expanded])

  function close() {
    setExpanded(false)
    trigger.current.focus()
  }

  function onKey(e) {
    if (e.key === 'Escape' && expanded) {
      e.stopPropagation()
      close()
      return
    }
    if (!expanded) {
      if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
        e.preventDefault()
        setExpanded(true)
      }
      return
    }
    const items = Array.from(menu.current.children)
    const i = items.indexOf(e.target)
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key]
    if (next != null) {
      e.preventDefault()
      items[(next + items.length) % items.length].focus()
    } else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const ordered = [...items.slice(i + 1), ...items.slice(0, i + 1)]
      ordered.find((el) => el.textContent.toLowerCase().startsWith(e.key.toLowerCase()))?.focus()
    }
  }

  return (
    <div
      ref={root}
      className={`lang${wide ? ' lang--wide' : ''}`}
      onKeyDown={onKey}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
      }}
    >
      <button
        type="button"
        ref={trigger}
        className="lang__trigger"
        aria-label={`${t.nav.language} · ${current.label}`}
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        aria-haspopup="menu"
        onClick={() => setExpanded(!expanded)}
      >
        <Flag code={lang} />
        <span className="lang__current">{wide ? current.label : lang.toUpperCase()}</span>
        <Icon name="chevron-right" size={14} className="lang__chev" />
      </button>
      {expanded && (
        <div ref={menu} className="lang__menu" id={id} role="menu" aria-label={t.nav.language}>
          {LOCALES.map((l) => (
            <button
              type="button"
              role="menuitemradio"
              aria-checked={lang === l.code}
              tabIndex={-1}
              key={l.code}
              onClick={() => {
                close()
                setLang(l.code)
              }}
            >
              <Flag code={l.code} />
              <bdi lang={l.html}>{l.label}</bdi>
              {lang === l.code && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Nav() {
  const { t } = useLanguage()
  const location = useLocation()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  const closeRef = useRef(null)

  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(SECTION_IDS, isHome && !open)

  useBodyScrollLock(open)

  // Rota değişince çekmece kapanır.
  useEffect(() => setOpen(false), [location.pathname, location.hash])

  // Escape ile kapat; kapanınca odak hamburgere döner.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Şeffaf hâl yalnızca ana sayfanın en tepesinde (koyu hero üstünde) geçerli.
  const solid = !isHome || scrolled || open

  const isCurrent = (item) =>
    item.path ? location.pathname.startsWith(item.path) : isHome && activeSection === item.section

  return (
    <>
      <header className="nav" data-solid={String(solid)}>
        <div className="container nav__inner">
          <Link to="/" className="brand-link" aria-label={t.nav.home}>
            <Logo />
          </Link>

          <nav className="nav__links" aria-label={t.nav.menu}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={toTarget(item)}
                className="nav__link"
                aria-current={isCurrent(item) ? 'true' : undefined}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="nav__right">
            <LanguageMenu />

            <Link
              to={{ pathname: '/', hash: '#iletisim' }}
              className="btn btn--primary btn--sm nav__cta"
            >
              {t.nav.cta}
              <Icon name="arrow-right" size={16} className="btn__icon" />
            </Link>

            <button
              ref={burgerRef}
              type="button"
              className="nav__burger"
              aria-expanded={open}
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label={t.nav.menu}>
          <div className="container drawer__head">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              className="nav__burger"
              aria-expanded="true"
              aria-label={t.nav.close}
              onClick={() => setOpen(false)}
            >
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>

          <div className="container drawer__body">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                to={toTarget(item)}
                className="drawer__link"
                aria-current={isCurrent(item) ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
                <Icon name="chevron-right" size={18} />
              </Link>
            ))}

            <div className="drawer__foot">
              <LanguageMenu wide />
              <Link
                to={{ pathname: '/', hash: '#iletisim' }}
                className="btn btn--primary btn--full"
                onClick={() => setOpen(false)}
              >
                {t.nav.cta}
                <Icon name="arrow-right" size={16} className="btn__icon" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
