#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
بيولّد sitemap.xml و robots.txt، ويضيف في كل صفحة عامة: canonical + og:url + og:image (روابط كاملة).
الروابط الكاملة ضرورية: واتساب وفيسبوك وجوجل مبيقبلوش رابط صورة نسبي.

الاستخدام (من أي مكان):
    python3 scripts/build_seo.py https://اسم-الدومين.com
أو لو الموقع على github.io:
    python3 scripts/build_seo.py https://username.github.io/repo-name

تقدر تشغّله أكتر من مرة (لما تغيّر الدومين مثلًا)، بيحدّث نفس الحاجات من غير تكرار.
"""
import sys, os, re, json, datetime, html

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
# الصفحات اللي بتظهر في جوجل: (الملف, الأولوية). صفحات "قريبًا" والملف الشخصي واللابات مش هنا عن قصد.
PUBLIC = [("index.html", "1.0"), ("courses.html", "0.9"), ("services.html", "0.9"), ("workshops.html", "0.8"),
          ("summaries.html", "0.7"), ("resources.html", "0.7"), ("about.html", "0.7"), ("tools.html", "0.7"), ("cheatsheet.html", "0.6"), ("leaderboard.html", "0.5"), ("articles.html", "0.8"),
          ("article-start-cybersecurity.html", "0.7"), ("article-ethical-hacking.html", "0.7"), ("article-owasp-top10.html", "0.7")]
IMG = "cobra-logo.jpg"

def read(p):  return open(os.path.join(ROOT, p), encoding="utf8").read()
def write(p, s): open(os.path.join(ROOT, p), "w", encoding="utf8").write(s)

def main():
    if len(sys.argv) != 2 or not re.match(r"^https://[^\s/]+(/[^\s]*)?$", sys.argv[1].rstrip("/")):
        sys.exit("اكتب الرابط كامل ويبدأ بـ https://\nمثال: python3 scripts/build_seo.py https://cobra7.com")
    base = sys.argv[1].rstrip("/")
    today = datetime.date.today().isoformat()
    url_of = lambda f: base + "/" if f == "index.html" else base + "/" + f

    # صفحات sameAs للـ JSON-LD من حساباتك في about-data.js
    same = []
    m = re.search(r"profiles:\s*\[(.*?)\n\s*\],", read("about-data.js"), re.S)
    if m: same = re.findall(r'url:\s*"(https://[^"]+)"', m.group(1))

    for f, _ in PUBLIC:
        t = read(f)
        t = re.sub(r"<!--seo-url-->.*?<!--/seo-url-->\n?", "", t, flags=re.S)           # شيل النسخة القديمة
        t = re.sub(r'<meta property="og:image"[^>]*>', "", t)                           # og:image النسبي القديم
        t = re.sub(r'<meta property="og:url"[^>]*>|<link rel="canonical"[^>]*>', "", t)
        u = url_of(f)
        block = ('<!--seo-url--><link rel="canonical" href="%s"><meta property="og:url" content="%s">'
                 '<meta property="og:image" content="%s/%s"><meta name="twitter:image" content="%s/%s">') % (u, u, base, IMG, base, IMG)
        if f == "index.html":
            ld = {"@context": "https://schema.org", "@type": "EducationalOrganization", "name": "Cobra7", "url": u,
                  "logo": base + "/" + IMG, "inLanguage": "ar",
                  "description": "أكاديمية عربية لتعلّم الأمن السيبراني والبرمجة من الصفر."}
            if same: ld["sameAs"] = same
            block += '<script type="application/ld+json">%s</script>' % json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")
        block += "<!--/seo-url-->\n"
        assert "</head>" in t, f
        write(f, t.replace("</head>", block + "</head>", 1))

    urls = "".join("  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>\n" % (html.escape(url_of(f)), today, p) for f, p in PUBLIC)
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "</urlset>\n")
    write("robots.txt", "User-agent: *\nAllow: /\nDisallow: /archive/\nDisallow: /scripts/\n\nSitemap: %s/sitemap.xml\n" % base)
    print("تم: sitemap.xml وrobots.txt واتحدّثت %d صفحة بالدومين %s" % (len(PUBLIC), base))
    if re.match(r"^https://[^/]+/.+", base):
        print("تنبيه: الموقع على مسار فرعي (%s). جوجل بيقرا robots.txt من جذر الدومين بس، فالأفضل دومين خاص." % base)

if __name__ == "__main__":
    main()
