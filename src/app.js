import*as E from'./engine.js';
import{LOOKS,ITEMS,SIZES,build,sheets,parseGuests,groups,dateText}from'./designs.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DEF={look:'veil',n1:'',n2:'',date:'',fmt:'us',dateText:'',venue:'',city:'',guests:'',sync:'',maybe:0,extra:'',done:'',paper:'letter',item:'std',it:{
 std:{size:'5x7',title:'Save the date',note:'Formal invitation to follow',photo:0,msg:'We can\u2019t wait to celebrate with you.'},
 welcome:{size:'18x24',t1:'Welcome',t2:'to the wedding of',note:'',photo:0},
 seating:{size:'24x36',title:'Find your seat',sub:'Dinner is served, love is here',mode:'table'},
 tables:{size:'5x7',mode:'num',from:1,to:10,word:'Table',head:0,names:''},
 menu:{size:'5x7',title:'Menu',foot:'Please tell us about any allergies',text:'To start\nBurrata, heirloom tomato and basil oil\n\nMain\nBraised short rib with red wine jus\nWild mushroom risotto\n\nTo finish\nVanilla bean panna cotta with summer berries'},
 place:{size:'tent',font:'script',table:1,only:'all'},
 thanks:{size:'5x7',title:'Thank you',back:1,photo:0,msg:'Thank you for celebrating with us.\nYour love and kindness made our day brighter than we ever imagined.\nWe are so grateful to have you in our lives.'}}};
