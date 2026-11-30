/* COBRA7 — أدوات مشتركة لكل الصفحات: زرار واتساب عايم + إحصائيات الزيارات.
   كل إعداداتها في about-data.js (SITE.whatsapp و SITE.analytics). من غير إعدادات مفيش حاجة بتظهر ولا بتتحمل. متغيرهوش. */
(function(){
  var cfg = (typeof SITE !== 'undefined') ? SITE : {};

  /* ---- رقم واتساب: بيقبل 01012345678 أو +20 101 234 5678 ويحوّله للصيغة الدولية ---- */
  function waNumber(){
    var d = String(cfg.whatsapp || '').replace(/\D/g, '');
    if (/^00/.test(d)) d = d.slice(2);
    if (/^0\d{10}$/.test(d)) d = '20' + d.slice(1);
    return /^\d{8,15}$/.test(d) ? d : '';
  }
  /* بترجّع رابط wa.me جاهز (أو "" لو مفيش رقم). بتستخدمها صفحة الخدمات كمان */
  window.cobraWA = function(text){
    var n = waNumber();
    return n ? 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '') : '';
  };

  /* ---- إحصائيات من غير كوكيز (Cloudflare Web Analytics أو Plausible) ---- */
  function analytics(){
    var a = cfg.analytics || {};
    if (!a.provider || !a.id) return;
    if (location.protocol === 'file:' || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return; /* مش بنعدّ زياراتك وإنت بتجرّب */
    var s = document.createElement('script'); s.defer = true;
    if (a.provider === 'cloudflare' && /^[\w-]{8,64}$/.test(a.id)) {
      s.type = 'module'; /* نفس شكل الـsnippet اللي Cloudflare بتدّيه */
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', JSON.stringify({token: a.id}));
    } else if (a.provider === 'plausible' && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(a.id)) {
      s.src = 'https://plausible.io/js/script.js';
      s.setAttribute('data-domain', a.id);
    } else return;
    document.head.appendChild(s);
  }

  /* ---- زرار واتساب العايم ---- */
  function floatBtn(){
    if (document.body.hasAttribute('data-no-wa')) return;
    var page = (document.title || '').split('|')[0].trim();
    var url = window.cobraWA('أهلاً، جاي من موقع Cobra7' + (page ? ' (صفحة: ' + page + ')' : '') + '، عايز أستفسر.');
    if (!url) return;
    var css = document.createElement('style');
    css.textContent =
      '.cobra-wa{position:fixed;right:18px;bottom:18px;z-index:55;display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:999px;' +
      'background:linear-gradient(135deg,#25d366,#128c7e);color:#fff;font:800 15px/1 Cairo,"Segoe UI",Tahoma,sans-serif;text-decoration:none;box-shadow:0 8px 28px #000a;transition:.25s}' +
      '.cobra-wa:hover{transform:translateY(-2px);box-shadow:0 0 24px #25d36699}' +
      '.cobra-wa:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
      '@media(max-width:640px){.cobra-wa span{display:none}.cobra-wa{padding:14px;font-size:22px}}' +
      '@media(max-width:760px){.cobra-wa.up{bottom:84px}}';
    document.head.appendChild(css);
    var a = document.createElement('a');
    a.className = 'cobra-wa' + (document.getElementById('chSticky') ? ' up' : '');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'تواصل معايا على واتساب');
    a.innerHTML = '<b aria-hidden="true">💬</b><span>واتساب</span>';
    document.body.appendChild(a);
  }

  analytics();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', floatBtn); else floatBtn();
})();
