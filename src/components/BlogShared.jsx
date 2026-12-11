/**
 * Blog sayfalarinin paylastigi parcalar.
 * Ana sayfadaki blog onizleme bolumu kaldirildi (ziyaretciyi donusumden
 * uzaklastiran tek bolumdu); yazilar navigasyonda ve footerda.
 */
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { BLOG_LABELS } from '../content/blogLabels.js'
import { contentLang } from '../i18n/locales.js'

export { BLOG_LABELS }

/* Yazılar yalnız fr/en/tr: ek dilde İngilizcesi gösterilir; başlık ve özet
   kendi dil etiketini taşır (ekran okuyucu doğru telaffuz etsin). Kart
   altındaki "tüm yazılar" ziyaretçinin dilinde kalır. */
export function PostCard({ post, lang }) {
  const cl = contentLang(lang)
  const localized = post[cl] || post.en

  return (
    <Link to={`/blog/${post.slug}`} className="card card--interactive">
      <time className="post-card__date" dateTime={post.date}>
        {post.date}
      </time>
      <h3 className="post-card__title" lang={cl !== lang ? cl : undefined}>
        {localized.title}
      </h3>
      <p className="card__text" lang={cl !== lang ? cl : undefined}>
        {localized.excerpt}
      </p>
      <span className="card__foot btn btn--ghost" style={{ alignSelf: 'flex-start' }}>
        {(cl === lang && localized.readMore) || BLOG_LABELS[lang]?.all || BLOG_LABELS.en.all}
        <Icon name="arrow-right" size={15} className="btn__icon" />
      </span>
    </Link>
  )
}
