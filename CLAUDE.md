# OZER LABS — PROJE ÇALIŞMA STANDARDI

Bu depoda yapılan **her** iş bu dosyaya tabidir. Görev "sadece metni değiştir"
kadar dar olsa bile geçerlidir.

## 0. Önce ne okunur, çelişkide hangisi kazanır

Global kurallar `~/.claude/CLAUDE.md` içindedir ve **burada tekrarlanmaz**:
- Genel Çalışma ve Gerçeklik Standardı (madde 1-25)
- Davranışsal Tasarım ve İkna Standardı (madde 26-30)
- Global Ürün Standardı — Psikoloji · UX · UI · Dönüşüm · Marka (madde 31-39)

**Öncelik:** Gerçeklik (1-25) > Davranışsal Tasarım (26-30) > Global Ürün
Standardı (31-39) > bu dosya. Bu dosya onları **sertleştirir**, gevşetmez.
Çelişkide daha güvenli ve doğrulanabilir olan kural uygulanır.

Oturum hafızası oturumlar arasında taşınmaz. Bu yüzden projenin canlı durumu
`~/.claude/projects/C--Users-halil/memory/ozerlabs-proje-durumu.md` dosyasında
tutulur — **OzerLabs görevine başlamadan önce o dosya okunur**, iş bitince
güncellenir.

## 1. Proje kimliği (2026-08-20'de ölçüldü)

| | |
|---|---|
| Ne | OzerLabs tanıtım + müşteri kazanım sitesi (solo stüdyo, Fransa) |
| Yol | `C:\Users\halil\Ozerlabs` |
| Remote | `github.com/halilozer03-dotcom/Ozerlabs.git` (main) |
| Yığın | React 18 · react-router-dom 7 · Vite 5 · marked (blog) · sharp (marka scripti) |
| Yayın | Cloudflare, `wrangler.toml` → `wild-firefly-6ee1`, `./dist`; bilinmeyen adres gerçek 404 (§6) |
| Dev sunucu | `ozerlabs-dev` (preview_start ile). Proje içi `.claude/launch.json` 5199 der ama cwd genelde `C:\Users\halil` olduğu için oradaki launch.json okunur; 5199'u BENDIQ tuttuğundan OzerLabs **5200**'e tanımlandı (`cwd` alanıyla) |
| Diller | **18 dil** (11.12.2026) — liste BENDIQ Android/iPhone ile aynı, tek kaynak `src/i18n/locales.js`; fa ve ar sağdan sola. fr (varsayılan) · en · tr tam içerik (`translations.js`, `bendiqPage.js`); diğer 15 dil `src/i18n/extra/<kod>.js`. fr kök adreste, en `/en/…`, tr `/tr/…`; ek 15 dil ön eksiz adreste ziyaretçiye göre (ayrıntı §4) |
| Sayfalar | `/` (yedi bölüm) · `/bendiq` · `/cad` · `/blog` · `/blog/:slug`, üçü de fr / en / tr; eski slug 301 |
| İletişim | Form `POST /api/contact` (`worker/index.js`, Cloudflare Email Routing → ozer.labs@gmail.com); hata olursa `mailto:` yedeği |

Ana sayfa sırası (20.12.2026)
Hero (BENDIQ ve Ozerlabs CAD yan yana) → Projeler (öne çıkan kart BENDIQ) → Hizmetler →
Ozerlabs CAD (`#ozerlabs-cad`) → Çalışma biçimi → Kapsam → İletişim → Footer.
Menüde ve footer'da BENDIQ ilk öğe (`/bendiq`). Zemin ritmi değişmedi.

## 2. Ticari zincir — her değişiklik bunun bir halkasına dokunur

GÖRÜNÜRLÜK → İLK 5 SANİYEDE NE YAPTIĞIMIZIN ANLAŞILMASI → KANIT (yayında,
çalışan ürün) → BELİRSİZLİĞİN AZALMASI (kapsam + teslim süresi) → DÜŞÜK
SÜRTÜNMELİ İLETİŞİM → 1-2 İŞ GÜNÜ DÖNÜŞ.

Ziyaretçi profili: küçük işletme sahibi (restoran, kuaför, garaj, imalat).
Teknik değil, riskten kaçınır; "kim yapıyor, ne kadar sürer, ne alacağım"
sorularının cevabını arar. Metin ve tasarım bu üç soruya çalışır.

**Karar testi — her değişiklikte:** "Bu değişiklik dikkati, anlamayı, güveni,
karar vermeyi, eyleme geçmeyi veya ticari sonucu gerçekten iyileştiriyor mu?"
Cevap hayırsa, sırf modern/güzel göründüğü için yapılmaz.

## 3. YERLEŞİK KARARLAR — gerekçesiz geri alınmaz

Bunlar bu sitede bilinçli alınmış ve koda gerekçesiyle yazılmış kararlardır.
Yeni bir görev bunlardan birini bozuyorsa **önce nedenini söyle**, sonra dokun.

**Dürüstlük**
- Proje kartlarında durum çipi: `Yayında` / `Tasarım aşamasında`
  (`Projects.jsx`). Tasarım aşamasındaki iş yayındaymış gibi gösterilmez.
- Hero’da gerçek BENDIQ telefonu ile Ozerlabs CAD tableti aynı hizada durur.
  Cihaz ve altyazı tek bağlantıdır (`HeroVisual.jsx`), hedefler `/bendiq#platformlar` ve `/cad`.
- **Teknoloji yığını yazılmaz (2026-10-25, kullanıcı):** "teslim ettiğimiz projelerin
  arkasındaki teknolojiler" şeridi kopyalayana yol gösterdiği için kaldırıldı (`TechStrip.jsx`
  silindi); proje kartı `meta` yalnız yılı taşır, hizmet metninde ve blogda çerçeve/servis
  adı (React, Capacitor, Supabase…) geçmez. Yeni içerikte de yığın adı yazılmaz.
