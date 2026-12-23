import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { BRAND } from '../content/brand.js'
import Icon from './Icon.jsx'

/**
 * Bilinmeyen adres. Sunucu bu sayfayı gerçek 404 koduyla verir
 * (dist/404.html, wrangler.toml → not_found_handling). Eskiden her yanlış
 * adres 200 + boş gövde dönüyordu.
 */
export default function NotFound() {
  const { t } = useLanguage()
  useDocumentMeta(`${t.notFound.title} — ${BRAND}`, t.notFound.text)

  return (
    <main className="section blog-page" id="main">
      <div className="container-read">
        <h1 className="section-title">{t.notFound.title}</h1>
        <p className="section-sub">{t.notFound.text}</p>
        <div className="hero__actions not-found__actions">
          <Link to="/" className="btn btn--primary">
            {t.notFound.home}
            <Icon name="arrow-right" size={16} className="btn__icon" />
          </Link>
          <Link to="/bendiq" className="btn btn--secondary">BENDIQ</Link>
          <Link to="/cad" className="btn btn--secondary">Ozerlabs CAD</Link>
        </div>
      </div>
    </main>
  )
}
