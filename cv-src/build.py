"""ATS-friendly single-column CV (TR + EN), each in an application version (with phone)
and a site version (no phone). Rendered with headless Chrome so text stays selectable."""
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/home/claude/cv/out"); OUT.mkdir(exist_ok=True)
PHONE = "+90 (535) 833 7899"

TR = dict(
lang="tr",
title="Design Engineer &amp; Development Team Lead",
focus="Frontend · UI/UX · .NET · Yapay zeka destekli geliştirme · Takım liderliği",
loc="İstanbul, Türkiye · Uzaktan, hibrit veya ofisten çalışmaya uygun",
h_sum="Profesyonel Özet",
summary=[
 "Tasarım ile kodun kesiştiği noktada çalışan, 16 yılı aşkın deneyime sahip bir Design Engineer ve yazılım ekip lideriyim. TıklaGelsin, Popeyes Türkiye ve 1915 Çanakkale Köprüsü gibi markaların sitelerinden gümrük, lojistik ve sağlık platformlarına kadar 50'den fazla projede çalıştım. HTML, SCSS ve JavaScript temelimi .NET deneyimim ve yapay zeka destekli bir iş akışıyla (Figma Make, Codex, Claude Code) birleştiriyorum; son projemde 6 ay planlanan tasarım sürecini 2 ayda tamamladım. 4 yılı aşkın takım liderliğinde 20'den fazla geliştiriciye mentorluk yaptım.",
],
h_skills="Yetkinlikler",
skills=[
 ("Yapay zeka destekli geliştirme", "OpenAI Codex, Claude Code, Google Antigravity, Figma Make; AI destekli kod üretimi, refactoring ve kod inceleme"),
 ("Frontend", "TypeScript, JavaScript (ES6+), Angular, React, React Native, HTML5, CSS3 / SCSS, Tailwind, Bootstrap, jQuery, DevExpress; frontend mimarisi, web performansı, responsive ve cross-browser arayüz"),
 ("Backend ve altyapı", "C#, ASP.NET (WebForms, MVC, Razor), .NET Core 5/6/8, REST API, MSSQL, PostgreSQL, Docker, Kubernetes, RabbitMQ, sunucu yönetimi"),
 ("UI/UX ve tasarım", "Figma, tasarımdan koda (design-to-code), wireframe, prototipleme, Photoshop, Canva"),
 ("Liderlik ve teslimat", "Takım liderliği, mentorluk, code review, Agile / Scrum, Jira iş akışı tasarımı, Git ve pull request süreçleri, CI/CD"),
],
h_exp="İş Deneyimi",
exp=[
 ("Design Engineer &amp; Frontend Developer (Serbest)", "Serbest çalışma · Nisan 2026'dan itibaren kendi şahıs şirketim", "Uzaktan", "2007 – Günümüz", [
   "<b>atlasedu.com yeniden tasarımı (Eylül 2026 – devam):</b> 2010'da frontend mimarisini kurduğum platformu AI destekli bir akışla (Figma → Figma Make → Codex) yeniliyorum; 6 ay planlanan UI/UX sürecini 2 ayda, frontend'i 1 ayda tamamladım.",
   "<b>Uykucu Tosbağa (2026):</b> Eşimle kurduğumuz bebek ürünleri markasının İkas e-ticaret sitesini ve ürün görsellerini hazırladım.",
   "<b>Film, medya ve kurumsal projeler:</b> Kala, Kinkin Film, Public Film, O3 Medya, Filminn, 3Two1, DGR Tasarım, Siltab, Right Page, Airays, O'Dürüm, Yorjinal, Atlas Yelken; tasarım, frontend ve kendi geliştirdiğim yönetim paneli (.NET Framework 4.8, ASP.NET Razor, C#, MSSQL). Paneli hiçbir müşteriye 15 dakikadan uzun anlatmam gerekmedi.",
 ]),
 ("Software Development Team Lead &amp; Frontend Developer", "Klinik365", "Uzaktan", "Ocak 2025 – Ağustos 2025", [
   "Hasta–doktor iletişim platformunun Angular 8'den Angular 19'a (ASP.NET Core 8) sıfırdan yeniden yazılmasını yürüttüm; frontend geliştirmeyi AI destekli kodlamayla bizzat üstlenip 1 FE, 1 BE ve 1 analisti koordine ettim.",
   "Hazır admin temasını temizleyip Tailwind ile projeye özel bileşen yapısına çevirdim; code-splitting ve tree-shaking ile performansı yaklaşık %20 iyileştirdim.",
   "Oturum ve injection açıklarına karşı güvenlik önlemleri kurdum; API veri formatlarını backend ile standartlaştırdım; Git branching ve Jira akışlarını yeniden tasarladım.",
 ]),
 ("Senior Software Developer Team Lead", "BDH – Bilişim Destek Hizmetleri", "Hibrit", "Mart 2023 – Ocak 2025", [
   "LTS (Lojistik Takip, ASP.NET MVC 4) ve CTS (Cihaz Takip, WebForms) platformlarında 8 kişiye kadar büyüyen ekibe liderlik ettim; ilk yılımda yüksek performans takdiri aldım.",
   "Bine yakın birikmiş destek ve hata talebini 2 yılda 100'ün altına indirdik. Jira, sprint, pull request ve code review süreçlerini yeniledim: L2/L3 çözüm oranında %70 iyileşme, ekip hızında %20 artış.",
   "Sunucu ve veri denetimini üstlendim; 3'ten fazla kritik paydaşla iletişimi yürütüp revizyon döngülerini %15 azalttım (Docker, Kubernetes, RabbitMQ).",
 ]),
 ("Software Team Leader / Senior Frontend Developer", "DScience Cloud System and Software Inc.", "Ofis", "Kasım 2020 – Aralık 2022", [
   "Senior Frontend Developer olarak başladım, ilk yıl içinde Software Team Leader'lığa terfi ettim; 5 kişilik ekibe liderlik edip code review ve mentorlukla canlı hataları %25 azalttım.",
   "Otomatik React kod üretimini yeniden yazmak yerine API'yi çekirdekte şekillendirip jQuery, Bootstrap ve .NET Core 6 ile özel bir UI framework'üne geçişi yönettim; sabit şablonlarla junior ekip 100'den fazla sayfa üretti.",
   "DevExpress ile masaüstü deneyimini web'e taşıyarak gümrük müşavirlerinin blockchain destekli \"Sparks\" platformuna geçişinde %100 adaptasyon sağladım; karmaşık dış gümrük ekranlarını bizzat geliştirdim. Milli Saraylar (Angular) sitesinde refactoring yaptım.",
 ]),
 ("Frontend Developer", "Woohoo Digital", "Ofis / Freelance", "Kasım 2014 – Kasım 2020", [
   "25'ten fazla marka sitesinin frontend'ini kodladım; ajans tasarımlarını mobil, tablet ve masaüstünde piksel hassasiyetinde arayüzlere dönüştürdüm.",
   "Başlıca markalar: <b>Yemek ve restoran:</b> TıklaGelsin.com, Popeyes Türkiye (popeyes.com.tr), Sbarro Türkiye, Arby's Türkiye, Usta Dönerci, Usta Pideci · <b>Otomotiv ve mobilite:</b> Tiktak, Hedef Filo, Tanoto 2. El, Tanoto İhale · <b>Sanayi ve gıda:</b> Fıratpen, Fırat, Nuh'un Ankara Makarnası · <b>Kurumsal ve altyapı:</b> 1915 Çanakkale Köprüsü, Maslak Sigorta, Nobel İlaç",
   "Bootstrap'in Sass kaynağından kullanılmayan bileşenleri ayıklayarak CSS'i optimize ettim; animasyon ve bileşen seçimlerini üstlendim (HTML5, SASS, Bootstrap, jQuery). Popeyes için React Native ile onay alan bir mobil uygulama prototipi geliştirdim.",
 ]),
 ("Software Developer", "Atlas Yurtdışı Eğitim Danışmanlığı", "Ofis", "Mayıs 2010 – Eylül 2014", [
   "Uzun yıllar yayında kalan atlasedu.com'un frontend mimarisini tasarlayıp geliştirdim.",
   "Kendi yönetim panelimin önceki sürümü üzerinden, tek panelden 10'dan fazla eğitim sitesini yöneten çoklu domain CMS platformu geliştirdim; içerik yönetim süresini %40 azalttım.",
 ]),
],
h_proj="Kişisel Projeler",
proj=["<b>Oyun satış scripti (2007 – 2010):</b> BilgeAdam eğitimim sırasında geliştirmeye başladığım satış yazılımı; 2010'da çıkan v2 sürümünü 50'den fazla satıcı kullandı.",
      "<b>El dikişi deri işçiliği:</b> Levgaard adıyla hazırlık aşamasında olan el dikişi deri ürünleri atölye çalışmaları."],
h_edu="Eğitim ve Yabancı Dil",
edu=["BilgeAdam: Yazılım Uzmanlığı Programı (.NET / C#, Web Teknolojileri) · 2007",
     "Pertevniyal Lisesi · 2003",
     "İngilizce: Orta-ileri (Upper Intermediate) · İsveççe: Başlangıç (Elementary)"],
)

