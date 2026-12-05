// Ana sayfa içeriği (TR). Kaynak: "Ana sayfa içerik taslağı" (Docs) ve yön A tuvali.
// Köşeli parantezli değerler henüz doğrulanmamış bilgilerdir; yayından önce doldurulacak.
import type { ImageMetadata } from 'astro';

// "-uzun" ve "-mobil": sayfanın tamamı; mockup içinde kaydırmayla aşağı kayar (Works.astro, motion.ts)
import atlasedu from '../assets/work/atlasedu-uzun.webp';
import atlaseduMobil from '../assets/work/atlasedu-mobil.webp';
import kalafilm from '../assets/work/kalafilm-uzun.webp';
import kalafilmMobil from '../assets/work/kalafilm-mobil.webp';
// Aşağıdakiler canlı sitelerden çekildi (4 Aralık 2026): masaüstü 1440 px, mobil 390 px @2x
import kinkin from '../assets/work/kinkin-uzun.webp';
import kinkinMobil from '../assets/work/kinkin-mobil.webp';
import o3medya from '../assets/work/o3medya-uzun.webp';
import o3medyaMobil from '../assets/work/o3medya-mobil.webp';
import tiktak from '../assets/work/tiktak-uzun.webp';
import tiktakMobil from '../assets/work/tiktak-mobil.webp';
import nuh from '../assets/work/nuh-uzun.webp';
import nuhMobil from '../assets/work/nuh-mobil.webp';
import nobel from '../assets/work/nobel-uzun.webp';
import nobelMobil from '../assets/work/nobel-mobil.webp';
import popeyes from '../assets/work/popeyes-uzun.webp';
import popeyesMobil from '../assets/work/popeyes-mobil.webp';
import sbarro from '../assets/work/sbarro-uzun.webp';
import sbarroMobil from '../assets/work/sbarro-mobil.webp';
import arbys from '../assets/work/arbys-uzun.webp';
import arbysMobil from '../assets/work/arbys-mobil.webp';
import rightpage from '../assets/work/rightpage-uzun.webp';
import rightpageMobil from '../assets/work/rightpage-mobil.webp';
import dgrtasarim from '../assets/work/dgrtasarim-uzun.webp';
import dgrtasarimMobil from '../assets/work/dgrtasarim-mobil.webp';
import airays from '../assets/work/airays-uzun.webp';
import airaysMobil from '../assets/work/airays-mobil.webp';
import threeTwoOne from '../assets/work/3two1-uzun.webp';
import threeTwoOneMobil from '../assets/work/3two1-mobil.webp';
import atlasyelken from '../assets/work/atlasyelken-uzun.webp';
import atlasyelkenMobil from '../assets/work/atlasyelken-mobil.webp';
import odurum from '../assets/work/odurum-uzun.webp';
import odurumMobil from '../assets/work/odurum-mobil.webp';
import publicfilm from '../assets/work/publicfilm-uzun.webp';
import publicfilmMobil from '../assets/work/publicfilm-mobil.webp';
import filminn from '../assets/work/filminn-uzun.webp';
import filminnMobil from '../assets/work/filminn-mobil.webp';
import siltab from '../assets/work/siltab-uzun.webp';
import siltabMobil from '../assets/work/siltab-mobil.webp';
import yorjinal from '../assets/work/yorjinal-uzun.webp';
import yorjinalMobil from '../assets/work/yorjinal-mobil.webp';
import atolyeDikis from '../assets/atolye/atolye-dikis.jpg';
import portreTakim from '../assets/portre/emre-takim.png';

export const contact = {
  email: 'emre@hasanemresenol.com',
  linkedin: 'https://www.linkedin.com/in/hasan-emre-senol/',
};

// EN sayfalar Emre onaylayana kadar yok: false iken dil düğmesi ve hreflang bağlantıları basılmaz.
export const langs = { en: false };

export const seo = {
  title: 'Hasan Emre Şenol — Design Engineer, Frontend ve Ekip Lideri',
  description:
      '16 yıldır markalar ve ajanslar için web arayüzleri tasarlıyor ve kodluyorum. Frontend, .NET, yönetim paneli ve teknik danışmanlık.',
  siteName: 'Hasan Emre Şenol',
  // Paylaşım görseli: public/og.png (1200×630). Kaynağı og/og.html; yeniden üretmek için og/README.md
  ogImage: 'og.png',
  ogImageAlt: 'Hasan Emre Şenol: 16 yıldır markalar ve ajanslar için web arayüzleri tasarlıyor ve kodluyorum.',
  // Yapısal veri (schema.org Person): yalnızca sitede de yazan doğru bilgiler
  jobTitle: 'Design Engineer & Frontend Developer',
  knowsAbout: ['Arayüz tasarımı', 'Frontend geliştirme', 'Angular', 'TypeScript', '.NET', 'Yönetim paneli', 'Ekip liderliği'],
  breadcrumbHome: 'Ana sayfa',
};

export const hero = {
  skills: ['Tasarım', 'Frontend', 'Backend', 'Yapay zeka otomasyon', 'Ekip liderliği', 'El işçiliği'],
  // Satır kırılımı tasarımdaki gibi iki parça
  lines: ['16 yıldır markalar ve ajanslar için', 'web arayüzleri tasarlıyor ve kodluyorum.'],
  cue: 'İşlerimi görün',
};

export interface Project {
  slug: string;
  name: string;
  url: string; // adres çubuğunda görünen alan adı
  href?: string; // satıra tıklanınca gidilen yer; yoksa satır bağlantı olmaz
  external?: boolean;
  role: string;
  tag: string; // "Serbest", "Woohoo Digital ile", "Domainhizmetleri ile"
  image?: ImageMetadata;
  mobileImage?: ImageMetadata; // telefon mockup'ı için
}

