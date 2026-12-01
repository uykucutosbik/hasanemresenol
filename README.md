# hasanemresenol.com

Hasan Emre Şenol'un kişisel portfolyo sitesi. Tek sayfa, derleme adımı gerektirmeyen statik bir site.

## İçerik

- `index.html` — sayfanın tamamı (HTML, CSS ve JavaScript tek dosyada)
- `work/` — portfolyodaki 25 sitenin ekran görüntüleri (880×550 WebP)
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `web.config` (sunucu IIS)

## Özellikler

- TR / EN dil geçişi (tarayıcı diline göre açılır, seçim hatırlanır)
- Sistem ayarına göre açık / koyu tema (Visual Studio 2019 Light / Dark paleti)
- Three.js ile 3D proje halkası, Lenis ile yumuşak kaydırma (ikisi de CDN'den yüklenir; yüklenemezse sayfa yine eksiksiz çalışır)
- "Hareketi azalt" ayarına uyum

## Yerelde çalıştırma

Herhangi bir statik sunucu yeterli:

```bash
npx serve .
# veya
python3 -m http.server 8080
```

## Yayına alma (FTP)

Depodaki dosyaları `README.md`, `.gitignore` ve `.git/` hariç sunucunun kök klasörüne yükleyin. Sunucu IIS olduğu için ayarlar `web.config` dosyasında; şu an yalnızca `work/` görsellerine 1 yıllık önbellek ekliyor. Site 500 hatası verirse bu dosyayı silin.

`cv.pdf` (Türkçe) ve `cv-en.pdf` (İngilizce) sayfanın diline göre açılır. İkisi de `cv-src/build.py` ile tek şablondan üretilir (Python + Playwright); `cv-src/` klasörünü sunucuya yüklemeye gerek yok.
