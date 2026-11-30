/* COBRA7 — سلوك قائمة "تعلم الآن": فتح/قفل، تمييز الصفحة الحالية، وضبط مكان القائمة */
(function(){
  var dds=document.querySelectorAll('.cb-dd'); if(!dds.length) return;
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(page.indexOf('.')<0) page+='.html';
  var cur=null;

  function place(o){
    var r=o.btn.getBoundingClientRect(), vw=document.documentElement.clientWidth, w=o.pop.offsetWidth;
    var left=Math.max(8,Math.min(r.right-w,vw-w-8));
    o.pop.style.left=left+'px'; o.pop.style.top=(r.bottom+12)+'px';
  }
  function close(){ if(!cur) return; cur.pop.classList.remove('open'); cur.btn.setAttribute('aria-expanded','false'); cur=null; }
  function open(o){ close(); cur=o; o.pop.classList.add('open'); o.btn.setAttribute('aria-expanded','true'); place(o); }

  dds.forEach(function(dd){
    var btn=dd.querySelector('.cb-dd-b'), pop=dd.querySelector('.cb-dd-m'); if(!btn||!pop) return;
    pop.className='cb-pop'; document.body.appendChild(pop);
    var also=(dd.getAttribute('data-also')||'').split(',').filter(Boolean);
    if(also.some(function(x){return page===x||(x.slice(-1)==='-'&&page.indexOf(x)===0);})) btn.classList.add('on');
    [].forEach.call(pop.querySelectorAll('a'),function(a){
      var h=(a.getAttribute('href')||'').toLowerCase().split('#')[0].split('?')[0];
      if(h===page){ a.classList.add('on'); a.setAttribute('aria-current','page'); }
    });
    if(pop.querySelector('a.on')) btn.classList.add('on');
    var o={btn:btn,pop:pop};
    btn.addEventListener('click',function(e){ e.stopPropagation(); (cur&&cur.pop===pop)?close():open(o); });
    btn.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'){ e.preventDefault(); open(o); var a=pop.querySelector('a'); if(a) a.focus(); }
    });
    pop.addEventListener('keydown',function(e){
      var as=[].slice.call(pop.querySelectorAll('a')), i=as.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){ e.preventDefault(); as[(i+1)%as.length].focus(); }
      else if(e.key==='ArrowUp'){ e.preventDefault(); as[(i-1+as.length)%as.length].focus(); }
    });
  });

  document.addEventListener('click',function(e){ if(cur&&!cur.pop.contains(e.target)&&!cur.btn.contains(e.target)) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&cur){ var b=cur.btn; close(); b.focus(); } });
  var raf=0; function re(){ if(!cur||raf) return; raf=requestAnimationFrame(function(){ raf=0; if(cur) place(cur); }); }
  window.addEventListener('resize',re); window.addEventListener('scroll',re,true);
})();
