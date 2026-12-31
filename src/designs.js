import{Doc,tw,wrap,IMG,ell}from'./engine.js';
export const LOOKS={
 veil:{n:'Under the Veil',bg:'#fbf8f3',tex:'marble',ink:'#3b312a',soft:'#6d5d4e',acc:'#94693a',gold:['#83602c','#a17836','#c39a58','#93692f'],ui:'#3b312a'},
 arch:{n:'Golden Hour',bg:'#f6ecdc',ink:'#4b3320',soft:'#76593b',acc:'#945f29',gold:['#83501d','#a86f2a','#cd9850','#985f25'],ui:'#6b4523'},
 dance:{n:'Ballroom',bg:'#14110d',ink:'#f3e8d2',soft:'#d3bf98',acc:'#dcae5a',gold:['#a87a30','#dcae5a','#f7e6b4','#c4923f'],ui:'#1b1510',dark:1},
 hands:{n:'White Roses',bg:'#fcfbf8',ink:'#39404e',soft:'#626b7c',acc:'#8a6a4c',gold:['#836343','#9f7c55','#bf9b74','#90704c'],ui:'#39404e'},
 velvet:{n:'Red Velvet',bg:'#4a0a1b',tex:'velvettex',ink:'#f8ebdc',soft:'#e8cfae',acc:'#e0b568',gold:['#b98a3c','#e0b568','#fbebbd','#cf9f4f'],ui:'#570c20',dark:1}
};
const IN=72;
const mix=(d,sx,x)=>d.map(c=>{const r=[c[0]];for(let i=1;i<c.length;i+=2)r.push(sx?2*x-c[i]:c[i],c[i+1]);return r;});
const flipY=(d,y)=>d.map(c=>{const r=[c[0]];for(let i=1;i<c.length;i+=2)r.push(c[i],2*y-c[i+1]);return r;});
const smooth=p=>{const d=[['M',p[0][0],p[0][1]]];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d.push(['C',b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]]);}return d;};
function spiral(cx,cy,r,a0,turns,dir){const p=[];const N=Math.ceil(turns*14);for(let i=0;i<=N;i++){const t=i/N,a=a0+dir*t*turns*2*Math.PI,q=r*(1-t*.86);p.push([cx+q*Math.cos(a),cy+q*Math.sin(a)]);}return smooth(p);}
function leaf(x,y,a,l,w){const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>[x+u*c-v*s,y+u*s+v*c];return[['M',x,y],['C',...P(l*.3,-w),...P(l*.75,-w*.8),...P(l,0)],['C',...P(l*.75,w*.8),...P(l*.3,w),x,y],['Z']];}
/* a branch of leaves, right half; mirrored for the left */
function branch(D,cx,cy,W,dir,lw){for(const m of[0,1]){const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([cx+W*(.03+t*.97),cy-dir*W*.2*Math.sin(t*2.2)*(.6+t*.4)+dir*W*.0]);}
  D.path(mix(smooth(pts),m,cx),{stroke:'GOLD',lw,cap:1});
  for(let i=1;i<=8;i++){const[x,y]=pts[i],q=pts[i-1],a=Math.atan2(y-q[1],x-q[0]),l=W*(.17-.055*(i/8)),w=l*.2;if(i<8)for(const s of[-1,1])D.path(mix(leaf(x,y,a+s*.72,l,w),m,cx),s<0?{fill:'GOLD'}:{stroke:'GOLD',lw:lw*.9});else D.path(mix(leaf(x,y,a,l,w),m,cx),{fill:'GOLD'});}
  for(const t of[2,4,6]){const[x,y]=pts[t];D.circle(m?2*cx-x:x,y-dir*W*.085,W*.012,{fill:'GOLD'});}}
}
/* returns the box that is free for text */
function frame(D,L,k,small){
  const w=D.w,h=D.h,m=Math.min(w,h)*(small?.045:.05),lw=Math.max(.6,Math.min(w,h)*.0035),X=m,Y=m,R=w-m,B=h-m,cx=w/2,g=lw*4;
  if(k==='veil'){const f=(i,r)=>{const a=X+i,b=Y+i,c=R-i,d=B-i,q=r*.55;return[['M',a+r,b],['L',c-r,b],['C',c-r,b+q,c-q,b+r,c,b+r],['L',c,d-r],['C',c-q,d-r,c-r,d-q,c-r,d],['L',a+r,d],['C',a+r,d-q,a+q,d-r,a,d-r],['L',a,b+r],['C',a+q,b+r,a+r,b+q,a+r,b],['Z']];};
    const r=Math.min(w,h)*(small?.085:.1);D.path(f(0,r),{stroke:'GOLD',lw:lw*1.5});D.path(f(g*1.1,r),{stroke:'GOLD',lw:lw*.6});
    for(const[a,b]of[[X,Y],[R,Y],[X,B],[R,B]])D.circle(a+(a<cx?1:-1)*r*.28,b+(b<h/2?1:-1)*r*.28,lw*2.2,{fill:'GOLD'});
    for(const y of[Y,B]){const s=lw*5;D.path([['M',cx-s*2,y],['L',cx,y-s],['L',cx+s*2,y],['L',cx,y+s],['Z']],{fill:'GOLD'});}
    return{x:X+r*.55,y:Y+r*.62,w:R-X-r*1.1,h:B-Y-r*1.24};}
  if(k==='arch'){const f=i=>{const a=X+i,c=R-i,r=(c-a)/2,top=Math.min(r,h*.42),kk=.5523,sp=Y+i+top;return[['M',a,B-i],['L',a,sp],['C',a,sp-top*kk,cx-r*kk,Y+i,cx,Y+i],['C',cx+r*kk,Y+i,c,sp-top*kk,c,sp],['L',c,B-i],['Z']];};
    D.path(f(0),{stroke:'GOLD',lw:lw*1.7});D.path(f(g*1.3),{stroke:'GOLD',lw:lw*.6});D.path(f(g*2.1),{stroke:'GOLD',lw:lw*.6});
    if(!small){const r=w*.028,y=Y+h*.085;const c=[];for(let i=0;i<=12;i++){const a=Math.PI+i*Math.PI/12,p=i%2?1.75:2.15;c.push(['M',cx+r*1.35*Math.cos(a),y+r*1.35*Math.sin(a)],['L',cx+r*p*Math.cos(a),y+r*p*Math.sin(a)]);}D.path(c,{stroke:'GOLD',lw:lw*.9,cap:1});D.path([['M',cx-r,y],['C',cx-r,y-r*1.33,cx+r,y-r*1.33,cx+r,y],['Z']],{fill:'GOLD'});D.line(cx-r*2.6,y+lw*2.4,cx+r*2.6,y+lw*2.4,{stroke:'GOLD',lw:lw*.8});}
    return{x:X+w*.085,y:Y+(small?h*.16:h*.13),w:R-X-w*.17,h:B-Y-(small?h*.24:h*.175)};}
  if(k==='dance'){const s=Math.min(w,h)*.05,f=i=>{const a=X+i,b=Y+i,c=R-i,d=B-i;return[['M',a+s,b],['L',c-s,b],['L',c-s,b+s/2],['L',c-s/2,b+s/2],['L',c-s/2,b+s],['L',c,b+s],['L',c,d-s],['L',c-s/2,d-s],['L',c-s/2,d-s/2],['L',c-s,d-s/2],['L',c-s,d],['L',a+s,d],['L',a+s,d-s/2],['L',a+s/2,d-s/2],['L',a+s/2,d-s],['L',a,d-s],['L',a,b+s],['L',a+s/2,b+s],['L',a+s/2,b+s/2],['L',a+s,b+s/2],['Z']];};
    D.path(f(0),{stroke:'GOLD',lw:lw*1.8});D.path(f(g*1.2),{stroke:'GOLD',lw:lw*.7});
    const r=w*(small?.075:.12);for(const[y,q]of small?[[Y,1]]:[[Y,1],[B,-1]]){const d=[];const y0=y+q*g*1.2;for(let i=0;i<=10;i++){const a=i*Math.PI/10,e=i%2?.82:1;d.push(['M',cx+r*.2*Math.cos(a),y0+q*r*.2*Math.sin(a)],['L',cx+r*e*Math.cos(a),y0+q*r*e*Math.sin(a)]);}
      D.path(d,{stroke:'GOLD',lw:lw*1.2});for(const e of[.2,.6]){const K=.5523,z=r*e;D.path([['M',cx-z,y0],['C',cx-z,y0+q*z*K,cx-z*K,y0+q*z,cx,y0+q*z],['C',cx+z*K,y0+q*z,cx+z,y0+q*z*K,cx+z,y0]],{stroke:'GOLD',lw:lw*1.2});}}
    const p=small?r*1.25:r*1.3;return{x:X+s*1.25,y:Y+g+p,w:R-X-s*2.5,h:B-Y-2*g-p-(small?s:p)};}
  if(k==='hands'){D.rect(X,Y,R-X,B-Y,{stroke:'GOLD',lw:lw*.9});const W=w*(small?.2:.27);
    const gap=(y)=>{D.rect(cx-W*1.12,y-lw*2,W*2.24,lw*4,{fill:L.bg});};gap(Y);branch(D,cx,Y+W*.055,W,-1,lw*.9);if(!small){gap(B);branch(D,cx,B-W*.055,W,1,lw*.9);}
    return{x:X+w*.07,y:Y+W*(small?.42:.42),w:R-X-w*.14,h:B-Y-W*(small?.6:.84)};}
  /* velvet */
  const r=Math.min(w,h)*.075,f=(i)=>{const a=X+i,b=Y+i,c=R-i,d=B-i;return[['M',a,b],['L',c,b],['L',c,d],['L',a,d],['Z']];};
  D.path(f(0),{stroke:'GOLD',lw:lw*2});D.path(f(g*1.1),{stroke:'GOLD',lw:lw*.6});
  const S=Math.min(w,h)*(small?.12:.15),i0=g*2.4;for(const mx of[0,1])for(const my of[0,1]){let P=[];const a=X+i0,b=Y+i0;
    P.push(spiral(a+S*.42,b+S*.2,S*.2,Math.PI,1.35,1),spiral(a+S*.2,b+S*.42,S*.2,-Math.PI/2,1.35,-1),spiral(a+S*.84,b+S*.1,S*.1,Math.PI,1.2,1),spiral(a+S*.1,b+S*.84,S*.1,-Math.PI/2,1.2,-1),smooth([[a,b],[a+S*.12,b+S*.12],[a+S*.3,b+S*.3]]));
    const go=(d,o)=>{d=mix(d,mx,cx);D.path(my?flipY(d,h/2):d,o);};P.forEach(d=>go(d,{stroke:'GOLD',lw:lw*1.3,cap:1}));
    go(leaf(a+S*.27,b+S*.27,Math.PI/4,S*.3,S*.075),{fill:'GOLD'});go(leaf(a+S*.95,b+S*.05,.05,S*.24,S*.035),{fill:'GOLD'});go(leaf(a+S*.05,b+S*.95,Math.PI/2-.05,S*.24,S*.035),{fill:'GOLD'});}
  return{x:X+S*.62,y:Y+S*(small?.55:.95),w:R-X-S*1.24,h:B-Y-S*(small?1.1:1.9)};
}
function base(L,w,h,b){const D=new Doc(w,h,b);D.gold=L.gold;D.rect(-b,-b,w+2*b,h+2*b,{fill:L.bg});if(L.tex&&IMG[L.tex])D.img(L.tex,-b,-b,w+2*b,h+2*b);return D;}
/* vertical stack: each block knows its height; free space is shared between the gaps */
function stack(D,bx,bl){
  const G=bl.reduce((s,b)=>s+(b.g||0),0),H=bl.reduce((s,b)=>s+b.h,0)+G,k=H>bx.h?bx.h/H:1,e=k<1||!G?1:Math.min(1.45,1+(bx.h-H)*.45/G);let y=bx.y+(bx.h-H*k-G*(e-1)*k)/2;for(const b of bl){y+=(b.g||0)*k*e;b.d(D,bx.x+bx.w/2,y,k);y+=b.h*k;}
}
/* wrap with even line lengths, so no word is left alone */
const bal=(t,o,max)=>String(t||'').split('\n').flatMap(p=>{const n=wrap(p,o,max).length;if(n<2)return wrap(p,o,max);let lo=max/n*.8,hi=max;for(let i=0;i<9;i++){const m=(lo+hi)/2;if(wrap(p,o,m).length<=n&&wrap(p,o,m).every(l=>tw(l,o)<=m*1.001))hi=m;else lo=m;}return wrap(p,o,hi);});
const T=(s,o,max,g=0)=>({h:o.s*(o.f==='script'?1.02:o.lh||1.1),g,d:(D,x,y,k)=>D.text(o.up?String(s).toUpperCase():s,x,y+o.s*k*(o.f==='script'?.74:.82),Object.assign({},o,{s:o.s*k,max}))});
const rule=(w,lw,g=0)=>({h:lw*6,g,d:(D,x,y,k)=>{const q=y+lw*3*k,s=lw*2.4;D.line(x-w/2,q,x-s*2.6,q,{stroke:'GOLD',lw});D.line(x+s*2.6,q,x+w/2,q,{stroke:'GOLD',lw});D.path([['M',x-s*1.5,q],['L',x,q-s],['L',x+s*1.5,q],['L',x,q+s],['Z']],{fill:'GOLD'});}});
const names=(st,u,max,g,L,big=1)=>{const a=st.n1||'Emma',b=st.n2||'James';let s=u*18*big;for(const q of[a,b]){const z=tw(q,{f:'script',s});if(z>max)s*=max/z;}
  return[T(a,{f:'script',s,c:'GOLD'},max,g),{h:s*.36,g:-s*.02,d:(D,x,y,k)=>D.text('&',x,y+s*.3*k,{f:'serifi',s:s*.36*k,c:L.soft})},T(b,{f:'script',s,c:'GOLD'},max,-s*.04)];};
