/* Country outlines: Natural Earth 1:50m through the world-atlas package (public domain data), loaded as a module.
   If it cannot load, the globe uses t/coast.png and a tap picks the nearest capital. */
const BY={},ALL=DATA.concat(TERR);DATA.forEach((d,i)=>{d.i=i;BY[d.c]=d;});TERR.forEach(d=>{d.terr=1;d.r='Te';const p=BY[d.par];d.ac=d.c==='GL'||d.c==='AQ'?['#cfeaff','#2f7fc4']:p?p.ac:['#ffd9a0','#a8662a'];BY[d.c]=d;});
const GEO=(()=>{
const G={ok:false,f:{},names:{'Kosovo':'XK','Somaliland':'SO','N. Cyprus':'CY','Siachen Glacier':'IN'}};
const ISO={};ALL.forEach(d=>{if(d.id)ISO[+d.id]=d.c;});
function decode(t){
 const[sx,sy]=t.transform.scale,[tx,ty]=t.transform.translate;
 const A=t.arcs.map(a=>{let x=0,y=0;return a.map(p=>[(x+=p[0])*sx+tx,(y+=p[1])*sy+ty]);});
 const ring=r=>{const o=[];r.forEach((i,k)=>{const a=i<0?A[~i].slice().reverse():A[i];for(let j=k?1:0;j<a.length;j++)o.push(a[j]);});return o;};
 const other=[];
 const own={};G.nb={};
 for(const g of t.objects.countries.geometries){
  const P=(g.type==='Polygon'?[g.arcs]:g.type==='MultiPolygon'?g.arcs:[]).map(p=>p.map(ring));
  const c=G.names[g.properties&&g.properties.name]||ISO[+g.id];
  if(!c||g.properties&&/Somaliland|Cyprus/.test(g.properties.name)&&!P.length){other.push(...P);continue;}
  (G.f[c]=G.f[c]||{p:[]}).p.push(...P);for(const p of(g.type==='Polygon'?[g.arcs]:g.arcs))for(const r of p)for(const i of r){const k=i<0?~i:i;(own[k]=own[k]||new Set()).add(c);}}
 for(const k in own)if(own[k].size>1)for(const a of own[k])for(const b of own[k])if(a!==b)(G.nb[a]=G.nb[a]||new Set()).add(b);
 G.other=other;
 for(const c in G.f){const f=G.f[c];f.b=f.p.map(p=>{let a=999,b=-999,d=999,e=-999,s=0;const r=p[0];for(let i=0;i<r.length;i++){const[x,y]=r[i],[u,v]=r[(i+1)%r.length];s+=(x*v-u*y);if(x<a)a=x;if(x>b)b=x;if(y<d)d=y;if(y>e)e=y;}return[a,d,b,e,Math.abs(s)/2*Math.cos((d+e)/2*Math.PI/180)];});
  f.area=f.b.reduce((q,b)=>q+b[4],0);}
}
G.load=async()=>{for(const u of['https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json/+esm','https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json/+esm']){try{const m=await import(u),t=m.default&&m.default.objects?m.default:m;if(!t.objects)continue;decode(t);G.ok=Object.keys(G.f).length>100;if(G.ok)return true;}catch(e){}}return false;};
const inR=(r,x,y)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k;}return k;};
const dist=(la,lo,d)=>{const r=Math.PI/180,a=la*r,b=d.ll[0]*r,c=(lo-d.ll[1])*r;return Math.acos(Math.min(1,Math.sin(a)*Math.sin(b)+Math.cos(a)*Math.cos(b)*Math.cos(c)))/r;};
/* small states first, then outlines, then the nearest capital */
G.at=(la,lo,tol)=>{let best=null,bd=tol;for(const d of ALL)if((d.area<3000)||!G.ok){const q=dist(la,lo,d);if(q<(G.ok?bd:Math.max(bd,9))&&(!best||q<bd)){bd=q;best=d.c;}}if(best&&G.ok)return best;
 if(G.ok)for(const c in G.f){const f=G.f[c];for(let i=0;i<f.p.length;i++){const b=f.b[i];if(lo<b[0]||lo>b[2]||la<b[1]||la>b[3])continue;if(inR(f.p[i][0],lo,la)&&!f.p[i].slice(1).some(h=>inR(h,lo,la)))return c;}}
 return best;};