- Hero güven göstergeleri sitede zaten var olan bilgilerden gelir; yeni ve
  doğrulanamaz iddia eklenmez (`Hero.jsx`).
- **Google puanı göstergesi (2026-08-23):** dördüncü güven göstergesi gerçek
  Google İşletme Profilinden gelir — **5,0 · 6 değerlendirme**, canlı profilden
  ölçüldü. Sayı uydurulmuyor ve ziyaretçi doğrulayabilsin diye profile
  **linkli** veriliyor (`links.js` → `GOOGLE_BUSINESS`). Puan veya sayı
  değişirse `translations.js`'teki `eyebrow.rating` **18 dilde birlikte**
  (ana üç + `src/i18n/extra/*.js`) güncellenir; eski sayı bırakılırsa gösterge yanlış iddiaya dönüşür.
- **Konum "Lyon, France"** (2026-08-23, kullanıcı talimatı). **Açık adres
  hiçbir yere yazılmaz** — ne siteye, ne Google İşletme Profiline, ne sosyal
  hesaplara. GBP bilerek "hizmet bölgesi" işletmesi olarak kurulu: konum alanı
  *"Konum yok, yalnızca teslimat ve evlere yönelik hizmetler"*, yalnızca ülke
  düzeyinde bölge listeli. Bu ayar bozulmamalı.
- Sosyal bağlantılar yalnızca gerçekten var olan hesaplar (`Footer.jsx`).
- Ölçülmemiş sayı yok: "X mutlu müşteri", "%Y dönüşüm", yıldız ortalaması,
  müşteri yorumu — hiçbiri uydurulmaz.

