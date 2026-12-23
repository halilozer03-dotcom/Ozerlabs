import { useParams, useHref, Link } from 'react-router-dom'
import { marked } from 'marked'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { blogPostTitle } from '../content/brand.js'
import { lazy, Suspense } from 'react'
import { posts, CAD_GUIDE } from '../content/blog.js'
import { guideLink } from '../content/cadGuide/link.js'
import { BLOG_LABELS } from './BlogShared.jsx'
import { contentLang } from '../i18n/locales.js'
import manuals from '../content/cadGuide/interface.json'
import { useLocation } from 'react-router-dom'
import { cadPage, CAD_APP } from '../content/cadPage.js'
import { bendiqPage, BENDIQ_PATH } from '../content/bendiqPage.js'
import NotFound from './NotFound.jsx'
import Icon from './Icon.jsx'

const Manual = lazy(() => import('./CadManual.jsx'))

export default function BlogPost() {
  const { slug } = useParams()
  const root = useHref('/') // '/', '/en' ya da '/tr'
  const { lang, t } = useLanguage()
  const post = posts.find((p) => p.slug === slug)
  // Yazılar fr/en/tr: ek dilde İngilizcesi gösterilir ve bu açıkça yazılır.
  const location = useLocation()
  const guide = slug === CAD_GUIDE
  const requested = new URLSearchParams(location.search).get('lang')
  const chosen = Object.hasOwn(manuals, requested) ? requested : lang
  const cl = guide && Object.hasOwn(manuals, chosen) ? chosen : contentLang(lang)
  const strings = guide ? manuals[cl].strings : null
  const manual = guideLink(lang)
  const localized = guide ? { title: strings[0], content: strings[17], excerpt: strings[17] } : post ? post[cl] || post.en : null
  const labels = BLOG_LABELS[lang] || BLOG_LABELS.en

  // SEO: başlık ve açıklama yazıya ve dile göre güncellenir.
  // Yazı bulunamazsa (veya o dilde metni yoksa) BOŞ BIRAKILMAZ — sitenin
  // varsayılanı yazılır. Boş bırakmak sekmede bir önceki sayfanın başlığını
  // kalıcı hale getirirdi.
  // Hook koşulsuz ve erken return'ün ÜSTÜNDE çağrılır — hook sırası değişmez.
  useDocumentMeta(
    localized ? blogPostTitle(localized) : t.meta?.title,
    localized ? localized.excerpt : t.meta?.description,
  )

  if (!post) return <NotFound />

  // Yazı bir ürünü anlatıyorsa sondaki eylem o ürünün denemesidir; web işi
  // teklifi yalnız stüdyo yazılarında kalır (bkz. blog.js product).
  const cad = post.product === 'cad' ? cadPage[contentLang(lang)] : null
  const bendiq = post.product === 'bendiq' ? bendiqPage[lang] || bendiqPage.en : null

  return (
    <main className="section blog-page" id="main">
      <div className={slug === CAD_GUIDE ? "container" : "container-read"}>
        <Link to="/blog" className="btn btn--ghost" style={{ marginBottom: 'var(--space-6)' }}>
          <Icon name="arrow-right" size={15} style={{ transform: 'rotate(180deg)' }} />
          {labels.back}
        </Link>

        {!guide && cl !== lang && labels.langNote && <p className="lang-note">{labels.langNote}</p>}

        <article lang={cl} dir={guide ? (cl === "ar" ? "rtl" : "ltr") : undefined}>
          <header style={{ marginBottom: 'var(--space-10)' }}>
            <time className="post-card__date" dateTime={post.date}>
              {post.date}
            </time>
            <h1 className="section-title" style={{ fontSize: 'var(--fs-h1)' }}>
              {localized.title}
            </h1>
          </header>

          {slug === CAD_GUIDE ? (
            <Suspense fallback={<p>{localized.content}</p>}>
              <Manual key={cl} lang={cl} intro={localized.content} />
            </Suspense>
          ) : (
            <>
              {['ozerlabs-cad-interface-visite-guidee', 'ozerlabs-cad-logiciel-cao-metallerie', 'liste-de-debit-plan-de-coupe-chutes'].includes(slug) && (
                <Link to={manual.to} lang={manual.lang} dir="auto" className="btn btn--secondary" style={{ marginBottom: 'var(--space-6)' }}>
                  {manual.title} →
                </Link>
              )}
              <div className="prose" dangerouslySetInnerHTML={{ __html: marked.parse(localized.content).replaceAll('href="/', `href="${root === '/' ? '' : root}/`) }} />
            </>
          )}
        </article>

        {/* Yazı sonu CTA: blog dönüşüm hunisinin girişidir.
            Okuyucu buraya geldiyse konuya zaten ilgili. */}
        <aside className="post-cta">
          <div>
            <h2 className="post-cta__title">{(cad || bendiq)?.final.title || labels.ctaTitle}</h2>
            <p className="post-cta__text">{(cad || bendiq)?.final.sub || labels.ctaText}</p>
          </div>
          {cad ? (
            <a href={CAD_APP} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              {cad.hero.cta}
              <Icon name="arrow-up-right" size={16} className="btn__icon" />
            </a>
          ) : (
            <Link
              to={bendiq ? { pathname: BENDIQ_PATH, hash: '#platformlar' } : { pathname: '/', hash: '#iletisim' }}
              className="btn btn--primary"
            >
              {bendiq ? t.nav.ctaTrial : labels.ctaBtn}
              <Icon name="arrow-right" size={16} className="btn__icon" />
            </Link>
          )}
        </aside>

        <Link to="/blog" className="btn btn--secondary btn--sm">
          <Icon name="arrow-right" size={15} style={{ transform: 'rotate(180deg)' }} />
          {labels.back}
        </Link>
      </div>
    </main>
  )
}
