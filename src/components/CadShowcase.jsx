import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CAD_SHOWCASE_MEDIA } from '../content/cadShowcase.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import Icon from './Icon.jsx'

/**
 * Tanıtım videosu: sessiz döngü, yalnız görünürken oynar.
 * preload="none" — sayfanın ilk yüklemesine tek bayt eklemez; ilk play()
 * çağrısında iner. Hareket azaltma tercihinde kendiliğinden oynamaz.
 * Ziyaretçi kendisi durdurursa bir daha otomatik başlatılmaz.
 */
function DemoVideo({ label }) {
  const ref = useRef(null)
  const { video } = CAD_SHOWCASE_MEDIA

  useEffect(() => {
    const v = ref.current
    if (!v) return
    // React `muted` özniteliğini DOM'a yazmıyor; sessiz otomatik oynatma
    // politikası özelliği okuduğu için elle verilir.
    v.muted = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    let ownPause = false
    let userStopped = false
    const onPause = () => {
      if (!ownPause) userStopped = true
      ownPause = false
    }
    v.addEventListener('pause', onPause)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (userStopped) return
        if (entry.isIntersecting) {
          v.play().catch(() => {})
        } else if (!v.paused) {
          ownPause = true
          v.pause()
        }
      },
      { threshold: 0.5 }
    )
    io.observe(v)
    return () => {
      io.disconnect()
      v.removeEventListener('pause', onPause)
    }
  }, [])

  return (
    <video
      ref={ref}
      className="cad-showcase__video"
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={label}
      controls
      loop
      playsInline
      preload="none"
    />
  )
}

/**
 * Ozerlabs CAD'in KENDİ 3D görüntüleyicisi (CAD aracının "vitrin" derlemesi —
 * cims-cad `vite.vitrine.config.js`, dosyalar public/showcase/ozerlabs-cad/3d/).
 * Kullanıcı 12.10.2026: basit yeniden çizim değil, güncel CAD; ölçüleri
 * aç/kapa gibi araçlar içinde çalışsın; 11 iş türü; alın bağlantı.
 * Canlı araca bağlantı DEĞİL: düzenleme ve dışa aktarım vitrin derlemesinde
 * yok. ~750 kB (gzip) olduğu için iframe yalnız bölüme 400 px kala yüklenir.
 * Görüntüleyici her dilde Fransızca (kullanıcı 12.10.2026; metinde söyleniyor).
 */
function LiveViewer({ m }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Reveal className="cad-showcase__model">
      <div className="live-viewer__head">
        <h3 className="cad-showcase__h">{m.title}</h3>
        <p className="live-viewer__text">{m.text}</p>
      </div>
      <div className="live-viewer__stage" ref={ref}>
        {near && (
          <iframe
            className="live-viewer__frame"
            src="/showcase/ozerlabs-cad/3d/index.html"
            title={m.frameTitle}
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
          />
        )}
      </div>
      <p className="live-viewer__note">{m.note}</p>
    </Reveal>
  )
}

/**
 * Ozerlabs CAD vitrini. Ana mesaj: basit bir 3D görsel değil — atölyeye giden belgeler.
 * Sıra: video + çıktılar → gerçek kesim listesi + belge sayfaları →
 * 11 iş türü → denetimler ve sınırlar → ürün sayfası (/cad).
 *
 * Tablo 2000 mm korkuluk dosyasından (91653E9C), not 3200 mm örneğinden;
 * araç değişirse translations.js → cadShowcase.example 18 dilde birlikte
 * güncellenir. "AutoCAD entegre" gibi test edilmemiş iddia yazılmaz:
 * yazılan, DXF'in biçimi (R12, mm, katmanlar).
 */