**Dikkat ve tek eylem**
- **CTA metni ile hedefi eşleşmek zorunda.** Metin değiştiğinde hedef de
  kontrol edilir. 08-08'de `ctaPrimary` "Projeleri Gör"den "Ücretsiz Teklif
  Al"a döndü, `Hero.jsx`'teki hash'ler eski kaldı ve birincil buton 12 gün
  boyunca projelere gitti (20-08'de düzeltildi). Bu sınıf hata sessizdir:
  build de, konsol da uyarmaz — yalnızca bağlantıyı okumak yakalar.
- Sayfada birincil buton **iki** tane: hero ve iletişim. Nav CTA'sı ve çekmece
  CTA'sı bunun dışındadır. Kart içi CTA'lar kaldırıldı — aynı çağrı sayfada
  yedi kez geçiyordu (`Services.jsx`, `Pricing.jsx`).
  **İstisna** Ozerlabs CAD bölümünün tek düğmesi ürün sayfasına gider.
- **Ürün sayfasında başlık düğmesi web teklifi değil deneme (23.12.2026).** `/cad` ve
  CAD yazılarında → `cad.ozerlabs.com`, `/bendiq` ve BENDIQ yazılarında →
  `/bendiq#platformlar` (`Nav.jsx productOf`, metin `nav.ctaTrial` 18 dilde; telefonda
  da görünür). Yazı sonundaki düğme de aynı kurala uyar: `blog.js` → `product`
  (`'cad'` / `'bendiq'`; stüdyo yazısında alan yok, "Teklif al" kalır). Yeni ürün yazısına
  `product` yazılmazsa okuyucu yanlış yere gider.
- Blog önizlemesi ana sayfadan kaldırıldı, footer'a indi: ziyaretçiyi
  dönüşümden uzaklaştıran tek bölümdü (`App.jsx`, `Footer.jsx`).
- "En çok tercih edilen" rozeti kaldırıldı: üç seçenekli solo stüdyoda
  popülerlik iddiası inandırıcı değil (`Pricing.jsx`).
- Projeler ızgarası hiyerarşik: kendi ürünümüz büyük, müşteri işleri kompakt.

**15.12.2026 — ürün canlı ve satışta: Ozerlabs CAD (kullanıcı: "CAD'in tanıtımını ozerlabs.com'da yap, yayınla").**
**Ozerlabs CAD** (eski adı METALIQ) (16.11 kararı; 18 dilde değiştirildi). Kendi sayfası **`/cad`**
(`CadPage.jsx`, metin + doğrulama notları `src/content/cadPage.js`, kareler `public/cad/<dil>/`,
prerender 12. denetim). Birincil eylem `cad.ozerlabs.com` (14 gün kartsız deneme), ikincil Microsoft
Store. **Deneme şartları uygulamayla aynı yazılır (23.12.2026):** denemede bütün ürünler
açık ve filigransız, ama günde 1 DXF, 1 PDF, 1 kesim listesi, 1 teklif; sonrasında ücretsiz
sürüm yalnız balkon korkuluğu, filigranlı PDF; ilk ödeme 14 gün içinde iade. "Tam 14 gün"
ve "ekranda tasarım ücretsiz kalır" YAZILMAZ. Uygulamada kota ya da iade değişirse
`cadPage.js` + `blog.js` üç dilde birlikte güncellenir. Ana sayfa bölümünün tek eylemi ve proje kartı artık `/cad`'e gider, menüde "CAD".
Fiyat **lansman fiyatı** (19 € / ay, 190 € / yıl; kullanıcı: "yalnız lansmana özel olduğunu vurgula") —
bitiş tarihi / sayaç yazılmaz. Autodesk karşılaştırması kaynak + tarihle (autodesk.com/fr, 15.12.2026);
fiyat değişirse cadPage.js + blog yazısı birlikte güncellenir. Canlı adrese bağlanmama kararı
bu tarihten beri TARİHÇEDİR (3D vitrin iframe'i hâlâ salt görüntüleme).

**Ana sayfa vitrini `#ozerlabs-cad` (`CadShowcase.jsx`, `data-surface="raise"`)**
- 07.10.2026 kararıyla ürün ilk başta canlı adrese bağlanmadı.
  07.10–15.11 hero'nun altında ve nav'da ilkti, 15.11'den beri Hizmetler'in
  altında, BENDIQ öne alındı (kullanıcı kararı). Projeler kartı artık `/cad` sayfasına gider. İlk sürümdeki açılır pencere
  (ProjectShowcase) kaldırıldı: kullanıcı tanıtımı eksik ve geride buldu.
- **Ana mesaj (kullanıcı):** basit bir 3D görsel değil — atölyeye giden
  belgeler: kesim listesi, PDF imalat dosyası, AutoCAD ve lazer kesim için
  DXF. **"AutoCAD'e %100 entegre" yazılmaz** (AutoCAD'de açılış test
  edilmedi); yazılan, ölçülen biçimdir: DXF R12, mm, parça türüne göre katman.
- **Lazere tüm korkuluk değil, yalnız sac gider** (kullanıcı, 2026-10-07).
  Araç 2026-10-08'den beri bunu kendisi veriyor: "DXF découpe laser (tôle
  seule)" (CAD PR #145) — her sac pozu ayrı dosya, yalnız `TOLE` +
  `TOLE-PERCAGE`, poz + adet dosya adında, dosyada yazı yok. Sitedeki lazer
  görseli bu çıktıdan üretilir: `laser_sheet.py` girişi
  `assets/docs/railing-decoupe-laser-SP-01-x2.dxf` (canlı indirmeyle SHA-256
  aynı; SP-01, 940 × 770 mm, 73 kesim, 2 adet). 07.10'daki elle ayıklanmış
  görselle piksel piksel aynı çıktı (geometri birebir). Alt metin ("calques
  TOLE et TOLE-PERCAGE du DXF d’Ozerlabs CAD") doğru kalır.
- Kesim listesi tablosu gerçek çıktıdır (2000 mm korkuluk, canlı araçtan
  ölçüldü; 2800 mm notu da). Araç değişirse `translations.js → cadShowcase.example`
  18 dilde birlikte güncellenir (ek diller `extra/*.js`). Diziler şema
  denetiminde yalnız uzunlukla karşılaştırılır — dilleri elle eş tut.
- 11 iş türünün hepsi gösterilir (video 11 sahne + 11 kutucuk). Pergola
  sahnesi kullanıcı seçimi: duvara dayalı, lamelli düz çatı (Gibus Twist),
  üç cephe motorlu zip perde — açık/eğimli pergola **reddedildi**.
- Medya tek kaynak `src/content/cadShowcase.js`, dosyalar
  `public/showcase/ozerlabs-cad/` (Worker Range 206 yalnız `/showcase/*`'ta —
  iOS video için şart). Her şey çalışan araçtan çekildi; aracın üstteki CIMS
  marka satırı hiçbir karede yok. Video **kare kare** kaydedilir (screencast
  sahne sürelerini tutarsız üretiyordu). Vitrin betikleri `~/.claude/tools/` altında
  (record2.cjs → assemble2.py →
  prep_site.py, doğrulama verify2.cjs).
- Video `preload="none"`: sayfa yüküne eklenmez, görünür olunca sessiz
  oynar, çıkınca durur; ziyaretçi durdurursa bir daha başlatılmaz; hareket
  azaltmada kendi oynamaz.

**12.10.2026 eklemeleri (kullanıcı istekleri)**
- **Hero kitle ayrımı:** ikincil "Projeleri gör" yerine iki bağlantı (Endüstriyel /
  Yerel işletme çözümleri). İkisi de `#projeler`'e iner ve ızgarayı
  `location.state.segment` ile süzer (`Projects.jsx` süzgeç: Tümü / Endüstriyel /
  Yerel işletme; projede `segments` dizisi, üç dilde aynı). Birincil eylem tek kaldı.
  `App.jsx` ScrollManager `location.key`'e de bakar (aynı hash'e ikinci gidişte kaydırma).
- **Hero telefonu = BENDIQ ana ekranı** (Play karesi 01_calculation, durum çubuğu ve
  alttaki beyaz 2D kırpılmış) + üstünde hazır marka bandı `bendiq-banner-serit`
  → `public/bendiq-ana-ekran.webp` 698×1557. 4D pres karesi BENDIQ proje kartında
  çizimin yanında (`screen` alanı).
- **Ozerlabs CAD 3D = aracın KENDİ görüntüleyicisi**, salt görüntüleme vitrin derlemesi:
  cims-cad PR #146, `cad-tool/vite.vitrine.config.js` → `dist-vitrine/` →
  `public/showcase/ozerlabs-cad/3d/` (elle kopyalanır; araç değişince yeniden derlenip
  kopyalanır). 11 iş türü (kutucuklarla aynı kurulum), korkuluklarda platine yandan
  (alın). **Çıktı YOK** (kullanıcı: "CAD'i kullanıma açma, sadece 3D"): paket ölçüldü —
  DXF/PDF/STL/CSV kodu 0; düzenleme paneli, komut çubuğu, kayıt yok. iframe bölüme
  400 px kala yüklenir (~750 kB gzip). Görüntüleyici HER DİLDE Fransızca (kullanıcı kararı).
  Alın bağlantı: çelik/ferforje platine side, alü nez_de_dalle, cam noktasal rotüllü (clamp, U 2000/6290/2000);
  çitte alın seçeneği yok → platine + 4 ankraj (cims-cad PR, vitrine.js).
- **Video açılışı dönüşsüz** (kullanıcı 12.10): ilk sahne lazer panelli U korkuluk, platine yandan, 4,2 sn sabit
  (record2.cjs `railing` phases hold 4.2, RAIL_ZOOM 0). Korkuluk kutucuğu da yandan bağlı (assets2.cjs).
  3D asma kat: duvara dayalı, önde köşelerde 2 kolon, ara kolon yok (5420 × 2500 — yan aralık sınırı 2500).
- FacturIQ kartı logosu `public/brand/facturiq.webp` (kullanıcının verdiği logonun amblemi).

**Sürtünme**
- Fiyat bölümünün adı "Kapsam". Rakam yok, bu yüzden başlık da fiyat vaat
  etmiyor; her kart "ne alıyorum" + teslim süresi verir (`Pricing.jsx`).
- İletişim formunda bütçe alanı **zorunlu değil** ve ilk seçenek "Henüz
  bilmiyorum" — zorunlu bütçe alanı form terkini yükseltir (`Contact.jsx`).
- Form `/api/contact`'a gider ve e-posta olarak iletilir; mesaj saklanmaz, günlüğe yazılmaz.
  Gönderim başarısızsa `mailto:` açılır (`Contact.jsx`).

**Erişilebilirlik (zorunlu, pazarlığa kapalı)**
- Skip link, `:focus-visible` halkaları, `aria-current`, çekmece için
  `role="dialog"` + Escape + odak dönüşü, `prefers-reduced-motion` desteği.
- Dekoratif görsel `alt=""`; kanıt niteliğindeki görselin gerçek alt metni olur.

## 4. İçerik ve metin

**Dil adresleri (23.12.2026, kullanıcı: "Ayrı adres aç") — tek kaynak `src/i18n/urlLang.js`.**
- fr kök adreste (`/cad`), en `/en/cad`, tr `/tr/cad`. Ön ek yönlendiricinin `basename`'idir:
  bileşenler ön eksiz yol yazar (`<Link to="/cad">`), elle `/en` eklenmez. Ham `<a href="/…">`
  basename'den geçmez; blog metnindeki bağlantıları `BlogPost.jsx` ön ekler.
- Ön ekli adreste dil **adresten** gelir; seçim, ülke ve tarayıcı dili bakılmaz.
- Ön eksiz adres insana aşağıdaki sırayla uyarlanır (18 dil). **Botlara uyarlanmaz**
  (`isBot`): herkese giden Fransızca HTML'i görürler, yoksa ABD'den gelen Googlebot
  Fransızca adresi İngilizce sayardı.
- Dil seçici ve altbilgideki dil bağlantıları aynı sayfanın o dildeki adresine gider.
- `index.html`'deki `lang-wait` betiği bu kuralı elle tekrarlar (yanlış dil bir an görünmesin
  diye gövdeyi gizler); `urlLang.js` değişirse o da değişir.
