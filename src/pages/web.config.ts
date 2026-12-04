// IIS ayarları (dist/web.config). Taban adrese göre üretilir: kök yayında 404 sayfası /404.html,
// test yayınında (/v4) /v4/404.html olur. Site 500 hatası verirse sunucudaki web.config'i silin
// (barındırma httpErrors bölümünü kilitlemiş olabilir); o zaman yalnızca IIS'in kendi 404 sayfası görünür.
import type { APIRoute } from 'astro';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- hasanemresenol.com: IIS ayarları. Site 500 hatası verirse bu dosyayı sunucudan silin. -->
<configuration>
  <system.webServer>
    <!-- Bulunamayan adreslerde sitenin kendi 404 sayfası gösterilir; yanıt kodu 404 kalır -->
    <httpErrors errorMode="Custom" existingResponse="Replace">
      <remove statusCode="404" subStatusCode="-1" />
      <error statusCode="404" path="${base}/404.html" responseMode="ExecuteURL" />
    </httpErrors>
  </system.webServer>
  <location path="_astro">
    <system.webServer>
      <staticContent>
        <!-- Derlemede adı değişen dosyalar (CSS, JS, görsel, font) tarayıcıda 1 yıl önbellekte kalsın -->
        <clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="365.00:00:00" />
      </staticContent>
    </system.webServer>
  </location>
</configuration>
`;

export const GET: APIRoute = () => new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