// Sıra Emre'nin belirlediği gibi. href'i olmayan satırlar bağlantı olmaz.
// href 'isler/<slug>' olanların vaka sayfası var (caseStudies); canlı siteye vaka sayfasındaki "Siteyi aç" götürür.
export const projects: Project[] = [
  { slug: 'atlasedu', name: 'Atlas Yurtdışı Eğitim', url: 'atlasedu.com', href: 'isler/atlasedu', role: 'Tasarım, Frontend', tag: 'Serbest · Devam ediyor', image: atlasedu, mobileImage: atlaseduMobil },
  { slug: 'kinkin-film', name: 'KIN KIN Film', url: 'kinkin.ist', href: 'isler/kinkin-film', role: 'Frontend, Yönetim paneli', tag: 'Serbest', image: kinkin, mobileImage: kinkinMobil },
  { slug: 'kala-film', name: 'Kala Film', url: 'kalafilm.com', href: 'isler/kala-film', role: 'Frontend, Yönetim paneli', tag: 'Domainhizmetleri ile', image: kalafilm, mobileImage: kalafilmMobil },
  { slug: 'o3-medya', name: 'O3 Medya', url: 'o3medya.com', href: 'isler/o3-medya', role: 'Tasarım, Frontend, Yönetim paneli', tag: 'Domainhizmetleri ile', image: o3medya, mobileImage: o3medyaMobil },
  // Woohoo Digital dönemi. Canlı sitelerin hâlâ Emre'nin sürümü olup olmadığı kontrol edilecek.
  { slug: 'tiktak', name: 'Tiktak', url: 'tiktakkirala.com', href: 'isler/tiktak', role: 'Frontend', tag: 'Woohoo Digital ile', image: tiktak, mobileImage: tiktakMobil },
  { slug: 'nuhun-ankara-makarnasi', name: "Nuh'un Ankara Makarnası", url: 'nuh.com.tr', href: 'isler/nuhun-ankara-makarnasi', role: 'Frontend', tag: 'Woohoo Digital ile', image: nuh, mobileImage: nuhMobil },
  { slug: 'nobel', name: 'Nobel İlaç', url: 'nobel.com.tr', href: 'isler/nobel', role: 'Frontend', tag: 'Woohoo Digital ile', image: nobel, mobileImage: nobelMobil },
  { slug: 'popeyes', name: 'Popeyes Türkiye', url: 'popeyes.com.tr', href: 'isler/popeyes', role: 'Frontend', tag: 'Woohoo Digital ile', image: popeyes, mobileImage: popeyesMobil },
  { slug: 'sbarro', name: 'Sbarro Türkiye', url: 'sbarro.com.tr', href: 'isler/sbarro', role: 'Frontend', tag: 'Woohoo Digital ile', image: sbarro, mobileImage: sbarroMobil },
  { slug: 'arbys', name: "Arby's Türkiye", url: 'arbys.com.tr', href: 'isler/arbys', role: 'Frontend', tag: 'Woohoo Digital ile', image: arbys, mobileImage: arbysMobil },
  { slug: 'rightpage', name: 'Rightpage', url: 'rightpage.com.tr', href: 'isler/rightpage', role: 'Frontend', tag: 'Rightpage ile', image: rightpage, mobileImage: rightpageMobil },
];

// Ana sayfada yer almayan, yalnızca İşler arşivinden açılan vaka sayfaları (serbest ve iş ortaklığı işleri).
// Woohoo Digital işlerinin geri kalanı vaka sayfası olmadan doğrudan kendi sitelerine bağlanır.
export const archiveProjects: Project[] = [
  { slug: 'dgr-tasarim', name: 'DGR Tasarım', url: 'dgrtasarim.com', role: 'Tema uyarlama, Frontend', tag: 'Serbest', image: dgrtasarim, mobileImage: dgrtasarimMobil },
  { slug: 'airays', name: 'Airays', url: 'airays.com', role: 'Frontend', tag: 'Serbest', image: airays, mobileImage: airaysMobil },
  { slug: '3two1-production', name: '3Two1 Production', url: '3two1.pro', role: 'Tema uyarlama, Frontend, Backend, Yönetim paneli', tag: 'Serbest', image: threeTwoOne, mobileImage: threeTwoOneMobil },
  { slug: 'odurum', name: "O'Dürüm", url: 'odurum.com', role: 'Frontend', tag: 'Serbest', image: odurum, mobileImage: odurumMobil },
  { slug: 'public-film', name: 'Public Film', url: 'publicfilm.com.tr', role: 'Tema uyarlama, Frontend, Backend, Yönetim paneli', tag: 'Domainhizmetleri ile', image: publicfilm, mobileImage: publicfilmMobil },
  { slug: 'filminn', name: 'Filminn', url: 'filminn.tr', role: 'Tasarım, Frontend, Backend, Yönetim paneli', tag: 'Domainhizmetleri ile', image: filminn, mobileImage: filminnMobil },
  { slug: 'siltab', name: 'Siltab', url: 'siltab.com.tr', role: 'Frontend, Backend, Yönetim paneli', tag: 'Rightpage ile', image: siltab, mobileImage: siltabMobil },
  { slug: 'yorjinal', name: 'Yorjinal', url: 'yorjinal.com', role: 'Frontend, Backend, Yönetim paneli', tag: 'Rightpage ile', image: yorjinal, mobileImage: yorjinalMobil },
  { slug: 'atlas-yelken', name: 'Atlas Yelken Kulübü', url: 'atlasyelken.com', role: 'Tasarım, Frontend, Backend, Yönetim paneli', tag: 'Serbest', image: atlasyelken, mobileImage: atlasyelkenMobil },
];
// Vaka sayfası üretilen bütün işler: ana sayfadakiler + arşivdekiler
export const caseProjects: Project[] = [...projects, ...archiveProjects];

// Diğer işler: her marka ayrı; href yalnızca adresi doğrulanmış olanlarda (yoksa düz metin)
export interface OtherBrand {
  name: string;
  href?: string;
}
// İşler bölümünün başlıkları (ana sayfa)
export const worksSection = {
  title: 'Çalıştığım işler',
  others: 'Diğer işler',
  all: 'Tüm işler',
};

