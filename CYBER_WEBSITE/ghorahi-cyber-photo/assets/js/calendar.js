import {t,esc} from './i18n.js';
import {FIRST,LAST,inRange,monthLen,bsToAd,adToBs} from './bs-dates.js';
const BSM={en:['Baisakh','Jestha','Asar','Shrawan','Bhadra','Aswin','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra'],ne:['बैशाख','जेठ','असार','श्रावण','भाद्र','आश्विन','कार्तिक','मङ्सिर','पौष','माघ','फागुन','चैत']};
const ADM=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const num=(n,l)=>l==='ne'?String(n).replace(/\d/g,d=>'०१२३४५६७८९'[d]):String(n);
let view=null;
function today(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu'}).format(new Date()).split('-').map(Number);return adToBs(p[0],p[1],p[2])}
const key=(y,m,d)=>y*10000+m*100+d;
function specials(c){const o={};(c.specialDates||[]).forEach(s=>{const p=String(s.bs).split('-').map(Number);if(p.length===3)o[key(p[0],p[1],p[2])]=s.note||{}});return o}
export function renderCalendar(el,closed,lang){
const td=today(),sp=specials(closed),wk=closed.weeklyClosed||[];
if(!view)view=td?{y:td.y,m:td.m}:{y:LAST,m:12};
const {y,m}=view,first=bsToAd(y,m,1),start=first.getUTCDay(),len=monthLen(y,m),last=bsToAd(y,m,len);
const isClosed=(d,wd)=>wk.includes(wd)||sp[key(y,m,d)]!==undefined;
const days=t('dayshort');let cells='',list='';
for(let i=0;i<start;i++)cells+='<td></td>';
for(let d=1;d<=len;d++){const wd=(start+d-1)%7,ad=new Date(first.getTime()+(d-1)*864e5),cl=isClosed(d,wd),isT=td&&td.y===y&&td.m===m&&td.d===d;
const adtxt=ad.getUTCDate()===1?ADM[ad.getUTCMonth()]+' 1':ad.getUTCDate();
if(wd===0&&d>1)cells+='</tr><tr>';if(wd===0&&d===1)cells+='';
cells+='<td class="cd'+(cl?' closed':'')+(isT?' today':'')+'"'+(isT?' aria-current="date"':'')+'><span class="bsd">'+num(d,lang)+'</span><span class="ad">'+adtxt+'</span>'+(cl?'<span class="lbl">'+t('cal.closed')+'</span>':'')+'</td>';
const note=sp[key(y,m,d)];if(note)list+='<li><b>'+num(d,lang)+' '+BSM[lang][m-1]+'</b> ('+ad.getUTCDate()+' '+ADM[ad.getUTCMonth()]+')'+(note[lang]?': '+esc(note[lang]):'')+'</li>'}
const adr=ADM[first.getUTCMonth()]+(first.getUTCMonth()!==last.getUTCMonth()?' / '+ADM[last.getUTCMonth()]:'')+' '+last.getUTCFullYear();
const prevOk=y>FIRST||m>1,nextOk=y<LAST||m<12,names=wk.map(w=>t('days')[w]).join(', ');
const status=td?(isClosed(td.d,(bsToAd(td.y,td.m,td.d).getUTCDay()))?t('cal.todayclosed'):t('cal.todayopen')):'';
el.innerHTML='<p class="calstat">'+status+'</p><div class="cal"><div class="calhead"><div><h3>'+BSM[lang][m-1]+' '+num(y,lang)+'</h3><span class="sub">'+adr+'</span></div><div class="calnav"><button type="button" class="btn gold water" data-cal="today">'+t('cal.today')+'</button><button type="button" class="btn water" data-cal="prev" aria-label="'+t('cal.prev')+'"'+(prevOk?'':' disabled')+'>&lsaquo;</button><button type="button" class="btn water" data-cal="next" aria-label="'+t('cal.next')+'"'+(nextOk?'':' disabled')+'>&rsaquo;</button></div></div>'+
'<table><thead><tr>'+days.map((d,i)=>'<th scope="col"'+(wk.includes(i)?' class="closed"':'')+'>'+d+'</th>').join('')+'</tr></thead><tbody><tr>'+cells+'</tr></tbody></table></div>'+
'<ul class="legend"><li><i class="sw closed"></i>'+t('cal.closed')+'</li><li><i class="sw today"></i>'+t('cal.todaylabel')+'</li></ul>'+
'<p class="calnote">'+(names?t('every').replace('{d}',names)+(lang==='ne'?'।':'.'):'')+'</p>'+(list?'<h3 class="calh">'+t('cal.special')+'</h3><ul class="speclist">'+list+'</ul>':'');
el.querySelectorAll('[data-cal]').forEach(b=>b.onclick=()=>{const a=b.dataset.cal;if(a==='today'){const n=today();view=n?{y:n.y,m:n.m}:view}else{let ny=y,nm=m+(a==='next'?1:-1);if(nm>12){nm=1;ny++}if(nm<1){nm=12;ny--}if(inRange(ny))view={y:ny,m:nm}}renderCalendar(el,closed,lang)})}
