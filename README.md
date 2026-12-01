# hasanemresenol.com

Hasan Emre Şenol'un kişisel portfolyo sitesi. Tek sayfa, derleme adımı gerektirmeyen statik bir site.

## İçerik

- `index.html` — sayfanın tamamı (HTML, CSS ve JavaScript tek dosyada)
- `work/` — portfolyodaki 25 sitenin ekran görüntüleri (880×550 WebP)
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `.htaccess`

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

Depodaki dosyaları `README.md`, `.gitignore` ve `.git/` hariç sunucunun kök klasörüne (genellikle `public_html/`) yükleyin. `.htaccess` gizli bir dosyadır; FTP programınızda gizli dosyaları göster ayarını açın.

Yayına almadan önce `cv.pdf` dosyasını da köke ekleyin; sayfadaki "CV'yi indir" butonları bu dosyayı açar.