export default function CadShowcase() {
  const { t } = useLanguage()
  const m = t.cadShowcase
  const { tiles, docs } = CAD_SHOWCASE_MEDIA

  return (
    <section id="ozerlabs-cad" className="section cad-showcase" data-surface="raise" aria-labelledby="cad-showcase-title">
      <div className="container">
        <SectionHead id="cad-showcase-title" eyebrow={m.eyebrow} title={m.title} sub={m.sub} />

        {/* ---------- Video + atölyeye giden belgeler ---------- */}
        <div className="cad-showcase__lead">
          <Reveal className="cad-showcase__stage">
            <DemoVideo label={m.video} />
          </Reveal>

          <Reveal className="cad-showcase__outputs" delay={90}>
            <h3 className="cad-showcase__h">{m.outputsTitle}</h3>
            <ul className="cad-showcase__output-list">
              {m.outputs.map((o) => (
                <li className="cad-showcase__output" key={o.icon}>
                  <span className="icon-badge icon-badge--sm">
                    <Icon name={o.icon} size={21} />
                  </span>
                  <div className="cad-showcase__output-body">
                    <h4 className="cad-showcase__output-title">
                      {o.title}
                      <span className="tag">{o.formats}</span>
                    </h4>
                    <p className="cad-showcase__output-text">{o.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ---------- Kanıt: gerçek kesim listesi + belge sayfaları ---------- */}
        <div className="cad-showcase__proof">
          <Reveal className="cad-showcase__example">
            <h3 className="cad-showcase__h">{m.example.title}</h3>
            {/* Dar ekranda tablo kendi içinde kayar; sayfa yatay taşmaz. */}
            <div className="cad-showcase__table-wrap" tabIndex={0} role="region" aria-label={m.example.caption}>
              <table className="cutlist">
                <caption>{m.example.caption}</caption>
                <thead>
                  <tr>
                    {m.example.cols.map((c, i) => (
                      <th scope="col" key={c} className={i >= 3 ? 'cutlist__num' : undefined}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {m.example.rows.map(([mark, part, profile, length, qty]) => (
                    <tr key={mark}>
                      <th scope="row" className="cutlist__mark">
                        {mark}
                      </th>
                      <td>{part}</td>
                      <td className="cutlist__mono">{profile}</td>
                      <td className="cutlist__num cutlist__data">{length}</td>
                      <td className="cutlist__num">{qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="cad-showcase__example-note">{m.example.note}</p>
          </Reveal>

          <Reveal className="cad-showcase__docs" delay={90}>
            <h3 className="cad-showcase__h">{m.docs.title}</h3>
            <ul className="cad-showcase__doc-grid">
              {m.docs.items.map((d) => {
                const media = docs[d.key]
                return (
                  <li key={d.key}>
                    {/* Tam sayfa yeni sekmede: ziyaretçi ölçüleri okuyabilsin. */}
                    <a className="cad-showcase__doc" href={media.full} target="_blank" rel="noopener noreferrer">
                      <img
                        src={media.src}
                        alt={d.alt}
                        width={media.width}
                        height={media.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="cad-showcase__doc-caption">
                        <span>
                          <bdi dir="ltr" className="cad-showcase__doc-ref">{media.ref}</bdi>
                          {d.caption}
                        </span>
                        <Icon name="arrow-up-right" size={15} />
                        <span className="sr-only"> ({m.docs.open})</span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <LiveViewer m={m.model} />

        {/* ---------- 11 iş türü ---------- */}
        <Reveal className="cad-showcase__types">
          <h3 className="cad-showcase__h">{m.types.title}</h3>
          <ul className="cad-showcase__type-grid">
            {tiles.map((tile) => (
              <li key={tile.key}>
                <figure className="cad-showcase__type">
                  <img
                    src={tile.src}
                    alt=""
                    width={tile.width}
                    height={tile.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{m.types.items[tile.key]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ---------- Denetimler, sınırlar ve tek eylem ---------- */}
        <div className="cad-showcase__close">
          <Reveal className="cad-showcase__checks">
            <h3 className="cad-showcase__h">{m.checks.title}</h3>
            <ul className="cad-showcase__check-list">
              {m.checks.items.map((c) => (
                <li key={c}>
                  <Icon name="check" size={18} className="cad-showcase__check" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="cad-showcase__cta" delay={90}>
            {/* 15.12.2026: ürün canlı ve satışta (Ozerlabs CAD, cad.ozerlabs.com) —
                bölümün tek eylemi artık demo talebi değil, ürünün kendi sayfası /cad. */}
            <Link to="/cad" className="btn btn--primary btn--full">
              {m.cta}
              <Icon name="arrow-right" size={16} className="btn__icon" />
            </Link>
            <p className="cad-showcase__licence">{m.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
