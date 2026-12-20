import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { preloadHero } from './components/HeroVisual.jsx'
import { baslangicDili, preloadInitialLang } from './i18n/LanguageContext.jsx'
import './index.css'

// Beliren-içerik animasyonunun başlangıç (gizli) hâlini yalnızca JS
// gerçekten çalışıyorsa aç. Aksi hâlde bölümler opacity:0'da kalırdı.
if (typeof IntersectionObserver !== 'undefined') {
  document.documentElement.classList.add('js-reveal')
}

if (window.location.pathname === '/') preloadHero(baslangicDili())

// Dil sağlayıcısı App içinde kuruluyor — burada ikinci kez sarmalamaya gerek yok.
// Ziyaretçinin dili ek dillerden biriyse (de, ja …) paketi ilk çizimden önce
// iner; fr/en/tr ana pakette olduğu için beklemeden çizilir.
preloadInitialLang().finally(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