export function dateText(st){if(st.dateText)return st.dateText;const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(st.date||'');const d=m?new Date(+m[1],m[2]-1,+m[3]):new Date(2027,5,12);return d.toLocaleDateString(st.fmt==='uk'?'en-GB':'en-US',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}
const one=st=>`${st.n1||'Emma'} & ${st.n2||'James'}`;
const u0=(bx,D)=>Math.min(bx.w/72,bx.h/100);
const shortD=st=>{const t=dateText(st);return t.replace(/^\w+,? /,'');};
export const SIZES={
 sign:[['18x24','18 × 24 in',18,24],['24x36','24 × 36 in',24,36],['a2','A2 (42 × 59 cm)',16.535,23.386],['a1','A1 (59 × 84 cm)',23.386,33.11]],
 card:[['5x7','5 × 7 in',5,7],['4x6','4 × 6 in',4,6],['a6','A6 (105 × 148 mm)',4.134,5.827]],
 menu:[['5x7','5 × 7 in',5,7],['4x9','4 × 9 in (slim)',4,9],['a5','A5 (148 × 210 mm)',5.827,8.268]],
 place:[['tent','Folded tent, 3.5 × 1.875 in',3.5,3.75],['flat','Flat card, 3.5 × 2 in',3.5,2]]
};
export const ITEMS={
 std:{n:'Save the date',size:'card'},welcome:{n:'Welcome sign',size:'sign'},seating:{n:'Seating chart',size:'sign'},tables:{n:'Table numbers',size:'card'},menu:{n:'Menu',size:'menu'},place:{n:'Place cards',size:'place'},thanks:{n:'Thank you card',size:'card'}
};
/* photo block on top of a card or sign, returns remaining box */
function photoTop(D,L,bx,share){const h=D.h*share,b=D.b;D.img('own',-b,-b,D.w+2*b,h+b,{fy:.35});const lw=Math.max(.8,D.w*.004);D.rect(-b,h-lw,D.w+2*b,lw*2,{fill:'GOLD'});const p=D.w*.09;return{x:p,y:h+D.h*.035,w:D.w-2*p,h:D.h-h-D.h*.075};}
export function parseGuests(t){return String(t||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const i=l.lastIndexOf(',');return i>0?{n:l.slice(0,i).trim(),t:l.slice(i+1).trim()}:{n:l,t:''};}).filter(g=>g.n);}
const natural=(a,b)=>a.localeCompare(b,'en',{numeric:true,sensitivity:'base'});
export function tableName(t){return /^\d+$/.test(t)?'Table '+t:t;}
export function groups(gs){const m=new Map();gs.forEach(g=>{if(!m.has(g.t))m.set(g.t,[]);m.get(g.t).push(g.n);});return[...m.entries()].sort((a,b)=>/^(head|top|sweetheart)/i.test(a[0])?-1:/^(head|top|sweetheart)/i.test(b[0])?1:!a[0]?1:!b[0]?-1:natural(a[0],b[0]));}
export function build(st,item,o={}){
  const L=LOOKS[st.look],it=st.it,sz=SIZES[ITEMS[item].size].find(s=>s[0]===it[item].size)||SIZES[ITEMS[item].size][0],w=sz[2]*IN,h=sz[3]*IN,b=(o.bleed||0)*IN,k=st.look,info={};
  const B=()=>base(L,w,h,b),own=it[item].photo&&IMG.own;
  if(item==='std'){const c=it.std,D=B();let bx;if(own)bx=photoTop(D,L,null,.5);else bx=frame(D,L,k);const u=u0(bx)*(own?1.22:1),m=bx.w*.94;
    stack(D,bx,[T(c.title,{f:'sans',s:u*(own?4.6:5.2),ls:.3,up:1,c:L.ink},m),...(own?[T(one(st),{f:'script',s:u*19,c:'GOLD'},m,u*5)]:names(st,u,m,u*8,L,1.12)),rule(bx.w*.5,D.w*.0022,u*6),T(dateText(st),{f:'serif',s:u*5.4,c:L.ink},m,u*5),st.city?T(st.city,{f:'serifi',s:u*4.8,c:L.soft},m,u*1.6):{h:0,d(){}},c.note?T(c.note,{f:'sans',s:u*2.9,ls:.14,up:1,c:L.soft},m,u*7):{h:0,d(){}}]);return{docs:[D],info};}
  if(item==='welcome'){const c=it.welcome,D=B(),bx=own?photoTop(D,L,null,.48):frame(D,L,k),u=u0(bx)*(own?1.2:1),m=bx.w*.95;
    stack(D,bx,[T(c.t1,{f:'script',s:u*(own?14:15),c:L.ink},m),T(c.t2,{f:'sans',s:u*3.3,ls:.32,up:1,c:L.soft},m,u*2),...(own?[T(one(st),{f:'script',s:u*19,c:'GOLD'},m,u*5)]:names(st,u,m,u*6.5,L,1.16)),rule(bx.w*.56,D.w*.0022,u*6),T(dateText(st),{f:'serif',s:u*4.7,c:L.ink},m,u*4.5),st.venue?T(st.venue,{f:'serifi',s:u*4,c:L.soft},m,u*1.6):{h:0,d(){}},c.note?T(c.note,{f:'sans',s:u*2.6,ls:.12,up:1,c:L.soft},m,u*6):{h:0,d(){}}]);return{docs:[D],info};}
  if(item==='thanks'){const c=it.thanks,D=B(),bx=own?photoTop(D,L,null,.56):frame(D,L,k),u=u0(bx)*(own?1.3:1),m=bx.w*.95;
    stack(D,bx,[T(c.title,{f:'script',s:u*(own?20:23),c:'GOLD'},m),own?{h:0,d(){}}:rule(bx.w*.5,D.w*.0022,u*6),T(one(st),{f:'serif',s:u*6,c:L.ink},m,u*(own?4:6)),T(shortD(st),{f:'sans',s:u*3.1,ls:.2,up:1,c:L.soft},m,u*2.4)]);const docs=[D];
    if(c.back){const E=B(),e=frame(E,L,k),v=u0(e);let s=v*5,ls;const P=()=>ls=bal(c.msg,{f:'serif',s},e.w*.92);while(P().length*s*1.55>e.h*.68&&s>v*2)s*=.96;
      stack(E,e,[...ls.map(q=>({h:s*1.55,d:(D,x,y,z)=>q&&D.text(q,x,y+s*1.05*z,{f:'serif',s:s*z,c:L.ink})})),T(one(st),{f:'script',s:v*12,c:'GOLD'},e.w*.8,v*6)]);docs.push(E);if(s/1<7)info.small=1;}
    return{docs,info};}
  if(item==='tables'){const c=it.tables;let list=c.mode==='num'?Array.from({length:Math.max(1,Math.min(80,c.to-c.from+1||1))},(_,i)=>String(c.from+i)):String(c.names||'').split('\n').map(s=>s.trim()).filter(Boolean);if(!list.length)list=['1'];if(c.head&&c.mode==='num')list.unshift('Head Table');
    const docs=list.map(t=>{const D=B(),bx=frame(D,L,k),u=u0(bx),m=bx.w*.92,num=/^\d+$/.test(t);
      stack(D,bx,num?[T(c.word||'Table',{f:'sans',s:u*5.6,ls:.36,up:1,c:L.ink},m),T(t,{f:'serif',s:u*62,c:'GOLD',lh:.86},m,u*3),rule(bx.w*.42,D.w*.0025,u*4),T(one(st),{f:'script',s:u*9.5,c:L.soft},m,u*4)]:[T(t,{f:'script',s:u*24,c:'GOLD'},m),rule(bx.w*.42,D.w*.0025,u*8),T(one(st),{f:'serifi',s:u*5.4,c:L.soft},m,u*7)]);return D;});info.count=docs.length;return{docs,info};}
  if(item==='menu'){const c=it.menu,D=B(),bx=frame(D,L,k),m=bx.w*.96,co=String(c.text||'').split(/\n\s*\n/).map(p=>p.split('\n').map(s=>s.trim()).filter(Boolean)).filter(p=>p.length);
    let s=bx.w*.064,bl;const mk=()=>{const l=[T(c.title||'Menu',{f:'script',s:s*3.3,c:'GOLD'},m),rule(bx.w*.42,D.w*.0025,s*.5)];co.forEach((p,i)=>{l.push(T(p[0],{f:'sansb',s:s*.68,ls:.26,up:1,c:L.acc},m,s*(i?1.15:1)));p.slice(1).forEach((q,j)=>bal(q,{f:'serif',s},m).forEach((r,z)=>l.push(T(r,{f:'serif',s,c:L.ink,lh:1.22},m,z?0:s*(j?.22:.35)))));});if(c.foot)l.push(T(c.foot,{f:'serifi',s:s*.82,c:L.soft},m,s*1.5));return l;};
    const H=l=>l.reduce((a,b)=>a+b.h+(b.g||0),0);while(H(bl=mk())>bx.h&&s>4)s*=.97;stack(D,bx,bl);if(s<7.5)info.small=1;return{docs:[D],info};}
  if(item==='place'){let gs=parseGuests(st.guests);info.count=gs.length;if(!gs.length)gs=[{n:'Olivia Bennett',t:'4'}];const c=it.place,tent=sz[0]==='tent';if(o.limit)gs=gs.slice(0,o.limit);
    const docs=gs.map(g=>{const D=B(),H=tent?h/2:h,face=(F)=>{const x=w/2,lw=.7;F.rect(9,9,w-18,H-18,{stroke:'GOLD',lw:1.1});F.rect(12,12,w-24,H-24,{stroke:'GOLD',lw:.4});for(const[a,e]of[[9,9],[w-9,9],[9,H-9],[w-9,H-9]])F.path([['M',a-4,e],['L',a,e-4],['L',a+4,e],['L',a,e+4],['Z']],{fill:'GOLD'});
        const t=c.table&&g.t;const r=F.text(g.n,x,H*(t?.52:.58),{f:c.font==='serif'?'serif':'script',s:c.font==='serif'?23:33,c:c.font==='serif'?L.ink:'GOLD',max:w-52});if(r.s<11)info.small=1;if(t)F.text(tableName(g.t).toUpperCase(),x,H*.755,{f:'sans',s:7.6,ls:.24,c:L.ink,max:w-60});};
      if(tent){const A=new Doc(w,H);face(A);D.group(A.ops,0,H);D.group(A.ops,w,H,true);}else face(D);return D;});return{docs,info};}
  if(item==='seating'){const c=it.seating,D=B(),bx=frame(D,L,k);let gs=parseGuests(st.guests);info.count=gs.length;if(!gs.length)gs=SAMPLE;info.noTable=gs.filter(g=>!g.t).length;const u=u0(bx),m=bx.w*.95;
    let y=bx.y;if(k==='veil')y+=D.w*.022;const hd=[T(c.title,{f:'script',s:u*13,c:'GOLD'},m*.86),T(c.sub,{f:'sans',s:u*2.5,ls:.26,up:1,c:L.soft},m,u*1.2),rule(bx.w*.4,D.w*.0022,u*2.6)];const hh=hd.reduce((a,b)=>a+b.h+(b.g||0),0);stack(D,{x:bx.x,y,w:bx.w,h:hh},hd);y+=hh+u*4;
    const ft=u*8,A={x:bx.x,y,w:bx.w,h:bx.y+bx.h-y-ft};let lines=[];
    if(c.mode==='az'){let last='';[...gs].sort((a,b)=>natural(a.n,b.n)).forEach(g=>{const i=g.n[0].toUpperCase();lines.push({b:[{az:1,n:g.n,t:g.t?tableName(g.t):''}],nl:i!==last&&last});last=i;});}
    else groups(gs).forEach(([t,ns])=>lines.push({b:[{hd:t?tableName(t):'Guests'},...ns.sort(natural).map(n=>({n}))]}));
    const HT=s=>({hd:s*1.75,n:s*1.36,gap:c.mode==='az'?s*.5:s*1.35});let best=null;
    for(let cols=1;cols<=6;cols++){let lo=2,hi=u*(c.mode==='az'?3.4:3.6),ok=null;for(let q=0;q<22;q++){const s=(lo+hi)/2,r=flow(lines,cols,s,A,HT(s),gs);if(r){ok={s,cols,r};lo=s;}else hi=s;}if(ok&&(!best||ok.s>best.s*1.02))best=ok;}
    if(!best){info.full=1;best={s:2,cols:6,r:[]};}
    const{s,cols,r}=best,cw=A.w/cols,z=HT(s),used=Math.max(...r.map(a=>a.reduce((q,b)=>Math.max(q,b.y),0)),1),dy=Math.max(0,(A.h-used)*.3);
    r.forEach((col,i)=>col.forEach(q=>{const x=A.x+cw*(i+.5),yy=A.y+dy+q.y;if(q.hd!=null){D.text(q.hd.toUpperCase(),x,yy-s*.55,{f:'sansb',s:s*.82,ls:.16,c:L.acc,max:cw*.92});D.line(x-s*1.6,yy-s*.12,x+s*1.6,yy-s*.12,{stroke:'GOLD',lw:s*.05});}
      else if(q.az){D.text(q.n,x-cw*.45,yy-s*.35,{f:'serif',s,c:L.ink,a:'l',max:cw*.56});D.text(q.t,x+cw*.45,yy-s*.35,{f:'sansb',s:s*.72,c:L.acc,a:'r',max:cw*.3});}
      else D.text(q.n,x,yy-s*.35,{f:'serif',s,c:L.ink,max:cw*.94});}));
    D.text(one(st),D.w/2,bx.y+bx.h-u*.6,{f:'serifi',s:u*3.1,c:L.soft,max:m});info.pt=s;if(s<16)info.small=1;return{docs:[D],info};}
}
/* fill columns; keep each table whole; reject when names get squeezed too much */
function flow(lines,cols,s,A,z,gs){const cw=A.w/cols,az=lines[0]&&lines[0].b[0].az;const ws=gs.map(g=>tw(g.n,{f:'serif',s})),lim=cw*(az?.56:.86);if(ws.filter(w=>w>lim*1.12).length>gs.length*.02+.5)return null;
  const hs=lines.map(l=>l.b.reduce((a,q)=>a+(q.hd!=null?z.hd:z.n),0)),tot=hs.reduce((a,b)=>a+b,0)+z.gap*(lines.length-1);
  const fill=max=>{const r=[[]];let y=0,c=0;for(let i=0;i<lines.length;i++){const g=y?(az?(lines[i].nl?z.gap:0):z.gap):0;if(y+g+hs[i]>max&&y){c++;y=0;r.push([]);if(c>=cols)return null;}if(hs[i]>max)return null;y+=y?g:0;for(const q of lines[i].b){y+=q.hd!=null?z.hd:z.n;r[c].push(Object.assign({y},q));}}while(r.length<cols)r.push([]);return r;};
  if(!fill(A.h))return null;let lo=tot/cols*.8,hi=A.h;for(let i=0;i<14;i++){const m=(lo+hi)/2;if(fill(m))hi=m;else lo=m;}const r=fill(hi);return r[cols-1].length||cols===1?r:null;}