- Öteki 15 dilin adresi yoktur: görsel, kılavuz ve blog o dillerde İngilizce.

**Açılış dili (ön eksiz adres) — öncelik sırası (`LanguageContext.jsx`):**
kullanıcının açık seçimi > **ülke** > tarayıcı dili > fr.

- Ülke kendi origin'imizden okunur: Cloudflare her sitede `/cdn-cgi/trace`
  sunar, `loc=XX` satırı ziyaretçinin ülkesini verir. **Üçüncü taraf IP
  servisi kullanılmaz**, ziyaretçinin IP'si dışarı çıkmaz — yeni bir dil
  kaynağı eklenecekse bu sınır korunur.
- Eşleme `COUNTRY_LANG` (`LanguageContext.jsx`): TR → tr; FR, BE, CH, LU, MC, MA,
  DZ, TN → fr; diğer 15 dilin ana ülkeleri kendi diline (ör. DE/AT → de, BR/PT →
  pt, AZ → az, IR/AF → fa); listede olmayan her ülke → en. Ülke eklemek bu
  tablonun tek satırı.
- İlk boyama senkron kalsın diye tarayıcı dili başlangıç değeridir; ülke
  bilgisi ağdan gelince düzeltir. Yerelde `/cdn-cgi/trace` olmadığından tespit
  sessizce atlanır — bu yüzden **ülke davranışı ancak canlıda doğrulanabilir**.
- `localStorage` yalnızca **açık seçimde** yazılır, otomatik tespitte yazılmaz.
  Anahtar `ozerlabs-lang-v2`; eskisi (`ozerlabs-lang`) her açılışta otomatik
  yazıldığı için seçim ile tahmin ayırt edilemiyordu, artık okunmuyor.

- **18 dil, iki katman (kullanıcı kararları 15.11.2026 + 11.12.2026).** Dil listesi
  `src/i18n/locales.js` tek kaynaktır ve BENDIQ Android/iPhone'un dil listesiyle
  aynı tutulur (uygulamaya dil eklenirse buraya da). fa ve ar `dir: 'rtl'`.
  - **Ana diller fr / en / tr** tam içeriklidir: metin, uygulama görselleri,
    kullanım kılavuzu, blog yazıları. `translations.js`, `bendiqPage.js`,
    `blogLabels.js` içinde üçü aynı anahtar setini taşır ve **birlikte**
    güncellenir — bir dile metin ekleyip diğerini eski bırakmak hatadır.
  - **Ek 15 dil** (de es it pt pl ro cs ru ar id zh ja ko az fa) ayrı paketlerdir:
    `src/i18n/extra/<kod>.js` (`site`, `bendiq`, `blog` dışa aktarır), yalnız o dil
    seçilince iner. Bu dillerde görsel, kılavuz ve blog **İngilizce** gösterilir;
    sayfada bunu söyleyen not satırı vardır (`guideLangNote`, `langNote` — boş
    olamaz). Şema eşitliğini `scripts/prerender.mjs` denetler; ana dillerde bir
    metin değişince 15 paket de güncellenir, yoksa ek dil eski bilgiyi gösterir.
  - Ek dillerin **anadili denetimi yapılmadı**; BENDIQ terimleri uygulamanın kendi
    çevirilerinden alındı. Anadili denetimi yapılmadan "denetlendi" denmez.
  - İletişim satırı her dilde "Fransızca, İngilizce veya Türkçe yanıt verilir" der
    — yanıt dili 18 değil, 3'tür.
