import { createContext, useContext, useState, useEffect, useLayoutEffect } from 'react'
import { translations } from './translations.js'
import { LANG_CODES, localeOf } from './locales.js'
import { isLoaded, loadLocale } from './registry.js'
import { isBot, langOfPath, pathIn } from './urlLang.js'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const LanguageContext = createContext(null)
const SUPPORTED = LANG_CODES

/* Anahtar v2: eskisi ("ozerlabs-lang") her açılışta otomatik yazılıyordu, bu
   yüzden "kullanıcı seçti" ile "tarayıcıdan tahmin edildi" ayırt edilemiyordu.
   Artık buraya YALNIZCA kullanıcının dil seçiciyi kullanması yazar. */
const STORAGE_KEY = 'ozerlabs-lang-v2'

/* Ülke → dil. Listede olmayan ülke İngilizce görür.
   Fransızca listesi: Fransa ve Fransızcanın resmî/yaygın olduğu komşular +
   Mağrip — işin müşteri kitlesi bu coğrafyada (CH ve BE bilerek fr kalır).
   Diğerleri sitenin 18 dilinin (locales.js) ana ülkeleri; Çin için yalnız
   basitleştirilmiş yazının kullanıldığı ülkeler. */
const COUNTRY_LANG = {
  TR: 'tr',
  FR: 'fr',
  BE: 'fr',
  CH: 'fr',
  LU: 'fr',
  MC: 'fr',
  MA: 'fr',
  DZ: 'fr',
  TN: 'fr',
  DE: 'de',
  AT: 'de',
  LI: 'de',
  ES: 'es',
  MX: 'es',
  AR: 'es',
  CO: 'es',
  CL: 'es',
  PE: 'es',
  VE: 'es',
  EC: 'es',
  GT: 'es',
  CU: 'es',
  BO: 'es',
  DO: 'es',
  HN: 'es',
  PY: 'es',
  SV: 'es',
  NI: 'es',
  CR: 'es',
  PA: 'es',
  UY: 'es',
  IT: 'it',
  SM: 'it',
  BR: 'pt',
  PT: 'pt',
  AO: 'pt',
  MZ: 'pt',
  PL: 'pl',
  RO: 'ro',
  MD: 'ro',
  CZ: 'cs',
  RU: 'ru',
  BY: 'ru',
  KZ: 'ru',
  KG: 'ru',
  SA: 'ar',
  AE: 'ar',
  EG: 'ar',
  QA: 'ar',
  KW: 'ar',
  BH: 'ar',
  OM: 'ar',
  JO: 'ar',
  LB: 'ar',
  IQ: 'ar',
  YE: 'ar',
  LY: 'ar',
  PS: 'ar',
  SD: 'ar',
  SY: 'ar',
  ID: 'id',
  CN: 'zh',
  SG: 'zh',
  JP: 'ja',
  KR: 'ko',
  AZ: 'az',
  IR: 'fa',
  AF: 'fa',
}

// A shared guide link may specify a reading language without overwriting
// the visitor's saved preference.
function guideLang() {
  if (!/^(\/en|\/tr)?\/blog\/ozerlabs-cad-guide\/?$/.test(window.location.pathname)) return null
  const code = new URLSearchParams(window.location.search).get('lang')
  return SUPPORTED.includes(code) ? code : ['hi', 'nl'].includes(code) ? 'en' : null
}

function okuSecim() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    return SUPPORTED.includes(v) ? v : null
  } catch {
    return null // gizli sekme / depolama kapalı
  }
}

/* Tarayıcının dil tercih sırası; ilk desteklenen dil alınır (pt-BR → pt, zh-CN → zh). */
function tarayiciDili() {
  const liste = navigator.languages?.length ? navigator.languages : [navigator.language || '']
  for (const tag of liste) {
    const code = String(tag).slice(0, 2).toLowerCase()
    if (SUPPORTED.includes(code)) return code
  }
  return null
}

/* İlk boyama senkron olmak zorunda: kullanıcının kendi seçimi, yoksa tarayıcı
   dili, o da tutmuyorsa sitenin varsayılanı (fr). Ülke bilgisi ağdan geldiği
   için bir adım sonra devreye girer. Ek dil ise main.jsx paketini ilk
   çizimden ÖNCE indirir (preloadInitialLang) — sayfa önce yanlış dilde
   görünüp sonra değişmez. */
