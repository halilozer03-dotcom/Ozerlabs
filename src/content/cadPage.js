/* Ozerlabs CAD tanıtım sayfası (/cad) — metin ve medya tek kaynak.

   Her iddia ürün kaynağından doğrulandı (15.12.2026):
   - Microsoft Store canlı ürün verisi (9PBHXL4R1L81, "Ozerlabs CAD"): ouvrages
     listesi, belgeler (liste de débit CSV/PDF, dossier PDF A4/A3, DXF pièces +
     DXF découpe laser tôle seule, STL, métré et devis), NF P01-012, BROUILLON,
     "Dessin CAO libre en 2D / 3D, avec import et export DXF", "Vos projets
     restent sur votre ordinateur", "Interface en 16 langues", "doivent être
     vérifiés par un professionnel".
   - cims-cad master (cad-tool/DEVAM_NOTU.md, 14.12.2026) satış modeli CANLI:
     kartsız 14 gün tam sürüm Google girişiyle (hesap başına bir kez); sonra
     ekranda tasarım + FİLİGRANLI PDF ücretsiz; DXF / CSV / STL / kayıt yalnız
     deneme ya da abonelik. Stripe 19 € / ay, 190 € / yıl. Vergi davranışı
     belirtilmemiş → HT/TTC iddiası YOK.
   - "Tarif de lancement / yalnız lansmana özel" kullanıcı kararı (15.12.2026,
     birebir: "bu ücretlerin sadece lansmana özel olduğunu vurgula"). Bitiş
     tarihi YOK, sayaç YOK (sahte aciliyet yasak); sonraki fiyat yazılmaz.
   - Rakip fiyatlar: autodesk.com/fr/products/autocad/buy ve
     /autocad-lt/buy, 15.12.2026 Chrome'da okundu: AutoCAD 2 226 € / an
     (186 € / mois paiement annuel) · 276 € mensuel; AutoCAD LT 582 € / an
     (49 € / mois annuel) · 72 € mensuel — "TVA estimée incluse". Fiyat
     değişirse tablo + blog yazısı birlikte güncellenir.
   - Ekran kareleri public/cad/<dil>/: canlı cad.ozerlabs.com, başsız Chrome
     1600×960 (masaüstü) ve 390×844 @2x (telefon), dil localStorage
     cims-cad-lang ile; çekim betiği scratchpad'de (kalıcı değil). Arayüz
     değişirse kareler yeniden çekilir.
   - YAZILMAYANLAR: ölçülmemiş süre / verim yüzdesi ("x kat hızlı"), Mac'te
     test, AutoCAD'de DXF açılışı, mühendislik hesabı (yok).

   Bu dosya Node'dan da import edilir (prerender) — içine React/JSX konulmaz. */

export const CAD_PATH = '/cad'
export const CAD_APP = 'https://cad.ozerlabs.com/'
export const CAD_STORE = 'https://apps.microsoft.com/detail/9PBHXL4R1L81'

// Preview translations are limited to the marketing screenshots.
export const cadPreviewNotes = {
  cs: 'Náhled českého rozhraní. Čeština zatím není v aplikaci dostupná.',
  id: 'Pratinjau antarmuka bahasa Indonesia. Bahasa ini belum tersedia di aplikasi.',
  az: 'Azərbaycan dilində interfeysin önizləməsi. Bu dil hələ tətbiqdə mövcud deyil.',
  fa: 'پیش‌نمایش رابط فارسی. زبان فارسی هنوز در برنامه در دسترس نیست.',
}
export const CAD_SHOTS = ['main', 'types', 'metre', 'draw']
export const cadShot = (lang, key) => `/cad/${lang}/${key}.webp`
export const CAD_SHOT_W = 1200
export const CAD_SHOT_H = 720
export const CAD_MOBILE_W = 480
export const CAD_MOBILE_H = 1039