- Varsayılan dil **fr**; hedef pazar Fransa. Türkçe metin "asıl", Fransızca
  "çeviri" değildir; Fransızca birinci sınıf metindir.
- Ton: sakin, net, işini bilen. Abartı, ünlem, "en iyi / lider / devrim" yok.
- Sıra: Clarity > Cleverness · Value > Features · Specificity > Generic ·
  Proof > Promises · Outcome > Jargon.
- Blog yazıları `src/content/blog.js` içinde, dil başına `title/excerpt/content`; başlık
  uzunsa arama sonucu için kısa `metaTitle` (h1 uzun kalır). Ürün yazısına `product`.
  Site haritası kendiliğinden üretilir. Slug değişirse eski slug `redirects.js` →
  `LEGACY_SLUGS`'a yazılır (paylaşılan linkler kırılmaz).

## 5. UI ve tasarım sistemi

- `src/styles/tokens.css` **tek gerçek kaynak**. Bileşen dosyalarında ham hex
  veya keyfi px yok; renk, boşluk, tipografi, radius, gölge, süre hep token.
- Yüzey ritmi zemin **kademesiyle** kurulur, renk değiştirerek değil:
  `void → base → raise → base → raise → base → void` (`data-surface`).
- Neon mavi üç yerde: birincil buton parıltısı, bölüm hairline'ı,
  hero/iletişim atmosferi. Dördüncü bir yere yayılmaz.
- Camgöbeği (`--data`) aksan değil: yalnızca ölçü, veri ve rakam.
- Birincil buton neon dolgu + **koyu** metin (kontrast 7,2:1). Beyaz metin
  kullanma — 2,7:1'e düşer.
- Soluk metin (`--text-muted`) her zeminde en az 4,5:1 (23.12.2026'da #7F90A7'ye açıldı).
- Yeni bir değer gerekiyorsa önce token ölçeğinde karşılığı aranır; ölçek ancak
  gerçekten gerekiyorsa ve gerekçesiyle genişletilir.

## 6. Performans ve SEO

- Fontlar kendi sunucumuzdan (`src/styles/fonts.css`); üçüncü tarafa istek
  gitmez. Yalnızca iki dosya preload edilir, latin-ext bilerek edilmez.
- Her `<img>` `width`/`height` taşır (CLS). Hero görseli `loading="eager"` +
  `fetchpriority="high"`, geri kalanı `lazy`.
- Ölçülen derleme (2026-12-23): ana paket `js 560 kB / gzip 187 kB`, `css 71 kB / gzip 13 kB`. Belirgin artış
  gerekçe ister. (2026-08-23'te js 300,73 kB / gzip 100,82 kB'ydi; blog metni ve ürün
  sayfaları ana pakette.)
- İlk ekrandaki `Reveal` içeriği hiç gizlenmez (`useReveal.js`), yalnız aşağıdakiler belirir.

**Her adresin kendi HTML'i derlemede yazılır (canonical 2026-08-23, gövde + dil 2026-12-23).**
Nedeni: tek `index.html` sunulurken Google blogu ana sayfanın kopyası sayıp dizine
almıyordu (08-08 → 08-23); gövde boş olduğu için JS çalıştırmayan botlar da boş sayfa
görüyordu.

- `npm run build` = `vite build && node scripts/prerender.mjs`. **Sıra
  zorunlu:** `vite build` her seferinde `dist/`i boşaltır, prerender sonra
  çalışmalı. Betiği tek başına veya önce çalıştırmak çıktıyı sessizce siler.
- `prerender.mjs` her sayfayı **fr, en, tr** olarak yazar: gövdeyi `src/entry-server.jsx`
  çizer; `<head>`'de html lang, title, description, canonical, og / twitter, paylaşım görseli,
  karşılıklı `hreflang` (fr, en, tr, x-default = ön eksiz adres) ve sayfanın yapısal verisi
  (SSS, `BlogPosting`, kırıntı) değişir. Sayfa listesi `pagesIn(l)`'dir: yeni sayfa tek
  yere eklenir, üç dil ve site haritası kendiliğinden gelir.
- Tarayıcıda React bu gövdeyi hydrate etmez, `createRoot` ile yerine kendi çizimini koyar
  (dil farklı olabilir). Bileşenler Node'da da çizilir: modül düzeyinde ya da çizim sırasında
  `window` / `document` okunmaz, `useLayoutEffect` yerine dosyalardaki `useIsoLayoutEffect`.
- Paylaşım görselleri `public/og-cad*.jpg`, `og-bendiq*.jpg` (fr eksiz, `-en`, `-tr`); üzerinde
  yazı olduğu için dil başına ayrıdır, eksikse derleme kırılır.
- Alt dizin `index.html` değil **kardeş `.html`** yazılır (`dist/en/cad.html`): Cloudflare'in
  varsayılan `html_handling` modu bunları slash'sız adreste 200 ile sunar, `/blog/`
  biçimi 307 ile kanonik biçime döner; `html_handling` eklenmez.
- `wrangler.toml`: `main` + dizi biçiminde `run_worker_first = ["/api/*", "/showcase/*"]`
  (form ve video aralığı). **`run_worker_first = true` yapılmaz** — sayfalar salt statik kalır.
  `not_found_handling = "404-page"`: bilinmeyen adres `dist/404.html`, `/en` ve `/tr`
  altında kendi dilindeki 404.html ile gerçek 404 döner (`NotFound.jsx`, noindex).
- `public/_redirects`: eski `/showcase/metaliq/*`, büyük harfli `/CAD` `/BENDIQ`, `/fr/*` → kök;
  eski yazı adreslerini prerender ekler. `public/_headers`: güvenlik başlıkları; `/assets/*`
  ve `/fonts/*` kalıcı önbellek — `/fonts` içindeki dosya değişecekse adı da değişmeli.
