/* Chat proxy for the Ghorahi Cyber and Photo website. Runs on Cloudflare Workers.
   The AI key (if any) lives only here as a secret, never in the website. */
import SYSTEM from './system-prompt.md';
const json=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...h}});
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let KB={t:0,text:''};

/* Builds the shop knowledge from the website's own data files, so editing services.json updates the chat. */
async function knowledge(env){
  if(KB.text&&Date.now()-KB.t<6e5)return KB.text;
  const base=String(env.SITE_URL).replace(/\/$/,'');
  const get=n=>fetch(base+'/data/'+n+'.json',{cf:{cacheTtl:300}}).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
  const [b,s,c]=await Promise.all([get('business'),get('services'),get('closed-days')]);
  let t='Shop: '+b.name+'. Address: '+b.address.en+'. Phone and WhatsApp: '+b.phone+'. Email: '+b.email+'. Opening hours: '+b.hours.text.en+'.\n';
  t+='Closed every: '+(c.weeklyClosed||[]).map(d=>DAYS[d]).join(', ')+'.\n';
  (c.specialDates||[]).forEach(x=>{t+='Also closed on '+x.bs+' (Nepali BS date)'+(x.note&&x.note.en?': '+x.note.en:'')+'.\n'});
  t+='\nSERVICES (Nepali names in square brackets):\n';
  s.services.forEach(v=>{t+='\n* '+v.title.en+' ['+v.title.ne+']: '+v.intro.en+'\n';v.sections.forEach(x=>{t+='  '+x.title.en+': '+x.items.en.join(' ')+'\n'});if(v.note)t+='  Note: '+v.note.en+'\n'});
  KB={t:Date.now(),text:t};return t;
}

/* Daily limits per visitor and overall. Needs the optional LIMITS KV binding; skipped if it is not set. */
async function limited(env,req){
  if(!env.LIMITS)return false;
  const day=new Date().toISOString().slice(0,10),ip=req.headers.get('cf-connecting-ip')||'x';
  const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip+day)))].slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('');
  const bump=async(k,max)=>{const n=+(await env.LIMITS.get(k)||0);if(n>=max)return true;await env.LIMITS.put(k,String(n+1),{expirationTtl:172800});return false};
  return (await bump('g:'+day,+env.GLOBAL_DAILY||400))||(await bump('i:'+h,+env.IP_DAILY||40));
}

function clean(m){
  if(!Array.isArray(m))return [];
  const a=m.slice(-8).filter(x=>x&&(x.role==='user'||x.role==='assistant')&&typeof x.content==='string').map(x=>({role:x.role,content:x.content.slice(0,500)}));
  while(a.length&&a[0].role!=='user')a.shift();
  return a;
}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);

/* PROVIDER = cloudflare (default, free daily allowance) | gemini | claude */
async function ask(env,system,m){
  const p=String(env.PROVIDER||'cloudflare').toLowerCase();
  if(p==='gemini'){
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+(env.GEMINI_MODEL||'gemini-flash-lite-latest')+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:m.map(x=>({role:x.role==='user'?'user':'model',parts:[{text:x.content}]})),generationConfig:{maxOutputTokens:400}}),signal:AbortSignal.timeout(18000)});
    if(!r.ok)throw new Error('gemini '+r.status);
    const d=await r.json();return (d.candidates?.[0]?.content?.parts||[]).map(x=>x.text||'').join('');
  }
  if(p==='claude'){
    const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:env.CLAUDE_MODEL||'claude-haiku-5-5',max_tokens:400,system,messages:m}),signal:AbortSignal.timeout(18000)});
    if(!r.ok)throw new Error('claude '+r.status);
    const d=await r.json();return (d.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('');
  }
  const r=await env.AI.run(env.CF_MODEL||'@cf/google/gemma-4-26b-a4b-it',{messages:[{role:'system',content:system},...m],max_tokens:400});
  return r.response??r.choices?.[0]?.message?.content??'';
}

export default {
  async fetch(req,env){
    const o=req.headers.get('origin')||'',ok=String(env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
    const cors=ok.includes(o)?{'access-control-allow-origin':o,'vary':'origin','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'}:{};
    if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(req.method!=='POST'||!ok.includes(o))return json({error:'forbidden'},403,cors);
    let body;
    try{const raw=await req.text();if(raw.length>6000)return json({error:'too_big'},413,cors);body=JSON.parse(raw)}catch(e){return json({error:'bad_request'},400,cors)}
    const msgs=clean(body.messages);
    if(!msgs.length||msgs[msgs.length-1].role!=='user')return json({error:'bad_request'},400,cors);
    if(await limited(env,req))return json({error:'limit'},429,cors);
    try{
      const system=SYSTEM.replace('{{KNOWLEDGE}}',await knowledge(env));
      let r=await withTimeout(ask(env,system,msgs),20000);
      r=String(r||'').replace(/<think>[\s\S]*?<\/think>/g,'').trim().slice(0,1200);
      if(!r)throw new Error('empty');
      return json({reply:r},200,cors);
    }catch(e){return json({error:'unavailable'},503,cors)}
  }
};