export function baslangicDili() {
  if (typeof window === 'undefined') return 'fr'
  const adres = guideLang() || langOfPath(window.location.pathname)
  if (adres) return adres
  if (isBot(navigator.userAgent)) return 'fr'
  return okuSecim() || tarayiciDili() || 'fr'
}

export function preloadInitialLang() {
  return loadLocale(baslangicDili()).catch(() => false)
}

/* <html lang/dir>: ek dilin paketi henüz yoksa (ağ hatası) içerik İngilizce
   çizilir; etiket de ona uyar. */
function belgeyeYaz(code) {
  const loc = localeOf(code)
  document.documentElement.lang = loc.html
  document.documentElement.dir = loc.dir || 'ltr'
}

/** `initial` yalnız derlemede (entry-server.jsx) verilir. */
export function LanguageProvider({ children, initial }) {
  const [lang, setLangState] = useState(() => initial || baslangicDili())
  // Paketi gelmemiş dilde İngilizceye düşülür (yalnız ağ hatasında olur).
  const etkin = isLoaded(lang) ? lang : 'en'

  // Açık seçim kalıcıdır ve ülke tespitini kalıcı olarak devre dışı bırakır.
  const setLang = (code) => {
    if (!SUPPORTED.includes(code)) return
    // Seçilen dilin kendi adresi başkaysa oraya gidilir (/cad ↔ /en/cad).
    const hedef = pathIn(window.location.pathname, code)
    if (hedef !== window.location.pathname) {
      try {
        window.localStorage.setItem(STORAGE_KEY, code)
      } catch {
        /* depolama yoksa adresin dili yine geçerlidir; ek dilde tarayıcı dili */
      }
      const url = new URL(window.location.href)
      url.pathname = hedef
      if (guideLang()) url.searchParams.set('lang', code)
      window.location.assign(url.href)
      return
    }
    if (guideLang()) {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', code)
      window.history.replaceState(window.history.state, '', url)
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }))
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      /* depolama yoksa seçim yalnızca bu oturumda geçerli olur */
    }
    loadLocale(code)
      .then((ok) => ok && setLangState(code))
      .catch(() => {
        /* paket inmedi: mevcut dil kalır */
      })
  }

  // İlk boyamada da ürünler ve metin doğru yönde yer alsın.
  useIsoLayoutEffect(() => {
    belgeyeYaz(etkin)
  }, [etkin])

  // Ülkeye göre dil — yalnızca kullanıcı henüz kendi seçimini yapmadıysa.
  useEffect(() => {
    if (guideLang() || langOfPath(window.location.pathname) || okuSecim() || isBot(navigator.userAgent)) return

    const controller = new AbortController()

    ulkeKodu(controller.signal)
      .then(async (loc) => {
        if (!loc) return
        // Bilinen ülke kendi dilini, bilinmeyen ülke İngilizceyi alır.
        const hedef = COUNTRY_LANG[loc] || 'en'
        if (!(await loadLocale(hedef)) || controller.signal.aborted) return
        // Seçim değil tespit: localStorage'a yazılmaz, kullanıcı istediğinde
        // seçiciyle değiştirebilsin ve bir sonraki ziyarette yine ülkesi geçerli olsun.
        setLangState((mevcut) => (mevcut === hedef ? mevcut : hedef))
      })
      .catch(() => {
        /* ağ hatası veya iptal: tarayıcı dilinden gelen değer olduğu gibi kalır */
      })

    return () => controller.abort()
  }, [])

  const value = { lang: etkin, setLang, t: translations[etkin] }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/* Ülkeyi kendi origin'imizden okuruz: Cloudflare her sitede /cdn-cgi/trace
   sunar ve `loc=XX` satırında ziyaretçinin ülkesini verir. Üçüncü taraf bir
   IP servisine istek gitmez, ziyaretçinin IP'si dışarı çıkmaz. */
async function ulkeKodu(signal) {
  const res = await fetch('/cdn-cgi/trace', { signal })
  if (!res.ok) return null // yerel geliştirmede bu uç nokta yok
  return res.text().then((t) => t.match(/^loc=([A-Z]{2})$/m)?.[1] || null)
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