- `swapOnce()` her kalıp için **tam bir** eşleşme bekler; sıfır veya birden
  fazla eşleşmede derleme kırılır. `index.html`'in `<head>` şablonu
  değiştirilirse derleme burada durur — sessiz yanlış çıktı üretilmez.
- **`sitemap.xml` artık üretilir**, elle tutulmaz (`public/sitemap.xml` silindi).
  **Yeni yazı eklemek için yalnızca `blog.js`'e satır eklenir**, başka hiçbir
  dosyaya dokunulmaz; adresi üç dilde çıkar.
- Adresi değişen yazılar tek kaynakta: `src/content/redirects.js` → `LEGACY_SLUGS`.
  Aynı liste `dist/_redirects`'teki 301'i, `App.jsx`'teki istemci yönlendirmesini ve
  yedek statik sayfayı besler.

**Sekme başlığı — tek sözleşme (2026-08-24).** `src/hooks/useDocumentMeta.js`
başlığı ve açıklamayı yazan **tek** mekanizmadır ve **cleanup'ı yoktur**.
Kural: **başlığın sahibi rotadır.** `<Routes>` aynı anda tek rota bileşeni
bağlar, o bileşen kendi başlığını kendi yazar:
`Home` → `t.meta`, `BlogList` → `blogListTitle(...)`, `BlogPost` → yazının
başlığı, eşleşmeyen adres ve olmayan yazı → `NotFound`.
- Bileşenler ayrılırken "varsayılana dönmez". Eski sözleşme bunu yapıyordu ve
  o varsayılan `siteMeta.js`'ten gelen **sabit Fransızca** metindi: Türkçe
  okuyan ziyaretçi blogdan çıkınca sekmede Fransızca başlık kalıyordu. Kök
  neden buydu; `siteMeta.js` **silindi** (`vite.config.js`'teki `define` bloğu
  duruyor ama kaynakta kullanılmıyor).
- `t.meta?.title` erişimi **optional chaining ile** yazılır: eksik bir çeviri
  anahtarı en fazla başlığın güncellenmemesine yol açsın, beyaz ekran değil.

**Marka adı — tek kaynak `src/content/brand.js`.** Kanonik biçim **`OzerLabs`**
(tek kelime). Gerekçe: logonun kelime markası, alan adı, Play geliştirici
sayfası (`by.ozerlabs`) ve YouTube kanalı (`@Ozerlabs`) zaten tek kelime.
Tümü büyük (`OZERLABS`) ayrı bir ad değil, **tipografik muameledir** — logoda
ve footer telifinde öyle kalır. Blog başlık kalıpları (`blogListTitle`,
`blogPostTitle`) da buradadır: aynı metni hem `prerender.mjs` hem bileşenler
üretir, ayrışırlarsa sekme başlığı gezinme yönüne göre değişirdi.
`brand.js` **Node tarafından da import edilir** — içine React/JSX konulmaz.

**Derleme denetimleri — `scripts/prerender.mjs` (bozulmamalı).** Projede test,
lint ve typecheck yok; tek kapı `npm run build`. Şunlar artık **derlemeyi
kırar** (üçü de bozularak test edildi):
1. `index.html` markası `brand.js` ile ayrışırsa
2. 18 dilden biri marka yazımını kaçırırsa
3. kaynakta eski `Ozer Labs` yazımı kalırsa
4. ana sayfanın fr `<head>` metni `translations.fr.meta` ile ayrışırsa
5. 18 dilin anahtar/tip şeması ayrışırsa (bir dilde eksik anahtar; ek dil
   paketi eksik ya da `guideLangNote` / `langNote` boş)
6. bir blog yazısı fr/en/tr'den birinde eksikse
7–12. sosyal profil / JSON-LD ayrışması, BENDIQ, kılavuz, ölçüm turu, blog etiketleri ve
   `/cad` metin + kare denetimleri (betikteki numaralı açıklamalar)
13. çizilen bir gövde boşsa ya da h1'i yoksa; ürün paylaşım görseli eksikse
- `npm run deploy` = `build && wrangler deploy`. **Bayat `dist` yayına
  çıkmasın diye** eklendi; elle `npx wrangler deploy` çağırmadan önce
  `npm run build` çalıştırılmış olmalı.
