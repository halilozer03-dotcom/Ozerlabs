import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext.jsx'

import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Metaliq from './components/Metaliq.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Pricing from './components/Pricing.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BlogList from './components/BlogList.jsx'
import BlogPost from './components/BlogPost.jsx'
import BendiqPage from './components/BendiqPage.jsx'
import { BENDIQ_PATH } from './content/bendiqPage.js'
import CadPage from './components/CadPage.jsx'
import { CAD_PATH } from './content/cadPage.js'
import { LEGACY_SLUGS } from './content/redirects.js'
import { useDocumentMeta } from './hooks/useDocumentMeta.js'

/**
 * Rota değişiminde konumlandırma:
 * hash varsa ilgili bölüme, yoksa sayfa başına.
 * Hedefin üstündeki boşluk CSS'teki scroll-margin-top ile verilir.
 */
function ScrollManager() {
  const { hash, pathname, key } = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' : 'smooth'

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    // Hedef bölüm henüz boyanmamış olabilir — bir kare bekle.
    const frame = window.requestAnimationFrame(() => {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior, block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
    // key: aynı #hash'e ikinci kez gidildiğinde de kaydırılsın
    // (hero'daki kitle düğmeleri aynı #projeler'e farklı süzgeçle iner).
  }, [hash, pathname, key])

  return null
}

/**
 * Hiçbir rota eşleşmediğinde devreye girer (bilinmeyen adres — Cloudflare SPA
 * fallback yüzünden uygulama yine de açılır). Ekrana hiçbir şey basmaz;
 * bilinmeyen adresin gövde davranışı bugünküyle birebir aynı kalır. Tek işi
 * sekmede bir önceki sayfanın başlığının kalmasını engellemek: sitenin
 * varsayılan başlığını ziyaretçinin dilinde yazar. Böylece HER rota durumunda
 * başlığın tek ve belirli bir sahibi olur.
 */
function DefaultMeta() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta?.title, t.meta?.description)
  return null
}

function SkipLink() {
  const { t } = useLanguage()
  return (
    <a className="skip-link" href="#main">
      {t.nav.skip}
    </a>
  )
}

/**
 * Ana sayfa sekiz bölüm:
 * Hero (görsel BENDIQ) → Projeler (öne çıkan kart BENDIQ; kullanıcı kararı
 * 15.11.2026: BENDIQ yeniden ön planda — 07.10'da METALIQ hero'nun altına
 * alınmıştı) → Hizmetler → METALIQ (projelerdeki kartı buraya iner) →
 * Çalışma biçimi (eski Hakkımızda + Süreç) → Kapsam →
 * İletişim (eski CTA bandı burada) → Footer (son yazılar burada).
 * Zemin ritmi korunur: void → raise → base → raise → base → raise → base → void.
 *
 * Blog önizlemesi ana sayfadan indi: ziyaretçiyi dönüşümden
 * uzaklaştıran tek bölümdü. Yazılar navigasyonda ve footer'da.
 */
function Home() {
  const { t } = useLanguage()

  /* Sunucudan gelen kabuk fr'dir (index.html). Ziyaretçi başka bir dildeyse
     sekmedeki başlık ve arama sonucu açıklaması da o dile geçmeli — bugüne
     kadar yalnızca <html lang> değişiyordu. Blog sayfaları da aynı hook'u
     kullanır; başlığı yazan tek yer odur. Optional chaining bilerek: eksik
     bir çeviri anahtarı en fazla başlığın güncellenmemesine yol açsın, ASLA
     uygulamayı düşürüp beyaz ekran vermesin. */
  useDocumentMeta(t.meta?.title, t.meta?.description)

  return (
    <main id="main">
      <Hero />
      <Projects />
      <Services />
      <Metaliq />
      <About />
      <Pricing />
      <Contact />
    </main>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollManager />
        <SkipLink />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          {/* BENDIQ'in kendi tanıtım sayfası — yalnız ürünü anlatır. */}
          <Route path={BENDIQ_PATH} element={<BendiqPage />} />
          {/* Ozerlabs CAD'in tanıtım sayfası (15.12.2026). */}
          <Route path={CAD_PATH} element={<CadPage />} />
          {/* Adresi değişmiş yazılar yenisine yönlendirilir: paylaşılmış
              bağlantılar ve arama sonuçları kırılmaz. Liste tek kaynaktan
              (src/content/redirects.js) gelir; aynı listeden derleme anında
              eski adres için kanonik hedefi doğru gösteren statik sayfa da
              üretilir. */}
          {Object.entries(LEGACY_SLUGS).map(([oldSlug, newSlug]) => (
            <Route
              key={oldSlug}
              path={`/blog/${oldSlug}`}
              element={<Navigate to={`/blog/${newSlug}`} replace />}
            />
          ))}
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* Yalnızca <head> sahipliği için — gövde çıktısı yok, bkz. DefaultMeta.
              404 sayfası EKLEMEZ: bilinmeyen adresin görünen davranışı aynı kalır. */}
          <Route path="*" element={<DefaultMeta />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  )
}
