export const CAD_GUIDE = 'ozerlabs-cad-guide'
export const guideTitle = {
  tr: 'Ozerlabs CAD kullanım kılavuzu',
  en: 'Ozerlabs CAD user guide',
  fr: 'Guide d’utilisation d’Ozerlabs CAD',
}

export const posts = [
  {
    slug: CAD_GUIDE,
    product: 'cad',
    date: '2026-12-17',
    tr: {
      title: guideTitle.tr,
      excerpt: 'Merdiven oluşturma, açılı balkon demiri, dikme seçimi, serbest çizim ve teklif. 13 ürün için adım adım uygulamalar ve düğme araması.',
      content: 'Ürün veya düğme adıyla arayın. Bir bölümün bağlantısını kopyalayarak aynı sayfayı ekibinizle paylaşın.',
    },
    en: {
      title: guideTitle.en,
      excerpt: 'Build stairs, draw an angled railing, select posts, draft in CAD and create a quote. Search controls and follow worked examples for 13 products.',
      content: 'Search for a product or control. Copy a chapter link to share the same instructions with your team.',
    },
    fr: {
      title: guideTitle.fr,
      excerpt: 'Créer un escalier, tracer une rampe, choisir les poteaux, dessiner et établir un devis. Commandes et exemples guidés pour 13 ouvrages.',
      content: 'Recherchez un ouvrage ou une commande. Copiez le lien d’un chapitre pour partager les instructions avec votre équipe.',
    },
  },
  /* Ozerlabs CAD dizisi (15.12.2026) — 3 yazı. Kaynak ve doğrulama notları:
     src/content/cadPage.js (Store açıklaması, cims-cad DEVAM_NOTU, canlı ekran,
     autodesk.com/fr fiyatları 15.12.2026). Fiyat değişirse burası da güncellenir. */
  {
    slug: 'ozerlabs-cad-logiciel-cao-metallerie',
    product: 'cad',
    date: '2026-12-15',
    fr: {
      title: 'Ozerlabs CAD : le logiciel de CAO pour serruriers-métalliers — à quoi il sert, pour qui, combien',
      metaTitle: 'Logiciel CAO serrurerie-métallerie : usages et prix',
      excerpt:
        "Garde-corps, escaliers, portails, clôtures, mezzanines, pergolas : vous saisissez les cotes, Ozerlabs CAD sort le modèle 3D, la liste de débit, le devis et le dossier de fabrication. Sur ordinateur et téléphone, au tarif de lancement de 19 € par mois.",
      content: `
Dans un atelier de métallerie, le dessin n'est pas le but. Le but, c'est la feuille de débit juste, le devis envoyé le soir même et un dossier que l'atelier lit sans poser de questions. C'est pour ça qu'**Ozerlabs CAD** existe.

## À quoi sert Ozerlabs CAD

Vous choisissez un ouvrage, vous saisissez ses cotes. Le logiciel construit le modèle 3D et produit, à partir de ces mêmes cotes :

- la **liste de débit** (repère, profil, longueur en mm, quantité), en CSV et en PDF ;
- le **plan de coupe des barres** avec le rendement par profil ;
- le **métré** (poids, surface à peindre) et une **estimation de devis** avec vos propres prix ;
- le **dossier de fabrication PDF** (A4 / A3) ;
- les **DXF** des pièces et le **DXF de découpe laser** avec la tôle seule ;
- le modèle 3D en **STL**.

Une cote change ? Tout se recalcule. Il n'y a rien à redessiner.

## Les 13 ouvrages

Garde-corps acier, fer forgé, aluminium et verre ; porte et portail ; devanture vitrée ; fenêtre fixe et verrière ; grillage et clôture ; grille sur muret ; mezzanine ; escalier ; pergola et auvent ; tôle pliée. Pour une pièce hors catalogue, le mode **Dessin CAO** libre (2D / 3D, import et export DXF) prend le relais.

## Pour qui

- **L'artisan serrurier-métallier** qui chiffre et fabrique lui-même.
- **Le chef d'atelier** qui veut un dossier clair : plan de pose, débit, platines percées.
- **Le dessinateur** qui cote les ouvrages courants au lieu de les redessiner.
- **Le poseur ou le commercial** qui fait un premier chiffrage chez le client, sur le téléphone.

## Sur ordinateur et sur téléphone

Ozerlabs CAD s'ouvre dans le navigateur, à l'adresse [cad.ozerlabs.com](https://cad.ozerlabs.com/), sur ordinateur comme sur téléphone. Sur Windows, il existe aussi dans le Microsoft Store. L'interface est disponible en 16 langues.

## Combien ça coûte

- **14 jours d'essai avec tous les ouvrages**, avec un compte Google, **sans carte bancaire** (1 DXF, 1 PDF, 1 liste de débit et 1 devis par jour).
- Ensuite, **tarif de lancement : 19 € par mois ou 190 € par an**. Ces prix sont réservés au lancement.
- Sans abonnement, une version gratuite reste ouverte : garde-corps de balcon seulement, PDF avec filigrane.

Pour comparer : sur autodesk.com/fr, le 15 décembre 2026, AutoCAD LT est affiché à 582 € par an et AutoCAD à 2 226 € par an (abonnement annuel, TVA estimée incluse). Ce sont des logiciels de CAO généralistes, pas des équivalents fonction par fonction — mais l'écart de prix est là : sur un an, Ozerlabs CAD coûte près de 12 fois moins qu'AutoCAD.

## Ce qu'il ne fait pas à votre place

Les documents doivent être vérifiés par un professionnel avant fabrication : le logiciel ne calcule ni la résistance ni les ancrages. Les garde-corps sont contrôlés selon la NF P01-012, et un document auquel il manque une donnée porte la mention BROUILLON.

[Découvrir Ozerlabs CAD en détail](/cad) · [Ouvrir l'application](https://cad.ozerlabs.com/)
`.trim(),
    },
    en: {
      title: 'Ozerlabs CAD: CAD software for metal fabricators — what it does, who it is for, what it costs',
      metaTitle: 'CAD software for metal fabricators: uses and price',
      excerpt:
        'Railings, staircases, gates, fences, mezzanines, pergolas: enter the dimensions and Ozerlabs CAD outputs the 3D model, cut list, quote and fabrication file. On computer and phone, at a launch price of €19 a month.',
      content: `
In a metal workshop, the drawing is not the goal. The goal is a correct cut list, a quote sent the same evening and a file the shop reads without asking questions. That is why **Ozerlabs CAD** exists.

## What Ozerlabs CAD does

You pick a job type and enter its dimensions. The software builds the 3D model and, from those same dimensions, produces:

- the **cut list** (mark, profile, length in mm, quantity), as CSV and PDF;
- the **bar cutting plan** with the yield per profile;
- the **take-off** (weight, paint area) and a **quote estimate** with your own prices;
- the **PDF fabrication file** (A4 / A3);
- **DXF** files of the parts and a **laser-cutting DXF** with the sheet only;
- the 3D model as **STL**.

Change a dimension and everything is recalculated. Nothing to redraw.

## The 13 job types

Steel, wrought-iron, aluminium and glass railings; doors and gates; glazed shopfronts; fixed windows and glass roofs; wire fences; fences on a low wall; mezzanines; staircases; pergolas and canopies; bent sheet metal. For a part outside the catalogue, the free **CAD Drawing** mode (2D / 3D, DXF import and export) takes over.

## Who it is for

- **The metal fabricator** who quotes and builds.
- **The workshop manager** who wants a clear file: setting-out plan, cutting, drilled base plates.
- **The draughtsperson** who dimensions standard jobs instead of redrawing them.
- **The installer or salesperson** who gives a first price at the customer's, on the phone.

## On computer and on phone

Ozerlabs CAD opens in the browser at [cad.ozerlabs.com](https://cad.ozerlabs.com/), on a computer or a phone. On Windows it is also in the Microsoft Store. The interface is available in 16 languages.

## What it costs

- **A 14-day trial with every job type**, with a Google account, **no credit card** (1 DXF, 1 PDF, 1 cut list and 1 quote per day).
- Then the **launch price: €19 a month or €190 a year**. These prices are reserved for the launch.
- Without a subscription, a free version stays open: balcony railing only, watermarked PDF.

For comparison: on autodesk.com/fr, on 15 December 2026, AutoCAD LT is listed at €582 a year and AutoCAD at €2,226 a year (yearly subscription, estimated VAT included). They are general-purpose CAD programs, not feature-for-feature equivalents — but the price gap is real: over a year, Ozerlabs CAD costs almost 12 times less than AutoCAD.

## What it does not do for you

Documents must be checked by a professional before fabrication: the software does not calculate strength or anchors. Railings are checked against NF P01-012, and a document with missing data is marked DRAFT.

[See Ozerlabs CAD in detail](/cad) · [Open the app](https://cad.ozerlabs.com/)
`.trim(),
    },
    tr: {
      title: 'Ozerlabs CAD: metal imalatçıları için CAD programı — ne işe yarar, kimler için, ne kadar',
      metaTitle: 'Metal imalatçıları için CAD programı ve fiyatı',
      excerpt:
        'Korkuluk, merdiven, kapı, çit, asma kat, pergola: ölçüleri girersiniz, Ozerlabs CAD 3D modeli, kesim listesini, teklifi ve imalat dosyasını çıkarır. Bilgisayarda ve telefonda, ayda 19 € lansman fiyatıyla.',
      content: `
Bir demir atölyesinde amaç çizim değildir. Amaç doğru kesim listesi, aynı akşam gönderilen teklif ve atölyenin soru sormadan okuduğu bir dosyadır. **Ozerlabs CAD** bunun için var.

## Ozerlabs CAD ne işe yarar

Bir iş türü seçer, ölçülerini girersiniz. Program 3D modeli kurar ve aynı ölçülerden şunları üretir:

- **kesim listesi** (poz, profil, mm cinsinden boy, adet), CSV ve PDF;
- her profilin verimiyle **boy profil kesim planı**;
- **metraj** (ağırlık, boya yüzeyi) ve kendi fiyatlarınızla **teklif özeti**;
- **PDF imalat dosyası** (A4 / A3);
- parçaların **DXF**'i ve yalnız sacı içeren **lazer kesim DXF**'i;
- **STL** 3D model.

Bir ölçü mü değişti? Her şey yeniden hesaplanır. Yeniden çizilecek bir şey yoktur.

## 13 iş türü

Çelik, ferforje, alüminyum ve cam korkuluk; kapı ve bahçe kapısı; camekân; sabit pencere ve cam çatı; tel çit; duvar üstü çit; asma kat; merdiven; pergola ve sundurma; sac büküm. Katalog dışı bir parça için serbest **CAD Çizim** modu (2D / 3D, DXF içe ve dışa aktarma) devreye girer.

## Kimler için

- Teklifi de imalatı da kendisi yapan **demir doğrama ustası**.
- Anlaşılır bir dosya isteyen **atölye şefi**: montaj planı, kesim, delikli platineler.
- Sık yapılan işleri yeniden çizmek yerine ölçülendiren **teknik ressam**.
- Müşterinin yanında, telefonda ilk fiyatı veren **montajcı ya da satışçı**.

## Bilgisayarda ve telefonda

Ozerlabs CAD tarayıcıda, [cad.ozerlabs.com](https://cad.ozerlabs.com/) adresinde açılır; bilgisayarda da telefonda da. Windows'ta Microsoft Store'da da var. Arayüz 16 dilde.

## Ne kadar

- Google hesabıyla, **kart gerekmeden bütün ürünlerle 14 gün deneme** (günde 1 DXF, 1 PDF, 1 kesim listesi ve 1 teklif).
- Sonra **lansman fiyatı: ayda 19 € ya da yılda 190 €**. Bu fiyatlar yalnız lansmana özeldir.
- Abonelik olmadan ücretsiz sürüm açık kalır: yalnız balkon korkuluğu, filigranlı PDF.

Karşılaştırma için: autodesk.com/fr'de, 15 Aralık 2026'da AutoCAD LT yılda 582 €, AutoCAD yılda 2 226 € (yıllık abonelik, tahmini KDV dahil) olarak görünüyor. Bunlar genel amaçlı CAD programlarıdır, özellik özellik karşılığı değildir — ama fiyat farkı ortada: bir yılda Ozerlabs CAD, AutoCAD'den yaklaşık 12 kat daha ucuz.

## Sizin yerinize yapmadıkları

Belgeler imalattan önce bir uzman tarafından kontrol edilmelidir: program dayanım ya da ankraj hesabı yapmaz. Korkuluklar NF P01-012'ye göre denetlenir; eksik verili belge TASLAK olarak çıkar.

[Ozerlabs CAD'i ayrıntılı görün](/cad) · [Uygulamayı açın](https://cad.ozerlabs.com/)
`.trim(),
    },
  },
  {
    slug: 'ozerlabs-cad-interface-visite-guidee',
    product: 'cad',
    date: '2026-12-15',
    fr: {
      title: "Visite guidée de l'interface d'Ozerlabs CAD : cotes, 3D, liste de débit, devis",
      metaTitle: "Visite guidée de l'interface d'Ozerlabs CAD",
      excerpt:
        "Où se trouvent les cotes, la 3D, la liste de débit, le métré et le dossier de fabrication ? Un tour de l'écran d'Ozerlabs CAD, zone par zone, sur ordinateur puis sur téléphone.",
      content: `
Un logiciel d'atelier doit se comprendre en quelques minutes. Voici l'écran d'Ozerlabs CAD tel qu'il s'ouvre sur un ordinateur, zone par zone. Les captures sont sur la [page Ozerlabs CAD](/cad).

## En haut : l'ouvrage et le dossier

Choisissez le produit en haut. **Autres outils** donne accès aux projets et à la barre de commande. Pour le devis, renseignez le client et les prix puis téléchargez le PDF.

## À gauche : les cotes

Chaque cote a un champ en millimètres et un curseur : largeur, hauteur, angle de pente, vide entre barreaux… Des **modèles prêts** servent de point de départ (« Tout afficher »), et les profils se choisissent sur image (par exemple fer carré plein 12 × 12). Quand une cote a une conséquence, le panneau la signale : « longueur totale avec platines 2080 mm — à vérifier pour une pose entre deux murs ».

## Au centre : la 3D

Le modèle se tourne à la souris ou au doigt. Les vues **3D, Face, Arrière, Dessus, Côté**, l'outil **Mesurer**, le bouton **Personne** pour tester le passage dans un escalier, l'affichage des **cotes** et des **soudures** (une couleur par type d'assemblage) et le mode **Réaliste** sont au-dessus. Cliquer sur un côté affiche ses cotes détaillées.

## À droite : quatre onglets

- **Contrôle** : ce qui est vérifié, ce qui manque.
- **Documents** : les fichiers à télécharger (PDF, DXF, DXF laser, STL).
- **Liste de débit** : repère, pièce, profil, longueur de débit, quantité — CSV et PDF.
- **Métré / Devis** : poids, surface à peindre, optimisation des barres avec le rendement, tarif fournisseur et estimation de devis.

## En bas : la barre de commande

Pas besoin de chercher le bon champ : tapez « largeur 2200 », « plus large » ou « diminuer le vide entre barreaux », puis Appliquer.

## Le mode Dessin CAO

Pour une pièce hors catalogue, le bouton **Dessin CAO** ouvre un espace de dessin 2D / 3D : ligne, polyligne, rectangle, cercle, arc, texte, cotes, perçages ; déplacer, copier, rotation, échelle, miroir, décaler, ajuster ; accrochage objet, ortho, polaire ; calques. Un calque sans profilé devient une tôle 3D avec ses trous, un calque avec profilé devient des barres dans la liste de débit. Import et export DXF, DXF laser.

## Sur le téléphone

Le même outil s'ouvre dans le navigateur du téléphone : cotes, 3D, contrôles et dossier de fabrication, en une colonne. Pratique pour un premier chiffrage chez le client.

Essai de 14 jours sans carte bancaire, puis tarif de lancement à 19 € par mois. [Ouvrir Ozerlabs CAD](https://cad.ozerlabs.com/)
`.trim(),
    },
    en: {
      title: 'A guided tour of the Ozerlabs CAD interface: dimensions, 3D, cut list, quote',
      metaTitle: 'A guided tour of the Ozerlabs CAD interface',
      excerpt:
        'Where are the dimensions, the 3D, the cut list, the take-off and the fabrication file? A tour of the Ozerlabs CAD screen, area by area, on a computer and then on a phone.',
      content: `
Shop software should make sense within minutes. Here is the Ozerlabs CAD screen as it opens on a computer, area by area. The screenshots are on the [Ozerlabs CAD page](/cad).

## Top: the job and the file

Choose a product at the top. **More tools** shows project actions and the command bar. To create a quote, enter the customer and prices and download the PDF.

## Left: the dimensions

Each dimension has a millimetre field and a slider: width, height, slope angle, bar spacing… **Ready-made models** give you a starting point ("Show all"), and profiles are picked from pictures (for example 12 × 12 solid square bar). When a dimension has a consequence, the panel says so: "total length with base plates 2080 mm — check it for an installation between two walls".

## Middle: the 3D

Rotate the model with the mouse or a finger. Above it are the **3D, Front, Back, Top, Side** views, the **Measure** tool, the **Person** button to test the passage on a staircase, the **dimensions** and **welds** display (one colour per assembly type) and the **Realistic** mode. Clicking a side shows its detailed dimensions.

## Right: four tabs

- **Check**: what is verified, what is missing.
- **Outputs**: the files to download (PDF, DXF, laser DXF, STL).
- **Cut list**: mark, part, profile, cut length, quantity — CSV and PDF.
- **Quantities / Quote**: weight, paint area, bar optimisation with yield, supplier prices and quote estimate.

## Bottom: the command bar

No need to hunt for the right field: type "width 2200", "wider" or "reduce bar gap", then Apply.

## CAD Drawing mode

For a part outside the catalogue, the **CAD Drawing** button opens a 2D / 3D drawing space: line, polyline, rectangle, circle, arc, text, dimensions, hole layouts; move, copy, rotate, scale, mirror, offset, trim; object snap, ortho, polar; layers. A layer without a profile becomes a 3D plate with its holes; a layer with a profile becomes bars in the cut list. DXF import and export, laser DXF.

## On the phone

The same tool opens in the phone's browser: dimensions, 3D, checks and fabrication file, in one column. Handy for a first price at the customer's.

A 14-day trial with no credit card, then a launch price of €19 a month. [Open Ozerlabs CAD](https://cad.ozerlabs.com/)
`.trim(),
    },
    tr: {
      title: 'Ozerlabs CAD arayüzü adım adım: ölçüler, 3D, kesim listesi, teklif',
      metaTitle: 'Ozerlabs CAD arayüzü adım adım',
      excerpt:
        'Ölçüler, 3D, kesim listesi, metraj ve imalat dosyası nerede? Ozerlabs CAD ekranını bölge bölge geziyoruz: önce bilgisayarda, sonra telefonda.',
      content: `
Atölye programı birkaç dakikada anlaşılmalı. İşte Ozerlabs CAD'in bilgisayarda açıldığı haliyle ekranı, bölge bölge. Ekran görüntüleri [Ozerlabs CAD sayfasında](/cad).

## Üstte: iş türü ve dosya

Üstten ürün seçin. **Diğer işlemler** ile projeleri ve komut çubuğunu açın. Teklif için müşteri ve fiyat bilgilerini girip PDF’i indirin.

## Solda: ölçüler

Her ölçünün bir milimetre kutusu ve bir kaydırıcısı vardır: genişlik, yükseklik, eğim açısı, çubuk boşluğu… **Hazır modeller** başlangıç noktası verir ("Tümünü göster"), profiller resimden seçilir (örneğin 12 × 12 dolu kare). Bir ölçünün sonucu varsa panel söyler: "taban platineleri dahil toplam boy 2080 mm — iki duvar arasına koyacaksanız bu boyu kontrol edin".

## Ortada: 3D

Model fareyle ya da parmakla döner. Üstte **3D, Önden, Arkadan, Üstten, Yandan** görünüşler, **Ölç** aracı, merdivende geçişi denemek için **İnsan** düğmesi, **ölçülendirme** ve **kaynaklar** (her bağlantı türüne bir renk) ve **Gerçekçi** görünüm vardır. Bir kenara tıklayınca o kenarın ayrıntılı ölçüleri çıkar.

## Sağda: dört sekme

- **Kontrol**: neyin denetlendiği, neyin eksik olduğu.
- **Çıktılar**: indirilecek dosyalar (PDF, DXF, lazer DXF, STL).
- **Kesim listesi**: poz, parça, profil, kesim boyu, adet — CSV ve PDF.
- **Metraj / Teklif**: ağırlık, boya yüzeyi, verimle boy profil kesim planı, tedarikçi fiyatları ve teklif özeti.

## Altta: komut çubuğu

Doğru kutuyu aramanız gerekmez: "genişliği 2200 yap", "daha geniş yap" ya da "çubuk boşluğunu azalt" yazıp Uygula'ya basın.

## CAD Çizim modu

Katalog dışı bir parça için **CAD Çizim** düğmesi 2D / 3D çizim alanını açar: çizgi, çoklu çizgi, dikdörtgen, daire, yay, yazı, ölçüler, delik yerleşimi; taşı, kopyala, döndür, ölçekle, aynala, ötele, buda; nesne yakalama, ortho, polar; katmanlar. Profilsiz katman delikleriyle 3D sac olur, profil verilen katman kesim listesine çubuk olarak girer. DXF içe ve dışa aktarma, lazer DXF.

## Telefonda

Aynı araç telefonun tarayıcısında açılır: ölçüler, 3D, kontroller ve imalat dosyası tek sütunda. Müşterinin yanında ilk fiyat için pratik.

Kart gerekmeden 14 gün deneme, sonra ayda 19 € lansman fiyatı. [Ozerlabs CAD'i açın](https://cad.ozerlabs.com/)
`.trim(),
    },
  },
  {
    slug: 'liste-de-debit-plan-de-coupe-chutes',
    product: 'cad',
    date: '2026-12-15',
    fr: {
      title: 'Liste de débit et plan de coupe des barres : moins de chutes, un devis plus juste',
      metaTitle: 'Liste de débit et plan de coupe : moins de chutes',
      excerpt:
        "Combien de barres de 6 m commander pour un garde-corps, et combien de chute ? Exemple chiffré avec la liste de débit et le plan de coupe d'Ozerlabs CAD.",
      content: `
Le prix d'un ouvrage se joue souvent sur deux choses qu'on estime à l'œil : le nombre de barres à commander et la chute qui part à la ferraille. Une liste de débit juste et un plan de coupe règlent les deux.

## La liste de débit

Pour chaque pièce : un **repère**, le **profil**, la **longueur de débit** en millimètres et la **quantité**. Exemple réel, un garde-corps droit de 2000 mm × 1000 mm sorti par Ozerlabs CAD :

| Repère | Pièce | Profil | Débit (mm) | Qté |
|---|---|---|---|---|
| DK-01 | Montant | 40×40×2 | 950 | 3 |
| KP-01 | Main courante | 40×40×2 | 2000 | 1 |
| UL-01 | Lisse haute | 30×30×2 | 940 | 2 |
| AL-01 | Lisse basse | 30×30×2 | 940 | 2 |
| DC-01 | Barreau | 12×12 | 750 | 16 |
| DP-01 | Platine de pied | 120×120×10, 4 × Ø13 | — | 3 |

## Le plan de coupe

Le logiciel range ensuite ces pièces dans des barres du commerce — **6 m par défaut, trait de scie de 3 mm**, deux réglages modifiables — et affiche le **rendement** par profil. Pour ce garde-corps :

- 12×12 : 16 pièces → **3 barres**, rendement 67 % ;
- 30×30×2 : 4 pièces → **1 barre**, rendement 63 % ;
- 40×40×2 : 4 pièces → **1 barre**, rendement 81 %.

Soit **5 barres** à commander, **35,1 kg** net et **1,89 m²** à peindre ou galvaniser. Le rendement vous dit tout de suite où part la matière : sur un petit ouvrage, la chute pèse lourd ; sur une série, regrouper les débits la réduit.

## Du métré au devis

Dans l'onglet **Métré / Devis**, vous saisissez votre prix au kilo (ou vos prix par barre), le prix de la peinture au m², le temps de main-d'œuvre et votre taux horaire. L'estimation se calcule ; un poste laissé vide n'entre pas dans le total. Les produits achetés tout faits, le verre et la visserie ne sont pas inclus — ils restent à ajouter.

## Ce que ça change

Quand une cote change — le client veut 2200 mm au lieu de 2000 — la liste de débit, le plan de coupe, le métré et le devis se recalculent avec le modèle 3D. Le chiffrage suit le dessin, au lieu d'être refait à la main.

Essayez sur votre propre ouvrage : 14 jours sans carte bancaire, puis tarif de lancement à 19 € par mois. [Ouvrir Ozerlabs CAD](https://cad.ozerlabs.com/) · [Tout sur Ozerlabs CAD](/cad)
`.trim(),
    },
    en: {
      title: 'Cut list and bar cutting plan: less offcut waste, a more accurate quote',
      metaTitle: 'Cut list and bar cutting plan: less waste',
      excerpt:
        'How many 6 m bars should you order for a railing, and how much will end up as offcuts? A worked example with the Ozerlabs CAD cut list and cutting plan.',
      content: `
The price of a job often comes down to two things estimated by eye: the number of bars to order and the offcuts that end up in the scrap bin. A correct cut list and a cutting plan settle both.

## The cut list

For each part: a **mark**, the **profile**, the **cut length** in millimetres and the **quantity**. A real example, a straight 2000 mm × 1000 mm railing from Ozerlabs CAD:

| Mark | Part | Profile | Cut (mm) | Qty |
|---|---|---|---|---|
| DK-01 | Post | 40×40×2 | 950 | 3 |
| KP-01 | Handrail | 40×40×2 | 2000 | 1 |
| UL-01 | Top rail | 30×30×2 | 940 | 2 |
| AL-01 | Bottom rail | 30×30×2 | 940 | 2 |
| DC-01 | Baluster | 12×12 | 750 | 16 |
| DP-01 | Base plate | 120×120×10, 4 × Ø13 | — | 3 |

## The cutting plan

The software then nests these parts into stock bars — **6 m by default, 3 mm saw kerf**, both adjustable — and shows the **yield** per profile. For this railing:

- 12×12: 16 parts → **3 bars**, 67 % yield;
- 30×30×2: 4 parts → **1 bar**, 63 % yield;
- 40×40×2: 4 parts → **1 bar**, 81 % yield.

That is **5 bars** to order, **35.1 kg** net and **1.89 m²** to paint or galvanise. The yield tells you at once where the material goes: on a small job, offcuts weigh heavily; on a series, grouping the cuts reduces them.

## From take-off to quote

In the **Quantities / Quote** tab you enter your price per kilo (or per bar), the paint price per m², the labour time and your hourly rate. The estimate is calculated; a line left empty is not counted. Ready-made purchased products, glass and fasteners are not included — add them yourself.

## What it changes

When a dimension changes — the customer wants 2200 mm instead of 2000 — the cut list, cutting plan, take-off and quote are recalculated with the 3D model. The price follows the drawing instead of being redone by hand.

Try it on your own job: 14 days with no credit card, then a launch price of €19 a month. [Open Ozerlabs CAD](https://cad.ozerlabs.com/) · [All about Ozerlabs CAD](/cad)
`.trim(),
    },
    tr: {
      title: 'Kesim listesi ve boy profil kesim planı: daha az fire, daha doğru teklif',
      metaTitle: 'Kesim listesi ve kesim planı: daha az fire',
      excerpt:
        'Bir korkuluk için kaç boy 6 m profil sipariş etmeli, ne kadarı fire olur? Ozerlabs CAD kesim listesi ve kesim planıyla rakamlı örnek.',
      content: `
Bir işin fiyatı çoğu zaman göz kararı tahmin edilen iki şeyde belirlenir: sipariş edilecek boy sayısı ve hurdaya giden fire. Doğru bir kesim listesi ve kesim planı ikisini de çözer.

## Kesim listesi

Her parça için: **poz**, **profil**, milimetre cinsinden **kesim boyu** ve **adet**. Gerçek örnek, Ozerlabs CAD'den çıkan 2000 mm × 1000 mm düz korkuluk:

| Poz | Parça | Profil | Kesim (mm) | Adet |
|---|---|---|---|---|
| DK-01 | Dikme | 40×40×2 | 950 | 3 |
| KP-01 | Küpeşte | 40×40×2 | 2000 | 1 |
| UL-01 | Üst lama | 30×30×2 | 940 | 2 |
| AL-01 | Alt lama | 30×30×2 | 940 | 2 |
| DC-01 | Dolgu çubuğu | 12×12 | 750 | 16 |
| DP-01 | Taban platinesi | 120×120×10, 4 × Ø13 | — | 3 |

## Kesim planı

Program bu parçaları piyasadaki boy profillere yerleştirir — **varsayılan 6 m, testere payı 3 mm**, ikisi de değiştirilebilir — ve her profilin **verimini** gösterir. Bu korkuluk için:

- 12×12: 16 parça → **3 boy**, verim %67;
- 30×30×2: 4 parça → **1 boy**, verim %63;
- 40×40×2: 4 parça → **1 boy**, verim %81.

Yani **5 boy** sipariş, **35,1 kg** net ağırlık ve boyanacak ya da galvanizlenecek **1,89 m²** yüzey. Verim, malzemenin nereye gittiğini hemen söyler: küçük işte fire ağır basar; seri işte kesimleri birleştirmek fireyi azaltır.

## Metrajdan teklife

**Metraj / Teklif** sekmesinde kilo fiyatınızı (ya da boy fiyatlarınızı), m² boya fiyatını, işçilik süresini ve saat ücretinizi girersiniz. Tahmin hesaplanır; boş bırakılan kalem toplama girmez. Hazır alınan ürünler, cam ve bağlantı elemanları dahil değildir — onları siz eklersiniz.

## Ne değişir

Bir ölçü değiştiğinde — müşteri 2000 yerine 2200 mm istiyor — kesim listesi, kesim planı, metraj ve teklif 3D modelle birlikte yeniden hesaplanır. Fiyat elle yeniden yapılmaz, çizimi izler.

Kendi işinizde deneyin: kart gerekmeden 14 gün, sonra ayda 19 € lansman fiyatı. [Ozerlabs CAD'i açın](https://cad.ozerlabs.com/) · [Ozerlabs CAD hakkında her şey](/cad)
`.trim(),
    },
  },
  {
    slug: 'perte-au-pli-pli-essai',
    product: 'bendiq',
    date: '2026-10-25',
    fr: {
      title: "Perte au pli : mesurez-la sur votre presse plieuse avec un seul pli d'essai",
      metaTitle: "Perte au pli : la mesurer avec un pli d'essai",
      excerpt:
        "Les tableaux de perte au pli sont des moyennes. Votre presse, votre tôle et votre matrice ont leur propre valeur — un pli d'essai, un pied à coulisse et une soustraction suffisent pour la trouver.",
      content: `
Un tableau de perte au pli donne une valeur moyenne. Votre presse plieuse, elle, plie avec **sa** matrice, **votre** lot de tôle et **son** réglage. L'écart entre les deux se retrouve sur la pièce : une cote finale qui tombe à côté, une tôle de plus à la ferraille.

La bonne nouvelle : la perte au pli de votre machine se mesure en quelques minutes, avec un seul pli d'essai.

## La méthode en trois gestes

**1. Coupez une bande de longueur connue.** Notez sa longueur exacte : **L**. Mesurez-la, ne vous fiez pas à la cote demandée.

**2. Faites un seul pli**, avec la tôle, l'épaisseur, la matrice (ouverture du V) et l'angle que vous utilisez en production.

**3. Mesurez les deux ailes depuis l'angle extérieur** : **a** et **b**, au pied à coulisse.

La perte au pli vaut alors :

**BD = a + b − L**

Pourquoi ? Parce qu'en mesurant les ailes à l'extérieur, vous comptez deux fois la zone du pli. La différence avec la longueur réellement coupée, c'est exactement ce que le pli « consomme ».

## Un exemple chiffré

Bande coupée : L = 100,0 mm. Après le pli, vous mesurez a = 51,6 mm et b = 51,7 mm.

BD = 51,6 + 51,7 − 100,0 = **3,3 mm**

Vous voulez maintenant un U de 30 / 50 / 30 mm (cotes extérieures), même tôle, même matrice, même angle. Deux plis :

Développé = 30 + 50 + 30 − 2 × 3,3 = **103,4 mm**

C'est la longueur à couper.

## Les règles qui rendent la mesure fiable

- **Une valeur par combinaison.** La perte au pli mesurée vaut pour cette nuance de tôle, cette épaisseur, cette matrice et cet angle. Changez l'un des quatre, refaites un pli d'essai.
- **Mesurez à l'extérieur, toujours.** Si a + b est plus petit que L, la mesure a été prise à l'intérieur ou la bande est mal mesurée : la valeur n'est pas utilisable.
- **Faites deux ou trois bandes.** Si les valeurs s'écartent, la cause est souvent la mesure ou le lot de tôle — mieux vaut le voir sur des chutes que sur une série.
- **Le lot compte.** Une autre coulée, un autre sens de laminage peuvent décaler le résultat. Sur une pièce critique, un pli d'essai avant la série reste la règle.

## Garder la valeur au lieu de la recalculer

Une perte au pli mesurée ne sert que si on la retrouve le jour où on en a besoin. Dans **BENDIQ**, l'application de calcul de pliage pour presse plieuse, vous saisissez L, a et b : l'application fait la soustraction, refuse une mesure incohérente et garde la valeur pour la combinaison tôle + épaisseur + matrice. Le développé, l'ordre de pliage et le contrôle de collision en 4D partent ensuite de cette valeur mesurée.

[BENDIQ sur Google Play](https://play.google.com/store/apps/details?id=com.ozer.bendpro) — 7 jours d'essai, sans carte bancaire.
`.trim(),
    },
    en: {
      title: "Bend Deduction: Measure It on Your Own Press Brake With One Test Bend",
      metaTitle: "Bend deduction: measure it with one test bend",
      excerpt:
        "Bend deduction charts are averages. Your press, your sheet and your die have their own value — one test bend, a caliper and a subtraction are enough to find it.",
      content: `
A bend deduction chart gives an average. Your press brake bends with **its** die, **your** batch of sheet and **its** setup. The gap between the two ends up on the part: a final dimension that misses, one more sheet in the scrap bin.

The good news: your machine's bend deduction takes a few minutes to measure, with a single test bend.

## The method in three steps

**1. Cut a strip of known length.** Write down its exact length: **L**. Measure it — don't trust the ordered size.

**2. Make one bend**, with the material, thickness, die (V opening) and angle you use in production.

**3. Measure both legs from the outside corner**: **a** and **b**, with a caliper.

The bend deduction is then:

**BD = a + b − L**

Why? Measuring the legs on the outside counts the bend zone twice. The difference from the length you actually cut is exactly what the bend "uses up".

## A worked example

Cut strip: L = 100.0 mm. After bending you measure a = 51.6 mm and b = 51.7 mm.

BD = 51.6 + 51.7 − 100.0 = **3.3 mm**

Now you want a 30 / 50 / 30 mm U channel (outside dimensions), same sheet, same die, same angle. Two bends:

Flat length = 30 + 50 + 30 − 2 × 3.3 = **103.4 mm**

That is the length to cut.

## Rules that make the measurement reliable

- **One value per combination.** The measured deduction holds for this material grade, this thickness, this die and this angle. Change any of the four, make a new test bend.
- **Always measure on the outside.** If a + b is smaller than L, the legs were measured on the inside or the strip was measured wrong: the value is not usable.
- **Bend two or three strips.** If the values disagree, the cause is usually the measurement or the sheet batch — better to find out on offcuts than on a production run.
- **The batch matters.** A different heat or rolling direction can shift the result. On a critical part, a test bend before the run is still the rule.

## Keep the value instead of recalculating it

A measured bend deduction is only useful if you can find it on the day you need it. In **BENDIQ**, the press brake bending calculator app, you enter L, a and b: the app does the subtraction, rejects an inconsistent measurement and stores the value for that material + thickness + die combination. The flat pattern, the bend sequence and the 4D collision check then start from that measured value.

[BENDIQ on Google Play](https://play.google.com/store/apps/details?id=com.ozer.bendpro) — 7-day trial, no credit card.
`.trim(),
    },
    tr: {
      title: "Büküm Payı: Kendi Abkantınızda Tek Test Bükümüyle Ölçün",
      metaTitle: "Büküm payı: tek test bükümüyle ölçün",
      excerpt:
        "Büküm payı tabloları ortalamadır. Sizin abkantınızın, sacınızın ve kalıbınızın kendi değeri var — bulmak için bir test bükümü, bir kumpas ve bir çıkarma yeterli.",
      content: `
Büküm payı tablosu ortalama bir değer verir. Abkantınız ise **kendi** kalıbıyla, **sizin** sac partinizle ve **kendi** ayarıyla büker. Aradaki fark parçaya çıkar: tutmayan bir son ölçü, hurdaya giden bir sac daha.

İyi haber: makinenizin büküm payını tek bir test bükümüyle birkaç dakikada ölçebilirsiniz.

## Üç adımda yöntem

**1. Boyu bilinen bir şerit kesin.** Tam boyunu not edin: **L**. Ölçün; istenen ölçüye güvenmeyin.

**2. Tek bir büküm yapın** — üretimde kullandığınız malzeme, kalınlık, kalıp (V açıklığı) ve açıyla.

**3. İki kanadı dış köşeden ölçün**: **a** ve **b**, kumpasla.

Büküm payı:

**BD = a + b − L**

Neden? Kanatları dıştan ölçünce büküm bölgesini iki kez saymış olursunuz. Gerçekte kestiğiniz boyla arasındaki fark, bükümün "yediği" miktardır.

## Sayılı örnek

Kesilen şerit: L = 100,0 mm. Bükümden sonra a = 51,6 mm ve b = 51,7 mm ölçüyorsunuz.

BD = 51,6 + 51,7 − 100,0 = **3,3 mm**

Şimdi aynı sac, aynı kalıp, aynı açıyla 30 / 50 / 30 mm (dış ölçü) bir U istiyorsunuz. İki büküm:

Açınım = 30 + 50 + 30 − 2 × 3,3 = **103,4 mm**

Kesilecek boy bu.

## Ölçümü güvenilir yapan kurallar

- **Her kombinasyona bir değer.** Ölçülen büküm payı bu malzeme cinsi, bu kalınlık, bu kalıp ve bu açı için geçerlidir. Dördünden biri değişirse yeni test bükümü yapın.
- **Hep dıştan ölçün.** a + b, L'den küçükse kanatlar içten ölçülmüş ya da şerit yanlış ölçülmüştür: değer kullanılamaz.
- **İki-üç şerit bükün.** Değerler tutmuyorsa sebep çoğu zaman ölçüm ya da sac partisidir — bunu seride değil, artık parçada görmek daha iyidir.
- **Parti fark eder.** Başka bir döküm ya da hadde yönü sonucu kaydırabilir. Kritik parçada seriden önce test bükümü yine kuraldır.

## Değeri her seferinde yeniden hesaplamak yerine saklayın

Ölçülmüş büküm payı, ihtiyaç duyduğunuz gün bulunursa işe yarar. Abkant büküm hesabı uygulaması **BENDIQ**'te L, a ve b'yi girersiniz: uygulama çıkarmayı yapar, tutarsız ölçümü kabul etmez ve değeri malzeme + kalınlık + kalıp kombinasyonu için saklar. Açınım, büküm sırası ve 4D çarpışma kontrolü bu ölçülmüş değerden hesaplanır.

[Google Play'de BENDIQ](https://play.google.com/store/apps/details?id=com.ozer.bendpro) — 7 gün deneme, kredi kartı istenmez.
`.trim(),
    },
  },
  {
    slug: 'combien-de-temps-site-vitrine',
    date: '2026-08-23',
    fr: {
      title: "Combien de temps faut-il pour créer un site vitrine ?",
      excerpt:
        "Deux à trois semaines, c'est la réponse courte. Ce qui allonge vraiment un délai n'est presque jamais technique — voici ce qui compte, et ce que vous pouvez préparer avant même le premier échange.",
      content: `
La question revient à chaque premier échange, et c'est normal : vous avez une activité à faire tourner, et un chantier qui traîne coûte cher.

La réponse courte : **deux à trois semaines** pour un site vitrine, une fois le périmètre fixé. Mais cette phrase mérite d'être ouverte, parce que le chiffre seul ne dit pas grand-chose.

## Ce qui prend du temps n'est pas le code

Écrire les pages d'un site vitrine bien cadré, c'est quelques jours. Ce qui étire un projet, c'est presque toujours autre chose :

- **Les décisions.** Quelles prestations mettre en avant ? Quel est le message principal ? Une hésitation de trois jours sur la page d'accueil, c'est trois jours de plus.
- **Le contenu.** Textes, photos, tarifs, horaires. Un site ne peut pas être livré avec des cases vides.
- **Les allers-retours.** Chaque retour est utile, mais chacun a un coût en jours.

Autrement dit : le délai dépend davantage de vous que de la technique. Ce n'est pas un reproche, c'est une information utile — parce que cela veut dire que vous avez la main dessus.

## Les quatre étapes, et ce qu'elles demandent vraiment

**1. Découverte.** On clarifie l'objectif, la cible et le budget, et le périmètre est écrit noir sur blanc. C'est l'étape la plus courte en temps de travail et la plus décisive pour le délai : un périmètre flou se paie en semaines plus tard.

**2. Design.** L'interface et le parcours sont dessinés pour votre activité, pas découpés dans un template. C'est ici que se placent les vrais allers-retours — mieux vaut trancher sur une maquette que sur un site déjà construit.

**3. Développement.** Le code est écrit, puis testé sur de vrais appareils. Pas seulement sur un grand écran de bureau : sur un téléphone, avec une connexion ordinaire, comme vos clients.

**4. Mise en ligne.** Publication, configuration du domaine, vérifications. Puis le support et les mises à jour selon vos besoins.

## Trois choses qui allongent réellement un délai

**Le contenu qui n'existe pas encore.** Si les photos doivent être prises et les textes écrits pendant le projet, le calendrier suit ce rythme-là, pas celui du développement.

**Le périmètre qui bouge en cours de route.** Ajouter une fonctionnalité au milieu du développement ne coûte pas seulement le temps de la construire : il faut la redessiner, la tester, la raccorder au reste. C'est précisément pour cela que le périmètre est fixé par écrit au départ, et que le prix ne bouge plus ensuite.

**Les accès manquants.** Nom de domaine, hébergement, comptes existants. Un accès qu'on cherche pendant deux jours, c'est deux jours de retard sur une étape qui aurait pris dix minutes.

## Ce que vous pouvez préparer dès maintenant

Rien de tout cela n'est technique, et tout peut être fait avant le premier rendez-vous :

- La liste de vos prestations, telles que vous les expliqueriez à un client au téléphone
- Vos photos existantes, même imparfaites — on verra ensemble ce qui est utilisable
- Vos horaires, votre zone d'intervention, vos moyens de contact
- Un ou deux sites que vous trouvez clairs (le pourquoi compte plus que le quoi)

Avec ces éléments, l'étape de découverte se règle en un échange au lieu de trois.

## Et si c'est une application mobile ?

Le rythme change : comptez **six à dix semaines** pour une application iOS et Android. La différence ne vient pas seulement du développement, mais des étapes qui n'existent pas pour un site : tests sur appareils réels, préparation des fiches de store, et le temps de validation par Google Play et l'App Store, qui ne dépend de personne d'autre qu'eux.

## Une réponse honnête plutôt qu'une réponse rapide

Un délai annoncé sans avoir vu le périmètre n'est pas un engagement, c'est un chiffre en l'air. C'est pour cela que le devis arrive après un échange, et pas avant : une fois le périmètre fixé, le prix est ferme et la date aussi.

Si vous avez un projet en tête, décrivez-le en quelques lignes — même flou. On vous répond sous un à deux jours ouvrés avec un périmètre écrit et un délai que l'on peut tenir.
`.trim(),
    },
    en: {
      title: "How Long Does It Take to Build a Business Website?",
      excerpt:
        "Two to three weeks is the short answer. What actually stretches a timeline is almost never technical — here is what matters, and what you can prepare before the first conversation.",
      content: `
This question comes up in every first conversation, and rightly so: you have a business to run, and a project that drags is expensive.

Short answer: **two to three weeks** for a business website, once the scope is agreed. But the number alone doesn't tell you much, so let's open it up.

## What takes time isn't the code

Writing the pages of a well-scoped website takes a few days. What stretches a project is almost always something else:

- **Decisions.** Which services go front and centre? What is the main message? Three days of hesitation on the homepage is three days added.
- **Content.** Text, photos, prices, opening hours. A site can't ship with empty boxes.
- **Rounds of feedback.** Every round is useful, and every round costs days.

In other words: the timeline depends more on you than on the technology. That isn't a complaint — it's useful information, because it means the schedule is largely in your hands.

## The four stages, and what they actually demand

**1. Discovery.** We clarify the goal, the audience and the budget, and the scope is written down. It's the shortest stage in working hours and the most decisive for the timeline: a vague scope gets paid for in weeks later on.

**2. Design.** The interface and the journey are drawn for your business, not cut from a template. This is where the real back-and-forth belongs — it's far cheaper to change your mind on a mockup than on a site that's already built.

**3. Development.** The code gets written, then tested on real devices. Not just on a large desktop screen: on a phone, on an ordinary connection, the way your customers will use it.

**4. Launch.** Publishing, domain configuration, final checks. Then support and updates as you need them.

## Three things that genuinely extend a timeline

**Content that doesn't exist yet.** If photos still need taking and copy still needs writing during the project, the schedule follows that pace, not the development pace.

**Scope that moves mid-project.** Adding a feature halfway through doesn't just cost the time to build it: it has to be redesigned, retested and connected to everything else. That's exactly why scope is fixed in writing at the start, and why the price doesn't move afterwards.

**Missing access.** Domain name, hosting, existing accounts. Two days spent hunting for a login is two days lost on a step that should have taken ten minutes.

## What you can prepare right now

None of this is technical, and all of it can be done before the first meeting:

- A list of your services, worded the way you'd explain them to a customer on the phone
- Your existing photos, even imperfect ones — we'll work out together what's usable
- Your opening hours, service area and contact details
- One or two sites you find clear (why you find them clear matters more than which ones)

With those in hand, discovery takes one conversation instead of three.

## What about a mobile app?

The rhythm changes: expect **six to ten weeks** for an iOS and Android app. The difference isn't only development, but the stages a website doesn't have: testing on real devices, preparing the store listings, and review time at Google Play and the App Store — which is in nobody's hands but theirs.

## An honest answer beats a fast one

A deadline quoted before anyone has seen the scope isn't a commitment, it's a number in the air. That's why the quote comes after a conversation rather than before it: once the scope is set, the price is firm and so is the date.

If you have a project in mind, describe it in a few lines — even a rough one. You'll get a reply within one to two working days, with a written scope and a date that can actually be met.
`.trim(),
    },
    tr: {
      title: "Kurumsal Web Sitesi Ne Kadar Sürer?",
      excerpt:
        "Kısa cevap: iki-üç hafta. Ama bir projeyi asıl uzatan şey neredeyse hiçbir zaman teknik değildir — neyin süreyi belirlediğini ve daha ilk görüşmeden önce neleri hazırlayabileceğinizi anlatalım.",
      content: `
Bu soru her ilk görüşmede geliyor ve gelmesi de doğal: döndürmeniz gereken bir iş var, uzayan bir proje ise pahalıya mal oluyor.

Kısa cevap: kapsam belirlendikten sonra bir tanıtım sitesi için **iki-üç hafta**. Ama tek başına bu rakam pek bir şey anlatmıyor; o yüzden açalım.

## Zamanı alan şey kod değil

Kapsamı net çizilmiş bir tanıtım sitesinin sayfalarını yazmak birkaç gün sürer. Projeyi uzatan şey neredeyse her zaman başka bir yerdedir:

- **Kararlar.** Hangi hizmet öne çıkacak? Ana mesaj ne? Ana sayfa üzerinde üç günlük bir tereddüt, projeye eklenen üç gündür.
- **İçerik.** Metin, fotoğraf, fiyat, çalışma saatleri. Bir site boş kutularla teslim edilemez.
- **Gidiş-gelişler.** Her geri bildirim değerlidir, ama her turun gün cinsinden bir bedeli vardır.

Yani süre, teknikten çok size bağlıdır. Bu bir sitem değil, işinize yarayacak bir bilgi: takvimin büyük kısmı sizin elinizde demek.

## Dört aşama ve gerçekte ne istedikleri

**1. Keşif.** Hedef, kitle ve bütçe netleşir; kapsam yazılı hale gelir. Çalışma saati olarak en kısa, süre açısından en belirleyici aşama budur: bulanık bırakılan bir kapsamın bedeli sonraki haftalarda ödenir.

**2. Tasarım.** Arayüz ve kullanıcı yolculuğu sizin işinize göre çizilir, hazır bir şablondan kesilmez. Asıl gidiş-gelişlerin yeri burasıdır — fikir değiştirmek, kurulmuş bir site üzerinde değil maket üzerinde çok daha ucuzdur.

**3. Geliştirme.** Kod yazılır, sonra gerçek cihazlarda test edilir. Yalnızca geniş bir masaüstü ekranında değil; telefonda, sıradan bir bağlantıyla, müşterilerinizin kullanacağı gibi.

**4. Yayına alma.** Yayın, alan adı yapılandırması, son kontroller. Ardından ihtiyacınıza göre destek ve güncellemeler.

## Süreyi gerçekten uzatan üç şey

**Henüz var olmayan içerik.** Fotoğraflar proje sırasında çekilecek, metinler proje sırasında yazılacaksa takvim geliştirme hızına göre değil, o hıza göre ilerler.

**Yol ortasında değişen kapsam.** Geliştirmenin ortasında yeni bir özellik eklemek yalnızca onu yapma süresine mal olmaz: yeniden tasarlanması, test edilmesi ve geri kalanla bağlanması gerekir. Kapsamın en başta yazılı olarak sabitlenmesinin ve fiyatın sonradan oynamamasının sebebi tam olarak budur.

**Eksik erişimler.** Alan adı, barındırma, mevcut hesaplar. İki gün aranan bir şifre, on dakikalık bir adımda kaybedilen iki gündür.

## Şimdiden hazırlayabilecekleriniz

Bunların hiçbiri teknik değil ve hepsi ilk görüşmeden önce yapılabilir:

- Hizmetlerinizin listesi — telefonda bir müşteriye anlatır gibi, o dille
- Elinizdeki fotoğraflar, kusurlu olsalar bile; hangisi kullanılabilir, birlikte bakarız
- Çalışma saatleriniz, hizmet bölgeniz, iletişim yollarınız
- Size net gelen bir-iki site (hangisi olduğundan çok, neden net geldiği önemli)

Bunlar elinizdeyse keşif aşaması üç görüşme yerine bir görüşmede biter.

## Peki mobil uygulama olursa?

Ritim değişir: iOS ve Android uygulaması için **altı-on hafta** beklemek gerekir. Fark yalnızca geliştirmeden gelmez; bir web sitesinde olmayan aşamalardan gelir: gerçek cihazlarda test, mağaza sayfalarının hazırlanması ve Google Play ile App Store'un inceleme süresi — ki o süre onlardan başka kimsenin elinde değildir.

## Hızlı cevap yerine dürüst cevap

Kapsamı görmeden verilen bir süre taahhüt değil, havada bir rakamdır. Teklifin görüşmeden önce değil sonra gelmesinin sebebi bu: kapsam bir kez belirlendiğinde fiyat da tarih de sabittir.

Aklınızda bir proje varsa birkaç satırla anlatın — netleşmemiş olsa bile. Bir-iki iş günü içinde, yazılı bir kapsam ve gerçekten tutulabilecek bir tarihle dönüş yapıyoruz.
`.trim(),
    },
  },
  {
    slug: 'bendiq-hikayesi',
    product: 'bendiq',
    date: '2026-07-20',
    fr: {
      title: "L'histoire de BENDIQ : une app de calcul de pliage de tôle",
      excerpt: "D'un tableur de calcul manuel à une application Android complète avec aperçu 3D — comment est né BENDIQ, et pourquoi construire un produit soi-même reste un pari qui vaut le coup.",
      content: `
Tous les projets chez OzerLabs ne sont pas des sites pour des clients. **BENDIQ** est un produit propre, né d'un besoin concret : les professionnels du pliage de tôle calculent encore souvent leurs facteurs K et leurs développés à la main ou sur un tableur approximatif.

## Le problème de départ

Le facteur K et la longueur développée sont essentiels pour plier une tôle avec précision — une erreur de calcul se traduit directement par une pièce défectueuse. Les calculatrices génériques ne tiennent pas compte des spécificités machine (angle, épaisseur, rayon d'outil), et les tableurs faits maison sont difficiles à partager ou à faire évoluer.

## Ce que fait l'application

BENDIQ calcule le facteur K et le développé à partir de données machine réelles, propose un aperçu 3D en temps réel du profil plié, et génère un PDF prêt à partager avec l'atelier ou le client. Tout depuis un téléphone Android, sans tableur ni calcul manuel.

## Un modèle freemium pensé pour l'essai réel

- 7 jours d'essai complet
- Puis un palier gratuit : 3 PDF par jour, sans logo personnalisé, sans aperçu 3D
- Version Pro à 9,99 € en achat unique, sans abonnement

## Pourquoi construire un produit, pas seulement des sites

Développer BENDIQ en parallèle des sites clients a demandé une infrastructure différente : build et signature automatiques, gestion des licences, publication sur Google Play. C'est plus de travail qu'un site vitrine — mais un produit continue de générer de la valeur sans qu'on reparte de zéro à chaque nouveau client.

## Et maintenant ?

L'application est actuellement en alpha fermée sur Google Play (177 pays, phase de test), avec un passage en production prévu très prochainement. La suite : plus de retours utilisateurs, plus d'itérations, et peut-être un jour d'autres outils du même genre pour d'autres métiers techniques.
`.trim(),
    },
    en: {
      title: "The Story of BENDIQ: A Sheet Metal Bending Calculator App",
      excerpt: "From manual calculations on a rough spreadsheet to a full Android app with 3D preview — how BENDIQ came to be, and why building your own product is a bet worth making.",
      content: `
Not every project at OzerLabs is a client site. **BENDIQ** is an in-house product, born from a real problem: sheet metal bending professionals often still calculate K-factors and flat-pattern lengths by hand or on a rough spreadsheet.

## The starting problem

K-factor and developed length are essential for bending sheet metal precisely — a miscalculation translates directly into a defective part. Generic calculators don't account for machine-specific details (angle, thickness, tool radius), and homemade spreadsheets are hard to share or scale.

## What the app does

BENDIQ calculates K-factor and developed length from real machine data, shows a live 3D preview of the bent profile, and generates a PDF ready to share with the shop floor or a client. All from an Android phone, no spreadsheet or manual math required.

## A freemium model built for real trial

- 7-day full trial
- Then a free tier: 3 PDFs/day, no custom logo, no 3D view
- One-time Pro purchase for €9.99, no subscription

## Why build a product, not just websites

Building BENDIQ alongside client sites required different infrastructure: automatic build and signing, license management, publishing to Google Play. It's more upfront work than a showcase site — but a product keeps generating value without starting from scratch for every new client.

## What's next

The app is currently in closed alpha on Google Play (177 countries, testing phase), with a move to production coming very soon. Next up: more user feedback, more iteration, and maybe one day other tools like it for other technical trades.
`.trim(),
    },
    tr: {
      title: 'Sac Bükme Hesaplama Uygulaması: BENDIQ Hikayesi',
      excerpt: 'Elle yapılan hesaplardan 3D önizlemeli tam bir Android uygulamasına — BENDIQ nasıl doğdu ve kendi ürününü inşa etmek neden değerli bir bahis?',
      content: `
OzerLabs'ta her proje bir müşteri sitesi değil. **BENDIQ**, gerçek bir ihtiyaçtan doğan kendi ürünümüz: sac büküm profesyonelleri hâlâ çoğu zaman K-faktörünü ve açınım uzunluğunu elle ya da gelişigüzel bir excel tablosunda hesaplıyor.

## Başlangıçtaki Problem

K-faktörü ve açınım uzunluğu, sacı doğru bükmek için kritik öneme sahip — bir hesap hatası doğrudan hatalı parçaya dönüşür. Genel amaçlı hesap makineleri makineye özgü detayları (açı, kalınlık, takım yarıçapı) hesaba katmaz, ev yapımı excel tabloları ise paylaşımı ve büyütülmesi zor araçlardır.

## Uygulama Ne Yapıyor?

BENDIQ, gerçek makine verilerinden K-faktörü ve açınım uzunluğunu hesaplıyor, bükülmüş profilin canlı 3D önizlemesini gösteriyor ve atölyeyle ya da müşteriyle paylaşılmaya hazır bir PDF üretiyor. Hepsi bir Android telefondan, excel ya da elle hesaplama olmadan.

## Gerçek Denemeye Uygun Freemium Model

- 7 günlük tam deneme
- Ardından ücretsiz katman: günde 3 PDF, özel logo yok, 3D görünüm yok
- Tek seferlik 9,99€ ile Pro sürüm, abonelik yok

## Neden Sadece Site Değil, Ürün İnşa Etmek?

BENDIQ'i müşteri siteleriyle paralel geliştirmek farklı bir altyapı gerektirdi: otomatik build ve imzalama, lisans yönetimi, Google Play'e yayınlama. Bir vitrin sitesinden daha fazla ön emek — ama bir ürün, her yeni müşteride sıfırdan başlamadan değer üretmeye devam ediyor.

## Sırada Ne Var?

Uygulama şu anda Google Play'de kapalı alfa aşamasında (177 ülke, test süreci), çok yakında production'a geçiş planlanıyor. Sıradaki adımlar: daha fazla kullanıcı geri bildirimi, daha fazla iterasyon, ve belki bir gün başka teknik meslekler için benzer araçlar.
`.trim(),
    },
  },
  {
    slug: 'kucuk-isletmeler-icin-google-business-profile-rehberi',
    date: '2026-07-20',
    fr: {
      title: 'Guide Google Business Profile pour les petites entreprises',
      excerpt: "Pour apparaître sur Google Maps et dans les résultats de recherche locaux, la première étape n'est pas un site web, mais Google Business Profile. Comment le configurer, à quoi faire attention ?",
      content: `
Quand on recherche "garage auto à Bourgoin-Jallieu" ou "pâtisserie près de moi", ce qui apparaît sur la carte, le nom de l'entreprise, la note et les avis viennent tous d'une seule source : **Google Business Profile** (anciennement Google My Business). Même avec un site web, sans ce profil il est presque impossible d'apparaître dans les recherches locales.

## Google Business Profile, quelle différence avec un site web ?

Votre site web est ce que les gens voient quand ils vous recherchent consciemment. Le Business Profile, lui, est intégré directement par Google dans les résultats de recherche et la carte — vous apparaissez même pour des recherches génériques comme "près de moi". Les deux se complètent, l'un ne remplace pas l'autre.

## Étapes de configuration

1. Se connecter sur **business.google.com** avec le compte Google du propriétaire de l'entreprise — pas celui d'une agence ou d'un consultant, pour que la propriété reste entre ses mains.
2. Renseigner le nom, la catégorie (ex. "Garage automobile", "Restaurant") et l'adresse.
3. Une étape de vérification suit — généralement un code envoyé par courrier, parfois par téléphone ou vidéo.
4. Une fois vérifié, le profil devient actif et modifiable.

## Les détails qui renforcent le profil

- **Horaires** à jour, notamment pendant les jours fériés.
- **Photos** régulièrement ajoutées : façade, intérieur, produits ou services.
- **Répondre aux avis** — positifs comme négatifs — signale à Google une entreprise active.
- **Choix de catégorie** précis : une catégorie trop générique nuit à votre visibilité sur les bonnes recherches.

## Le lien avec votre site web

Le lien vers votre site ajouté au profil signale à Google que le site et l'entreprise sont liés, ce qui renforce la crédibilité SEO du site. Penser les deux ensemble est bien plus efficace que les traiter séparément.

## En résumé

Un site web sans Business Profile, c'est rester invisible pour une grande partie de vos clients potentiels. Ensemble, ils forment une présence numérique complète : confiance et visibilité locale.
`.trim(),
    },
    en: {
      title: 'Google Business Profile Guide for Small Businesses',
      excerpt: "If you want to show up on Google Maps and in local search results, the first step isn't a website — it's Google Business Profile. How do you set it up, and what should you watch for?",
      content: `
When someone searches "auto garage near me" or "bakery near me", what shows up on the map — business name, star rating, reviews — all comes from one source: **Google Business Profile** (formerly Google My Business). Even with a website, without this profile it's nearly impossible to show up in local search.

## What's the difference from a website?

Your website is what people see when they deliberately search for you. Business Profile is embedded directly into Google's search results and map — you show up even for generic searches like "near me". The two complement each other; neither replaces the other.

## Setup steps

1. Sign in at **business.google.com** with the business owner's own Google account — not an agency's or consultant's — so ownership stays with the business.
2. Enter the business name, category (e.g. "Auto Repair Shop", "Restaurant"), and address.
3. A verification step follows — usually a postal code, sometimes phone or video verification.
4. Once verified, the profile goes live and becomes editable.

## Details that strengthen the profile

- **Hours** kept accurate, especially around holidays.
- **Photos** added regularly: storefront, interior, products or services.
- **Responding to reviews** — both positive and negative — signals an active business to Google.
- **Precise category** selection: a category that's too generic hurts visibility for the right searches.

## The link to your website

Adding your website link to the profile signals to Google that the site and the business are the same entity, which strengthens the site's SEO credibility. Thinking of both together is far more effective than treating them separately.

## Bottom line

A website without a Business Profile means staying invisible to a large share of your potential customers. Together, they form a complete digital presence: trust plus local visibility.
`.trim(),
    },
    tr: {
      title: 'Küçük İşletmeler İçin Google Business Profile Rehberi',
      excerpt: "Google'da arandığınızda haritada ve arama sonuçlarında çıkmak istiyorsanız, ilk adım bir web sitesi değil — Google Business Profile'dır. Nasıl kurulur, neye dikkat etmeli?",
      content: `
"Bourgoin-Jallieu'de oto tamirci" ya da "yakınımdaki kebapçı" diye arama yaptığınızda karşınıza çıkan harita, işletme adı, yıldızlı puan ve yorumlar — hepsi tek bir kaynaktan geliyor: **Google Business Profile** (eski adıyla Google My Business). Bir web siteniz olsa bile, bu profil olmadan yerel aramalarda görünmeniz neredeyse imkansız.

## Google Business Profile Nedir, Web Sitesinden Farkı Ne?

Web siteniz, insanların bilinçli olarak sizi arayıp tıkladığında gördüğü yerdir. Business Profile ise Google'ın kendisi tarafından, arama sonucunun ve haritanın içine gömülü olarak gösterilir — insanlar sizi aramasa bile "yakınımda X" gibi genel aramalarda karşılarına çıkarsınız. İkisi birbirini tamamlar, biri diğerinin yerine geçmez.

## Kurulum Adımları

1. **business.google.com** adresine işletme sahibinin kendi Google hesabıyla girilir. Mülkiyetin işletmede kalması için bu adımı işletme sahibinin kendi hesabıyla yapması önemlidir — ajans veya danışman hesabıyla değil.
2. İşletme adı, kategori (ör. "Oto Tamirci", "Restoran") ve adres girilir.
3. Doğrulama adımı gelir — genellikle posta yoluyla bir kod gönderilir, bazı durumlarda telefon veya video doğrulaması da sunulur.
4. Doğrulama tamamlanınca profil canlıya çıkar ve düzenlenebilir hale gelir.

## Profili Güçlü Tutan Detaylar

- **Çalışma saatleri** güncel ve doğru olmalı — özellikle tatil günlerinde güncellemeyi unutmayın.
- **Fotoğraflar** düzenli eklenmeli: dış cephe, iç mekan, ürün/hizmet fotoğrafları.
- **Yorumlara yanıt verin** — hem olumlu hem olumsuz yorumlara kısa, profesyonel yanıtlar Google'ın gözünde de aktif bir işletme sinyali oluşturur.
- **Kategori seçimi** kritik: yanlış veya çok genel bir kategori, doğru aramalarda çıkmamanıza sebep olur.

## Web Siteniz ile Bağlantı

Business Profile'a eklediğiniz web sitesi linki, hem kullanıcıyı sitenize yönlendirir hem de Google'a "bu web sitesi ile bu işletme aynı yer" sinyalini verir — bu da SEO açısından web sitenizin güvenilirliğini artırır.

## Özet

Bir web siteniz varsa ama Business Profile'ınız yoksa, potansiyel müşterilerinizin büyük kısmına hâlâ görünmüyorsunuz demektir. İkisi birlikte, hem güven inşa eden hem de yerel aramada bulunmanızı sağlayan tam bir dijital varlık oluşturur.
`.trim(),
    },
  },
  {
    slug: 'restoran-web-sitesi-mi-siparis-sistemi-mi',
    date: '2026-07-20',
    fr: {
      title: 'Site web ou système de commande pour votre restaurant ?',
      excerpt: "Les deux options ne se remplacent pas — elles répondent à des besoins différents. Clarifions la différence avant de choisir ce qui convient à votre établissement.",
      content: `
Si vous gérez un restaurant, un kebab ou un café, la même question revient toujours : "Nous faut-il juste un site web, ou un système de commande en ligne ?" Ces deux options ne se remplacent pas — elles répondent à des besoins différents. Clarifions la différence avant de décider.

## Le site web : votre vitrine

Un site web classique est la carte d'identité numérique de votre entreprise. Il montre votre menu, votre adresse, vos horaires et vos coordonnées. C'est le premier point de contact qui répond à la question "cet endroit est-il fiable ?".

Un site web suffit si :
- Vous prenez encore les commandes par téléphone ou sur place
- Votre objectif principal est la visibilité et la confiance
- Vous voulez apparaître dans les recherches locales avec Google Business Profile

Mais un site web seul ne peut pas prendre de commande, traiter un paiement, ni notifier la cuisine.

## Le système de commande (SaaS) : votre opération

Le système de commande couvre l'arrière-plan de l'activité. Le client choisit dans le menu, personnalise sa commande, finalise le paiement, et la commande arrive directement en cuisine ou dans le panel de gestion. Pour le propriétaire, cela veut dire gain de temps et moins d'erreurs — les malentendus des commandes téléphoniques disparaissent.

Un système de commande a du sens si :
- Le volume d'appels aux heures de pointe alourdit la charge de travail
- Votre menu comporte de nombreux produits personnalisables
- Vous voulez suivre vos données de vente (produit le plus vendu, heures de pointe)

## Les deux ensemble, souvent la bonne réponse

Pour la plupart des entreprises, la bonne réponse est la combinaison des deux : un site qui trouve le client + un système qui traite la commande. **OZER ORDER**, développé pour Le Volkan, est né exactement de ce besoin — le restaurant avait déjà un site, puis la complexité du menu (7 catégories, 27 produits, étapes de personnalisation) a rendu nécessaire la digitalisation des commandes.

## Par où commencer ?

Si vous n'avez pas encore de site web, c'est toujours la première étape — sans confiance ni visibilité, un système de commande seul ne sert à rien. Si vous avez déjà un site et que le volume de commandes pèse sur votre organisation, il est peut-être temps de passer au système de commande.

Dans les deux cas, le principe reste le même : adapter la technologie à votre activité, pas l'inverse.
`.trim(),
    },
    en: {
      title: 'Website or Order System for Your Restaurant?',
      excerpt: "The two options don't replace each other — they answer different needs. Let's clarify the difference before deciding what fits your business.",
      content: `
If you run a restaurant, a kebab shop, or a café, the same question keeps coming up: "Do we just need a website, or an online ordering system?" These two options don't replace each other — they answer different needs. Let's clarify the difference before deciding.

## The website: your storefront

A classic website is your business's digital ID card. It shows your menu, location, hours, and contact details. It's the first touchpoint that answers "is this place trustworthy?"

A website is enough if:
- You still take orders by phone or in person
- Your main goal is visibility and trust
- You want to show up in local search alongside Google Business Profile

But a website alone can't take an order, process payment, or notify the kitchen.

## The order system (SaaS): your operations

An order system covers the operational backend. The customer picks from the menu, customizes the order, completes payment, and the order lands directly in the kitchen or admin panel. For the owner, that means time saved and fewer errors — the mix-ups common with phone orders disappear.

An order system makes sense if:
- Phone traffic during peak hours is overwhelming your staff
- Your menu has many customizable items
- You want to track order data — best-sellers, peak hours

## Often, the answer is both

For most businesses, the right answer is combining both: a site that finds the customer + a system that processes the order. **OZER ORDER**, built for Le Volkan, came from exactly this need — the restaurant already had a website, then the menu grew more complex (7 categories, 27 products, customization steps), making order digitization necessary.

## Where to start

If you don't have a website yet, that's always step one — without trust and visibility, an order system alone won't help. If you already have a site and order volume is straining your operations, it may be time to move to an order system.

Either way, the principle stays the same: shape the technology around your business, not the other way around.
`.trim(),
    },
    tr: {
      title: 'Restoran İçin Web Sitesi mi, Yoksa Sipariş Sistemi mi?',
      excerpt: 'İki seçenek birbirinin yerine geçmez — farklı ihtiyaçlara cevap verir. Hangisinin işletmenize uygun olduğuna karar vermeden önce farkı netleştirelim.',
      content: `
Bir restoran, kebapçı ya da kafe işletiyorsanız, dijitalleşme konusunda karşınıza hep aynı soru çıkar: "Bize sadece bir web sitesi mi lazım, yoksa online sipariş alabileceğimiz bir sistem mi?" Bu iki seçenek birbirinin yerine geçmez — farklı ihtiyaçlara cevap verir. Hangisinin size uygun olduğuna karar vermeden önce farkı netleştirelim.

## Web Sitesi: Vitrininiz

Klasik bir web sitesi, işletmenizin dijital kimlik kartıdır. Menünüzü, konumunuzu, çalışma saatlerinizi ve iletişim bilgilerinizi gösterir. Google'da arandığınızda karşınıza çıkan, müşterinin "bu yer güvenilir mi" sorusuna cevap veren ilk temas noktasıdır.

Bir web sitesi şu durumlarda yeterlidir:
- Siparişleri hâlâ telefonla veya yerinde alıyorsanız
- Asıl hedefiniz görünürlük ve güven inşa etmekse
- Google Business Profile ile birlikte yerel aramalarda çıkmak istiyorsanız

Ama web sitesi tek başına sipariş alamaz, ödeme işleyemez, mutfağa bildirim göndermez.

## Sipariş Sistemi (SaaS): Operasyonunuz

Sipariş sistemi ise işin arka planını da kapsar. Müşteri menüden seçim yapar, siparişi özelleştirir, ödemeyi tamamlar ve sipariş doğrudan mutfağa ya da yönetim paneline düşer. İşletme sahibi için bu, hem zaman kazancı hem de hata payının azalması demektir.

Bir sipariş sistemi şu durumlarda anlamlıdır:
- Yoğun saatlerde telefon trafiği iş yükünü artırıyorsa
- Menünüzde çok sayıda özelleştirilebilir ürün varsa
- Sipariş verilerini takip etmek istiyorsanız

## İkisi Birlikte de Olabilir

Aslında çoğu işletme için doğru cevap ikisinin birleşimidir: müşteriyi bulan bir web sitesi + siparişi işleyen bir sistem. Örneğin Le Volkan için geliştirdiğimiz **OZER ORDER**, tam olarak bu ihtiyaçtan doğdu — restoranın önce web sitesi vardı, sonra menü karmaşıklaştıkça (7 kategori, 27 ürün, özelleştirme adımları) sipariş sürecini dijitalleştirmek gerekti.

## Nereden Başlamalı?

Eğer henüz bir web siteniz yoksa, ilk adım her zaman odur. Web siteniz varsa ve sipariş yoğunluğu operasyonu zorluyorsa, o zaman sipariş sistemine geçmenin zamanı gelmiş olabilir.

Her iki durumda da işin özü aynı: teknolojiyi işinize göre şekillendirmek, işinizi teknolojiye göre değil.
`.trim(),
    },
  },
]