const KEY='bs-suite-1';let st=merge(DEF,read());
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch{return{};}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch{}}
function merge(a,b){const o=Array.isArray(a)?[]:{};for(const k in a){const v=b&&b[k];o[k]=a[k]&&typeof a[k]==='object'?merge(a[k],v&&typeof v==='object'?v:{}):(v!==undefined&&typeof v!=='object'?v:a[k]);}if(!LOOKS[o.look]&&o.look!==undefined)o.look='veil';if(o.item!==undefined&&!ITEMS[o.item])o.item='std';return o;}
const BS=document.documentElement.dataset.bs||'',LK='bs-suite-live';const NEW=new Set();let LIVE=(()=>{try{return JSON.parse(localStorage.getItem(LK))||null;}catch{return null;}})(),liveErr='';
const tidy=s=>String(s||'').replace(/\s*,\s*/g,' ').replace(/\s+/g,' ').trim(),tno=s=>tidy(s).replace(/^table\s+(?=\d+$)/i,'');
const names=g=>{const m=String(g.nm||'').split('\n').map(tidy).filter(Boolean).slice(0,g.c||1);return m.length?m:[tidy(g.n)].filter(Boolean);};
const coming=()=>((LIVE&&LIVE.g)||[]).filter(g=>g.r==='y'||(st.maybe&&g.r!=='n'));
const lines=()=>coming().flatMap(g=>names(g).map(n=>n+(g.t?', '+tno(g.t):''))).concat(st.extra.split('\n').map(l=>l.trim()).filter(Boolean));
const fresh=()=>{const d=new Set(st.done.split('\n'));return lines().filter(l=>!d.has(l));};
function view(){if(!st.sync)return st;const only=st.item==='place'&&st.it.place.only==='new'&&st.done&&fresh().length;return Object.assign({},st,{guests:(only?fresh():lines()).join('\n')});}
const get=p=>p.split('.').reduce((o,k)=>o[k],st),set=(p,v)=>{const a=p.split('.'),l=a.pop();a.reduce((o,k)=>o[k],st)[l]=v;};
const F=(p,l,o={})=>`<label class="f"><span>${l}</span>${o.area?`<textarea data-p="${p}" rows="${o.area}" maxlength="${o.max||4000}" placeholder="${esc(o.ph||'')}">${esc(get(p))}</textarea>`:`<input data-p="${p}" type="${o.type||'text'}" ${o.type==='number'?'min="1" max="99" inputmode="numeric"':''} maxlength="${o.max||60}" value="${esc(get(p))}" placeholder="${esc(o.ph||'')}">`}${o.hint?`<small>${o.hint}</small>`:''}</label>`;
const Seg=(p,l,opts)=>`<div class="f"><span>${l}</span><div class="seg" role="group" aria-label="${esc(l)}">${opts.map(([v,t])=>`<button type="button" data-s="${p}" data-v="${v}" aria-pressed="${String(get(p))===String(v)}">${t}</button>`).join('')}</div></div>`;
const Tog=(p,l)=>`<label class="tog"><input type="checkbox" data-c="${p}" ${get(p)?'checked':''}><span>${l}</span></label>`;
const photo=k=>`<div class="f"><span>Your photo</span><div class="ph"><label class="b2 sm"><input type="file" accept="image/*" data-photo="${k}" hidden>${E.IMG.own?'Choose another':'Add a photo'}</label>${E.IMG.own?Tog(`it.${k}.photo`,'Use it on this design'):''}</div><small>Optional. It stays on this device and is never uploaded. Add it again if you reload the page.</small></div>`;
const guestBox=()=>st.sync?EX():`<label class="f"><span>Guest list</span><textarea data-p="guests" rows="8" maxlength="40000" placeholder="Olivia Bennett, 4&#10;Noah Carter, Head Table">${esc(st.guests)}</textarea><small>One guest per line: name, then a comma, then the table. The same list makes your seating chart and place cards.</small></label><div class="row"><label class="b2 sm"><input type="file" accept=".csv,.txt,text/csv" data-csv hidden>Import from Both Sides</label></div><small class="hint">In the Both Sides app open Guests and press Export, then choose that file here. Guests who said no are left out.</small><small class="hint"><b>Easier:</b> in Both Sides open Guests and press Signs & cards. After that, new replies arrive here by themselves.</small>`;
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' days ago';};
function liveBox(){const a=(LIVE&&LIVE.g)||[],c=coming(),n=c.flatMap(names).length,no=c.filter(g=>!g.t).length,w=a.filter(g=>!g.r||g.r==='m').length,un=c.filter(g=>(g.c||1)>names(g).length);
 return `<section class="live" id="lv"><div class="lvh"><b><i></i>Connected to Both Sides</b><small>${liveErr||(LIVE?'Updated '+ago(LIVE.at):'Loading\u2026')}</small></div><div class="lvs"><span><b>${n}</b>${n===1?'name':'names'} ready</span><span><b>${w}</b>no final answer</span><span><b>${no}</b>without a table</span></div>
 ${un.length?`<p class="warn">${esc(un.slice(0,3).map(g=>g.n).join(', '))}${un.length>3?` and ${un.length-3} more`:''}: more people are coming than names. Add the names in Both Sides, in the guest\u2019s details.</p>`:''}
 ${c.length?`<ul class="lvn">${c.flatMap(g=>names(g).map(n=>({n,t:g.t,a:g.a||0}))).sort((x,y)=>y.a-x.a||x.n.localeCompare(y.n)).map(x=>`<li><button data-who="${esc(x.n+(x.t?', '+tno(x.t):''))}"><b>${esc(x.n)}</b><span>${x.t?esc(/^\d+$/.test(tno(x.t))?'Table '+tno(x.t):x.t):'No table yet'}</span>${NEW.has(x.n)?'<em>New</em>':''}</button></li>`).join('')}</ul>`:''}<p>When a guest says yes, the name appears here by itself. Tap a name to see the card. Change names and tables in Both Sides.</p>${Tog('maybe','Also show guests who have not said yes yet')}<div class="row"><button class="b2 sm" data-a="refresh">Check now</button><button class="b2 sm" data-a="unlink">Disconnect</button></div></section>`;}
