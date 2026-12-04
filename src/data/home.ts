// Ana sayfa içeriği (TR). Kaynak: "Ana sayfa içerik taslağı" (Docs) ve yön A tuvali.
// Köşeli parantezli değerler henüz doğrulanmamış bilgilerdir; yayından önce doldurulacak.
import type { ImageMetadata } from 'astro';

import atlasedu from '../assets/work/atlasedu.webp';
import kalafilm from '../assets/work/kalafilm.webp';
import kinkin from '../assets/work/kinkin.webp';
import canakkale from '../assets/work/1915canakkale.webp';
import tiktak from '../assets/work/tiktak.webp';
import firatpen from '../assets/work/firatpen.webp';
import sbarro from '../assets/work/sbarro.webp';
import arbys from '../assets/work/arbys.webp';
import atolyeDikis from '../assets/atolye/atolye-dikis.jpg';
import portreIgne from '../assets/atolye/portre-igne.jpg';

export const contact = {
  email: 'emre@hasanemresenol.com',
  linkedin: 'https://www.linkedin.com/in/hasan-emre-senol/',
  cvTr: 'cv.pdf',
  cvEn: 'cv-en.pdf',
};

export const seo = {
  title: 'Hasan Emre Şenol — Design Engineer, Frontend ve Ekip Lideri',
  description:
    '16 yıldır markalar ve ajanslar için web arayüzleri tasarlıyor ve kodluyorum. Frontend, .NET, yönetim paneli ve teknik danışmanlık.',
};

export const hero = {
  skills: ['Tasarım', 'Frontend', '.NET backend', 'Ekip liderliği', 'El işçiliği'],
  // Satır kırılımı tasarımdaki gibi iki parça
  lines: ['16 yıldır markalar ve ajanslar için', 'web arayüzleri tasarlıyor ve kodluyorum.'],
  cue: 'İşlerimi görün',
};

export interface Project {
  slug: string;
  name: string;
  url: string; // adres çubuğunda görünen alan adı
  href: string; // satıra tıklanınca gidilen yer
  external?: boolean;
  year: string;
  role: string;
  tag: string; // "Serbest", "Woohoo Digital ile"
  line?: string;
  image?: ImageMetadata;
  mobileImage?: ImageMetadata; // telefon mockup'ı için (henüz yok)
}

