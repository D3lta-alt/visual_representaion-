import {esc} from './i18n.js';
export function renderServices(el,list,lang,limit){const s=[...list].sort((a,b)=>a.order-b.order).slice(0,limit||list.length);
el.innerHTML=s.map(x=>'<button type="button" class="card water" data-id="'+esc(x.id)+'">'+esc(x.title[lang])+'<span class="sub">'+esc(x.badge[lang])+'</span></button>').join('')}
