/* Meta Pixel (dataset "Kempelin Website", Pixel ID 1167682269497236).
   Loaded only on the live site and only after the visitor has agreed to "Advertising" in the cookie settings
   (js/consent.js). Before that, nothing is requested from Meta; no <noscript> image pixel either.
   Sent: one PageView per page (Meta itself adds the page address, referrer and its cookies _fbp/_fbc).
   Not sent: names, emails, phone numbers (this site has no forms and no custom data is passed).
   Automatic event detection (button clicks, page metadata) is switched off, and hash changes do not create extra PageViews.
   Withdrawing consent tells Meta "revoke", stops further events and deletes _fbp/_fbc.
   Also keep "Automatic advanced matching" turned off in Meta Events Manager (Dataset settings). */
(function(){
  var ID='1167682269497236', installed=false, on=false;
  function live(){ return location.hostname==='kempelin.com'||location.hostname==='www.kempelin.com'; }

  function hosts(){
    var h=location.hostname, p=h.split('.'), base=p.slice(-2).join('.');
    return ['',h,'.'+h,base,'.'+base];
  }
  function sweep(){
    try{
      document.cookie.split(';').forEach(function(c){
        var n=c.split('=')[0].trim();
        if(n!=='_fbp'&&n!=='_fbc') return;
        hosts().forEach(function(dm){
          document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(dm?'; domain='+dm:'');
        });
      });
    }catch(e){}
  }

  function install(){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  }

  function start(){
    if(on) return; on=true;
    if(installed){ window.fbq('consent','grant'); window.fbq('track','PageView'); return; }
    installed=true;
    install();
    window.fbq.disablePushState=true;
    window.fbq('consent','grant');
    window.fbq('set','autoConfig',false,ID);
    window.fbq('init',ID);
    window.fbq('track','PageView');
  }

  function stop(){
    if(!on) return; on=false;
    try{ if(window.fbq) window.fbq('consent','revoke'); }catch(e){}
    sweep(); setTimeout(sweep,1000); setTimeout(sweep,4000);
  }

  try{
    if(!live()) return;
    var kc=window.kempelinConsent;
    if(!kc) return; /* no consent script: stay silent */
    kc.on(function(s){
      if(s.signal){ stop(); return; }
      if(s.ads) start(); else stop();
    });
  }catch(e){}
})();
