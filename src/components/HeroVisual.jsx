import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { BENDIQ_PATH } from '../content/bendiqPage.js'
import { CAD_PATH, cadShot, cadPreviewNotes, cadPage } from '../content/cadPage.js'
import Icon from './Icon.jsx'

export default function HeroVisual() {
  const { t, lang } = useLanguage()
  const products = [
    { name: 'BENDIQ', to: { pathname: BENDIQ_PATH, hash: '#platformlar' }, shot: '/bendiq-windows.webp', label: t.hero.visualLink },
    { name: 'OzerLabs CAD', to: CAD_PATH, shot: cadShot(lang, 'main'), label: (cadPage[lang] || cadPage.en).hero.cta },
  ]
  return (
    <div className="product-showcase">
      {products.map(item => (
        <Link key={item.name} to={item.to} className="product-preview">
          <strong dir="ltr">{item.name}</strong>
          <img width="1200" height="720" src={item.shot} alt="" decoding="async" fetchpriority="high" />
          {item.to === CAD_PATH && cadPreviewNotes[lang] && <small>{cadPreviewNotes[lang]}</small>}
          <span>{item.label}<Icon name="arrow-right" size={18} /></span>
        </Link>
      ))}
    </div>
  )
}
