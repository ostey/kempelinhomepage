/* Cookie consent: three groups.
   - Necessary: remembering this choice in the browser (localStorage). No cookies.
   - Analytics: Google Analytics 4 (js/analytics.js).
   - Advertising: Meta Pixel (js/metapixel.js).
   Analytics and advertising are OFF until the visitor says yes (opt-in, for every visitor).
   A Do Not Track or Global Privacy Control signal counts as "no": no banner, nothing is loaded.
   Other scripts read the choice through window.kempelinConsent.on(fn); fn gets {analytics, ads} now and on every change.
   Withdrawing is as easy as agreeing: footer link "Cookie settings" / "쿠키 설정".
   The banner styles (css/consent.css) are fetched only when the banner or the settings are opened. */
(function(){
  var KEY='kempelin-consent', MAX=365*864e5, VERSION=1;
  var d=document, root=d.documentElement;
  var ko=(root.lang||'en').slice(0,2)==='ko';
  var signal=false;
  try{ signal=navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true; }catch(e){}

  var T=ko?{
    title:'쿠키 설정',
    text:'필수 기능 외에, 방문 통계(Google Analytics)와 광고 측정(Meta Pixel)에 쿠키를 사용합니다. 선택하지 않으면 사용하지 않으며, 언제든 바꿀 수 있습니다.',
    privacy:'개인정보 처리방침', privacyHref:'/ko/privacy',
    all:'모두 허용', none:'모두 거부', custom:'개별 설정', save:'선택 저장', close:'닫기',
    nec:'필수', necText:'이 선택을 이 브라우저에 기억합니다. 쿠키는 쓰지 않습니다.', always:'항상 켜짐',
    ana:'분석', anaText:'방문자 수와 많이 읽는 페이지를 집계합니다 (Google Analytics).',
    ads:'광고', adsText:'광고 성과를 측정하고 맞춤 광고에 활용합니다 (Meta Pixel).',
    sig:'브라우저의 추적 금지(Do Not Track / Global Privacy Control) 신호가 켜져 있어 분석과 광고는 꺼져 있습니다.',
    open:'쿠키 설정'
  }:{
    title:'Cookie settings',
    text:'Besides what the site needs, we would like to use cookies for visit statistics (Google Analytics) and ad measurement (Meta Pixel). Nothing runs unless you agree, and you can change your mind at any time.',
    privacy:'Privacy notice', privacyHref:'/privacy',
    all:'Accept all', none:'Reject all', custom:'Settings', save:'Save choices', close:'Close',
    nec:'Necessary', necText:'Remembers this choice in your browser. No cookies.', always:'Always on',
    ana:'Analytics', anaText:'Counts visitors and the pages they read (Google Analytics).',
    ads:'Advertising', adsText:'Measures ads and is used for personalised ads (Meta Pixel).',
    sig:'Your browser sends a Do Not Track / Global Privacy Control signal, so analytics and advertising are off.',
    open:'Cookie settings'
  };

  var state={analytics:false,ads:false,decided:false};
  var listeners=[];

  function read(){
    try{
      var o=JSON.parse(localStorage.getItem(KEY)||'null');
      if(o&&o.v===VERSION&&typeof o.t==='number'&&Date.now()-o.t<MAX) return o;
    }catch(e){}
    return null;
  }
  function save(a,m){ try{ localStorage.setItem(KEY,JSON.stringify({v:VERSION,t:Date.now(),a:a?1:0,m:m?1:0})); }catch(e){} }
  function snap(){ return {analytics:state.analytics,ads:state.ads,decided:state.decided,signal:signal}; }
  function emit(){ var s=snap(); listeners.slice().forEach(function(fn){ try{fn(s)}catch(e){} }); }
  function set(a,m,persist){
    if(signal){ a=false; m=false; }
    state.analytics=!!a; state.ads=!!m; state.decided=true;
    if(persist) save(state.analytics,state.ads);
    emit();
  }

  var saved=read();
  if(signal){ state.decided=true; }
  else if(saved){ state.analytics=!!saved.a; state.ads=!!saved.m; state.decided=true; }

  window.kempelinConsent={
    get:snap,
    on:function(fn){ listeners.push(fn); try{fn(snap())}catch(e){} },
    open:function(){ show(true); }
  };

  /* ---------- UI ---------- */
  var box=null, lastFocus=null, cssLoaded=false;
  function css(){
    if(cssLoaded) return; cssLoaded=true;
    var l=d.createElement('link'); l.rel='stylesheet'; l.href='/css/consent.css'; d.head.appendChild(l);
  }
  function el(tag,cls,text){ var e=d.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
  function btn(label,fn,cls){ var b=el('button',cls||'cc-btn',label); b.type='button'; b.addEventListener('click',fn); return b; }
  function row(id,name,text,checked,disabled,note){
    var r=el('div','cc-row'), l=el('label','cc-lab'); l.htmlFor=id;
    var t=el('span','cc-name',name); var s=el('span','cc-desc',text); var wrap=el('span','cc-txt'); wrap.appendChild(t); wrap.appendChild(s);
    var i=d.createElement('input'); i.type='checkbox'; i.id=id; i.className='cc-sw'; i.checked=checked; i.disabled=!!disabled; i.setAttribute('role','switch');
    l.appendChild(wrap); r.appendChild(l);
    if(note){ r.appendChild(el('span','cc-on',note)); } else { r.appendChild(i); }
    if(note){ i.hidden=true; }
    return {row:r,input:i};
  }
  function close(){
    if(!box) return;
    box.parentNode&&box.parentNode.removeChild(box); box=null; root.classList.remove('cc-open');
    if(lastFocus&&lastFocus.focus){ try{lastFocus.focus()}catch(e){} } lastFocus=null;
  }
  function show(panel){
    css();
    if(box){ box.parentNode.removeChild(box); box=null; }
    lastFocus=panel?d.activeElement:null;
    box=el('div','cc'+(panel?' cc-panel':'')); box.setAttribute('role','dialog'); box.setAttribute('aria-modal','false'); box.setAttribute('aria-labelledby','cc-t');
    var head=el('div','cc-head'); var ti=el('p','cc-title mono',T.title); ti.id='cc-t'; head.appendChild(ti);
    if(panel&&state.decided){ var x=btn('×',close,'cc-x'); x.setAttribute('aria-label',T.close); head.appendChild(x); }
    box.appendChild(head);
    var p=el('p','cc-text',T.text+' '); var a=el('a','',T.privacy); a.href=T.privacyHref; p.appendChild(a); box.appendChild(p);
    if(signal) box.appendChild(el('p','cc-sig',T.sig));

    var inputs=null;
    if(panel){
      var list=el('div','cc-list');
      list.appendChild(row('cc-nec',T.nec,T.necText,true,true,T.always).row);
      var ra=row('cc-ana',T.ana,T.anaText,state.analytics,signal), rm=row('cc-ads',T.ads,T.adsText,state.ads,signal);
      list.appendChild(ra.row); list.appendChild(rm.row); box.appendChild(list); inputs={a:ra.input,m:rm.input};
    }
    var act=el('div','cc-act');
    var done=function(a,m){ set(a,m,true); close(); };
    if(panel){
      act.appendChild(btn(T.save,function(){ done(inputs.a.checked,inputs.m.checked); }));
      act.appendChild(btn(T.none,function(){ done(false,false); }));
      act.appendChild(btn(T.all,function(){ done(true,true); }));
    }else{
      act.appendChild(btn(T.none,function(){ done(false,false); }));
      act.appendChild(btn(T.all,function(){ done(true,true); }));
      act.appendChild(btn(T.custom,function(){ show(true); var f=box&&box.querySelector('input:not([disabled])'); if(f) f.focus(); },'cc-link'));
    }
    box.appendChild(act);
    d.body.appendChild(box); root.classList.add('cc-open');
    if(panel){ var first=box.querySelector('.cc-sw:not([disabled])')||box.querySelector('button'); if(first) first.focus(); }
    box.addEventListener('keydown',function(e){ if(e.key==='Escape'&&state.decided&&panel) close(); });
  }

  /* footer link: re-open the settings (also to withdraw) */
  function footerLink(){
    var nav=d.querySelector('footer .f-links')||d.querySelector('footer.dfoot nav');
    if(!nav||nav.querySelector('[data-cc-open]')) return;
    var a=d.createElement('a'); a.href='#'; a.setAttribute('role','button'); a.setAttribute('data-cc-open',''); a.setAttribute('data-hover',''); a.textContent=T.open;
    a.addEventListener('click',function(e){ e.preventDefault(); show(true); });
    a.addEventListener('keydown',function(e){ if(e.key===' '){ e.preventDefault(); show(true); } });
    nav.appendChild(a);
  }

  function start(){
    footerLink();
    if(state.decided) return;
    /* on the start page, wait until the intro animation is over */
    var go=function(){ if(!state.decided&&!box) show(false); };
    if(!root.classList.contains('loading')){ go(); return; }
    var done=false, fire=function(){ if(done) return; done=true; try{mo.disconnect()}catch(e){} setTimeout(go,400); };
    var mo=new MutationObserver(function(){ if(!root.classList.contains('loading')) fire(); });
    mo.observe(root,{attributes:true,attributeFilter:['class']});
    setTimeout(fire,11000);
  }
  if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',start); else start();
})();
