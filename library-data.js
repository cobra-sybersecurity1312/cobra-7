/* COBRA7 — بيانات المكتبة (الملف ده اللي بتعدل فيه). عشان تضيف ملف: حطه في مجلد library وانسخ سطر من القايمة.
   - file: مسار الـPDF   - md: نسخة قابلة للتعديل (اختياري)   - tool: رابط أداة بدل ملف
   - free:false + price:"99 ج.م" + buy:"رابط الدفع" لو عايز ملف يبقى مدفوع (الزرار بيفتح رابط الدفع بدل التحميل) */
window.LIB={
  cats:[{"k": "summaries", "ic": "📘", "n": "ملخصات"}, {"k": "checklists", "ic": "✅", "n": "قوائم فحص"}, {"k": "templates", "ic": "🧩", "n": "قوالب"}, {"k": "reports", "ic": "📑", "n": "تقارير اختراق"}, {"k": "tools", "ic": "🛠️", "n": "أدوات"}, {"k": "articles", "ic": "✍️", "n": "مقالات"}],
  items:[
 {
   "id": "tool-encode",
   "cat": "tools",
   "icon": "🔤",
   "title": "مشفّر ومفكّك الترميز",
   "desc": "Base64 وURL وHex لحظيًا في متصفحك. الترميز مش تشفير: أي حد يقدر يفكه.",
   "tool": "tools.html#encode",
   "level": "مبتدئ",
   "tags": [
     "Base64",
     "ترميز"
   ]
 },
 {
   "id": "tool-hash",
   "cat": "tools",
   "icon": "#️⃣",
   "title": "مولّد الهاش",
   "desc": "بيحسب SHA لأي نص لحظيًا من غير ما النص يسيب جهازك.",
   "tool": "tools.html#hash",
   "level": "مبتدئ",
   "tags": [
     "Hash",
     "SHA"
   ]
 },
 {
   "id": "tool-jwt",
   "cat": "tools",
   "icon": "🎫",
   "title": "قارئ JWT",
   "desc": "بيفك الهيدر والبيانات ويعرض تاريخ الانتهاء. قراءة فقط ومبيتحققش من التوقيع.",
   "tool": "tools.html#jwt",
   "level": "متوسط",
   "tags": [
     "JWT",
     "ويب"
   ]
 },
 {
   "id": "tool-password",
   "cat": "tools",
   "icon": "🔑",
   "title": "مولّد باسوورد وقياس القوة",
   "desc": "بيولّد باسوورد قوي بمولّد الأرقام العشوائية الآمن بتاع المتصفح ويقيس قوته.",
   "tool": "tools.html#password",
   "level": "مبتدئ",
   "tags": [
     "باسوورد"
   ]
 },
 {
   "id": "tool-cidr",
   "cat": "tools",
   "icon": "🧮",
   "title": "حاسبة الشبكات (CIDR)",
   "desc": "اكتب عنوان IPv4 مع الماسك (مثلًا 192.168.1.10/24) وهتطلعلك تفاصيل الشبكة.",
   "tool": "tools.html#cidr",
   "level": "متوسط",
   "tags": [
     "شبكات",
     "CIDR",
     "Subnetting"
   ]
 },
 {
   "id": "tool-chmod",
   "cat": "tools",
   "icon": "🐧",
   "title": "حاسبة صلاحيات لينكس (chmod)",
   "desc": "اكتب رقم الصلاحيات (زي 755) وتعرف معناه بالحروف، وتفهم المالك والمجموعة والباقي.",
   "tool": "tools.html#chmod",
   "level": "مبتدئ",
   "tags": [
     "أداة",
     "لينكس"
   ]
 },
 {
   "id": "tool-convert",
   "cat": "tools",
   "icon": "🔢",
   "title": "محوّل الأرقام (Bin / Oct / Dec / Hex)",
   "desc": "حوّل أي رقم بين الثنائي والثماني والعشري والسِت عشري لحظياً. مفيد للـIP والـMAC.",
   "tool": "tools.html#convert",
   "level": "مبتدئ",
   "tags": [
     "أداة"
   ]
 },
 {
   "id": "tool-unixtime",
   "cat": "tools",
   "icon": "🕒",
   "title": "محوّل الوقت (Unix Timestamp)",
   "desc": "حوّل رقم الـTimestamp اللي في اللوجات لتاريخ مقروء بتوقيت مصر و UTC، والعكس.",
   "tool": "tools.html#unixtime",
   "level": "مبتدئ",
   "tags": [
     "أداة",
     "لوجات"
   ]
 },
 {
   "id": "tool-json",
   "cat": "tools",
   "icon": "🧾",
   "title": "منسّق ومدقق JSON",
   "desc": "الصق JSON وهيتأكد إنه صح ويتنسق بشكل مقروء، بيحصل كله في متصفحك.",
   "tool": "tools.html#json",
   "level": "مبتدئ",
   "tags": [
     "أداة"
   ]
 },
 {
   "id": "art-start-cybersecurity",
   "cat": "articles",
   "icon": "🧭",
   "title": "ازاي تبدأ الأمن السيبراني من الصفر في 2026",
   "desc": "خطة عملية للمبتدئين: ترتيب التعلم، ومسار 6 شهور، والشهادات، وبناء portfolio.",
   "tool": "article-start-cybersecurity.html",
   "label": "اقرأ المقال",
   "level": "مبتدئ",
   "tags": [
     "مقال",
     "بداية"
   ]
 },
 {
   "id": "art-ethical-hacking",
   "cat": "articles",
   "icon": "🛡️",
   "title": "أساسيات الاختراق الأخلاقي: إيه هو، وإزاي تبدأ صح",
   "desc": "الفرق بين الاختراق القانوني والجريمة، ومراحل الاختبار، وأهمية التصريح المكتوب.",
   "tool": "article-ethical-hacking.html",
   "label": "اقرأ المقال",
   "level": "مبتدئ",
   "tags": [
     "مقال",
     "أساسيات"
   ]
 },
 {
   "id": "art-owasp-top10",
   "cat": "articles",
   "icon": "🕷️",
   "title": "OWASP Top 10 بالعربي: أخطر ثغرات الويب ببساطة",
   "desc": "أشهر ثغرات الويب بأمثلة، وطرق الوقاية منها، وخطوات تقدر تعملها النهارده.",
   "tool": "article-owasp-top10.html",
   "label": "اقرأ المقال",
   "level": "متوسط",
   "tags": [
     "مقال",
     "ويب"
   ]
 },
 {
   "id": "art-linux-first-commands",
   "cat": "articles",
   "icon": "🐧",
   "title": "لينكس من الصفر: أول 10 أوامر لازم تحفظها",
   "desc": "أهم عشرة أوامر في لينكس للمبتدئين، بأمثلة وشرح بسيط.",
   "tool": "article-linux-first-commands.html",
   "label": "اقرأ المقال",
   "level": "مبتدئ",
   "tags": [
     "مقال",
     "لينكس"
   ]
 },
 {
   "id": "art-nmap-responsible",
   "cat": "articles",
   "icon": "📡",
   "title": "Nmap بالعربي: فحص الشبكة بمسؤولية",
   "desc": "إيه هو Nmap، وأهم أوامر الفحص، وإزاي تفحص شبكتك بشكل قانوني.",
   "tool": "article-nmap-responsible.html",
   "label": "اقرأ المقال",
   "level": "متوسط",
   "tags": [
     "مقال",
     "شبكات"
   ]
 },
 {
   "id": "art-sql-injection",
   "cat": "articles",
   "icon": "💉",
   "title": "SQL Injection: إزاي تفهم الثغرة وتمنعها",
   "desc": "شرح الثغرة من زاوية الدفاع، وإزاي تبني تطبيق يقاومها بالـPrepared Statements.",
   "tool": "article-sql-injection.html",
   "label": "اقرأ المقال",
   "level": "متوسط",
   "tags": [
     "مقال",
     "ويب",
     "دفاع"
   ]
 }
  ]
};