EN = dict(
lang="en",
title="Design Engineer &amp; Development Team Lead",
focus="Frontend · UI/UX · .NET · AI-assisted development · Team leadership",
loc="Istanbul, Türkiye · Open to remote, hybrid or on-site work",
h_sum="Professional Summary",
summary=[
 "Design Engineer and software team lead with more than 16 years of experience, working where design meets code. I have worked on more than 50 projects, from sites for brands such as TıklaGelsin, Popeyes Türkiye and the 1915 Çanakkale Bridge to customs, logistics and healthcare platforms. I combine a strong HTML, SCSS and JavaScript foundation with .NET experience and an AI-assisted workflow (Figma Make, Codex, Claude Code); on my latest project I finished a design phase planned for 6 months in 2. Over 4+ years of team leadership I have mentored more than 20 developers.",
],
h_skills="Skills",
skills=[
 ("AI-assisted development", "OpenAI Codex, Claude Code, Google Antigravity, Figma Make; AI-assisted code generation, refactoring and code review"),
 ("Front end", "TypeScript, JavaScript (ES6+), Angular, React, React Native, HTML5, CSS3 / SCSS, Tailwind, Bootstrap, jQuery, DevExpress; front-end architecture, web performance, responsive and cross-browser UI"),
 ("Back end and infrastructure", "C#, ASP.NET (WebForms, MVC, Razor), .NET Core 5/6/8, REST APIs, MSSQL, PostgreSQL, Docker, Kubernetes, RabbitMQ, server administration"),
 ("UI/UX and design", "Figma, design-to-code, wireframing, prototyping, Photoshop, Canva"),
 ("Leadership and delivery", "Team leadership, mentoring, code review, Agile / Scrum, Jira workflow design, Git and pull request processes, CI/CD"),
],
h_exp="Experience",
exp=[
 ("Design Engineer &amp; Frontend Developer (Freelance)", "Freelance · own sole proprietorship since April 2026", "Remote", "2007 – Present", [
   "<b>atlasedu.com redesign (Sep 2026 – ongoing):</b> Renewing the platform whose front end I built in 2010 with an AI-assisted flow (Figma → Figma Make → Codex); finished a UI/UX phase planned for 6 months in 2 and the front end in 1.",
   "<b>Uykucu Tosbağa (2026):</b> Built the İkas online store and product visuals for the baby products brand my wife and I founded.",
   "<b>Film, media and corporate projects:</b> Kala, Kinkin Film, Public Film, O3 Medya, Filminn, 3Two1, DGR Tasarım, Siltab, Right Page, Airays, O'Dürüm, Yorjinal, Atlas Sailing Club; design, front end and my own admin panel (.NET Framework 4.8, ASP.NET Razor, C#, MSSQL). No client has needed more than 15 minutes to learn it.",
 ]),
 ("Software Development Team Lead &amp; Frontend Developer", "Klinik365", "Remote", "Jan 2025 – Aug 2025", [
   "Led the ground-up rewrite of a patient–doctor platform from Angular 8 to Angular 19 (ASP.NET Core 8); took on front-end development myself with AI-assisted coding while coordinating 1 FE, 1 BE and 1 analyst.",
   "Stripped a purchased admin theme into a project-specific Tailwind component set; improved performance by about 20% with code-splitting and tree-shaking.",
   "Added safeguards against session and injection vulnerabilities; standardised API payloads with the back end; redesigned Git branching and Jira workflows.",
 ]),
 ("Senior Software Developer Team Lead", "BDH – Bilişim Destek Hizmetleri", "Hybrid", "Mar 2023 – Jan 2025", [
   "Led a team of up to 8 on the LTS (logistics tracking, ASP.NET MVC 4) and CTS (device tracking, WebForms) platforms; received a high-performance award in my first year.",
   "Cut a backlog of nearly 1,000 support and bug tickets to under 100 in 2 years. Renewed Jira, sprint, pull request and code review processes: 70% better L2/L3 resolution, 20% higher velocity.",
   "Owned server and data audits; ran communication with 3+ key stakeholders and cut revision cycles by 15% (Docker, Kubernetes, RabbitMQ).",
 ]),
 ("Software Team Leader / Senior Frontend Developer", "DScience Cloud System and Software Inc.", "On-site", "Nov 2020 – Dec 2022", [
   "Joined as Senior Frontend Developer and was promoted to Software Team Leader within the first year; led a 5-person team and cut production bugs by 25% through code review and mentoring.",
   "Instead of rewriting the auto-generated React layer, shaped the API at the core and led the move to a custom UI framework on jQuery, Bootstrap and .NET Core 6; my fixed templates let the junior team ship 100+ pages.",
   "Brought the desktop experience to the web with DevExpress, reaching 100% adoption as customs brokers moved to the blockchain-backed \"Sparks\" platform; built the complex export-customs screens myself. Refactored the Angular-based Milli Saraylar (National Palaces) site.",
 ]),
 ("Frontend Developer", "Woohoo Digital", "On-site / Freelance", "Nov 2014 – Nov 2020", [
   "Built the front end of 25+ brand websites, turning the agency's mobile, tablet and desktop designs into pixel-accurate interfaces.",
   "Key brands: <b>Food and restaurants:</b> TıklaGelsin.com, Popeyes Türkiye (popeyes.com.tr), Sbarro Türkiye, Arby's Türkiye, Usta Dönerci, Usta Pideci · <b>Automotive and mobility:</b> Tiktak, Hedef Filo, Tanoto Used Cars, Tanoto Auctions · <b>Industry and food:</b> Fıratpen, Fırat, Nuh'un Ankara Makarnası · <b>Corporate and infrastructure:</b> 1915 Çanakkale Bridge, Maslak Sigorta, Nobel Pharma",
   "Optimised CSS by stripping unused components from Bootstrap's Sass source; chose animations and third-party components (HTML5, SASS, Bootstrap, jQuery). Built a React Native app prototype for Popeyes that the client approved.",
 ]),
 ("Software Developer", "Atlas Study Abroad Consultancy", "On-site", "May 2010 – Sep 2014", [
   "Designed and built the front-end architecture of atlasedu.com, which stayed live for many years.",
   "Built a multi-domain CMS on an earlier version of my own admin panel, managing more than 10 education sites from one panel; reduced content management time by 40%.",
 ]),
],
h_proj="Personal Projects",
proj=["<b>Game sales script (2007 – 2010):</b> Sales software I started during my BilgeAdam training; version 2, released in 2010, was used by more than 50 sellers.",
      "<b>Hand-stitched leather craft:</b> Workshop pieces for Levgaard, a hand-stitched leather goods brand in preparation."],
h_edu="Education and Languages",
edu=["BilgeAdam: Software Specialist Programme (.NET / C#, web technologies) · 2007",
     "Pertevniyal High School · 2003",
     "English: Upper Intermediate · Swedish: Elementary"],
)

