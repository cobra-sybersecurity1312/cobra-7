/* COBRA7 — مسار التنقل (Breadcrumb): الرئيسية › القسم › الصفحة الحالية
   بيتحط تلقائي بعد الهيدر في كل صفحة فرعية. لإضافة صفحة جديدة زوّدها في MAP تحت. */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(page.indexOf('.')<0) page+='.html';
  if(page==='index.html') return; /* الرئيسية مفيهاش مسار */

  var H=['الرئيسية','index.html'];
  var MAP={
    'courses.html':[['الأكاديمية']],
    'workshops.html':[['الورش']],
    'summaries.html':[['ملخصات']],
    'resources.html':[['مصادر']],
    'tools.html':[['الأدوات']],
    'services.html':[['الخدمات والاستشارات']],
    'consulting.html':[['الخدمات والاستشارات']],
    'articles.html':[['المقالات']],
    'about.html':[['عنّا']],
    'more.html':[['المزيد']],
    'leaderboard.html':[['لوحة المتصدرين']],
    'profile.html':[['ملفي الشخصي']],
    'cheatsheet.html':[['ملخصات','summaries.html'],['ورقة أوامر لينكس']],
    'cobra-labs-dashboard.html':[['الورش','workshops.html'],['منصة اللابات']]
  };

  function clean(t){ return String(t||'').replace(/\s+/g,' ').replace(/^[^\u0600-\u06FFA-Za-z0-9]+/,'').trim(); }
  function h1(){ var e=document.querySelector('h1:not(header h1)'); return e?clean(e.textContent):clean((document.title||'').split('|')[0]); }

  var trail;
  if(MAP[page]) trail=MAP[page];
  else if(/^article-.*\.html$/.test(page)) trail=[['المقالات','articles.html'],[h1()]];
  else if(/^lab-\d+\.html$/.test(page)) trail=[['الورش','workshops.html'],[h1()]];
  else if(page==='track.html'){
    trail=[['الأكاديمية','courses.html']];
    try{
      var id=new URLSearchParams(location.search).get('t');
      var t=(typeof TRACKS!=='undefined')?TRACKS.find(function(x){return x.id===id;}):null;
      if(t){
        var g=(typeof GROUPS!=='undefined')?GROUPS.find(function(x){return x.id===t.group;}):null;
        if(g) trail.push([g.title,'courses.html#'+g.id]);
        trail.push([t.title.split(' — ')[0]]);
      } else trail.push([h1()]);
    }catch(e){ trail.push([h1()]); }
  }
  else trail=[[h1()]];

  var items=[H].concat(trail);
  var nav=document.createElement('nav'); nav.className='cb-crumbs'; nav.setAttribute('aria-label','مسار التنقل');
  var ol=document.createElement('ol');
  items.forEach(function(it,i){
    var li=document.createElement('li'), last=i===items.length-1;
    if(!last&&it[1]){ var a=document.createElement('a'); a.href=it[1]; a.textContent=it[0]; li.appendChild(a); }
    else{ var s=document.createElement('span'); s.textContent=it[0]; if(last){ s.setAttribute('aria-current','page'); s.title=it[0]; } li.appendChild(s); }
    ol.appendChild(li);
  });
  nav.appendChild(ol);

  function mount(){
    var old=document.getElementById('crumb'); if(old) old.classList.add('cb-old');
    var hd=document.querySelector('body > header');
    if(hd&&hd.parentNode) hd.parentNode.insertBefore(nav,hd.nextSibling);
    else document.body.insertBefore(nav,document.body.firstChild); /* صفحات من غير هيدر (اللابات) */
    /* خلّي عرض المسار يطابق عرض محتوى الصفحة */
    var m=document.querySelector('main, .wrap, .container');
    if(m){ var cs=getComputedStyle(m);
      if(cs.maxWidth&&cs.maxWidth!=='none') nav.style.maxWidth=cs.maxWidth;
      if(m.tagName!=='MAIN'||cs.maxWidth!=='none'){ nav.style.paddingRight=cs.paddingRight; nav.style.paddingLeft=cs.paddingLeft; }
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount); else mount();
})();
