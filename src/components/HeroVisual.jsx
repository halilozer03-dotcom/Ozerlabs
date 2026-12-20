import { useId } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { BENDIQ_PATH } from '../content/bendiqPage.js'
import { CAD_PATH, cadShot } from '../content/cadPage.js'
import { contentLang } from '../i18n/locales.js'
import Icon from './Icon.jsx'

// Tablet görsellerinin dil kapsamı /cad sayfasının metninden daha geniş.
const tabletLang = (lang) => (['az', 'cs', 'fa', 'id'].includes(lang) ? contentLang(lang) : lang)

const phone = '/bendiq-ana-ekran.webp'
const tablet = (lang) => cadShot(tabletLang(lang), 'tablet')

// Ek dil paketi ve ilk React çizimi beklenirken indirmeler başlasın.
export function preloadHero(lang) {
  // index.html yalnız Archivo ve Inter'in temel Latin dosyalarını yükler.
  // Girişte gereken ek karakterleri dil paketiyle eşzamanlı iste.
  const extended = ['tr', 'az', 'cs', 'pl', 'ro'].includes(lang)
  const fonts = ['jetbrains-mono-latin']
  if (extended) fonts.push('inter-latin-ext', 'archivo-latin-ext')
  for (const font of fonts) {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'font'
    link.type = 'font/woff2'
    link.crossOrigin = 'anonymous'
    link.href = `/fonts/${font}.woff2`
    document.head.append(link)
  }

  for (const href of [phone, tablet(lang)]) {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.fetchPriority = 'high'
    link.href = href
    document.head.append(link)
  }
}

function Product({ to, name, src, width, height, copy, platforms }) {
  const description = useId()
  return (
    <Link
      className="hero-visual__link"
      to={to}
      aria-label={copy.visualLink}
      aria-describedby={`${description}-caption ${description}-platforms`}
    >
      <span className="device">
        <img
          className="device__screen"
          src={src}
          alt={copy.visualAlt}
          width={width}
          height={height}
          style={{ aspectRatio: `${width} / ${height}` }}
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </span>
      <span className="device__caption">
        <strong><bdi>{name}</bdi> <Icon name="arrow-right" size={16} className="btn__icon" /></strong>
        <span id={`${description}-caption`}>{copy.visualCaption}</span>
        <span id={`${description}-platforms`} className="device__platforms">{platforms}</span>
      </span>
    </Link>
  )
}

export default function HeroVisual() {
  const { lang, t } = useLanguage()

  return (
    <div className="hero-visual hero-visual--pair">
      <div className="hero-visual__glow" aria-hidden="true" />
      <Product
        to={{ pathname: BENDIQ_PATH, hash: '#platformlar' }}
        name="BENDIQ"
        src={phone}
        width={698}
        height={1557}
        copy={t.hero.bendiq}
        platforms={
          <bdi dir="ltr">
            Android<span className="device__separator"> · </span>
            <br className="device__break" />iPhone · iPad
            <br />Windows · Linux
          </bdi>
        }
      />
      <Product
        to={CAD_PATH}
        name="Ozerlabs CAD"
        src={tablet(lang)}
        width={1180}
        height={820}
        copy={t.hero.cad}
        platforms={
          <>
            <bdi dir="ltr">
              Windows (Microsoft Store)<span className="device__separator"> · </span>
              <br className="device__break" />Linux (Snap)
            </bdi>
            <br />{t.hero.cad.browser}
          </>
        }
      />
    </div>
  )
}