CSS = """
@page{size:A4;margin:13mm 15mm 12mm}
*{box-sizing:border-box}
body{margin:0;font:10pt/1.4 "DM Sans","Fira Sans",sans-serif;color:#1d1d1f}
a{color:inherit;text-decoration:none}
h1{margin:0;font-size:22pt;line-height:1.05;font-weight:700;letter-spacing:.01em}
.title{margin-top:2.2mm;font-size:11.5pt;font-weight:600;color:#7a4a2b}
.focus{margin-top:1mm;font-size:9.2pt;color:#3d3d40}
.contact{margin-top:2.2mm;font-size:8.9pt;color:#3d3d40;line-height:1.55}
header{padding-bottom:4mm;border-bottom:1.2pt solid #7a4a2b}
h2{margin:5mm 0 2mm;font-size:10.4pt;font-weight:700;color:#1d1d1f;break-after:avoid}
p{margin:0 0 1.6mm}
.sk{margin:0 0 1.2mm}
.sk b{font-weight:600}
.job{margin-bottom:3.4mm;break-inside:avoid-page}
.jh{display:flex;justify-content:space-between;gap:6mm;align-items:baseline}
.jh b{font-size:10pt}
.jh span{white-space:nowrap;color:#3d3d40;font-size:8.9pt}
.co{color:#3d3d40;font-size:9pt;margin-top:.4mm}
ul{margin:1.2mm 0 0;padding-left:4.2mm}
li{margin:0 0 .9mm}
li::marker{color:#7a4a2b}
"""

