/* Blog sayfalarının arayüz metinleri. fr/en/tr burada; ek dillerinki kendi
   paketlerinde (src/i18n/extra/<kod>.js → blog) ve seçilince buraya eklenir.

   langNote: blog yazıları yalnız fr/en/tr yazılmıştır; ek dilde okuyan ziyaretçi
   yazının İngilizcesini görür ve bunu bu satırdan öğrenir. Ana dillerde yazı
   kendi dilinde olduğu için boştur ve gösterilmez.
   Node'dan da import edilir (prerender) — içine React/JSX konulmaz. */
export const BLOG_LABELS = {
  fr: {
    section: 'Derniers articles',
    all: 'Tous les articles',
    back: 'Tous les articles',
    ctaTitle: 'Un projet de ce type ?',
    ctaText: "Dites-moi ce que vous voulez construire ; on en parle sans engagement.",
    ctaBtn: 'Devis gratuit',
    langNote: '',
  },
  en: {
    section: 'Latest articles',
    all: 'All articles',
    back: 'All posts',
    ctaTitle: 'Working on something like this?',
    ctaText: 'Tell me what you want to build — the first conversation costs nothing.',
    ctaBtn: 'Get a free quote',
    langNote: '',
  },
  tr: {
    section: 'Son Yazılar',
    all: 'Tüm yazılar',
    back: 'Tüm yazılar',
    ctaTitle: 'Benzer bir işin mi var?',
    ctaText: 'Ne yapmak istediğini yaz; ilk görüşme hiçbir şeye mal olmaz.',
    ctaBtn: 'Ücretsiz teklif al',
    langNote: '',
  },
}
