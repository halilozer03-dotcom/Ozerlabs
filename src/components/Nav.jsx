import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { LOCALES, localeOf } from '../i18n/locales.js'
import { useScrolled, useActiveSection, useBodyScrollLock } from '../hooks/useScrollState.js'
import { CAD_APP, CAD_PATH } from '../content/cadPage.js'
import { BENDIQ_PATH } from '../content/bendiqPage.js'
import { posts } from '../content/blog.js'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

/** Menü tek kaynaktan üretilir: masaüstü ve çekmece aynı listeyi kullanır.
    İlk öğe BENDIQ, CAD bağlantısı ürün sayfasına gider. */
export const NAV_ITEMS = [
  { key: 'bendiq', path: '/bendiq' },
  { key: 'projects', section: 'projeler' },
  { key: 'services', section: 'hizmetler' },
  { key: 'solutions', section: 'cozumler' },
  { key: 'cadShowcase', path: '/cad' }, // Ozerlabs CAD tanıtım sayfası (15.12.2026)
  { key: 'about', section: 'hakkimda' },
  { key: 'pricing', section: 'fiyatlandirma' },
  { key: 'blog', path: '/blog' },
]

const SECTION_IDS = NAV_ITEMS.filter((i) => i.section).map((i) => i.section)

const toTarget = (item) =>
  item.path ? item.path : { pathname: '/', hash: `#${item.section}` }

/* Ürün sayfasında ve ürün yazısında başlık düğmesi web işi teklifi değil o
   ürünün denemesidir: CAD → uygulama, BENDIQ → platform seçimi (/bendiq). */
function productOf(pathname) {
  if (pathname.startsWith(CAD_PATH)) return 'cad'
  if (pathname.startsWith(BENDIQ_PATH)) return 'bendiq'
  return posts.find((p) => pathname === `/blog/${p.slug}`)?.product
}

function NavCta({ product, t, className, onClick }) {
  if (product === 'cad') {
    return (
      <a href={CAD_APP} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {t.nav.ctaTrial}
        <Icon name="arrow-up-right" size={16} className="btn__icon" />
      </a>
    )
  }
  return (
    <Link
      to={product ? { pathname: BENDIQ_PATH, hash: '#platformlar' } : { pathname: '/', hash: '#iletisim' }}
      className={className}
      onClick={onClick}
    >
      {product ? t.nav.ctaTrial : t.nav.cta}
      <Icon name="arrow-right" size={16} className="btn__icon" />
    </Link>
  )
}

export default function Nav() {
  const { lang, setLang, t } = useLanguage()
  const location = useLocation()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  const closeRef = useRef(null)

  const isHome = location.pathname === '/'
  const product = productOf(location.pathname)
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

  /* 18 dil (locales.js): düğme dizisi sığmaz, yerel seçim kutusu kullanılır —
     telefonda işletim sisteminin kendi listesi açılır, klavye ve ekran okuyucu
     desteği hazır gelir. Görünen yüz: küre + dil kodu (başlıkta) ya da dilin
     kendi adı (çekmecede); kutu bu yüzün üstünde görünmez durur. */
  const langSwitch = (wide) => (
    <label className={`lang${wide ? ' lang--wide' : ''}`}>
      <Icon name="globe" size={15} className="lang__globe" />
      <span className="lang__current" aria-hidden="true">
        {wide ? localeOf(lang).label : lang.toUpperCase()}
      </span>
      <Icon name="chevron-right" size={14} className="lang__chev" />
      <select
        className="lang__select"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label={t.nav.language}
      >
        {LOCALES.map((l) => (
          <option key={l.code} value={l.code} lang={l.html}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  )

  return (
    <>
      <header className="nav" data-solid={String(solid)} data-product={product || undefined}>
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
            {langSwitch(false)}

            <NavCta product={product} t={t} className="btn btn--primary btn--sm nav__cta" />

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
              {langSwitch(true)}
              <NavCta product={product} t={t} className="btn btn--primary btn--full" onClick={() => setOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
