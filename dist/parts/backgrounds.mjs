/* Built by tools/build.mjs from player/ and mascots/. Change those, not this file. */
var __defProp=Object.defineProperty;var __export=(target,all)=>{for(var name in all)__defProp(target,name,{get:all[name],enumerable:!0})};var WIDE=194,HIGH=104,FEET=97,L=0,R=194,T=0,B=104,INK="#17131c",rgb=new Map,parse=c=>{let v=rgb.get(c);return v||rgb.set(c,v=[1,3,5,7].map(i=>i<c.length?parseInt(c.slice(i,i+2),16):
255)),v};function sheet(more=0,up=0,down=0){L=-more,R=194+more,T=-up,B=104+down;let p=new Picture(194+more*2,B-T);return p.ox=more,p.oy=up,p}var hash=n=>{let v=Math.sin(n*127.1+11.7)*43758.5453;
return v-Math.floor(v)},mix=(a,b,t)=>{let p=parse(a),q=parse(b);return"#"+[0,1,2].map(i=>Math.round(p[i]+(q[i]-p[i])*t).toString(16).padStart(2,"0")).join("")},tones=c=>[mix(c,"#1a\
1030",.42),c,mix(c,"#fff0cf",.28),mix(c,"#fff6e0",.58)],BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],step=(v,x,y,n)=>Math.floor(v*n+.5+(BAYER[y%4*4+x%4]/16-.5)*.45)/n,Picture=class _Picture{constructor(w,h){
this.w=w=Math.ceil(w),this.h=h=Math.ceil(h),this.ox=this.oy=0,this.only=null,this.data=new Uint8ClampedArray(w*h*4),this.box=[w,h,-1,-1]}put(x,y,c){if(x=Math.round(x)+this.ox,y=Math.
round(y)+this.oy,x<0||y<0||x>=this.w||y>=this.h||this.only&&!this.only((y*this.w+x)*4))return;let e=this.box;x<e[0]&&(e[0]=x),y<e[1]&&(e[1]=y),x>e[2]&&(e[2]=x),y>e[3]&&(e[3]=y);let[
r,g,b,a]=parse(c),i=(y*this.w+x)*4,d=this.data;if(a===255||!d[i+3])d.set([r,g,b,a],i);else{let t=a/255;d[i]+=(r-d[i])*t,d[i+1]+=(g-d[i+1])*t,d[i+2]+=(b-d[i+2])*t,d[i+3]=Math.max(d[i+
3],a)}}rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.put(Math.round(x)+i,Math.round(y)+j,c)}ell(cx,cy,rx,ry,c){for(let y=Math.ceil(cy-ry);y<=cy+ry;y++)for(let x=Math.
ceil(cx-rx);x<=cx+rx;x++)((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&this.put(x,y,c)}line(pts,c){for(let i=1;i<pts.length;i++){let[x,y]=pts[i-1],[u,v]=pts[i],n=Math.max(Math.abs(u-x),Math.abs(
v-y),1);for(let k=0;k<=n;k++)this.put(x+(u-x)*k/n,y+(v-y)*k/n,c)}}poly(pts,c){let ys=pts.map(p=>p[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++){let cut2=[];for(let i=0,j=pts.
length-1;i<pts.length;j=i++){let[a,b]=pts[i],[d,e]=pts[j];b>y!=e>y&&cut2.push(a+(y-b)*(d-a)/(e-b))}cut2.sort((p,q)=>p-q);for(let i=0;i+1<cut2.length;i+=2)for(let x=Math.ceil(cut2[i]);x<=
cut2[i+1];x++)this.put(x,y,c)}this.line([...pts,pts[0]],c)}art(x,y,rows,pal){rows.forEach((r,j)=>[...r].forEach((k,i)=>pal[k]&&this.put(x+i,y+j,pal[k])))}part(fn,ink=INK){let t=new _Picture(
this.w,this.h),{w,h,ox,oy}=this;t.ox=ox,t.oy=oy,fn(t),this.ox=this.oy=0;let on=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&t.data[(y*w+x)*4+3],[x0,y0,x1,y1]=t.box;for(let y=Math.max(0,y0-1);y<=Math.
min(h-1,y1+1);y++)for(let x=Math.max(0,x0-1);x<=Math.min(w-1,x1+1);x++){let i=(y*w+x)*4;t.data[i+3]?this.data.set(t.data.subarray(i,i+4),i):(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+
1))&&this.put(x,y,ink)}this.ox=ox,this.oy=oy}block(x,y,w,h,c,ink){let[a,b,d,e]=tones(c);this.part(t=>{t.rect(x,y,w,h,b),t.rect(x,y,w,1,e),t.rect(x,y+1,1,h-1,d),t.rect(x+w-1,y+1,1,h-
1,a),t.rect(x,y+h-1,w,1,a)},ink)}wood(x,y,w,h,c,planks=0){this.block(x,y,w,h,c);let[a,,d]=tones(c);for(let j=1;j<h-1;j++)if(planks&&j%planks===0)this.rect(x,y+j,w,1,a);else if(hash(
x*3+y+j*7)>.45){let at=hash(x+j*13+y)*w,long=2+hash(x+j*5)*w*.35;for(let i=0;i<long;i++)at+i>1&&at+i<w-2&&this.put(x+at+i,y+j,j%2?mix(c,a,.4):mix(c,d,.5))}}glow(cx,cy,rx,ry,c,strong=.5,steps=5){
cx+=this.ox,cy+=this.oy;let[r,g,b]=parse(c),d=this.data;for(let y=Math.max(0,Math.ceil(cy-ry));y<=Math.min(this.h-1,cy+ry);y++)for(let x=Math.max(0,Math.ceil(cx-rx));x<=Math.min(this.
w-1,cx+rx);x++){let far=Math.hypot((x-cx)/rx,(y-cy)/ry),i=(y*this.w+x)*4;if(far>=1||!d[i+3])continue;let t=step(1-far,x,y,steps)*strong*Math.min(1,Math.max(0,(d[i]+d[i+1]+d[i+2]-84)/
90));d[i]+=(255-(255-d[i])*(1-r/255)-d[i])*t,d[i+1]+=(255-(255-d[i+1])*(1-g/255)-d[i+1])*t,d[i+2]+=(255-(255-d[i+2])*(1-b/255)-d[i+2])*t}}shade(at,c="#160c22"){let[r,g,b]=parse(c),
d=this.data;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){let i=(y*this.w+x)*4,t=step(at(x,y-this.oy),x,y,8);t<=0||!d[i+3]||(d[i]+=(r-d[i])*t,d[i+1]+=(g-d[i+1])*t,d[i+2]+=(b-d[i+
2])*t)}}paste(p,x,y){for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){let k=(j*p.w+i)*4;p.data[k+3]&&x+i>=0&&x+i<this.w&&y+j>=0&&y+j<this.h&&this.data.set(p.data.subarray(k,k+4),((y+j)*
this.w+x+i)*4)}}onto(canvas){return canvas.width=this.w,canvas.height=this.h,canvas.getContext("2d").putImageData(new ImageData(this.data,this.w,this.h),0,0),canvas}},th=(x,y)=>(BAYER[(y&
3)*4+(x&3)]+.5)/16;function sky(p,cols,to,from=T*.7){let n=cols.length;for(let y=T;y<to;y++){let v=(y-from)/(to-from)*n-.5;for(let x=L;x<R;x++)p.put(x,y,cols[Math.max(0,Math.min(n-
1,Math.floor(v+.5+(th(x,y)-.5)*.5)))])}}var bump=(x,seed,long)=>{let i=Math.floor(x/long),f=x/long-i,s=f*f*(3-2*f);return hash(i+seed*57.3)*(1-s)+hash(i+1+seed*57.3)*s},rough=(x,seed,long)=>bump(
x,seed,long)*.6+bump(x,seed+3,long/2.3)*.28+bump(x,seed+7,long/5)*.12,field=(x,y,seed,long)=>{let i=Math.floor(y/long),f=y/long-i,s=f*f*(3-2*f);return bump(x,seed+i*7.7,long)*(1-s)+
bump(x,seed+(i+1)*7.7,long)*s},disc=(p,x,y,r,c)=>p.ell(x,y,r+.3,r+.3,c);function stars(p,n,top,cols,seed=1){n=across(n);for(let i=0;i<n*(1-T/top);i++){let x=along(hash(i*3+seed)),y=i<
n?hash(i*7+seed+2)*top:T+hash(i*7+seed+2)*(3-T),k=hash(i*5+seed+4);if(p.put(x,y,cols[k>.75?0:k>.35?1:2]),k>.95)for(let[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p.put(x+a,y+b,cols[1])}}function puff(p,blobs,cols,low,lx=.35){
let own=new Map,top=new Map,deep=6;blobs.forEach(([x,y,r])=>{deep=Math.max(deep,r*2.1);for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){if(i*i+j*j>r*r+r*.5||y+j>=
low)continue;let X=Math.round(x+i),Y=Math.round(y+j);own.set(X+","+Y,[i/r,j/r]),top.get(X)<=Y||top.set(X,Y)}});for(let[k,[i,j]]of own){let[x,y]=k.split(",").map(Number),v=i*lx-j*.62+
.42-(y-top.get(x))/deep*.9+(th(x,y)-.5)*.14;p.put(x,y,v>.82?cols[0]:v>.26?cols[1]:v>-.34?cols[2]:cols[3])}}function cumulus(p,x,base,w,h,cols,seed=1){let l=[],rows=Math.max(2,Math.
round(h/7));for(let k=0;k<rows;k++){let u=k/rows,half=w/2*(1-u)**.75,r=Math.max(2.6,h/rows*(1.25-u*.35)),n=Math.max(1,Math.round(half*2/(r*1.25)));for(let i=0;i<n;i++)l.push([x+(n<
2?0:(i/(n-1)*2-1)*(half-r*.7))+(hash(i*5+k*11+seed)-.5)*r+(hash(seed+3)-.5)*u*w*.3,base-u*h-r*.3-hash(i+k*7+seed)*r*.5,r*(.75+hash(i*3+k+seed*2)*.5)])}puff(p,l.reverse(),cols,base)}
function high(p,cols){for(let j=-8,k=0;j>T+4;j-=24,k++)for(let i=-1;i<(R-L)/100;i++){if(hash(k*11+i*5+3)>.62)continue;let x=L+40+i*100+hash(k*7+i)*70,y=Math.max(T+10,j-hash(k*3+i*9)*
14),r=3.2+hash(k*5+i*3+2)*2.6;puff(p,[[x,y,r],[x+r*1.5,y-r*.6,r*1.3],[x+r*3.2,y-r*.1,r*1.05],[x+r*4.4,y+r*.4,r*.7],[x-r*1.2,y+r*.5,r*.6]],cols,y+r*.9)}}function crown(p,x,y,r,c,seed=1,flat=.72){
let[a,b,d,e]=tones(c),deep=mix(a,INK,.3),size=Math.max(2.6,Math.min(5.4,r*.34)),heaps=[],high2=r*flat;for(let j=-high2+size*.8,k=0;j<=high2-size*.5;j+=size*.92,k++){let half=r*Math.
sqrt(Math.max(0,1-(j/high2)**2))-size*.55,n=Math.max(1,Math.round(half*2/(size*1.25))+1);for(let i=0;i<n;i++)heaps.push([x+(n<2?0:i/(n-1)*2-1)*half+(hash(k*7+i+seed)-.5)*size*.8,y+
j+(hash(k*3+i*5+seed)-.5)*size*.8,size*(.82+hash(i*3+k*5+seed)*.5)])}let own=new Map;heaps.sort((m,n)=>m[1]-n[1]);for(let[hx,hy,hr]of heaps)for(let j=-Math.ceil(hr);j<=hr;j++)for(let i=-Math.
ceil(hr);i<=hr;i++){let X=Math.round(hx+i),Y=Math.round(hy+j*.92);Math.hypot(i,j)/hr+(hash(hash(X)*97+Y)-.5)*.3<=1&&own.set(X*4096+Y+1024,[i/hr,j/hr])}for(let[k,[i,j]]of own){let Y=mod(
k,4096)-1024,X=Math.round((k-Y-1024)/4096),whole=(x-X)/r*.26-(Y-y)/(high2+1)*.46,v=-i*.46-j*.86+whole+(hash(hash(Math.floor((X+(Y&1))/2))*97+Y)-.5)*.4;p.put(X,Y,v>.94?mix(d,e,.6):v>
.42?d:v>-.26?b:v>-.74?a:deep)}}function tree(p,x,y,h,r,c,{bark="#6e4a3a",seed=1,flat=.72,ink}={}){let[a,b,d]=tones(bark),w=Math.max(1.4,r*.13),m=y-h+r*flat;p.part(t=>{for(let j=0;j<
h-r*flat*.9;j++){let half=w*(.8+Math.max(0,1-j/(r*.4))**2*.9),q=x+Math.sin(j/9+seed)*w*.4;for(let i=-half;i<=half;i++)t.put(q+i,y-1-j,hash(Math.round(i)*5+(j>>2))>.8?a:i<-half*.3?d:
i>half*.4?a:b)}for(let s of[-1,1])for(let k=0;k<r*.62;k++)t.rect(x+s*k*.9,m+r*flat*.72-k*.7,2,1,s<0?b:a)},ink),p.part(t=>crown(t,x,m,r,c,seed,flat),ink)}function cell(x,y,w,h,seed=0,loose=.5){
let best=[9e9,0,0,0],next=9e9,c0=Math.floor(x/w),r0=Math.floor(y/h);for(let c=c0-1;c<c0+3;c++)for(let r=r0-1;r<r0+3;r++){let id=c*7.3+r*13.1+seed,dx=x-(c+(hash(id)-.5)*loose)*w,dy=y-
(r+mod(c,2)/2+(hash(id+.7)-.5)*loose)*h,d=Math.hypot(dx,dy*w/h);d<best[0]?[next,best]=[best[0],[d,id,dx,dy]]:d<next&&(next=d)}return[next-best[0],hash(best[1]+3.3),best[2],best[3]]}
function rock(p,x,y,c,seed=1,w=15,h=10){let[edge2,own,dx,dy]=cell(x+(rough(y,seed,9)-.5)*5,y+(rough(x,seed+2,11)-.5)*5,w,h,seed,.8),[a,b,d]=tones(c),v=-dy/h-dx/w*.5+(own-.5)*.5;p.put(
x,y,edge2<1.3?mix(a,INK,.45):edge2<3.2&&v>.2?d:v>.34?mix(b,d,.5):v>-.3?b:mix(a,b,.45))}var shadow=(p,x,y,w)=>{p.rect(x-w/2,y,w,1,"#17131c70"),p.rect(x-w/2+2,y+1,w-4,1,"#17131c40")};
function stone(p,x,y,w,h,c){let[a,b,d,e]=tones(c);p.part(t=>{for(let j=0;j<h;j++){let u=1-j/h,half=w/2*Math.min(1,Math.sqrt(1-u*u*.92)+.06);for(let i=-half;i<=half;i++){let v=i/half*
.6-u*.9+(hash(i*3.1+j*7+x)-.5)*.22;t.put(x+i,y-h+j,v<-.72?e:v<-.3?d:v<.32?b:a)}}})}var across=n=>Math.round(n*(R-L)/194),along=v=>L+v*(R-L),full=(p,y,h,c)=>p.rect(L,y,R-L,h,c),mod=(x,n)=>(x%
n+n)%n;function within(p,below,rule,fn){let d=below.data;p.only=i=>rule(d[i],d[i+1],d[i+2]),fn(),p.only=null}var column=(p,x,w,top,low,c,seed)=>{let[a,b,d,e]=tones(c),dark=mix(a,INK,.45),l=Math.max(2,Math.round(w*.27)),r=w-l,bow=i=>i<l?Math.floor(i*2/l):i>=r?Math.floor((w-1-i)*2/l):2;for(let i=0;i<
w;i++){let side=i<l?d:i<r?b:a,from=top+bow(i);for(let y=top-bow(i)+1;y<from;y++)p.put(x+i,y,mix(d,e,i<l?.75:.4));p.put(x+i,from,i>=r?b:e);for(let y=from+1;y<low;y++)p.put(x+i,y,i===
w-1?dark:i===0?mix(d,b,.4):side);for(let y=top+9+hash(seed)*16,k=0;y<low;k++,y+=9+hash(seed+k*3+1)*27){let at=Math.round(y)+bow(i);if(at>=low-1)break;p.put(x+i,at,dark),p.put(x+i,at+
1,i<l?e:i<r?d:b)}}for(let k=0;k<(low-top)/26;k++){let y=top+5+hash(seed*3+k)*(low-top-8);y<low-3&&p.rect(x+(k%2?r-1:l),y,1,2+hash(seed+k)*3,k%2?dark:e)}},columns=(p,from,to,w,c,seed,top,low)=>{
for(let i=Math.floor(from/w)-1;i*w<to;i++){let x=i*w+Math.round(hash(i+seed)*2),y=top(x+w/2,i);y!==null&&x+w>from&&x<to&&column(p,x,w+1,Math.round(y),low,mix(c,INK,hash(i*3+seed)*.16),
i+seed*17)}},hanging=(p,w,c,seed,low)=>{for(let i=Math.floor(L/w)-1;i*w<R;i++){let x=i*w,[a,b,d]=tones(mix(c,INK,hash(i*7+seed)*.2)),y=Math.round(low(x+w/2,i)),l=Math.max(2,Math.round(
w*.27));for(let j=0;j<w;j++){let up=j<l?Math.floor(j*2/l):j>=w-l?Math.floor((w-1-j)*2/l):2;for(let q=T;q<y-up;q++)p.put(x+j,q,j===0?INK:j<l?d:j<w-l?b:a);for(let q=y-up;q<y+up;q++)p.
put(x+j,q,mix(a,INK,.35));p.put(x+j,y+up,INK);for(let k=0,q=y-9-hash(i+seed)*8;q>T;k++,q-=9+hash(i+k*5)*12)p.put(x+j,q-up,INK)}}},crystal=(p,x,y,h,w,lean,c)=>p.part(t=>{let[a,b,d,e]=tones(
c);for(let j=0;j<h;j++){let u=j/h,half=u>.72?w*(1-(u-.72)/.28):w*(.72+u*.4),m=x+lean*j;for(let i=-half;i<=half;i++)t.put(m+i,y-j,i<-half*.3?d:i<half*.35?u>.72?e:b:a);t.put(m-half*.3,
y-j,e)}},"#1a1028"),fx=124,LIP=35,LAKE=77,HOT=["#fff6c8","#ffe07a","#ffae38","#f47420","#d2431c"],STEP=56,RUNS=[[LIP-6,STEP+2,y=>[fx,8.4-Math.min(1.8,Math.max(0,y-LIP))+Math.max(0,
y-STEP+5)*1.1]],[STEP,LAKE+1,y=>[fx-9,4.6+(rough(y,5,7)-.5)*1.4+Math.max(0,y-LAKE+4)]],[STEP,LAKE+1,y=>[fx+8,5.8+(rough(y,9,7)-.5)*1.4+Math.max(0,y-LAKE+4)]]],lavafall=(p,f)=>{for(let[
from,to,at]of RUNS)for(let y=from;y<to;y++){let[m,h]=at(y);for(let x=Math.ceil(m-h);x<=m+h;x++){let k=x-fx+60,run=(n,long)=>mod(y-f*(2+n)+hash(Math.floor(k/2)+n*40)*90+k%2*2,long)/
long,v=1.02-(Math.abs(x-m)/h)**2*.85+(run(1,26)<.34?.3:0)-(run(0,34)<.22?.42:0);p.put(x,y,HOT[y>to-3||v>1.05?0:v>.72?1:v>.42?2:v>.14?3:4])}}for(let i=0;i<14;i++){let a=mod(f/6+hash(
i),1),s=i%2?1:-1;p.put(fx+s*(9+hash(i+3)*7+a*5),LAKE-Math.sin(a*Math.PI)*(3+hash(i+8)*6),HOT[a<.5?0:2])}};function cave(more,{up,down}={}){let p=sheet(more,up,down),layer=()=>Object.
assign(new Picture(p.w,p.h),{ox:p.ox,oy:p.oy});full(p,T,B-T,"#120c1c");for(let y=8;y<LIP+2;y++)for(let x=fx-20;x<fx+20;x++){let far=Math.hypot((x-fx)/15,(y-LIP+2)/20);p.put(x,y,far<
.3?"#ffb347":far<.48?"#e8662a":far<.68?"#a03a2c":far<.86?"#5c2432":"#34182c")}for(let y=LIP-8;y<LIP+1;y++){let h=2.5+(y-LIP+8)*.75;for(let x=Math.ceil(fx-h);x<=fx+h;x++)p.put(x,y,HOT[Math.
abs(x-fx)>h-1.5?3:hash(Math.floor(x/3)+y*5)>.5?0:1])}let open=x=>Math.abs(x-fx)<17,wall2=layer(),loft=T<-30,ground=i=>-26-Math.round(rough(i,6,4)*4)*3;if(loft){columns(p,L,R,6,"#2c\
2040",5,()=>T-6,0);for(let i=0;i<(R-L)/26;i++){let x=L+12+i*26+hash(i)*12;if(Math.abs(x-fx)<26)continue;let c=i%3?"#8a5ad8":"#4aa8d8",y=ground(Math.floor(x/8))+3;p.glow(x,y-8,22,22,
c,.8);for(let[dx,h,w,lean]of[[-4,9,1.6,-.4],[4,7,1.5,.4],[0,14,2.2,.05]])crystal(p,x+dx,y,h,w,lean,c)}}columns(wall2,L,R,8,"#4a3854",2,(x,i)=>open(x)?null:loft?ground(i):T-6,84),hanging(
wall2,8,"#4a3854",2,(x,i)=>open(x)?12+Math.max(0,Math.abs(x-fx)-4)*.8:loft?-58+rough(i,8,3)*16:T-9),columns(wall2,L,R,8,"#54405c",9,x=>open(x)?LIP+(Math.abs(x-fx)>9?-3:0):null,84),
p.paste(wall2,0,0);let stand=(w,c,seed,base,steep,free)=>columns(p,L,R,w,c,seed,(x,i)=>{let d=Math.abs(x-fx)-free;return d<0?null:base-Math.min(1,d/60)*steep-Math.round(rough(i,seed,
5)*5)*5},86);stand(9,"#5a4460",4,66,26,13),p.glow(fx,58,78,66,"#ff7a30",.66,7),stand(10,"#4e3a58",7,78,22,22),columns(p,fx-16,fx+16,8,"#6a4c60",3,x=>Math.abs(x-fx)<18?STEP+(Math.abs(
x-fx)>12?3:0):null,84),p.glow(fx,78,110,34,"#ff7a30",.5,6),lavafall(p,0);for(let y=LAKE;y<92;y++)for(let x=L;x<R;x++){let d=Math.hypot((x-fx)/46,(y-LAKE)/9),long=5+(y-LAKE)*.7,k=hash(
Math.floor((x+hash(y)*40)/long)+y*23),v=k*.75+Math.max(0,1-d)*.8;p.put(x,y,y===LAKE&&d>.4?"#ffb040":HOT[v>1.02?0:v>.7?1:v>.34?2:v>.1?3:4])}for(let i=0;i<(R-L)/13;i++){let x=L+i*13+
hash(i)*9,y=LAKE+3+Math.floor(hash(i+5)*9),w=6+hash(i+9)*10;Math.abs(x+w/2-fx)<17&&y<LAKE+9||(p.rect(x+1,y-1,w-2,1,"#8a4a44"),p.rect(x,y,w,1,"#54303a"),p.rect(x+1,y+1,w-2,1,"#3a203\
0"),p.rect(x+1,y+2,w-3,1,"#ffe07a"))}for(let x=L;x<R;x++){let edge2=88+Math.round(rough(Math.floor((x+3)/7),31,3)*3);for(let y=edge2;y<B;y++){let[gap,k,,dy]=cell(x,y-88,13,8,0,.16),
c=mix("#5c4660","#46344e",k);p.put(x,y,y===edge2?"#e08850":gap<1.7?"#231730":dy<-2?mix(c,"#e8a07a",.32):dy>2?mix(c,INK,.25):c)}}p.glow(fx,88,100,12,"#ff8a3a",.4);let group=(x,y,k,l)=>l.
forEach(([dx,h,w,lean,c])=>crystal(p,x+dx*k,y,h*k,w*k,lean,c));shadow(p,44,96,34),group(44,96,1,[[-10,17,3,-.42,"#8a5ad8"],[9,20,3.4,.34,"#6f6ae0"],[-3,33,4.6,-.1,"#a56af0"],[5,14,
3,.1,"#c98aff"],[-15,9,2.4,-.6,"#6f6ae0"]]),p.glow(42,78,36,38,"#a070ff",.7),shadow(p,172,98,26),group(172,98,1,[[7,18,3,.38,"#4aa8d8"],[-6,14,2.8,-.36,"#5ac8e0"],[0,27,4,.05,"#62d\
8ee"]]),p.glow(172,84,28,30,"#5ad8ff",.55);for(let[x,y,k]of[[64,97,1],[70,99,0]])p.part(t=>{t.rect(x-1,y-5-k*2,2,5+k*2,"#e6d4d0"),t.rect(x-3-k,y-6-k*2,7+k*2,2,"#58d8b0"),t.rect(x-2-
k,y-8-k*2,5+k*2,2,"#8af0cc")});return p.glow(67,92,15,13,"#5affc8",.6),stone(p,148,97,17,7,"#5e4a5c"),stone(p,147,90,12,6,"#6e586a"),stone(p,148,84,7,5,"#5e4a5c"),p}var same=c=>c;function mountains(p,{tops,base,to,c,seed=1,snow="#ffffff",cap=.42,haze,at=same,jag=4,cool="#4a5a94"}){let rock2=[mix(c,cool,.62),mix(c,cool,.36),c,mix(c,"#fff4e0",.24),
mix(c,"#fff8ec",.46)].map(q=>at(q)),white=snow&&[mix(snow,cool,.5),mix(snow,cool,.3),mix(snow,c,.2),snow,snow].map(q=>at(q)),mist=haze&&at(haze[0]);for(let x=L;x<R;x++){let best=null;
for(let t of tops){let y=t[1]-Math.abs(x-t[0])/t[2]-rough(x,seed+2,6)*jag-hash(x+seed)*.8;(!best||y>best[0])&&(best=[y,t])}let[high2,[m,h,wide2]]=best,top=Math.round(base-high2);for(let y=top;y<
to;y++){let d=y-(base-h),u=x-m-(rough(d,seed+m,9)-.5)*d*.34,side=u<0?-1:1,q=Math.abs(u)-d*wide2*.52+rough(d,seed+5,13)*7,k=seed+m*.13+side,slope=bump(q+1.6,k,5.5)-bump(q-1.6,k,5.5)+
(bump(q*2+d*.6,k+4,3.4)-.5)*.3,v=-side*.34+slope*side*-.9+(th(x,y)-.5)*.12,s=v>.62?4:v>.24?3:v>-.12?2:v>-.5?1:0,line=h*cap*(.72+bump(q,k+9,4)*.75)-(slope*side>.18?3:0),one=white&&d<
line&&!(d>5&&s===0&&hash(x*1.7+y*3.1)>.45)?white[s]:rock2[s];y===top&&(one=white&&d<line?white[3]:rock2[4]),haze&&y>haze[1]&&(y-haze[1])/(to-haze[1])+(th(x,y)-.5)*.35>.5&&(one=mix(
one,mist,.42)),p.put(x,y,one)}}}var chain=(seed,tall,gap,wide2=1)=>{let l=[];for(let k=Math.floor(L/gap)-1;k*gap<R+gap;k++)l.push([k*gap+(hash(k+seed)-.5)*gap*.6,tall*(.62+hash(k*3+
seed)*.55),wide2*(.85+hash(k*7+seed)*.5)]);return l},strew=(n,from,to,seed,skip,draw)=>{let l=[],span=Math.max(1,Math.min(to,102)-from);for(let more=0;from+more*span<to;more++)for(let i=0;i<
across(n);i++){let k=i+more*1e3,y=from+(more+hash(k*5.3+seed+9))*span;y<=to&&l.push([along(hash(k*3.7+seed)),y,k])}for(let[x,y,k]of l.sort((a,b)=>a[1]-b[1]))skip?.(x,y)||draw(Math.
round(x),Math.round(y),Math.min(1,(y-from)/span),hash(k*7.1+seed))};function tufts(p,n,from,to,[dark,middle,light],{seed=1,skip}={}){strew(n,from,to,seed,skip,(x,y,near,k)=>{let blades=3+
Math.round(near*2+k*1.4);p.rect(x,y+1,blades-1,1,dark);for(let i=0;i<blades;i++){let h=2+Math.round((1.4+near*2.2)*(1-Math.abs(i/(blades-1)-.5))+hash(i+k*90)*1.2),out=i<blades/3?-1:
i>blades*2/3-.4?1:0;for(let j=0;j<h;j++)p.put(x+i+(j===h-1&&h>2?out:0),y-j,j===h-1?light:j?middle:dark)}})}function ripples(p,n,from,to,light,dark,{seed=1,skip,long=9}={}){strew(n,
from,to,seed,skip,(x,y,near,k)=>{let w=Math.round(long*(.6+near*.7+k*.6));for(let i=0;i<w;i++){let u=i/(w-1)*2-1,j=Math.round(u*u*1.6);skip?.(x+i,y+j)||(p.put(x+i,y+j,light),Math.abs(
u)<.8&&p.put(x+i,y+j+1,dark))}})}function pebbles(p,n,from,to,c,{seed=1,skip}={}){let[a,b,d,e]=tones(c);strew(n,from,to,seed,skip,(x,y,near,k)=>{let w=k>.6?4:k>.25?3:2;p.rect(x,y+1,
w+1,1,mix(a,INK,.3)+"90"),w>2&&p.rect(x+1,y-1,w-2,1,e),p.rect(x,y,w,1,b),p.put(x,y,d),p.put(x+w-1,y,a)})}function plaster(p,x,y,w,h,c,{seed=1,foot="#a89a92"}={}){let[a,b,d]=tones(c);
p.block(x,y,w,h,c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=hash((x+i)*2.3+(y+j)*7.9+seed);p.put(x+i,y+j,j<1?mix(a,b,.35):j<2?mix(a,b,.7):i>w*.82?mix(a,b,k>.85?.45:.66):k>.93?
mix(a,b,.7):k<.12||i<1?d:b)}let bx=x+2+Math.floor(hash(seed+4)*(w-9)),by=y+3+Math.floor(hash(seed+8)*Math.max(1,h-9));p.rect(bx,by,4,1,mix("#b8604a",c,.35)),p.rect(bx+1,by+1,4,1,mix(
"#9c4c3e",c,.35));let[fa,fb,fd]=tones(foot);for(let i=0;i<w;i++){let k=Math.floor((x+i)/3);p.put(x+i,y+h-2,(x+i)%3===0?fa:hash(k+seed)>.5?fd:fb),p.put(x+i,y+h-1,(x+i+1)%3===0?fa:fb)}}
var sea=(p,from,cols,[far,near],much=.87)=>{for(let y=from;y<B;y++)for(let x=L;x<R;x++){let v=(y-from)/26+(th(x,y)-.5)*.14,l=hash(Math.floor((x+y*9)/(4+(y-from+4)*.22))+y*19);p.put(
x,y,y===from?far:l>much?v<.4?far:near:cols[Math.min(cols.length-1,Math.max(0,Math.floor(v*cols.length)))])}},path=(p,x,from,c,wide2=5)=>{for(let y=from;y<B;y++){let w=wide2+(y-from)*
.5;for(let i=-w;i<=w;i++)hash(Math.floor((i+y*5)/4)+y*7)>.35+Math.abs(i)/w*.6&&p.put(x+i,y,c)}},streaks=(p,l,[a,b])=>{for(let[x,y,w]of l)p.rect(x,y,w,1,a),p.rect(x+4,y+1,w*.7,1,b)},
windows=(p,x,y,w,h,lit,c,seed,sx=4,sy=5)=>{for(let j=y+3;j<y+h-2;j+=sy)for(let i=x+2;i<x+w-2;i+=sx){let v=hash(i*1.3+j*7.7+seed);v>.42&&p.rect(i,j,2,sy>4?3:2,v>.7?lit:mix(lit,c,.6))}};var MOON=[122,27],POOL=[30,88,38,6],inPool=(x,y,more=0)=>((x-POOL[0])/(POOL[2]+more))**2+((y-POOL[1])/(POOL[3]+more*.4))**2<1,WIRES=[["#ff8fb0",[[108,101],[118,101],[130,103],[142,
97],[152,92]]],["#ffd45e",[[122,95],[131,91],[140,94],[152,90]]],["#6cc4f4",[[88,97],[97,100],[110,96],[124,99],[140,99],[152,94]]]],along3=pts=>{let out=[],at=i=>pts[Math.max(0,Math.
min(pts.length-1,i))];for(let i=0;i<pts.length-1;i++)for(let k=0;k<16;k++){let t=k/16,[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)],[x,y]=[0,1].map(n=>Math.round(.5*(2*b[n]+(c[n]-a[n])*
t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t**3))),q=out[out.length-1];(!q||q[0]!==x||q[1]!==y)&&out.push([x,y])}return out},palm=(p,x,y,h,lean,seed)=>{shadow(p,x+
2,y+1,18);let at=j=>x+lean*(j/h)**1.7,tx=at(h),ty=y-h;p.part(t=>{let[a,b,d]=tones("#8a6478");for(let j=0;j<=h;j++){let w=j<4?3:2;for(let i=-w;i<=w-1;i++)t.put(at(j)+i,y-j,j%4===0?a:
i>w-3?d:b)}});for(let[dx,dy,c]of[[-19,6,"#2c5a62"],[19,7,"#2c5a62"],[-13,-4,"#3a7468"],[15,-3,"#3a7468"],[-8,12,"#3a7468"],[9,13,"#48886c"],[2,-9,"#48886c"]])p.part(t=>{let[a,b,d]=tones(
c);for(let i=0;i<=14;i++){let u=i/14,px=tx+dx*u,py=ty+dy*u*u-Math.sin(u*Math.PI)*5,long=Math.sin(Math.min(1,u*1.25+.12)*Math.PI)*4+1;for(let k=0;k<long;k++)t.put(px,py+k,k<1?d:(i+k+
seed)%3?b:a)}});p.part(t=>(t.ell(tx-2,ty+3,2,2,"#a86a4c"),t.ell(tx+2,ty+4,2,2,"#c4805a")))};function dunes(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#141a4c","#1e2460","\
#2c2f78","#433c8c","#66499a","#8f5aa0","#c07298","#e89a94"],80),stars(p,90,58,["#ffffff","#c8ccff","#8f94e0"],7),high(p,["#6a62b8","#5a54a8","#433f90","#36347e"]),p.glow(MOON[0],MOON[1],
34,30,"#cfd4ff",.3),disc(p,...MOON,12,"#f4f0ff");for(let[x,y,r]of[[-4,-3,3],[4,3,2.4],[3,-6,1.6],[-5,5,1.6]])disc(p,MOON[0]+x,MOON[1]+y,r,"#d6d2f0");let dune=(seed,base,tall,long,c,night3)=>{
let[a,b,d,e]=tones(c),dark=mix(a,night3,.5);for(let x=L;x<R;x++){let y0=Math.round(base-bump(x,seed,long)*(tall-T*.06));for(let y=y0;y<B;y++){let q=x+(y-y0)*1.7,s=bump(q+2,seed,long)-
bump(q-2,seed,long)+(th(x,y)-.5)*.02,w=mod(y+Math.sin(x/8+y/3)*1.6,5)<1;p.put(x,y,y===y0?e:s>.012?w?mix(dark,b,.4):dark:w?mix(b,a,.25):y-y0<4?d:b)}}};dune(6,74,17,58,"#8a5c96","#2c\
2468"),dune(3,80,15,44,"#b0708e","#3a2a6c"),dune(12,87,9,60,"#cf8d86","#4a3070");for(let x=L;x<R;x++){let edge2=84+Math.round(rough(x,14,40)*4);for(let y=edge2;y<B;y++){let u=(y-edge2)/
(104-edge2),w=mod(y+Math.sin(x/9+y/4)*1.8,4.5)<1;p.put(x,y,y===edge2?"#ffd8b4":w?mix("#c98a80","#a8708a",u):mix("#e4a88c","#cb8e8c",u)),y>edge2+4&&hash(x*3.7+y*9)>.985&&p.put(x,y,"\
#ffe6c8")}}pebbles(p,14,96,B-2,"#a8708a",{seed:5});for(let y=78;y<98;y++)for(let x=POOL[0]-52;x<POOL[0]+52;x++)if(inPool(x,y)){let k=(y-POOL[1]+POOL[3])/(POOL[3]*2);p.put(x,y,inPool(
x,y-1)?mix("#8a68b0","#2c3c88",k+(th(x,y)-.5)*.3):"#1a2458")}else inPool(x,y,3+rough(x,3,6)*3)&&p.put(x,y,hash(x+y*5)>.6?"#4c7a6c":"#3a6464");for(let[y,w]of[[85,5],[87,9],[89,7],[91,
4]])p.rect(POOL[0]+12-w/2,y,w,1,"#f0ecff");tufts(p,26,82,97,["#2c5458","#4c7a6c","#7fae84"],{seed:8,skip:(x,y)=>!inPool(x,y,9)||inPool(x,y,1)}),palm(p,8,84,40-Math.round(T*.2),9,1),
palm(p,-4,90,28,-8,2),more>24&&(palm(p,236,92,36,8,3),palm(p,-50,96,34,7,4),stone(p,262,99,18,9,"#8a6090")),shadow(p,165,97,66);for(let[x,lean]of[[147,-9],[178,11]])p.part(t=>{let[
a,b,d]=tones("#c07c80");for(let j=0;j<34;j++){let u=j/33,half=Math.sin(Math.min(1,u*.9+.06)*Math.PI*.62)*9,cx=x+lean*(1-u);for(let i=-half;i<=half;i++)t.put(cx+i,46+j,i>half-2.5?a:
i<-half+2?d:Math.abs(i)<half-4?"#8c5474":b)}});p.part(t=>{let[a,b,d,e]=tones("#d8988a");for(let x=122;x<=212;x++){let u=(x-165)/45,top=97-Math.cos(u*Math.PI/2)**1.25*32-rough(x,9,11)*
2;for(let y=Math.round(top);y<97;y++){let w=mod(y+Math.sin(x/7+y/3)*1.5,5)<1,night3=x-172-(y-66)*.55+rough(y,4,6)*3>0;t.put(x,y,y<top+1?e:night3?w?mix(a,b,.6):mix(a,b,.35):y<top+4?
d:w?mix(b,a,.3):b)}}},"#5a3458"),p.ell(160,84,14,13,"#7c4a62"),p.ell(160,85,12,12,"#3a2038"),p.ell(160,87,10,10,"#6a3a3c"),p.ell(161,89,7,8,"#b86a40"),p.glow(160,88,26,20,"#ffb45a",
.55),p.rect(145,97,31,3,"#cb8e8c");for(let[x,y,c]of[[181,98,"#6a4fb0"],[172,100,"#e0705a"],[189,101,"#2f8f98"]])shadow(p,x,y,16),p.part(t=>{let[a,b,d]=tones(c);t.ell(x,y-3.4,7.6,3.6,
b),t.rect(x-5,y-6,8,1,d),t.rect(x-5,y-1,11,1,a);for(let s of[-8,8])t.rect(x+s,y-4,1,2,"#ffd86a")});for(let[c,pts]of WIRES){let[a,,d]=tones(c),l=along3(pts);for(let[x2,y2]of l)p.rect(
x2,y2+2,1,1,"#7a4a6a80");p.part(t=>l.forEach(([x2,y2])=>(t.rect(x2,y2,1,2,c),t.put(x2,y2+1,a)))),l.forEach(([x2,y2],i)=>i%7===3&&p.put(x2,y2,d));let[x,y]=l[0];p.part(t=>(t.ell(x,y+
1,3.4,2,"#e4a88c"),t.rect(x-2,y,4,1,"#ffd8b4")),"#a8708a")}return full(p,B-1,1,"#a8708a"),p}var BAY=66,THRONE=97+BAY,FLOOR=84,GOLD="#e0a030",RED="#c02c40",STONE="#a8958e",MARBLE="#e4d8cc",BLUE="#3f4aa8",candles=()=>{let l=[];for(let x=97-BAY/2-BAY*8;x<R+8;x+=BAY)if(x>L-8)
for(let i of[-5,0,5])l.push([x+i,i?40:37]);for(let[cx,cy]of lustres())for(let i of[-15,-9,0,9,15])l.push([cx+i,cy-6+(Math.abs(i)===9?2:0)]);return l},lustres=()=>T>-44?[]:[97-BAY,97+
BAY,97-BAY*3,97+BAY*3].map(x=>[x,T<-100?T+36+Math.min(44,Math.round(-T*.32)):Math.round(T*.5)-6]),CROWN=["g..g..g","gg.g.gg","ggggggg","grgbgrg","ggggggg"],GEMS={g:"#ffd45e",r:"#ff\
5a6e",b:"#6ac8ff",d:"#c88a28"},wall=p=>{for(let y=T;y<FLOOR;y++){let row=Math.floor((y+400)/9),j=mod(y+400,9);for(let x=L;x<R;x++){let at=x+4e3+row%2*11,i=mod(at,22),k=hash(Math.floor(
at/22)*3.1+row*7.7),c=mix(STONE,k>.6?"#c8b4a4":"#7f6f80",Math.abs(k-.6)*.42),grain=hash(x*3.3+y*17.1);p.put(x,y,j===8||i===21?mix(STONE,"#4a3c54",.42):j===0||i===0?mix(c,"#f4e4cc",
.3):j===7?mix(c,"#5a4a60",.2):grain>.965?mix(c,"#5a4a60",.26):grain<.03?mix(c,"#f4e4cc",.24):c)}}},arch=(y,top,w)=>{let up=top+w*1.732-y;return up<=0?w:Math.sqrt(Math.max(0,4*w*w-up*
up))-w},glass=(p,cx,top,foot,w,lights)=>{let spring2=top+w*1.732,ry=Math.round(top+w*.98),round=w*.38,PALE=["#fff0b0","#ffe48a","#cfeefc","#a8dcf4","#ffd8c0"],RIM=["#d83a50","#3f62\
d8","#e8a83a","#2f9a7a"];p.part(t=>{for(let y=Math.floor(top)-3;y<foot+3;y++){let h=arch(y,top-3,w+3);for(let x=Math.ceil(-h);x<=h;x++)t.put(cx+x,y,x<-h+1.2?"#fff4e2":x<0?MARBLE:x>
h-1.2?"#a08c90":"#ccbcb4")}});let wide2=(w*2-2*(lights-1))/lights;for(let y=Math.floor(top);y<foot;y++){let h=arch(y,top,w);for(let x=Math.ceil(-h);x<=h;x++){let X=cx+x,far=Math.hypot(
x,y-ry);if(y>foot-1||x<=-h+.6){p.put(X,y,"#6a5868");continue}if(far<round+1.4){let a=Math.floor((Math.atan2(y-ry,x)+Math.PI)/6.283*12);p.put(X,y,far>round?"#8a7880":far>round-2.6?far>
round-.7?"#3a2c48":RIM[a%2?1:0]:"#4a3aa8");continue}let u=x+w,n=Math.min(lights-1,Math.floor(u/(wide2+2))),i=u-n*(wide2+2),head=ry+round+1+Math.abs(n-(lights-1)/2)*-3,mid=wide2/2,side=arch(
y,head,mid),off=Math.abs(i-mid+.5);if(i>=wide2||y<head+1&&far<w*1.1||off>side){let small=y<spring2+2&&i<wide2&&off>side+1.5&&far>round+3&&Math.abs(x)<h-2,lead=mod(X+y*2,9)===0||mod(
X-y*2,9)===0,cell2=Math.floor((X+y*2)/9)*3+Math.floor((X-y*2)/9),tint=RIM[mod(n+(x>0?2:1)+(hash(cell2)>.6?1:0),4)];p.put(X,y,small?lead?"#3a2c48":mix(tint,"#fff4d0",hash(cell2*5)*.35):
i>=wide2&&mod(Math.round(i),2)?"#8a7880":"#cabab2");continue}let edge2=side-off,q=mod(X+y,8)===0||mod(X-y,8)===0,pane2=Math.floor((X+y)/8)*5+Math.floor((X-y)/8)*11,sun=1-(y-top)/(foot-
top),c;edge2<.8?c="#3a2c48":edge2<2.4?c=mod(y,6)===0?"#3a2c48":RIM[mod(Math.floor(y/6)+n,4)]:edge2<3.2?c="#5a4a68":q?c="#a88c78":c=mix(PALE[Math.floor(hash(pane2+n)*PALE.length)],"\
#ffffff",sun*.3+(hash(pane2*3)>.7?.25:0)),p.put(X,y,c)}}w>16?p.art(cx-3,ry-2,CROWN,GEMS):p.rect(cx-1,ry-1,2,3,"#ffd45e"),p.block(cx-w-6,foot+1,w*2+12,4,MARBLE)},arms=(p,x,y)=>{p.part(
t=>{for(let j=0;j<13;j++){let h=j<7?5:5-(j-6)*.8;t.rect(x-h,y+j,h,1,j<6?"#d83a50":"#ffd45e"),t.rect(x,y+j,h+1,1,j<6?"#ffd45e":"#3f62d8")}},"#4a3448")},column2=(p,x,top)=>{let[a,b,d,
e]=tones(MARBLE);p.part(t=>{for(let y=top;y<80;y++)for(let i=-5;i<=5;i++){let flute=mod(i+5,3)===2;t.put(x+i,y,flute?mix(a,b,i<0?.55:.3):i<-3?d:i<-1?"#ffffff":i<2?b:i<4?mix(b,a,.35):
mix(b,a,.62)),Math.abs(i-Math.sin(y/7+x)*4-Math.sin(y/2.7)*.8)<.5&&hash(y+x)>.35&&t.put(x+i,y,mix(b,"#9a7f96",.5))}}),p.block(x-6,top+5,13,2,GOLD),p.part(t=>{for(let j=0;j<6;j++){let h=6+
j*0+(5-j)*.6;for(let i=-h;i<=h;i++)t.put(x+i,top-1+j,mod(Math.round(i)+20,4)===0?"#9a6420":j<2?"#ffe08a":i<0?"#f0b840":"#c88a28")}for(let s of[-1,1])t.ell(x+s*8,top,2,2,s<0?"#ffe08\
a":GOLD)}),p.block(x-10,top-5,21,4,MARBLE),p.block(x-6,78,13,2,GOLD),p.block(x-7,80,15,3,MARBLE),p.block(x-9,83,19,4,mix(MARBLE,"#a08c90",.25))},sconce=(p,x)=>{p.part(t=>{t.rect(x-
1,47,3,8,GOLD),t.rect(x-1,47,1,8,"#ffe08a"),t.ell(x,55,2,1.6,"#c88a28");for(let i=-5;i<=5;i++)t.rect(x+i,48-(Math.abs(i)>3?1:0)+(Math.abs(i)<2?1:0),1,1,i<0?"#ffe08a":GOLD);for(let i of[
-5,0,5])t.rect(x+i-1,i?46:43,3,1,"#ffd45e");t.rect(x,44,1,5,GOLD);for(let i of[-5,0,5])t.rect(x+i,i?42:39,1,4,"#fff8e8"),t.rect(x+i+1,i?42:39,1,4,"#dccdb8")})},banner=(p,cx,y,long,c)=>{
let[a,b,d]=tones(c);p.part(t=>{for(let i=-11;i<=11;i++){let end=long-(11-Math.abs(i))*-.1-Math.max(0,9-Math.abs(Math.abs(i)-11)*1)*0+Math.abs(i)/11*7-7,fold=Math.sin(i*.62+.6);for(let j=0;j<
end;j++){let rim=Math.abs(i)>9||j>end-3;t.put(cx+i,y+j,rim?fold>.3?"#ffe08a":fold>-.5?"#e8ac3a":"#b47820":fold>.45?d:fold>-.45?b:mix(b,a,.6))}}}),p.art(cx-6,y+Math.round(long*.1)+1,
["g.....g.....g","gg...ggg...gg","ggg.ggggg.ggg","ggggggggggggg","gwggggwggggwg","ggggggggggggg",".ddddddddddd.",".............",".ggggggggggg."],{g:"#ffd45e",w:"#fff8dc",d:"#c88a2\
8"});for(let j of[.5,.72])for(let i of[-5,0,5])p.art(cx+i-1,y+Math.round(long*j),[".g.","ggg",".g."],{g:mix("#ffd45e",c,.25)});p.part(t=>{t.rect(cx-14,y-2,29,2,GOLD),t.rect(cx-14,y-
2,29,1,"#ffe08a");for(let s of[-15,15])t.ell(cx+s,y-1,1.6,1.6,"#ffd45e")})},armour=(p,x)=>{let S="#a4b0c8",[a,b,d,e]=tones(S);shadow(p,x,92,26),p.block(x-11,86,22,6,mix(MARBLE,"#a0\
8c90",.3)),p.block(x+11,34,1,52,"#8a5a38"),p.part(t=>t.art(x+6,24,[".....e....",".....e....",".....e....",".....ed...","....eedb..","e...ee.dbb","dd..ee.ddb",".dddeedddb","..d.ee.d\
db","....ee.dbb",".....e.bb.",".....e...."],{a,b,d,e}));for(let s of[-1,1])p.part(t=>{let X=x+s*4-2;t.rect(X,74,5,10,b),t.rect(X,74,1,10,e),t.rect(X+4,74,1,10,a),t.rect(X-1,76,6,3,
d),t.rect(X,79,5,1,a),t.rect(X-(s<0?2:0),83,7,3,d),t.rect(X-(s<0?2:0),85,7,1,a)});p.oy+=9,p.part(t=>{for(let j=0;j<7;j++){let h=6+j*.45;t.rect(x-h,61+j,h*2+1,1,j%3===2?a:b),t.rect(
x-h,61+j,2,1,d)}for(let j=0;j<16;j++){let h=j<9?8:8-(j-8)*.35;for(let i=-h;i<=h;i++)t.put(x+i,45+j,i<-h+2?d:Math.abs(i)<.6?e:i<0?mix(b,d,.4):i>h-2?a:b)}t.rect(x-6,59,13,2,"#8a4a30"),
t.rect(x-1,59,3,2,"#ffd45e");for(let i of[-5,5])t.put(x+i,48,"#ffd45e")}),p.part(t=>{t.ell(x-10,48,3.6,3.6,d),t.ell(x-9,49.5,2.6,2.2,b),t.rect(x-12,52,4,12,b),t.rect(x-12,52,1,12,e),
t.rect(x-12,57,4,1,a),t.rect(x-12,63,5,3,d)}),p.part(t=>{t.ell(x+10,48,3.6,3.6,b),t.ell(x+9,47,2,1.6,d),t.rect(x+9,52,4,7,b),t.rect(x+12,52,1,7,a),t.rect(x+8,58,5,4,d),t.rect(x+8,61,
5,1,a)}),p.part(t=>{for(let i=0;i<11;i++){let y=28-Math.sin(i/10*Math.PI*.8)*5+i*.5;t.rect(x-1-i,y,2,4-Math.abs(i-6)*.25,i%3===2?"#e8566a":"#c8283e")}}),p.part(t=>{t.ell(x,37,6,7,b),
t.ell(x-1.6,35,3.6,4.4,d),t.rect(x-3,31,2,2,e),t.rect(x-6,36,13,3,a),t.rect(x-5,37,11,1,"#20182c"),t.rect(x-6,35,13,1,e);for(let i of[-3,0,3])for(let j of[40,42])t.put(x+i,j,"#3a34\
50");t.rect(x-5,44,11,2,d),t.rect(x,30,1,5,"#ffd45e")}),p.oy-=9},throne=(p,x,top)=>{let[a,b,d]=tones(RED);p.part(t=>{for(let y=top+8;y<80;y++)for(let i=-21;i<=21;i++){let f=Math.sin(
i*.72);t.put(x+i,y,mix(BLUE,"#141638",f>.4?.2:f>-.4?.36:.52))}});for(let y=top+14;y<78;y+=9)for(let i of[-15,15])p.art(x+i-1,y,["c.c","ccc"],{c:"#8a7ac0"});for(let s of[-1,1])p.part(
t=>{for(let y=top+6;y<80;y++){let v=y<56?(y-top)/(56-top):1-(y-56)/40,wide2=12-v*v*6;for(let i=0;i<wide2;i++){let f=Math.sin(i/wide2*9+.6);t.put(x+s*(23-i),y,f>.4?d:f>-.3?b:mix(b,a,
.7))}}t.rect(x+s*20-3,55,6,2,"#ffd45e"),t.rect(x+s*17-1,57,2,5,GOLD)});p.part(t=>{for(let i=-25;i<=25;i++){let u=mod(i+25,10),deep=5+Math.sqrt(Math.max(0,25-(u-5)**2))*.6;for(let j=0;j<
deep;j++)t.put(x+i,top+3+j,j>deep-2?"#ffd45e":u<3?d:u<7?b:mix(b,a,.6))}t.rect(x-26,top,53,4,GOLD),t.rect(x-26,top,53,1,"#ffe08a"),t.rect(x-26,top+3,53,1,"#9a6420");for(let i=-22;i<=
22;i+=4)t.rect(x+i,top+1,2,1,"#fff0b8")});for(let i=-20;i<=20;i+=10)p.art(x+i-1,top+12,["g","y","g"].map(k=>k+k),{g:GOLD,y:"#ffe08a"});for(let[y,h,half]of[[86,7,28],[80,6,23]]){p.block(
x-half,y,half*2+1,h,MARBLE),p.rect(x-half+1,y+1,half*2-1,1,"#fff8ec"),p.rect(x-half,y+2,half*2+1,1,"#b8a4a4");for(let i=-half+6;i<half;i+=11)p.rect(x+i,y+3,1,h-4,"#c4b2ae")}for(let[
y,h]of[[80,6],[86,7]])for(let i=-12;i<=12;i++)for(let j=0;j<h;j++)p.put(x+i,y+j,Math.abs(i)>10?j<2?"#ffe08a":GOLD:j<2?d:j===2?a:b);p.part(t=>{for(let y=33;y<70;y++){let h=arch(y,26,
11);for(let i=Math.ceil(-h);i<=h;i++){let e=h-Math.abs(i);t.put(x+i,y,e<1?i<0?"#ffe08a":"#b47820":e<2.6?i<0?"#f0b840":GOLD:e<3.4?"#8a4a20":i<-3?d:i<4?b:mix(b,a,.5))}}});for(let r=0;r<
4;r++)for(let i=-1;i<=1;i++){let X=x+i*5+(r%2?2.5:0),Y=42+r*5;Math.abs(X-x)>6||(p.put(X,Y,"#ffd45e"),p.put(X-1,Y+1,a),p.put(X+1,Y+1,a),p.put(X,Y-1,mix(b,a,.5)))}p.part(t=>{t.art(x-
5,22,["g....g....g","gg..ggg..gg","ggg.ggg.ggg","ggggggggggg","gbggrrrggbg","ggggrrrgggg",".ddddddddd."],{g:"#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#b47820"});for(let s of[-1,1])t.ell(
x+s*11,37,1.6,1.6,"#ffe08a")}),p.part(t=>{t.rect(x-11,62,23,5,b),t.rect(x-11,62,23,1,"#f08a90"),t.rect(x-10,63,21,1,d),t.rect(x-12,67,25,3,GOLD),t.rect(x-12,67,25,1,"#ffe08a");for(let i=-10;i<=
10;i+=5)t.rect(x+i,68,1,1,"#ff5a6e");for(let s of[-1,1])t.rect(x+s*10-1,70,3,9,s<0?"#f0b840":"#b47820"),t.rect(x+s*10-2,77,5,2,"#ffd45e")});for(let s of[-1,1])p.part(t=>{t.rect(x+s*
12-1,55,3,12,s<0?"#f0b840":"#b47820"),t.rect(x+s*12-2,53,5,2,"#ffe08a"),t.ell(x+s*12,51.5,2,2,s<0?"#ffe08a":"#e8ac3a")})},portrait=(p,x,y)=>{p.part(t=>{t.rect(x-17,y,35,32,GOLD),t.
rect(x-17,y,35,1,"#ffe08a"),t.rect(x-17,y,1,32,"#ffe08a"),t.rect(x-17,y+31,35,1,"#8a5a1c"),t.rect(x+17,y,1,32,"#8a5a1c");for(let i=-15;i<17;i+=4)for(let j of[1,29])t.rect(x+i,y+j,2,
1,"#fff0b8");for(let j=3;j<29;j+=4)for(let i of[-16,16])t.rect(x+i,y+j,1,2,"#fff0b8");t.rect(x-14,y+3,29,26,"#7a4a20");for(let j=0;j<24;j++)for(let i=-13;i<=13;i++)t.put(x+i,y+4+j,
Math.hypot(i+2,j-10)+th(x+i,y+j)*3<12?"#6a7a68":"#46564e")});for(let j=0;j<9;j++){let h=7+j*.6;p.rect(x-h,y+19+j,h*2+1,1,j<3?"#fff4ec":RED),j<3&&p.put(x-4+j*4,y+20+j%2,INK)}p.rect(
x-7,y+11,13,9,"#b07840"),p.rect(x-6,y+10,11,1,"#c89058"),p.rect(x-9,y+14,6,6,"#8a5a38"),p.rect(x-9,y+14,6,1,"#a87048"),p.put(x-8,y+15,INK),p.rect(x-2,y+13,3,1,INK),p.put(x-1,y+14,INK),
p.rect(x+4,y+9,2,3,"#8a5a38"),p.art(x-5,y+5,["g..g..g..","gg.g.gg..","ggggggg..","wwwwwwww."],{g:"#ffd45e",w:"#fff4ec"})},harp=(p,x)=>{shadow(p,x,92,30);for(let i=0;i<9;i++)p.line(
[[x-9+i*2,50+Math.abs(i-3)*.8],[x-7+i*2,86-i*3.6]],"#fff4d8");p.part(t=>{for(let j=0;j<42;j++)t.rect(x-13+(j>36,0),47+j,3,1,mod(j,7)===0?"#9a6420":"#f0b840");for(let j=0;j<42;j++)t.
rect(x-13,47+j,1,1,"#ffe08a");for(let i=0;i<24;i++)t.rect(x-11+i,46+Math.sin(i/5.4)*4-i*.1,1,3,i<12?"#ffd45e":GOLD);for(let j=0;j<36;j++)t.rect(x+12-j*.56,50+j,4,1,j%9===0?"#ffe08a":
"#c88a28");t.ell(x-12,45,3,3,"#ffe08a"),t.ell(x-12,45,1.2,1.2,"#c88a28"),t.rect(x-15,87,18,4,"#c88a28"),t.rect(x-15,87,18,1,"#ffe08a")})},lustre=(p,x,y)=>{for(let j=T;j<y-14;j++)p.
put(x+(j%3===0?1:0),j,j%3?"#8a5a1c":"#ffd45e");p.part(t=>{t.ell(x,y-13,2,2,"#ffe08a"),t.rect(x-1,y-12,3,14,GOLD),t.rect(x-1,y-12,1,14,"#ffe08a");for(let i=-16;i<=16;i++)t.rect(x+i,
y+3-(i/16)**2*3,1,2,i<0?"#ffd45e":"#c88a28");t.ell(x,y+6,3,2.4,GOLD);for(let i of[-15,-9,0,9,15]){let b=y+(Math.abs(i)===9?2:0);t.rect(x+i-1,b,3,1,"#ffe08a"),t.rect(x+i,b-4,1,4,"#f\
ff8e8"),t.rect(x+i+1,b-4,1,4,"#dccdb8")}});for(let i of[-12,-6,0,6,12])p.art(x+i,y+7-Math.round((i/12)**2*2)+(i?0:3),["w","b","w"],{w:"#ffffff",b:"#a8dcf4"})};function throneRoom(more,{
up,down}={}){let p=sheet(more,up,down),top=Math.round(T*.62);wall(p);let far=Math.ceil((R-97)/BAY)+1;for(let k=-far;k<=far;k++){let x=97+k*BAY;if(!(x<L-50||x>R+50)){if(k)k%2&&k!==1?
banner(p,x,18+Math.round(T*.4),40-Math.round(T*.22),k%4===3||k%4===-1?RED:BLUE):k===-2?portrait(p,x,26+Math.round(T*.1)):k!==1&&glass(p,x,16+top,62,13,2);else{glass(p,x,8+top,71,21,
3);for(let[i,y]of[[-15,51],[15,51]])arms(p,x+i,y);p.art(x-4,50,["..r...r..",".rrr.rrr.","rrrrrrrrr","rwrrrrrrr",".rrrrrrr.","..rrrrr..","...rrr...","....r...."],{r:"#e8384e",w:"#ff\
c0c8"})}T<-100&&k&&(k%2||k===-2)&&glass(p,x,T+18,T+18+Math.min(44,-T*.32),11,1)}}for(let k=-far;k<=far;k++)column2(p,97+BAY/2+k*BAY,T+11),sconce(p,97+BAY/2+k*BAY);p.rect(L,T,R-L,6,
"#8a2438"),p.rect(L,T,R-L,1,"#5a1830"),p.rect(L,T+5,R-L,1,"#ffe08a"),p.rect(L,T+6,R-L,1,INK);for(let x=L-mod(L,8);x<R;x+=8)p.art(x,T+1,[".g..","ggg.",".g.."],{g:"#e8ac3a"});for(let[
x,y]of lustres())lustre(p,x,y);for(let y=FLOOR;y<B;y++){let d2=y-58,v=1500/d2;for(let x=L;x<R;x++){let u=(x-97)*30/d2/17+500.5,odd=(Math.floor(u)+Math.floor(v/9))%2,rim=u-Math.floor(
u)<.045,vein=hash(Math.floor(x/3+y*2.3)*1.7+y)>.93,c=odd?"#e8dac8":"#9c8494";p.put(x,y,rim?mix(c,"#5a4860",.3):vein?mix(c,odd?"#b8a0a0":"#b8a0b0",.55):c)}}p.rect(L,FLOOR,R-L,1,"#4a\
3c50"),p.rect(L,FLOOR+1,R-L,1,"#c8b4a8");for(let y=FLOOR+2;y<B;y++)for(let x=58;x<124;x++){let i=x+(y-FLOOR)*1.1-70,n=Math.floor(i/7);i>=0&&i<49&&mod(i,7)>1&&th(x,y)>.2&&p.put(x,y,
["#ff8a8a50","#ffe48a60","#8ac8ff50"][n%3])}throne(p,THRONE,9+Math.round(T*.3));for(let k=-far;k<=far;k++){let x=97+k*BAY;if(k%2&&k!==1)armour(p,x);else if(k&&k!==1&&k!==-2)harp(p,
x);else if(k===-2){shadow(p,x,92,44);for(let s of[-1,1])p.block(x+s*16-1,80,3,11,GOLD);p.block(x-20,76,41,5,RED),p.rect(x-19,76,39,1,"#f08a90"),p.rect(x-20,81,41,1,"#ffd45e");for(let i=-14;i<=
14;i+=7)p.put(x+i,78,"#ffd45e")}}let[a,b,d]=tones(RED);for(let y=93;y<102;y++)for(let x=L;x<R;x++){let j=y-93,q=mod(x,12),rug2=hash(x*2.1+y*9.7);p.put(x,y,j===0||j===8?"#6a1428":j===
1||j===7?q%3===0?"#b47820":j===1?"#ffd870":"#e0a030":Math.abs(q-6)+Math.abs(j-4)===2||q===6&&j===4?mix("#ffd45e",RED,.3):rug2>.86?mix(b,d,.6):rug2<.14?mix(b,a,.35):b)}for(let[x,y]of candles())
mod(x-97-BAY/2,BAY)===0&&p.glow(x,y-2,26,26,"#ffb85a",.34);for(let[x,y]of lustres())p.glow(x,y-4,42,34,"#ffb85a",.36);return p.shade((x,y)=>Math.max(0,(Math.abs(x-p.w/2)-p.w/2+26)/
26)*.24+Math.max(0,1-(y-T)/26)*.22),p}var places_exports={};__export(places_exports,{brink:()=>brink,clouds:()=>clouds,floors:()=>floors,harbour:()=>harbour,lantern:()=>lantern,pond:()=>pond,rainforest:()=>rainforest,spring:()=>spring,
steam:()=>steam,street:()=>street,waterfall:()=>waterfall});var steam=(p,x,y,high2,seed,c="#fff4f0",f=0)=>{for(let j=0;j<high2;j++){let u=j/high2,half=Math.round(Math.sin(Math.min(1,u*1.15)*Math.PI)*2.6*(.7+.3*Math.sin(j/3+seed-f/4))),m=Math.
round(x+Math.sin(j/5.5+seed-f/7)*(1+u*4)),a=u<.35?"9c":u<.7?"74":"44";p.rect(m-half,y-j,half*2+1,1,c+a),half>1&&p.rect(m-half+1,y-j,half,1,c+"50")}};function spring(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#3d3a7c","#5a4590","#80529b","#aa649c","#d57d92","#f29d86","#fbc08d","#ffdfa8"],72),stars(p,16,26,["#ffffff","#c9b6ea","#9486c8"],4),disc(p,128,50,
9,"#ffe9b0"),disc(p,128,50,7,"#fff6d8");for(let[x,y,w]of[[20,36,34],[92,24,26],[140,42,40],[58,46,30]])p.rect(x,y,w,1,"#f6b0a4"),p.rect(x+4,y-1,w*.6,1,"#ffd0b4"),p.rect(x-6,y+1,w*.7,
1,"#c97a9a");high(p,["#e8a8b8","#c98cb4","#a074ac","#7c5c9c"]);let peak=26+Math.round(T*.32);mountains(p,{tops:[[92,78-peak,1.55]],base:78,to:78,c:"#8a6ab0",cool:"#3f3478",snow:"#f\
fe6dc",cap:.4,seed:6,jag:2,haze:["#e0a0b8",56]});for(let[seed,base,tall,long,c,mist]of[[4,66,12,34,"#8a6aa2","#c98fae"],[9,72,11,22,"#66538c","#a679a4"]])for(let x=L;x<R;x++){let top=Math.
round(base-rough(x,seed,long)*tall);for(let y=top;y<80;y++){let v=(y-top)/(80-top);p.put(x,y,y===top?mix(c,"#ffd0c0",.35):v+(th(x,y)-.5)*.2>.62?mist:c)}}for(let k=Math.floor(L/6)-1;k*
6<R+6;k++){let x=k*6+Math.round(hash(k+9)*3),h=9+Math.round(hash(k*3+2)*8);for(let j=0;j<h;j++){let w=Math.round(j%4*.5+j*.24);p.rect(x-w,80-h+j,w*2+1,1,"#3d3564"),p.rect(x+1,80-h+
j,w,1,"#544880")}}let hx=142,end=Math.min(R,232);more&&tree(p,262,84,60-T*.4,22-T*.1,"#d8502f",{seed:6,bark:"#5a3a38",ink:"#2a1a28"}),p.wood(hx,46,end-hx,34,"#6e4433",0);for(let x=hx;x<
end;x+=13)p.rect(x,46,2,34,"#472b28");for(let x of[hx+4,hx+17,hx+58,hx+71])if(!(x>end-8)){p.rect(x,52,9,17,"#ffdf9a"),p.rect(x,52,9,5,"#fff2c4"),p.rect(x+4,52,1,17,"#8a5638");for(let y of[
57,63])p.rect(x,y,9,1,"#8a5638")}p.rect(hx+30,50,22,30,"#2f1f2a"),p.rect(hx+32,58,18,22,"#ffc673");for(let i=0;i<4;i++)p.rect(hx+30+i*5.5,51,5,13,i%2?"#2f5d8e":"#356aa0"),p.rect(hx+
30+i*5.5,51,1,13,"#5b93c4");p.art(hx+38,53,[".w..w.w","w..w..w",".w..w.w",".......","w.....w",".wwwww."],{w:"#fff4dc"}),p.part(t=>{for(let j=0;j<13;j++){let x=hx-12+Math.round(18*(1-
((j+1)/13)**1.8));for(let q=x;q<Math.min(R,248-(x-hx));q++)t.put(q,34+j,j>10?"#2a2440":(q+(j>>2)*2)%5===0?"#332d50":j%4===0?"#6a6796":"#4a4672")}}),p.glow(hx+14,62,34,26,"#ffb35a",
.5),p.glow(hx+41,70,28,24,"#ffb35a",.5);let grown=-T*.42;for(let[x,h,r,c,seed]of[[-104,66,25,"#f0a0c0",5],[-46,62,23,"#d8502f",9],[14,74,27,"#ee94b8",4]])x>L-30&&tree(p,x,80,h+grown,
r+grown*.22,c,{seed,bark:"#5a3a44",flat:.66,ink:"#3a1f38"});for(let x=Math.floor(L/4)*4;x<46;x+=4){let top=50+(x%8?1:0);p.rect(x,top,4,30,"#a8874a"),p.rect(x,top,1,30,"#e0c07a"),p.
rect(x+3,top,1,30,"#6d5230");for(let y=top+7+mod(x,3)*2;y<78;y+=11)p.rect(x,y,4,1,"#6d5230");p.rect(x,top-1,4,1,INK)}p.rect(46,50,1,30,INK);for(let y of[56,71]){p.rect(L,y,46-L,2,"\
#7d5c34"),p.rect(L,y,46-L,1,"#c49a5a");for(let x=2-Math.floor(more/8)*8;x<46;x+=8)p.rect(x,y-1,1,4,"#33242a")}full(p,78,26,"#6d5a6a");for(let y=78;y<91;y++)for(let x=20;x<176;x++)if(((x-
98)/78)**2+((y-84)/7)**2<1){let v=(y-77)/13;p.put(x,y,v<.3?"#3f8c96":v<.62?"#55aaa8":"#77c6b6"),hash(Math.floor(x/5)+y*13)>.78&&p.put(x,y,"#a9e6cc"),Math.abs(x-128+Math.sin(y*2)*3)<
6&&y&1&&p.put(x,y,"#ffe3a8")}for(let y=89;y<B;y++)for(let x=L;x<R;x++){if(((x-98)/80)**2+((y-84)/8.5)**2<1)continue;let r=y<95?0:1,k=Math.floor((x+r*13)/24),c=mix("#8a7280","#9d849\
0",hash(k+r*9)),f=mod(x+r*13,24);p.put(x,y,f===0||y===95?"#5b4a5e":f===1||y===96?"#b79ca2":hash(x*1.7+y*31)>.95?"#7c6674":c)}for(let[x,y,w,h,c]of[[22,88,17,9,"#77697e"],[39,91,13,6,
"#8a7a8a"],[55,92,14,6,"#74667a"],[146,92,15,7,"#80708a"],[131,93,13,5,"#6d6076"],[164,91,14,8,"#8a7a8a"],[181,88,16,10,"#74667a"]])stone(p,x,y,w,h,c);let lx=53;shadow(p,lx,97,20),
p.block(lx-6,93,13,4,"#8b8296"),p.block(lx-2,81,5,12,"#7d7488"),p.block(lx-5,78,11,3,"#968ca0"),p.block(lx-4,69,9,9,"#7d7488"),p.rect(lx-2,71,5,5,"#ffd774"),p.rect(lx-1,72,3,3,"#ff\
f4c0"),p.part(t=>[5,7,9].forEach((h,j)=>t.rect(lx-h,66+j,h*2+1,1,j?"#756c82":"#a89fb2"))),p.block(lx-1,62,3,3,"#968ca0"),p.glow(lx,73,34,30,"#ffb04a",.65),shadow(p,141,101,18),p.wood(
134,92,14,9,"#b87c48"),p.rect(134,95,14,1,"#ffd98a"),p.part(t=>{t.rect(135,89,9,4,"#fff4e4"),t.rect(135,91,9,1,"#e8a0a0")});for(let[x,y]of[[84,86],[76,90],[62,95],[18,96],[106,82],
[150,87],[112,98],[30,99]])p.rect(x,y,2,1,"#ffc4d8"),p.put(x,y+1,"#d87ca4");return p}function clouds(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#15143f","#1d1c52","#29276\
6","#38337b","#4e418f","#6d519e","#9365a8","#bd7fae"],78),stars(p,90,62,["#ffffff","#b9b4f0","#7a74c0"],8);for(let x=L;x<R;x++)for(let j=-9;j<9;j++){let y=46+T*.5-x*.2+j;hash(x*3.3+
j*17)>.9+Math.abs(j)*.011&&p.put(x,y,hash(x+j)>.6?"#d8ccff":"#7f74c8")}let mx=126,my=29+Math.round(T*.42);for(let[r,c]of[[27,"#8f86ff22"],[22,"#a79cff30"]])p.ell(mx,my,r,r,c);for(let y=-15;y<=
15;y++)for(let x=-15;x<=15;x++)if(x*x+y*y<=232){let far=Math.hypot(x-3,y+3);p.put(mx+x,my+y,far<9?"#fffbe6":far<15.4?"#fdeebc":"#ecd097")}for(let[x,y,r]of[[-5,-4,3],[4,5,4],[-7,6,2],
[6,-7,2],[0,10,2]])disc(p,mx+x,my+y,r,"#e8cd96"),disc(p,mx+x+1,my+y+1,r-1,"#f3dcab");let bank=(seed,base,gap,w,h,cols)=>{for(let k=Math.floor((L-w/2)/gap);k*gap<R+w/2;k++){let x=k*
gap+hash(k+seed)*gap*.5,side=Math.min(1,Math.abs(x-122)/80);cumulus(p,x,base,w*(.8+hash(k*3+seed)*.5),h*(.4+side*.4+hash(k*5+seed)*.4),cols,seed+k)}for(let x=L;x<R;x++)for(let y=base-
2;y<92;y++)p.put(x,y,cols[y-base>4+rough(x,seed,12)*4?3:2])};bank(3,68,44,60,26-T*.34,["#a489c6","#7f6bb2","#64579f","#544c90"]),bank(11,80,38,52,22-T*.08,["#dcbce0","#b39cd4","#8d\
7fc0","#776bb0"]),puff(p,[[34,63,7],[24,69,6],[44,68,6],[14,71,4],[54,71,4]],["#f3e2f6","#cdbce6","#9b8fcc","#7269b0"],74),p.part(t=>{for(let y=30;y<62;y++){let half=1+(y-30)/9;t.put(
38-half,y,"#d8d4f0"),t.put(38+half,y,"#8f8ac0"),y%6===0?t.rect(38-half,y,half*2,1,"#b4aede"):t.put(38-half+y%6/6*half*2,y,"#8f8ac0")}}),p.block(35,45,5,3,"#8f8ac0");let bowl=(t,r,c)=>{
for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){let u=(x+y*.62)/1.177,v=(y-x*.62)/1.177;(u/(r*.62))**2+(v/r)**2<=1&&t.put(28+x,44+y,typeof c=="function"?c(u/r,v/r):c)}};p.part(t=>{
bowl(t,10,"#ffffff"),bowl(t,8.7,(u,v)=>Math.abs(v)<.07||Math.abs(u)<.05?"#b4aede":u+v*.3>.22?"#efeafc":u+v*.3>-.2?"#cfc8ea":"#9d95cc")}),p.part(t=>{for(let i=0;i<9;i++)t.rect(20+i,
36+i,2,1,i<5?"#d8d4f0":"#6a639e");t.rect(18,34,4,4,"#5de0ff"),t.rect(18,34,2,2,"#d8f8ff")}),p.rect(38,27,1,3,INK),p.rect(37,25,3,3,"#ff5a6e"),p.glow(38,26,8,8,"#ff5a6e",.7),puff(p,
[[38,66,6],[30,67,5],[47,68,5],[22,69,4],[55,70,3]],["#fbf0fb","#dccdee","#aca0d6","#7d74b8"],73);let l=[];for(let i=0;i<(R-L)/10+2;i++)l.push([L+i*10-4,95+hash(i+4)*3-Math.min(9,Math.
abs(L+i*10-100)*.09),8+hash(i+8)*3]);puff(p,l,["#ffffff","#e8dff8","#c1b4e4","#968ccb"],B);for(let y=92;y<B;y++)for(let x=L;x<R;x++){let v=(y-91)/13,row=Math.floor((y-90)/5),f=mod(
x+row*11+rough(row*9,3,5)*9,22)-11,r=(y-90-row*5)/5-(1-(f/11)**2)*.55,k=v*.5+r*.55+(th(x,y)-.5)*.22;p.put(x,y,k<.02?"#ffffff":k<.42?"#e8dff8":k<.72?"#d2c7ee":"#b9addf")}for(let i=0;i<
across(20);i++)p.rect(along(hash(i+70)),94+hash(i+80)*9,5+hash(i)*9,1,i%2?"#ffffff":"#b9addf");return shadow(p,134,96,14),p.block(130,91,9,5,"#5a5490"),p.block(133,77,3,14,"#8f8ac0"),
p.part(t=>{t.ell(134,72,5,5,"#aef0ff"),t.ell(133,71,3,3,"#f2fdff")}),p.glow(134,73,36,32,"#7fe0ff",.45),p}var leaf=(p,x,y,dx,dy,w,c,bend=0,cuts=0)=>p.part(t=>{let[a,b,d,e]=tones(c),
long=Math.hypot(dx,dy),n=Math.ceil(long*1.6),nx=-dy/long,ny=dx/long;for(let k=0;k<=n;k++){let u=k/n,mx=x+dx*u,my=y+dy*u+bend*u*u,h=Math.sin(Math.min(1,u*.94+.06)*Math.PI)**.75*w;for(let s=-h;s<=
h;s+=.5){if(cuts&&Math.abs(s)>h*.45&&(k+Math.round(Math.abs(s)))%cuts<2)continue;let vein=(k+Math.round(Math.abs(s)*1.2))%7===0;t.put(mx+nx*s,my+ny*s,vein?s<0?b:a:s<-h*.55?d:s<0?mix(
b,d,.5):s>h*.6?a:b)}}for(let k=0;k<=n;k++)t.put(x+dx*k/n,y+dy*k/n+bend*(k/n)**2,e)},"#10261f"),orchid=(p,x,y,c)=>{let[a,b,,e]=tones(c);p.part(t=>t.art(x-3,y-2,[".ee.bb.","eebebbb",
".bbyba.","..byb..",".bb.ba."],{a,b,e,y:"#ffe27a"}),"#3a1538")},brink=()=>25+Math.round(T*.5),waterfall=(p,f,from,to)=>{for(let y=from;y<to;y++){let h=9+(y-from)*.05+rough(y,4,12)*
2,m=141+(rough(y,3,26)-.5)*4;for(let x=Math.floor(m-h);x<=m+h;x++){let d=Math.abs(x-m)/h,k=Math.floor((x-m)/2),v=hash(k*5.7+Math.floor((y-f*2+hash(k)*23)/11));p.put(x,y,d>.86?"#6fb\
4c4":v>.6?"#ffffff":v>.28?"#cdf2f4":"#93d6e2")}}};function rainforest(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#d9f2b0","#b9e4a4","#93d09a","#6fb98f","#559f82","#438a76"],
90,T);let trunks=(seed,gap,w,c,top)=>{for(let x=L-6-mod(L,gap);x<R+6;x+=gap*(.7+hash(x+seed)*.7)){let k=w*(.7+hash(x*2+seed)*.6);for(let y=T;y<90;y++){let m=x+Math.sin(y/19+x)*1.6,
h=k+Math.max(0,y-66)**1.5*.035;if(p.rect(m-h,y,h*2,1,c),p.rect(m-h,y,Math.max(1,h*.5),1,mix(c,"#e8ffc0",.18)),w>2)for(let i=Math.ceil(-h)+1;i<h;i++){let k2=hash(i*7+Math.floor((y+hash(
i+x)*9)/6)*3+x);k2>.72&&p.put(m+i,y,mix(c,k2>.9?"#a8e08a":"#1c4c48",k2>.9?.4:.3))}}crown(p,x,T+top+hash(x+seed)*8,17,mix(c,"#5fc07a",.35),Math.floor(seed+x),.62)}};trunks(3,25,1.6,
"#7fbd92",10);for(let y=40;y<90;y++)for(let x=L;x<R;x++)y>47+rough(x,15,30)*14&&p.put(x,y,y>66+rough(x,19,24)*10?"#b4e4b260":"#b4e4b240");trunks(8,34,2.8,"#4b8c74",3);for(let y=T;y<
88;y++)for(let[x,w]of[[52,7],[70,4],[98,9]])for(let i=0;i<w+Math.max(0,y)*.06;i++)p.put(x+i-y*.32,y,y<40?"#f4ffcf4c":y<66?"#f4ffcf36":"#f4ffcf1e");let step2=brink()+(74-brink())*.45,
cliff=x=>x<113?step2+rough(x,9,9)*5+Math.max(0,100-x)*2.2:brink()-2+rough(x,17,15)*8*(Math.abs(x-141)<14?0:1);for(let x=82;x<R;x++){let top=Math.round(cliff(x)),moss=3+bump(x,2,3)*
5;for(let y=top;y<90;y++)y<top+moss?p.put(x,y,y===top?"#b4e87a":y<top+2?"#7cc463":"#4f9a55"):rock(p,x,y,"#55776f",5);if(hash(x*1.3)>.8&&Math.abs(x-141)>13)for(let j=0;j<6+hash(x)*14;j++)
p.put(x+(j>5?1:0),top+moss+j,j%3?"#4f9a55":"#8fd062")}waterfall(p,0,brink(),84);for(let x=130;x<152;x++)p.rect(x,brink()-1,1,2,x%5?"#e4faff":"#a8dfe8");for(let y=80;y<92;y++)for(let x=70;x<
R;x++){if(((x-146)/74)**2+((y-85)/6.4)**2>1&&x<146)continue;let v=(y-80)/12,l=hash(Math.floor((x+y*5)/6)+y*17);p.put(x,y,l>.84?"#b8f0e4":v<.35?"#2f8a90":v<.7?"#3fa39c":"#5cbcaa")}puff(
p,[[128,83,4],[135,81,5],[142,82,6],[150,81,5],[156,83,4]],["#ffffff","#f0fcff","#cdeff4","#a5dce4"],87);for(let x=L;x<R;x++){let top=Math.round(88+rough(x,7,18)*3);for(let y=top;y<
B;y++){let v=(y-top)/16+(th(x,y)-.5)*.3,k=hash(x*3.1+y*13);p.put(x,y,y===top?"#b2e070":v<.28?"#6db554":v<.62?"#4b954c":"#357844"),k>.972&&p.rect(x,y,2,1,k>.988?"#c8a050":"#8fd062")}
hash(x*1.9)>.6&&p.rect(x,top-1-hash(x)*2,1,2,"#8fd062")}tufts(p,40,91,B-2,["#2f6c42","#5aa84e","#a4dc6c"],{seed:5}),pebbles(p,8,92,B-2,"#8a9a8c",{seed:3}),shadow(p,164,98,44),p.part(
t=>{for(let i=0;i<40;i++)for(let j=0;j<9;j++)t.put(143+i,89+j,j===0?"#a8d868":j===1?"#6fb050":(i*3+j*11)%17<2?"#4a3228":j<4?"#a5764c":j<7?"#835838":"#60402e");t.ell(183,93,3,4.3,"#\
e0b880"),t.ell(183,93,1.6,2.6,"#a87848"),t.put(183,93,"#e0b880")});for(let[x,k]of[[150,0],[156,1]])p.part(t=>{t.rect(x,84+k,2,5-k,"#ffe8d0"),t.rect(x-2,82+k,6,2,"#ff7a5a"),t.rect(x-
1,81+k,4,1,"#ffb08a"),t.put(x,82+k,"#fff4e0")});for(let[x,long,seed]of[[40,38,1],[58,26,4],[104,21,2],[116,30,6],[172,40,3],[L+6,44,5]])for(let y=T;y<long;y++){let m=x+Math.sin(y/9+
seed)*2;if(p.put(m,y,"#1f4a38"),p.put(m+1,y,"#3f8a50"),mod(y,5)===seed%5){let s=y%2?1:-1;p.rect(m+(s>0?2:-3),y,3,2,"#5fb45a"),p.rect(m+(s>0?2:-3),y,3,1,"#96dc6e")}}return shadow(p,
24,98,46),leaf(p,22,97,-18,-34,8,"#2f8a58",6),leaf(p,24,97,6,-46,9,"#3a9c5c",4,9),leaf(p,26,97,28,-30,8,"#46ac5e",10),leaf(p,20,98,-26,-14,6,"#46ac5e",8),leaf(p,28,98,24,-10,5,"#2f\
8a58",8),orchid(p,30,82,"#e86ac0"),orchid(p,37,87,"#f08ad0"),orchid(p,24,88,"#c85ad8"),leaf(p,R+4,T+26,-36,6,8,"#2f8a58",14,8),leaf(p,R+4,T+12,-46,4,8,"#3a9c5c",12),leaf(p,L-4,T+6,
40,4,8,"#3a9c5c",14,9),leaf(p,L-4,T+18,26,4,6,"#2f8a58",14),p}var cottage=(p,x,y,w,h,wall2,roof,seed=0)=>{let[ra,rb,rd]=tones(roof);p.block(x+w*.68,y-h-13,5,12,"#a5685a"),p.rect(x+
w*.68,y-h-10,5,1,"#7c4a44"),p.rect(x+w*.68,y-h-7,5,1,"#7c4a44"),plaster(p,x,y-h,w,h,wall2,{seed:seed+2}),p.part(t=>{for(let j=0;j<11;j++)for(let i=-3+(10-j)*.75;i<w+3-(10-j)*.75;i++)
t.put(x+i,y-h-9+j,j%3===2||(Math.round(i)+j/3*2)%4<1?ra:j<4?rd:rb)});let dx=x+Math.round(w*(seed%2?.16:.62));p.part(t=>{t.rect(dx,y-11,6,11,"#7a4a38"),t.rect(dx,y-11,2,11,"#a86a4c")}),
p.put(dx+4,y-5,"#ffd45e");for(let q=x+3;q<x+w-6;q+=9)if(q+5<dx-1||q>dx+7){p.block(q,y-h+5,5,5,"#8fd0ea"),p.rect(q+2,y-h+5,1,5,"#fff8e8"),p.rect(q-1,y-h+11,7,2,"#5aa84e");for(let i=0;i<
3;i++)p.put(q+i*2+(seed&1),y-h+10,i%2?"#ff7a8a":"#ffd45e")}};function pond(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#5cb4f0","#78c4f4","#98d5f7","#b9e4f8","#d9f1f4"],66);
let cl=["#ffffff","#ffffff","#e4f1fa","#c4e0f2"];high(p,cl),puff(p,[[70,30,5],[79,27,7],[89,29,6],[97,32,4],[62,33,3]],cl,35),puff(p,[[150,25,4],[157,23,5],[165,25,4]],cl,28);let hill2=(seed,base,up2,long,c2)=>{
for(let x=L;x<R;x++){let top=Math.round(base-rough(x,seed,long)*up2);for(let y=top;y<84;y++)p.put(x,y,y===top?mix(c2,"#ffffc0",.4):(x+(y-top)*3)%14===0?mix(c2,"#205030",.16):c2)}};
hill2(4,64,18,46,"#9fd492"),hill2(9,70,14,38,"#7cc274");for(let x=L;x<R;x+=11+hash(x)*14)crown(p,x,63-hash(x+4)*3,4,"#4f9f62",x);let c=Math.round(T*.2);p.block(110,42+c,9,28-c,"#e4\
dcd0"),p.rect(111,60+c,7,1,"#b8aca4"),p.part(t=>{for(let j=0;j<14;j++)t.rect(114-j*.45,28+c+j,1+j*.9,1,j%3===2?"#4a5a80":j*.45<1?"#8aa0c4":"#6a80a8")}),p.rect(114,23+c,1,5,INK),p.rect(
113,24+c,3,1,INK),p.part(t=>t.ell(114,48+c,2.4,2.4,"#fff8e4")),p.put(114,47+c,INK),p.put(114,48+c,INK),p.put(115,48+c,INK);for(let y=55+c;y<66;y+=9)for(let x of[112,116])p.rect(x,y,
1,4,"#5a7aa0");if(more>24){p.part(t=>{let[a,b,d]=tones("#e8dcc8");for(let j=0;j<34;j++){let h=5+j*.13;for(let i=-h;i<=h;i++)t.put(-52+i,38+j,i<-h*.4?d:i>h*.45?a:b)}for(let j=0;j<6;j++)
t.rect(-54-j*.6,32+j,5+j*1.2,1,j>4?"#5a3a34":"#a8583c");t.rect(-54,62,5,10,"#7a4a38"),t.rect(-53,46,3,4,"#5aa0c8")});for(let[i,j]of[[1,-1],[-1,-1],[1,1],[-1,1]])p.part(t=>{for(let k=3;k<
17;k++)t.rect(-52+i*k,38+j*k,2,1,"#8a6a50"),k>5&&t.rect(-52+i*k+(i>0?2:-3),38+j*k,3,1,k%3?"#fff6e4":"#d0c0aa")});p.part(t=>t.ell(-52,38,1.4,1.4,"#5a3a34"))}for(let i=0,x=128;x<R+6;i++,
x+=37)cottage(p,x,72,27,18-i%2*2,i%2?"#f2cf9c":"#f6ead6",i%2?"#c8603e":"#a8583c",i+1);cottage(p,74,71,24,15,"#f2d8a8","#c8743e",0);for(let i=0,x=-30;x>L-30;i++,x-=i===1?64:34)cottage(
p,x,72,27,17,i%2?"#f6ead6":"#f2cf9c","#b8603e",i);for(let x=L;x<R;x+=5)crown(p,x,73+hash(x)*1.5,4,"#4a9a52",x);full(p,74,30,"#79c25c");for(let y=74;y<B;y++)for(let x=L;x<R;x++){let v=(y-
74)/30+(th(x,y)-.5)*.16;p.put(x,y,v<.18?"#9ad868":v<.55?"#80c85c":v<.85?"#69b554":"#559f4c"),hash(x*2.7+y*19)>.975&&p.rect(x,y-1,1,2,"#4a9448")}let water2=(x,y)=>((x-92)/67)**2+((y-
84)/9.5)**2<1;tufts(p,58,78,B-1,["#4a9448","#62b052","#c4ee84"],{seed:7,skip:water2});for(let y=76;y<93;y++)for(let x=28;x<156;x++){let e=((x-92)/(62+rough(y,3,5)*3))**2+((y-84)/7.4)**
2;if(e>=1)continue;let l=hash(Math.floor((x+y*7)/6)+y*23),v=(y-77)/14;p.put(x,y,e>.86?y<84?"#8a6a48":"#d8c08a":l>.88?"#e4faff":v<.35?"#3f94cc":v<.7?"#58aedd":"#7cc8e8")}for(let[x,y]of[
[60,82],[73,87],[122,80],[134,85]])p.rect(x-3,y,7,2,"#3f8f4c"),p.rect(x-3,y,6,1,"#7cd068"),p.put(x+1,y+1,"#58aedd");p.art(71,84,[".w.w.","wpwpw",".pyp."],{w:"#ffffff",p:"#ffb0cc",y:"\
#ffe27a"});let reeds=(x,y,n,seed)=>{for(let i=0;i<n;i++){let q=x+i*2.4,h=12+hash(i+seed)*11,lean=(hash(i+seed+8)-.5)*5;p.line([[q,y],[q+lean,y-h]],i%2?"#3f8a48":"#5fae50"),i%2===0&&
(p.rect(q+lean-1,y-h-5,2,6,"#7a4a2e"),p.rect(q+lean-1,y-h-5,1,6,"#b0764a"))}};reeds(41,90,8,3),reeds(140,87,6,11),shadow(p,164,97,12),p.block(163,74,2,23,"#9a6a44"),p.block(152,55,
25,21,"#fff8ea"),p.part(t=>{t.ell(164,65,8.4,8.4,"#e03c36"),t.ell(164,65,6.4,6.4,"#ffffff")},"#e03c36"),p.art(158,60,["..kk........","okkk........","..kk........","..kk....kk..",".\
.kkkkkkkk..","...kkkkkkk..","...kkkkkk...","....kkkk....",".....k.k....","....oo.oo..."],{k:"#3a3444",o:"#f08a2c"});for(let i=-5;i<=5;i++)p.rect(164+i,65+i,1,1,"#e03c36");let wy=24+
Math.round(T*.42),wx=13;shadow(p,wx,91,26),p.part(t=>{let[a,b,d]=tones("#7a5a44");for(let y=wy;y<91;y++){let h=3.4+Math.max(0,y-80)**1.6*.12+Math.max(0,wy+12-y)*.2,m=wx+Math.sin(y/
13)*1.4;for(let i=-h;i<=h;i++)t.put(m+i,y,hash(Math.round(i)*3+Math.floor(y/7))>.72?a:i<-h*.3?d:i>h*.4?a:b)}},"#2c2020");let strands=(n,wide2,from,long,cols,seed)=>{for(let k=0;k<n;k++){
let u=k/(n-1)*2-1,x=wx+u*wide2,top=from+u*u*13,end=top+long*(.62+hash(k+seed)*.5)-(1-Math.abs(u))*long*.32;for(let y=Math.round(top);y<end;y++){let m=x+u*Math.min(6,(y-top)*.3)+Math.
sin(y/9+k*2)*1.1;p.put(m,y,cols[2]),mod(y+k,3)<2&&p.rect(mod(y+k,6)<3?m-1:m,y,2,1,cols[y-top<long*.4?0:1])}p.put(x+u*6,Math.round(end),cols[1])}},drop=40-T*.2;strands(24,40,wy-10,drop,
["#5a9c4c","#4a8a46","#3c763e"],3),crown(p,wx,wy-7,32,"#7cbc52",5,.4),strands(20,43,wy-9,drop+5,["#b4e47a","#8cc85c","#64a64c"],9);let bx=8;shadow(p,bx+17,98,44);for(let x of[bx,bx+
32])p.block(x,78,2,20,"#5a5a6e");for(let y of[77,82])p.wood(bx-3,y,40,3,"#b87a48");p.wood(bx-4,88,42,4,"#c88850"),p.part(t=>{t.rect(bx+17,83,11,2,"#f2c880"),t.rect(bx+18,82,9,1,"#f\
be2a8"),t.rect(bx+17,85,11,1,"#6fc05c"),t.rect(bx+17,86,11,2,"#e8b468")});for(let[x,y,c2]of[[118,97,"#ffffff"],[126,101,"#ffe27a"],[62,100,"#ffffff"],[148,100,"#ff9ab8"],[180,95,"#\
ffffff"],[76,96,"#ffe27a"]])p.rect(x-1,y,3,1,c2),p.rect(x,y-1,1,3,c2),p.put(x,y,"#f0a030");return p}var lantern=()=>({x:151,y:27+Math.round(T*.42)});function harbour(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#4a8fd8","#6aa8e4","#90c2ee","#b8d9f2","#e2e6e8","#fbe4c4","#ffd8a4"],64);let cl=["#fffaf0","#fff0e0","#e0dcec","#b4c4e4"];high(p,cl),puff(p,[[20,
40,5],[30,36,8],[42,38,7],[52,42,4],[10,43,4]],cl,46),puff(p,[[104,29,4],[112,26,6],[121,28,5]],cl,32);for(let x=L;x<R;x++){let h=Math.max(0,rough(x,6,34)*13-2.5);for(let j=0;j<h;j++)
p.put(x,63-j,j>h-2?"#b4cfe4":"#8fb2d4")}for(let y=64;y<B;y++)for(let x=L;x<R;x++){let v=(y-64)/26+(th(x,y)-.5)*.14,l=hash(Math.floor((x+y*9)/(4+(y-60)*.22))+y*19);p.put(x,y,y===64?
"#e8f0e8":l>.87?v<.4?"#a8daf0":"#6fc4e0":v<.25?"#4a98cc":v<.6?"#3480bc":v<.9?"#286aa8":"#1f5894")}p.ox-=38,p.part(t=>{t.poly([[84,64],[104,64],[100,70],[87,70]],"#3a6a5a"),t.rect(85,
65,18,1,"#f2ead8"),t.rect(94,40,1,24,"#7a4a34");for(let j=0;j<20;j++)t.rect(96,42+j,1+j*.42,1,j%6===5?"#c8503c":"#ec7a54"),j>4&&t.rect(93-j*.42,42+j,j*.42,1,"#fff2dc")}),p.rect(86,
67,16,1,"#2a5046"),p.rect(88,69,12,1,"#2a5046");for(let x of[89,93,97])p.put(x,66,"#f2ead8");for(let j of[9,14,19])p.rect(93-j*.42,42+j,j*.42,1,"#d8c8b8");p.rect(94,37,4,2,"#e8483c"),
p.rect(82,71,24,1,"#cdeef8"),p.ox+=38,more&&p.part(t=>{for(let j=0;j<9;j++)t.rect(-34-j*.4,62+j,3+j*.8,1,j>2&&j<6?"#ffffff":"#e2503e");t.rect(-40,71,15,2,"#a83a38"),t.rect(-33,59,1,
3,"#ffe27a")});for(let x=120;x<R;x++){let top=76-Math.sin(Math.min(1,(x-120)/28)*Math.PI*.5)*17+rough(x,9,8)*5;for(let y=Math.round(top);y<90;y++){let d=y-top;d<3+bump(x,4,3)*3?p.put(
x,y,d<1?"#cdea8c":d<2?"#94c868":"#6ba658"):rock(p,x,y,y>86?"#55525f":"#8a7e86",3,14,9)}}for(let x=118;x<R;x++)hash(x)>.25&&p.rect(x,89+(hash(x*2)>.5?1:0),1,2,"#e8faff");let{x:lx,y:ly}=lantern();
p.part(t=>{for(let y=ly+5;y<63;y++){let h=5+(y-ly-5)*(T<-30?.055:.08),red=mod(Math.floor((62-y)/7),2)===1;for(let i=-h;i<=h;i++){let u=i/h,k=u<-.55?0:u<-.1?1:u<.5?2:3;t.put(lx+i,y,
(red?["#ff9478","#ee6050","#d8423e","#9c2a3a"]:["#ffffff","#fbf4e8","#ece2d8","#bcb0c0"])[k])}}});for(let y=41-Math.floor((41-ly-9)/14)*14;y<50;y+=14)p.block(lx-1,y,3,4,"#3a4a70"),
p.put(lx-1,y,"#8fb0dc");p.block(lx-2,53,5,9,"#3a5a80"),p.put(lx+1,58,"#ffd45e"),p.block(lx-8,ly+3,17,2,"#4a5474");for(let x=lx-8;x<lx+10;x+=4)p.rect(x,ly,1,3,"#2c3450");p.rect(lx-8,
ly-1,17,1,"#2c3450"),p.part(t=>{t.rect(lx-4,ly-4,9,7,"#ffe89a"),t.rect(lx-1,ly-4,3,7,"#fffbe0"),t.rect(lx-5,ly-6,11,2,"#c43a3c"),t.rect(lx-4,ly-8,9,2,"#e25a4c"),t.rect(lx-2,ly-9,5,
1,"#ff9478"),t.rect(lx,ly-12,1,3,"#4a5474")});let house2=(x,w,wall2,roof)=>{let[a,b,d]=tones(roof);p.block(x+w-8,38,5,9,"#a5685a"),plaster(p,x,50,w,13,wall2,{seed:x}),p.part(t=>{for(let j=0;j<
9;j++)for(let i=-3+(8-j)*.6;i<w+3-(8-j)*.6;i++)t.put(x+i,42+j,j%3===2?a:mod(Math.round(i)+j,5)?j<3?d:b:a)});for(let q=x+4;q<x+w-12;q+=10)p.block(q,54,4,4,"#8fd0ea"),p.put(q,54,"#e4\
f8ff");p.block(x+w-8,54,5,9,"#3a6a86")};if(house2(172,28,"#f6efe2","#6476a4"),more>24){house2(220,32,"#f2cf9c","#b8603e");for(let x=201;x<218;x+=5)p.block(x,57,1,6,"#f4f0e4");p.rect(
200,59,18,1,"#f4f0e4"),tree(p,270,64,36,15,"#5aa04e",{seed:4})}for(let x=12-Math.ceil(more/34)*34;x<R;x+=34)p.wood(x,80,5,24,"#7a5440"),p.rect(x,80,5,2,"#f4f0e4"),p.rect(x,82,5,1,"\
#a8a0a8");for(let y=90;y<B;y++)for(let x=L;x<R;x++){let q=97+(x-97)/(1+(y-90)*.02),k=Math.floor((q+400)/11),f=(q+400)%11,c=mix("#a87c58","#c09468",hash(k));p.put(x,y,y===90?"#e0b88\
a":y>101?y===102?"#4a3038":"#6a4840":f<1?"#5f4038":f<2?"#d4ab7c":hash(k*9+Math.floor(y/2)*5+Math.floor(q))>.93?"#8e6448":c),y===92&&f>5&&f<6&&p.put(x,y,"#5f4038")}full(p,89,1,INK);
for(let a=14-Math.ceil(more/34)*34;a<R;a+=34)for(let i=0;i<=34;i++){let y=84+Math.sin(i/34*Math.PI)*4;p.put(a+i,y,i%3?"#e4cc98":"#a88858"),p.put(a+i,y+1,"#6a4a40")}shadow(p,32,98,40),
p.wood(15,82,20,15,"#b8824e",5),p.wood(30,88,18,9,"#a06c42",4),p.art(33,83,["..bbb...b.",".bbbbb.bb.","bkbbbbbbb.",".wwwwb.bb.","..www...b."],{b:"#6a9ac8",w:"#dceaf4",k:INK}),p.part(
t=>{t.ell(22,76,6.4,6.4,"#fffaf0");for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)x*x+y*y<=42&&(Math.abs(x)<2||Math.abs(y)<2)&&t.put(22+x,76+y,"#e8503f")}),p.part(t=>t.ell(22,76,2.4,2.4,
"#c8dcea")),p.ox+=17,shadow(p,146,98,22),p.part(t=>{let c="#5f6a88";t.rect(145,78,3,19,c),t.rect(140,82,13,2,c),t.ell(146,76,3,3,c);for(let i=-9;i<=9;i++)t.rect(146+i,97-i*i/13,1,3,
c);t.rect(135,88,4,2,c),t.rect(154,88,4,2,c),t.rect(145,79,1,17,"#a4b0cc"),t.rect(140,82,13,1,"#a4b0cc")}),p.rect(146,76,1,1,"#c8dcea"),p.ox-=17,p.ox+=9,shadow(p,178,99,20);for(let j=0;j<
3;j++)p.part(t=>{t.ell(178,96-j*3,8-j,2.4,"#dcc08a");for(let i=-7;i<8;i+=3)t.rect(178+i,96-j*3,1,2,"#a88858")});return p.ell(178,89.5,3.6,1,"#4a3038"),p.ox-=9,p}var floors=i=>Math.
round(-T/12*(.28+hash(i+3)*.3))*12;function street(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#1c2458","#26306c","#363e80","#504e94","#7a62a0","#ac7aa2","#dc9a9c"],78),stars(
p,46,44,["#ffffff","#b8c0f0","#7078b8"],31);for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++)x*x+y*y<=40&&(x-3)**2+(y+2)**2>28&&p.put(106+x,20+Math.round(T*.5)+y,"#fff0c8");full(p,78,9,
"#3f3c78");for(let x=L-mod(L,23),i=0;x<R;i++,x+=15+Math.round(hash(i+3)*9)){let h=20+hash(i+2)*12-T*.5;p.rect(x,78-h,17,h,"#3f3c78");for(let j=0;j<8;j++)p.rect(x+8-j-1,70-h+j,j*2+3,
1,"#35326c");i%2&&p.rect(x+11,68-h,3,7,"#35326c");for(let y=82-h;y<72;y+=6)for(let q=3;q<14;q+=6)hash(q+y+i)>.5&&p.rect(x+q,y,2,3,"#e8b070")}let house2=(x,w,h,c,roof,how,seed)=>{let top=86-
h,[,,,e]=tones(c),m=x+w/2-.5;if(how===0&&(p.block(x+w-8,top-12,4,11,"#8a5a68"),p.part(t=>{let n2=Math.ceil(w/2)+2;for(let j=0;j<n2;j++)t.rect(m-j,top-n2+j+1,j*2+1,1,j<2||j%3===2?mix(
roof,"#fff0cf",.25):roof)})),how===1&&p.part(t=>{for(let j=0;j<4;j++)t.rect(x+j*3,top-3-j*3,w-j*6,4,j===3?e:c);for(let j=0;j<4;j++)t.rect(x+j*3,top-3-j*3,w-j*6,1,"#fff4e0")}),p.block(
x,top,w,h,c),how===2){p.block(x-1,top-3,w+2,3,roof);for(let q=x;q<x+w;q+=3)p.rect(q,top-2,1,2,mix(roof,INK,.4))}let lit=k2=>hash(seed*9+k2)>.28,n=Math.max(2,Math.floor((w-2)/9)),gap=(w-
n*5)/(n+1),k=0;for(let y=top+5;y<68;y+=12)for(let i=0;i<n;i++){let q=Math.round(x+gap+i*(5+gap)),on=lit(k++);p.block(q,y,5,7,on?"#ffcf74":"#4a5a94"),p.rect(q,y,5,2,on?"#fff0b8":"#6\
f84bc"),p.rect(q+2,y,1,7,"#fff4e0"),p.rect(q,y+3,5,1,"#fff4e0"),p.rect(q-1,y+8,7,1,"#fff4e0"),on&&p.glow(q+2,y+4,9,9,"#ffb85a",.5)}let d=Math.round(x+gap),sh=Math.round(x+w-gap-8);
if(p.part(t=>{t.rect(d,73,6,13,mix(roof,"#2a4a80",.35)),t.rect(d,73,6,3,"#ffd884"),t.rect(d,73,1,13,mix(roof,"#fff0cf",.4))}),p.put(d+4,80,"#ffe27a"),w>20){p.block(sh,74,8,8,"#ffcf\
74"),p.rect(sh,74,8,2,"#fff0b8"),p.rect(sh+4,74,1,8,"#fff4e0"),p.part(t=>{for(let i=-1;i<9;i++)t.rect(sh+i,71,1,3+(Math.floor((i+1)/2)%2?0:1),Math.floor((i+1)/2)%2?"#fff4e0":"#e058\
4a")}),p.rect(sh-1,83,10,2,"#4a8a5c");for(let i=0;i<4;i++)p.put(sh+i*2.5,82,i%2?"#ff8fb0":"#ffe27a");p.glow(sh+4,79,16,13,"#ffb85a",.45)}},ROW=[[25,38,"#c86a6a","#5a3a68",0],[23,46,
"#5f8aa8","#e8dcc8",1],[28,34,"#e0a868","#8a4a4c",0],[22,42,"#8a6aa8","#e4d4d0",2],[26,36,"#6a9a84","#a85a50",0],[24,47,"#d8867a","#f0e0d0",1],[27,38,"#7484b8","#4a3a6c",0]],total=ROW.
reduce((a,r)=>a+r[0]+1,0);for(let s=-2-Math.ceil(more/total);s<=2+Math.ceil(more/total);s++){let x=4+s*total;ROW.forEach(([w,h,c,roof,how],i)=>{x+w+6>L&&x-6<R&&house2(x,w,h+floors(
i),c,roof,how,i+1),x+=w+1})}full(p,86,5,"#8a7f9c"),full(p,86,1,"#b4a8c0");for(let x=L-mod(L,12);x<R;x+=12)p.rect(x,87,1,4,"#665c80");full(p,91,2,"#c0b4c8"),full(p,92,1,"#574e74");for(let y=93;y<
B;y++)for(let x=L;x<R;x++){let r=Math.floor((y-93)/4),f=mod(x+r*4,8),g=(y-93)%4,k=hash(Math.floor((x+r*4)/8)*5+r*11);p.put(x,y,f===7||g===3?"#3c3660":g===0&&f>0&&f<6?"#8a80a8":mix(
"#5f5684","#736a98",k))}let lamp2=x=>{shadow(p,x,97,12),p.block(x-3,94,7,3,"#3a3c5c"),p.block(x,50,1,44,"#4a4e74"),p.block(x-1,70,3,2,"#5a5f88"),p.part(t=>{t.rect(x-3,40,7,9,"#ffd8\
74"),t.rect(x-1,41,3,7,"#fffbe0"),t.rect(x-4,38,9,2,"#4a4e74"),t.rect(x-2,36,5,2,"#4a4e74"),t.rect(x-3,49,7,1,"#4a4e74")}),p.glow(x,45,26,26,"#ffc060",.5,9),p.glow(x,97,36,7,"#ffc0\
60",.45)};lamp2(148);for(let x=18;x>L;x-=130)x<0&&lamp2(x);shadow(p,172,98,18),p.block(169,92,6,6,"#7a2f44"),p.part(t=>{let[a,b,d,e]=tones("#e0483f");for(let j=0;j<19;j++){let h=j<
4?3+j:7;t.rect(172-h,73+j,h*2+1,1,b),t.rect(172-h,73+j,2,1,d),t.rect(172+h-1,73+j,2,1,a),j<2&&t.rect(172-h+1,73+j,h,1,e)}}),p.rect(168,80,9,2,INK),p.rect(168,82,9,1,"#ff9a86"),p.rect(
169,85,7,4,"#fff4e0"),p.rect(170,86,5,1,"#a89cb8"),shadow(p,30,98,26),p.block(29,78,2,11,"#6a4648"),crown(p,30,68,9,"#3f8a70",6),p.wood(22,88,17,9,"#a8705a",3);for(let[x,y]of[[25,66],
[33,70],[30,62],[36,64],[27,72]])p.rect(x,y,1,1,"#ffe27a");let wheel=x=>p.part(t=>{for(let i=0;i<40;i++)t.put(x+Math.cos(i/40*6.283)*6,90+Math.sin(i/40*6.283)*6,"#c4bcd4")});wheel(
52),wheel(70);let F="#5ad0c0";return p.part(t=>{t.line([[52,90],[57,81],[67,81],[61,90],[52,90]],F),t.line([[57,81],[61,90]],F),t.line([[66,77],[70,90]],F),t.rect(54,79,5,2,"#7a4a3\
a"),t.rect(63,76,5,1,"#e8e0f0")}),p}var CLOUD=["#ffffff","#f4f6ff","#d2dcf4","#a8b8e0"],GRASS=["#6d7a3c","#96a04a","#d2c86c"],hill=x=>34+Math.sin((x-20)/44)*9+rough(x,12,40)*9,FLAGS=["#e0584a","#f0b43c","#4fa06a","#4\
a8ac8","#f4ecdc"],flags=Array.from({length:9},(_,i)=>{let u=(i+.7)/9.4;return[Math.round(27+u*28),Math.round(54+u*4+Math.sin(u*Math.PI)*7)]}),CHIMNEY=[171,40];function pasture(more,{
up,down}={}){let p=sheet(more,up,down);sky(p,["#3f8ed0","#5aa4dc","#7cbbe6","#a0d0ec","#c4e2ee","#e4eee4"],62),high(p,CLOUD);for(let[x,y,r]of[[30,15,4],[128,11,5],[208,20,4],[-52,20,
5]])puff(p,[[x-r*1.7,y+r*.5,r*.7],[x,y,r],[x+r*1.5,y-r*.5,r*1.25],[x+r*3.2,y+r*.2,r*.8]],CLOUD,y+r*.9);mountains(p,{tops:chain(41,44,54,1.05),base:72,to:74,c:"#7d86a8",seed:5,cap:.55,
haze:["#d4e4ee",44]}),mountains(p,{tops:chain(17,28,46,1.3),base:74,to:76,c:"#7a7460",seed:9,snow:null,haze:["#d8dcc8",54]});for(let x=L;x<R;x++){let top=Math.round(84-hill(x));for(let y=top;y<
90;y++){let deep=y-top+rough(x,3,30)*5,k=Math.floor(deep/9),d=deep-k*9,c=["#a4ac54","#8aa04c","#b8b45c","#7e9648"][mod(k+Math.floor((x+rough(k,5,2)*60)/58),4)];if(d<6){let row=mod(
x+k*3,4)<1&&d>1;p.put(x,y,y===top||d<1?mix(c,"#fff0a8",.42):row?mix(c,"#3a5a30",.2):hash(x*3.1+y*7)>.86?mix(c,"#fff0a8",.25):c)}else{let joint=mod(x+Math.floor(d)*2,5)<1;p.put(x,y,
d<7?"#c0ae92":joint?"#655a58":hash(Math.floor(x/5)+y*3)>.5?"#94867a":"#83766e")}}}for(let x=L;x<R;x++){let edge2=82+Math.round(rough(x,21,34)*3);for(let y=edge2;y<B;y++){let u=(y-edge2)/
(104-edge2),k=rough(x+y*2.3,8+(y>>2),22);p.put(x,y,y===edge2?"#dcd884":k>.62?mix("#b4b458","#98a04a",u):k>.36?mix("#a4a850","#868f42",u):mix("#929a48","#747f3c",u))}}let wall2=(from,to)=>p.
part(t=>{for(let x=from;x<to;x++){let end=Math.min(x-from,to-1-x),top=76+Math.round(rough(Math.floor(x/5),33,2)*3)+Math.max(0,3-end)*2;for(let y=top;y<88;y++){let[gap,k,dx,dy]=cell(
x,y,7,5,4,.5),c=mix("#a89a88","#857a78",k),[a,,d]=tones(c);t.put(x,y,gap<1.1?"#4c4448":y===top||dy<-1?d:dy>1.2||dx>2.4?mix(c,a,.5):c)}}});wall2(L-4,62),wall2(118,R+4),hut(p,164,87),
shadow(p,26,95,24),p.block(26,52,1,28,"#8a5a3a");for(let[x,y,w,h,c]of[[18,95,10,6,"#8e8280"],[33,95,12,6,"#a09488"],[26,95,12,7,"#988c84"],[22,90,10,5,"#a89c90"],[31,90,9,5,"#8a7e7\
c"],[26,86,9,5,"#a09488"],[27,82,6,4,"#b0a498"]])stone(p,x,y,w,h,c);sign(p,56,96),p.line([[27,54],...flags.map(([x,y])=>[x,y]),[56,58]],"#6a5450"),shadow(p,140,98,22),p.part(t=>{let[
a,b,d,e]=tones("#e2cfae");for(let y=84;y<98;y++)for(let x=130;x<151;x++){if(Math.min(x-130,150-x,y-84,97-y)<1&&hash(x*3+y)>.4)continue;let k=Math.sin(x*1.3+Math.sin(y*1.1)*2)+Math.
sin(y*1.7+x*.4);t.put(x,y,k>1?e:k>.1?d:k>-1?b:a)}for(let x of[135,145])t.rect(x,84,2,14,"#b84a3a");for(let x of[135,145])t.rect(x,84,1,14,"#e07a5c")}),tufts(p,26,84,93,GRASS,{seed:6,
skip:x=>x>124&&x<186||x>8&&x<62}),pebbles(p,12,88,B-2,"#a89a8c",{seed:3}),tufts(p,15,97,B-1,GRASS,{seed:14,skip:x=>x>66&&x<126});for(let i=0;i<across(22);i++){let x=Math.round(along(
hash(i*3+5))),y=Math.round(90+hash(i*7+2)*12),c=["#f4d45a","#f0f0ff","#c87ad8"][i%3];x>66&&x<126&&y>94||(p.put(x,y+1,"#5a6a34"),p.rect(x-1,y,3,1,c),p.put(x,y-1,c),p.put(x,y,"#e08a3\
a"))}return B>104&&full(p,B-1,1,"#747f3c"),p}function hut(p,x,y){p.block(x+4,y-47,6,14,"#9a8478"),p.part(t=>{let[a,b,d]=tones("#c88a5c");for(let j=0;j<22;j++)for(let i=-14;i<14;i++){
let k=hash(i*2.3+j*7.1+4);t.put(x+i,y-22+j,j<2?a:i>9?mix(a,b,.6):k>.93?mix(a,b,.6):k<.09||i<-12?d:b)}for(let j=0;j<5;j++)for(let i=-14;i<14;i++)t.put(x+i,y-5+j,mod(i+(j>>1)*3,6)<1||
j===2?"#5e5250":j%3?"#8a7e78":"#aa9c90")}),p.block(x-8,y-15,8,15,"#7a4a30"),p.rect(x-5,y-14,1,13,"#5a3424"),p.put(x-2,y-7,"#f0c860"),p.block(x+4,y-16,6,6,"#ffcf74"),p.rect(x+6,y-16,
1,6,"#7a4a30"),p.part(t=>{let[a,b,d,e]=tones("#c8a04e");for(let j=0;j<17;j++){let half=5+j*.86;for(let i=-half;i<=half;i++){let k=hash(Math.round(i)*3.7+Math.floor((j+hash(Math.round(
i))*5)/4)*9);t.put(x+i,y-38+j,j<2?e:k>.72?a:k>.36?b:d)}}for(let i=-19;i<20;i++)hash(i*5.1)>.45&&t.put(x+i,y-21,i%2?b:a)})}function sign(p,x,y){shadow(p,x,y,14),p.part(t=>{let[a,b,d]=tones(
"#8f5f3c");for(let j=0;j<46;j++){let at=x+(j>20?Math.round((j-20)/6):0);t.rect(at,y-j,3,1,b),t.put(at,y-j,d),t.put(at+2,y-j,a)}});let arm=(ax,ay,w,dir,c)=>p.part(t=>{let[a,b,d]=tones(
c);for(let j=0;j<7;j++){let tip=3-Math.abs(j-3);t.rect(dir>0?ax:ax-w-tip,ay+j,w+tip,1,j===0?d:j===6?a:b)}for(let i=0;i<w-5;i+=i%5?2:3)t.rect(dir>0?ax+3+i:ax-w+2+i,ay+3,2,1,"#4a2c20")});
arm(x+3,y-44,13,1,"#d8a868"),arm(x+7,y-34,14,-1,"#c8965a");for(let[i,j,c]of[[-1,25,"#d8743c"],[-2,24,"#b8522c"],[-1,23,"#f0a05c"],[3,26,"#d8743c"],[3,24,"#f0a05c"],[-1,22,"#b8522c"]])
p.rect(x+i,y-j,2,1,c);p.rect(x,y-24,2,1,INK)}var LONG=97,FIRST=0,SILL=86,POLE=[146,49],wood="#efe6d6",bird=(p,x,y,c,belly)=>p.part(t=>t.art(x,y,["..cc.",".ckcy","cccb.",".cbb."],{c,k:INK,b:belly,y:"#ffb23e"}),"#2f4a3c");var pot=(p,x,y,c,leaf2)=>{let[a,b,d]=tones(c),[e,f,g]=tones(leaf2);shadow(p,x,y,16),p.part(t=>{for(let i=0;i<9;i++){let lean=i-4,high2=13-Math.abs(lean)*1.4+hash(i+x)*3;for(let j=0;j<
high2;j++)t.rect(x+lean*(.7+j*.09),y-9-j,2,1,i%3===0?e:i%3===1?f:g)}}),p.part(t=>{for(let j=0;j<9;j++){let half=6-(j>2?Math.floor((j-1)/3):0);t.rect(x-half,y-9+j,half*2+1,1,j===3?a:
b),t.rect(x-half,y-9+j,2,1,d),t.rect(x+half-1,y-9+j,2,1,a)}})},fallen=(p,x,y,c,leaf2)=>{let[a,b,d]=tones(c),[e,f,g]=tones(leaf2);shadow(p,x+2,y,26),p.part(t=>{t.rect(x+4,y-3,9,3,"#\
5a3f34"),t.rect(x+6,y-4,4,1,"#7a584a");for(let i=0;i<6;i++)for(let j=0;j<9-i%3*2;j++)t.rect(x+9+j,y-6+i-j*(.5-i*.12),1,1,[e,f,g][i%3])}),p.part(t=>{for(let i=0;i<10;i++){let half=4+
Math.floor(i/4);t.rect(x-6+i,y-6-half+5,1,half*2-1,i===7?a:b),t.rect(x-6+i,y-6-half+5,1,2,d),t.rect(x-6+i,y-7+half+3,1,1,a)}})};function sill(more,{up,down}={}){let p=sheet(more,up,
down);sky(p,["#6fb7e2","#86c6ea","#9ed4ef","#b9e2f2","#d5eff2"],66);for(let k=0,x=L+16;x<R;k++,x+=66)for(let y=14;y>T;y-=34)puff(p,[[0,0,4],[6,-3,5.4],[13,-1,5],[19,1,3.4],[-5,2,3]].
map(([a2,b,r])=>[x+a2+hash(k+y)*20,y+b+hash(k)*6,r]),["#ffffff","#f6fbff","#dcedf8","#bcd9ec"],y+5+hash(k)*6);for(let x=L;x<R;x++){let h=62-rough(x,5,40)*12;p.rect(x,h,1,40,"#86bf8\
6"),p.rect(x,66-rough(x,9,26)*9,1,40,"#6aac6c")}for(let k=0,x=L-mod(L,58)-12;x<R+20;k++,x+=58)p.rect(x-1,52,3,24,"#7a5848"),crown(p,x,48-hash(k)*6,12+hash(k+4)*3,k%2?"#4f9a5a":"#63\
ab55",k+2,.8);for(let x=L-mod(L,7);x<R;x+=7)p.rect(x,64,5,16,"#f7f3ea"),p.rect(x+1,63,3,1,"#f7f3ea"),p.rect(x+4,65,1,15,"#cfcabc");full(p,69,2,"#e3ddcf");for(let x=L;x<R;x++){let h=77-
rough(x,13,12)*5;for(let y=h;y<SILL;y++)p.put(x,y,hash(x*3+y*7)>.62?"#5fae5a":y<h+2?"#7cc46a":"#458f50");hash(x*1.7)>.86&&p.rect(x,h+1+hash(x)*5,2,2,["#ff9fb6","#ffffff","#ffe27a"][x%
3<0?0:mod(x,3)])}let[bx,by]=POLE;for(let s=Math.floor((L-bx)/(LONG*2));s<=Math.ceil((R-bx)/(LONG*2));s++){let x=bx+s*LONG*2;p.wood(x-1,by+3,3,SILL-by,"#a87148"),p.part(t=>{t.rect(x-
11,by,23,2,"#c98a52"),t.rect(x-9,by-11,2,11,"#a87148"),t.rect(x+8,by-11,2,11,"#8a5a3a");for(let j=0;j<7;j++)t.rect(x-1-j*2,by-18+j,j*4+3,1,j===6?"#8f4436":j%2?"#c4604a":"#d9785a")}),
p.rect(x-5,by-1,10,1,"#f0d28a")}for(let x=L;x<R;x++)for(let y=T;y<SILL;y++){let u=mod(x+y,LONG);(u>20&&u<27||u>30&&u<33)&&p.put(x,y,"#ffffff30")}let[a,,d]=tones(wood),post2=x=>{p.rect(
x-4,T,9,SILL-T,wood),p.rect(x-4,T,1,SILL-T,INK),p.rect(x+5,T,1,SILL-T,INK),p.rect(x-3,T,2,SILL-T,"#fffaf0"),p.rect(x+3,T,2,SILL-T,mix(wood,a,.5)),p.rect(x,T,1,SILL-T,mix(wood,a,.35))},
rail=y=>{full(p,y,4,wood),full(p,y,1,d),full(p,y+3,1,mix(wood,a,.5)),full(p,y-1,1,INK),full(p,y+4,1,INK)};for(let y=24;y>T;y-=74)rail(y);for(let x=FIRST+Math.floor((L-FIRST)/LONG)*
LONG;x<R+6;x+=LONG)post2(x);let CLOTH=tones("#d8606a");for(let x=FIRST+Math.floor((L-FIRST)/LONG)*LONG-LONG,k=0;x<R+LONG;x+=LONG,k++)for(let s of[-1,1])p.part(t=>{for(let i=0;i<15;i++){
let q=x+s*(3+i),low=74-i*1.1-(i%4===1?7+hash(i+k*3)*5:0)-(i%4===2?3:0);for(let y=T;y<low;y++)t.put(q,y,i%5===0?CLOTH[0]:i%5===2?CLOTH[2]:CLOTH[1]);for(let y=mod(6,12)+Math.floor(T/
12)*12;y<low-3;y+=12)i%5===1&&t.rect(q,y+i%2*6,1,2,"#ffd9b0")}});full(p,SILL,B-SILL,"#f1e4cb"),full(p,SILL,1,INK),full(p,SILL+1,1,"#fffaf0");for(let y=SILL+4;y<B;y+=5)for(let x=L;x<
R;x++)hash(Math.floor(x/9)+y*3)>.45&&p.put(x,y,"#dcc9a6");for(let y=SILL+2;y<B;y++)for(let x=L;x<R;x++){let u=mod(x-(y-SILL)*1.2-FIRST,LONG);u>18&&u<LONG-14&&Math.abs(u-LONG/2)>1.5&&
p.put(x,y,"#fff6c890")}for(let s=Math.floor(L/194)-1;s<=Math.ceil(R/194);s++){let x=s*194;pot(p,x+24,93,"#c4633f","#5fa860"),fallen(p,x+166,93,"#5f8fb0","#6fb46a")}return p.glow((L+
R)/2,97,(R-L)*.5,26,"#ffe6a0",.22,4),p}var bricks=(p,x,y,w,h,c,seed=0)=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let row=Math.floor(j/4),f=mod(x+i+row%2*4,8),k=hash(Math.floor((x+i+row%2*4)/8)*3+row*
7+seed);p.put(x+i,y+j,j%4===3||f===7?mix(a,"#c8a894",.42):j%4===0?mix(b,d,.75):k>.7?mix(b,d,.42):k<.25?mix(b,a,.4):b)}},STEEL="#aeb8ca",PLANK="#d8a868",CRANE="#f4b730",jib=()=>27+Math.
round(T*.55),lattice=(p,x,y,long,w,up)=>p.part(t=>{let[a,b,,e]=tones(CRANE);for(let k=0;k<long;k++){let z=mod(k,w*2)<w?mod(k,w*2):w*2-mod(k,w*2),put=(i,c)=>up?t.put(x+i,y+k,c):t.put(
x+k,y+i,c);if(put(z,mix(a,b,.5)),put(0,e),put(w,a),k%(w*2)===0)for(let i=1;i<w;i++)put(i,b)}},"#5a4030"),tube=(p,x,y,w,h)=>{p.block(x,y,w,h,STEEL,"#3a4054")},pallet=(p,x,y,w,rows,seed)=>{
shadow(p,x+w/2,y,w+6),p.part(t=>{t.rect(x,y-4,w,1,"#e0b47c");for(let i=0;i<3;i++)t.rect(x+1+i*(w-4)/2,y-3,3,2,"#a87a4c");t.rect(x,y-1,w,1,"#c89860")}),p.part(t=>bricks(t,x+1,y-5-rows*
4+1,w-2,rows*4,"#cc5c3c",seed));for(let i of[.28,.7])p.rect(x+w*i,y-4-rows*4,1,rows*4,"#f0ead8")},MIXER={x:160,y:74,lean:.62},drum=(p,fn)=>{let{x,y,lean}=MIXER,[c,n]=[Math.cos(lean),
Math.sin(lean)];for(let j=-19;j<=19;j++)for(let i=-19;i<=19;i++){let s=-i*n*1-j*c,t=i*c-j*n,r=s<-4?11.6*Math.sqrt(Math.max(0,1-((s+4)/9.5)**2)*.72+.28):s<3?11.6:11.6-(s-3)*.52;if(s<
-12||s>14||Math.abs(t)>r)continue;let colour=fn(s,t/r);colour&&p.put(x+i,y+j,colour)}},mixer=p=>{let{x,y}=MIXER,[a,b,d,e]=tones("#f0842a"),F="#4c5a78";shadow(p,x+1,98,44),p.line([[
x+3,y+4],[x+9,96]],INK),p.part(t=>{for(let j=0;j<20;j++)t.rect(x+6+j*.42,y+4+j,3,1,tones(F)[0])}),p.part(t=>drum(t,(s,u)=>s>12.4?"#fbb060":s>-3.4&&s<.6?Math.abs(s+1.4)<1?"#54505e":
mod(Math.floor(u*9),2)?"#8a8894":"#34303e":u<-.72?d:u<-.38?e:u<.02?d:u<.55?b:a));let{lean}=MIXER,mx=x-Math.sin(lean)*14,my=y-Math.cos(lean)*14;p.part(t=>{for(let j=-6;j<=6;j++)for(let i=-7;i<=
7;i++){let s=-i*Math.sin(lean)-j*Math.cos(lean),v=i*Math.cos(lean)-j*Math.sin(lean),far=(v/6.2)**2+(s/2.6)**2;far<=1&&t.put(mx+i,my+j,far>.62?"#ffc888":s<-.4?"#b4aca6":"#3a3240")}}),
p.part(t=>{let[f,g,h]=tones(F);for(let j=0;j<20;j++)t.rect(x-1-j*.55,y+2+j,3,1,g),t.rect(x-1-j*.55,y+2+j,1,1,h),t.rect(x+j*.36,y+2+j,3,1,f);t.rect(x-15,93,34,2,g),t.rect(x-15,93,34,
1,h),t.rect(x+15,95,3,3,f),t.ell(x+.5,y+1,3,3,g),t.ell(x+.5,y+1,1.2,1.2,"#d8dcea")}),p.block(x+12,y+9,9,8,"#3f8a78");for(let i of[11,13])p.rect(x+14,y+i,5,1,"#1f4a48");p.part(t=>{t.
ell(x-11,93,5,5,"#3a3444"),t.ell(x-11,93,3,3,"#c4ccd8"),t.ell(x-11,93,1,1,"#54586c")}),p.put(x-13,89,"#6a6478")};function site(more,{up,down}={}){let p=sheet(more,up,down),J=jib();
sky(p,["#6cb8ec","#8ac8f0","#a8d8f4","#c8e6f4","#e8f0ea","#fbeccc"],74);let cl=["#ffffff","#ffffff","#e6f0f8","#c8deee"];high(p,cl),puff(p,[[72,40,4],[80,37,6],[89,39,5],[96,41,3]],
cl,43);for(let[seed,c2,light,tall]of[[3,"#b4d0e6","#c8deee",20],[8,"#98b8d6","#b8d2e8",12]])for(let x=L-mod(L,15)-15,i=Math.floor(x/15);x<R;i++,x+=15){let h=Math.round(9+hash(i+seed)*
tall),w=12+Math.round(hash(i*3+seed)*5),roof=Math.floor(hash(i*7+seed)*3);if(p.rect(x,78-h,w,h,c2),p.rect(x,78-h,1,h,light),roof)for(let j=0;j<(roof>1?5:2);j++)p.rect(x+j*(roof>1?1.3:
2),77-h-j,w-j*(roof>1?2.6:4),1,c2);for(let y=81-h;y<74;y+=4)for(let q=2;q<w-2;q+=3)hash(i*5+y+q)>.25&&p.rect(x+q,y,1,2,light)}let top=46-Math.max(0,Math.floor(-T/22))*13;for(let y=72;y>=
top;y-=13){for(let x of[44,57,70])p.rect(x,y-10,3,12,"#a4aec2"),p.rect(x,y-10,1,12,"#ccd4e2");p.rect(42,y-13,33,3,"#b4bdce"),p.rect(42,y-13,33,1,"#dce2ec"),p.rect(42,y-11,33,1,"#86\
90a8");for(let x=46;x<74;x+=5)p.put(x,y-12,"#8f99b0");for(let x of[44,57,70])for(let j of[7,3])p.rect(x+1,y-j,2,1,"#8690a8");for(let x of[50,53,63,66])p.rect(x,y-10,1,10,"#a8a0a4"),
p.rect(x-1,y-10,3,1,"#c8c4c8");if(y>top)for(let x=47;x<70;x++)for(let j=0;j<4;j++)(x+j)%2&&(x<57||x>59)&&p.put(x,y-4+j,"#d8b8a8")}for(let x of[44,46,57,59,70,72])p.rect(x,top-17,1,
4,"#8a7468");let cx=126;lattice(p,cx,J+5,84-J,6,!0),p.block(cx-5,76,17,5,"#c4c0bc");for(let[a,b]of[[cx-44,0],[cx+40,1]])p.line([[cx+3+(b?1:-1),J-13],[a,J]],"#5a4030");p.part(t=>{let[
a,b,d]=tones(CRANE);for(let j=0;j<14;j++){let h=.6+j*.2;t.rect(cx+3-h,J-14+j,1.4,1,d),t.rect(cx+3+h,J-14+j,1.4,1,a),j%4===3&&t.rect(cx+3-h,J-14+j,h*2+1,1,b)}},"#5a4030"),lattice(p,
cx-62,J,118,4,!1),p.block(cx+38,J+5,15,9,"#a8a4a8"),p.rect(cx+45,J+6,1,7,"#6a6670"),p.block(cx-10,J+5,10,10,"#f6efe0"),p.rect(cx-9,J+7,6,5,"#5aa8d4"),p.rect(cx-9,J+7,2,2,"#c4ecff");
for(let x=L-mod(L,7)-7,i=Math.floor(x/7);x<R;i++,x+=7)p.wood(x,73+(hash(i)>.8?1:0),6,15,mix("#c49a68","#a87c50",hash(i+5)));full(p,77,2,"#e0b880"),full(p,79,1,"#7a5638"),p.block(74,
74,12,9,"#3f7ac8"),p.art(76,75,["..www...",".wwwww..","wwwwwww.","........",".wwwwww.","..wwww.."],{w:"#ffffff"});for(let x=L;x<R;x++){let top2=Math.round(86+rough(x,14,16)*2);for(let y=top2;y<
B;y++){let v=(y-top2)/17+(th(x,y)-.5)*.3,k=hash(x*3.3+y*7);p.put(x,y,y===top2?"#e8c08c":v<.3?"#cc9c68":v<.7?"#b98858":"#a0724a"),k>.975&&p.rect(x,y,2,1,k>.987?"#e4be90":"#8a6042");
for(let r of[91,100])y>=r&&y<r+3&&p.put(x,y,mod(x+(y-r)*2,6)<3?"#8a6040":y===r?"#93683f":"#ab7c50")}}pebbles(p,26,88,B-2,"#b09078",{seed:6});let E=46,start=Math.max(L-9,-86),c="#cc\
5c3c",wall2=(t,y,h,end)=>{for(let j=0;j<h;j+=4)bricks(t,start,y+j,end(j)-start,4,c,(y+j)/4%2?3:0)};p.part(t=>{wall2(t,58,36,j=>j<8?22+j/4*4:j<24?30:E+4+(j>27?4:0)),wall2(t,34,24,j=>6+
Math.floor(j/4)*2.7-(j%8?0:4))});for(let x=2;x>start+6;x-=38)for(let y of[66,40])y<50&&x>0||(p.block(x-2,y-4,20,3,"#d8d0c4"),p.part(t=>t.rect(x,y,16,15,"#e8c890")),p.rect(x+2,y+2,12,
13,"#8ac0e4"),p.rect(x+2,y+2,12,5,"#b4dcf2"),p.rect(x+7,y+2,2,13,"#e8c890"),p.rect(x+2,y+2,12,1,"#5a4a4c"),p.block(x-2,y+15,20,2,"#c4bcb0"));p.block(start,94,E+14-start,4,"#bdb6b0"),
p.wood(31,60,2,34,"#e8c890"),p.wood(47,60,2,34,"#e8c890"),p.wood(29,57,22,3,"#e8c890");for(let x=26;x>start-8;x-=34)tube(p,x,22,1,76),p.block(x-1,97,3,1,"#6a7084");tube(p,start-4,27,
30-start+4,1),tube(p,start-4,34,30-start+4,1),p.wood(start-5,54,34-start+5,2,PLANK);for(let x=26;x>start;x-=34)for(let y of[27,34,53])p.block(x-1,y-1,3,3,"#e8a13c");p.part(t=>{for(let y=40;y<
97;y++)t.put(16,y,"#ffd45e"),t.put(22,y,"#c8922a"),y%5===2&&t.rect(17,y,5,1,"#e8b040")}),p.part(t=>bricks(t,0,48,12,5,"#d86a44",1)),p.part(t=>{t.rect(26,47,7,6,"#5a88b8"),t.rect(26,
47,1,6,"#8ab4dc"),t.rect(26,47,7,1,"#e8e4dc")}),shadow(p,134,98,16),p.block(128,95,13,2,"#e8602c"),p.part(t=>{for(let j=0;j<15;j++)t.rect(134-j*.3,80+j,1+j*.6,1,j>3&&j<7||j>9&&j<13?
"#ffffff":"#ff7a34")});for(let j=2;j<15;j++)p.put(134+j*.3,80+j,"#c04a2a");if(mixer(p),pallet(p,186,99,26,4,4),more>24){p.block(252,62,46,32,"#e8c04a");for(let x=255;x<297;x+=4)p.rect(
x,64,1,28,"#c49a34");p.block(249,59,52,4,"#f4f0e4"),p.block(258,68,14,10,"#8ac0e4"),p.rect(259,69,12,3,"#c4e6f8"),p.block(280,68,11,26,"#7a5a44"),p.rect(288,81,1,2,"#ffd45e"),shadow(
p,230,98,40),p.part(t=>{let[a,b,d,e]=tones("#e8c078");for(let j=0;j<15;j++){let h=2+j*1.2+rough(j,4,4)*2;for(let i=-h;i<=h;i++)t.put(230+i,83+j,i/h+th(i&15,j)*.3<-.5?e:i/h<.05?d:i/
h<.6?b:mix(a,b,.5))}}),p.block(238,66,1,22,"#b07a48"),p.block(236,64,5,1,"#b07a48")}return p}var WALL=80,SIDE=60/2,W=194,wide=(p,f)=>{let at=p.ox;p.ox=0,W=p.w,f(),p.ox=at};function walls(p,{wall:wall2,skirt,floor,stone:stone2,tile=1}){let{oy}=p;for(let k=Math.ceil(-T/tile);k>=
0;k--)p.oy=oy-k*tile,p.rect(0,0,W,WALL,wall2[0]),wall2[1](p,k);p.oy=oy;let[a,b,c]=tones(floor);p.rect(0,WALL,W,B-WALL,b);for(let y=WALL;y<B;y++){let near=(y-WALL)/(104-WALL),open=1+
near*.55;stone2&&[3,9,17].includes(y-WALL)&&p.rect(0,y,W,1,a);for(let i=-Math.ceil(W/24);i<=W/24;i++){let x=W/2+(i+(stone2&&near>.4?.5:0))*(stone2?19:12)*open;p.put(x,y,a),p.put(x+
1,y,c)}}for(let i=0;i<W/5.7;i++)p.rect(hash(i+3)*W,WALL+3+hash(i+50)*20,2+hash(i+9)*5,1,i%2?mix(b,a,.45):mix(b,c,.5));p.rect(0,WALL-5,W,5,tones(skirt)[1]),p.rect(0,WALL-5,W,1,tones(
skirt)[2]),p.rect(0,WALL-1,W,1,tones(skirt)[0]),p.rect(0,WALL,W,1,INK)}var dim=(p,strong=.5)=>wide(p,()=>p.shade((x,y)=>strong*Math.max(1-x/26,1-(W-1-x)/26,y<T+16?1-(y-T)/16:0)**1.4)),
beam=(p,c)=>{wide(p,()=>p.wood(-2,T-2,W+4,7,c))},under=(p,x,y,w)=>{p.rect(x,y,w,1,"#17131c80"),p.rect(x+1,y+1,w-2,1,"#17131c50")};function frame(p,x,y,w,h,c,view2){p.block(x,y,w,h,
c);let t=new Picture(w-4,h-4);view2(t),p.part(q=>q.rect(x+2,y+2,w-4,h-4,"#000000"),tones(c)[0]),p.paste(t,x+2+p.ox,y+2+p.oy)}function pane(p,x,y,w,h,c,view2){frame(p,x,y,w,h,c,view2);
let[,b,d]=tones(c),mx=x+(w>>1),my=y+Math.round(h*.45);p.rect(mx-1,y+2,2,h-4,b),p.rect(x+2,my,w-4,2,b),p.rect(mx-1,y+2,1,h-4,d),p.rect(x+2,my,w-4,1,d),p.block(x-2,y+h,w+4,3,c)}var lamp=(p,x,y,c,light="\
#ffd98a")=>{p.rect(x,T+5,1,y-T-5,INK),p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<7;j++){let half=2+j;t.rect(x-half,y+j,half*2+1,1,b),t.rect(x-half,y+j,2,1,d),t.rect(x+half-1,y+j,
2,1,a)}}),p.rect(x-4,y+8,9,1,"#fff6d8"),p.rect(x-2,y+9,5,1,"#fff6d8"),p.glow(x,y+12,46,52,light,.42)},plant=(p,x,y,pot2,leaf2,tall=16,seed=1)=>{under(p,x-7,y,14);let[a,b,c,d]=tones(
leaf2);for(let i=0;i<7;i++){let lean=(i-3)*3.4+(hash(i+seed)-.5)*2,high2=tall*(.75+hash(i+seed*7)*.35)-Math.abs(i-3)*1.6;p.part(t=>{for(let j=0;j<=high2;j++){let u=j/high2,fat=Math.
sin(Math.min(1,u*1.1)*Math.PI)*2.6;for(let q=-fat;q<=fat;q++)t.put(x+lean*u*u*1.5+q,y-9-j,q<-1?c:q>1?a:b);t.put(x+lean*u*u*1.5,y-9-j,i%2?c:d)}})}p.part(t=>{let[e,f,g]=tones(pot2);for(let j=0;j<
9;j++){let half=6-(j>2?Math.floor((j-1)/3):0);t.rect(x-half,y-9+j,half*2,1,j===3?e:f),t.rect(x-half,y-9+j,2,1,g),t.rect(x+half-2,y-9+j,2,1,e)}})},BOOKS=["#b8402f","#d79a35","#3d6fa\
3","#4f8a56","#7b4f92","#c96a3a","#d8c9a0","#2f7f86"],books=(p,x,y,w,seed)=>{for(let i=0;i<w;){let c=BOOKS[Math.floor(hash(seed+i)*BOOKS.length)],wide2=2+Math.round(hash(seed+i+4)*
1.4),high2=7+Math.round(hash(seed+i+9)*3);if(i+wide2>w)break;if(hash(seed+i+77)>.1){let[a,b,d,e]=tones(c);p.rect(x+i,y-high2,wide2,high2,b),p.rect(x+i,y-high2,1,high2,d),p.rect(x+i+
wide2-1,y-high2,1,high2,a),p.rect(x+i,y-high2+2,wide2,1,e)}i+=wide2}},shelves=(p,x,y,w,h,c,rows)=>{under(p,x-1,y+h+1,w+2),p.wood(x,y,w,h,c);let[a]=tones(c),step2=(h-3)/rows.length;
rows.forEach((fill,i)=>{let top=Math.round(y+3+i*step2),low=Math.round(y+3+(i+1)*step2)-3;p.rect(x+3,top,w-6,low-top,mix(a,INK,.45)),p.rect(x+3,top,w-6,2,INK),fill(x+3,low,w-6)})},
board=(p,x,y,w,c)=>{p.rect(x+3,y+3,1,4,INK),p.rect(x+w-4,y+3,1,4,INK),p.wood(x,y,w,3,c)},rug=(p,cx,w,c,trim)=>{let[a,b,d]=tones(c);for(let y=0;y<13;y++){let half=w/2+y*.8,edge2=y<1||
y>11;if(p.rect(cx-half,88+y,half*2,1,edge2?a:b),!edge2)if(p.rect(cx-half+2,88+y,2,1,trim),p.rect(cx+half-4,88+y,2,1,trim),y===2||y===10)p.rect(cx-half+2,88+y,half*2-4,1,trim);else for(let i=0;i<
half*2-14;i+=8)p.rect(cx-half+8+i+y%2*1,88+y,y===6?4:2,1,y===6?trim:d);y%2&&(p.put(cx-half-1,88+y,trim),p.put(cx+half,88+y,trim))}},view=(t,l)=>l.forEach((c,i)=>t.rect(0,Math.floor(
i*t.h/l.length),t.w,t.h,c)),night=(p,cx,cy)=>{p.part(t=>t.ell(cx,cy,13,13,"#8a6a4c")),p.ell(cx,cy,11,11,INK);for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++)x*x+y*y<=102&&p.put(cx+
x,cy+y,y<-3?"#1d2350":y<4?"#2d3270":"#4a4690");p.ell(cx+4,cy-4,4,4,"#fff0c4"),p.ell(cx+2,cy-5,3.4,3.4,"#1d2350");for(let[x,y]of[[-7,-5],[-4,4],[7,4],[-1,-8],[-7,2]])p.put(cx+x,cy+y,
"#fff6d8");p.rect(cx-1,cy-11,1,22,"#8a6a4c"),p.rect(cx-11,cy,22,1,"#8a6a4c")},rack=(p,x,seed)=>{p.block(x,26,16,56,"#3a4058");for(let r=0;r<8;r++){let y=29+r*6.4;p.rect(x+2,y,12,5,
"#1c2032"),p.rect(x+2,y,12,1,"#59617e");for(let i=0;i<3;i++)p.rect(x+3+i*2,y+2,1,2,"#3c445f");for(let i=0;i<2;i++){let c=["#5df08a","#5df08a","#5bc8ff","#ffc04d","#ff6a7a"][Math.floor(
hash(seed+r*3+i)*5)];p.rect(x+10+i*2,y+2,1,1,c)}}p.glow(x+11,54,18,34,"#5de0c0",.22)},lantern2=(p,x,y)=>{p.rect(x,T+5,1,y-T,INK),p.part(t=>{t.ell(x,y+9,8,9,"#e8583c"),t.ell(x-2,y+7,
5,6,"#ff8a5c");for(let j=0;j<5;j++)t.rect(x-8,y+2+j*3.6,17,1,"#b83a2c");t.rect(x-3,y-1,7,2,"#33242a"),t.rect(x-3,y+18,7,2,"#33242a")}),p.glow(x,y+10,32,32,"#ff9a5a",.55)},barrel=(p,x,y,w,h,c)=>{
under(p,x-w/2,y,w),p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++){let half=w/2-2+Math.sin((j+.5)/h*Math.PI)*2,ring=j===3||j===h-4;for(let i=-half;i<half;i++)t.put(x+i,y-h+j,ring?
i<-half*.4?"#b8bcc8":"#7a7e90":mod(Math.round(i),5)===0?a:i<-half*.4?d:i>half*.6?a:b)}t.ell(x-.5,y-h,w/2-2.5,1.6,tones(c)[2])})},hole=(p,cx,cy,r)=>{p.part(t=>(t.ell(cx,cy,r,r,"#b88\
a3c"),t.ell(cx-.6,cy-.6,r-1,r-1,"#e0b65c"))),p.ell(cx,cy,r-3,r-3,INK);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)x*x+y*y<(r-4)**2&&p.put(cx+x,cy+y,y<-r/3?"#4fb0d0":y<r/4?"#3892bc":
"#2873a0");for(let i=0;i<8;i++){let a=i/8*Math.PI*2;p.put(cx+Math.cos(a)*(r-1.5),cy+Math.sin(a)*(r-1.5),"#6b4a18")}p.line([[cx-r/2,cy-r/3],[cx-r/5,cy-r/1.7]],"#d8f6ff"),p.rect(cx+r/
3,cy-3,1,1,"#d8f6ff"),p.rect(cx+r/3-1,cy+2,1,1,"#d8f6ff"),p.glow(cx,cy,r*2.6,r*2.6,"#6fd8ff",.3)},portrait2=(p,x,y,coat="#5a4a72",hat=!0)=>{p.part(t=>(t.ell(x,y,9,11.4,"#c8963c"),t.
ell(x-.6,y-.6,8,10.4,"#f0cc70"))),p.ell(x,y,6.8,9.2,INK),p.ell(x,y,6,8.4,"#d8c49c"),p.art(x-5,y-7,[hat?"...hhhh....":"...........",hat?"...hhhh....":"...........",hat?"...rrrr....":
"....gg.....",hat?"..hhhhhh...":"...gggg....","...gggg....","..ogkgg....",".oogggg....","....ggg....","...wwwww...","..cccccccc.","..cycccccc.","..cccccccc."],{h:"#2b2838",r:"#b856\
4a",g:"#2f8a5c",k:INK,o:"#f0b43c",w:"#ffffff",c:coat,y:"#ffd45e"})};var MIDDLE=67,FIRST2=153,NEXT=108,moved=(p,x,draw)=>{p.ox+=x,draw(),p.ox-=x},further=(p,id)=>{let spots=[];for(let k=0;;k++){let far=FIRST2+k*NEXT,left=MIDDLE-far+56>-p.ox,right=MIDDLE+
far-56<p.w-p.ox;if(!left&&!right)break;left&&spots.push([MIDDLE-far,k%2]),right&&spots.push([MIDDLE+far,1-k%2])}let tall=T<-34;tall&&moved(p,MIDDLE,()=>UP[id](p,!0));for(let[x,which]of spots)
moved(p,x,()=>{BAYS[id][which](p),tall&&UP[id](p,!1)})},cord=(p,x,y,c=INK)=>p.rect(x,T+5,1,y-T-5,c),candle=(p,x,y,h=6)=>{p.part(t=>(t.rect(x,y-h,3,h,"#f4e8cc"),t.rect(x+2,y-h,1,h,"\
#cdb890"))),p.rect(x+1,y-h-3,1,2,"#ffd45e"),p.glow(x+1,y-h-3,12,12,"#ffb84a",.6)},banner2=(p,x,y,c,mark)=>{p.wood(x-9,y-2,19,2,"#6b4228"),p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<
32;j++){let notch=j>26?j-26:0;for(let i=-7;i<=7;i++)Math.abs(i)>=notch&&t.put(x+i,y+j,i<-5?d:i>5?a:b)}}),p.rect(x-5,y+2,11,1,"#e8c05a"),p.art(x-3,y+8,mark,{y:"#ffd86a",d:"#d8983a"})},
basket=(p,x,y,leaf2,c="#c98a52")=>{cord(p,x,y-8,"#d8c9a0");for(let j=0;j<9;j++)for(let s of[-1,1])p.put(x+s*j*.7,y-8+j,"#d8c9a0");let[a,b,d]=tones(leaf2);p.part(t=>{for(let i=-7;i<=
7;i++)for(let j=0;j<5-Math.abs(i)/3;j++)t.put(x+i,y-1-j,(i+j)%3?b:d);for(let[i,long]of[[-8,13],[-5,7],[5,10],[8,16]])for(let j=0;j<long;j++)t.rect(x+i+(j%4<2?0:1),y-1+j,2,1,j%3===0?
d:j%3===1?b:a)}),p.part(t=>{let[e,f,g]=tones(c);for(let j=0;j<7;j++){let half=6-Math.max(0,j-3);t.rect(x-half,y+j,half*2+1,1,j%3===2?e:f),t.rect(x-half,y+j,2,1,g)}})},table=(p,x,y,w,h,c)=>{
under(p,x-1,y+h,w+2),p.wood(x+2,y+3,4,h-3,c),p.wood(x+w-6,y+3,4,h-3,c),p.wood(x,y,w,4,c)},curtains=(p,x,y,w,h,c)=>{for(let s of[1,-1])p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++){
let wide2=9-Math.round(3*Math.sin(j/h*Math.PI)),at=s>0?x:x+w-wide2;t.rect(at,y+j,wide2,1,b);for(let i=1;i<wide2;i+=3)t.put(at+i,y+j,d);t.put(at+wide2-1,y+j,a)}});p.wood(x-4,y-3,w+8,
3,"#c99b5a")},hills=t=>{view(t,["#8fd2e6","#b4e4e2","#d6f0d8"]),t.ell(5,t.h-1,11,8,"#5fa85a"),t.ell(t.w-6,t.h,12,7,"#4b9150"),t.ell(t.w-9,7,4,1.5,"#ffffff"),t.ell(t.w-6,6,2,1.5,"#f\
fffff")},evening=t=>{view(t,["#5a4a94","#a8608c","#e8886a","#fbc27c"]);for(let i=0;i*5<t.w;i++){let h=6+i*7%5*2;t.rect(i*5,t.h-h,5,h,"#3f3266");for(let j=1;j<h-1;j+=3)(i+j)%4&&t.rect(
i*5+1+j%2*2,t.h-h+j,1,1,"#ffd98a")}},duck=(p,x,y)=>p.part(t=>t.art(x,y,[".....ww......",".....bww.....","......bww.gg.","bwwwwwwwwwggk",".bwwwwwwwwggoo","...bbwwwww...",".....bww..\
...","....bww......"],{w:"#f4ecdc",b:"#b8a88e",g:"#3f8a68",k:"#1c2a28",o:"#f0a030"})),house=(t,roof,wall2)=>{t.rect(0,0,t.w,t.h,"#a9cbd0"),t.rect(0,t.h-2,t.w,2,"#7fae72");let m=t.w/
2;t.poly([[m-5,t.h-7],[m,t.h-12],[m+5,t.h-7]],roof),t.rect(m-4,t.h-7,8,6,wall2),t.rect(m-1,t.h-4,2,3,"#5b4030")},arch2=(p,x,y,w,h)=>{let r=w/2;p.part(t=>{t.ell(x+r-.5,y+r,r,r,"#8a8\
f98"),t.rect(x,y+r,w,h-r,"#8a8f98")}),p.part(t=>{t.ell(x+r-.5,y+r,r-3,r-3,"#9fdaf0"),t.rect(x+3,y+r,w-6,h-r-3,"#c4ecf4")}),p.ell(x+r-4,y+r+4,5,2,"#ffffff"),p.ell(x+r-1,y+r+2,3,2,"#\
ffffff"),p.rect(x+r-1,y+2,2,h-4,"#6a7080"),p.rect(x+3,y+r+6,w-6,2,"#6a7080"),p.block(x-2,y+h,w+4,3,"#a4a8b0")},jars=(p,l)=>{for(let[x,y,c,s]of l)p.part(t=>{let[a,b,d]=tones(c);t.ell(
x,y-5,s,4,b),t.rect(x-s+1,y-7,1,4,d),t.rect(x+s-1,y-6,1,3,a),t.rect(x-2,y-11,5,2,b),t.rect(x-2,y-11,5,1,d)})},pile=(p,x,y,rows,wide2)=>{under(p,x-1,y+1,wide2*8+2);for(let r=0;r<rows;r++)
for(let i=0;i<wide2-r%2;i++)p.block(x+i*8+r%2*4,y-4-r*5,7,4,["#c4633f","#b4553a","#d57a55"][(r*2+i)%3])},MOON2=["..yyy..",".yyd...","yyd....","yyd....","yyd....",".yyd...","..yyy.."],
STAR=["...y...","...y...","..yyy..","yyyyyyy","..yyy..",".yy.yy.",".y...y."],FACE=[".o......o.","ooo....ooo","oopoooopoo","oooooooooo","okkooookko","oooooooooo","oowwppwwoo",".wwwk\
kwww.","..wwwwww.."],catHead=(t,x,y,c="#ecc27e")=>t.part(q=>q.art(x,y,FACE,{o:c,p:"#e88a90",w:"#fff3dc",k:INK}),"#3a2430"),UP={cobble(p,main){let x=main?-8:0,y=-14;cord(p,x,y-9,"#8\
a8494");for(let j=0;j<9;j++)for(let s of[-1,1])p.put(x+s*j*1.8,y-9+j,"#8a8494");p.wood(x-18,y,37,4,"#7a4a2e");for(let i of[-17,-6,4,15])candle(p,x+i,y,5);p.glow(x,y-4,44,30,"#ffb84\
a",.3),banner2(p,-47,-42,"#6a4a9a",MOON2),banner2(p,main?72:46,-42,"#3f6a8a",STAR)},rollo(p,main){basket(p,-40,-16,"#5aa848"),basket(p,2,main?-34:-26,"#7cc45a","#8fb0c4"),basket(p,
43,-14,"#4f9f6a","#d8a45a")},bruno(p,main){for(let x of main?[-39,-7,25]:[-46,-14,18])frame(p,x,-44,28,24,"#7d4c30",t=>{t.rect(0,0,24,20,"#fdf0d6");for(let i=6;i<24;i+=6)t.rect(i-1,
0,1,20,"#b98a60");for(let j=6;j<20;j+=7)t.rect(0,j,24,1,"#b98a60")});p.glow(0,-30,62,34,"#ffd9a0",.35)},gus(p,main){for(let[x,y]of[[-38,-20],[-20,-31],[-2,-42]])duck(p,x,y);p.part(
t=>{for(let j=0;j<21;j++){let half=10-Math.max(0,6-j,j-14);t.rect(38-half,-44+j,half*2+1,1,"#f4ecdc")}});for(let j=0;j<19;j++){let half=9-Math.max(0,5-j,j-13);p.rect(38-half,-43+j,
half*2+1,1,"#d0453c")}p.art(31,-36,["ww.www.w.ww","w...w.w.www",".w..w.w.ww.","ww..w.w.w.."],{w:"#ffffff"}),main&&(p.block(-66,-40,22,8,"#3f7a9a"),p.rect(-63,-37,16,1,"#e8f4f8"),p.
rect(-63,-35,11,1,"#e8f4f8"))},moby(p){hole(p,-34,-24,15),hole(p,34,-24,15),p.part(t=>{for(let x=-17;x<=17;x++){let top=-42+Math.round((1-(x/17)**2)*5),low=top+20+Math.round((1-(x/
17)**2)*6);for(let y=top;y<=low;y++)((x+y+100)%6===0||(x-y+102)%6===0||y===top)&&t.put(x,y,"#d8c49a")}},"#1d3f6380");for(let[x,y]of[[-13,-39],[-4,-37],[5,-37],[14,-40]])p.part(t=>(t.
ell(x,y,2,2,"#e0763c"),t.put(x-1,y-1,"#ffb884")));p.part(t=>t.art(-5,-26,["....o...",".o.ooo.o",".ooohooo","..ooooo.","..oo.oo."],{o:"#f0885c",h:"#ffc4a0"}))},brick(p,main){if(!main){
arch2(p,-14,-46,28,36);return}arch2(p,4,-48,28,36),p.wood(-46,T+7,4,9,"#8a5a3a"),p.part(t=>(t.ell(-44,T+19,4,4,"#8a93a0"),t.ell(-44,T+19,1.4,1.4,"#3a3f4a"))),p.rect(-48,T+19,1,-26-
T,"#d8b878"),p.part(t=>{for(let j=0;j<10;j++)t.rect(-54+j*.3,-6+j,13-j*.6,1,j===3?"#5a6472":"#98a4b0");t.rect(-53,-5,2,8,"#d0d8e0"),t.rect(-53,-8,11,2,"#d8ccb4")})},nimbo(p){let thread=(x,y)=>cord(
p,x,y,"#8a80c4");for(let[x,y,s]of[[-44,-20,1],[6,-30,1.3],[48,-16,1]])thread(x,y),p.part(t=>{t.ell(x,y,6*s,4*s,"#e8ecff"),t.ell(x-6*s,y+2,4*s,3*s,"#e8ecff"),t.ell(x+6*s,y+2,5*s,3*s,
"#e8ecff"),t.rect(x-9*s,y+3*s,19*s,2,"#b0b4e4"),t.ell(x-2,y-2,3*s,1.6,"#ffffff")},"#2c2858");thread(-20,-36),p.part(t=>t.art(-24,-36,MOON2,{y:"#fff0b4",d:"#e8c46a"}),"#2c2858"),p.glow(
-21,-33,16,16,"#ffe8a0",.4);for(let[x,y]of[[-32,-42],[-7,-18],[26,-44],[31,-22]])thread(x,y),p.part(t=>t.art(x-2,y,["..y..",".yyy.","yyyyy",".yyy.",".y.y."],{y:"#ffe27a"}),"#2c2858")},
mop(p){p.wood(-52,-40,104,3,"#8f5f3c"),[["#d8743c",19],["#e8c04a",15],["#c04e3c",21],["#4a8a9c",16],["#f0dcb8",19],["#8a5a9a",14],["#6f9a5c",20],["#d8743c",16]].forEach(([c,long],i)=>p.
part(t=>{let[a,b,d]=tones(c),x=-46+i*12;for(let j=0;j<long;j++){let half=j<2||j>long-3?2:3;for(let q=-half;q<=half;q++)t.put(x+q,-37+j,(q+(j>>2))%3===0?a:q<0?d:b)}t.rect(x-3,-31,7,
1,"#f8ecd4")}))},noodle(p,main){let y=main?-30:-34;p.rect(-46,y-12,1,12,"#e8d0a8");for(let m of[-1,1])p.wood(m*44-2,y-14,4,4,"#7a4a48"),p.line([[m*44,y-11],[m*30,y+1]],"#e8d0a8");p.
part(t=>{for(let x=-30;x<=30;x++){let low=Math.cos(x/30*1.5)*11,c=["#e0705a","#fff0d8","#2f8f98","#fff0d8"][Math.floor((x+30)/4)%4];for(let j=0;j<6;j++)t.put(x,y+low-4+j,j===5?mix(
c,"#3a2038",.4):c)}}),p.part(t=>(t.ell(-9,y+4,8,3.4,"#8264cf"),t.ell(-10,y+3,6,1.6,"#a98ff0")));for(let i=0;i<7;i++){let x=-42+i*14;cord(p,x,y+20+i%2*6,"#5a3444"),p.rect(x-1,y+20+i%
2*6,3,3,["#ffd86a","#ff9ab8","#8fd8ff"][i%3]),p.glow(x,y+21+i%2*6,10,10,"#ffd890",.4)}},nook(p){let l=[[-46,"#d9785a","#f2e2be",9],[-33,"#5f8fb0","#e8d0a8",12],[-19,"#6f9a5c","#f0d\
cc0",8],[-6,"#d0a040","#f4e6d8",11]];board(p,-52,-14,58,"#8a5a38");for(let[x,roof,wall2,h]of l)p.part(t=>{let[a,b,d]=tones(roof);t.rect(x+1,-14-h,9,h,wall2);for(let j=0;j<6;j++)t.rect(
x+5-j,-20-h+j,1+j*2,1,j===5?a:j<2?d:b);t.rect(x+4,-18,3,4,"#5b4030"),t.rect(x+2,-13-h,2,2,"#ffe08a"),t.rect(x+7,-13-h,2,2,"#ffe08a")});p.part(t=>{for(let j=0;j<9;j++)t.rect(34-j,-46+
j,1+j*2,1,j>6?"#5a3220":"#8a5232");t.rect(27,-37,15,15,"#a86a3e"),t.rect(27,-37,2,15,"#c88a58"),t.ell(34,-29,5,5,"#f8efd8"),t.rect(32,-41,5,4,"#3a2018")}),p.rect(34,-32,1,4,INK),p.
rect(34,-29,3,1,INK);for(let[x,long]of[[30,11],[38,7]])p.rect(x,-21,1,long,"#6a5a48"),p.part(t=>t.rect(x-1,-21+long,3,6,"#7a5a34"))},dunk(p,main){portrait2(p,-44,-24,"#5a3a3a"),portrait2(
p,-23,-30,"#3f5a7a"),portrait2(p,24,-30,"#4a6a4c",!1),portrait2(p,45,-24,"#7a5a86");let y=main?-14:-20;cord(p,0,y-6,"#d8a83c"),p.part(t=>{t.rect(-1,y-6,3,9,"#e8c05a");for(let i=-12;i<=
12;i++)t.rect(i,y+2-Math.round((Math.abs(i)/12)**2*4),1,2,"#e8c05a");t.ell(.5,y+6,2,2,"#c8f0ff")});for(let i of[-13,-7,5,11])candle(p,i,y-(Math.abs(i)>8?2:0),5);for(let i of[-10,-5,
5,10])p.rect(i,y+4,1,3,"#d8f4ff");p.glow(0,y-2,40,28,"#ffe0a0",.3)},lump(p){for(let[x,y,c,wall2]of[[-48,-44,"#9a94a8","#4f6a86"],[-14,-48,"#5a4a5e","#a8885a"],[20,-43,"#e89a5a","#5\
a7a5e"]])frame(p,x,y,24,24,"#c9973c",t=>{view(t,[wall2,mix(wall2,INK,.2)]),t.rect(3,15,14,5,"#b8402f"),catHead(t,5,6,c)});board(p,-30,-8,64,"#8a4f36");for(let[x,c]of[[-24,"#5f8fb0"],
[-2,"#e8c05a"],[22,"#6f9a5c"]])p.part(t=>{t.ell(x,-13,4,4,c),t.rect(x-1,-19,3,3,c),t.rect(x-2,-15,1,3,"#ffffff")})}},BAYS={lump:[p=>{pane(p,-34,14,38,34,"#e8d8b8",hills),curtains(p,
-39,12,48,42,"#8a3a4c"),under(p,-34,82,40);for(let i=0;i<6;i++)p.block(-33+i*6,60,5,21,"#d8d4dc");p.part(t=>(t.ell(-15,57,18,3.4,"#b8344c"),t.rect(-31,55,32,1,"#e8707c"))),p.glow(-15,
60,30,26,"#ffb070",.2),under(p,14,85,34),p.block(16,62,30,22,"#c89a68"),p.rect(29,63,4,20,"#e8c898"),p.part(t=>(t.rect(10,60,9,3,"#b88858"),t.rect(43,60,9,3,"#d8aa78"))),p.part(t=>t.
art(21,70,[".r.r.","rrrrr",".rrr.","..r.."],{r:"#b8402f"}),"#c89a68")},p=>{frame(p,-44,16,26,28,"#c9973c",t=>{view(t,["#6fb7e2","#9ed4ef","#6aac6c"]),t.ell(11,13,6,3,"#ff9a3c"),t.rect(
17,11,3,5,"#ff9a3c"),t.put(7,12,INK)}),under(p,-46,84,52),p.part(t=>{t.rect(-42,58,44,22,"#4f7a78"),t.rect(-42,58,44,2,"#7aa8a0"),t.rect(-46,66,8,17,"#5f8f8a"),t.rect(-2,66,8,17,"#\
3f6664"),t.rect(-38,71,36,6,"#6a9c96"),t.rect(-38,77,36,5,"#3f6664")});for(let x of[-1,2,4])p.rect(x,68,1,9,"#f0e8d8");p.part(t=>(t.ell(3,82,3,2,"#f0e8d8"),t.ell(7,83,2,1.4,"#fffff\
f")),"#8f8a80"),shelves(p,20,30,30,53,"#7a4032",[(x,y,w)=>books(p,x+1,y,w-1,15),(x,y)=>p.part(t=>(t.ell(x+7,y-4,4,4,"#e8c05a"),t.rect(x+14,y-3,7,3,"#b8402f"))),(x,y,w)=>books(p,x+1,
y,w-9,47),(x,y,w)=>books(p,x+1,y,w-1,61)])}],cobble:[p=>{night(p,6,27),table(p,16,60,32,23,"#6e4429"),p.part(t=>{for(let j=0;j<9;j++)t.rect(20+(j%3===2?1:0),60+j,24-(j%3===2?2:0),1,
j===7?"#e8c05a":"#7a4a9a")}),p.block(27,56,10,3,"#c99b3e"),p.part(t=>{t.ell(31.5,49,7,7,"#7a6ad0"),t.ell(30,47,4.5,4.5,"#a89af0"),t.rect(28,45,2,2,"#ffffff")}),p.glow(32,49,20,20,"\
#a08aff",.5),candle(p,42,60,8),barrel(p,-36,86,22,24,"#7a4a30")},p=>{shelves(p,-44,18,34,61,"#6e4429",[(x,y,w)=>books(p,x+1,y,w-2,61),(x,y)=>jars(p,[[x+5,y,"#5f8a6a",4],[x+14,y,"#a\
85a6a",3],[x+23,y,"#6a7ab0",4]]),(x,y,w)=>books(p,x+1,y,w-8,87),(x,y,w)=>books(p,x+1,y,w-2,17)]),night(p,22,27),p.part(t=>{t.rect(6,36,2,34,"#a8713f");for(let j=0;j<14;j++)t.rect(4-
j/4,70+j,6+j/2,1,j<2?"#d6453d":j%3?"#e0b45e":"#b8883c")}),barrel(p,34,86,22,19,"#7a4a30")}],rollo:[p=>{pane(p,-8,14,32,30,"#e2d3ae",hills),plant(p,36,86,"#7a6ab0","#4f9f4a",30,11),
p.oy+=5,table(p,-14,64,40,15,"#96653f"),p.part(t=>t.rect(-9,48,30,16,"#b8dcd4")),p.rect(-9,59,30,5,"#7a5236"),p.rect(-9,58,30,1,"#5aa848");for(let[x,h]of[[-5,6],[0,9],[6,5],[12,8],
[17,5]])p.rect(x,58-h,1,h,"#2f7a42"),p.ell(x,58-h,2,2,"#63b552");p.rect(-7,50,1,6,"#ffffff"),p.rect(-9,48,30,1,"#e8fff8"),p.oy-=5,plant(p,-38,86,"#c4643c","#7fb84a",36,4)},p=>{plant(
p,-38,87,"#d8b26a","#4f9f4a",24,8),pane(p,-20,14,32,30,"#e2d3ae",hills),shelves(p,22,34,28,47,"#7a5236",[(x,y,w)=>books(p,x+1,y,w-2,23),(x,y)=>jars(p,[[x+5,y,"#e0a45a",4],[x+16,y,"\
#5fb0c4",4]]),(x,y,w)=>books(p,x+1,y,w-6,48)]),under(p,-20,86,32),p.part(t=>{t.ell(-4,78,16,9,"#e0763c"),t.ell(-7,73,10,5,"#ff9a5c"),t.ell(-9,72,5,2,"#ffc08a"),t.rect(-19,84,31,2,"\
#b8542a")})}],bruno:[p=>{frame(p,-26,16,60,64,"#7d4c30",t=>{t.rect(0,0,56,60,"#fdf0d6");for(let i=7;i<56;i+=7)t.rect(i,0,1,44,"#b98a60");for(let j=8;j<44;j+=9)t.rect(0,j,56,1,"#b98\
a60");t.rect(0,44,56,16,"#a8713f"),t.rect(0,44,56,1,"#7d4c30"),t.rect(27,0,3,60,"#7d4c30"),t.rect(23,28,2,6,"#5a3424"),t.rect(32,28,2,6,"#5a3424")}),p.glow(4,36,44,38,"#ffd9a0",.3),
plant(p,44,88,"#5a6f86","#5a9a4c",22,5),plant(p,-40,87,"#8a5736","#6fae58",30,2)},p=>{lantern2(p,40,12),under(p,-42,86,44),p.part(t=>{let[a,b,d]=tones("#c08a50");for(let j=0;j<26;j++)
for(let i=0;i<42;i++)t.put(-41+i,60+j,i%7===0?a:i<7?d:i>35?a:b);t.rect(-41,66,42,2,"#e0b45e"),t.rect(-41,79,42,2,"#e0b45e"),t.rect(-39,60,38,2,"#8fd8e0")}),p.part(t=>t.art(-8,52,["\
..yyy..","..yky..","o.yyy..",".yyyyyy",".yyyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"})),p.wood(-30,14,20,2,"#5a3424"),p.part(t=>t.rect(-28,16,16,34,"#f8efd8")),p.wood(-30,50,20,2,
"#5a3424"),p.ell(-20,24,4,4,"#e0604a"),p.poly([[-27,44],[-21,33],[-14,44]],"#7a86a8"),shelves(p,12,48,24,33,"#8a5736",[(x,y,w)=>p.part(t=>(t.rect(x+2,y-4,w-5,4,"#f4ead8"),t.rect(x+
2,y-8,w-5,4,"#7fb4d0"))),(x,y,w)=>p.part(t=>(t.rect(x+2,y-4,w-5,4,"#e08a7a"),t.rect(x+2,y-8,w-5,4,"#f4ead8")))])}],gus:[p=>{pane(p,-12,14,34,32,"#f6eeda",hills),curtains(p,-17,12,44,
38,"#e0a84a"),under(p,24,87,26),p.part(t=>{t.rect(20,58,6,2,"#d0453c");for(let j=0;j<14;j++)for(let i=j/3;i<26-j/4;i++)(j%4===0||Math.round(i)%4===0||j===13)&&t.put(25+i,60+j,"#c8d\
0dc");t.rect(28,78,21,2,"#8a93a4"),t.rect(28,73,2,6,"#8a93a4"),t.ell(31,84,2.4,2.4,"#3a3f4a"),t.ell(46,84,2.4,2.4,"#3a3f4a")});for(let[x,c]of[[30,"#e8a24a"],[36,"#6fae58"],[42,"#d8\
655a"]])p.part(t=>t.ell(x,58,3.4,4,c));under(p,-42,86,20),p.part(t=>{t.ell(-33,50,8,5,"#e05a4a"),t.rect(-41,50,17,35,"#d0453c"),t.rect(-41,50,3,35,"#f08070"),t.rect(-27,50,3,35,"#9\
a2f2c"),t.rect(-42,83,19,3,"#5a2024")}),p.rect(-38,55,11,2,"#33141a"),p.rect(-37,62,9,7,"#f4ecdc")},p=>{under(p,-42,86,24);for(let k=0;k<4;k++)p.part(t=>{if(t.rect(-40,72-k*7,18,3,
k%2?"#f0ece0":"#5fae9a"),t.rect(-40,60-k*7,3,14,k%2?"#f0ece0":"#5fae9a"),!k)for(let x of[-39,-25])t.rect(x,75,2,11,"#c8ccd8")});pane(p,-8,14,34,32,"#f6eeda",hills),curtains(p,-13,12,
44,38,"#d8655a"),under(p,-10,84,40),p.wood(-8,58,36,25,"#b07a4a",8);for(let y of[62,70,78])p.block(6,y-1,8,2,"#e8c05a");for(let x of[-6,4,14])p.part(t=>t.art(x,51,["..yyy.","o.yky.",
"..yyy.","yyyyyy",".yyyyy",".yyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"}));p.part(t=>{t.rect(42,40,2,44,"#e8e0d0");for(let j=0;j<26;j++)t.rect(43-(3+Math.sin(j/26*3)*2),22+j,7+Math.
sin(j/26*3)*4,1,(j>>2)%2?"#e8583c":"#fff0dc");t.rect(36,84,14,3,"#7a8090")})}],moby:[p=>{hole(p,4,36,14),under(p,16,86,34),p.part(t=>{let c="#8a98a8";t.ell(33,42,5,5,c),t.rect(31,46,
5,36,c),t.rect(24,51,19,4,c);for(let i=-15;i<=15;i++)t.rect(33+i,82-i*i/14,2,5,c);for(let s of[-1,1])t.poly([[33+s*11,66],[33+s*19,66],[33+s*17,74]],c);t.rect(31,46,1,36,"#c4d0dc"),
t.rect(24,51,19,1,"#c4d0dc")}),p.ell(33,42,2.4,2.4,"#2f5f8c"),barrel(p,-20,86,24,27,"#a06c42"),barrel(p,-42,87,18,18,"#8a5a38"),p.part(t=>{for(let k=0;k<3;k++)for(let a=0;a<6.3;a+=
.05)t.put(-30+Math.cos(a)*(6-k),34+Math.sin(a)*(10-k),k%2?"#a88248":"#e0c080")}),p.block(-32,21,4,4,"#c99b3e")},p=>{hole(p,-6,36,14),p.part(t=>{for(let x=12;x<56;x++){let u=(x-12)/
43,y=48+Math.sin(u*Math.PI)*17;t.rect(x,y,1,4+Math.sin(u*Math.PI)*6,x%6<3?"#e8d8b4":"#d8655a"),x>20&&x<48&&t.rect(x,y-1,1,2,"#fff4dc")}});for(let x of[11,55])p.block(x-1,45,4,4,"#c\
99b3e");under(p,-43,86,30),p.wood(-42,71,28,15,"#a8713f",5),p.part(t=>{for(let i=0;i<4;i++)t.art(-40+i*6,65+i%2,[".bbb.b","bwwwbb",".www.b"],{b:"#7aa8cc",w:"#dcecf4"})}),barrel(p,0,
87,18,16,"#8a5a38")}],brick:[p=>{arch2(p,-12,11,28,36),pile(p,20,86,6,4),under(p,-34,87,44),p.part(t=>{for(let j=0;j<14;j++)t.rect(-22+j*.7,64+j,28-j*1.3,1,j<2?"#7fd0a4":"#4f9f78");
t.rect(-42,72,24,2,"#a8713f"),t.rect(-20,77,2,9,"#5a6472"),t.ell(4,82,5,5,"#3a3f4a"),t.ell(4,82,2,2,"#c8ccd8")}),p.part(t=>(t.ell(-8,63,11,4,"#d8ccb4"),t.ell(-10,61,6,2,"#f4ecd8")))},
p=>{pile(p,-48,87,4,3),arch2(p,-14,11,28,36),board(p,22,34,28,"#8a5a3a"),jars(p,[[27,34,"#7f9a90",4],[36,34,"#c4643c",3],[45,34,"#e0a45a",4]]),table(p,-14,62,58,24,"#a8713f"),p.block(
-6,54,14,5,"#6a7486"),p.block(-2,59,6,3,"#4a5262"),p.part(t=>{t.rect(20,58,18,3,"#d0d8e0"),t.rect(36,55,6,6,"#d0603c");for(let i=20;i<36;i+=2)t.put(i,61,"#98a4b0")}),p.part(t=>(t.rect(
8,76,20,9,"#e8b84a"),t.rect(8,76,20,2,"#ffe08a"),t.rect(15,73,6,3,"#4a5262")))}],nimbo:[p=>{under(p,12,82,36),rack(p,14,12),rack(p,31,25),pane(p,-32,15,38,33,"#d8d4f0",evening),p.glow(
-13,34,44,40,"#ffb088",.3),under(p,-36,86,40),p.block(-34,68,22,17,"#c89a68"),p.rect(-25,69,4,15,"#e8c898"),p.block(-12,73,16,12,"#b88858"),p.rect(-6,74,3,10,"#e8c898"),p.block(-30,
57,14,11,"#d8aa78"),p.rect(-25,58,3,9,"#f0d4a8"),plant(p,-44,87,"#5a6ab0","#6fc4a0",24,6)},p=>{pane(p,-40,15,38,33,"#d8d4f0",evening),p.glow(-21,34,44,40,"#ffb088",.3),p.rect(-42,86,
42,1,"#2c285880"),p.part(t=>{for(let[x,y,r]of[[-34,76,8],[-22,74,9],[-10,76,8]])t.ell(x,y,r,r*.7,"#e8ecff");t.rect(-42,77,41,5,"#e8ecff"),t.rect(-40,80,37,2,"#b0b4e4"),t.ell(-24,70,
5,2,"#ffffff")},"#2c2858"),p.part(t=>(t.rect(-39,65,13,6,"#ff9ab8"),t.rect(-38,65,11,2,"#ffc4d4"))),under(p,8,82,36),rack(p,10,33),rack(p,27,52)}],mop:[p=>{pane(p,-40,13,32,26,"#8f\
5f3c",hills),curtains(p,-44,11,40,32,"#c04e3c"),under(p,-16,86,38),p.block(8,T+5,6,58-T-5,"#8a7a70"),p.part(t=>{let[a,b,d]=tones("#c8784c");for(let j=0;j<28;j++){let half=18-Math.max(
0,4-j);for(let i=-half;i<half;i++)t.put(3+i,58+j,i<-half+3?d:i>half-5?a:b)}t.rect(-15,82,36,4,"#7a6a64")}),p.part(t=>(t.ell(-3,75,6,6,"#3a2020"),t.rect(-9,75,13,6,"#3a2020")));for(let[
x,h,c]of[[-7,4,"#f47420"],[-4,7,"#ffae38"],[-1,5,"#f47420"]])p.rect(x,81-h,3,h,c);p.rect(-4,78,2,3,"#fff0a8"),p.glow(-3,76,22,18,"#ff9a4a",.5),p.part(t=>{for(let j=0;j<9;j++)t.rect(
-11+(j>6?1:0),49+j,15-(j>6?2:0),1,j<1?"#8a8a98":"#4a4a58");t.rect(-10,49,13,2,"#e0584a")}),plant(p,40,86,"#4a7a8c","#7a9a4c",30,5),barrel(p,-38,86,22,22,"#8f5f3c")},p=>{shelves(p,-46,
30,36,53,"#8f5f3c",[(x,y,w)=>{for(let[i,c]of[[3,"#c04e3c"],[17,"#4a8a9c"]])p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<7;j++)t.rect(x+i+5-j*.6,y-8+j,1+j*1.2,1,j<2?d:b);t.rect(x+i-
1,y-2,13,2,a)})},(x,y,w)=>["#e8c04a","#c04e3c"].forEach((c,i)=>p.block(x+2,y-5-i*5,w-5,4,c)),(x,y,w)=>["#4a8a9c","#d8743c","#f0dcb8"].forEach((c,i)=>p.block(x+2,y-4-i*4,w-5,3,c))]),
p.wood(2,18,42,2,"#a87148"),p.part(t=>{let cols=["#c04e3c","#e8a03c","#4a8a9c","#f0dcb8","#8a3a4c"];for(let j=0;j<27;j++){let half=9+j*.42;if(t.rect(23-half,20+j,half*2,1,cols[Math.
floor(j/3)%5]),j%3===1)for(let i=-half;i<half;i+=4)t.put(23+i,20+j,"#fff4dc")}for(let i=-19;i<20;i+=2)t.rect(23+i,47,1,3,"#f0dcb8");t.ell(23,20,4,2,"#4a2c20")}),under(p,8,86,32),p.
part(t=>{for(let y=70;y<86;y++)for(let x=9;x<39;x++){let k=hash(Math.floor((x+y%3*4)/4)*3+y*7);t.put(x,y,k>.66?"#f0d078":k>.3?"#dcb458":"#b88a3c")}for(let x of[16,30])t.rect(x,70,1,
16,"#8a4a34")})}],noodle:[p=>{night(p,-24,30),under(p,0,86,46),p.part(t=>(t.ell(22,46,24,24,"#6a3a48"),t.rect(-2,46,49,40,"#6a3a48"))),p.glow(22,50,30,34,"#ffb870",.5),p.block(-1,72,
47,14,"#8a5a40"),p.part(t=>(t.rect(2,65,41,8,"#fff0dc"),t.rect(2,71,41,2,"#d8bca4"))),p.part(t=>{for(let x=15;x<45;x++)for(let y=63+Math.round(Math.sin(x/5));y<75;y++)t.put(x,y,(x+
y)%9===0?"#1f6a74":(x-y+90)%9===0?"#5fc0c0":"#2f8f98")}),p.part(t=>(t.ell(9,63,7,4,"#ffd45e"),t.rect(4,60,8,1,"#fff0b0"))),cord(p,22,28),p.part(t=>t.ell(22,32,5,5,"#ffe0a0")),p.glow(
22,32,22,22,"#ffd890",.5),barrel(p,-36,86,20,20,"#8a5a40")},p=>{shelves(p,-46,24,34,58,"#8a5a40",[(x,y,w)=>books(p,x+1,y,w-12,31),(x,y,w)=>["#e0705a","#2f8f98","#e8b84a"].forEach((c,i)=>p.
block(x+3+i*9,y-6,8,6,c)),(x,y,w)=>books(p,x+1,y,w-2,77),(x,y,w)=>books(p,x+6,y,w-8,12)]),frame(p,0,18,38,30,"#d8a03c",t=>{t.rect(0,0,t.w,t.h,"#8f94c8"),t.ell(17,30,22,8,"#d8988a"),
t.poly([[8,14],[5,2],[14,9]],"#f0bf7c"),t.poly([[24,14],[28,2],[19,9]],"#f0bf7c"),t.ell(16.5,15,9,7,"#f0bf7c"),t.ell(16.5,18,6,3.6,"#fff4e0"),t.rect(11,14,3,1,INK),t.rect(19,14,3,1,
INK),t.rect(16,16,2,1,INK);for(let y=0;y<t.h;y+=2)for(let x=22;x<t.w;x+=2)(x*7+y*13)%11<(x-20)/1.4&&t.rect(x,y,2,2,["#64b5f6","#ff7a7a","#ffd24a","#7fcf8d","#b39ddb","#5b5678"][(x*
3+y*5)%6])}),under(p,4,86,38);for(let[x,y,c]of[[15,86,"#c86a94"],[33,86,"#e8b84a"],[24,77,"#6f9a5c"]])p.part(t=>{let[a,b,d]=tones(c);t.ell(x,y-5,11,5,b),t.rect(x-7,y-9,11,1,d),t.rect(
x-7,y-1,14,1,a)});plant(p,46,86,"#c8784c","#5f8a5a",26,6)}],nook:[p=>{pane(p,-14,14,34,32,"#a8804e",hills),curtains(p,-19,12,44,38,"#8a9ab0"),table(p,-14,64,34,20,"#8a5a38"),p.part(
t=>{t.ell(3,58,7,5,"#5f8fb0"),t.rect(1,51,5,2,"#5f8fb0"),t.rect(10,55,4,2,"#5f8fb0"),t.rect(-1,56,2,3,"#b4dcec")});for(let x of[-10,13])p.part(t=>(t.rect(x,60,5,4,"#f4ecdc"),t.rect(
x,60,1,4,"#ffffff")));plant(p,38,86,"#5a7a86","#6f9a5c",34,7),shelves(p,-50,30,24,53,"#7a4a2e",[(x,y,w)=>books(p,x+1,y,w-1,9),(x,y,w)=>books(p,x+1,y,w-1,27),(x,y,w)=>books(p,x+1,y,
w-1,55),(x,y,w)=>books(p,x+1,y,w-1,83)])},p=>{plant(p,-40,87,"#a85a4a","#6f9a5c",26,9),pane(p,-24,14,34,32,"#a8804e",hills),curtains(p,-29,12,44,38,"#8a9ab0"),frame(p,22,20,24,20,"\
#a8804e",t=>house(t,"#8a6aa0","#f4e6d8")),under(p,14,85,38),p.wood(16,58,34,26,"#8f5a38",9);for(let y of[62,71,80])p.rect(30,y,6,1,"#e8c05a");p.block(22,47,20,11,"#c98a52"),p.ell(28,
52,3,3,mix("#c98a52",INK,.6)),p.rect(34,50,6,2,"#ffe8a0"),p.rect(35,54,2,2,"#f4ecdc"),p.rect(39,42,1,5,"#8a93a0"),under(p,-22,86,26),p.wood(-19,80,3,6,"#7a4a2e"),p.wood(-2,80,3,6,"\
#7a4a2e"),p.part(t=>(t.rect(-21,72,24,8,"#b8564a"),t.rect(-21,72,24,2,"#dc8070")))}],dunk:[p=>{pane(p,-12,14,34,32,"#f6eeda",hills),curtains(p,-17,12,44,38,"#7a2f45"),under(p,16,86,
34),p.part(t=>{let[a,b,d]=tones("#3f6f86");t.ell(33,54,13,8,b),t.rect(20,54,27,24,b),t.rect(22,50,3,22,d),t.rect(43,54,3,20,a),t.rect(20,72,27,8,mix(b,d,.5)),t.rect(20,79,27,1,a)});
for(let x of[15,44])p.block(x,65,6,17,"#4a7e96");for(let x of[17,45])p.block(x,82,3,4,"#6e4429");for(let[x,y]of[[28,56],[37,56],[33,63]])p.rect(x,y,1,1,"#e8c05a");under(p,-45,86,16),
p.part(t=>{t.rect(-38,34,2,51,"#7a4a2e"),t.rect(-44,83,14,2,"#7a4a2e"),t.rect(-45,44,16,2,"#7a4a2e"),t.rect(-45,41,2,4,"#7a4a2e"),t.rect(-31,41,2,4,"#7a4a2e")}),p.part(t=>{t.rect(-41,
24,8,9,"#2f2c3e"),t.rect(-40,24,2,9,"#55526c"),t.rect(-41,30,8,2,"#b8564a"),t.rect(-44,33,14,2,"#2f2c3e")}),p.part(t=>(t.ell(-44,40,4,4,"#7a5a40"),t.rect(-50,41,12,2,"#5e432e"))),p.
part(t=>(t.rect(-33,37,7,4,"#ecd8a0"),t.rect(-33,39,7,1,"#34506e"),t.rect(-36,41,13,1,"#ecd8a0")))},p=>{shelves(p,-46,18,38,64,"#7a4a2e",[(x,y,w)=>books(p,x+1,y,w-2,14),(x,y,w)=>books(
p,x+1,y,w-2,39),(x,y,w)=>books(p,x+1,y,w-9,58),(x,y,w)=>books(p,x+1,y,w-2,92)]),portrait2(p,12,30,"#6a3f3a"),frame(p,28,19,24,19,"#c8963c",t=>{view(t,["#b4c8dc","#f0dcc0","#5f97b8",
"#4886b0"]),t.rect(3,6,14,3,"#b8a792"),t.ell(7,10,2,2,"#5f97b8"),t.ell(13,10,2,2,"#5f97b8")}),under(p,6,86,16),p.wood(7,48,14,37,"#6e4429"),p.part(t=>{for(let j=0;j<5;j++)t.rect(12-
j*1.4,43+j,4+j*2.8,1,j<2?"#a87048":"#8a5736")}),p.part(t=>t.ell(13.5,54,4.6,4.6,"#fff8e8"),"#d8a83c"),p.rect(13,51,1,4,INK),p.rect(13,54,3,1,INK),p.block(10,62,8,18,"#3a241a"),p.rect(
13,62,1,11,"#e8c05a"),p.ell(13.5,74,2,2,"#ffd86a"),plant(p,40,87,"#34506e","#6f9a5c",28,4)}]};var shell=(p,id,o)=>{wide(p,()=>walls(p,o)),EXTRA[id](p),further(p,id)};function cobble(p){shell(p,"cobble",{tile:18,wall:["#4a3a4a",q=>{for(let r=0;r<9;r++)for(let i=-1;i<W/20;i++){
let x=i*20+r%2*10,y=r*9,c=mix("#4f3f50","#5d4a5a",hash(r*9+i));q.rect(x,y,19,8,c),q.rect(x,y,19,1,mix(c,"#d8b0b0",.22)),q.rect(x,y+7,19,1,mix(c,INK,.3)),q.rect(x+19,y,1,9,"#33273a"),
q.rect(x,y+8,20,1,"#33273a"),hash(r*5+i*3)>.7&&q.rect(x+4+hash(i)*8,y+3,3,1,mix(c,INK,.25))}}],skirt:"#3c2f3e",floor:"#4b4450",stone:!0}),beam(p,"#5b3a2a"),night(p,67,27),shelves(p,
5,18,34,59,"#6e4429",[(x,y,w)=>{books(p,x+1,y,w-12,11),p.part(t=>t.ell(x+w-6,y-5,4,4,"#6fd0e8")),p.put(x+w-8,y-7,"#ffffff"),p.block(x+w-9,y-2,6,2,"#c99b3e")},(x,y,w)=>{for(let[i,c]of[
[2,"#5fd06a"],[10,"#d85fc0"],[18,"#ffb23e"]])p.part(t=>{t.rect(x+i+1,y-9,2,3,"#cfe6ee"),t.ell(x+i+1.5,y-4,3,3,c),t.rect(x+i,y-5,1,2,"#ffffff")}),p.rect(x+i+1,y-10,2,1,"#8a5a34")},(x,y,w)=>books(
p,x+1,y,w-2,31),(x,y)=>{for(let i=0;i<4;i++)p.part(t=>(t.rect(x+2+i*6,y-4,4,4,"#e8d6ac"),t.rect(x+2+i*6,y-4,1,4,"#fff6dc"),t.rect(x+3+i*6,y-3,2,2,"#b99a68")))}]),under(p,84,81,46),
p.block(90,T+6,32,36-T,"#5d5564");for(let y=37;y>T+7;y-=8)p.rect(91,y,30,1,"#3f3946"),p.rect(y%16===5?100:111,y-7,1,7,"#3f3946");p.block(86,48,40,32,"#6b6272");for(let r=0;r<4;r++)
for(let i=0;i<5;i++)p.rect(86+i*9+r%2*4,49+r*8,1,7,"#474050");for(let r=1;r<4;r++)p.rect(86,48+r*8,40,1,"#474050");p.part(t=>{t.ell(106,64,13,11,"#1a1014"),t.rect(93,64,27,16,"#1a1\
014")}),p.glow(106,78,22,22,"#ff6a20",.9),p.wood(96,76,20,4,"#5a3420"),p.block(83,42,46,5,"#7c7284");for(let[x,h]of[[88,9],[93,6]])p.part(t=>(t.rect(x,42-h,3,h,"#f4e8cc"),t.rect(x+
2,42-h,1,h,"#cdb890"))),p.rect(x+1,39-h,1,2,"#ffd45e"),p.glow(x+1,39-h,12,12,"#ffb84a",.6);p.part(t=>t.art(111,32,[".ww.","wwww","wkwk","wwww",".ww.","gggg","gggg"],{w:"#e9e2d2",k:"\
#3a2f3a",g:"#8a3428"})),p.part(t=>t.art(119,34,["..e..",".eee.","eedde",".eee.","ggggg"],{e:"#b48cff",d:"#e6d3ff",g:"#c99b3e"})),p.glow(106,82,60,34,"#ff8a3a",.5),dim(p,.42)}function rollo(p){
shell(p,"rollo",{tile:30,wall:["#2f7258",q=>{for(let r=0;r<6;r++)for(let i=0;i<W/16+1;i++){let x=i*16+r%2*8,y=r*15+4;for(let[a,b]of[[0,0],[1,-1],[2,-2],[3,-3],[1,0],[2,-1]])q.put(x+
a,y+b,"#3f8a68"),q.put(x-a,y+b,"#3f8a68");q.rect(x,y-1,1,5,"#276349")}}],skirt:"#7a5236",floor:"#a3703f"}),beam(p,"#7a5236"),pane(p,49,14,32,30,"#e2d3ae",t=>{view(t,["#8fd2e6","#b4\
e4e2","#d6f0d8"]),t.ell(7,24,9,8,"#5fa85a"),t.ell(20,25,11,7,"#4b9150"),t.ell(5,8,3,1.5,"#ffffff")}),under(p,86,81,44),p.wood(88,62,4,19,"#8a5c38"),p.wood(124,62,4,19,"#8a5c38"),p.
wood(108,62,16,13,"#96653f"),p.rect(108,68,16,1,"#5b3a24"),p.rect(115,65,3,1,"#ffd45e"),p.rect(115,71,3,1,"#ffd45e"),p.wood(84,58,48,4,"#b07a4a"),p.block(105,54,8,4,"#4b5160"),p.block(
92,31,35,23,"#4b5160"),p.rect(94,33,31,18,"#16202b");let node=(x,y,w,h,c)=>(p.rect(x,y,w,h,"#33424f"),p.rect(x,y,w,2,c));p.line([[103,38],[107,38],[108,43],[111,43]],"#ffd45e"),p.line(
[[103,46],[107,46],[108,44],[111,44]],"#7fd858"),p.line([[119,41],[121,41],[121,47]],"#ff8fc0"),node(96,35,7,6,"#7fd858"),node(96,43,7,6,"#5fc8e8"),node(111,39,8,8,"#d79aff"),node(
118,47,6,3,"#ff8fc0"),p.glow(109,42,34,26,"#7ff0c0",.25),p.part(t=>(t.rect(87,53,4,5,"#e85f5f"),t.rect(87,53,1,5,"#ff9a8a"),t.put(91,55,"#e85f5f"))),plant(p,14,82,"#c4643c","#4f9f4\
a",34,3),plant(p,31,84,"#d8b26a","#7fb84a",15,9),board(p,5,30,26,"#8a5c38"),p.part(t=>(t.rect(9,24,6,6,"#e8e0cc"),t.rect(9,24,1,6,"#ffffff"),t.rect(14,24,1,6,"#b8ab90")));for(let[x,
y]of[[9,21],[11,19],[13,21],[12,22],[10,22]])p.part(t=>t.rect(x,y,2,2,"#63b552"));p.part(t=>(t.ell(23,26,3.5,3.5,"#e0567a"),t.line([[20,25],[26,28]],"#ff9db4"),t.line([[21,28],[25,
23]],"#ff9db4"))),wide(p,()=>{p.part(t=>{for(let x=0;x<W;x++){let y=T+9+Math.round(1.5*Math.sin(x/13));t.rect(x,y,1,4,"#6e4a30"),t.put(x,y,"#9a6d48"),t.put(x,y+3,"#4a3022")}});for(let i=0;i<
W/12.5;i++){let x=4+i*12.5+hash(i)*5,long=i%3===1?15+hash(i+3)*10:5+hash(i+8)*5;for(let j=0;j<long;j++){let at=x+Math.sin(j/4+i)*1.4;p.put(at,T+13+j,"#2f6a35"),j%3===1&&p.part(t=>t.
rect(at+(j%2?1:-3),T+13+j,2,2,j%2?"#7cc45a":"#5aa848"),"#1d4527")}}}),p.glow(64,26,60,60,"#f4ffc8",.3),dim(p,.38)}function bruno(p){shell(p,"bruno",{tile:76,wall:["#c08a58",q=>{for(let x=0;x<
W;x+=12){q.rect(x,0,11,WALL,mix("#bd8756","#cc9a68",hash(x))),q.rect(x,0,1,WALL,"#dcb07c"),q.rect(x+11,0,1,WALL,"#8d5d38");for(let j=0;j<9;j++)q.rect(x+2+hash(x+j)*6,hash(x+j*3)*76,
1,3+hash(j+x)*6,"#a9764a")}}],skirt:"#8a5736",floor:"#b8875a"}),beam(p,"#7d4c30"),frame(p,44,15,56,38,"#7d4c30",t=>{view(t,["#f6b98a","#f8cfa0","#fbe3bd"]),t.ell(38,12,6,6,"#fff6dc"),
t.poly([[4,34],[22,9],[27,9],[46,34]],"#7f7bb0"),t.poly([[17,16],[22,9],[27,9],[32,16],[29,14],[26,18],[23,14],[20,17]],"#fdf6f0");for(let i=0;i<9;i++)t.ell(i*7,34,6,5+hash(i)*4,i%
2?"#5d8a62":"#4b7a58")});for(let x of[46,83]){p.rect(x,17,15,34,"#fdf0d6");for(let i=0;i<=3;i++)p.rect(x+i*5-(i===3?1:0),17,1,34,"#9a6844");for(let j=0;j<=4;j++)p.rect(x,17+j*8.4,15,
1,"#9a6844")}p.glow(72,34,52,44,"#ffd9a0",.4),p.rect(21,T+5,1,7-T,INK),p.part(t=>{t.ell(21,21,8,9,"#e8583c"),t.ell(19,19,5,6,"#ff8a5c");for(let j=0;j<5;j++)t.rect(13,14+j*3.6,17,1,
"#b83a2c");t.rect(18,11,7,2,"#33242a"),t.rect(18,30,7,2,"#33242a")}),p.rect(21,33,1,4,"#ffd45e"),p.glow(21,22,32,32,"#ff9a5a",.55),p.wood(6,46,30,2,"#6b3f28");for(let[x,c]of[[8,"#5\
f9fc4"],[18,"#f4ead8"],[27,"#e08a7a"]])p.part(t=>{let[a,b,d]=tones(c);t.rect(x,46,7,17,b),t.rect(x,46,2,17,d),t.rect(x+6,46,1,17,a),t.rect(x,58,7,2,d)});under(p,8,83,28),p.wood(9,69,
26,14,"#a8713f",5);for(let i=0;i<5;i++)p.part(t=>(t.ell(12+i*5,67-i%2*2,3,3,"#f2b632"),t.put(11+i*5,65-i%2*2,"#fff0a8")));p.part(t=>t.rect(19,72,6,6,"#f7e6c4")),p.ell(21.5,74.5,2,2,
"#f2b632");for(let i=0;i<4;i++){let x=109+i*6,top=14+hash(i)*14;p.part(t=>{t.rect(x,top,3,68-top,"#6fae58"),t.rect(x,top,1,68-top,"#a4d67a");for(let y=top+6;y<66;y+=10)t.rect(x,y,3,
1,"#3f7a42")});for(let j=0;j<4;j++){let y=top+4+j*9,s=j%2?1:-1;p.part(t=>t.poly([[x+1+s*2,y],[x+1+s*7,y+2],[x+1+s*8,y+5],[x+1+s*3,y+2]],j%2?"#8cc868":"#5a9a4c"),"#2a5230")}}under(p,
106,83,27),p.block(107,68,25,15,"#5a6f86"),p.rect(107,72,25,1,"#8fa8bd"),p.ell(119,77,3,3,"#8fa8bd"),dim(p,.4)}function dunk(p){shell(p,"dunk",{tile:16,wall:["#4f7a6c",(q,k)=>{for(let x=0;x<
W;x+=16)q.rect(x,0,1,WALL,"#5f8c7c"),q.rect(x+8,0,1,WALL,"#456c60");for(let r=0;r<5;r++)for(let i=0;i<W/16;i++)q.art(i*16+2,r*16+i%2*8+3,["..l..",".lgl.","lgggl",".lgl.","..l.."],{
l:"#6b9a88",g:"#5a8676"});if(!k){q.rect(0,58,W,17,"#e6dcc4"),q.rect(0,57,W,1,INK),q.rect(0,58,W,1,"#fffaf0"),q.rect(0,60,W,1,"#c4b698");for(let x=3;x<W;x+=20)q.rect(x,63,15,10,"#cd\
bf9f"),q.rect(x+1,64,14,9,"#f4ecd8"),q.rect(x+1,64,13,8,"#e0d5ba")}}],skirt:"#f0e8d4",floor:"#8a5f44"}),beam(p,"#f0e8d4"),pane(p,50,14,34,34,"#f6eeda",t=>{view(t,["#9ab8dc","#c4d2d\
c","#f4e2c0","#5b95b4","#4a86ae"]),t.ell(5,18,9,4,"#7ba064"),t.ell(24,18,9,5,"#b89850"),t.rect(0,18,30,1,"#4f7a66");for(let i=0;i<9;i++)t.rect(hash(i)*28,20+hash(i+5)*9,4,1,"#a8cbd\
8")});for(let[x,s]of[[45,1],[79,-1]])p.part(t=>{for(let j=0;j<40;j++){let w=10-Math.round(4*Math.sin(Math.min(1,j/26)*Math.PI*.5))+(j>27?2:0),at=s>0?x:x+10-w;t.rect(at,12+j,w,1,"#7\
a2f45");for(let i=1;i<w;i+=3)t.put(at+i,12+j,"#a34a60");t.put(at+w-1,12+j,"#561f35"),(j===26||j===27)&&t.rect(at,12+j,w,1,"#e8c05a")}});p.wood(41,9,52,3,"#c99b5a"),under(p,5,83,34),
shelves(p,6,26,32,55,"#7a4a2e",[(x,y)=>{p.part(t=>{for(let j=0;j<8;j++)t.rect(x+6-Math.min(4,j*.8),y-9+j,2+Math.min(8,j*1.6),1,"#e8b83a");t.rect(x+1,y-1,12,1,"#c08c22")}),p.part(t=>{
t.rect(x+17,y-5,5,5,"#4a86ae"),t.rect(x+17,y-5,1,5,"#7cb4d0"),t.rect(x+22,y-4,2,3,"#4a86ae")})},(x,y)=>{p.part(t=>{t.rect(x+3,y-10,4,8,"#5a7a4c"),t.rect(x+3,y-4,9,4,"#5a7a4c"),t.rect(
x+3,y-10,1,9,"#86a86c"),t.rect(x+2,y-1,11,1,"#33402c")}),p.part(t=>{for(let j=0;j<5;j++)t.rect(x+19-j/2,y-11+j,1+j,1,"#d6453d");t.rect(x+17,y-6,5,3,"#f2c9a4"),t.rect(x+17,y-4,5,4,"\
#f4f0e8"),t.rect(x+16,y-2,7,2,"#4a7ab0")})},(x,y)=>{p.part(t=>{t.ell(x+7,y-5,5,5,"#f4ecdc"),t.ell(x+7,y-5,3.6,3.6,"#ffffff"),t.rect(x+3,y-11,3,2,"#d0453c"),t.rect(x+9,y-11,3,2,"#d0\
453c")}),p.rect(x+7,y-8,1,4,INK),p.rect(x+7,y-5,3,1,INK),p.part(t=>{t.rect(x+16,y-6,8,2,"#c8d0dc"),t.rect(x+18,y-3,6,3,"#d8a04a"),t.ell(x+17,y-4,2,2,"#c8d0dc")})}]);for(let[x,y]of[
[20,40],[33,40],[21,57],[32,57],[21,75],[33,75]])p.rect(x-2,y-1,4,3,"#fff8e4"),p.rect(x-1,y,2,1,"#b8564a");p.block(11,17,22,8,"#fff8ea"),p.art(15,19,["..r..........",".rr..........",
"rrrrrrrrrrrrr",".rr..........","..r.........."],{r:"#b8564a"}),under(p,90,84,44),p.wood(92,66,3,18,"#6e4429"),p.wood(129,66,3,18,"#6e4429"),p.wood(115,66,14,13,"#8a5736"),p.rect(119,
69,6,1,"#e8c05a"),p.rect(116,72,12,1,"#54301e"),p.rect(119,75,6,1,"#e8c05a"),p.wood(89,62,46,4,"#8a5736"),p.part(t=>{t.rect(96,58,6,4,"#f8f2e4"),t.rect(102,59,1,2,"#f8f2e4"),t.rect(
94,61,10,1,"#c8dce4")}),p.rect(97,58,4,1,"#a8683c"),p.part(t=>t.rect(106,60,10,2,"#fff8e8"),"#8a7a64"),p.rect(108,60,5,1,"#8a9ab0"),p.part(t=>{t.rect(118,59,3,3,"#34405c");for(let j=0;j<
9;j++)t.rect(119+j/2,58-j,j>2?2:1,1,"#ffffff")}),p.part(t=>{t.rect(127,52,1,9,"#d8a83c"),t.rect(124,60,7,2,"#d8a83c");for(let j=0;j<5;j++)t.rect(123-j*.5,47+j,9+j,1,j<1?"#7fd09c":j<
4?"#3f9a66":"#2c7a50")}),p.rect(122,52,11,1,"#fff2c0"),p.glow(127,56,24,18,"#ffe2a0",.5),portrait2(p,111,32),rug(p,67,66,"#34506e","#e8c878"),dim(p,.4)}function gus(p){shell(p,"gus",
{tile:14,wall:["#7fa9b8",q=>{for(let x=0;x<W;x+=14)q.rect(x,0,7,WALL,"#8db7c4"),q.rect(x,0,1,WALL,"#a6cbd4");for(let r=0;r<6;r++)for(let i=0;i<W/14;i++)q.art(i*14+2,r*14+i%2*7+4,["\
.w.","www",".y."],{w:"#dceef0",y:"#e8a24a"})}],skirt:"#f0e6d2",floor:"#8d6a4c"}),beam(p,"#e9dcc2"),pane(p,50,14,34,32,"#f6eeda",t=>{view(t,["#a8dcee","#c6ecf2","#e2f6ee"]),t.ell(8,
26,10,8,"#7fbf6a"),t.ell(24,27,11,8,"#68ab5c");for(let i=0;i<6;i++)t.rect(2+i*5,20,2,9,"#e8dcc0"),t.rect(0,23,30,1,"#e8dcc0")});for(let[x,s]of[[46,1],[78,-1]])p.part(t=>{for(let j=0;j<
38;j++){let w=10-Math.round(3*Math.sin(j/38*Math.PI)),at=s>0?x:x+10-w;t.rect(at,12+j,w,1,"#d8655a");for(let i=1;i<w;i+=3)t.put(at+i,12+j,"#ef8a78");t.put(at+w-1,12+j,"#a8423f")}});
p.wood(42,9,50,3,"#c99b5a"),p.part(t=>t.rect(12,14,25,33,"#efdcae")),p.rect(12,14,25,1,"#fff2cc"),p.rect(36,14,1,33,"#c4a870"),p.art(13,17,["w.w.www.ww..www.www.ww.","w.w.w.w.w.w..\
w..w...w.w","w.w.www.w.w..w..ww..w.w","www.w.w.w.w..w..w...w.w","w.w.w.w.w.w..w..www.ww."],{w:"#7a4a30"}),p.rect(17,24,15,14,"#c9e0de"),p.part(t=>t.art(19,26,["..www......",".wwkw.\
.....","oowww......","..www......","..www...w..","..wwwwwwww.","..wwwwwwww.","...wwwwww..","....o.o...."],{w:"#ffffff",k:"#17131c",o:"#ff9d3c"}),"#5a7a80"),p.rect(16,41,17,1,"#7a4a\
30"),p.rect(18,43,13,1,"#a98a5c"),p.rect(24,15,1,1,"#d6453d"),under(p,90,82,40),p.wood(120,38,3,44,"#a87b4c"),p.part(t=>{t.poly([[121,24],[131,34],[121,44],[111,34]],"#ffcc3a"),t.poly(
[[121,27],[128,34],[121,41],[114,34]],"#ffdc6a")}),p.part(t=>t.art(117,30,[".kk....","kkk....",".kk..k.",".kkkkk.","..kkk..","..k.k.."],{k:"#2b2233"}),"#ffdc6a"),p.part(t=>{for(let j=0;j<
20;j++)t.rect(98-j*.3,60+j,3+j*.6,1,j>5&&j<9||j>13&&j<17?"#ffffff":"#f0702c");t.rect(90,80,19,2,"#d85a1c")}),p.part(t=>{for(let j=0;j<9;j++)t.rect(113-Math.min(5,j*.8),66+j,2+Math.
min(10,j*1.6),1,"#e8b83a");t.rect(107,75,14,2,"#c08c22"),t.rect(110,68,1,6,"#fff0a8"),t.rect(113,64,2,2,"#c08c22"),t.rect(113,77,2,2,"#7a5214")}),p.part(t=>t.art(121,68,[".rr...","\
.rrr..","rrrrr.","fffff.","fkfkf.","wwwww.","wwwww.",".www..","bbbbb.","bbbbb.","bbbbb.","nn.nn.","nn.nn."],{r:"#d6453d",f:"#f4c4a0",k:"#17131c",w:"#ffffff",b:"#3f6fb0",n:"#6b4228"})),
under(p,5,84,38),p.block(6,67,35,16,"#9a5c3c"),p.rect(12,67,3,16,"#6a3c28"),p.rect(32,67,3,16,"#6a3c28"),p.rect(12,74,3,2,"#ffd45e"),p.rect(32,74,3,2,"#ffd45e"),p.part(t=>t.rect(19,
71,8,6,"#e9d8b0")),p.rect(20,73,6,1,"#d6453d"),p.part(t=>{t.ell(23,66,19,6,"#b8923f");for(let i=0;i<46;i++){let x=5+hash(i)*34,y=66-hash(i+40)*5.5*Math.sin(Math.min(33,x-4)/35*Math.
PI);t.line([[x,y],[x+4+hash(i+9)*3,y-2+hash(i+2)*4]],["#e2c069","#f2da92","#cfa550"][i%3])}}),p.block(6,67,35,3,"#b8714c"),p.glow(67,34,60,50,"#e8fbff",.32),dim(p,.34)}function moby(p){
shell(p,"moby",{tile:40,wall:["#2f5f8c",q=>{for(let y=0;y<WALL;y+=20)for(let x=0;x<W;x+=45){q.rect(x,y,44,19,mix("#2d5b88","#356a99",hash(x+y))),q.rect(x,y,44,1,"#5a90ba"),q.rect(x,
y,1,19,"#477ca8"),q.rect(x,y+19,45,1,"#1d3f63"),q.rect(x+44,y,1,20,"#1d3f63");for(let[a,b]of[[3,3],[40,3],[3,15],[40,15]])q.rect(x+a,y+b,2,2,"#1f4469"),q.put(x+a,y+b,"#7fb0d2")}}],
skirt:"#8a6a3c",floor:"#7a5a42"}),wide(p,()=>{for(let[y,c]of[[3,"#b87a3a"],[10,"#4d7f8a"]]){let[a,b,d,e]=tones(c);p.rect(0,T+y-1,W,1,INK),p.rect(0,T+y,W,5,b),p.rect(0,T+y+1,W,1,e),
p.rect(0,T+y,W,1,d),p.rect(0,T+y+4,W,1,a),p.rect(0,T+y+5,W,1,INK);for(let x=20+y*2;x<W;x+=48)p.block(x,T+y-1,4,7,c)}}),hole(p,38,34,14),hole(p,74,34,14),p.wood(107,54,6,28,"#6b4228"),
p.part(t=>{for(let i=0;i<8;i++){let a=i/8*Math.PI*2+.2;for(let q=3;q<19;q++)t.put(110+Math.cos(a)*q,42+Math.sin(a)*q,"#c08a4c"),t.put(111+Math.cos(a)*q,42+Math.sin(a)*q,"#94622f")}
for(let a=0;a<6.3;a+=.04)for(let[r,c]of[[11,"#dba868"],[12,"#b07a40"],[13,"#855328"]])t.put(110+Math.cos(a)*r,42+Math.sin(a)*r,c);t.ell(110.5,42,3,3,"#e8c05a")}),p.put(109,41,"#fff\
6c8"),under(p,4,84,36),p.wood(5,68,34,15,"#8a5230",6),p.part(t=>{t.rect(6,60,32,7,"#33201a"),t.ell(22,60,17,7,"#9a6038"),t.rect(5,60,34,1,"#6b3d22"),t.ell(20,57,10,2,"#bd8050")}),p.
rect(6,62,32,6,"#2a1a18");for(let i=0;i<15;i++){let x=8+i*2;p.part(t=>t.rect(x,65-hash(i)*4,2,2,i%4===2?"#7fe0d0":"#ffd45e"),"#8a5c14")}p.art(12,58,["..s",".ss","sss","ss."],{s:"#f\
f7f9a"});for(let x of[8,33])p.rect(x,68,3,15,"#c99b3e");p.block(19,68,6,6,"#e8c05a"),p.rect(21,70,2,3,INK),board(p,51,62,32,"#6b4228"),p.part(t=>(t.rect(58,53,16,5,"#cfe8f0"),t.rect(
60,51,10,2,"#cfe8f0"),t.rect(74,55,4,2,"#cfe8f0"),t.rect(78,55,2,2,"#a8713f"))),p.rect(61,56,10,1,"#8a5230"),p.rect(65,51,1,5,"#5b3a24"),p.poly([[66,52],[69,55],[66,55]],"#fffbe6"),
p.art(53,56,[".o.","ooo","ooo","ooo","ooo"],{o:"#e07a5a"}),dim(p,.42),p.glow(56,92,60,14,"#6fd8ff",.22)}function brick(p){shell(p,"brick",{tile:78,wall:["#e2c69a",(q,k)=>{for(let i=0;i<
W/2;i++)q.rect(hash(i)*W,hash(i+100)*WALL,3+hash(i+7)*8,1,i%2?"#d6b684":"#eed6ae");let c=["#b4553a","#c4633f","#a84a34","#cf7450"];for(let r=k?14:Math.floor(T/6);r<14;r++)for(let i=-1;i<
W/11;i++){let x=i*11+r%2*5,y=r*6,edge2=W/2-58-r*3.4+hash(r)*7;if(x>edge2&&x<W/2+34+r*1.8+hash(r+9)*5)continue;let one=c[Math.floor(hash(r*7+i*3)*4)];q.rect(x-1,y-1,12,7,"#8f7a68"),
q.rect(x,y,10,5,one),q.rect(x,y,10,1,mix(one,"#ffd9b0",.35)),q.rect(x,y+4,10,1,mix(one,INK,.3))}}],skirt:"#9a6a48",floor:"#a8896a",stone:!0}),beam(p,"#8a5a3a"),p.part(t=>t.rect(46,
15,36,25,"#2f63a0"));for(let i=1;i<6;i++)p.rect(46+i*6,15,1,25,"#3f74b2");for(let j=1;j<4;j++)p.rect(46,15+j*6,36,1,"#3f74b2");p.line([[51,36],[51,25],[59,19],[67,25],[67,36],[51,36]],
"#e6f2ff"),p.line([[57,36],[57,30],[61,30],[61,36]],"#e6f2ff"),p.line([[71,22],[78,22]],"#e6f2ff"),p.line([[71,26],[76,26]],"#a8cbee"),p.line([[71,30],[78,30]],"#a8cbee");for(let[x,
y]of[[47,16],[80,16]])p.rect(x,y,1,1,"#ff8a5a");under(p,86,82,44),p.part(t=>{t.ell(108,62,20,23,"#b85c3e"),t.rect(88,62,41,20,"#b85c3e")});for(let y=40;y<82;y+=5)for(let x=86;x<130;x++)
((x-108)/20)**2+(Math.min(0,y-62)/23)**2<.96&&(p.put(x,y,"#7c3828"),p.put(x,y+1,"#d88058"),(x+y/5%2*5)%10===0&&p.rect(x,y,1,5,"#7c3828"));p.block(103,T+6,11,34-T,"#9a4a34");for(let y=36;y>
T+7;y-=4)p.rect(104,y,9,1,"#7c3828"),p.rect(y%8?107:110,y-3,1,3,"#7c3828");p.part(t=>{t.ell(108,68,11,10,"#22100f"),t.rect(97,68,23,13,"#22100f")},"#6a6070"),p.glow(108,80,17,20,"#\
ff7a2a",1),p.block(94,80,29,3,"#6a6070"),p.glow(108,84,54,34,"#ffa050",.42),board(p,48,56,32,"#8a5a3a");for(let[x,c,s]of[[53,"#c4643c",4],[63,"#e0a45a",3],[73,"#7f9a90",4]])p.part(
t=>{let[a,b,d]=tones(c);t.ell(x,51,s,4,b),t.rect(x-s+1,49,1,4,d),t.rect(x+s-1,50,1,3,a),t.rect(x-2,45,5,2,b),t.rect(x-2,45,5,1,d),t.rect(x-s+1,52,s*2-1,1,d)});under(p,5,84,32);for(let r=0;r<
5;r++)for(let i=0;i<4-(r>2?r-2:0);i++)p.block(6+i*8+r%2*3-(r%2?1:0),79-r*5,7,4,["#c4633f","#b4553a","#d57a55"][(r+i)%3]);p.part(t=>(t.poly([[28,57],[36,60],[29,62]],"#b8c2cc"),t.rect(
24,58,4,2,"#8a5a3a"))),lamp(p,64,5,"#4d6a72"),dim(p,.36)}function nimbo(p){shell(p,"nimbo",{tile:28,wall:["#574f96",q=>{for(let x=0;x<W;x+=13)q.rect(x,0,6,90,"#5c549d"),q.rect(x,0,
1,90,"#4f478c");for(let r=0;r<6;r++)for(let i=0;i<W/26;i++){q.art(i*26+r%2*13+16,7+r*14,[".s.","sls",".s."],{s:"#7a70bc",l:"#b4aae4"});let x=i*26+r%2*13,y=5+r*14;q.art(x,y,["...ww.\
...",".wwwwww..","wwwwwwwww",".ddddddd."],{w:"#665ea8",d:"#4c4486"})}}],skirt:"#3f3a72",floor:"#6a5f8a",stone:!0}),beam(p,"#3f3a72"),pane(p,48,15,38,33,"#d8d4f0",t=>{view(t,["#5a4a\
94","#a8608c","#e8886a","#fbc27c"]),t.ell(22,21,6,6,"#fff0b8");for(let i=0;i<8;i++){let h=5+hash(i+2)*9;t.rect(i*5,t.h-h,5,h,"#3f3266");for(let j=0;j<h-2;j+=3)hash(i*5+j)>.4&&t.rect(
i*5+1+j%2*2,t.h-h+1+j,1,1,"#ffd98a")}t.ell(8,7,5,2,"#d69ab0"),t.ell(12,6,4,2,"#e8b0bc")}),p.glow(67,34,48,44,"#ffb088",.34),under(p,4,82,36),rack(p,5,1),rack(p,23,40);for(let[a,c]of[
[0,"#ff8fb0"],[3,"#5bc8ff"],[6,"#ffd45e"]])p.line([[12+a,26],[12+a,18-a/3],[30+a/2,15+a/2],[32-a/3,26]],c);under(p,90,81,40),p.wood(93,64,4,18,"#7a5f8a"),p.wood(124,64,4,18,"#7a5f8\
a"),p.wood(89,60,42,4,"#9a7cab"),p.block(96,34,30,26,"#d8cfb8"),p.block(99,37,24,17,"#8f866f"),p.rect(100,38,22,15,"#132a4a"),p.art(104,41,[".w....w.",".w....w.","........","w.....\
.w",".wwwwww."],{w:"#9fe8ff"}),p.rect(118,56,4,2,"#6fe06a"),p.rect(99,56,9,2,"#a89d84");for(let j=0;j<15;j+=2)p.rect(100,38+j,22,1,"#ffffff14");p.glow(111,46,34,30,"#6fc0ff",.36),under(
p,46,83,12);for(let[x,c,l]of[[48,"#e8586a",-2],[51,"#5fc0a0",0],[55,"#f2b84a",2]])p.part(t=>{for(let j=0;j<17;j++)t.rect(x+l*(16-j)/8-(j<12?1:0),57+j,j<12?3:1,1,j%5?c:tones(c)[2])}),
p.line([[x+l*2,56],[x+l*2,53],[x+l*2+2,53]],"#8a5a3a");p.part(t=>(t.rect(45,70,13,13,"#b8784a"),t.rect(45,70,2,13,"#dca06a"),t.rect(56,70,2,13,"#7a4a2c"),t.rect(45,73,13,1,"#7a4a2c"))),
dim(p,.42)}function nook(p){shell(p,"nook",{tile:13,wall:["#c9c0aa",q=>{for(let x=4;x<W;x+=11)q.rect(x,0,1,52,"#b3a88f"),q.rect(x+1,0,1,52,"#ddd5c0");for(let r=0;r<4;r++)for(let i=0;i<
W/11;i++)q.art(i*11+7,r*13+6+i%2*6,[".r.","rrr","w.w","www"],{r:"#b0a084",w:"#d9d0ba"});q.rect(0,52,W,30,"#6d7f7a"),q.rect(0,52,W,2,"#93a69c"),q.rect(0,54,W,1,"#4b5b58");for(let x=2;x<
W;x+=22)q.rect(x,58,18,14,"#64756f"),q.rect(x,58,18,1,"#4b5b58"),q.rect(x,71,18,1,"#8b9d94")}],skirt:"#8b9d94",floor:"#9a7a5a"}),beam(p,"#6d5a48");let kin=[[47,13,"#d9785a","#f2e2b\
e"],[63,13,"#5f8fb0","#e8d0a8"],[79,13,"#6f9a5c","#f0dcc0"],[55,30,"#8a6aa0","#dfe6d0"],[71,30,"#d0a040","#f4e6d8"]];for(let[x,y,roof,wall2]of kin)frame(p,x,y,14,14,"#a8804e",t=>{t.
rect(0,0,10,10,"#a9cbd0"),t.rect(0,8,10,2,"#7fae72"),t.poly([[1,4],[5,1],[8,4]],roof),t.rect(2,4,6,5,wall2),t.rect(4,6,2,3,"#5b4030")});under(p,9,82,20),p.wood(12,24,14,58,"#7a4a2e"),
p.wood(9,20,20,5,"#8f5a38"),p.wood(9,76,20,6,"#8f5a38"),p.part(t=>t.ell(18.5,33,5.5,5.5,"#f8efd8")),p.line([[18,33],[18,30]],INK),p.line([[18,33],[21,34]],INK),p.rect(15,43,8,28,"#\
2a1a18"),p.rect(15,43,1,28,"#6a5148"),under(p,32,84,28),p.part(t=>{let[a,b,c]=tones("#b85a4a");t.rect(36,56,20,24,b),t.ell(46,57,10,5,b),t.rect(37,54,3,18,c),t.rect(53,57,3,22,a)}),
p.part(t=>(t.rect(32,68,6,14,"#c86a56"),t.rect(32,68,6,2,"#e08a70"),t.rect(54,68,6,14,"#a84f42"),t.rect(54,68,6,2,"#d07a64"))),p.part(t=>(t.rect(38,71,16,5,"#d67a64"),t.rect(38,71,
16,1,"#f0a088"),t.rect(38,76,16,6,"#94443a"))),p.part(t=>t.art(42,63,["yyyyyyy","yowowoy","ywowowy","yowowoy","yyyyyyy"],{y:"#e8c05a",o:"#c9902f",w:"#fff0c0"})),under(p,88,82,28),p.
wood(90,66,3,16,"#8a5c38"),p.wood(110,66,3,16,"#8a5c38"),p.wood(87,62,29,4,"#a87148"),p.block(90,41,23,21,"#53565e"),p.rect(92,43,19,14,"#0d1a14");for(let[y,w,c]of[[45,9,"#6fe08a"],
[47,13,"#4aa868"],[49,6,"#6fe08a"],[51,11,"#4aa868"],[53,4,"#6fe08a"]])p.rect(94,y,w,1,c);p.rect(99,53,2,1,"#d8ffe0"),p.rect(108,59,2,1,"#6fe08a"),p.glow(101,50,28,24,"#6fe08a",.32),
p.rect(125,38,2,42,"#3a3038"),p.rect(125,38,1,42,"#7a6a68"),p.block(120,80,12,3,"#4a3f46"),p.part(t=>{for(let j=0;j<12;j++){let half=4+j*.45;t.rect(126-half,26+j,half*2,1,"#f6dca0"),
t.rect(126-half,26+j,2,1,"#fff6d8"),t.rect(126+half-2,26+j,2,1,"#cfa765")}}),p.glow(126,40,46,46,"#ffd68a",.55),rug(p,72,56,"#5a7a86","#e8d6a8"),dim(p,.36)}var FANS=[[121,63],[121,
72]],BAND=["r..r..r.","rr.r.rr.",".y.w.y..","y.www.y.",".y.w.y..","rr.r.rr.","r..r..r."];function mop(p){shell(p,"mop",{tile:24,wall:["#e2bd92",(q,k)=>{for(let i=0;i<W*.8;i++){let x=hash(
i*3+1)*W,y=hash(i*7+5)*WALL;q.rect(x,y,2+hash(i)*4,1,i%3?"#d6ae82":"#eecda6")}if(!k){q.rect(0,53,W,27,"#b8623e"),q.rect(0,53,W,1,"#d8845a"),q.rect(0,41,W,11,"#f0dcb8"),q.rect(0,41,
W,1,"#a04a34"),q.rect(0,51,W,1,"#a04a34");for(let x=0;x<W;x+=8)q.art(x,43,BAND,{r:"#b84a3a",y:"#d8983a",w:"#4a7a8c"});for(let i=0;i<W*.4;i++)q.rect(hash(i*5+2)*W,55+hash(i*9)*20,2+
hash(i+3)*4,1,i%2?"#a85634":"#c8724c")}}],skirt:"#7a4630",floor:"#b08258"}),beam(p,"#6a4630"),under(p,4,83,36),p.wood(6,20,4,63,"#8f5f3c"),p.wood(33,20,4,63,"#8f5f3c"),p.part(t=>{t.
rect(10,28,23,44,"#e8d8b8");for(let x=11;x<33;x+=2)t.rect(x,28,1,22,"#a8906c");for(let y=50;y<72;y++)for(let x=10;x<33;x++){let off=y<57?Math.floor((57-y)/2)*2:0,k=(Math.abs((x+off)%
12-6)+(y%8<4?y%4:3-y%4))%6;t.put(x,y,y%8===0?"#8a3a2c":k<2?"#e0a040":k<4?"#c8583c":"#4a7a8c")}}),p.wood(3,23,37,5,"#a87148"),p.wood(3,72,37,5,"#a87148"),p.wood(12,47,19,2,"#d8b078"),
pane(p,53,12,30,25,"#8f5f3c",t=>{view(t,["#7cbbe6","#a0d0ec","#c4e2ee","#d8e8d8"]);for(let x=0;x<t.w;x++){let y=6+Math.abs(x-9)*.9,z=8+Math.abs(x-21)*.8,top=Math.min(y,z);t.rect(x,
top,1,t.h-top,"#7d86a8"),t.rect(x,top,1,Math.max(1,5-Math.abs((y<z?x-9:x-21)*.6)),"#ffffff"),t.rect(x,17+Math.sin(x/5),1,6,"#96a04a")}}),frame(p,41,14,10,13,"#c89a4c",t=>{t.rect(0,
0,t.w,t.h,"#8fb8b0"),t.rect(1,0,4,3,"#d8743c"),t.rect(2,3,2,3,"#d8743c"),t.rect(1,5,4,3,"#b8522c"),t.rect(1,5,3,1,"#fff0dc"),t.put(1,8,"#d8743c"),t.put(4,8,"#d8743c")}),p.line([[87,
16],[92,11],[97,16]],"#6a5040"),p.part(t=>(t.ell(92,22,6,7,"#a87a50"),t.ell(92,22,4.4,5.4,"#8a6040"),t.rect(88,22,9,1,"#a87a50"),t.rect(92,17,1,11,"#a87a50"))),under(p,42,84,38),p.
part(t=>{for(let y=72;y<84;y++)for(let x=42;x<79;x++){if(y<74+(hash(x*3)>.5?1:0)-(x<48?2:0))continue;let k=hash(Math.floor((x+y*2)/3)*5+y);t.put(x,y,k>.7?"#f0d078":k>.3?"#dcb458":"\
#b88a3c")}}),p.part(t=>{for(let y=71;y<83;y++)for(let x=55;x<74;x++)t.put(x,y,x<57?"#e8785a":x%5===0?"#e8b84a":y>80?"#983a30":y%4===3?"#4a7a8c":"#c04e3c");for(let x=55;x<74;x+=2)t.
put(x,83,"#f0dcb8")}),p.part(t=>(t.ell(48,71,6,3.4,"#f6ead2"),t.ell(47,70,4,1.6,"#ffffff"))),board(p,84,37,46,"#8f5f3c"),p.part(t=>{t.rect(87,30,7,7,"#8fc0c8"),t.rect(87,30,1,7,"#d\
8f0f0")});for(let[x,c,h]of[[88,"#e0584a",6],[90,"#f0c050",8],[92,"#4a9a6a",5]])p.rect(x,30-h,1,h,c);p.part(t=>{t.rect(99,28,9,5,"#d86a9a"),t.rect(99,28,9,1,"#ffa8c8"),t.rect(97,29,
2,3,"#5a4a58"),t.rect(104,33,3,4,"#a84a78")}),p.part(t=>{t.rect(118,33,2,4,"#a87148"),t.rect(116,36,6,1,"#a87148")}),p.part(t=>(t.ell(115,31,3,2.6,"#c8ecf4"),t.ell(122,31,3,2.6,"#c\
8ecf4"),t.rect(117,30,3,1,"#3a3440"))),p.put(114,30,"#ffffff"),p.put(121,30,"#ffffff"),under(p,81,84,32),p.wood(83,65,3,19,"#8a5c38"),p.wood(107,65,3,19,"#8a5c38"),p.wood(80,62,32,
4,"#b8804e"),p.block(94,59,6,3,"#4a4650"),p.block(86,43,22,16,"#5a5560"),p.rect(88,45,18,12,"#2a1820");for(let[y,w,c]of[[47,11,"#ffb070"],[49,7,"#e07a4a"],[51,13,"#ffb070"],[53,9,"\
#e07a4a"]])p.rect(90,y,w,1,c);p.glow(97,51,24,20,"#ff9a5a",.3),under(p,112,84,20),p.block(113,53,17,31,"#3c3a48"),p.rect(115,56,13,21,"#1a1a26");for(let[x,y]of FANS)p.ell(x,y,4,4,"\
#4a5a70"),p.ell(x,y,3,3,"#22283a"),p.put(x,y,"#c8f4ff");p.rect(115,79,8,1,"#1a1a26"),p.glow(121,67,20,24,"#5ac8ff",.4);for(let[x,c]of[[114,"#e8c04a"],[119,"#5a9ab0"],[124,"#d8604a"]])
p.part(t=>{t.rect(x,51,3,6,c),t.rect(x,56,4,2,c),t.rect(x,52,3,1,"#f8ecd4")});rug(p,68,54,"#a83e34","#f0c868"),dim(p,.36)}var cushion=(p,x,y,w,h,c)=>p.part(t=>{let[a,b,d]=tones(c);
t.ell(x,y-h/2,w/2,h/2,b),t.rect(x-w*.34,y-h*.62,w*.68,h*.4,b),t.rect(x-w*.3,y-h+1,w*.5,1,d),t.rect(x-w*.26,y-1,w*.6,1,a),t.put(x,y-h/2,a);for(let m of[-1,1])t.rect(x+m*(w/2)-(m>0?0:
1),y-h/2-1,1,2,"#ffd86a")}),NOODLES=[["#ff8fb0",[[57,19],[61,19],[63,27],[67,27]]],["#ffd45e",[[57,34],[61,34],[63,30],[67,30]]],["#6cc4f4",[[82,28],[86,28],[87,21],[91,21]]]];function noodle(p){
shell(p,"noodle",{tile:20,wall:["#c98f74",(q,k)=>{for(let r=0;r<4;r++)for(let x=0;x<W;x++){let y=r*20+9+Math.round(Math.sin(x/17+r*2)*2+Math.sin(x/7)*.8);q.rect(x,y,1,3,"#d8a184"),
q.put(x,y+3,"#a9715f")}for(let i=0;i<W*.7;i++)q.rect(hash(i*3+2)*W,hash(i*7+4)*WALL,1+hash(i)*3,1,i%3?"#b87f69":"#e4b496");if(!k){q.rect(0,64,W,16,"#a56c60");for(let x=0;x<W;x++)q.
rect(x,62+Math.round(Math.sin(x/11)*1.5),1,3,"#b67a68")}}],skirt:"#8c564e",floor:"#b57a62"}),beam(p,"#7a4a48");for(let x=-30;x<164;x++)p.put(x,11+Math.round(Math.abs(Math.sin((x+30)/
14))*5),"#4a2c3c");for(let i=0;i<14;i++){let x=-23+i*14,y=12+Math.round(Math.abs(Math.sin((x+30)/14))*5);p.rect(x-1,y,2,3,["#ffd86a","#ff9ab8","#8fd8ff","#b8f0a0"][i%4]),p.glow(x,y+
2,9,9,"#ffd890",.4)}night(p,25,31),p.wood(42,9,74,38,"#8a5a40"),p.rect(44,11,70,34,"#343045");for(let y=13;y<45;y+=4)for(let x=46;x<114;x+=4)p.put(x,y,"#454059");for(let[x,y,w,h,c]of[
[46,14,11,9,"#b85a8a"],[46,29,11,9,"#c8963c"],[68,23,14,12,"#5a6ac0"],[92,15,18,19,"#4a9a78"]])if(p.part(t=>(t.rect(x,y,w,h,"#5c5872"),t.rect(x,y,w,3,c)),"#1c1828"),w<18)for(let j=y+
5;j<y+h-1;j+=2)p.rect(x+2,j,w-5,1,"#827e9c");p.rect(94,20,14,12,"#2a3a6a"),p.art(95,23,["..f....f....",".fpf..fpf...",".ffffffff...",".ffffffffff.",".fkkffkkffff",".wwwwwwfffff",".\
.wwwwffffff"],{f:"#f0bf7c",p:"#f0a090",k:INK,w:"#fff4e0"});for(let[c,l]of NOODLES){p.line(l.map(([x,y])=>[x,y+1]),"#1c1828"),p.line(l,c);for(let[x,y]of[l[0],l[3]])p.rect(x-1,y-1,2,
2,c)}p.block(66,38,18,5,"#e0705a"),p.rect(70,40,10,1,"#fff0d8"),under(p,28,86,78);for(let[x,y,w,h,c]of[[41,76,24,14,"#2f8f98"],[62,71,26,15,"#e0705a"],[84,74,26,15,"#6f9a5c"],[52,81,
24,13,"#e8b84a"],[94,82,22,13,"#c86a94"],[36,86,20,11,"#8a6ad0"]])cushion(p,x,y,w,h,c);p.part(t=>{let cols=["#8264cf","#64b5f6","#8264cf","#ff7a7a","#ffd24a"];for(let x=44;x<99;x++){
let u=(x-44)/55,top=77-Math.sin(u*Math.PI)*6+Math.sin(x/5)*.8;for(let y=Math.round(top);y<87+Math.round(Math.sin(x/4)*.8);y++){let i=Math.floor((x-44)/11),j=Math.max(0,Math.floor((y-
top)/7)),c=cols[(i*2+j*3)%5];t.put(x,y,(x-44)%11===0||Math.floor(y-top)%7===6?mix(c,"#2a1c58",.4):y<top+1?mix(c,"#ffffff",.45):c)}}}),under(p,108,84,26),p.block(110,66,22,18,"#8a5a\
40"),p.rect(112,74,18,1,"#5c3a34"),p.block(111,47,20,16,"#e4d8c8"),p.rect(113,49,16,11,"#1c1830"),p.block(118,63,6,3,"#c4b4a4"),p.glow(121,55,26,22,"#a8c8ff",.35),p.part(t=>(t.rect(
114,41,14,2,"#e0483c"),t.rect(115,43,12,2,"#e0483c"),t.rect(117,45,8,1,"#a82c34"))),p.rect(115,42,12,1,"#fff0d8"),p.part(t=>(t.rect(115,39,12,2,"#ffdf9a"),t.line([[125,39],[130,33]],
"#a8703c")));for(let x=116;x<126;x+=2)p.put(x,39,"#e8b45e");p.block(3,52,18,11,"#3c3a48"),p.rect(5,54,14,7,"#1c1018"),p.art(8,55,[".r.rrr","rr...r",".r.rrr",".r.r..","rrrrrr"],{r:"\
#ff5a4a"}),p.glow(12,58,16,12,"#ff6a5a",.3),p.wood(-1,63,26,3,"#8a5a40"),rug(p,68,62,"#4a4690","#ffd890"),dim(p,.4)}function lump(p){shell(p,"lump",{tile:24,wall:["#7a2f42",q=>{for(let x=0;x<
W;x+=16)q.rect(x,0,8,90,"#823548"),q.rect(x,0,1,90,"#6a2638");for(let r=0;r<4;r++)for(let i=0;i<W/16;i++)q.art(i*16+2,4+r*24+i%2*12,[".gg.g","gggg.",".gg.g"],{g:"#b98a4a"})}],skirt:"\
#5a2a30",floor:"#8a5a44"}),beam(p,"#5a2f2c"),rug(p,67,74,"#3f5f86","#e8c05a"),frame(p,47,13,40,34,"#d8a540",t=>{view(t,["#46624e","#3f5a48","#385040"]),t.poly([[0,0],[9,0],[4,14],[
0,20]],"#a83248"),t.rect(5,23,26,6,"#b8344c"),t.rect(5,23,26,1,"#e8707c"),t.part(q=>(q.ell(20,18,11,6,"#ecc27e"),q.rect(14,21,14,3,"#d9a55e")),"#3a2430"),catHead(t,8,12),t.part(q=>q.
art(9,8,["y.y.y.y","yyryryy","yyyyyyy"],{y:"#ffd45e",r:"#e2495b"}),"#3a2430")}),p.rect(60,48,14,3,INK),p.rect(61,49,12,1,"#e8c05a"),under(p,4,84,30),p.wood(4,78,30,5,"#8a5a3a"),p.block(
13,34,10,44,"#d8b888");for(let y=36;y<78;y+=2)p.rect(14,y,8,1,"#b8945f");p.part(t=>(t.rect(5,29,27,5,"#6a8fb0"),t.rect(5,29,27,1,"#a8c8dc"))),p.line([[30,34],[31,42]],"#f0e8d8"),p.
part(t=>(t.rect(28,42,7,5,"#fff6dc"),t.rect(29,44,4,1,"#d6453d"))),under(p,36,84,18),p.wood(43,70,4,13,"#7a4a32"),p.wood(37,67,17,3,"#9a6242"),p.part(t=>{t.ell(45,59,7.5,7,"#8fd0e6"),
t.rect(40,51,11,2,"#d8f2fa")}),p.rect(39,56,13,1,"#d8f2fa"),p.rect(41,64,9,2,"#e0c08a"),p.put(40,60,"#ffffff"),p.part(t=>{t.ell(66,75,5,5,"#ffcf74"),t.rect(61,76,11,4,"#ffcf74")}),
p.rect(61,80,11,1,"#5a2a30"),p.part(t=>t.rect(73,72,4,8,"#8a5a3a")),p.put(74,76,"#ffe27a"),p.glow(66,79,18,14,"#ffb85a",.5),under(p,88,84,40),p.part(t=>{let[a,b,c]=tones("#c89a3e");
t.rect(94,48,28,32,b),t.ell(108,49,14,6,b),t.rect(95,47,3,22,c),t.rect(119,49,3,26,a);for(let[x,y]of[[102,52],[108,55],[114,52]])t.put(x,y,a)}),p.part(t=>(t.rect(88,64,8,18,"#d8ac5\
0"),t.rect(88,64,8,2,"#f4d080"),t.rect(120,64,8,18,"#a87c30"),t.rect(120,64,8,2,"#d8ac50"))),p.part(t=>(t.rect(96,69,24,6,"#e0b458"),t.rect(96,69,24,1,"#fbe0a0"),t.rect(96,75,24,6,
"#94702c")));for(let x of[89,91,93])p.rect(x,67,1,11-x%4,"#fff3dc");p.part(t=>(t.ell(90,82,3,2,"#fff3dc"),t.ell(86,83,2,1.4,"#ffffff")),"#8f7a50"),lamp(p,108,5,"#8a3a4c","#ffd08a"),
dim(p,.4)}var EXTRA={lump(p){under(p,-28,85,28),p.block(-26,64,24,20,"#c89a68"),p.rect(-16,65,4,18,"#e8c898"),p.block(-22,50,17,13,"#d8aa78"),p.rect(-15,51,3,11,"#f0d4a8"),p.part(t=>(t.
rect(-27,48,6,2,"#b88858"),t.rect(-6,48,6,2,"#e0b888"))),p.rect(142,T+5,2,50-T,"#e8c05a");for(let y=T+6;y<54;y+=4)p.rect(142,y,2,1,"#a87c30");p.part(t=>(t.ell(142.5,57,3,3,"#b8344c"),
t.rect(140,59,6,6,"#d8606a"))),under(p,146,85,18),p.part(t=>{let[a,b,d]=tones("#4f7a98");for(let j=0;j<26;j++){let half=3+5*Math.sin(j/26*3)+(j<3?1:0);t.rect(155-half,58+j,half*2,1,
b),t.rect(155-half,58+j,2,1,d),t.rect(155+half-2,58+j,2,1,a)}}),p.line([[153,62],[156,68],[154,73],[158,80]],"#e8c05a")},cobble(p){under(p,-27,88,26),p.part(t=>{for(let x of[-22,-7])
t.rect(x,84,2,5,"#2b2834");for(let j=0;j<15;j++){let h=11.5*Math.sqrt(1-((j-6)/10)**2);for(let i=-h;i<=h;i++)t.put(-14+i,71+j,i<-h*.5?"#6a6678":i<h*.3?"#494554":"#33303e")}t.rect(-26,
69,25,2,"#6a6678"),t.ell(-14,69,10,2,"#5fe06a"),t.rect(-20,68,6,1,"#c8ffb0")}),p.glow(-14,66,22,18,"#6aff7a",.45),p.part(t=>{for(let[x,y,l]of[[142,58,-1],[147,54,0],[152,59,1]])for(let j=0;j<
16;j++)t.rect(x-l*j/8,y+j,4,1,j<1?"#c4a870":j===7?"#d6453d":"#f0e2bc")}),barrel(p,149,86,22,19,"#7a4a30")},rollo(p){plant(p,149,86,"#5f9fc4","#3f9a5a",38,6),frame(p,139,20,18,22,"#\
8a5c38",t=>{t.rect(0,0,14,18,"#f4e8c8"),t.rect(7,8,1,10,"#4f9f4a"),t.rect(4,12,3,2,"#7fc45a");for(let[x,y]of[[7,3],[4,6],[10,6],[7,9]])t.ell(x,y,2,2,"#e86ab0");t.ell(7,6,1.4,1.4,"#\
ffd45e")}),under(p,-22,85,14),p.part(t=>{t.rect(-16,40,3,26,"#6b4228"),t.rect(-17,36,5,5,"#4a2c1c"),t.ell(-15,66,5,5,"#d8883c"),t.ell(-15,76,7,8,"#d8883c"),t.ell(-17,74,3,6,"#f0b05\
c"),t.ell(-15,71,2,2,"#33241c"),t.rect(-17,79,5,1,"#6b4228"),t.rect(-15,40,1,39,"#fff0cf")})},bruno(p){plant(p,-14,88,"#5a6f86","#5a9a4c",26,3),lantern2(p,148,12),under(p,139,86,20),
p.wood(139,74,20,3,"#8a5736"),p.wood(141,77,3,9,"#8a5736"),p.wood(154,77,3,9,"#8a5736"),p.part(t=>{t.rect(143,70,12,4,"#f4ead8"),t.rect(143,66,12,4,"#7fb4d0"),t.rect(143,66,12,1,"#\
b4dcec"),t.rect(143,70,12,1,"#ffffff")})},gus(p){under(p,-23,86,18),p.block(-20,83,12,3,"#4a4e5c"),p.block(-15,52,2,31,"#6a7080"),p.block(-20,24,12,29,"#3c4250");for(let[y,c,on]of[
[29,"#ff5a4a",0],[38,"#ffc93c",0],[47,"#5fe07a",1]])p.ell(-14.5,y,3.4,3.4,on?c:mix(c,"#20242e",.62)),on&&p.rect(-16,y-2,2,1,"#e0ffd8");p.glow(-14,47,16,16,"#5fe07a",.4),under(p,142,
86,14),p.part(t=>{t.rect(148,68,1,18,"#c8743c"),t.rect(152,68,1,18,"#c8743c"),t.ell(151,62,8,6,"#f07aa8"),t.ell(153,60,5,3,"#ffa8c8"),t.line([[144,61],[142,54],[146,48],[144,42]],"\
#f07aa8"),t.line([[145,61],[143,54],[147,48],[145,42]],"#ffa8c8"),t.rect(141,40,5,4,"#f07aa8"),t.rect(138,42,3,2,"#fff0e0"),t.rect(137,43,2,3,"#33242a")}),p.put(143,41,INK)},moby(p){
barrel(p,-15,86,22,27,"#a06c42"),p.part(t=>{for(let i=0;i<3;i++)t.art(-22+i*5,52+i%2*2,[".b.","bwb","bwb","bwb",".b.","b.b"],{b:"#8ab4d0",w:"#dcecf4"})}),p.part(t=>t.rect(136,24,24,
22,"#ecd8a4")),p.rect(136,24,24,1,"#fff2cc"),p.ell(143,32,4,3,"#a8b870"),p.ell(153,39,4,3,"#a8b870");for(let i=0;i<6;i++)p.put(144+i*1.6,34+i*.8+i%2,"#8a5a34");p.rect(152,38,1,3,"#\
d6453d"),p.rect(151,39,3,1,"#d6453d"),barrel(p,149,86,18,15,"#8a5a38"),p.block(145,58,9,11,"#c99b3e"),p.rect(147,60,5,7,"#fff0a8"),p.rect(149,55,1,3,INK),p.glow(149,63,26,24,"#ffc8\
60",.55)},brick(p){under(p,135,87,28);for(let[x,y,w]of[[136,77,25],[138,68,21]])p.part(t=>{t.rect(x,y,w,9,"#d8ccb4"),t.rect(x+1,y,w-2,2,"#f4ecd8"),t.rect(x,y+7,w,2,"#a89c88"),t.rect(
x+w/2-3,y+3,6,3,"#d0603c")});under(p,-26,86,24),p.part(t=>{for(let x of[-24,-13])t.rect(x,26,2,60,"#d8a464");for(let y=32;y<84;y+=9)t.rect(-22,y,9,2,"#b87c44")}),p.part(t=>{t.rect(
-4,38,2,34,"#a8713f"),t.rect(-6,35,6,3,"#6b4228"),t.rect(-7,71,8,10,"#a4b0bc"),t.rect(-6,81,6,3,"#a4b0bc"),t.rect(-7,71,2,10,"#e0e8f0")})},nimbo(p){under(p,-25,82,36),rack(p,-13,71),
under(p,137,85,24),p.block(140,70,18,14,"#4a5070"),p.rect(142,74,14,1,"#2c3048"),p.rect(142,78,14,1,"#2c3048"),p.rect(144,81,2,1,"#5df08a"),p.part(t=>{t.rect(142,50,14,19,"#8f9ad8"),
t.rect(142,50,2,19,"#d8e0ff"),t.rect(141,47,16,3,"#d8cfb8")}),p.ell(150,59,4,3,"#ffffff"),p.ell(147,60,2.4,2,"#ffffff"),p.rect(146,62,8,1,"#c8d0f4"),p.rect(150,64,1,2,"#ffe27a"),p.
rect(149,65,1,2,"#ffe27a"),p.glow(149,60,20,20,"#b8c8ff",.4)},mop(p){under(p,-28,85,27),p.part(t=>{for(let i=0;i<90;i++)for(let r of[10,9])t.put(-17+Math.cos(i/90*6.283)*r,61+Math.
sin(i/90*6.283)*r,r>9?"#c8905a":"#8f5f3c");for(let k=0;k<4;k++)t.line([[-17+Math.cos(k*Math.PI/4)*8,61+Math.sin(k*Math.PI/4)*8],[-17-Math.cos(k*Math.PI/4)*8,61-Math.sin(k*Math.PI/4)*
8]],"#a87148");t.ell(-17,61,1.6,1.6,"#e0b070")}),p.wood(-27,73,25,3,"#8f5f3c"),p.wood(-25,76,3,9,"#8f5f3c"),p.wood(-7,76,3,9,"#8f5f3c"),p.wood(-5,56,2,17,"#8f5f3c"),p.part(t=>(t.ell(
-4,54,3.4,4.4,"#f0b078"),t.ell(-5,52,1.8,2,"#ffd4a4"))),under(p,136,86,26),p.part(t=>{for(let[x,y,c]of[[142,69,"#d8743c"],[150,66,"#4a8a9c"],[156,70,"#e8c04a"],[148,72,"#c04e3c"]]){
let[a,b,d]=tones(c);t.ell(x,y,5,5,b);for(let i=-3;i<4;i+=2)t.line([[x+i-1,y-3],[x+i+1,y+3]],i<0?d:a)}}),p.part(t=>{let[a,b,d]=tones("#c89a5a");for(let j=0;j<13;j++)for(let i=-12+Math.
floor(j/5);i<12-Math.floor(j/5);i++)t.put(149+i,73+j,j<2?d:(Math.floor(i/3)+Math.floor(j/2))%2?b:a)})},noodle(p){under(p,-27,86,25),p.part(t=>{let[a,b,d]=tones("#d8a03c");for(let j=0;j<
46;j++)t.rect(-25,39+j,3,1,j%9===4?d:b);for(let i=0;i<20;i++)t.rect(-24+i,38+Math.round(Math.sin(i/4.2)*3.4),1,4,i%3?b:a);for(let j=0;j<40;j++)t.rect(-5-j*.42,42+j,4,1,j%2?b:a);t.rect(
-27,83,15,3,a),t.ell(-24,37,3,3,d)});for(let i=0;i<7;i++)p.rect(-20+i*2,43+Math.round(Math.sin((i*2+4)/4.2)*3.4),1,34-i*5,"#fff4d8");under(p,138,86,24),p.wood(139,34,22,52,"#8a5a40");
for(let r=0;r<4;r++){let y=37+r*12;p.rect(141,y,18,9,"#4a2c34"),p.rect(141,y+9,18,1,"#b8805a");for(let i=0;i<2;i++){let c=["#ff8fb0","#6cc4f4","#ffd45e","#8fd08a","#b89aff","#ff9a5\
a","#6cc4f4","#ff8fb0"][r*2+i],x=145.5+i*9;p.part(t=>(t.ell(x,y+5,3.6,3.4,c),t.ell(x,y+5,1.4,1.4,"#4a2c34"))),p.rect(x-2,y+2,3,1,mix(c,"#ffffff",.5))}}},nook(p){under(p,-21,85,14),
p.part(t=>{t.rect(-15,32,2,53,"#7a4a2e"),t.rect(-20,83,12,2,"#7a4a2e"),t.rect(-21,36,14,2,"#7a4a2e"),t.rect(-22,33,2,4,"#7a4a2e"),t.rect(-8,33,2,4,"#7a4a2e")}),p.part(t=>{for(let j=0;j<
27;j++)t.rect(-24-j*.12,39+j,8+j*.2,1,j%9===8?"#c8942c":"#e8b84a");t.rect(-23,39,2,26,"#ffd87c")}),p.part(t=>{t.ell(-8,33,5,3,"#5a7a86"),t.rect(-14,34,13,2,"#486470")}),shelves(p,139,
30,22,53,"#7a4a2e",[(x,y,w)=>books(p,x+1,y,w-1,5),(x,y,w)=>books(p,x+1,y,w-1,19),(x,y,w)=>books(p,x+1,y,w-1,43),(x,y,w)=>books(p,x+1,y,w-1,71)])},dunk(p){under(p,-26,86,28),p.part(
t=>{t.rect(-9,57,2,12,"#d8a83c"),t.rect(-13,56,6,2,"#f0cc70"),t.rect(-10,54,4,1,"#d8a83c")}),p.part(t=>t.art(-22,63,[".yy....","oyky...",".yyy..y",".yyyyyy","..yyyyy"],{y:"#ffd45e",
k:INK,o:"#f0862c"})),p.part(t=>{let[a,b,d]=tones("#e8eef0");t.rect(-27,68,30,2,"#ffffff");for(let j=0;j<12;j++){let in_=(j/11)**2*5;t.rect(-26+in_,70+j,28-in_*2,1,b),t.rect(-26+in_,
70+j,4,1,d),t.rect(-2-in_,70+j,4,1,mix(a,b,.4))}for(let x of[-21,-7])t.rect(x,82,4,4,"#d8a83c")}),p.rect(-26,68,28,1,"#8fd0ea"),under(p,137,86,24),p.part(t=>{t.rect(153,58,1,24,"#4\
a4e5c");for(let j=0;j<5;j++)t.rect(152-j*1.4,81+j,2,1,"#4a4e5c"),t.rect(153+j*1.4,81+j,2,1,"#4a4e5c");t.rect(146,46,15,12,"#6a7080")}),p.rect(147,45,13,11,"#fff8e8"),p.rect(153,45,
1,11,"#c8b898");for(let y of[47,50,53])p.rect(148,y,4,1,"#8a94a4"),p.rect(155,y,4,1,"#8a94a4");for(let[x,y]of[[149,48],[151,51],[156,48],[158,54]])p.rect(x,y,1,2,INK);p.part(t=>{t.
rect(141,57,2,12,"#4a2c1c"),t.rect(140,55,4,3,"#7a4a2e"),t.ell(141.5,71,4,3.6,"#c8703a"),t.rect(139,73,6,3,"#a8562a"),t.ell(141.5,79,5,4.6,"#c8703a"),t.rect(138,70,2,3,"#e89a5c"),t.
rect(137,78,2,3,"#e89a5c"),t.rect(141,58,1,21,"#fff0cf"),t.rect(140,79,4,2,"#4a2c1c")})}},ROOMS={cobble,rollo,bruno,gus,moby,brick,nimbo,nook,dunk,mop,lump,noodle},rooms=Object.fromEntries(
Object.entries(ROOMS).map(([id,draw])=>[id,(more,{up,down}={})=>{let p=sheet(more,up,down);return p.ox+=SIDE,draw(p),p.ox-=SIDE,p}]));var trips_exports={};__export(trips_exports,{aurora:()=>aurora,beach:()=>beach,cabin:()=>cabin,city:()=>city,desert:()=>desert,moon:()=>moon,woods:()=>woods});function city(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#12123a","#1a1a4c","#28245f","#3d2f74","#5b3a84","#83488c","#b45c8e","#e07c88"],84),stars(p,40,36,["#ffffff","#a8\
a4e6","#6a66b0"],12);let my=22+Math.round(T*.6);p.ell(120,my,14,14,"#c89adf28"),p.ell(120,my,8.3,8.3,"#fff0c0"),disc(p,119,my-1,6,"#fffbe2"),p.rect(121,my+2,2,2,"#ecd49a"),p.rect(116,
my-3,2,1,"#ecd49a");let row=(seed,base,lo,hi,w0,c,lit,n)=>{let x=-4,i=0;for(;x>L;)x-=Math.round(w0*(.7+hash(--i*3+seed)*.8));for(;x<R;){let w=Math.round(w0*(.7+hash(i*3+seed)*.8)),
h=Math.round(lo+hash(i*5+seed)*(hi-lo)),top=base-h;p.rect(x,top,w,h,c),p.rect(x,top,w,1,mix(c,"#ff9ab0",.3)),p.rect(x+w-1,top,1,h,mix(c,INK,.35)),p.rect(x,top,1,h,mix(c,"#c0a0ff",.18));
let k=hash(i*11+seed);if(k>.72)p.rect(x+w/2,top-9,1,9,c),p.put(x+w/2,top-10,"#ff5a6e");else if(k>.45)p.rect(x+2,top-3,w-6,3,c);else if(k>.25)for(let j=0;j<4;j++)p.rect(x+j*2,top-1-
j*2,w-j*4,2,c);for(let y=top+3;y<base;y+=n)for(let q=x+2;q<x+w-2;q+=3){let v=hash(q*1.3+y*7.7+seed);v>.55&&p.rect(q,y,n>4?2:1,n>4?3:2,v>.93?"#7fe0ff":v>.7?lit:mix(lit,c,.55))}x+=w,
i++}};row(4,84,26-T*.3,60-T*.75,12,"#4b3878","#d890a8",4),row(17,86,14-T*.12,42-T*.5,17,"#33285e","#ffc877",5),row(29,90,6,26-T*.12,22,"#221c46","#ffd98a",6),full(p,79,8,"#7a5468");
for(let r=0;r<2;r++)for(let x=r%2*6-Math.ceil(more/12)*12;x<R;x+=12)p.rect(x,80+r*4,1,3,"#4f3450");full(p,83,1,"#4f3450"),full(p,87,1,INK),full(p,75,4,"#a98a98"),full(p,75,1,"#dcbc\
c0"),full(p,78,1,"#6d5268"),full(p,74,1,INK),full(p,79,1,"#4a304a");for(let y=88;y<B;y++)for(let x=L;x<R;x++){let r=y<94?0:1,f=mod(x+r*9+200+Math.round((x-97)*(104-y)*.004),19);p.put(
x,y,f===0||y===94?"#342a4a":f===1||y===95?"#6e5f84":hash(x*3+y*17)>.94?"#4a3e60":"#56496f")}if(more>24){p.block(-60,50,36,37,"#8a6478");for(let y=54;y<86;y+=5)for(let x=-59+(y/5&1)*
5;x<-26;x+=10)p.rect(x,y,5,1,"#6d4c62");p.block(-62,46,40,4,"#a98a98"),p.block(-48,62,13,25,"#4a7a86"),p.rect(-46,65,9,8,"#ffd98a"),p.rect(-42,65,1,8,"#2f5662"),p.rect(-38,76,1,2,"\
#ffe27a"),p.block(-43,55,3,3,"#fff2c0"),p.glow(-42,60,22,22,"#ffc870",.6,7),p.block(214,52,1,35,"#5a5478"),p.block(256,52,1,35,"#5a5478");for(let x=215;x<256;x++)p.put(x,54+Math.sin(
(x-215)/41*Math.PI)*2,INK);for(let[x,w,h,c]of[[218,9,13,"#7fc8e8"],[230,7,10,"#ffd45e"],[240,12,15,"#f2e8f0"]])p.block(x,57,w,h,c),p.rect(x+w-3,59,1,h-3,mix(c,"#3d2f74",.35))}let tx=32;
for(let x of[tx-9,tx-1,tx+8])p.block(x,60,2,26,"#5a3f50");p.line([[tx-8,78],[tx+8,63]],"#3a2838"),p.line([[tx-8,63],[tx+8,78]],"#3a2838"),p.wood(tx-13,58,26,3,"#7a5040"),p.part(t=>{
for(let x=-11;x<12;x++){let v=x/11;t.rect(tx+x,38,1,20,x%4===0?"#6b4034":v<-.5?"#c08458":v<.3?"#a56a48":"#7c4c3c")}for(let y of[42,51])t.rect(tx-11,y,23,1,"#4a3040"),t.rect(tx-11,y-
1,23,1,"#d8a070");for(let j=0;j<8;j++)t.rect(tx-2-j*1.5,30+j,5+j*3,1,j<2?"#8a80a8":j%3?"#5c5480":"#75709c")});let nx=146;p.block(nx+3,66,2,20,"#4a4460"),p.block(nx+33,66,2,20,"#4a4\
460"),p.block(nx,41,38,26,"#241d40");let bowl=["....p...p...p.....","...p...p...p......","....p...p...p.....","..................","cccccccccccccccccc",".cyyyyyyyyyyyyyyc.",".c....\
..........c.","..c............c..","...c..........c...","....cccccccccc....",".....c......c.....",".....cccccccc....."];p.art(nx+10,47,bowl,{p:"#ff7ab8",c:"#6af0ff",y:"#ffe27a"}),p.
rect(nx+2,43,34,1,"#ff5aa0"),p.rect(nx+2,64,34,1,"#ff5aa0"),p.rect(nx+2,43,1,22,"#ff5aa0"),p.rect(nx+35,43,1,22,"#ff5aa0"),p.glow(nx+19,54,36,30,"#ff5aa8",.55,8);let last;for(let x=45;x<=
146;x++){let u=(x-45)/101,y=46+Math.sin(u*Math.PI)*15;last&&p.line([last,[x,y]],"#17131c"),last=[x,y]}for(let i=1;i<12;i++){let u=i/12,x=45+u*101,y=48+Math.sin(u*Math.PI)*15,c=["#f\
fd45e","#ff8a6a","#8af0c0","#ffd45e","#7fc8ff"][i%5];p.rect(x,y,2,3,c),p.put(x,y,"#ffffff"),p.glow(x,y+1,6,6,c,.55)}shadow(p,60,96,30),p.wood(46,88,26,8,"#8a5840"),crown(p,53,84,5,
"#3f8a62",3),crown(p,65,84,5,"#3f8a62",8);for(let[x,y,c]of[[50,81,"#ff8fb0"],[55,84,"#ffe27a"],[58,80,"#ffffff"],[63,83,"#ff8fb0"],[68,81,"#ffe27a"]])p.rect(x-1,y,3,1,c),p.rect(x,y-
1,1,3,c),p.put(x,y,"#c8742f");shadow(p,134,98,24),p.block(123,82,22,16,"#8f8ab0"),p.part(t=>t.ell(131,90,6,6,"#3a3558"));for(let[a,b]of[[-3,-2],[2,-3],[3,2],[-2,3]])p.rect(131+a-1,
90+b-1,3,2,"#6f6a98");return p.rect(140,85,3,1,"#4a4568"),p.rect(140,87,3,1,"#4a4568"),p.rect(140,89,3,1,"#4a4568"),p}function beach(more,{up,down}={}){let p=sheet(more,up,down);sky(
p,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","#def4f8"],60);let sy=24+Math.round(T*.5);p.ell(150,sy,12,12,"#fff8c838"),disc(p,150,sy,7,"#fff2a8"),disc(p,149,sy-1,5,"#fffbe0");
let cl=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];high(p,cl),puff(p,[[96,32,6],[105,28,8],[115,31,7],[87,35,4],[124,34,4]],cl,37),puff(p,[[172,45,4],[179,42,6],[187,45,5]],cl,48),puff(
p,[[60,47,3],[66,45,4],[73,47,3]],cl,49);for(let x=98;x<146;x++){let y=60-Math.max(0,Math.sin((x-98)/48*Math.PI))**.8*(9+rough(x,2,9)*7);for(let j=Math.round(y);j<60;j++)p.put(x,j,
j>57?"#f0dca0":th(x,j)<(x-98)/60?"#5cb87a":"#3f9a72")}for(let i=0;i<9;i++){let x=106+i*4+hash(i)*2,y=59-Math.sin((x-98)/48*Math.PI)*(4+hash(i+3)*6);p.rect(x,y,3,1,"#8ad88a"),p.rect(
x,y+1,4,1,"#2f7f64")}for(let y=60;y<86;y++)for(let x=L;x<R;x++){let v=(y-60)/24+(th(x,y)-.5)*.12,l=hash(Math.floor((x+y*9)/7)+y*19);p.put(x,y,y===60?"#1f74b8":l>.86?v>.55?"#c4f6ee":
"#7fd0ee":v<.2?"#2784c8":v<.45?"#2fa0d4":v<.7?"#45bfd6":"#74dcd4")}p.ox+=36,p.part(t=>{t.poly([[75,62],[90,62],[87,66],[78,66]],"#e8553f"),t.rect(82,44,1,18,"#7a4a34");for(let j=0;j<
15;j++)t.rect(84,45+j,1+j*.6,1,"#ffffff"),j>3&&t.rect(81-j*.42,45+j,j*.42,1,"#ffd9b8")}),p.rect(76,62,14,1,"#ffd0a8"),p.rect(78,64,10,1,"#b83c30");for(let j of[5,10])p.rect(84,45+j,
1+j*.6,1,"#c8dcec");p.rect(82,41,3,2,"#ffd45e"),p.rect(74,67,18,1,"#e8fbff"),p.ox-=36;let shore=x=>81+Math.sin(x/21)*2+rough(x,4,13)*3;for(let x=L;x<R;x++){let s=Math.round(shore(x));
p.rect(x,s-2,1,1,"#d8fbf4"),p.rect(x,s-1,1,2,"#ffffff"),p.rect(x,s+1,1,3,"#d3a868");for(let y=s+4;y<B;y++){let v=(y-s)/22+(th(x,y)-.5)*.2;p.put(x,y,v<.42?"#ecc684":v<.8?"#f6d898":"\
#fbe3aa"),hash(x*5.1+y*3.7)>.965&&p.put(x,y,"#d9ae6c")}}ripples(p,22,89,B-2,"#fff2c8","#dcb270",{seed:6});for(let i=0;i<across(7);i++){let x=along(hash(i+81)),y=90+hash(i+86)*11;p.
rect(x,y,3,1,i%2?"#ffc4b8":"#fff8ec"),p.put(x+1,y-1,i%2?"#ffe4dc":"#ffffff"),p.rect(x,y+1,3,1,"#c8965c")}pebbles(p,9,90,B-2,"#d0a878",{seed:14});let palm2=(x,y,tall,k,way)=>{let lean=j=>x+
way*13*(j/tall)**1.7;shadow(p,x,y,26*k),p.part(t=>{for(let j=0;j<tall;j++){let h=(3.6-j/tall*1.5)*k+Math.max(0,4-j)*.3;for(let i=-h;i<=h;i++)t.put(lean(j)+i,y-j,j%5===0?"#6e4630":i<
-h*.3?"#d8a468":i<h*.5?"#b07c4a":"#855637")}});let px=lean(tall-1),py=y-tall+1,leaf2=(dx,dy,bend,c)=>p.part(t=>{let[a,b,d,e]=tones(c),n=Math.round(34*k);for(let q=0;q<=n;q++){let u=q/
n,m=px+dx*k*u,v=py+(dy*u+bend*u*u)*k,h=Math.sin(Math.min(1,u*1.05)*Math.PI)**.7*5*k;t.rect(m,v-h*.35,1,h*.35+1,d),t.rect(m,v+1,1,h*(q%3===2?.35:.9),q%3?b:a),t.put(m,v,e)}},"#1d4038");
leaf2(-30,-7,24,"#3f9a58"),leaf2(31,-8,26,"#3f9a58"),leaf2(-22,-14,14,"#54b464"),leaf2(24,-15,15,"#54b464"),leaf2(-15,4,20,"#358a50"),leaf2(17,3,22,"#4aa860");for(let[i,j]of[[-3,3],
[3,4],[0,6]])p.part(t=>{t.ell(px+i*k,py+j*k,2.6*k,2.6*k,"#8a5634"),t.put(px+i*k-1,py+j*k-1,"#d8a070")})};if(more>24){palm2(-62,91,46-T*.3,.8,-1),palm2(268,91,50-T*.3,.8,1);for(let x of[
214,246])p.block(x,58,2,35,"#a87848");p.wood(213,74,36,18,"#c8925c",5),p.wood(210,72,42,3,"#e8b878"),p.part(t=>{let[a,b,d]=tones("#d8b060");for(let j=0;j<13;j++)for(let i=-9-j*1.1;i<=
9+j*1.1;i++)t.put(231+i,47+j,j>10&&Math.round(i)%3===0?a:hash(Math.round(i)*3+(j>>2))>.6?d:j%4===3?a:b)});for(let[x,c]of[[-22,"#ff7a5a"],[-12,"#4ac0c8"]])p.part(t=>{let[a,b,d]=tones(
c);for(let j=0;j<36;j++){let h=Math.sin((j+2)/40*Math.PI)**.6*4;for(let i=-h;i<=h;i++)t.put(x+i,59+j,Math.abs(i)<.6||j>14&&j<18?"#fff6e4":i<-h*.4?d:i>h*.5?a:b)}})}palm2(22,95,58-Math.
round(T*.42),1,1),shadow(p,160,98,44),p.part(t=>{t.poly([[136,95],[172,95],[178,101],[138,101]],"#4fb0d8");for(let i=0;i<5;i++)t.poly([[139+i*7,95],[142+i*7,95],[145+i*7.4,101],[142+
i*7.4,101]],"#ffffff")},"#1c4a68"),p.block(163,58,2,38,"#f4ead8"),p.part(t=>{for(let j=0;j<17;j++){let h=27*Math.sqrt(1-(1-(j+1)/17)**2);for(let i=-h;i<=h;i++){let k=Math.floor((i/
h+1)*3.5);t.put(164+i,49+j,k%2?i>h*.5?"#ecdcc8":"#fffaf0":i>h*.5?"#c8382f":i<-h*.55?"#ff8a6a":"#ec5342")}}for(let i=-27;i<27;i+=8)t.rect(164+i,66,7,2,"#d8453a")}),p.block(163,45,3,
3,"#ffd45e"),shadow(p,57,97,30);let S="#e2b468";p.block(45,88,24,9,S);for(let x of[43,65]){p.block(x,81,7,16,S);for(let i=0;i<3;i++)p.rect(x+i*3,79,1,2,INK);p.rect(x,80,2,1,tones(S)[3]),
p.rect(x+5,80,2,1,S)}p.block(53,77,9,12,S);for(let[x,y,w,h]of[[45,88,24,9],[43,81,7,16],[65,81,7,16],[53,77,9,12]])for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=hash((x+i)*3.1+(y+
j)*5.3);j%4===3||mod(x+i+(y+j>>2)*3,6)===0?p.put(x+i,y+j,i>w*.7?"#a87c40":"#c89850"):k>.9?p.put(x+i,y+j,"#ffe4a4"):i>w*.7&&p.put(x+i,y+j,"#cc9c54")}p.part(t=>t.rect(55,91,5,6,"#8a5\
c34")),p.rect(57,80,2,3,"#8a5c34"),p.rect(57,66,1,10,INK),p.part(t=>t.poly([[58,66],[65,68],[58,71]],"#ff6a5a"));for(let x of[49,63])p.put(x,92,"#ff9ab8");return p.part(t=>t.art(119,
96,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),p}function moon(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#07071c",
"#0a0a26","#0f0e31","#16143e"],84),stars(p,130,80,["#ffffff","#a8b0ee","#565aa0"],20);for(let i=0;i<across(420);i++){let x2=along(hash(i+5)),y=60-x2*.24+(hash(i+9)+hash(i+29)-1)*26;
y<80&&p.put(x2,y,i%5?"#2b2560":"#5a4a9a")}let er=23+Math.round(Math.min(9,-T*.13)),ex=78,ey=32+Math.round(T*.42);p.ell(ex,ey,er+6,er+6,"#3f78e01c"),p.ell(ex,ey,er+3,er+3,"#5fa0ff30"),
p.ell(ex,ey,er+1,er+1,"#9fd0ff50");for(let y=-er;y<=er;y++)for(let x2=-er;x2<=er;x2++){if(x2*x2+y*y>er*er+er*.4)continue;let z=Math.sqrt(Math.max(.04,1-(x2*x2+y*y)/(er*er+er))),u=(Math.
atan2(x2/er,z)*20+60)*1.1,w=Math.asin(Math.max(-1,Math.min(1,y/(er+.5))))*20+80,land2=field(u,w,5,15)*.72+field(u,w,9,6)*.28,cloud=field(u*.55+w*.2,w*1.5,21,8)*.7+field(u,w*2,33,4)*
.3,v=(x2*.8-y*.35)/er+(th(ex+x2,ey+y-T)-.5)*.12,c=land2>.56?land2>.72?"#d8bc7c":land2>.64?"#8cc068":"#56a862":land2>.52?"#5cb8e4":"#2c78d0";Math.abs(y)>er-3+field(u,0,3,5)*2&&(c="#\
f4fbff"),cloud>.6&&(c=cloud>.66?"#ffffff":mix(c,"#ffffff",.55)),p.put(ex+x2,ey+y,v<-.6?mix(c,"#080824",.86):v<-.36?mix(c,"#0a0a34",.62):v<-.14?mix(c,"#0a0a40",.3):v>.62?mix(c,"#d8f\
4ff",.3):c)}let hill2=(base,up2,seed,long,c)=>{for(let x2=L;x2<R;x2++){let y0=Math.round(base-rough(x2,seed,long)*up2),s=rough(x2+1,seed,long)-rough(x2-1,seed,long);for(let y=y0;y<
B;y++){let d=y-y0,q=x2+d*.7+rough(d,seed,9)*6,v=bump(q-1.4,seed+6,6)-bump(q+1.4,seed+6,6)+s*1.2+(th(x2,y)-.5)*.1;p.put(x2,y,d<1?mix(c,"#ffffff",.5):v>.2?mix(c,"#ffffff",.26):v<-.2?
mix(c,"#14143a",.3):d<4?mix(c,"#ffffff",.12):c)}}};hill2(82,24,5,44,"#5a5a86"),hill2(88,13,11,34,"#7c7ca6");for(let y=86;y<B;y++)for(let x2=L;x2<R;x2++){let v=(y-86)/18+(th(x2,y)-.5)*
.16+(rough(x2,6,40)-.5)*.3;y>86+rough(x2,9,20)*3&&p.put(x2,y,v<.32?"#c2c2de":v<.72?"#adadcd":"#9797bc"),y>90&&hash(x2*2.3+y*11)>.975&&p.put(x2,y,"#8080a8")}let crater=(x2,y,w,h)=>{
p.ell(x2,y+.8,w+1.4,h+.9,"#8a8ab2"),p.ell(x2,y,w+1,h+.6,"#e8e8f8");for(let j=-Math.ceil(h);j<=h;j++)for(let i=-Math.ceil(w);i<=w;i++){let far=(i/w)**2+(j/h)**2;if(far>1)continue;let v=-i/
w-j/h*.5+(th(x2+i,y+j)-.5)*.3;p.put(x2+i,y+j,far>.72&&j<0?"#54547e":v>.4?"#b4b4d4":v>-.2?"#8484ac":"#64648e")}};ripples(p,12,90,B-2,"#d0d0e8","#9696bc",{seed:8,long:7});for(let i=0;i<
across(11);i++)crater(along(hash(i+71)),90+hash(i+77)*12,1.6+hash(i)*2,.8+hash(i)*.6);pebbles(p,14,89,B-2,"#a4a4c6",{seed:5}),crater(74,98,11,3),crater(132,93,7,2),crater(20,97,10,
3),crater(116,101,6,1.6),crater(182,101,9,2.4);for(let[x2,y,w,h]of[[104,90,9,5],[112,91,5,3],[40,91,7,4],[186,91,12,8],[-20,92,16,9],[-7,93,8,4],[212,99,10,5]])stone(p,x2,y,w,h,"#9\
a9abc");if(more>24){shadow(p,-46,97,40),p.block(-60,83,29,4,"#d8d8ea"),p.block(-58,77,9,6,"#e8b23e"),p.block(-43,76,2,7,"#ec5f4e"),p.block(-43,81,7,2,"#ec5f4e"),p.block(-54,62,1,15,
"#c8c8de"),p.part(t=>{for(let j=0;j<4;j++)t.rect(-60+j,58+j,13-j*2,1,j?"#d8d8ea":"#ffffff")});for(let x2 of[-57,-34])p.part(t=>{t.ell(x2,92,5.4,5.4,"#6a6a90"),t.ell(x2,92,3.4,3.4,"\
#b8b8d4"),t.ell(x2,92,1,1,"#4a4a6c")});for(let x2=-68;x2>L;x2-=4)p.rect(x2,97,2,1,"#8080a8");crater(240,96,24,4)}let x=154;shadow(p,x,96,42);for(let s of[-1,1])p.line([[x+s*9,77],[
x+s*18,94]],"#e8b64a"),p.line([[x+s*9+1,77],[x+s*18+1,94]],"#8a5a24"),p.line([[x+s*8,85],[x+s*15,88]],"#8a5a24"),p.block(x+s*18-3,94,7,2,"#c8c8de");p.block(x-13,74,27,11,"#e8b23e");
for(let i=0;i<27;i++)for(let j=1;j<10;j++)hash(i*3+j*9)>.72&&p.put(x-13+i,74+j,i%2?"#fff0a0":"#b87a24");p.block(x-4,85,9,4,"#5a5a78"),p.block(x-1,75,3,19,"#c8c8de");for(let y=77;y<
94;y+=3)p.rect(x-1,y,3,1,"#5a5a78");p.part(t=>{t.poly([[x-9,73],[x-12,65],[x-8,56],[x+8,56],[x+12,65],[x+9,73]],"#d4d4e8"),t.poly([[x-9,73],[x-12,65],[x-8,56],[x-4,56],[x-6,73]],"#\
f6f6ff"),t.poly([[x+9,73],[x+12,65],[x+8,56],[x+6,56],[x+6,73]],"#9a9abc")});for(let[i,y0,y1]of[[-6,57,72],[6,57,72]])p.rect(x+i,y0,1,y1-y0,"#8c8cb0");p.rect(x-10,69,21,1,"#a8a8c8"),
p.rect(x-7,59,15,1,"#b8b8d4");for(let[i,y]of[[-9,66],[-9,63],[9,63],[9,66],[-4,71],[0,71],[4,71]])p.put(x+i,y,"#6a6a92");for(let i=-12;i<13;i+=4)p.rect(x+i,75,1,9,"#9c6420");for(let i=-11;i<
13;i+=4)p.rect(x+i,76,1,6,"#ffe894");p.part(t=>t.ell(x,64,5,5,"#ffd45e")),p.ell(x,64,3.4,3.4,"#4a9ad8"),p.rect(x-2,62,2,2,"#d8f4ff"),p.rect(x+5,45,1,11,"#c8c8de"),disc(p,x+5,44,1,"\
#ff5a6e"),p.rect(x-6,53,1,3,"#c8c8de"),p.part(t=>{t.rect(x-10,49,9,1,"#9a9abc"),t.rect(x-10,50,9,1,"#f0f0ff"),t.rect(x-8,51,5,1,"#c8c8de")}),p.glow(x+5,44,12,12,"#ff5a6e",.8),p.ox-=
23,shadow(p,44,97,10),p.block(43,66,1,31,"#e8e8f6"),p.part(t=>{for(let i=0;i<22;i++){let y=66+Math.round(Math.sin(i/3.4));t.rect(45+i,y,1,14,i%7===5?"#c8443c":"#ec5f4e")}}),p.art(51,
69,["..w..w..","..w..w..","w......w","w.wwww.w","..wwww..","..wwww.."],{w:"#ffffff"}),p.ox+=23;for(let i=0;i<6;i++)p.rect(80+i*8,96+i%2*2+i*.4,3,1,"#7a7aa4");return p}function desert(more,{
up,down}={}){let p=sheet(more,up,down),dusk=["#4a5cb0","#7a6cba","#ae7cb8","#de8ea0","#f8a884","#ffc884","#ffe29c"];sky(p,T<-20?["#28316f","#323e84","#3e4d9a",...dusk]:dusk,85),stars(
p,26,22,["#fff4e4","#c8b8f0","#8f8cd8"],5),high(p,["#ffc8b0","#e89cb0","#b480b8","#8a6cb4"]),disc(p,118,58,15,"#ffeaa8"),disc(p,118,58,12,"#fff8d8");for(let[x,y,w]of[[74,40,34],[30,
32,26],[130,34,38],[104,60,40]])p.rect(x,y,w,1,"#ffd8b0"),p.rect(x+5,y+1,w*.7,1,"#f0a0a0");let mesa=(x,w,top,c,seed)=>{top+=Math.round(T*(.1+w*.0045));let face=top+(82-top)*.56,[a,
,d,e]=tones(c);for(let y=top;y<84;y++){let steep=y<face,half=w/2+(steep?(y-top)*.07+(y>top+5?1:0):(face-top)*.07+2+(y-face)*.95);for(let i=Math.round(-half-rough(y,seed,5)*1.6);i<=
half+rough(y,seed+4,5)*1.6;i++){let u=i/half,band=bump(y+rough(x+i,seed,30)*3,seed,4),groove=hash(Math.floor((x+i+rough(y,seed+2,14)*2)/3)+seed),q=mix(c,band>.62?"#ffc090":band<.3?
"#7a3458":c,band>.62?.3:.24);y===top?q=mix(e,"#ffe8c0",.5):y<top+2?q=d:steep&&groove>.74?q=mix(q,a,.6):steep&&groove<.2?q=mix(q,d,.5):!steep&&hash(x+i*3.1+y*7)>.9&&(q=mix(q,a,.5));
let lit=x<118?u:-u;q=lit>.62?mix(q,"#ffd8a0",.34):lit<-.2?mix(q,"#4a2a5c",.36):q,p.put(x+i,y,q)}}};mesa(74,30,52,"#b8688a",3),mesa(166,38,42,"#c06a78",6),mesa(12,34,47,"#c06a78",9),
mesa(143,8,48,"#cc7468",5),more>20&&(mesa(R-12,30,50,"#b8688a",11),mesa(L+14,26,53,"#b8688a",13));let dune=(seed,base,up2,long,c)=>{let[a,b,d,e]=tones(c);for(let x=L;x<R;x++){let y0=Math.
round(base-bump(x,seed,long)*up2);for(let y=y0;y<B;y++){let q=x+(y-y0)*1.7,s=bump(q+2,seed,long)-bump(q-2,seed,long)+(th(x,y)-.5)*.02,w=mod(y+Math.sin(x/8+y/3)*1.6,5)<1;p.put(x,y,y===
y0?e:s>.012?w?b:mix(a,b,.55):w?mix(b,a,.25):y-y0<4?d:b)}}};dune(4,82,13,40,"#e0935c"),dune(9,90,10,52,"#eca864");for(let y=90;y<B;y++)for(let x=L;x<R;x++){let w=mod(y*1+Math.sin(x/
9+y/4)*1.8,4.5)<1;y>91+rough(x,2,30)*2&&p.put(x,y,w?"#e0a060":y<97?"#f6c47c":"#eeb46c"),y>93&&hash(x*3.7+y*9)>.985&&p.put(x,y,"#fff0c0")}let cactus=(x,y,h,arms2)=>{shadow(p,x+2,y+1,
20),p.part(t=>{let[a,b,d,e]=tones("#4f9a5a"),tube2=(cx,y0,y1,w)=>{for(let j=y1;j<=y0;j++){let r=j<y1+2?w-2+(j-y1):w;for(let i=-r;i<=r;i++)t.put(cx+i,j,i===r?e:i===r-1?d:(i+w)%2===0?
a:b)}};for(let[side,at,up2]of arms2){let ax=x+side*10;for(let i=0;i<=10;i++)t.rect(x+side*i,y-at,1,4,i%2?b:a);tube2(ax,y-at+3,y-at-up2,2)}tube2(x,y,y-h,4)}),p.part(t=>{t.rect(x-1,y-
h-2,3,2,"#ff7ab0"),t.put(x,y-h-2,"#ffe27a")})},grown=Math.round(-T*.3);cactus(28,97,46+grown,[[-1,22+(grown>>1),12+(grown>>2)],[1,28+(grown>>1),9+(grown>>2)]]),more>24&&(cactus(-44,
95,36+(grown>>1),[[1,16,9]]),cactus(238,96,42+(grown>>1),[[-1,18,10],[1,25,6]]),stone(p,-18,94,14,7,"#c0745c"),stone(p,262,99,20,11,"#b86c5c")),cactus(174,98,30,[[1,14,8]]);for(let[
x,y,r]of[[50,97,6],[152,96,5]])shadow(p,x,y+1,r*2+4),p.part(t=>{let[a,b,d,e]=tones("#6aa85a");for(let j=0;j<r*1.7;j++){let h=Math.sqrt(Math.max(0,1-((j-r*.85)/(r*.95))**2))*r;for(let i=-h;i<=
h;i++)t.put(x+i,y-j,Math.round(i)%3===0?a:i>h*.5?e:i>0?d:b)}}),p.rect(x-1,y-r*1.7,3,1,"#ffd45e");return stone(p,7,99,18,10,"#c0745c"),stone(p,188,100,18,9,"#b86c5c"),shadow(p,136,99,
18),p.part(t=>t.art(128,89,["h............h","hh..........hh",".hhwwwwwwwwhh.","...wwwwwwww...","...wkkwwkkw...","...wkkwwkkw...","....wwwwwws...","....wwwwss....",".....wkkw.....",
".....wwss....."],{h:"#fff0d8",w:"#fff8e8",s:"#dcc4a8",k:"#4a3040"})),p}function woods(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#141a4a","#1a2660","#223a78","#2a568c","\
#34789a","#4a9ca4"],88,T),stars(p,40,40,["#ffffff","#b0d4f4","#5a80b8"],44);let my=40+Math.round(T*.42);p.ell(104,my,15,15,"#c8f4ff30"),disc(p,104,my,11,"#dffaff"),disc(p,103,my-1,
9,"#f8ffff");for(let[x,y,r]of[[100,-4,2],[108,3,2],[105,-5,1],[99,4,1]])disc(p,x,my+y,r,"#c4e8f0");let wood2=(seed,gap,w,c,low)=>{for(let x=L-10-mod(L,gap);x<R+10;x+=gap*(.6+hash(x+
seed)*.8)){if(Math.abs(x-104)<low)continue;let k=w*(.7+hash(x*2+seed)*.6),lean=(hash(x*3+seed)-.5)*9;for(let y=T;y<92;y++){let m=x+Math.sin(y/17+x)*1.8+lean*(1-y/92),h=k+Math.max(0,
y-72)**1.6*.05;if(p.rect(m-h,y,h*2,1,c),p.put(m+(x<104?h:-h),y,mix(c,"#a8f4f0",.35)),w>2)for(let i=-Math.floor(h)+1;i<h-1;i++){let k2=hash(Math.round(i)*7+Math.floor((y+hash(i+x)*9)/
7)*3+x);k2>.78&&p.put(m+i,y,mix(c,k2>.9?"#7ad0e0":"#0c1c40",k2>.9?.22:.4))}}for(let[at,side]of[[22+hash(x)*12,1],[34+hash(x+1)*12,-1]])for(let i=0;i<(Math.abs(x+side*14-104)<20?0:13);i++)
p.rect(x+lean*(1-at/92)+side*(k+i),at-i*.7,1,Math.max(1,3-i*.2),c)}};wood2(3,16,1.5,"#2c6088",10),wood2(7,25,2.8,"#1f4470",21),full(p,T,14,"#1c4c74");for(let x=L-4;x<R+8;x+=9)crown(
p,x,T+5,8,"#1c4c74",x+9);for(let x=L-4;x<R+8;x+=8)crown(p,x,T+14+rough(x,5,20)*9+Math.abs(x-104)*-.02,8,"#24608a",x);for(let x=L-4;x<R+8;x+=10)Math.abs(x-104)>24&&crown(p,x,T+19+rough(
x,9,20)*14,8,"#2f8088",x+5);for(let x=L;x<R;x++){let top=Math.round(86+rough(x,7,18)*3);for(let y=top;y<B;y++){let v=(y-top)/17+(th(x,y)-.5)*.3;p.put(x,y,y===top?"#84ecc0":v<.3?"#3\
8967e":v<.65?"#2c7870":"#225c64"),hash(x*2.7+y*11)>.975&&p.rect(x,y-1,1,2,"#58c49c")}}tufts(p,44,89,B-1,["#1f5a5c","#38967e","#84ecc0"],{seed:4});for(let[x,y,w]of[[98,89,10],[86,92,
13],[106,95,15],[84,100,18],[118,101,14]])p.ell(x,y,w/2,1.6,"#6f8ab4"),p.rect(x-w/2+2,y-1,w-5,1,"#b4d4ec");let shroom=(x,y,h,w,c,home)=>{let[a,b,d,e]=tones(c);shadow(p,x,y+1,w*1.1);
let n=Math.round(w*.42),stem2=j=>(home?9:w*.13)+Math.max(0,5-j)*.6+(home?0:Math.max(0,j-h+7)*.3);p.part(t=>{for(let j=0;j<h;j++){let k=stem2(j);for(let i=-k;i<=k;i++){let fibre=hash(
Math.round(i)*7+Math.floor((j+hash(Math.round(i))*6)/6)+x);t.put(x+i,y-j,fibre>.76?i<0?"#dcc8c4":"#a490ac":i<-k*.4?"#fff6ea":i<k*.45?"#eedcd4":"#b8a4b8")}}for(let i=-stem2(0);i<=stem2(
0);i++)for(let j=0;j<1+hash(i*3+x)*3;j++)t.put(x+i,y-j,j?"#58c49c":"#38967e")}),!home&&h>16&&p.part(t=>{let k=stem2(h-8)+2;t.rect(x-k,y-h+8,k*2+1,2,"#f8ece0"),t.rect(x-k+1,y-h+10,k*
2-1,1,"#cdb8bc"),t.rect(x+k*.4,y-h+8,k*.6,2,"#d8c4c8")}),p.part(t=>{for(let j=0;j<n;j++){let k2=w/2*Math.sqrt(1-(1-(j+1)/n)**2);for(let i=-k2;i<=k2;i++){let v=-(i/(w/2))*.62-j/n*.8+
.42+(th(x+i,y+j)-.5)*.24+(hash((x+i)*1.9+j*4.7)-.5)*.16;t.put(x+i,y-h-n+j+3,v>.62?e:v>.2?d:v>-.42?b:a)}}let k=w/2-1;for(let i=-k;i<=k;i++)t.put(x+i,y-h+3,mix(a,INK,.3)),Math.abs(i)<
k-2&&t.put(x+i,y-h+4,mod(Math.round(i),3)?"#d8c0c8":"#8c7490"),Math.abs(i)<k-5&&t.put(x+i,y-h+5,mod(Math.round(i),3)?"#b8a0b4":"#74607c");let spots=[];for(let i=0;i<60&&spots.length<
w/4.5;i++){let u=(hash(i*2.7+x)-.5)*w*.84,v=2+hash(i*3+x+5)*(n-5),edge2=w/2*Math.sqrt(1-(1-(v+1)/n)**2),size=Math.min(2.6,(1-Math.abs(u)/(w/2))*w*.07+.5);Math.abs(u)>edge2-2-size||
v>n-2.5-size||spots.some(([a2,b2,r])=>Math.hypot(a2-u,(b2-v)*1.2)<r+size+2.4)||(spots.push([u,v,size]),t.ell(x+u,y-h-n+v+4,size+.5,size*.8+.4,a),t.ell(x+u,y-h-n+v+3,size+.5,size*.8+
.4,"#fff6ea"),size>1.2&&t.put(x+u+1,y-h-n+v+4,"#e0c8cc"))}}),p.glow(x,y-h+6,w*.7,18,mix(c,"#ffffff",.3),.4)};shroom(166,97,20,46,"#e0508a",!0),p.part(t=>{t.rect(161,85,7,13,"#8a543\
8"),t.rect(162,84,5,1,"#8a5438"),t.rect(161,85,2,13,"#c08050")}),p.put(166,91,"#ffe27a"),p.block(170,82,4,5,"#ffd874"),p.rect(170,82,4,2,"#fff4c0"),p.glow(171,85,20,16,"#ffc060",.55),
shroom(24,97,24,34,"#4ac0e8",!1),shroom(44,98,12,20,"#8a6af0",!1),shroom(8,99,10,16,"#b05ae8",!1),more>24&&(shroom(-46,96,34,40,"#f0904a",!1),shroom(-20,98,14,22,"#4ac0e8",!1),shroom(
224,97,28,32,"#8a6af0",!1),shroom(246,99,12,20,"#e0508a",!1));for(let[x,y]of[[140,97],[146,99],[57,100],[188,99]])p.part(t=>{t.rect(x,y-4,1,4,"#eedcd4"),t.rect(x-1,y-6,3,2,"#7af0d0")});
return p}var aurora=()=>27+Math.round(T*.42);function cabin(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#0c1238","#101a48","#162658","#1e3668","#2a4c7c","#3c688e"],78),stars(
p,90,60,["#ffffff","#b4c4f0","#5a70b0"],52);for(let[seed,base,tall,a,b]of[[3,aurora(),30-T*.4,"#4af0a0","#3a90d0"],[8,aurora()+11-T*.12,22-T*.2,"#7af0c0","#8a6ae8"]])for(let x=L;x<
R;x++){let y0=base+Math.sin(x/26+seed)*7+rough(x,seed,20)*7,k=tall*(.55+rough(x,seed+4,9)*.7);for(let j=0;j<k;j++){let u=j/k;p.put(x,y0-j,mix(a,b,u)+(u<.12?"b0":u<.35?"84":u<.65?"5\
2":"28"))}}let night3={c:"#5272a4",cool:"#101c4c",snow:"#d4ecf8",haze:["#5c88b0",66],to:90};mountains(p,{...night3,tops:chain(4,38-T*.22,52,.95),base:84,seed:4,cap:.55}),mountains(
p,{...night3,tops:chain(12,20,37,1),base:87,seed:9,c:"#5f80b0",cap:.6});let fir=(x,y,h)=>{p.rect(x-1,y-3,3,4,"#4a3440"),p.part(t=>{for(let j=0;j<h;j++){let u=j/h,v=j%6*.55+u*h*.26;
for(let i=-v;i<=v;i++)t.put(x+i,y-3-h+j,j%6<2||i<0&&j%6<3?i<v*.4?"#f4fbff":"#b0cce4":i<-v*.3?"#3a7a74":i<v*.4?"#2c6068":"#204858")}})};for(let x=L-mod(L,9);x<R;x+=7+hash(x+3)*6)(x<
70||x>112)&&fir(x,85,13+hash(x)*9);for(let x=L;x<R;x++){let top=Math.round(86-rough(x,7,40)*5);for(let y=top;y<B;y++){let v=(y-top)/20+(th(x,y)-.5)*.2+(rough(x,11,26)-.5)*.3;p.put(
x,y,y===top?"#ffffff":v<.3?"#dceefa":v<.7?"#c4dcf0":"#accae4"),hash(x*3.9+y*7)>.985&&p.put(x,y,"#ffffff")}}ripples(p,20,89,B-2,"#ffffff","#9cbcdc",{seed:5,long:11});for(let i=0;i<14;i++){
let x=68+i*5,y=97+Math.round(Math.sin(i/3)*1.4)+i%2*2;p.rect(x,y,2,1,"#8aaccf"),p.rect(x,y+1,2,1,"#f4fbff")}fir(12,97,40-Math.round(T*.45)),fir(32,95,26-Math.round(T*.2)),more>24&&
(fir(-42,97,44-Math.round(T*.45)),fir(-20,94,24),fir(222,96,36-Math.round(T*.4)),fir(246,98,46-Math.round(T*.4))),shadow(p,164,97,58),p.block(176,46,7,16,"#7a6a78"),p.part(t=>t.rect(
175,43,9,3,"#f4fbff"));for(let j=0;j<6;j++){p.part(t=>{t.rect(140,68+j*5,50,4,"#9a6440"),t.rect(140,68+j*5,50,1,"#cc925c"),t.rect(140,71+j*5,50,1,"#6c4434")});for(let x of[138,187])
p.part(t=>{t.rect(x,68+j*5,5,4,"#e0ac74"),t.rect(x+1,69+j*5,3,2,"#b87c4c")})}p.part(t=>{for(let j=0;j<17;j++)t.rect(156-j*1.35,52+j,17+j*2.7,1,j<13?j<2?"#ffffff":"#ecf6fd":"#b8d2e8");
for(let j=2;j<14;j++)for(let i=-10-j*1.35;i<10+j*1.35;i++){let v=field(i*.7+j,j*2.2,5,6)+i/40*.5+(th(i+80,j)-.5)*.16;v>.6?t.put(164+i,52+j,v>.8?"#b4cee6":"#d2e4f2"):v<.3&&t.put(164+
i,52+j,"#ffffff")}for(let i=0;i<60;i++)hash(i+4)>.45&&t.rect(134+i,69,1,1+hash(i)*3,"#d8eaf8")}),p.block(147,78,11,19,"#7a3c3c"),p.rect(148,79,1,17,"#b0605a"),p.rect(152,79,1,17,"#\
5c2c34"),p.put(156,88,"#ffe27a"),p.part(t=>t.ell(152,82,3,3,"#3f8a5a")),p.ell(152,82,1,1,"#7a3c3c"),p.rect(151,84,3,1,"#f04a4a"),p.block(166,77,14,10,"#ffcc6a"),p.rect(166,77,14,3,
"#fff0b4"),p.rect(172,77,2,10,"#7a4a34"),p.rect(166,81,14,1,"#7a4a34"),p.rect(165,88,16,2,"#ffffff"),p.glow(173,82,32,24,"#ffb450",.6),p.glow(170,98,34,6,"#ffb450",.5),shadow(p,54,
98,24),p.part(t=>{for(let[y,r]of[[91,7],[80,5.4],[71,4.4]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)i*i+j*j<=r*r+2&&t.put(54+i,y+j,i+j<-r*.3?"#ffffff":i+j<r*.6?"#e4f0fa":"#b4cce\
4");t.rect(49,66,11,1,"#3a3450"),t.rect(51,60,7,6,"#3a3450"),t.rect(51,64,7,1,"#e0483f"),t.rect(49,75,11,2,"#e0483f"),t.rect(57,77,2,5,"#e0483f")}),p.put(52,70,INK),p.put(56,70,INK),
p.rect(54,72,4,1,"#ff8a34");for(let y of[81,84,90])p.put(54,y,INK);return p.line([[49,80],[42,75]],"#6a4a40"),p.line([[59,80],[65,77]],"#6a4a40"),shadow(p,134,99,26),p.part(t=>{t.rect(
122,91,22,2,"#d8503f"),t.rect(122,91,22,1,"#ff8a70");for(let x of[126,138])t.rect(x,93,2,4,"#a86a44");t.rect(120,97,26,1,"#c8d4e4"),t.rect(119,94,1,3,"#c8d4e4"),t.rect(120,93,1,1,"\
#c8d4e4")}),p}var SPEED=6,SIDE2=60/2,water=(r,g,b)=>b>r+45,night2=(r,g,b)=>r+g+b<330,hot=(r,g,b)=>r>180&&b<175,twinkle=(p,f,n,top,c="#ffffff",seed=1)=>{for(let i=0;i<across(n);i++){let at=mod(f+
hash(i+seed)*40,40),x=along(hash(i*3+seed+200)),y=hash(i*7+seed+90)*top;if(!(at>7)&&(p.put(x,y,c),at>2&&at<5))for(let[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p.put(x+a,y+b,c+"80")}},glints=(p,f,n,[
cx,cy,rx,ry],c="#ffffff")=>{for(let i=0;i<n;i++){let round=Math.floor(f/9+hash(i)),at=mod(f/9+hash(i),1),a=hash(i*5+round*3)*6.283,k=Math.sqrt(hash(i*11+round))*.86,long=at<.25||at>
.75?2:4;p.rect(cx+Math.cos(a)*rx*k-long/2,cy+Math.sin(a)*ry*k,long,1,c)}},sea2=(p,f,n,from,to,c)=>{for(let i=0;i<across(n);i++){let round=Math.floor(f/11+hash(i)),at=mod(f/11+hash(
i),1),y=Math.floor(from+hash(i*7+round)*(to-from)),long=(at<.25||at>.75?2:5)+(y-from)*.1;p.rect(along(hash(i*13+round*5))+at*3,y,long,1,c)}},smoke=(p,f,x,y,c="#d8dcec",high2=20)=>{
for(let i=0;i<5;i++){let u=mod(f/26+i/5,1),r=1+u*2.6;p.ell(x+Math.sin(u*5+i)*1.6+u*5,y-u*high2,r,r,c+(u<.3?"b0":u<.6?"78":u<.85?"44":"20"))}},fumes=(p,f,x,y,high2,seed,c)=>{for(let j=0;j<
high2;j++){let u=j/high2,w=Math.sin(j/3-f/2+seed)*(.6+u*1.6);mod(j-f+seed*5,9)<6&&p.rect(x+w,y-j,u<.6?2:1,1,c+(u<.4?"90":u<.7?"60":"30"))}},flame=(p,f,x,y,n,gap,high2)=>{for(let i=0;i<
n;i++){let h=high2*(.55+hash(i+5+Math.floor(f+hash(i)*3)*7)*.55)*(1-Math.abs(i-(n-1)/2)/n*.9);for(let j=0;j<h;j++)p.rect(x+i*gap-(j<h/2?1:0)+Math.sin(j/2+i+f)*.8,y-j,j<h/2?3:2,1,j<
h*.3?"#fff0b0":j<h*.6?"#ffb43a":"#f0601c")}},sparks=(p,f,n,[x,y,w,h],cols)=>{for(let i=0;i<n;i++){let u=mod(f/(22+hash(i)*20)+hash(i+3),1);u<.9&&p.put(x+hash(i+7)*w+Math.sin(u*9+i)*
2.4,y-u*h,cols[Math.floor(u*cols.length)])}},fly=(p,f,x,y,c,light)=>{let open=f%2;p.art(x,y,open?["bb...bb","bcb.bcb",".bbkbb.","..bkb..",".bb.bb."]:[".......","..b.b..","..bkb..",
"..bkb..","...b..."],{b:c,c:light,k:INK})},gull=(p,f,i,y,c="#ffffff")=>{let long=R-L+30,x=R+10-mod(f*.7+i*71,long),up=mod(Math.floor(f/2)+i,6)<2;p.art(x,y+Math.sin(f/9+i)*2,up?["w.\
....w",".w...w.","..wgw.."]:[".......",".ww.ww.","w..g..w"],{w:c,g:"#8a98b0"})},leafDown=(p,f,i,[x,y,w,h],cols)=>{let t=f/(50+hash(i)*26)+hash(i+2),u=mod(t,1),m=x+hash(i*3+Math.floor(
t))*w+Math.sin(u*13+i)*5;u>.96||(p.rect(m,y+u*h,Math.sin(u*13+i)>0?2:1,1,cols[i%cols.length]),p.put(m,y+u*h+1,mix(cols[i%cols.length],INK,.3)))},bubbles=(p,f,i,x,y,high2)=>{let u=mod(
f/(34+hash(i)*20)+hash(i+5),1),r=hash(i+9)>.5?1:0,m=x+Math.sin(u*12+i)*2,q=y-u*high2;if(r)for(let[a,b]of[[1,0],[2,0],[0,1],[3,1],[0,2],[3,2],[1,3],[2,3]])p.put(m+a,q+b,"#c8f4ffb0");else
p.rect(m,q,1,1,"#e8fcffc0")},live={throne(p,f){candles().forEach(([x,y],i)=>{let k=hash(i*5+Math.floor(f/2+hash(i)*4)*3),lean=k>.74?1:k<.2?-1:0;p.rect(x-1,y-2,3,3,"#ffb04a"),p.rect(
x,y-3,1,4,"#fff0a8"),p.put(x+lean,y-4,"#ffb04a"),k>.5&&p.put(x+lean,y-5,"#ff7a3a90")});for(let i=0;i<14;i++){let u=mod(f/(90+hash(i)*60)+hash(i+7),1),y=34+u*52,x=82+hash(i*3+1)*32-
(y-34)*.3+Math.sin(f/9+i)*2;mod(f+i*7,16)<11&&p.put(x,y,u<.12||u>.88?"#fff4c870":"#fff8dcd0")}let[gx,gy]=[[THRONE-5,23],[THRONE+12,51],[THRONE-11,37],[THRONE+5,23]][Math.floor(f/17)%
4],s=mod(f,17);if(s<5&&(p.put(gx,gy,"#ffffff"),s>0&&s<4))for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p.put(gx+i,gy+j,"#fff4c8b0");let w=mod(f,150);if(w>96&&w<132&&w!==112&&w!==113){let look=w<
106?-1:w<120?0:1;for(let i of[-2,2])p.put(97-BAY+i+look,46,"#fff6d8")}let m=mod(f,210)-60;if(m>0&&m<96){let sits=m>=36&&m<58,x=Math.round(66+(m<36?m:sits?36:m-22)*.9),y=90;p.part(t=>sits?
t.art(x,y-4,["pp..","mmm.","mkmn",".mm.","mmm.","mmm."],{m:"#a49cb0",p:"#f0a8b0",k:INK,n:"#f0a8b0"}):t.art(x,y-1,["..pp.","mmmkn",mod(f,2)?"m..m.":".m.m."],{m:"#a49cb0",p:"#f0a8b0",
k:INK,n:"#f0a8b0"})),p.put(x-2,y+(mod(f,4)<2?0:1),"#f0a8b0"),p.put(x-3,y+1,"#f0a8b0")}},spring(p,f,below){within(p,below,water,()=>glints(p,f,9,[98,84,66,5],"#d4fbe4")),[[72,30,1],
[93,36,3],[113,26,0],[130,32,5]].forEach(([x,h,s])=>steam(p,x,82,h,s,"#fff4f0",f));for(let i=0;i<7;i++)leafDown(p,f,i,[4,28,80,66],["#ffc4d8","#ff9ec0","#ffe4ee"]);within(p,below,night2,
()=>twinkle(p,f,6,24,"#ffffff",4))},cave(p,f,below){lavafall(p,f+1);for(let i=0;i<across(16);i++){let y=78+Math.floor(hash(i+4)*8),x=L+mod(hash(i)*(R-L)+f*(.4+hash(i+2)*.4),R-L);within(
p,below,hot,()=>p.rect(x,y,3+hash(i+9)*5,1,i%3?"#ffe694":"#fff6c8"))}sparks(p,f,22,[74,82,104,62],["#fff0a8","#ffb04a","#ff8a3a","#d8502a"])},clouds(p,f,below){within(p,below,night2,
()=>twinkle(p,f,26,58,"#ffffff",8));let long=R-L+60,at=p.ox,y=Math.round(Math.sin(f/14)*1.4+T*.3)-4;p.ox+=Math.round(L-100+mod(f*.3+88-L,long)),p.part(t=>{t.ell(88,32+y,12,5,"#e870\
5a"),t.rect(77,30+y,23,1,"#ffb08a"),t.ell(86,30+y,8,2,"#ff9a7a"),t.rect(77,34+y,22,1,"#a8425a"),t.poly([[74,28+y],[79,31+y],[79,33+y],[74,36+y]],"#ffd45e")}),p.block(84,39+y,9,3,"#\
7a4a5a"),p.rect(86,40+y,1,1,"#ffe9a0"),p.rect(89,40+y,1,1,"#ffe9a0"),p.ox=at;let sent=mod(f,30);for(let k=0;k<2;k++){let r=sent-k*4+3;if(!(r<4||r>14))for(let i=-r;i<=r;i++)for(let j=-r;j<=
0;j++)i<=0&&Math.round(Math.hypot(i,j))===r&&Math.abs(i-j)<r*.75&&p.put(18+i,34+j,r<9?"#a8f0ff":"#a8f0ff90")}mod(f,12)<6?p.rect(37,25,3,3,"#7a2f4a"):p.ell(38,26,5,5,"#ff5a6e50")},rainforest(p,f,below){
waterfall(p,f,brink(),77),within(p,below,water,()=>glints(p,f,8,[150,87,40,3.4],"#e4fff4")),sparks(p,f,9,[126,86,32,12],["#ffffff","#e4faff","#b8e8f0"]),fly(p,f,100+Math.sin(f/17)*
26,50+Math.sin(f/7)*8,"#3f8af0","#a8dcff"),fly(p,f+1,50+Math.sin(f/23+2)*18,62+Math.sin(f/9+1)*7,"#ff9a3c","#ffe08a")},pond(p,f,below){within(p,below,water,()=>glints(p,f,10,[92,84,
50,5],"#f0fcff")),fly(p,f,74+Math.sin(f/19)*40,58+Math.sin(f/8)*7,"#ffffff","#ffe27a");let u=mod(f/40,1);if(u<.3){let r=1+u*22;for(let a=0;a<40;a++)p.put(100+Math.cos(a/6.366)*r,85+
Math.sin(a/6.366)*r*.32,"#d8f4ff90")}for(let i=0;i<3;i++)leafDown(p,f,i,[L,40,44-L,50],["#a4dc68","#74bc54"])},harbour(p,f,below){within(p,below,water,()=>sea2(p,f,18,66,82,"#c8ecf\
8"));for(let i=0;i<3;i++)gull(p,f,i,34+i*5);let on=mod(f,24)<9,{x,y}=lantern();p.rect(x-1,y-4,3,7,on?"#ffffff":"#ffd86a"),on&&p.ell(x,y-1,11,8,"#fff2b038")},site(p,f){let lift=Math.
round((1-Math.cos(f/22))*3),dx=Math.round(Math.sin(f/9)*1.4),x=88+dx,y=jib()+13+lift;p.block(85,jib()+5,7,2,"#5a5f74"),p.rect(88,jib()+8,1,y-jib()-8,INK),p.block(x-1,y-2,3,3,"#e8a1\
3c");for(let[from,to]of[[x-1,x-8],[x+1,x+8]])p.line([[from,y+2],[to,y+7]],INK);p.part(t=>bricks(t,x-9,y+8,19,8,"#d0603c",5)),p.wood(x-10,y+16,21,2,"#c89058"),drum(p,(s,u)=>{if(Math.
abs(u)>.94)return null;let a=mod(Math.asin(u)/6.283-f/26+s*.012,.25);return s>-3.4&&s<.6?Math.abs(s+1.4)<1||mod(a*24,1)>.5?null:"#c4c2cc":a<.022&&s>1&&s<11?"#a8501c":a>.022&&a<.04&&
s>1&&s<11?"#ffc888":null}),gull(p,f,1,24)},river(p,f,below){within(p,below,water,()=>sea2(p,f,12,66,84,"#dcecf0"));for(let i=0;i<across(5);i++){let long=R-L+60,x2=L-40+mod(f*.22+i*
47+hash(i)*30,long),y=63+hash(i+4)*9;p.ell(x2,y,17+hash(i+7)*9,1.6,"#fff4e02c"),p.ell(x2+6,y+1,10,1,"#fff4e03c")}let x=R+12-mod(f*.5,R-L+70);within(p,below,water,()=>{for(let i=0;i<
6;i++){let at=Math.round(x+(i?8+i*6:0)),y=75+(mod(Math.floor(f/3)+i,4)<2?0:1);i?p.art(at,y-2,[".yy.","oyyy",".yyy"],{y:i%2?"#ffd95e":"#f2c648",o:"#e8862c"}):p.art(at,y-5,[".bbb....\
...","obkb.......",".bbb.....b.","..bbdddbbb.","..bbbdddbb.","...bbbbbb.."],{b:"#a8794e",d:"#7d5638",k:INK,o:"#e8a02c"}),p.rect(at+(i?4:10),y+1,i?2:5,1,"#dcecf0")}})},pasture(p,f){
smoke(p,f,CHIMNEY[0],CHIMNEY[1]-1,"#f0ece8",24),flags.forEach(([x2,y2],i)=>{let k=Math.sin(f/2.4-i*.9),c=FLAGS[i%5];for(let j=0;j<4;j++)p.rect(x2-1+Math.round(j/3*k*1.4),y2+1+j,3-(j>
2),1,j?c:mix(c,"#ffffff",.35))});let a=f/26,x=92+Math.cos(a)*46,y=20+Math.sin(a)*7+T*.4,beat=mod(f,60)<6?mod(f,2)?1:-1:0;p.rect(x-1,y,3,1,"#2c2a3c");for(let s of[-1,1])for(let i=1;i<
6;i++)p.put(x+s*i,y-(i>3?1:0)-(i>1?beat:0),i>4?"#6a6880":"#2c2a3c");p.put(x-Math.sign(Math.sin(a))*2,y,"#f4f0e8"),fly(p,f,98+Math.sin(f/17)*26,76+Math.sin(f/7)*6,"#f4b04a","#e0704a")},
street(p,f,below){within(p,below,night2,()=>twinkle(p,f,18,40,"#ffffff",31)),smoke(p,f,24,32-floors(0),"#a8a4d0",18),smoke(p,f+9,76,37-floors(2),"#a8a4d0",16);for(let i=0;i<3;i++)p.
put(148+Math.sin(f/3+i*2)*(5+i*2),45+Math.cos(f/2.3+i*4)*(5+i),"#fff6d8")},sill(p,f){let[x,y]=POLE,u=mod(f,150),off=(u<30?1-u/30:u>110?(u-110)/40:0)**1.5;bird(p,x-7,y-5+(mod(f,11)<
3?1:0),"#5b8cd0","#ffd45e"),off<.98&&bird(p,x+3+off*60,y-5-off*46+(off?Math.sin(f)*1.4:mod(f,17)<2?1:0),"#c8503c","#f4d8c0");for(let i=0;i<across(12);i++){let at=mod(f/(70+hash(i)*
60)+hash(i+4),1);at>.12&&at<.88&&p.put(along(hash(i+9))+Math.sin(f/11+i)*5+at*12,50+hash(i+2)*34+at*10,"#fff6c8b0")}},meadow(p,f,below,{season="summer",dark=!1}={}){if(dark&&within(
p,below,night2,()=>twinkle(p,f,16,34,"#ffffff",61)),season==="winter")for(let i=0;i<across(30);i++){let u=mod(f/(44+hash(i)*40)+hash(i+5),1);p.rect(along(hash(i+8))+Math.sin(u*9+i)*
4,u*104,i%4?1:2,i%4?1:2,"#ffffffe0")}else if(season==="spring"||season==="autumn")for(let i=0;i<across(7);i++)leafDown(p,f,i,[L,40,R-L,56],season==="spring"?["#ffc4d8","#ffffff","#\
f7a0c0"]:["#e07b35","#c4532f","#f0b04a"]);else if(dark)for(let i=0;i<across(12);i++)Math.sin(f/5+i*1.7)<0||p.put(along(hash(i+3))+Math.sin(f/(13+i)+i)*8,66+hash(i+11)*32+Math.sin(f/
9+i*2)*4,"#f4ff9a");else fly(p,f,60+Math.sin(f/21)*30,66+Math.sin(f/8)*7,"#ff9a3c","#ffe08a"),fly(p,f+1,138+Math.sin(f/27+2)*20,62+Math.sin(f/9+1)*8,"#ffffff","#ffe27a")},beach(p,f,below){
within(p,below,water,()=>sea2(p,f,16,62,78,"#e8fffb"));let u=(1-Math.cos(f/9))/2;for(let x=L;x<R;x++){if(R>218&&(x>-76&&x<-52||x>-28&&x<-6||x>208&&x<253||x>258)||x>16&&x<31||x>41&&
x<75||x>160&&x<167)continue;let s=81+Math.sin(x/21)*2+Math.sin(x/7)*.8+u*5;p.rect(x,s,1,1,u>.12?"#ffffff":"#ffffff80"),u>.2&&p.rect(x,s-2,1,2,"#c4f4ee80")}for(let i=0;i<2;i++)gull(
p,f,i,33+i*9)},city(p,f,below){within(p,below,night2,()=>twinkle(p,f,14,34,"#ffffff",12));for(let k=0;k<3;k++)fumes(p,f,160+k*4,50,7,k,"#ff9ac8");for(let i=1;i<12;i++)mod(Math.floor(
f/4)+i,3)===0&&p.ell(45+i/12*101,49+Math.sin(i/12*Math.PI)*15,2.4,2.4,"#fff4c070");let x=L-10+mod(f*.5,R-L+60);p.put(x,27,mod(f,6)<3?"#ff5a6e":"#ffffff"),p.put(x-2,27,"#d8e0ff")},moon(p,f,below){
within(p,below,night2,()=>twinkle(p,f,28,60,"#ffffff",20)),mod(f,14)<7&&p.ell(159,44,3.4,3.4,"#ff5a6e60");let u=mod(f,90);if(u>40&&u<48)for(let i=0;i<9;i++)p.put(100+(u-40)*8-i,24+
(u-40)*2.4-i*.3,"#ffffff"+(i<3?"ff":i<6?"90":"40"))},seafloor(p,f){for(let i=0;i<13;i++){let x=R+40-mod(f*.9+70-hash(i+3)*46,R-L+90),y2=30+hash(i+30)*17+Math.sin(f/5+i)*1.2,tail=mod(
f+i,4)<2?1:0;p.rect(x,y2,4,2,i%3?"#a8ecf4":"#e0fcff"),p.put(x+4,y2+tail,"#6cc4e0"),p.put(x+5,y2-1+tail,"#6cc4e0"),p.put(x+5,y2+tail+1,"#6cc4e0"),p.put(x,y2,"#1c4680")}for(let[x,h,c]of[
[70,20,"#3f9a5c"],[74,13,"#5fb45a"],[134,24,"#3f9a5c"],[130,15,"#5fb45a"],[139,17,"#2f8a58"]])for(let j=0;j<h;j++){let m=x+Math.sin(j/4-f/5+x)*(j/h)*2.6;p.rect(m,96-j,2,1,c),j%4===
1&&p.rect(m+(j%8<4?2:-2),96-j,2,1,mix(c,"#e8ffb0",.3))}let b=Math.round(Math.sin(f/7)*1.4);p.part(t=>t.art(57+Math.round(Math.sin(f/13)*3),82+b,["..oowo..o",".oowwoooo","okowwowoo",
".oowwoooo","..oowo..o"],{o:"#ff8a34",w:"#ffffff",k:INK}));let at=p.ox,y=Math.round(Math.sin(f/12)*2),down=Math.sin(f/5)*4;p.ox+=Math.round(L-80+mod(f*.35+80-L,R-L+60)),p.part(t=>{
t.poly([[62,47+y],[67,51+y+down*.8],[63,50+y+down*.7],[58,48+y]],"#a4c878"),t.poly([[50,46+y],[45,51+y-down*.4],[48,47+y]],"#a4c878"),t.ell(58,44+y,9,5.4,"#4f9a5c");for(let j=-5;j<=
5;j++)for(let i=-9;i<=9;i++)(i/9)**2+(j/5.4)**2<.9&&(mod(i+j,6)===0||mod(i-j,6)===0)&&t.put(58+i,44+y+j,"#2f6a4c");t.rect(53,40+y,7,1,"#9adc8a"),t.ell(69,42+y,3.2,2.6,"#b8d884"),t.
put(70,41+y,INK)}),p.ox=at;for(let i=0;i<8;i++)bubbles(p,f,i,[22,30,41,155,164,118,86,176][i],84,84)},dunes(p,f,below){within(p,below,night2,()=>{twinkle(p,f,26,50,"#ffffff",31);let k=mod(
f,97);if(k<7)for(let i=0;i<9;i++)p.put(58-k*6+i,14+k*2.4-i*.4,i<2?"#ffffff":i<5?"#c8ccff":"#8f94e0")}),glints(p,f,7,[POOL[0],POOL[1],POOL[2]-4,POOL[3]-1],"#c8c4f8"),WIRES.forEach(([
c,pts],i)=>{let l=along3(pts),at=Math.floor(mod(f*2.2+i*23,l.length+26));for(let j=0;j<4;j++){let q=l[at-j];q&&p.rect(q[0],q[1],1,j<2?2:1,j<1?"#ffffff":mix(c,"#ffffff",.6-j*.15))}}),
hash(Math.floor(f/3))>.4&&p.ell(161,90,5,5,"#ffc87a60");for(let i=0;i<across(5);i++){let on=Math.sin(f/5+i*1.9);on>0&&p.put(POOL[0]-30+hash(i+2)*60+Math.sin(f/13+i)*6,72+hash(i+9)*
14+Math.sin(f/8+i*2)*3,on>.5?"#fbffc8":"#c8e870")}},desert(p,f){let long=R-L+120,x=R+20-mod(f*1.5+60,long),y=92-Math.abs(Math.sin(f/5))*6,turn=f/4;p.rect(x-5,99,10,1,"#8a523060");for(let k=0;k<
3;k++)for(let a=0;a<26;a++){let q=a/26*6.283,r=3+k*1.6+Math.sin(q*3+k*2)*1.4;p.put(x+Math.cos(q+turn)*r,y+Math.sin(q+turn)*r,["#7a4a2c","#b07c48","#d8a868"][(a+k)%3])}for(let i=0;i<
across(9);i++)p.rect(R-mod(f*(1.4+hash(i))+hash(i+4)*(R-L),R-L),84+hash(i+8)*18,4+hash(i)*4,1,"#ffe8b880");p.art(74+Math.cos(f/16)*18,31+Math.sin(f/16)*4,["kk...kk","..kkk.."],{k:"\
#4a3458"})},woods(p,f,below){within(p,below,night2,()=>twinkle(p,f,8,30,"#ffffff",44));for(let i=0;i<across(20);i++){let x=along(hash(i+3))+Math.sin(f/(13+i)+i)*9,y=48+hash(i+11)*46+
Math.sin(f/(9+i%5)+i*2)*5,on=Math.sin(f/5+i*1.7);on<-.4||(on>.3&&p.ell(x,y,2,2,"#e8ff9040"),p.put(x,y,on>.3?"#fbffc8":"#c8e870"))}sparks(p,f,8,[10,70,30,30],["#c8f4ff","#8ad8f8","#\
5aa8e0"]),sparks(p,f+11,8,[148,78,36,34],["#ffe0f0","#ff9ac8","#c85a98"])},cabin(p,f,below){within(p,below,night2,()=>twinkle(p,f,24,46,"#ffffff",52)),smoke(p,f,180,41,"#c8d4e8",26);
for(let i=0;i<across(8);i++){let x=L+mod(hash(i)*(R-L)+f*(.3+hash(i+1)*.5),R-L);if(!(Math.sin(f/11+i*2)<0))for(let k=0;k<6;k++){let long=(k<1||k>4?11:k===2?23:17)-T*.2;for(let j=0;j<
long;j++)p.put(x+k,aurora()+Math.sin((x+k)/26+3)*7-j,"#b8ffdc"+(j<long*.3?"34":j<long*.7?"22":"12"))}}for(let i=0;i<across(34);i++){let u=mod(f/(40+hash(i)*40)+hash(i+5),1);p.rect(
along(hash(i+8))+Math.sin(u*9+i)*4,u*104,i%4?1:2,i%4?1:2,"#ffffffd0")}}},inside={cobble(p,f){flame(p,f,97,78,9,2.3,15),p.wood(96,76,20,4,"#5a3420"),sparks(p,f,5,[98,70,16,12],["#ff\
f0a8","#ffb04a","#ff6a2a"]);for(let i=0;i<4;i++){let u=mod(f/16+i/4,1);p.rect(-21+i*4,67-u*12,u<.5?2:1,u<.5?2:1,u<.6?"#9affa0":"#6ae07a80")}if(mod(f,5)<2)for(let[x,y]of[[89,30],[94,
33]])p.put(x,y-1,"#fff6c8")},rollo(p,f){let at=mod(f,16);at<9&&p.rect(103+at,at<5?38:43,2,1,"#ffffff"),mod(f,8)<4&&p.rect(119,48,3,1,"#ffffff");let y=mod(f/5,26);y<8&&p.ell(56+y*3,
24,2,1,"#ffffffc0");for(let i=0;i<2;i++)leafDown(p,f,i,[20,18,100,70],["#7cc45a","#5aa848"])},bruno(p,f){for(let i=0;i<4;i++){let u=mod(f/(30+i*7)+i/4,1);p.rect(80-u*17+.5,19+u*28+
Math.sin(u*9+i)*2,1,1,"#ffc0d0")}for(let i=0;i<3;i++)fumes(p,f,145+i*3,64,13,i,"#ffffff")},gus(p,f){let s=mod(f,60),on=s<26?2:s<32?1:0;[[29,"#ff5a4a"],[38,"#ffc93c"],[47,"#5fe07a"]].
forEach(([y,c],i)=>{p.ell(-14.5,y,3.4,3.4,i===on?c:mix(c,"#20242e",.62)),i===on&&p.rect(-16,y-2,2,1,"#ffffff")})},moby(p,f){for(let[cx,c,s]of[[38,"#ffb23e",0],[74,"#ff8fa0",9]]){let u=Math.
sin(f/9+s),left=Math.cos(f/9+s)<0;p.art(cx-2+u*4,33+Math.sin(f/5+s)*1.5,left?[".ff.f","fkfff",".ff.f"]:["f.ff.","fffkf","f.ff."],{f:c,k:INK});for(let i=0;i<2;i++)p.put(cx+5-i*9+Math.
sin(f/4+i),40-mod(f/3+i*6+s,13),"#d8f6ff")}mod(f,20)<3&&p.rect(27-mod(f,20)*5,60+mod(f,2),1,1,"#ffffff")},dunk(p,f){let u=mod(f,14);u<5?p.rect(-9,61+u*1.6,1,2,"#b8e4f4"):u<8&&p.rect(
-10-(u-5),69,3+(u-5)*2,1,"#eafaff");for(let i=0;i<2;i++)fumes(p,f,98+i*2,56,9,i,"#ffffff");let x=mod(f/3,90);x<26&&p.art(53+x,36,["...gg","...gg","bbbb.",".bbb."],{g:"#2f8a5c",b:"#\
a07a58"})},brick(p,f){flame(p,f,100,79,7,2.5,11),sparks(p,f,4,[99,74,16,10],["#fff0a8","#ffb04a","#ff6a2a"])},nimbo(p,f){for(let[x,seed]of[[5,1],[23,40],[-13,71]])for(let r=0;r<8;r++)
for(let i=0;i<2;i++)hash(seed+r*3+i+Math.floor(f/2+hash(r+i))*17)>.55&&p.rect(x+10+i*2,29+r*6.4+2,1,1,"#1c2032");mod(f,34)<2&&p.rect(104,41,8,2,"#132a4a"),mod(f,40)<3&&(p.rect(149,
63,1,2,"#ffffff"),p.rect(148,65,1,2,"#ffffff"))},mop(p,f){let spin=mod(f,4);for(let[cx,cy]of FANS)for(let k=0;k<4;k++){let a=(k+spin/4)*Math.PI/2;p.put(cx+Math.round(Math.cos(a)*2),
cy+Math.round(Math.sin(a)*2),"#8fe8ff"),p.put(cx+Math.round(Math.cos(a)),cy+Math.round(Math.sin(a)),"#4a9ab8")}for(let i=0;i<3;i++)hash(i+Math.floor(f/3)*5)>.4&&p.rect(116+i*2,79,1,
1,"#ffd45e");mod(f,6)<3&&p.rect(90,55,2,1,"#fff0d0");for(let[x,k]of[[116,0],[121,5],[126,2]]){let u=mod(f+k*2,14);u<9&&p.rect(x+(mod(f+k,6)<3?0:1),48-u,1,2,"#ffffff70")}},lump(p,f){
let u=Math.sin(f/10),left=Math.cos(f/10)<0;p.art(41+u*3,58+Math.round(Math.sin(f/6)),left?[".ff.f","fkfff",".ff.f"]:["f.ff.","fffkf","f.ff."],{f:"#ff9a3c",k:INK}),p.put(46,62-mod(f/
3,8),"#d8f6ff");let n=mod(f,90);n>50&&n<74&&p.art(64,73,["g.g","ggg","kgk"],{g:"#b9aec6",k:INK})},noodle(p,f){let n=Math.floor(f/2)%30;NOODLES.forEach(([,l],i)=>{let at=n-(i<2?2:13);
if(at<0||at>8)return;let u=at/8*3,k=Math.min(2,Math.floor(u)),[x,y]=[0,1].map(q=>l[k][q]+(l[k+1][q]-l[k][q])*(u-k));p.rect(x-.5,y-.5,2,2,"#ffffff")});let done=mod(f,60)/60;for(let y=0;y<
5;y++)for(let x=0;x<8;x++){let clear=hash(x*5+y*11)<done*1.25,sun=Math.hypot(x-5,y-1.5)<1.3;p.rect(113+x*2,49+y*2,2,2,clear?sun?"#fff0c0":y>2?"#e0a080":"#6a5ab0":["#64b5f6","#ff7a7\
a","#ffd24a","#7fcf8d","#b39ddb","#5b5678"][Math.floor(hash(x+y*9+Math.floor(f/2)*3)*6)])}for(let i=0;i<2;i++)fumes(p,f,118+i*5,37,9,i,"#ffffff");hash(Math.floor(f/2))>.7&&p.rect(4,
15,2,3,"#7a5a4a")},nook(p,f){let x=18+Math.round(Math.sin(f/3)*2);p.line([[18,43],[x,60]],"#c99b3e"),p.part(t=>t.ell(x+.5,63,2.5,2.5,"#ffd45e"),"#6b4a18"),mod(f,6)<3&&p.rect(99,53,
2,1,"#0d1a14")}};for(let[id,draw]of Object.entries(inside))live["room:"+id]=(p,f,below)=>{p.ox+=SIDE2,draw(p,f,below),p.ox-=SIDE2};var LAND={spring:{far:"#a4cfd0",near:"#8fd08c",leaf:"#f2a4c0",top:"#93d66c",dots:["#ffffff","#fff3a8","#ffb0cc"]},summer:{far:"#93c8d0",near:"#74c27c",leaf:"#4aa45c",top:"#8ed262",
dots:["#ffe06b","#ffffff","#ff8a7a"]},autumn:{far:"#cdb3a6",near:"#d9a35d",leaf:"#e07b35",top:"#e0b863",dots:["#c4532f","#e8902f","#a8432c"]},winter:{far:"#9dc1e2",near:"#b4d2e6",leaf:"\
#3a8274",top:"#f2f9ff",dots:["#ffffff","#b3cfe8","#ffffff"]}},NIGHT="#1c1e52";function meadow(more,{season="summer",dark=!1,up,down}={}){let p=sheet(more,up,down),at=(c,t=.6)=>dark?
mix(c,NIGHT,t):c,land2=LAND[season],snow=season==="winter";sky(p,dark?["#101238","#181a48","#242760","#353a78","#4b5090"]:snow?["#8fbde6","#a8cfee","#c2dff4","#dcedf8","#eff6fa"]:[
"#5fb0ec","#7fc2f1","#a2d4f5","#c6e6f9","#e4f3f8"],76);let sun=30+Math.round(T*.45);if(dark){stars(p,60,56,["#ffffff","#a9adea","#6d71b8"],61);for(let y=-7;y<=7;y++)for(let x=-7;x<=
7;x++)x*x+y*y<=54&&(x-4)**2+(y+3)**2>38&&p.put(132+x,sun+y,"#fff0c2")}else p.ell(132,sun,12,12,"#fff8d040"),disc(p,132,sun,7,"#fff3b5"),disc(p,131,sun-1,5,"#fffce4");let cl=dark?["\
#5a5e9c","#4c508e","#40447e","#363a70"]:["#ffffff","#ffffff","#e6f1fa","#c6def2"];high(p,cl),puff(p,[[34,40,5],[43,36,7],[53,38,6],[62,41,4],[26,42,3]],cl,44),puff(p,[[96,30,3],[103,
28,5],[111,30,4]],cl,33),puff(p,[[172,48,4],[180,45,6],[189,47,5]],cl,51);let far={seed:4,haze:["#ffffff",60],at:c=>at(c,.66),to:84};mountains(p,{...far,tops:chain(4,34-T*.28,58,1.05),
base:76,c:mix(land2.far,"#ffffff",.2),cap:snow?.8:.44}),mountains(p,{...far,seed:9,tops:chain(9,20-T*.12,43,1.1),base:80,c:mix(land2.far,"#5a78a0",.22),snow:snow?"#ffffff":null});let hill2=(seed,base,up2,long,c)=>{
for(let x=L;x<R;x++){let top=Math.round(base-rough(x,seed,long)*up2);for(let y=top;y<B;y++){let k=field(x*.6,y*2,seed,7)+(th(x,y)-.5)*.16;p.put(x,y,y===top?mix(c,"#ffffff",dark?.16:
.4):k>.62?mix(c,"#ffffff",.14):k<.34?mix(c,"#205060",.13):c)}}};hill2(4,80,16,40,at(mix(land2.near,land2.far,.45))),hill2(9,84,11,34,at(land2.near));let hx=74,hy=Math.round(80-rough(
hx+8,9,34)*8);p.block(hx+14,hy-25,4,10,at("#a5685a"),at(INK,.1)),p.rect(hx+14,hy-22,4,1,at("#7c4a44")),p.rect(hx+14,hy-25,4,1,at(snow?"#ffffff":"#c88a78")),plaster(p,hx,hy-11,22,12,
at("#f6ead6"),{seed:3,foot:at("#a89a92")}),p.part(t=>{let[ra,rb,rd]=tones(snow?"#dce9f6":"#cc6248").map(c=>at(c));for(let j=0;j<10;j++)for(let i=-3+(9-j)*.75;i<25-(9-j)*.75;i++)t.put(
hx+i,hy-20+j,snow?j>7?at("#a84a3a"):hash(i*3+j)>.86||i>15?rb:at("#ffffff"):j%3===2||mod(Math.round(i)+j/3*2,4)<1?ra:j<4?rd:rb)},at(INK,.1)),p.block(hx+4,hy-8,5,5,dark?"#ffd87a":"#8\
fd0ea",at(INK,.1)),p.rect(hx+6,hy-8,1,5,at("#fff8e8")),p.rect(hx+4,hy-6,5,1,at("#fff8e8")),p.block(hx+14,hy-8,5,9,at("#7a4a38"),at(INK,.1)),p.rect(hx+14,hy-8,2,9,at("#a86a4c")),dark&&
p.glow(hx+6,hy-6,12,9,"#ffc060",.7);for(let x=L-mod(L,11);x<R;x+=11){let y=Math.round(85-rough(x,9,34)*8);p.rect(x,y-7,2,8,at("#a47c58")),p.rect(x,y-7,1,8,at("#d0a87c")),snow&&p.rect(
x,y-8,2,1,at("#ffffff"));let z=Math.round(85-rough(x+11,9,34)*8);for(let d of[5,2])p.line([[x+2,y-d],[x+11,z-d]],at("#bc926a"))}let tree2=(x,y,r,seed)=>{snow?(p.rect(x-1,y-4,3,5,at(
"#5f4436")),p.part(t=>{let h=Math.round(r*2.5);for(let j=0;j<h;j++){let v=j%7*.55+j/h*r*.72;for(let i=-v;i<=v;i++)t.put(x+i,y-3-h+j,at(j%7<2?i<v*.4?"#ffffff":"#c8dcee":i<0?land2.leaf:
mix(land2.leaf,"#17334a",.4)))}},at(INK,.1))):(p.part(t=>{for(let j=0;j<r*1.1;j++){let w=2+(j<2?1:0)+(r>11?1:0);for(let i=-w;i<w;i++)t.put(x+i,y-1-j,at(hash(i*5+(j>>1))>.78?"#6a443\
2":i<-w+2?"#b88460":i>w-2?"#6a4432":"#8a5c40"))}}),p.part(t=>crown(t,x+.5,y-r*1.6,r,at(land2.leaf),seed),at(mix(land2.leaf,INK,.75),.4)))},grown=Math.round(-T*.13);tree2(38,86,8,8),
tree2(12,89,14+grown,3),tree2(156,86,8,11),tree2(182,89,15+grown,5);for(let x=L-mod(L,47)+8;x<R;x+=47)(x<-4||x>198)&&tree2(x,87,9+hash(x)*5+grown/2,x);for(let x=L;x<R;x++){let top=Math.
round(88+rough(x,15,30)*2);for(let y=top;y<B;y++){let v=(y-top)/16+(th(x,y)-.5)*.2,c=snow?v<.35?"#ffffff":v<.75?"#e6f1fa":"#cfe2f2":v<.3?land2.top:mix(land2.top,"#2f7a3c",v<.72?.16:
.3);p.put(x,y,at(y===top?mix(land2.top,"#ffffff",.45):season==="autumn"&&v>=.3?mix(land2.top,"#9a6a34",v<.72?.2:.36):c)),!snow&&hash(x*2.7+y*19)>.97&&p.rect(x,y-1,1,2,at(mix(land2.
top,"#2f6a34",.45)))}}if(snow)ripples(p,14,92,B-2,at("#ffffff"),at("#b8d0e8"),{seed:3});else{let g=land2.top;tufts(p,46,91,B-1,[mix(g,"#1f5a34",.5),mix(g,"#2f7a3c",.24),mix(g,"#fdf\
fd0",.45)].map(c=>at(c)),{seed:5})}for(let i=0;i<across(24);i++){let x=along(hash(i+21)),y=93+hash(i+31)*10,c=at(land2.dots[i%3],.4);snow||season==="autumn"?p.rect(x,y,2+i%2,1,c):(p.
rect(x-1,y,3,1,c),p.rect(x,y-1,1,3,c),p.put(x,y,at("#f0a030",.4)))}return!dark&&!snow&&full(p,B-1,1,mix(land2.top,"#2f6a34",.4)),p}var TOP=63,BANK=86,ARCHES=[[28,14,15],[66,16,19],[104,14,15]],FROM=8,TO=124,WATER=["#5f97b8","#5390b6","#4886b0","#3f7ba8","#386f9c"],edge=x=>BANK-1+rough(x,6,17)*3,deck=x=>43+((x-
66)/58)**2*8,hole2=(x,y)=>ARCHES.some(([m,w,h])=>((x-m)/w)**2+((TOP+3-y)/h)**2<1),boat=(p,x,y,c,seat)=>{p.part(t=>{let[a,b,d,e]=tones(c);for(let j=0;j<7;j++){let l=x+j*1.1,r=x+33-j*
1.6;for(let i=Math.round(l);i<r;i++)t.put(i,y+j,j===0?e:j===3?a:i<x+9?d:i>x+26?a:b)}t.rect(x-2,y-2,3,3,d),t.rect(x+32,y-1,3,2,b)}),p.rect(x+3,y+1,28,1,mix(c,INK,.6));for(let i of[8,
20])p.rect(x+i,y,5,2,seat)},post=(p,x,y,h)=>{shadow(p,x,y,9),p.block(x-2,y-4,5,4,"#3c4658"),p.block(x,y-h,1,h-4,"#4c586c"),p.rect(x-1,y-h+9,3,1,"#6d7b90"),p.part(t=>{for(let j=0;j<
8;j++)t.rect(x-3+j/4,y-h-8+j,7-Math.floor(j/4)*2,1,j<2?"#fff6d0":"#ffe39a");t.rect(x-4,y-h-10,9,2,"#3c4658"),t.rect(x-1,y-h-12,3,2,"#4c586c")}),p.rect(x,y-h-8,1,8,"#fffbe8"),p.glow(
x,y-h-4,17,17,"#ffdf90",.55)};function river(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#7e9fd0","#97b4d9","#b4c8de","#d6d9d8","#f2dfc4","#fbd9a6"],62),disc(p,131,40,8,"#\
fff0c8"),disc(p,131,40,6,"#fffae6"),p.glow(131,40,40,30,"#ffe9b0",.4);let cl=["#fffaf0","#fbeee0","#ecd8cc","#cfc0c8"];high(p,cl),cumulus(p,40,27,34,9,cl,5),puff(p,[[160,20,4],[168,
18,6],[177,20,4]],cl,23);let hill2=(seed,base,tall,long,c,mist)=>{for(let x=L;x<R;x++){let top=Math.round(base-rough(x,seed,long)*tall);for(let y=top;y<TOP+1;y++){let v=Math.max(0,
(y-base+8)/16)*mist+(th(x,y)-.5)*.12;p.put(x,y,y===top?mix(c,"#fff6d0",.42):v>.34?mix(c,"#f4e6d0",.5):v>.16?mix(c,"#f4e6d0",.25):c)}}};hill2(3,54,20,58,"#a9b9c4",1),hill2(8,58,15,40,
"#8dab9c",.9),p.part(t=>{t.rect(176,41,26,17,"#e6d3b4"),t.rect(200,41,2,17,"#bda98e");for(let j=0;j<6;j++)t.rect(174+j,40-j,30-j*2,1,j%2?"#6a6f8c":"#7f86a4");for(let x of[179,188,196])
t.rect(x,30,3,6,"#b0785e")},"#5a5468");for(let i=0;i<5;i++)for(let y of[44,51])p.rect(179+i*4.6,y,2,4,"#5f7f9c");for(let x=L-4;x<R+6;x+=8+hash(x)*7)crown(p,x,58-hash(x+4)*4,5+hash(
x+2)*3,["#5f9668","#76a35e","#a99a4c","#c98f4a"][Math.floor(hash(x+9)*4)],x);for(let y=TOP;y<BANK+4;y++)for(let x=L;x<R;x++){let v=(y-TOP)/(BANK-TOP)+(th(x,y)-.5)*.2,l=hash(Math.floor(
(x+y*5)/(5+(y-TOP)/4))+y*31),sun=Math.abs(x-131)<5+(y-TOP)*.4&&l>.5,c=WATER[Math.max(0,Math.min(4,Math.floor(v*5)))];p.put(x,y,sun?mix(c,"#ffedc0",.7):l>.9?mix(c,"#dff0f4",.5):l<.1?
mix(c,"#26506e",.3):c)}full(p,TOP,1,"#4f7a66");for(let x=FROM-3;x<TO+3;x++)for(let y=TOP+3;y<TOP+17;y++){let m=2*(TOP+3)-y;m>deck(x)+5&&!hole2(x+Math.sin(y*1.3),m)&&(y%3||hash(x*3+
y)>.6)&&p.put(x,y,"#54758c")}p.part(t=>{let[a,b,d,e]=tones("#b8a792");for(let x=FROM;x<TO;x++){let y0=Math.round(deck(x));for(let y=y0;y<TOP+4;y++){if(hole2(x,y))continue;let r=Math.
floor((y-y0)/4),i=Math.floor((x+r%2*4)/8),joint=(y-y0)%4===3||(x+r%2*4)%8===0,k=hash(i*7+r*13);t.put(x,y,joint?mix(b,a,.6):k>.78?d:k<.2?mix(b,a,.35):b),y>TOP+1&&t.put(x,y,hash(x)>.4?
"#6f8a5c":"#5a7450")}t.rect(x,y0-1,1,1,e),t.rect(x,y0,1,1,d),t.rect(x,y0+5,1,1,a),t.rect(x,y0+4,1,1,d)}for(let[m,w,h]of ARCHES)for(let y=TOP+2-h-4;y<TOP+3;y++)for(let x=m-w-4;x<=m+
w+4;x++){let at=Math.hypot((x-m)/(w+3),(TOP+3-y)/(h+3)),turn=Math.floor(Math.atan2(TOP+3-y,x-m)*13/Math.PI);at<1&&!hole2(x,y)&&t.put(x,y,turn%2?"#d2c2aa":"#c0af97")}for(let x of[44,
82])t.rect(x,53,6,TOP-49,"#c4b49c"),t.rect(x,53,1,TOP-49,e),t.rect(x+5,53,1,TOP-49,a),t.rect(x-1,52,8,1,e)},"#3f3a44");for(let[m,w,h]of ARCHES)for(let y=TOP+3-h;y<TOP+3;y++)for(let x=m-
w;x<m+w;x++)hole2(x,y)&&!hole2(x+4,y-1)&&y<TOP+1&&p.put(x,y,y%2?"#6b6470":"#5c5664");for(let[x,r,s]of[[FROM-6,9,3],[FROM+3,6,8],[TO-2,6,5],[TO+8,8,2]])crown(p,x,TOP-2,r,s%2?"#5f925\
8":"#7c9a50",s);for(let x of[139,150,161,171])p.block(x,TOP+2,2,11,"#6d5444");p.wood(136,47,39,18,"#8f4f44",3),p.part(t=>{for(let j=0;j<12;j++)for(let i=131+(11-j)*1.1;i<180-(11-j)*
1.1;i++)t.put(i,36+j,j%3===2?"#4b5468":(Math.round(i)+(j>5?2:0))%5===0?"#56607a":j<3?"#7d8aa4":"#66728c")}),p.part(t=>t.rect(142,52,14,13,"#2d2733")),p.rect(143,63,12,2,"#46627c");
for(let x of[140,157])p.wood(x,52,3,13,"#e4d8c0");p.block(163,51,7,7,"#a9cfdc"),p.rect(166,51,1,7,"#f0e6d2"),p.rect(163,54,7,1,"#f0e6d2");for(let x of[131,134])p.part(t=>{t.rect(x,
48,1,18,"#c99a62"),t.rect(x-1,43,3,6,"#e8c48c")});for(let x=L;x<R;x++){let y0=Math.round(edge(x));for(let y=y0;y<B;y++){let v=(y-y0)/17+(th(x,y)-.5)*.2;p.put(x,y,y===y0?"#4d6b4a":y===
y0+1?"#c2cc7c":v<.3?"#93b765":v<.7?"#7fa65a":v<1.2?"#6d9550":"#5f8648")}}for(let y=93;y<101;y++)for(let x=L;x<R;x++){let a=93.6+bump(x,4,30)*1.6,b=100-bump(x,9,26);y>=a&&y<=b&&p.put(
x,y,y<a+1?"#a98f6c":hash(x*3.1+y*7)>.9?"#f2e4c4":hash(x*5+y)<.12?"#b9a07c":"#d8c49e")}pebbles(p,14,95,99,"#c4b08c",{seed:5}),tufts(p,26,88,93,["#54803f","#7fae54","#dbe08a"],{seed:3}),
tufts(p,30,101,B-1,["#4c7440","#73a04e","#d2d880"],{seed:12}),boat(p,33,79,"#3f6f86","#e0b980");for(let x of[9,26])p.block(x,78,3,14,"#76583f");p.wood(-6,82,38,4,"#b58a5c"),p.line(
[[28,79],[31,82],[34,78]],"#f0e2c0");for(let[x,y,n,s]of[[72,88,6,3],[181,88,7,8],[-34,88,7,5],[226,88,6,9]])for(let i=0;i<n;i++){let q=x+i*2.5,h=8+hash(i+s)*9,lean=(hash(i+s+8)-.5)*
4;p.line([[q,y],[q+lean,y-h]],i%2?"#4f7c46":"#7ba055"),i%2===0&&p.part(t=>t.rect(q+lean,y-h-4,1,5,"#96643e"))}shadow(p,180,97,10),p.block(179,79,2,18,"#8a6a4c"),p.block(169,61,22,19,
"#fff8ea"),p.part(t=>{t.ell(180,70,7.6,7.6,"#3f9a5c"),t.ell(180,70,5.8,5.8,"#ffffff")},"#2c6b48"),p.art(175,66,["..ggg.....",".ogg......","oogg....b.","..wwbbbbb.","..bbbbbb..","..\
.bbbb...","...o.o...."],{g:"#2f8a5c",b:"#7a5240",w:"#d8d4cc",o:"#eaa02c"});for(let i=0;i<9;i++)for(let x of[-52-i*96,236+i*96])x>L-6&&x<R+6&&post(p,x,95,47);return p}var deck2=x=>60-Math.max(0,152-x)**1.7*.034-Math.max(0,x-166)*.03,stem=y=>120+Math.max(0,y-50)**1.5*.085,WOOD=["#a88460","#8c6c52","#7a5c4a","#664c42"],hull=(t,from,to,left,right)=>{
for(let x=from;x<=to;x++){let top=Math.round(deck2(x));for(let y=top;y<96;y++){if(x<left(y)||x>right(y))continue;let j=y-top,band=Math.floor(j/4),k=hash(band*7+Math.floor((x+band*9)/
17)),seam=j%4===3||mod(x+band*9,17)===0,c=j<2?"#d0aa7c":seam?"#4a3838":WOOD[Math.min(3,Math.floor(k*1.6+j/15))];j>9&&j<13&&(c=j===12?"#4a3838":j===10?"#c89a5c":"#a87a48"),!seam&&j%
4===0&&j>2&&(j<9||j>13)&&(c=mix(c,"#e0c498",.22)),j>26&&hash(x*1.7+y*3)>.72&&(c="#5a7a58"),t.put(x,y,mix(c,"#2a6a9c",.12))}}},weedy=(t,x,y,n)=>{for(let i=0;i<n;i++){let long=hash(x*
3+i)**2*9+1;for(let j=0;j<long;j++)t.put(x+i+(j>4?1:0),y+j,j<1?"#8ac86a":i%2?"#3f8a58":"#5aa860")}};function wreck(p,more){let shade=c=>mix(c,"#2a6a9c",.12),[ma,mb,md,me]=tones(shade(
"#8a6a50")),up=Math.min(6,6+Math.round(T*.4)),lean=y=>163+Math.round((60-y)/7),pole=(t,y0,y1,w)=>{for(let y=y0;y<y1;y++){let x=lean(y);t.rect(x,y,w,1,mb),t.put(x,y,me),t.put(x+1,y,
md),t.put(x+w-1,y,ma)}};for(let k=0;k<4;k++)p.line([[146+k*4,deck2(146+k*4)],[lean(up+16)+1,up+16]],"#4c5c74");for(let y=up+24;y<57;y+=5){let u=(y-up-16)/(58-up-16),x=lean(up+16)+1;
p.rect(x+(146-x)*u,y,Math.max(1,12*u),1,"#4c5c74")}let yard=up+9;p.part(t=>{for(let i=-13;i<15;i++){let long=15+rough(i+40,6,6)*17-(i>4?(i-4)*1.4:0);for(let j=0;j<long;j++)hash(Math.
floor((i+40)/3)*3+Math.floor(j/4)*7)>.9&&j>5||t.put(lean(yard)+1+i,yard+2+j,mod(i+40,7)===0?"#8cb0c4":mod(i+40,7)<3?"#cfe2e6":"#b0ccd6")}},"#2c4a68"),p.part(t=>pole(t,up,62,4)),p.part(
t=>{t.rect(lean(yard)-15,yard,34,2,mb),t.rect(lean(yard)-15,yard,34,1,me)});for(let[i,j]of[[0,2],[2,3],[3,1]])p.rect(lean(up)+i,up-j,1,j,me);if(p.part(t=>{for(let i=0;i<27;i++)t.rect(
124-i,50-Math.round(i/3),1,3,i>24?me:mb),t.put(124-i,50-Math.round(i/3),me)}),more>16&&p.part(t=>{let high2=x=>Math.round(x<238?63+(x-216)*.05:x<252?52-(x-238)*.12:41-(x-252)*.16),
back=y=>276-Math.max(0,y-58)**1.5*.06;for(let x=216;x<280;x++){let top=high2(x);for(let y=top;y<96;y++){if(x<217+rough(y,7,4)*15-(y<70?2:0)||x>back(y))continue;let j=y-60-Math.round(
(x-216)*-.07),band=Math.floor(j/4),k=hash(band*7+Math.floor((x+band*9)/17)),seam=mod(j,4)===3||mod(x+band*9,17)===0,c=y-top<2?"#d0aa7c":seam?"#4a3838":WOOD[Math.min(3,Math.floor(k*
1.6+Math.max(0,j)/15))];j>9&&j<13?c=j===12?"#4a3838":j===10?"#c89a5c":"#a87a48":!seam&&mod(j,4)===0&&y-top>2&&(c=mix(c,"#e0c498",.22)),!seam&&hash(x*2.1+y*5)>.94&&(c="#5c4640"),y>86&&
hash(x*1.7+y*3)>.72&&(c="#5a7a58"),x>back(y)-2&&(c="#c89a5c"),t.put(x,y,shade(c))}}}),more>16){for(let[from,to,y0]of[[224,238,62],[240,252,51],[254,274,39]]){for(let x=from;x<to;x+=
4)hash(x+2)>.2&&p.block(x,y0-5-(x-from)*.12,1,5,shade("#a88460"));for(let x=from;x<to;x++)hash(Math.floor(x/5))>.18&&p.rect(x,y0-6-Math.round((x-from)*.12),1,2,shade("#c89a5c"))}p.
block(253,48,21,2,shade("#d8a860")),p.block(253,61,21,2,shade("#d8a860"));for(let x of[255,262,269])p.block(x,51,5,9,shade("#e0b870")),p.rect(x+1,52,3,7,"#16304c"),x!==262?(p.rect(
x+2,52,1,7,shade("#e0b870")),p.rect(x+1,55,3,1,shade("#e0b870")),p.put(x+1,53,"#6ab4d8")):p.rect(x+1,57,1,2,"#6ab4d8");for(let x of[241,256])p.block(x,76,7,6,shade("#b08a5c")),p.rect(
x+1,77,5,4,x>250?shade("#7a5c4a"):"#142640"),x>250&&p.rect(x+3,77,1,4,shade("#4a3838"));for(let y=80;y<94;y++)for(let x=224;x<240;x++){let far=Math.hypot((x-232)/7,(y-87)/6)+(hash(
Math.floor(y/2)*3+(x>232?9:0))-.5)*.36;far<=1&&p.put(x,y,far>.82?"#3a2c34":mod(x,5)<2?"#3c4a5c":"#122238")}p.block(276,38,2,8,shade("#8c6c52")),p.block(275,32,5,6,shade("#e8c46a")),
p.rect(276,33,3,4,"#2c5878"),p.block(272,76,6,19,shade("#7a5c4a")),p.rect(272,76,2,19,shade("#a88460"));for(let y of[80,88])p.rect(270,y,7,2,shade("#5a6474"));weedy(p,240,53,9),weedy(
p,258,64,11),weedy(p,226,64,8);for(let x=214;x<288;x++){let h=3+rough(x,9,12)*6*Math.min(1,(x-213)/14,(288-x)/14);for(let y=Math.round(96-h);y<97;y++)p.put(x,y,y<97-h?"#f4ecc0":hash(
x*3+y*5)>.8?"#ecdca8":"#d2c498")}}for(let k=0;k<4;k++){let x=182+k*7,top=64+k*5+Math.round(hash(k+3)*5);p.part(t=>{for(let y=top;y<96;y++){let m=x+Math.round(((96-y)/34)**2*5);t.rect(
m,y,3,1,shade("#8c6c52")),t.put(m,y,shade("#c8a47a")),t.put(m+2,y,shade("#5c4640"))}})}p.part(t=>{hull(t,118,188,stem,y=>176+rough(y,11,5)*13-(y<66?2:0)-(y>84?3:0));for(let y=47;y<
95;y++){let x=Math.floor(stem(y));t.rect(x-1,y,3,1,shade("#5c4640")),t.put(x-1,y,shade("#c8a47a"))}});for(let x=128;x<176;x+=6){let y=Math.round(deck2(x));x===158||x===164||p.block(
x,y-5,1,4,shade("#a88460"))}for(let x=127;x<156;x++)p.rect(x,Math.round(deck2(x))-7,1,2,shade(x%9?"#c09a70":"#8c6c52"));for(let x of[134,148]){let y=Math.round(deck2(x+3))+16;p.block(
x,y,7,6,shade("#b08a5c")),p.rect(x+1,y+1,5,4,"#142640")}p.block(133,Math.round(deck2(137))+11,9,3,shade("#8c6c52"));for(let y=74;y<90;y++)for(let x=158;x<176;x++){let far=Math.hypot(
(x-167)/8.5,(y-82)/7.5)+(hash(Math.floor(y/2)*3+(x>167?9:0))-.5)*.34;far>1||p.put(x,y,far>.84?"#3a2c34":mod(x,6)<2&&y>75?"#3c4a5c":"#122238")}p.part(t=>t.art(112,50,["..yyy..y",".y\
wyyyyy","ykyyyoyo",".yyyooyy","..ooo..o"],{y:"#ffd45e",w:"#fff2b8",o:"#d8922a",k:INK})),weedy(p,139,57,11),weedy(p,165,60,14),weedy(p,lean(yard)-13,yard,9);for(let x=134;x<214;x++){
let h=3+rough(x,9,12)*6*Math.min(1,(x-133)/14,(214-x)/14);for(let y=Math.round(96-h);y<97;y++)p.put(x,y,y<97-h?"#f4ecc0":hash(x*3+y*5)>.8?"#ecdca8":"#d2c498")}}function seafloor(more,{
up,down}={}){let p=sheet(more,up,down);sky(p,["#5fd0e0","#45b8d8","#339dcc","#2a82bc","#256aa8","#205694","#1c4680"],92,T);for(let k=Math.floor((L-40)/38);k<R/38+2;k++){let x=24+k*
38+hash(k+2)*9,w=4+hash(k+5)*8;for(let y=T;y<86;y++)for(let i=0;i<w+(y-T)*.06;i++)p.put(x+i-Math.round(y*.22),y,y<30+T*.4?"#d8fff440":y<60?"#d8fff42a":"#d8fff414")}for(let k=0;k<(R-
L)/9;k++){let x=L+k*9+hash(k+2)*7,near=hash(k+9)>.6;if(hash(Math.floor(k/4)+5)>.62)continue;let top=24+hash(k+4)*26+T*(.35+hash(k+7)*.55),c=near?"#2a7c92":"#2f86a8";for(let y=Math.
round(top);y<92;y++){let m=x+Math.sin(y/13+k)*2.2;p.put(m,y,c),near&&p.put(m+1,y,mix(c,"#205694",.4)),mod(y+k,7)<3&&p.rect(mod(y+k,14)<7?m+1:m-3+(mod(y+k,7)===0?1:0),y,mod(y+k,7)===
1?4:3,1,near?"#38949c":c)}}let reef=(seed,base,up2,long,c)=>{for(let x=L;x<R;x++){let top=Math.round(base-rough(x,seed,long)*up2),lean=rough(x+3,seed,long)-rough(x-3,seed,long);for(let y=top;y<
B;y++){let d=y-top,v=lean*2.2+(rough(x+d*.5,seed+3,7)-.5)*1.5+(rough(d-x*.2,seed+6,5)-.5)*.8-d*.012;p.put(x,y,d<1?mix(c,"#9fe8f0",.36):v>.42?mix(c,"#7fd0e8",.2):v<-.4?mix(c,"#0c2c6\
0",.34):c)}if(hash(x*2.3+seed)>.72)for(let j=1;j<2+hash(x+seed)*5;j++)p.put(x+(j>3?1:0),top-j,mix(c,"#3fae9c",.4))}};reef(5,84,34,24,"#24629e"),reef(12,90,26,17,"#1f528c");for(let x=L;x<
R;x++){let top=Math.round(87+rough(x,8,26)*4);for(let y=top;y<B;y++){let w=Math.sin(x/7+(y-top)*1.7+rough(x,3,20)*5),v=(y-top)/17;p.put(x,y,y===top?"#f4ecc0":w>.72?"#ecdca8":w<-.8?
"#a89c88":v<.4?"#d2c498":"#c0b48e"),hash(x*4.1+y*5.3)>.985&&p.put(x,y,"#fff8dc")}}pebbles(p,26,90,B-2,"#a89a88",{seed:3}),wreck(p,more),shadow(p,158,100,30),p.part(t=>{t.rect(147,82,
21,7,"#8a5434"),t.rect(147,82,21,1,"#c88a54"),t.rect(148,83,19,5,"#3a2430");for(let x of[147,157,167])t.rect(x,82,1,7,"#e8c46a")}),p.part(t=>{for(let i=0;i<17;i++)for(let j=0;j<3+Math.
sin(i/16*Math.PI)*3;j++)t.put(149+i,91-j,hash(i*3+j*5)>.6?"#fff0a8":hash(i+j*7)>.4?"#ffc93c":"#d8922a")}),p.wood(147,91,21,9,"#a5683f",4);for(let x of[148,166])p.rect(x,91,2,9,"#e8\
c46a");p.block(156,92,3,4,"#ffe27a"),p.put(157,94,INK);let coral=(x,y,h,c)=>{let[a,b,d,e]=tones(c),arm=(t,x0,y0,out,long,w)=>{let n=Math.abs(out),s=Math.sign(out),m=x0,top=y0;for(let k=0;k<
n;k++)m=x0+s*k,top=y0-Math.round((k/n)**2*n*.7),t.rect(m,top-1,1,w+1,b),t.put(m,top-1,d),t.put(m,top+w-1,a);for(let j=0;j<long;j++){let i=m-(w>>1);j<long-1?(t.rect(i,top-j,w,1,b),t.
put(i,top-j,d),t.put(i+w-1,top-j,a)):t.rect(i+(w>2?1:0),top-j,w>2?w-2:w,1,e),j===long-2&&t.rect(i,top-j,w,1,d)}};p.part(t=>{arm(t,x,y-h*.5,-h*.34,h*.26,3),arm(t,x,y-h*.3,h*.42,h*.3,
3),arm(t,x,y-h*.66,h*.2,h*.3,3),arm(t,x-h*.2,y-h*.56,-h*.24,h*.1,2),arm(t,x,y,0,h,4);for(let j=0;j<3;j++)t.rect(x-2-(j>>1),y-2+j,5+j,1,b);for(let j=4;j<h-3;j+=5)t.put(x-1+j%2,y-j,e)})};
if(shadow(p,26,98,46),coral(15,97,36,"#f0648c"),coral(42,97,23,"#ff9a4a"),p.part(t=>{let[a,b,d,e]=tones("#b45ae0");for(let j=0;j<12;j++){let h=Math.sqrt(1-(1-(j+1)/12)**2)*10;for(let i=-h;i<=
h;i++)t.put(29+i,86+j,(Math.round(i)+j%3)%4===0?a:i<-h*.5?e:i<0?d:b)}}),more>16){shadow(p,-36,98,34),coral(-52,97,28,"#f0b848");for(let[x,h,w]of[[-38,26,7],[-29,18,7],[-45,13,6]])p.
part(t=>{let[a,b,d]=tones("#8a6ae0");for(let j=0;j<h;j++)for(let i=0;i<w;i++)t.put(x+i,97-j,i<2?d:i>w-3?a:j%4?b:mix(a,b,.5));t.rect(x,97-h,w,1,"#c8b0ff"),t.rect(x+1,98-h,w-2,1,"#3a\
2470")})}return shadow(p,59,98,18),p.part(t=>{for(let k=0;k<8;k++)for(let j=0;j<10-Math.abs(k-3.5);j++)t.rect(51+k*2.2+Math.sin(j/2+k)*.8,96-j,2,1,j>6-Math.abs(k-3.5)?"#ffe0f0":k%2?
"#f07ab8":"#c8509c")},"#4a1c48"),p.part(t=>t.art(118,98,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),p}var stages_exports={};__export(stages_exports,{bay:()=>bay,burning:()=>burning,island:()=>island,nightsea:()=>nightsea,pines:()=>pines,prairie:()=>prairie,savanna:()=>savanna,skyline:()=>skyline,
sunsea:()=>sunsea,wetstreet:()=>wetstreet});function savanna(more,{up,down,on=1}={}){let p=sheet(more,up,down);sky(p,["#e8606a","#f27a5e","#f8985a","#fcb560","#fed07a","#ffe6a0"],80);let sun=Math.round(98-41*on);disc(p,70,sun,
23,"#fed07a"),disc(p,70,sun,19,"#ffe9a6"),disc(p,70,sun,15,"#fffbe0"),streaks(p,[[112,27,30],[58,24,22],[128,44,26],[20,36,28],[150,30,30]],["#ffc7a0","#f8a070"]),high(p,["#ffd0a8",
"#fcae88","#f0887a","#d86a78"]);let land2=(y0,seed,c,d)=>{for(let x=L;x<R;x++){let y=Math.round(y0-rough(x,seed,46)*5);for(let j=y;j<B;j++)p.put(x,j,j===y?d:c)}};land2(79,3,"#d89a6\
2","#f0bc80");let acacia=(x,y,k,c,g)=>{for(let j=0;j<9*k;j++)p.rect(x+Math.sin(j/4)*k,y-j,Math.max(1,Math.round(1.6*k)),1,c);for(let s of[-1,1])for(let j=0;j<7*k;j++)p.rect(x+s*j*.9,
y-7*k-j*.6,k>.8?2:1,1,c);k<.8?(p.ell(x,y-11*k,9*k,1.6,g),p.ell(x+1,y-13*k,6*k,1.2,mix(g,"#ffe0a0",.3))):crown(p,x+1,y-14*k,11*k,g,x,.26),k>.8&&crown(p,x-3*k,y-11*k,8*k,mix(g,"#4a30\
20",.2),x+3,.22)};for(let[x,k]of[[86,.5],[123,.55],[24,.6],[172,.6]])acacia(x,79,k,"#a86c44","#a8904e");land2(86,8,"#c07f42","#dca058");for(let[x,k]of[[49,1.15],[137,1.45],[8,1.2],
[184,1]])acacia(x,86,k,"#5c3a2c","#76843a");return land2(94,5,"#a4642e","#c4823e"),tufts(p,34,87,B-1,["#7e4a24","#d89a4a","#f0c070"],{seed:6}),p}function sunsea(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#5a4a9a","#8a5aa2","#c06a98","#ee8484","#fca878","#ffd08a"],72),stars(p,12,12,["#ffe8f0","#c8a8d8","#a088c8"],5),disc(p,76,62,19,"#ffc07c"),disc(p,
76,62,15.5,"#ffe0a0"),disc(p,76,62,12,"#fff8dc");let cl=["#ffd8c0","#f8b0a8","#c888b0","#9470ac"];return high(p,cl),puff(p,[[122,44,5],[130,40,8],[141,42,7],[150,46,5],[114,47,4]],
cl,50),puff(p,[[40,34,4],[48,31,6],[56,34,5]],cl,38),puff(p,[[180,40,6],[189,37,8],[12,48,6],[21,45,7]],cl,52),sea(p,72,["#e08a86","#b0709a","#7a5a9c","#54508e","#3c4480"],["#ffd0a\
0","#c890b8"],.84),path(p,76,73,"#ffe8b4",6),p}var houses=(p,seed,base,lo,hi,w0,c,lit,{edge:edge2,roofs,sx,sy}={})=>{let i=0,x=97-Math.round(w0/2);for(;x>L;)x-=Math.round(w0*(.7+hash(
--i*3+seed)*.7));for(;x<R;i++){let w=Math.round(w0*(.7+hash(i*3+seed)*.7)),h=Math.round(lo+hash(i*5+seed)*(hi-lo)),y=base-h;p.rect(x,y,w,B-y,c),p.rect(x,y,w,1,edge2||mix(c,"#ffffff",
.25)),p.rect(x,y,1,h,mix(c,"#ffffff",.14)),p.rect(x+w-1,y,1,h,mix(c,INK,.35));let k=hash(i*11+seed);if(roofs){if(k>.7)p.rect(x+w/2,y-8,1,8,c),p.put(x+w/2,y-9,"#ff5a6e");else if(k>.4)
for(let j=0;j<3;j++)p.rect(x+1+j*2,y-1-j*2,w-2-j*4,2,c)}windows(p,x,y,w,h,lit,c,seed+i,sx,sy),x+=w}};function skyline(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#0f1236",
"#171b4a","#22265e","#323072","#4c3c84","#6e4c90"],92),stars(p,44,60,["#ffffff","#a8b0ea","#6a72b8"],9);for(let[x,a,w]of[[62,-.42,5],[136,.46,5],[172,-.3,5],[18,.36,5]])for(let j=0;j<
95-T;j++){let half=1+j*w/60;for(let i=-half;i<=half;i++)th(Math.round(x+a*j+i),95-j)>.35+j/220&&p.put(x+a*j+i,95-j,"#c8d4ff30")}return p.ell(131,34,13,13,"#c8b0f028"),disc(p,131,34,
9,"#fff0c0"),disc(p,130,33,7,"#fffbe2"),p.rect(132,36,2,2,"#ecd49a"),p.rect(127,31,2,1,"#ecd49a"),puff(p,[[52,47,4],[60,44,6],[69,46,5]],["#8a7cc0","#6458a0","#4a4488","#383674"],50),
puff(p,[[112,56,4],[120,53,6],[130,55,5]],["#8a7cc0","#6458a0","#4a4488","#383674"],59),houses(p,4,92,12,34,11,"#3f3a7c","#d8a0c0",{roofs:1,sy:4}),houses(p,21,97,8,24,15,"#2a2a5e",
"#ffcf7a",{roofs:1}),p}function burning(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#3a2450","#5e2c5a","#8e3a58","#c25250","#ea7a4c","#ffb060"],88);let smoke2=["#8a5468","\
#6a4260","#4e3454","#3a2a48"];for(let[x,s]of[[66,1],[148,3],[16,5],[186,7]])for(let k=0;k<9-T/7;k++){let y=74-k*7,q=x+k*3.4+(hash(k+s)-.5)*6,r=3+k*.8;puff(p,[[q,y,r],[q+r,y-2,r*.8],
[q-r*.8,y+1,r*.7]],smoke2,999)}houses(p,6,88,10,32,12,"#6e3a5c","#ffb878",{roofs:1,sy:4,edge:"#c8687a"}),houses(p,13,95,6,20,17,"#472a4c","#ffd070",{roofs:1,edge:"#9a4a66"});for(let y=93;y<
B;y++)for(let x=L;x<R;x++)p.put(x,y,y===93?"#7a6478":hash(x*3+y*17)>.93?"#4a3a52":"#54445c");for(let x=97-Math.ceil((97-L)/16)*16;x<R;x+=16)p.rect(x,99,8,1,"#e8c878");return p}function wetstreet(more,{
up,down}={}){let p=sheet(more,up,down);sky(p,["#141a38","#1c2548","#26325a","#33426c"],60),puff(p,[[40,26,7],[54,22,9],[70,25,8],[84,28,6]],["#4a5a86","#3c4a76","#303c66","#263058"],
32),puff(p,[[118,22,7],[132,19,9],[146,23,7]],["#4a5a86","#3c4a76","#303c66","#263058"],28);let front=(x2,w,top,c,awn,lit)=>{p.part(t=>{t.rect(x2,top,w,87-top,c);for(let j=top+2;j<
86;j+=4)for(let i=j%8/2;i<w;i+=7)t.rect(x2+i,j,4,1,mix(c,INK,.14));t.rect(x2,top,w,2,mix(c,"#c0d0ff",.3)),t.rect(x2+w-2,top,2,87-top,mix(c,INK,.3))});for(let i=x2+4;i<x2+w-6;i+=9)for(let j=top+
6;j<62;j+=12){let on=hash(i*3+j)>.45;p.rect(i-1,j-1,7,9,INK),p.rect(i,j,5,7,on?lit:"#2a3560"),p.rect(i+2,j,1,7,mix(c,INK,.4)),on&&p.rect(i,j,5,1,"#fff6d0"),p.rect(i-1,j+8,7,1,mix(c,
"#c0d0ff",.4))}p.rect(x2+3,71,w-6,16,INK),p.rect(x2+4,72,w-8,14,lit),p.rect(x2+4,80,w-8,6,mix(lit,"#a05a3a",.5));for(let i=x2+9;i<x2+w-5;i+=8)p.rect(i,72,1,14,INK);p.part(t=>{for(let j=0;j<
5;j++)for(let i=-j*.4;i<w-2+j*.4;i++)t.put(x2+1+i,67+j,Math.floor((i+40)/3)%2?"#e8e4ee":awn)})},S=[[32,25,"#5a4a70","#c8485a","#ffd88a"],[30,32,"#3f5a78","#3f9a86","#ffe2a0"],[34,21,
"#6a4658","#d8883c","#ffd88a"]],x=82,k=0;for(;x>L;)x-=S[mod(--k,3)][0];for(;x<R;k++){let[w,top,c,a,lit]=S[mod(k,3)];front(x,w,top,c,a,lit),x+=w}for(let y=87;y<B;y++)for(let q=L;q<R;q++){
let from=p.data.slice(((87-(y-87)*2-1+p.oy)*p.w+Math.round(q)+p.ox)*4),lamp2=from[0]>200&&hash(Math.floor(q/2)+y*9)>.3;p.put(q,y,y===87?"#8a94b8":y===90?INK:lamp2?y<90?"#c8a878":"#\
a88a78":y<90?"#4e5a80":hash(Math.floor((q+y*7)/6)+y*3)>.84?"#5a6a98":"#303a60")}return p}function island(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#3f9ee8","#56b0f0","#7\
4c2f5","#98d5f8","#bfe7fa","#def4f8"],72);let cl=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];return high(p,cl),puff(p,[[52,48,5],[61,44,8],[72,46,7],[80,50,4],[44,51,4]],cl,53),puff(
p,[[104,28,4],[112,25,6],[121,28,5]],cl,31),puff(p,[[166,44,5],[175,40,8],[186,43,7],[12,34,5],[20,31,7]],cl,48),sea(p,72,["#4fb4dc","#38a0d2","#2a8cc6","#2078b4"],["#c8f0f8","#7cd\
0ea"]),p}function bay(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#5a9ad8","#7eb4e4","#a6cdec","#cfe2ee","#f2e6d8","#ffdcb4"],70);let cl=["#ffffff","#fff4ea","#e4e4f0","#c\
0cee6"];high(p,cl),puff(p,[[36,34,5],[45,30,8],[56,32,7],[65,36,4]],cl,38),puff(p,[[128,26,5],[137,23,7],[147,26,5]],cl,30);let hill2=(seed,base,tall,c,d)=>{for(let x=L;x<R;x++){let y=Math.
round(base-rough(x,seed,40)*tall);for(let j=y;j<base+1;j++)p.put(x,j,j===y?d:c)}};hill2(4,72,22,"#a8bcd8","#c4d4e6"),hill2(11,72,13,"#7f9cc0","#a0b8d4");for(let x=74;x<122;x+=3){let h=3+
Math.round(hash(x)*9*(1-Math.abs(x-98)/30));p.rect(x,72-h,3,h,hash(x+4)>.5?"#c8d4e8":"#dde4f0"),h>4&&p.rect(x+1,74-h,1,1,"#8aa0c4")}sea(p,73,["#6aa8cc","#4e92c0","#3a7eb0","#2c6a9e"],
["#d8ecf4","#8cc4e0"]);for(let[x,r]of[[30,6],[44,8],[58,6],[140,7],[154,8],[168,6],[8,7],[186,8]])puff(p,[[x,73,r*.6],[x+r,72,r*.5],[x-r,73.5,r*.45]],["#ffffff","#f4f6fa","#dbe4f0",
"#c4d2e6"],76);return p}function prairie(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#3c4450","#4c5660","#5f6b6e","#7d8878","#a8a67c","#d4c484"],82);let cl=["#7a8490","#62\
6c7a","#4c5564","#3a4250"];for(let x=Math.floor(L/13)*13;x<R+13;x+=13)puff(p,[[x,23+hash(x)*6,9],[x+7,27+hash(x+2)*6,7]],cl,999);T<0&&p.rect(L,T,R-L,-T+16,cl[3]),p.rect(L,0,R-L,20,
cl[3]);for(let x=Math.floor(L/15)*15;x<R+15;x+=15)puff(p,[[x+4,17+hash(x+7)*5,8]],cl,999);p.line([[54,36],[50,46],[55,47],[49,60]],"#fff6c0"),p.line([[55,36],[51,46],[56,47],[50,60]],
"#ffe07a");for(let y=80;y<B;y++)for(let x=L;x<R;x++){let row=mod((x-97)/(1+(y-80)*.22),6)<2;p.put(x,y,y===80?"#c8b868":y>93?y===94?"#8a9a4a":"#5f7038":row?"#a8904a":"#c4a858")}p.part(
t=>{for(let j=0;j<24;j++)for(let s of[-1,1])t.put(143+s*(1+j*.16),58+j,"#6a5444");for(let j=4;j<24;j+=6)t.rect(142-j*.14,58+j,3+j*.28,1,"#6a5444");t.ell(143,57,5,5,"#c8ccd0")});for(let a=0;a<
6.2;a+=.785)p.line([[143,57],[143+Math.cos(a)*5,57+Math.sin(a)*5]],"#5a6470");for(let x=97-Math.ceil((97-L)/12)*12;x<R;x+=12)p.rect(x,86,2,8,"#6a5040"),p.rect(x,86,1,8,"#94745a");return full(
p,88,1,"#7c604a"),full(p,91,1,"#7c604a"),tufts(p,30,95,B-1,["#3f5028","#7a8c42","#a8b460"],{seed:4}),p}function nightsea(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#0c123\
0","#121b44","#1b2a5a","#284070","#3c5a88"],80),stars(p,54,60,["#ffffff","#a8c0f0","#6a82c0"],14),p.ell(62,34,13,13,"#a8c0f028"),disc(p,62,34,9,"#f4f0d8"),disc(p,61,33,7,"#fffdf0"),
p.rect(63,36,2,2,"#d8d0b0"),p.rect(58,32,2,1,"#d8d0b0");let cl=["#7c90c0","#5a70a4","#425688","#304272"];puff(p,[[108,40,4],[117,37,6],[127,39,5]],cl,43),puff(p,[[28,56,5],[38,53,7],
[48,56,5]],cl,60),puff(p,[[160,54,5],[170,51,7],[181,54,5]],cl,58);for(let x=L;x<R;x++)for(let j=0,h=rough(x,6,34)*11-3;j<h;j++)p.put(x,80-j,"#1c2c54");sea(p,80,["#2c4a80","#223e72",
"#1a3264","#142856"],["#6a90c8","#3f64a0"]),path(p,62,81,"#d8e0e8",4);for(let y=93;y<B;y++){let w=25+Math.min(y-93,6)*1.1+Math.max(0,y-99)*.25;for(let x=-w-2;x<=w+2;x++){let e=Math.
abs(x)-w+rough(x,12+(y>>2),5)*4;e<2&&p.put(97+x,y,e>.6?"#a8c0e0":y===93?"#8a90b0":hash((x>>2)*3+y*5)>.72?"#6a7092":"#4c5274")}}return p}function pines(more,{up,down}={}){let p=sheet(
more,up,down);sky(p,["#3f8fe0","#58a4ea","#78b8f0","#9ccdf4","#c4e2f8","#e4f2f8"],84);let cl=["#ffffff","#ffffff","#e0ecf8","#b8d0ec"];high(p,cl),puff(p,[[122,32,5],[131,28,8],[142,
31,7],[150,35,4]],cl,37),puff(p,[[50,42,4],[58,39,6],[66,42,5]],cl,45),mountains(p,{tops:chain(8,26,30,1.4),base:88,to:92,c:"#8fa4c8",seed:3,snow:null});let pine=(x,y,h,c)=>{for(let j=0;j<
h;j++){let w=(j%5+1.5+j*.42)*.62;for(let i=-w;i<=w;i++)p.put(x+i,y-h+j,i<-w*.3?mix(c,"#c8f0a0",.22):i>w*.4?mix(c,INK,.3):c)}};for(let x=Math.floor(L/6)*6;x<R+6;x+=6)pine(x+hash(x)*
4,96,15+hash(x+3)*9,"#4f8a74");for(let x=Math.floor(L/9)*9;x<R+9;x+=9)pine(x+hash(x+1)*5,B,20+hash(x+5)*11,"#2f6a4c");return p}var scenery_exports={};__export(scenery_exports,{airfield:()=>airfield,arctic:()=>arctic,backyard:()=>backyard,birches:()=>birches,boardwalk:()=>boardwalk,canyon:()=>canyon,chimneys:()=>chimneys,
deck:()=>deck3,dishes:()=>dishes,dunes:()=>dunes2,emerald:()=>emerald,halls:()=>halls,heads:()=>heads,icesea:()=>icesea,lists:()=>lists,loch:()=>loch,maples:()=>maples,minarets:()=>minarets,
moonland:()=>moonland,north:()=>north,oldtown:()=>oldtown,pasture:()=>pasture2,piste:()=>piste,rainwood:()=>rainwood,starry:()=>starry,stormsea:()=>stormsea,temple:()=>temple,volcano:()=>volcano,
wheat:()=>wheat});var land=(p,y0,seed,tall,long,c,d,speck)=>{for(let x=L;x<R;x++){let y=Math.round(y0-rough(x,seed,long)*tall);for(let j=y;j<B;j++)p.put(x,j,j===y?d:speck&&hash(x*3.1+j*7.7+seed)>.93?
speck:c)}},each=(gap,fn)=>{for(let k=Math.floor((L-97)/gap);97+k*gap<R+gap;k++)fn(97+k*gap,k)},spruce=(p,x,y,h,c,{snow,wide:wide2=.62}={})=>{for(let j=0;j<h;j++){let w=(j%5+1.4+j*.42)*
wide2;for(let i=-w;i<=w;i++)p.put(x+i,y-h+j,snow&&j%5<2&&i<w*.5?i<-w*.2?"#ffffff":snow:i<-w*.3?mix(c,"#c8f0c0",.2):i>w*.4?mix(c,INK,.3):c)}};function dunes2(more,{up,down}={}){let p=sheet(
more,up,down);sky(p,["#58b0e8","#7cc2ec","#a8d4e8","#d4e2d4","#f6e4b4","#ffe2a0"],84),disc(p,128,37,13,"#ffeeb0"),disc(p,128,37,10,"#fffbe4");let dune=(tops,base,light,dark,edge2)=>{
for(let x=L;x<R;x++){let best=999,side=0;for(let[m,y,a,b]of tops){let d=x-m,v=y+(d<0?(-d)**1.12*a:d**1.12*b);v<best&&([best,side]=[v,d+rough(v,m,9)*0])}let top=Math.round(Math.min(
best,base+rough(x,5,30)*3));for(let j=top;j<B;j++){let s=side>(j-top)*.5-Math.sin((j-top)/7)*2.5&&best<base;p.put(x,j,j===top?edge2:s?dark:mod(j+Math.round(rough(x,3,22)*9),7)===0&&
hash((x>>2)+j)>.35?edge2:light)}}};return dune([[58,60,.3,.42],[112,64,.26,.4],[160,58,.3,.44],[10,62,.3,.4]],75,"#f0c078","#d89a5c","#ffdc9c"),dune([[134,71,.2,.36],[40,74,.24,.3]],
86,"#e8ae62","#c4844a","#ffd48c"),land(p,95,9,4,50,"#dc9c52","#f8c87c"),ripples(p,18,95,B-1,"#f4c078","#b87c40",{seed:4}),p}function temple(more,{up,down}={}){let p=sheet(more,up,down);
sky(p,["#24285e","#3c3674","#6a4a86","#a8648a","#e08a78","#fcb878"],88),stars(p,26,40,["#ffffff","#c8b8f0","#8a7cc0"],7),p.poly([[97,52],[70,86],[124,86]],"#a8607c"),p.poly([[97,52],
[106,86],[124,86]],"#7e4a74"),land(p,86,3,3,40,"#c8845c","#f0b078");let pillar=x=>{let c="#d8a468",[a,b,d,e]=tones(c);p.part(t=>{for(let j=24;j<96;j++)for(let i=-7;i<=7;i++)t.put(x+
i,j,i<-4?e:i<-1?d:i<4?b:a);for(let j=0;j<12;j++){let w=13-j*.5;for(let i=-w;i<=w;i++)t.put(x+i,23+j,mod(i+40,4)===0?"#2f7f8c":i<-w*.4?"#f0d08c":i<w*.4?"#4aa49a":"#2f6f80")}t.rect(x-
9,92,19,5,b),t.rect(x-9,92,19,1,e)});for(let[y,q]of[[37,"#c8503c"],[40,"#2f6fa8"],[84,"#2f6fa8"],[87,"#c8503c"]])for(let i=-7;i<=7;i++)p.rect(x+i,y,1,2,i>3?mix(q,INK,.4):q);let S=[
".##.#..#####..#.","#.#..#..#...#...",".#..###..#..#.#.","####..#..#..####"];for(let k=0;k<6;k++)for(let i=0;i<16;i++)S[mod(k+(x>>3),4)][i]==="#"&&p.put(x-3+i%4*1.6,46+k*6+(i>>2),"\
#8a5438")};for(let x of[57,137,17,177])pillar(x);p.rect(L,T,R-L,23-T,"#c08c58"),p.rect(L,19,R-L,1,"#f0c888"),p.rect(L,22,R-L,1,INK),each(8,x=>p.rect(x,13,4,4,"#2f7f8c"));for(let y=95;y<
B;y++)for(let x=L;x<R;x++)p.put(x,y,y===95?"#f4c88c":mod(x+(y>99?9:0),22)===0||y===99?"#8e5a40":"#c08658");return p}function wheat(more,{up,down}={}){let p=sheet(more,up,down);sky(
p,["#3a4a96","#6a62ae","#a878b4","#e492a2","#fcb890","#ffe0a4"],78),stars(p,20,34,["#ffffff","#d8c8f4","#a8a0dc"],11),disc(p,132,66,14,"#ffd890"),disc(p,132,66,11,"#fff4cc"),streaks(
p,[[52,42,26],[108,36,30],[70,54,20],[150,48,26],[14,52,26]],["#ffd0b8","#e8a0a8"]),land(p,80,4,6,60,"#b8885c","#e8b878"),each(17,(x,k)=>{let y=77-hash(k)*3;hash(k+5)>.4&&crown(p,x,
y,4+hash(k+2)*3,"#7a6a50",k,.8)});let rows=[["#a8742c","#c8923c","#e0ae50"],["#b8822e","#dca440","#f4c864"],["#c8902f","#ecb84c","#ffe08a"]];for(let y=80;y<B+8;y+=2){let[a,b,c]=rows[Math.
min(2,Math.floor((y-80)/7))],h=4+(y-80)*.2;for(let x=L;x<R;x+=2){let q=Math.round(x+hash(x*3+y)*2),g=Math.round(h*(.7+hash(x+y*5)*.6)),bend=hash(x*2+y)>.6?1:0;p.rect(q,y-g+3,1,g,a),
p.rect(q+bend,y-g,1,3,hash(x*7+y)>.45?b:c),p.put(q+bend,y-g-1,c)}}return p}function dishes(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#0a0e2a","#10163c","#1a2150","#2a2f6\
8","#463f7c","#74568c"],90);for(let k=0;k<across(420);k++){let x=along(hash(k*3)),y=62-(x-40)*.42+(hash(k*5)+hash(k*7)-1)*22;y<76&&p.put(x,y,hash(k)>.8?"#c8c0f0":"#5a5a9c")}stars(p,
60,66,["#ffffff","#b8c0f4","#6a74bc"],21),land(p,82,6,9,60,"#2a2a58","#4c4680");let dish=(x,y,k,lean)=>{p.part(t=>{for(let j=0;j<13*k;j++)for(let s of[-1,1])t.rect(x+s*(1+j*.42),y-
13*k+j,Math.max(1,k),1,s<0?"#c8cce4":"#7c80a8");for(let j=4*k;j<13*k;j+=4*k)t.rect(x-j*.42,y-13*k+j,j*.84+1,1,"#7c80a8");t.rect(x-6*k,y-1,12*k,2,"#9a9ec4");let cx=x,cy=y-18*k;for(let j=-14*
k;j<=14*k;j++)for(let i=-14*k;i<=14*k;i++){let u=(i*Math.cos(lean)+j*Math.sin(lean))/k,v=(-i*Math.sin(lean)+j*Math.cos(lean))/k;Math.abs(u)>13||v>5.5-u*u/26||v<-1-1.8*Math.sqrt(1-(u/
13)**2)||t.put(cx+i,cy+j,v<1.4*Math.sqrt(1-(u/13)**2)-1?u<-3?"#8a8eb8":u<6?"#b8bcdc":"#dfe2f4":u<0?"#eef0fa":"#a8acd0")}for(let j=0;j<9*k;j++)t.put(cx+Math.sin(lean)*j,cy-k-Math.cos(
lean)*j,"#dfe2f4")}),p.rect(x+Math.sin(lean)*9*k,y-19*k-Math.cos(lean)*9*k,2,2,"#ff5a6e")};return dish(84,80,.5,.5),dish(110,79,.5,.5),dish(166,82,.8,.5),dish(22,82,.8,.5),dish(58,
86,1,.5),dish(136,86,1,.5),land(p,90,9,5,40,"#1c2148","#3e3c74","#2c3060"),tufts(p,26,91,B-1,["#12163a","#38406c","#5a6090"],{seed:6}),p}var lantern3=(p,x,y)=>{p.glow(x+2,y+3,13,13,
"#ffb060",.7),p.part(t=>{t.rect(x,y+1,5,5,"#ff8a4a"),t.rect(x+1,y,3,7,"#ffb868"),t.rect(x+2,y+2,1,3,"#fff0c0")})};function maples(more,{up,down}={}){let p=sheet(more,up,down);sky(p,
["#4a4a8c","#7a5c9c","#b4749c","#e8948c","#fcbc8c","#ffdca8"],92),disc(p,97,44,17,"#ffe0b0"),disc(p,97,44,15,"#fff4d8"),mountains(p,{tops:[[97,34,1.7],[30,18,2],[170,20,2]],base:82,
to:86,c:"#8a78a8",seed:5,cap:.4}),each(9,(x,k)=>crown(p,x,80+hash(k)*3,7+hash(k+3)*4,["#c8603c","#d88a3c","#b8483c","#8a6a4c"][mod(k*7,4)],k,.8)),land(p,90,5,3,40,"#7a5a3c","#b8845\
0");for(let j=0;j<9;j++){let w=20+j*4;p.rect(97-w,86+j*2,w*2,1,"#c8bcc0"),p.rect(97-w,87+j*2,w*2,1,"#847a8c")}let maple=(x,y,h,c,s)=>{p.part(t=>{for(let j=0;j<h;j++)t.rect(x+Math.sin(
j/7+s)*2-1,y-j,j<5?5:3,1,"#5a3a34")}),p.part(t=>{crown(t,x+5,y-h-2,15,c,s,.6),crown(t,x-7,y-h+5,11,mix(c,"#7a2030",.25),s+4,.6)})};maple(48,96,36,"#d8483a",2),maple(146,96,38,"#e07\
a34",5),maple(8,95,34,"#e89a3c",7),maple(186,95,34,"#d8483a",9);for(let x of[66,124])p.part(t=>{t.rect(x+1,82,4,12,"#a8a0b0"),t.rect(x-1,93,8,3,"#8c8498"),t.rect(x-2,73,10,2,"#8c84\
98"),t.rect(x,71,6,2,"#b8b0c0"),t.rect(x-1,81,8,2,"#b8b0c0")}),lantern3(p,x+1,74);for(let k=0;k<across(40);k++)p.rect(along(hash(k*3)),30+hash(k*7)*72,2,1,["#e8583c","#f0a040","#c8\
3c3c"][k%3]);return p}function moonland(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#04050f","#070a1a","#0c1026"],80),stars(p,90,76,["#ffffff","#a8b4e8","#565e96"],31),disc(
p,128,42,18,"#3c7ce830"),disc(p,128,42,15,"#2f74d8");for(let[c,l]of[["#57a85c",[[-6,-7,6,4],[-8,-3,4,4],[-2,6,4,5],[-4,3,4,3],[9,-6,5,5],[10,2,4,5]]],["#c8b478",[[-9,-5,2,2],[9,-3,
4,2],[-2,4,2,2]]],["#f0f6fc",[[0,-13,7,2],[2,13,7,2],[2,-1,7,1],[-9,1,5,1],[5,1,5,1],[4,8,6,1],[-6,-10,5,1],[10,-9,4,1]]]])for(let[i,j,w,h]of l)for(let v=-h;v<=h;v++)for(let u=-w;u<=
w;u++)(u/w)**2+(v/h)**2<.8+hash(u+v*5+i)*.4&&(i+u)**2+(j+v)**2<230&&p.put(128+i+u,42+j+v,c);for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++)i*i+j*j<238&&Math.hypot(i+6,j+5)>16&&p.put(
128+i,42+j,"#0a103ca0");land(p,78,4,12,40,"#686c86","#a8aec4"),land(p,87,9,5,60,"#8c90a8","#ccd0e0","#7a7e98");for(let[x,y,w]of[[56,92,9],[138,90,8],[82,88,5],[118,99,12],[66,101,10],
[20,94,10],[174,96,11]])p.ell(x,y,w,w*.26,"#5c607c"),p.ell(x+1,y+1,w-1.6,w*.17,"#787c96"),p.rect(x-w*.7,y+w*.26,w*1.4,1,"#d8dcea");return pebbles(p,14,90,B-2,"#a0a4bc",{seed:5}),p}
function loch(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#8a98a4","#9caab2","#b0bcc0","#c6d0d0","#dce2de"],72);let cl=["#dfe6e8","#c4ced4","#a8b4be","#909ea8"];high(p,cl),
each(24,(x,k)=>puff(p,[[x,28+hash(k)*8,8],[x+9,26+hash(k+2)*8,9],[x+18,30+hash(k+1)*6,6]],cl,999));let hill2=(seed,tall,c,d,long)=>{for(let x=L;x<R;x++){let y=Math.round(73-rough(x,
seed,long)*tall);for(let j=y;j<74;j++)p.put(x,j,j===y?d:th(x,j)*14>73-j+8?mix(c,"#dce4e4",.4):c)}};hill2(3,44,"#8c9ea4","#a4b4b8",54),hill2(8,28,"#6a8280","#88a09a",40),hill2(12,13,
"#4a6458","#6a8874",26),p.part(t=>{t.rect(58,50,10,20,"#7c7e84"),t.rect(58,50,3,20,"#9ea0a4"),t.rect(68,60,14,10,"#6e7078");for(let x of[58,62,66])t.rect(x,47,2,3,"#8a8c92");for(let x of[
71,76,80])t.rect(x,58,2,2,"#6e7078")},"#3a4248"),p.rect(62,55,2,4,"#2c3238"),sea(p,73,["#8ea4aa","#6c858e","#506a76","#3a525f"],["#c0d0d2","#7c969e"]);for(let[x,y,w]of[[44,72,40],[
112,74,44],[70,80,26],[150,76,40],[0,75,36]])for(let i=0;i<w;i++)for(let j=0;j<3;j++)th(x+i,y+j)>.35+Math.abs(i/w-.5)*1.1&&p.put(x+i,y+j,"#e4eaea");return p}function icesea(more,{up,
down}={}){let p=sheet(more,up,down);sky(p,["#080c24","#0e1534","#152046","#1f2f5a","#2e446e"],78),stars(p,80,70,["#ffffff","#b0c8f4","#5c74ac"],41);let berg=(pts,c)=>{p.part(t=>{t.
poly(pts,c)},"#1c3054");let m=pts.reduce((a,q)=>q[1]<a[1]?q:a);p.poly([m,...pts.slice(pts.indexOf(m)+1)],mix(c,"#3a6aa8",.45)),p.line([m,pts[0]],"#ffffff")};berg([[44,77],[50,60],[
57,52],[62,40],[68,55],[76,63],[82,77]],"#c8e0f4"),berg([[160,77],[168,62],[176,50],[184,64],[192,77]],"#a8c8e4"),berg([[4,77],[12,64],[18,58],[26,70],[32,77]],"#a8c8e4"),p.part(t=>{
for(let i=0;i<40;i++){let y=76-i*.3;t.rect(112+i,y-7,1,Math.max(0,77-y+7),i>36?"#3a3a58":"#22243e"),t.put(112+i,y-7,"#e8e0d0"),i>5&&i<33&&t.rect(112+i,y-12,1,5,"#d8d4e0")}for(let i of[
10,17,24,30])t.rect(112+i-1,76-i*.3-21,4,9,"#d88a4a");for(let i of[10,17,24,30])t.rect(112+i-1,76-i*.3-21,4,2,INK)},"#0c1028");for(let i=7;i<33;i+=2)p.put(112+i,76-i*.3-10,"#ffe08a");
for(let i=5;i<38;i+=3)p.put(112+i,76-i*.3-4,"#ffd070");sea(p,77,["#24406e","#1a315c","#13264c","#0d1b3c"],["#6a94c8","#325488"]),path(p,130,78,"#d8a860",5);for(let[x,y,w]of[[52,88,
11],[146,92,10],[88,82,6],[20,92,12],[178,86,9]])p.rect(x,y,w,2,"#c8e4f4"),p.rect(x+1,y-1,w-3,1,"#ffffff"),p.rect(x,y+2,w,1,"#4a78ac");return p}function chimneys(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#3c4a8a","#5c64a4","#8a84b8","#bca0bc","#e8b8ac","#fcd4a0"],88);let cl=["#f4d8d8","#d8b4c8","#a890b8","#7c74a8"];high(p,cl),puff(p,[[100,34,5],[109,
30,8],[120,33,7],[128,37,4]],cl,39),puff(p,[[20,44,5],[29,41,7],[170,36,6],[180,33,8]],cl,48);let far="#7c78a8",lit="#9c94bc";each(11,(x,k)=>p.rect(x,80-hash(k)*9,11,20,k%2?far:"#7\
470a0")),p.rect(68,66,24,20,far),p.ell(80,65,9,9,far),p.ell(78,63,4,6,lit),p.rect(79,50,2,8,far),p.rect(76,57,8,2,lit),p.part(t=>{t.rect(131,42,11,48,"#a88c74"),t.rect(131,42,3,48,
"#c8a888"),t.rect(129,40,15,3,"#c8a888");for(let j=0;j<14;j++)t.rect(136-(13-j<7?5:2)*(j/13),26+j,1+(13-j<7?10:4)*(j/13),1,"#5a6a7c");t.rect(130,37,13,3,"#5a6a7c")},"#54486c"),disc(
p,136,49,4,"#fff2c0"),p.rect(136,46,1,4,INK),p.rect(136,49,3,1,INK);for(let j=58;j<86;j+=6)for(let i of[134,138])p.rect(i,j,1,4,"#6c5868");let roof=(x,y,w,c)=>{p.part(t=>{for(let j=0;j<
B-y;j++){let q=Math.min(w/2,5+j*1.3);for(let i=-q;i<=q;i++)t.put(x+i,y+j,j%4===3?mix(c,INK,.3):mod(i+(j>>2)*3,6)===0?mix(c,INK,.18):i<0?mix(c,"#ffe0c8",.14):c)}}),p.part(t=>{t.rect(
x-9,y-9,13,16,"#8c5648"),t.rect(x-9,y-9,3,16,"#ac7058");for(let j=0;j<14;j+=3)t.rect(x-8+j%2*3,y-7+j,5,1,"#6c4040");t.rect(x-10,y-10,15,2,"#b4886c");for(let i of[-8,-3,2])t.rect(x+
i-1,y-16,3,6,"#c8704c"),t.rect(x+i-1,y-16,1,6,"#e89468")})};roof(18,80,58,"#4c4a70"),roof(172,80,58,"#4c4a70"),roof(60,82,46,"#5a5680"),roof(148,84,50,"#5a5680");for(let y=93;y<B;y++)
for(let x=L;x<R;x++)p.put(x,y,y===93?"#a8a0c4":y%4===0?"#2e2c4c":mod(x+(y>>2)*4,8)===0?"#38365a":"#46446c");return p}function backyard(more,{up,down}={}){let p=sheet(more,up,down);
sky(p,["#0e1434","#161e48","#20295a","#2e386e"],70),stars(p,40,50,["#ffffff","#a8b4ec","#606cb0"],51),p.ell(132,34,15,15,"#c8b8f028"),disc(p,132,34,11,"#f8ecb4"),disc(p,130,32,8,"#\
fffbe0"),p.rect(134,37,3,2,"#e4d090"),p.rect(127,30,2,2,"#e4d090");let W2=[[38,44,"#4a4470"],[30,54,"#3c4a72"],[42,48,"#544060"],[34,58,"#404468"]],x=57,k=0;for(;x>L;)x-=W2[mod(--k,
4)][0];for(;x<R;k++){let[w,y,c]=W2[mod(k,4)];p.part(t=>{t.rect(x,y,w,B-y,c);for(let j=y+3;j<B;j+=4)for(let i=j%8/2;i<w-4;i+=9)t.rect(x+i,j,4,1,mix(c,INK,.18));t.rect(x-1,y-2,w+2,3,
mix(c,"#c0c8ff",.3)),t.rect(x+6,y-9,5,8,mix(c,"#804848",.4))});for(let j=y+6;j<84;j+=14)for(let i=x+5;i<x+w-7;i+=11){let on=hash(i*3+j*5)>.62;p.rect(i-1,j-1,8,10,INK),p.rect(i,j,6,
8,on?"#ffd880":"#222a50"),p.rect(i+3,j,1,8,INK),p.rect(i,j+3,6,1,INK),on&&p.rect(i,j,6,1,"#fff4c8"),p.rect(i-2,j+9,10,1,mix(c,"#c0c8ff",.4))}x+=w}for(let i=L;i<R;i++)p.put(i,66+Math.
sin(mod(i-48,98)/98*Math.PI)*5,"#a8b0d8");return each(98,q=>{for(let[d,c,w,h]of[[-34,"#e8e4f0",8,9],[-22,"#c85a6a",6,7],[22,"#7ab0d8",7,9],[34,"#e8e4f0",5,6]])p.rect(q+d,70-(Math.abs(
d)>30?1:0),w,h,c),p.rect(q+d+w-2,70,2,h-1,mix(c,INK,.3))}),land(p,92,3,2,40,"#22304c","#486080"),p}function minarets(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#120e38","\
#1e1852","#2e256c","#4a3484","#74468e","#b0608c"],90),stars(p,70,72,["#ffffff","#d0b8f8","#8074c4"],61),disc(p,128,36,11,"#fff0c0"),disc(p,132,33,10,"#231c5a");let onion=(t,x,y,r,c)=>{
for(let j=-r*1.5;j<=r*.7;j++){let w=j<-r*.6?r*.72*((j+r*1.5)/(r*.9))**1.6:r*Math.sqrt(Math.max(0,1-(j/(r*1.1))**2));for(let i=-w;i<=w;i++)t.put(x+i,y+j,i<-w*.35?mix(c,"#ffffff",.35):
i>w*.45?mix(c,INK,.35):c)}t.rect(x,y-r*1.5-4,1,5,"#ffd870")},town=(y,c,lit,seed,gap,hi,dome)=>each(gap,(x,k)=>{let h=6+hash(k*3+seed)*hi,w=gap+1;hash(k*5+seed)>.45&&p.part(t=>onion(
t,x+w/2,y-h,w*.36,dome),mix(c,INK,.5)),p.rect(x,y-h,w,B,c),p.rect(x,y-h,w,1,mix(c,"#ffd0c0",.3));for(let j=4;j<h+4;j+=6)for(let i=3;i<w-3;i+=5)hash(k*11+i+j)>.5&&(p.rect(x+i,y-h+j,
2,3,lit),p.put(x+i,y-h+j,mix(lit,c,.5)))});town(80,"#5a3c80","#f0a878",3,16,14,"#8a5a9c");let tower=(x,y,h)=>{p.part(t=>{t.rect(x-3,y-h,7,h+20,"#c89a7c"),t.rect(x-3,y-h,2,h+20,"#ec\
c49c"),t.rect(x+2,y-h,2,h+20,"#8c6474");for(let j of[.34,.68])t.rect(x-5,y-h*j,11,2,"#ecc49c");onion(t,x+.5,y-h-2,5,"#3f9ab0")}),p.rect(x,y-h+4,1,4,"#ffd870")};tower(60,84,38),tower(
146,84,26),tower(8,84,30),tower(182,84,36),town(93,"#3c2a60","#ffd070",8,21,12,"#c89a4c");for(let y=96;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===96?"#ecc49c":y===100?"#6c4c6c":mod(
x+(y>100?8:0),16)===0?"#7c5874":"#a87c80");return p}function piste(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#2f86e0","#4c9cea","#70b4f0","#9accf4","#c8e4f8"],78),disc(p,
58,34,10,"#fff4b8"),disc(p,58,34,7.5,"#fffde8"),mountains(p,{tops:[[128,46,1.5],[70,28,1.8],[168,30,1.6],[20,38,1.6]],base:80,to:88,c:"#7c90b8",seed:6,cap:.75}),land(p,84,3,7,60,"#\
dcecfa","#ffffff","#c4dcf2"),each(8,(x,k)=>hash(k+2)>.35&&spruce(p,x+hash(k)*5,86+hash(k+4)*3,12+hash(k+7)*6,"#3c7a6c",{snow:"#dcecfa"}));for(let x of[52,148])p.rect(x,54,2,34,"#5a\
6480"),p.rect(x-4,54,10,2,"#5a6480");for(let x=L;x<R;x++)p.put(x,55+Math.sin(mod(x-52,96)/96*Math.PI)*3,"#4c5670");for(let x of[72,102,130])p.rect(x,58,1,6,"#4c5670"),p.rect(x-3,64,
8,2,"#e8504c"),p.rect(x-3,61,1,4,"#b83840");for(let y=88;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===88||hash((x>>1)*3+y*11)>.94?"#ffffff":y>98?"#d4e6f8":"#e8f2fc");for(let[x,d]of[[60,
.9],[66,.9],[128,-1.1],[134,-1.1]])for(let j=0;j<16;j++)p.rect(x+d*j*1.6+Math.sin(j/3)*2,88+j,2,1,"#b0cce8");for(let[x,y,c]of[[50,99,"#e8504c"],[141,97,"#3c7ce0"],[16,98,"#3c7ce0"],
[176,98,"#e8504c"]])p.rect(x,y-15,1,16,c),p.rect(x+1,y-15,6,5,c),p.rect(x+1,y-15,6,1,mix(c,"#ffffff",.4));return p}function halls(more,{up,down}={}){let p=sheet(more,up,down);for(let y=T;y<
B;y++){let v=y/96;for(let x=L;x<R;x++)p.put(x,y,["#0c0a16","#140e1e","#241426","#40182a","#6e2428","#a83c24"][Math.max(0,Math.min(5,Math.floor(v*5.6+(th(x,y)-.5)*.6)))])}let pillar=(x,w,a,b,c,d)=>{
for(let y=T;y<95;y++){let g=y>70?mix(b,"#e86030",(y-70)/60):b,flare=y>84?(y-84)*.5:y<30?Math.min(7,(30-y)*.4):0;for(let i=-w-flare;i<=w+flare;i++)p.put(x+i,y,i<-w*.7-flare*.8?a:i>w*
.6?d:mod(Math.round(i),4)===0?c:g)}for(let y of[40,66]){p.rect(x-w-1,y,w*2+3,4,b),p.rect(x-w-1,y,w*2+3,1,a);for(let i=-w+1;i<w;i+=4)p.rect(x+i,y+2,2,1,d)}};each(18,x=>pillar(x+9,3,
"#3a2238","#28182c","#1e1222","#150d1a"));for(let x of[54,140,8,186])pillar(x,8,"#8a4c44","#4c3044","#38243a","#22162a");for(let y=95;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===95?"\
#a89aa8":y>101?"#2c2230":mod(x+(y>98?7:0),15)===0||y===98?"#443848":"#6c5e70");for(let k=0;k<across(46);k++)p.put(along(hash(k*3)),30+hash(k*7)*62,["#ffb050","#ff7038","#ffe090"][k%
3]);return p.glow(97,96,70,34,"#ff7030",.5),p}function heads(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#3c8cdc","#58a4e6","#7cbcee","#a8d6f4","#d4ecf4"],70);let cl=["#ff\
ffff","#ffffff","#e0eef8","#b4d0ea"];high(p,cl),puff(p,[[98,36,5],[107,32,8],[118,35,6]],cl,40),puff(p,[[24,44,6],[33,41,8],[172,40,6],[181,37,8]],cl,48),sea(p,70,["#5ab8dc","#3ca0\
d0","#2c8cc4"],["#c8f0f8","#7cd0ea"]);for(let x=L;x<R;x++){let y=Math.round(84-16*Math.exp(-(((x-150)/40)**2))-10*Math.exp(-(((x-40)/34)**2))-rough(x,4,30)*3);for(let j=y;j<B;j++)p.
put(x,j,j===y?"#b4d468":j<y+3||hash(x*3+j*7)>.92?"#8cb84c":"#6e9c40")}let head=(x,y,k,dir)=>{let q=u=>x+u*dir*k;p.part(t=>{for(let j=0;j<26*k;j++){let v=j/k,back=v<3?5:6,front=v<3?
4:v<7?7:v<9?5:v<16?6+(v-9)*.45:v<18?6:v<22?7:5.5;for(let i=-back*k;i<=front*k;i++){let u=i/k;t.put(x+i*dir,y-26*k+j,u<-2.5?"#9a988c":hash(i*3+j*5)>.9?"#a8a698":u>front-1.6?"#7a786e":
"#8a887c")}}}),p.rect(Math.min(q(3),q(6)),y-19*k,3*k,2*k,"#4c4a46"),p.rect(Math.min(q(3),q(6)),y-8.4*k,3*k,1,"#4c4a46")};return head(110,79,.45,1),head(84,80,.45,1),head(54,86,1,1),
head(148,88,1.2,-1),head(14,88,1.1,1),head(182,88,1,-1),tufts(p,34,88,B-1,["#4c7430","#94bc50","#c4dc7c"],{seed:7}),p}function rainwood(more,{up,down}={}){let p=sheet(more,up,down);
sky(p,["#0c1a2c","#12263a","#1a3448","#244656"],84),each(13,(x,k)=>{let w=2+hash(k)*2;p.rect(x+hash(k*3)*6,T,w,90-T,"#1a3042")}),each(21,(x,k)=>crown(p,x+hash(k)*8,74+hash(k*3)*6,12,
"#1f4a48",k,.7)),each(29,(x,k)=>{let q=x+14+hash(k*5)*6;for(let j=T;j<92;j++){let w=3.5+(j>82?(j-82)*.5:0);for(let i=-w;i<=w;i++)p.put(q+i,j,i<-w*.4?"#3c4c54":i>w*.4?"#141f2a":hash(
i*3+(j>>2))>.7?"#202e38":"#2a3a44")}});for(let k=0;k*16+L<R+16;k++)crown(p,L+k*16,24+hash(k)*5,13,"#2a5a50",k,.62);if(T<14)for(let y=T;y<20;y++)for(let x=L;x<R;x++)hash(x*3.3+y*9.1)>
.12&&p.put(x,y,hash((x>>1)*5+(y>>1)*3)>.7?"#2a5a50":"#183a3c");each(12,(x,k)=>crown(p,x,88+hash(k)*2,7,"#2f6650",k+3,.7)),p.glow(136,48,40,48,"#ffe0a0",.75),p.part(t=>{t.rect(148,40,
2,52,"#5c6a78"),t.rect(136,40,14,2,"#5c6a78"),t.rect(132,41,8,3,"#7c8a98")}),p.rect(133,44,6,2,"#fff8d8");for(let y=92;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===92?"#8094a0":y<95?"\
#4a5c68":hash(Math.floor((x+y*7)/6)+y*3)>.84?Math.abs(x-132)<22?"#d8c088":"#587082":"#2c3c4a");for(let k=0;k<across(150);k++){let x=along(hash(k*3)),y=T+hash(k*7)*(92-T);for(let j=0;j<
5;j++)p.put(x-(j>>1),y+j,"#a8c8e07a")}return p}function lists(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#4a9ce4","#66b0ec","#8cc6f2","#b8def6","#e0f0f4"],86);let cl=["#f\
fffff","#ffffff","#e0eef8","#b8d2ec"];high(p,cl),puff(p,[[126,32,5],[135,28,8],[146,31,6]],cl,36),puff(p,[[22,36,6],[31,33,8]],cl,41),land(p,82,3,10,50,"#8cbc6c","#b4d888"),p.part(
t=>{let w=(x,y,a,b)=>{t.rect(x,y,a,b,"#b8b0b8"),t.rect(x,y,2,b,"#dcd6da"),t.rect(x+a-2,y,2,b,"#8c8494");for(let i=0;i<a;i+=4)t.rect(x+i,y-2,2,2,"#b8b0b8")};w(58,54,34,24),w(54,44,9,
34),w(88,44,9,34),w(70,36,11,42);for(let[x,y,r]of[[58,42,6],[92,42,6],[75.5,34,7]])for(let j=0;j<11;j++)t.rect(x-r*j/11,y-11+j,2*r*j/11+1,1,"#c8504c")}),p.rect(71,68,9,10,INK),p.rect(
72,69,7,9,"#5a3c34");for(let[x,y]of[[58,50],[92,50],[75,44],[75,54]])p.rect(x,y,2,4,"#3a3444");p.rect(75,18,1,6,INK),p.rect(76,18,6,3,"#ffd050"),each(15,(x,k)=>crown(p,x,85+hash(k)*
2,6+hash(k+2)*3,"#4f8f4c",k,.75));let tent=(x,y,a,b)=>{p.part(t=>{for(let j=0;j<26;j++){let w=j<11?j*1.2+1:12+(j-11)*.16;for(let i=-w;i<=w;i++)t.put(x+i,y-26+j,mod(Math.floor(i/w*3+
20.5),2)?i>w*.4?mix(a,INK,.25):a:i>w*.4?mix(b,INK,.2):b)}t.rect(x-13,y-15,27,2,"#ffd050")}),p.rect(x,y-34,1,8,INK),p.rect(x+1,y-34,6,3,a)};tent(142,93,"#3c6cc8","#f0ece4"),tent(20,
93,"#c8483c","#f0ece4"),tent(180,93,"#c8483c","#f0ece4"),land(p,92,6,2,40,"#6aa84c","#a8d470","#82bc58");for(let x=L;x<R;x++)p.rect(x,86,1,6,mod(x-97,16)<8?"#c8483c":"#f0ece4"),p.put(
x,86,"#ffd050"),p.put(x,92,INK);return tufts(p,24,95,B-1,["#3f7434","#8cc45c","#c4e48c"],{seed:3}),p}function north(more,{up,down,on=1}={}){let p=sheet(more,up,down),q=Math.round(32*
(1-on));sky(p,["#5aa8e4","#78bcec","#9cd0f0","#c4e2f2","#ecf0e4"],60+q),mountains(p,{tops:chain(5,18,30,1.6),base:59+q,to:60+q,c:"#8ca4c4",seed:9,cap:.7});let C=["#6ea84c","#8cbc54",
"#d8bc58","#4f8c48","#a8c860","#c89c50"];for(let y=57;y+q<B;y++){let z=1+(y-57)*.11;for(let x=L;x<R;x++){let u=(x-97)/z+200+rough(y,3,20)*3,v=Math.log(y-52)*9,a=Math.floor(u/11+Math.
floor(v/3.4)*.37),b=Math.floor(v/3.4),k=Math.floor(hash(a*3+b*11)*6),edge2=mod(u+b*.37*11,11)<.7||mod(v,3.4)<.35,c=edge2?"#3f7440":C[k];!edge2&&k>1&&k!==3&&mod(Math.floor(x+y*1.5),
4)===0&&(c=mix(c,"#5a4020",.16)),k===3&&hash(x*3+y*7)>.6&&(c="#3c7440"),p.put(x,y+q,y<60?mix(c,"#b8d0dc",.5):c)}}for(let y=58;y<B;y++){let z=1+(y-57)*.13,m=62+Math.sin((y-58)/7)*11+
(y-58)*.4;for(let i=-z*1.5;i<=z*1.5;i++)p.put(m+i,y+q,i<-z?"#d4ecf4":"#5cb0e0")}for(let[x,y,w,h]of[[122,66,14,2],[140,80,17,4],[16,74,14,3],[178,70,13,3]])p.ell(x,y+q,w+1,h+1,"#3f7\
440"),p.ell(x,y+q,w,h,"#5cb0e0"),p.rect(x-w*.6,y+q-1,w*.7,1,"#d4ecf4");for(let[x,y]of[[88,74],[104,88],[50,92],[160,92]])p.rect(x,y+q,5,3,"#c8483c"),p.rect(x,y+q-2,5,2,"#6c4450"),p.
put(x+2,y+q+1,"#ffffff");let cl=["#ffffff","#ffffff","#e4f0f8","#c0d8ec"];return high(p,cl),puff(p,[[124,38,5],[133,34,8],[144,37,6]],cl,42),puff(p,[[52,46,4],[60,43,6],[68,46,4]],
cl,49),puff(p,[[20,34,6],[30,31,8],[178,44,7]],cl,48),p}function emerald(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#5cb4e8","#7cc6ec","#a4daea","#ccecdc","#f0f8cc"],86),
p.ell(97,66,50,38,"#e8ffb850"),p.ell(97,66,36,30,"#f4ffd060");let tower=(x,y,w,h)=>{p.part(t=>{for(let j=-w;j<h;j++){let q=j<0?w/2*((j+w)/w)**.7:w/2;for(let i=-q;i<=q;i++)t.put(x+i,
y+j,i<-q*.45?"#a8f4b8":i>q*.4?"#1f8c60":"#46c880")}t.rect(x,y-w-5,1,6,"#d8ffd0")},"#146048");for(let j=3;j<h-2;j+=5)p.rect(x,y+j,1,3,"#f4ffd0")};for(let[x,y,w]of[[78,60,7],[116,58,
7],[86,50,8],[108,47,8],[97,40,11],[70,68,6],[124,67,6]])tower(x,y,w,80-y);land(p,80,5,5,50,"#7cc45c","#b0e480"),land(p,85,8,3,40,"#5aa84c","#8cd068");for(let y=78;y<B;y++){let z=2+
(y-78)*1.45,m=97+Math.sin((y-78)/4.2)*9*(1-(y-78)/26);for(let i=-z;i<=z;i++){let row=Math.floor(Math.sqrt(y-77)*3.2),e=Math.abs(i)>z-1;p.put(m+i,y,e?"#a87820":mod(i/(.5+z*.05)+row*
3,6)<1?"#d8a030":hash(Math.floor(i/4)+row*7)>.6?"#ffe888":"#f8d050")}}for(let k=0;k<across(150);k++){let y=84+hash(k*5)**.8*(B-85),x=along(hash(k*3)),z=3+(y-78)*1.45,m=97+Math.sin(
(y-78)/4.2)*9*(1-(y-78)/26);if(Math.abs(x-m)<z+1)continue;let s=y>93?3:2;p.rect(x,y,s,2,"#e8403c"),p.put(x,y,"#ff8a70"),s>2&&p.put(x+1,y+1,INK)}return p}function oldtown(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#141830","#1e2444","#2c3258","#40426c","#5c5480"],84);let cl=["#6c6c98","#54567f","#40446a","#303656"];high(p,cl),puff(p,[[108,36,6],[119,32,9],[132,
35,8],[142,39,5]],cl,42),puff(p,[[14,40,7],[25,36,9],[176,30,8],[186,33,7]],cl,44),disc(p,70,33,9,"#f4ecc4"),disc(p,69,32,7,"#fffce4"),puff(p,[[60,39,4],[68,38,5],[77,40,4]],cl,43);
let spire=(x,y,w,h,c)=>p.part(t=>{for(let j=0;j<h;j++)t.rect(x-w/2*(j/h)**1.2,y-h+j,w*(j/h)**1.2+1,1,c);t.rect(x-w/2+1,y,w-1,95-y,"#4a4468"),t.rect(x-w/2+1,y,2,95-y,"#6c648c");for(let s of[
-1,1])for(let j=0;j<h*.4;j++)t.rect(x+s*w/2-j/(h*.4)*1.5,y-h*.4+j,j/(h*.4)*3+1,1,c)},"#1a1a34");spire(122,56,11,26,"#2c2c50"),spire(136,56,11,26,"#2c2c50"),p.rect(121,60,2,5,"#ffd0\
70"),p.rect(135,60,2,5,"#ffd070"),spire(20,60,12,24,"#2c2c50");let H=[["#6a5478","#8c4850"],["#4f5c80","#6c3c4c"],["#7a5c6c","#5c4468"],["#5a6a78","#84484c"]];each(20,(x,k)=>{let[c,
r]=H[mod(k*3,4)],y=70-hash(k*5)*8,w=20;p.part(t=>{if(t.rect(x,y,w,B-y,c),k%2)for(let j=0;j<12;j++)t.rect(x+10-((j>>2)*3.4+2),y-12+j,(j>>2)*6.8+4,1,c);else for(let j=0;j<12;j++)t.rect(
x+9-j*.86,y-12+j,2+j*1.72,1,j%3===2?mix(r,INK,.3):r);t.rect(x+w-2,y,2,B-y,mix(c,INK,.3))}),k%2&&p.rect(x+9,y-5,2,4,"#ffd880");for(let j=y+4;j<88;j+=9)for(let i of[3,12]){let on=hash(
k*7+j+i)>.5;p.rect(x+i-1,j-1,6,7,INK),p.rect(x+i,j,4,5,on?"#ffd070":"#28304c"),p.rect(x+i+2,j,1,5,INK)}});for(let y=93;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===93?"#7c7c9c":mod(x+
(mod(y,6)>2?4:0),8)===0||y%3===0?"#34385a":hash((x>>3)+(y>>1)*5)>.7?"#5c6080":"#4a4e70");return p}function starry(more,{up,down,on=1}={}){let p=sheet(more,up,down),C=["#142a6c","#1\
f4494","#2f62b4","#4c86c8","#7cb0d8","#b8d8e0"],whirl=[[88,44,15,1],[66,52,9,-1],[118,50,10,-1],[18,40,13,1],[178,50,12,-1]],lights=[[56,32,6],[76,26,4],[108,28,5],[122,38,4],[48,54,
4],[8,24,5],[164,28,5],[186,36,4]],moon2=[140,34,9];for(let y=T;y<90;y++)for(let x=L;x<R;x++){let ph=y*.55+Math.sin(x/15+y/22)*4.2,glow=0;for(let[a,b,r,s]of whirl){let d=Math.hypot(
x-a,(y-b)*1.15);if(d<r*1.6){let m=Math.max(0,Math.min(1,(r*1.6-d)/(r*.7)));ph=ph*(1-m)+(d*.75-Math.atan2(y-b,x-a)*s*1.6+20)*m}}let c=C[Math.min(4,Math.floor(mod(ph+rough(x+y*3,5,9)*
1.4,5)))];for(let[a,b,r]of[...lights,moon2]){let d=Math.hypot(x-a,y-b)/r;d<2&&(glow=Math.max(glow,2-d)),d<2&&(c=d<.55?"#fffbd0":d<1?"#ffd84c":mod(Math.floor(d*5+hash(Math.floor(Math.
atan2(y-b,x-a)*3))*2),2)?d<1.5?"#f0e088":"#a8d0c8":C[2+Math.floor(d)])}p.put(x,y,c)}disc(p,144,32,6.5,"#e8b83c"),disc(p,140,34,1,"#ffd84c");let hills2=["#1c3a78","#24508c","#183060"];
for(let k=0;k<3;k++)for(let x=L;x<R;x++){let y=Math.round(80+k*5-rough(x,k*4+2,34)*14);for(let j=y;j<B;j++)p.put(x,j,j===y?"#5c94c0":mod(j+Math.round(rough(x,k+3,12)*5),4)===0?mix(
hills2[k],"#7cb0d8",.35):hills2[k])}each(9,(x,k)=>{let h=5+hash(k)*4,y=93-hash(k+4)*3;p.rect(x,y-h,8,h+3,k%2?"#2c4c78":"#3c5c80");for(let j=0;j<4;j++)p.rect(x-1+j,y-h-j,10-j*2,1,k%
3?"#4c3c5c":"#2c3c5c");p.rect(x+2,y-h+3,2,2,"#ffc848"),hash(k+9)>.5&&p.rect(x+5,y-h+3,2,2,"#ffe080")});for(let j=0;j<22;j++)p.rect(108-j/22*1.6,68+j,1+j/22*3.2,1,"#2c4470");land(p,
97,3,3,24,"#143050","#3c7c8c","#245c6c");for(let[x,h,w]of[[52,58,7],[60,34,4]])for(let j=0;j<h;j++){let v=j/h,q=w*Math.sin(Math.min(1,v*1.25)*1.5)*(.8+Math.sin(j/3.2)*.16);for(let i=-q;i<=
q;i++)p.put(x+i+Math.sin(j/6)*1.4,100-h+j,mod(Math.floor(i*1.3+Math.sin(j/4)*2),3)===0?"#2f5c4c":i>q*.5?"#0c1c24":"#17382f")}if(on<1){let edge2=24+on*148;for(let y=T;y<B;y++)for(let x=L;x<
R;x++){if(x<edge2+(hash(y>>1)-.5)*12)continue;let hill2=Math.abs(y-80+rough(x,2,34)*14)<.6||Math.abs(y-90+rough(x,10,34)*14)<.6,round=Math.abs(Math.hypot(x-moon2[0],y-moon2[1])-11)<
.6||Math.abs(Math.hypot(x-88,y-44)-12)<.5;p.put(x,y,(hill2||round)&&hash(x*3+y*5)>.25?"#a89a88":(x+y)%2===0&&y%2===0?"#e4d8bc":"#efe6cf")}}return p}function birches(more,{up,down}={}){
let p=sheet(more,up,down);sky(p,["#1c2a44","#2a3c58","#3c546c","#58747c","#7c988c"],94),disc(p,122,36,11,"#e8e4c0"),disc(p,121,35,9,"#faf6da"),each(7,(x,k)=>p.rect(x+hash(k)*5,T,1+
(k&1),90-T,"#486474")),each(14,(x,k)=>spruce(p,x+hash(k)*8,90,26+hash(k+3)*16,"#2c4a50",{wide:.7}));let birch=(x,w,s)=>{for(let j=T;j<96;j++){let q=x+Math.sin(j/17+s)*1.5,f=j>90?(j-
90)*.4:0;for(let i=-w-f;i<=w+f;i++)p.put(q+i,j,i<-w*.3?"#f4f0e8":i>w*.5?"#98a0a8":"#d4d4d0");p.put(q-w-f-1,j,INK),p.put(q+w+f+1,j,INK)}for(let j=T;j<94;j+=5){let k=hash(j*3+s),q=x+
Math.sin(j/17+s)*1.5;p.rect(q+(k>.5?-w:0),j+k*3,w*(.6+k),1,"#3a3c44"),k>.7&&p.rect(q-1,j+k*3+1,3,1,"#3a3c44")}};for(let[x,w,s]of[[52,3,1],[68,2,4],[140,3,7],[148,2,2],[30,3,5],[10,
3,8],[168,3,3],[188,3,9]])birch(x,w,s);for(let k=0;k<across(230);k++){let x=along(hash(k*3)),y=T+hash(k*7)**1.3*(34-T);p.rect(x,y,2,1,["#d8b048","#b88c3c","#e8cc6c","#8a8c48"][k%4])}
land(p,92,4,3,30,"#3a4c40","#6c8460","#4c6050"),tufts(p,34,92,B-1,["#24342c","#58744c","#94a868"],{seed:5});for(let[x,y]of[[62,98],[132,97],[20,98],[178,99]])p.part(t=>{t.rect(x,y-
3,3,4,"#f0e8d8"),t.ell(x+1,y-4,4,2.4,"#d84038")}),p.put(x-1,y-5,"#fff0e8"),p.put(x+3,y-4,"#fff0e8");return p}function stormsea(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["\
#2a3240","#3a4654","#50606a","#6e8484","#98a898","#c8c8a4"],76);let cl=["#7c8890","#606c78","#485460","#343e4c"];each(14,(x,k)=>puff(p,[[x,26+hash(k)*7,9],[x+7,30+hash(k+2)*7,7]],cl,
999)),p.rect(L,T,R-L,22-T,cl[3]),each(15,(x,k)=>puff(p,[[x+4,19+hash(k+7)*5,8]],cl,999));for(let o of[0,1])p.line([[138+o,38],[134+o,47],[139+o,48],[132+o,62]],o?"#ffe890":"#fffbe0");
let wave=(y0,tall,long,seed,c,d,e)=>{for(let x=L;x<R;x++){let u=mod(x/long+seed,1),y=Math.round(y0-tall*(u<.7?(u/.7)**2:((1-u)/.3)**1.4)-rough(x,seed,9)*2);for(let j=y;j<B;j++)p.put(
x,j,j<y+2?u>.35&&u<.86?"#eef6f8":e:mod(j-y+Math.round(rough(x,seed+4,14)*5),7)===0?e:j>y+9?c:d)}};wave(76,7,34,.2,"#3c5c70","#4c7084","#7ca0ac"),wave(83,9,46,.62,"#2c4a62","#3a6078",
"#6a94a4"),wave(93,9,58,.1,"#203a54","#2c5068","#5a8498");for(let k=0;k<across(110);k++){let x=along(hash(k*3)),y=24+hash(k*7)*70;for(let j=0;j<5;j++)p.put(x-j,y+j,"#c0d4dc70")}return p}
function arctic(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#080e28","#0e1a3c","#142a50","#1c4060","#2a5c74"],82),stars(p,60,66,["#ffffff","#b0d4f0","#5c80a8"],81);for(let[
y0,tall,seed,c]of[[52,26,3,["#50f0a0","#38c890","#2f8c98","#3c5ca8"]],[40,20,8,["#70f4b8","#40b8a0","#4470b0","#5c4c98"]]])for(let x=L;x<R;x++){let m=y0-14+rough(x,seed,42)*26,k=tall*
(.5+rough(x,seed+5,6)*.9);for(let j=0;j<k;j++){let v=j/k;th(x,m-j)>v*1.15-.1&&p.put(x,m-j,c[Math.min(3,Math.floor(v*4))]+(v<.3?"c0":"80"))}}mountains(p,{tops:chain(12,16,26,1.5),base:84,
to:88,c:"#5c7ca8",seed:7,cap:.9,snow:"#d0ecf8"}),land(p,88,5,4,60,"#a8cce4","#e4f8fc","#c0dcee"),ripples(p,16,90,B-1,"#eefafe","#7ca8cc",{seed:3});for(let[x,y,w,h]of[[50,93,13,14],
[144,94,15,18],[12,94,14,16],[182,94,12,14]])p.part(t=>t.poly([[x-w/2,y],[x-w*.3,y-h*.7],[x,y-h],[x+w*.35,y-h*.5],[x+w/2,y]],"#8cc4e4"),"#2c5078"),p.poly([[x,y-h+1],[x-w*.26,y-h*.66],
[x-w*.36,y-1],[x-1,y-1]],"#d4f0fa");return p}function canyon(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#3f94dc","#62aae4","#90c4ea","#c0dce4","#f0e4c4","#ffdca4"],86);let cl=[
"#ffffff","#fff4e4","#ecdcd8","#ccc0d0"];high(p,cl),puff(p,[[118,30,4],[126,27,7],[136,30,5]],cl,34),puff(p,[[20,38,5],[29,35,7],[176,40,6]],cl,43);let butte=(x,y,w,base,c)=>{let bands=[
c,mix(c,"#5a2430",.22),mix(c,"#ffe0b0",.22),mix(c,"#5a2430",.1)];for(let j=y;j<base;j++){let v=(j-y)/(base-y),half=w*(v<.55?1:1+(v-.55)*1.7)+rough(j,x,5)*2-1;for(let i=-half;i<=half;i++){
let k=bands[mod(Math.floor((j+rough(x+i,4,14)*4)/4),4)],crack=v<.6&&mod(Math.round(i+rough(j,x+3,9)*2),7)===0;p.put(x+i,j,j===y?mix(c,"#fff0d0",.5):crack?mix(k,"#5a2430",.4):i>half*
.35?mix(k,"#5a2450",.34):i<-half*.7?mix(k,"#ffe8c0",.25):k)}}};for(let[x,y,w]of[[88,62,9],[112,58,6],[160,60,12],[30,60,10]])butte(x,y,w,80,"#d8a08c");for(let[x,y,w]of[[58,45,10],[
142,42,12],[4,48,12],[190,46,12]])butte(x,y,w,86,"#d0704c");land(p,84,3,4,50,"#d88c58","#f8c488"),land(p,93,6,3,40,"#c87444","#f0b070","#b0603a"),ripples(p,14,94,B-1,"#e8a468","#a4\
5a38",{seed:8});for(let[x,y,h]of[[66,90,9],[128,89,8],[24,91,10],[172,90,9]])p.rect(x,y-h,2,h,"#4c8450"),p.rect(x,y-h,1,h,"#7cb468"),p.rect(x-3,y-h+3,1,3,"#7cb468"),p.rect(x-3,y-h+
5,3,1,"#4c8450"),p.rect(x+4,y-h+2,1,3,"#4c8450"),p.rect(x+2,y-h+4,3,1,"#4c8450");return p}function volcano(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#1c1226","#321a34","\
#541f3c","#842c3e","#bc483a","#ec7c3c"],84);let smoke2=["#a86458","#74424c","#4c2c40","#321e32"];for(let k=0;k<7-T/6;k++){let y=40-k*6,r=5+k*1.5,q=124+k*3+(hash(k)-.5)*6;puff(p,[[q,
y,r],[q+r,y-3,r*.8],[q-r*.9,y+1,r*.8]],smoke2,999)}let cone=(m,top,wide2,c,d,base)=>{for(let y=top;y<base;y++){let h=7+(y-top)**1.12*wide2;for(let i=-h;i<=h;i++)p.put(m+i,y,i<-h*.72+
rough(y,m,7)*6?mix(c,"#ff9a60",.3):hash(i*1.7+(y>>1)*5)>.86||i>h*.3?d:c)}};cone(40,60,1.1,"#4c2a3c","#3a2030",90),cone(178,56,1.1,"#4c2a3c","#3a2030",90),cone(124,44,.95,"#3c2434",
"#2a1826",90),p.glow(124,43,24,18,"#ff8030",.8),p.rect(117,43,15,2,"#ffd860");for(let[a,s,w]of[[-3,1,3],[4,4,2],[0,7,2]])for(let y=44;y<90;y++){let x=124+a*(1+(y-44)/12)+Math.sin(y/
5+s)*2;p.rect(x,y,w,1,"#ff7a28"),p.put(x+(w>>1),y,"#ffe070")}for(let k=0;k<26;k++){let a=hash(k)*3.1,r=6+hash(k*3)*26;p.rect(124+Math.cos(a)*r,42-Math.sin(a)*r*.9,1+k%2,1+k%2,k%3?"\
#ffb040":"#fff0a0")}land(p,89,4,5,30,"#2c1c2a","#6c3c40","#3c2834");for(let y=95;y<B;y++)for(let x=L;x<R;x++){let l=hash(Math.floor((x+y*5)/7)+y*11);p.put(x,y,y===95?"#ffe880":l>.8?
"#ffd050":l>.45?"#ff9434":"#f06a24")}for(let[x,w]of[[54,12],[142,14],[90,8],[16,12],[180,12]])p.ell(x,97,w,2,"#2c1c2a"),p.rect(x-w*.7,95,w*1.2,1,"#7c4844");return p}function boardwalk(more,{
up,down}={}){let p=sheet(more,up,down);sky(p,["#24205c","#443078","#7a4090","#b8588c","#f08080","#ffb878"],72),stars(p,24,34,["#ffffff","#d8b8f4","#9080c8"],17),disc(p,97,66,15,"#f\
fd890"),disc(p,97,66,12,"#fff2c0"),sea(p,70,["#c0688c","#84508c","#543c80"],["#ffc8a0","#d888a0"],.82),path(p,97,71,"#ffe0a8",6);let palm2=(x,y,h,s)=>{for(let j=0;j<h;j++)p.rect(x+
Math.sin(j/h)*s*8,y-j,3,1,mod(j,4)===0?"#2c1c3c":"#4c2c4c");let a=x+Math.sin(1)*s*8+1;for(let[dx,dy]of[[-14,5],[-13,-3],[-6,-9],[6,-9],[13,-3],[14,5]])for(let k=0;k<=14;k++){let u=k/
14,q=a+dx*u,r=y-h+dy*u+u*u*7;p.rect(q,r,2,1,"#3c5c5c");for(let j=1;j<4*Math.sin(u*3);j++)p.put(q,r+j,"#24383f")}};for(let y=84;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y<86-rough(x,3,
20)*3?"#ffd8c0":hash(x*3.1+y*7.3)>.94?"#ffd0a0":y<88?"#c88878":"#e0a080");ripples(p,14,90,B-1,"#ffc89c","#b87070",{seed:5}),palm2(50,92,46,1),palm2(146,92,50,-1),palm2(6,92,44,1),palm2(
188,92,46,-1);for(let x=L;x<R;x++){let y=42+Math.sin(mod(x-57,80)/80*Math.PI)*9;p.put(x,y,"#2c1c3c"),mod(x,8)===0&&(p.glow(x,y+2,5,5,["#ffd860","#70e0ff","#ff80b0"][mod(x>>3,3)],.7),
p.rect(x,y+1,2,2,["#ffe890","#a8f0ff","#ffb0d0"][mod(x>>3,3)]))}return p}function pasture2(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#18204c","#242e66","#364480","#5464a\
0","#8090bc"],80),stars(p,60,60,["#ffffff","#b8c4f8","#7080c0"],71),p.ell(66,34,15,15,"#d8d8ff28"),disc(p,66,34,10,"#fff2c4"),disc(p,70,31,8.5,"#2a3670");let cl=["#a8b4e0","#8090c8",
"#6070ac","#4a5894"];high(p,cl),puff(p,[[116,36,5],[125,33,8],[136,35,6]],cl,40),puff(p,[[14,48,5],[23,45,7],[172,48,6],[181,45,8]],cl,52),land(p,76,3,14,60,"#3c5c84","#6484a8"),land(
p,84,8,10,50,"#2f5470","#5c8c98");let sheep=(x,y)=>{p.ell(x,y,4,2.4,"#dce4f8"),p.rect(x-2,y-2,4,1,"#ffffff"),p.rect(x+3,y-1,2,2,"#2c3454"),p.rect(x-2,y+2,1,2,"#2c3454"),p.rect(x+2,
y+2,1,2,"#2c3454")};for(let[x,y]of[[54,79],[80,82],[128,76],[144,81],[20,80],[174,79]])sheep(x,y);land(p,92,5,4,40,"#2c5c54","#64a078","#3a6c5e"),each(11,x=>{p.rect(x,84,3,11,"#8c7\
c94"),p.rect(x,84,1,11,"#b8a8bc"),p.rect(x,95,3,1,"#1c3c40")});for(let y of[86,90])full(p,y,1,"#a898b0"),full(p,y+1,1,"#6c5c78");return tufts(p,34,95,B-1,["#1c4040","#4c8468","#88b\
c88"],{seed:9}),p}function deck3(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#2c2a5c","#5a3c74","#98507c","#d86c6c","#f89c5c","#ffd078"],78),disc(p,66,62,18,"#ffb060"),disc(
p,66,62,14,"#ffe08c"),disc(p,66,62,11,"#fff8d8"),streaks(p,[[44,40,30],[92,32,34],[112,48,26],[10,48,26],[160,38,30]],["#ffb488","#c8687c"]),high(p,["#ffc8a0","#e88c84","#a85c80","\
#6c4474"]),sea(p,74,["#c86c6c","#84507c","#4c3c70"],["#ffd08c","#e8907c"],.82),path(p,66,75,"#ffe4a0",6),p.part(t=>{t.rect(126,62,22,24,"#5c6480"),t.rect(126,62,5,24,"#8088a4"),t.rect(
129,52,15,10,"#5c6480"),t.rect(129,52,4,10,"#8088a4"),t.rect(135,36,2,16,"#5c6480"),t.rect(130,42,12,2,"#5c6480"),t.rect(131,38,3,3,"#8088a4")}),p.rect(130,55,13,3,"#ffd890");for(let x of[
133,137,141])p.rect(x,55,1,3,INK);p.rect(136,34,2,2,"#ff5a5a"),p.part(t=>{t.rect(134,70,2,8,"#f4f0ff"),t.rect(138,70,6,2,"#f4f0ff"),t.rect(142,70,2,8,"#f4f0ff"),t.rect(138,76,6,2,"\
#f4f0ff"),t.rect(138,70,2,8,"#f4f0ff")},"#5c6480");for(let y=86;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===86?"#98a0b8":y===87?INK:mod(x+(y-87)*2,26)===0?"#40465e":hash(x*3+y*7)>.95?
"#6c7490":"#50566f");for(let x=97-Math.ceil((97-L)/20)*20;x<R;x+=20)p.rect(x,98,12,2,"#f0e4b8");return each(16,x=>{p.glow(x,89,5,4,"#70e0ff",.6),p.rect(x,89,2,1,"#b8f4ff")}),p}function airfield(more,{
up,down,on=0}={}){let p=sheet(more,up,down);sky(p,["#262b48","#30365a","#3d4469","#4d5478","#626a8c","#7a819e"],84),p.glow(120,34,24,22,"#fff4c8",.34),disc(p,120,34,8,"#fff3c4"),disc(
p,121,35,6,"#fffbe6"),streaks(p,[[118,40,34],[58,30,40],[84,46,30],[4,38,40],[160,32,34]],["#6a7296","#555c80"]);for(let x=L;x<R;x++){let y=78-Math.round(rough(x,5,30)*5);for(let j=y;j<
86;j++)p.put(x,j,"#565d80")}let hangar=(x,w)=>p.part(t=>{for(let i=0;i<w;i++){let h=11+Math.round(9*Math.sqrt(Math.max(0,1-((i-w/2)/(w/2))**2)));t.rect(x+i,88-h,1,h,i%6?"#474d6c":"\
#3f4562"),t.rect(x+i,88-h,1,2,"#7d84a6")}t.rect(x+7,77,w-14,11,"#ffd98a"),t.rect(x+7,77,w-14,2,"#c99a5c");for(let i=13;i<w-8;i+=7)t.rect(x+i,77,1,11,"#a87e50")});hangar(30,42),hangar(
-24,42),hangar(196,42),p.part(t=>{t.rect(134,60,8,28,"#4c5272"),t.rect(134,60,2,28,"#7d84a6"),t.rect(130,50,16,9,"#ffe6a0");for(let x of[134,138,142])t.rect(x,50,1,9,"#5a5470");t.rect(
129,47,18,3,"#5c6384"),t.rect(129,59,18,2,"#3f4562"),t.rect(138,41,1,6,"#7d84a6")}),p.glow(138,40,8,7,"#ff6a5a",.7),p.rect(137,39,3,2,"#ff9a86");for(let y=86;y<B;y++)for(let x=L;x<
R;x++)p.put(x,y,y===86?"#8088a6":hash(x*.5+y*9.1)>.9?"#535a78":y<91?"#454b69":"#3b415d");if(each(18,x=>{p.glow(x,89,6,4,"#ffd87a",.6),p.rect(x,88,2,2,"#fff0b8"),p.rect(x,91,2,1,"#c\
8a866"),p.rect(x,93,1,2,"#8a7a66")}),on<1){let x0=62+124*on,rise=Math.max(0,Math.min(1,(on-.12)/.8)),y0=78-66*rise*rise*(3-2*rise),nose=(on<.12?.16*(1-on/.12):0)+.26*Math.min(1,rise*
4),at=u=>y0-u*nose;p.part(t=>{for(let u=-20;u<=18;u++){let h=u>15?4:u>12?6:u>-6?8:u>-13?6:4,y=Math.round(at(u)-h/2);t.rect(x0+u,y,1,h,"#b4bccd"),t.rect(x0+u,y,1,2,"#eef2f8"),t.rect(
x0+u,y+h-1,1,1,"#7c86a0")}for(let u=-21;u<-14;u++)t.rect(x0+u,Math.round(at(u)-3-Math.min(8,(-13-u)*1.5)),1,4+Math.min(8,(-13-u)*1.5),"#c8505a");for(let u=-23;u<-13;u++)t.rect(x0+u,
Math.round(at(u)),1,2,"#8c96b0")});for(let u of[-9,-5,-1,3,7])p.rect(x0+u,Math.round(at(u)-2),2,2,"#ffe08a");p.rect(x0+13,Math.round(at(13)-2),3,2,"#39405c"),p.part(t=>{for(let u=-7;u<
9;u++)t.rect(x0+u,Math.round(at(u)+2),1,3,u>5?"#eef2f8":"#8c96b0");for(let u=5;u<12;u++)t.rect(x0+u,Math.round(at(u)+2),1,4,"#6b748e");rise<.3&&t.rect(x0+4,Math.round(at(4)+5),3,4,
"#39405c")});let long=Math.round(on*24)%2;p.rect(x0+13,Math.round(at(13)+(long?-2:1)),1,long?12:6,"#ffffffb0")}for(let[x,y,w]of[[48,82,34],[108,79,30],[128,86,28],[66,91,26],[4,80,
38],[166,82,36]])p.rect(x,y,w,2,"#a4aac470"),p.rect(x+5,y-1,w-13,1,"#a4aac470"),p.rect(x+3,y+2,w-9,1,"#a4aac450");return p}var outings_exports={};__export(outings_exports,{citadel:()=>citadel,crossing:()=>crossing,western:()=>western});var WHITE="#ffffff",each2=(gap,fn)=>{for(let k=Math.floor((L-97)/gap)-1;97+k*gap<R+gap;k++)fn(97+k*gap,k)};function crossing(more,{up,down}={}){let p=sheet(more,up,down),FAR=66,MID=97;
sky(p,["#4a9ce0","#6cb2ea","#92c8f0","#b8dcf4","#dceef4"],FAR);let cl=[WHITE,WHITE,"#e2eef8","#bcd4ea"];high(p,cl),puff(p,[[86,32,4],[93,29,6],[102,31,5]],cl,35),puff(p,[[112,45,3],
[118,43,4.5],[125,45,3]],cl,47),each2(9,(x,k)=>crown(p,x,FAR-5-hash(k+2)*3,8,mix("#5a9a78","#b8dce4",.35),k,.8));for(let y=FAR;y<B;y++){let d=y-FAR,road=3+d*2.35,kerb=road+1+d*.12,
walk=kerb+2+d*.95;for(let x=L;x<R;x++){let far=Math.abs(x-MID);p.put(x,y,far<road?hash(x*3.3+y*9.1)>.94?"#84849a":far>road-1-d*.1?"#62627a":"#737389":far<kerb?"#f0eadc":far<walk?mod(
Math.round((x-MID)*14/(d+6)),7)===0||d>4&&mod(y,6)===0?"#b8ae9e":"#d2c9b8":hash(x*1.7+y*5.3)>.8?"#6cb058":"#4f9450")}}for(let[y,h]of[[69,1],[72,2],[77,2]])p.rect(MID,y,1,h,"#f4f2ea");
let house2=(x,y,w,h,side)=>{p.part(t=>{t.rect(x,y,w,h,"#f6f0e2"),t.rect(side<0?x+w-4:x,y,4,h,side<0?"#d4ccbe":WHITE),t.rect(x-1,y,w+2,2,"#d8d0c0"),t.rect(x-1,y,w+2,1,WHITE),t.rect(
x,y+(h>>1),w,1,"#d0c6b4"),t.rect(x+4,y-6,5,6,"#b0604a"),t.rect(x+4,y-6,1,6,"#d08468"),t.rect(x+3,y-7,7,1,"#8a4436")},"#6a6478");for(let i=x+4;i<x+w-4;i+=7)for(let j of[y+4,y+(h>>1)+
4])p.rect(i-1,j-1,5,8,WHITE),p.rect(i,j,3,6,"#54789c"),p.rect(i,j,1,6,"#a4cce6"),p.rect(i,j+3,3,1,WHITE)};house2(118,45,28,32,1),house2(44,48,24,30,-1),house2(-6,42,36,40,-1),house2(
168,40,38,42,1);for(let[x,y,h,r,k]of[[82,70,17,6,3],[111,70,16,6,5],[76,74,26,9,2],[117,74,25,9,6],[64,80,41,14,4],[132,80,39,14,8],[42,88,62,21,7],[156,88,60,20,9],[2,90,60,22,11],
[196,90,64,22,12]])tree(p,x,y,h,r,"#3f8a48",{bark:"#6a4c3c",seed:k,flat:.86,...h<30&&{ink:"#2f5c48"}});for(let s of[-1,1])for(let d=11;d<100+more;d++){let x=MID+s*(d+15),y=Math.round(
FAR+5+d*.27),h=Math.round(3+d*.09);p.rect(x,y,1,h,d%9===0?"#cfc6b6":"#ebe4d6"),p.put(x,y,WHITE),p.put(x,y+1,"#c4baa8"),p.put(x,y+h,"#5c5468")}let car=(x,y,k,c,plate)=>{let[a,b,d,e]=tones(
c);p.part(t=>{t.ell(x,y-9*k,6.4*k,5.4*k,b),t.rect(x-9*k,y-7*k,18*k+1,4.6*k,b),t.ell(x,y-6*k,6*k,3.4*k,d),t.rect(x-9*k,y-7*k,5*k,1,e),t.rect(x+4*k,y-7*k,5*k+1,1,d),t.rect(x-9*k,y-3*
k,18*k+1,1,a),t.rect(x-8*k,y-2.4*k,4*k,2.4*k+1,"#2c2838"),t.rect(x+4*k+1,y-2.4*k,4*k,2.4*k+1,"#2c2838"),t.rect(x-4.4*k,y-12.4*k,8.8*k+1,4*k,"#4c6c90"),t.rect(x-4.4*k,y-12.4*k,3*k,1,
"#c8e6f6")});for(let s of[-1,1])p.rect(x+s*7*k-1,y-5.6*k,2,2,"#ffe9a0");plate&&p.rect(x-3,y-3,7,2,"#f4f0e0")};car(110,77,.6,"#4a5a86"),car(60,87,1.1,"#efe9dc",!0);for(let y=86;y<B;y++){
let d=(y-FAR)/31;for(let x=L;x<R;x++){let v=(x-MID)/d/11.5;y>86&&Math.abs(x-MID)<1+(y-FAR)*2.35&&mod(v+.28,1)<.56?p.put(x,y,hash(x*2.1+y*4.7)>.95?"#d8d6d0":y>95?WHITE:"#f4f2ec"):y===
86&&Math.abs(x-MID)<(y-FAR)*2.3&&mod(x-MID,5)<2&&p.put(x,y,"#c4c4d0")}}return p}function citadel(more,{up,down}={}){let p=sheet(more,up,down);sky(p,["#4c9ee0","#70b4ea","#98ccf0","\
#c0e0f4","#e0f0f4"],72);let cl=[WHITE,WHITE,"#e4eef6","#c0d6ea"];high(p,cl),puff(p,[[128,33,4],[135,30,6],[144,32,5]],cl,36),mountains(p,{tops:chain(5,34,40,1.4),base:78,to:84,c:"#\
8fb4c4",seed:4,cap:.3,haze:["#d8ecf2",52]}),mountains(p,{tops:chain(9,24,31,1.3),base:82,to:88,c:"#6a9c94",seed:8,snow:null,haze:["#d0e8ea",66]});let peak=(m,top,foot,wide2,seed,lean=0)=>{
for(let y=top;y<foot;y++){let v=(y-top)/(foot-top),reach=s=>wide2*(.05+.5*v**.72+.45*v**3)+(rough(y,seed+s,6)-.5)*9*Math.min(1,v*5),l=-Math.round(reach(0)),r=Math.round(reach(4)),ridge=lean*
v*wide2+(rough(y,seed+8,7)-.5)*12*v;for(let i=l;i<=r;i++){let x=m+i,side=(i-ridge)/(wide2*(.2+v)),gully=rough(x+y*(i<ridge?.55:-.55),seed+3,6),cliff=rough(x*1.6,seed+6,6)*.6+rough(
y,seed+9,8)*.55>.72&&v>.06&&v<.8,tone=side<0?gully>.66?2:gully<.3?0:1:gully>.7?2:3;p.put(x,y,i===l&&v<.85?"#a8d07c":cliff?["#d0d4c4","#b0b8ac","#8c9894","#66747c"][tone]:["#84bc6c",
"#5c9c54","#40804e","#2c604c"][tone])}}};peak(100,24,92,44,5,.1),peak(62,54,92,24,11,.1);let mist=["#ffffff","#f8fcfe","#e8f2f6","#d4e6ee"];for(let[x,y,k]of[[18,75,1],[52,77,.8],[140,
74,1],[172,77,1.1],[118,79,.6]])puff(p,[[x-12*k,y,3*k],[x-5*k,y-2*k,5*k],[x+4*k,y-k,4.4*k],[x+13*k,y+k,3.4*k],[x+20*k,y+1.4*k,2.4*k]],mist,y+3*k);let terrace=(y,h,from,to)=>{for(let x=Math.
max(L,from);x<Math.min(R,to);x++){p.put(x,y-1,hash(x*3.7+y)>.6?"#a8dc78":"#84c460"),p.put(x,y,"#6cb054"),p.put(x,y+1,"#3e7c48");for(let j=2;j<h;j++){let[edge2,own,,dy]=cell(x,y+j,5,
3,y,.35);p.put(x,y+j,edge2<.9?"#6c6a7c":dy<-.5?"#c8c4d0":own>.6?"#b0acba":"#9c98a8")}}},ruin=(x,y,w,h,door=!0)=>{let top=i=>y-h-Math.round(Math.max(0,w*.42-Math.abs(i-(w-1)/2)*.84));
if(p.part(t=>{for(let i=0;i<w;i++)for(let j=top(i);j<y;j++){let[edge2,own]=cell(x+i,j,4,3,x,.35);t.put(x+i,j,j===top(i)?"#e0dce4":edge2<.8?"#858294":i>w-3?"#8c899a":own>.62?"#c4c0c\
c":"#aeaab8")}},"#3a3848"),!door)return p.rect(x+(w>>1)-1,y-h,3,4,"#3a3848");p.rect(x+(w>>1)-1,y-7,3,7,"#3a3848"),p.rect(x+(w>>1)-2,y-8,5,1,"#e0dce4")};terrace(76,8,L,42),terrace(74,
10,152,R),ruin(8,76,14,9),ruin(26,76,12,7,!1),ruin(158,74,13,8),ruin(176,74,14,10,!1),terrace(82,8,L,66),terrace(81,9,130,R),ruin(47,82,14,9),ruin(134,81,13,8),ruin(-2,83,15,9);for(let x of[
28,170])for(let k=0;k<3;k++)p.rect(x+k*6,79,3,3,"#b0acba");for(let x=60;x<140;x+=7)crown(p,x+hash(x)*4,87-hash(x*3)*3,6,"#3f8450",x,.8);for(let[x,y]of[[78,85],[122,84]])puff(p,[[x-
8,y,2.4],[x-2,y-1,3.4],[x+5,y,2.6]],mist,y+2);terrace(89,7,L,R);for(let y=96;y<B;y++)for(let x=L;x<R;x++)p.put(x,y,y===96?"#8cc864":hash(x*2.7+y*6.1)>.9?"#7cbc5c":"#5ea250");return tufts(
p,30,97,B-1,["#3c7c44","#84c460","#b8e484"],{seed:5}),p}var LETTERS={A:[".#.","#.#","###","#.#","#.#"],B:["##.","#.#","##.","#.#","##."],K:["#.#","#.#","##.","#.#","#.#"],L:["#..",
"#..","#..","#..","###"],N:["#..#","##.#","#.##","#..#","#..#"],O:[".#.","#.#","#.#","#.#",".#."],S:[".##","#..",".#.","..#","##."]},word=(p,x,y,text,c,flip)=>{let rows=[0,1,2,3,4].
map(j=>[...text].map(k=>LETTERS[k][j]).join("."));p.art(x,y,flip?rows.map(r=>[...r].reverse().join("")):rows,{"#":c})};function western(more,{up,down,flip}={}){let p=sheet(more,up,
down);sky(p,["#e88c4c","#f2a25a","#f8b86e","#fccc88","#fee0a8","#ffeec8"],78),p.ell(124,34,17,17,"#ffe8b060"),disc(p,124,34,11,"#ffeebc"),disc(p,124,34,8.5,"#fffcf0"),high(p,["#fff\
4dc","#ffe6bc","#f8c890","#e8a870"]);let mesa=(x,y,w,base,c)=>{let[a,b,d]=[mix(c,"#7a2c3a",.32),c,mix(c,"#ffe6b8",.34)];for(let j=y;j<base;j++){let v=(j-y)/(base-y),half=w*(v<.5?1:
1+(v-.5)*1.5)+rough(j,x,5)*2-1;for(let i=-half;i<=half;i++){let crack=v<.55&&mod(Math.round(i+rough(j,x+3,9)*2),6)===0,band=mod(Math.floor((j+rough(x+i,4,14)*3)/4),3)===0;p.put(x+i,
j,j===y?d:crack?mix(b,a,.7):i>half*.3?a:i<-half*.65?mix(b,d,.6):band?mix(b,a,.25):b)}}};for(let[x,y,w]of[[80,60,8],[108,64,6],[34,60,12],[166,58,10]])mesa(x,y,w,80,"#eaa470");mesa(
91,53,5,82,"#dc8450"),mesa(62,48,10,84,"#cc6a40"),mesa(12,46,12,84,"#cc6a40");for(let y=79;y<B;y++)for(let x=L;x<R;x++){let street2=Math.abs(x-97)<14+(y-79)*3.4+rough(y,3,7)*6,k=hash(
x*2.3+y*8.7);p.put(x,y,y===79?"#f6cc8c":street2?k>.95?"#d8a060":"#f0c07c":k>.9?"#c8884c":"#dea25e")}let front=(x,y,w,base,c,name,trim)=>{let[a,b,d,e]=tones(c),long=name?[...name].reduce(
(n,k)=>n+LETTERS[k][0].length+1,-1):0;if(p.part(t=>{t.rect(x,y,w,base-y,b);for(let j=y+3;j<base;j+=3)t.rect(x,j,w,1,mix(a,b,.4));t.rect(x,y,2,base-y,d),t.rect(x+w-2,y,2,base-y,a),t.
rect(x-1,y,w+2,2,trim),t.rect(x-1,y,w+2,1,mix(trim,WHITE,.4)),t.rect(x+(w>>1)-6,y-3,13,3,trim),t.rect(x+(w>>1)-6,y-3,13,1,mix(trim,WHITE,.4))}),name){let s=x+(w-long>>1);p.rect(s-3,
y+4,long+6,9,a),p.rect(s-2,y+5,long+4,7,"#faeccc"),word(p,s,y+6,name,"#7a3a22",flip)}else for(let i of[4,w-9])p.rect(x+i,y+5,5,6,a);let m=y+16;p.rect(x+(w>>1)-3,base-11,7,11,"#3c26\
20");for(let s of[0,4])p.rect(x+(w>>1)-3+s,base-8,3,5,e);for(let i of[4,w-9])p.rect(x+i-1,m+5,7,8,a),p.rect(x+i,m+6,5,6,"#5a4a50"),p.rect(x+i,m+6,5,2,"#f8dc94"),p.rect(x+i+2,m+6,1,
6,a);p.part(t=>{for(let j=0;j<3;j++)t.rect(x-2-(j>>1),m+j,w+4+(j>>1)*2,1,j?mix(trim,INK,j*.14):mix(trim,WHITE,.3))});for(let i of[-1,w-1])p.rect(x+i,m+4,2,base-m-3,a);p.rect(x-2,base,
w+4,1,a),p.rect(x-2,base+1,w+4,1,"#a86c3c")};front(112,50,34,86,"#a8683f","BANK","#7c9c8c"),front(150,47,40,88,"#b88850","SALOON","#a84c3c"),front(4,48,32,88,"#8c6a5c","","#c89c58"),
front(-34,45,34,88,"#a87048","","#6c8c9c"),R>200&&front(196,50,34,88,"#94705c","","#c89c58");for(let x of[106,39]){p.block(x-3,80,7,8,"#9a6238");for(let y of[81,86])p.rect(x-3,y,7,
1,"#54505c")}return pebbles(p,12,90,B-1,"#c08a5c",{seed:6}),ripples(p,14,92,B-1,"#fcdca0","#cc9450",{seed:8}),p}var OWN={cobble:"cave",rollo:"rainforest",bruno:"spring",gus:"pond",moby:"harbour",brick:"site",nimbo:"clouds",nook:"street",dunk:"river",mop:"pasture",lump:"sill",noodle:"dunes"},
NAMES={cave:"Lava cave",rainforest:"Rainforest",spring:"Hot spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",river:"\
Morning by the river",pasture:"Mountain pasture",sill:"Sunny windowsill",dunes:"Dunes at night",room:"Room",meadow:"Meadow",beach:"Beach",city:"City roof",desert:"Desert",woods:"Ma\
gic forest",cabin:"Northern lights",seafloor:"Sea floor",moon:"Moon",throne:"Throne room"},nameOf=scene=>NAMES[scene.split(":")[0]],TRIPS=[{id:"beach",rarity:"common"},{id:"city",rarity:"\
common"},{id:"desert",rarity:"uncommon"},{id:"woods",rarity:"uncommon"},{id:"cabin",rarity:"rare"},{id:"seafloor",rarity:"rare"},{id:"moon",rarity:"epic"}],REWARDS=[{id:"throne",reward:"\
tip"}],backsOf=pack=>[...!pack.custom&&Object.hasOwn(OWN,pack.id)?[{id:"",kind:"place",scene:OWN[pack.id]},{id:"room",kind:"room",scene:`room:${pack.id}`},{id:"meadow",kind:"meadow",
scene:"meadow"}]:[{id:"",kind:"meadow",scene:"meadow"}],...TRIPS.map(t=>({...t,kind:"trip",scene:t.id})),...REWARDS.map(t=>({...t,kind:"reward",scene:t.id}))];var DRAW={meadow,cave,river,dunes,seafloor,sill,site,pasture,throne:throneRoom};for(let id of["rainforest","spring","pond","harbour","clouds","street"])DRAW[id]=places_exports[id];
for(let id of["beach","city","desert","woods","cabin","moon"])DRAW[id]=trips_exports[id];for(let id in rooms)DRAW["room:"+id]=rooms[id];var SCENES=Object.keys(DRAW),extra=width=>Math.
max(0,Math.ceil((width-194)/2/8)*8),KEEP=12,kept=new Map;function backdrop(scene,{width=194,season="summer",dark=!1,up=0,down=0}={}){DRAW[scene]||(scene="meadow");let more=extra(width),
key=[scene,more,up,down,scene==="meadow"&&season,scene==="meadow"&&dark].join(),p=kept.get(key);return p?kept.delete(key):p=DRAW[scene](more,{season,dark,up,down}),kept.set(key,p),
kept.size>KEEP&&kept.delete(kept.keys().next().value),p}function moving(scene,f,look={}){let below=backdrop(scene,look),p=sheet(extra(look.width||194),look.up,look.down);return live[DRAW[scene]?
scene:"meadow"](p,f,below,look),p}function cut(scene,w,h,{f=0,feet=h-7,...look}={}){let o={...look,width:Math.max(w,194),up:Math.max(0,feet-97),down:Math.max(0,h-feet-7)},p=new Picture(
w,h),a=backdrop(scene,o),b=moving(scene,f,o),left=Math.floor((a.w-w)/2),top=o.up+97-feet;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=((y+top)*a.w+x+left)*4,q=(y*w+x)*4,t=b.data[i+
3]/255;for(let k=0;k<3;k++)p.data[q+k]=a.data[i+k]+(b.data[i+k]-a.data[i+k])*t;p.data[q+3]=255}return p}var stages={...stages_exports,...scenery_exports,...outings_exports},STAGES=Object.
keys(stages);function stageOf(scene,w,h,{feet=h-7,middle=w>>1,on=1,flip=!1}={}){let half=Math.max(middle,w-middle)+1,a=stages[scene](extra(half*2),{up:Math.max(0,feet-97),down:Math.
max(0,h-feet-7),on,flip}),p=new Picture(w,h),left=(a.w>>1)-middle,top=Math.max(0,feet-97)+97-feet;for(let y=0;y<h;y++)p.data.set(a.data.subarray(((y+top)*a.w+left)*4,((y+top)*a.w+left+
w)*4),y*w*4);return p}export{FEET,HIGH,NAMES,OWN,REWARDS,SCENES,SPEED,STAGES,TRIPS,WIDE,backdrop,backsOf,cut,moving,nameOf,stageOf};
