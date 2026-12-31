/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const INK="#17131f",WHITE="#ffffff",PAPER="#fbf5ea",layer=()=>new Array(12512).fill(null);let M=[1,
0,0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+
o[2]*s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=o},planted=(x,y,fn)=>{const o=M,a=Math.round(x),b=Math.round(y),[u,v]=at(x,y);M=[...o.
slice(0,4),Math.round(u)-o[0]*a-o[2]*b,Math.round(v)-o[1]*a-o[3]*b];try{return fn(a,b)}finally{M=o}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},raw=(l,x,y,c)=>{x=Math.round(x)+
30,y=Math.round(y)+34,x>=0&&y>=0&&x<136&&y<92&&(l[y*136+x]=c)},put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,v,c)},cell=(l,x,y)=>(x=Math.round(x)+30,y=Math.round(y)+34,x>=0&&y>=0&&x<136&&
y<92?l[y*136+x]:null),tilted=(w,h)=>Math.abs(M[1])>.02&&w*h>4,leaning=(l,x,y,w,h,c)=>{const cx=x+(w-1)/2,cy=y+(h-1)/2,a=Math.max(w,1)/2,b=Math.max(h,1)/2,[u,v]=at(cx,cy),D=M[0]*M[3]-
M[1]*M[2],r=Math.ceil(Math.hypot(a,b))+1,m=Math.round(u),n=Math.round(v);for(let q=n-r;q<=n+r;q++)for(let p=m-r;p<=m+r;p++){const i=p-u,j=q-v,e=(i*M[3]-j*M[2])/D,f=(j*M[0]-i*M[1])/
D;e>=-a&&e<a&&f>=-b&&f<b&&raw(l,p,q,c)}},rect=(l,x,y,w,h,c=1)=>{if(tilted(w,h))return leaning(l,x,y,w,h,c);if(h===1&&w>3&&Math.abs(M[1])>.3)return line(l,x,y,x+w-1,y,c);let[u,v]=at(
x,y);M[0]<-.7&&(u-=w-1,v-=h-1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)raw(l,Math.round(u)+i,Math.round(v)+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(M[0]<.85){const w=rows[0].length,h=rows.
length,[u2,v2]=at(x+w/2,y+h/2),r=Math.ceil(Math.hypot(w,h)/2)+1;for(let q=Math.round(v2)-r;q<=v2+r;q++)for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=p-u2,b=q-v2,i=Math.floor(a*M[0]+
b*M[1]+w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?w-1-i:i];pal[k]&&raw(l,p,q,pal[k])}return}const[u,v]=at(x,y).map(Math.round);rows.forEach((r,j)=>[...r].forEach((k,i)=>{
pal[k]&&raw(l,u+(flip2?r.length-1-i:i),v+j,pal[k])}))},fill=(l,p,c)=>{let a=1e9,b=-1e9;for(const[,y]of p)a=Math.min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+
.01,cut=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const[m,n]=p[i],[q,r]=p[j];n>v!=r>v&&cut.push((q-m)*(v-n)/(r-n)+m)}cut.sort((m,n)=>m-n);for(let i=0;i+1<cut.length;i+=2)for(let x=Math.
ceil(cut[i]-.01);x<cut[i+1]-.01;x++)raw(l,x,y,c)}},poly=(l,p,c=1)=>fill(l,p.map(([x,y])=>at(x,y)),c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,
0,1,2].map(k=>p[(i+k+n)%n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{
const[u,v]=at(cx,cy);if(Math.abs(M[1])>.3&&Math.abs(rx-ry)>.5){const o=[];for(let i=0;i<28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}for(let y=Math.
ceil(v-ry);y<=v+ry;y++)for(let x=Math.ceil(u-rx);x<=u+rx;x++)((x-u)/rx)**2+((y-v)/ry)**2<=1&&raw(l,x,y,c)},curve=(l,p,w0,w1,col=1)=>{const[a,b,c,d]=p.map(q=>at(...q));for(let i=0;i<=
60;i++){const t=i/60,v=1-t,q=k=>v**3*a[k]+3*v*v*t*b[k]+3*v*t*t*c[k]+t**3*d[k],r=(w0+(w1-w0)*t)/2,x=q(0),y=q(1);if(r<.8){raw(l,x,y,col);continue}for(let Y=Math.floor(y-r);Y<=y+r;Y++)
for(let X=Math.floor(x-r);X<=x+r;X++)(X+.5-x)**2+(Y+.5-y)**2<=r*r+.2&&raw(l,X,Y,col)}},line=(l,x0,y0,x1,y1,c=1,w=1)=>{const a=at(x0,y0),b=at(x1,y1),n=Math.max(1,Math.ceil(Math.max(
Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))));for(let i=0;i<=n;i++)for(let j=0;j<w;j++)raw(l,a[0]+(b[0]-a[0])*i/n+j,a[1]+(b[1]-a[1])*i/n,c)},tidy=(s,a,b,c,d)=>{for(let k=0;k<2;k++){const o=s.
slice();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const i=y*136+x,m=(x&&o[i-1]?1:0)+(x<135&&o[i+1]?1:0)+(y&&o[i-136]?1:0)+(y<91&&o[i+136]?1:0);o[i]&&m<2?s[i]=null:!o[i]&&m>2&&(s[i]=
o[i-1]||o[i+1])}}};function part(d,fn,ramp2,o={}){const s=layer();fn(s);let a=136,b=92,c=-1,e=-1;for(let i=0;i<s.length;i++)if(s[i]){const x=i%136,y=(i-x)/136;x<a&&(a=x),x>c&&(c=x),
y<b&&(b=y),y>e&&(e=y)}if(c<0)return s;a=Math.max(0,a-1),b=Math.max(0,b-1),c=Math.min(135,c+1),e=Math.min(91,e+1),o.tidy!==!1&&tidy(s,a,b,c,e);const g=(x,y)=>x<0||y<0||x>=136||y>=92?
null:s[y*136+x],[dk,base,hi]=ramp2.length>2?ramp2:ramp2.length>1?[ramp2[0],ramp2[1],ramp2[1]]:[ramp2[0],ramp2[0],ramp2[0]],n=o.n??1,q=Math.ceil(n*.7),h=Math.max(1,n-1);for(let y=b;y<=
e;y++)for(let x=a;x<=c;x++)g(x,y)?d[y*136+x]=s[y*136+x]!==1?s[y*136+x]:!g(x,y+n)||!g(x+h,y)||!g(x+q,y+q)?dk:!g(x,y-1)||!g(x-1,y-1)?hi:base:o.ink!==null&&(g(x-1,y)||g(x+1,y)||g(x,y-
1)||g(x,y+1))&&(d[y*136+x]=o.ink||INK);return s}const inked=(d,x,y,rows,pal,flip2)=>part(d,l=>art(l,x,y,rows,pal,flip2),[WHITE],{tidy:!1}),POST={b:"#33479c",h:"#6b82d6",s:"#22306e",
r:"#dc4654",q:"#a82438",k:"#23222f",y:"#ffc83d",w:"#fff0b0"},badge=(d,x,y,big)=>art(d,x-(big?3:2),y-2,big?["...w...","..wyy..","wwyyyyy",".yyyyy.",".yy.yy."]:["..w..","wyyyy",".yyy\
.","yy.yy"],POST),satchel=(d,x,y,w,h,tilt=0)=>{const a=w/2,box=(u,v,p,q)=>[[x+u,y+v],[x+p,y+v],[x+p+tilt,y+q],[x+u+tilt,y+q]];part(d,l=>poly(l,[[x-a+2.6,y-2.4],[x+a-3,y-3.6],[x+a-2,
y+2],[x-a+3,y+2]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,box(-a,0,a,h)),[POST.q,POST.r,"#ff8a86"],{tidy:!1}),line(d,x-a+1+tilt*.5,y+h*.55,x+a-1+tilt*.5,y+h*.55,POST.q),
badge(d,x+tilt*.5,y+h*.5,w>13)},shadow=(d,cx,w,k=1)=>{for(let i=0;i<2;i++)for(let x=Math.round(cx-w);x<=cx+w;x++){const j=Math.round(56+i+34)*136+x+30;x+30>=0&&x+30<136&&!d[j]&&Math.
abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.sin(TAU*(f*n/48+o)),DEG=Math.PI/180,lerp2=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(
a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,a,b)*
(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp2(
k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.
slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=
1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(x)+30,cy=Math.round(y)+34,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-136]||!l[i+136];let edge=0,ink=0,n=0;
for(let i=136;i<12376;i++)t[i]&&side(t,i)&&(edge++,t[i]===INK&&ink++);for(let v=0;v<92;v++)for(let u=0;u<136;u++){const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&
q>=0&&p<136&&q<92&&t[q*136+p];c&&(s[v*136+u]=c,n++)}if(ink>edge*.6){if(n<14)return;const o=s.slice();for(let i=136;i<12376;i++)!s[i]&&[i-1,i+1,i-136,i+136].some(j=>s[j]&&s[j]!==INK)&&
(o[i]=INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(12512);for(let s=0;s<t.length;s++)if(t[s]&&
!seen[s]){const q=[s];seen[s]=1;let l=136,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%136,y=q[h]/136|0;l=Math.min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)
for(let u=x-1;u<x+2;u++){const i=v*136+u;u>=0&&v>=0&&u<136&&v<92&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/136|
0;for(let y=b-Math.ceil((b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*136+Math.round(m+(x-m)/k),j=y*136+x;mine.has(i)&&!(free&&d[j])&&(d[j]=
t[i])}}},ground=(d,fn,y=55)=>{const t=layer();fn(t);for(let i=0;i<136*(y+34+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{if(k<=0)return;const t=layer();fn(t);let top=0;for(;top<
92&&!t.slice(top*136,top*136+136).some(c=>c);)top++;const b=y+34,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)for(let u=0;u<136;u++){const c=t[(v-s)*136+u];c&&(d[v*
136+u]=c)}if(k<1)for(const q of[-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],
FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6\
d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots,c)=>{for(const[x,y,t]of spots){const k=(f+t)%
48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big)=>art(d,x,y,big?[".##.##.","#######","#######",".#####.","..###..","...#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step=8)=>{
for(let i=0;i<n;i++){const k=f-a-i*step;k<0||k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[
0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=55)=>{
if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d\
5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{
for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{
const k=f-k0;if(!(k<0||k>30)){k<2&&star(d,x,y,2);for(let i=0;i<18;i++){const r=n=>{const v2=Math.sin((i+1)*n+k0)*4375.5;return v2-Math.floor(v2)},a=-Math.PI*(.08+.84*r(12.9)),v=9+15*
r(7.7),t=1-Math.exp(-k/5),life=20+10*r(3.1);if(k>life)continue;const X=x+Math.cos(a)*v*t+(k>6?Math.sin(k/3+i):0),Y=y+Math.sin(a)*v*t+.034*k*k*(.7+.6*r(5.3)),c=["#ff6b7d","#ffd166",
"#4fd18b","#6cc4ec","#b496f5"][i%5];raw(d,X,Y,c),(k+i*2)%6<4&&k<life-4&&raw(d,X+(i%2?1:0),Y+(i%2?0:1),c)}}};let ROOM=null;const onPage=(x,y,w,h)=>{if(!ROOM)return[x,y];const lo=38-
ROOM[0]+2,hi=38+ROOM[1]-w-2;return[Math.max(lo,Math.min(x,Math.max(lo,hi))),Math.max(y,55-ROOM[2]+2)]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(x0,y0,w,h+2);return grow(
d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},
[PAPER],{tidy:!1}),k>=1&&draw2?.(x,y,d2)}))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.",
"#.#","#.#"],"!":["#","#","#",".","#"],"?":["##.","..#",".#.","...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..",
"##.","#..","###"],".":[".",".",".",".","#"],Y:["#.#","#.#",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"],
" ":[".."]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{for(const k of MIRROR?[...t].reverse():t)still(
()=>art(d,x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{for(let i=0;i<3;i++){
const a=TAU*(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".k\
yyyddk.","..kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),mug:(d,x,y)=>{part(d,
l=>{rect(l,x+3,y-5,3,1),rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2a")},gift:(d,x,y)=>{inked(d,
x-5,y-13,[".hy...yh..","h.yy.yy.y.","yy.yyy.yy.",".yyyhyyy.."],{h:GOLD[2],y:GOLD[1]}),part(d,l=>rect(l,x-5,y-6,11,7),REDS,{tidy:!1}),part(d,l=>rect(l,x-6,y-9,13,3),REDS,{tidy:!1}),
rect(d,x-5,y-6,11,1,REDS[0]),rect(d,x-1,y-9,3,10,GOLD[1]),rect(d,x+1,y-9,1,10,GOLD[0])},ball:(d,x,y,a=0)=>part(d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)
i*i+j*j<=20&&raw(l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["\
#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(
d,x-1,y-9,4,2,WHITE),rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>inked(
d,x-6,y-7,[".......hppp.","......whpppp",".....hwppppp","...hhwpppppp",".hhpphppppss","wwpppppppsss","wwwpppppssss","WWWWWWWWWWWW"],{h:"#b496f5",p:"#8b62e0",s:"#5a3fa8",w:WHITE,W:WHITE})},
laptop=(d,x,y,k,f,glow)=>{part(d,l=>rect(l,x,y-1,16,2),GREY,{tidy:!1});const a=lerp2(0,104,k)*DEG,c=Math.cos(a),s=-Math.sin(a),n=12;if(part(d,l=>{for(let i=0;i<=n;i++)rect(l,x+1+c*
i,y-2+s*i,2,1)},["#6b6d7e","#9a9cb0","#d3d5e2"],{tidy:!1}),k<.06&&(rect(d,x,y-1,16,2,"#9a9cb0"),rect(d,x,y-2,17,1,"#e4e6f0"),rect(d,x,y,16,1,"#6b6d7e")),glow&&k>.9)for(let i=2;i<11;i++)
put(d,x+3+c*i,y-2+s*i,(f+i)%12<6?"#8fd6ff":"#5b9bec")},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#5a3fa8","#8b62e0","#b496f5"],LINES2="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones,opt,b=0)=>{
const m=Math.round(Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,
n)},tones,{tidy:!1,...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page2=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);
for(let j=n-1;j>1;j-=2)on(3,8,j,LINES2)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);
return}if(page2(leaf(12,0,6,C),5),k>=1)page2(leaf(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf(u,v,5,C);u<-2?page2(on,4):u>3&&on(Math.round(u*
.35),Math.round(u*.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",
PAPER,WHITE],{ink:"#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES2)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-
1+s(3,.2),y-h-s(2,0)],[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#\
ffe08a")},bitten=(d,item,x,y,left)=>{if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=136,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.
min(a,i%136),b=Math.max(b,i%136));const lim=v=>Math.round(lerp2(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%136,v=i/136|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:
t[i])}},ID="lump",NAME="Lump",SHADE=38,WIDE=22,PULL=36,row=(d,x,y,c,...l)=>l.forEach(([i,j,w=1,h=1])=>rect(d,x+i,y+j,w,h,c)),COLOURS={cream:[["#c9945a","#f3cf92","#fff0cd"],["#a56c\
38","#d59a55","#e8b878"],["#7d1730","#c22c4b","#f0657c"],["#7c7488","#aea6ba","#d8d2e0"],"#8ccf5a"],ginger:[["#b5581d","#ee8e3c","#ffc27c"],["#8f3d14","#c8641f","#ea8d44"],["#1f4f8\
f","#3b7fd0","#86b8f2"],["#8a6f56","#c4a480","#ead3b4"],"#7fd0a0"],night:[["#1f1d30","#3b3858","#676393"],["#17152a","#2a2744","#4a4670"],["#4a2a86","#7a4fc4","#b390ee"],["#a9a7bd",
"#e4e2ee","#ffffff"],"#ffd34d"],seal:[["#b59a80","#eadbc4","#fffaf0"],["#a88b70","#d8c3a6","#ecdcc6"],["#125a64","#1f94a0","#74d3d6"],["#6d6478","#9d93ab","#cbc3d6"],"#5fb4ff",["#4\
a3230","#6d4a42","#94695a"]],smoke:[["#5b6c93","#8fa3cb","#c8d6f0"],["#475579","#6f83ac","#9db0d6"],["#a35a12","#e8952c","#ffcc78"],["#8a6f56","#c4a480","#ead3b4"],"#ffcf5a"],mint:[
["#4f9a84","#92d6bb","#d6f6e6"],["#3d7f6c","#6bb89d","#a5dfc8"],["#9c3a6c","#dd6a9c","#ffb0cf"],["#8b84b4","#bcb6de","#e4e0f8"],"#ffd34d"],gold:[["#b57614","#f7bd3a","#fff0a8"],["#\
8f5a0c","#d6941f","#f5bd4c"],["#23263e","#40466e","#7a82b4"],["#7c7488","#aea6ba","#d8d2e0"],"#5fd0c0"]},PK="#f2a0ac",PAW=["#d8c8b0","#fffaf0","#ffffff"],MOUTH=["#8d2a44","#ff8fa3"],
STRING=["#c98a1b","#ffc94d","#fff0b0"],SLOTS={head:[],neck:[],full:[]},HATS={},NECKS={},SUITS={},MINI={},LENT={},wears=o=>(o?.outfit||"plain").split("+"),suitOf=o=>SUITS[wears(o).find(
k=>SUITS[k])],toneOf=o=>{const own2=COLOURS[o?.colour]||COLOURS.cream,c=suitOf(o)?.c;return c?[0,1,2,3,4,5].map(i=>c[i]===void 0?own2[i]:c[i]):own2},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,
cy:0,by:0,dent:0,away:0,sq:0,puff:0,nap:0,sit:0,long:0,hx:0,hy:0,fx:0,fy:0,tilt:0,ch:0,ear:0,back:0,lx:-.3,ly:0,mouth:0,a1:0,b1:0,a2:0,b2:0,tail:0,lift:0,m0x:0,m0y:0,m0q:0,m1x:0,m1y:0,
m1q:0,m2x:0,m2y:0,m2q:0},SLOT=[24,38,52],mid=(a,b,c,P)=>a+(b-a)*P.nap+(c-a)*P.sit,mids=(a,b,c,P)=>a.map((p,i)=>[mid(p[0],b[i][0],c[i][0],P),mid(p[1],b[i][1],c[i][1],P)]),LOAF=[[28,
29],[36,24.6],[46,24.6],[54,29],[58.6,37],[57.6,43],[50,45],[28,45],[24,43],[23,35]],FLAT=[[29,33],[38,28.8],[48,29.2],[55,33.6],[59,41],[57.6,45],[50,45],[26,45],[20,45],[20,41]],
PEAR=[[28,31],[33,25],[43,25],[48,31],[53,39],[50,44.6],[45,45],[31,45],[26,44.6],[23,39]],headAt=P=>[mid(29,27,38,P)+P.hx,mid(32,36.6,20,P)+P.hy+P.sq-P.long],PAWS=P=>{const[hx,hy]=headAt(
P);return[[mid(25,25,33,P),mid(44,42,37,P),mid(32,32,30.5,P),mid(42,43,33,P)-P.long*.8,P.a1,P.b1],[mid(33.4,43,43,P),mid(44,46,37,P),mid(37,43,45.5,P),mid(42.4,42,33,P)-P.long*.8,P.
a2,P.b2]].map(([x,y,u,v,a,b],i)=>({x:x+a,y:y+b,u:i||P.sit>.5?u:lerp2(u,20,clamp((-b-6)/10)*(1-P.sit)),v,far:Math.hypot(a,b),hx,hy}))},hand=(P,n=0)=>{const p=PAWS(P)[n];return[p.x+P.
dx,p.y-4+P.cy+P.by+P.dy]},reach=(x,y,P={},n=0)=>{const q={...REST,...P,a1:0,b1:0,a2:0,b2:0},[u,v]=hand(q,n);return n?{a2:x-u,b2:y-v}:{a1:x-u,b1:y-v}},onCushion=(P,fn)=>inFrame(0,-4+
P.cy,0,0,0,fn),onCat=(P,fn)=>onCushion(P,()=>inFrame(0,P.by,0,0,0,fn)),crown=P=>{const[x,y]=headAt(P);return[Math.round(x+P.dx),Math.round(y-7-4+P.cy+P.by+P.dy)]},MOUSE=["......KKK\
K...",".....KPPLLK..","..KKKKPPMMKK.",".KLLLLPMMMMMK","KLLLLLMMMMMMK","PLLLLMMMMMDDK","KKLLMMMDDDDDK","..KDDDDDDDDK."],pressed=(rows,o)=>o.low?[rows[Math.max(0,rows.length-2)],rows.
at(-1)]:rows,mouse=(d,x,y,o={},look2=LOOK)=>still(()=>{if(o.side&&o.bow){const t=layer(),k=o.side<0?-1:1,X=Math.round(x),fl=(Math.round(y)+34)*136+136;mouse(t,x,y,{...o,bow:0},look2);
for(let i=t.length-1;i>=0;i--)if(t[i]){const n=Math.round(4*o.bow*clamp(k*(X+k*3-(i%136-30))/9)),j=i+n*136;i>=fl-272?d[i]=d[i]||t[i]:j<fl&&(d[j]=t[i])}return}x=Math.round(x),y=Math.
round(y);const R=o.ramp||suitOf(look2)?.m||toneOf(look2)[3],[dk,md,hi]=R,FD=mix(dk,INK,.25),q=Math.max(0,Math.round(o.sq||0)),suit=suitOf(look2),hat=o.bare?null:wears(look2).map(k=>MINI[k]).
find(Boolean);if(suit?.mouse?.(d,x,y,o,"back"),o.side){const flip2=o.side<0,X=(i,w=1)=>x+(flip2?1-i-w:i),px=(c,...l)=>l.forEach(([i,j,w=1,h=1])=>rect(d,X(i,w),y+j,w,h,c)),t=Math.sin(
o.tail||0)>0?1:0,leg=([a,b],c,i)=>{a=Math.round(a),b=Math.round(b);const u=a,v=b,h=Math.round(a*.5),n=Math.max(1,v+1);px(INK,[h-1,-1,4,n],[u-2,v,4,1]),px(c,[h,-1,2,1]),n>1&&px(c,[Math.
round((h+u)/2),0,2,n-1]),v>-1?px(i,[u-1,v,3,1]):px(i,[u-1,v,2,1])};o.notail||(px(INK,[6,-4,1,2],[7,-5-t,2,3]),px(PK,[6,-3],[7,-4],[8,-5-t])),leg(o.b||[3,0],dk,"#c97884"),leg(o.a||[
-2,0],md,PK),art(d,flip2?x-5:x-7,y-9+(q?1:0),MOUSE,{K:INK,L:hi,M:md,D:dk,P:PK},flip2);const e=q?1:0;if(o.shut?px(INK,[-5,-4+e,2,1]):(px(INK,[-4,-5+e,1,2]),o.wide&&(px(INK,[-5,-5+e,
1,2]),px(WHITE,[-5,-5+e]))),hat){const rows=pressed(hat[0],o);inked(d,X(-6,rows[0].length),y-6-rows.length+e+(o.low?1:0),rows,hat[1],flip2)}}else{const c=y-3,ry=3.1-q*.55,rx=3.8+q*
.6,e=Math.round(q*.7),lean2=Math.round(o.lean||0);if(o.arms)for(const m of[-1,1]){const[u,v]=o.arms==="hold"?[m*2+1,-8]:o.arms==="up"?[m*5,-9]:o.arms==="out"?[m*7,-4]:[m*3,-3];if(o.
arms!=="in"){const a=x+m*3-(m<0?1:0),b=x+u-(m<0?1:0);part(d,l=>{line(l,a,c+e,b,y+v,1,2),o.arms==="out"&&line(l,a,c+e+1,b,y+v+1,1,2)},[dk,md],{tidy:!1}),rect(d,b,y+v,2,o.arms==="out"?
2:1,PK)}}part(d,l=>{for(const m of[-1,1])ell(l,x+m*3+lean2,c-2.6+q*.5+e,1.9,1.9)},R,{n:1}),row(d,x+lean2,c+e,PK,[-3,-3+Math.round(q*.5),1,2],[3,-3+Math.round(q*.5),1,2]),part(d,l=>{
ell(l,x,c+e,rx,ry),rect(l,x-2.6,c+e+2-Math.round(q*.7),5,2)},R,{n:2});const f=c+e,gx=lean2+(o.gx||0);o.happy?row(d,x+gx,f,INK,[-3,0],[-2,-1],[-1,0],[1,0],[2,-1],[3,0]):o.shut?row(d,
x+gx,f,INK,[-2,0,2],[1,0,2]):o.up?row(d,x+gx,f,INK,[-2,-2,1,2],[2,-2,1,2]):q>1?row(d,x,f,INK,[-3,0],[-2,-1],[2,-1],[3,0]):o.wide?(row(d,x+gx,f,WHITE,[-3,-2,2,3],[2,-2,2,3]),row(d,x+
gx,f,INK,[-2,-1,1,2],[2,-1,1,2])):row(d,x+gx,f,INK,[-2,-1,1,2],[2,-1,1,2]),rect(d,x+gx,f+(q>1?0:1),1,1,PK),o.open&&rect(d,x+gx-1,f+2,3,1,MOUTH[0]),o.arms==="in"&&row(d,x,f,hi,[-2,2],
[2,2]);for(const[k,u]of[[o.a,-2],[o.b,3]]){const[a,b]=k||[0,0];rect(d,x+u-1+Math.round(a),y+Math.round(b),2,1,PK)}if(hat){const rows=pressed(hat[0],o),up=o.low?1:hat[2]||0;inked(d,
x+lean2-(rows[0].length>>1),f-4-rows.length+1+up,rows,hat[1])}}if(suit?.mouse?.(d,x,y,o,"front"),o.sweat!==void 0&&o.sweat!==null){const k=o.sweat,h=Math.round(Math.sin(k/8*3.1)*2);
row(d,x+5+Math.round(k*.8),y-6-h,"#7cc7ff",[0,0,1,2])}}),cushion=(d,dent,C,hide)=>{part(d,l=>poly(l,[[18,46],[23,47-1.7],[38,47-1.6+dent],[53,47-1.7],[58,46],[57.4,47+1.6],[53,47+2.8],
[38,47+2.4+dent*.6],[23,47+2.8],[18.6,47+1.6]]),C,{n:2});for(let x=22;x<56;x+=5)rect(d,x,47,1,1,C[2]);for(const x of hide?[17]:[17,59])part(d,l=>rect(l,x-1,45,2,4),STRING,{n:1,tidy:!1})},
inside=(d,shape,fn,col)=>{const t=layer();fn(t),shape.forEach((c,i)=>{c&&t[i]&&d[i]&&d[i]!==INK&&(d[i]=t[i]===1?col:t[i])})},dyed=(d,s,from,fn,to)=>{const t=layer();fn(t);for(let i=0;i<
s.length;i++)if(s[i]&&t[i]){const n=from.indexOf(d[i]);n>=0&&(d[i]=to[n])}},HANG=[[55,35],[60.6,40],[60.4,47],[62.4,52]],OUT=[[54,39],[60,38.6],[65,37.4],[70,36]],UP=[[53,40],[61,39],
[64,32],[61,24]],tailOf=P=>{const k=P.lift,a=k<1?HANG:OUT,b=k<1?OUT:UP,t=k<1?clamp(k):clamp(k-1);return a.map(([x,y],i)=>[lerp2(x,b[i][0],t)+P.tail*[0,.2,.7,1.4][i]*(k<1?1-t:t),lerp2(
y,b[i][1],t)+P.tail*[0,.2,.5,1][i]*(1-Math.abs(k-1))*(k>0&&k<2?1:0)+P.nap*[2,1,0,0][i]+P.sit*[4,2,0,0][i]])},eyes=(d,x,y,P,C)=>{const e=P.eye||"calm",k=clamp(Math.round(1.5+1.6*P.lx),
0,3),v=Math.round(P.ly),F0=C[0][0],G=C[4];for(const m of[-1,1]){const u=x+(m<0?-7:3),R=(c,i,j,w=1,h=1)=>rect(d,u+(m<0?4-i-(w-1):i),y+j,w,h,c),pupil=(j,h,w=2)=>{rect(d,u+k,y+j,w,h,INK),
rect(d,u+k,y+j,1,1,WHITE)};if(e==="shut")row(d,u,y,INK,[0,1],[1,2,3],[4,1]);else if(e==="happy")row(d,u,y,INK,[0,2],[1,1],[2,0],[3,1],[4,2]);else if(e==="x")row(d,u,y,INK,[0,-1],[1,
0],[2,1],[3,2],[3,-1],[2,0,1,1],[1,1],[0,2]);else if(e==="wide")part(d,l=>{rect(l,u,y-1,5,4),rect(l,u+1,y-2,3,6)},[WHITE],{tidy:!1}),rect(d,u+1+Math.round(P.lx),y+v,2,2,INK);else if(e===
"open")row(d,u,y,INK,[0,-2,5],[-1,-1,1,3],[5,-1,1,3]),rect(d,u,y-1,5,4,G),pupil(v<0?-1:0,3),row(d,u,y,F0,[1,3,3]);else if(e==="mad")rect(d,u,y,5,3,G),R(INK,0,1,2),R(INK,1,0,2),R(INK,
3,-1,3),R(F0,3,-2,2),pupil(1,2),R(C[0][1],0,0),row(d,u,y,F0,[1,3,3]);else if(e==="sad")rect(d,u,y,5,3,G),R(INK,0,-1,2),R(INK,2,0,2),R(INK,4,1,2),R(C[0][1],4,0),pupil(1,2),row(d,u,y,
F0,[1,3,3]);else if(e==="slit")row(d,u,y,INK,[m<0?-1:0,1,6]),row(d,u,y,F0,[0,0,5],[0,3,5]),rect(d,u,y+2,5,1,G),rect(d,u+k,y+2,2,1,INK);else if(e==="plead"){const c=u+2+(m<0?-1:1);part(
d,l=>ell(l,c,y+1,3.2,3.6),[G],{tidy:!1}),ell(d,c+Math.round(P.lx*.7),y+1,2.7,3,INK),rect(d,c-2,y-1,2,2,WHITE),rect(d,c+1,y+3,1,1,WHITE),rect(d,c-1,y+4,2,1,G)}else e==="cross"?(row(
d,u,y,INK,[0,-2,5],[-1,-1,1,4],[5,-1,1,4],[0,3,5]),rect(d,u,y-1,5,4,G),rect(d,u+(m<0?3:0),y-1,2,2,INK)):e==="love"?art(d,u,y-2,["#.#.","####","####",".##."].map(r=>r+"."),{"#":"#ff\
4d6d"}):(rect(d,u,y-1,5,1,F0),rect(d,u-(m<0?1:0),y,6,1,INK),rect(d,u,y+1,5,2,G),v>0?rect(d,u+k,y+1,2,2,INK):pupil(1,2),rect(d,u,y+3,5,1,F0))}},face=(d,x,y,P,o,C)=>{x+=Math.round(P.
fx),y+=Math.round(P.fy),eyes(d,x,y,P,C);const w=Math.max(P.mouth,(o.talk||0)*2.4),b=P.say||"",F0=C[0][0];if(row(d,x,y,PK,[-1,3,3],[0,4]),w>.7){part(d,l=>ell(l,x,y+6+w*.6,1.6+w*.7,w),
[MOUTH[0]],{tidy:!1}),row(d,x,y,MOUTH[1],[-1,5+Math.round(w*1.1),3,Math.max(1,Math.round(w*.4))]),w>2&&row(d,x,y,WHITE,[-2,5],[2,5]);return}P.eye==="happy"&&b==="chew"?row(d,x,y,INK,
[-2,6,5],[-3,5],[3,5]):P.eye==="happy"&&!b?row(d,x,y,INK,[-3,6,7],[-4,5],[4,5]):b==="yell"?(row(d,x,y,INK,[-3,6,7],[-2,7,5,2]),row(d,x,y,MOUTH[1],[-1,8,3]),row(d,x,y,WHITE,[-2,7])):
b==="smile"?row(d,x,y,INK,[-5,5],[-4,6,3],[-1,5],[1,5],[2,6,3],[5,5]):b==="smug"?row(d,x,y,INK,[-3,6,7],[4,5],[5,4]):b==="chew"?row(d,x,y,INK,[-2,6,5],[-3,7],[3,7]):b==="puh"?(row(
d,x,y,INK,[-1,6,3],[-2,7],[2,7],[-1,8,3]),row(d,x,y,MOUTH[0],[-1,7,3])):b==="lick"?(row(d,x,y,INK,[-3,6,7],[-4,7],[4,7]),row(d,x,y,MOUTH[1],[-1,7,3,2])):b==="wave"?row(d,x,y,INK,[-4,
7],[-3,6,2],[-1,7,2],[1,6,2],[3,7,2]):row(d,x,y,INK,[-3,6,7],[-4,7],[4,7]),row(d,x,y,F0,[-5,9,2],[-3,10,7],[4,9,2])},SKULL=c=>[[-9,-4],[-5,-6.6],[5,-6.6],[9,-4],[12+c*.4,3+c*.5],[11+
c,8-c*.5],[4+c*1.6,10+c*.2],[-4-c*1.6,10+c*.2],[-11-c,8-c*.5],[-12-c*.4,3+c*.5]],head=(d,P,o,C)=>{const[X,Y]=headAt(P),[u,v]=at(X,Y),x=Math.round(u),y=Math.round(v),suit=suitOf(o),
on=wears(o),F=C[0],MK=C[5]||F,t=layer(),e0=P.back,turned=Math.abs(M[1])>.3,S={x,y,P,o,C};still(()=>{if(!suit?.hood)for(const m of[-1,1]){const e=m>0?P.ear+e0:e0;part(t,l=>poly(l,[[
x+m*9.6,y-1],[x+m*8.6+e*(m>0?1:-1),y-9.6+Math.abs(e)*.5],[x+m*3,y-5]]),MK,{n:2}),poly(t,[[x+m*8,y-3],[x+m*7.6+e*.7*(m>0?1:-1),y-7+Math.abs(e)*.4],[x+m*5,y-5]],PK)}suit?.ears?.(t,S);
const s=part(t,l=>poly(l,SKULL(P.ch).map(([i,j])=>[x+i,y+j])),F,{n:3});C[5]&&dyed(t,s,F,l=>ell(l,x+P.fx,y+4+P.fy,8.4,7),C[5]),suit?.plain||dyed(t,s,F,l=>{for(const[i,j,w,h]of[[-1,-7,
2,5],[-5,-7,2,4],[4,-7,2,4],[-13,2,4,1],[-13,5,4,1],[9,2,4,1],[9,5,4,1]])rect(l,x+i+(h>1?Math.round(P.fx*.6):0),y+j,w,h)},C[1]),suit?.face?.(t,S,s);const Q=suit?.own?COLOURS[o.colour]||
COLOURS.cream:C;if(suit?.own?face(t,x,y-2,P,o,Q):face(t,x,y-2,P,o,C[5]?[C[5],...C.slice(1)]:C),suit?.mask?.(t,S),P.shades){const y0=y-Math.round(P.shadesUp||0);row(t,x+P.fx,y0-3,INK,
[-9,0,19,1],[-8,1,7,3],[2,1,7,3],[-7,4,5],[3,4,5]),row(t,x+P.fx,y0-3,"#8f8bb8",[-7,1,2],[3,1,2])}const hat=P.nohat?0:on.find(k2=>HATS[k2]);if(hat){const h=HATS[hat];if(typeof h=="f\
unction")h(t,x,y,S);else{const[rows,c,pal,down=0]=h;inked(t,x-c,y-4-rows.length+down,rows,pal)}}P.nohat||suit?.hat?.(t,x,y,S),o.onHead?.(t,x,y)});const k=Math.round(P.tilt),R=turned?
0:k,by=r=>{const j=r-34-y;return R?j>=3?0:j>=-5?Math.sign(R):Math.sign(R)*Math.min(Math.abs(R)+(j<-14?1:0),1+Math.ceil((-5-j)/4)):0},q=(Math.round(Math.atan2(M[1],M[0])/Math.PI*2)%
4+4)%4;if(q){const o2=t.slice(),cx=x+30,cy=y+34+1;t.fill(null);for(let i=0;i<o2.length;i++)if(o2[i]){const a=i%136-cx,b=(i/136|0)-cy,[u1,v1]=q===1?[-b,a]:q===2?[-a,-b]:[b,-a],w=u1+
cx,h=v1+cy;w>=0&&w<136&&h>=0&&h<92&&(t[h*136+w]=o2[i])}}for(let i=0;i<t.length;i++)if(t[i]){const r=i/136|0,z=i%136+by(r);z>=0&&z<136&&(d[r*136+z]=t[i])}return S},atFace=p=>Math.abs(
p.x-p.hx)<11&&p.y<p.hy+9&&p.y>p.hy-9,armOf=(p,i,P)=>{const{x,y,u,v,hx,hy}=p,s=P.sit,t=clamp((p.far-1)/5),low=P.nap>.5&&i;if(s>.5){const m=i?1:-1,w=clamp(Math.abs(x-u)/9),up=clamp((v-
y)/12);return[[u,v],[u+m*lerp2(3.4,5,Math.max(w,up)),v+lerp2(4,3,up)],[lerp2(x+m*lerp2(2.6,0,w),x,.4),lerp2(y-1,y+5,up)],[x,y]]}if(low){const h=clamp((y-45)/6);return[[36,41.6],[lerp2(
39,41,h),lerp2(43,40,h)],[lerp2(x-3,x,h),lerp2(y-1,43,h)],[x,y]]}const S=[lerp2(i?34:28,hx,.3)+(i?3:0)-(P.lean||0)*(i?0:.7),Math.max(41.6,41.6+(P.sq>1?1:0))],el=Math.min(S[0]-3,Math.
max(x+3,hx-13));if(atFace(p))return[[lerp2(S[0],x,.35),44],[lerp2(S[0],x,.2)+(x<hx?-3:3),45],[x+(x<hx?-1.6:1.6),lerp2(44,y,.5)],[x,y]];const rise=clamp((40-y)/16),out=clamp((el-x)/
12);return[S,[lerp2(S[0],el,.6),lerp2(43.4,45,rise)],[lerp2(x,el,lerp2(.45,.75,rise))-2*rise,lerp2(lerp2(43,y,.45),45,rise*(1-out*.4))],[x,y]].map((q,k)=>k===1||k===2?[lerp2(S[0],q[0],
t),lerp2(y,q[1],Math.max(t,.5))]:q)},limb=(d,p,C,paw,P,i,hide)=>{const t=clamp((p.far-1)/5),{x,y}=p,l=layer(),s=layer(),F=C[0],A2=armOf(p,i,P),n=P.sit>.5?1:2,w=lerp2(4.6,5.8,t),end=lerp2(
lerp2(3.9,3,P.sit),3.1,t),high=lerp2(lerp2(2.5,2.8,P.sit),3.1,t),front2=!hide||atFace(p),mitt=m=>ell(m,x,y,end,high),sleeve=t>.12||P.sit>.3;part(l,m=>{sleeve&&curve(m,A2,w+.6,w-.6),
mitt(m)},F,{n}),mitt(s);const white=(a,b)=>{const k=b*136+a;return s[k]&&l[k]&&l[k]!==INK},[px,py]=at(x,y),dir=sleeve?Math.atan2(A2[3][1]-A2[2][1],A2[3][0]-A2[2][0]):Math.PI/2;for(let b=1;b<
91;b++)for(let a=1;a<135;a++)white(a,b)&&(l[b*136+a]=l[(b+1)*136+a]===INK||l[b*136+a+1]===INK?paw[0]:paw[1]);const down=Math.abs(Math.sin(dir))>.6||!sleeve,dk=mix(paw[0],INK,.45);let r=down?
Math.sin(dir):Math.cos(dir);r=!sleeve||r>0?1:-1;for(const k of[-1,1])for(const e of[0,1]){const a=Math.round(px+(down?k*(sleeve?1:1.4):r*(end-1-e)))+30,b=Math.round(py+(down?r*(high-
1-e):k))+34;white(a,b)&&(l[b*136+a]=dk)}if(sleeve){const[su,sv]=at(...A2[0]),R=w*.5+(P.sit>.5?.6:2.4);for(let k=0;k<l.length;k++)if(l[k]){const a=k%136-30,b=(k/136|0)-34;(Math.hypot(
a-su,b-sv)<R||P.sit>.5&&b<sv+4&&(i?a<su+3:a>su-3))&&Math.hypot(a-px,b-py)>end+1.6&&d[k]&&d[k]!==INK&&(l[k]===INK||P.sit>.5)&&(l[k]=null)}}for(let k=0;k<l.length;k++)l[k]&&(front2||
!hide[k]||Math.hypot(k%136-30-px,(k/136|0)-34-py)<end+1.3)&&(d[k]=l[k])},tip=(d,p,C,paw,P,n)=>{const l=d.slice(),[u,v]=at(p.x,p.y);limb(l,p,C,paw,P,n),l.forEach((c,k)=>{c&&Math.hypot(
k%136-30-u,(k/136|0)-34-v)<4.4&&(d[k]=c)})},lean=P=>{if(P.sit>.3||P.nap>.5||P.alone||P.lean!==void 0)return;const[x,y]=[25+P.a1,44+P.b1],k=clamp((Math.hypot(x-28,y-42)-15)/12)*clamp(
(y-25)/8);atFace({x,y,hx:29,hy:32})||(P.lean=5*k,P.hx-=5*k,P.hy+=2*k*clamp((y-40)/6))};function figure(d,P,o={}){lean(P);for(const k in REST)/^(dx|dy|cy|by|hx|hy|m.[xy])$/.test(k)&&
(P[k]=Math.round(P[k]));const on=wears(o),suit=suitOf(o),C=toneOf(o),F=C[0],paw=suit?.paw||C[5]||PAW,ms=P.m||[],S={P,o,C,on};inFrame(P.dx,P.dy,P.rot,38,43,()=>{const mice=z=>ms.length>
3||SLOT.forEach((x,i)=>{const m=ms[i]||{};if(m.gone||(m.z||0)!==z)return;const[u,v]=at(x+P[`m${i}x`],55+P[`m${i}y`]);mouse(d,u,v,{...m,sq:P[`m${i}q`],low:!z&&!P.alone&&P.away<.5&&Math.
abs(P[`m${i}y`])<3&&x+P[`m${i}x`]>14&&x+P[`m${i}x`]<62},o)});P.alone||(suit?.back?.(d,S),mice(0));const hid=1-clamp(P.away);onCushion(P,()=>{hid&&!P.alone&&(suit?.cushion||cushion)(
d,P.dent,C[2],P.lift<.3,S)}),P.alone||mice(1),o.behind?.(d),P.empty||onCat(P,()=>{const q=P.sq,b=P.puff,T=tailOf(P);if(suit?.tail)suit.tail(d,S,T);else{const s2=part(d,l=>curve(l,T,
4.2,3.4),F,{n:2});dyed(d,s2,F,l=>ell(l,T[3][0],T[3][1],2.6,3.4),C[5]||C[1])}const body=mids(LOAF,FLAT,PEAR,P).map(([x,y],i)=>[x+([4,5].includes(i)?q*.6:i===9||i===8?-q*.4*P.sit:0),
y+(i<4||i===9?q-b*(i&&i<3?1:.6)-(i<4?P.long:0):0)]),s=part(d,l=>blob(l,body),F,{n:3});if(S.body=s,S.lerp=(a,b2,c)=>mid(a,b2,c,P),P.sit>.3&&!suit?.plain&&inside(d,s,l=>ell(l,38,40-P.
long*.5,8.4*P.sit,6.4*P.sit+P.long*.4),F[2]),!suit?.plain&&(dyed(d,s,F,l=>{for(const i of[0,1,2]){const x=S.lerp(41+i*6,40+i*6,43.4+i*4),y=S.lerp(21,27,21+i*4)+q-b;poly(l,[[x,y],[x+
3,y],[x+4,y+S.lerp(12,10,9)],[x+2.6,y+S.lerp(12,10,9)]])}},C[1]),P.nap<.5&&P.sit<.5)){const k=Math.round(q-b*.5);row(d,46,38+k,F[0],[0,1,1,4-k],[1,-1,1,2],[2,-2,2,1],[4,-3,4,1],[8,
-2,1,1])}if(P.nap<.5&&P.sit<.3){const k=P.nap+P.sit*2,x=50,y=44.6;if(k<.6){const l=layer(),f=part(l,m=>{ell(m,x,y,3.8,2.2),rect(m,x,y-1,5,3)},paw,{n:1});row(l,x,44,mix(paw[0],INK,.45),
[-2,0,1,2],[0,0,1,2]),l.forEach((c,i)=>{c&&(f[i]||c!==INK||i/136-34<44.5)&&(d[i]=c)})}}if(suit?.on?.(d,S),P.sit>.4){const k=clamp((P.sit-.4)/.6);for(const x of[30,46])part(d,l=>ell(
l,x,43.4,4.2*k,3.4*k),paw,{n:1}),k>.9&&row(d,x,43,PK,[-1,0,3,2],[-2,-2],[0,-2],[2,-2])}for(const k of on)NECKS[k]?.under?.(d,S);const A2=PAWS(P),early=p=>P.nap>.4&&p.far<3;A2.forEach(
(p,i)=>{early(p)&&i===0&&limb(d,p,C,paw,P,i)});const dress=d2=>{for(const k of on){NECKS[k]?.draw?.(d2,S);const q2=LENT[k];q2&&band(d2,S,q2.cord?[q2.cord.colours[1],q2.cord.colours[0],
mix(q2.cord.colours[0],WHITE,.4)]:REDS,-1,2.1,2)}suit?.collar?.(d2,S),S.head=head(d2,P,o,C);for(const k of on){NECKS[k]?.over?.(d2,S);const q2=LENT[k];if(q2){const[x,y]=chin(S),h=q2.
rows.length,up=S.P.sit>.5,turned=Math.abs(M[1])>.3||M[0]<0,[u,v]=turned?at(x+2,y+5):at(x+(up?0:3),up?y-1+q2.y/2:Math.min(y-3,46-h+q2.y));still(()=>inked(d2,Math.round(u)-q2.x,Math.
round(v)-(turned?h>>1:q2.y),q2.rows,q2.pal))}}suit?.over?.(d2,S),suit?.front?.(d2,S)};dress(d);const hide=A2.some(p=>p.far>1)?layer():null;hide&&dress(hide);const held2=()=>{if(o.held){
const[u,v]=[M,0];M=[1,0,0,1,0,0],o.held(d),M=u}};P.show||held2(),[1,0].forEach(i=>{early(A2[i])&&i===0||(limb(d,A2[i],C,paw,P,i,hide),suit?.cuff?.(d,A2[i],S))}),P.show&&(held2(),[1,
0].forEach(i=>{A2[i].far>1&&tip(d,A2[i],C,paw,P,i)})),o.near?.(d)}),P.alone||mice(2)})}const tailor={bite:["eat","fish"],head:(id,p)=>{p?HATS[id]=[p.rows,p.x,p.pal,p.h-1-p.y]:delete HATS[id]},
neck:(id,p)=>{p?LENT[id]=p:delete LENT[id]},colour:(id,c,eye)=>{c?COLOURS[id]=[c,[mix(c[0],INK,.15),mix(c[1],c[0],.6),mix(c[2],c[1],.6)],COLOURS.cream[2],COLOURS.cream[3],eye||COLOURS.
cream[4]]:delete COLOURS[id]}},pull=(a,k,P,q)=>{const meal=a.back==="gone"&&(P.o?.inHand||P.o?.lying),[tx,ty]=a.air&&!meal?a.air:a.at||drops(a),busy=Math.hypot(q.a1||0,q.b1||0)>3?0:
1,id=a.item,w=holdOf(ITEMS[id].hold||id).w/2,out=Math.min(16-w,12),y0=43+(P.cy||0),g=go(k,.04,.22)*(1-go(k,.74,.98)),s=go(k,.3,.66),e=go(k,.68,.86),x=lerp2(40,out,s),X=lerp2(x,tx,e),
Y=lerp2(y0,ty,e);Object.assign(P,{hx:-1*g,tilt:Math.round(-2*bump(k,.06,.2,.56,.7)),ch:g>.5&&k<.6?1:0,sq:k>.12&&k<.6?1:0,lx:-1,ly:k>.62?1:0,eye:k>.1&&k<.56?"shut":"calm",back:-.6*g,
lift:0,tail:1.6*bump(k,.1,.2,.5,.6)});const h=holdOf(ITEMS[id].hold||id).h,hy=Math.max(Y-h+2,34),R=reach(lerp2(27,X+Math.min(3,w),go(k,.3,.4)),lerp2(43,lerp2(Math.max(hy,41.5),hy,go(
k,.62,.74)),go(k,.34,.6)),P),t=go(k,.1,.28)*(1-busy*go(k,.86,1));return P.a1=R.a1*t,P.b1=R.b1*t,P.m=[0,1,2].map(i=>({up:k>.1&&k<.6,gx:0,shut:k>.16&&k<.22})),{x:X,y:Y,size:k>.28||meal?
1:0,under:k<.67,flat:meal||holdOf(id).h<10?1:lerp2(9/holdOf(id).h,1,snap(ramp(k,.6,.76)))}},drops=a=>{const id=a.item;return[Math.max(-20+holdOf(id).w/2,14-holdOf(id).w/2),55]},SILVER=[
"#7d7f97","#b9bccf","#f0f2fa"],CHINA=["#b9c3e2","#f3f6fd","#ffffff"],CARD=["#9a6b3f","#cd9a63","#ecc592"],CHEESE=["#d99a1e","#ffd34d","#fff0a8"],SALMON=["#d9603c","#ff936a","#ffc3a\
0"],TEAL=["#1c6f7c","#2fa7b0","#8be0de"],PLUM=["#4d2a78","#7d4fb8","#b48ae6"],GLASSY="#bfe6ff",VELVET=["#8f1730","#c8283f","#ee5b67"],CRUMB="#e6b06a",BERRY=["#e07a9c","#ffb3c8","#f\
fe0ea"],ROAST=["#8f4a1c","#c97a34","#f0b268"],fishy=(d,x,y,C=TEAL,f=1)=>{const X=i=>x+i*f;part(d,l=>{ell(l,x,y-3,5,2.8),poly(l,[[X(4),y-3],[X(9),y-6.6],[X(8),y-3],[X(9),y+.6]])},C,
{tidy:!1}),rect(d,X(-3),y-4,1,1,INK);for(const i of[0,2])rect(d,X(i),y-4,1,2,C[0])};Object.assign(ITEMS,{fish:(d,x,y)=>fishy(d,x,y),book:(d,x,y)=>book(d,x,y,0,0),bones:(d,x,y)=>{rect(
d,x-3,y-3,8,1,PAPER);for(const i of[-1,1,3])rect(d,x+i,y-5,1,5,PAPER);part(d,l=>ell(l,x-4,y-3,2,2),[PAPER],{tidy:!1}),rect(d,x-5,y-4,1,1,INK),part(d,l=>poly(l,[[x+5,y-3],[x+8,y-6],
[x+8,y]]),[PAPER],{tidy:!1})},shrimp:(d,x,y)=>inked(d,x-5,y-8,["...hhoo...","..hooooo..",".hoosooso.","hoKosssoso","ooos...oos",".s.....oo.","......ooss",".....hosoo","......s.s."],
{o:SALMON[1],h:SALMON[2],s:SALMON[0],K:INK}),dish:(d,x,y)=>part(d,l=>{rect(l,x-8,y-1,17,1),rect(l,x-5,y,11,1)},CHINA,{tidy:!1}),chicken:(d,x,Y,legs2=2)=>{const y=Y-1;part(d,l=>{rect(
l,x-12,Y-1,25,1),rect(l,x-8,Y,17,1)},CHINA,{tidy:!1});for(const i of[-9,9])part(d,l=>ell(l,x+i,y-1,2.4,1.6),LEAF,{tidy:!1});part(d,l=>blob(l,[[x-9,y-4],[x-7,y-9],[x-1,y-11.4],[x+5,
y-9.4],[x+8,y-5],[x+6,y-1],[x-6,y-1]]),ROAST,{n:2}),part(d,l=>blob(l,[[x-6,y-7],[x-2,y-8],[x,y-6],[x-2,y-3.6],[x-5,y-4]]),ROAST,{n:1}),legs2>1?inFrame(0,0,-.5,x+4,y-5,()=>ITEMS.leg(
d,x+4,y-5,-1)):part(d,l=>ell(l,x+4,y-5,2.6,2.4),["#d9a878","#fff0d8",WHITE],{tidy:!1})},leg:(d,x,y,m=1)=>{part(d,l=>{for(let i=3;i<7;i+=.5)ell(l,x-i*m,y+.3,1.2,1.2);ell(l,x-7.6*m,y-
1,1.3,1.3),ell(l,x-7.6*m,y+1.6,1.3,1.3)},[CHINA[0],WHITE],{tidy:!1}),part(d,l=>blob(l,[[x-4*m,y-.6],[x,y-3.6],[x+4*m,y-4],[x+7*m,y-1],[x+6*m,y+3],[x+2*m,y+4],[x-2*m,y+2.6],[x-4*m,y+
1.4]]),ROAST,{n:2})},bone:(d,x,y)=>{part(d,l=>{rect(l,x-3,y,7,2);for(const m of[-4,3])rect(l,x+m,y-1,2,1),rect(l,x+m,y+2,2,1)},[CHINA[0],WHITE],{tidy:!1})},ball:(d,x,y)=>{part(d,l=>ell(
l,x,y-2,2.6,2.4),ROAST,{n:1}),rect(d,x-1,y-4,1,1,ROAST[2])},meatballs:(d,x,y,n=3)=>{ITEMS.dish(d,x,y),[[-4,-1],[4,-1],[0,-4]].slice(0,n).forEach(([i,j])=>ITEMS.ball(d,x+i,y+j)),n&&
rect(d,x-6,y-1,12,1,REDS[1])},cream:(d,x,y,k=1)=>{const h=y-7;k>0&&part(d,l=>{ell(l,x,h,6.6,2.4*Math.min(1,k/.4)),k>.5&&ell(l,x,h-3,4.8,2.2),k>.8&&(ell(l,x,h-6,3,1.8),rect(l,x,h-9,
2,2))},BERRY,{n:1}),k>.8&&part(d,l=>ell(l,x-3,h-7,1.7,1.7),REDS,{tidy:!1}),part(d,l=>{poly(l,[[x-7,y-7],[x+7,y-7],[x+3,y-2],[x-3,y-2]]),rect(l,x-4,y,9,1),rect(l,x,y-2,1,2)},["#7fb4\
d8","#cfeaff",WHITE],{tidy:!1})},tin:(d,x,y)=>{part(d,l=>{ell(l,x,y-6,6,1.7),rect(l,x-6,y-6,12,5),ell(l,x,y-1,6,1.6)},SILVER,{tidy:!1}),rect(d,x-5,y-4,11,3,BLUE[1]),fishy2(d,x,y-3),
ell(d,x,y-6.4,4.6,1,SALMON[1])},cheese:(d,x,y)=>{part(d,l=>poly(l,[[x-7,y+.9],[x-7,y-3],[x+7,y-8],[x+7,y+.9]]),CHEESE,{tidy:!1});for(const[i,j,w]of[[-4,-1,2],[1,-3,3],[4,-1,2]])rect(
d,x+i,y+j,w,2,CHEESE[0]);line(d,x-7,y-3,x+6,y-7,CHEESE[2])},milk:(d,x,y)=>{part(d,l=>{rect(l,x-3,y-8,7,9),rect(l,x-2,y-10,5,2),rect(l,x-1,y-12,3,2)},CHINA,{tidy:!1}),rect(d,x-1,y-12,
3,1,REDS[1]),rect(d,x-2,y-5,5,3,BLUE[1])},sip:(d,x,y,lean2=-.8)=>{ITEMS.saucer(d,x,y),part(d,l=>line(l,x-1,y-3,x-1+Math.round(17*lean2),y-3-Math.round(Math.sqrt(578-289*lean2*lean2)),
1,1),[WHITE],{tidy:!1})},empty:(d,x,y)=>{part(d,l=>{rect(l,x-8,y-3,17,1),rect(l,x-7,y-2,15,1),rect(l,x-5,y-1,11,2)},BLUE,{tidy:!1}),rect(d,x-7,y-3,15,1,BLUE[0])},saucer:(d,x,y)=>{part(
d,l=>{rect(l,x-8,y-3,17,1),rect(l,x-7,y-2,15,1),rect(l,x-5,y-1,11,2)},BLUE,{tidy:!1}),rect(d,x-7,y-3,15,1,WHITE)},bell:(d,x,y)=>{part(d,l=>rect(l,x-6,y-1,13,2),WOOD,{tidy:!1}),part(
d,l=>{ell(l,x,y-4,5,4),rect(l,x-5,y-3,11,1)},GOLD,{tidy:!1});for(let i=-6;i<7;i++)rect(d,x+i,y-2,1,1,INK);for(let j=-1;j<1;j++)rect(d,x-6,y+j,13,1,WOOD[1-j-1]);part(d,l=>rect(l,x,y-
10,1,2),GOLD,{tidy:!1})},yarn:(d,x,y,a=0)=>{part(d,l=>ell(l,x,y-5,5.6,5.6),PLUM,{n:2}),inFrame(x,y-5,0,0,0,()=>{const k=(Math.round(a/TAU*8)%8+8)%8,L=[[[-4,1,1,-4],[-3,3,3,-3],[-1,
4,4,-1]],[[-4,-1,4,-1],[-4,1,4,1],[-3,3,3,3]]][k%2];for(const[p,q,r,s]of L)k%4>1?line(d,-p,q,-r,s,PLUM[2]):line(d,p,q,r,s,PLUM[2])})},bowl:(d,x,y,f=0)=>{part(d,l=>ell(l,x,y-7,9,7.6),
["#7fb4d8","#cfeaff",WHITE],{tidy:!1,n:1}),ell(d,x,y-6,7.4,5.6,"#4f9fe0"),rect(d,x-7,y-11,15,1,"#a9d8ff"),part(d,l=>rect(l,x-5,y-15,11,2),["#7fb4d8","#cfeaff",WHITE],{tidy:!1});for(const[
i,c]of[[-4,"#ffd97a"],[-1,"#e6b06a"],[2,"#ffd97a"]])rect(d,x+i,y-1,3,1,c);const u=3.4*Math.sin(f*TAU/48),v=Math.cos(f*TAU/48)>0?-1:1,X=i=>Math.round(x+u)+i*v;rect(d,Math.min(X(-2),
X(1)),y-7,4,3,"#ff7a3a"),rect(d,X(-2),y-7,1,1,INK),rect(d,X(3),y-8,1,2,"#ff7a3a"),rect(d,X(3),y-5,1,2,"#ff7a3a"),rect(d,X(2),y-6,1,1,"#ff7a3a"),f%48<26&&rect(d,X(-4),y-8-(f%48>>3),
1,1,WHITE),rect(d,x-5,y-10,1,4,WHITE)},box:(d,x,y)=>{part(d,l=>poly(l,[[x-9,y-10],[x-13,y-13],[x-9,y-14]]),CARD,{tidy:!1}),part(d,l=>poly(l,[[x+9,y-10],[x+13,y-13],[x+9,y-14]]),CARD,
{tidy:!1}),part(d,l=>rect(l,x-9,y-11,19,12),CARD,{tidy:!1}),rect(d,x-1,y-11,3,12,"#e8c994"),row(d,x,y,CARD[0],[4,-4,1,3],[6,-4,1,3],[3,-3],[5,-3])},glass:(d,x,y)=>{part(d,l=>poly(l,
[[x-3,y-8],[x+4,y-8],[x+3,y+.9],[x-2,y+.9]]),["#8fbfe0","#d6efff",WHITE],{tidy:!1}),rect(d,x-2,y-5,5,5,"#6cb6f2"),rect(d,x-2,y-5,5,1,WHITE)},brush:(d,x,y)=>inked(d,x-8,y-4,[".hhhhh\
hh.........","hwwwwwwwwhhhhhhh.","dwwwwwwwwwwwwwwwd",".b.b.b.b.........",".b.b.b.b........."],{h:WOOD[2],w:WOOD[1],d:WOOD[0],b:PAPER}),mirror:(d,x,y)=>{part(d,l=>rect(l,x-1,y-5,3,6),
GOLD,{tidy:!1}),part(d,l=>ell(l,x,y-11,5.6,6),GOLD),ell(d,x,y-11,3.8,4.2,GLASSY),line(d,x-2,y-10,x+1,y-14,WHITE)},keys:(d,x,y)=>keyboard(d,x,y),laptop:(d,x,y)=>openLap(d,0,0,0,x-TYPER,
y-55),papers:(d,x,y)=>{part(d,l=>rect(l,x-7,y-3,15,4),["#d9cfae",PAPER,WHITE],{tidy:!1}),rect(d,x-6,y-2,14,1,"#d9cfae"),rect(d,x-7,y,13,1,"#d9cfae"),rect(d,x-5,y-3,7,1,"#8f8bb8")},
scroll:(d,x,y)=>{part(d,l=>rect(l,x-6,y-3,13,4),["#c9a86a","#f3e0b0","#fff6dc"],{tidy:!1}),part(d,l=>{rect(l,x-8,y-3,2,4),rect(l,x+7,y-3,2,4)},REDS,{tidy:!1})},gramophone:(d,x,y)=>{
part(d,l=>curve(l,[[x+3,y-9],[x+6,y-14],[x+4,y-19],[x-3,y-20]],2.4,5),GOLD,{n:2}),part(d,l=>{ell(l,x-5,y-20,6.4,7.4)},GOLD,{n:2}),ell(d,x-5.6,y-20,4.2,5.2,GOLD[0]),ell(d,x-4.6,y-19.4,
2.4,3.2,"#6e3f0c");for(const[i,j]of[[-9,-24],[-10,-17],[-1,-25],[-2,-15]])rect(d,x+i,y+j,1,1,GOLD[2]);part(d,l=>ell(l,x,y-8,7,1.6),["#23222f","#3a3856"],{tidy:!1}),rect(d,x,y-8,1,1,
REDS[1]),part(d,l=>rect(l,x-7,y-6,15,7),WOOD,{tidy:!1}),rect(d,x-5,y-3,11,1,WOOD[0])},stamp:(d,x,y)=>{part(d,l=>{rect(l,x-4,y-2,9,3),rect(l,x-1,y-6,3,4),ell(l,x,y-7,2.2,2)},WOOD,{tidy:!1}),
rect(d,x-4,y,9,1,REDS[1])},pillow:(d,x,y)=>part(d,l=>blob(l,[[x-9,y-6],[x,y-7],[x+9,y-6],[x+8,y-2],[x+9,y+.6],[x,y],[x-9,y+.6],[x-8,y-2]]),["#a9b4d8","#e6ecfb",WHITE],{n:1}),triangle:(d,x,y)=>{
part(d,l=>{line(l,x,y-12,x-6,y-1,1,2),line(l,x,y-12,x+6,y-1,1,2),rect(l,x-5,y-1,11,2)},SILVER,{tidy:!1}),rect(d,x,y-14,1,2,REDS[1])},menu:(d,x,y)=>{part(d,l=>rect(l,x-5,y-13,11,14),
VELVET,{tidy:!1}),rect(d,x-3,y-11,7,10,PAPER),row(d,x,y,"#8f8bb8",[-2,-9,5],[-2,-7,4],[-2,-5,5],[-2,-3,3])},cocoa:(d,x,y)=>{part(d,l=>{rect(l,x+4,y-6,3,1),rect(l,x+6,y-6,1,4),rect(
l,x+4,y-3,3,1)},REDS,{tidy:!1}),part(d,l=>rect(l,x-4,y-8,9,9),REDS,{tidy:!1}),rect(d,x-3,y-8,7,1,"#6b3f28"),row(d,x,y,WHITE,[-2,-9,2,2],[1,-9,2,2],[-3,-4,7])},basket:(d,x,y)=>{part(
d,l=>{for(let i=-6;i<=6;i++)rect(l,x+i,y-9-Math.round(4*Math.sqrt(1-(i/6.4)**2)),1,2)},WOOD,{tidy:!1}),part(d,l=>poly(l,[[x-9,y-8],[x+10,y-8],[x+7,y+.9],[x-6,y+.9]]),["#8a5a2b","#c\
9904e","#edc58a"],{tidy:!1});for(const j of[-6,-3])for(let i=-6+(j===-3?2:0);i<8;i+=4)rect(d,x+i,y+j,2,1,"#8a5a2b");part(d,l=>rect(l,x-9,y-10,19,2),REDS,{tidy:!1});for(let i=-8;i<9;i+=
4)rect(d,x+i,y-10,2,1,WHITE)},medal:(d,x,y)=>{part(d,l=>poly(l,[[x-3,y-11],[x+4,y-11],[x+1,y-5],[x,y-5]]),BLUE,{tidy:!1}),part(d,l=>ell(l,x,y-3,3.6,3.6),GOLD),rect(d,x,y-5,1,4,GOLD[0])},
can:(d,x,y)=>{part(d,l=>{rect(l,x-9,y-9,4,2),rect(l,x-7,y-7,3,3)},TEAL,{tidy:!1}),part(d,l=>{rect(l,x-5,y-8,11,9),rect(l,x+6,y-7,3,1),rect(l,x+8,y-7,1,5),rect(l,x+6,y-2,3,1)},TEAL,
{tidy:!1})}});function fishy2(d,x,y){row(d,x,y,WHITE,[-2,0,4,1],[2,-1],[2,1],[-1,-1,2],[-1,1,2])}const CAPS=[-12,-4,4],keyboard=(d,x,y,on=[],wide=0)=>{part(d,l=>rect(l,x-16,y-1,33,
2),GREY,{tidy:!1}),CAPS.forEach((c,i)=>{const p2=on.includes(i)?1:0;part(d,l=>rect(l,x+c-3,y-4+p2,6,3-p2),CHINA,{tidy:!1})});const p=wide?1:0;part(d,l=>rect(l,x+9,y-4+p,6,3-p),REDS,
{tidy:!1})},FLUFF=["#c9cfe6","#f6f8ff","#ffffff"],BLACK=["#1b1c2b","#34364f","#5d6086"],STRAW=["#c9963f","#f0c86a","#ffe9a8"],LEAF=["#2f7a36","#56b552","#b4ec90"],PINK=["#d2557f","\
#ff8fb0","#ffd0dc"],ORANGE=["#c9540f","#f58a24","#ffc070"],PLUMY=["#4a2a86","#7a4fc4","#b390ee"],SKY=["#2f6fae","#5fb0f0","#b8e0ff"],dome=(t,x,y,h,c,w=10.4,u=6,n=2)=>part(t,l=>blob(
l,[[x-w,y-4],[x-w+.6,y-4-h*.55],[x-u,y-4-h],[x+u,y-4-h],[x+w-.6,y-4-h*.55],[x+w,y-4],[x,y-3.6]]),c,{n}),rim=(t,x,y,w,h,c)=>part(t,l=>rect(l,x-w,y,w*2+1,h),c,{tidy:!1,n:1}),blossom=(t,x,y,c=PINK,m=GOLD[1])=>{
part(t,l=>{for(const[i,j]of[[-2,0],[2,0],[0,-2],[0,2]])ell(l,x+i,y+j,1.6,1.6)},c,{tidy:!1}),rect(t,x,y,1,1,m)};Object.assign(HATS,{winter:(t,x,y)=>{dome(t,x,y-1,10,TEAL);for(let i=-8;i<
9;i+=4)line(t,x+i,y-8,x+i*.6,y-13,TEAL[0]);rim(t,x,y-8,11,4,CHINA);for(let i=-9;i<11;i+=3)rect(t,x+i,y-7,1,2,CHINA[0]);part(t,l=>ell(l,x,y-17,3.4,3.2),CHINA,{n:1})},santa:(t,x,y)=>{
part(t,l=>blob(l,[[x-10,y-5],[x-9,y-11],[x-3,y-18],[x+6,y-20],[x+14,y-15],[x+19,y-5],[x+18.4,y],[x+14.6,y-.6],[x+13,y-6],[x+10,y-9.6],[x+10,y-5]]),REDS,{n:3}),curve(t,[[x+3,y-15],[
x+8,y-15],[x+11,y-12],[x+12,y-9]],1,1,REDS[0]),rim(t,x,y-8,11,4,FLUFF);for(const i of[-8,-3,2,7])rect(t,x+i,y-6,2,1,FLUFF[0]);part(t,l=>ell(l,x+16.6,y+2,3.4,3.4),FLUFF,{n:1})},party:(t,x,y)=>{
const s=part(t,l=>poly(l,[[x-6.6,y-5],[x,y-21],[x+7,y-5]]),SKY,{n:2});inside(t,s,l=>{for(let j=0;j<4;j++)poly(l,[[x-9,y-6-j*5],[x+9,y-10-j*5],[x+9,y-8-j*5],[x-9,y-4-j*5]])},GOLD[1]),
part(t,l=>ell(l,x,y-21,2.6,2.6),REDS,{tidy:!1})},tophat:(t,x,y)=>{{const s=part(t,l=>{poly(l,[[x-9.4,y-5],[x-11,y-20],[x+11,y-20],[x+9.4,y-5]]),ell(l,x,y-20,11,1.6)},BLACK,{n:2});inside(
t,s,l=>rect(l,x-12,y-11,25,3),REDS[1]),inside(t,s,l=>rect(l,x+7,y-11,6,3),REDS[0]),inside(t,s,l=>rect(l,x-9,y-18,2,6),BLACK[2])}part(t,l=>blob(l,[[x-15,y-7],[x,y-6],[x+15,y-7],[x+14,
y-4.6],[x,y-4],[x-14,y-4.6]]),BLACK,{n:1})},crown:(t,x,y)=>{part(t,l=>poly(l,[[x-9.6,y-5],[x-11,y-15],[x-6,y-10],[x,y-17],[x+6,y-10],[x+11,y-15],[x+9.6,y-5]]),GOLD,{n:2});for(const[
i,j,c]of[[-11,-16,REDS[1]],[0,-18,SKY[1]],[11,-16,REDS[1]]])part(t,l=>rect(l,x+i-1,y+j-1,3,3),[c],{tidy:!1}),rect(t,x+i-1,y+j-1,1,1,WHITE);for(const[i,c]of[[-6,SKY[1]],[0,REDS[1]],
[6,SKY[1]]])rect(t,x+i-1,y-8,2,2,c)},chef:(t,x,y)=>{part(t,l=>{ell(l,x-7,y-15,5.6,5),ell(l,x+7,y-15,5.6,5),ell(l,x,y-17,6.6,5.6),rect(l,x-9,y-14,19,8)},FLUFF,{n:2});for(const i of[
-5,0,5])rect(t,x+i,y-13,1,5,FLUFF[0]);rim(t,x,y-8,10,4,FLUFF)},straw:(t,x,y)=>{dome(t,x,y-1,10,STRAW,10,8),rect(t,x-9,y-9,20,3,REDS[1]),rect(t,x+7,y-9,4,3,REDS[0]),part(t,l=>blob(l,
[[x-19,y-5],[x-10,y-7],[x+10,y-7],[x+19,y-5],[x+10,y-3.4],[x-10,y-3.4]]),STRAW,{n:1});for(let i=-15;i<17;i+=4)rect(t,x+i,y-5,2,1,STRAW[0])},cowboy:(t,x,y)=>{part(t,l=>blob(l,[[x-10,
y-6],[x-9,y-16],[x-4,y-17],[x,y-14.6],[x+4,y-17],[x+9,y-16],[x+10,y-6]]),WOOD,{n:2}),rect(t,x-9,y-9,20,2,INK),rect(t,x-1,y-9,3,2,GOLD[1]),part(t,l=>blob(l,[[x-20,y-10],[x-14,y-7],[
x,y-6.4],[x+14,y-7],[x+20,y-10],[x+16,y-4.6],[x,y-3.4],[x-16,y-4.6]]),WOOD,{n:1})},cheesehat:(t,x,y)=>{const s=part(t,l=>poly(l,[[x-13,y-4.1],[x-13,y-8],[x+12,y-16],[x+12,y-4.1]]),
CHEESE,{n:1,tidy:!1});inside(t,s,l=>{for(let i=-12;i<12;i++)rect(l,x+i,Math.round(y-8-(i+13)*.32)+1,1,2)},CHEESE[2]),inside(t,s,l=>{for(const[i,j,w,h]of[[-7,-8,3,2],[0,-8,4,3],[7,-12,
3,3],[8,-6,3,2],[-11,-6,2,1]])rect(l,x+i,y+j,w,h)},CHEESE[0])},flowers:(t,x,y)=>{part(t,l=>curve(l,[[x-11.6,y-2],[x-8,y-6.6],[x+8,y-6.6],[x+11.6,y-2]],3.4,3.4),LEAF,{tidy:!1});for(const[
i,j,m]of[[-6,-9,-1],[6,-9,1],[0,-10,1],[12,-7,1],[-12,-7,-1]])part(t,l=>poly(l,[[x+i-1.6,y+j+3],[x+i+m*2.4,y+j-2],[x+i+1.8,y+j+3]]),LEAF,{tidy:!1});blossom(t,x-9,y-6),blossom(t,x-3,
y-8,CHINA),blossom(t,x+3,y-8,["#c98a1b","#ffd34d","#fff0b0"],"#a8703c"),blossom(t,x+9,y-6,PLUMY)},bow:(t,x,y)=>{for(const m of[-1,1])part(t,l=>poly(l,[[x+6,y-8],[x+6+m*3,y-3.4],[x+
6+m*7,y-4],[x+6+m*3,y-9]]),PINK,{n:1}),part(t,l=>blob(l,[[x+6,y-8],[x+6+m*5,y-14],[x+6+m*10,y-13],[x+6+m*10,y-6],[x+6+m*5,y-5]]),PINK,{n:2}),line(t,x+6+m*4,y-8,x+6+m*7,y-9,PINK[0]);
part(t,l=>ell(l,x+6,y-9,2.6,2.8),PINK,{n:1})},nightcap:(t,x,y)=>{const s=part(t,l=>blob(l,[[x-10,y-5],[x-8,y-13],[x,y-17],[x+10,y-14],[x+17,y-4],[x+15,y+2],[x+12,y-5],[x+9,y-8],[x+
10,y-5]]),BLUE,{n:2});inside(t,s,l=>{for(const[i,j]of[[-5,-9],[1,-13],[4,-8],[9,-11],[13,-5]])rect(l,x+i,y+j,2,2)},"#fff3b8"),rim(t,x,y-7,11,3,FLUFF),part(t,l=>ell(l,x+14,y+4,2.8,2.8),
FLUFF,{n:1})},pirate:(t,x,y)=>{part(t,l=>blob(l,[[x-20,y-12],[x-13,y-14],[x-8,y-20],[x,y-22],[x+8,y-20],[x+13,y-14],[x+20,y-12],[x+17,y-6.6],[x+9,y-4.4],[x,y-4],[x-9,y-4.4],[x-17,y-
6.6]]),BLACK,{n:2});for(const m of[-1,1])curve(t,[[x+m*18,y-11],[x+m*15,y-7],[x+m*9,y-6.6],[x,y-6.4]],1,1,GOLD[1]);art(t,x-7,y-17,[".....wwwww.....","....wwwwwww....","....wkkwkkw.\
...","....wkkwkkw....","w.w.wwwkwww.w.w",".ww..wwwww..ww.","w.ww.wkwkw.ww.w","....w.....w...."],{w:WHITE,k:BLACK[0]})},acorn:(t,x,y)=>{const s=dome(t,x,y-1,9,WOOD,11.4,7);inside(t,
s,l=>{for(let j=0;j<5;j++)for(let i=-12+j%2*2;i<13;i+=4)rect(l,x+i,y-6-j*2,2,1)},WOOD[0]),part(t,l=>line(l,x,y-15,x+2,y-19,1,2),WOOD,{tidy:!1}),part(t,l=>blob(l,[[x+3,y-17],[x+8,y-
21],[x+12,y-19],[x+8,y-15.6]]),ORANGE,{n:1}),rect(t,x+5,y-18,5,1,ORANGE[0])},witch:(t,x,y)=>{part(t,l=>blob(l,[[x-9,y-7],[x-5,y-15],[x+1,y-21],[x+9,y-23],[x+13,y-19],[x+7,y-18],[x+
9,y-7]]),PLUMY,{n:2}),rect(t,x-8,y-10,18,3,ORANGE[1]),part(t,l=>rect(l,x-1,y-11,4,4),GOLD,{tidy:!1}),rect(t,x,y-10,2,2,ORANGE[0]),part(t,l=>blob(l,[[x-18,y-6],[x,y-8],[x+18,y-6],[x+
14,y-3.8],[x,y-3.4],[x-14,y-3.8]]),PLUMY,{n:1})},eggshell:(t,x,y)=>{part(t,l=>poly(l,[[x-11,y-4],[x-10,y-12],[x-5,y-17],[x+5,y-17],[x+10,y-12],[x+11.4,y-3],[x+7.6,y-8.4],[x+4,y-3.4],
[x,y-8.4],[x-4,y-3.4],[x-7.6,y-8.4],[x-11.4,y-3]]),CHINA,{n:2});for(const[i,j,c]of[[-6,-11,PINK[1]],[1,-14,SKY[1]],[5,-10,GOLD[1]],[-1,-9,LEAF[1]]])ell(t,x+i,y+j,1.4,1.4,c)},sprout:(t,x,y)=>{
part(t,l=>curve(l,[[x,y-6],[x-1,y-9],[x+1,y-12],[x,y-14]],2,2),LEAF,{tidy:!1}),part(t,l=>blob(l,[[x,y-14],[x-5,y-20],[x-11,y-18],[x-7,y-13]]),LEAF,{n:2}),part(t,l=>blob(l,[[x,y-14],
[x+5,y-21],[x+12,y-19],[x+7,y-13]]),LEAF,{n:2}),line(t,x-8,y-17,x-2,y-15,LEAF[0]),line(t,x+9,y-18,x+2,y-15,LEAF[0])},shades:(t,x,y,S)=>{const k=Math.round(S.P.fx);for(const m of[-1,
1])part(t,l=>ell(l,x+k+m*5+(m>0,0),y-1,4.6,3.6),PINK,{n:1}),part(t,l=>ell(l,x+k+m*5,y-1,3.4,2.7),[BLACK[1]],{ink:null}),line(t,x+k+m*5-2,y-1,x+k+m*5,y-3,"#8f8bb8"),rect(t,x+k+m*5+1,
y-1,1,1,"#5d6086");rect(t,x+k-1,y-2,3,1,PINK[0])},glitter:(t,x,y)=>{const s=dome(t,x,y-2,14,PLUMY,10,8.6);inside(t,s,l=>rect(l,x-12,y-10,25,2),PLUMY[0]);for(const[i,j,n]of[[-7,-16,
1],[7,-11,1],[7,-17,0],[-7,-11,0]]){for(let k=-n;k<=n;k++)rect(t,x+i+k,y+j,1,1,GOLD[1]),rect(t,x+i,y+j+k,1,1,GOLD[1]);rect(t,x+i,y+j,1,1,"#fff3b8")}part(t,l=>ell(l,x,y-14,3.7,3.7),
[CHINA[0],WHITE],{n:1,tidy:!1}),rect(t,x,y-17,1,4,INK),rect(t,x-1,y-16,1,1,INK),part(t,l=>blob(l,[[x-15,y-7],[x,y-7],[x+15,y-7],[x+14,y-4.4],[x,y-3.8],[x-14,y-4.4]]),GOLD,{n:1})},hearts:(t,x,y)=>{
part(t,l=>curve(l,[[x-9,y-5],[x-5,y-8],[x+5,y-8],[x+9,y-5]],2,2),REDS,{tidy:!1});for(const m of[-1,1])line(t,x+m*5,y-8,x+m*6,y-13,INK),inked(t,x+m*7-3,y-19,[".##.##.","#######","##\
#####",".#####.","..###..","...#..."],{"#":"#ff4d6d"}),rect(t,x+m*7-2,y-18,1,1,"#ffc0cc")}}),Object.assign(MINI,{winter:[["..w..",".ttt.","wwwww"],{t:TEAL[1],w:WHITE}],santa:[["..r\
r.",".rrrw","wwww."],{r:REDS[1],w:WHITE}],party:[["..r..","..y..",".sss.",".yyy."],{r:REDS[1],y:GOLD[1],s:SKY[1]}],tophat:[[".kkk.",".kkk.",".rrr.","kkkkk"],{k:BLACK[1],r:REDS[1]}],
crown:[["y.y.y","yyyyy"],{y:GOLD[1]}],chef:[[".www.","wwwww",".www."],{w:WHITE}],straw:[["..sss..","..rrr..","sssssss"],{s:STRAW[1],r:REDS[1]}],cowboy:[["..www..","w.ddd.w",".wwwww\
."],{w:WOOD[1],d:WOOD[0]}],cheesehat:[["...yy",".yyyo","yoyyy"],{y:"#ffd34d",o:"#d99a1e"}],flowers:[["p.w.y","gpgyg"],{p:PINK[1],w:WHITE,y:GOLD[1],g:LEAF[1]}],bow:[["pp.pp","pdddp",
"pp.pp"],{p:PINK[1],d:PINK[0]}],nightcap:[["..bbb",".bbbw","wwww."],{b:BLUE[1],w:WHITE}],pirate:[["..kkk..",".kkwkk.","kkkkkkk"],{k:BLACK[1],w:WHITE}],acorn:[["..d..",".www.","wdwd\
w"],{w:WOOD[1],d:WOOD[0]}],witch:[["...pp","..pp.",".ooo.","ppppp"],{p:PLUMY[1],o:ORANGE[1]}],eggshell:[[".www.","wpwsw","w.w.w"],{w:WHITE,p:PINK[1],s:SKY[1]}],sprout:[["gg.gg",".g\
gg.","..g.."],{g:LEAF[1]}],glitter:[[".ppp.",".pyp.","yyyyy"],{p:PLUMY[1],y:GOLD[1]}],hearts:[["r...r",".k.k.",".rrr."],{r:"#ff4d6d",k:INK}]});const nape=(S,a,b,deep,r=1.1)=>{const[
x,y]=headAt(S.P),e=[],up=S.P.sit>.5;a*=up?.72:.8,up?b=Math.min(b,-a):b>2&&(b=2.4);const hug=!up&&b>2;for(let i=0;i<=16;i++){const t=lerp2(a,b,i/16);e.push(hug?[x+1+12.9*r*Math.sin(
t),Math.min(y+1+9.4*r*Math.cos(t),44)]:[x+13*r*Math.sin(t)+(up?0:.6),Math.min(y+3+9*r*Math.cos(t),up?99:44)])}return[...e,...e.slice().reverse().map(([u,v])=>[u-(u-x)*deep*.075,v-(v-
y-3)*deep*.11-(up?deep*.3:0)])]},wrap=(S,t,k=0)=>{const[x,y]=headAt(S.P),up=S.P.sit>.5,a=up?lerp2(.3,Math.PI-.3,t):lerp2(-.92,2.3,t);return[x+(up?0:1)+((up?13.6:14.9)+k)*Math.cos(a),
Math.min(y+(up?5:1)+((up?8.4:10.4)+k)*Math.sin(a),up?99:45.4+k*.3),a]},ring=(d,S,w,c,o={},from=0,k=0)=>part(d,l=>{for(let i=Math.round(from*40);i<=40;i++){const[x,y]=wrap(S,i/40,k-
w/2);ell(l,x,y,w/2,w/2)}},c,{n:1,...o}),NAVY=[BLUE[0],BLUE[0],BLUE[1]],UNDER=.52,front=(d,S,w,c,o)=>S.P.sit>.5||S.P.nap>.6?null:ring(d,S,w,c,o,lerp2(UNDER,1,S.P.nap/.6),-.4),band=(d,S,c,a=-1.1,b=2.15,deep=3)=>part(
d,l=>poly(l,nape(S,a,b,deep)),c,{n:1,tidy:!1}),chin=S=>{const[x,y]=headAt(S.P);return[Math.round(x+S.lerp(12.4,13,0)),Math.round(y+S.lerp(9,4,12))]},S_YEL=["#d99a1e","#ffd84d","#ff\
f3a8"];Object.assign(NECKS,{bell:{draw:(d,S)=>band(d,S,REDS),over:(d,S)=>{const[x,y]=chin(S);part(d,l=>ell(l,x,y,2.8,2.8),GOLD,{tidy:!1}),rect(d,x-2,y,5,1,GOLD[0]),rect(d,x,y+1,1,1,
INK)}},scarf:{stripes:(d,s,S,from)=>{const up=S.P.sit>.5;s&&inside(d,s,l=>{for(const t of up?[.12,.3,.5,.7,.88]:[.08,.22,.36,.5,.64,.78,.92]){if(t<from)continue;const[u,v]=wrap(S,t,
2),[p,q]=wrap(S,t,-9),[m,n]=wrap(S,t+.06,2),[e,f]=wrap(S,t+.06,-9);poly(l,[[u,v],[m,n],[e,f],[p,q]])}},WHITE)},draw:(d,S)=>{NECKS.scarf.stripes(d,ring(d,S,S.P.sit>.5?9:7,LEAF,{n:2}),
S,0),S.P.sit>.5&&NECKS.scarf.end(d,S)},over:(d,S)=>{S.P.sit>.5||(NECKS.scarf.stripes(d,front(d,S,4,LEAF),S,UNDER),NECKS.scarf.end(d,S))},end:(d,S)=>{const[x,y]=headAt(S.P),up=S.P.sit>
.5,a=x+(up?9:14),b=y+(up?10:8),t=part(d,l=>{poly(l,[[a-3,b],[a+3.4,b-.6],[a+4.4,b+9],[a-2.6,b+9.6]]);for(const i of[-2,0,2,4])rect(l,a+i,b+9,1,3)},LEAF,{n:1,tidy:!1});inside(d,t,l=>{
rect(l,a-4,b+3,10,2),rect(l,a-4,b+7,10,2)},WHITE),part(d,l=>ell(l,a,b,4,3),LEAF,{n:1})}},bowtie:{draw:(d,S)=>S.P.sit>.5?band(d,S,BLUE,-1,2.1,2):ring(d,S,2.4,NAVY),over:(d,S)=>{const up=S.
P.sit>.5,[u,v]=up?chin(S):wrap(S,.6,-.6),x=Math.round(u)+(up?0:2+Math.round(S.P.nap*4)),y=Math.round(v)+(up?0:1);front(d,S,2.4,NAVY);for(const m of[-1,1]){const s=part(d,l=>blob(l,
[[x,y-1],[x+m*3,y-2.6],[x+m*6,y-3.6],[x+m*6.6,y],[x+m*6,y+3.6],[x+m*3,y+2.6],[x,y+1]]),BLUE,{n:2});inside(d,s,l=>{for(const[i,j]of[[4,-1],[5,2]])rect(l,x+m*i,y+j,1,1)},WHITE)}part(
d,l=>rect(l,x-1,y-1,3,3),BLUE,{tidy:!1})}},bandana:{draw:(d,S)=>band(d,S,REDS,-1.2,2.2,4),over:(d,S)=>{const[x,y]=chin(S),s=part(d,l=>poly(l,[[x-9,y-2],[x+9,y-2],[x+1,y+6]]),REDS,{
n:1});inside(d,s,l=>{for(const[i,j]of[[-5,-1],[0,-1],[5,-1],[-2,2],[2,2]])rect(l,x+i,y+j,1,1)},WHITE)}},medal:{draw:(d,S)=>band(d,S,BLUE,-1,2.1,2),over:(d,S)=>{const[x,y]=chin(S);part(
d,l=>ell(l,x,y+1,4,4),GOLD,{n:1}),art(d,x-1,y-1,[".#","##",".#",".#"],{"#":GOLD[0]})}},goldchain:{draw:(d,S)=>{const e=nape(S,-1.1,2.15,2).slice(0,17);for(const[x,y]of e)part(d,l=>ell(
l,x,y-.5,1.7,1.7),GOLD,{tidy:!1})},over:(d,S)=>{const[x,y]=chin(S);part(d,l=>poly(l,[[x-4,y-1],[x-2,y-3],[x+2,y-3],[x+4,y-1],[x,y+4]]),SKY,{n:1}),rect(d,x-1,y-2,1,2,WHITE)}},lei:{draw:(d,S)=>ring(
d,S,4,LEAF),over:(d,S)=>{const[x,y]=headAt(S.P),up=S.P.sit>.5,F=[PINK,CHINA,S_YEL,PINK,CHINA,S_YEL];front(d,S,3,LEAF),(up?[[-12,8],[-7,13],[0,15],[7,13],[12,8]].map(([i,j])=>[x+i,y+
j]):[.1,.27,.44,.6,.76,.92].map((t,i)=>wrap(S,t,i<3?0:-2.6))).forEach(([u,v],k)=>{u=Math.round(u),v=Math.round(v);const small=!up&&k>2;small&&S.P.nap>.1*k-.1||(small?part(d,l=>art(
l,u-2,v-2,[".#.#.","#####",".###.","#####",".#.#."],{"#":1}),F[k],{n:1,tidy:!1}):part(d,l=>art(l,u-3,v-3,[".##.##.","#######","#######",".#####.","#######","#######",".##.##."],{"#":1}),
F[k],{n:1,tidy:!1}),art(d,u-1,v-1,small?["...",".o."]:[".o.","ooo",".o."],{o:F[k]===S_YEL?"#a8703c":"#ff9a1f"}))})}},ruff:{draw:(d,S)=>{const[x,y]=headAt(S.P),up=S.P.sit>.5,cy=y+(up?
6:2.6),rx=up?18:16.6,ry=up?9:12.6,low=up?99:45.6,n=22,t=layer(),s=part(t,l=>{ell(l,x,cy,rx-1.4,ry-1.4);for(let i=0;i<n;i++){const a=(i+.5)*TAU/n;ell(l,x+(rx-2)*Math.cos(a),cy+(ry-2)*
Math.sin(a),2.3,2.3)}const[,v]=at(x,low);for(let k=Math.max(0,Math.round(v+34))*136;k<l.length;k++)l[k]=null},FLUFF,{n:1}),p=layer();for(let i=0;i<n;i++){const a=i*TAU/n;for(let j=.45;j<
.93;j+=.03)put(p,x+rx*j*Math.cos(a),cy+ry*j*Math.sin(a),"#aab3d2")}p.forEach((c,k)=>{c&&s[k]&&t[k]!==INK&&(t[k]=c)}),t.forEach((c,k)=>{c&&(d[k]=c)})}}});const facing=(t,S,s,C=SUITS_C(
S),rx=9.6,ry=7.6)=>dyed(t,s,C,l=>ell(l,S.x+S.P.fx,S.y+2.6+S.P.fy,rx,ry),(COLOURS[S.o?.colour]||COLOURS.cream)[0]),SUITS_C=S=>S.C[0],spine=(S,t)=>{const q=S.P.sq-S.P.puff;return[S.lerp(
37+20*t,34+22*t,46+5*t),S.lerp(24.4+12*t*t,29+9*t*t,27+14*t)+q]},hoops=(l,S,n,w,x0=38,gap=7)=>{for(let i=0;i<n;i++){const x=S.lerp(x0+i*gap,x0-4+i*gap,0);if(S.P.sit>.5){const y=30+
i*5;curve(l,[[22,y-2],[32,y+2],[44,y+2],[54,y-2]],w,w)}else curve(l,[[x,18],[x+4,26],[x+4,38],[x+1,48]],w,w)}},mini=(d,x,y,o,all,pal,k=0)=>{const rows=pressed(all,o),up=o.low?1:k;o.
side?inked(d,o.side<0?x+7-rows[0].length:x-6,y-6-rows.length+up,rows,pal,o.side<0):inked(d,x+Math.round(o.lean||0)-(rows[0].length>>1),y-6-rows.length+up+Math.round((o.sq||0)*.7),rows,
pal)},belt=(d,x,y,o,c,n)=>{const q=Math.round((o.sq||0)*.7);if(!o.side)return q>1?0:rect(d,x-3,y-1,7,1,c);for(let i=0;i<n;i++)for(let j=-7+q;j<-1;j++)for(let k=0;k<(n>1?2:3);k++){const X=x+
(o.side<0?0-i*4-k+1:i*4+k),v=cell(d,X,y+j);v&&v!==INK&&v!==PK&&raw(d,X,y+j,c)}},YELL=["#c98a14","#ffd23a","#fff0a0"],STEEL3=["#7d86a5","#c9d2ea","#ffffff"],COAL3=["#15131f","#2c294\
0","#565078"];function fin({x,y},m,k){return[[x+m*(4+k),y-5],[x+m*(7+k),y-9],[x+m*12.4,y-18+k*2.4],[x+m*(13-k),y-9],[x+m*(12-k),y]]}function pads(d,p,S){if(S.P.sit<=.5)return;const i=Math.
abs(PAWS(S.P)[1].x-p.x)<.01?1:0,m=i?1:-1,[x,y]=armOf(p,i,S.P)[0],l=layer();part(l,q=>poly(q,[[x-m*3,y-4],[x+m*2,y-4.6],[x+m*10.4,y-7],[x+m*8,y-1],[x+m*5,y+2.4],[x+m*1,y+1.4],[x-m*2.4,
y-1]]),["#173a7a","#2f63c0","#7ea6ee"],{tidy:!1}),l.forEach((v,k)=>{v&&!S.head[k]&&(d[k]=v)})}function blades(d,p,S){const{P}=S;if(atFace(p)||S.o.held||P.nap>.5||P.sheath&&p.far>1)
return;const i=Math.abs(PAWS(P)[1].x-p.x)<.01?1:0,A2=armOf(p,i,P),t=clamp((p.far-1)/5),out=t>.12||P.sit>.3,a=out?Math.atan2(A2[3][1]-A2[2][1],A2[3][0]-A2[2][0]):Math.PI/2,inward=P.
sit>.5&&Math.abs(Math.sin(a))<=.6&&Math.cos(a)>0!=i>0,down=!out||inward||Math.abs(Math.sin(a))>.6,r=inward||(down?Math.sin(a):Math.cos(a))>0?1:-1,x=Math.round(p.x),y=Math.round(p.y),
long=Math.min(out?8:5,down&&r>0?55-y-3:9);if(long<3||!down&&r>0!=(P.sit>.5&&i>0))return;const at2=(j,k)=>down?[x+j*3,y+r*(2+k)]:[x+r*(2+k),y+j*3];for(const ink of[1,0])for(const j of[
-1,0,1]){const n=long+(j?0:1);for(let k=0;k<=n;k++){const[u,v]=at2(j,k);ink?k===n?rect(d,u,v,1,1,INK):k&&rect(d,down?u-1:u,down?v:v-1,down?3:1,down?1:3,INK):k<n&&rect(d,u,v,1,1,k<1?
STEEL3[0]:k<3?STEEL3[1]:WHITE)}}}Object.assign(SUITS,{maneki:{c:[FLUFF,FLUFF],plain:1,m:["#b57614","#ffc93d","#fff3b0"],on:(d,S)=>{const s=S.body;inside(d,s,l=>ell(l,S.lerp(47,45,46),
S.lerp(27,31,30)+S.P.sq-S.P.puff,5,4),ORANGE[1]),inside(d,s,l=>ell(l,S.lerp(56,55,29),S.lerp(37,39,36),4,4.4),BLACK[1]);const[x,y]=[S.lerp(51,49,38),S.lerp(38,41,40)];part(d,l=>ell(
l,x,y,4.6,3.4),GOLD,{n:1}),rect(d,x-2,y-1,4,1,GOLD[0]),rect(d,x-1,y+1,3,1,GOLD[0])},face:(t,S,s)=>{inside(t,s,l=>ell(l,S.x+8,S.y-5,4,3.4),ORANGE[1]),inside(t,s,l=>ell(l,S.x-9,S.y-4,
2.6,2.6),BLACK[1])},collar:(d,S)=>NECKS.bell.draw(d,S),over:(d,S)=>NECKS.bell.over(d,S)},cupcake:{own:1,c:[PINK,PINK],plain:1,on:(d,S)=>{const s=S.body;dyed(d,s,S.C[0],l=>{for(const i of[
0,1])curve(l,S.P.sit>.5?[[24,31+i*7],[32,35+i*7],[44,34+i*7],[53,30+i*7]]:[[32,33+i*6],[42,36+i*6],[52,32+i*6],[59,34+i*6]],1,1)},[PINK[0],PINK[0],PINK[1]]),inside(d,s,l=>{[[41,27],
[46,31],[51,28],[55,36],[47,39],[52,41],[42,34],[38,30]].forEach(([x,y],i)=>rect(l,S.lerp(x,x-2,x-8),S.lerp(y,y+3,y),i%2?2:1,i%2?1:2,[WHITE,"#7be0c4","#ffd166","#6cc4ec"][i%4]))},1)},
face:(t,S,s)=>facing(t,S,s),hat:(t,x,y)=>{part(t,l=>{ell(l,x-4,y-7,6,3),ell(l,x+5,y-7.4,5,3),ell(l,x,y-10,5,3)},PINK,{n:1}),part(t,l=>ell(l,x+1,y-14,3,3),REDS,{tidy:!1}),line(t,x+1,
y-17,x+5,y-21,LEAF[0])},cushion:d=>{part(d,l=>poly(l,[[17,45],[59,45],[54,51],[22,51]]),["#c98ab8","#fff0f6",WHITE],{n:1});for(let x=21;x<57;x+=4)line(d,x,45,x+(38-x)*.12,50,"#e8a8\
c8")},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,["..g.",".rr.",".rr."],{r:REDS[1],g:LEAF[0]})}},chick:{own:1,c:[["#d99a1e","#ffd84d","#fff3a8"],["#d99a1e","#ffd84d","#fff3a8"]],
plain:1,hood:1,paw:ORANGE,face:(t,S,s)=>facing(t,S,s,S.C[0],9.6,6.6),hat:(t,x,y)=>{for(const c of[[[x-1,y-6],[x-1,y-11],[x-5,y-13],[x-8,y-10]],[[x+1,y-6],[x+2,y-14],[x+8,y-14],[x+8,
y-10]]])part(t,l=>curve(l,c,4,2.6),S_YEL,{n:1});part(t,l=>poly(l,[[x-3,y-6],[x+4,y-6],[x,y-2.4]]),ORANGE,{n:1,tidy:!1})},on:(d,S)=>{const[x,y]=[S.lerp(42,40,44),S.lerp(32,36,32)+S.
P.sq],u=S.P.lift>1.4?3:0;S.P.sit<.5&&part(d,l=>blob(l,[[x,y],[x+9,y-3-u],[x+15,y+1-u*2],[x+11,y+4],[x+12,y+7],[x+7,y+7],[x+3,y+6]]),S.C[0],{n:2})},tail:(d,S,T)=>part(d,l=>{for(const[
i,j]of[[0,-3],[2,0],[0,3]]){const x=T[0][0]-8*S.P.sit,y=T[0][1]+3*S.P.sit;line(l,x,y+2,x+9+i,y+1+j-S.P.lift*2,1,3)}},S.C[0],{n:1}),cushion:d=>{part(d,l=>blob(l,[[15,44],[38,46],[61,
44],[58,50],[48,52],[28,52],[18,50]]),WOOD,{n:2});for(let i=0;i<14;i++)line(d,17+i*3,46+i%3,21+i*3,48+i*2%3,i%2?WOOD[2]:WOOD[0])},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,[".w\
ww.","wwwww","w.w.w"],{w:WHITE})}},pumpkin:{own:1,c:[ORANGE,ORANGE,BLACK],plain:1,face:(t,S,s)=>facing(t,S,s,S.C[0],12.6,8),on:(d,S)=>{dyed(d,S.body,S.C[0],l=>{if(S.P.sit>.5)for(const x of[
28,38,48])curve(l,[[38+(x-38)*.3,22],[x,30],[x+(x-38)*.3,38],[x,46]],1.6,1.6);else for(const x of[37,44,51])curve(l,[[46,22+S.P.nap*5],[x+2,28],[x+5,36],[x+1,46]],1.8,1.8)},[mix(ORANGE[0],
INK,.25),ORANGE[0],ORANGE[1]])},hat:(t,x,y)=>{const s=dome(t,x,y,8,ORANGE,11,7);dyed(t,s,ORANGE,l=>{for(const i of[-4,4])line(l,x+i,y-4,x+i*.5,y-12,1,1)},[ORANGE[0],ORANGE[0],ORANGE[1]]),
part(t,l=>poly(l,[[x-2,y-11],[x-3,y-17],[x+1,y-17.4],[x+2,y-11]]),LEAF,{n:1}),part(t,l=>blob(l,[[x+1,y-13],[x+6,y-17],[x+12,y-14],[x+7,y-11]]),LEAF,{n:1})},tail:(d,S,T)=>part(d,l=>curve(
l,T,3,2),LEAF,{n:1}),mouse:(d,x,y,o,w)=>{if(w!=="front")return;const q=Math.round((o.sq||0)*.8),s=o.side||0,l=Math.round(o.lean||0);part(d,t=>{ell(t,x+l,y-4+q,5.4,4.8-q*.6),rect(t,
x-5+l,y-4+q,11,5-q)},FLUFF,{n:1});for(const i of[-4,0,4])rect(d,x+l+i,y+1,1,1,null);const e=s?-s*2:0;for(const i of[-2,2])rect(d,x+l+i+e,y-5+q,o.shut?2:1,o.shut?1:2,INK);(o.open||o.
wide)&&rect(d,x+l+e,y-2+q,1,2,INK)}},sleigh:{own:1,c:[REDS,REDS],plain:1,tail:(d,S,T)=>{const F=(COLOURS[S.o.colour]||COLOURS.cream)[0];part(d,l=>curve(l,T,4.2,3.4),F,{n:2})},paw:[
"#3f4168","#686b9c","#a3a6d2"],face:(t,S,s)=>facing(t,S,s,S.C[0],14,14),on:(d,S)=>{part(d,l=>curve(l,S.P.sit>.5?[[24,41],[32,45],[44,45],[52,41]]:[[S.lerp(56,54,0),S.lerp(29,33,0)+
S.P.sq],[60,34+S.P.nap*3],[60,40],[58,44]],4,4),FLUFF,{n:1}),S.P.sit<.5?(part(d,l=>curve(l,[[S.lerp(45,42,0),S.lerp(23.6,28,0)+S.P.sq-S.P.puff],[S.lerp(48,46,0),30],[S.lerp(48,46,0),
38],[S.lerp(46,44,0),45]],3.4,3.4),BLACK,{tidy:!1}),part(d,l=>rect(l,S.lerp(45,43,0),34,5,5),GOLD,{tidy:!1}),rect(d,S.lerp(47,45,0),36,1,1,BLACK[1])):(rect(d,24,37,28,3,BLACK[1]),part(
d,l=>rect(l,36,36,5,5),GOLD,{tidy:!1}))},hat:(t,x,y)=>HATS.santa(t,x,y),collar:(d,S)=>band(d,S,FLUFF,-1.3,2.1,4),cushion:d=>{part(d,l=>blob(l,[[13,41],[16,45],[50,45],[58,43],[62,38],
[64,40],[61,49],[54,51],[20,51],[13,47]]),LEAF,{n:2}),part(d,l=>curve(l,[[12,40],[15,46],[22,46],[58,46]],1.6,1.6),GOLD,{tidy:!1})},mouse:(d,x,y,o,w)=>{w==="front"&&(mini(d,x,y,o,[
"b.b.b.b",".bb.bb.","..b.b.."],{b:WOOD[1]},1),o.side?rect(d,x+(o.side<0?7:-7),y-4,1,1,"#ff2d2d"):rect(d,x+Math.round(o.lean||0)+(o.gx||0)-(o.sq>1?0:1)+1,y-2+Math.round((o.sq||0)*.7),
1,1,"#ff2d2d"))}},bee:{own:1,m:["#d99a1e","#ffd34d","#fff0a8"],c:[["#d99a1e","#ffd34d","#fff0a8"],BLACK],plain:1,on:(d,S)=>{dyed(d,S.body,S.C[0],l=>hoops(l,S,3,4,41,7),BLACK);const k=S.
P.lift>1.2||S.P.dy<-2?3:0;if(S.P.sit>.5){const t=layer();for(const m of[-1,1])for(const[a,b,r]of[[21,34,4.6],[22,23,5.6]])part(t,l=>blob(l,[[38+m*8,31],[38+m*(a-7),b-r-k],[38+m*a,b-
r+1-k],[38+m*(a+2),b+1-k],[38+m*(a-6),b+r]]),["#8fbfe0","#d6efff",WHITE],{n:1});t.forEach((c,i)=>{c&&!d[i]&&(d[i]=c)})}else for(const[i,j]of[[7,0],[0,1]]){const[x,y]=spine(S,.2+i*.03);
part(d,l=>blob(l,[[x+i,y+3],[x+i-3+1,y-8-k],[x+i+5,y-14-k],[x+i+11,y-9-k],[x+i+5,y+1]]),["#8fbfe0","#d6efff",WHITE],{n:1})}},face:(t,S,s)=>facing(t,S,s,S.C[0],14,14),hat:(t,x,y)=>{
part(t,l=>curve(l,[[x-9,y-4],[x-5,y-8],[x+5,y-8],[x+9,y-4]],2,2),BLACK,{tidy:!1});for(const m of[-1,1])line(t,x+m*4,y-8,x+m*7,y-15,INK),part(t,l=>ell(l,x+m*7.4,y-16,1.8,1.8),GOLD,{
tidy:!1})},tail:(d,S,T)=>part(d,l=>poly(l,[[T[0][0],T[0][1]-3],[T[0][0]+10,T[0][1]+1-S.P.lift*2],[T[0][0],T[0][1]+4]]),BLACK,{n:1}),cushion:(d,dent)=>{part(d,l=>blob(l,[[15,45],[22,
43],[30,46],[38,44+dent],[46,46],[54,43],[61,45],[56,51],[38,52],[20,51]]),PINK,{n:2});for(const x of[24,38,52])rect(d,x-1,48,3,1,PINK[0])},mouse:(d,x,y,o,w)=>{w==="front"&&belt(d,
x,y,o,BLACK[0],2)}},flamingo:{cushion:d=>{part(d,l=>ell(l,39,46,23,5.4),PINK,{n:2}),part(d,l=>ell(l,58,41,5,3),PINK,{n:1})},hat:(t,x,y,S)=>HATS.shades(t,x,y,S),front:(d,S)=>inFrame(
0,-S.P.by,0,0,0,()=>{part(d,l=>curve(l,[[17,48],[26,52],[50,52],[61,47]],5,5),PINK,{n:2});for(const x of[28,44])rect(d,x,48,4,1,PINK[2]);part(d,l=>curve(l,[[20,49],[4,50],[10,40],[
4,33]],4.6,3.8),PINK,{n:2}),part(d,l=>ell(l,3,32,3.6,3.2),PINK,{n:1}),part(d,l=>poly(l,[[0,31],[-5,34],[-3,37],[1,34]]),BLACK,{tidy:!1}),rect(d,2,31,1,1,INK)}),mouse:(d,x,y,o,w)=>{
if(w!=="front")return;const e=Math.round((o.sq||0)*.7),l=Math.round(o.lean||0);if(!o.side)row(d,x+l,y-4+e,SKY[1],[-3,0,3,1],[1,0,3,1]),rect(d,x+l+4,y-9+e,1,6,ORANGE[1]),rect(d,x+l+
4,y-10+e,1,1,REDS[1]);else{const m=-o.side;rect(d,m>0?x+2:x-5,y-6+e,5,1,SKY[1]),rect(d,x+m+(m>0,0),y-8+e,1,4,ORANGE[1])}}},mushroom:{own:1,c:[REDS,REDS],plain:1,on:(d,S)=>inside(d,
S.body,l=>{for(const[x,y,r]of[[40,28,2.4],[48,26,2],[54,33,2.6],[46,36,2.4],[55,42,1.8]])ell(l,S.lerp(x,x-2,x-8),S.lerp(y,y+4,y)+S.P.sq-S.P.puff,r,r*.85)},"#fff6e6"),face:(t,S,s)=>facing(
t,S,s,S.C[0],14,14),hood:1,hat:(t,x,y0)=>{const y=y0-1,s=part(t,l=>blob(l,[[x-16,y-4],[x-13,y-13],[x-4,y-19],[x+5,y-19],[x+14,y-13],[x+17,y-4],[x+9,y-3],[x-8,y-3]]),REDS,{n:3});inside(
t,s,l=>{for(const[i,j,r]of[[-9,-9,2.6],[0,-14,3],[9,-10,2.4],[2,-6,1.8],[-4,-17,1.4]])ell(l,x+i,y+j,r,r*.9)},"#fff6e6"),rect(t,x-11,y-4,23,1,"#e8d8c0")},cushion:d=>{part(d,l=>blob(
l,[[14,47],[38,45],[62,47],[58,51.6],[38,52],[18,51.6]]),LEAF,{n:2});for(let i=0;i<9;i++)part(d,l=>line(l,17+i*5,47,16+i*5+i%2*2,43+i%3,1,1),[LEAF[1]],{ink:null})},tail:(d,S,T)=>part(
d,l=>curve(l,T,3.4,2.4),["#c9b89a","#fff6e6",WHITE],{n:1}),mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,["..www..",".owowo.","ooooooo"].map(r=>r.replace(/o/g,"b")),{b:WOOD[1],w:WOOD[2]},
1)}},sushi:{own:1,c:[SALMON,["#ffc3a0","#ffe3d2",WHITE]],plain:1,face:(t,S,s)=>facing(t,S,s,S.C[0],14,14),on:(d,S)=>{if(inside(d,S.body,l=>{if(S.P.sit>.5)for(const y of[27,34,41])curve(
l,[[24,y+1],[34,y-2],[42,y-2],[53,y+1]],1.4,1.4);else for(const i of[0,1,2])curve(l,[[42+i*6,22+S.P.nap*5],[46+i*6,28],[44+i*6,36],[40+i*6,44]],1.4,1.4)},"#ffd9c4"),S.P.sit<.5){const x=S.
lerp(41,40,0),Y=S.P.nap*5,B=o=>[[x+1+o,14+Y],[x+4+o,26+Y],[x+4+o,38],[x+1+o,50]];for(const[o,w,c]of[[0,5,INK2],[0,3.8,"#1f4635"],[2.4,1.1,"#12281f"],[-2.2,1,"#37705a"]])inside(d,S.
body,l=>curve(l,B(o),w,w),c)}},cushion:(d,dent)=>{part(d,l=>blob(l,[[15,45],[20,43],[38,43.6+dent],[56,43],[61,45],[61,50],[56,52],[20,52],[15,50]]),CHINA,{n:2});for(let i=0;i<18;i++)
rect(d,17+i*7%43,45+i*5%6,2,1,i%2?CHINA[0]:WHITE)},hat:(t,x,y)=>{part(t,l=>curve(l,[[x-10,y-3],[x-6,y-7],[x+6,y-7],[x+10,y-3]],3.6,3.6),FLUFF,{n:1}),part(t,l=>ell(l,x,y-6.4,2,2),[REDS[1]],
{ink:null}),part(t,l=>{poly(l,[[x+9,y-5],[x+15,y-8],[x+14,y-4]]),poly(l,[[x+9,y-4],[x+14,y-2],[x+11,y]])},FLUFF,{tidy:!1})},mouse:(d,x,y,o,w)=>{w==="front"&&belt(d,x,y,o,"#1f4635",
1)}},bread:{own:1,c:[["#a8672a","#d9984a","#f3c681"],["#a8672a","#d9984a","#f3c681"],WOOD],plain:1,face:(t,S,s)=>facing(t,S,s,S.C[0],14,14),on:(d,S)=>{inside(d,S.body,l=>{if(S.P.sit>
.5)for(const y of[29,36,42])curve(l,[[27,y+2],[34,y-2],[42,y-2],[50,y+2]],2,2);else for(const i of[0,1,2])curve(l,[[39+i*7,27+S.P.nap*4+i*1.4],[44+i*6,25+S.P.nap*4+i*2],[46+i*5,30+
i*2],[47+i*5,35+i*2]],2.4,2)},"#ffe9bd")},tail:(d,S,T)=>part(d,l=>curve(l,T,4.4,3.6),S.C[0],{n:2}),hat:(t,x,y)=>{const B=["#d9a81e","#ffe36a","#fff8c4"];part(t,l=>{ell(l,x,y-5.4,9.6,
1.8),ell(l,x-7,y-3.6,1.5,2.4),ell(l,x+5,y-4,1.4,1.8)},B,{n:1}),part(t,l=>{rect(l,x-7,y-12,14,7)},B,{n:1,tidy:!1}),rect(t,x-7,y-12,14,3,B[2]),rect(t,x-6,y-9,13,1,B[0]),rect(t,x-5,y-
11,4,1,WHITE)},cushion:d=>{part(d,l=>rect(l,16,46,45,5),WOOD,{n:1}),rect(d,19,48,26,1,WOOD[0]),part(d,l=>rect(l,61,47,5,3),WOOD,{tidy:!1})},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,
x,y,o,[".www.","wwwww",".www."],{w:WHITE},0)}},pharaoh:{hood:1,ears:(t,S)=>{const{x,y}=S,s=part(t,l=>blob(l,[[x-9,y-8],[x,y-11],[x+9,y-8],[x+15,y+4],[x+15,y+14],[x+9,y+14],[x-9,y+14],
[x-15,y+14],[x-15,y+4]]),GOLD,{n:2});inside(t,s,l=>{for(let j=-8;j<14;j+=4)rect(l,x-16,y+j,33,2)},BLUE[0])},hat:(t,x,y)=>{const s=dome(t,x,y,7,GOLD,11.4,8);inside(t,s,l=>{for(const i of[
-8,-4,4,8])rect(l,x+i,y-11,2,7)},BLUE[0]),rect(t,x-10,y-5,21,2,GOLD[1]),part(t,l=>curve(l,[[x,y-5],[x+2,y-8],[x-3,y-10],[x,y-14]],2,2.4),LEAF,{tidy:!1})},collar:(d,S)=>{band(d,S,GOLD,
-1,1.2,4);const[x,y]=[headAt(S.P)[0],headAt(S.P)[1]+12];for(const i of[-6,-2,2,6])rect(d,x+i,y-1,2,2,i%4?BLUE[1]:REDS[1])},on:(d,S)=>{S.P.sit<.5&&part(d,l=>curve(l,[[S.lerp(53,51,0),
S.lerp(27,32,0)+S.P.sq-S.P.puff],[57,32+S.P.nap*3],[57,39],[55,45]],2.6,2.6),GOLD,{tidy:!1})},cushion:(d,dent,C,hide)=>{part(d,l=>poly(l,[[14,45],[62,45],[60,51],[16,51]]),GOLD,{n:1});
for(let x=18;x<58;x+=6)part(d,l=>rect(l,x,47,3,2),[x%4?BLUE[1]:TEAL[1]],{ink:null})},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,[".yby.","bybyb","y...y"],{y:GOLD[1],b:BLUE[1]},2)}},
hero:{c:[YELL,YELL,["#173a7a","#2f63c0","#7ea6ee"],YELL],plain:1,hood:1,paw:["#173a7a","#2f63c0","#7ea6ee"],ears:(t,S)=>{for(const m of[-1,1])part(t,l=>poly(l,fin(S,m,0)),COAL3,{n:1})},
face:(t,S,s)=>{const{x,y}=S,fx=S.P.fx;for(const m of[-1,1]){inside(t,s,l2=>poly(l2,[[x+m*1.6+fx,y+1],[x+m*2.4+fx,y-3],[x+m*6,y-6],[x+m*13.6,y-6],[x+m*12.6,y+2],[x+m*9+fx,y+4],[x+m*
4+fx,y+3.4]]),COAL3[1]);const l=layer();poly(l,fin(S,m,1.1)),l.forEach((v,i)=>{v&&(t[i]=COAL3[1])}),line(t,x+m*7.6,y-7,x+m*11,y-14,COAL3[2])}dyed(t,s,S.C[0],l=>ell(l,x+fx,y+7+S.P.fy,
8,4.4),(COLOURS[S.o?.colour]||COLOURS.cream)[0])},mask:(t,S)=>{for(let j=-6;j<4;j++)for(let i=-12;i<=12;i++){const k=(Math.round(S.y+j)+34)*136+Math.round(S.x+i)+30;Math.abs(i)>2&&
t[k]===YELL[0]&&(t[k]=COAL3[2])}},on:(d,S)=>{const s=S.body;dyed(d,s,S.C[0],l=>{if(S.P.sit>.5){const top=headAt(S.P)[1]+14,gap=clamp((37-top)/3,3.4,8);for(const m of[-1,1])for(const i of[
0,1,2]){const y=Math.round(top+i*gap);poly(l,[[38+m*19,y-4],[38+m*8,y-1.4],[38+m*(1.8+i*.6),y+2],[38+m*7,y+1.8],[38+m*19,y]])}}else for(const[i,a]of[[0,40],[1,47],[2,54]])poly(l,[[
S.lerp(a,a-3,47),S.lerp(20,27,26+i*6)],[S.lerp(a+4,a+1,56),S.lerp(20,27,25+i*6)],[S.lerp(a+3,a,56),S.lerp(37,40,28+i*6)]])},COAL3),dyed(d,s,S.C[0],l=>rect(l,18,41,50,6),["#173a7a",
"#2f63c0","#7ea6ee"]),S.P.sit>.5&&(inside(d,s,l=>rect(l,18,38,50,3),"#d62f3f"),inside(d,s,l=>rect(l,18,40,50,1),"#7d1422"),art(d,34,35,["..kkkkk..",".kyyyyyk.","kykyyykyk","kyykyky\
yk","kyyykyyyk","kyykykyyk","kykyyykyk",".koooook.","..kkkkk.."],{k:INK,y:"#ff6a5a",o:"#a32030"}))},cuff:(d,p,S)=>{pads(d,p,S),blades(d,p,S)},mouse:(d,x,y,o,w)=>{w==="front"&&mini(
d,x,y,o,["k.....k","kk...kk",".kk.kk."],{k:COAL3[1]},1)}},postie:{hat:(t,x,y)=>{part(t,l=>blob(l,[[x-11,y-6],[x-13,y-12],[x-4,y-16],[x+6,y-16],[x+13,y-12],[x+11,y-6]]),[POST.s,POST.
b,POST.h],{n:2}),rim(t,x,y-8,11,3,[POST.q,POST.r,"#ff8a86"]),part(t,l=>blob(l,[[x-13,y-5],[x,y-6],[x+10,y-5],[x+6,y-3.4],[x-11,y-3]]),[POST.k],{n:1}),badge(t,x,y-11,1)},on:(d,S)=>{
if(S.P.sit>.5){part(d,l=>curve(l,[[28,26],[34,32],[42,36],[50,42]],2,2),[POST.q],{tidy:!1}),satchel(d,49,34,12,9);return}const q=S.P.sq-S.P.puff,n=S.P.nap;part(d,l=>curve(l,[[45-n*
2,23.6+n*4+q],[49,28+n*2],[49,32],[48,36]],2,2),[POST.q],{tidy:!1}),satchel(d,49,33+Math.round(q*.5),14,10)},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,[".bbbbb.","bbyybbb",".rr\
rrr.","kkk...."],POST,1)}},king:{hat:(t,x,y)=>{part(t,l=>ell(l,x,y-10,9,6),VELVET,{n:1}),part(t,l=>poly(l,[[x-10,y-5],[x-12,y-16],[x-6,y-11],[x,y-19],[x+6,y-11],[x+12,y-16],[x+10,y-
5]]),GOLD,{n:2}),rim(t,x,y-7,11,3,FLUFF);for(const i of[-7,-1,5,9])rect(t,x+i,y-6,1,1,INK);for(const[i,j,c]of[[-12,-17,SKY[1]],[0,-20,REDS[1]],[12,-17,SKY[1]]])part(t,l=>ell(l,x+i,
y+j,1.6,1.6),[c],{tidy:!1});rect(t,x-1,y-11,3,3,REDS[1]),rect(t,x-1,y-11,1,1,"#ffb0b8")},on:(d,S)=>{const q=S.P.sq-S.P.puff,n=S.P.nap*4;if(S.P.sit>.5){part(d,l=>{blob(l,[[28,22],[21,
34],[18,46],[27,46],[29,34]]),blob(l,[[48,22],[55,34],[58,46],[49,46],[47,34]])},VELVET,{n:2});return}part(d,l=>blob(l,[[33,26+q+n],[44,22+q+n],[55,26+q+n],[61,34+q],[64,47],[57,49],
[46,44],[36,45]]),VELVET,{n:3}),part(d,l=>curve(l,[[36,44],[46,43],[56,50],[64,47]],4,4),FLUFF,{n:1});for(const[x,y]of[[40,43],[46,44],[52,46],[58,48]])rect(d,x,y,1,2,INK);star(d,50,
33+Math.round(q),2,GOLD[1])},collar:(d,S)=>{part(d,l=>poly(l,nape(S,-1.4,2.3,5,1.2)),FLUFF,{n:1});const e=nape(S,-1.2,2.2,5,1.12);for(const i of[1,5,9,12,15])rect(d,e[i][0],e[i][1]-
2,1,2,INK);const[x,y]=chin(S);part(d,l=>ell(l,x,y,2.4,2.4),GOLD,{tidy:!1})},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,[".bbb.","bbbbb"],{b:VELVET[1]},1)}}}),SLOTS.head=Object.keys(
HATS),SLOTS.neck=Object.keys(NECKS),SLOTS.full=Object.keys(SUITS);const OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full];{const LILA=["#6a4aa0","#9a78d0","#cdb4f2"],WINE=[
"#5c1626","#96283e","#c9506a"],SILV=["#7d86a5","#c3cbe0","#ffffff"],TEAL2=["#14555f","#1f8390","#6cc8cc"],mantle=(d,S,C,E)=>{const q=S.P.sq-S.P.puff,n=S.P.nap*4;if(S.P.sit>.5){part(
d,l=>{blob(l,[[28,22],[21,34],[18,46],[27,46],[29,34]]),blob(l,[[48,22],[55,34],[58,46],[49,46],[47,34]])},C,{n:2});return}part(d,l=>blob(l,[[33,26+q+n],[44,22+q+n],[55,26+q+n],[61,
34+q],[63,46],[56,48],[46,45],[36,45]]),C,{n:3}),E&&part(d,l=>curve(l,[[36,45],[46,44],[56,49],[63,46]],2.6,2.6),E,{n:1})};Object.assign(SUITS,{court:{on:(d,S)=>{const q=S.P.sq-S.P.
puff,n=S.P.nap*4,B=d.slice();mantle(d,S,TEAL2,null);const s=d.map((c,i)=>c!==B[i]&&c!==INK?1:null);if(S.P.sit>.5){inside(d,s,l=>{for(const m of[-1,1])line(l,38+m*11,24,38+m*18,45,1,
1)},GOLD[1]),inside(d,s,l=>rect(l,14,44,50,2),GOLD[1]);return}inside(d,s,l=>{for(const[a,b,c,e]of[[43,24,41,45],[49,25,50,46],[55,29,58,46]])line(l,a,b+q+n,c,e,1)},TEAL2[0]),inside(
d,s,l=>{for(const[a,b,c,e]of[[44,24,42,45],[50,26,51,46]])line(l,a,b+q+n,c,e,1)},mix(TEAL2[1],TEAL2[2],.4));for(const[x,y]of[[46.4,30],[53.6,34],[46,38],[54.6,41]]){const v=Math.round(
y+q+n*.7);rect(d,x,v-1,1,3,GOLD[1]),rect(d,x-1,v,3,1,GOLD[1]),rect(d,x,v,1,1,GOLD[2])}part(d,l=>curve(l,[[36,45],[46,44],[56,49],[63.6,45.6]],3.2,3.2),WINE,{n:1});for(const[x,y]of[
[41,44],[46,45],[51,46],[56,47],[60,47]])rect(d,x,y,2,1,GOLD[1])},collar:(d,S)=>{part(d,l=>poly(l,nape(S,-1.3,2.2,3.4,1.1)),GOLD,{n:1,tidy:!1}),nape(S,-1.3,2.2,3,1.1).slice(0,17).forEach(
([x,y],i)=>{i%2&&rect(d,x,y-1,1,2,GOLD[0])})},over:(d,S)=>{const[x,y]=chin(S),k=S.P.sit>.5?1:-3,key=(a,b,C)=>{part(d,l=>{ell(l,a,b,2.4,2.2),rect(l,a-1,b+2,2,5),rect(l,a+1,b+4,2,1),
rect(l,a+1,b+6,2,1)},C,{tidy:!1}),rect(d,a-1,b-1,2,2,INK)};key(x+3,y+k+1,GOLD),key(x-1,y+k+1,SILV)},mask:(t,{x,y})=>{const R="#7a4c08";for(const[i,j]of[[3,-4],[4,-4],[5,-4],[6,-4],
[7,-4],[2,-3],[8,-3],[2,2],[8,2],[3,3],[4,3],[5,3],[6,3],[7,3]])rect(t,x+i,y+j,1,1,R);for(let j=-2;j<2;j++)rect(t,x+1,y+j,1,1,R),rect(t,x+9,y+j,1,1,R);rect(t,x+3,y-4,2,1,GOLD[1]),rect(
t,x+1,y-2,1,2,GOLD[1]);for(const[i,j]of[[9,3],[10,5],[10,7],[9,9]])rect(t,x+i,y+j,1,1,GOLD[1]),rect(t,x+i,y+j+1,1,1,R)},hat:(t,x,y)=>{const s=part(t,l=>{ell(l,x+1,y-10,12.6,5),ell(
l,x+10,y-7,4.6,3.6)},WINE,{n:2});inside(t,s,l=>{for(const[a,b]of[[-6,-8],[0,0],[6,8]])line(l,x+a*.4+1,y-14,x+b,y-7,1)},WINE[0]),rim(t,x,y-7,10,2,GOLD),part(t,l=>ell(l,x+1,y-15,1.6,
1.4),GOLD,{tidy:!1}),line(t,x+3,y-15,x+13,y-10,GOLD[1]),line(t,x+13,y-10,x+14,y-5,GOLD[1]),part(t,l=>poly(l,[[x+13,y-6],[x+15.6,y-6],[x+16.6,y],[x+12,y]]),GOLD,{tidy:!1}),rect(t,x+
14,y-3,1,3,GOLD[0])},cushion:(d,dent)=>{const D=["#a86d12","#e0a02c","#ffd766"],s=part(d,l=>{blob(l,[[9.6,51.4],[12,47.6],[17,45],[26,43.2],[40,43.6],[54,43],[61,44.6],[66,47.6],[68,
51.4],[54,52],[38,52],[22,52]]);for(const x of[15,21,28,35,42,49,56,62])ell(l,x,51.2,3,1.4)},D,{n:1}),t=layer(),c3=(x,y,e=0)=>{part(d,l=>ell(l,x,y,2.9,e?2.4:1.9),GOLD,{tidy:!1,ink:"\
#7d4f0a"}),rect(d,x-1,y-1,2,1,D[2]),rect(d,x,y,2,1,e?GOLD[0]:GOLD[1])};for(const[x,y,e]of[[18,45.4],[25,44.6,1],[32,45],[46,45],[53,44.4,1],[60,46],[14,48,1],[22,47.6],[36,47.6,1],
[43,48],[56,48.4],[65,49.4],[11.6,51],[18,50.8,1],[25,51],[32,50.6],[39,51,1],[46,50.8],[53,51,1],[60,50.8]])c3(x,y,e);for(const[x,y,C]of[[29,48,REDS],[50,48,SKY],[16,49,LILA],[60,
48.4,LEAF]])part(d,l=>poly(l,[[x-2.4,y-.6],[x-1,y-2],[x+1.4,y-2],[x+2.8,y-.6],[x,y+2.4]]),C,{tidy:!1});part(d,l=>{poly(l,[[9,38],[16,38],[15,42.4],[13.4,43.6],[11.6,43.6],[10,42.4]]),
rect(l,12,43,1.4,3),rect(l,10,46,6,1.4)},GOLD,{tidy:!1}),rect(d,10,38,6,1,WINE[1]),rect(d,12,40,2,2,REDS[1]);for(let i=0;i<=8;i++){const x=38+i*1.8,y=50+2.4*Math.sin(i/8*Math.PI);rect(
d,x,y,2,2,i%2?"#d9d4ec":WHITE)}},mouse:(d,x,y,o,w)=>{w==="front"&&mini(d,x,y,o,[".ggg.","yyyyy"],{y:GOLD[1],g:TEAL2[1]},1)}}})}for(const all of[SLOTS.full,OUTFITS])all.includes("co\
urt")||all.push("court");const A={},back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:1;return a[i]=p.len-1-a[i],v(...a)}:
v])),add=(id,group,name,def)=>{A[id]={group,name,len:48,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",YOURS="While you type",all3=fn=>[0,1,2].map(i=>fn(i)),
NAP={nap:1,cy:1,eye:"shut",a1:0,b1:0,a2:3,b2:6},breathe=f=>({puff:wave(f,1)>.3?1:0}),seek=(p,x,y,n)=>({...p,...reach(x,y,p,n)}),part2=(p,k)=>{const o={...p};for(const n in p)n in REST&&
(o[n]=lerp2(REST[n],p[n],k));return o},plus=(...p)=>{const o={};for(const q of p)for(const k in q)o[k]=typeof q[k]=="number"&&k in o?o[k]+q[k]:q[k];return o},stepped=(k,n,v,lift,o=0)=>{
k=(k%n+n)%n;const h=n/2;return k<h?[v*(k-h/2)+o,0]:[v*(h/2-(k-h))+o,-lift*arc((k-h)/h)]},legs=(f,n=6,v=1,lift=2)=>({side:1,a:stepped(f,n,v,lift,-1),b:stepped(f+n/2,n,v,lift,1),tail:f/
3}),trot=(f,a,b,x0,x1)=>{const t=ramp(f,a,b),x=lerp2(x0,x1,t),v=Math.abs(x1-x0)/Math.max(1,b-a),on=f>a&&f<b;return{x,m:on?{...legs(f,6,Math.min(2,v*1),2),side:x1<x0?1:-1}:null}},setDown=(f,a,b,out=[
8,68,76])=>{const k=ramp(f,a,b),d=go(k,.22,.6),P={cy:Math.round(9*d),by:0,dent:k>.7&&k<.86?1:0,sq:k>.7&&k<.88?1:0,m:[]};return out.forEach((x,i)=>{const t=go(k,i===1?.2:0,i===1?.72:
.5),n=SLOT[i];P[`m${i}x`]=(x-n)*t,P.m[i]=t>0&&t<1?{...legs(k*(b-a),6,1,2),side:x<n?1:-1,z:0}:{}}),P},notes=(d,f,x,y,n=2,a=-1e9,b=1e9)=>{for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/
48;f-p<a||f-p+45>b||k>.04&&k<.92&&art(d,x+(i%2?6:0)+Math.sin(p/5+i)*2,y-k*20,i%2?[".##",".#.","##.","##."]:[".####",".#..#","##.##","##.##"],{"#":["#ffd166","#b496f5","#7be0c4"][i%
3]})}},lines=(d,x,y,f,c="#ffc23d")=>{const m=f%6<3?0:1;rect(d,x-5-m,y-6-m,2,2,c),rect(d,x-8-m,y,3,1,c),rect(d,x-5-m,y+6+m,2,2,c)},says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-5,[...t].
reduce((n,q)=>n+LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),shout=(d,x0,y0,t,k,c="#ffd166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+
1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},lower=(d,t,n=0)=>{const k=Math.round(n)*136,end=12240;for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},
climb=(d,x,half,fn,rate=1.25)=>{const a=clamp(x,half-30+1,106-half-2),down=Math.round(Math.abs(x-a)*rate);if(!down)return fn(d,x);const t=layer();fn(t,a),lower(d,t,down)},sunk=(d,k,h,fn)=>{
if(k<=.01)return;if(k>=1)return fn(d);const t=layer();fn(t),lower(d,t,h*(1-k))},brings=(d,k,x,fn,more=0)=>inFrame((SLOT[0]-x+more)*(1-k),0,0,0,0,()=>fn(d)),extra=(d,x,y,o={})=>climb(
d,x,9,(l,u)=>mouse(l,u,y,o)),EXTRA_={};add("idle","Waiting","Is carried",{len:96,pose:f=>{const k=(a,b)=>f>=a&&f<b,y=k(56,75)?clamp(Math.min((f-56)/2,(75-f)/2),0,4):0;return{tail:Math.
round(wave(f,1.5)*2),sq:wave(f,1.5)>.4?1:0,eye:k(10,12)||k(42,44)||y>1.5?"shut":"calm",lx:k(26,42)?.3:-.3,ear:k(33,35)||k(36,38)?2:0,mouth:y>.8?y:0,hy:y>2?-1:0,m:all3(i=>{const g=(f+
96-i*11)%96;return{up:g>=30&&g<39||f>=59&&f<75,shut:g>=15&&g<17||g>=75&&g<77}}),m0x:shuffle(f,0),m1x:shuffle(f,1),m2x:shuffle(f,2)}}});function shuffle(f,i){const g=(f+96-i*11)%96;
return g>=44&&g<47?1:g>=47&&g<50?-1:0}const WN=12;add("walk","Getting around","Is carried along",{len:96,fps:32,speed:1,pose:f=>walking(f)});function walking(f,more={}){const b=f%WN%
6<3?0:-1,l=(f+4)%WN%6<3?0:-1;return{cy:b,by:l-b>0?0:l-b,sq:l<0?0:1,tail:Math.round(wave(f,2)*2),eye:f%96>92?"shut":"calm",m:all3(i=>({...legs(f+i*4,WN,1,2),shut:(f+i*30)%96>93,tail:f/
6+i})),m0y:b,m1y:b,m2y:b,...more}}const RN=6;add("run","Getting around","Points out that it could go faster",{len:96,fps:32,speed:3,pose:f=>{const b=f%6<3?-1:0,l=(f+4)%6<3?-1:0,k=bump(
f,28,34,72,78);return{...{cy:b,by:l<b?-1:0,sq:l?0:1,back:1,ch:f%6<3?0:1,lift:.9+(f%8<4?0:.12),tail:f%8<4?-1:1,say:k===1&&f%12<8?"yell":"",eye:"calm",m:all3(i=>({...legs(f+i*2,RN,3,
3),wide:1,tail:f/3+i,sweat:(f+i*4)%12<9?(f+i*4)%12:null})),m0y:b,m1y:b,m2y:b},a1:-10.6*k,b1:-7*k}},fx:(d,f,P)=>{for(const o of[0,4,8]){const k=(f+o)%12,r=2.1-k*.24;k<8&&r>.5&&ell(d,
60+k*2.4,54-k*.5,r,r,DUSTY)}P.a1<-10&&lines(d,14,33,f)}}),add("jump","Getting around","Comes down after everybody else",{len:32,once:1,pose:f=>{const up=(a,b,h)=>f>a&&f<b?Math.round(
h*Math.sin(Math.PI*(f-a)/(b-a))):0,m=up(4,12,11),c=up(4.5,15.5,19),low=f>=1&&f<4?2:0,hit=f>=15.5&&f<25?clamp((25-f)/2.4,0,4):0,q=Math.round(low||hit);return{cy:-m+(low?2:hit?Math.round(
hit*.9):0),by:-Math.max(0,c-m),sq:low?1:hit?Math.round(hit*.8):0,ch:hit>1.5?2:c>2&&f>10?-1:0,hy:c&&f<10?1:0,dent:hit>2?1:0,eye:f>=14&&f<18||f>=27&&f<29?"shut":"calm",lift:f<6||f>16?
0:1.5*bump(f,7,12,13,16),back:c>2&&f>10?-.6:0,m0y:-m,m1y:-m,m2y:-m,m0q:q,m1q:q,m2q:q,m:all3(i=>({up:f>=12&&f<15.5,shut:f>=27+i&&f<29+i}))}},fx:(d,f)=>dust(d,f-16,38,22)}),add("slee\
p","Asleep","Everybody sleeps. One of them checks",{len:96,pose:f=>{const q=wave(f,1.5)>0?1:0;return{...NAP,puff:q,hy:wave(f-3,1.5)>0?0:1,tail:f%64<32?0:1,a2:3+(f%48<24?0:1),m0q:wave(
f,1.5)>0?0:1,m1q:f>=35&&f<54||wave(f-6,1.5)>0?0:1,m2q:wave(f-12,1.5)>0?0:1,m:all3(i=>{const a=i===1&&f>=35&&f<54;return{shut:!a,up:a&&f>=40&&f<50}})}},fx:(d,f)=>zz(d,f,12,24)});const at3=(a,b,c)=>({
m0x:a-24,m1x:b-38,m2x:c-52}),twoLeft=k=>({m1x:-7*k,m2x:-8*k}),twoRight=k=>({m0x:7*k,m1x:7*k}),vault=(f,a,b,[x0,y0],[x1,y1],h)=>{const t=ramp(f,a,b);return[lerp2(x0,x1,t),lerp2(y0,y1,
t)-h*arc(t)]},TOPY=18,upOn=(f,a,b)=>{const p=n=>a+(b-a)*n;if(f<p(.35)){const t=ramp(f,a,p(.35));return{x:lerp2(24,9,t),y:55,m:t?{...legs(f,6,1.5,2)}:{}}}if(f<p(.65)){const[x2,y2]=vault(
f,p(.35),p(.65),[9,55],[15,43],8);return{x:x2,y:y2,m:{side:-1,z:2}}}const[x,y]=vault(f,p(.65),b,[15,43],[29,TOPY],9);return{x,y,m:{side:f<b?-1:0,z:2}}},upDown=(f,a,b,c,e)=>f<c?upOn(
f,a,b):(q=>({...q,m:{...q.m,side:q.m.side?-q.m.side:0}}))(upOn(a+b-lerp2(a,b,ramp(f,c,e)),a,b)),as0=({x,y,m},more)=>({m0x:x-24,m0y:y-55,one:{...m,...more}}),SIT={sit:1},ready=(fn,n=12)=>({
len:n,pose:(f,o)=>part2(fn(0,o),ease((f+1)/(n+1)))});add("swap","Waiting","The mice change places",{len:72,pose:f=>{const t=ramp(f,14,34),on=t>0&&t<1,u=ramp(f,18,34),q={...legs(f,6,
1,2)};return{...breathe(f),lx:f>12&&f<44?.1:-.3,ly:f>12&&f<38?1:0,eye:f>46&&f<50?"shut":"calm",m0x:t<1?28*t:0,m0y:0,m1x:t<1?-14*u:0,m2x:t<1?-14*u:0,by:on&&f%6<3?1:0,m:t<1?[on?{...q,
side:-1,z:2}:{},u>0?q:{},u>0?q:{}]:all3(i=>({happy:f>40&&f<56&&i===2,up:f>40&&f<52&&i<2}))}}}),add("stare","Waiting","Stares at something that is not there",{len:96,pose:f=>{const k=bump(
f,8,14,64,74),w=f>14&&f<66;return{...breathe(f),hx:k,fx:2*k,fy:-k,lx:lerp2(-.3,1,k),ly:-k,eye:w?f>38&&f<41?"shut":"open":f>78&&f<81?"shut":"calm",ear:f>20&&f<24?2:0,back:0,tail:w?0:
1,m:all3(i=>{const g=f-i*5;return{up:g>24&&g<66,wide:g>66&&g<74}})}}}),add("tailwatch","Waiting","Looks at that tail. It has been following for years",{len:96,pose:f=>{const k=bump(
f,10,22,66,80),t=f>24&&f<64?Math.sin((f-24)/40*TAU*2):0;return{...breathe(f),lift:1.7*k,tail:3*t,hx:1.6*k,fx:3*k,lx:lerp2(-.3,.6+.4*t,k),ly:0,eye:f>84&&f<88?"shut":f>26&&f<62?"slit":
"calm",m:all3(i=>({up:i===2&&f>26&&f<66}))}}});const SMALL="Small moments",TOYS="Toys and hobbies";add("yawn",SMALL,"Yawns. It is catching",{len:56,once:1,pose:f=>{const y=4*bump(f,
6,14,26,32);return{mouth:y,hy:y>2?-2:0,eye:y>1||f>44&&f<47?"shut":"calm",back:.8*y/4,sq:y>2?-1:0,m:all3(i=>{const g=f-26-i*5;return{open:g>0&&g<9,shut:g>0&&g<9,up:f>8&&g<=0}})}}}),
add("wash",SMALL,"One lick. That will do",{len:72,once:1,pose:f=>{const k=bump(f,4,12,48,60),r=bump(f,28,34,40,46),l=f>14&&f<28&&(f-14)%7<4,p={tilt:-r};return{...p,...part2(seek(p,
lerp2(27,17,r),lerp2(37,20,r)+(l?-1:0)),k),tilt:Math.round(-1*r),eye:k>.6&&f<46?"shut":f>60&&f<66?"slit":"calm",say:l?"lick":f>58?"smug":"",hy:l?1:0,ear:0,m:all3(()=>({up:f>16&&f<44}))}}}),
add("sneeze",SMALL,"Sneezes, and somebody has to stand under it",{len:56,once:1,pose:f=>{const k=ramp(f,4,18),b=f>=20&&f<26?1:0,a=f>=20?clamp((36-f)/12):0;return{hy:f<20?-2*ease(k):
b?4:0,hx:b?-2:0,mouth:f>6&&f<20?1.4+(f%4<2?.8:0):0,say:b?"yell":"",eye:f>5&&f<30?"shut":f<42?"open":"calm",back:f<20?k:a,sq:b?3:Math.round(2*a),cy:b?3:Math.round(2*a),dent:b,lift:.8*
a,ch:b?2:0,m0q:4*a,m1q:4*a,m2q:4*a,m:all3(()=>({up:f>6&&f<19,wide:f>38&&f<48}))}},fx:(d,f)=>{const k=f-20;if(k>=0&&k<9)for(const[a,b,z]of[[-1,-.2,2.2],[-1.2,.3,1.8],[-.8,.7,1.6],[-1.5,
.05,1.4]])ell(d,14+a*k*2.4,36+b*k*2,Math.max(.6,z-k*.2),Math.max(.6,z-k*.2),"#cfe6f5")}}),add("knead",SMALL,"Kneads the cushion, and whoever is under it",{len:48,pose:f=>{const a=Math.
max(0,wave(f,2)),b=Math.max(0,-wave(f,2));return{hy:1,eye:"happy",say:"smile",b1:-3*a,b2:-3*b,a1:0,a2:0,tail:Math.round(2*wave(f,1)),m0q:3*b,m1q:3*a,sq:0,m:[{shut:b>.5},{shut:a>.5},
{up:f%48>20&&f%48<32}]}},fx:(d,f)=>purr(d,f,6,28)});const purr=(d,f,x,y)=>{const k=f%24;if(k<18){const c=k>12?"#8f8bab":"#cfc8ff";for(let i=0;i<9;i++)raw(d,x+i-4,y-k*.3+Math.round(
Math.sin(i*1.3+f*.5)),c)}};add("scratch",SMALL,"Has an ear scratched, by appointment",{len:112,pose:f=>{const{one,...p}=as0(upDown(f,4,26,82,104)),on=f>=26&&f<82,k=bump(f,0,6,104,111);
return{...p,...twoLeft(k),eye:on?f<34?"calm":"happy":"calm",say:on&&f>34?"smile":"",tilt:on&&f>32?1:0,hy:f>=26&&f<29?1:0,ear:on&&f%6<3?-1.4:0,tail:on?Math.round(2*wave(f,2)):0,m:[{
...one,...on&&{side:0,arms:"out",lean:f%6<3?1:-1,z:2}},{},{}]}},fx:(d,f)=>{f>36&&f<80&&purr(d,f,6,28)}}),add("sigh",SMALL,"Sighs at the whole thing",{len:60,once:1,pose:f=>{const i=bump(
f,4,16,18,22),o=bump(f,20,25,38,46);return{puff:2*i,ch:2.4*i,sq:Math.round(2*o),hy:Math.round(-1*i),say:o>.4?"puh":"",eye:i>.5||o>.3?"shut":"calm",cy:o>.8?1:0,m0q:o,m1q:o,m2q:o,m:all3(
()=>({up:i>.3}))}},fx:(d,f)=>{const k=f-22;if(k>0&&k<18)for(let i=0;i<3;i++){const z=1.2+k*.1-i*.3;k-i*3>0&&ell(d,14-(k-i*3)*1.2,37-i,z,z,k>13?"#8f8bab88":"#cfd6ea")}}});const STAND=2,
stand=(d,k)=>sunk(d,k,26,l=>{part(l,q=>{rect(q,STAND-7,36,15,2),rect(q,STAND-1,38,2,16),rect(q,STAND-4,54,8,2)},WOOD,{tidy:!1})});add("cup",SMALL,"Pushes a glass off the table, to \
see if that still works",{len:118,once:1,pose:f=>{const n=[30,42,54].reduce((s,t2)=>s+go(f,t2,t2+5),0),k=bump(f,18,26,62,72),P=part2(seek({},9-3.4*n+1,33),k),c=ramp(f,40,56),h=f>72&&
f<98,t=c<1?24-34*c:f<84?-10:lerp2(-10,24,ramp(f,86,106));return{...P,lx:f>36&&f<42||f>48&&f<54?.6:-1,ly:f>58&&f<76?1:0,fx:-1*k,eye:f>78&&f<84?"shut":"calm",say:f>66&&f<100?"smug":"",
...twoLeft(bump(f,38,46,100,110)),m0x:t-24,m:[{...c>0&&c<1?{...legs(f,6,2,2),wide:1}:f>86&&f<106?{...legs(f,6,2,2),side:-1}:h||f>=56&&f<86?{up:f<70,arms:"up",happy:f>74}:{},z:c>0&&
f<106?2:0},{up:f>26&&f<60},{}]}},bg:(d,f)=>stand(d,bump(f,0,14,96,112)),fx:(d,f)=>{const n=[30,42,54].reduce((s,t2)=>s+go(f,t2,t2+5),0),k=bump(f,0,14,96,112),drop2=f-59,y=35;if(drop2<
0)return sunk(d,k,26,l=>ITEMS.glass(l,STAND+4-3.4*n,y));const t=clamp(drop2/9),c=f>=86?lerp2(-10,24,ramp(f,86,106)):-10;f<98?ITEMS.glass(d,lerp2(STAND-6.2,c,t),lerp2(y,45,t*t)):sunk(
d,1-ramp(f,98,108),14,l=>ITEMS.glass(l,6,55))}});const outLeft=(f,k,x,more={},dir)=>({m0x:(x-24)*k,...twoLeft(k),m:[{...k>0&&k<1?{...legs(f,6,1.6,2),side:dir||1}:k?more:{},z:k>0?2:
0},{},{}]}),goLeft=(n,x,more)=>({len:n,pose:f=>outLeft(f,ramp(f,0,n-1),x)}),goBack=(n,x)=>({len:n,pose:f=>outLeft(f,1-ramp(f,0,n-1),x,{},-1)}),out0=(f,x,more,P)=>{const q=outLeft(f,
1,x,more);return{...P,...q,m:P?.m?[q.m[0],P.m[1],P.m[2]]:q.m}};add("story",TOYS,"Has the pages turned",{len:96,item:"book",at:[-11,55],intro:{len:22,pose:f=>outLeft(f,ramp(f,0,12),
10),bg:(d,f)=>book(d,-11,55,ramp(f,12,21),0)},outro:{len:24,pose:f=>outLeft(f,1-ramp(f,11,23),10,{},-1),bg:(d,f)=>book(d,-11,55,1-ramp(f,0,10),0)},pose:f=>{const g=f%24,r=f%24/24;return out0(
f,10,{side:1,a:[-2,g<6?-2:0],lean:0},{...breathe(f),hx:-1,fx:-2,lx:lerp2(-1,.2,r),ly:1,say:f>60&&f<84?"smug":"",ear:f>50&&f<54?2:0,eye:f>88&&f<91?"shut":"calm",tail:Math.round(wave(
f,1)*2)})},bg:(d,f)=>book(d,-11,55,1,f)});const BALLX=-2,ROLL=f=>f<12?0:f<30?22*ease(ramp(f,12,30)):f<58?22:f<80?22*(1-ramp(f,58,80)):0;add("yarn",TOYS,"Plays with a ball of wool. \
Somebody has to fetch it",{len:96,item:"yarn",at:[6,55],pose:f=>{const h=bump(f,4,11,13,22),r=ROLL(f),k=bump(f,20,40,82,95),x=f<30?lerp2(24,-2,ramp(f,14,30)):f<50?lerp2(-2,-10,ramp(
f,30,40)):f<58?-10:f<80?lerp2(-10,14,ramp(f,58,80)):lerp2(14,24,ramp(f,82,94)),w=f>14&&f<40||f>=58&&f<80||f>=82&&f<94,on=f>14&&f<94;return{...part2(seek({},14,48),h),...twoLeft(bump(
f,14,22,84,95)),m0x:on?x-24:0,lx:f>12&&f<78?-1:-.6,ly:1,tail:h*2,eye:f>40&&f<44?"shut":"calm",say:f>24&&f<50?"smug":"",m:[on?{...w?legs(f,6,1.5,2):{up:0},side:f<40?1:f<58?0:-1,z:2}:
{},{},{}]}},fx:(d,f)=>{const r=ROLL(f);r>.5&&line(d,6,55,6-r,55,PLUM[1]),ITEMS.yarn(d,6-r,55,r/5)}}),add("fishbowl",TOYS,"Watches the fish channel",{len:96,item:"bowl",at:[3,55],pose:f=>{
const u=Math.sin(f*TAU/48);return{...breathe(f),hx:-1,fx:-2+(u>0?1:0),lx:-.9+.7*(u>.3?1:0),ly:1,eye:f>70&&f<73?"shut":"open",say:f%48>30?"lick":"smile",tail:Math.round(wave(f,2)*2),
m:all3(i=>({gx:i?0:-1}))}},fx:(d,f)=>ITEMS.bowl(d,3,55,f)}),add("wand",TOYS,"Hunts. For about a second",{len:96,intro:{...goLeft(16,-14),bg:(d,f)=>brings(d,ramp(f,0,15),-14,l=>rod(
l,4,34))},outro:{...goBack(16,-14),bg:(d,f)=>brings(d,1-ramp(f,0,15),-14,l=>rod(l,4,34))},pose:f=>{const s=bump(f,56,58,60,68),P=part2(seek({},lerp2(8,2,go(f,57,60)),lerp2(32,42,go(
f,57,60))),s),a=Math.sin(f/48*TAU*1.5);return out0(f,-14,{side:-1,up:1},{...P,fx:-2+a,lx:f<56?-.6+a*.6:-1,ly:f>58&&f<70?1:-1,eye:s>.3?"mad":f>76&&f<90?"slit":"open",say:f>74?"smug":
"",tail:Math.round(3*wave(f,4)),hx:-1})},fx:(d,f)=>{const a=Math.sin(f/48*TAU*1.5),hit=bump(f,57,59,62,74),x=4+3*a-6*hit,y=34+Math.abs(a)*2+10*hit;rod(d,x,y)}});const rod=(d,x,y)=>{
part(d,l=>line(l,-11,51,-5,26,1,1),[WOOD[1]],{tidy:!1}),line(d,-5,26,x,y-6,"#cfc8ff"),part(d,l=>blob(l,[[x,y-6],[x+3,y-2],[x+2,y+3],[x,y+5],[x-2,y+2],[x-2,y-3]]),ROSY,{tidy:!1}),line(
d,x,y-5,x,y+3,ROSY[0])},ROSY=["#d2557f","#ff8fb0","#ffd0dc"],SITTER=[[-5,11,11,4,"#f3cf92"],[-7,8,6,5,"#f3cf92"],[-7,6,1,2,"#d59a55"],[-3,6,1,2,"#d59a55"],[-6,9,1,1,INK],[-4,9,1,1,
INK],[-7,15,14,1,"#c22c4b"]],easel=(d,k,done,x=-8)=>sunk(d,k,34,l=>{part(l,q=>{line(q,x-7,55,x-2,26,1,2),line(q,x+7,55,x+2,26,1,2),rect(q,x-9,47,19,2)},WOOD,{tidy:!1}),part(l,q=>rect(
q,x-9,29,19,17),["#d9cfae",PAPER,WHITE],{tidy:!1}),SITTER.forEach(([i,j,w,h,c],n)=>{const v=Math.round(w*clamp(done*SITTER.length-n+.001));v>0&&rect(l,x+i,29+j,v,h,c)})}),PAINT=f=>{
const n=SITTER.length,k=clamp((f-8)/112)*n,i=Math.min(n-1,Math.floor(k)),r=k-i,w=ramp(r,.4,1),tip2=q=>{const[a,b,c,h]=SITTER[q];return[a-8,29+b+h/2-.5,c]},[ax,ay,aw]=i?tip2(i-1):[2,
42,0],[bx,by,bw]=tip2(i),m=go(r,0,.4),x=r<.4?lerp2(ax+aw,bx,m):bx+bw*w,y=lerp2(ay,by,m)-(r<.4?2*arc(m):0),dy=50-y,dx=Math.sqrt(Math.max(4,225-dy*dy)),at2=x+dx+7,home=1-bump(f,0,8,122,
136);return{done:(i+w)/n,x,y,at:lerp2(at2,9,home),on:f>7&&f<122,c:SITTER[i][4]}};add("portrait",TOYS,"Sits for a portrait. Lies for it, rather",{len:144,intro:{len:18,pose:goLeft(18,
9).pose,bg:(d,f)=>easel(d,ramp(f,4,16),0)},outro:{len:18,pose:goBack(18,9).pose,bg:(d,f)=>easel(d,1-ramp(f,2,14),1)},pose:f=>{const p=PAINT(f),v=p.at-PAINT(Math.max(0,f-1)).at;return out0(
f,p.at,{side:v>.3&&f>122?-1:1,...Math.abs(v)>.3?legs(f,6,1.4,2):{a:[-2,0]},arms:0},{...breathe(f),lift:1.4*bump(f,6,20,126,140),hy:-1,tilt:f>14&&f<128?-1:0,eye:f>60&&f<63?"shut":"s\
lit",say:"smug",lx:f>122?-1:0})},bg:(d,f)=>easel(d,1,PAINT(f).done),fx:(d,f)=>{const p=PAINT(f);if(!p.on)return;const a=Math.round(p.at)-7;line(d,a,50,p.x+(a-p.x)*.15,p.y+(50-p.y)*
.15,WOOD[2]),rect(d,p.x,p.y,2,2,p.c===INK?INK:p.c)}});const CHESS=-6,board=(d,k,x=CHESS)=>sunk(d,k,26,l=>{part(l,q=>{rect(q,x-11,43,23,3),rect(q,x-8,46,2,10),rect(q,x+7,46,2,10)},WOOD,
{tidy:!1});for(let i=0;i<10;i++)rect(l,x-10+i*2+(i%2,0),43,1,1,i%2?PAPER:INK)}),men=(d,x,y,c,h)=>part(d,l=>{rect(l,x,y-h,2,h+1),rect(l,x-1,y,4,1)},c,{tidy:!1});add("chess",TOYS,"Is\
 losing at chess, so the board has to go",{len:128,intro:{len:16,pose:goLeft(16,-20).pose,bg:(d,f)=>{board(d,ramp(f,0,12)),chessmen(d,-1,ramp(f,0,12))}},outro:{len:16,pose:goBack(16,
-20).pose,bg:(d,f)=>board(d,1-ramp(f,2,14))},pose:f=>{const s=bump(f,88,91,94,106),P=part2(seek({},f<91?lerp2(8,3,go(f,88,91)):3,39),s);return out0(f,-20,{side:f>90&&f<116?0:-1,wide:f>
90&&f<116,up:0},{...P,lx:-1,ly:1,fx:-1,eye:f>60&&f<84?"slit":f>108?"shut":"calm",say:f>92?"smug":"",tail:Math.round(2*wave(f,128/48*1)),hx:-1})},bg:(d,f)=>{board(d,1),chessmen(d,f,
1)}});const chessmen=(d,f,k)=>{const L=[[-9,PAPER,5],[-5,PAPER,3],[2,INK2,5],[6,INK2,3],[-1,PAPER,3]];sunk(d,k,26,l=>L.forEach(([i,c,h],n)=>{const mv=n===4?2*go(f,24,32):n===1?2*go(
f,50,58):0,t=f>90?ramp(f,91+n,105+n):0;t>=1||men(l,CHESS+i+mv-20*t*(n%2?.8:1)*(i>0?1:.6),42-12*arc(Math.min(1,t*1.2))*(n%2?1:.7)+24*t*t,[c],h-(t>.8?1:0))}))},INK2="#5a5b78",slice=(d,x,y)=>{
part(d,l=>ell(l,x,y,3,3),["#3f9a4e","#c8f0a0","#eaffd0"],{tidy:!1}),row(d,x,y,"#8fcf6a",[0,-1],[-1,1],[1,1])},fan=(d,f)=>{const s=Math.sin(f/12*TAU),x=7+s*2;part(d,l=>{line(l,6,50,
x+1,42,1,1)},WOOD,{tidy:!1}),part(d,l=>poly(l,[[x,43],[x-5,37],[x-2,33],[x+3,32],[x+7,35],[x+3,43]]),GREEN,{tidy:!1})},SPA={k:f=>ramp(f,0,12),pose:(f,dir)=>({...outLeft(f,SPA.k(f),
4,{side:-1,up:1},dir),nap:ease(ramp(f,2,13)),eye:f>9?"shut":"calm",say:f>24?"smile":"",cy:ramp(f,4,13)}),toss:(d,f,P,up)=>[0,1].forEach(i=>{const t=ramp(f,15+i*6,23+i*6),k=SPA.k(f),
[hx,hy]=headAt(P),[x0,y0]=[lerp2(SLOT[0],3,k),43-(1-i)*3],[x1,y1]=[hx+(i?5:-5),hy-1-4+P.cy+P.by];t>0===up&&slice(d,Math.round(lerp2(x0,x1,t)),Math.round(lerp2(y0,y1,t)-12*arc(t)))}),
bg:(d,f,P)=>{brings(d,SPA.k(f),4,l=>fan(l,0)),SPA.toss(d,f,P,!1)}};add("spa",TOYS,"Has a slice of cucumber on each eye",{len:96,intro:{len:30,pose:f=>SPA.pose(f,1),bg:SPA.bg,fx:(d,f,P)=>SPA.
toss(d,f,P,!0)},outro:{len:30,pose:f=>SPA.pose(29-f,-1),bg:(d,f,P)=>SPA.bg(d,29-f,P),fx:(d,f,P)=>SPA.toss(d,29-f,P,!0)},pose:f=>out0(f,4,{side:-1,up:1,a:[-2,f%12<6?0:-1]},{nap:1,cy:1,
eye:"shut",say:"smile",puff:wave(f,1)>0?1:0,tail:Math.round(wave(f,1)),m:[0,{},{}]}),onHead:(d,x,y)=>{slice(d,x-5,y-1),slice(d,x+5,y-1)},fx:fan}),ITEMS.sip.hold="saucer",add("drink",
TOYS,"Has milk, through a straw",{len:72,item:"sip",at:[6,55],pose:f=>{const s=f>16&&f<56;return{hx:-2,hy:2,fx:-2,tilt:0,lx:-1,ly:1,eye:s?f%20<14?"happy":"shut":"calm",say:"puh",ch:s&&
f%8<4?1:0,back:.4,tail:Math.round(wave(f,2)*1.5),m:[{gx:-1,up:s},{},{}]}},fx:(d,f,P)=>{ITEMS.sip(d,6,55,lerp2(-.8,1,bump(f,0,10,62,71)));const[x,y]=headAt(P);for(let i=0;i<5;i++)if((i+
(f>>2))%3===0&&f>16&&f<56){const t=i/5;raw(d,lerp2(5,x-5,t),lerp2(52,y+1,t),"#cfe6f5")}}}),add("tower",TOYS,"Is the lower half of a circus act",{len:120,pose:f=>{const{one,...p}=as0(
upDown(f,4,24,92,112)),on=f>=24&&f<92,j=f>40&&f<80?6*Math.abs(Math.sin((f-40)/20*Math.PI)):0;return{...p,m0y:p.m0y-j,...twoLeft(bump(f,0,6,112,119)),eye:on&&f>40&&f<80&&f%20<4?"shu\
t":"calm",ly:on?-1:0,lx:0,sq:on&&f%20<3&&f>41&&f<82?1:0,m:[{...one,...on&&{side:0,arms:"up",happy:j>1,z:2}},{up:on},{up:on}]}},fx:(d,f)=>{if(f<30||f>88)return;const k=bump(f,30,34,
84,88),j=f>40&&f<80?6*Math.abs(Math.sin((f-40)/20*Math.PI)):0;for(let i=0;i<3;i++){const a=f/12*TAU+i*TAU/3;ell(d,29+Math.cos(a)*8*k,4-j+Math.sin(a)*4*k,1.6*k,1.6*k,["#ff6b7d","#ff\
d166","#6cc4ec"][i])}}});const MUSIC="Listening to music";add("tunes",MUSIC,"Has the gramophone wound up",{len:96,item:"gramophone",at:[2,55],intro:{len:14,pose:goLeft(14,-13).pose,
bg:d=>ITEMS.gramophone(d,2,55)},outro:{len:14,pose:goBack(14,-13).pose,bg:d=>ITEMS.gramophone(d,2,55)},pose:f=>{const b=f%32<16?1:-1;return out0(f,-13,{side:-1,a:[-2,f%8<4?-1:0]},{
eye:"happy",say:"smile",tilt:b,hy:f%8<3?1:0,tail:2*b,b2:f%8<4?-2:0,sq:f%8<3?1:0,m:[0,{happy:1,lean:b},{happy:1,lean:b}]})},bg:(d,f)=>{const a=f/16*TAU;ITEMS.gramophone(d,2,55);const x=-7,
y=51;line(d,x,y,x-2,y+Math.round(2*Math.sin(a)),SILVER[1]),rect(d,x-4,y+Math.round(3*Math.sin(a)),2,2,SILVER[2]),row(d,2,47,"#6a6d8a",[Math.round(4*Math.cos(a)),0,2])},fx:(d,f)=>notes(
d,f,-14,28,3,0,96)}),add("nod",MUSIC,"Moves one toe, exactly in time",{len:64,pose:f=>{const b=f%8<3;return{b1:b?-3:0,eye:"slit",tail:b?2:-1,ear:f%16<3?2:0,m0q:b?1:0,m1q:b?1:0,m2q:b?
1:0,cy:b?1:0,m:all3(i=>({happy:1,lean:f%32<16?1:-1}))}}});const trio=(d,P,s)=>{part(d,l=>{line(l,4,30,-3,42,1,2),line(l,5,30,12,42,1,2),rect(l,-2,42,14,2)},SILVER,{tidy:!1}),rect(d,
4,28,1,2,REDS[1])},PLAY=(f,hits)=>{const near=hits.map(h=>bump(f,h-6,h,h+1,h+8)).reduce((a,b)=>Math.max(a,b)),t=hits.reduce((q,h)=>f>=h&&f<h+10?f-h:q,-1);return{near,t}},STICKS=[12,
24,60,84],bandPose=(f,near)=>({...{...seek({},13-2.4*near,36+1*near)},...twoLeft(1),m0x:-20,m0y:-0,m:[{arms:"up",up:1,z:2},{happy:1,lean:f%12<6?1:-1},{happy:1,lean:f%12<6?1:-1}]}),
stick=(d,P)=>{const[x,y]=hand(P);part(d,l=>line(l,x-5,y-4,x+1,y+1,1,1),[SILVER[2]],{tidy:!1})};add("triangle",SMALL,"Plays the triangle. Four strokes, no encore",{len:96,keep:1,pose:f=>{
const{near,t}=PLAY(f,STICKS);return{...bandPose(f,near),eye:near>.6?"calm":f>64&&f<76?"shut":"slit",lx:-1,say:t>=0?"smug":"",tilt:t>=0&&t<6?-1:0,tail:Math.round(2*wave(f,2))}},held:(d,f,P)=>stick(
d,P),fx:(d,f)=>{const{t}=PLAY(f,STICKS);if(trio(d),t>=0){const m=Math.min(4,t);for(const[i,j]of[[-10,-8],[10,-8],[-13,0],[13,0]])rect(d,4+i*(1+m*.08),36+j,i%3?2:1,1,"#ffe08a");notes(
d,t*3+6,8,26,1)}}}),add("triangle-wait","With the others","Has the triangle ready, and no hurry",{len:48,keep:1,pose:f=>({...bandPose(0,0),eye:f>20&&f<24?"shut":"calm",lx:f>24?.6:-.6,
tail:Math.round(wave(f,1)),m:[{arms:"up",z:2,shut:f%48>44},{},{}]}),held:(d,f,P)=>stick(d,P),fx:d=>trio(d)}),add("mind",YOURS,"Reads along, for want of anything better",{len:96,pose:f=>{
const r=f%32/32;return{...breathe(f),hy:-1,fx:lerp2(-2,2,r),lx:lerp2(-1,1,r),ly:0,eye:f%32>29?"shut":"open",say:f>40&&f<60?"wave":"",ear:f>62&&f<66?2:0,m:all3(()=>({up:f>40&&f<60}))}}});
const HOPS=[0,1,0,2,1,2,0,1],KEYS=[-6,55];add("types",YOURS,"A mouse for the letters, a paw for the big key",{len:96,item:"keys",at:KEYS,intro:{len:14,pose:f=>{const t=ramp(f,0,6),
[x,y]=f<6?[lerp2(24,13,t),55]:vault(f,6,13,[13,55],[KEYS[0]+CAPS[1],51],7);return{m0x:x-24,m0y:y-55,...twoLeft(ramp(f,0,10)),m:[{...f<6?legs(f,6,1.5,2):{side:1},z:2},{},{}]}},bg:d=>keyboard(
d,...KEYS)},pose:f=>{const i=Math.floor(f/12),a=HOPS[(i+7)%8],b=HOPS[i],t=ramp(f%12,0,6),e=(x2,y)=>x2+CAPS[y],x=lerp2(e(KEYS[0],i?a:1),e(KEYS[0],b),ease(t)),h=bump(f%48,36,40,42,47);
return{...part2(seek({},KEYS[0]+12,48),h),m0x:x-24,m0y:-4-6*arc(t)+(t>=1&&f%12<9?1:0),...twoLeft(1),lx:-.8,ly:1,eye:h>.8?"shut":"calm",m:[{z:2,happy:t>=1,arms:t<1?"up":0},{},{}]}},
bg:(d,f,P)=>{const i=Math.floor(f/12),s=f%12;keyboard(d,...KEYS,s>=6&&s<10?[HOPS[i]]:[],f%48>=40&&f%48<43)}}),add("well",YOURS,"Blinks slowly. That is applause",{len:64,once:1,pose:f=>{
const s=bump(f,12,18,30,38),k=bump(f,38,44,52,60);return{...part2(seek({},25,43),k),b1:-4*k,hy:Math.round(s),eye:s>.5?"shut":s>.15||k>.3?"slit":"open",say:f>20?"smile":"",tail:Math.
round(2*wave(f,2)),m:all3(i=>({happy:f>24+i*4&&f<56,arms:f>24+i*4&&f<56&&(f+i*3)%8<4?"in":0}))}}});const LOADING="Loading a model",WX=-8,wheel=(d,f,k)=>sunk(d,k,34,l=>{part(l,q=>{line(
q,WX-9,55,WX,40,1,2),line(q,WX+9,55,WX,40,1,2)},SILVER,{tidy:!1});const s=layer();part(s,q=>{ell(q,WX,40,14,14)},["#5b9bec"],{ink:INK,tidy:!1});const h=layer();ell(h,WX,40,12,12),s.
forEach((c,i)=>{c&&!h[i]&&(l[i]=c)});for(let i=0;i<12;i++){const a=i/12*TAU-f*.22;raw(l,WX+Math.cos(a)*12,40+Math.sin(a)*12,"#a9d1ff"),raw(l,WX+Math.cos(a)*11,40+Math.sin(a)*11,"#a\
9d1ff")}}),inWheel=(f,a,b)=>{const p=ramp(f,a,b);if(p<.55){const t=p/.55;return{x:lerp2(24,6,t),y:55,m:legs(f,6,1.5,2)}}const[x,y]=vault(p,.55,1,[6,55],[WX,52],8);return{x,y,m:{side:1}}};
add("load",LOADING,"Has the power turned on",{len:48,intro:{len:20,pose:f=>{const q=inWheel(f,2,18);return{m0x:q.x-24,m0y:q.y-55,...twoLeft(ramp(f,0,12)),lx:-1,m:[{...q.m,z:2},{},{}]}},
bg:(d,f)=>wheel(d,0,ramp(f,0,12))},outro:{len:20,pose:f=>{const q=inWheel(19-f,2,18);return{m0x:q.x-24,m0y:q.y-55,...twoLeft(1-ramp(f,8,19)),m:[{...q.m,side:-1,z:2},{},{}]}},bg:(d,f)=>wheel(
d,0,1-ramp(f,8,19))},pose:f=>({m0x:WX-24,m0y:-3+(f%6<3?0:-1),...twoLeft(1),...breathe(f),lx:-1,eye:f>30&&f<34?"shut":f%8<1?"open":"calm",tail:Math.round(wave(f,1)),m:[{...legs(f,6,
2,3),wide:1,z:2,sweat:f%12<9?f%12:null},{},{}]}),bg:(d,f)=>wheel(d,f,1),fx:(d,f)=>{(f+12)%24<8&&part(d,l=>poly(l,[[13,25],[9,31],[12,31],[11,36],[16,29],[13,29]]),GOLD,{tidy:!1})}});
const hopOn=f=>f<0?{}:{m0y:Math.round(lerp2(0,-9,ramp(f,0,7))-6*arc(ramp(f,0,7))),m:[{arms:f<7?"up":"in",side:0,z:2},{},{}]};add("pump",LOADING,"Is pumped up to the right pressure",
{len:48,intro:{len:25,pose:f=>({...goLeft(16,-8).pose(Math.min(f,15)),...hopOn(f-16)}),bg:(d,f)=>pumpAt(d,0,ramp(f,2,14))},outro:{len:25,pose:f=>({...goBack(16,-8).pose(Math.max(0,
f-9)),...hopOn(8-f),puff:2*(1-ramp(f,0,8)),say:f<7?"puh":""}),bg:(d,f)=>pumpAt(d,0,1-ramp(f,13,24))},pose:f=>{const s=f%12,h=s<6?go(s,0,5):1-go(s,6,11);return out0(f,-8,{arms:"in",
side:0,up:h<.4},{puff:2+Math.round(1.6*h),ch:1+1.4*h,back:-.4*h,eye:h>.6?"wide":"open",say:"chew",lx:-1,lift:.5*h,m0y:-9+5*h})},bg:(d,f)=>{const s=f%12;pumpAt(d,s<6?go(s,0,5):1-go(
s,6,11),1)}});const pumpAt=(d,h,k)=>sunk(d,k,18,l=>{const y=46+5*h;part(l,q=>{rect(q,-8,y,1,53-y),rect(q,-12,y,9,2)},SILVER,{tidy:!1}),part(l,q=>{rect(q,-11,51,7,4),rect(q,-14,55,13,
1)},REDS,{tidy:!1}),curve(l,[[-4,53],[4,57],[14,55],[20,45]],2,2,INK),curve(l,[[-4,53],[4,57],[14,55],[20,45]],1,1,"#8f8bb8")}),THINK="Thinking",TOOLS="Using tools",WRITING="Writin\
g the answer",CREW="Using subagents",NEEDS="Needs you",DONE="Done",FAILED="Something failed",ASLEEP="Asleep",WAKING="Waking up",cloud=(d,x,y,k,fn)=>{for(const[i,j,z,a]of[[14,14,1.2,
.1],[9,10,2,.35]])k>a&&part(d,l=>ell(l,x+i,y+j,z,z),["#cfd6ea",WHITE,WHITE],{tidy:!1});grow(d,clamp((k-.5)*2),x,y+7,l=>{if(part(l,q=>{for(const[i,j,r,s]of[[-9,1,6,5],[-3,-4,7,6],[5,
-3,7,6],[9,2,6,5],[0,3,10,5]])ell(q,x+i,y+j,r,s)},["#cfd6ea",WHITE,WHITE]),fn){const t=layer();part(t,q=>{for(const[i,j,r,s]of[[-9,1,6,5],[-3,-4,7,6],[5,-3,7,6],[9,2,6,5],[0,3,10,5]])
ell(q,x+i,y+j,r,s)},["#cfd6ea",WHITE,WHITE]),fn(t),t.forEach((c,i)=>{c&&(l[i]=c)})}})};add("think",THINK,"Thinks. About fish, mostly",{len:96,intro:{len:14,pose:f=>({hy:-Math.round(
ramp(f,4,12)),lx:lerp2(-.3,-1,ramp(f,2,10)),ly:-ramp(f,2,10),eye:"open"}),fx:(d,f)=>cloud(d,-4,12,ramp(f,0,13))},pose:f=>({...breathe(f),hy:-1,lx:-1,ly:-1,eye:f%48>44?"shut":"open",
say:f>52&&f<84?"lick":"",b1:f%24<4?-2:0,tail:Math.round(wave(f,2)*2)}),fx:(d,f)=>cloud(d,-4,12,1,l=>{const s=f%96;if(s<44)for(let i=0;i<3;i++)s>4+i*8&&rect(l,-10+i*5,12,2,2,"#8f8bb\
8");else{const t=layer();fishy(t,-4+Math.round(wave(f,2)+24*(1-go(s,44,54))-24*go(s,86,95)),15);const o=l.slice();t.forEach((c,i)=>{c&&o[i]&&o[i]!==INK&&(l[i]=c)})}})}),add("ponder",
THINK,"Weighs it up, chin on paw",{len:96,pose:f=>{const p={tilt:-1,hy:-1},t=f%32<6?-2:0;return{...breathe(f),...seek(p,20,40),tilt:-1,hy:-1,b2:t,lx:f%96<48?-1:.8,ly:-.4,eye:f%48>40?
"shut":"slit",say:f%96>60?"puh":"",tail:Math.round(wave(f,1)*2),m:all3(i=>({gx:f%96<48?-1:1,up:f%96>60&&f%96<80}))}},intro:ready(()=>({...seek({},20,40),tilt:-1,hy:-1}),10)}),add("\
meditate",THINK,"Has risen above it, by two fingers",{len:96,intro:ready(()=>({sit:1,eye:"shut",a1:-7,b1:5,a2:7,b2:5,by:0}),14),pose:f=>{const u=Math.round(3+2*wave(f,1))*Math.min(
1,Math.min(f,95-f)/10);return{sit:1,eye:"shut",say:"smile",a1:-7,b1:5,a2:7,b2:5,by:-u,tail:Math.round(wave(f,1)),m:all3(i=>({up:u>2,wide:0}))}},fx:(d,f,P)=>{for(const s of[-1,1])for(let i=0;i<
3;i++){const a=(f+i*16)%48,k=a/48;f>=a&&f-a<60&&k>.1&&k<.8&&rect(d,38+s*(22+k*8),30-i*6,1,3,"#cfc8ff")}if(f>12){const[x,y0]=crown(P),high=Math.round(56*(1-bump(f,12,24,83,95)));let y=y0;
for(let v=0;v<y0+34;v++)if([-2,0,2].some(i=>d[v*136+x+i+30])){y=v-34;break}art(d,x-3,Math.max(-33,y-8)-high,[".###.","#...#","#...#",".###."],{"#":"#ffe08a"})}}});const page=(d,k,f)=>{
if(k<=.05)return ITEMS.scroll(d,-6,55);const h=Math.round(30*k),y=55-h;part(d,l=>rect(l,-15,y,19,h-1),["#c9a86a","#f3e0b0","#fff6dc"],{tidy:!1});for(let i=0;i<9;i++){const v=4+i*3-
(f>>3)%3;v>2&&v<h-4&&rect(d,-12,y+v,[12,9,13,7,11][(i+(f>>3)/3|0)%5],1,"#a5803f")}for(const v of[y-1,53])part(d,l=>rect(l,-17,v,23,3),REDS,{tidy:!1})};add("read",TOOLS,"Has it held\
 up to the light",{len:96,item:"scroll",at:[-6,55],intro:{len:26,pose:f=>{const t=ramp(f,0,12),[x,y]=f<12?[lerp2(24,-6,t),55]:vault(f,12,24,[-6,55],[-6,23],5);return{m0x:x-24,m0y:y-
55,...twoLeft(ramp(f,0,10)),lx:-1,m:[{...f<12?legs(f,6,1.6,2):{arms:"up"},z:2},{},{}]}},bg:(d,f)=>page(d,ramp(f,13,24),0)},pose:f=>({m0x:-30,m0y:-32,...twoLeft(1),...breathe(f),hx:-1,
fx:-2,lx:-1,ly:Math.round(f%48/24-.8),eye:f%48>45?"shut":"open",say:f>60&&f<80?"puh":"",shades:0,m:[{arms:"in",z:2,shut:f>70&&f<74},{},{}]}),bg:(d,f)=>page(d,1,f)});const FOUND=["s\
ock","key","shoe"];add("dig",TOOLS,"Has them look under the belly",{len:144,pose:f=>{const s=Math.floor(f/48),g=f%48,L=bump(g,4,10,30,40),t=g<12?0:ramp(g,14,24),x=g<26?lerp2(24,7,t):
lerp2(7,24,ramp(g,34,44)),mv=g>14&&g<24||g>34&&g<44;return{by:-Math.round(4*L),sq:0,tail:Math.round(2*wave(f,2)),hy:-Math.round(L),lx:g>20&&g<36?-1:-.3,ly:1,eye:g>26&&g<32&&s===1?"\
open":L>.5&&g<20?"shut":"calm",say:L>.6&&g<20?"puh":"",m0x:x-24,m:[{...mv?{...legs(f,6,1.6,2),side:g<30?1:-1}:{arms:(g>22,0),up:g<14},z:g>13&&g<45?2:0},{up:g<14},{up:g<14}]}},mid:(d,f)=>{
const s=Math.floor(f/48),g=f%48;g>5&&g<14&&lampy(d)},fx:(d,f)=>{const s=Math.floor(f/48),g=f%48;if(g<14)return;const t=ramp(g,14,24),x=lerp2(26,-2,t);if(g<34){const cl=layer();ITEMS[FOUND[s]](
cl,x,55);for(let i=0;i<cl.length;i++)cl[i]&&(t>.4||!d[i])&&(d[i]=cl[i])}else{const l=layer();ITEMS[FOUND[s]](l,-2,55),lower(d,l,14*ramp(g,34,44))}}});const lampy=d=>{for(let x=24;x<
52;x+=3)rect(d,x,45,2,1,"#ffe08a")},engine=(d,k,f)=>sunk(d,k,22,l=>{part(l,q=>{rect(q,-16,40,18,15),rect(q,-12,36,4,4)},TEAL,{tidy:!1});const a=f*TAU/24;part(l,q=>{ell(q,-7,47,5,5);
for(let i=0;i<6;i++)rect(q,-7+Math.cos(a+i*TAU/6)*6-.5,47+Math.sin(a+i*TAU/6)*6-.5,2,2)},GOLD,{tidy:!1}),rect(l,-8,46,2,2,INK)}),spanner=(d,a)=>part(d,l=>{line(l,3,51,-3,48+a,1,2),
rect(l,-5,46+a,3,2),rect(l,-5,50+a,3,1)},SILVER,{tidy:!1});add("fix",TOOLS,"Supervises the repair",{len:96,intro:{len:18,pose:goLeft(18,9).pose,bg:(d,f)=>{engine(d,ramp(f,0,14),0),
brings(d,ramp(f,0,17),9,l=>spanner(l,0),8)}},outro:{len:18,pose:goBack(18,9).pose,bg:(d,f)=>{engine(d,1-ramp(f,3,17),0),brings(d,1-ramp(f,0,17),9,l=>spanner(l,0),8)}},pose:f=>{const s=f%
16,h=s<8,pt=bump(f,52,58,76,84),P=part2(seek({},13,34),pt);return out0(f,9,{side:1,lean:0,a:[-2,h?-1:0]},{...P,lx:-1,ly:.6,eye:f>30&&f<34?"shut":"calm",say:pt>.6&&f%10<6?"yell":"",
tail:Math.round(wave(f,2)*2),hx:-1})},bg:(d,f)=>engine(d,1,f<48?0:f),fx:(d,f,P)=>{const s=f%16,a=s<8?-5*go(s,0,7):-5+5*go(s,8,15);spanner(d,a),(s===7||s===8)&&star(d,-5,44,1),P.a1<
-9&&lines(d,8,30,f)}});const TYPER=-6,deskAt=[TYPER,55],openLap=(d,k,f,glow,X=0,Y=0)=>X||Y?inFrame(X,Y,0,0,0,()=>openLap(d,k,f,glow)):part2Lap(d,k,f,glow),part2Lap=(d,k,f,glow)=>{part(
d,l=>rect(l,-14,54,17,2),GREY,{tidy:!1});const a=(1-k)*0+k*102*DEG,c=Math.cos(a),s=-Math.sin(a);if(part(d,l=>{for(let i=0;i<=12;i++)rect(l,-13+c*i*(k<.5,1),53+s*i,2,1)},["#3c3e4c",
"#5a5b67","#8a8c9c"],{tidy:!1}),glow)for(let i=2;i<12;i++)rect(d,-11+c*i,53+s*i,1,1,(f+i)%12<6?"#8fd6ff":"#5b9bec")},typing=(f,fast)=>({side:1,a:[-3,f%fast<fast/2?-1:0],b:[2,0],tail:f/
4}),dictate=fast=>({item:"laptop",at:deskAt,intro:{len:18,pose:f=>outLeft(f,ramp(f,0,11),8),bg:(d,f)=>openLap(d,ramp(f,8,17),0)},outro:{len:18,pose:f=>outLeft(f,1-ramp(f,6,17),8,{},
-1),bg:(d,f)=>openLap(d,1-ramp(f,0,9),0)}}),LINES=[[4,6],[14,5],[22,8],[40,7],[50,4],[58,8],[70,6],[80,5]],talks=(f,L=LINES)=>L.some(([a,n])=>f>=a&&f<a+n&&(f-a)%4<3);add("work",WRITING,
"Dictates",{len:96,...dictate(8),pose:f=>{const t=talks(f),g=bump(f,48,54,64,72);return out0(f,8,typing(f,8),{...part2(seek({},13,30+(f%12<6?0:1)),g),mouth:t?1.4:0,eye:f>30&&f<38?"\
shut":"calm",lx:f>30&&f<60?.8:-.6,ly:f>38&&f<60?-.6:0,hy:t?-1:0,tail:Math.round(wave(f,1)*2)})},bg:(d,f)=>openLap(d,1,f,1)}),add("rush",WRITING,"Dictates faster than anybody can ty\
pe",{len:48,...dictate(4),pose:f=>out0(f,8,{...typing(f,4),wide:1,sweat:f%12<9?f%12:null},{mouth:f%4<2?1.8:.9,hy:f%4<2?-1:0,eye:f>40?"shut":"open",lx:-1,ly:.5,b1:f%8<4?-3:0,b2:f%8<
4?0:-3,back:.3,tail:f%8<4?-2:2,sq:f%4<2?0:1,m:[0,{sweat:(f+5)%16<9?(f+5)%16:null},{}]}),bg:(d,f)=>openLap(d,1,f*2,1),fx:(d,f)=>{for(let i=0;i<3;i++){const t=ramp(f,i*13,i*13+21);if(t<=
0||t>=1)continue;const l=layer(),y=50-84*t+98*t*t,w=t>.3&&f%6<3?3:6;part(l,q=>rect(q,-8-17*t+(6-w)/2,y,w,7),["#d9cfae",PAPER,WHITE],{tidy:!1}),w>3&&rect(l,-7-17*t,y+2,4,1,"#8f8bb8");
const end=(34+(t<.3?51:57))*136;for(let n=0;n<end;n++)l[n]&&(d[n]=l[n])}}});const print=(d,x,y)=>row(d,x,y,REDS[1],[-1,0,3,1],[-2,-1],[0,-1],[2,-1]);add("scribe",WRITING,"Signs it,\
 with a paw",{len:48,item:"papers",at:[0,55],pose:f=>{const s=bump(f,6,14,17,26),ink=bump(f,28,34,36,44),P=part2(seek({},lerp2(2,16,0),52),s);return{...P,b1:P.b1-6*arc(ramp(f,6,14))*
(1-ramp(f,13,14)),lx:-1,ly:1,sq:f>=14&&f<17?1:0,hy:s>.9?1:0,eye:f>26&&f<30?"shut":"calm",say:f>18&&f<34?"smug":"",m:all3(i=>({gx:-1,happy:i===0&&f>16&&f<30}))}},bg:(d,f)=>{if(ITEMS.
papers(d,0,55),f<15)return;const t=ramp(f,24,44),l=layer();part(l,q=>rect(q,-7-20*t,51-4*arc(t),15,2),["#d9cfae",PAPER,WHITE],{tidy:!1}),print(l,0-20*t,52-4*arc(t)),lower(d,l,14*ramp(
f,32,44))}});const bellHit=(f,at2)=>at2.reduce((q,h)=>f>=h&&f<h+9?f-h:q,-1);add("call",CREW,"Rings for the staff",{len:72,item:"bell",at:[6,55],pose:f=>{const H2=[10,20,30],n=H2.map(
h=>bump(f,h-6,h,h+1,h+6)).reduce((a,b)=>Math.max(a,b)),k=bump(f,2,8,34,42);return{...part2(seek({},8,lerp2(38,45,n)),k),lx:f>44?.9:-1,ly:f>44?0:1,eye:f>58&&f<62?"shut":"calm",say:f>
46?"smug":"",m:all3(()=>({wide:n>.8,up:f>8&&f<40}))}},fx:(d,f)=>{const h=bellHit(f,[10,20,30]);if(ITEMS.bell(d,6+(h>0&&h<6?h%2?1:-1:0),55),h>=0)for(const[i,j]of[[-10,-8],[-12,-3],[
10,-9]])rect(d,6+i*(1+h*.06),46+j*(1+h*.1),2,1,"#ffe08a")}});const blackboard=(d,k,f)=>sunk(d,k,38,l=>{part(l,q=>{rect(q,-20,47,2,9),rect(q,3,47,2,9),rect(q,-23,24,31,24)},WOOD,{tidy:!1}),
rect(l,-21,26,27,20,"#2c5a4c"),rect(l,-21,26,27,1,"#1f4238");const w="#dff5e6",u=Math.round(16*go(f,104,116)),t=u?layer():l;if(f>8&&row(t,-16,36,w,[-2,0,3],[-3,1,5],[-2,2,3],[2,0],
[2,2]),f>24&&row(t,-8,37,w,[-3,0,4],[0,-1],[0,1]),f>46&&row(t,-3,35,w,[-3,1],[-2,0],[-1,1],[1,1],[2,0],[3,1],[-1,3,3],[-2,2],[2,2]),u)for(let y=26;y<46;y++)for(let x=-21;x<6;x++){const c=cell(
t,x,y+u);c&&raw(l,x,y,c)}}),CHALK=f=>{const k=go(f,18,25),q=go(f,40,47);return[lerp2(lerp2(-11,-6,k),2,q),37-(f>8&&f<98&&f%12<3?1:0)]};add("teach",CREW,"Explains the plan: fish, th\
en nap",{len:120,intro:{len:18,pose:goLeft(18,10).pose,bg:(d,f)=>blackboard(d,ramp(f,0,16),0)},outro:{len:18,pose:goBack(18,10).pose,bg:(d,f)=>blackboard(d,1-ramp(f,2,17),(f<1,0))},
pose:f=>{const p=bump(f,4,10,100,110),[tx,ty]=CHALK(f);return out0(f,10,{side:1,up:1},{...part2(seek({},tx+12,ty-2),p),mouth:talks(f%96)&&f<100?1.2:0,lx:f>60&&f<84?.5:-1,eye:f>66&&
f<70?"shut":"calm",tail:Math.round(wave(f,120/48*1)),m:[0,{up:1},{up:1,shut:f>72&&f<98}]})},bg:(d,f)=>blackboard(d,1,f),fx:(d,f,P)=>{if(P.a1>=-4)return;const[x,y]=hand(P),[tx,ty]=CHALK(
f),a=Math.atan2(ty-y,tx-x);part(d,l=>line(l,x+1,y,x+Math.cos(a)*13,y+Math.sin(a)*13,1,1),[WOOD[2]],{tidy:!1}),rect(d,x+Math.cos(a)*13,y+Math.sin(a)*13,1,1,"#dff5e6")}}),add("crew",
CREW,"Moves out with the whole staff",{len:96,fps:32,speed:1,pose:f=>walking(f,{eye:f%96>92?"shut":"slit",say:"smug"}),bg:(d,f)=>{[72,86].forEach((x,i)=>{mouse(d,x,55+((f+i*3)%12%6<
3?0:-1)*0,{...legs(f+i*5,12,1,2),tail:f/6+i})});const b=f%12%6<3?0:-1;ITEMS.pillow(d,72,45+b),ITEMS.fish(d,85,45+b)}}),add("thanks",CREW,"Cheese for everybody, with regards",{len:96,
item:"cheese",at:[2,55],intro:{len:20,pose:f=>setDown(f,0,19,[-12,68,77]),fx:d=>ITEMS.cheese(d,2,55)},outro:{len:20,pose:f=>setDown(19-f,0,19,[-12,68,77]),fx:()=>{}},back:"gone",pose:f=>{
const P=setDown(1,0,1,[-12,68,77]),e=f>14&&f<78;return{...P,dent:0,sq:0,eye:f>20&&f<60?"slit":"calm",say:"smug",lx:-.8,tail:Math.round(wave(f,2)),m:all3(i=>({arms:"in",happy:e&&f%8<
5,open:e&&f%8>4}))}},fx:(d,f)=>{const k=f<14?1:0,t=ramp(f,4,14);if(f<4)return ITEMS.cheese(d,2,55);const eat=1-ramp(f,20,78);[-12,68,77].forEach((x,i)=>{const[u,v]=[lerp2(2+(i-1)*4,
x+(i?-1:1),t),55-16*arc(t)],s=Math.round(5*eat);s>0&&part(d,l=>poly(l,[[u-s*.5-1,v-3],[u+s*.5+1,v-3-s*.6],[u+s*.5+1,v],[u-s*.5-1,v]]),CHEESE,{tidy:!1})})}}),add("wave",NEEDS,"Raise\
s one paw. One",{len:72,pose:f=>{const k=bump(f,4,14,54,66),s=k>.95?f%12<6?0:2:0;return{...breathe(f),...part2(seek({},9+s,25),k),lx:0,eye:f>30&&f<33?"shut":k>.5?"open":"calm",tail:Math.
round(wave(f,72/48)),hy:k>.5?-1:0,m:all3(i=>({arms:k>.8&&f%12<6==i%2>0?"up":0,happy:k>.8}))}}}),add("ask",NEEDS,"Has a question, and will wait",{len:96,pose:f=>{const k=bump(f,4,10,
82,92);return{...breathe(f),tilt:Math.round(2*k*(f%96<48?1:-1)*(Math.abs(f-48)<3?0:1)),eye:f%40>37?"shut":"open",lx:0,ly:0,hy:-Math.round(k),tail:Math.round(wave(f,2)*2),m:all3(i=>({
up:k>.5&&f%48>20}))}},fx:(d,f)=>says(d,2,12,"?",bump(f,6,12,82,90))});const sign=(d,x,y,k)=>{part(d,l=>{rect(l,x-9,y,2,14),rect(l,x+8,y,2,14)},WOOD,{tidy:!1}),part(d,l=>rect(l,x-13,
y-12,27,14),["#d9cfae",PAPER,WHITE],{tidy:!1}),word(d,x-6,y-8,"HEY!",REDS[1])};add("sign",NEEDS,"Has a sign held up",{len:96,intro:{len:22,pose:f=>({...setDown(f,0,14,[-17,1,68]),m:setDown(
f,0,14,[-17,1,68]).m}),fx:(d,f)=>sunk(d,ramp(f,12,21),46,l=>sign(l,-8,34))},pose:f=>{const P=setDown(1,0,1,[-17,1,68]),b=f%24<12?0:1;return{...P,dent:0,sq:0,m0y:-b,m1y:b-1,eye:f>60&&
f<64?"shut":"calm",lx:f>40?0:-1,a1:0,tail:Math.round(wave(f,2)),m:[{arms:"in",z:2},{arms:"in",z:2},{arms:f%12<6?"up":"out",open:1}]}},fx:(d,f)=>sign(d,-8,34+(f%24<12?0:-1))}),add("\
knock",NEEDS,"Taps on the glass with one claw",{len:72,pose:f=>{const k=bump(f,4,12,50,62),n=k>.95&&f%8<3?2:0;return{...part2(seek({},8-n,30),k),hx:-2*k,fx:0,lx:0,eye:f>38&&f<41?"s\
hut":"open",say:f>44&&f<58?"puh":"",tail:Math.round(wave(f,72/48)*2),m:all3(()=>({up:k>.5}))}},fx:(d,f)=>{if(f>13&&f<50&&f%8<4){const m=f%8;for(const[i,j]of[[-5,-5],[-7,0],[-5,5]])
rect(d,5+i-m,30+j,2,1,"#ffe08a")}}});const FLAGS=["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"];add("party",DONE,"Allows a party",{len:96,pose:f=>{const h=i=>Math.round(5*Math.
abs(Math.sin((f+i*5)/12*Math.PI))),P=setDown(1,0,1,[-6,6,70]),b=f%24<12;return{...P,dent:0,sq:f%12<3?1:0,m0y:-h(0),m1y:-h(1),m2y:-h(2),eye:f>50&&f<84?"happy":"calm",say:f>50&&f<84?
"smile":"",tilt:b?1:-1,tail:b?2:-2,b1:b?-2:0,b2:b?0:-2,m:all3(i=>({arms:"up",happy:1,lean:b?1:-1}))}},intro:{len:20,pose:f=>setDown(f,0,19,[-6,6,70])},fx:(d,f)=>{confetti(d,f,0,26,
6),confetti(d,f,72,22,30),confetti(d,f,6,18,54),confetti(d,f,66,28,74)}}),add("dance",DONE,"Is danced up and down",{len:96,pose:f=>{const s=f%24<12?1:-1,h=Math.abs(Math.sin(f/12*Math.
PI));return{cy:-Math.round(4*h),m0y:0,dx:Math.round(3*Math.sin(f/24*TAU)),by:-Math.round(3*Math.abs(Math.sin((f-2)/12*Math.PI))),tilt:s,ch:h<.3?1:0,eye:f%48<24?"calm":"happy",tail:-2*
s,lift:.6,m:all3(i=>({arms:"up",happy:1,lean:s,a:[0,s>0?-1:0],b:[0,s>0?0:-1]}))}},fx:(d,f)=>notes(d,f,-8,32,2)});const cupOn=(d,P)=>{const x=SLOT[0]+Math.round(P.m0x),y=47+Math.round(
P.m0y);part(d,q=>{rect(q,x-3,y-9,7,5),rect(q,x-5,y-8,11,2),rect(q,x-1,y-4,3,2),rect(q,x-3,y-2,7,2)},GOLD,{tidy:!1}),rect(d,x-2,y-8,1,3,WHITE)};add("proud",DONE,"Takes all of the cr\
edit",{len:96,pose:f=>{const{one,...p}=as0(upDown(f,2,20,74,92)),on=f>=20&&f<74;return{...p,...twoLeft(bump(f,0,6,90,95)),hy:on?-1:0,eye:f>16&&f<82?"slit":"calm",say:f>16&&f<82?"sm\
ug":"",lx:0,tail:Math.round(wave(f,1)),m:[{...one,...on&&{side:0,arms:"up",happy:1,z:2}},{shut:f>40&&f<44},{up:f>24&&f<70}]}},bg:(d,f,P)=>{P.m[0].z!==2&&cupOn(d,P)},fx:(d,f,P)=>{P.
m[0].z===2&&cupOn(d,P),f>26&&f<66&&twinkle(d,f,[[8,22,0],[50,12,16],[64,30,32]])}}),add("blame",FAILED,"Looks at whoever did it. It was the middle one",{len:96,pose:f=>{const k=bump(
f,8,16,78,90),t=f>26&&f<78;return{hy:2*k,hx:1*k,fx:1*k,fy:k,lx:lerp2(-.3,.8,k),ly:k>.5?1:0,eye:f>50&&f<53?"shut":k>.3?"slit":"calm",...part2(seek({hy:0},22,47),0),tail:f%12<6?1:-1,
m:[{gx:t?1:0,arms:0,side:0},{up:t&&f<56,sweat:t&&f%14<9?f%14:null,happy:f>=56&&t},{gx:t?-1:0}]}}}),add("flop",FAILED,"Lies down even further",{len:72,once:1,pose:f=>{const k=go(f,6,
22),e=go(f,58,71),n=k*(1-e),h=f>20&&f<26?1:0;return{nap:n,cy:Math.round(3*h+1*n),sq:2*h,hy:Math.round(2*n*(f<58?1:0)),eye:n>.4?f>34&&f<44?"sad":"shut":"sad",say:"wave",back:n,a1:-14*
n,b1:8*n,a2:0,b2:0,m0q:2*h+n*.6,m1q:2*h+n*.6,m2q:2*h+n*.6,m:all3(()=>({up:f>26&&f<60}))}},fx:(d,f)=>dust(d,f-20,38,22)}),add("dizzy",FAILED,"Is carried in circles",{len:48,pose:f=>{
const a=f/48*TAU;return{dx:Math.round(4*Math.sin(a*2)),hx:Math.round(2*Math.cos(a*2)),hy:Math.round(Math.sin(a*2)),tilt:Math.round(1.6*Math.sin(a*2)),eye:"x",say:"wave",tail:2*Math.
sin(a*2),m:all3(i=>({...legs(f+i*2,6,1,2),side:Math.cos(a*2)>0?-1:1,shut:1}))}},fx:(d,f,P)=>{const[x,y]=crown(P);stars3(d,f,x,y-6,11)}}),add("sulk",FAILED,"Has a word with the wall",
{len:96,pose:f=>{const k=bump(f,4,14,82,92);return{hx:0,fx:6*k,fy:k,lx:1,eye:k>.5?"shut":"calm",back:.8*k,tail:f%10<5?1.5:-1.5,say:k>.5?"chew":"",hy:Math.round(k),sq:0,m:all3(i=>({
gx:(k>.5,0),arms:f>34&&f<70&&i===1?"out":0,up:i!==1&&k>.5}))}},fx:(d,f)=>{if(bump(f,14,20,78,86)>.5){const m=f%16<8?0:1;art(d,8,14+m,["#.#.#",".#.#.","#.#.#"],{"#":"#8f8bab"})}}});
const rainy=(d,f,k,x=29)=>{if(grow(d,k,x,2,l=>part(l,q=>{for(const[i,j,r]of[[-9,2,5],[-3,-1,6.4],[5,0,6],[10,3,4.4],[0,4,9]])ell(q,x+i,2+j,r,r*.7)},["#4d5274","#6d749c","#97a0c6"])),
k>.9)for(let i=0;i<9;i++){const p=(f*2+i*13)%26,u=x-12+i*3;10+p<28&&rect(d,u,10+p,1,3,"#7cc7ff")}};add("rain",FAILED,"Gets rained on, and only here",{len:96,pose:f=>({hy:1,eye:f%48>
40?"shut":"calm",back:.8,say:"wave",lx:0,ly:f>40&&f<60?-1:0,tail:0,sq:1,m:all3(i=>({happy:1,up:0}))}),fx:(d,f,P)=>{rainy(d,f,Math.min(1,Math.min(f,95-f)/8+.02));const[x,y]=crown(P);
for(let i=0;i<5;i++){const p=(f+i*5)%12;p<5&&rect(d,x-10+i*5+(p>2?i%2?1:-1:0),y+1-p,1,1,"#cfeaff")}}}),add("snore",ASLEEP,"Snores, and they go up and down with it",{len:96,pose:f=>{
const s=f%48,i=go(s,0,20)*(1-go(s,26,40));return{...NAP,hy:1-Math.round(i),puff:2*i,ch:s>26&&s<40?2:i,say:s>26&&s<40?"puh":"",cy:1+Math.round(i),a2:3,m0q:1.4*i,m1q:1.4*i,m2q:1.4*i,
dx:0,tail:Math.round(i),m:all3(k=>({shut:1}))}},fx:(d,f,P)=>{const s=f%48,k=s<26?go(s,2,24):s<30?1:0,[u,v]=crown(P),nx=u-1,ny=v+11;if(k>.1){const r=1+4.4*k,x=nx-r*.8,y=ny+r*.3;part(
d,l=>ell(l,x,y,r,r),["#8fbfe0","#d6efff",WHITE],{ink:"#6f9cc6",tidy:!1})}else if(s>=30&&s<34)for(const[i,j]of[[-3,-3],[3,-4],[-5,1],[3,3]])rect(d,nx-4+i*(s-28)*.5,ny+2+j*(s-28)*.5,
1,1,"#d6efff");s>30&&zz(d,s-30,10,26)}}),add("wake",WAKING,"Opens one eye. Regrets it",{len:56,once:1,pose:f=>{const k=1-go(f,26,46);return{...part2(NAP,k),cy:Math.round(k),eye:f<10?
"shut":f<18?"slit":f<26?"shut":f<40?"slit":"calm",hy:f>16&&f<28?1:0,say:f>18&&f<30?"wave":"",m:all3(i=>({shut:f<20+i*5,wide:i===0&&f>20&&f<34}))}}}),add("stretch",WAKING,"Stretches\
, as far as the cushion goes",{len:72,once:1,pose:f=>{const s=bump(f,8,22,40,54);return{lean:0,...part2({...seek({hx:-1,hy:5},4,47)},s),hx:-2*s,hy:Math.round(4*s),a2:6*s,lift:1.6*s,
tail:f>22&&f<40&&f%4<2?1:0,mouth:3*bump(f,24,30,38,44),eye:s>.4?"shut":f<8?"slit":"calm",back:.8*s,puff:s,m:all3(i=>({shut:f>28+i*3&&f<40+i*3,open:f>28+i*3&&f<40+i*3,arms:f>28+i*3&&
f<40+i*3?"out":0}))}}});const CLICK="You click",AGAIN="You keep clicking",LIFTED="You pick it up",MOVING="Getting around",BRINGS="Bringing you things",EATING="Eating",HUNGRY="Hungr\
y",CARE="Looking after him",OTHERS="With the others",WINTER="In winter";add("hearts",CLICK,"Purrs, and hopes nobody heard",{len:48,once:1,pose:f=>{const k=bump(f,2,8,38,46);return{
hy:Math.round(k),tilt:k>.5?-1:0,eye:k>.5?"happy":"calm",say:k>.5?"smile":"",tail:Math.round(3*Math.sin(f/6)),lift:.8*k,dx:k>.8&&f%4<2?1:0,m:all3(()=>({happy:k>.5}))}},fx:(d,f)=>{hearts(
d,f,14,22,3),purr(d,f,50,16)}}),add("butt",CLICK,"Bumps your pointer with that big head",{len:40,once:1,pose:f=>{const b=bump(f,6,12,14,22),a=bump(f,0,5,6,10);return{hx:-5*b+2*a,hy:-1*
a,tilt:Math.round(-2*b),eye:b>.3||f>12&&f<30?"happy":"calm",say:f>10&&f<34?"smile":"",back:.5*b,tail:2*b,m:all3(()=>({up:f>6&&f<26}))}},fx:(d,f)=>{hearts(d,f,8,24,2,12),f>11&&f<16&&
star(d,10,28,2)}});const arrowAt=(d,x,y)=>inked(d,x,y,["#","##","###","####","#####","######","#######","####","#.##","...##","...##"],{"#":WHITE});add("enough",AGAIN,"Puts a paw o\
n it. Enough",{len:64,once:1,pose:f=>{const u=bump(f,4,10,12,16),k=bump(f,4,10,48,58),y=f<12?24:lerp2(24,47,go(f,12,16));return{...part2(seek({},8,y),k),eye:f>24&&f<28?"shut":f>14?
"slit":"mad",lx:-1,ly:1,say:f>18?"smug":"",sq:f>15&&f<19?1:0,back:.5*u,tail:f%10<5?2:-2,m:all3(()=>({wide:f>14&&f<40}))}},fx:(d,f)=>{f>15&&f<20&&dust(d,f-15,8,6)}}),add("puffed",AGAIN,
"Is twice the size, all of a sudden",{len:56,once:1,pose:f=>{const k=bump(f,4,8,34,48),s=k>.8&&f%4<2?1:0;return{puff:3*k,ch:2*k,lift:2*k,tail:s,back:k,hy:-Math.round(k),dx:s,eye:k>
.4?"mad":f>46?"slit":"calm",say:k>.5?"yell":"",lx:0,m:all3(()=>({wide:k>.4,sweat:k>.5&&f%16<9?f%16:null}))}},fx:(d,f)=>{if(f>6&&f<34){const m=f%6<3?0:1;for(const[x,y]of[[36,13],[43,
11],[50,13],[57,18]])line(d,x,y,x+(x-44)*.3,y-4-m,INK2)}}});const dangling=(f,l,o)=>{const own2=!!suitOf(o)?.tail,tail=1.5*l,kick=(i,q)=>Math.round(1.4*Math.sin((f/12+i*.37+q*.5)*TAU));
return{by:0,cy:-3,dy:-6,puff:2.4,hy:3,ch:1.4,eye:"calm",lx:-.3,ly:1,back:.5,a1:-1,b1:5,a2:1,b2:5,tail,m0y:-2,m1y:-2,m2y:own2?-2:-1,m0x:1+Math.round(l*.7),m1x:1+Math.round(l*.7),m2x:own2?
1+Math.round(l*.7):10+Math.round(tail*1.1),noshadow:1,m:all3(i=>({arms:i===2&&!own2?"hold":"up",wide:i===2,up:i===1,z:i===2&&!own2?2:0,a:[Math.round(l),kick(i,0)>0?1:0],b:[Math.round(
l),kick(i,1)>0?1:0]}))}};add("drag",LIFTED,"Is lifted, and holds on to the cushion",{len:48,pose:(f,o)=>({...dangling(f,Math.sin((f-4)/24*TAU),o),eye:f>30&&f<34?"shut":"calm"})}),add(
"shaken",LIFTED,"Is being shaken. Has seen better service",{len:24,pose:(f,o)=>{const s=Math.sin(f/6*TAU),l=Math.sin((f-1.5)/6*TAU),P=dangling(f,2.4*l,o);return{...P,hx:2*s,fx:2*l,
ch:2+s,eye:"x",say:"wave",m:P.m.map(m=>({...m,wide:1,up:0}))}}}),add("fall",LIFTED,"Falls, in the same position as always",{len:24,pose:f=>{const s=f%6<3?0:1;return{cy:3,by:-1-s,hy:-1,
back:-.8,ch:-1,lift:1.9,tail:s*2,eye:f>16&&f<19?"shut":"calm",say:"chew",a1:-1,b1:4+s,a2:1,b2:4+s,noshadow:1,m0y:-3,m2y:-3,m0x:-15,m2x:15,m1y:1,m:[{arms:"out",wide:1,open:1,z:2,b:[
0,-s]},{arms:"up",wide:1,open:1,a:[0,s]},{arms:"out",wide:1,open:1,z:2,a:[0,-s]}]}},fx:(d,f)=>{for(let i=0;i<4;i++){const p=(f*3+i*11)%44;rect(d,[-2,79,14,62][i],46-p,1,5,"#cfc8ff8\
8")}}}),add("land",LIFTED,"Lands. Softly, for one of them",{len:40,once:1,pose:f=>{const h=clamp((22-f)/8,0,1)*4,u=f<22?0:bump(f,22,25,25,29);return{cy:Math.round(h)-Math.round(2*u),
by:0,sq:Math.round(h*.8),ch:h>1.5?2:0,dent:h>2?1:0,eye:f<14||f>30&&f<33?"shut":f<26?"open":"calm",lift:0,m0q:h,m1q:h,m2q:h,m0y:-Math.round(2*u),m1y:-Math.round(2*u),m2y:-Math.round(
2*u),m:all3(i=>({up:f>24,shut:f>32+i&&f<35+i}))}},fx:(d,f)=>dust(d,f,38,22)}),add("woozy",LIFTED,"Everything still turns, the staff included",{len:64,once:1,pose:f=>{const k=1-go(f,
40,58),a=f/16*TAU;return{dx:Math.round(3*k*Math.sin(a/2)),hx:Math.round(2*k*Math.cos(a)),hy:Math.round(k*Math.sin(a)),tilt:Math.round(1.4*k*Math.sin(a/2)),eye:k>.5?"x":f<60?"slit":
"calm",say:k>.5?"wave":"",tail:3*k*Math.sin(a),m:all3(i=>k>.4?{...legs(f+i*3,8,1,2),side:Math.sin(a/2+i)>0?1:-1,shut:1}:{shut:f<56&&i===1})}},fx:(d,f,P)=>{if(f<46){const[x,y]=crown(
P);stars3(d,f,x,y-5,11)}}}),add("sneak",MOVING,"Is carried on tiptoe",{len:96,speed:.5,pose:f=>{const st=f%16;return{cy:0,hy:2+((st<8?1:0)&&st>2?1:0),sq:0,by:0,back:.5,eye:f%48>44?
"shut":"slit",lx:f%48<24?-1:.8,say:"chew",lift:1.2,tail:Math.round(wave(f,2)*2),m:all3(i=>({side:1,a:stepped(f+i*5,16,.5,4,-1),b:stepped(f+8+i*5,16,.5,4,1),tail:0})),m0y:0}}}),add(
"flee",MOVING,"For once, nobody has to be told",{len:24,fps:32,speed:3.4,pose:f=>{const b=f%6<3?-1:0,l=(f+2)%6<3?-2:0;return{cy:b,by:l<b?-1:0,back:1,ch:b?0:1,lift:1.1,tail:f%6<3?-2:
2,eye:"wide",say:"yell",lx:1,a1:f%6<3?-3:0,a2:1,m:all3(i=>({...legs(f+i*2,6,3.4,3),wide:1,sweat:(f+i*4)%12<9?(f+i*4)%12:null})),m0y:b,m1y:b,m2y:b}},fx:(d,f)=>{for(const o of[0,4,8]){
const k=(f+o)%12,r=2.3-k*.24;k<8&&r>.5&&ell(d,60+k*2.6,54-k*.6,r,r,DUSTY)}}}),add("float",MOVING,"Is rowed across, no need to get wet",{len:48,speed:.6,hidden:1,pose:f=>{const b=Math.
round(wave(f,1)),r=Math.sin(f/24*TAU);return{cy:1+b,by:0,eye:f>36&&f<40?"shut":"calm",lift:1.5,tail:Math.round(2*wave(f,1)),noshadow:1,hy:0,m0y:1+b-2,m1y:1+b-2,m2y:1+b-2,m:all3(i=>({
side:1,a:[-2+2*r,r>0?0:1],b:[2+2*r,r>0?1:0],tail:f/4}))}}}),add("roof",MOVING,"Surveys everything below. Finds it lacking",{len:96,pose:f=>{const k=bump(f,0,8,86,95),p=f>40&&f<74&&
f%10<5?1:0;return{...breathe(f),hy:2,hx:-1,fy:1,fx:-1,lx:f<48?-1:.5,ly:1,eye:f>78&&f<82?"shut":"slit",a2:0,b2:4*k,tail:Math.round(2*wave(f,1)),say:f>50&&f<74?"smug":"",m:all3(i=>({
gx:f<48?-1:1,wide:i===0&&f>20&&f<40}))}}}),add("peek",MOVING,"Has a mouse look first",{len:96,pose:f=>{const m=bump(f,4,14,40,50),k=bump(f,24,36,74,86),a=m>0&&m<1;return{hx:lerp2(3,
-5,k),hy:k>.5?1:0,lx:k>.8?f%24<12?-1:.4:-.3,eye:k>.5?"slit":"calm",m0x:-20*m,...twoLeft(m>0?Math.min(1,m*2):0),m:[{...a?{...legs(f,6,1.5,2),side:f<24?1:-1}:m?{side:1,up:1,shut:f>22&&
f<25}:{},z:m?2:0},{},{}]}}}),add("leap",OTHERS,"Is told that this is the way down",{len:28,once:1,pose:f=>{const c=bump(f,0,6,7,10),t=ramp(f,9,27),u=f>9?arc(Math.min(.62,t*.62)):0,
y=f>9?-18*u+9*ease(ramp(f,18,27)):0;return{cy:2*c,sq:2*c,dy:y,by:f>11?-Math.round(6*go(f,11,24)):0,eye:f<9?"calm":"open",lx:-1,ly:1,lift:1.8*go(f,10,18),back:f>14?-.7:0,m0q:2*c,m1q:2*
c,m2q:2*c,noshadow:f>10?1:0,m:all3(()=>({up:0,wide:1,arms:f>9?"up":0}))}},fx:(d,f)=>dust(d,f-10,38,20)});const given=o=>o?.item&&ITEMS[o.item]?o.item:"gift",GX=6,grips=(d,o,x,y)=>{
const id=given(o);hold(d,id,x,y)},gripAt={},gripX=id=>id==="dot"?12:gripAt[id+MIRROR]??=(()=>{const p=holdOf(id);let x=Math.round(14-(/ (plug|can)$/.test(id)?3:p.w*.42));const gap=()=>Math.
min(...p.px.flatMap((c,i)=>c?[Math.hypot(x+i%p.w-p.x-14,Math.floor(i/p.w)-p.y)]:[]));for(;x<14&&gap()>4;)x++;return x})(),carryAt=(P,o)=>[gripX(given(o))+P.dx,(o.item==="dot"?37:35)+
P.cy+P.by];add("carry",BRINGS,"Brings you something, first class",{len:96,fps:32,speed:1,pose:f=>{const P=walking(f);return{...P,...reach(13,38+P.cy+P.by,P),eye:f>88&&f<92?"shut":"\
calm"}},held:(d,f,P,o)=>{ITEMS[o.item]&&grips(d,o,...carryAt(P,o))}}),add("give",BRINGS,"Lets it drop. That was the delivery",{len:40,once:1,pose:f=>{const k=1-go(f,24,36),g=go(f,4,
16);return{...part2(seek({},lerp2(13,GX,g),38+6*g),k),lx:-1,ly:g>.5?1:0,hy:Math.round(g*k),eye:f>28&&f<31?"shut":"calm",say:f>20?"smug":"",m:all3(()=>({up:f>16&&f<30}))}},held:(d,f,P,o)=>{
const h=holdOf(given(o)),g=go(f,4,16),t=ramp(f,16,22),x=lerp2(gripX(given(o)),GX-13+gripX(given(o)),g),y=lerp2(35,42,g);f<16?hold(d,given(o),x,y):hold(d,given(o),lerp2(x,x,t),Math.
min(55-h.h+1+h.y,lerp2(y,55-h.h+1+h.y,t*t)))}}),add("take",BRINGS,"Accepts it",{len:40,once:1,pose:f=>{const g=f<14?go(f,0,13):1,u=go(f,16,32),y=47;return{...part2(seek({},lerp2(GX,
13,u),lerp2(47,38,u)),g),lx:-1,ly:1-u,hy:Math.round(g*(1-u)),eye:f>34?"slit":"calm",say:f>30?"smug":"",m:all3(()=>({up:f>14}))}},held:(d,f,P,o)=>{const u=go(f,16,32),h=holdOf(given(
o)),y0=55-h.h+1+h.y;hold(d,given(o),lerp2(GX-13,0,u)+gripX(given(o)),lerp2(y0,35,u))}}),add("coin",BRINGS,"Finds a coin under the belly, of course",{len:88,once:1,pose:f=>{const i=go(
f,4,12),o=go(f,22,34),e=1-go(f,66,80),P={hx:-1*i*(1-o),sq:f>10&&f<26?1:0},x=lerp2(27,4,o),y=lerp2(43,30,o);return{...P,...part2(seek(P,x,y),i*e),tilt:f>6&&f<26?-1:0,eye:f>8&&f<24?"\
shut":f>36&&f<62?"slit":"calm",say:f>36&&f<70?"smug":"",lx:-1,m:all3(()=>({wide:f>32&&f<62,up:f>8&&f<=32}))}},mid:(d,f,P)=>{if(f>14&&f<28){const[x,y]=hand(P);ITEMS.coin(d,x,y+3)}},
held:(d,f,P)=>{if(f>=28&&f<70){const[x,y]=hand(P);ITEMS.coin(d,x-1,y-1)}else if(f>=70){const t=ramp(f,70,78),[x0,y0]=[3,29];ITEMS.coin(d,x0,Math.min(55,lerp2(y0,55,t*t)))}},fx:(d,f)=>{
f>34&&f<64&&twinkle(d,f+6,[[-2,18,0],[10,22,20]])}});const BITES=[20,34,48],eaten=f=>BITES.reduce((n,b)=>n-(f>=b+2?1/3:0),1),toMouth=f=>BITES.map(b=>bump(f,b-7,b,b+2,b+8)).reduce((a,b)=>Math.
max(a,b)),eats=(id,name,more={})=>add(id,EATING,name,{len:76,once:1,item:"fish",at:[6,55],air:[3,47],back:"gone",pose:(f,o)=>{const g=o?.inHand||o?.lying?go(f,0,10):1,n=toMouth(f),
L=eaten(f),P={hx:-1*n},k=g*(1-go(f,54,64)),w=holdOf(o?.as||A[id].item).w,x=lerp2(lerp2(6,3,go(f,2,12)),27-L*w,n),y=lerp2(lerp2(50,44,g),35.6,n);return{...P,show:1,...part2(seek(P,x,
y),k),mouth:n>.55&&n<.98&&BITES.some(b=>f<b&&f>b-6)?2.4:0,say:BITES.some(b=>f>=b+1&&f<b+11)&&f%4<2?"chew":f>62?"lick":"",eye:BITES.some(b=>f>=b&&f<b+7)?"happy":f>64?"slit":"calm",lx:-1,
ch:BITES.some(b=>f>=b+1&&f<b+11)&&f%4<2?1:0,m:all3(i=>({up:f<60,happy:f>=62})),...more.pose?.(f)||{}}},held:(d,f,P,o)=>{const L=eaten(f),id2=o.as||A[id].item;if(L<=.01)return;const[
x,y]=hand(P),h=holdOf(id2),g=o.inHand||o.lying?go(f,0,10):1,n=toMouth(f),by=Math.min(55,lerp2(55,y+3,g));bitten(d,id2,lerp2(x+lerp2(-3,h.w/2,go(f,2,12)),28-h.w/2+(1-L)*h.w,n),by,L+
(L<1?.06:0))},fx:(d,f,P)=>{for(const b of BITES){const k=f-b-2;if(k>=0&&k<7)for(const[i,j]of[[-2,.4],[1,.2],[-1,-.3]])rect(d,27+i*k*.7,40+j*k*2+k*k*.24,1,1,more.c||"#8be0de")}more.
fx?.(d,f,P)},...more.def});eats("eat","Eats a fish, in three sighs"),eats("eat-shrimp","Has a shrimp, tail and all",{c:"#ffc3a0",def:{item:"shrimp"}}),add("eat-tin",EATING,"Knows t\
hat sound",{len:88,once:1,item:"tin",at:[4,55],back:"gone",pose:f=>{const o=bump(f,0,6,10,14),e=f>26&&f<74,l=e&&f%12<6;return{...part2(seek({},5,46),o),hx:e?-3:0,hy:e?4+(l?1:0):0,fx:e?
-3:-1,fy:e?1:0,lx:-1,ly:1,eye:e?f%24<18?"happy":"open":f<26?"open":"slit",say:e?l?"lick":"chew":f>74?"lick":"",back:e?.3:0,tail:e?Math.round(3*Math.sin(f/4)):0,lift:e?1:0,m:all3(i=>({
gx:-1,up:f<26,happy:f>76}))}},fx:(d,f)=>{const k=f<80?0:ramp(f,80,87),l=layer();if(ITEMS.tin(l,4,55),f<12?(ell(l,4,49,4.6,1,SILVER[2]),rect(l,5,48,2,1,SILVER[0])):f>50&&ell(l,4,48.6,
4.6,1,SILVER[0]),lower(d,l,12*k),f>=9&&f<24){const t=ramp(f,9,24),x=4-22*t,y=48-24*arc(t)+14*t*t;y<56&&part(d,q=>rect(q,x-3,y,7,f%4<2?1:2),SILVER,{tidy:!1})}f>12&&f<40&&steam(d,f,4,
44,2,5)}}),add("eat-cheese",EATING,"Has the cheese tasted first. And after",{len:88,once:1,item:"cheese",at:[3,55],back:"gone",pose:f=>{const t=f<14?lerp2(24,13,ramp(f,2,12)):f<70?
13:lerp2(13,24,ramp(f,72,84)),mv=f>2&&f<12||f>72&&f<84,e=f>14&&f<66;return{...twoLeft(bump(f,2,8,78,86)),m0x:t-24,lx:-1,ly:1,fx:-1,eye:f>30&&f<34?"shut":"calm",say:f>40&&f<60?"puh":
f>66?"lick":"",mouth:0,tail:Math.round(wave(f,2)),m:[{...mv?{...legs(f,6,1.2,2),side:f<14?1:-1}:e?{side:1,lean:0,a:[-2,f%6<3?-1:0]}:f>=66?{happy:1}:{},z:f>2&&f<84?2:0},{up:1},{up:1}]}},
fx:(d,f)=>{const L=f<18?1:1-Math.ceil((f-18)/11)/4;if(L>.05&&bitten(d,"cheese",3,55,L),f>18&&f<62&&f%11<5)for(const i of[0,1,2])rect(d,9-i*2-f%11,50-i-f%11+(f%11)**2*.3,1,1,CHEESE[2])}}),
add("eat-chicken",EATING,"Takes a leg. The rest is for the staff",{len:124,once:1,item:"chicken",at:[2,55],back:"gone",pose:f=>{const tug=f>8&&f<22?1:0,n=Math.max(bump(f,30,37,39,46),
bump(f,46,53,55,62)),off=go(f,22,28),P={hx:-1*n-tug,back:tug?-.3:0},end=go(f,72,80),chew=f>39&&f<46||f>55&&f<70,x=lerp2(lerp2(6,8,off),15,n)+(tug&&f%4<2?1:0),y=lerp2(lerp2(50,45,off),
38,n);return{...P,show:1,...part2(seek(P,lerp2(x,4,end),lerp2(y,48,end)),go(f,0,8)*(1-go(f,82,92))),mouth:n>.5&&!chew?2.4:0,say:chew&&f%4<2?"chew":f>90&&f<112?"lick":"",ch:chew&&f%
4<2?1:0,eye:tug?"shut":chew?"happy":f>92?"slit":"calm",lx:-1,tail:Math.round(2*wave(f,3)),m:all3(()=>({gx:-1,up:f<60,happy:f>96}))}},bg:(d,f)=>{if(f<92)return ITEMS.chicken(d,2,55,
f<22?2:1);const x=f<100?2:lerp2(2,-48,ramp(f,100,123)),up=Math.round(9*go(f,92,98)),w=f<100?{}:legs(f,6,1.6,2);climb(d,x,9,(l,u)=>{mouse(l,u,64-up,{...w,arms:"up",happy:1}),ITEMS.chicken(
l,u,55-up+(f>100&&f%6<3?1:0),1),f>=80&&ITEMS.bone(l,u+1,47-up)})},held:(d,f,P)=>{if(f<22||f>=80)return;const[x,y]=hand(P),L=f<39?1:f<55?.72:.5;bitten(d,"leg",x+6,y-1,L)},fx:(d,f)=>{
f>=80&&f<92&&ITEMS.bone(d,3,47),f>21&&f<27&&star(d,6,48,2);for(const b of[39,55]){const k=f-b;if(k>=0&&k<7)for(const[i,j]of[[-2,.4],[1,.2],[-1,-.3]])rect(d,24+i*k*.7,40+j*k*2+k*k*.24,
1,1,ROAST[2])}}});const THROWN=[20,40,60];add("eat-meatballs",EATING,"Has them thrown in, and does not move",{len:108,once:1,item:"meatballs",at:[-2,55],back:"gone",pose:f=>{const t=f<
14?lerp2(24,13,ramp(f,2,12)):f<90?13:lerp2(13,24,ramp(f,92,104)),mv=f>2&&f<12||f>92&&f<104,thr=THROWN.some(a=>f>=a-8&&f<a+5),c=THROWN.slice(0,2).some(a=>f>a+13&&f<a+21)||f>90&&f<98,
open=Math.max(...THROWN.slice(0,2).map(a=>bump(f,a+2,a+8,a+12,a+14)),bump(f,82,86,88,91)),nose=f>73&&f<87;return{...twoLeft(bump(f,2,8,98,106)),m0x:t-24,lx:nose?0:-1,ly:nose?1:0,mouth:3*
open,hy:-Math.round(open),say:c&&f%4<2?"chew":f>98?"smug":"",ch:c&&f%4<2?1:0,eye:nose?"open":c?"happy":f>60&&f<73?"shut":"calm",tail:Math.round(2*wave(f,3)),m:[{...mv?{...legs(f,6,
1.2,2),side:f<14?1:-1}:{arms:thr?"up":0,up:1,wide:nose,happy:f>=88},z:f>2&&f<104?2:0},{up:1},{up:1,happy:f>90}]}},bg:(d,f)=>{const l=layer();ITEMS.meatballs(l,-2,55,3-THROWN.filter(
a=>f>=a-8).length),lower(d,l,12*ramp(f,94,106))},fx:(d,f,P)=>{THROWN.forEach((a,i)=>{if(f<a-8)return;const[hx,hy]=headAt(P),m=[hx-1,hy-4+9],n=[hx-1,hy-4-1],from=[[-2,51],[2,54],[-6,
54]][i],go1=ramp(f,a-8,a-2),t=ramp(f,a,a+12),to=i<2?[m[0],m[1]+1]:n;if(i<2&&t>=1)return;let[x,y]=t<=0?vault(f,a-8,a-2,from,[13,45],4):[lerp2(13,to[0],t),lerp2(45,to[1],t)-26*arc(t)];
if(i===2&&t>=1){const u=ramp(f,82,89);if(u>=1)return;y=lerp2(n[1],m[1]+1,u*u)-7*arc(u),x=n[0]}ITEMS.ball(d,Math.round(x),Math.round(y))})}});const CREAMY=f=>Math.max(bump(f,0,7,11,
18),bump(f,28,35,39,46)),LICKS=f=>bump(f,11,18,26,30)+bump(f,39,46,54,60);add("eat-cream",EATING,"Dips a paw in, and then the face",{len:116,once:1,item:"cream",at:[9,55],back:"gon\
e",pose:f=>{const l=LICKS(f),k=Math.max(CREAMY(f),clamp(l)),e=bump(f,60,67,78,84);return{...{hx:Math.round(-9*e),hy:Math.round(10*e)},show:1,...part2(seek({},lerp2(11,21,clamp(l)),
lerp2(43,41,clamp(l))),k),fx:-e,lx:f>84?0:-1,ly:f>84?1:.6,eye:e>.5?"shut":l>.7?"happy":f>84&&f<100?"open":f>100?"slit":"calm",say:l>.7&&f%6<3||f>92&&f<108&&f%8<5?"lick":f>108?"smug":
"",lift:e,tail:Math.round(2*wave(f,3)+2*e),m:all3(()=>({gx:-1,up:f<60,happy:f>84&&f<108}))}},bg:(d,f)=>{const l=layer();ITEMS.cream(l,9,55,f<9?1:f<37?.7:f<66?.4:lerp2(.4,0,ramp(f,66,
78))),lower(d,l,16*ramp(f,104,115))},fx:(d,f,P)=>{if(f>=9&&f<25||f>=37&&f<53){const[x,y]=hand(P);part(d,l=>{ell(l,x-2,y-2,2.6,1.8)},BERRY,{tidy:!1}),f<25&&part(d,l=>ell(l,x-3,y-5,1.7,
1.7),REDS,{tidy:!1})}},onHead:(d,x,y,f)=>{const n=f<74?0:f<96?3:f<101?2:f<106?1:0;n>0&&part(d,l=>ell(l,x,y+2,2,1.5),BERRY,{tidy:!1}),n>1&&part(d,l=>{ell(l,x-3,y+6.4,3.4,1.7),n>2&&ell(
l,x+3,y+6.4,3.4,1.7)},BERRY,{tidy:!1})}}),add("hungry",HUNGRY,"Looks into the bowl. Looks at you",{len:96,item:"empty",at:[4,55],pose:f=>{const you=f>48;return{...breathe(f),hx:you?
0:-2,hy:you?0:3,fx:you?0:-3,lx:you?0:-1,ly:you?0:1,eye:f%48>44?"shut":you?"sad":"calm",say:f>70&&f<88?"puh":"",tail:Math.round(wave(f,1)),m:all3(i=>({gx:you?0:-1,up:0,shut:f%48>44}))}},
fx:(d,f)=>{ITEMS.empty(d,4,55),f>14&&f<40&&f%12<7&&star(d,6,51,f%12<4?1:0)}}),add("tummy",HUNGRY,"That was thunder. Surely",{len:72,once:1,pose:f=>{const r=f>8&&f<26||f>42&&f<54,s=r&&
f%4<2?1:0;return{puff:s,sq:r&&!s?1:0,eye:r?"open":f>60?"shut":"calm",lx:r?1:f>28&&f<42?-1:0,ly:r?1:-.5,back:r?.4:0,cy:r?s:0,tail:s,say:f>28&&f<42?"chew":"",m:all3(i=>({up:r,wide:r&&
i===1}))}},fx:(d,f)=>{if(f>8&&f<26||f>42&&f<54){const m=f%6<3?0:1;for(const[x,y]of[[62,28],[65,34],[62,40]])art(d,x+m,y,["#.",".#","#."],{"#":"#ffd166"})}}}),add("menu",HUNGRY,"Is \
ready to order",{len:96,item:"menu",at:[5,55],pose:f=>{const P={hx:0},w=f>52&&f<84;return{...P,...seek(P,9,42),fx:-1,lx:w?.4:-1,ly:w?0:1,eye:f>44&&f<48?"shut":w?"slit":"calm",say:talks(
f)&&w?"puh":w?"smug":"chew",b2:f%24<4?-2:0,a2:0,tail:Math.round(wave(f,1)),m:[{up:w},{up:w},{up:w}]}},held:(d,f,P)=>{const[x,y]=hand(P);part(d,l=>{rect(l,x-14,y-11,11,15),rect(l,x-
3,y-11,11,15)},VELVET,{tidy:!1});for(const u of[-12,-1]){rect(d,x+u,y-9,7,11,PAPER);for(let i=0;i<4;i++)rect(d,x+u+1,y-7+i*2,[5,4,5,3][i],1,"#8f8bb8")}},intro:ready(()=>({...seek({},
9,42),fx:-1,lx:-1,ly:1}),8)}),ITEMS.menu=ITEMS.menu,A.menu.intro.held=(d,f,P)=>{const[x,y]=hand(P),k=ramp(f,2,7);k<.3?ITEMS.menu(d,lerp2(5,x-8,k),lerp2(55,y+3,k)):A.menu.held(d,0,P)},
A.menu.outro=back(A.menu.intro),add("drool",HUNGRY,"Is only looking",{len:96,intro:{len:12,pose:f=>({lx:lerp2(-.3,-1,ramp(f,0,8)),ly:1,eye:"open"}),fx:(d,f)=>plated(d,ramp(f,0,11),
0)},pose:f=>{const s=bump(f,40,50,60,68);return{...breathe(f),...part2(seek({},9,47),s),b1:seek({},9,47).b1*s,hx:-1,hy:1,fx:-2,lx:s>.6?.6:-1,ly:s>.6?0:1,eye:f>74&&f<78?"shut":"open",
say:f>66?"chew":"lick",tail:Math.round(wave(f,2)*2),m:all3(i=>({gx:-1}))}},fx:(d,f,P)=>{plated(d,1,f);const[x,y]=[P.hx+27,37],k=f%48/48;if(f%48<40){const v=3+Math.round(6*Math.min(
1,k*1.6));rect(d,x+1,y-1,1,v>8?2:1,"#9fd8ff"),k>.3&&rect(d,x+1,y-1+(k-.3)*26,1,2,"#9fd8ff")}}});const plated=(d,k,f)=>sunk(d,k,16,l=>{ITEMS.fish(l,0,52),part(l,q=>{rect(q,-9,53,19,
1),rect(q,-6,54,13,2)},CHINA,{tidy:!1}),k>=1&&steam(l,f,0,45,2,6)}),edgePaws=l=>{const C=toneOf(LOOK),pw=suitOf(LOOK)?.paw||C[5]||PAW;for(const x of[18,38])part(l,q=>ell(q,x,55,3.8,
2.4),pw,{n:1})};add("over",CARE,"Lies low, and has one of them keep watch",{len:272,pose:f=>{const m=bump(f,40,56,96,112),up=bump(f,112,130,172,200),gone=bump(f,186,206,226,246);return{
sunk:Math.round(30-15*up+4*gone),cy:0,eye:gone>.4||up<.2||f>150&&f<154?"shut":"slit",lx:up>.8?f<146?-1:f<164?1:0:0,back:.3,ear:f>90&&f<112&&f%8<3?2:0,tail:0,m0x:5,m0y:-(55-TOPY)+(1-
m)*0,m:[{z:2,gone:0,up:0,arms:0,gx:f%32<16?-1:1,shut:f>206||f<40,happy:0},{},{}],m0q:0,...m>0||up>0?{}:{}}},edge:(l,f)=>{f>124&&f<180&&edgePaws(l)},intro:{len:40,pose:f=>{const t=ramp(
f,0,20),p=as0(upOn(f,0,20));return{m0x:p.m0x,m0y:p.m0y,...twoLeft(ramp(f,0,6)),sunk:30*go(f,20,39),eye:f>24?"shut":"calm",back:.3*t,m:[{...p.one},{},{}]}}},outro:{len:40,pose:f=>{const g=39-
f,p=as0(upOn(g,0,20));return{m0x:p.m0x,m0y:p.m0y,...twoLeft(ramp(g,0,6)),sunk:30*go(g,20,39),eye:g>24?"shut":"calm",back:.3*ramp(g,0,20),m:[{...p.one,side:p.one.side?-p.one.side:0},
{},{}]}}}}),add("quiet",CARE,"Is so quiet that they check",{len:96,pose:f=>{const c=f>50&&f<74;return{...NAP,a2:0,b2:0,hy:wave(f,1)>0?0:1,puff:wave(f,1)>0?1:0,eye:f>80&&f<88?"slit":
"shut",m:all3(i=>({up:c,gx:0,shut:!c&&i!==1}))}}}),add("full",CARE,"Could not possibly. Well",{len:96,pose:f=>{const k=bump(f,40,50,80,90);return{sit:1,puff:1+(wave(f,1)>0?1:0),eye:k>
.4?"open":f%48>20?"shut":"slit",say:k>.4?"lick":"puh",lx:k>.4?-1:0,a1:-1,b1:3+(f%24<12?1:0),a2:1,b2:3+(f%24<12?0:1),cy:2,m0q:1.5,m1q:1.5,m2q:1.5,tail:Math.round(wave(f,1)),m:all3(i=>({
sweat:(f+i*12)%48<9?(f+i*12)%48:null,shut:f%48<20}))}},intro:ready(()=>({sit:1,puff:2,a1:-1,b1:4,a2:1,b2:3,cy:2,m0q:1.5,m1q:1.5,m2q:1.5,eye:"shut",say:"puh"}),14)}),add("grow",CARE,
"Has got even bigger",{len:64,once:1,pose:f=>({zoom:f<12?1:f<20?1+.12*((f>>1)%2):f<28?1.1+.12*((f>>1)%2):f<50?1.22:lerp2(1.22,1,go(f,50,62)),eye:f>10&&f<30?"wide":f>34&&f<52?"slit":
"calm",say:f>34&&f<52?"smug":"",m:all3(()=>({wide:f>10&&f<50,sweat:f>28&&f<50&&f%12<9?f%12:null}))}),fx:(d,f)=>{f>10&&f<40&&twinkle(d,f,[[4,24,0],[62,14,12],[70,36,24]])}}),add("ba\
ll",CARE,"Plays ball. The ball does the running",{len:72,item:"ball",at:[3,55],pose:f=>{const h=bump(f,6,12,14,24),h2=bump(f,40,46,48,58);return{...part2(seek({},8,46),Math.max(h,h2)),
lx:-1,ly:f>14&&f<40?-1:1,eye:f>60&&f<63?"shut":"calm",tail:h*2,m:all3(i=>({up:f>14&&f<44,gx:-1}))}},fx:(d,f)=>{const t=f<13?0:f<46?(f-13)/33:1,y=55-34*arc(t),k=f>46?5*Math.abs(Math.
sin((f-46)/9*Math.PI))*(1-ramp(f,46,66)):0;ITEMS.ball(d,3-0*t,y-k,f>12&&f<46?-f/4:0)}});const TIP={reward:"tip"};add("homage",OTHERS,"Lowers both eyelids. The staff does the bowing",
{...TIP,len:60,once:1,pose:f=>{const k=bump(f,8,18,34,46);return{hy:3*k,back:.5*k,eye:k>.3?"shut":"calm",m0q:2.4*k,m1q:2.4*k,m2q:2.4*k,cy:Math.round(2*k),m:all3(()=>({shut:k>.3}))}}}),
add("dine",OTHERS,"Eats at a table",{...TIP,len:46,once:1,pose:f=>{const k=bump(f,0,7,11,18),c=f>16&&f<40&&f%6<3;return{hx:-2*k,hy:5*k,mouth:2*bump(f,3,6,9,12),say:c?"chew":f>40?"l\
ick":"",ch:c?1:0,eye:f>14&&f<42?"happy":"calm",m:all3(i=>({up:f>10,happy:f>24+i*3}))}}}),add("snap",OTHERS,"Is thrown a snack, and only opens up",{...TIP,len:34,once:1,pose:f=>{const o=bump(
f,0,4,7,10),c=f>10&&f<26&&f%6<3;return{mouth:4*o,hy:-Math.round(2*o),back:.5*o,say:c?"chew":f>27?"lick":"",ch:c?1:0,ly:f<7?-1:0,eye:f<8?"open":f<28?"happy":"calm",m:all3(i=>({up:f>
9&&f<24,sq:f>6&&f<10?1:0,happy:f>12+i*3}))}}}),add("sing",OTHERS,"Has a choir for that",{len:48,pose:f=>{const n=Math.floor(f/8)%3,b=f%16<8?1:-1;return{eye:"happy",mouth:f>34&&f<44?
2:0,hy:f>34&&f<44?-1:0,say:"smile",tail:2*b,tilt:(f>34&&f<44,0),m:all3(i=>({open:i===n||f>34,shut:i===n||f>34,up:i!==n,lean:b}))}},fx:(d,f)=>{notes(d,f,2,24),notes(d,f+20,70,26,1)}}),
add("scared",OTHERS,"Is shaken from below",{len:48,pose:f=>{const t=f%4<2?1:0;return{dx:t,back:1,puff:2,ch:1,lift:2,tail:t,eye:"wide",lx:-1,say:"wave",m:all3(i=>({wide:1,open:i===1,
sweat:(f+i*6)%16<9?(f+i*6)%16:null}))}}});const FLOORED={nap:1,cy:9,m0x:-16,m1x:31,m2x:28,m0q:4,m1q:4,m2q:4};add("ko",OTHERS,"Is bowled over, bed and all",{len:72,once:1,hold:1,pose:f=>{
const t=ramp(f,3,19),k=go(f,12,19),b=arc(ramp(f,19,26)),q=part2(FLOORED,k),fl=f>3&&f<19;return{...q,rot:f<19?-TAU*ease(t):0,dy:-22*arc(t)-3*b,sq:f>18&&f<23?3:0,dent:f>18&&f<23?1:0,
by:0,m0q:f>18?4:0,m1q:f>18?4:0,m2q:f>18?4:0,eye:f<4?"wide":f<58?"x":"shut",say:f<19?"yell":"wave",a2:3*k,b2:6*k,noshadow:fl?1:0,m:all3(i=>fl?{wide:1,arms:"up"}:{})}},fx:(d,f,P)=>{if(dust(
d,f-19,38,26),f>22){const[x,y]=crown(P);stars3(d,f,x,y-4,10)}}}),add("getup",OTHERS,"Is picked up again. Never happened",{len:56,once:1,pose:f=>{const k=1-go(f,26,40),r=1-go(f,12,26),
q=part2(FLOORED,k),up=1-go(f,4,12),run=f>12&&f<26;return{...q,m0x:-16*r,m1x:31*r,m2x:28*r,m0q:f<26?4*up:4*k,m1q:f<26?4*up:4*k,m2q:f<26?4*up:4*k,a2:3*k,b2:6*k,eye:f<8?"x":f<30?"shut":
f<34?"slit":"calm",say:f>42?"smug":"",m:all3(i=>run?{...legs(f,6,2,2),side:i?1:-1}:{up:f>26&&f<44})}}}),add("cheer",OTHERS,"Is thrown up in the air, to cheers",{len:48,pose:f=>{const h=Math.
abs(Math.sin(TAU*f/48)),j=f%24,b=j<3||j>21?1:0;return{by:-Math.round(9*h),sq:b?2:0,dent:b,cy:b,ch:b,m0q:b,m1q:b,m2q:b,back:-.4*h,lift:1+h,tail:f<24?2:-2,a1:-2*h,b1:-1*h,eye:"happy",
say:"smile",m:all3(i=>({arms:"up",happy:1,open:(f>>2)%3===i}))}},fx:(d,f)=>{confetti(d,f,64,6,6),confetti(d,f,6,4,28)}}),add("hero",OTHERS,"Stands with the heroes. Lies with them",
{len:80,once:1,pose:f=>{const k=bump(f,6,16,64,76),w=k>.5&&f%6<3?1:0;return{sit:k,hy:-k,eye:k>.5?"mad":"calm",say:k>.5?"smug":"",lift:1+k,tail:w,ch:k,a1:-9*k,b1:1*k,a2:9*k,b2:1*k,m:all3(
i=>({arms:k>.5?"up":0,wide:0,up:k>.5}))}},bg:(d,f)=>beams(d,bump(f,14,20,58,66),38,24)});const beams=(d,k,x,y)=>{if(!(k<.1))for(let i=0;i<12;i++){const a=i/12*TAU+.13,r=30+i%2*5;for(let j=22;j<
22+(r-22)*k;j++)y+Math.sin(a)*j<52&&raw(d,x+Math.cos(a)*j*1.25,y+Math.sin(a)*j,i%2?"#ffd166":"#fff0b0")}};add("slip",WINTER,"Is dropped on the ice, and simply travels on",{len:128,
once:1,pose:f=>{const a=bump(f,0,3,20,24),k=go(f,21,27),u=go(f,96,114),q=k*(1-u),w=Math.sin(f*.7),l=i=>({side:1,a:[-2+4*Math.sin(f*1.1+i),-Math.abs(2*Math.cos(f*1.1+i))],b:[2+4*Math.
sin(f*1.1+i+2),-Math.abs(2*Math.cos(f*1.1+i+2))],wide:1,tail:f});return{cy:Math.round(9*q),dx:Math.round(2*a*w),tilt:Math.round(a*w),eye:f<24?f>3?"open":"calm":f>70&&f<74?"shut":"c\
alm",say:f<24?"wave":f>40&&f<92?"smug":"",sq:f>25&&f<30?3:0,dent:f>25&&f<30?1:0,back:a*.6,lift:q,tail:3*a*w,m0x:-17*q,m1x:31*q,m2x:29*q,m0q:4*q,m1q:4*q,m2q:4*q,m:all3(i=>a>.3?l(i):
u>0&&u<1?{...legs(f,6,1.4,2),side:i?1:-1}:{})}},fx:(d,f)=>{if(f>28&&f<92)for(let i=0;i<4;i++){const k=(f+i*4)%14/14;raw(d,62+k*16,54-5*arc(k),"#dff3ff")}}}),add("sled",WINTER,"Take\
s the staff along, downhill",{speed:2.8,bg:(d,f)=>{for(let i=0;i<4;i++){const x=(f*2.6+i*31.2)%124.8-20,n=Math.min(6,(x+14)/2,(84-x)/2);n>1&&rect(d,x,57,n,1,"#bfe6ff")}},pose:f=>{const b=f%
8<3?-1:0,h=i=>(f+i*3)%8<3?-1:0;return{cy:6+b,back:1,eye:"open",say:f%24<14?"smile":"yell",lift:1,tail:f%6<3?2:-1,m0x:22,m1x:17,m2x:11,m0y:-25+h(0),m1y:-22+h(1),m2y:-13+h(2),m0q:0,m:[
{side:1,z:2,wide:1},{side:1,z:2},{side:1,z:2,wide:1}]}},fx:(d,f)=>{const b=f%8<3?-1:0;part(d,l=>{rect(l,16,55,48,1),rect(l,13,53,3,1),rect(l,12,50,1,3);for(const x of[24,50])rect(l,
x,53+b,2,2-b)},WOOD,{tidy:!1});for(let i=0;i<5;i++){const k=(f+i*5)%16/16;rect(d,66+k*18,55-8*arc(k)*(.5+hash(i)),1,1,WHITE)}}}),add("cocoa",WINTER,"Has cocoa. The staff has the ma\
rshmallow",{len:96,item:"cocoa",at:[8,55],pose:f=>{const n=bump(f,24,34,52,62),P={hx:-1*n};return{...P,...seek(P,lerp2(13,31,n),lerp2(51,38,n)),show:1,lx:-1,ly:1-n,hy:Math.round(-1*
n),eye:n>.7?"happy":f>76&&f<80?"shut":"calm",say:f>62&&f<84?"lick":n>.7?"puh":"",tail:Math.round(wave(f,1)),m:all3(i=>({happy:i===1,up:i!==1&&n>.3,arms:i===1?"in":0}))}},held:(d,f,P)=>{
const[x,y]=hand(P);ITEMS.cocoa(d,x-5,y+4),steam(d,f,x-5,y-6,2,4)}});const flakeAt=(d,x,y,big)=>art(d,x-2,y-2,big?["#.#.#",".###.","##.##",".###.","#.#.#"]:["..#..",".###.","##.##",
".###.","..#.."],{"#":"#dff3ff"});add("flake",WINTER,"A snowflake on the nose. An outrage",{len:80,once:1,pose:f=>({eye:f>6&&f<56?"open":f>58&&f<74?"slit":"calm",lx:f<38?-1:0,ly:f<
34?-1:1,hy:Math.round(-2*bump(f,8,16,34,42)),say:f>44&&f<58?"wave":f>58?"lick":"",ch:f>42&&f<58&&f%4<2?1:0,m:all3(()=>({up:f>10}))}),fx:(d,f,P)=>{const[x,y]=[29+P.hx+P.fx,33+P.hy-2],
k=ramp(f,0,40);f<40?flakeAt(d,lerp2(-6,x,k)+5*Math.sin(f/6)*(1-k),lerp2(-14,y,k),f%12<6):f<54?flakeAt(d,x,y,1):f<62&&drop(d,x,y+(f-54)*.8)}});const snowOn=(d,n)=>{const l=d.slice(),
top=[],line2=[];for(let x=0;x<136;x++){top[x]=92;for(let y=0;y<88;y++)if([0,2,4,6].every(k=>d[(y+k)*136+x]?.length===7)){top[x]=y;break}}const high=Math.min(...top),ok=x=>top[x]!==
void 0&&top[x]<high+20,xs=top.map((_,x)=>x).filter(ok),[a,b]=[xs[0],xs[xs.length-1]];for(const x of xs){let s=0,m=0;for(let k=-4;k<=4;k++)if(ok(x+k)){const w=5-Math.abs(k);s+=w*top[x+
k],m+=w}line2[x]=s/m-n*Math.sqrt(clamp(Math.min(x-a+1,b-x+1)/9))*(.86+.14*Math.sin(x*.42))}for(const x of xs){const y0=Math.max(Math.round(line2[x]),top[x]-Math.ceil(n)-(n<2?0:1)),
y1=top[x]+(n>3?2:n>1?1:0);for(let y=Math.max(0,y0);y<y1;y++)l[y*136+x]=y===y0?WHITE:y1-y<3&&n>2?"#bfdcf2":"#eaf6ff"}return l};add("snowcat",WINTER,"Is snowed in, and waits to be du\
g out",{len:144,once:1,pose:f=>{const s=f>108&&f<120?Math.round(1.6*Math.sin(f*2.2)):0;return{dx:s,eye:s||f>60&&f<64?"shut":f<100?"calm":"slit",ly:f<40?-1:0,back:.4*ramp(f,20,60),sq:f>
70&&f<108?1:0,tail:s*2,say:f>122?"smug":"",m:all3(i=>({up:f<100&&f%40>20,shut:f>108&&f<120,wide:f>=100&&f<108}))}},post:(d,f)=>snowOn(d,f<108?6*ramp(f,12,92):6*(1-ramp(f,108,116))),
fx:(d,f)=>{for(let i=0;i<14;i++){const k=(f+i*11)%44/44,s=f-k*44;if(s<0||s>66)continue;const y=-30+k*86;y<44&&rect(d,-12+i*41%96+3*Math.sin(f/9+i),y,i%3?1:2,i%3?1:2,WHITE)}if(f>107&&
f<124)for(let i=0;i<16;i++){const k=(f-107)/17,a=Math.PI*(i/15),r=20+30*k;rect(d,38-Math.cos(a)*r,34-Math.sin(a)*16*(1-k*.3)+34*k*k,2,k<.7?2:1,i%2?WHITE:"#dff3ff")}}}),add("off","S\
witched off","Is put down for the night, staff included",{len:80,once:1,hold:1,pose:f=>{const y=4*bump(f,2,8,16,21),P=setDown(f,22,46,[9,67,77]),n=go(f,44,60),z=go(f,54,68);return{
...P,nap:n,mouth:y,hy:y>2?-2:0,a2:3*n,b2:6*n,eye:y>1||f>44?"shut":"calm",m0q:2*z,m1q:2*z,m2q:2*z,m:P.m.map((m,i)=>({...m,...f>46&&{shut:f>54+i*3},open:f>12&&f<20}))}}}),Object.assign(
LETTERS,{C:[".##","#..","#..","#..",".##"],S:[".##","#..",".#.","..#","##."],R:["##.","#.#","##.","#.#","#.#"],U:["#.#","#.#","#.#","#.#",".#."],T:["###",".#.",".#.",".#.",".#."],M:[
"#...#","##.##","#.#.#","#...#","#...#"],W:["#...#","#...#","#.#.#","##.##","#...#"],L:["#..","#..","#..","#..","###"],P:["##.","#.#","##.","#..","#.."],D:["##.","#.#","#.#","#.#",
"##."],J:["..#","..#","..#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],",":[".",".",".","#","#"]});const without=(P,o)=>{const l=layer();return figure(l,{...P,empty:1},o),l},alone=(P,o)=>{
const l=layer();return figure(l,{...P,alone:1},o),l},recast=(d,o,ramp3,fn)=>{const C=toneOf(o),map=new Map;return[C[1],C[5],C[0]].forEach((r,n)=>r?.forEach((c,i)=>map.set(c,n?ramp3[i]:
ramp3[Math.max(0,i-1)]))),d.map((c,i)=>c&&map.has(c)&&fn(i%136-30,(i/136|0)-34)?map.get(c):c)},HIDE=["#33203a","#5b3355","#8d5680"];add("boss",EGG,"Has been expecting you",{len:176,
once:1,keep:1,fx:(d,f,P,o)=>paws(d,P,o),pose:f=>{const s=go(f,22,36)*(1-go(f,146,160)),m=f<100?ramp(f,36,54):1-ramp(f,126,142),[vx,vy]=m<=0?[24,55]:m<.4?[lerp2(24,10,m/.4),55]:vault(
m,.4,1,[10,55],[36,44],14),on=f>=54&&f<=126,t=on?Math.sin((f-54)/24*TAU):0,k=on?bump(f,54,60,118,126):0,R=seek({sit:1},34.6+2.4*t,37-Math.abs(t));return{sit:s,lift:1*s,tail:Math.round(
2*wave(f,3)),eye:f>90&&f<94?"shut":s>.5?"slit":"calm",say:s>.8?"smug":"",a1:R.a1*k,b1:R.b1*k,a2:8*s,b2:1*s,m0x:vx-24,m0y:vy-55,...twoLeft(clamp(m*3)),m:[{z:m>.4?2:0,...m>0&&m<.4?{...legs(
f,6,1.5,2),side:f<100?1:-1}:{},happy:on,up:0},{},{}]}},bg:(d,f)=>sunk(d,bump(f,4,24,156,174),56,l=>{part(l,q=>blob(q,[[14,14],[22,-2],[38,-6],[54,-2],[62,14],[62,40],[56,50],[20,50],
[14,40]]),HIDE,{n:3});for(const[x,y]of[[28,4],[38,2],[48,4],[23,13],[53,13]])rect(l,x,y,2,2,HIDE[0]),rect(l,x,y,1,1,HIDE[2]);part(l,q=>rect(q,36,50,5,5),SILVER,{tidy:!1}),part(l,q=>rect(
q,24,54,29,2),SILVER,{tidy:!1})})});const talls={},tall=o=>talls[o?.outfit]??=(()=>{const top=q=>{const t=layer();return figure(t,{...REST},{...q,steady:!0}),t.findIndex(c=>c)/136|
0};return clamp(top({})-top(o||{})-4,0,14)})();add("longcat",EGG,"Is long",{len:168,once:1,keep:1,pose:(f,o)=>{const s=go(f,4,16)*(1-go(f,150,164)),k=go(f,20,74)*(1-go(f,124,148));
return{sit:s,long:(34-tall(o))*k,eye:f>88&&f<91||f>112&&f<115?"shut":"calm",lx:f>78&&f<96?-1:f>96&&f<112?1:0,ly:k>.5?1:0,a1:-2*k,b1:-17*k,a2:2*k,b2:-17*k,tail:Math.round(2*wave(f,3)),
say:f>80&&f<120?"smug":"",m:all3(()=>({up:f>24&&f<146}))}},bg:(d,f)=>sunk(d,bump(f,8,20,150,164),88,l=>{part(l,q=>rect(q,66,-28,5,84),["#c98a1b","#ffd34d","#fff0b0"],{tidy:!1});for(let y=-26;y<
55;y+=4)rect(l,66,y,y%3?2:4,1,INK)})}),add("cheshire",EGG,"Leaves. The smile follows later",{len:160,once:1,keep:1,pose:f=>({...breathe(f),eye:f>20&&f<130?"slit":"calm",say:f>14&&f<
134?"smug":"",tail:Math.round(2*wave(f,3)),m:all3(i=>({up:f>50&&f<118,wide:f>78&&f<84+i*3}))}),post:(d,f,P,o)=>{const k=bump(f,26,66,100,134)*1.3,l=d.slice();if(k<=0)return l;const e=without(
P,o),cat=alone(P,o),gone=(x,y)=>(76-x)/66+.28*hash(x*7+y*13)-.14<k;for(let i=0;i<l.length;i++)cat[i]&&gone(i%136-30,(i/136|0)-34)&&(l[i]=e[i]);if(bump(f,48,54,116,124)>.3){if(f<74||
f>98)for(const m of[-1,1])rect(l,29+(m<0?-7:3),30,5,2,toneOf(o)[4]),rect(l,29+(m<0?-5:5),30,1,2,INK);art(l,21,34,["K...............K","WK.............KW","WWKKK.......KKKWW",".WKWW\
KKKKKKKWWKW.","..WWKWWKWWKWWKW..","....WWWKWWKWW...."],{K:INK,W:WHITE})}return l}});const carton=(d,x0,x1,y0,y1)=>part(d,l=>rect(l,x0,y0,x1-x0,y1-y0),CARD,{n:2});add("schrod",EGG,"\
Is asleep and awake, until somebody looks",{len:208,once:1,keep:1,pose:f=>{const s=f>60&&f<112;return{...breathe(f),hy:s?2:0,eye:s?"shut":f>128&&f<168?"open":"calm",lx:0,ly:f<34?-1:
0,m:all3(i=>({up:f>10&&f<34||f>66&&f<180,wide:0}))}},fx:(d,f)=>{const y=f<180?lerp2(-84,0,go(f,6,34)):lerp2(0,-84,go(f,180,204)),u=Math.max(bump(f,66,76,92,102),bump(f,126,136,156,
166)),j=f>34&&f<40?1:0,a=y-Math.round(18*u)+j,b=y+j;if(y<-80)return;for(const x of[22,54])rect(d,x,-34,1,Math.max(0,a+14+34),"#cfc8ff");carton(d,14,64,34+b,45+b),carton(d,13,65,13+
a,34+a),rect(d,13,22+a,52,2,CARD[0]);const q=f>40&&f<66||f>102&&f<126;still(()=>art(d,35,15+a+1,[".####.","##..##","...##.","..##..","......","..##.."],{"#":q?"#c22c4b":CARD[0]},MIRROR)),
f>78&&f<94&&zz(d,f,12,26)}});const nearer=(l,cx,cy,k)=>{const src=l.slice(),mx=Math.round(cx+30),my=Math.round(cy+34)-4;l.fill(null);for(let y=0;y<92;y++)for(let x=0;x<136;x++){const u=Math.
round(mx+(x-mx)/k),v=Math.round(my+(y-my)/k);u>=0&&v>=0&&u<136&&v<92&&(l[y*136+x]=src[v*136+u])}},gifts=(d,f)=>["fish","tin","cheese","chicken","shrimp"].forEach((id,i)=>{const a=34+
i*12,t=ramp(f,a,a+16),x=[-1,71,-17,91,14][i],y=55,home=x>38?52:24,e=ramp(f,122+i*2,132+i*2);if(t<=0||e>=1)return;const l=layer(),u=lerp2(lerp2(x+(x>38?10:-10),x,t),home,e),v=lerp2(
lerp2(-2,y,t)-20*arc(t),40,e)-5*arc(e);ITEMS[id](l,Math.round(u),Math.round(v)),t<1&&nearer(l,u,v,.15+.85*t),lower(d,l,0)});add("plead",EGG,"Has those eyes, for emergencies",{len:144,
once:1,keep:1,pose:f=>{const k=f>14&&f<104;return{hy:k?1:0,back:k?.7:0,eye:k?"plead":f>106?"slit":"calm",lx:0,say:k?"wave":f>108?"smug":"",a1:3*bump(f,10,18,98,108),a2:-1*bump(f,10,
18,98,108),tail:0,m:all3(()=>({up:k,happy:f>108}))}},bg:(d,f)=>{f>=120&&gifts(d,f)},fx:(d,f)=>{f<120&&gifts(d,f),f>20&&f<100&&twinkle(d,f,[[12,20,0],[48,18,20]])}}),ITEMS.flute=(d,x,y)=>{
part(d,l=>rect(l,x-9,y-2,19,2),SILVER,{tidy:!1});for(let i=-3;i<8;i+=2)rect(d,x+i,y-2,1,1,INK)},add("piper",EGG,"Plays the flute, and is followed",{len:160,once:1,item:"flute",at:[
4,55],pose:f=>{const k=bump(f,0,10,146,158),n=f>14&&f<142;return{show:1,...part2(reach(20,36,{},1),k),a1:lerp2(reach(5,51).a1,reach(11,36).a1,k),b1:lerp2(reach(5,51).b1,reach(11,36).
b1,k)-(n&&f%8<4?1:0),eye:n?"happy":"calm",say:n?"puh":"",tail:Math.round(3*wave(f,6)),tilt:n&&f%32<16?-1:0,m:all3(()=>({lean:f%16<8?1:-1,happy:n}))}},held:(d,f,P)=>{const[x,y]=hand(
P),k=bump(f,0,10,146,158);ITEMS.flute(d,x+lerp2(-1,5,k),y+lerp2(4,-1,k))},fx:(d,f)=>{notes(d,f,-4,28,2,14,146);for(let i=0;i<5;i++){const x=112-(f-10-i*8)*1.7;x<112&&x>-44&&extra(d,
x,57-Math.abs(Math.round(2*Math.sin((f+i*3)/4))),{...legs(f+i*2,6,1.5,3),shut:1})}}});const BEDS=[PLUM,BLUE,ROSY,CHINA],stack=(d,h)=>{const l=layer();BEDS.forEach((c,i)=>part(l,q=>blob(
q,[[16,51-i*6],[38,50.4-i*6],[61,51-i*6],[62,53.4-i*6],[61,56-i*6],[38,56.2-i*6],[16,56-i*6],[15,53.4-i*6]]),c,{n:1,tidy:!1})),lower(d,l,24-h)};add("pea",EGG,"Cannot sleep. There i\
s something under there",{len:208,once:1,keep:1,pose:f=>{const S=setDown(f,2,24,[2,70,80]),E=f>182?setDown(207-f,2,24,[2,70,80]):S,Q=f>182?E:S,h=Math.round(24*bump(f,24,44,162,182)),
bad=f>52&&f<112,pull_=bump(f,98,112,124,124.1),z=go(f,124,138)*(1-go(f,160,172)),n=f>90&&f<160,x=f<104?lerp2(2,8,ramp(f,92,102)):lerp2(8,-8,ramp(f,112,126));return{...Q,cy:Q.cy-h,dy:0,
nap:bump(f,44,54,160,172)*(bad&&f%24<12?.85:1),sq:bad&&f%24<3?2:0,a2:0,b2:0,tilt:bad?f%24<12?1:-1:0,back:bad?.6:0,eye:bad?f%24<12?"mad":"slit":z>.3||f<52&&f>44?"shut":"calm",say:bad?
"wave":z>.5?"smile":"",lx:0,m0x:n?x-24:f>=160&&f<182?lerp2(-8,2,ramp(f,162,176))-24:Q.m0x,m:Q.m.map((m,i)=>i?{...m,up:f>44&&f<160}:n?{side:(f<112,-1),lean:0,...f>92&&f<102||f>112&&
f<126?{...legs(f,6,1,2),side:-1}:f>128?{side:0,happy:1}:{}}:m)}},bg:(d,f)=>{const h=24*bump(f,24,44,162,182);h>0&&stack(d,h);const x=f<104?16:lerp2(16,2,ramp(f,112,126));f>40&&f<160&&
part(d,l=>ell(l,x-1,54,1.6,1.6),["#3f8f3a","#7ed957","#d2ffb0"],{tidy:!1}),f>138&&f<158&&zz(d,f,10,10)}});const puffy=(d,x,y,s)=>{s>.12&&part(d,l=>{x=Math.round(x),y=Math.round(y),
ell(l,x-7*s,y,5*s,4*s),ell(l,x,y-3*s,6.5*s,6*s),ell(l,x+8*s,y,5*s,4*s),rect(l,x-8*s,y,17*s,4*s)},["#a9b6d6","#dfe6f6","#ffffff"],{n:2,tidy:!0})};add("blimp",EGG,"Has had a little t\
oo much air",{len:176,once:1,keep:1,pose:f=>{const i=go(f,8,40),k=i*(1-go(f,132,158)),u=go(f,34,70)*(1-go(f,132,160)),h=Math.round(1.5*wave(f,3))*(u>.9?1:0);return{puff:9*k,ch:3*k,
by:0,dy:-Math.round(22*u)+h,dx:Math.round(9*Math.sin(ramp(f,60,134)*TAU)),lift:k,tail:f>40&&f<132?f%4<2?3:-3:0,eye:f>132&&f<158?"x":k>.3?"open":f>164?"slit":"calm",lx:k>.8?f<96?-1:
1:0,ly:k>.8?1:0,say:k>.1&&f<132?"chew":f<158&&f>130?"puh":"",noshadow:u>.4?1:0,m:all3(i2=>u>.1?{arms:"up",wide:1,a:[Math.sin(f/5+i2),0],b:[Math.sin(f/5+i2),0]}:{up:k>.2})}},fx:(d,f,P)=>{
if(f>131&&f<158)for(let i=0;i<4;i++){const k=(f+i*3)%12;ell(d,12+P.dx-k*1.8,38+P.dy+(i-1.5)*k*.3,1.4,1.4,k>8?"#8f8bab88":"#dcd8f0")}},bg:(d,f,P,o)=>{if(o.plain)for(const[x,y,s,a]of[
[-6,0,1,42],[86,16,.9,52],[66,-20,.7,60]])puffy(d,x-(f-a)*.12,y,s*bump(f,a,a+14,122,138))}});const PLATES=["fish","shrimp","fish",0],beltAt=(d,k,f)=>sunk(d,k,26,l=>{part(l,q=>rect(
q,-27,45,39,4),GREY,{tidy:!1});for(let i=0;i<8;i++)rect(l,-26+(i*5+f*.5)%37,45,2,1,INK);for(const x of[-22,6])part(l,q=>rect(q,x,49,3,7),SILVER,{tidy:!1})});add("belt",EGG,"Is at t\
he end of the conveyor",{len:216,once:1,keep:1,pose:f=>{let near=0,ch=0;[0,1,2].forEach(i=>{const t2=58+i*34;near=Math.max(near,bump(f,t2-6,t2,t2+5,t2+14)),f>t2+5&&f<t2+20&&(ch=1)});
const t=[0,1,2].map(i=>ramp(f,58+i*34,63+i*34)).find(v=>v>0&&v<1)||0,up=[0,1,2].reduce((a,i)=>Math.max(a,bump(f,58+i*34,63+i*34,65+i*34,73+i*34)),0),last=f>156&&f<196;return{...part2(
seek({},lerp2(6,15,up),lerp2(42,38,up)),near),eye:ch?"happy":last?f<176?"open":"slit":"calm",lx:-1,say:ch&&f%4<2?"chew":last?"":f>60?"smile":"",mouth:up>.5&&!ch?2:0,ch:ch&&f%4<2?1:
0,...twoLeft(clamp(bump(f,20,34,200,212))),m0x:0,m:[{gone:f>26&&f<204?1:0,gx:-1},{gx:-1},{gx:-1}],m0y:24*bump(f,14,25,205,215)}},fx:(d,f)=>{const k=bump(f,4,20,196,212);beltAt(d,k,
f);const l=layer();PLATES.forEach((id,i)=>{const a=22+i*34,s=(f-a)/36,x=lerp2(-22,4,clamp(s)),up=ramp(f,a+36,a+41);if(s<0)return;const hat=22*(1-go(f,a,a+10)),t=layer();part(t,q=>{
rect(q,x-6,43,13,1),rect(q,x-4,44,9,1)},CHINA,{tidy:!1}),id?up<1&&ITEMS[id](t,lerp2(x,14,up),42-5*up):(mouse(t,x,42,{arms:f>162&&f<188?"up":0,happy:f>162,z:2}),ITEMS.shrimp(t,x,36));
const off=id?24*ramp(f,a+44,a+54):24*go(f,188,200);if(hat>.5||off){const v=layer();lower(v,t,hat+off),t.length=0,v.forEach((c,n)=>{t[n]=c})}t.forEach((c,n)=>{c&&(l[n]=c)})}),l.forEach(
(c,n)=>{c&&(n/136|0)-34<45&&(d[n]=c)})}});const robot=(d,x,y,f)=>{part(d,l=>{rect(l,x-14,y-4,29,4),rect(l,x-12,y-5,25,1)},["#34364f","#5a5d80","#9095bd"],{n:1}),rect(d,x-13,y,27,1,
INK),rect(d,x-11,y-3,2,1,f%16<8?"#7ed957":"#2f6b2a")};add("vacuum",EGG,"Has gone electric",{len:208,once:1,keep:1,pose:f=>{const g=f>180?207-f:f,Q=setDown(g,2,26,[-2,72,82]),r=bump(
f,22,34,172,184),X=keys(f,[36,0],[70,-26],[74,-26],[124,26],[128,26],[164,0]),mv=f>36&&f<164&&!(f>70&&f<74||f>124&&f<128),dir=f<71||f>126?1:-1,hit=f>69&&f<75||f>123&&f<129,L=[X+84-
36,X+60+0,X+72],run=f>40&&f<168;return{...Q,dx:Math.round(X),cy:Q.cy-Math.round(5*r),sq:hit?2:Q.sq,lift:r,tail:mv?dir>0?2:-1:0,eye:f>100&&f<104?"shut":hit?"open":r>.9?"slit":"calm",
say:r>.9?"smug":"",lx:-dir,m:Q.m.map((m,i)=>r>.9?{...mv?{...legs(f+i*2,6,1.4,2),side:dir}:{side:dir},wide:1,z:2}:m),...r>.3?all3(i=>i).reduce((q,i)=>{const home=[-2,72,82][i],chase=X+
(dir>0?74+i*11:-2-(2-i)*11),t=f<71?go(f,36,60):(f<126,1),prev=X+74+i*11,next=X-2-(2-i)*11,w=f<71?lerp2(home,prev,t):f<100?lerp2(prev,next,go(f,74,98)):f<126?next:lerp2((f<150,next),
home,go(f,128,164));return q[`m${i}x`]=clamp(w,-19+i*10,78+i*10)-SLOT[i]-Math.round(X),q},{}):{}}},bg:(d,f,P)=>sunk(d,bump(f,22,34,172,184),8,l=>robot(l,38+P.dx,55,f)),fx:(d,f,P)=>{
if(f>36&&f<164)for(let i=0;i<3;i++){const k=(f+i*4)%12;raw(d,38+P.dx+(f<71||f>126?-20-k:20+k)+0,55-(i+k)%3,"#8f8bab")}}});const placard=(d,x,y,k,draw2,w=17)=>{const l=layer();part(
l,q=>rect(q,x,y-12,1,14),[WOOD[1]],{tidy:!1}),part(l,q=>rect(q,x-(w>>1),y-24,w,12),[PAPER],{tidy:!1}),draw2(l,x-(w>>1),y-24),lower(d,l,28*(1-k))};add("strike",EGG,"Has a labour dis\
pute",{len:208,once:1,keep:1,pose:f=>{const g=f>182?207-f:f,Q=setDown(g,2,26,[-8,74,90]),on=f>28&&f<140,w=bump(f,134,142,150,162),c=f<150?ramp(f,140,150):1,R=seek({cy:9},lerp2(24,8,
c)+5,49);return{...Q,a1:R.a1*w,b1:R.b1*w,eye:f>60&&f<64?"shut":on?f>90?"sad":"slit":"calm",lx:f%60<30?-1:1,ear:on&&f%24<3?2:0,say:f>126&&f<146?"puh":on&&f>90?"wave":"",tail:Math.round(
2*wave(f,4)),m:Q.m.map((m,i)=>f>26&&f<182?on?{up:0,arms:"up",open:(f>>2)%3===i,wide:0}:{happy:1,arms:f<170?"up":0}:m)}},fx:(d,f,P,o)=>{const k=bump(f,26,36,146,158),b=i=>-Math.round(
2*Math.abs(Math.sin((f+i*4)/5)))*(k>=1?1:0);k>0&&(placard(d,-8,48+b(0),k,(l,x,y)=>word(l,x+4,y+4,"MORE!","#c22c4b"),27),placard(d,74,48+b(1),k,(l,x,y)=>{const c2=layer();ITEMS.cheese(
c2,x+8,y+10),c2.forEach((v,i)=>{v&&(l[i]=v)})},18),placard(d,93,47+b(2),k,(l,x,y)=>word(l,x+5,y+4,"NO",INK),17));const c=ramp(f,140,150),s=ramp(f,172,182);if(c>0&&s<1){const l=layer();
ITEMS.cheese(l,lerp2(24,8,c),55),lower(d,l,12*s),f<162&&paws(d,P,o)}}}),add("dot",EGG,"Has nearly got it",{len:184,once:1,keep:1,pose:f=>{const[x,y]=DOT(f),near=f>118&&f<150,s1=bump(
f,44,47,50,58),s2=bump(f,82,85,88,96),hit=bump(f,138,142,158,170),s=Math.max(s1,s2);return{...s>0?part2(seek({},s1>0?4:8,50),s):hit>0?part2(seek({},27,29),hit):{},lx:clamp((x-29)/14,
-1,1),ly:y>40?1:y<26?-1:0,hx:clamp((x-29)/20,-1,1),eye:hit>.8?"shut":near?"cross":f<6||f>170?"calm":f>60&&f<64?"shut":"open",say:near?"wave":"",back:s*.5,tail:f<138?Math.round(3*wave(
f,9)):0,sq:hit>.6&&f<146?1:0,m:all3(i=>({gx:x<20?-1:0,up:near,happy:f>146&&f<172}))}},fx:(d,f)=>{const[x,y]=DOT(f);f>4&&f<142&&(rect(d,x-1,y-1,3,3,"#ff2d4d66"),rect(d,x,y,1,1,"#ff2\
d4d"),raw(d,x-1,y,"#ff2d4d"),raw(d,x+1,y,"#ff2d4d"),raw(d,x,y-1,"#ff2d4d"),raw(d,x,y+1,"#ff2d4d")),f>141&&f<147&&star(d,27,26,3)}});const DOT=f=>[keys(f,[4,-26],[20,-10],[30,-16],[
42,2],[50,2],[54,-20],[70,-4],[80,7],[88,7],[92,-14],[104,4],[118,29]),keys(f,[4,55],[20,50],[30,55],[42,52],[50,52],[54,34],[70,54],[80,52],[88,52],[92,40],[104,26],[118,26])];add(
"cucumber",EGG,"Did not see that vegetable come",{len:152,once:1,keep:1,pose:(f,o)=>{const c=f>20&&f<62,x=f<30?lerp2(52,88,ramp(f,8,24)):f<62?lerp2(88,80,ramp(f,34,44)):f<90?90:lerp2(
90,52,ramp(f,118,138)),l=go(f,60,66),t=ramp(f,70,92),j=f>70&&f<92?arc(t):0,h=f>=92&&f<98;return{by:-Math.round((44-tall(o))*j),sq:h?3:0,dent:h?1:0,cy:h?2:0,puff:f>68&&f<96?3:0,back:f>
68&&f<96?-.6:0,lift:f>68&&f<100?2:0,hx:3*l*(1-go(f,98,110)),fx:2*l*(1-go(f,98,110)),lx:f>58&&f<104?1:-.3,ly:f>58&&f<104?1:0,a1:-7*j,b1:2*j,a2:6*j,b2:4*j,eye:f>66&&f<98?"wide":f>98?
f<104?"shut":"slit":"calm",say:f>68&&f<96?"yell":f>118?"chew":"",m0q:h?3:0,m1q:h?3:0,m0x:6*bump(f,10,20,126,140),m1x:6*bump(f,10,20,126,140),m2x:x-52,m:[{up:f>70&&f<96,wide:f>70&&f<
96},{up:f>70&&f<96,wide:f>70&&f<96},f>8&&f<24?{...legs(f,6,1.6,2),side:-1,z:2}:f>34&&f<44?{...legs(f,6,.8,2),side:1,z:2}:f>118&&f<138?{...legs(f,6,1.6,2),z:2}:{z:f>8&&f<138?2:0,happy:f>
74&&f<118,side:0,arms:f>78&&f<110?"up":0}]}},fx:(d,f)=>{const k=ramp(f,24,40),s=ramp(f,124,138);if(k>0&&s<1){const l=layer(),x=lerp2(92,70,k);part(l,q=>{ell(q,x,53,7,2.6)},["#2f7a3\
6","#56b552","#b4ec90"],{n:1});for(let i=-4;i<5;i+=3)rect(l,x+i,53,1,1,"#2f7a36");lower(d,l,9*(1-k)+9*s)}}});const toaster=(d,k,f,glow)=>sunk(d,k,24,l=>{part(l,q=>blob(q,[[10,40],[
15,37],[61,37],[67,40],[69,52],[65,55.9],[12,55.9],[8,52]]),SILVER,{n:3}),rect(l,14,39,49,2,glow?"#ff7a1f":INK),rect(l,14,40,49,1,glow&&f%8<4?"#ffd166":INK),part(l,q=>rect(q,69,42+
(glow?6:0),4,3),REDS,{tidy:!1}),rect(l,18,50,41,1,SILVER[0]);for(const x of[16,57])part(l,q=>rect(q,x,55,5,1),[INK],{ink:null})}),TOAST=["#8a4f1d","#c98440","#e9b26c"];add("loaf",EGG,
"Is done on both sides",{len:176,once:1,keep:1,pose:f=>{const i=go(f,30,44),o=f>104?1:0,j=f>104&&f<126?arc((f-104)/22):0,d=o?0:5*i;return{by:Math.round(d-30*j),eye:f>46&&f<104?f>88?
"shut":"happy":f>=104&&f<124?"open":f>130&&f<160?"slit":"calm",say:f>46&&f<104?"smile":f>130?"smug":"",sq:f>125&&f<130?2:0,lift:j,a1:-3*j,a2:3*j,m:all3(()=>({happy:f>134}))}},post:(d,f,P,o)=>{
const k=ramp(f,60,100)*(1-ramp(f,138,168)),up=f>130,l=k>0?recast(d,o,TOAST,(x,y)=>hash(x*3+y*17)*.3+(up?(76-x)/80:(y+4-P.by)/60)<k*1.1):d.slice(),g=bump(f,8,26,128,146);return toaster(
l,g,f,f>46&&f<104),f>70&&f<104&&steam(l,f,38,20,3,16),f>102&&f<118&&star(l,74,36,f<110?3:1),f>106&&f<150&&steam(l,f,40,14,2,14),l}});const boot=(d,x,y,n=0)=>inked(d,x-4,y-8,n%2?[".\
..###","...###","...###",".#####","######","dddddd"]:["###...","###...","###...","#####.","######","dddddd"],{"#":"#a8703c",d:"#5f3a1e"});add("serenade",EGG,"Sings to the moon. The\
 neighbours send shoes",{len:200,once:1,keep:1,pose:f=>{const s=f>34&&f<142?1:0,hit=f>128&&f<134,q=s&&f%32<24?3+Math.sin(f/3)*.6:0;return{mouth:hit?0:q,hy:q?-2:0,hx:0,eye:hit?"x":s?
"shut":f>142&&f<180?"slit":"calm",back:q?.5:0,lift:s,tail:s?Math.round(3*wave(f,5)):0,a2:0,sq:hit?2:0,say:f>150&&f<184?"smug":"",m:all3(i=>({open:q>0&&f>60,shut:q>0&&f>60,up:f>100&&
f<142&&!q}))}},bg:(d,f,P,o)=>{o.plain&&(sunk(d,bump(f,4,30,170,196),84,l=>{part(l,q=>ell(q,66,-14,11,11),["#d9c878","#fff3b8","#ffffff"],{ink:null}),ell(l,62,-16,2.4,2,"#e8d890"),ell(
l,69,-9,1.8,1.6,"#e8d890")}),sunk(d,bump(f,0,16,180,197),44,l=>{for(const y of[22,40])part(l,q=>rect(q,-26,y,124,3),WOOD,{tidy:!1});for(let x=-26;x<100;x+=9)part(l,q=>poly(q,[[x,16],
[x+3.5,12],[x+7,16],[x+7,56],[x,56]]),WOOD,{n:1,tidy:!1})}))},fx:(d,f)=>{notes(d,f,2,20,3,38,160),[58,84,108,118].forEach((a,i)=>{const t=ramp(f,a,a+20),T=[[-6,55],[4,55],[-15,55],
[18,22]][i];if(t<=0)return;let x=lerp2(T[0]-22,T[0],t),y=lerp2(-56,T[1],t*t);if(i===3&&f>a+20){const u=ramp(f,a+20,a+34);x=lerp2(18,-24,u),y=lerp2(22,55,u)-10*arc(u)}const l=layer();
boot(l,x,Math.min(55,y),i),lower(d,l,12*ramp(f,172,184))})}});const door=(l,open)=>{part(l,q=>rect(q,7,-8,44,64),["#2c5c50","#3f8f7a","#79c9b2"],{n:2});for(const y of[-3])part(l,q=>rect(
q,13,y,32,20),["#23493f","#357a68"],{ink:null});part(l,q=>ell(q,46,24,1.6,1.6),GOLD,{tidy:!1})};add("flap",EGG,"Fits through, up to a point",{len:192,once:1,keep:1,pose:f=>{const on=f>
30&&f<150,p=on&&f>50&&f<134,s=p&&f%12<5?1:0,g=bump(f,32,44,140,152);return{hx:-1*g-s,eye:p?s?"shut":f>90&&f<110?"sad":"calm":"calm",say:s?"wave":"",ch:2*g,sq:0,back:g,dx:0,m1x:26*g,
m2x:28*g,m0x:0,m:[{},...[1,2].map(i=>g>0&&g<1?{...legs(f,6,1.8,2),side:f<90?-1:1}:g?{side:1,a:[-3-s,0],b:[3,0],shut:s,z:2}:{})]}},fx:(d,f,P,o)=>{const k=bump(f,6,30,152,178);if(!(k<=
0)){if(sunk(d,k,66,l=>{door(l)}),k>=1&&P.back>0){const t=layer(),from=Math.round(lerp2(38,8,clamp(P.back*1.5))+34)*136;inFrame(P.dx,P.dy,0,38,43,()=>onCat(P,()=>{part(t,l=>poly(l,SKULL(
P.ch).map(([i,j])=>[headAt(P)[0]+i*1.16,headAt(P)[1]+j*1.2])),[INK2],{tidy:!1}),head(t,P,o,toneOf(o))}));const cut=12240;t.forEach((c,i)=>{c&&i<cut&&i>=from&&(d[i]=c)})}if(f>60&&f<
134&&f%12<5)for(const[x,y]of[[8,24],[50,26],[9,44]])star(d,x,y,1,"#fff3c4")}}});const VASE=l=>blob(l,[[24,8],[27,13],[19,24],[19,36],[26,42.6],[50,42.6],[57,36],[57,24],[49,13],[52,
8]]);add("liquid",EGG,"Is a liquid",{len:200,once:1,keep:1,pose:f=>{const s=go(f,2,12)*(1-go(f,186,198)),k=go(f,40,80)*(1-go(f,136,172));return{sit:s,by:Math.round(-25*bump(f,14,34,
34.1,34.2)+(f>34&&f<176?lerp2(-25,24,k):f>=176?-25*(1-go(f,176,188)):0)),eye:"calm",a1:-2,a2:2,b1:3*bump(f,14,30,178,190),b2:3*bump(f,14,30,178,190),m:all3(()=>({up:f>14&&f<184,wide:f>
60&&f<70}))}},post:(d,f,P,o)=>{const r=bump(f,10,34,172,190),l=without(P,o),shape=layer();VASE(shape);const k=go(f,40,80)*(1-go(f,136,172)),C=toneOf(o),inn=f>=34&&f<176,jar=layer();
r>0&&(part(jar,VASE,["#7fb4d8","#cfeaff33","#ffffff"],{tidy:!1,n:1}),jar.forEach((c,i)=>{c&&c!==INK&&c!=="#ffffff"&&(jar[i]="#cfeaff30")}));const cat=alone(P,o),rim2=5984;let hatted=null;
if(!inn)cat.forEach((c,i)=>{c&&(l[i]=c)});else{if(cat.forEach((c,i)=>{c&&i<rim2&&(l[i]=c)}),k>0){const lev=lerp2(44,9,k),t=layer(),s=part(t,q=>{VASE(q);for(let i=0;i<Math.max(0,Math.
round(lev+34))*136;i++)q[i]=null},C[0],{n:3});if(dyed(t,s,C[0],q=>{for(const[x,y]of[[26,20],[44,18],[32,34],[48,32]])curve(q,[[x,y],[x+5,y+2],[x+6,y+7],[x+2,y+9]],2.4,2.4)},C[1]),k>
.55){face(t,38,26,{...REST,eye:f%48>44?"shut":"calm",lx:0,say:"chew"},o,C);for(const x of[24,52])part(t,q=>ell(q,x,34,4,3.4),C[5]||PAW,{n:1}),row(t,x,34,PK,[-1,0,3,2],[-2,-2],[0,-2],
[2,-2])}for(let i=0;i<t.length;i++)t[i]&&shape[i]&&(l[i]=t[i])}const hat=wears(o).find(q=>HATS[q]),low=headAt(P)[1]+P.by;if(hat&&low>13){const h=HATS[hat],t=layer();if(typeof h=="f\
unction")h(t,38,13,{x:38,y:13,P,o,C});else{const[rows,c,pal,down=0]=h;inked(t,38-c,9-rows.length+down,rows,pal)}hatted=t}}if(r>0){const v=layer();jar.forEach((c,i)=>{c&&(v[i]=c)}),
rect(v,23,22,2,10,"#ffffffaa"),rect(v,26,17,1,3,"#ffffffaa");const off=Math.round(60*(1-r))*136;for(let i=0;i+off<l.length-408;i++)if(v[i]){const c=v[i];c.length>7&&l[i+off]||(l[i+
off]=c)}}return hatted?.forEach((c,i)=>{c&&(l[i]=c)}),l}}),add("maneki",EGG,"Brings luck. Coins only",{len:176,once:1,keep:1,pose:f=>{const s=go(f,6,20)*(1-go(f,154,170)),w=f>40&&f<
142&&f%16<8?1:0,k=bump(f,24,36,142,154);return{sit:s,a1:-7*k,b1:-15*k+5*w,eye:f>34&&f<146?"happy":"calm",say:f>34&&f<146?"smile":"",lift:s,m:all3(()=>({up:f>24&&f<150,happy:f>90&&f<
140}))}},post:(d,f,P,o)=>{const k=bump(f,22,36,140,154)*1.3;return k>0?recast(d,{...o},["#b57614","#ffc93d","#fff3b0"],(x,y)=>(44-y)/60+.1*hash(x+y*3)<k):d},bg:(d,f)=>{for(let i=0;i<
9;i++){const k=f-44-i*8,b=ramp(f,130+i*2,142+i*2),x=[-14,70,2,84,-22,96,-6,76,10][i];if(k<0||b>=1)continue;const t=ramp(k,0,20),hop=k<20?0:7*Math.abs(Math.sin((k-20)/10*Math.PI))*Math.
max(0,1-(k-20)/22);ITEMS.coin(d,Math.round(lerp2(lerp2(38,x,t),38,b)),Math.round(lerp2(lerp2(38,55,t*t)-34*arc(t)-hop,40,b)-14*arc(b)))}},fx:(d,f)=>{f>36&&f<146&&twinkle(d,f,[[12,6,
0],[62,12,16],[56,38,32]])}}),add("lion",EGG,"Opens the film",{len:152,once:1,keep:1,pose:f=>{const r=Math.max(bump(f,50,56,70,76),bump(f,88,94,110,118));return{mouth:r>.3?1.6*r:0,
hy:r>.3?-1:0,eye:r>.3?"shut":f>34&&f<128?"slit":"calm",lx:0,ch:f>30&&f<130?1:0,m:all3(i=>({up:0,wide:r>.5,happy:f>120&&f<136}))}},bg:(d,f)=>sunk(d,bump(f,6,26,130,148),92,l=>{part(
l,q=>ell(q,38,14,40,40),GOLD,{n:2}),part(l,q=>ell(q,38,14,34,34),["#14131f","#211f33"],{tidy:!1});for(let i=0;i<18;i++){const a=i/18*TAU;ell(l,38+Math.cos(a)*37,14+Math.sin(a)*37,1.2,
1.2,GOLD[0])}}),fx:(d,f)=>{const a=bump(f,52,55,68,73),b=bump(f,90,93,108,114),k=Math.max(a,b);k>.2&&says(d,6,14,"MEW",k,-1)}}),add("sawn",EGG,"Is sawn in half, and dozes off",{len:208,
once:1,keep:1,pose:f=>{const z=bump(f,96,110,150,160),P={};return{...breathe(f),hy:Math.round(2*z),eye:f>98&&f<156?"shut":f>60&&f<92?"slit":"calm",say:f>170?"smug":"",tail:f>112&&f<
140?Math.round(3*wave(f,8)):Math.round(wave(f,2)),m:all3(i=>({wide:f>104&&f<146,up:f>40&&f<94}))}},post:(d,f,P,o)=>{const k=Math.round(11*go(f,100,112)*(1-go(f,146,158))),l=layer(),
cut=43,t=d.slice(),b=bump(f,10,34,168,192),y=-Math.round(82*(1-b)),sc=(x0,x1)=>{part(t,q=>rect(q,x0,14+y,x1-x0,29),PLUM,{n:2,tidy:!1})};if(b>0){sc(35,43),sc(43,51);for(const x of[38,
46])star(t,x,28+y,2,GOLD[1])}for(let i=0;i<t.length;i++){if(!t[i])continue;const x=i%136,r=i/136|0,v=x+(x-30<cut?-k:k);v>=0&&v<136&&(l[r*136+v]=t[i])}if(b>0)for(const x of[38,47])for(let v=-34,
e=13+y-48*bump(f,34,42,160,168);v<e;v++)raw(l,x,v,"#cfc8ff");const s=bump(f,48,60,90,98);if(s>0){const u=f>60&&f<90?7*Math.sin((f-60)/10*TAU):0,yy=Math.round(lerp2(-40,lerp2(10,36,
ramp(f,60,90)),s));part(l,q=>{rect(q,26+u,yy,34,4)},SILVER,{tidy:!1});for(let x=27;x<59;x+=3)rect(l,x+u,yy+4,2,1,SILVER[0]);for(const m of[25,60])part(l,q=>rect(q,m+u-1,yy-3,3,9),WOOD,
{tidy:!1});if(f>62&&f<90)for(let i=0;i<3;i++){const z=(f+i*4)%12;raw(l,43+(i-1)*z,yy+6+z*.8,CARD[2])}}return l}}),add("xray",EGG,"Goes through security",{len:200,once:1,keep:1,pose:f=>({
...breathe(f),eye:f%60>56?"shut":"calm",lx:f<100?-1:1,say:f>150?"smug":"",tail:Math.round(wave(f,3)),m:all3(i=>({up:f>60&&f<150,wide:f>100&&f<130&&i===1}))}),fx:(d,f,P,o)=>{const X=keys(
f,[30,-22],[86,14],[110,14],[140,34],[160,34],[186,72]),k=go(f,6,26)*(1-go(f,184,198)),l=layer(),y0=8,y1=45,w=30;part(l,q=>{rect(q,X,y0-3,w,y1-y0+6);for(const x of[2,w-5])rect(q,X+
x,y1+3,3,7)},GREY,{tidy:!1});for(const x of[3,w-4])part(l,q=>ell(q,X+x,54,2,2),[INK2],{tidy:!1});rect(l,X+2,y0-1,w-4,y1-y0+2,"#0f2338");const b=layer(),B="#bfeaff",D="#6fb4d8";alone(
P,o).forEach((c,i)=>{c&&(b[i]=c===INK?"#2c5a80":"#1b3f60")});const[hx,hy]=[29+P.hx,28];ell(b,hx,hy,8,6.4,B);for(const m of[-1,1])ell(b,hx+m*4,hy,2.2,2.2,"#0f2338"),rect(b,hx+m*7-1,
hy-9,2,4,B);rect(b,hx-4,hy+5,9,4,B);for(let i=-3;i<5;i+=2)rect(b,hx+i,hy+6,1,3,"#0f2338");curve(b,[[38,25],[48,17],[58,26],[60,44]],2,1.4,B);for(let i=0;i<4;i++)curve(b,[[41+i*4,23+
i],[40+i*4.4,30],[41+i*4,35+i*.4],[41+i*4,35+i*.4]],1,1,D);rect(b,25,38,8,1,D);for(const[x,y,r]of[[44,38,[".##...#","######.","######.",".##...#"]],[51,33,[".##.","#..#","#..#",".#\
#."]],[40,31,["###..","#.###","###.#"]],[53,38,["..#",".##","###","###"]]])art(b,x,y,r,{"#":"#ffd166"});for(let i=0;i<b.length;i++){const x=i%136-30,y=(i/136|0)-34;b[i]&&x>=X+2&&x<
X+w-2&&y>y0-2&&y<=y1&&(l[i]=b[i])}const s=y0-1+f*.7%(y1-y0+1);rect(l,X+2,s,w-4,1,"#7be0c4aa"),lower(d,l,62*(1-k))}}),add("dejavu",EGG,"Has seen this mouse before",{len:176,once:1,keep:1,
pose:f=>{const p=f%56,on=f<112;return{eye:on?p>40&&p<44?"shut":"calm":f<150?"open":"slit",lx:on?lerp2(-1,1,clamp((p-8)/36)):f<150?0:-.3,ear:f>112&&f<118?2:0,tail:Math.round(wave(f,
2)),say:f>150?"puh":"",m:all3(()=>({gx:on?p<26?-1:1:0,wide:f>112&&f<148}))}},fx:(d,f)=>{if(f<108){const p=f%54,x=-46+p*3.1;p<53&&extra(d,x,57,{...legs(f,6,1.5,3),side:-1,ramp:["#1f\
1d30","#3b3858","#676393"]})}},post:(d,f)=>{if(!(f>112&&f<146))return d;const l=layer(),g=f-112;for(let c=0;c<17;c++){const h=(g*(1.4+hash(c)*1.6)+hash(c+9)*60)%110-20;for(let j=0;j<
9;j++){const y=h-j*4,x=-28+c*8;y>-34&&y<55&&art(l,x,y,[["##",".#","##"],["#.","##",".#"],[".#","##","#."]][(c+j+(g>>2))%3],{"#":j?j<4?"#3fae5a":"#1f6b36":"#d2ffb0"})}}for(let y=0;y<
92;y++){const s=(g<8||g>26)&&hash(y*3+(g>>1))>.72?Math.round((hash(y+g)-.5)*14):0;for(let x=0;x<136;x++){const c=d[y*136+x];c&&x+s>=0&&x+s<136&&(l[y*136+x+s]=c)}}return l}}),add("s\
umo",EGG,"Is unbeaten, and has not moved yet",{len:200,once:1,keep:1,pose:f=>{const g=f>172?199-f:f,Q=setDown(g,2,26,[-10,72,84]),st=f>34&&f<66,s=st?(f-34)%16:0,c1=f>78&&f<100,c2=f>
118&&f<140,x=f<78?-10:f<86?lerp2(-10,12,ramp(f,78,86)):f<100?lerp2(12,-16,ramp(f,87,97)):f<118?-16:f<124?lerp2(-16,12,ramp(f,118,124)):f<142?lerp2(12,-20,ramp(f,125,136)):lerp2(-20,
-10,ramp(f,158,170)),y=f>87&&f<97?-12*arc(ramp(f,87,97)):f>125&&f<136?-18*arc(ramp(f,125,136)):st&&s<8?-3*arc(s/8):0,hit=f>85&&f<90||f>123&&f<129,dn=f>136&&f<156,fly=f>87&&f<97||f>
125&&f<136;return{...Q,hx:hit?1:0,ch:hit?2:0,eye:f>104&&f<112||hit?"shut":f>30&&f<170?"slit":"calm",mouth:f>102&&f<114?3*bump(f,102,106,110,114):0,lx:-1,say:f>142&&f<172?"smug":"",
b1:st&&s>8?-4*arc((s-8)/8):0,m0x:Q.m0x+x+10,m0y:y,m0q:dn?4:0,m:Q.m.map((m,i)=>f>26&&f<172?i?{up:0,gx:-1,open:hit,arms:f>140&&f<160?"up":0,happy:f>140&&f<160}:fly?{wide:1,arms:"up",
z:2}:f>78&&f<86||f>118&&f<124?{...legs(f,4,2,2),side:-1,z:2}:{side:0,arms:dn?0:"out",z:2,shut:dn}:m)}},onHead:(d,x,y,f,P,o)=>{const k=bump(f,26,34,164,170);if(k>0&&!tall(o)){const l=layer();
inked(l,x-3,y-11+Math.round(6*(1-k)),["..##...",".####..","######.","..###.."],{"#":INK2}),l.forEach((c,i)=>{c&&(k>=1||!d[i])&&(d[i]=c)})}},bg:(d,f)=>{sunk(d,bump(f,22,32,164,172),
5,l=>{const r=Math.round(64*bump(f,30,40,154,164));r>0&&(rect(l,-27,56,r,1,WOOD[2]),rect(l,101-r,56,r,1,WOOD[2]));for(const x of[-27,98])part(l,q=>rect(q,x,52,4,5),WOOD,{tidy:!1})}),
f>87&&f<93&&star(d,12,40,3),f>125&&f<131&&star(d,12,38,3)}}),add("keyspam",EGG,"Writes something, by lying down",{len:184,once:1,keep:1,pose:f=>{const g=f>158?183-f:f,Q=setDown(g,2,
26,[-2,74,86]),k=bump(f,24,32,150,158),n=bump(f,40,56,132,146);return{...Q,cy:Q.cy-Math.round(4*k),nap:n,a2:3*n,b2:2*n,eye:n>.5?"shut":f>34&&f<44?"slit":"calm",sq:f>56&&f<60?2:0,puff:n&&
wave(f,3)>0?1:0,say:n>.5?"smile":f>148?"smug":"",m:Q.m.map((m,i)=>f>26&&f<158?{wide:f>62&&f<130,up:f>62&&f<130,arms:f>80&&f<126?i?"up":"out":0,open:f>80&&f<126&&(f>>2)%3===i}:m)}},
bg:(d,f)=>{const k=bump(f,22,32,150,158);sunk(d,k,8,l=>{part(l,q=>rect(q,10,52,57,4),GREY,{tidy:!1});for(let i=0;i<9;i++)part(l,q=>rect(q,12+i*6,50+(f>50&&i<6?1:0),5,2),CHINA,{ink:null})}),
sunk(d,bump(f,18,34,150,164),60,l=>{part(l,q=>rect(q,-28,-4,36,28),GREY,{tidy:!1}),rect(l,-26,-2,32,24,"#14233a"),part(l,q=>{rect(q,-12,25,4,30),rect(q,-18,54,16,2)},GREY,{tidy:!1});
const n=clamp((f-56)/1.1,0,40);for(let i=0;i<n;i++){const r=Math.floor(i/8);r<4&&word(l,-25+i%8*4-(i%8,0),r*6,i<26?"J":"K","#7be0c4")}n<32&&f%16<8&&rect(l,-25+Math.floor(n)%8*4,Math.
floor(n/8)*6+4,3,1,WHITE)})}});const saucer=(d,x,y,f)=>{part(d,l=>ell(l,x,y-5,8,6),["#7fb4d8","#cfeaff",WHITE],{tidy:!1,n:1}),part(d,l=>ell(l,x,y,19,5),SILVER,{n:2});for(let i=-2;i<
3;i++)rect(d,x+i*7,y+1,2,1,(f+i*3)%12<6?"#ffd166":"#c22c4b")};add("steal-ufo",EGG,"Is too heavy for them",{len:200,once:1,keep:1,pose:f=>{const b=f>46&&f<150,u=go(f,56,84)*(1-go(f,
136,150)),pull_=f>84&&f<136,s=pull_&&f%6<3?1:0,d9=Math.round(9*go(f,52,58)*(1-go(f,160,176))),dn=f>=150&&f<160;return{cy:d9,puff:b?1+s:0,back:b?-.5:0,lift:b?1.6:0,tail:s,ear:s,eye:b?
f>100&&f<104?"shut":pull_?"slit":"open":"calm",ly:b?-1:0,lx:0,say:f>110&&f<176?"smug":"",m0x:-16*go(f,48,60)*(1-go(f,160,176)),m1x:26*go(f,48,60)*(1-go(f,160,176)),m2x:22*go(f,48,60)*
(1-go(f,160,176)),m0y:-Math.round(36*u+2*s*u),m1y:-Math.round(26*u-s*u),m2y:-Math.round(44*u+s*u),m0q:dn?3:0,m1q:dn?3:0,m2q:dn?3:0,m:all3(i=>u>.05?{arms:"up",wide:1,z:2}:f>160&&f<176?
{...legs(f,6,1.4,2),side:i?1:-1}:{up:f>10&&f<60})}},bg:(d,f)=>{if(bump(f,40,46,148,154)>0)for(let y=-14;y<56;y++){const w=10+(y+14)*.62;rect(d,38-w,y,w*2+1,1,(y+(f>>1))%8<2?"#d2ffb\
055":"#9fe87a30")}},fx:(d,f)=>{const y=-20+Math.round(1.5*Math.sin(f/6))-Math.round(26*(1-bump(f,8,34,160,192))),s=f>158&&f<164?1:0,l=layer();saucer(l,38,y-s,f),l.forEach((c,i)=>{c&&
(d[i]=c)})}});const BULBS=["#ff4d6d","#ffd166","#4fd18b","#6cc4ec","#b496f5"];add("steal-rave",EGG,"Is at the party in body only",{len:160,once:1,keep:1,pose:f=>{const on=f>26&&f<138,
b=on&&f%12<4?1:0,h=on?5*Math.abs(Math.sin(f/12*Math.PI)):0;return{cy:b,hy:b,sq:b,eye:f>144?"slit":"calm",tail:on?f%24<12?3:-3:0,lift:on?1.8:0,b1:on&&f%12<6?-2:0,say:"chew",m0y:0,m0q:b,
m1q:b,m2q:b,shades:f>14&&f<150?1:0,shadesUp:68*(1-bump(f,16,27,137,148)),m:all3(i=>({arms:on&&(f+i*4)%24<12?"up":on?"out":0,lean:on?f%24<12?1:-1:0,happy:on})),...h?{}:{}}},bg:(d,f)=>{
const y=lerp2(-60,-20,bump(f,6,24,138,154));if(!(y<-58)){if(f>26&&f<138)for(let i=0;i<5;i++){const a=Math.PI*(.14+i*.18)+.16*Math.sin(f/9+i),c=BULBS[(i+(f>>3))%5];for(let j=12;j<12+
48*bump(f,26,34,129,138);j++)for(let w=-Math.floor(j/16);w<=j/16;w++){const u=38+Math.cos(a)*j+w,v=-20+Math.sin(a)*j;v<56&&Math.round(u+v)%2&&raw(d,u,v,c+"55")}}for(let v=-34;v<y-8;v++)
raw(d,38,v,"#cfc8ff");part(d,l=>ell(l,38,y,8,8),SILVER,{tidy:!1});for(let i=-6;i<7;i+=3)for(let j=-6;j<7;j+=3)i*i+j*j<50&&rect(d,38+i,y+j,2,2,(i+j*2+(f>>2))%4===0?BULBS[Math.abs(i+
j+(f>>2))%5]:(i+j)%2?"#dfe3f2":"#9a9db8")}},fx:(d,f)=>{notes(d,f*2,-6,34,2,52,284)}}),add("steal-mona",EGG,"Hangs in the museum",{len:184,once:1,keep:1,pose:f=>{const g=f>158?183-f:
f,Q=setDown(g,2,26,[-14,78,90]),on=f>36&&f<148;return{...Q,hy:0,lx:on?f<90?-1:1:-.3,eye:f>88&&f<92?"shut":on?"slit":"calm",say:on?"smug":"",a2:0,m:Q.m.map((m,i)=>f>26&&f<158?{up:1,
gx:i?-1:1,open:f>60&&f<70+i*4,arms:f>100&&i===1&&f<130?"up":0}:m)}},bg:(d,f)=>sunk(d,bump(f,18,34,148,160),78,l=>{part(l,q=>rect(q,8,-4,60,60),GOLD,{n:3}),rect(l,12,0,52,52,"#5d7a6\
6"),rect(l,12,22,52,30,"#6d6440"),curve(l,[[12,26],[24,14],[30,30],[64,18]],3,3,"#8aa07a"),curve(l,[[44,24],[52,30],[56,34],[62,46]],2,3,"#b59b62")}),fx:(d,f)=>{sunk(d,bump(f,18,34,
148,160),78,l=>{part(l,q=>rect(q,8,51,60,5),GOLD,{n:1}),rect(l,30,52,17,3,INK),rect(l,32,53,13,1,GOLD[1])});for(const[a,x]of[[62,-14],[92,78],[116,90]])f>=a&&f<a+5&&star(d,x,40,5-(f-
a),WHITE)}});const plane=(d,x,y,f,o)=>{part(d,l=>{rect(l,x-8,y-3,17,4),rect(l,x+7,y-7,3,5)},REDS,{tidy:!1}),part(d,l=>rect(l,x-5,y+2,11,2),GOLD,{tidy:!1}),rect(d,x-10,y-4+(f%4<2?0:
2),1,f%4<2?7:3,"#dfe3f2")},ROPE=["#a87c4a","#d9b27c","#f0d6a8"],lit=(l,x,y,n)=>rect(l,x,y,2,2,n%3?"#ffd95e":"#6a4a86"),post=l=>{part(l,q=>poly(q,[[27,30],[49,30],[49,40],[53,40],[53,
48],[57,48],[57,60],[19,60],[19,48],[23,48],[23,40],[27,40]]),ROPE,{n:2,tidy:!1});for(const[x,y,w]of[[28,34,20],[28,37,20],[24,44,28],[20,52,36]])rect(l,x,y,w,1,ROPE[0]);for(const[
x,y,w]of[[23,40,31],[19,48,39]])rect(l,x,y,w,1,"#8d5fc0");part(l,q=>{ell(q,38,53,4,4.4),rect(q,34,53,9,6)},["#3a2748"],{tidy:!1}),part(l,q=>rect(q,17,27,43,3),PLUM,{tidy:!1})},town=(d,k)=>{
if(k>0)for(const[x,w,h,n]of[[-16,11,20,1],[-4,13,31,2],[62,12,26,4],[75,14,17,5]]){const l=layer();part(l,q=>rect(q,x,57-h,w,h+3),["#33365a","#474b70","#666b94"],{n:2,tidy:!1});for(let j=0;61-
h+j*5<54;j++)for(let i=0;i<2;i++)lit(l,x+2+i*(w-6),60-h+j*5,n+i*2+j);lower(d,l,(h+3)*(1-k))}};add("steal-kong",EGG,"Has climbed the scratching post",{len:208,once:1,keep:1,pose:f=>{
const g=f>184?207-f:f,Q=setDown(g,2,24,[-6,74,86]),h=Math.round(29*bump(f,24,46,164,184)),s=[78,118].map(a=>bump(f,a-4,a,a+3,a+12)).reduce((a,b)=>Math.max(a,b)),P=part2(seek({cy:Q.
cy-h},9,7),s),r=bump(f,48,54,62,68);return{...Q,...P,cy:Q.cy-h,hy:r>.3?-1:0,mouth:3*r,eye:r>.3?"shut":f>68&&f<140?"mad":f>146&&f<180?"slit":"calm",lx:f>86&&f<108||f>126&&f<142?1:-1,
lift:f>44&&f<160?2:0,tail:Math.round(2*wave(f,5)),m:Q.m.map((m,i)=>f>24&&f<184?{up:1,wide:f>70&&f<140,open:i===1&&f>74&&f<136}:m)}},bg:(d,f)=>{const h=29*bump(f,24,46,164,184);if(town(
d,bump(f,12,34,172,190)),h>0){const l=layer();post(l),lower(d,l,29-h)}if(f>66&&f<142){const t=(f-66)/76,a=t*TAU*2+Math.PI*.1,x=38+54*Math.cos(a),y=-10+10*Math.sin(a),l=layer(),e=f<
74?24*(1-ramp(f,66,74)):f>132?24*ramp(f,132,141):0;plane(l,clamp(x,-18,92),y-e*1.6,f),mouse(l,clamp(x,-18,92)+1,y-3-e*1.6,{bare:1,wide:f>76&&f<90||f>116&&f<130}),l.forEach((c,i)=>{
c&&(d[i]=c)})}}}),add("fits",TOYS,"Fits. The chin does, at least",{len:128,item:"box",at:[2,55],pose:f=>{const g=f>100?127-f:f,k=clamp(go(g,2,14)),up=go(g,12,22),n=f>30&&f<98;return{
...twoLeft(k),by:0,hx:-4*up,hy:3*up,fx:-1*up,lx:-1,ly:up,a1:-7*up,b1:1*up,eye:n?f>60&&f<64?"shut":"slit":"calm",say:n?"smug":"",tail:Math.round(wave(f,128/48)),m0x:-8*k,m:[{...f>2&&
f<14||f>113&&f<125?{...legs(f,6,1.5,2),side:f<64?1:-1}:n?{up:1,gx:-1}:{},z:k>.1?2:0},{},{}]}},fx:d=>ITEMS.box(d,2,55)});const horn=(d,x,y,dir,k)=>{const X=(i,w)=>x+(dir>0?i:-i-w+1);
part(d,l=>{rect(l,X(0,11),y,11,1),rect(l,X(9,3),y-1,3,3),rect(l,X(11,2),y-2,2,5)},GOLD,{tidy:!1}),part(d,l=>rect(l,X(3,5),y+2,5,4+(k?0:1)),REDS,{tidy:!1})};add("fanfare",EGG,"Is an\
nounced",{len:208,once:1,keep:1,reward:"tip",pose:f=>{const g=f>182?207-f:f,S=setDown(g,2,26,[-16,66,88]),nap=go(f,62,80)*(1-go(f,120,122)),hit=f>=120&&f<140;return{...S,nap,back:hit?
.8:0,puff:hit?2:f>80&&f<120?Math.round(1+wave(f-80,40/48)):0,eye:hit?"wide":nap>.4?"shut":f>140?"slit":"calm",mouth:f>44&&f<62?4*arc((f-44)/18):0,say:f>146&&f<178?"wave":"",...f>146&&
f<178?part2(seek({cy:9},12+(f%16<8?0:2),34),bump(f,146,154,170,178)):{},lx:0,m:S.m.map((m,i)=>f>26&&f<182?i===1?{up:1,arms:f>84&&f<112&&f%12<6||f>146?"up":0,wide:f>84&&f<112}:{arms:"\
in",shut:BLOW(f),gx:i?-1:1}:m)}},fx:(d,f)=>{const k=bump(f,26,34,168,178),b=BLOW(f),y=50-(b?1:0);if(k>0&&(sunk(d,k,14,l=>{horn(l,-13,y,1,b),horn(l,85,y,-1,b)}),b))for(const[x,m]of[
[1,1],[71,-1]]){const t=f%8;rect(d,x+m*t,y-3-t,2,1,"#ffd166"),rect(d,x+m*t,y,2,1,"#ffd166"),rect(d,x+m*t,y+3+(t>>1),2,1,"#ffd166")}f>84&&f<119&&zz(d,f,12,26)}});const BLOW=f=>f>36&&
f<44||f>46&&f<58||f>=119&&f<136&&f%6<4,hanging=(f,k=1)=>[0,1,2].map(i=>({arms:"up",a:[Math.round(1.4*k*Math.sin(f/7.64+i)),0],b:[Math.round(1.4*k*Math.sin(f/7.64+i)),0],up:k>.5&&i===
1,happy:i!==1})),dust2=(d,f,x0,k=1)=>{for(let i=0;i<9;i++){const t=(f+i*16/3)%48,x=x0+i%3*3+t*.5,y=40+i*7%16+Math.round(t/6),c=["#ffe08a","#ffffff","#ffb3d1"][i%3];t>36*k||(t<12?(rect(
d,x-1,y,3,1,c),rect(d,x,y-1,1,3,c)):rect(d,x,y,1,1,c))}},gliding=f=>({dy:Math.round(1.6*wave(f,1)),eye:f>30&&f<33?"shut":"slit",say:"smug",lx:-1,lift:1.4+.3*wave(f,1),tail:Math.round(
2*wave(f,2)),noshadow:1,m0y:Math.round(wave(f,2)*.7),m2y:Math.round(-wave(f,2)*.7),m1y:1,m:hanging(f)});add("carpet-up",MOVING,"Has a cushion that can fly",{len:48,once:1,pose:f=>{
const k=go(f,10,44),q=bump(f,2,8,9,14),P=gliding(f-48);return{...P,dy:Math.round(-12*k+P.dy*k),noshadow:f>18,sq:Math.round(2*q),dent:q,lift:P.lift*k,tail:P.tail*k,eye:f<20?"open":"\
slit",say:f>26?"smug":"",m0y:P.m0y*k,m2y:P.m2y*k,m1y:k,m:k>.15?hanging(f-48,k):all3(()=>({up:1}))}},fx:(d,f)=>dust2(d,f,58,ramp(f,8,40))}),add("carpet",MOVING,"Flies first class",{
len:48,pose:f=>{const P=gliding(f);return{...P,dy:P.dy-12}},fx:(d,f)=>dust2(d,f,58)});const quarter=d=>{const l=layer(),cx=68,cy=66;return d.forEach((c,i)=>{if(!c)return;const x=cx-
((i/136|0)-cy),y=cy+(i%136-cx);x>=0&&x<136&&y>=0&&y<92&&(l[y*136+x]=c)}),l};add("wall-slide",MOVING,"Lies on the wall now. It is much the same",{len:128,once:1,pose:f=>{const h=bump(
f,-2,0,5,12),q=3-go(f,20,34);return{noshadow:1,cy:Math.round(q*1.4),sq:Math.round(4*h),dent:h,ch:h>.4?2:0,eye:f<14?"x":f>44&&f<48||f>84&&f<88?"shut":"calm",say:f<9?"puh":"",lx:f>60?
1:-.3,tail:f%8<4?0:1,m0q:q,m1q:q,m2q:q,m:all3(i=>f>24?{wide:1}:{shut:1})}},fx:(d,f,P)=>{if(f<30){const[x,y]=crown(P);stars3(d,f,x,y-5,11)}},post:d=>quarter(d)});const KITTENS=["gin\
ger","night","seal","smoke","cream"];Object.assign(EXTRA_,{kitten:(d,x,y,f,o={})=>{const C=COLOURS[KITTENS[(o.kind||0)%5]],F=C[0],M0=C[5]||F,go_=o.walk,b=go_?f%6<3?0:-1:0,z=y-9+b,n=o.
happy||o.nap;mouse(d,x+1,y,{...go_?legs(f,6,1.4,2):{side:1,a:[-2,0],b:[3,0]},ramp:C[3],bare:1},{}),part(d,l=>rect(l,x-7,z-1,16,2),C[2],{n:1,tidy:!1}),part(d,l=>curve(l,[[x+7,z-3],[
x+10,z-3],[x+11,z-5-(o.happy?1:0)],[x+10+(f%24<12?0:1),z-8]],2.4,2),M0,{n:1}),part(d,l=>ell(l,x+3,z-5,5.4,4),F,{n:1});for(const i of[3,6])rect(d,x+i,z-8,1,3,C[1][1]);const hx=x-3,hy=z-
7-(o.happy?1:0),E=n?o.nap?["#hffffffff#","#fKKKfKKKd#"]:["#ffKfffKfd#","#fKfKfKfKd#"]:["#fKKfffKKd#","#fGKfffGKd#"];art(d,hx-5,hy-6,[".##.....##.","#hm#...#mk#","#hpm###mpk#","#hff\
sfsffd#","#hffsfsffd#",...E,"#ffmmpmmdd#",o.open?".#dmOOOmd#.":".#dmKmKmd#.","..#######.."],{"#":INK,K:INK,h:F[2],f:F[1],d:F[0],s:C[1][1],m:C[5]?C[5][1]:F[1],k:M0[0],p:PK,G:C[4],O:MOUTH[1]}),
part(d,l=>{rect(l,x-5,z-3,2,2),rect(l,x-1,z-3,2,2)},C[5]||PAW,{n:0,tidy:!1}),o.up&&part(d,l=>rect(l,hx-7,hy-3-(f%12<6?1:0),2,4),C[5]||PAW,{tidy:!1})},KITTENS,mouse:(d,x,y,f,o={})=>mouse(
d,x,y,{...legs(f,6,1.5,2),...o}),legs,dot:d=>{rect(d,37,11,3,3,"#ff2d4d66"),rect(d,38,11,1,3,"#ff2d4d"),rect(d,37,12,3,1,"#ff2d4d")},holiday:(d,x,y,f,rest)=>{mouse(d,x,y,{...rest?{
side:1,a:[-2,0],b:[3,0],wide:1}:legs(f,6,1.5,2),bare:1}),part(d,l=>{rect(l,x-8,y-9,10,2),rect(l,x-5,y-12,5,3)},STRING,{tidy:!1}),rect(d,x-5,y-10,5,1,REDS[1]),part(d,l=>rect(l,x+5,y-
5,5,4),["#2f8a86","#45b8ae","#9be4dc"],{tidy:!1})}}),add("steal-wire","part","Has somebody for that",{len:96,once:1,keep:1,pose:f=>{const x=f<40?lerp2(24,5,ramp(f,4,16)):lerp2(5,24,
ramp(f,72,86)),mv=f>4&&f<16||f>72&&f<86,b=[24,40,56].some(t=>f>=t-2&&f<t+3),c=f>=60&&f<72;return{...twoLeft(bump(f,0,8,82,92)),lx:-1,ly:.6,eye:f>34&&f<37?"shut":f>58?"slit":"calm",
say:f>60?"smug":"",tail:Math.round(wave(f,2)),m0x:x-24-(b?1:0),m:[mv?{...legs(f,6,1.6,2),side:f<40?1:-1,z:2}:f>=16&&f<=72?{side:1,a:[-2,b?-2:0],b:[3,0],shut:b,z:2,wide:c}:{},{up:f>
14&&f<64,gx:-1},{up:f>14&&f<64,gx:-1}]}}});const STAFF=[-20,26,38],boxing=(len,back2)=>({len,once:1,pose:f=>{const t=back2?1-f/len:f/len,[a,b]=[.08,.92],g=t<.5?t/a:(1-t)/(1-b),P=setDown(
clamp(g)*100,0,100,STAFF.map(x=>x+38)),away=t>a&&t<b,n=clamp((t-.5)/.1);return{...P,m:away?all3(()=>({gone:1})):P.m,lx:-1,eye:t>.3&&t<.48?f%40<3?"shut":"slit":n>0&&t<.72?"open":"ca\
lm",say:t>.76&&!back2?"smug":"",tail:Math.round(2*wave(f,3))}}});add("bring-box",MOVING,"Has a box brought",boxing(118)),add("unbox",MOVING,"Has the box taken away",boxing(90,1)),EXTRA_.
STAFF=STAFF,add("thanked",OTHERS,"Is put down, because somebody has thanked the staff",{...TIP,len:124,once:1,pose:f=>{const g=f>100?123-f:f,OUT2=[-17,-3,11],P=setDown(g,2,24,OUT2),
at2=f>26&&f<98,b=i=>Math.max(bump(f,32+i*7,37+i*7,43+i*7,48+i*7),bump(f,72,78,86,92));return{...P,eye:f>24&&f<70?"open":f>70&&f<74?"shut":"slit",lx:-1,ly:f>26&&f<96?1:0,hy:f>70&&f<
96?1:0,back:.6*bump(f,24,30,60,70),tail:Math.round(2*wave(f,4)),m:at2?[0,1,2].map(i=>({side:1,bow:b(i),z:2})):P.m.map(q=>({...q,z:q.side?2:0}))}}}),add("boost",OTHERS,"Is about to \
be thrown onto something soft",{len:12,once:1,pose:f=>{const low=f<9?go(f,1,6):1-go(f,8,11),up=go(f,8,11);return{cy:Math.round(3*low-3*up),sq:Math.round(low),eye:f>5?"open":"calm",
hy:Math.round(low),m0q:2*low,m1q:2*low,m2q:2*low,m:all3(()=>({up:up>.3}))}}}),add("tossed",OTHERS,"Is in the air, without anybody underneath",{len:24,pose:f=>({alone:1,eye:"open",cy:10,
a1:-5,b1:-2,a2:5,b2:-2,hy:-1,tail:f%8<4?3:1,say:f>4&&f<20?"gasp":""})}),add("bedded",ASLEEP,"Has found a better bed",{len:96,pose:f=>{const q=wave(f,1.5)>0?1:0;return{...NAP,alone:1,
cy:10,puff:q,hy:wave(f-3,1.5)>0?0:1,tail:f%64<32?0:1}},fx:(d,f)=>zz(d,f,24,22)}),EXTRA_.offduty=(t,f,o={})=>{const OUT2=[6,70,80],ON=[25,38,51],P={...REST,...setDown(clamp((t-.12)/
.4)*100,0,100,OUT2),empty:1},l=layer(),dip=t<.12?Math.round(4*Math.sin(Math.PI*t/.12)):0;P.cy-=dip,P.m=all3(i=>{const k=clamp((t-.55-i*.1)/.2),x0=OUT2[i],m=P.m[i]||{};if(t<.12)return{
up:1};if(k<=0)return m;P[`m${i}x`]=Math.round(lerp2(x0,ON[i],k))-SLOT[i],P[`m${i}y`]=-Math.round(5*k+9*Math.sin(Math.PI*k));const a=t>=1;return P[`m${i}q`]=a?wave(f-i*9,1.5)>0?1:2:
0,k<1?{side:x0<38?-1:1,z:2,a:[-2,0],b:[3,0]}:{shut:a,z:2}}),figure(l,P,o);const w=102,h=34,px=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(l[(y+55+34+2-h)*136+x+30+38-(w>>1)]);
return{w,h,px}};const EXTRA=EXTRA_,coins6=(d,x,y,n,tip2=0)=>{for(let i=0;i<n;i++)part(d,l=>ell(l,x+(i%2?.5:-.3)+(i===n-1?tip2:0),y-1-i*2.6,4,1.6),GOLD,{tidy:!1})},COUNT=f=>{const n=clamp(
Math.floor((f-32)/15),0,4),t=clamp(f-32-15*n,0,15),top=52.6-2.6*n,u=t<9?go(t,1,8):1-go(t,10,15);return{n:f<32?0:n+(t>=9?1:0),x:lerp2(18,5,u),y:lerp2(47,top-4,u)-7*arc(u),has:t<9&&f>=
32&&f<107}};add("audit",EGG,"One is missing",{len:264,once:1,keep:1,reward:"tip",pose:f=>{const g=f>240?263-f:f,S=setDown(g,2,26,[-14,68,80]),c=COUNT(f),pat=f>176,k=pat?bump(f,180,
190,206,216):bump(f,26,33,106,112),arm=part2(reach(pat?5:c.x,pat?36+(f%12<6?0:2):c.y,{cy:9}),k),mad=f>144&&f<178;return{...S,...arm,eye:mad?"mad":f>110?f<145?"slit":f>214&&f<238?"s\
hut":"calm":"calm",say:f>184&&f<214?"smug":"",lx:f>112&&f<144&&f%32<16?1:-1,ly:f>32&&f<106?1:0,m:S.m.map((m,i)=>f>26&&f<240?i?{gx:f>112&&f<144&&i===1?1:-1,wide:mad,happy:f>186&&f<236}:
{gx:f<144?-1:1,shut:f>172&&f<182,wide:f>150&&f<166,arms:f>150&&f<172?"up":0,up:f>112&&f<144&&f%16<4}:m)}},near:(d,f,P)=>{if(COUNT(f).has){const[x,y]=hand(P);coins6(d,x,y+3.4,1)}},bg:(d,f)=>{
const N=f<170?COUNT(f).n:6,down=go(f,230,242);N&&down<1&&sunk(d,1-down,20,l=>coins6(l,5,55,N))},fx:(d,f)=>{if(f>148&&f<170){const u=ramp(f,158,169),r=go(f,148,154);coins6(d,lerp2(-14,
5,u),lerp2(lerp2(56,47,r),42,u)-9*arc(u),1)}const b=Math.min(ramp(f,110,115),1-ramp(f,138,144));b>0&&bubble(d,-2,-2,22,15,(x,y,l)=>{ITEMS.coin(l,x+8,y+12),word(l,x+16,y+5,"?")},b),
f>170&&f<206&&twinkle(d,f+6,[[-3,36,0],[12,44,20]]),f>214&&f<238&&zz(d,f,12,30)}});const TAKEN=104;add("outranked",OTHERS,"There can only be one",{len:216,once:1,keep:1,pose:f=>{const t=clamp(
(f-26)/5),fall=t*t,hit=bump(f,30,32,36,48),out=[-21,-8,5],P={cy:Math.round(9*fall),by:f>26&&f<31?-2:0,sq:Math.round(5*hit),dent:hit,ch:hit>.3?2:0,noshadow:0};out.forEach((x,i)=>{P[`\
m${i}x`]=(x-SLOT[i])*ramp(f,16+i,32+i*3)});const b=f>44?Math.max(0,Math.sin((f-44)*TAU/30-.6)):0;return{...P,eye:f<28?"mad":f<58?"wide":f<TAKEN-6?"calm":f<TAKEN+22?"wide":f<160?"sl\
it":"shut",lx:-1,ly:f>TAKEN-14&&f<TAKEN+24?-1:0,back:hit>.3?.8:0,nohat:f>=TAKEN?1:0,nap:go(f,156,176),puff:f>176&&wave(f,1)>.3?1:0,lift:hit,say:"",m:out.map((x,i)=>f<16?{gx:-1,up:i===
1}:f<32+i*3?{...legs(f,5,2,2),side:1}:{side:1,shut:b>.2,bow:clamp(b*1.6)})}},fx:(d,f)=>{if(f>29&&f<42){const k=ramp(f,29,42);for(const[m,x]of[[-1,12],[1,66]])for(const[i,j,r]of[[0,
0,2.4],[5,-3,1.8],[9,0,1.4]]){const q=r*(1-k);q>.5&&ell(d,x+m*(i+8*k),55+j-3*k,q,q,"#b9b3cf")}}f>180&&zz(d,f,12,30)}}),add("crownless",OTHERS,"Is a cat for a moment",{len:48,pose:f=>({
cy:9,eye:"shut",lx:-1,nap:1,nohat:1,puff:wave(f,1)>.3?1:0,m:[0,1,2].map(()=>({gone:1}))}),fx:(d,f)=>zz(d,f,12,30)}),add("recrowned",OTHERS,"As if nothing had happened",{len:120,once:1,
keep:1,pose:f=>{const hit=bump(f,0,2,5,14),out=[-21,-8,5],up=go(f,54,66),P={cy:Math.round(9*(1-up)),sq:Math.round(3*hit),ch:hit>.3?2:0,nap:1-go(f,12,28),lift:0,dent:bump(f,62,66,68,
76)};return out.forEach((x,i)=>{P[`m${i}x`]=(x-SLOT[i])*(1-ramp(f,34+(2-i)*2,50+(2-i)*2))}),{...P,eye:f<6?"shut":f<26?"wide":f<70?"calm":"slit",lx:-1,ly:f<26?-1:0,back:hit>.3?.8:0,
say:f>74&&f<112?"smug":"",m:out.map((x,i)=>{const a=34+(2-i)*2;return f<a?{arms:"up",happy:f>8,up:f>4&&(f+i*4)%12<6}:f<a+16?{...legs(f,5,2,2),side:-1}:{gx:f>100?0:-1,happy:f>70&&f<
100}})}},fx:(d,f)=>{f<14&&twinkle(d,f,[[16,20,0],[40,16,4],[28,10,8]])}}),Object.assign(EXTRA_,{crown:(d,x,y)=>SUITS.king.hat(d,x,y+4,{}),crew:(d,x,y,o,look2)=>mouse(d,x,y,o,look2)});
for(const k of["tunes","teach","fishbowl","menu","cup"]){const p=A[k].pose;A[k].pose=(...a)=>({...p(...a),sheath:1})}const fpsOf=id=>A[id].fps||16,ANIMS=Object.keys(A),inLen=id=>(A[id]?.
item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!=="gone"?PULL:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?
PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y,qk,qx,qy})=>{P.lx=lerp2(P.lx,clamp(qx*1.4,-1,1),qk),P.ly=lerp2(P.ly,clamp(qy*2,-1,1),qk),P.fx=lerp2(P.fx,clamp(x*2.6,-2,2),k),P.hx=lerp2(P.hx,
clamp(x*1.6,-1,1),k),P.fy=lerp2(P.fy,clamp(y*1.6,-1,1),k),P.eye==="calm"&&k>.6&&y<-.55&&(P.eye="open")};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};o.
undo&&(f=total(id,n,o.inHand)-1-f);let part3=a,phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E=a.outro?.len||0,end=S+I+L*n;
if(f=Math.max(0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part3=a.intro,g=f-S):f<end?g=f-S-I:f<end+E?(part3=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E+1)/PULL)):g=f-S-I-E,phase===
"loop"){if(g=part3!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,part3.pose(g,o)),part3===a.outro&&E&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)
P[key]=lerp2(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.84,1);it=pull(a,k,P,q);for(const key in REST)
P[key]=lerp2(P[key],q[key],m);m>.5&&(P.eye=q.eye,P.m=q.m,P.say=q.say)}return P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),o.gaze&&GAZE(P,o.gaze),P._=
{id,g,f,phase,it,k,part:part3,age:f-S,left:total(id,n)-1-f},P}const HANDED=["triangle","triangle-wait","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.
coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*136,end=12240;for(let i=0;i+k<end;i++)
d[i]&&(l[i+k]=d[i]);return grip&&still(()=>grip(l)),l};function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(a,P,o),
props=fn=>{if(size>=1)return fn(d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing=l=>still(()=>{if(!it||it.size===0)return;const show=q2=>ITEMS[phase===
"out"&&a.back||a.item](q2,it.x,it.y);if(it.flat===void 0||it.flat>.97&&it.flat<1.03)return show(l);const t=layer();show(t);let top=92,low=0;t.forEach((c,i)=>{if(c){const r=i/136|0;
top=Math.min(top,r),low=Math.max(low,r)}});const n=Math.round((low-top)*it.flat);for(let r=0;r<=n;r++)for(let x=0;x<136;x++){const c=t[Math.round(low-r*(low-top)/n)*136+x];c&&low-r>=
0&&(l[(low-r)*136+x]=c)}}),on=k=>now&&q[k]?l=>still(()=>q[k](l,g,P,o)):null,him=l=>figure(l,P,{...o,f,held:on("held"),near:on("near"),onHead:now&&q.onHead?(l2,x,y)=>q.onHead(l2,x,y,
g,P,o):null,behind:it?.under?thing:on("mid")}),own2=layer();P.zoom!==1?grow(own2,P.zoom,SHADE+P.dx,55+P.dy,him):him(own2),own2.forEach((c,i)=>{c&&(d[i]=c)}),it&&!it.under&&(thing(d),
phase!=="loop"&&paws(d,P,o)),now&&q.fx&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx,Math.max(5,WIDE+Math.min(0,P.dy+P.cy)*.3),1+P.dy/40);const all=now&&
q.post&&!o.nopost?q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const paws=(d,P,o,n=0)=>{const p=PAWS(P)[n];p.far>4&&inFrame(P.dx,P.dy,P.
rot,38,43,()=>onCat(P,()=>{const C=toneOf(o);tip(d,p,C,suitOf(o)?.paw||C[5]||PAW,P,n)}))},around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under=layer(),over=layer();if(phase===
"loop"){q.bg?.(under,g,P,o);for(const k of["held","fx"])q[k]?.(over,g,P,o)}else it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](over,it.x,it.y);return[under,over]},draw=(id,f,o)=>render(
poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(136,92);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(
1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){
this.canvas=canvas,canvas.width=136,canvas.height=92,this.opts=opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.
t0=performance.now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick=now=>{this.raf=requestAnimationFrame(tick),this.step(now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){
if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.
opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,
new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||
f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&
(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(
this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.
from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp2(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,
l[0],n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const frame=(id,f,o={})=>{const was=o.
from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/
TAU)*TAU),P[key]=lerp2(v,P[key],e)}}const last=was?.P?._.id,d=render(P,k<1&&last!==id&&!(HANDED.includes(last)&&HANDED.includes(id))?{...o,coming:k}:o);return k<1&&was.P._.left>5&&
was.P._.id!==id&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop=fn=>{const l=layer();fn(l);
let x0=136,y0=92,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%136,y=i/136|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=
y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*136+x]);return{w:Math.max(0,x1-x0+1),h:Math.max(0,y1-y0+1),px,x0,y0}},picture=(w,h,fn)=>{const l=layer();fn(l);const px=[],a=30-(w>>1),b=34-
h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*136+x+a]:null);return{w,h,px}};for(const k in ITEMS){const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(
x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}const HOLDS={bell:[.5,0],fan:[.5,1],fork:[.5,1],baton:[1,.5],stamp:[.5,0],radio:[.5,.3],plug:[.94,.75],can:[.36,.06]},held={},onIt=(pic,x,y)=>{let best=[
Math.round(x),Math.round(y)],far=1/0;return pic.px.forEach((c,i)=>{const u=i%pic.w,v=Math.floor(i/pic.w),n=Math.hypot(u-x,v-y);c&&n<far&&(far=n,best=[u,v])}),far>2?{x:best[0],y:best[1]}:
{x:Math.round(x),y:Math.round(y)}},holdOf=id=>{const n=id+MIRROR,f=ITEMS[id];return held[n]?.f===f?held[n]:held[n]={...(()=>{const pic=crop(l=>ITEMS[id](l,30,50)),own2=ITEMS[id].grip,
[x,y,turn=0]=HOLDS[id]||HOLDS[id.split(" ").pop()]||[.5,0];return own2?{...pic,turn:0,x:60+own2[0]-pic.x0,y:84+own2[1]-pic.y0}:{...pic,turn,...onIt(pic,x*(pic.w-1),y*(pic.h-1))}})(),
f}},hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(lerp2(fx-(p.w>>1)+p.x,x,k)),gy=Math.round(Math.min(lerp2(fy-p.h+1+p.y,y,k),55-(p.turn&&k?
0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=Math.round(u*c+v*s)+p.x,j=Math.round(v*c-u*s)+p.y,q=i>=
0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={as,turned:inFrame,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,lerp:lerp2,ease,clamp,
wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(
d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{
const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,
group:A[k].group,once:!!A[k].once,...A[k].reward&&{reward:A[k].reward}}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,
W:136,H:92,OX:30,OY:34,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone2=fn=>{const l=layer();return still(()=>fn(l)),
l};return phase!=="loop"?it&&it.size!==0?[alone2(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).map(k=>alone2(l=>q[k](l,g,P,o)))},
seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E=I+a.len;return[S,I,E,E+(a.outro?.len||0)]},layer,paint,Mascot,kit:kit2,tailor};typeof module<"u"?module.exports=api:
(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const rnd=n=>Math.random()*n,smooth=t=>t*t*(3-2*t),SOLE=44,SCENES={dot:async s=>{const p=s.pet,u=s.u,on=s.
ground;if(s.still){await s.play("dot");return}const x0=p.x,side=s.side(170*u),far=s.inside(x0+side*150*u,60*u),y=on.y-2*u,stops=[[0,x0+side*34*u],[.18,x0+side*34*u],[.42,far],[.55,
far],[.8,x0-side*20*u],[1,x0+side*26*u]];p.dir=side,s.set("stare");const where=t=>{const i=Math.max(1,stops.findIndex(q=>q[0]>=t)),[a,b]=stops[i-1],[c,e]=stops[i];return lerp(b,e,smooth(
(t-a)/(c-a)))},dot=s.actor("red-dot",7600,t=>({x:where(t),y:y-5*u*Math.abs(Math.sin(t*40))}));await s.wait(1300),await s.walk(far,"run"),p.dir=-side,await s.wait(250),await s.walk(
x0,"run"),p.dir=side,s.set("stare"),await s._(dot),await s.play("dot")},piper:async s=>{const p=s.pet,u=s.u,on=s.ground;if(await s.play("piper"),s.still)return;const side=s.side(200*
u),to=s.inside(p.x+side*170*u,60*u),T=Math.abs(to-p.x)/u/32*1e3+1500,from=side>0?p.view.x0-10*u:p.view.x1+10*u,crowd=[0,1,2,3,4,5,6].map(i=>{let x=from-side*i*15*u;return s.actor("\
mouse",T+1800,t=>{const want=p.x-side*(46+i*13)*u;return x+=Math.max(-1.6*u,Math.min(1.6*u,want-x)),{x:t>.82?x-side*(t-.82)*5*(p.view.x1-p.view.x0):x,y:on.y-SOLE*u,flip:t>.82?side<
0:side>0}},{look:i,start:i*5})});await s.wait(700),await s.walk(to),s.say("No vacancies.",2600),s.set("stare"),await s.all(crowd)},fourth:async s=>{const p=s.pet,u=s.u,on=s.ground,
v=p.view;if(p.dir=p.x>(v.x0+v.x1)/2?-1:1,s.set("stare"),s.say("Were there not four of them?",3200),await s.wait(1200),s.still){s.found(),await s.play("thanks");return}let got=null;
const L=v.x0-20*u,R=v.x1+20*u;for(let n=0;n<3&&!got;n++){const dir=n%2?-1:1,stop=.3+rnd(.35),y=on.y-SOLE*u;await s.actor("holiday",5200,t=>{const k=t<stop?t:t<stop+.14?stop:t-.14;return{
x:lerp(dir>0?L:R,dir>0?R:L,k/.86),y,flip:dir>0,o:{rest:t>=stop&&t<stop+.14}}},{onclick:at=>(got=at,!0)}),got||await s.wait(500)}if(!got){await s.play("blame");return}s.found(),s.burst(
got.x,on.y-8*u,["#ffd166","#ffffff","#f0657c"],16,60,5),s.sound("peeps"),s.say("Your holiday is noted.",3200),await s.play("thanks")},wall:async s=>{s.say("Fine. I live here now.",
3e3),await s.play("knead",{cycles:2}),await s.play("sigh")},space:async s=>{s.say("They float too. Nobody had to carry anything.",4e3),await s.play("blimp")}},MISHAP=async s=>{const p=s.
pet,u=s.u,room=44*u,[l,r]=[p.view.x0+room,p.view.x1-room];(p.x<l||p.x>r)&&await s.walk(Math.max(l,Math.min(r,p.x))),await s.play("carpet-up"),await s.soar("carpet",{up:70,along:40,
ms:2400});const{side,hold}=await s.glass("carpet",{speed:60,clear:0,big:"wall-slide"});if(s.quake(.4),!await s.cling("wall-slide",hold,(f,n)=>f>118?!0:f<40?0:(f<88?.12:.4)*n)){const x0=p.
x,[a,b]=p.range(),x1=Math.max(a,Math.min(b,x0-side*20*u)),y0=p.y;s.set("fall"),await s.carry(260,t=>{p.x=x0+(x1-x0)*smooth(t),p.y=y0-5*u*4*t*(1-t)}),s.quake(Math.min(1,.3+await s.descend(
"fall")/200))}await s.play("land"),await s.play("sigh")},own=PIXEL_MASCOTS.lump,{kit,COLOURS:FURS,OX:LEFT,OY:TOP,FLOOR:GROUND,FPS:RATE,A:ANIM}=own,{lerp}=kit,SNOWY=["winter","scarf",
"santa","sleigh"],LOOKS=own.SLOTS,middle=fn=>{const l=kit.layer();return fn(l),l},SOLO={mouse:(f,o={})=>middle(l=>kit.mouse(l,38,GROUND,f+(o.start||0),{ramp:FURS[["cream","ginger",
"night","smoke"][(o.look||0)%4]][3],bare:1})),holiday:(f,o={})=>middle(l=>kit.holiday(l,38,GROUND,f,o.rest)),"red-dot":()=>middle(l=>kit.dot(l))},look=(id,name,rarity,more)=>({id,name,
rarity,...more});Object.assign(own,{about:"A cat who has never walked a step, and the three mice who see to that",feet:{x:38+LEFT,y:GROUND+1+TOP},body:{seat:8,back:30,w:42,h:35,over:14,
reach:34},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?SOLO[id](f,o):kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,undo:!0,stands:id=>ANIM[id]?.at&&38-ANIM[id].
at[0],fps:id=>ANIM[id]?.fps||RATE,wish:{act:"cheese",pic:"cheese-10"},gaze:{speed:2.8,patience:12},peeks:.3,states:{idle:["idle","idle","swap","stare","tailwatch"],quiet:["quiet","\
roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["yawn","wash","sneeze","knead","scratch","sigh","cup","jump","wand","yarn","chess","spa","portrait","tower","fishbowl","s\
tory"],snowy:["cocoa"],thinking:["think","ponder","meditate"],writing:["work","rush","scribe"],tool:["read","dig","fix"],subagents:["scribe","read","work"],calling:["wave"],thanks:[
"proud"],compacting:["load","pump"],waiting:["wave","ask","sign","knock"],done:["party","dance","proud"],failed:["blame","flop","dizzy","sulk","rain"],asleep:["sleep","snore"],waking:[
"wake","stretch"],tap:["hearts","butt"],tickle:["enough","puffed"],hungry:["hungry","tummy","menu","drool"],full:["full"],kick:["stretch"],growing:["grow"],hello:["wave"],coin:["co\
in"],meet:["butt","wave","hearts"],give:["give"],take:["take"],drag:["drag"],shaken:["shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["triangle"],listen:["tunes"],nod:["\
nod"],mind:["mind"],types:["types"],well:["well"],ready:["triangle-wait"],scared:["scared"],slip:["slip"],unmoved:["stare"],sing:["sing"],dine:["dine"],homage:["homage"],faint:["ko"],
revive:["getup"],leap:["leap"],party:["cheer"],hero:["hero"]},glide:[40,70],mishap:{odds:.05,level:2,play:MISHAP},moves:Object.fromEntries([["walk"],["run"],["flee",{hidden:!0}],["\
carry"],["sneak",{holds:!0}],["crew",{level:2}],["float",{hidden:!0}],["sled",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),cuts:{play:"steal-wire",
bites:[24,40,56],at:[41,5],word:"NIBBLE",tell:"proud"},heavy:.8,pranks:{lapcat:5,tower:3,ride:2},foods:[{id:"fish",name:"Fish",eat:"eat"},{id:"shrimp",name:"Shrimp",eat:"eat-shrimp"},
{id:"tin",name:"The good tin",eat:"eat-tin",rarity:"common"},{id:"cheese",name:"Cheese",eat:"eat-cheese"},{id:"meatballs",name:"Meatballs",eat:"eat-meatballs"},{id:"cream",name:"St\
rawberry cream",eat:"eat-cream"},{id:"chicken",name:"Roast chicken",eat:"eat-chicken",rarity:"uncommon"}].map(f=>({...f,skip:!0})),things:[{id:"saucer",name:"Saucer of milk",use:"d\
rink",quick:!0},{id:"yarn",name:"Ball of wool",use:"yarn",quick:!0},{id:"box",name:"Cardboard box",use:"fits",quick:!0},{id:"bowl",name:"Fish channel",use:"fishbowl",quick:!0},{id:"\
ball",name:"Ball",use:"ball",quick:!0},{id:"bell",name:"Bell for the staff",use:"call",quick:!0,says:!0},{id:"book",name:"Book",use:"story",quick:!0},{id:"gift",name:"Present",use:"\
party",gives:"snack"},{id:"basket",name:"Basket",gives:"friend"}],crown:()=>kit.crop(l=>kit.crown(l,38,40)),crew:(at,{f,runs,dir,arms,low,shut,gx},look2)=>kit.picture(52,18,l=>at.forEach(
({x,i})=>kit.crew(l,x,0,runs?{...kit.legs(f+i*2,6,1.8,2),side:-dir}:{arms:arms?"up":0,sq:low?1.5:0,happy:0,up:arms&&!low&&(f+i*5)%14<5,shut,gx},look2))),thing:id=>kit.crop(l=>kit.ITEMS[id](
l,30,50)),costume:"hero",wear:[{id:"plain",name:"Just the cat"},look("bell","Little bell","common"),look("bowtie","Bow tie","common"),look("bandana","Bandana","common"),look("bow",
"Bow","common"),look("party","Party hat","common"),look("straw","Straw hat","common"),look("nightcap","Nightcap","common"),look("winter","Woolly hats","common",{season:"winter"}),look(
"scarf","Scarf","common",{season:"winter"}),look("eggshell","Eggshell","common",{season:"easter"}),look("acorn","Acorn cap","common",{season:"autumn"}),look("sprout","Sprout","comm\
on",{season:"spring"}),look("shades","Sunglasses","common",{season:"summer"}),look("cheesehat","Cheese hat","uncommon"),look("chef","Chef","uncommon"),look("cowboy","Cowboy hat","u\
ncommon"),look("lei","Garland of flowers","uncommon"),look("ruff","Ruff","uncommon"),look("medal","Medal for lying down","uncommon"),look("santa","Santa hats","uncommon",{season:"c\
hristmas"}),look("witch","Witch hat","uncommon",{season:"halloween"}),look("glitter","Glitter for midnight","uncommon",{season:"newyear"}),look("hearts","Hearts","uncommon",{season:"\
valentine"}),look("tophat","Top hats","uncommon"),look("flowers","Flowers","rare"),look("pirate","Pirates","rare"),look("crown","Crown","rare"),look("goldchain","Gold chain","rare"),
look("maneki","Lucky cat","epic",{season:"newyear"}),look("cupcake","Cupcake","epic",{season:"valentine"}),look("chick","The last to hatch","epic",{season:"easter"}),look("bee","Bu\
mblebee","epic",{season:"spring"}),look("flamingo","Pool party","epic",{season:"summer"}),look("mushroom","Toadstool","epic",{season:"autumn"}),look("pumpkin","Pumpkin","epic",{season:"\
halloween"}),look("sleigh","Santa, delivered","epic",{season:"christmas"}),look("sushi","Salmon on rice","epic"),look("bread","Loaf","epic"),look("pharaoh","As in the old days","le\
gendary"),look("hero","Weapon Zzz","legendary"),look("postie","Post, lying down","legendary",{reward:"shared"}),look("king","His Majesty","legendary"),look("court","Lord of the cha\
nge","legendary",{reward:"tip"})],colours:[{id:"cream",name:"Cream"},{id:"ginger",name:"Ginger",rarity:"common"},{id:"smoke",name:"Smoke",rarity:"common"},{id:"night",name:"Night",
rarity:"uncommon"},{id:"seal",name:"Dipped in cocoa",rarity:"uncommon"},{id:"mint",name:"Mint",rarity:"rare"},{id:"gold",name:"Gold",rarity:"epic"}].map(c=>({swatch:FURS[c.id][0][1],
...c})),spot:{kind:"box",sits:["idle","stare","wash","yawn"],leads:["knead"],unpacks:{in:"bring-box",out:"unbox"},staff:kit.STAFF,name:"A box, one size too small",moved:["It fits.",
"Mind the staff.","This side up."]},hands:{items:kit.ITEMS,rect:kit.rect,at:[0,-5],hook:[4,1]},games:{hand:"stays",glad:"proud",sad:"sulk",eats:"snap",bite:[9,23,5]},mouth:[25,18],
swim:{id:"float",deep:6},watches:{notice:["stare"],warn:["ask","Hm."],ouch:["blame"],blame:["blame","$."],gotcha:["sigh","Fine."],laugh:["well"]},onlooker:{wakes:1.3,nosy:.3,shy:.1,
own:["wash","yawn","swap","knead"]},stages:{serenade:{scene:"backyard",up:[0,16],down:[180,198]},blimp:{scene:"north",up:[2,16],down:[158,174],moves:[34,70,132,160]}},crowd:{serenade:"\
scared",boss:"scared",vacuum:"scared",liquid:"laugh",cucumber:"laugh",flap:"laugh",dejavu:"laugh",strike:"dance",piper:"dance"},shake:{out:["yarn","ball","bell","book","box"],after:"\
puffed",bits:({colour})=>FURS[colour||"cream"][0].slice(1)},slots:LOOKS,dress:(outfit,colour)=>({outfit,colour}),copies:{"rollo:ufo":"steal-ufo","brick:rave":"steal-rave","bruno:mo\
na":"steal-mona","gus:kong":"steal-kong"},secrets:[{id:"boss",name:"An offer",hint:"You come here, on this day, and ask for a favour"},{id:"longcat",name:"How long is this cat",hint:"\
There seems to be more of it"},{id:"cheshire",name:"All mad here",hint:"The smile stays a little longer than the cat"},{id:"schrod",name:"Do not open",hint:"Physics would like to p\
ut something into a box"},{id:"plead",name:"Those eyes",hint:"Nobody has ever said no to them"},{id:"piper",name:"The tune they follow",hint:"Lump has found a flute",play:SCENES.piper},
{id:"pea",name:"Of royal blood",hint:"There is something under the mattresses"},{id:"blimp",name:"Lighter than expected",hint:"A very deep breath"},{id:"belt",name:"Always one more\
 plate",hint:"Dinner comes past by itself"},{id:"vacuum",name:"The staff has been replaced",hint:"It is round, it hums, and it needs no cheese"},{id:"strike",name:"More cheese",hint:"\
The three have put something in writing"},{id:"dot",name:"So close",hint:"It is red and nobody has ever caught it",play:SCENES.dot},{id:"cucumber",name:"Behind you",hint:"It is onl\
y a vegetable"},{id:"loaf",name:"Freshly baked",hint:"Paws in, and three minutes on medium"},{id:"serenade",name:"Song for the moon",hint:"The neighbours have an opinion about it, \
and shoes"},{id:"flap",name:"It used to fit",hint:"There is a small door for this"},{id:"liquid",name:"Takes the shape of the glass",hint:"Science has a paper on this"},{id:"maneki",
name:"Raise a paw for luck",hint:"It brings customers. Leave a coin"},{id:"lion",name:"Before every film",hint:"It was supposed to be a roar"},{id:"sawn",name:"And for my next tric\
k",hint:"A magician needed a volunteer who does not run"},{id:"xray",name:"Anything in your pockets",hint:"The belt goes through the machine, and so does the cat"},{id:"dejavu",name:"\
The same mouse twice",hint:"Something has been changed"},{id:"sumo",name:"Undefeated",hint:"The ring is small, and that helps"},{id:"keyspam",name:"jjjjjjjjkl;",hint:"Your keyboard\
 was warm"},{id:"fourth",name:"There were four of them",hint:"Somebody took a holiday. Catch them",play:SCENES.fourth,byHand:!0},{id:"wall",name:"Lies on that as well",hint:"Throw \
Lump at the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",name:"Nobody had to carry",hint:"Throw Lump straight up, out of sight",on:"space",play:SCENES.space},{
id:"flake",name:"An outrage",hint:"Something warm to wear, and something cold on the nose",wear:SNOWY},{id:"snowcat",name:"Under all that snow",hint:"Dress Lump for a whole day in \
the snow",wear:SNOWY},{id:"fanfare",name:"Announced twice",hint:"The staff has practised. The king has not",wear:["king"]},{id:"audit",name:"One is missing",hint:"He counts it ever\
y evening. So does somebody else",wear:["court"],reward:"tip"}],achievements:[{id:"cheese-10",name:"Fair wages",how:"Give Lump 10 pieces of cheese",when:{count:"feed:cheese",of:10}},
{id:"bell-10",name:"You rang",how:"Ring for the staff 10 times",when:{count:"item:bell",of:10}},{id:"boxes-5",name:"If it fits",how:"Give Lump 5 boxes",when:{count:"item:box",of:5}},
{id:"kittens-5",name:"Next generation",how:"Open 5 baskets",when:{count:"item:basket",of:5}},{id:"thrown",name:"Did not have to walk",how:"Throw Lump into a wall and into space",when:{
secretsOf:["wall","space"]}},{id:"internet",name:"Famous on the internet",how:"See five things cats are known for",when:{secretsOf:["longcat","loaf","cucumber","liquid","keyspam"]}},
{id:"coats",name:"Every coat",how:"Try on all of the colours",when:{each:["cream","ginger","smoke","night","seal","mint","gold"].map(c=>"colour:"+c)}},{id:"hats",name:"Hats for fou\
r",how:"Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}}],post:["There is a parcel. Somebody should get it."],sayings:["Have somebody do it.","I could walk. I choose not\
 to.","That is under me somewhere.","We are a team. They carry, I am carried.","It works on my cushion.","Wake me when it compiles.","I approve. Carry on. No, really: carry on."],little:{
names:kit.KITTENS,w:40,h:28,feet:{x:20,y:27},gap:27,scale:1,speed:22,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir}={})=>({...kit.picture(40,28,l=>{const up=state===
"happy"||state==="done",go=state==="walking"||state==="jumping";kit.kitten(l,0,state==="happy"?-Math.round(2*Math.abs(Math.sin(f/24*Math.PI*2))):0,f,{kind:i,walk:go,happy:up,up:state===
"done",nap:state==="resting"&&f%48>44,open:state==="happy"&&f%12<6}),state==="working"&&kit.task(l,i,-11,0,f)}),flip:dir>0})}}),PIXEL_MASCOTS.lump.acts=[{id:"wash",name:"Wash",play:"\
wash"},{id:"cup",name:"Push the glass",play:"cup"},{id:"plan",name:"Explain the plan",play:"teach"},{id:"cheese",name:"Pay the staff",play:"thanks"},{id:"chess",name:"Play chess",play:"\
chess"},{id:"sit",name:"Rise above it",play:"meditate"}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),MAW=[[760,240,1],[1500,360,.55],[2900,500,.2]],meow=(k,at,d,f,o={})=>k.
chip(at,d,f,{w:k.throat(420,MAW,.8),env:k.SWELL,...o}),low=(k,at,d,f,o={})=>k.chip(at,d,f,{w:k.throat(150,MAW,1),env:k.DOWN,...o}),air=(k,at,d,f,o={})=>k.chip(at,d,f,{w:"noise",env:k.
SWELL,...o}),peep=(k,at,n=0,g=.5)=>k.chip(at,.07,[[0,k.note(93+n)],[.5,k.note(98+n)],[1,k.note(94+n)]],{duty:.5,env:k.DOWN,g}),takes={4:"peep",9:"rustle",16:"grunt"};PIXEL_MASCOTS.
lump.sounds={hello:"meow",little:"mew",tone:64,sing:(k,n,d)=>meow(k,0,d,k.note(n),{w:k.throat(k.note(n),MAW),vib:[5,.18],env:k.sung(d)}),make:{meow:k=>k.mix([meow(k,0,.42,[[0,330],
[.22,470],[.55,410],[1,260]])]),mrp:k=>k.mix(meow(k,0,.17,[[0,260],[.6,390],[1,420]],{}),{loud:.65}),mew:k=>k.mix(k.chip(0,.22,[[0,720],[.3,1060],[1,700]],{w:k.throat(900,MAW),env:k.
SWELL}),{loud:.5}),purr:k=>k.mix(Array.from({length:16},(_,i)=>low(k,i*.055+(i>7?.09:0),.045,(i>7?74:86)+i%2*6,{g:.5+.5*Math.sin(i%8/7*Math.PI)})).concat(air(k,0,.45,700,{g:.12}),air(
k,.55,.4,520,{g:.12})),{loud:.75}),hm:k=>k.mix(low(k,0,.24,[[0,175],[.4,165],[1,131]]),{loud:.6}),grunt:k=>k.mix([low(k,0,.13,[[0,120],[1,175]]),air(k,.02,.1,900,{g:.2})],{loud:.65}),
sigh:k=>k.mix([air(k,0,.75,[[0,1500],[.2,1900],[1,500]]),low(k,.08,.6,[[0,220],[1,98]],{g:.5})],{loud:.5}),yawn:k=>k.mix([meow(k,0,.95,[[0,210],[.4,430],[.7,340],[1,150]]),air(k,.1,
.8,1400,{g:.15})],{loud:.7}),hiss:k=>k.mix(air(k,0,.5,[[0,5200],[.3,8200],[1,4200]],{env:[[0,.2],[.12,1],[.6,.7],[1,0]]}),{loud:.45}),sneeze:k=>k.mix([meow(k,0,.26,[[0,300],[1,620]]),
k.chip(.3,.2,[[0,9e3],[1,1200]],{w:"noise",env:k.FADE,g:1.1}),low(k,.3,.12,[[0,330],[1,120]])]),munch:k=>k.mix([0,.13,.25].map((t,i)=>k.chip(t,.06,1200+450*(i%2),{w:"noise",env:k.FADE})).
concat(low(k,0,.08,120)),{loud:.55}),lap:k=>k.mix([0,.13,.26].map(t=>k.chip(t,.05,[[0,620],[1,1250]],{w:k.TRI,env:k.DOWN})),{loud:.45}),yowl:k=>k.mix([meow(k,0,.62,[[0,300],[.3,640],
[.75,560],[1,420]]),meow(k,.66,.8,[[0,420],[.25,720],[.7,480],[1,240]],{vib:[6,.5]})],{loud:.75,echo:[.17,.3]}),peep:k=>k.mix(peep(k,0),{loud:.45}),peeps:k=>k.mix([peep(k,0,0),peep(
k,.09,3),peep(k,.17,-2)],{loud:.5}),heave:k=>k.mix([[0,0],[.02,4],[.04,-3]].map(([t,n])=>k.chip(t,.16,[[0,k.note(86+n)],[1,k.note(91+n)]],{duty:.5,env:k.SWELL,g:.4})),{loud:.5}),eek:k=>k.
mix([0,.1,.2,.3].map((t,i)=>peep(k,t,5-i%3*2,.6)),{loud:.6}),ting:k=>k.mix([k.chip(0,.6,k.note(100),{w:k.TRI,env:k.FADE}),k.chip(0,.35,k.note(107),{w:k.TRI,env:k.FADE,g:.35}),k.chip(
0,.02,7e3,{w:"metal",g:.4})],{loud:.45,echo:[.18,.3]}),snooze:k=>k.mix([low(k,0,.6,[[0,82],[.6,110],[1,98]],{env:k.SWELL}),air(k,.72,.45,[[0,1500],[1,700]])],{loud:.55})},cues:{run:{
28:"mrp",40:"peeps",72:"mrp",84:"peeps"},jump:{1:"heave",6:"hop",16:"thump"},flee:{2:"eek",14:"eek"},yawn:{8:"yawn",40:"peep"},wash:{14:"lap",48:"hm"},sneeze:{6:"sneeze",30:"eek",46:"\
hm"},cup:{30:"scrape",42:"scrape",54:"scrape",58:"eek",72:"hm"},yarn:{14:"mrp",32:"patter",58:"peep",90:"heave"},wand:{56:"whoosh",74:"sigh"},chess:{40:"knock",60:"hm",91:"whoosh",
94:"clatter",108:"peeps"},tower:{4:"peep",30:"hop",41:"peeps",84:"hop",108:"hm"},triangle:{0:"part"},tunes:{0:"groove"},nod:{0:"groove"},well:{20:"purr"},load:{4:"peep",30:"whirr"},
pump:{6:"whoosh",30:"whoosh"},call:{9:"bell",17:"bell",25:"bell",46:"peeps"},thanks:{14:"peeps",26:"munch",44:"munch",62:"munch",80:"mrp"},wave:{14:"meow"},ask:{8:"mrp",52:"mrp"},sign:{
4:"peeps",40:"meow"},knock:{12:"knock",20:"knock",28:"knock",44:"meow"},party:{4:"tada",50:"peeps"},dance:{2:"heave",26:"heave",50:"heave",74:"heave"},proud:{20:"mrp",30:"ting",44:"\
purr"},blame:{16:"hm",53:"eek"},flop:{20:"thump",26:"eek",44:"sigh"},dizzy:{4:"whine",28:"peep"},sulk:{12:"grunt",44:"sigh"},rain:{8:"drip",32:"drip",44:"hm",60:"drip"},wake:{8:"mr\
p",34:"sigh"},stretch:{12:"yawn",44:"peeps"},hearts:{4:"purr"},butt:{14:"mrp",22:"purr"},enough:{15:"thump",28:"hm"},puffed:{5:"hiss",48:"grunt"},drag:{6:"meow",30:"peep"},shaken:{
2:"eek",14:"meow"},fall:{2:"eek"},land:{1:"thump",25:"peeps"},woozy:{4:"whine",58:"hm"},leap:{9:"mrp",11:"thump"},give:{16:"hm",22:"knock"},take:{14:"grunt",32:"hm"},coin:{10:"grun\
t",28:"coin",50:"purr",77:"clink"},eat:{...again([21,35,49],"munch"),62:"lap"},"eat-shrimp":{...again([21,35,49],"munch"),62:"lap"},"eat-tin":{9:"pop",26:"meow",...again([32,44,56,
68],"lap"),76:"purr"},"eat-meatballs":{14:"peep",20:"hop",33:"munch",40:"hop",53:"munch",60:"hop",72:"pop",89:"munch",100:"purr"},"eat-cream":{9:"pop",20:"lap",26:"lap",48:"lap",54:"\
lap",67:"lap",73:"lap",85:"huh",97:"lap",103:"lap",109:"purr"},"eat-chicken":{9:"grunt",22:"pop",39:"munch",55:"munch",80:"knock",94:"peep",104:"patter"},"eat-cheese":{...again([18,
29],"munch"),40:"munch",51:"munch",66:"lap",76:"peep"},hungry:{14:"meow",60:"meow"},tummy:{8:"tummy",28:"eek"},menu:{16:"page",48:"mrp",52:"peep"},drool:{20:"hm",56:"drip",74:"peep"},
full:{10:"purr",60:"mrp"},grow:{12:"grunt",30:"levelup",52:"heave"},ball:{13:"peep",46:"knock"},homage:{18:"peeps",34:"hm"},outranked:{6:"hm",17:"patter",30:"thump",46:"peeps",76:"\
peeps",108:"mrp",180:"snooze"},crownless:{4:"snooze"},recrowned:{5:"mrp",9:"peeps",34:"patter",56:"heave",78:"purr"},audit:{9:"coin",41:"coin",56:"coin",71:"coin",86:"coin",101:"co\
in",112:"huh",146:"meow",169:"coin",188:"purr",220:"snooze"},"bring-box":{5:"thump",116:"mrp"},unbox:{4:"thump",88:"mrp"},boost:{8:"heave"},bedded:{11:"snooze",59:"snooze"},thanked:{
5:"peeps",16:"thump",33:"peep",40:"peep",47:"peep",72:"peeps",112:"heave"},snap:{9:"gulp",14:"munch"},dine:{9:"munch",24:"munch",34:"purr"},scared:{2:"eek",26:"eek"},ko:{3:"eek",19:"\
thump",58:"sigh"},getup:{8:"peeps",26:"heave",44:"hm"},cheer:{2:"heave",14:"peeps",26:"heave",38:"peeps"},hero:{14:"heroic",60:"hm"},slip:{3:"eek",20:"thump",28:"slide",60:"hm",100:"\
heave"},sled:{2:"whoosh",20:"peeps",36:"snow"},flake:{20:"hm",40:"drip",56:"hiss"},snowcat:{12:"wind",52:"snow",72:"peeps",108:"snow",122:"sneeze"},off:{6:"heave",22:"thump",46:"ya\
wn"},fits:{14:"mrp",34:"purr",74:"purr"},boss:{22:"temple",60:"purr",94:"hm",118:"purr"},longcat:{20:"grunt",24:"creak",60:"creak",90:"meow",124:"whoosh",146:"boing"},cheshire:{14:"\
purr",48:"magic",98:"twinkle",116:"magic",136:"mrp"},schrod:{10:"peeps",34:"thump",66:"creak",80:"snooze",126:"creak",132:"meow",180:"heave"},plead:{14:"mew",40:"mew",70:"aww",108:"\
hm"},piper:{14:"whistle",44:"whistle",74:"whistle",104:"whistle",128:"peeps"},pea:{24:"heave",56:"grunt",80:"grunt",112:"pop",124:"sigh",138:"purr",170:"peeps"},blimp:{8:"strain",34:"\
mrp",64:"wind",132:"whoosh",158:"grunt"},belt:{14:"whirr",64:"munch",98:"munch",132:"munch",176:"hm",200:"peep"},vacuum:{22:"startup",40:"whirr",70:"thump",80:"whirr",124:"thump",134:"\
whirr",172:"powerdown"},strike:{26:"peeps",52:"boo",90:"aww",134:"sigh",150:"peeps",180:"heave"},dot:{20:"mrp",45:"thump",83:"thump",118:"huh",141:"thump",150:"peeps"},cucumber:{12:"\
step",34:"knock",66:"eek",70:"boing",92:"thump",118:"munch"},loaf:{30:"creak",46:"fire",78:"purr",104:"clang",106:"hop",126:"thump",140:"purr"},serenade:{34:"yowl",64:"yowl",100:"y\
owl",128:"clatter",140:"clatter",152:"hm",184:"peeps"},flap:{32:"creak",54:"grunt",66:"strain",90:"heave",114:"heave",134:"pop",160:"hm"},liquid:{34:"pop",46:"bubbles",80:"gulp",110:"\
purr",136:"bubbles",184:"hm"},maneki:{24:"temple",40:"coin",64:"coin",90:"coin",114:"coin",146:"purr"},lion:{26:"fanfare",56:"mew",94:"woof",120:"eek",136:"hm"},sawn:{26:"drumroll",
60:"scrape",74:"scrape",100:"snooze",128:"snooze",150:"creak",172:"tada"},xray:{6:"whirr",60:"bleeps",100:"bleeps",130:"buzz",150:"hm"},dejavu:{20:"peep",64:"peep",108:"huh",118:"s\
cratch",146:"peep"},sumo:{34:"gong",78:"grunt",97:"thump",125:"thump",142:"crowd",172:"sigh"},keyspam:{26:"heave",44:"keys",60:"keys",80:"keys",100:"keys",120:"keys",132:"hm",158:"\
bleeps"},"steal-ufo":{10:"ufo",48:"ufo",60:"strain",84:"strain",110:"powerdown",136:"thump",164:"ufo",178:"mrp"},"steal-rave":{26:"techno",138:"powerdown",146:"peeps"},"steal-mona":{
34:"camera",60:"camera",88:"hm",100:"camera",130:"camera",158:"purr"},"steal-kong":{24:"grunt",48:"heave",70:"meow",90:"whirr",116:"whirr",132:"whoosh",142:"thump",166:"peeps"},"st\
eal-wire":{5:"patter",24:"snap",40:"snap",56:"snap",62:"mrp",74:"patter"},fanfare:{36:"horn",46:"yawn",62:"sigh",86:"snooze",119:"horn",124:"eek",154:"hm",170:"peeps"},"carpet-up":{
2:"heave",10:"magic",26:"mrp"},"wall-slide":{0:"splat",14:"whine",44:"slide",90:"slide"}},bag:{first:takes,last:{27:"grunt",11:"rustle"}},soft:{tossed:{2:"huh"},idle:{60:"hm"},swap:{
14:"peep",40:"heave",58:"peep"},tailwatch:{24:"hm",66:"mrp"},knead:{4:"purr"},scratch:{6:"peep",38:"purr",60:"purr"},sigh:{18:"sigh",46:"peep"},story:{20:"page",54:"page",88:"page"},
fishbowl:{14:"bubbles",48:"bubbles",72:"hm"},portrait:{24:"scribble",60:"scribble",96:"scribble",122:"peep"},spa:{14:"purr",62:"purr"},drink:{16:"slurp",44:"slurp"},"triangle-wait":{
20:"hm"},types:{0:"key",10:"key",20:"key",34:"key",47:"thump",58:"key",70:"key",82:"key"},think:{14:"hm",60:"purr"},ponder:{26:"hm"},meditate:{6:"temple"},read:{8:"page",62:"hm"},dig:{
24:"grunt",44:"rustle",70:"rustle",96:"peep",120:"thump"},fix:{6:"knock",18:"knock",30:"knock",60:"mrp",84:"knock"},work:{2:"keys",18:"keys",34:"mrp",50:"keys",66:"keys",82:"hm"},rush:{
2:"keys",14:"keys",26:"keys",40:"keys"},scribe:{15:"knock",34:"rustle"},teach:{10:"hm",30:"scribble",60:"peeps",84:"peeps"},crew:{6:"peep",54:"peep"},sleep:{11:"snooze",36:"peep",59:"\
snooze"},snore:{11:"snooze",59:"snooze"},sneak:{20:"peep"},float:{1:"bubbles",25:"bubbles"},roof:{20:"hm",74:"sigh"},cocoa:{14:"slurp",62:"purr"},carpet:{6:"wind"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.
lump;export{stdin_default as default};