const EX=()=>`${F('extra','People who are not in Both Sides',{area:3,ph:'Maria Lopez, 2\nPhotographer, 9',hint:'Optional. One per line: name, then a comma, then the table.'})}`;
const newBox=()=>{if(!st.sync||!st.done)return'';const k=fresh().length;return k?Seg('it.place.only',`${k} new or changed since you last saved`,[['all','All cards'],['new',`Only the new ${k===1?'one':k}`]]):'<small class="hint">No new cards since you last saved.</small>';};
const FORMS={
 std:()=>F('it.std.title','Heading')+F('it.std.note','Small line')+photo('std')+linkBox(),
 welcome:()=>F('it.welcome.t1','First line')+F('it.welcome.t2','Second line')+F('it.welcome.note','Small line at the bottom',{ph:'Optional, e.g. Ceremony at 4 pm'})+photo('welcome'),
 seating:()=>guestBox()+Seg('it.seating.mode','Order guests',[['table','By table'],['az','A to Z']])+F('it.seating.title','Heading')+F('it.seating.sub','Small line'),
 tables:()=>Seg('it.tables.mode','Cards',[['num','Numbers'],['names','Names']])+(st.it.tables.mode==='num'?`<div class="two">${F('it.tables.from','From',{type:'number'})}${F('it.tables.to','To',{type:'number'})}</div>`+F('it.tables.word','Word above the number')+Tog('it.tables.head','Add a Head Table card'):F('it.tables.names','Table names',{area:6,ph:'Paris\nTokyo\nHavana',hint:'One name per line.'})),
 menu:()=>F('it.menu.text','Your menu',{area:11,hint:'Leave an empty line between courses. The first line of each course is its heading.'})+F('it.menu.title','Heading')+F('it.menu.foot','Small line at the bottom',{max:90}),
 place:()=>guestBox()+`<div id="nb">${newBox()}</div>`+Seg('it.place.font','Lettering',[['script','Script'],['serif','Classic']])+Tog('it.place.table','Show the table'),
 thanks:()=>F('it.thanks.title','Heading')+Tog('it.thanks.back','Print a message on the back')+(st.it.thanks.back?F('it.thanks.msg','Message',{area:6,max:700}):'')+photo('thanks')
};
let link='';
function linkBox(){return`<section class="lk"><h3>Send it as a link</h3><p>Guests tap the envelope, see your names and date, and add the day to their calendar. The link uses the photo of the look you picked.</p>${F('it.std.msg','Message under the date',{max:140})}<button class="b1" data-a="link">Create my link</button><div id="lkr">${link?linkOut():''}</div></section>`;}
function linkOut(){return`<div class="lko"><input readonly value="${esc(link)}" aria-label="Your save the date link"><div class="row"><button class="b2 sm" data-a="copy">Copy</button><button class="b2 sm" data-a="sharelink">Share</button><a class="b2 sm" href="${esc(link)}" target="_blank" rel="noopener">Open</a></div><small>Anyone with the link can see it. If you change your details, create a new link and send that one.</small></div>`;}
function shell(){
  $('#app').innerHTML=`<header><div class="logo"><b>Both Sides</b><span>Wedding Suite</span></div><button class="b2 sm" data-a="copyfile">Save a copy</button><label class="b2 sm"><input type="file" accept=".json" data-open hidden>Open a copy</label></header>
  <nav class="tabs" aria-label="Pieces">${Object.entries(ITEMS).map(([k,v])=>`<button data-i="${k}" aria-pressed="${k===st.item}">${v.n}</button>`).join('')}</nav>
  <main><div class="pv"><div class="stage"><canvas id="cv" role="img"></canvas></div><div class="pg"><button class="b2 sm" data-a="prev" aria-label="Previous page">‹</button><span id="pn"></span><button class="b2 sm" data-a="next" aria-label="Next page">›</button></div><p id="note" role="status"></p></div>
  <div class="side"><div id="lvw"></div><section><h2>Your look</h2><div class="looks">${Object.entries(LOOKS).map(([k,v])=>`<button data-l="${k}" aria-pressed="${k===st.look}"><i style="background-image:url(/f/${k}-s.jpg)"></i><span>${v.n}</span></button>`).join('')}</div></section>
  <details class="sec" id="us" ${st.n1&&st.n2?'':'open'}><summary>Your details</summary><div class="two">${F('n1','First name',{ph:'Emma',max:30})}${F('n2','Second name',{ph:'James',max:30})}</div><div class="two">${F('date','Wedding date',{type:'date'})}${Seg('fmt','Date style',[['us','June 12'],['uk','12 June']])}</div>${F('dateText','Write the date your own way',{ph:'Optional'})}${F('venue','Venue',{ph:'The Glasshouse at Willow Lake'})}${F('city','City',{ph:'Napa Valley, California'})}</details>
  <section class="sec"><h2 id="ih"></h2><div id="form"></div></section>
  <section class="sec"><h2>Print and save</h2><div id="out"></div></section></div></main>`;form();}