/* the main body of a country, without far-off pieces */
G.body=c=>{const f=G.f[c];if(!f)return null;let P=f.p.map((p,i)=>({p,b:f.b[i].slice()}));
 const wide=Math.min(...P.map(q=>q.b[0]))<-170&&Math.max(...P.map(q=>q.b[2]))>170&&c!=='US';
 if(wide)P=P.map(q=>q.b[2]<0?{p:q.p.map(r=>r.map(v=>[v[0]+360,v[1]])),b:[q.b[0]+360,q.b[1],q.b[2]+360,q.b[3],q.b[4]]}:q);
 P.sort((a,b)=>b.b[4]-a.b[4]);const keep=[P[0]];let B=P[0].b.slice(0,4),rest=P.slice(1),go=true;
 while(go){go=false;const T=c==='MY'?7:Math.max(1.2,Math.min(4,Math.hypot(B[2]-B[0],B[3]-B[1])*.1));rest=rest.filter(q=>{const dx=Math.max(0,q.b[0]-B[2],B[0]-q.b[2]),dy=Math.max(0,q.b[1]-B[3],B[1]-q.b[3]);if(Math.hypot(dx,dy)<T){keep.push(q);B=[Math.min(B[0],q.b[0]),Math.min(B[1],q.b[1]),Math.max(B[2],q.b[2]),Math.max(B[3],q.b[3])];go=true;return false;}return true;});}
 return{p:keep.map(q=>q.p),b:B};};
G.path=(x,polys,px,py)=>{for(const p of polys)for(const r of p){for(let i=0;i<r.length;i++){const X=px(r[i][0]),Y=py(r[i][1]);i?x.lineTo(X,Y):x.moveTo(X,Y);}x.closePath();}};
/* borders without the seam that the map file has at 180 degrees and at the pole */
G.line=(x,polys,px,py)=>{for(const p of polys)for(const r of p){let on=false;for(let i=0;i<=r.length;i++){const a=r[i%r.length],b=r[(i+r.length-1)%r.length],e=q=>Math.abs(q[0])>179.8||q[1]<-89;if(!on||e(a)&&e(b)||Math.abs(a[0]-b[0])>180)x.moveTo(px(a[0]),py(a[1]));else x.lineTo(px(a[0]),py(a[1]));on=true;}}};
return G;})();
/* flags as drawings (flag-icons, MIT, through @iconify-json/flag); the small sheet flags.webp stands in until then */
const FLAG=(()=>{let S=null,pr=null;const sheet=new Image();sheet.src='flags.webp';const got={};
const load=()=>pr||(pr=import('https://cdn.jsdelivr.net/npm/@iconify-json/flag@1.2.19/icons.json/+esm').then(m=>{S=m.default&&m.default.icons?m.default:m;if(!S.icons)S=null;}).catch(()=>{S=null;}));
async function canvas(c,cb){const k=document.createElement('canvas');k.width=1024;k.height=768;const x=k.getContext('2d');
 const small=()=>{const d=BY[c],i=d.i;x.imageSmoothingQuality='high';x.fillStyle='#ddd';x.fillRect(0,0,1024,768);x.drawImage(sheet,(i%FL.col)*FL.w+11,(i/FL.col|0)*FL.h+16,FL.w-22,FL.h-32,0,0,1024,768);cb(k,false);};
 if(got[c]){cb(got[c],true);return;}
 if(!S){if(sheet.complete&&sheet.naturalWidth)small();else sheet.addEventListener('load',()=>{if(!got[c])small();},{once:true});}
 await load();const ic=S&&S.icons[c.toLowerCase()+'-4x3'];if(!ic){if(sheet.complete&&sheet.naturalWidth)small();return;}
 const w=ic.width||S.width||640,h=ic.height||S.height||480,im=new Image();im.onload=()=>{const q=document.createElement('canvas');q.width=1024;q.height=768;q.getContext('2d').drawImage(im,0,0,1024,768);got[c]=q;cb(q,true);};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1024" height="768" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${ic.body}</svg>`);}
return{canvas,load};})();