export const cadPage = {
  fr: {
    meta: {
      title: 'Ozerlabs CAD — Logiciel CAO métallerie : garde-corps, escalier, portail',
      description:
        "Logiciel de CAO pour serruriers-métalliers : des cotes au modèle 3D, liste de débit, plan de coupe, devis, dossier de fabrication PDF et DXF laser. Sur ordinateur et téléphone, 14 jours d'essai gratuit.",
    },
    hero: {
      launch: 'Tarif de lancement : 19 € / mois',
      eyebrow: 'Logiciel de CAO pour la serrurerie-métallerie',
      title: "Des cotes aux documents d'atelier,",
      accent: 'sans redessiner',
      sub: 'Saisissez vos cotes, vérifiez le modèle 3D et ajoutez vos prix au devis. Les PDF gratuits portent un filigrane. Enregistrement, DXF, CSV et STL avec essai ou abonnement.',
      cta: 'Essayer 14 jours gratuitement',
      ctaStore: 'Microsoft Store',
      trust: [
        'Sans carte bancaire : connexion avec Google',
        'Sur ordinateur et sur téléphone, dans le navigateur',
        'Interface en 16 langues',
      ],
      shotAlt:
        "Écran principal d'Ozerlabs CAD : cotes du garde-corps à gauche, modèle 3D coté au centre, liste de débit à droite",
    },
    value: {
      eyebrow: 'Ce que vous gagnez',
      title: 'Une saisie, tous les documents',
      sub: 'Le travail qui prend des heures au bureau — redessiner, compter les barres, préparer le devis — part des mêmes cotes.',
      items: [
        { icon: 'layers', title: 'Une cote change, tout suit', text: 'Largeur, hauteur, vide entre barreaux : le modèle 3D, la liste de débit, le métré et le dossier se recalculent aussitôt. Rien à redessiner.' },
        { icon: 'list', title: "Le débit prêt pour l'atelier", text: "Chaque pièce avec son repère, son profil, sa longueur de débit en mm et sa quantité. Export CSV et PDF." },
        { icon: 'zap', title: 'Moins de chutes', text: 'Le plan de coupe range les pièces dans les barres (6 m par défaut, trait de scie compris) et affiche le rendement par profil.' },
        { icon: 'file-text', title: 'Le devis sans ressaisie', text: "Poids, surface à peindre, matière, peinture, main-d'œuvre : vous entrez vos prix, l'estimation se calcule." },
      ],
    },
    who: {
      eyebrow: 'Pour qui',
      title: 'Fait pour les métiers du métal',
      roles: [
        { who: 'Artisan', title: 'Serrurier-métallier', text: 'Vous chiffrez et fabriquez vous-même : le devis et le débit sortent du même modèle, le soir même.' },
        { who: 'Atelier', title: 'Chef d’atelier', text: "Un dossier PDF clair pour l'atelier : plan de pose, débit des barres, platines percées, modules soudés." },
        { who: 'Bureau d’études', title: 'Dessinateur', text: 'Les ouvrages courants se cotent au lieu de se dessiner ; le mode Dessin CAO reste là pour les pièces spéciales.' },
        { who: 'Terrain', title: 'Poseur, commercial', text: 'Sur le téléphone, chez le client : cotes, 3D et premier chiffrage, sans attendre le retour au bureau.' },
      ],
    },
    tour: {
      eyebrow: "L'interface en détail",
      title: 'Ce que vous voyez à l’écran',
      sub: 'Captures de la version en ligne, telles que vous les trouverez.',
      steps: [
        {
          shot: 'main',
          title: "L'écran principal",
          points: [
            'À gauche : les cotes et options de l’ouvrage, champ en mm et curseur, modèles prêts à l’emploi.',
            'Au centre : la 3D cotée, vues 3D / Face / Arrière / Dessus / Côté, mesure, personnage pour tester le passage, soudures colorées par assemblage.',
            'À droite : Contrôle, Documents, Liste de débit et Métré / Devis.',
            'Autres outils affiche les projets et la barre de commande.',
            'Saisissez le client et les prix pour obtenir le devis coté au format PDF.',
          ],
          alt: "Écran principal d'Ozerlabs CAD avec le garde-corps en 3D et la liste de débit",
        },
        {
          shot: 'types',
          title: '13 ouvrages dans un seul menu',
          points: [
            'Garde-corps acier, fer forgé, aluminium et verre.',
            'Porte et portail, devanture vitrée, fenêtre fixe et verrière.',
            'Grillage et clôture, grille sur muret.',
            'Mezzanine, escalier, pergola et auvent, tôle pliée.',
          ],
          alt: "Menu des ouvrages d'Ozerlabs CAD : garde-corps, portes et entrées, clôtures, structures, tôlerie",
        },
        {
          shot: 'metre',
          title: 'Métré et devis',
          points: [
            'Poids net, surface à peindre ou galvaniser, nombre de barres.',
            'Optimisation des barres : pièces, barres et rendement par profil.',
            'Tarif fournisseur ou prix général au kilo.',
            "Estimation de devis : matière, peinture, main-d'œuvre, total HT — avec vos propres prix.",
          ],
          alt: "Onglet Métré / Devis d'Ozerlabs CAD : poids, surface, optimisation des barres et estimation de devis",
        },
        {
          shot: 'draw',
          title: 'Dessin CAO libre, en 2D et en 3D',
          points: [
            'Ligne, polyligne, rectangle, cercle, arc, texte, cotes, perçages.',
            'Déplacer, copier, rotation, échelle, miroir, décaler, ajuster ; accrochage objet, ortho, polaire.',
            'Calques : une tôle devient une plaque 3D avec ses trous ; un calque avec profilé devient des barres dans la liste de débit.',
            'Import et export DXF, DXF laser (contours fermés uniquement).',
          ],
          alt: "Mode Dessin CAO d'Ozerlabs CAD : platine percée en 2D et sa vue 3D",
        },
      ],
      mobile: {
        title: 'Et sur le téléphone',
        text: "Le même outil dans le navigateur du téléphone : cotes, 3D, contrôles et dossier de fabrication. Pratique chez le client ; l'écran d'ordinateur reste plus confortable pour les longs dossiers.",
        alt: "Ozerlabs CAD sur un téléphone : garde-corps en 3D avec ses cotes",
      },
    },
    price: {
      eyebrow: 'Prix',
      tag: 'Tarif de lancement',
      title: 'Un logiciel métier, pas un prix de logiciel généraliste',
      sub: "Ces tarifs sont réservés au lancement d'Ozerlabs CAD.",
      plans: [
        { name: 'Mensuel', price: '19 €', per: '/ mois' },
        { name: 'Annuel', price: '190 €', per: '/ an', note: '2 mois offerts' },
      ],
      free: "Après l'essai, sans abonnement : la conception à l'écran et le dossier PDF avec filigrane restent gratuits. DXF, CSV, STL et enregistrement des projets : pendant l'essai ou avec l'abonnement.",
      cta: 'Essayer 14 jours gratuitement',
      compareTitle: 'Comparez avec un abonnement de CAO généraliste',
      cols: ['Logiciel', 'Par mois', 'Par an'],
      rows: [
        ['Ozerlabs CAD (lancement)', '19 €', '190 €'],
        ['AutoCAD LT', '72 €', '582 €'],
        ['AutoCAD', '276 €', '2 226 €'],
      ],
      compareNote:
        "Prix publics d'Autodesk relevés sur autodesk.com/fr le 15 décembre 2026 (abonnement mensuel ; abonnement annuel, TVA estimée incluse). AutoCAD et AutoCAD LT sont des logiciels de CAO généralistes : la comparaison porte sur le prix, pas sur des fonctions identiques. Sur un an, Ozerlabs CAD coûte près de 12 fois moins qu'AutoCAD.",
    },
    limits: {
      title: 'Ce que le logiciel ne fait pas à votre place',
      items: [
        "Les documents doivent être vérifiés par un professionnel avant fabrication. Le logiciel ne calcule ni la résistance ni les ancrages.",
        'Garde-corps contrôlés selon la NF P01-012 ; une donnée manquante est signalée et le document porte la mention BROUILLON.',
        'Vos projets restent sur votre ordinateur, dans le navigateur. La connexion Google sert à l’essai et à l’abonnement.',
        "Unité : le millimètre. L'application Microsoft Store ouvre la même version en ligne.",
      ],
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        { q: 'Faut-il savoir utiliser AutoCAD ?', a: 'Non. Pour les ouvrages du menu, vous saisissez des cotes, le dessin se fait tout seul. Le mode Dessin CAO libre, avec des commandes classiques (L, PL, REC, C…), sert pour les pièces hors catalogue.' },
        { q: 'Est-ce que ça marche sur téléphone ?', a: "Oui, dans le navigateur du téléphone, sans installation. Sur ordinateur, ouvrez cad.ozerlabs.com ou installez l'application depuis le Microsoft Store." },
        { q: "Que se passe-t-il après les 14 jours d'essai ?", a: "Rien n'est débité : il n'y a pas de carte à saisir. Vous gardez la conception à l'écran et le PDF avec filigrane. Pour les DXF, CSV, STL et l'enregistrement, l'abonnement est de 19 € par mois ou 190 € par an." },
        { q: 'Pourquoi un prix aussi bas ?', a: "C'est le tarif de lancement d'Ozerlabs CAD. Ces prix sont réservés au lancement." },
        { q: 'Quels fichiers puis-je sortir ?', a: 'Liste de débit en CSV et PDF, dossier de fabrication PDF (A4 / A3), DXF des pièces, DXF de découpe laser avec la tôle seule, modèle 3D en STL.' },
        { q: 'Mes projets sont-ils envoyés sur un serveur ?', a: "Non, ils restent sur votre ordinateur, dans le navigateur. Pour les changer d'appareil, enregistrez le fichier du projet et ouvrez-le sur l'autre." },
      ],
    },
    final: {
      title: "Essayez-le sur votre prochain chantier",
      sub: "14 jours complets, sans carte bancaire. Tarif de lancement ensuite : 19 € par mois ou 190 € par an.",
      cta: 'Ouvrir Ozerlabs CAD',
      contact: 'Une question ? Écrivez-nous',
    },
  },

  en: {
    meta: {
      title: 'Ozerlabs CAD — CAD software for metal fabricators: railings, stairs, gates',
      description:
        'CAD software for metal fabricators: from dimensions to a 3D model, cut list, bar cutting plan, quote, PDF fabrication file and laser DXF. On computer and phone, 14-day free trial.',
    },
    hero: {
      launch: 'Launch price: €19 / month',
      eyebrow: 'CAD software for metal fabrication',
      title: 'From dimensions to shop documents,',
      accent: 'without redrawing',
      sub: 'Enter dimensions, review the 3D model and add your prices to the quote. Free PDFs carry a watermark. Saving projects and exporting DXF, CSV or STL require a trial or subscription.',
      cta: 'Try it free for 14 days',
      ctaStore: 'Microsoft Store',
      trust: [
        'No credit card: sign in with Google',
        'On computer and on phone, in the browser',
        'Interface in 16 languages',
      ],
      shotAlt:
        'Ozerlabs CAD main screen: railing dimensions on the left, dimensioned 3D model in the middle, cut list on the right',
    },
    value: {
      eyebrow: 'What you gain',
      title: 'One input, every document',
      sub: 'The office work that takes hours — redrawing, counting bars, preparing the quote — starts from the same dimensions.',
      items: [
        { icon: 'layers', title: 'Change one dimension, everything follows', text: 'Width, height, bar spacing: the 3D model, cut list, take-off and fabrication file are recalculated at once. Nothing to redraw.' },
        { icon: 'list', title: 'A cut list ready for the shop', text: 'Every part with its mark, profile, cut length in mm and quantity. CSV and PDF export.' },
        { icon: 'zap', title: 'Less offcut waste', text: 'The cutting plan nests the parts into stock bars (6 m by default, saw kerf included) and shows the yield per profile.' },
        { icon: 'file-text', title: 'A quote without retyping', text: 'Weight, paint area, material, coating, labour: enter your own prices and the estimate is calculated.' },
      ],
    },
    who: {
      eyebrow: 'Who it is for',
      title: 'Built for metalwork trades',
      roles: [
        { who: 'Tradesperson', title: 'Metal fabricator', text: 'You quote and build yourself: the quote and the cut list come from the same model, the same evening.' },
        { who: 'Workshop', title: 'Workshop manager', text: 'A clear PDF file for the shop: setting-out plan, bar cutting, drilled base plates, welded modules.' },
        { who: 'Design office', title: 'Draughtsperson', text: 'Standard jobs are dimensioned instead of drawn; the CAD Drawing mode is there for special parts.' },
        { who: 'On site', title: 'Installer, sales', text: 'On the phone, at the customer’s: dimensions, 3D and a first price, without waiting to get back to the office.' },
      ],
    },
    tour: {
      eyebrow: 'The interface in detail',
      title: 'What you see on screen',
      sub: 'Screenshots of the online version, exactly as you will find it.',
      steps: [
        {
          shot: 'main',
          title: 'The main screen',
          points: [
            'Left: the job’s dimensions and options, a mm field and a slider, ready-made models.',
            'Middle: the dimensioned 3D, 3D / Front / Back / Top / Side views, measuring, a person to test the passage, welds coloured by assembly.',
            'Right: Check, Outputs, Cut list and Quantities / Quote.',
            'More tools opens project actions and the command bar.',
            'Enter the customer and prices to download a dimensioned PDF quote.',
          ],
          alt: 'Ozerlabs CAD main screen with the railing in 3D and the cut list',
        },
        {
          shot: 'types',
          title: '13 job types in one menu',
          points: [
            'Steel, wrought-iron, aluminium and glass railings.',
            'Doors and gates, glazed shopfronts, fixed windows and glass roofs.',
            'Wire fences, fences on a low wall.',
            'Mezzanines, staircases, pergolas and canopies, bent sheet metal.',
          ],
          alt: 'Ozerlabs CAD job menu: railings, doors and entrances, fences, structures, sheet metal',
        },
        {
          shot: 'metre',
          title: 'Quantities and quote',
          points: [
            'Net weight, area to paint or galvanise, number of stock bars.',
            'Bar optimisation: parts, bars and yield per profile.',
            'Supplier price list or a general price per kilo.',
            'Quote estimate: material, coating, labour, total excl. tax — with your own prices.',
          ],
          alt: 'Ozerlabs CAD Quantities / Quote tab: weight, area, bar optimisation and quote estimate',
        },
        {
          shot: 'draw',
          title: 'Free CAD drawing, in 2D and 3D',
          points: [
            'Line, polyline, rectangle, circle, arc, text, dimensions, hole layouts.',
            'Move, copy, rotate, scale, mirror, offset, trim; object snap, ortho, polar.',
            'Layers: a sheet becomes a 3D plate with its holes; a layer with a profile becomes bars in the cut list.',
            'DXF import and export, laser DXF (closed contours only).',
          ],
          alt: 'Ozerlabs CAD drawing mode: drilled plate in 2D and its 3D view',
        },
      ],
      mobile: {
        title: 'And on the phone',
        text: 'The same tool in the phone’s browser: dimensions, 3D, checks and fabrication file. Handy at the customer’s; a computer screen stays more comfortable for long files.',
        alt: 'Ozerlabs CAD on a phone: railing in 3D with its dimensions',
      },
    },
    price: {
      eyebrow: 'Price',
      tag: 'Launch price',
      title: 'Trade software, not general-purpose CAD pricing',
      sub: 'These prices are reserved for the launch of Ozerlabs CAD.',
      plans: [
        { name: 'Monthly', price: '€19', per: '/ month' },
        { name: 'Yearly', price: '€190', per: '/ year', note: '2 months free' },
      ],
      free: 'After the trial, without a subscription: designing on screen and the watermarked PDF stay free. DXF, CSV, STL and saving projects: during the trial or with a subscription.',
      cta: 'Try it free for 14 days',
      compareTitle: 'Compare with a general-purpose CAD subscription',
      cols: ['Software', 'Per month', 'Per year'],
      rows: [
        ['Ozerlabs CAD (launch)', '€19', '€190'],
        ['AutoCAD LT', '€72', '€582'],
        ['AutoCAD', '€276', '€2,226'],
      ],
      compareNote:
        'Autodesk public prices read on autodesk.com/fr on 15 December 2026 (monthly subscription; yearly subscription, estimated VAT included). AutoCAD and AutoCAD LT are general-purpose CAD software: the comparison is about price, not identical features. Over a year, Ozerlabs CAD costs almost 12 times less than AutoCAD.',
    },
    limits: {
      title: 'What the software does not do for you',
      items: [
        'Documents must be checked by a professional before fabrication. The software does not calculate strength or anchors.',
        'Railings are checked against NF P01-012; missing data is flagged and the document is marked DRAFT.',
        'Your projects stay on your computer, in the browser. Google sign-in is used for the trial and the subscription.',
        'Unit: millimetres. The Microsoft Store app opens the same online version.',
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'Do I need to know AutoCAD?', a: 'No. For the jobs in the menu you enter dimensions and the drawing is made for you. The free CAD Drawing mode, with classic commands (L, PL, REC, C…), is for parts outside the catalogue.' },
        { q: 'Does it work on a phone?', a: 'Yes, in the phone’s browser, with nothing to install. On a computer, open cad.ozerlabs.com or install the app from the Microsoft Store.' },
        { q: 'What happens after the 14-day trial?', a: 'Nothing is charged: there is no card to enter. You keep designing on screen and the watermarked PDF. For DXF, CSV, STL and saving, the subscription is €19 a month or €190 a year.' },
        { q: 'Why is the price so low?', a: 'It is the launch price of Ozerlabs CAD. These prices are reserved for the launch.' },
        { q: 'Which files can I export?', a: 'Cut list as CSV and PDF, PDF fabrication file (A4 / A3), DXF of the parts, laser-cutting DXF with the sheet only, 3D model as STL.' },
        { q: 'Are my projects sent to a server?', a: 'No, they stay on your computer, in the browser. To move to another device, save the project file and open it there.' },
      ],
    },
    final: {
      title: 'Try it on your next job',
      sub: 'A full 14 days, no credit card. Launch price afterwards: €19 a month or €190 a year.',
      cta: 'Open Ozerlabs CAD',
      contact: 'A question? Write to us',
    },
  },

  tr: {
    meta: {
      title: 'Ozerlabs CAD — Metal imalat CAD programı: korkuluk, merdiven, kapı',
      description:
        'Metal imalatçıları için CAD programı: ölçüden 3D modele, kesim listesi, boy profil kesim planı, teklif, PDF imalat dosyası ve lazer DXF. Bilgisayarda ve telefonda, 14 gün ücretsiz deneme.',
    },
    hero: {
      launch: 'Lansman fiyatı: ayda 19 €',
      eyebrow: 'Metal imalatı için CAD programı',
      title: 'Ölçüden atölye belgelerine,',
      accent: 'yeniden çizmeden',
      sub: 'Ölçüleri girin, 3B modeli kontrol edin ve teklife fiyatlarınızı ekleyin. Ücretsiz PDF’ler filigranlıdır. Proje kaydı, DXF, CSV ve STL için deneme veya abonelik gerekir.',
      cta: '14 gün ücretsiz deneyin',
      ctaStore: 'Microsoft Store',
      trust: [
        'Kart gerekmez: Google ile giriş',
        'Bilgisayarda ve telefonda, tarayıcıda',
        'Arayüz 16 dilde',
      ],
      shotAlt:
        'Ozerlabs CAD ana ekranı: solda korkuluk ölçüleri, ortada ölçülendirilmiş 3D model, sağda kesim listesi',
    },
    value: {
      eyebrow: 'Ne kazanırsınız',
      title: 'Bir kez girin, bütün belgeler çıksın',
      sub: 'Büroda saatler alan iş — yeniden çizmek, boyları saymak, teklifi hazırlamak — aynı ölçülerden başlar.',
      items: [
        { icon: 'layers', title: 'Bir ölçü değişir, her şey güncellenir', text: 'Genişlik, yükseklik, çubuk aralığı: 3D model, kesim listesi, metraj ve imalat dosyası anında yeniden hesaplanır. Hiçbir şeyi yeniden çizmezsiniz.' },
        { icon: 'list', title: 'Atölyeye hazır kesim listesi', text: 'Her parça poz kodu, profili, mm cinsinden kesim boyu ve adediyle. CSV ve PDF olarak.' },
        { icon: 'zap', title: 'Daha az fire', text: 'Kesim planı parçaları boy profile yerleştirir (varsayılan 6 m, testere payı dahil) ve her profilin verimini gösterir.' },
        { icon: 'file-text', title: 'Yeniden yazmadan teklif', text: 'Ağırlık, boya yüzeyi, malzeme, yüzey işlemi, işçilik: kendi fiyatlarınızı girersiniz, tahmin hesaplanır.' },
      ],
    },
    who: {
      eyebrow: 'Kimler için',
      title: 'Metal işçiliği için yapıldı',
      roles: [
        { who: 'Usta', title: 'Demir doğrama ustası', text: 'Teklifi de imalatı da siz yapıyorsanız: teklif ve kesim listesi aynı modelden, aynı akşam çıkar.' },
        { who: 'Atölye', title: 'Atölye şefi', text: 'Atölye için anlaşılır bir PDF dosyası: montaj planı, boy kesimi, delikli platineler, kaynaklı modüller.' },
        { who: 'Teknik büro', title: 'Teknik ressam', text: 'Sık yapılan işler çizilmez, ölçülendirilir; özel parçalar için CAD Çizim modu hazırda bekler.' },
        { who: 'Saha', title: 'Montajcı, satış', text: 'Müşterinin yanında, telefonda: ölçü, 3D ve ilk fiyat — büroya dönmeyi beklemeden.' },
      ],
    },
    tour: {
      eyebrow: 'Arayüz ayrıntılı',
      title: 'Ekranda ne görürsünüz',
      sub: 'Çevrimiçi sürümden, karşınıza çıkacağı haliyle ekran görüntüleri.',
      steps: [
        {
          shot: 'main',
          title: 'Ana ekran',
          points: [
            'Solda: işin ölçüleri ve seçenekleri; mm kutusu ve kaydırıcı, hazır modeller.',
            'Ortada: ölçülendirilmiş 3D; 3D / Önden / Arkadan / Üstten / Yandan görünüş, ölçme, geçişi denemek için insan figürü, montaja göre renkli kaynaklar.',
            'Sağda: Kontrol, Çıktılar, Kesim listesi ve Metraj / Teklif.',
            'Diğer işlemler ile proje araçlarını ve komut çubuğunu açın.',
            'Müşteri ve fiyat bilgilerini girip ölçülü teklifi PDF olarak indirin.',
          ],
          alt: 'Ozerlabs CAD ana ekranı: 3D korkuluk ve kesim listesi',
        },
        {
          shot: 'types',
          title: 'Tek menüde 13 iş türü',
          points: [
            'Çelik, ferforje, alüminyum ve cam korkuluk.',
            'Kapı ve bahçe kapısı, camekân, sabit pencere ve cam çatı.',
            'Tel çit, duvar üstü çit.',
            'Asma kat, merdiven, pergola ve sundurma, sac büküm.',
          ],
          alt: 'Ozerlabs CAD iş türü menüsü: korkuluklar, kapılar ve girişler, çitler, yapılar, sac işleri',
        },
        {
          shot: 'metre',
          title: 'Metraj ve teklif',
          points: [
            'Net ağırlık, boyanacak ya da galvanizlenecek yüzey, boy profil sayısı.',
            'Boy profil kesim planı: parça, boy ve her profilin verimi.',
            'Tedarikçi fiyat listesi ya da kilo başına genel fiyat.',
            'Teklif özeti: malzeme, yüzey işlemi, işçilik, KDV hariç toplam — kendi fiyatlarınızla.',
          ],
          alt: 'Ozerlabs CAD Metraj / Teklif sekmesi: ağırlık, yüzey, boy profil kesim planı ve teklif özeti',
        },
        {
          shot: 'draw',
          title: 'Serbest CAD çizimi, 2D ve 3D',
          points: [
            'Çizgi, çoklu çizgi, dikdörtgen, daire, yay, yazı, ölçüler, delik yerleşimi.',
            'Taşı, kopyala, döndür, ölçekle, aynala, ötele, buda; nesne yakalama, ortho, polar.',
            'Katmanlar: sac, delikleriyle 3D levha olur; profil verilen katman kesim listesine çubuk olarak girer.',
            'DXF içe ve dışa aktarma, lazer DXF (yalnız kapalı konturlar).',
          ],
          alt: 'Ozerlabs CAD çizim modu: 2D delikli platine ve 3D görünüşü',
        },
      ],
      mobile: {
        title: 'Telefonda da',
        text: 'Aynı araç telefonun tarayıcısında: ölçüler, 3D, kontroller ve imalat dosyası. Müşterinin yanında pratik; uzun dosyalar için bilgisayar ekranı daha rahattır.',
        alt: 'Telefonda Ozerlabs CAD: ölçüleriyle 3D korkuluk',
      },
    },
    price: {
      eyebrow: 'Fiyat',
      tag: 'Lansman fiyatı',
      title: 'Genel CAD fiyatı değil, işinize özel program',
      sub: 'Bu fiyatlar yalnız Ozerlabs CAD lansmanına özeldir.',
      plans: [
        { name: 'Aylık', price: '19 €', per: '/ ay' },
        { name: 'Yıllık', price: '190 €', per: '/ yıl', note: '2 ay bedava' },
      ],
      free: 'Denemeden sonra abonelik olmadan: ekranda tasarım ve filigranlı PDF ücretsiz kalır. DXF, CSV, STL ve proje kaydı: deneme süresince ya da abonelikle.',
      cta: '14 gün ücretsiz deneyin',
      compareTitle: 'Genel amaçlı bir CAD aboneliğiyle karşılaştırın',
      cols: ['Program', 'Aylık', 'Yıllık'],
      rows: [
        ['Ozerlabs CAD (lansman)', '19 €', '190 €'],
        ['AutoCAD LT', '72 €', '582 €'],
        ['AutoCAD', '276 €', '2 226 €'],
      ],
      compareNote:
        "Autodesk'in herkese açık fiyatları, autodesk.com/fr'den 15 Aralık 2026'da okundu (aylık abonelik; yıllık abonelik, tahmini KDV dahil). AutoCAD ve AutoCAD LT genel amaçlı CAD programlarıdır: karşılaştırma fiyat üzerinedir, aynı özellikler üzerine değil. Bir yılda Ozerlabs CAD, AutoCAD'den yaklaşık 12 kat daha ucuzdur.",
    },
    limits: {
      title: 'Programın sizin yerinize yapmadıkları',
      items: [
        'Belgeler imalattan önce bir uzman tarafından kontrol edilmelidir. Program dayanım ya da ankraj hesabı yapmaz.',
        'Korkuluklar NF P01-012 normuna göre denetlenir; eksik veri işaretlenir ve belge TASLAK olarak çıkar.',
        'Projeleriniz bilgisayarınızda, tarayıcıda kalır. Google girişi deneme ve abonelik içindir.',
        'Birim: milimetre. Microsoft Store uygulaması aynı çevrimiçi sürümü açar.',
      ],
    },
    faq: {
      title: 'Sık sorulan sorular',
      items: [
        { q: 'AutoCAD bilmek gerekir mi?', a: 'Hayır. Menüdeki işlerde ölçüleri girersiniz, çizim kendiliğinden oluşur. Klasik komutlarla (L, PL, REC, C…) çalışan serbest CAD Çizim modu katalog dışı parçalar içindir.' },
        { q: 'Telefonda çalışır mı?', a: "Evet, telefonun tarayıcısında, kurulum gerekmeden. Bilgisayarda cad.ozerlabs.com'u açın ya da uygulamayı Microsoft Store'dan kurun." },
        { q: '14 günlük denemeden sonra ne olur?', a: 'Hiçbir ücret çekilmez: girilen bir kart yoktur. Ekranda tasarım ve filigranlı PDF sizde kalır. DXF, CSV, STL ve kayıt için abonelik ayda 19 € ya da yılda 190 €.' },
        { q: 'Fiyat neden bu kadar düşük?', a: 'Bu, Ozerlabs CAD lansman fiyatıdır. Bu fiyatlar yalnız lansmana özeldir.' },
        { q: 'Hangi dosyaları alabilirim?', a: 'CSV ve PDF kesim listesi, PDF imalat dosyası (A4 / A3), parçaların DXF\'i, yalnız sacı içeren lazer kesim DXF\'i, STL 3D model.' },
        { q: 'Projelerim bir sunucuya gönderiliyor mu?', a: 'Hayır, bilgisayarınızda, tarayıcıda kalır. Başka cihaza geçmek için proje dosyasını kaydedip orada açarsınız.' },
      ],
    },
    final: {
      title: 'Bir sonraki işinizde deneyin',
      sub: 'Tam 14 gün, kart gerekmez. Sonrasında lansman fiyatı: ayda 19 € ya da yılda 190 €.',
      cta: "Ozerlabs CAD'i aç",
      contact: 'Sorunuz mu var? Yazın',
    },
  },
}
