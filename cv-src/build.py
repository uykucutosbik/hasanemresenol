"""Builds cv.pdf (TR) and cv-en.pdf (EN) from one HTML template via headless Chrome."""
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/home/claude/cv")

T = {
"tr": dict(
  lang="tr", file="cv.pdf",
  role="Frontend Geliştirici ve Ekip Lideri",
  loc="İstanbul",
  h_profile="Profil",
  profile="16 yılı aşkın deneyime sahip frontend geliştirici ve ekip lideri. Woohoo Digital'de altı yıl boyunca TıklaGelsin, Sbarro, Arby's, 1915 Çanakkale Köprüsü, Fıratpen ve TikTak gibi ulusal markaların sitelerinin frontend'ini geliştirdi; bugüne kadar 50'den fazla marka sitesinde çalıştı. Frontend ekiplerini yönetti. Bugün Figma, Figma Make, Codex ve Claude Code ile AI destekli tasarım ve geliştirme süreçleri yürütüyor; kod kalitesini ve teslimi kendisi üstleniyor.",
  h_exp="Deneyim",
  exp=[
    ("2026 – günümüz", "Kendi şirketi", "Serbest frontend geliştirici", [
      "atlasedu.com yeniden tasarımı: ekranlar Figma ve Figma Make ile AI destekli tasarlandı, frontend Codex ile geliştiriliyor.",
      "Kurumsal, film ve medya müşterileri için arayüz tasarımı ve frontend geliştirme.",
    ]),
    ("2020 – 2026", "BDH ve Klinik365", "Frontend ekip lideri", [
      "BDH'de frontend ekibini yönetti: iş dağılımı, planlama ve teslim takibi.",
      "Klinik365'te Angular ile AI destekli arayüz geliştirdi.",
    ]),
    ("2014 – 2020", "Woohoo Digital", "Frontend geliştirici", [
      "Ulusal markaların web sitelerinin frontend kodlaması: TıklaGelsin, Sbarro, Arby's, Popeyes, Usta Dönerci, Usta Pideci, 1915 Çanakkale Köprüsü, Fıratpen, Fırat, TikTak, Tanoto2, Nuh'un Ankara Makarnası, Nobel İlaç, Maslak Sigorta.",
      "Aynı grubun dört restoran markası için menü, kampanya ve siparişe yönlendiren arayüzler.",
    ]),
    ("2010 – 2014", "Atlas Yurtdışı Eğitim", "Web ve dijital işler", [
      "Şirketin web sitesi ve dijital işlerinin yürütülmesi.",
    ]),
  ],
  h_free="Seçili serbest projeler",
  free="Kala, Kinkin Film, Public Film, O3 Medya, Filminn, 3Two1 Production, DGR Tasarım, Siltab, Right Page, Airays, O'Dürüm, Yorjinal, Atlas Yelken Kulübü",
  h_more="Diğer",
  more=[
    "Uykucu Tosbağa: eşiyle kurduğu bebek ürünleri markası; İkas e-ticaret sitesi ile Trendyol ve Hepsiburada mağazaları.",
    "Oyun satış scripti (2010): BilgeAdam döneminde geliştirdi; ikinci sürümünü 50'den fazla satıcı kullandı.",
  ],
  h_skills="Yetkinlikler",
  skills=[
    ("Frontend", "HTML5, CSS3, SCSS, Bootstrap, JavaScript, jQuery, TypeScript, Angular, React"),
    ("AI ile geliştirme", "Figma Make, Codex, Claude Code, Antigravity"),
    ("Tasarım ve medya", "Figma, Photoshop, Canva, Premiere, CapCut"),
    ("Altyapı geçmişi", "C#, ASP.NET"),
    ("Liderlik", "Ekip yönetimi, iş planlama, müşteri iletişimi"),
  ],
  h_edu="Eğitim",
  edu=[("2007", "BilgeAdam", ".NET / C# yazılım eğitimi"), ("2003", "Pertevniyal Lisesi", "Lise")],
  site_label="Portfolyo",
),
"en": dict(
  lang="en", file="cv-en.pdf",
  role="Frontend Developer and Team Lead",
  loc="Istanbul, Türkiye",
  h_profile="Profile",
  profile="Frontend developer and team lead with more than 16 years of experience. Spent six years at Woohoo Digital building the front end of sites for national brands such as TıklaGelsin, Sbarro, Arby's, the 1915 Çanakkale Bridge, Fıratpen and TikTak, and has worked on more than 50 brand websites. Has led front-end teams. Today runs AI-assisted design and development with Figma, Figma Make, Codex and Claude Code, while owning code quality and delivery.",
  h_exp="Experience",
  exp=[
    ("2026 – present", "Own company", "Freelance frontend developer", [
      "atlasedu.com redesign: screens designed with AI help in Figma and Figma Make, front end built with Codex.",
      "Interface design and front-end development for corporate, film and media clients.",
    ]),
    ("2020 – 2026", "BDH and Klinik365", "Frontend team lead", [
      "Led the front-end team at BDH: task allocation, planning and delivery tracking.",
      "Built interfaces in Angular with AI assistance at Klinik365.",
    ]),
    ("2014 – 2020", "Woohoo Digital", "Frontend developer", [
      "Front-end development of national brand websites: TıklaGelsin, Sbarro, Arby's, Popeyes, Usta Dönerci, Usta Pideci, 1915 Çanakkale Bridge, Fıratpen, Fırat, TikTak, Tanoto2, Nuh'un Ankara Makarnası, Nobel Pharma, Maslak Sigorta.",
      "Menu, campaign and ordering interfaces for four restaurant brands of one group.",
    ]),
    ("2010 – 2014", "Atlas Study Abroad", "Web and digital", [
      "Ran the company's website and digital work.",
    ]),
  ],
  h_free="Selected freelance projects",
  free="Kala, Kinkin Film, Public Film, O3 Medya, Filminn, 3Two1 Production, DGR Tasarım, Siltab, Right Page, Airays, O'Dürüm, Yorjinal, Atlas Sailing Club",
  h_more="Other",
  more=[
    "Uykucu Tosbağa: baby products brand co-founded with his wife; İkas online store plus Trendyol and Hepsiburada shops.",
    "Game sales script (2010): built during his BilgeAdam training; the second version was used by more than 50 sellers.",
  ],
  h_skills="Skills",
  skills=[
    ("Frontend", "HTML5, CSS3, SCSS, Bootstrap, JavaScript, jQuery, TypeScript, Angular, React"),
    ("Building with AI", "Figma Make, Codex, Claude Code, Antigravity"),
    ("Design and media", "Figma, Photoshop, Canva, Premiere, CapCut"),
    ("Back-end background", "C#, ASP.NET"),
    ("Leadership", "Team management, planning, client communication"),
  ],
  h_edu="Education",
  edu=[("2007", "BilgeAdam", ".NET / C# software training"), ("2003", "Pertevniyal High School", "High school")],
  site_label="Portfolio",
),
}