export const projects: Project[] = [
  {
    slug: 'atlasedu',
    name: 'atlasedu.com',
    url: 'atlasedu.com',
    href: 'isler/atlasedu',
    year: '2010 / 2026',
    role: 'UI/UX tasarım, frontend',
    tag: 'Serbest · Devam ediyor',
    line: "2010'da frontend'ini kurduğum platformu 16 yıl sonra baştan tasarlıyorum.",
    image: atlasedu,
  },
  {
    slug: 'kala-film',
    name: 'Kala Film',
    url: 'kalafilm.com',
    href: 'isler/kala-film',
    year: '[yıl]',
    role: 'Tasarım, frontend, yönetim paneli',
    tag: 'Serbest',
    line: 'Bir yapım şirketinin işlerini öne çıkaran, kendi panelinden güncellenen site.',
    image: kalafilm,
  },
  {
    slug: 'kinkin-film',
    name: 'Kinkin Film',
    url: 'kinkin.ist',
    href: 'isler/kinkin-film',
    year: '[yıl]',
    role: 'Tasarım, frontend, yönetim paneli',
    tag: 'Serbest',
    line: 'Bir yapım şirketi için tasarım, kod ve yönetim paneli.',
    image: kinkin,
  },
  // Woohoo Digital dönemi. Canlı sitelerin hâlâ Emre'nin sürümü olup olmadığı kontrol edilecek.
  { slug: 'tiklagelsin', name: 'TıklaGelsin.com', url: 'tiklagelsin.com', href: 'https://www.tiklagelsin.com', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile' },
  { slug: 'popeyes', name: 'Popeyes Türkiye', url: 'popeyes.com.tr', href: 'https://www.popeyes.com.tr', external: true, year: '', role: 'Frontend; React Native uygulama prototipi', tag: 'Woohoo Digital ile' },
  { slug: '1915-canakkale', name: '1915 Çanakkale Köprüsü', url: '1915canakkale.com', href: 'https://1915canakkale.com', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile', image: canakkale },
  { slug: 'tiktak', name: 'Tiktak', url: 'tiktakkirala.com', href: 'https://tiktakkirala.com', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile', image: tiktak },
  { slug: 'firatpen', name: 'Fıratpen', url: 'firatpen.com.tr', href: 'https://firatpen.com.tr', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile', image: firatpen },
  { slug: 'sbarro', name: 'Sbarro Türkiye', url: 'sbarro.com.tr', href: 'https://sbarro.com.tr', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile', image: sbarro },
  { slug: 'arbys', name: "Arby's Türkiye", url: 'arbys.com.tr', href: 'https://arbys.com.tr', external: true, year: '', role: 'Frontend', tag: 'Woohoo Digital ile', image: arbys },
];

export const otherBrands = [
  { group: 'Yemek ve restoran', names: "Usta Dönerci, Usta Pideci, O'Dürüm" },
  { group: 'Otomotiv ve mobilite', names: 'Hedef Filo, Tanoto 2. El, Tanoto İhale' },
  { group: 'Sanayi ve gıda', names: "Fırat, Nuh'un Ankara Makarnası" },
  { group: 'Kurumsal', names: 'Maslak Sigorta, Nobel İlaç, DGR Tasarım, Siltab, Right Page, Airays, Yorjinal' },
  { group: 'Film ve medya', names: 'Public Film, O3 Medya, Filminn, 3Two1 Production' },
  { group: 'Eğitim', names: 'Atlas Yelken Kulübü' },
];

export const corporate = {
  title: 'Kurumsal platformlar',
  intro:
    'Gümrük, lojistik ve sağlık platformlarında ekiplere liderlik ettim. Doğru teknik kararı savundum, süreçleri düzenledim, ekibi hızlandıracak yapıları kurdum.',
  items: [
    {
      slug: 'klinik365',
      org: 'Klinik365',
      platform: 'Hasta–doktor iletişim platformu',
      role: 'Team Lead & Frontend Developer',
      years: '2025',
      line: "Angular 8 ile yazılmış platformu Angular 19'da sıfırdan yeniden yazdık; hazır temayı projeye özel bileşenlere dönüştürdüm.",
    },
    {
      slug: 'bdh',
      org: 'BDH',
      platform: 'LTS (lojistik takip) ve CTS (cihaz takip)',
      role: 'Senior Software Developer Team Lead',
      years: '2023–2025',
      line: "Bine yakın birikmiş destek ve hata talebini iki yılda 100'ün altına indirdik.",
    },
    {
      slug: 'dscience',
      org: 'DScience',
      platform: 'Gümrük platformu',
      role: 'Software Team Leader',
      years: '2020–2022',
      line: "Otomatik üretilen arayüzü yeniden yazmak yerine API'yi çekirdekte şekillendirdik; hazırladığım şablonlarla ekip 100'den fazla sayfa üretti.",
    },
  ],
};

export const process = {
  motto: 'Görünen her pikselle, görünmeyen her satırla ilgilenirim.',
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
    { t: 'Sınırlı iş yükü', d: 'Aynı anda az sayıda projeye odaklanırım. Böylece her işe hak ettiği zamanı ve özeni ayırabilirim.' },
  ],
};

export const services = {
  title: 'Neler yapıyorum',
  items: [
    { t: 'Frontend geliştirme', d: 'Hazır tasarımı her ekranda piksel hassasiyetinde, hızlı ve erişilebilir koda dökerim.', k: 'Tasarımı hazır markalar ve ekipler' },
    { t: 'Tasarımla başlayan projeler', d: "Arayüz tasarımından başlayıp frontend'e kadar götürürüm; yapay zeka destekli bir akışla tasarım sürecini kısaltırım.", k: 'Sitesini yenilemek isteyen markalar' },
    { t: 'Teknik danışmanlık', d: 'Mimari kararlar, ekip süreçleri ve kod kalitesi konusunda destek veririm.', k: 'Büyüyen yazılım ekipleri ve kurumsal projeler' },
    { t: 'Uçtan uca proje', d: 'Tasarım, kod ve yönetim paneli bir arada; projenin kapsamına ve teknolojisine göre seçerek alırım.', k: 'Tek elden çözüm arayan markalar' },
    { t: 'Ajanslara frontend desteği', d: 'Takvimim uygunsa ajans projelerinde yalnızca frontend tarafını üstlenirim.', k: 'Tasarım ajansları' },
  ],
};

export const atelier = {
  title: 'Atölye çalışmalarım',
  motto: 'Web arayüzlerini el dikişi gibi işliyorum: sabırla, sağlam ve uzun ömürlü.',
  intro:
    'Kod yazmadığım zamanlarda deri işliyorum. Kesiyor, deliyor, her dikişi elle atıyorum. El dikişi makineden yavaştır ama çok daha sağlamdır; aynı sabrı kodda da arıyorum.',
  image: atolyeDikis,
  imageAlt: 'Emre deri bir dosyayı elle dikerken',
  levgaard: 'Hobi olarak sürdürdüğüm el dikişi deri çalışmalarımın adı.',
  tosbaga: "Eşim Pelin'le kurduğumuz bebek ürünleri markası; sitesini ve görsellerini ben hazırladım.",
};

export const about = {
  text:
    "Ben Emre. 2007'de .NET eğitimiyle başladım; o günden beri tasarımla kodun buluştuğu yerde çalışıyorum. Oyun satış scriptiyle ilk büyük projemi kodladım. Atlas'ta ilk içerik yönetim panelimi yazdım, Woohoo Digital'de tanınmış markaların sitelerini kodladım, gümrük, lojistik ve sağlık platformlarında ekiplere liderlik ettim. Nisan 2026'dan beri kendi şirketimle çalışıyorum.",
  quote: 'Bir sanat direktörü gibi bakarım, bir yazılımcı gibi işlerim.',
  image: portreIgne,
  imageAlt: 'Emre iğneye ip geçirirken',
};

export const contactSection = {
  title: 'Bir projeniz mi var?',
  text: 'Kısaca anlatın; size kısa çözüm önerileriyle döneyim.',
};