export const otherBrands: { group: string; brands: OtherBrand[] }[] = [
  {
    group: 'Yemek ve restoran',
    brands: [
      { name: 'TıklaGelsin.com' },
      { name: 'Usta Dönerci', href: 'https://www.ustadonerci.com/' },
      { name: 'Usta Pideci', href: 'https://www.ustapideci.com.tr/' },
      { name: "O'Dürüm", href: 'https://www.odurum.com/' },
    ],
  },
  {
    group: 'Otomotiv ve mobilite',
    brands: [
      { name: 'Hedef Filo' },
      { name: 'Tanoto 2. El', href: 'https://www.tanoto2.com.tr/' },
      { name: 'Tanoto İhale', href: 'https://www.tanotoihale.com.tr/' },
    ],
  },
  {
    group: 'Sanayi ve gıda',
    brands: [
      { name: 'Fırat', href: 'https://www.firat.com/' },
      { name: 'Fıratpen', href: 'https://www.firatpen.com.tr/' },
    ],
  },
  {
    group: 'Kurumsal',
    brands: [
      { name: '1915 Çanakkale Köprüsü', href: 'https://www.1915canakkale.com/' },
      { name: 'Maslak Sigorta', href: 'https://maslaksigorta.com.tr/' },
      { name: 'DGR Tasarım', href: 'https://dgrtasarim.com/' },
      { name: 'Siltab', href: 'https://siltab.com.tr/' },
      { name: 'Airays', href: 'https://www.airays.com/' },
      { name: 'Yorjinal', href: 'https://www.yorjinal.com/' },
    ],
  },
  {
    group: 'Film ve medya',
    brands: [
      { name: 'Public Film', href: 'https://publicfilm.com.tr/' },
      { name: 'Filminn', href: 'https://www.filminn.tr/' },
      { name: '3Two1 Production', href: 'https://3two1.pro/' },
    ],
  },
  { group: 'Eğitim', brands: [{ name: 'Atlas Yelken Kulübü', href: 'https://atlasyelken.com/' }] },
];

export const process = {
  motto: 'Görünen her pikseli de görünmeyen her satırı da bir zanaatkâr özeniyle işlerim.',
  title: 'Nasıl çalışırım',
  steps: [
    { t: 'Dinlerim', d: 'Önce ne istediğinizi dinler, kısa çözüm önerileri sunarım.' },
    { t: 'Yönü siz seçersiniz', d: 'Seçenekleri birlikte değerlendiririz; hangi yoldan ilerleyeceğimize siz karar verirsiniz.' },
    { t: 'Projeyi planlarız', d: 'İşi aşamalara bölüp bir yol haritası çıkarırız. Her adımda not alır, projenin istenen yönde ilerlediğinden emin olurum.' },
    { t: 'Aşama aşama ilerleriz', d: 'Her aşamanın sonunda birlikte değerlendiririz. Gerekirse durur, süreci yeniden planlarız.' },
    { t: 'Teslim', d: 'Netleşen kararlar doğrultusunda projeyi eksiksiz teslim ederim.' },
  ],
  principles: [
    { t: 'Görünmeyen detay', d: 'Güvenlik, hız, renk uyumu, her ekran boyutunda doğru hizalama. Yayına yalnızca gerçekten kullanılan kodu çıkarırım.' },
    { t: 'Sabır', d: 'Kalite sabırla işlenir. Yılların deneyimiyle her projeyi aceleye getirmeden, ayrıntısına özen göstererek ilerletirim.' },
    { t: 'Odak', d: 'Her projeye hak ettiği zamanı ve özeni ayırırım; işin her aşamasında ayrıntıyla ilgilenirim.' },
  ],
};

// Kapsam cetveli: her hizmet, cetveldeki bölümlerden hangilerini kapsadığını gösterir.
// span: [ilk, son] bölüm sırası (0'dan başlar, ikisi de dahil).
export const services = {
  title: 'Neler yapıyorum',
  scaleLabel: 'Kapsam',
  scale: ['Tasarım', 'Frontend', 'Yönetim paneli', 'Ekip ve süreç'],
  items: [
    { t: 'Frontend geliştirme', span: [1, 1], d: 'Hazır tasarımı her ekranda piksel hassasiyetinde, hızlı ve erişilebilir koda dökerim.', k: 'Tasarımı hazır markalar, ajanslar ve ekipler' },
    { t: 'Tasarımla başlayan projeler', span: [0, 1], d: "Arayüz tasarımından başlayıp frontend'e kadar götürürüm; yapay zeka destekli bir akışla tasarım sürecini kısaltırım.", k: 'Sitesini yenilemek isteyen markalar' },
    { t: 'Teknik danışmanlık', span: [3, 3], d: 'Mimari kararlar, ekip süreçleri ve kod kalitesi konusunda destek veririm.', k: 'Büyüyen yazılım ekipleri ve kurumsal projeler' },
    { t: 'Uçtan uca proje', span: [0, 2], d: 'Tasarım, kod ve yönetim paneli tek elden; teknolojiyi projenin kapsamına göre birlikte seçeriz.', k: 'Tek elden çözüm arayan markalar' },
  ] as { t: string; span: [number, number]; d: string; k: string }[],
};

export const contactSection = {
  title: 'Bir projeniz mi var?',
  text: 'Projenizi anlatın; nasıl ilerleyebileceğimize dair önerilerimle size döneyim.',
};

