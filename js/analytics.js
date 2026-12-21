/* Google Analytics 4 (Measurement ID G-302JM8HZZN), loaded only on the live site and only after the visitor
   has agreed to "Analytics" in the cookie settings (js/consent.js).
   Kept in this file because the CSP does not allow inline scripts.
   Privacy settings: no Google signals, no ad personalization, the address sent is the page
   path only (no query string, no #fragment), the referrer is cut to the site name,
   and nothing is loaded without consent or when the browser sends Do Not Track or Global Privacy Control.
   Withdrawing consent stops all sending (ga-disable flag) and deletes the _ga cookies.
   No names, emails or phone numbers are ever passed to analytics. */
(function(){
  var ID='G-302JM8HZZN', installed=false, on=false;
  function live(){ return location.hostname==='kempelin.com'||location.hostname==='www.kempelin.com'; }

  function hosts(){
    var h=location.hostname, p=h.split('.'), base=p.slice(-2).join('.');
    return ['',h,'.'+h,base,'.'+base];
  }
  function sweep(){
    try{
      document.cookie.split(';').forEach(function(c){
        var n=c.split('=')[0].trim();
        if(!/^_ga(_|$)/.test(n)) return;
        hosts().forEach(function(dm){
          document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(dm?'; domain='+dm:'');
        });
      });
    }catch(e){}
  }

  function pageView(){
    var ref='';
    try{ if(document.referrer){ ref=new URL(document.referrer).origin+'/'; } }catch(e){}
    /* the English pages (/) and the Korean pages (/ko/) are told apart by the path */
    window.gtag('event','page_view',{
      page_location:location.origin+location.pathname,
      page_path:location.pathname,
      page_title:document.title,
      page_referrer:ref
    });
  }

  function start(){
    if(on) return; on=true;
    window['ga-disable-'+ID]=false;
    if(installed){ pageView(); return; }
    /* never install twice (an existing gtag.js or this file loaded again) */
    if(window.__kempelinGA) return;
    if(document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    window.__kempelinGA=true; installed=true;

    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag=window.gtag||gtag;

    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',ID,{
      send_page_view:false,
      allow_google_signals:false,
      allow_ad_personalization_signals:false
    });
    pageView();

    var s=document.createElement('script');
    s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(s);
  }

  function stop(){
    if(!on) return; on=false;
    window['ga-disable-'+ID]=true;
    try{ if(window.gtag) window.gtag('consent','update',{analytics_storage:'denied'}); }catch(e){}
    sweep(); setTimeout(sweep,1000); setTimeout(sweep,4000);
  }

  try{
    if(!live()) return;
    var kc=window.kempelinConsent;
    if(!kc) return; /* no consent script: stay silent */
    kc.on(function(s){
      if(s.signal){ stop(); return; }
      if(s.analytics) start(); else { stop(); }
    });
  }catch(e){}
})();
