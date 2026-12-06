import {t,esc} from './i18n.js';
import {actionButtons} from './contact.js';
let ov,dlg,last=null,open=false;
function build(){ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="pop"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="pt" tabindex="-1"></div><button type="button" class="x" aria-label="Close">&times;</button></div>';document.body.appendChild(ov);dlg=ov.querySelector('.dlg');
ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.x'))closePopup()});
ov.addEventListener('touchmove',e=>{const d=e.target.closest('.dlg');if(!d||d.scrollHeight<=d.clientHeight)e.preventDefault()},{passive:false});
document.addEventListener('keydown',e=>{if(!open)return;if(e.key==='Escape')closePopup();if(e.key==='Tab'){const f=[...ov.querySelectorAll('a,button')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}})}
export function isOpen(){return open}
export function openService(s,lang,biz){if(!ov)build();last=document.activeElement;const li=a=>'<ul>'+a.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
const sec=s.sections.map(x=>'<h3>'+esc(x.title[lang])+'</h3>'+li(x.items[lang])).join('');
dlg.innerHTML='<h2 id="pt">'+esc(s.title[lang])+'</h2><p>'+esc(s.intro[lang])+'</p>'+sec+(s.note?'<p class="note">'+esc(s.note[lang])+'</p>':'')+'<h3>'+t('popup.contact')+'</h3><div class="actions">'+actionButtons(biz,t('wahello')+' '+s.title[lang])+'</div>';
ov.querySelector('.x').setAttribute('aria-label',t('popup.close'));ov.classList.add('on');open=true;document.documentElement.classList.add('lock');dlg.scrollTop=0;dlg.focus();
if(location.hash!=='#'+s.id)history.replaceState(null,'','#'+s.id)}
export function closePopup(){if(!open)return;ov.classList.remove('on');open=false;document.documentElement.classList.remove('lock');history.replaceState(null,'',location.pathname+location.search);if(last&&last.focus)last.focus()}