// ---------- Hakkımda sayfası (/hakkimda) ----------
// Kaynak: CV (cv-src/build.py, main dalı) ve canlı site metinleri. CV'deki yüzdeler kullanılmaz.
export const aboutPage = {
  seo: {
    title: 'Hakkımda — Hasan Emre Şenol',
    description:
      "2007'den beri tasarımla kodun buluştuğu yerde çalışıyorum. Frontend, .NET, ekip liderliği ve yapay zeka destekli geliştirme.",
  },
  eyebrow: 'Hakkımda',
  title: 'Tasarımla kodun buluştuğu yerde çalışıyorum.',
  lead: "Ben Emre. 16 yılı aşkın süredir markalar, ajanslar ve yazılım ekipleri için web arayüzleri tasarlıyor ve kodluyorum. Bir işe bir sanat direktörü gibi bakarım, bir yazılımcı gibi işlerim.",
  // Takım elbiseli portre; arka planı kaldırılmış saydam PNG (macOS Vision ile, kaynak: Pictures/Emre Senol.jpg)
  image: portreTakim,
  imageAlt: "Takım elbiseli, gözlüklü ve gülümseyen Emre'nin çizimi",
  facts: [
    { n: '16+', t: 'yıl deneyim' },
    { n: '50+', t: 'marka sitesi' },
    { n: '20+', t: 'geliştiriciye mentorluk' },
  ],
  storyTitle: 'Yolculuk',
  story: [
    "2007'de BilgeAdam'da .NET ve C# eğitimiyle başladım. O dönemde yazmaya başladığım oyun satış scripti ilk büyük projem oldu; 2010'da çıkan ikinci sürümünü 50'den fazla satıcı kullandı.",
    "Atlas Yurtdışı Eğitim'de atlasedu.com'un frontend mimarisini kurdum. Kendi yönetim panelimin ilk sürümünü burada yazdım; tek panelden 10'dan fazla eğitim sitesi yönetildi.",
    "Woohoo Digital'de altı yıl boyunca 25'ten fazla marka sitesinin frontend'ini kodladım. TıklaGelsin, Popeyes, Sbarro, Tiktak ve 1915 Çanakkale Köprüsü bunlardan birkaçı. Ajans tasarımlarını her ekranda piksel hassasiyetinde arayüzlere dönüştürdüm.",
    'Sonra ekip liderliğine geçtim. Gümrük, lojistik ve sağlık platformlarında ekipler yönettim. Code review, mentorluk ve sade iş akışlarıyla ekiplerin daha az hatayla, daha rahat çalışmasına odaklandım.',
    "Nisan 2026'dan beri kendi şirketimle çalışıyorum. 2010'da frontend'ini kurduğum atlasedu.com'u bugün yapay zeka destekli bir akışla baştan tasarlayıp kodluyorum.",
  ],
  ai: "Tasarım ve prototip kısmını Figma, Figma Make, Codex ve Claude Code ile hızlandırıyorum. Uykucu Tosbağa'da ve kendi işlerimde tekrar eden işler için yapay zeka otomasyonları kuruyor, n8n gibi araçları deniyorum. Kararları, kod kalitesini ve son kontrolü ben veriyorum.",
  timelineTitle: 'Deneyim',
  timeline: [
    {
      years: '2026 –',
      role: 'Design Engineer & Frontend Developer',
      org: 'Kendi şirketim',
      note: 'Serbest projeler, atlasedu.com yeniden tasarımı ve yapay zeka otomasyonları.',
    },
    {
      years: '2025',
      role: 'Software Development Team Lead & Frontend Developer',
      org: 'Klinik365',
      note: "Hasta–doktor iletişim platformunu Angular 8'den Angular 19'a sıfırdan yeniden yazdık; hazır temayı projeye özel bileşenlere dönüştürdüm.",
    },
    {
      years: '2023 – 2025',
      role: 'Senior Software Developer Team Lead',
      org: 'BDH',
      note: "Lojistik ve cihaz takip platformlarında 8 kişiye kadar büyüyen ekibe liderlik ettim. Bine yakın birikmiş destek ve hata talebini iki yılda 100'ün altına indirdik.",
    },
    {
      years: '2020 – 2022',
      role: 'Software Team Leader / Senior Frontend Developer',
      org: 'DScience',
      note: "Gümrük platformunda frontend geliştirici olarak başladım, ilk yıl içinde ekip liderliğine geçtim. Otomatik üretilen arayüzü yeniden yazmak yerine API'yi çekirdekte şekillendirdik; hazırladığım şablonlarla ekip 100'den fazla sayfa üretti.",
    },
    {
      years: '2014 – 2020',
      role: 'Frontend Developer',
      org: 'Woohoo Digital',
      note: "25'ten fazla marka sitesinin frontend'ini kodladım.",
    },
    {
      years: '2010 – 2014',
      role: 'Software Developer',
      org: 'Atlas Yurtdışı Eğitim',
      note: 'atlasedu.com frontend mimarisi ve çoklu site yönetim paneli.',
    },
    {
      years: '2007',
      role: 'Yazılım Uzmanlığı Programı',
      org: 'BilgeAdam',
      note: '.NET / C# ve web teknolojileri.',
    },
  ],
  toolsTitle: 'Araçlar',
  tools: [
    { group: 'Arayüz', items: ['TypeScript', 'JavaScript', 'Angular', 'React', 'HTML', 'CSS / SCSS', 'Tailwind', 'Bootstrap'] },
    { group: 'Yapay zeka ile üretim', items: ['Figma Make', 'Codex', 'Claude Code', 'Antigravity'] },
    { group: 'Altyapı', items: ['C#', 'ASP.NET', '.NET Core', 'REST API', 'MSSQL', 'PostgreSQL'] },
    { group: 'Tasarım', items: ['Figma', 'Photoshop', 'Canva'] },
    { group: 'Ekip ve süreç', items: ['Code review', 'Mentorluk', 'Agile / Scrum', 'Jira', 'Git'] },
  ],
  craftTitle: 'Kodun dışında',
  craft: [
    'Kod yazmadığım zamanlarda deri işliyorum. Kesiyor, deliyor, her dikişi elle atıyorum. Levgaard, bu el dikişi çalışmalarımın adı.',
  ],
  tosbaga: {
    text: 'Uykucu Tosbağa, eşim Pelin ile beraber kurduğumuz bebek ürünleri markası. Sitesini ve ürün görsellerini ben hazırladım.',
    logoAlt: 'Uykucu Tosbağa',
    link: { label: 'uykucutosbaga.com', href: 'https://uykucutosbaga.com' },
  },
  craftImage: atolyeDikis,
  craftImageAlt: 'Emre deri bir dosyayı elle dikerken',
  craftLogoAlt: 'Levgaard',
  languagesTitle: 'Diller',
  languages: ['Türkçe: Ana dil', 'İngilizce: Orta-ileri'],
};

