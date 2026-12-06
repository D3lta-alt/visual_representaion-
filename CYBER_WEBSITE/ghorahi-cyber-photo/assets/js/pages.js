import {t,esc} from './i18n.js';
export function renderFaq(el,faq,lang){el.innerHTML=faq.map(f=>'<details class="qa"><summary class="water">'+esc(f.q[lang])+'</summary><p>'+esc(f.a[lang])+'</p></details>').join('')}
export function renderLegal(el,legal,lang){const d=legal[el.dataset.doc];if(!d)return;document.title=d.title[lang]+' - '+document.title.split(' - ').pop();
el.innerHTML='<h1 style="font-size:clamp(30px,5vw,44px);margin-bottom:8px">'+esc(d.title[lang])+'</h1><p class="sub" style="margin:0 0 24px">'+esc(d.updated[lang])+'</p>'+d.sections.map(s=>'<h2 style="font-size:22px;margin:26px 0 8px">'+esc(s.h[lang])+'</h2>'+s.p[lang].map(x=>'<p>'+esc(x)+'</p>').join('')).join('')}