- **Canonical'a JS ile dokunulmaz.** SPA gezinmesinde canonical ilk yüklenen
  sayfanın adresinde kalır; bu bilinçlidir ve crawler için zararsızdır
  (Googlebot istemci gezinmesi yapmaz, her URL'i sıfırdan yükler).
- `hreflang` var (23.12.2026): yalnız fr / en / tr. Ek dile adres açılmadan o dil eklenmez.

## 7. Doğrulama protokolü — "tamam" demeden önce

1. `npm run build` — hata yoksa ve bundle boyutu beklenen aralıktaysa geç.
   Son satır **prerender özetini** yazmalı (`3 dilde N sayfa + N eski adres
   yazıldı, sitemap N URL ile üretildi`). Çıkmadıysa prerender çalışmamıştır.
1b. Rota/SEO'ya dokunan her değişiklikte, deploy sonrası **canonical ölçülür**:
   ```
   for p in / /cad /en/cad /tr/cad /en/blog /blog/bendiq-hikayesi; do printf "%-45s " "$p"; \
     curl -s "https://ozerlabs.com$p" | grep -o 'rel="canonical" href="[^"]*"'; done
   ```
   Her satır **kendi adresini** yazmalı ve sayfa başına **tam 1** canonical
   olmalı. Deploy hemen sonrası edge önbelleği birkaç dakika eski sürümü
   sunabilir (ölçüldü) — karışık sonuç görülürse ölçüm birkaç dakika sonra
   tekrarlanır, `?cb=<rastgele>` ile gerçek dosya doğrudan kontrol edilebilir.
   Yeni açılan adres bu sürede 404 de verebilir (23.12.2026'da ölçüldü).
1c. 404, 301, `_headers` ve Worker'ı `vite` göstermez: `npm run build` sonrası
   `wrangler dev` ile bakılır (preview_start'a geçici giriş).
2. `preview_start` → `ozerlabs-dev` (port 5199). Bash ile sunucu başlatma.
3. `read_console_messages` (hata var mı) + `read_page` (içerik ve yapı).
4. **Dil kontrolü:** fr, en, tr her zaman; metin değiştiyse en az bir ek dil
   ve bir sağdan sola dil (fa veya ar). Dil seçici (`<select>`) ile geçilir; fr / en / tr
   geçişinde adres de değişmeli.
5. Etkileşim değiştiyse: çekmece aç/kapa, Escape, form gönderimi.
6. Mobil görünüm kendi ekranında telefon modunda: `resize_window`
   `width: 384, height: 832`, iş bitince `preset: "desktop"`; hayalet görüntü
   olursa `tabs_close` + `preview_start` (2026-10-23, `memory/test-ve-dogrulama-duzeni.md`).
7. Ekran görüntüsü yalnız kritik görsel kanıtta; iş bitince silinir.

Test edilmediyse "doğrulandı" denmez. Ölçülmediyse "hızlandı / iyileşti /
dönüşüm arttı" denmez.

## 8. Yasak

- Dark pattern: sahte kıtlık, sahte sosyal kanıt, sahte aciliyet, gizli
  maliyet, confirmshaming, reddetme yolunu gizleme, yanıltıcı buton hiyerarşisi.
- Uydurma müşteri sayısı, yorum, referans, istatistik, rozet, ödül.
- Tasarım aşamasındaki işi yayında göstermek.
- Kanıtsız üstünlük iddiası ("en iyi", "Fransa'nın lider stüdyosu").
- Bir dili güncelleyip diğer ikisini geride bırakmak.
- İstenmeyen kapsam genişletmesi: görev "metni değiştir" ise tasarım sistemi
  yeniden yazılmaz.

## 9. Bu depoda yapılmış işler (commit geçmişinden, 2026-08-20'de çıkarıldı)

Depo 2026-07-13'te açıldı. Claude ortak yazarlı dört commit var; geri kalanı
aynı çalışma akışının parçası.

- **07-13 → 07-20:** İlk sürüm, portföy kartları (HD Auto, Maison Fairouz,
  Prod Metal), blog altyapısı ve üç yazının FR/EN/TR çevirisi, sitemap.
- **07-30:** ÖZER BEND PRO gizlilik politikası sayfası (`ozer-bend-privacy/`,
  Play Store için — ayrı içerik, sitenin tasarım sistemine dahil değil).
- **08-07:** Yürük Hukuk projesi portföye eklendi.
- **08-08 — büyük yeniden tasarım** (`755bbbb`, 42 dosya, +4384/-991): koyu
  yüzey + neon mavi kimlik, yedi bölüm, token sistemi (`tokens.css`), CSS üç
  dosyaya bölündü, `Process` bölümü `About` içine katlandı,
  `TechStrip`/`SectionHead`/`Logo`/`Icon`/`HeroVisual` eklendi,
  `useScrollState` hook'u.
- **08-08:** Blog sayfaları + SEO + paylaşım görseli; proje durumları
  dürüstleştirildi (yayında / tasarım aşamasında); gerçek OL logosu, yerel
  marka görselleri ve gömülü fontlar (`prep-brand-assets.mjs`); marka işareti
  vektörel yeniden çizim değil logonun kendisi; hero görseli Play sayfasına
  bağlandı (`links.js`).
- **08-15 (commit edilmedi):** BENDIQ kapak ve hero görseli yenilendi (A4 yatay
  teknik çizim), görsel oranları gerçek ölçüye çekildi (720×1560 ve 1020×600),
  BENDIQ açıklaması üç dilde güncellendi (2D/3D/4D + delik yerleşimi + PDF +
  25 dil), `og-image.jpg` küçültüldü, `sections.css` buna göre düzenlendi.

İlgili oturumlar (transkriptleri sistem tarafından silinmiş, yalnızca başlıkları
kaldı): "OzerLabs UI/UX Profesyonel Yeniden Tasarım" (08-07), "OzerLabs tasarım
yenileme" (08-08), "Ozerlabs kartlarını güncelle" (08-09), "Bendiq özerlabs
görüntüsü ve açıklaması" (08-15).

- **08-20 — standart bu dosyaya yazıldı ve uygulandı.** Üç düzeltme:
  (1) hero CTA'larının hedefleri metinle eşleştirildi — birincil buton artık
  `#iletisim`, ikincil `#projeler`, ikincilin ikonu `message-circle` yerine
  `layers`; (2) Kapsam kartlarında fr/en üçer madde taşırken tr dördü
  taşıyordu — eksik üç madde (yayına alma + alan adı, gerçek cihazda test,
  hesap doğruluğu testle kanıtlı) fr ve en'e eklendi; (3) `index.html` FR'ye
  çevrildi (`lang`, title, description, keywords, OG/Twitter, `og:locale`
  fr_FR + alternate, JSON-LD `availableLanguage`).

- **08-20 — açılış dili ülkeye bağlandı** (`7ed1c75`). Canlıda doğrulandı:
  tarayıcı dili `tr`, ülke FR → site Fransızca açıldı; sonra TR seçilip
  yenilenince seçim korundu.

## 10. Açık durum (2026-08-20 ölçümü)

- **Her şey yayında (2026-08-20).** İki commit (`5ee7076` BENDIQ görselleri,
  `537f583` CTA + dil + meta + bu dosya) main'e gönderildi ve Cloudflare'e
  deploy edildi (Version `91171a29`). `ozerlabs.com` ve
  `wild-firefly-6ee1.halilozer03.workers.dev` ikisi de güncel içeriği sunuyor,
  canlıda okunarak doğrulandı. Çalışma dizini temiz.
- ~~**Dil değişince `<title>` ve `<meta description>` güncellenmiyor.**~~
  **ÇÖZÜLDÜ (2026-08-24).** `useDocumentMeta` sözleşmesiyle giderildi (§6).
  Tarayıcıda ölçüldü: ana sayfada FR/EN/TR geçişinde başlık ve açıklama üç
  dilde de değişiyor; TR'deyken yazı → `/blog` → ana sayfa gezinmesinde
  sekmede Türkçe başlık kalıyor (eski hatada Fransızca kalıyordu).
- (TARİHÇE, 23.12.2026'da değişti) `hreflang` yoktu: üç dil tek URL'deydi. Bugünkü
  yapı §4 ve §6'da.
- Bunlar **tespit**tir; kullanıcı istemeden düzeltme yapılmaz.

## 11. Canonical/indeksleme düzeltmesi (2026-08-23) — TARİHÇE

(23.12.2026: SPA fallback, tek URL'de üç dil ve her rotada aynı JSON-LD kalktı; geçerli
yapı §4 ve §6'da. `www` ve `workers.dev` kararları hâlâ geçerli.)

**ÇÖZÜLDÜ ve canlıda ölçüldü.** Google Search Console "Doğru standart etikete
sahip alternatif sayfa" uyarısının kök nedeni bulundu (sabit canonical, §6) ve
prerender ile giderildi. Commit `68779d3`, Cloudflare sürümü `451af771`.
Canlı ölçüm: 5 rotanın 5'i 200 + kendi doğru canonical'ı (n=1); eski slug
`/blog/ozer-bend-pro-hikayesi` yeni yazıyı kanonik gösteriyor; `/blog/` 307 →
`/blog`; sitemap 5 URL; bilinmeyen rotalar hâlâ SPA fallback (gerileme yok).

**`www` → apex 301: KURULDU (2026-08-23), canlıda ölçüldü.**
Cloudflare Dashboard → ozerlabs.com → Rules → Redirect Rules, "Redirect from
WWW to root" şablonundan. Kural adı `Redirect from WWW to root [Template]`,
sıra 1, **Active**. Desen `https://www.*` → hedef `https://${1}`, durum **301**,
**Preserve query string AÇIK** (şablon bunu varsayılan olarak kapalı getiriyor —
açılmazsa `?utm_source=...` gibi parametreler kaybolur, elle işaretlendi).
Ölçüm: `www.ozerlabs.com/blog` → 301 → `https://ozerlabs.com/blog` (tek hop),
query string aynen korunuyor, apex istekleri **etkilenmedi** (200).
**Tuzak:** Deploy sırasında Cloudflare *"This rule may not apply to your traffic
— DNS may not be proxying www"* uyarısı verir. Bu uyarı bu zone için **yanlış**
çıktı; "Ignore and deploy rule anyway" ile kuruldu ve gerçek istekle 301
doğrulandı. Uyarıya bakıp DNS kaydı oluşturmaya gerek yok.
Not: bu iş için ayrı bir redirect Worker'ı da yazılmıştı; panel yolu çalışınca
gereksiz kaldı ve silindi. wrangler OAuth token'ında **zone yazma yetkisi yok**
(yalnızca workers kapsamları), o yüzden Redirect Rules API ile kurulamaz.

**`workers.dev` ikizi: KAPATILDI (2026-08-23), canlıda ölçüldü.**
`wild-firefly-6ee1.halilozer03.workers.dev` aynı içeriği ikinci bir adreste
taranabilir halde sunuyordu. Çözüm **panelden değil koddan**: `wrangler.toml`'a
`workers_dev = false` eklendi — salt varlık sunan (`main` alanı olmayan) bir
yapılandırmada bu anahtar **kabul ediliyor** (ölçüldü). Kod yolu seçildi çünkü
panelden kapatılan rota bir sonraki `wrangler deploy` ile yeniden açılabilir.
Ölçüm: workers.dev üzerinde `/`, `/blog`, `/sitemap.xml` → **404**;
`ozerlabs.com` **etkilenmedi** (5/5 canonical doğru, statik varlıklar 200).
`workers.dev/robots.txt` hâlâ 200 döner ama o **bizim dosyamız değildir** —
Cloudflare'in platform seviyesi içerik-sinyali metnidir; bizim `Allow: /` +
sitemap satırımız orada yoktur.
**İki beklenen çıktı, ikisi de normal:** (1) deploy `No targets deployed for
wild-firefly-6ee1` yazar — bu yalnızca workers.dev tetikleyicisinin kalktığını
söyler, özel alan adı (ozerlabs.com) etkilenmez, **site ayaktadır**;
(2) `Preview URLs will be disabled` uyarısı gelir — bu projede önizleme URL'si
kullanılmıyor, isteniyorsa `preview_urls = true` ile geri açılır.

**Kullanıcı kararı bekleyen tek iş:**
1. **GSC "Düzeltmeyi doğrula"** — panel işi. Ölçüt: yukarıdaki curl çıktısı
   5/5 doğru gelmeden **basılmaz**; erken basılırsa Google ilk örneklemede
   sorunu görüp doğrulamayı anında başarısıza düşürür.

**O gün kapsam dışı kalanlar 23.12.2026'da çözüldü:** dil başına adres, `BlogPosting`
yapısal verisi, 404. `ozer-bend-privacy/index.html` `dist/`e girmez, ozerlabs.com üzerindeki
o adres 404 döner; gerçek bağlantı GitHub Pages'tedir.
