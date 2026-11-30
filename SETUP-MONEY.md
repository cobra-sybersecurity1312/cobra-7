# تفعيل أدوات الربح (الأسبوع الأول)

**الحالة:** ✅ واتساب · ✅ طرق الدفع (فودافون كاش وإنستا باي) · ✅ Formspree · ✅ SEO بدومين github.io · ⏳ إحصائيات الزيارات (محتاجة توكن) · ⏳ الدومين الخاص (آخر حاجة).

كل حاجة هنا بتتظبط من ملف واحد: `about-data.js`. الحاجة الفاضية = مش بتظهر ومفيش حاجة بتتحمل.

## 1) واتساب (5 دقايق)
في `about-data.js` اكتب رقمك:
```js
whatsapp: "01012345678",
```
بيظهر: زرار واتساب عايم في كل الصفحات، وزرار واتساب جنب تليجرام في كل خدمة وباقة. الرسالة بتتبعت جاهزة باسم الخدمة.

## 2) طرق الدفع
```js
payments: [{icon:"💸", name:"InstaPay"}, {icon:"📱", name:"فودافون كاش"}],
payNote: "بنتفق على السعر بالكتابة قبل البدء",
```
اكتب بس الطرق اللي بتقبلها فعلًا. رقمك أو عنوان InstaPay ابعته في المحادثة بعد الاتفاق، ومتحطوش في الموقع إلا لو عايزه يبان للكل (`detail:"..."`).

## 3) استلام الإيميلات والتقييمات (Formspree، مجاني)
1. اعمل حساب على formspree.io وانشئ Form، وانسخ الرابط (شكله `https://formspree.io/f/xxxx`).
2. حطه في `emailEndpoint` (إيميلات الهدية) و`reviewEndpoint` (التقييمات).

من غيره الإيميل بيروح لتليجرام كرسالة جاهزة، وده بيضيّع ناس.

## 4) إحصائيات الزيارات (من غير كوكيز)
- **Cloudflare Web Analytics** (مجاني): `analytics: {provider:"cloudflare", id:"التوكن"}`
- أو **Plausible**: `analytics: {provider:"plausible", id:"دومينك.com"}`

مش بتتحسب زياراتك من `localhost` أو من ملف على جهازك.

## 5) الدومين و SEO (جوجل وروابط المشاركة)
1. اشتري دومين. في GitHub: **Settings → Pages → Custom domain**، ووجّه الـDNS زي ما GitHub بيقولك، وفعّل **Enforce HTTPS**.
2. ⚠️ ضيف الدومين الجديد في Firebase: **Authentication → Settings → Authorized domains**، وفي Google Cloud قيّد الـAPI key على الدومين الجديد. من غير كده تسجيل الدخول هيقف.
3. شغّل مرة واحدة (بيولّد sitemap.xml وrobots.txt ويظبط الروابط والصورة في كل صفحة):
   ```
   python3 scripts/build_seo.py https://دومينك.com
   ```
4. ارفع الملفات، وادخل **Google Search Console**، أضف الموقع، وابعت `https://دومينك.com/sitemap.xml`.

## 6) صفحات "قريبًا"
`shop` و`community` و`certifications` عليها `noindex` عشان جوجل ميفهرسش صفحات فاضية. **أول ما تجهز صفحة منهم: شيل سطر `<meta name="robots" content="noindex">` من أولها وضيفها في `PUBLIC` جوه `scripts/build_seo.py`.**