const lvw=()=>{const e=$('#lvw');if(e)e.innerHTML=st.sync&&['seating','place'].includes(st.item)?liveBox():'';};
function form(){lvw();$('#ih').textContent=ITEMS[st.item].n;$('#form').innerHTML=FORMS[st.item]();out();}
const small=()=>['card','menu','place'].includes(ITEMS[st.item].size);
function out(){const s=st.it[st.item].size;$('#out').innerHTML=`<label class="f"><span>Size</span><select data-z>${SIZES[ITEMS[st.item].size].map(z=>`<option value="${z[0]}" ${z[0]===s?'selected':''}>${z[1]}</option>`).join('')}</select></label>
 ${small()?Seg('paper','Home printer paper',[['letter','US Letter'],['a4','A4']])+`<button class="b1" data-a="home">Home printer PDF<small id="per"></small></button>`:''}
 <button class="${small()?'b2':'b1'}" data-a="shop">Print shop PDF<small>With bleed and crop marks</small></button>
 <button class="b2" data-a="trim">Exact size PDF<small>No bleed, no marks</small></button>
 <button class="b2" data-a="jpg">Picture for phone (JPG)<small>For messages and social media</small></button>
 <small class="hint">${LOOKS[st.look].dark?'This look has a dark background and uses a lot of ink. A print shop will give the best result.':'For the best result use thick matte paper, 250 gsm or heavier.'}</small>`;per();}
function per(){const p=$('#per');if(!p)return;const r=build(view(),st.item,{limit:1}),s=sheets(r.docs,st.paper);p.textContent=s?`${s.per} per page, with cut marks`:'';}
let page=0,docs=[],raf=0;
function draw(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{let r;try{r=build(view(),st.item);}catch(e){console.error(e);return;}docs=r.docs;page=Math.max(0,Math.min(page,docs.length-1));const c=$('#cv'),d=docs[page],box=$('.stage').getBoundingClientRect(),k=Math.min((box.width-24)/d.w,(box.height-24)/d.h),W=d.w*k,dp=Math.min(3,Math.max(2,devicePixelRatio||1));E.toCanvas(d,W*dp,c);c.style.width=W+'px';c.style.height=d.h*k+'px';c.setAttribute('aria-label',ITEMS[st.item].n+' preview');
  $('.pg').hidden=docs.length<2;$('#pn').textContent=`${page+1} of ${docs.length}`;note(r.info);});}
function note(i){const m=[];const all=[st.n1,st.n2,st.venue,st.city,...(['seating','place'].includes(st.item)?[view().guests]:[]),...Object.values(st.it[st.item]).filter(v=>typeof v==='string')].join('');const bad=E.missing(all.replace(/\s/g,''));
  if(bad.length)m.push(`These characters are not in the print fonts and will be missing: ${bad.slice(0,8).join(' ')}. The suite prints Latin letters, including accents.`);
  if(['seating','place'].includes(st.item)&&!i.count)m.push(st.sync?'No guest has said yes yet. This is a sample.':'Showing sample guests. Add your guest list to see your own.');
  if(st.item==='seating'){if(i.count&&i.noTable)m.push(`${i.noTable} ${i.noTable===1?'guest has':'guests have'} no table yet.`);if(i.full)m.push('This list is too long for this size. Choose a larger one.');else if(i.small)m.push(`Names print at ${i.pt.toFixed(0)} pt. Choose a larger size so guests can read them easily.`);}
  else if(i.small)m.push(st.item==='place'?'One or more long names print very small. Shorten them if you can.':'The text is getting small. Shorten it or choose a larger size.');
  if(st.item==='place'&&i.count)m.push(`${i.count} ${i.count===1?'card':'cards'}`);$('#note').textContent=m.join(' ');}
