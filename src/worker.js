const T={js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',html:'text/html; charset=utf-8',jpg:'image/jpeg',png:'image/png',ttf:'font/ttf'};
const AP=e=>e.APP||'https://bothsides.resetroutines.workers.dev';
const CSP="default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
const LK=['veil','arch','dance','hands','velvet'];
const te=new TextEncoder(),h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),cl=(s,n)=>String(s==null?'':s).replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);
const b64=u=>{let s='';new Uint8Array(u).forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'');};
async function mac(env,s){const k=await crypto.subtle.importKey('raw',te.encode(env.KEY),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64((await crypto.subtle.sign('HMAC',k,te.encode(s))).slice(0,15));}
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function file(env,n){const r=await fetch(env.BASE+n,{cf:{cacheTtl:2592000,cacheEverything:true}});return r.ok?r:null;}
const hd=(t,c)=>({'content-type':t,'cache-control':c,'content-security-policy':CSP,'x-content-type-options':'nosniff','referrer-policy':'no-referrer'});
async function inside(req,env){const m=/(?:^|;\s*)ws=([\w-]+)/.exec(req.headers.get('cookie')||'');return !!m&&m[1]===await mac(env,'suite:'+norm(env.CODE));}
const J=(o,s,x)=>new Response(JSON.stringify(o),{status:s||200,headers:Object.assign({'content-type':'application/json','cache-control':'no-store'},x||{})});
export default{async fetch(req,env){const u=new URL(req.url),p=u.pathname,m=req.method;try{
 if(p==='/api/open'&&m==='POST'){const b=JSON.parse((await req.text()).slice(0,500)||'{}');if(!env.CODE||norm(b.c)!==norm(env.CODE))return J({e:'code'},403);return J({ok:1},200,{'set-cookie':'ws='+await mac(env,'suite:'+norm(env.CODE))+'; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax'});}
 if(p==='/api/link'&&m==='POST'){if(!await inside(req,env))return J({e:'auth'},401);const b=JSON.parse((await req.text()).slice(0,4000)||'{}');if(!/^\d{4}-\d\d-\d\d$/.test(b.d)||!cl(b.a,30)||!cl(b.b,30))return J({e:'bad'},400);
  const d=b64(te.encode(JSON.stringify([LK.includes(b.l)?b.l:'veil',cl(b.a,30),cl(b.b,30),b.d,cl(b.t,60),cl(b.c,60),cl(b.h,60),cl(b.n,60),cl(b.m,140)])));return J({url:u.origin+'/s/'+d+'.'+await mac(env,'s:'+d)});}
 let q=/^\/s\/([\w-]{20,2400})\.([\w-]{20})$/.exec(p);if(q){if(q[2]!==await mac(env,'s:'+q[1]))return new Response('Not found',{status:404});
  const v=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(q[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))),[l,a,b,d,t,c,hh,n,msg]=v,r=await file(env,'std.html');if(!r)return new Response('Please try again',{status:502});
  const M={T:h(hh+': '+a+' & '+b),D:h(t+(c?' · '+c:'')),O:u.origin,L:l,A:h(a),B:h(b),I:h([...a][0]+[...b][0]),H:h(hh),DT:h(t),C:h(c),M:h(msg),N:h(n),J:JSON.stringify({a,b,d,c}).replace(/</g,'\\u003c')};
  return new Response((await r.text()).replace(/__([A-Z]+)__/g,(x,k)=>k in M?M[k]:x),{headers:hd(T.html,'public, max-age=300')});}
 if(p==='/'){const r=await file(env,await inside(req,env)?'app.html':'gate.html');return r?new Response((await r.text()).replace('__BS__',AP(env)),{headers:Object.assign(hd(T.html,'no-store'),{'content-security-policy':CSP.replace("connect-src 'self'","connect-src 'self' "+AP(env))})}):new Response('Please try again',{status:502});}
 if(p==='/app.js'){if(!await inside(req,env))return new Response('',{status:401});const r=await file(env,'app.js');return r?new Response(r.body,{headers:hd(T.js,'private, no-cache')}):new Response('',{status:502});}
 q=/^\/f\/([a-z0-9-]{1,40}\.(js|css|jpg|png|ttf))$/.exec(p);if(q&&q[1]!=='app.js'){const r=await file(env,q[1]);if(r)return new Response(r.body,{headers:hd(T[q[2]],/js|css/.test(q[2])?'public, max-age=300':'public, max-age=604800')});}
 return new Response('Not found',{status:404});}catch(e){return J({e:'server'},500);}}};
