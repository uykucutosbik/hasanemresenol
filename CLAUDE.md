# hasanemresenol.com — çalışma notları

Hasan Emre Şenol'un portfolyo sitesi. Bu dosya projede çalışan yapay zeka araçları ve Emre için ortak kurallardır.
Emre'yle **Türkçe** konuş; commit mesajları da Türkçe.

## Dallar ve yayın

- `main` = canlı site (eski tek sayfalık HTML). **main'e dokunma, push etme.**
- `v4` = Astro ile baştan yazılan yeni sürüm. Bütün iş bu dalda.
- Barındırma IIS + FTP. Emre `dist/` içeriğini elle yükler.
  - Test: `npm run build:v4` → v4.hasanemresenol.com kökü (noindex, GA4 ölçmez).
  - Yayın: `npm run build` → kök.
- `dist/`, `node_modules/`, `.astro/` commit edilmez.

## Komutlar

```bash
npm run dev       # http://localhost:4321
npm run build
npm run build:v4
npm run preview
```

## Yapı

- `src/pages/index.astro` — ana sayfa, bölümleri sırayla dizer
- `src/components/` — Header, Hero, Works, Process, Services, Contact
- `src/data/home.ts` — **bütün metinler burada**; bileşenlere metin gömme
- `src/styles/global.css` — renk/yazı tokenları; açık/koyu mod `prefers-color-scheme` ile otomatik
- `src/scripts/motion.ts` — Lenis + GSAP ScrollTrigger
- `src/scripts/works.ts` — işler bölümünde etkin proje (hareket kapalıyken de çalışır)
- `src/scripts/track.ts` — `data-event` olayları
- `src/lib/url.ts` — iç bağlantılar her zaman `url()` ile yazılır; sayfa adreslerine sondaki "/" eklenir
- `src/pages/sitemap.xml.ts` — site haritası derlemede üretilir; `og/` — paylaşım görselinin kaynağı
- `src/assets/` — görseller `astro:assets` `<Image>` ile kullanılır

## Tasarım (yön A, "Editoryal sakinlik")

- Tam genişlik, içerik en fazla 1920 px, kenar boşluğu `--gx: clamp(20px, 5.5vw, 96px)`. Metin satırları 45–80 karakter.
- Renkler `global.css` içinde. Vurgu: açıkta #2E4B3C, koyuda #F3C98B. Logo (isim) vurgu renginde.
- Yazı: Bricolage Grotesque (başlıklar), Instrument Sans (metin). Fontlar fontsource ile yerelden; Google Fonts bağlantısı ekleme.
- Telefon kırılımı 760 px.
- Logo yok (müşteri marka logoları kullanılmaz). İstisna: Emre'nin kendi markaları Levgaard ve Uykucu Tosbağa, yalnızca Hakkımda'daki "Kodun dışında" bölümünde. Levgaard'ın altıgen imzası portfolyonun genel motifi yapılmaz.

## Hareket kuralları

