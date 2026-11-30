# Cobra7

أكاديمية عربية للأمن السيبراني والبرمجة. موقع ثابت (HTML/CSS/JS) بيتنشر على GitHub Pages، والحسابات ولوحة المتصدرين على Firebase.

## الهيكل
| الملف | وظيفته |
|---|---|
| `index.html` | الصفحة الرئيسية |
| `courses.html` / `track.html` | الأكاديمية وصفحة الكورس |
| `workshops.html` + `lab-0*.html` | الورش واللابات |
| `tools.html` | الأدوات |
| `summaries.html` / `resources.html` | الملخصات والمصادر (بياناتهم في `resources-data.js`) |
| `services.html` | الخدمات والاستشارات |
| `about.html` / `profile.html` / `leaderboard.html` | عنّا، الملف الشخصي، المتصدرين |

## ملفات البيانات (اللي بتعدل فيها من غير ما تلمس HTML)
- `about-data.js` — روابطك، الشهادات، زرار الشراء، السعر، القائمة البريدية
- `academy-data.js` — الكورسات والمسارات والبوابات
- `services-data.js` — الخدمات والباقات والأسعار
- `workshops-data.js` — اللابات الخارجية ولابات Cobra7
- `resources-data.js` — عناصر صفحتي الملخصات والمصادر
- `reviews-data.js` — التقييمات المنشورة

## الربح والتواصل
واتساب وطرق الدفع والإحصائيات والدومين: [`SETUP-MONEY.md`](SETUP-MONEY.md). السكريبت المشترك `cobra-site.js` بيقرا إعداداتها من `about-data.js`.

## الحسابات (Firebase)
الشرح الكامل في [`SETUP-ACCOUNTS.md`](SETUP-ACCOUNTS.md). قواعد Firestore في `firestore.rules`.

## مجلد `scripts/`
- `build_seo.py` — بيولّد sitemap وrobots ويظبط canonical وروابط المشاركة بالدومين
- `make_docs.py` — بيولّد PDF المكتبة القديمة (المكتبة اتشالت من الموقع ونسختها في `archive/library/`) (محتاج playwright). شغّله من جوه `scripts/` وبيكتب في `library/`.

## مجلد `archive/`
نسخ قديمة محفوظة للرجوع فقط ومش بتتحمل من أي صفحة: النسخ `.original`، ونسخ الأسعار القديمة، وbackup اللابات، وقوالب GitHub Actions اللي كانت في الروت من غير ما تشتغل.