const file=x=>`${(st.n1||'Emma')}-${(st.n2||'James')}-${st.item}-${st.it[st.item].size}${x}`.replace(/[^\w.-]+/g,'-').toLowerCase();
function give(b,name){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast('Saved: '+name);}
function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',4200);}
const ready=()=>{if(st.n1&&st.n2)return true;$('#us').open=true;document.querySelector('[data-p=n1]').focus();toast('Add your names first');return false;};
const guestsOk=()=>!['seating','place'].includes(st.item)||parseGuests(view().guests).length||(st.sync?toast('No guest has said yes yet'):(document.querySelector('[data-p=guests]').focus(),toast('Add your guest list first')),false);
const printed=()=>{if(st.item!=='place'||!st.sync)return;const only=view().guests.split('\n'),now=new Set(lines());st.done=[...new Set([...st.done.split('\n').filter(l=>now.has(l)),...only])].filter(Boolean).join('\n');st.it.place.only='all';save();const e=$('#nb');if(e)e.innerHTML=newBox();draw();};
function show(l){if(!l||st.item!=='place')return;if(st.it.place.only==='new'&&!view().guests.split('\n').includes(l))st.it.place.only='all';const i=view().guests.split('\n').indexOf(l);if(i>=0)page=i;}
let busy=0;async function pull(say){if(busy)return;busy=1;try{await pull2(say);}finally{busy=0;}}
async function pull2(say){if(!st.sync||!BS)return;const had=new Set(LIVE?coming().flatMap(names):[]),first=!LIVE;try{const r=await fetch(BS+'/api/s/'+st.sync,{cache:'no-store'});if(r.status===404||r.status===410){liveErr=r.status===404?'This link was switched off. Connect again from Both Sides.':'Your plan is no longer online.';}else if(!r.ok)throw 0;else{const j=await r.json();liveErr='';LIVE={at:Date.now(),g:j.g||[]};try{localStorage.setItem(LK,JSON.stringify(LIVE));}catch{}
  const q=j.set||{};let c=0;for(const[k,v]of[['n1',q.p1],['n2',q.p2],['date',q.date],['venue',q.venue]])if(!st[k]&&v){st[k]=String(v).slice(0,60);c=1;const e=document.querySelector(`[data-p=${k}]`);if(e)e.value=st[k];}if(c){save();if(st.n1&&st.n2)$('#us').open=false;}
  const add=coming().sort((x,y)=>(y.a||0)-(x.a||0)).flatMap(names).filter(n=>!had.has(n));if(!first&&add.length){add.forEach(n=>NEW.add(n));show(lines().find(l=>add.some(n=>l===n||l.startsWith(n+', '))));}if(!first&&add.length)toast(add.length===1?add[0]+' is ready':add.length+' new names are ready');else if(say)toast('Up to date');}}catch{liveErr='No connection. Showing the last list.';}
 if(['seating','place'].includes(st.item)){lvw();const n=$('#nb');if(n)n.innerHTML=newBox();}draw();}
