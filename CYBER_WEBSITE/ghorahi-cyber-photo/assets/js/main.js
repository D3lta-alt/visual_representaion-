import {getLang,setLang,loadStrings,t,applyStatic,esc} from './i18n.js';
import {initTheme,isDark,toggleTheme} from './theme.js';
import {renderServices} from './services.js';
import {openService,closePopup,isOpen} from './popup.js';
import {renderContact,actionButtons} from './contact.js';
import {renderCalendar} from './calendar.js';
import {renderFaq,renderLegal} from './pages.js';
import {initChat} from './chat.js';
const j=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
const $=s=>document.querySelector(s);
const ROOT=new URL('../../',import.meta.url).href;
let biz,svc,closed,faq,legal,cfg,cur=null;
function chrome(){const p=(location.pathname.split('/').pop()||'index').replace(/\.html$/,''),nav=[['index.html','nav.home'],['services.html','nav.services'],['contact.html','nav.contact'],['faq.html','nav.faq']];
$('#site-header').innerHTML='<a class="skip" href="#main" data-i18n="skip"></a><header class="top"><div class="w bar"><a class="brand" href="'+ROOT+'index.html"><span class="mark" aria-hidden="true">GC</span><span>'+esc(biz.name)+'</span></a><nav aria-label="Main">'+nav.map(n=>'<a class="nl water" href="'+ROOT+n[0]+'"'+(p===n[0].replace('.html','')?' aria-current="page"':'')+' data-i18n="'+n[1]+'"></a>').join('')+'<button type="button" id="theme" class="btn ghost water"></button><button type="button" id="lang" class="btn ghost water">EN | नेपाली</button></nav></div></header>';
$('#site-footer').innerHTML='<footer class="foot"><div class="w"><span>'+esc(biz.phone)+'</span><span>'+esc(biz.email)+'</span><nav aria-label="Legal"><a class="water" href="'+ROOT+'privacy.html" data-i18n="foot.privacy"></a><a class="water" href="'+ROOT+'terms.html" data-i18n="foot.terms"></a></nav><span data-i18n="footer"></span></div></footer>';
$('#theme').onclick=()=>{toggleTheme();label()};$('#lang').onclick=async()=>{await setLang(getLang()==='en'?'ne':'en');fill()}}
function label(){$('#theme').textContent=t(isDark()?'theme.light':'theme.dark')}
function fill(){applyStatic();label();const l=getLang(),g=$('#grid');if(g)renderServices(g,svc,l,+g.dataset.limit||0);const a=$('#actions');if(a)a.innerHTML=actionButtons(biz);const c=$('#contact');if(c)renderContact(c,biz,closed,l);const q=$('#faq');if(q)renderFaq(q,faq,l);const lg=$('#legal');if(lg)renderLegal(lg,legal,l);const k=$('#calendar');if(k)renderCalendar(k,closed,l);const h=$('#hours');if(h)h.textContent=biz.hours.text[l];if(cur&&isOpen())openService(cur,l,biz)}
function show(id){const s=svc.find(x=>x.id===id);if(s){cur=s;openService(s,getLang(),biz)}}
async function boot(){initTheme();await loadStrings();[biz,svc,closed,faq,legal,cfg]=await Promise.all([j(ROOT+'data/business.json'),j(ROOT+'data/services.json').then(d=>d.services),j(ROOT+'data/closed-days.json'),$('#faq')?j(ROOT+'data/faq.json').then(d=>d.faq):null,$('#legal')?j(ROOT+'data/legal.json'):null,j(ROOT+'data/chat.json').catch(()=>({}))]);chrome();initChat({biz,svc,closed,cfg,show});fill();
document.addEventListener('click',e=>{const c=e.target.closest('.card[data-id]');if(c)show(c.dataset.id)});
document.addEventListener('pointerdown',e=>{const w=e.target.closest('.water');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=w.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';w.appendChild(s);setTimeout(()=>s.remove(),750)});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id)show(id);else closePopup()});
if(location.hash)show(location.hash.slice(1))}
boot().catch(()=>{document.body.insertAdjacentHTML('afterbegin','<p style="padding:16px">Could not load site data. Open this site through a web server, not by double-clicking the file.</p>')});
