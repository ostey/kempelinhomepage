/* Document pages (privacy, terms, security, support, Amazon software): puts the email address together in the browser,
   like js/contact.js does on the start page, so it does not appear as plain text in the HTML. */
import {MAIL} from '../content/contact.js';

var addr=MAIL[0]+'@'+MAIL[1];
Array.prototype.forEach.call(document.querySelectorAll('[data-mail]'),function(el){
  var a=document.createElement('a');
  a.href='mailto:'+addr;
  a.textContent=addr;
  el.appendChild(a);
});