// ---------- İşler arşivi (/isler) ----------
// Kaynak: canlı sitedeki arşiv (main dalı, index.html) + v4 ana sayfa listesi.
// who: kimle yapıldığı (filtre). Bilinmeyenlerde who yok: yalnızca "Tümü"de görünür, etiket gösterilmez.
// Görsel: src/assets/work/<img ?? slug>.webp (880×550). Görseli olmayan iş yazı kartıyla gösterilir.
export type WorkWho = 'woohoo' | 'serbest' | 'domainhizmetleri' | 'rightpage';
export interface ArchiveItem {
  slug: string;
  name: string;
  sector: string;
  who?: WorkWho;
  href?: string;
  img?: string;
  case?: string; // vaka sayfası varsa (isler/<slug>): kart siteye değil vakaya gider
}
export const workPage = {
  seo: {
    title: 'İşler — Hasan Emre Şenol',
    description:
      "Serbest olarak, Woohoo Digital ekibinde ve iş ortaklarımla tasarladığım ya da kodladığım marka sitelerinden bir seçki.",
  },
  eyebrow: 'Arşiv',
  title: 'İşler',
  lead: "16 yılda 50'den fazla marka sitesinde çalıştım. Burada serbest olarak, Woohoo Digital ekibinde ve Domainhizmetleri, Rightpage gibi iş ortaklarımla yaptığım işlerden bir seçki var.",
  filterLabel: 'İşleri süz',
  filters: [
    { id: 'all', label: 'Tümü' },
    { id: 'woohoo', label: 'Woohoo Digital ile' },
    { id: 'serbest', label: 'Serbest' },
    { id: 'domainhizmetleri', label: 'Domainhizmetleri ile' },
    { id: 'rightpage', label: 'Rightpage ile' },
  ] as { id: 'all' | WorkWho; label: string }[],
  whoLabel: { woohoo: 'Woohoo Digital ile', serbest: 'Serbest', domainhizmetleri: 'Domainhizmetleri ile', rightpage: 'Rightpage ile' } as Record<WorkWho, string>,
  newTab: '(yeni sekmede açılır)',
  items: [
    { slug: 'atlasedu', name: 'Atlas Yurtdışı Eğitim', sector: 'Yurt dışı eğitim', who: 'serbest', href: 'https://atlasedu.com/', case: 'isler/atlasedu' },
    { slug: 'kinkin', name: 'KIN KIN Film', sector: 'Film prodüksiyon', who: 'serbest', href: 'https://kinkin.ist/', case: 'isler/kinkin-film' },
    { slug: 'kalafilm', name: 'Kala Film', sector: 'Film prodüksiyon', who: 'domainhizmetleri', href: 'https://kalafilm.com/', case: 'isler/kala-film' },
    { slug: 'o3medya', name: 'O3 Medya', sector: 'Dizi ve film', who: 'domainhizmetleri', href: 'https://o3medya.com/', case: 'isler/o3-medya' },
    { slug: 'tiktak', name: 'Tiktak', sector: 'Araç kiralama', who: 'woohoo', href: 'https://tiktakkirala.com/', case: 'isler/tiktak' },
    { slug: 'nuh', name: "Nuh'un Ankara Makarnası", sector: 'Gıda', who: 'woohoo', href: 'https://www.nuh.com.tr/', case: 'isler/nuhun-ankara-makarnasi' },
    { slug: 'nobel', name: 'Nobel İlaç', sector: 'İlaç', who: 'woohoo', href: 'https://www.nobel.com.tr/', case: 'isler/nobel' },
    { slug: 'popeyes', name: 'Popeyes Türkiye', sector: 'Restoran', who: 'woohoo', href: 'https://www.popeyes.com.tr/', img: 'popeyes-uzun', case: 'isler/popeyes' },
    { slug: 'sbarro', name: 'Sbarro Türkiye', sector: 'Restoran', who: 'woohoo', href: 'https://sbarro.com.tr/', case: 'isler/sbarro' },
    { slug: 'arbys', name: "Arby's Türkiye", sector: 'Restoran', who: 'woohoo', href: 'https://arbys.com.tr/', case: 'isler/arbys' },
    { slug: 'rightpage', name: 'Rightpage', sector: 'Kreatif ajans', who: 'rightpage', href: 'https://rightpage.com.tr/', case: 'isler/rightpage' },
    { slug: '1915canakkale', name: '1915 Çanakkale Köprüsü', sector: 'Ulaşım ve altyapı', who: 'woohoo', href: 'https://www.1915canakkale.com/' },
    { slug: 'tiklagelsin', name: 'TıklaGelsin.com', sector: 'Yemek siparişi', who: 'woohoo' },
    { slug: 'ustadonerci', name: 'Usta Dönerci', sector: 'Restoran', who: 'woohoo', href: 'https://www.ustadonerci.com/' },
    { slug: 'ustapideci', name: 'Usta Pideci', sector: 'Restoran', who: 'woohoo', href: 'https://www.ustapideci.com.tr/' },
    { slug: 'odurum', name: "O'Dürüm", sector: 'Restoran', who: 'serbest', href: 'https://www.odurum.com/', case: 'isler/odurum' },
    { slug: 'firat', name: 'Fırat', sector: 'Boru ve plastik', who: 'woohoo', href: 'https://www.firat.com/' },
    { slug: 'firatpen', name: 'Fıratpen', sector: 'PVC pencere', who: 'woohoo', href: 'https://www.firatpen.com.tr/' },
    { slug: 'tanoto2', name: 'Tanoto 2. El', sector: 'İkinci el otomotiv', who: 'woohoo', href: 'https://www.tanoto2.com.tr/' },
    { slug: 'tanotoihale', name: 'Tanoto İhale', sector: 'Araç ihale', who: 'woohoo', href: 'https://www.tanotoihale.com.tr/' },
    { slug: 'hedeffilo', name: 'Hedef Filo', sector: 'Filo kiralama', who: 'woohoo' },
    { slug: 'maslaksigorta', name: 'Maslak Sigorta', sector: 'Sigorta', who: 'woohoo', href: 'https://maslaksigorta.com.tr/' },
    { slug: 'dgrtasarim', name: 'DGR Tasarım', sector: 'Mimarlık', who: 'serbest', href: 'https://dgrtasarim.com/', case: 'isler/dgr-tasarim' },
    { slug: 'siltab', name: 'Siltab', sector: 'Ayakkabı', who: 'rightpage', href: 'https://siltab.com.tr/', case: 'isler/siltab' },
    { slug: 'airays', name: 'Airays', sector: 'Uçak bileti', who: 'serbest', href: 'https://www.airays.com/', case: 'isler/airays' },
    { slug: 'yorjinal', name: 'Yorjinal', sector: 'Organizasyon ve gezi', who: 'rightpage', href: 'https://www.yorjinal.com/', case: 'isler/yorjinal' },
    { slug: 'publicfilm', name: 'Public Film', sector: 'Reklam filmi', who: 'domainhizmetleri', href: 'https://publicfilm.com.tr/', case: 'isler/public-film' },
    { slug: 'filminn', name: 'Filminn', sector: 'Film prodüksiyon', who: 'domainhizmetleri', href: 'https://www.filminn.tr/', case: 'isler/filminn' },
    { slug: '3two1', name: '3Two1 Production', sector: 'Drone, fotoğraf, video', who: 'serbest', href: 'https://3two1.pro/', case: 'isler/3two1-production' },
    { slug: 'atlasyelken', name: 'Atlas Yelken Kulübü', sector: 'Yelken kulübü', who: 'serbest', href: 'https://atlasyelken.com/', case: 'isler/atlas-yelken' },
  ] as ArchiveItem[],
};