function join(){const m=/^#g=([A-Z2-9]{16})$/.exec(location.hash);if(!m)return false;history.replaceState(null,'',location.pathname);if(st.sync!==m[1]){LIVE=null;st.done='';}st.sync=m[1];if(!['seating','place'].includes(st.item))st.item='place';save();return true;}
const A={
 refresh(){return pull(1);},
 unlink(){st.sync='';LIVE=null;st.done='';st.it.place.only='all';try{localStorage.removeItem(LK);}catch{}save();form();draw();toast('Disconnected');},
 prev(){page=(page-1+docs.length)%docs.length;draw();},next(){page=(page+1)%docs.length;draw();},
 async shop(){if(!ready()||!guestsOk())return;const r=build(view(),st.item,{bleed:.125});give(await E.toPDF(r.docs,{marks:1,title:ITEMS[st.item].n}),file('-print-shop.pdf'));printed();},
 async trim(){if(!ready()||!guestsOk())return;give(await E.toPDF(build(view(),st.item).docs,{title:ITEMS[st.item].n}),file('.pdf'));printed();},
 async home(){if(!ready()||!guestsOk())return;let d=build(view(),st.item).docs;
   if(st.item==='thanks'&&d.length===2){const one=sheets([d[0]],st.paper);const p=one.per;d=[...Array(p).fill(d[0]),...Array(p).fill(d[1])];}
   else if(['std','menu'].includes(st.item)&&d.length===1)d=Array(sheets(d,st.paper).per).fill(d[0]);
   const s=sheets(d,st.paper);give(await E.toPDF(s.docs,{title:ITEMS[st.item].n}),file('-'+st.paper+'.pdf'));printed();},
 async jpg(){if(!ready()||!guestsOk())return;const d=docs[page],c=E.toCanvas(d,Math.min(1800,2700*d.w/d.h));const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.93));give(b,file((docs.length>1?'-'+(page+1):'')+'.jpg'));},
 async link(){if(!ready())return;if(!st.date){$('#us').open=true;document.querySelector('[data-p=date]').focus();toast('Add your wedding date first');return;}
   const r=await fetch('/api/link',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({l:st.look,a:st.n1,b:st.n2,d:st.date,t:dateText(st),c:st.city,h:st.it.std.title,n:st.it.std.note,m:st.it.std.msg})}).catch(()=>0);
   if(!r||!r.ok){toast('That did not work. Check your connection and try again.');return;}link=(await r.json()).url;$('#lkr').innerHTML=linkOut();},
 async copy(){try{await navigator.clipboard.writeText(link);toast('Link copied');}catch{$('.lko input').select();}},
 async sharelink(){if(navigator.share)try{await navigator.share({title:'Save the date',text:`Save the date: ${st.n1} & ${st.n2}`,url:link});}catch{}else A.copy();},
 copyfile(){give(new Blob([JSON.stringify(st)],{type:'application/json'}),'my-wedding-suite.json');}
};
function csv(t){const R=[];let r=[],c='',q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++;}else q=false;}else c+=x;}else if(x==='"')q=true;else if(x===','){r.push(c);c='';}else if(x==='\n'){r.push(c);R.push(r);r=[];c='';}else if(x!=='\r')c+=x;}if(c||r.length){r.push(c);R.push(r);}return R;}
export function importGuests(t){const R=csv(t).filter(r=>r.some(c=>c.trim()));if(!R.length)return null;const h=R[0].map(c=>c.trim().toLowerCase()),n=h.findIndex(c=>c==='name'||c==='guest'||c==='guest name'),tb=h.findIndex(c=>c==='table'),rp=h.findIndex(c=>c==='reply'||c==='rsvp');
  const rows=n>=0?R.slice(1):R,ni=n<0?0:n,ti=n<0?1:tb;return rows.filter(r=>!(rp>=0&&/^no$/i.test((r[rp]||'').trim()))).map(r=>{const a=(r[ni]||'').trim().replace(/^'(?=[=+@-])/,'').replace(/\s*,\s*/g,' '),b=(ti>=0?r[ti]||'':'').trim().replace(/,/g,' ').replace(/^table\s+(?=\d+$)/i,'');return a?a+(b?', '+b:''):'';}).filter(Boolean).join('\n');}
function on(){
 const a=$('#app');
 a.addEventListener('input',e=>{const p=e.target.dataset.p;if(!p)return;let v=e.target.value;if(e.target.type==='number')v=Math.max(1,Math.min(99,parseInt(v,10)||1));set(p,v);link='';const k=$('#lkr');if(k)k.innerHTML='';save();draw();});
 a.addEventListener('change',async e=>{const t=e.target,d=t.dataset;
  if(d.c){set(d.c,t.checked?1:0);save();if(d.c==='it.thanks.back'||d.c==='maybe')form();draw();}
  else if('z'in d){st.it[st.item].size=t.value;save();out();draw();}
  else if(d.photo&&t.files[0]){try{await E.userImg(t.files[0]);st.it[d.photo].photo=1;save();form();draw();}catch{toast('This picture could not be opened. Try a JPG or PNG.');}}
  else if('csv'in d&&t.files[0]){const g=importGuests(await t.files[0].text());if(g){st.guests=g;save();form();draw();toast(parseGuests(g).length+' guests imported');}else toast('No guests found in this file');}
  else if('open'in d&&t.files[0]){try{st=merge(DEF,JSON.parse(await t.files[0].text()));save();shell();draw();toast('Your copy is open');}catch{toast('This is not a Wedding Suite copy');}}});
 a.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.who){if(st.item!=='place'){st.item='place';save();document.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==='place'));form();}show(d.who);draw();$('.pv').scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(d.i){st.item=d.i;page=0;save();document.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',b===t));t.scrollIntoView({inline:'center',block:'nearest'});form();draw();}
  else if(d.l){st.look=d.l;link='';save();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b===t));theme();form();draw();}
  else if(d.s){set(d.s,d.v);link='';save();if(d.s==='it.tables.mode')form();else{t.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t));if(d.s==='paper')per();}draw();}
  else if(d.a){t.disabled=true;Promise.resolve(A[d.a]()).catch(x=>{console.error(x);toast('Something went wrong. Please try again.');}).finally(()=>{t.disabled=false;});}});
 addEventListener('resize',draw);
}
const theme=()=>{document.documentElement.style.setProperty('--c',LOOKS[st.look].ui);};
(async()=>{theme();try{await E.load('/f/');await Promise.all([E.loadImg('marble','/f/marble.jpg'),E.loadImg('velvettex','/f/velvettex.jpg')]);}catch(e){$('#app').innerHTML='<p class="boot">The suite could not load. Check your connection and reload the page.</p>';return;}const nj=join();shell();on();draw();if(st.sync)pull(nj&&0);setInterval(()=>{if(!document.hidden)pull();},12e3);for(const ev of['pageshow','focus','online'])addEventListener(ev,()=>pull());document.addEventListener('visibilitychange',()=>{if(!document.hidden)pull();});addEventListener('hashchange',()=>{if(join()){shell();draw();pull();}});window.__ws={E,build,sheets,get st(){return st;}};})();
