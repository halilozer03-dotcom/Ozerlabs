import manuals from '../content/cadGuide/interface.json'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import {
  cadPage, cadPreviewNotes,
  CAD_APP,
  CAD_STORE,
  cadShot,
  CAD_SHOT_W,
  CAD_SHOT_H,
  CAD_MOBILE_W,
  CAD_MOBILE_H,
} from '../content/cadPage.js'
import { CAD_GUIDE, guideTitle } from '../content/blog.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import Icon from './Icon.jsx'

/** Dışarı giden bağlantı: yeni sekme, ok ikonu. */
function OutLink({ href, className, children }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Icon name="arrow-up-right" size={16} className="btn__icon" />
    </a>
  )
}

function Points({ items }) {
  return (
    <ul className="bq-points">
      {items.map((pt) => (
        <li key={pt}>
          <Icon name="check" size={16} className="bq-points__icon" />
          <span>{pt}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Ozerlabs CAD tanıtım sayfası — /cad (15.12.2026, kullanıcı isteği:
 * "sistemli tanıtım: ne işe yarar, kimler için, arayüz detayları";
 * aynı gün: "telefonda ve bilgisayarda kullanılacak, verim, diğer
 * uygulamalarla fiyat farkı, fiyatlar yalnız lansmana özel").
 *
 * Akış: ne yapar (hero, gerçek ekran) → ne kazanırsınız → kimler için →
 * arayüz turu (4 masaüstü + 1 telefon karesi) → fiyat (lansman + Autodesk
 * karşılaştırması, kaynak ve tarihle) → sınırlar → SSS → tek eylem.
 *
 * Birincil eylem tek hedef: cad.ozerlabs.com (14 gün kartsız deneme).
 * Microsoft Store ikincil. Metin ve doğrulama notları: src/content/cadPage.js.
 * Ek dillerde (15 dil) sayfa İngilizce gösterilir, üstte not satırı vardır
 * (translations → metaliq.pageNote).
 */
export default function CadPage() {
  const { lang, t } = useLanguage()
  const previewNote = cadPreviewNotes[lang]
  const p = cadPage[lang] || cadPage.en
  const guideFallback = { cs: 'Příručka (EN)', az: 'Təlimat (EN)', fa: 'راهنما (EN)', id: 'Panduan (EN)' }
  const models = [['garde','verre'], ['escalier','escalier'], ['pergola','pergola'], ['forge','ferforge']]

  // Başlığın sahibi rota (bkz. hooks/useDocumentMeta.js).
  useDocumentMeta(p.meta?.title, p.meta?.description)

  return (
    <main id="main" className="bq cad" lang={lang}>
      {/* ---------- Hero ---------- */}
      <section className="hero bq-hero cad-hero" data-surface="void" aria-labelledby="cad-title">
        <div className="container hero__inner cad-hero__inner">
          <div className="hero__copy">
            <img className="cad-wordmark" src="/cad/vitrine/logo.svg" alt="OzerLabs CAD" width="272" height="60" />
            <a href="#prix" className="tag tag--brand bq-news">
              <Icon name="sparkles" size={13} />
              {p.hero.launch}
              <Icon name="arrow-down" size={13} />
            </a>
            <span className="eyebrow">{p.hero.eyebrow}</span>
            <h1 className="hero__title" id="cad-title">
              {p.hero.title} <span className="accent">{p.hero.accent}</span>
            </h1>
            <p className="hero__sub">{p.hero.sub}</p>

            <div className="hero__actions">
              <OutLink href={CAD_APP} className="btn btn--primary">
                {p.hero.cta}
              </OutLink>
              <OutLink href="https://snapcraft.io/ozerlabs-cad" className="btn btn--secondary">
                Linux · Snap Store
              </OutLink>
              <OutLink href={CAD_STORE} className="btn btn--secondary">
                {p.hero.ctaStore}
              </OutLink>
              <Link to={`/blog/${CAD_GUIDE}?lang=${manuals[lang] ? lang : 'en'}`} lang={lang} dir="auto" className="btn btn--ghost">{manuals[lang]?.strings[0] || guideFallback[lang] || guideTitle.en} →</Link>
            </div>

            <ul className="bq-trust">
              {p.hero.trust.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} className="bq-trust__icon" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <figure className="cad-shot cad-hero__shot">
            <a href={cadShot(lang, 'main')} target="_blank" rel="noopener noreferrer">
            <img
              src={cadShot(lang, 'main')}
              alt={p.hero.shotAlt}
              width={CAD_SHOT_W}
              height={CAD_SHOT_H}
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
            </a>
          {previewNote && <figcaption className="cad-preview-note">{previewNote}</figcaption>}
          </figure>
        </div>
        <div className="container cad-samples">
          {models.map(([file, label]) => (
            <a key={file} href={`/cad/vitrine/${file}.webp`} target="_blank" rel="noopener noreferrer">
              <img src={`/cad/vitrine/${file}.webp`} alt="" width="360" height="200" />
              <span>{t.metaliq.types.items[label]}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- Ne kazanırsınız ---------- */}
      <section className="section" data-surface="raise" aria-labelledby="cad-value">
        <div className="container">
          <SectionHead id="cad-value" eyebrow={p.value.eyebrow} title={p.value.title} sub={p.value.sub === p.hero.sub ? undefined : p.value.sub} />
          <ul className="grid grid--4">
            {p.value.items.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 4) * 70}>
                <article className="card">
                  <span className="icon-badge icon-badge--sm">
                    <Icon name={c.icon} size={21} />
                  </span>
                  <h3 className="card__title">{c.title}</h3>
                  <p className="card__text">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Kimler için ---------- */}
      <section className="section" data-surface="base" aria-labelledby="cad-who">
        <div className="container">
          <SectionHead id="cad-who" eyebrow={p.who.eyebrow} title={p.who.title} />
          <ul className="grid grid--4">
            {p.who.roles.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 4) * 70}>
                <article className="card">
                  <span className="tag tag--brand bq-role">{r.who}</span>
                  <h3 className="card__title">{r.title}</h3>
                  <p className="card__text">{r.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Arayüz turu ---------- */}
      <section className="section" id="interface" data-surface="raise" aria-labelledby="cad-tour">
        <div className="container">
          <SectionHead id="cad-tour" eyebrow={p.tour.eyebrow} title={p.tour.title} sub={p.tour.sub} />
          <ol className="cad-tour">
            {p.tour.steps.map((s, i) => (
              <Reveal as="li" className="cad-tour__step" key={s.shot}>
                <figure className="cad-shot">
                  <a href={cadShot(lang, s.shot)} target="_blank" rel="noopener noreferrer">
                    <img
                      src={cadShot(lang, s.shot)}
                      alt={s.alt}
                      width={CAD_SHOT_W}
                      height={CAD_SHOT_H}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                </figure>
                <div className="cad-tour__body">
                  <span className="bq-step__n">{i + 1}</span>
                  <h3 className="card__title">{s.title}</h3>
                  <Points items={s.points} />
                </div>
              </Reveal>
            ))}
            <Reveal as="li" className="cad-tour__step cad-tour__step--mobile">
              <figure className="cad-shot cad-shot--phone">
                <img
                  src={cadShot(lang, 'mobile')}
                  alt={p.tour.mobile.alt}
                  width={CAD_MOBILE_W}
                  height={CAD_MOBILE_H}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div className="cad-tour__body">
                <span className="icon-badge icon-badge--sm">
                  <Icon name="smartphone" size={21} />
                </span>
                <h3 className="card__title">{p.tour.mobile.title}</h3>
                <p className="card__text">{p.tour.mobile.text}</p>
              </div>
            </Reveal>
          </ol>
        </div>
      </section>

      {/* ---------- Fiyat: lansman + karşılaştırma ---------- */}
      <section className="section" id="prix" data-surface="base" aria-labelledby="cad-price">
        <div className="container">
          <SectionHead id="cad-price" eyebrow={p.price.eyebrow} title={p.price.title} sub={p.price.sub} />
          <div className="cad-price">
            <Reveal className="card cad-price__plans">
              <span className="tag tag--brand">{p.price.tag}</span>
              <ul className="cad-plans">
                {p.price.plans.map((pl) => (
                  <li className="cad-plan" key={pl.name}>
                    <span className="cad-plan__name">{pl.name}</span>
                    <span className="cad-plan__price">
                      {pl.price} <span className="cad-plan__per">{pl.per}</span>
                    </span>
                    {pl.note && <span className="cad-plan__note">{pl.note}</span>}
                  </li>
                ))}
              </ul>
              <p className="bq-platform__note">{p.price.free}</p>
              <div className="card__foot">
                <OutLink href={CAD_APP} className="btn btn--secondary btn--full">
                  {p.price.cta}
                </OutLink>
              </div>
            </Reveal>

            <Reveal className="cad-price__compare" delay={90}>
              <h3 className="metaliq__h">{p.price.compareTitle}</h3>
              <div className="metaliq__table-wrap" tabIndex={0} role="region" aria-label={p.price.compareTitle}>
                <table className="cutlist cad-compare">
                  <thead>
                    <tr>
                      {p.price.cols.map((c, i) => (
                        <th scope="col" key={c} className={i ? 'cutlist__num' : undefined}>
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.price.rows.map(([name, month, year], i) => (
                      <tr key={name} className={i === 0 ? 'cad-compare__us' : undefined}>
                        <th scope="row">{name}</th>
                        <td className="cutlist__num cutlist__data">{month}</td>
                        <td className="cutlist__num cutlist__data">{year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="metaliq__example-note">{p.price.compareNote}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Sınırlar + SSS ---------- */}
      <section className="section" data-surface="raise" aria-labelledby="cad-faq">
        <div className="container container-read">
          <Reveal className="bq-limits cad-limits">
            <h3 className="bq-limits__title">
              <Icon name="shield" size={20} />
              {p.limits.title}
            </h3>
            <ul className="bq-limits__list">
              {p.limits.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </Reveal>

          <SectionHead id="cad-faq" title={p.faq.title} />
          <div className="bq-faq">
            {p.faq.items.map((f) => (
              <details className="bq-faq__item" key={f.q}>
                <summary className="bq-faq__q">
                  {f.q}
                  <Icon name="chevron-right" size={18} className="bq-faq__chev" />
                </summary>
                <p className="bq-faq__a">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Tek eylem ---------- */}
      <section className="section bq-final" data-surface="void" aria-labelledby="cad-final">
        <div className="container">
          <Reveal className="bq-final__inner">
            <h2 className="section-title" id="cad-final">
              {p.final.title}
            </h2>
            <p className="section-sub">{p.final.sub}</p>
            <div className="hero__actions bq-final__actions">
              <OutLink href={CAD_APP} className="btn btn--primary">
                {p.final.cta}
              </OutLink>
              <OutLink href="https://snapcraft.io/ozerlabs-cad" className="btn btn--secondary">
                Linux · Snap Store
              </OutLink>
              <OutLink href={CAD_STORE} className="btn btn--secondary">
                {p.hero.ctaStore}
              </OutLink>
            </div>
            <Link to={{ pathname: '/', hash: '#iletisim' }} className="btn btn--ghost">
              {p.final.contact}
              <Icon name="arrow-right" size={16} className="btn__icon" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
