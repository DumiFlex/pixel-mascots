/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const INK="#17131f",WHITE="#ffffff",PAPER="#fbf5ea",layer=()=>new Array(8320).fill(null);let M=[1,0,
0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+o[2]*
s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=o},planted=(x,y,fn)=>{const o=M,a=Math.round(x),b=Math.round(y),[u,v]=at(x,y);M=[...o.slice(
0,4),Math.round(u)-o[0]*a-o[2]*b,Math.round(v)-o[1]*a-o[3]*b];try{return fn(a,b)}finally{M=o}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},level=(x,y,fn)=>{const o=M,[u,v]=at(x,
y),k=Math.round(Math.atan2(o[1],o[0])/Math.PI*2)*Math.PI/2,c=Math.round(Math.cos(k)),s=Math.round(Math.sin(k)),X=Math.round(x),Y=Math.round(y);if(!o[1]&&o[0]>0)return fn(x,y);M=[c,
s,-s,c,Math.round(u)-c*X+s*Y,Math.round(v)-s*X-c*Y];try{return fn(X,Y)}finally{M=o}},raw=(l,x,y,c)=>{x=Math.round(x)+16,y=Math.round(y)+20,x>=0&&y>=0&&x<104&&y<80&&(l[y*104+x]=c)},
put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,v,c)},cell=(l,x,y)=>(x=Math.round(x)+16,y=Math.round(y)+20,x>=0&&y>=0&&x<104&&y<80?l[y*104+x]:null),tilted=(w,h)=>Math.abs(M[1])>.02&&w*h>
4,leaning=(l,x,y,w,h,c)=>{const cx=x+(w-1)/2,cy=y+(h-1)/2,a=Math.max(w,1)/2,b=Math.max(h,1)/2,[u,v]=at(cx,cy),D=M[0]*M[3]-M[1]*M[2],r=Math.ceil(Math.hypot(a,b))+1,m=Math.round(u),n=Math.
round(v);for(let q=n-r;q<=n+r;q++)for(let p=m-r;p<=m+r;p++){const i=p-u,j=q-v,e=(i*M[3]-j*M[2])/D,f=(j*M[0]-i*M[1])/D;e>=-a&&e<a&&f>=-b&&f<b&&raw(l,p,q,c)}},rect=(l,x,y,w,h,c=1)=>{
if(tilted(w,h))return leaning(l,x,y,w,h,c);if(h===1&&w>3&&Math.abs(M[1])>.3)return line(l,x,y,x+w-1,y,c);let[u,v]=at(x,y);M[0]<-.7&&(u-=w-1,v-=h-1);for(let j=0;j<h;j++)for(let i=0;i<
w;i++)raw(l,Math.round(u)+i,Math.round(v)+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(M[0]<.85){const w=rows[0].length,h=rows.length,[u2,v2]=at(x+w/2,y+h/2),r=Math.ceil(Math.hypot(w,h)/2)+
1;for(let q=Math.round(v2)-r;q<=v2+r;q++)for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=p-u2,b=q-v2,i=Math.floor(a*M[0]+b*M[1]+w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?
w-1-i:i];pal[k]&&raw(l,p,q,pal[k])}return}const[u,v]=at(x,y).map(Math.round);rows.forEach((r,j)=>[...r].forEach((k,i)=>{pal[k]&&raw(l,u+(flip2?r.length-1-i:i),v+j,pal[k])}))},fill=(l,p,c)=>{
let a=1e9,b=-1e9;for(const[,y]of p)a=Math.min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+.01,cut=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const[m,n]=p[i],
[q,r]=p[j];n>v!=r>v&&cut.push((q-m)*(v-n)/(r-n)+m)}cut.sort((m,n)=>m-n);for(let i=0;i+1<cut.length;i+=2)for(let x=Math.ceil(cut[i]-.01);x<cut[i+1]-.01;x++)raw(l,x,y,c)}},poly=(l,p,c=1)=>fill(
l,p.map(([x,y])=>at(x,y)),c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,0,1,2].map(k=>p[(i+k+n)%n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*
(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{const[u,v]=at(cx,cy);if(Math.abs(M[1])>.3&&Math.abs(rx-
ry)>.5){const o=[];for(let i=0;i<28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}for(let y=Math.ceil(v-ry);y<=v+ry;y++)for(let x=Math.ceil(u-rx);x<=
u+rx;x++)((x-u)/rx)**2+((y-v)/ry)**2<=1&&raw(l,x,y,c)},curve=(l,p,w0,w1,col=1)=>{const[a,b,c,d]=p.map(q=>at(...q));for(let i=0;i<=60;i++){const t=i/60,v=1-t,q=k=>v**3*a[k]+3*v*v*t*
b[k]+3*v*t*t*c[k]+t**3*d[k],r=(w0+(w1-w0)*t)/2,x=q(0),y=q(1);if(r<.8){raw(l,x,y,col);continue}for(let Y=Math.floor(y-r);Y<=y+r;Y++)for(let X=Math.floor(x-r);X<=x+r;X++)(X+.5-x)**2+
(Y+.5-y)**2<=r*r+.2&&raw(l,X,Y,col)}},line=(l,x0,y0,x1,y1,c=1,w=1)=>{const a=at(x0,y0),b=at(x1,y1),n=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))));for(let i=0;i<=
n;i++)for(let j=0;j<w;j++)raw(l,a[0]+(b[0]-a[0])*i/n+j,a[1]+(b[1]-a[1])*i/n,c)},tidy=(s,a,b,c,d)=>{for(let k=0;k<2;k++){const o=s.slice();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){
const i=y*104+x,m=(x&&o[i-1]?1:0)+(x<103&&o[i+1]?1:0)+(y&&o[i-104]?1:0)+(y<79&&o[i+104]?1:0);o[i]&&m<2?s[i]=null:!o[i]&&m>2&&(s[i]=o[i-1]||o[i+1])}}};function part(d,fn,ramp2,o={}){
const s=layer();fn(s);let a=104,b=80,c=-1,e=-1;for(let i=0;i<s.length;i++)if(s[i]){const x=i%104,y=(i-x)/104;x<a&&(a=x),x>c&&(c=x),y<b&&(b=y),y>e&&(e=y)}if(c<0)return s;a=Math.max(
0,a-1),b=Math.max(0,b-1),c=Math.min(103,c+1),e=Math.min(79,e+1),o.tidy!==!1&&tidy(s,a,b,c,e);const g=(x,y)=>x<0||y<0||x>=104||y>=80?null:s[y*104+x],[dk,base,hi]=ramp2.length>2?ramp2:
ramp2.length>1?[ramp2[0],ramp2[1],ramp2[1]]:[ramp2[0],ramp2[0],ramp2[0]],n=o.n??1,q=Math.ceil(n*.7),h=Math.max(1,n-1);for(let y=b;y<=e;y++)for(let x=a;x<=c;x++)g(x,y)?d[y*104+x]=s[y*
104+x]!==1?s[y*104+x]:!g(x,y+n)||!g(x+h,y)||!g(x+q,y+q)?dk:!g(x,y-1)||!g(x-1,y-1)?hi:base:o.ink!==null&&(g(x-1,y)||g(x+1,y)||g(x,y-1)||g(x,y+1))&&(d[y*104+x]=o.ink||INK);return s}const inked=(d,x,y,rows,pal,flip2)=>part(
d,l=>art(l,x,y,rows,pal,flip2),[WHITE],{tidy:!1}),POST={b:"#33479c",h:"#6b82d6",s:"#22306e",r:"#dc4654",q:"#a82438",k:"#23222f",y:"#ffc83d",w:"#fff0b0"},badge=(d,x,y,big)=>art(d,x-
(big?3:2),y-2,big?["...w...","..wyy..","wwyyyyy",".yyyyy.",".yy.yy."]:["..w..","wyyyy",".yyy.","yy.yy"],POST),satchel=(d,x,y,w,h,tilt=0)=>{const a=w/2,box=(u,v,p,q)=>[[x+u,y+v],[x+
p,y+v],[x+p+tilt,y+q],[x+u+tilt,y+q]];part(d,l=>poly(l,[[x-a+2.6,y-2.4],[x+a-3,y-3.6],[x+a-2,y+2],[x-a+3,y+2]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,box(-a,0,a,h)),[
POST.q,POST.r,"#ff8a86"],{tidy:!1}),line(d,x-a+1+tilt*.5,y+h*.55,x+a-1+tilt*.5,y+h*.55,POST.q),badge(d,x+tilt*.5,y+h*.5,w>13)},shadow=(d,cx,w,k=1)=>{for(let i=0;i<2;i++)for(let x=Math.
round(cx-w);x<=cx+w;x++){const j=Math.round(56+i+20)*104+x+16;x+16>=0&&x+16<104&&!d[j]&&Math.abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.
sin(TAU*(f*n/48+o)),DEG=Math.PI/180,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+
2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,a,b)*(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{
if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp(k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.
floor(f/n)%2?1:-1;return lerp(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp(v,q[i],
clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(x)+16,cy=Math.round(y)+20,s=layer(),
side2=(l,i)=>!l[i-1]||!l[i+1]||!l[i-104]||!l[i+104];let edge=0,ink=0,n=0;for(let i=104;i<8216;i++)t[i]&&side2(t,i)&&(edge++,t[i]===INK&&ink++);for(let v=0;v<80;v++)for(let u=0;u<104;u++){
const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&q>=0&&p<104&&q<80&&t[q*104+p];c&&(s[v*104+u]=c,n++)}if(ink>edge*.6){if(n<14)return;const o=s.slice();for(let i=104;i<
8216;i++)!s[i]&&[i-1,i+1,i-104,i+104].some(j=>s[j]&&s[j]!==INK)&&(o[i]=INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;
const seen=new Uint8Array(8320);for(let s=0;s<t.length;s++)if(t[s]&&!seen[s]){const q=[s];seen[s]=1;let l=104,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%104,y=q[h]/104|0;l=Math.
min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)for(let u=x-1;u<x+2;u++){const i=v*104+u;u>=0&&v>=0&&u<104&&v<80&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(
q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/104|0;for(let y=b-Math.ceil((b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*104+Math.
round(m+(x-m)/k),j=y*104+x;mine.has(i)&&!(free&&d[j])&&(d[j]=t[i])}}},ground=(d,fn,y=55)=>{const t=layer();fn(t);for(let i=0;i<104*(y+20+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{
if(k<=0)return;const t=layer();fn(t);let top=0;for(;top<80&&!t.slice(top*104,top*104+104).some(c=>c);)top++;const b=y+20,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)
for(let u=0;u<104;u++){const c=t[(v-s)*104+u];c&&(d[v*104+u]=c)}if(k<1)for(const q of[-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","\
#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568\
b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots2,c)=>{
for(const[x,y,t]of spots2){const k=(f+t)%48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big)=>art(d,x,y,big?[".##.##.","#######","#######",".#####.","..###..",".\
..#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step2=8)=>{for(let i=0;i<n;i++){const k=f-a-i*step2;k<0||k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*
.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","###\
#"]:["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=55)=>{if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),
k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;
const z=1+k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&
raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{const k=f-k0;if(!(k<0||k>20)){for(let i=0;i<14;i++){const a=i*TAU/
14+.2,z=Math.sqrt(k)*4.2;raw(d,x+Math.cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5]),k<15&&raw(d,x+Math.cos(a+.2)*z*.6,y+Math.sin(a+
.2)*z*.5+k*k*.02,["#ffd166","#b496f5","#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h)=>{if(!ROOM)return[x,y];const lo=38-ROOM[0]+2,hi=38+ROOM[1]-w-2;return[
Math.max(lo,Math.min(x,Math.max(lo,hi))),Math.max(y,55-ROOM[2]+2)]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(x0,y0,w,h+2);return grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(
()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw2?.(x,
y,d2)}))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.","#.#","#.#"],"!":["#","#","#",".",
"#"],"?":["##.","..#",".#.","...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..","##.","#..","###"],".":[".",".",
".",".","#"],Y:["#.#","#.#",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"]," ":[".."],P:["##.","#.#","##.",
"#..","#.."],R:["##.","#.#","##.","#.#","#.#"],D:["##.","#.#","#.#","#.#","##."],S:[".##","#..",".#.","..#","##."],T:["###",".#.",".#.",".#.",".#."],Q:["###","#.#","#.#","###","..#"],
U:["#.#","#.#","#.#","#.#","###"],C:[".##","#..","#..","#..",".##"],L:["#..","#..","#..","#..","###"],M:["#...#","##.##","#.#.#","#...#","#...#"],W:["#...#","#...#","#.#.#","##.##",
"#...#"],V:["#.#","#.#","#.#","#.#",".#."],J:["..#","..#","..#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],",":[".",".",".","#","#"],1:[".#","##",".#",".#",".#"],2:["##.","..#",
".#.","#..","###"],3:["##.","..#",".#.","..#","##."],4:["#.#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],7:["###","..#",".#.",".#.",".#."],0:["###","#.#","#.#","#.#",
"###"]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{for(const k of MIRROR?[...t].reverse():t)still(()=>art(
d,x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{for(let i=0;i<3;i++){const a=TAU*
(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..\
kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),bread:(d,x,y)=>part(d,l=>{rect(l,
x-4,y-4,9,5),rect(l,x-3,y-6,7,2)},["#b9783a","#e6b06a","#f8d9a2"]),crumb:(d,x,y)=>part(d,l=>{rect(l,x-1,y-2,3,2),rect(l,x,y-1,3,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1}),grass:(d,x,y)=>part(
d,l=>{for(const[i,h]of[[-3,5],[-1,8],[1,7],[3,4]])line(l,x+i*.4,y,x+i,y-h,1,2)},GREEN,{tidy:!1}),corn:(d,x,y)=>{part(d,l=>ell(l,x,y-5,2.6,5),GOLD);for(let i=0;i<4;i++)put(d,x-1+i%2*
2,y-8+i*2,GOLD[0]);part(d,l=>blob(l,[[x-4,y-5],[x-1,y-2],[x+1,y-2],[x+4,y-5],[x+2,y+1],[x-2,y+1]]),GREEN)},melon:(d,x,y,k=3)=>{part(d,l=>poly(l,[[x-7,y-7],[x+8,y-7],[x+5,y-2],[x+2,
y+.9],[x-2,y+.9],[x-5,y-2]]),["#2c7a4b","#46b06a","#46b06a"]),poly(d,[[x-5,y-7],[x+6,y-7],[x+3,y-2],[x+1,y-.9],[x-1,y-.9],[x-3,y-2]],"#ff5f6d");for(const[i,j]of[[-2,-5],[1,-4],[3,-6],
[0,-2]])put(d,x+i,y+j,INK)},pear:(d,x,y,bare=0)=>{part(d,l=>ell(l,x,y-4.6,4.8,5.4),["#a01f58","#d93d7a","#ff8fb0"]),rect(d,x-2,y-11,5,1,"#46b06a"),rect(d,x-1,y-12,3,1,"#2c7a4b");for(const[
i,j]of[[-2,-7],[1,-8],[2,-4],[-1,-3]])put(d,x+i,y+j,"#ffe0a8");if(bare!==1)for(const[i,j]of[[-6,-7],[-7,-8],[-6,-3],[-7,-2],[6,-7],[7,-8],[6,-3],[7,-2],[-4,-11],[-5,-12],[4,-11],[5,
-12]])put(d,x+i,y+j,"#fff3d6")},yuzu:(d,x,y)=>{part(d,l=>ell(l,x,y-3,3.4,3.2),["#d9821e","#ffb02e","#ffd98a"]),rect(d,x,y-7,2,1,"#46b06a")},mug:(d,x,y)=>{part(d,l=>{rect(l,x+3,y-5,
3,1),rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2a")},fish:(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),
poly(l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},BLUE,{tidy:!1}),put(d,x-2,y-2,INK)},gift:(d,x,y)=>{part(d,l=>rect(l,x-5,y-8,11,9),REDS,{tidy:!1}),rect(d,x-5,y-9,11,2,REDS[2]),rect(d,x,y-9,
2,10,GOLD[1]),part(d,l=>{rect(l,x-3,y-12,3,2),rect(l,x+2,y-12,3,2)},GOLD,{tidy:!1})},egg:(d,x,y,gold)=>part(d,l=>ell(l,x,y-3.4,3.4,4.2),gold?GOLD:["#c9b79a","#f4e7d0","#ffffff"]),ball:(d,x,y,a=0)=>part(
d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<=20&&raw(l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%
2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{
part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(d,x-1,y-9,4,2,WHITE),rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,
6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>{part(d,l=>{rect(l,x,y-7,5,6),rect(l,x-5,y-3,10,3)},["#5a3fa8","#8b62e0","#b496f5"],{tidy:!1}),rect(d,x-5,
y,10,1,WHITE)}},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#12664e","#23966f","#5fd3a3"],LINES="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones,opt,b=0)=>{const m=Math.round(
Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones,{tidy:!1,
...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);for(let j=n-1;j>1;j-=
2)on(3,8,j,LINES)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);return}if(page(
leaf(12,0,6,C),5),k>=1)page(leaf(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf(u,v,5,C);u<-2?page(on,4):u>3&&on(Math.round(u*.35),Math.round(u*
.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",PAPER,WHITE],{ink:"\
#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-s(2,0)],
[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left,how)=>{
if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y,how);const t=layer();ITEMS[item](t,x,y,how);let a=104,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%104),b=Math.max(b,i%
104));const lim=v=>Math.round(lerp(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%104,v=i/104|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},ID="noodle",NAME="\
Noodle",SHADE=38,WIDE=20,PULL=54,SLOTS={head:[],neck:[],full:[]},wears=o=>(o.outfit||"plain").split("+"),fox=(F,WH,PK,TIP,far,back2)=>{const L=far||[mix(F[0],INK,.3),mix(F[0],F[1],
.18),mix(F[0],F[1],.4)];return{F,L:F,H:F,T:F,WH,PK,TIP,FL:L,EB:back2||L,PW:[mix(WH[0],INK,.14),WH[0],WH[1]]}},COLOURS={sand:fox(["#c98548","#f0bf7c","#ffe2ae"],["#e0cdb2","#fff4e2",
"#ffffff"],["#d9786c","#f2a493","#f9bfae"],["#3d2a2b","#5c4040","#7d5a55"],["#8f5830","#b97a41","#c98548"]),snow:fox(["#b3bfd6","#eef3fb","#ffffff"],["#cdd6e8","#ffffff","#ffffff"],
["#d98a9a","#f5b3bd","#ffd3d8"],["#5a6684","#8593b3","#aebbd6"]),red:fox(["#a8431c","#e2703a","#ff9d63"],["#e0cdb2","#fff4e2","#ffffff"],["#a84f4a","#d9807a","#f0a59d"],["#241a20",
"#3f2f37","#66505a"]),ash:fox(["#6b6c86","#a3a5bd","#d3d5e6"],["#c6c4d6","#f4f3fb","#ffffff"],["#c0728a","#e59db0","#f8c4d0"],["#262333","#403c55","#625d7c"]),coal:fox(["#2b2740","\
#4b4668","#746e98"],["#a79fc4","#d9d3ee","#f6f3ff"],["#8c4f7c","#c07aa8","#e0a3cb"],["#e0a53a","#ffd166","#fff0b0"]),galaxy:fox(["#4a2f96","#7a55d4","#b08cff"],["#c3b4ec","#efe8ff",
"#ffffff"],["#c04f9b","#f07fc4","#ffb3e0"],["#2a7fb0","#5cc8ec","#b9f0ff"]),undecoded:fox(["#3f8f86","#7fd4bd","#c4f7dc"],["#b9d8d8","#f3fffa","#ffffff"],["#cf6f8f","#ffa3b8","#ffd\
0d8"],["#a8478f","#e07fc8","#ffb8ec"])},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,thin:0,long:0,by:0,a:0,b:0,str:0,sq:0,sit:0,lie:0,hx:0,hy:0,ha:0,face:1,ny:0,beak:0,puff:0,chew:0,lx:0,ly:0,
e1:0,e2:0,wind:0,flop:0,tail:0,tx:0,ty:0,fluff:0,wrap:0,noise:0,l1x:0,l1y:0,l2x:0,l2y:0,l3x:0,l3y:0,l4x:0,l4y:0},turn2=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*
s+y*c]},CX=24,CY=35,UPX=10,UPY=4,sat=P=>P.sit>.5,place=(P,x,y)=>{const[p,q]=turn2(x-38,y-43,P.rot);return[38+p+P.dx,43+q+P.dy]},side=P=>Math.round(P.face*2),headAt=P=>[CX+UPX*P.sit+
P.hx-P.str,CY-UPY*P.sit+P.hy+P.by+P.a*(sat(P)?0:1)],spot=(P,x,y)=>{const[u,v]=turn2(x,y,P.ha*DEG),[a,b]=headAt(P);return place(P,a+u,b+v)},LIP=6,tip=P=>spot(P,-side(P),LIP+Math.round(
P.ny)),reach=(x,y,more={})=>({hx:x-CX-UPX*(more.sit||0)+Math.round((more.face??1)*2),hy:y-CY+UPY*(more.sit||0)-LIP-(more.by||0)-(more.a||0),...more}),PAWS=[[30.7,53.4],[37.3,53.4]],
shoulder=(P,i)=>[34+(i<2?-4.2:4.2),42.4+P.by],REACH=15,hand=(P,i)=>{const u=PAWS[i-1][0]+(i<2?P.l1x:P.l2x),v=PAWS[i-1][1]+(i<2?P.l1y:P.l2y),[x,y]=shoulder(P,i),k=v>52.4?1:Math.min(
1,REACH/(Math.hypot(u-x,v-y)||1));return[x+(u-x)*k,y+(v-y)*k]},palm=(P,i)=>place(P,...hand(P,i)),paws=(a,b,more)=>({sit:1,face:0,...a&&{l1x:a[0]-PAWS[0][0],l1y:a[1]-PAWS[0][1]},...b&&
{l2x:b[0]-PAWS[1][0],l2y:b[1]-PAWS[1][1]},...more}),swap=(d,s,t,from,to)=>{for(let i=0;i<t.length;i++)if(t[i]&&s[i]){const k=from.indexOf(d[i]);k>=0&&(d[i]=to[k])}},cat4=(a,b,c,d,t)=>[
0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)),tube=(l,p,w0,w1=w0,c=1)=>{const q=[p[0],...p,p[p.length-1]],n=p.length-1;for(let i=0;i<
n;i++)for(let t=0;t<=1;t+=.05){const[u,v]=at(...cat4(q[i],q[i+1],q[i+2],q[i+3],t)),r=(w0+(w1-w0)*(i+t)/n)/2;for(let y=Math.floor(v-r);y<=v+r;y++)for(let x=Math.floor(u-r);x<=u+r;x++)
(x+.5-u)**2+(y+.5-v)**2<=r*r+.2&&raw(l,x,y,c)}},ear=(d,x,y,u,v,w,m,C,back2)=>{const q=Math.hypot(u-x,v-y),a=(u-x)/q,b=(v-y)/q,on=(t,s2)=>[x+a*q*t-b*s2*m,y+b*q*t+a*s2*m],s=part(d,l=>blob(
l,[on(-.04,w*.6),on(.3,w*1.02),on(.62,w*.84),on(.88,w*.36),on(1,0),on(.9,-w*.32),on(.62,-w*.8),on(.3,-w),on(-.04,-w*.6)]),back2?C.EB:C.H,{n:2});if(back2)return s;const i=layer(),k=.66;
blob(i,[on(.02,w*k*.6),on(.32,w*k),on(.6,w*k*.78),on(.84,w*.16),on(.84,-w*.12),on(.6,-w*k*.72),on(.32,-w*k*.96),on(.02,-w*k*.6)]),i.forEach((c,n)=>{c&&s[n]&&(d[n]=!i[n-1]||!i[n-104]?
C.PK[0]:C.PK[1])});const f=layer();return poly(f,[on(0,w*.75),on(.3,w*.74),on(.62,w*.5),on(.42,w*.3),on(.46,w*.02),on(.26,w*.02),on(.2,-w*.3),on(0,-w*.2)]),f.forEach((c,n)=>{c&&i[n]&&
s[n]&&(d[n]=!f[n+104]||!f[n+1]?C.WH[0]:C.WH[1])}),s},EARS=[[15,-27],[21.6,-22.2],[25,-13],[26,-3],[19,8]],earTip=v=>{v=clamp(v,-1,3)+1;const i=Math.min(3,Math.floor(v)),t=v-i;return[
0,1].map(k=>lerp(EARS[i][k],EARS[i+1][k],t))},earTips=P=>{const s=P.face<-.2?-1:1,w=P.wind,one=(v,m)=>{const q=m*s>0,[x,y]=earTip(v);return[lerp(m*x,s*(q?28:3),w),lerp(y,q?-12:-26,
w)]};return[one(s>0?P.e1:P.e2,1),one(s>0?P.e2:P.e1,-1)]},earsOn=(d,P,C,o)=>{const s=P.face<-.2?-1:1,[R,L]=earTips(P),fold=P.flop>.1;for(const[t,m]of[[R,1],[L,-1]]){if(fold&&m===-s){
folded(d,m,C,P.flop);continue}const back2=o.earsBack||t[1]>3;ear(d,CX+m*7,CY-5,CX+t[0],CY+t[1],m===s?7.4:7,-m,C,back2)}},folded=(d,m,C,k)=>{const X=x=>CX+m*x,th=clamp((k-.1)/.9)*2.62,
c=Math.cos(th),g=Math.sin(th/1.67)*.9,u=14.6+7.4*c+8.4*g,v=-14-9.4*c+5*g;if(c>.12){ear(d,X(7),CY-5,X(u),CY+v,7,-m,C);return}const t=layer(),cut=layer();ear(t,X(7),CY-5,X(21),CY-21.6,
7,-m,C),poly(cut,[[X(8),CY-21.4],[X(22),CY-9.6],[X(24),CY+4],[X(-6),CY+4],[X(-4),CY-21.4]]),t.forEach((q,i)=>{q&&cut[i]&&(d[i]=q)}),part(d,l=>{tube(l,[[X(10.6),CY-17.6],[X(15.6),CY-
15.4],[X(19.6),CY-11]],4.4,4.4),poly(l,[[X(9.4),CY-16.6],[X(16),CY-17.4],[X(21.6),CY-11],[X(lerp(21.6,u,.6)+1),CY+lerp(-10,v,.6)],[X(u+.6),CY+v+.6],[X(u-1),CY+v],[X(lerp(10,u,.5)-.4),
CY+lerp(-15,v,.5)+1]])},C.H,{n:2})},tailPart=(d,p,a,b,C)=>{const n=p.length,[x,y]=p[n-1],[u,v]=p[n-2],q=Math.hypot(x-u,y-v)||1,i=(x-u)/q,j=(y-v)/q,s=part(d,l=>{tube(l,p,a,b),tube(l,
[[x,y],[x+i*4,y+j*4],[x+i*8,y+j*8]],b*.94,2)},C.T,{n:3}),t=layer(),[X,Y]=at(x,y),I=M[0]*i+M[2]*j,J=M[1]*i+M[3]*j;for(let r=0;r<80;r++)for(let c=0;c<104;c++){const e=(c-16-X)*I+(r-20-
Y)*J,f=-(c-16-X)*J+(r-20-Y)*I;Math.abs(f)<b&&e>-.6+2*Math.abs((f+40)%4/2-1)&&e<16&&(t[r*104+c]=1)}return swap(d,s,t,C.T,C.TIP),s.end=[X+7*I,Y+7*J],s},NOISY=["#8f8aa8","#5b5678","#d\
9d5ea","#64b5f6","#ff7a7a","#ffd24a","#7fcf8d","#b39ddb","#f79bee"],rnd=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},unfinished=(d,s,k,f)=>{const z=Math.
floor(f/3)%7,[u,v]=[s.end[0]+16,s.end[1]+20],full=i=>s[i]||s[i-1]||s[i+1]||s[i-104]||s[i+104];for(let y=0;y<80;y+=2)for(let x=0;x<104;x+=2){const c=[0,1,104,105].map(i=>y*104+x+i),
n=c.filter(i=>i<s.length&&full(i)).length;if(!n)continue;const p=k*1.35-Math.hypot(x-u,y-v)/34;if(!(rnd(x,y)*.34>p))if(n>1){const q=NOISY[Math.floor(rnd(x+3+z,y+7)*NOISY.length)];for(const i of c)
d[i]=q}else for(const i of c)full(i)&&(d[i]=null)}},limb=(d,s,fn,C,[fx,fy],ty,o={})=>{const far=o.far,ramp2=o.ramp||(far?C.FL:C.L),was=d.slice(),t=part(d,fn,ramp2),low=at(fx,fy-7)[1]+
20,top=at(fx,ty)[1]+20;if(s)for(let i=0;i<d.length;i++){if(!s[i])continue;const y=i/104|0;t[i]?y<low?d[i]=was[i]===ramp2[2]?ramp2[2]:d[i]===ramp2[0]&&y>top?ramp2[0]:ramp2[1]:d[i]===
ramp2[2]&&(d[i]=ramp2[1]):d[i]===INK&&was[i]!==INK&&(d[i]=(t[i-1]||t[i-104])&&y>top?ramp2[0]:was[i])}const w=layer(),to=o.paw||(far?C.PW:C.WH),[r,q]=o.sock||[5,1.5];return poly(w,[
[fx-r,fy-q],[fx+r,fy-q],[fx+r,fy+4],[fx-r,fy+4]]),swap(d,t,w,ramp2,to),t},joint=(a,b,p,q,m)=>{const x=b[0]-a[0],y=b[1]-a[1],D=Math.max(.1,Math.hypot(x,y)),e=Math.min(D,p+q-.01),k=(p*
p-q*q+e*e)/(2*e),h=Math.sqrt(Math.max(0,p*p-k*k)),g=D>e?D*p/(p+q):k;return[a[0]+x/D*g-y/D*h*m,a[1]+y/D*g+x/D*h*m]},paw=(l,x,y)=>ell(l,x-.9,y,2.9,1.7),fore=(d,s,x,y,[fx,fy],C,o)=>{const w=[
fx+.6,fy-1.6],e=joint([x,y],w,5,4.4,-1);return limb(d,s,l=>{tube(l,[[x,y],e],7,4.6),tube(l,[e,w],4.4,3.4),tube(l,[w,[fx,fy]],3.4),paw(l,fx,fy)},C,[fx,fy],y,o)},hind=(d,s,x,y,[fx,fy],C,o)=>{
const h=[fx+1.9,fy-3.6],k=joint([x,y],h,5.4,4.4,1);return limb(d,s,l=>{ell(l,x,y,4.8,4.4),tube(l,[[x,y],k],8.6,5.6),tube(l,[k,h],5.2,3.6),tube(l,[h,[fx,fy]],3.5),paw(l,fx,fy)},C,[fx,
fy],y-1,o)},wideArm=(P,i)=>{const[u,v]=hand(P,i);return v<45+P.by&&Math.abs(u-34)>11},elbow=(a,b,r,m)=>[-1,1].map(k=>joint(a,b,r,r,k)).sort((p,q)=>q[1]+q[0]*m*.9-p[1]-p[0]*m*.9)[0],
foreleg=(d,s,C,o,fn,white,top)=>{const was=d.slice(),L=o.ramp||C.L,F=o.paw||C.WH,edge=mix(L[0],INK,.42),t=part(d,fn,L),w=layer();white(w);for(let n=0;n<t.length;n++)!t[n]&&d[n]===INK&&
was[n]!==INK&&s&&s[n]&&(t[n-1]||t[n+1]||t[n-104]||t[n+104])&&(d[n]=(n/104|0)-20<top?was[n]:edge);return swap(d,t,w,L,F),t},arm=(d,s,P,i,C,o={})=>{const m=i<2?-1:1,Y=P.by,[u,v]=hand(
P,i),[x,y]=shoulder(P,i);if(v>52.4){const p=34+m*3.1+(u-PAWS[i-1][0]);return foreleg(d,s,C,o,l=>{tube(l,[[34+m*3.6,y-.4],[p,53]],4.6,3.6),ell(l,p-.1,53.6,2.5,1.7)},w=>rect(w,Math.round(
p)-5,50,10,7),46+Y)}const D=Math.hypot(u-x,v-y),low=v>y+1,e=low?[(x+u)/2+m*.8,(y+v)/2]:elbow([x,y],[u,v],Math.max(6.2,D/2+.3),m),q=Math.hypot(u-e[0],v-e[1])||1,I=(u-e[0])/q,J=(v-e[1])/
q;return foreleg(d,s,C,o,l=>{tube(l,[[x,y],e],4.8,4.2),tube(l,[e,[u,v]],4.2,3.4),ell(l,u+I*.6,v+J*.6+.3,2.5,2.2)},w=>{for(let a=-9;a<=9;a+=.5)for(let b=-4.4;b<=6;b+=.5)put(w,u+I*b-
J*a,v+J*b+I*a,1)},44+Y)},BODY=[[26,40],[32,37.6],[40,38],[47,38.4],[52,41.8],[52.6,46],[48,48.4],[40,47.8],[32,49.4],[26.6,47.4]],DOWN=[[23,45],[31,40],[40,38.4],[49,41.6],[54,47],
[50,54],[46,55],[40,55.6],[32,55.6],[23,55.6]],FRONTAL=[1,1,.5,0,0,0,0,.5,1,1],SEAT=[[29.4,38],[34,36.6],[38.6,38],[41,43],[44.6,48],[45.6,52.4],[42.6,55],[34,54],[25.4,55],[22.4,52.4],
[23.4,48],[27,43]],TAILS={stand:[[[47,43],[55,45.4],[61.6,41],[63,33.4]],[[47,44],[56,48],[64,49],[70,46]],[[48,45],[56,50.6],[56,51.6],[47,51.6]],[[49,47],[44,51],[31,51.2],[17,50.4]]],
lie:[[[52,49],[61,51],[68,50],[73,45]],[[52,49],[61,51.4],[66,51],[68,49]],[[53,49],[60,51.6],[58,52],[48,52]],[[53,50],[45,51.4],[31,51.4],[16,50.4]]],sit:[[[40,52],[50,51.6],[57,
47.6],[59,39]],[[41,52],[50,52],[57,51.6],[61,48]],[[43,52],[50,52.6],[47,52.6],[38,52]],[[45.6,51.4],[38,52.4],[27,49],[22.6,39]]]},tailPath=P=>{const one=l=>{const v=clamp(P.wrap)*
3,i=Math.min(2,Math.floor(v));return l[i].map((p,n)=>p.map((c,k)=>lerp(c,l[i+1][n][k],v-i)))},u=one(TAILS.stand),up=sat(P)?one(TAILS.sit):P.lie>0?one(TAILS.lie).map((p,n)=>p.map((c,k)=>lerp(
u[n][k],c,P.lie))):u,still2=1-.7*clamp(P.wrap*2-1),dy=P.by+(sat(P)?0:P.b);return up.map(([x,y],i)=>[x+P.tail*[0,.5,1.3,2.8][i]*still2+P.tx*[0,.2,.6,1][i]+(sat(P)?0:P.str*[1,1,1,1][i]),
y+dy*[1,1,1,1][i]*(1-clamp(P.wrap)*(sat(P)?0:1))+P.ty*[0,.2,.6,1][i]])},tailWide=P=>{const w=clamp(P.wrap),z=P.fluff*3,[a,b]=sat(P)?[lerp(5.6,7,w),lerp(13.4,11.6,w)]:P.lie>.5?[lerp(
5.6,8,w),9.4+(1-w)*3]:[lerp(5.6,6.4,w),lerp(13.4,9.6,w)];return[a+z,b+z]},bib=(d,x,y,C)=>part(d,l=>poly(l,[[x-5,y-4],[x+5,y-4],[x+5.4,y+1],[x+2.6,y+1.4],[x+1,y+5],[x-1.6,y+2.6],[x-
4,y+4],[x-4.6,y+.6]]),C.WH,{tidy:!1}),headFrame=(P,fn)=>{const[x,y]=headAt(P);inFrame(x-CX,y-CY,P.ha*DEG,CX,CY,fn)},HEADSHAPE=(t,q)=>[[-6,-7.6],[0,-8.6],[6,-7.6],[10.4,-3],[11.4+q*
.6,1.4],[14+q,4.6],[9.4+q*1.4,6+q*.4],[6+q,8.4],[-t*.6,9.6],[-6-t*.4-q,8],[-9.6-t*.3-q*1.4,5.6+q*.4],[-13.4-q,4.4],[-11.4-q*.6,1],[-10.4,-3]].map(([x,y])=>[CX+x,CY+y]),EYES="#17131\
f",faceOn=(d,P,C,o,suit)=>{const n0=-side(P),h=Math.round(P.ny);level(CX,CY,(cx,cy)=>{const x=cx+n0,y=cy+h,px=(c2,...a)=>a.forEach(([u,v,w=1,g2=1])=>rect(d,x+u,y+v,w,g2,c2)),e=o.eye||
P.eye||"calm",l=Math.round(clamp(P.lx,-1,1)),F=C.H,WH=C.WH;if(suit?.eyes)suit.eyes(d,P,C,px,e,l);else{if(!suit?.nobrow)for(const m of[-1,1])px(WH[1],[Math.round(m*5.4-.5),e==="wide"?
-6:-5,2,1]);for(const m of[-1,1]){const u=m<0?-7:4,k=Array.isArray(e)?e[m<0?0:1]:e;k==="shut"?px(EYES,[u-1,0],[u,1,3,1],[u+3,0]):k==="glad"?px(EYES,[u-1,0],[u,-1,3,1],[u+3,0]):k===
"tight"?px(EYES,...m<0?[[u,-2],[u+1,-1],[u+2,0],[u+1,1],[u,2]]:[[u+2,-2],[u+1,-1],[u,0],[u+1,1],[u+2,2]]):k==="dizzy"?px(EYES,[u,-2],[u+2,-2],[u+1,-1],[u,0],[u+2,0]):k==="wide"?(px(
EYES,[u,-4,3,1],[u-1,-3,5,5],[u,2,3,1]),px(WHITE,[u,-3,3,5]),px(EYES,[u+1+l,-2+Math.round(clamp(P.ly,-1,1)),1,3])):k==="open"?(px(EYES,[u,-3,3,5],[u-1,-2,1,3]),px(WHITE,[u+(l>0?1:0),
-3,1,2])):k==="sad"?(px(EYES,[u,-1,3,3],[u+(m<0?3:-1),-2],[u+(m<0?2:0),-2]),px(WHITE,[u+l,0])):k==="cross"?(px(EYES,[u,0,3,2],[u+(m<0?2:-1),0,2,1],[u+(m<0?0:1),-1,2,1],[u+(m<0?-1:3),
-2]),px(WHITE,[u+1+l,1])):k==="heart"?px("#ff4d6d",[u-1,-2,2,1],[u+2,-2,2,1],[u-1,-1,5,1],[u,0,3,1],[u+1,1]):(px(EYES,[u-1,-1,5,1],[u,0,3,2]),px(WHITE,[u+1+l,0]),px(F[0],[u,-2,4,1]))}}
if(suit?.nomouth)return;px(EYES,[-1,3,3,1],[0,4]),px("#6b5560",[-1,3]),(P.blush||!["wide","cross","sad"].includes(e))&&px(suit?.cheek||"#f0957f",[-9,3,2,1],[8,3,2,1]);const b=clamp(
Math.max(P.beak,o.talk||0)),c=Math.round(P.chew),g=P.grin,r="#ff8fa3";b>.7?(px(EYES,[-2,5,5,4]),px(r,[-1,7,3,2]),px(WHITE,[-2,5],[2,5])):b>.4?(px(EYES,[-2,5,5,1],[-1,6,3,2]),px(r,[
0,7])):b>.15?px(EYES,[-1,6,2,2]):g==="flat"?px(EYES,[-1+c,6,3,1]):g==="down"?px(EYES,[-2,7],[-1,6,3,1],[2,7]):g==="wobble"?px(EYES,[-3,7],[-2,6],[-1,7],[0,6],[1,7],[2,6]):g==="tong\
ue"?(px(EYES,[-2,5],[-1,6],[0,5],[1,6],[2,5]),px(r,[0,6,2,2])):px(EYES,[-2+c,5],[-1+c,6],[c,5],[1+c,6],[2+c,5])})},headPart=(d,P,C,o,suit)=>{const t=side(P),n=CX-t,h=Math.round(P.ny),
s=part(d,l=>{blob(l,HEADSHAPE(t,P.puff*1.6)),suit?.skull?.(l,P)},C.H,{n:2});if(!suit?.nomask){const m=layer();poly(m,[[CX-18,CY+2.4+h],[n-6,CY+2.6+h],[n-2.6,CY+1+h],[n-1.4,CY-2+h],
[n+1.4,CY-2+h],[n+2.6,CY+1+h],[n+7,CY+2.6+h],[CX+18,CY+2.4+h],[CX+12,CY+13],[CX-12,CY+13]]),swap(d,s,m,C.H,C.WH)}return suit?.paint?.(d,s,P,C,o),s},SUITS={},HATS={},NECKS={},onTop={},
dye=(d,s,c,fn)=>{const[a,b,e,g,u,v]=M,D=a*g-b*e;for(let i=0;i<s.length;i++){if(!s[i])continue;const t=c.indexOf(d[i]);if(t<0)continue;const x=i%104-16-u,y=(i/104|0)-20-v,r=fn((g*x-
e*y)/D,(a*y-b*x)/D);r&&(d[i]=r[t])}},TOPY=CY-8.6,hatArt=(d,h,x,y,mirrored)=>{const[rows,c,pal,deep=0]=h,w=rows[0].length,a=Math.atan2(M[1],M[0]),X=mirrored?x-(w-1-c):x-c,Y=y-rows.length+
deep;if(Math.abs(a)>.5)return inked(d,X,Y,rows,pal,mirrored);const[u,v]=at(x,y),s=Math.sin(a),k=Math.cos(a)||1;part(d,l=>rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(!pal[q])return;
const p=mirrored?w-1-i:i,dx=X+p-x,dy=Y+j-y;raw(l,Math.round(u)+dx-Math.round(s*(dy+.5)),Math.round(v)+dy+Math.round(s/k*dx),pal[q])})),[WHITE],{tidy:!1})},wear=(d,P,o,suit)=>{const s=P.
face<-.2,X=CX-Math.round(side(P)/2),y=TOPY+(suit?.tall||0);for(const k of wears(o))HATS[k]&&hatArt(d,!side(P)&&HATS[HATS[k].front]||HATS[k],X,y,s);suit?.hat?.(d,P,X);for(const k of wears(
o))onTop[k]?.(d,P,X)},GLASS=10,pressed=(P,fn)=>{if(!P.thin&&!P.long)return fn();const o=M,a=1-P.thin,b=1+P.long;M=[o[0]*a,o[1]*b,o[2]*a,o[3]*b,GLASS+(o[4]-GLASS)*a,43+(o[5]-43)*b];
try{fn()}finally{M=o}},LENT={},tailor={bite:["eat","noodles"],head:(id,p)=>{p?HATS[id]=[p.rows,p.x,p.pal,p.h-1-p.y+1]:delete HATS[id]},neck:(id,p)=>{p?LENT[id]=p:delete LENT[id]},colour:(id,c)=>{
if(c){const q=COLOURS.sand;COLOURS[id]=fox(c,q.WH,q.PK,[mix(c[0],INK,.7),mix(c[0],INK,.5),mix(c[0],INK,.3)])}else delete COLOURS[id]}},hung=(d,x,y,p,mirrored)=>{const[u,v]=at(x,y);
still(()=>inked(d,Math.round(u)-(mirrored?p.w-1-p.x:p.x),Math.round(v)-p.y,p.rows,p.pal,mirrored))},suitOf=o=>SUITS[wears(o).find(k=>SUITS[k])],furOf=o=>{const c=COLOURS[o.colour]||
COLOURS.sand;return{H:c.H,EB:c.EB}},toneOf=o=>({...COLOURS[o.colour]||COLOURS.sand,...suitOf(o)?.c}),neckAt=P=>{const[x,y]=headAt(P),t=side(P);return sat(P)?[x+(34-x)*.4,Math.max(41+
P.by,Math.min(y+9.4,46))]:[lerp(x+2+t*.4,30,.4),Math.min(y+9.8,50)]},band=(d,P,C,h=3,w=7)=>{const[x,y]=neckAt(P),X=Math.round(x),Y=Math.round(y);return flat(d,C,l=>{for(let i=-w;i<=
w;i++)rect(l,X+i,Y-Math.round(2.2*(i/w)**2)-1,1,h)}),[X,Y+h-2]};function figure(d,P,o={}){P.f=o.f??P._?.f??0;for(const k of["dx","dy","hx","hy","by","a","b","str"])P[k]=Math.round(
P[k]);const on=wears(o),suit=suitOf(o),C=toneOf(o),up=sat(P),lies=!up&&P.lie,front=P.wrap>.4,X={P,o,suit,C};pressed(P,()=>inFrame(P.dx,P.dy,P.rot,38,43,()=>{const Y=P.by,tl=()=>{if(suit?.
notail)return;const s=tailPart(d,tailPath(P),...tailWide(P),C);suit?.tail?.(d,s,P,C),P.noise>.02&&unfinished(d,s,P.noise,P.f)},boots=suit?.boots||on.map(k=>HATS[k]?.boots||NECKS[k]?.
boots).find(Boolean),lo=far=>({far,...suit?.sock&&{sock:suit.sock},...boots&&{paw:far?boots.map(c=>mix(c,INK,.2)):boots}});suit?.back?.(d,P,X);for(const k of on)NECKS[k]?.back?.(d,
P,X);o.behind?.(d),front||tl();let shape;if(up){for(const m of[-1,1]){const x=34+m*11.4+(m<0?P.l3x:P.l4x),y=54+(m<0?P.l3y:P.l4y);suit?.nolegs||limb(d,null,l=>{ell(l,x,y,3.8,1.8),y<
52.6&&tube(l,[[34+m*7,51],[x,y]],5,4)},C,[x,y+.4],0,lo())}if(shape=part(d,l=>{blob(l,SEAT.map(([x,y],i)=>[x+(P.sq&&[4,5,9,10].includes(i)?i>6?-.7:.7:0),y>50?y:y+Y])),suit?.shape?.(
l,P,X)},C.F,{n:2}),!suit?.smooth)for(const m of[-1,1])for(const[x,y]of[[9.4,45],[8.4,45],[7.4,46],[6.4,47],[6.4,48],[5.4,49],[5.4,50],[5.4,51],[6.4,52]])put(d,34+m*x-.5,y,C.F[0]);if(!suit?.
nobib&&!suit?.smooth){const l=layer();blob(l,[[31,40],[37,40],[38.4,45],[38.4,50],[36,54],[32,54],[29.6,50],[29.6,45]]),l.forEach((c,n)=>{c&&shape[n]&&C.F.includes(d[n])&&(d[n]=l[n+
1]&&l[n+104]?C.WH[1]:C.WH[0])})}if(!suit?.nobib&&hand(P,2)[0]>31&&hand(P,1)[0]<37){const was=d.slice(),t=bib(d,34+Math.round(P.hx*.3),42+Y,C);for(let n=0;n<d.length;n++)shape[n]&&!t[n]&&
d[n]===INK&&(d[n]=C.WH.includes(was[n])?C.WH[0]:was[n])}suit?.on?.(d,P,X,shape)}else{const x0=P.str,sh=43.6+Y+P.a,hp=43+Y+P.b,hide=suit?.nolegs;lies<.7&&!hide&&(fore(d,null,35-x0,sh+
.4,[35.6+P.l2x,53.4+P.l2y],C,lo(1)),hind(d,null,44+x0,hp,[44.4+P.l4x,53.4+P.l4y],C,lo(1))),shape=part(d,l=>{blob(l,BODY.map(([u,v],i)=>{const t=FRONTAL[i];return[u+(t-.5)*-2*x0,v+P.
a*t+P.b*(1-t)+Y+(P.sq&&i>6?.6:0)].map((c,k)=>lerp(c,DOWN[i][k],lies))})),suit?.shape?.(l,P,X)},C.F,{n:3}),lies<.7?(hide||fore(d,shape,31-x0,sh,[30.4+P.l1x,53.6+P.l1y],C,lo()),suit?.
nobib||bib(d,27-x0+Math.round(P.hx*.4),Math.round(44+Y+P.a+P.hy*.3),C),hide||hind(d,shape,48+x0,hp,[50+P.l3x,53.6+P.l3y],C,lo())):hide||(suit?.nobib||bib(d,25,47,C),limb(d,shape,l=>{
tube(l,[[30,50],[25,53],[18.6,53.8]],5,3.6),ell(l,18,53.9,3,1.7)},C,[18,54],99,{...lo(),sock:[4,2]}),limb(d,shape,l=>{ell(l,45,49,5.6,5),tube(l,[[46,53],[40,53.9]],4,3.4),ell(l,39,
53.9,3,1.7)},C,[39,54],48,{...lo(),sock:[4,2]})),suit?.on?.(d,P,X,shape)}X.shape=shape;const necks=()=>{for(const k of on)if(NECKS[k]?.draw?.(d,P,X),LENT[k]){const q=LENT[k],[x,y]=neckAt(
P);q.cord&&band(d,P,[q.cord.colours[1],q.cord.colours[0],mix(q.cord.colours[0],WHITE,.4)],2),hung(d,x-side(P)*.5,Math.min(y+(q.cord?2:1),hem(P)-(q.h-1-q.y)),q,P.face<0)}};up||necks(),
suit?.over?.(d,P,X),o.wear?.(d);const[hx,hy]=headAt(P),high=up?[1,2].filter(i=>{const[u,v]=hand(P,i);return!wideArm(P,i)&&v<hy+8&&Math.abs(u-hx)<13}):[],wide=up?[1,2].filter(i=>wideArm(
P,i)):[],arms=l=>{if(!suit?.nolegs)for(const i of l)arm(d,shape,P,i,C,suit?.barehands?{...lo(),paw:void 0}:lo()),suit?.sleeve?.(d,P,X,i)};if(up&&(arms(front?wide:[1,2].filter(i=>!high.
includes(i))),necks()),o.headless||headFrame(P,()=>{o.behindHead?.(d),suit?.petals?.(d,P),suit?.noears||earsOn(d,P,suit?.ownears?{...C,...furOf(o)}:C,{earsBack:o.earsBack});const s=X.
head=headPart(d,P,C,o,suit);faceOn(d,P,C,o,suit),suit?.face?.(d,P,X,s),P.nohat||wear(d,P,o,suit),o.onHead?.(d,P)}),up||(suit?.last?.(d,P,X),o.held?.(d)),front&&tl(),up&&(arms(front?
[1,2].filter(i=>!wide.includes(i)):high),suit?.last?.(d,P,X),o.held?.(d),o.grip)){const was=d.slice(),l=o.grip.filter(i=>hand(P,i)[1]<51);arms(l.filter(i=>!high.includes(i))),X.head&&
X.head.forEach((c,n)=>{c&&(d[n]=was[n])}),arms(l.filter(i=>high.includes(i)))}}))}const given=o=>!!(o?.inHand||o?.lying),pull=(a,k,P)=>{const[tx]=a.at,id=a.item,p=holdOf(id),y0=clamp(
55-(p.h-1-p.y),30,50),dn=go(k,.1,.28),up=go(k,.54,.68),put2=go(k,.7,.84),w=bump(k,.1,.28,.88,1),stir=bump(k,.26,.3,.48,.54),j=stir*Math.sin(k*50);P.wrap=Math.max(P.wrap*go(k,.8,1),
go(k,0,.22)*(1-go(k,.62,.88))),P.sit*=go(k,.86,1),P.lie*=go(k,.86,1);const hx=lerp(-5,tx-22,put2),hy=lerp(lerp(8,0,up),y0-41,put2);return P.hx=lerp(P.hx,hx,w)+1.4*j,P.hy=lerp(P.hy,
hy+stir*(Math.sin(k*34)>0?1:0),w),P.a=lerp(P.a,2*dn*(1-up),w),P.ha=lerp(P.ha,6*j,w),P.face=lerp(P.face,1,w),P.ny=0,P.e1=lerp(P.e1,.8*dn*(1-up)+.5*j,w),P.e2=lerp(P.e2,.8*dn*(1-up)-.5*
j,w),P.eye=stir>.1?"shut":up>.3&&k<.8?"glad":void 0,P.ty=1.4*j,P.beak=0,{x:tx,y:55,size:k>.46?1:0,held:go(k,.86,.92),k}},KIDS2=["sand","snow","red","ash","galaxy"],pup=(d,x,y,f,o={})=>{
const C=COLOURS[KIDS2[(o.kind||0)%5]],w=o.walk?Math.sin(f*TAU/12):0,hop=o.walk&&f%12<6?1:0,Y=y-hop,up=(o.up||0)+(f%48>40?1:0),t=o.wag?Math.round(1.5*Math.sin(f*TAU/8)):0;part(d,l=>{
tube(l,[[x+3,Y-4],[x+6.4,Y-4],[x+8.6+t,Y-8]],2.6,4.6)},C.T);{const[u,v]=[x+8.6+t,Y-10];rect(d,Math.round(u)-1,Math.round(v),3,2,C.TIP[1])}for(const[i,m2]of[[-2,1],[3,-1]])part(d,l=>rect(
l,Math.round(x+i+w*m2*1.4),y-2,2,3),C.FL,{tidy:!1});part(d,l=>{ell(l,x+1,Y-4,4.4,2.8)},C.F),rect(d,x-3,Y-4,3,3,C.WH[1]);for(const[i,m2]of[[-1,-1],[4,1]])part(d,l=>rect(l,Math.round(
x+i+w*m2*1.4),y-1,2,2),C.WH,{tidy:!1});const hx=x-3,hy=Y-9+(o.low?3:0);for(const m2 of[-1,1]){const u=hx+m2*(7-up),v=hy-9.4-up,s2=part(d,l=>poly(l,[[hx+m2*1,hy-1],[hx+m2*5.6,hy-1.4],
[u+m2*1.2,v+3],[u,v],[hx+m2*2.4,v+4]]),C.H,{tidy:!1}),i=layer();line(i,hx+m2*3.6,hy-4,u-m2*.8,v+3.4,1,2),i.forEach((c,n)=>{c&&s2[n]&&(d[n]=C.PK[1])})}const s=part(d,l=>{ell(l,hx+.5,
hy,5.2,3.9)},C.H),m=layer();rect(m,hx-6,hy+1,13,4),swap(d,s,m,C.H,C.WH),o.shut||f%60>57?(rect(d,hx-3,hy,2,1,INK),rect(d,hx+2,hy,2,1,INK)):(rect(d,hx-3,hy-1,2,2,INK),rect(d,hx+2,hy-
1,2,2,INK),rect(d,hx-3,hy-1,1,1,WHITE),rect(d,hx+2,hy-1,1,1,WHITE)),rect(d,hx,hy+1,1,1,INK),o.open&&(rect(d,hx-1,hy+2,3,2,INK),rect(d,hx,hy+3,1,1,"#ff8fa3"))},SILVER=["#7d7f97","#b\
9bccf","#f0f2fa"],CHINA=["#b9c3e2","#f3f6fd","#ffffff"],LINEN=["#cfd6ea","#ffffff","#ffffff"],NAVY=["#1c2036","#2d3557","#4d5a8c"],PINE=["#12664e","#23966f","#5fd3a3"],ROSE=["#d255\
7f","#ff8fb0","#ffd0dc"],TEAL=["#176a78","#2aa3ad","#8be0da"],STRAW=["#c9962e","#f0c659","#ffeaa6"],CREAM=["#d9cfae",PAPER,WHITE],row=(d,x,y,c,...l)=>l.forEach(([i,j,w=1,h=1])=>rect(
d,x+i,y+j,w,h,c)),flat=(d,c,fn)=>part(d,fn,c,{tidy:!1});Object.assign(ITEMS,{popcorn:(d,x,y,k=1)=>{flat(d,["#e8c55a","#fff2c4",WHITE],l=>{for(const[i,j]of[[0,-7],[-3,-8],[3,-8],[0,
-10]].slice(0,Math.ceil(4*k)))ell(l,x+i,y+j,1.9,1.9)}),flat(d,REDS,l=>poly(l,[[x-5,y-7],[x+6,y-7],[x+4,y+.9],[x-3,y+.9]])),row(d,x,y,WHITE,[-3,-6,1,7],[0,-6,2,7],[4,-6,1,5])},hammer:(d,x,y)=>{
flat(d,WOOD,l=>rect(l,x-1,y-11,2,12)),flat(d,SILVER,l=>rect(l,x-5,y-13,9,4))},keyboard:(d,x,y)=>{flat(d,["#8a86a8","#c9c5de","#efedf8"],l=>poly(l,[[x-9,y-3],[x+10,y-3],[x+12,y+.9],
[x-11,y+.9]]));for(const[j,n,a]of[[-3,8,-8],[-1,9,-9]])for(let i=0;i<n;i++)rect(d,x+a+i*2.2,y+j,1,1,"#5b55a0")},sheet:(d,x,y,n=[],over)=>{flat(d,CREAM,t=>poly(t,[[x-9,y+.9],[x+10,y+
.9],[x+13,y-6],[x-6,y-6]])),n.forEach((k,i)=>{k>.05&&rect(d,x+9-i-Math.round((over?22:12)*k),y-5+i*2,Math.round((over?22:12)*k),1,"#5b55a0")})},pencil:(d,x,y)=>{flat(d,GOLD,l=>rect(
l,x-1,y-11,2,9)),rect(d,x-1,y-12,2,2,ROSE[1]),rect(d,x-1,y-2,2,1,"#f8d9a2"),rect(d,x-1,y-1,1,2,INK)},lamp:(d,x,y,on=0)=>{if(flat(d,GREY,l=>{rect(l,x-5,y-1,11,2),rect(l,x,y-24,1,24)}),
on)for(let i=0;i<9;i++)for(let j=-i-4;j<=i+5;j++)(i+j)%2===0&&raw(d,x+j,y-24+i,"#ffe08a");flat(d,["#b5472a","#ec7a4b","#ffb48a"],l=>poly(l,[[x-3,y-34],[x+4,y-34],[x+8,y-25],[x-7,y-
25]])),on&&rect(d,x-1,y-24,3,1,WHITE)},plant:(d,x,y)=>{flat(d,["#2c7a4b","#46b06a","#8fe0a0"],l=>{for(const[u,v]of[[-7,-19],[-2,-25],[4,-23],[8,-16],[-9,-13]])blob(l,[[x,y-8],[x+u*
.6-2,y+v*.6-3],[x+u,y+v],[x+u*.6+2,y+v*.6-2]])}),flat(d,["#7a3a22","#b8623a","#e08b5c"],l=>{rect(l,x-6,y-8,13,2),poly(l,[[x-5,y-6],[x+6,y-6],[x+4,y+.9],[x-3,y+.9]])})},bell:(d,x,y,a=0)=>inFrame(
x,y-7,a,0,0,()=>{flat(d,GOLD,l=>{poly(l,[[-2,0],[3,0],[4,5],[-3,5]]),rect(l,-4,5,9,1)}),rect(d,0,6,2,2,GOLD[0])}),bowl:(d,x,y,k=0,c="#6cb6f2")=>{flat(d,TEAL,l=>{rect(l,x-7,y-4,15,2),
rect(l,x-6,y-2,13,3)}),k>0&&rect(d,x-6,y-4,Math.round(13*k),1,c),rect(d,x-4,y-1,7,1,TEAL[2])},camera:(d,x,y)=>{flat(d,NAVY,l=>{rect(l,x-5,y-6,11,7),rect(l,x-2,y-8,4,2)}),part(d,l=>ell(
l,x,y-2.6,2.4,2.4),SILVER),ell(d,x,y-2.6,1.2,1.2,"#bfe6ff"),rect(d,x+4,y-5,1,1,REDS[1])},fluff:(d,x,y)=>{const c=coat(LOOK);part(d,l=>{ell(l,x-1.6,y-2.4,3,2.8),ell(l,x+2,y-3,3,3)},
c),rect(d,x-1,y-3,2,1,c[0])}});const note=(d,x,y,c="#b496f5")=>art(d,x,y,[".##",".#.",".#.","##.","##."],{"#":c}),notes=(d,f,L,l)=>{for(const[x,y,o,c]of l){const k=(f+o)%L;k<34&&note(
d,x-k*.15+2*Math.sin(k/5),y-k*.5,c)}},PINKW=["#c763bd","#f79bee","#ffc8f8"],VIOLET=["#5a3fa8","#8b62e0","#b496f5"],ORANGE=["#c9601a","#f58a35","#ffb668"],WIRES=[PINKW,GOLD,BLUE,GREEN,
ORANGE,VIOLET],BOX=["#23222e","#3b3a4c","#5a5970"],wireOf=(d,p,c=PINKW,w=2.8,ends=3)=>{p.length>1&&part(d,l=>tube(l,p,w),c),ends&1&&plugOf(d,...p[0],c),ends&2&&plugOf(d,...p[p.length-
1],c)},plugOf=(d,x,y,c=PINKW)=>{part(d,l=>ell(l,x,y,2.2,2.2),c),rect(d,Math.round(x)-1,Math.round(y)-1,2,2,INK)},boxOf=(d,x,y,w=15,h=12,c=VIOLET,k=9,o={})=>{flat(d,o.c||BOX,l=>rect(
l,x-(w>>1),y-h+1,w,h));const a=x-(w>>1),b=y-h+1;rect(d,a,b,w,3,c[1]),rect(d,a,b,w,1,c[2]);for(let i=0;i*3+5<h;i++)i<k&&rect(d,a+3,b+5+i*3,i%2?w-8:w-6,1,o.line||"#8d8ba6");o.dots!==
0&&(rect(d,a-1,b+4,2,2,PINKW[1]),rect(d,a+w-1,b+4,2,2,GOLD[1])),o.fn?.(d,a,b)};Object.assign(ITEMS,{noodles:(d,x,y,k=1)=>{k>.1&&(flat(d,["#d79a2e","#ffe08a","#fff3c4"],l=>{ell(l,x-
2,y-8,4,2.4),ell(l,x+3,y-8,4,2.2)}),row(d,x,y,"#d79a2e",[-4,-8,2],[0,-9,2],[4,-8,2]),k>.6&&(ell(d,x+3,y-9,1.6,1.2,WHITE),put(d,x+3,y-9,ORANGE[1]),rect(d,x-5,y-10,2,2,GREEN[1]))),flat(
d,REDS,l=>{rect(l,x-8,y-7,17,2),rect(l,x-7,y-5,15,2),rect(l,x-6,y-3,13,2),rect(l,x-3,y-1,7,2)}),row(d,x,y,WHITE,[-6,-5,2,1],[-2,-5,2,1],[2,-5,2,1],[6,-5,1,1])},date:(d,x,y)=>{for(const[
i,j]of[[-3,-1],[3,-2],[0,-4]])part(d,l=>ell(l,x+i,y+j-1,2.8,2.2),["#5f2f1a","#96512c","#d08a55"]);rect(d,x,y-9,1,3,GREEN[1]),rect(d,x+1,y-9,2,1,GREEN[2])},pancake:(d,x,y)=>{for(let i=0;i<
3;i++)flat(d,["#c98a3a","#f0c070","#ffe2a8"],l=>rect(l,x-6,y-2-i*3,13,3));rect(d,x-5,y-9,11,1,"#b86a1c"),rect(d,x-3,y-8,2,4,"#b86a1c"),rect(d,x+3,y-8,1,6,"#b86a1c"),flat(d,GOLD,l=>rect(
l,x-1,y-11,4,2))},cricket:(d,x,y)=>{flat(d,GREEN,l=>{ell(l,x,y-2,4,1.8),line(l,x+2,y-3,x+4,y-6),line(l,x+4,y-6,x+6,y)}),rect(d,x-3,y-3,1,1,INK),line(d,x-4,y-4,x-6,y-7,INK)},box:(d,x,y)=>boxOf(
d,x,y),spool:(d,x,y,a=0)=>{part(d,l=>ell(l,x,y-4,5,4.8),PINKW);for(const[i,j,w]of[[-3,-6,5],[-3,-3,6],[-1,-1,4]])rect(d,x+i+(Math.sin(a+j)>0?1:0),y+j,w,1,PINKW[0]);rect(d,x+1,y-7,2,
1,PINKW[2])},dice:(d,x,y,n=5)=>{flat(d,["#c9c5de",WHITE,WHITE],l=>rect(l,x-4,y-8,9,9));const P=[[0,0]],S=[[-1,-1],[1,1]],Q=[[1,-1],[-1,1]],R=[[-1,0],[1,0]];for(const[i,j]of[[],P,S,
[...P,...S],[...S,...Q],[...P,...S,...Q],[...S,...Q,...R]][n])rect(d,x+i*2.6-.5,y-4+j*2.6-.5,2,2,REDS[1])},horn:(d,x,y)=>{flat(d,GOLD,l=>{poly(l,[[x-8,y-9],[x-6,y-9],[x+4,y-4],[x+8,
y-3],[x+8,y-1],[x+3,y-1.4],[x-6,y+.9],[x-8,y+.9]])}),rect(d,x-7,y-8,1,8,GOLD[0])},spade:(d,x,y)=>{flat(d,WOOD,l=>{rect(l,x,y-15,2,9),rect(l,x-2,y-17,6,2)}),flat(d,REDS,l=>poly(l,[[
x-3,y-7],[x+5,y-7],[x+5,y-2],[x+1,y+.9],[x-3,y-2]]))},bucket:(d,x,y)=>{flat(d,BLUE,l=>poly(l,[[x-6,y-8],[x+7,y-8],[x+5,y+.9],[x-4,y+.9]])),rect(d,x-5,y-8,11,1,BLUE[2]),star(d,x,y-4,
1,GOLD[1])},musicbox:(d,x,y,a=0)=>{flat(d,SILVER,l=>{line(l,x+7,y-4,x+9+2*Math.cos(a),y-4+3*Math.sin(a))}),flat(d,WOOD,l=>rect(l,x-7,y-7,14,8)),rect(d,x-7,y-5,14,1,WOOD[0]),art(d,x-
2,y-4,["#.#","###",".#."],{"#":ROSE[1]})},jigsaw:(d,x,y)=>{flat(d,TEAL,l=>{rect(l,x-4,y-7,9,8),rect(l,x-1,y-10,3,3)}),rect(d,x+3,y-4,2,2,INK)},pillow:(d,x,y)=>{part(d,l=>blob(l,[[x-
9,y-7],[x,y-6],[x+9,y-7],[x+8,y-3],[x+9,y+.9],[x,y],[x-9,y+.9],[x-8,y-3]]),["#cfc3e6","#f6f0ff",WHITE]),row(d,x,y,VIOLET[2],[-5,-4],[-1,-3],[3,-4],[5,-2],[-3,-2])},ticket:(d,x,y)=>{
flat(d,CREAM,l=>rect(l,x-6,y-7,13,8)),word(d,x-5,y-5,"4","#5b55a0"),word(d,x-1,y-5,"0","#5b55a0"),word(d,x+3,y-5,"7","#5b55a0")},letter:(d,x,y)=>{flat(d,CREAM,l=>rect(l,x-6,y-7,13,
8)),line(d,x-6,y-7,x,y-3,CREAM[0]),line(d,x+6,y-7,x,y-3,CREAM[0]),rect(d,x-1,y-4,2,2,REDS[1])},clock:(d,x,y,a=0)=>{flat(d,GOLD,l=>{ell(l,x-4,y-10,2,1.6),ell(l,x+4,y-10,2,1.6),rect(
l,x-4,y-1,2,2),rect(l,x+3,y-1,2,2)}),part(d,l=>ell(l,x,y-5,5,5),REDS),ell(d,x,y-5,3.4,3.4,WHITE),line(d,x,y-5,x+2*Math.sin(a),y-5-2*Math.cos(a),INK),rect(d,x,y-7,1,2,INK)},static:(d,x,y)=>ITEMS.
picture(d,x,y,0),picture:(d,x,y,k=1,n=0)=>{flat(d,WOOD,l=>rect(l,x-9,y-15,19,16)),rect(d,x-7,y-13,15,12,"#fbf5ea"),scenery(d,x-7,y-13,15,12,k,n)},needle:(d,x,y)=>{flat(d,SILVER,l=>rect(
l,x,y-12,1,13))},plugs:(d,x,y)=>{wireOf(d,[[x-6,y-2],[x-1,y-5],[x+2,y-1],[x+7,y-3]],GOLD,2.4)}});const scenery=(d,x,y,w,h,k,f=0)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=rnd(
i>>1,j>>1),sun2=Math.hypot(i-w*.7,j-h*.32)<h*.19,hill=j>h*(.62+.14*Math.sin(i/w*5)),far=j>h*(.5+.12*Math.sin(i/w*4+2)),c=sun2?"#fff0b0":hill?"#e8a552":far?"#c9784a":j<h*.3?"#6b5bc4":
"#e08aa8";rect(d,x+i,y+j,1,1,k>=1||q<k*1.1-.05?c:NOISY[Math.floor(rnd((i>>1)+f,(j>>1)+5)*NOISY.length)])}},HP={r:"#d62f3f",R:"#a81b2c",p:"#f0616a",w:"#ffffff",l:"#c9cbe6",b:"#2d355\
7",B:"#1c2036",n:"#4d5a8c",y:"#ffc94d",Y:"#c98a1b",h:"#ffe9a0",g:"#46b06a",G:"#2c7a4b",i:"#8fe0a0",o:"#f58a35",O:"#c9601a",q:"#ffb668",t:"#2aa3ad",T:"#176a78",u:"#8be0da",k:"#17131\
f",s:"#b9bccf",S:"#7d7f97",a:"#f0c659",A:"#c9962e",e:"#ffeaa6",m:"#ff8fb0",c:"#d2557f",C:"#ffd0dc",v:"#8b62e0",V:"#5a3fa8",x:"#b496f5",d:"#8a5a34",D:"#5f3b20",f:"#b98154",z:"#fbf5e\
a"};Object.assign(HATS,{beanie:[[".....ww.....","....wwwl....","....oool....","..ooqooooO..",".oqqoooooOO.",".oqoooooooO.","zlzlzlzlzlzl","zlzlzlzlzlzl"],6,HP,4],nightcap:[["......\
vvvvvv.....","....vvxvvvvvvv...","...wwwwwwwwwwwV..","..vxxvvvvVvvvvVV.","..wwwwwwwV.wwwll.",".vxxvvvvvV..VvVV.",".wwwwwwwwl...VVV.","zzzzzzzzzzzz.VVV.","zlzlzlzlzlzl.www.","......\
........yhy","..............yyY","...............Y."],6,HP,7],santa:[["......rrrrrr.....","....rrprrrrrrr...","...rpprrrrrrrrR..","..rpprrrrRrrrrRR.","..rprrrrrR.RrrRR.",".rpprrrrr\
R..RrRR.",".rprrrrrrR...rRR.","wwwwwwwwwwww.www.","wllwllwllwllwwwwl",".............wwwl","..............ll."],6,HP,6],witch:[["........VV....","......vvVVV...",".....vvV..V...",".\
...vxvV......","....vxvvV.....","...vxvvvV.....","..oooohooOO...","..ooohwhoOO...","vxvvvvhvvvvvVV",".VVVVVVVVVVVV."],6,HP,3],party:[["....hyh....","...yhwhy...","....hyh....","...\
.mmc....","....mCmc...","...uuuuT...","...mCmmc...","..mCmmmmc..","..uuuuuuT..",".mCmmmmmcc."],5,HP,3],bunny:[[".ww....ww.","wCmw..wCmw","wCmw..wCmw","wCmw..wCmw","wCmw..wCml","wCm\
w..wCml",".wml..wml.","..mmmmmm..",".mm....mm."],5,HP,2],bowl:[["..ss..........","...ss..eeae...","....eaeaeeae..","...eaeeaeaeea.",".rrrrrrrrrrrR.",".rwrrwrrwrrwR.",".rrwrrwrrwrrR\
.","..rrrrrrrrrR..","...RRRRRRRR...","....zzzzzz...."],7,HP,2],fez:[[".....k.....","..rrrrrrk..","..rprrrRk..","..rprrrRk..",".rpprrrRRy.",".rprrrrrRy.",".rrrrrrrRy."],5,HP,3],pith:[
[".....zz.....","...zzzzzl...","..zwzzzzll..",".zwwzzzzzll.",".zwzzzzzzll.",".dddddddddd.","zzzzzzzzzzzl",".llllllllll."],6,HP,4],chef:[["..www..www..",".wwwwwwwwwl.","wwwwlwwwlwwl",
"wwwwlwwwlwwl",".wwwwwwwwll.","..wwwwwwwl..","..wwwwwwwl..","..zlllllll.."],6,HP,2],crown:[["y....y....y","yy..yhy..yY","yhy.yhy.yhY","yhyyyhyyyyY","yryyytyyyrY","YYYYYYYYYYY"],5,HP,
2],wreath:[["....mm..xx....",".yy.mhm.xhx.oo","yhygmmggxxgoho","gyyggggGggGgoo",".gGgGgGgGgGgG."],7,HP,3],leaf:[["......oo......","...o.oqo..o...","..oqooqooqo...","...oqqyqqoO...",
".oooqqyqqoooO.","..oqqqyqqqoO..","....ooyOOO....","......d......."],6,HP,3],loader:[[".kkkkkkkkkkkk.","kTTTTTTTTTTTTk","kuuTTTTTTTTTTk","kknnnnnnnnnnkk","hynbbbbbbbbnmm","hynbyyyy\
ybbnmm","kknbbbbbbbbnkk","iinbmmmmmmbnkk","iinbbbbbbbbnkk",".kkkkkkkkkkkk."],7,HP,2],propel:[[".","."],0,HP,0]}),delete HATS.propel;const brow=(P,X)=>X-Math.round(side(P)*.3);Object.
assign(onTop,{sleepmask:(d,P,X)=>{const x=brow(P,X),down=P.eye==="shut"&&(P.lie>.5||P.beak>.5),y=CY-(down?2:10),m=P.face<-.2?-1:1;flat(d,NAVY,l=>rect(l,x-9,y+1,19,2)),flat(d,VIOLET,
l=>{rect(l,x-7,y,15,4),rect(l,x-6,y+4,5,1),rect(l,x+2,y+4,5,1)});for(const k of[-6,3])rect(d,x+k,y+1,1,1,WHITE),rect(d,x+k+1,y+2,2,1,WHITE),rect(d,x+k+3,y+1,1,1,WHITE)},goggles:(d,P,X)=>{
const x=brow(P,X),y=CY-11;flat(d,["#5f3b20","#8a5a34","#b98154"],l=>rect(l,x-10,y+2,21,2));for(const k of[-7,2])flat(d,GOLD,l=>{rect(l,x+k,y,6,6)}),rect(d,x+k+1,y+1,4,4,"#2aa3ad"),
rect(d,x+k+1,y+1,2,1,WHITE),rect(d,x+k+1,y+2,1,1,"#8be0da")},hearts:(d,P,X)=>{flat(d,ROSE,l=>{rect(l,X-6,CY-9,13,2)});for(const m of[-1,1]){const w=Math.round(Math.sin((P.f||0)/5+m)),
h=at(X,CY-17)[1]>50?1:5;line(d,X+m*3,CY-10,X+m*5+w,CY-10-h,INK),inked(d,X+m*5+w-(m<0?3:1),CY-15-h,["rr.rr","rprrr","rrrrR",".rrR.","..R.."],HP)}},earmuffs:(d,P)=>{const at2=([x,y],m)=>[
CX+lerp(m*7,x,.52),CY-5+(y+5)*.52],[R,L]=earTips(P),a=at2(L,-1),b=at2(R,1);flat(d,SILVER,l=>{tube(l,[a,[CX-6,CY-9],[CX,CY-10.4],[CX+6,CY-9],b],2,2)});for(const[x,y]of[a,b]){part(d,
l=>ell(l,x,y,4.4,4.4),["#d2557f","#ff8fb0","#ffd0dc"]);for(const[i,j]of[[-2,1],[1,-1],[1,2],[-1,-2]])rect(d,Math.round(x)+i,Math.round(y)+j,1,1,"#ffd0dc")}}});const hem=(P,x)=>(sat(
P)?53:P.lie>.5?54:55)-(x||0),swing=P=>Math.round(1.2*Math.sin((P.f||0)/6)*(P.rot?0:1)),beads=(d,P,n,w,r,col)=>{const[x,y]=neckAt(P);for(let i=0;i<n;i++){const t=i/(n-1)*2-1;part(d,
l=>ell(l,x+t*w,y+2.6-3.4*t*t+1,r,r),col[i%col.length],{tidy:!1})}};NECKS.pillow={draw:(d,P)=>{const[x,y]=neckAt(P),X=Math.round(x),Y=Math.round(y);part(d,l=>{tube(l,[[X-10,Y-4],[X-
9,Y+1],[X-3,Y+3],[X+4,Y+3],[X+10,Y+1],[X+11,Y-4]],6,6)},TEAL,{n:2});for(const[i,j]of[[-9,0],[-4,3],[2,3],[8,1]])rect(d,X+i,Y+j,2,1,"#8be0da")}},NECKS.scarf={draw:(d,P)=>{const[X,Y]=band(
d,P,REDS,4,9),s=swing(P),n=clamp(hem(P)-Y,3,8),u=X+(P.face<0?-5:4);for(let i=-8;i<9;i+=4)rect(d,X+i,Y-2-Math.round(2.2*(i/9)**2),2,4,WHITE);flat(d,REDS,l=>poly(l,[[u-2,Y],[u+3,Y],[
u+3+s,Y+n],[u-2+s,Y+n]]));for(let i=2;i<n-1;i+=3)rect(d,u-2+Math.round(s*i/n),Y+i,5,1,WHITE);for(let i=-2;i<3;i+=2)rect(d,u+i+s,Y+n,1,1,REDS[2])}},NECKS.wires={draw:(d,P)=>{const[x,
y]=neckAt(P),X=Math.round(x),Y=Math.round(y),s=swing(P);[[PINKW,-1],[GOLD,1],[BLUE,3]].forEach(([c,j])=>part(d,l=>{for(let i=-9;i<=9;i++)rect(l,X+i,Y+j-Math.round(2.4*(i/9)**2),1,2)},
c,{tidy:!1}));for(const[i,c,n]of[[-3,PINKW,5],[4,BLUE,7]]){const v=Math.min(Y+4+n,hem(P)-1);part(d,l=>curve(l,[[X+i,Y+3],[X+i-1,Y+5],[X+i+1+s,v-3],[X+i+s,v]],1.6,1.6),c,{tidy:!1}),
part(d,l=>ell(l,X+i+s,v,1.6,1.6),c,{tidy:!1})}}},NECKS.bell={draw:(d,P)=>{const[X,Y]=band(d,P,REDS,3,8);planted(X+swing(P)*.5,Math.min(Y+7,hem(P)),(x,y)=>ITEMS.bell(d,x,y,0))}},NECKS.
ticket={draw:(d,P)=>{const[x,y]=neckAt(P),X=Math.round(x),Y=Math.round(y),s=Math.round(swing(P)*.5);part(d,l=>{for(let i=-8;i<=8;i++)rect(l,X+i,Y-Math.round(2.2*(i/8)**2),1,2)},BLUE,
{tidy:!1}),M[3]>.4&&planted(X-7+s,Math.min(Y+3,hem(P)-7),(u,v)=>{flat(d,CREAM,l=>rect(l,u,v,15,8)),rect(d,u,v,15,1,"#5b9bec"),word(d,u+2,v+2,"407")})}},NECKS.bow={draw:(d,P)=>{const[
x,y]=neckAt(P);band(d,P,CREAM,2,7),planted(x-5,Math.min(y+1,hem(P)-6),(u,v)=>inked(d,u,v,[".tt.....tt.","tuut...tuut","tutttuttttt","tttTTtTTttt","tTTT...TTTT",".TT.....TT."],HP))}},
NECKS.bandana={draw:(d,P)=>{const[X,Y]=band(d,P,ORANGE,3,9),n=clamp(hem(P)-Y,4,8);part(d,l=>poly(l,[[X-7,Y-1],[X+8,Y-1],[X+1+swing(P)*.5,Y+n]]),ORANGE,{tidy:!1});for(const[i,j]of[[
-6,-2],[-2,1],[3,1],[0,4],[6,-2]])j<n-1&&rect(d,X+i,Y+j,1,1,WHITE)}},NECKS.lei={draw:(d,P)=>{beads(d,P,7,10,2.5,[ROSE,GOLD,["#c9cbe6","#ffffff","#ffffff"],ORANGE]);const[x,y]=neckAt(
P);for(let i=0;i<7;i++){const t=i/6*2-1;rect(d,Math.round(x+t*10),Math.round(y+3.6-3.4*t*t),1,1,i%2?"#c98a1b":"#ffe9a0")}}},NECKS.locket={draw:(d,P)=>{const[X,Y]=band(d,P,GOLD,1,7);
planted(X-3+swing(P)*.5,Math.min(Y+2,hem(P)-6),(x,y)=>inked(d,x,y,["rr...rr","rprrrrr","rprrrrR",".rrrrR.","..rrR..","...R..."].map(r=>r.replace(/r/g,"m").replace(/R/g,"c").replace(
/p/g,"C")),HP))}},NECKS.phones={draw:(d,P)=>{const[x,y]=neckAt(P),X=Math.round(x),Y=Math.round(y);part(d,l=>{for(let i=-9;i<=9;i++)rect(l,X+i,Y+1-Math.round(3*(i/9)**2),1,2)},BOX,{
tidy:!1});for(const m of[-1,1])part(d,l=>ell(l,X+m*8,Y+2,2.8,3.6),VIOLET,{tidy:!1}),rect(d,X+m*8,Y+1,1,3,"#d9c9ff")}};const hoodOn=(R,o={})=>(d,s,P,C,k)=>{const F=furOf(k).H,cx=CX-
side(P)*.8,cy=CY+(o.y??2.4)+P.ny*.5,rx=o.rx??10.4,ry=o.ry??7.6,q=(x,y)=>((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2,T=o.trim||[R[0],R[0],R[0]];dye(d,s,C.WH,(x,y)=>q(x,y)<1?null:q(x,y)<1.3?
T:R),dye(d,s,C.H,(x,y)=>q(x,y)<1?F:q(x,y)<1.3?T:o.fn&&o.fn(x,y)||R)},onBody=(P,u,v)=>{if(sat(P))return[24.6+19*u,42+P.by+12*v];const l=P.lie,y=P.by+lerp(P.a,P.b,u)*(1-l);return[lerp(
28,27,l)+23*u+P.str*(u*2-1),lerp(39+8.6*v,42+12*v,l)+y]},spots=(d,P,s,list,fn)=>{const l=layer();for(const[u,v,...r]of list){const[x,y]=onBody(P,u,v);fn(l,x,y,...r)}l.forEach((c,i)=>{
c&&s[i]&&d[i]!==INK&&(d[i]=c)})},stripes=(R,S,k,up)=>(d,P,X)=>dye(d,X.shape,R,(x,y)=>((up?y-P.by:x)%(k*2)+k*2)%(k*2)<k?S:null),DV=["#5a419c","#8264cf","#a98ff0"],PATCH={y:["#d79a1f",
"#ffd24a","#ffe88f"],b:["#3f86c9","#64b5f6","#a5d6ff"],r:["#c94a55","#ff7a7a","#ffb0ac"]},quilt=(d,s,seams2,patches)=>{for(const[p,k]of patches){const m=layer();poly(m,p),swap(d,s,
m,DV,PATCH[k])}const t=layer();for(const l of seams2)tube(t,l,1,1);t.forEach((c,i)=>{if(c&&s[i]){for(const q of[DV,...Object.values(PATCH)])if(q.includes(d[i])){d[i]=q[0];break}}})},
SOCK=["#c94a55","#ff7a7a","#ffb0ac"];SUITS.duvet={ownears:1,nobib:1,smooth:1,barehands:1,boots:SOCK,c:{F:DV,L:DV,FL:DV.map(c=>mix(c,INK,.2)),H:DV},back:(d,P)=>{if(SUITS.duvet.nolegs=
!sat(P),sat(P))return;const y=P.by;for(const[x,v,far]of P.lie>.5?[[18,54]]:[[35.6+P.l2x,53.4+P.l2y,1],[44.4+P.l4x,53.4+P.l4y,1],[30.4+P.l1x,53.6+P.l1y],[50+P.l3x,53.6+P.l3y]])part(
d,l=>{rect(l,x-1.6,v-6,4,6),paw(l,x,v)},far?SOCK.map(c=>mix(c,INK,.2)):SOCK)},shape:(l,P)=>{const y=P.by,w=Math.round(Math.sin((P.f||0)/5)*(P.speed||P.l1x?1:0));if(sat(P))return blob(
l,[[34,27+y],[43,31+y],[48,39+y],[52,49],[54,54],[44,53.4],[34,52.6],[24,53.4],[14,54],[16,49],[20,39+y],[25,31+y]]);if(P.lie>.5)return blob(l,[[22,48],[30,41],[41,37.6],[52,40],[60,
47],[63,55.4],[22,55.4]]);const t=Math.abs(P.rot)>1.6?5:0;blob(l,[[24-P.str,32+y+t],[33-P.str,28+y+P.a+t*1.4],[42,30+y+t],[50+P.str,35+y+P.b+t*.5],[56+P.str,43+y+P.b],[60+P.str,51+
y*.4+w],[57+P.str,53.4+w],[44,52.4+y*.3],[34,51.4+y*.3],[24-P.str,51+y*.3],[17-P.str,52+y*.3-w],[16-P.str,43+y]])},on:(d,P,X,s)=>{const y=P.by;sat(P)?quilt(d,s,[[[34,45],[34,55]],[
[24,43],[21,55]],[[44,43],[47,55]],[[14,48.6],[34,49.4],[54,48.6]]],[[[[22.6,49],[34,49.6],[34,56],[20,56]],"r"],[[[45,49],[58,48.6],[58,56],[47,56]],"y"]]):P.lie>.5?quilt(d,s,[[[41,
37],[41,56]],[[52,39],[53,56]],[[32,48],[52,47],[64,49]]],[[[[41,35],[52,35],[52.6,47],[41,47.6]],"y"],[[[53,47],[67,49],[67,57],[53,57]],"r"]]):quilt(d,s,[[[38,27+y],[43,39+y],[45,
54]],[[48,33+y],[54,43+y],[58,55]],[[32,41+y],[44,38+y],[55,40+y]],[[16,48+y],[30,47.4+y],[46,46.6+y],[60,48+y]]],[[[[44,38.4+y],[54,39.6+y],[57.4,47.4+y],[45,46.6+y]],"y"],[[[31,47.4+
y],[45,46.6+y],[46,56],[31,56]],"b"]])},skull:l=>blob(l,[[-12.6,-5],[-7,-10.4],[0,-11.6],[7,-10.4],[12.6,-5],[14.6,2],[13.8,8],[7,12],[0,13],[-7,12],[-13.8,8],[-14.6,2]].map(([x,y])=>[
CX+x,CY+y])),paint:hoodOn(DV,{rx:11.6,ry:8.4,y:1.4,trim:["#c9b4f5","#e9def8","#ffffff"]})};const PJ=["#4a78b8","#7fb2ee","#b9dcff"];SUITS.pyjamas={nobib:1,smooth:1,c:{F:PJ,L:PJ,FL:PJ.
map(c=>mix(c,INK,.2))},on:(d,P,X,s)=>{if(spots(d,P,s,[[.1,.5],[.36,.25],[.62,.55],[.88,.3],[.3,.8],[.85,.85]],(l,x,y)=>{art(l,x,y,[".hh","hh.","hhh"],{h:"#ffe9a0"})}),sat(P))for(const y of[
46,49,52])rect(d,34,y+P.by,1,1,WHITE);band(d,P,["#4a78b8","#e6f3ff",WHITE],2,8)},hat:(d,P,X)=>hatArt(d,[HATS.nightcap[0].map(r=>r.replace(/v/g,"t").replace(/x/g,"u").replace(/V/g,"\
T")),6,{...HP,t:PJ[1],u:PJ[2],T:PJ[0]},6],X,TOPY,P.face<-.2)},SUITS.noise={nobib:1,on:(d,P,X,s)=>{s.end=onBody(P,1.05,.3).map((c,i)=>c+0);{const[u,v]=at(...s.end);s.end=[u,v]}unfinished(
d,s,sat(P)?.55:.8,P.f)},tail:(d,s,P)=>unfinished(d,s,1.7,P.f)},SUITS.node={over:(d,P)=>{const up=sat(P),[x,y,w,h]=up?[21,39+P.by,26,14]:P.lie>.5?[27,40,27,14]:[27,35+P.by,26,15];part(
d,l=>{rect(l,x,y,w,h)},BOX,{tidy:!1}),flat(d,PINE,l=>rect(l,x,y,w,3)),rect(d,x+1,y+1,1,1,WHITE);const dots=[[PINKW,5],[GOLD,8],[GREEN,11]];for(const[c,j]of dots)j>h-2||(part(d,l=>ell(
l,x,y+j,1.3,1.3),c,{tidy:!1}),rect(d,x+3,y+j,5,1,"#8b899f"));part(d,l=>ell(l,x+w-1,y+5,1.3,1.3),BLUE,{tidy:!1}),rect(d,x+w-8,y+5,5,1,"#8b899f"),up||(flat(d,["#17131f","#23222e","#3\
b3a4c"],l=>rect(l,x+11,y+8,11,4)),rect(d,x+12,y+9,1+Math.floor((P.f||0)/6)%9,2,"#46b06a"))}};const RICE=["#cfcadf","#f7f5fb","#ffffff"],SALM=["#d9622b","#ff9254","#ffc097"],seaweed=(d,P,X,a,b)=>{
for(let y=45;y<51;y++)for(let x=a;x<b;x++){const n=(y+20)*104+x+16,c=d[n];c&&c!==INK&&X.shape[n]&&(d[n]=y===45?"#3d7a5c":y===50||c===RICE[0]||!RICE.includes(c)?"#1b3a2c":"#28543f")}};
SUITS.sushi={nobib:1,smooth:1,c:{F:RICE,L:RICE,FL:RICE.map(c=>mix(c,INK,.16))},on:(d,P,X,s)=>spots(d,P,s,[[.1,.7],[.3,.85],[.5,.7],[.7,.85],[.9,.7],[.2,.5],[.6,.55]],(l,x,y)=>rect(
l,x,y,2,1,RICE[0])),sleeve:(d,P,X,i)=>{hand(P,i)[1]>52.4&&seaweed(d,P,X,i<2?27:34,i<2?34:41)},over:(d,P,X)=>{if(sat(P)){seaweed(d,P,X,18,50);return}const p=(u,v)=>onBody(P,u,v),g=[
p(-.02,.3),p(.1,-.35),p(.5,-.5),p(.9,-.35),p(1.1,.35),p(.95,.5),p(.5,.3),p(.1,.5)],s=part(d,l=>blob(l,g),SALM,{n:2}),t=layer();for(const u of[.1,.34,.58,.82,1.04]){const a2=p(u,-.7),
b2=p(u-.14,.8);line(t,...a2,...b2,1,1)}t.forEach((c,i)=>{c&&s[i]&&(d[i]="#ffe0cb")});const a=p(.4,-.52),b=p(.62,1.02);part(d,l=>rect(l,a[0],a[1],5,b[1]-a[1]),["#1b3a2c","#28543f","\
#3d7a5c"],{tidy:!1})}};const NIGHT=["#241a3c","#40305f","#64508c"],WING=["#4a2f73","#7a4fae","#a678dc"];SUITS.bat={nobib:1,smooth:1,c:{F:NIGHT,L:NIGHT,H:NIGHT,EB:NIGHT,T:NIGHT,FL:NIGHT.
map(c=>mix(c,INK,.3)),PK:["#7a4fae","#a678dc","#c9a5f2"],TIP:WING},paint:hoodOn(NIGHT),face:(d,P)=>{const n=-side(P),y=CY+Math.round(P.ny);for(const m of[-1,1])rect(d,CX+n+(m>0?1:-1)*
2+(m>0,0),y+6,1,2,WHITE)},back:(d,P)=>{if(!sat(P))return;const u=Math.round(2*Math.sin((P.f||0)/5));for(const m of[-1,1])part(d,l=>poly(l,[[34+m*6,41],[34+m*20,36-u],[34+m*25,47-u],
[34+m*20,45],[34+m*17,50],[34+m*13,47],[34+m*9,52]]),WING)},over:(d,P)=>{if(sat(P))return;const[x,y]=onBody(P,.5,.1),u=P.lie>.5?6:Math.round(2.4*Math.sin((P.f||0)/(P.speed?2:5)));part(
d,l=>poly(l,[[x-6,y+4],[x-3,y-5+u],[x+5,y-13+u*2],[x+18,y-11+u*2],[x+14,y-6+u],[x+15,y-1+u],[x+9,y-2+u*.5],[x+7,y+4],[x+2,y+2]]),WING,{n:2}),line(d,x-1,y+1,x+5,y-11+u*2,WING[0]),line(
d,x+3,y+1,x+13,y-7+u,WING[0])}};const DEER=["#6b4226","#99623a","#c08a5a"];SUITS.reindeer={smooth:1,c:{F:DEER,L:DEER,H:DEER,EB:DEER,T:DEER,FL:DEER.map(c=>mix(c,INK,.25)),TIP:["#d9c\
fae","#fff8e6",WHITE]},paint:hoodOn(DEER),boots:["#2a1d1a","#4a3430","#6b504a"],over:(d,P)=>{const[X,Y]=band(d,P,REDS,3,9);planted(X,Math.min(Y+6,hem(P)),(x,y)=>ITEMS.bell(d,x,y,0))},
face:(d,P)=>{const x=CX-side(P),y=CY+Math.round(P.ny);part(d,l=>rect(l,x-2,y+1,5,4),REDS,{tidy:!1}),rect(d,x-1,y+1,1,1,WHITE)},hat:(d,P,X)=>{for(const m of[-1,1])part(d,l=>{tube(l,
[[X+m*3,CY-8],[X+m*4,CY-14],[X+m*2,CY-20]],2,2),tube(l,[[X+m*4,CY-13],[X+m*7,CY-17]],2,2)},["#b08a4a","#e0bd78","#ffe4ae"],{tidy:!1})}};const LEAFY=["#1f6b3d","#38985a","#6cc987"];
SUITS.rose={nobib:1,smooth:1,c:{F:LEAFY,L:LEAFY,FL:LEAFY.map(c=>mix(c,INK,.25)),T:LEAFY,TIP:REDS},over:(d,P)=>{for(const m of[-1,1]){const[x,y]=sat(P)?[34+m*9,45+P.by]:[...onBody(P,
m>0?.85:.4,0)];part(d,l=>blob(l,sat(P)?[[x,y],[x+m*6,y-5],[x+m*13,y-4],[x+m*7,y+2]]:[[x-3,y+2],[x,y-5],[x+7,y-9],[x+6,y-1]]),LEAFY,{tidy:!1})}},petals:(d,P)=>{for(let i=0;i<9;i++){
const a=i/9*TAU+.35,r=11;at(CX,CY+6+Math.sin(a)*r*.94)[1]>55||part(d,l=>ell(l,CX+Math.cos(a)*r*1.16,CY+1+Math.sin(a)*r*.94,5.4,5),i%2?REDS:["#8c1426","#c22a3a","#e4525c"],{n:2})}}},
SUITS.sunflower={nobib:1,smooth:1,c:{F:LEAFY,L:LEAFY,FL:LEAFY.map(c=>mix(c,INK,.25)),T:LEAFY,TIP:["#5f3b20","#8a5a34","#b98154"]},over:(d,P)=>SUITS.rose.over(d,P),petals:(d,P)=>{for(let i=0;i<
14;i++){const a=i/14*TAU+.2,c=Math.cos(a),s=Math.sin(a),x=CX+c*11,y=CY+1+s*9;at(x,y+s*7)[1]>55||part(d,l=>poly(l,[[x-s*3.4,y+c*3.4],[x+c*7.6,y+s*7],[x+s*3.4,y-c*3.4]]),i%2?GOLD:["#\
b5701a","#e8a52c","#ffd166"],{tidy:!1})}}};const DOWNY=["#d9a02c","#ffd95a","#fff2ad"];SUITS.chick={nobib:1,smooth:1,c:{F:DOWNY,L:ORANGE,FL:ORANGE.map(c=>mix(c,INK,.2)),H:DOWNY,EB:DOWNY,
T:DOWNY,TIP:DOWNY},paint:hoodOn(DOWNY,{trim:ORANGE,y:2.8}),boots:ORANGE,over:(d,P)=>{const u=Math.round(1.5*Math.sin((P.f||0)/(P.speed?2:6)));if(sat(P))return;const[x,y]=onBody(P,.5,
.35);part(d,l=>blob(l,[[x-6,y-2],[x+3,y-4-u],[x+9,y-1-u],[x+5,y+2],[x+2,y+4],[x-4,y+3]]),["#c98a1b","#ffcf3d","#ffe88f"],{tidy:!1})},hat:(d,P,X)=>part(d,l=>{tube(l,[[X,CY-8],[X-1,CY-
12],[X-4,CY-14]],2.4,1.6),tube(l,[[X+1,CY-8],[X+2,CY-13],[X+5,CY-14]],2.4,1.6)},DOWNY,{tidy:!1})};const CACT=["#2f7d4a","#4fae66","#8fdc95"],pricks=(d,P,X,s)=>spots(d,P,s,[[.06,.4],
[.22,.75],[.36,.3],[.5,.7],[.66,.3],[.8,.75],[.94,.4]],(l,x,y)=>{rect(l,x,y,1,2,"#e7ffe0")});SUITS.cactus={nobib:1,smooth:1,c:{F:CACT,L:CACT,H:CACT,EB:CACT,T:CACT,FL:CACT.map(c=>mix(
c,INK,.25)),PK:["#3d9656","#63c27a","#a5e6ac"],TIP:ROSE},paint:hoodOn(CACT,{fn:(x,y)=>Math.floor(x)%4===0&&Math.floor(y)%3===0?["#e7ffe0","#e7ffe0","#e7ffe0"]:null}),on:pricks,hat:(d,P,X)=>inked(
d,X-5,CY-15,["...mm.mm...","..mCmmCmm..",".mmCmhmCmc.",".cmmhyhmmc.","..cmmhmmc..","...cc.cc..."],HP)};const ICING=["#c763a0","#ff9fd0","#ffd6ec"],SPONGE=["#b5782f","#e0ab5c","#f7d\
28f"],candles=(d,P,x,y,n)=>{for(let i=0;i<n;i++){const u=Math.round(x+(i-(n-1)/2)*5),w=((P.f||0)>>2)+i&1;flat(d,[BLUE,GOLD,GREEN,ROSE][i],l=>rect(l,u,y-5,2,6)),rect(d,u,y-9-w,1,2+w,
"#ffd14d"),rect(d,u,y-8,1,1,"#ff7a3d")}};SUITS.cake={nobib:1,smooth:1,sock:[5,1.5],over:(d,P)=>{const up=sat(P),[x,y,w,h]=up?[22,41+P.by,24,13]:P.lie>.5?[29,41,26,13]:[29,36+P.by,24,
13],s=part(d,l=>{rect(l,x,y+1,w,h-1),rect(l,x+1,y,w-2,h)},SPONGE,{tidy:!1});rect(d,x,y+h-5,w-1,2,"#fff4e2");for(let i=0;i<w;i++)rect(d,x+i,y+(i&&i<w-1?0:1),1,4+[0,1,2,1,0,0,1,1][i%
8]-(i&&i<w-1?0:1),i>w-3?ICING[0]:i%8===2?ICING[2]:ICING[1]);for(let i=0;i<5;i++)rect(d,x+2+i*5,y+1+i%2,2,1,["#5b9bec","#ffe9a0","#8b62e0","#ffffff","#46b06a"][i]);!up&&!P.rot&&candles(
d,P,x+w/2,y,4)},hat:(d,P,X)=>{part(d,l=>{ell(l,X+.5,CY-11,3,3)},REDS,{tidy:!1}),rect(d,X-1,CY-12,1,1,WHITE),curve(d,[[X+1,CY-14],[X+1,CY-16],[X+3,CY-17],[X+4,CY-17]],1,1,GREEN[0])}};
const LAPIS=["#1f3c8f","#3563cf","#7ea2f5"];SUITS.pharaoh={nobib:1,smooth:1,on:(d,P,X,s)=>{sat(P)?dye(d,s,X.C.F,(x,y)=>y>49+P.by?Math.floor(x)%3?CREAM:["#c9bd96","#d9cfae","#d9cfae"]:
null):dye(d,s,X.C.F,(x,y)=>x>39?Math.floor(x)%3?CREAM:["#c9bd96","#d9cfae","#d9cfae"]:null)},over:(d,P)=>{const[x,y]=neckAt(P),X=Math.round(x),Y=Math.round(y);[[GOLD,11,5],[LAPIS,10,
3],[REDS,9,1]].forEach(([c,w,j])=>flat(d,c,l=>{for(let i=-w;i<=w;i++)rect(l,X+i,Y+j-3-Math.round(3.4*(i/w)**2),1,2)}))},petals:(d,P)=>{for(const m of[-1,1]){const s=part(d,l=>poly(
l,[[CX+m*6,CY-9],[CX+m*14,CY-4],[CX+m*18,CY+7],[CX+m*17,CY+Math.min(14,54-at(CX,CY)[1])],[CX+m*7,CY+Math.min(13,54-at(CX,CY)[1])]]),GOLD);dye(d,s,GOLD,(x,y)=>Math.floor(y)%4<2?LAPIS:
null)}},hat:(d,P,X)=>{hatArt(d,[["....gyy....","....yhy....","..yybyyyb..",".ybbyyybbY.","yybbyyybbyY","yyyyyyyyyyY"].map(r=>r.replace(/b/g,"L")),5,{...HP,L:LAPIS[1]},3],X,TOPY,!1)}};
const REX=["#3a8f5a","#5fc47a","#a4ecb0"];SUITS.dino={nobib:1,smooth:1,c:{F:REX,L:REX,H:REX,EB:REX,T:REX,FL:REX.map(c=>mix(c,INK,.25)),PK:["#c9601a","#f58a35","#ffb668"],TIP:REX},skull:(l,P)=>{},
paint:hoodOn(REX,{trim:["#fff4e2",WHITE,WHITE]}),tail:(d,s,P)=>{const p=tailPath(P);for(const i of[1,2,3]){const[x,y]=p[i]}},on:(d,P,X,s)=>{spots(d,P,s,[[.2,.3],[.5,.55],[.78,.3],[
.35,.8]],(l,x,y)=>rect(l,x,y,3,2,REX[0])),sat(P)&&dye(d,s,REX,(x,y)=>Math.abs(x-34)<5&&y>43+P.by?Math.floor(y)%3?["#d9cfae","#fff4c9",WHITE]:["#c9b98a","#e6d9a0","#e6d9a0"]:null)},
back:(d,P)=>{if(!sat(P))for(const[u,h]of[[.3,5],[.52,6],[.74,5],[.95,4]]){const[x,y]=onBody(P,u,0);part(d,l=>poly(l,[[x-3,y+1],[x+1,y-h],[x+3,y+1]]),ORANGE,{tidy:!1})}},hat:(d,P,X)=>{
for(const[k,h]of[[-4,4],[0,6],[4,4]])part(d,l=>poly(l,[[X+k-2,CY-7],[X+k+.5,CY-8-h],[X+k+3,CY-7]]),ORANGE,{tidy:!1})}};const SHIRT=["#a83a34","#d85a4c","#f58a78"];SUITS.scarecrow={
nobib:1,smooth:1,c:{F:SHIRT,L:SHIRT,FL:SHIRT.map(c=>mix(c,INK,.25))},sock:[5,2.6],on:(d,P,X,s)=>{dye(d,s,SHIRT,(x,y)=>Math.floor(x)%5===0||Math.floor(y-P.by)%5===0?["#6d2430","#8c2\
f3a","#a8434a"]:null),spots(d,P,s,[[.62,.55]],(l,x,y)=>{rect(l,x-3,y-2,6,5,"#5b9bec");for(const i of[-3,-1,1])rect(l,x+i,y-3,1,1,WHITE)})},over:(d,P)=>{const[x,y]=neckAt(P);for(let i=-9;i<=
9;i+=2)line(d,x+i*.8,y-1-Math.round(2*(i/9)**2),x+i,y+3-Math.round(2*(i/9)**2)+(i%3?0:1),i%4?STRAW[1]:STRAW[0])},hat:(d,P,X)=>hatArt(d,[[".....aa.......","...aaeaaA..a..","...aeaaa\
A.a...","..aaeaaaaA....","..aeaaaaaA....","..gggggggG....","eaaeaaeaaeaaaA",".AAAAAAAAAAAA."],6,HP,3],X,TOPY,P.face<-.2)};const DEVIL=["#5e0f1c","#9c1f2f","#d1475150".slice(0,7)],DARK=[
"#1c1218","#3a1a22","#5c2a34"];SUITS.hero={nobib:1,smooth:1,c:{F:DEVIL,L:DEVIL,H:DEVIL,EB:DEVIL,FL:DEVIL.map(c=>mix(c,INK,.3))},boots:DARK,sock:[5,3.4],paint:(d,s,P,C,o)=>{const F=furOf(
o).H,y0=CY+2.6+P.ny;dye(d,s,C.H,(x,y)=>y>y0?F:null)},on:(d,P,X,s)=>{if(sat(P)){const y=P.by;dye(d,s,DEVIL,(x,v)=>Math.abs(x-34)>7.4-(v-44-y)*.25?DARK:null);for(const m of[-1,1])line(
d,34+m*1,47+y,34+m*5,45+y,DEVIL[0]);rect(d,34,45+y,1,5,DEVIL[0]),flat(d,DARK,l=>rect(l,25,50+y,19,2)),flat(d,REDS,l=>rect(l,32,50+y,5,2));return}dye(d,s,DEVIL,(x,y)=>y-P.by-lerp(43,
49,P.lie)>3.4?DARK:null);const[bx,by]=onBody(P,.66,0),[cx,cy]=onBody(P,.6,1),t=layer();tube(t,[[bx,by-2],[cx,cy+2]],2.4,2.4),t.forEach((c,i)=>{c&&s[i]&&d[i]!==INK&&(d[i]=d[i-1]&&!t[i-
1]?DARK[2]:DARK[1])})},over:(d,P)=>{if(sat(P))return;const[x,y]=onBody(P,.84,.62);part(d,l=>poly(l,[[x-1.6,y-5],[x+1.6,y-5],[x+2,y+3],[x-1.2,y+3]]),DARK,{tidy:!1}),rect(d,x-1,y-8,1,
3,SILVER[2]),rect(d,x,y-8,1,3,REDS[1])},face:(d,P)=>{const n=-side(P),y=CY+2+Math.round(P.ny);for(let i=-10;i<=10;i++){const a=CX+n+i}},nobrow:1,eyes:(d,P,C,px,e)=>{for(const m of[
-1,1]){const u=m<0?-7:4,k=Array.isArray(e)?e[m<0?0:1]:e,R="#ff4a4a",L="#ffd0c4";if(k==="shut"||k==="tight")px(EYES,[u-1,0,5,1]),px(REDS[1],[u,0,3,1]);else if(k==="glad")px(EYES,[u-
1,-1,5,2]),px(R,[u,-1,3,1]);else{const h=k==="wide"||k==="open"?4:3,t=h>3?-3:-2;px(EYES,[u-1,t,5,h+1]),px(R,[u,t+1,3,h-1],m<0?[u+3,t+2,1,h-2]:[u-1,t+2,1,h-2]),px(L,[u,t+1])}}},hat:(d,P,X)=>{
for(const m of[-1,1])part(d,l=>poly(l,[[X+m*2,CY-6.6],[X+m*3.4,CY-15],[X+m*6.6,CY-6]]),DEVIL,{tidy:!1})}};const COAT=["#22306e","#33479c","#6b82d6"];SUITS.postie={nobib:1,smooth:1,
sock:[5,3],c:{F:COAT,L:COAT,FL:COAT.map(c=>mix(c,INK,.25))},on:(d,P,X,s)=>{if(band(d,P,REDS,2,8),sat(P))for(const y of[46,49])rect(d,34,y+P.by,1,1,POST.y)},over:(d,P)=>{if(sat(P)){
line(d,26,42+P.by,42,49+P.by,POST.q),planted(43,46+P.by,(x2,y2)=>satchel(d,x2,y2,9,8));return}const[x,y]=onBody(P,.56,.12),[a,b]=onBody(P,.1,.1);line(d,a,b,x-4,y,POST.q),planted(x,
y,(x2,y2)=>satchel(d,x2,y2,13,9))},hat:(d,P,X)=>hatArt(d,[["...bbbbbbb...",".bbhbbbbbbbs.",".bhbb.y.bbbs.",".bhbbyyybbbs.",".rrrrrrrrrrq.",".kkkkkkkkkkk.","..kkkkkkkkk.."],6,{...POST,
".":0},4],X,TOPY,!1)},SLOTS.head.push(...Object.keys(HATS).filter(k=>!HATS[k].front2),...Object.keys(onTop)),SLOTS.neck.push(...Object.keys(NECKS)),SLOTS.full.push(...Object.keys(SUITS));
const OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],A={},back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?
0:1;return a[i]=p.len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{A[id]={group,name,len:48,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",foot=(k,v,n,lift)=>{
k=(k%n+n)%n;const h=n/2;return k<h?[v*(k-h/2),0]:[v*(h/2-(k-h)),-lift*arc((k-h)/h)]},feet=(...l)=>{const o={};return l.forEach(([x,y],i)=>{o[`l${i+1}x`]=x,o[`l${i+1}y`]=y}),o},step=(f,v,n,lift)=>{
const a=foot(f,v,n,lift),b=foot(f+n/2,v,n,lift);return feet(a,b,a,b)},breathe=f=>({sq:wave(f,2)>.3?1:0}),pose=(a,k)=>Object.fromEntries(Object.entries(a).map(([n,v])=>[n,(REST[n]||
0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;for(;i<k.length-2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],u=b>a?ramp(f,a,b):1,o={},turns=(p.face??1)*(q.face??1)<0;for(const n of new Set(
[...Object.keys(p),...Object.keys(q)]))o[n]=n in REST?lerp(p[n]??REST[n],q[n]??REST[n],turns&&n==="face"?u:ease(u)):(u<.5?p:q)[n];return o},HEAVY={e1:.5,e2:.5,tail:1.3},trail=(part2,g,o,round)=>{
const p=part2.pose(g,o),L=part2.len;if(part2.quick)return p;const old=Array.from({length:7},(_,i)=>part2.pose(round?(g-7+i+L)%L:Math.max(0,g-7+i),o));for(const k in HEAVY){let v=old[0][k]||
0;for(const q of[...old,p])v+=clamp((q[k]||0)-v,-HEAVY[k],HEAVY[k]);(k in p||v)&&(p[k]=v)}return p},plus=(...p)=>{const o={};for(const q of p)for(const k in q)o[k]=typeof q[k]=="nu\
mber"&&k in o&&k!=="face"?o[k]+q[k]:q[k];return o},lines=(d,P,f)=>{const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[[-4,-8,[".#","#."]],[-8,-4,["##.","..#"]],[-10,1,["##"]],[-7,6,[
"..#","##."]]])art(d,x+i-n,y+j,r,{"#":"#cfc8ff"})},says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-5,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),
shout=(d,x0,y0,t,k,c="#ffd166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},
honks=(f,...at2)=>+at2.some(s=>f>=s-1&&f<s+9),pointer=(d,x,y)=>inked(d,x,y,["#","##","###","####","#####","######","#######","####","#.##","...##","...##"],{"#":WHITE}),climb=(d,x,half,fn,rate=1.25)=>{
const at2=clamp(x,half-16+1,88-half-2),down=Math.round(Math.abs(x-at2)*rate);if(!down)return fn(d,x);const t=layer();fn(t,at2),lower(d,t,down)},lower=(d,t,n=0)=>{const k=Math.round(
n)*104,end=8008;for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},into=(d,n,y,fn)=>{const t=layer(),end=(Math.round(y)+20)*104,k=Math.round(n)*104;fn(t);for(let i=0;i+k<end;i++)t[i]&&(d[i+
k]=t[i])},sunk=(d,k,h,fn)=>{if(k<=.01)return;const t=layer();fn(t),lower(d,t,h*(1-k))},coat=o=>suitOf(o||{})?.down||toneOf(o||{}).F;{const GOWN=["#a63f74","#e0699e","#ffa6c8"],VEIL=[
"#c9b8ea","#efe6ff","#ffffff"],lies=P=>!sat(P)&&P.lie>.5,gown=(d,P,C,k=0)=>{const Y=P.by;let s;return sat(P)?s=part(d,l=>poly(l,[[28,42+Y],[34,40+Y],[40,42+Y],[44,47],[47.6,53],[46,
55.4],[22,55.4],[20.4,53],[24,47]]),C,{n:2}):lies(P)?s=part(d,l=>blob(l,[[27,45],[33,40],[41,38.4],[50,41.6],[55,48],[54,55],[40,55.4],[28,55.4]]),C,{n:3}):s=part(d,l=>poly(l,[[28,
41+Y],[32,38+Y],[40,37.6+Y],[48,38+Y],[52.6,41+Y],[54.6+k,50],[53+k,52],[29,52],[26.6,50]]),C,{n:3}),s},hem2=(d,P,c,up=0)=>{const y=(sat(P)||lies(P)?54:51)-up,[a,b]=sat(P)?[22,46]:
lies(P)?[29,53]:[28,53];for(let x=a;x<=b;x++)rect(d,x,y,1,1,c);return[a,b,y]},inside2=(d,s,fn)=>{const t=layer();fn(t);for(let i=0;i<s.length;i++)s[i]&&t[i]&&d[i]&&d[i]!==INK&&(d[i]=
t[i])};Object.assign(SUITS,{court:{nobib:1,over:(d,P,X)=>{const s=gown(d,P,GOWN,1.4),Y=P.by,up=sat(P),li=lies(P),on=fn=>inside2(d,s,fn);if(up){on(l=>{poly(l,[[31,41+Y],[37,41+Y],[39.6,
56],[28.4,56]],VEIL[1]);for(const[a2,b2]of[[31,28.4],[37,39.6]])line(l,a2,41+Y,b2,56,GOLD[1]);for(const[a2,b2]of[[27,24],[41,44]])line(l,a2,46,b2,55,GOWN[0])});for(const y2 of[44,47,
50])rect(d,33,y2+(y2<50?Y:0),1,1,GOLD[1]),rect(d,35,y2+(y2<50?Y:0),1,1,GOLD[1]),rect(d,34,y2+1+(y2<50?Y:0),1,1,GOLD[0])}else{const F=li?[[39,41,36,55],[45,41,46,55],[50,45,53,55]]:
[[37,41,34,52],[42,40,42,52],[47,41,50,52]];on(l=>{for(const[a2,b2,c2,e]of F)line(l,a2,b2+(li?0:Y),c2,e,GOWN[0]),line(l,a2+1,b2+1+(li?0:Y),c2+1,e,GOWN[2])})}const[a,b]=up?[22,46]:li?
[29,53]:[28,53],y=up||li?53:50;on(l=>{rect(l,a-3,y,b-a+6,1,GOLD[2]),rect(l,a-3,y+1,b-a+6,1,GOLD[1])});for(let x=a+1;x<b;x+=4)rect(d,x,y-2,1,1,GOLD[2]);if(!li)for(let x=a;x<=b;x++)rect(
d,x,y+2,1,1,x%3?VEIL[1]:VEIL[0]);if(!up){const x=li?31:32.4,v2=li?47:43.4+Y;part(d,l=>{ell(l,x,v2,3.8,3.4)},GOWN,{n:1}),rect(d,x-1,v2-2,1,4,GOWN[0]),rect(d,x+1,v2-2,1,4,GOWN[2]),part(
d,l=>rect(l,x-3,v2+3,6,1.4),GOLD,{tidy:!1})}const[u,v]=band(d,P,VEIL,2,7),c=u-Math.round(side(P)/2);for(let i=-6;i<=6;i+=2)rect(d,u+i,v-1-Math.round(2.2*(i/7)**2),1,1,GOLD[1]);part(
d,l=>poly(l,[[c,v],[c+2,v+2],[c,v+4.4],[c-2,v+2]]),TEAL,{tidy:!1}),put(d,c-1,v+1,WHITE)},sleeve:(d,P,X,i)=>{const m=i<2?-1:1,x=34+m*5.4,y=44+P.by,s=part(d,l=>ell(l,x,y,3.2,2.7),GOWN,
{n:1});inside2(d,s,l=>rect(l,x-.5,y-2,1,4,GOWN[0])),part(d,l=>rect(l,x-2.4+m*.6,y+2,4,1.2),GOLD,{tidy:!1})},hat:(d,P)=>{const s=P.face<-.2?-1:1,w=P.wind||0,one=(v,m)=>{const q=m*s>
0,[x,y]=earTip(v);return[lerp(m*x,s*(q?28:3),w),lerp(y,q?-12:-26,w)]};for(const m of[s,-s]){let t=one(m===s?P.e1:P.e2,m);P.flop>.35&&m===-s&&(t=[m*lerp(15,23,P.flop),lerp(-27,-9,P.
flop)]);const r=[CX+m*7,CY-5],q0=[CX+t[0],CY+t[1]],L=Math.hypot(q0[0]-r[0],q0[1]-r[1])||1,ax=(q0[0]-r[0])/L,ay=(q0[1]-r[1])/L,B=Math.min(L*.46,11),T=B+17.5,nx=-ay,ny=ax,P0=(k,u)=>[
r[0]+ax*k+nx*u,r[1]+ay*k+ny*u],W0=7.6,tip2=P0(T,0),f=Math.sin((P.f||0)*TAU/48+m),y=tip2[1],x=tip2[0],X0=at(x,y)[0],g=clamp(m*(1.1+.2*f)+(P.vx||0)*-.6,Math.min(.6,(4.5-16-X0)/7.6),Math.
max(-.6,(82-X0)/7.6)),n=Math.min(17,53-(y+(P.by||0)));if(Math.abs(P.rot)>2){const o=-m;part(d,l=>blob(l,[[x,y-.6],[x+o*4,y-1],[x+o*9,y-.4],[x+o*12,y+.4],[x+o*9,y+3],[x+o*4,y+3.4],[
x,y+1.6]]),VEIL,{tidy:!1,n:1,ink:"#6c5a9c"})}else if(X0>-11){const v=part(d,l=>blob(l,[[x,y-.6],[x+g*3.4,y+1.4],[x+g*6,y+n*.45],[x+g*7.4+1,y+n*.9],[x+g*6,y+n],[x+g*4,y+n*.86],[x+g*
2,y+n*.96],[x+g*1.4,y+n*.6],[x+g*1.8,y+n*.3]]),VEIL,{tidy:!1,n:1,ink:"#6c5a9c"});inside2(d,v,l=>{line(l,x+g*2.4,y+3,x+g*4.6,y+n,VEIL[0])})}const c=part(d,l=>poly(l,[P0(B,W0),P0(T,.6),
P0(T,-.6),P0(B,-W0)]),GOWN,{n:2});inside2(d,c,l=>{for(const[k,z]of[[.36,1],[.68,1]]){const a=lerp(B,T,k),b=lerp(B,T,k+.09);poly(l,[P0(a,8),P0(b,8),P0(b,-8),P0(a,-8)],GOLD[1])}});for(const[
k,u]of[[.22,-2.6],[.22,2.6],[.52,0]]){const[i,j]=P0(lerp(B,T,k),u);rect(d,i,j,1,1,WHITE)}part(d,l=>ell(l,tip2[0],tip2[1],1.4,1.4),GOLD,{tidy:!1}),part(d,l=>poly(l,[P0(B-.6,W0+1),P0(
B+2.6,W0+.4),P0(B+2.6,-W0-.4),P0(B-.6,-W0-1)]),GOLD,{tidy:!1});for(const u of[-5,-1.6,1.8,5]){const[i,j]=P0(B+1,u);rect(d,i,j,1,1,WHITE)}}}}})}SLOTS.full.push("court"),OUTFITS.push(
"court");const pawAt=(k,v,n,st,lift)=>{k=(k%n+n)%n;const h=n*st;return k<h?[v*(k-h/2),0]:(t=>[v*h*(.5-ease(t)),-lift*Math.sin(Math.PI*t)])((k-h)/(n-h))},trot=(f,v=1,n=16,lift=3.2)=>feet(
pawAt(f,v,n,.6,lift),pawAt(f+n/2,v,n,.6,lift*.8),pawAt(f+n*.75,v,n,.6,lift*.8),pawAt(f+n/4,v,n,.6,lift*.7)),beat=(f,n=8)=>(f%n+n)%n<n*.4?1:0,WALK=(f,v=1)=>({...trot(f,v),by:beat(f+
2)-1,hy:beat(f,8),tail:1.6*wave(f,1),e1:.35+.25*wave(f,6),e2:.1+.15*wave(f,6,.2)}),SIT={sit:1,face:0},LIE={lie:1,hy:5,hx:-1},CURL={...LIE,wrap:1,eye:"shut"},HUG={...paws([30,46],[39,
46]),face:.6,wrap:1},twitch=(f,...at2)=>at2.reduce((n,s)=>n+bump(f,s,s+2,s+3,s+6),0),blink=(f,...at2)=>at2.some(s=>f>=s&&f<s+3),chew=f=>[1,1,0,-1,-1,0][(f>>1)%6],within=(f,a,b)=>f>=
a&&f<b,pop=(f,a,b,n=5)=>Math.min(ramp(f,a,a+n),1-ramp(f,b-n,b)),saysAt=(d,f,a,b,x,y,t,tail)=>{const k=pop(f,a,b);k>0&&says(d,x,y,t,k,tail)},zzz=(d,f,x,y)=>zz(d,f,x,y),rise=(d,f,a,b,h,fn)=>sunk(
d,go(f,a,b),h,fn),TAKE=(id,hx,hy,P0,at2=[15,55],fn)=>({len:14,pose:f=>glide(f,[0,{...SIT}],[6,{...paws([at2[0]+4,50]),hx:-2,ha:-5,ny:1,lx:-1}],[13,P0]),held:d=>0,fx:(d,f)=>{const t=go(
f,6,13);(fn||ITEMS[id])(d,lerp(at2[0],hx,t),lerp(at2[1],hy,t))},grip:[1]});add("idle","Waiting","Stands there, and is nearly awake",{len:240,pose:f=>{const s=bump(f,150,184,190,193),
j=within(f,190,198);return{...breathe(f),tail:1.3*wave(f,1),hy:(wave(f,2)>.3?1:0)+4*s,ny:2*s,ha:-4*s,e1:.9*twitch(f,52,60)+.5*s-(j?.5:0),e2:.6*twitch(f,118)+.6*s-(j?.5:0),eye:s>.3?
"shut":j?"open":blink(f,30,104,110,214)?"shut":"calm",lx:f>70&&f<100?1:f>204&&f<230?-1:0,face:f>76&&f<96?0:1}}}),add("doze","Waiting","Only rests his eyes",{len:144,pose:f=>{const s=f<
116?go(f,10,96):0,j=bump(f,114,116,120,130),n=s*(.8+.2*wave(f,3));return{...SIT,...breathe(f),hy:6*n-2*j,hx:3*n,ha:9*n,ny:2*n,e1:.9*n-.6*j,e2:1.1*n-.6*j,tail:.6*wave(f,1),eye:f>34&&
f<114?"shut":f>113&&f<124?"wide":"calm",lx:f>126&&f<140?1:0}}}),add("ears","Waiting","Listens in two directions at once",{len:96,pose:f=>({...breathe(f),tail:1.2*wave(f,1),e1:.5+.6*
Math.sin(TAU*f/32),e2:.3+.6*Math.sin(TAU*f/48+2),face:f>60&&f<84?0:1,eye:blink(f,20,70)?"shut":"calm"}),fx:(d,f,P)=>{for(const[x,o,m]of[[-8,0,-1],[56,24,1]]){const k=(f+o)%48;if(k<
16)for(let i=-2;i<=2;i++)raw(d,x-m*(k*.5-Math.abs(i)*.6),14+i*2,k>12?"#8d8ab4":"#cfc8ff")}}}),add("tailrest","Waiting","Has brought his own pillow",{len:128,intro:{len:20,pose:f=>glide(
f,[0,{}],[12,LIE],[19,{...LIE,wrap:1}])},pose:f=>({...LIE,wrap:1,...breathe(f),hy:5+(wave(f/2,3)>.2?1:0),ty:twitch(f,80)*-3,e1:.5+.7*twitch(f,40,48),e2:.4,eye:f>60&&f<78||blink(f,20,
100)?"shut":"calm",lx:f>88&&f<112?1:f<50?-1:0})}),add("queue","Waiting","Has taken a number",{len:144,item:"ticket",at:[15,55],intro:TAKE("ticket",34,47,{...paws([28,46],[40,46]),hy:-1,
ny:1}),pose:f=>({...paws([28,46],[40,46]),...breathe(f),hy:-1,ny:f<40||f>120?1:0,tail:.8*wave(f,1),lx:f>44&&f<116?-1:0,e1:.5*twitch(f,60),e2:f>44&&f<60?-.5:.3*bump(f,80,90,110,120),
eye:blink(f,20,84)||f>96&&f<112?"shut":"calm"}),fx:(d,f)=>{ITEMS.ticket(d,34,47);const k=pop(f,40,120);k>0&&bubble(d,-8,8,21,13,(x,y)=>{rect(d,x+2,y+2,17,9,INK),word(d,x+7+(f<80?1:
0),y+4,f<80?"1":"2","#ff7a7a")},k,1)},grip:[1,2]}),add("shake","Small moments","Shakes himself. The ears need a little longer",{len:56,once:1,quick:1,pose:f=>{const k=bump(f,4,8,26,
34),s=Math.sin(TAU*f/6),t=Math.sin(TAU*f/6-1),e=bump(f,8,12,36,48);return{hx:2*s*k,ha:10*s*k,e1:.8*e+.9*t*e,e2:.8*e-.9*t*e,tail:2.4*t*bump(f,12,16,30,40),fluff:.5*bump(f,26,32,40,52),
eye:f<38&&f>3?"tight":"calm",b:s>0&&k>.5?1:0}},fx:(d,f)=>{const c=coat(LOOK);for(let i=0;i<9;i++){const k=f-8-i*2;if(k<0||k>14)continue;const a=-Math.PI*hash(i),x=34+Math.cos(a)*(16+
k),y=34+Math.sin(a)*(8+k)+k*k*.12;y<55&&rect(d,Math.round(x),Math.round(y),2,1,c[i%2+1])}}}),add("yawn","Small moments","Yawns with everything, ears included",{len:64,once:1,pose:f=>{
const k=bump(f,6,18,38,48),c=bump(f,44,48,50,54);return{hy:-2*k+2*c,ny:-2*k,ha:7*k,beak:k,sq:k>.5?1:0,e1:1.6*k,e2:1.6*k,l1x:-3*k,a:k>.6?1:0,tail:2*k,ty:-3*k,eye:k>.3||c>.3?"shut":"\
calm"}}}),add("unfinished","Small moments","His tail isn't finished yet",{len:144,once:1,pose:f=>{const k=go(f,10,42)*(1-go(f,88,122)),l=f>40&&f<100;return{...breathe(f),noise:k,face:f>
46&&f<98?-1:f>42&&f<101?0:1,hx:l?3:0,eye:l&&f<66?"wide":f>104&&f<118?"glad":blink(f,80)?"shut":"calm",lx:l?1:0,e1:l&&f<66?-.6:0,e2:l&&f<66?-.6:0,grin:l?"flat":0,tail:f>66&&f<84?2*Math.
sin(f):0}},fx:(d,f)=>saysAt(d,f,60,96,42,2,"HM")});const snake=(d,f,lash,gone,end=11)=>{const l=layer(),H0=-9,e=lerp(end,H0-1,gone),n=7,p=[];for(let i=0;i<=n;i++){const x=lerp(e,H0,
i/n),w=lash*Math.sin(f*.8-i*1.3)*(1-i/n)*clamp((e-H0)/12);p.push([x,Math.min(53.4,52.6-Math.max(0,w)*(i?3.4:6))+(gone>.9?40*(gone-.9):0)])}p.push([H0-4,54.4],[H0-5,62]),wireOf(l,p,
PINKW,2.8,1),lower(d,l,0)};add("wire","Small moments","Catches a wire. It wriggled first",{len:150,once:1,pose:f=>{const c=bump(f,10,20,34,38),back2=go(f,122,142),dx=-14*ramp(f,38,
52)+14*back2,k=bump(f,53,57,88,96),on=f>52&&f<96,look=bump(f,96,100,104,108),lost=f>104&&f<124;if(f>=33&&f<60){const j=hopping(f,38,52,18);return{...j,dx,hy:j.hy+(f<38?3*c:0),eye:f<
52?"open":"tight",beak:0}}return{dx,a:3*c,by:c,b:-2*c,hy:3*c-2*k+5*look,hx:-c+k-2*look,ny:.6*c-.8*k+look-(lost?.6:0),e1:-.8*c-.3*k+(lost?-.8:0),e2:-.8*c-.3*k+(lost?-.8:0),tail:c>.5?
3*Math.sin(f*1.1):on&&f>64?2.4*wave(f,5):0,eye:f<34?"open":on?f<64?"open":"glad":lost?"wide":f>140||f>122?"calm":"open",lx:-1,grin:lost?"flat":0,l2x:-3*look,l2y:-7*look,...back2>0&&
back2<1?trot(f,-.7,10,2.4):{}}},bg:(d,f)=>{const come=1-go(f,0,12),away=ramp(f,104,114)**2;f<116&&snake(d,f,f<50?1:f<58?.5:f<98?f%24<5?.35:0:1,Math.max(come,away),11+6*ramp(f,48,53))},
fx:(d,f)=>{dust(d,f-52,20,14),f>104&&dust(d,f-105,6,10)}}),add("gaveup","Small moments","One ear has given up",{len:112,once:1,pose:f=>{const k=go(f,8,20)*(1-.22*bump(f,20,23,23,27))*
(1-bump(f,58,62,66,76))*(1-go(f,91,97)),b=bump(f,50,56,60,64)+bump(f,84,90,94,98);return{...breathe(f),flop:k,e2:(k>.3,0),eye:f>22&&f<44?"calm":f>48&&f<62||f>84&&f<96?"shut":"calm",
ly:0,lx:f>20&&f<46?-1:0,puff:1.2*b,ny:f>20&&f<46?-1:-1.6*b,beak:b>.8?.3:0,tail:f>96?2*Math.sin(f/2):0,grin:f>20&&f<48?"flat":0}},fx:(d,f)=>{for(const s of[58,91]){const k=f-s;if(k>=
0&&k<9)for(const u of[0,4])rect(d,14-k*.5-u,30-k*1.6,1,3,"#cfc8ff")}}}),add("chase","Small moments","Catches his tail. Now what?",{len:104,once:1,pose:f=>{const g=within(f,14,56),t=(f-
14)/14*TAU,c=Math.cos(t),k=bump(f,56,62,88,98);return g?{dx:Math.round(3*Math.sin(t)),face:c>.3?1:c<-.3?-1:0,wrap:clamp(.5-.5*c),...trot(f,1.6,8,4),hx:c<0?6:-2,eye:"open",e1:.8,e2:.6,
beak:f%14<7?.5:0,by:f%4<2?0:-1}:{wrap:k,hy:8*k,ny:k,eye:f<14?"open":f<74?"wide":"calm",face:f>4&&f<14?-1:(f>98,1),hx:f>4&&f<14?3:-5*k,grin:"flat",e1:f<14?-.5:.4*k,e2:f<14?-.5:.4*k}},
fx:(d,f)=>{f>14&&f<58&&dust(d,(f-14)%14,38,16)}}),add("scratch","Small moments","Scratches an ear. There is a lot of it",{len:80,once:1,pose:f=>{const k=bump(f,4,14,58,70),s=f>13&&
f<58?Math.sin(TAU*f/6):0;return{...SIT,ha:12*k+1.5*s,hx:3*k,hy:2*k,...k>.3?{l4x:-8,l4y:-5}:{},e1:.5*k+.2*s,eye:k>.5?"glad":"calm",grin:k>.5?"tongue":0,tail:s}},fx:(d,f)=>{const c=coat(
LOOK),k=bump(f,4,14,58,70),g=f>13&&f<58?Math.sin(TAU*f/6):0,x=lerp(47,49+g,k),y=lerp(53,33-2*g,k);k>.3&&foreleg(d,null,toneOf(LOOK),{},l=>{tube(l,[[42.6,49],[lerp(47,53,k),47-g]],7,
5),tube(l,[[lerp(47,53,k),47-g],[x,y]],4.8,3.4),ell(l,x-.6,y-.4,2.6,2.2)},w=>rect(w,40,Math.round(y)-4,20,7),0);for(let i=0;i<5;i++){const k2=f-20-i*7;k2>=0&&k2<18&&rect(d,Math.round(
56+k2*.5+i),Math.round(20+k2*k2*.11),2,1,c[1])}}});const gnat=(d,x,y,f)=>{rect(d,Math.round(x),Math.round(y),2,2,INK),f%4<2?(rect(d,Math.round(x)-1,Math.round(y)-1,1,1,"#d8e4ff"),rect(
d,Math.round(x)+2,Math.round(y)-1,1,1,"#d8e4ff")):rect(d,Math.round(x),Math.round(y)-2,2,1,"#d8e4ff")};add("fly","Small moments","A fly likes his left ear",{len:144,once:1,pose:f=>{
const on=f>30&&f<46||f>66&&f<82,h=twitch(f,44,80);return{...breathe(f),e2:.3*on+1.3*h,lx:f<24||f>50&&f<60||f>86?-1:0,ly:-1,ny:-1,eye:on||f>100&&f<124?"cross":"calm",beak:f>122&&f<125?
.8:0,chew:0,hy:-3*bump(f,116,122,124,130),hx:-4*bump(f,116,122,124,130),grin:f>126?"flat":0,tail:1.2*wave(f,1)}},fx:(d,f)=>{const S=[[0,44,-14],[22,6,6],[30,3,11],[46,3,11],[54,-8,
-4],[66,3,11],[82,3,11],[92,-10,6],[112,4,18],[118,8,30],[122,16,40]];if(f>122)return;let i=0;for(;i<S.length-2&&f>=S[i+1][0];)i++;const[a,x,y]=S[i],[b,u,v]=S[i+1],t=ramp(f,a,b),m=x===
u?0:2;gnat(d,lerp(x,u,t)+m*Math.sin(f),lerp(y,v,t)+m*Math.cos(f*1.3),x===u?2:f),!(f<6)&&f>133&&saysAt(d,f,133,144,0,4,"OH")}}),add("plump","Small moments","Plumps up his tail, and \
tries it",{len:128,once:1,pose:f=>{const t=f-24,p=within(f,24,72),g=p?t%12:0,h=p?bump(g,0,4,5,8):0,L=(t/12|0)%2;if(f>=78){const k=go(f,78,90)*(1-go(f,112,124));return{...HUG,hy:6*k,
hx:-2*k,ha:-6*k,eye:k>.6?"glad":"calm",e1:.8*k,e2:.6*k,sit:1,wrap:f>120?1-go(f,119,127):1,...f>120?paws([30,52],[38,52]):{},face:f>120?0:.6}}const s=go(f,2,14);return{...SIT,sit:f<
3?0:1,wrap:go(f,8,22),fluff:p&&g>5?.5:0,...paws([lerp(30.7,30,s)-3*h,lerp(53.4,48.6,s)-(L?0:5*h)],[lerp(37.3,39,s),lerp(53.4,48.6,s)-(L?5*h:0)]),hy:2*h,face:.6*s,eye:p?"cross":"cal\
m",e1:.3*h,e2:.3*h,ty:p&&g>5&&g<9?2:0}},fx:(d,f)=>{if(f>28&&f<74&&(f-24)%12<8){const k=(f-24)%12;for(const[i,j]of[[-6,-2],[6,-3],[0,-7]])raw(d,30+i*(1+k*.1),44+j*(1+k*.1),WHITE)}}}),
add("listen","Small moments","Hears something, far below",{len:128,once:1,pose:f=>{const k=bump(f,4,18,88,100),h=f>40&&f<84;return{...pose({hx:-4,hy:11,ha:14,a:4,ny:1},k),e1:lerp(0,
-.3,k),e2:1.2*k+(h&&f%16<4?.4:0),eye:k>.6&&f<80?"shut":f>83&&f<112?"wide":"calm",tail:h?0:wave(f,1),b:-k}},fx:(d,f)=>{if(f>40&&f<84)for(const o of[0,8]){const q=(f+o)%16;for(const m of[
-1,1])rect(d,8+m*(4+q*.6),55-(q>>2),1,2,"#cfc8ff")}saysAt(d,f,94,122,34,-4,"MOLE")}}),add("sneeze","Small moments","Sneezes himself backwards",{len:80,once:1,pose:f=>{const a=bump(
f,4,22,25,27),b=bump(f,25,27,32,44);return{ny:-2*a+2*b,ha:8*a-8*b,hy:-3*a+7*b,hx:3*a-4*b,e1:1.3*a-.9*b,e2:1.3*a-.9*b,wind:0,beak:a>.5?.5:b>.5?1:0,eye:a>.3||b>.2?"tight":f>46&&f<60?
"wide":"calm",dx:6*go(f,26,34)-6*go(f,60,74),fluff:b,...f>60&&f<74?trot(f,.5,8,2):{},tail:3*b}},fx:(d,f)=>{const k=f-26;if(k>=0&&k<10)for(let i=0;i<10;i++)raw(d,12-k*(1+hash(i)*1.8),
41+(hash(i+9)-.4)*k*2.4,"#d8f0ff");dust(d,f-28,44,12)}}),ITEMS.harp=(d,x,y,f=-9,n=-1)=>{flat(d,WOOD,l=>rect(l,x+7,y-26,2,24));for(let i=0;i<5;i++){const c=WIRES[i][1],s=i===n&&f%4<
2?1:0;rect(d,x-6+i*3,y-22-(i>>1),1,8,c),rect(d,x-6+i*3+s,y-15,1,7,c),rect(d,x-6+i*3,y-8,1,4,c)}flat(d,BOX,l=>{rect(l,x-8,y-4,18,5),poly(l,[[x-9,y-26],[x+10,y-31],[x+10,y-26],[x-9,y-
21]])}),rect(d,x-8,y-4,18,1,VIOLET[1]);for(let i=0;i<5;i++)rect(d,x-6+i*3,y-2,1,1,WIRES[i][1])};const TUNE=[0,2,1,3,4,2,3,1],pluck=f=>TUNE[(f>>3)%8],playing=(f,live=1)=>{const n=pluck(
f),g=f%8;return{...paws([live?9+n*3+(g<3?1:3):19,live?42+(g<3?0:-2):46],[23,47]),hx:-2+Math.round(1.6*Math.sin(TAU*f/32)),ha:-5+4*Math.sin(TAU*f/32),eye:"shut",tail:1.6*Math.sin(TAU*
f/32),e1:.3+.3*Math.sin(TAU*f/16),e2:.3-.3*Math.sin(TAU*f/16),ny:1}},HARPX=10;add("harp","Small moments","Plays the harp. The strings were going somewhere",{len:128,item:"harp",at:[
HARPX,55],intro:{len:10,pose:f=>glide(f,[0,SIT],[9,playing(0)]),bg:d=>ITEMS.harp(d,HARPX,55)},bg:(d,f)=>ITEMS.harp(d,HARPX,55,f,f%8<6?pluck(f):-1),pose:f=>playing(f),fx:(d,f)=>notes(
d,f,64,[[-4,22,0,"#ffd166"],[16,20,22,"#f79bee"],[2,18,43,"#8be0da"]])}),ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0),add("story","Toys and hobbies","Reads until the first line",{len:160,
item:"tome",at:[8,55],keep:1,intro:{len:12,pose:f=>glide(f,[0,{}],[11,{...LIE,hy:4,ny:2}]),bg:(d,f)=>book(d,2,56,f/11,0)},bg:(d,f)=>book(d,2,56,1,f<60?f:0),pose:f=>{const s=go(f,60,
100)*(1-go(f,142,150));return{...LIE,hx:-2-4*s,ny:2,lx:f<60&&f%24<12?-1:0,eye:s>.4?"shut":"calm",e1:.3+.5*s,e2:.3+.7*s,tail:wave(f/10*3,1),...breathe(f),hy:4+4*s+(s>.8&&wave(f,2)>.3?
1:0)}},fx:(d,f)=>{if(f>100&&f<142){const k=f-100;for(const o of[0,20]){const q=k-o;q>0&&q<22&&art(d,26+q*.3,22-q*.5,["####","..#.",".#..","####"],{"#":"#cfc8ff"},MIRROR)}}}});const NEEDLES=(d,f,n)=>{
const s=f%8<4?1:0;for(const[m,x]of[[1,28],[-1,41]])line(d,x,46+(m>0?s:1-s),x+m*9,38+(m>0?0:1)*s,SILVER[2],2);n>0&&flat(d,PINKW,l=>rect(l,29,46,12,Math.max(2,Math.round(n))));for(let i=0;i+
2<n;i+=2)for(let j=0;j<6;j++)rect(d,29+j*2+(i%4?1:0),47+i,1,1,PINKW[0])},YARN=(d,x,k)=>wireOf(d,[[lerp(x+3,30,k),50],[lerp(x+3,24,k),lerp(50,54,k)],[lerp(x+3,18,k),lerp(50,53,k)],[
x+3,50]],PINKW,2,0);add("knit","Toys and hobbies","Knits with what others make workflows of",{len:144,item:"spool",at:[12,55],intro:{len:14,pose:f=>glide(f,[0,SIT],[4,{...paws([19,
47],[30,48]),hx:-3,ny:2}],[13,{...paws([28,46],[41,46]),ny:2}]),bg:(d,f)=>{f<6?sunk(d,go(f,0,5),20,l=>inFrame(-22,0,0,0,0,()=>NEEDLES(l,0,2))):YARN(d,12,go(f,6,13)),ITEMS.spool(d,12,
55)},fx:(d,f)=>{f>5&&inFrame(lerp(-22,0,go(f,5,13)),-3*arc(ramp(f,5,13)),0,0,0,()=>NEEDLES(d,0,2))}},bg:(d,f)=>{const x=12+(f%48<24?1:0);YARN(d,x,1),ITEMS.spool(d,x,55,f/3)},pose:f=>{
const s=f%8<4?1:0,u=bump(f,104,112,126,136);return{...paws([28,46+s-5*u],[41,47-s-5*u]),hy:s,ny:2-2*u,eye:blink(f,60)?"shut":u>.5?"glad":"calm",e1:.3+.2*s,e2:.3,tail:wave(f,1)}},fx:(d,f)=>{
const u=bump(f,104,112,126,136);inFrame(0,-5*u,0,0,0,()=>NEEDLES(d,f<104?f:0,2+6*ramp(f,0,100)*(1-ramp(f,132,143))))},grip:[1,2]});const heapS=(d,x,y,k)=>{k>.1&&part(d,l=>{poly(l,[
[x-11*k,y+.9],[x-5*k,y-6*k],[x+1*k,y-9*k],[x+7*k,y-4*k],[x+11*k,y+.9]])},["#c08a4a","#e8b46a","#ffdca0"])};add("dig","Toys and hobbies","Digs. He doesn't know what for, it is just \
very good",{len:128,once:1,bg:(d,f)=>{const t=layer();heapS(t,62,55,.9*go(f,8,70)),lower(d,t,14*go(f,110,127))},pose:f=>{const g=within(f,8,72),s=f%6<3?1:0,k=bump(f,4,12,70,80);return{
a:4*k,b:-2*k,hx:-3*k,hy:6*k+(g?s:0),ny:2*k,l1x:g?s?-6:3:0,l1y:g&&s?-2:0,l2x:g?s?3:-6:0,l2y:g&&!s?-2:0,tail:g?2*Math.sin(f):2.4*wave(f,4)*bump(f,84,88,100,108),e1:.7*k,e2:.5*k,eye:g?
"glad":f>84&&f<108?"open":"calm",grin:f>84&&f<108?"tongue":0,face:f>84&&f<104?0:1}},fx:(d,f)=>{if(flat2(d,20,bump(f,8,30,104,124)),f>8&&f<72)for(let i=0;i<6;i++){const k=(f+i*4)%24,
t=k/16;t<1&&f-k>6&&rect(d,Math.round(lerp(26,58+i,t)),Math.round(50-26*arc(t)+i%3*2),2,2,i%2?"#e8b46a":"#c08a4a")}}});const flat2=(d,x,k)=>{k>.2&&(rect(d,Math.round(x-7*k),55,Math.
round(14*k),1,INK),rect(d,Math.round(x-5*k),54,Math.round(10*k),1,"#5f3b20"))},TOWER=[[".....r......",".....rr.....",".....d......","...s.s.s....","...sssss....","s.sshssss.s.","ss\
sshsssssss","ssshhssdsssS","ssshssddssSS","ssshssddssSS"]],SANDY={s:"#e8b46a",h:"#ffdca0",S:"#c08a4a",d:"#7a4a22",r:"#d62f3f"};add("castle","Toys and hobbies","Builds a castle with\
 a room for each ear",{len:160,once:1,item:"bucket",at:[14,55],back:"gone",pose:f=>{const p=within(f,10,70),g=(f-10)%20,h=p?bump(g,2,7,8,11):0,w=bump(f,100,106,124,134);return{...paws(
[19,48-6*h],[27,50-5*h]),hx:-4,ha:-6,ny:1,lx:-1,eye:f>96&&f<134?"glad":"calm",e1:.3+.4*h,e2:.2+.4*h,tail:2.4*w*Math.sin(f*.8),...f>142?glide(f,[142,{...SIT,hx:-4}],[159,SIT]):f<8?glide(
f,[0,SIT],[8,{...paws([19,48],[27,50]),hx:-4,ha:-6}]):{}}},fx:(d,f)=>{const n=f<10?0:Math.min(3,1+Math.floor((f-18)/20)),up=f<70?bump((f-10)%20,9,14,17,20):f<80?go(f,70,80):1,t=layer();
if(f>17){const rows=TOWER[0].slice(n>2?0:n>1?4:7);inked(t,5,56-rows.length,rows,SANDY)}if(lower(d,t,18*go(f,142,159)),f<72){const y=f<10?55:55-11*up-(n>1?4*(n-1)*(up>.1?1:0):0);f<18||
up>.1?planted(12,y,(x,y2)=>inFrame(0,0,0,0,0,()=>ITEMS.bucket(d,x,y2))):ITEMS.bucket(d,12,55-(n-1)*3)}else if(f<96){const k=go(f,72,82);lowerFn(d,14*go(f,84,96),l=>ITEMS.bucket(l,lerp(
12,-6,k),55-12*(1-k)))}}});const lowerFn=(d,n,fn)=>{const t=layer();fn(t),lower(d,t,n)},PIECES=[[0,0],[1,0],[0,1],[1,1]];add("puzzle","Toys and hobbies","One piece is missing. He i\
s sitting on it",{len:160,item:"jigsaw",at:[16,55],intro:{len:16,pose:f=>glide(f,[0,SIT],[15,{...paws([20,50],[30,51]),hx:-4,ny:2}]),bg:(d,f)=>sunk(d,go(f,0,14),16,l=>boardP(l,3)),
fx:d=>ITEMS.jigsaw(d,22,55)},bg:(d,f)=>boardP(d,f>104&&f<150?4:3),pose:f=>{const l=bump(f,60,68,86,94),p=bump(f,94,102,104,112);return{...paws([20-8*p,50-4*p],[lerp(30,44,l),51]),hx:-4+
9*l,ha:f>10&&f<50?8*Math.sin(TAU*f/40):0,ny:2,lx:l>.5?1:-1,eye:f>74&&f<94?"wide":f>112&&f<140?"glad":"calm",e1:.5*l,e2:.3+.3*wave(f,2),by:l>.5?-1:0,tail:f>112&&f<140?2*Math.sin(f/2):
0}},fx:(d,f)=>{f<66||f>150?ITEMS.jigsaw(d,22,55):f<104&&ITEMS.jigsaw(d,lerp(22,f>92?9:22,go(f,92,103)),55-12*arc(ramp(f,92,103))),saysAt(d,f,14,54,2,4,"?")}});const boardP=(d,n)=>{
flat(d,WOOD,l=>rect(l,-8,38,21,18));for(let i=0;i<4;i++){const[a,b]=PIECES[i];i<n&&(rect(d,-7+a*10,39+b*8,9,8,i%2?TEAL[1]:TEAL[2]),rect(d,-7+a*10,46+b*8,9,1,TEAL[0]))}n>3&&art(d,-4,
43,["#...#","##.##","#####","#.#.#",".###."],{"#":WHITE})};add("develop","Toys and hobbies","Licks the noise off until there is a picture",{len:160,item:"static",at:[8,55],intro:{len:10,
pose:f=>glide(f,[0,{}],[9,{hx:-3,hy:5,ny:1}]),bg:d=>ITEMS.static(d,8,55)},bg:(d,f)=>{const k=f<100?f/100:1-ramp(f,146,159);ITEMS.picture(d,8,55,k,f<100?Math.floor(f/4)%5:0)},pose:f=>{
const l=f<100,g=f%12,u=bump(f,104,112,134,146);return{hx:l?-4+(f>>4)%3:lerp(-3,3,u),hy:l?5+2*Math.sin(TAU*g/12):5-6*u,ny:1-2*u,eye:l?"shut":u>.4?"glad":"calm",grin:"tongue",tail:1.4*
wave(f,2)+(u>.5?Math.sin(f):0),e1:.4,e2:.4,a:1}},fx:(d,f)=>{f>108&&f<140&&twinkle(d,f-108,[[-2,36,0],[18,40,8]])}}),add("stack","Toys and hobbies","Stacks boxes. Then somebody upda\
tes",{len:176,once:1,keep:1,pose:f=>{const n=Math.min(3,f/26|0),g=f%26,p=f<78?bump(g,4,12,15,22):0,w=within(f,92,116),c=f>116;return{...paws([18,50-6*p],[23,51-6*p]),...c||f<3?{l1x:0,
l1y:0,l2x:0,l2y:0}:{},hx:-3*(f>3&&f<116?1:0),ny:f<78?1-2*p:-1,lx:-1,eye:w?"wide":within(f,116,128)?"tight":(c&&f<160,"calm"),e1:w?-.7:within(f,116,140)?2:.2,e2:w?-.7:within(f,116,140)?
2:.2,grin:c?"flat":0,tail:within(f,80,92)?2*Math.sin(f):0,hy:within(f,116,124)?3:0}},bg:(d,f)=>{const C=[ORANGE,TEAL,VIOLET],up=f<78?11*[0,1,2].reduce((n,i)=>n+go(f-i*26,4,13),0):33,
w=f>90?1.6*Math.sin(f*.7)*ramp(f,90,114):0;for(let i=0;i<3;i++){const y0=55-i*11;if(f<116)i*11+up>22.5&&lowerFn(d,33-up,l=>boxOf(l,8+w*i,y0,17,11,C[i],9));else{const k=f-116,q=ramp(
k,0,12-i*3+1),x=8+[2,-6,-14][i]*q,y=Math.min(55,lerp(y0,55,q*q));lowerFn(d,18*go(f,150,170),l=>boxOf(l,x,y-0,17,11,C[i],9))}}},fx:(d,f)=>{dust(d,f-126,4,12),f>80&&f<112&&saysAt(d,f,
80,112,32,-4,"YES")}}),add("sunbath","Toys and hobbies","Turns the ears to the sun",{len:160,intro:{len:20,pose:f=>glide(f,[0,{}],[19,{...LIE,hy:2,ny:-2}]),bg:(d,f)=>sun(d,1-go(f,0,
19))},bg:(d,f)=>sun(d,0,f),pose:f=>({...LIE,hy:2,ny:-2,...breathe(f),e1:.25+.25*wave(f/10*3,1),e2:.25+.25*wave(f/10*3,1),eye:f>90&&f<100?"calm":"shut",grin:0,ty:-2+2*wave(f/10*3,1),
chew:0}),fx:(d,f)=>steam(d,f,26,14,2,26)});const sun=(d,k,f=0)=>{const y=-4+80*k,t=layer(),r=9;for(let i=0;i<12;i++){const a=i*TAU/12+f*TAU/480,n=i%2?4:6;line(t,66+(r+3)*Math.cos(a),
y+(r+3)*Math.sin(a),66+(r+n)*Math.cos(a),y+(r+n)*Math.sin(a),GOLD[1],2)}part(t,l=>ell(l,66,y,r,r),GOLD,{n:2}),lower(d,t,0)};add("lullaby","Toys and hobbies","Winds up a music box f\
or somebody else",{len:160,item:"musicbox",at:[13,55],bg:(d,f)=>ITEMS.musicbox(d,13,55,TAU*f/16),intro:{len:16,pose:f=>({...paws([22+Math.round(2*Math.cos(f*.8)),50+Math.round(2*Math.
sin(f*.8))]),hx:-3,ny:2}),bg:(d,f)=>ITEMS.musicbox(d,13,55,f*.8)},pose:f=>{const s=go(f,20,100)*(1-go(f,144,154));return{...SIT,hx:lerp(-3,4,s),hy:7*s,ha:10*s,ny:2,eye:s>.4?"shut":
"calm",e1:1.1*s,e2:1.1*s,tail:.8*wave(f/10*3,1),...breathe(f),l1x:lerp(-8,0,go(f,0,10)),l1y:lerp(-3,0,go(f,0,10))+0}},outro:{len:8,pose:f=>({...SIT,eye:f<6?"shut":"calm",hx:-3+3*f/
7}),bg:d=>ITEMS.musicbox(d,13,55,0)},fx:(d,f)=>notes(d,f,80,[[6,38,0,"#ffd166"],[16,36,27,"#8be0da"],[10,40,53,"#f79bee"]])});const WALLP=["rabbit","wolf","crab"],SHAPES={rabbit:["\
.##..##.",".##..##.",".##..##.",".##..##.",".######.","########","########",".######."],wolf:[".#.#....",".####...","######..","#######.","..#####.","######..","..####..","..####.."],
crab:["##....##","#......#","##.##.##",".######.",".######.","#.####.#","#.#..#.#","........"]};add("shadows","Toys and hobbies","Shadow puppets, all with the ears",{len:144,intro:{
len:18,pose:f=>glide(f,[0,{}],[17,{...SIT,lx:-1}]),bg:(d,f)=>sunk(d,go(f,0,16),38,l=>ITEMS.lamp(l,66,55))},bg:(d,f)=>{ITEMS.lamp(d,66,55,0);const i=Math.floor(f/48)%3;for(let r=-10;r<=
10;r++)for(let c=-10;c<=10;c++)c*c+r*r<104&&rect(d,-3+c,10+r,1,1,"#ffe9a0");const g=f%48;g>6&&g<44&&SHAPES[WALLP[i]].forEach((q,j)=>[...q].forEach((k,m)=>{k==="#"&&rect(d,-11+m*2+(g%
16<8?0:1),2+j*2,2,2,"#5b4a7a")}))},pose:f=>{const i=Math.floor(f/48)%3,g=f%48,k=bump(g,2,7,42,47),t=g%16<8?0:.25;return{...SIT,e1:[-.9,.4,1.4][i]*k+t*k,e2:[-.9,.4,1.4][i]*k-t*k,hx:0,
face:0,lx:-1,eye:"open",grin:0,tail:wave(f,1),...i===2?paws([26,45],[42,45]):{},...i===2&&k<.5?{l1x:0,l1y:0,l2x:0,l2y:0}:{}}}}),add("seed","Toys and hobbies","Rolls the dice for a \
better day",{len:112,once:1,item:"dice",at:[15,55],pose:f=>{const g=bump(f,0,6,12,18),l=f>36&&f<90;return{...paws([lerp(30.7,19,g),lerp(53.4,48-(f>9?8:0),g)]),hx:-3*bump(f,0,6,90,104),
ny:2,lx:-1,eye:f>44&&f<66?"open":f>68&&f<96?"shut":"calm",grin:f>60&&f<96?"flat":0,e1:l?-.3:0,e2:l?-.3:0,hy:2*bump(f,66,72,84,92)}},fx:(d,f)=>{const t=ramp(f,11,38),n=f<38?[5,2,4,6,
3,2][(f>>2)%6]:1,x=lerp(15,-2,f<11?0:t)+17*go(f,98,110),y=55-(f<11?0:14*arc(ramp(f,11,24))+5*arc(ramp(f,24,33)));f>11&&f<36?inFrame(x,y-4,f*.5,0,0,()=>ITEMS.dice(d,0,4,n)):ITEMS.dice(
d,x,y,n),saysAt(d,f,66,98,30,-6,"AGAIN")}});const PHONES=(d,P)=>{flat(d,NAVY,l=>{for(let i=0;i<=18;i++)rect(l,CX-9+i,CY-7-Math.round(3.4*arc(i/18)),1,2)});for(const m of[-1,1]){const x=CX+
m*11.4;part(d,l=>ell(l,x,CY-5,3,4.4),REDS),ell(d,x,CY-5,1.2,2.2,REDS[0])}};add("tunes","Listening to music","Has headphones on. They reach about a third of the ears",{len:64,pose:f=>{
const s=Math.sin(TAU*f/32),b=f%8<3;return{hx:Math.round(-2*s),hy:b?1:0,by:b?1:0,ha:-4*s,tail:2*s,eye:"shut",e1:.25+.25*s,e2:.25-.25*s,l1y:f%16<4?-2:0}},onHead:d=>PHONES(d),fx:(d,f)=>notes(
d,f,64,[[-4,20,0,"#ffd166"],[50,16,32,"#8be0da"]])}),add("nod","Listening to music","Sways, and his ears sway after him",{len:64,pose:f=>{const s=Math.sin(TAU*f/32),t=Math.sin(TAU*
(f-5)/32);return{hx:Math.round(-2*s),ha:-5*s,hy:f%8<3?1:0,by:f%16<3?1:0,tail:2.4*t,e1:.2+.4*t,e2:.2-.4*t,eye:f>40&&f<56?"glad":"calm"}}}),add("mind","While you type","Keeps you com\
pany, with one ear",{len:160,pose:f=>({...SIT,...breathe(f),hy:2,ny:2,hx:-2,ly:1,lx:f%40<20?-1:0,e1:.2+.5*twitch(f,62,70),e2:.2+.3*wave(f/10*3,1),eye:blink(f,34,100,106)?"shut":"ca\
lm",tail:.9*wave(f/10*3,1)})}),add("types","While you type","Types along on his own tail",{len:64,pose:f=>{const g=f%8,l=f%16<8,k=f<48&&g<3?1:0;return{...HUG,...paws([29,45+(l&&k?2:
0)],[40,45+(!l&&k?2:0)]),face:.6,wrap:1,hy:1+k,ny:2,e1:.2+.2*k,e2:.2,ty:0,eye:f>50&&f<60?"shut":"calm"}}}),add("well","While you type","Nods, wakes up from it, and nods again",{len:24,
once:1,pose:f=>({hy:4*bump(f,2,6,8,12)+2*bump(f,13,16,17,21),ny:2*bump(f,2,6,8,12),eye:f>3&&f<11||f>13&&f<19?"shut":"calm",e1:.6*bump(f,2,6,8,14),e2:.6*bump(f,2,6,8,14),tail:1.4*bump(
f,8,12,16,22)})});const barOf=(d,x,y,w,k,c=VIOLET)=>{flat(d,BOX,l=>rect(l,x,y,w,5)),rect(d,x+1,y+1,Math.round((w-2)*clamp(k)),3,c[1]),rect(d,x+1,y+1,Math.round((w-2)*clamp(k)),1,c[2])};
add("load","Loading a model","Is loading. It gets to 99 and has a lie-down",{len:144,intro:{len:14,pose:f=>glide(f,[0,{}],[13,{...LIE,wrap:1}]),bg:(d,f)=>sunk(d,go(f,0,12),40,l=>barOf(
l,-10,20,24,0))},bg:(d,f)=>{const k=f<70?.96*ease(f/70):f<132?.96:1-ramp(f,138,143);barOf(d,-10,20,24,k,f>131&&f<139?GREEN:VIOLET)},pose:f=>{const s=go(f,74,92)*(1-bump(f,128,131,138,
143))*(1-ramp(f,140,143));return{...LIE,wrap:1,...breathe(f),hy:5+3*s,eye:s>.5?"shut":f>128&&f<140?"open":"calm",lx:f<74?-1:0,ly:f<74?-1:0,e1:.2+.6*s,e2:.2+.6*s,fluff:.25*bump(f,128,
132,136,143)}}});const BAGGED=["ball","dice","book","mug"];add("pack","Loading a model","Puts everything into his tail. It fits",{len:128,pose:f=>{const g=f%32,k=bump(g,2,10,14,20),
t=bump(g,10,16,20,28);return{...HUG,...paws([lerp(30,21,k),46+4*k],[39,46]),face:.6,wrap:1,hx:-2*k,hy:k,ny:2,fluff:.3*bump(g,20,23,26,31),eye:g>20&&g<26?"shut":"calm",e1:.2+.3*t,e2:.2}},
fx:(d,f)=>{const i=Math.floor(f/32)%4,g=f%32,u=go(g,0,8),t=go(g,12,22),x=lerp(12,28,t),y=lerp(55,45,t)-6*arc(t);if(g<26){const n=BAGGED[i],it=l=>n==="book"?ITEMS.tome(l,x+4,y):ITEMS[n](
l,x,y);g<20?sunk(d,u,16,it):into(d,16*ramp(g,19,25),46,it)}if(g>21&&g<28)for(const[a,b]of[[-4,-3],[3,-4],[0,-6]])raw(d,28+a*(1+(g-21)*.2),42+b*(1+(g-21)*.2),WHITE)}});const CLOUDS=[
["..#..",".###.","#####","..#..","..#.."],[".###.","#...#","..##.",".....","..#.."],["#...#","##.##","#####","#.#.#",".###."]],cloudOf=(d,x,y,k,i,f)=>{for(let r=-7;r<=7;r++)for(let c=-11;c<=
11;c++){const e=(c/11)**2+(r/7)**2,b=.85+.15*Math.sin(Math.atan2(r,c)*6);if(e>b)continue;const q=rnd(c+40>>1,r+40+(f>>2)*3>>1),noisy=q>k,s=CLOUDS[i][Math.floor((r+5)/2)]?.[Math.floor(
(c+5)/2)]==="#";rect(d,x+c,y+r,1,1,e>b*.78?"#cfc8ff":noisy?NOISY[Math.floor(q*97)%NOISY.length]:s?"#6b5bc4":"#fdfaff")}};add("think","Thinking","Thinks. It starts as noise, like ev\
erything",{len:144,pose:f=>({...breathe(f),face:1,ny:-1,ly:-1,lx:f%48<24?0:1,ha:3*wave(f,1),e1:.2*wave(f,2),e2:.2*wave(f,2,.3),tail:1.4*wave(f,1),eye:blink(f,22,88)?"shut":f%48>34&&
f%48<46?"glad":"calm"}),fx:(d,f)=>{const g=f%48;cloudOf(d,60,8,g<44?ramp(g,4,34):1-ramp(g,44,48),Math.floor(f/48)%3,f),part(d,l=>ell(l,48,17,1.8,1.4),["#cfc8ff","#fdfaff",WHITE]),part(
d,l=>ell(l,43,20,1,1),["#cfc8ff","#fdfaff",WHITE])}}),add("pace","Thinking","Walks up and down until it comes to him, or until he sits",{len:96,speed:.8,pose:f=>({...WALK(f,.8),hy:3+
beat(f,8),ny:1,lx:-1,ly:1,tail:1.8*wave(f,2),e1:.3+.2*wave(f,6),e2:.3,grin:"flat",eye:f>60&&f<78?"shut":"calm"})}),add("ponder","Thinking","Leaves it to the dice",{len:128,item:"di\
ce",at:[14,55],intro:{len:10,pose:f=>glide(f,[0,SIT],[9,{...paws([20,49]),hx:-3,ny:2}]),fx:d=>ITEMS.dice(d,14,55)},pose:f=>{const g=f%64,t=within(g,6,34),s=f%4<2?1:-1,u=bump(g,1,7,
32,39);return{...SIT,...paws([lerp(20,29,u)+(t?s:0),lerp(50,45,u)],[lerp(37.3,40,u)+(t?s:0),lerp(53.4,45,u)]),hx:3*u-3,ny:2-2*u,ha:t?3*s:0,lx:t?0:-1,eye:t?"shut":g>40?"open":"calm",
e1:t?.3+.2*s:0,e2:t?.3-.2*s:0,tail:1.2*wave(f,2)}},fx:(d,f)=>{const g=f%64,n=[3,6][Math.floor(f/64)%2],p=[6,3][Math.floor(f/64)%2];if(g<6)ITEMS.dice(d,lerp(14,34,ramp(g,0,6)),lerp(
55,49,ramp(g,0,6)),p);else if(g<34)ITEMS.dice(d,34+(f%4<2?1:-1),49,[1,4,2,5][(f>>1)%4]);else{const t=ramp(g,34,44);ITEMS.dice(d,lerp(34,14,t),lerp(49,55,t)-8*arc(t),t<1?[2,5,1][(f>>
1)%3]:n)}},grip:[1,2]}),add("read","Using tools","Listens to the file. Reading is for the others",{len:128,item:"tome",at:[6,55],intro:{len:14,pose:f=>glide(f,[0,{}],[13,{hx:-4,hy:8,
ny:1,a:3}]),bg:(d,f)=>book(d,-2,56,f/13,0)},bg:(d,f)=>{book(d,-2,56,1,f%64>50?f:0)},pose:f=>{const n=f%64,k=bump(n,44,48,52,58);return{hx:-4+2*k,hy:8-3*k,ny:1-k,a:3,e2:.9+.3*wave(f,
3),e1:.1,eye:k>.5?"open":n>18&&n<44?"shut":"calm",tail:1.3*wave(f,1),ha:7-7*k}},fx:(d,f)=>{const g=f%64;for(const[o,t]of[[4,"A"],[16,"B"],[28,"C"]]){const k=ramp(g,o,o+16);k>0&&k<1&&
word(d,Math.round(lerp(-8,1,k)),Math.round(lerp(47,22,k)),t,k>.85?"#b8860b":"#ffd166")}}}),add("connect","Using tools","Plugs one box into another, by mouth",{len:144,intro:{len:16,
pose:f=>glide(f,[0,{}],[15,{hx:-2,hy:4}]),bg:(d,f)=>sunk(d,go(f,0,14),20,l=>{boxOf(l,0,55,17,13,VIOLET),boxOf(l,66,55,17,13,TEAL)})},bg:(d,f)=>{boxOf(d,0,55,17,13,VIOLET),boxOf(d,66,
55,17,13,TEAL,9),f>78&&f<130&&twinkle(d,f-78,[[66,36,0],[0,36,6]])},pose:f=>{const u=go(f,8,30),v=go(f,34,72),w=go(f,84,104),t=f>40&&f<66;return{dx:6*v-6*w,hx:lerp(-4,9,v)-9*w+2*(1-
u),hy:4+3*arc(u)-4*bump(f,78,84,110,130),face:v>.5&&w<.5?-1:v>.2&&w<.8&&(v<.8||w>.2)?0:1,...t||f>84&&f<104?trot(f,.3,12,3):{},tail:f>78&&f<120?2*Math.sin(f*.7):wave(f,1),eye:f>78&&
f<118?"glad":"calm",e1:.3,e2:.3}},fx:(d,f,P)=>{const[x,y]=tip(P),a=[9,47];if(!(f<22||f>138))if(f<74){const g=f<34?[lerp(a[0],x,go(f,22,34)),lerp(a[1],y,go(f,22,34))]:[x,y];wireOf(d,
[a,[lerp(a[0],g[0],.33),Math.min(54,g[1]+7)],[lerp(a[0],g[0],.66),Math.min(54,g[1]+7)],g],GOLD,2.4)}else wireOf(d,[a,[22,54],[42,54],[57,47]],GOLD,2.4*(1-ramp(f,130,138))+.4)}}),add(
"mend","Using tools","Fixes it. It does need all of these wires",{len:128,item:"plugs",at:[12,55],intro:{len:12,pose:f=>glide(f,[0,{}],[11,{hx:-4,hy:7,ny:1}]),bg:(d,f)=>sunk(d,go(f,
0,10),24,l=>boxOf(l,6,55,19,20,ORANGE,2)),fx:d=>ITEMS.plugs(d,12,55)},bg:(d,f)=>{const j=f%16<3&&f<90?1:0;f>116?sunk(d,go(f,119,127),24,l=>boxOf(l,6,55,19,20,ORANGE,2)):sunk(d,1-go(
f,108,116),24,l=>boxOf(l,6+j,55,19,20,f>96?GREEN:ORANGE,f>96?9:2))},pose:f=>{const g=f%32,w=f<90,p=w?bump(g,6,12,14,24):0;return{hx:-4+8*p-(w?0:-3),hy:7-2*p-(w?0:6),a:2,ny:1,dx:2*p,
ha:-6*p,eye:w?p>.5?"tight":"cross":f<112?"glad":f>121?"cross":"calm",tail:w?1.6*p:2*Math.sin(f*.7),e1:.3+.5*p,e2:.3+.5*p}},fx:(d,f,P)=>{if(ITEMS.plugs(d,12,55),f<90){const[x,y]=tip(
P),g=f%32,c=WIRES[Math.floor(f/32)%3*2],a=[15,47];if(g>5&&g<26&&wireOf(d,[a,[lerp(a[0],x,.5),y+(g<14?1:4)],[x,y]],c,2.2,0),g>13&&g<20)for(const[i,j]of[[-4,-3],[3,-5],[5,1]])raw(d,15+
i*(g-12)*.5,44+j*(g-12)*.5,GOLD[2])}}}),add("sift","Using tools","Looks for one grain among all the others",{len:128,item:"bucket",at:[8,55],keep:1,intro:{len:12,pose:f=>glide(f,[0,
{}],[11,{hx:-5,hy:9,ny:1}]),bg:(d,f)=>{ITEMS.bucket(d,lerp(8,-6,go(f,0,11)),55),sunk(d,go(f,0,11),12,l=>heapS(l,12,55,1))}},bg:(d,f)=>{ITEMS.bucket(d,-6,55),heapS(d,12,55,1)},pose:f=>{
const g=f%64,s=f%6<3?1:-1,n=within(g,4,40),u=bump(g,42,46,56,62);return{hx:-5+(n?s:0)+2*u,hy:9-5*u,a:3,ny:1,eye:u>.4?"open":"calm",l1x:n?-4+2*s:0,l1y:n&&s>0?-2:0,tail:u>.4?2*Math.sin(
f):wave(f,1),e1:.5,e2:.4,b:-1}},fx:(d,f,P)=>{const g=f%64;if(g>41&&g<62){const[x,y]=tip(P);star(d,x-2,y,g%6<3?2:1,GOLD[1])}if(g<40)for(let i=0;i<4;i++){const k=(f+i*4)%16;raw(d,16-
k*.9-i,50-8*arc(k/16),i%2?"#ffdca0":"#c08a4a")}}});const KEYX=14,typing=(f,n=8)=>({l:Math.floor(f/n)%2,k:f%n<n*.4?1:0});add("work","Writing the answer","Types, with the tail for a \
cushion",{len:96,item:"keyboard",at:[KEYX,55],intro:{len:14,pose:f=>glide(f,[0,SIT],[13,{...paws([18,51],[25,51]),hx:-4,ny:2}]),fx:d=>ITEMS.keyboard(d,KEYX,55),grip:[1,2]},fx:d=>ITEMS.
keyboard(d,KEYX,55),grip:[1,2],pose:f=>{const{l,k}=typing(f),r=within(f,74,92);return{...paws([18+(f>>3)%3,50+(!l&&k?2:0)-(r?0:l*2)],[25,50+(l&&k?2:0)-(r?0:(1-l)*2)]),hx:-4,hy:r?3:
k,ny:2,lx:-1,ly:1,eye:r&&f<88||blink(f,40)?"shut":"calm",e1:.2+(r?.6:0),e2:.2+(r?.6:0),tail:wave(f,1)}}}),add("rush","Writing the answer","Types with four paws and an ear",{len:48,
item:"keyboard",at:[KEYX,55],intro:{len:14,pose:f=>glide(f,[0,SIT],[13,{...paws([17,49],[25,49]),hx:-4,ny:2}]),fx:d=>ITEMS.keyboard(d,KEYX,55),grip:[1,2]},grip:[1,2],pose:f=>{const l=f%
4<2,w=Math.sin(TAU*f/24);return{...paws([16+Math.round(2*w),l?51:45],[25+Math.round(2*w),l?45:51]),hx:-4,hy:l?1:0,ha:3*w,ny:2,eye:"wide",e1:.35+.15*w,e2:.35-.15*w,tail:1.4*w,by:l?0:
-1}},fx:(d,f)=>{ITEMS.keyboard(d,KEYX+(f%4<2?0:1),55);for(let i=0;i<4;i++){const k=(f+i*6)%24;if(k<14){const x=14+(i-1.5)*k*.7-4,y=44-k*1.7+k*k*.06;rect(d,Math.round(x),Math.round(
y),3,3,"#efedf8"),rect(d,Math.round(x),Math.round(y)+2,3,1,"#8a86a8")}}}}),add("scribe","Writing the answer","Writes with his tail. The ink was meant for it",{len:128,item:"sheet",
at:[6,55],intro:{len:16,pose:f=>glide(f,[0,{}],[15,{...LIE,wrap:1,tx:2,ty:-1,hx:1,hy:1,ny:2}]),bg:d=>ITEMS.sheet(d,6,55)},bg:(d,f)=>{const n=[0,1,2].map(i=>ramp(f,6+i*36,34+i*36));
f<119?sunk(d,1-go(f,112,119),9,l=>ITEMS.sheet(l,6,55,n)):sunk(d,go(f,119,127),9,l=>ITEMS.sheet(l,6,55))},pose:f=>{const g=f%36;return{...LIE,wrap:1,tx:f<112?lerp(2,-7,ramp(g,6,34)):
0,ty:f<112?-1+Math.sin(f*.9):-3,hx:1,hy:1,ny:2,lx:-1,ly:1,eye:blink(f,50,96)?"shut":f>112?"glad":"calm",e1:.2,e2:.2,ha:g<6?-3:2}}}),add("boxes","Writing the answer","Wires it toget\
her, box after box",{len:144,intro:{len:14,pose:f=>glide(f,[0,SIT],[13,{...paws([19,50],[27,50]),hx:-4,ny:1}])},pose:f=>{const g=f%36,p=bump(g,4,12,16,26),z=f>126;return{...paws([19,
50-(z?0:12*p)],[27,50]),hx:-4,ny:1-2*p,ly:p>.5?-1:0,lx:-1,e1:.2+.2*p,e2:.2,tail:wave(f,2),eye:f>116&&f<136?"glad":blink(f,60)?"shut":"calm"}},bg:(d,f)=>{const S=[[10,53,VIOLET],[-4,
40,TEAL],[10,27,ORANGE]],off=40*ramp(f,130,143);for(let i=0;i<3;i++){const g=f-i*36,[x,y,c]=S[i];if(g<4)continue;const l=layer(),k=go(g,4,12);if(i&&g>16){const[u,v]=S[i-1],q=ramp(g,
16,26);wireOf(l,[[u,v-9],[lerp(u,(u+x)/2+3,q),lerp(v-9,(v+y)/2-5,q)],[lerp(u,x,q),lerp(v-9,y,q)]],WIRES[i*2-1],2,0)}{const w=Math.max(2,Math.round(7*k))*2,h=Math.max(3,Math.round(10*
k));boxOf(l,x,y-Math.round((10-h)/2),w,h,c,g>26?9:k<1?0:1,k<1?{dots:0}:{})}lower(d,l,off)}}});const PUPS=[[-9,0,"sand"],[2,7,"snow"],[-3,3,"red"]],pupsAt=(d,f,k,o={})=>PUPS.forEach(
([x,q],i)=>{const a=go(k-i*3,0,10),u=o.u?o.u(f,i):0,l=layer();pup(l,[-6,5,16][i]+(o.x||0),55-u,f+q,{kind:i,open:o.open?.(f,i),up:o.up?.(f,i),wag:1,walk:o.walk,shut:o.shut}),lower(d,
l,24*(1-a))});add("call","Using subagents","Calls the little ones. They heard it the first time",{len:96,once:1,item:"horn",at:[12,55],pose:f=>{const b=bump(f,14,20,40,46),t=bump(f,
4,10,48,56);return{...paws([lerp(24,22,t),45],[30,46]),hx:-2,hy:-b,ny:-b,puff:b>.4?1:.4*ramp(f,8,14),eye:b>.3?"shut":f>54?"glad":"calm",e1:.9*b,e2:.9*b,tail:f>54?2*Math.sin(f*.7):wave(
f,1),lx:-1,ly:f>54?1:0,...t<.2?{l1x:0,l1y:0,l2x:0,l2y:0}:{}}},fx:(d,f,P)=>{const b=bump(f,4,10,48,56),[x,y]=tip(P);if(inFrame(lerp(12,x-4,b),lerp(55,y+1,b),0,0,0,()=>inFrame(0,0,-Math.
PI*b*0,0,0,()=>hornOf(d,0,0,b))),f>18&&f<42)for(let i=0;i<3;i++){const k=(f-18+i*5)%15;rect(d,Math.round(x-14-k*.7),Math.round(y-5-k*.4),1,6+(k>>1),k>11?"#8d8ab4":"#ffd166")}},bg:(d,f)=>{
f>40&&sunk(d,1-go(f,82,94),18,l=>pupsAt(l,f,f-44,{x:2,up:()=>.4}))},grip:[1]});const hornOf=(d,x,y,b)=>{flat(d,GOLD,l=>poly(l,b>.4?[[3,-1],[-4,-3],[-9,-6],[-11,-6],[-11,4],[-9,4],[
-4,1],[3,1]]:[[8,-3],[2,-5],[-6,-9],[-8,-9],[-8,0],[-6,0],[2,-1],[8,-1]])),rect(d,b>.4?-10:-7,b>.4?-5:-8,1,8,GOLD[0])},crewOf=(d,f)=>{for(let i=0;i<3;i++){const k=(f+i*32)%96,l=layer(),
x=lerp(18,-5,ramp(k,10,78)),up=bump(k,0,10,78,92);pup(l,x,55,f,{kind:i,walk:1}),boxOf(l,x,43,9,7,WIRES[i*2],1,{dots:0}),lower(d,l,26*(1-up))}};add("crew","Using subagents","Sends t\
hem ahead. He keeps the pillow warm",{len:96,intro:{len:14,pose:f=>glide(f,[0,{}],[13,{...LIE,wrap:1}]),bg:(d,f)=>sunk(d,go(f,0,13),26,l=>crewOf(l,0))},bg:(d,f)=>crewOf(d,f),pose:f=>({
...LIE,wrap:1,...breathe(f),lx:-1,eye:blink(f,30,70)?"shut":"calm",e1:.3+.4*twitch(f,20,68),e2:.4})}),add("teach","Using subagents","Shows them how it is done, once",{len:128,intro:{
len:16,pose:f=>glide(f,[0,{}],[15,{...SIT,lx:-1,ly:1}]),bg:(d,f)=>pupsAt(d,f,f,{x:2})},bg:(d,f)=>pupsAt(d,f,99,{x:2,shut:f>84&&f<112,up:(f2,i)=>f2>40&&f2<60?.6:0}),pose:f=>{const y=bump(
f,20,28,36,42),s=go(f,64,80)*(1-go(f,112,122));return{...SIT,...y>.2?paws([28,53-14*y]):{},beak:f%8<4&&f<18?.3:0,hy:6*s,ny:s>.5?2:0,eye:s>.4?"shut":"calm",lx:s>.4?0:-1,ly:1,e1:.8*s,
e2:.8*s,tail:wave(f,1)}},fx:(d,f)=>{saysAt(d,f,2,40,44,-6,"WATCH"),f>84&&f<114&&zzz(d,f,46,14)}}),add("thanks","Using subagents","Lends them the tail",{len:128,intro:{len:16,pose:f=>glide(
f,[0,{}],[15,{...LIE,wrap:1}])},pose:f=>({...LIE,wrap:1,...breathe(f),eye:f%64>40?"shut":"glad",e1:.4,e2:.4,blush:1,tail:0}),outro:{len:14,pose:f=>glide(f,[0,{...LIE,wrap:1}],[13,{}]),
fx:(d,f)=>napping(d,f,1-go(f,0,10))},fx:(d,f)=>{napping(d,f,go(f,0,14));const k=f%64;f>14&&hearts(d,k,12,34)}});const napping=(d,f,k)=>{const l=layer();[[2,52],[13,53],[24,52]].forEach(
([x,y],i)=>pup(l,x,y,f+i*9,{kind:i,shut:1,low:1})),lower(d,l,24*(1-k))};add("wave","Needs you","Waves. The ear waves too, it is bigger",{len:64,pose:f=>{const s=Math.sin(TAU*f/16),
k=f<50?1:1-bump(f,50,55,58,64);return{...paws([lerp(24,16+4*s,k),lerp(52,34.6+1.6*s*s,k)]),hx:3,ha:4,e1:-.1+.4*s*k,e2:0,tail:1.6*wave(f,2),eye:"open",grin:0}}}),add("ask","Needs yo\
u","Has a question. It is a yes or no one",{len:96,pose:f=>({...SIT,...breathe(f),ha:9*bump(f,4,14,70,84),hx:2*bump(f,4,14,70,84),e1:-.3,e2:.5*bump(f,4,14,70,84),eye:"open",lx:0,tail:wave(
f,1)}),fx:(d,f)=>saysAt(d,f,10,88,-4,6,"?")}),add("knock","Needs you","Knocks on the glass, softly. People are sleeping",{len:64,pose:f=>{const n=[8,16,24].reduce((q,s)=>q+bump(f,s-
3,s,s+1,s+4),0),e=f>30&&f<56,m=bump(f,28,35,56,63);return{...paws([lerp(16-2*n,24,m),lerp(41-3*n,47,m)]),hx:2-2*m,hy:n>.5?1:0,eye:e?"open":"calm",e1:e?-.5:.1,e2:e?-.5:.1,face:0,tail:wave(
f,1)}},fx:(d,f)=>{for(const s of[8,16,24]){const k=f-s;if(k>=0&&k<6)for(let i=0;i<6;i++){const a=i*TAU/6+.5;raw(d,13+Math.cos(a)*(6+k),36+Math.sin(a)*(6+k),k>3?"#8d8ab4":WHITE)}}}}),
add("ring","Needs you","Rings the bell, and is the first to regret it",{len:64,item:"bell",at:[16,55],intro:{len:12,pose:f=>glide(f,[0,SIT],[5,{...paws([18,49])}],[11,{...paws([19,
34])}]),fx:(d,f)=>ITEMS.bell(d,lerp(16,17,go(f,5,11)),lerp(55,40,go(f,5,11)))},pose:f=>{const g=f%32,r=g<16,s=r?Math.sin(TAU*f/8):0,q=.3+1.2*go(g,0,4)*(1-go(g,16,23));return{...paws(
[19+2*s,34],[37,52]),e1:q,e2:q,eye:r?"tight":"open",tail:wave(f,2),hx:r?2:0}},fx:(d,f)=>{const g=f%32,r=g<16,s=r?Math.sin(TAU*f/8):0;if(ITEMS.bell(d,17+2*s,40,-.5*s),r)for(const m of[
-1,1])for(let i=0;i<3;i++)raw(d,17+m*(9+(g>>1)%3),32+i*3,"#ffd166")},grip:[1]}),add("sign","Needs you","Holds up a sign. It took him all day",{len:96,item:"sheet",at:[14,55],intro:{
len:18,pose:f=>glide(f,[0,SIT],[5,{...paws([20,53],[30,52])}],[17,{...paws([24,47],[44,47])}]),fx:(d,f)=>{const k=go(f,3,17);k<1?tipped(d,k):signOf(d,34,50,1)}},pose:f=>{const u=6*
bump(f,4,12,76,90);return{...paws([24,47-u],[44,47-u]),hy:-1,eye:f>40&&f<52?"shut":"open",e1:.2*wave(f,2),e2:-.2*wave(f,2),tail:wave(f,2)}},fx:(d,f)=>signOf(d,34,50-6*bump(f,4,12,76,
90),1),grip:[1,2]});const tipped=(d,k)=>{const u=ease(k),x=lerp(14,34,u),y=lerp(55,54.4,u)-5*arc(k),t=clamp((k-.45)/.55),h=k<.45?lerp(6,1.6,k/.45):lerp(1.6,13,ease(t)),s=3*(1-clamp(
k/.45));if(flat(d,CREAM,l=>poly(l,[[x-9-u,y+.9],[x+10+u,y+.9],[x+10+s+u,y+.9-h],[x-9+s-u,y+.9-h]])),k>.45){const l=layer();word(l,26,20,"HERE","#d62f3f",.9);for(let i=0;i<l.length;i++)
if(l[i]){const v=(i/104|0)-20-16;rect(d,Math.round(i%104-16+x-34),Math.round(y+.9-h+v*h/13),1,1,l[i])}}},signOf=(d,x,y,k)=>{flat(d,CREAM,l=>rect(l,x-10,y-8,21,13)),k&&word(d,x-8,y-
4,"HERE","#d62f3f",.9)};add("party","Done","Is awake for this",{len:64,pose:f=>{const g=f%32,up=g>5&&g<20,t=up?(g-5)/15:0,j=arc(t),low=Math.max(bump(g,0,4,4,7),bump(g,19,21,22,27)),
turn=go(g,9,16),to=f<32?1-turn:turn;return{dy:-10*j,by:2*low,hy:low-(up&&t<.5?1:0),e1:up?1.1-1.7*t:.3+.8*low,e2:up?1.1-1.7*t:.3+.8*low,l1x:-4*j,l2x:-2*j,l3x:2*j,l4x:4*j,l1y:-2*j,l4y:-2*
j,tail:2.2*Math.sin(TAU*(f-4)/32),ty:up?3-6*t:2*low,eye:"glad",beak:.5*bump(g,5,8,15,20),face:to}},fx:(d,f)=>{confetti(d,f,14,14,4),confetti(d,f,60,12,36),dust(d,f%32-20,38,14)}}),
add("dance","Done","Dances. Mostly from the neck up",{len:64,pose:f=>{const s=Math.sin(TAU*f/32),b=f%8<3,l=ease(clamp(.5+s));return{...paws([28-11*l,46-10*l],[51-11*l,36+10*l]),hx:Math.
round(3*s),ha:9*s,hy:b?1:0,e1:.4+.6*s,e2:.4-.6*s,tail:-2.6*s,eye:"glad",grin:"tongue"}},fx:(d,f)=>notes(d,f,64,[[2,26,0,"#ffd166"],[64,24,32,"#f79bee"]])}),add("proud","Done","Show\
s you the picture. It only took four hundred tries",{len:96,item:"picture",at:[8,55],intro:{len:22,pose:f=>glide(f,[0,SIT],[21,{...paws([24,47],[44,47])}]),fx:(d,f)=>ITEMS.picture(
d,lerp(8,34,go(f,3,21)),lerp(55,54,go(f,3,21)))},pose:f=>({...paws([25,46],[43,46]),hy:-2,eye:f%48<30?"glad":"open",e1:.15*wave(f,4),e2:-.15*wave(f,4),tail:2*wave(f,3),blush:1}),fx:(d,f)=>{
ITEMS.picture(d,34,54),twinkle(d,f,[[22,38,4],[48,44,20]])},grip:[1,2]}),add("drop","Done","Done. And down",{len:88,once:1,hold:0,pose:f=>{const d1=go(f,14,22),u=go(f,70,86),L={...LIE,
hy:8,ny:2,hx:-2,wrap:0};return{...glide(f,[0,{}],[12,{hy:-2,ny:-1}],[22,L],[70,L],[87,{}]),eye:f>12&&f<72?"shut":"glad",e1:f>20&&f<28?.9:.5*d1*(1-u),e2:f>20&&f<28?1.1:.6*d1*(1-u),fluff:.4*
bump(f,22,24,27,34),beak:f<12&&f>3?.5:0}},fx:(d,f)=>{saysAt(d,f,1,16,44,-4,"DONE"),dust(d,f-21,38,22),f>30&&f<70&&zzz(d,f,34,26)}}),add("red","Something failed","The box has gone r\
ed. He looks at it as if that helped",{len:96,once:1,bg:(d,f)=>{const l=layer(),k=f<16?1:0;if(boxOf(l,4+(f>16&&f<24?f%4<2?1:-1:0),55,19,17,k?VIOLET:REDS,9),!k){rect(l,1,45,2,6,REDS[1]),
rect(l,1,52,2,2,REDS[1]);for(const x of[-6,13])rect(l,x,39,1,17,REDS[1])}lower(d,l,22*(1-go(f,0,8))+22*go(f,84,95))},pose:f=>{const j=bump(f,16,18,22,28),l=go(f,32,44)*(1-go(f,74,86));
return{dx:3*go(f,16,20)*(1-go(f,34,44)),hy:-2*j+5*l,hx:3*j-4*l,ha:8*l,e1:-.8*j+.8*l,e2:-.8*j+.8*l,eye:f>15&&f<34?"wide":(f>33&&f<80,"calm"),grin:f>16?"flat":0,tail:3*j,fluff:.8*j,lx:-1,
puff:bump(f,60,66,70,74)}},fx:(d,f)=>saysAt(d,f,44,72,40,-4,"HM")}),add("sorry","Something failed","Is very sorry, ears and all",{len:96,pose:f=>({...SIT,...breathe(f),hy:4,hx:-1,ny:2,
e1:2.4,e2:2.4,eye:f>40&&f<60?"shut":"sad",ly:1,grin:"wobble",tail:.4*wave(f,1),...paws([28.6,50],[39.4,50])})}),add("dizzy","Something failed","Is dizzy. The ears go the other way \
round",{len:48,pose:f=>{const a=TAU*f/24;return{hx:Math.round(2.6*Math.sin(a)),hy:2+Math.round(1.4*Math.cos(a)),ha:9*Math.sin(a),e1:.5-.6*Math.sin(a),e2:.5+.6*Math.sin(a),eye:"dizz\
y",grin:"wobble",l1x:-2,l2x:1,l3x:-1,l4x:2,tail:2*Math.cos(a)}},fx:(d,f,P)=>stars3(d,f,24+P.hx,10+P.hy)}),add("faint","Something failed","Faints, onto the tail, luckily",{len:104,once:1,
pose:f=>{const k=go(f,14,26)*(1-go(f,84,98));return{...glide(f,[0,{}],[8,{hy:-3,ny:-1,ha:12}],[14,{hy:-3,ha:14,hx:3}],[26,{...LIE,wrap:1,hy:6,hx:0,ha:14}],[84,{...LIE,wrap:1,hy:6,hx:0,
ha:14}],[100,{}]),e1:1.6*k,e2:1.9*k,eye:f<14?"wide":f<84?"dizzy":"calm",beak:f>3&&f<16?.4:0,grin:k>.5?"tongue":0,l1y:f>6&&f<16?-3:0,fluff:.5*bump(f,24,26,30,38)}},fx:(d,f)=>{dust(d,
f-24,38,20),f>30&&f<82&&stars3(d,f,26,22)}});const KNOT=[[[4,50],[16,40],[30,48],[44,38],[58,46]],[[10,54],[20,50],[34,40],[48,50],[62,54]],[[8,42],[22,52],[36,50],[46,44],[60,38]]];
add("tangle","Something failed","Is tangled. He says it was like that when he came",{len:96,intro:{len:14,pose:f=>glide(f,[0,{}],[13,{hy:3,e1:.8,e2:1.4}]),fx:(d,f)=>sunk(d,go(f,0,13),
24,l=>KNOT.forEach((p,i)=>wireOf(l,p,WIRES[i*2],2.6)))},pose:f=>{const s=within(f,20,44)?Math.sin(f*.9):0;return{hy:3+Math.abs(s),hx:2*s,ha:5*s,e1:.8,e2:1.4,l1x:3*s,l3x:-3*s,l1y:-Math.
abs(s),eye:s?"tight":f>50&&f<80?"sad":"calm",grin:"flat",tail:-2*s,by:s?1:0}},fx:(d,f)=>{const s=within(f,20,44)?Math.sin(f*.9):0;KNOT.forEach((p,i)=>wireOf(d,p.map(([x,y],j)=>[x+(j%
2?2*s:-s),Math.min(54,y+(j%2?s:-s))]),WIRES[i*2],2.6))}});const snore=(d,f,x,y,L=208)=>{for(const a of[12,40,68,96,176]){const k=(f-a+L)%L;k<46&&art(d,x+k*.12+Math.sin(k/8)*1.5,y-k*
.4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>36?"#8d8ab4":"#cfc8ff"},MIRROR)}};add("sleep","Asleep","Sleeps on his tail. This is what he does best",{len:208,pose:f=>{
const b=.5-.5*Math.cos(TAU*f/52),n=bump(f,132,136,140,148);return{...CURL,hy:9-Math.round(1.4*b),sq:b>.5?0:1,e1:.9+.5*twitch(f,60,66,150),e2:1+.5*twitch(f,63,152),ty:b>.6?-1:0,tx:2*
n,grin:f>130&&f<160?"tongue":0}},fx:(d,f)=>snore(d,f,34,28)}),add("sit","Asleep","Has fallen asleep sitting up, one ear on guard",{len:192,pose:f=>{const b=.5-.5*Math.cos(TAU*f/48),
t=bump(f,100,120,121,125);return{...SIT,eye:"shut",hy:7-Math.round(1.2*b)+2*t,hx:3+3*t,ha:10+6*t,ny:2,e1:-.1+.5*twitch(f,40,150),e2:1.4,tail:.3*wave(f/4,1)}},fx:(d,f)=>snore(d,f,48,
18,192)}),add("belly","Asleep","Sleeps the other way up. It is warm enough",{len:208,intro:{len:16,pose:f=>glide(f,[0,{}],[8,LIE],[15,BELLY(0)])},pose:f=>BELLY(f),fx:(d,f)=>snore(d,
f,10,34)}),add("chew","Asleep","Dreams of noodles",{len:208,pose:f=>{const c=f>60&&f<150,b=.5-.5*Math.cos(TAU*f/52);return{...LIE,hy:9-Math.round(b),hx:-3,ny:2,eye:"shut",chew:c?chew(
f):0,grin:c?"tongue":0,e1:.8,e2:1,tail:c?1.2*Math.sin(TAU*f/26):0,l1x:c&&f%16<4?-1:0}},fx:(d,f)=>{snore(d,f,28,26);const k=Math.min(ramp(f,56,66),1-ramp(f,144,154));k>0&&bubble(d,44,
-8,25,17,(x,y)=>ITEMS.noodles(d,x+12,y+15,1),k)}});function BELLY(f){const b=.5-.5*Math.cos(TAU*f/52),k=twitch(f,90,98);return{rot:180*DEG,dy:1,hy:12,hx:0,ha:-6,ty:6,e1:1.4,e2:1,eye:"\
shut",grin:"tongue",l1x:1,l2x:2+2*k,l3x:1,l4x:2-2*k,l1y:-3,l2y:-2-k,l3y:-2,l4y:-3,sq:b>.5?1:0,noshadow:0}}add("wake","Waking up","Is awake. Half of him",{len:88,once:1,pose:f=>({...glide(
f,[0,{...CURL,hy:9}],[20,{...LIE,wrap:1,hy:5}],[44,{...LIE,wrap:1,hy:4}],[60,{...LIE,hy:3}],[80,{}]),eye:f<14?"shut":f<30?["calm","shut"]:f<40?"shut":"calm",e1:f<12?.9:.3*(1-ramp(f,
60,80)),e2:f<34?1:1-ramp(f,34,42),beak:bump(f,44,50,54,60)*.9})}),add("stretch","Waking up","Gets longer, then goes back to normal",{len:80,once:1,pose:f=>{const a=bump(f,4,16,28,36),
b=bump(f,38,48,58,68);return{a:8*a,l1x:-7*a,l2x:-6*a,hy:3*a-3*b,hx:-4*a-3*b,b:-2*a+1*b,l3x:4*b,l4x:7*b,str:3*b,e1:1.2*a+.9*b,e2:1.2*a+.9*b,eye:a>.3||b>.3?"shut":"calm",beak:.8*bump(
f,14,18,26,30),tail:2.6*a-2*b,ty:-4*a,l4y:b>.8&&f%6<3?-1:0}}}),add("snooze","Waking up","Five more minutes",{len:112,once:1,item:"clock",at:[4,55],keep:1,back:"gone",pose:f=>{const r=f<
34,h=bump(f,26,33,36,44);return{...LIE,hy:8-(r&&f>6?2:0),...f>26&&f<46?{tx:-8*h,ty:-9*h}:{},eye:r&&f>6?"tight":f>84&&f<98?"calm":"shut",e1:r?1.6:.9,e2:r?1.6:1,wrap:1,...f>100?glide(
f,[100,{...LIE,wrap:1,hy:7}],[111,{}]):f<5?glide(f,[0,{}],[5,{...LIE,wrap:1,hy:7}]):{}}},fx:(d,f)=>{const s=f<33&&f%4<2?1:0,l=layer();if(f<35?ITEMS.clock(l,4+s,55,0):inFrame(4,50,f<
40?-(f-34)*.3:-1.57,0,0,()=>ITEMS.clock(l,0,5,0)),lower(d,l,16*go(f,84,98)),f<32)for(const m of[-1,1])for(const i of[0,3])raw(d,4+m*(8+f%3),42+i,"#ffd166");f>50&&f<92&&zzz(d,f,36,26)}}),
add("hearts","You click","Is very pleased, and shows it at the back",{len:56,once:1,pose:f=>{const k=bump(f,2,10,40,52);return{hy:-1*k,face:k>.5?0:k>.2?.5:1,e1:.5*k+.2*k*Math.sin(f*
.8),e2:.5*k-.2*k*Math.sin(f*.8),tail:3*k*Math.sin(f*.9),eye:k>.3?"glad":"calm",blush:k>.3?1:0,grin:k>.5?"tongue":0}},fx:(d,f)=>hearts(d,f,24,12)}),add("nuzzle","You click","Leans h\
is head on your pointer, and stays there",{len:72,once:1,pose:f=>{const k=bump(f,4,14,52,64),s=Math.sin(f*.5)*(f<36?1:0)*k;return{hx:-4*k+s,hy:3*k,ha:-10*k+2*s,e1:1.1*k,e2:.6*k,eye:f>
8&&f<58?"shut":"calm",blush:k>.5?1:0,tail:1.6*k*Math.sin(f*.5)}},fx:(d,f)=>{f>16&&f<44&&heart(d,6,18-(f-16)*.4,"#ff6b8a",f>24)}}),add("paw","You click","Gives you his paw. You may \
keep it for a bit",{len:64,once:1,pose:f=>{const k=bump(f,6,16,44,56);return{...SIT,...k>.05?paws([lerp(30.7,16,k),lerp(53.4,41+(f>20&&f<40?2*Math.sin(f*.8):0),k)]):{},hx:-1,ha:-6*
k,eye:k>.5?"glad":"calm",e1:.2*k,e2:.3*k,tail:1.8*k*Math.sin(f*.6)}}}),add("tickle","You keep clicking","Is ticklish, and no good at hiding it",{len:48,pose:f=>{const s=Math.sin(f*
1.3);return{rot:180*DEG,dy:1,hy:12,ha:5*s,hx:s,ty:6,e1:1.2+.3*s,e2:1-.3*s,eye:"glad",beak:f%8<5?.6:.2,l1x:3*s,l2x:-3*s,l3x:-3*s,l4x:3*s,l1y:-2,l2y:-2,l3y:-2,l4y:-2,tail:2*s}},fx:(d,f)=>shout(
d,f%24<12?2:48,f%24<12?16:12,"HA",Math.min(ramp(f%12,0,3),1-ramp(f%12,9,12)),"#fff3d6")}),add("hide","You keep clicking","Is not here. There is only a tail",{len:112,once:1,pose:f=>{
const k=go(f,2,14)*(1-go(f,94,108)),p=bump(f,44,52,66,74);return{...pose({...LIE,wrap:1,hy:12,e1:2,e2:2},k),wrap:k,lie:k,hy:12*k-5*p,e1:2*k-1.6*p,e2:2*k-1.4*p,eye:p>.4?"open":k>.5?
"shut":"calm",lx:f>54&&f<60?-1:f>59?1:0,fluff:.3*k,tx:k>.9&&f%48<4?1:0}}}),add("drag","You pick it up","Hangs there like a wet towel, and minds nothing",{pose:f=>{const s=wave(f,1);
return{dy:-9,rot:5*DEG*s,hy:4,hx:1,long:.08,l1x:1+s,l2x:2+s,l3x:s,l4x:1+s,l1y:2,l2y:2,l3y:2,l4y:2,e1:.6+.2*s,e2:.6-.2*s,tail:-2*s,ty:5,eye:"calm",grin:"flat",noshadow:1}}}),add("fa\
ll","You pick it up","Falls. The ears stay up there as long as they can",{pose:f=>{const s=f%4<2?1:0;return{dy:-9,rot:-6*DEG,e1:-1,e2:-1,eye:"wide",beak:.8,l1x:-4-s,l2x:-2+s,l3x:2-
s,l4x:4+s,l1y:-1,l2y:-1,l3y:-1,l4y:-1,ty:-8,tail:s?1:-1,hy:-1,noshadow:1}}}),add("land","You pick it up","Lands. The ears land a moment later",{len:56,once:1,pose:f=>{const k=1-go(
f,8,20),e=bump(f,6,9,14,26);return{dy:f<2?-4:0,by:Math.round(4*k),hy:4*k,l1x:-5*k,l2x:-2*k,l3x:2*k,l4x:5*k,e1:f<6?-1:2.2*e,e2:f<6?-1:2.2*e,eye:f<4?"tight":f<24?"wide":"calm",tail:2*
k,fluff:.5*k,grin:"flat"}},fx:(d,f)=>dust(d,f-1,38,18)}),add("shaken","You pick it up","Is shaken. The ears count twice",{len:24,pose:f=>{const s=Math.sin(TAU*f/6),t=Math.sin(TAU*f/
6-1);return{dy:-9,rot:13*DEG*s,hx:-3*s,ha:12*s,e1:.5-1.2*t,e2:.5+1.2*t,eye:"dizzy",l1x:3*s,l2x:3*s,l3x:3*s,l4x:3*s,l1y:1,l2y:1,l3y:1,l4y:1,tail:3*t,beak:.5,noshadow:1}}}),add("wooz\
y","You pick it up","Would like to lie down now. More than usual",{len:80,once:1,pose:f=>{const k=1-ramp(f,52,74),s=Math.sin(TAU*f/24);return{dx:3*s*k,hx:3*s*k,hy:3*k,ha:10*Math.sin(
TAU*f/24+1)*k,e1:(.8-.5*s)*k,e2:(.8+.5*s)*k,l1x:-3*k,l2x:3*s*k,l3x:-2*s*k,l4x:3*k,l2y:Math.min(0,2*s*k),l3y:Math.min(0,-2*s*k),eye:k>.3?"dizzy":"calm",grin:"wobble",tail:2*s*k}},fx:(d,f,P)=>{
f<54&&stars3(d,f,24+P.hx+P.dx,10+P.hy)}}),add("walk","Getting around","Walks. The ears say yes at every step",{len:48,speed:1,pose:f=>WALK(f)});const RUN=f=>{const k=f%12,u=Math.sin(
TAU*k/12),v=Math.cos(TAU*k/12),up=k>5&&k<11;return{l1x:-8*u+1,l2x:-7*u,l3x:7*u-1,l4x:8*u,l1y:v>0?-3*v:0,l2y:v>.3?-2*v:0,l3y:v<0?3*v:0,l4y:v<-.3?2*v:0,dy:up?-3:0,str:Math.max(0,2*u),
hy:4+v,hx:-2-u,ny:0,e1:1.5+.15*u,e2:1.3+.15*u,wind:1,tail:2*v,ty:3+2*u,eye:"open",beak:.3}},puffs2=(d,f)=>{for(const o of[0,8]){const q=(f+o)%16;q<8&&ell(d,58+q*1.8,54-q*.4,2-q*.22,
2-q*.22,"#8a87a8")}};add("run","Getting around","Runs. Now and then it has to be",{speed:3,pose:RUN,fx:puffs2}),add("sneak","Getting around","Goes on tiptoe. He can hear himself al\
l the same",{len:48,speed:.5,pose:f=>{const k=f%12;return{...trot(f,.5,24,5),a:3,b:1,hy:3+(k<4?1:0),hx:-4,e1:-.6+.3*Math.sin(TAU*f/24),e2:-.6-.3*Math.sin(TAU*f/24),ty:6,tail:.6*wave(
f,1),eye:"open",lx:f<24?-1:1,grin:"flat"}}});const hopping=(f,a,b,h)=>{const up=f>=a&&f<b,t=up?(f-a)/(b-a):0,j=up?arc(t):0,lo=Math.max(bump(f,a-5,a-2,a-2,a),bump(f,b-1,b+1,b+3,b+9));
return{dy:-Math.round(h*j),by:3*lo,hy:2*lo-(up&&t<.5?1:0),l1x:up?-5*(1-t)-2*t:0,l2x:up?-4*(1-t):0,l3x:up?4*(1-t)+1:0,l4x:up?6*(1-t)+1:0,l1y:up&&t<.5?-2:0,l3y:up&&t>.5?-1:0,str:up?1:
0,e1:up?1.3-2.2*t:1.4*lo,e2:up?1.3-2.2*t:1.4*lo,ty:up?5-10*t:4*lo,eye:up?"open":"calm"}};add("jump","Getting around","Hops. Fennecs can do that very high, he says",{len:48,once:1,pose:f=>hopping(
f,8,26,17),fx:(d,f)=>dust(d,f-26,38,15)}),add("skid","Getting around","Stops. The ears come later",{len:64,once:1,pose:f=>{const k=bump(f,0,4,16,24),e=bump(f,14,18,20,32);return{l1x:-6*
k,l2x:-5*k,l3x:-5*k,l4x:-3*k,b:4*k,hx:4*k,hy:1*k,e1:1.2*k*(f<14?1:0)-1.1*e,e2:1.2*k*(f<14?1:0)-1.1*e,eye:f<22?"wide":f>34&&f<40?"shut":"calm",tail:-2.6*k,ny:k,puff:bump(f,40,45,47,
51)}},fx:(d,f)=>{for(let i=0;i<3;i++){const k=f-i*4;k>=0&&k<9&&ell(d,20-k*1.4-i*2,54-k*.5,2-k*.2,2-k*.2,DUSTY)}}}),add("roof","Getting around","Lies up there and hangs a leg over",
{len:160,pose:f=>({...LIE,...breathe(f),hy:7,hx:-2,ny:2,l1x:-1+wave(f/10*3,1),l1y:0,eye:f>40&&f<110?"shut":"calm",e1:.4+.6*twitch(f,64,124),e2:.5,tail:1.2*wave(f/10*3,1),lx:f>120?-1:
0})}),add("peek","Getting around","Looks round the corner. The ears were there first",{len:96,pose:f=>{const n=f<30||f>84;return{hx:n?1:-4*bump(f,30,38,74,84),hy:1,ha:n?0:-3,e1:-.6+
.3*Math.sin(f*TAU/16),e2:n?-.4:.3,eye:f>34&&f<78?"open":"calm",lx:-1,face:f>60&&f<74?0:1,tail:wave(f,1)}}}),add("glide","Getting around","Sails down on both ears",{speed:1.4,pose:f=>{
const s=Math.sin(TAU*f/48),t=Math.sin(TAU*f/24);return{dy:-10+Math.round(2*s),e1:.95+.12*t,e2:.95+.12*t,rot:3*DEG*s,l1x:-3,l2x:-2,l3x:3,l4x:4,l1y:-2,l2y:-2,l3y:-2,l4y:-2,str:1,ty:6,
tail:1.6*t,eye:"glad",noshadow:1}},fx:(d,f)=>{for(let i=0;i<3;i++){const q=(f+i*16)%48;q<14&&rect(d,Math.round(66+q*.8),12+i*9,4,1,"#cfc8ff")}}}),add("sleepwalk","Getting around","\
Is asleep. The legs are on their own",{len:96,speed:.6,pose:f=>({...trot(f,.6,24,2.4),hy:6+(wave(f,1)>0?1:0),hx:-1,ny:2,eye:"shut",e1:.9+.1*wave(f,2),e2:1.1,tail:.8*wave(f,1),ty:7}),
fx:(d,f)=>zzz(d,f,34,14)});const carried=(d,P,o,k=1)=>{const id=o.item||(o.lent?null:"gift");if(!id||!ITEMS[id])return;const[x,y]=tip(P);hold(d,id,Math.round(x),Math.round(y)+1,k,8,
55)},NOSE=(x,y=50,more)=>{const[u,v]=[x-CX+2,y-CY-7];return{hx:Math.max(-7,u),hy:v-3,a:3,ny:1,b:-1,e1:.4,e2:.4,...more}};add("carry","Bringing you things","Brings you something. It\
 is still warm",{len:48,speed:1,pose:f=>({...WALK(f),hy:-2+beat(f,8),ny:-1,tail:2*wave(f,2)}),held:(d,f,P,o)=>{o.item&&carried(d,P,o)}}),add("give","Bringing you things","Puts it d\
own, and sits next to it in thought",{len:48,once:1,keep:1,pose:f=>({...glide(f,[0,{hy:-2,ny:-1}],[16,NOSE(9)],[22,NOSE(9)],[36,{}],[48,{}]),tail:f>24?2*Math.sin(f*.7)*(1-ramp(f,40,
47)):0,eye:f>32&&f<44?"glad":"calm"}),held:(d,f,P,o)=>{f<17&&o.item&&carried(d,P,o)},fx:(d,f,P,o)=>{f>=17&&o.item&&hold(d,o.item,0,0,0,8,55)}}),add("take","Bringing you things","Ta\
kes it. It will be in the tail, under T",{len:48,once:1,keep:1,pose:f=>({...glide(f,[0,{}],[14,NOSE(9)],[19,NOSE(9)],[32,{hy:-2,ny:-1}],[48,{hy:-2,ny:-1}]),eye:f>30?"glad":"calm",tail:f>
30?2*Math.sin(f*.7)*(1-ramp(f,40,47)):0}),held:(d,f,P,o)=>{f>16&&o.item&&carried(d,P,o)},fx:(d,f,P,o)=>{f<=16&&o.item&&hold(d,o.item,0,0,0,8,55)}}),add("coin","Bringing you things",
"Shakes the tail. Something was still in there",{len:88,once:1,pose:f=>{const s=f>6&&f<22?Math.sin(TAU*f/6):0;return{face:f>4&&f<34?f>7&&f<31?-1:0:1,hx:f>4&&f<34?3:0,tail:2.6*s,ty:f>
4&&f<24?-2:0,fluff:.4*bump(f,6,10,20,26),eye:f>24&&f<40?"wide":f>70?"glad":"calm",e2:f>24&&f<40?-.5:0,...f>48?glide(f,[48,{}],[58,NOSE(8,50)],[66,NOSE(8,50)],[78,{}]):{}}},bg:(d,f)=>{
f>17&&f<24&&ITEMS.coin(d,lerp(56,66,go(f,14,23)),lerp(38,33,go(f,14,23)))},fx:(d,f)=>{if(f<24)return;const k=f-18,t=ramp(k,6,12),y=k<12?lerp(33,55,t*t):55-Math.round(6*arc(ramp(k,12,
20))),x=k<12?lerp(66,58,t):lerp(58,8,ramp(k,12,38));ITEMS.coin(d,x,y),f>58&&f<70&&star(d,8,46,f%6<3?2:1,WHITE)}});const munch=(id,group,name,item,more={})=>add(id,group,name,{len:104,
once:1,item,at:[8,55],back:"gone",food:1,pose:f=>{const g=f<84?f%28:28,i=Math.floor(f/28),k=f<84?bump(g,0,7,9,14):0;return{...pose(NOSE(more.x??13,more.y??48),k),beak:k>.9?.5:0,chew:g>
12&&f<98?chew(f):0,puff:g>12&&g<24&&f<84?.5:0,eye:g>12&&f<98?"glad":k>.5?"shut":"calm",tail:1.4*Math.sin(f*.4)*bump(f,8,14,92,102),e1:.4*k+(g>14&&g<26?.15*Math.sin(f*1.6):0),e2:.4*
k,grin:f>88?"tongue":0,...more.pose?.(f,i,k)||{}}},fx:(d,f,P,o)=>{const n=[0,1,2].filter(i=>f>=i*28+8).length,left=1-n/3;o.item&&o.item!==item&&ITEMS[o.item]?bitten(d,o.item,8,55,left):
more.eaten?more.eaten(d,left,f):bitten(d,item,8,55,left);for(let i=0;i<3;i++){const k=f-i*28-8;if(k>=0&&k<9)for(const s of[-1,0,1])raw(d,11+s*(2+k*.7),50-k*.8+k*k*.16,more.c||"#ffd\
166")}more.fx?.(d,f,P)}});munch("eat","Eating","Eats dates, and leaves the stones in a row","date",{c:"#d08a55",fx:(d,f)=>{for(let i=0;i<3;i++)if(f>i*28+22){const k=ramp(f,i*28+22,
i*28+28);rect(d,Math.round(lerp(14,-6-i*4,k)),Math.round(lerp(42,54,k)-6*arc(k)),2,1,"#e8c9a0")}}}),add("eat-noodles","Eating","Eats noodles. Real ones, he checked",{len:128,once:1,
item:"noodles",at:[8,55],back:"gone",food:1,pose:f=>{const g=f%36,on=f<108,k=on?bump(g,0,7,10,18):0,s=on&&g>9&&g<28;return{...pose(NOSE(12,46),k),hy:NOSE(12,46).hy*k-(s?1:0),puff:s?
.5:0,eye:s?"shut":on?"open":"glad",chew:g>27&&on||f>108&&f<118?chew(f):0,e1:s?.5:.1,e2:s?.5:.1,tail:2*Math.sin(f*.35),grin:f>116?"tongue":0}},fx:(d,f,P)=>{const g=f%36,n=Math.floor(
f/36),l=layer();f<116&&(ITEMS.noodles(l,8,55,clamp(1-(n+(g>26?1:0))/3)),lower(d,l,14*go(f,108,116)));const[x,y]=tip(P);if(f<108&&g>8&&g<28){const e=ramp(g,14,28),q=[[x,y+1],[lerp(8,
x-2,e),lerp(46,y+4,e)]];tube2(d,q)}f<100&&steam(d,f,6,40,2,6)}});const tube2=(d,p)=>{for(const o of[0,2])line(d,p[0][0]+o*.5,p[0][1],p[1][0]+o,p[1][1],["#ffe08a","","#d79a2e"][o],1)};
munch("eat-pancake","Eating","Eats pancakes, and wears some of it","pancake",{c:"#b86a1c",fx:(d,f,P)=>{if(f>12){const[x,y]=tip(P);rect(d,Math.round(x)+3,Math.round(y)-1,2,1,"#b86a1\
c"),f>40&&rect(d,Math.round(x)+4,Math.round(y),1,2,"#b86a1c")}}}),add("eat-cricket","Eating","Has a cricket for dinner. It leaves early",{len:104,once:1,item:"cricket",at:[8,55],back:"\
gone",food:1,pose:f=>{const a=bump(f,4,12,16,22),h=f>50&&f<74;return{...h?hopping(f,54,68,12):pose({b:-3,a:3,hy:6,hx:-3},a),hx:h?-3:-3*a,eye:f>16&&f<78?"open":f>78&&f<98?"glad":"ca\
lm",beak:f>60&&f<66?.9:0,chew:f>68&&f<96?chew(f):0,puff:f>68&&f<86?.5:0,ly:f>16&&f<60?f%24<12?-1:1:0,e1:f<50?-.4:.2,e2:f<50?-.4:.2,tail:1.6*Math.sin(f*.4)}},fx:(d,f)=>{if(f>63)return;
const H2=[[12,24,8,2],[28,40,2,12],[48,63,12,17]];let x=8,y=55;for(const[a,b,u,v]of H2)if(f>=a){const t=ramp(f,a,b);x=lerp(u,v,t),y=55-(a===48?24*t:14*arc(t))}ITEMS.cricket(d,x,y)}}),
add("eat-pear","Eating","Eats a prickly pear. It pricks first",{len:136,once:1,item:"pear",at:[8,55],back:"gone",food:1,pose:f=>{const near=bump(f,0,9,11,14),ow=f>11&&f<44,sh=f>28&&
f<42?f%4<2?1:-1:0,blow=bump(f,46,52,64,70),b=bump(f,74,80,82,88)+bump(f,98,104,106,112),eat=f>86&&f<98||f>110&&f<128;return{...pose(NOSE(15,47),Math.max(near,.5*blow,b)),...ow?{hx:2*
go(f,11,14)*(1-go(f,40,44))+sh,hy:-2*go(f,11,14)*(1-go(f,40,44)),dy:-4*arc(ramp(f,11,19)),e1:-.7+.5*sh,e2:-.7-.5*sh}:{},eye:f>11&&f<20?"wide":f>28&&f<42?"tight":f<44?"open":blow>.5||
b>.5?"shut":eat?"glad":"calm",beak:f>12&&f<22?.7:blow>.8?.3:b>.9?.5:0,puff:f>48&&f<54||f>87&&f<95||f>111&&f<120?.5:0,chew:eat?chew(f):0,tail:f>86?1.6*Math.sin(f*.4)*(1-ramp(f,124,135)):
-1.6*bump(f,11,15,30,42),fluff:.4*bump(f,11,14,24,36),grin:f>126?"tongue":0}},fx:(d,f,P)=>{const bare=f>54?1:0,left=f<82?1:f<106?.62:0,[x,y]=tip(P);if(left===1?ITEMS.pear(d,8,55,bare):
left&&bitten(d,"pear",8,55,left,1),f>11&&f<60){const u=Math.round(x)-1,v=Math.round(y)-2,big=f<44&&f%12<7;rect(d,u-(big?1:0),v-1,big?4:3,big?3:2,"#ff4757"),put(d,u,v-1,"#ffc2c8")}if(f>
28&&f<42){const k=f-29;for(let i=0;i<3;i++)put(d,Math.round(x-6-k*1.2)-i,Math.round(y-3-k*.8+k*k*.13)-(i>1?1:0),"#fff3d6")}if(f>52&&f<66)for(const[i,j]of[[-6,-8],[-7,-4],[-4,-12],[
-5,-6]]){const k=f-53;8+i-k*.5>-14&&put(d,Math.round(8+i-k),Math.round(55+j-k*.3+k*k*.06),"#fff3d6")}for(const o of[82,106]){const k=f-o;if(k>=0&&k<9)for(const s of[-1,0,1])raw(d,11+
s*(2+k*.7),48-k*.8+k*k*.16,"#ff8fb0")}}}),munch("eat-melon","Eating","Eats melon, down to the noise","melon",{c:"#ff6b7d",y:47}),munch("eat-popcorn","Eating","Eats popcorn. Every o\
ne of them is loud, to him","popcorn",{c:"#fff2c4",y:45,eaten:(d,left,f)=>sunk(d,1-go(f,92,102),14,l=>ITEMS.popcorn(l,8,55,left)),pose:(f,i,k)=>f%28>12&&f<84?{e1:f%8<4?1.4:.9,e2:f%
8<4?1.4:.9,eye:f%8<4?"tight":"calm"}:{}}),add("drink","Eating","Drinks. Fennecs hardly need to, so he takes his time",{len:96,once:1,item:"bowl",at:[9,55],bg:(d,f)=>ITEMS.bowl(d,9,
55,1-.7*ramp(f,12,72)),pose:f=>{const k=bump(f,0,10,72,84),l=k>.9&&f%8<4;return{...pose(NOSE(13,47),k),hy:NOSE(13,47).hy*k+(l?1:0),grin:k>.8?"tongue":0,eye:k>.6?"shut":"calm",e1:.4*
k+.5*twitch(f,30,56),e2:.4*k,tail:wave(f,1)}},fx:(d,f)=>{f>80&&f<92&&drop(d,16,40+(f-80)*1.2)}}),add("hungry","Hungry","Smells a noodle. It is a charging cable",{len:128,once:0,bg:(d,f)=>{
const l=layer();wireOf(l,[[-12,53],[-4,51],[4,53.4],[10,52]],GREY,2.6,2),lower(d,l,8*(1-Math.min(go(f,0,14),1-go(f,112,127))))},pose:f=>{const k=bump(f,14,26,58,74),n=k>.6&&f%6<3?1:
0,l=bump(f,60,66,84,94);return{hx:-5*k+n,hy:10*k,a:3*k,ny:k+n*.5,face:l>.5?0:1,eye:l>.5?"sad":f<58?"open":"calm",e1:-.3*k+1.2*l,e2:-.3*k+1.2*l,tail:f<58?1.6*Math.sin(f*TAU/16):0}}}),
add("tummy","Hungry","Something growls. He hears it in stereo",{len:80,pose:f=>{const g=f>8&&f<30;return{...breathe(f),by:g&&f%4<2?1:0,e1:g?1.3:.2,e2:g?1.5:.2,face:f>34&&f<64?-1:f>
31&&f<67?0:1,eye:g?"wide":f>34&&f<64?"sad":"calm",hy:4*bump(f,38,44,52,60),hx:2*bump(f,34,42,56,64),grin:"flat"}},fx:(d,f)=>{f>7&&f<31&&shout(d,40,26,"GRRR",Math.min(ramp(f,7,11),1-
ramp(f,27,31)),"#ffd166")}}),add("plate","Hungry","Has licked the bowl clean, twice",{len:80,item:"bowl",at:[9,55],bg:d=>ITEMS.bowl(d,9,55),pose:f=>{const k=bump(f,0,8,48,58),s=Math.
sin(f*.5);return{...pose({...NOSE(13,47),hx:NOSE(13,47).hx+2*s},k),grin:k>.8?"tongue":0,face:f>60&&f<76?0:1,eye:f>58&&f<78?"sad":"shut",e1:.4*k+(f>60&&f<76?.7:0),e2:.4*k+(f>60&&f<76?
.7:0),tail:k>.8?Math.sin(f*.6):0}}}),add("beg","Hungry","Looks up at you. The ears do the rest",{len:96,pose:f=>{const k=f%48<30?1:0;return{...paws([27,44+(k&&f%8<4?1:0)],[41,44+(k&&
f%8<4?1:0)]),hy:-1,ny:-1,e1:1.3,e2:1.3,eye:"sad",tail:1.6*Math.sin(TAU*f/16)}},fx:(d,f)=>{const k=bump(f,10,16,76,84);k>0&&bubble(d,-13,4,25,17,(x,y)=>ITEMS.noodles(d,x+12,y+15,1),
k,1)}});const DEEP=46;add("over","Looking after him","Goes down behind the edge. The ears stay up a while",{len:128,intro:{len:20,pose:f=>({sunk:DEEP*go(f,2,19),e1:-.4,e2:-.4,noshadow:1})},
pose:f=>({sunk:DEEP-26*bump(f,26,44,88,104),noshadow:1,e1:-.4+.4*Math.sin(f/3)*bump(f,40,46,80,86),e2:-.4-.4*Math.sin(f/4)*bump(f,40,46,80,86),eye:"open",face:f>58&&f<80?0:1}),outro:{
len:20,pose:f=>({sunk:DEEP*(1-go(f,1,17)),noshadow:f<17?1:0})}}),add("full","Looking after him","Is full, and warm, and gone",{len:88,once:1,pose:f=>{const k=go(f,4,16)*(1-go(f,74,
86));return{...glide(f,[0,{}],[14,{...SIT,hy:1,hx:1}],[40,{...SIT,hy:2}],[56,{...SIT,hy:6,hx:3,ha:8}],[74,{...SIT,hy:6,hx:3,ha:8}],[87,{}]),...k>.5?paws([30,48+(f%16<8?1:0)],[38,48+
(f%16<8?0:1)]):{},hy:2*k+4*bump(f,50,60,72,82),eye:f>34&&f<76?"shut":"glad",puff:f>22&&f<28?1:0,beak:f>27&&f<34?.6:0,e1:.8*k,e2:.9*k,sit:k}},fx:(d,f)=>{f>26&&f<40&&shout(d,2,22,"BU\
RP",Math.min(ramp(f,26,29),1-ramp(f,36,40)),"#fff3d6"),f>52&&f<78&&zzz(d,f,48,18)}}),add("ball","Looking after him","Plays ball with the tail. He need not get up for that",{len:112,
once:1,item:"ball",at:[10,55],pose:f=>{const n=[28,52,76].reduce((q,s)=>q+bump(f,s-6,s,s+1,s+8),0);return{...glide(f,[0,{}],[12,LIE],[96,LIE],[111,{}]),ty:-8*n,tx:-2*n,tail:-1*n,ly:f>
14&&f<92?-1:0,lx:1,face:f>14&&f<92?-.2:1,eye:f>16&&f<94?"open":"calm",e1:.3*n,e2:.3*n}},fx:(d,f)=>{const T=[58,32];let x,y;if(f<14)x=10,y=55;else if(f<28){const t=ramp(f,14,28);x=lerp(
10,T[0],t),y=lerp(55,T[1],t)-14*arc(t)}else if(f<76){const t=(f-28)%24/24;x=T[0],y=T[1]-26*arc(t)}else{const t=ramp(f,76,94);x=lerp(T[0],10,t),y=lerp(T[1],55,t*t)-10*arc(t)}ITEMS.ball(
d,x,y,f<94?f*.3:28.2)}}),add("grow","Looking after him","Grows. The ears were ahead of him anyway",{len:72,once:1,pose:f=>{const k=bump(f,6,20,44,60);return{zoom:1+.12*k,e1:-.5*k+.3*
Math.sin(f)*bump(f,6,10,16,20),e2:-.5*k-.3*Math.sin(f)*bump(f,6,10,16,20),fluff:.4*k,eye:f>10&&f<24?"tight":k>.5?"glad":"calm",hy:-k,tail:1.5*k*Math.sin(f*.5)}},fx:(d,f)=>twinkle(d,
f%48,[[8,20,0],[62,24,10],[16,48,20],[52,18,28]])}),add("quiet","Looking after him","Is quiet, as asked. It was no trouble",{len:192,pose:f=>({...LIE,wrap:1,...breathe(f),hy:6,eye:f>
50&&f<150?"shut":"calm",e1:.7,e2:.8+.4*twitch(f,100),grin:0})}),add("homage","With the others","Bows until the ears touch the floor",{len:64,pose:f=>{const k=bump(f,4,16,44,58);return{
...pose({hx:-5,hy:6,a:7,b:-2,l1x:-6,l2x:-4,ny:1,e1:1.3,e2:1.4},k),eye:k>.4?"shut":"calm",tail:k>.8?Math.sin(f*.5):0}}}),add("dine","With the others","Eats what there is, and closes\
 his eyes at it",{len:64,pose:f=>{const k=f<40?bump(f%20,2,7,9,14):0;return{...LIE,hy:5+6*k,hx:-1-3*k,ny:2*k,chew:f%20>11||f>40?chew(f):0,eye:k>.3?"calm":"glad",e1:.3,e2:.4,tail:wave(
f*.75,2)}}}),add("sing","With the others","Sings. It starts very high up and stays there",{len:64,pose:f=>{const s=Math.sin(TAU*f/32),o=f%16<11;return{...SIT,hy:-2,ny:-2,ha:6*s,beak:o?
.8:.2,eye:"shut",e1:.7+.3*s,e2:.7-.3*s,tail:1.5*s}},fx:(d,f)=>notes(d,f,64,[[14,26,0,"#b496f5"],[8,32,32,"#ffd166"]])}),add("scared","With the others","Is hiding behind his own ear\
s",{pose:f=>{const s=f%4<2?1:0;return{...SIT,...paws([28,46],[40,46]),hx:s,hy:5,e1:2.5,e2:2.5,eye:f%24<14?"wide":"tight",grin:"wobble",fluff:.5,tx:s}}}),add("flee","With the others",
"Runs, with the ears in front for once",{speed:3,pose:f=>({...RUN(f),beak:.9,eye:"wide",face:f%24<8?0:1,fluff:.6}),fx:(d,f)=>{puffs2(d,f);for(const o of[0,6]){const q=(f+o)%12;q<6&&
drop(d,38+q*2,20-q)}}}),add("ko","With the others","Is knocked out, which he takes as an offer",{len:48,once:1,pose:f=>{const k=go(f,2,12),B=BELLY(0);return{...B,...Object.fromEntries(
["rot","dy","hy","ha","e1","e2","l1x","l2x","l3x","l4x","l1y","l2y","l3y","l4y","ty"].map(n=>[n,B[n]*k])),dy:k-12*arc(ramp(f,2,12)),eye:"dizzy",grin:"tongue"}},fx:(d,f)=>{dust(d,f-
11,38,18),f>14&&stars3(d,f,54,30)}}),add("getup","With the others","Gets up again. Must he?",{len:48,once:1,pose:f=>{const k=1-go(f,10,22),B=BELLY(0);return{...Object.fromEntries([
"rot","dy","hy","ha","e1","e2","l1x","l2x","l3x","l4x","l1y","l2y","l3y","l4y","ty"].map(n=>[n,B[n]*k])),dy:k-12*arc(ramp(f,10,22)),eye:f<9?"dizzy":f<34?["shut","calm"]:"calm",by:f>
20&&f<25?2:0,hx:f>28&&f<38?f%4<2?2:-2:0,e1:f<24?B.e1*k:f>28&&f<40&&f%4<2?.5:0}},fx:(d,f)=>dust(d,f-22,38,14)}),add("leap","With the others","Jumps off the edge and opens the ears",
{len:40,once:1,pose:f=>f>=10?{dy:-10,e1:.95,e2:.95,l1x:-4,l2x:-3,l3x:3,l4x:5,l1y:-1,l2y:-1,l3y:-1,l4y:-1,str:1,ty:6,tail:Math.sin(f),eye:"open",noshadow:1}:{by:3*bump(f,0,4,6,9),hy:2*
bump(f,0,4,6,9),dy:-10*go(f,6,10),e1:.95*go(f,5,10),e2:.95*go(f,5,10),eye:"open"}}),add("cheer","With the others","Cheers with one ear, then the other, then all of him",{len:64,pose:f=>{
const a=bump(f,0,6,9,16),b=bump(f,13,19,22,29),up=f>32&&f<45,t=up?(f-32)/13:0,low=Math.max(bump(f,27,31,31,33),bump(f,44,46,46,52)),c=bump(f,31,37,42,52),l=Math.max(a,c),r=Math.max(
b,c);return{...paws([24-7*l,46-12*l],[44+7*r,46-12*r]),dy:-8*arc(t),by:low,hx:-2*a+2*b,ha:-6*a+6*b,hy:2*low-2*c,ny:-1,beak:.1+.3*(a+b)+.6*c,e1:up?1.1-1.8*t:.7-1.4*b+.6*low,e2:up?1.1-
1.8*t:.7-1.4*a+.6*low,eye:"glad",tail:1.6*Math.sin(TAU*f/32),blush:f>46&&f<62?1:0}},fx:(d,f)=>dust(d,f-45,34,14)}),add("hero","With the others","Stands like a hero. It is mostly th\
e ears",{len:64,pose:f=>({...breathe(f),hy:-3,a:-1,ny:-1,ha:3,e1:-.5,e2:-.5,eye:"open",wind:.6,ty:-3,tail:1.6*wave(f*.75,2),l1x:-3,l4x:2})}),add("slip","With the others","Slips. He\
 lies there and does not see the harm",{len:80,once:1,pose:f=>{const k=go(f,10,18)*(1-go(f,56,70)),s=f<14?Math.sin(f*1.6):0;return{l1x:-9*k+3*s,l2x:-7*k-3*s,l3x:7*k+3*s,l4x:9*k-3*s,
by:8*k,hy:4*k,hx:2*s-2*k,e1:1.2*k+.5*s,e2:1.3*k-.5*s,eye:f<22?"wide":k>.6?"shut":"calm",ny:k,tail:2*s,ty:4*k,puff:bump(f,28,32,34,38)}},fx:(d,f)=>dust(d,f-16,38,20)}),add("harp-wai\
t","With the others","Waits by the harp until it is his turn",{len:64,bg:d=>ITEMS.harp(d,HARPX,55),pose:f=>({...paws([19,46],[23,47]),...breathe(f),hx:-1,hy:1+(f%16<3?1:0),e1:.2+.5*
twitch(f,30),e2:.3,tail:wave(f*.75,2),eye:f>40&&f<52?"shut":"calm"})}),add("greet","With the others","Says hello, ear first",{len:72,once:1,pose:f=>{const k=bump(f,6,14,24,32);return{
hy:3*k,ha:5*k,e1:1.5*k,e2:.2*k,eye:k>.3?"glad":"open",beak:f>34&&f<46?.4:0,tail:2*Math.sin(f*.6)*bump(f,4,12,56,68),l1y:0}},fx:(d,f)=>saysAt(d,f,32,60,-8,6,"HI",1)}),add("who","Wit\
h the others","Smells who that is, and then hears it",{len:80,once:1,pose:f=>{const s=f>8&&f<46,k=bump(f,2,10,44,54);return{hx:-6*k+(s&&f%6<3?1:0),hy:s?keys(f,[8,0],[18,8],[28,-2],
[38,6],[46,0]):0,str:k,e1:f>50&&f<64?-.5:.2*k,e2:f>50&&f<64?-.5:.2*k,eye:f>52?"glad":"open",beak:f>54&&f<62?.5:0,tail:f>52?2*Math.sin(f*.7)*(1-ramp(f,68,78)):0}}}),add("barrier","W\
ith the others","Is a barrier. A soft one, you may lean on it",{len:96,pose:f=>({...LIE,...breathe(f),hy:4,fluff:.7,ty:-8,tail:.8*wave(f,1),eye:f%48<10?"shut":"calm",e1:.2,e2:.2})}),
add("spat","With the others","Slaps somebody with an ear, by turning round",{len:56,once:1,pose:f=>{const t=f>10&&f<30,u=ramp(f,10,30)*TAU*2,k=bump(f,8,12,28,34);return{face:t?Math.
round(Math.cos(u)):1,e1:1.1*k,e2:1.1*k,hx:t?3*Math.sin(u):0,hy:2*k,eye:t?"tight":f<10?"cross":f>32&&f<50?"dizzy":"cross",ha:t?6*Math.sin(u):0,tail:t?2.6*Math.sin(u):0,grin:"flat"}},
fx:(d,f)=>{for(const s of[14,24]){const k=f-s;k>=0&&k<6&&star(d,-2-k,30,k<3?2:1,GOLD[1])}}}),add("bonk","With the others","Walks into it. The ears had warned him",{len:40,once:1,pose:f=>{
const h=bump(f,0,2,4,10);return{hx:5*h,dx:-2*bump(f,0,1,3,8),e1:h>.4?-.8:f<26?.9:0,e2:h>.4?-.8:f<26?.9:0,eye:h>.3?"tight":f<26?"dizzy":"calm",by:h>.5?1:0,grin:f<26?"wobble":0,tail:2*
h}},fx:(d,f)=>{if(f<7)for(const[i,j]of[[0,-5],[-3,0],[0,5]])rect(d,10+i-(f>>1),38+j*(1+f*.15),1,1,WHITE)}});const SNOWY=["#b9cdea","#eef4ff",WHITE];add("flakes","In winter","Catche\
s flakes with the ears, and has to tip them out",{len:160,once:1,pose:f=>{const k=ramp(f,10,100)*(f<118?1:0),t=bump(f,112,120,128,138);return{...breathe(f),hy:2*k+6*t,ha:14*t,hx:-2*
t,e1:.3*k+.8*t,e2:.3*k+.8*t,eye:f>20&&f<60?"open":f>118&&f<134?"tight":f>90&&f<112?"wide":"calm",ly:f<90?-1:0,ny:f<90?-1:1,tail:1.2*wave(f,1)}},fx:(d,f)=>{for(let i=0;i<9;i++){const q=(f+
i*13)%64,y=-14+q,x=-8+i*9+3*Math.sin(q/9+i);y<54&&f>=q&&f-q<100&&raw(d,x,y,i%3?"#eef4ff":"#b9cdea")}const h=Math.round(5*ramp(f,14,104)),k=f-117,fall=k>0?Math.min(1,k*k/200):0,off=go(
f,142,158);if(h>0&&off<1)for(const[x,to,sinks]of[[6,0,5],[42,60,11]]){const y=14-h*.3+sinks*go(f,111,117),flatter=go(f,131,135);lowerFn(d,8*off,m=>flat(m,SNOWY,l=>ell(l,lerp(x,to,Math.
min(1,Math.max(0,k)/14)),lerp(y,54+flatter,fall),4+2*flatter,h*.7-1.4*flatter)))}}});const heap=(d,x,y,k)=>flat(d,SNOWY,l=>{const h=go(k,.42,.66),ear2=(e,u,v,p)=>{e>.1&&poly(l,p.map(
([a,b])=>[x+lerp(u,a,e),y+lerp(v,b,e)]))};k>0&&ell(l,x,y-4*k,9*k,5*k),h>.1&&ell(l,x-2,y-7-5*h,6*h,5*h),ear2(go(k,.64,.82),-5,-13,[[-8,-13],[-16,-23],[-15,-27],[-8,-23],[-3,-16]]),ear2(
go(k,.82,1),1,-13,[[-1,-16],[5,-23],[12,-27],[13,-23],[4,-13]])});add("snowfox","In winter","Builds a fennec out of snow. The ears took the longest",{len:176,once:1,pose:f=>{const w=f<
90,s=Math.sin(f*.45),k=bump(f,0,8,78,90);return{...w?pose({hx:-3,hy:6,a:2},k):{},hx:w?(-3+s)*k:0,l1x:w?-5*Math.max(0,s):0,l1y:w?-5*Math.max(0,s):0,tail:f>100&&f<140?2*Math.sin(f*.6):
0,eye:f>100&&f<140?"glad":"calm",e1:f>100&&f<140?.4*Math.sin(f*.3):.3*k,e2:f>100&&f<140?.4*Math.sin(f*.3):.3*k}},bg:(d,f)=>{const k=ramp(f,4,88),m=1-go(f,160,175);if(k*m>.05){const t=layer();
heap(t,0,55,k),f>92&&(rect(t,-5,42,2,1,INK),rect(t,0,42,2,1,INK),rect(t,-2,44,1,1,INK)),lower(d,t,32*(1-m))}}}),add("skate","In winter","Skates on four legs, three of which agree",
{len:48,speed:1.6,pose:f=>{const s=Math.sin(TAU*f/48);return{l1x:-4+2*s,l3x:1+2*s,l2x:1-2*s,l4x:5-2*s,l4y:s>.3?-5:0,l2y:s<-.3?-4:0,hy:1,hx:-2,e1:.8+.5*s,e2:.8-.5*s,eye:"open",tail:2.4*
s,ty:2}},fx:(d,f)=>{for(const o of[0,8]){const q=(f+o)%16;q<7&&raw(d,54+q*2,54-q*.6,"#d8f0ff")}}}),add("muff","In winter","Has cold ears. That is a lot of cold",{len:128,once:1,pose:f=>{
const s=within(f,6,50)&&f%4<2?1:0,k=go(f,50,66)*(1-go(f,112,124)),r=within(f,66,108);return{...SIT,...k>.1?paws([lerp(30,16,k),lerp(53,27,k)+(r?2*Math.sin(f*.8):0)],[lerp(38,52,k),
lerp(53,27,k)-(r?2*Math.sin(f*.8):0)]):{},hx:s,e1:.4*k+.15*s,e2:.4*k+.15*s,eye:r?"shut":f<50?"tight":"calm",grin:f<50?"wobble":0,blush:r,hy:1,wrap:0,tail:s}},grip:[1,2],fx:(d,f)=>{
f>70&&f<112&&steam(d,f,34,12,2,32);for(const o of[8,30]){const k=f-o;k>0&&k<14&&ell(d,28-k*.8,42-k*.3,2.4-k*.14,2-k*.12,"#e8f2ff")}}}),add("off","Switched off","Puts the light out,\
 and was gone before it was",{len:72,once:1,hold:1,pose:f=>{const n=bump(f,10,14,16,22),k=go(f,26,46);return{...pose({...CURL,hy:9,e1:.9,e2:1},k),lie:k,wrap:k,hy:9*k+3*n,hx:-3*n,eye:f>
34?"shut":"calm",beak:f>22&&f<32?.7:0}},fx:(d,f)=>{f>50&&snore(d,f+150,34,28)}});const NESTED=[.08,.21,.34,.47,.6,.73],WOUND=[.06,.2,.34,.48,.62,.76];add("nest","With the others","\
Digs himself a nest of wires",{len:102,once:1,pose:f=>{const t=f/102,g=t<.76,s=f%6<3?1:0,k=bump(t,0,.05,.75,.81),u=NESTED.reduce((n,a)=>n+bump(t,a-.02,a,a+.015,a+.05),0),e=go(t,.82,
.9);return{a:4*k,b:-2*k-2*u,hx:-3*k+4*e,hy:6*k+(g?s:0),ny:2*k,l1x:g?s?-6:3:0,l1y:g&&s?-2:0,l2x:g?s?3:-6:0,l2y:g&&!s?-2:0,tail:g?2*Math.sin(f):1.6*Math.sin(f*.7),ty:-5*u,e1:.7*k,e2:.5*
k,eye:u>.5?"tight":g?"open":"glad",face:1-2*e}}}),add("unnest","With the others","Winds his nest up again",{len:102,once:1,pose:f=>{const t=f/102,a=WOUND.findLast(a2=>t>=a2-.02),k=a===
void 0?1:clamp((t-a+.02)/.13),s=k<1,h=s?Math.cos(k*TAU*2):1,up=bump(t,.01,.06,.9,.95),e=up*(s?1:.4);return{...paws([lerp(30.7,17,up),lerp(53.4,44-6*h,up)],null,{face:.7*up}),sit:go(
t,0,.04)*(1-go(t,.95,1)),hy:e*(1-1.2*h),hx:-2*up,ha:-2*e*h,eye:t>.92?"glad":"open",lx:t<.92?-1:0,e1:s?.25*h:0,e2:s?-.25*h:0,tail:1.2*Math.sin(f*.5)}}});const scene=(d,f,L,fn,x=4)=>rises(
d,go(f,0,12)*(1-go(f,L-13,L-1)),x,fn),E=(id,name,len,def)=>add(id,EGG,name,{len,once:1,keep:1,...def}),boxed=(l,x,y,w,h,C)=>part(l,m=>rect(m,x,y,w,h),C,{tidy:!1}),hits=(d,f,at2,x,y)=>{
const k=f-at2;if(k>=0&&k<7)for(const[i,j]of[[-4,-4],[4,-4],[-5,2],[5,2],[0,-6]])rect(d,Math.round(x+i*(1+k*.25)),Math.round(y+j*(1+k*.25)),1,1,WHITE)},nods=(f,...l)=>l.reduce((n,a)=>n+
bump(f,a,a+4,a+5,a+10),0),SANDC=["#d9a85a","#f3cf86","#ffe9b8"],STONE=["#8f8272","#c2b49c","#e8dcc4"],NIGHTC=["#141a33","#232c52","#3c4a80"],cloudP=(d,x,y,k,C=["#c9cbe6","#f4f5ff",
WHITE])=>part(d,l=>[[0,0,5],[-7,2,4],[7,2,4],[-3,-3,4],[4,-2,4]].forEach(([i,j,r])=>ell(l,x+i*k,y+j*k,r*k,r*.8*k)),C),poof=(d,q,x=34,y=30)=>{if(q<0||q>14)return;const t=q/14;[[0,0,
9],[-11,3,7],[10,4,7],[-6,-9,7],[7,-8,7],[0,9,7]].forEach(([i,j,r])=>{const z=r*(t<.3?.6+t*1.3:1.2-t);z>1&&part(d,l=>ell(l,x+i*(1+t*.6),y+j*(1+t*.6),z,z*.9),["#b9b3d6","#e4e0f5",WHITE],
{tidy:!1})})},princeAt=(d,x,y,f,hop,up)=>{const v=y-hop,w=Math.round(Math.sin(f/5));part(d,l=>{poly(l,[[x+3,v-14],[x-7,v-12+w],[x-9,v-9+w],[x+2,v-11]])},GOLD,{tidy:!1});for(const i of[
-2,1])flat(d,CREAM,l=>rect(l,x+i,v-4,2,5));flat(d,["#2c7a6b","#46b09a","#8fe0c8"],l=>poly(l,[[x-3,v-13],[x+4,v-13],[x+5,v-3],[x-4,v-3]])),flat(d,["#2c7a6b","#46b09a","#8fe0c8"],l=>line(
l,x+2,v-11,x+6+up*3,v-9-up*4,1,2)),rect(d,x+6+up*3,v-9-Math.round(up*4),2,2,"#ffd9b8"),flat(d,["#e8b48a","#ffd9b8","#ffeeda"],l=>ell(l,x+.5,v-17,3.6,3.4)),part(d,l=>{ell(l,x,v-20,4,
2.4),ell(l,x-3,v-18,2,2.4),ell(l,x+2,v-22,2,1.6)},GOLD,{tidy:!1}),rect(d,x+2,v-18,1,2,INK)};E("prince","Tame me",176,{pose:f=>({...SIT,...breathe(f),face:f<110?-0+.6:.5,hx:-3*go(f,
92,106)*(1-go(f,146,158)),hy:2*go(f,98,108)*(1-go(f,146,158)),eye:f>104&&f<148?"glad":f>60?"open":"calm",e1:f>104&&f<148?1:0,e2:f>104&&f<148?1.2:0,blush:1,tail:f>104&&f<156?1.6*wave(
f,3):0}),bg:(d,f,P,o)=>scene(d,f,176,l=>{if(o.plain&&part(l,m=>ell(m,36,60,50,7),["#5a9a4a","#86c866","#b8e88a"],{n:2}),o.plain)for(let i=0;i<7;i++){const x=52+i*3,h=10+i*7%6,s=Math.
round(Math.sin(f/9+i));line(l,x,54,x+s,54-h,"#c98a1b"),rect(l,x+s,50-h,2,4,"#ffd95a")}line(l,80,54,80,45,GREEN[0]),part(l,m=>ell(m,80.5,43,2.6,2.4),REDS,{tidy:!1});for(let a=0;a<13;a++){
const t=a/12*Math.PI;raw(l,80.5-5.6*Math.cos(t),45-9*Math.sin(t),"#dff6ff")}rect(l,75,45,1,10,"#dff6ff"),rect(l,86,45,1,10,"#dff6ff")},36),fx:(d,f)=>{const s=[[34,5],[54,8],[74,6]],
x=-8+s.reduce((n,[a,w])=>n+w*go(f,a,a+10),0),h=s.reduce((n,[a])=>n+4*arc(ramp(f,a,a+10)),0);sunk(d,go(f,12,26)*(1-go(f,158,172)),30,l=>princeAt(l,x,54,f,h,go(f,92,102)*(1-go(f,146,
154))*(f%12<6?1:.8))),hearts(d,f,40,16,3,106),saysAt(d,f,116,146,46,2,"TAMED",-1)}});const GRAPES=(d,x,y)=>{line(d,x,y-4,x+1,y-1,WOOD[1]),part(d,l=>ell(l,x+4,y-2,3,2),GREEN,{tidy:!1});
for(const[i,j]of[[-3,1],[0,0],[3,1],[-2,4],[1,4],[0,7]])part(d,l=>ell(l,x+i,y+j,1.9,1.9),["#5a2f8f","#8b52c9","#bf8df0"],{tidy:!1})},JUMPS=[[30,15],[58,18],[86,12]];E("grapes","Sou\
r, probably",176,{pose:f=>{const j=JUMPS.map(([a,h])=>h*arc(ramp(f,a,a+14))).reduce((a,b)=>a+b,0),c=JUMPS.reduce((n,[a])=>n+bump(f,a-6,a-1,a,a+2)+bump(f,a+13,a+15,a+16,a+21),0),u=f>
10&&f<104,off=go(f,112,122)*(1-go(f,158,170));return{...breathe(f),dy:-j,by:2*c,ny:u||off?-1:0,hy:u?-1:0,hx:j>4?-2:0,beak:j>6?.8:0,face:off>.3?-1:1,eye:u?"open":off?"shut":"calm",grin:f>
104&&f<158?"flat":void 0,e1:-.6*(j>4?1:0)+.8*bump(f,141,143,146,152),e2:(j>4?.8:0)+.8*bump(f,141,143,146,152),...j>4?feet([-3,1],[-2,1],[2,1],[3,1]):{},tail:j>4?-1:1.4*wave(f,2)}},
bg:(d,f)=>scene(d,f,176,l=>{for(const x of[-6,28])boxed(l,x,-8,3,64,WOOD);boxed(l,-10,-12,45,3,WOOD),part(l,m=>{for(let i=0;i<8;i++)ell(m,-7+i*5.6,-12+i%2*2,4,3)},GREEN,{n:2});for(let i=0;i<
7;i++)rect(l,-5+i*6,-13+i%2*2,2,1,GREEN[0]);GRAPES(l,1,-6),f<134&&GRAPES(l,15,-5)},8),fx:(d,f)=>{if(JUMPS.forEach(([a])=>dust(d,f-a-14,38,16)),saysAt(d,f,112,136,48,2,"SOUR",-1),f>=
134){const k=f-134,t=Math.min(1,k/7),y=k<7?lerp(-5,20,t*t):0;if(k<7)GRAPES(d,15+7*t,y);else if(k<34){const q=k-7,u=Math.min(1,q/12);sunk(d,1-go(f,156,166),14,l=>GRAPES(l,22-18*u,lerp(
20,47,u*u)-10*arc(u)))}hits(d,f,141,22,22)}}});const djinn=(d,x,y,f,arms)=>{const B=["#2f6fb8","#4fa3ec","#a5d8ff"],s=Math.sin(f/6),wink=f%62<4;if(part(d,l=>blob(l,[[x-9,y-10],[x,y-
13],[x+9,y-10],[x+7,y],[x+4+s*2,y+9],[x+Math.sin(f/6+1)*3,y+18],[x-2,y+9],[x-6,y]]),B,{n:2}),part(d,l=>rect(l,x-6,y-1,13,3),REDS,{tidy:!1}),rect(d,x-1,y-1,3,3,GOLD[1]),arms)for(const m of[
1,-1])part(d,l=>tube(l,m>0?[[x+9,y-9],[x+8,y-4],[x-3,y-6]]:[[x-9,y-9],[x-8,y-3],[x+5,y-4]],4,3.4),B,{tidy:!1}),rect(d,m>0?x-1:x+2,m>0?y-7:y-6,2,3,GOLD[1]);else for(const m of[-1,1])
part(d,l=>tube(l,[[x+m*8,y-9],[x+m*12,y-5],[x+m*12,y-12]],4,3.4),B,{tidy:!1}),rect(d,x+m*12-1,y-9,3,2,GOLD[1]);part(d,l=>{rect(l,x-1,y-28,3,4),ell(l,x+.5,y-29,2.4,1.8)},NAVY,{tidy:!1}),
rect(d,x-1,y-26,3,1,GOLD[1]),part(d,l=>{ell(l,x+.5,y-19,6.4,5.8),ell(l,x-6,y-18,1.6,2),ell(l,x+7,y-18,1.6,2)},B,{n:2});for(const i of[-3,2])wink?rect(d,x+i,y-19,3,1,INK):(rect(d,x+
i,y-21,3,3,WHITE),rect(d,x+i+1,y-21,2,3,INK),rect(d,x+i+1,y-21,1,1,WHITE)),rect(d,x+i+(i<0?-1:0),y-23,4,1,INK);rect(d,x-2,y-16,6,1,INK),rect(d,x-1,y-15,4,1,WHITE),rect(d,x,y-13,2,3,
INK),rect(d,x-6,y-16,1,2,GOLD[1]),rect(d,x+7,y-16,1,2,GOLD[1])},oilLamp=(d,x,y)=>{part(d,l=>{ell(l,x,y-3,6,3),poly(l,[[x-5,y-4],[x-12,y-8],[x-11,y-5],[x-5,y-1]]),rect(l,x-3,y,6,1)},
GOLD,{tidy:!1}),rect(d,x-1,y-7,2,2,GOLD[0]),line(d,x+6,y-5,x+8,y-3,GOLD[0])};E("genie","Three wishes",184,{pose:f=>{const rub=f>14&&f<36,z=go(f,128,142)*(1-go(f,172,182));return z>
.5?{...pose({...LIE,hy:4},z),eye:f>176?"open":"shut",dy:-4*z}:{...SIT,sit:1-z,...rub?paws([19+(f%8<4?2:-1),50],null,{hx:-3,hy:3}):{},...breathe(f),face:f>40?.6:0,ny:f>40&&!rub?-1:0,
eye:within(f,38,60)?"wide":"calm",beak:within(f,60,74)||within(f,88,98)||within(f,112,122)?.4:0,e1:rub?.3:0,e2:within(f,38,46)?1.4:0}},bg:(d,f)=>{const n=f>124?2:f>100?1:0;for(let i=0;i<
2;i++){const a=100+i*24,k=f-a;if(k<0)continue;const y=lerp(-30,54-i*5,Math.min(1,k/9)**2),out=go(f,172,182);lowerFn(d,16*out,l=>part(l,m=>{rect(m,22-i,y-4,44+i*2,5),rect(m,21-i,y-3,
46+i*2,3)},i?ROSE:BLUE,{tidy:!1}))}},fx:(d,f)=>{const k=go(f,36,52)*(1-go(f,150,164));sunk(d,go(f,0,10)*(1-go(f,166,180)),16,l=>oilLamp(l,10,55)),k>.05&&grow(d,k,-1,47,l=>djinn(l,2,
26+Math.round(1.5*Math.sin(f/7)),f,f>74)),f<40&&f>26&&twinkle(d,f*2,[[4,46,0],[14,48,16]],GOLD[2]),saysAt(d,f,60,78,44,-2,"A PILLOW",-1),saysAt(d,f,86,102,44,-2,"BIGGER",-1),saysAt(
d,f,108,126,44,-2,"SHHH",-1),f>144&&f<172&&zz(d,f,40,14)}});const quill=(d,x,y,a=0)=>inFrame(x,y,a,0,0,()=>{part(d,l=>poly(l,[[0,0],[-3,-4],[-3,-10],[0,-14],[2,-10],[2,-4]]),["#3a3\
550","#5b5478","#9088b0"],{tidy:!1}),line(d,0,1,0,-12,"#d9d5ea")});E("feather","It has to be the feather",176,{pose:f=>{const up=go(f,40,70)*(1-go(f,142,162)),dip=bump(f,96,102,104,
112),fl=up>.02,s=Math.sin(f*TAU/8),w=f>26&&f<160;return{dy:-20*up+9*dip+(fl?Math.round(-1.4*s):0),e1:w?.7+1.1*s:0,e2:w?.7+1.1*s:0,by:bump(f,32,38,40,44)*2,...fl?{...feet([-4,-1],[-3,
-1],[3,0],[4,0]),noshadow:up>.5?1:0}:{},eye:f>94&&f<116?"wide":f>116&&f<156?"glad":f>26&&f<94?"tight":"calm",beak:f>94&&f<112?.8:0,ly:f>96&&f<110?1:0,tail:w?s:0,face:f>118&&f<146?0:
1}},bg:(d,f)=>{if(f>60&&f<146)for(const[x,y,v]of[[80,-8,1.2],[130,14,.9],[180,0,1]]){const u=(x-(f-60)*v*1.6+300)%150-30,k=Math.min(1,(f-60)/10,(146-f)/10,(u+14)/9,(84-u)/9);k>.3&&
grow(d,k,u,y,l=>cloudP(l,u,y,.8))}},held:(d,f,P)=>{if(f<94){const[x,y]=tip(P);quill(d,x-1,y+1,-1.1)}},fx:(d,f,P)=>{if(f>=94&&f<174){const k=Math.min(f-94,31);lowerFn(d,12*go(f,158,
172),l=>quill(l,16+6*Math.sin(k/6),Math.min(54,24+k),-1.1+.5*Math.sin(k/6)))}saysAt(d,f,120,144,48,-14,"OH",-1),dust(d,f-160,38,16)}}),E("signal","Is this thing on?",176,{pose:f=>{
const t=f>20&&f<78,s=Math.sin(TAU*f/46);return{...SIT,...breathe(f),e1:t?.5+.9*s:f>78&&f<150?-.8:0,e2:t?.5-.9*s:f>78&&f<150?-.8:0,ny:f>14&&f<150?-1:0,eye:f>78&&f<100?"wide":f>150?"\
glad":t?"shut":"open",beak:f>124&&f<142?.5:0,...f>104&&f<152?paws([16,41+(f%12<6?1:0)],null,{}):{},face:f>104&&f<152?.3:0}},bg:(d,f,P,o)=>{const k=go(f,6,20)*(1-go(f,160,174));if(o.
plain&&k>.2)for(const[i,[x,y]]of[[-12,-14],[2,-6],[16,-16],[50,-14],[66,-4],[80,-16],[76,10],[-10,8]].entries())star(d,x,y,(f+i*7)%30<8?1:0,"#cfe3ff");if(f>70&&f<104)for(let i=0;i<
4;i++){const q=(f-70+i*7)%28/28,r=34*(1-q)+4;for(let a=0;a<9;a++){const z=-2.3+a*.19;raw(d,34+Math.cos(z)*r*1.3+10*(1-q),12+Math.sin(z)*r,"#8dffb0")}}},fx:(d,f)=>{const n=Math.round(
31*go(f,84,104)*(1-go(f,152,166)));if(n>3){flat(d,CREAM,l=>rect(l,-14,56-n,17,n));for(let r=0;r<6;r++)for(let c=0;c<4;c++)4+r*5<n&&rect(d,-12+c*4,59-n+r*5,1+(r+c)%2,1,(r===2||r===3)&&
c>1?REDS[1]:"#9088b0");if(n>24)for(let a=0;a<16;a++)raw(d,-2+5.4*Math.cos(a/16*TAU),71.5-n+5*Math.sin(a/16*TAU),REDS[1])}saysAt(d,f,80,102,50,-4,"WOW",-1),saysAt(d,f,122,146,46,-4,
"HELLO?",-1),saysAt(d,f,150,170,40,-4,"WRONG STAR",-1)}});const veil=(d,k,f,fn)=>{const l=layer();fn(l),l.forEach((c,i)=>{if(!c)return;const y=i/104|0,x=i%104,u=x+Math.round(1.5*Math.
sin(y/3+f/4)*(1.3-k));rnd(x,y)<k&&u>=0&&u<104&&(d[y*104+u]=c)})};E("mirage","There was water",176,{post:d=>d.map((c,i)=>i>=8008?null:c),pose:f=>{const r=f>48&&f<78,j=arc(ramp(f,78,
92)),dn=go(f,88,94)*(1-go(f,140,152));return{...r?RUN(f):{},dx:14*go(f,0,14)-20*ramp(f,48,78)-7*go(f,78,92)+13*go(f,150,172),dy:-13*j+(r&&RUN(f).dy||0),...f>150&&f<172?WALK(f):{},...j>
0&&f<92?{rot:.3*(ramp(f,78,92)-.3),...feet([-7,0],[-6,0],[5,0],[6,0]),eye:"glad",beak:.7}:{},...dn>.5?{lie:dn,hy:8*dn,eye:f<118?"dizzy":f<140?"flat":"sad",grin:"flat",e1:1,e2:1.4}:
f<48?{eye:f>22?"wide":"calm",e2:f>22&&f<28?1:0,grin:f<22?"tongue":void 0,tail:1.5*wave(f,3)}:{},face:f>154?-1:1}},bg:(d,f,P,o)=>{const s=go(f,0,12)*(1-go(f,162,175));o.plain&&part(
d,l=>{s>.1&&ell(l,36,58,51,4*s)},SANDC),o.plain&&s>.5&&rises(d,s,70,l=>sun(l,0,f));const k=clamp(Math.min(ramp(f,14,34),1-ramp(f,78,94)));k>0&&veil(d,k,f,l=>{part(l,m=>ell(m,0,55,15,
3.4),BLUE);for(let i=0;i<4;i++)rect(l,-10+i*6+(f>>3)%3,54+i%2,3,1,WHITE);part(l,m=>tube(m,[[-8,53],[-6,40],[-8,26],[-4,16]],4,3),WOOD);for(const[u,v]of[[-13,18],[-12,8],[4,8],[8,17],
[-2,4]])part(l,m=>curve(m,[[-4,15],[(u-4)/2,v-5],[u,v-3],[u,v+3]],4,1.5),GREEN,{tidy:!1});part(l,m=>{ell(m,5,51,3,2),ell(m,2.6,48,1.8,1.8)},GOLD,{tidy:!1}),rect(l,0,48,1,1,ORANGE[1])})},
fx:(d,f)=>{const k=f-92;if(k>=0&&k<18)for(let i=0;i<16;i++){const v=(i-7.5)*1.1;rect(d,Math.round(14+v*k*.22*2),Math.round(53-(3+i%4)*k*.55+k*k*.19),2,1,SANDC[i%3])}saysAt(d,f,116,
142,44,8,"GLUG",-1)}});const noodleTree=(l,x,f,n)=>{part(l,m=>{tube(m,[[x,57],[x+1,38],[x-1,22]],6,4),tube(m,[[x,34],[x+9,24]],3,2),tube(m,[[x,30],[x-8,22]],3,2)},WOOD),part(l,m=>{
for(const[i,j,r]of[[0,8,10],[-10,14,7],[10,13,7],[4,2,8],[-6,3,7]])ell(m,x+i,j,r,r*.8)},GREEN,{n:2});for(let i=0;i<7;i++)if(i<n){const u=x-13+i*4.4,h=14+i*5%7,s=Math.sin(f/10+i)*1.4;
for(const q of[0,2])line(l,u+q,14+i%3*2,u+q+s,14+i%3*2+h-q,q?"#ffeaa6":"#f0c659")}};E("harvest","A good year for it",184,{pose:f=>{const n=[28,56,84],k=n.reduce((a,s)=>a+bump(f,s,s+
7,s+10,s+15),0),b=n.reduce((a,s)=>a+bump(f,s+13,s+18,s+20,s+26),0);return{...breathe(f),hx:1-8*k+0*b,hy:-3*k+9*b,ny:k>.4?-1:0,beak:k>.3&&k<.95?.7:0,dx:6,eye:f>116&&f<160?"glad":"ca\
lm",face:f>118&&f<158?0:1,tail:f>116?1.6*wave(f,4):wave(f,2),chew:f>124&&f<150?chew(f):0}},bg:(d,f)=>scene(d,f,184,l=>{part(l,m=>ell(m,36,60,50,6),["#5a9a4a","#86c866","#b8e88a"]),
noodleTree(l,2,f,7-(f>38)-(f>66)-(f>94)),noodleTree(l,68,f,7)},30),held:(d,f,P)=>{for(const s of[28,56,84])if(within(f,s+10,s+21)){const[x,y]=tip(P);for(const q of[-2,0,2])line(d,x+
q,y+1,x+q*1.6-1,y+11,q?"#f0c659":"#ffeaa6")}},fx:(d,f)=>{const n=[49,77,105].filter(a=>f>a).length;sunk(d,go(f,4,16)*(1-go(f,166,180)),18,l=>{n&&part(l,m=>ell(m,16,46,6,1+n*1.6),["\
#c9962e","#f0c659","#ffeaa6"]),boxed(l,9,46,15,9,WOOD);for(let i=0;i<4;i++)for(let j=0;j<2;j++)rect(l,10+i*4+j*2,48+j*3,2,1,WOOD[2])});const w=go(f,110,124)*(1-go(f,160,172));sunk(
d,w,24,l=>{pup(l,62,55,f,{kind:1,wag:1,open:f%16<8})}),saysAt(d,f,122,150,30,0,"AL DENTE",-1)}}),E("count","Count them again",176,{pose:f=>({...SIT,...breathe(f),eye:within(f,34,50)||
within(f,78,92)?"wide":f>134?"calm":"open",lx:within(f,50,60)?-1:within(f,60,70)?1:0,hy:nods(f,52,62,100)*2,e1:within(f,120,128)?1:0,e2:within(f,120,128)?1:0,beak:within(f,80,94)?.5:
0,tail:wave(f,2)}),bg:(d,f,P,o)=>{if(f>74&&f<118){const C=toneOf(o);for(const[x,y]of[[4,44],[12,26]])tailPart(d,[[28,52],[18,51.6],[(x+12)/2,48],[x,y-4]],5.6,12,C)}},mid:0,onHead:(d,f,P,o)=>{
if(f>32&&f<118){const C=toneOf(o);ear(d,CX,CY-7,CX-1+Math.round(wave(f,3)),CY-34,6.6,1,C)}f>74&&f<118&&(rect(d,CX-side(P)-1,CY-6,4,3,EYES),rect(d,CX-side(P),CY-6,1,1,WHITE))},fx:(d,f)=>{
poof(d,f-28,34,16),poof(d,f-70,34,32),poof(d,f-114,34,28),saysAt(d,f,50,70,54,-6,"3?",-1),saysAt(d,f,96,112,54,-6,"NO",-1),saysAt(d,f,136,164,54,-4,"CLOSE",-1)}}),delete A.count.mid;
const socketAt=(l,x,y)=>{flat(l,CREAM,m=>rect(m,x,y,11,11)),part(l,m=>ell(m,x+5.5,y+5,3.6,3.6),["#b9c3e2","#d9dff0",WHITE],{tidy:!1}),rect(l,x+4,y+5,1,1,INK),rect(l,x+7,y+5,1,1,INK)},
DARKOUT=(f,a,b)=>within(f,a,b);E("plug","What was that one for?",168,{pose:f=>{const p=f>20&&f<60,t=p?Math.sin(f*1.1):0;return{...breathe(f),hx:-7*go(f,8,18)*(1-go(f,58,64))+(p?.8*
t+2*ramp(f,30,58):0)-7*bump(f,118,126,128,138),hy:6*bump(f,8,18,58,66)+6*bump(f,118,126,128,138),dx:3*go(f,58,62)*(1-go(f,110,120)),a:p?1:0,eye:p?"tight":f>128&&f<150?"glad":f>62?"\
open":"calm",e1:p?.7:0,e2:p?1.2:0,tail:p?-1+t:0,face:f>134&&f<156?0:1,nohat:0}},bg:(d,f)=>scene(d,f,168,l=>{if(boxed(l,-15,26,12,31,["#5d6a94","#7a8ab8","#a5b4dc"]),socketAt(l,-15,
34),line(l,68,57,68,10,GREY[0],2),part(l,m=>poly(m,[[62,14],[76,14],[73,2],[65,2]]),GOLD),!within(f,60,128))for(const[i,x]of[58,64,74,80].entries())line(l,x,18,x+(i-1.5)*3,26,"#ffe\
9a088")},30),fx:(d,f,P)=>{const on=f<60||f>127,[x,y]=tip(P),px=on?-4:Math.round(x)-5,py=on?38:Math.round(y);f>8&&f<160&&(part(d,l=>curve(l,[[px+5,py+2],[px+12,py+9],[30,56],[66,56]],
1.4,1.4),PINKW,{tidy:!1}),flat(d,PINKW,l=>rect(l,px,py,6,4)),on||(rect(d,px-2,py,2,1,SILVER[1]),rect(d,px-2,py+3,2,1,SILVER[1]))),hits(d,f,60,-4,38),hits(d,f,127,-4,40)},post:(d,f,P)=>{
if(!DARKOUT(f,61,127))return d;const l=d.map(c=>c&&"#100d1a"),[x,y]=spot(P,-side(P),0),b=f%40>36||f<66;for(const m of[-6,4])b?rect(l,x+m,y+1,4,1,WHITE):(rect(l,x+m,y-2,4,4,WHITE),rect(
l,x+m+(f>90&&f<106?2:1),y-1,2,3,INK));if(f>76&&f<112){const t=layer();saysAt(t,f,80,112,46,0,"OOPS",-1),t.forEach((c,i)=>{c&&(l[i]=c)})}return l}});const chairFront=(d,f)=>scene(d,
f,176,l=>{for(const x of[7,57])part(l,m=>{rect(m,x,36,11,19),ell(m,x+5.5,36,6,5)},["#1f4a2c","#2f6b3d","#4a9156"],{n:2});part(l,m=>{rect(m,19,46,37,9)},["#6b3f22","#94602f","#c08a4\
e"],{n:2})},38);E("armchair","In the shape of an avocado",176,{pose:f=>{const j=arc(ramp(f,34,48)),on=f>=42&&f<146,k=go(f,36,48)*(1-go(f,144,156)),z=f>74&&f<134;return{...on?{...SIT,
...z?{...paws([31,46],[38,46]),hy:3,eye:"shut",e1:.8,e2:.9}:{eye:"glad",e1:.2,e2:.2}}:{...breathe(f),eye:f>12?"open":"calm"},dy:-11*k-12*j-8*arc(ramp(f,144,156)),dx:4*k,by:0,noshadow:on?
1:0,sq:wave(f,2)>.3?1:0}},bg:(d,f)=>scene(d,f,176,l=>{part(l,m=>blob(m,[[38,-14],[48,-12],[55,-2],[62,16],[67,34],[64,50],[52,56],[38,57],[24,56],[12,50],[9,34],[14,16],[21,-2],[28,
-12]]),["#1f4a2c","#2f6b3d","#4a9156"],{n:3}),part(l,m=>blob(m,[[38,-9],[46,-7],[52,4],[58,20],[61,34],[56,46],[38,49],[20,46],[15,34],[18,20],[24,4],[30,-7]]),["#a9c25a","#d3e67e",
"#f0f8b0"],{n:2,ink:"#7f9c3e"});for(const x of[16,58])boxed(l,x,56,3,2,WOOD)},38)||(f>41&&f<149?0:chairFront(d,f)),fx:(d,f)=>{f>41&&f<149&&chairFront(d,f),saysAt(d,f,52,74,68,-10,"\
RIPE",-1),f>82&&f<132&&zz(d,f,52,-4)}});const horseAt=(d,x,y,f)=>{const C=["#7a4a2c","#a8683c","#d0925c"],M2=["#3a2430","#5a3a48","#7a5464"],t=TAU*f/12,leg=([i,q])=>{const a=5*Math.
sin(t+q*TAU),b=Math.max(0,3*Math.cos(t+q*TAU));return[[x+i,y-15],[x+i+a*.6+(i<0?-1:1),y-8-b*.4],[x+i+a,y-b]]},hoof=([,,[u,v]])=>rect(d,u-1,v-1,4,2,INK),FAR=[[-10,.5],[13,.1]].map(leg),
NEAR=[[-13,0],[10,.6]].map(leg);for(const p of FAR)part(d,l=>tube(l,p,5,3),C.map(c=>mix(c,INK,.3))),hoof(p);part(d,l=>{tube(l,[[x+15,y-19],[x+21,y-17],[x+22+Math.sin(t),y-8]],4,3)},
M2),part(d,l=>{blob(l,[[x-15,y-21],[x,y-20],[x+15,y-22],[x+18,y-16],[x+12,y-10],[x,y-9],[x-13,y-11],[x-18,y-16]]),poly(l,[[x-10,y-20],[x-18,y-12],[x-27,y-27],[x-20,y-33]]),ell(l,x-
24,y-29,4.6,4.2),ell(l,x-30,y-26.6,4,3.2),poly(l,[[x-23,y-32],[x-21,y-37],[x-19,y-32]]);for(const p of NEAR)tube(l,p,6,3.2)},C,{n:2}),NEAR.forEach(hoof),part(d,l=>{poly(l,[[x-21,y-
34],[x-17,y-34],[x-8,y-20],[x-13,y-21]])},M2,{tidy:!1}),rect(d,x-26,y-31,2,3,INK),rect(d,x-26,y-31,1,1,WHITE),rect(d,x-33,y-28,1,1,INK),rect(d,x-33,y-25,4,1,C[0])};SUITS.astro={hidden:1,
nobib:1,smooth:1,c:{F:["#a9b0c9","#e4e8f4",WHITE],L:["#a9b0c9","#e4e8f4",WHITE],FL:["#7d84a0","#b4bbd2","#d5daea"],T:["#a9b0c9","#e4e8f4",WHITE],TIP:REDS},on:(d,P)=>{const[x,y]=onBody(
P,.5,.45);flat(d,BLUE,l=>rect(l,x-3,y-2,6,4)),rect(d,x-2,y-1,1,1,REDS[1]),rect(d,x,y-1,1,1,GOLD[1])},hat:d=>{const u0=CX,v0=CY-2;for(let j=-16;j<=16;j++)for(let i=-19;i<=19;i++){const r=(i/
17.6)**2+(j/15.2)**2,[u,v]=at(u0+i,v0+j),n=(Math.round(v)+20)*104+Math.round(u)+16;r<1&&!d[n]&&raw(d,u,v,"#33457c")}for(let i=0;i<260;i++){const a=i/260*TAU;put(d,u0+17.6*Math.cos(
a),v0+15.2*Math.sin(a),"#bfe6ff")}for(const[x,y,w,h]of[[-13,-7,2,4],[-12,-9,2,2],[-10,-11,2,2]])rect(d,CX+x,CY+y,w,h,WHITE);flat(d,["#a9b0c9","#e4e8f4",WHITE],l=>rect(l,CX-7,CY+12,
15,2))}},E("horse","A photo of an astronaut",176,{dress:f=>f>22&&f<156?{outfit:"astro"}:null,pose:f=>{const k=go(f,26,40)*(1-go(f,142,154)),g=Math.sin(TAU*f/12),r=k>.9;return{dy:-20*
k+(r?Math.round(1.6*g):0),dx:14*k,...k>.4?{lie:1,hy:2,hx:1,noshadow:1}:breathe(f),eye:r?"open":"calm",e1:r?.5+.4*g:0,e2:r?.4-.4*g:0,face:f>96&&f<128?0:1,beak:f>98&&f<112?.6:0,tail:r?
g:0,tx:-10*k,ty:-9*k}},bg:(d,f,P,o)=>{const k=go(f,10,24)*(1-go(f,156,170));if(o.plain&&k>.3)for(const[i,[x,y]]of[[-13,-16],[0,-2],[-14,14],[60,-16],[82,-10],[78,6],[84,24]].entries())
star(d,x,y,(f+i*5)%26<7?1:0,"#cfe3ff");if(o.plain)sunk(d,k,20,l=>{part(l,m=>ell(m,36,62,52,8),GREY,{n:2});for(let i=0;i<4;i++){const x=(i*28+f*1.6)%110-16;x>-12&&x<82&&ell(l,x,58+i%
2,4,1,GREY[0])}});else if(f>38&&f<144)for(let i=0;i<6;i++){const x=(i*23+f*1.6)%138-32,y=47+i*5%9;ell(d,x,y,2+i%3,.8,"#5c5e74"),rect(d,x-1,y+1,3+i%3,1,"#b8bacc")}sunk(d,go(f,14,28)*
(1-go(f,150,164)),44,l=>horseAt(l,40,54,f))},fx:(d,f)=>{poof(d,f-18,34,34),poof(d,f-152,34,34),saysAt(d,f,104,134,56,-12,"WHY",-1)}});const sandyAt=(d,x,y,f,z)=>{const n=z?1:0,SKIN2=[
"#e8b48a","#ffd9b8","#ffeeda"];cloudP(d,x,y+6,1.2),part(d,l=>blob(l,[[x-4,y-6],[x+5,y-6],[x+8,y+3],[x+6,y+5],[x-5,y+5],[x-7,y+3]]),VIOLET,{n:2});for(const[i,j]of[[-4,1],[5,2],[-2,4]])
rect(d,x+i,y+j,1,1,GOLD[1]);if(flat(d,SKIN2,l=>ell(l,x+.5,y-9+n,5,4.4)),part(d,l=>blob(l,[[x-4,y-8+n],[x+.5,y-7+n],[x+5,y-8+n],[x+4,y-3+n],[x+.5,y+1+n],[x-3,y-3+n]]),LINEN,{tidy:!1}),
z?(rect(d,x-3,y-9,2,1,INK),rect(d,x+2,y-9,2,1,INK)):(rect(d,x-2,y-11,1,2,INK),rect(d,x+3,y-11,1,2,INK)),rect(d,x,y-9+n,2,1,"#e88a7a"),part(d,l=>{blob(l,[[x-4,y-13+n],[x+1,y-17+n],[
x+8,y-16+n],[x+12,y-9+n],[x+9,y-9+n],[x+6,y-12+n]])},NAVY,{tidy:!1}),flat(d,LINEN,l=>rect(l,x-4,y-14+n,10,2)),flat(d,GOLD,l=>ell(l,x+11,y-7+n,1.6,1.6)),!z){const s=Math.sin(f/3);part(
d,l=>tube(l,[[x+5,y-3],[x+9,y-2],[x+12,y-3+s]],3.4,3),VIOLET,{tidy:!1}),flat(d,SKIN2,l=>ell(l,x+13,y-3+s,1.5,1.5))}};E("sandman","You are early",176,{pose:f=>{const y1=bump(f,46,54,
62,70),dn=go(f,76,92)*(1-go(f,164,175));return{...pose({...LIE,wrap:1,hy:7},dn),...dn<.3?breathe(f):{},hy:7*dn-2*y1,beak:y1,eye:f>40&&f<172?y1>.2||dn>.5?"shut":"sad":"calm",e1:.8*dn+
.8*y1,e2:1*dn+y1,sq:wave(f,2)>.3?1:0,ny:f>14&&f<40?-1:0}},fx:(d,f)=>{const k=go(f,6,26),y=lerp(-46,3,k)+39*go(f,112,134)+Math.round(Math.sin(f/9)),z=f>104,out=go(f,160,174);if(k>.02&&
lowerFn(d,30*out,l=>sandyAt(l,1-go(f,112,134),y,f,z)),f>28&&f<84)for(let i=0;i<12;i++){const q=(f-28+i*5)%30,u=14+i*1.3+q*.5,v=y-1+q*1.6;f-q>26&&f-q<72&&v<54&&rect(d,Math.round(u+Math.
sin(q/4+i)),Math.round(v),2,i%2+1,i%3?GOLD[1]:GOLD[2])}f>96&&f<164&&zz(d,f,34,26),z&&f>134&&f<160&&zz(d,f+12,4,20),saysAt(d,f,26,42,40,-4,"ALREADY?",-1)}});const TOPSY=(d,x,y,f,w)=>inFrame(
x,y,w*Math.sin(f/5),0,0,()=>{part(d,l=>{poly(l,[[-4,-6],[5,-6],[1,0],[0,0]]),rect(l,0,-9,1,3)},SILVER,{tidy:!1})});E("dream","One level down",184,{pose:f=>({...pose(CURL,go(f,2,14)*
(1-go(f,168,182))),eye:f>8&&f<158?"shut":f<176?"wide":"calm",sq:wave(f,2)>.3?1:0,e2:f>156&&f<168?-.6:.8*go(f,4,14)*(1-go(f,156,160))}),fx:(d,f,P,o)=>{const deep=(l,n,k)=>{if(k<=.02)
return;const x=[32,56,72][n],y=[2,-4,-10][n],w=[44,30,17][n],h=[30,20,11][n]},own2={colour:o.colour,outfit:o.outfit},one=go(f,20,34)*(1-go(f,150,157)),two=go(f,50,62)*(1-go(f,140,147)),
three=go(f,78,88)*(1-go(f,130,137)),bub=(x,y,rx,ry,k,z)=>{if(!(k<.1)&&(part(d,l=>ell(l,x,y,rx*k,ry*k),[z?"#dcd6f2":"#e9e5fa","#f8f6ff",WHITE]),k>.9)){const t=layer();figure(t,{...REST,
...CURL,sq:wave(f,2)>.3?1:0},own2);const s=rx/37;for(let j=-ry;j<ry;j++)for(let i=-rx;i<rx;i++){const u=Math.round(38+i/s)+16,v=Math.round(44+(j-ry*.3)/s)+20;if(u<0||v<0||u>=104||v>=
80||(i/rx)**2+(j/ry)**2>.86)continue;const c=t[v*104+u];c&&raw(d,x+i,y+j,c)}}};if(one>.3)for(const[x,y,r]of[[18,32,1.4],[18,26,2]])part(d,l=>ell(l,x,y,r,r),[PAPER],{tidy:!1});bub(20,
5,25,16,one,0),two>.3&&part(d,l=>ell(l,40,6,1.6,1.6),[PAPER],{tidy:!1}),bub(56,-4,17,12,two,1),three>.3&&part(d,l=>ell(l,67,-6,1.3,1.3),[PAPER],{tidy:!1}),bub(77,-8,9,8,three,0),sunk(
d,go(f,90,104)*(1-go(f,170,182)),12,l=>TOPSY(l,6,55,f,f>150?.3:.05)),hits(d,f,137,77,-8),hits(d,f,147,54,-2),hits(d,f,157,22,12),saysAt(d,f,158,176,46,6,"WHICH ONE",-1)}});const wisp=(d,x,y,f)=>{
const w=Math.sin(f/4);part(d,l=>{ell(l,x,y,2.6,2.6),poly(l,[[x-2.4,y-1],[x+2.6,y-1],[x+w*1.6,y-7]])},["#3f7fd0","#6cc4ec","#d6f6ff"],{tidy:!1})};E("nine","Nine of them",176,{pose:f=>{
const k=go(f,26,44)*(1-go(f,138,150));return{...SIT,...breathe(f),eye:k>.2?f>92&&f<104?"open":"shut":f>150?"glad":"calm",dy:-5*k+Math.round(k*1.4*Math.sin(f/8)),e1:-.5*k,e2:-.5*k,noshadow:k>
.5?1:0,hy:f>152&&f<166?2*nods(f,152):0}},bg:(d,f,P,o)=>{scene(d,f,176,l=>{for(const x of[-5,73])boxed(l,x,-8,4,62,REDS),boxed(l,x-1,51,6,5,["#2b2f45","#444b6b","#666f94"]);boxed(l,
-9,-4,90,3,REDS),part(l,m=>poly(m,[[-11,-17],[-6,-15],[78,-15],[83,-17],[81,-10],[-9,-10]]),REDS,{tidy:!1}),part(l,m=>poly(m,[[-12,-19],[-6,-17],[78,-17],[84,-19],[83,-15],[78,-14],
[-6,-14],[-11,-15]]),["#2b2f45","#444b6b","#666f94"],{tidy:!1}),boxed(l,32,-10,8,9,GOLD),rect(l,35,-8,2,5,GOLD[0])},36);const C=toneOf(o),n=Math.round(9*go(f,30,66)*(1-go(f,124,142)));
[[0,1],[8,-1],[1,1],[7,-1],[2,1],[6,-1],[3,1],[5,-1],[4,1]].slice(0,n).forEach(([i])=>{const a=(-168+i*19.5)*DEG,w=.1*Math.sin(f/7+i),p=r=>[35+r*Math.cos(a+w*r/30)*1.12,48+P.dy+r*Math.
sin(a+w*r/30)];tailPart(d,[p(6),p(16),p(27),p(35)],5,10.6,C)})},fx:(d,f)=>{const k=go(f,50,64)*(1-go(f,130,142));k>.2&&[[-9,24],[79,24],[3,2],[66,2]].forEach(([x,y],i)=>{const v=y+
3*Math.sin(f/9+i*1.7);grow(d,k,x,v,l=>wisp(l,x,v,f+i*5))}),saysAt(d,f,148,170,54,0,"STIFF",-1)}});const ringG=(d,x,y,f,i=0)=>{const w=Math.abs(Math.cos((f+i*3)/7))*3.6+.6;for(let a=0;a<
20;a++){const t=a/20*TAU;raw(d,x+w*Math.cos(t),y+3.6*Math.sin(t),a<10?GOLD[0]:GOLD[1]),w>2&&raw(d,x+(w-1)*Math.cos(t),y+2.7*Math.sin(t),GOLD[1])}};E("twin","Two is enough to fly",168,
{dress:0,pose:f=>{const up=go(f,26,46)*(1-go(f,112,122)),h=bump(f,108,110,114,122);return{dy:-18*up+(up>.9?Math.round(2*Math.sin(f/7)):0),...up>.1?{...feet([-5,0],[-4,0],[4,0],[5,0]),
noshadow:1}:breathe(f),eye:h>.3?"tight":f>122&&f<156?"sad":up>.3?"glad":"calm",beak:h>.3?1:0,by:3*bump(f,120,123,126,132),e1:up>.3?.9:0,e2:up>.3?.8+.3*wave(f,8):0,hx:0,grin:f>126&&
f<156?"wobble":void 0}},bg:(d,f,P,o)=>{const C=toneOf(o);if(go(f,20,30)*(1-go(f,116,124))>.4)for(const q of[0,Math.PI]){const a=f*1.3+q,[x,y]=[58+P.dx,30+P.dy];tailPart(d,[[48,42+P.
dy],[54,36+P.dy],[x+6*Math.cos(a),y+2*Math.sin(a)],[x+13*Math.cos(a),y+3*Math.sin(a)-1]],4,7,C)}},fx:(d,f,P)=>{for(let i=0;i<6;i++){const x=92-(f-44-i*8)*1.9,y=14+6*Math.sin(i);f>44+
i*8&&f<112&&x>12&&x<80&&climb(d,x,5,(l,u)=>ringG(l,u,y,f,i)),x<=12&&x>4&&f<112&&star(d,12,y,1)}if(hits(d,f,109,14,16),f>108)for(let i=0;i<9;i++){const k=f-109,v=(i-4)*1.15,y=26-(6+
i%3*2)*k*.34+k*k*.13;k<34&&y<52&&Math.abs(36+v*k*.5-6-36)<45&&(k<22||k%2)&&ringG(d,30+v*k*.5,y,f,i)}saysAt(d,f,128,154,48,6,"WAIT",-1)}}),delete A.twin.dress;const LANDS=[[0,-8,7,5],
[5,2,4,7],[22,-10,9,5],[26,4,6,6],[44,-6,10,6],[50,8,5,4],[66,-2,6,8]];E("globe","Once round, before bed",168,{pose:f=>{const k=go(f,6,22)*(1-go(f,146,160)),r=f>22&&f<142,s=f>84&&f<
112;return{dy:-22*k,...r?s?{...RUN(f),dy:-22+(RUN(f).dy||0)*.5}:WALK(f,1):{},eye:f>122&&f<142?"shut":r?"open":"calm",beak:s&&f>90?.5:0,noshadow:k>.1?1:0}},bg:(d,f)=>scene(d,f,168,l=>{
const B=["#2c62b8","#4a90e2","#8cc4ff"],s=part(l,m=>ell(m,38,62,27,27),B,{n:3}),t=layer(),sp=f*.9+(f>84?Math.min(28,f-84):0);for(const[x,y,w,h]of LANDS){const q=(x+sp)%88-44;if(Math.
abs(q)>34)continue;const a=q/34*Math.PI/2;ell(t,38+27*Math.sin(a),54+y*1.3,Math.max(1,w*Math.cos(a)),h)}t.forEach((c,i)=>{c&&s[i]&&l[i]!==INK&&(l[i]=!t[i+104]||!t[i+1]?GREEN[0]:GREEN[1])});
for(const[x,y]of[[20,44],[48,40],[60,52]]){const q=(x+f*1.3)%60+8;rect(l,q,y,6,1,WHITE),rect(l,q+1,y-1,3,1,WHITE)}l.forEach((c,i)=>{i>=8008&&(l[i]=null)})},38),fx:(d,f)=>{if(f>84&&
f<114)for(let i=0;i<3;i++)rect(d,60+(f*3+i*9)%20,12+i*7,5,1,"#cfc8ff");saysAt(d,f,118,142,54,-13,"SMALL",-1)}});const FACES=[["cow","#f4f3fb","#5b5478","MOO"],["cat","#a3a5bd","#6b\
6c86","MEOW"],["duck","#ffd95a","#f58a35","QUACK"]],animal=(l,x,y,i,open)=>{const[k,c,c2]=FACES[i],C=[mix(c,INK,.25),c,mix(c,WHITE,.5)];if(k==="cat")for(const m of[-1,1])part(l,n=>poly(
n,[[x+m*1,y-14],[x+m*6,y-14],[x+m*5.4,y-20]]),C,{tidy:!1});if(k==="cow")for(const m of[-1,1])part(l,n=>ell(n,x+m*7,y-13,2.6,1.6),C,{tidy:!1}),rect(l,x+m*4,y-18,1,3,"#d9cfae");part(
l,n=>{rect(n,x-4,y-7,9,8)},C),part(l,n=>ell(n,x+.5,y-11,5.4,5),C),k==="cow"&&(ell(l,x-3,y-13,2,2,c2),part(l,n=>ell(n,x+.5,y-8,4,2.4),ROSE,{tidy:!1})),k==="duck"&&part(l,n=>{rect(n,
x-3,y-10,7,open?4:2)},ORANGE,{tidy:!1});for(const m of[-3,3])rect(l,x+m,y-13,1,2,INK);open&&k!=="duck"&&rect(l,x,y-7,2,2,INK)};E("say","And what do you say?",184,{pose:f=>{const s=f>
100&&f<150;return{...SIT,...breathe(f),face:f<96?.8:0,lx:0,eye:f>92&&f<104?"wide":s?f>118?"glad":"shut":"calm",...f>96&&f<156?paws([28,46],null,{}):{},beak:s&&f>110&&f<146?f%8<5?.8:
.2:f>104&&f<110?.3:0,ny:s?-1:0,e1:s&&f>110?.5*wave(f,6):0,e2:s&&f>110?.5*wave(f,6,.5):0,hx:s&&f>110?1.6*wave(f,3):0,tail:s?2*wave(f,3):0}},bg:(d,f)=>{if(go(f,88,98)*(1-go(f,152,162))>
.3){const l=layer();poly(l,[[30,-20],[40,-20],[62,57],[8,57]],"#fff3c444"),l.forEach((c,i)=>{c&&!d[i]&&(d[i]=c)})}},held:(d,f)=>{f>98&&f<154&&(flat(d,SILVER,l=>rect(l,27,45,2,7)),part(
d,l=>ell(l,28,43.4,2.4,2.4),BOX,{tidy:!1}))},fx:(d,f)=>{[[-5,18],[-1,40],[76,62]].forEach(([x,a],i)=>{sunk(d,go(f,4+i*4,16+i*4)*(1-go(f,160+i*3,172+i*3)),24,l=>animal(l,i===1?9:x,55,
i,within(f,a,a+18)&&f%10<6||within(f,126,146))),saysAt(d,f,a,a+20,[-10,-2,56][i],[16,14,14][i],FACES[i][3],i===2?1:-1)}),f>110&&f<146&&(saysAt(d,f,112,128,52,-4,"YIP YIP",-1),saysAt(
d,f,129,147,50,-6,"YOWOOO",-1))}}),E("tomb","A cousin of the family",184,{pose:f=>{const sc=f>60&&f<88;return{...breathe(f),dx:6*go(f,10,20)*(1-go(f,100,112))+(sc&&f%4<2?1:0),hx:f>
96&&f<150?-2:0,hy:f>108&&f<128?4*bump(f,108,114,122,128):0,eye:sc?"wide":f>128&&f<160?"glad":f>40?"open":"calm",fluff:sc?1:0,e1:sc?-1:f>104&&f<108?1:0,e2:sc?-1:f>112&&f<118?1:0,tail:f>
126?1.8*wave(f,4):0,beak:sc?.6:0}},bg:(d,f)=>scene(d,f,184,l=>{part(l,m=>blob(m,[[-6,-6],[2,-6],[7,0],[8,12],[6,56],[-10,56],[-13,12],[-11,0]]),GOLD,{n:2}),part(l,m=>blob(m,[[-5,-2],
[1,-2],[4,4],[4,14],[3,53],[-8,53],[-9,14],[-9,4]]),[INK,"#2a1f1a","#3d2e26"])},-2),fx:(d,f)=>{const o=go(f,34,54),sw=o*14,C=LAPIS;if(f<170&&lowerFn(d,70*go(f,40,62),l=>{f<62&&scene(
l,f,184,l2=>{part(l2,m=>blob(m,[[-6,-6],[2,-6],[7,0],[8,12],[6,56],[-10,56],[-13,12],[-11,0]]),GOLD,{n:2});for(let i=0;i<6;i++)rect(l2,-11,26+i*5,18,2,i%2?REDS[1]:C[1]);flat(l2,["#\
c98548","#f0bf7c","#ffe2ae"],m=>ell(m,-2,8,6,5));for(const x of[-6,1])rect(l2,x,7,3,2,INK),rect(l2,x+2,9,1,1,INK);rect(l2,-3,11,3,1,INK);for(const m of[-1,1])for(let i=0;i<4;i++)rect(
l2,-2.5+m*8-1,2+i*4,3,2,C[1])},-2)}),f>56&&f<172){const x=lerp(-3,5,go(f,88,104)),k=go(f,56,60),h=f>88&&f<104&&f%8<4?1:0,l=layer();pup(l,x,55-h,f,{kind:1,wag:f>120,open:f>122&&f%14<
7,up:f>120?1:0});for(let i=0;i<l.length;i++){const y=(i/104|0)-20;l[i]&&[COLOURS.snow.F[0],COLOURS.snow.F[1],COLOURS.snow.WH[1]].includes(l[i])&&y%3===0&&(l[i]="#c9bd96")}lower(d,l,
26*go(f,160,172)),line(d,x+2,48-h,x+9+Math.round(Math.sin(f/5)),54,"#e6dcbc")}saysAt(d,f,64,84,46,0,"EEK",-1),hearts(d,f,14,26,3,128),saysAt(d,f,134,158,44,0,"THE EARS",-1)}});const bigClock=(d,x,y,f,ring,h)=>{
const j=ring?f%4<2?1:-1:0;for(const m of[-1,1])line(d,x+m*6,y-5,x+m*9,y,INK,2),part(d,l=>ell(l,x+m*7+j,y-26,5,4),GOLD);rect(d,x+j*2,y-30,2,4,GREY[0]),part(d,l=>ell(l,x+j,y-14,12,12),
REDS,{n:2}),part(d,l=>ell(l,x+j,y-14,9,9),CREAM,{tidy:!1});for(let i=0;i<12;i++)put(d,x+j+7.4*Math.cos(i*TAU/12),y-14+7.4*Math.sin(i*TAU/12),"#5b5478");line(d,x+j,y-14,x+j-4,y-14+3,
INK,1),line(d,x+j,y-14,x+j+6*Math.sin(h),y-14-6*Math.cos(h),INK),rect(d,x+j,y-14,1,1,REDS[1])},RINGS=[[18,34],[58,74],[98,130]];E("alarm","Five more minutes",176,{pose:f=>{const r=RINGS.
some(([a,b])=>within(f,a,b)),w=[34,74].reduce((n,a)=>n+bump(f,a-8,a-1,a+1,a+9),0),k=go(f,0,12)*(1-go(f,160,175));return{...pose({...LIE,hy:6},k),hy:6*k,eye:f>132&&f<162?"open":"shu\
t",wrap:Math.max(0,k*.55+.45*w,go(f,112,122)*(1-go(f,150,160))),e1:r?2.4:.9*k,e2:r?2.2:1.1*k,tx:-13*w,ty:-6*w,grin:r?"flat":void 0,sq:wave(f,2)>.3?1:0,beak:within(f,142,156)?.3:0}},
fx:(d,f)=>{const r=RINGS.some(([a,b])=>within(f,a,b)),up=go(f,4,16)*(1-go(f,158,172)),hop=r&&f<116?Math.abs(Math.round(2*Math.sin(f))):0,fall=go(f,128,138);if(sunk(d,up,40,l=>inFrame(
4,55-hop,-.3*fall,0,0,()=>bigClock(l,0,0,f,r,(f<38?0:f<78?.5:1)+.5))),hits(d,f,34,6,30),hits(d,f,74,6,30),r)for(const[x,y]of[[-14,20],[12,18],[15,28]])f%6<3&&line(d,x,y,x+(x<0?-2:3),
y-3,"#ffe9a0");r&&f%12<8&&shout(d,2,10,"RRR",1),!r&&f>12&&f<156&&zz(d,f,34,26),saysAt(d,f,78,97,40,12,"5 MORE",-1),saysAt(d,f,140,158,40,12,"WHAT",-1)}}),E("pin","You could hear it\
 drop",152,{pose:f=>{const b=f>=72&&f<118,k=b?1-ramp(f,72,118):0,s=b?Math.sin(f*2.4)*k:0;return{...SIT,...breathe(f),eye:f<14?"calm":f<72?"open":b?"tight":f<134?"dizzy":"calm",lx:-1,
ly:f>40&&f<72?1:0,face:f<72?.4:0,e1:f<72&&f>24?-1:b?1.3+1.6*s:0,e2:f<72&&f>24?-1:b?1.3-1.6*s:0,fluff:b?k:0,dx:b?Math.round(3*k+1.6*s):0,dy:b?Math.round(-6*arc(ramp(f,72,80))):0,...b&&
f<104?paws([21,40],[47,40],{}):{},beak:b?.8*k:0,grin:f>118&&f<136?"wobble":void 0}},fx:(d,f)=>{const t=ramp(f,18,72),pn=(x,y,a)=>inFrame(x,y,a,0,0,()=>{line(d,0,-1,0,-8,SILVER[1]),
part(d,l=>ell(l,.5,-9,1.6,1.6),REDS,{tidy:!1})});if(f>16&&f<72)pn(4,lerp(-14,55,t*t),0);else if(f>=72&&f<140){const k=Math.min(1,(f-72)/10);sunk(d,1-go(f,130,140),8,l=>{}),pn(4-4*k,
55-8*arc(k)+12*go(f,128,140),-1.45*k)}if(f>=72&&f<104){for(let i=0;i<3;i++){const q=f-72-i*6;if(q<0||q>22)continue;const r=4+q*2;for(let a=-8;a<=1;a++){const z=a*.19+.1;raw(d,4+r*1.2*
Math.cos(z),52+r*Math.sin(z),i?"#ffd166":WHITE)}}const j=f%4<2?0:1;shout(d,-8+j,4,"TING!",pop(f,72,104))}saysAt(d,f,28,60,50,-2,"SHH",-1)}}),E("theremin","Without touching it",184,
{pose:f=>{const p=f>22&&f<156,s=Math.sin(TAU*f/46),q=Math.sin(TAU*f/31);return{...SIT,...breathe(f),face:.5,eye:p?"shut":"calm",e1:p?.5+.5*q:0,e2:p?1+1*s:0,hx:p?-2+1.5*s:0,hy:p?s:0,
tail:p?1.6*q:0,wrap:0,grin:(f>160,void 0),blush:p?1:0,...p?paws([15+2*s,40-3*q],null,{}):{}}},bg:(d,f)=>{const k=go(f,40,54)*(1-go(f,150,162));sunk(d,k,24,l=>{pup(l,64,55,f,{kind:1,
up:beat(f,16)?1:0,shut:1}),pup(l,76,55,f,{kind:2,up:beat(f+8,16)?1:0,shut:1})})},fx:(d,f)=>{const s=Math.sin(TAU*f/46);if(sunk(d,go(f,2,16)*(1-go(f,164,180)),48,l=>{boxed(l,-11,36,
17,8,WOOD),rect(l,-8,39,2,2,GOLD[1]),rect(l,-4,39,2,2,GOLD[1]);for(const x of[-9,3])line(l,x,44,x,55,WOOD[0],2);line(l,3,35,3,12,SILVER[1]),part(l,m=>ell(m,3.5,11,1.4,1.4),GOLD,{tidy:!1});
for(let a=0;a<16;a++)raw(l,-12+2.6*Math.cos(a/16*TAU),39+2*Math.sin(a/16*TAU),SILVER[2])}),f>24&&f<154){for(let i=0;i<12;i++){const y=14+i*1.7;raw(d,7+1.6*Math.sin(i*.9+f*.8)+s,y,"\
#8be0da")}notes(d,f,64,[[-8,26,0,"#b496f5"],[6,6,22,"#8be0da"],[-2,14,42,"#f79bee"]])}saysAt(d,f,158,178,50,0,"TA DAA",-1)}}),E("hourglass","It is only sand",184,{post:d=>d.map((c,i)=>i>=
8008?null:c),pose:f=>({...SIT,...breathe(f),ny:f>18&&f<60?-1:0,eye:f>78&&f<146?"shut":f>20&&f<46?"open":f>146&&f<160?"wide":f>160?"glad":"calm",e1:within(f,24,30)?1:0,e2:within(f,38,
44)?1:0,hy:f>78&&f<146?2:0,tail:0,wrap:go(f,8,20)*(1-go(f,164,180)),grin:f>46&&f<78?"flat":void 0}),fx:(d,f)=>{const k=go(f,0,14)*(1-go(f,168,183));if(k<.05)return;const lv=go(f,24,
128)*(1-go(f,146,164)),h=34*lv;sunk(d,k,78,l=>{if(h>1){const t=part(l,m=>{for(let x=8;x<=60;x++){const y=54-h+5*Math.abs(x-34)/26*Math.min(1,lv*3)*(1-lv*.4),q=1-((x-34)/27)**2,top=Math.
max(y,54-46*Math.sqrt(Math.max(0,q)));top<54&&rect(m,x,top,1,55-top)}},SANDC,{ink:null});for(let i=0;i<40;i++){const x=9+i*17%50,y=54-i*7%34;t[(y+20)*104+x+16]&&raw(l,x,y,SANDC[i%2?
0:2])}}if(f>22&&f<130)for(let y=-16;y<54-h;y+=1)(y+f*2)%5<4&&raw(l,34+(y+f)%2,y,SANDC[1]);for(const m of[-1,1]){let p=null;for(let i=0;i<=40;i++){const t=i/40,y=-12+66*t,x=34+m*(y<
-6?3+(-6-y):3+24*Math.sqrt(1-(1-clamp((y+6)/30))**2));p&&line(l,p[0],p[1],x,y,"#cfeeff"),p=[x,y]}}for(const[x,y]of[[13,16],[12,19],[11,23],[15,13]])rect(l,x,y,1,2,WHITE);boxed(l,5,
54,59,3,WOOD)}),saysAt(d,f,50,74,66,-8,"LATE",-1),f>90&&f<144&&zz(d,f,58,10)}}),E("anubis","He sat for that one",184,{dress:f=>f>20&&f<166?{outfit:"pharaoh",colour:"coal"}:null,pose:f=>{
const k=go(f,14,26)*(1-go(f,160,172)),st=f>24&&f<112,sn=bump(f,118,124,128,132);return{...pose({...LIE,hy:-2},k),hy:-2*k+6*bump(f,122,126,128,134),dy:-12*k,noshadow:k>.4?1:0,e1:st?
-1:sn?1:0,e2:st?-1:sn?1.3:0,eye:st?within(f,88,91)?"shut":"open":f>114&&f<128?"tight":f>128&&f<150?"wide":"calm",grin:st?"flat":void 0,beak:f>116&&f<124?.6:f>124&&f<130?1:0,lx:within(
f,56,80)?-1:0}},bg:(d,f)=>scene(d,f,184,l=>{boxed(l,6,44,64,13,STONE),boxed(l,3,42,70,3,STONE);const G2=[[".#.","###","#.#"],["##.",".##","##."],["###","#.#","###"],["#..","##.","#\
##"],[".#.","#.#",".#."]];for(let i=0;i<9;i++)art(l,10+i*6.4,48,G2[i%5],{"#":STONE[0]})},38),fx:(d,f)=>{poof(d,f-16,36,26),poof(d,f-162,36,26);const k=go(f,36,48)*(1-go(f,142,154));
sunk(d,k,26,l=>{pup(l,-6,55,f,{kind:2,up:1,open:f>130&&f<142}),pup(l,75,55,f,{kind:1,up:1})}),(within(f,70,74)||within(f,96,100))&&star(d,-2,40,3,WHITE),shout(d,0,2,"TCHOO",pop(f,124,
138)),saysAt(d,f,142,160,50,-10,"TEA?",-1)}});const flakeAt=(d,x,y,a,r=5)=>{for(let i=0;i<6;i++){const t=a+i*TAU/6,c=Math.cos(t),s=Math.sin(t);line(d,x,y,x+r*c,y+r*s,"#d8f1ff"),r>3&&
(raw(d,x+(r-2)*Math.cos(t+.4),y+(r-2)*Math.sin(t+.4),WHITE),raw(d,x+(r-2)*Math.cos(t-.4),y+(r-2)*Math.sin(t-.4),WHITE))}raw(d,x,y,"#9bd3f5")};add("flake","In winter","It landed on \
an ear",{len:152,once:1,keep:1,pose:f=>{const on=f>48&&f<118;return{...breathe(f),ny:f<48?-1:0,lx:1,eye:f>48&&f<60?"wide":on&&f>96?"tight":f>124?"glad":"open",e1:on?f>94?.9*wave(f,
12):f%24<4?.3:0:0,e2:on?.2:0,face:on&&f<96?.2:1,ha:on&&f<96?-8:0,tail:f>122?1.5*wave(f,4):0}},fx:(d,f,P)=>{const e=P.dx+42,y=16;if(f<48){const t=f/48;flakeAt(d,lerp(60,e,t)+8*Math.
sin(t*8)*(1-t),lerp(-18,y,t),f/14)}else if(f<112)flakeAt(d,e+(f>94?wave(f,12)*2:0),y+0,0,f>80?4:5);else if(f<142){const k=f-112;flakeAt(d,e+k*.7,y-6*arc(Math.min(1,k/12))+Math.max(
0,k-8)*1.4,k/8,3)}saysAt(d,f,60,88,52,-4,"PSST",-1)}}),add("snowglobe","In winter","A very small winter",{len:168,once:1,keep:1,post:d=>d.map((c,i)=>i>=8008?null:c),pose:f=>{const s=f>
54&&f<82,z=Math.sin(f*.9);return{...SIT,...breathe(f),dx:s?Math.round(2*z):0,dy:-4*go(f,0,12)*(1-go(f,154,167)),ha:s?9*z:0,eye:s?"tight":f>82&&f<100?"dizzy":f>100?"glad":"calm",e1:s?
.7+.6*z:0,e2:s?.7-.6*z:0,ny:f>100&&f<150?-1:0,wrap:go(f,108,122)*(1-go(f,150,162)),beak:f>120&&f<126?.4:0}},bg:(d,f)=>{const s=f>54&&f<82?Math.round(2*Math.sin(f*.9)):0;scene(d,f,168,
l=>{part(l,m=>ell(m,36+s,53,34,6),SNOWY);for(const[x,h]of[[10,20],[64,24]])for(let i=0;i<3;i++)part(l,m=>poly(m,[[x+s-7+i*1.6,52-i*h/4],[x+s+7-i*1.6,52-i*h/4],[x+s,40-i*h/4]]),PINE,
{tidy:!1})},36)},fx:(d,f)=>{const sh=f>54&&f<82,s=sh?Math.round(2*Math.sin(f*.9)):0;if(scene(d,f,168,l=>{const n=f<54?4:f<82?26:Math.round(26-20*ramp(f,120,150));for(let i=0;i<n;i++){
const a=rnd(i,3)*TAU+(sh?f*.25:Math.sin(f/20+i)*.3),r=Math.sqrt(rnd(i,9))*31,x=36+r*Math.cos(a),y=20+(r*Math.sin(a)+(sh?0:f*.35)+60+rnd(i,5)*40)%58-29;((x-36)/36)**2+((y-20)/36)**2<
.84&&rect(l,x+s,y,1+i%2,1+i%2,WHITE)}for(let i=0;i<180;i++){const a=i/180*TAU,y=20+37*Math.sin(a);y<50&&raw(l,36+s+43*Math.cos(a),y,"#cfeeff")}curve(l,[[2+s,8],[4+s,0],[9+s,-6],[14+
s,-10]],1.6,1.6,WHITE),part(l,m=>{poly(m,[[4+s,50],[69+s,50],[74+s,57],[-1+s,57]])},REDS,{n:2}),word(l,28+s,51,"SNOW",GOLD[2]||GOLD[1])},36),sh)for(const[x,y]of[[-14,20],[86,20]])f%
6<3&&line(d,x,y-4,x,y+4,"#cfc8ff")}}),add("telemark","In winter","With both ears",{len:176,once:1,keep:1,pose:f=>{const j=f>44&&f<116,h=go(f,44,66)*(1-go(f,100,117)),s=f>20&&f<44;return{
dy:-22*h-2*go(f,6,16)*(1-go(f,150,162)),by:s?3:f>116&&f<124?4:0,hx:j?-5:s?-2:0,hy:s?2:0,rot:j?-.12*Math.sin((f-44)/72*Math.PI):0,e1:s?2:j?1.1+.15*wave(f,8):f>120&&f<150?-.5:0,e2:s?
1.8:j?1-.15*wave(f,8):0,wind:s?.5:0,eye:j?"open":s?"tight":f>122&&f<156?"glad":"calm",str:j?2:0,...f>116&&f<140?feet([-5,0],[3,0],[4,0],[-1,0]):j?feet([-2,0],[-1,0],[1,0],[2,0]):{},
tail:j?wave(f,6):f>124?1.6*wave(f,4):0,ty:j?4:0,face:f>126&&f<150?0:1,noshadow:h>.3?1:0}},bg:(d,f,P)=>{const s=go(f,6,16)*(1-go(f,150,162));if(f>44&&f<118)for(let i=0;i<5;i++){const x=(i*
27+f*3.4)%116-18,k=Math.min(1,(x+16)/12,(88-x)/12);k>.3&&grow(d,k,x,56,l=>{for(let j=0;j<2;j++)part(l,m=>poly(m,[[x-6+j*1.6,56-j*6],[x+7-j*1.6,56-j*6],[x,46-j*6]]),PINE,{tidy:!1})})}},
fx:(d,f,P)=>{const s=go(f,6,16)*(1-go(f,150,162));if(s>.05){const l=layer(),y=57+P.dy+(P.by>3,0),r=f>44&&f<116?-.12*Math.sin((f-44)/72*Math.PI):0;inFrame(38,y,r,0,0,()=>{for(const q of[
0,1])part(l,m=>{rect(m,-28+q*3,-2+q,54,2),poly(m,[[-28+q*3,-2+q],[-33+q*3,-5+q],[-32+q*3,-3+q],[-28+q*3,q]])},q?BLUE:NAVY,{tidy:!1})});const cut=78;l.forEach((c,i)=>{const j2=i+Math.
round(7*(1-s))*104;c&&(j2/104|0)<cut&&(d[j2]=c)})}if(f>116&&f<126)for(let i=0;i<8;i++){const k=f-116;rect(d,38+(i-3.5)*(5+k),54-(3+i%3)*k*.5+k*k*.3,2,2,WHITE)}const j=go(f,124,134)*
(1-go(f,156,168));[["5",0],["7",3],["7",6]].forEach(([n,a],i)=>{const k=go(f,126+a,134+a)*(1-go(f,154,166));sunk(d,k,22,l=>{const x=-14+i*9;line(l,x+3,48,x+3,56,WOOD[1]),flat(l,CREAM,
m=>rect(m,x,38,8,10)),word(l,x+3,41,n)})})}}),E("steal-rocket","All systems sleepy",176,{pose:f=>{const g=f>88&&f<118;return{...SIT,...breathe(f),dx:g&&f%4<2?1:0,dy:-6*go(f,16,26)*
(1-go(f,156,168)),eye:g?"tight":f>126&&f<154?"shut":"open",hy:f>126&&f<154?4:0,e1:g?1:f>126&&f<154?.8:0,e2:g?1.2:f>126&&f<154?.9:0,beak:within(f,40,84)&&f%14<7?.4:0}},fx:(d,f)=>{const g=f>
88&&f<118,j=g&&f%4<2?1:0;if(scene(d,f,176,l=>{const C=["#a87440","#d09a5c","#ecc48c"];part(l,m=>{rect(m,17+j,38,35,17)},C,{n:2});for(const m of[-1,1])part(l,n=>poly(n,m<0?[[17+j,42],
[17+j,55],[7+j,57],[9+j,50]]:[[52+j,42],[52+j,55],[62+j,57],[60+j,50]]),REDS,{tidy:!1});word(l,22+j,44,"ROCKET",INK),rect(l,34+j,38,1,4,C[0])},34),g)for(let i=0;i<7;i++){const q=(f+
i*3)%12;ell(d,20+i*5+(i-3)*q*.7,56-q*.3,2.6-q*.15,2-q*.12,q<4?GOLD[1]:q<7?ORANGE[1]:"#b8b3cc")}["3","2","1"].forEach((n,i)=>saysAt(d,f,40+i*15,54+i*15,58,-4,n,-1)),f>128&&f<156&&zz(
d,f,52,8),saysAt(d,f,116,128,58,-4,"LATER",-1)}}),E("steal-zen","Nothing at all",176,{pose:f=>{const k=go(f,16,34)*(1-go(f,100,104)),z=go(f,106,114)*(1-go(f,162,175));return f>=104?
{...pose({...LIE,wrap:1,hy:7},z),eye:f<170?"shut":"calm",e1:.8*z,e2:z,sq:wave(f,2)>.3?1:0,by:0}:{...SIT,...breathe(f),...f>8?paws([24,50],[44,50],{}):{},eye:"shut",dy:-16*k+(k>.8?Math.
round(1.5*Math.sin(f/8)):0),hy:5*go(f,72,98),e1:.9*go(f,72,96),e2:go(f,78,98),noshadow:k>.4?1:0}},bg:(d,f)=>scene(d,f,176,l=>{part(l,m=>{rect(m,8,55,54,2)},["#8f4a6b","#c76a94","#e\
b9dc0"],{tidy:!1})},36),fx:(d,f)=>{saysAt(d,f,36,64,60,-11,"OMMM",-1),(f>82&&f<102||f>114&&f<160)&&zz(d,f,40,f<102?-2:26),dust(d,f-104,36,18)}}),E("steal-orchestra","From the first\
 ear",184,{pose:f=>{const p=f>26&&f<150,s=Math.sin(TAU*f/32),q=Math.sin(TAU*f/16),big=f>118&&f<150;return{...SIT,...breathe(f),eye:p?big?"tight":"shut":"calm",e1:p?.6+(big?1:.6)*s:
0,e2:p?.6-(big?1:.6)*q:0,...p?paws([14,38-6*q],[54,38+6*s],{}):{},hy:p?q:0,hx:p?1.5*s:0,fluff:big?.4:0}},bg:(d,f)=>{sunk(d,go(f,4,18)*(1-go(f,166,180)),28,l=>{[[-4,3],[65,1],[77,2]].
forEach(([x,k],i)=>{pup(l,x,55,f,{kind:k,shut:1,up:beat(f+i*4,16)})}),flat(l,WOOD,m=>{ell(m,-4,48,3,3.4),rect(m,-5,38,2,8)})})},held:(d,f,P)=>{if(f>18&&f<156){const[x,y]=palm(P,1);
line(d,x,y-1,x-7,y-9,WHITE)}},fx:(d,f)=>{f>28&&f<148&&notes(d,f,64,[[-10,24,0,"#ffd166"],[80,24,20,"#8be0da"],[68,14,40,"#f79bee"],[0,12,52,"#b496f5"]]),confetti(d,f,34,6,152)}}),E(
"steal-qblock","There is lunch in it",160,{pose:f=>{const j=arc(ramp(f,30,44)),n=f>66&&f<128;return{...SIT,...breathe(f),by:0,dy:-11*j,eye:j>.5?"tight":f>44&&f<62?"wide":n?"glad":"\
open",ny:f>8&&f<30||f>44&&f<62?-1:0,e1:j>.2?1.7:0,e2:j>.2?1.7:0,...n?paws([29,47],[39,47],{hy:2}):{},chew:n?chew(f):0,puff:n?1:0,tail:n?1.4*wave(f,3):0}},bg:(d,f)=>{const k=go(f,0,
14)*(1-go(f,142,158)),y=lerp(-40,-14,k)-4*bump(f,36,38,39,43);boxed(d,27,y,14,13,f>37?WOOD:GOLD),f<=37&&word(d,32,y+4,"?","#8a5a14");for(const[i,j]of[[1,1],[12,1],[1,11],[12,11]])rect(
d,27+i,y+j,1,1,f>37?WOOD[0]:"#8a5a14");if(f>38&&f<66){const t=ramp(f,40,66),q=go(f,38,46);ITEMS.noodles(d,34-26*t,lerp(-14,-18,q)+68*t*t-10*arc(t))}},fx:(d,f)=>{f>=66&&f<150&&sunk(
d,1-go(f,138,150),16,l=>ITEMS.noodles(l,f<72?8:22,f<72?54:55)),hits(d,f,37,34,2)}}),E("steal-wire","Karate, with one ear",88,{pose:f=>{const b=[24,40,56].reduce((n,a)=>n+bump(f,a-3,
a,a+2,a+7),0),w=[24,40,56].reduce((n,a)=>n+bump(f,a-11,a-6,a-4,a-1),0),k=bump(f,4,12,62,70),bow=bump(f,68,74,78,86);return{...breathe(f),a:2*k,hx:2*w-3*b,hy:k-w+3*b+7*bow,ha:4*w-8*
b,ny:bow,e2:-1*w+1.7*b+.6*bow,e1:.5*b+.6*bow,tail:f>62?1.6*wave(f,4):2*b,eye:b>.3?"tight":bow>.3?"shut":f>62?"glad":k>.5?"open":"calm",grin:k>.5&&b<.3?"flat":0}}});const SPIN=(l,x,f,on)=>{
flat(l,WOOD,m=>{line(m,x-10,56,x-8,51,1,2),line(m,x+6,56,x+4,51,1,2),rect(m,x-12,49,20,3),rect(m,x+4,45,2,5)});const a=on?f*.22:0,u=x-5,v=40;flat(l,WOOD,m=>{for(let i=0;i<40;i++){const b=i*
TAU/40;rect(m,u+8*Math.cos(b)-.5,v+8*Math.sin(b)-.5,2,2)}});for(let i=0;i<3;i++){const b=a+i*TAU/6,c=6.6*Math.cos(b),s=6.6*Math.sin(b);line(l,u-c,v-s,u+c,v+s,WOOD[2])}rect(l,u-1,v-
1,2,2,GOLD[1]),line(l,u,32,x+5,42,"#efe6ff"),flat(l,SILVER,m=>rect(m,x+6,44,7,1)),flat(l,LINEN,m=>ell(m,x+5,44.4,2.4,2.6))},BRIAR=[[[-12,58],[-14,44],[-6,34],[-10,20],[0,10],[12,9],
[24,4]],[[0,58],[6,50],[-2,42],[4,30],[-4,22],[6,14]],[[83,58],[84,45],[78,36],[82,22],[73,12],[60,9],[46,4]],[[73,58],[68,50],[76,42],[69,32],[76,24],[66,17]]],briar=(d,k,f)=>{if(k<=
0)return;const l=layer(),rose=[];BRIAR.forEach((p,n)=>{const L=(p.length-1)*k;flat(l,PINE,m=>{for(let t=0;t<L;t+=.06){const i=Math.min(p.length-2,Math.floor(t)),[x,y]=cat4(p[i-1]||
p[i],p[i],p[i+1],p[i+2]||p[i+1],t-i),r=Math.min(1.3,.5+(L-t)*.7);ell(m,x,y,r,r)}});for(let t=.5;t<L-.3;t+=.5){const i=Math.min(p.length-2,Math.floor(t)),[x,y]=cat4(p[i-1]||p[i],p[i],
p[i+1],p[i+2]||p[i+1],t-i),m=Math.round(t*2)%2?1:-1;Math.round(t*2)%3===0?rose.push([x+m,y,L-t]):Math.round(t*2)%3===1?(rect(l,x+2*m,y-1,1,1,INK),rect(l,x+3*m,y-2,1,1,INK)):flat(l,
[PINE[0],PINE[1],PINE[2]],q=>ell(q,x+3*m,y,2,1.4))}});for(const[x,y,a]of rose){const r=clamp(a/1.2);r<.3||(flat(l,ROSE,m=>ell(m,x,y,1+2*r,1+1.8*r)),r>.8&&(rect(l,x-1,y-1,2,1,ROSE[0]),
rect(l,x,y,2,1,ROSE[0])))}lower(d,l,0)},day=(d,f,a,b)=>{const k=ramp(f,a,b);if(k<=0||k>=1)return;const n=k*k*3,t=n%1,sun2=Math.floor(n)%2===0,x=lerp(6,70,t),y=6-14*arc(t),r=3.4*ease(
clamp(Math.min(t,1-t)/.22));r<.6||(flat(d,sun2?GOLD:["#b9b3dc","#efe9ff","#ffffff"],l=>ell(l,x,y,r,r)),!sun2&&r>3&&(rect(d,x,y-1,2,1,"#b9b3dc"),rect(d,x-2,y+1,1,1,"#b9b3dc")))};E("\
spindle","A hundred years",288,{reward:"tip",pose:f=>{const b=.5-.5*Math.cos(TAU*f/48),up=f>208&&f<246,T={hy:-4,hx:3,e1:-.6,e2:-.6,lx:-1,ly:1,l1x:-11,l1y:-9};return glide(f,[0,{}],
[16,{hx:-1,e1:-.4,e2:-.4,lx:-1}],[26,{hx:2,hy:-3,e1:-.5,e2:-.5,lx:-1,ly:1}],[36,T],[42,T],[45,{hx:6,hy:-4,e1:-1,e2:-1,fluff:1,eye:"wide",beak:1,l1x:-5,l1y:-8}],[58,{hx:2,hy:-1,eye:"\
wide",fluff:.6}],[70,{hx:0,hy:2,eye:"half",beak:1.4,e1:.5,e2:.6}],[82,{...LIE,eye:"shut",e1:.7,e2:.8}],[94,{...CURL,hy:9-Math.round(1.4*b),sq:b>.5?0:1,e1:.9,e2:1}],[208,{...CURL,hy:9-
Math.round(1.4*b),sq:b>.5?0:1,e1:.9,e2:1}],[214,{...CURL,hy:6,eye:"half",e1:.2,e2:.3}],[246,{...CURL,hy:6,eye:"half",e1:.2,e2:.3}],[254,{...CURL,hy:9,eye:"shut",e1:.9,e2:1}],[268,{
...CURL,hy:9,eye:"shut",e1:.9,e2:1}],[287,{}])},bg:(d,f)=>{sunk(d,go(f,0,14)*(1-go(f,84,98)),34,l=>SPIN(l,2,f,f<44)),day(d,f,104,206)},fx:(d,f)=>{if(f>44&&f<52)for(const[i,j]of[[-3,
-3],[0,-5],[3,-3]])rect(d,15+i,40+j-(f-44)/3,1,2,"#ffd166");briar(d,go(f,100,200)*(1-go(f,256,282)),f),f>96&&f<206&&snore(d,f,34,28),saysAt(d,f,216,246,6,14,"5 MIN...")}});const EXTRA={
pup,coat},fpsOf=id=>A[id].fps||16,ANIMS=Object.keys(A),inLen=id=>(A[id]?.item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!=="gone"?PULL:0)+(A[id]?.outro?.len||
0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y})=>{const s=clamp(-x*2.6,-1,1),up=clamp(-y,0,1),dn=clamp(y,0,1),q=s>=
-.2;P.face=lerp(P.face,s,k),P.ny=lerp(P.ny,2*dn-2*up,k),P.ha=lerp(P.ha,s*(6*up-5*dn),k),P.hx=lerp(P.hx,-2*s,k),P.hy=lerp(P.hy,2*dn-2*up,k),P.e1=lerp(P.e1,.35*Math.abs(s)-.4*up,k),P.
e2=lerp(P.e2,-.6*(1-dn),k),P.flop=lerp(P.flop,0,k),P.lx=lerp(P.lx,-s,k),P.ly=lerp(P.ly,y,k)};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};o.undo&&(f=total(
id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E2=a.outro?.len||0,end=S+I+L*n;if(f=Math.max(
0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part2=a.intro,g=f-S):f<end?g=f-S-I:f<end+E2?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E2+1)/PULL)):g=f-S-I-E2,phase==="loop"){
if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,trail(part2,g,o,part2===a&&!a.once)),part2===a.outro&&E2&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)
P[key]=lerp(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)
P[key]=lerp(REST[key],q[key],m);P.eye=void 0,it=pull(a,k,P)}P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm");const T=end+E2+S;if(a.stays&&!o.loose){for(let[
u,v]of a.stays)if(u<0&&(u+=T,v+=T),f>u&&f<v){const[p,q]=[u,v].map(t=>poseAt(id,t,{...o,undo:0,inHand:0,gaze:null,loose:1}));for(const key of["hx","hy","ha","a","by"])P[key]=lerp(p[key],
q[key],ease((f-u)/(v-u)))}}P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.pose(a.once||part2!==a?Math.max(0,g-2):
(g-2+L)%L,o)}:P;return P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),P._={id,g,f,phase,it,k,part:part2,age:f-S,left:total(
id,n)-1-f},P}const HANDED=["harp","harp-wait","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.
steady||a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*104,end=7904;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip&&
still(()=>grip(l)),l};function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(a,P,o),props=fn=>{if(size>=1)return fn(
d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const what=phase==="out"&&a.back||a.item,thing=it?.size?l=>still(()=>{const[x,y]=tip(P),
h=m=>hold(m,what,Math.round(x),Math.round(y)+1,1-it.held,it.x,it.y);it.k<.7?into(l,holdOf(what).h*(1-go(it.k,.46,.6)),lerp(49,58,go(it.k,.58,.7)),h):h(l)}):null,him=(l,w)=>figure(l,
P,{...o,...now&&q.dress?q.dress(g,o):null,f,held:now&&q.held&&!o.nohold?l2=>still(()=>q.held(l2,g,P,o)):thing,onHead:now&&q.onHead&&!o.nohold?l2=>q.onHead(l2,g,P,o):null,wear:now&&
q.neck?l2=>q.neck(l2,g,P,o):null,grip:now?q.grip:null,behind:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),own2=layer();P.zoom<1?grow(own2,P.zoom,SHADE+P.dx,43+P.dy,him):him(own2),own2.forEach(
(c,i)=>{c&&(d[i]=c)}),now&&q.fx&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx+(P.sx||0),Math.max(5,WIDE+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.
post&&!o.nopost?q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under=layer(),
over=layer();if(phase==="loop")q.bg?.(under,g,P,o),q.fx?.(over,g,P,o);else if(it&&it.size!==0){const[x,y]=tip(P);hold(over,phase==="out"&&a.back||a.item,Math.round(x),Math.round(y)+
1,1-it.held,it.x,it.y)}if(phase==="loop"&&q.post){const p={...P},was=render(p,{...o,nopost:1});q.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over[i]=c)})}return[under,over]},
OWN={tunes:"headphones",feather:"quill"},getsOwn=(d,P,o,e)=>{if(e<=0)return;const full=render(P,{...o,steady:1}),bare=render(P,{...o,steady:1,nohold:1}),own2=full.map((c,i)=>c!==bare[i]?
c:null),over=e<.5,[u,v]=over?[0,lerp(0,-15,e*2)]:[0,lerp(-15,0,e*2-1)],hides=over;for(let i=0;i<own2.length;i++)if(own2[i]){const a=i%104+Math.round(u),b=(i/104|0)+Math.round(v),n=b*
104+a;a>=0&&a<104&&b>=0&&b<80&&!(hides&&d[n])&&(d[n]=own2[i])}},draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(104,
80);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.
data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){this.canvas=canvas,canvas.width=104,canvas.height=80,this.opts=
opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.t0=performance.now(),this.last=-1,this.o={},this.end=null,this.
blend=0;const tick=now=>{this.raf=requestAnimationFrame(tick),this.step(now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){if(!A[id])throw new Error("No animation called "+id);
this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.
id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){
this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],
len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&(end(!0),this.end||this.last===-1))return;f=a.once?len-1:
f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?
Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),
P[k]=lerp(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,l[0],n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.
rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const frame=(id,f,o={})=>{const was=o.from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=
o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/TAU)*TAU),P[key]=lerp(v,P[key],e)}}const last=was?.
P?._.id,stays=HANDED.includes(last)&&HANDED.includes(id),out=k<1&&OWN[last]&&OWN[last]!==OWN[id],in_=k<1&&OWN[id]&&OWN[last]!==OWN[id],d=render(P,{...o,...k<1&&last!==id&&!stays&&{
coming:k},...(in_||out)&&{nohold:1}});return k<1&&last!==id&&(was.P._.left>5||A[last].keep&&!stays)&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],1-k,!0),pieces(d,was.rest[1],
1-k)),out&&getsOwn(d,{...was.P,...Object.fromEntries(Object.keys(REST).map(key=>[key,P[key]])),_:was.P._},was.o,1-ease(k)),in_&&getsOwn(d,P,o,ease(k)),d.P=P,d.o=o,d}finally{MIRROR=
!1,ROOM=null}},crop=fn=>{const l=layer();fn(l);let x0=104,y0=80,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%104,y=i/104|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,
y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*104+x]);return{w:Math.max(0,x1-x0+1),h:Math.max(0,y1-y0+1),px,x0,y0}},picture=(w,h,fn)=>{
const l=layer();fn(l);const px=[],a=16-(w>>1),b=20-h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*104+x+a]:null);return{w,h,px}};for(const k in ITEMS){const fn=ITEMS[k];
ITEMS[k]=Object.assign((d,x,y,...a)=>planted(x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}const HOLDS={"cobble mug":[.5,.35],radio:[.6,.3],umbrella:[.5,1,-1],pinwheel:[.5,1,-1],marsh:[.5,1,-1],
balloon:[.5,1],bottle:[1,.5],usb:[1,.5],plug:[1,.5],paperplane:[1,.5],leaf:[1,.5],lily:[1,.7],cactus:[1,.75],plant:[1,.75],weight:[.5,.4],feather:[1,0],camera:[.7,0],level:[.7,0]},
held={},holdOf=id=>{const n=id+MIRROR+(id==="fluff"?coat(LOOK)[1]:""),f=ITEMS[id];return held[n]?.f===f?held[n]:held[n]={...(()=>{const pic=crop(l=>ITEMS[id](l,30,50)),own2=ITEMS[id].
grip,[x,y,turn=0]=HOLDS[id]||HOLDS[id.split(" ").pop()]||[.5,0];return own2?{...pic,turn:0,x:46+own2[0]-pic.x0,y:70+own2[1]-pic.y0}:{...pic,turn,x:Math.round(x*(pic.w-1)),y:Math.round(
y*(pic.h-1))}})(),f}},hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(lerp(fx-(p.w>>1)+p.x,x,k)),gy=Math.round(Math.min(lerp(fy-p.h+1+p.y,y,k),
55-(p.turn&&k?0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=Math.round(u*c+v*s)+p.x,j=Math.round(v*
c-u*s)+p.y,q=i>=0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={as,turned:inFrame,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,lerp,ease,
clamp,wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&
put(d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-
5,WHITE);else{const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{
name:A[k].name,group:A[k].group,once:!!A[k].once,...A[k].reward&&{reward:A[k].reward}}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],
fpsOf,A,ANIMS,ITEMS,W:104,H:80,OX:16,OY:20,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone=fn=>{const l=layer();return still(
()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone(l=>{const[x,y]=tip(P);hold(l,phase==="out"&&a.back||a.item,Math.round(x),Math.round(y)+1,1-it.held,it.x,it.y)})]:[]:["bg",
"mid","held","fx"].filter(k=>q[k]).map(k=>alone(l=>q[k](l,g,P,o)))},seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E2=I+a.len;return[S,I,E2,E2+(a.outro?.len||0)]},layer,
paint,Mascot,kit:kit2,tailor};typeof module<"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const smooth=t=>t*t*(3-2*t),SCENES={wall:async s=>{
const p=s.pet;p.dir=s.wall,await s.play("dizzy"),s.say("The wall is louder than it looks.",3e3),await s.play("listen"),s.say("There is somebody typing behind it.",2800),await s.play(
"greet")},space:async s=>{s.say("Nobody can hear you up there. Not even me.",3600),await s.play("dizzy"),await s.play("shake"),s.say("I have never slept so well.",3e3),await s.play(
"yawn")}},MISHAP=async s=>{const p=s.pet,u=s.u;s.sound("wind"),await s.play("ears"),s.set("leap"),s.say("Oh. Not again.",1500),await s.soar("glide",{up:86,along:70,ms:2600}),s.say(
"Big ears. No brakes.",1900);const x0=p.x,y0=p.y;await s.carry(2100,t=>{p.x=x0+9*u*Math.sin(t*9),p.y=y0+5*u*Math.sin(t*12)*smooth(Math.min(1,t*3))}),s.sound("sneeze"),s.set("fall"),
await s.descend(null,{fast:190}),s.sound("thump"),s.burst(p.x,p.y,["#f3cf86","#ffe9b8","#d9a85a"],12,34,2*u),await s.play("land"),s.say("I fold them up now.",2600),await s.play("ga\
veup")},own=PIXEL_MASCOTS.noodle,{kit,COLOURS:FURS,FLOOR:GROUND,OX:LEFT,OY:TOP,FPS:RATE,A:ANIM}=own,WARM=["beanie","scarf","earmuffs","santa","duvet","reindeer"],LOOKS=own.SLOTS,KIDS=[
"sand","snow","red","ash","coal"];Object.assign(own,{about:"Our take on ComfyUI: a fennec who is about to lie down",basedOn:{what:"ComfyUI, and on the fennec its users are fond of",
owner:"Comfy Org"},feet:{x:38+LEFT,y:GROUND+1+TOP},body:{seat:5,w:46,h:40,over:8,reach:30,back:18},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>kit.frame(id,f,o),intro:kit.
introOf,outro:kit.outroOf,undo:!0,stands:id=>ANIM[id]?.at&&38-ANIM[id].at[0],fps:id=>ANIM[id]?.fps||RATE,gaze:{speed:4,patience:14},peeks:.2,states:{idle:["idle","idle","doze","ear\
s","tailrest","queue"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","drink","shake","yawn","unfinished","wire","gaveup","chase","scratch","fly",
"plump","listen","sneeze","dig","develop","stack","sunbath","shadows","skid"],snowy:["flakes","snowfox","muff"],thinking:["think","pace","ponder"],writing:["work","rush","scribe","\
boxes"],tool:["read","connect","mend","sift"],subagents:["tailrest","connect","boxes"],calling:["wave"],thanks:["proud"],compacting:["load","pack"],waiting:["wave","ask","knock","r\
ing","sign"],done:["party","dance","proud","drop"],failed:["red","sorry","dizzy","faint","tangle","bonk"],asleep:["sleep","sit","belly","chew"],waking:["wake","stretch","snooze"],tap:[
"hearts","nuzzle","paw"],tickle:["tickle","hide"],hungry:["hungry","tummy","plate","beg"],full:["full"],kick:["shake"],growing:["grow"],hello:["greet","wave"],coin:["coin"],meet:["\
greet","who"],give:["give"],take:["take"],drag:["drag"],shaken:["shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["harp"],listen:["tunes"],nod:["nod"],mind:["mind"],types:[
"types"],well:["well"],ready:["harp-wait"],scared:["scared"],slip:["slip"],sing:["sing"],dine:["dine"],homage:["homage"],faint:["ko"],revive:["getup"],unmoved:["barrier"],block:["b\
arrier"],snubbed:["spat"],leap:["leap"],party:["cheer"],hero:["hero"]},glide:[18,56],pace:{id:"pace",speed:ANIM.pace.speed},moves:Object.fromEntries([["walk"],["run"],["flee",{hidden:!0}],
["carry"],["sneak"],["sleepwalk",{level:2}],["skate",{wear:WARM,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),mishap:{odds:.05,level:2,play:MISHAP},cuts:{play:"\
steal-wire",bites:[24,40,56],at:[33,35],word:"CHOP",tell:"yawn"},pranks:{wiring:5,pillow:5,overhear:4},insulated:!0,foods:[{id:"date",name:"Date",eat:"eat"},{id:"noodles",name:"Noo\
dles",eat:"eat-noodles"},{id:"pancake",name:"Pancakes",eat:"eat-pancake"},{id:"cricket",name:"Cricket",eat:"eat-cricket"},{id:"melon",name:"Melon",eat:"eat-melon"},{id:"popcorn",name:"\
Popcorn",eat:"eat-popcorn",rarity:"common"},{id:"pear",name:"Prickly pear",eat:"eat-pear",rarity:"uncommon"}],things:[{id:"musicbox",name:"Music box",use:"lullaby",quick:!0},{id:"j\
igsaw",name:"Jigsaw piece",use:"puzzle",quick:!0},{id:"tome",name:"Bedtime story",use:"story",quick:!0,says:!0},{id:"spool",name:"Spool of wire",use:"knit",quick:!0},{id:"bucket",name:"\
Bucket of sand",use:"castle",quick:!0},{id:"dice",name:"Lucky number",use:"seed",quick:!0},{id:"harp",name:"Harp",use:"harp",quick:!0},{id:"ball",name:"Ball",use:"ball",quick:!0},{
id:"clock",name:"Alarm clock",use:"snooze",quick:!0},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"egg",name:"An egg",gives:"friend"}],thing:id=>kit.crop(l=>kit.ITEMS[id](
l,30,50)),spot:{kind:"wires",sits:["sleep","plump","doze"],leads:["plump"],unpacks:{in:"nest",out:"unnest"},name:"A nest of wires",moved:["Mind the plug.","I was nearly asleep.","I\
t is still loading."]},games:{hand:"stays",glad:"party",bite:[16,10,14]},wish:{act:"harp",pic:"harp-10"},copies:{"rollo:rocket":"steal-rocket","bruno:zen":"steal-zen","moby:orchest\
ra":"steal-orchestra","brick:qblock":"steal-qblock"},costume:"hero",wear:[{id:"plain",name:"Just ears"},{id:"court",name:"Snoozing Beauty",rarity:"legendary",reward:"tip"},{id:"pil\
low",name:"Travel pillow",rarity:"common"},{id:"bow",name:"Bow",rarity:"common"},{id:"bandana",name:"Bandana",rarity:"common"},{id:"bell",name:"Bell",rarity:"common"},{id:"phones",
name:"Headphones",rarity:"common"},{id:"ticket",name:"Number 407",rarity:"common"},{id:"wires",name:"Wires",rarity:"uncommon"},{id:"scarf",name:"Scarf",rarity:"common",season:"wint\
er"},{id:"locket",name:"Heart locket",rarity:"uncommon",season:"valentine"},{id:"lei",name:"Flower chain",rarity:"uncommon",season:"summer"},{id:"nightcap",name:"Nightcap",rarity:"\
common"},{id:"sleepmask",name:"Sleep mask",rarity:"common"},{id:"bowl",name:"Noodle bowl",rarity:"uncommon"},{id:"fez",name:"Fez",rarity:"uncommon"},{id:"chef",name:"Chef's hat",rarity:"\
uncommon"},{id:"goggles",name:"Sand goggles",rarity:"uncommon"},{id:"loader",name:"Still loading",rarity:"rare"},{id:"crown",name:"Crown",rarity:"rare"},{id:"beanie",name:"Woolly h\
at",rarity:"common",season:"winter"},{id:"earmuffs",name:"Earmuffs, extra large",rarity:"uncommon",season:"winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",
auto:!1},{id:"party",name:"Party hat",rarity:"common",season:"newyear"},{id:"hearts",name:"Hearts on springs",rarity:"uncommon",season:"valentine"},{id:"wreath",name:"Flowers",rarity:"\
uncommon",season:"spring"},{id:"bunny",name:"Even more ears",rarity:"uncommon",season:"easter"},{id:"pith",name:"Desert hat",rarity:"uncommon",season:"summer"},{id:"leaf",name:"A l\
eaf",rarity:"uncommon",season:"autumn"},{id:"witch",name:"Witch hat",rarity:"uncommon",season:"halloween"},{id:"cake",name:"Cake with ears",rarity:"epic",season:"newyear"},{id:"ros\
e",name:"Rose",rarity:"epic",season:"valentine"},{id:"sunflower",name:"Sunflower",rarity:"epic",season:"spring"},{id:"chick",name:"Chick",rarity:"epic",season:"easter"},{id:"cactus",
name:"Cactus",rarity:"epic",season:"summer"},{id:"scarecrow",name:"Scarecrow",rarity:"epic",season:"autumn"},{id:"bat",name:"Bat, no changes needed",rarity:"epic",season:"halloween"},
{id:"reindeer",name:"Reindeer",rarity:"legendary",season:"christmas"},{id:"duvet",name:"Not getting up",rarity:"legendary"},{id:"pyjamas",name:"Pyjamas",rarity:"epic"},{id:"noise",
name:"Step one of twenty",rarity:"legendary"},{id:"node",name:"A box with wires",rarity:"legendary"},{id:"sushi",name:"Sushi",rarity:"epic"},{id:"dino",name:"Dinosaur",rarity:"epic"},
{id:"pharaoh",name:"Pharaoh",rarity:"legendary"},{id:"hero",name:"The Ears Without Fear",rarity:"legendary"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[
{id:"sand",name:"Sand"},{id:"snow",name:"Snow",rarity:"common"},{id:"red",name:"Red fox",rarity:"common"},{id:"ash",name:"Ash",rarity:"common"},{id:"coal",name:"Coal",rarity:"uncom\
mon"},{id:"galaxy",name:"Galaxy in a bottle",rarity:"epic"},{id:"undecoded",name:"Not decoded yet",rarity:"epic"}].map(c=>({swatch:FURS[c.id].F[1],...c})),hands:{items:kit.ITEMS,rect:kit.
rect,at:[-1,-4]},mouth:[16,15],swim:{id:"walk",deep:14,say:"I fell asleep in the bath again."},watches:{notice:["ears","I heard that."],warn:["listen","Something is coming!"],ouch:[
"scared","That was loud."],blame:["spat","I was asleep."],gotcha:["well","I heard you coming."],laugh:["tickle"]},onlooker:{wakes:1.3,nosy:.3,shy:.5,own:["yawn","doze","scratch"]},
stages:{mirage:{scene:"dunes",up:[0,14],down:[158,174]},prince:{scene:"wheat",up:[0,14],down:[158,174]},signal:{scene:"dishes",up:[2,18],down:[158,174]},nine:{scene:"maples",up:[0,
14],down:[158,174]},horse:{scene:"moonland",up:[2,18],down:[156,172]},anubis:{scene:"temple",up:[0,14],down:[166,182]},telemark:{scene:"piste",up:[0,14],down:[158,174]}},crowd:{alarm:"\
scared",pin:"laugh",twin:"laugh",theremin:"dance",say:"laugh",anubis:"scared",sandman:"laugh",count:"laugh",horse:"laugh",harvest:"dance"},shake:{bits:dress=>{const c=FURS[dress?.colour]||
FURS.sand;return[c.F[1],c.F[2],"#ffe9b8"]},after:"shake"},slots:LOOKS,dress:(outfit,colour)=>({outfit,colour}),secrets:[{id:"prince",name:"Tame me",hint:"A small prince met one lik\
e him, and was told a secret"},{id:"grapes",name:"Sour, probably",hint:"There is an old fable about somebody who couldn't reach"},{id:"genie",name:"Three wishes",hint:"Rub it. He o\
nly ever wants one thing"},{id:"feather",name:"It has to be the feather",hint:"An elephant with ears like that once held one"},{id:"signal",name:"Is this thing on?",hint:"In 1977 s\
omething was heard for 72 seconds"},{id:"mirage",name:"There was water",hint:"It gets very hot where he comes from"},{id:"harvest",name:"A good year for it",hint:"It was on televis\
ion on the first of April, in 1957"},{id:"count",name:"Count them again",hint:"Pictures made by a computer used to have this trouble with hands"},{id:"plug",name:"What was that one\
 for?",hint:"There is one wire too many. He is quite sure"},{id:"armchair",name:"In the shape of an avocado",hint:"One of the first things anybody asked a computer to draw"},{id:"h\
orse",name:"A photo of an astronaut",hint:"On what, though?"},{id:"sandman",name:"You are early",hint:"Somebody comes by every evening, with a sack"},{id:"dream",name:"One level do\
wn",hint:"He dreams that he is asleep"},{id:"nine",name:"Nine of them",hint:"In Japan a fox gets another one every hundred years"},{id:"twin",name:"Two is enough to fly",hint:"He i\
s somebody's best friend, and never as fast"},{id:"globe",name:"Once round, before bed",hint:"A fox on a ball. You may have seen that before"},{id:"say",name:"And what do you say?",
hint:"The cow goes moo. Everybody knows that one"},{id:"tomb",name:"A cousin of the family",hint:"Somebody with the same ears was put away three thousand years ago"},{id:"alarm",name:"\
Five more minutes",hint:"It is seven o'clock"},{id:"pin",name:"You could hear it drop",hint:"It has to be very, very quiet"},{id:"theremin",name:"Without touching it",hint:"It is a\
n instrument, and nobody lays a hand on it"},{id:"hourglass",name:"It is only sand",hint:"He would be on time, if he weren't so comfortable"},{id:"anubis",name:"He sat for that one",
hint:"By the door of a temple there is always somebody lying about"},{id:"wall",name:"It is louder than it looks",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.
wall},{id:"space",name:"Not a sound",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"flake",name:"It landed on an ear",hint:"He needs something warm t\
o wear, and a moment",wear:WARM},{id:"snowglobe",name:"A very small winter",hint:"Something warm to wear. And then somebody shakes it",wear:WARM},{id:"telemark",name:"With both ear\
s",hint:"Dress him for the snow, and look up",wear:WARM},{id:"spindle",name:"A hundred years",hint:"Do not touch the needle",wear:["court"],reward:"tip"}],achievements:[{id:"noodle\
s-10",name:"He was named after it",how:"Feed him noodles 10 times",when:{count:"feed:noodles",of:10}},{id:"clock-5",name:"He will hold it against you",how:"Give him an alarm clock \
5 times",when:{count:"item:clock",of:5}},{id:"wires-10",name:"It was only a wire",how:"See him catch 10 wires",when:{count:"anim:wire",of:10}},{id:"harp-10",name:"Forty-seven strin\
gs",how:"Have him play the harp 10 times",when:{count:"anim:harp",of:10}},{id:"thrown",name:"What a noise",how:"Throw him into the wall and into space",when:{secretsOf:["wall","spa\
ce"]}},{id:"prompts",name:"Somebody typed it",how:"See the armchair, the astronaut and the wrong number of ears",when:{secretsOf:["armchair","horse","count"]}},{id:"hats",name:"It \
doesn't fit over the ears",how:"Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}},{id:"furs",name:"Another seed",how:"Try on all of his colours",when:{each:Object.keys(FURS).
map(c=>"colour:"+c)}}],post:["Here. I kept it warm for you.","It is under your pillow. It was under mine."],sayings:["I got to page two. It was a very good page two.","It is about \
somebody who can't sleep. I don't understand it.","The best part is the end. So I am told.","A quiet book. I could still hear it.","I used it as a pillow. Very moving.","Everybody \
lives happily ever after, lying down."],little:{names:KIDS,w:28,h:26,feet:{x:14,y:25},gap:22,scale:1,speed:24,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir}={})=>({
...kit.picture(28,26,l=>{const air=state==="jumping",glad=state==="happy"||state==="done";kit.pup(l,1,0-(state==="happy"?Math.round(3*Math.abs(Math.sin(f/3))):0),f,{kind:i%5,walk:state===
"walking"||air,open:glad&&f%12<7,up:glad?2:0,wag:glad,shut:state==="resting"&&f%48>30}),state==="working"&&kit.task(l,i,-9,0,f)}),flip:dir>0})}}),PIXEL_MASCOTS.noodle.acts=[{id:"ha\
rp",name:"Play the harp",play:async s=>{const p=s.pet,l=s.invite();for(const g of l)g.do(async x=>{x.dir=x.x<p.x?1:-1,x.loop(x.pick("listen")),await x.wait(7e3),await x.act("party")},
14e3);s.set("harp"),await s.wait(7800),await s.play("dance")}},{id:"wire",name:"Catch a wire",play:"wire"},{id:"dig",name:"Dig a hole",play:"dig"},{id:"unfinished",name:"Show us yo\
ur tail",play:"unfinished"},{id:"castle",name:"Build a castle",play:"castle"},{id:"drop",name:"Take a nap",play:async s=>{await s.play("drop"),s.set("sleep"),await s.wait(5200),await s.
play("wake"),s.say("That was a good one.",2200),await s.play("stretch")}},{id:"wiring",name:"Connect everybody",play:async s=>{await s.prank("wiring")||await s.play("mend")}},{id:"\
pillow",name:"Share the pillow",play:async s=>{await s.prank("pillow")||await s.play("plump")}},{id:"overhear",name:"Listen to somebody",play:async s=>{await s.prank("overhear")||await s.
play("listen")}}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),SMALL=[[820,260,1],[1900,420,.4],[3300,700,.14]],WIDE=[[1150,380,1],[2300,520,.6],[3900,800,.2]],mew=(k,at,d,lo,hi,end=lo,{
mouth=SMALL,g=1,air=.05}={})=>[k.chip(at,d,[[0,lo],[.35,hi],[1,end]],{w:k.throat(hi,mouth,.3),vib:d>.3?[6.5,.25]:[0,0],env:[[0,.25],[.18,1],[.7,.75],[1,0]],g}),k.chip(at,d,4200,{w:"\
noise",env:k.FADE,g:air})],words=(k,l,loud=.55)=>k.mix(l.map(([at,d,...f])=>mew(k,at,d,...f)),{loud,echo:[.08,.12]}),breath=(k,at,d,a,b,g=1)=>k.chip(at,d,[[0,a],[1,b]],{w:"noise",env:k.
SWELL,g}),tail={6:"nose",12:"rustle"},meal={8:"munch",16:"chew",36:"munch",44:"chew",64:"munch",72:"chew",90:"glad"};PIXEL_MASCOTS.noodle.sounds={hello:"hello",calls:["oh","squeal"],
little:"yap",mouth:{oh:[[0,.2,.6]],squeal:[[0,.5,.9]],yawn:[[0,1.05,1]],howl:[[0,.9,.7]]},tone:71,sing:(k,n,d)=>k.chip(0,d,[[0,k.note(n)*.96],[Math.min(.4,.06/d),k.note(n)],[1,k.note(
n)]],{w:k.throat(k.note(n),SMALL,.35),vib:[5.6,.25],env:k.sung(d)}),make:{hello:k=>words(k,[[0,.1,440,494],[.12,.24,587,880,784]],.6),hm:k=>words(k,[[0,.22,494,554,466]],.4),what:k=>words(
k,[[0,.26,523,587,988]],.5),glad:k=>words(k,[[0,.09,659,784],[.12,.09,784,988],[.25,.22,988,1319,1047]],.5),sorry:k=>words(k,[[0,.22,784,740,587],[.27,.4,622,587,392]],.45),oh:k=>k.
mix(mew(k,0,.2,659,1175,784,{mouth:WIDE}),{loud:.55,echo:[.07,.12]}),squeal:k=>k.mix([mew(k,0,.5,988,1760,1175,{mouth:WIDE,air:.1}),k.chip(.05,.4,[[0,1976],[.4,2349],[1,1568]],{w:k.
TRI,vib:[11,.6],env:k.SWELL,g:.3})],{loud:.5,echo:[.09,.15]}),yawn:k=>k.mix([mew(k,0,.95,587,1047,330,{mouth:WIDE,air:.12}),mew(k,.93,.12,659,988,880,{g:.6})],{loud:.48,echo:[.1,.15]}),
howl:k=>k.mix(mew(k,0,.9,523,880,698,{mouth:WIDE}),{loud:.5,echo:[.16,.3]}),purr:k=>k.mix(Array.from({length:13},(_,i)=>k.chip(i*.062,.045,210+26*Math.sin(i/2),{w:k.throat(220,SMALL,
.5),env:k.SWELL,g:.6+.4*Math.sin(i/12*Math.PI)})),{loud:.4}),sigh:k=>k.mix([breath(k,0,.4,3200,1100),k.chip(.04,.3,[[0,523],[1,330]],{w:k.TRI,env:k.SWELL,g:.3})],{loud:.35}),nose:k=>k.
mix([breath(k,0,.06,3400,5200),breath(k,.1,.06,3600,5600)],{loud:.3}),fluff:k=>k.mix([breath(k,0,.12,900,2300),breath(k,.08,.14,2100,1300,.6)],{loud:.4}),roll:k=>k.mix(Array.from({
length:8},(_,i)=>k.chip(i*.07+i%3*.012,.03,1500+i%3*420,{w:k.TRI,env:k.DOWN,g:.8})),{loud:.4}),sneeze:k=>k.mix([mew(k,0,.16,784,1175),k.chip(.2,.16,[[0,7200],[1,2100]],{w:"noise",env:k.
DOWN,g:1.1}),mew(k,.2,.12,1397,1760,988)],{loud:.55}),chew:k=>k.mix([0,.13,.26].map((t,i)=>k.chip(t,.05,1900-i*260,{w:"noise",env:k.SWELL,g:.8})),{loud:.32}),munch:k=>k.mix([k.chip(
0,.04,3600,{w:"noise",env:k.DOWN}),k.chip(.05,.05,2300,{w:"noise",env:k.DOWN,g:.7}),k.chip(0,.05,330,{w:k.TRI,env:k.DOWN,g:.8})],{loud:.42}),noodle:k=>k.mix([k.chip(0,.5,[[0,700],[
.8,2100],[1,3e3]],{w:"noise",env:k.SWELL}),k.chip(0,.5,[[0,330],[.85,740],[1,1175]],{w:k.TRI,vib:[11,.7],env:k.SWELL,g:.55}),k.chip(.5,.04,1900,{w:k.TRI,env:k.DOWN,g:.8})],{loud:.45}),
noise:k=>k.mix(Array.from({length:9},(_,i)=>k.chip(i*.05,.035,1200+i*7%5*1100,{w:"noise",env:k.DOWN,g:.7})),{loud:.3}),yap:k=>k.mix(mew(k,0,.09,1175,1568,1319),{loud:.4}),harp:k=>k.
mix([0,4,7,12,16,19].map((n,i)=>k.chip(i*.07,.6,k.note(64+n),{w:k.TRI,env:k.FADE,g:1-i*.08})),{loud:.42,echo:[.12,.2]}),plug:k=>k.mix([k.chip(0,.04,2400,{w:"noise",env:k.DOWN}),k.chip(
.02,.07,[[0,330],[1,196]],{w:k.TRI,env:k.DOWN})],{loud:.45}),ring:k=>k.mix(Array.from({length:10},(_,i)=>k.chip(i*.05,.06,i%2?1568:1976,{duty:.5,env:k.DOWN,g:.7})),{loud:.4}),burp:k=>k.
mix([k.chip(0,.22,[[0,220],[.4,294],[1,165]],{w:k.throat(262,SMALL,.5),vib:[13,.35],env:k.SWELL}),k.chip(0,.2,1500,{w:"noise",env:k.SWELL,g:.15})],{loud:.45}),pin:k=>k.mix([[0,3136],
[0,4699],[.09,3136],[.15,3136]].map(([t,f],i)=>k.chip(t,i>1?.12:.5,f,{w:k.TRI,env:k.FADE,g:i>1?.4:1})),{loud:.4,echo:[.11,.3]}),theremin:k=>k.mix([k.chip(0,2.4,[[0,440],[.2,659],[.45,
523],[.7,880],[.85,740],[1,659]],{w:k.TRI,vib:[6,.5],env:k.SWELL})],{loud:.4,echo:[.18,.3]})},cues:{shake:{8:"rustle",16:"flap",24:"flap",40:"rustle"},yawn:{12:"yawn"},unfinished:{
16:"noise",44:"what",88:"noise",104:"glad"},wire:{12:"nose",38:"hop",53:"thump",66:"glad",105:"whoosh",110:"what"},gaveup:{10:"slide",54:"sigh",60:"hop",88:"sigh",98:"glad"},chase:{
4:"what",14:"glad",28:"glad",42:"glad",64:"munch",76:"what"},scratch:{14:"rustle",26:"rustle",38:"rustle",50:"rustle",62:"purr"},fly:{4:"buzz",44:"flap",80:"flap",122:"munch",133:"\
hm"},plump:{26:"fluff",38:"fluff",50:"fluff",62:"fluff",88:"sigh"},listen:{48:"hm",88:"what",98:"glad"},sneeze:{6:"nose",14:"nose",27:"sneeze",48:"what"},harp:{0:"part"},nest:{4:"c\
rumble",18:"crumble",32:"crumble",46:"crumble",60:"crumble",74:"crumble",90:"glad"},unnest:{96:"glad"},dig:{10:"crumble",24:"crumble",38:"crumble",52:"crumble",66:"crumble",86:"gla\
d"},castle:{15:"knock",35:"knock",55:"knock",72:"rustle",102:"glad"},stack:{12:"knock",38:"knock",64:"knock",94:"oh",124:"clatter",150:"sigh"},lullaby:{0:"musicbox"},seed:{20:"roll",
48:"knock",68:"glad"},tunes:{0:"lofi"},well:{4:"hm"},call:{14:"horn",56:"yap",64:"yap",72:"yap"},thanks:{14:"yap",24:"yap",40:"purr",80:"glad"},wave:{6:"hello"},ask:{10:"what",58:"\
hm"},knock:again([8,16,24],"knock"),ring:{0:"bell",8:"bell",32:"bell",40:"bell",52:"hm"},sign:{6:"rustle",44:"sigh"},party:{5:"hop",20:"thump",37:"hop",40:"glad",52:"thump"},dance:{
2:"bossa"},cheer:{33:"hop",36:"glad",45:"thump"},proud:{6:"glad",40:"camera"},drop:{3:"glad",21:"fluff",36:"snooze"},red:{16:"buzz",20:"oh",44:"hm"},sorry:{10:"sorry",58:"sorry"},dizzy:{
0:"what"},faint:{6:"oh",23:"fluff",88:"what"},tangle:{22:"creak",34:"creak",52:"sorry"},wake:{8:"hm",34:"sigh",46:"yawn"},stretch:{10:"creak",18:"yawn",46:"creak"},snooze:{5:"ring",
18:"ring",34:"knock",48:"snooze",98:"sigh"},hearts:{6:"purr",26:"glad"},nuzzle:{12:"purr",34:"purr"},paw:{14:"glad",46:"purr"},tickle:{2:"giggle",26:"giggle"},hide:{6:"rustle",50:"\
what",70:"rustle",100:"glad"},drag:{10:"hm"},fall:{0:"squeal"},land:{1:"thump",10:"flap",32:"hm"},shaken:again([0,12],"flap"),woozy:{6:"sorry",56:"sigh"},run:{2:"oh"},flee:{2:"sque\
al"},jump:{8:"hop",26:"thump",38:"glad"},leap:{6:"hop",10:"whoosh"},skid:{0:"slide",18:"flap",42:"sigh"},give:{17:"thump",34:"glad"},take:{16:"nose",34:"glad"},coin:{7:"fluff",15:"\
fluff",30:"coin",38:"what",66:"nose",78:"glad"},...Object.fromEntries(["eat","eat-pancake","eat-melon","eat-popcorn"].map(a=>[a,meal])),"eat-noodles":{9:"noodle",30:"chew",45:"nood\
le",66:"chew",81:"noodle",104:"chew",118:"glad"},"eat-cricket":{12:"nose",26:"cricket",54:"hop",62:"munch",72:"chew",84:"chew",94:"glad"},"eat-pear":{6:"nose",12:"squeal",29:"flap",
37:"flap",53:"whoosh",82:"munch",88:"chew",106:"munch",114:"chew",128:"glad"},drink:{12:"slurp",28:"slurp",44:"slurp",60:"slurp",80:"drip",88:"glad"},tummy:{8:"tummy",38:"what"},hungry:{
24:"nose",38:"nose",52:"nose",66:"sorry"},plate:{10:"slurp",26:"slurp",42:"slurp",60:"sorry"},beg:{8:"sorry",56:"what"},full:{2:"glad",27:"burp",48:"purr"},ball:{26:"flap",50:"flap",
74:"flap",96:"glad"},grow:{6:"levelup",24:"glad"},sing:again([1,33],"howl"),scared:{1:"squeal"},ko:{1:"oh",11:"thump",26:"sigh"},getup:{12:"hop",22:"thump",30:"flap"},hero:{4:"fanf\
are",24:"heroic"},slip:{0:"oh",4:"slide",16:"thump",31:"sigh"},homage:{14:"hello"},dine:{7:"munch",14:"chew",27:"munch",34:"chew",46:"purr"},greet:{8:"hello",34:"glad"},who:{10:"no\
se",20:"nose",30:"nose",54:"glad"},spat:{8:"hm",14:"flap",24:"flap",40:"what"},bonk:{1:"knock",12:"what"},flakes:{14:"snow",58:"snow",92:"what",120:"flap",132:"splat",146:"glad"},snowfox:{
10:"snow",28:"snow",46:"snow",64:"snow",104:"glad"},skate:{1:"waltz",2:"ice",32:"ice"},muff:{8:"whine",34:"whine",54:"fluff",72:"purr"},off:{14:"tick",22:"yawn"},prince:{14:"twinkl\
e",46:"yap",96:"purr",116:"glad"},grapes:{...again([31,59,87],"hop"),44:"thump",72:"thump",101:"thump",112:"hm",142:"splat",148:"what"},spindle:{6:"creak",20:"creak",34:"creak",45:"\
boing",98:"snore",124:"rustle",150:"snore",180:"rustle",216:"whine",262:"snore",270:"rustle"},genie:{14:"rustle",26:"rustle",38:"harp",60:"hello",88:"hello",104:"fluff",128:"fluff",
146:"snooze"},feather:{24:"hop",40:"whoosh",74:"desert",102:"sneeze",122:"oh",160:"thump"},signal:{24:"noise",46:"noise",74:"ufo",86:"noise",126:"howl",152:"hm"},mirage:{16:"waves",
44:"wind",88:"splash",116:"gulp",126:"bubbles",150:"what"},harvest:{4:"savanna",36:"noodle",64:"noodle",92:"noodle",124:"glad"},count:{28:"pop",50:"hm",70:"pop",80:"oh",96:"hm",114:"\
pop",136:"sigh"},plug:{12:"nose",24:"creak",42:"creak",60:"pop",64:"powerdown",86:"what",127:"plug",134:"glad"},armchair:{14:"whirr",34:"hop",48:"fluff",54:"glad",84:"snooze",146:"\
hop"},horse:{18:"magic",34:"west",104:"what",152:"pop"},sandman:{20:"twinkle",28:"what",48:"yawn",84:"fluff",108:"snooze",136:"snore"},dream:{16:"snooze",34:"twinkle",60:"twinkle",
86:"twinkle",136:"pop",146:"pop",156:"oh"},nine:{20:"temple",40:"fluff",60:"fire",142:"creak",150:"sigh"},twin:{24:"whirr",52:"coin",68:"coin",84:"coin",100:"coin",109:"oh",111:"cl\
atter",128:"sorry"},globe:{24:"space",88:"pant",120:"sigh"},say:{18:"moo",40:"baa",62:"woof",100:"hm",112:"yip",122:"yip",130:"howl",156:"crowd"},tomb:{36:"creak",62:"squeal",84:"d\
esert",114:"nose",134:"glad"},alarm:{20:"ring",28:"ring",34:"knock",60:"ring",68:"ring",74:"knock",104:"ring",112:"fluff",130:"clatter",142:"what"},pin:{28:"hm",72:"pin",76:"squeal",
120:"sigh"},theremin:{24:"theremin",66:"theremin",108:"theremin",158:"glad"},hourglass:{24:"crumble",50:"tick",62:"tick",84:"snooze",110:"crumble",148:"what",160:"glad"},anubis:{16:"\
magic",30:"desert",118:"nose",125:"sneeze",144:"hello",162:"pop"},flake:{4:"snow",48:"twinkle",60:"what",98:"flap",124:"glad"},snowglobe:{12:"snowtune",66:"boom",112:"glad"},telemark:{
22:"slide",44:"whoosh",58:"wind",117:"snow",126:"crowd",142:"glad"},"steal-rocket":{40:"tick",55:"tick",70:"tick",88:"engine",100:"engine",117:"powerdown",130:"snooze"},"steal-zen":{
8:"gong",40:"hm",84:"snooze",104:"thump",120:"snore"},"steal-orchestra":{14:"tick",20:"tick",26:"opera",118:"boom",152:"crowd"},"steal-qblock":{30:"hop",37:"knock",40:"coin",48:"wh\
at",66:"splat",76:"noodle",100:"chew",130:"glad"},"steal-wire":{...again([24,40,56],"knock"),66:"glad"}},bag:{first:tail,last:{12:"rustle",5:"rustle"}},soft:{idle:{96:"nose",187:"y\
awn"},doze:{40:"purr",116:"what"},ears:{30:"hm"},tailrest:{20:"purr",84:"sigh"},queue:{48:"sigh",92:"yawn"},story:{10:"page",40:"page",76:"snooze",120:"snore"},knit:{4:"clink",20:"\
clink",36:"clink",52:"clink",68:"clink",84:"clink",112:"glad"},puzzle:{14:"hm",66:"what",104:"plug",116:"glad"},develop:{6:"slurp",30:"slurp",54:"slurp",78:"slurp",108:"glad"},sunbath:{
24:"purr",88:"purr",130:"sigh"},shadows:{8:"hm",56:"hm",104:"glad"},nod:{8:"purr",42:"glad"},types:{0:"fluff",8:"fluff",16:"fluff",24:"fluff",32:"fluff",40:"fluff",52:"sigh"},load:{
2:"whirr",40:"whirr",86:"snooze",128:"what",138:"glad"},pack:again([20,52,84,116],"rustle"),think:{8:"noise",38:"hm",56:"noise",104:"noise",134:"glad"},ponder:{8:"roll",34:"knock",
72:"roll",98:"knock",108:"hm"},read:{4:"page",46:"what",52:"page",110:"hm",116:"page"},connect:{26:"nose",70:"plug",80:"twinkle",90:"glad"},mend:{8:"plug",40:"plug",72:"plug",97:"b\
leeps",106:"glad"},sift:{6:"crumble",22:"crumble",46:"what",70:"crumble",86:"crumble",110:"what"},work:{...again([0,8,16,24,32,40,48,56,64],"key"),76:"sigh"},rush:again([0,12,24,36],
"keys"),scribe:{8:"scribble",44:"scribble",80:"scribble",116:"page"},boxes:{12:"plug",48:"plug",84:"plug",118:"glad"},crew:{10:"yap",42:"yap",74:"yap"},teach:{6:"hm",40:"snooze",68:"\
yap",84:"what"},sleep:{13:"snore",65:"snore",117:"snore",169:"snore"},sit:{12:"snore",60:"snore",121:"what",156:"snore"},belly:{13:"snore",65:"snore",117:"snore",169:"snore"},chew:{
13:"snore",70:"chew",94:"noodle",126:"chew",169:"snore"},sneak:{0:"step",12:"step",24:"step",36:"step"},sleepwalk:{10:"snore",58:"snore"},glide:{0:"wind"},roof:{44:"purr",124:"hm"},
peek:{36:"nose",64:"what"},barrier:{12:"purr",60:"purr"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.noodle;export{stdin_default as default};
