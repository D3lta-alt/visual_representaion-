import {t,getLang} from './i18n.js';
const ROOT=new URL('../../',import.meta.url).href;
/* Keywords in English, Nepali and Roman Nepali. Specific services come first, "online forms" last. */
const SV=[['police-report',/police|clearance|prahari|प्रहरी/i],['notary-translation',/notary|translat|anuwad|नोटरी|अनुवाद/i],['photo-frame',/photo|frame|studio|फोटो|फ्रेम/i],['labour-permit',/labou?r|shram|permit|श्रम/i],['document-scanning',/scan|स्क्यान/i],['cv-europass',/\bcv\b|europass|biodata|bio data|resume|बायोडाटा|सीभी/i],['ward-documents',/\bward\b|sifaris|sifarish|recommendation|\bnata\b|वडा|सिफारिस|नाता/i],['typing',/typing|\btype\b|टाइप/i],['printing',/print|photocopy|प्रिन्ट|प्रिन्टिङ/i],['online-forms',/form|online|lok ?sewa|licen[cs]e|national id|फाराम|फारम|अनलाइन|लोक ?सेवा/i]];
const TP=[['hours',/hour|open|clos|khul|kati ?baje|baje|samay|\btime\b|खुल|बजे|समय|बन्द|कहिले/i],['where',/where|location|address|map|kaha|kahan|thau|ठेगाना|कहाँ|नक्सा/i],['contact',/phone|call|number|whatsapp|email|contact|sampark|नम्बर|सम्पर्क|फोन|इमेल/i],['list',/service|offer|what do you|sewa|सेवा|के के/i]];
const risky=s=>/\b[A-Za-z]{1,2}\s?\d{7,8}\b/.test(s)||/(\d[\s-]?){11,}/.test(s.replace(/(\+?977[\s-]?)?9[78]\d{8}/g,''));
let c,cfg,hist=[],busy=false,box,msgs,inp;
function contactActs(msg){const b=c.biz;return[{label:t('wa'),href:'https://wa.me/'+b.whatsappDigits+'?text='+encodeURIComponent(msg||t('wahello')),ext:1},{label:t('call'),href:'tel:'+b.phone.replace(/[^+\d]/g,'')},{label:t('email'),href:'mailto:'+b.email}]}
function answer(q){const l=getLang(),b=c.biz;
  if(/^\s*(hi|hello|hey|namaste|namaskar|नमस्ते|नमस्कार)\b/i.test(q))return{text:t('chat.hello2'),acts:[]};
  const sv=SV.find(x=>x[1].test(q)),s=sv&&c.svc.find(x=>x.id===sv[0]);
  if(s){const d=s.sections.find(x=>x.id==='documents'||x.id==='requirements'),tm=s.sections.find(x=>x.id==='time');
    return{text:s.title[l]+': '+s.intro[l]+(d?'\n\n'+d.title[l]+': '+d.items[l].join(' '):'')+(tm?'\n\n'+tm.title[l]+': '+tm.items[l].join(' '):''),acts:[{label:t('chat.details'),fn:()=>c.show(s.id)}].concat(contactActs(t('wahello')+' '+s.title[l]))}}
  const tp=(TP.find(x=>x[1].test(q))||[])[0];
  if(tp==='hours')return{text:b.hours.text[l]+'. '+t('chat.closedon')+' '+c.closed.weeklyClosed.map(d=>t('days')[d]).join(', ')+(l==='ne'?'।':'.'),acts:[{label:t('chat.calendar'),href:ROOT+'contact.html'}]};
  if(tp==='where')return{text:b.address[l],acts:[{label:t('chat.map'),href:b.mapUrl,ext:1}]};
  if(tp==='contact')return{text:b.phone+'\n'+b.email,acts:contactActs()};
  if(tp==='list')return{text:t('chat.listlead')+' '+[...c.svc].sort((a,z)=>a.order-z.order).map(x=>x.title[l]).join(', ')+'. '+t('chat.listtail'),acts:[]};
  return{text:t('chat.unknown'),acts:contactActs()}}
function add(who,text,acts){const m=document.createElement('div');m.className='msg '+who;const p=document.createElement('p');p.textContent=text;m.appendChild(p);m.acts=document.createElement('div');m.acts.className='actions';m.appendChild(m.acts);msgs.appendChild(m);fillActs(m,acts);msgs.scrollTop=msgs.scrollHeight;return m}
function fillActs(m,acts){m.acts.innerHTML='';(acts||[]).forEach(a=>{const e=document.createElement(a.href?'a':'button');e.className='btn water';e.textContent=a.label;if(a.href){e.href=a.href;if(a.ext){e.target='_blank';e.rel='noopener'}}else{e.type='button';e.onclick=a.fn}m.acts.appendChild(e)})}
async function send(text){if(busy)return;text=text.trim().slice(0,cfg.maxLength||400);if(!text)return;add('me',text);inp.value='';
  if(risky(text)){add('bot',t('chat.risky'));return}
  hist.push({role:'user',content:text});busy=true;const w=add('bot','...');let r=null,failed=false;
  if(cfg.endpoint){try{const res=await fetch(cfg.endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:hist.slice(-6)}),signal:AbortSignal.timeout(cfg.timeoutMs||20000)});if(!res.ok)throw new Error('x');r=(await res.json()).reply}catch(e){failed=true}}
  if(r){w.querySelector('p').textContent=r;hist.push({role:'assistant',content:r})}else{const a=answer(text);w.querySelector('p').textContent=(failed?t('chat.rest')+'\n\n':'')+a.text;fillActs(w,a.acts);hist.push({role:'assistant',content:a.text})}
  msgs.scrollTop=msgs.scrollHeight;busy=false}
export function initChat(ctx){c=ctx;cfg=ctx.cfg||{};const r=document.createElement('div');
r.innerHTML='<button type="button" class="btn gold water chatb" id="cb" aria-expanded="false" aria-controls="cp" data-i18n="chat.open"></button><section class="chat" id="cp" role="dialog" aria-label="Assistant" hidden><div class="chathead"><strong data-i18n="chat.title"></strong><button type="button" class="chx" id="cx2" data-i18n-aria="chat.close">&times;</button></div><div class="msgs" id="cm" aria-live="polite"></div><div class="chips"><button type="button" class="chip" data-q="chat.q1"></button><button type="button" class="chip" data-q="chat.q2"></button><button type="button" class="chip" data-q="chat.q3"></button></div><form class="cform" id="cf"><input id="ci" type="text" maxlength="400" autocomplete="off" data-i18n-ph="chat.ph"><button type="submit" class="btn gold water" data-i18n="chat.send"></button></form><p class="cnote" data-i18n="chat.notice"></p></section>';
document.body.appendChild(r);box=r.querySelector('#cp');msgs=r.querySelector('#cm');inp=r.querySelector('#ci');
const tog=o=>{box.hidden=!o;r.querySelector('#cb').setAttribute('aria-expanded',String(o));if(o){if(!msgs.children.length)add('bot',t('chat.hello'));inp.focus()}else r.querySelector('#cb').focus()};
r.querySelector('#cb').onclick=()=>tog(box.hidden);r.querySelector('#cx2').onclick=()=>tog(false);
box.addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
r.querySelector('#cf').onsubmit=e=>{e.preventDefault();send(inp.value)};
r.querySelectorAll('.chip').forEach(b=>b.onclick=()=>send(t(b.dataset.q)))}