def page(d, with_phone):
    contact2 = f'<a href="mailto:emre@hasanemresenol.com">emre@hasanemresenol.com</a>'
    if with_phone: contact2 += f' · {PHONE}'
    contact2 += ' · <a href="https://www.linkedin.com/in/hasan-emre-senol/">linkedin.com/in/hasan-emre-senol</a> · <a href="https://hasanemresenol.com">hasanemresenol.com</a>'
    summ = "".join(f"<p>{x}</p>" for x in d["summary"])
    skills = "".join(f'<p class="sk"><b>{a}:</b> {b}</p>' for a, b in d["skills"])
    exp = "".join(
        f'<div class="job"><div class="jh"><b>{t}</b><span>{dates}</span></div><div class="co">{co} · {mode}</div><ul>'
        + "".join(f"<li>{x}</li>" for x in items) + "</ul></div>"
        for (t, co, mode, dates, items) in d["exp"])
    proj = "<ul>" + "".join(f"<li>{x}</li>" for x in d["proj"]) + "</ul>"
    edu = "".join(f"<p>{x}</p>" for x in d["edu"])
    return f"""<!DOCTYPE html><html lang="{d['lang']}"><head><meta charset="utf-8"><title>Hasan Emre Şenol — CV</title><style>{CSS}</style></head><body>
<header><h1>Hasan Emre Şenol</h1><div class="title">{d['title']}</div><div class="focus">{d['focus']}</div>
<div class="contact">{d['loc']}<br>{contact2}</div></header>
<h2>{d['h_sum']}</h2>{summ}
<h2>{d['h_skills']}</h2>{skills}
<h2>{d['h_exp']}</h2>{exp}
<h2>{d['h_proj']}</h2>{proj}
<h2>{d['h_edu']}</h2>{edu}
</body></html>"""

jobs = [(TR, True, "Hasan_Emre_Senol_CV_TR.pdf"), (EN, True, "Hasan_Emre_Senol_CV_EN.pdf"),
        (TR, False, "cv.pdf"), (EN, False, "cv-en.pdf")]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page()
    for d, ph, name in jobs:
        html = OUT / (name.replace('.pdf', '.html'))
        html.write_text(page(d, ph), encoding="utf-8")
        pg.goto(html.as_uri(), wait_until="load")
        pg.pdf(path=str(OUT / name), format="A4", print_background=True, prefer_css_page_size=True)
        print("built", name)
    b.close()
