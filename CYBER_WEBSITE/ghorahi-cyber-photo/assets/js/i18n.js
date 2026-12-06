let S={},lang='en';
try{lang=localStorage.getItem('lang')||'en'}catch(e){}
export const getLang=()=>lang;
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export async function loadStrings(){S=await (await fetch(new URL('../../i18n/'+lang+'.json',import.meta.url))).json()}
export async function setLang(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}await loadStrings();applyStatic()}
export const t=k=>{const v=k.split('.').reduce((o,p)=>o&&o[p],S);return v===undefined?k:v};
export function applyStatic(root=document){document.documentElement.lang=lang==='ne'?'ne':'en';root.querySelectorAll('[data-i18n]').forEach(e=>{e.textContent=t(e.dataset.i18n)});root.querySelectorAll('[data-i18n-ph]').forEach(e=>{e.placeholder=t(e.dataset.i18nPh)});root.querySelectorAll('[data-i18n-aria]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.i18nAria))})}