CSS = """
@page{size:A4;margin:14mm 15mm 11mm}
*{box-sizing:border-box}
html,body{height:auto}
body{margin:0;font:9.5pt/1.42 "DM Sans","Fira Sans",sans-serif;color:#1e1e1e}
a{color:inherit;text-decoration:none}
header{display:grid;grid-template-columns:1fr auto;gap:6mm;align-items:end;padding-bottom:5mm;border-bottom:2px solid #007acc}
h1{margin:0;font-size:26pt;line-height:1;letter-spacing:-.01em;font-weight:700}
.role{margin-top:2.2mm;font-size:12pt;color:#007acc;font-weight:600}
.contact{text-align:right;font-size:9pt;line-height:1.6;color:#3b3b3b}
.contact a{color:#1e1e1e}
.grid{display:grid;grid-template-columns:1fr 55mm;gap:8mm;margin-top:5.5mm}
main>section:last-child{margin-bottom:0}
h2{margin:0 0 2.5mm;font-size:10.5pt;font-weight:700;color:#007acc;letter-spacing:.01em}
section{margin-bottom:4.6mm}
p{margin:0}
.job{display:grid;grid-template-columns:27mm 1fr;gap:3mm;margin-bottom:3.1mm;break-inside:avoid}
.when{color:#5f6068;font-size:8.8pt;padding-top:.4mm;white-space:nowrap}
.job b{font-size:10.2pt}
.job .t{color:#3b3b3b}
ul{margin:1.2mm 0 0;padding-left:4mm}
li{margin:0 0 .8mm}
li::marker{color:#007acc}
.side section{margin-bottom:5mm}
.sk{margin-bottom:2.6mm}
.sk b{display:block;font-size:9pt}
.sk span{color:#3b3b3b;font-size:8.9pt}
.edu{margin-bottom:2.4mm}
.edu b{display:block;font-size:9pt}
.edu span{color:#3b3b3b;font-size:8.9pt}
.muted{color:#3b3b3b}
"""

def page(d):
    exp = "".join(
        f'<div class="job"><div class="when">{w}</div><div><b>{t}</b> <span class="t">· {c}</span><ul>'
        + "".join(f"<li>{x}</li>" for x in items) + "</ul></div></div>"
        for (w, c, t, items) in d["exp"])
    skills = "".join(f'<div class="sk"><b>{a}</b><span>{b}</span></div>' for a, b in d["skills"])
    edu = "".join(f'<div class="edu"><b>{b}</b><span>{c} · {a}</span></div>' for a, b, c in d["edu"])
    more = "".join(f"<li>{x}</li>" for x in d["more"])
    return f"""<!DOCTYPE html><html lang="{d['lang']}"><head><meta charset="utf-8"><title>Hasan Emre Şenol — CV</title><style>{CSS}</style></head><body>
<header>
  <div><h1>Hasan Emre Şenol</h1><div class="role">{d['role']}</div></div>
  <div class="contact">{d['loc']}<br>
    <a href="mailto:emre@hasanemresenol.com">emre@hasanemresenol.com</a><br>
    <a href="https://hasanemresenol.com">hasanemresenol.com</a><br>
    <a href="https://www.linkedin.com/in/hasan-emre-senol/">linkedin.com/in/hasan-emre-senol</a></div>
</header>
<div class="grid">
  <main>
    <section><h2>{d['h_profile']}</h2><p>{d['profile']}</p></section>
    <section><h2>{d['h_exp']}</h2>{exp}</section>
    <section><h2>{d['h_free']}</h2><p class="muted">{d['free']}</p></section>
    <section><h2>{d['h_more']}</h2><ul>{more}</ul></section>
  </main>
  <aside class="side">
    <section><h2>{d['h_skills']}</h2>{skills}</section>
    <section><h2>{d['h_edu']}</h2>{edu}</section>
  </aside>
</div>
</body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page()
    for k, d in T.items():
        html = OUT / f"cv-{k}.html"
        html.write_text(page(d), encoding="utf-8")
        pg.goto(html.as_uri(), wait_until="load")
        pg.pdf(path=str(OUT / d["file"]), format="A4", print_background=True, prefer_css_page_size=True)
        print("built", d["file"])
    b.close()
