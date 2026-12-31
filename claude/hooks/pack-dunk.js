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
side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-104]||!l[i+104];let edge=0,ink=0,n=0;for(let i=104;i<8216;i++)t[i]&&side(t,i)&&(edge++,t[i]===INK&&ink++);for(let v=0;v<80;v++)for(let u=0;u<104;u++){
const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&q>=0&&p<104&&q<80&&t[q*104+p];c&&(s[v*104+u]=c,n++)}if(ink>edge*.6){if(n<14)return;const o=s.slice();for(let i=104;i<
8216;i++)!s[i]&&[i-1,i+1,i-104,i+104].some(j=>s[j]&&s[j]!==INK)&&(o[i]=INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;
const seen=new Uint8Array(8320);for(let s=0;s<t.length;s++)if(t[s]&&!seen[s]){const q=[s];seen[s]=1;let l=104,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%104,y=q[h]/104|0;l=Math.
min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)for(let u=x-1;u<x+2;u++){const i=v*104+u;u>=0&&v>=0&&u<104&&v<80&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(
q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/104|0;for(let y=b-Math.ceil((b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*104+Math.
round(m+(x-m)/k),j=y*104+x;mine.has(i)&&!(free&&d[j])&&(d[j]=t[i])}}},ground=(d,fn,y=55)=>{const t=layer();fn(t);for(let i=0;i<104*(y+20+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{
if(k<=0)return;const t=layer();fn(t);let top=0;for(;top<80&&!t.slice(top*104,top*104+104).some(c=>c);)top++;const b=y+20,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)
for(let u=0;u<104;u++){const c=t[(v-s)*104+u];c&&(d[v*104+u]=c)}if(k<1)for(const q of[-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","\
#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568\
b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots,c)=>{
for(const[x,y,t]of spots){const k=(f+t)%48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big)=>art(d,x,y,big?[".##.##.","#######","#######",".#####.","..###..","..\
.#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step2=8)=>{for(let i=0;i<n;i++){const k=f-a-i*step2;k<0||k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,
["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","####"]:
["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=55)=>{if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&
ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+
k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-
(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{const k=f-k0;if(!(k<0||k>20)){for(let i=0;i<14;i++){const a=i*TAU/14+.2,z=Math.
sqrt(k)*4.2;raw(d,x+Math.cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5]),k<15&&raw(d,x+Math.cos(a+.2)*z*.6,y+Math.sin(a+.2)*z*.5+k*k*
.02,["#ffd166","#b496f5","#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h)=>{if(!ROOM)return[x,y];const lo=38-ROOM[0]+2,hi=38+ROOM[1]-w-2;return[Math.max(lo,
Math.min(x,Math.max(lo,hi))),Math.max(y,55-ROOM[2]+2)]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(x0,y0,w,h+2);return grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{
part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw2?.(x,y,d2)}))},
LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.","#.#","#.#"],"!":["#","#","#",".","#"],"?":[
"##.","..#",".#.","...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..","##.","#..","###"],".":[".",".",".",".","#"],
Y:["#.#","#.#",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"]," ":[".."],P:["##.","#.#","##.","#..","#.."],
R:["##.","#.#","##.","#.#","#.#"],D:["##.","#.#","#.#","#.#","##."],S:[".##","#..",".#.","..#","##."],T:["###",".#.",".#.",".#.",".#."],Q:["###","#.#","#.#","###","..#"],U:["#.#","\
#.#","#.#","#.#","###"],C:[".##","#..","#..","#..",".##"],L:["#..","#..","#..","#..","###"],M:["#...#","##.##","#.#.#","#...#","#...#"],W:["#...#","#...#","#.#.#","##.##","#...#"],
V:["#.#","#.#","#.#","#.#",".#."],J:["..#","..#","..#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],",":[".",".",".","#","#"],1:[".#","##",".#",".#",".#"],2:["##.","..#",".#.","#\
..","###"],3:["##.","..#",".#.","..#","##."],4:["#.#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],7:["###","..#",".#.",".#.",".#."],0:["###","#.#","#.#","#.#","###"]};
let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{for(const k of MIRROR?[...t].reverse():t)still(()=>art(d,
x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{for(let i=0;i<3;i++){const a=TAU*
(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..\
kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),bread:(d,x,y)=>part(d,l=>{rect(l,
x-4,y-4,9,5),rect(l,x-3,y-6,7,2)},["#b9783a","#e6b06a","#f8d9a2"]),crumb:(d,x,y)=>part(d,l=>{rect(l,x-1,y-2,3,2),rect(l,x,y-1,3,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1}),grass:(d,x,y)=>part(
d,l=>{for(const[i,h]of[[-3,5],[-1,8],[1,7],[3,4]])line(l,x+i*.4,y,x+i,y-h,1,2)},GREEN,{tidy:!1}),corn:(d,x,y)=>{part(d,l=>ell(l,x,y-5,2.6,5),GOLD);for(let i=0;i<4;i++)put(d,x-1+i%2*
2,y-8+i*2,GOLD[0]);part(d,l=>blob(l,[[x-4,y-5],[x-1,y-2],[x+1,y-2],[x+4,y-5],[x+2,y+1],[x-2,y+1]]),GREEN)},melon:(d,x,y,k=3)=>{part(d,l=>poly(l,[[x-7,y-7],[x+8,y-7],[x+5,y-2],[x+2,
y+.9],[x-2,y+.9],[x-5,y-2]]),["#2c7a4b","#46b06a","#46b06a"]),poly(d,[[x-5,y-7],[x+6,y-7],[x+3,y-2],[x+1,y-.9],[x-1,y-.9],[x-3,y-2]],"#ff5f6d");for(const[i,j]of[[-2,-5],[1,-4],[3,-6],
[0,-2]])put(d,x+i,y+j,INK)},yuzu:(d,x,y)=>{part(d,l=>ell(l,x,y-3,3.4,3.2),["#d9821e","#ffb02e","#ffd98a"]),rect(d,x,y-7,2,1,"#46b06a")},mug:(d,x,y)=>{part(d,l=>{rect(l,x+3,y-5,3,1),
rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2a")},fish:(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),poly(
l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},BLUE,{tidy:!1}),put(d,x-2,y-2,INK)},gift:(d,x,y)=>{part(d,l=>rect(l,x-5,y-8,11,9),REDS,{tidy:!1}),rect(d,x-5,y-9,11,2,REDS[2]),rect(d,x,y-9,2,10,
GOLD[1]),part(d,l=>{rect(l,x-3,y-12,3,2),rect(l,x+2,y-12,3,2)},GOLD,{tidy:!1})},egg:(d,x,y,gold)=>part(d,l=>ell(l,x,y-3.4,3.4,4.2),gold?GOLD:["#c9b79a","#f4e7d0","#ffffff"]),ball:(d,x,y,a=0)=>part(
d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<=20&&raw(l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%
2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{
part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(d,x-1,y-9,4,2,WHITE),rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,
6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>{part(d,l=>{rect(l,x,y-7,5,6),rect(l,x-5,y-3,10,3)},["#5a3fa8","#8b62e0","#b496f5"],{tidy:!1}),rect(d,x-5,
y,10,1,WHITE)}},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#12664e","#23966f","#5fd3a3"],LINES2="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones2,opt,b=0)=>{const m=Math.
round(Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones2,{
tidy:!1,...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page2=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);for(let j=n-
1;j>1;j-=2)on(3,8,j,LINES2)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);return}
if(page2(leaf(12,0,6,C),5),k>=1)page2(leaf(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf(u,v,5,C);u<-2?page2(on,4):u>3&&on(Math.round(u*.35),Math.
round(u*.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",PAPER,WHITE],
{ink:"#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES2)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-
s(2,0)],[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left)=>{
if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=104,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%104),b=Math.max(b,i%104));const lim=v=>Math.
round(lerp(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%104,v=i/104|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},ID="dunk",NAME="Dunk",SHADE=38,WIDE=13,PULL=34,
SLOTS={head:["santa","beanie","bowler","tophat","deer","boater","cap","monocle","party","crown","lily","sparkler","rose","frog","cosy","knots","leaf","bat"],neck:["bowtie","cravat",
"medal","pearls","scarf"],full:["tux","squire","ace","rubber","swan","hero","devil","bubbly","jack","pond","carrot","bather","scarecrow","phantom","nutcracker","postie","court"]},OUTFITS=[
"plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o.outfit||"plain").split("+"),YL=["#d28a14","#f9c43a","#ffe388"],OR=["#d25f1c","#f58a35","#ffb668"],FAR=["#a94a14","#cf\
6a22","#e98a42"],PW=["#a9a7bd","#d0cfde","#ecebf4"],RING=["#c3cbe0","#f4f7ff","#ffffff"],BR=["#6d3a2c","#985440","#bd7657"],GR=["#12664e","#23966f","#5fd3a3"],COLOURS={mallard:[GR,
RING,BR,PW,YL,OR,FAR],hen:[["#6b4a30","#a3794f","#cda274"],["#a98c66","#dcc29a","#f2e2c4"],["#5b4030","#86603f","#b0855c"],["#b39770","#d6bd94","#efdfc0"],["#b45a1c","#e58a36","#ff\
b668"],OR,FAR],white:[["#b7c0dc","#f3f6fd","#ffffff"],["#a3aed0","#dfe5f3","#ffffff"],["#b7c0dc","#f3f6fd","#ffffff"],["#a3aed0","#dfe5f3","#ffffff"],["#d9731a","#ffa032","#ffcc7a"],
OR,FAR],teal:[["#7a3420","#b0563a","#da8663"],["#0f5f5c","#22a394","#7be0c4"],["#6f7488","#a3a9bd","#cdd2e0"],["#d9cfae","#f3ead0","#ffffff"],["#2f3246","#4d5270","#7d84a6"],["#5a5\
b67","#8a8c9c","#c3c6d4"],["#474854","#6f717f","#a4a7b6"]],tufted:[["#1b1a2e","#332f55","#6a5fa0"],["#1b1a2e","#332f55","#6a5fa0"],["#23253a","#3a3e5c","#62688f"],["#b9c0d8","#eef1\
fb","#ffffff"],["#5b7fae","#93b8e2","#d2e6fb"],["#4d5270","#7a81a3","#a9b0cd"],["#3b3f5a","#5f6587","#8b92b3"],"#ffe08a"],mandarin:[["#b8481c","#ee7a2e","#ffb06a"],["#d9cfae","#fff\
3d6","#ffffff"],["#3b2a68","#6446a6","#9a7de0"],["#c96a1a","#ffa23a","#ffd08a"],["#a81b36","#e23b4e","#ff8a8a"],OR,FAR],gold:[["#c98a1b","#ffc94d","#ffeeb0"],["#d9b25a","#fff3c4","\
#ffffff"],["#b57614","#f2b436","#ffe08a"],["#d49a2a","#ffd769","#fff0b8"],OR,OR,FAR]},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,thin:0,long:0,by:0,lean:0,sq:0,hx:0,hy:0,ha:0,face:1,beak:0,
lx:0,ly:0,wing:0,far:0,tail:0,arm:0,l1x:0,l1y:0,l2x:0,l2y:0,toe:0},turn2=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]},hips=(P,x,y)=>{const[u,v]=turn2(x-39,y-
47,P.lean*DEG);return[39+u,47+v+P.by]},CX=29,CY=28,BILL=[-13,3],tip=P=>{const[u,v]=turn2(BILL[0]*P.face,BILL[1],P.ha*DEG),[p,q]=turn2(CX+P.hx+u-38,CY+P.hy+v-43,P.rot);return[38+p+P.
dx,43+q+P.dy]},reach=(x,y,ha=0,more)=>{const[u,v]=turn2(BILL[0],BILL[1],ha*DEG);return{hx:x-CX-u,hy:y-CY-v,ha,...more}},SHOULDER=[36.8,42.2],UPPER=7,FORE=11.8,HANDS=[[0,55,43.6],[.2,
49,45],[.4,42.4,46],[.6,34,46.6],[.8,26.6,45.4],[.92,21.4,43.8],[1.04,18.2,40.6],[1.2,20,34.4],[1.3,21.4,31.6],[1.6,26,26.6]],armAt=v=>{const t=clamp(v,0,1.6),i=Math.max(1,HANDS.findIndex(
q2=>q2[0]>=t)),[p,x,y]=HANDS[i-1],[q,u,w]=HANDS[i],k=(t-p)/(q-p),h=[lerp(x,u,k),lerp(y,w,k)],[sx,sy]=SHOULDER,r=clamp(Math.hypot(h[0]-sx,h[1]-sy),FORE-UPPER+.1,UPPER+FORE-.1),a=Math.
atan2(h[1]-sy,h[0]-sx),c=Math.acos(clamp((UPPER**2+r*r-FORE**2)/(2*UPPER*r),-1,1)),e=(a<0?a+TAU:a)-c,E2=[sx+UPPER*Math.cos(e),sy+UPPER*Math.sin(e)];return{s:[sx,sy],e:E2,h,a:Math.atan2(
h[1]-E2[1],h[0]-E2[0])}},hand=P=>{const{h,a}=armAt(P.arm),[x,y]=hips(P,h[0]+1.2*Math.cos(a),h[1]+1.2*Math.sin(a));return[x+P.dx,y+P.dy]},shown=P=>clamp((P.arm-.38)*2.6),neck=P=>{const s=clamp(
P.face,-1,1),[bx,by]=hips(P,31.5,43),a=P.ha*DEG,[u,v]=turn2(s,1,a),[m,n]=turn2(s,6.5,a),h=[CX+P.hx,CY+P.hy],[p,q]=turn2(-.6,-4,P.lean*DEG);return[[bx,by],[bx+p+P.hx*.12,by+q],[h[0]+
m,h[1]+n],[h[0]+u,h[1]+v]]},along=(p,t)=>{const v=1-t;return[0,1].map(k=>v**3*p[0][k]+3*v*v*t*p[1][k]+3*v*t*t*p[2][k]+t**3*p[3][k])},HEAD=[[22.6,29.6],[23.6,25.4],[27.4,23],[31.2,23],
[34.8,25.8],[35.4,29.6],[33,33.4],[26,33.6]],HEADF=[[22.5,30.6],[22.5,27.6],[24.3,23.8],[27.1,22.6],[30.9,22.6],[33.7,23.8],[35.5,27.6],[35.5,30.6],[33,33.7],[25,33.7]],headBlob=(l,P)=>inFrame(
P.hx,P.hy,P.ha*DEG,CX,CY,()=>blob(l,Math.abs(P.face)<.45?HEADF:HEAD.map(([x,y])=>[P.face<0?58.2-x:x,y]))),BODY=P=>{const t=P.tail,q=P.sq;return[[22.4-q*.8,42],[23.4-q*.6,45.4],[27.4,
48.4],[34,49.8],[42,49.4],[49,46.6],[54.6,41.6+t*.3],[57.6,36+t],[56.4,33.4+t],[50.6,36.6+t*.5],[43,38],[36.6,38.2],[31,38.4],[25.4,38.8]]},FOLD=[".hhhhhhhhhhhhhhhh....","hhbbbbbbb\
bbbbbbbbbbhh","hbbbbbbbbbbbssssss...","bbbbbbbbbbbbbbbss....",".bbbbbbbbsssss.......","..sssssss............"],sewn=(l,x,y,rows,pal)=>{const w=rows[0].length,h=rows.length,[u,v]=at(
x+(w-1)/2,y+(h-1)/2),r=Math.ceil(Math.hypot(w,h)/2)+1,D=M[0]*M[3]-M[1]*M[2];for(let q=Math.round(v)-r;q<=v+r;q++)for(let p=Math.round(u)-r;p<=u+r;p++){const a=p-u,b=q-v,c=pal[rows[Math.
round((b*M[0]-a*M[1])/D+(h-1)/2)]?.[Math.round((a*M[3]-b*M[2])/D+(w-1)/2)]];c&&raw(l,p,q,c)}},folded=(d,C)=>part(d,l=>sewn(l,35,41,FOLD,{h:C[2],b:C[1],s:C[0]}),C,{tidy:!1}),OPEN=[[
34.4,41.6],[37,39],[44,37.4],[51,37.8],[58,40.2],[55,41.8],[57,43.6],[52.6,44],[53.8,46.4],[48.6,46],[48.8,48.4],[43.6,47.4],[38,46.6],[35,44.6]],wingOf=(w,z=1)=>l=>w<.12?sewn(l,35,
41,FOLD,{h:1,b:1,s:1}):inFrame(0,0,-(w*78+4)*DEG,37,42.6,()=>poly(l,z===1?OPEN:OPEN.map(([x,y])=>[37+(x-37)*z,42.6+(y-42.6)*z]))),bone=(l,[x,y],[u,v],r,q)=>{const n=Math.ceil(Math.
hypot(u-x,v-y)*2)||1;for(let i=0;i<=n;i++){const t=i/n;ell(l,lerp(x,u,t),lerp(y,v,t),lerp(r,q,t),lerp(r,q,t),1)}},FINGERS=[[-3.1,2.2,-.42],[-.1,3.4,0],[2.9,2,.42]],armOf=v=>l=>{const{
s,e,h,a}=armAt(v),c=Math.cos(a),k=Math.sin(a),T=(i,j)=>[h[0]+i*c-j*k,h[1]+i*k+j*c];bone(l,s,e,2.9,2.6),bone(l,e,T(-3,0),2.6,3);for(const[y,n]of FINGERS)poly(l,[T(-5,y*.5-1.5),T(-.6,
y-1.5),T(n-.4,y*1.12-.8),T(n,y*1.12+.6),T(-.6,y+1.5),T(-5,y*.5+1.5)])},feathers=(d,P,s,C)=>{const t=layer(),arm=P.arm>.1;if(arm){const{e,h,a}=armAt(P.arm),c=Math.cos(a),k=Math.sin(
a),T=(i,j)=>[h[0]+i*c-j*k,h[1]+i*k+j*c];for(const j of[-1.5,1.5])line(t,...T(-1.8,j),...T(3,j*1.25),INK);line(t,...T(-8,.8),...T(-4.6,.8),C[0])}else inFrame(0,0,-(P.wing*78+4)*DEG,
37,42.6,()=>{for(const[x,y,u,v]of[[50,41,54.4,42],[47.6,42.6,51.8,44.4],[44,44.4,47.4,46.6]])line(t,x,y,u,v,C[0])});for(let i=0;i<t.length;i++)t[i]&&s[i]&&(arm||s[i-1]&&s[i+1]&&s[i-
104]&&s[i+104])&&(d[i]=t[i])},fistOf=(P,s)=>{const{h,a}=armAt(P.arm),[u,v]=at(...h),[m,n]=at(h[0]+Math.cos(a),h[1]+Math.sin(a)),c=m-u,k=n-v,on=[];for(let i=0;i<s.length;i++)if(s[i]||
s[i-1]||s[i+1]||s[i-104]||s[i+104]){const p=i%104-16-u,q=(i/104|0)-20-v,x=p*c+q*k,y=q*c-p*k;x>-2&&Math.abs(y)>1.5&&on.push(i)}return on},SUITS={},HATS={},NECKS={},low=(P,v)=>P.rot||
P.dy>0?v:Math.min(v,55-P.dy),LEG=9.4,FEET={flat:[[-2,-1,5],[-3,0,6]],hang:[[-1,-1,3],[-2,0,4],[-3,1,4],[-3,2,2]],up:[[-1,0,3],[-2,-1,3],[-3,-2,3],[-3,-3,2],[-3,-4,1]],back:[[0,-1,3],
[1,0,5],[3,1,4]]},legOf=(P,hip,u,v)=>{const[hx,hy]=hips(P,hip,47);let x=hip+u,y=54+v;const n=Math.hypot(x-hx,y-hy),k=Math.min(1,LEG/n);k<1&&(y-hy<LEG&&v>-1?x=hx+Math.sign(x-hx)*Math.
sqrt(LEG**2-(y-hy)**2):(x=hx+(x-hx)*k,y=hy+(y-hy)*k));const a=Math.atan2(x-hx,y-hy)/DEG,give=Math.max(0,6.6-Math.hypot(x-hx,y-hy))*.62,m=[(hx+x)/2+give*Math.cos(a*DEG),(hy+y)/2-give*
Math.sin(a*DEG)];return{hip:[hx,hy],knee:m,foot:[Math.round(x),Math.round(y)],kind:a<-48?"up":a>48?"back":v<-1.4||P.dy<-3||P.rot&&P.dy<-1?"hang":"flat"}},leg=(d,P,hip,u,v,C,wet2)=>{
const{hip:h,knee:m,foot:[x,y],kind}=legOf(P,hip,u,v),rope=(l,[a,b],[p,q])=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(p-a),Math.abs(q-b))*1.5));for(let i=0;i<=n;i++)rect(l,Math.
round(lerp(a,p,i/n)),Math.round(lerp(b,q,i/n)),2,2)};part(d,l=>{rope(l,h,m),rope(l,m,[x,y-1]);for(const[i,j,w]of FEET[kind])rect(l,x+i,y+1+j,w,1)},C,{tidy:!1}),wet2&&part(d,l=>{rect(
l,x-1,y-3,4,4);for(const[i,j,w]of FEET[kind])rect(l,x+i-1,y+1+j,w+1,1)},wet2,{tidy:!1})},dyed=(d,s,from,which)=>{for(let i=0;i<s.length;i++)if(s[i]){const n=from.indexOf(d[i]);if(n<
0)continue;const r=which(i);r&&(d[i]=r[n])}},zones=(P,s)=>{const h=layer(),n=layer(),p=neck(P),z=new Uint8Array(8320),pts=[],long=Math.max(12.5,Math.hypot(p[3][0]-p[0][0],p[3][1]-p[0][1])),
lo=4.6/long,hi=6.7/long;headBlob(h,P),trunk(n,P);for(let i=0;i<=24;i++){const[x,y]=at(...along(p,i/24));pts.push([x+16,y+20])}for(let i=0;i<s.length;i++)if(s[i]){if(z[i]=1,!h[i]&&!n[i])
continue;const x=i%104,y=i/104|0;let b=1e9,t=0;for(let k=0;k<25;k++){const q=(pts[k][0]-x)**2+(pts[k][1]-y)**2;q<b&&(b=q,t=k/24)}t-=.12*Math.min(1,b/20),z[i]=h[i]||t>=hi?3:t>lo?2:1}
const near2=(i,r)=>{for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++)if(u*u+v*v<=r*r+.5&&z[i+u+v*104]===3)return 1},edge=[];for(let i=312;i<s.length-312;i++)z[i]===1&&near2(i,2)&&edge.push(
i);const alone=i=>{let n2=0;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)z[i+u+v*104]===1&&n2++;return n2<5},lost=edge.filter(alone);for(const i of edge)z[i]=2;for(const i of lost)z[i]=
3;return z},trunk=(l,P)=>{const p=neck(P),n=Math.hypot(p[3][0]-p[0][0],p[3][1]-p[0][1]),k=clamp(Math.sqrt(12.5/n),.8,1);for(let i=0;i<=60;i++){const t=i/60,w=lerp(13,7.6,Math.min(1,
t*2)**.8)/2*k,[u,v]=at(...along(p,t));for(let y=Math.floor(v-w);y<=v+w;y++)for(let x=Math.floor(u-w);x<=u+w;x++)(x+.5-u)**2+(y+.5-v)**2<=w*w+.2&&raw(l,x,y,1)}},GLASS=27;let TILT=0;
const pressed=(P,fn)=>{if(!P.thin&&!P.long)return fn();const o=M,a=1-P.thin,b=1+P.long;M=[o[0]*a,o[1]*b,o[2]*a,o[3]*b,GLASS+(o[4]-GLASS)*a,43+(o[5]-43)*b],TILT=P.rot;try{fn()}finally{
M=o}},LENT={},tailor={bite:["eat","bread"],head:(id,p)=>{const f=id+"|front";if(p){const q=p.front||p;HATS[f]=[q.rows,q.x,q.pal,q.h-1-q.y-(p.front?0:1)],HATS[id]=Object.assign([p.rows,
p.x,p.pal,p.h-1-p.y],{front:f})}else delete HATS[id],delete HATS[f]},neck:(id,p)=>{p?LENT[id]=p:delete LENT[id]},colour:(id,c,eye)=>{c?COLOURS[id]=[c,[mix(c[0],WHITE,.45),mix(c[1],
WHITE,.6),mix(c[2],WHITE,.7)],[mix(c[0],INK,.15),mix(c[1],c[0],.5),mix(c[2],c[1],.5)],[mix(c[0],WHITE,.3),mix(c[1],WHITE,.35),mix(c[2],WHITE,.5)],YL,OR,FAR,eye]:delete COLOURS[id]}},
hung=(d,x,y,p,flip2)=>{const[u,v]=at(x,y);still(()=>inked(d,Math.round(u)-(flip2?p.w-1-p.x:p.x),Math.round(v)-p.y,p.rows,p.pal,flip2))},suitOf=o=>SUITS[wears(o).find(k=>SUITS[k])],
toneOf=o=>{const own2=COLOURS[o.colour]||COLOURS.mallard,c=suitOf(o)?.c;return c?own2.map((v,i)=>c[i]||v):own2};function figure(d,P,o={}){for(const k of["dx","dy","hx","hy","by"])P[k]=
Math.round(P[k]);const on=wears(o),suit=suitOf(o),[HD,RG,BD,WG,BL,L1,L2,EYE]=toneOf(o),boots=on.map(k=>HATS[k]?.boots||NECKS[k]?.boots).find(Boolean);pressed(P,()=>inFrame(P.dx,P.dy-
(suit===SUITS.devil?6*offHead(P):0),P.rot,38,43,()=>{const body=fn=>inFrame(0,P.by,P.lean*DEG,39,47,fn),w=P.wing,far=P.far||w,sits=P.by>5&&!P.rot&&P.l1y>-2&&P.l2y>-2,X={P,o,body,suit,
low:v=>low(P,v)};suit?.back?.(d,P,X);for(const k of on)NECKS[k]?.back?.(d,P,X);far>.12&&body(()=>inFrame(4,-1.4,0,0,0,()=>part(d,suit?.far||wingOf(far,.9),[WG[0],mix(WG[0],WG[1],.5),
WG[1]]))),o.behind?.(d),sits||(leg(d,P,42,P.l2x,P.l2y,L2,boots),leg(d,P,35,P.l1x,P.l1y,L1,boots));const shape=part(d,l=>{body(()=>blob(l,BODY(P))),trunk(l,P),headBlob(l,P),suit?.shape?.(
l,P,X)},BD,{n:2}),z=zones(P,shape);if(suit?.dye?suit.dye(d,P,X,shape,z,BD,[HD,RG]):dyed(d,shape,BD,i=>z[i]===3?HD:z[i]===2?RG:null),HD[1]!==RG[1])for(let i=104;i<shape.length-104;i++)
z[i]===3&&shape[i]&&z[i+104]===2&&d[i]===HD[1]&&(d[i]=HD[0]);X.shape=shape,X.z=z,suit?.on?.(d,P,X),o.skin?.(d);const wing=()=>body(()=>{if(suit?.wing)suit.wing(d,P,WG,X);else{if(P.
arm<=.1&&w<.12)folded(d,WG);else{const s=part(d,P.arm>.1?armOf(P.arm):wingOf(w),WG);feathers(d,P,s,WG),P.arm>.1&&P.arm>.4&&(P.fist=fistOf(P,s).map(i=>[i,d[i]]))}suit?.mark?.(d,P,X)}});
P.arm<=.1&&wing();const before=tucked(P)?d.slice():null;for(const k of on)if(NECKS[k]?.draw?.(d,P,X),LENT[k]){const p=neck(P),[x,y]=along(p,.55),q=LENT[k];if(q.cord){const C=[q.cord.
colours[1],q.cord.colours[0],mix(q.cord.colours[0],WHITE,.4)],f=clamp(P.face,-1,1),r=ringAt(P,.5).q,[x0,y0]=r(-2.6*f,1.6),hx=Math.round(x0-f),hy=Math.round(Math.min(y0+3,X.low(99)-
q.h+q.y-1));ribbon(d,P,C,1.2),part(d,l=>poly(l,[r(-3.4-.8*f,.4),r(3.4-.8*f,.4),[hx+1,hy],[hx-1,hy]]),C,{tidy:!1}),hung(d,hx,hy,q,P.face<0)}else hung(d,x-3*clamp(P.face,-1,1),y,q,P.
face<0)}if(suit?.over?.(d,P,X),o.wear?.(d),before){const h=layer();headBlob(h,P);for(let i=0;i<h.length;i++)h[i]&&(d[i]=before[i])}P.arm>.1&&wing(),head(d,P,o,BL,EYE,X)}))}const tucked=P=>{
const[bx,by]=hips(P,31.5,43);return clamp((13-Math.hypot(bx-CX-P.hx,by-CY-P.hy))/3)},ringAt=(P,t=.58)=>{const p=neck(P),k=tucked(P);let[x,y]=along(p,t),[u,v]=along(p,t-.12),a=Math.
atan2(y-v,x-u)+Math.PI/2;if(k){const[bx,by]=hips(P,33,43),hx=CX+P.hx,hy=CY+P.hy,n=Math.hypot(bx-hx,by-hy)||1,c=(bx-hx)/n,s=(by-hy)/n;x=lerp(x,hx+c*7.6,k),y=lerp(y,hy+s*7.6,k);const b=Math.
atan2(-s,-c)+Math.PI/2;a+=k*(((b-a)%TAU+TAU*1.5)%TAU-Math.PI)}return{x,y,q:(i,j)=>{const[m,n]=turn2(i,j,a);return[x+m,y+n]}}},ribbon=(d,P,C,h=1.6)=>{const{q}=ringAt(P);part(d,l=>poly(
l,[q(-4.4,-h),q(4.4,-h),q(5,h),q(-5,h)]),C,{tidy:!1})},EYES={calm:[0,0,["o#","##","##"]],open:[0,-1,["o#","##","##","##"]],half:[0,0,["###","##.","##."]],shut:[-1,2,["###"]],happy:[
-1,0,[".##.","#..#"]],mad:[-1,-1,["..##","###.",".o#.",".##."]],sad:[-1,-1,["##..","..##",".o#.",".##."]],x:[-1,0,["#.#",".#.","#.#"]],wide:1,sly:[-1,0,["..##","#o##",".##."]]},eyeAt=(d,x,y,e,P,m,C=INK,front=!1)=>level(
x,y,(x2,y2)=>{const lx=clamp(Math.round(P.lx),-1,1),ly=clamp(Math.round(P.ly),-1,1);if(e==="wide"){const u2=x2-1,v2=y2-1;part(d,l=>{rect(l,u2,v2+1,4,3),rect(l,u2+1,v2,2,5)},[WHITE],
{tidy:!1}),rect(d,x2+(front?0:m>0?-1:1)+(front?lx:lx||(m>0?0:-0)),y2+(ly||0),2,3,INK);return}const[u,v,rows]=EYES[e]||EYES.calm,w=rows[0].length,moves=e==="calm"||e==="open";art(d,
m>0?x2+u+(moves?lx:0):x2+1-u-(w-1)+(moves?lx:0),y2+v+(moves?ly:0),rows,{"#":C,o:C===INK?WHITE:INK},m<0!==(front&&(e==="mad"||e==="sad"||e==="sly")))}),billOn=(d,b,C)=>level(CX,30,(x,y)=>{
const n=Math.round(b*2);part(d,l=>{rect(l,x-1,y,3,1),rect(l,x-2,y+1,5,1),rect(l,x-3,y+2,7,1+n),rect(l,x-2,y+3+n,5,1)},C,{tidy:!1}),rect(d,x-3,y+2,7,1,C[1]),rect(d,x-2,y+3+n,5,1,C[0]),
n&&rect(d,x-2,y+2,5,n,"#c24e60"),put(d,x-1,y+1,INK),put(d,x+1,y+1,INK)}),sideBill=(d,s,open,C)=>{const o=Math.atan2(M[1],M[0]),t=o-Math.round(o/Math.PI*2)*Math.PI/2,over=Math.cos(o)<
-.7,n=Math.max(6,Math.round(9*Math.cos(t))),dark=mix(C[0],INK,.38);if(Math.abs(o)>.5){const X=x=>s>0?x:58-x,p=q=>q.map(([x,y])=>[X(x),y]);part(d,l=>poly(l,p([[23,28],[21.6,28],[19.6,
29.2],[15.6,29.2],[14.4,30],...open?[[14.4,31],[23,31.6]]:[[14.4,31.4],[16,32.6],[23,33]]])),[C[1]],{tidy:!1}),line(d,X(20.5),29.4,X(15.4),29.8,over?C[0]:C[2]||C[1]),open||line(d,X(
22),32,X(17),31.8,over?C[2]||C[1]:C[0]);return}level(s>0?22:36,30,(x,y)=>{const cols=Array.from({length:n},(_,i)=>{const q=y+Math.round(-s*i*Math.tan(t)),end=i===n-1;return[x-s*i,q-
(i<2?2:1),q+(open?end?0:1:end?1:2),q]}),was=cols.map(c=>[...c]);was.forEach((c,i)=>{i&&i<n-1&&(cols[i][2]=Math.min(c[2],Math.max(was[i-1][2],was[i+1][2])),cols[i][1]=Math.max(c[1],
Math.min(was[i-1][1],was[i+1][1])))}),cols[n-1][1]=Math.max(cols[n-1][1],cols[n-2][1]),part(d,l=>{for(const[u,a,b]of cols)rect(l,u,a,1,b-a+1)},[C[1]],{tidy:!1}),cols.forEach(([u,a,
b,q],i)=>{put(d,u,over?b:a,C[2]||C[1]),i<2&&!over&&put(d,u,a+1,C[1]),put(d,u,over?a:b,C[0]),!open&&i&&i<n-2&&put(d,u,q+1,dark)})})};function head(d,P,o,C,EYE,S){let e=P.eye||"calm";
const fc=P.face,b=clamp(Math.max(P.beak,o.talk||0)),side=Math.abs(fc)>.45,s=fc<0?-1:1,suit=S.suit,on=wears(o);inFrame(P.hx,P.hy,P.ha*DEG,CX,CY,()=>{const X=x=>s>0?x:58-x,shape=(l,p)=>poly(
l,p.map(([x,y])=>[X(x),y]));if(suit?.face?.(d,P,S,side,X),!side)o.held?.(d),billOn(d,b,C);else{const j=b*3.4;b>.12&&(part(d,l=>shape(l,[[24,31.4],[17.6,31.4+j*.8],[17,32.6+j],[18.4,
33.6+j],[24,34+j*.3]]),[C[0],C[1],C[1]],{tidy:!1}),poly(d,[[24,31.4],[18,31.8+j*.5],[18.4,32.4+j*.8],[24,32.6+j*.3]].map(([x,y])=>[X(x),y]),"#c24e60")),o.held?.(d),sideBill(d,s,b>.12,
C)}if(suit?.sly&&(e==="calm"||e==="open")&&(e="sly"),side)eyeAt(d,s>0?26:31,27,e,P,s,suit?.eye||EYE);else for(const m of[1,-1])eyeAt(d,m>0?25:32,26,e,P,m,suit?.eye||EYE,!0);if(suit?.
chin?.(d,P,S,side,X),!P.nohat){const hat=on.find(k=>HATS[k]);if(hat){const[u,v]=at(CX,23.4),off=offHead(P),f=HATS[hat].front&&!side?HATS[HATS[hat].front]:HATS[hat];off?still(()=>hatArt(
d,f,Math.round(lerp(u,u+17,off)),Math.round(lerp(v,56-(f[3]||0),off)),s>0)):M[0]<.85?hatArt(d,f,CX,23.4,s<0):still(()=>hatArt(d,f,Math.round(u+(P.hatx||0)),Math.round(v+(P.haty||0)),
s<0))}suit?.hat?.(d,P,S,side,X);for(const k of on)onTop[k]?.(d,P,S,side,X)}o.onHead?.(d,X)})}const offHead=P=>clamp((P.rot-1.5)/1.4),hatArt=(d,h,x,y,flip2)=>{const[rows,c,pal,deep=0]=h,
w=rows[0].length;inked(d,flip2?Math.round(x)-(w-1-c):Math.round(x)-c,Math.round(y)-rows.length+deep,rows,pal,flip2)},PUD=9,puddle=(d,k,f=0,x=PUD)=>{if(k<.08)return;const r=12*k;ell(
d,x,56,r,1.9*Math.min(1,k*1.5),"#2f62b8"),r>3&&ell(d,x,55.7,r-2,1.1,"#6cb6f2");const q=(f>>2)%3;r>6&&rect(d,x-r+4+q,55,3,1,"#d8f0ff")},splash=(d,k,x=PUD,n=6)=>{if(!(k<0||k>12))for(let i=0;i<
n;i++){const a=(i/(n-1)-.5)*2,t=k/12,y=54-(13+5*(i%2))*4*t*(1-t)*.8;t<.95&&(raw(d,x+a*(3+11*t),y,i%2?"#7cc7ff":"#d8f0ff"),raw(d,x+a*(3+11*t),y+1,"#5b9bec"))}},DUNKED={...reach(PUD+
1,63,-68),lean:-30,tail:0,eye:"shut"},OVERIT={...reach(PUD+2,47,-44),lean:-12,eye:"open"},given=o=>!!(o?.inHand||o?.lying);let TURN=1,GROWN=1,AWAY=0;const GRIPS={brush:[-7,5],deed:[
-11,5],tagkey:[0,11],tome:[-5,3],letter:[-5,7],stone:[-3,3],boat:[-7,2],shoe:[-1,9],key:[0,9],cup:[-4,1],stove:[-2,19],trunk:[-3,16],pipe:[-3,2],drawer:[-7,6],sock:[0,9],darning:[0,
9],sheet:[-11,5],gift:[-2,11],glove:[-3,6],bread:[-3,3],sandwich:[-7,3],tart:[-5,2],peas:[-6,5],plate:[-7,1],hat:[-6,5],ball:[-3,4],musicbox:[-5,7],typer:[-8,10]},gripOf=id=>GRIPS[id]||
(b=>b&&!ITEMS[id].pulls?[Math.min(-1,(b[1]<9?1:3)-(b[0]>>1)),Math.min(b[1]>>1,6)]:[-3,3])(ITEMS[id]?.box),pull=(a,k,P,m)=>{const[tx,ty]=a.at,[gx,gy]=gripOf(a.item),meal=a.back==="g\
one"&&!given(P.o),q=glide(k*100,[0,{}],[14,OVERIT],[28,DUNKED],[46,DUNKED],[62,{hy:-2,hx:-1,ha:14,lean:4}],[70,{hy:-1,ha:6}],[86,{...reach(clamp(tx-gx,6,18),Math.min(ty-gy,53),-26),
lean:-9}],[100,{}]);if(a.own){const r=glide(k*100,[0,{}],[14,OVERIT],[28,DUNKED],[46,DUNKED],[62,{hy:-2,hx:-1,ha:14,lean:4}],[70,{hy:-1,ha:6}],[100,{}]),u=go(k,.64,.96);for(const n in REST)
n in r&&(P[n]=lerp(r[n],P[n],u));k>.3&&k<.46&&(P.tail+=1.6*Math.sin(k*140)),P.eye=r.eye||(k>.5&&k<.72?"happy":"calm");const[x2,y2]=tip(P);return{x:x2+gx,y:y2+gy,size:k>.36?1:0,beak:!0,
pool:Math.min(go(k,0,.16),1-go(k,.64,.86)),k}}for(const n in REST)n in q&&(P[n]=k<.7?q[n]:lerp(P[n],q[n],1-go(k,.9,1)));k>.3&&k<.46&&(P.tail+=1.6*Math.sin(k*140)),P.eye=q.eye||(k>.5&&
k<.72?"happy":"calm"),meal&&(P.eye="calm");const[x,y]=tip(P),on=go(k,.82,.9);return{x:lerp(x+gx,tx,on),y:lerp(y+gy,ty,on),size:k>.36?1:0,beak:k<.86,pool:Math.min(go(k,0,.16),1-go(k,
.64,.86)),k}},SILVER=["#7d7f97","#b9bccf","#f0f2fa"],CHINA=["#b9c3e2","#f3f6fd","#ffffff"],LINEN=["#cfd6ea","#ffffff","#ffffff"],NAVY=["#1c2036","#2d3557","#4d5a8c"],PINE=["#12664e",
"#23966f","#5fd3a3"],ROSE=["#d2557f","#ff8fb0","#ffd0dc"],row=(d,x,y,c,...l)=>l.forEach(([i,j,w=1,h=1])=>rect(d,x+i,y+j,w,h,c));Object.assign(ITEMS,{hanky:(d,x,y)=>{part(d,l=>poly(
l,[[x-4,y-8],[x+5,y-7],[x+4,y-1],[x,y+.9],[x-4,y-2]]),LINEN,{tidy:!1}),row(d,x,y,"#5b9bec",[-3,-6],[2,-2])},watch:(d,x,y)=>{part(d,l=>ell(l,x,y-3.4,3.6,3.6),GOLD),ell(d,x,y-3.4,2.3,
2.3,PAPER),row(d,x,y,INK,[0,-5,1,2],[1,-3]),part(d,l=>rect(l,x-1,y-9,2,1),GOLD,{tidy:!1})},card:(d,x,y)=>{part(d,l=>rect(l,x-4,y-5,9,6),["#d9cfae",PAPER,WHITE],{tidy:!1}),row(d,x,y,
PINE[1],[-2,-3,5],[-2,-1,3])},glove:(d,x,y)=>inked(d,x-6,y-6,[".....ww......","....www......",".wwwwwwwwbcc.","wwwwwwwwwbccc",".ssswwwwwbccc","wwwwwwwwsbccc",".ssswwwss.cc."],{w:WHITE,
s:"#c3cbe0",b:"#5b9bec",c:"#e6ebf8"}),cup:(d,x,y)=>{part(d,l=>rect(l,x-5,y,11,1),CHINA,{tidy:!1}),part(d,l=>{rect(l,x+4,y-5,2,1),rect(l,x+5,y-5,1,3)},CHINA,{tidy:!1}),part(d,l=>{rect(
l,x-3,y-6,7,4),rect(l,x-2,y-3,5,3)},CHINA,{tidy:!1}),rect(d,x-2,y-6,5,1,"#a9642c"),row(d,x,y,PINE[1],[-2,-4,1,1],[0,-4],[2,-4])},pot:(d,x,y)=>{part(d,l=>{rect(l,x-9,y-7,3,2),rect(l,
x-7,y-6,3,3)},BLUE,{tidy:!1}),part(d,l=>{rect(l,x+5,y-8,3,1),rect(l,x+7,y-8,1,5),rect(l,x+5,y-3,3,1)},BLUE,{tidy:!1}),part(d,l=>{ell(l,x,y-4,5.4,4.6),rect(l,x-3,y,7,1)},BLUE),part(
d,l=>rect(l,x-1,y-10,2,1),GOLD,{tidy:!1}),rect(d,x-3,y-8,7,1,PINE[1]),row(d,x,y,PINE[1],[-2,-4],[0,-5],[2,-4],[0,-3])},letter:(d,x,y)=>{part(d,l=>rect(l,x-6,y-7,13,8),["#d9cfae",PAPER,
WHITE],{tidy:!1}),line(d,x-6,y-7,x,y-3,"#b9a878"),line(d,x+6,y-7,x,y-3,"#b9a878"),rect(d,x-1,y-4,3,3,REDS[1])},pen:(d,x,y)=>{part(d,l=>{rect(l,x-1,y-11,3,8),rect(l,x,y-3,1,3)},NAVY,
{tidy:!1}),rect(d,x-1,y-7,3,1,GOLD[1]),rect(d,x,y-3,1,3,GOLD[1])},inkpot:(d,x,y)=>{part(d,l=>{rect(l,x-3,y-4,7,5),rect(l,x-1,y-6,3,2)},BLUE,{tidy:!1}),rect(d,x-1,y-6,3,1,INK)},lens:(d,x,y)=>{
part(d,l=>rect(l,x-1,y-4,2,5),WOOD,{tidy:!1}),part(d,l=>ell(l,x,y-8.5,4.4,4.4),GOLD),ell(d,x,y-8.5,3,3,"#bfe6ff"),row(d,x,y,WHITE,[-1,-11,1,2],[0,-11])},boat:(d,x,y)=>{part(d,l=>poly(
l,[[x,y-12],[x+5,y-5],[x-4,y-5]]),["#d9cfae",PAPER,WHITE],{tidy:!1}),part(d,l=>poly(l,[[x-9,y-5],[x+10,y-5],[x+6,y+.9],[x-5,y+.9]]),["#d9cfae",PAPER,WHITE],{tidy:!1}),line(d,x-5,y-
3,x+6,y-3,"#8f8bb8")},stone:(d,x,y)=>part(d,l=>ell(l,x,y-1.4,3.6,2),GREY,{tidy:!1}),peas:(d,x,y,k=1)=>{if(k>0&&part(d,l=>{ell(l,x,y-6,5*k+1,3*k)},GREEN,{tidy:!1}),k>.3)for(const[i,
j]of[[-3,-7],[0,-8],[3,-7]])put(d,x+i,y+j,GREEN[2]);part(d,l=>{rect(l,x-7,y-5,15,2),rect(l,x-6,y-3,13,2),rect(l,x-4,y-1,9,2)},CHINA,{tidy:!1}),rect(d,x-6,y-4,13,1,PINE[1])},sandwich:(d,x,y)=>{
part(d,l=>poly(l,[[x-7,y+.9],[x+8,y+.9],[x+8,y-8]]),["#d9b98a","#fff0cf",WHITE],{tidy:!1}),line(d,x-4,y-1,x+7,y-6,GREEN[1]),line(d,x-3,y,x+7,y-5,"#c9f2a8")},tart:(d,x,y)=>{part(d,l=>{
rect(l,x-6,y-4,13,3),rect(l,x-5,y-1,11,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1});for(const i of[-4,-1,2,5])part(d,l=>ell(l,x+i,y-5.4,1.7,1.7),REDS,{tidy:!1});row(d,x,y,WHITE,[
-1,-8,3,1],[0,-9])},plate:(d,x,y)=>{part(d,l=>{rect(l,x-8,y-2,17,1),rect(l,x-5,y-1,11,2)},CHINA,{tidy:!1})},fiddle:(d,x,y)=>{part(d,l=>rect(l,x-1,y-18,2,8),WOOD,{tidy:!1}),part(d,l=>{
ell(l,x,y-3,4.4,3.6),ell(l,x,y-8.4,3.2,2.8)},["#7a3514","#b8571f","#e98a42"]),line(d,x,y-16,x,y-2,"#f3ead0"),row(d,x,y,INK,[-2,-5,1,2],[2,-5,1,2],[-1,-1,3])},umbrella:(d,x,y)=>{part(
d,l=>{rect(l,x,y-14,1,12),rect(l,x-2,y,3,1),rect(l,x-2,y-2,1,2)},WOOD,{tidy:!1}),part(d,l=>poly(l,[[x-1,y-14],[x+2,y-14],[x+3,y-5],[x-2,y-5]]),NAVY,{tidy:!1})},stamp:(d,x,y)=>{part(
d,l=>{rect(l,x-3,y-2,7,3),rect(l,x-1,y-6,3,4)},WOOD,{tidy:!1})},trunk:(d,x,y,open=0)=>{const h=Math.round(6*open),C=["#6b3f28","#a5683c","#d6955c"],put1=(i,u,c)=>rect(d,x+i,Math.round(
y-12-h*(.55-i*.06))-u,1,1,c);h&&poly(d,[[x-9,y-9-h],[x+10,y-9],[x-9,y-9]],"#2a1710");for(let i=-5;i<6;i++){const n=Math.abs(i);n<5&&put1(i,4,INK),put1(i,3,n<4?C[0]:INK),n===4&&put1(
i,2,C[0])}part(d,l=>rect(l,x-9,y-9,19,10),C,{tidy:!1}),part(d,l=>poly(l,[[x-9,y-9-h],[x-7,y-12-h],[x+8,y-12],[x+10,y-9]]),C,{tidy:!1});for(const i of[-6,6])rect(d,x+i,y-9,2,10,GOLD[1]);
rect(d,x-1,y-8,3,3,GOLD[1]),put(d,x,y-7,INK)},kettle:(d,x,y)=>{part(d,l=>{rect(l,x-8,y-8,4,2),rect(l,x-6,y-6,3,3)},SILVER,{tidy:!1}),part(d,l=>{rect(l,x-5,y-14,11,1),rect(l,x-5,y-14,
1,5),rect(l,x+5,y-14,1,5)},WOOD,{tidy:!1}),part(d,l=>{ell(l,x,y-4,6,4.8),rect(l,x-5,y-1,11,2)},SILVER),rect(d,x-1,y-10,3,1,INK)},musicbox:(d,x,y,a=0)=>{part(d,l=>rect(l,x-7,y-6,15,
7),["#3b2a68","#6446a6","#9a7de0"],{tidy:!1}),rect(d,x-5,y-3,11,1,GOLD[1]);const c=Math.round(2.4*Math.cos(a)),s=Math.round(2.4*Math.sin(a));line(d,x+8,y-3,x+10+c,y-3+s,GOLD[0]),rect(
d,x+10+c,y-4+s,2,2,GOLD[1])},brush:(d,x,y)=>{part(d,l=>rect(l,x-6,y-1,10,2),["#d9cfae","#f3ead0","#fff8e4"],{tidy:!1});for(const i of[-4,-1,2])rect(d,x+i,y,1,1,"#c3b58c");part(d,l=>{
rect(l,x-6,y-3,10,2),poly(l,[[x+2,y-3],[x+8,y-6],[x+9,y-4.6],[x+4,y-1.6]])},WOOD,{tidy:!1})}});const paintOver=(d,X,which)=>{const own2=toneOf(X.o).slice(0,3);X.body(()=>{const[a,b,
c,e,g,h]=M,D=a*e-b*c;X.shape.forEach((s,i)=>{if(!s||d[i]===INK)return;const u=i%104-16-g,v=(i/104|0)-20-h,r=which((u*e-v*c)/D,(v*a-u*b)/D,X.z[i]);if(!r)return;let n=-1;for(const o of own2)
if((n=o.indexOf(d[i]))>=0)break;d[i]=r[n<0?1:n]})})},WET=["#a9b6d6","#dfe8f8","#ffffff"],WET2=["#9aa8cb","#c6d2ea","#eef4ff"],COAL=["#17142b","#2b2747","#4d4878"],TWEED=["#6b4a33",
"#9c7250","#c79f78"],TWEED2=["#523626","#7d583c","#a98260"],CREAM=["#d9c9a2","#fbefd2","#ffffff"],HIDE=["#4d2c1c","#7a4a2e","#a8714a"],STEEL=["#7d7f97","#b9bccf","#e6e8f2"],bowAt=(d,P,C)=>{
const p=neck(P),[x,y]=along(p,.56),s=-clamp(P.face,-1,1)*1.6-.5;for(const k of[-1,1])part(d,l=>poly(l,[[x+s,y],[x+s+k*4.4,y-2.6],[x+s+k*4.4,y+3]]),C,{tidy:!1});part(d,l=>rect(l,x+s-
1,y-1,2,3),C,{tidy:!1})},BOWTIE=(d,x,y)=>inked(d,x-7,y-3,[".hh.........rr.","hhrrr.....hrrrr","hrrrrrkkkhrrrrd","hrrrdkhrrkdrrrd","rrrrrkrrdkrrrdd","rrrdd.kkk.rrddd",".dd.........d\
d."],{r:REDS[1],h:REDS[2],d:REDS[0],k:INK});Object.assign(NECKS,{bowtie:{draw:(d,P)=>{ribbon(d,P,["#5c1020","#8a1a2c","#a81b2c"],.6);const{q}=ringAt(P,.42),[x,y]=q(-1.4*clamp(P.face,
-1,1),1);level(x,y,(x2,y2)=>BOWTIE(d,x2,y2))}},cravat:{draw:(d,P,X)=>{const C=["#5f2c94","#8a45c9","#c79bf0"];ribbon(d,P,C,2.2);const{q}=ringAt(P,.5),[x,y]=q(-1.4*clamp(P.face,-1,1),
1);level(x,y,(x2,y2)=>inked(d,x2-3,y2-1,[".hpppd.",".hpppd.","hhpppdd","hpppppd","hpphpdd",".hppdd.","..pdd.."],{p:C[1],h:C[2],d:C[0]})),level(x,y,(x2,y2)=>{rect(d,x2,y2+2,1,2,GOLD[1]),
put(d,x2,y2+1,GOLD[2])})}},medal:{draw:(d,P,X)=>{const{q}=ringAt(P,.5),f=clamp(P.face,-1,1),[x0,y0]=q(-2.6*f,1.6),x=Math.round(x0),y=Math.round(Math.min(y0+5.6,X.low(99)-3));ribbon(
d,P,BLUE,1.2),part(d,l=>poly(l,[[x0-1.8,y0-1.6],[x0+1.8,y0-1.6],[x+1,y-1],[x-1,y-1]]),[BLUE[0],BLUE[1],BLUE[2]],{tidy:!1}),part(d,l=>{rect(l,x-1,y-3,3,7),rect(l,x-3,y-1,7,3),rect(l,
x-2,y-2,5,5)},GOLD,{tidy:!1}),put(d,x,y-1,WHITE),rect(d,x-1,y,3,1,GOLD[0]),put(d,x,y+1,GOLD[0])}},pearls:{draw:(d,P)=>{const{q}=ringAt(P,.36),[x,y]=q(-.8*clamp(P.face,-1,1),1);level(
x,y,(x2,y2)=>{for(const[a,b]of[[-6,-2],[6,-2],[-3,1],[3,1],[0,2]])inked(d,x2+a-1,y2+b-1,["wwp","wpp","ppv"],{w:"#fff4f8",p:"#f7bfd6",v:"#c47fa6"})})}},scarf:{draw:(d,P,X)=>{const C=[
"#a81b2c","#d62f3f","#f0616a"],{q}=ringAt(P,.5),f=clamp(P.face,-1,1),[x,y]=q(-1.2*f,1),s=-P.vx*.8,L=Math.max(y+6,X.low(y+10));part(d,l=>poly(l,[[x+1,y],[x+4,y],[x+6+s,L-2],[x+2.4+s,
L-2]]),[C[0],C[0],C[1]],{tidy:!1}),ribbon(d,P,C,2.6),part(d,l=>poly(l,[[x-2,y-1],[x+2,y-1],[x+2.4+s,L],[x-2.6+s,L]]),C,{tidy:!1});for(const k of[3.4,1.4])line(d,x-2+s,L-k,x+2+s,L-k,
WHITE);part(d,l=>rect(l,x-2,y-2,4,3),C,{tidy:!1})}}});const K={k:"#2b2747",h:"#5b5588",d:"#17142b"};Object.assign(HATS,{bowler:[["....hhkkk....","..hhkkkkkkk..","..hkkkkkkkk..",".h\
kkkkkkkkkd.",".kkkkkkkkkkd.",".rrrrrrrrrrr.","hhkkkkkkkkkdd",".ddddddddddd."],6,{...K,r:"#8a2740"},2],tophat:[[".hhkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkk\
kkd.",".hkkkkkkkkd.",".gggggggggg.","hhkkkkkkkkdd",".dddddddddd."],6,{...K,g:GR[1]},2],deer:[[".....rr.rr.....","......rrr......","....hhfrfftt...","...httffffttd..","..httmffffmtt\
d.","..tttmffffmttd.","..tmttmffmttmd.","bbbbtttmmttttbb","BBBBB.......BBB"],7,{t:"#b07f50",h:"#dcb084",m:"#94673f",d:"#6b4229",b:"#94673f",B:"#6b4229",f:"#c99a68",r:"#d2524a"},2],
boater:[["..hwwwwwwwwwd..","..hwwwwwwwwwd..","..rrrrrrrrrrr..","..bbbbbbbbbbb..","hhwwwwwwwwwwwwd",".ddddddddddddd."],7,{w:"#f3d98a",h:"#fff2c4",d:"#c99a45",r:REDS[1],b:"#2d3557"},
2],cap:[[".......hhttttt....",".....hhtttttttttm.","...hhtttttttttttmm","..htttttttttttttmd",".htttttttttttttmmd","kkkkkkktttttmmmmdd","bbbbbbbkddddddddd.",".BBBBBB..........."],10,
{t:"#5f8a63",h:"#9cc49c",m:"#4a6f4f",d:"#33513a",b:"#3f6346",B:"#2c4230",k:INK},3],party:[["......w......",".....wwv.....","......w......",".....hpd.....",".....hpd.....","....hppp\
d....","....yyyyo....","...hyyyyyo...","...hppppppd..","..hpppppppd..","..yyyyyyyyo..",".hyyyyyyyyyo.",".hppppppppdd.",".wvwvwvwvwvw."],6,{p:"#e85d9a",h:"#ffa6cb",d:"#b03571",y:"#f\
fd84a",o:"#d99a1c",w:WHITE,v:"#cfd6ea"},2],crown:[["y.....y.....y","yy...hyd...yd","hyy.hyyyd.yyd","hyyyyyryyyyyd","hyybyrrrybyyd","hyyyyyryyyyyd","ooooooooooooo"],6,{y:GOLD[1],h:GOLD[2],
d:GOLD[0],o:GOLD[0],r:REDS[1],b:"#4a86dc"},2],santa:[[".....hhhrrr........","...hhrrrrrrrr......","..hrrrrrrrrrrrr....","..hrrrrrrrrrrrrr...",".hrrrrrrrrrrrsrrr..",".hrrrrrrrrrrrss\
rrr.","wwwwwwwwwwwwwwksrr.","wwwwwwwwwwwwwwwkrs.","vvvvvvvvvvvvvvvkwww","...............wwww","................wvv"],7,{h:REDS[2],r:REDS[1],s:REDS[0],w:WHITE,v:"#cfd6ea",k:INK},4],
beanie:[["......www......",".....wwwwv.....","......wvv......","....hhggggd....","...hggggggggd..","..hgggggggggdd.",".hgggggggggggg.",".wwwwwwwwwwwwv.",".hggggggggggdd.","wvwwvwwv\
wwvwwvw","wvwwvwwvwwvwwvv"],7,{g:"#2b8a86",h:"#6fd0c8",d:"#1b5f5e",w:WHITE,v:"#b9c6e2"},3],lily:[[".......h.......","..h...hph...h..","..hp.hpppd.ph..","..hpphpppdhpd..","hp.hphppp\
dpd.pd","hpphphpyphpdppd",".hppphyyyhpppd.","gGGGGGGGGGGGGGg",".ggggggg.ggggg."],7,{p:"#ff9dc4",h:"#ffe0ec",d:"#d8658f",y:"#ffd34d",G:"#5cc064",g:"#2f7a44"},2],sparkler:[["...s.y.s\
.....","....yWy......","..s.WWW.s....","....yWy......","...s.y.s.....",".....n.......","....hnkkk....","..hhkkkkkkk..",".hkkkkkkkkkd.",".kkkkkkkkkkd.",".yyyyyyyyyyy.","hhkkkkkkkkkd\
d",".ddddddddddd."],6,{...K,y:"#ffd34d",W:"#fffbe0",s:"#ff9a4a",n:"#b9bccf"},2],frog:[["..gg...gg..",".gWkg.gWkg.",".ggggggggg.","hggggggggg.","kkkkkkkkggd",".gggggggggd",".yyyyyyg\
gdd",".gd.gggd.gd"],5,{g:"#5cb85a",h:"#a6e08e",d:"#357a3c",W:WHITE,k:INK,y:"#d9f2a8"},1],cosy:[["......pp.......",".....phpp......","......pp.......",".....hyyyd.....","...hhyyyyyy\
d...","..hyyyyyyyyyd..",".hyyyyyyyyyydd.",".wwbwwbwwbwwbw.",".bbwbbwbbwbbwb.",".hyyyyyyyyyydd.","hyyyyyyyyyyyydd","dydydydydydydyd"],7,{p:"#ff9dc4",h:"#ffe9a8",d:"#d08a1c",y:"#ffcf\
4a",w:WHITE,b:"#3f7fd8"},3],knots:[["......hwwwwww......","....hwwwwwwwwwv....","...wwwbbwwwwbbwv...","..wwwwbbwwwwbbwwv..","w.kwwwwwwbbwwwwwk.w","wwwkwwwwwbbwwwwkwww",".wwkwbbwwww\
wbbwkwv.","wwwkwbbwwwwwbbvkwvv","w.kvvvvvvvvvvvvvk.v"],9,{w:WHITE,h:WHITE,v:"#b9c6e2",b:"#4a86dc",k:INK},3],leaf:[[".........hhh......o","......h.hrrrr.r..o.","....hhrrrrrrrrrro..",
"..hhrrrrrrrrrroorr.","hhrrrrrrrrooorrrrd.","hooooooooooddddddd.",".dddddoddddoddddd..","...dddddoddddodd...",".....d...ddd.d....."],9,{r:"#ee7a28",h:"#ffb860",o:"#8f3a14",d:"#cf5a\
1e"},3],bat:[[".......v...v.......","..w....vv.vv....w..",".wvw..hvvvvvd..wvw.","wvvvw.hvvvvvd.wvvvw","wvvvvwhkkvkkdwvvvvw","wvvwvvhvvvvvdvvwvvw","wvw.wvvvwvwvdvw.wvw","ww...wwvvvv\
vww...ww","w.....wwvvvww.....w"],9,{v:"#8a66c0",h:"#b796e6",d:"#66479a",w:"#4f3680",k:INK},3],postie:[["..hhhhhhh..",".hbbybbbbs.","hbyyyyybbbs",".bbyyybbbs.",".bbybybbbs.",".rrrrr\
rrqq.","kkkkkk....."],5,POST,1],squire:[[".......hhttttt....",".....hhtttttttttm.","...hhtttttttttttmm","..htttttttttttttmd",".htttttttttttttmmd","kkkkkkktttttmmmmdd","bbbbbbbkdddd\
ddddd.",".BBBBBB..........."],10,{t:TWEED[1],h:TWEED[2],m:"#87603f",d:TWEED2[0],b:TWEED2[1],B:TWEED2[0],k:INK},3],ace:[["....hllll....","..hllllllll..",".hlllllllllll",".kkkkklllll\
ll","kbbkbbkllllll","kbbkbbkkkkkkk",".kk.kk.llllll","........lllll","........dllld","........dlld."],5,{l:HIDE[1],h:HIDE[2],d:HIDE[0],k:"#c98f4e",b:"#bfe6ff"},5],bubbly:[["..hccccd\
..","..hccccd..","...cccd...","..wwwwww..",".hyyyyyyd.",".hyyyyyyd."],5,{c:"#c99a62",h:"#ecc792",d:"#8f6436",w:STEEL[1],y:GOLD[1]},1],jack:[[".............ww.","..........wwwwv.","\
........wwwwv...","...hrrrrwwv.....",".hrrrrrrrrrrd...","hrrrrrrrrrrrrd..",".yyyyyyyyyyyy..."],7,{r:REDS[1],h:REDS[2],d:REDS[0],w:WHITE,v:"#cfd6ea",y:GOLD[1]},2],carrot:[["..G.....\
.G...",".GGg..G..GGg.",".GGg.GGg.GGg.","G.GGgGGg.Gg.G","GG.GgGGgGGgGG","gGGgGGGgGgGGg",".gGGgGGGgGGg.","..ggGgGgGgg..","....ggggg...."],6,{g:"#2f8a4c",G:"#6fd07a"},2],bather:[["..h\
wwwwwwwwwd..","..rrrrrrrrrrr..","..hwwwwwwwwwd..","hhwwwwwwwwwwwwd",".ddddddddddddd."],7,{w:"#f3d98a",h:"#fff2c4",d:"#c99a45",r:"#2d3557"},2],scarecrow:[["........kk....",".......k\
kkk...",".....yykWkk...","........kkkk..","....httttkkkk.","...htttttkd...","...hpptttd....","..rrrrrrrrr...","hhtttttttttttd",".ddtddddtddd.."],6,{t:"#8a6a3c",h:"#b8945a",d:"#5f46\
24",r:"#c2452a",k:"#23222f",W:WHITE,y:"#ffc531",p:"#5b8fc4"},2],phantom:[[".hhkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkkkkd.",".hkkkkkkkkd.",".rrrrrrrrrr.","hhkkkkkkkkdd","\
.dddddddddd."],6,{...K,r:"#8a2740"},2],nutcracker:[["....rww....","...rrwww...",".hkkkkkkkd.",".hkkkykkkd.",".hkkyyykkd.",".hkkkykkkd.",".hkkkkkkkd.",".hkkkkkkkd.",".yyyyyyyyy.","d\
ddddd....."],5,{...K,y:GOLD[1],r:REDS[1],w:WHITE},2]}),HATS["cap|front"]=[[".....hhttmm....","...hhtttttttm..","..httttttttttm.",".httttttttttttm",".kkkkkkkkkkkkk.","bbbbbbbbbbbbbb\
B",".BBBBBBBBBBBBB."],7,HATS.cap[2],2],HATS["squire|front"]=[HATS["cap|front"][0],7,HATS.squire[2],2];for(const k of["cap","squire"])HATS[k].front=k+"|front";for(const k of["leaf",
"bat","beanie","cosy","knots","santa","crown","lily"])HATS[k+"|front"]=[...HATS[k].slice(0,3),HATS[k][3]-1],HATS[k].front=k+"|front";for(const[id,rows]of[["ace",[".....hhlllld.....",
"...hhllllllldd...","..hllllllllllld..",".hlkkkkklkkkkkld.",".lkkbbbkkkbbbkkd.",".l.............d.","hl.............ld","hl.............ld","hl.............ld","hl.............ld",
".l.............d.",".dd...........dd."]]])HATS[id+"|front"]=[rows,8,HATS[id][2],8],HATS[id].front=id+"|front";const onTop={monocle:(d,P,S,side,X)=>{const x=side?X(27):26;level(x,side?
28:26,(x2,y2)=>{for(const[i,j]of[[-1,-3],[0,-3],[1,-3],[-3,-1],[-3,0],[-3,1],[3,-1],[3,0],[3,1],[-1,3],[0,3],[1,3],[-2,-2],[2,-2],[-2,2],[2,2]])put(d,x2+i,y2+j,GOLD[1]);for(const j of[
4,5,6])put(d,x2+(side&&P.face<0?-2:2)+(j>5?1:0),y2+j,GOLD[0])})},rose:(d,P,S,side,X)=>{if(S.o.held||P.beak>.75)return;const b=Math.round(P.beak*1.6),r=(a,b2)=>{part(d,l=>{rect(l,a-
2,b2-3,5,6),rect(l,a-3,b2-2,7,4)},REDS,{tidy:!1});for(const[i,j,c]of[[-1,-2,2],[-2,-1,2],[0,-1,0],[1,-1,0],[-1,0,0],[1,0,2],[0,1,0],[2,1,0],[-2,1,0]])put(d,a+i,b2+j,REDS[c])};if(!side)
return level(CX,31,(x,y)=>{line(d,x-6,y+3+b,x+7,y+3+b,INK,3),rect(d,x-7,y+3+b,14,1,GREEN[1]),part(d,l=>rect(l,x-8,y+1+b,2,2),GREEN,{tidy:!1}),r(x+9,y+2+b)});line(d,X(15.4),25,X(17),
28,INK,3),line(d,X(15.4),25,X(17),28,GREEN[1]),line(d,X(18.4),33+b,X(20.4),39+b,INK,3),line(d,X(18.4),33+b,X(20.4),39+b,GREEN[1]),part(d,l=>rect(l,X(18)-(X(1)>10?2:1),35+b,3,2),GREEN,
{tidy:!1}),put(d,X(18.4),32+b,GREEN[1]),r(X(14),22)}};function sidekickCape(C){const X0=[29.4,31.5,35,39,43.5,48,52.5,57,61,64.6,67.8,70.4],Y0=[37,34.8,33.6,34,35.2,35.2,34,32.4,31,
30,29.4,29.4];return(d,P,X)=>{const t=(X.o.f||0)*TAU/24,h=.5*Math.sin(t/2),u=P.toe?1:clamp(Math.max((P.wing-.1)*2.6,-P.dy/5,Math.abs(P.rot||0)*4)),low2=Math.min(52-P.by,X.low(52)),
k=P.tail*(1-u),wind=(x,y)=>[x,y+clamp((x-41)/24)*2.2*Math.sin(t-(x-41)*.3)],at2=(a,b)=>a.map((p,i)=>[lerp(p[0],b[i][0],u),Math.min(low2,lerp(p[1],b[i][1],u))]),hang=[[29.4,37],[31.5,
34.4],[35,32.8],[39,33.2],[43,34.8],[47,35.8],[50.6,35.2+k*.5],[54,33.4+k],[57,32.6+k],[59.2,34.4+k],[61+h*.4,38.4],[63+h,43.4],[66+h,47.8],[62+h,46.6],[59+h,49.4],[55.4,46.4],[51,
47.6],[45,42.6],[38,40.4],[31,39.8]],fly=[...X0.map((x,i)=>wind(x,Y0[i])),wind(68.6,33),wind(70.6,36.6),wind(66,36.4),wind(60,38.4),wind(53,40),wind(45.6,40),[38,40],[31,39.8]],folds=[
[[[50,37.4],[51.6,40],[52.6,42.6],[53.4,45]],[[47,37],[53,36.4],[58.6,34.8],[64,33.6]]],[[[56,35+k],[57.6,38.4],[59+h*.5,41.6],[60.6+h,45]],[[55,38],[59,36.6],[62.6,35.2],[66.4,34.4]]]];
X.body(()=>{part(d,l=>blob(l,at2(hang,fly)),C);for(const[a,b]of folds){const f=at2(a,b.map(q=>wind(...q)));for(let i=0;i<3;i++)line(d,...f[i],...f[i+1],C[0])}})}}const cloak=C=>(d,P,X)=>{
const s=1.4*Math.sin((X.o.f||0)*TAU/24),u=P.wing>.3||Math.abs(P.l1x)>1?4:0;X.body(()=>{part(d,l=>poly(l,[[30,36],[38,33.4],[48,31-u*.4+s*.4],[58,27-u*.7-s*.5],[68,24-u+s],[66,29-u],
[70,33-u+s],[66,37-u*.6],[67,42-u*.5-s],[57,42-u*.3],[46,44],[34,42]]),C),line(d,44,35,65,29.4-u,C[0]),line(d,46,38,64,36-u*.7,C[0])})},drape=(C,lining)=>(d,P,X)=>{const s=Math.max(
-2,Math.min(3,P.vx*.8+(Math.abs(P.l1x)>1?2:0))),y=Math.min(53-P.by,X.low(53));X.body(()=>{part(d,l=>poly(l,[[31,37],[38,35.6],[48,35.6],[56,36],[61+s*.5,42],[63+s,y-1],[59+s,y],[57+
s,y-2],[53+s,y],[50+s,y-2],[46+s,y-1],[39,47]]),C,{tidy:!1}),line(d,32,38,39,47,lining[1]),line(d,39,47,46+s,y-1,lining[1]);for(const[a,b]of[[50,50],[55,57]])line(d,a,41,b+s,y-3,C[2])})},
frontOf=(X,d,C,edge=28)=>paintOver(d,X,(x,y,z)=>z===1&&x<edge-(y-38)*.12?C:null),BATWING=[[[37,44],[43,37.4],[63,35.6],[60,41],[54,45],[45,47]],[[40,43],[45,20],[64,8],[66,21],[60,
32],[51,42]]],batWing=(d,k,C,B,size=1)=>{const[S,K2,A2,E2,D,R]=BATWING[0].map(([x,y],i)=>[lerp(x,BATWING[1][i][0],k),lerp(y,BATWING[1][i][1],k)].map((v,j)=>lerp([39,44][j],v,size))),
arch=(p,q)=>{const c=[lerp((p[0]+q[0])/2,K2[0],.33),lerp((p[1]+q[1])/2,K2[1],.33)];return Array.from({length:6},(_,i)=>{const t2=(i+1)/7,v=1-t2;return[v*v*p[0]+2*v*t2*c[0]+t2*t2*q[0],
v*v*p[1]+2*v*t2*c[1]+t2*t2*q[1]]})},skin=part(d,l=>poly(l,[S,K2,A2,...arch(A2,E2),E2,...arch(E2,D),D,...arch(D,R),R]),[C[1],C[1],C[1]],{tidy:!1}),t=layer(),away=p=>[K2[0]+(p[0]-K2[0])*
9,K2[1]+(p[1]-K2[1])*9];poly(t,[K2,away(A2),away(E2)],3),poly(t,[K2,away(E2),away(D)],2);for(let i=0;i<skin.length;i++)skin[i]&&(d[i]=C[t[i]||1]);for(let i=0;i<skin.length;i++)skin[i]&&
(!skin[i+104]||!skin[i+1]||!skin[i+104+1])&&(d[i]=C[4]);const f=layer();for(const p of[E2,D])line(f,K2[0],K2[1],lerp(K2[0],p[0],.94),lerp(K2[1],p[1],.94),1);for(let i=0;i<f.length;i++)
f[i]&&skin[i]&&(d[i]=B[0]);const arm=part(d,l=>{curve(l,[S,[lerp(S[0],K2[0],.33)-1.5,lerp(S[1],K2[1],.33)],[lerp(S[0],K2[0],.67)-1.5,lerp(S[1],K2[1],.67)],K2],lerp(4.6,5.4,k),lerp(
3.4,2.6,k)),curve(l,[K2,[lerp(K2[0],A2[0],.33),lerp(K2[1],A2[1],.33)-.6],[lerp(K2[0],A2[0],.67),lerp(K2[1],A2[1],.67)-.6],A2],2.4,1),poly(l,[[K2[0]-1.4,K2[1]],[K2[0]-1.6,K2[1]-3],[
K2[0]+1,K2[1]-.6]])},B,{tidy:!1}),root2=layer();ell(root2,S[0],S[1]+1.4,4.4,3.4,1);for(let i=0;i<root2.length;i++)root2[i]&&d[i]&&(d[i]===INK||arm[i])&&(d[i]=B[1])},SOOT=["#1f1c2b",
"#3b3750","#6d678c"],COALS=["#141220","#282438","#464060"],BLOOD=["#96202f","#d8343f","#f4726c"],WINE=["#5c1626","#8e2434","#b8434c"],EMBER=["#c4561c","#ff8b2b","#ffd34d"],FLAMES=[
"#a51f2f","#ee5a2e","#ffc24a"],BURNING=["","#8a1a22","#b8262e","#e04a2c","#ff9a35"];Object.assign(SUITS,{tux:{c:[null,LINEN,COAL,COAL],down:COAL,on:(d,P,X)=>{frontOf(X,d,LINEN,29),
X.body(()=>{for(const y of[42,45])put(d,27,y,INK)})},over:(d,P)=>bowAt(d,P,COAL),mark:(d,P)=>{P.wing<.12&&rect(d,38,42,3,1,WHITE)}},shirt:{c:[null,WET,WET,WET2],down:WET2,over:(d,P)=>{
const{q}=ringAt(P,.5),[x,y]=q(-2,0);part(d,l=>{poly(l,[[x-5,y-2],[x,y-2],[x-1,y+3]]),poly(l,[[x+1,y-2],[x+7,y-2],[x+4,y+4]])},WET,{tidy:!1})}},squire:{c:[null,CREAM,TWEED,TWEED2],down:TWEED2,
on:(d,P,X)=>paintOver(d,X,(x,y,z)=>z===1&&(Math.round(x)%5===0||Math.round(y)%5===0)?TWEED2:null),over:(d,P)=>{const{q}=ringAt(P,.48),[x,y]=q(-1.6*clamp(P.face,-1,1),1);level(x,y,(x2,y2)=>inked(
d,x2-3,y2-2,["ww.k.ww","wwkgkww",".whggw.","..kgk..","..hgg..","..ggd..","..hgd..","...d..."],{w:"#fbefd2",g:"#3f7a56",h:"#6fae84",d:"#28523a",k:INK}))},mark:(d,P)=>{P.wing<.12&&part(
d,l=>ell(l,44,42.8,2.6,1.6),HIDE,{tidy:!1,ink:HIDE[0]})}},ace:{c:[null,HIDE,HIDE,TWEED],down:TWEED,back:(d,P,X)=>{const{q}=ringAt(P),[x,y]=q(2,0),s=Math.sin((X.o.f||0)*TAU/24)*1.2;
part(d,l=>curve(l,[[x,y],[x+6,y+2],[x+10,y-s],[x+14,y+1+s]],2.4,3),LINEN),part(d,l=>curve(l,[[x,y],[x+6,y-3+s],[x+10,y-1-s],[x+17,y-5+s]],2.4,3.4),LINEN)},over:(d,P)=>ribbon(d,P,LINEN,
1.8),on:(d,P,X)=>X.body(()=>{line(d,28,38,31,47,HIDE[0]);for(const y of[40,43,46])put(d,27+(y-40)*.3,y,GOLD[1])})},rubber:{c:[["#d99a18","#ffd23f","#fff3a8"],["#d99a18","#ffd23f","\
#fff3a8"],["#d99a18","#ffd23f","#fff3a8"],["#d99a18","#ffdb5e","#fff3a8"],["#c4461c","#ff7a2f","#ffb06a"],["#d99a18","#ffd23f","#fff3a8"],["#b87d10","#e0b02e","#ffd95e"]],on:(d,P,X)=>X.
body(()=>{rect(d,27,40,1,4,WHITE),put(d,28,39,WHITE)})},swan:{c:[["#c3cbe0","#f8faff",WHITE],["#c3cbe0","#f8faff",WHITE],["#c3cbe0","#f8faff",WHITE],["#b3bcd8","#e6ebf8",WHITE],["#\
c4561c","#ff8b2b","#ffb46b"],["#17142b","#35314a","#575272"],["#0f0d1c","#26233a","#3d3956"]],face:(d,P,S,side,X)=>{side&&poly(d,[[24.4,26.4],[21,28],[21,31],[24.4,32]].map(([x,y])=>[
X(x),y]),INK)},hat:(d,P,S,side,X)=>{const off=offHead(P);if(!off)return still2(d,HATS.crown);const[u,v]=at(CX,23.4);still(()=>hatArt(d,HATS.crown,Math.round(lerp(u,u+17,off)),Math.
round(lerp(v,56,off)),!1))}},hero:{c:[null,["#b8791a","#ffc83a","#ffeb9c"],REDS,["#1f6a3a","#38a058","#86d894"],null,["#17512c","#2b8447","#63bf78"],["#123f22","#1f6a3a","#38a058"]],
down:REDS,eye:WHITE,face:(d,P,S,side,X)=>{const l=layer();poly(l,side?[[21,26.2],[25,25],[29,25.4],[34.4,23],[33,27],[30,29.6],[27,30.6],[24,30.6],[21,29.4]].map(([x,y])=>[X(x),y]):
[[21,24],[26,25],[29.5,25.8],[33,25],[38,24],[38,28.4],[34,30],[31.4,29.6],[29.5,28.6],[27.6,29.6],[25,30],[21,28.4]]),l.forEach((v,i)=>{v&&d[i]&&d[i]!==INK&&(d[i]="#1c1a28")})},on:(d,P,X)=>{
sidekickCape(["#b8791a","#ffc83a","#ffeb9c"])(d,P,X),X.body(()=>{const l=layer();for(const y of[38,40,42,44])rect(l,24+(y>43||y<39?1:0),y,3,1);l.forEach((v,i)=>{v&&REDS.includes(d[i])&&
(d[i]="#ffc83a")}),part(d,l2=>ell(l2,30.6,42.6,3.3,3.3),["#1c1a28","#1c1a28","#1c1a28"],{tidy:!1}),art(d,29,41,["##.","#.#","#.#","##."],{"#":"#ffeb9c"})})}},devil:{...{c:[SOOT,EMBER,
SOOT,SOOT,null,BLOOD,WINE],eye:"#ffc24a",sly:1,down:COALS,back:(d,P,X)=>X.body(()=>{const s=Math.sin((X.o.f||0)*TAU/48)*1.6+P.tail+7*clamp(P.wing*1.4);part(d,l=>curve(l,[[52,42],[63,
42],[69,36+s*.4],[65,29+s]],2.2,1.6),SOOT),part(d,l=>poly(l,[[65,22+s],[68,27.4+s],[65.4,27+s],[62.4,28.4+s]]),FLAMES,{tidy:!1}),P.wing>.12&&inFrame(-5,-1,-8*DEG,39,44,()=>batWing(
d,clamp(P.wing),BURNING.map(c=>c&&mix(c,INK,.4)),COALS,.92))}),far:()=>{},wing:(d,P,WG)=>{if(batWing(d,P.wing<.12?0:clamp(P.wing),BURNING,SOOT),P.arm>.1){const s=part(d,armOf(P.arm),
WG);feathers(d,P,s,WG),P.arm>.4&&(P.fist=fistOf(P,s).map(i=>[i,d[i]]))}},hat:(d,P,S,side,X)=>{const g=(l,C,w,...p)=>part(l,m=>curve(m,p.map(([x,y])=>[side?X(x):x,y]),w,1),C,{tidy:!1});
if(!side){g(d,FLAMES,3,[24.6,24],[21.4,23.4],[20.4,20.6],[21.8,18.2]),g(d,FLAMES,3,[33.4,24],[36.6,23.4],[37.6,20.6],[36.2,18.2]);return}const far=layer();g(far,FLAMES.map(c=>mix(c,
INK,.38)),2.8,[27,24],[25,22.4],[23.8,20.6],[24.6,18.6]);for(let i=0;i<far.length;i++)far[i]&&!d[i]&&(d[i]=far[i]);g(d,FLAMES,3.6,[30.6,25.4],[34.6,24.6],[35.8,20.4],[32.6,17.2])}}},
bubbly:{c:[GOLD,GOLD,["#17452f","#2a6b48","#6fb58a"],["#133a28","#235c3e","#5aa077"],null,null],down:GOLD,on:(d,P,X)=>X.body(()=>{rect(d,27,40,1,5,"#9fdcb8")}),mark:(d,P)=>{P.wing<
.12&&(part(d,l=>rect(l,38,40,11,5),CREAM,{tidy:!1}),rect(d,40,42,7,1,GOLD[0]),put(d,43,41,REDS[1]),put(d,43,43,REDS[1]))}},jack:{c:[null,GOLD,REDS,["#1f3a8a","#3a62c8","#7fa2f0"]],
down:BLUE,on:(d,P,X)=>{paintOver(d,X,(x,y,z)=>z===1&&(Math.floor(x/5)+Math.floor(y/5))%2?CREAM:null),X.body(()=>{heart(d,26,41,REDS[1])})},mark:(d,P)=>{P.wing<.12&&heart(d,41,42,WHITE)}},
pond:{c:[null,["#4fa8c4","#8fd8ea","#dff8ff"],["#24569c","#3f86d0","#8fc8f5"],["#2f8a4c","#5cb85a","#a6e08e"]],down:["#2f8a4c","#5cb85a","#a6e08e"],back:(d,P,X)=>P.rot>.9||X.body(()=>{
for(const[x,h,s]of[[46,15,1],[50,20,0],[54,13,-1]])line(d,x+s,36-h,x,38,INK,3),line(d,x+1+s,36-h,x+1,38,"#5cb85a"),part(d,l=>rect(l,x+s,34-h,3,6),["#5f3a20","#8a5a34","#b8855a"],{tidy:!1})}),
on:(d,P,X)=>paintOver(d,X,(x,y,z)=>z===1&&Math.abs((y+1.3*Math.sin(x*.7+(X.o.f||0)*TAU/24))%4)<.9?["#6db4ea","#bfe6ff",WHITE]:null)},carrot:{c:[["#c4561c","#ff8b2b","#ffc078"],["#c\
4561c","#ff8b2b","#ffc078"],["#c4561c","#ff8b2b","#ffc078"],["#b04a16","#f07a20","#ffae66"]],down:["#c4561c","#ff8b2b","#ffc078"],on:(d,P,X)=>X.body(()=>{for(const[x,y,w]of[[25,41,
5],[29,45,4],[44,47,4],[49,39,4],[36,39,3]])rect(d,x,y,w,1,"#c4561c")})},bather:{c:[null,null,BR,null],on:(d,P,X)=>paintOver(d,X,(x,y,z)=>z!==1?null:Math.floor((x+40)/3)%2?["#1f3a8\
a","#3a62c8","#7fa2f0"]:LINEN)},scarecrow:{c:[null,["#b98a2e","#e8c04f","#fff0a0"],["#3b4a68","#5b7098","#8fa3c8"],["#33405a","#4f6288","#7f93b8"]],down:["#b98a2e","#e8c04f","#fff0\
a0"],on:(d,P,X)=>X.body(()=>{part(d,l=>rect(l,28,42,5,4),REDS,{tidy:!1,ink:"#fff3d6"}),part(d,l=>rect(l,49,37,4,4),GREEN,{tidy:!1,ink:"#fff3d6"})}),over:(d,P)=>{const{q}=ringAt(P,.5);
for(let i=-4;i<=4;i+=1.6){const[x,y]=q(i,1),[u,v]=q(i*1.4,Math.round(i)%2?4:5.4);line(d,x,y,u,v,Math.round(i)%2?"#e8c04f":"#fff0a0")}},mark:(d,P)=>{if(P.wing<.12)for(const y of[41,
43,45])line(d,49,y-1,54,y-2+y%4,"#e8c04f")}},phantom:{c:[null,LINEN,COAL,COAL],down:COAL,on:(d,P,X)=>{frontOf(X,d,LINEN,29),drape(COAL,["#5c1626","#a82740"])(d,P,X)},over:(d,P)=>{ribbon(
d,P,["#5c1626","#8e2434","#b8434c"],1),bowAt(d,P,COAL)},face:(d,P,S,side,X)=>{side&&P.face>0&&part(d,l=>poly(l,[[24,25],[30,24.6],[31.4,28],[29,32.6],[23.4,31]]),LINEN,{tidy:!1}),side||
part(d,l=>poly(l,[[30,23.4],[33.6,23.8],[35.6,27],[35.6,30.6],[33.2,33.4],[30.6,32]]),LINEN,{tidy:!1})}},nutcracker:{c:[null,GOLD,REDS,REDS,null,["#1c2036","#2d3557","#4d5a8c"],["#\
141828","#222944","#3a4674"]],down:LINEN,on:(d,P,X)=>X.body(()=>{line(d,26,39,36,48,WHITE,2);for(const[x,y]of[[26,43],[28,46]])put(d,x,y,GOLD[1])}),mark:(d,P)=>{if(P.wing<.12){rect(
d,36,40,4,2,GOLD[1]);for(const x of[36,38])put(d,x,42,GOLD[1])}},chin:(d,P,S,side,X)=>{part(d,l=>poly(l,(side?[[21,32.4],[27.4,32.4],[27,37],[24.6,39],[22,37]]:[[25,35],[33,35],[31,
39.6],[27,39.6]]).map(([x,y])=>[side?X(x):x,y])),LINEN,{tidy:!1})}},postie:{over:(d,P,X)=>{const p=neck(P),[ax,ay]=along(p,.42),[hx,hy]=hips(P,31,43),x=hx-P.vx*.5,y=Math.min(hy,X.low(
99)-8);for(const k of[-4.6,4.6])line(d,ax+k*.9,ay-(k>0?0:-1),x+k,y,POST.q,1.6);satchel(d,x,y-1,12,8)}}});const still2=(d,h)=>{const[u,v]=at(CX,23.4);M[0]<.85?hatArt(d,h,CX,23.4,!1):
still(()=>hatArt(d,h,Math.round(u),Math.round(v),!1))};{const WIG=["#aeb3cf","#e6e9f6","#ffffff"],LEA=["#4d2c1c","#7a4a2e","#a8714a"],blows=(P,o)=>!o.held&&P.beak<=.6&&P.eye!=="shu\
t"&&P.wing<.3&&P.arm<.1&&!P.rot&&!P.dy&&Math.abs(P.ha)<14&&/^(idle|sway|walk|guard|proud)$/.test(P._?.id||"idle")||/^(stare|announce)$/.test(P._?.id)&&!o.held,AZU=["#274f9c","#3f7a\
d6","#8bb8f7"],crown3=(d,x,y,c)=>art(d,x,y,["c.c.c","ccccc","ccccc"],{c}),lion=(d,x,y,c)=>art(d,x,y,["..cc.c","cccc.c",".cccc.","c.c.cc"],{c});Object.assign(SUITS,{court:{c:[null,LINEN,
null,null,null,REDS,REDS.map(c=>mix(c,INK,.25))],down:null,back:(d,P,X)=>{blows(P,X.o)||P.nohat||X.body(()=>{part(d,l=>poly(l,[[49,24.6],[58,14],[66,21.4],[62.4,23],[62.4,27],[58.4,
28],[57.6,32]]),REDS,{tidy:!1}),art(d,55,21,["y.y.y","yyyyy",".yyy."],{y:GOLD[1]}),part(d,l=>line(l,38,40,59,15,1,2),GOLD,{tidy:!1}),part(d,l=>poly(l,[[58,14.6],[60.4,16.4],[66,12.4],
[60.6,7.6]]),GOLD,{tidy:!1}),line(d,61,8,65,12,GOLD[2])})},on:(d,P,X)=>{},over:(d,P,X)=>{const s=clamp(P.vx*.6,-2,2),lo=Math.min(51.4-P.by*.6,X.low(52)),Q=y=>38+(y-38)*(lo-38)/13.4,
G=GOLD,flat=lo<49,four=(t,x0,y0)=>{const[m,n,p,q2,u2,v2]=M,D=m*q2-n*p;t.forEach((c,i)=>{if(!c||d[i]===INK)return;const a=i%104-16-u2,b=(i/104|0)-20-v2,x=(q2*a-p*b)/D,y=(m*b-n*a)/D;
x>x0!=y>y0&&(d[i]=AZU[Math.max(0,REDS.indexOf(d[i]))])})};X.body(()=>{const E2=[];for(let k=0;k<5;k++){const x=53.6+s-k*6;E2.push([x,lo-3],[x,lo],[x-3.4,lo],[x-3.4,lo-3])}const t=part(
d,l=>{poly(l,[[24.4,41],[28,37.4],[34,36],[45,36.8],[51.6,38.6],[53.6+s,lo-3],[24+s*.6,lo-3],[22.8,46]]);for(let k=0;k<5;k++)rect(l,25+k*6+(k>2?s*.5:0),lo-3,4,3)},REDS,{n:2}),mid=Q(
43.4);four(t,38,mid);const trim=layer();rect(trim,22,lo-4,34,1,G[1]),rect(trim,38,34,1,lo-38,G[1]),rect(trim,22,mid,34,1,G[1]),trim.forEach((c,i)=>{c&&t[i]&&d[i]!==INK&&(d[i]=c)}),
flat?(crown3(d,43,mid-4,WHITE),lion(d,29,mid-4,G[2])):(lion(d,29,38.4,G[2]),crown3(d,43,38.6,WHITE),crown3(d,29,44.4,WHITE),lion(d,43,43.8,G[2])),blows(P,X.o)||(line(d,32,37,36,Q(47),
INK,3),line(d,33,37,37,Q(47),LEA[2],1))});const{q}=ringAt(P,.42);part(d,l=>{for(let i=-5;i<=5;i+=2){const[x,y]=q(i,.6);ell(l,x,y,1.7,2)}},LINEN,{tidy:!1});for(let i=-4;i<=4;i+=2){const[
x,y]=q(i,1);rect(d,x,y,1,2,"#aeb6d2")}const f=clamp(P.face,-1,1),[u,v]=q(-1.6*f,4.4);part(d,l=>ell(l,u,v,1.7,1.7),G,{tidy:!1}),put(d,u,v,REDS[1])},chin:(d,P,S,side,X)=>{if(blows(P,
S.o))if(side){part(d,l=>{rect(l,Math.min(X(17),X(-7)),31.6-.5,25,2)},GOLD,{tidy:!1}),part(d,l=>poly(l,[[X(-6),31.6-1],[X(-12),31.6-4],[X(-12),31.6+5],[X(-6),31.6+2]]),GOLD,{tidy:!1}),
rect(d,X(-11),31.6-3,1,7,GOLD[2]),rect(d,X(5),31.6-1,1,3,GOLD[2]),part(d,l=>poly(l,[[X(12),31.6+3],[X(-3),31.6+3],[X(-3),31.6+13],[X(0),31.6+11],[X(4.5),31.6+14],[X(9),31.6+11],[X(
12),31.6+13]]),REDS,{tidy:!1}),rect(d,Math.min(X(12),X(-3)),31.6+3,16,1,GOLD[1]);const cx=X(4.5);art(d,cx-3,31.6+5,["y.y.y.y","yyyyyyy",".yyyyy."],{y:GOLD[1]})}else part(d,l=>poly(
l,[[23,35],[36,35],[36,46],[33,44],[29.5,47],[26,44],[23,46]]),REDS,{tidy:!1}),art(d,26,38,["y.y.y.y","yyyyyyy",".yyyyy."],{y:GOLD[1]}),part(d,l=>ell(l,29.4,32,4.4,4.2),GOLD,{tidy:!1}),
ell(d,29.4,32,2.6,2.4,GOLD[0]),ell(d,29.4,32.4,1.4,1.4,INK)},hat:(d,P,S,side,X)=>inFrame(0,side?-1:-2,0,0,0,()=>{const U=x=>side?X(x):58.8-x,sw=clamp((P.vx||0)*-.5,-2,2),Z=[[27,22],
[27,17],[29.6,13],[34,10.6],[39,10.8],[43,13.4],[44,17]].map(([x,y],i)=>[x+sw*i*.25,y]),R=[1,2,2.7,3,2.8,2.2,1.2],cap=part(d,l=>{blob(l,[[U(23),23],[U(23.6),19.6],[U(29),17.6],[U(35),
18.4],[U(39.4),21.6],[U(39.6),26],[U(36.4),27],[U(34.4),24]])},AZU,{n:2});for(const[a,b,c,e]of[[30,23,32,19],[34,23,36.6,20]]){const t=layer();line(t,U(a),b,U(c),e,AZU[0]),t.forEach(
(c2,i)=>{c2&&cap[i]&&d[i]!==INK&&(d[i]=c2)})}part(d,l=>{for(let k=0;k<=24;k++){const u=k/4,i=Math.min(5,Math.floor(u)),v=u-i;ell(l,U(lerp(Z[i][0],Z[i+1][0],v)),lerp(Z[i][1],Z[i+1][1],
v),lerp(R[i],R[i+1],v),lerp(R[i],R[i+1],v))}},WIG,{n:1,tidy:!1});for(let i=0;i<6;i++)line(d,U(Z[i][0]),Z[i][1],U(Z[i+1][0]),Z[i+1][1],"#c4c9e2");for(const[x,y,k]of[[26,15,-1],[30,10,
-1],[35,8,0],[40,9,1],[31,15,1],[36,13,1],[40,13,1]])rect(d,U(x+sw),y,1,1,"#aeb3cf");part(d,l=>rect(l,Math.min(U(22.4),U(35.4)),23,14,2),GOLD,{tidy:!1});for(const x of[31,34])rect(
d,U(x),24,1,1,REDS[1]);part(d,l=>ell(l,U(27),22.6,1.8,1.8),REDS,{tidy:!1}),put(d,U(27)-1,22,WHITE)})}})}const A={},back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v==
"function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{A[id]={group,name,len:48,...def,outro:def.outro||def.intro&&
back(def.intro)}},EGG="Easter eggs",step=(f,v,n,lift)=>{const foot=k=>{k=(k%n+n)%n;const h=n/2;return k<h?[v*(k-h/2),0]:[v*(h/2-(k-h)),-lift*arc((k-h)/h)]},[a,b]=foot(f),[c,e]=foot(
f+n/2);return{l1x:a,l1y:b,l2x:c,l2y:e,toe:1.5}},breathe=f=>({sq:wave(f,2)>.3?1:0}),pose=(a,k)=>Object.fromEntries(Object.entries(a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),
glide=(f,...k)=>{let i=0;for(;i<k.length-2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],u=b>a?ramp(f,a,b):1,o={},from=p.face??1,to=q.face??1,turns=from*to<0,back2=to<0,v=back2?
u:1-u,T={face:ease(ramp(v,0,.55)),hx:ease(ramp(v,.1,.85)),hy:ease(ramp(v,.4,1)),ha:ease(ramp(v,.4,.95)),wing:ease(ramp(v,.7,1))},at2=n=>turns&&n in T?back2?T[n]:1-T[n]:ease(u);for(const n of new Set(
[...Object.keys(p),...Object.keys(q)]))if(n in REST){let a0=p[n]??REST[n],b0=q[n]??REST[n];if(turns&&(n==="hy"||n==="ha")){const up=ease(ramp(v,0,.45));back2?a0=lerp(a0,0,up):b0=lerp(
b0,0,up)}o[n]=lerp(a0,b0,at2(n))}else o[n]=(u<.5?p:q)[n];return turns&&(o.hy=(o.hy??0)-2.4*arc(ramp(v,0,.7))),o},plus=(...p)=>{const o={};for(const q of p)for(const k in q)o[k]=typeof q[k]==
"number"&&k in o&&k!=="face"?o[k]+q[k]:q[k];return o},lines=(d,P,f)=>{const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[[-4,-8,[".#","#."]],[-8,-4,["##.","..#"]],[-10,1,["##"]],[-7,
6,["..#","##."]]])art(d,x+i-n,y+j,r,{"#":"#cfc8ff"})},says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-5,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),
shout=(d,x0,y0,t,k,c="#ffd166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},
honks=(f,...at2)=>+at2.some(s=>f>=s-1&&f<s+9),pointer=(d,x,y)=>inked(d,x,y,["#","##","###","####","#####","######","#######","####","#.##","...##","...##"],{"#":WHITE}),VANE=[[0,0],
[2.4,-3],[2,-8],[0,-10],[-2,-7],[-1.8,-3]],feather=(d,x,y,a=0,o)=>inFrame(x,y,a,0,0,()=>{const C=coat(o);part(d,l=>{blob(l,VANE),line(l,0,0,-.6,2.6)},C,{tidy:!1}),line(d,.4,.6,.6,-7,
mix(C[0],INK,.3)),line(d,0,1,-.6,2.6,"#f3ead0")}),plume=(d,k,x,y,s=1,o,air)=>{const lands=Math.ceil((54-y)/.85),out=air?18:lands+7;if(k<0||k>out+6)return;const t=Math.min(k,lands),
flat=air?0:ease(ramp(k,lands-5,lands)),a=lerp(Math.sin(t/4)*.9+s,Math.sign(s)*Math.PI/2,flat),low2=Math.max(...VANE.map(([u,v])=>u*Math.sin(a)+v*Math.cos(a))),w=layer(),thin=1-ramp(
k,out,out+7);feather(w,x+s*Math.min(12,t*.5)+Math.sin(t/4)*4,Math.min(55-low2,y-6*arc(Math.min(1,t/12))+t*.85),a,o),w.forEach((c,i)=>{c&&(thin===1||!d[i])&&(d[i]=thin===1?c:c.slice(
0,7)+Math.round(255*thin).toString(16).padStart(2,"0"))})},climb=(d,x,half,fn,rate=1.25)=>{const at2=clamp(x,half-16+1,88-half-2),down=Math.round(Math.abs(x-at2)*rate);if(!down)return fn(
d,x);const t=layer();fn(t,at2),lower(d,t,down)},lower=(d,t,n=0)=>{const k=Math.round(n)*104,end=8008;for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},sunk=(d,k,h,fn)=>{if(k<=.01)return;
const t=layer();fn(t),lower(d,t,h*(1-k))},coat=o=>{const c=toneOf(o||{});return suitOf(o||{})?.down||c[3]},inBill=(d,P,id,k=1)=>{const[x,y]=tip(P),[gx,gy]=gripOf(id);TURN=P.face,GROWN=
k,AWAY=1,grow(d,k,x,y,l=>ITEMS[id](l,x+gx*P.face,y+gy))},DOWNY=[["#c99a2e","#ffd95e","#fff2ad"],["#5b4030","#8f6b48","#c29a6c"],["#c9833a","#ffb765","#ffe0b0"],["#6f8fae","#a9cdef",
"#dff0ff"],["#8f8bab","#dcd8f0","#ffffff"]],duckling=(d,x,y,f=0,o={})=>climb(d,x,7,(l,a)=>duckie(l,a,y,f,o),1.5),duckie=(d,x,y,f=0,o={})=>{const s=f%8<4?1:0,c=DOWNY[(o.kind||0)%5];
still(()=>{x=Math.round(x),y=Math.round(y);const b=o.walk?s+1:o.sit?0:1,h=-(o.up||0),w=o.flap&&f%4<2?2:0;part(d,l=>{ell(l,x+1.6,y-3.2-b,4,2.6),poly(l,[[x+3,y-5-b],[x+7,y-7-b],[x+6,
y-3-b]]),ell(l,x-1,y-7-b+h,2.7,2.6),rect(l,x-3,y-7-b+h,4,4-h)},c,{tidy:!1}),o.sit||(o.walk?(rect(d,x-1-s,y-1-s,2,2+s,OR[1]),rect(d,x+2+s,y-1-(1-s),2,3-s,OR[1])):(rect(d,x-1,y-1,2,2,
OR[1]),rect(d,x+2,y-1,2,2,OR[1]))),w&&rect(d,x+2,y-6-b,3,2,c[2]),rect(d,x-6,y-6-b+h,3,1,YL[1]),o.open&&rect(d,x-5,y-4-b+h,2,1,OR[0]),o.shut?rect(d,x-3,y-7-b+h,2,1,INK):rect(d,x-2,y-
8-b+h,1,2,INK),o.gear?.(d,x-1,y-10-b+h)})},WINGED={face:-1,hx:7,hy:8,ha:30,wing:.12},outOf=(from,to,thing)=>{const k=f=>Math.min(ramp(f,from-1,from+4),1-ramp(f,to-4,to+1)),at2=(d,f,P)=>{
const n=k(f);if(n>.1){const[x,y]=tip(P);grow(d,n,x,y,l=>thing(l,x,y,P,f))}};return{skin:(d,f,P)=>{P.face<0&&at2(d,f,P)},held:(d,f,P)=>{P.face>=0&&at2(d,f,P)}}},inside=(P,n=8)=>{const a=A[P.
_.id];return clamp(Math.min(P._.age+1-(a.intro?.len||0),P._.left+1-(a.item&&a.back!=="gone"?PULL:0)-(a.outro?.len||0))/n)},faded=(d,k,fn)=>{if(k<=0)return;if(k>=1)return fn(d);const t=layer();
fn(t),t.forEach((c,i)=>{c&&(d[i]=c.slice(0,7)+Math.round(255*k).toString(16).padStart(2,"0"))})},TOSS=9,capOn=(id,hat,a,b)=>{const q=A[id],{pose:pose2,mid,fx,dress}=q,own2=o=>wears(
o||{}).find(k=>SLOTS.head.includes(k)),rest=o=>wears(o||{}).filter(k=>k!=="plain"&&!SLOTS.head.includes(k)),fixed=o=>wears(o||{}).some(k=>SUITS[k]?.hat),fly=f=>f>=a&&f<a+TOSS?(f-a+
1)/(TOSS+1):f>=b&&f<b+TOSS?1-(f-b+1)/(TOSS+1):0,at1=(d,t,k,P,high)=>{const h=HATS[k];if(!h)return;const u=CX+P.hx,v=23.4+P.hy,[x,y]=at(lerp(46,u,t),lerp(41+h[0].length,v,t)-high*arc(
t));still(()=>hatArt(d,h,Math.round(x),Math.round(y),!1))},both=(d,f,P,o,front)=>{const t=fly(f);!t||fixed(o)||(t>=.5===front&&at1(d,t,hat,P,14),own2(o)&&1-t>=.5===front&&at1(d,1-t,
own2(o),P,7))};q.dress=(f,o)=>{const was=dress?.(f,o);return f>=a&&f<b+TOSS&&!fixed(o)?{...was,outfit:[...f>=a+TOSS&&f<b?[hat]:[],...rest(o)].join("+")||"plain"}:was},q.pose=(f,o)=>{
const p=pose2(f,o),w=fixed(o)?0:bump(f,a,a+2,a+3,a+7)+bump(f,b,b+2,b+3,b+7),n=f>=a+TOSS-1&&f<a+TOSS+2?1:0;return{...p,wing:Math.max(p.wing||0,.34*w),tail:(p.tail||0)+Math.round(2*w),
hy:(p.hy||0)+n-2*bump(f,b-3,b,b+2,b+5)}},q.mid=(d,f,P,o)=>{mid?.(d,f,P,o),both(d,f,P,o,!1)},q.fx=(d,f,P,o)=>{fx?.(d,f,P,o),inFrame(P.dx,P.dy,P.rot,38,43,()=>both(d,f,P,o,!0))}},DOWN=(x,y=52,a=-34,m)=>({
...reach(x,y,a),lean:-10,...m}),BOW={hx:-7,hy:11,ha:-34,lean:-13,arm:.2,eye:"shut"},near=P=>tip(P);add("idle","Waiting","Stands there",{pose:f=>({track:1,...breathe(f),hy:wave(f,2,
-.08)>.3?1:0})}),add("sway","Waiting","Wags his tail",{len:96,pose:f=>({...breathe(f),tail:f>48&&f<76?f%4<2?-1:1:0,by:f>46&&f<78?1:0,face:f<10||f>38?1:f<13||f>35?0:-1,eye:f>9&&f<13||
f>35&&f<39?"shut":f>52&&f<74?"happy":"calm"})}),add("stare","Waiting","Catches himself staring, and nods",{len:96,pose:f=>({...breathe(f),face:f>8&&f<58?0:1,...f>60?pose({hx:-2,hy:4,
ha:-14},bump(f,62,68,71,79)):{},eye:f>24&&f<27||f>7&&f<10||f>57&&f<60?"shut":f>46&&f<58?"wide":f>62&&f<78?"shut":"calm"})}),add("guard","Waiting","Keeps an eye out for Gus",{len:128,
pose:f=>{const up=bump(f,6,14,56,64),b=bump(f,72,80,112,122);return{...breathe(f),hy:-4*up-3*b,ha:4*up,face:b>.5?-1:b>.1?0:1,eye:up>.4||b>.4?"open":"calm",lx:up>.8?f%24<12?-1:1:0,tail:b>
.8&&f%8<4?1:0}}}),add("preen","Small moments","Combs his feathers flat",{len:72,once:1,pose:f=>{const k=bump(f,12,20,50,58),n=k>.9?2*Math.sin(f*.9):0;return{face:f<7||f>64?1:f<11||
f>60?0:-1,hx:7*k+n,hy:8*k+Math.abs(n)*.5,ha:30*k,wing:.12*k,eye:k>.3?"shut":"calm",beak:n>.8?.3:0}},fx:(d,f,P,o)=>plume(d,f-38,50,40,1,o)}),add("yawn","Small moments","Yawns behind\
 his wing",{len:56,once:1,pose:f=>{const k=bump(f,6,16,34,44);return{hy:-2*k,ha:14*k,beak:k,arm:1.22*bump(f,2,12,38,50),sq:-Math.round(k),eye:k>.25?"shut":"calm"}}}),add("flap","Sm\
all moments","Stretches his wings",{once:1,pose:f=>{const k=bump(f,4,11,32,41);return{wing:k*(f%6<3?1:.7),hy:-2*k,lean:7*k,by:f>1&&f<5?1:0,eye:k>.5?"happy":"calm",tail:k>.5?f%6<3?1:
-1:0}},fx:(d,f,P,o)=>{plume(d,f-16,44,28,1,o),plume(d,f-24,50,32,1,o)}}),add("drip","Small moments","Shakes himself dry",{len:56,once:1,pose:f=>{const k=bump(f,8,12,34,40),s=f%4<2?
1:-1;return{hx:2*s*k,ha:9*s*k,tail:2*s*k,by:k>.5?1:0,wing:.22*k,sq:-Math.round(k),eye:k>.2?"shut":f>42&&f<52?"open":"calm"}},fx:(d,f)=>{for(let i=0;i<22;i++){const k=f-9-i;if(k<0||
k>11)continue;const a=-Math.PI*hash(i),v=2+1.6*hash(i+30),x=36+Math.cos(a)*(12+v*k),y=36+Math.sin(a)*(6+v*k)+k*k*.14;y<55&&drop(d,x,y)}}});const snail=(d,x,y,f,dir=-1)=>climb(d,x,7,
(l,a)=>{a=Math.round(a);const s=f%16<8?1:0,m=u=>dir<0?a+u:a-u;part(l,t=>{rect(t,Math.min(m(-6-s),m(6)),y-1,13+s,2),rect(t,m(-6-s),y-3,1,2)},["#b98154","#e6b98a","#f8dcb8"],{tidy:!1}),
part(l,t=>ell(t,m(1),y-4.4,4,3.8),["#7a3f8f","#a965c4","#dba0ee"],{tidy:!1}),rect(l,m(1),y-5,2,1,"#7a3f8f"),rect(l,m(2),y-4,1,2,"#7a3f8f"),put(l,m(-7-s),y-5,INK),put(l,m(-5-s),y-5,
INK)});add("snail","Small moments","Lets a snail go first",{len:144,once:1,keep:1,pose:f=>{const k=bump(f,12,20,30,38),x=snailAt(f);return{...pose({hx:-5,hy:8,ha:-24,lean:-8},k),arm:.95*
bump(f,24,34,48,58),hy:8*k+3*bump(f,40,48,84,92),ha:-24*k-16*bump(f,40,48,84,92),face:x<30?1:x<48?0:-1,ly:1,eye:k>.5?"shut":f>118&&f<138?"happy":"calm",tail:f>120&&f<136?f%4<2?1:-1:
0}},fx:(d,f)=>snail(d,snailAt(f),55,f,1)});const snailAt=f=>lerp(-26,100,f/143),chain=(d,x0,y0,x1,y1)=>{for(let i=0;i<=8;i++){const t=i/8;put(d,lerp(x0,x1,t),lerp(y0,y1,t)+3*arc(t),
i%2?GOLD[2]:GOLD[0])}};add("watch","Small moments","Looks at his watch",{len:72,once:1,pose:f=>{const k=bump(f,4,14,52,64);return{arm:.98*k,hy:4*bump(f,12,20,36,42),hx:-1*k,ha:-18*
bump(f,12,20,36,42),face:1,ly:1,eye:f>38&&f<50?"wide":k>.5?"half":"calm",tail:f>40&&f<50?f%4<2?1:-1:0}},fx:(d,f,P)=>{const k=Math.min(shown(P),ramp(f,6,12),1-ramp(f,56,62));if(k<=0)
return;const[x,y]=hand(P);k>.5&&chain(d,33,45,x-2,y-2),grow(d,k,x,y,l=>ITEMS.watch(l,x-3,y+6))}}),add("dust","Small moments","Dusts the place where he stands",{len:80,once:1,item:"\
brush",own:1,at:[8,55],high:1,pose:f=>{const k=bump(f,0,7,58,68),s=Math.sin(f*.55);return{...pose(DOWN(17+3*s,50,-34),k),tail:k>.5?s>0?1:-1:0,eye:k>.5?"shut":f>68?"happy":"calm"}},
held:(d,f,P)=>{const[x,y]=tip(P);ITEMS.brush(d,x-7,y+5)},fx:(d,f,P)=>{if(bump(f,0,7,58,68)>.9){const[x]=tip(P);for(const o of[0,5]){const q=(f+o)%10;q<7&&ell(d,x-14-q,54-q*.6,1.6-q*
.2,1.6-q*.2,DUSTY)}}f>66&&star(d,6,48,f<74?2:1,WHITE)}}),add("sneeze","Small moments","Sneezes, and begs your pardon",{len:72,once:1,pose:f=>{const a=bump(f,4,16,18,20),b=bump(f,18,
20,24,32),c=bump(f,40,48,54,64);return{ha:20*a-26*b-18*c,hy:-3*a+7*b+6*c,hx:2*a-6*b-4*c,lean:5*a-9*b-6*c,beak:a>.4?a:b,wing:.5*b,arm:b>.05?0:.82*c,tail:b>.4?2:0,eye:a>.3||b>.2||c>.3?
"shut":"calm"}},fx:(d,f)=>{const k=f-20;if(k>=0&&k<9)for(let i=0;i<9;i++)raw(d,12-k*(1+hash(i)*1.6),40+(hash(i+9)-.4)*k*2.4,"#d8f0ff");f>38&&says(d,-6,14,"PARDON",Math.min(ramp(f,38,
44),1-ramp(f,66,71)))}}),add("bow","Small moments","Takes a bow",{len:56,once:1,pose:f=>{const k=bump(f,6,18,32,44);return{...pose(BOW,k),arm:.16*k,wing:0,tail:k>.8&&f%6<3?1:0,l1x:-5*
k,eye:k>.2?"shut":"calm"}}}),add("story","Toys and hobbies","Reads a chapter to himself",{len:144,item:"tome",at:[12,55],keep:1,intro:{len:16,bg:(d,f)=>book(d,6,56,ramp(f,4,13),0),
pose:f=>({...glide(f,[0,DOWN(17,50)],[4,DOWN(17,50)],[9,DOWN(14,45,-26)],[15,{hx:-5,hy:5,ha:-24,lean:-4}]),eye:"half",ly:1})},bg:(d,f)=>book(d,6,56,1,f),pose:f=>{const n=lerp(-1,1,
ramp(f%24,3,18)),a=bump(f,88,94,106,112);return{hx:-4+Math.round(n),hy:5-5*a,ha:-24+24*a,lean:-4,ly:1,lx:Math.round(n),arm:.7*a,eye:a>.4?f<104?"wide":"shut":f%48>44?"shut":"half"}}}),
ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0);const sheetOf=(d,n,x=5)=>{part(d,l=>rect(l,x-9,54,20,2),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<n;i++)put(d,x+7-i,54,"#5b55a0")};add(
"letter","Toys and hobbies","Answers his post",{len:112,item:"letter",at:[6,55],pose:f=>{const s=bump(f,4,14,40,48),k=bump(f,56,64,92,104);return{...glide(f,[0,{}],[12,DOWN(13,49)],
[24,{...DOWN(13,47),hy:14}],[38,DOWN(13,49)],[48,{hy:2,ha:-10}],[62,{hy:2,ha:-14}],[96,{hy:2,ha:-14}],[112,{}]),arm:1.02*k,ly:1,lx:k>.8?Math.round(wave(f,3)):0,eye:f>82&&f<98?"happ\
y":s>.5?"calm":k>.5?"half":"calm",tail:f>84&&f<96?f%4<2?1:-1:0}},bg:(d,f)=>ITEMS.letter(d,6,55),fx:(d,f,P)=>{const k=Math.min(shown(P),ramp(f,44,52),1-ramp(f,98,106));if(k>0){const[
x,y]=hand(P);grow(d,k,x,y,l=>ITEMS.note(l,x-3,y+5))}}}),add("stones","Toys and hobbies","Skips a stone",{len:96,once:1,item:"stone",own:1,at:[14,55],bg:(d,f)=>{const k=Math.min(ramp(
f,4,12),1-ramp(f,82,94));k>0&&(ell(d,-2,56,13*k,1.8*k,"#2f62b8"),ell(d,-2,55.7,11*k,1.1*k,"#6cb6f2"))},back:"gone",pose:f=>({...glide(f,[0,{}],[12,{hy:2,ha:-8,eye:"half"}],[22,{hx:3,
hy:-2,ha:18,lean:6,eye:"half"}],[27,{hx:3,hy:-1,ha:18,lean:7,eye:"half"}],[30,{hx:-6,hy:5,ha:-12,lean:-9}],[40,{hx:-3,hy:1}],[70,{hy:0}],[96,{}]),eye:f>30&&f<58?"open":f>58&&f<80?"\
happy":"calm",tail:f>58&&f<78?f%4<2?1:-1:0}),held:(d,f,P)=>{if(f<30){const[x,y]=tip(P);ITEMS.stone(d,x-3,y+3)}},fx:(d,f)=>{const H2=[[30,38,14,4,34],[38,45,4,-3,8],[45,51,-3,-6,5],
[51,55,-6,-8,3]];for(const[a,b,u,v,h]of H2)if(f>=a&&f<b){const t=(f-a)/(b-a);ITEMS.stone(d,lerp(u,v,t),a===30?lerp(36,54,t*t):54-h*arc(t))}for(const[s,x]of[[38,4],[45,-3],[51,-6],[
55,-8]]){const k=f-s;k>=0&&k<10&&splash(d,k+2,x,4)}}}),add("boat","Toys and hobbies","Launches a paper boat",{len:128,item:"boat",at:[4,55],intro:{len:16,pose:f=>({...pose(DOWN(14,
48),bump(f,0,4,6,14))}),bg:(d,f)=>{pondOf(d,go(f,0,12)),ITEMS.boat(d,4,55)}},bg:(d,f)=>{pondOf(d,1,f);const w=Math.round(Math.sin(TAU*f/32));ITEMS.boat(d,Math.round(1+6*Math.cos(TAU*
f/128)-3),54+(w>0?1:0))},pose:f=>{const b=bump(f,40,48,60,68),c=bump(f,88,94,106,114);return{hx:-4*b,hy:7*b+2,ha:-10*b-8,lean:-5*b,beak:b>.8?.5:0,ly:1,arm:.9*c,eye:b>.6?"shut":c>.3?
"happy":"calm",lx:-1}},fx:(d,f,P)=>{if(f>48&&f<62)for(const o of[0,4,8]){const k=(f+o)%12;raw(d,10-k,42+o*.4,"#e6f4ff"),raw(d,9-k,42+o*.4,"#e6f4ff")}}});const pondOf=(d,k,f=0)=>{k<
.06||(ell(d,1,56,15*k,2*Math.min(1,k*1.4),"#2f62b8"),ell(d,1,55.8,13*k,1.2*k,"#6cb6f2"),k>.8&&(rect(d,-7+(f>>3)%3,55,3,1,"#d8f0ff"),rect(d,7-(f>>3)%3,56,2,1,"#d8f0ff")))};add("poli\
sh","Toys and hobbies","Shines your shoe",{flat:1,len:80,item:"shoe",at:[15,55],bg:d=>ITEMS.shoe(d,15,55),pose:f=>{const k=bump(f,4,12,54,62),s=Math.sin(f*.8);return{hy:5+2*k,hx:-3,
ha:-20,lean:-6,by:2*k,dx:Math.round(-4*k),arm:(.8+.07*s)*k,ly:1,tail:k>.8?Math.sign(s):0,eye:f>62&&f<78?"happy":"half"}},fx:(d,f,P)=>{if(bump(f,4,12,54,62)>.3){const[x,y]=hand(P);grow(
d,shown(P),x,y,d2=>part(d2,l=>ell(l,x-1,y-1,3,2),["#d9a23a","#ffd34d","#fff0a0"],{tidy:!1}))}if(f>58)for(const[x,y,o]of[[11,50,0],[19,46,6]])f>58+o&&f<72+o&&star(d,x,y,f<68+o?2:1,WHITE)}}),
ITEMS.tagkey=(d,x,y)=>{line(d,x,y-11,x,y-9,"#8f8bb8"),ITEMS.key(d,x,y),part(d,l=>rect(l,x+2,y-9,7,5),["#d9cfae",PAPER,WHITE],{tidy:!1}),rect(d,x+4,y-7,4,1,REDS[1])},add("keyback","\
Toys and hobbies","Has your key, and a label for it",{len:80,item:"tagkey",own:1,at:[8,55],pose:f=>{const k=bump(f,4,14,62,74);return{...glide(f,[0,{}],[14,{hy:1,ha:4}],[66,{hy:1,ha:4}],
[80,{}]),face:f>22&&f<58?.2:1,tail:f>28&&f<52?f%4<2?1:-1:0,eye:f>26&&f<54?"happy":"calm"}},held:(d,f,P)=>{const[x,y]=tip(P),u=P.face>.5?x:29+P.hx,v=P.face>.5?y:33+P.hy;ITEMS.tagkey(
d,u,v+11)}}),add("puddle","Toys and hobbies","Hops in a puddle when nobody looks",{len:112,once:1,noundo:1,bg:(d,f)=>{const k=Math.min(ramp(f,0,10),1-ramp(f,100,111));k>0&&(ell(d,38,
56,24*k,2.2*k,"#2f62b8"),ell(d,38,55.7,21*k,1.3*k,"#6cb6f2"))},pose:f=>{const j=[[40,50],[54,64],[68,78]].reduce((n,[a,b])=>n+(f>a&&f<b?arc((f-a)/(b-a)):0),0),l=[50,64,78].some(t=>f>=
t&&f<t+3);return{dy:-9*j,by:l||f>37&&f<41?2:0,wing:j>0?.4+.5*j:0,face:f>10&&f<22?-1:f>86&&f<98?0:1,hy:-2*j,l1y:3*j,l2y:3*j,eye:f>8&&f<12||f>21&&f<24?"shut":j>0||l?"happy":f>86&&f<98?
"wide":"calm",tail:j>0?1:0,noshadow:f>6&&f<104?1:0}},fx:(d,f)=>{for(const s of[50,64,78])for(const x of[24,52])splash(d,f-s,x,6)}}),add("tea","Toys and hobbies","Has tea at four",{
len:128,item:"cup",at:[16,55],pose:f=>{const k=bump(f,4,18,96,110),s=bump(f,26,32,42,48)+bump(f,66,72,80,86);return{arm:.8*bump(f,0,6,108,116)+.42*k,ha:8*s,hy:1-2*s,beak:0,ly:k>.2&&
k<.9?1:0,eye:s>.3?"shut":f>50&&f<64||f>88&&f<98?"happy":"calm",tail:f>50&&f<62?f%4<2?1:-1:0}},fx:(d,f,P)=>{const k=bump(f,4,18,96,110),s=bump(f,26,32,42,48)+bump(f,66,72,80,86),[x,
y]=hand(P),u=lerp(16,x-6-s,k),v=lerp(55,y+4-2*s,k);ITEMS.cup(d,u,v),s<.2&&steam(d,f,u,v-8,1,4)}}),ITEMS.stove=(d,x,y)=>{part(d,l=>{rect(l,x-6,y-4,13,1),rect(l,x-6,y-3,1,4),rect(l,x+
6,y-3,1,4)},GOLD,{tidy:!1}),ITEMS.kettle(d,x,y-5)},add("load","Loading a model","Waits for the kettle",{item:"stove",at:[2,55],len:96,bg:(d,f,P)=>{const h=ramp(f,40,70),j=f>56&&f<88?
f%2:0;{const n=inside(P);n>.3&&flame(d,f,2,56,3*n,3*n)}if(part(d,l=>{rect(l,-4,51,13,1),rect(l,-4,52,1,4),rect(l,8,52,1,4)},GOLD,{tidy:!1}),ITEMS.kettle(d,2+j,50),f>24&&f<92&&steam(
d,f,-5,42,1,4),h>.5&&f<90)for(const o of[0,4]){const k=(f+o)%8;raw(d,-8-k,42-k*.4,"#dcd8f0"),raw(d,-8-k,44+k*.1,"#dcd8f0")}},pose:f=>({...breathe(f),hx:-1,hy:f<52?2:0,ha:f<52?-8:0,
ly:f<52?1:0,l1y:f<50&&f%8<3?-2:0,eye:f>56&&f<64?"wide":f>64&&f<88?"happy":f>26&&f<29?"shut":"half",tail:f>62&&f<88?f%4<2?1:-1:0})});const PAPERS=[[-6,52],[0,40],[4,46]],FOLDS=(d,f,P)=>{
const g=f%26;if(f>77||g<8||g>20)return;const[x,y]=tip(P);grow(d,ramp(g,7,11),x,y,l=>ITEMS.note(l,x,y+8))};add("pack","Loading a model","Folds it all into one trunk",{len:134,intro:{
len:12,bg:(d,f)=>ITEMS.trunk(d,2,55,go(f,3,11)),pose:f=>glide(f,[0,DOWN(12,42,-20)],[3,DOWN(12,43,-20)],[7,DOWN(11,37,-12)],[11,{}])},item:"trunk",at:[2,55],bg:(d,f)=>{const o=1-go(
f,82,88)+go(f,126,133);if(o>.2&&f<100)for(let i=0;i<3;i++)ramp(f,20+i*26,24+i*26)>0&&rect(d,-5+i*2,45-i*(1-go(f,76,86)),13,1,i%2?"#d9cfae":PAPER);ITEMS.trunk(d,2,55,clamp(o))},pose:f=>{
const p=bump(f,78,84,112,122),s=f>86&&f<112&&f%8<3?1:0;return{...f<78?glide(f%26,[0,{}],[8,WINGED],[10,WINGED],[18,DOWN(13,41,-24)],[21,DOWN(13,43,-24)],[25,{}]):{},...p>0?pose({...reach(
11,40+s,-70),lean:-14},p):{},eye:p>.5?"shut":f>116?"happy":"calm",wing:p>.5?.2+.3*s:0,tail:s}},skin:(d,f,P)=>{P.face<0&&FOLDS(d,f,P)},held:(d,f,P)=>{P.face>=0&&FOLDS(d,f,P)}}),ITEMS.
pipe=(d,x,y)=>{x=Math.round(x)+2,y=Math.round(y),part(d,l=>{rect(l,x-6,y-1,9,1),rect(l,x-8,y-4,4,5)},WOOD,{tidy:!1})},add("think","Thinking","Smokes a bubble pipe",{len:96,item:"pi\
pe",own:1,at:[10,55],pose:f=>({...breathe(f),hx:0,ha:6+3*wave(f/2),eye:f%48>28&&f%48<34?"shut":"half",arm:.3*bump(f,40,50,80,90),ly:-1}),held:(d,f,P)=>{const[x,y]=tip(P);ITEMS.pipe(
d,x-3,y+2)},fx:(d,f,P)=>{const[x,y]=tip(P);for(let i=0;i<4;i++){const k=(f+i*24)%96,born=P._.age-k,end=Math.min(60,P._.age+P._.left-PULL-born-3);if(born<0||end<14)continue;if(k>end){
if(k<end+3)for(const[u2,v2]of[[-3,0],[3,0],[0,-3],[0,3]])raw(d,lerp(x-8,8+6*Math.sin(end/9+i),Math.min(1,end/20))+u2,y-4-end*.6+v2,"#d8f0ff");continue}const r=Math.min(3.2,.8+k*.07),
u=lerp(x-8,8+6*Math.sin(k/9+i),Math.min(1,k/20)),v=y-4-k*.6;part(d,l=>ell(l,u,v,r,r),["#a9d8f8","#d8f0ff",WHITE],{ink:"#5b9bec",tidy:!1})}}}),add("pace","Thinking","Walks up and do\
wn, wings behind his back",{len:96,speed:.9,pose:f=>({...step(f,.9,16,3),hy:3+(f%8<2?1:0),by:f%8<2?1:0,ha:-10,hx:-1,wing:-.05,eye:f%48>40?"shut":"half",tail:f%16<8?0:1})});const alike=(d,k)=>{
for(let i=0;i<Math.round(9*k);i++)rect(d,1+i,55,1,1,i<3?"#f0c04a":"#3fae86")};add("ponder","Thinking","Asks the duck in the puddle",{len:128,intro:{len:14,pose:f=>pose({hx:-7,hy:12,
ha:-30,lean:-9},go(f,2,13)),bg:(d,f)=>puddle(d,1.3*go(f,0,12),f,5),fx:(d,f)=>alike(d,go(f,7,13))},bg:(d,f)=>puddle(d,1.3,f,5),pose:f=>{const n=[56,66].reduce((q,s)=>q+bump(f,s,s+3,
s+4,s+8),0),t=bump(f,20,26,40,46);return{hx:-7,hy:12+3*n,ha:-30+14*t,lean:-9,ly:1,eye:f>76&&f<100?"happy":f>104&&f<107?"shut":"calm",tail:f>78&&f<96?f%4<2?1:-1:0,beak:f>8&&f<18&&f%
4<2?.4:0}},fx:(d,f,P)=>{const s=f>60&&f<78?1:0;for(let i=0;i<9;i++)(i+(f>>2))%5&&rect(d,1+i,55,1,1,i<3?"#f0c04a":"#3fae86");if(f>46&&f<56||s)for(const r of[1,2])rect(d,5-r*4-f%4,55,
2,1,"#d8f0ff"),rect(d,5+r*4+f%4,55,2,1,"#d8f0ff");bubble(d,-6,12,11,11,(x,y)=>word(d,x+4,y+3,f<56?"?":"!","#5b55a0"),f<56?bump(f,10,14,44,48):bump(f,76,80,100,106))}});const glassOf=(d,P)=>{
const k=clamp((P.arm-.38)*3.4);if(k>.1){const[x,y]=hand(P);grow(d,k,x,y,l=>inFrame(0,0,-50*DEG,x,y,()=>ITEMS.lens(l,x,y+1)))}};add("read","Using tools","Looks it up through a glass",
{len:112,item:"tome",at:[9,55],intro:{len:16,bg:(d,f)=>book(d,3,56,ramp(f,4,13),0),pose:f=>({...glide(f,[0,DOWN(14,50)],[4,DOWN(14,50)],[9,DOWN(11,45,-26)],[15,{hx:-1,hy:2,ha:-20,lean:-6}]),
arm:.74*go(f,7,15),eye:"half",ly:1}),fx:(d,f,P)=>glassOf(d,P)},bg:(d,f)=>book(d,3,56,1,f<60?20:f),pose:f=>{const x=keys(f,[0,0],[30,5],[36,0],[56,4],[112,0]),a=bump(f,58,64,92,102);
return{hx:-1+x*.4,hy:2-2*a,ha:-20+18*a,lean:-6+4*a,ly:1,arm:.74+.1*x/5+.14*a,eye:a>.4?f<78?"wide":"happy":"half"}},fx:(d,f,P)=>{glassOf(d,P),f>64&&f<92&&bubble(d,-4,12,11,11,(a,b)=>word(
d,a+5,b+3,"!","#5b55a0"),bump(f,64,68,88,92))}});const drawer=(d,x,y,n,out)=>{part(d,l=>rect(l,x-9,y-9,19,10),WOOD,{tidy:!1});for(let i=0;i<6;i++){const q=i===n?Math.round(4*out):0;
part(d,l=>rect(l,x-7+i*2,y-12-q+i%2,4,4+q),["#d9cfae",PAPER,WHITE],{tidy:!1}),rect(d,x-6+i*2,y-11-q+i%2,2,1,[REDS[1],PINE[1],"#5b9bec"][i%3])}part(d,l=>rect(l,x-9,y-7,19,8),WOOD,{tidy:!1}),
rect(d,x-1,y-4,4,2,GOLD[1])};ITEMS.drawer=(d,x,y)=>drawer(d,Math.round(x),Math.round(y),-1,0),add("sort","Using tools","Keeps a card for everything",{len:96,item:"drawer",at:[3,55],
bg:(d,f)=>{const i=Math.min(5,f>>3);drawer(d,3,55,f<48?i:f>88?-1:5,f<48?bump(f%8,0,3,4,7):0)},pose:f=>{const n=f<48?bump(f%8,0,3,4,7):0,k=bump(f,50,58,80,90);return{...glide(f,[0,DOWN(
6,42,-20)],[46,DOWN(15,41,-20)],[54,{hy:2,ha:-4}],[82,{hy:2,ha:-4}],[96,DOWN(6,42,-20)]),...f<48?{hy:DOWN(6,42,-20).hy+1.5*n}:{},arm:1*k,ly:1,eye:k>.6?f<66?"half":"happy":"calm",tail:f>
66&&f<80?f%4<2?1:-1:0}},fx:(d,f,P)=>{const k=bump(f,52,58,82,88);if(k>0){const[x,y]=hand(P);grow(d,k,x,y,l=>ITEMS.card(l,x-3,y+3))}}});const needle=(d,x,y)=>rect(d,x,y,1,3,SILVER[2]);
ITEMS.darning=(d,x,y)=>{ITEMS.sock(d,x,y),needle(d,x+2,y-5)},add("mend","Using tools","Darns a sock, stitch by stitch",{len:96,item:"darning",at:[12,55],bg:(d,f)=>{ITEMS.sock(d,12,
55),f>73&&needle(d,14,50)},pose:f=>{const g=f%24,u=bump(g,4,11,12,18);return f<72?{...glide(u,[0,DOWN(15,50,-30)],[1,{hx:1,hy:0,ha:10}]),eye:u>.6?"half":"calm",ly:1}:{...glide(f,[72,
DOWN(15,50,-30)],[80,{hy:3,ha:-12}],[90,{hy:3,ha:-12}],[96,DOWN(15,50,-30)]),eye:f>78&&f<92?"happy":"calm"}},fx:(d,f,P)=>{const n=Math.min(3,Math.floor((f+12)/24));for(let i=0;i<n;i++)
line(d,11+i,48,11+i,50,mix(REDS[1],BLUE[1],ramp(f,84,95)));if(f<74){const[x,y]=tip(P);line(d,x,y,13,49,REDS[2]),needle(d,x-1,y)}}});const LINES=[51,53],page=(d,x,l,sign=0)=>{part(d,
t=>poly(t,[[x-9,55.9],[x+10,55.9],[x+13,49],[x-6,49]]),["#d9cfae",PAPER,WHITE],{tidy:!1}),l.forEach((n,i)=>{n>.1&&rect(d,x-4+(2-i),50+i*2-(i>1,0),Math.round(12*n),1,"#5b55a0")}),sign&&
rect(d,x+6,53,3,2,REDS[1])};ITEMS.sheet=(d,x,y)=>{const t=layer(),k=(Math.round(y)-55)*104;page(t,Math.round(x),[]);for(let i=0;i<t.length;i++)t[i]&&i+k>=0&&i+k<d.length&&(d[i+k]=t[i])};
const PEN=(d,P)=>{const[x,y]=tip(P);inFrame(x,y,.5,0,0,()=>ITEMS.pen(d,0,6))};add("work","Writing the answer","Writes it out in his best hand",{len:96,item:"sheet",at:[3,55],bg:(d,f)=>{
const L=f<84?[0,1,2].map(i=>clamp((f-i*24)/20)):[0,1,2].map(i=>1-go(f,84,94));page(d,3,L)},pose:f=>{const i=Math.min(2,f/24|0),g=f-i*24,x=g<20?lerp(2,13,g/20):lerp(13,2,ease((g-20)/
4)),w=f%4<2?0:1;return f<72?{...DOWN(x+1-i,45+i*2-w-(g>20?2:0),-22),ly:1,eye:"half"}:{...glide(f,[72,DOWN(12,47,-22)],[79,{hy:1,ha:4}],[88,{hy:1,ha:4}],[96,DOWN(3,45,-22)]),eye:"ha\
ppy"}},held:(d,f,P)=>PEN(d,P)});const post3=(d,x,y,s)=>{part(d,l=>rect(l,x-5,y-2,11,3),["#d9cfae",PAPER,WHITE],{tidy:!1}),s&&rect(d,x-1,y-2,3,2,REDS[1])};add("rush","Writing the an\
swer","Stamps them as fast as they come",{len:48,bg:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*12)%48,x=27-k*1;climb(d,x-2,8,(l,a)=>post3(l,Math.round(a),55,k>20),1)}},pose:f=>{const g=f%
12,k=bump(g,4,7,8,11);return{...DOWN(7,44+6*k,-50-6*k),lean:-8-3*k,eye:k>.5?"shut":"open",ly:1,tail:k>.5?1:-1,wing:.2*k}},held:(d,f,P)=>{const[x,y]=tip(P);ITEMS.stamp(d,x-1,y+4)},fx:(d,f)=>{
const g=f%12-8;if(g>=0&&g<3)for(const s of[-1,1])raw(d,6+s*(6+g),51-g,"#ffb0b8")}}),ITEMS.deed=(d,x,y)=>{ITEMS.sheet(d,x,y);for(const i of[0,1])rect(d,x-2-i,y-5+i*2,12,1,"#5b55a0")},
add("scribe","Writing the answer","Signs it with his foot",{len:96,item:"deed",at:[6,55],bg:(d,f)=>{page(d,6,[1,1]),f>46&&f<95&&art(d,6,52,["#.#.#",".###.","..#.."],{"#":mix(f<56?"\
#2f62b8":"#5b55a0",PAPER,ramp(f,82,94))})},pose:f=>{const w=go(f,8,26)*(1-go(f,62,80)),on=f>7&&f<27||f>61&&f<81,s=on?Math.sin((f-7)*TAU/10):0,b=bump(f,30,37,45,54),press=f>38&&f<45&&
f%4<2?1:0;return{dx:-9*w,l1x:-9.5*b,l1y:-2.4*Math.max(0,s)-3*bump(f,30,33,35,38)-2*bump(f,45,48,50,54)-press,l2y:-2.4*Math.max(0,-s),hx:1*b,lean:7*b,wing:.4*b,hy:2,ly:1,ha:-8,eye:f>
58&&f<84?"happy":"calm",tail:f>60&&f<78?f%4<2?1:-1:0}}});const wag=(f,a,b,n=1)=>f>a&&f<b?f%4<2?n:-n:0,blink=(f,...at2)=>at2.some(t=>f>=t&&f<t+3),BROOD=[[56,1],[67,0],[78,2]],mirrored=(d,x,on,fn)=>{
if(!on)return fn(d);const t=layer(),c=Math.round(x)+16;fn(t),t.forEach((v,i)=>{if(!v)return;const u=2*c-i%104;u>=0&&u<104&&(d[(i/104|0)*104+u]=v)})},quack=(f,...at2)=>+at2.some(s=>f>=
s&&f<s+7),ticks=(d,P,f)=>{const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[[-5,-6,["#.",".#"]],[-7,0,["##"]],[-5,5,[".#","#."]]])art(d,x+i-n,y+j,r,{"#":"#cfc8ff"})};add("call","Usi\
ng subagents","Calls the ducklings",{len:64,once:1,keep:1,pose:f=>f<26?{hy:-2*bump(f,0,5,20,26),ha:8*bump(f,0,5,20,26),beak:quack(f,5,14),arm:1.2*bump(f,2,7,20,26),eye:"calm"}:{face:f<
29||f>61?0:-1,hy:3*bump(f,28,34,54,62),eye:"happy",tail:wag(f,40,56)},bg:(d,f)=>BROOD.forEach(([x,k],i)=>{const t=ramp(f,22+(2-i)*4,44+i*5),u=lerp(40,x,t);t>0&&mirrored(d,u,t<1,l=>duckling(
l,u,55,f+i*3,{kind:k,walk:t<1}))}),fx:(d,f,P)=>{P.beak>.5&&ticks(d,P,f)}}),add("crew","Using subagents","Goes ahead, and they follow in a line",{len:48,speed:1,keep:1,pose:f=>({...step(
f,1,16,3),by:f%8<2?1:0,hy:-1,hx:f%8<4?-1:0,tail:f%16<8?-1:1,face:f>17&&f<31?-1:f>14&&f<34?0:1,eye:f>17&&f<31?"happy":"calm"}),fx:(d,f)=>BROOD.forEach(([x,k],i)=>duckling(d,x+(i===2?
Math.round(2*bump(f,6,14,30,42)):0),55,f+i*3,{kind:k,walk:1}))}),add("teach","Using subagents","Counts them, and counts them again",{len:96,keep:1,pose:f=>{const i=Math.min(2,Math.
floor(f%48/12)),n=f%48<36?bump(f%12,0,3,5,9):0;return{face:-1,hx:2+i,hy:3+2*n,ha:10*n+4,beak:n>.7?.5:0,eye:f>84?"happy":f>36&&f<48?"wide":"calm",tail:wag(f,84,95)}},fx:(d,f)=>BROOD.
forEach(([x,k],i)=>{const t=i*12+2,g=f%48,on=g>t&&g<t+8;duckling(d,x,55,0,{kind:k,open:on,up:on?1:0}),on&&word(d,x-2,37,"123"[i],"#fff3d6")})}),add("thanks","Using subagents","Has \
a pea for each of them",{len:72,once:1,keep:1,pose:f=>{const i=Math.floor((f-10)/14),g=(f-10)%14,k=f>10&&f<52?bump(g,0,5,6,12):0;return{face:f<5||f>66?1:f<9||f>62?0:-1,hx:3*k,hy:4*
k,ha:(k>.9?-14:12)*k,lean:2*k,eye:f>50&&f<62?"happy":"calm",beak:k>.9?.4:0}},fx:(d,f,P)=>{BROOD.forEach(([x,k],i2)=>{const s=17+i2*14,ate=f>=s&&f<s+10;duckling(d,x,55,f,{kind:k,up:f<
s&&f>s-7?2:ate&&f%4<2?1:0,open:f<s&&f>s-7,flap:f>s+9})});const i=Math.floor((f-10)/14),g=(f-10)%14;if(f>10&&f<52&&g<9){const[x,y]=tip(P),t=ramp(g,4,9);pea(d,lerp(x,BROOD[i][0]-3,t),
lerp(y,47,t)-9*arc(t))}}});const pea=(d,x,y)=>part(d,l=>rect(l,x-1,y-1,2,2),["#4f9a3a","#7ccf58","#c4f19a"],{tidy:!1});add("wave","Needs you","Waves, not too wildly",{pose:f=>({face:0,
wing:.86+.2*Math.sin(TAU*f/12),lean:3,hx:-2,hy:-1,eye:f<30?"happy":"calm"})}),add("cough","Needs you","Clears his throat",{len:80,pose:f=>{const n=[8,20].reduce((q,s)=>q+bump(f,s,s+
2,s+4,s+7),0);return{...breathe(f),hx:-2*n,hy:3*n,ha:-14*n,arm:1.24*bump(f,2,7,28,36),beak:.5*n,face:f>38&&f<72?0:1,eye:n>.2?"shut":f>40&&f<70?"open":"calm"}},fx:(d,f)=>{shout(d,-4,
18,"EHEM",Math.min(ramp(f,8,12),1-ramp(f,30,36)),"#fff3d6")}}),add("ask","Needs you","Has a question, if you have a moment",{pose:f=>({...breathe(f),ha:9*flip(f,24,6),arm:1,eye:"op\
en"}),fx:(d,f)=>bubble(d,-4,8,11,11,(x,y)=>word(d,x+4,y+3,"?","#5b55a0"),1)}),add("knock","Needs you","Knocks on the glass, and steps back",{len:80,pose:f=>{const n=[6,14,22].some(
s=>f>=s&&f<s+3)?1:0,b=bump(f,28,36,66,78);return{face:0,arm:b>.4?.1*(1-b):.92+.12*n,hy:1+n-b,sq:n,eye:f>40&&f<66?"open":"calm",lx:f>44&&f<62?Math.round(flip(f,9)):0,dx:0}},fx:(d,f)=>{
for(const s of[6,14,22]){const k=f-s;if(k>=0&&k<5)for(const[i,j]of[[-6,-4],[-8,0],[-6,4],[-2,-6],[-2,6]])raw(d,18+i*(1+k*.1),43+j*(1+k*.1),WHITE)}}}),add("card","Needs you","Leaves\
 his card",{len:96,pose:f=>{const k=bump(f,6,16,74,88);return{...pose({hx:-3,hy:5,ha:-16,lean:-5},bump(f,14,22,30,40)),arm:1*k,face:f>42&&f<74?0:1,eye:f>18&&f<34?"shut":f>46&&f<70?
"open":"calm",tail:wag(f,50,64)}},fx:(d,f,P)=>{const k=Math.min(shown(P),ramp(f,8,15),1-ramp(f,76,82));if(k>0){const[x,y]=hand(P);grow(d,k,x,y,l=>ITEMS.card(l,x-4,y+3))}}}),add("pa\
rty","Done","Raises a glass to you",{len:72,once:1,pose:f=>{const k=bump(f,4,14,52,64),t=bump(f,22,26,30,36);return{arm:(1.05+.22*t)*k,hy:-2*t,ha:6*t,face:f>14&&f<38?0:1,eye:f>40&&
f<54?"shut":k>.4?"happy":"calm",tail:wag(f,24,48)}},fx:(d,f,P)=>{const k=Math.min(shown(P),ramp(f,5,12),1-ramp(f,58,66));if(k>0){const[x,y]=hand(P);grow(d,k,x,y,l=>glass(l,x-3,y+2,
f))}confetti(d,f,6,14,24),confetti(d,f,58,12,32)}});const glass=(d,x,y,f=0)=>{x=Math.round(x),y=Math.round(y),part(d,l=>{rect(l,x-1,y-10,3,6),rect(l,x,y-4,1,3),rect(l,x-1,y,3,1)},[
"#a9c8e8","#dff0ff",WHITE],{tidy:!1}),rect(d,x-1,y-8,3,4,"#ffd76a"),put(d,x-1+(f>>2)%3,y-7+(f>>1)%3,WHITE)};ITEMS.glass=(d,x,y)=>glass(d,x,y),add("dance","Done","Dances a quiet two\
-step",{len:64,pose:f=>{const s=Math.sin(TAU*f/32),g=f%16,r=f<32,st=bump(g,0,3,5,8),n=Math.floor(f/16)%2;return{dx:3*s,dy:-2*st,lean:5*s,l1y:n?0:-5*st,l2y:n?-5*st:0,l1x:n?0:-4*bump(
g,1,5,10,15),l2x:n?4*bump(g,1,5,10,15):0,hx:Math.round(-2.5*Math.cos(TAU*f/16)),hy:g>7&&g<12?1:0,ha:-6*s,by:g>7&&g<12?2:0,arm:.74+.24*Math.sin(TAU*f/16),face:f>26&&f<32||f>58?0:r?1:
-1,eye:g>7&&g<12?"shut":"happy",tail:g<4||g>7&&g<12?1:-1}},fx:(d,f)=>{for(const[x,o]of[[2,0],[62,32]]){const k=(f+o)%64;k<36&&art(d,x+2*Math.sin(k/5),24-k/2,[".##",".#.",".#.","##.",
"##."],{"#":o?"#b496f5":"#ffd166"})}}}),add("proud","Done","Got a medal, and is a little embarrassed",{len:96,pose:f=>{const s=bump(f,40,48,76,88);return{hy:lerp(-3,2,s),sq:s>.5?0:
-1,lean:4*(1-s),face:1-(f>44&&f<80?2:f>41&&f<84?1:0),eye:f>10&&f<36?"happy":s>.5?"shut":"calm",l1x:f>52&&f<76?Math.round(1.4*Math.sin(f/3)):0,l1y:s>.6?-1:0}},neck:(d,f,P)=>NECKS.medal.
draw(d,P,{low:v=>low(P,v)}),fx:(d,f)=>twinkle(d,f%48,[[16,40,4]])}),add("count","Something failed","Turns round and counts to three",{len:112,pose:f=>{const n=Math.floor((f-18)/18),
g=(f-18)%18,c=f>18&&f<72;return{face:f<6||f>90?1:f<10||f>84?0:-1,hy:c?1+bump(g,0,3,6,12):-2*bump(f,74,80,88,98),sq:f>72&&f<84?-1:0,eye:f>12&&f<84?"shut":f>100?"happy":"half",beak:c&&
g<6?.4:0,tail:f>96?wag(f,96,111):0}},fx:(d,f)=>{for(let i=0;i<3;i++){const k=f-18-i*18;k>=0&&k<17&&bubble(d,50,8,11,11,(x,y)=>word(d,x+4,y+3,"123"[i],"#5b55a0"),Math.min(1,(k+1)/4,
(17-k)/4),-1)}}}),add("sorry","Something failed","Is terribly sorry",{len:96,pose:f=>{const k=bump(f,4,14,80,92),n=bump(f,40,46,54,62);return{...pose({hx:-4,hy:7,ha:-22,lean:-5},k),
hy:7*k+3*n,face:1,arm:.8*bump(f,24,32,68,78),eye:n>.3||blink(f,16)?"shut":"sad",tail:0}},fx:(d,f)=>{if(bump(f,28,34,66,74)>.1)for(const o of[0,16]){const q=(f+o)%32;q<14&&drop(d,21,
37+q*.9)}}}),add("dizzy","Something failed","Sees stars",{pose:f=>({by:6,hx:Math.round(2*wave(f,2)),hy:4+Math.round(wave(f,4)),ha:8*wave(f,2,.2),beak:.4,eye:"x"}),fx:(d,f,P)=>stars3(
d,f,29+P.hx,24+P.hy)}),add("faint","Something failed","Faints, wing to his brow",{len:80,once:1,pose:f=>{const a=bump(f,2,10,14,20),k=go(f,18,27),b=go(f,64,76),q=k*(1-b);return{arm:1.36*
a,ha:12*a,rot:176*DEG*q,dy:-1*q-8*arc(ramp(f,18,27))-9*arc(b),hy:4*q,hx:1*q,wing:.4*q,l1y:-3*bump(f,38,41,42,46),eye:f<18?"sad":f<66?"x":f<74?"wide":"calm",beak:.5*q,noshadow:0}},fx:(d,f)=>dust(
d,f-26,38,16)});const cloudlet=(d,x,y)=>part(d,l=>{ell(l,x-6,y,5,3.4),ell(l,x+1,y-2,6,4.4),ell(l,x+8,y,4.6,3.2),rect(l,x-8,y,18,3)},["#5d5967","#8a8797","#b9b6c6"],{tidy:!1}),brolly=(d,x,y,k=1,up=1)=>{
const w=Math.round(17*k),Y=y;if(y-=Math.round(-29+lerp(5,29,up)),line(d,x,y-29,x,Y+6,INK,3),line(d,x+1,y-29,x+1,Y+6,WOOD[2]),art(d,x+1,Y+6,[".###","#ww#","####"],{"#":INK,w:WOOD[2]}),
w<4){part(d,l=>poly(l,[[x,y-38],[x+3,y-38],[x+4,y-29+4*(1-k*4)],[x-1,y-29+4*(1-k*4)]]),NAVY,{tidy:!1}),rect(d,x,y-41,3,2,INK);return}part(d,l=>{for(let i=-w;i<=w;i++){const h=Math.
round(9*Math.sqrt(1-(i/(w+1))**2));rect(l,x+1+i,y-29-h,1,h+(Math.abs(i%9)<5?1:0))}},NAVY,{tidy:!1}),line(d,x-Math.round(w*.3),y-36,x-Math.round(w*.45),y-30,NAVY[2]),line(d,x+2+Math.
round(w*.3),y-36,x+2+Math.round(w*.45),y-30,NAVY[0]),rect(d,x,y-41,3,2,INK)},shade=(d,P,u,up=1)=>still(()=>{const[x,y]=hand(P),k=shown(P);grow(d,k,x,y,l=>brolly(l,Math.round(x)+1,Math.
round(y),u,up))});add("rain","Something failed","It rains on him alone",{len:96,pose:f=>({hy:3*(1-go(f,34,42)*(1-go(f,84,94))),ha:f<30?-6:0,arm:1.12*bump(f,22,31,87,95),eye:f<30?"h\
alf":f>50&&f<80?"happy":"calm",ly:0}),bg:(d,f)=>{const k=Math.min(ramp(f,0,8),1-ramp(f,86,95));grow(d,k,32,0,l=>cloudlet(l,30,-8))},fx:(d,f,P)=>{const u=bump(f,36,44,74,81);if(f>5&&
f<86)for(let i=0;i<9;i++){const q=(f*3+i*17)%60,x=20+i*3,y=-4+q,top=u>.7?-2:x<36?21:36;y<top?(raw(d,x,y,"#7cc7ff"),raw(d,x,y+1,"#5b9bec")):y<top+3&&raw(d,x+(i%2?2:-2),top-2,"#d8f0f\
f")}},mid:(d,f,P)=>{f>21&&shade(d,P,bump(f,36,44,74,81),bump(f,28,37,80,88))}});const LIE={by:6,hx:1,hy:3},snore=(d,f,x,y,L=160)=>{for(const a of[0,26]){const k=(f+a)%52;k<40&&art(
d,x-k/8+Math.sin(k/6)*1.4,y-k/3,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#8d8ab4":"#cfc8ff"},MIRROR)}};add("sleep","Asleep","Sleeps with one eye on Gus",{len:156,
pose:f=>{const q=Math.sin(TAU*f/78)>.1?1:0,p=f>=96&&f<124;return{...LIE,hy:3+q,sq:q,eye:p?"calm":"shut",lx:p&&f<110?-1:0}},fx:(d,f,P)=>faded(d,inside(P,12),l=>snore(l,f,18,24))});const rim=(d,x,k,f)=>{
if(k<.3)return;const w=Math.round(13.5*k);rect(d,x-w,56,2*w,1,"#6cb6f2"),rect(d,x-w+3,57,2*w-7,1,"#2f62b8"),k>.9&&(rect(d,x-18-(f>>3)%3,56,3,1,"#d8f0ff"),rect(d,x+16+(f>>3)%3,56,3,
1,"#d8f0ff"))},AFLOAT={by:7,hx:9,hy:5,ha:26,face:-1};add("float","Asleep","Drifts off, on his own puddle",{len:144,intro:{len:32,pose:f=>({...glide(f,[0,{}],[6,{}],[15,{by:7,hy:6}],
[18,{by:7,hy:6}],[31,AFLOAT]),eye:f>24?"shut":f>17?"half":"calm",noshadow:f>10?1:0}),bg:(d,f)=>pool3(d,go(f,0,12),f),fx:(d,f)=>rim(d,38,go(f,5,15),f)},bg:(d,f)=>pool3(d,1,f),pose:f=>({
by:7-(Math.round(Math.sin(TAU*f/72))>0?1:0),dx:Math.round(2*Math.sin(TAU*f/144)),hx:9,hy:5,ha:26,face:-1,eye:"shut",wing:0,noshadow:1}),fx:(d,f,P)=>{rim(d,38+P.dx,1,f),faded(d,inside(
P,12),l=>snore(l,f%144,30,22))}});const pool3=(d,k,f=0)=>{k<.06||(ell(d,38,56,30*k,2.4*Math.min(1,k*1.4),"#2f62b8"),ell(d,38,55.7,27*k,1.4*k,"#6cb6f2"))};add("wake","Waking up","Is\
 awake, he was only resting his eyes",{len:56,once:1,pose:f=>{const k=1-go(f,4,10),j=f>5&&f<15?arc((f-5)/10):0;return{...pose(LIE,k),dy:-5*j,wing:.6*j,face:f>20&&f<32?-1:f>17&&f<35?
0:1,eye:f<4?"shut":f<30?"wide":f>40&&f<52?"happy":"calm",tail:wag(f,40,54),hy:3*k-2*bump(f,8,12,34,42)}}}),add("stretch","Waking up","Stretches one leg, then the wing over it",{len:72,
once:1,pose:f=>{const k=1-go(f,2,14),a=bump(f,18,28,38,46),b=bump(f,46,54,58,68);return{...pose(LIE,k),l2x:7*a,l2y:-3*a,wing:.16*a+.95*b,lean:-4*a+4*b,hy:3*k+2*a-3*b,hx:-2*a,ha:10*
b,beak:.8*b,eye:f<12||a>.4||b>.3?"shut":"calm"}}}),add("hearts","You click","Blushes",{len:56,once:1,pose:f=>{const k=bump(f,2,8,40,52);return{face:f>4&&f<46?0:1,hy:2*k,arm:.8*bump(
f,12,20,34,44),eye:k>.5?f%24<14?"happy":"shut":"calm",tail:wag(f,8,40)}},onHead:(d,X,f)=>{if(f>7&&f<45)for(const x of[24,33])rect(d,x,30,2,1,"#ff8fb0")},fx:(d,f)=>hearts(d,f,29,16)}),
add("kiss","You click","Bows over your pointer",{len:56,once:1,pose:f=>{const k=bump(f,4,14,26,36);return{...pose({...reach(8,42,-26),lean:-10},k),l1x:-4*k,eye:k>.3?"shut":f>34?"ha\
ppy":"calm",tail:wag(f,34,50)}},fx:(d,f)=>{if(heart(d,4,34-Math.max(0,f-22)*.7,"#ff6b8a",f>26&&f<40),f<18)for(let i=0;i<9;i++)for(let j=0;j<6;j++)d[(34+j+20)*104+2+i+16]?.startsWith?.(
"#ff6b")&&(d[(34+j+20)*104+2+i+16]=null)}}),add("ruffle","You keep clicking","Straightens every feather again",{len:72,once:1,pose:f=>{const k=bump(f,0,4,18,26),s=f%4<2?1:-1,c=bump(
f,32,38,56,64);return{hx:s*k+5*c,hy:6*c,ha:22*c+6*s*k,wing:.3*k,tail:2*s*k,sq:-Math.round(k),face:f>30&&f<62?-1:f>27&&f<66?0:1,eye:k>.3?"wide":c>.3?"shut":"half"}},fx:(d,f,P,o)=>{for(let i=0;i<
3;i++)plume(d,f-4-i*4,44+i*3,30+i%2*4,1,o)}}),add("duck","You keep clicking","Ducks",{len:72,once:1,pose:f=>{const k=bump(f,2,5,34,40),b=bump(f,40,44,54,60);return{by:7*k,hx:-2*k,hy:8*
k+(k>.9?3:0)-6*b*0,ha:-6*k,sq:Math.round(2*k),wing:0,eye:f>16&&f<22?"wide":k>.3?"shut":f>40&&f<56?"wide":"calm",lx:f>44&&f<50?-1:f>49&&f<56?1:0,l1y:0,l2y:0}},fx:(d,f)=>{const k=f-5;
if(k>=0&&k<6)for(const y of[16,21,26])rect(d,44-k*8+y%3*3,y,6,1,"#cfc8ff")}}),add("drag","You pick it up","Hangs there with dignity",{pose:f=>({dy:-8,rot:4*DEG*wave(f,1),wing:.1,l1x:wave(
f,2),l2x:-wave(f,2),l1y:3,l2y:3,hy:-2,eye:f>30&&f<34?"shut":f<24?"open":"half",ly:f<24?1:0,tail:f%8<4?1:0,noshadow:1})}),add("fall","You pick it up","Falls, and remembers his wings\
 late",{pose:f=>({dy:-8,rot:-12*DEG,wing:f%4<2?1.05:.5,l1y:2,l2y:3,l1x:2,beak:.8,eye:"wide",hy:-1,noshadow:1})}),add("land","You pick it up","Lands, and looks if anybody saw",{len:56,
once:1,pose:f=>{const k=1-go(f,12,20);return{dy:f<2?-4:0,by:6*k,hy:6*k,hx:-2*k,wing:.5*(1-go(f,2,10)),eye:f<12?"x":f<40?"wide":"calm",face:f>22&&f<36?-1:f>19&&f<39?0:1,tail:wag(f,42,
54)}},fx:(d,f)=>dust(d,f-1,38,14)}),add("shaken","You pick it up","Is shaken, and very much stirred",{len:24,pose:f=>{const s=Math.sin(TAU*f/6);return{dy:-8,rot:14*DEG*s,hx:-3*s,ha:14*
s,wing:.4+.4*Math.abs(s),l1x:3*s,l2x:3*s,l1y:3,l2y:3,tail:2*s,beak:.7,eye:"x",noshadow:1}}}),add("woozy","You pick it up","Walks it off, more or less",{len:72,once:1,pose:f=>{const k=1-
ramp(f,44,66),s=Math.sin(TAU*f/24);return{lean:7*s*k,hx:3*s*k,hy:2*k,ha:10*Math.sin(TAU*f/24+1)*k,l1x:2*s*k,l1y:Math.min(0,2*s*k),l2y:Math.min(0,-2*s*k),beak:.3*k,eye:f<40?"x":f<52?
"shut":f<58?"open":"calm"}},fx:(d,f,P)=>{f<48&&stars3(d,f,29+P.hx,21+P.hy)}});const kick=(f,n=8)=>(1-(f%n+n)%n/n)**2,sway=f=>Math.sin(TAU*f/32),tapping=f=>f%16>7&&f%16<12?arc((f%16-
7)/5):0,TONES=["#ffd166","#a9e0ff","#ff9db0","#c3a6ff"],tones=(d,f,spots)=>{for(const[at2,x,y,dir,two,c]of spots){const k=f-at2;k>=0&&k<31&&art(d,Math.round(x+dir*k*.32+1.8*Math.sin(
k/4.5)),Math.round(y-k*.7),two?[".####",".#..#",".#..#","##.##","##.##"]:[".##",".#.",".#.","##.","##."],{"#":TONES[c]+(k>28?"55":k>25?"aa":"")})}},YOURS="While you type";add("walk",
"Getting around","Strolls",{len:48,speed:1.2,pose:f=>{const g=f%8,t=g<3?-1.4*ease(g/3):-1.4+1.4*(g-3)/5;return{...step(f,1.2,16,3),hx:t,by:f%8<2?1:0,lean:1.5*wave(f,3),tail:f%16<8?
0:1}}});const DUSTS=(d,f,n=12)=>{for(const o of[0,n/2]){const k=(f+o)%n;k<7&&ell(d,50+k*2.4,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}};add("run","Getting around","Is in a hurry, head up al\
l the same",{len:48,speed:2.8,pose:f=>({...step(f,2.8,6,4),dy:f%3<1?-1:0,hx:1,hy:-2,lean:5,wing:.16+.08*Math.sin(f*2),tail:f%6<3?1:-1,eye:f>20&&f<38?"wide":"open",face:f>22&&f<36?-1:
f>19&&f<39?0:1}),fx:(d,f)=>DUSTS(d,f)}),add("sneak","Getting around","Goes on tiptoe, so as not to disturb",{len:48,speed:.6,pose:f=>({...step(f,.6,24,7),by:-1,hy:-2,hx:Math.round(
1.5*wave(f,2)),wing:.14+.05*wave(f,2),lean:3,eye:f>20&&f<34?"open":"calm",lx:f>24&&f<32?1:0,arm:0})}),add("jump","Getting around","Hops",{len:32,once:1,pose:f=>{const j=f>6&&f<22?arc(
(f-6)/16):0;return{by:3*bump(f,0,4,5,7)+3*bump(f,21,23,24,30),hy:2*bump(f,0,4,5,8)-2*j,dy:-19*j,lean:f<14?7*j:-5*j,wing:j?.45+.45*Math.sin((f-6)*1.6):0,l1y:3*j,l2y:3*j,l1x:2*j,eye:j?
"open":"calm",tail:wag(f,24,31)}},fx:(d,f)=>dust(d,f-22,38,10)});const FLY=f=>{const s=Math.sin(TAU*f/6);return{dy:-12-Math.round(s),hx:-6,hy:8,wing:.5+.55*s,l1x:9,l2x:12,l1y:-5,l2y:-5,
noshadow:1}};add("fly","Getting around","Flies, very fast and a little worried",{len:48,speed:4.2,pose:f=>({...FLY(f),eye:f>20&&f<34?"wide":"calm",lx:f>20&&f<34?1:0,ly:f>20&&f<34?1:
0})}),add("glide","Getting around","Glides, and enjoys the quiet",{len:48,speed:3.2,pose:f=>({...FLY(0),dy:-12+Math.round(wave(f,1)),wing:.42+.03*wave(f,2),rot:2.5*DEG*wave(f,1),eye:"\
happy"})}),add("roof","Getting around","Sits up there and keeps watch",{len:96,pose:f=>({by:6,...breathe(f),face:f>22&&f<26||f>52&&f<56||f>90?0:f>25&&f<53?-1:1,ly:1,eye:blink(f,12,
40,70)?"shut":"open",tail:wag(f,60,70)})}),add("peek","Getting around","Looks round the corner: is it convenient?",{len:96,pose:f=>{const k=bump(f,8,20,70,80),n=bump(f,48,52,54,60);
return{hx:lerp(4,-8,k),hy:lerp(6,2,k)+3*n,ha:8*k-10*n,lean:-4*k,by:1,eye:n>.3||blink(f,34)?"shut":k>.5?"open":"calm",lx:k>.8?Math.round(flip(f,14)):0}}});const STUCKIN={rot:-96*DEG,
dy:3,hx:2,hy:-2,wing:0,eye:"x",noshadow:1};add("dive","Getting around","Dives into it. It was three centimetres deep",{len:120,once:1,bg:(d,f)=>pool3(d,go(f,0,6)*(1-go(f,104,118)),
f),pose:f=>{const w=f>24&&f<62?Math.sin(f*.9):0;return{...glide(f,[0,{dy:-14,rot:-50*DEG,wing:.8,eye:"happy",l1x:8,l2x:10,l1y:-4,l2y:-4,noshadow:1}],[10,STUCKIN],[62,STUCKIN],[74,{
rot:0,dy:-5,by:4,eye:"wide",wing:.5}],[80,{by:6,hy:4,eye:"x"}],[92,{by:6,hy:4,eye:"x"}],[104,{hy:-1}],[119,{}]),...f>12&&f<62?{l1x:3*w,l2x:-3*w,l1y:2*w,l2y:-2*w,eye:"x"}:{},tail:wag(
f,106,118),face:f>92&&f<104?0:1}},fx:(d,f,P)=>{splash(d,f-10,34,9),splash(d,f-12,34,7),f>80&&f<94&&stars3(d,f,29+P.hx,21+P.hy)}}),add("carry","Bringing you things","Brings you some\
thing",{speed:1.2,pose:f=>({...A.walk.pose(f),ha:3}),held:(d,f,P,o)=>inBill(d,P,o?.item||"gift")});const layAt=(id,x=8,ha=-22)=>{const[gx,gy]=gripOf(id||"gift");return{...reach(x-gx,
Math.min(55-gy,53),ha),lean:-9}};add("give","Bringing you things","Lays it down, and bows",{len:64,once:1,keep:1,pose:(f,o)=>{const k=bump(f,4,14,20,28),b=bump(f,36,42,48,58);return{
...pose(layAt(o?.item),k),...b>0?pose({hx:-3,hy:9,ha:-16,lean:-6},b):{},l1x:3*b,eye:b>.3?"shut":"calm",tail:wag(f,52,63)}},held:(d,f,P,o)=>{f<17&&inBill(d,P,o?.item||"gift")},fx:(d,f,P,o)=>{
f>16&&ITEMS[o?.item||"gift"](d,8,55)}}),add("take","Bringing you things","Takes it, with a nod",{len:40,once:1,keep:1,pose:(f,o)=>{const n=bump(f,0,4,5,10),k=bump(f,8,18,22,34),lay=pose(
layAt(o?.item),k);return{...lay,hy:lay.hy+3*n,eye:n>.3?"shut":"calm",beak:f>11&&f<19?.6:0,tail:wag(f,30,39)}},held:(d,f,P,o)=>{f>19&&inBill(d,P,o?.item||"gift")},fx:(d,f,P,o)=>{f<20&&
ITEMS[o?.item||"gift"](d,8,55)}});const penny=(d,x,y,k=1)=>{x=Math.round(x),y=Math.round(y);const w=Math.abs(k);w>.7?inked(d,x-4,y-8,COIN,COINS):part(d,l=>ell(l,x,y-4,Math.max(.8,3.4*
w),3.6),GOLD)};add("coin","Bringing you things","Finds a coin in the puddle, and holds it up",{len:72,once:1,keep:1,bg:(d,f)=>puddle(d,go(f,0,8)*(1-go(f,40,56)),f),pose:f=>({...glide(
f,[0,{}],[8,OVERIT],[15,DUNKED],[25,DUNKED],[34,{hy:-3,hx:-1,ha:14,lean:4}],[48,{hy:-2,ha:8}],[60,{...reach(8,50,-26),lean:-8}],[71,{}]),eye:f>13&&f<27?"shut":f>34&&f<50?"happy":"o\
pen",tail:f>14&&f<26?1.6*Math.sin(f*1.6):wag(f,36,48)}),fx:(d,f,P)=>{splash(d,f-14),splash(d,f-26);const[x,y]=tip(P);f>34&&f<48&&star(d,x-7,y-3,f%8<4?2:1),f>59&&penny(d,3,55)},held:(d,f,P)=>{
if(f>25&&f<60){const[x,y]=tip(P);penny(d,x-5,y+5,1)}}});const dines=(id,name,item,crumbs,at0=[8,55])=>{add(id,"Eating",name,{len:88,once:1,item,at:at0,back:"gone",pose:f=>{const n=Math.
max(...[2,18,34].map(s=>bump(f,s,s+5,s+6,s+11))),w=bump(f,54,60,72,80),up=[12,28,44].reduce((q,s)=>q+bump(f,s,s+3,s+5,s+8),0);return{...pose({...reach(at0[0]+2,at0[1]-5,-34),lean:-8},
n),hy:pose({...reach(at0[0]+2,at0[1]-5,-34)},n).hy+(up>.3&&f%4<2?1:0),beak:n>.8?.5:up>.3&&f%4<2?.3:0,arm:1.25*w+(w>.9?.07*Math.sin(f*1.3):0),eye:up>.3||w>.4?"shut":f>78?"happy":"ca\
lm",tail:wag(f,76,87)}},fx:(d,f,P)=>{bitten(d,item,...at0,f<7?1:f<23?.7:f<39?.4:0);for(const s of[7,23,39]){const k=f-s;if(k>=0&&k<7)for(const i of[-1,0,1])raw(d,at0[0]+i*(2+k),50-
5*arc(k/7)+k*.6,crumbs)}const w=bump(f,58,61,70,74);if(w>.1){const[x,y]=hand(P);grow(d,w,x,y,l=>part(l,m=>poly(m,[[x-4,y-4],[x+3,y-3],[x+2,y+3],[x-3,y+2]]),LINEN,{tidy:!1}))}}})};dines(
"eat","Eats some bread, and dabs his bill","bread","#e6b06a"),dines("eat-sandwich","Has a cucumber sandwich","sandwich","#c9f2a8"),dines("eat-tart","Has a cherry tart","tart","#d62\
f3f"),add("eat-peas","Eating","Catches his peas, if nobody is looking",{len:96,once:1,item:"peas",at:[8,55],back:"gone",pose:f=>{const g=f%24,i=f/24|0,n=f<72?bump(g,0,4,5,9):0,u=f<
72?bump(g,6,11,17,21):0,z=bump(f,74,78,90,95);return{...pose({...reach(10,49,-34),lean:-7},n),...u>n?{hx:1*u,hy:-2*u,ha:26*u,lean:4*u}:{},beak:g>6&&g<18&&f<72?.7:0,face:f>77&&f<86?
-1:f>74&&f<90?0:1,eye:u>.5||f>76&&f<88?"open":f>88?"happy":"calm",ly:u>.5?-1:0,tail:wag(f,86,95)}},fx:(d,f,P)=>{const i=Math.min(3,f/24|0),g=f%24,left=[1,.7,.35,0][i]-(g>6&&i<3?.32:
0);if(f<92&&sunk(d,1-go(f,82,91),9,l=>ITEMS.peas(l,8,55,Math.max(0,left))),f<72&&g>5&&g<18){const t=(g-5)/12,[x,y]=tip(P);pea(d,lerp(10,x+1,t),lerp(46,y,t)-26*arc(t))}}}),add("drin\
k","Eating","Drinks from his puddle",{len:72,once:1,bg:(d,f)=>puddle(d,go(f,0,8)*(1-go(f,54,70)),f),pose:f=>{const a=bump(f,6,12,16,22)+bump(f,30,36,40,46),b=bump(f,20,25,28,32)+bump(
f,44,49,54,60);return{...pose({...reach(PUD+1,54,-34),lean:-10},a),...b>.05?{hy:-2*b,ha:30*b,lean:4*b}:{},beak:a>.8?.25:0,eye:a+b>.5?"shut":"calm",tail:wag(f,60,71)}},fx:(d,f)=>{for(const s of[
12,36]){const k=f-s;if(k>0&&k<8)for(const u of[-1,1])raw(d,PUD+u*(3+k),55,WHITE)}}}),add("hungry","Hungry","Would not say no to a sandwich",{len:96,pose:f=>{const k=bump(f,48,54,78,
86);return{...breathe(f),face:k>.6?0:1,hy:1+2*k,arm:.8*bump(f,6,14,40,48),ha:f<46?6:0,eye:k>.5?"sad":f<46?"open":"calm"}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(
d,-7,2,20,13,(x,y)=>ITEMS.sandwich(d,x+9,y+10),k)}}),add("tummy","Hungry","That was not his tummy. Goodness, no",{len:64,pose:f=>{const s=f>6&&f<20?Math.sin(f*2.4):0,k=bump(f,20,26,
52,60);return{sq:s>0?1:0,face:k>.6?-1:k>.2?0:1,hy:-2*k,arm:.78*bump(f,2,8,50,60),ly:k>.6?-1:1,eye:f>8&&f<22?"wide":k>.6?"half":"calm",tail:k>.6?1:0}},fx:(d,f)=>{for(const s of[6,12,
17]){const k=f-s;if(k>=0&&k<6)for(const[x,r]of[[16-k,[".#","#.",".#"]],[60+k,["#.",".#","#."]]])art(d,x,42,r,{"#":"#cfc8ff"})}}}),add("table","Hungry","Has laid the table, just in \
case",{len:96,item:"plate",at:[6,55],bg:d=>ITEMS.plate(d,6,55),pose:f=>{const k=bump(f,10,20,34,42),w=bump(f,58,66,82,90);return{...breathe(f),hx:-3*k,hy:7*k,ha:-14*k,lean:-4*k,ly:1,
lx:w>.5?0:-1,face:w>.5?0:1,eye:k>.6||w>.5?"sad":"open"}},fx:(d,f)=>{f>12&&f<36&&star(d,8,51,f%12<6?1:0)}}),add("beg","Hungry","Passes the hat round",{len:64,item:"hat",at:[5,55],bg:d=>ITEMS.
hat(d,5,55),pose:f=>{const k=bump(f,4,12,22,30),n=bump(f,40,45,50,58);return{...pose({hx:-2,hy:7,ha:-14,lean:-5},k),hy:7*k+3*n,face:f>34&&f<60?0:1,eye:k>.4||n>.4?"shut":f>32?"sad":
"calm"}},fx:(d,f,P)=>{}}),ITEMS.hat=(d,x,y)=>{part(d,l=>{rect(l,x-7,y-6,15,2),rect(l,x-4,y-4,9,5)},["#17142b","#2b2747","#474074"],{tidy:!1}),rect(d,x-5,y-6,11,1,"#0c0a18"),rect(d,
x-4,y-4,9,1,REDS[1])},add("over","Looking after him","Looks over the edge, twice, to be sure",{len:192,about:"Quiet hours: he only wants to know if all is well",pose:f=>({level:1,...glide(
f,[0,{sunk:38}],[12,{sunk:38}],[30,{sunk:20,eye:"open"}],[56,{sunk:20,eye:"open"}],[64,{sunk:20,face:-1,eye:"open"}],[88,{sunk:20,face:-1,eye:"open"}],[96,{sunk:17,face:0,eye:"happ\
y"}],[112,{sunk:17,face:0,eye:"happy"}],[124,{sunk:38,face:1}],[148,{sunk:38,face:1}],[156,{sunk:22,eye:"wide"}],[170,{sunk:22,eye:"wide"}],[186,{sunk:38}],[192,{sunk:38}])})}),add(
"full","Looking after him","Could not possibly. Well, one more",{len:96,pose:f=>({by:6,sq:-1+(wave(f/2,2)>.2?1:0),hy:3,hx:1,arm:.76*bump(f,6,14,44,52),eye:f>60&&f<82?"open":"happy",
beak:f>34&&f<39?.5:0,face:f>62&&f<80?0:1}),fx:(d,f,P)=>{if(f>34&&f<46){const[x,y]=tip(P),k=f-34;part(d,l=>ell(l,x-2-k*.8,y-k*1.2,1.4+k*.06,1.4+k*.06),["#a9e0ff","#dff0ff",WHITE],{tidy:!1})}}});
const HOOP=(d,x)=>{part(d,l=>{rect(l,x-5,45,11,1),rect(l,x-5,45,1,11),rect(l,x+5,45,1,11)},[GREY[1],WHITE,WHITE],{tidy:!1})};add("ball","Looking after him","Plays croquet, and lets\
 you win",{len:112,once:1,item:"ball",at:[14,55],bg:(d,f)=>sunk(d,Math.min(go(f,0,10),1-go(f,98,110)),12,l=>HOOP(l,-4)),pose:f=>{const k=bump(f,14,24,25,28),h=bump(f,26,29,32,40),c=bump(
f,48,54,76,84),r=bump(f,84,90,96,106);return{...pose({hx:4,hy:6,ha:-10,lean:3},k),...h>.05?{...pose({...reach(16,49,-30),lean:-9},h)}:{},arm:c>.1?(.95+.14*Math.sin(f*1.6))*c:0,eye:c>
.4?"happy":"open",tail:wag(f,50,80),ly:1,hy:h>.05?pose({...reach(16,49,-30)},h).hy:6*k+0*r}},fx:(d,f)=>{const p=f<29?[14,0]:f<48?[lerp(14,-12,go(f,29,50)),-f/3]:f<84?[-11,0]:[lerp(
-11,14,go(f,86,108)),f/3];ITEMS.ball(d,p[0],55,p[1]),f>38&&sunk(d,1-go(f,98,110),12,l=>part(l,m=>rect(m,-9,45,1,11),[GREY[1],WHITE,WHITE],{tidy:!1}))}}),add("grow","Looking after h\
im","Grows a little, and hopes it is no trouble",{len:56,once:1,pose:f=>{const k=bump(f,4,18,40,52),s=f>6&&f<30?Math.sin(f*2):0;return{sq:-2*k,hy:-5*k,wing:k*.5+.1*s,ha:8*k,face:f>
28&&f<46?0:1,eye:k>.4?f<28?"wide":"happy":"open"}},fx:(d,f)=>{for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,38+26*Math.cos(i*2.4),52-k*2.2,k>5&&k<12?1:0)}confetti(d,f,38,12,
28)}}),add("quiet","Looking after him","Not a sound. You have his word",{len:96,pose:f=>({by:6,hy:2,...breathe(f),arm:1.24*bump(f,10,18,40,50),face:f>20&&f<38?0:1,eye:f>20&&f<38?"o\
pen":blink(f,60,80)?"shut":"calm"})}),add("tunes","Listening to music","Winds up his music box",{len:64,item:"musicbox",at:[2,55],bg:(d,f)=>{ITEMS.musicbox(d,2,55,TAU*f/32),tones(d,
f,[[0,-4,44,-1,0,3],[20,3,44,1,1,0],[34,-2,44,-1,1,2]])},pose:f=>{const s=Math.sin(TAU*f/32);return{hx:Math.round(2.4*s),hy:2+Math.round(Math.abs(s)),ha:6*s,lean:3*s,l1y:-2*tapping(
f),tail:f%16<8?0:1,eye:"shut"}}}),add("nod","Listening to music","Conducts, only a little",{len:64,pose:f=>{const s=f%16/16;return{arm:.78+.3*Math.abs(Math.sin(Math.PI*s)),hy:Math.
round(1.6*kick(f)),hx:Math.round(1.2*sway(f)),lean:2*sway(f),eye:f>36?"shut":"happy"}},fx:(d,f,P)=>{const[x,y]=hand(P);part(d,l=>line(l,x+1,y,x-7,y-5),[WHITE,WHITE,WHITE],{tidy:!1})},
bg:(d,f)=>tones(d,f,[[0,14,20,-1,0,0],[32,34,18,1,1,1]])});const PEER={...reach(4,38,6),lean:-5};add("mind",YOURS,"Reads along, if you do not mind",{len:96,pose:(f,o={})=>o.gaze?{eye:blink(
f,40)?"shut":"open"}:{...glide(f,[0,{}],[14,PEER],[44,{...PEER,hx:PEER.hx+3}],[60,{...PEER,hx:PEER.hx+3}],[70,{hy:3,ha:-8}],[76,{hy:3,ha:-8}],[96,{}]),lx:f<60?-1+1.6*ramp(f,14,50):
0,ly:f<60?1:0,eye:f>64&&f<80||blink(f,30)?"shut":"open",tail:wag(f,80,92)}}),add("well",YOURS,"Very well put",{len:40,once:1,pose:f=>{const c=bump(f,6,12,28,36);return{arm:(.95+.14*
Math.sin(f*1.6))*c,hy:2*bump(f,2,6,8,14),face:f>8&&f<32?0:1,eye:"happy"}}}),ITEMS.typer=(d,x,y,f=-1)=>{const t=f>=0?Math.round(6*(ramp(f%96,0,64)-ramp(f%96,87,95))):0;part(d,l=>rect(
l,x-4-t+3,y-17,9,9),[PAPER,PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-t+1,y-15+i*2,[6,5,Math.min(6,t)][i],1,"#8f8bb8");part(d,l=>rect(l,x-8-t+3,y-10,17,2),GREY,{tidy:!1}),
part(d,l=>poly(l,[[x-6,y-8],[x+6,y-8],[x+9,y+.9],[x-8,y+.9]]),PINE,{tidy:!1});for(const[i,j]of[[-5,-4],[-2,-4],[1,-4],[4,-4],[-4,-2],[-1,-2],[2,-2],[5,-2]])rect(d,x+i,y+j,2,1,PAPER)};
const TYPED=[6,16,26,38,48,58],keyAt=f=>Math.max(...TYPED.map(s=>bump(f,s-4,s,s+1,s+5)));add("types",YOURS,"Types a copy, for his records",{len:96,item:"typer",at:[2,55],high:18,bg:(d,f)=>ITEMS.
typer(d,2,55,f),pose:f=>{const k=keyAt(f),at0={...reach(9,lerp(41,49,k),-34),lean:-7};return{...glide(f,[0,at0],[64,at0],[72,{hx:-4,hy:5,ha:-4}],[86,{hx:-4,hy:5,ha:-4}],[96,at0]),ly:f>
68?0:1,lx:-1,eye:f>74&&f<88?"happy":k>.7?"half":"open",tail:wag(f,74,86)}},fx:(d,f)=>{f>66&&f<72&&star(d,10,40,1,WHITE)}}),add("homage","With the others","Bows, as it should be don\
e",{reward:"tip",len:60,once:1,keep:1,pose:f=>{const k=bump(f,6,18,42,54);return{...pose({hx:-4,hy:17,ha:-30,lean:-10,l1x:-5,wing:.3},k),eye:k>.4?"shut":"calm"}}}),add("dine","With\
 the others","Eats at a table, with a napkin",{reward:"tip",len:46,once:1,keep:1,pose:f=>{const k=bump(f,0,7,11,18),ch=f>16&&f<34?1:0,c=ch*(f%6<3?1:0);return{hx:-4*k,hy:12*k+c,ha:-10*
k,beak:bump(f,3,7,9,12)+.3*c,arm:1.25*bump(f,30,34,38,44),eye:f<5?"open":f<14?"calm":f<42?"happy":"open"}},neck:(d,f,P)=>part(d,l=>poly(l,[[20+P.hx*.4,38+P.hy*.5],[32+P.hx*.4,38+P.
hy*.5],[25+P.hx*.3,46]]),LINEN,{tidy:!1})}),add("sing","With the others","Hums along, in tune",{pose:f=>{const k=.5+.5*wave(f,4,-.2);return{hy:-2-Math.round(k),hx:wave(f),ha:8+4*k,
lean:3+2*wave(f),beak:.2+.4*k,arm:1,eye:"shut"}}});const sweat=(d,f,x,y)=>{for(let i=0;i<3;i++){const k=(f+i*5)%15;k<10&&drop(d,x+[4,0,8][i]+k*[.7,0,1][i],y-[2,4,0][i]-5*arc(k/14))}};
add("scared","With the others","Oh dear. Oh dear, oh dear",{pose:f=>{const t=f%4<2?1:0;return{dx:t,hx:3,hy:-2,lean:5,arm:1.2,tail:t,eye:"wide",lx:-1,l1x:1,l2x:1}},bg:(d,f,P)=>sweat(
d,f,36+P.hx,22+P.hy)}),add("flee","With the others","Runs, but lets the others go first",{len:48,speed:3,pose:f=>{const back2=f>19&&f<39?f>22&&f<36?-1:0:1;return{...step(f,3,6,4),dy:f%
3<1?-1:0,hx:-2,hy:0,lean:-4,face:back2,wing:.55+.35*wave(f,8),beak:.4,eye:"wide"}},bg:(d,f,P)=>sweat(d,f,37+P.hx,22+P.hy),fx:(d,f,P,o)=>{DUSTS(d,f),plume(d,f-6,54,34,1,o)}});const FLATOUT={
by:6,hx:-7,hy:19,wing:0};add("ko","With the others","Is bowled over",{len:72,once:1,hold:1,pose:f=>{const t=ramp(f,3,21),k=go(f,17,22),b=arc(ramp(f,21,28));return{...pose(FLATOUT,k),
rot:f<21?-2*TAU*ease(t):0,dy:-24*arc(t)-4*b,sq:f>20&&f<24?2:0,wing:f<21?.9*bump(f,3,7,16,21):.35*(1-go(f,21,34)),beak:f<24?.8:0,eye:f<4?"wide":"x"}},fx:(d,f,P,o)=>{dust(d,f-21,36,20);
for(let i=0;i<4;i++)plume(d,f-6-i*3,34+i*5,26+i%2*5,i%2?1:-1,o);f>26&&stars3(d,f,28+P.hx,21+P.hy,8*ramp(f,26,34))}}),add("getup","With the others","Gets up. No harm done, really",{
len:56,once:1,pose:f=>{const k=1-go(f,14,28),s=f>28&&f<36?Math.sin(f*2):0;return{...pose(FLATOUT,k),lean:4*s,wing:.3*Math.abs(s),tail:2*s,arm:.95*bump(f,38,42,47,54),face:f>40&&f<52?
0:1,eye:f<8?"x":f<16?"shut":f>38?"happy":s?"shut":"open"}},fx:(d,f,P,o)=>plume(d,f-30,44,32,1,o)}),add("leap","With the others","Jumps off the edge, eyes shut",{len:28,once:1,pose:f=>{
const c=bump(f,0,7,8,11),t=ramp(f,9,26),e=go(f,18,27);return{by:4*c,hy:4*c-e,lean:12*bump(f,9,13,16,25),dy:f>9?-18*arc(t*.62)+9*e:0,rot:-14*DEG*e,wing:f>8?lerp(.3+.7*Math.abs(Math.
sin(f)),1.05,e)*go(f,8,12):0,l1x:3*t,l1y:3*t,l2y:4*t,eye:f<5?"open":f<20?"shut":"wide",ly:f<9?1:0,noshadow:f>10?1:0}},fx:(d,f)=>dust(d,f-10,42,10)}),add("cheer","With the others","\
Celebrates, within reason",{len:48,pose:f=>{const g=f%24,j=g>5&&g<19?arc((g-5)/14):0,c=bump(g,0,4,5,7)+bump(g,18,20,21,24),w=bump(g,3,8,14,20);return{dy:-11*j,by:3*c,lean:9*j,hy:2*
c-2*j,ha:7*w,wing:w*(.78+.22*Math.sin((g-5)*1.5)),l1y:3*j,l2y:3*j,l1x:2*j,l2x:-1*j,tail:g>18||g<5?f%6<3?1:-1:0,eye:g>3&&g<20?"happy":"shut"}},fx:(d,f)=>{confetti(d,f,60,4,6),confetti(
d,f,14,0,28)}});const rays=(d,k,x,y,c="#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){const a=i*TAU/12,r=27+(i%2?4:0),u=[Math.cos(a),Math.sin(a)*.85];line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+
7*k),y+u[1]*(r+7*k),c)}};add("hero","With the others","Stands with the heroes",{len:80,once:1,pose:f=>{const k=bump(f,6,16,64,76),c=bump(f,0,5,6,10);return{by:3*c,lean:8*k,hy:-4*k+
2*c,hx:1*k,arm:.92*k,l2x:-4*k,tail:k,eye:k>.5?"open":"calm"}},bg:(d,f)=>rays(d,bump(f,14,20,58,66),37,34),fx:(d,f)=>twinkle(d,f,[[6,12,0],[64,16,16]])}),add("takeoff","With the oth\
ers","Takes off, straight up",{len:32,once:1,pose:f=>{const c=bump(f,0,6,8,11),k=go(f,9,28),F=FLY(f+4),s=Math.sin(TAU*f/5);return{by:4*c,hy:lerp(4*c,F.hy,k),hx:F.hx*k,dy:Math.round(
F.dy*k),rot:26*DEG*bump(f,9,14,18,28),wing:f>7?lerp(.5+.55*s,F.wing,go(f,24,31)):0,l1x:9*k,l2x:12*k,l1y:-5*k,l2y:-5*k,eye:f<9?"open":f<22?"wide":"calm",noshadow:k>.5?1:0}},fx:(d,f,P,o)=>{
dust(d,f-10,40,12),plume(d,f-12,46,36,1,o)}}),add("touchdown","With the others","Lands on his heels",{len:44,once:1,pose:f=>{const k=1-go(f,0,14),F=FLY(f),s=Math.sin(TAU*f/5),b=bump(
f,2,7,18,28),q=bump(f,13,16,20,28);return{dy:Math.round(F.dy*k),hx:F.hx*k+2*b,hy:F.hy*k-b,lean:16*b,wing:lerp(.7+.3*s,F.wing,k>.8?1:0)*(1-go(f,22,30)),l1x:9*k-7*b,l2x:12*k-8*b,l1y:-5*
k,l2y:-5*k,by:2*q,tail:wag(f,32,43),eye:f<16?"wide":f<28?"shut":"calm",noshadow:k>.5?1:0}},fx:(d,f)=>{dust(d,f-13,30,12),dust(d,f-18,24,10)}}),add("slip","With the others","Slips o\
n the ice",{len:100,once:1,pose:f=>{const a=bump(f,0,3,22,26),k=go(f,24,36),u=go(f,72,86),q=k*(1-u);return{l1x:a*7*Math.sin(f*1.5)-8*q,l2x:-a*7*Math.sin(f*1.5)-5*q,l1y:a*Math.min(0,
3*Math.cos(f*1.5)),l2y:-a*Math.max(0,3*Math.cos(f*1.5)),lean:a*7*Math.sin(f/3),rot:62*DEG*q,dy:-15*arc(ramp(f,24,38))+q-3*arc(ramp(f,38,44)),hx:a*3*Math.sin(f/2.4)+q,hy:3*a,wing:a*
(.7+.3*wave(f,8))+.45*q,far:a,beak:f<40?.7:0,face:f>86&&f<96?0:1,eye:f<38?"wide":f<66?"x":f<74?"shut":f>84?"happy":"calm",tail:wag(f,86,98)}},fx:(d,f,P,o)=>{if(dust(d,f-37,44,12),f>
42&&f<70&&stars3(d,f,48,16,8*Math.min(ramp(f,42,48),1-ramp(f,64,70))),plume(d,f-38,58,44,1,o),f<24)for(let i=0;i<3;i++){const k=(f+i*4)%12/12;rect(d,44+k*12,55-5*arc(k),1,1,WHITE)}}});
const FID=(d,dx=0,dy=0)=>{const x=17+dx,y=39+dy;line(d,x-5,y-3,x-14,y-7,INK,1),line(d,x-5,y-1,x-14,y-5,INK,1),line(d,x-5,y,x-14,y-4,INK,1),line(d,x-5,y-2,x-14,y-6,WOOD[2]),line(d,x-
5,y-1,x-14,y-5,WOOD[1]),part(d,l=>rect(l,x-16,y-8,2,3),WOOD,{tidy:!1}),part(d,l=>{ell(l,x+2.4,y+1.6,4.4,3.8),ell(l,x-3.4,y-1,3.2,3)},["#7a3514","#b8571f","#e98a42"]),line(d,x+3,y+1,
x-5,y-2,"#f3ead0"),put(d,x+1,y+3,INK),put(d,x+3,y-1,INK)},bowIn=(d,P,s)=>{const[x,y]=hand(P);part(d,l=>line(l,x+2,y+4,x-6,y-12),WOOD,{tidy:!1}),line(d,x-1,y+3,x-8,y-11,WHITE),put(d,
x-7,y-12,WOOD[1]),put(d,x,y+4,WOOD[1]),put(d,x+1,y+4,WOOD[1])},fiddling=f=>({arm:1+.1*Math.sin(TAU*f/16),hx:-1+Math.round(wave(f,1)),hy:3+(f%16<4?1:0),ha:-6+3*wave(f,1),lean:2.4*wave(
f,1),l1y:-2*tapping(f),eye:f%64>34?"shut":"happy"}),played={held:(d,f,P)=>{FID(d,P.hx+1,P.hy-3)},fx:(d,f,P)=>bowIn(d,P)};add("fiddle","Small moments","Plays the violin",{len:64,keep:1,
pose:fiddling,...played,bg:(d,f)=>tones(d,f,[[0,-4,26,-1,0,3],[22,8,16,-1,1,0],[34,-8,34,1,0,2]])}),add("fiddle-wait","With the others","Waits with his violin",{len:96,keep:1,pose:f=>({
...breathe(f),l1y:-2.4*bump(f%16,2,5,6,9),l1x:-1.5*bump(f%16,2,5,6,9),tail:wag(f,48,72),arm:.92,hx:-1,hy:3,ha:-6,face:1,lx:f>20&&f<48?1:f>60&&f<86?-1:0,eye:f%48>44?"shut":"open"}),
...played}),add("bows","With the others","Good day, Gus",{len:48,once:1,keep:1,pose:f=>{const k=bump(f,6,16,26,36);return{...pose({hx:-4,hy:12,ha:-22,lean:-8,l1x:-4},k),arm:.8*bump(
f,2,8,34,44),eye:k>.3?"shut":"calm"}}}),add("glove","With the others","Lays his glove down. He has thought about this",{len:88,once:1,keep:1,pose:f=>{const k=bump(f,26,38,44,54);return{
...pose({...layAt("glove",6,-26),lean:-8},k),arm:1*bump(f,2,8,12,20),face:f>66&&f<80?0:1,hy:k?pose({...layAt("glove",6,-26)},k).hy:-2*bump(f,56,62,80,87),eye:k>.8?"shut":"open"}},held:(d,f,P)=>{
f>9&&f<41&&inBill(d,P,"glove",go(f,9,14))},fx:d=>{},bg:(d,f)=>{f>40&&ITEMS.glove(d,6,55)}}),add("spare","With the others","Has a second glove with him",{flat:1,len:80,once:1,keep:1,
pose:f=>({arm:1*bump(f,34,40,66,76),hy:2*bump(f,18,22,26,32),face:f>8&&f<26?0:1,eye:f<14?"wide":f<32?"half":f>48&&f<60?"shut":"calm"}),fx:(d,f,P)=>{const k=Math.min(shown(P),go(f,38,
44),1-go(f,68,74));if(k>.1){const[x,y]=hand(P);grow(d,k,x,y,l=>ITEMS.glove(l,x-4,y+3))}}}),add("waits","With the others","Holds out his wing and waits",{len:64,keep:1,pose:f=>({...breathe(
f),arm:.9+.03*wave(f,4),lean:-2,hy:0,l1y:f%16<3?-1:0,eye:blink(f,20,52)?"shut":"half"})}),add("tug","With the others","Has hold of the other end",{len:32,keep:1,pose:f=>{const s=wave(
f,6),q=Math.sin(TAU*f/8);return{...reach(5+1.4*q,33,-4),lean:6+3*q,by:1,l1x:-4,l2x:3,tail:q>0?1:-1,wing:.2+.12*q,eye:"shut"}},held:(d,f,P)=>{const[x,y]=tip(P);part(d,l=>rect(l,x-13,
y-1,15,4),["#c98f4e","#e6b06a","#ffe0a8"],{tidy:!1})}}),add("yours","With the others","Here, have mine as well",{len:64,once:1,keep:1,pose:f=>{const k=bump(f,14,26,34,44),n=bump(f,
48,52,55,60);return{...pose({...reach(9,52,-26),lean:-8},k),eye:n>.4?"shut":f>40?"happy":"calm",tail:wag(f,44,62),hy:k?pose({...reach(9,52,-26)},k).hy:3*n}},held:(d,f,P)=>{if(f<30){
const[x,y]=tip(P);part(d,l=>rect(l,x-7,y-1,9,5),["#c98f4e","#e6b06a","#ffe0a8"],{tidy:!1})}},bg:(d,f)=>{f>29&&f<58&&part(d,l=>rect(l,2,51,9,5),["#c98f4e","#e6b06a","#ffe0a8"],{tidy:!1})}}),
add("tuts","With the others","Tut, tut",{len:48,once:1,keep:1,pose:f=>{const s=f>8&&f<38?Math.sin(TAU*f/10):0;return{hx:Math.round(1.6*s),hy:1,arm:1.05*bump(f,2,8,38,46),eye:f>6&&f<
40?"shut":"half"}},fx:(d,f)=>shout(d,-6,16,"TUT TUT",Math.min(ramp(f,6,10),1-ramp(f,34,40)),"#fff3d6")}),add("after","With the others","After you",{len:64,once:1,keep:1,pose:f=>{const k=bump(
f,6,16,46,58);return{...pose({hx:3,hy:8,ha:-14,lean:4,l2x:4},k),arm:.86*k,eye:k>.5?"shut":"calm",tail:k>.5?1:0}}});const flake=(d,x,y,n)=>art(d,x-2,y-2,n?["#.#.#",".###.","#####","\
.###.","#.#.#"]:["..#..",".#.#.","#.#.#",".#.#.","..#.."],{"#":"#dff5ff"});add("flake","In winter","Studies a snowflake until it is gone",{flat:1,len:88,once:1,pose:f=>({arm:.92*bump(
f,6,16,72,82),hy:2*bump(f,38,46,60,66),hx:-1*bump(f,38,46,60,66),ly:f<34?-1:1,lx:-1,eye:f>66&&f<80?"sad":f>40&&f<58?"happy":"open"}),fx:(d,f,P)=>{const[x,y]=hand(P),k=ramp(f,0,36);
f<36?flake(d,lerp(2,x-1,k)+5*Math.sin(f/6)*(1-k),lerp(-14,y-4,k),f%12<6):f<56?flake(d,x-1,y-4,1):f<63?flake(d,x-1,y-4,0):f<74&&drop(d,x-1,y+(f-63)*1.2)}});const SNOW=["#b9c9e6","#e\
af2ff","#ffffff"],SNOWDUCK=(d,x,k)=>{sunk(d,k[0],12,l=>part(l,m=>{blob(m,[[x-9,47],[x,45],[x+10,42],[x+8,50],[x+4,55.9],[x-6,55.9]])},SNOW)),k[1]>.1&&grow(d,k[1],x-5,46,l=>part(l,m=>ell(
m,x-5,40,5,5),SNOW)),k[2]>.1&&(rect(d,x-6,38,1,2,INK),part(d,l=>rect(l,x-14,40,5,2),OR,{tidy:!1}),part(d,l=>{rect(l,x-10,44,10,2),rect(l,x-3,45,2,6)},REDS,{tidy:!1}))};add("snowduc\
k","In winter","Builds a duck, and gives it his scarf",{len:120,once:1,keep:1,pose:f=>{const n=[8,26,44].reduce((q,s)=>Math.max(q,bump(f,s,s+5,s+7,s+13)),0),b=bump(f,74,82,90,100);
return{...pose({hx:-4,hy:9,lean:-8,ha:-14},n),...b>.05?pose({hx:-2,hy:7,ha:-16,lean:-5},b):{},eye:b>.4?"shut":f>62&&f<74?"happy":"calm",tail:wag(f,60,74)}},bg:(d,f)=>{const g=1-ramp(
f,106,119),t=layer();SNOWDUCK(t,0,[go(f,12,22),go(f,30,38),f>49?1:0]),lower(d,t,30*(1-g))}}),add("skate","In winter","Skates, one leg up",{len:48,speed:2.6,bg:(d,f)=>{for(let i=0;i<
4;i++){const x=(f*2.6+i*31.2)%124.8-20,n=Math.min(6,(x+14)/2,(84-x)/2);n>1&&rect(d,x,57,n,1,"#bfe6ff")}},pose:f=>({lean:-8+2*wave(f,1),l2x:9,l2y:-5+Math.round(wave(f,1)),l1x:-1,wing:.32+
.04*wave(f,2),hx:-2,hy:1,tail:1,eye:f<30?"happy":"shut"})}),add("off","Switched off","Winds his watch, and goes to bed",{len:72,once:1,hold:1,pose:f=>{const w=bump(f,0,7,20,28),k=go(
f,34,48);return{arm:.98*w+(w>.9?.03*Math.sin(f*2):0),hy:3*w+LIE.hy*k+k,hx:LIE.hx*k,ha:-8*w,by:6*k,beak:bump(f,27,30,33,37)*.7,eye:w>.4?"open":k>.3||f>27?"shut":"calm",ly:1}},fx:(d,f,P)=>{
const k=Math.min(shown(P),go(f,3,8),1-go(f,20,25));if(k>.1){const[x,y]=hand(P);grow(d,k,x,y,l=>ITEMS.watch(l,x-3,y+6))}}});const COB=["#c98a1b","#ffd24a","#fff0a0"],CORE=["#c9b487",
"#f0e0b8","#fff6dc"],BISC=["#8a5426","#cf8f4c","#efc084"],JELLY=["#a51f45","#e8456f","#ffa6bd"];Object.assign(ITEMS,{corn:(d,x,y,e=0)=>{const at2=(c,r)=>e*14-r*14>c;part(d,l=>{poly(
l,[[x+4,y-5],[x+10,y-4],[x+10,y-2],[x+4,y+.9]])},GREEN,{tidy:!1}),part(d,l=>{rect(l,x-7,y-4,13,5),rect(l,x-8,y-3,1,3)},COB,{tidy:!1});for(let c=0;c<14;c++)for(let r=0;r<2;r++){const u=x-
8+c,v=y-4+r*3;at2(c,r)?rect(d,u,c?v:y-3+r,1,c?r?2:3:1,CORE[c%3?1:0]):c&&c%2===0&&put(d,u,v+1,COB[0])}},biscuits:(d,x,y,n=2,tea)=>{ITEMS.cup(d,x-2,y),tea&&rect(d,x-3,y-6,3,1,BISC[0]);
for(let i=0;i<n;i++)biscuit(d,x+5,y-2-i*3,0,1);part(d,l=>rect(l,x-7,y,16,1),CHINA,{tidy:!1})},jelly:(d,x,y,lean=0,k=1)=>{if(k>.08){const h=Math.round(10*k),at2=v=>Math.round(lean*(v/
10)**1.6);part(d,l=>{for(let v=0;v<h;v++){const w=v>h-2?3:v>h-4?4:5;rect(l,x-w+at2(v),y-2-v,2*w+1,1)}},JELLY,{tidy:!1});for(let v=1;v<h-2;v++)for(const i of[-2,2])rect(d,x+i+at2(v),
y-2-v,1,1,JELLY[0]);h>5&&rect(d,x-3+at2(h-3),y-h+1,1,2,WHITE),h>8&&part(d,l=>ell(l,x+at2(11),y-13,1.4,1.4),REDS,{tidy:!1})}ITEMS.plate(d,x,y)}});const biscuit=(d,x,y,wet2,flat,left=1)=>{
if(x=Math.round(x),y=Math.round(y),flat){part(d,l=>rect(l,x-3,y-1,7,2),BISC,{tidy:!1});return}const n=Math.round(7*left);part(d,l=>{for(let v=0;v<n;v++){const w=v===0||v===6?2:3;rect(
l,x-w,y+v,2*w+1,1)}},BISC,{tidy:!1});for(let v=0;v<n;v++)for(let u=-3;u<4;u++)(v===0||v===6)&&Math.abs(u)>2||(v>6-wet2?put(d,x+u,y+v,BISC[0]):(v===2&&(u===-1||u===2)||v===4&&u===0)&&
put(d,x+u,y+v,"#6b3f1c"))};Object.assign(GRIPS,{corn:[-9,3],biscuits:[-7,1],jelly:[-7,1]}),add("eat-corn","Eating","Types his way along a corn cob",{len:100,once:1,item:"corn",at:[
8,55],back:"gone",pose:f=>{const row2=f<36?0:1,t=f<36?ramp(f,8,31):ramp(f,41,64),x=f<36?lerp(3,16,t)-13*go(f,32,37):lerp(3,16,t),k=bump(f,0,7,65,73),tap=(f>7&&f<32||f>40&&f<65)&&f%
4<2?1:0,w=bump(f,74,79,86,93);return{...pose({...reach(x,50+row2,-34),lean:-8},k),hy:pose(reach(x,50+row2,-34),k).hy-1.6*tap,beak:tap?.5:f>66&&f<76&&f%4<2?.3:0,arm:1.25*w+(w>.9?.07*
Math.sin(f*1.3):0),eye:f>66&&f<90?"shut":f>90?"happy":"open",tail:f>31&&f<38?3:wag(f,90,99)}},fx:(d,f,P)=>{const e=f<36?ramp(f,8,31):1+ramp(f,41,64);if(sunk(d,1-go(f,86,97),9,l=>ITEMS.
corn(l,8,55,e)),f>7&&f<66&&!(f>32&&f<41)){const[x]=tip(P),k=f%6;raw(d,x-2-k*.8,49-4*arc(k/7)+k*.5,COB[1]),raw(d,x+1+k*.5,49-5*arc(k/7)+k*.5,COB[1])}const w=shown(P);if(w>.1&&f>70){
const[x,y]=hand(P);grow(d,w,x,y,l=>part(l,m=>poly(m,[[x-4,y-4],[x+3,y-3],[x+2,y+3],[x-3,y+2]]),LINEN,{tidy:!1}))}}});{const TAKE=i=>({...reach(17,52-i*2,-34),lean:-8}),OVER={...reach(
8,38,-20),lean:-4},DIP={...reach(8,45,-24),lean:-6},one=(a,i)=>[[a,{}],[a+7,TAKE(i)],[a+9,TAKE(i)],[a+16,OVER],[a+21,DIP],[a+(i?25:32),DIP],[a+(i?31:40),OVER]],has=f=>f>7&&f<47?1:f>
63&&f<109?2:0,lost=f=>f>90;add("eat-biscuit","Eating","Dunks his biscuit, once too long",{len:136,once:1,item:"biscuits",at:[8,55],back:"gone",pose:f=>{const up=bump(f,34,38,44,49);
return{...glide(f,...one(0,1),[36,{hy:-2,ha:18,lean:3}],[44,{hy:-1,ha:14,lean:2}],[50,{}],...one(56,0),[103,{...OVER,hy:OVER.hy+3}],[112,{hy:0}],[120,{}],[135,{}]),beak:up>.8&&f%4<
2||f>103&&f<113&&f%4<2?.4:0,eye:up>.5?"shut":f>90&&f<103?"wide":f>103&&f<113?"shut":f>118?"happy":"open",ly:f>90&&f<103?1:0,tail:wag(f,40,50)+wag(f,118,132)}},held:(d,f,P)=>{const n=has(
f);if(!n)return;const[x,y]=tip(P),wet2=n===1?3*ramp(f,20,25):4*ramp(f,76,82),left=n===1?1-ramp(f,36,46):f>90?.42*(1-ramp(f,103,109)):1;f-(n===1?8:64)>4&&left>.1&&biscuit(d,x-2,y-1,
wet2,0,left)},fx:(d,f,P)=>{const s=f-90;s>=0&&s<5&&part(d,l=>rect(l,3,Math.round(43+s*1.2),7,3),[BISC[0],BISC[0],BISC[1]],{tidy:!1}),sunk(d,1-go(f,122,133),13,l=>ITEMS.biscuits(l,8,
55,f<8?2:f<64?1:0,f>96));for(const a of[96]){const k=f-a;if(k>=0&&k<9)for(const u of[-1,0,1])raw(d,6+u*(1+k*.7),47-7*arc(k/9),"#a9642c")}const t=f-(f<60?8:64);if(t>=0&&t<5){const[x,
y]=tip(P);biscuit(d,x-4+Math.max(0,t-3),y,0,1)}(f<90||f>106&&f<122)&&steam(d,f,6,46,1,4)}})}add("eat-jelly","Eating","Bows to his jelly, and it bows back",{len:124,once:1,item:"jel\
ly",at:[8,55],back:"gone",pose:f=>{const p=bump(f,4,9,10,15),b=bump(f,28,36,42,50),s=bump(f,72,79,90,98),j=f>94&&f<112?1.7*Math.sin((f-94)*1.2)*(1-ramp(f,94,112)):0;return{...pose(
{...reach(14,48,-24),lean:-6},p),...b>0?pose({hx:0,hy:8,ha:-24,lean:-5},b):{},...s>0?pose({...reach(12,51,-34),lean:-8},s):{},l1x:3*b,dx:Math.round(j),beak:f>80&&f<92?.35:0,eye:b>.4?
"shut":p>.5?"open":f>52&&f<70?"happy":f>80&&f<92?"shut":f>94&&f<108?"wide":f>108?"happy":"open",tail:f>94&&f<112?2*j:wag(f,54,64)+wag(f,112,122)}},fx:(d,f)=>{const w=f<9?.5*Math.sin(
f*.8):f<52?3.4*Math.sin((f-9)*.95)*Math.exp(-(f-9)/11):0,b=bump(f,48,56,60,67),after=f>66&&f<80?1.2*Math.sin((f-66)*.95)*Math.exp(-(f-66)/8):0,k=1-ramp(f,80,91);sunk(d,1-go(f,110,121),
14,l=>ITEMS.jelly(l,8,55,w+5*b+after+3*(1-k)*(k>0?1:0),k))}});const TAPPED=[10,20,30],FETCHED=[57,81,105],PONDS=128,ponding=f=>{const tap=TAPPED.reduce((n,t2)=>n+bump(f,t2-6,t2,t2+
2,t2+7),0),i=FETCHED.findIndex((t2,n)=>f<t2+(n<2?5:12)),t=FETCHED[i<0?2:i],OVER={hx:-6,hy:3,ha:-8,lean:-7},g=f-t,out={eye:f>110?"happy":"calm",pool:.05,tail:f>112&&f<126?f%4<2?1:-1:
0};return f<36?{...pose(DOWN(12,54,-44),tap),...out,eye:tap>.8?"half":"calm"}:{...glide(g,...i?[[-20,OVER],[-13,DOWN(14,60,-62,{lean:-14})]]:[[-24,{}],[-17,DOWN(14,60,-62,{lean:-14})]],
[-12,DOWN(14,60,-62,{lean:-14})],[-6,{hx:3,hy:-1,ha:18,lean:6}],[-4,{hx:3,hy:-1,ha:18,lean:6}],[0,{hx:-5,hy:0,ha:8,lean:-5}],[4,OVER],[12,{}]),...out,eye:g>-19&&g<-8?"shut":g>-8&&g<
6?"open":out.eye}},RUSH=[["#5f8f3e","#6fae4a","#7fbe5a","#7fbe5a"],["#5a3422","#7a4a30","#a86c44","#a86c44"]],fetched=(d,f,P)=>{const i=FETCHED.findIndex(t=>f>t-13&&f<t);if(i<0)return;
const[x,y]=tip(P);if(i===2){for(const[u,v]of[[-3,1],[2,2],[-1,-1]])part(d,l2=>ell(l2,x+u,y+v,2.4,1.8,1),["#6d6a7a","#a09cac","#cfccd8","#cfccd8"]);return}const a=lerp(1.35,.95,ramp(
f-FETCHED[i],-12,0)),l=i?[[-1,32],[2,26]]:[[-3,32],[0,40],[3,35]],on=(o,u)=>[x-1+o*Math.sin(a)-u*Math.cos(a),y-o*Math.cos(a)-u*Math.sin(a)],reeds=layer();part(reeds,t=>{for(const[o,
h]of l)line(t,...on(o*.4,-3),...on(o,h),1)},RUSH[0],{tidy:!1});for(const[o,h]of l)part(reeds,t=>{for(let q=-7;q<=0;q++)ell(t,...on(o,h+q),1.1,1.1,1)},RUSH[1],{tidy:!1});lower(d,reeds,
44*(1-go(f-FETCHED[i],-13,-5)))};add("pond","part","Taps on the ground until there is a pond",{len:PONDS,once:1,pose:ponding,held:(d,f,P)=>fetched(d,f,P)}),add("unpond","part","Put\
s his pond away",{len:96,once:1,pose:f=>ponding(127-f*127/95),held:(d,f,P)=>fetched(d,127-f*127/95,P)});const SWIMS={by:7,hy:5,noshadow:1,pool:.05},wake=(d,f,P)=>{const w=18+(f>>3)%
3;for(const s of[-1,1])rect(d,39+P.dx+s*w-2,55,4,1,"#d8f0ff"),rect(d,39+P.dx+s*(w+5)-1,55,2,1,"#8edaf4")},wet={bg:(d,f,P,o)=>{o.laid||pool3(d,1,f)}},into={intro:{len:16,pose:f=>({...glide(
f,[0,{}],[15,{by:7,hy:5}]),noshadow:f>8?1:0,pool:.05}),bg:(d,f)=>pool3(d,go(f,0,9),f)}};add("paddle","Small moments","Goes for a swim, head well above the water",{len:144,...into,...wet,
pose:f=>{const b=Math.sin(TAU*f/48)>0?1:0,k=bump(f,60,66,92,98);return{...SWIMS,by:7-b,dx:Math.round(3*Math.sin(TAU*f/144)),hy:5-2*k,face:f>66&&f<92?-1:f>61&&f<97?0:1,tail:f>20&&f<
34||f>108&&f<120?f%4<2?1:-1:0,eye:f%48>30&&f%48<33?"shut":k>.5?"happy":"calm"}},fx:wake}),add("dabble","Small moments","Tail up. One does look away for a moment",{len:128,...into,...wet,
pose:f=>{const k=bump(f,14,26,70,82),r=bump(f,86,89,102,107),s=f%4<2?1:-1;return{...SWIMS,by:7*(1-k)+(k<.1&&Math.sin(TAU*f/48)>0?-1:0),dy:7*k,dx:2*k,rot:-1.3*k,hx:2*s*r*.6-6*k,hy:5*
(1-k)+11*k,ha:8*s*r,tail:k>.9?f%6<3?2:-2:2*s*r,l1x:k>.6?3*Math.sin(f*.8):0,l2x:k>.6?-3*Math.sin(f*.8):0,eye:r>.2?"shut":f>108&&f<122?"happy":"calm"}},fx:(d,f,P)=>{(f<14||f>84)&&wake(
d,f,{dx:0}),splash(d,f-22,26,8),splash(d,f-78,30,8);for(let i=0;i<14;i++){const k=f-87-i;if(k<0||k>9)continue;const a=-Math.PI*hash(i),v=2+1.4*hash(i+30),x=28+Math.cos(a)*(9+v*k),y=34+
Math.sin(a)*(6+v*k)+k*k*.16;y<55&&drop(d,x,y)}}});const CUT=d=>d.map((c,i)=>i>=8008?0:c),scene=(d,f,L,fn,x=4)=>rises(d,go(f,0,12)*(1-go(f,L-13,L-1)),x,fn),WATER=["#2f62b8","#4f8fe0",
"#a9d8ff"],ICE=["#7fb2d8","#c6e8fb","#ffffff"],WALNUT=["#4d2c1c","#7a4a2e","#a8714a"],NIGHT=[["#132549","#1a3160","#4a72a8"],["#1a3160","#24406e","#7aa4d4"]],LOCH=[["#47566a","#5c6\
e82","#98aab8"],["#3c4a5e","#50627a","#a8bac6"]],waves=(l,y,f,o=0,x0=-13,x1=84,C=WATER)=>part(l,m=>{for(let x=x0;x<=x1;x++){const e=clamp(Math.min(x-x0,x1-x)/7),t=Math.round(y+1.5*
Math.sin((x+f*.7+o)*TAU/18)+9*(1-ease(e)));t<57&&rect(m,x,t,1,57-t)}},C,{tidy:!1}),E=(id,name,len,def)=>add(id,EGG,name,{len,once:1,keep:1,...def}),framed=(l,x,y,w,h,C=GOLD,paper=PAPER)=>{
part(l,m=>rect(m,x-w/2-2,y-h-4,w+5,h+5),C,{tidy:!1}),rect(l,x-w/2,y-h-2,w+1,h+1,INK),rect(l,x-w/2+1,y-h-1,w-1,h-1,paper)},EARS=(l,x,y,up)=>{const S="#8a6a4a",c="#5f4630",g=up?[[x-8,
y-3],[x+8,y-3]]:0;part(l,m=>{ell(m,x+2,y,5.4,5),up?(rect(m,x-1,y-14,3,11),rect(m,x+4,y-13,3,10)):(rect(m,x-12,y-4,11,3),rect(m,x-11,y+1,10,3))},["#8a6a4a","#d9b98a","#f3dcb4"],{tidy:!1,
ink:c}),rect(l,x+1,y-2,2,2,c)};E("rabbit","Is it a duck?",136,{pose:f=>{const t=bump(f,58,68,92,102);return{hx:-2,hy:2-3*t,ha:26*t+(f>24&&f<48?5*Math.sin(TAU*f/12):0),lean:3*t,eye:f>
70&&f<92?"wide":f>104&&f<122?"happy":"open",arm:.95*bump(f,100,106,118,126)}},bg:(d,f)=>scene(d,f,136,l=>{rect(l,-2,40,2,17,WOOD[1]),line(l,-8,57,-3,30,WOOD[0],2),line(l,8,57,3,30,
WOOD[0],2),framed(l,0,38,24,24),EARS(l,2,27,f>64&&f<98)},0),fx:(d,f)=>{const k=Math.min(ramp(f,26,30),1-ramp(f,50,54)),m=Math.min(ramp(f,70,74),1-ramp(f,94,98));says(d,27,8,"DUCK",
k),says(d,25,6,"RABBIT",m)}});const BRASS=["#9c6a1c","#d9a441","#ffe09a"],cog=(l,x,y,r,a,C=BRASS)=>{part(l,m=>{ell(m,x,y,r,r);for(let i=0;i<6;i++){const b=a+i*TAU/6;rect(m,x+(r+.6)*
Math.cos(b)-.5,y+(r+.6)*Math.sin(b)-.5,2,2)}},C,{tidy:!1}),rect(l,x,y,1,1,INK)},tick=f=>Math.floor(f/4)*4,above=(d,y)=>new Proxy(d,{set:(t,i,v)=>((i/104|0)-20<=y&&(t[i]=v),!0)}),windUp=(d,x,y,c)=>{
const w=Math.round(6*Math.abs(c)),p=layer();if(part(p,m=>{if(rect(m,x-1,y-8,2,10),w<2)rect(m,x-1,y-16,2,9);else{for(const s of[-1,1])ell(m,x-.5+s*(w*.5+.8),y-12,w*.5+1,4);rect(m,x-
1,y-11,2,4)}},BRASS,{tidy:!1}),w>3)for(const s of[-1,1])for(let v=-1;v<2;v++)for(let u=0;u<(w>4?2:1);u++)rect(p,Math.round(x-.5+s*(w*.5+1.2))-(s<0?u:-u),y-12+v,1,1,INK);for(let i=0;i<
p.length;i++)p[i]&&(d[i]=p[i])};E("clockwork","Made in 1739",144,{pose:f0=>{const f=f0>118?f0:tick(f0),w=bump(f0,14,18,112,120),n=bump(f,48,56,60,68),run=f0>36&&f0<112;return{...n>
.05?pose({...reach(10,50,-34),lean:-8},n):{},hx:n>.05?pose(reach(10,50,-34),n).hx:run?f%8<4?1:-1:0,face:f>72&&f<96&&f%16<8?-1:1,tail:run&&f%8<4?2:0,by:f0>98&&f0<112?3:0,l1y:run&&f%
8<4?-2:0,l2y:run&&f%8>3?-2:0,wing:run&&f>68&&f%8<4?.3:0,eye:f0<14?"calm":w>.5?"open":f0>130?"happy":"calm",beak:n>.9?.5:0}},bg:(d,f)=>{const k=bump(f,6,16,120,132);if(k>.02&&inFrame(
0,17*(1-k),0,0,0,()=>{const l=k<1?above(d,40):d,c=Math.cos((f<36?f:-f/3)*.4);windUp(l,47,36,c),part(l,m=>rect(m,44,34,6,4),BRASS,{tidy:!1})}),f<58)for(const[x,y]of[[4,55],[7,55],[10,
55],[6,54]])f>36&&rect(d,x,y,2,1,GOLD[1])},fx:(d,f)=>{const k=f-102;if(k>=0&&k<41){const y=Math.min(52,42+k*k*.3);sunk(d,1-go(k,30,40),9,l=>cog(l,60+Math.min(k,14)*.5,y,2.6,k<14?k*
.3:4))}f>36&&f<108&&f%8<3&&shout(d,50,14,"TIC",1,BRASS[1])}});const RUBBER=SUITS.rubber.c,bathduck=(l,x,y,s=1)=>climb(l,x,9,(m,a)=>{x=Math.round(a),y=Math.round(y),part(m,q=>{ell(q,
x+1.5,y-3.4,6,3.6),poly(q,[[x+5,y-5],[x+9,y-8],[x+7,y-2]]),ell(q,x-3,y-9,3.6,3.4)},RUBBER[0],{tidy:!1}),rect(m,x-9,y-9,3,2,RUBBER[4][1]),rect(m,x-4,y-10,1,2,INK)});E("cargo","They \
fell off a ship",160,{post:CUT,pose:f=>{const k=bump(f,10,24,134,148);return{dy:-8*k+Math.round(1.4*Math.sin(TAU*f/26)*k),rot:3*DEG*Math.sin(TAU*f/26+1)*k,by:6*k,l1y:0,face:f>96&&f<
128?-1:f>92&&f<132?0:1,hy:f>58&&f<74?4*bump(f,58,62,68,74):0,eye:f>40&&f<56?"wide":f>58&&f<74?"shut":f>96?"happy":"open",noshadow:k>.3?1:0}},bg:(d,f)=>{const k=go(f,0,14)*(1-go(f,146,
159));sunk(d,k,22,l=>{waves(l,42,f,4,-13,84,["#24508f","#3a74bd","#7fb6ea"]);for(const o of[0,30,60]){const x=-30+(f-o)*1.1;k>.6&&x>-26&&x<100&&bathduck(l,x,44+1.5*Math.sin((x+f*.7)/
3),1)}})},fx:(d,f)=>{const k=go(f,0,14)*(1-go(f,146,159));sunk(d,k,14,l=>{waves(l,49,-f,0)});for(const o of[14,74]){const x=-30+(f-o)*1.3;k>.6&&x>-26&&x<98&&sunk(d,k,22,l=>{const t=layer();
bathduck(t,x,53+Math.sin(f/5),1);for(let i=0;i<7696;i++)t[i]&&(l[i]=t[i])})}}});const rod=(l,x,y,f)=>{line(l,x,-20,x,y-5,"#dcd8f0"),art(l,x-2,y-5,["..#..","..#..","#.#..","#.#..","\
.#..."],{"#":STEEL[1]})},lifted=f=>go(f,44,66)*(1-go(f,100,116)),HOOKED=(l,x,Y)=>art(l,x-3,Y-4,["..ooo..",".oyyyo.","oy...yo","oy...yo","oy...yo",".oyyyo.","..ooo.."],{o:INK,y:GOLD[1]});
E("hook","Hooked",136,{pose:f=>{const u=go(f,44,66)*(1-go(f,100,116)),s=Math.sin(TAU*f/24);return{dy:-20*u,rot:u>.2?5*DEG*s:0,l1y:3*u,l2y:3*u,l1x:2*s*u,l2x:-2*s*u,wing:(f>42&&f<58?
.7*Math.abs(Math.sin(f)):0)+.92*bump(f,70,77,91,98),by:3*bump(f,114,118,120,128),eye:f<38?f>18?"open":"calm":f<70?"wide":f<100?"half":"calm",ly:f<40?-1:0,face:f>74&&f<96?0:1}},skin:(d,f,P)=>{
if(P.wing<.3||f<62)return;const[x,y]=hips(P,44,43.6),[u,v]=turn2(x-38,y-43,P.rot),X=Math.round(38+u+P.dx),Y=Math.round(42+v+P.dy);part(d,l=>ell(l,X,Y,3.6,3.2),[PAPER,WHITE,WHITE],{
tidy:!1}),art(d,X-1,Y-2,["###","..#",".#.",".#."],{"#":REDS[1]})},mid:(d,f)=>{const g=Math.min(go(f,0,8),1-go(f,126,135));g>.02&&still(()=>HOOKED(d,40,Math.round(37-20*lifted(f)+11*
(1-g))))},fx:(d,f,P)=>{const u=go(f,44,66)*(1-go(f,100,116)),x=40,y=f<44?lerp(-24,35,go(f,10,38)):f>116?lerp(35,-24,go(f,118,134)):35-20*u;f>8&&f<135&&rod(d,x,y,f)}});const HEAPS=[],
HEAP=l=>{if(!HEAPS[0]){const h=layer();part(h,m=>blob(m,[[-10,57],[-7,51],[2,45],[14,43],[26,44],[38,47],[48,52],[53,57]]),GOLD,{tidy:!1});for(let r=0;r<5;r++)for(let i=0;i<12;i++){
const x=-10+i*5.6+r%2*2.8,top=43+((x-18)/32)**2*14,y=top+r*3.4;y<55.5&&x<52&&x>-7&&part(h,m=>ell(m,x,y,3.2,i%3?1.7:2.6),["#c9851a","#ffc94d","#fff0a0"],{tidy:!1,ink:"#8a5510"})}HEAPS.
push(h)}HEAPS[0].forEach((c,i)=>{c&&(l[i]=c)})};E("vault","A dip before breakfast",152,{post:CUT,pose:f=>{const j=ramp(f,24,44),down=f>42&&f<78,up=bump(f,80,92,122,136);return{...glide(
f,[0,{}],[16,{}],[22,{by:4,hy:3}],[30,{dy:-26,rot:-20*DEG,wing:.9}],[44,{dy:26,dx:-14,rot:-100*DEG,wing:.1}],[78,{dy:34,dx:-16,rot:-100*DEG}],[80,{dy:30,dx:-14}],[94,{dy:5,dx:-12,by:3}],
[122,{dy:5,dx:-12,by:3}],[136,{dy:0,dx:0}],[151,{}]),eye:f<22?"happy":f<78?"shut":f<122?"happy":"calm",beak:f>96&&f<112?.7:0,wing:f>24&&f<38?.8:f>96&&f<122?.4+.3*Math.sin(f/2):0,noshadow:f>
20&&f<136?1:0,tail:wag(f,138,150)}},bg:(d,f)=>scene(d,f,152,l=>{part(l,m=>blob(m,[[4,57],[10,46],[22,42],[36,43],[46,48],[52,57]]),["#a86f14","#dba02f","#ffd76a"])},20),fx:(d,f,P)=>{
const s=f-40;if(s>=0&&s<25)for(let i=0;i<6;i++){const a=[-1.25,-.8,-.3,.25,.75,1.2][i],x=18+a*(4+s*.72),y=53-[20,34,44,38,30,17][i]*arc(s/24);penny(d,x,y,Math.sin(s*.7+i*1.9))}for(const b of[
98,105])if(f>b&&f<b+17){const k=f-b,[x,y]=tip(P);penny(d,x-4-k*.7,y+4-1.6*k+.19*k*k,1)}scene(d,f,152,l=>HEAP(l,f),20)}});const SPOT=(d,x,k)=>{const r=34.4*k;if(!(r<1))for(const[q,c]of[
[1,INK],[0,"#f4f1ff"],[-3,"#ffffff"]])r+q>0&&ell(d,x+.5,57.5-34.4,r+q,r+q,c)};E("agent","The name is Dunk",152,{dress:f=>f>11&&f<140?{outfit:"tux"}:null,pose:f=>{const w=f>11&&f<60,
away=f>117&&f<140,t=bump(f,60,66,108,114),a=bump(f,62,70,102,110);return{...w?step(f,1.3,16,3):away?step(f,2.8,12,3):{},dx:w?lerp(62,0,ramp(f,12,59)):away?-62*ramp(f,117,139):0,arm:.98*
a,hy:-1*t,face:f>104&&f<116?0:1,eye:t>.5?f>78&&f<100?"half":"open":"calm"}},bg:(d,f,P)=>{f>11&&f<140&&SPOT(d,45-9*go(f,20,59),1)},post:(d,f)=>{if(f<12||f>139||f>60&&f<117)return d;
const cx=Math.round(45-9*go(f,20,59))+.5,r=34.4;return d.map((c,i)=>c&&Math.hypot(i%104-16-cx,(i/104|0)-20-(57.5-r))>r+1.2?0:c)},fx:(d,f,P)=>{if(f<12)return SPOT(d,45,go(f,2,11));if(f>
139)return SPOT(d,36,1-go(f,139,150));const[x,y]=hand(P),k=Math.min(shown(P),go(f,67,72),1-go(f,102,107));if(k>.1&&grow(d,k,x,y,l=>{part(l,m=>{rect(m,x-7,y-2,8,2),rect(m,x-4,y,3,2)},
GREEN,{tidy:!1}),rect(l,x-8,y-2,1,2,"#ff8b2b")}),f>78&&f<98)for(let i=0;i<4;i++){const q=f-78-i*4;q>0&&q<12&&drop(d,x-9-q*1.2,y+q*q*.12-1,"#5b9bec")}}});const DECOY=(l,x)=>{part(l,
m=>{poly(m,[[x-12,44],[x+6,43],[x+15,38],[x+12,47],[x+6,51],[x-8,51]]),poly(m,[[x-12,46],[x-12,32],[x-8,29],[x-3,30],[x-2,35],[x-4,46]])},WOOD,{tidy:!1}),part(l,m=>rect(m,x-18,34,6,
3),["#8a5a3b","#c98f4e","#e6b06a"],{tidy:!1});for(const[u,v,w]of[[-4,46,9],[-9,48,8],[4,44,6],[-10,39,5]])rect(l,x+u,v,w,1,WOOD[0]);rect(l,x-9,33,2,2,INK),part(l,m=>rect(m,x-12,51,
24,2),WOOD,{tidy:!1});for(const u of[-8,8])part(l,m=>ell(m,x+u,54.6,2.2,2.2),REDS,{tidy:!1})};E("decoy","She does not say much",160,{pose:f=>{const b=bump(f,26,36,44,54),k=bump(f,64,
72,78,84),n=bump(f,96,100,104,110);return{...pose({hx:-3,hy:9,ha:-18,lean:-6},b),arm:1*bump(f,58,66,88,96),hx:-3*b-4*n,ha:-18*b-8*n,hy:9*b+2*n,face:f>128&&f<148?0:1,eye:b>.4?"shut":
f>60&&f<94?"happy":f>110&&f<126?"wide":f>126?"shut":"open",tail:wag(f,60,90)}},bg:(d,f)=>scene(d,f,160,l=>{const t=f>100&&f<124?8*DEG*Math.sin((f-100)*.8)*(1-ramp(f,104,124)):0,m=layer();
DECOY(m,0),m.forEach((c,i)=>{if(!c)return;const u=103-i%104+-71,j=(i/104|0)*104+u;u>=0&&u<104&&(l[j]=c)})},0),fx:(d,f)=>{const k=Math.min(ramp(f,66,70),1-ramp(f,86,92));k>0&&heart(
d,20,10-(f-66)*.15,"#ff6b8a",k>.6),f>101&&f<114&&shout(d,0,16,"TOK",Math.min(ramp(f,101,103),1-ramp(f,110,114)),WOOD[2])}});const PRINT=["#.#.#",".###.","..#.."],tracks=(l,f,a,b)=>{
for(let i=0;i<6;i++){const x=-12+i*9-f%45*0;i*9>=a&&i*9<=b&&art(l,x,55+i%2,["###",".#."],{"#":"#2b2747"})}},SEARCH={...reach(12,42,-20),lean:-8};E("detective","The footprints",160,
{pose:f=>{const q=glide(f,[0,{}],[11,{}],[21,WINGED],[24,WINGED],[35,SEARCH],[86,SEARCH],[97,WINGED],[100,WINGED],[109,{}]),k=bump(f,32,40,78,86),s=f>32&&f<86?Math.sin(TAU*f/25):0,
w=bump(f,111,116,125,131);return{...q,hx:(q.hx||0)+4*s*k,l1x:w>.1?-5*w:0,l1y:w>.1?-4*w:0,hy:(q.hy||0)+5*w,face:f>132&&f<147?0:q.face??1,eye:w>.5||f>126&&f<140?"wide":f>140?"happy":
"open",ly:1}},bg:(d,f)=>{const g=1-go(f,146,158);if(g>.1)for(let i=0;i<6;i++)f>6+i*3&&art(d,-12+i*7,55+i%2,["#.#","###",".#."],{"#":"#2b2747"+(g<1?"88":"")})},...outOf(22,99,(l,x,y,P)=>{
const s=clamp(P.face*1.6,-1,1),u=x-9*s,v=y+6;line(l,x-s,y,x-5*s,y+3,INK,3),line(l,x,y,x-5*s,y+3,WOOD[1]),part(l,m=>ell(m,u,v,5,5),GOLD),ell(l,u,v,3.6,3.6,"#bfe6ff"),art(l,u-2,v-2,[
"#...#","##.##","#####",".###.","..#.."],{"#":"#5b55a0"})})}),E("fog","The last plane",176,{pose:f=>{const w=bump(f,88,95,106,114);return{...breathe(f),arm:w>.1?(1.05+.16*Math.sin(
TAU*f/12))*w:0,hy:f>70&&f<92?3*bump(f,70,74,86,92):-1,eye:f>70&&f<92?"shut":f>148&&f<164?"sad":"half",ly:f>94?-1:0,face:f<110||f>147?1:f<113||f>144?0:-1}},bg:(d,f,P,o)=>{o.plain&&scene(
d,f,176,l=>{for(let i=0;i<6;i++)rect(l,-6+i*16,47,2,2,"#ffd76a"),rect(l,-7+i*16,49,4,1,"#8b7f7a");const t=ramp(f,84,140),X=3+76*t*t,Y=34-74*t*t*t;if(X<93){const p=layer(),up=5*go(t,
.3,.7),at2=u=>Y-up*u/12;part(p,m=>{for(let u=-12;u<11;u++){const h=u>8?3:u>6?5:u>-6?6:u>-9?4:3;rect(m,X+u,Math.round(at2(u)+(u>8?1:0)),1,h)}for(let u=-12;u<-8;u++)rect(m,X+u,Math.round(
at2(u)-(u<-10?5:u<-9?3:1)),1,6)},STEEL,{tidy:!1});for(const u of[-5,-2,1,4])rect(p,X+u,Math.round(at2(u)+1),2,2,"#ffe08a");part(p,m=>{for(let u=-4;u<4;u++)rect(m,X+u,Math.round(at2(
u)+5),1,2)},STEEL,{tidy:!1}),rect(p,X+12,Math.round(at2(12))-(f%2?2:0),1,f%2?8:4,WHITE);for(let i=0;i<p.length;i++)if(p[i]){const u=i%104-16;(i/104|0)-20<57&&u>-11&&u<81&&(l[i]=p[i])}}
for(let i=0;i<4;i++){const x=(i*31+f*.3)%73-8;rect(l,x,38+i*4,14,2,"#8d92b4"),rect(l,x+3,37+i*4,8,1,"#8d92b4")}},36)},fx:(d,f,P,o)=>{o.plain?scene(d,f,176,l=>{for(let i=0;i<4;i++){
const x=(i*27+70-f*.4%78+78)%74-8;rect(l,x,52+i,15,2,"#aab0d0"),rect(l,x+3,51+i,9,1,"#aab0d0")}},36):sunk(d,go(f,2,18)*(1-go(f,158,174)),9,l=>{for(let i=0;i<6;i++){const x=(i*29+200-
f*.4)%174-48;rect(l,x,52+i%4,17,2,"#aab0d0"),rect(l,x+3,51+i%4,10,1,"#aab0d0")}})}}),E("shield","Manners",144,{pose:f=>{const k=bump(f,26,34,104,114),h=[48,58,68,76,84].some(s=>f>=
s&&f<s+3)?1:0;return{arm:1.06*bump(f,6,16,119,130),hx:3*k+h,lean:3*k+h,dx:h,eye:k>.5&&f<100?f>44?"half":"open":f>106&&f<124?"shut":"calm",hy:3*bump(f,106,110,116,122)}},fx:(d,f,P)=>{
const k=shown(P),u=bump(f,28,35,102,109),e=Math.round(14*(1-bump(f,17,26,109,118)));let[x,y]=hand(P);if(x=Math.round(x),y=Math.round(y),!(k<.1)){grow(d,k,x,y,l=>{{if(rect(l,x-12+e,
y-2,17-e,3,INK),rect(l,x-12+e,y-1,16-e,1,WOOD[2]),x+=e,part(l,m=>{const r=Math.max(2,17*u);for(let i=-r;i<=r;i++){const w=Math.round((u>.3?9:12-10*u)*Math.sqrt(1-(i/(r+1))**2));rect(
m,x-9-w,y-3+i,w,1)}},NAVY,{tidy:!1}),u>.3)for(const s of[-1,0,1])line(l,x-17+Math.abs(s)*2,y-3+s*6*u,x-10,y-3+s*9*u,NAVY[2]);x-=e}});for(const[i,s]of[48,58,68,76,84].entries()){const q=f-
s,Y=30+i*7%16;q>-9&&q<=0?climb(d,-1+q*1.6,3,(l,a)=>{line(l,a-4,Y,a,Y,"#fff3d6")}):q>0&&q<10&&line(d,-4-q,Y-8*arc(q/12)+q*.8,-1-q,Y-8*arc(q/12)+q*.8+(q%2?2:-2),"#fff3d6")}}}}),E("la\
ke","He went for a swim",152,{post:CUT,pose:f=>{const up=go(f,34,56),s=f>72&&f<104?Math.sin(TAU*f/16):0;return{dy:f<34?lerp(0,34,go(f,12,26)):lerp(34,0,up),noshadow:f>10&&f<60?1:0,
ha:14*bump(f,70,76,100,108)+6*s,hx:1.5*s,hy:-3*bump(f,50,60,108,118),face:f>78&&f<98?-1:f>74&&f<102?0:1,eye:f>34&&f<110?"half":f>118&&f<136?"wide":"calm",arm:.95*bump(f,116,120,134,
142)}},dress:f=>f>30&&f<140?{outfit:"shirt"}:null,bg:(d,f)=>{const k=go(f,0,12)*(1-go(f,58,74));pool3(d,k,f)},fx:(d,f,P)=>{if(splash(d,f-22,38,9),splash(d,f-38,38,10),f>26&&f<60){const l=layer();
pool3(l,1-go(f,58,74),f);for(let i=7904;i<l.length;i++)l[i]&&(d[i]=l[i])}if(f>58&&f<112)for(let i=0;i<4;i++){const q=(f+i*7)%28;q<14&&drop(d,26+i*8,40+q)}hearts(d,f,14,14,3,78,8),hearts(
d,f,62,18,3,84,8)}}),E("band","Gentlemen, it has been a privilege",188,{post:CUT,pose:f=>{const t=bump(f,40,96,118,136),k=bump(f,22,31,130,140),p=k>.5;return{...k>0?pose(fiddling(f),
k):glide(f,[0,{}],[2,{}],[11,WINGED],[13,WINGED],[22,{}],[140,{}],[149,WINGED],[151,WINGED],[160,{}]),rot:9*DEG*t,dy:-2*t,eye:f>96&&f<112?"open":p?"shut":"calm",ly:f>96&&f<112?1:0,
noshadow:f>50&&f<162?1:0,...f>160?{hy:8*bump(f,162,168,173,181),ha:-14*bump(f,162,168,173,181)}:{}}},...outOf(12,150,(l,x,y,P,f)=>{const k=bump(f,20,26,136,142),[u,v]=tip({...P,rot:0,
dx:0,dy:0});inFrame(P.dx,P.dy,P.rot,38,43,()=>FID(l,Math.round(lerp(u-16,P.hx+1,k)),Math.round(lerp(v-33,P.hy-3,k))))}),fx:(d,f,P,o)=>{if(f>21&&f<141){const[x,y]=hand(P);grow(d,shown(
P),x,y,l=>inFrame(0,0,P.rot,38,43,()=>bowIn(l,P)))}const k=go(f,34,50)*(1-go(f,162,184)),h=lerp(58,46,go(f,40,110));k>.02&&sunk(d,k,14,l=>o.plain?waves(l,h,f,0):waves(l,h,f,0,-60,140,
NIGHT[1])),tones(d,f,[[34,-4,22,-1,0,3],[64,8,12,-1,1,0],[100,-6,24,1,0,2]])}});const PLANK=(l,x,y)=>{part(l,m=>rect(m,x-19,y-3,39,4),WOOD,{tidy:!1}),rect(l,x-16,y-2,12,1,WOOD[2]),
rect(l,x+3,y-2,13,1,WOOD[2]),put(l,x+15,y-1,GOLD[1])};E("raft","There was room for two",176,{post:CUT,pose:f=>{const w=bump(f,14,24,82,100),on=go(f,84,104)*(1-go(f,152,166)),b=Math.
round(Math.sin(TAU*f/32));return{dx:14*w+0,dy:12*w-9*on*arc(ramp(f,84,104))-7*on+b*(f>14&&f<160?1:0),by:5*Math.max(w,on),eye:f>24&&f<60?"sad":f>60&&f<84?"half":f>110&&f<150?"happy":
"open",face:f>116&&f<146?0:1,noshadow:f>12&&f<164?1:0,wing:.7*bump(f,84,88,98,104),hx:f>24&&f<80&&f%6<3?1:0}},bg:(d,f,P,o)=>sunk(d,go(f,0,12)*(1-go(f,160,175)),20,l=>{waves(l,45,f,
5,...o.plain?[-13,84,["#1f3f6e","#2f5f98","#6fa4d4"]]:[-60,140,NIGHT[0]]);const b=Math.round(Math.sin(TAU*f/32));PLANK(l,lerp(6,28,go(f,84,104)),50+b),duckling(l,lerp(-4,14,go(f,84,
104)),46+b,f,{kind:1,sit:1})}),fx:(d,f,P,o)=>sunk(d,go(f,0,12)*(1-go(f,160,175)),10,l=>{waves(l,51,-f,0,...o.plain?[-13,84,["#2a5590","#3d78bd","#9fcdf2"]]:[-60,140,NIGHT[1]]);for(const[
x,o2]of[[-6,0],[70,9]])part(l,m=>poly(m,[[x-5,57],[x-3,50+Math.sin(f/8+o2)],[x+2,48+Math.sin(f/8+o2)],[x+6,57]]),ICE,{tidy:!1})})});const PHIAL=(l,x,y,left)=>{part(l,m=>{rect(m,x-1,
y-9,3,4),ell(m,x+.5,y-2.6,4,3.4)},["#7fa8b8","#d8f3ff",WHITE],{tidy:!1}),left>0&&(ell(l,x+.5,y-2,3,2.4*left,"#7ed957"),rect(l,x,y-3-left,1,1,"#d4ffb0"))},PUFFS=[[0,0,11],[-13,4,8],
[12,5,8],[-8,-10,8],[8,-11,8],[-19,-4,5],[18,-5,5],[0,-18,6],[-3,9,7],[7,1,10],[9,10,6],[20,3,6]],puffed=(d,q)=>{if(q<0||q>20)return;const k=Math.min(1,(q+2)/4),t=Math.max(0,(q-7)/
13);if(t<.25){if(part(d,l=>PUFFS.forEach(([x,y,r])=>ell(l,37+x*k,40+y*k-2*t,r*k,r*.9*k)),["#8f8bab","#c9c5dd","#f1eefb"]),k===1)for(const[x,y,w]of[[-10,-4,5],[5,-8,6],[-4,5,6],[11,
4,4]])line(d,37+x-w,40+y,37+x-w+2,42+y,"#8f8bab"),line(d,37+x-w+2,42+y,37+x+2,42+y,"#8f8bab");return}PUFFS.forEach(([x,y,r],i)=>{const z=r*(1-t)*.9;z>1.4&&part(d,l=>ell(l,37+x*(1+t*
.8),40+y*(1+t*.5)-9*t,z,z*.9),["#8f8bab","#c9c5dd","#f1eefb"],{tidy:!1})})};E("jekyll","The other Dunk",176,{dress:f=>f>60&&f<128?{outfit:"devil"}:null,item:null,pose:f=>{const d1=bump(
f,22,30,40,46),sh=f>46&&f<62||f>120&&f<132,b=f>66&&f<120;return{arm:1.12*bump(f,6,14,40,48),hy:-3*d1+(sh?3:0)+(b?-2:0),ha:22*d1,dx:sh&&f%4<2?1:0,by:sh?3:0,lean:b?6:0,wing:b?.55+.3*
Math.sin(TAU*f/16):0,beak:d1>.8?.5:f>78&&f<100?.9:0,eye:sh?"x":b?"mad":f>132&&f<150?"wide":f>150||d1>.4?"shut":"open",face:f>136&&f<146?-1:1,...f>150?pose({hx:-3,hy:9,ha:-18,lean:-6},
bump(f,150,158,164,174)):{}}},fx:(d,f,P)=>{const k=Math.min(shown(P),go(f,10,16),1-go(f,40,45));if(k>.1){const[x,y]=hand(P);grow(d,k,x,y,l=>PHIAL(l,x-3,y+3,1-ramp(f,26,38)))}if(puffed(
d,f-54),puffed(d,f-122),f>78&&f<116){const[x,y]=tip(P);for(let i=0;i<4;i++){const q=(f+i*4)%16;f-q<79||f-q>99||ell(d,x-2-q*1.1,y+Math.sin(q+i)*1.6,1+q*.2,1+q*.18,["#ffe388","#ffb34\
7","#f0612a","#a81b2c"][q>>2])}}}});const ROLL=(l,x,y,a)=>{part(l,m=>ell(m,x,y-2,4.4,2.6),["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1});for(const u of[-1,1])put(l,x+u*1.6,y-3,"#b9783a")};
E("rolls","The dance of the rolls",160,{pose:f=>{const s=f>26&&f<132?1:0,t=TAU*f/16;return{hx:3*bump(f,10,20,138,150)+(s?Math.round(1.6*Math.sin(t/2)):0),hy:s&&f%8<4?1:0,ha:s?7*Math.
sin(t/2):0,arm:(1.12+(s?.02*Math.sin(t):0))*bump(f,8,16,138,148),ly:1,face:f>118&&f<138?0:1,eye:f>60&&f<90?"shut":f>118?"happy":"open"}},fx:(d,f,P)=>scene(d,f,160,l=>{const[hx,hy]=hand(
P),T=[["#cfd6ea","#ffffff","#ffffff"]],on=f>24&&f<132,t=f%32;[0,1].forEach(i=>{const p=on?Math.sin(i?TAU*(f-8)/16:TAU*f/16):0,k=on&&t>20?3:0,x=-3+i*9+(on?2*Math.sin(TAU*f/32):0)+(i?
k:-k),y=45-(on?3*Math.max(0,p):0),u=on?hx-1+i*2:x+6,v=on?hy-1+i:35;line(l,x,y-4,u-1,v,INK,3),line(l,x+1,y-4,u,v,STEEL[1]),ROLL(l,x,y)}),part(l,m=>{rect(m,-12,46,37,4);for(let i=0;i<
6;i++)poly(m,[[-12+i*6.2,49],[-5.8+i*6.2,49],[-9+i*6.2,53]])},T[0],{tidy:!1}),rect(l,-9,54,2,3,WOOD[1]),rect(l,20,54,2,3,WOOD[1])},6),bg:(d,f)=>tones(d,f,[[36,40,12,1,0,0],[76,48,14,
1,1,1],[104,42,10,1,0,2]])}),E("silly","It is a perfectly normal walk",144,{pose:f=>{const on=f>14&&f<128,g=(f-14)%38,a=on?bump(g,0,7,12,18):0,b=on?bump(g,19,24,26,31):0,c=on?bump(
g,27,30,32,37):0;return{l1x:-11*a+2*c,l1y:-8*a,l2x:8*b-6*c,l2y:-4*b-7*c,by:3*bump(g,14,18,20,24)*(on?1:0),lean:25*a-6*b,hx:3*a,hy:-2-2*a,ha:6*a,dy:-2*c,eye:"half",tail:b>.3?2:0}}}),
HATS.hatter=[[".hgggggggggggd.",".hgggggggggggd.","..ggggggggggg..","..hggggggwwgd..","..rrrrrrrwwrr..","..rrrrrrrwwrr..",".hggggggggggd..","ggggggggggggggg","ddddddddddddddd"],8,{
g:"#5f8f3f",h:"#a5cf78",d:"#3c6126",r:"#8a45c9",w:PAPER},0],E("teaparty","No room, no room",168,{pose:f=>{const p=bump(f,24,32,52,60),s=bump(f,72,78,92,98),w=bump(f,112,116,136,144);
return{arm:p>s?1.02*p:1.16*s,hy:-2*s,ha:10*s,hx:0,lean:0,eye:s>.4?"shut":f>60&&f<72?"happy":w>.4?"wide":f>140&&f<156?"happy":"open",ly:1,face:f>142&&f<156?0:1}},fx:(d,f,P)=>{const[
x,y]=hand(P),p=bump(f,32,37,47,52),m=go(f,60,70),s=bump(f,72,78,92,98),q=clamp((P.arm-.98)/.17),took=s>.02&&f>74&&q>0,pot=lerp(9,-4,m),cup=lerp(-5,10,m);if(scene(d,f,168,l=>{part(l,
m2=>{rect(m2,-13,46,32,3)},["#cfd6ea",WHITE,WHITE],{tidy:!1});for(const q2 of[-10,14])rect(l,q2,50,2,7,WOOD[1]);if(took||ITEMS.cup(l,cup,44),p<=0&&(ITEMS.pot(l,pot,45-3*arc(m)),f>110&&
f<142)){const u=bump(f,112,118,132,140)*6;part(l,m2=>{ell(m2,-3,38-u,3.4,3),ell(m2,-6,35.6-u,1.4,1.4),ell(m2,0,35.6-u,1.4,1.4)},["#8a6a4a","#c29a6c","#e6c79a"],{tidy:!1}),f%24<20&&
(rect(l,-5,38-u,2,1,INK),rect(l,-1,38-u,2,1,INK)),ITEMS.pot(l,pot,45)}},4),p>0&&(inFrame(0,0,-34*DEG*p,16,41,()=>ITEMS.pot(d,9,45-4*p)),f>37&&f<48))for(let v=38;v<41;v++)raw(d,-2,v,
"#c98f4e");took&&ITEMS.cup(d,lerp(cup,x-3,q),lerp(44,y+3,q)),f>116&&f<136&&says(d,2,16,"ZZZ",Math.min(ramp(f,116,120),1-ramp(f,132,136)),-1)}});const SPREAD=(l,k)=>part(l,m=>{if(k>=
1)rect(m,-9,54,27,2),rect(m,-6,53,20,1);else{const x=lerp(10,4.5,k),w=lerp(7,13.5,k);poly(m,[[x-w+2,lerp(44,53,k)],[x+w-2,lerp(44,53,k)],[x+w,lerp(53.5,55.9,k)],[x-w,lerp(53.5,55.9,
k)]])}},TWEED,{tidy:!1}),CARRIED=(d,f,P)=>{if(f<23||f>49)return;const[x,y]=tip(P),h=lerp(2,9,go(f,23,36)),w=lerp(2,7,go(f,23,34));part(d,l=>poly(l,[[x-w+2,y-1],[x+w-2,y-1],[x+w,y+h],
[x-w,y+h]]),TWEED,{tidy:!1})};E("coat","After you",176,{pose:f=>{const b=f<76,n=bump(f,92,100,124,134);return{...b?glide(f,[0,{}],[12,{}],[22,WINGED],[25,WINGED],[37,{hy:-1,ha:4}],
[40,{hy:-1,ha:4}],[50,{...reach(10,45,-24),lean:-8}],[60,{...reach(10,52,-38),lean:-10}],[63,{...reach(10,52,-38),lean:-10}],[74,{}]):{},...n>.02?pose({hx:-3,hy:9,ha:-18,lean:-6},n):
{},dx:10*go(f,70,84)*(1-go(f,150,166)),eye:n>.4?"shut":f>134&&f<160?"happy":"calm",tail:wag(f,136,156)}},bg:(d,f)=>{const k=go(f,0,14)*(1-go(f,154,172));puddle(d,k,f,4),f>49&&sunk(
d,1-go(f,150,164),6,l=>SPREAD(l,go(f,50,60)))},skin:(d,f,P)=>{P.face<0&&CARRIED(d,f,P)},held:(d,f,P)=>{P.face>=0&&CARRIED(d,f,P)},fx:(d,f)=>{[0,12,24].forEach((o,i)=>{const x=98-(f-
84-o)*1.75;f>84+o&&x>-40&&x<96&&duckling(d,x,x<19&&x>-10?53:56,f+i*3,{kind:i,walk:1})})}});const BITTEN=(d,x,y,n)=>{x=Math.round(x),y=Math.round(y),part(d,l=>{rect(l,x-1,y-2,3,5),n<
3&&rect(l,x+1,y-1,2,3),n<2&&rect(l,x-2,y,1,2)},[PAPER,PAPER,WHITE],{tidy:!1}),n<3&&rect(d,x+1,y-2,2,5,REDS[1]),n<2&&rect(d,x-1,y+1,3,2,REDS[1]),rect(d,x-1,y-2,3,1,REDS[1]),rect(d,x-
1,y+2,3,1,REDS[0]),rect(d,x,y-4,1,2,WOOD[0])};E("newton","He has an idea",152,{pose:f=>{const h=bump(f,32,34,36,46),c=bump(f,86,94,128,138);return{by:6-6*go(f,60,72),hy:2+4*h-3*c,hx:h,
arm:1.12*c,eye:h>.3?"x":f>46&&f<60?"wide":f>114&&f<128?"shut":f<30?f<24?"shut":"half":"open",ly:f>46&&f<94?-1:0,beak:f>114&&f<128&&f%6<3?.4:0,sq:h>.5?2:0}},bg:(d,f)=>scene(d,f,152,
l=>{part(l,m=>{poly(m,[[59,57],[61,30],[58,14],[67,14],[66,30],[69,57]])},WOOD,{tidy:!1}),part(l,m=>{for(const[x,y,r]of[[62,4,15],[46,2,12],[34,-2,10],[74,-3,10],[56,-9,11]])ell(m,
x,y,r,r*.72)},["#2c7a4b","#46a45e","#8fdc95"]);for(const[x,y]of[[44,5],[60,9],[70,0],[52,-6]])part(l,m=>ell(m,x,y,2,2),REDS,{tidy:!1})},60),fx:(d,f,P)=>{const ap=(x2,y2)=>{part(d,l=>ell(
l,x2,y2,2.6,2.4),REDS,{tidy:!1}),rect(d,x2,y2-4,1,2,WOOD[0])};if(f>24&&f<33)ap(31,lerp(4,22,((f-24)/9)**2));else if(f>=33&&f<58){const k2=(f-33)/16;ap(lerp(31,8,clamp(k2)),k2<1?22+
31*k2*k2-14*arc(k2)*.6:53)}else f>=58&&scene(d,f,152,l=>{part(l,m=>ell(m,8,53,2.6,2.4),REDS,{tidy:!1}),rect(l,8,49,1,2,WOOD[0]),f>141&&BITTEN(l,15,53,3)},8);const[x,y]=hand(P);if(f>
89&&f<100)ap(lerp(31,x-1,(f-88)/12),lerp(4,y-3,((f-88)/12)**2));else if(f>=100&&f<115)ap(x-1,y-3);else if(f>=115&&f<142){const q=ramp(f,128,139),[a,b]=q>0?hand({...P,arm:1.12,hx:0,
hy:-1}):[x,y],u=lerp(a-1,15,q),v=lerp(b-3,53,q*q);BITTEN(d,u,v,f<121?1:f<127?2:3)}const k=Math.min(ramp(f,62,66),1-ramp(f,84,88));k>0&&bubble(d,0,2,17,12,(a,b,l)=>{rect(l,a+7,b+2,3,
3,REDS[1]),rect(l,a+8,b+6,1,3,INK),rect(l,a+6,b+8,5,1,INK),put(l,a+8,b+9,INK)},k)}});const SIGN=(l,x,top,two,k=1)=>{if(rect(l,x-1,38,3,19,WOOD[0]),rect(l,x,38,1,19,WOOD[2]),part(l,
m=>rect(m,x-14*k,17,28*k+1,21),CREAM,{tidy:!1}),k>.93){const w=t=>[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1);word(l,x-Math.floor(w(top)/2),21,top,REDS[1]),word(l,x-Math.floor(
w(two)/2),29,two,INK)}};E("season","There is a mistake on the sign",152,{pose:f=>{const g=bump(f,56,64,78,86);return{hx:-3*g+(f>34&&f<50?1:0),arm:1*g,eye:f>28&&f<54?"wide":f>96&&f<
136?"happy":"open",face:f>40&&f<52||f>104&&f<122?0:1,hy:2*bump(f,110,114,118,124),tail:wag(f,96,130),dx:f>28&&f<40&&f%4<2?1:0}},bg:(d,f)=>scene(d,f,152,l=>{const k=Math.abs(Math.cos(
Math.PI*go(f,64,78)));SIGN(l,0,f<71?"DUCK":"TEA",f<71?"SEASON":"TIME",Math.max(.12,k))},0),fx:(d,f,P)=>sweatIf(d,f>30&&f<54,f,P)});const sweatIf=(d,on,f,P)=>{on&&sweat(d,f,36+P.hx,
22+P.hy)};E("nessie","The surgeon’s photograph",160,{pose:f=>{const k=go(f,14,32)*(1-go(f,128,144));return{dy:15*k+Math.round(Math.sin(TAU*f/40))*(k>.9?1:0),hy:-11*k,hx:-2*k,ha:-6*
k,by:0,eye:f>74&&f<92?"shut":f>92&&f<110?"wide":"half",noshadow:k>.1?1:0,face:f>92&&f<112?0:1}},bg:(d,f,P,o)=>sunk(d,go(f,0,14)*(1-go(f,142,158)),16,l=>{waves(l,47,f,3,...o.plain?[
-13,84,["#33506b","#4b6f8f","#86a9c4"]]:[-60,140,LOCH[0]])}),fx:(d,f,P,o)=>{if(sunk(d,go(f,0,14)*(1-go(f,142,158)),12,l=>{[[46,6],[60,5],[72,3.6]].forEach(([x,r],i)=>{const k=go(f,
26+i*4,38+i*4)*(1-go(f,122-i*2,134-i*2)),y=52-r*2*k+(k>.9?Math.round(Math.sin(TAU*f/40-i-1)):0);k>.1&&part(l,m=>{ell(m,x,y+r*1.4,r*1.3,r*1.4),rect(m,x-r*.8,y+r*.45,r*1.6,r)},PINE,{
tidy:!1})}),waves(l,50,-f,0,...o.plain?[-13,84,["#3c5d7c","#587fa0","#a3c3da"]]:[-60,140,LOCH[1]])}),f>70&&f<74)for(let i=0;i<d.length;i++)d[i]&&(d[i]="#ffffff")},post:(d,f)=>{if(d=
CUT(d),f<74||f>112)return d;const k=Math.min(1,(112-f)/8);return d.map(c=>{if(!c||c.length>7)return c;const[r,g,b]=hex(c),v=Math.round(r*.3+g*.59+b*.11),t="#"+[v*1.02,v*.94,v*.8].map(
q=>clamp(Math.round(q),0,255).toString(16).padStart(2,"0")).join("");return mix(c,t,k)})}});const EGGED=(x,y)=>{const t=layer();return ITEMS.egg(t,x,y),t},rowOf=i=>(i/104|0)-20,CAP=(l,x,y)=>EGGED(
x,y+4).forEach((c,i)=>{c&&rowOf(i)<=y?l[i]=c:c&&rowOf(i)===y+1&&(l[i]=INK)}),HATCH=(l,x,y,f,t)=>{const cut=y-4,r=Math.round(8*t);if(t<=0){ITEMS.egg(l,x,y);for(let i=0;i<Math.min(6,
(f-80)/3);i++)put(l,x-3+i,cut+i%2,INK);return}const c=layer();duckie(c,x+1,y+1+Math.round(7*(1-t)),f,{kind:1,sit:1,open:t>=1&&f%10<5}),c.forEach((q,i)=>{q&&rowOf(i)<=cut+1&&(l[i]=q)}),
EGGED(x,y).forEach((q,i)=>{q&&rowOf(i)>cut&&(l[i]=q)});for(let i=-3;i<4;i++)put(l,x+i,cut+(i&1),i&1?INK:PAPER);f<114&&CAP(l,x,cut-r)};E("question","That is the question",168,{pose:f=>{
const k=bump(f,14,26,134,146);return{arm:1.02*k,hx:1*k,hy:-1*k+(f>40&&f<100?Math.round(.6+.6*Math.sin(TAU*f/30)):0),ha:8*bump(f,44,54,70,80),lean:3*k,beak:f>34&&f<96&&f%14<6?.5:0,eye:f>
44&&f<76?"shut":f>106&&f<132?"wide":"half",tail:wag(f,146,166)}},neck:(d,f,P)=>{const k=bump(f,4,12,154,164);if(k>.2){const{q}=ringAt(P,.5),R=[];for(let i=-7;i<=7;i++)for(let j=-3;j<=
3;j++){if(Math.abs(i)>7*k||Math.abs(j)>3-(Math.abs(i)>5?1:0)-((i+9)%4<2?0:1)*(j<0?1:0))continue;const[x,y]=q(i,j);R.push([Math.round(x),Math.round(y),(i+9+(j>0?2:0))%4<2])}part(d,l=>R.
forEach(([x,y])=>rect(l,x,y,1,1)),[WHITE,WHITE,WHITE],{tidy:!1}),R.forEach(([x,y,u])=>{u||put(d,x,y,"#b9c2dd")})}},fx:(d,f,P)=>{const k=Math.min(shown(P),go(f,18,26),1-go(f,136,144));
if(k<.1)return;const[x,y]=hand(P),Y=y-1,X=x-3;if(grow(d,k,x,y,l=>{HATCH(l,Math.round(X),Math.round(Y+1),f,ramp(f,98,110))}),f>=114){const t=ramp(f,114,124),n=1-ramp(f,154,163),a=Math.
round(lerp(X,X-12,t)),b=Math.round(lerp(Y-11,54,t*t));grow(d,n,5,55,l=>CAP(l,t<1?a:4,b))}}}),E("poppins","The wind has turned",168,{pose:f=>{const u=go(f,40,76)*(1-go(f,112,142)),s=Math.
sin(TAU*f/42);return{dy:-14*u,dx:Math.round(6*s*u),rot:4*DEG*s*u,arm:1.1*bump(f,11,19,149,158),l1y:1.5*u,l2y:1.5*u,toe:0,l1x:1,eye:f>34&&f<46?"open":u>.3?"happy":"calm",hy:-1*u,noshadow:0,
by:3*bump(f,138,142,146,152)}},mid:(d,f,P)=>{f>11&&f<158&&shade(d,P,go(f,24,32)*(1-go(f,138,145)),go(f,15,25)*(1-go(f,144,152)))},fx:(d,f)=>{if(f>24&&f<120)for(let i=0;i<3;i++){const q=(f+
i*20)%60;q<34&&rect(d,66-q*2,2+i*15,7,1,"#cfc8ff")}}});const LOAF=(l,x,y,n)=>{part(l,m=>{rect(m,x-7,y-7,15,7),ell(m,x-3,y-7,4.4,2.6),ell(m,x+4,y-7,4.4,2.6)},["#b9783a","#e6b06a","#\
f8d9a2"],{tidy:!1})};E("steal-knife","A knife is for butter",144,{pose:f=>{const s=f>34&&f<92?Math.sin(TAU*f/14):0,e=bump(f,104,112,118,126),k=bump(f,20,30,94,102);return{hx:-4*k+2.4*
s,hy:11*k,ha:-14*k,lean:-5*k,eye:e>.3?"shut":k>.4?"happy":"open",arm:0,...e>.02?pose({...reach(9,45,-24),lean:-6},e):{},beak:e>.8?.5:0,tail:wag(f,116,142)}},held:(d,f,P)=>{const k=Math.
min(go(f,8,15),1-go(f,96,102));if(k>.1){const[x,y]=tip(P);grow(d,k,x,y,l=>{part(l,m=>rect(m,x-2,y-1,5,2),WOOD,{tidy:!1}),part(l,m=>rect(m,x-11,y-1,9,2),STEEL,{tidy:!1})})}},bg:(d,f)=>scene(
d,f,144,l=>{part(l,m=>rect(m,-12,50,34,3),WOOD,{tidy:!1}),rect(l,-9,54,2,3,WOOD[1]),rect(l,18,54,2,3,WOOD[1]),f<118&&part(l,m=>rect(m,-4,46,14,3),["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1});
const w=Math.round(12*ramp(f,36,88));w&&f<118&&rect(l,-3,45,w,1,"#fff0a0")},4)}),E("steal-door","He is still waiting outside",152,{pose:f=>{const n=[22,30,38].some(s=>f>=s&&f<s+3)?
1:0,w=f>108&&f<128;return{arm:1*bump(f,12,19,40,48)+.12*n,dx:-4*bump(f,4,12,44,54)-n,hx:-n,eye:f>60&&f<82?"half":blink(f,54,90)?"shut":f>96&&f<112?"happy":"open",face:f>62&&f<78?0:
1,hy:7*bump(f,96,102,106,112),ha:-14*bump(f,96,102,106,112),l1x:w?3*Math.sin(f*1.2):0,l2x:w?-3*Math.sin(f*1.2):0}},bg:(d,f)=>scene(d,f,152,l=>{part(l,m=>rect(m,-13,5,25,52),WOOD,{tidy:!1});
const o=go(f,84,94),w=Math.round(lerp(19,5,o));if(rect(l,-10,8,19,49,"#ffe9a0"),part(l,m=>rect(m,-10,8,w,49),GR,{tidy:!1}),w>14){for(const y of[12,32])part(l,m=>rect(m,-7,y,13,y>20?
18:15),[GR[0],GR[0],GR[0]],{tidy:!1,ink:GR[2]});rect(l,5,33,2,2,GOLD[1])}},0),fx:(d,f)=>{for(const s of[22,30,38]){const k=f-s;if(k>=0&&k<5)for(const[i,j]of[[4,-3],[5,2],[2,-6]])raw(
d,12+i*(1+k*.15),33+j*(1+k*.15),WHITE)}}}),E("steal-sword","Somebody has left this here",144,{pose:f=>{const l=bump(f,16,24,34,42),r=bump(f,50,58,96,103),b=bump(f,114,122,130,140),
w=bump(f,42,52,102,112);return{...f>41&&f<53||f>101&&f<113?step(f,1,12,2):{},dx:-12*w,hx:-3*l,hy:4*l+(b>.02?11*b:0),ha:-10*l-20*b,lean:-8*b,arm:r>.02?(1.09+.11*Math.sin(TAU*f/12))*
r:0,ly:l>.4?1:0,eye:b>.4?"shut":r>.5?"happy":"open"}},bg:(d,f)=>scene(d,f,144,l=>{part(l,m=>rect(m,1,25,3,24),STEEL,{tidy:!1}),part(l,m=>{rect(m,-3,23,11,2)},GOLD,{tidy:!1}),part(l,
m=>rect(m,1,16,3,7),HIDE,{tidy:!1}),part(l,m=>ell(m,2.4,15,2,2),REDS,{tidy:!1}),part(l,m=>blob(m,[[-10,57],[-8,49],[-1,46],[8,47],[13,52],[15,57]]),GREY)},2),fx:(d,f,P)=>{const r=shown(
P);if(r>.1){const[x,y]=hand(P);grow(d,r,x,y,l=>ITEMS.hanky(l,x-2,y+4))}f>84&&f<132&&twinkle(d,f,[[3,28,12],[6,38,34]])}});const withTie=o=>[...wears(o||{}).filter(k=>k!=="plain"&&!SLOTS.
neck.includes(k)),"bowtie"].join("+");E("steal-mirror","He makes sure he looks tidy",144,{dress:(f,o)=>f>58&&f<128?{outfit:withTie(o)}:null,pose:f=>{const b=bump(f,92,101,108,117);
return{arm:keys(f,[44,0],[52,1],[58,.78],[62,.78],[69,1.02],[78,0],[118,0],[126,.78],[129,.78],[134,.95],[143,0]),...b>.02?pose({hx:-3,hy:9,ha:-18,lean:-6},b):{},eye:b>.4?"shut":f>
78&&f<94?"happy":"open",tail:wag(f,78,94)}},bg:(d,f,P,o)=>scene(d,f,144,l=>{part(l,m=>ell(m,-1,34,13,21),GOLD),ell(l,-1,34,11,19,"#bfe0f5");const t=layer(),q={...REST,...P,dx:0,eye:f>
96&&f<124?"wide":P.eye,hy:f>96&&f<124?0:P.hy,hx:f>96&&f<124?0:P.hx,lean:0,arm:0,ha:f>96&&f<124?0:P.ha};figure(t,q,{...LOOK,outfit:f>58&&f<128?withTie(o):o.outfit});for(let y=0;y<80;y++)
for(let x=0;x<104;x++){const c=t[y*104+x];if(!c)continue;const u=54-x,X=u-16,Y=y-20;u>=0&&((X+1)/11)**2+((Y-34)/19)**2<=1&&(l[y*104+u]=c)}line(l,-8,24,-4,18,WHITE),line(l,-8,28,-2,
19,WHITE),part(l,m=>rect(m,-7,55,13,2),GOLD,{tidy:!1})},0),fx:(d,f,P)=>{if(f>45&&f<59||f>127){const[x,y]=hand(P);grow(d,shown(P),x,y,l=>BOWTIE(l,Math.round(x)+1,Math.round(y)-3))}}});
const chunk=(d,x,y)=>part(d,l=>{rect(l,x-8,y-3,10,7),rect(l,x-6,y-5,6,10)},ICE,{tidy:!1});add("icehole","In winter","The puddle was a puddle yesterday",{len:152,once:1,keep:1,pose:f=>{
const p=f>40&&f<96?Math.sin(TAU*f/12):0,S={...DUNKED,hy:DUNKED.hy-3};return{...glide(f,[0,{}],[12,OVERIT],[22,{...S}],[96,S],[102,{hx:4,hy:-4,ha:20,lean:12,wing:.8}],[112,{hx:0,hy:0}],
[151,{}]),dx:f>40&&f<96?Math.round(1.5*p):0,wing:f>40&&f<96?.4+.35*p:0,l1x:f>40&&f<96?-5:0,tail:f>40&&f<96?2*p:0,dy:-6*arc(ramp(f,96,108)),eye:f>18&&f<98?"shut":f<116?"wide":f>126?
"happy":"half"}},bg:(d,f)=>{const k=go(f,0,8)*(1-go(f,138,151));if(k>.1&&f<99){const l=layer();part(l,m=>ell(m,PUD,56,13*k,2.4*k),ICE,{tidy:!1}),l.forEach((c,i)=>{c&&(d[i]=c)})}else
puddle(d,k,f)},fx:(d,f,P)=>{if(f>18&&f<98){const l=layer();part(l,m=>ell(m,PUD,56.4,12,1.8),ICE,{tidy:!1});for(let i=7800;i<l.length;i++)l[i]&&(d[i]=l[i]);f>60&&(line(d,6,56,3,55,"\
#5b8fb8"),line(d,12,56,16,55,"#5b8fb8"))}if(f>98&&f<140){const[x,y]=tip(P),q=f>120?f-120:0;if(q<12)q&&chunk(d,x,y+q*2);else if(q<18)for(const u of[-1,1])for(const v of[2,4])rect(d,
x+u*v*(q-10)*.4,54-4*arc((q-12)/6),2,2,ICE[1])}splash(d,f-98,PUD,9)},held:(d,f,P)=>{f>98&&f<=120&&chunk(d,...tip(P))}});const MAGIC=(d,f,P,o)=>{const y=f<34?lerp(58,2,ramp(f,20,33)):
lerp(2,58,ramp(f,139,152));if(f<20||f>152||f>32&&f<140)return d;const bare=render({...P},{...o,nopost:1,bare:1}),all=d.map((c,i)=>rowOf(i)>=y?c:bare[i]);for(let i=0;i<6;i++)star(all,
18+i*8+(f*3+i*5)%7,y+(i*7+f)%5-2,i%2+1,i%3?GOLD[2]:WHITE);return all};add("midnight","In winter","When the clock strikes twelve",{len:168,once:1,keep:1,post:(d,f,P,o)=>MAGIC(d,f,P,
o),dress:(f,o)=>!o.bare&&f>19&&f<153?{outfit:"nutcracker"}:null,pose:f=>{const m=f>38&&f<84,c=[102,114].map(s=>bump(f,s,s+3,s+5,s+9)).reduce((a,b)=>a+b,0),n=bump(f,90,96,122,128);return{
...m?{l1y:f%16<8?-6*arc(f%16/8):0,l1x:f%16<8?-4*arc(f%16/8):0,l2y:f%16>7?-6*arc((f%16-8)/8):0,l2x:f%16>7?-4*arc((f%16-8)/8):0}:{},hy:-2*bump(f,30,36,84,90)+3*n,hx:-2*n,beak:n>.5?1-
Math.min(1,c):0,arm:1.1*bump(f,88,94,100,106),lean:m?5:0,eye:c>.4?"shut":m?"half":f>124&&f<142?"happy":"open"}},held:(d,f,P)=>{if(f>94&&f<118){const[x,y]=tip(P);f<117&&part(d,l=>ell(
l,x+3,y+3,2.4,2.2),WALNUT,{tidy:!1})}},bg:(d,f)=>scene(d,f,168,l=>{part(l,m=>{rect(m,62,12,18,45),poly(m,[[60,13],[71,3],[82,13]])},WALNUT,{tidy:!1}),part(l,m=>ell(m,71,21,6.6,6.6),
GOLD),ell(l,71,21,5,5,PAPER),rect(l,71,17,1,5,INK),f<24&&line(l,71,21,68,18,INK),rect(l,66,32,11,21,INK);const s=3*Math.sin(TAU*f/24);line(l,71,32,71+s,45,GOLD[1]),part(l,m=>ell(m,
71+s,47,2.6,2.6),GOLD,{tidy:!1})},71),fx:(d,f,P)=>{if(f>87&&f<95){const[x,y]=hand(P);grow(d,shown(P),x,y,l=>part(l,m=>ell(m,x-1,y-2,2.4,2.2),WALNUT,{tidy:!1}))}if(f>14&&f<24)for(let i=0;i<
8;i++){const a=i*TAU/8,r=(f-13)*1.7;star(d,37+r*Math.cos(a),36+r*.8*Math.sin(a),1)}if(f>116&&f<128){shout(d,-4,14,"KNACK",Math.min(ramp(f,116,118),1-ramp(f,124,128)),"#ffd166");for(const u of[
-1,0,1,2])rect(d,14+u*(f-116)*.9,38-8*arc((f-116)/12)+(f-116),2,2,WALNUT[1])}}});const BITES=[24,40,56],SCISSORS=(l,x,y,o)=>{for(const s of[1,-1]){const e=y+s*4.4*o;part(l,m=>poly(
m,[[x+1,y-1],[x+1,y+1.4],[x-5,y+s*2.2*o+1.4],[x-11,e+.6],[x-6,y+s*2.2*o-1]]),STEEL,{tidy:!1})}part(l,m=>{ell(m,x+4,y-2.6,2.4,2.2),ell(m,x+4,y+2.6,2.4,2.2)},GOLD,{tidy:!1});for(const s of[
-1,1])put(l,x+4,y+s*2.6,INK);put(l,x,y,INK)};E("steal-wire","You looked a little stuck",92,{pose:f=>{const k=bump(f,6,16,66,76);return{arm:.96*k,hy:-3*k,lean:4*k,eye:BITES.some(t=>f>
t-3&&f<t+4)?"shut":f>60&&f<84?"happy":"open"}},fx:(d,f,P)=>{const k=Math.min(shown(P),go(f,10,16),1-go(f,68,75));if(k<.1)return;const[x,y]=hand(P),t=Math.min(...BITES.map(t2=>Math.
abs(f-t2)));grow(d,k,x,y,l=>SCISSORS(l,x-3,y-2,Math.min(1,t/6)))}}),E("announce","Hear ye, but quietly",184,{reward:"tip",pose:f=>{const sh=f>66&&f<90&&f%4<2?1:0,p=f>91&&f<97;return{
...glide(f,[0,{}],[12,{hy:2,ha:-6}],[22,{hy:-1,ha:4,lean:-2}],[30,{hy:0,ha:0}],[46,{hx:3,hy:-3,ha:9,lean:5,by:-1}],[52,{hx:2,hy:-2,ha:8,lean:4}],[66,{hx:5,hy:-4,ha:12,lean:9,by:-2,
tail:1}],[90,{hx:5,hy:-4,ha:12,lean:9,by:-2,tail:1}],[94,{hx:-2,hy:1,ha:-2,lean:-2}],[104,{hx:0,hy:0}],[120,{}],[128,{face:0}],[160,{face:0,hy:0}],[172,{}],[183,{}]),dx:sh,eye:f>38&&
f<91?"shut":p?"open":f>128&&f<158?"happy":f>104&&f<122?"half":"open",l1x:f>14&&f<22?-2:0,l1y:f>14&&f<22?-3*arc((f-14)/8):0}},fx:(d,f)=>{for(const[a,b]of[[36,50],[54,68]])if(f>a&&f<
b)for(const[y,o]of[[22,0],[31,5],[39,2]]){const k2=clamp((f-a-o)/8);k2>0&&k2<1&&rect(d,lerp(-16,-8,k2),y+(31-y)*k2*.6,4,1,"#cfe0ff")}if(f>70&&f<91)for(const[x,y]of[[24,14],[36,13],
[43,20]])(f>>1)%3&&rect(d,x,y-(f-70)/5,1,2,"#7cc7ff");const k=Math.min(ramp(f,92,95),1-ramp(f,112,118));k>0&&says(d,-9,14,"PIP",k,-1)}});const stepsBack=(n,ids)=>{for(const id of ids){
const{pose:pose2,len}=A[id];A[id].pose=(f,o)=>{const p=pose2(f,o),k=go(f,0,13)*(1-go(f,len-14,len-1)),s=f<13||f>len-15?arc(ramp(f<13?f:f-len+14,0,13)):0,q=step(f,1.4,6,2);return{...p,
dx:(p.dx||0)+n*k,...s>.1?{l1x:q.l1x,l1y:q.l1y,l2x:q.l2x,l2y:q.l2y}:{}}}}};stepsBack(3,["steal-mirror","fog"]),stepsBack(6,["rabbit","season"]),stepsBack(8,["decoy"]);const EXTRA={duckling,
feather,coat,waves};for(const[id,hat,a,b]of[["silly","bowler",2,131],["fog","bowler",2,164],["rolls","bowler",1,148],["poppins","boater",1,158],["detective","deer",1,148],["teapart\
y","hatter",1,156]])capOn(id,hat,a,b);const fpsOf=id=>A[id].fps||16,ANIMS=Object.keys(A),inLen=id=>(A[id]?.item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!==
"gone"?PULL:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y})=>{const s=clamp(-x*2.6,-1,1),up=clamp(
-y,0,1),dn=clamp(y,0,1);P.face=lerp(P.face,s,k),P.ha=lerp(P.ha,s*Math.abs(s)*(20*up-20*dn),k),P.hx=lerp(P.hx,(s>0?-2*dn-1:2)*Math.abs(s),k),P.hy=lerp(P.hy,3*dn-2*up,k),P.lx=P.ly=0,
k>.5&&P.eye==="calm"&&(P.eye="open")};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,
k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E2=a.outro?.len||0,end=S+I+L*n;if(f=Math.max(0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part2=a.intro,g=f-S):
f<end?g=f-S-I:f<end+E2?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E2+1)/PULL)):g=f-S-I-E2,phase==="loop"){if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.
assign(P,part2.pose(g,o)),part2===a.outro&&E2&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)P[key]=lerp(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,
...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)P[key]=lerp(REST[key],q[key],m);P.sit=q.sit,it=pull(a,k,P,m)}P.eye||
(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm");const T=end+E2+S;if(a.stays&&!o.loose){for(let[u,v]of a.stays)if(u<0&&(u+=T,v+=T),f>u&&f<v){const[p,q]=[u,v].map(
t=>poseAt(id,t,{...o,undo:0,inHand:0,gaze:null,loose:1}));for(const key of["hx","hy","ha","lean"])P[key]=lerp(p[key],q[key],ease((f-u)/(v-u)))}}P.track&&o.lx!==void 0&&(P.lx=o.lx,P.
ly=o.ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.pose(a.once||part2!==a?Math.max(0,g-2):(g-2+L)%L,o)}:P;return P.vx=clamp((P.dx+(P.hx-before.hx)-before.
dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),P._={id,g,f,phase,it,k,part:part2,age:f-S,left:total(id,n)-1-f},P}const HANDED=["mic","mic-wait","early","croon",
"micdrop","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+
1)/6,(P._.age+1)/6),upright=P=>{const u=ease(ramp(Math.abs(P.face),.3,.96));u>=1||P.level||(P.hy>4&&(P.hy=4+(P.hy-4)*u),P.hx>7&&(P.hx=7+(P.hx-7)*u),Math.abs(P.ha)>24&&(P.ha=Math.sign(
P.ha)*(24+(Math.abs(P.ha)-24)*u)),globalThis.SEEN?.(P))},peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*104,end=7904;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip&&
still(()=>grip(l)),l},under=l=>{for(let i=7904;i<l.length;i++)l[i]=null;return l};function render(P,o={}){[TURN,GROWN,AWAY]=[1,1,0],LOOK=o,upright(P);const d=layer(),{g,phase,it,f}=P.
_,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(a,P,o),props=fn=>{if(size>=1)return fn(d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,
g,P,o));const thing=l=>still(()=>{it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y)}),him=(l,w)=>figure(l,P,{...o,...now&&q.dress?q.dress(g,o):null,f,skin:now&&q.skin?
l2=>still(()=>q.skin(l2,g,P,o)):null,held:now&&q.held&&!o.nohold?l2=>still(()=>q.held(l2,g,P,o)):it?.beak?thing:null,onHead:now&&q.onHead&&!o.nohold?(l2,X)=>q.onHead(l2,X,g,P,o):null,
wear:now&&q.neck?l2=>q.neck(l2,g,P,o):null,behind:it?.under?thing:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),own2=layer();P.zoom<1?grow(own2,P.zoom,SHADE+P.dx,43+P.dy,him):him(own2);const pool=it?.
pool||P.pool||0;pool&&puddle(d,pool,f,P.poolx??PUD),(pool?under(own2):own2).forEach((c,i)=>{c&&(d[i]=c)}),pool>.9&&it&&(splash(d,Math.round((it.k-.24)*PULL)),splash(d,Math.round((it.
k-.46)*PULL))),it&&!it.under&&!it.beak&&it.size!==0&&grow(d,it.size??1,it.x,it.y,thing);const fist=now&&!q.flat&&P.zoom>=1&&P.fist?.filter(([i,c])=>own2[i]===c&&d[i]===c);if(now&&q.
fx&&!o.nohold&&props(l=>q.fx(l,g,P,o)),fist)for(const[i,c]of fist)d[i]=c;o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx+(P.sx||0),Math.max(5,WIDE+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&
q.post&&!o.nopost?q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under2=layer(),
over=layer();if(phase==="loop"?(q.bg?.(under2,g,P,o),OWN[id]||q.fx?.(over,g,P,o)):it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](over,it.x,it.y),phase==="loop"&&q.post){const p={
...P},was=render(p,{...o,nopost:1});q.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over[i]=c)})}return[under2,over]},OWN={fiddle:"violin","fiddle-wait":"violin"},midOf=l=>{
let n=0,x=0,y=0;return l.forEach((c,i)=>{c&&(n++,x+=i%104,y+=i/104|0)}),[x/(n||1),y/(n||1)]},getsOwn=(d,P,o,e)=>{if(e<=0)return;const full=render(P,{...o,steady:1}),bare=render(P,{
...o,steady:1,nohold:1}),own2=full.map((c,i)=>c!==bare[i]?c:null),hides=e<.55,[x,y]=midOf(own2),u=(SHADE+16-x)*(1-e),v=(60-y)*(1-e);for(let i=0;i<own2.length;i++)if(own2[i]){const a=i%
104+Math.round(u),b=(i/104|0)+Math.round(v),n=b*104+a;a>=0&&a<104&&b>=0&&b<80&&!(hides&&d[n])&&(d[n]=own2[i])}},draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.
getContext("2d"),img=x.createImageData(104,80);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),
img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){this.canvas=canvas,
canvas.width=104,canvas.height=80,this.opts=opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.t0=performance.
now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick2=now=>{this.raf=requestAnimationFrame(tick2),this.step(now)};this.raf=requestAnimationFrame(tick2)}play(id,o={}){
if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.
opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,
new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||
f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&
(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(
this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.
from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,l[0],
n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const frame=(id,f,o={})=>{const was=o.
from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/
TAU)*TAU),P[key]=lerp(v,P[key],e)}}if(k<1){was.P.shades&&!P.shades&&(P.shades=was.P.shades*(1-k)),was.P.birdshades&&k<.6&&(P.birdshades=1);const w=was.P.wig;w&&!P.wig&&(P.wig=(d2,X,front)=>{
const[u,v]=at(X(26),20);grow(d2,1-k,u,v,l=>w(l,X,front))})}const last=was?.P?._.id,stays=HANDED.includes(last)&&HANDED.includes(id)||OWN[id]&&OWN[last]===OWN[id],out=k<1&&OWN[last]&&
OWN[last]!==OWN[id],in_=k<1&&OWN[id]&&OWN[last]!==OWN[id],d=render(P,{...o,...k<1&&last!==id&&!stays&&{coming:k},...(in_||out)&&{nohold:1}});return k<1&&last!==id&&(was.P._.left>5||
A[last].keep&&!stays)&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),out&&getsOwn(d,{...was.P,...Object.fromEntries(Object.keys(REST).map(
key=>[key,P[key]])),_:was.P._},was.o,1-ease(k)),in_&&getsOwn(d,P,o,ease(k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop=fn=>{const l=layer();fn(l);let x0=104,y0=80,x1=0,y1=0;l.
forEach((c,i)=>{if(!c)return;const x=i%104,y=i/104|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
px.push(l[y*104+x]);return{w:Math.max(0,x1-x0+1),h:Math.max(0,y1-y0+1),px,x0,y0}},picture=(w,h,fn)=>{const l=layer();fn(l);const px=[],a=16-(w>>1),b=20-h+2;for(let y=0;y<h;y++)for(let x=0;x<
w;x++)px.push(x+a>=0?l[(y+b)*104+x+a]:null);return{w,h,px}};for(const k in ITEMS){const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}
const HOLDS={"cobble mug":[.5,.35],radio:[.6,.3],umbrella:[.5,1,-1],pinwheel:[.5,1,-1],marsh:[.5,1,-1],balloon:[.5,1],bottle:[1,.5],usb:[1,.5],plug:[1,.5],paperplane:[1,.5],leaf:[1,
.5],lily:[1,.7],cactus:[1,.75],plant:[1,.75],weight:[.5,.4],feather:[1,0],camera:[.7,0],level:[.7,0]},held={},holdOf=id=>{const n=id+MIRROR+(id==="feather"?coat(LOOK):""),f=ITEMS[id];
return held[n]?.f===f?held[n]:held[n]={...(()=>{const was=[TURN,GROWN,AWAY];[TURN,GROWN,AWAY]=[1,1,0];const pic=crop(l=>ITEMS[id](l,30,50)),own2=ITEMS[id].grip,[x,y,turn=0]=HOLDS[id]||
HOLDS[id.split(" ").pop()]||[.5,0];return[TURN,GROWN,AWAY]=was,own2?{...pic,turn:0,x:46+own2[0]-pic.x0,y:70+own2[1]-pic.y0}:{...pic,turn,x:Math.round(x*(pic.w-1)),y:Math.round(y*(pic.
h-1))}})(),f}},hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(lerp(fx-(p.w>>1)+p.x,x,k)),gy=Math.round(Math.min(lerp(fy-p.h+1+p.y,y,k),55-(p.
turn&&k?0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=Math.round(u*c+v*s)+p.x,j=Math.round(v*c-u*s)+
p.y,q=i>=0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={as,turned:inFrame,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,lerp,ease,clamp,
wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(
d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{
const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,
group:A[k].group,once:!!A[k].once,...A[k].reward&&{reward:A[k].reward}}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,
W:104,H:80,OX:16,OY:20,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone=fn=>{const l=layer();return still(()=>fn(l)),
l};return phase!=="loop"?it&&it.size!==0?[alone(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).map(k=>alone(l=>q[k](l,g,P,o)))},
seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E2=I+a.len;return[S,I,E2,E2+(a.outro?.len||0)]},layer,paint,Mascot,kit:kit2,tailor};typeof module<"u"?module.exports=
api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const smooth=t=>t*t*(3-2*t),until=async(s,f)=>{for(;s.pet.player.f<f;)await s.wait(30)},GIANT=(f,o)=>{
const l=kit.frame("idle",0,{...o,outfit:"rubber",colour:"mallard",shadow:!1}),W=PIXEL_MASCOTS.dunk.W;return l.fill(null,W*70),kit.waves(l,49,f,0,-8,82),l},SCENES={parade:async s=>{
const p=s.pet,u=s.u,on=s.ground,[a,b]=p.range(),d=p.x-a<b-p.x?1:-1,x0=d>0?a:b,end=p.free(x0+d*Math.min(b-a,230*u)),far=Math.max(60*u,Math.min(b-a,d*(end-x0))),rug=s.box(0,0,1,1,"ba\
ckground:#c2283c;border-top:"+u+"px solid #ffc94d;box-sizing:border-box").el,lay=(from,to2)=>{Object.assign(rug.style,{left:Math.min(from,to2)+"px",top:on.y+"px",width:Math.abs(to2-
from)+"px",height:3*u+"px"})};lay(x0,x0),await s.walk(x0),p.dir=d,s.set("quiet");const to=x0+d*far,kids=[],l=s.invite();for(const g of l)g.do(async x=>{await x.wait(900),x.dir=x.x<
p.x?1:-1,x.loop(x.idle())},2e4);await s.carry(900,t=>lay(x0-d*p.half,x0+(to+d*p.half-x0+d*p.half)*smooth(t)-d*p.half));const drum=s.music("royal",{loud:.6});for(let i=0;i<4;i++){const k=s.
little({look:i,x:x0});k.dir=d,k.rise(),kids.push(k)}p.loop("walk");const ms=far/(26*u)*1e3;kids.forEach(k=>k.set("walking")),await s.carry(ms,t=>{p.x=x0+d*far*t,kids.forEach((k,i)=>{
k.x=Math.max(on.x0+6*u,Math.min(on.x1-6*u,p.x-d*(p.half+(6+i*15)*u))),k.dir=d})}),kids.forEach(k=>k.set("happy")),s.react("laugh"),await s.play("bow"),drum.stop(),p.dir=-d,s.set("c\
heer"),await s.wait(2600),s.set("wave"),s.say("Same time tomorrow.",3e3),await s.all(kids.map(k=>k.duck())),await s.carry(700,t=>{lay(x0+(to-x0+d*p.half)*smooth(t),to+d*p.half)}),rug.
style.width=0},giant:async s=>{const p=s.pet,u=s.u,from=p.x<s.w/2?1:-1,T=11e3,W=60*3.4*u;s.set("stare"),s.sound("horn",{loud:.7}),await s.wait(700),p.dir=from,s.set("scared");const big=s.
actor("giant",T,t=>({x:from>0?s.w+W-(s.w+2*W)*t:-W+(s.w+2*W)*t,y:s.ground.y-117*u+3*u*Math.sin(t*26),turn:.03*Math.sin(t*26+1),flip:from<0}),{behind:!0},3.4);s.react("scared"),await s.
wait(1900),s.set("quiet"),await s.wait(1800),s.say("Good heavens.",2600),await s.wait(1300),await s.play("bow"),p.dir=-p.dir,s.set("wave"),await big,await s.play("proud"),s.say("Lo\
vely chap. Hardly said a word.",3600)},wall:async s=>{const p=s.pet;p.dir=p.x<s.w/2?-1:1,await s.play("dizzy"),s.say("Somebody said duck. I said: yes?",4e3),await s.play("dust"),await s.
play("bow")},space:async s=>{s.say("One does feel rather small up there.",4e3),await s.play("dizzy"),await s.play("dust"),s.say("I waved. Nobody was in.",3e3),await s.play("tea")},
midnight:async s=>{const show=s.play("midnight");await until(s,18);for(let i=0;i<3;i++)s.sound("bell",{loud:.55}),await s.wait(260);await show}},MISHAP=async s=>{const p=s.pet,u=s.
u;await s.play("takeoff"),await s.soar("fly",{up:90,along:60,ms:1800}),s.set("glide"),await s.wait(500),s.say("Oh, a pond!",1500),await s.wait(900),s.set("fall"),await s.descend(null,
{fast:150}),s.sound("splash"),s.shake(3),s.burst(p.x,p.y,["#4f8fe0","#a9d8ff","#ffffff"],16,40,2*u),await s.play("dive"),s.say("It was three centimetres deep.",3500),await s.play("\
drip")},own=PIXEL_MASCOTS.dunk,{kit,COLOURS:DRAKES,FLOOR:GROUND,OX:LEFT,OY:TOP,FPS:RATE,A:ANIM}=own,SNOWY=["beanie","scarf","santa","nutcracker"],LOOKS=own.SLOTS,SOLO={giant:GIANT},
KIDS=["yellow","brown","gold","grey","pink"];Object.assign(own,{wish:{act:"tea",pic:"tea-10"},about:"A mallard with manners. He brings back what Gus took",feet:{x:38+LEFT,y:GROUND+
1+TOP},body:{seat:5,w:38,h:33,over:6,reach:24},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?SOLO[id](f,o):kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,undo:!0,
stands:id=>ANIM[id]?.at&&38-ANIM[id].at[0],fps:id=>ANIM[id]?.fps||RATE,gaze:{speed:6,patience:16},peeks:.22,states:{idle:["idle","idle","sway","stare","guard"],quiet:["quiet","roof"],
bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","drink","preen","yawn","flap","drip","snail","watch","dust","sneeze","bow","puddle","stones","boat","tea","fiddle"],thinking:[
"think","ponder","pace"],writing:["work","rush","scribe"],tool:["read","sort","mend"],subagents:["sort","pace","rush"],calling:["wave"],thanks:["bow"],compacting:["pack","load"],waiting:[
"wave","cough","ask","knock","card"],done:["party","dance","proud"],failed:["count","sorry","dizzy","faint","rain"],asleep:["sleep","float"],waking:["wake","stretch"],tap:["hearts",
"kiss","preen"],tickle:["ruffle","duck"],hungry:["hungry","tummy","table","beg"],full:["full"],kick:["flap"],growing:["grow"],hello:["bow","wave"],coin:["coin"],meet:["bow","wave",
"after"],give:["give"],take:["take"],drag:["drag"],shaken:["shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["fiddle"],listen:["tunes"],nod:["nod"],mind:["mind"],types:["\
types"],well:["well"],ready:["fiddle-wait"],scared:["scared"],slip:["slip"],sing:["sing"],dine:["dine"],homage:["homage"],faint:["ko"],revive:["getup"],unmoved:["count"],snubbed:["\
tuts"],leap:["leap"],party:["cheer"],hero:["hero"],takeoff:["takeoff"],touchdown:["touchdown"]},glide:[44,60],pace:{id:"pace",speed:ANIM.pace.speed},moves:Object.fromEntries([["wal\
k"],["run"],["flee",{hidden:!0}],["carry"],["sneak"],["fly",{level:2}],["glide",{hidden:!0}],["skate",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),
mishap:{odds:.05,level:2,play:MISHAP},cuts:{play:"steal-wire",bites:[24,40,56],at:[28,13],word:"SNIP",tell:"tuts"},pranks:{glove:5,halves:5,returns:5},loves:["rain"],foods:[{id:"br\
ead",name:"Bread",eat:"eat"},{id:"peas",name:"Peas",eat:"eat-peas"},{id:"sandwich",name:"Cucumber sandwich",eat:"eat-sandwich"},{id:"tart",name:"Cherry tart",eat:"eat-tart",rarity:"\
common"},{id:"corn",name:"Corn on the cob",eat:"eat-corn"},{id:"biscuits",name:"Tea and two biscuits",eat:"eat-biscuit",rarity:"common"},{id:"jelly",name:"Raspberry jelly",eat:"eat\
-jelly",rarity:"uncommon"}],things:[{id:"key",name:"Your key",use:"keyback",quick:!0},{id:"shoe",name:"Somebody's shoe",use:"polish",quick:!0},{id:"letter",name:"His post",use:"let\
ter",quick:!0,says:!0},{id:"tome",name:"Long novel",use:"story",quick:!0},{id:"stone",name:"Flat stone",use:"stones",quick:!0},{id:"boat",name:"Paper boat",use:"boat",quick:!0},{id:"\
ball",name:"Croquet ball",use:"ball",quick:!0},{id:"cup",name:"Cup of tea",use:"tea",quick:!0},{id:"brush",name:"Brush",use:"dust",quick:!0},{id:"gift",name:"Present",use:"party",gives:"\
snack"},{id:"egg",name:"An egg",gives:"friend"}],thing:id=>kit.crop(l=>kit.ITEMS[id](l,30,50)),copies:{"gus:knife":"steal-knife","gus:door":"steal-door","cobble:sword":"steal-sword",
"gus:mirror":"steal-mirror"},spot:{kind:"pond",sits:["paddle","dabble","float"],leads:["puddle","dabble"],unpacks:{in:"pond",out:"unpond"},name:"A pond with reeds",moved:["Mind the\
 reeds, please.","It is spilling, if I may say so.","No running near the edge!"]},costume:"hero",wear:[{id:"plain",name:"Just feathers"},{id:"bowtie",name:"Bow tie",rarity:"common"},
{id:"cravat",name:"Cravat",rarity:"common"},{id:"pearls",name:"Pearls",rarity:"uncommon"},{id:"medal",name:"Medal",rarity:"uncommon"},{id:"scarf",name:"Scarf",rarity:"common",season:"\
winter"},{id:"tophat",name:"Top hat",rarity:"common"},{id:"bowler",name:"Bowler hat",rarity:"common"},{id:"party",name:"Party hat",rarity:"common"},{id:"cap",name:"Cap",rarity:"com\
mon"},{id:"deer",name:"Deerstalker",rarity:"uncommon"},{id:"boater",name:"Straw boater",rarity:"uncommon"},{id:"monocle",name:"Monocle",rarity:"uncommon"},{id:"crown",name:"Crown",
rarity:"rare"},{id:"beanie",name:"Woolly hat",rarity:"common",season:"winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",auto:!1},{id:"sparkler",name:"Spark\
ler",rarity:"uncommon",season:"newyear"},{id:"rose",name:"A rose, held with care",rarity:"uncommon",season:"valentine"},{id:"lily",name:"Water lily",rarity:"uncommon",season:"sprin\
g"},{id:"frog",name:"A frog who likes it there",rarity:"rare",season:"spring"},{id:"cosy",name:"Egg cosy",rarity:"uncommon",season:"easter"},{id:"knots",name:"Knotted handkerchief",
rarity:"uncommon",season:"summer"},{id:"leaf",name:"A leaf that fell on him",rarity:"common",season:"autumn"},{id:"bat",name:"A bat, asleep",rarity:"uncommon",season:"halloween"},{
id:"bubbly",name:"Bottle of bubbly",rarity:"epic",season:"newyear"},{id:"jack",name:"Jack of hearts",rarity:"epic",season:"valentine"},{id:"pond",name:"A whole pond",rarity:"epic",
season:"spring"},{id:"carrot",name:"Carrot",rarity:"epic",season:"easter"},{id:"bather",name:"Bathing suit of 1900",rarity:"epic",season:"summer"},{id:"scarecrow",name:"Scarecrow",
rarity:"epic",season:"autumn"},{id:"phantom",name:"Phantom",rarity:"epic",season:"halloween"},{id:"nutcracker",name:"Nutcracker",rarity:"legendary",season:"christmas"},{id:"tux",name:"\
Dinner jacket",rarity:"epic"},{id:"squire",name:"Tweed",rarity:"epic"},{id:"ace",name:"Flying ace",rarity:"epic"},{id:"rubber",name:"Rubber duck",rarity:"epic"},{id:"swan",name:"Sw\
an, one day",rarity:"legendary"},{id:"hero",name:"The Duck Wonder",rarity:"legendary"},{id:"devil",name:"Real devil",rarity:"legendary"},{id:"postie",name:"Star postie",rarity:"leg\
endary",reward:"shared"},{id:"court",name:"Quack of arms",rarity:"legendary",reward:"tip"}],colours:[{id:"mallard",name:"Mallard"},{id:"hen",name:"Brown, like his mother",rarity:"c\
ommon"},{id:"white",name:"White",rarity:"common"},{id:"teal",name:"Teal",rarity:"uncommon"},{id:"tufted",name:"Tufted",rarity:"uncommon"},{id:"mandarin",name:"Mandarin",rarity:"rar\
e"},{id:"gold",name:"Gold",rarity:"epic"}].map(c=>({swatch:DRAKES[c.id][0][1],...c})),hands:{items:kit.ITEMS,rect:kit.rect,at:[-1,-5]},mouth:[22,24],swim:{id:"float",deep:8,say:"At\
 last, a proper pond."},watches:{notice:["guard","Oh?"],warn:["cough","Pardon me! Behind you!"],ouch:["sorry","Are you hurt?"],blame:["tuts","Gus. Really."],gotcha:["well","Well pl\
ayed."],laugh:["ruffle"]},onlooker:{wakes:.5,nosy:.35,shy:.5,own:["preen","watch","dust"]},stages:{nessie:{scene:"loch",up:[0,14],down:[142,158]},band:{scene:"icesea",up:[2,18],down:[
168,186]},raft:{scene:"icesea",up:[0,14],down:[158,174]},poppins:{scene:"chimneys",up:[2,18],down:[150,166]},fog:{scene:"airfield",up:[2,18],down:[158,174],moves:[90,152]}},games:{
hand:"copies",glad:"bow",sad:"well",bite:[21,12,7]},crowd:{jekyll:"scared",season:"scared",band:"dance",rolls:"laugh",silly:"laugh",giant:"scared",poppins:"laugh",nessie:"scared",vault:"\
laugh"},recalls:{odds:.4,lines:["Ah yes. Wings.","I beg your pardon!","No harm done.","That was on purpose, was it?"]},shake:{bits:dress=>{const c=DRAKES[dress?.colour]||DRAKES.mallard;
return[c[0][1],c[2][1],c[1][1]]},after:"ruffle"},slots:LOOKS,dress:(outfit,colour)=>({outfit,colour}),secrets:[{id:"rabbit",name:"Duck, or rabbit",hint:"An old picture has two answ\
ers"},{id:"clockwork",name:"Made in 1739",hint:"Somebody in France built one that could eat"},{id:"cargo",name:"Lost at sea",hint:"A ship lost a box in 1992, and they are still arr\
iving"},{id:"hook",name:"Number seven",hint:"There is a game like this at the fair"},{id:"vault",name:"A dip before breakfast",hint:"Some people keep it in the bank. He swims in it"},
{id:"agent",name:"The name is Dunk",hint:"Shaken, and he would rather not have been"},{id:"decoy",name:"She does not say much",hint:"He has met somebody. She is a bit wooden"},{id:"\
detective",name:"The case of the wet feet",hint:"Somebody has been here, and left tracks"},{id:"fog",name:"The last plane",hint:"There is fog, and somebody has to stay"},{id:"shiel\
d",name:"Manners",hint:"He never goes out without his umbrella"},{id:"lake",name:"He went for a swim",hint:"It is a hot day in Derbyshire"},{id:"band",name:"One more song",hint:"Th\
e water is rising, and he plays on"},{id:"raft",name:"There was room for two",hint:"It is only a door, but it floats"},{id:"jekyll",name:"The other Dunk",hint:"Even a gentleman has\
 another side. He keeps it in a bottle"},{id:"rolls",name:"The dance of the rolls",hint:"Two forks, two rolls, and time until dinner"},{id:"silly",name:"A perfectly normal walk",hint:"\
There is a ministry for this"},{id:"teaparty",name:"No room, no room",hint:"It is always six o'clock there"},{id:"coat",name:"After you",hint:"There is a puddle in the way of someb\
ody small"},{id:"newton",name:"Things fall down",hint:"He sits under a tree and thinks of nothing"},{id:"season",name:"A mistake on the sign",hint:"It is the season for something. \
But for what?"},{id:"nessie",name:"The most famous photograph",hint:"Something has been seen in the loch"},{id:"question",name:"That is the question",hint:"He has an egg, a collar \
and a great deal to say"},{id:"poppins",name:"The wind has turned",hint:"When it does, he takes his umbrella and goes"},{id:"parade",name:"Every day at eleven",hint:"It starts at t\
he lift and ends at the fountain",play:SCENES.parade},{id:"giant",name:"Good heavens",hint:"Something large and yellow is in the harbour",play:SCENES.giant},{id:"wall",name:"Somebo\
dy said duck",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",name:"Higher than ducks go",hint:"Throw him straight up, out of sight",on:"sp\
ace",play:SCENES.space},{id:"flake",name:"One of a kind",hint:"He needs something warm to wear, and a moment",wear:SNOWY},{id:"snowduck",name:"The same, in white",hint:"Dress him f\
or the snow, and he has company soon",wear:SNOWY},{id:"icehole",name:"It was a puddle yesterday",hint:"He needs something warm to wear, and he should have looked first",wear:SNOWY},
{id:"midnight",name:"When the clock strikes twelve",hint:"Dress him warmly, and wait until the toys wake up",wear:SNOWY,play:SCENES.midnight},{id:"announce",name:"Hear ye, but quie\
tly",hint:"It is a very long trumpet",wear:["court"],reward:"tip"}],achievements:[{id:"keys-5",name:"Lost and found",how:"Let him bring back your key 5 times",when:{count:"item:key",
of:5}},{id:"peas-10",name:"Better than bread",how:"Give him 10 helpings of peas",when:{count:"feed:peas",of:10}},{id:"letters-5",name:"Yours sincerely",how:"Give him his post 5 tim\
es",when:{count:"item:letter",of:5}},{id:"tea-10",name:"Tea at four",how:"Have tea with him 10 times",when:{count:"anim:tea",of:10}},{id:"thrown",name:"I beg your pardon",how:"Thro\
w him into the wall and into space",when:{secretsOf:["wall","space"]}},{id:"ships",name:"A life at sea",how:"See him with the band, on the door and among the lost ones",when:{secretsOf:[
"band","raft","cargo"]}},{id:"hats",name:"He takes it off to nobody",how:"Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}},{id:"feathers",name:"Every duck on the pond",how:"\
Try on all of his colours",when:{each:Object.keys(DRAKES).map(c=>"colour:"+c)}}],post:["This came for you. I have not opened it.","I signed for it. I hope that was all right."],sayings:[
"Dear sir, your goose is in my pond again.","My aunt writes. She has been to a lake.","They thank me for the shoe. It was no trouble.","With the kindest regards, and one feather.",
"An invitation! It says to bring no bread.","It is from Gus. It says honk."],little:{names:KIDS,w:28,h:22,feet:{x:14,y:21},gap:22,scale:1,speed:24,fps:RATE,total:(i,state)=>state===
"happy"?24:48,draw:(i,state,f,{dir}={})=>({...kit.picture(28,22,l=>{const air=state==="jumping",glad=state==="happy"||state==="done";kit.duckling(l,1,0-(state==="happy"?Math.round(
2*Math.abs(Math.sin(f/3))):0),f,{kind:i%5,walk:state==="walking"||air,open:glad&&f%12<7,up:glad?2:0}),state==="working"&&kit.task(l,i,-8,0,f)}),flip:dir>0})}}),PIXEL_MASCOTS.dunk.acts=
[{id:"fiddle",name:"Play the violin",play:async s=>{const p=s.pet,l=s.invite();for(const g of l)g.do(async x=>{x.dir=x.x<p.x?1:-1,x.loop(x.pick("listen")),await x.wait(7e3),await x.
act("party")},14e3);s.set("fiddle"),await s.wait(7600),await s.play("bow")}},{id:"devil",name:"Be the devil for once",play:"jekyll"},{id:"dive",name:"Dive in",play:"dive"},{id:"par\
ade",name:"Walk the red carpet",play:SCENES.parade},{id:"tea",name:"Have tea",play:"tea"},{id:"glove",name:"Throw down the glove",play:async s=>{await s.prank("glove")||await s.play(
"spare")}},{id:"halves",name:"Share his bread",play:async s=>{await s.prank("halves")||await s.play("thanks")}},{id:"returns",name:"Bring back what Gus took",play:async s=>{await s.
prank("returns")||await s.play("keyback")}}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),BILL=[[720,260,1],[1580,380,.7],[2700,600,.3]],say=(k,at,d,lo,hi=lo,{held,
g=1}={})=>{const env=held?k.SWELL:[[0,.35],[.25,1],[.7,.8],[1,0]],f=[[0,lo],[.35,hi],[.7,hi*.98],[1,lo*.86]];return[k.chip(at,d,f,{w:k.throat(hi,BILL,.35),vib:held?[5,.25]:[0,0],env,
g:1.1*g}),k.chip(at,d,2100,{w:"noise",env,g:.08*g})]},talk=(k,l,loud=.55)=>k.mix(l.map(([at,d,lo,hi,o])=>say(k,at,d,lo,hi,o)),{loud,echo:[.08,.16]}),bell=(k,at,f,d=.5,g=1)=>[k.chip(
at,d,f,{w:k.TRI,env:k.FADE,g}),k.chip(at,d*.4,f*3,{w:k.TRI,env:k.DOWN,g:.25*g})],dips={11:"splash",20:"bubbles",27:"drip"},back={24:"drip",14:"splash"},meal={6:"peck",22:"peck",38:"\
peck",58:"rustle",76:"glad"};PIXEL_MASCOTS.dunk.sounds={hello:"raeb",calls:["raeb","oh"],little:"peep",mouth:{hm:[[0,.1,.25],[.13,.16,.3]],glad:[[0,.1,.4],[.13,.1,.4],[.26,.2,.5]],
raeb:[[0,.24,.6]],oh:[[0,.2,.6]],sorry:[[0,.14,.3],[.18,.26,.3]],chuckle:[[0,.07,.3],[.1,.07,.3],[.2,.1,.4]]},tone:62,sing:(k,n,d)=>k.chip(0,d,[[0,k.note(n)*.95],[Math.min(.5,.06/d),
k.note(n)],[1,k.note(n)]],{w:k.throat(k.note(n),BILL,.6),vib:[5,.18],env:k.sung(d)}),make:{raeb:k=>talk(k,[[0,.24,233,294]],.65),hallo:k=>talk(k,[[0,.11,247,262],[.14,.24,294,330]],
.6),hm:k=>talk(k,[[0,.1,208,220],[.13,.16,220,247]],.45),glad:k=>talk(k,[[0,.1,262,294],[.13,.1,294,330],[.26,.2,330,392]]),sorry:k=>talk(k,[[0,.14,262,247],[.18,.26,233,208]],.45),
oh:k=>talk(k,[[0,.2,330,523]],.6),ohdear:k=>talk(k,[[0,.14,392,440],[.18,.12,330,349],[.36,.14,392,440],[.54,.12,330,349]]),chuckle:k=>talk(k,[[0,.07,262,277],[.1,.07,247,262],[.2,
.1,262,294]],.45),yawn:k=>talk(k,[[0,.95,196,311,{held:1}]],.5),ahem:k=>k.mix([[0,.12,196],[.24,.2,220]].map(([t,d,f])=>[say(k,t,d,f,f*1.06),k.chip(t,d*.7,1500,{w:"noise",env:k.SWELL,
g:.35})]),{loud:.55}),tut:k=>k.mix([0,.19].map(t=>[k.chip(t,.03,[[0,1500],[1,2600]],{w:k.TRI,env:k.DOWN}),k.chip(t,.02,5200,{w:"noise",env:k.DOWN,g:.6})]),{loud:.5}),peck:k=>k.mix(
[0,.1].map(t=>[k.chip(t,.04,1900,{w:"noise",env:k.DOWN,g:.7}),k.chip(t,.05,330,{w:k.TRI,env:k.DOWN})]),{loud:.45}),sneeze:k=>k.mix([say(k,0,.18,247,392),k.chip(.24,.2,[[0,7e3],[1,1800]],
{w:"noise",env:k.DOWN,g:.9}),say(k,.24,.12,440,330)],{loud:.6}),snap:k=>k.mix([k.chip(0,.05,[[0,3200],[1,5200]],{w:"metal",env:k.DOWN}),k.chip(.07,.05,6200,{w:"metal",env:k.DOWN,g:1.2})],
{loud:.5}),cup:k=>k.mix([0,.12,.22].flatMap((t,i)=>bell(k,t,[2093,2349,2217][i],.16,.8)),{loud:.4,echo:[.05,.2]}),glass:k=>k.mix(bell(k,0,1760,.9),{loud:.45,echo:[.09,.3]}),peep:k=>k.
mix([[0,1319,1760],[.1,1480,1976]].map(([t,a,b])=>k.chip(t,.07,[[0,a],[1,b]],{duty:.25,env:k.FADE})),{loud:.4}),wound:k=>k.mix(Array.from({length:9},(_,i)=>k.chip(i*.085,.03,1500+i%
3*260,{w:"metal",env:k.DOWN,g:.8})),{loud:.45}),kettle:k=>k.mix([k.chip(0,.7,[[0,900],[.6,1650],[1,1700]],{duty:.5,vib:[11,.3],env:k.SWELL}),k.chip(0,.7,4200,{w:"noise",env:k.SWELL,
g:.5})],{loud:.45}),stamp:k=>k.mix([k.chip(0,.09,[[0,190],[1,70]],{w:k.TRI,env:k.DOWN,g:1.6}),k.chip(0,.04,1700,{w:"noise",env:k.DOWN,g:.6})],{loud:.55}),kernels:k=>k.mix(Array.from(
{length:7},(_,i)=>[k.chip(i*.1,.03,2400+i%2*300,{w:"noise",env:k.DOWN,g:.8}),k.chip(i*.1,.03,420+i%3*40,{w:k.TRI,env:k.DOWN})]),{loud:.45}),row:k=>k.mix([bell(k,0,1976,.35,.9),k.chip(
.1,.2,[[0,700],[1,2600]],{w:"noise",env:k.SWELL,g:.4})],{loud:.4}),plop:k=>k.mix([k.chip(0,.1,[[0,260],[.4,180],[1,620]],{w:k.TRI,env:k.DOWN,g:1.4}),k.chip(.04,.09,2600,{w:"noise",
env:k.DOWN,g:.4})],{loud:.5}),wobble:k=>k.mix(Array.from({length:5},(_,i)=>k.chip(i*.13,.13,[[0,190],[.5,300-i*18],[1,190]],{w:k.TRI,env:k.SWELL,g:1.4-i*.25})),{loud:.5})},cues:{preen:again(
[12,24,38],"rustle"),yawn:{8:"yawn"},flap:again([14,26],"flap"),drip:{8:"rustle",16:"splat",24:"drip",32:"drip",44:"hm"},snail:{26:"raeb",124:"glad"},watch:{14:"snap",22:"tick",28:"\
tick",34:"tick",40:"oh"},dust:again([6,16,26,36,46],"rustle"),sneeze:{8:"sneeze",48:"sorry"},bow:{34:"hallo"},stones:{27:"whoosh",40:"drip",48:"drip",56:"drip",66:"gulp",80:"hm"},puddle:{
32:"hop",50:"splash",64:"splash",78:"splash",88:"oh"},wake:{4:"oh",15:"hop",40:"hm"},stretch:{10:"creak",34:"creak",48:"yawn"},call:{5:"raeb",14:"raeb",34:"peep",42:"peep",50:"peep"},
thanks:{15:"hm",24:"peep",29:"hm",38:"peep",43:"hm",52:"peep"},wave:{4:"hallo"},cough:{10:"ahem"},ask:{5:"hm"},knock:again([8,16,24],"knock"),card:{20:"hm",44:"rustle"},party:{26:"\
glass",32:"glad"},dance:{2:"waltz"},cheer:{4:"glad"},proud:{10:"glad",58:"chuckle"},count:{18:"hm",35:"hm",53:"hm",100:"glad"},sorry:{8:"sorry",56:"sorry"},dizzy:{0:"oh"},faint:{23:"\
oh",27:"thump",60:"hm"},rain:{10:"drip",26:"drip",42:"drip",58:"drip",74:"drip"},hearts:{8:"chuckle"},kiss:{22:"pop",36:"chuckle"},ruffle:{4:"oh",14:"rustle",26:"rustle",40:"rustle",
58:"hm"},duck:{14:"whoosh",18:"thump",42:"hm"},drag:{1:"oh"},fall:{0:"oh"},land:{2:"thump",26:"hm"},shaken:again([0,12],"oh"),woozy:{6:"sorry",54:"hm"},jump:{6:"hop",22:"thump"},leap:{
10:"hop",20:"oh"},dive:{4:"hop",10:"splat",30:"bubbles",48:"bubbles",79:"thump",96:"sorry"},fly:{1:"flap",13:"flap",25:"flap",37:"flap"},dine:{5:"peck",22:"peck",38:"peck"},tunes:{
0:"musicbox"},run:{20:"sorry"},flee:{4:"ohdear",28:"ohdear"},takeoff:{9:"flap",16:"flap"},touchdown:{6:"flap",13:"splash"},give:{20:"thump",34:"hallo"},take:{15:"hm"},coin:{14:"spl\
ash",26:"splash",38:"coin",46:"glad"},...Object.fromEntries(["eat","eat-sandwich","eat-tart"].map(a=>[a,meal])),"eat-peas":{7:"peck",14:"pop",31:"peck",38:"pop",55:"peck",62:"pop",
86:"glad"},"eat-corn":{8:"kernels",20:"kernels",32:"row",41:"kernels",53:"kernels",65:"row",82:"rustle",92:"glad"},"eat-biscuit":{8:"snap",25:"drip",37:"peck",48:"hm",64:"snap",81:"\
drip",91:"oh",95:"plop",104:"peck",120:"chuckle"},"eat-jelly":{9:"wobble",28:"hallo",50:"wobble",80:"gulp",87:"gulp",95:"wobble",112:"chuckle"},drink:{12:"gulp",36:"gulp",60:"glad"},
tummy:{7:"tummy",26:"sorry"},hungry:{10:"hm",60:"tummy"},beg:{6:"hm",40:"sorry"},table:{14:"glass",50:"sorry"},full:{34:"hm",64:"chuckle"},ball:{24:"knock",40:"knock",54:"glad"},grow:{
6:"levelup",20:"squeak",32:"glad"},well:{6:"glad"},sing:again([2,14,26,38],"hm"),scared:{1:"ohdear"},ko:{0:"oh",21:"thump",34:"rustle"},getup:{14:"rustle",38:"hm"},hero:{4:"fanfare",
24:"heroic"},slip:{0:"oh",14:"flap",38:"thump",84:"chuckle"},homage:{12:"hallo"},fiddle:{0:"part"},bows:{10:"hallo"},glove:{12:"rustle",42:"pop",60:"ahem"},spare:{4:"oh",38:"pop"},
yours:{30:"pop",46:"glad"},tuts:{8:"tut",22:"tut"},after:{14:"hallo"},flake:{13:"twinkle",42:"hm",68:"sorry"},snowduck:{6:"snow",22:"snow",38:"snow",62:"glad"},skate:{1:"waltz",2:"\
ice",32:"ice"},off:{6:"wound",28:"yawn"},rabbit:{24:"hm",30:"raeb",66:"whoosh",72:"oh",104:"chuckle"},clockwork:{14:"wound",24:"musicbox",56:"peck",104:"clink",110:"powerdown",128:"\
chuckle"},cargo:{6:"waves",42:"oh",50:"squeak",64:"squeak",78:"squeak",92:"squeak",100:"glad",112:"squeak",146:"thump"},hook:{40:"clink",46:"oh",72:"bell",78:"chuckle",115:"thump"},
vault:{22:"hop",44:"clatter",48:"coin",56:"coin",70:"coin",86:"clatter",97:"gulp",112:"glad"},agent:{12:"spy",72:"slide",82:"pop",114:"hm"},decoy:{28:"hallo",64:"romance",101:"knoc\
k",114:"oh",130:"sorry"},detective:{12:"pop",24:"suspense",110:"oh",136:"chuckle"},fog:{6:"romance",72:"hm",92:"engine",104:"hm",150:"sorry"},shield:{28:"whoosh",48:"knock",58:"kno\
ck",68:"knock",76:"knock",84:"knock",108:"hallo"},lake:{22:"splash",38:"splash",60:"drip",74:"romance",118:"oh",124:"sorry"},band:{16:"evensong",42:"waves",96:"hm",104:"waves",154:"\
hallo"},raft:{6:"waves",34:"hm",60:"waves",86:"splash",100:"thump",118:"glad",128:"peep",164:"splash"},jekyll:{12:"glass",28:"gulp",48:"tummy",56:"boom",64:"organ",79:"fire",124:"b\
oom",136:"oh",154:"sorry"},rolls:{24:"ragtime",140:"chuckle"},silly:{14:"shanty",132:"hm"},teaparty:{6:"pop",14:"musicbox",36:"splash",76:"cup",86:"gulp",114:"squeak",118:"oh",146:"\
chuckle"},coat:{44:"whoosh",48:"thump",96:"peep",108:"peep",120:"peep",138:"glad"},newton:{33:"thump",47:"oh",62:"bell",101:"pop",115:"peck",122:"peck"},season:{24:"suspense",30:"o\
h",64:"creak",76:"knock",98:"glad"},nessie:{6:"waves",34:"bubbles",70:"camera",94:"oh",132:"splash"},question:{22:"ahem",42:"raeb",56:"raeb",70:"raeb",84:"raeb",98:"crack",104:"cra\
ck",108:"peep",120:"peep"},poppins:{14:"pop",34:"wind",48:"strings",80:"wind",139:"thump",150:"hm"},"steal-knife":{14:"clink",...again([36,50,64,78],"scrape"),110:"peck",122:"glad"},
"steal-door":{...again([22,30,38],"knock"),62:"hm",86:"creak",100:"hallo",...again([110,116,122],"rustle")},"steal-sword":{22:"hm",...again([54,64,74,84],"squeak"),92:"twinkle",118:"\
hallo"},"steal-mirror":{52:"rustle",64:"twinkle",80:"glad",102:"hallo"},"steal-wire":{...again([24,40,56],"snap"),68:"glad"},icehole:{14:"thump",20:"ice",44:"flap",60:"flap",76:"fl\
ap",98:"crack",104:"oh",122:"crack",132:"chuckle"},midnight:{26:"twinkle",38:"march",104:"crack",118:"crack",128:"peck"},announce:{14:"step",36:"whoosh",54:"whoosh",72:"strain",92:"\
squeak"},letter:{8:"page",30:"scribble",54:"scribble",84:"glad",100:"stamp"},boat:{14:"rustle",30:"rustle",50:"whoosh",80:"drip",100:"glad"},polish:{...again([12,20,28,36,44],"sque\
ak"),64:"twinkle"},keyback:{12:"clink",28:"glad"},story:{24:"page",60:"oh",72:"page",110:"page"},tea:{14:"cup",40:"gulp",52:"glad",78:"gulp",92:"hm"},nod:{0:"hm"}},bag:{first:dips,
last:back},soft:{idle:{30:"hm"},sway:{54:"hm"},stare:{8:"hm",60:"hm"},guard:{40:"hm"},load:{20:"bubbles",56:"kettle",74:"glad"},pack:again([14,30,46,62,78,94],"thump"),think:{12:"b\
ubbles",32:"hm",60:"bubbles"},pace:{20:"hm",68:"hm"},ponder:{9:"hm",40:"drip",78:"glad"},read:{16:"page",48:"page",76:"hm"},sort:{10:"slide",24:"rustle",40:"rustle",66:"slide"},mend:again(
[10,34,58],"rustle"),work:{2:"scribble",20:"scribble",38:"scribble",56:"scribble",80:"drip"},rush:again([6,22,38],"stamp"),scribe:{14:"scribble",34:"scribble",62:"glad"},crew:{4:"p\
eep",20:"hm",36:"peep"},teach:{2:"hm",14:"hm",26:"hm",38:"peep",50:"hm",62:"hm",74:"hm",86:"glad"},sleep:{11:"snore",59:"snore",100:"hm"},pond:{112:"glad"},unpond:{86:"hm"},paddle:{
20:"peep",70:"glad",108:"drip"},dabble:{22:"splash",40:"bubbles",56:"bubbles",78:"splash",90:"flap",112:"glad"},float:{24:"snore",72:"snore",110:"drip"},types:{6:"key",14:"key",22:"\
key",34:"key",42:"key",50:"key",62:"bell",76:"hm"},mind:{20:"hm"},sneak:{11:"step",35:"step"},glide:{5:"wind"},roof:{62:"hm"},peek:{40:"hm"},waits:{30:"hm"},tug:{6:"creak",22:"crea\
k"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.dunk;export{stdin_default as default};