// ---------- İletişim (/iletisim) ----------
export const contactPage = {
  crumb: 'İletişim',
  seo: {
    title: 'İletişim — Hasan Emre Şenol',
    description:
      'Sitenizin tasarımı, frontend’i, yönetim paneli ya da teknik danışmanlık için e-posta veya LinkedIn üzerinden yazın.',
  },
  briefTitle: 'Yazarken şunları eklerseniz daha hızlı ilerleriz',
  brief: [
    'Markanız ve projenin amacı',
    'Varsa mevcut siteniz, tasarım dosyalarınız ya da beğendiğiniz örnekler',
    'İhtiyacınız olan iş: tasarım, frontend, yönetim paneli ya da danışmanlık',
    'Yayına çıkmayı düşündüğünüz zaman',
  ],
};

// ---------- Çerez onayı (bant) ----------
// Metinler canlı sitedeki onay penceresinden. GA4 yalnızca onayla yüklenir; Umami çerezsizdir.
export const consent = {
  title: 'Çerez tercihi',
  text: 'Siteyi nasıl kullandığınızı anlamak için Google Analytics çerezlerini kullanmak istiyorum. Reddederseniz hiçbir çerez kaydedilmez.',
  more: 'Ayrıntılar',
  decline: 'Reddet',
  accept: 'Kabul et',
  privacyLink: 'Gizlilik ve çerezler',
};

// ---------- Gizlilik ve çerezler (/gizlilik) ----------
// Canlı sitedeki onay metnine ve v4'ün gerçek kurulumuna dayanır. Hukuki metin değildir; Emre gözden geçirmeli.
export const privacyPage = {
  seo: {
    title: 'Gizlilik ve çerezler — Hasan Emre Şenol',
    description: 'Bu sitede hangi verilerin, hangi araçlarla ve ne amaçla işlendiği; çerez tercihlerinizi değiştirme.',
  },
  eyebrow: 'Gizlilik',
  title: 'Gizlilik ve çerezler',
  lead: 'Bu site bir portfolyo. Form yok, üyelik yok. Ölçüm için yalnızca onay verirseniz Google Analytics çerezi kullanılır.',
  updated: 'Son güncelleme: 4 Aralık 2026',
  sections: [
    {
      id: 'sorumlu',
      t: 'Veri sorumlusu',
      p: [
        'Bu siteyi Hasan Emre Şenol yayınlıyor. Gizlilikle ilgili her soru için emre@hasanemresenol.com adresine yazabilirsiniz.',
      ],
    },
    {
      id: 'olcum',
      t: 'Ölçüm',
      p: [
        'Onay verirseniz ziyaret ettiğiniz bölümler, tıkladığınız bağlantılar (e-posta, LinkedIn, proje bağlantıları), cihaz türü ve yaklaşık konum Google Analytics ile ölçülür. Veriler Google LLC tarafından yurt dışındaki sunucularda işlenir ve yalnızca sitenin geliştirilmesi için kullanılır.',
        'Bunun dışında, çerez kullanmayan ve kişisel veri saklamayan Umami ile anonim ziyaret ve tıklama sayıları tutulur.',
      ],
    },
    {
      id: 'eposta',
      t: 'E-posta',
      p: [
        'Bana e-posta gönderirseniz adınız, adresiniz ve mesajınız yalnızca size yanıt vermek ve görüşmeyi sürdürmek için kullanılır; üçüncü kişilerle paylaşılmaz.',
      ],
    },
    {
      id: 'sunucu',
      t: 'Sunucu kayıtları',
      p: [
        'Site barındırma sunucusu, güvenlik ve hata takibi için standart erişim kayıtları (IP adresi, tarih, istenen sayfa) tutabilir.',
      ],
    },
    {
      id: 'haklar',
      t: 'Haklarınız',
      p: [
        'KVKK’nın 11. maddesi kapsamında verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini ya da silinmesini isteme gibi haklarınızı emre@hasanemresenol.com adresine yazarak kullanabilirsiniz.',
      ],
    },
  ],
  storageTitle: 'Tarayıcınızda saklananlar',
  storageHead: ['Ad', 'Tür', 'Ne için', 'Süre'],
  storage: [
    ['_ga, _ga_*', 'Çerez (Google Analytics)', 'Ziyaretleri ayırt etmek; yalnızca onay verirseniz', '2 yıla kadar'],
    ['hes-consent', 'Yerel depolama', 'Çerez tercihinizi hatırlamak', 'Siz silene kadar'],
    ['theme', 'Yerel depolama', 'Açık/koyu tema seçiminizi hatırlamak; yalnızca temayı değiştirirseniz', 'Siz silene kadar'],
  ],
  prefsTitle: 'Çerez tercihleri',
  prefsText: 'Tercihinizi istediğiniz zaman buradan ya da sayfanın altındaki "Çerez tercihleri" bağlantısından değiştirebilirsiniz.',
  status: {
    yes: 'Google Analytics çerezlerine izin verdiniz.',
    no: 'Google Analytics çerezlerini reddettiniz.',
    none: 'Henüz bir tercih yapmadınız.',
  },
  noScript: 'Tercih düğmeleri JavaScript gerektirir. JavaScript kapalıyken Google Analytics hiç yüklenmez.',
};

