/* Google Analytics 4 (Measurement ID G-302JM8HZZN), loaded only on the live site.
   Kept in this file because the CSP does not allow inline scripts.
   Privacy settings: no Google signals, no ad personalization, the address sent is the page
   path only (no query string, no #fragment), the referrer is cut to the site name,
   and nothing is loaded when the browser sends Do Not Track or Global Privacy Control.
   No names, emails or phone numbers are ever passed to analytics. */
(function(){
  var ID='G-302JM8HZZN';
  try{
    /* only the real domain: not localhost, *.pages.dev, *.vercel.app previews */
    if(location.hostname!=='kempelin.com'&&location.hostname!=='www.kempelin.com') return;
    /* respect the visitor's privacy signals */
    if(navigator.doNotTrack==='1'||window.doNotTrack==='1'||navigator.globalPrivacyControl===true) return;
    /* never install twice (an existing gtag.js or this file loaded again) */
    if(window.__kempelinGA) return;
    if(document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    window.__kempelinGA=true;

    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag=window.gtag||gtag;

    var ref='';
    try{ if(document.referrer){ ref=new URL(document.referrer).origin+'/'; } }catch(e){}

    gtag('js',new Date());
    gtag('config',ID,{
      send_page_view:false,
      allow_google_signals:false,
      allow_ad_personalization_signals:false
    });
    /* the English pages (/) and the Korean pages (/ko/) are told apart by the path */
    gtag('event','page_view',{
      page_location:location.origin+location.pathname,
      page_path:location.pathname,
      page_title:document.title,
      page_referrer:ref
    });

    var s=document.createElement('script');
    s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(s);
  }catch(e){}
})();
