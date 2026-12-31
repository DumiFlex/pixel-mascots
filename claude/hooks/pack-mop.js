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
y,10,1,WHITE)}},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#12664e","#23966f","#5fd3a3"],LINES="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones,opt,b=0)=>{const m=Math.round(
Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones,{tidy:!1,
...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);for(let j=n-1;j>1;j-=
2)on(3,8,j,LINES)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);return}if(page(
leaf(12,0,6,C),5),k>=1)page(leaf(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf(u,v,5,C);u<-2?page(on,4):u>3&&on(Math.round(u*.35),Math.round(u*
.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",PAPER,WHITE],{ink:"\
#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-s(2,0)],
[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left)=>{
if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=104,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%104),b=Math.max(b,i%104));const lim=v=>Math.
round(lerp(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%104,v=i/104|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},ID="mop",NAME="Mop",SHADE=38,WIDE=15,PULL=34,
SLOTS={head:["santa","beanie","chullo","lampshade","cone","tophat","cap","crown","curlers","headlamp","bow","shades","party","hearts","bunny","witch","wreath","straw","acorn","nest"],
neck:["bell","scarf","tie","bandana","pompoms"],full:["pinata","shorn","rug","sheep","disco","cupid","egg","ghost","tree","snowman","bee","icecream","toadstool","astro","super","po\
stie","court"]},OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o.outfit||"plain").split("+"),RUST=["#7c3519","#b0542a","#dd7f45","#ffb37c"],SKIN=["#a98a72","\
#d8bb9d","#f9e6cd","#fffaf0"],SNOUT=["#c9ab98","#e9d5c3","#fffaf2","#ffffff"],HOOF=["#241a20","#3f2f37","#66505a"],PINK="#ef8f8a",COLOURS={rust:[RUST,SKIN,SNOUT,RUST],cream:[["#b98\
f5e","#dcbd8a","#fbecc9","#fffaf0"],["#a3694c","#cf9874","#f0c39c","#ffdfc0"],["#b98468","#e3b795","#ffe6cf","#fff6ea"],["#a3694c","#cf9874","#f0c39c","#ffdfc0"]],choc:[["#a79aa8",
"#d0c5cf","#f6f1f2","#ffffff"],["#46281f","#6d4132","#935d47","#b98066"],["#6b4334","#a0705a","#cf9f85","#ecc6ae"],["#46281f","#6d4132","#935d47","#b98066"]],grey:[["#4d4a66","#716\
e8d","#9d9ab8","#cfcde2"],["#a5938c","#d4c4ba","#f7ebdf","#ffffff"],["#b9a6a0","#dccdc6","#fff7f0","#ffffff"],["#4d4a66","#716e8d","#9d9ab8","#cfcde2"]],coal:[["#1d1a28","#302c40",
"#4b4661","#7a7494"],["#6b5a54","#97837a","#c4afa3","#e6d6cb"],["#8d7970","#b9a49a","#e6d6cb","#fff5ec"],["#1d1a28","#302c40","#4b4661","#7a7494"]],blossom:[["#a8517a","#d57aa2","#\
f9aecb","#ffdbe9"],["#b5937f","#dfc2ad","#fdeadb","#ffffff"],["#cdaea1","#ecd6cb","#fff8f3","#ffffff"],["#a8517a","#d57aa2","#f9aecb","#ffdbe9"]],gold:[["#9a6410","#cf9120","#ffc94\
d","#fff0b0"],["#a8794a","#d9ab72","#ffe2ab","#fff6de"],["#c79f6b","#ecd09c","#fff4d8","#ffffff"],["#9a6410","#cf9120","#ffc94d","#fff0b0"]]},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,thin:0,
long:0,by:0,lean:0,sq:0,lie:0,hx:0,hy:0,ha:0,face:1,fat:0,bow:0,beak:0,puff:0,chew:0,lift:0,wx:0,wy:0,bulge:0,lx:0,ly:0,e1:0,e2:0,tail:0,l1x:0,l1y:0,l2x:0,l2y:0,l3x:0,l3y:0,l4x:0,l4y:0},
turn2=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]},HIPX=43,HIPY=46,CX=26,CY=29,hips=(P,x,y)=>{const[u,v]=turn2(x-HIPX,y-HIPY,P.lean*DEG);return[HIPX+u,HIPY+
v+P.by]},LIPS=[-11,5],place=(P,x,y)=>{const[p,q]=turn2(x-38,y-43,P.rot);return[38+p+P.dx,43+q+P.dy]},spot=(P,x,y)=>{const s=P.face<-.45?-1:1,[u,v]=turn2(s>0?x:1-x,y,P.ha*DEG);return place(
P,CX+P.hx+u,CY+P.hy+P.by+v)},tip=P=>Math.abs(P.face)<.45?spot(P,.5,7):spot(P,...LIPS),reach=(x,y,ha=0,more)=>{const[u,v]=turn2(LIPS[0],LIPS[1],ha*DEG);return{hx:x-CX-u,hy:y-CY-v-(more?.
by||0),ha,...more}},neck=P=>{const[bx,by]=hips(P,30,41),[cx,cy]=hips(P,29,35),h=[CX+P.hx,CY+P.hy+P.by],s=clamp(P.face*1.4,-1,1),[u,v]=turn2(2.4*s+.5*(1-Math.abs(s)),P.bow>.5?-1:4,P.
ha*DEG),low2=clamp((P.hy-4)/14);return P.bow>.5?[[bx+1,by+1],[lerp(bx,h[0],.3),by-9],[h[0]+6,h[1]-14],[h[0]+1.5,h[1]-3]]:[[bx,by],[lerp(cx,bx-4,low2),lerp(cy,by-8,low2)],[h[0]+u*1.4+
low2*6,h[1]+v+3-8*low2],[h[0]+u,h[1]+v]]},along=(p,t)=>{const v=1-t;return[0,1].map(k=>v**3*p[0][k]+3*v*v*t*p[1][k]+3*v*t*t*p[2][k]+t**3*p[3][k])},NEAR=[];for(let y=-4;y<=4;y++)for(let x=-4;x<=
4;x++)(x||y)&&x*x+y*y<=17&&NEAR.push([x,y,Math.hypot(x,y)]);NEAR.sort((a,b)=>a[2]-b[2]);function form(d,fn,c,o={}){const s=layer();fn(s);let a=104,b=80,e=-1,g=-1;for(let i=0;i<s.length;i++)
if(s[i]){const x=i%104,y=(i-x)/104;x<a&&(a=x),x>e&&(e=x),y<b&&(b=y),y>g&&(g=y)}if(e<0)return s;a=Math.max(1,a-1),b=Math.max(1,b-1),e=Math.min(102,e+1),g=Math.min(78,g+1),o.tidy!==!1&&
tidy(s,a,b,e,g);const on=(x,y)=>x>=0&&y>=0&&x<104&&y<80&&s[y*104+x],k=o.k??2,[deep,sh,base,hi]=c.length>3?c:[c[0],c[0],c[1],c[2]];for(let y=b;y<=g;y++)for(let x=a;x<=e;x++){if(!on(
x,y)){o.ink!==null&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1))&&(d[y*104+x]=INK);continue}let u=0,v=0,q=9;for(const[i,j,r]of NEAR)on(x+i,y+j)||(u+=i,v+=j,r<q&&(q=r));const n=Math.
hypot(u,v)||1,t=(u*-.55-v*.83)/n;d[y*104+x]=q>8?base:t>.3&&q<=(t>.85?1.5:1)?hi:t<-.25&&q<=(t<-.6?k:Math.min(k,1.5))?t<-.75&&q<=1&&!o.soft?deep:sh:base}return s}const puffs=(l,ps)=>{
for(const[x,y,r]of ps)ell(l,x,y,r,r)},curls=(d,s,ps,c)=>{for(const[x,y,f]of ps)for(const[a,b]of f?[[0,0],[1,1],[2,1],[3,0]]:[[0,1],[0,0],[1,-1],[2,-1],[3,0]]){const[u,v]=at(x+a,y+b),
i=(Math.round(v)+20)*104+Math.round(u)+16;s[i]&&(d[i]=c)}},dye=(d,s,c,fn)=>{const[a,b,e,g,u,v]=M,D=a*g-b*e;for(let i=0;i<s.length;i++){if(!s[i])continue;const t=c.indexOf(d[i]);if(t<
0)continue;const x=i%104-16-u,y=(i/104|0)-20-v,r=fn((g*x-e*y)/D,(a*y-b*x)/D);r&&(d[i]=r[t])}},far=c=>[c[0],c[0],c[1],c[1]],SUITS={},HATS={},NECKS={},low=(P,v)=>P.rot||P.dy>0?v:Math.
min(v,55-P.dy),HIPS=[28.8,34.8,42.8,47.8],UPPER=6.4,LOWER=6.6,joints=(P,i)=>{const n=i+1,X=HIPS[i]+P[`l${n}x`],Y=54.6+P[`l${n}y`],air=P[`l${n}y`]<-.5;let[hx,hy]=hips(P,HIPS[i],43);
P.by>0&&(hy-=P.by*.5),hx+=clamp((X-hx)*.3,-2.4,2.4);let dx=X-hx,dy=Y-hy,r=Math.hypot(dx,dy)||1;const most=UPPER+LOWER-.05;r>most&&(!air&&Math.abs(dx)<most?(hy=Y-Math.sqrt(most*most-
dx*dx),dy=Y-hy):(dx*=most/r,dy*=most/r),r=most);const slack=Math.min(most-r,air?2.1:2.5);slack>0&&(hy-=slack,dy+=slack,r=Math.min(most,Math.hypot(dx,dy))),r=Math.max(r,2);const a=(UPPER**
2-LOWER**2+r*r)/(2*r),h=Math.sqrt(Math.max(0,UPPER**2-a*a)),s=i<2?1:-1,u=dx/r,v=dy/r;return{hip:[hx,hy],knee:[hx+u*a-v*h*s,hy+v*a+u*h*s],foot:[hx+dx,hy+dy],out:air&&dy<6.5?1:0}},bar=(l,a,b,w0,w1)=>{
const n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=(b[0]-a[0])/n,v=(b[1]-a[1])/n;poly(l,[[a[0]-v*w0,a[1]+u*w0],[b[0]-v*w1,b[1]+u*w1],[b[0]+v*w1,b[1]-u*w1],[a[0]+v*w0,a[1]-u*w0]])},thigh=(l,P,i)=>{
const{hip,knee,out}=joints(P,i);out&&curve(l,[0,.3,.6,.9].map(k=>[lerp(hip[0],knee[0],k),lerp(hip[1],knee[1],k)]),7,4.6)},leg=(d,P,i,c,boot)=>{const{hip,knee,foot:[x,y],out}=joints(
P,i),u=x-knee[0],v=y-knee[1],n=Math.hypot(u,v)||1,tilt=Math.atan2(-u,v),flat2=Math.abs(tilt)<.6&&!out,X=Math.round(x-1.8),Y=Math.round(y-54.6);if(flat2){form(d,l=>{bar(l,hip,knee,2.1,
2),poly(l,[[knee[0]-2,knee[1]],[knee[0]+2,knee[1]],[X+3.6,54+Y],[X,54+Y]]),rect(l,X,52+Y,4,3)},c,{k:1.2,tidy:!1}),boot?part(d,l=>{rect(l,X,52+Y,4,2),rect(l,X-2,54+Y,6,2)},boot,{tidy:!1}):
Math.abs(P.rot)<.5?level(X-1,54+Y,(a,b)=>{part(d,l=>rect(l,a,b,5,2),HOOF,{tidy:!1}),put(d,a+2,b+1,INK)}):(part(d,l=>rect(l,X-1,54+Y,5,2),HOOF,{tidy:!1}),put(d,X+1,55+Y,INK));return}
const p=(a,b)=>[knee[0]+u/n*a-v/n*b,knee[1]+v/n*a+u/n*b],q=boot?2.8:2.2;form(d,l=>{out||bar(l,hip,knee,2.1,2),poly(l,[p(out?0:-1.4,-2),p(out?0:-1.4,2),p(n-1,1.8),p(n-1,-1.8)])},c,{
k:1.2,tidy:!1}),part(d,l=>poly(l,[p(n-(boot?3:1.6),-q),p(n-(boot?3:1.6),q),p(n+.9,q+.2),p(n+.9,-q-.2)]),boot||HOOF,{tidy:!1})},lifted=(P,i)=>joints(P,i).out,knees=(d,P,c,boot)=>{for(const[
x,k]of[[24,0],[42,1]])form(d,l=>rect(l,x,53,6,2),c,{k:1,tidy:!1}),part(d,l=>rect(l,x-2+k*8,54,3,2),boot||HOOF,{tidy:!1})},BODY=[[24.4,41,3],[24.6,43.4,3.2],[28.4,44.8,3.2],[34,45.4,
3.2],[39.6,45.4,3.2],[45,44.8,3.2],[48.6,43.6,3.4],[47.6,39.8,3.4],[43,37.6,3.4],[37.6,37.6,3.2]],trunk=(l,P)=>{puffs(l,BODY.map(([x,y,r],i)=>[x-(i<2?P.sq*.7:0),y+(P.lie&&i>1&&i<7?
2:0),r])),ell(l,36,42,11.6,5),P.fat>.05&&ell(l,36,42+2.4*P.fat,11.6+1.6*P.fat,5+3*P.fat)},hood=(l,P)=>{const s=P.face,dn=P.hy>9&&P.bow<=.5?1:0;if(P.bow>.5)return puffs(l,[[26.5,26,
3.4]]);puffs(l,Math.abs(s)<.45?[[20.6,27.6,3.6],[32.4,27.6,3.6],[20.4,32.6,3.4],[32.6,32.6,3.4],[26.4,35,3.6]]:[[29.6,26,3.6],[31,30.4,3.4],[29.4,34-2*dn,3.6],[25.4+3*dn,35.6-5*dn,
3.2]].map(([x,y,r])=>[s<0?53-x:x,y,r]))},headFrame=(P,fn)=>inFrame(P.hx,P.hy+P.by,P.ha*DEG,CX+.5,CY,fn),curlsOf=P=>[[31,35],[27,39,1],[34,41],[41,40,1],[45,44],[37,45,1],[29,44]],EAR=[
[-2.4,2],[-3.1,-2.1],[-2.4,-4.9],[-.2,-7.3],[1.6,-7.7],[1.9,-5.6],[2.6,-2.8],[2.2,2]],ear=(d,x,y,a,c,inner,s=1)=>inFrame(x,y,a*s,0,0,()=>{form(d,l=>poly(l,EAR.map(([u,v])=>[u*s,v])),
c,{k:1.2}),inner&&curve(d,[[-.5*s,-.7],[-.7*s,-2],[-.7*s,-3.6],[.3*s,-5.6]],1.6,1.6,inner)}),MOP=[[19.6,23.6,3],[23,21.2,3.6],[28,21.2,3.6],[30.8,24.4,3],[21.4,25.8,2.6],[25.6,26.6,
3],[29.4,26.6,2.6]],mop=(P,side)=>{const x=P.wx,y=P.wy,b=P.bulge;return side?P.lift>=1.5?[[23,21.4,2.6],[27,19.4,3.4],[32,18.4,3.4],[36.4,18.6+y,2.8],[39.6,20-y,1.8]]:P.lift>=.7?[[
20,19.6,2.8],[23,18.6,3.6],[28,18.6,3.6],[31,21,3],[25.6,21.4,2.8]]:MOP.map(([u,v,r],i)=>[u+(i>3?x:x/2)+(u-26)*b*.1,v+y+(v-21)*b*.1,r+b]):[[19.5,24,3],[22.5,21,3.6],[29.5,21,3.6],[
32.5,24,3],[21.5,27,2.6],[26,27,3],[30.5,27,2.6],[26,20.4,3.6],[26,24,3.4]].map(([u,v,r],i)=>P.lift>=.7?[u,Math.min(v,21.4+i%2)-1,r-.2]:[u+(i>3&&i<7?x:x/2)+(u-26)*b*.1,v+y+(v-21)*b*
.1,r+b])},EYES={calm:1,open:1,half:1,wide:1,shut:1,happy:1,mad:1,sad:1,x:1,star:1},eyeAt=(d,x,y,w,e,P,c,s)=>level(x,y,(x2,y2)=>{const lx=clamp(Math.round(P.lx),-1,1),ly=clamp(Math.
round(P.ly),-1,1),near=w>3,r=(a,b,u,v,k=INK)=>rect(d,x2+a,y2+b,u,v,k);if(e==="shut")return r(0,2,w,1);if(e==="happy")return r(1,1,w-2,1),r(0,2,1,1),r(w-1,2,1,1);if(e==="x"){for(const[
a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])r(a,b,1,1);return}if(e==="star")return art(d,x2-1,y2-1,["..#..","#####",".###.",".#.#."],{"#":GOLD[1]});if(e==="wide"||e==="open")return r(0,-1,
w,6),r(-1,0,w+2,4),r(0,0,w,4,WHITE),r(1+lx,1+ly,near?2:1,2);r(0,-1,w,2,c[1]),r(0,1,w,1),r(0,2,w,e==="mad"?1:2,WHITE),r(clamp((s>0?0:w-2)+(lx*s>0?s:0),0,w-2),2,2,e==="mad"?1:2),e===
"mad"&&(r(s>0?0:w-1,1,1,1),r(s>0?1:0,0,w-1,1)),e==="sad"&&(r(s>0?w-1:0,1,1,1),r(s>0?0:1,0,w-1,1))}),lips=(d,P,o,s,C)=>level(s>0?15:38,30,(x,y)=>{const X=(u,w=1)=>s>0?x+u:x-u-(w-1),
r=(u,v,w,h,c=INK)=>rect(d,X(u,w),y+v,w,h,c),b=clamp(Math.max(P.beak,o.talk||0)),g=P.grin,ch=Math.round(P.chew);if(r(2,0,1,1),r(5,0,1,1),r(3,1,2,1),b<.15){r(3,2,1,1),g==="smile"?(r(
1,3,6,1),r(7,2,1,1),r(8,1,1,1)):g==="down"?(r(1,3,6,1),r(0,4,1,1),r(7,4,1,1)):r(1+ch,3,7,1),ch&&r(ch>0?1:7,4,1,1);return}const n=Math.max(1,Math.round(b*4));r(2,2,4,1),r(1,3,6,n),r(
2,3+n,4,1),n>1&&(r(2,2+n,4,1,"#b8455a"),n>2&&r(3,1+n,2,1,"#e07a86"))});function head(d,P,o,[WO,SK,SN,EA],S){const side=Math.abs(P.face)>.45,s=P.face<0?-1:1,suit=S.suit,on=wears(o),
X=x=>s>0?x:53-x,pf=P.puff,inner=suit?.inner||(EA===RUST?"#ffd0b0":PINK),hat2=on.map(k=>HATS[k]).find(Boolean),noears=suit?.noears,out=suit?.out||hat2?.out;headFrame(P,()=>{if(P.bow>
.5){if(!noears)for(const m of[-1,1])ear(d,26.5+m*(5.4+P.bulge*.5),23.4,(out?1.3:.75)+.3*P.e1,EA,null,m);suit?.face?.(d,P,S,0,X);const b=P.bulge*.45,q=form(d,l=>{puffs(l,[[22,25.4,3.2],
[26.5,23.4,4.2],[31,25.4,3.2],[26.5,28,5]].map(([x,y,r])=>[x+(x-26.5)*b*.16,y,r+b]));for(const[x,y,r]of[[20.6,30,2.4],[24.4,31.4,2.5],[28.6,31.4,2.5],[32.4,30,2.4]])ell(l,x+P.wx+(x-
26.5)*b*.16,y+P.wy,r+b*.5,r+b*.4)},WO,{k:1.8});if(suit?.mop&&dye(d,q,WO,suit.mop),!suit?.smooth)for(const[u,v,n,k]of[[22,25,3,0],[26,22,4,0],[30,25,3,0],[24,28,4,1],[28,28,4,1],[32,
28,2,1]])rect(d,u+(k?Math.round(P.wx):0),v+P.wy,1,n,WO[1]);P.nohat||wear(d,P,o,S,side,s,X);return}if(!noears&&!out)if(side)ear(d,X(30.6),21.6,.3+P.e2,EA,inner,s);else for(const m of[
-1,1])ear(d,26.5+m*6,21,.28+(m<0?P.e1:P.e2),EA,inner,m);if(side){const q=l=>l.map(([x,y])=>[X(x),y]);if(form(d,l=>{poly(l,q([[18,27],[19.6,23.6],[24,22],[29,23],[31.6,26.6],[31,31],
[27,34],[22,34.6],[18.4,33]])),poly(l,q([[14.4-pf,31.6],[15.6-pf,29.2-pf*.2],[19,28.4-pf*.15],[23+pf,29.4],[24.6+pf,32.4],[23+pf,35.4+pf*.7],[19,36.4+pf*.9],[15.4-pf,35+pf*.7]]))},
SK,{k:1.6}),form(d,l=>poly(l,q([[14.8-pf,31.6],[16-pf,29.6-pf*.2],[19,29-pf*.15],[22.6+pf,30],[24+pf,32.4],[22.6+pf,35+pf*.7],[19,36+pf*.9],[15.8-pf,34.6+pf*.7]])),SN,{k:1.2,ink:null,
soft:1}),P.lift>=.5||suit?.bare){const e=P.eye||"calm";eyeAt(d,s>0?19:32,25,3,e,P,SK,s),eyeAt(d,(s>0,25),25,4,e,P,SK,s)}rect(d,s>0?27:25,30,2,1,PINK)}else{const h=pf*.8;form(d,l=>{
ell(l,26.5,28,7,6),ell(l,26.5,33,6.4+h,4.6+h*.6)},SK,{k:1.4}),form(d,l=>ell(l,26.5,33,5.8+h,4+h*.6),SN,{k:1.2,ink:null,soft:1}),(P.lift>=.5||suit?.bare)&&(eyeAt(d,20,25,4,P.eye||"c\
alm",P,SK,1),eyeAt(d,29,25,4,P.eye||"calm",P,SK,-1))}if(suit?.face?.(d,P,S,side,X),side?lips(d,P,o,s,SN):lipsOn(d,P,o),!suit?.nomop){const q=form(d,l=>puffs(l,mop(P,side).map(([x,y,
r])=>[side?X(x):x+.5,y,r])),WO,{k:1.6});suit?.mop&&dye(d,q,WO,suit.mop),P.lift<.7&&!suit?.smooth?strands(d,P,side,s,WO[1]):curls(d,q,[[X(24),20]],WO[1])}out&&!noears&&lopped(d,P,side,
s,X,EA,inner,out),suit?.chin?.(d,P,S,side,X),P.nohat||wear(d,P,o,S,side,s,X),o.held?.(d),o.onHead?.(d,X)})}const lopped=(d,P,side,s,X,c,inner,out)=>{const y=(P.lift>=.7?21.6:23.4+Math.
round(P.wy))+(out>1?.8:0),a=out>1?.35:0;if(side)ear(d,X(32.6),y-.6,1.1+a+P.e2*.6,c,inner,s);else for(const m of[-1,1])ear(d,26.5+m*8,y,1.2+a+(m<0?P.e1:P.e2)*.6,c,inner,m)},strands=(d,P,side,s,c)=>{
const a=Math.round(P.wx),h=Math.round(P.wx/2),y=Math.round(P.wy);for(const[u,v,n,k]of side?[[22,21,3,0],[21,24,2,1],[26,20,4,0],[27,24,2,1],[30,22,3,0]]:[[21,23,3,0],[24,22,5,1],[29,
22,5,1],[32,23,3,0]])rect(d,(s>0||!side?u:53-u)+(k?a:h),v+y,1,n,c)},lipsOn=(d,P,o)=>level(26,32,(x,y)=>{const b=clamp(Math.max(P.beak,o.talk||0)),r=(u,v,w,h,c=INK)=>rect(d,x+u,y+v,
w,h,c),ch=Math.round(P.chew),g=P.grin;if(r(-1,-1,1,1),r(2,-1,1,1),r(0,0,2,1),b<.15){r(0,1,2,1),r(-3+ch,2,8,1),g==="smile"&&(r(-4,1,1,1),r(5,1,1,1)),g==="down"&&(r(-4,3,1,1),r(5,3,1,
1));return}const n=Math.max(1,Math.round(b*4));r(-2,1,6,1),r(-3,2,8,n),r(-2,2+n,6,1),n>1&&r(-2,1+n,6,1,"#b8455a")}),TOPY=18.6,wear=(d,P,o,S,side,s,X)=>{const hat2=wears(o).find(k=>HATS[k]),
y=TOPY+Math.round(P.lift>=.7?-2:P.wy)-(P.bow>.5?-1.4:0);if(hat2){const[u,v]=at(CX+(s>0||!side?0:1),y),g=!side&&HATS[hat2].front||HATS[hat2],f=Math.abs(P.rot)>2&&!LENT[hat2]?crumpled(
g):g;M[0]<.85?hatArt(d,f,CX,y+(Math.abs(P.rot)>2?clamp(f[0].length-(f[3]||0)-3,0,8):0),s<0):still(()=>hatArt(d,f,Math.round(u+(P.hatx||0)),Math.round(v+(P.haty||0)),s<0))}S.suit?.hat?.(
d,P,S,side,X);for(const k of wears(o))onTop[k]?.(d,P,S,side,X)},crumpled=(h,room=10)=>{const n=h[0].length-(h[3]||0)-room;return n>0?[h[0].filter((r,i)=>i<7||i>=7+n),...h.slice(1)]:
h},hatArt=(d,h,x,y,flip2)=>{const[rows,c,pal,deep=0]=h,w=rows[0].length;inked(d,flip2?Math.round(x)-(w-1-c):Math.round(x)-c,Math.round(y)-rows.length+deep,rows,pal,flip2)},onTop={},
ontop=(P,n=4)=>Math.abs(P.rot)>2?n:(P.lift>=1.5?-1:P.lift>=.7?-2:Math.round(P.wy))+(P.bow>.5?2:0),GLASS=27;let TILT=0;const pressed=(P,fn)=>{if(!P.thin&&!P.long)return fn();const o=M,
a=1-P.thin,b=1+P.long;M=[o[0]*a,o[1]*b,o[2]*a,o[3]*b,GLASS+(o[4]-GLASS)*a,43+(o[5]-43)*b],TILT=P.rot;try{fn()}finally{M=o}},LENT={},four=c=>[mix(c[0],INK,.3),c[0],c[1],c[2]],tailor={
bite:["eat","apple"],head:(id,p)=>{if(p){const as2=q=>Object.assign([q.rows,q.x,q.pal,q.h-1-q.y],{out:1});HATS[id]=as2(p),p.front&&(HATS[id].front=as2(p.front))}else delete HATS[id]},
neck:(id,p)=>{p?LENT[id]=p:delete LENT[id]},colour:(id,c)=>{c?COLOURS[id]=[four(c),SKIN,SNOUT,four(c)]:delete COLOURS[id]}},hung=(d,x,y,p,flip2)=>{const[u,v]=at(x,y);still(()=>inked(
d,Math.round(u)-(flip2?p.w-1-p.x:p.x),Math.round(v)-p.y,p.rows,p.pal,flip2))},suitOf=o=>SUITS[wears(o).find(k=>SUITS[k])],toneOf=o=>{const own2=COLOURS[o.colour]||COLOURS.rust,c=suitOf(
o)?.c;return c?own2.map((v,i)=>c[i]||v):own2};function figure(d,P,o={}){P.f=o.f??P._?.f??0;for(const k of["dx","dy","hx","hy","by","wx","wy"])P[k]=Math.round(P[k]);const on=wears(o),
suit=suitOf(o),C=toneOf(o),[WO,SK,,EA]=C,LG=suit?.legs||SK,boots=suit?.boots||on.map(k=>HATS[k]?.boots||NECKS[k]?.boots).find(Boolean),lies=P.lie>.5;lies&&(P.by=Math.round(7*P.lie)+
(P.lie>=1,0)),pressed(P,()=>inFrame(P.dx,P.dy,P.rot,38,43,()=>{const body=fn=>inFrame(0,P.by,P.lean*DEG,HIPX,HIPY,fn),side=Math.abs(P.face)>.45,s=P.face<0?-1:1,X={P,o,body,suit,C,low:v=>low(
P,v)};suit?.back?.(d,P,X);for(const k of on)NECKS[k]?.back?.(d,P,X);o.behind?.(d);const legs=!lies&&!suit?.nolegs;if(legs)for(const i of[1,3])lifted(P,i)&&form(d,l=>thigh(l,P,i),far(
WO),{k:1.4}),leg(d,P,i,far(LG),boots);if(side&&P.bow<=.5&&!suit?.noears&&!suit?.out&&!on.some(k=>HATS[k]?.out)&&headFrame(P,()=>ear(d,s>0?21.6:31.4,22,-.22+P.e1,far(EA),null,s)),legs)
for(const i of[0,2])lifted(P,i)||leg(d,P,i,LG,boots);suit?.notail||body(()=>form(d,l=>puffs(l,[[52.4,37,2.6],[54.4,35+P.tail,2.6],[53.6,39+P.tail*.5,2.2]]),suit?.tailc||WO,{k:1.4}));
const n=neck(P),long=Math.hypot(n[3][0]-n[0][0],n[3][1]-n[0][1]),w=clamp(Math.sqrt(13/Math.max(6,long)),.72,1),shape=form(d,l=>{if(body(()=>trunk(l,P)),curve(l,n,P.bow>.5?11:14*w,P.
bow>.5?9:10*Math.max(.86,w)),headFrame(P,()=>hood(l,P)),legs)for(const i of[0,2])thigh(l,P,i);if(suit?.shape?.(l,P,X),lies)for(let i=7904;i<l.length;i++)l[i]=null},WO,{k:2.6});if(body(
()=>{curls(d,shape,suit?.smooth?[]:curlsOf(P),WO[1]),suit?.smooth||curls(d,shape,[[39,36.6]],WO[3])}),X.shape=shape,lies&&!suit?.nolegs&&knees(d,P,LG,suit?.legs&&boots),legs)for(const i of[
0,2])lifted(P,i)&&leg(d,P,i,LG,boots);suit?.on?.(d,P,X);for(const k of on)if(NECKS[k]?.draw?.(d,P,X),LENT[k]){const[x,y]=along(n,.6),q=LENT[k];q.cord?(ribbon(d,P,[q.cord.colours[1],
q.cord.colours[0],mix(q.cord.colours[0],WHITE,.4)]),hung(d,x-3*clamp(P.face,-1,1),Math.min(y+3,X.low(99)-q.h),q,P.face<0)):hung(d,x-3*clamp(P.face,-1,1),y,q,P.face<0)}suit?.over?.(
d,P,X),o.wear?.(d),head(d,P,o,C,X)}))}const ringAt=(P,t=.62)=>{if(Math.abs(P.face)<=.45&&P.bow<=.5&&P.lie<.5){const x2=26.5+P.hx,y2=38+P.hy+P.by;return{x:x2,y:y2,q:(i,j)=>[x2+i*1.2,
y2+1.4*(1-(i/6)**2)+j],front:1}}const p=neck(P),[x,y]=along(p,t),[u,v]=along(p,t-.12),a=Math.atan2(y-v,x-u)+Math.PI/2;return{x,y,q:(i,j)=>{const[m,n]=turn2(i,j,a);return[x+m,y+n]}}},
ribbon=(d,P,C,h=1.6)=>{const{q}=ringAt(P);part(d,l=>poly(l,[q(-5.6,-h),q(0,-h),q(5.6,-h),q(6,h),q(0,h),q(-6,h)]),C,{tidy:!1})},given=o=>!!(o?.inHand||o?.lying),HANG=34,pull=(a,k,P)=>{
const[tx,ty]=a.at,dn=go(k,0,.26)*(1-go(k,.62,1)),stir=bump(k,.22,.32,.42,.52),x=clamp(tx,-2,20),over={hx:x-26.5,hy:ty-HANG+1,ha:0};for(const n of["hx","hy","ha","lean","by"])P[n]=lerp(
k>.62?P[n]:0,n==="hx"?over.hx:n==="hy"?over.hy:n==="lean"?-5:0,dn);P.bow=dn>.45?1:0,P.face=1,P.lift=0,P.bulge=2.6*bump(k,.22,.34,.56,.72),P.wx=stir*1.6*Math.sin(k*62),P.wy=0,P.tail=
stir?Math.sin(k*62):0,P.e1=stir*.3*Math.sin(k*50);const line2=P.bow?HANG+P.hy+P.by-1:-99;return{x:tx,y:ty,size:k>.36?1:0,clip:line2,k}},SILVER=["#7d7f97","#b9bccf","#f0f2fa"],CHINA=[
"#b9c3e2","#f3f6fd","#ffffff"],LINEN=["#cfd6ea","#ffffff","#ffffff"],NAVY=["#1c2036","#2d3557","#4d5a8c"],PINE=["#12664e","#23966f","#5fd3a3"],ROSE=["#d2557f","#ff8fb0","#ffd0dc"],
TEAL=["#176a78","#2aa3ad","#8be0da"],STRAW=["#c9962e","#f0c659","#ffeaa6"],CREAM=["#d9cfae",PAPER,WHITE],row=(d,x,y,c,...l)=>l.forEach(([i,j,w=1,h=1])=>rect(d,x+i,y+j,w,h,c)),flat=(d,c,fn)=>part(
d,fn,c,{tidy:!1});Object.assign(ITEMS,{hay:(d,x,y,k=1)=>{if(!(k<=0)&&(flat(d,STRAW,l=>{ell(l,x,y-3*k,6.4*k,3.6*k);for(const[a,b,u,v]of[[-3,-3,-7,-7],[0,-5,-1,-10],[3,-4,7,-8],[5,-2,
9,-3],[-5,-1,-9,-2]])line(l,x+a*k,y+b*k,x+u*k,y+v*k)}),k>.5))for(const[i,j,w]of[[-4,-3,3],[1,-4,3],[-1,-1,4]])rect(d,x+i,y+j,w,1,STRAW[0])},apple:(d,x,y)=>{part(d,l=>{ell(l,x-1.6,y-
3.4,3,3.6),ell(l,x+1.8,y-3.4,3,3.6)},REDS),rect(d,x,y-9,1,2,WOOD[0]),rect(d,x+1,y-9,2,1,GREEN[1])},carrot:(d,x,y)=>{flat(d,GREEN,l=>{for(const i of[-2,0,2])line(l,x+5,y-3,x+9,y-4+i)}),
flat(d,["#c9601a","#f58a35","#ffb668"],l=>poly(l,[[x-8,y-1],[x+3,y-5.4],[x+6,y-4],[x+6,y-1],[x+3,y+.9]])),row(d,x,y,"#c9601a",[-2,-3,1,1],[2,-2,1,2],[3,-4])},cactus:(d,x,y)=>{flat(
d,["#7a3a22","#b8623a","#e08b5c"],l=>{rect(l,x-4,y-3,9,1),rect(l,x-3,y-2,7,3)}),flat(d,["#2c7a4b","#46b06a","#8fe0a0"],l=>{ell(l,x,y-8.4,2.8,5),rect(l,x-6,y-10,2,4),rect(l,x-5,y-7,
3,2),rect(l,x+5,y-12,2,4),rect(l,x+3,y-9,3,2)}),row(d,x,y,"#e8ffd9",[-1,-11],[1,-9],[-1,-7],[0,-5],[-6,-9],[5,-11]),rect(d,x-1,y-14,3,1,"#ff8fb0")},popcorn:(d,x,y)=>{flat(d,["#e8c5\
5a","#fff2c4",WHITE],l=>{for(const[i,j]of[[-3,-8],[0,-10],[3,-8],[0,-7]])ell(l,x+i,y+j,1.9,1.9)}),flat(d,REDS,l=>poly(l,[[x-5,y-7],[x+6,y-7],[x+4,y+.9],[x-3,y+.9]])),row(d,x,y,WHITE,
[-3,-6,1,7],[0,-6,2,7],[4,-6,1,5])},bunch:(d,x,y)=>{flat(d,GREEN,l=>{for(const[i,j]of[[-6,-7],[-8,-2],[-3,-4]])line(l,x+9,y-1,x+i,y+j);line(l,x-1,y-2,x+1,y-5,1,2)});for(const[i,j,c,
m]of[[-2,-5,["#c9962e","#ffd14d","#fff0a8"],"#a8642c"],[-7,-9,["#7a54d1","#a884f3","#d9c8ff"],"#ffe08a"],[-9,-3,ROSE,"#ffe08a"]])flat(d,c,l=>{rect(l,x+i-1,y+j-2,3,5),rect(l,x+i-2,y+
j-1,5,3)}),rect(d,x+i,y+j,1,1,m);flat(d,REDS,l=>rect(l,x+4,y-3,2,4))},floss:(d,x,y,n=0)=>{flat(d,CREAM,l2=>rect(l2,x,y-11,2,12));const c=["#d2689a","#ffa3c8","#ffd3e4"],l=[[-.6,-12.6,
3.8,3.4],[-3.6,-14.6,3.2,3.2],[-1,-17,3.6,2.8],[3.6,-15.4,3,3],[4.8,-11.8,3,3]].slice(0,[5,3,1,0][n]);l.length&&(flat(d,c,t=>{for(const[i,j,r,q]of l)ell(t,x+i,y+j,r,q)}),row(d,x,y,
c[0],...[[-2,-12,2],[-3,-15,3],[2,-13,2],[4,-11,2],[3,-16,2]].slice(0,[5,2,1][n])))},comb:(d,x,y)=>{flat(d,TEAL,l=>{rect(l,x-6,y-4,13,2);for(let i=-6;i<=6;i+=2)rect(l,x+i,y-2,1,3)})},
clip:(d,x,y)=>{flat(d,ROSE,l=>{ell(l,x-2.6,y-2.6,2.4,2.4),ell(l,x+3,y-2.6,2.4,2.4),rect(l,x-1,y-4,3,3)}),rect(d,x,y-3,1,1,WHITE)},specs:(d,x,y)=>{flat(d,["#17131f","#2b2637"],l=>{rect(
l,x-7,y-6,6,6),rect(l,x+1,y-6,6,6),rect(l,x-1,y-5,2,1)});for(const i of[-6,2])rect(d,x+i,y-5,4,4,"#bfe6ff"),rect(d,x+i,y-5,2,1,WHITE)},torch:(d,x,y)=>{flat(d,NAVY,l=>rect(l,x-2,y-3,
9,3)),flat(d,GOLD,l=>rect(l,x-5,y-4,3,5)),rect(d,x+1,y-3,2,1,REDS[1])},brush:(d,x,y)=>{flat(d,WOOD,l=>rect(l,x-1,y-11,2,7)),rect(d,x-1,y-5,2,2,SILVER[1]),flat(d,REDS,l=>rect(l,x-1,
y-3,2,3))},easel:(d,x,y,fn)=>{flat(d,WOOD,l=>{line(l,x-5,y-8,x-8,y,1,2),line(l,x+5,y-8,x+7,y,1,2),rect(l,x-9,y-9,18,2),rect(l,x-1,y-26,2,4)}),flat(d,CREAM,l=>rect(l,x-8,y-24,16,14)),
fn?.(d,x,y)},scope:(d,x,y,a=0)=>{flat(d,WOOD,l=>{line(l,x,y-14,x-5,y),line(l,x,y-14,x+5,y),line(l,x,y-14,x,y)}),inFrame(x,y-15,a,0,0,()=>{flat(d,NAVY,l=>{rect(l,-10,-3,9,5),rect(l,
-1,-2,9,3)}),rect(d,-12,-4,2,7,GOLD[1])})},dart:(d,x,y)=>{flat(d,REDS,l=>{rect(l,x+3,y-3,3,4)}),flat(d,SILVER,l=>rect(l,x-5,y-1,8,1))},board:(d,x,y)=>{flat(d,WOOD,l=>{line(l,x+1,y-
14,x+5,y,1,2),line(l,x+1,y-14,x-2,y,1,2)}),part(d,l=>ell(l,x,y-16,4,8),REDS),ell(d,x,y-16,2.6,5.6,WHITE),ell(d,x,y-16,1.4,3,REDS[1])},map:(d,x,y)=>{flat(d,["#c9b27a","#f3e2b4","#ff\
f6da"],l=>{rect(l,x-11,y-2,23,3)});for(const i of[-4,3])rect(d,x+i,y-2,1,3,"#c9b27a");row(d,x,y,"#6cb6f2",[-9,-1,3]),row(d,x,y,REDS[1],[7,-2,2,1],[-2,0,3]),row(d,x,y,GREEN[1],[1,-1,
1],[5,0,2])},hammer:(d,x,y)=>{flat(d,WOOD,l=>rect(l,x-1,y-11,2,12)),flat(d,SILVER,l=>rect(l,x-5,y-13,9,4))},plank:(d,x,y)=>{flat(d,WOOD,l=>rect(l,x-9,y-2,19,3)),rect(d,x-7,y-1,5,1,
WOOD[0]),rect(d,x+1,y,6,1,WOOD[0])},keyboard:(d,x,y)=>{flat(d,["#8a86a8","#c9c5de","#efedf8"],l=>poly(l,[[x-9,y-3],[x+10,y-3],[x+12,y+.9],[x-11,y+.9]]));for(const[j,n,a]of[[-3,8,-8],
[-1,9,-9]])for(let i=0;i<n;i++)rect(d,x+a+i*2.2,y+j,1,1,"#5b55a0")},sheet:(d,x,y,n=[],over)=>{flat(d,CREAM,t=>poly(t,[[x-9,y+.9],[x+10,y+.9],[x+13,y-6],[x-6,y-6]])),n.forEach((k,i)=>{
k>.05&&rect(d,x+9-i-Math.round((over?22:12)*k),y-5+i*2,Math.round((over?22:12)*k),1,"#5b55a0")})},pencil:(d,x,y)=>{flat(d,GOLD,l=>rect(l,x-1,y-11,2,9)),rect(d,x-1,y-12,2,2,ROSE[1]),
rect(d,x-1,y-2,2,1,"#f8d9a2"),rect(d,x-1,y-1,1,2,INK)},lamp:(d,x,y,on=0)=>{if(flat(d,GREY,l=>{rect(l,x-5,y-1,11,2),rect(l,x,y-24,1,24)}),on)for(let i=0;i<9;i++)for(let j=-i-4;j<=i+
5;j++)(i+j)%2===0&&raw(d,x+j,y-24+i,"#ffe08a");flat(d,["#b5472a","#ec7a4b","#ffb48a"],l=>poly(l,[[x-3,y-34],[x+4,y-34],[x+8,y-25],[x-7,y-25]])),on&&rect(d,x-1,y-24,3,1,WHITE)},plant:(d,x,y)=>{
flat(d,["#2c7a4b","#46b06a","#8fe0a0"],l=>{for(const[u,v]of[[-7,-19],[-2,-25],[4,-23],[8,-16],[-9,-13]])blob(l,[[x,y-8],[x+u*.6-2,y+v*.6-3],[x+u,y+v],[x+u*.6+2,y+v*.6-2]])}),flat(d,
["#7a3a22","#b8623a","#e08b5c"],l=>{rect(l,x-6,y-8,13,2),poly(l,[[x-5,y-6],[x+6,y-6],[x+4,y+.9],[x-3,y+.9]])})},post:(d,x,y)=>{flat(d,REDS,l=>rect(l,x-1,y-34,4,35));for(let i=0;i<4;i++)
rect(d,x-1,y-31+i*9,4,4,WHITE);flat(d,GREY,l=>rect(l,x-4,y-1,10,2))},bell:(d,x,y,a=0)=>inFrame(x,y-7,a,0,0,()=>{flat(d,GOLD,l=>{poly(l,[[-2,0],[3,0],[4,5],[-3,5]]),rect(l,-4,5,9,1)}),
rect(d,0,6,2,2,GOLD[0])}),pipes:(d,x,y)=>{flat(d,["#a8742c","#dba94e","#f8dc94"],l=>{for(let i=0;i<6;i++)rect(l,x-6+i*2,y-11,2,11-i)});for(let i=0;i<6;i++)rect(d,x-6+i*2,y-11,1,11-
i,"#f8dc94"),rect(d,x-5+i*2,y-11,1,1,INK);rect(d,x-7,y-8,14,1,REDS[1])},bowl:(d,x,y,k=0,c="#6cb6f2")=>{flat(d,TEAL,l=>{rect(l,x-7,y-4,15,2),rect(l,x-6,y-2,13,3)}),k>0&&rect(d,x-6,y-
4,Math.round(13*k),1,c),rect(d,x-4,y-1,7,1,TEAL[2])},camera:(d,x,y)=>{flat(d,NAVY,l=>{rect(l,x-5,y-6,11,7),rect(l,x-2,y-8,4,2)}),part(d,l=>ell(l,x,y-2.6,2.4,2.4),SILVER),ell(d,x,y-
2.6,1.2,1.2,"#bfe6ff"),rect(d,x+4,y-5,1,1,REDS[1])},wool:(d,x,y)=>{const c=coat(LOOK);part(d,l=>{ell(l,x-1.6,y-2.4,3,2.8),ell(l,x+2,y-3,3,3)},[c[1],c[2],c[3]]),rect(d,x-1,y-3,2,1,c[1])},
yarn:(d,x,y,a=0)=>{part(d,l=>ell(l,x,y-4,4.6,4.6),TEAL);for(const[i,j]of[[-2,-6],[0,-4],[2,-2]])line(d,x+i-1,y+j+Math.sin(a),x+i+2,y+j-1+Math.sin(a),TEAL[0])}});const note=(d,x,y,c="\
#b496f5")=>art(d,x,y,[".##",".#.",".#.","##.","##."],{"#":c}),notes=(d,f,L,l)=>{for(const[x,y,o,c]of l){const k=(f+o)%L;k<34&&note(d,x-k*.15+2*Math.sin(k/5),y-k*.5,c)}},HP={r:"#d62\
f3f",R:"#a81b2c",p:"#f0616a",w:"#ffffff",l:"#c9cbe6",b:"#2d3557",B:"#1c2036",n:"#4d5a8c",y:"#ffc94d",Y:"#c98a1b",h:"#ffe9a0",g:"#46b06a",G:"#2c7a4b",i:"#8fe0a0",o:"#f58a35",O:"#c96\
01a",q:"#ffb668",t:"#2aa3ad",T:"#176a78",u:"#8be0da",k:"#17131f",s:"#b9bccf",S:"#7d7f97",a:"#f0c659",A:"#c9962e",e:"#ffeaa6",m:"#ff8fb0",c:"#d2557f",C:"#ffd0dc",v:"#8b62e0",V:"#5a3\
fa8",x:"#b496f5",d:"#8a5a34",D:"#5f3b20",f:"#b98154",z:"#fbf5ea"},mid=(...rows)=>{const w=Math.max(...rows.map(r=>r.length));return rows.map(r=>".".repeat(w-r.length>>1)+r+".".repeat(
w-r.length+1>>1))},hat=(rows,middle,deep,more={})=>Object.assign([rows,middle,HP,deep],more),OUT={out:1};Object.assign(HATS,{santa:hat([".......rrrrrrr...........",".....rpprrrrrrr\
rr........","....rpprrrrrrrrrrRR......","...rpprrrrrrrrrrrrRR.....","..rpprrrrrrrrrrrRRrRR....","..rpprrrrrrrrrrrRR.RRR...",".rpprrrrrrrrrrrrRRR.RR...",".rpprrrrrrrrrrrrrRR.RRR..",
".rprrrrrrrrrrrrrrRR.wwww.","wwwwwwwwwwwwwwwwwwwwwwwwl","wwwwwwwwwwwwwwwwwwwwwwwll","wwwwwwwwwwwwwwwwwwwlwwwll","lwlllwlllwlllwlllwl..lll."],9,6,OUT),beanie:hat(["........wwww.....\
....",".......wwwwwl........","......wwwwwwll.......","......wwwwwwll.......",".......lwwwlll.......","........llll.........","......ttttttTTT......","....TuuTttTtTTTTT....","...tT\
utTttTttTTTTT...","..tuTttTttTttTTTTTT..","..tuTttTttTtTTTTTTT..",".TuuTttTttTtTTTTTTTT.",".TttTttTttTtTTTTTTTT.",".uutuutuutuutuutuutu.","uutuutuutuutuutuutttt","uutuutuutuutuuttt\
tttT","ttTttTttTttTttTttTttT",".TtTTtTTtTTtTTtTTtTT."],10,6,OUT),chullo:hat([".........yhy.........","........yhhY.........",".........yY..........","........rrrRR........","......\
rprrrrRRR......",".....rpprrrrRRRR.....","....yyyyyyyyyyyyy....","...twwttwwttwwttww...","..wwttwwttwwttwwttw..","..yyyyyyyyyyyyyyyyy..",".rpprrrrrrrrRRRRRRRR.",".phprrhrrrhrRRhRRR\
hR.",".RyRhRyRhRyRhRyRhRyR.","rrhrrrhrrrhrRRhRRRhRR","rrrrrrrrrrrrRRRRRRRRR",".............rprrrR..",".............rywyrR..",".............rwtwrR..","..............ryrR...","......\
.........rR....","...............yY....","...............Yy....","...............yY....","...............yy...."],10,14,{out:1,front:hat([".........yhy.........","........yhhY.....\
....",".........yY..........","........rrrRR........","......rprrrrRRR......",".....rpprrrrRRRR.....","....yyyyyyyyyyyyy....","...twwttwwttwwttww...","..wwttwwttwwttwwttw..","..yyy\
yyyyyyyyyyyyyy..",".rpprrrrrrrrRRRRRRRR.",".phprrhrrrhrRRhRRRhR.",".RyRhRyRhRyRhRyRhRyR.","rrhrrrhrrrhrRRhRRRhRR","rrrrrrrrrrrrRRRRRRRRR","rprrrR.........rprrrR","rywyrR.........ry\
wyrR","rwtwrR.........rwtwrR",".ryrR...........ryrR.","..rR.............rR..","..yY.............yY..","..Yy.............Yy..","..yY.............yY..","..yy.............yy.."],10,14)}),
lampshade:hat([".....yhhyyyyyyyY.....",".....qhqqqoooooO.....","....qhhqqqoooooOO....","....qhhqqqoooooOO....","...qhhqqqoooooooOO...","...qhhqqqqooooooOO...","..qhhqqqqoooooooOOO.\
.","..qhhqqqqqooooooOOO..",".qhhqqqqqoooooooOOOO.",".qhhhqqqqqooooooOOOO.","yyhhyyyyyyyyyyyyYYYYY","YyyyyyyyyyyyyyyyyYYYY","y.y.y.y.y.y.y.y.y.Y.Y","Y.Y.Y.Y.Y.Y.Y.Y.Y.Y.Y"],10,6,OUT),
cone:hat(mid("qoO","qoO","qooOO","whwlS".replace("h","w").replace("S","l"),"wwwwwll","wwwwwll","qqoooOO","qqooooOOO","wwwwwwwll","wwwwwwwwwll","qqooooooOOO","qqqooooooOOOO","qqqooo\
ooooooooooOOOOO","OOOOOOOOOOOOOOOOOOOOO"),10,4,{out:2}),tophat:hat(["......nbbbbbbbbbbbB......",".....nnnnnnbbbbbbbbB.....",".....bnnbbbbbbbbbBBB.....",".....bnnbbbbbbbbbBBB.....",
"......bnnbbbbbbbbBB......","......bnnbbbbbbbbBB......","......bnnbbbbbbbbBB......","......bnnbbbbbbbbBB......","......bnnbbbbbbbbBB......","......bnnbbbbbbbbBB......","......rpprr\
rrrrrrRR......","......rpprrrrrrrrRR......","......rpprrrrrrrrRR......","nb....rpprrrrrrrrRR....BB","nnbbbbbbbbbbbbbbbbbbbbbBB",".nnnnbbbbbbbbbbbbbbbbBBB.","...BBBBBBBBBBBBBBBBBBB.\
.."],12,5,{out:2}),cap:hat(["...............rR.........",".............rrrRR........","..........rpprrrrRRRR.....","........wwwwwlrrrrRRRRR...",".......wwwyywlrrrrRRRRRR..","......\
.wwyywwlrrrrRRRRRRR.","......wwyyyywlrrrrRRRRRRR.","......wwwyywwlrrrRRRRRRRR.","......wwyywwwlrrrrRRRRRRRR","......wwwwwwwlrrrrRRRRRRRR","......rrrrrrrrrrrRRRRRRRRR","..rrrrrrrrrr\
rRRRRRRRRRRRRR","ppprrrrrrrrrrR............","rrrrrrrrrrRR..............",".RRRRRRRR................."],15,7,{out:1,front:hat([".........rR..........",".......rrrrrRR.......","....\
.rpprrrrRRRR.....","...rpprwwwwwwlRRRR...","..rppwwwwwyywwwlRRR..",".rppwwwwwyywwwwwlRRR.",".rppwwwwyyyywwwwlRRR.","ppppwwwwwyywwwwwlRRRR","rrrrwwwwyywwwwwwlRRRR","rrrrwwwwwwwwwwww\
lRRRR","RRRRRRRRRRRRRRRRRRRRR",".ppprrrrrrrrrrrrrrR..","rpprrrrrrrrrrrrrrrrRR","RRRRRRRRRRRRRRRRRRRRR"],10,7)}),crown:hat([".........y.........","........yhY........",".........y..\
.......",".....rrrrrrRRR.....",".y.rpprrrrrRRRRR.y.","yhypprrrryrRRRRRyhY",".yppyrrrryrRRRyRRY.","yyryhyrryhYRRyhYRyY","yyyyyyyyyyyyyyyyyYY","hhyyyyyyyyyyyyyyYYY","yhyrryyyttyyyrry\
yYY","yhyRryyyTtyyyRryYYY","yyyyyyyyyyyyyyyyYYY","wwwwwwwwwwwwwwwwwwl","wkwwwkwwwkwwwkwwwkl","lllllllllllllllllll"],9,6,OUT),headlamp:hat(["........nbbB.......","........nbbB......\
.","........nooB.......","..ssss..nbbB.......",".sSSSSs.nbbB.......","sSyhhySsnbbBbbbbbBB","sShwwhSSoooooooooOO","sShwwhSSoooooooooOO","sSyhhySsBBBBBBBBBBB",".sSSSSs............","\
..SSSS............."],10,9,{front:hat([".......nbbbB.......",".......nbbbB.......",".......nooOB.......",".......ssssS.......","......sSSSSSS......",".....sSyhhhySS.....","..nnbsSh\
wwwhSSbbB..","nnboosShwwwhSSoobbB","nnboosSyhhhySSoobbB",".BBBBBsSSSSSSBBBBB.",".......SSSSS......."],9,9)}),bow:hat([".mmm.........mmm.","mCCmm.......mCCmm","mCmmmm.ccc.mCmmmm","m\
mmmmmcmCmcmmmmmc","mmmmcmcmmmcmcmmmc","mmmmmmcmmmcmmmmmc","mmmmmc.ccc.mmmmcc","cmmcc.......cmmcc",".ccc.........ccc."],8,5,OUT),party:hat([".....y.y.y.....","......yhy......","....\
.yhhhy.....","......yhy......","......vvV......",".....xvvV......",".....xvvvV.....",".....yhyyY.....","....xvvvvV.....","....xvmvvvV....","...xvvvvvvV....","...xvvvvmvV....","...y\
hyyyyyyY...","..xvvvvvvvvV...","..xvvmvvvvvvV..",".xvvvvvvvmvVV..",".yhhyyyyyyyyyY."],7,3),bunny:hat(["..www..............",".wwwwl.......www...",".wmmwl......wwwwl..",".wmmwl.....\
wwmmwwl.",".wmmwl.....wmmllwwl",".wmmwl.....wmmwlwwl",".wmmwl.....wmmwl.wl",".wmmwl.....wmmwl...",".wmmwl.....wmmwl...",".wmmwl.....wmmwl...",".wwmwl.cc.cwwmwl...","..wwwlcmmcmmcww\
l...",".wwwwwcmmCmmcwwwwl.","wwwwwwwcc.ccwwwwwll","wwllllll...lllllwwl","ll...............ll"],8,7,OUT),witch:hat(["...............vvvV.......",".............vxvvvVV......","......\
......vxvvvV.VV.....","...........vxvvvvV..V.....","...........vxvvvvV........","..........vxvvvvvVV.......","..........vxvvvvvvV.......",".........vxxvvvvvvVV......",".........vxv\
vvvvvvvV......","........vxxvvvvvvvvVV.....","........oqqoohhyoooOO.....","........oqqoohoyoooOO.....","........oqqoohhyoooOO.....","xx....vvvvvvvvvvvvvvvVV...","xxxxvvvvvvvvvvvvvv\
vvvvvVVV",".xvvvvvvvvvvvvvvvvvvvvVVVV","...VVVVVVVVVVVVVVVVVV..VV."],13,5,{out:2}),wreath:hat(["...mm.......ww.......xx...","..mmmm.....wwww.....xxxx..",".mmyymm.i.wwyyww.i.xxyyxx.",
".mmyymmiigwwyywwiigxxyyxx.","iimmmmiigGgwwwwiigGgxxxxig","igGmmGgigGgiwwGgigGgixxGgG","GgGgGiGgGgGiGgGgGiGgGgGiGG",".GG.GgGG.GGgG.GgGG.GGgG.G."],12,6),straw:hat(["..........eaaAaA\
A..........","........eeeAaeaAAAA........",".......aeeaeaaAAAAAA.......","......aeeeaaAaeAAAAAA......","......eeeaAaeaaAAwwAww.....","......aaAaeaaAaAwwwwwww....","......rpprrrrrrr\
rwyyyw.....","......rpprrrrrrrwwyyyww....","......RRRRRRRRRRRwwwww.....","...eeaeaaeaaeaaeawwawwaA...",".eeaeaaeaaeaaeaaeaaeaaeaAA.","eeaaAAAAAAAAAAAAAAAAAAAaaAA",".AAA............\
.......AAA."],13,5,{out:2}),acorn:hat(["..............ii.....",".........Dd..iggGG...",".........DddiggGggG..",".........dDD.GGggG...",".......ddddddd.GG....",".....DDfdDDddDDd....\
.","...dffdddddddddddd...","..dDDfdDDddDDddDDdd..",".dfffddddddddddddddd.",".DDfdDDddDDddDDddDDd.","ffffddddddddddddddddd","DddDDddDDddDDddDDddDD","ddddddddddddddddddddd","DDDDDDDD\
DDDDDDDDDDDDD",".dfdfdfdfdfdfdfdfddD."],10,6,OUT),nest:hat(["........uuuu...........",".......uuuuuu..........","......ouukuuut.........",".....oouuuuuut....tT...","......zzuuutttt\
tttT....","......zzzuutTTTTtT.....",".......zzzuuuttT.......","f.a.......zz......f.a..",".a.f.a..f.a.f.a..f.a.fa","ffaaffaafffaaffaaffaafd","aafddaafddaaffdaafddaad","dfaadffaadfda\
adffaaddfd",".ddaafddaafddaafddaafd.","..DdffdDdffdDdffdDdfD..","....DDDDDDDDDDDDDDD...."],11,6,OUT)});for(const h of Object.values(HATS))for(const r of h[0])if(r.length!==h[0][0].
length)throw Error("hat "+h[0].join("/"));const wool2=(P,side,X,x)=>side?X(x):x;Object.assign(onTop,{curlers:(d,P,S,side,X)=>{const up=P.lift>=.7,y=Math.round(up?-3:P.wy)+(P.bow>.5?
3:0),a=Math.round(P.wx/2);for(const[x,v]of[[22.4,23],[30.6,23],[22.4,19],[30.6,19],[26.5,15]]){const c=side?X(x-.5):x;inked(d,Math.round(c+a-3.5),Math.round(v+y-1),[".mmmmm.","mCCC\
CCc","mcmcmcc",".ccccc."],HP)}},shades:(d,P,S,side,X)=>{if(P.bow>.5)return;const y=P.lift>=.7?24:24+Math.round(P.wy);if(!side){flat(d,["#17131f","#17131f","#4d5a8c"],l=>{rect(l,19,
y,6,4),rect(l,28,y,6,4),rect(l,25,y,3,1)});for(const x of[20,29])rect(d,x,y+1,2,1,"#8be0da");return}for(const[x,w]of[[18,4],[23,6]])flat(d,["#17131f","#17131f","#4d5a8c"],l=>rect(l,
Math.min(X(x),X(x+w-1)),y,w,4)),rect(d,X(x+1),y+1,1,1,"#8be0da");flat(d,["#17131f"],l=>rect(l,Math.min(X(29),X(32)),y,4,1))},hearts:(d,P,S,side,X)=>{if(P.bow>.5)return;const y=P.lift>=
.7?23:23+Math.round(P.wy),h=x=>inked(d,x,y,["mm.mm","mCmmm","mmmmm",".mmm.","..m.."],HP);if(!side){h(18),h(29),rect(d,24,y+1,5,1,ROSE[0]);return}h(Math.min(X(17),X(21))),h(Math.min(
X(24),X(28))),rect(d,Math.min(X(30),X(32)),y+1,3,1,ROSE[0])}}),NECKS.bell={draw:(d,P,X)=>{ribbon(d,P,REDS);const r=ringAt(P),[x,y]=r.q(r.front?0:-4*clamp(P.face*1.4,-1,1),1.4);inked(
d,Math.round(x)-4,Math.min(Math.round(y),X.low(54)-8),["...hh....","...yy....","..hyyyY..",".hyyyyyY.",".hyyyyyY.",".hyyyyyY.","hhyyyyyYY","...OO...."],HP)}};const still2=(d,x,y)=>planted(
x,y,(x2,y2)=>ITEMS.bell(d,x2,y2,0));NECKS.scarf={draw:(d,P,X)=>{const{q,front}=ringAt(P);part(d,l=>poly(l,[q(-6,-2.4),q(6,-2.4),q(6.6,2.4),q(-6.6,2.4)]),TEAL,{tidy:!1});for(const i of[
-4,0,4]){const[x2,y2]=q(i,0);rect(d,Math.round(x2),Math.round(y2)-1,1,3,WHITE)}const[x,y]=q(3,2),n=Math.max(2,Math.min(10,(front?49:X.low(52))-y)),sw=Math.round(clamp(P.vx||0,-2,2));
flat(d,TEAL,l=>poly(l,[[x-2,y],[x+2,y],[x+3-sw,y+n],[x-2-sw,y+n]]));for(let i=3;i<n;i+=3)rect(d,x-2-sw*i/n,y+i,5,1,WHITE)}},NECKS.tie={draw:(d,P,X)=>{ribbon(d,P,["#c9cbe6","#ffffff",
"#ffffff"],1.6);const r=ringAt(P),k=clamp(P.face*1.4,-1,1),[x,y]=r.q(r.front?0:-3.4*k,1),u=Math.round(x),v=Math.round(y),n=Math.max(6,Math.min(12,(r.front?50:X.low(54))-v)),sw=r.front?
0:clamp(Math.round((P.vx||0)*.6),-1,1);part(d,l=>{poly(l,[[u-5,v-2],[u,v-1],[u-3,v+3]]),poly(l,[[u+6,v-2],[u+1,v-1],[u+4,v+3]])},["#c9cbe6","#ffffff","#ffffff"],{tidy:!1}),part(d,l=>poly(
l,[[u-1,v+2],[u+2,v+2],[u+4-sw,v+n-3],[u+.5-sw,v+n+.6],[u-3-sw,v+n-3]]),BLUE,{tidy:!1});for(let i=4;i<n-1;i+=3)for(let j=-2;j<=2;j++){const q=v+i-Math.round(j/2);Math.abs(j)<(i<5?2:
3)&&rect(d,u+j-Math.round(sw*i/n),q,1,1,GOLD[1])}part(d,l=>rect(l,u-2,v-1,5,3),BLUE,{tidy:!1})}},NECKS.bandana={draw:(d,P)=>{const{q}=ringAt(P),s=P.face<-.4?-1:1;part(d,l=>{poly(l,
[q(-6,-1.6),q(6,-1.6),q(6,1.6),q(-6,1.6)]),poly(l,[q(-6*s,0),q(4*s,0),q(-3*s,8)])},REDS,{tidy:!1});for(const[i,j]of[[-4,0],[0,0],[4,0],[-3,4],[-1,3]]){const[x,y]=q(i*s,j);rect(d,Math.
round(x),Math.round(y),1,1,WHITE)}}},NECKS.pompoms={draw:(d,P)=>{const r=ringAt(P),{q}=r;ribbon(d,P,CREAM,.5),[ROSE,GOLD,TEAL,["#5a3fa8","#8b62e0","#b496f5"]].forEach((c,i)=>{const[
x,y]=q((r.front?-6:-5.4)+i*4,r.front?1:.6+2*arc(i/3)),u=Math.round(x),v=Math.round(y);part(d,l=>{rect(l,u-1,v-2,3,5),rect(l,u-2,v-1,5,3)},c,{tidy:!1})})}},SUITS.rocker={nomop:1,bare:1,
c:[null,null,null,null],on:(d,P,X)=>{const L=["#0f0d16","#1d1a28","#2f2a3d","#6a6284"],[WO]=X.C,n=ringAt(P,.5);dye(d,X.shape,WO,(x,y)=>x<45&&(x>34||y>n.y)?L:null),X.body(()=>{for(const[
x,y]of[[33,37],[36,37],[39,37]])rect(d,x,y,1,1,WHITE);line(d,29,40,32,46,SILVER[2]),rect(d,37,42,5,1,SILVER[1])}),ribbon(d,P,["#17131f","#2b2637","#6a6284"],2.4)},hat:(d,P,S,side,X)=>{
const w=Math.round(P.wx),y=Math.round(P.wy);form(d,l=>puffs(l,(side?[[31,21,3],[27,19,3.6],[22.6,17.6,4],[18.6,18,3.4],[16.8,21,2]]:[[21,20,3],[25,17.6,4],[30,17.4,4],[33,20,3]]).map(
([a,b,r])=>[side?X(a)+w:a+w,b+y,r])),S.C[0],{k:1.6})}};const four4=(a,b,c,e)=>[a,b,c,e],WHITEWOOL=["#a3aed0","#cfd8ee","#f7f9ff","#ffffff"],cloth=(d,X,C,fn,low2=47,a=30,b=50)=>X.body(
()=>{const[p,q,r,s,u,v]=M,D=p*s-q*r,lies=X.P.lie>.5?Math.min(low2,46):low2;flat(d,C,l=>{for(let i=0;i<l.length;i++){const m=i%104-16-u,n=(i/104|0)-20-v,x=(s*m-r*n)/D,y=(p*n-q*m)/D,
k=Math.min(x-a,b-x);k>-1.5&&y>32&&y<lies+.5-(k<.5?1:0)&&(X.shape[i]||y>40)&&(l[i]=1)}}),fn?.()}),eyeOn=(d,x,y)=>{rect(d,x,y,3,3,INK)};SUITS.pinata={smooth:1,c:[["#a81b5c","#d8387f",
"#ff6fa8","#ffc0dc"],null,null,["#a81b5c","#d8387f","#ff6fa8","#ffc0dc"]],down:["#a81b5c","#d8387f","#ff6fa8","#ffc0dc"],bands:[["#a81b5c","#d8387f","#ff6fa8","#ffc0dc"],["#b5701a",
"#e09a26","#ffd14d","#fff0a8"],["#176a78","#2391a0","#45cbd0","#b6f3ee"],["#5a3fa8","#7a52d0","#a27bf0","#d6c4ff"],["#2c7a4b","#38985a","#5fd183","#c0f7cf"]],on:(d,P,X)=>X.body(()=>dye(
d,X.shape,X.C[0],(x,y)=>SUITS.pinata.bands[(Math.floor((y+(Math.floor(x)%2?.5:0))/2.6)+50)%5])),mop:(x,y)=>SUITS.pinata.bands[(Math.floor((y+(Math.floor(x)%2?.5:0))/2.6)+50)%5],tailc:[
"#5a3fa8","#7a52d0","#a27bf0","#d6c4ff"],hat:(d,P,S,side,X)=>{const y=ontop(P,4);part(d,l=>ell(l,X(26),15+y,2.4,2.4),GOLD,{tidy:!1}),rect(d,X(26),15+y,1,1,INK)}},SUITS.shorn={smooth:1,
nomop:1,bare:1,c:[["#c9977a","#e6bb9d","#ffdcc2","#fff0e2"],null,null,["#a98a72","#d8bb9d","#f9e6cd","#fffaf0"]],tailc:RUST,down:RUST,on:(d,P,X)=>X.body(()=>{for(const[x,y]of[[33,39],
[40,43],[46,39],[30,45]])rect(d,x,y,2,1,"#e6bb9d")}),hat:(d,P,S,side,X)=>{const y=Math.round(P.wy);form(d,l=>puffs(l,side?[[X(24),20+y,2],[X(27),18.6+y,2.6],[X(30),20+y,2]]:[[24,20+
y,2],[26.5,18.6+y,2.6],[29,20+y,2]]),RUST,{k:1.2})}},SUITS.rug={c:[["#5d1420","#8c1f30","#c0344a","#f08a8a"],null,null,["#5d1420","#8c1f30","#c0344a","#f08a8a"]],smooth:1,on:(d,P,X)=>{
cloth(d,X,NAVY,()=>{for(let x=31;x<50;x+=3)rect(d,x,38,1,1,GOLD[1]),rect(d,x,45,1,1,GOLD[1]);for(const x of[34,40,46])rect(d,x-1,41,3,1,REDS[2]),rect(d,x,40,1,3,REDS[2]),rect(d,x,41,
1,1,WHITE)}),X.body(()=>{for(let x=29;x<52;x+=2)rect(d,x,48,1,2,GOLD[2])})},hat:(d,P,S,side,X)=>{const y=P.lift>=.7?-2:Math.round(P.wy);if(P.lift<.7&&P.bow<.5)for(let x=19;x<33;x+=
2)rect(d,X(x),28+y,1,2,GOLD[2]);rect(d,side?Math.min(X(21),X(31)):21,19+y,11,1,GOLD[1])}},SUITS.sheep={c:[WHITEWOOL,["#1d1a28","#302c40","#4b4661","#7a7494"],["#262233","#3a354d","\
#55506e","#8580a0"],["#1d1a28","#302c40","#4b4661","#7a7494"]],down:WHITEWOOL,over:(d,P,X)=>{const[x,y]=ringAt(P).q(5,0);X.body(()=>{}),rect(d,Math.round(x),Math.round(y)-1,1,5,"#8\
a87a8"),rect(d,Math.round(x)-1,Math.round(y)+3,2,1,GOLD[1])},inner:"#ff9fb0"},SUITS.disco={smooth:1,c:[["#4a4f73","#7f86b3","#b9c3e6","#ffffff"],null,null,["#4a4f73","#7f86b3","#b9\
c3e6","#ffffff"]],tile:(x,y)=>{const i=Math.floor(x/3),j=Math.floor(y/3),n=(i*7+j*5+(LOOK.f>>2||0))%11;return Math.floor(x)%3===0||Math.floor(y)%3===0?["#3a3f60","#5b628c","#8088b4",
"#b9c3e6"]:n===0?["#ffffff","#ffffff","#ffffff","#ffffff"]:n===3?["#a8517a","#d57aa2","#ff9fd0","#ffffff"]:n===6?["#176a78","#2aa3ad","#8be0da","#ffffff"]:null},on:(d,P,X)=>X.body(
()=>dye(d,X.shape,X.C[0],SUITS.disco.tile)),mop:(x,y)=>SUITS.disco.tile(x,y),hat:(d,P,S,side,X)=>onTop.shades(d,P,S,side,X)};const cupidWing=(d,P,X,far2)=>Math.abs(P.rot)<2&&X.body(
()=>{const u=.1*Math.sin((P.f||0)/5),o=far2?-5:0,C=far2?["#8f9cc4","#c3cde6","#dde5f5"]:["#a9b6da","#f4f7ff","#ffffff"],F=[[-1.3,15,2],[-1.02,17.4,2.1],[-.74,17,2],[-.44,14.4,1.9],
[-.12,11,1.8]].map(([a,n,r])=>[[38+o+Math.cos(a-u)*n,38+Math.sin(a-u)*n],r]);part(d,l=>{for(const[t,r]of F)bar(l,[38+o,37],t,2.4,r),ell(l,t[0],t[1],r,r);ell(l,40.4+o,35,4.4,4)},C,{
tidy:!1});for(let i=0;i<4;i++){const[x,y]=[(F[i][0][0]+F[i+1][0][0])/2,(F[i][0][1]+F[i+1][0][1])/2],t=.46;line(d,38+o+(x-38-o)*t,37+(y-37)*t,x,y,C[0])}});SUITS.cupid={out:1,c:[["#c\
9789b","#f0a5c0","#ffcfde","#fff3f7"],null,null,["#c9789b","#f0a5c0","#ffcfde","#fff3f7"]],back:(d,P,X)=>cupidWing(d,P,X,1),on:(d,P,X)=>X.body(()=>{dye(d,X.shape,X.C[0],(x,y)=>{const k=x-
27-(y-35)*.9;return y>34&&k>-2&&k<2?REDS.slice(0,1).concat(REDS):null})}),over:(d,P,X)=>{cupidWing(d,P,X,0),X.body(()=>part(d,l=>heart(l,31,41,1,1),REDS,{tidy:!1}))},hat:(d,P,S,side,X)=>{
const y=TOPY+Math.round(P.lift>=.7?-2:P.wy);hatArt(d,[["..y...y.......y...y..",".yyy.yyy.r.r.yyy.yyy.","yhyyyhyyrprrryyhyyyhY","YyyYyyyYrrrrrYyyyYyyY",".YYYYYYYYrrrYYYYYYYY.","....\
......r.........."],10,HP,5],26,y,P.face<0)},inner:"#ff9fb8"},SUITS.egg={smooth:1,out:1,notail:1,c:[["#c98fae","#efb9d0","#ffe1ec","#ffffff"],null,null,null],over:(d,P,X)=>X.body(()=>{
part(d,l=>{ell(l,39,41.6,15,9.6)},["#7fb7d6","#aee0f5","#e2f7ff"]);for(let i=0;i<15;i++)rect(d,25+i*2,40+i%2,2,1,ROSE[1]),i>1&&i<13&&rect(d,25+i*2,46-i%2,2,1,GOLD[1]);for(let i=0;i<
6;i++)ell(d,29+i*4,43.4,1,1,"#8b62e0");for(let i=0;i<5;i++)poly(d,[[28+i*4,33.8],[32+i*4,33.8],[30+i*4,36.2]],["#7fb7d6","#aee0f5"][i%2])}),hat:(d,P,S,side,X)=>{const y=P.lift>=.7?
-3:Math.round(P.wy);part(d,l=>{for(let i=0;i<19;i++){const h=Math.round(9*Math.sqrt(1-((i-9)/10)**2));rect(l,X(26)-9+i,20+y-h,1,h+(i%4<2?1:2))}},["#7fb7d6","#aee0f5","#e2f7ff"],{tidy:!1});
for(let i=0;i<8;i++)rect(d,X(26)-8+i*2+(i>3?1:0),17+y+i%2,2,1,ROSE[1]);for(const i of[-4,0,4])rect(d,X(26)+i,14+y,1,2,"#8b62e0")}};const SHEET=["#a9a7c9","#d3d2e8","#f7f7ff","#ffff\
ff"];SUITS.ghost={smooth:1,notail:1,c:[SHEET,SHEET,null,SHEET],shape:(l,P,X)=>X.body(()=>poly(l,[[24,40],[51,38],[52,51],[23,51]])),noears:0,inner:"#d3d2e8",on:(d,P,X)=>X.body(()=>{
if(eyeOn(d,39,40),eyeOn(d,45,40),P.lie<.5)for(let x=25;x<51;x+=5)rect(d,x,51,3,1,SHEET[1]);rect(d,32,44,1,6,SHEET[1]),rect(d,48,44,1,6,SHEET[1])})},SUITS.tree={c:[["#0f4a35","#1b6d\
4a","#2f9a63","#7fd69b"],null,null,["#0f4a35","#1b6d4a","#2f9a63","#7fd69b"]],on:(d,P,X)=>X.body(()=>{for(let i=0;i<=24;i++)rect(d,27+i,38+Math.round(3*arc(i/24)),1,1,GOLD[1]);for(const[
x,y,c]of[[31,44,1],[37,45,0],[43,44,2],[48,41,1],[34,38,2],[45,38,0]])part(d,l=>ell(l,x,y,1.7,1.7),[REDS,BLUE,GOLD][c],{tidy:!1})}),hat:(d,P,S,side,X)=>{const y=ontop(P,6);inked(d,
X(26)-4,13+y,["....y....","...yhy...","yyyhhhyyy",".yyhhyyy.","..yyyyy..",".yy...yy."],HP);for(const[x,v,c]of[[21,22,REDS[1]],[30,23,GOLD[1]]])P.lift<.7&&ell(d,X(x),v+y,1,1,c)}},SUITS.
snowman={smooth:1,out:1,c:[WHITEWOOL,WHITEWOOL,WHITEWOOL,WHITEWOOL],notail:0,on:(d,P,X)=>X.body(()=>{for(const x of[32,38,44])ell(d,x,41,1.2,1.2,INK)}),over:(d,P,X)=>NECKS.bandana.
draw(d,P,X),chin:(d,P,S,side,X)=>{P.bow>.5||(side?flat(d,["#c9601a","#f58a35","#ffb668"],l=>poly(l,[[X(16),28.6],[X(16),31.6],[X(8.6),30.4]])):ell(d,26.5,31,1.6,1.6,"#f58a35"))},hat:(d,P,S,side,X)=>{
const y=TOPY+Math.round(P.lift>=.7?-2:P.wy);hatArt(d,HATS.tophat,26,y,P.face<0)}};const beeWing=(d,P,X,far2)=>Math.abs(P.rot)<2&&X.body(()=>{const buzz=P.dy||(P.f||0)%4<2?1:0,C=far2?
["#7fa3cc","#a9cbe8","#c9e2f5"]:["#8fb8e0","#cfeafc","#f4fcff"],o=far2?-4:0,wing=(x,y,a,n,r)=>{const[u,v]=[Math.cos(a),Math.sin(a)],at2=(i,j)=>[x+u*i-v*j,y+v*i+u*j];part(d,l=>poly(
l,[at2(0,-.8),at2(n*.45,-r*.8),at2(n*.8,-r),at2(n,-r*.4),at2(n*1.04,r*.3),at2(n*.8,r),at2(n*.4,r*.7),at2(0,.8)]),C,{tidy:!1});for(const j of[-.35,.4]){const p=at2(n*.3,0),q=at2(n*.82,
r*j);line(d,p[0],p[1],q[0],q[1],C[0])}},t=buzz*.16;wing(38+o,37,-.55-t,13,3),wing(37+o,37,-1.1-t,17,4.2)});SUITS.bee={smooth:1,c:[["#b5701a","#e09a26","#ffcf3d","#fff0a8"],null,null,
["#1d1a28","#302c40","#4b4661","#7a7494"]],tailc:["#1d1a28","#302c40","#4b4661","#7a7494"],on:(d,P,X)=>X.body(()=>dye(d,X.shape,X.C[0],(x,y)=>x>29&&Math.floor(x/4)%2?["#17131f","#2\
6222f","#3a354d","#6d6785"]:null)),back:(d,P,X)=>beeWing(d,P,X,1),over:(d,P,X)=>beeWing(d,P,X,0),hat:(d,P,S,side,X)=>{const y=ontop(P,5)+1;for(const m of[-1,1])line(d,X(26)+m*2,17+
y,X(26)+m*4,11+y,INK),rect(d,X(26)+m*4-1,9+y,3,3,INK),rect(d,X(26)+m*4-1,9+y,2,1,"#6d6785")}},SUITS.icecream={smooth:1,c:[["#c4668a","#e892b2","#ffc2d8","#fff0f6"],["#a8692c","#cf9\
147","#f0bd72","#ffe2ae"],null,["#a8692c","#cf9147","#f0bd72","#ffe2ae"]],on:(d,P,X)=>X.body(()=>{[[29,38],[34,43],[38,38],[42,45],[46,40],[31,46],[39,42],[49,44]].forEach(([x,y],i)=>rect(
d,x,y,i%2?1:3,i%2?2:1,["#45cbd0","#ffd14d","#8b62e0","#ffffff"][i%4]))}),boots:0,hat:(d,P,S,side,X)=>{const y=ontop(P,4);if(part(d,l=>ell(l,X(26),15.4+y,2.8,2.8),REDS,{tidy:!1}),rect(
d,X(26)-1,14+y,1,1,WHITE),line(d,X(26),12+y,X(26)+2,9+y,GREEN[0]),P.lift<.7)for(const[x,v,i]of[[20,23,0],[25,21,1],[30,24,2]])rect(d,X(x),v+y,2,1,["#45cbd0","#ffd14d","#8b62e0"][i])}},
SUITS.toadstool={smooth:1,noears:1,c:[["#b99e7a","#dcc7a2","#fbf0d9","#ffffff"],null,null,null],on:(d,P,X)=>X.body(()=>{for(let i=0;i<12;i++)rect(d,26+i*2.2,47-i%3,1,2,"#7ccf58")}),
hat:(d,P,S,side,X)=>{const y=Math.abs(P.rot)>2?7:(P.lift>=.7?-3:Math.round(P.wy))+(P.bow>.5?3:0),c=X(26);part(d,l=>{for(let i=-12;i<=12;i++){const h=Math.round(12*Math.sqrt(1-(i/13)**
2)),e=Math.abs(i)>9?1:0;rect(l,c+i,23+y-h-e,1,h+1)}},REDS,{tidy:!1}),rect(d,c-9,23+y,19,1,"#dcc7a2");for(const[x,v,r]of[[-7,18,2.2],[0,14,2.2],[6,18,2.2]])ell(d,c+x,v+y,r,r,WHITE)}},
SUITS.astro={smooth:1,noears:1,c:[["#8d93ad","#c3c8da","#f0f2fa","#ffffff"],["#8d93ad","#c3c8da","#f0f2fa","#ffffff"],SNOUT,null],boots:["#8d93ad","#c3c8da","#f0f2fa"],notail:0,on:(d,P,X)=>{
X.body(()=>{flat(d,GREY,l=>rect(l,38,30,11,8)),rect(d,40,32,3,2,REDS[1]),rect(d,44,32,3,2,BLUE[1]),flat(d,["#33479c","#5b7be0","#a9bdf5"],l=>rect(l,30,40,5,4)),rect(d,31,41,1,1,"#8\
dffb0"),rect(d,33,41,1,1,REDS[1]),rect(d,40,42,6,1,REDS[1])}),ribbon(d,P,SILVER)},mop:()=>RUST,hat:(d,P,S,side,X)=>{const b=P.bow>.5,c=side&&!b?X(23):26,y=b?25:27,r=b?11:13;for(let j=-r;j<=
r;j++)for(let i=-r;i<=r;i++){const q=Math.hypot(i,j);q<=r&&q>r-1.4&&rect(d,c+i,y+j,1,1,"#dff0ff"),q<=r+1&&q>r&&rect(d,c+i,y+j,1,1,INK)}curve(d,[[c-9,y-4],[c-8,y-8],[c-6,y-9],[c-3,y-
10]],1.6,1.6,WHITE)}};const CORN=["#b8791a","#ffc83a","#ffeb9c"],NIGHT4=["#14203f","#21407c","#3566bd","#7ea6ee"];SUITS.super={smooth:1,mop:()=>RUST,c:[NIGHT4,null,null,null],boots:CORN,
legs:NIGHT4,tailc:RUST,on:(d,P,X)=>{X.body(()=>{dye(d,X.shape,X.C[0],(x,y)=>{const v=(y-33)/15,k=x-30.4-13*v*v-3*v;return v<0?null:k>-1.8&&k<1.6?["#8a5a12","#b8791a","#ffc83a","#ff\
eb9c"]:k>-2.8&&k<2.8?["#0e1730","#14203f","#21407c","#3566bd"]:null}),art(d,31,36,["..kkk..",".krrrk.","krkrkrk","krrkrrk","krkrkrk",".krrrk.","..kkk.."],{k:"#0e1730",r:"#f0404c"})})},
hat:(d,P,S,side,X)=>{if(P.bow>.5)return;const y=P.lift>=.7?0:Math.round(P.wy),R=(a,b,w,h,c)=>rect(d,side&&P.face<0?53-a-w+1:a,b+y,w,h,c),wool=d.map(c=>c===NIGHT4[1]?1:null);if(curls(
d,wool,[[X(24),20]],RUST[1]),part(d,l=>poly(l,(side?[[15.4,24.6],[17.6,22.6],[24,22.4],[31,23.4],[31,26.6],[26,28.4],[21,29.4],[17.4,29],[15.4,27.4]]:[[17.4,24.6],[20,22.8],[26.5,22.2],
[33,22.8],[35.6,24.6],[35.6,27],[33,28.8],[26.5,29.4],[20,28.8],[17.4,27]]).map(([x,v])=>[side?X(x):x,v+y])),CORN,{tidy:!1}),side?(R(16,25,11,3,"#5a0f1c"),R(16,25,10,2,"#e8202c"),R(
17,25,4,1,"#ffb0a0"),R(28,23,6,6,INK),R(29,24,4,4,CORN[1]),R(29,24,4,1,CORN[2]),R(30,25,2,2,CORN[0])):(R(19,25,16,3,"#5a0f1c"),R(19,25,16,2,"#e8202c"),R(21,25,5,1,"#ffb0a0")),P.lift<
.7)for(const[a,h]of side?[[20,2],[21,3],[26,2],[27,1]]:[[22,2],[23,3],[29,3],[30,2]])R(a,21,1,h,RUST[2]);if(P.lift>=.7&&side){const x=X(14);for(let i=0;i<44;i++){const q=P.face<0?x+
i:x-i;rect(d,q,24,1,4,"#e8202c"),rect(d,q,25,1,2,"#ffd0c0")}}}},SUITS.postie={out:1,on:(d,P,X)=>{cloth(d,X,["#22306e","#33479c","#6b82d6"],()=>{rect(d,30,45,21,1,POST.y)},46),X.body(
()=>satchel(d,36,38,11,9)),ribbon(d,P,["#22306e","#33479c","#6b82d6"],2)},hat:(d,P,S,side,X)=>{const y=TOPY+Math.round(P.lift>=.7?-2:P.wy);hatArt(d,[side?[".....bbbbbbbbb.......","\
..bbhhbbbbbbbbbbb....",".bhhhbbbbbbbbbbbbbbs.",".bhhbbbybbbbbbbbbbss.","..bbbbyyybbbbbbbbss..","...bbbbybbbbbbbbss...","...rrrrrrrrrrrrrqq...","...rrrrrrrrrrrrrqq...",".kkkkkkkkk..\
.........","kkkkkkkk............."]:["......bbbbbbb......","...bbhhbbbbbbbbb...",".bbhhbbbbbbbbbbbbs.",".bhhbbbbbybbbbbbss.","..bbbbbbyyybbbbss..","...bbbbbbybbbbss...","..rrrrrrrr\
rrrrrqq..","..rrrrrrrrrrrrrqq..","..kkkkkkkkkkkkkkk..","....kkkkkkkkkkk...."],side?11:9,POST,4],26,y,P.face<0)}};{const RED4=["#7d1120","#a81b2c","#d62f3f","#f0616a"],BEAR=["#0d0b1\
2","#1a1722","#2e293c","#5b5470"],PANT=["#141828","#222944","#3a4674","#5a68a0"],SHOE=["#0d0b12","#1f1b28","#4b4658"],AZ=["#1c3a8c","#2f5fc8","#6f9af0"],pf=(d,C,list,k=1.6)=>form(d,
l=>puffs(l,list),C,{k});Object.assign(SUITS,{court:{smooth:1,nomop:1,noears:1,c:[RED4,null,null,null],legs:PANT,boots:SHOE,tailc:RUST,shape:(l,P,X)=>{P.lie<.5&&X.body(()=>poly(l,[[
27,44],[50,44],[52,48.6],[27,48.6]]))},on:(d,P,X)=>{const li=P.lie>.5,W2="#c9cbe6";X.body(()=>{line(d,44,38,43,45,RED4[1]),part(d,l=>poly(l,li?[[45,47],[51,45],[51,50],[44,50]]:[[46,
46.6],[51,45.6],[52,49],[44,49]]),[W2,WHITE,WHITE],{tidy:!1,n:1}),rect(d,49,47,1,1,GOLD[1]);for(let x=25;x<51;x++)rect(d,x,44,1,1,WHITE),rect(d,x,45,1,1,W2),rect(d,x,46,1,1,RED4[0])});
const{q}=ringAt(P,.62),[a,b]=q(4,2);X.body(()=>{});for(const[k,c]of[[0,WHITE],[1,WHITE],[2,W2]])line(d,a+k,b,40+k,44+P.by,c);line(d,a+3,b,43,44+P.by,RED4[0]);for(let k=0;k<3;k++){const[
x,y]=q((ringAt(P).front?-1.6:-3.4)-k*.4,3+k*2.6);rect(d,x,y,2,1,GOLD[1]),rect(d,x,y,1,1,GOLD[2]),rect(d,x+2,y,2,1,RED4[1])}X.body(()=>{part(d,l=>rect(l,36,44,3,3),GOLD,{tidy:!1}),rect(
d,37,45,1,1,GOLD[0])})},over:(d,P,X)=>{const{q}=ringAt(P,.62);part(d,l=>poly(l,[q(-6,-1.6),q(6,-1.6),q(6.2,1.6),q(-6.2,1.6)]),AZ,{tidy:!1});for(const i of[-5,-3,-1,1,3,5]){const[x,
y]=q(i,1);rect(d,x,y,1,1,GOLD[1])}X.body(()=>{for(let i=0;i<8;i++)rect(d,32+i,39,1,2+i%2,i%2?GOLD[0]:GOLD[1]);part(d,l=>{ell(l,35.6,37.4,4.4,1.9)},GOLD,{tidy:!1}),rect(d,33,37,4,1,
GOLD[0])})},hat:(d,P,S,side,X)=>{const up=P.lift>=.7,y=(up?-5:Math.round(P.wy))+1,b=P.bow>.5,z=b?5:0,x0=side?25.6:26.5,flip2=side&&P.face<0?-1:1,U=a=>side?X(a):a,sq=clamp((Math.abs(
P.rot||0)-1.6)/1.2,0,1)*.62,V=c=>c+y+z*(1-(c-8)/20)+(27-c)*sq,L=[[x0,14,7.4],[x0,21,7.2],[x0,9.6,5.6]];for(let i=0;i<9;i++){const a=i/8*Math.PI;L.push([x0-6.6*Math.cos(a),11.4-6.4*
Math.sin(a),2.5])}for(const v of[13,16,19,22])for(const m of[-1,1])L.push([x0+m*(7-(v>20?.8:0)+v%2*.9),v,1.9]);for(let i=-3;i<=3;i++)L.push([x0+i*2.2,25+(i%2?.9:0),1.7]);const s=pf(
d,BEAR,L.map(([a,c,r])=>[U(a),V(c),r]),1.4),t=layer();for(const[a,c,n]of[[-3,7,3],[1,6,2],[4,9,3],[-5,11,4],[-1,11,3],[2,13,4],[-3,16,3],[5,15,3],[0,18,4],[-5,19,3],[3,20,3],[-2,22,
3],[5,21,2],[1,24,2],[-6,15,2]]){const e2=a<0?-1:1;for(let k=0;k<n;k++){const[p,q]=[U(x0+a)+(k===n-1?e2*flip2:0),V(c)+k];rect(t,p,q,1,1,a<1?"#4f4866":"#3f3852"),rect(t,p+1,q+1,1,1,
BEAR[0])}}for(let i=0;i<s.length;i++)s[i]&&t[i]&&s[i-2]&&s[i+2]&&s[i-104]&&s[i+104]&&(d[i]=t[i]);if(!b)if(side){const c=[[31.4,28],[29.4,32.4],[25.4,35.6],[22,36.6]];for(let i=0;i<
3;i++)line(d,X(c[i][0]),c[i][1],X(c[i+1][0]),c[i+1][1],GOLD[0],1);for(let k=0;k<=6;k++){const u=k/2,i=Math.min(2,Math.floor(u)),v=u-i;rect(d,X(lerp(c[i][0],c[i+1][0],v)),lerp(c[i][1],
c[i+1][1],v),1,1,GOLD[2])}}else for(const m of[-1,1]){const c=[[7.4,28],[6.2,34],[2,37.4]];for(let i=0;i<2;i++)line(d,26.5+m*c[i][0],c[i][1],26.5+m*c[i+1][0],c[i+1][1],GOLD[0]);for(const[
u,v]of[[7.4,28],[6.8,31],[6.2,34],[4.2,36]])rect(d,26.5+m*u,v,1,1,GOLD[2])}const px=side?X(33):34,e=side&&P.face<0?-1:1;part(d,l=>blob(l,[[px,V(6)],[px+1.6*e,V(9)],[px+1.4*e,V(15)],
[px,V(17)],[px-1.2*e,V(15)],[px-1.2*e,V(9)]]),["#a81b2c","#e23b4a","#ff8a8f"],{tidy:!1}),part(d,l=>rect(l,px-1,V(17),3,2),GOLD,{tidy:!1})}}})}const A={},back=p=>Object.fromEntries(
Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{A[id]={group,
name,len:48,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",foot=(k,v,n,lift)=>{k=(k%n+n)%n;const h=n/2;return k<h?[v*(k-h/2),0]:[v*(h/2-(k-h)),-lift*arc((k-
h)/h)]},feet=(...l)=>{const o={};return l.forEach(([x,y],i)=>{o[`l${i+1}x`]=x,o[`l${i+1}y`]=y}),o},step=(f,v,n,lift)=>{const a=foot(f,v,n,lift),b=foot(f+n/2,v,n,lift);return feet(a,
b,a,b)},breathe=f=>({sq:wave(f,2)>.3?1:0}),pose=(a,k)=>Object.fromEntries(Object.entries(a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;for(;i<k.length-
2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],u=b>a?ramp(f,a,b):1,o={},turns=(p.face??1)*(q.face??1)<0;for(const n of new Set([...Object.keys(p),...Object.keys(q)]))o[n]=
n in REST?lerp(p[n]??REST[n],q[n]??REST[n],turns&&n==="face"?u:ease(u)):(u<.5?p:q)[n];return o},HEAVY={e1:.3,e2:.3,tail:1.1},trail=(part2,g,o,round)=>{const p=part2.pose(g,o),L=part2.
len;if(part2.quick)return p;const old=Array.from({length:6},(_,i)=>part2.pose(round?(g-6+i+L)%L:Math.max(0,g-6+i),o));for(const k in HEAVY){let v=old[0][k]||0;for(const q of[...old,
p])v+=clamp((q[k]||0)-v,-HEAVY[k],HEAVY[k]);(k in p||v)&&(p[k]=v)}return p},plus=(...p)=>{const o={};for(const q of p)for(const k in q)o[k]=typeof q[k]=="number"&&k in o&&k!=="face"?
o[k]+q[k]:q[k];return o},lines=(d,P,f)=>{const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[[-4,-8,[".#","#."]],[-8,-4,["##.","..#"]],[-10,1,["##"]],[-7,6,["..#","##."]]])art(d,x+i-n,
y+j,r,{"#":"#cfc8ff"})},says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-5,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),shout=(d,x0,y0,t,k,c="#ff\
d166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},honks=(f,...at2)=>+at2.
some(s=>f>=s-1&&f<s+9),pointer=(d,x,y)=>inked(d,x,y,["#","##","###","####","#####","######","#######","####","#.##","...##","...##"],{"#":WHITE}),climb=(d,x,half,fn,rate=1.25)=>{const at2=clamp(
x,half-16+1,88-half-2),down=Math.round(Math.abs(x-at2)*rate);if(!down)return fn(d,x);const t=layer();fn(t,at2),lower(d,t,down)},lower=(d,t,n=0)=>{const k=Math.round(n)*104,end=8008;
for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},sunk=(d,k,h,fn)=>{if(k<=.01)return;const t=layer();fn(t),lower(d,t,h*(1-k))},tossed=(f,a,b,p,q,h,fn)=>{if(f<a||f>=b)return;const t=(f-a+
.5)/(b-a);fn(Math.round(lerp(p[0],q[0],t)-5*arc(t)),Math.round(lerp(p[1],q[1],t)-h*arc(t)),t)},catches=(d,f,a,b,P,front,fn)=>tossed(f,a,b,[27,21],tip(P),9,(x,y,t)=>t>.42===front&&fn(
d,x,y)),tucks=(d,f,a,b,p,fn)=>tossed(f,a,b,p,[26,27],16,(x,y,t)=>{const l=layer();fn(l,x,y);const e=(t>.5?18:99)+20;for(let i=0;i<l.length;i++)l[i]&&i/104<e&&(d[i]=l[i])}),coat=o=>suitOf(
o||{})?.down||toneOf(o||{})[0],DOWN=(x,y=50,a=-10,m)=>({...reach(x,y,a),lean:-4,...m}),wag=(f,a,b,n=1)=>f>a&&f<b?f%4<2?n:-n:0,chew=f=>[1,1,0,-1,-1,0,0,0][(f>>1)%8],blow=(f,s)=>{const k=f-
s;return k<0||k>21?{}:k<8?{puff:1.2*go(k,0,5)}:{puff:0,wy:[-1,-2,-2,-1,-2,-1,0][k-8>>1]??0}},breath=(d,P,k,c="#cfc8ff")=>{const[x,y]=tip(P);for(const m of[0,4]){const q=k-m;q>=0&&q<
8&&rect(d,Math.round(x)-3+m/4,Math.round(y)-4-2*q,1,2,c)}},sees=k=>({lift:k>.6?2:k>.2?1:0,eye:"wide",e1:.3*k,e2:-.3*k}),spin=(f,a,b)=>f<a||f>b?1:f<a+3||f>b-3?0:-1,says2=(d,f,a,b,x,y,t,tail)=>{
const k=Math.min(ramp(f,a,a+5),1-ramp(f,b-5,b));k>0&&says(d,x,y,t,k,tail)};add("idle","Waiting","Stands there and chews",{len:240,pose:f=>{const n=f>=166&&f<172||f>=178&&f<184;return{
...breathe(f),chew:f<80?chew(f):0,...blow(f,84),e1:f>=120&&f<124?-.3:f>=124&&f<204?.1:0,e2:f>=120&&f<124?.4:f>=124&&f<204?-.1:0,face:f>=128&&f<152?0:1,...n?{hy:2,hx:-1,wy:f%6<3?1:0}:
f>=160&&f<190?{hx:-1}:{},tail:wag(f,213,230)}},fx:(d,f,P)=>breath(d,P,f-92)}),add("sway","Waiting","Wags his tail at nobody in particular",{len:96,pose:f=>({...breathe(f),face:spin(
f,8,40),tail:wag(f,48,78,2),by:f>46&&f<80?1:0,chew:f>48&&f<80?chew(f):0,e1:f%48>40?.3:0})}),add("stare","Waiting","Looks you straight in the eye, he thinks",{len:96,pose:f=>({...breathe(
f),face:f>8&&f<84?0:1,hx:f>12&&f<80?3:0,hy:2*bump(f,40,44,48,52)+2*bump(f,54,58,62,66),chew:f>14&&f<36?chew(f):0,e1:f>70&&f<74?.4:0})}),add("lamp","Waiting","Has a long talk with a\
 lamp",{len:144,intro:{len:18,pose:f=>({face:f>6?1:0,e1:-.2}),bg:(d,f)=>sunk(d,go(f,0,16),38,l=>ITEMS.lamp(l,6,55))},bg:(d,f)=>ITEMS.lamp(d,6,55,f>100&&f<132),pose:f=>{const t=f>10&&
f<44||f>74&&f<96;return{...breathe(f),hx:1,beak:t&&f%8<4?.5:0,hy:2*bump(f,58,62,64,68)+2*bump(f,100,104,108,112),chew:f>112?chew(f):0,tail:wag(f,100,118)}},fx:(d,f,P)=>{for(const[a,
b]of[[10,44],[74,96]])f>a&&f<b&&bubble(d,22,2,17,9,(x,y)=>{for(let i=0;i<3;i++)rect(d,x+4+i*4,y+4,2,2,(f>>2)%3===i?"#5b55a0":"#c9c3e4")},Math.min(ramp(f,a,a+5),1-ramp(f,b-5,b)),-1)}}),
add("shake","Small moments","Shakes himself, from the front to the back",{len:56,once:1,quick:1,pose:f=>{const k=bump(f,6,10,32,40),s=Math.sin(TAU*f/6),t=Math.sin(TAU*f/6-1),h=bump(
f,6,9,24,30);return{hx:2*s*h,ha:10*s*h,wx:-3*t*h,tail:2*t*bump(f,18,22,34,40),sq:k*s,by:k>.5?1:0,e1:.5*t*h,e2:.5*t*h,puff:f>44&&f<50?1:0}},fx:(d,f)=>{for(let i=0;i<10;i++){const k=f-
10-i*2;if(k<0||k>12)continue;const a=-Math.PI*hash(i),x=36+Math.cos(a)*(14+k),y=34+Math.sin(a)*(8+k)+k*k*.12;y<55&&rect(d,Math.round(x),Math.round(y),2,1,"#e8dfd2")}}}),add("yawn",
"Small moments","Yawns",{len:56,once:1,pose:f=>{const k=bump(f,6,16,34,44);return{hy:-2*k,ha:14*k,beak:k,sq:-Math.round(k),wy:k>.6?-1:0,e1:-.4*k,e2:.5*k,chew:f>44?chew(f):0}}}),add(
"sneeze","Small moments","Sneezes, and sees everything",{len:96,once:1,pose:f=>{const a=bump(f,4,16,18,20),b=bump(f,18,20,24,32),c=f>19&&f<70?f>21&&f<66?1:.4:0;return{ha:18*a-20*b,
hy:-2*a+6*b,hx:2*a-4*b,lean:-4*b,beak:a>.4?a:b,tail:b>.4?2:0,...c?{...sees(c),face:f>40&&f<58?0:1,lx:f>30&&f<36?-1:f>35&&f<40?1:0,hy:-2+6*b}:{},wy:f>69&&f<73?2:0,chew:f>78?chew(f):
0}},fx:(d,f)=>{const k=f-20;if(k>=0&&k<9)for(let i=0;i<9;i++)raw(d,12-k*(1+hash(i)*1.6),38+(hash(i+9)-.4)*k*2.4,"#d8f0ff")}}),add("bump","Small moments","Bumps into a pole, and beg\
s its pardon",{len:128,once:1,keep:1,bg:(d,f)=>{const k=go(f,0,14)*(1-go(f,112,127));sunk(d,k,38,l=>ITEMS.post(l,6+(f>34&&f<44?[1,-1,1,0,-1][f-34>>1]:0),55))},pose:f=>{const s=f>18&&
f<34,h=bump(f,32,34,36,42);return{...s?step(f-18,.6,16,2):{},dx:-5*go(f,18,33)+5*go(f,92,110),...f>92&&f<110?step(-f,.5,9,2):{},hx:2*h,wy:h>.5?-2:0,e1:h>.4?.5:0,hy:5*bump(f,58,66,76,
84),ha:-8*bump(f,58,66,76,84),beak:f>48&&f<58&&f%6<3?.4:0}},fx:(d,f)=>{const k=f-34;if(k>=0&&k<7)for(const[i,j]of[[-3,-5],[3,-6],[-5,1]])raw(d,11+i*(1+k*.2),28+j*(1+k*.2),WHITE);says2(
d,f,46,88,18,4,"PARDON",-1)}});const moth=(d,x,y,f,c="#e8dfd2")=>{x=Math.round(x),y=Math.round(y);const w=f%4<2;flat(d,["#a98f74",c,WHITE],l=>{w?(rect(l,x-3,y-3,3,3),rect(l,x+1,y-3,
3,3)):(rect(l,x-2,y-1,2,3),rect(l,x+1,y-1,2,3)),rect(l,x,y-1,1,3)})};add("moth","Small moments","Lets his moth out for a turn",{len:128,once:1,pose:f=>({...breathe(f),bulge:.8*bump(
f,4,8,12,16)+.8*bump(f,100,103,106,110),wx:f>6&&f<18?f%6<3?1:-1:0,wy:f>12&&f<17||f>98&&f<102?-1:0,e2:f>100&&f<106?.4:0,chew:f>26&&f<92?chew(f):0,ha:5*bump(f,40,50,84,94),hy:-bump(f,
40,50,84,94)}),fx:(d,f)=>{if(f<14||f>101)return;const t=(f-14)/87,a=TAU*t*2;moth(d,lerp(22,25+22*Math.sin(a),Math.min(1,t*6,(1-t)*6)),lerp(24,12+7*Math.sin(a*2),Math.min(1,t*6,(1-t)*
6)),f)}});const spitball=(d,x,y)=>{flat(d,["#6fae8f","#b9ecc8",WHITE],l=>rect(l,Math.round(x)-1,Math.round(y)-1,3,2))};add("spit","Small moments","Spits. Nobody was there",{len:72,
once:1,pose:f=>{const p=bump(f,4,18,22,24),s=bump(f,22,24,28,36);return{puff:1.6*p,ha:12*p-6*s,hx:2*p-3*s,e1:.5*p,e2:-.4*p,beak:.6*s,chew:f>48?chew(f):0,tail:s>.3?1:0}},fx:(d,f)=>{
const k=f-23;k>=0&&k<14&&spitball(d,12-k*1.7,34-7*arc(k/20)+k*k*.11),k>=14&&k<34&&rect(d,-14,55,k>28?3:5,1,"#b9ecc8")}}),add("flute","Small moments","Plays his pan pipes",{len:128,
item:"pipes",at:[12,55],intro:{len:12,pose:f=>glide(f,[0,reach(13,43,-4,{lean:-3})],[11,{hx:2,hy:1,ha:2}]),fx:(d,f,P)=>{const[x,y]=tip(P);ITEMS.pipes(d,Math.round(x)-1,Math.round(y)+
12)}},pose:f=>({hx:2-[0,2,1,3,2,0,1,0][(f>>3)%8],hy:1+(f%16<8?0:1),ha:2,puff:f%8<6?.5:0,tail:f%16<8?1:-1,by:f%16<3?1:0,l1y:f%16<4?-2:0,e1:.1}),fx:(d,f,P)=>{const n=[0,2,1,3,2,0,1,0][(f>>
3)%8],[x,y]=tip(P);ITEMS.pipes(d,Math.round(x+n)-1,Math.round(y)+12),notes(d,f,64,[[2,24,0,"#ffd166"],[8,20,22,"#b496f5"],[-3,28,43,"#8be0da"]])}}),add("lost","Small moments","Look\
s for his own tail, and greets it",{len:96,once:1,pose:f=>{const n=bump(f,40,45,47,52)+bump(f,56,61,63,68);return{...breathe(f),face:spin(f,8,82),hx:3*bump(f,10,20,70,80),hy:2*bump(
f,10,20,70,80)+3*n,tail:wag(f,48,74,2),e1:f>20&&f<38?.3:0}}}),ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0),add("story","Toys and hobbies","Reads a book by smell",{len:144,item:"tome",at:[
9,55],keep:1,intro:{len:18,pose:f=>({...DOWN(8-6*bump(f,2,12,13,18),48,-8),hx:DOWN(8,48,-8).hx+5-11*go(f,2,14)+(f>14,0),hy:12-4*bump(f,2,7,9,15)}),bg:(d,f)=>book(d,6,56,ramp(f,1,16),
0)},bg:(d,f)=>book(d,6,56,1,f),pose:f=>{const n=lerp(-6,5,ramp(f%24,3,18)),a=bump(f,88,94,106,112);return{...DOWN(8,48,-8),hx:DOWN(8,48,-8).hx+Math.round(n)*(1-a),hy:12-10*a+(f%4<2?
0:1)*(1-a),beak:f>96&&f<106?.5:0,e1:a>.5?-.3:0,wy:f>95&&f<98?-1:0,tail:wag(f,94,110)}}}),add("comb","Toys and hobbies","Combs his wool. The comb stays in",{len:128,once:1,item:"com\
b",at:[9,55],back:"gone",pose:f=>{const s=f>14&&f<58?Math.sin((f-14)*.42):0;return{...glide(f,[0,{}],[6,DOWN(10,50)],[16,{face:0,hy:0}],[128,{}]),face:f<10?1:f<70?0:spin(f,200,201),
ha:7*s,wx:-2*Math.round(s),hy:f<10?glide(f,[0,{}],[6,DOWN(10,50)],[10,{}]).hy:0,hx:f<10?glide(f,[0,{}],[6,DOWN(10,50)],[10,{}]).hx:0,bulge:.7*bump(f,92,98,104,114),chew:f>114?chew(
f):0,e1:f>60&&f<84&&f%8<4?.3:0}},held:(d,f,P)=>{if(f>5&&f<11){const[x,y]=tip(P);ITEMS.comb(d,x,y+3)}},onHead:(d,X,f)=>{if(f<17)return;const s=f<58?Math.sin((f-14)*.42):0,dn=f<58?0:
1,k=1-ramp(f,92,104);if(k>0){const t=layer();inFrame(26+4*s,17+dn+5*(1-k),.2*s,0,0,()=>ITEMS.comb(t,0,2));const cut=40;for(let i=0;i<t.length;i++)t[i]&&(k===1||(i/104|0)<cut)&&(d[i]=
t[i])}},fx:(d,f,P)=>{f<6&&ITEMS.comb(d,9,55);const[x,y]=tip(P);tossed(f,11,17,[x,y+3],[27,19],7,(u,v)=>ITEMS.comb(d,u,v))}}),add("clip","Toys and hobbies","Clips the wool up, and t\
akes it down again at once",{len:144,once:1,item:"clip",at:[9,55],pose:f=>{const up=f>26&&f<104,g=glide(f,[0,{}],[6,DOWN(10,50)],[16,{}],[122,{}],[134,DOWN(10,50)],[143,DOWN(10,50)]);
return{...g,...up?{lift:(f<29||f>101,1),eye:f<44?"calm":f<94?"wide":"shut",lx:f>54&&f<62?-1:f>61&&f<70?1:0}:{},face:f>18&&f<30||f>72&&f<92||f>100&&f<112?0:1,wx:f>18&&f<27||f>103&&f<
110?f%4<2?2:-2:0,wy:f>103&&f<107?2:0,e1:up&&f>44?.4:0,e2:up&&f>44?-.4:0,hy:up&&f>44&&f<96?-2:g.hy||0,beak:f>46&&f<60?.5:0}},held:(d,f,P)=>{if(f>5&&f<18||f>111&&f<134){const[x,y]=tip(
P);ITEMS.clip(d,x,y+3)}},onHead:(d,X,f)=>{f>23&&f<107&&ITEMS.clip(d,f>18&&f<30||f>72&&f<92||f>100?27:24,19)},fx:(d,f,P)=>{(f<6||f>133)&&ITEMS.clip(d,9,55);const[x,y]=tip(P);tossed(
f,18,24,[x,y+3],[27,19],8,(u,v)=>ITEMS.clip(d,u,v)),tossed(f,107,112,[27,19],[x,y+3],3,(u,v)=>ITEMS.clip(d,u,v)),f>44&&f<72&&lines(d,P,f)}});const beam=(d,x,y,a,n=34)=>{for(let i=0;i<
n;i++){const w=1+i*.26;for(let j=-w;j<=w;j++){const u=Math.round(x-i*Math.cos(a)),v=Math.round(y+j-i*Math.sin(a));(u+v)%2===0&&u>-14&&raw(d,u,v,"#ffe9a0")}}};add("torch","Toys and \
hobbies","Looks for the light with a torch",{len:128,item:"torch",at:[9,55],pose:f=>({...glide(f,[0,{}],[8,DOWN(10,50)],[20,{}],[44,{ha:16,hy:-1}],[72,{ha:-12,hy:3}],[92,{}],[106,{}],
[118,DOWN(10,50)],[128,{}]),face:f>92&&f<108?0:1,e1:f%32<6?.3:0,chew:0}),held:(d,f,P)=>{if(f<8||f>117)return;const[x,y]=tip(P),on=f>24&&f<104;if(Math.abs(P.face)<.5){if(on)for(const r of[
7,5])for(let i=0;i<20;i++)raw(d,x+r*Math.cos(i),y+3+r*Math.sin(i),"#ffe9a0");part(d,l=>ell(l,x,y+3,3,3),GOLD),on&&ell(d,x,y+3,1.6,1.6,WHITE);return}inFrame(x,y,P.ha*DEG,0,0,()=>ITEMS.
torch(d,-2,2)),on&&beam(d,x-9,y,P.ha*DEG)},fx:(d,f)=>{(f<8||f>117)&&ITEMS.torch(d,9,55)}});const STROKES=[[0,.28,-2,34,5,34],[.32,.6,-3,36,6,36],[.64,.8,1,38,1,42],[.84,1,-2,43,5,43]],
portrait=(d,x,y,k)=>STROKES.forEach(([a,b,u,v,p,q],i)=>{const t=ramp(k,a,b);t>0&&rect(d,x-2+u,y-55+v,i===2?2:1+Math.round((p-u)*t),i<2?2:i>2?1:1+Math.round((q-v)*t),i<2?REDS[1]:"#5\
b55a0")}),penAt=k=>{let l=STROKES[0];for(const s of STROKES){if(k<s[0]){const t=ease(ramp(k,l[1],s[0]));return[lerp(l[4],s[2],t)+2*arc(t),lerp(l[5],s[3],t)]}if(k<=s[1]){const t=ramp(
k,s[0],s[1]);return[lerp(s[2],s[4],t),lerp(s[3],s[5],t)]}l=s}return[l[4],l[5]]},stroke=k=>{const[x,y]=penAt(k);return reach(x+10.3,y-3.6,-4,{lean:-3})},brushIn=(d,x,y,front)=>inFrame(
x,y,front?1.45:1.2,0,0,()=>ITEMS.brush(d,0,front?14:11));add("paint","Toys and hobbies","Paints you. It is a lamp",{len:144,intro:{len:22,pose:f=>glide(f,[0,{}],[8,{ha:8,hy:-1}],[13,
{ha:4}],[21,{hx:3,hy:-1,ha:4}]),bg:(d,f,P)=>{sunk(d,go(f,0,12),30,l=>ITEMS.easel(l,2,55)),catches(d,f,6,13,P,!1,brushIn)},fx:(d,f,P)=>{catches(d,f,6,13,P,!0,brushIn),f>12&&brushIn(
d,...tip(P))}},bg:(d,f)=>{if(ITEMS.easel(d,2,55,(l,x,y)=>f<126&&portrait(l,x,y,ramp(f,6,100))),f>125){const g=f-126,l=layer();flat(l,CREAM,m=>rect(m,-6,31,16,14)),portrait(l,2,55,1),
lower(d,l,g*g*.11)}},pose:f=>f<106?{...glide(f,[0,{hx:3,hy:-1,ha:4}],[6,stroke(0)],[100,stroke(0)],[106,{hx:3,hy:-1,ha:4}]),...f>5&&f<101?stroke(ramp(f,6,100)):{}}:{...glide(f,[106,
{hx:3,hy:-1,ha:4}],[120,{hx:3,hy:-1,ha:4}],[124,reach(12,32,0)],[127,reach(11,32,0)],[134,{hx:3,hy:-1,ha:4}],[144,{hx:3,hy:-1,ha:4}]),face:f>108&&f<120?0:1,tail:wag(f,106,122)},held:(d,f,P)=>brushIn(
d,...tip(P),Math.abs(P.face)<.45)}),add("stars","Toys and hobbies","Looks at the stars, with the cap still on",{len:128,intro:{len:22,pose:f=>pose({hx:-5,hy:7,ha:8,lean:-3},go(f,12,
21)),bg:(d,f)=>sunk(d,go(f,0,12),24,l=>ITEMS.scope(l,4,55,.35))},bg:(d,f)=>ITEMS.scope(d,4,55,.35+.1*bump(f,40,52,76,88)),pose:f=>({...breathe(f),hx:-5,hy:7+bump(f,40,52,76,88),ha:8,
lean:-3,beak:f>58&&f<72?.4:0,tail:wag(f,58,76),e2:f>56&&f<60?-.3:0}),fx:(d,f)=>{says2(d,f,56,84,12,2,"OH",-1);for(const[x,y,t]of[[-6,6,0],[44,2,14],[60,12,30],[6,-4,22]]){const k=(f+
t)%32;k<12&&star(d,x,y,k>3&&k<9?1:0,"#fff3d6")}}}),add("darts","Toys and hobbies","Throws a dart, and hears that it landed",{len:96,once:1,item:"dart",at:[14,55],back:"gone",bg:(d,f)=>{
const k=go(f,0,10)*(1-go(f,80,95));sunk(d,k,26,l=>ITEMS.board(l,-6,55))},pose:f=>({...glide(f,[0,{}],[8,DOWN(15,50)],[22,{hx:3,ha:12}],[30,{hx:3,ha:14}],[34,{hx:-4,ha:-4}],[46,{}],
[96,{}]),hy:f>7&&f<9?15:glide(f,[0,{}],[8,DOWN(15,50)],[22,{hy:-1}],[96,{}]).hy,e1:f>46&&f<52?.5:0,face:f>58&&f<76?0:1,tail:wag(f,58,76),chew:f>78?chew(f):0}),held:(d,f,P)=>{if(f>7&&
f<33){const[x,y]=tip(P);ITEMS.dart(d,x-3,y+1)}},fx:(d,f)=>{f<8&&ITEMS.dart(d,14,55);const k=f-33;if(k>=0&&k<26){const t=ramp(k,0,12);k<12&&inFrame(lerp(10,26,t),lerp(32,-16,t),.9,0,
0,()=>ITEMS.dart(d,0,0))}f>47&&f<56&&shout(d,44,40,"BONK",Math.min(ramp(f,47,50),1-ramp(f,53,56)),"#fff3d6")}}),add("specs","Toys and hobbies","Puts his glasses on. Much better",{len:128,
once:1,item:"specs",at:[10,55],pose:f=>({...glide(f,[0,{}],[8,DOWN(11,50)],[18,{}],[108,{}],[118,DOWN(11,50)],[127,DOWN(11,50)]),face:f>14&&f<40||f>98&&f<110?0:f>60&&f<82?-1:f>57&&
f<85?0:1,wx:f>18&&f<24?f%4<2?1:-1:0,ha:f>88&&f<98?5:0,tail:wag(f,30,50)}),held:(d,f,P)=>{if(f>7&&f<17||f>105&&f<119){const[x,y]=tip(P);ITEMS.specs(d,x,y+5)}},onHead:(d,X,f,P)=>{if(!(f<
22||f>101))if(Math.abs(P.face)<.5)ITEMS.specs(d,26,28);else{const x=X(22);ITEMS.specs(d,x+(P.face<0,0),28)}},fx:(d,f,P)=>{(f<8||f>118)&&ITEMS.specs(d,10,55);const[x,y]=tip(P);tossed(
f,17,22,[x,y+5],[27,28],5,(u,v)=>ITEMS.specs(d,u,v)),tossed(f,102,106,[27,28],[x,y+5],1,(u,v)=>ITEMS.specs(d,u,v))}});const PHONES=(d,X,P,o)=>{const under=wears(o).some(k=>HATS[k]),
cup=(x,y,u,v)=>{flat(d,REDS,l=>ell(l,x,y,u,v)),ell(d,x,y,u*.4,v*.45,REDS[0])};if(Math.abs(P.face)<.5){under||flat(d,NAVY,l=>{for(let i=0;i<=13;i++)rect(l,20+i,18-Math.round(2.6*arc(
i/13)),1,2)});for(const m of[-1,1])cup(26.5+m*7.4,22,2.2,3.2)}else under||flat(d,NAVY,l=>{for(let i=0;i<=9;i++){const x=X(21.5+i);rect(l,Math.round(x),18-Math.round(2.4*arc(i/9)),1,
2)}}),cup(X(31),22,2.8,3.3)};add("tunes","Listening to music","Has his headphones on, over the wool",{len:64,pose:f=>{const s=Math.sin(TAU*f/32),b=f%8<3;return{hx:Math.round(-2*s),
hy:b?1:0,by:b?1:0,wx:Math.round(-s),tail:s>0?1:-1,l1y:f%16<4?-2:0,chew:0}},onHead:(d,X,f,P,o)=>PHONES(d,X,P,o),fx:(d,f)=>notes(d,f,64,[[8,14,0,"#ffd166"],[40,18,32,"#8be0da"]])}),add(
"nod","Listening to music","Sways, a little behind the beat",{len:64,pose:f=>{const s=Math.sin(TAU*(f-2)/32);return{hx:Math.round(-2*s),hy:(f+5)%8<3?1:0,wx:Math.round(-2*Math.sin(TAU*
(f-5)/32)),tail:s>0?1:-1,by:(f+6)%16<3?1:0}}}),add("mind","While you type","Keeps you company, facing roughly the right way",{len:160,pose:f=>({...breathe(f),face:f>70&&f<92?0:1,hy:3,
ha:-8,chew:f<48||f>100&&f<132?chew(f):0,e2:f>60&&f<64?.4:0,tail:wag(f,140,150)})}),add("types","While you type","Types along on nothing at all",{len:64,pose:f=>{const g=f%16;return{
hy:2,ha:-8,l1y:f<44&&g<4?-2:0,l1x:f<44&&g<4?-2:-1,l2y:f<44&&g>7&&g<12?-2:0,l2x:-1,wy:f%8<2?1:0,tail:wag(f,46,58)}}}),add("well","While you type","Nods. Whatever it was",{len:24,once:1,
pose:f=>({hy:3*bump(f,2,6,8,12)+2*bump(f,13,16,17,21),wy:f>5&&f<8?1:0,tail:wag(f,8,20)})}),ITEMS.fan=(d,x,y,a=0)=>{flat(d,GREY,l=>{rect(l,x-5,y-1,11,2),rect(l,x,y-5,2,4)}),part(d,l=>ell(
l,x+.5,y-13,7.4,7.4),SILVER),ell(d,x+.5,y-13,6,6,"#2b2637");for(let i=0;i<3;i++){const t=a+i*TAU/3;line(d,x+.5,y-13,x+.5+5*Math.cos(t),y-13+5*Math.sin(t),"#8be0da",2)}rect(d,x,y-14,
2,2,WHITE)},add("load","Loading a model","Warms up. The fan is there for a reason",{len:96,item:"fan",at:[4,55],bg:(d,f)=>ITEMS.fan(d,4,55,TAU*f/12),pose:f=>{const s=f%4<2;return{...breathe(
f),hx:2,wx:s?2:1,wy:f%6<2?-1:0,e1:s?-.3:-.1,e2:s?.5:.3,chew:0,ha:4+3*wave(f/2),tail:wag(f,70,90)}},onHead:(d,X,f)=>{const n=Math.min(6,Math.floor(f/13));for(let i=0;i<6;i++)rect(d,
X(20+i*2),24,1,2,i<n||i===n&&f%6<3?"#8dffb0":"#5a2612")},fx:(d,f)=>{steam(d,f,32,12,2,4);for(const[y,o]of[[36,0],[42,5],[47,10]]){const k=(f+o)%16;k<10&&rect(d,13+k,y,3,1,"#dcd8f0")}}});
const STUFF=["tome","ball","mug"];add("pack","Loading a model","Puts it all away under the wool",{len:120,keep:1,bg:(d,f)=>{STUFF.forEach((id,i)=>{const g=f-i*34;if(g<0||g>24)return;
const x=lerp(-24,9,go(g,0,10));g<16&&climb(d,x,8,(l,a)=>ITEMS[id](l,a,55),1.2)})},pose:f=>{const i=Math.floor(f/34),g=f%34;if(i>2)return{bulge:1.4*(1-go(f,110,119)),wx:f%6<3?1:-1,wy:-1,
puff:f<112?.8:0};const k=bump(g,10,15,20,27),b=.45*(i+go(g,15,22));return{...pose({hx:-17.5,hy:22,lean:-5},k),bow:k>.5?1:0,bulge:b+.5*bump(g,14,16,19,23),wx:g>22&&g<32?g%4<2?1:-1:0,
tail:k>.8?f%4<2?1:-1:0}}}),add("think","Thinking","Thinks. You can see it move",{len:96,pose:f=>({...breathe(f),hy:1,bulge:.5+.5*wave(f,1),wx:Math.round(2*wave(f,1.5)),e1:.2*wave(f,
2),e2:-.2*wave(f,2,.3),chew:chew(f)}),onHead:(d,X,f)=>{const a=TAU*f/48,x=25+5*Math.cos(a),y=23+2*Math.sin(a);if(Math.sin(a)>-.6){const c=coat(LOOK);ell(d,X(x),y+.4,2.6,2.4,c[1]),ell(
d,X(x),y-.4,2.2,2,c[2]),rect(d,X(x)-1,y-2,2,1,c[3])}},fx:(d,f)=>bubble(d,8,0,17,11,(x,y)=>{for(let i=0;i<3;i++){const u=Math.sin(TAU*(f/24-i/5))>.3?1:0;rect(d,x+4+i*4,y+5-u,2,2,"#5\
b55a0")}},1)}),add("pace","Thinking","Walks up and down, and counts the steps",{len:96,speed:.8,pose:f=>({...step(f,.8,16,3),hy:2+(f%8<2?1:0),by:f%8<2?1:0,hx:-1,ha:-6,wx:f%16<8?-1:
0,tail:f%16<8?0:-1,beak:f%8<2?.3:0})}),add("ponder","Thinking","Asks the house plant",{len:128,intro:{len:18,pose:()=>({}),bg:(d,f)=>sunk(d,go(f,0,16),28,l=>ITEMS.plant(l,5,55))},bg:(d,f)=>inFrame(
0,0,0,5,55,()=>ITEMS.plant(d,5,55)),pose:f=>{const n=[66,76].reduce((q,s)=>q+bump(f,s,s+3,s+4,s+8),0);return{...breathe(f),hx:-1,hy:3+3*n,ha:-4,beak:f>8&&f<26&&f%8<4?.5:0,e2:f>34&&
f<62?-.5:0,wy:0,chew:f>88&&f<120?chew(f):0,tail:wag(f,84,100)}},fx:(d,f)=>{if(bubble(d,20,4,11,11,(x,y)=>word(d,x+4,y+3,f<60?"?":"!","#5b55a0"),f<60?bump(f,8,12,40,46):bump(f,78,82,
104,110),-1),f>96&&f<112){const k=f-96;inFrame(-1+2*Math.sin(k/3),34+k*1.1,.8,0,0,()=>flat(d,["#2c7a4b","#46b06a","#8fe0a0"],l=>ell(l,0,0,2.4,1)))}}}),add("read","Using tools","Fin\
ds the way on a map, nose first",{len:112,item:"map",at:[5,55],bg:d=>ITEMS.map(d,5,55),pose:f=>{const x=keys(f,[0,14],[30,2],[40,9],[60,4],[70,10],[82,12],[112,14]),a=bump(f,72,80,
98,106);return{...DOWN(x,48,-8),hy:13-13*a+(f%4<2&&a<.3?1:0),hx:lerp(DOWN(x,48,-8).hx,0,a),lean:-4*(1-a),face:f>82&&f<98?-1:f>79&&f<101?0:1,e1:a>.5?.2:0}},fx:(d,f)=>bubble(d,44,12,
11,11,(x,y)=>word(d,x+5,y+3,"!","#5b55a0"),bump(f,82,86,96,100),-1)});const FINDS=[["shoe",0],["corn",1],["key",2]];add("dig","Using tools","Feels about for it under the wool",{len:160,
keep:1,pose:f=>{if(f>127)return{...glide(f,[128,{}],[134,DOWN(12,47)],[136,DOWN(12,47)],[142,{ha:8,hy:-2}],[150,{}],[160,{}]),wy:f>149&&f<152?1:0,bulge:bump(f,148,150,151,156),tail:wag(
f,140,156)};const i=Math.min(2,Math.floor(f/44)),g=f-i*44,dn=i<3?bump(g,0,7,20,27):0,st=g>5&&g<18;return{...pose({hx:-16.5,hy:22,lean:-5},dn),bow:dn>.5?1:0,bulge:2*bump(g,5,9,15,20),
wx:st?1.6*Math.sin(g*1.7):0,tail:st?f%4<2?1:-1:i===2?wag(f,116,136):0,e1:g>26&&g<32&&i<2?.4:0,chew:0,hy:22*dn,...i<2&&g>28&&g<38?{l1x:-9*bump(g,28,31,32,37),l1y:-5*bump(g,28,30,32,
37)}:{}}},held:(d,f,P)=>{if(f>134&&f<143){const[x,y]=tip(P);ITEMS[FINDS[2][0]](d,x-1,y+9)}},bg:(d,f,P)=>{FINDS.forEach(([id],i)=>{const g=f-i*44;if(g<12||g>66||i>1&&f>134)return;const t=layer(),
out=i<2?1-(1-ramp(g,31,44))**2:0,x=10-34*out;climb(t,x,8,(l,a)=>ITEMS[id](l,a,55),1.3);const cut=P.bow>.5?HANG+P.hy-1:-99;for(let q=Math.max(0,(Math.round(cut)+20)*104);q<t.length;q++)
t[q]&&(d[q]=t[q])})},fx:(d,f,P)=>{f>114&&f<130&&star(d,14,44,f%8<4?2:1,WHITE);const[x,y]=tip(P);tucks(d,f,143,150,[x-1,y+9],(l,u,v)=>ITEMS[FINDS[2][0]](l,u,v))}}),add("mend","Using\
 tools","Hammers. The nail is over there",{len:96,item:"hammer",at:[12,55],intro:{len:20,pose:f=>pose(DOWN(13,51),bump(f,0,6,8,19)),bg:(d,f)=>sunk(d,go(f,0,12),9,l=>NAILED(l,4,55)),
held:(d,f,P)=>{f>=7&&HAMUP(d,P,go(f,7,17))},fx:(d,f)=>{f<7&&ITEMS.hammer(d,12,55)}},bg:d=>NAILED(d,4,55),pose:f=>{const g=f%16,k=f<80?keys(g,[0,0],[8,1],[11,-1],[13,-1],[16,0]):0;return{
ha:14*k,hy:k<0?-7*k:-2*k,hx:k<0?1:2*k,lean:k<0?-2:0,wy:g>10&&g<13&&f<80?-1:0,e1:g>10&&g<14&&f<80?.4:0,tail:wag(f,80,94),beak:0}},held:(d,f,P)=>HAM(d,P,f<80?keys(f%16,[0,0],[8,-.6],
[11,.95],[13,.95],[16,0]):0),fx:(d,f)=>{const g=f%16-11;if(f<80&&g>=0&&g<4)for(const[i,j]of[[-4,-3],[0,-5],[4,-3]])raw(d,7+i*(1+g*.3),50+j*(1+g*.3),"#ffe08a")}});const NAILED=(d,x,y)=>{
ITEMS.plank(d,x,y),rect(d,x-7,y-7,1,5,SILVER[2]),rect(d,x-8,y-7,3,1,SILVER[1])},HAMUP=(d,P,k)=>{const[x,y]=tip(P);inFrame(lerp(12,x,k),lerp(55,y,k),-1.15*k,0,0,()=>ITEMS.hammer(d,0,
2*k))},HAM=(d,P,a)=>{const[x,y]=tip(P);inFrame(x,y,-1.15-a,0,0,()=>ITEMS.hammer(d,0,2))};add("work","Writing the answer","Types it with his nose",{len:96,item:"keyboard",at:[5,55],
bg:(d,f)=>{const g=f%8;ITEMS.keyboard(d,5,55),f<80&&g<3&&rect(d,Math.round(KEYS[(f>>3)%10])-1,52,2,1,"#ffd166")},pose:f=>{const x=KEYS[(f>>3)%10],g=f%8,n=g<3?1:0;return f<80?{...DOWN(
x,48,-8),hy:12+2*n,wy:n?1:0,tail:n?1:0}:{...glide(f,[80,DOWN(9,48,-8)],[86,{hy:3}],[90,{hy:3}],[96,{...DOWN(KEYS[0],48,-8),hy:14}])}}});const KEYS=[9,3,12,7,1,10,5,13,8,4];add("rus\
h","Writing the answer","Types with everything he has",{len:48,item:"keyboard",at:[21,55],bg:d=>ITEMS.keyboard(d,21,55),pose:f=>{const g=f%8;return{l1x:-3-(f%16<8?3:0),l1y:g<4?-3:-1,
l2x:-11-(f%16<8?0:2),l2y:g<4?-1:-3,by:g%4<2?1:0,hy:-1,wy:g<3?-1:0,wx:f%8<4?1:-1,tail:g<4?1:-1,lean:3,e1:g<4?.2:0}},fx:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*6)%24;k<14&&rect(d,14+
i*5-k*.3*(i-1.5),47-k*1.3+k*k*.03,2,2,["#c9c5de","#ffd166","#8be0da","#ff8fb0"][i])}}}),add("scribe","Writing the answer","Writes on, past the edge of the paper",{len:112,item:"she\
et",at:[7,55],intro:{len:16,pose:f=>glide(f,[0,{}],[5,{ha:8,hy:-1}],[9,{ha:3}],[15,DOWN(19,41,-4)]),bg:(d,f,P)=>{ITEMS.sheet(d,7,55),catches(d,f,3,9,P,!1,(l,x,y)=>inFrame(x,y,.4,0,
0,()=>ITEMS.pencil(l,0,9)))},fx:(d,f,P)=>{const p=(l,x,y)=>inFrame(x,y,.4,0,0,()=>ITEMS.pencil(l,0,9));catches(d,f,3,9,P,!0,p),f>8&&p(d,...tip(P))}},bg:(d,f)=>{const L=[0,1,2].map(
i=>clamp((f-i*30)/24)),g=f-98;if(ITEMS.sheet(d,7,55,g<0?L:[],1),g>=0){const l=layer();ITEMS.sheet(l,7,55,L,1),lower(d,l,g*g*.14)}},pose:f=>{const i=Math.min(2,f/30|0),g=f-i*30,x=g<
24?lerp(16,-5,g/24):lerp(-5,16,ease((g-24)/6));return f<90?{...DOWN(x+3-i,41+i*2-(g>24?2:0),-4),wy:0,hx:DOWN(x+3-i,41,-4).hx,tail:g<24&&f%8<4?1:0}:{...glide(f,[90,DOWN(-2,44,-4)],[
97,{hy:0}],[104,{hy:0}],[112,DOWN(19,41,-4)])}},held:(d,f,P)=>{const[x,y]=tip(P);inFrame(x,y,.4,0,0,()=>ITEMS.pencil(d,0,9))}});const FLEECE=[RUST,["#b98f5e","#dcbd8a","#fbecc9","#\
fffaf0"],["#4d4a66","#716e8d","#9d9ab8","#cfcde2"],["#46281f","#6d4132","#935d47","#b98066"],["#a8517a","#d57aa2","#f9aecb","#ffdbe9"]],cria=(d,x,y,f=0,o={})=>climb(d,x,8,(l,a)=>criaAt(
l,a,y,f,o),1.5),criaAt=(d,x,y,f=0,o={})=>{const s=f%8<4?1:0,c=FLEECE[(o.kind||0)%5];still(()=>{x=Math.round(x),y=Math.round(y);const b=o.sit?0:o.walk?2+s:2,h=-(o.up||0),S=SKIN;if(!o.
sit)for(const[u,v]of[[-1,1],[6,1],[-4,0],[3,0]]){const k=o.walk&&(v?s:1-s)?1:0;rect(d,x+u-1,y-4-k,4,4,INK),rect(d,x+u,y-4-k,2,3,S[v?1:2]),rect(d,x+u,y-1-k,2,1,HOOF[1])}flat(d,[c[1],
c[2],c[3]],l=>{ell(l,x+1,y-4-b,5.4,3),ell(l,x-3,y-7-b+h*.5,2.4,3.6),ell(l,x+6.4,y-5-b+(o.wag&&f%4<2?-1:0),1.4,1.4)});for(const[u,k]of[[-5,0],[-1,1]])flat(d,k?[c[1],c[2],c[3]]:[c[0],
c[1],c[1]],l=>rect(l,x+u,y-14-b+h,1,3));flat(d,[S[1],S[2],S[3]],l=>rect(l,x-7,y-9-b+h,4,2)),o.open?rect(d,x-7,y-8-b+h,2,2,INK):rect(d,x-7,y-8-b+h,2,1,INK),part(d,l=>ell(l,x-3,y-11-
b+h,3,2.4),[c[1],c[2],c[3]]),rect(d,x-4,y-11-b+h,1,2,c[1]),rect(d,x-2,y-11-b+h,1,2,c[1]),o.gear?.(d,x-3,y-13-b+h)})},HERD=[[58,1],[68,0],[78,3]],mirrored=(d,x,on,fn)=>{if(!on)return fn(
d);const t=layer(),c=Math.round(x)+16;fn(t),t.forEach((v,i)=>{if(!v)return;const u=2*c-i%104;u>=0&&u<104&&(d[(i/104|0)*104+u]=v)})},hum=(f,...at2)=>+at2.some(s=>f>=s&&f<s+9),ticks=(d,P,f)=>{
const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[[-5,-6,["#.",".#"]],[-7,0,["##"]],[-5,5,[".#","#."]]])art(d,x+i-n,y+j,r,{"#":"#cfc8ff"})};add("call","Using subagents","Calls the l\
ittle ones, in the other direction",{len:72,once:1,keep:1,pose:f=>f<34?{hy:-2*bump(f,0,5,26,33),ha:10*bump(f,0,5,26,33),beak:.8*hum(f,5,18),e1:-.2}:{face:f<48?1:f<51||f>69?0:-1,hy:2*
bump(f,50,55,62,70),e2:f>42&&f<50?.5:0,tail:wag(f,50,66)},bg:(d,f)=>HERD.forEach(([x,k],i)=>{const t=ramp(f,24+i*3,44+i*5),u=lerp(112,x,t);t>0&&cria(d,u,55,f+i*3,{kind:k,walk:t<1,wag:t>=
1})}),fx:(d,f,P)=>{P.beak>.5&&ticks(d,P,f)}}),add("crew","Using subagents","Leads the way. Somebody has to",{len:48,speed:1,keep:1,pose:f=>({...step(f,1,16,3),by:f%8<3?1:0,hy:f%8<3?
-1:0,hx:f%8<4?-1:0,wx:f%16<8?-1:0,tail:f%16<8?-1:1}),fx:(d,f)=>HERD.forEach(([x,k],i)=>cria(d,x+(i===2?-Math.round(2*bump(f,6,14,30,42)):0),55,f+i*3,{kind:k,walk:1}))}),add("teach",
"Using subagents","Counts them, by ear",{len:96,keep:1,pose:f=>{const i=Math.min(2,Math.floor(f/20)),n=f<60?bump(f%20,6,9,11,15):0;return{face:-1,hx:2+i,hy:1+2*n,e2:f%20<7&&f<60?-.4:
0,beak:n>.7?.5:0,tail:wag(f,84,95),wy:f>70&&f<74?-1:0}},fx:(d,f)=>HERD.forEach(([x,k],i)=>{const g=f-i*20,on=g>=0&&g<9;cria(d,x,55,0,{kind:k,open:on,up:on?1:0}),g>7&&g<20&&word(d,x-
3,i?32:28,"123"[i],"#fff3d6")})}),add("thanks","Using subagents","Throws them some hay",{len:80,once:1,keep:1,pose:f=>{const k=bump(f,14,22,24,27),t=bump(f,25,28,32,40);return{face:f<
5||f>74?1:f<9||f>70?0:-1,hy:3*k-3*t,hx:2*k+3*t,ha:12*k-16*t,chew:f>48&&f<70?chew(f):0,tail:wag(f,34,60)}},fx:(d,f)=>{HERD.forEach(([x,k],i)=>{const s=40+i*2,eat=f>s+4&&f<s+30;cria(
d,x,55,f,{kind:k,up:eat&&f%6<3?-1:f>26&&f<s?2:0,open:eat&&f%6<3,wag:f>s+26});const t=ramp(f,28,s),z=f<s?1:1-ramp(f,s+6,s+28);f>=28&&z>.1&&ITEMS.hay(d,lerp(42,x-11,t),lerp(30,55,t)-
16*arc(t),.42*z)})}}),add("wave","Needs you","Waves a leg. You are over there, aren't you",{pose:f=>({face:0,l1x:-12.2-1.4*Math.sin(TAU*f/12),l1y:-11-5*Math.sin(TAU*f/12),lean:3,hy:-1,
wx:Math.round(Math.sin(TAU*f/12)),tail:f%12<6?1:-1})}),add("ask","Needs you","Has a question for whoever is there",{len:96,pose:f=>({...breathe(f),face:f<46||f>93?1:f<49||f>90?0:-1,
ha:6*bump(f,6,12,36,42)+6*bump(f,54,60,80,86),e1:-.2,e2:.1,beak:f>8&&f<16||f>56&&f<64?.4:0}),fx:(d,f)=>{const a=bump(f,6,10,38,43),b=bump(f,54,58,84,89);a>0&&bubble(d,2,4,11,11,(x,y)=>word(
d,x+4,y+3,"?","#5b55a0"),a),b>0&&bubble(d,40,4,11,11,(x,y)=>word(d,x+4,y+3,"?","#5b55a0"),b,-1)}}),add("knock","Needs you","Knocks on the glass with his forehead",{len:80,pose:f=>{
const n=[8,18,28].some(s=>f>=s&&f<s+3)?1:0,b=bump(f,40,48,66,76);return{face:0,hy:4*n-b,by:n,wy:n?-1:0,e1:n?.3:b>.5&&f%16<5?.4:0,e2:n?-.3:0,hx:0,tail:wag(f,48,64)}},fx:(d,f)=>{for(const s of[
8,18,28]){const k=f-s;if(k>=0&&k<5)for(const[i,j]of[[-11,-3],[-12,3],[11,-3],[12,3],[-7,-9],[7,-9]])raw(d,26+i*(1+k*.08),26+j*(1+k*.08),WHITE)}}}),add("ring","Needs you","Rings his\
 bell",{len:64,item:"bell",at:[12,55],intro:{len:18,pose:f=>glide(f,[0,{}],[7,DOWN(12,47)],[9,DOWN(12,47)],[17,{hx:1}]),held:(d,f,P)=>{if(f>7){const[x,y]=tip(P);ITEMS.bell(d,x,y+8,
0)}},fx:(d,f)=>{f<8&&ITEMS.bell(d,12,55)}},pose:f=>{const s=f<40?Math.sin(TAU*f/8):0;return{hx:1+s,ha:7*s,wx:Math.round(-s),hy:0,e2:f>42&&f<58?-.4:0,face:f>44&&f<60?0:1}},held:(d,f,P)=>{
const[x,y]=tip(P),s=f<40?Math.sin(TAU*f/8+1):0;ITEMS.bell(d,x,y+8,.5*s)},fx:(d,f,P)=>{if(f<40&&f%8<4){const[x,y]=tip(P);for(const s of[-1,1])art(d,x+s*9-1,y+2,s<0?[".#","#.","#.","\
.#"]:["#.",".#",".#","#."],{"#":"#ffe08a"})}}}),add("lift","Needs you","Blows the wool up to see if you are there",{len:96,pose:f=>{const k=f>18&&f<62;return{face:f>4&&f<88?0:1,puff:1.3*
bump(f,8,14,16,18),...k?{lift:(f<20||f>59,1),eye:"wide",lx:f>34&&f<40?-1:f>39&&f<46?1:0,hy:-1}:{wy:f>61&&f<64?2:f>63&&f<66?-1:0},e1:k?.3:0,e2:k?-.3:0,chew:f>66&&f<84?chew(f):0}},fx:(d,f)=>{
for(const x of[23,30]){const k=f-16;k>=0&&k<8&&rect(d,x,28-k*2,1,3,"#cfc8ff")}}}),add("party","Done","Hops for joy, on all four at once",{len:72,once:1,pose:f=>{const j=[[6,20],[22,
36],[38,52]].reduce((n,[a,b])=>n+(f>a&&f<b?arc((f-a)/(b-a)):0),0),l=[20,36,52].some(t=>f>=t&&f<t+2)||f>3&&f<7;return{dy:-11*j,by:l?2:0,hy:l?1:0,...j>0?{l1x:-1,l3x:-1,l2x:1,l4x:1,tail:2,
e1:-.6,e2:.6}:{},lift:j>.75?1:0,eye:"happy",wy:l?2:j>0&&j<.7?-1:0,face:f>21&&f<37?0:1,beak:j>.4?.6:0}},fx:(d,f)=>{for(const s of[20,36,52])dust(d,f-s,38,13);for(const[x,y,s,c]of[[8,
14,12,"#ffd166"],[58,8,24,"#8be0da"],[2,24,32,"#ff8fb0"],[64,20,42,"#b496f5"]])f>s&&f<s+12&&star(d,x,y,f<s+8?2:1,c)}}),add("dance","Done","Dances with his back to you",{len:64,pose:f=>{
const g=f%16,r=f%32<16,s=Math.sin(TAU*f/16),st=bump(g,0,3,5,8),dn=bump(g,7,9,10,13);return{dx:2.5*Math.sin(TAU*f/32),dy:-2*st,lean:(r?5:-5)*st,l1y:r?-5*st:0,l1x:r?-3*st:0,l3y:r?0:-5*
st,l3x:r?0:3*st,l2y:r?0:-3*st,l4y:r?-3*st:0,hx:3*s,hy:3*dn,ha:9*s,by:2*dn,wx:-2.6*s,face:f>27&&f<32||f>59?0:f<32?1:-1,tail:g<8?2:-2,e1:.5*s,e2:.5*s}},fx:(d,f)=>notes(d,f,64,[[4,24,
0,"#ffd166"],[62,24,32,"#b496f5"]])});const rosette=(d,x,y)=>{flat(d,BLUE,l=>{rect(l,x-2,y+2,2,5),rect(l,x+1,y+2,2,5)}),part(d,l=>ell(l,x+.5,y,3.4,3.4),BLUE),ell(d,x+.5,y,1.8,1.8,GOLD[1])};
add("proud","Done","Won a prize, and asks what for",{len:96,pose:f=>{const s=bump(f,40,46,70,78);return{...breathe(f),hy:lerp(-2,4,s),ha:6*(1-s)-16*s,hx:-2*s,sq:s>.5?0:-1,tail:wag(
f,8,34),e1:s>.5?.3:0,wy:f>80&&f<84?-1:0}},neck:(d,f,P)=>rosette(d,25,40+P.by),fx:(d,f)=>{twinkle(d,f%48,[[16,40,4]]),bubble(d,4,10,11,11,(x,y)=>word(d,x+4,y+3,"?","#5b55a0"),bump(f,
48,52,66,70))}}),add("saw","Something failed","Saw it. Wishes he hadn't",{len:112,pose:f=>{const k=f>12&&f<58,b=f>57&&f<62;return{...breathe(f),...f>7&&f<13?{wy:-2,lift:f>10?1:0,eye:"\
wide"}:{},...k?{lift:f<48?2:1,eye:"wide",beak:f>20&&f<44?.7:0,hx:f%4<2&&f>20&&f<44?1:0,hy:-2,e1:.4,e2:-.4}:{},wy:b?2:f>61&&f<65?-1:f>7&&f<11?-2:0,face:f>74&&f<104?-1:f>71&&f<107?0:
1,chew:f>78&&f<100?chew(f):0}},fx:(d,f,P)=>{if(f<20)for(const y of[22,28,34]){const k=(f*3+y*7)%60;rect(d,60-k*1.4,y,5,1,"#cfc8ff")}f>20&&f<40&&lines(d,P,f)}}),add("sorry","Somethi\
ng failed","Is very sorry, he tells the wall",{len:96,pose:f=>{const k=bump(f,6,16,80,92),n=bump(f,44,50,58,66);return{face:k>.3?-1:k>.05?0:1,hy:6*k+3*n,ha:10*k,hx:2*k,e1:-.7*k,e2:1.6*
k+-.8*k,wy:Math.round(k),by:Math.round(k),chew:0,beak:n>.5?.3:0}},fx:(d,f)=>{if(bump(f,24,30,68,76)>.1)for(const o of[0,16]){const q=(f+o)%32;q<13&&drop(d,30,40+q)}}}),add("dizzy",
"Something failed","Is dizzy. It is all the same to him",{pose:f=>({hx:Math.round(3*wave(f,2)),hy:3+Math.round(wave(f,4)),ha:8*wave(f,2,.2),wx:Math.round(2*wave(f,2,-.15)),by:1,l1x:Math.
round(wave(f,2)),l2x:-Math.round(wave(f,2)),beak:.3,e1:.5*wave(f,2,.1),e2:.5*wave(f,2,.1)}),fx:(d,f,P)=>stars3(d,f,26+P.hx,12+P.hy)}),add("faint","Something failed","Tips over, sti\
ff as a table",{len:96,once:1,pose:f=>{const k=go(f,10,20),b=go(f,72,84),q=k*(1-b);return{rot:180*DEG*q,dy:-8*arc(ramp(f,10,20))-10*arc(b)+2*q,e1:f<10?.4:0,hy:18*q,hx:-8*q,lift:q>.92?
2:0,eye:f<60?"x":f<72?"wide":"calm",beak:.4*q,l1y:-2*bump(f,40,43,44,48),l4y:-2*bump(f,46,49,50,54),sx:0}},fx:(d,f)=>dust(d,f-19,38,18)});const cloudlet=(d,x,y)=>flat(d,["#5d5967",
"#8a8797","#b9b6c6"],l=>{ell(l,x-6,y,5,3.4),ell(l,x+1,y-2,6,4.4),ell(l,x+8,y,4.6,3.2),rect(l,x-8,y,18,3)});add("rain","Something failed","Gets rained on, and swells",{len:96,pose:f=>{
const k=ramp(f,14,66)*(1-go(f,84,90)),s=f>82&&f<92?f%4<2?1:-1:0;return{bulge:1.5*k,wy:Math.round(2*k),sq:Math.round(k),hy:Math.round(4*k),by:Math.round(k),e1:-.6*k,e2:.8*k,hx:2*s,wx:3*
s,tail:2*s}},bg:(d,f)=>{const x=lerp(96,30,go(f,0,12))+66*go(f,80,95);if(x<92){const t=layer();cloudlet(t,x,-8);for(let i=0;i<t.length;i++)t[i]&&(d[i]=t[i])}},fx:(d,f,P)=>{if(f>10&&
f<80)for(let i=0;i<9;i++){const q=(f*3+i*17)%60,x=18+i*3,y=-4+q,top=x<33?17+P.hy:35;y<top?(raw(d,x,y,"#7cc7ff"),raw(d,x,y+1,"#5b9bec")):y<top+3&&raw(d,x+(i%2?2:-2),top-2,"#d8f0ff")}
if(f>34&&f<82)for(const[x,o]of[[28,0],[38,6],[47,11]]){const q=(f+o)%16;q<5&&drop(d,x,50+q)}}});const snore=(d,f,x,y,L=208)=>{for(const a of[12,40,68,96,176]){const k=(f-a+L)%L;k<46&&
art(d,x+k*.12+Math.sin(k/8)*1.5,y-k*.4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>36?"#8d8ab4":"#cfc8ff"},MIRROR)}},LIE={lie:1,hy:4,hx:-1};add("sleep","Asleep","\
Sleeps. It looks the same as awake",{len:208,pose:f=>{const q=Math.sin(TAU*f*6/208),dn=f<24?0:f<60?1:f<92?2:f<124?3:f<150?4:f<152?2:0,j=f>=150&&f<154;return{sq:q>.1?1:0,hy:dn,hx:dn>
2?-1:0,wy:j?-2:q>.5?-1:0,e1:j?-.5:f<154?-.08:0,e2:j?.5:f<154?.1:0}},fx:(d,f)=>snore(d,f,37,19)}),add("loaf","Asleep","Sleeps lying down, legs put away",{len:208,pose:f=>{const q=Math.
sin(TAU*f*5/208);return{...LIE,hy:5+(q>.2?1:0),sq:q>.2?1:0,wy:q>.6?-1:0,e2:f>100&&f<104||f>108&&f<111?.5:0,e1:-.1,chew:f>150&&f<174?chew(f):0}},fx:(d,f)=>snore(d,f,37,24)}),add("wa\
ke","Waking up","Was awake all along, he says",{len:56,once:1,pose:f=>{const j=f>5&&f<15?arc((f-5)/10):0;return{hy:2*(1-go(f,0,5)),dy:-5*j,wy:j>0?-1:f>14&&f<17?1:0,e1:f>4&&f<30?-.4:
0,e2:f>4&&f<30?.5:0,face:f>20&&f<34?0:1,chew:f>36?chew(f):0}}}),add("stretch","Waking up","Gets up at the back first, then at the front",{len:72,once:1,pose:f=>{const l=f<14,up=go(
f,4,15),a=bump(f,14,22,32,42),b=bump(f,42,50,56,66);return{...l?{...LIE,lie:f<5?1:0}:{},lean:-11*a+5*b,hx:up-1,hy:5*(1-up)+3*a-3*b,l1x:-4*a,l2x:-4*a,l3x:3*b,l4x:3*b,ha:12*b,beak:.8*
b,tail:b>.5?2:a>.5?1:0,by:f<5?0:7*(1-up)}}}),add("hearts","You click","Is very pleased. Who was that?",{len:56,once:1,pose:f=>({face:f>4&&f<18||f>36&&f<48?0:f>17&&f<37?-1:1,hy:2*bump(
f,2,8,12,18),tail:wag(f,4,48,2),e1:-.2,e2:.2,wx:f>4&&f<12?f%4<2?1:-1:0}),fx:(d,f)=>hearts(d,f,27,10)}),add("nuzzle","You click","Leans his wool on your pointer",{len:56,once:1,pose:f=>{
const k=bump(f,4,14,36,46),s=Math.sin(f*.7)*k;return{hx:-5*k+s,hy:4*k,ha:-8*k,wx:Math.round(2*k),wy:0,tail:wag(f,14,40),e1:.4*k,chew:0}},fx:(d,f)=>{f>14&&f<40&&heart(d,4,20-(f-14)*
.5,"#ff6b8a",f>22)}}),add("ruffle","You keep clicking","Is all wool now",{len:72,once:1,pose:f=>{const k=bump(f,0,4,40,54),s=f<20&&f%4<2?1:-1;return{bulge:1.8*k,hx:f<20?s*k:0,wx:f<
20?2*s*k:0,tail:f<20?2*s:0,sq:-Math.round(2*k),face:f>22&&f<46?0:1,puff:1.2*bump(f,44,48,50,52),wy:f>51&&f<58?-2:0}},fx:(d,f)=>{for(let i=0;i<4;i++){const k=f-4-i*4;k>=0&&k<20&&tuft(
d,(i%2?37:15)+(i%2?1:-1)*k*.8,Math.min(55,26+k*k*.09))}}});const tuft=(d,x,y)=>flat(d,coat(LOOK).slice(1),l=>{rect(l,Math.round(x)-1,Math.round(y)-1,3,1),rect(l,Math.round(x),Math.
round(y)-2,2,1)});add("hum","You keep clicking","Hums. That means stop",{len:72,once:1,pose:f=>{const k=bump(f,2,8,44,52),s=f%4<2?1:0;return{hy:-3*k,ha:14*k,e1:-.7*k,e2:.9*k,puff:1.1*
k,wx:k>.5?s:0,tail:1*k,...f>54&&f<62?{hx:-3,ha:-4,beak:.5,puff:0}:{}}},fx:(d,f)=>{f>8&&f<46&&shout(d,-8,20+(f%4<2?0:1),"HMMM",Math.min(ramp(f,8,12),1-ramp(f,42,46)),"#fff3d6");const k=f-
54;k>=0&&k<12&&spitball(d,10-k*1.8,33+k*k*.14),k>11&&rect(d,-13,55,4,1,"#b9ecc8")}}),add("drag","You pick it up","Hangs there. Has he left the ground?",{pose:f=>({dy:-8,rot:4*DEG*wave(
f,1),l1x:wave(f,2),l2x:-wave(f,2),l3x:wave(f,2),l4x:-wave(f,2),l1y:1,l2y:1,l3y:1,l4y:1,hy:2*bump(f,6,12,26,32),wx:Math.round(2*wave(f,1,-.1)),tail:f%8<4?1:0,chew:f>32?chew(f):0,noshadow:1})}),
add("fall","You pick it up","Falls. Now he can see",{pose:f=>({dy:-8,rot:-8*DEG,lift:2,eye:"wide",wy:f%4<2?1:0,beak:.9,l1x:-2-(f%4<2?1:0),l3x:-1,l2x:2,l4x:2+(f%4<2?1:0),e1:.3,e2:-.3,
tail:-3,hy:-1,noshadow:1})}),add("land","You pick it up","Lands on all four, and is glad of the dark",{len:56,once:1,pose:f=>{const k=1-go(f,10,20);return{dy:f<2?-4:0,by:Math.round(
3*k),hy:4*k,lift:f<3?2:f<6?1:0,eye:"wide",wy:f>5&&f<10?2:f>9&&f<13?-1:0,l1x:-3*k,l2x:-1*k,l3x:1*k,l4x:3*k,e1:-.6*k,e2:.8*k,chew:f>32?chew(f):0,tail:wag(f,26,40)}},fx:(d,f)=>dust(d,
f-1,38,16)}),add("shaken","You pick it up","Is shaken. The wool goes both ways",{len:24,pose:f=>{const s=Math.sin(TAU*f/6);return{dy:-8,rot:14*DEG*s,hx:-3*s,ha:12*s,wx:Math.round(4*
s),lift:Math.abs(s)>.8?1:0,eye:"x",l1x:3*s,l2x:3*s,l3x:3*s,l4x:3*s,l1y:1,l2y:1,l3y:1,l4y:1,tail:3*s,beak:.6,e1:.5*s,e2:.5*s,noshadow:1}}}),add("woozy","You pick it up","Every leg w\
ants somewhere else",{len:72,once:1,pose:f=>{const k=1-ramp(f,44,66),s=Math.sin(TAU*f/24);return{lean:4*s*k,hx:3*s*k,hy:2*k,ha:10*Math.sin(TAU*f/24+1)*k,wx:Math.round(-3*s*k),l1x:-3*
k,l2x:2*s*k,l3x:2*k,l4x:3*s*k,l1y:Math.min(0,2*s*k),l4y:Math.min(0,-2*s*k),beak:.3*k,e1:.4*s*k}},fx:(d,f,P)=>{f<48&&stars3(d,f,26+P.hx,11+P.hy)}}),add("walk","Getting around","Walk\
s, both legs of a side together",{len:48,speed:1,pose:f=>{const k=f%8;return{...step(f,1,16,3),by:k<3?1:0,hy:k<3?-1:0,hx:k<4?-1:0,wx:f%16<8?-1:0,wy:k<2?1:0,tail:f%16<8?-1:0,e1:k<3?
-.08:0,e2:k<3?.1:0}}});const gallop=(f,v=3,n=8)=>{const g=(a,l)=>foot(f+a,v,n,l);return feet(g(0,4),g(1,4),g(4,4),g(5,4))},RUN=f=>{const k=f%8,up=k>=2&&k<6;return{...gallop(f),dy:up?
-3:0,by:k===7||k===0?1:0,hx:k<4?-3:-2,hy:up?1:0,lift:2,eye:"wide",wy:f%4<2?1:0,e1:-.68,e2:f%4<2?.7:.9,tail:f%4<2?-2:-1,beak:.8}},puffs2=(d,f)=>{for(const o of[0,8]){const q=(f+o)%16;
q<8&&ell(d,54+q*2,54-q*.4,2-q*.22,2-q*.22,"#8a87a8")}};add("run","Getting around","Runs, and sees where to, sadly",{speed:3,pose:RUN,fx:puffs2}),add("sneak","Getting around","Goes \
on tiptoe. You can hear every step",{len:48,speed:.5,pose:f=>{const g=foot(f,.5,24,4),h=foot(f+12,.5,24,4),k=f%12;return{...feet(g,h,g,h),hy:5+(k<4?1:0),hx:-3+(k<6?1:0),ha:-4,by:k<
4?1:0,e1:.2*Math.sin(TAU*f/24),e2:-.3*Math.sin(TAU*f/24),wx:f%24<12?-1:0,tail:1}},fx:(d,f)=>{for(const[s,x]of[[0,24],[12,34]]){const k=f%24-s;if(k>=0&&k<6)for(const m of[-1,1])raw(
d,x+m*(4+k),53-(k>>1),"#cfc8ff")}}}),add("jump","Getting around","Hops, on four stiff legs",{len:56,once:1,pose:f=>{const up=f>=6&&f<24,j=up?arc((f-6)/18):0,lo=f>=1&&f<6||f>=24&&f<
29,fa=f>=15&&f<26;return{dy:-Math.round(16*j),by:lo?2:0,hy:lo?1:0,lift:fa?2:up&&f>=12||f>=26&&f<28?1:0,eye:"wide",wy:f>=28&&f<30?2:f>=30&&f<32?-1:f>=6&&f<12||fa&&f%4<2?1:0,...up?{l1x:-1,
l3x:1,l4x:1,tail:fa?-3:1,e1:fa?.32:-.58,e2:fa?-.4:.6}:{},beak:fa?.8:0,chew:f>40?chew(f):0}},fx:(d,f)=>dust(d,f-24,38,15)}),add("pronk","Getting around","Bounces along like a table \
in a hurry",{len:24,speed:1.5,pose:f=>{const g=f%24,u=g>=4&&g<20,j=u?arc((g-4)/16):0;return{dy:-Math.round(9*j),by:u?0:2,hy:u?0:1,...feet(...[-1,-1,1,1].map(q=>[q*(u?1:0)+(u?lerp(6,
-6,(g-4)/16):-6+1.5*((g+4)%24)),0])),wy:g>12&&u?-2:u?1:0,lift:g>13&&g<19?1:0,eye:"wide",tail:u?g>12?-2:2:0,e1:u&&g<12?-.4:0,e2:u&&g<12?.4:0}},fx:(d,f)=>dust(d,(f+4)%24,38,12)}),add(
"back","Getting around","Walks backwards. It makes no difference",{len:48,speed:-.7,pose:f=>{const k=f%8;return{...step(-f,.7,16,3),by:k<3?1:0,hy:k<3?-1:0,wx:1,face:f>28&&f<44?0:1,
tail:f%16<8?1:0}}}),add("skid","Getting around","Stops in time. He thinks",{len:64,once:1,pose:f=>{const k=bump(f,0,4,18,26);return{lean:5*k,l1x:-5*k,l2x:-4*k,l3x:-3*k,l4x:-2*k,by:Math.
round(2*k),hx:3*k,hy:1*k,wx:-4*bump(f,16,19,21,26),wy:f>18&&f<24?-1:0,tail:2*k,e1:-.5*k,e2:.6*k,l1y:-3*bump(f,34,38,44,48),face:f>50&&f<60?0:1}},fx:(d,f)=>{for(let i=0;i<3;i++){const k=f-
i*4;k>=0&&k<9&&ell(d,18-k*1.4,54-k*.5,2-k*.2,2-k*.2,"#8a87a8")}}}),add("roof","Getting around","Enjoys the view from up there",{len:144,pose:f=>({...breathe(f),...LIE,hy:f>60&&f<100?
2:4,face:f>60&&f<100?-1:f>57&&f<103?0:1,chew:f<40||f>110?chew(f):0,wx:f%24<6?1:0,tail:wag(f,70,90)})});const HOOFS=l=>{for(const x of[27,41])flat(l,HOOF,t=>rect(t,x,54,5,2))};add("\
peek","Getting around","Looks round the corner, with his ears",{len:96,pose:f=>({hx:-4,hy:1,e1:f>10&&f<40?.2*Math.sin(f/2):0,e2:f>40&&f<70?.35*Math.sin(f/2):0,face:f>72&&f<88?0:1,wy:f>
70&&f<73?-1:0,chew:f>20&&f<60?chew(f):0})});const carried=(d,P,o,k=1)=>{const id=o.item||(o.lent?null:"gift");if(!id||!ITEMS[id])return;const[x,y]=tip(P);hold(d,id,Math.round(x),Math.
round(y)+1,k,8,55)};add("carry","Bringing you things","Brings you something",{len:48,speed:1,pose:f=>{const k=f%8;return{...step(f,1,16,3),by:k<3?1:0,hy:-2+(k<3?-1:0),ha:4,hx:k<4?-1:
0,wx:f%16<8?-1:0,tail:f%16<8?1:0}},held:(d,f,P,o)=>{o.item&&carried(d,P,o)}}),add("give","Bringing you things","Puts it down, next to where you are",{len:48,once:1,keep:1,pose:f=>({
...glide(f,[0,{hy:-2,ha:4}],[16,DOWN(9,42)],[22,DOWN(9,42)],[36,{}],[48,{}]),tail:wag(f,26,44),wy:f>34&&f<37?-1:0}),held:(d,f,P,o)=>{f<17&&o.item&&carried(d,P,o)},fx:(d,f,P,o)=>{f>=
17&&o.item&&hold(d,o.item,0,0,0,8,55)}}),add("take","Bringing you things","Takes it. What is it?",{len:48,once:1,keep:1,pose:f=>({...glide(f,[0,{}],[14,DOWN(9,42)],[19,DOWN(9,42)],
[32,{hy:-2,ha:4}],[48,{hy:-2,ha:4}]),e1:f>32&&f<40?.4:0,wx:f>34&&f<42?f%4<2?1:-1:0}),held:(d,f,P,o)=>{f>16&&o.item&&carried(d,P,o)},fx:(d,f,P,o)=>{f<=16&&o.item&&hold(d,o.item,0,0,
0,8,55)}}),add("coin","Bringing you things","A coin falls out of his wool",{len:88,once:1,pose:f=>{const s=f>6&&f<22?Math.sin(TAU*f/6):0;return{hx:2*s,ha:8*s,wx:-3*s,e2:f>34&&f<50?
-.4:0,...f>46?glide(f,[46,{}],[56,DOWN(7,50)],[60,DOWN(7,50)],[68,{ha:8,hy:-2}],[76,{}],[88,{}]):{},tail:wag(f,66,84),wy:f>74&&f<77?1:0,bulge:bump(f,73,75,76,82)}},held:(d,f,P)=>{if(f>
57&&f<69){const[x,y]=tip(P);ITEMS.coin(d,x-3,y+5)}},fx:(d,f,P)=>{if(f<18)return;if(f>57){const[x,y2]=tip(P);return tucks(d,f,69,75,[x-3,y2+5],(l,u,v)=>ITEMS.coin(l,u,v))}const k=f-
18,t=ramp(k,0,12),y=k<12?lerp(24,55,t*t):55-Math.round(6*arc(ramp(k,12,20)))-Math.round(2*arc(ramp(k,20,25)));ITEMS.coin(d,lerp(16,4,ramp(k,0,22)),y),f>46&&f<60&&star(d,8,46,f%6<3?
2:1,WHITE)}});const munch=(id,group,name,item,more={})=>add(id,group,name,{len:104,once:1,item,at:[8,55],back:"gone",food:1,pose:f=>{const g=f<84?f%28:28,i=Math.floor(f/28),k=f<84?
bump(g,0,7,9,14):0;return{...pose(DOWN((more.x??13)-Math.min(2,i)*(more.d??4),more.y??48),k),beak:k>.9?.4:0,chew:g>12&&f<98?[1,1,0,-1,-1,0][(f>>1)%6]:0,tail:wag(f,84,100),...more.pose?.(
f,i)||{}}},fx:(d,f,P,o)=>{const n=[0,1,2].filter(i=>f>=i*28+8).length,left=1-n/3,own2=!(o.item&&ITEMS[o.item]);bitten(d,own2?item:o.item,8,55,left),own2&&more.rest&&sunk(d,1-go(f,86,
101),12,l=>more.rest(l,8,55));for(let i=0;i<3;i++){const k=f-i*28-8;if(k>=0&&k<9)for(const s of[-1,0,1])raw(d,11-i*4+s*(2+k*.7),50-k*.8+k*k*.16,o.item&&o.item!==item?"#ffd166":more.
c||"#ffd166")}more.fx?.(d,f,P)}});munch("eat-hay","Eating","Eats hay, straw by straw","hay",{fx:(d,f,P)=>{const g=f%28,n=f>9&&f<98?Math.round(9*(1-ramp(f<84?g:g+28,9,f<56?30:40))):
0;if(n>0){const[x,y]=tip(P).map(Math.round),w=[0,1,0,-1][(f>>1)%4];line(d,x,y+1,x-n,y+2+w,STRAW[1]),line(d,x,y+2,x-Math.round(n*.7),y+4+w,STRAW[0])}}}),munch("eat","Eating","Eats a\
n apple, and wonders if it was a pear","apple",{c:"#f0616a",y:49}),munch("eat-carrot","Eating","Finds the wrong end of the carrot first","carrot",{c:"#f58a35",x:15,y:51}),munch("ea\
t-cactus","Eating","Thinks it's a cucumber","cactus",{rest:(d,x,y)=>flat(d,["#7a3a22","#b8623a","#e08b5c"],l=>{rect(l,x-4,y-3,9,1),rect(l,x-3,y-2,7,3)}),c:"#8fe0a0",y:46,pose:(f,i)=>f>
10&&f<24?{e1:-.5,e2:.6,tail:2,wy:-1}:{},fx:(d,f,P)=>{const n=f>10?f>38?4:2:0;if(f<96){const[x,y]=tip(P);for(let i=0;i<n;i++)rect(d,Math.round(x)+[1,5,3,7][i],Math.round(y)+[2,-3,3,
1][i],1,2,"#2c7a4b")}}}),munch("eat-popcorn","Eating","Eats popcorn at the film. The film is a wall","popcorn",{rest:(d,x,y)=>{flat(d,REDS,l=>poly(l,[[x-5,y-7],[x+6,y-7],[x+4,y+.9],
[x-3,y+.9]])),row(d,x,y,WHITE,[-3,-6,1,7],[0,-6,2,7],[4,-6,1,5])},c:"#fff2c4",y:45});const shorter=(d,x,fn)=>{const l=layer();fn(l);for(let i=0;i<l.length;i++)l[i]&&i%104<=x+16&&(d[i]=
l[i])};add("eat-bunch","Eating","Gets flowers! He is touched, and has them with the stems",{len:136,once:1,item:"bunch",at:[8,55],back:"gone",food:1,pose:f=>{const eats=f>70&&f<126,
s=f>9&&f<28;return{...glide(f,[0,{}],[9,DOWN(5,46)],[28,DOWN(5,46)],[38,{ha:8,hy:-2}],[50,{ha:8,hy:-2}],[60,DOWN(18,53)],[63,DOWN(18,53)],[74,{ha:2,hy:-1}],[122,{ha:2,hy:-1}],[136,
{}]),beak:f>57&&f<62?.5:0,puff:s&&f%8<4?.5:0,chew:eats?[1,1,0,-1,-1,0][(f>>1)%6]:0,e1:f>36&&f<54?.35*Math.sin(f/2):0,e2:f>36&&f<54?-.35*Math.sin(f/2):0,tail:wag(f,34,56)||wag(f,122,
134)}},held:(d,f,P)=>{if(f<62)return;const[x,y]=tip(P).map(Math.round),k=Math.round(22*ramp(f,76,118));k<21&&shorter(d,x,l=>ITEMS.bunch(l,x-9+k,y+2))},fx:(d,f)=>{f<62&&ITEMS.bunch(
d,8,55);for(const[s,x,b]of[[34,14,0],[40,6,1]]){const k=f-s;k>=0&&k<20&&heart(d,x+Math.round(Math.sin(k/3)),20-Math.round(k*.7),"#ff8fb0",b)}for(const[s,x,c]of[[100,12,"#ff8fb0"],[
106,8,"#a884f3"],[111,14,"#ffd14d"]]){const k=f-s;k>=0&&k<24&&rect(d,x+Math.round(2*Math.sin(k/3)),Math.min(55,36+k*.95),2,1,c)}}});const SUGAR=["#d2689a","#ffa3c8","#ffd3e4"];add(
"eat-floss","Eating","Eats candy floss. Some of it was him",{len:144,once:1,item:"floss",at:[8,55],back:"gone",food:1,pose:f=>{const i=Math.min(2,Math.floor(f/26)),g=f-i*26,k=f<78?
bump(g,0,7,9,15):0;return{...f>=78?glide(f,[78,{}],[87,DOWN(9,45)],[90,DOWN(9,45)],[102,{ha:2,hy:-1}],[134,{ha:2,hy:-1}],[144,{}]):pose(DOWN([15,12,9][i],[42,41,43][i]),k),beak:k>.9||
f>84&&f<89?.5:0,chew:f<78&&g>13&&g<25||f>102&&f<134?[1,1,0,-1,-1,0][(f>>1)%6]:0,wy:f>7&&f<12?-1:0,tail:wag(f,12,24)||wag(f,134,142),e2:f>104&&f<116?-.3:0}},held:(d,f,P)=>{const[x,y]=tip(
P).map(Math.round);if(f>88){const n=Math.round(12*(1-ramp(f,104,122))),a=Math.PI/2*(1+go(f,90,100));n>1&&flat(d,CREAM,l=>{for(let i=0;i<n;i++)rect(l,Math.round(x-1+i*Math.cos(a)),Math.
round(y+i*Math.sin(a)),2,2)})}const left=1-ramp(f,118,134),at2=[[4,5,3.4,2.4,8],[1,6,2.6,2.6,8],[7,4,2.4,2.2,34],[3,8,2.8,2.2,34],[-1,3,2,1.8,60],[2,10,1.8,1.6,60]].map(([i,j,r,q,s],n)=>[
i,j-1,r,q,Math.min(1,(f-s)/2)*clamp(left*2-(5-n)*.2)]).filter(q=>q[4]>.3);at2.length&&(flat(d,SUGAR,l=>{for(const[i,j,r,q,k]of at2)ell(l,x+i,y+j,r*k,q*k)}),at2.length>3&&row(d,x,y,
SUGAR[0],[1,5,2],[4,7,2]))},fx:(d,f)=>{f<89&&ITEMS.floss(d,8,55,[8,34,60].filter(s=>f>=s).length);for(const s of[8,34,60]){const k=f-s;if(k>=0&&k<12)for(const m of[-1,0,1])raw(d,11+
m*(2+k*.5),41-k*.5+k*k*.07,SUGAR[1])}}});const rim=(d,x,y)=>{const l=layer();ITEMS.bowl(l,x,y);const e=(y-3+20)*104;for(let i=e;i<l.length;i++)l[i]&&(d[i]=l[i])};ITEMS.water=(d,x,y)=>ITEMS.
bowl(d,x,y,1),add("drink","Eating","Drinks. Most of it lands in the wool",{len:96,once:1,item:"water",back:"bowl",at:[9,55],bg:(d,f)=>ITEMS.bowl(d,9,55,1-ramp(f,12,62)),pose:f=>{const k=bump(
f,0,10,62,72),s=f>76&&f<88?f%4<2?1:-1:0;return{...pose(DOWN(11,50,-14),k),hy:DOWN(11,50,-14).hy*k+(k>.9&&f%8<4?1:0),wy:k>.9?1:0,hx:DOWN(11,50,-14).hx*k+s,wx:-3*s,puff:k>.9&&f%8<4?.5:
0,tail:s}},fx:(d,f)=>{if(f>6&&f<68&&rim(d,9,55),f>68&&f<80&&drop(d,18,34+f%8*2.4),f>77&&f<90)for(let i=0;i<8;i++){const k=f-77-(i>>1);k>=0&&k<9&&raw(d,24+(i-3.5)*k*.7,22-k+k*k*.25,
"#7cc7ff")}}}),add("hungry","Hungry","Smells something. It was the desk",{len:96,pose:f=>{const x=keys(f,[0,0],[16,-4],[30,1],[44,-6],[60,-6],[80,0]),n=f<64&&f%6<3?1:0;return{hx:x,
hy:5*bump(f,2,12,60,74)+n,ha:-4+8*bump(f,2,12,60,74)*(f%32<16?1:-1)*.5,chew:f>48&&f<60?chew(f):0,wy:f>64&&f<67?-1:0,beak:0}},fx:(d,f)=>{if(f<64)for(const o of[0,16]){const k=(f+o)%
32;for(let i=0;i<4;i++)raw(d,-4+k*.4+i,40-k*.3+Math.sin((k+i)/2),"#ffe9a0")}}}),add("tummy","Hungry","Something growls. He greets it",{len:80,pose:f=>{const g=f>8&&f<30;return{...breathe(
f),sq:g&&f%4<2?-1:0,by:g&&f%4<2?1:0,e1:g?.4:0,face:f>34&&f<64?-1:f>31&&f<67?0:1,hy:3*bump(f,40,44,47,52),hx:2*bump(f,36,42,56,62)}},fx:(d,f)=>{f>7&&f<31&&shout(d,40,24,"GRRR",Math.
min(ramp(f,7,11),1-ramp(f,27,31)),"#ffd166")}}),add("plate","Hungry","Has licked the bowl clean. It was clean before",{len:80,item:"bowl",at:[9,55],bg:d=>ITEMS.bowl(d,9,55),pose:f=>{
const k=bump(f,0,8,48,58),s=Math.sin(f*.5);return{...pose({...DOWN(11,50,-12),hx:DOWN(11,50,-12).hx+2*s},k),beak:k>.8&&f%6<3?.4:0,face:f>60&&f<76?0:1,tail:k>.8&&f%8<4?1:0}},fx:(d,f)=>{
f>5&&f<54&&rim(d,9,55)}}),add("beg","Hungry","Looks up at you. More or less",{len:72,pose:f=>({...LIE,hy:0,ha:12,hx:1,e1:.15*Math.sin(TAU*f/36),e2:-.15*Math.sin(TAU*f/36),chew:f>40&&
f<60?chew(f):0,wx:f>20&&f<24?1:0,tail:wag(f,8,34)}),fx:(d,f)=>bubble(d,-8,4,15,12,(x,y)=>ITEMS.apple(d,x+7,y+10),bump(f,6,12,56,64))});const DEEP=40;add("over","Looking after him",
"Listens over the edge",{len:128,intro:{len:20,pose:f=>({sunk:DEEP*go(f,2,19),noshadow:1})},pose:f=>({sunk:DEEP-22*bump(f,26,44,88,104),noshadow:1,e1:.3*Math.sin(f/3)*bump(f,40,46,
80,86),e2:-.3*Math.sin(f/4)*bump(f,40,46,80,86),face:f>58&&f<80?0:1,wy:f>84&&f<87?-1:0}),outro:{len:20,pose:f=>({sunk:DEEP*(1-go(f,1,17)),noshadow:f<17?1:0})}}),add("full","Looking\
 after him","Has had enough. He is round now",{len:72,once:1,pose:f=>{const k=bump(f,2,12,54,68);return{sq:2*k,fat:k,by:Math.round(k),hy:1*k,puff:f>26&&f<34?1.2:0,beak:f>33&&f<40?.7:
0,wy:f>33&&f<38?-2:0,chew:f>44?chew(f):0,tail:wag(f,44,60)}},fx:(d,f)=>{f>33&&f<46&&shout(d,-4,20,"BURP",Math.min(ramp(f,33,36),1-ramp(f,42,46)),"#fff3d6")}}),add("ball","Looking a\
fter him","Heads the ball. It was an accident",{len:96,once:1,item:"ball",at:[12,55],pose:f=>{const n=[22,46].reduce((q,s)=>q+bump(f,s-5,s,s+1,s+7),0),l=bump(f,2,6,8,14);return{l1x:-8*
l,l1y:-2*l,hy:3*bump(f,14,18,19,22)-4*n,wy:f>21&&f<26||f>45&&f<50?2:0,e1:n>.6?.5:0,face:f>62&&f<78?0:1,tail:wag(f,62,86)}},fx:(d,f)=>{const[x,y]=f<7?[12,55]:f<22?[lerp(12,26,ramp(f,
7,22)),lerp(55,15,ramp(f,7,22))-14*arc(ramp(f,7,22))]:f<46?[26,15-26*arc(ramp(f,22,46))]:[lerp(26,12,Math.sqrt(ramp(f,46,64))),lerp(15,55,ramp(f,46,64)**2)-6*arc(ramp(f,64,74))];ITEMS.
ball(d,x,y,f<74?f*.3:22)}}),add("grow","Looking after him","Grows. Mostly the wool",{len:64,once:1,pose:f=>{const k=bump(f,6,20,40,54),s=f>6&&f<24&&f%4<2;return{zoom:1+.12*k,bulge:1.2*
k,sq:s?1:0,tail:wag(f,30,54),hy:-k}},fx:(d,f)=>twinkle(d,f%48,[[10,20,0],[58,26,10],[22,6,20],[50,46,28]])}),add("quiet","Looking after him","Is so quiet, he has forgotten where he\
 is",{len:160,pose:f=>({...breathe(f),...LIE,hy:5,chew:f>40&&f<90?chew(f):0,e2:f>110&&f<114?.4:0})}),add("homage","With the others","Bows, a little to the left of him",{len:64,pose:f=>{
const k=bump(f,4,16,44,58);return{...pose({hx:-7,hy:13,ha:-20,lean:-9,l1x:-4,l2x:-3},k),wy:k>.8?1:0,tail:k>.8&&f%8<4?1:0}}}),add("dine","With the others","Eats what is in front of \
him",{len:64,pose:f=>{const k=f<40?bump(f%20,2,7,9,14):0;return{...LIE,hy:5+9*k,hx:-1-3*k,ha:-6*k,chew:f%20>11||f>40?chew(f):0,tail:wag(f,44,60)}}}),add("sing","With the others","H\
ums, very low, with his mouth shut",{len:64,pose:f=>{const s=Math.sin(TAU*f/32);return{hy:-1,ha:6+3*s,puff:.5+.3*s,hx:Math.round(s),wx:Math.round(-s),tail:s>0?1:-1,e1:.1*s}},fx:(d,f)=>notes(
d,f,64,[[4,20,0,"#b496f5"],[0,24,32,"#ffd166"]])}),add("scared","With the others","What is it? Is it bad? Is it gone?",{pose:f=>{const s=f%4<2?1:0;return{hx:3-s,hy:5+s,by:2,wx:s?1:
-1,e1:-.7,e2:.9,sq:s,tail:-2,l1x:1+s,l2x:s,beak:.4,face:f%24<12?1:0}}}),add("flee","With the others","Runs. He can see it now, and it is worse",{speed:3,pose:f=>({...RUN(f),beak:1,
hy:RUN(f).hy-1,face:f%24<8?-1:1}),fx:(d,f)=>{puffs2(d,f);for(const o of[0,5]){const q=(f+o)%10;q<6&&drop(d,36+q*2,18-q)}}}),add("ko","With the others","Is knocked over like a table",
{len:48,once:1,pose:f=>{const k=go(f,2,12);return{rot:180*DEG*k,dy:-10*arc(ramp(f,2,12))+2*k,hy:18*k,hx:-8*k,lift:k>.92?2:0,eye:"x",beak:.4*k,l1y:-2*bump(f,26,29,30,34)}},fx:(d,f)=>{
dust(d,f-11,38,18),f>14&&stars3(d,f,62,27)}}),add("getup","With the others","Gets up, facing the same way, luckily",{len:48,once:1,pose:f=>{const k=1-go(f,8,20);return{rot:180*DEG*
k,dy:-12*arc(ramp(f,8,20))+2*k,hy:18*k,hx:-8*k,lift:k>.92?2:k<.02&&f<23?1:0,eye:f<8?"x":"wide",wy:f>22&&f<26?2:0,by:f>19&&f<23?2:0,wx:f>28&&f<38?f%4<2?2:-2:0,chew:f>38?chew(f):0}},
fx:(d,f)=>dust(d,f-20,38,14)}),add("leap","With the others","Steps off the edge without a care",{len:40,once:1,pose:f=>f>=12?{dy:-8,lift:f>16?2:1,eye:"wide",wy:f%4<2?1:0,l1x:-2,l2x:-1,
l3x:1,l4x:2,l1y:1,l2y:1,l3y:1,l4y:1,beak:f>16?.8:0,tail:-2,noshadow:1}:{dy:-8*go(f,8,12),l1x:-5*bump(f,0,5,6,11),l1y:-3*bump(f,0,5,6,11),l3x:-2*bump(f,2,6,7,11),chew:chew(f)}}),add(
"cheer","With the others","Cheers for whoever it was",{pose:f=>{const g=f%24,j=g>4&&g<18?arc((g-4)/14):0,low2=Math.max(bump(g,0,3,3,5),bump(g,17,19,19,23));return{dy:-7*j,by:2*low2,
hy:low2,wy:j>.1?g<11?1:-2:low2,beak:.8*bump(g,4,7,13,18),face:f<24?1-go(g,8,14):go(g,8,14),tail:2*Math.sin(TAU*g/24),e1:-.4*j,e2:.5*j}}}),add("hero","With the others","Stands with \
the heroes, looking the other way",{len:64,pose:f=>({...breathe(f),hy:-2,ha:5,sq:-1,face:-1,wx:1+(f%8<4?1:0),tail:f%16<8?1:0})}),add("slip","With the others","Slips on ice, one leg\
 after the other",{len:72,once:1,pose:f=>{const k=go(f,10,18)*(1-go(f,50,62)),s=f<14?Math.sin(f*1.6):0;return{lie:k>.55?1:0,l1x:-7*k+3*s,l2x:-4*k-3*s,l3x:4*k+3*s,l4x:7*k-3*s,hy:5*k,
by:k>.55?0:6*k,hx:2*s-2*k,wy:f>16&&f<20?2:0,wx:f<14?-2*s:0,e1:-.6*k,e2:.8*k,tail:2*k,chew:f>28&&f<48?chew(f):0}},fx:(d,f)=>dust(d,f-17,38,18)}),add("flute-wait","With the others","\
Waits with his pan pipes",{len:64,pose:f=>({...breathe(f),hy:1+(f%16<3?1:0),hx:1,e2:f>30&&f<36?.3:0,tail:f%16<8?1:0}),fx:(d,f,P)=>{const[x,y]=tip(P);ITEMS.pipes(d,Math.round(x)-1,Math.
round(y)+12)}}),add("greet","With the others","Good day. Good day to you too, lamp",{len:72,once:1,pose:f=>{const n=bump(f,14,18,20,26)+bump(f,28,32,34,40);return{face:f>6&&f<58?-1:
f>3&&f<61?0:1,hy:4*n,ha:8*n,wy:n>.6?1:0,beak:f>44&&f<52?.4:0,tail:wag(f,18,50)}}}),add("who","With the others","Feels who that is, with his nose",{len:80,once:1,pose:f=>{const s=f>
8&&f<48;return{hx:-5*bump(f,2,10,46,56),hy:s?keys(f,[8,0],[18,8],[28,-2],[38,6],[48,0]):0,wx:s&&f%6<3?-1:0,e1:.2,e2:f>50&&f<60?-.4:0,beak:f>56&&f<62?.5:0,tail:wag(f,54,72)}}}),add(
"barrier","With the others","Doesn't move. Has not noticed",{len:96,pose:f=>({...breathe(f),chew:chew(f),e2:f>50&&f<54?.4:0,hy:f>70&&f<80?1:0,dx:f%32<3?1:0})}),add("spat","With the\
 others","Spits, and gets the wrong one",{len:56,once:1,pose:f=>{const p=bump(f,2,12,16,18),s=bump(f,16,18,22,30);return{puff:1.7*p,ha:12*p-6*s,hx:2*p-4*s,e1:-.6*p,e2:.8*p,beak:.6*
s,chew:f>36?chew(f):0}},fx:(d,f)=>{const k=f-17;k>=0&&k<16&&spitball(d,10-k*1.5,34-6*arc(k/24)+k*.4)}}),add("flakes","In winter","Is snowed on, and notices in spring",{len:160,once:1,
pose:f=>{const k=ramp(f,10,110)*(f<124?1:0),s=f>122&&f<138?f%4<2?1:-1:0;return{...breathe(f),hy:Math.round(2*k),chew:f<110?chew(f):0,hx:2*s,wx:-3*s,ha:7*s,tail:2*s}},onHead:(d,X,f)=>{
const h=f<124?Math.round(5*ramp(f,14,110)):0;h>0&&(h<3?(d2,c,fn)=>{const l=layer();fn(l),l.forEach((v,i)=>{v&&(d2[i]=WHITE)})}:flat)(d,FUR,l=>{for(let i=-6;i<=6;i++){const q=Math.round(
h*Math.sqrt(1-(i/7)**2));q>0&&rect(l,X(25+i),19-q,1,q)}})},neck:(d,f)=>{const h=f<124?Math.round(3*ramp(f,24,116)):0;h>0&&(h<3?(d2,c,fn)=>{const l=layer();fn(l),l.forEach((v,i)=>{v&&
(d2[i]=WHITE)})}:flat)(d,FUR,l=>{for(let i=0;i<18;i++)rect(l,34+i,35-Math.round(h*arc(i/17)),1,h)})},fx:(d,f)=>{if(f<116)for(let i=0;i<9;i++){const q=(f+i*13)%64,y=-14+q,x=12+i*6+Math.
round(2*Math.sin(q/7));y<(x>18&&x<52?16:54)&&f-q<100&&raw(d,x,y,WHITE)}for(let i=0;i<16;i++){const k=f-123;k>=0&&k<12&&rect(d,34+(i-7.5)*(1.6+k*.35),22+i%4*4-k+k*k*.22,2,2,WHITE)}}});
const heap=(d,x,y,k)=>flat(d,FUR,l=>{k>0&&ell(l,x,y-4*k,9*k,5*k),k>.5&&ell(l,x-5,y-9*k-4,3.6,5),k>.8&&(ell(l,x-8,y-17,4.6,3.6),rect(l,x-11,y-23,2,4),rect(l,x-6,y-23,2,4))});add("sn\
owllama","In winter","Builds a llama out of snow. It sees better than he does",{len:176,once:1,pose:f=>{const w=f<90,s=Math.sin(f*.45);return{...w?pose({hx:-2+s,hy:9+3*s,ha:-8},bump(
f,0,8,78,90)):{},l1x:w?-4*Math.max(0,s):0,l1y:w?-2*Math.max(0,s):0,tail:wag(f,104,130),hy:w?(9+3*s)*bump(f,0,8,78,90):4*bump(f,132,137,140,146)}},bg:(d,f)=>{const k=Math.min(ramp(f,
4,88),1),m=1-go(f,160,175);if(k*m>.05){const t=layer();heap(t,2,55,k),f>92&&(rect(t,-9,37,1,2,INK),rect(t,-5,37,1,2,INK),rect(t,-8,40,3,1,INK)),lower(d,t,26*(1-m))}}}),add("skate",
"In winter","Skates. He has no idea",{len:48,speed:1.6,pose:f=>{const s=Math.sin(TAU*f/48);return{l1x:-3+2*s,l3x:1+2*s,l2x:1-2*s,l4x:5-2*s,l4y:s>.3?-2:0,l2y:s<-.3?-2:0,dy:-1,lean:-2,
hy:1,hx:-1,wx:2,wy:f%8<4?-1:0,tail:s>0?2:-1,chew:chew(f)}},fx:(d,f,P)=>{for(const i of[1,3,0,2]){const[x,y]=joints(P,i).foot;rect(d,Math.round(x-1.8)-2,Math.round(y)-.6+P.dy+1,7,1,
i%2?"#8fb2d6":"#d8f0ff")}for(const o of[0,8]){const q=(f+o)%16;q<7&&raw(d,52+q*2,54-q*.6,"#d8f0ff")}}}),add("icicle","In winter","His breath freezes, and he bites it off",{len:112,
once:1,pose:f=>{const b=[8,26,44].reduce((n,s)=>n+bump(f,s,s+4,s+6,s+10),0),c=bump(f,72,76,78,82);return{...breathe(f),puff:.8*b,beak:c>.5?.5:0,hy:2*c,wy:0,chew:f>80&&f<104?chew(f):
0,tail:wag(f,86,104)}},fx:(d,f,P)=>{for(const s of[14,32,50]){const k=f-s;k>=0&&k<12&&ell(d,10-k*.9,34-k*.3,2.4-k*.16,2-k*.14,"#e8f2ff")}const n=Math.floor(7*ramp(f,18,66));if(f<77&&
n){const[x,y]=tip(P);flat(d,["#8fc4ee","#d8f0ff",WHITE],l=>{rect(l,Math.round(x)+3,Math.round(y)+3,2,Math.ceil(n/2)),rect(l,Math.round(x)+3,Math.round(y)+3,1,n)})}}}),add("off","Sw\
itched off","Puts the light out. For the others",{len:72,once:1,hold:1,pose:f=>{const n=bump(f,14,18,20,26);return{...f<40?{hy:3*n,hx:-2*n}:{hy:4*go(f,40,56),hx:-1*go(f,40,56),lie:f>
55?1:0,by:f>55?0:7*go(f,40,55)},beak:f>26&&f<38?.7:0,puff:0}},fx:(d,f)=>{f>58&&snore(d,f+150,37,24)}}),add("bonk","With the others","The way ends here, it seems",{len:32,once:1,pose:f=>{
const h=bump(f,0,2,4,10);return{hx:4*h,dx:-2*bump(f,0,1,3,8),wy:h>.5?-2:f>8&&f<12?2:0,e1:h>.4?.5:0,by:h>.5?1:0,chew:f>20?chew(f):0}},fx:(d,f)=>{if(f<7)for(const[i,j]of[[0,-5],[-3,0],
[0,5]])rect(d,12+i-(f>>1),31+j*(1+f*.15),1,1,WHITE)}});const CUT=d=>d.map((c,i)=>i>=8008?0:c),scene=(d,f,L,fn,x=4)=>rises(d,go(f,0,12)*(1-go(f,L-13,L-1)),x,fn),E=(id,name,len,def)=>add(
id,EGG,name,{len,once:1,keep:1,...def}),NIGHT=["#1c2036","#2d3557","#4d5a8c"],STONE=["#6d6a80","#9d9ab2","#cfcde0"],VELVET=["#6d1226","#a81b2c","#d62f3f"],nods=(f,...l)=>l.reduce((n,a)=>n+
bump(f,a,a+4,a+5,a+10),0),boxed=(l,x,y,w,h,C)=>part(l,m=>rect(m,x,y,w,h),C,{tidy:!1}),hits=(d,f,at2,x,y)=>{const k=f-at2;if(k>=0&&k<7)for(const[i,j]of[[-4,-4],[4,-4],[-5,2],[5,2],[
0,-6]])rect(d,Math.round(x+i*(1+k*.25)),Math.round(y+j*(1+k*.25)),1,1,WHITE)},window2=(d,t,x,y,w,h)=>{for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++){const i=(v+20)*104+u+16,c=t[i];c&&
(d[i]=c)}},LEAVES=["#1f5a3c","#2f7d4c","#4ea35c","#86c66e"],crown2=(l,bs,C=LEAVES)=>{const on=(k,dx,dy,c)=>bs.forEach(([x,y,r])=>ell(l,x+dx*r,y+dy*r,r*k,r*k*.86,c));on(1,0,0,C[0]),
on(.86,-.1,-.14,C[1]),on(.56,-.26,-.34,C[2]),bs.forEach(([x,y,r],n)=>{for(let i=0;i<r*2.2;i++){const a=i*2.4+n,q=r*(.3+.62*((i*7+n*3)%10)/10),u=x+q*Math.cos(a),v=y+q*.84*Math.sin(a);
rect(l,Math.round(u),Math.round(v),2,1,v-y<-r*.2&&u<x+r*.3?C[3]:v<y+r*.3?C[2]:C[1])}})},BILLOW=[[0,0,12],[-13,4,9],[12,5,9],[-9,-11,9],[6,-8,9],[-20,-6,6],[18,-3,6],[-8,-20,7],[-3,
9,8],[7,4,10],[9,10,7],[-18,9,6]],puffed=(d,q,c=["#8f8bab","#c9c5dd","#f1eefb"])=>{if(q<0||q>22)return;const k=Math.min(1,(q+2)/4),t=Math.max(0,(q-8)/14);t<.2?part(d,l=>BILLOW.forEach(
([x,y,r])=>ell(l,35+x*k,38+y*k,r*k,r*.9*k)),c):BILLOW.forEach(([x,y,r],i)=>{const z=r*(.85-t*.85);z>1&&part(d,l=>ell(l,35+x*(1+t*.7),38+y*(1+t*.5)-8*t,z,z*.9),c,{tidy:!1})})},again=(P,o,outfit)=>{
const l=layer();return figure(l,{...P},{colour:o.colour,outfit}),l};E("cousin","A relative of somebody",152,{pose:f=>{const s=f>58&&f<116;return{...breathe(f),dx:s?Math.round(5*Math.
sin(TAU*(f-58)/58)):0,dy:s&&f%8<4?-1:0,e1:0,hy:0}},fx:(d,f,P,o)=>{const k=go(f,10,48)*(1-go(f,126,146));if(k<=.02)return;const C=coat(o),x=P.dx,y=P.dy,b=Math.round(lerp(27,56,k)),sw=f>
58&&f<116?Math.round(1.6*Math.sin(f/3)):0,w=lerp(8,21,k),c=lerp(26,33,k)+x,top=17+y-Math.round(2*k),q=form(d,l=>{ell(l,c,top+w*.62,w*.86,w*.7),poly(l,[[c-w*.84,top+w*.5],[c+w*.84,top+
w*.5],[c+w+sw,b],[c-w+sw,b]])},C,{k:2});for(let i=-5;i<=5;i++){const u=c+i*w/5.6,n=b-top;for(const[p,r]of[[.24+.07*(i&1),.5],[.62+.06*(i%3),.9]])for(let j=Math.round(n*p);j<n*r;j++){
const X=Math.round(u+sw*j/n),z=(top+j+20)*104+X+16;q[z]&&(d[z]=C[1])}}if(k>.7){const up=go(f,40,50)*(1-go(f,122,130)),h=layer();part(h,l=>{rect(l,c-9,top+1,19,2)},NAVY,{tidy:!1}),part(
h,l=>{ell(l,c,top-2,6,5),rect(l,c-6,top-2,13,3)},NAVY,{tidy:!1}),rect(h,c-6,top,13,1,REDS[1]);const lim=top+3;for(let i=0;i<h.length;i++){const j=i+Math.round(9*(1-up))*104;h[i]&&(j/
104|0)-20<lim&&(d[j]=h[i])}up>.9&&(flat(d,["#17131f"],l=>{rect(l,c-8,top+8,6,5),rect(l,c+3,top+8,6,5),rect(l,c-2,top+9,5,1)}),rect(d,c-7,top+9,2,1,"#8be0da"),rect(d,c+4,top+9,2,1,"\
#8be0da"))}says2(d,f,58,84,58,2,"BIBBLE",-1),says2(d,f,90,114,58,2,"GIBBER",-1)}}),ITEMS.flask=(d,x,y)=>{part(d,l=>{rect(l,x-1,y-9,3,4),ell(l,x+.5,y-3,4,3.6)},["#7a4aa8","#b07be0",
"#e2c4ff"],{tidy:!1}),rect(d,x-1,y-10,3,1,WOOD[1]),rect(d,x-1,y-4,1,2,WHITE)},E("emperor","He used to be somebody",184,{item:"flask",at:[9,55],back:"gone",dress:f=>f>47&&f<152?{outfit:"\
rug"}:null,pose:f=>{const g=glide(f,[0,{}],[7,DOWN(10,48)],[20,{ha:20,hy:-2,hx:2}],[38,{ha:20,hy:-2,hx:2}],[44,{}],[184,{}]),E2=f>62&&f<146;return{...g,puff:f>38&&f<46?1.6:0,by:f>40&&
f<48?1:0,...E2?{hy:-3,ha:8,face:f>92&&f<118?0:1,l1x:-4*bump(f,66,72,84,90),l1y:-4*bump(f,66,72,84,90),tail:1}:{},beak:f>98&&f<112?.6:f>21&&f<36&&f%8<4?.3:0,chew:f>168?chew(f):0}},held:(d,f,P)=>{
if(f<7||f>41)return;const[x,y]=tip(P),k=1-ramp(f,36,41);k>.1&&grow(d,k,x,y,l=>f<18?ITEMS.flask(l,x,y+9):inFrame(x,y,-1.9,0,0,()=>ITEMS.flask(l,0,9)))},onHead:(d,X,f)=>{f>47&&f<152&&
hatArt(d,HATS.crown,26,17,!1)},fx:(d,f)=>{f<7&&ITEMS.flask(d,9,55),puffed(d,f-45,["#7a4aa8","#b07be0","#e2c4ff"]),puffed(d,f-148,["#7a4aa8","#b07be0","#e2c4ff"]),says2(d,f,92,122,40,
2,"BOOM BABY",-1)}}),E("player","The best player of 1997",160,{pose:f=>{const on=f>26&&f<138,b=on&&f%8<3;return{hy:b?3:0,hx:b?-2:0,wy:on&&!b?-1:0,by:b?1:0,tail:on?f%16<8?2:-2:0,l1y:on&&
f%16<4?-2:0,...f>98&&f<118?{face:0,beak:.7,hy:-2,hx:1}:{}}},bg:(d,f)=>scene(d,f,160,l=>{boxed(l,-15,16,27,41,["#23263a","#3a3f5c","#6b7298"]),rect(l,-13,18,23,2,GOLD[0]),word(l,-12,
24,"MP3","#4dff6a"),rect(l,-14,22,24,1,INK);for(let i=0;i<8;i++){const on=f>26&&f<138,h=on?2+Math.round(9*Math.abs(Math.sin(f*(.21+i*.043)+i*2.1))):1;for(let j=0;j<h;j++)rect(l,-13+
i*3,44-j,2,1,j>8?REDS[1]:j>5?GOLD[1]:"#4dff6a")}rect(l,-13,47,23,1,INK),f>20&&rect(l,-13+Math.round(21*ramp(f,26,138)),46,2,3,WHITE);for(let i=0;i<4;i++)rect(l,-13+i*6,51,4,3,i===1&&
f>22&&f<30?GOLD[1]:"#9aa1c4")},-2),fx:(d,f)=>{f>30&&f<136&&notes(d,f,64,[[10,16,0,"#4dff6a"],[14,10,24,GOLD[1]]]),says2(d,f,98,122,42,4,"YEEHAA",-1)}}),E("credits","Those responsib\
le",184,{pose:f=>({...breathe(f),face:f>118&&f<150?0:1,chew:f<60||f>124?chew(f):0,hx:f>124&&f<146?3:0,tail:wag(f,60,80),e2:f>92&&f<98?.4:0}),bg:(d,f)=>{scene(d,f,184,l=>{boxed(l,-14,
-16,84,74,["#0d0b12","#17131f","#2b2637"]);const t=[[16,60,["DIRECTED BY","40 LLAMAS"]],[66,110,["AND ONE WHO","CAN NOT SEE"]],[116,164,["WE ARE SORRY"]]].find(([a,b])=>f>a&&f<b);t&&
t[2].forEach((s,i)=>{let x=28-([...s].reduce((n,k)=>n+(k===" "?3:LETTERS[k][0].length+1),0)>>1);for(const p of MIRROR?s.split(" ").reverse():s.split(" "))word(l,x,-10+i*9,p,GOLD[1]),
x+=[...p].reduce((n,k)=>n+LETTERS[k][0].length+1,3)})},28),[[60,1,1],[0,4,-1]].forEach(([x,k,m],i)=>{const t=ramp(f,66+i*20,90+i*20)*(1-ramp(f,148,172)),u=x+m*24*(1-t),l=layer();t>
0&&(mirrored(l,u,m<0,n=>criaAt(n,u,55,f,{kind:k,walk:t<1,wag:t>=1,open:t>=1&&f%24<6})),window2(d,l,-13,-15,82,72))})}}),E("drama","Such a drama",176,{pose:f=>{const a=bump(f,18,26,
50,58),b=bump(f,60,68,78,82),k=go(f,82,94)*(1-go(f,134,146));return{face:f>62&&f<80?0:1,hy:-3*a-2*b+18*k,hx:2*a-8*k,ha:16*a,l1x:-5*a,l1y:-9*a,beak:a>.5&&f%10<6?.8:b>.6?.9:.3*k,rot:180*
DEG*k,dy:-10*arc(k)+2*k,lift:k>.92?2:0,eye:f>112&&f<122?"open":"shut",wy:f>145&&f<149?2:0,...f>152&&f<168?{face:0,hy:6*bump(f,152,157,161,167),ha:0}:{},l3y:-3*bump(f,100,103,104,108)}},
bg:(d,f)=>scene(d,f,176,l=>{boxed(l,-14,14,13,43,VELVET),boxed(l,58,14,13,43,VELVET);for(const x of[-11,-7,61,65])rect(l,x,18,1,38,VELVET[0]);boxed(l,-15,0,88,15,VELVET);for(let i=0;i<
11;i++)ell(l,-11+i*8,14,3.4,3,VELVET[2]),rect(l,-15+i*8,2,1,12,VELVET[0]);rect(l,-15,1,88,2,GOLD[1])},28),fx:(d,f)=>{if(dust(d,f-93,38,18),says2(d,f,26,54,48,16,"ALAS",-1),f>106){const t=ramp(
f,106,116),u=ramp(f,134,143),l=layer();ITEMS.rosa(l,lerp(lerp(60,40,t),14,u),lerp(lerp(56,43,t),55,u)-26*arc(t)-7*arc(u)),lower(d,l,14*go(f,160,173))}}}),ITEMS.rosa=(d,x,y)=>{flat(
d,GREEN,l=>{line(l,x-4,y,x+3,y-3),rect(l,x-2,y-3,2,1)}),part(d,l=>ell(l,x+4.5,y-4,2.4,2.4),REDS,{tidy:!1})};const flipped=(d,l,c,k=0)=>{for(let y=0;y<80;y++)for(let x=0;x<104;x++){
const q=l[y*104+x];if(!q)continue;const u=Math.round(2*(c+16)-x+k);u>=0&&u<104&&(d[y*104+u]=q)}},OTHER=o=>o.colour==="cream"?"choc":"cream";E("two","Which way?",176,{pose:f=>{const p=f>
74&&f<116,s=p?[0,1,2,2,1,0,0,0][(f>>2)%8]:0;return{...breathe(f),dx:p?-s:0,lean:p?-s:0,hx:-2*bump(f,58,62,66,72),beak:f>58&&f<72&&f%6<3?.5:0,l3x:p?2*s:0,face:f>122&&f<152?-1:f>119&&
f<155?0:1,hy:3*nods(f,128,140),chew:f<28?chew(f):0,e2:f>36&&f<44?-.5:0,tail:p?1:0}},bg:(d,f,P,o)=>{const k=go(f,20,40)*(1-go(f,154,170));if(k<.02)return;const l=layer(),g=f+24,p=f>
74&&f<116,s=p?[2,1,0,0,0,0,1,2][(f>>2)%8]:0;figure(l,{...REST,eye:"calm",sq:g%48<20?1:0,dx:-s,lean:-s,hx:0,hy:3*nods(f,134,146),chew:f>44&&f<58?chew(f):0,beak:f>64&&f<78&&f%6<3?.5:
0,face:f>122&&f<152?-1:1},{colour:OTHER(o),outfit:"plain"});const t=layer();flipped(t,l,45),lower(d,t,48*(1-k))},fx:(d,f)=>{says2(d,f,56,76,-4,2,"LEFT",-1),says2(d,f,62,82,54,2,"LE\
FT",1)}}),ITEMS.scales=(d,x,y)=>flat(d,GOLD,l=>{rect(l,x-9,y-4,19,1),rect(l,x,y-6,1,3),rect(l,x-9,y-1,7,2),rect(l,x+3,y-1,7,2)}),E("justice","Blind, as it should be",176,{item:"sca\
les",at:[6,55],pose:f=>{const pk=bump(f,0,6,8,16)+go(f,164,170)*(1-go(f,175,176));if(f<16||f>162)return pose(DOWN(7,49),f<16?bump(f,-1,6,8,16):go(f,163,170));const up=go(f,18,28)*(1-
go(f,152,162)),b=bump(f,116,122,126,132)+bump(f,134,138,142,148);return{dy:-14*up,hy:-1+3*b,hx:-3*b,ha:4*Math.sin(TAU*f/48)*(f<100?1:0),e1:f>40&&f<60?.3:0,e2:f>62&&f<82?-.3:0,chew:f>
124&&f<156?chew(f):0,tail:wag(f,146,158),noshadow:1}},bg:(d,f)=>rises(d,go(f,18,28)*(1-go(f,152,162)),38,l=>{boxed(l,18,42,40,3,STONE),boxed(l,21,45,34,12,STONE),word(l,26,48,"JUST\
ICE",STONE[0])}),fx:(d,f,P)=>{for(const[m,at2,x2,y2]of[[-1,120,-5,38],[1,138,22,39]]){const g=f-at2,h=y2-2.4*g+.26*g*g;if(g<0||g>20)continue;const b=layer();(m<0?ITEMS.apple:ITEMS.
yuzu)(b,Math.round(x2+(m<0?-.4:-.9)*g),Math.round(Math.min(h,55))),lower(d,b,Math.max(0,h-55))}if(f<8||f>170)return ITEMS.scales(d,6,55);if(f<30||f>148){const[x2,y2]=tip(P);return ITEMS.
scales(d,Math.round(x2)-1,Math.round(y2)+6)}const[x,y]=tip(P),a=f<110?.34*Math.sin(TAU*f/36)*(1-ramp(f,84,104))+.3*go(f,88,104):.3-.6*go(f,120,128)+.3*go(f,138,146),u=Math.round(x)-
1,v=Math.round(y)+3;grow(d,1,u,v-3,l=>{part(l,m=>{rect(m,u-1,v-4,3,4),line(m,u-12*Math.cos(a),v+12*Math.sin(a),u+12*Math.cos(a),v-12*Math.sin(a),1,3)},GOLD,{tidy:!1});for(const m of[
-1,1]){const p=Math.round(u+m*12*Math.cos(a)),q=Math.round(v-m*12*Math.sin(a))+1;line(l,p,q,p-5,q+7,GOLD[0]),line(l,p,q,p+5,q+7,GOLD[0]);{const t=ramp(f,m<0?32:38,m<0?42:48);t>0&&f<
(m<0?120:138)&&(m<0?ITEMS.apple:ITEMS.yuzu)(l,p,lerp(-24,q+8,t*t))}part(l,t=>{rect(t,p-6,q+8,13,2),rect(t,p-4,q+10,9,1)},GOLD,{tidy:!1})}})}});const CANDY=[REDS[1],GOLD[1],BLUE[1],
ROSE[1],GREEN[1],"#8b62e0"];ITEMS.bat=(d,x,y)=>{flat(d,WOOD,m=>rect(m,x-10,y-1,21,2));for(let i=-8;i<10;i+=4)rect(d,x+i,y-1,2,2,REDS[1])},E("swing","Three goes",184,{item:"bat",at:[
6,55],pose:f=>{if(f<24)return pose(DOWN(14,50),bump(f,0,8,11,22));if(f>122&&f<138)return pose(DOWN(14,50),bump(f,122,129,131,138));const s=[30,58,86].map(a2=>bump(f,a2,a2+6,a2+7,a2+
9)),w=[30,58,86].map(a2=>bump(f,a2+7,a2+9,a2+11,a2+18)),a=s[0]+s[1]+s[2],b=w[0]+w[1]+w[2];return{ha:18*a-26*b,hx:3*a-4*b,hy:-2*a+3*b,lean:-3*b,face:f>106&&f<124?0:1,by:f>139&&f<144?
3:0,wy:f>139&&f<146?2:0,chew:f>154?chew(f):0,...f>154&&f<172?{hy:8*bump(f,154,160,166,172),hx:-4*bump(f,154,160,166,172)}:{},tail:wag(f,150,170,2)}},bg:(d,f)=>{const dn=go(f,4,22),
y0=lerp(-30,-5,dn),a=.16*Math.sin(f/7)+(f>95&&f<125?.5*Math.sin((f-95)/5)*(1-ramp(f,95,125)):0);if(f<138){const k=f<130?0:(f-130)**2*.4;inFrame(22,y0-24,a*(f<130?1:0),0,0,()=>{{const r=f<
130?0:(f-129)*5;22-r>-8&&line(d,0,-8,0,22-r,WOOD[1])}const l=layer();inFrame(0,24+k,0,0,0,()=>{part(l,m=>{ell(m,0,4,7,4),poly(m,[[-7,4],[-5,-5],[-2,-5],[-2,4]]);for(const x of[-5,3])
rect(m,x,7,3,4);rect(m,5,-1,3,3)},ROSE,{tidy:!1});for(const[y,c]of[[1,GOLD[1]],[4,TEAL[1]],[6,"#8b62e0"]])rect(l,-5,y,11,1,c)}),l.forEach((c,i)=>{c&&(d[i]=c)})})}},held:(d,f,P)=>{if(f<
9||f>129)return;const[x,y]=tip(P);inFrame(x,y,P.ha*DEG*1.4*(f>24&&f<122?1:0),0,0,()=>ITEMS.bat(d,-7,0))},fx:(d,f)=>{(f<9||f>129)&&ITEMS.bat(d,6,55),hits(d,f,139,24,14);for(let i=0;i<
16;i++){const k=f-139;if(k<0)break;const t=clamp(k/(12+i%5)),x=23+(i-7.5)*3.6*t,y=lerp(14,54-i%3,t*t)-10*arc(t)*hash(i+3);(f<160?1:1-ramp(f,160+i,166+i))>.3&&!(t>=1&&x>24&&x<52&&!1)&&
(rect(d,Math.round(x),Math.round(y),3,2,CANDY[i%6]),rect(d,Math.round(x)-1,Math.round(y),1,1,WHITE))}for(const a of[40,68,96]){const k=f-a;if(k>=0&&k<5)for(let i=0;i<5;i++)raw(d,-2+
i*2,38-i*5+k,WHITE)}}});const ABBEY={at:f=>-14*ramp(f,24,64)+14*ramp(f,100,140),still:f=>f>63&&f<101,legs:f=>{const go2=f<64?step(f-24,.35,16,3):step(-(f-100),.35,16,2),P=feet([-5,
-3],[4,0],[-4,0],[5,0]),k=bump(f,58,64,100,106);return Object.fromEntries(Object.keys(P).map(n=>[n,lerp(go2[n],P[n],k)]))}};E("abbey","Across the road",168,{pose:f=>{const w=f>23&&
f<141,moves=w&&!ABBEY.still(f);return{...w?ABBEY.legs(f):{},dx:ABBEY.at(f),hy:moves&&f%16<4?1:0,tail:moves&&f%16<8?1:0,face:f>78&&f<94?0:1,wy:f>70&&f<73?-1:0,e2:f>78&&f<94?.3:0,chew:f>
144&&f<158?chew(f):0}},bg:(d,f,P,o)=>{o.plain&&scene(d,f,168,l=>{for(let i=-3;i<=3;i++)poly(l,[[32+i*13,53],[38+i*13,53],[39+i*14,57.9],[32+i*14,57.9]],"#cfcdd8")},36)},fx:(d,f)=>{
if(f>12&&f<155){const t=layer(),far2=30*(1-ramp(f,16,62))+30*ramp(f,102,144);[[60,1],[74,2],[88,0]].forEach(([x,k],i)=>criaAt(t,x+ABBEY.at(f)+6+far2*(1+i*.1),55,f+i*5,{kind:k,walk:!ABBEY.
still(f),up:f>72&&f<98?1:0})),window2(d,t,-14,-18,100,75)}if(f>66&&f<72)for(let i=0;i<d.length;i++){const x=i%104-16,y=(i/104|0)-20;x>=-14&&x<86&&y>=-18&&y<57&&(f<69?(x+y)%2:(x+2*y)%
5===0)&&(d[i]=WHITE)}says2(d,f,78,98,34,2,"AGAIN?",-1)}}),E("selfie","They came for the ruins",160,{pose:f=>{const k=bump(f,24,50,110,128);return{face:f>40&&f<118?0:1,hx:6*k,hy:0*k,
chew:f>44&&f<116?chew(f):0,ha:f>84&&f<104?6:0,dx:Math.round(-2*k),...f>24&&f<44?step(f,.3,10,2):{},tail:wag(f,60,100)}},fx:(d,f)=>{if(bump(f,56,62,100,108)>.1)for(const[x,y,i,j]of[
[-10,-14,1,1],[81,-14,-1,1],[-10,53,1,-1],[81,53,-1,-1]])rect(d,i>0?x:x-7,y,8,2,WHITE),rect(d,x,j>0?y:y-6,2,8,WHITE);if(f>60&&f<100&&f%12<6&&ell(d,76,-9,1.6,1.6,REDS[1]),f>78&&f<82)
for(let i=0;i<d.length;i++){const x=i%104-16,y=(i/104|0)-20;x>=-14&&x<86&&y>=-18&&y<57&&(x+y)%2&&(d[i]=WHITE)}}}),ITEMS.rug=(d,x,y)=>{part(d,l=>{rect(l,x-5,y-4,11,5)},VELVET,{tidy:!1}),
ell(d,x+4,y-1.5,1,1,GOLD[1]),rect(d,x-3,y-4,1,5,GOLD[1])};const rugAt=(d,x,y,w,f,k)=>{const C=VELVET,q=(i,o)=>Math.round(y+k*1.8*Math.sin((i-f*1.4)/7)+o);flat(d,C,l=>{for(let i=-w;i<=
w;i++)rect(l,x+i,q(i,0),1,3)});for(let i=-w;i<=w;i++)(i+99)%5<2&&rect(d,x+i,q(i,1),1,1,GOLD[1]),(i===-w+2||i===w-2)&&rect(d,x+i,q(i,0),1,3,GOLD[1]);for(const m of[-1,1])for(let j=0;j<
3;j++)rect(d,x+m*(w+1),q(m*w,j)+(j%2?1:0),2,1,GOLD[2])};E("carpet","It still flies",184,{item:"rug",at:[9,55],pose:f=>{const u=go(f,38,66)*(1-go(f,134,160)),h=bump(f,16,22,24,30),t=f>
60&&f<140;return{dy:-20*u-5*arc(ramp(f,22,30))+(t?Math.round(1.6*Math.sin(f/6)):0)-(f>26&&f<172?2:0)-0*h,hy:f<14?14*bump(f,0,5,8,14):0,hx:f<14?-6*bump(f,0,5,8,14):t?-2:0,lift:t&&f>
76&&f<118?2:t&&f>72&&f<122?1:0,eye:f<96?"wide":"happy",wx:t?1:0,wy:t&&f%6<3?-1:0,beak:f>98&&f<114?.5:0,by:f>34&&f<44?1:0,l1x:-2*u,l3x:2*u,tail:u>.5&&f%8<4?1:0,face:f>98&&f<112?0:1,
noshadow:f>40&&f<158?1:0}},bg:(d,f,P)=>{if(f>56&&f<144)for(const[x,y,v]of[[80,-10,1.1],[120,10,.8],[150,-4,1]]){const u=(x-(f-56)*v*1.4+200)%130-26,k=Math.min(1,(f-56)/10,(144-f)/10,
(u+14)/8,(84-u)/8);k>.2&&grow(d,k,u,y,l=>{rect(l,u-6,y,13,3,"#dfe6fb"),rect(l,u-3,y-2,7,2,"#dfe6fb")})}},fx:(d,f,P)=>{if(f<10||f>175)return ITEMS.rug(d,9,55);const w=Math.round(lerp(
4,24,go(f,10,20)*(1-go(f,166,175)))),on=f>28&&f<162;rugAt(d,Math.round(lerp(9,36,go(f,10,20)*(1-go(f,166,175)))),on?55+P.dy+1:54,w,f,go(f,30,44)*(1-go(f,150,164)))}});const tub=(d,back2)=>{
if(back2===1)return;const l=layer();part(l,m=>poly(m,[[-15,45],[6,45],[3,56.9],[-12,56.9]]),SILVER,{tidy:!1}),part(l,m=>rect(m,-16,44,23,2),SILVER,{tidy:!1}),rect(l,-15,45,21,1,"#3\
f8fd6");for(const[x,w]of[[-13,4],[-5,6],[3,2]])rect(l,x,45,w,1,"#a9dcf8");for(const y of[49,53])rect(l,y>50?-12:-13,y,y>50?15:17,1,SILVER[0]);rect(l,-9,47,2,9,WHITE);for(const x of[
-16,6])rect(l,x,46,1,2,SILVER[0]);for(let i=0;i<l.length;i++)l[i]&&i%104<102&&(d[i+2]=l[i])};E("mop","Somebody had to",184,{pose:f=>{const in1=bump(f,26,34,46,52),dn=bump(f,60,68,118,
126),k=Math.max(in1,dn),s=Math.sin((f-68)*.4),w=bump(f,138,142,152,158),dx=keys(f,[12,0],[26,-12],[50,-12],[62,5],[68,5],[116,17],[122,17],[138,0]);return{...f>12&&f<26?step(f,.9,14,
3):f>50&&f<62||f>68&&f<116?step(-f,.8,14,2):f>122&&f<138?step(f,.9,14,3):{},dx,bow:k>.5?1:0,hx:-17*in1+(-13+4*s)*dn,hy:(19+(f>36&&f<45&&f%6<3?-3:0))*in1+23*dn,lean:-5*k,wx:dn>.5?Math.
round(-2*Math.cos((f-68)*.4)):w>.3?f%4<2?3:-3:0,bulge:Math.max(dn,.6*in1)+(f>45&&f<68?.5:0),ha:w>.3?f%4<2?9:-9:0,tail:dn>.5?s>0?1:-1:0,face:f>160&&f<176?0:1}},bg:(d,f)=>sunk(d,go(f,
0,12)*(1-go(f,170,183)),14,tub),fx:(d,f,P)=>{if(f>27&&f<50){const l=layer();tub(l);const e=6968;for(let i=e;i<l.length;i++)l[i]&&(d[i]=l[i])}if(f>35&&f<50)for(let i=0;i<6;i++){const q=(f-
35+i*3)%9;drop(d,-5+(i-2.5)*(2+q*.5),44-5*arc(q/9)+q*.4)}if(f>50&&f<68)for(let i=0;i<3;i++)drop(d,CX+P.hx+P.dx+(i-1)*5,Math.min(54,38+(f*2+i*5)%14));const n=26*ramp(f,66,116)*(1-go(
f,168,180));if(n>1&&rect(d,6,56,Math.round(n),1,"#8be0da"),f>120&&f<168&&twinkle(d,f,[[10,50,0],[20,53,20],[30,50,34]],"#d8f3ff"),f>138&&f<162)for(let i=0;i<9;i++){const q=(f-138+i*
3)%14;drop(d,26+(i-4)*(1.4+q*.5),24+q*1.8-4*arc(q/14))}says2(d,f,158,178,40,6,"NEXT",-1)}});const TOWER=l=>{boxed(l,6,34,54,24,STONE);for(let r=0;r<6;r++)for(let i=-1;i<8;i++){const a=Math.
max(6,6+i*8+r%2*4),b=Math.min(60,13+i*8+r%2*4),y=35+r*4;if(b-a<1)continue;const n=(i*5+r*3)%7;rect(l,a,y,b-a,3,n===1?"#aeabc2":n===4?"#8d8aa4":STONE[1]),rect(l,a,y,b-a,1,n===1?STONE[2]:
"#b4b1c8"),rect(l,a,y+3,b-a,1,STONE[0]),b<60&&rect(l,b,y,1,4,STONE[0])}part(l,m=>{ell(m,41,45,4,4),rect(m,37,45,8,8)},NIGHT,{tidy:!1}),rect(l,41,42,1,11,STONE[0]),rect(l,38,47,7,1,
STONE[0]),boxed(l,36,53,11,2,STONE);for(const[x,y]of[[35,52],[38,51],[43,52],[46,51]])rect(l,x,y,2,2,GREEN[1]),rect(l,x,y-1,1,1,ROSE[1]);crown2(l,[[55,53,4],[58,47,3],[57,42,2]]);for(let i=0;i<
7;i++)boxed(l,5+i*8,29,6,6,STONE),rect(l,5+i*8,29,6,1,STONE[2]),rect(l,6+i*8,33,4,1,STONE[0])};E("rapunzel","Let it down",184,{pose:f=>{const p=f>60&&f<124;return{hy:-4*bump(f,24,32,
150,162)+(p&&f%12<6?1:0),dy:-14*go(f,0,14)*(1-go(f,166,182)),e2:p&&f%24<6?.4:0,wy:0,face:f>134&&f<156?0:1,beak:f>26&&f<34?.4:0,noshadow:1}},fx:(d,f,P,o)=>{scene(d,f,184,l=>{TOWER(l)},
34);const k=go(f,34,56)*(1-go(f,132,148)),C=coat(o),top=26+P.dy+P.hy,n=Math.round((55-top)*k);if(n>2){part(d,l=>{for(let j=0;j<n;j++)rect(l,14+(j%6<3?0:1),top+j,6,1)},[C[1],C[2],C[3]],
{tidy:!1});for(let j=3;j<n;j+=6)line(d,15,top+j,19,top+2+j,C[1]),line(d,19,top+3+j,16,top+5+j,C[1]);rect(d,14,top+n-3,6,1,ROSE[1])}if(f>14&&f<136){const c=go(f,62,122),x=f<60?lerp(
-13,2,go(f,26,58)):3;c>0&&c<1?inFrame(0,0,0,0,0,()=>cria(d,x+4*c,55-32*c-(f%12<6?1:0),f,{kind:1,walk:1,up:2})):f<63&&sunk(d,go(f,14,26),24,l=>cria(l,x,55,f,{kind:1,walk:f>26&&f<58,
up:f>56?2:0}))}if(f>121&&f<184){const t=go(f,122,134),l=layer();cria(l,lerp(7,47,t),31-14*arc(t),f,{kind:1,wag:1,open:f%16<6}),lower(d,l,44*go(f,171,183))}hearts(d,f,40,18,3,136)}}),
ITEMS.scissors=(d,x,y,o=0)=>{flat(d,SILVER,l=>{line(l,x,y,x-8,y-4*o,1,2),line(l,x,y+1,x-8,y+1+4*o,1,2)}),ell(d,x+2,y-1.6,1.4,1.4,REDS[1]),ell(d,x+2,y+1.6,1.4,1.4,REDS[1])},E("barbe\
r","Only the ends, please",176,{dress:f=>f>60&&f<134?{outfit:"trimmed"}:null,pose:f=>{const g=f-130;return{...breathe(f),hy:g>0&&g<6?2:0,eye:f<82?"shut":f<94?"open":f<116?"wide":"s\
ad",e1:f>90&&f<128?.4:0,e2:f>90&&f<128?-.4:0,face:f>94&&f<126?0:1,beak:f>98&&f<112?.8:0,wy:g>2&&g<6?3:g>5&&g<9?-2:g>8&&g<12?1:0,lx:0,chew:f>150?chew(f):0,tail:wag(f,148,166)}},bg:(d,f)=>scene(
d,f,176,l=>{boxed(l,60,8,5,49,FUR);for(let j=0;j<44;j++)for(let i=0;i<5;i++){const q=(i+j+(f>>2))%12;q<3?rect(l,60+i,11+j,1,1,REDS[1]):q>5&&q<9&&rect(l,60+i,11+j,1,1,BLUE[0])}boxed(
l,59,5,7,5,GOLD),boxed(l,59,54,7,3,GOLD)},62),fx:(d,f,P,o)=>{const k=go(f,10,24)*(1-go(f,84,100));if(k>.02&&sunk(d,k,44,l=>{boxed(l,-7,40,13,3,WOOD),boxed(l,-5,43,2,14,WOOD),boxed(
l,2,43,2,14,WOOD),cria(l,-1,39,f,{kind:2,up:1,wag:1});const c=f>28&&f<64;ITEMS.scissors(l,12+(c?Math.round(2*Math.sin(f)):0),24+(c?Math.round(2*Math.sin(f/5)):4),c&&f%4<2?1:0)}),f>
32&&f<74)for(let i=0;i<12;i++){const q=f-32-i*2.4;if(q>0&&q<20){const x=24+(hash(i)-.5)*14+Math.sin(q/3)*2;as(o,()=>tuft(d,x,26+q*1.5))}}f>30&&f<60&&f%8<3&&hits(d,f-f%8+f%8,f-f%8,20,
26),f>129&&f<134&&star(d,26,16,3,WHITE)}}),SUITS.trimmed={nomop:1,bare:1,hat:(d,P,S,side,X)=>form(d,l=>puffs(l,side?[[X(24),21,2.4],[X(28),20.6,2.8]]:[[23,21,2.4],[27,20,2.8],[30.6,
21,2.2]]),S.C[0],{k:1.2})};const CLIFF=l=>{const C=["#7d3f26","#b9683a","#dd9258","#f3b983"];part(l,m=>poly(m,[[33,37],[80,37],[80,57.9],[46,57.9],[44,54],[40,53],[42,48],[39,46],[
40,42],[35,41]]),[C[0],C[1],C[2]],{tidy:!1});for(const[x,y,w]of[[37,40,42],[41,44,38],[42,50,37]])rect(l,x,y,w,1,C[2]),rect(l,x+1,y+1,w-1,1,C[0]);for(const[x,y,h]of[[52,46,3],[68,42,
4],[60,53,4]])rect(l,x,y,1,h,C[0]),rect(l,x-1,y+h-1,1,2,C[0]);for(const[x,y]of[[44,46],[56,42],[64,48],[50,55],[73,54]])rect(l,x,y,3,1,C[3]);part(l,m=>rect(m,32,35,48,3),["#2c7a4b",
"#46b06a","#8fe0a0"],{tidy:!1});for(let x=33;x<80;x+=3)rect(l,x,38,1,1+(x%4>1?1:0),"#46b06a");for(const x of[37,52,71])rect(l,x,33,1,2,"#46b06a"),rect(l,x+2,34,1,1,"#8fe0a0")};E("c\
oyote","Nobody told him",168,{post:CUT,pose:f=>{const up=go(f,2,18)*(1-go(f,150,164)),w=f>20&&f<66,fall=f>118,y=20*up;return{...w?step(f,.8,16,3):{},dx:19*go(f,0,14)-39*ramp(f,20,66)+
20*go(f,146,166),dy:fall?-20+20*ramp(f,118,127)**2-(f>127&&f<133?3*arc((f-127)/6):0):-y,...f>82&&f<132?{lift:f<85?1:2,eye:f>94?"wide":"calm",ly:f>92&&f<102?1:0,wy:f%6<3?-1:0}:{},hy:f>
90&&f<102?4:f>126&&f<134?6:0,face:f>103&&f<118?0:1,beak:f>118&&f<130?1:0,e1:f>94&&f<130?.4:0,e2:f>94&&f<130?-.4:0,...fall&&f<128?{l1x:-4,l2x:-2,l3x:3,l4x:4}:{},by:f>126&&f<132?3:0,
chew:f>64&&f<82?chew(f):0,...f>146&&f<166?step(-f,.8,16,3):{},noshadow:f>40&&f<124?1:0}},bg:(d,f)=>rises(d,go(f,2,18)*(1-go(f,134,148)),58,l=>{CLIFF(l)}),fx:(d,f,P)=>{if(dust(d,f-127,
38+P.dx,16),f>104&&f<118&&says2(d,f,103,119,26,-4,"OH",-1),f>78&&f<100)for(let i=0;i<4;i++){const x=70-(f*3+i*19)%80;rect(d,x,-2+i*9,6,1,"#cfe3ff")}}}),E("luck","A nice quiet walk",
184,{pose:f=>{const w=f>14&&f<118,p=f>74&&f<88;return{...w&&!p?step(f,.5,16,3):{},dx:f<14?18*go(f,0,13):f<118?18-30*(ramp(f,14,74)*.55+ramp(f,88,118)*.45):-12*(1-go(f,160,180)),hy:p?
6*bump(f,74,78,82,88):w&&f%8<3?1:0,chew:chew(f),e2:f>48&&f<54||f>106&&f<112?.5:0,face:f>126&&f<156?0:1,tail:wag(f,130,156),...f>160&&f<180?step(-f,.5,10,2):{}}},fx:(d,f)=>{const pf=(a,x,land,fn,r)=>{
const k=f-a;if(k<0||k>60)return;const t=Math.min(1,k/9),l=layer();fn(l,x,lerp(-24,land,t*t),k>=9),lower(d,l,k>44?24*go(k,44,60):0),k>8&&(hits(d,k,9,x,land-4),dust(d,k-9,x,r))};pf(36,
68,55,(l,x,y,b)=>{part(l,m=>{rect(m,x-10,y-20,21,b?12:20),b&&(poly(m,[[x-12,y],[x-8,y-9],[x+2,y-7],[x+3,y]]),poly(m,[[x+4,y],[x+6,y-8],[x+13,y-3],[x+12,y]]))},["#17131f","#2b2637",
"#5b5470"],{tidy:!1}),rect(l,x-9,y-(b?13:9),19,3,WHITE);for(let i=0;i<6;i++)rect(l,x-8+i*3,y-(b?13:9),1,2,INK)},12),pf(74,-8,55,(l,x,y,b)=>{b?(part(l,m=>{poly(m,[[x-8,y],[x-5,y-5],
[x-1,y]]),poly(m,[[x+1,y],[x+4,y-6],[x+7,y]])},["#7a3a22","#b8623a","#e08b5c"],{tidy:!1}),flat(l,GREEN,m=>{line(m,x,y-2,x-3,y-9),line(m,x,y-2,x+3,y-10)})):ITEMS.plant(l,x,y)},8),pf(
100,64,55,(l,x,y)=>{part(l,m=>{rect(m,x-9,y-3,19,4),poly(m,[[x-5,y-3],[x+6,y-3],[x+4,y-8],[x-3,y-8]]),rect(m,x-12,y-12,24,4)},NAVY,{tidy:!1})},12),says2(d,f,126,158,26,2,"SO QUIET",
-1)}}),E("cowbell","More of it",176,{item:"cowbell",at:[9,55],pose:f=>{const m=f>86,on=f>22&&f<152,n=m?8:16,k=f%n;return f<16||f>156?pose(DOWN(10,48),f<16?bump(f,-1,6,8,16):go(f,158,
166)):{hx:on?k<n/2?-2:2:0,ha:on?(k<n/2?-9:9)*(m?1.3:1):0,wx:on?k<n/2?2:-2:0,by:on&&k<3?1:0,l1y:m&&k<4?-2:0,tail:on?k<n/2?1:-1:0,dy:m&&on&&k>4?-1:0}},bg:(d,f)=>sunk(d,go(f,4,18)*(1-
go(f,160,174)),26,l=>{cria(l,72,55,f,{kind:2,open:f>62&&f<80||f>112&&f<126,up:f>60&&f<82?2:0,wag:f>86})}),held:(d,f,P)=>{if(f<8||f>166)return;const[x,y]=tip(P);inFrame(x,y,-P.ha*DEG*
.8,0,0,()=>ITEMS.cowbell(d,0,10))},fx:(d,f,P)=>{if(f<8||f>166)return ITEMS.cowbell(d,9,55);says2(d,f,60,84,48,18,"MORE",1),says2(d,f,110,130,42,18,"MORE!",1);const m=f>86,n=m?8:16;
if(f>22&&f<152&&f%n<4){const[x,y]=tip(P);for(const s of[-1,1])for(let i=0;i<2;i++)rect(d,Math.round(x)+s*(8+i*2+f%n),Math.round(y)+3+i*3,1,3,GOLD[2])}}}),ITEMS.cowbell=(d,x,y)=>{flat(
d,["#9c6a1c","#d9a441","#ffe09a"],l=>{poly(l,[[x-3,y-7],[x+4,y-7],[x+6,y+.9],[x-5,y+.9]]),rect(l,x-1,y-9,3,2)}),rect(d,x-2,y-5,1,4,"#ffe09a"),rect(d,x,y+1,2,1,"#5b3a29")},E("quiff",
"He has left the building",184,{dress:f=>f>24&&f<160?{outfit:"rocker"}:null,pose:f=>{const sh=f>14&&f<24||f>156&&f<168,on=f>40&&f<142,b=f%16;return{...sh?{wx:f%4<2?3:-3,ha:f%4<2?9:
-9,wy:f>20&&f<24?-3:0}:{},eye:on&&f%32<16?"shut":"calm",lift:0,...on?{hx:b<8?-1:1,by:b%8<4?2:0,l1x:b<8?-3:0,l3x:b<8?3:-1,l4x:b<8?-1:2,tail:b<8?2:-2,beak:f%24<12?.7:0,ha:b<8?6:0}:{},
face:f>118&&f<144?0:1,wy:f>24&&f<28?-2:0}},bg:(d,f)=>{const k=go(f,26,36)*(1-go(f,142,154));if(k>.1)for(let y=-18;y<56;y++)for(let x=Math.round(-1-(y+18)*.16*k);x<58+(y+18)*.22;x++)
(x+y)%2===0&&raw(d,x,y,"#ffe9a033");sunk(d,go(f,6,18)*(1-go(f,162,176)),34,l=>{boxed(l,3,29,2,26,GREY),boxed(l,0,54,8,2,GREY),part(l,m=>ell(m,6,28,2.6,2.6),SILVER,{tidy:!1})})},fx:(d,f)=>{
for(const at2 of[24.5,159.5]){const k=1-Math.abs(f-at2)/8;k>0&&part(d,l=>{for(const[i,x,y,r]of[[0,38,42,11],[1,26,40,9],[2,49,42,9],[3,26,28,9],[4,28,19,8],[5,20,31,6],[6,44,35,7],
[7,32,48,7],[8,46,48,7]]){const z=Math.min(1,k*1.8)*r+(i+f)%2*.7;ell(l,x+(x-36)*.35*(1-k),y-4*(1-k),z,z)}},coat({...LOOK,outfit:"plain"}).slice(1),{tidy:!1})}f>40&&f<118&&notes(d,f,
64,[[12,18,0,GOLD[1]],[8,14,30,ROSE[1]]]),says2(d,f,118,146,36,-4,"THANK YOU",-1)}}),E("thread","One loose end",192,{pose:f=>{const p=f>34&&f<92;return{...breathe(f),face:f>96&&f<124?
-1:f>93&&f<127?0:1,hx:f>98&&f<120?3:0,by:f>128&&f<140&&f%4<2?1:0,sq:p&&f%4<2?1:0,chew:f<80?chew(f):0,e2:f>96&&f<128?.4:0,tail:p?0:wag(f,168,184)}},fx:(d,f,P,o)=>{const u=go(f,34,94)*
(1-go(f,130,162)),edge=lerp(60,32,u);if(u>.01){const l=again(P,o,"shorn"),m=layer();figure(m,{...P},o);for(let i=0;i<d.length;i++){const x2=i%104-16,y2=(i/104|0)-20,e=edge+(y2%3===
0?1:0);x2>e&&(m[i]||l[i])&&(d[i]=l[i]||null)}const w=coat(o);for(let y2=34;y2<50;y2++){const z=(y2+20)*104+Math.round(edge)+16;d[z]&&d[z]!==INK&&(d[z]=w[1])}}const c=go(f,6,22)*(1-
go(f,166,184)),x=f<34?72:lerp(72,76,u);if(c<.02)return;const r=2+5*u,C=coat(o),y=40;if(f>22&&f<166){const a=[edge-(u<.02?4:0),y],b=[68,48];for(let i=0;i<=20;i++){const t=i/20;raw(d,
lerp(a[0],b[0],t),lerp(a[1],b[1],t)+4*arc(t)*(f%8<4?1:.6),C[2])}}if(sunk(d,c,26,l=>cria(l,x+4,55,f,{kind:3,walk:f>34&&f<92,wag:f>94})),u>.05&&part(d,l=>ell(l,64,55-r,r,r),[C[1],C[2],
C[3]],{tidy:!1}),u>.3)for(let i=-1;i<2;i++)line(d,64-r*.6,55-r+i*2+1,64+r*.5,55-r+i*2-1,C[1])}});const SAGUARO=l=>{part(l,m=>{ell(m,-8,38,3.4,19),rect(m,-14,32,3,11),rect(m,-13,41,
5,3),rect(m,-2,28,3,11),rect(m,-6,36,6,3)},["#23684a","#3f9e62","#86d48c"],{tidy:!1});for(const[x,y,h]of[[-8,23,32],[-10,28,24],[-6,28,24],[-13,34,6],[-1,30,6]])for(let j=0;j<h;j++)
j%5<3&&rect(l,x,y+j,1,1,"#2c7a4f");for(const[x,y]of[[-9,26],[-7,32],[-9,40],[-7,47],[-14,36],[0,32]])rect(l,x,y,1,1,"#f1ffe0")};E("noon","High noon",184,{pose:f=>{const w=f>20&&f<84,
p=bump(f,84,98,102,104),s=bump(f,102,104,108,116);return{...breathe(f),dx:Math.round(8*go(f,0,14)*(1-go(f,164,182))),puff:1.7*p,ha:12*p-7*s,hx:2*p-4*s,beak:.6*s,chew:w&&f<70?chew(f):
0,l1x:-2*bump(f,30,34,90,120),l3x:2*bump(f,30,34,90,120),e2:f>50&&f<56?.4:0,hy:f>146&&f<160?5*bump(f,146,151,154,160):0,tail:wag(f,128,146)}},fx:(d,f)=>{scene(d,f,184,SAGUARO,36);const hx=f-
118,STET=[["...dd.dd...","..dffdffd..","..dfffffd..","..rrrrrrr..","fffffffffff",".ddddddddd."],5,HP,0],k=go(f,2,14)*(1-go(f,170,180));if(hx<0){const l=layer();hatArt(l,STET,-8,21,
0),lower(d,l,44*(1-k))}else if(hx<60){const t=Math.min(1,hx/16),l=layer();t<1?inFrame(-8-0*t,lerp(18,52,t*t)-18*arc(t),-TAU*t,0,0,()=>hatArt(l,STET,0,3,0)):hatArt(l,STET,-8,56,0),lower(
d,l,10*go(f,168,178))}if(f>26&&f<82){const x=92-(f-26)*2,y=51-6*Math.abs(Math.sin(f/5)),T=layer();[[T,x]].forEach(([l,a])=>{ell(l,a,y,4.4,4.4,"#a87a45");for(let i=0;i<6;i++){const b=i*
1.05-f/4;line(l,a,y,a+4*Math.cos(b),y+4*Math.sin(b),i%2?"#6d4a28":"#d9ab72")}}),window2(d,T,-14,-18,100,75)}const q=f-103;q>=0&&q<15&&spitball(d,lerp(20,-8,q/15),lerp(34,18,q/15)-5*
arc(q/15)),hits(d,f,118,-8,18)}});const RAISED=f=>go(f,20,34)*(1-go(f,148,162)),ROCK=l=>{part(l,m=>poly(m,[[8,40],[14,38],[60,38],[68,43],[70,50],[76,57.9],[22,57.9],[24,51],[18,45]]),
["#5a4a5e","#8a7686","#b9a2a6"],{tidy:!1}),poly(l,[[8,39],[14,38],[60,38],[64,41],[14,41]],"#dcc3b8");for(const[x,y,u,v]of[[24,42,30,49],[30,49,28,57],[46,43,50,52],[50,52,58,56],[
60,42,64,50]])line(l,x,y,u,v,"#5a4a5e"),line(l,x+1,y,u+1,v,"#b9a2a6");for(const[x,y]of[[36,46],[40,53],[55,46],[66,54],[20,43]])rect(l,x,y,3,1,"#b9a2a6")};E("circle","The circle of\
 wool",184,{pose:f=>{const u=RAISED(f),n=bump(f,36,46,49,62)+bump(f,118,131,135,147),h=bump(f,60,74,108,121);return{dy:-18*u,dx:4*u,hy:9*n-5*h,hx:-6*n,ha:-6*n+20*h,lean:4*h-4*n,l1y:-3*
h,l1x:-2*h,e1:0,wy:h>.7&&f%8<4?-1:0,tail:wag(f,80,110),noshadow:1}},bg:(d,f)=>{const l=layer();ROCK(l),lower(d,l,21*(1-RAISED(f)))},fx:(d,f,P)=>{const[x,y]=tip(P),on=f>47&&f<134,up=RAISED(
f);if(f>2&&f<182)if(on)cria(d,Math.round(x)-2,Math.round(y)+13,0,{kind:1,up:1,open:f>84&&f<96});else{const l=layer(),v=layer(),u=Math.round(f<48?lerp(-24,11,ramp(f,3,20)):lerp(13,-24,
ramp(f,164,181)));mirrored(v,u,f<34,n=>criaAt(n,u,55-18*up+1,f,{kind:1,wag:1,walk:f<20||f>163})),window2(l,v,-14,-18,100,75),d.forEach((c,i)=>{l[i]&&(d[i]=l[i])})}for(const[a,k,b,m]of[
[-7,0,0,1],[78,3,5,-1]]){const t=ramp(f,34+b,56+b)*(1-ramp(f,146+b,166+b)),l=layer();t>0&&(mirrored(l,a-m*22*(1-t),m>0,n=>criaAt(n,a-m*22*(1-t),55,f,{kind:k,walk:t<1,up:f>80&&f<116?
-2:2})),window2(d,l,-14,-18,100,75))}}});const MEN={king:[".#.","###",".#.","###",".#.","###","###"],pawn:[".#.","###",".#.","###"],rook:["#.#","###",".#.",".#.","###"]},man=(l,x,y,k,c)=>flat(
l,c,m=>art(m,x-1,y-MEN[k].length+1,MEN[k],{"#":1}));E("chess","Without looking",184,{pose:f=>{const m=bump(f,28,38,46,56),n=bump(f,96,106,114,124);return{...breathe(f),...f>27&&f<57?
glide(f,[28,{}],[38,reach(10,38,-6)],[46,reach(5,38,-6)],[56,{}]):f>95&&f<125?glide(f,[96,{}],[106,reach(5,38,-6)],[114,reach(-1,38,-6)],[124,{}]):{},lean:-3*Math.max(m,n),chew:f>56&&
f<92?chew(f):0,face:f>128&&f<156?0:1,tail:wag(f,130,154),e2:f>72&&f<78?.3:0}},bg:(d,f)=>{scene(d,f,184,l=>{boxed(l,-13,43,27,3,WOOD),boxed(l,-2,46,4,9,WOOD),boxed(l,-7,54,14,3,WOOD);
for(let i=0;i<13;i++)rect(l,-12+i*2,42,2,1,i%2?WHITE:INK);const a=f<90?lerp(7,2,go(f,38,46)):lerp(2,-4,go(f,106,114)),fall=go(f,118,128);man(l,12,41,"king",CREAM),man(l,a,41,"pawn",
CREAM),fall<.05?man(l,-10,41,"king",NAVY):inFrame(-10,41,-1.5*fall,0,0,()=>man(l,0,0,"king",NAVY))},0)},fx:(d,f)=>{says2(d,f,126,156,38,2,"MATE",-1),f>62&&f<82&&f%10<5&&word(d,-9,26,
"?","#fff3d6")}}),E("optician","The first line, please",184,{pose:f=>({...breathe(f),hx:-4*bump(f,40,48,54,62)-6*bump(f,84,92,100,108),hy:bump(f,84,92,100,108),beak:[[26,34],[66,74],
[112,120]].some(([a,b])=>f>a&&f<b)?.5:0,face:f>138&&f<160?0:1,wy:f>98&&f<102?-1:0,e1:f>140&&f<160?-.2:0,tail:wag(f,138,162),chew:0}),bg:(d,f)=>scene(d,f,184,l=>{boxed(l,-4,40,2,17,
GREY),boxed(l,-14,-6,24,46,CREAM),boxed(l,-15,-7,26,2,NAVY),boxed(l,-15,39,26,2,NAVY),rect(l,-8,55,10,2,GREY[1]);const c=INK;rect(l,-7,-2,9,2,c),rect(l,-7,2,7,2,c),rect(l,-7,6,9,2,
c),rect(l,-7,-2,2,10,c),word(l,-11,13,"LAMA",c),rect(l,-10,22,14,1,"#8f8bb8"),rect(l,-10,22,1,3,"#8f8bb8");for(let i=0;i<5;i++)rect(l,-10+i*3,23,2,3,"#5b55a0"),rect(l,-9+i*3,29,1,2,
"#5b55a0");rect(l,-10,22,14,1,CREAM[1]);const p=f<62?9:f<106?18:27;rect(l,-13,p+(p===9||p===18?1:-1),19,1,REDS[1])},-4),fx:(d,f)=>{says2(d,f,24,46,22,2,"A HOUSE",-1),says2(d,f,64,82,
22,2,"A DOG",-1),says2(d,f,110,134,22,2,"A LAMP",-1),says2(d,f,138,164,36,2,"ALL OF IT",-1)}});const CRYSTAL=(d,x,y,a=0,r=5)=>{for(let i=0;i<6;i++){const b=a+i*TAU/6,c=Math.cos(b),
s=Math.sin(b);line(d,x,y,x+r*c,y+r*s,"#e8f6ff");for(const m of[-.6,.6])line(d,x+r*.6*c,y+r*.6*s,x+r*.6*c+r*.4*Math.cos(b+m),y+r*.6*s+r*.4*Math.sin(b+m),"#a9dcf8")}put(d,x,y,WHITE)};
add("flake","In winter","One landed on him",{len:144,once:1,keep:1,pose:f=>{const n=f>46&&f<100;return{...breathe(f),hy:n?-1:0,wy:f>45&&f<49?1:0,face:f>54&&f<118?0:1,beak:f>60&&f<76||
f>104&&f<114?.5:0,e1:f>46&&f<60?.3:0,e2:f>46&&f<60?-.3:0,puff:f>92&&f<99?1.3:0,tail:wag(f,60,90)}},fx:(d,f,P)=>{if(f<46){const t=f/46;CRYSTAL(d,lerp(12,26,t)+7*Math.sin(t*8)*(1-t),
lerp(-18,14,t),f/14)}else if(f<100)CRYSTAL(d,P.face<.5?27:26,14+P.hy,0);else if(f<134){const k=f-100;CRYSTAL(d,27-k*.9,14-k*.5+k*k*.06,k/8,Math.max(2,5-k*.1))}f>126&&f<142&&says2(d,
f,116,142,38,2,"BYE",-1),says2(d,f,58,82,38,0,"WHO IS IT",-1)}});const PLANKS=(d,P)=>{for(const[x,y,c]of[[33+P.l2x,P.l2y,0],[27+P.l1x,P.l1y,1]])flat(d,c?REDS:[REDS[0],REDS[0],REDS[1]],
l=>{rect(l,x-12,56+y+P.dy,34,1),rect(l,x-14,55+y+P.dy,3,1)})};add("slalom","In winter","Every single gate",{len:176,once:1,keep:1,pose:f=>{const r=f>18&&f<136,h=[44,68,92,116].reduce(
(n,a)=>n+bump(f,a,a+2,a+4,a+12),0);return{by:r?3:0,lean:r?-3:0,hx:r?-2+2*h:0,hy:r?2-2*h:0,wx:r?2:0,wy:r&&f%6<3?-1:0,dy:(r&&f%12<2?-1:0)-1*go(f,8,16)*(1-go(f,150,160)),lift:h>.3?1:0,
eye:"shut",e1:r?-.4:0,e2:r?.5:0,tail:r?f%8<4?-1:-2:wag(f,144,164),beak:h>.5?.5:0,face:f>142&&f<164?0:1}},bg:(d,f,P)=>{const s=go(f,6,18)*(1-go(f,150,164));if(s>.05){const l=layer();
PLANKS(l,{l1x:0,l1y:0,l2x:0,l2y:0,dy:0}),lower(d,l,6*(1-s))}if(f>18&&f<136)for(let i=0;i<6;i++){const x=(i*16+f*3)%92-14;rect(d,x,56+i%2-1,7,1,"#e8f2ff")}},fx:(d,f)=>{for(const[i,a]of[
44,68,92,116].entries()){const k=f-a;if(k<-14||k>22)continue;const x=14+Math.max(k,-14)*2.6,t=k>0?Math.min(1.5,k*.22):0,C=i%2?BLUE:REDS;climb(d,x,3+25*Math.min(1,t),(l,u)=>inFrame(
u,55,t,0,0,()=>{line(l,0,0,0,-26,C[1],1),part(l,m=>rect(m,0,-26,8,6),C,{tidy:!1})})),k>=0&&k<6&&hits(d,f,a,14,34)}if(f>18&&f<136)for(const o of[0,5]){const q=(f+o)%10;q<7&&rect(d,54+
q*2,54-q,2,2,WHITE)}says2(d,f,140,166,34,2,"NO GATES",-1)}}),add("pole","In winter","They told him not to",{len:184,once:1,keep:1,pose:f=>{const s=f>48&&f<132,p=s?Math.max(0,Math.sin(
(f-48)*TAU/28)):0,z=f>131&&f<142;return{...breathe(f),hx:-3*bump(f,26,40,46,52)+5*p+(z?5:0),dx:2*p+(z?3:0),lean:3*p,beak:f>24&&f<136?.6:0,e1:s?.4:0,e2:s?-.4:0,l1x:-4*p,l2x:-3*p,wy:z?
2:p>.8&&f%4<2?1:0,tail:s&&f%8<4?1:-1,face:f>148&&f<170?0:1,by:z?1:0}},bg:(d,f)=>scene(d,f,184,l=>{boxed(l,-1,2,4,55,SILVER),boxed(l,-3,-2,8,5,GREY);for(const y of[12,28,46])rect(l,
0,y,1,5,WHITE);part(l,m=>ell(m,1,57,12,4),FUR,{tidy:!1})},1),fx:(d,f,P)=>{if(f>28&&f<146){const[x,y]=tip(P),k=go(f,28,40)*(1-go(f,132,142)),e=lerp(x+2,4,k);for(let u=Math.round(e);u<=
x+3;u++)rect(d,u,Math.round(y)+2,1,2,"#ee7f93");f>38&&f<134&&rect(d,3,Math.round(y)+1,2,4,"#ee7f93")}hits(d,f,132,6,34),f>60&&f<128&&f%28<14&&says2(d,f-f%28+f%28,60,128,24,2,"MMMF",
-1),says2(d,f,150,172,36,2,"WORTH IT",-1)}}),E("steal-saber","With the shield down",160,{item:"saber",at:[9,55],pose:f=>{if(f<18||f>142)return pose(DOWN(10,49),f<18?bump(f,-1,6,8,17):
go(f,143,151));const h=[40,58,72,90,104].map((a,i)=>(i%2?-1:1)*bump(f,a-4,a,a+3,a+9)).reduce((a,b)=>a+b,0);return{ha:26*h,hx:-Math.abs(h)*2,hy:h,face:f>116&&f<134?0:1,wy:Math.abs(h)>
.6?-1:0,tail:h>0?1:0,l1x:-2,l3x:2}},held:(d,f,P)=>{if(f<8||f>151)return;const[x,y]=tip(P),k=go(f,22,28)*(1-go(f,134,140));inFrame(x,y+1,P.ha*DEG,0,0,()=>{flat(d,SILVER,l=>rect(l,-5,
-1,9,2)),k>.1&&flat(d,["#2f9a63","#8dffb0",WHITE],l=>rect(l,-5-Math.round(20*k),-1,Math.round(20*k),2))})},fx:(d,f)=>{if(f<8||f>151)return ITEMS.saber(d,9,55);const k=go(f,20,32)*(1-
go(f,118,134));if(k<.05)return;const x=Math.round(-4+6*Math.sin(f/9)),y=Math.round(lerp(-28,6,k)+5*Math.sin(f/5));part(d,l=>ell(l,x,y,5.4,5.4),SILVER,{tidy:!1}),rect(d,x-5,y,11,1,SILVER[0]),
rect(d,x-1,y-4,1,3,SILVER[0]),rect(d,x+2,y+2,1,3,SILVER[0]),rect(d,x+1,y-1,3,3,INK),rect(d,x+2,y,1,1,"#ff5a5a"),[40,58,72,90,104].forEach((a,i)=>{const q=f-a;q>-6&&q<=0&&line(d,lerp(
x,0,(q+6)/6),lerp(y,30+i%2*8,(q+6)/6),lerp(x,0,(q+6)/6)+2,lerp(y,30+i%2*8,(q+6)/6)+3,"#ff5a5a"),q>0&&q<7&&line(d,-q*3,30+i%2*8+(i%2?q:-q)*3,-q*3-3,30+i%2*8+(i%2?q:-q)*3+(i%2?3:-3),
"#ff5a5a"),hits(d,f,a,0,32+i%2*8)})}}),ITEMS.saber=(d,x,y)=>{flat(d,SILVER,l=>rect(l,x-5,y-2,11,3)),rect(d,x+1,y-2,1,1,REDS[1]),rect(d,x-4,y-1,3,1,INK)};const CAPTCHA=[["..........\
.","...kkkk....","..kyyyyk...","..kwyyyk...","...kkkk....","....kk.....","....kk.....","....kk.....","....kk.....","....kk.....","...kkkk....","..........."],["...........","......\
.....","...........","...kkkk....","..kwwkwk...",".kwwwkwwk..","krrrrrrrrk.","krrrrrrrrk.","kRkkRRkkRk.",".kssk.kssk.","..kk...kk..","..........."],["...........","....kkk....","..\
.kgggk...","..kgggggk..","..kggggGk..","..kgggGGk..","...kgGGk...","....kdk....","....kdk....","....kdk....","...kkkkk...","..........."],["...........","..k..k.....","..koook....",
"..koOOk....",".kwwook....","..kkook..k.","...kooookok","...kooooook","...kOoooOk.","...kOkkkOk.","...kwk.kwk.","..........."]].map(p=>p.map(r=>r.padEnd(11,".").slice(0,11)));E("st\
eal-captcha","All of them, to be safe",160,{pose:f=>{const n=f>20&&f<108?Math.floor((f-20)/22):-1,r=n>>1,g=(f-20)%22/2;return n<0?{...breathe(f),face:f>124&&f<146?0:1,tail:wag(f,126,
148)}:{...reach(15-(g>3&&g<9?1:0),[29,38][r],6-r*10),beak:g>3?.5:0}},held:(d,f,P)=>{const n=f>20&&f<108?Math.floor((f-20)/22):-1,g=(f-20)%22>>1,k=n<0?0:[0,0,0,.3,.6,.9,1,1,1,.5,0][g];
if(!k)return;const[x,y]=tip(P),u=-6+n%2*13,v=24+(n>>1)*14;flat(d,ROSE,l=>line(l,x+1,y+1,lerp(x+1,u,k),lerp(y+1,v,k),1,2))},bg:(d,f)=>scene(d,f,160,l=>{boxed(l,-15,7,27,39,CREAM),boxed(
l,-3,46,3,11,GREY),rect(l,-15,7,27,9,BLUE[0]),word(l,-12,9,"LAMP?",WHITE),CAPTCHA.forEach((p,i)=>{const x=-13+i%2*12,y=18+(i>>1)*14;if(rect(l,x,y,11,12,i%3?"#a9dcf8":"#c0e8c8"),art(
l,x,y,p,{k:INK,y:GOLD[1],r:REDS[1],R:REDS[0],w:WHITE,g:GREEN[1],G:GREEN[0],d:"#8a5a34",o:RUST[1],O:RUST[0],s:STONE[1]}),f>28+i*22){for(const[q,z,w,h]of[[0,0,11,1],[0,11,11,1],[0,0,
1,12],[10,0,1,12],[7,0,4,4]])rect(l,x+q,y+z,w,h,BLUE[1]);for(const[q,z]of[[7,1],[8,2],[9,1],[10,0]])rect(l,x+q,y+z,1,1,WHITE)}}),f>118&&(rect(l,-14,17,25,28,"#dff7e4"),line(l,-8,31,
-4,36,GREEN[1],2),line(l,-4,36,5,24,GREEN[1],2))},-2),fx:(d,f)=>says2(d,f,124,148,34,2,"I AM HUMAN",-1)}),E("steal-matrix","He dropped his carrot",152,{item:"carrot",at:[9,55],pose:f=>{
const n=bump(f,26,34,92,104);return{hx:-7*n+(n>.9?Math.sin(f)*.4:0),hy:13*n,ha:-8*n,lean:-4*n,chew:f>44&&f<92||f>112&&f<140?chew(f):0,tail:wag(f,50,90),beak:f>34&&f<42?.5:0,wy:f>60&&
f<64?-1:0,face:f>108&&f<126?0:1}},fx:(d,f)=>{bitten(d,"carrot",9,55,f<42?1:1-ramp(f,42,92));for(const[i,y]of[16,26,21,30,12].entries()){const x=86-(f-34-i*7)*2.2;f<34+i*7||x<-14||climb(
d,x,3,(l,a)=>{rect(l,a,y,4,2,GOLD[1]),rect(l,a-1,y,1,2,GOLD[2]);for(let j=1;j<5;j++){const r=1+j*.7;if(a+3+j*4<86)for(const m of[-1,1])rect(l,a+3+j*4,Math.round(y+m*r),2,1,"#cfe3ff")}})}},
back:"gone"}),E("steal-juggle","Up they go",160,{pose:f=>{const t=[18,34,50].reduce((n,a)=>n+bump(f,a-4,a-1,a+1,a+5),0),i=[18,34,50].findIndex(a=>f>a-13&&f<a+5),a0=18+16*i,h=[92,102,
112].reduce((n,a)=>n+bump(f,a,a+1,a+3,a+8),0);return{...i<0?{hy:4*h,ha:0}:glide(f,[a0-13,{}],[a0-7,DOWN(7+i*3,48)],[a0-5,DOWN(7+i*3,48)],[a0-1,{hy:-4,ha:10}],[a0+5,{}]),beak:t>.3?.6:
0,wy:h>.4?2:0,chew:f>62&&f<90||f>124?chew(f):0,by:h>.5?1:0,face:f>118&&f<142?0:1,e2:f>70&&f<76?.4:0,tail:wag(f,60,88)}},bg:(d,f)=>sunk(d,go(f,0,10)*(1-go(f,146,158)),12,l=>ITEMS.bowl(
l,4,55)),fx:(d,f,P)=>{[18,34,50].forEach((a,i)=>{const q=f-a,C=[ITEMS.apple,ITEMS.yuzu,ITEMS.egg][i],back2=92+i*10;if(f>6&&q<-5)C(d,2+i*3,52);else if(f>6&&q<0){const[x,y]=tip(P);C(
d,x-3,y+4)}else if(q>=0&&f<back2){const t=q/(back2-a),y=30-(q<12?q*4.4:f>back2-10?(back2-f)*3.4+12:60);y>-24&&C(d,lerp(12,26,t),y)}else if(f>=back2){const k=f-back2,t=Math.min(1,k/
9),z=f<146?0:12*go(f,146,158),l=layer();C(l,26-(14+i*5)*t,lerp(16,55,t*t)-8*arc(t)),lower(d,l,z)}});for(const a of[92,102,112])hits(d,f,a,26,12)}}),E("steal-wire","A bit dry",88,{pose:f=>{
const b=[24,40,56].reduce((n,a)=>n+bump(f,a-5,a-1,a+1,a+5),0),k=bump(f,4,14,62,72);return{...breathe(f),hx:-4*k-Math.round(b),hy:0,lean:-2*k,beak:b>.4?0:k>.5?.5:0,chew:f>60?chew(f):
0,tail:wag(f,66,84),wy:b>.8?1:0}}}),E("guard","On duty",176,{reward:"tip",pose:f=>{const m=f<28||f>148,s=m?f%14:99;return{hy:-2,l1x:s<7?-4:0,l1y:s<7?-4*arc(s/7):0,l3x:s<7?-3:0,l3y:s<
7?-4*arc(s/7):0,l2x:s>6&&s<14?-4:0,l2y:s>6&&s<14?-4*arc((s-7)/7):0,dy:m&&s%7<2?-1:0,chew:f>118&&f<124?1:0,wy:f>122&&f<128?-1:0,puff:f>112&&f<122?1:0,tail:f>122&&f<142&&f%4<2?1:0}},
fx:(d,f,P)=>{const k=go(f,24,36)*(1-go(f,142,156));if(k>.02){const a=f>60&&f<84,b=f>92&&f<112,y=b?55-9*Math.abs(Math.sin((f-92)*TAU/20)):55;sunk(d,k,26,l=>cria(l,a?-2+Math.round(3*
Math.sin(f/2)):0,y,f,{kind:1,open:a&&f%8<4||f>124,up:a||f>124?2:0,wag:f>40})),a&&says2(d,f,60,84,-10,12,"BLEH",-1)}f>122&&f<130&&breath(d,P,f-122)}});const FURNISH=144,LET=[38,88,126],
DUG={hx:-16.5,hy:22,lean:-5},furnishing=f=>{const g=f-(LET.find(t=>f<t+8)??LET[2])+30,dn=bump(g,0,7,15,23),st=g>5&&g<16,n=bump(f,42,46,60,68),up=bump(g,22,26,27,30),fl=bump(g,27,30,
31,37);return f>45&&f<70?{...f<60?pose(DOWN(15,50,-12),n):{...glide(f,[60,DOWN(15,50,-12)],[69,DUG]),bow:f>65?1:0},dx:-6*bump(f,46,52,58,68),tail:wag(f,50,66)}:{...pose(DUG,dn),...f>
41&&f<46?pose(DOWN(15,50,-12),n):{hx:-16.5*dn+3*up-4*fl,hy:22*dn-up+fl,ha:8*up-8*fl},bow:dn>.5?1:0,bulge:2*bump(g,4,8,12,17),wx:st?1.6*Math.sin(g*1.7):0,tail:st?f%4<2?1:-1:wag(f,134,
143)}};add("furnish","part","Has a rug and a coat stand with him",{len:FURNISH,once:1,pose:furnishing}),add("unfurnish","part","Puts the rug and the coat stand back into his wool",
{len:108,once:1,pose:f=>furnishing(143-f*143/107)});const lipsAt=f=>{const[x,y]=tip({...REST,...furnishing(f)});return[x-38,y-56]};add("confide","With the others","Tells the coat s\
tand everything",{len:160,pose:f=>{const talk=f>6&&f<50,ha=bump(f,96,100,116,122),nod=bump(f,62,65,67,71)+bump(f,74,77,79,83),nudge=bump(f,106,114,122,134);return{...breathe(f),hx:-2*
bump(f,4,10,48,56)-6*nudge,hy:3*nod+2*nudge+(talk&&f%12<5?1:0),lean:-3*nudge,ha:4*nod-4*bump(f,4,10,48,56),beak:talk&&f%12<6||ha>.8&&f%6<3?.4:0,wy:nod>.6?1:0,e1:-.3*bump(f,54,58,88,
94),e2:.5*bump(f,54,58,88,94),tail:ha>.6?f%4<2?1:0:wag(f,74,84)}},fx:(d,f)=>{const k=bump(f,6,10,46,50);k>0&&bubble(d,40,5,15,9,(x,y)=>{for(let i=0;i<3;i++)(f>>2)%5>i&&rect(d,x+3+i*
4,y+4,2,2,"#5b55a0")},k,-1)}});const EXTRA={cria,tuft,coat,spitball},fpsOf=id=>A[id].fps||16,ANIMS=Object.keys(A),inLen=id=>(A[id]?.item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.
item&&A[id].back!=="gone"?PULL:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y})=>{const s=clamp(
-x*2.6,-1,1),up=clamp(-y,0,1),dn=clamp(y,0,1);P.face=lerp(P.face,s,k),P.ha=lerp(P.ha,s*Math.abs(s)*(14*up-14*dn),k),P.hx=lerp(P.hx,-2*s*(1-up),k),P.hy=lerp(P.hy,3*dn-2*up,k),P.e1=lerp(
P.e1,.2,k),P.e2=lerp(P.e2,-.2,k),P.wx=lerp(P.wx,0,k)};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="\
loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E2=a.outro?.len||0,end=S+I+L*n;if(f=Math.max(0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part2=
a.intro,g=f-S):f<end?g=f-S-I:f<end+E2?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E2+1)/PULL)):g=f-S-I-E2,phase==="loop"){if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%
L+L)%L,Object.assign(P,trail(part2,g,o,part2===a&&!a.once)),part2===a.outro&&E2&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)P[key]=lerp(q[key],P[key],
ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)P[key]=lerp(REST[key],q[key],
m);P.sit=q.sit,P.eye=void 0,it=pull(a,k,P,m)}P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm");const T=end+E2+S;if(a.stays&&!o.loose){for(let[u,v]of a.stays)
if(u<0&&(u+=T,v+=T),f>u&&f<v){const[p,q]=[u,v].map(t=>poseAt(id,t,{...o,undo:0,inHand:0,gaze:null,loose:1}));for(const key of["hx","hy","ha","lean","by"])P[key]=lerp(p[key],q[key],
ease((f-u)/(v-u)))}}P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.pose(a.once||part2!==a?Math.max(0,g-2):(g-2+L)%
L,o)}:P;return P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),P._={id,g,f,phase,it,k,part:part2,age:f-S,left:total(id,n)-
1-f},P}const HANDED=["flute","flute-wait","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||
a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*104,end=7904;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip&&still(
()=>grip(l)),l};function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(a,P,o),props=fn=>{if(size>=1)return fn(d);const t=layer();
fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing=l=>still(()=>{if(!it||!it.size)return;const t=layer();ITEMS[phase==="out"&&a.back||a.item](t,
it.x,it.y);for(let i=Math.max(0,(Math.round(it.clip)+20)*104);i<t.length;i++)t[i]&&(l[i]=t[i])}),him=(l,w)=>figure(l,P,{...o,...now&&q.dress?q.dress(g,o):null,f,held:now&&q.held&&!o.
nohold?l2=>still(()=>q.held(l2,g,P,o)):it?.beak?thing:null,onHead:now&&q.onHead&&!o.nohold?(l2,X)=>q.onHead(l2,X,g,P,o):null,wear:now&&q.neck?l2=>q.neck(l2,g,P,o):null,behind:it?.under?
thing:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),own2=layer();P.zoom<1?grow(own2,P.zoom,SHADE+P.dx,43+P.dy,him):him(own2),own2.forEach((c,i)=>{c&&(d[i]=c)}),it?.size&&thing(d),now&&q.fx&&
props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx+(P.sx||0),Math.max(5,WIDE+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.post&&!o.nopost?q.post(d,g,P,o):d;
return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under=layer(),over=layer();if(phase==="loop"?(q.
bg?.(under,g,P,o),q.fx?.(over,g,P,o)):it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](over,it.x,it.y),phase==="loop"&&q.post){const p={...P},was=render(p,{...o,nopost:1});q.post(
was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over[i]=c)})}return[under,over]},OWN={tunes:"headphones"},getsOwn=(d,P,o,e)=>{if(e<=0)return;const full=render(P,{...o,steady:1}),
bare=render(P,{...o,steady:1,nohold:1}),own2=full.map((c,i)=>c!==bare[i]?c:null),over=e<.5,[u,v]=over?[0,lerp(0,-10,e*2)]:[0,lerp(-10,0,e*2-1)],hides=over;for(let i=0;i<own2.length;i++)
if(own2[i]){const a=i%104+Math.round(u),b=(i/104|0)+Math.round(v),n=b*104+a;a>=0&&a<104&&b>=0&&b<80&&!(hides&&d[n])&&(d[n]=own2[i])}},draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{
const x=canvas.getContext("2d"),img=x.createImageData(104,80);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.
slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){this.
canvas=canvas,canvas.width=104,canvas.height=80,this.opts=opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.t0=
performance.now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick=now=>{this.raf=requestAnimationFrame(tick),this.step(now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){
if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.
opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,
new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||
f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&
(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(
this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.
from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,l[0],
n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const frame=(id,f,o={})=>{const was=o.
from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/
TAU)*TAU),P[key]=lerp(v,P[key],e)}}const last=was?.P?._.id,stays=HANDED.includes(last)&&HANDED.includes(id),out=k<1&&OWN[last]&&OWN[last]!==OWN[id],in_=k<1&&OWN[id]&&OWN[last]!==OWN[id],
d=render(P,{...o,...k<1&&last!==id&&!stays&&{coming:k},...(in_||out)&&{nohold:1}});return k<1&&last!==id&&(was.P._.left>5||A[last].keep&&!stays)&&(was.rest??=around(was.P,was.o),pieces(
d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),out&&getsOwn(d,{...was.P,...Object.fromEntries(Object.keys(REST).map(key=>[key,P[key]])),_:was.P._},was.o,1-ease(k)),in_&&getsOwn(d,
P,o,ease(k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop=fn=>{const l=layer();fn(l);let x0=104,y0=80,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%104,y=i/104|0;x0=Math.min(
x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*104+x]);return{w:Math.max(0,x1-x0+1),h:Math.max(
0,y1-y0+1),px,x0,y0}},picture=(w,h,fn)=>{const l=layer();fn(l);const px=[],a=16-(w>>1),b=20-h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*104+x+a]:null);return{
w,h,px}};for(const k in ITEMS){const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}const HOLDS={"cobble mug":[.5,.35],radio:[.6,.3],umbrella:[
.5,1,-1],pinwheel:[.5,1,-1],marsh:[.5,1,-1],balloon:[.5,1],bottle:[1,.5],usb:[1,.5],plug:[1,.5],paperplane:[1,.5],leaf:[1,.5],lily:[1,.7],cactus:[1,.75],plant:[1,.75],weight:[.5,.4],
feather:[1,0],camera:[.7,0],level:[.7,0]},held={},holdOf=id=>{const n=id+MIRROR+(id==="wool"?coat(LOOK)[2]:""),f=ITEMS[id];return held[n]?.f===f?held[n]:held[n]={...(()=>{const pic=crop(
l=>ITEMS[id](l,30,50)),own2=ITEMS[id].grip,[x,y,turn=0]=HOLDS[id]||HOLDS[id.split(" ").pop()]||[.5,0];return own2?{...pic,turn:0,x:46+own2[0]-pic.x0,y:70+own2[1]-pic.y0}:{...pic,turn,
x:Math.round(x*(pic.w-1)),y:Math.round(y*(pic.h-1))}})(),f}},hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(lerp(fx-(p.w>>1)+p.x,x,k)),gy=Math.
round(Math.min(lerp(fy-p.h+1+p.y,y,k),55-(p.turn&&k?0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=Math.
round(u*c+v*s)+p.x,j=Math.round(v*c-u*s)+p.y,q=i>=0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={lipsAt,as,turned:inFrame,REST,INK,WHITE,PAPER,layer,part,inked,
ell,rect,line,blob,poly,still,lerp,ease,clamp,wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,
y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),
f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.
fromEntries(ANIMS.map(k=>[k,{name:A[k].name,group:A[k].group,once:!!A[k].once,...A[k].reward&&{reward:A[k].reward}}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,name:NAME,OUTFITS,
SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,W:104,H:80,OX:16,OY:20,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone=fn=>{
const l=layer();return still(()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).
map(k=>alone(l=>q[k](l,g,P,o)))},seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E2=I+a.len;return[S,I,E2,E2+(a.outro?.len||0)]},layer,paint,Mascot,kit:kit2,tailor};
typeof module<"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const smooth=t=>t*t*(3-2*t),until=async(s,f)=>{for(;s.pet.player.f<f;)
await s.wait(30)},SCENES={tail:async s=>{const p=s.pet,u=s.u;s.say("Pin the tail on it, they said.",2600),await s.play("lost");const d=p.x<s.w/2?1:-1,[a,b]=p.range(),to=Math.max(a,
Math.min(b,p.free(p.x+d*90*u))),k=s.little({look:1,x:p.x-d*30*u});k.dir=d,await k.rise(),k.set("done"),await s.wait(500),await s.walk(to),await s.play("bonk"),s.sound("knock"),s.say(
"There. A perfect fit.",2600),await s.play("proud"),p.dir=-d,s.say("What did I pin it on?",2400),k.set("happy"),s.react("laugh"),await s.play("lost"),s.say("Ah. That is where I lef\
t it.",2600),await s.play("sway"),await k.duck()},wall:async s=>{const p=s.pet;p.dir=p.x<s.w/2?-1:1,await s.play("dizzy"),s.say("Who put that there?",3e3),await s.play("bonk"),s.say(
"Still there.",2600),await s.play("greet")},space:async s=>{s.say("Very dark up there. As usual.",3600),await s.play("dizzy"),await s.play("shake"),s.say("Somebody should put a lam\
p up.",3200),await s.play("lamp")}},MISHAP=async s=>{const p=s.pet,u=s.u;await s.play("sneeze"),s.set("leap"),s.sound("wind"),await s.soar("fall",{up:80,along:40,ms:1500}),s.say("I\
 can see my house from here!",1700),await s.wait(1100),await s.descend(null,{fast:160}),s.sound("thump"),s.shake(3),s.burst(p.x,p.y,["#a09ab0","#7d788f"],12,34,2*u),await s.play("l\
and"),s.say("It was a very nice house.",3200),await s.play("ruffle")},own=PIXEL_MASCOTS.mop,{kit,COLOURS:WOOLS,FLOOR:GROUND,OX:LEFT,OY:TOP,FPS:RATE,A:ANIM}=own,WARM=["beanie","chul\
lo","scarf","pompoms","santa","tree","snowman"],LOOKS=own.SLOTS,KIDS=["rust","cream","grey","choc","pink"];Object.assign(own,{about:"Our take on Llama and Ollama: a llama who sees \
nothing, and knows the way",basedOn:{what:"Llama and Ollama",owner:"Meta or Ollama"},feet:{x:38+LEFT,y:GROUND+1+TOP},body:{seat:5,w:40,h:40,over:6,reach:27,back:21},turn:"flip",faces:-1,
anims:kit.infoOf(),draw:(id,f,o)=>kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,undo:!0,stands:id=>ANIM[id]?.at&&38-ANIM[id].at[0],fps:id=>ANIM[id]?.fps||RATE,wish:{act:"fl\
ute",pic:"pipes-10"},gaze:{speed:3,patience:10},peeks:.2,states:{idle:["idle","idle","sway","stare","lamp"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:[
"jump","drink","shake","yawn","sneeze","bump","moth","spit","flute","lost","paint","stars"],snowy:["flakes","snowllama","icicle"],thinking:["think","pace","ponder"],writing:["work",
"rush","scribe"],tool:["read","dig","mend"],subagents:["pace","rush","mend"],calling:["ring"],thanks:["proud"],compacting:["load","pack"],waiting:["wave","ask","knock","ring","lift"],
done:["party","dance","proud"],failed:["saw","sorry","dizzy","faint","rain"],asleep:["sleep","loaf"],waking:["wake","stretch"],tap:["hearts","nuzzle"],tickle:["ruffle","hum"],hungry:[
"hungry","tummy","plate","beg"],full:["full"],kick:["shake"],growing:["grow"],hello:["greet","wave"],coin:["coin"],meet:["greet","who"],give:["give"],take:["take"],drag:["drag"],shaken:[
"shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["flute"],listen:["tunes"],nod:["nod"],mind:["mind"],types:["types"],well:["well"],ready:["flute-wait"],scared:["scared"],
slip:["slip"],sing:["sing"],dine:["dine"],homage:["homage"],faint:["ko"],revive:["getup"],unmoved:["barrier"],block:["barrier"],snubbed:["spat"],leap:["leap"],party:["cheer"],hero:[
"hero"]},glide:[18,50],pace:{id:"pace",speed:ANIM.pace.speed},moves:Object.fromEntries([["walk"],["run"],["flee",{hidden:!0}],["carry"],["sneak"],["pronk",{level:2}],["skate",{wear:WARM,
ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),mishap:{odds:.05,level:2,play:MISHAP},cuts:{play:"steal-wire",bites:[24,40,56],at:[27,21],word:"MUNCH",tell:"hum",
eats:!0},pranks:{lead:5,mistaken:5,buff:4,stray:3,block:2},insulated:!0,foods:[{id:"hay",name:"Hay",eat:"eat-hay"},{id:"apple",name:"Apple",eat:"eat"},{id:"carrot",name:"Carrot",eat:"\
eat-carrot"},{id:"cactus",name:"Cactus",eat:"eat-cactus"},{id:"popcorn",name:"Popcorn",eat:"eat-popcorn",rarity:"common"},{id:"bunch",name:"Bunch of flowers",eat:"eat-bunch"},{id:"\
floss",name:"Candy floss",eat:"eat-floss",rarity:"uncommon"}],things:[{id:"comb",name:"Comb",use:"comb",quick:!0},{id:"clip",name:"Hair clip",use:"clip",quick:!0},{id:"specs",name:"\
Glasses",use:"specs",quick:!0},{id:"torch",name:"Torch",use:"torch",quick:!0},{id:"tome",name:"Thick book",use:"story",quick:!0,says:!0},{id:"dart",name:"Dart",use:"darts",quick:!0},
{id:"pipes",name:"Pan pipes",use:"flute",quick:!0},{id:"ball",name:"Ball",use:"ball",quick:!0},{id:"map",name:"Old map",use:"read",quick:!0},{id:"gift",name:"Present",use:"party",gives:"\
snack"},{id:"egg",name:"An egg",gives:"friend"}],thing:id=>kit.crop(l=>kit.ITEMS[id](l,30,50)),stages:{abbey:{scene:"crossing",up:[2,18],down:[150,166]},selfie:{scene:"citadel",up:[
2,18],down:[142,158]},noon:{scene:"western",up:[2,16],down:[166,182]},circle:{scene:"savanna",up:[2,16],down:[166,182],moves:[40,84]}},copies:{"cobble:saber":"steal-saber","nimbo:c\
aptcha":"steal-captcha","nook:matrix":"steal-matrix","rollo:juggle":"steal-juggle"},spot:{kind:"coats",sits:["confide","confide","loaf"],leads:["confide"],unpacks:{in:"furnish",out:"\
unfurnish"},lips:kit.lipsAt,name:"A coat stand on a rug",moved:["Hold on to him!","Is it windy in here?","He gets sick in cars."]},costume:"super",wear:[{id:"plain",name:"Just wool"},
{id:"bell",name:"Bell",rarity:"common"},{id:"bandana",name:"Bandana",rarity:"common"},{id:"tie",name:"Tie",rarity:"common"},{id:"scarf",name:"Scarf",rarity:"common",season:"winter"},
{id:"pompoms",name:"Pompoms",rarity:"uncommon"},{id:"cap",name:"Cap",rarity:"common"},{id:"tophat",name:"Top hat",rarity:"common"},{id:"shades",name:"Sunglasses, to be safe",rarity:"\
common"},{id:"bow",name:"Bow",rarity:"common"},{id:"lampshade",name:"Lampshade",rarity:"uncommon"},{id:"cone",name:"Traffic cone",rarity:"uncommon"},{id:"curlers",name:"Curlers",rarity:"\
uncommon"},{id:"headlamp",name:"Headlamp",rarity:"uncommon"},{id:"chullo",name:"Hat from the Andes",rarity:"uncommon"},{id:"crown",name:"Crown",rarity:"rare"},{id:"beanie",name:"Wo\
olly hat",rarity:"common",season:"winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",auto:!1},{id:"party",name:"Party hat",rarity:"common",season:"newyear"},
{id:"hearts",name:"Heart glasses",rarity:"uncommon",season:"valentine"},{id:"wreath",name:"Flowers",rarity:"uncommon",season:"spring"},{id:"nest",name:"A bird who lives there now",
rarity:"rare",season:"spring"},{id:"bunny",name:"More ears",rarity:"uncommon",season:"easter"},{id:"straw",name:"Straw hat",rarity:"uncommon",season:"summer"},{id:"acorn",name:"Aco\
rn cap",rarity:"uncommon",season:"autumn"},{id:"witch",name:"Witch hat",rarity:"uncommon",season:"halloween"},{id:"disco",name:"Mirror ball",rarity:"epic",season:"newyear"},{id:"cu\
pid",name:"Cupid",rarity:"epic",season:"valentine"},{id:"bee",name:"Bee",rarity:"epic",season:"spring"},{id:"egg",name:"Easter egg",rarity:"epic",season:"easter"},{id:"icecream",name:"\
Ice cream",rarity:"epic",season:"summer"},{id:"toadstool",name:"Toadstool",rarity:"epic",season:"autumn"},{id:"ghost",name:"Ghost, holes in the wrong place",rarity:"epic",season:"h\
alloween"},{id:"tree",name:"Christmas tree",rarity:"legendary",season:"christmas"},{id:"snowman",name:"Snowman",rarity:"epic",season:"winter"},{id:"rug",name:"Rug from the old pala\
ce",rarity:"epic"},{id:"shorn",name:"Fresh from the barber",rarity:"epic"},{id:"sheep",name:"In disguise",rarity:"epic"},{id:"pinata",name:"Piñata",rarity:"legendary"},{id:"astro",
name:"Astronaut",rarity:"legendary"},{id:"super",name:"If looks could grill",rarity:"legendary"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"},{id:"court",name:"\
Hat with legs",rarity:"legendary",reward:"tip"}],colours:[{id:"rust",name:"Rust"},{id:"cream",name:"Cream",rarity:"common"},{id:"choc",name:"Milk and chocolate",rarity:"common"},{id:"\
grey",name:"Grey",rarity:"common"},{id:"coal",name:"Coal",rarity:"uncommon"},{id:"blossom",name:"Blossom",rarity:"rare"},{id:"gold",name:"Gold",rarity:"epic"}].map(c=>({swatch:WOOLS[c.
id][0][2],...c})),hands:{items:kit.ITEMS,rect:kit.rect,at:[-1,-4]},games:{hand:"rock",glad:"proud",bite:[26,10,4]},mouth:[23,22],swim:{id:"walk",deep:14,say:"Is it raining?"},watches:{
notice:["lost","Is something on?"],warn:["bump","Behind you! Or in front!"],ouch:["wave","What was that?"],blame:["spat","That was the lamp."],gotcha:["well","I saw that coming."],
laugh:["cheer"]},onlooker:{wakes:1.6,nosy:.7,shy:.1,own:["moth","lost","yawn"]},crowd:{cousin:"laugh",emperor:"scared",player:"dance",drama:"laugh",cowbell:"dance",quiff:"dance",luck:"\
scared",coyote:"laugh",barber:"laugh",carpet:"laugh"},shake:{bits:dress=>{const c=WOOLS[dress?.colour]||WOOLS.rust;return[c[0][2],c[0][3],"#fff2c4"]},after:"shake"},slots:LOOKS,dress:(outfit,colour)=>({
outfit,colour}),secrets:[{id:"cousin",name:"A relative of somebody",hint:"Some families have one like this, and nobody can follow a word"},{id:"emperor",name:"He used to be somebod\
y",hint:"He was important once, until he drank from the wrong bottle"},{id:"player",name:"The best player of 1997",hint:"It really was good at one thing, and it was not kind to him"},
{id:"credits",name:"Those responsible",hint:"They have been replaced at great expense"},{id:"drama",name:"Such a drama",hint:"Every group chat has one of these"},{id:"two",name:"Wh\
ich way?",hint:"A doctor who talked to animals knew one with two heads"},{id:"justice",name:"Blind, as it should be",hint:"She stands on the courthouse, and she can't see either"},
{id:"swing",name:"Three goes",hint:"There is a party, and something colourful hangs over it"},{id:"abbey",name:"Across the road",hint:"Four of them, a zebra crossing, and a street \
in London"},{id:"selfie",name:"They came for the ruins",hint:"A famous old city in the mountains. Somebody is in the way"},{id:"carpet",name:"It still flies",hint:"It is somewhere \
under his fringe, rolled up"},{id:"mop",name:"Somebody had to",hint:"Has the floor always been so clean?"},{id:"rapunzel",name:"Let it down",hint:"There is a tower without stairs"},
{id:"barber",name:"Only the ends, please",hint:"It would take somebody small, and very quick"},{id:"coyote",name:"Nobody told him",hint:"You only fall once you look down"},{id:"luc\
k",name:"A nice quiet walk",hint:"He has never had an accident, he says"},{id:"cowbell",name:"More of it",hint:"There is a fever, and only one thing helps"},{id:"quiff",name:"He ha\
s left the building",hint:"That fringe goes the other way, too"},{id:"thread",name:"One loose end",hint:"It should have been left alone"},{id:"noon",name:"High noon",hint:"This tow\
n is not big enough for him and a cactus"},{id:"circle",name:"The circle of wool",hint:"Somebody was born, and everybody has to see it"},{id:"chess",name:"Without looking",hint:"Gr\
andmasters do it with a blindfold"},{id:"optician",name:"The first line, please",hint:"He has an appointment about his eyes"},{id:"tail",name:"Pin it on",hint:"A game for birthdays\
, and he is good at the first half",play:SCENES.tail},{id:"wall",name:"Who put that there?",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",
name:"It was dark up there",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"flake",name:"One landed on him",hint:"He needs something warm to wear, and\
 a moment",wear:WARM},{id:"slalom",name:"Every single gate",hint:"Dress him for the snow, and keep out of the way",wear:WARM},{id:"pole",name:"They told him not to",hint:"Something\
 warm to wear, a lamp post, and hard frost",wear:WARM},{id:"guard",name:"On duty",hint:"They are not allowed to laugh",wear:["court"],reward:"tip"}],achievements:[{id:"combs-5",name:"\
It is in there somewhere",how:"Give him a comb 5 times",when:{count:"item:comb",of:5}},{id:"cactus-10",name:"It tickles",how:"Feed him 10 cactuses",when:{count:"feed:cactus",of:10}},
{id:"clips-5",name:"So that is what it looks like",how:"Give him a hair clip 5 times",when:{count:"item:clip",of:5}},{id:"pipes-10",name:"From the high mountains",how:"Have him pla\
y the pan pipes 10 times",when:{count:"anim:flute",of:10}},{id:"thrown",name:"What was that?",how:"Throw him into the wall and into space",when:{secretsOf:["wall","space"]}},{id:"b\
lind",name:"With his eyes shut",how:"See him play chess, judge and swing a stick",when:{secretsOf:["chess","justice","swing"]}},{id:"hats",name:"He says they all look the same",how:"\
Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}},{id:"wools",name:"The whole herd",how:"Try on all of his colours",when:{each:Object.keys(WOOLS).map(c=>"colour:"+c)}}],post:[
"Here. I think it is a letter. Or a cat.","This was in front of my nose. It is yours, probably."],sayings:["It smells like a sad ending.","Chapter one: paper. Chapter two: more pap\
er.","I read it twice. It was a menu.","Very moving. I may have held it upside down.","It is about a llama. They all are.","A good book. A little dry."],little:{names:KIDS,w:28,h:26,
feet:{x:14,y:25},gap:22,scale:1,speed:24,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir}={})=>({...kit.picture(28,26,l=>{const air=state==="jumping",glad=state===
"happy"||state==="done";kit.cria(l,1,0-(state==="happy"?Math.round(3*Math.abs(Math.sin(f/3))):0),f,{kind:i%5,walk:state==="walking"||air,open:glad&&f%12<7,up:glad?2:0,wag:glad}),state===
"working"&&kit.task(l,i,-9,0,f)}),flip:dir>0})}}),PIXEL_MASCOTS.mop.acts=[{id:"flute",name:"Play the pan pipes",play:async s=>{const p=s.pet,l=s.invite();for(const g of l)g.do(async x=>{
x.dir=x.x<p.x?1:-1,x.loop(x.pick("listen")),await x.wait(7e3),await x.act("party")},14e3);s.set("flute"),await s.wait(7600),await s.play("proud")}},{id:"carpet",name:"Get the carpe\
t out",play:"carpet"},{id:"quiff",name:"Sing the king's songs",play:"quiff"},{id:"spit",name:"Spit",play:"spit"},{id:"clip",name:"Show us your eyes",play:"clip"},{id:"back",name:"W\
alk backwards",play:async s=>{const p=s.pet,[a,b]=p.range(),d=p.x<(a+b)/2?1:-1,x0=p.x,x1=p.x+d*Math.min(110*s.u,(d>0?b:a)*d-p.x*d);p.dir=-d,s.set("back"),await s.carry(Math.max(900,
Math.abs(x1-x0)/(.7*p.cell*16)*1e3),t=>{p.x=x0+(x1-x0)*t}),await s.play("skid"),s.say("Nobody noticed.",2200),await s.play("well")}},{id:"lead",name:"Lead the way",play:async s=>{await s.
prank("lead")||await s.play("bump")}},{id:"mistaken",name:"Say hello to somebody",play:async s=>{await s.prank("mistaken")||await s.play("lamp")}},{id:"buff",name:"Play blind man's\
 buff",play:async s=>{await s.prank("buff")||await s.play("who")}},{id:"stray",name:"Aim at nobody",play:async s=>{await s.prank("stray")||await s.play("spat")}}];{const again=(l,what)=>Object.
fromEntries(l.map(f=>[f,what])),NOSE=[[270,150,1],[980,260,.22],[2250,400,.08]],OPEN=[[760,240,1],[1250,300,.75],[2600,500,.25]],mm=(k,at,d,lo,hi=lo,end=hi)=>k.chip(at,d,[[0,lo],[.45,
hi],[1,end]],{w:k.throat(hi,NOSE,.25),vib:d>.3?[5.5,.3]:[0,0],env:[[0,.2],[.2,1],[.75,.8],[1,0]],g:1.2}),ah=(k,at,d,lo,hi,end=lo)=>[k.chip(at,d,[[0,lo],[.3,hi],[1,end]],{w:k.throat(
hi,OPEN,.45),env:[[0,.4],[.15,1],[.7,.8],[1,0]]}),k.chip(at,d,2300,{w:"noise",env:k.FADE,g:.07})],hums=(k,l,loud=.6)=>k.mix(l.map(([at,d,...f])=>mm(k,at,d,...f)),{loud,echo:[.09,.14]}),
air=(k,at,d,a,b,g=1)=>k.chip(at,d,[[0,a],[1,b]],{w:"noise",env:k.SWELL,g}),wool={5:"rustle",11:"rustle"},meal={8:"munch",16:"chew",36:"munch",44:"chew",64:"munch",72:"chew",90:"gla\
d"};PIXEL_MASCOTS.mop.sounds={hello:"hello",calls:["oh","alarm"],little:"meep",mouth:{oh:[[0,.26,.7]],alarm:[[0,.12,.8],[.17,.12,.8],[.34,.12,.8],[.51,.16,.8]],yawn:[[0,.95,.9]],thankyou:[
[0,.9,.6]]},tone:53,sing:(k,n,d)=>k.chip(0,d,[[0,k.note(n)*.97],[Math.min(.4,.07/d),k.note(n)],[1,k.note(n)]],{w:k.throat(k.note(n),NOSE,.4),vib:[4.8,.22],env:k.sung(d)}),make:{hello:k=>hums(
k,[[0,.13,175,185],[.17,.3,208,262,294]],.7),hm:k=>hums(k,[[0,.28,165,185,175]],.5),what:k=>hums(k,[[0,.34,175,208,311]],.55),glad:k=>hums(k,[[0,.12,196,220],[.15,.12,220,262],[.3,
.3,262,330,294]],.6),sorry:k=>hums(k,[[0,.24,233,220,185],[.3,.42,185,175,131]],.5),chuckle:k=>hums(k,[[0,.07,196],[.1,.07,185],[.2,.07,196],[.3,.12,175,165]],.5),grumble:k=>k.mix(
[mm(k,0,1.3,110,131,147),k.chip(0,1.3,[[0,55],[1,73]],{w:k.TRI,vib:[9,.6],env:k.SWELL,g:.7})],{loud:.6}),tune:k=>hums(k,[[0,.3,175],[.34,.14,208],[.5,.3,233],[.84,.5,208,208,175]],
.5),oh:k=>k.mix(ah(k,0,.26,220,370,262),{loud:.65,echo:[.08,.15]}),alarm:k=>k.mix([0,.17,.34,.51].map((t,i)=>ah(k,t,i>2?.16:.12,392+i*14,587+i*10,440)),{loud:.65,echo:[.08,.2]}),yawn:k=>k.
mix(ah(k,0,.95,165,277,117),{loud:.5,echo:[.1,.15]}),puff:k=>k.mix([air(k,0,.26,900,3400),air(k,.1,.2,5200,2600,.4)],{loud:.45}),sneeze:k=>k.mix([ah(k,0,.2,220,330),k.chip(.27,.24,
[[0,6200],[1,1300]],{w:"noise",env:k.DOWN,g:1.1}),ah(k,.27,.16,494,311)],{loud:.65}),spit:k=>k.mix([k.chip(0,.05,[[0,2600],[1,900]],{w:"noise",env:k.DOWN,g:1.1}),k.chip(.02,.12,[[0,
720],[1,190]],{w:k.TRI,env:k.DOWN})],{loud:.55}),chew:k=>k.mix([0,.19].map((t,i)=>[k.chip(t,.07,1300-i*260,{w:"noise",env:k.SWELL,g:.7}),k.chip(t,.06,150,{w:k.TRI,env:k.DOWN,g:.6})]),
{loud:.35}),munch:k=>k.mix([k.chip(0,.05,3e3,{w:"noise",env:k.DOWN,g:1}),k.chip(.06,.07,1700,{w:"noise",env:k.DOWN,g:.7}),k.chip(0,.07,210,{w:k.TRI,env:k.DOWN})],{loud:.45}),meep:k=>k.
mix([k.chip(0,.13,[[0,494],[.5,622],[1,587]],{w:k.throat(622,NOSE,.3),env:k.FADE,g:1.2}),k.chip(0,.13,[[0,988],[.5,1245],[1,1175]],{w:k.TRI,env:k.FADE,g:.35})],{loud:.45}),plate:k=>k.
mix([[0,1320],[0,2090],[.02,3310]].map(([t,f],i)=>k.chip(t,.5-i*.12,f,{w:k.TRI,env:k.FADE,g:1-i*.3})),{loud:.45}),cowbell:k=>k.mix([k.chip(0,.16,562,{duty:.5,env:k.DOWN}),k.chip(0,
.13,845,{duty:.5,env:k.DOWN,g:.8}),k.chip(0,.02,5200,{w:"noise",env:k.DOWN,g:.4})],{loud:.5}),thankyou:k=>k.mix([[0,.12,165,196],[.15,.1,196,185],[.3,.6,220,247,131]].map(([t,d,...f])=>ah(
k,t,d,...f)),{loud:.6,echo:[.13,.35]}),jabber:k=>k.mix([0,.13,.24,.4,.5,.63,.8].map((t,i)=>ah(k,t,.09,[330,415,294,466,370,311,440][i],[415,330,392,370,494,392,294][i])),{loud:.55}),
burp:k=>k.mix([k.chip(0,.34,[[0,98],[.4,131],[1,73]],{w:k.throat(110,OPEN,.5),vib:[11,.35],env:k.SWELL}),k.chip(0,.3,900,{w:"noise",env:k.SWELL,g:.2})],{loud:.55}),unravel:k=>k.mix(
Array.from({length:11},(_,i)=>k.chip(i*.055,.035,700+i*70,{w:k.TRI,env:k.DOWN,g:.7})),{loud:.45})},cues:{shake:{8:"rustle",16:"rustle",24:"rustle",45:"puff"},yawn:{10:"yawn"},sneeze:{
14:"sneeze",30:"oh",72:"hm"},bump:{34:"knock",49:"sorry",60:"hm"},moth:{13:"puff",52:"hm",101:"rustle"},spit:{6:"hm",22:"spit",38:"splat",50:"chew"},flute:{0:"part"},lost:{20:"what",
41:"hello",57:"glad"},comb:{14:"rustle",24:"rustle",34:"rustle",44:"rustle",62:"what",96:"gulp"},clip:{26:"snap",45:"alarm",102:"snap",106:"hm"},torch:{24:"snap",40:"what",98:"what",
105:"snap"},darts:{32:"whoosh",52:"oh",62:"glad"},specs:{18:"rustle",32:"glad",70:"glad",104:"rustle"},tunes:{0:"bossa"},well:{6:"hm"},call:{5:"hello",18:"hello",36:"meep",44:"meep",
52:"meep"},thanks:{26:"whoosh",42:"rustle",52:"meep",60:"meep"},wave:{4:"hello"},ask:{8:"what",56:"what"},knock:again([8,18,28],"knock"),ring:{0:"bell",14:"bell",28:"bell",46:"what"},
lift:{16:"puff",26:"hello"},party:{6:"hop",20:"thump",36:"thump",52:"thump",60:"glad"},dance:{2:"groove"},cheer:{4:"glad"},proud:{8:"glad",48:"what"},saw:{4:"whoosh",20:"alarm",60:"\
hm"},sorry:{14:"sorry",52:"sorry"},dizzy:{0:"what"},faint:{10:"creak",19:"thump",62:"what",84:"hm"},rain:{10:"drip",24:"drip",38:"drip",52:"drip",66:"sorry",83:"rustle"},wake:{4:"h\
op",15:"thump",24:"hm"},stretch:{16:"creak",44:"creak",50:"yawn"},hearts:{6:"glad"},nuzzle:{12:"rustle",24:"hm"},ruffle:{2:"rustle",12:"rustle",47:"puff",58:"what"},hum:{6:"grumble",
53:"spit"},drag:{10:"what"},fall:{0:"alarm"},land:{1:"thump",30:"hm"},shaken:again([0,12],"rustle"),woozy:{6:"sorry",54:"hm"},run:{2:"alarm"},flee:{2:"alarm"},jump:{6:"hop",15:"oh",
24:"thump",42:"hm"},leap:{8:"hm",20:"oh"},pronk:{4:"boing",20:"thump"},skid:{0:"slide",22:"hm",42:"hm"},give:{16:"thump",30:"hello"},take:{15:"rustle",34:"what"},coin:{8:"rustle",30:"\
coin",38:"what",58:"glad"},...Object.fromEntries(["eat","eat-hay","eat-carrot","eat-popcorn"].map(a=>[a,meal])),"eat-cactus":{...meal,12:"what"},"eat-bunch":{12:"sniff",20:"sniff",
36:"glad",61:"munch",78:"chew",90:"chew",102:"chew",114:"munch",126:"glad"},"eat-floss":{8:"munch",16:"chew",34:"munch",42:"chew",60:"munch",68:"chew",88:"snap",106:"chew",116:"mun\
ch",134:"gulp",138:"glad"},drink:{12:"slurp",28:"slurp",44:"slurp",68:"drip",77:"rustle"},tummy:{8:"tummy",42:"hello"},hungry:{8:"sniff",26:"sniff",44:"sniff",68:"sorry"},plate:{10:"\
plate",26:"plate",42:"plate",64:"sorry"},beg:{6:"what",44:"chew"},full:{20:"tummy",34:"burp",52:"glad"},ball:{22:"knock",46:"knock",64:"what",70:"glad"},grow:{6:"levelup",20:"rustl\
e",40:"glad"},sing:again([2,34],"tune"),scared:{1:"alarm"},ko:{0:"oh",11:"thump"},getup:{20:"thump",34:"hm"},hero:{4:"fanfare",24:"heroic"},slip:{0:"oh",4:"slide",17:"thump",58:"hm"},
homage:{12:"hello"},dine:{6:"munch",22:"chew",38:"munch",54:"chew"},greet:{8:"hello",38:"hello"},who:{10:"sniff",26:"sniff",44:"what",60:"glad"},spat:{6:"hm",20:"spit",40:"what"},bonk:{
2:"knock",14:"what"},flakes:{10:"snow",60:"snow",118:"what",128:"rustle"},snowllama:{12:"snow",34:"snow",56:"snow",78:"snow",110:"glad"},skate:{1:"waltz",2:"ice",32:"ice"},icicle:{
14:"puff",32:"puff",50:"puff",60:"ice",78:"crack",86:"chew"},off:{18:"tick",27:"yawn"},cousin:{12:"squeak",58:"jabber",90:"jabber",128:"whoosh"},emperor:{7:"clink",22:"gulp",45:"bo\
om",58:"royal",92:"glad",148:"boom",164:"what"},player:{14:"tick",26:"disco",98:"alarm",140:"powerdown"},credits:{14:"savanna",74:"meep",94:"meep",120:"sorry"},drama:{14:"opera",62:"\
oh",93:"thump",116:"splat",152:"glad"},two:{36:"what",58:"hello",64:"hello",78:"creak",96:"creak",128:"hm",140:"hm"},justice:{20:"opera",116:"clink",134:"clink",150:"hm"},swing:{37:"\
whoosh",65:"whoosh",93:"crack",98:"glad",130:"thump",142:"thump",160:"chew"},abbey:{14:"riff",78:"camera",100:"riff"},selfie:{20:"island",78:"camera",100:"chew"},carpet:{6:"rustle",
14:"whoosh",40:"magic",60:"desert",98:"oh",160:"thump"},mop:{22:"splash",40:"squeak",58:"squeak",76:"squeak",94:"squeak",106:"twinkle",122:"rustle",146:"what"},rapunzel:{26:"hello",
36:"rustle",62:"creak",84:"creak",106:"creak",134:"meep",142:"glad"},barber:{...again([28,36,44,52,60],"snap"),72:"meep",98:"alarm",133:"whoosh",150:"hm"},coyote:{18:"west",68:"che\
w",94:"twang",104:"oh",118:"whistle",127:"thump",150:"hm"},luck:{14:"tiptoe",45:"boom",83:"clatter",109:"thump",126:"glad"},cowbell:{...again([22,38,54,70],"cowbell"),60:"meep",86:"\
funk",...again([88,104,120,136],"cowbell")},quiff:{16:"rustle",24:"pop",40:"surfrock",118:"thankyou",158:"rustle"},thread:{24:"meep",36:"unravel",56:"unravel",76:"unravel",98:"what",
132:"unravel",168:"hm"},noon:{14:"west",86:"hm",103:"spit",118:"whoosh",128:"glad",150:"hello"},circle:{12:"savanna",84:"meep",100:"hm"},chess:{44:"knock",72:"what",112:"knock",126:"\
clatter",134:"glad"},optician:{24:"what",64:"what",110:"what",134:"bell",142:"glad"},flake:{4:"snow",46:"twinkle",60:"what",94:"puff",106:"sorry"},slalom:{18:"snowtune",46:"knock",
70:"knock",94:"knock",118:"knock",146:"glad"},pole:{30:"ice",50:"what",78:"creak",106:"creak",132:"pop",152:"sorry"},guard:{4:"march",62:"meep",94:"hop",122:"puff",134:"chuckle"},"\
steal-saber":{22:"saber",40:"clang",58:"saber",72:"clang",90:"saber",104:"clang",120:"glad"},"steal-captcha":{...again([26,36,46,56,66,76,86,96,106],"key"),114:"tada",128:"glad"},"\
steal-matrix":{34:"whoosh",46:"munch",60:"chew",74:"whoosh",112:"what"},"steal-juggle":{18:"whoosh",34:"whoosh",50:"whoosh",72:"what",92:"knock",102:"knock",112:"splat",122:"hm"},"\
steal-wire":{...again([24,40,56],"munch"),68:"chew"}},bag:{first:wool,last:{11:"rustle",5:"rustle"}},soft:{idle:{4:"chew",28:"chew",91:"puff"},sway:{50:"hm"},stare:{42:"hm"},lamp:{
12:"hm",40:"hm",76:"what",102:"hm"},story:{6:"sniff",30:"sniff",54:"page",96:"glad"},paint:{6:"scribble",24:"scribble",44:"scribble",64:"scribble",110:"glad"},stars:{12:"cricket",58:"\
oh"},nod:{8:"tune"},mind:{100:"chew"},types:{2:"key",10:"key",18:"key",26:"key",34:"key",48:"hm"},load:{2:"engine",40:"whirr",74:"glad"},pack:again([15,49,83],"rustle"),think:{8:"h\
m",40:"chew",64:"hm"},pace:{20:"hm",68:"hm"},ponder:{10:"what",68:"hm",80:"glad"},read:{6:"sniff",34:"sniff",60:"sniff",84:"what"},furnish:{12:"rustle",50:"hm",136:"glad"},unfurnish:{
14:"rustle",100:"hm"},confide:{8:"hm",20:"hm",34:"hm",77:"hm",100:"glad"},dig:{9:"rustle",30:"thump",53:"rustle",74:"thump",97:"rustle",118:"glad"},mend:{11:"knock",27:"knock",43:"\
knock",59:"knock",75:"knock",84:"what"},work:again([0,8,16,24,32,40,48,56,64,72],"key"),rush:again([0,12,24,36],"keys"),scribe:{6:"scribble",36:"scribble",66:"scribble",96:"hm"},crew:{
6:"hm",20:"meep",36:"meep"},teach:{8:"meep",28:"meep",48:"meep",74:"glad"},sleep:{11:"snore",60:"snore",110:"snore"},loaf:{11:"snore",60:"snore",154:"chew"},sneak:{0:"step",12:"ste\
p",24:"step",36:"step"},back:{30:"what"},roof:{10:"chew",74:"hm",116:"chew"},peek:{24:"chew",74:"hm"},barrier:{20:"chew",60:"hm"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.mop;export{stdin_default as default};