- Her efekt `prefers-reduced-motion: reduce` açıkken kapalı olmalı; sayfa o durumda da eksiksiz çalışmalı.
- JavaScript yüklenmezse içerik görünür kalmalı.
- Efekt uygulanan metinlerde gerçek metin `sr-only`, efektli kopya `aria-hidden`.
- Reveal'larda `visibility`/`autoAlpha` kullanma (klavye odağını bozar); yalnızca opaklık + transform.
- Sabitlenen alanın atasına `container-type` verme (fixed pin'i bozar).

## İçerik kuralları

- Ziyaretçi: site yaptırmak isteyen markalar ve ajanslar; ikinci sırada işe alımcılar.
- Ton: sakin, zanaatkâr, profesyonel. Ziyaretçiye "siz", kendinden "ben". Kısa cümleler, satış dili yok.
- **Sadece doğru bilgi:** 16+ yıl, 50+ marka sitesi, gerçek proje ve marka adları. Uydurma rakam, referans veya yorum yok. CV'deki yüzdeler sitede kullanılmaz.
- Para/ödeme konuları sitede anılmaz. "Yoğunluk", "kapasite" gibi satış dili yok.
- Woohoo Digital dönemi işlerinde "Woohoo Digital ile" etiketi.
- İletişim: emre@hasanemresenol.com ve LinkedIn. Telefon yok.
- Köşeli parantezli değerler (ör. `[yıl]`) doğrulanmamış bilgilerdir; Emre onaylamadan doldurma.

## Ölçüm

GA4 (yalnızca çerez onayıyla) + Umami (çerezsiz). Olay adları canlı siteyle aynı kalır (v4'te CV indirme yok; `cv_download` kullanılmıyor):
`contact_click`, `project_click`, `language_switch`, `work_filter`.
Canlı sitedeki kurulum `main` dalındaki `index.html` içinde (GA kimliği, Umami website id, çerez bandı metinleri).

## Site haritası (plan)

| Sayfa | TR | EN |
|---|---|---|
| Ana sayfa | / | /en/ |
| İşler (arşiv, filtreli) | /isler | /en/work |
| Vaka sayfası | /isler/[proje] | /en/work/[project] |
| Hakkımda | /hakkimda | /en/about |
| Gizlilik ve çerezler | /gizlilik | /en/privacy |

Eski tek sayfalık sitenin bağlantıları (#isler gibi) yeni adreslere yönlendirilecek.

## Durum (5 Aralık 2026)

Bitti: Astro kurulumu, ana sayfa 8 bölüm, hareket katmanı, 404.

Bitti (ek): Hakkımda, İşler (filtreli arşiv), İletişim, Gizlilik, 20 vaka sayfası, çerez bandı + GA4 + Umami,
SEO (sondaki "/" ile tek adres, JSON-LD, og.png, otomatik sitemap), eski #çapa bağlantılarının yönlendirmesi.

Vaka sayfaları:
- `projects` (ana sayfadaki 11 iş) + `archiveProjects` (yalnızca arşivden açılan 9 serbest/ortaklık işi) = `caseProjects`;
  vaka sayfası ve site haritası `caseProjects`'ten üretilir. Metin `caseStudies`'te, arşiv kartındaki `case:` sayfaya bağlar.
- Woohoo işlerinden ana sayfadaki 6'sı dışında vaka sayfası yapılmaz; doğrudan kendi sitelerine bağlanır (Emre'nin kararı).
- Görüntüler: `<slug>-uzun.webp` (1440 genişlik, tam sayfa) ve `<slug>-mobil.webp` (780 genişlik), kart `<slug>.webp` (880×550).
  WebP en fazla 16000 px yükseklik; daha uzunu kırpılır ya da küçültülür. Tam sayfa çekimde pencere büyütülmez
  (100vh açılış alanları bozulur), sayfa parça parça çekilip birleştirilir. Çerez bandı varsa "Reddet".
- Hakkımda portresi: Emre'nin kalem çiziminden (potrace) üretilen `src/assets/portre/emre-cizim.svg`; koyu modda
  figür siluetine krem kâğıt (`.paper`) girer.

Sıradaki işler:
- EN sayfalar (Emre onaylayınca; `home.ts` → `langs.en = true` dil düğmesini ve hreflang'i açar)
- İleride: GitHub'da portfolyo hazırlanınca İletişim'e GitHub bağlantısı. Instagram kişisel hesap, sitede yer almaz.

Emre'den beklenenler:
- Popeyes masaüstü görüntüsü
- Kala Film ve Kinkin Film yılları; Kala Film görselleri hâlâ küçük yer tutucu (yeniden çekilecek)
- Hakkımda metnine eklenmek istenen "ilk sistem kuranlardan" cümlesinin netleşmesi

Netleşenler (5 Aralık 2026):
- Woohoo sitelerinden TıklaGelsin ve Hedef Filo güncel değil (canlı bağlantı yok); diğerleri hâlâ Emre'nin sürümü.
  TıklaGelsin görseli web arşivinin 2017 kaydından (src/assets/work/tiklagelsin.webp).
- Filminn: Domainhizmetleri ile. Hedef Filo, Tanoto İhale, Maslak Sigorta: Woohoo Digital ile. O'Dürüm: serbest.
- "20+ geliştiriciye mentorluk" doğru (DScience ve öncesi). İsveççe dil listesinden çıktı.
- Yapay zeka otomasyon: Uykucu Tosbağa'da ve kendi işlerinde kuruyor, n8n gibi araçları deniyor.
- Atlas'ın yeni sitesi şimdilik atlasedu.hasanemresenol.com'da (görüntüler oradan); "Siteyi aç" yayına geçene kadar atlasedu.com.
- Bulunamayan adresler sitenin 404 sayfasını gösteriyor ama yanıt kodu 200 (`src/pages/web.config.ts`, `responseMode="ExecuteURL"`); ana yayından önce düzeltilmeli.
- Levgaard imzası: src/assets/levgaard-acik.svg (özgün renk) ve levgaard-koyu.svg (bronz); yalnızca Levgaard'ın anıldığı yerde.

## Kaynaklar

Tasarım tuvali ve içerik taslağı claude.ai'deki "Portfolyo Site" projesinde (tasarim-yonleri.md, site-icerik-sablonu.md, atolye-levgaard.md). Buradan erişilemezse Emre'den ilgili kısmı yapıştırmasını iste.