// ---------- Vaka sayfaları (/isler/[proje]) ----------
// slug, projects listesindeki slug ile aynıdır; ad, adres, rol ve görseller oradan gelir.
// Metinler yalnızca doğrulanmış bilgiden: Hakkımda (CV) ve canlı sitedeki öne çıkan işler metinleri.
// Bilinmeyen değerler (ör. Kala ve KIN KIN yılları) eklenmez; Emre verince facts'e girer.
// Woohoo vakalarındaki görüntüler canlı sitelerden (4 Aralık 2026); sitenin hâlâ Emre'nin sürümü olup olmadığı Emre'ye sorulacak.
export interface CaseStudy {
  slug: string;
  summary: string;
  facts: { k: string; v: string }[];
  sections: { t: string; p: string[] }[];
}
export const casePage = {
  back: 'Tüm işler',
  titleSuffix: 'web sitesi', // <title>: "<Proje> web sitesi — Hasan Emre Şenol"
  visit: 'Siteyi aç',
  next: 'Sıradaki iş',
  factsLabel: 'Proje bilgileri',
  shotsLabel: 'Sitenin masaüstü ve telefon görünümü',
};
export const caseStudies: CaseStudy[] = [
  {
    slug: 'atlasedu',
    summary:
      "Yurt dışı eğitim danışmanlığı yapan Atlas'ın sitesi. 2010'da frontend mimarisini kurduğum siteyi bugün baştan tasarlayıp kodluyorum.",
    facts: [
      { k: 'Rol', v: 'Tasarım, Frontend' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıllar', v: '2010 – 2014, 2026 –' },
      { k: 'Durum', v: 'Devam ediyor' },
    ],
    sections: [
      {
        t: 'İlk sürüm',
        p: [
          "2010–2014 yılları arasında Atlas'ta yazılım geliştirici olarak çalıştım ve atlasedu.com'un frontend mimarisini kurdum.",
          "Kendi yönetim panelimin ilk sürümünü burada yazdım. Tek panelden 10'dan fazla eğitim sitesi yönetildi.",
        ],
      },
      {
        t: 'Yeniden tasarım',
        p: [
          "Nisan 2026'dan beri siteyi yapay zeka destekli bir akışla baştan tasarlayıp kodluyorum. Arayüz tasarımından frontend'e kadar bütün süreç bende.",
        ],
      },
    ],
  },
  {
    slug: 'kinkin-film',
    summary: "İstanbul merkezli film prodüksiyon şirketi KIN KIN Film'in iki dilli sitesi. Frontend'ini kodladım, yönetim panelini kurdum.",
    facts: [
      { k: 'Rol', v: 'Frontend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Diller', v: 'Türkçe, İngilizce' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Sitenin frontend'ini kodladım ve içeriklerin yönetildiği paneli kurdum.",
          'Site Türkçe ve İngilizce olarak iki dilde yayında.',
        ],
      },
    ],
  },
  {
    slug: 'kala-film',
    summary:
      'Reklam, film ve dizi işleri yapan prodüksiyon şirketinin sitesi. Tam ekran görselle açılıyor; yönetmenler ve işler ön planda.',
    facts: [
      { k: 'Rol', v: 'Frontend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Domainhizmetleri ile' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: ["Sitenin frontend'ini kodladım ve içeriklerin yönetildiği paneli kurdum."],
      },
    ],
  },
  {
    slug: 'o3-medya',
    summary: "Dizi ve film alanında çalışan O3 Medya'nın sitesi. Domainhizmetleri ile birlikte tasarladım ve kodladım.",
    facts: [
      { k: 'Rol', v: 'Tasarım, Frontend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Domainhizmetleri ile' },
      { k: 'Sektör', v: 'Dizi ve film' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: ["Sitenin arayüzünü tasarladım, frontend'ini kodladım ve içeriklerin yönetildiği paneli kurdum."],
      },
    ],
  },
  {
    slug: 'tiktak',
    summary: "Dakikalık, günlük ve aylık araç kiralama hizmeti veren Tiktak'ın sitesi. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'Araç kiralama' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Sitede kiralama seçenekleri ve hizmetin nasıl kullanıldığını adım adım anlatan bölümler var. Ajansın tasarımını her ekranda piksel hassasiyetinde arayüze dönüştürdüm; site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'nuhun-ankara-makarnasi',
    summary: "Nuh'un Ankara Makarnası'nın sitesi: ürün serileri, tarifler ve makarnayla sağlık üzerine içerikler. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'Gıda' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Site Türkçe, İngilizce ve Çince yayında; ürünler, tarifler ve ihracat sayfalarını kapsıyor. Ajansın tasarımını her ekranda piksel hassasiyetinde arayüze dönüştürdüm; site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'nobel',
    summary: "Uluslararası ilaç şirketi Nobel İlaç'ın kurumsal sitesi. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'İlaç' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Kurumsal bilgiler, haberler, üretim tesisleri, Ar-Ge merkezleri ve insan kaynakları sayfalarından oluşan geniş bir yapı. Ajansın tasarımını her ekranda piksel hassasiyetinde arayüze dönüştürdüm; site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'popeyes',
    summary: "Popeyes Türkiye'nin sitesi: menüler, kampanyalar ve restoranlar. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'Restoran' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Popeyes, Sbarro ve Arby's aynı grubun markaları; üç site ürün kategorileri, kampanyalar ve restoran sayfalarıyla ortak bir yapıyı her markanın kendi kimliğiyle taşıyor. Site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'sbarro',
    summary: "İtalyan mutfağı zinciri Sbarro'nun Türkiye sitesi: pizzalar, makarnalar, kampanyalar ve restoranlar. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'Restoran' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Popeyes ve Arby's siteleriyle aynı yapıyı paylaşıyor; ürün kategorileri, kampanyalar ve restoran sayfaları Sbarro'nun kendi renkleri ve diliyle işlendi. Site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'arbys',
    summary: "Sandviç zinciri Arby's'in Türkiye sitesi: en çok satanlar, kampanyalar ve restoranlar. Woohoo Digital ekibindeyken frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Woohoo Digital ile' },
      { k: 'Sektör', v: 'Restoran' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Woohoo Digital'de çalıştığım 2014–2020 döneminde sitenin frontend'ini kodladım.",
          "Popeyes ve Sbarro siteleriyle aynı yapıyı paylaşıyor; ürün kategorileri, kampanyalar ve restoran sayfaları Arby's'in kendi kimliğiyle işlendi. Site bugün de bu sürümüyle yayında.",
        ],
      },
    ],
  },
  {
    slug: 'rightpage',
    summary: "Kreatif ajans Rightpage'in kendi sitesi. Rightpage ile birlikte çalışarak frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Rightpage ile' },
      { k: 'Sektör', v: 'Kreatif ajans' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: ["Ajansın tasarımını her ekranda piksel hassasiyetinde arayüze dönüştürdüm ve sitenin frontend'ini kodladım."],
      },
    ],
  },
  // Arşiv vakaları (archiveProjects)
  {
    slug: 'odurum',
    summary: "Dürüm restoranı O'Dürüm'ün sitesi. Sitenin frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıl', v: '2020' },
      { k: 'Sektör', v: 'Restoran' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Bu projede yalnızca frontend kodlamasını üstlendim.",
        ],
      },
    ],
  },
  {
    slug: 'public-film',
    summary: "Reklam filmi prodüksiyon şirketi Public Film'in sitesi. Temel bir temadan yola çıkıp siteyi sıfırdan uyarladım, yönetim paneline kadar kurdum.",
    facts: [
      { k: 'Rol', v: 'Tema uyarlama, Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Domainhizmetleri ile' },
      { k: 'Yıl', v: '2022' },
      { k: 'Sektör', v: 'Reklam filmi' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Basic bir temayı temel alıp siteyi markaya göre sıfırdan uyarladım; frontend'ini ve backend'ini kodladım.",
          "İçeriklerin güncellenmesi için yönetim panelini kurdum.",
        ],
      },
    ],
  },
  {
    slug: 'filminn',
    summary: "Film prodüksiyon şirketi Filminn'in sitesi. Tasarımından yönetim paneline kadar bütün süreç bendeydi.",
    facts: [
      { k: 'Rol', v: 'Tasarım, Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Domainhizmetleri ile' },
      { k: 'Yıl', v: '2024' },
      { k: 'Sektör', v: 'Film prodüksiyon' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Sitenin arayüzünü tasarladım, frontend'ini ve backend'ini kodladım.",
          "İçeriklerin güncellenmesi için yönetim panelini kurdum.",
        ],
      },
    ],
  },
  {
    slug: 'siltab',
    summary: "Ayakkabı markası Siltab'ın sitesi. Frontend'ini, backend'ini ve yönetim panelini kurdum.",
    facts: [
      { k: 'Rol', v: 'Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Rightpage ile' },
      { k: 'Yıl', v: '2017' },
      { k: 'Sektör', v: 'Ayakkabı' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Gelen tasarımı arayüze dönüştürdüm, frontend'ini ve backend'ini kodladım.",
          "İçeriklerin güncellenmesi için yönetim panelini kurdum.",
        ],
      },
    ],
  },
  {
    slug: 'yorjinal',
    summary: "Organizasyon ve gezi şirketi Yorjinal'in sitesi. Frontend'ini, backend'ini ve yönetim panelini kurdum.",
    facts: [
      { k: 'Rol', v: 'Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Rightpage ile' },
      { k: 'Yıl', v: '2017' },
      { k: 'Sektör', v: 'Organizasyon ve gezi' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Gelen tasarımı arayüze dönüştürdüm, frontend'ini ve backend'ini kodladım.",
          "İçeriklerin güncellenmesi için yönetim panelini kurdum.",
        ],
      },
    ],
  },
  {
    slug: 'dgr-tasarim',
    summary: "Mimarlık ve dekorasyon ofisi DGR Tasarım'ın sitesi. Hazır bir temayı markanın kimliğine göre yeniden düzenledim.",
    facts: [
      { k: 'Rol', v: 'Tema uyarlama, Frontend' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıl', v: '2026' },
      { k: 'Sektör', v: 'Mimarlık' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: ["Hazır bir temayı DGR Tasarım'ın kimliğine göre görsel olarak yeniden düzenledim ve sitenin frontend'ini kodladım."],
      },
    ],
  },
  {
    slug: 'airays',
    summary: "Uçak bileti satış sitesi Airays. Sitenin frontend'ini kodladım.",
    facts: [
      { k: 'Rol', v: 'Frontend' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıl', v: '2019' },
      { k: 'Sektör', v: 'Uçak bileti' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: ["Bu projede yalnızca frontend kodlamasını üstlendim."],
      },
    ],
  },
  {
    slug: '3two1-production',
    summary: "Drone, fotoğraf ve video prodüksiyonu yapan 3Two1 Production'ın sitesi. Temadan yönetim paneline kadar kurulumun tamamını üstlendim.",
    facts: [
      { k: 'Rol', v: 'Tema uyarlama, Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıl', v: '2025' },
      { k: 'Sektör', v: 'Drone, fotoğraf, video' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Hazır bir temayı markanın kimliğine göre yeniden düzenledim, frontend'ini ve backend'ini kodladım.",
          'İçeriklerin güncellenmesi için yönetim panelini kurdum.',
        ],
      },
    ],
  },
  {
    slug: 'atlas-yelken',
    summary: "Atlas Yelken Kulübü'nün sitesi. Tasarımından yönetim paneline kadar bütün süreç bendeydi.",
    facts: [
      { k: 'Rol', v: 'Tasarım, Frontend, Backend, Yönetim paneli' },
      { k: 'Çalışma', v: 'Serbest' },
      { k: 'Yıl', v: '2014' },
      { k: 'Sektör', v: 'Yelken kulübü' },
    ],
    sections: [
      {
        t: 'Ne yaptım',
        p: [
          "Sitenin arayüzünü tasarladım, frontend'ini ve backend'ini kodladım.",
          'Kulübün içeriklerini yönetmesi için yönetim panelini kurdum.',
        ],
      },
    ],
  },
];

// ---------- 404 ----------
export const notFound = {
  seo: { title: 'Sayfa bulunamadı — Hasan Emre Şenol', description: 'Aradığınız sayfa bulunamadı.' },
  code: '404',
  title: 'Bu sayfanın ipliği kopmuş.',
  text: 'Aradığınız sayfa taşınmış ya da hiç dikilmemiş olabilir. Buradan devam edebilirsiniz:',
  links: [
    { label: 'Ana sayfa', path: '' },
    { label: 'İşler', path: 'isler' },
    { label: 'Hakkımda', path: 'hakkimda' },
    { label: 'İletişim', path: 'iletisim' },
  ],
};
