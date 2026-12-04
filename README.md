# hasanemresenol.com — v4 (Astro)

Hasan Emre Şenol'un portfolyo sitesinin yeni sürümü. Canlı site `main` dalında kalır; bu dal (`v4`) Astro ile baştan yazılan sürümdür.

## Kurulum

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/ → sunucunun köküne yüklenecek sürüm
npm run build:v4   # dist/ → /v4 test klasörüne yüklenecek sürüm (noindex)
npm run preview    # derlenmiş sürümü yerelde gösterir
```

Node 20 veya üstü gerekir.

## Yapı

- `src/pages/index.astro` — ana sayfa (bölümleri sırayla dizer)
- `src/components/` — Header, Hero, Works (sabitlenen işler + diğer markalar), Corporate, Process, Services, Atelier, AboutShort, Contact
- `src/data/home.ts` — ana sayfanın bütün metinleri ve proje listesi; metin değişikliği yalnızca burada yapılır
- `src/styles/global.css` — renk, yazı ve boşluk tokenları (açık/koyu mod sistem ayarından)
- `src/scripts/motion.ts` — Lenis + GSAP ScrollTrigger: kod çözme açılışı, sabitlenen işler, çizgi/perde/kelime efektleri
- `src/scripts/works.ts` — işler bölümünde etkin projeyi yönetir (hareket kapalıyken de çalışır)
- `src/scripts/track.ts` — `data-event` olayları (GA4 ve Umami bağlanınca gönderilir)
- `src/assets/` — proje ekran görüntüleri ve atölye fotoğrafları (derlemede WebP'ye çevrilir)
- `public/` — CV'ler, favicon, robots, sitemap, web.config (olduğu gibi kopyalanır)
- `cv-src/` — CV üretim betiği (sunucuya yüklenmez)

## Hareket ve erişilebilirlik

"Hareketi azalt" açıksa Lenis, ScrollTrigger ve bütün efektler kapalıdır; işler bölümü sabit bir liste ve yapışkan önizleme olarak çalışır. Kod çözme efekti `aria-hidden` bir kopyada çalışır, ekran okuyucular metni düz okur. JavaScript yüklenmezse sayfa eksiksiz görünür.

## Yayına alma (FTP, IIS)

`dist/` klasörünün içeriğini yükleyin. Test için `npm run build:v4` çıktısını sunucuda `/v4` klasörüne koyun.
