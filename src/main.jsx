import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { preloadHero } from './components/HeroVisual.jsx'
import { baslangicDili, preloadInitialLang } from './i18n/LanguageContext.jsx'
import { pathIn } from './i18n/urlLang.js'
import './index.css'

// HTML gövdesi derlemede adresin dilinde çizilmiş gelir (scripts/prerender.mjs).
// Bilerek hydrate edilmez: ziyaretçinin dili farklı olabilir, React kendi
// çizimini ilk commit'te bu gövdenin yerine koyar.
if (pathIn(window.location.pathname, 'fr') === '/') preloadHero(baslangicDili())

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