const SAMPLE='Olivia Bennett,Head Table|Noah Carter,Head Table|Grace Kim,Head Table|Ethan Brooks,Head Table|Ava Martinez,1|Liam Walsh,1|Mia Thompson,1|Lucas Rossi,1|Sofia Alvarez,1|Henry Clark,1|Isla Morgan,2|Jack Turner,2|Chloe Evans,2|Leo Schmidt,2|Ruby Patel,2|Owen Hughes,2|Zoe Laurent,3|Max Fischer,3|Ella Novak,3|Sam Okafor,3|Lily Chen,3|Ben Foster,3|Nora Haddad,4|Theo Lambert,4|Amelia Reed,4|Daniel Ortiz,4|Hannah Cole,4|Ryan Murphy,4|Maya Singh,5|Adam Wright,5|Julia Costa,5|Peter Lang,5|Sara Lindqvist,5|Tom Barker,5'.split('|').map(l=>{const[a,b]=l.split(',');return{n:a,t:b};});
/* several small cards on one Letter or A4 sheet, touching, with cut marks */
export function sheets(docs,paper,L){const P=paper==='a4'?[595.28,841.89]:[612,792],d=docs[0];let best=null;for(const[W,H]of[P,[P[1],P[0]]]){const c=Math.floor((W-26)/d.w),r=Math.floor((H-26)/d.h);if(c*r&&(!best||c*r>best.c*best.r))best={W,H,c,r};}if(!best)return null;
  const{W,H,c,r}=best,out=[],x0=(W-c*d.w)/2,y0=(H-r*d.h)/2;for(let i=0;i<docs.length;i+=c*r){const S=new Doc(W,H);S.gold=d.gold;const n=docs.slice(i,i+c*r);n.forEach((q,j)=>S.group([{t:'c'},...q.ops].slice(1),x0+(j%c)*d.w,y0+Math.floor(j/c)*d.h));
    const m={stroke:'#777777',lw:.4};for(let a=0;a<=c;a++){const x=x0+a*d.w;S.line(x,y0-10,x,y0-3,m);S.line(x,y0+r*d.h+3,x,y0+r*d.h+10,m);}for(let a=0;a<=r;a++){const y=y0+a*d.h;S.line(x0-10,y,x0-3,y,m);S.line(x0+c*d.w+3,y,x0+c*d.w+10,y,m);}out.push(S);}
  return{docs:out,per:c*r};}
export{one,shortD};
