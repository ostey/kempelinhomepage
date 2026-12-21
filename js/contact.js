import {$} from './util.js';
import {PHONE,MAIL} from '../content/contact.js';

/* Email address, put together in the browser: the English Inquiry button (mailto link) and the footer.
   The Korean Inquiry button is a fixed Kakao Channel link. The phone number is no longer shown on the site. */
export var TEL='tel:'+PHONE.join('');
var mailAddr=MAIL[0]+'@'+MAIL[1];
var num=$('#phoneNum'), btn=$('#phone');
if(num&&!num.textContent) num.textContent=mailAddr;
if(btn&&!btn.getAttribute('href')) btn.setAttribute('href','mailto:'+mailAddr);
['#mail'].forEach(function(sel){
  var el=$(sel); if(!el) return;
  var addr=MAIL[0]+'@'+MAIL[1], a=document.createElement('a');
  a.href='mailto:'+addr; a.textContent=addr; el.appendChild(a);
});
