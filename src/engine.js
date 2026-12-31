import opentype from 'opentype.js';
export const F={}, IMG={};
const FF={script:'pin.ttf',serif:'bod.ttf',serifi:'bodi.ttf',sans:'fig.ttf',sansb:'figb.ttf'};
export async function load(base){
  await Promise.all(Object.entries(FF).map(async([k,f])=>{const b=await(await fetch(base+f)).arrayBuffer();F[k]=opentype.parse(b);}));
}
export async function loadImg(key,url){ if(IMG[key])return IMG[key]; const r=await fetch(url);const bytes=new Uint8Array(await r.arrayBuffer());return IMG[key]=await mkImg(bytes,url); }
async function mkImg(bytes,url){const el=new Image();el.src=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));await el.decode();return{el,bytes,w:el.naturalWidth,h:el.naturalHeight};}
export async function userImg(file){
  const el=new Image();el.src=URL.createObjectURL(file);await el.decode();
  const k=Math.min(1,3000/Math.max(el.naturalWidth,el.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(el.naturalWidth*k);c.height=Math.round(el.naturalHeight*k);
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(el,0,0,c.width,c.height);
  const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));IMG.own=await mkImg(new Uint8Array(await bl.arrayBuffer()));return IMG.own;
}
/* ---------- drawing list: units are points, y down ---------- */
export class Doc{
  constructor(w,h,b=0){this.w=w;this.h=h;this.b=b;this.ops=[];this.gold=['#8a6427','#c99a4a','#f0d99a','#b98a3c'];}
  path(d,o){this.ops.push(Object.assign({t:'p',d},o));}
  rect(x,y,w,h,o){this.path([['M',x,y],['L',x+w,y],['L',x+w,y+h],['L',x,y+h],['Z']],o);}
  line(x1,y1,x2,y2,o){this.path([['M',x1,y1],['L',x2,y2]],o);}
  circle(x,y,r,o){this.path(ell(x,y,r,r),o);}
  ellipse(x,y,rx,ry,o){this.path(ell(x,y,rx,ry),o);}
  img(key,x,y,w,h,o={}){const m=IMG[key];if(!m)return;const k=Math.max(w/m.w,h/m.h),dw=m.w*k,dh=m.h*k,fx=o.fx??.5,fy=o.fy??.5;
    this.ops.push({t:'i',key,x:x-(dw-w)*fx,y:y-(dh-h)*fy,w:dw,h:dh,clip:o.clip||[['M',x,y],['L',x+w,y],['L',x+w,y+h],['L',x,y+h],['Z']]});}
  group(ops,x,y,rot){this.ops.push({t:'g',ops,x,y,rot:!!rot});}
  text(s,x,y,o){const g=glyphs(s,o.f,o.s,o.ls||0);let k=1;if(o.max&&g.w>o.max){k=o.max/g.w;}
    const q=k<1?glyphs(s,o.f,o.s*k,o.ls||0):g;const x0=o.a==='l'?x:o.a==='r'?x-q.w:x-q.w/2;
    const d=q.d.map(c=>{const r=[c[0]];for(let i=1;i<c.length;i+=2)r.push(c[i]+x0,c[i+1]+y);return r;});this.path(d,{fill:o.c});return{w:q.w,s:o.s*k};}
}
export function ell(x,y,rx,ry){const k=.5522848;return[['M',x+rx,y],['C',x+rx,y+ry*k,x+rx*k,y+ry,x,y+ry],['C',x-rx*k,y+ry,x-rx,y+ry*k,x-rx,y],['C',x-rx,y-ry*k,x-rx*k,y-ry,x,y-ry],['C',x+rx*k,y-ry,x+rx,y-ry*k,x+rx,y],['Z']];}
const cache=new Map();
/* glyph outlines; script width is measured on its ink, because its swashes overhang */
export function glyphs(s,f,size,ls){
  s=String(s||'').normalize('NFC');const key=f+'|'+size.toFixed(3)+'|'+ls+'|'+s;if(cache.has(key))return cache.get(key);
  const font=F[f],k=size/font.unitsPerEm;let x=0,d=[];const gs=font.stringToGlyphs(s);let x1=1e9,x2=-1e9;
  gs.forEach((g,i)=>{const p=g.getPath(x,0,size);p.commands.forEach(c=>{if(c.type==='Z')d.push(['Z']);else if(c.type==='M'||c.type==='L')d.push([c.type,c.x,c.y]);else if(c.type==='C')d.push(['C',c.x1,c.y1,c.x2,c.y2,c.x,c.y]);else if(c.type==='Q')d.push(['Q',c.x1,c.y1,c.x,c.y]);if('x'in c){x1=Math.min(x1,c.x);x2=Math.max(x2,c.x);}});
    x+=g.advanceWidth*k+(i<gs.length-1?ls*size:0);if(i<gs.length-1)x+=font.getKerningValue(g,gs[i+1])*k;});
  let w=x;if(f==='script'&&x2>x1){d=d.map(c=>{const r=[c[0]];for(let i=1;i<c.length;i+=2)r.push(c[i]-x1,c[i+1]);return r;});w=x2-x1;}
  const r={d,w};if(cache.size>6000)cache.clear();cache.set(key,r);return r;
}
export const tw=(s,o)=>glyphs(s,o.f,o.s,o.ls||0).w;
export function missing(s,f='serif'){return[...new Set([...String(s||'').normalize('NFC')])].filter(c=>c.trim()&&F[f].charToGlyphIndex(c)===0);}
export function wrap(s,o,max){const out=[];String(s||'').split('\n').forEach(p=>{let l='';p.split(/\s+/).forEach(w=>{const t=l?l+' '+w:w;if(l&&tw(t,o)>max){out.push(l);l=w;}else l=t;});out.push(l);});return out;}
/* ---------- canvas ---------- */
export function toCanvas(doc,pxW,cv){
  const k=pxW/(doc.w+2*doc.b),c=cv||document.createElement('canvas');c.width=Math.round(pxW);c.height=Math.round((doc.h+2*doc.b)*k);
  const x=c.getContext('2d');x.scale(k,k);x.translate(doc.b,doc.b);
  const g=x.createLinearGradient(0,0,doc.w,doc.h);stops(doc.gold).forEach(([p,col])=>g.addColorStop(p,col));
  const run=ops=>ops.forEach(o=>{
    if(o.t==='g'){x.save();x.translate(o.x,o.y);if(o.rot)x.rotate(Math.PI);run(o.ops);x.restore();return;}
    if(o.t==='i'){x.save();x.beginPath();tr(x,o.clip);x.clip();x.drawImage(IMG[o.key].el,o.x,o.y,o.w,o.h);x.restore();return;}
    x.beginPath();tr(x,o.d);if(o.fill){x.fillStyle=o.fill==='GOLD'?g:o.fill;x.fill();}
    if(o.stroke){x.strokeStyle=o.stroke==='GOLD'?g:o.stroke;x.lineWidth=o.lw||1;x.lineCap=o.cap?'round':'butt';x.stroke();}});
  run(doc.ops);return c;
}
function tr(x,d){for(const c of d){if(c[0]==='M')x.moveTo(c[1],c[2]);else if(c[0]==='L')x.lineTo(c[1],c[2]);else if(c[0]==='C')x.bezierCurveTo(c[1],c[2],c[3],c[4],c[5],c[6]);else if(c[0]==='Q')x.quadraticCurveTo(c[1],c[2],c[3],c[4]);else x.closePath();}}
function stops(g){const n=7,r=[];for(let i=0;i<=n;i++){const m=[0,1,2,1,3,1,2,0][i];r.push([i/n,g[m]]);}return r;}
/* ---------- vector PDF, all text as outlines so any print shop can open it ---------- */
const n=v=>{const s=(Math.round(v*1000)/1000).toString();return s==='-0'?'0':s;};
const rgb=h=>[1,3,5].map(i=>n(parseInt(h.slice(i,i+2),16)/255)).join(' ');
async function deflate(s){const b=new TextEncoder().encode(s);if(typeof CompressionStream==='undefined')return{b,f:''};const r=new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate')));return{b:new Uint8Array(await r.arrayBuffer()),f:'/Filter/FlateDecode'};}
export async function toPDF(docs,{marks=0,title='Wedding'}={}){
  const enc=new TextEncoder(),parts=[],off=[];let len=0,id=0;const put=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length;};
  const obj=(i,head,data)=>{off[i]=len;put(i+' 0 obj\n'+head);if(data){put('\nstream\n');put(data);put('\nendstream');}put('\nendobj\n');};
  put('%PDF-1.6\n');put(new Uint8Array([37,226,227,207,211,10]));
  const cat=++id,pages=++id,info=++id,kids=[],imgs={};
  const imgId=k=>{if(!imgs[k]){const m=IMG[k];imgs[k]=++id;obj(imgs[k],`<</Type/XObject/Subtype/Image/Width ${m.w}/Height ${m.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${m.bytes.length}>>`,m.bytes);}return imgs[k];};
  for(const doc of docs){
    const mk=marks?24:0,o=doc.b+mk,W=doc.w+2*o,H=doc.h+2*o,used=new Set(),out=[];
    out.push(`1 0 0 -1 ${n(o)} ${n(H-o)} cm`);
    if(doc.b){out.push('q');pth(out,[['M',-doc.b,-doc.b],['L',doc.w+doc.b,-doc.b],['L',doc.w+doc.b,doc.h+doc.b],['L',-doc.b,doc.h+doc.b],['Z']]);out.push('W n');}
    const run=ops=>{for(const p of ops){
      if(p.t==='g'){out.push('q',p.rot?`-1 0 0 -1 ${n(p.x)} ${n(p.y)} cm`:`1 0 0 1 ${n(p.x)} ${n(p.y)} cm`);run(p.ops);out.push('Q');continue;}
      if(p.t==='i'){used.add(p.key);out.push('q');pth(out,p.clip);out.push('W n',`${n(p.w)} 0 0 ${n(-p.h)} ${n(p.x)} ${n(p.y+p.h)} cm`,`/I${p.key} Do`,'Q');continue;}
      if(p.fill)out.push(p.fill==='GOLD'?'/Pattern cs /G scn':rgb(p.fill)+' rg');
      if(p.stroke)out.push(p.stroke==='GOLD'?'/Pattern CS /G SCN':rgb(p.stroke)+' RG',n(p.lw||1)+' w',(p.cap?1:0)+' J');
      pth(out,p.d);out.push(p.fill&&p.stroke?'B':p.fill?'f':'S');}};
    run(doc.ops);if(doc.b)out.push('Q');
    if(marks){out.push('0 0 0 RG 0.5 w 0 J');const e=doc.b+4,l=e+14;for(const X of[0,doc.w])for(const s of[-1,1]){const y=s<0?0:doc.h;out.push(`${n(X)} ${n(y+s*e)} m ${n(X)} ${n(y+s*l)} l S`);}for(const Y of[0,doc.h])for(const s of[-1,1]){const x=s<0?0:doc.w;out.push(`${n(x+s*e)} ${n(Y)} m ${n(x+s*l)} ${n(Y)} l S`);}}
    const st=stops(doc.gold),fn=[];for(let i=0;i<st.length-1;i++)fn.push(`<</FunctionType 2/Domain[0 1]/C0[${rgb(st[i][1])}]/C1[${rgb(st[i+1][1])}]/N 1>>`);
    const gp=++id;obj(gp,`<</Type/Pattern/PatternType 2/Shading<</ShadingType 2/ColorSpace/DeviceRGB/Coords[${n(o)} ${n(H-o)} ${n(W-o)} ${n(o)}]/Extend[true true]/Function<</FunctionType 3/Domain[0 1]/Functions[${fn.join('')}]/Bounds[${st.slice(1,-1).map(s=>n(s[0])).join(' ')}]/Encode[${fn.map(()=>'0 1').join(' ')}]>>>>>>`);
    const xo=[...used].map(k=>`/I${k} ${imgId(k)} 0 R`).join(''),z=await deflate(out.join('\n')),ci=++id;obj(ci,`<</Length ${z.b.length}${z.f}>>`,z.b);
    const pi=++id;kids.push(pi);
    obj(pi,`<</Type/Page/Parent ${pages} 0 R/MediaBox[0 0 ${n(W)} ${n(H)}]/TrimBox[${n(o)} ${n(o)} ${n(W-o)} ${n(H-o)}]/BleedBox[${n(mk)} ${n(mk)} ${n(W-mk)} ${n(H-mk)}]/Contents ${ci} 0 R/Resources<</Pattern<</G ${gp} 0 R>>/XObject<<${xo}>>>>>>`);
  }
  obj(cat,`<</Type/Catalog/Pages ${pages} 0 R>>`);obj(pages,`<</Type/Pages/Count ${kids.length}/Kids[${kids.map(k=>k+' 0 R').join(' ')}]>>`);obj(info,`<</Title(${title.replace(/[^ -~]|[()\\]/g,'')})/Producer(Both Sides Wedding Suite)>>`);
  const xr=len;put(`xref\n0 ${id+1}\n0000000000 65535 f \n`+Array.from({length:id},(_,i)=>String(off[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${id+1}/Root ${cat} 0 R/Info ${info} 0 R>>\nstartxref\n${xr}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'});
}
function pth(out,d){let cx=0,cy=0,s='';for(const c of d){if(c[0]==='M'){s+=`${n(c[1])} ${n(c[2])} m `;cx=c[1];cy=c[2];}else if(c[0]==='L'){s+=`${n(c[1])} ${n(c[2])} l `;cx=c[1];cy=c[2];}else if(c[0]==='C'){s+=c.slice(1).map(n).join(' ')+' c ';cx=c[5];cy=c[6];}else if(c[0]==='Q'){const[,a,b,e,f]=c;s+=[cx+2/3*(a-cx),cy+2/3*(b-cy),e+2/3*(a-e),f+2/3*(b-f),e,f].map(n).join(' ')+' c ';cx=e;cy=f;}else s+='h ';}out.push(s);}
