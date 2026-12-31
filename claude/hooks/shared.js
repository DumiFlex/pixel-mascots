/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{Element,INK,NAMES,Picture,TRIPS,__export,addEventListener,backsOf,cancelAnimationFrame,clearInterval,clearTimeout,crown,deflate,devicePixelRatio,document,getComputedStyle,hash,
inflate,localStorage,matchMedia,mix,puff,removeEventListener,requestAnimationFrame,setInterval,setTimeout,stageOf,stone,tones}from"./scenes.js";var DRIFTS={cobble:["campfire","marshmallow","tale"],moby:["full","load","over","ponder","proud","rush","scribe","shaken","shower","snore","sulk","teach"]},LIVELY={noodle:"bandana \
bell ticket wires scarf locket hearts chick bat noise node court".split(" "),cobble:["flowers","none","moss","clay","disco","quartz","cauldron","potion"],bruno:["goldbow","butterfl\
y"],dunk:["pond","ace","hero","devil"],mop:["cupid","super"],gus:["glitter","peacock","hen","tree"],moby:["scarf","monocle","firework","cupid","meadow","balloons"],brick:"lights ro\
cket hearts nest squirrel candle clock flowerbox castle telly chimney robot court".split(" "),nimbo:"propeller dish bulb goblin antlers frog chicks owl ghost lantern gale thunder".
split(" "),nook:"vane aerial cat washing stuck wreath lovebirds stork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fridge caped".split(" ")},WORN=[
"outfit","hat","neck","suit","face"],CALM=[...WORN,"colour","lava","dir","flip","shadow","laid"],AT=["gaze","lx","ly","settled"],calm=(pack3,o)=>Object.keys(o).every(k=>CALM.includes(
k)||o.settled&&AT.includes(k)||o[k]===void 0||o[k]===null||o[k]===!1)&&!WORN.some(k=>o[k]&&`${o[k]}`.split("+").some(x=>x.includes(":")||LIVELY[pack3.id]?.includes(x)))&&!`${o.colour||
""}`.includes(":");function round(pack3,id,f,cycles=1){if(DRIFTS[pack3.id]?.includes(id))return;let into=pack3.intro(id),loop2=pack3.total(id,2)-pack3.total(id,1);if(!(!(loop2>0)||
f<into+loop2||f>=pack3.total(id,cycles)-pack3.outro(id)-loop2))return into+loop2+(f-into)%loop2}var nameOf=v=>{if(v===null||["string","number","boolean","undefined"].includes(typeof v))
return typeof v=="string"?JSON.stringify(v):`${v}`;if(Array.isArray(v)){let l=v.map(nameOf);return l.includes("")?"":`[${l}]`}if(typeof v!="object"||Object.getPrototypeOf(v)!==Object.
prototype)return"";let s="{";for(let k in v){if(v[k]===void 0)continue;let n=nameOf(v[k]);if(!n)return"";s+=`${k}:${n},`}return s+"}"},watch=room2=>{let seen3={asked:!1},l=[];return room2.
forEach((v,i)=>Object.defineProperty(l,i,{enumerable:!0,get:()=>(seen3.asked=!0,v)})),[seen3,l]},Kept=class{constructor(w,h,x,y,wide2,inks3,dots4){Object.assign(this,{w,h,x,y,wide:wide2,
inks:inks3,dots:dots4})}get bytes(){return 120+this.dots.length+this.inks.length*4}fill(q){let{w,x,y,wide:wide2,inks:inks3,dots:dots4}=this;for(let i=0,at4=y*w+x;i<dots4.length;at4+=
w)for(let a=0;a<wide2;a++,i++)q[at4+a]=inks3[dots4[i]]}like(o){let same2=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);return this.w===o.w&&this.h===o.h&&this.x===o.x&&this.
y===o.y&&this.wide===o.wide&&same2(this.inks,o.inks)&&same2(this.dots,o.dots)}};function keep(px,w,h,ink3){let x0=w,x1=-1,y0=h,y1=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)
px[i]&&(x<x0&&(x0=x),x>x1&&(x1=x),y<y0&&(y0=y),y1=y);if(x1<0)return new Kept(w,h,0,0,0,Uint32Array.of(0),new Uint8Array);let wide2=x1-x0+1,dots4=new Uint8Array(wide2*(y1-y0+1)),inks3=[
0],at4=new Map;for(let y=y0,i=0;y<=y1;y++)for(let x=x0;x<=x1;x++,i++){let c=px[y*w+x];if(!c)continue;let n=at4.get(c);if(n===void 0){if(inks3.length>255)return null;at4.set(c,n=inks3.
length),inks3.push(ink3(c))}dots4[i]=n}return new Kept(w,h,x0,y0,wide2,Uint32Array.from(inks3),dots4)}var isKept=px=>px instanceof Kept,ROOM=Symbol("it depends on the room"),Album=class{constructor(ink3,most2=6e6){
Object.assign(this,{ink:ink3,most:most2,bytes:0,named:new Map,alike:new Map,ids:new WeakMap,count:0})}clear(){this.named.clear(),this.alike.clear(),this.bytes=0}name(pack3,id,f,o){
let{cycles,room:room2,from,mix:mix7,...look2}=o;if(from||!pack3.anims[id])return"";let n=nameOf(look2),at4=n&&calm(pack3,look2)?round(pack3,id,f,cycles):void 0;if(!n)return"";let p=this.
ids.get(pack3);return p||this.ids.set(pack3,p=++this.count),`${p} ${id} ${at4??`${f}!`} ${cycles} ${n}`}get(pack3,id,f,o){let name=!o.settled&&(o.gaze||o.lx!==void 0)||pack3.custom?
"":this.name(pack3,id,f,o);if(!name)return{drawn:pack3.draw(id,f,o)};let kept4=this.find(name);if(kept4===ROOM&&(kept4=this.find(name+=` ${o.room}`)),kept4)return{kept:kept4};let[seen3,
room2]=o.room?watch(o.room):[],drawn6=pack3.draw(id,f,room2?{...o,room:room2}:o);return seen3?.asked&&!name.endsWith(` ${o.room}`)&&(this.put(name,ROOM),name+=` ${o.room}`),{drawn:drawn6,
kept:this.put(name,keep(drawn6,pack3.W,pack3.H,this.ink))}}find(name){let x=this.named.get(name);if(x)return this.named.delete(name),this.named.set(name,x),x}put(name,x){if(x){if(x!==
ROOM){let sum2=x.x*31+x.y;for(let i=0;i<x.dots.length;i++)sum2=Math.imul(sum2,31)+x.dots[i]|0;let was=this.alike.get(sum2);was?.like(x)?x=was:(x.sum=sum2,x.names=0,this.alike.set(sum2,
x),this.bytes+=x.bytes),x.names++}for(this.named.set(name,x),this.bytes+=name.length+120;this.bytes>this.most&&this.named.size>1;){let[old,y]=this.named.entries().next().value;this.
named.delete(old),this.bytes-=old.length+120,!(y===ROOM||--y.names)&&(this.bytes-=y.bytes,this.alike.get(y.sum)===y&&this.alike.delete(y.sum))}return x}}};var NEVER=new Promise(()=>{});var now=()=>performance.now(),DAY=864e5,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),hill=t=>4*t*(1-t),mouthOf=(voice,t)=>{if(!voice?.beats)return 0;let k=(t-voice.at)/1e3;for(let[from,
long,far3]of voice.beats)if(k>=from&&k<from+long)return far3;return 0},row=(pets,x,d,space=1/0,k=.92)=>{let need=pets.reduce((n,p,i)=>n+(i?p.half+pets[i-1].half:0),0)*k,tight=need>
space?Math.max(0,space/need):1,places3=new Map;return pets.forEach((p,i)=>{i&&(x+=d*(p.half+pets[i-1].half)*k*tight),places3.set(p,x)}),places3},el=(tag,cls,parent)=>{let e=document.
createElement(tag);return e.className=cls,tag==="button"&&(e.type="button"),parent?.append(e),e},known=1,density=()=>{let n=devicePixelRatio;return n>0?known=n:known},crisp=v=>{let dpr=density();
return Math.round(v*dpr)/dpr},SIZES={small:1,medium:1.5,large:2,huge:3};function unitOf(size2){if(size2==="compact")return(unitOf("small")+unitOf("medium"))/2;let dpr=density(),n=0;
for(let k in SIZES)if(n=Math.max(n+1,Math.round(SIZES[k]*dpr)),k===size2)break;return n/dpr}var cellOf=(unit,scale=1)=>{let dpr=density();return scale===1?unit:Math.max(1,Math.round(
unit*scale*dpr))/dpr};function cutAt({left,wide:wide2,side:side2,edge:edge3,flip,low=0}){if(!side2)return low?`inset(-40px -40px ${low}px)`:"";let out2=Math.max(0,side2>0?left+wide2-
edge3:edge3-left),right=side2>0!=!!flip;return`inset(-40px ${right?out2:-40}px ${low}px ${right?-40:out2}px)`}var drop=(l,x)=>{let i=l?l.indexOf(x):-1;i>=0&&l.splice(i,1)},alone=px=>px?.
own||px;var inks=new Map,ink=c=>{let v=inks.get(c);if(v===void 0){let h=c.length<6?"#"+[...c.slice(1)].map(x=>x+x).join(""):c,at4=i=>parseInt(h.slice(i,i+2)||"ff",16);inks.set(c,v=(at4(7)<<
24|at4(5)<<16|at4(3)<<8|at4(1))>>>0)}return v},album=new Album(ink),drawn=new WeakMap,onCanvas=canvas=>drawn.get(canvas);function paint(canvas,w,h,px){if(canvas.show)return drawn.set(
canvas,{w,h,px,n:1}),canvas.show(w,h,px);let n=drawn.get(canvas)?.n||1,W6=w*n;drawn.set(canvas,{w,h,px,n}),(canvas.width!==W6||canvas.height!==h*n)&&(canvas.width=W6,canvas.height=
h*n);let x=canvas.getContext("2d"),img=x.createImageData(W6,h*n),q=new Uint32Array(img.data.buffer),to=n===1?q:new Uint32Array(w*h);if(isKept(px))px.fill(to);else for(let i=0;i<to.
length;i++)to[i]=px[i]?ink(px[i]):0;if(n>1)for(let b=0,i=0;b<h;b++){let from=b*W6*n;for(let a=0;a<w;a++,i++)to[i]&&q.fill(to[i],from+a*n,from+a*n+n);for(let k=1;k<n;k++)q.copyWithin(
from+k*W6,from,from+W6)}x.putImageData(img,0,0)}function sharp(canvas,cell){let d=drawn.get(canvas),size2=cell*density();if(!d||!(size2>0)||canvas.show)return;let even=Math.abs(size2-
Math.round(size2))<.01,n=even||size2<1?1:Math.abs(size2*2-Math.round(size2*2))<.02?Math.round(size2*2):Math.ceil(size2)*2;canvas.style.imageRendering=even?"":"auto",n!==d.n&&(d.n=n,
paint(canvas,d.w,d.h,d.px))}function sharpen(layer2){for(let c of layer2.getElementsByTagName("canvas")){let d=drawn.get(c);d&&sharp(c,parseFloat(c.style.width)/d.w)}}var STEPS=5,FAR=8,
ON_AND_ON=1e6,ABRUPT=["air","drag","shaken","land","faint","tap","slip","scared"],abrupt=(pack3,id)=>!pack3.states||!!pack3.moves?.[id]||ABRUPT.some(k=>pack3.states[k]?.includes(id)),
farApart=(a,b)=>{let was=0,other2=0;for(let i=0;i<a.length;i++)a[i]&&was++,!a[i]!=!b[i]&&other2++;return other2>was*.35},Animator=class{constructor(pack3,canvas,still3=()=>!1){Object.
assign(this,{pack:pack3,canvas,holds:still3,dress:{},id:"",opts:{},cycles:0,rate:1,f:-1,t0:0,mix:1,pic:null,from:null,done:null}),canvas.addEventListener?.("contextrestored",()=>{drawn.
delete(canvas),this.redraw=!0})}get still(){return this.holds()}get pic(){return this.picture||=this.shown&&this.pack.draw(...this.shown)}set pic(px){this.picture=px,this.shown=null}play(id,{
cycles=1,rate=1,skip=!1,on:on2=!1,stay=null,at:at4=0,...opts}={},now4=performance.now()){return this.settle(!1),this.pack.anims[id]||(id=this.pack.states.idle[0]),this.from=this.pic,
this.was=this.id,this.steps=0,this.mix=this.pic&&!this.still?0:1,skip&&(opts.lying=!0),Object.assign(this,{id,opts,on:on2,stay,rate,cycles:cycles||ON_AND_ON,f:at4-1,t0:now4-(skip?this.
pack.intro(id):at4)/this.pack.fps(id)/rate*1e3}),this.begun?.(),new Promise(ok2=>{this.done=ok2})}go(f,now4=performance.now()){this.stay=null,f!==void 0&&(this.f=f-1,this.t0=now4-f/
this.pack.fps(this.id)/this.rate*1e3,this.redraw=!0)}forget(){this.pic=this.from=null,this.mix=1}pace(rate,now4=performance.now()){rate===this.rate||!this.id||(this.t0=now4-(now4-this.
t0)*this.rate/rate,this.rate=rate)}settle(ok2){let d=this.done;this.done=null,d?.(ok2)}get length(){return this.pack.total(this.id,this.cycles)-(this.on?this.pack.outro(this.id):0)}finish(rate=2,now4=performance.
now()){if(!this.id||this.opts.laid)return!1;let p=this.pack,[into,last,thrown=1/0]=p.hold?.(this.id)||[0,1/0],round7=p.total(this.id)-p.intro(this.id)-p.outro(this.id),gets=p.intro(
this.id)+(this.opts.lying?0:into),out2=this.on?0:p.outro(this.id)+Math.max(0,round7-last),f=Math.max(0,this.f),end=this.length-out2;if(this.still||f>=end||this.opts.undo||!out2&&!p.
undo)return!1;if(p.undo&&f<gets)return this.opts={...this.opts,undo:!0},this.cycles=1,this.on=!1,this.stay=null,this.f=this.length-f-1,this.rate=Math.max(this.rate,rate),this.t0=now4-
(this.f+1)/p.fps(this.id)/this.rate*1e3,!0;if(!out2)return!1;if(f-p.intro(this.id)>=thrown)return this.stay=null,this.cycles=Math.min(this.cycles,Math.floor((f-p.intro(this.id))/round7)+
1),this.rate=Math.max(this.rate,rate),this.t0=now4-(f+1)/p.fps(this.id)/this.rate*1e3,!0;let k=Math.min(1,f/(gets||out2));return f>=(gets||out2)&&round7>0&&(this.opts={...this.opts,
cut:(f-p.intro(this.id))%round7}),this.cycles=1,this.stay=null,this.f=this.length-Math.max(1,Math.round(out2*k))-1,this.rate=Math.max(this.rate,rate),this.t0=now4-(this.f+1)/p.fps(
this.id)/this.rate*1e3,!0}step(now4,look2){let fps=this.pack.fps(this.id)*this.rate,f=Math.floor((now4-this.t0)/1e3*fps);if(this.stay&&f>=this.stay[1]){let[a,b]=this.stay,back7=Math.
ceil((f-b+1)/(b-a))*(b-a);this.t0+=back7/fps*1e3,this.f-=back7,f-=back7}let open=this.says?.(now4)||0;if(open!==this.open&&(this.redraw=!0),this.open=open,f<=this.f&&!this.redraw)return 0;
this.redraw=!1;let n=this.f<0?1:Math.max(0,f-this.f),len=this.length;if(f>this.f&&this.heard?.(this.f+1,Math.min(f,len-1)),this.open=this.says?.(now4)||0,this.f=f,f>=len){let id=this.
id;if(this.settle(!0),this.id!==id||this.f!==f)return 0}return this.draw(this.still?Math.min(len-1,this.pack.intro(this.id)+(this.pack.states?.over?.includes(this.id)?this.up:20)):
f<len?f:this.pack.anims[this.id].once||this.pack.outro(this.id)?len-1:f%len,look2),n}get up(){let p=this.pack,id=this.id;return Math.round((p.total(id)-p.intro(id)-p.outro(id))*.55)}long(f,o){
let{pack:pack3,id,from,was}=this;return!!from&&!pack3.custom&&!abrupt(pack3,id)&&!abrupt(pack3,was)&&farApart(from,pack3.draw(id,f,o))}draw(f,look2){let o={...this.dress,...this.opts,
...this.bare,...look2,cycles:this.cycles};this.open&&(o.talk=this.open),this.mix<1&&(this.steps||=this.long(f,o)?FAR:STEPS,this.mix=this.mix+1/this.steps>.999?1:this.mix+1/this.steps,
o.from=this.from,o.mix=this.mix);let{W:W6,H:H7}=this.pack;if(this.canvas.show)return this.pic=this.pack.draw(this.id,f,o),this.shown=[this.id,f,o],paint(this.canvas,W6,H7,this.pic);
let{drawn:px,kept:kept4}=album.get(this.pack,this.id,f,o);this.pic=px,this.shown=[this.id,f,o],(!kept4||drawn.get(this.canvas)?.px!==kept4)&&paint(this.canvas,W6,H7,kept4||px)}};var INK2="#1d1420";var R={cream:["#8d6f93","#b9a5c9","#dccfe2","#f8eef0","#fffaf5","#ffffff"],pink:["#8f2f5c","#c9527f","#ef82a4","#ffabc0","#ffcdd8","#fff0f3"],sponge:["#8a4a24","#b8702f","#dd9a45",
"#f6c56d","#ffdf98","#fff1c4"],choc:["#1f1219","#38202a","#54323a","#75484a","#99665d","#c79a86"],rock:["#17131c","#2b2630","#433b45","#5f5560","#827683","#b3a6b0"],lava:["#7d1420",
"#c9281c","#f2571a","#ff8f1f","#ffc83a","#fff3a6"],berry:["#5e0f2b","#9c1a36","#d32f43","#f5505a","#ff8a86","#ffe0dc"],green:["#1f4a35","#2f7541","#4ba34a","#78cc55","#aee874","#e3\
ffb0"],leaf:["#17402e","#25663a","#3b9147","#62bd57","#9be07c","#d4ffb0"],blue:["#1b2560","#2a3f9c","#3d5fd6","#5a85f5","#8db3ff","#dbeaff"],sea:["#1d4d80","#2a78b0","#42a5d8","#72\
cdf0","#aeebff","#f0fdff"],brick:["#54211c","#8a3a2b","#b9563d","#dc7a58","#f2a07c","#ffd0b0"],gold:["#6e3d12","#a8661a","#d8942a","#f7c443","#ffe27e","#fff8cf"],white:["#5d6485","\
#939cc0","#c1c9e2","#e6ebf7","#ffffff","#ffffff"],ginger:["#4c2413","#7a3e1c","#a85c2a","#cc813f","#e6a862","#ffd49a"],yuzu:["#9a4a0c","#d0760f","#f39a1c","#ffbf33","#ffdc6b","#fff\
6c0"],wool:["#6b2f14","#a14d1f","#ca6c2d","#e88f45","#fbb56c","#ffdfa8"],salmon:["#7d2f36","#b84f4c","#e27a65","#ff9f82","#ffc4a5","#ffe8d3"],lilac:["#4a3a86","#6c5ab8","#9280dc","\
#b8a8f5","#d8cdff","#f4f0ff"],mint:["#1e6a60","#2f9484","#58bfa6","#8ce0c4","#c0f5df","#effff8"],steel:["#33384c","#5b627c","#8a93ad","#b8c1d6","#e0e6f2","#ffffff"],capy:["#3f2016",
"#66391f","#8d552c","#b3733c","#cf9355","#ebbb80"]};var deg=Math.PI/180;var ink2=d=>{let o=d.px.slice();for(let y=0;y<d.h;y++)for(let x=0;x<d.w;x++)o[y*d.w+x]||[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>{let X3=x+i,Y2=y+j;return X3>=0&&Y2>=0&&X3<d.w&&Y2<
d.h&&o[Y2*d.w+X3]&&o[Y2*d.w+X3]!==INK2&&!(d.free&&d.free.has(Y2*d.w+X3))})&&(d.px[y*d.w+x]=INK2)};var FIT={rollo:{w:13,h:5},cobble:{w:25,h:8,deep:3},bruno:{w:18,h:7,deep:1,slope:-.14},gus:{w:9,h:5,deep:1},moby:{w:21,h:7,deep:3},brick:{w:27,h:8,deep:3},nimbo:{w:27,h:8,deep:6},nook:{
w:23,h:7,deep:2},dunk:{w:11,h:5,deep:1},lump:{w:21,h:7,deep:2},mop:{w:19,h:7,deep:6},noodle:{w:11,h:5,deep:3}},draw=({w,h,deep:deep4=0,slope:slope2=0},n)=>{let W6=w+2,small=w<16,ry=small?
1.5:2.4,ch=small?3:4,fh=small?3:5,top2=ch+fh+1,H7=top2+Math.ceil(ry*2)+h+4+(slope2?8:0),px=Array(W6*H7).fill(null),m=(W6-1)/2,off=slope2?4:0,put3=(x,y,c2)=>{x=Math.round(x),y=Math.
round(y+off+slope2*(x-m)),c2&&x>=0&&y>=0&&x<W6&&y<H7&&(px[y*W6+x]=c2)},rx=w/2-.5,y0=top2+ry,tone=u=>u<-.55?4:u<.3?3:u<.72?2:1,side2=h-2;for(let x=0;x<W6;x++){let u=(x-m)/rx;if(Math.
abs(u)>1.001)continue;let f=ry*Math.sqrt(Math.max(0,1-u*u));for(let v=0;v<side2+1;v++){let drip=[1,2,3,2,1,1,2,2][Math.round(x-m+80)%8]-(small?1:0),y=y0+f*(small?.5:.6)+v,t2=tone(u);
put3(x,y,v<=drip?R.pink[v===drip?Math.max(1,t2-1):t2]:R.sponge[v===drip+1?Math.max(1,t2-1):t2])}for(let y=Math.ceil(y0-f);y<=y0+f*(small?.5:.6);y++)put3(x,y,y<=y0-f+1&&!small?R.pink[3]:
R.pink[4])}let base=y0+side2+(small?0:1),k=small?2:3,c=Math.floor(W6/k),pad=(W6-c*k)/2;for(let x=0;x<W6;x++){let i=x-Math.floor(pad),g=(i%k+k)%k,u=(x-m)/(W6/2),sag=Math.round((small?
1:1.6)*Math.sqrt(Math.max(0,1-u*u))),e=x===0||x===W6-1;e||put3(x,base-1+sag,g===0?R.cream[4]:g===k-1&&k>2?R.cream[2]:R.cream[4]),put3(x,base+sag,g===0?R.cream[5]:g===k-1?R.cream[2]:
R.cream[4]),e||put3(x,base+1+sag,g===k-1?R.cream[1]:R.cream[u>.5?2:3]),e&&put3(x,base+1,R.cream[u>0?1:3])}let RC=[R.sea,R.gold,R.green],gap=small?w<10?3:4:7,cs=n===1?[0]:n===2?small?
[-2,2]:[-gap/2,gap/2]:[-gap,0,gap],even=W6%2===0;cs.forEach((q,i)=>{let r=n===1?RC[0]:RC[i],y=y0+(n===3&&i===1?small?0:.8:0);if(even||Number.isInteger(q)===!1&&!small){let x=Math.round(
m+q-.5);for(let j=0;j<ch;j++)put3(x,y-j,j%2?"#ffffff":r[4]),put3(x+1,y-j,j%2?"#e6ebf7":r[2]);(small?["yo","wy","oo"]:[".o","yo","yw","wy","oo"]).forEach((l,j)=>[...l].forEach((k2,a)=>put3(
x+a,y-ch-fh+1+j,{o:"#ff8f1f",y:"#ffd23f",w:"#fffbd0"}[k2])))}else{let x=Math.round(m+q);for(let j=0;j<ch;j++)small?put3(x,y-j,j%2?"#ffffff":r[3]):(put3(x-1,y-j,j%3===1?"#ffffff":r[4]),
put3(x,y-j,j%3===1?"#ffffff":r[3]),put3(x+1,y-j,j%3===1?"#e6ebf7":r[2]));(small?[".o.",".y.",".w."]:[".o.",".o.","oyo","ywy","oyo"]).forEach((l,j)=>[...l].forEach((k2,a)=>put3(x-1+
a,y-ch-fh+1+j,{o:"#ff8f1f",y:"#ffd23f",w:"#fffbd0"}[k2])))}});let b=0;px.forEach((c2,i)=>{c2&&(b=Math.max(b,i/W6|0))});let t=0;for(;px.slice(t*W6,(t+1)*W6).every(c2=>!c2);)t++;return{
w:W6,h:b-t+1,px:px.slice(t*W6,(b+1)*W6),pin:[m,b-t-deep4-(slope2?Math.round(Math.abs(slope2)*m):0)]}},guess=({body:body2})=>{let w=Math.min(23,Math.max(9,2*Math.round(body2.w*.27)+
1));return{w,h:w<16?5:7,deep:1}},hat=(pack3,n)=>{let f=FIT[pack3.id]||guess(pack3),p=draw(f,n);return f.slope?{...p,front:draw({...f,slope:0},n)}:p};var INK3={k:"#2b2433",r:"#e2495b",R:"#a82c47",p:"#ff8fa8",y:"#ffd45e",Y:"#d99526",w:"#ffffff",c:"#f1e3c4",g:"#6fbf5a",G:"#3f8449",b:"#6cc4ec",B:"#3f86c0",o:"#c98647",O:"#8a5428"},picture=(...rows3)=>{
let w=Math.max(...rows3.map(r=>r.length));return{w,h:rows3.length,px:rows3.flatMap(r=>[...r.padEnd(w,".")].map(c=>INK3[c]||null))}},PICS={gift:picture("..kk.kk..",".kyykyyk.","..ky\
yyk..","kkkkkkkkk","krrryrrrk","kkkkykkkk","krrryrrrk","krrryrrRk","krrryrRRk","kkkkkkkkk"),flower:picture("..kkk..",".kpppk.","kppyppk","kpyyypk","kppyppk",".kpppk.","..kgk..",".k\
kgkk.","kGkgkGk",".kkgkk.","..kgk.."),egg:picture("...kkk...","..kwwck..",".kwwwcck.",".kwbwcck.","kwwwwbcck","kwwwwwcck","kwbwwwcck","kcwwwbcck",".kccccck.","..kkkkk.."),cookie:picture(
"..kkkkk..",".kooooOk.","kookooook","koooookOk","kokooooOk","kooookoOk","koookooOk",".koooOOk.","..kkkkk.."),apple:picture("....kk...","...kGk...",".kkkOkkk.","krrrOrrRk","krwrrrrR\
k","krwrrrrRk","krrrrrrRk","krrrrrRRk",".krrrRRk.","..kkkkk.."),heart:picture(".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrRk","krrrrrrRk",".krrrrRk.","..krrRk..","...kRk...","....k\
...."),star:picture("....k....","...kyk...","...kyk...","kkkyyykkk","kyyyyyyYk",".kyyyyYk.","..kyyYk..",".kyyYyYk.",".kyYkkYk.",".kkk..kk."),note:picture("...kkkkk","...kbbbk","...\
kbkbk","...kbkbk","...kbkbk",".kkkbkbk","kbbbkbbk","kbbBkbBk",".kkk.kk."),drop:picture("...k...","..kbk..","..kbk..",".kbbbk.",".kwbbk.","kbwbbBk","kbbbbBk",".kbbBk.","..kkk.."),snowball:picture(
".kkkk.","kwwwbk","kwwwbk","kwwbbk","kbbbbk",".kkkk.")},pair=(at4,a,b=a)=>({at:at4,shots:[picture(...a),picture(...b)]}),PLAYED={violin:pair("hand",["...............w","...........\
...w.","..kkk..kkk...w..",".koookkoook.w...","kookoOOokookkkkk","kooowkkwOOOOOOOk","kookoOOwkookkkkk",".koookwkoook....","..kkkwkkkk......","....w...........","...w............"],[
"............w...","...........w....","..kkk..kkkw.....",".koookkoowk.....","kookoOOowookkkkk","kooowkkwOOOOOOOk","kookoOwOkookkkkk",".kooowkoook.....","..kkw..kkk......","...w....\
........","..w............."]),panpipes:pair("mouth",["kkkkkkkkkkk","kOkOkOkOkOk","kokokokokok","kRRRRRRRRRk","kokokokokok","kokokokokkk","kokokokkk..","kokokkk....","kokkk......",
"kkk........"],["kkkkkkkkkkk","kOkOkOkOkOk","kokokokokok","kRRRRRRRRRk","kokokokokok","kokokokokkk","kokokokkk..","kokokkk....","kokkk......","kkk........"]),accordion:pair("hand",
[".kkkkkkkkkkkkkk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kkkkkkkkkkkkkk.."],
["kkkkkkkkkkkkkkkk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kkkkkkkkkkkkkkkk."]),
harp:pair("hand",["..kkkk.....",".kOOOOkk...","kOkwkwOOkk.","kOkwkwkwOOk","kOkwkwkwkOk","kOkwkwkwOk.","kOkwkwkOk..","kOkwkwOk...","kOkwkOk....","kOkwOk.....","kOkOk......","kOOk...\
....",".kk........"],["..kkkk.....",".kOOOOkk...","kOkwkbOOkk.","kOkwkbkwOOk","kOkwkbkwkOk","kOkkwbkwOk.","kOkkwbkOk..","kOkkwbOk...","kOkwkOk....","kOkwOk.....","kOkOk......","kOO\
k.......",".kk........"]),guitar:pair("hand",["...............kk","..............kOk","....kkk......kOk.","..kkoookk...kOk..",".koooooookkkOk...",".koookkooOOOk....","koookwwkOOkk.\
....","kooowOOwook......","koookwwkook......","koooOkkoook......",".kooooooOk.......","..kkooOkk........","....kkk.........."]),trumpet:pair("mouth",["....k...k....kk","....k.k.k..\
.kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"],["......k......kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyy\
yyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"]),tuba:pair("mouth",[".....kkkkkkk....","....kyyyyyyyk...",".....kYyyyYk....","......kYyYk.....","kk\
....kyYYk.....","kykkkkkyYYkkk...",".kyyyyyyYYyyyk..","..kkkykkkkkkyyk.","....kyk.k.k.kyk.","....kyk.k.k.kyk.","....kyykkkkkyYk.",".....kyyyyyyYk..","......kkkkkkk..."]),triangle:pair(
"hand",["......k......","......k......",".....kkk.....","....kwkWk....","...kwk.kWk...","...kwk.kWk...","..kwk...kWk..","..kwk...kWkkk",".kwk.....kWWk",".kwkkkkkkkkk.","kwwwwwwwwk.\
..",".kkkkkkkkk..."],["......k......","......k......",".....kkk.....","....kwkWk....","...kwk.kWk...","...kwk.kWkkk.","..kwk..kkWWWk","..kwk.kWkkkk.",".kwk...kkkWk.",".kwkkkkkkkkk.",
"kwwwwwwwwk...",".kkkkkkkkk..."]),microphone:pair("mouth",["..kkkk.",".kwbbbk",".kbBbBk",".kBbBBk",".kkkkk.","kRRk...","kRk....","kk....."]),drums:pair("floor",[".kkkkkk...........\
.......","kyyyyyYk.................",".kkkkkk......kk..........","...k........kok..........","...k.......kok...........","...k......kok....kk......","...k..kkkkkkkkkkkok......","..\
.k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkk\
kkkkk......",".k.k.k.kk.......kk......."],[".kkkkkk..................","kyyyyyYk.........kk......",".kkkkkk.........kok......","...k...........kok.......","...k..........kok.......\
.","...k..kk......kk.........","...k..kokkkkkkkkkk.......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krr\
rrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."]),keys:pair("floor",["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkw\
kwkwwkwkwwkwwk","kwkwwkwkwkwwkwkwwkwwk","kwwwwwwwwwwwwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk....\
..",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"],["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kbkww\
kwkwkwbkwkwwkwwk","kbbwwwwwwwwbwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk...kk...\
....","........kkkkk........",".......kk...kk.......","......kk.....kk......"]),marimba:pair("floor",["....rr................","....rrk...............",".....kok......rr......","..\
....kok....krr......",".......kk...kok.......","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kw\
k.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."],["..............rr......",".............krr......","......rr..\
..kok.......","......rrk..kok........",".......kok.kk.........","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kw\
k..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".kk...............kk.."])};var MARKS={thinking:[picture(".....",".....","w...."),picture(".....",".....","w.w.."),picture(".....",".....","w.w.w"),picture(".....",".w...","w.w.w")],writing:[picture("...rr","\
..yyr",".yyy.","cyy..","kc..."),picture("....rr","...yyr","..yyy.",".cyy..","wkc...")],tool:[picture(".b.b.","bBBBb",".BwB.","bBBBb",".b.b."),picture("b.b.b",".BBB.","bBwBb",".BBB.",
"b.b.b")],asleep:[picture("ww.",".w.","ww."),picture("....ww",".....w","....ww","ww....",".w....","ww....")],waiting:[picture("yy","yy","yy","..","yy"),picture("ww","ww","ww","..",
"ww")],failed:[picture(".b.","bbb","bwb",".b."),picture("...",".b.","bbb","bwb",".b.")],hungry:[PICS.cookie],singing:[PICS.note,picture("...kk....","...kyk...","...kykk..","...kyYk\
..",".kkkk....","kyyyk....","kyyYk....",".kkk.....")],tap:[picture("r.r","rrr",".r."),picture("r.r","rrr","rrr",".r.")],done:[picture("..y..","..y..","yywyy","..y..","..y.."),picture(
".....","..y..",".ywy.","..y..",".....")]},mirrored=p=>({...p,px:p.px.map((_,i)=>p.px[i-i%p.w+p.w-1-i%p.w])});function sewn(pic3,pin,flip){let p=flip?mirrored(pic3):pic3,pal={},names=new Map,rows3=[];for(let y=0;y<p.h;y++)rows3.push(p.px.slice(y*p.w,(y+1)*p.w).map(c=>{if(!c)return".";if(!names.
has(c)){let k=String.fromCharCode(57344+names.size);names.set(c,k),pal[k]=c.slice(0,7)}return names.get(c)}).join(""));let x=Math.round(pin[0]);return{...p,rows:rows3,pal,x:flip?p.
w-1-x:x,y:Math.round(pin[1])}}var HAT_NAME="Birthday cake",HAT="birthday:cake",MOST=3,HATS=Array.from({length:MOST},(_,i)=>HAT+(i+1)),isDay=d=>typeof d=="string"&&/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.
test(d),parts=d=>d.split("-").map(Number),later=(day2,n)=>{let[y,m,d]=parts(day2),all2=y*12+m-1+n,[year,month]=[Math.floor(all2/12),all2%12],last=new Date(year,month+1,0).getDate();
return`${year}-${String(month+1).padStart(2,"0")}-${String(Math.min(d,last)).padStart(2,"0")}`};function reached(since2,today){if(!isDay(since2)||today<later(since2,1))return 0;let years=Math.
max(0,parts(today)[0]-parts(since2)[0]);return years&&today<later(since2,12*years)&&years--,1+years}function due2(own3,today){let step=reached(own3.since,today);return step>(own3.feted||
0)?{step,years:step-1}:null}var yearsOf=own3=>Math.max(0,(own3.feted||0)-1),hatOf=own3=>yearsOf(own3)?HATS[Math.min(MOST,yearsOf(own3))-1]:"";function hats(pack3){if(!pack3.tailor?.
head)return;let l=(pack3.slots||={}).head||=[];HATS.forEach((id,i)=>{if(pack3.wear.some(x=>x.id===id))return;let pic3=hat(pack3,i+1),cut=sewn(pic3,pic3.pin);pic3.front&&(cut.front=
sewn(pic3.front,pic3.front.pin)),pack3.tailor.head(id,cut),l.push(id),pack3.wear.push({id,name:HAT_NAME,reward:"birthday",rarity:"legendary",auto:!1})})}function firstDay(own3,dayOf2){
let l=Object.values(own3.medals||{}).map(m=>m.at).filter(isDay);if(isDay(own3.day)&&own3.days>0){let[y,m,d]=parts(own3.day);l.push(dayOf2(new Date(y,m-1,d-own3.days+1)))}return l.sort()[0]||
""}function tidyHat(own3){let mine=hatOf(own3);for(let id of HATS)delete own3.bought[`wear:${id}`];mine&&(own3.bought[`wear:${mine}`]=0),own3.wear&&(own3.wear=own3.wear.split("+").
map(x=>HATS.includes(x)?mine:x).filter(Boolean).join("+"))}function mergeDays(x,y){return{since:[x.since,y.since].filter(isDay).sort()[0]||"",feted:Math.max(x.feted||0,y.feted||0)}}var METALS=["bronze","silver","gold"],STEPS2={3:[3,10,25],5:[5,15,50],7:[7,14,30],10:[5,10,50],25:[5,25,100],50:[10,50,250],100:[25,100,500]},ONCE=[1,5,25],common=pack3=>[{id:"firs\
t-secret",name:"First secret",how:"Find one secret",when:{secrets:1}},{id:"half-secrets",name:"Halfway there",how:"Find half of the secrets",metal:"silver",when:{secrets:"half"}},{
id:"all-secrets",name:"Nothing left to hide",how:"Find every secret",metal:"gold",when:{secrets:"all"}},{id:"fed-1",name:"First meal",how:"Give one snack",when:{count:"feed",of:1}},
{id:"fed-50",name:"Good cook",how:"Give 50 snacks",when:{count:"feed",of:50}},{id:"menu",name:"Tried everything",how:"Give every kind of snack",when:{each:pack3.foods.filter(f=>!f.
reward).map(f=>"feed:"+f.id)}},{id:"things",name:"Show and tell",how:"Use every kind of thing you are given",when:{each:pack3.things.map(t=>"item:"+t.id)}},{id:"tap-100",name:"Tick\
le fight",how:"Click 100 times",when:{count:"tap",of:100}},{id:"play-10",name:"Good throw",how:"Pass the ball 10 times",when:{count:"play",of:10}},{id:"wake-10",name:"Rude awakenin\
g",how:"Break off 10 naps",when:{count:"wake",of:10}},{id:"crew-5",name:"Full house",how:"See five little helpers at once",metal:"silver",when:{count:"crew",of:5}},{id:"answers-100",
name:"Team work",how:"Finish 100 answers together",when:{count:"done",of:100}},{id:"party-5",name:"Party animal",how:"Be at 5 parties with the others",when:{count:"party",of:5}},{id:"\
friend",name:"Best friends",how:"Become friends with one of the others",metal:"silver",when:{count:"friend",of:1}},{id:"stage",name:"Thank you, thank you",how:"Steal the show in so\
mebody else's secret",steps:ONCE,when:{count:"stage",of:1}},{id:"photo",name:"Everybody say cheese",how:"Be in 3 group photos",when:{count:"photo",of:3}},{id:"hidden",name:"Ready o\
r not",how:"Be the last one found at hide and seek",steps:ONCE,when:{count:"hidden",of:1}},{id:"goals",name:"Top scorer",how:"Score 5 goals",when:{count:"goals",of:5}},{id:"bowled",
name:"Did not see it coming",how:"Get bowled over by something big",steps:ONCE,when:{count:"bowled",of:1}},{id:"days-7",name:"Good company",how:"Meet on 7 days in a row",when:{days:7}},
{id:"wardrobe",name:"Dressed for everything",how:"Try on every outfit that is there all year",metal:"gold",when:{each:pack3.wear.map(w=>"wear:"+w.id)}},{id:"coins",name:"Finders ke\
epers",how:"Bring you 10 coins",metal:"silver",steps:[10],when:{count:"coin",of:10}},{id:"grown",name:"All grown up",how:`Reach level ${MAX_LEVEL}`,metal:"gold",when:{level:"max"}},
{id:"won",name:"Photo finish",how:"Win a race",extra:!0,steps:ONCE,when:{count:"won",of:1}},{id:"saves",name:"Safe hands",how:"Save a shot at the goal",extra:!0,steps:ONCE,when:{count:"\
saves",of:1}},{id:"band",name:"Encore",how:"Play in the band",extra:!0,steps:ONCE,when:{count:"band",of:1}},{id:"tower",name:"Top heavy",how:"Be part of a tower",extra:!0,steps:ONCE,
when:{count:"tower",of:1}},{id:"heroes",name:"To the rescue",how:"Be heroes together",extra:!0,steps:ONCE,when:{count:"heroes",of:1}},{id:"story",name:"One more page",how:"Listen t\
o a story together",extra:!0,steps:ONCE,when:{count:"story",of:1}},{id:"campfire",name:"Round the fire",how:"Sit at the campfire with the others",extra:!0,steps:ONCE,when:{count:"c\
ampfire",of:1}}],achievementsFor=pack3=>{let later2=pack3.wear.filter(w=>w.season||w.reward||w.from?.made).map(w=>"wear:"+w.id);return[...common(pack3),...pack3.achievements||[]].map(
a=>a.when.each?{...a,when:{...a.when,each:a.when.each.filter(k=>!later2.includes(k))}}:a)},counts=pack3=>pack3.secrets.filter(s=>!s.reward),owns=(pack3,own3,s)=>!s.reward||pack3.wear.
some(w=>w.reward===s.reward&&`wear:${w.id}`in own3.bought);function reach(pack3,own3,when){let all2=counts(pack3).length;if(when.count)return[Math.min(own3.n[when.count]||0,when.of),
when.of];if(when.each)return[when.each.filter(k=>own3.n[k]>0).length,when.each.length];if(when.secretsOf)return[when.secretsOf.filter(k=>own3.secrets.includes(k)).length,when.secretsOf.
length];if(when.secrets){let of=when.secrets==="all"?all2:when.secrets==="half"?Math.ceil(all2/2):when.secrets;return[Math.min(own3.secrets.filter(id=>!pack3.secrets.find(s=>s.id===
id)?.reward).length,of),of]}if(when.level){let of=when.level==="max"?MAX_LEVEL:when.level;return[Math.min(levelOf(own3.xp),of),of]}return when.days?[Math.min(own3.days,when.days),when.
days]:[0,1]}function stepsOf(a){let of=a.when.count?a.when.of:a.when.days;return a.steps?a.steps:STEPS2[of]&&!a.metal&&new RegExp(`(^|\\D)${of}(\\D|$)`).test(a.how)&&STEPS2[of]||(of?
[of]:[1])}var mainOf=a=>Math.max(0,stepsOf(a).indexOf(a.when.count?a.when.of:a.when.days)),metalOf=(a,step)=>stepsOf(a).length>1?METALS[step-1]:a.metal||(a.when.level==="max"||a.when.
secrets==="all"?"gold":a.when.each||a.when.secretsOf?"silver":"bronze"),stepOf=(a,own3)=>Math.max(own3.medals?.[a.id]?.step||0,own3.badges.includes(a.id)?mainOf(a)+1:0);function stepNow(pack3,own3,a){
let steps=stepsOf(a);if(steps.length>1){let n2=a.when.count?own3.n[a.when.count]||0:own3.days;return steps.filter(of2=>n2>=of2).length}let[n,of]=reach(pack3,own3,a.when);return n>=
of?1:0}function collect(pack3,own3,now4=new Date){let fresh=[];own3.medals||={};for(let a of pack3.achievements){let was=stepOf(a,own3),step=Math.max(was,stepNow(pack3,own3,a)),earns=step>
mainOf(a)&&!own3.badges.includes(a.id);earns&&own3.badges.push(a.id),step>was&&(own3.medals[a.id]={step,at:dayOf(now4)}),(step>was||earns)&&fresh.push({...a,step,metal:metalOf(a,step),
earns:earns&&!a.extra})}return fresh}function cleanMedals(raw,pack3,own3){let out2={};for(let a of pack3.achievements){let m=raw?.[a.id],most2=stepsOf(a).length;if(m&&Number.isInteger(
m.step)&&m.step>0)out2[a.id]={step:Math.min(m.step,most2),at:/^\d{4}-\d\d-\d\d$/.test(m.at)?m.at:""};else if(!raw&&most2>1){let step=Math.max(stepNow(pack3,own3,a),stepOf(a,own3));
step&&(out2[a.id]={step,at:""}),step>mainOf(a)&&a.extra&&!own3.badges.includes(a.id)&&own3.badges.push(a.id)}}return out2}var mergeMedals=(x={},y={})=>Object.fromEntries([...new Set(
[...Object.keys(x),...Object.keys(y)])].map(k=>{let[a,b]=[x[k],y[k]];return!a||!b?[k,a||b]:a.step!==b.step?[k,a.step>b.step?a:b]:[k,!b.at||a.at&&a.at<=b.at?a:b]})),named=(pack3,own3,x)=>Object.
fromEntries(["name","hint","how"].filter(k=>x[k]).map(k=>[k,called(x[k],pack3.name,own3.name||pack3.name)])),secretsOf=(pack3,own3)=>pack3.secrets.filter(s=>owns(pack3,own3,s)).map(
s=>({...s,...named(pack3,own3,s),found:own3.secrets.includes(s.id),locked:(s.level||1)>levelOf(own3.xp)})),achievementsOf=(pack3,own3)=>pack3.achievements.map(a=>{let steps=stepsOf(
a),step=stepOf(a,own3),done2=step>=steps.length,goal=steps[Math.min(step,steps.length-1)],[n,all2]=steps.length>1?[(a.when.count?own3.n[a.when.count]:own3.days)||0,goal]:reach(pack3,
own3,a.when),as=x=>String(Math.floor(x*(a.per||1))),said3=named(pack3,own3,a);return steps.length>1&&(said3.how=said3.how.replace(as(steps[mainOf(a)]),as(goal))),{...a,...said3,got:step>
0,done:done2,step,steps:steps.length,metal:step?metalOf(a,step):"",at:own3.medals?.[a.id]?.at||"",n:+as(done2?all2:Math.min(n,all2)),of:+as(all2)}});function medalDay(at4,lang="en-\
GB",now4=new Date){if(!at4)return"";let day2=new Date(`${at4}T12:00`);return day2.toLocaleDateString(lang==="en"?"en-GB":lang,{day:"numeric",month:"long",...day2.getFullYear()===now4.
getFullYear()?{}:{year:"numeric"}})}var watched=pack3=>new Set(pack3.achievements.flatMap(a=>[a.when.count,...a.when.each||[]]).filter(k=>k?.startsWith("anim:")).map(k=>k.slice(5)));var ROAM={none:0,little:.16,some:.45,lots:1},PAUSE={none:45,little:40,some:20,lots:5},CROWD={none:.25,little:.25,some:.25,lots:.08},pauseOf=(wander,n,rnd13=Math.random)=>PAUSE[wander]*
(1+CROWD[wander]*(n-1))*(.6+rnd13()*.9),SMALL={fetch:.12,old:.14,lurk:.04,stroll:.28},GAP={egg:{never:1/0,rarely:45,sometimes:15,often:5},fresh:{never:1/0,rarely:960,sometimes:480,
often:240},scene:10,steal:90,game:120},BUSY={none:1.5,little:1.5,some:1,lots:.25},MORE=.15,SOONER=1/8,RERUN=180,REST=2,WAKE={minutes:15,chance:.6},HUNGER=12,WISH={after:[20,45],stays:4,
quiet:5},TYPING={least:1.5,settle:[2.5,7],first:[45,90],again:[150,300],along:[12,22],stops:5,pause:10,long:45,nods:180},RARE={early:{chance:.25,hours:20},cheat:{chance:.35,hours:6},
plug:{chance:.3,hours:20}},NEST={sits:[2,5],away:[1,3],empty:[1.5,5],visits:[1,3],notice:[6,14],looks:[3,9],teases:[1,3],old:20,packs:.2,undoes:.15,spite:.15},AGAIN={egg:8,scene:6,
wish:6},KEPT=60,HOUR=3600,isTime=n=>Number.isFinite(n)&&n>=0&&n<1e10;function cleanPace(raw){let r=raw&&typeof raw=="object"?raw:{},times3=(o,ids)=>Object.fromEntries(ids.filter(k=>isTime(
o?.[k])).map(k=>[k,Math.round(o[k])]));return{t:isTime(r.t)?Math.round(r.t):0,due:times3(r.due,["egg","fresh","scene","steal","game","wish"]),rare:times3(r.rare,Object.keys(RARE)),
past:(Array.isArray(r.past)?r.past:[]).filter(x=>typeof x=="string"&&x.length<80).slice(-KEPT)}}function mergePace(a,b){let[far3,near6]=a.t>=b.t?[a,b]:[b,a],rare={...near6.rare};for(let[
k,t]of Object.entries(far3.rare))rare[k]=Math.max(t,rare[k]??0);return{...far3,rare}}var Odds=class{constructor(world,rnd13=Math.random){this.world=world,this.rnd=rnd13,this.t=world.
save.pace?.t||0,this.quiet=0,this.lead=""}get pace(){return this.world.save.pace||=cleanPace()}step(dt){return this.t=Math.max(this.t+dt,this.pace.t),this.t-this.pace.t<600?!1:(this.
pace.t=Math.round(this.t),!0)}pause(){return this.t-this.pace.t<5?!1:(this.pace.t=Math.round(this.t),!0)}gap(id){let{surprises}=this.world.settings;if(id==="fresh"){let{fresh,found}=this.
world.eggs();return fresh?GAP.fresh[surprises]*60*Math.min(1,SOONER*2**found):1/0}let n=Math.max(0,this.world.pets.length-(id==="egg"?1:2)),gap=(id==="egg"?GAP.egg[surprises]:GAP[id])*
60*this.busy/(1+MORE*n);return id==="egg"?Math.max(gap,RERUN*60/Math.max(1,this.world.eggs().known)):gap}due(id){let gap=this.gap(id),{due:due4}=this.pace;return Number.isFinite(gap)?
(due4[id]??=Math.round(this.t+gap*(.3+this.rnd()*.7)),due4[id]=Math.min(due4[id],Math.round(this.t+gap*1.5)),this.t>=due4[id]&&(id==="steal"||this.t>=this.quiet)):!1}dawn(){let[a,b]=WISH.
after;this.pace.due.wish=Math.round(this.t+(a+this.rnd()*(b-a))*60)}took(id,what,asked){let p=this.pace;p.t=Math.round(this.t),asked||(p.due[id]=Math.round(this.t+this.gap(id)*(.6+
this.rnd()*.8))),what&&(p.past=[...p.past.filter(x=>x!==what),what].slice(-KEPT)),this.quiet=this.t+REST*60*this.busy,this.world.store?.()}tried(){this.pace.due.fresh=Math.round(this.
t+GAP.fresh.sometimes*60*SOONER)}learnt(){let gap=this.gap("fresh");Number.isFinite(gap)&&(this.pace.due.fresh=Math.round(this.t+gap*(.6+this.rnd()*.8)))}get busy(){return BUSY[this.
world.settings.wander]}fresh(kind2,list2,key){let last=this.pace.past.filter(x=>x.startsWith(kind2)),n=Math.min(AGAIN[kind2.split(":")[0]],list2.length-1),out2=n>0?last.slice(-n):[];
return list2.filter(x=>!out2.includes(kind2+key(x)))}rare(id,asked){let{chance:chance2,hours}=RARE[id],at4=this.pace.rare[id];return!asked&&at4!==void 0&&this.t-at4<hours*HOUR*this.
busy||(asked||at4===void 0)&&this.rnd()>=chance2?!1:(asked||(this.pace.rare[id]=Math.round(this.t)),!0)}};var COSTS={uncommon:2,rare:3,epic:4},MOODS=[["ok","Thumbs up"],["lul","Laughing"],["love","In love"],["salute","Salute"],["sad","Sad"],["sleep","Asleep"],["pog","Wow",{rarity:"unco\
mmon"}],["cool","Deal with it",{rarity:"uncommon"}],["sip","Sipping tea",{rarity:"uncommon"}],["think","Thinking",{rarity:"uncommon"}],["sus","Suspicious",{rarity:"uncommon"}],["po\
pcorn","Popcorn",{rarity:"rare"}],["cry","Crying",{rarity:"rare"}],["rage","Rage",{rarity:"rare"}],["stonks","Stonks",{rarity:"epic"}],["fine","This is fine",{rarity:"epic"}],["fac\
epalm","Facepalm",{rarity:"epic"}],["comfy","Comfy",{level:5}],["clown","Clown",{level:8}],["bigbrain","Big brain",{level:10}]],OWN={cobble:{moai:"Stone face",nope:"You shall not p\
ass"},rollo:{hide:"Not here",vibe:"Vibing"},bruno:{yuzu:"Unbothered",spa:"Hot spring"},gus:{honk:"Honk",knife:"Knife"},moby:{spout:"Fountain",gulp:"Gulp"},brick:{snap:"Snap",wall:"\
Talking to a wall"},nimbo:{rain:"Raining",crash:"Crashed"},nook:{home:"Nobody home",move:"Moving out"},mop:{bonk:"Into the wall",spit:"Spitting"},dunk:{goodday:"Good day",devil:"A \
bit of a devil"},noodle:{nap:"Taking a nap",wire:"Not a noodle"}},EGGS=[3,8],made=(id,name,how={})=>({id,name,...how,price:COSTS[how.rarity]||0}),emojisOf=id=>Object.hasOwn(OWN,id)?
[...MOODS.map(x=>made(...x)),...Object.entries(OWN[id]).map(([k,name],i)=>made(k,name,{eggs:EGGS[i]}))]:[],hasEmoji=(x,own3,settings)=>settings.unlocked||keyOf("emojis",x.id)in own3.
bought||(x.level?levelOf(own3.xp)>=x.level:x.eggs?own3.secrets.length>=x.eggs:!x.price),KEYS=new Set([...MOODS.map(x=>x[0]),...Object.values(OWN).flatMap(o=>Object.keys(o))].map(id=>`\
emojis:${id}`)),isEmojiKey=k=>KEYS.has(k);var{round:round2,abs,max,min,hypot,floor,sin,atan2,PI}=Math,clamp=(v,a,b)=>max(a,min(b,v)),R2=34,easel=()=>{let N5=2*R2+1,px=new Array(N5*N5).fill(null),at4=(x,y)=>(R2-round2(y))*N5+
R2+round2(x),dot=(x,y,c)=>c&&(px[at4(x,y)]=c);return{part:(is2,c,{seam,look:look2,soft:soft3}={})=>{for(let y=R2;y>=-R2;y--)for(let x=-R2;x<=R2;x++){if(!is2(x,y)){seam&&px[at4(x,y)]&&
(is2(x-1,y)||is2(x+1,y)||is2(x,y+1)||is2(x,y-1))&&dot(x,y,seam);continue}let own3=look2?.(x,y);dot(x,y,own3||(!is2(x+1,y)||!is2(x,y-1)||!soft3&&!is2(x+2,y-1)?c[2]:!is2(x-1,y)||!is2(
x,y+1)?c[0]:c[1]))}},dot,rows:(l,c,x,y)=>l.forEach((r,j)=>[...r].forEach((k,i)=>dot(x+i,y+l.length-1-j,c[k]))),done:(deep4=0,aside2=0)=>{let[x0,y0,x1,y1]=[N5,N5,0,0];px.forEach((c,i)=>{
if(!c)return;let[x,y]=[i%N5,floor(i/N5)];[x0,y0,x1,y1]=[min(x0,x),min(y0,y),max(x1,x),max(y1,y)]});let out2=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)out2.push(px[y*N5+x]);return{
w:x1-x0+1,h:y1-y0+1,px:out2,pin:[R2-x0+aside2,R2-y0-deep4]}}}},dome=(half2,h,n=2.4,from=0)=>(x,y)=>y>=from&&(abs(x)/(half2+.4))**n+(max(0,y)/(h+.4))**n<=1,flap=(m,half2,high,low)=>(x,y)=>y<=
high&&y>=low&&abs(x-m)<=half2-(y<low+half2?half2-Math.sqrt(max(0,half2**2-(low+half2-y)**2)):0)+.3,SKIN=["#b57a50","#8f5a39","#6b412b"],FUR=["#fff6e2","#f0dcb6","#cda878"],CUT="#4a\
2c20",tufts=(x,n=4)=>[0,1,1,0][(round2(x)%n+n)%n],strand=(x,y)=>((x+y*2)%7+7)%7===0&&(y%3+3)%3===1?FUR[2]:null,furHat=({w,side:side2,h=round2(w*.42),band:band2=clamp(round2(w*.24),
3,7),long=clamp(round2(w*.32),4,8),ear=.24,out:out2=0})=>{let s=easel(),half2=(w-1)/2,wide2=clamp(w*.13,1.6,2.6),ears=side2?[half2*ear*2]:[-(half2+wide2-.6+out2),half2+wide2-.6+out2],
hang=m=>{let f=wide2+(side2?1.2:0);s.part((x,y)=>flap(m,f,1,-long)(x,y+(y<-long+2,0)),FUR,{seam:CUT,look:strand}),f>2&&s.part(flap(m,f-1.4,0,-long+2),SKIN,{soft:!0})};if(side2||ears.
forEach(hang),s.part(dome(half2-.6,h,2.6),SKIN),w>16)for(let y=band2;y<h;y++)s.dot(round2((side2?-.12:0)*w+(side2?1:0)*sin(y/h*2)*1.5),y,y%2?SKIN[2]:CUT);return side2&&(s.part((x,y)=>x>
half2*.55&&x<=half2+1&&y>=-2+tufts(x)&&y<band2,FUR,{look:strand}),ears.forEach(hang)),s.part((x,y)=>abs(x)<=half2+1-(y<1||y>band2-1?.6:0)&&y>=(abs(x)>half2-1?1:0)&&y<band2+tufts(x+
1),FUR,{seam:CUT,look:strand}),s},GOLD=["#fff0a0","#ffcb45","#d9952a"],LAPIS=["#5a96e8","#2f6fc4","#1f4a8f"],cloth=({w,side:side2,h=round2(w*.36),long=clamp(round2(w*.42),5,12),out:out2=0,
back:back7=0,e=clamp(w*.1,1,2.6)})=>{let s=easel(),half2=(w-1)/2,big=w>19,stripe=big?4:3,pleat=(k,dim)=>((floor(k)%stripe+stripe)%stripe<stripe/2?GOLD:LAPIS)[dim?2:1],fan2=(x,y)=>pleat(
atan2(x+(side2?half2*.8:0),y+w*.55)*(w*.55+h)/1+40.5,x>half2-1.6),fall=m=>(x,y)=>pleat(y+80+round2(abs(x-m)*.3),x>m+.6),wing2=(m,a,b2)=>{let is2=(x,y)=>{let t=clamp((3-y)/(long+3),
0,1);return y<=3&&y>=-long&&x>=m-a-t*.8&&x<=m+b2+t*1.6};s.part(is2,GOLD,{seam:LAPIS[2],look:(x,y)=>y===-long?GOLD[2]:y===1-long?GOLD[1]:fall(m)(x,y)})};if(side2)wing2(half2*.62+back7,
half2*.2,half2*.42);else{s.part((x,y)=>wingless(x,y),GOLD,{}),wing2(half2+.4+out2+e/2,e,e);let m=-(half2+.4+out2+e/2),is2=(x,y)=>{let t=clamp((3-y)/(long+3),0,1);return y<=3&&y>=-long&&
x<=m+e+t*.8&&x>=m-e-t*1.6};s.part(is2,GOLD,{seam:LAPIS[2],look:(x,y)=>y===-long?GOLD[2]:y===1-long?GOLD[1]:fall(m)(x,y)})}function wingless(){return!1}s.part(dome(half2+.6,h,2.8),GOLD,
{look:fan2});let b=big?3:2;s.part((x,y)=>y>=0&&y<b&&abs(x)<=half2+.6,GOLD,{seam:LAPIS[2],look:(x,y)=>GOLD[y===b-1?0:y?1:2]});let C2={g:GOLD[1],l:GOLD[0],d:GOLD[2],r:"#e2495b",b:LAPIS[1]};
return side2?s.rows(big?[".gg.","grgd","ggdd",".lgd","lgbd",".gdd","..gd"]:["gg.","rgd",".gd","lgd",".gd"],C2,round2(-half2-1),b-1):s.rows(big?["..g..",".rgr.","lgggd","lgbgd",".gb\
d.","..g.."]:[".g.","rgr","lgd",".g."],C2,big?-2:-1,b-1),s},CORAL=["#ffc3ae","#ff8a72","#e2604f"],DEEP="#a83a40",octopus=({w,side:side2,r=clamp(w*.27,4.2,7),drape=clamp(round2(w*.16),
2,4),mid=.5})=>{let s=easel(),half2=(w-1)/2,fat=clamp(w*.055,.9,1.5),m=side2?.5:0,arm=(to,low,back7)=>{let d=to<0?-1:1,a=[m+d*r*.45,2.2],l=[];for(let t=0;t<=1;t+=.04){let x=a[0]+(to-
a[0])*t,y2=a[1]*(1-t)+1.6*sin(t*PI)-low*t**2.2;l.push([x,y2,fat*(1.15-t*.3)])}let c=fat+.9;for(let t=0;t<=1;t+=.08){let q2=-PI/2+t*PI*1.15;l.push([to+d*c*Math.cos(q2)+0*c,-low+c+c*
sin(q2),fat*(.85-t*.2)])}let is2=(x,y2)=>l.some(([p,q2,z])=>hypot(x-p,y2-q2)<=z);s.part(is2,back7?[CORAL[1],CORAL[2],CORAL[2]]:CORAL,{seam:DEEP,soft:!0})};arm(-half2*.98,drape,!0),
arm(half2*.98,drape,!0),w>12&&(arm(m-half2*.5,drape+mid),arm(m+half2*.5,drape+mid));let H7=r*2.05,body2=(x,y2)=>{let t=(y2-1)/H7,lean2=(t-.4)*(side2?1.8:.8);return((x-m-lean2)/(r*(.9+
.16*sin(clamp(t,0,1)*PI))))**2+((y2-1-H7/2)/(H7/2+.3))**2<=1.03};s.part(body2,CORAL,{seam:DEEP});let big=r>5.4,y=round2(big?4:3),q=round2(r*.48),x0=side2?-round2(r*.3):0;for(let d of[
-1,1]){let x=round2(m+x0+d*q-(big&&d>0?1:0));s.rows(big?["wk","kk","kk"]:["k","k"],{k:"#3a1c30",w:"#ffffff"},x,y),s.dot(x+(d<0?-1:big?2:1),y-1,"#ff6f78")}return s.dot(m+x0,y-1,DEEP),
big&&s.dot(m+x0-1,y-1,DEEP),s.dot(round2(m-r*.35),round2(H7*.82),"#ffe6dc"),s.dot(round2(m-r*.35)+1,round2(H7*.82)+1,"#ffe6dc"),s},HIDE=["#cf9460","#a5683c","#784527"],STITCH="#563\
01d",WOOL=["#fff4da","#ecd9b0","#c9ad7c"],RIM={b:"#e8c26a",B:"#a87a34",g:"#8fdcf5",w:"#f2fdff",d:"#4a9fc9"},LENS={5:[".bbb.","bwggB","bggdB","bgddB",".BBB."],6:[".bbbb.","bwwggB","\
bwgggB","bgggdB","bggddB",".BBBB."],7:["..bbb..",".bwwgB.","bwwgggB","bwgggdB","bggggdB",".bgddB.","..BBB.."],4:["bbbB","bwgB","bgdB","bBBB"]},flying=({w,side:side2,h=round2(w*.36),
long=clamp(round2(w*.3),4,7),ear=.24,out:out2=0,lens=clamp(round2(w*.25),4,7)})=>{let s=easel(),half2=(w-1)/2,wide2=clamp(w*.11,1.4,2.4),ears=side2?[half2*ear*2]:[-(half2+wide2-.9+
out2),half2+wide2-.9+out2],L=LENS[lens],y0=2,hang=m=>{let f=wide2+(side2?1:0);s.part(flap(m,f,2,-long),HIDE,{seam:STITCH}),s.dot(round2(m),-long-1,STITCH),s.dot(round2(m),-long-2,HIDE[2]),
s.dot(round2(m),-long+1,RIM.b)};if(side2||ears.forEach(hang),s.part(dome(half2,h,2.5),HIDE),w>16)for(let d of side2?[.1]:[-.34,.34])for(let y2=1;y2<h;y2++){let x=round2(half2*d*1.6*
Math.sqrt(max(0,1-(y2/h)**2)));dome(half2-1.5,h-1,2.5)(x,y2)&&s.dot(x,y2,y2%2?STITCH:HIDE[2])}s.part((x,y2)=>y2>=0&&y2<(w>19?2:1)&&abs(x)<=half2+.4,WOOL,{look:(x,y2)=>WOOL[y2?0:(x%
3+3)%3?1:2]}),side2&&ears.forEach(hang);let y=y0+floor(lens/2);for(let x=-round2(half2);x<=half2;x++)dome(half2,h,2.5)(x,y)&&(s.dot(x,y,STITCH),lens>5&&s.dot(x,y-1,STITCH));if(side2){
let x=round2(-half2*.62-lens/2+1);s.rows(L.map(r=>r.slice(lens>>1)),RIM,x-1,y0),s.rows(L,RIM,x+2,y0),ears.forEach(m=>s.dot(round2(m),1,RIM.b))}else s.rows(L,RIM,-lens,y0),s.rows(L,
RIM,1,y0),s.dot(0,y,RIM.B);return s},HEADS={moby:{side:{w:21,deep:2},front:{w:21,deep:2}},rollo:{side:{w:17},front:{w:17}},cobble:{front:{w:27,deep:3}},bruno:{side:{w:21,deep:1},front:{
w:21,deep:1}},gus:{side:{w:11,deep:0},front:{w:11,deep:0}},brick:{front:{w:33,deep:3}},nimbo:{front:{w:29,deep:6}},nook:{front:{w:31,deep:2}},noodle:{front:{w:15,deep:1}},mop:{side:{
w:19,deep:5},front:{w:19,deep:5}},dunk:{side:{w:14,deep:2},front:{w:14,deep:2}},lump:{front:{w:23,deep:-1}}},OWN2={fur:{bruno:{side:{w:22,ear:.42}},moby:{side:{ear:.38,long:5},front:{
long:4}},rollo:{side:{ear:.4,deep:1}},brick:{front:{w:32,out:1.5,wide:2,long:6}},dunk:{side:{ear:.34},front:{deep:0}},gus:{side:{ear:.44,deep:1},front:{deep:1}}},cloth:{gus:{side:{
deep:1,back:1},front:{deep:1,out:1,long:3}},bruno:{side:{back:2,long:7},front:{out:1,long:5}},moby:{side:{back:2,long:5},front:{long:4}},brick:{front:{w:32,out:2,long:8,e:1.6}},nimbo:{
front:{out:2,long:9}},noodle:{front:{out:1,long:4}},dunk:{front:{deep:0}},mop:{front:{out:1}}},octo:{rollo:{side:{deep:0,mid:-1.5,drape:1},front:{deep:0,mid:-1.5,drape:1}},brick:{front:{
deep:0,mid:-2}},lump:{front:{deep:-3,mid:-2}},dunk:{side:{deep:0,mid:-1.5,drape:1},front:{deep:0,mid:-1.5,drape:1}},gus:{side:{deep:1,mid:-1.5,drape:1},front:{deep:1,mid:-1.5,drape:1}}},
flyer:{bruno:{side:{w:22,ear:.42}},moby:{side:{ear:.36,long:4},front:{long:3}},rollo:{side:{ear:.4,deep:1}},brick:{front:{w:32,out:1.5,wide:2,long:6}},nimbo:{front:{out:1}},noodle:{
front:{out:1,long:3}},dunk:{side:{ear:.34},front:{deep:0}},gus:{side:{ear:.44,deep:1},front:{deep:1,out:1,long:2}}}},DRAW={fur:furHat,cloth,octo:octopus,flyer:flying};function storyHat(hat3,who){
let views=HEADS[who],sew=view=>{if(!views[view])return null;let o={...views[view],...OWN2[hat3]?.[who]?.[view]};return DRAW[hat3]({...o,side:view==="side"}).done(o.deep,o.aside)},[
side2,front3]=[sew("side"),sew("front")];return side2&&front3?{...side2,front:front3}:side2||front3}var STORY_HATS=Object.fromEntries(Object.keys(DRAW).map(hat3=>[`story:${hat3}`,Object.
fromEntries(Object.keys(HEADS).map(who=>[who,()=>storyHat(hat3,who)]))]));var{round:round3,abs:abs2,sqrt,atan2:atan22,asin,PI:PI2}=Math,sheet=(w,h)=>{let px=new Array(w*h).fill(null),put3=(x,y,c)=>{x=round3(x),y=round3(y),c!==void 0&&x>=0&&y>=0&&x<w&&y<h&&
(px[y*w+x]=c)};return{w,h,px,put:put3,fill:(x,y,a,b,fn)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++){let c=typeof fn=="function"?fn(i,j):fn;c&&put3(x+i,y+j,c)}},line:(x0,y0,x1,y1,c,thick=1)=>{
let n=Math.max(abs2(x1-x0),abs2(y1-y0),1);for(let i=0;i<=n;i++)for(let k=0;k<thick;k++)put3(x0+(x1-x0)*i/n+k,y0+(y1-y0)*i/n,c)}}},done=({w,h,px},pin)=>{let[x0,y0,x1,y1]=[w,h,0,0];px.
forEach((c,i)=>{if(!c)return;let x=i%w,y=i/w|0;[x0,y0,x1,y1]=[Math.min(x0,x),Math.min(y0,y),Math.max(x1,x),Math.max(y1,y)]});let out2=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
out2.push(px[y*w+x]);return{w:x1-x0+1,h:y1-y0+1,px:out2,pin:[pin[0]-x0,pin[1]-y0]}},sloped=(p,by)=>{let s=sheet(p.w,p.h+12);p.px.forEach((c,i)=>c&&s.put(i%p.w,(i/p.w|0)+6+round3((i%
p.w-p.pin[0])*by),c));let at4=(x,y)=>s.px[y*s.w+x];for(let x=1;x<s.w-1;x++){let y=[...Array(s.h).keys()].find(y2=>at4(x,y2));y!==void 0&&!at4(x-1,y)&&!at4(x+1,y)&&(s.px[y*s.w+x]=null)}
return done(s,[p.pin[0],p.pin[1]+6])},REDS={light:"#ff8f9c",mid:"#e2495b",dark:"#a82c47",band:"#7d2038"},beret=({w,deep:deep4=0,h=round3(w*.42),hang=1,aside:aside2=0,c=REDS,badge:badge2})=>{
let a=w/2+1.6,W6=round3(2*a)+6,m=(W6-1)/2,s=sheet(W6,h+6),top2=3;s.fill(m-(w-5)/2,top2+h-2,w-4,3,(i,j)=>i>w*.7||j>1?c.band:c.dark);for(let y=0;y<h;y++)for(let x=0;x<W6;x++){let u=(x-
m)/a,v=(y+.5-h*.52-u*hang)/(h*.52);if(abs2(u)**2.3+abs2(v)**2.3>1)continue;let lit3=((u+.42)/.36)**2+((v+.42)/.3)**2<1;s.put(x,top2+y,v>.5||u>.55&&v>-.1?c.dark:lit3?c.light:c.mid)}
if(s.fill(m-1,top2-2,2,3,(i,j)=>i||j>1?c.dark:c.mid),badge2){let x=m-w*.26;s.fill(x,top2+h-4,3,3,(i,j)=>i===1||j===1?badge2:null),s.put(x+1,top2+h-3,"#ffffff")}return done(s,[m-aside2,
top2+h-deep4])},PRINT={light:"#ffffff",mid:"#eef1f6",dark:"#c3cad6",fold:"#9aa3b5",ink:"#a9b2c2"},paper=({w,deep:deep4=0,h=round3(w*.55),brim=3,out:out2=2,c=PRINT,boat,news})=>{let W6=w+
2*out2+(boat?8:2),m=(W6-1)/2,s=sheet(W6,h+brim+8),top2=6,half2=w/2-.5;for(let y=0;y<h;y++){let r=half2*(y+.6)/h;for(let x=0;x<W6;x++){let u=x-m;if(abs2(u)>r)continue;let print=y>3&&
y%2&&abs2(u)<r-1.5&&(round3(u)*5+y*3+60)%7>1;s.put(x,top2+y,u>.4?print?c.fold:c.dark:print?c.ink:c.light)}y>1&&s.put(m+.4,top2+y,c.fold)}for(let x=0;x<W6;x++){let u=(x-m)/(half2+out2),
rise2=round3(abs2(u)**2*(boat?4:2));if(abs2(u)>1)continue;let low=top2+h+brim-1-(abs2(u)>.86?1:0)-(boat&&abs2(u)>.7?1:0);for(let y=top2+h-1-rise2;y<=low;y++)s.put(x,y,y===top2+h-1-
rise2?c.light:y===low||u>.62?c.dark:c.mid);news&&abs2(u)<.66&&(x+40)%4&&s.put(x,top2+h+(brim>3?1:0),news)}return boat&&(s.fill(m,top2-6,1,7,"#8a6236"),s.fill(m+1,top2-6,5,3,(i,j)=>i+
abs2(j-1)<5?boat:null)),done(s,[m,top2+h+brim-1-deep4])},FELT={light:"#4a4d66",mid:"#2b2d3e",dark:"#1b1c28",gold:"#ffc93f",brass:"#d9952a",bone:"#fff6e4",cloth:"#d8323f",shade:"#a3\
202f"},SKULLS=[[".www.","wkwkw","wwkww",".www.","w...w",".www.","w...w"],["..www..",".wwwww.","wkkwkkw","wkkwkkw",".wwkww.","..www..","w..w..w",".wwwww.","w.....w"]],pirate=({w,deep:deep4=0,
h=round3(w*.6),c=FELT})=>{let W6=w+4,m=(W6-1)/2,half2=m-.5,big=h>12?1:0,skull=SKULLS[big],band2=big?3:2,s=sheet(W6,h+band2+2);for(let x=0;x<W6;x++){let a=abs2(x-m)/half2;if(a>1)continue;
let top2=round3((h-3)*a**1.7),low=h-1-round3(a**2*(h*.16));for(let y=top2;y<=low;y++)s.put(x,y,y===top2||y===low?x<m+half2*.3?c.gold:c.brass:x>m+half2*.5?c.dark:x<m-half2*.4&&y<top2+
4?c.light:c.mid);if(a<.84)for(let y=low+1;y<=h-1+band2-round3(a**2);y++)s.put(x,y,x>m+half2*.45||y===h-1+band2?c.shade:c.cloth)}let x0=round3(m-skull[0].length/2),y0=round3((h-skull.
length)/2)+(big?0:1);return skull.forEach((l,y)=>[...l].forEach((k,x)=>k!=="."&&s.put(x0+x,y0+y,k==="w"?c.bone:c.dark))),done(s,[m,h-1+band2-deep4])},BEANIE=["#2fb457","#eef3f6"],propeller=({
w,deep:deep4=0,h=round3(w*.45),blade:blade2=round3(w*.42),panels=BEANIE,blades=["#ffd45e","#e2495b"],peak=0,band:band2})=>{let W6=Math.max(w+2*peak,2*blade2+3)+4,m=(W6-1)/2,s=sheet(
W6,h+10),top2=7,half2=w/2,dim=c=>c.replace(/[0-9a-f]{2}/gi,x=>round3(parseInt(x,16)*.74).toString(16).padStart(2,"0"));for(let y=0;y<h;y++){let r=half2*sqrt(1-(1-(y+.7)/h)**2);for(let x=0;x<
W6;x++){let u=x-m;if(abs2(u)>r)continue;let turn2=asin(Math.max(-1,Math.min(1,u/(r+.4))))/PI2+.5,n=Math.min(4,turn2*5|0),tone=panels[n%panels.length];s.put(x,top2+y,turn2>.84||y===
h-1&&turn2>.6?dim(tone):tone)}}band2&&s.fill(m-half2+.5,top2+h-2,w,2,(i,j)=>j||i>w*.8?dim(band2):band2),peak&&s.fill(m-half2-peak+.5,top2+h-1,peak+3,2,(i,j)=>j&&!i?null:j?dim(band2||
panels[0]):band2||panels[0]),s.fill(m-.5,top2-2,2,2,"#c3ced8");for(let[i,c]of blades.entries()){let side2=i?1:-1;for(let x=1;x<=blade2;x++){let thick=x<3?1:x===blade2?2:3;for(let y=0;y<
thick;y++)s.put(m+side2*(x+.5),top2-3-y+(side2<0&&x>2?1:0)-0,y||thick===1?c:dim(c))}}return s.fill(m-.5,top2-4,2,2,(i,j)=>i||j?"#c3ced8":"#ffffff"),done(s,[m,top2+h-1-deep4])},straps=(s,x,y,l,[
light3,dark2])=>{if(typeof l=="number")return s.fill(x-(l>>1)+1,y-4,l,3,(i,j)=>!j&&(!i||i===l-1)?null:j>1||i>l*.7?dark2:light3);for(let[i,[[a,b],[c,e]]]of l.entries())s.line(x+a,y+
b,x+c,y+e,i?dark2:light3,2)},BODY={light:"#8b94aa",mid:"#5a6274",dark:"#3b4152",metal:"#dfe6ee",shade:"#a9b4c2"},camera=({w,h,c=BODY,lens=3,glass=["#1f3f6b","#4fa8e8","#c9ecff"],strap=[],
band:band2=["#c98a4a","#8f5a2c"],pin=[0,0]})=>{let s=sheet(48,40),x=24-(w>>1),y=16;straps(s,24,y,strap,band2),s.fill(x,y,w,h,(i,j)=>(i===0||i===w-1)&&(j===0||j===h-1)?null:j<2?i>w-
3?c.shade:c.metal:i===0?c.light:j===h-1||i===w-1?c.dark:c.mid);let hump2=Math.max(4,w>>1)-((w^w>>1)&1);s.fill(24-(hump2>>1),y-2,hump2,2,(i,j)=>!j&&(i===0||i===hump2-1)?null:i>hump2-
2?c.shade:c.metal),s.fill(x+w-3,y-1,2,1,"#e2495b");let mx=x+(w>>1),my=y+(h+1>>1);for(let v=-lens;v<=lens;v++)for(let u=-lens;u<=lens;u++){let r=sqrt(u*u+v*v);r>lens+.4||my+v<y||my+
v>y+h-1||s.put(mx+u,my+v,r>lens-.6?u+v>1?c.shade:c.metal:r>lens-1.5?glass[0]:glass[1])}return s.put(mx-(lens>2?1:0),my-(lens>2?1:0),glass[2]),done(s,[24+pin[0],y+pin[1]])},GLOW=["#\
1b7f9f","#4fd0e8","#c8f7ff"],fan=({size:size2,frame=["#c3ced8","#7f8b99"],c=GLOW,blade:blade2=["#e6edf4","#97a5b5"],strap=[],band:band2=["#e2495b","#a82c47"],pin=[0,0],bare:bare2,back:back7="\
#232838"})=>{let s=sheet(48,44),x=24-(size2>>1),y=16,m=(size2-1)/2,R5=bare2?m:m-.6;return straps(s,24,y,strap,band2),s.fill(x,y,size2,size2,(i,j)=>{let u=i-m,v=j-m,r=sqrt(u*u+v*v),
far3=i===size2-1||j===size2-1;if(r>R5+.3)return bare2||(i===0||i===size2-1)&&(j===0||j===size2-1)?null:frame[far3?1:0];if(r>R5-.8)return u+v<-R5*.7?c[2]:u+v>R5*.7?c[0]:c[1];if(r<1.5)
return u+v>.5?"#a82c47":"#e2495b";let t=(atan22(v,u)/(2*PI2)*3+4.75)%1;return t>.24&&t<.76?blade2[t>.56?1:0]:back7}),done(s,[24+pin[0],y+pin[1]])},SLIP={page:"#ffffff",shade:"#d3db\
e8",ink:"#a9b4c6",wire:"#2f7fd8",lit:"#8cc6ff"},clip=({w,h,c=SLIP,wide:wide2=5,long=8,at:at4=1,curl=2,strap=[],band:band2=["#6cb4f0","#2f6fb0"],pin=[0,0],lines:lines2=!0,drawn:drawn6})=>{
let s=sheet(48,44),x=24-(w>>1),y=16;straps(s,24,y,strap,band2),s.fill(x,y,w,h,(i,j)=>i+j>w+h-2-curl?null:i+j>w+h-3-curl||i===w-1?c.shade:lines2&&j>2&&j%2&&i>0&&i<w-2-(j%4===1?2:0)?
c.ink:c.page),drawn6&&drawn6(s,x,y);let a=x+at4,b=y-3,wire2=(u,v,k=c.wire)=>s.put(a+u,b+v,k);for(let v=0;v<long;v++)for(let u=0;u<wide2;u++){let side2=u===0||u===wide2-1,end=v===0||
v===long-1,inner=u===2&&v>1&&v<long-2||v===2&&u>1&&u<wide2-1;side2&&!end||end&&!side2?wire2(u,v,u===0||v===0?c.lit:c.wire):inner&&wide2>4?wire2(u,v):!side2&&v<3&&wire2(u,v,c.shade)}
return done(s,[24+pin[0],y+pin[1]])},V=(w,up,n,low=0)=>[[[-w-1,-up],[-n-1,low]],[[w,-up],[n,low]]],own=(l,pin,more)=>({w:l[0].length,h:l.length,px:l.flatMap(r=>[...r].map(k=>({m:REDS.
mid,l:REDS.light,d:REDS.dark,b:REDS.band})[k]||null)),pin,...more}),PIECES={"hwmon:propeller":{rollo:()=>propeller({w:13,h:6,blade:6,panels:["#ff8a3d","#fff3d6"],blades:["#4fd0e8",
"#e2495b"]}),cobble:()=>propeller({w:25,h:10,blade:9,band:"#1f8a40",deep:3}),bruno:()=>propeller({w:18,h:8,blade:8,band:"#1f8a40",peak:4,deep:1}),gus:()=>propeller({w:11,h:5,blade:6,
peak:3,deep:1}),moby:()=>propeller({w:21,h:9,blade:9,panels:["#ffb02e","#fff3d6"],blades:["#e2495b","#35c26a"],band:"#e2495b",deep:3}),brick:()=>propeller({w:27,h:10,blade:11,panels:[
"#2f9a9a","#eef3f6"],blades:["#ffd45e","#5b8cff"],band:"#20757a",deep:3}),nimbo:()=>propeller({w:27,h:10,blade:11,panels:["#2fb457","#2fb457","#ffd45e"],blades:["#ffffff","#e2495b"],
band:"#1f8a40",deep:6}),nook:()=>propeller({w:23,h:9,blade:10,band:"#1f8a40",deep:2}),dunk:()=>propeller({w:15,h:7,blade:7,panels:["#e2495b","#fff3d6"],blades:["#5b8cff","#ffd45e"],
deep:2}),mop:()=>propeller({w:19,h:10,blade:9,panels:["#2f9a9a","#fff3d6"],blades:["#e2495b","#ffd45e"],band:"#20757a",deep:6}),lump:()=>propeller({w:21,h:8,blade:9,panels:["#4fa8e\
8","#fff3d6"],blades:["#e2495b","#ffd45e"],band:"#2f6fb0",deep:2}),noodle:()=>propeller({w:12,h:6,blade:7,panels:["#e2495b","#fff3d6"],blades:["#4fd0e8","#ffd45e"],band:"#a82c47",deep:3})},
"comfy-chat:beret":{rollo:()=>own([".......dm...........","....mmmmmmmm........","..mlllmmmmmmmmm.....",".mllmmmmmmmmmmmmm...",".mmmmmmmmmmmmmmmmmd.","..dmmmmmmmmmmmmmmddd","...bbb\
bbbbbbmmmddddd","...........dddddddd.",".............dddd..."],[9,6],{flat:!0,front:own([".........d.........","........mm.........",".....mmmmmmmmmm....","..mmmllmmmmmmmmmm..","mm\
mllmmmmmmmmmmmmm.","mmmmmmmmmmmmmmmmmd.","mmmmmmmmmmmmmmdddd.",".ddddmmmmmdddddd...","....bbbbbbbbbb....."],[8,6])}),cobble:()=>beret({w:25,h:10,hang:1.5,deep:3}),bruno:()=>beret({
w:18,h:8,deep:1}),gus:()=>own(["......dm.....","..mmmmmmmmm..",".mllmmmmmmmm.","mllmmmmmmmmmd","mmmmmmmmmmmdd",".bbbbbbbbdddd","..........dd."],[6,2]),moby:()=>beret({w:21,h:9,aside:2,
badge:"#ffd45e",deep:3}),brick:()=>beret({w:27,h:10,hang:1.5,c:{light:"#7f9bff",mid:"#3f5fd0",dark:"#2a3f96",band:"#1d2c6b"},deep:3}),nimbo:()=>beret({w:27,h:11,hang:1.5,deep:6}),nook:()=>beret(
{w:23,h:9,deep:2}),dunk:()=>beret({w:15,h:7,deep:2}),mop:()=>beret({w:21,h:9,hang:1.5,deep:5}),lump:()=>beret({w:21,h:8,hang:1.5,deep:2}),noodle:()=>beret({w:12,h:6,hang:1,deep:3})},
"clean-paste:hat":{rollo:()=>paper({w:14,h:8,out:1}),cobble:()=>paper({w:26,h:13,brim:5,news:"#e2495b",deep:3}),bruno:()=>paper({w:19,h:10,brim:4,news:"#6b7690",deep:1}),gus:()=>paper(
{w:11,h:7,out:1,deep:1}),moby:()=>paper({w:20,h:8,out:4,brim:5,boat:"#e2495b",deep:3}),brick:()=>paper({w:28,h:13,brim:5,news:"#6b7690",deep:3}),nimbo:()=>paper({w:27,h:12,brim:5,news:"\
#e2495b",deep:6}),nook:()=>paper({w:26,h:11,out:1,brim:4,news:"#6b7690",deep:2}),dunk:()=>paper({w:15,h:7,out:1,deep:2}),mop:()=>paper({w:19,h:12,out:1,brim:4,news:"#6b7690",deep:6}),
lump:()=>paper({w:22,h:10,brim:4,news:"#6b7690",deep:2}),noodle:()=>paper({w:11,h:8,out:0,brim:3,news:"#6b7690",deep:3})},"story:pirate":{rollo:()=>pirate({w:17,h:11}),cobble:()=>pirate(
{w:30,h:18,deep:3}),bruno:()=>pirate({w:23,h:14,deep:1}),gus:()=>pirate({w:14,h:10,deep:1}),brick:()=>pirate({w:32,h:18,deep:3}),nimbo:()=>pirate({w:31,h:18,deep:6}),nook:()=>pirate(
{w:30,h:17,deep:2}),noodle:()=>pirate({w:13,h:10,deep:3}),mop:()=>pirate({w:21,h:14,deep:5}),dunk:()=>pirate({w:16,h:10,deep:2}),lump:()=>pirate({w:23,h:14,deep:-1})},...STORY_HATS,
"comfy-chat:camera":{rollo:()=>camera({w:11,h:7,lens:2,strap:[[[9,-9],[4,-1]]],pin:[1,1]}),cobble:()=>camera({w:15,h:8,strap:V(14,3,7,1),pin:[0,1]}),bruno:()=>({...camera({w:13,h:8}),
cord:{colours:["#35b5ac","#1f7f7a"]}}),gus:()=>({...camera({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),moby:()=>({...camera({w:13,h:8,c:{light:"#ffe58a",mid:"#ffc62e",dark:"\
#c98a12",metal:"#fff1b8",shade:"#e0a52a"},pin:[0,4]}),back:{x:48,y:40,strap:"#ff8a3d"}}),brick:()=>({...camera({w:13,h:9}),cord:{at:[5,4.4],colours:["#ffd45e","#d99526"]}}),nimbo:()=>camera(
{w:15,h:8,strap:V(16,2,7,1),pin:[0,3]}),nook:()=>camera({w:11,h:7,lens:2,pin:[0,-1]}),dunk:()=>({...camera({w:11,h:8}),cord:{colours:["#ffd45e","#d99526"]}}),mop:()=>({...camera({w:13,
h:8}),cord:{colours:["#5fc0c8","#2c7f8a"]}}),lump:()=>({...camera({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),noodle:()=>({...camera({w:13,h:8}),cord:{colours:["#ffd45e","#d\
99526"]}})},"hwmon:fan":{rollo:()=>fan({size:9,strap:[[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>fan({size:11,strap:V(14,3,5,1),pin:[0,3]}),bruno:()=>({...fan({size:11}),cord:{colours:[
"#e2495b","#a82c47"]}}),gus:()=>({...fan({size:11,pin:[0,2]}),cord:{colours:["#e2495b","#a82c47"]}}),moby:()=>fan({size:15,bare:!0,c:["#a82c47","#e2495b","#ff8f9c"],back:"#1f5f9e",
pin:[0,4]}),brick:()=>({...fan({size:11}),cord:{at:[5,3],colours:["#e2495b","#a82c47"]}}),nimbo:()=>fan({size:11,strap:V(16,2,5,1),pin:[0,4],c:["#8a3fc4","#c77dff","#f0d6ff"]}),nook:()=>fan(
{size:11,pin:[-14,7]}),dunk:()=>({...fan({size:11,pin:[0,2]}),cord:{colours:["#e2495b","#a82c47"]}}),mop:()=>({...fan({size:11}),cord:{colours:["#5fc0c8","#2c7f8a"]}}),lump:()=>({...fan(
{size:11}),cord:{colours:["#4fa8e8","#2f6fb0"]}}),noodle:()=>({...fan({size:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}})},"clean-paste:clip":{rollo:()=>clip({w:8,h:9,wide:4,long:6,strap:[
[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>clip({w:12,h:9,long:7,strap:V(14,3,5,1),pin:[0,1]}),bruno:()=>({...clip({w:10,h:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),gus:()=>({...clip(
{w:9,h:9,c:{...SLIP,page:"#ffe98a",shade:"#e0b83e",ink:"#c49a2c"},at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),moby:()=>({...clip({w:11,h:10}),back:{x:50,y:37}}),brick:()=>({...clip(
{w:9,h:8,long:6,pin:[1,0]}),cord:{at:[5,3],colours:["#7ddb8f","#2f9a55"]}}),nimbo:()=>clip({w:12,h:10,long:7,strap:V(16,2,5,1),pin:[0,3]}),nook:()=>clip({w:10,h:8,long:6,pin:[0,-2]}),
dunk:()=>({...clip({w:8,h:8,wide:4,long:6,at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),mop:()=>({...clip({w:10,h:10}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),lump:()=>({...clip({w:11,
h:9,long:7}),cord:{colours:["#e2495b","#a82c47"]}}),noodle:()=>({...clip({w:10,h:9,at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}})}},INK4="#17131f",rows=(l,key)=>{let w=l[0].length,of={
k:INK4,...key};return{w,h:l.length,px:l.flatMap(r=>[...r].map(c=>of[c]||null))}},RAM={g:"#2fb457",G:"#1f8a40",d:"#2f3440",D:"#4d5566",y:"#ffd45e"},PAINTS={o:"#d9a05f",O:"#b87b3c",l:"\
#f0c083",r:"#e2495b",y:"#ffd45e",b:"#4fa8e8",g:"#4fb963",w:"#ffffff"},COOKIE={o:"#e8b566",l:"#ffdf9e",O:"#c08a3e",w:"#ffffff",r:"#e2495b"},SNACKS={"hwmon:ram":[["kkkkkkkkkkk","kggg\
ggggggk","kgddgddgddk","kgddgddgddk","kyykyyyyyyk",".kkkkkkkkk."],["kkkkkkkkkkkkkk","kggggggggggggk","kgDDdgDDdgDDdk","kgdddgdddgdddk","kgdddgdddgdddk","kGGGGGGGGGGGGk","kyykyyyyyy\
kyyk",".kkkkkkkkkkkk."],["kkkkkkkkkkkkkkk","kgggggggggggggk","kgggggggggggggk","kgDDdgDDdgDDdgk","kgDddgDddgDddgk","kgdddgdddgdddgk","kgdddgdddgdddgk","kGGGGGGGGGGGGGk","kyykyykyyk\
yykyk","kyykyykyykyykyk",".kkkkkkkkkkkkk."],RAM],"comfy-chat:palette":[["..kkkkkk..",".klooooook","klrroyyook","korroyyobk","koooooobbk","kokkoggoOk",".kkkoggOk.","...kkkkk.."],[".\
..kkkkkkk...",".kklllllookk.","klloyyoorrook","kloyyyyorrrok","koooyyoooooOk","kobbooooggoOk","kobbbookkggOk",".koooookkoOk.","..kkOOOOOkk..","....kkkkk...."],["....kkkkkkk....",".\
.kklllllookk..",".kllooyyoooook.","kllooyyyyorrrok","klobboyyoorwrok","kobbbbooooorrOk","kobwbooooooooOk","koobbokkkoggoOk",".koooookkgggOk.",".kkOoooooggOkk.","...kkOOOOOkk...",".\
....kkkkk....."],PAINTS],"clean-paste:cookie":[["...kkkkk..",".kklloookk","kloooooook","kooookoooO","kooOkkkoOk",".kkkwwkkk.","...kwrwk..","....kkkk.."],["....kkkkk....","..kkllloo\
kk..",".kllooooooOk.","klloooooooOOk","koooookoooOOk","kooookkkooOOk","kOOOkwwwkOOk.",".kkkkwrrwkk..","....kwwwwk...",".....kkkk...."],[".....kkkkkk....","...kkllllookk..","..klllo\
ooooOOk.",".klloooooooooOk","klloooookoooOOk","klooooookkooOOk","kooooookkkooOOk","koooOkwwwwkOOk.",".kOOkkwrrrwkk..","..kkk.kwwwwwk..","......kwrrwwk..",".......kkkkk..."],COOKIE]},
MOUTH={rollo:0,gus:1,cobble:1,bruno:2,moby:2,brick:2,nimbo:2,nook:1,dunk:1,mop:1,lump:2,noodle:1},SLOPE={bruno:-.14,rollo:.12},made2=new Map;function fitted(thing,mascot){let key=`${thing}\
/${mascot}`;if(!made2.has(key)){let own3=Object.hasOwn(PIECES,thing)&&PIECES[thing][mascot],bite2=Object.hasOwn(SNACKS,thing)&&Object.hasOwn(MOUTH,mascot)&&SNACKS[thing],p=own3?own3():
bite2?rows(bite2[MOUTH[mascot]],bite2[3]):null,head2=/propeller|beret|story:|hat$/.test(thing);made2.set(key,p&&head2&&!p.flat&&SLOPE[mascot]?{...sloped(p,SLOPE[mascot]),front:p.front||
p}:p)}return made2.get(key)}var FITTED=[...Object.keys(PIECES),...Object.keys(SNACKS)];var kitchens=new WeakMap;function kitchen(pack3){if(kitchens.has(pack3))return kitchens.get(pack3);let food=Object.create(null),{draw:draw5,thing}=pack3,[base,stands4]=pack3.tailor?.
bite||[];pack3.draw=(n,f,o={})=>{let items=pack3.hands?.items;if(n!==base||!stands4||!food[o.item]||!items?.[o.item])return draw5(n,f,o);let mine=items[stands4];items[stands4]=items[o.
item];try{return draw5(n,f,o)}finally{items[stands4]=mine}},pack3.thing=(n,o)=>food[n]||thing(n,o);let k={food,base};return kitchens.set(pack3,k),k}function serve(pack3,x,pic3){let{
food,base}=kitchen(pack3),items=!pack3.custom&&pack3.hands?.items,own3=pack3.foods.find(f=>f.eat===base)||pack3.foods[0],snack=Object.assign(x,{eat:base||own3.eat,...own3.skip&&{skip:!0}});
if(food[x.id]=pic3,items){let{rect,whole:large}=pack3.hands,{w,h,px}=pic3;items[x.id]=(d,a,b)=>{let x0=Math.round(a)-(w>>1),y0=Math.round(b)-h+1,draw5=()=>px.forEach((c,i)=>c&&rect(
d,x0+i%w,y0+Math.floor(i/w),1,1,c));large?large(a,b,draw5):draw5()}}return pack3.tailor.food?.(x.id,pic3),pack3.foods.push(snack),()=>{drop(pack3.foods,snack),pack3.tailor.food?.(x.
id,null)}}var TREASURES=[{at:3,id:"clean-paste:cookie",name:"Fortune cookie",kind:"foods",rarity:"rare"},{at:8,id:"clean-paste:hat",name:"Paper hat",on:"head",rarity:"rare"},{at:15,id:"comfy\
-chat:palette",name:"Palette cookie",kind:"foods",rarity:"rare"},{at:22,id:"clean-paste:clip",name:"Paper clip",on:"neck",rarity:"rare"},{at:30,id:"comfy-chat:beret",name:"Beret",on:"\
head",rarity:"epic"},{at:38,id:"hwmon:ram",name:"Memory stick",kind:"foods",rarity:"epic"},{at:47,id:"comfy-chat:camera",name:"Camera",on:"neck",rarity:"epic"},{at:58,id:"hwmon:fan",
name:"Little fan",on:"neck",rarity:"epic"},{at:70,id:"hwmon:propeller",name:"Propeller cap",on:"head",rarity:"legendary"}].map(x=>({kind:"wear",...x,reward:`snail-${x.id.replace(":",
"-")}`})),GIFTS=[{id:"story:pirate",name:"Pirate hat",kind:"wear",on:"head",rarity:"epic",reward:"story-map"},{id:"story:fur",name:"Fur hat",kind:"wear",on:"head",rarity:"epic",reward:"\
story-ice"},{id:"story:cloth",name:"Pharaoh’s cloth",kind:"wear",on:"head",rarity:"epic",reward:"story-sand"},{id:"story:octo",name:"Little octopus",kind:"wear",on:"head",rarity:"\
epic",reward:"story-deep"},{id:"story:flyer",name:"Flying cap",kind:"wear",on:"head",rarity:"epic",reward:"story-sky"}],given=new WeakMap,things=new WeakMap;function treasures(pack3){
if(pack3.custom||!pack3.tailor)return;given.has(pack3)||(given.set(pack3,new Map),things.set(pack3,{}));let mine=given.get(pack3),all2=things.get(pack3);for(let{id,name,kind:kind2,
on:on2,rarity,reward}of[...TREASURES,...GIFTS]){let pic3=fitted(id,pack3.id);if(!pic3||pack3[kind2].some(x=>x.id===id))continue;let thing=all2[id]||={id,name,rarity,reward,auto:!1};
if(kind2==="foods"){mine.set(id,serve(pack3,thing,pic3));continue}let cut=sewn(pic3,pic3.pin),slots=pack3.slots||={},l=slots[on2]||=[];pic3.front&&(cut.front=sewn(pic3.front,pic3.front.
pin)),pack3.tailor[on2](id,cut),l.push(id),pack3.wear.push(thing),mine.set(id,()=>{drop(pack3.wear,thing),drop(l,id),pack3.tailor[on2](id,null)})}}function due3(packs,save,n){for(let x of TREASURES){if(x.at>n)return null;if(save.awards.includes(x.reward))continue;let l=packs.filter(p=>p[x.kind].some(y=>y.id===x.id&&y.reward));
if(l.length)return{award:x.reward,all:l.map(pack3=>({pack:pack3,kind:x.kind,thing:pack3[x.kind].find(y=>y.id===x.id)}))}}return null}function nextAt(packs,save){let x=TREASURES.find(
y=>!save.awards.includes(y.reward)&&packs.some(p=>p[y.kind].some(z=>z.id===y.id&&z.reward)));return x?Math.max(x.at,save.snail.all+1):0}var MINUTE=60,PARCELS={each:[15*MINUTE,90*MINUTE],runsOn:30,working:5*MINUTE,alone:5*MINUTE,snacks:[1,3],odds:{coin:15,coins:2.5,common:6,uncommon:3.6,rare:2,epic:.9,legendary:.5},
coins:3,sure:15,topUp:.25},TIERS=["common","uncommon","rare","epic","legendary"];function finds(packs,save,settings,emojis=!1){let out2=Object.fromEntries(TIERS.map(r=>[r,[]]));for(let pack3 of packs){
if(emojis)for(let thing of emojisOf(pack3.id))thing.price&&!hasEmoji(thing,save.pets[pack3.id],settings)&&out2[thing.rarity].push({pack:pack3,kind:"emojis",thing});for(let kind2 of KINDS)
for(let thing of pack3[kind2])priceOf(thing)&&!thing.season&&!thing.from&&!bought(kind2,thing,save.pets[pack3.id],settings)&&out2[rarityOf(thing)].push({pack:pack3,kind:kind2,thing})}
return out2}function pick(packs,save,settings,rnd13=Math.random,emojis=!1){let[a,b]=PARCELS.snacks,out2={snacks:a+Math.floor(rnd13()*(b-a+1)),coins:0,find:null},special=due3(packs,
save,save.snail.all+1);if(special)return{...out2,award:special.award,find:special.all[Math.floor(rnd13()*special.all.length)]};if(settings.unlocked)return out2;let all2=finds(packs,
save,settings,emojis),{odds}=PARCELS,draw5=(names,r)=>names.find(k=>(r-=odds[k])<0),due4=save.snail.dry+1>=PARCELS.sure,left=TIERS.filter(k=>all2[k].length),what=due4&&left.length?
draw5(left,rnd13()*left.reduce((n,k)=>n+odds[k],0))||left[0]:draw5(Object.keys(odds),rnd13()*100);return what==="coin"||what&&!all2[what]?.length&&what!=="coins"?out2.coins=1:what===
"coins"?out2.coins=PARCELS.coins:what&&(out2.find=all2[what][Math.floor(rnd13()*all2[what].length)]),out2}var count=v=>Number.isFinite(v)&&v>0?Math.min(1e7,Math.floor(v)):0,isDay2=d=>/^\d{4}-\d\d-\d\d$/.
test(d);function cleanSnail(raw){let s=raw&&typeof raw=="object"?raw:{};return{sec:count(s.sec),day:isDay2(s.day)?s.day:"",n:count(s.n),all:count(s.all),dry:count(s.dry),since:isDay2(
s.since)?s.since:"",topped:s.topped===!0}}function mergeSnail(a,b){return{...a.all!==b.all?a.all>b.all?a:b:a.day!==b.day?a.day>b.day?a:b:a.sec>=b.sec?a:b,topped:a.topped||b.topped}}
function wayTo(s,today){let n=s.day===today?s.n:0,need=PARCELS.each[n];return s.since?{k:1,ready:!0,left:0}:need===void 0?null:{k:Math.min(1,s.sec/need),ready:s.sec>=need,left:Math.
max(0,need-s.sec)}}function gather(s,sec,today){return!wayTo(s,today)||s.since||(s.sec+=sec,!wayTo(s,today).ready)?!1:(s.since=today,!0)}function used(s,today,found){let day2=s.since||
today,n=s.day===day2?s.n:0;return Object.assign(s,{sec:0,since:"",day:s.day>day2?s.day:day2,all:s.all+1,dry:found===null?s.dry:found?0:s.dry+1}),s.day===day2&&(s.n=n+1),!n}var owned=(save,{
pack:pack3,kind:kind2,thing})=>{save.pets[pack3.id].bought[keyOf(kind2,thing.id)]=0};function topUp(save,coins){if(save.snail.topped)return 0;let more=Math.ceil(coins*PARCELS.topUp);
return save.snail.topped=!0,save.purse.made+=more,more}var DAILY=[2,1],FEUDS=2,COOLS=7,FORGETS=10,RESTS=5,TRIES=3,pair2=(a,b)=>[a,b].sort().join("|"),BORN={"brick|nimbo":-6,"brick|nook":4,"nimbo|nook":2,"dunk|gus":-3,"mop|nook":4,"brun\
o|lump":3,"nook|noodle":5},KINDS_OF_MEMORY=["play","cosy","share","music","help","trick","rob","stage","sorry","over"],DAY2=864e5,isDay3=d=>typeof d=="string"&&/^\d{4}-\d\d-\d\d$/.
test(d),isId=x=>typeof x=="string"&&/^[a-z][\w-]{0,40}$/i.test(x),clamp2=(n,a,b)=>Math.max(a,Math.min(b,n)),whole=(n,most2)=>Number.isFinite(n)?clamp2(Math.floor(n),0,most2):0,since=(day2,today)=>Math.
round((Date.parse(today)-Date.parse(day2))/DAY2),plain=raw=>raw&&typeof raw=="object"?raw:{},bondOf=(save,k)=>save.bonds[k]??BORN[k]??0,tieOf=(save,k)=>save.ties?.[k],feudOf=(save,k)=>bondOf(
save,k)<=-5?tieOf(save,k)?.f||{by:"",day:"",tries:0,last:""}:null,has=(k,id)=>k.split("|").includes(id),all=save=>[...new Set([...Object.keys(save.bonds),...Object.keys(BORN)])],friendsOf=(save,id)=>all(
save).filter(k=>has(k,id)&&bondOf(save,k)>=5).sort((a,b)=>bondOf(save,b)-bondOf(save,a)||(a<b?-1:1)).map(k=>k.split("|").find(x=>x!==id)),bestOf=(save,id)=>{let[q]=friendsOf(save,id);
return q&&bondOf(save,pair2(id,q))>=10&&friendsOf(save,q)[0]===id?q:""},feuds=(save,here)=>all(save).filter(k=>bondOf(save,k)<=-5&&(!here||k.split("|").every(id=>here.includes(id)))),
cleanBonds=raw=>{let out2={};for(let[k,n]of Object.entries(plain(raw)).slice(0,1e3)){let[a,b]=k.split("|");b&&isId(a)&&isId(b)&&a!==b&&pair2(a,b)===k&&Number.isFinite(n)&&n&&(out2[k]=
clamp2(Math.round(n),-12,12))}return out2},cleanTies=raw=>{let out2={};for(let[k,x]of Object.entries(plain(raw)).slice(0,1e3)){let[a,b]=k.split("|"),t=plain(x),f=t.f&&plain(t.f);if(!isId(
a)||!isId(b)||a===b||pair2(a,b)!==k)continue;let y={l:kept((Array.isArray(t.l)?t.l:[]).filter(m=>Array.isArray(m)&&KINDS_OF_MEMORY.includes(m[0])&&[a,b].includes(m[1])&&isDay3(m[2])).
map(m=>m.slice(0,3)))};isDay3(t.up)&&Object.assign(y,{up:t.up,got:whole(t.got,9)}),isDay3(t.down)&&(y.down=t.down),f&&isDay3(f.day)&&(y.f={by:[a,b].includes(f.by)?f.by:"",day:f.day,
tries:whole(f.tries,TRIES),last:isDay3(f.last)?f.last:""}),out2[k]=y}return out2};function sortOut(bonds){let n={},out2={};for(let[k,v]of Object.entries(bonds).sort((a,b)=>b[1]-a[1])){
let l=k.split("|");if(out2[k]=v,!(v<5)&&(out2[k]=l.some(id=>(n[id]||0)>=3)?4:5,out2[k]===5))for(let id of l)n[id]=(n[id]||0)+1}return out2}var entry=(save,k)=>(save.ties||={})[k]||=
{l:[]},set=(save,k,n)=>{let is2=clamp2(n,-12,12)||(k in BORN?1:0);is2?save.bonds[k]=is2:delete save.bonds[k]},SORE=["trick","rob","stage"],kept=l=>{let sore=m=>SORE.includes(m[0]),
[nice,bad]=[l.filter(m=>!sore(m)).slice(-3),l.filter(sore).slice(-3)];return l.filter(m=>nice.includes(m)||bad.includes(m))};function remember(save,k,kind2,who,today){let t=entry(save,
k);t.l=kept([...t.l.filter(m=>m[0]!==kind2||m[1]!==who),[kind2,who,today]])}function happen(save,k,n,{kind:kind2,who,today,here,temper=!1,small=!1,sorry=!1}){if(!n)return"";let was=bondOf(
save,k),ids=k.split("|");if(was<=-5||small&&was>=2)return"";let t=entry(save,k),pals=ids.map(id=>friendsOf(save,id).length);if(kind2&&remember(save,k,kind2,who,today),n<0)return temper&&
canFallOut(save,k,today,here,sorry?FEUDS:FEUDS-1)?(fallOut(save,k,who,today),"feud"):(t.down===today||(t.down=today,set(save,k,Math.max(-4,was-1))),"");let got=t.up===today&&t.got||
0,most2=DAILY[was>=5?1:0],is2=Math.min(was+clamp2(most2-got,0,n),12);is2>=5&&was<5&&pals.some(m=>m>=3)&&(is2=Math.max(was,4)),was<5&&(is2=Math.min(is2,5)),Object.assign(t,{up:today,
got:got+is2-was});let before2=bestOf(save,ids[0])===ids[1];return set(save,k,is2),is2>=5&&was<5?"friends":!before2&&bestOf(save,ids[0])===ids[1]?"best":""}var canFallOut=(save,k,today,here,most2)=>{
let l=feuds(save,here),made4=tieOf(save,k)?.l.find(m=>m[0]==="sorry"||m[0]==="over");return bondOf(save,k)<5&&l.length<most2&&!l.some(x=>tieOf(save,x)?.f?.day===today&&tieOf(save,x).
f.by)&&!(made4&&since(made4[2],today)<RESTS)};function fallOut(save,k,by,today){set(save,k,-6),entry(save,k).f={by,day:today,tries:0,last:""}}function tryAt(save,a,b,today){let f=feudOf(
save,pair2(a,b));return f&&f.by===a&&f.day!==today&&f.last!==today&&f.tries<TRIES?f.tries+1:0}function tried(save,a,b,today){let f=tieOf(save,pair2(a,b))?.f;return!f||(f.last=today,
++f.tries<TRIES)?!1:(makeUp(save,pair2(a,b),"sorry",a,today),!0)}var cooled=(save,k,today)=>{let f=feudOf(save,k);return!!f&&isDay3(f.day)&&since(f.day,today)>=COOLS};function makeUp(save,k,kind2,who,today){
delete entry(save,k).f,set(save,k,1),remember(save,k,kind2,who,today)}function newDay(save,today){let any2=!1;for(let k of feuds(save)){let f=tieOf(save,k)?.f;if(!f)entry(save,k).f=
{by:"",day:today,tries:0,last:""};else if(since(f.day,today)>=FORGETS)makeUp(save,k,"over",k.split("|")[0],today);else if(f.day>today)f.day=today;else continue;any2=!0}return any2}var MAPS=[{id:"map",award:"story-map"},{id:"ice",award:"story-ice"},{id:"sand",award:"story-sand"},{id:"deep",award:"story-deep"},{id:"sky",award:"story-sky"}],isId2=x=>typeof x=="\
string"&&x.length>0&&x.length<60,isDay4=d=>/^\d{4}-\d\d-\d\d$/.test(d),part=p=>({by:p.by,day:p.day,...isId2(p.egg)&&{egg:p.egg}}),ok=p=>!!p&&isId2(p.by)&&isDay4(p.day);function clean(raw,id){
let s=raw&&typeof raw=="object"?raw:{},out2={id,parts:[]};if(s.id!==id||!Array.isArray(s.parts))return out2;for(let p of s.parts.slice(0,5)){if(!ok(p))break;out2.parts.push(part(p))}
out2.parts.length===5&&ok(s.end)&&(out2.end=part(s.end));let seen3=Math.min(far(out2),Math.floor(s.seen));return seen3>0&&(out2.seen=seen3),out2}var joined=l=>{let n=l.findIndex(s=>!s.
end),more=l.slice(1,n<0?l.length:n+1).filter(s=>s.parts.length);return more.length?{...l[0],more}:l[0]};function cleanStory(raw){let more=Array.isArray(raw?.more)?raw.more:[];return joined(
MAPS.slice(0,more.length+1).map(({id},i)=>clean(i?more[i-1]:raw,id)))}var maps=s=>[s,...s.more||[]],latest=s=>maps(s).at(-1),mapOf=s=>latest(s).end&&after(s)?after(s).id:latest(s).
id,awardOf=s=>MAPS.find(m=>m.id===latest(s).id).award,far=s=>s.parts.length+(s.end?1:0);function merged(a,b){if(!a||!b)return a||b;let last=s=>(s.end||s.parts.at(-1))?.day||"",{more:_,
...most2}=far(a)!==far(b)?far(a)>far(b)?a:b:last(b)<last(a)?b:a,seen3=Math.max(a.seen||0,b.seen||0);return seen3?{...most2,seen:seen3}:most2}function mergeStory(a,b){let[l,k]=[maps(
a),maps(b)];return joined(Array.from({length:Math.max(l.length,k.length)},(_,i)=>merged(l[i],k[i])))}var DAY3=864e5,between=(a,b)=>(Date.parse(b)-Date.parse(a))/DAY3,after=s=>MAPS[maps(
s).length];function nextPart(s,today,found){let at4=latest(s),n=at4.parts.length;return at4.end?after(s)&&between(at4.end.day,today)>=14?1:0:n?at4.parts[n-1].day<today?n+1:0:found>=
5?1:0}function tell(s,{by,egg,day:day2}){let p=part({by,egg,day:day2}),at4=latest(s);at4.end?after(s)&&(s.more||=[]).push({id:after(s).id,parts:[p]}):at4.parts.length<5?at4.parts.push(
p):at4.end=p}function waitsFor(s,id,others2,passed2){let{parts:parts3,end}=latest(s);return!end&&parts3.length<5&&passed2<3&&parts3.some(p=>p.by===id)&&others2.some(o=>!parts3.some(
p=>p.by===o))}var SLOTS=["neck","head","hand"],pieces=wear=>String(wear||"").split("+"),has2=(wear,list2)=>list2.includes(wear)||pieces(wear).some(x=>list2.includes(x)),slotOf=(pack3,id)=>SLOTS.
findIndex(k=>pack3.slots?.[k]?.includes(id));function fits(pack3,wear){let l=pieces(wear);if(!l.every(x=>pack3.wear.some(w=>w.id===x)))return!1;if(l.length===1)return!0;let at4=l.map(
x=>slotOf(pack3,x));return!l.includes(pack3.wear[0].id)&&at4.every((n,i)=>n>=0&&(!i||n>at4[i-1]))}function putOn(pack3,now4,id){let bare2=pack3.wear[0].id,slot=slotOf(pack3,id);if(slot<
0)return id;let on2=SLOTS.map((_,n)=>pieces(now4).find(x=>x!==bare2&&slotOf(pack3,x)===n));return on2[slot]=id===bare2||on2[slot]===id?void 0:id,on2.filter(Boolean).join("+")||bare2}
function isOn(pack3,now4,id){let l=pieces(now4),slot=slotOf(pack3,id);return l.includes(id)?!0:id===pack3.wear[0].id&&slot>=0&&l.every(x=>slotOf(pack3,x)>=0&&slotOf(pack3,x)!==slot)}var LOOKS=24,GROUPS=8,FAVS=12,isId3=x=>typeof x=="string"&&/^[\w:.-]{1,60}$/.test(x),isWear=x=>typeof x=="string"&&/^[\w:.+-]{1,200}$/.test(x),list=x=>Array.isArray(x)?x:[],days=x=>typeof x==
"string"&&/^\d{4}-\d\d-\d\d$/.test(x),sameLook=(a,b)=>a.wear===b.wear&&a.colour===b.colour&&a.back===b.back;function cleanKept(s){let looks2={},daily={};for(let[id,l]of Object.entries(
s.looks&&typeof s.looks=="object"?s.looks:{})){let kept4=[];for(let x of list(l))x&&isWear(x.wear)&&!kept4.some(y=>sameLook(x,y))&&kept4.push({wear:x.wear,colour:isId3(x.colour)?x.
colour:"",back:isId3(x.back)?x.back:""});isId3(id)&&kept4.length&&(looks2[id]=kept4.slice(0,LOOKS))}for(let[id,day2]of Object.entries(s.daily&&typeof s.daily=="object"?s.daily:{}))
isId3(id)&&(daily[id]=days(day2)?day2:"");let groups=[];for(let g of list(s.groups)){let name=typeof g?.name=="string"?g.name.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,20):
"",pets=[...new Set(list(g?.pets))].filter(isId3).slice(0,40);name&&pets.length&&!groups.some(x=>x.name===name)&&groups.push({name,pets})}return{looks:looks2,daily,groups:groups.slice(
0,GROUPS),favs:[...new Set(list(s.favs))].filter(x=>typeof x=="string"&&/^(do|act|game|all):[\w:.-]{1,60}$/.test(x)).slice(0,FAVS)}}var any=(l,luck)=>l[Math.floor(luck()*l.length)];
function dealt(pack3,own3,settings,backs,luck=Math.random){let mine=(kind2,x)=>bought(kind2,x,own3,settings)&&!sealed(kind2,x,own3),wear=pack3.wear.filter(x=>mine("wear",x)),whole3=wear.
filter(x=>slotOf(pack3,x.id)<0),colours=pack3.colours.filter(x=>mine("colours",x)),now4=pack3.wear[0].id;return whole3.length>1&&(!pack3.slots||luck()<.3)?now4=any(whole3,luck).id:
SLOTS.forEach((_,n)=>{let l=wear.filter(x=>slotOf(pack3,x.id)===n&&x!==pack3.wear[0]);l.length&&luck()<.6&&(now4=putOn(pack3,now4,any(l,luck).id))}),{wear:now4,colour:any(colours,luck)?.
id||"",back:any(backs,luck)?.id||""}}var wearable=(pack3,own3,settings,{wear})=>pieces(wear).every(id=>pack3.wear.some(x=>x.id===id&&bought("wear",x,own3,settings)));function nextLook(pack3,own3,settings,backs,luck=Math.
random){let kept4=(settings.looks[pack3.id]||[]).filter(x=>wearable(pack3,own3,settings,x)),now4={wear:own3.wear,colour:own3.colour,back:own3.back},others2=kept4.filter(x=>!sameLook(
x,now4));return kept4.length>1&&others2.length?any(others2,luck):dealt(pack3,own3,settings,backs,luck)}function hushUntil(how,now4=new Date){if(typeof how=="number")return now4.getTime()+
how*6e4;let d=new Date(now4);return d.getHours()>=5&&d.setDate(d.getDate()+1),d.setHours(6,0,0,0),d.getTime()}var MAX_THINGS=8,MAX_HELPERS=8,MAX_VOLUME=10,MAX_LEVEL=20,MAX_SNACKS=99,DEFAULTS={on:!0,pets:[],muted:[],places:[],size:"medium",wander:"some",side:"auto",things:3,tidy:5,helpers:4,
surprises:"sometimes",sleep:5,quiet:"off",panel:"side",quietTyping:!0,company:!0,photos:!0,keeping:"wait",snail:!0,stories:!0,quietFrom:"",quietTo:"",hushTill:0,looks:{},daily:{},groups:[],
favs:[],bubbles:!0,eyes:!0,through:!1,shake:!1,snacks:!0,hunger:!0,wishes:!0,unlocked:!1,season:!0,sound:!1,volume:5,ears:"single",updates:!0,post:null,without:[],rival:""},isForeign=x=>typeof x==
"string"&&/^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(x),CHOICES={size:["small","compact","medium","large","huge"],wander:["none","little","some","lots"],side:["auto","left",
"middle","right"],tidy:[1,5,15,0],surprises:["never","rarely","sometimes","often"],sleep:[1,5,15,0],quiet:["off","calm","peek","hidden"],panel:["side","window"],ears:["stereo","sin\
gle"],keeping:["ask","keep","wait"]},SWITCHES=["on","bubbles","quietTyping","snail","photos","stories","company","eyes","through","shake","snacks","hunger","wishes","season","unloc\
ked","sound","updates"],clamp3=(n,a,b)=>Math.max(a,Math.min(b,n)),towards=(x,from,was,near6=0)=>Math.abs(x-from)>near6?Math.sign(x-from):was;function luckOf(seed,word){let n=(seed^
2654435769)>>>0;for(let c of`${word}`)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/2**32}var one=list2=>list2[Math.
floor(Math.random()*list2.length)],isTime2=t=>typeof t=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t),text=(v,n)=>typeof v=="string"?v.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(
0,n):"",isAward=x=>typeof x=="string"&&/^[a-z][\w-]{0,40}$/i.test(x),isId4=x=>/^[a-z][\w-]{0,40}$/i.test(x),count2=v=>Number.isFinite(v)?clamp3(Math.floor(v),0,1e7):0,only=(list2,known3)=>known3.
filter(x=>Array.isArray(list2)&&list2.includes(x));function cleanSettings(raw,{ids,places:places3,defaults={},fresh=[]}){let s=raw&&typeof raw=="object"?raw:{},out2={...DEFAULTS,pets:ids.
slice(0,1),places:places3.slice(0,1),...defaults};for(let k in CHOICES)CHOICES[k].includes(s[k])&&(out2[k]=s[k]);s.askMe===!0&&!CHOICES.keeping.includes(s.keeping)&&(out2.keeping="\
ask"),s.ears==="stereo"&&s.ownEars!==!0?out2.ears=defaults.ears||DEFAULTS.ears:s.ears==="stereo"&&(out2.ownEars=!0);for(let k of SWITCHES)typeof s[k]=="boolean"&&(out2[k]=s[k]);Number.
isFinite(s.things)&&(out2.things=clamp3(Math.round(s.things),0,MAX_THINGS)),Number.isFinite(s.helpers)&&(out2.helpers=clamp3(Math.round(s.helpers),0,MAX_HELPERS)),Number.isFinite(s.
volume)&&(out2.volume=clamp3(Math.round(s.volume),0,MAX_VOLUME)),typeof s.rival=="string"&&/^[a-z]{0,20}$/.test(s.rival)&&(out2.rival=s.rival);for(let k of["quietFrom","quietTo"])isTime2(
s[k])&&(out2[k]=s[k]);if(Number.isFinite(s.hushTill)&&s.hushTill>0&&(out2.hushTill=s.hushTill),Object.assign(out2,cleanKept(s)),s.post&&typeof s.post=="object"&&/^[\w.+-]{1,40}$/.test(
s.post.v)&&(out2.post={v:s.post.v,at:s.post.at>0&&Number.isFinite(s.post.at)?s.post.at:0,done:s.post.done===!0,hid:s.post.hid===!0}),Array.isArray(s.pets)){let l=[...new Set(s.pets)].
filter(x=>typeof x=="string"&&isId4(x));out2.pets=[...l.filter(x=>ids.includes(x)),...l.filter(x=>!ids.includes(x)).slice(0,40)]}Array.isArray(s.muted)&&(out2.muted=[...new Set(s.muted)].
filter(k=>typeof k=="string"&&/^[\w-]{1,40}:[\w-]{1,40}$/.test(k)).slice(0,2e3)),Array.isArray(s.without)&&(out2.without=[...new Set(s.without)].filter(x=>typeof x=="string"&&isId4(
x)).slice(0,40));let absent2=l=>Array.isArray(l)?[...new Set(l)].filter(x=>isForeign(x)&&!places3.includes(x)).slice(0,60):[],saved=only(s.places,places3),later2=places3.filter(p=>(Array.
isArray(s.knows)?!s.knows.includes(p):fresh.includes(p))&&defaults.places?.includes(p));return saved.length&&(out2.places=only([...saved,...later2],places3)),out2.places=[...only(out2.
places,places3),...absent2(s.places)],out2.knows=[...places3,...absent2(s.knows)],out2}function along(x,was,is2,half2=0){let a=was.x0+half2,b=was.x1-half2,a2=is2.x0+half2,b2=is2.x1-
half2;return x<=a||b<=a?x+is2.x0-was.x0:x>=b?x+is2.x1-was.x1:b2>a2?a2+(x-a)/(b-a)*(b2-a2):(a2+b2)/2}function carriedAlong(x,was,is2,half2=0){let off=p=>Math.max(p.x0-x,x-p.x1,0),from=was.
parts.reduce((p,q)=>off(q)<off(p)?q:p),to=is2.parts.find(p=>p.key===from.key);if(to)return along(x,from,to,half2);let[a,b]=[is2.x0+half2,is2.x1-half2];return b>a?Math.min(b,Math.max(
a,x)):(a+b)/2}var TOOLS=4,XP={done:6,tool:1,helper:2,fed:3,play:2,game:6,secret:5,thing:2,badge:8},levelXp=level=>15*(level-1)**2,levelOf=xp=>Math.min(MAX_LEVEL,1+Math.floor(Math.sqrt(
Math.max(0,xp)/15))),progress=xp=>{let l=levelOf(xp);return l>=MAX_LEVEL?1:(xp-levelXp(l))/(levelXp(l+1)-levelXp(l))},ROOMS=[3,7,12,18],STEP=7,roomAt=n=>ROOMS[n-1]??ROOMS[ROOMS.length-
1]+STEP*(n-ROOMS.length),levelsOf=save=>save.met.reduce((n,id)=>n+levelOf(save.pets[id].xp),0);function roomFor(save){let sum2=levelsOf(save),n=1;for(;sum2>=roomAt(n);)n++;return n}
var allowed=(thing,level)=>(thing.level||1)<=level,RARITY={common:{price:1,colour:"#667085",ink:"#ffffff",from:2},uncommon:{price:2,colour:"#2e7d4f",ink:"#ffffff",from:4},rare:{price:3,
colour:"#2b6cb0",ink:"#ffffff",from:6},epic:{price:5,dear:6,colour:"#7c3fc4",ink:"#ffffff",from:8},legendary:{price:8,dear:10,colour:"#f2b632",ink:"#2a1c04",from:9}},TIERS2=Object.
keys(RARITY),DEAREST=Math.max(...Object.values(RARITY).map(r=>r.dear||r.price)),MASCOT_PRICE=5,LUCKY=1,KINDS=["wear","colours","foods"],levelCoins=level=>level-1+2*Math.floor(level/
5),rarityOf=thing=>Object.hasOwn(RARITY,thing.rarity||"")?thing.rarity:"common",priceOf=(thing,dear=!1)=>{let r=RARITY[rarityOf(thing)];return thing.rarity&&!thing.reward?dear&&r.dear||
r.price:0},byRarity=list2=>[...list2].sort((a,b)=>!!a.rarity-!!b.rarity||TIERS2.indexOf(rarityOf(a))-TIERS2.indexOf(rarityOf(b))),keyOf=(kind2,id)=>`${kind2}:${id}`,mostOf=(pack3,own3,settings)=>pack3.
foods.filter(f=>bought("foods",f,own3,settings)&&own3.snacks[f.id]>0).sort((x,y)=>own3.snacks[y.id]-own3.snacks[x.id])[0],bought=(kind2,thing,own3,settings)=>keyOf(kind2,thing.id)in
own3.bought||!thing.reward&&(settings.unlocked||!priceOf(thing)),onShow=(kind2,thing,own3)=>!thing.reward||keyOf(kind2,thing.id)in own3.bought,sealed=(kind2,thing,own3)=>thing.reward===
"tip"&&!onShow(kind2,thing,own3);function rewards(pack3,own3,awards){let l=KINDS.flatMap(k=>pack3[k].filter(x=>(awards.includes(x.reward)||awards.includes(x.gift))&&!(keyOf(k,x.id)in
own3.bought)).map(x=>[k,x]));for(let[k,x]of l)own3.bought[keyOf(k,x.id)]=0;return l.map(x=>x[1])}var sum=l=>Object.values(l).reduce((a,b)=>a+b,0),purse=save=>[...Object.values(save.
pets),...Object.values(save.away)].reduce((n,p)=>n+levelCoins(levelOf(p.xp))-sum(p.bought||{}),save.purse.found+save.purse.made-sum(save.purse.rooms)-sum(save.purse.trips)),coinsOf=save=>Math.
max(0,purse(save)),isChristmas=d=>d.getMonth()===11||d.getMonth()===0&&d.getDate()<=6,minutes=t=>+t.slice(0,2)*60+ +t.slice(3);function inQuietHours(s,d){if(!s.quietFrom||!s.quietTo||
s.quietFrom===s.quietTo)return!1;let n=d.getHours()*60+d.getMinutes(),a=minutes(s.quietFrom),b=minutes(s.quietTo);return a<b?n>=a&&n<b:n>=a||n<b}var hushedNow=(s,d=new Date)=>s.quiet!==
"off"||s.hushTill>d,quietMode=(s,d=new Date)=>s.quiet!=="off"?s.quiet:s.hushTill>d||inQuietHours(s,d)?"peek":"off",isWinter=d=>[11,0,1].includes(d.getMonth()),seasonOf=d=>isWinter(
d)?"winter":["spring","summer","autumn"][Math.floor((d.getMonth()-2)/3)];function easter(year){let a=year%19,b=Math.floor(year/100),c=year%100,h=(19*a+b-Math.floor(b/4)-Math.floor(
(b-Math.floor((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(year,Math.floor(n/31)-1,n%31+1)}var day=d=>(d.
getMonth()+1)*100+d.getDate(),sinceEaster=d=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-easter(d.getFullYear()))/864e5),SEASONS={newyear:{on:!0,is:d=>day(d)>=1231||
day(d)<=102,big:()=>!0},valentine:{on:!0,is:d=>day(d)>=207&&day(d)<=215,big:d=>day(d)===214},easter:{on:!0,is:d=>{let n=sinceEaster(d);return n>=-14&&n<=1},big:d=>sinceEaster(d)>=0},
halloween:{on:!0,is:d=>day(d)>=1015&&day(d)<=1031,big:d=>day(d)>=1030},christmas:{on:!0,is:isChristmas,big:d=>day(d)>=1224&&day(d)<=1226},winter:{on:!0,is:isWinter},spring:{is:d=>[
2,3,4].includes(d.getMonth())},summer:{is:d=>[5,6,7].includes(d.getMonth())},autumn:{is:d=>[8,9,10].includes(d.getMonth())}},isNow=(x,now4=new Date)=>!!SEASONS[x.season]?.is(now4);
function gifts(pack3,own3,now4=new Date){let l=KINDS.flatMap(k=>pack3[k].filter(x=>priceOf(x)&&isNow(x,now4)&&!(keyOf(k,x.id)in own3.bought)).map(x=>[k,x]));for(let[k,x]of l)own3.bought[keyOf(
k,x.id)]=0;return l.map(x=>x[1])}function festive(pack3,settings,now4=new Date){let other2;for(let s of settings.season?Object.keys(SEASONS):[]){let{on:on2,is:is2,big}=SEASONS[s];if(!on2||
!is2(now4))continue;let all2=pack3.wear.filter(x=>x.season===s&&x.auto!==!1),l=all2.filter(x=>!!pack3.slots?.full?.includes(x.id)==!!big?.(now4));if(l.length)return l[now4.getDate()%
l.length];big&&(other2||=all2[now4.getDate()%all2.length])}return other2}var fitsLater=(pack3,wear)=>{let l=pieces(wear),here=l.filter(x=>!isForeign(x)||pack3.wear.some(w=>w.id===x));
return l.length<=SLOTS.length&&(!here.length||fits(pack3,here.join("+")))},BARE_DAYS=45;function wearing(pack3,own3,settings,now4=new Date){let auto=festive(pack3,settings,now4),open=id=>{
let x=pack3.wear.find(w=>w.id===id);return!!x&&(x===auto||bought("wear",x,own3,settings))},here=own3.wear&&pieces(own3.wear).filter(x=>!isForeign(x)||pack3.wear.some(w=>w.id===x));
return here&&!here.length?pack3.wear[0].id:here&&fits(pack3,here.join("+"))&&here.every(open)?here.join("+"):((own3.bare?(now4-new Date(`${own3.bare}T00:00`))/864e5:BARE_DAYS)<BARE_DAYS?
pack3.wear[0]:auto||pack3.wear[0]).id}var coloured=(pack3,own3,settings)=>pack3.colours.find(x=>x.id===own3.colour&&bought("colours",x,own3,settings))?.id||pack3.colours[0]?.id||"",
dayOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;function greet(own3,now4=new Date){let today=dayOf(now4),y=new Date(now4);
return y.setDate(y.getDate()-1),own3.day===today?!1:(own3.days=own3.day===dayOf(y)?own3.days+1:1,own3.day=today,!0)}function moveIn(own3,now4=new Date){if(own3.since)return!1;let today=dayOf(
now4),first=firstDay(own3,dayOf);return own3.since=first&&first<today?first:today,!0}var HUNGRY=90,hungry=(own3,settings)=>settings.hunger&&own3.empty>=HUNGRY,counters=raw=>Object.
fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k,v])=>/^[a-z][\w:-]{0,40}$/.test(k)&&count2(v)>0).slice(0,200).map(([k,v])=>[k,count2(v)]));function visiting(pack3,{
name,xp,wear,colour,place,at:at4}={}){let own3=cleanSave({pets:{[pack3.id]:{name,xp,wear,colour,place,at:at4}}},[pack3]).pets[pack3.id];for(let[kind2,l]of[["wear",pieces(own3.wear)],
["colours",[own3.colour]]])for(let id of l)pack3[kind2].some(x=>x.id===id)&&(own3.bought[keyOf(kind2,id)]=0);return own3}var paid=(raw,ok2)=>Object.fromEntries(Object.entries(raw&&
typeof raw=="object"?raw:{}).filter(([k])=>ok2(k)).map(([k,v])=>[k,Math.min(DEAREST,count2(v))])),cleanPurse=raw=>{let p=raw&&typeof raw=="object"?raw:{};return{found:count2(p.found),
made:count2(p.made),rooms:paid(p.rooms,isId4),trips:paid(p.trips,isId4),day:isDay(p.day)?p.day:"",lucky:count2(p.lucky),won:isDay(p.won)?p.won:""}};function cleanSave(raw,packs){let s=raw&&
typeof raw=="object"?raw:{},out2={v:1,met:[],anew:count2(s.anew),pets:{},away:{},purse:cleanPurse(s.purse),bonds:cleanBonds(s.bonds),ties:cleanTies(s.ties)};s.ties||(out2.bonds=sortOut(
out2.bonds)),s.pace&&(out2.pace=cleanPace(s.pace)),s.snail&&(out2.snail=cleanSnail(s.snail)),isDay(s.wish?.day)&&(out2.wish={day:s.wish.day,had:s.wish.had===!0}),s.story&&(out2.story=
cleanStory(s.story)),out2.awards=Array.isArray(s.awards)?[...new Set(s.awards.filter(isAward))].slice(0,40):[];for(let p of packs){let q=s.pets?.[p.id]||s.away?.[p.id]||{};out2.pets[p.
id]={name:text(q.name,24),xp:count2(q.xp),wear:q.wear&&fitsLater(p,q.wear)?q.wear:"",colour:p.colours.some(c=>c.id===q.colour)||isForeign(q.colour)?q.colour:"",back:typeof q.back==
"string"&&isId4(q.back)?q.back:"",snacks:{...Object.fromEntries(Object.entries(q.snacks||{}).filter(([k,v])=>isForeign(k)&&count2(v)>0).slice(0,100).map(([k,v])=>[k,Math.min(MAX_SNACKS,
count2(v))])),...Object.fromEntries(p.foods.map((f,i)=>[f.id,q.snacks?Math.min(MAX_SNACKS,count2(q.snacks[f.id])):i===0?3:0]))},empty:Math.min(HUNGRY,count2(q.empty)),place:text(q.
place,24),at:Number.isFinite(q.at)?clamp3(q.at,0,1):null,secrets:only(q.secrets,p.secrets.map(x=>x.id)),badges:only(q.badges,p.achievements.map(x=>x.id)),n:counters(q.n),again:count2(
q.again),bare:isDay(q.bare)?q.bare:"",day:isDay(q.day)?q.day:"",days:count2(q.days),since:isDay(q.since)?q.since:"",feted:count2(q.feted)},out2.pets[p.id].medals=cleanMedals(q.medals,
p,out2.pets[p.id]);let own3=out2.pets[p.id],all2=Object.fromEntries(KINDS.flatMap(k=>p[k].map(x=>[keyOf(k,x.id),x])));own3.bought=q.bought?paid(q.bought,k=>k in all2||isEmojiKey(k)||
isForeign(k.slice(k.indexOf(":")+1))):Object.fromEntries(Object.entries(all2).filter(([,x])=>priceOf(x)&&levelOf(own3.xp)>=(x.level||RARITY[rarityOf(x)].from)).map(([k])=>[k,0])),rewards(
p,own3,out2.awards),tidyHat(own3)}for(let[id,q]of Object.entries({...s.away,...s.pets}).slice(0,60))!out2.pets[id]&&isId4(id)&&q&&typeof q=="object"&&(out2.away[id]={...q,xp:count2(
q.xp),bought:q.bought&&paid(q.bought,()=>!0),here:q.here??!!s.met?.includes?.(id)});let ids=packs.filter(p=>!p.custom).map(p=>p.id);return out2.met=Array.isArray(s.met)?[...new Set(
[...s.met,...ids.filter(id=>s.away?.[id]?.here)])].filter(x=>ids.includes(x)):ids.some(id=>out2.pets[id].xp>0)?ids:[],out2}function mergeSaves(a,b,packs){let out2=cleanSave(a,packs),
other2=cleanSave(b,packs);out2.met=out2.anew===other2.anew?[...new Set([...out2.met,...other2.met])]:out2.anew>other2.anew?out2.met:other2.met;let known3=s=>Object.values(s.pets).reduce(
(n,p)=>n+p.xp,0),again=(s,k)=>k.split("|").reduce((n,id)=>n+(s.pets[id]?.again||s.away[id]?.again||0),s.anew*1e6),ahead=known3(other2)>known3(out2),[mine,theirs]=[out2.bonds,other2.
bonds],[ours,others2]=[out2.ties,other2.ties];out2.bonds={},out2.ties={};for(let k of new Set([mine,theirs,ours,others2].flatMap(Object.keys))){let later2=again(other2,k)-again(out2,
k),take2=later2?later2>0:ahead?k in theirs||k in others2:!(k in mine||k in ours),[n,tie]=take2?[theirs[k],others2[k]]:[mine[k],ours[k]];n&&(out2.bonds[k]=n),tie&&(out2.ties[k]=tie)}
if(other2.anew>out2.anew)out2.away=other2.away;else if(other2.anew===out2.anew)for(let[id,q]of Object.entries(other2.away))out2.away[id]?.xp>=q.xp||(out2.away[id]=q);let[c,d]=[out2.
purse,other2.purse];if(other2.anew>out2.anew)out2.purse=d;else if(other2.anew===out2.anew){let late2=c.day>=d.day?c:d;out2.purse={found:Math.max(c.found,d.found),made:Math.max(c.made,
d.made),rooms:{...d.rooms,...c.rooms},trips:{...d.trips,...c.trips},day:late2.day,lucky:c.day===d.day?Math.max(c.lucky,d.lucky):late2.lucky,won:c.won>=d.won?c.won:d.won}}other2.snail&&
(!out2.snail||other2.anew>out2.anew)?out2.snail={...other2.snail,topped:other2.snail.topped||!!out2.snail?.topped}:other2.snail&&other2.anew===out2.anew&&(out2.snail=mergeSnail(out2.
snail,other2.snail)),other2.wish&&!(out2.wish?.day>other2.wish.day)&&(out2.wish={day:other2.wish.day,had:other2.wish.had||out2.wish?.day===other2.wish.day&&out2.wish.had}),other2.story&&
(!out2.story||other2.anew>out2.anew)?out2.story=other2.story:other2.story&&other2.anew===out2.anew&&(out2.story=mergeStory(out2.story,other2.story)),out2.pace&&other2.pace?out2.pace=
mergePace(out2.pace,other2.pace):other2.pace&&(out2.pace=other2.pace),out2.anew=Math.max(out2.anew,other2.anew);for(let p of packs){let x=out2.pets[p.id],y=other2.pets[p.id],z=out2.
pets[p.id]=y.xp>x.xp?y:x;if(x.again!==y.again){out2.pets[p.id]=x.again>y.again?x:y;continue}z.n=Object.fromEntries([...new Set([...Object.keys(x.n),...Object.keys(y.n)])].map(k=>[k,
Math.max(x.n[k]||0,y.n[k]||0)]));for(let k of["secrets","badges"])z[k]=p[k==="badges"?"achievements":k].map(s=>s.id).filter(s=>x[k].includes(s)||y[k].includes(s));z.medals=mergeMedals(
x.medals,y.medals),z.bought={...y.bought,...x.bought};let late2=x.day>y.day?x:x.day<y.day?y:x.days>y.days?x:y;[z.day,z.days]=[late2.day,late2.days],Object.assign(z,mergeDays(x,y)),
tidyHat(z)}out2.awards=[...new Set([...out2.awards,...other2.awards])];for(let p of packs)rewards(p,out2.pets[p.id],out2.awards);return out2}var called=(text2,was,name)=>!text2||!was||
name===was||name.includes(was)&&text2.includes(name)?text2:text2.replaceAll(was,()=>name).replaceAll(was.toUpperCase(),()=>name.toUpperCase());var asleep=p=>!p.moves.length&&!p.held&&!p.air&&!p.scene&&!p.shake&&!p.side&&!p.leaving&&!p.turning&&!(p.heed&&!p.heed.steady)&&!(p.part&&p.part.open)&&p.busy!=="group"&&!(p.gaze&&
(p.gaze.k>.001||p.gaze.qk>.001||p.gaze.mid.k>.001));function calm2(w,t){return t-w.stirred>300&&!w.parting.size&&!w.littles.size&&!w.toy&&!w.spots?.moving&&!w.snailpost?.moving&&!w.
water&&!w.tag.on&&!w.together.dangers.size&&!w.together.ice.list.size&&w.things.all.every(q=>!q.by&&!q.vx&&!(q.alt>0))&&w.pets.every(asleep)}function nap(w,t){if(!calm2(w,t))return 0;
let next=t+100;for(let{player:q}of w.pets){let each=1e3/(q.pack.fps(q.id)*q.rate),due4=q.t0+(q.f+1)*each,on2=Math.ceil(due4/each-.01)*each;on2-due4>1&&(q.t0+=on2-due4),next=Math.min(
next,q.redraw?t:Math.max(due4,on2))}return next-t>12?next-t:0}function listen(world){if(typeof ResizeObserver>"u")return null;let stir=()=>{world.stirred=performance.now(),world.wake()},
foreign=e=>{world.layer.contains(e.target)||stir()},dragged=e=>{e.buttons&&stir()},known3=new Set,sizes=new ResizeObserver(l=>{let news=!1;for(let{target}of l)known3.has(target)?news=
!0:known3.add(target);news&&(world.dozed&&world.step(performance.now()),stir())}),on2=[["scroll",stir],["resize",stir],["transitionrun",foreign],["animationstart",foreign],["pointe\
rmove",dragged]],how={passive:!0,capture:!0};for(let[name,fn]of on2)addEventListener(name,fn,how);let seen3=new Set;return{see(elements){let now4=new Set(elements.filter(e=>e instanceof
Element));for(let e of seen3)now4.has(e)||(sizes.unobserve(e),known3.delete(e));for(let e of now4)seen3.has(e)||sizes.observe(e);seen3=now4},stop(){for(let[name,fn]of on2)removeEventListener(
name,fn,how);sizes.disconnect()}}}var ROWS=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],INK5={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},N=ROWS.
length,COIN={w:N,h:N,px:[...ROWS.join("")].map(c=>INK5[c]||null)},coinIcon=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" \
viewBox="-1 -1 ${N+2} ${N+2}" shape-rendering="crispEdges">${COIN.px.map((c,i)=>c?`<path fill="${c}" d="M${i%N} ${Math.floor(i/N)}h1v1h-1z"/>`:"").join("")}</svg>`)}`;var TALKS=/^(happy|done|tap-)/,TALK=24,GOES=/^(walking|rolling|jumping)$/,Little=class{constructor(world,pet,{look:look2=0,x=pet.x,surface=pet.key,sink=1,below=!1,watch:watch2=null}={}){
Object.assign(this,{world,pet,pack:pet.pack.little,look:look2,x,surface,sink,below,watch:watch2,side:0,pace:1,lift:0,back:0,size:1,dir:-1,state:"resting",opts:{},left:1/0,f:0,seen:-1,
start:now(),moves:[],alive:!0,done:null}),this.canvas=el("canvas","pxm-little",world.layer),this.canvas.onclick=()=>{world.touched=now(),this.onclick?this.onclick():this.lift===0&&
!this.leaving&&this.hop()},world.littles.add(this)}get cell(){return cellOf(this.world.unit,this.pack.scale)}get ground(){return this.world.surface(this.surface)}set(state,opts={},loops=1/0){
return this.done?.(),this.done=null,Object.assign(this,{state,opts,start:now(),seen:-1,left:loops===1/0?1/0:loops*this.pack.total(this.look,state)}),this}play(state,loops=1,opts){return this.
set(state,opts,loops),new Promise(ok2=>{this.done=ok2})}tempo(pace2){let t=now();this.start=t-(t-this.start)*this.pace/pace2,this.pace=pace2}over(ms,fn){return new Promise(ok2=>{this.
moves.push({t0:now(),ms:this.world.still?1:ms,fn,ok:ok2}),this.world.wake?.()})}get aside(){return!this.below&&!this.lift&&!!this.ground&&!this.world.still}get nearer(){return this.
world.nearer(this.ground,this.x)}past(side2){let s=this.ground,p=this.pack;return side2>0?s.x1+p.w*this.cell:s.x0-p.w*this.cell}async scurry(x){let a=this.x,ms=Math.abs(x-a)/(this.
pack.speed*this.cell)*1e3;this.dir=x>a?1:-1,this.pace=clamp3(ms/1500,1,4),this.set(this.pack.rolls?"rolling":"walking"),this.canvas.classList.add("pxm-back"),this.way=[a,x],await this.
over(Math.min(1500,ms),t=>{this.x=lerp(...this.way,t)}),this.canvas.classList.remove("pxm-back"),this.pace=1}ledge(side2){return this.world.ledge(this.ground,side2)}async leap(side2,out2){
let s=this.ground,p=this.pack,a=side2>0?s.x1-6:s.x0+6,b=a+side2*46*this.world.unit,deep4=this.world.bottom(b)-s.y+p.h*this.cell,ms=clamp3(260+Math.sqrt(deep4)*26,420,1e3);this.dir=
out2?side2:-side2,this.set("jumping"),this.sink=0,await this.over(ms,k=>{let t=out2?k:1-k;this.x=lerp(a,b,t),this.lift=26*this.world.unit*hill(Math.min(1,t*1.6))-deep4*Math.max(0,t*
1.25-.25)**2}),out2||(this.lift=0)}async rise(from=0){if(!this.aside||this.sink!==1)return this.up();let x=this.x,side2=from||this.nearer;if(this.ledge(side2)){await this.leap(side2,
!1),await this.scurry(x),this.set("resting");return}this.x=this.past(side2),this.side=side2,this.sink=0,await this.scurry(x),this.side=0,this.set("resting")}async duck(to=0){if(!this.
aside||this.sink)return this.under();let side2=this.side||to||this.nearer;if(!this.side&&this.ledge(side2)){await this.scurry(side2>0?this.ground.x1-6:this.ground.x0+6),this.ground&&
await this.leap(side2,!0),this.lift=0,this.sink=1;return}this.side=side2,await this.scurry(this.past(side2)),this.sink=1,this.side=0}up(){let a=this.sink;return this.over(300,t=>{this.
sink=lerp(a,0,t)})}under(){let a=this.sink;return this.over(300,t=>{this.sink=lerp(a,1,t)})}async walk(x,state="walking",opts){let a=this.x,far3=Math.abs(x-a);far3<3||(this.dir=x>a?
1:-1,this.set(state,opts),this.way=[a,x],await this.over(far3/(this.pack.speed*this.cell)*1e3,t=>{this.x=lerp(...this.way,t)}),this.set("resting"))}async jump(x,lift=0,high=30){let a=this.
x,b=this.lift;Math.abs(x-a)>4&&(this.dir=x>a?1:-1),this.set("jumping"),this.world.sounds.effect("hop",{x:a,loud:.35,pitch:1.5}),this.way=[a,x],await this.over(420,t=>{this.x=lerp(...this.
way,t),this.lift=lerp(b,lift,t)+high*hill(t)}),this.set("resting")}async hop(high=22){let was=this.state,o=this.opts,b=this.lift;this.set("happy"),await this.over(420,t=>{this.lift=
b+high*hill(t)}),this.state==="happy"&&this.set(was,o)}async leave(){if(this.leaving)return;this.leaving=!0,this.moves=[];let b=this.lift;b&&await this.over(260,t=>{this.lift=b*(1-
t*t)}),await this.duck(this.on),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.canvas.remove()}step(t){if(this.moves.length){let l=this.moves;this.moves=
[];for(let m of l){let k2=Math.min(1,(t-m.t0)/m.ms);m.fn(k2),k2<1?this.moves.push(m):m.ok()}}if(!this.alive)return;let p=this.pack,f=this.world.still?20:Math.max(0,Math.floor((t-this.
start)/1e3*p.fps*this.pace)),k=this.cell*this.size,s=this.ground,c=this.canvas.style;if(f>=this.left){let d=this.done;this.done=null,this.left=1/0,this.set("resting"),d?.();return}
if(this.watch&&!GOES.test(this.state)&&(this.dir=towards(this.watch(),this.x,this.dir,6*this.world.unit)),f!==this.seen||k!==this.wide||this.dir!==this.drawn){let calls=Math.min(3,
Math.floor(f/TALK)+1);TALKS.test(this.state)&&(this.seen<0||Math.floor(this.seen/TALK)+1<calls)&&this.world.sounds.small(this),this.seen=f,this.wide=k,this.drawn=this.dir;let pic3=p.
draw(this.look,this.state,f,{dir:this.dir,like:this.pet.player?.dress,...this.opts});paint(this.canvas,pic3.w,pic3.h,pic3.px),c.width=pic3.w*k+"px",this.flip=pic3.flip}if(!s){c.visibility=
"hidden";return}let low=ease(this.sink)*p.feet.y*k,deep4=this.lift<0?this.world.behind(this.x,s.y-this.lift):0;c.visibility=this.sink>=1?"hidden":"",c.transform=`translate(${crisp(
this.x-p.feet.x*k)}px,${crisp(s.y-p.feet.y*k-this.lift-this.back+low)}px)${this.flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,c.clipPath=cutAt({left:this.x-(this.flip?p.w-p.
feet.x:p.feet.x)*k,wide:p.w*k,side:this.side,edge:this.side>0?s.x1:s.x0,flip:this.flip,low:low+deep4&&Math.max(0,(p.h-p.feet.y)*k+low+deep4)})}},Crew=class{constructor(world){this.
world=world,this.jobs=new Map,this.trail=new WeakMap}sync(ids){let w=this.world,pet=w.pets[0];for(let[id,l]of this.jobs)(!pet||!ids.includes(id)||l.pet!==pet)&&(this.jobs.delete(id),
this.home(l));if(pet){for(let id of ids)if(!this.jobs.has(id)){let slots=[...this.jobs.values()].map(l2=>l2.slot),slot=0;for(;slots.includes(slot);)slot++;let l=new Little(w,pet,{look:w.
nextLook()});l.slot=slot,l.on=this.trail.get(pet)?.dir?-this.trail.get(pet).dir:slot%2?-1:1,l.x=pet.x+l.on*1e4,this.jobs.set(id,l),l.due=!0}this.jobs.size&&w.most(pet,"crew",this.jobs.
size)}}async home(l){l.busy=!0,l.state==="walking"&&this.stop(l),await l.play("done"),await new Promise(ok2=>setTimeout(ok2,(l.slot||0)*160)),await l.leave()}friend(pet,x){let l=new Little(
this.world,pet,{look:this.world.nextLook(),x,below:!0});return l.slot=this.jobs.size,l.on=x<pet.x?-1:1,l.friend=now()+6e4,this.jobs.set("friend"+l.friend,l),l}places(pet){let s=pet.
ground,l=[...this.jobs.values()].filter(q=>q.pet===pet),at4=new Map;if(!s||!l.length)return at4;let gap=l[0].pack.gap*l[0].cell,a=s.x0+gap/2,b=s.x1-gap/2,far3=i=>pet.half+gap*(i+.7),
rows3=new Map([-1,1].map(d=>[d,l.filter(q=>q.on===d).sort((q,r)=>(q.x-r.x)*d)])),fits2=(d,i)=>d>0?pet.x+far3(i)<=b:pet.x-far3(i)>=a;if(!this.trail.get(pet)?.dir)for(let d of[-1,1])
for(let[mine,other2]=[rows3.get(d),rows3.get(-d)];mine.length&&!fits2(d,mine.length-1)&&fits2(-d,other2.length);){let q=mine.pop();q.on=-d,other2.push(q)}for(let d of[-1,1])rows3.get(
d).forEach((q,i)=>at4.set(q,clamp3(pet.x+d*far3(i),a,b)));return at4}going(pet,dt){let w=this.trail.get(pet),v=w&&w.key===pet.key?pet.x-w.x:0;return!w||w.key!==pet.key?(this.trail.
set(pet,{key:pet.key,x:pet.x,way:0,dir:0,speed:0,rest:0}),0):(w.x=pet.x,Math.abs(v)<.05?(w.rest+=dt,w.rest>.25&&(w.dir=w.way=w.speed=0)):(w.rest=0,w.way=Math.sign(v)===Math.sign(w.
way)?w.way+v:v,w.speed=Math.abs(v)/dt,Math.abs(w.way)>5*this.world.unit&&(w.dir=Math.sign(v))),w.dir)}step(t){let dt=clamp3((t-(this.t??t))/1e3,.001,.1);this.t=t;for(let pet of new Set(
[...this.jobs.values()].map(l=>l.pet)))this.follow(pet,dt,t)}follow(pet,dt,t){let u=this.world.unit,out2=!pet.on||pet.held||pet.air||pet.roof||pet.sink,dir=this.going(pet,dt),s=pet.
ground;if(dir&&!out2){for(let l of this.jobs.values())if(l.pet===pet&&l.on===dir){let back7=pet.x-dir*(pet.half+l.pack.gap*l.cell*.7);back7>=s.x0&&back7<=s.x1&&(l.on=-dir)}}let at4=this.
places(pet);for(let[id,l]of this.jobs){if(l.pet!==pet)continue;if(l.friend&&t>l.friend){this.jobs.delete(id),this.home(l);continue}if(l.due){if(pet.side)continue;l.due=!1,l.surface=
pet.key,l.x=at4.get(l)??pet.x,l.rise(l.on)}if(l.busy||l.moves.length)continue;if(l.surface!==pet.key&&pet.on&&!pet.roof){l.busy=!0,l.duck().then(()=>(l.surface=pet.key,l.x=this.places(
pet).get(l)??l.x,l.rise(l.on))).then(()=>{l.busy=!1});continue}if(out2||!at4.has(l)){l.state==="walking"&&this.stop(l);continue}let left=at4.get(l)-l.x,far3=Math.abs(left),way=Math.
sign(left);if(this.world.still)l.x=at4.get(l);else if(far3>(l.state==="walking"?1:dir?4:l.friend?24:10)){let own3=l.pack.speed*l.cell,clear=pet.half+l.pack.gap*l.cell*.5,past=(l.x-
pet.x)*l.on,round7=past<clear,v=Math.max(own3,(this.trail.get(pet).speed||0)*1.15,round7?own3*3.5:Math.min(far3*3,own3*3));l.state!=="walking"&&l.set("walking"),l.dir=way,l.tempo(clamp3(
v/own3,1,3)),l.x+=way*Math.min(far3,v*dt),l.back=round7?4*u*hill(clamp3((past+clear)/(2*clear),0,1)):0,l.canvas.classList.toggle("pxm-back",round7);continue}if(l.state==="walking"&&
this.stop(l),dir)continue;l.dir=pet.x>l.x?1:-1;let want=l.friend?"resting":"working";l.state!==want&&l.state!=="happy"&&l.set(want)}}stop(l){l.tempo(1),l.back=0,l.canvas.classList.
remove("pxm-back"),l.set("resting")}};var Visitor=class{constructor(world,pack3,surface){Object.assign(this,{world,pack:pack3,surface,x:0,dir:1,lift:0,side:0,alive:!0,moves:[],bubble:null,scene:!0}),this.canvas=el("can\
vas","pxm-extra",world.layer),this.canvas.ariaHidden="true",this.canvas.style.visibility="hidden",this.player=new Animator(pack3,this.canvas,()=>world.still),this.pet=this,this.loop(
pack3.states.idle[0]),world.littles.add(this)}get name(){return this.world.save.pets[this.pack.id]?.name||this.pack.name}get high(){return this.pack.body.h*this.cell}get y(){return this.
ground.y-this.lift}get cell(){return this.world.unit}get half(){return this.pack.body.w/2*this.cell}get ground(){return this.world.surface(this.surface)}hop(){}play(id,o){return this.
player.play(id,o,now())}loop(id,o={}){this.player.play(id,{...o,cycles:0},now())}do(fn,most2=9e3){return Promise.race([Promise.resolve(fn(this)),new Promise(ok2=>setTimeout(ok2,most2))])}over(ms,fn){
return new Promise(ok2=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn,ok:ok2})})}say(text2,act,ms=4500){if(this.hush(),!this.world.settings.bubbles||this.leaving)return;let b=this.
bubble=el("div","pxm-say",this.world.layer);b.setAttribute("role","status"),b.textContent=this.world.line(text2),setTimeout(()=>{this.bubble===b&&this.hush()},ms)}hush(){let b=this.
bubble;this.bubble=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.remove(),200))}ledge(side2){return this.world.ledge(this.ground,side2)}past(side2){let s=this.ground;return side2>
0?s.x1+this.pack.feet.x*this.cell:s.x0-this.pack.feet.x*this.cell}async walk(x,kind2="walk"){let a=this.x,m=this.pack.moves[kind2]||this.pack.moves.walk;Math.abs(x-a)<1||(this.dir=
x>a?1:-1,this.loop(m.id),this.way=[a,x],await this.over(Math.abs(x-a)/(m.speed*this.cell*this.pack.fps(m.id))*1e3,t=>{this.x=lerp(...this.way,t)}),this.way=null,this.loop(this.pack.
states.idle[0]))}async leap(side2,out2){let s=this.ground,a=side2>0?s.x1-this.half:s.x0+this.half,b=a+side2*80*this.cell,deep4=this.world.bottom(b)-s.y+this.pack.H*this.cell;this.dir=
out2?side2:-side2,this.loop(this.pack.states.leap[0]),await this.over(clamp3(300+Math.sqrt(deep4)*28,500,1100),k=>{let t=out2?k:1-k;this.x=lerp(a,b,t),this.lift=34*this.cell*hill(Math.
min(1,t*1.6))-deep4*Math.max(0,t*1.25-.25)**2}),out2||(this.lift=0)}async arrive(x,side2){this.world.still?(this.x=x,this.dir=-side2):this.ledge(side2)?(this.x=this.past(side2),await this.
leap(side2,!1)):(this.x=this.past(side2),this.side=side2),await this.walk(x,"run"),this.side=0,this.dir=-side2}async leave(side2){if(this.leaving)return;this.leaving=!0,this.moves=
[],this.hush();let s=this.ground;s&&!this.world.still&&(side2=this.side||side2||this.world.nearer(s,this.x),!this.side&&this.ledge(side2)?(await this.walk(side2>0?s.x1-this.half:s.
x0+this.half),this.ground&&await this.leap(side2,!0)):(this.side=side2,await this.walk(this.past(side2),"run"))),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),
this.player.settle(!1),this.canvas.remove(),this.hush()}step(t){let l=this.moves;this.moves=[];for(let m of l){let k2=Math.min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(Math.max(0,k2)),k2<
1?this.moves.push(m):m.ok()}if(!this.alive)return;let p=this.pack,k=this.cell,s=this.ground,c=this.canvas.style,deep4=s&&this.lift<0?this.world.behind(this.x,s.y-this.lift):0,flip=p.
turn==="flip"&&this.dir*p.faces<0;if(flip!==this.flip&&(this.player.redraw=!0),this.flip=flip,this.player.step(t,{flip}),!s)return this.remove();c.visibility=this.world.mode()==="h\
idden"?"hidden":"",c.width=p.W*k+"px",c.transform=`translate(${crisp(this.x-p.feet.x*k)}px,${crisp(s.y-p.feet.y*k-this.lift)}px)${flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,
c.clipPath=cutAt({left:this.x-(flip?p.W-p.feet.x:p.feet.x)*k,wide:p.W*k,side:this.side,edge:this.side>0?s.x1:s.x0,flip,low:deep4&&(p.H-p.feet.y)*k+deep4});let b=this.bubble;if(b){let v=this.
world.view(this.x,s.y-1),x=clamp3(this.x-b.offsetWidth/2,v.x0+6,Math.max(v.x0+6,v.x1-b.offsetWidth-6)),y=Math.max(v.y0+6,s.y-this.lift-(p.body.h+5)*k-b.offsetHeight);b.style.transform=
`translate(${Math.round(x)}px,${Math.round(y)}px)`}}};var showOf=p=>{if(p.busy!=="secret"&&p.busy!=="group")return null;let s=p.scene?.open?p.scene:p.part?.open?p.part:null;return s&&!s.crowd?.has(p)?s:null},shows=pets=>[...new Set(pets.
map(showOf).filter(Boolean))],wanted=pets=>{let on2=pets.some(showOf);return pets.map(p=>{let s=showOf(p);return s&&p.under&&!p.held?1:p.held||(s?s.thief===p||s.star===p:p.first&&!on2)?
3:s||!on2?2:1})},owners=new WeakMap,carried=(e,p)=>{owners.get(e)!==p&&(owners.set(e,p),p.root.after(e));let z=p.tier??2;e.style.zIndex!=z&&(e.style.zIndex=z)},touch=(p,q)=>!p.gone&&
!q.gone&&Math.abs(p.x-q.x)<(p.half+q.half)*1.2&&Math.abs(p.y-q.y)<Math.max(p.high,q.high);function order(pets){let want=wanted(pets),main=p=>p.held||showOf(p),ahead=(a,i,b,j)=>a>b||
a===b&&i>j;pets.forEach((p,i)=>{let was=p.tier??2,to=want[i];was===to||pets.some((q,j)=>{let at4=q.tier??2;return q!==p&&!main(p)&&!main(q)&&ahead(was,i,at4,j)!==ahead(to,i,at4,j)&&
touch(p,q)})||(p.tier=to,p.root.classList.toggle("pxm-behind",to===1),p.root.classList.toggle("pxm-top",to===3))})}var wide=p=>Math.max(p.half,(p.pack.body.reach||0)*p.cell),aloft=p=>p.
world?.surface(p.key)?.y-p.y>p.high,middle=(s,pets)=>{let l=pets.filter(p=>showOf(p)===s&&!p.gone&&!p.side&&p!==s.apart&&p.key===s.pet.key&&!aloft(p)),u=s.world.unit,a=1/0,b=-1/0;for(let p of l){
let r=p===s.pet&&p.busy==="secret"?Math.max(p.half,p.pack.W/2*p.cell*.8):wide(p)+2*u;a=Math.min(a,p.x-r),b=Math.max(b,p.x+r)}return[a,b]},outside=(p,[a,b],[x0,x1])=>p.x+p.half<=a||
p.x-p.half>=b?void 0:[a-p.half-4,b+p.half+4].filter(x=>x>=x0&&x<=x1).sort((x,y)=>Math.abs(x-p.x)-Math.abs(y-p.x))[0];function trim({w,h,px}){let x0=w,x1=0,y0=h,y1=0;px.forEach((c,i)=>{if(!c)return;let x=i%w,y=Math.floor(i/w);x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});
let n=x1-x0+1,m=y1-y0+1;return{w:n,h:m,px:Array.from({length:n*m},(_,i)=>px[(y0+Math.floor(i/n))*w+x0+i%n])}}var lies=(pack3,id)=>!!pack3.hands&&!pack3.hands.up&&["umbrella","pinwh\
eel","marsh"].includes(id);function borrow(pack3,owner,id,dress){let{hands}=pack3;if(!hands)return"";if(pack3===owner)return id;let look2=dress&&owner.thing.length>1?Object.values(
dress).join(",")+" ":"",name=owner.id+" "+look2+id;return hands.items[name]||lend(pack3,name,owner.thing(id,dress)),name}function lend({hands},name,picture5,pulls=!1){let pic3=picture5&&
trim(picture5);return hands.items[name]=(d,x,y)=>{if(!pic3)return;let a=Math.round(x)-(pic3.w>>1),b=Math.round(y)-pic3.h+1,draw5=()=>pic3.px.forEach((c,i)=>c&&hands.rect(d,a+i%pic3.
w,b+Math.floor(i/pic3.w),1,1,c));hands.whole?hands.whole(x,y,draw5):draw5()},hands.items[name].pulls=pulls,hands.items[name].box=pic3&&[pic3.w,pic3.h],name}var mouth=p=>{let[x,y]=p.
pack.mouth||[p.pack.body.w*.4,p.pack.body.h*.5];return[p.x+p.dir*x*p.cell,p.y-y*p.cell]},DOTS=[0,1,-1,2,-2,3,-3,4,-4].map(y=>[y,"#01020"+(y+5)]),grips=new WeakMap,floors=new WeakMap,
floorOf=pack3=>{let h=pack3.hands,id=pack3.states.give?.[0];if(!floors.has(pack3)&&id){let row3=1/0;h.items.floor=(d,x,y)=>row3=Math.round(y),pack3.draw(id,pack3.total(id)-1,{item:"\
floor",had:!0,steady:!0,dir:pack3.turn==="dir"?1:pack3.faces}),floors.set(pack3,row3)}return floors.get(pack3)??1/0},holds=q=>{let{pack:pack3}=q,h=pack3.hands;if(!h)return mouth(q);
grips.has(pack3)||grips.set(pack3,{});let known3=grips.get(pack3),dir=pack3.turn==="dir"?q.dir:pack3.faces;if(!(dir in known3)){h.items.nothing??=()=>{},h.items.dot??=(d,x,y)=>{let draw5=()=>DOTS.
forEach(([v,c])=>h.rect(d,Math.round(x+h.at[0]),Math.round(y+h.at[1])+v,1,1,c));h.whole?h.whole(x,y,draw5):draw5()},h.items.dot.grip=h.at;let px=pack3.draw(pack3.moves.carry.id,0,{
item:"dot",had:!0,steady:!0,cycles:1e6,dir}),seen3=DOTS.map(([v,c])=>[v,px.indexOf(c)]).find(([,i])=>i>=0);known3[dir]=seen3?[seen3[1]%pack3.W+.5-pack3.feet.x,pack3.feet.y-Math.floor(
seen3[1]/pack3.W)-.5+seen3[0]]:null}let at4=known3[dir];return at4?[q.x+(q.mirrored?-1:1)*at4[0]*q.cell,q.y-at4[1]*q.cell]:mouth(q)};function bottomOf(q,item){let{pack:pack3}=q,dir=pack3.
turn==="dir"?q.dir:pack3.faces,draw5=item2=>pack3.draw(pack3.moves.carry.id,0,{item:item2,had:!0,steady:!0,cycles:1e6,dir}),empty=draw5(lend(pack3,"nothing")),t=draw5(item),x0=1/0,
x1=-1,y1=-1;return t.forEach((c,i)=>{if(c===empty[i])return;let x=i%pack3.W;x0=Math.min(x0,x),x1=Math.max(x1,x),y1=Math.floor(i/pack3.W)}),x1<0?holds(q):[q.x+(q.mirrored?-1:1)*((x0+
x1+1)/2-pack3.feet.x)*q.cell,q.y-(pack3.feet.y-y1-1)*q.cell]}var spots=new WeakMap;function spotOf(pack3,id,item,dir,last=!1){spots.has(pack3)||spots.set(pack3,new Map);let known3=spots.
get(pack3),d=pack3.turn==="dir"?dir:pack3.faces,key=`${id} ${item} ${d} ${last}`,drawn6=pack3.hands?.items[item],was=known3.get(key);if(was&&was.drawn===drawn6)return was.at;let at4=look(
pack3,id,item,d,last);return known3.set(key,{drawn:drawn6,at:at4}),at4}function look(pack3,id,item,dir,last){let t=trim(pack3.thing(item)),px=last?pack3.draw(id,pack3.total(id)-1,{
item,dir,had:!0,steady:!0}):pack3.draw(id,pack3.intro(id),{item,dir,lying:!0}),{W:W6,feet}=pack3,all2=t.px.filter(Boolean).length,best=0,at4=0;for(let y=feet.y-t.h-3;y<=feet.y-t.h+
3;y++)for(let x=0;x<=W6-t.w;x++){let n=0;for(let i=0;i<t.px.length;i++)t.px[i]&&px[(y+Math.floor(i/t.w))*W6+x+i%t.w]===t.px[i]&&n++;n<=best||(best=n,at4=(x+t.w/2-feet.x)*(pack3.turn===
"dir"?1:dir))}return best>all2*.7&&at4>pack3.body.w*.4?at4:0}var ways=new WeakMap;function wayOf(pack3,id,f,item,dir){ways.has(pack3)||ways.set(pack3,new Map);let known3=ways.get(pack3),
d=pack3.turn==="dir"?dir:pack3.faces,key=`${id} ${f} ${item} ${d}`;if(!known3.has(key)){let draw5=item2=>pack3.draw(id,f,{item:item2,dir:d,lying:!0,had:!0,steady:!0,shadow:!1,cycles:1e6}),
empty=draw5(lend(pack3,"nothing there",null,!!pack3.hands.items[item]?.pulls)),x0=1/0,x1=-1,y1=-1;draw5(item).forEach((c,i)=>{c!==empty[i]&&(x0=Math.min(x0,i%pack3.W),x1=Math.max(x1,
i%pack3.W),y1=Math.floor(i/pack3.W))}),known3.set(key,x1<0?null:[(x0+x1+1)/2-pack3.feet.x-.5,pack3.feet.y-y1])}return known3.get(key)}var ONLOOKER={wakes:.7,nosy:.55,shy:.4,own:[]},temperOf=p=>({...ONLOOKER,...p.pack.onlooker}),rnd=(a,b)=>a+Math.random()*(b-a),drawn2=o=>{let n=Math.random()*Object.values(o).reduce(
(a,b)=>a+b,0);return Object.keys(o).find(k=>(n-=o[k])<0)??"look"},STEP2=8,clearOf=(p,from,d,taken,[x0,x1],unit=1)=>{for(let x=from;x>=x0&&x<=x1;x+=d*STEP2*unit)if(taken.every(([at4,
half2])=>Math.abs(at4-x)>half2+p.half))return x},makeRoom=(l,[a,b],range,others2=[],unit=1)=>{let mid=(a+b)/2,inside2=p=>p.x+p.half>a&&p.x-p.half<b,taken=[...others2,...l.filter(p=>!inside2(
p))].map(p=>[p.bound??p.x,p.half]),to=new Map,far3=(p,x)=>Math.abs(x-p.x)+((x-mid)*(p.x-mid)<0?160*unit:0);for(let p of l.filter(inside2).sort((p2,q)=>Math.abs(q.x-mid)-Math.abs(p2.
x-mid))){let spots2=[-1,1].map(d=>clearOf(p,d<0?a-p.half-4:b+p.half+4,d,taken,range(p),unit)).filter(x=>x!==void 0).sort((x,y)=>far3(p,x)-far3(p,y));if(!spots2.length)return null;to.
set(p,spots2[0]),taken.push([spots2[0],p.half])}return to},Onlooker=class{constructor(pet,scene,{eyes=()=>scene.eyes(),like}={}){Object.assign(this,{pet,scene,eyes,like,mode:"",next:0,
pressed:0}),this.temper=temperOf(pet),this.came=this.backed=!1}look(at4=this.eyes){let{pet,scene}=this;pet.looks=at4&&(()=>scene.open?{x:at4(),y:scene.pet.y-scene.pet.high*.5}:null)}face(){
let p=this.pet,d=this.eyes()-p.x;Math.abs(d)>p.half*.6&&(p.dir=Math.sign(d))}stand(state="quiet"){let p=this.pet;p.loop(state==="idle"?p.idle():p.pick(state))}async notice(soon=!1){
let p=this.pet,{wakes,nosy}=this.temper;await p.wait(1e3*(soon?rnd(.05,.2+wakes*.45):rnd(.25,.5+wakes*1.3))),this.look(),await p.wait(rnd(180,420)),(soon||Math.random()<.35+nosy*.6)&&
this.face(),this.set("look",rnd(1.2,3)*(.6+nosy))}set(mode,seconds){this.mode=mode,this.next=now()+seconds*1e3}perk(){this.mode!=="own"&&this.set("perk",rnd(.1,.3+this.temper.wakes*
.5))}async walk(x){let p=this.pet;this.look(null),await p.walk(x,"calm"),this.look(),this.stand(),await p.wait(rnd(60,260)),this.face()}get closer(){let{pet:p,scene:s}=this,w=p.world,
ends2=middle(s,w.pets),[a,b]=s.kept?[Math.min(ends2[0],s.kept[0]),Math.max(ends2[1],s.kept[1])]:ends2,d=p.x<(a+b)/2?-1:1,gap=p.half+rnd(4,16)*w.unit,others2=w.pets.filter(q=>q!==p&&
!q.gone&&q.key===p.key&&q.busy!=="secret").map(q=>[q.bound,q.half]),x=clearOf(p,d<0?a-gap:b+gap,d,others2,p.range(),w.unit);return Number.isFinite(x)&&Math.abs(p.x-x)>p.half&&(p.x-
x)*d>0?x:void 0}get out(){let{pet:p,scene:s}=this,out2=p.world.together.inMiddle(p);if(out2===void 0||Math.abs(out2-p.x)<p.half*1.5)return out2;let edge3=outside(p,middle(s,p.world.
pets),p.range());return edge3!==void 0&&Math.abs(edge3-p.x)<p.half*.7?void 0:out2}get further(){let p=this.pet,u=p.world.unit,d=p.x<this.eyes()?-1:1,others2=p.world.pets.filter(q=>q!==
p&&!q.gone&&q.key===p.key).map(q=>[q.bound,q.half]),x=p.x+d*rnd(16,40)*u;return clearOf(p,x,d,others2,p.range(),u)===x?x:void 0}get mate(){let p=this.pet;return p.world.pets.filter(
q=>q!==p&&q.looks&&!q.gone&&q.key===p.key&&Math.abs(q.x-p.x)<260*p.world.unit).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]}async live(){let{pet:p,scene:s,temper}=this,{nosy,
shy,wakes}=temper,w=p.world,t=now(),out2=this.out;if(out2===void 0)this.pressed=0;else if(!this.pressed)this.pressed=t+rnd(250,500+wakes*500);else if(t>this.pressed+w.together.patience(
p,out2)){this.pressed=0,await this.walk(out2),this.set("look",rnd(1.5,4));return}if(s.passes&&t>(this.brushed||0)&&w.pets.some(q=>q!==p&&showOf(q)===s&&Math.abs(q.x-p.x)<(q.half+p.
half)*1.3)){this.brushed=t+rnd(2500,6e3),this.look(),Math.random()<.25+shy&&(await p.glance("ouch"),this.stand(),this.set("look",rnd(1,3)));return}if(t<this.next)return;if(this.like===
"dance"&&nosy>.4&&this.mode!=="dance"){this.stand("party"),this.set("dance",rnd(3,7));return}let mate=this.mate,own3=temper.own.filter(id=>p.pack.anims[id]),busy=w.pets.some(q=>q!==
p&&q.hushed),perked=this.mode==="perk",mode=perked?"look":drawn2({look:this.mode==="look"?.1:.4+nosy,away:this.mode==="away"?0:.9-nosy*.6,own:own3.length&&!busy&&!w.calm()?1.3*(1-nosy):
0,mate:mate&&this.mode==="look"?.35:0,closer:this.came||s.passes||this.like==="scared"?0:nosy>.4?nosy*1.4:0,back:this.backed||this.like!=="scared"?0:shy*1.6});if(mode==="closer"||mode===
"back"){let to=this[mode==="closer"?"closer":"further"];this.came||=mode==="closer",this.backed||=mode==="back",to!==void 0&&await this.walk(to),this.set("look",rnd(2,5)*(.6+nosy))}else
mode==="own"?(this.look(null),this.set("own",30),p.hushed=!0,await p.play(one(own3)),p.hushed=!1,this.stand("idle"),this.set("away",rnd(.4,1.5))):mode==="away"?(this.look(null),this.
stand("idle"),this.set("away",rnd(1.6,4.5)*(1.3-nosy*.6))):mode==="mate"?(this.look(()=>mate.x),this.set("mate",rnd(.8,1.7))):(this.look(),(!perked||Math.random()<.5)&&this.face(),
this.mode!=="look"&&this.mode!=="mate"&&!perked&&this.stand(),this.set("look",rnd(2,5)*(.6+nosy)))}async over(){let p=this.pet;await p.wait(rnd(100,500+this.temper.wakes*900)),p.looks=
null}get minds(){return this.mode!=="own"&&this.mode!=="away"&&Math.random()<.4+this.temper.nosy*.55}},brave=p=>Math.random()>clamp3(temperOf(p).shy*1.3,.1,.95);var rnd2=(a,b)=>a+Math.random()*(b-a),has3=(p,state)=>!!p.pack.states[state],quick=p=>p.pack.moves.chase||p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,away=p=>p.pack.moves.
flee||p.pack.moves.run||p.pack.moves.walk,secs=(p,id)=>p.pack.total(id)/p.pack.fps(id),beside=(p,q,k=.95)=>(p.half+q.half)*k,face=(p,q)=>{p.dir=q.x<p.x?-1:1},until=(p,ok2,most2=8e3)=>{
let t0=now();return p.every(()=>ok2()||now()-t0>most2)},shout=p=>p.act(has3(p,"shout")?"shout":"hello",{rate:1.3}),after2=(p,q,m,stop=()=>!1,k=.95)=>(p.loop(m.id,{rate:m.rate}),p.each(
n=>{let d=q.x-p.x,gap=beside(p,q,k);return stop()||Math.abs(d)<=gap+1?!0:(p.dir=Math.sign(d),p.x=clamp3(p.x+p.dir*Math.min(Math.abs(d)-gap,m.speed*p.cell*Math.min(n,4)),...p.range()),
p.x===p.range()[p.dir>0?1:0])})),flung=async(p,dir,force=1)=>{await p.fall(dir*240*force,-520*force)},aside=(s,a,b)=>{let all2=s.invite(!1),pets=all2.map(g=>g.pet),here=s.world.pets.
filter(q=>q!==s.pet&&!pets.includes(q)&&!q.gone&&q.key===s.pet.key&&q.part!==s),spots2=makeRoom(pets,[a,b],p=>p.range(),here,s.u)||closeUp(s,all2,a,b);s.kept=[a,b];for(let g of all2){
let o=g.onlooker=new Onlooker(g.pet,s),to=spots2.get(g.pet);s.crowd.add(g.pet),g.do(async x=>{await o.notice(to!==void 0),to!==void 0&&(await x.walk(to),o.stand(),o.face())}),g.rest=
()=>o.live()}return all2},closeUp=(s,all2,a,b)=>{let[x0,x1]=[s.ground.x0,s.ground.x1],ends2={"-1":a,1:b},left=a-x0>60*s.u,right=x1-b>60*s.u,spots2=new Map,wide2=all2.reduce((n,g)=>n+
g.pet.half*2.1,0),air=all2.length?clamp3(((left?a-x0:0)+(right?x1-b:0)-wide2)/all2.length,0,16*s.u):0;for(let{pet:p}of[...all2].sort((p2,q)=>Math.abs(p2.pet.x-(a+b)/2)-Math.abs(q.pet.
x-(a+b)/2))){let near6=p.x<(a+b)/2?-1:1,d=near6<0?left?-1:right?1:-1:right?1:left?-1:1,to=clamp3(ends2[d]+d*(p.half+air),...p.range());ends2[d]=to+d*p.half*1.05,spots2.set(p,to)}return spots2},
TAKES={unmoved:async(s,p,g)=>{let q=g.pet;g.do(async x=>{face(x,p),x.loop(x.pick("unmoved")),await x.wait(2e4)},100),await s._(after2(p,q,quick(p))),await s._(shout(p)),await s.wait(
700),await s._(p.walk(p.x+(Math.sign(p.x-q.x)||1)*26*s.u)),face(p,q),await s._(p.act(has3(p,"snubbed")?"snubbed":"failed"))},hide:async(s,p,g)=>{let q=g.pet,d=Math.sign(q.x-p.x)||1,
id=q.pick("hide"),there=!1,gone=g.do(async x=>{there=!0,await x.play(id),await x.act("tickle")},14e3);await until(p,()=>there,1500),await s.wait(500);let m=quick(p),[a,b]=p.range(),
far3=d>0?b:a;await s._(p.stride(clamp3(q.x+d*beside(p,q,1.6),Math.min(a,far3),Math.max(b,far3)),m)),p.loop(p.pick("thinking")),await s.wait(1100),p.dir=-d,await s.wait(900),await s.
_(gone),await s._(p.act("scared",{rate:1.4}))},stomp:async(s,p,g)=>{let q=g.pet;await flight(s,p,g,1);let id=q.pick("stomp"),hit=!1;g.do(async x=>{face(x,p),x.loop(id),await x.wait(
secs(x,id)*400),hit=!0,x.pack.quakes?.[id]||x.world.quake(x,Math.max(.5,x.pack.heavy||0)),await x.wait(secs(x,id)*600),await x.act("tickle")},100),p.loop(p.pick("scared")),await s.
_(until(p,()=>hit,2500)),await s._(flung(p,Math.sign(p.x-q.x)||1)),await s._(p.act("failed"))},run:async(s,p,g)=>{await flight(s,p,g,2+Math.round(s.luck("flights"))),g.here&&(face(
p,g.pet),g.do(x=>x.act("scared",{rate:1.3})),await s._(p.act("kick",{rate:1.4})),await s._(p.act("done")))}};async function flight(s,p,g,legs){let q=g.pet,u=s.u,run2=!0,d=Math.sign(
q.x-p.x)||1;g.do(async x=>{let[a,b]=x.range();(d>0?b-x.x<60*u:x.x-a<60*u)&&(d=-d,x.loop(x.pick("scared")),await x.wait(350),await x.jump(x.ground,x.x+d*beside(x,p,2.4),{high:p.high+
14*u}));for(let i=0;i<legs;i++){let[c,e]=x.range(),to=(d>0?e:c)-d*rnd2(0,40)*u;if(await x.stride(clamp3(to,c,e),away(x)),i===legs-1)break;face(x,p),x.loop(x.pick("scared")),await until(
x,()=>Math.abs(p.x-x.x)<beside(x,p,1.5),2500),d=-d,await x.jump(x.ground,x.x+d*beside(x,p,2.6),{high:p.high+14*u})}face(x,p),x.loop(x.pick("scared"))},16e3).then(()=>run2=!1);let m=quick(
p);for(s.shotWhile(()=>run2&&p.player.id===m.id&&!q.air&&Math.abs(q.x-p.x)<beside(p,q,2),[p,q]);run2&&g.here&&(await s._(after2(p,q,m,()=>!run2||q.air,1.15)),!!run2);)p.loop(p.idle()),
await s._(until(p,()=>!run2||!q.air&&Math.abs(q.x-p.x)>beside(p,q,1.3),1500));g.here&&await s._(after2(p,q,m))}var take=(q,s)=>{let l=["unmoved","hide","stomp"].filter(k=>has3(q,k));
return l.length&&(l[0]==="unmoved"||s.luck("takes it")<.6)?s.pickOne("how",l):"run"},PRANKS={chase:{lead:p=>!!p.pack.pranks?.chase,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);
g&&(s.passes=!0,q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x))),face(p,q),g.do(async x=>{x.loop(x.idle()),await x.wait(700),face(x,p)}),await s._(shout(p)),await s._(TAKES[take(
q,s)](s,p,g)),s.world.count(p,"chased"))}},wake:{lead:p=>!!p.pack.pranks?.wake,sleepers:!0,play:async(s,q)=>{let p=s.pet;if(!q.asleep){if(await s._(until(p,()=>!q.air,3e3)),q.key!==
p.key){let here=!1;if(q.go(async()=>{await q.jump(p.ground,q.x),here=!0},"group"),await s._(until(p,()=>here,4e3)),!here)return}q.sleep(),await s.wait(2200)}let d=Math.sign(p.x-q.x)||
1,[a,b]=p.range(),side2=q.x+d*beside(p,q)>b?-1:q.x+d*beside(p,q)<a?1:d,there=q.x+side2*beside(p,q,1.05),far3=q.x+side2*(q.half+p.half*2+50*s.u);if(aside(s,Math.min(q.x-side2*q.half,
far3),Math.max(q.x-side2*q.half,far3)),await s._(p.walk(there+side2*45*s.u)),await s._(p.walk(there,"sneak")),face(p,q),p.loop(p.idle()),await s.wait(900),!q.asleep)return;let id=p.
pick(has3(p,"shout")?"shout":"hello"),call=s.play(id);await s.wait(secs(p,id)*350);let[g]=q.asleep?s.invite(!0,q):[];if(!g)return;let own3=take(q,s),up=g.do(async x=>{if(own3==="un\
moved")return face(x,p),x.act("unmoved");if(s.wait(170).then(()=>s.shot([p,x])),await x.fall(-side2*40,-560),await x.wait(300),s.endShot(),await x.act("waking",{rate:1.3}),face(x,p),
own3!=="stomp")return x.act("scared",{rate:1.3})},12e3);await s._(call),own3!=="unmoved"&&p.loop(p.pick("tickle")),await s._(up),own3==="unmoved"?await s._(p.act(has3(p,"snubbed")?
"snubbed":"failed")):own3==="stomp"?await s._(TAKES.stomp(s,p,g)):await s._(p.stride(p.x+side2*60*s.u,away(p))),s.world.count(p,"honked")}},fish:{lead:p=>!!p.pack.pranks?.fish,with:p=>!!p.
pack.fishes,play:async(s,q)=>{let p=s.pet,u=s.u,F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)return;let turns=q.pack.turn!=="dir",dir=turns&&q.x>(a+b)/2?-1:1,side2=Math.
sign(F.at)*(turns?dir:1),reach3=Math.abs(F.at)*u,room2=reach3+p.half*2+70*u,x0=clamp3(side2>0?Math.min(q.x,b-room2):Math.max(q.x,a+room2),a,b);aside(s,Math.min(x0-side2*q.half,x0+side2*
room2),Math.max(x0-side2*q.half,x0+side2*room2));let caught=!1,gone=!1,fishing=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=dir;for(let id of F.first)
await x.play(id,{on:!!x.pack.chains?.[id]});caught=!0,x.loop(x.pick("catch")),await until(x,()=>gone,9e3),gone?await x.act("robbed"):await x.act("done")},3e4),lurk=clamp3(x0+side2*
(reach3+66*u),...p.range());await s._(p.walk(lurk)),p.dir=side2,p.loop(p.idle());let t0=now();for(;!caught&&g.here&&now()-t0<24e3&&(await s.wait(1300),!caught);)p.dir=Math.random()<
.5?side2:-side2;if(!caught)return;await s.wait(500);let spot2=x0+side2*(reach3+p.reach*.8);p.dir=-side2;let creep=p.pack.moves.sneak||p.pack.moves.walk,sneaky=s.music("tiptoe",{loop:!0,
loud:.6}),loud=s.mute([p]);await s._(p.stride(spot2+side2*14*u,creep)),await s._(p.stride(spot2,quick(p))),p.dir=-side2;let own3=has3(p,"snatch"),item=own3?F.item:"fish",grab=own3?
p.pick("snatch"):p.pick("take"),got=s.play(grab,{item});await s.wait(secs(p,grab)*1e3*(p.pack.grabs??.45)),gone=!0,s.shot([p,q]),sneaky.stop(!0),loud(),await s._(got);let after3=s.
music("chase",{loop:!0,loud:.65});p.item=item,await s._(p.stride(p.room(clamp3(p.x+side2*80*u,...p.range())),{...p.pack.moves.carry,rate:2})),p.item=null,s.endShot(),p.dir=-side2,after3.
stop(),await s._(own3?p.act("gobble",{item}):p.act("full")),s.world.count(p,"fishes"),F.item!=="fish"?(g.do(x=>(face(x,p),x.act("tickle"))),await s._(p.act(own3?"burn":"failed"))):
await s._(p.act("done")),await s._(fishing)}},ice:{lead:p=>!!slider(p),several:!0,play:async(s,l)=>{let p=s.pet,m=slider(p),[a,b]=p.range(),left=p.x-a<b-p.x,from=left?a:b,wide2=Math.
min(b-a,320*s.u),d=left?1:-1,to=from+d*wide2,all2=l.map(g=>g.pet),waits=row(all2,from,d,wide2*.6),ends2=row([p,...all2],to,-d,wide2*.85);for(let g of l)g.pet.clumsy=!1;let ready=l.
map(g=>g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,from),await x.walk(clamp3(waits.get(x),...x.range()),"run"),x.dir=d,x.loop(x.idle())}));await s._(p.walk(from,"run")),await s.
all(ready),await s.wait(300),s.shotWhile(()=>p.player.id===m.id,[p]);let down2=q=>{let[id,f]=q.player.shown||[];return["slip","faint","failed"].includes(id)&&f>q.pack.total(id)*.2&&
f<q.pack.total(id)*.7},fell=!1;s.tick(()=>{let q=all2.filter(down2);return q.length?s.best([...q,p]):fell&&s.endShot(),fell=q.length>0,!0}),await s._(p.stride(to,m)),face(p,l[0].pet),
p.loop(p.pick("party"));let falls=Math.floor(s.luck("falls")*l.length);await s.all(l.map(async(g,i)=>{await s.wait(300+i*900),g.pet.clumsy=i===falls||s.luck("clumsy",g)<.5,await g.
do(async x=>{await x.stride(clamp3(ends2.get(x),...x.range()),x.pack.moves.run||x.pack.moves.walk),x.clumsy=!1,face(x,p),x.loop(x.idle())},14e3)})),await s._(p.act("tickle"))}},lullaby:{
lead:p=>!!p.pack.pranks?.lullaby,several:!0,play:async(s,l)=>{let p=s.pet;await s.gather(l),p.loop("song");let box=s.music("musicbox",{loop:!0,loud:.65}),choir=l.map(g=>g.pet),loud=s.
mute([p,...choir]);box.slow(.45,1500+l.length*1100+2600);let all2=l.map((g,i)=>g.do(async x=>{face(x,p),x.loop(x.idle()),await x.wait(rnd2(1800,2600)+i*1100),x.loop(x.pick("asleep"))}));
await s.all(all2),s.shot([p]),await s.wait(2600),s.endShot(),box.stop();let beat=0,asleep2=!0;s.every(700,()=>{if(beat++,!!asleep2)for(let[i,q]of choir.entries())beat%2===i%2&&s.sound(
"snooze",{by:q,x:q.x,loud:.55,pitch:2**(((q.pack.sounds?.tone??57)-57)/24)})}),await s._(p.act("done")),p.loop(p.idle()),await s.wait(1300),loud();let id=p.pick(has3(p,"shout")?"sh\
out":"hello"),call=s.play(id);await s.wait(secs(p,id)*400),asleep2=!1,await s.all(l.map(g=>g.do(async x=>{await x.fall(0,-rnd2(380,520)),await x.act("waking",{rate:1.3}),await x.act(
"party",{rate:1.1})}))),await s._(call),s.world.count(p,"sung")}},tower:{lead:p=>!!p.pack.pranks?.tower,several:!0,play:async(s,l)=>{let guest2=p=>l.find(g=>g.pet===p),size2=p=>(p.
pack.heavy||0)*1e4+p.pack.body.w*p.pack.body.h,all2=[s.pet,...l.map(g=>g.pet)].sort((a2,b2)=>size2(b2)-size2(a2)),tell2=(p,fn,most2)=>p===s.pet?s._(fn(p)):guest2(p).do(fn,most2),[base]=all2,
[a,b]=s.pet.range(),room2=Math.min(150*s.u,(b-a)/2);await s.walk(clamp3(s.pet.x,a+room2,b-room2),"run"),await s.gather(l),base!==s.pet&&await s._(tell2(base,x=>x.walk(clamp3(x.x,a+
room2,b-room2)))),face(base,all2[1]);let mid=base.x,tops=[0];for(let p of all2)tops.push(tops.at(-1)+(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86);let floor2=base.y,sway=0,t0=now(),
down2=!1,lean2=i=>Math.sin((now()-t0)/230)*sway*i*i*2.2*s.u,holding=[];for(let i=1;i<all2.length;i++){let p=all2[i];if(floor2-tops[i+1]<10||p!==s.pet&&!guest2(p).here)break;let on2=!1,
stays=async x=>{let xa=x.x,ya=x.y;face(x,base),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(620,t2=>{x.x=lerp(xa,mid+lean2(i),t2),x.y=lerp(ya,floor2-tops[i],t2)-40*s.u*hill(
t2)}),x.dir=base.dir,x.loop(i===all2.length-1?x.pick("party"):x.idle()),on2=!0,await x.every(()=>(x.x=mid+lean2(i),down2)),await x.wait((all2.length-i)*40);let d=(i%2?1:-1)*base.dir;
await x.fall(d*(90+70*i),-160-60*i)};holding.push(tell2(p,stays,2e4));let t=now();for(;!on2&&now()-t<1500;)await s.wait(60);await s.wait(260)}let top2=all2[holding.length];s.shot(all2.
slice(0,holding.length+1)),s.burst(mid,floor2-tops[holding.length+1],["#ffd45e","#ff5f6d","#6cc4ec"],18,70,s.u*2),has3(top2,"shout")&&top2.loop(top2.pick("shout")),await s.wait(1500),
base!==s.pet?guest2(base).do(async x=>x.loop(x.pick("scared"))):base.loop(base.pick("scared")),t0=now(),s.carry(1700,t=>sway=ease(t)),await s.wait(1750),down2=!0,s.endShot(),await s.
all(holding);for(let p of all2)s.world.count(p,"tower");await s.wait(400),await s.all(all2.map(p=>tell2(p,async x=>{x!==base&&await x.walk(x.room()),await x.act("tickle",{rate:1.2})},
9e3)))}},campfire:{lead:p=>!!p.pack.pranks?.campfire&&!!p.pack.anims.campfire&&!p.world?.spots?.of(p).on,several:!0,play:async(s,l)=>{let p=s.pet,{x1}=s.ground;await s.walk(Math.min(
p.x,x1-p.half-56*s.u),"run"),await s.gather(l,52*s.u),p.dir=1,s.shade(.4);let dim=s.glow(p.x+13*s.u,s.ground.y,.8);l.forEach((g,i)=>g.do(async x=>{face(x,p),x.loop(x.pick("quiet")),
await x.wait(5200+i*1500),x.loop(x.pick("asleep"))})),s.little({x:s.inside(p.x+42*s.u),watch:()=>p.x}).rise(),s.wait(2500).then(()=>s.shot([p])),await s.play("marshmallow"),p.loop(
"campfire"),await s.wait(6500),s.endShot(),s.shade(0),dim(),await s.wait(900),await s.all(l.map(g=>g.do(x=>x.act("waking",{rate:1.2}))));for(let x of[p,...l.map(g=>g.pet)])s.world.
count(x,"campfire")}}};function slider(p){return Object.values(p.pack.moves).find(m=>m.ice)}var MELTS=24e3,Ice=class{constructor(world){this.world=world,this.list=new Set}lay(p){if(this.
world.still||p.roof||!p.on)return;let s=p.ground,i=[...this.list].find(q=>q.by===p&&q.key===s.key&&!q.shut),x=p.x-s.x0;i||(i={by:p,key:s.key,a:x,b:x,seen:new Map,el:el("div","pxm-e\
xtra pxm-ice",this.world.layer)},this.list.add(i)),i.a=clamp3(Math.min(i.a,x-p.half*.7),0,s.x1-s.x0),i.b=clamp3(Math.max(i.b,x+p.half*.7),0,s.x1-s.x0),i.t=now()}at(s,x){return[...this.
list].some(i=>i.key===s.key&&x>s.x0+i.a&&x<s.x0+i.b)}spray(p,n,d=0){let u=this.world.unit;for(let i=0;i<n;i++){let e=el("div","pxm-extra",this.world.layer),x=p.x+rnd2(-.5,.5)*p.half,
dx=(d*rnd2(6,26)+rnd2(-10,10))*u;e.style.cssText=`width:${u}px;height:${u}px;background:${one(["#f4fbff","#bfe4f8","#8fc3e6"])}`,e.animate([{transform:`translate(${x}px,${p.y-u}px)`},
{transform:`translate(${x+dx*.6}px,${p.y-rnd2(5,14)*u}px)`,easing:"ease-in"},{transform:`translate(${x+dx}px,${p.y}px)`,opacity:0}],{duration:rnd2(320,600),easing:"ease-out"}).onfinish=
()=>e.remove()}}under(p){if(p.roof||p.item||!p.on||p.side||p.asleep)return!1;for(let i of this.list){let x=p.x-p.ground.x0;if(i.by===p||i.key!==p.key||p.clumsy===!1||x<i.a+6||x>i.b-
6)continue;i.seen.has(p)||i.seen.set(p,p.clumsy||Math.random()<.45?x+p.dir*rnd2(8,Math.min(140*this.world.unit,(i.b-i.a)*.5)):null);let at4=i.seen.get(p);if(!(at4===null||(at4-x)*p.
dir>0))return i.seen.set(p,null),!0}return!1}async slip(p){let own3=has3(p,"slip"),x0=p.x,far3=40*this.world.unit*p.dir;p.over(1e3,t=>{p.x=clamp3(x0+far3*ease(t),...p.range())}),await p.
act(own3?"slip":has3(p,"faint")?"faint":"failed",{rate:1.1}),!own3&&has3(p,"faint")&&await p.act("revive",{rate:1.3}),this.world.count(p,"slipped")}step(t){let u=this.world.unit;for(let i of this.
list){let s=this.world.surface(i.key),age=t-i.t;if(age>400&&(i.shut=!0),!s||age>MELTS){i.el.remove(),this.list.delete(i);continue}let st=i.el.style;st.width=Math.max(0,i.b-i.a)+"px",
st.height=2*u+"px",st.transform=`translate(${Math.round(s.x0+i.a)}px,${Math.round(s.y-u)}px)`,st.opacity=String(clamp3((MELTS-age)/3e3,0,1))}}};var GRAVITY=2600,Things=class{constructor(world){this.world=world,this.set=new Set,this.meals=new Set,this.coins=new Set,this.taken=new Set,this.mail=null,this.kept=new Set}get all(){
return[...this.set,...this.coins,...this.kept,...this.meals,this.mail].filter(Boolean)}get size(){return this.set.size}room(x,s){let edge3=14*this.world.unit;return clamp3(x,s.x0+edge3,
Math.max(s.x0+edge3,s.x1-edge3))}drop(pet,thing,{x=pet.x+pet.dir*pet.lays,falls=!1,meal=!1,flip=!!pet.flip,on:on2=pet.key,alt=falls&&!this.world.still?130:0}={}){let w=this.world,dress=pet.
player?.dress,pic3=thing.pic||pet.pack.thing(thing.id,dress),{mail,keeper}=thing;mail?this.lift(this.mail):!meal&&!keeper&&this.trim(Math.max(1,w.settings.things)-1);let b=el(meal?
"div":"button","pxm-thing",w.layer),c=el("canvas","pxm-art",b),t={el:b,c,pet,thing,dress,x,surface:on2,live:!0,born:now(),alt,v:0,w:pic3.w,h:pic3.h};return this.turn(t,flip),t.even=
pic3.px.every((c2,i)=>(c2||null)===(pic3.px[i-2*(i%pic3.w)+pic3.w-1]||null)),paint(c,pic3.w,pic3.h,pic3.px),meal?this.meals.add(t):(b.ariaLabel=thing.name,b.onclick=()=>{w.touched=
now(),keeper?keeper.open(t):mail?w.post.open(t):this.press(t)},b.oncontextmenu=e=>{e.preventDefault(),keeper?keeper.toss(t):mail?w.post.toss(t):this.lift(t,!0)},keeper?this.kept.add(
t):mail?(this.mail=t,w.post.opens=null):this.set.add(t)),meal||carried(b,pet),this.place(t),t}coin(pet,x,{on:on2=pet.key,alt=0}={}){let w=this.world,b=el("button","pxm-thing pxm-co\
in",w.layer),t={el:b,c:el("canvas","pxm-art",b),pet,x,surface:on2,live:!0,born:now(),alt,v:0,w:COIN.w,h:COIN.h+1};return paint(t.c,COIN.w,COIN.h,COIN.px),b.ariaLabel=w.t("coin"),b.
onclick=()=>{w.touched=now(),this.pick(t,!0)},this.coins.add(t),this.place(t),t}pick(t,asked){t.live&&(this.world.sounds.effect("coin",{x:t.x,asked}),t.live=!1,this.coins.delete(t),
t.el.classList.add("pxm-picked"),setTimeout(()=>t.el.remove(),700))}press(t){let w=this.world,near6=w.pets.filter(p=>p!==t.pet&&p.key===t.surface&&!p.held&&!p.air&&!p.silent&&p.busy!==
"secret"),busy=t.pet.silent||t.pet.held||t.pet.key!==t.surface;if(t.by){let thief=t.by;w.together.put(t),thief.go(()=>thief.act("scared"))}else(near6.length&&Math.random()<(busy?.85:
.35)?one(near6):t.pet).use(t)}kick(t,vx,up){t.alt=Math.max(1,t.alt),t.v=-up,t.vx=vx}take(t){t.live&&(this.taken.add(t.el),this.meals.delete(t),this.lift(t,!1,!0))}lift(t,fade,taken){
t?.live&&(t.live=!1,this.set.delete(t),this.coins.delete(t),this.kept.delete(t),this.meals.delete(t)&&t.pet.giveBack(t.thing),this.mail===t&&(this.mail=null),fade&&!this.world.still?
(t.el.classList.add("pxm-fade"),setTimeout(()=>t.el.remove(),300)):taken||t.el.remove())}trim(n){n||this.lift(this.mail,!0);for(let t of[...this.set].slice(0,Math.max(0,this.set.size-
n)))this.lift(t,!0)}old(ms){for(let t of[...this.set])now()-t.born>ms&&this.lift(t,!0)}turn(t,flip){t.flip=flip,t.c.style.transformOrigin="50% 50%",t.c.style.transform=flip?"scaleX\
(-1)":""}place(t){let w=this.world,s=w.surface(t.surface),k=w.unit;if(t.by){let p=t.by;carried(t.el,p),t.el.style.visibility=p.silent?"hidden":"",t.c.style.width=t.w*k+"px",t.el.style.
opacity=t.drawn?0:"",t.drawn&&t.flip!==p.flip&&this.turn(t,p.flip);let[x,y]=t.drawn?holds(p):mouth(p);t.el.style.transform=`translate(${crisp(x+(p.lag||0)-t.w*k/2)}px,${crisp(y-k)}\
px)`;return}if(s&&(w.settings.places.includes(s.place)||s.place!==t.place))t.lost=0,t.on=s,t.place=w.settings.places.includes(s.place)?s.place:"";else if(t.lost||=w.last,w.last-t.lost>
300&&(s||!t.on?.el?.getClientRects().length))return this.loose(t);t.el.style.visibility=s?"":"hidden",t.el.style.opacity="",s&&(t.x=this.room(t.x,s),(t===this.mail||this.kept.has(t))&&
!t.by?t.el.style.zIndex=3:t.el.style.zIndex&&!w.pets.some(p=>!p.gone&&p.key===t.surface&&Math.abs(p.x-t.x)<p.half+t.w*k/2)&&(t.el.style.zIndex=""),t.c.style.width=t.w*k+"px",t.el.style.
transform=`translate(${crisp(t.x-t.w*k/2)}px,${crisp(s.y-(t.h-1)*k-t.alt)}px)`)}loose(t){let w=this.world,was=t.on,open=w.surfaces().filter(s=>!s.hang&&s.key!==t.surface&&w.settings.
places.includes(s.place)),twin=was&&open.filter(s=>s.place===was.place),same2=twin?.length===1&&!twin[0].high&&!twin[0].apart&&twin[0],to=same2||was&&open.filter(s=>s.y>=was.y-2&&t.
x>s.x0&&t.x<s.x1).sort((a,b)=>a.y-b.y)[0];if(!to)return this.lift(t,!0);same2?t.x=along(t.x,was,to,t.w*w.unit/2):w.still||(t.alt+=to.y-was.y,t.v=0),t.surface=to.key,t.lost=0,this.place(
t)}step(dt){for(let el2 of this.taken)el2.remove();this.taken.clear();for(let t of this.coins)now()-t.born>9e3&&this.pick(t);for(let t of this.all){if(t.by&&(t.by.dead||t.by.run!==
t.held)&&(t.held===void 0&&!t.by.dead?t.held=t.by.run:this.world.together.put(t)),t.by||(t.held=void 0),t.vx){let s=this.world.surface(t.surface);t.x+=t.vx*dt,s&&this.room(t.x,s)!==
t.x&&(t.vx*=-.5),t.alt||(t.vx=0)}if(t.alt>0&&(t.v+=GRAVITY*dt,t.alt-=t.v*dt,t.alt<=0)){let hard=t.v>300;t.v>160&&this.world.sounds.effect(this.coins.has(t)?"clink":"knock",{x:t.x,loud:Math.
min(1,t.v/900)}),t.alt=hard?1:0,t.v=hard?-t.v*.3:0}this.place(t)}}clear(){for(let el2 of this.taken)el2.remove();this.trim(0);for(let t of[...this.meals])this.lift(t);this.lift(this.
mail);for(let t of[...this.coins,...this.kept])this.lift(t)}},N2=9,BALL=Array.from({length:N2*N2},(_,i)=>{let x=i%N2,y=Math.floor(i/N2),d=Math.hypot(x-4,y-4);return d>4.4?null:d>3.5?
"#1d1420":x<3&&y<4?"#ffffff":(x+y)%6<3?"#ff5f6d":"#ffe08a"});var Ball=class{constructor(world,pet){let s=pet.shelf(),[a,b]=pet.range(s);Object.assign(this,{world,x:clamp3(pet.x+(pet.x>(a+b)/2?-1:1)*90,a,b),y:s.y-160,vx:(Math.random()-.5)*200,
vy:0,surface:s.key,until:now()+9e4,kicked:0,turn:0}),this.el=el("button","pxm-ball",world.layer),this.el.ariaLabel=world.t("ball"),this.c=el("canvas","pxm-art",this.el),paint(this.
c,N2,N2,BALL),this.grab()}get r(){return N2/2*this.world.unit}grab(){let b=this.el,L=this.world.layer,path2=null;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId),path2=[[e.clientX,
e.clientY,now()]],this.held=!0},b.onpointermove=e=>{if(!path2)return;let q=L.getBoundingClientRect(),t=now();this.x=e.clientX-q.left,this.y=e.clientY-q.top+this.r,path2=[...path2.filter(
p=>t-p[2]<90),[e.clientX,e.clientY,t]]},b.onpointerup=b.onpointercancel=()=>{if(!path2)return;let[a,z]=[path2[0],path2[path2.length-1]],k=Math.max(.016,(z[2]-a[2])/1e3);this.held=!1,
this.vx=clamp3((z[0]-a[0])/k,-1300,1300)||(Math.random()-.5)*500,this.vy=clamp3((z[1]-a[1])/k,-1300,900)||-420,this.until=now()+9e4,path2=null}}step(dt,t){let w=this.world,s=w.surface(
this.surface)||w.surface("floor"),r=this.r;if(!this.held){if(this.vy+=1500*dt,this.x+=this.vx*dt,this.y+=this.vy*dt,this.turn+=this.vx*dt/r,this.y>s.y&&(this.y=s.y,this.vy>90&&w.sounds.
effect("boing",{x:this.x,loud:Math.min(1,this.vy/900),pitch:1.3}),this.vy=Math.abs(this.vy)>90?-this.vy*.62:0,this.vx*=.86),(this.x<s.x0+r||this.x>s.x1-r)&&(this.x=clamp3(this.x,s.
x0+r,Math.max(s.x0+r,s.x1-r)),this.vx*=-.7,Math.abs(this.vx)>60&&w.sounds.effect("knock",{x:this.x,loud:.5})),t>this.until){w.ball();return}this.chase(s,t)}this.c.style.width=N2*w.
unit+"px",this.el.style.transform=`translate(${crisp(this.x-r)}px,${crisp(this.y-r*2)}px)`,this.c.style.transform=`rotate(${Math.round(this.turn*4)/4}rad)`}chase(s,t){let w=this.world,
free=w.pets.filter(p=>p.key===this.surface&&!p.held&&!p.air&&(!p.busy||p.busy==="play")&&(!p.status||p.status==="idle")),pet=free.sort((a,b)=>Math.abs(a.x-this.x)-Math.abs(b.x-this.
x))[0];if(!pet)return;let far3=Math.abs(pet.x-this.x),reach3=pet.half+this.r;if(far3>reach3){pet.busy||pet.go(()=>pet.walk(this.x,"run"),"play");return}if(this.y<s.y-26*w.unit||t-this.
kicked<700)return;let other2=free.find(p=>p!==pet),dir=other2?Math.sign(other2.x-pet.x)||1:pet.x>(s.x0+s.x1)/2?-1:1;this.kicked=t,w.sounds.effect("thump",{x:this.x,pitch:1.5}),this.
vx=dir*(180+Math.random()*260),this.vy=-480-Math.random()*160,pet.dir=dir,w.count(pet,"play"),w.earn(pet,"play"),pet.go(()=>pet.act("kick",{rate:1.6}),"play")}remove(){this.el.remove()}};var CHORDS=[[48,[60,64,67]],[45,[60,64,69]],[41,[60,65,69]],[43,[59,62,67]]],STOP=60,TUNE=[[0,76,2],[2,79,2],[4,76,2],[6,72,2],[8,74,3],[11,76,3],[14,67,2],[16,72,2],[18,76,2],[20,
72,2],[22,69,2],[24,71,3],[27,72,3],[30,76,2],[32,77,2],[34,81,2],[36,77,2],[38,72,2],[40,74,3],[43,77,3],[46,81,2],[48,79,4],[52,77,2],[54,74,2],[56,71,2],[58,74,2]],every=l=>CHORDS.
flatMap(([low,chord],b)=>l.map(([i,d,n,up=0])=>[b*16+i,(n<0?low:chord[n])+up,d])),strum=(steps,d,up=0)=>every(steps.flatMap(i=>[0,1,2].map(n=>[i,d,n,up]))),DOWN=[[0,1],[1,.3]],RING=[
[0,1],[.2,.55],[1,0]],HOLD=[[0,.6],[.1,1],[.8,.8],[1,0]],guitar=(k,at4,d,n)=>[k.chip(at4,d,k.note(n),{duty:.5,env:HOLD,vib:d>.3?[6,.25]:[0,0],g:.7}),k.chip(at4,d,k.note(n)*1.006,{duty:.25,
env:HOLD,g:.6}),k.chip(at4,d,k.note(n-5),{duty:.25,env:DOWN,g:.35})],marimba=(k,at4,d,n)=>[k.chip(at4,.24,k.note(n),{w:k.TRI,env:RING,g:1.2}),k.chip(at4,.05,k.note(n+24),{w:k.TRI,env:RING,
g:.5})],trumpet=(k,at4,d,n)=>{let f=[[0,k.note(n)*.93],[Math.min(.4,.035/d),k.note(n)],[1,k.note(n)]],env=[[0,.75],[.12,1],[.6,.7],[1,0]];return[k.chip(at4,d,f,{duty:.25,env,vib:d>
.3?[6,.2]:[0,0],g:.8}),k.chip(at4,d,f,{w:k.TRI,env,g:.6})]},harp=(k,at4,d,n)=>{let ring2=Math.max(.35,Math.min(d*1.6,.8)),env=[[0,1],[.08,.7],[.4,.28],[1,0]];return[k.chip(at4,ring2,
k.note(n),{w:k.TRI,env,g:1.35}),k.chip(at4,ring2*.6,k.note(n+12),{w:k.TRI,env,g:.4}),k.chip(at4,.04,k.note(n+19),{duty:.25,env:DOWN,g:.3})]},accordion=(k,at4,d,n)=>[.994,1.006].map(
x=>k.chip(at4,d,k.note(n)*x,{duty:.5,env:HOLD,vib:d>.3?[7,.2]:[0,0],g:.55})),violin=(k,at4,d,n)=>{let env=[[0,.25],[Math.min(.35,.05/d),.8],[.6,1],[.9,.8],[1,0]],vib=d>.22?[5.6,.32]:
[0,0];return[k.chip(at4,d,k.note(n),{w:k.throat(k.note(n),[[540,260,1],[1500,500,.6],[2900,700,.35]],.35),env,vib,g:1}),k.chip(at4,d,k.note(n)*1.003,{w:k.table(t=>1-2*t),env,vib,g:.22}),
k.chip(at4,.03,5200,{w:"noise",env:DOWN,g:.12})]},panpipes=(k,at4,d,n)=>{let env=[[0,.4],[Math.min(.3,.04/d),1],[.8,.75],[1,0]],f=[[0,k.note(n)*.96],[Math.min(.4,.05/d),k.note(n)],
[1,k.note(n)]];return[k.chip(at4,d,f,{w:k.TRI,env,vib:d>.22?[5,.25]:[0,0],g:1.3}),k.chip(at4,Math.min(d,.07),6400,{w:"noise",env:DOWN,g:.4}),k.chip(at4,d,4600,{w:"noise",env,g:.09})]},
tuba=(k,at4,d,n)=>[k.chip(at4,d,k.note(n),{w:k.TRI,env:HOLD,g:1.5}),k.chip(at4,d,k.note(n),{w:k.throat(k.note(n),[[260,160,1],[620,260,.5]],.5),env:HOLD,g:.8})],triangle=(k,at4,d,n)=>[
k.chip(at4,.7,k.note(n),{w:k.TRI,env:RING,g:.9}),k.chip(at4,.45,k.note(n)*2.76,{w:k.TRI,env:RING,g:.3}),k.chip(at4,.02,7e3,{w:"metal",g:.35})],keys=(k,at4,d,n)=>[.996,1.005].map(x=>k.
chip(at4,d,k.note(n)*x,{w:k.table(t=>1-2*t),env:DOWN,g:.6})),kit=k=>{let at4=(i,d,f,o)=>k.chip(i*.125,d,f,o),drop2=(i,a,b,d,g)=>at4(i,d,[[0,a],[1,b]],{w:k.TRI,env:k.DOWN,g}),kick=i=>drop2(
i,180,42,.14,1.8),snare=i=>[at4(i,.13,4200,{w:"noise",env:k.DOWN,g:.8}),drop2(i,250,150,.08,.8)],hat3=i=>at4(i,i%4===2?.06:.03,11e3,{w:"noise",env:k.FADE,g:i%4===2?.35:.22}),out2=[];
for(let b=0;b<4;b++){let o=b*16,last=b===3;out2.push(kick(o),kick(o+7),kick(o+8),snare(o+4));for(let i=0;i<(last?8:16);i+=2)out2.push(hat3(o+i));last?out2.push([snare(o+8),snare(o+
9),snare(o+10)],[240,190,140].map((f,i)=>drop2(o+10+i/2,f*1.6,f*.6,.13,1.5)),kick(o+11),at4(o+11,.12,8e3,{w:"noise",env:k.FADE,g:.6})):out2.push(snare(o+12),b%2?kick(o+14):[])}return out2},
BEAK=[[1050,290,1],[2025,380,.775],[3150,650,.4]],beak=(k,at4,d,n,mean)=>[k.chip(at4,d,[[0,k.note(n)*.84],[Math.min(.3,.04/d),k.note(n)],[.8,k.note(n)],[1,k.note(n)*(mean?.8:.94)]],
{w:k.throat(k.note(n),BEAK,.175),arp:mean?[1,1,.93]:[1],vib:d>.3&&!mean?[6,.2]:[0,0],env:[[0,.8],[.15,1],[.8,.8],[1,0]],g:1.25}),k.chip(at4,.03,2400,{w:"noise",env:DOWN,g:.2})],HONK=[
62,67,2.4],SUNG=TUNE.map(([i,n,d])=>i%16?[i,n-12,d]:[i+1,n-12,d-1]),WITH={trumpet:{play:trumpet,own:every([[0,6,1,12],[6,4,2,12],[10,5,1,12]]),up:0,loud:.56},guitar:{play:guitar,own:every(
[[0,2,0,-12],[3,2,0,-12],[6,2,2,-12],[8,3,0,-12],[11,2,2,-12],[14,2,1,-12]]),up:0,loud:.6},keys:{play:keys,own:strum([2,6,10,14],1.4),up:0,loud:.68},marimba:{play:marimba,own:every(
[[0,1,0],[2,1,1],[3,1,2],[5,1,1],[6,1,0],[8,1,2],[10,1,1],[11,1,0],[13,1,1],[14,1,2]].map(([i,d,n])=>[i,d,n,12])),up:12,loud:.62},tuba:{play:tuba,own:every([[0,3,-1],[3,2,-1],[6,2,
-1,12],[8,3,-1,7],[11,2,-1],[14,2,-1,12]]),up:-24,loud:.75},accordion:{play:accordion,own:strum([0,8],4),up:0,loud:.5},violin:{play:violin,own:every([[0,7,2,12],[8,3,1,12],[12,4,2,
12]]),up:0,loud:.5},panpipes:{play:panpipes,own:every([[0,2,0,12],[2,2,2,12],[4,4,1,12],[10,2,2,12],[12,4,0,12]]),up:0,loud:.62},triangle:{play:triangle,own:[[4,88,4],[20,88,4],[36,
89,4],[54,91,4]],up:12,loud:.5},harp:{play:harp,own:every([[0,2,0,12],[1,2,1,12],[2,2,2,12],[3,4,0,24],[8,2,2,12],[9,2,1,12],[10,4,0,12],[14,2,1,12]]),up:0,loud:.66},drums:{loud:1},
microphone:{loud:1.3}},PLAYS={bruno:"trumpet",cobble:"guitar",nimbo:"keys",rollo:"marimba",moby:"tuba",brick:"drums",gus:"microphone",nook:"accordion",dunk:"violin",mop:"panpipes",
lump:"triangle",noodle:"harp"},INSTRUMENTS=Object.keys(WITH),played=who=>PLAYS[who]||who,sings=who=>played(who)==="microphone",guest=sing=>({play:(k,at4,d,n)=>[sing(k,n,d)].flat(3).
map(c=>({...c,at:c.at+at4})),own:every([[0,7,0],[8,6,2]]),up:0,loud:.6}),LEADS=["trumpet","violin","panpipes","guitar","accordion","harp","keys","marimba","microphone","tuba","tria\
ngle"],leadOf=l=>LEADS.map(i=>l.find(who=>played(who)===i)).find(Boolean)??l[0];function partOf(k,who,lead,sing){let i=played(who);if(i==="drums")return kit(k);let goose=who==="gus",
singer=i==="microphone",w=goose?{play:beak}:!singer&&WITH[i]||guest(sing);return[...(singer?SUNG:lead?TUNE.map(([at4,n,d])=>[at4,n+w.up,d]):w.own).filter(([i2])=>i2<STOP).map(([i2,
n,d])=>w.play(k,i2*.125,Math.min(d,STOP-i2)*.125*.94,n)),...goose?w.play(k,HONK[0]*.125,HONK[2]*.125,HONK[1],!0):[]]}var loudOf=(who,lead,sung2)=>(WITH[played(who)]?.loud??.6)+(lead&&
!sung2?.15:0),loop=(x,rate)=>{let n=Math.round(8*rate),out2=new Float32Array(n);for(let i=0;i<x.length;i++)out2[i%n]+=x[i];return out2};var W=44,H=46,FEET=22,INK6="#17131f",CARDS={yellow:["#ffd43d","#ffe98c","#e0a51c"],red:["#e5343f","#ff7f7f","#a81d2c"]},CARD=[12,16],picture2=(pack3,f,{fly,card,up=0,blow})=>{let from=pack3.
draw("bird",f,{colour:"brown",fly,shadow:!1}),px=Array(W*H).fill(null),put3=(x,y,c)=>{x>=0&&x<W&&y>=0&&y<H&&(px[Math.round(y)*W+Math.round(x)]=c)},low=0,left=1e9;from.forEach((c,i)=>{
c&&(low=Math.max(low,Math.floor(i/pack3.W)),left=Math.min(left,i%pack3.W))});let x0=FEET-8,y0=H-1-low;if(card&&up>0){let[w,h]=CARD,cx=x0+9,cy=Math.round(lerp(H-10,H-30,up)),[main,light3,
dark2]=CARDS[card];for(let y=0;y<h;y++)for(let x=0;x<w;x++){let rim=!x||!y||x===w-1||y===h-1;(!x||x===w-1)&&(!y||y===h-1)||put3(cx+x,cy+y,rim?INK6:x===1||y===1?light3:x===w-2||y===
h-2?dark2:main)}}from.forEach((c,i)=>{if(!c)return;let x=i%pack3.W-left,y=Math.floor(i/pack3.W);put3(x0+x,y0+y,c!==INK6&&x>6&&!/^#f/.test(c)?x%4<2?"#f7f7fb":"#34303f":c)});let wy=y0+
low-(fly?8:6);for(let[x,y,c]of[[-1,0,"#c9cde4"],[-2,0,"#8e93b5"],[-3,0,"#8e93b5"],[-2,1,"#8e93b5"],[-3,1,"#5c617f"]])put3(x0+x,wy+y,c);if(blow)for(let[x,y]of[[-6,-1],[-7,1],[-6,3]])
put3(x0+x-(f%6<3?1:0),wy+y,"#ffffff");return px},Referee=class{constructor(s,pack3,watch2,cast2){this.s=s,this.pack=pack3,this.cell=s.u,this.o={fly:1},this.dir=-1,this.watch=watch2,
this.busy=0,this.el=el("canvas","pxm-extra pxm-top",s.world.layer),this.el.style.width=W*this.cell+"px",s.parts.add(this.el),this.home=(s.shared?cast2:s.world.pets).find(p=>p.pack.
id==="bruno"&&p.on===s.pet.key)||null,this.home&&this.lone(!0),s.risks.push(()=>this.home&&this.lone(!1));let last="";s.steps.add(t=>{if(this.gone)return!1;this.watch&&!this.busy&&
(this.dir=towards(this.watch(),this.x,this.dir,8*s.u));let f=Math.floor(t/1e3*30),o=this.o,key=JSON.stringify([o.fly?f%12:0,o])+(o.blow?f:"");key!==last&&(last=key,paint(this.el,W,
H,picture2(pack3,f%60,o)));let bob3=o.fly?2*this.cell*Math.sin(t/260):0;return this.el.style.transformOrigin="50% 100%",this.el.style.transform=`translate(${this.x-W*this.cell/2}px\
,${this.y-H*this.cell+bob3}px) scaleX(${-this.dir})`,!0})}lone(on2){let p=this.home;p.player.dress={...p.player.dress,nobird:on2},p.player.redraw=!0}async fly(x,y,ms){let{s}=this,a=this.
x,b=this.y,far3=Math.hypot(x-a,y-b);this.o={fly:1},Math.abs(x-a)>4&&(this.dir=x>a?1:-1),this.busy++,await s.carry(ms??clamp3(far3*2.2,260,1100),t=>{let k=ease(t);this.x=lerp(a,x,k),
this.y=lerp(b,y,k)-Math.min(40,far3*.12)*hill(t)}),this.busy--}async come(x,y){let{s,home}=this,{x0,x1}=s.sky(y);this.x=home?home.x:x<(x0+x1)/2?x0-40:x1+40,this.y=home?home.y-home.
high*.8:y-60,this.post=[x,y],await this.fly(x,y)}whistle(){return this.o={...this.o,blow:!0},this.s.world.sounds.effect("referee",{x:this.x,loud:.8,scene:this.s}),this.s.wait(750).
then(()=>this.o={...this.o,blow:!1})}async foul(p,tell2){let{s}=this,book=s.world.together.book,red=s.shared?s.luck("red card")<.3:(book.get(p.id)||0)>0,card=red?"red":"yellow",side2=p.
x>(p.view.x0+p.view.x1)/2?-1:1,sound=(name,o)=>s.world.sounds.effect(name,{x:p.x,scene:s,...o});s.shared||(red?book.delete(p.id):book.set(p.id,1)),await this.whistle(),this.busy++,
tell2(p,async x=>{x.dir=side2,x.loop(x.pick("quiet"))}),await this.fly(p.x+side2*(p.half+14*s.u),p.y+(p.lane||0)-p.high*.55),this.dir=-side2,sound("drumroll",{loud:.6}),await s.wait(
1200),sound(red?"redcard":"yellowcard",{loud:.85}),await s.carry(140,t=>this.o={fly:1,card,up:Math.ceil(t*5)/5}),p.pack.sounds?.make?.protest&&setTimeout(()=>s.open&&s.world.sounds.
cue(p,"protest"),red?1100:550),red&&setTimeout(()=>s.open&&s.world.sounds.effect("boo",{loud:.5,scene:s}),700);let kind2=p.pack.id==="bruno";kind2&&s.burst(p.x,p.y-p.high,["#ff7d9c",
"#ffb3c4"],10,40*s.u,2*s.u);let upset=tell2(p,x=>x.act(kind2?"tap":"failed",{rate:1.4}),4e3);return await s.wait(1500),await s.carry(180,t=>this.o={fly:1,card,up:Math.ceil((1-t)*5)/
5}),await upset,await this.fly(...this.post),this.busy--,red}async leave(){let{s,home}=this;if(home)await this.fly(home.x,home.y-home.high*.75);else{let{x0,x1}=s.sky(this.y);await this.
fly(this.x<(x0+x1)/2?x0-60:x1+60,this.y-60,900)}home&&this.lone(!1),this.home=null,this.gone=!0,s.drop(this.el,0)}},cheater=(all2,s)=>s.rare("cheat")?s.pickOne("who cheats",all2.flatMap(
p=>p.pack.cheats?[p,p,p]:[p])):null,sulks=p=>["sulk","grumpy"].find(id=>p.pack.anims[id])||p.pick("quiet"),referee=(s,watch2,cast2)=>{let pack3=s.world.packs.find(p=>p.id==="bruno");
return pack3&&!s.still?new Referee(s,pack3,watch2,cast2):null};var seen=new WeakMap;function reach2(p,state,looks2=1){let P=p.pack,id=p.pick(state),{dress}=p.player,was=seen.get(dress)?.[id];if(was)return was;let round7=P.total(id,2)-P.total(id,
1),[a,b]=[P.W,0];for(let n=0;n<looks2;n++){let px=P.draw(id,P.total(id,2)-P.outro(id)+Math.round(round7*n/looks2),{...dress,cycles:3});for(let i=0;i<px.length;i++)px[i]&&(a=Math.min(
a,i%P.W),b=Math.max(b,i%P.W+1))}let r=a<b?[P.feet.x-a,b-P.feet.x]:[P.body.w/2,P.body.w/2];return seen.set(dress,{...seen.get(dress),[id]:r}),r}var BAR=.5*4e3,late=p=>p.mirrored?BAR/2:0,mod=(a,b)=>(a%b+b)%b,times2=(p,id)=>{let P=p.pack,fps=P.fps(id)/1e3,round7=(P.total(id,2)-P.total(id,1))/fps;return{into:P.intro(id)/fps,out:P.
outro(id)/fps,round:round7,fits:round7>0&&mod(round7+1,BAR)<2}};function nod(p){let id=p.pick(p.has("nod")?"nod":"quiet"),{round:round7,fits:fits2}=times2(p,id);if(p.loop(id),!fits2)
return;let t=now(),at4=mod(t-late(p),round7);p.player.t0=t-at4,p.player.f=Math.floor(at4/1e3*p.pack.fps(id))-1}async function listen2(p,from,until3,on2=()=>!0){let id=p.pick("liste\
n"),{into,out:out2,round:round7}=times2(p,id),first=from+into-late(p),start=from+mod(-first,BAR);if(await p.wait(Math.max(0,start-now())),!on2())return;p.seen(id);let over6=!1,cycles=Math.
max(1,Math.round((until3-start-into-out2)/round7)),done2=p.player.play(id,{dir:p.dir,cycles}).then(()=>over6=!0);for(p.player.t0=Math.min(now(),start);!over6;)if(await Promise.race(
[done2,p.wait(200)]),!over6&&!on2())return p.away()}var others=(w,all2,key)=>[...w.pets.filter(q=>!all2.includes(q)&&!q.gone&&!q.air&&q.key===key),...(w.snailpost?.all||[]).filter(q=>q.surface===key&&q.at).map(q=>({bound:q.x,wide:q.
at.w/2*w.unit}))];function places(all2,{x0,x1},u,by=[],gap=5){let row3=[...all2].sort((a,b)=>a.x-b.x),mid=Math.ceil(row3.length/2),alone2=row3.length===1,dirs=new Map(row3.map((p,i)=>[
p,alone2?p.dir:i<mid?1:-1])),gear=new Set(row3.filter(p=>p.has("listen"))),sides=(p,state)=>{let[a,b]=reach2(p,state).map(n=>(n+gap/2)*p.cell);return p.pack.turn==="flip"&&dirs.get(
p)!==p.pack.faces?[b,a]:[a,b]},of=p=>sides(p,gear.has(p)?"listen":p.has("nod")?"nod":"quiet"),wide2=()=>row3.reduce((n,p)=>n+of(p)[0]+of(p)[1],0),more=p=>{let[a,b]=sides(p,"listen"),
[c,d]=sides(p,p.has("nod")?"nod":"quiet");return a+b-c-d},middle2=row3.reduce((n,p)=>n+p.x,0)/row3.length,bare2=row3.reduce((n,p)=>n+sides(p,p.has("nod")?"nod":"quiet").reduce((a,b)=>a+
b),0),want=wide2(),ends2=by.map(q=>[q.bound,q.wide?q.wide+gap/2*u:(Math.max(...reach2(q,"quiet"))+gap/2)*q.cell]).map(([x2,r])=>[x2-r,x2+r]).sort((a,b)=>a[0]-b[0]),gaps=[],from=x0;
for(let[a,b]of[...ends2,[x1,x1]])gaps.push([from,Math.min(a,x1)]),from=Math.max(from,b);let far3=([a,b])=>Math.abs(clamp3(middle2,a+want/2,b-want/2)-middle2),fit=gaps.filter(([a,b])=>b-
a>=want).sort((a,b)=>far3(a)-far3(b))[0],best=fit||gaps.reduce((a,b)=>b[1]-b[0]>a[1]-a[0]?b:a);for(best[1]-best[0]>=Math.min(bare2,x1-x0)?[x0,x1]=best:alone2&&gear.clear();gear.size>
(alone2?0:1)&&wide2()>x1-x0;){let most2=[...gear].reduce((a,b)=>more(b)>more(a)?b:a);if(more(most2)<=u)break;gear.delete(most2)}let k=Math.min(1,(x1-x0)/wide2()),spots2=new Map,x=clamp3(
middle2-wide2()*k/2,x0,Math.max(x0,x1-wide2()*k));for(let p of row3){let[a,b]=of(p);spots2.set(p,x+a*k),x+=(a+b)*k}return{spots:spots2,dirs,gear}}var PARTS={melody:`G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
    | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 F5:1.5 D5:.5 B4 | C5:3 E5:3 | C5:1.5 G4:.5 E4 G4:1.5 F4:.5 D4 | C4:6`,alto:`E4:1.5 F4:.5 E4 C4:3 | E4:1.5 F4:.5 E4 C4\
:3 | B4:2 B4 G4:3 | E4:2 E4 E4:3 | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3
    | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3 | B4:2 B4 D5:1.5 B4:.5 G4 | G4:3 G4:3 | E4:1.5 E4:.5 C4 D4:1.5 D4:.5 B3 | C4:3 E4:3`,bass:`C3:3 G2:3 | C3:3 G2:3 | G2:3 B2:3 | \
C3:3 E3:3 | F3:3 F2:3 | C3:3 G2:3
    | F3:3 F2:3 | C3:3 G2:3 | G2:3 B2:3 | C3:3 C3:3 | G2:3 G2:3 | C3:6`,tenor:`C4:1.5 C4:.5 C4 G3:3 | C4:1.5 C4:.5 C4 G3:3 | F4:2 F4 D4:3 | G3:2 G3 C4:3 | C4:2 C4 C4:1.5 C4:.5 C4 |\
 C4:1.5 C4:.5 C4 G3:3
    | C4:2 C4 C4:1.5 C4:.5 C4 | C4:1.5 C4:.5 C4 G3:3 | G3:2 G3 B3:1.5 B3:.5 D4 | E4:3 C4:3 | C4:1.5 C4:.5 G3 B3:1.5 B3:.5 G3 | G3:6`,bells:`-:3 G5 C6 E6 | -:3 G5 C6 E6 | -:3 G5 B5 \
D6 | -:3 G5 C6 E6 | -:3 A5 C6 F6 | -:3 G5 C6 E6
    | -:3 A5 C6 F6 | -:3 G5 C6 E6 | -:3 G5 B5 D6 | G5 C6 E6 G6:3 | -:3 G5 B5 D6 | E6 G6 C7:4`,high:"-:6 | -:6 | -:6 | -:6 | A5:3 C6:3 | G5:3 E5:3 | A5:3 C6:3 | G5:3 E5:3 | D6:2 D6 \
F6:1.5 D6:.5 B5 | C6:3 E6:3 | C6:3 B5:3 | G5:6",drone:"C3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 G3:3 | G3:3 G3:3 | C3\
:6"},WORDS=[[0,"Silent night,"],[1,"holy night"],[2,"All is calm,"],[3,"all is bright"],[4,"Round yon Virgin"],[5,"Mother and Child"],[6,"Holy Infant so"],[7,"tender and mild"],[8,
"Sleep in heavenly peace"],[10,"Sleep in heavenly peace"]],FIRST={melody:["gus","dunk","rollo","brick","nimbo","nook","mop","noodle","bruno","cobble","moby","lump"],alto:["brick","\
dunk","nook","noodle","rollo","nimbo","mop","cobble","bruno","moby","gus","lump"],bass:["moby","bruno","mop","cobble"],tenor:["mop","lump","bruno","nook","dunk","cobble","brick","m\
oby"],bells:["nimbo","rollo","brick"],high:["noodle","rollo","nimbo","brick","gus","dunk"],drone:["mop","lump","cobble","moby","bruno"]},LOW=["bass","tenor","drone"],HIGH=["bells",
"high"],LOUD={melody:1,alto:.62,bass:.8,tenor:.5,bells:.3,high:.34,drone:.45},STEP3={C:0,D:2,E:4,F:5,G:7,A:9,B:11},read=text2=>{let at4=0;return text2.split(/[\s|]+/).flatMap(w=>{let[
name,beats2=1]=w.split(":"),start=at4;return at4+=beats2*.35,name==="-"?[]:[{at:start,d:beats2*.35,n:12*(+name[1]+1)+STEP3[name[0]]}]})},NOTES=Object.fromEntries(Object.entries(PARTS).
map(([k,text2])=>[k,read(text2)]));function castCarol(ids,heights2={}){let left=[...new Set(ids)],out2=new Map;for(;left.length;)for(let part4 of Object.keys(FIRST).slice(0,left.length)){
let guests=left.filter(x=>!FIRST.melody.includes(x)),id=FIRST[part4].find(x=>left.includes(x))||guests.find(x=>LOW.includes(part4)?heights2[x]<56:HIGH.includes(part4)&&heights2[x]>
68)||guests[0]||left[0];left.splice(left.indexOf(id),1),out2.set(id,{part:part4,loud:LOUD[part4],notes:NOTES[part4]})}return out2}function carolFor(ids,heights2){return{length:72*.35,
words:WORDS.map(([bar,text2])=>[bar*6*.35,text2]),parts:Object.fromEntries([...castCarol(ids,heights2)].map(([id,{notes}])=>[id,notes.map(({at:at4,d})=>[at4,d])]))}}var hum=(k,n,d)=>k.
chip(0,d,k.note(n),{w:k.TRI,vib:[5,.12],env:k.sung(d)});var INK7="#241822",WIRE="#dfe5ee",R3=5,H2=9,HANDLE=7,tub=(x,y,full)=>{let half2=y<2?5.6:5-(y-2)*.35;return y<0||y>=H2-1||Math.abs(x)>half2?null:y<1?full?Math.abs(x+2)<1.2?"#c8ecff":
"#6cc4ec":"#3f4a5e":y<2||y>=4.6&&y<5.6?"#5d6a80":x<2-half2?"#dfe5ee":x>half2-1.6?"#737f93":"#a3aebf"},drawn3=(high,a,full)=>{let at4=new Map,[sin2,cos]=[Math.sin(a),Math.cos(a)],low=Math.
max(high,Math.round(Math.abs(R3*sin2))+3),put3=(x,y,c)=>at4.set(`${x} ${y}`,[x,y,c]);for(let y=-H2;y<=H2;y++)for(let x=-H2;x<=H2;x++){let c=tub(x*cos+y*sin2,y*cos-x*sin2+.01,full);
c&&put3(x,low+y,c)}for(let k of[-1,1]){let[x,y]=[k*R3*cos,low+k*R3*sin2];for(let i=0;i<=20;i++){let t=i/20*(Math.PI/2);put3(Math.round(x*Math.sin(t)),Math.round(y*(1-Math.cos(t))),
WIRE)}}for(let[x,y]of[...at4.values()])for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])at4.has(`${x+i} ${y+j}`)||put3(x+i,y+j,INK7);return[...at4.values()]},pail=(p,a=0,full=!0)=>{let h=p.
pack.hands;if(!h)return"";let id=`pail ${a.toFixed(1)} ${full}`;if(!h.items[id]){let[hx,hy]=h.hook||[0,0],face12=p.pack.turn==="dir"?1:p.pack.faces,grip=(p.y-holds(p)[1])/p.cell-hy,
dots4=drawn3(Math.max(2,Math.min(HANDLE,Math.floor(grip)-H2)),a*face12,full),low=Math.max(...dots4.map(([,j])=>j));h.items[id]=(d,x,y)=>{let u=Math.round(x+h.at[0])+hx,ground=floorOf(
p.pack)-low,v=Math.round(y)>=ground+low?ground:Math.min(Math.round(y+h.at[1])+hy,ground),draw5=()=>dots4.forEach(([i,j,c])=>h.rect(d,u+i,v+j,1,1,c));h.whole?h.whole(x,y,draw5):draw5()},
h.items[id].grip=h.at}return id},PAIL=(()=>{let dots4=drawn3(2,0,!1),W6=13,top2=Math.min(...dots4.map(([,y])=>y)),high=Math.max(...dots4.map(([,y])=>y))-top2+1,px=new Array(W6*high).
fill(null);for(let[x,y,c]of dots4)Math.abs(x)<7&&(px[(y-top2)*W6+x+6]=c);return{w:W6,h:high,px}})();var INK8="#05030c",EYES="#ff5a2e",HOT="#ffc15a";function outline(pack3,id,f,dress){let{W:W6,H:H7}=pack3,px=pack3.draw(id,f,{...dress,shadow:!1}),seen3=new Uint8Array(W6*H7),best=[];
for(let i=0;i<W6*H7;i++){if(!px[i]||seen3[i])continue;let piece4=[i];seen3[i]=1;for(let n=0;n<piece4.length;n++){let x=piece4[n]%W6,y=(piece4[n]-x)/W6;for(let[a,b]of[[x-1,y],[x+1,y],
[x,y-1],[x,y+1]]){let j=b*W6+a;a<0||b<0||a>=W6||b>=H7||!px[j]||seen3[j]||(seen3[j]=1,piece4.push(j))}}piece4.length>best.length&&(best=piece4)}let xs=best.map(i=>i%W6),ys=best.map(
i=>Math.floor(i/W6)),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1,on2=new Uint8Array(w*h);best.forEach((_,n)=>on2[(ys[n]-y0)*w+xs[n]-x0]=1);let out2=new Set,
todo=[],open=(x,y)=>{let i=y*w+x;x<0||y<0||x>=w||y>=h||on2[i]||out2.has(i)||(out2.add(i),todo.push([x,y]))};for(let x=0;x<w;x++)open(x,0),open(x,h-1);for(let y=0;y<h;y++)open(0,y),
open(w-1,y);for(let[x,y]of todo)open(x-1,y),open(x+1,y),open(x,y-1),open(x,y+1);for(let i=0;i<w*h;i++)out2.has(i)||(on2[i]=1);return{w,h,on:on2,foot:pack3.feet.x-x0}}var face2=(x,y,open)=>{
let side2=Math.abs(x),eye=side2-5.6,v=y-27;if(Math.abs(eye)<3&&v>-1.7*open&&v<(.7+.5*eye)*open)return Math.abs(eye)<.9&&v<0?HOT:EYES;let m=y-(16.5+.05*side2*side2);return side2<9&&
Math.abs(m+.9*(Math.abs(side2%3-1.5)-.75))<.75*open*(1-(side2/9)**3)?EYES:null};function room({w,h,foot},max2,lean2){return{w:(Math.ceil(Math.max(foot,w-foot)*max2+Math.abs(lean2))+
3)*2,h:Math.ceil(h*max2)}}function cast(shape2,{w,h},{size:size2,lean:lean2=0,open=0}){let px=new Array(w*h).fill(null),tall=Math.min(h,Math.round(shape2.h*size2));for(let up=0;up<
tall;up++){let y=(up+.5)/size2,row3=shape2.h-1-Math.min(shape2.h-1,Math.floor(y)),off=w/2+Math.round(lean2*(up/h));for(let x=0;x<w;x++){let at4=(x+.5-off)/size2,col=Math.floor(at4+
shape2.foot);col<0||col>=shape2.w||!shape2.on[row3*shape2.w+col]||(px[(h-1-up)*w+x]=open>0&&face2(at4,y,open)||INK8)}}return px}var SWAY=3,rnd3=(a,b)=>a+Math.random()*(b-a),has4=(p,state)=>!!p.pack.states[state],anybody=()=>!0,heavy=p=>p.pack.heavy||0,tough=p=>heavy(p)>=1,size=p=>heavy(p)*1e4+p.pack.body.w*
p.pack.body.h,back=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86,runs=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face3=(p,x)=>{p.dir=x<p.x?-1:1};var until2=(p,ok2,most2=8e3)=>{let t0=now();return p.every(()=>ok2()||now()-t0>most2)},teller=(s,l)=>{let line3=Promise.resolve();return(p,fn,most2)=>p===s.pet?line3=line3.then(()=>s.
_(fn(p))):l.find(g=>g.pet===p)?.do(fn,most2)??Promise.resolve()},heights=l=>Object.fromEntries(l.map(q=>[q.pack.id,q.pack.sounds?.tone])),everyone=(s,l)=>[s.pet,...l.map(g=>g.pet)],
STAND={gus:[16,0],moby:[24,0],rollo:[10,0],cobble:[9,0],brick:[6,16],bruno:[2,0],dunk:[14,0],mop:[8,0],noodle:[12,0]},lineUp=(all2,singer,{x0,x1},u)=>{let row3=all2.filter(q=>q!==singer).
sort((a,b)=>a.x-b.x),mid=row3.length>>1;singer&&row3.splice(mid,0,singer);let dirs=new Map(row3.map((q,i)=>[q,i<mid||q===singer&&row3.length>1?1:-1])),parts3=row3.map(q=>{let[front3,
back7]=STAND[q.pack.id]||q.pack.stand||[0,0],[a,b]=dirs.get(q)>0?[back7,front3]:[front3,back7];return[q,q.half*1.15+a*u,q.half*1.15+b*u]}),wide2=parts3.reduce((n,[,a,b])=>n+a+b,0),
k=Math.min(1,(x1-x0)/wide2),spots2=new Map,x=(x0+x1-wide2*k)/2;for(let[q,a,b]of parts3)spots2.set(q,x+a*k),x+=(a+b)*k;return{spots:spots2,dirs}},come=async(x,s,to,kind2="run")=>{x.
key!==s.pet.key?await x.jump(s.ground,to):await x.walk(to,kind2)},hop=async(x,to,y,high,ms=620)=>{let x0=x.x,y0=x.y;face3(x,to),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(
ms,t=>{x.x=lerp(x0,to,t),x.y=lerp(y0,typeof y=="function"?y():y,t)-high*hill(t)})},pic=(w,h,fn)=>({w,h,px:Array.from({length:w*h},(_,i)=>fn(i%w,Math.floor(i/w))||null)}),sketch=(key,...rows3)=>{
let w=Math.max(...rows3.map(r=>r.length));return pic(w,rows3.length,(x,y)=>key[rows3[y][x]])},INK9="#2a1a22",WOOD=["#c08a4e","#a06a3a","#8a562f","#6e4226"],TUB=17,tub2=w=>pic(w,TUB,
(x,y)=>{let e=Math.min(x,w-1-x);return e<Math.floor(y/6)?null:e===Math.floor(y/6)||y===TUB-1||y===0&&e>0?INK9:y<3?y===1?WOOD[0]:WOOD[1]:y===6||y===12?"#d9a441":x%9===4||y>12?WOOD[3]:
WOOD[x%9<4?1:2]}),BUSH=pic(46,25,(x,y)=>{let blobs=[[10,16,10],[23,12,12],[36,16,10]],near6=9;for(let[a,b,r]of blobs)near6=Math.min(near6,Math.hypot(x-a,(y-b)*1.05)-r);return y>14&&
(near6=Math.min(near6,x<1||x>44?9:-1)),near6>0?null:near6>-1.2||y===24?"#173a24":(x*7+y*13)%53===0?"#ff6b6b":y<8||(x+y*3)%11<2?"#7fd46a":(x*5+y*7)%13<3?"#2f7a3c":"#49a653"}),CRATE=pic(
42,25,(x,y)=>{let e=Math.min(x,41-x,y,24-y);return e?e<4?e===1?WOOD[0]:WOOD[1]:e===4?WOOD[3]:Math.abs((y-4)*2-(x-4))<4?WOOD[0]:y%6===2?WOOD[3]:WOOD[2]:INK9}),SNOWY=pic(44,23,(x,y)=>{
let top2=3+5*Math.abs(Math.sin(x/7.2))*(x/44)+Math.max(0,7-x)*1.6+Math.max(0,x-36)*1.6;return y<top2?null:y<top2+1?"#7d9cc4":y<top2+4?"#ffffff":(x+y)%9===0?"#c9dcf0":y>18?"#b9cfe8":
"#e8f1fb"}),CAMERA=sketch({k:INK9,a:"#4a4560",b:"#6b6588",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:WOOD[1]},"....kkkkk......","..kkkaaakkkkkk.",".kaabbbbbbbbark",".kabbkkkkbbbbak",".k\
abkllwkkbbbak",".kabklllkkbbbak",".kabbkkkkbbbbak",".kaaaaaaaaaaaak","..kkkkkkkkkkkk.","......kok......","......kok......",".....kookk.....",".....kokok.....","....kok.kok....","..\
..kok.kok....","...kok...kok...","...kok...kok...","..kok.....kok..","..kok.....kok..",".kok.......kok.",".kkk.......kkk."),BRIGHT={w:"#ffffff",y:"#fff2ad",o:"#ffd76a",h:"#fff6c866"},
LIGHTS=[sketch(BRIGHT,"...............","...............","...............","...............",".......y.......","......ywy......",".....ywwwy.....","....ywwwwwy....",".....ywwwy...\
..","......ywy......",".......y.......","...............","...............","...............","..............."),sketch(BRIGHT,".......y.......",".......w.......","..o....w....o..",
"...y.hhwhh.y...","....whywyhw....","...hhwwwwwhh...","...hywwwwwyh...","ywwwwwwwwwwwwwy","...hywwwwwyh...","...hhwwwwwhh...","....whywyhw....","...y.hhwhh.y...","..o....w....o..",
".......w.......",".......y......."),sketch(BRIGHT,".......o.......","...............",".o.....y.....o.","...............","...............","......yyy......",".....yhwhy.....","o.\
y..ywwwy..y.o",".....yhwhy.....","......yyy......","...............","...............",".o.....y.....o.","...............",".......o.......")],LASTS=[40,110,80],shine=(e,show2,gone)=>{
if(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches){e.style.opacity=.4,setTimeout(gone,160);return}LASTS.reduce((at4,ms,i)=>(setTimeout(()=>LIGHTS[i+
1]?show2(LIGHTS[i+1].px):gone(),at4+ms),at4+ms),0)},flash=(s,x,y)=>{let[first]=LIGHTS,e=s.prop(first,x,y+first.h/2*s.u,"pxm-front pxm-snap");shine(e.el,e.show,()=>e.away(0))},GOAL=pic(
26,48,(x,y)=>y<3||x<3?y===0||x===0||y===2&&x>2||x===2&&y>2?"#8e93b5":"#ffffff":x>24-(47-y)*.12?x<26-(47-y)*.12?"#c9cde4":null:(x+y)%5===0||(x-y+60)%5===0?"#c9cde488":null),put=async(s,l,up=!0)=>{
if(await s.carry(380,t=>{let k=up?1-ease(t):ease(t);for(let p of l)p.at(p.x,p.y,k*p.h)}),!up)for(let p of l)p.away(0)},STANDS="pxm-stands",stand=(s,picture5,x,cls)=>{let y=s.ground.
y+(cls?.startsWith(STANDS)?s.u:0),p=s.prop(picture5,x,y,cls);return Object.assign(p,{x,y}),p.at(x,p.y,p.h),p},vault=async(s,x,to,thing,under2,high=thing.h+6*s.u)=>{let base=x.y,top2=x.
y,there=!1;s.tick(()=>there?!1:(top2=Math.min(top2,x.y),x.y<=top2||base-top2<high*.7?!0:(x.under=under2,!1))),await x.jump(s.ground,to,{high}),there=!0,x.under=under2},WHOLE=["wate\
r","mug","soup","noodles","jar","drop","battery","cable"],held=(s,picture5,first,lift=.38)=>{let p=s.prop(picture5,-999,-999),it={by:first,away:()=>(it.by=null,p.away(0)),el:p.el,at:p.
at,h:p.h,tilt:0};return s.tick(()=>{let q=it.by;if(!q)return!1;carried(p.el,q);let{x0,x1}=s.ground,w=picture5.w*s.u,a=q.x+(it.dx?it.dx(q):q.dir*q.reach*.75)-w/2,b=q.y-(it.dy?it.dy(
q):q.pack.body.h*q.cell*lift+p.h/2);return p.el.style.visibility=q.gone?"hidden":"",p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(a)}px,${crisp(b)}p\
x) rotate(${it.tilt}rad) scaleX(${it.flip?-1:1})`,p.el.style.clipPath=`inset(-40px ${Math.max(0,a+w-x1)}px -40px ${Math.max(0,x0-a)}px)`,!0}),it},crumbs=(s,picture5,x,y)=>{let u=s.
u;for(let i=0;i<6;i++)s.bit(x,y,{color:one(picture5.px.filter(Boolean)),size:2*u,delay:i*40,ms:420,to:[[rnd3(-6,6)*u,14*u,0]]})},bite=async(s,x,h)=>{let u=s.u,{w,h:high}=h.picture;
if(await x.wait(250),x.pack.hands&&x.pack.states.take){let{px}=h.picture,some3=n=>pic(w,high,(i,j)=>j<high*n/3+(n&&i%4<2?1:0)?null:px[j*w+(x.mirrored?w-1-i:i)]),left=[0,1,2].map(n=>lend(
x.pack,`half ${n}`,some3(n))),none=lend(x.pack,"nothing"),hold2=item=>x.loop(x.pack.moves.carry.id,{item,rate:.01,had:!0,steady:!0}),to=h.x-x.dir*x.apart("gift");Math.abs(to-x.x)>2&&
await x.stride(clamp3(to,...x.range()),x.pack.moves.walk);let{el:el2}=h.prop;if(s.endShot(),x.wait(60).then(()=>el2.style.visibility="hidden"),await x.act("take",{item:left[0],rate:1.2}),
hold2(left[0]),await x.wait(420),x.pack.hands.up){let[ax,ay]=bottomOf(x,left[0]),[bx,by]=mouth(x),low=high/2*u;el2.style.visibility="",hold2(none),await x.over(420,t=>h.prop.at(lerp(
ax,bx,t),lerp(ay,by+low,t)-16*u*hill(t),0,0,1-.5*t*t)),h.prop.away(0),s.sound("crack",{x:x.x,loud:.4}),crumbs(s,h.picture,bx,by),await x.wait(500)}else for(let item of[left[1],left[2],
none])s.sound("crack",{x:x.x,loud:.4}),crumbs(s,h.picture,...holds(x)),hold2(item),await x.wait(420);await x.act("tap",{rate:1.1});return}let[hx,hy]=[h.x,s.ground.y];await x.over(200,
t=>h.prop.at(lerp(hx,x.x+x.dir*x.half*.8,ease(t)),lerp(hy,x.y-x.high*.35,ease(t)))),h.prop.away(0),crumbs(s,h.picture,x.x+x.dir*x.half*.8,x.y-x.high*.4),await x.act("tap",{rate:1.1})},
toss=(s,it,from,to,ms=520,high=60)=>(it.by=null,s.carry(ms,t=>{it.at(lerp(from[0],to[0],t),lerp(from[1],to[1],t)-high*s.u*hill(t))})),splash=(s,x,y,n=14,far3=40)=>s.burst(x,y,["#6c\
c4ec","#c8ecff","#4a8fe0"],n,far3*s.u,2*s.u),steam=(s,x,y)=>s.bit(x,y,{color:one(["#ffffffcc","#dfe6f0cc"]),size:rnd3(3,6)*s.u,ms:rnd3(900,1500),to:[[rnd3(-6,6)*s.u,-18*s.u,.8],[rnd3(
-12,12)*s.u,-38*s.u,0]]}),NOTES2=["#ffd45e","#6cc4ec","#ff7f8f","#8fe07a","#c39bff"],note=(s,p)=>s.bit(p.x+rnd3(-.6,.6)*p.half,p.y-p.high-4*s.u,{text:one(["♪","♫"]),color:one(NOTES2),
size:12+4*s.u,ms:1300,to:[[rnd3(-8,8)*s.u,-14*s.u,1],[rnd3(-18,18)*s.u,-34*s.u,0]]}),headOf=p=>pieces(p.wears).find(x=>p.pack.slots?.head?.includes(x))||(p.pack.bald?p.pack.wear[0].
id:null),hatsOf=p=>(p.pack.slots?.head||[]).filter(x=>!x.includes(":")&&x!==p.pack.bald&&x!==p.pack.wear[0].id),single=p=>!p.pack.slots?.full?.includes(p.wears)||p.wears===p.pack.wear[0].
id,without=(p,wears)=>{let hat3=headOf({pack:p.pack,wears}),off=putOn(p.pack,wears,p.pack.bald||hat3),hand=p.pack.brings?.[hat3];return hand&&!pieces(wears).some(x=>p.pack.slots.hand?.
includes(x))?putOn(p.pack,off,hand):off},biggest=(W6,on2)=>{let best=[],seen3=new Set;return on2.forEach((x,i)=>{if(!x||seen3.has(i))return;let l=[i];seen3.add(i);for(let k of l)for(let d of[
-W6-1,-W6,1-W6,-1,1,W6-1,W6,W6+1])on2[k+d]&&!seen3.has(k+d)&&(seen3.add(k+d),l.push(k+d));l.length>best.length&&(best=l)}),best},hatPic=(p,on2,off)=>{let P=p.pack,id=P.states.idle[0],
a=P.draw(id,0,{...P.dress(on2,p.colour),shadow:!1}),b=P.draw(id,0,{...P.dress(off,p.colour),shadow:!1}),hits=biggest(P.W,a.map((c,i)=>!!c&&c!==b[i])).map(i=>[i%P.W,Math.floor(i/P.W)]);
if(!hits.length)return null;let all2=new Set(hits.map(([x,y])=>y*P.W+x)),xs=hits.map(q=>q[0]),ys=hits.map(q=>q[1]),[x0,x1,y0,y1]=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.
max(...ys)],w=x1-x0+1;return{...pic(w,y1-y0+1,(x,y)=>{let i=(y0+y)*P.W+x0+x;return all2.has(i)?a[i]:null}),dx:x0+w/2-P.feet.x,dy:P.feet.y-y1-1}},facing=p=>p.pack.turn==="flip"?p.dir*
p.pack.faces:1,crown2=p=>{let id=hatsOf(p)[0],bare2=p.pack.bald||p.pack.wear[0].id,h=id&&hatPic(p,id,bare2);return h?{x:h.dx,y:h.dy}:{x:0,y:p.pack.body.h}},FULL=1.35,WATER={edge:"#\
2a63b8",dark:"#4aa8f0",mid:"#8fd6ff",light:"#ffffff"},jet=(s,p)=>{let u=s.u,own3=p.pack.fountain,flow={sp:0,at:null},t0=now(),it={level:0},high=()=>Math.max(0,it.level*(FULL+.11*Math.
sin((now()-t0)/230)+.05*Math.sin((now()-t0)/97))),side2=()=>(p.mirrored?-1:1)*p.cell,back_=back(p)*.92;return it.middle=()=>p.x+(flow.at?flow.at[0]*side2():0),it.foot=()=>p.y-(flow.
at?flow.at[1]*p.cell:back_),it.top=()=>p.y-(flow.at?flow.at[2]*p.cell:back_+(22*high()+3)*u),it.blow=()=>own3?p.loop(own3,{flow}):p.loop(p.pick("party")),it.away=()=>it.level=0,s.tick(
()=>(flow.sp=high(),!0)),own3||spray(s,p,it,high,()=>p.y-back_),it},spray=(s,p,it,high,foot)=>{let f=0,draw5=k=>{let on2=new Uint8Array(2132),h=Math.round(22*k),top2=42-h,q=Math.min(
1,h/9),get=(x,y)=>x>=0&&y>=0&&x<41&&y<52&&on2[y*41+x],set2=(x,y)=>{x>=0&&y>=0&&x<41&&y<52&&(on2[y*41+x]=1)};for(let j=0;j<=h;j++){let r=1.5+(j<3?.6:0)+.5*Math.sin((j+f*1.6)*.8),wide2=Math.
max(2,Math.round(r*2));for(let i=0;i<wide2;i++)set2(Math.round(20-r)+i,42-j)}let P=[[-7,3.5],[-5,-1.4],[0,-3.4],[5,-1.4],[7,3.5],[3,1.6],[0,2.8],[-3,1.6]].map(([x,y],i)=>[20+x*q,top2+
y*q+(i===2?Math.sin(f/2)*.7:0)]),line3=P.flatMap((_,i)=>{let[a,b,c,d]=[7,0,1,2].map(n=>P[(i+n)%8]);return Array.from({length:10},(_2,n)=>[0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*(n/10)+
(2*a[z]-5*b[z]+4*c[z]-d[z])*(n/10)**2+(3*b[z]-a[z]-3*c[z]+d[z])*(n/10)**3)))});for(let y=0;y<52;y++)for(let x=0;x<41;x++){let inside2=!1;line3.forEach(([x1,y1],i)=>{let[x2,y2]=line3[(i+
1)%line3.length];y1>y!=y2>y&&x<(x2-x1)*(y-y1)/(y2-y1)+x1&&(inside2=!inside2)}),inside2&&set2(x,y)}let px=new Array(2132).fill(null),dot=(x,y,c)=>{x>=0&&y>=0&&x<41&&y<52&&(px[Math.round(
y)*41+Math.round(x)]=c)};for(let y=0;y<52;y++)for(let x=0;x<41;x++)get(x,y)?dot(x,y,!get(x,y+1)||!get(x+1,y)||!get(x+1,y+1)?WATER.dark:!get(x,y-1)||!get(x-1,y-1)?WATER.light:WATER.
mid):(get(x-1,y)||get(x+1,y)||get(x,y-1)||get(x,y+1))&&dot(x,y,WATER.edge);for(let j=1;j<h-1;j++)(j+f*2)%7<3&&dot(20,42-j,WATER.light);if(h>6)for(let i=0;i<6;i++){let t=(f+i*4)%24/
24,x=Math.round(20+(i%2?1:-1)*(6+5*t+i*.5)),y=Math.round(top2+2+(h+8)*t*t),c=i%3?WATER.mid:WATER.light;if(y<52)for(let[a,b]of[[0,-1],[0,0],[-1,0]])dot(x+a,y+b,c)}return px},col=s.prop(
{w:41,h:52,px:draw5(0)},p.x,p.y,"",{of:p,behind:!0});s.every(1e3/16,()=>f++),s.tick(()=>{let k=high();return col.el.style.visibility=k<.05?"hidden":"",k>=.05&&paint(col.el,41,52,draw5(
k)),col.at(it.middle(),foot()+9*s.u),!0})},PLAYS2={fountain:{lead:p=>!!p.pack.pranks?.fountain,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,big=l.find(g=>tough(g.pet)),riders=[
...s.mixed("riders",l.filter(g=>g!==big)).slice(0,big?2:3),...big?[big]:[]],[a,b]=p.range(),room2=Math.min(110*u,(b-a)/2);await s.walk(clamp3(p.x,a+room2,b-room2),"run"),await s.gather(
l);let water2=jet(s,p),{top:top2,foot}=water2;for(let g of riders){if(!g.here)continue;let q=g.pet,cheer=state=>{for(let o of l)o!==g&&o.do(x=>(face3(x,p.x),x.loop(x.pick(state))))};
cheer("quiet"),water2.blow();let up=!1,off=!1,ride=g.do(async x=>{await hop(x,water2.middle(),()=>top2()+4*u,46*u),up=!0,tough(x)&&splash(s,p.x,foot(),10),x.loop(x.pick("scared"),{
shadow:!1}),await x.every(()=>(x.x=water2.middle()+Math.sin(now()/260)*3*u*water2.level,x.y=top2()+4*u,off)),await x.fall(s.pickOne("falls to",[-1,1])*rnd3(170,260),-240),tough(x)||
await x.walk(x.room()),face3(x,p.x),await x.act(tough(x)?"failed":"tap",{rate:1.3}),tough(x)&&await x.walk(x.room()),x.loop(x.pick("quiet"))},2e4);await until2(p,()=>up||!g.here,2500),
g.here&&(tough(q)?(await s.carry(900,t=>water2.level=.14*Math.abs(Math.sin(t*9))),p.loop(p.pick("scared")),s.every(110,()=>water2.level&&steam(s,p.x+rnd3(-1,1)*q.half,top2())),await s.
carry(1500,t=>water2.level=.1+.05*Math.sin(t*40)),s.burst(p.x,foot(),["#ffffff","#c8ecff","#6cc4ec"],26,90*u,3*u),off=!0,water2.level=0,p.loop(p.pick("tickle"))):(await s.carry(900,
t=>water2.level=ease(t)),q.loop(q.pick("party"),{shadow:!1}),cheer("party"),s.shot([p,q]),await s.wait(1900),s.endShot(),off=!0,await s.carry(420,t=>water2.level=1-ease(t))),await s.
_(ride))}water2.away(),s.each(l,x=>x.act("tickle",{rate:1.2})),await s._(p.act("done"));for(let x of everyone(s,l))s.world.count(x,"fountain")}},bath:{lead:p=>!!p.pack.pranks?.bath,
several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell2=teller(s,l),{x0,x1,y}=s.ground,gap=.72,in_=[p],wide2=p.half*2,queue=l.map(g=>g.pet).sort((a,b)=>(a.pack.hot?1:0)-(b.pack.
hot?1:0)||size(b)-size(a));for(let q of queue)(wide2+q.half*2*gap<x1-x0-30*u||q.pack.hot)&&(in_.push(q),wide2+=q.half*2*gap);wide2=Math.min(wide2,x1-x0-16*u);let mid=clamp3(p.x,x0+
wide2/2+8*u,x1-wide2/2-8*u),seats=new Map,at4=mid-wide2/2,row3=[...in_].sort((a,b)=>a.x-b.x),k=wide2/row3.reduce((n,q)=>n+q.half*2,0);for(let q of row3)seats.set(q,at4+q.half*k),at4+=
q.half*2*k;let edge3=q=>q.x<mid?mid-wide2/2-q.half*1.1:mid+wide2/2+q.half*1.1;await s.all(row3.map(q=>tell2(q,x=>come(x,s,clamp3(edge3(x),...x.range())).then(()=>face3(x,mid)))));let box=stand(
s,tub2(Math.round(wide2/u)+16),mid,STANDS);await put(s,[box]);let hot=0,brim=y-TUB*u;s.every(260,()=>steam(s,mid+rnd3(-.45,.45)*wide2,brim)),s.every(70,()=>{hot&&s.bit(mid+rnd3(-.47,
.47)*wide2,brim+u,{color:one(["#ffb35c","#ff7a33","#ffffff"]),size:rnd3(2,4)*u,ms:420,to:[[rnd3(-3,3)*u,-rnd3(6,16)*u,0]]})});let enter=async x=>{let to=seats.get(x);await vault(s,
x,to,box,!0,44*u),splash(s,x.x,brim,12,26),face3(x,mid),x.loop(x.pick(has4(x,"bathing")?"bathing":"quiet"))},warm=in_.filter(q=>q.pack.hot);for(let q of in_.filter(x=>!x.pack.hot))
await tell2(q,enter),await s.wait(350);let full=()=>s.shot([p],wide2<200*u&&box);warm.length||full(),await s.wait(warm.length?1200:3e3);for(let q of warm){await tell2(q,enter),full(),
await s.wait(900),hot=1,box.el.animate([0,1,-1,1,0].map(n=>({marginLeft:n*u+"px"})),{duration:160,iterations:16});for(let x of in_)x!==q&&!has4(x,"unmoved")&&(x===p?p.loop(p.pick("\
scared")):tell2(x,z=>z.loop(z.pick("scared"))));await s.wait(1300),s.endShot();let jump=x=>async z=>{splash(s,z.x,brim,10,34);let d=z.x<mid?-1:1,to=z.room(clamp3(mid+d*(wide2/2+rnd3(
.9,1.6)*z.half),...z.range()));await vault(s,z,to,box,!1,90*u),await z.act("scared",{rate:1.3}),face3(z,mid),z.loop(z.idle())};await s.all(in_.filter(x=>x!==q&&!has4(x,"unmoved")).
map(x=>tell2(x,jump(x)))),await tell2(q,x=>x.act("done")),hot=0}await s.wait(warm.length?700:1500),s.endShot(),await put(s,[box],!1);for(let x of in_)x.under=!1,s.world.count(x,"ba\
th");await s.all(in_.map(x=>tell2(x,z=>z.act("tap"),6e3)))}},ride:{lead:p=>!!p.pack.pranks?.ride,with:p=>!tough(p),mood:3,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;
let[a,b]=p.range(),far3=p.x-a>b-p.x?a:b,near6=far3===a?b:a;await s.walk(Math.abs(far3-p.x)<200*s.u?near6:p.x,"run"),await s._(g.do(x=>come(x,s,clamp3(p.x-Math.sign(far3-p.x)*(p.half+
x.half),...x.range())))),p.dir=Math.sign(far3-p.x)||1,p.loop(p.idle());let up=!1,off=!1,sudden=s.luck("sudden")<.5,ride=g.do(async x=>{await hop(x,p.x,p.y-back(p),34*s.u),x.dir=p.dir,
x.loop(x.pick("party")),up=!0,await x.every(()=>(x.x=p.x,x.y=p.y-back(p)+Math.abs(Math.sin(now()/150))*1.5*s.u,off)),await x.fall(p.dir*(sudden?-420:-190),sudden?-420:-200),face3(x,
p.x),await x.act(sudden?"failed":"meet",{rate:1.2}),await x.walk(x.room())},3e4);if(await until2(p,()=>up||!g.here,2500),!g.here)return;s.shotWhile(()=>up&&!off&&g.here,[p,q]),await s.
wait(500);let m={...p.pack.moves.walk,rate:1.8};await s._(p.stride(p.x+(far3-p.x)*.55,m)),sudden?(off=!0,await s._(p.stride(far3,p.pack.moves.run||m)),await s._(p.act("thinking"))):
(await s._(p.stride(far3,m)),off=!0),await s._(ride),face3(p,q.x),await s._(p.act("tap")),s.world.count(p,"rides"),s.world.count(q,"rides")}},hat:{lead:p=>!!p.pack.pranks?.hat,with:p=>!!hatsOf(
p).length,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let on2=q.wears;(!single(q)||!headOf(q))&&(on2=s.pickOne("hat",hatsOf(q)));let bare2=without(q,
on2),hat3=hatPic(q,on2,bare2);if(!hat3)return;let[a,b]=p.range(),side2=q.x-a>b-q.x?1:-1,gone=!1,fled=!1,there=!1,again=!1,owner=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,
x.x),x.dir=-side2,on2!==x.wears&&x.costume(on2),await x.act("done"),x.loop(x.idle()),await until2(x,()=>gone,15e3),x.costume(bare2),await x.act("scared",{rate:1.4}),x.loop(x.pick("\
thinking")),await until2(x,()=>fled,5e3),face3(x,p.x);let m={...runs(x),rate:(runs(x).rate||1)*1.1};x.loop(m.id,{rate:m.rate}),await x.each(n=>{let d=p.x-x.x,gap=(x.half+p.half)*.95;
if(x.dir=Math.sign(d)||1,Math.abs(d)<=gap+1)return there;x.x=clamp3(x.x+x.dir*Math.min(Math.abs(d)-gap,m.speed*x.cell*Math.min(n,4)),...x.range())}),x.loop(x.idle()),await until2(x,
()=>again,9e3),x.costume(on2===x.wears?void 0:on2),await x.act("tap")},4e4),spot2=clamp3(q.x+side2*(q.half+p.half)*.95,a,b);await s.walk(clamp3(spot2+side2*60*u,a,b)),await s.wait(
700),await s._(p.stride(spot2,p.pack.moves.sneak||p.pack.moves.walk)),face3(p,q.x);let grab=p.pick(has4(p,"snatch")?"snatch":"take"),got=s.play(grab,{item:null});if(await s.wait(p.
pack.total(grab)/p.pack.fps(grab)*1e3*(p.pack.grabs??.45)),!g.here)return;q.costume(bare2),gone=!0;let it=held(s,hat3,p,.6);it.flip=facing(q)<0,await s._(got);let end=side2>0?a:b;await s.
jump(s.ground,clamp3(q.x-side2*(q.half+p.half)*1.3,a,b),{high:q.high+12*u}),fled=!0,await s._(p.stride(end,p.pack.moves.run||p.pack.moves.walk)),there=!0,p.dir=side2;let seat=crown2(
p);if(it.dx=z=>facing(z)*seat.x*z.cell,it.dy=z=>seat.y*z.cell+it.h,p.loop(p.pick("quiet")),s.shot([p,q],it),s.burst(p.x,p.y-p.high,["#ffd45e","#ffffff"],10,30*u,2*u),await until2(p,
()=>Math.abs(q.x-p.x)<(q.half+p.half)*1.1||!g.here,9e3),!g.here)return;await s.wait(900),s.shot([p,q],it),s.wait(200).then(()=>s.endShot()),p.loop(p.pick("scared"));let own3=[q.x+facing(
q)*hat3.dx*q.cell,q.y-hat3.dy*q.cell];it.flip=!1,it.el.style.clipPath="",await toss(s,it,[p.x+facing(p)*seat.x*p.cell,p.y-seat.y*p.cell],own3,520,30),again=!0,it.el.remove(),await s.
_(p.act(has4(p,"snubbed")?"snubbed":"failed")),await s._(owner),s.world.count(p,"hats")}},tongue:{lead:p=>!!p.pack.pranks?.tongue&&!!p.pack.tongue,mood:-1,play:async(s,q)=>{let p=s.
pet,u=s.u,T=p.pack.tongue,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range(),side2=q.x-a>b-q.x?-1:1,food=s.pickOne("food",q.pack.foods.filter(f=>onShow("foods",f,q.own))),picture5=q.
pack.thing(food.id),own3=!!q.pack.hands?.items[food.id]&&!!q.pack.states.take;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let x0=own3?q.x+side2*q.apart(food.id):clamp3(
q.x+side2*(q.half+(picture5.w/2+4)*u),a,b),y0=s.ground.y,free=p.room(clamp3(x0+side2*rnd3(120,190)*u,a,b)),from=(free-x0)*side2>80*u?free:clamp3(x0+side2*150*u,a,b);g.do(x=>{x.dir=
side2,x.loop(x.idle())}),await s.walk(from,"run"),p.dir=-side2;let it=s.prop(picture5,x0,y0,"pxm-front");await it.up(380);let enjoys=g.do(async x=>{if(!own3){await x.act("tap",{rate:1.3}),
x.loop(x.pick("quiet"));return}it.el.style.visibility="hidden",await x.act("take",{item:food.id,dir:side2}),x.item=food.id,x.loop(x.pack.moves.carry.id,{item:food.id,rate:.5}),s.says(
x,"Yum!",1300);let y=x.y;for(let i=0;i<2;i++)await x.over(300,t=>x.y=y-9*u*hill(t));x.y=y,await x.wait(700)});p.loop(p.pick("quiet")),await s._(enjoys),p.loop(T.open),await s.wait(
420);let mouth2=()=>[p.x+p.dir*T.at[0]*p.cell,p.y-T.at[1]*p.cell],goal=own3?holds(q):[x0,y0-picture5.h/2*u],out2=0,full=!1,licks=s.line(T.colour,3*u,()=>{if(out2<0)return null;let[
mx,my]=mouth2();return[mx,my,lerp(mx,goal[0],out2),lerp(my,goal[1],out2)]},p);s.shotWhile(()=>out2>.5,[p,q],it,licks),await s.carry(170,t=>out2=t),full=!0,it.el.style.visibility="",
q.item=null,own3&&g.do(x=>x.loop(x.pick("scared"))),await s.carry(300,t=>{out2=1-t;let[mx,my]=mouth2();it.at(lerp(mx,goal[0],out2),lerp(my,goal[1],out2)+picture5.h/2*u)}),out2=-1,it.
away(0);let wonders=g.do(async x=>{own3||await x.act("scared",{rate:1.4}),s.says(x,"…?",1300);for(let d of[-side2,side2,-side2])x.dir=d,x.loop(x.pick("thinking")),await x.wait(700);
x.dir=side2,x.loop(x.idle()),await x.wait(900)},12e3);await s._(p.act("tap",{rate:1.2})),full&&has4(p,"hide")?await s._(p.act("hide")):await s._(p.act("tickle")),await s._(wonders),
await s._(g.do(x=>x.act("failed",{rate:1.2}))),s.world.count(p,"tongue")}},revenge:{lead:p=>!p.world||p!==p.world.together.culprit(),with:p=>!p.world||p===p.world.together.culprit(),
several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,T=s.world.together,bad=l.find(g=>g.pet===T.culprit());if(!bad)return;let q=bad.pet,rest=l.filter(g=>g!==bad),[a,b]=p.range(),side2=p.
x<q.x?-1:1,x0=clamp3(q.x,a+70*u,Math.max(a+70*u,b-70*u)),hand=dir=>Math.sign(holds({pack:p.pack,dir,x:0,y:0,cell:1})[0]),near6=p.pack.turn==="dir"&&hand(1)===hand(-1)?-hand(1):p.nearer<
0?-1:1,sits=row([q,...rest.map(g=>g.pet)],x0,-near6,near6<0?b-x0:x0-a),wet=!1,lies2=!1,done2=!1,victim=bad.do(async x=>{if(await come(x,s,x0,"walk"),lies2=!0,x.dir=-side2,x.loop(x.
pick("asleep")),await until2(x,()=>wet,4e4),await x.fall(0,-620),x.pack.loves?.includes("rain")&&!x.pack.pranks?.chase){await x.act("done"),await x.act("party",{rate:1.1}),face3(x,
p.x),await x.act("thanks"),done2=!0;return}if(tough(x)){s.sound("fire",{x:x.x});for(let i=0;i<26;i++)s.wait(i*60).then(()=>steam(s,x.x+rnd3(-1,1)*x.half,x.y-rnd3(.3,1)*x.high));done2=
!0,x.loop(x.pick("scared")),await x.wait(1600),face3(x,p.x),await x.act("failed");return}for(let i=0,d2=-side2;i<2;i++,d2=-d2){let[c,e]=x.range();await x.stride(d2>0?Math.min(e,x.x+
190*u):Math.max(c,x.x-190*u),runs(x))}await x.walk(x.room()),face3(x,p.x),await x.act("snubbed"in x.pack.states?"snubbed":"failed"),done2=!0},6e4);rest.forEach(g=>g.do(async x=>{await come(
x,s,clamp3(sits.get(x),...x.range()),"run"),face3(x,x0),x.loop(x.idle())})),await s.walk(near6<0?a:b,"run"),await s.duck(),await s.wait(600);let own3=pail(p),it=own3?null:held(s,PAIL,
p,.5),tip=(a2,full)=>p.loop(p.pack.moves.carry.id,{item:p.item=pail(p,a2,full),rate:.01});p.item=own3||null,await s._(until2(p,()=>lies2||!bad.here,8e3)),await s.rise();let at4=clamp3(
x0+(p.x<x0?-1:1)*(own3?wide(q)+Math.abs(holds(p)[0]-p.x)+10*u:q.half+p.half+8*u),a,b),d=Math.sign(x0-at4)||1,close=clamp3(at4-d*40*u,a,b);if(await(own3?s._(p.stride(close,p.pack.moves.
carry)):s.walk(close)),await s._(p.stride(at4,own3?{...p.pack.moves.carry,rate:.5}:p.pack.moves.sneak||{...p.pack.moves.walk,rate:.6})),p.dir=d,own3?tip(0,!0):p.loop(p.idle()),await s.
wait(900),own3){s.sound("creak",{x:p.x,loud:.5});for(let a2 of[-.3,-.6,-.8])tip(a2,!0),await s.wait(110);await s.wait(260),s.sound("whoosh",{x:p.x});for(let a2 of[-.2,.5])tip(a2,!0),
await s.wait(50);tip(1.2,!0)}else it.dy=z=>z.high*.9+it.h*.4,await s.carry(260,t=>{it.tilt=d*1.9*ease(t)});let[hx,hy]=own3?holds(p):[p.x+d*p.reach*.9,p.y-p.high],[bx,by]=own3?[hx+d*
7*p.cell,hy+6*p.cell]:[hx,hy],over6=own3?Math.min(-10*u,s.ground.y-q.high-14*u-by):0;for(let i=0;i<60;i++)s.bit(bx+rnd3(-3,3)*u,by,{color:one(["#6cc4ec","#c8ecff","#4a8fe0"]),size:rnd3(
2,4)*u,delay:i*5,ms:460,to:[...own3?[[(q.x-bx)*rnd3(.45,.6),over6+rnd3(-4,9)*u,1]]:[],[q.x-bx+rnd3(-16,16)*u,s.ground.y-by-rnd3(0,24)*u,.8]]});own3&&s.wait(130).then(()=>tip(1.9,!1)),
s.shot([p,q],!own3&&it),await s.wait(330),wet=!0,s.sound("splash",{x:q.x,loud:1}),splash(s,q.x,s.ground.y-q.high*.5,44,60),s.every(140,()=>{!done2&&!q.gone&&s.bit(q.x+rnd3(-1,1)*q.
half,q.y-rnd3(.2,.9)*q.high,{color:"#8fd4f5",size:2*u,ms:480,to:[[0,26*u,0]]})});for(let g of rest)g.do(x=>x.act("tickle").then(()=>x.loop(x.pick("party"))));await s.wait(500);let left=null;
if(s.endShot(),own3){for(let a2 of[1.2,.5,0])tip(a2,!1),await s.wait(70);let empty=p.item;p.item=null,await s.play(p.pick("give"),{item:empty,dir:d,had:!0,steady:!0}),left=s.prop(PAIL,
p.x+d*p.lays,s.ground.y)}else await s.carry(240,t=>it.tilt=d*1.9*(1-ease(t))),it.dy=null;p.loop(p.pick("party")),await s.wait(own3?1500:2600),own3?await left.down(260):it.away(),s.
burst(p.x+d*(own3?p.lays:p.reach*.75),own3?s.ground.y-6*u:p.y-p.high*.4,["#ffffff","#cfc8d4"],8,24*u,3*u),await s._(victim),T.even(q);for(let x of[p,...rest.map(g=>g.pet)])s.world.
count(x,"revenge")}},hide:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,{x0,x1}=s.ground,[a,b]=p.range(),left=p.x-a<b-p.x,d=left?1:-1,need=Math.max(...l.map(g=>g.
pet.half*2))+26*u,n=Math.min(l.length,Math.max(1,Math.floor((x1-x0-p.half*4)/need))),hiders=s.mixed("hiders",l).slice(0,n),step=(x1-x0-p.half*3)/n,winter=s.world.settings.season&&[
11,0,1].includes(new Date().getMonth()),spots2=hiders.map((g,i)=>(left?x0+p.half*3:x1-p.half*3)+d*step*(i+.5));await s.walk(left?a:b,"run"),p.dir=-d,p.loop(p.pick("quiet"));let kinds=s.
mixed("hiding places",[BUSH,CRATE,winter?SNOWY:BUSH,BUSH,CRATE]),bare2=g=>has4(g.pet,"hide"),props=hiders.map((g,i)=>bare2(g)?null:stand(s,kinds[i%kinds.length],spots2[i],STANDS));
await put(s,props.filter(Boolean));let found=new Set,hidden=new Set;hiders.forEach((g,i)=>g.do(async x=>{await x.wait(i*200),await come(x,s,spots2[i],"run"),x.dir=-d;let bush=props[i];
if(bare2(g)){for(hidden.add(g),await until2(x,()=>p.dir===d,6e4);!found.has(g);)await Promise.race([x.act("hide",{rate:.6}),until2(x,()=>found.has(g),2e4)]);return}await vault(s,x,
spots2[i],bush,!0),x.dir=-d,x.loop(x.pick("quiet")),await x.over(260,t=>x.sink=.85*t),hidden.add(g),await until2(x,()=>found.has(g),6e4),await x.over(160,t=>x.sink=.85*(1-t)),x.sink=
0,await vault(s,x,spots2[i],bush,!1),await x.act("tickle",{rate:1.2}),x.loop(x.idle())},7e4)),s.each(l.filter(g=>!hiders.includes(g)),x=>(face3(x,p.x),x.loop(x.pick("quiet"))));for(let i=1;i<=
10||i<=30&&hiders.some(g=>g.here&&!hidden.has(g));i++)p.say(String(i),null,690),s.world.sounds.effect("tick",{x:p.x,pitch:.8+Math.min(i,10)*.06}),await s.wait(700);p.dir=d,l.length<
3&&await s._(p.act("meet",{rate:1.3}));let best=null;for(let[i,g]of hiders.entries()){if(!g.here)continue;let beside4=clamp3(spots2[i]-d*(g.pet.half+p.half*.7),a,b);if(await s.walk(
beside4,n>2&&!i?"run":"walk"),p.dir=d,p.loop(p.pick("thinking")),s.sound("giggle",{by:g.pet,loud:.5}),await s.wait(n>2?700:1100),bare2(g)){best?.here||(best=g),await s.jump(s.ground,
clamp3(spots2[i]+d*(g.pet.half+p.half),a,b),{high:g.pet.high+14*u});continue}found.add(g),s.shot([p,g.pet],props[i]),s.sound("tada"),props[i].el.animate([0,2,-2,2,0].map(k=>({marginLeft:k*
u+"px"})),{duration:200}),await s._(p.act(has4(p,"shout")?"shout":"meet",{rate:1.5})),s.endShot(),s.world.count(p,"found")}if(await put(s,props.filter(Boolean),!1),!best?.here)for(let g of hiders)
found.add(g);if(best?.here){for(let k of[-d,d,-d])p.dir=k,p.loop(p.pick("thinking")),await s.wait(700);for(let g of hiders)found.add(g);await s.wait(900),s.burst(best.pet.x,best.pet.
y-best.pet.high,NOTES2,20,70*u,2*u),s.sound("tada",{x:best.pet.x}),s.each(l,(x,g)=>x.act(g===best?"party":"tickle")),s.world.count(best.pet,"hidden"),await s._(p.act("failed",{rate:1.2}))}else
s.each(l,x=>x.act("party")),await s._(p.act("done"))}},goal:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,tell2=teller(s,l),all2=everyone(s,l),{x0,x1,y}=s.ground,
mid=(x0+x1)/2,right=p.x<mid,d=right?1:-1,keeper=s.pickOne("keeper",l).pet,line3=(right?x1:x0)-d*(30*u+keeper.half),team=all2.filter(q=>q!==keeper),most2=Math.max(...team.map(q=>q.half)),
queue=team.reduce((n,q)=>n+q.half*1.8,0),free=x1-x0-60*u-keeper.half*2-most2*2.2-26*u,spot2=line3-d*clamp3(free-queue,90*u,240*u),k=Math.min(1,Math.max(.4,(free-Math.abs(line3-spot2))/
queue)),places3=new Map,at4=spot2-d*(most2*2.2+26*u);for(let q of team)places3.set(q,at4-d*q.half*.9*k),at4-=d*q.half*1.8*k;let net={...GOAL};right?net.px=GOAL.px.map((_,i)=>GOAL.px[i]):
net.px=GOAL.px.map((_,i)=>GOAL.px[Math.floor(i/26)*26+25-i%26]);let goal=stand(s,net,(right?x1:x0)-d*15*u,"pxm-back"),ready=tell2(keeper,async x=>{await come(x,s,line3),x.dir=-d,x.
loop(x.idle())});await put(s,[goal]),await s.all(team.map(q=>tell2(q,async x=>{await come(x,s,clamp3(places3.get(x),...x.range())),x.dir=d,x.loop(x.idle())}))),await s._(ready);let ball2=s.
prop({w:N2,h:N2,px:BALL},spot2,y,"pxm-front");ball2.up(),ball2.el.style.transformOrigin="50% 50%";let watch2=ball2.where,kid=s.little({x:s.inside((line3+spot2)/2),watch:watch2});kid.
rise();let bird=referee(s,watch2,team.slice(0,3)),cheat=cheater(team.slice(0,3),s);bird&&await bird.come((right?x1:x0)-d*15*u,y-net.h*u);let goals=0,plugged=!1;for(let q of team.slice(
0,3)){if(q!==p&&!l.find(g=>g.pet===q)?.here)continue;if(ball2.at(spot2,y),q===cheat&&bird){let near6=line3-d*(keeper.half+44*u);await tell2(q,async x=>{await x.walk(spot2-d*x.half*
.8);let a=x.x,to2=near6-d*x.half*.8,need=m2=>Math.abs(to2-a)/u/(m2.speed*x.pack.fps(m2.id)*2.4),{sneak:sneak2,walk}=x.pack.moves,m=sneak2&&need(sneak2)<3?sneak2:walk,over6=!1;s.steps.
add(()=>{if(x.x===a&&ball2.near===void 0)return!0;let b=clamp3(x.x+d*x.half*.8,...right?[spot2,near6]:[near6,spot2]);return ball2.near=b,ball2.at(b,y,0,(b-spot2)/(6*u)),!over6&&kid.
alive&&Math.abs(b-kid.x)<20*u&&(over6=!0,kid.hop(34)),!ball2.stop}),await x.stride(to2,{...m,rate:Math.max(m.rate||1,need(m))}),x.loop(x.pick("quiet"))}),ball2.stop=!0;let red=await bird.
foul(q,tell2);if(s.carry(500,t=>ball2.at(lerp(near6,spot2,t),y-20*u*hill(t),0,-8*t)),red){tell2(q,async x=>{await x.walk(clamp3(mid-d*9999,...x.range())),x.dir=d,x.loop(sulks(x))}),
await s.wait(700);continue}await tell2(q,x=>x.walk(clamp3(places3.get(x),...x.range())))}let plug=!plugged&&keeper.pack.plugs&&s.rare("plug"),save=plug||s.luck("save")<.42,high=rnd3(
4,26)*u,into=(right?x1:x0)-d*12*u,hands=line3-d*keeper.half*.6;if(await tell2(q,async x=>{await x.walk(clamp3(spot2-d*(x.half+26*u),...x.range())),x.dir=d,x.loop(x.idle()),await x.
wait(400),await x.stride(spot2-d*x.half*.95,x.pack.moves.run||x.pack.moves.walk)}),plug){plugged=!0;let{id,x:far3,y:up,hits,out:out2}=keeper.pack.plugs,c=keeper.cell,f=n=>s._(until2(
keeper,()=>keeper.player.id!==id||keeper.player.f>=n,6e3)),mouth2=()=>[keeper.x-d*far3*c,y-up*c+(ball2.h||0)/2];tell2(keeper,async x=>{x.dir=-d,await x.play(id),x.loop(x.idle())}),
await s._(until2(keeper,()=>keeper.player.id===id,3e3)),await f(hits-10),tell2(q,x=>x.act("kick",{rate:1.6})),await s.carry(330,t=>{let[a2,b2]=mouth2();ball2.at(lerp(spot2,a2,t),lerp(
y,b2,t)-14*u*hill(t))}),s.world.sounds.effect("thump",{x:keeper.x,loud:.6}),s.burst(...mouth2(),["#ffffff","#ffd45e"],8,24*u,2*u);let stuck=!0;s.steps.add(()=>stuck&&(ball2.at(...mouth2()),
!0)),await f(out2),stuck=!1,s.world.sounds.effect("boing",{x:keeper.x,loud:.8});let[a,b]=mouth2();await s.carry(800,t=>ball2.at(lerp(a,spot2,t),lerp(b,y,t*t)-40*u*hill(t),0,-d*12*t)),
tell2(q,x=>x.act("failed",{rate:1.6})),s.world.count(keeper,"saves"),await s.wait(900),tell2(q,async x=>{await x.walk(clamp3(places3.get(x),...x.range())),x.dir=d,x.loop(x.idle())});
continue}tell2(q,x=>x.act("kick",{rate:1.6})),tell2(keeper,async x=>{await x.wait(120),save||s.luck("leaps")<.5?await x.jump(s.ground,x.x-d*4*u,{high:24*u}):await x.act("scared",{rate:1.6}),
x.dir=-d,x.loop(x.idle())});let to=save?hands:into;await s.carry(430,t=>ball2.at(lerp(spot2,to,t),y-high*t-16*u*hill(t))),save?(s.burst(hands,y-high,["#ffffff","#ffd45e"],8,24*u,2*
u),s.sound("groan",{x:mid}),tell2(q,x=>x.act("failed",{rate:1.6})),await s.carry(700,t=>ball2.at(lerp(hands,spot2+d*40*u,t),y-high*(1-t)-50*u*Math.abs(Math.sin(t*7))*(1-t))),s.world.
count(keeper,"saves")):(goals++,s.sound("crowd",{x:mid}),s.bit(mid,y-96*u,{text:"GOAL!",color:"#ffd45e",size:30,ms:1300,to:[[0,-10,1],[0,-22,0]]}),s.burst(q.x,q.y-q.high,NOTES2,16,
60*u,2*u),tell2(q,x=>x.act("party",{rate:1.2})),await s.carry(420,t=>ball2.at(into,y-high*(1-t)*(1-t))),s.world.count(q,"goals"),s.shot([q,keeper],goal,ball2)),await s.wait(900),s.
endShot(),tell2(q,async x=>{await x.walk(clamp3(places3.get(x),...x.range())),x.dir=d,x.loop(x.idle())})}ball2.down();let won2=goals*2>=Math.min(3,team.length);kid.alive&&kid.hop(),
await s.all(all2.map(q=>tell2(q,x=>x.act(q===keeper!==won2?"party":"failed")))),await s.all([put(s,[goal],!1),bird?.leave()])}},copy:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{
let p=s.pet;await s.gather(l);let mid=(s.ground.x0+s.ground.x1)/2,same2=async(state,o,stay)=>{let rest=l.map((g,i)=>g.do(async x=>{await x.wait(260+i*170),x.dir=p.dir,await x.act(has4(
x,state)?state:"failed",o),!stay&&(x.dir=p.dir,x.loop(x.idle()))}));await s._(p.act(state,o)),stay||p.loop(p.idle()),await s.all(rest)};p.dir=p.x<mid?1:-1,await same2("hello",{rate:1.3}),
p.dir=-p.dir,p.loop(p.idle()),await s.wait(500),await same2("kick",{rate:1.2}),s.each(l,x=>(x.dir=-x.dir,x.loop(x.idle())),260),p.dir=-p.dir,p.loop(p.pick("thinking")),await s.wait(
1700),await same2("tickle",{rate:1.2}),s.wait(900+l.length*170).then(()=>s.shot([p])),await same2(has4(p,"faint")?"faint":"failed",{rate:1.1},!0),s.endShot(),has4(p,"revive")&&await s.
_(p.act("revive",{rate:1.4})),await s._(p.act("done")),await s.all(l.map(g=>g.do(x=>x.act(has4(x,"revive")?"revive":"tap"))))}},band:{lead:p=>has4(p,"music"),several:!0,whole:!0,mood:2,
play:async(s,l,{early=s.rare("early")}={})=>{let p=s.pet,u=s.u,tell2=teller(s,l),all2=everyone(s,l),singer=all2.find(q=>has4(q,"mic"))||all2.find(q=>sings(q.pack.sounds?.plays)),others2=s.
mixed("who plays",all2).filter(q=>q!==singer),tuning=Promise.resolve(s.world.sounds.jam?.(all2));s.risks.push(()=>tuning.then(m=>m?.stop())),await s.gather(l),s.star=singer;let{spots:spots2,
dirs}=lineUp(all2,singer,s.ground,u),wait=q=>{q.dir=dirs.get(q),q.loop(q.pick(has4(q,"ready")?"ready":"quiet"))},ready=s.all(all2.map(q=>tell2(q,async x=>(await come(x,s,clamp3(spots2.
get(x),...x.range()),"walk"),wait(x)))));s.shade(.45);let music=await s._(tuning);await ready,singer&&has4(singer,"mic")?await tell2(singer,async x=>(await x.act("mic"),wait(x))):await s.
wait(900);let BAR2=8*1e3/4,playing=new Map,t0=now()+50,at4=q=>q.player.id===playing.get(q),bar=async(n,q)=>{await s.wait(Math.max(0,t0+n*BAR2-90-now())),music?.join(q),await s.wait(
Math.max(0,t0+n*BAR2-now()));let id=q.pick(has4(q,"music")?"music":"party");return playing.set(q,id),tell2(q,x=>x.loop(id))};music?.again(),s.every(380,()=>{for(let q of playing.keys())
at4(q)&&Math.random()<.7&&note(s,q)}),s.every(120,()=>{for(let q of playing.keys())at4(q)?music?.join(q):music?.rest(q)});for(let i=0;i<others2.length;i++)await bar(i,others2[i]),early&&
singer&&has4(singer,"early")&&i===Math.min(1,others2.length-1)&&tell2(singer,async x=>(await x.act("early"),wait(x)));let sung2=Math.ceil((others2.length+(early?1:0))/4)*4;early&&sung2<
8&&(sung2=8),singer&&await bar(sung2,singer),s.shot([singer||p]),s.every(520,()=>s.burst(one(all2).x+rnd3(-30,30)*u,s.ground.y-rnd3(60,110)*u,NOTES2,10,40*u,2*u)),await s.wait(t0+(sung2+
4)*BAR2-now()),playing.clear(),s.endShot();for(let q of others2)tell2(q,wait);let drop2=singer&&tell2(singer,x=>x.act(has4(x,"micdrop")?"micdrop":"done"),7e3);music?.stop(),await s.
wait(singer?3e3:400),s.sound("tada"),s.shade(0);for(let q of all2)s.world.count(q,"band");await s.all(all2.map(q=>q===singer?drop2:tell2(q,x=>x.act("done"),7e3)))}},listen:{lead:p=>has4(
p,"nod"),with:q=>has4(q,"nod"),several:!0,mood:1,play:async(s,l)=>{let w=s.world,all2=everyone(s,l),tell2=teller(s,l),real=!!w.hears,width=all2.reduce((n,q)=>n+q.half*3,0),floor2=w.
together.stage(s.pet,width),{spots:spots2,dirs,gear}=places(all2,floor2,s.u,others(w,all2,floor2.key));await s.all(all2.map(q=>tell2(q,async x=>{let to=clamp3(spots2.get(x),...x.range(
floor2));x.key!==floor2.key?await x.jump(floor2,to):Math.abs(to-x.x)>3&&await x.walk(to),x.dir=dirs.get(x),nod(x)})));let quiet=0,on2=()=>(!real||w.hears?quiet=0:quiet||=now(),!quiet||
now()-quiet<800),start=Math.ceil((now()+300)/BAR)*BAR,step=gear.size>5?BAR/2:BAR,end=start+(gear.size+1)*step+(real?rnd3(8,14)*1e3:5*BAR);await s.wait(start-now());let music=!real&&
s.asked&&s.music("groove",{loop:!0});for(s.every(BAR/2,()=>{for(let q of all2)!has4(q,"listen")&&!q.gone&&q.player.id===q.pick("nod")&&note(s,q)}),s.wait(start+(gear.size+1)*step+1200-
now()).then(()=>now()<end&&s.shot([s.pet])),await s.all(s.mixed("gear",[...gear]).map((q,i)=>tell2(q,async x=>(await listen2(x,start+(i+1)*step,end,on2),nod(x)),end-start+9e3)));on2()&&
now()<end;)await s.wait(200);s.endShot(),music?.stop?.(),await s.wait(BAR/4)}},carol:{lead:()=>!0,several:!0,whole:!0,mood:2,play:async(s,l)=>{let all2=everyone(s,l),tell2=teller(s,
l),u=s.u,singing=new Map;await s.gather(l);let mid=(Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2;s.shade(.45),s.every(110,()=>{let{x,y:top2}=s.above(),y=Math.max(
s.ground.y,s.world.screen(x,s.ground.y-1).y1)-top2;s.bit(x,top2,{color:one(["#ffffff","#dbe8f4","#f3f6ff"]),size:one([1,2,2,3])*u,ms:rnd3(4200,6800),to:[[rnd3(-20,20)*u,y*.5,.9],[rnd3(
-30,30)*u,y,.7]]})});for(let q of all2)tell2(q,x=>{Math.abs(mid-x.x)>4&&face3(x,mid),x.loop(x.pick("quiet"))});await s.wait(1100);let song=carolFor(all2.map(q=>q.pack.id),heights(all2)),
music=Promise.resolve(s.world.sounds.sing?.(all2));s.risks.push(()=>music.then(m=>m?.stop())),await s._(music);let t0=now(),line3=-1;for(s.every(230,()=>{for(let[q,on2]of singing)on2&&
Math.random()<.28&&note(s,q)});now()-t0<song.length*1e3;){let t=(now()-t0)/1e3,i=song.words.findLastIndex(w=>w[0]<=t);i>line3&&(line3=i,s.say(song.words[i][1],1e3*((song.words[i+1]?.[0]??
song.length)-song.words[i][0])-150)),t>1&&!s.key&&s.shot([s.pet]);for(let q of all2){let on2=(song.parts[q.pack.id]||[]).some(([at4,d])=>t>=at4&&t<at4+d);singing.get(q)!==on2&&(singing.
set(q,on2),tell2(q,x=>x.loop(x.pick(on2?has4(x,"sing")?"sing":"music":"quiet"))))}await s.wait(50)}singing.clear(),s.endShot(),await s.wait(500),s.shade(0);for(let q of all2)s.burst(
q.x,q.y-q.high,NOTES2,14,50*u,2*u),s.world.count(q,"carol");await s.all(all2.map(q=>tell2(q,x=>x.act("party",{rate:1.3}),7e3)))}},story:{lead:p=>!!p.pack.pranks?.story&&!!p.pack.anims.
campfire&&!p.world?.spots?.of(p).on,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,{x1,y}=s.ground;await s.walk(Math.min(p.x,x1-p.half-56*u),"run"),await s.gather(l,52*u,-22*
u),p.dir=1;let watch2=g=>g.do(x2=>(face3(x2,p.x),x2.loop(x2.pick("quiet"))));l.forEach(watch2),s.shade(.62);let dim=s.glow(p.x+8*u,y);await s.play("marshmallow",{rate:1.8}),p.loop(
p.pick(has4(p,"tale")?"tale":"asleep"));let shape2=outline(p.pack,p.pick("party"),8,p.pack.dress(p.wears,p.colour)),left=(p.x-p.view.x0)/u,max2=Math.max(1.2,Math.min(3,(y-p.view.y0-
10)/(shape2.h*u))),lean2=clamp3(shape2.foot*max2-left,0,24),area=room(shape2,max2,lean2+SWAY),wall2={...area,px:cast(shape2,area,{size:1})},dark2=s.prop(wall2,p.x,y,"pxm-back"),big=1,
open=0,x=p.x,drawn6=0,st=dark2.el.style;s.tick(t=>{if(dark2.at(x,y),t-drawn6<66)return!0;drawn6=t;let k=(big-1)/Math.max(.1,max2-1);return paint(dark2.el,area.w,area.h,cast(shape2,
area,{size:big,lean:k*(lean2+SWAY*Math.sin(t/620)),open})),!0}),st.opacity=0,st.transition="opacity .8s",dark2.el.offsetWidth,st.opacity=.88;for(let[k,g]of[[.35,null],[.7,s.pickOne(
"scared",l)],[1,s.pickOne("scared",l)]]){let from2=big,to=1+(max2-1)*k;g?.do(async x2=>{await x2.act("scared",{rate:1.2}),x2.loop(x2.pick("quiet"))}),await s.carry(1500,t=>big=lerp(
from2,to,ease(t))),await s.wait(500)}s.sound("sting",{x:p.x,loud:.9}),await s.carry(260,t=>open=lerp(.4,1,t)),s.each(l,x2=>x2.loop(x2.pick("scared")),260),s.wait(500).then(()=>s.shot(
[p],dark2)),await s.wait(1100),s.says({x:p.x+lean2/2*u,y:y-33*max2*u},"BOO!",1300),s.wait(700).then(()=>s.endShot());let brave2=l.find(g=>has4(g.pet,"unmoved"))||l.reduce((m,g)=>size(
g.pet)>size(m.pet)?g:m),rest=l.filter(g=>g!==brave2);brave2.do(x2=>(face3(x2,p.x),x2.loop(x2.pick(has4(x2,"unmoved")?"unmoved":"scared"))));let pile=rest.map((g,i)=>g.do(async x2=>{
await x2.fall(0,-rnd3(420,560));let q=brave2.pet,top2=q.y-back(q);!i&&!tough(x2)?(await hop(x2,q.x,top2,40*u,480),x2.loop(x2.pick("scared")),await x2.wait(2600),await x2.fall(-(q.dir||
1)*130,-220),await x2.walk(x2.room())):(await x2.jump(s.ground,clamp3(q.x+(i%2?1:-1)*(q.half+x2.half)*.62,...x2.range()),{high:50*u}),face3(x2,p.x),x2.loop(x2.pick("scared")),await x2.
wait(2e3),await x2.walk(x2.room()))},14e3));await s.wait(1600);let from=big,there=s.inside(p.x-(p.half+14*u));s.shade(.25),dim(),await s.carry(700,t=>{let k=ease(t);big=lerp(from,.4,
k),x=lerp(p.x,there,k),open=Math.max(0,1-3*t)});let kid=s.little({x:there,watch:()=>p.x});kid.rise().then(()=>kid.alive&&kid.set("happy")),dark2.away(400),await s._(p.act("tickle")),
s.shade(0),await s.all(pile);for(let x2 of everyone(s,l))s.world.count(x2,"story");await s.all(l.map(g=>g.do(x2=>x2.act("tickle",{rate:1.3}))))}},photo:{lead:anybody,several:!0,whole:!0,
mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell2=teller(s,l),all2=everyone(s,l),[a,b]=p.range(),d=p.x-a<b-p.x?-1:1;await s.gather(l,0,d*30*u);let own3=p.x,x=clamp3(d<0?Math.min(...all2.
map(q=>q.x-q.half))-34*u:Math.max(...all2.map(q=>q.x+q.half))+34*u,s.ground.x0+10*u,s.ground.x1-10*u),cam={...CAMERA};d<0&&(cam.px=CAMERA.px.map((_,i)=>CAMERA.px[Math.floor(i/15)*15+
14-i%15]));let box=stand(s,cam,x,`${STANDS} pxm-snap`);await put(s,[box]),await s.walk(clamp3(x-d*(p.half+8*u),a,b),"run"),p.dir=d,await s._(p.act("take",{rate:1.3,item:p.pack.hands&&
lend(p.pack,"nothing")})),s.each(l,z=>(z.dir=d,z.loop(z.pick("party")))),s.every(500,()=>s.bit(x,box.y-23*u,{color:"#ff5f6d",size:3*u,ms:240,to:[[0,0,1]]})),await s.walk(own3,"run"),
p.dir=d,p.loop(p.pick("party"));let away3=l.length>1&&s.luck("away")<.6?s.pickOne("who looks away",l):null;away3?.do(z=>(z.dir=-d,z.loop(z.pick("moment")))),s.shot([p]),await s.wait(
1500),s.endShot(),flash(s,x-d*2*u,box.y-16*u);let shot=picture3(s,all2);shot.el.style.opacity=0,await s.wait(110),await s.wait(500);for(let q of all2)tell2(q,z=>z.loop(z.idle()));let W6=shot.
w*shot.k,H7=shot.h*shot.k,v=s.screen,mid=(Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2,cx=clamp3(mid,v.x0+W6/2+8,Math.max(v.x0+W6/2+8,v.x1-W6/2-8)),cy=Math.max(v.
y0+H7/2+W6*.026+16,s.ground.y-Math.max(...all2.map(q=>q.high))-H7/2-26*u),at4=(px,py,z,turn2)=>{shot.el.style.transform=`translate(${crisp(px-W6/2)}px,${crisp(py-H7/2)}px) rotate(${turn2}\
deg) scale(${z})`};at4(x,box.y-18*u,.08,-14),shot.el.style.opacity=1,await s.carry(760,t=>at4(lerp(x,cx,ease(t)),lerp(box.y-18*u,cy,ease(t)),.08+.92*ease(t),-14+11*t)),s.burst(cx,cy,
NOTES2,18,W6*.5,2*u),await s.wait(3400);let laugh=s.all(all2.map(q=>tell2(q,z=>z.act(z===away3?.pet?"failed":"tickle"),7e3)));await s.wait(1500),await s.carry(520,t=>{at4(cx,cy-20*
u*ease(t),1-.2*t,-3),shot.el.style.opacity=1-t}),await laugh,await put(s,[box],!1);for(let q of all2)s.world.count(q,"photo")}},yawn:{lead:p=>!!p.pack.anims.yawn,several:!0,mood:1,
play:async(s,l)=>{let p=s.pet,line3=[...l].sort((a,b)=>Math.abs(a.pet.x-p.x)-Math.abs(b.pet.x-p.x)),yawn=x=>x.play(x.pack.anims.yawn?"yawn":x.pick("moment"),{rate:1.1}),dawn=!1;line3.
forEach((g,i)=>g.do(async x=>{x.loop(x.idle()),await x.wait(1500+i*1300),await yawn(x),x.loop(x.pick("asleep")),await until2(x,()=>dawn,4e4),await x.wait(i*250),await x.act("waking",
{rate:1.2})},1)),await s._(yawn(p)),p.loop(p.idle()),await s.wait(1500+line3.length*1300+900);let kids=[...s.world.littles].filter(k=>k.pet===p||l.some(g=>g.pet===k.pet)).slice(0,4);
for(let i=0;i<4;i++)kids[i]&&s.sound("yawn",{by:kids[i].pet,x:kids[i].x,loud:.35,pitch:1.9+i*.12}),await s.wait(325);for(let g of[line3[0],line3.at(-1)])face3(p,g.pet.x),p.loop(p.pick(
"thinking")),await s.wait(1e3);s.shot([p]),await s._(yawn(p)),s.endShot(),p.loop(p.pick("asleep")),await s.wait(6e3),dawn=!0,await s._(p.act("waking",{rate:1.2})),await s.wait(line3.
length*250+600)}},share:{lead:anybody,not:"rivals",mood:4,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let sour=s.world.together.mood(p,q)<-2,d=q.x>p.x?1:-1,
all2=p.pack.foods.filter(f=>onShow("foods",f,p.own)),foods=all2.filter(f=>!WHOLE.includes(f.id)),food=s.pickOne("food",foods.length?foods:all2),thing=p.pack.thing(food.id);g.do(async x=>{
x.key!==p.key&&await x.jump(p.ground,x.x),sour?(x.dir=d,await x.act(has4(x,"snubbed")?"snubbed":"failed"),x.dir=d):face3(x,p.x),x.loop(x.idle())}),await s.walk(p.nearer<0?p.range()[0]:
p.range()[1],"run"),await s.duck(),await s.wait(500);let it=held(s,thing,p,.42);await s.rise();let side2=p.x<q.x?-1:1,w=Math.ceil(thing.w/2),off=(w/2+3)*u,mid=clamp3(q.x+side2*(q.apart(
"gift")+off),s.ground.x0,s.ground.x1);await s.walk(clamp3(mid+side2*(p.apart("gift")+off),...p.range())),face3(p,q.x),p.loop(p.idle()),await toss(s,it,[p.x+p.dir*p.reach*.75,p.y-p.
high*.3],[mid,s.ground.y],360,12),await s._(g.do(async x=>{face3(x,p.x),await x.act(sour?"thinking":"tap",{rate:1.3}),x.loop(x.idle())})),it.el.remove();let halves=[0,1].map(k=>{let picture5=pic(
w,thing.h,(x,y)=>thing.px[y*thing.w+x+k*(thing.w-w)]);return{pet:k===(side2>0?1:0)?p:q,picture:picture5,x:mid+(k?off:-off),prop:s.prop(picture5,mid+(k?1:-1)*(w/2)*u,s.ground.y,"pxm\
-front")}});await s.carry(300,t=>halves.forEach((h,k)=>h.prop.at(mid+(k?1:-1)*(w/2+3*t)*u,s.ground.y-8*u*hill(t)))),s.shot([p,q],halves.map(h=>h.prop)),await s.all(halves.map(h=>h.
pet===p?s._(bite(s,p,h)):g.do(x=>bite(s,x,h))));for(let x of[p,q])s.world.count(x,"shared")}},sit:{lead:anybody,mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;
let side2=p.x<q.x?-1:1;q.key!==p.key&&await s.jump(q.ground),g.do(x=>(face3(x,p.x),x.loop(x.idle()))),await s.walk(clamp3(q.x+side2*(q.half+p.half)*.86,...p.range())),face3(p,q.x),
await s._(p.act("meet")),await s._(g.do(x=>x.act("tap")));let d=p.x<(s.ground.x0+s.ground.x1)/2?1:-1;g.do(x=>(x.dir=d,x.loop(x.pick("quiet")))),p.dir=d,p.loop(p.pick("quiet")),s.shot(
[p,q]),s.every(1500,()=>s.bit((p.x+q.x)/2+rnd3(-8,8)*s.u,p.y-Math.max(p.high,q.high)-2*s.u,{text:"♥",color:"#ff7f9f",size:10+4*s.u,ms:1500,to:[[rnd3(-6,6)*s.u,-14*s.u,1],[rnd3(-10,
10)*s.u,-30*s.u,0]]})),await s.wait(rnd3(7e3,11e3))}},huff:{lead:anybody,mood:0,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let side2=p.x<q.x?-1:1,music;s.world.together.
tie(p.id,q.id)==="rivals"&&(s.mute([p,q]),music=s.music("showdown",{loop:!0})),q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x))),g.do(x=>x.loop(x.idle())),await s.walk(clamp3(
q.x+side2*(q.half+p.half)*1.25,...p.range())),face3(p,q.x),p.loop(p.pick("scared")),g.do(x=>(face3(x,p.x),x.loop(x.pick("scared")))),await s.wait(900),p.dir=side2,p.loop(p.idle()),
g.do(x=>(x.dir=-side2,x.loop(x.idle()))),s.shot([p,q]),await s.wait(1100);let sulk4=x=>x.act(has4(x,"snubbed")?"snubbed":"waiting",{rate:1.2});await s.all([s._(sulk4(p)),g.do(sulk4)]),
music?.stop(),s.endShot(),g.do(x=>x.walk(x.x-side2*rnd3(50,110)*s.u)),await s.walk(p.x+side2*rnd3(60,130)*s.u)}}};function picture3(s,all2){let u=s.u,edge3=4,x0=Math.min(...all2.map(
p=>p.x-p.half))-10*u,x1=Math.max(...all2.map(p=>p.x+p.half))+10*u,y1=s.ground.y,v=s.screen,w=Math.round((x1-x0)/u),tall=Math.round(Math.max(...all2.map(p=>p.high))/u)+16,W6=w+edge3*
2,H7=tall+8+edge3+12,c=document.createElement("canvas"),k=Math.max(1,Math.min(u*.8,(v.x1-v.x0)*.6/W6,(y1-v.y0)*.55/H7));c.className="pxm-extra pxm-front",c.width=W6,c.height=H7;let g=c.
getContext("2d");g.imageSmoothingEnabled=!1;let fill2=(col,...r)=>{g.fillStyle=col,g.fillRect(...r)};fill2("#fffdf4",0,0,W6,H7),["#5b6fb8","#8a86cf","#c99bc4","#f2b8a0"].forEach((col,i)=>fill2(
col,edge3,edge3+Math.floor(tall*i/4),w,Math.ceil(tall/4))),fill2("#4f7a55",edge3,edge3+tall,w,8),g.save(),g.beginPath(),g.rect(edge3,edge3,w,tall+8),g.clip();for(let p of all2){let flip=p.
mirrored,P=p.pack,fx=edge3+Math.round((p.x-x0)/u),fy=edge3+tall+3;g.save(),g.translate(fx,fy),g.scale(flip?-1:1,1),g.drawImage(p.canvas,-P.feet.x,-P.feet.y,P.W,P.H),g.restore()}return g.
restore(),s.world.layer.append(c),s.parts.add(c),Object.assign(c.style,{width:W6*k+"px",filter:"drop-shadow(0 4px 10px #0008)",zIndex:6}),{el:c,w:W6,h:H7,k}}var W2=248,H3=118,FLOOR=106,MIDDLE=124,LEFT=48,TOP=FLOOR-82,INK10="#1a1424",WHITE="#ffffff",SKIN2=["#5a3f9e","#8563d6","#b79cf5"],BELLY=["#d9a0b8","#ffd0dc","#fff0f3"],FIN=["#1f8f9\
6","#38c4c0","#8cebdf"],FAR2=["#176a72","#1f8f96","#38c4c0"],NOSE=["#2a1f45","#3d2f63","#7f6cb5"],HORN=["#bf9a6b","#f0dcae","#fffbe8"],TONGUE=["#c9446a","#ff7f9c","#ffb3c1"],TOOTH=[
"#c9c6da",WHITE,WHITE],MOUTH2=["#5e1a30","#7e2439","#7e2439"],EYE=["#cfd0e6",WHITE,WHITE],POLE=["#cbbfa8","#f7efe0",WHITE],STEEL=["#8d96b5","#cfd6e8",WHITE],GOLD2=["#a8661a","#f2b6\
32","#ffe48a"],RED="#d62f3f",smooth=(p,closed,n)=>{let out2=[],L=p.length,at4=i=>closed?p[(i+L)%L]:p[clamp3(i,0,L-1)];for(let i=0;i<(closed?L:L-1);i++){let[a,b,c,d]=[at4(i-1),at4(i),
at4(i+1),at4(i+2)];for(let s=0;s<n;s++){let t=s/n;out2.push(b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)))}}return closed||
out2.push(p[L-1]),out2},Sheet=class{constructor(w,h){this.w=w,this.h=h,this.px=Array(w*h).fill(null),this.to=p=>p}shape(){return{on:new Uint8Array(this.w*this.h),x0:this.w,y0:this.
h,x1:-1,y1:-1}}mark(m,x,y){x<0||y<0||x>=this.w||y>=this.h||(m.on[y*this.w+x]=1,x<m.x0&&(m.x0=x),x>m.x1&&(m.x1=x),y<m.y0&&(m.y0=y),y>m.y1&&(m.y1=y))}poly(points,m=this.shape()){let p=points.
map(this.to),ys=p.map(q=>q[1]);for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<Math.min(this.h,Math.max(...ys)+1);y++){let c=y+.5,cuts=[];for(let i=0,j=p.length-1;i<p.length;j=
i++){let[a,b]=p[i],[e,g]=p[j];b>c!=g>c&&cuts.push(a+(c-b)/(g-b)*(e-a))}cuts.sort((a,b)=>a-b);for(let i=0;i+1<cuts.length;i+=2)for(let x=Math.ceil(cuts[i]-.5);x<cuts[i+1]-.5;x++)this.
mark(m,x,y)}return m}blob(p,m){return this.poly(smooth(p,!0,10),m)}oval(x,y,a,b=a,turn2=0,m){let c=Math.cos(turn2),s=Math.sin(turn2);return this.poly(Array.from({length:32},(_,i)=>{
let q=i/16*Math.PI,u=a*Math.cos(q),v=b*Math.sin(q);return[x+u*c-v*s,y+u*s+v*c]}),m)}tube(p,m=this.shape()){for(let q of smooth(p,!1,12)){let[x,y]=this.to(q),r=q[2];for(let v=Math.floor(
y-r);v<=y+r;v++)for(let u=Math.floor(x-r);u<=x+r;u++)(u+.5-x)**2+(v+.5-y)**2<=r*r&&this.mark(m,u,v)}return m}part(m,[low,mid,high],{deep:deep4=1,flat:flat2=!1}={}){let{w,h,px}=this,
at4=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&m.on[y*w+x];for(let y=Math.max(0,m.y0-1);y<=Math.min(h-1,m.y1+1);y++)for(let x=Math.max(0,m.x0-1);x<=Math.min(w-1,m.x1+1);x++){let i=y*w+x;if(!m.on[i]){
(at4(x+1,y)||at4(x-1,y)||at4(x,y+1)||at4(x,y-1))&&(px[i]=INK10);continue}let shade=!1;for(let k=1;k<=deep4;k++)shade||=!at4(x+k,y+k)||!at4(x,y+k);px[i]=flat2?mid:shade?low:!at4(x-1,
y-1)&&(!at4(x,y-1)||!at4(x-1,y))?high:mid}return m}dot(x,y,c){x=Math.round(x),y=Math.round(y),x>=0&&y>=0&&x<this.w&&y<this.h&&(this.px[y*this.w+x]=c)}box(x,y,w,h,c){let[a,b]=this.to(
[x,y]);for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.dot(Math.round(a)+i,Math.round(b)+j,c)}line(p,c,only2){for(let k=0;k+1<p.length;k++){let[a,b]=this.to(p[k]),[e,g]=this.to(p[k+1]),
n=Math.max(1,Math.ceil(Math.max(Math.abs(a-e),Math.abs(b-g))));for(let i=0;i<=n;i++){let x=Math.round(a+(e-a)*i/n),y=Math.round(b+(g-b)*i/n);(!only2||only2.includes(this.px[y*this.
w+x]))&&this.dot(x,y,c)}}}curve(p,c,only2){this.line(smooth(p,!1,8),c,only2)}swap(m,from,to){for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++){let i=y*this.w+x;m.on[i]&&from.includes(
this.px[i])&&(this.px[i]=to)}}join(x,y,r){this.swap(this.oval(x,y,r),[INK10],SKIN2[1])}foot(x,y,w,h,heel=0){let c=Math.cos(heel),z=Math.sin(heel),at4=([a,b])=>[x+2+(a-x-2)*c-(b-y+3)*
-z,y-3-(a-x-2)*z+(b-y+3)*c];this.part(this.blob([[x-w,y],[x-w+.5,y-h*.7],[x-w*.2,y-h],[x+w*.7,y-h*.8],[x+w,y]].map(at4)),SKIN2);for(let i=0;i<3;i++)this.box(...at4([x-w+1+i*Math.round(
w*.62),y-2]),1,2,WHITE)}spike(x,y,a,w,h){let c=Math.cos(a),s=Math.sin(a);this.part(this.poly([[-1,w/2],[h,0],[-1,-w/2]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c])),FIN)}},mix2=(a,b,t)=>a.
map((p,i)=>p.map((v,k)=>v+(b[i][k]-v)*t)),FOLDED=[[76,51],[83,43],[91,36],[111,41],[111,51],[103,59],[88,61]],RAISED=[[76,51],[82,38],[92,25],[115,13],[120,28],[112,43],[89,58]],LOWERED=[
[76,51],[87,48],[98,50],[120,62],[112,69],[102,70],[90,60]],wing=(s,q,c,arm)=>{let[root,elbow,wrist,...rest]=q,end=rest.pop(),out2=[root,elbow,wrist];rest.forEach((t,i)=>{let n=rest[i+
1]||end,m=[0,1].map(k=>(t[k]+n[k])/2*.7+wrist[k]*.3);for(let j=0;j<7;j++){let v=j/7;out2.push([0,1].map(k=>(1-v)**2*t[k]+2*v*(1-v)*m[k]+v*v*n[k]))}}),s.part(s.poly([...out2,end]),c);
for(let t of rest.slice(1))s.line([wrist,[0,1].map(k=>t[k]+(wrist[k]-t[k])*.08)],c[0],c);s.part(s.tube([[...root,arm?3.4:2],[...elbow,arm?2.5:2],[...wrist,arm?1.9:1.6]]),arm||c),arm&&
s.part(s.tube([[...wrist,1.2],[(wrist[0]+rest[0][0])/2,(wrist[1]+rest[0][1])/2-.3,1],[rest[0][0]-2,rest[0][1],.7]]),arm)},lanceOn=(s,x,y,a=0)=>{let c=Math.cos(a),z=Math.sin(a),at4=(i,side2=0)=>[
x-(i-4)*c-side2*z,y-(i-4)*z+side2*c];s.part(s.poly([at4(0,-1.5),at4(20,-1.5),at4(20,1.5),at4(0,1.5)]),POLE);for(let i=0;i<20;i+=8)s.swap(s.poly([at4(i,-1.5),at4(i+4,-1.5),at4(i+4,1.5),
at4(i,1.5)]),POLE,RED);s.part(s.poly([at4(20,2.9),at4(26.5),at4(20,-2.9)]),STEEL),s.part(s.oval(...at4(7),2.6),GOLD2)},BARK=["#5a3a22","#8a5a34","#b98350"],LEAF=["#2f7a3c","#55b04a",
"#a6e07a"],LOG=104,HELD=[10,38],logOn=(s,x,y)=>{let h=LOG/2-3;s.part(s.tube([[x+18,y-3,2.6],[x+22,y-11,2],[x+28,y-15,1.4]]),BARK),s.part(s.blob([[x+26,y-15],[x+28,y-22],[x+35,y-23],
[x+33,y-16]]),LEAF),s.part(s.blob([[x+28,y-13],[x+35,y-15],[x+40,y-10],[x+33,y-9]]),LEAF),s.part(s.poly([[x-h,y-6],[x+h-2,y-5],[x+h,y],[x+h-2,y+5],[x-h,y+6]]),BARK,{deep:2});for(let[
i,j,n]of[[-38,-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])s.line([[x+i,y+j],[x+i+n,y+j]],BARK[0],BARK);s.part(s.oval(x-h,y,3.6,6.2),["#c99a5c","#ecc88e","#fff0cc"]),
s.part(s.oval(x-h,y,1.4,2.6),["#a8743c","#c99a5c","#c99a5c"])},timber=null,log=()=>{if(!timber){let s=new Sheet(LOG,34);logOn(s,LOG/2,26),timber={w:s.w,h:s.h,px:s.px}}return timber},
LANCE=34,lances=new Map,lance=a=>{let k=Math.round(a*12);if(!lances.has(k)){let s=new Sheet(LANCE*2,LANCE*2);lanceOn(s,LANCE-9*Math.cos(k/12),LANCE-9*Math.sin(k/12),k/12),lances.set(
k,{w:s.w,h:s.h,px:s.px})}return lances.get(k)},GAITS={walk:{on:.64,reach:12,high:5,first:{hind:[0,.5],front:[.25,.75]}},trot:{on:.46,reach:12,high:7,first:{hind:[0,.5],front:[.5,0]}},
gallop:{on:.29,reach:13,high:9,first:{hind:[0,.1],front:[.44,.56]}}},roundOf=gait=>2*GAITS[gait].reach/GAITS[gait].on,part2=x=>clamp3(x,0,1),frac=x=>x-Math.floor(x),wave=(x,at4)=>Math.
cos((x-at4)*2*Math.PI),footOf=({gait,step=0,amp=1},front3,far3)=>{if(!gait)return[0,0,0];let{on:on2,reach:reach3,high,first}=GAITS[gait],p=frac(step-first[front3?"front":"hind"][far3?
1:0]),mid=gait==="gallop"?front3?-4:-3:0;if(p<on2)return[amp*(mid-reach3+2*reach3*p/on2),0,p>on2*.8?.35*amp:0];let q=(p-on2)/(1-on2);return[amp*(mid+reach3-2*reach3*ease(q)+(gait===
"gallop"?7*hill(part2(q*2)):2*hill(part2(q*2)))),amp*high*hill(q**.8),amp*(q<.7?.9*hill(part2(q/.7))+.35*(1-q):-.25*hill((q-.7)/.3))]},bodyOf=({gait,step=0,amp=1})=>gait==="gallop"?
{chest:amp*(1.5+4.5*wave(step,.34)),hip:amp*(1.5+4.5*wave(step,.86)),long:amp*5*wave(step,.4),arch:amp*3.5*Math.max(0,wave(step,.93)),head:amp*2.4*wave(step,.4)}:gait==="trot"?{chest:amp*
(1+1.4*wave(step*2,.96)),hip:amp*(1+1.4*wave(step*2,.96)),long:0,arch:0,head:amp*(1+wave(step*2,.9))}:gait?{chest:.8*amp*wave(step*2,.1),hip:.8*amp*wave(step*2,.6),long:0,arch:0,head:1.2*
amp*wave(step*2,.25)}:{chest:0,hip:0,long:0,arch:0,head:0},neckOf=P=>{let{sit=1,bow:bow2=0,low=0,brake=0,hx=0,hy=0,lift=0}=P,t=1-sit,go=bodyOf(P);return[62-14*t-4*bow2+5*brake+hx-go.
long*.5,36-2*t+20*bow2+5*low+2*brake+hy-lift-go.head]},LEGS=[[!0,1],[!1,-1],[!0,-1],[!1,1]];function round32(P){let{yaw,face:face12=yaw,feet=[],wag=0,nod:nod2=0,eyes="look",hold:hold2,
tongue:tongue3="",out:out2=1,ly=0}=P,s=new Sheet(W2,H3),AXIS=MIDDLE-LEFT,[nx,ny]=neckOf({...P,sit:0}),list2=[],at4=([x,y,z],a=yaw)=>{let near6=z*Math.cos(a)-(x-AXIS)*Math.sin(a);return[
AXIS+(x-AXIS)*Math.cos(a)+z*Math.sin(a),y+near6*.07*Math.sin(a),near6]},[hx,hy,hz]=at4([nx,ny,0]),of=([x,y,z])=>{let u=(x-62)*Math.cos(nod2)-(y-36)*Math.sin(nod2),v=(x-62)*Math.sin(
nod2)+(y-36)*Math.cos(nod2);return[hx+u*Math.cos(face12)+z*Math.sin(face12),hy+v,hz+z*Math.cos(face12)-u*Math.sin(face12)]},flat2=l=>l.map(([x,y])=>[x,y]),tube=l=>l.map(([p,r])=>[p[0],
p[1],r]),add=(near6,paint2)=>list2.push([near6,paint2]);s.to=([x,y])=>[x+LEFT,y+TOP];let chest3=[69,57,0],hip=[100,57,0],tail=[[103,57,0,6.4],[116,54,2*wag,5],[128,49,8*wag,3.9],[137,
42,13*wag,2.9]].map(([x,y,z,r])=>[at4([x,y,z]),r]);add(tail[2][0][2],()=>{let along2=smooth(tube(tail),!1,10),[e,q]=[tail[3][0],tail[2][0]],wide2=Math.max(.55,Math.abs(Math.cos(yaw))),
lean2=Math.max(-.7,Math.min(.7,(e[0]-q[0])*.08));for(let k of[8,14,20,26])s.spike(along2[k][0],along2[k][1]-along2[k][2],-Math.PI/2+lean2,5*wide2,6);s.part(s.poly([[-2,3],[-6,1],[-4,
-5],[0,-12],[5,-5],[6,1],[2,3]].map(([u,v])=>[e[0]+u*wide2-v*lean2,e[1]-1+v+u*lean2])),FIN),s.part(s.tube(tube(tail)),SKIN2,{deep:2})}),LEGS.forEach(([front3,side2],i)=>{let[a,up]=feet[i]||
[yaw,0],top2=at4([front3?65:99,58,side2*8]),foot=at4([front3?65:99,79,side2*8.5],a),bend=at4([front3?60:105,0,side2*9]),ankle=[foot[0],foot[1]-6*up],knee=[(top2[0]+ankle[0])/2+(bend[0]-
top2[0])*.55,(top2[1]+ankle[1])/2-2*up],far3=top2[2]<-3;add(top2[2]-2,()=>{let m2=s.tube([[top2[0],top2[1],front3?6:6.8],[...knee,4.9],[...ankle,4.1]]);s.part(m2,SKIN2,{deep:far3?2:
1}),far3&&s.swap(m2,[SKIN2[1],SKIN2[2]],SKIN2[0]);let w=6.2+.8*Math.abs(Math.cos(a)),x=ankle[0]-2*Math.cos(a),y=ankle[1]+3;s.part(s.blob([[x-w,y],[x-w+.7,y-4],[x,y-5.2],[x+w-.7,y-4],
[x+w,y]]),SKIN2);for(let j of[-1,0,1])s.box(x+j*3.6-Math.cos(a)*1.6-.5,y-2,1,2,WHITE);far3||s.join(ankle[0],ankle[1]-2,2.2)})});for(let side2 of[1,-1]){let behind2=6*Math.max(0,-side2*
Math.cos(yaw)),pts=FOLDED.map(([x,y],i)=>at4([x+2,y-7-behind2*(i?1:.5),side2*(5+(x-76)*.62)])).map(([x,y,z])=>[x+behind2*Math.sign(Math.cos(yaw)),y,z]),near6=pts[0][2]>-3.5;add(side2*
Math.cos(yaw)*20-14*Math.sin(yaw),()=>wing(s,flat2(pts),near6?FIN:FAR2,near6?SKIN2:[SKIN2[0],SKIN2[0],SKIN2[1]]))}add(0,()=>{let neck=[[70,58,12],[60,47,10],[nx,ny+6,8.4],[nx,ny-6,
9]].map(([x,y,r])=>[at4([x,y,0]),r]),body2=[[...chest3,12.4],[84,58,0,11.4],[...hip,10.5]].map(([x,y,z,r])=>[at4([x,y,z]),r]),soft3=s.shape(),back7=body2[2][0][2]>0?body2:[...body2].
reverse(),trunk=s.tube(tube(neck),s.tube(tube(back7)));for(let[x,y,a]of[[nx+9,ny+2,-.35],[68,43,-.5],[75,45,-1.3],[91,46,-1.5]]){let[u,v]=at4([x,y,0]);s.spike(u,v,-Math.PI/2+(a+Math.
PI/2)*Math.cos(yaw),7*Math.max(.6,Math.abs(Math.cos(yaw))),8)}s.part(trunk,SKIN2,{deep:2}),s.tube(tube([[nx-5,ny+4,6],[57,52,7],[62,64,8.5],[70,68,7.5]].map(([x,y,r])=>[at4([x,y,0]),
r])),soft3),s.tube(tube([[70,69,7.5],[98,69,5]].map(([x,y,r])=>[at4([x,y,0]),r])),soft3);for(let y=soft3.y0;y<=soft3.y1;y++)for(let x=soft3.x0;x<=soft3.x1;x++){let i=y*W2+x;!soft3.
on[i]||!trunk.on[i]||(s.px[i]=y%5===3?BELLY[0]:BELLY[1])}let shade=s.oval(hx,hy+6,11,5);s.swap(shade,[SKIN2[1],SKIN2[2]],SKIN2[0]),s.swap(shade,[BELLY[1],BELLY[2]],BELLY[0])}),list2.
sort((a,b)=>a[0]-b[0]).forEach(([,paint2])=>paint2());let c=Math.cos(face12),parts3=[],put3=(near6,paint2)=>parts3.push([near6,paint2]);for(let side2 of[1,-1]){let x=61+side2*5*c,horn=[
[x,13,6,3.2],[x+3,5,8,2.6],[x+10,-1,10,1.9],[x+17,-1,10,1.1]].map(([u,v,z,r])=>[of([u,v,side2*z]),r]),e=P.ear||0,ear=[[67,16],[76,14-e],[86,18-4*e],[82,24-2*e],[87,31-5*e],[80,33-3*
e],[80+2*e,41-6*e],[72,35],[66,25]].map(([u,v])=>of([u,v,side2*(8+(u-66)*.85)]));put3(-30+side2*c,()=>s.part(s.tube(tube(horn)),HORN)),put3(side2*c>.25?40:-20+side2*c,()=>{let col=side2*
c>-.25?FIN:FAR2;s.part(s.blob(flat2(ear)),col);for(let k of[2,4,6])s.line([flat2([ear[8]])[0],flat2([ear[k]])[0]].map((q,i,l)=>i?[q[0]+(l[0][0]-q[0])*.15,q[1]+(l[0][1]-q[1])*.15]:q),
col[0],col)})}let m=s.shape();put3(0,()=>{s.part(s.tube(tube([[62,37,0,5.6],[46,39,0,4.8],[31,38.5,0,4.4]].map(([x,y,z,r])=>[of([x,y,z]),r]).sort((a,b)=>a[0][2]-b[0][2]))),BELLY),s.
part(s.tube(tube([[56,35,0,3.6],[44,36,0,3.4],[32,36,0,3.2]].map(([x,y,z,r])=>[of([x,y,z]),r]))),MOUTH2,{flat:!0}),s.tube(tube([[62,27,0,10],[54,23,0,10.5],[44,27,0,8.4],[32,29.4,0,
6.6],[22,28.6,0,6]].map(([x,y,z,r])=>[of([x,y,z]),r])),m),s.part(m,SKIN2,{deep:2})}),parts3.push([10,()=>{for(let side2 of[1,-1]){if(side2*c<-.45)continue;let[x,y]=of([57,31,side2*
8.5]);s.box(x-2,y,Math.round(5-2*(1-Math.abs(c))),2,"#ff9dbb")}}]);let eye=[1,-1].map(side2=>[of([49+side2*6*c,14.5-side2*c,side2*7.4]),6.7+.3*side2*c]).sort((a,b)=>a[0][2]-b[0][2]);
return put3(20,()=>{for(let[[x,y],r]of eye){if(eyes==="happy"||eyes==="shut"){s.part(s.oval(x,y+1.5,r,r*.95),SKIN2);let k=eyes==="happy"?1:-.6;for(let o of[0,1])s.curve([[x-4,y+2*k+
o],[x-1.6,y-2*k+o],[x+1.6,y-2*k+o],[x+4,y+2*k+o]],INK10);continue}s.part(s.oval(x,y,r,r*1.05),EYE);let[u,v]=s.to([x-3*c-1.5,y+ly*(r-3)-1.5]),n=eyes==="wide"?2:3;for(let j=0;j<n;j++)
for(let q=0;q<n;q++)s.dot(Math.round(u)+q,Math.round(v)+j,INK10);n>2&&s.dot(Math.round(u),Math.round(v),WHITE)}}),put3(30,()=>{let[x,y]=of([20,25,0]);if(Math.abs(c)<.8){let[a,b]=of(
[27,29,0]);s.part(s.oval(a,b,8.2,7),SKIN2,{deep:2})}if(s.part(s.oval(x,y,7,5.3),NOSE),s.box(x-3,y-3,3,1,"#efe6ff"),Math.abs(c)<.8)for(let j of[-3,2])s.box(x+j-2*c,y+1,2,1,"#15102a");
if(hold2==="log"){let[a,b]=[of([34-LOG/2+3,40,0]),of([34+LOG/2-3,40,0])];s.part(s.poly([[a[0],a[1]-6],[b[0],b[1]-6],[b[0],b[1]+6],[a[0],a[1]+6]]),BARK,{deep:2});for(let[k,v,n]of[[-38,
-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])s.line([of([34+k,40+v,0]),of([34+k+n,40+v,0])],BARK[0],BARK);let twig=l=>l.map(([x2,y2,r])=>[...of([34+x2,40+y2,0]).slice(
0,2),r]),broad=Math.max(.6,Math.abs(c));s.part(s.tube(twig([[18,-3,2.6],[22,-11,2],[28,-15,1.4]])),BARK);for(let[x2,y2]of twig([[31,-19,0],[34,-12,0]]))s.part(s.oval(x2,y2,4.6*broad,
3.6,-.3*c),LEAF);s.part(s.oval(a[0],a[1],3.4+2.6*Math.abs(Math.sin(face12)),6.2),["#c99a5c","#ecc88e","#fff0cc"]),s.part(s.oval(a[0],a[1],1.4+1.2*Math.abs(Math.sin(face12)),2.6),["\
#a8743c","#c99a5c","#c99a5c"])}else if(hold2){let p=k=>of([k,38,0]).slice(0,2);s.part(s.tube([[...p(30),1.5],[...p(6),1.5]]),POLE);for(let k of[6,14,22])s.swap(s.tube([[...p(k),1.5],
[...p(k+3),1.5]]),POLE,RED);s.part(s.oval(...p(13),2.6),GOLD2)}else if(tongue3){let q=[[36,38,0],[31,44,0],[29,52,0],[29,58,0]].slice(0,1+Math.ceil(3*out2)).map((k,i)=>[...of(k).slice(
0,2),3.4+.25*i]);q.length>1&&s.part(s.tube(q),TONGUE)}for(let side2 of[1,-1])for(let[k,n]of[[26,3.4],[32,4.2],[46,4.2],[52,3.4]]){if(hold2&&k>40)continue;let[a,b,near6]=of([k,35,side2*
4.6]);near6-hz+(k-40)*Math.sin(face12)*.9<2||s.part(s.poly([[a-1.5,b],[a+1.5,b],[a,b+n]]),TOOTH,{flat:!0})}}),parts3.sort((a,b)=>a[0]-b[0]).forEach(([,paint2])=>paint2()),{w:W2,h:H3,
px:s.px}}function draw2(P){if(P.yaw!==void 0)return round32(P);let{sit=1,bow:bow2=0,low=0,brake=0,fly=0,wag=0,wing:up=0,nod:nod2=0,tongue:tongue3="",eyes="look",lx=0,ly=0,hold:hold2,
gait,lift=0}=P,s=new Sheet(W2,H3),t=1-sit,go=bodyOf(P),base=([x,y])=>[x+LEFT,y+TOP],high=p=>[p[0],p[1]-lift,...p.slice(2)],[nx,ny]=neckOf(P);s.to=base;let lerp3=(a,b)=>a+(b-a)*t,chest3=[
lerp3(74,69)-2*bow2+3*brake-go.long*.6,lerp3(63,57)+13*bow2+5*low+brake-lift-go.chest],hip=[lerp3(87,100)-3*brake+go.long*.6,lerp3(71,57)-4*bow2+5*low+8*brake-lift-go.hip],at4=[chest3[0]-
74,chest3[1]-63],spread=(up>=0?mix2(FOLDED,RAISED,up):mix2(FOLDED,LOWERED,-up)).map(([x,y])=>[x+at4[0]+7*t,y+at4[1]-1*t]);wing(s,spread.map(([x,y],i)=>[x+(i?6:3),y-(i?6:3)]),FAR2,[
SKIN2[0],SKIN2[0],SKIN2[1]]);let sway=9*wag,root=[hip[0]+3,hip[1]+lerp3(5,0)],tail=[[...root,6.4],[root[0]+lerp3(14,13),root[1]+lerp3(1,-3)-5*bow2,5],[root[0]+lerp3(26,25)+sway*.3,
root[1]+lerp3(-3,-8)-9*bow2-Math.abs(sway)*.1,3.9],[root[0]+lerp3(30,34)+sway,root[1]+lerp3(-13,-15)-12*bow2+Math.abs(sway)*.35,2.9]],along2=smooth(tail,!1,10);for(let k of[8,14,20,
26]){let q=along2[k],n=along2[k+1],a=Math.atan2(n[1]-q[1],n[0]-q[0])-Math.PI/2;s.spike(q[0]+Math.cos(a)*q[2],q[1]+Math.sin(a)*q[2],a,5,6)}let[ex,ey]=tail[3],[px,py]=tail[2],turn2=Math.
atan2(ey-py,ex-px)+Math.PI/2-.25,c=1.15*Math.cos(turn2),z=1.15*Math.sin(turn2);s.part(s.poly([[-2,3],[-6,1],[-4,-5],[0,-12],[5,-5],[6,1],[2,3]].map(([u,v])=>[ex+u*c-v*z,ey-1+u*z+v*
c])),FIN),s.part(s.tube(tail),SKIN2,{deep:2});let leg=(front4,far3)=>{let[dx,dy,heel]=fly?[front4?-3*fly:6*fly,(front4?7:5)*fly+(far3?2:0),.7*fly]:footOf(P,front4,far3),steps=front4||
gait?0:5*hill(part2(far3?t*1.6:t*1.6-.6)),[bx,by]=front4?[chest3[0]-(far3?1:6),chest3[1]+1]:hip,fx=(front4?lerp3(far3?71:61,far3?72:62)-17*bow2-9*brake:lerp3(far3?90:83,far3?104:96)-
9*brake)+dx,fy=79-dy-steps-(fly?lift:0),bone=front4?lerp3(8.5,10.8):12.6,d=Math.hypot(fx-bx,fy-by)||1,out2=Math.sqrt(Math.max(front4?2:9,bone*bone-d*d/4))*(front4?1:.9),elbow=front4?
part2(bow2*1.6-.4):0,kx=(bx+fx)/2+(front4?-1:1)*(fy-by)*out2/d,ky=(by+fy)/2+(front4?1:-1)*(fx-bx)*out2/d,knee=[kx+(bx-1-kx)*elbow,ky+(78-ky)*elbow],thick=far3?[5,4.4,3.9]:front4?[6,
4.8,4.1]:[7,5,4.2],m=s.tube([[bx,by+(far3?2:0),thick[0]],[...knee,thick[1]],[fx,fy,thick[2]]]);return s.part(m,SKIN2,{deep:far3?2:1}),far3&&s.swap(m,[SKIN2[1],SKIN2[2]],SKIN2[0]),s.
foot(fx-2,fy+3,far3?6.4:7,5.2,heel),far3||s.join(fx,fy-2,2.2),[bx,by]};for(let[x,y,a]of[[nx+9,ny+2,-.35],[(nx+chest3[0])/2+9,(ny+chest3[1])/2-2,-.5],[chest3[0]+6,chest3[1]-lerp3(11,
11),lerp3(-.8,-1.3)],[(chest3[0]+hip[0])/2+6,(chest3[1]+hip[1])/2-lerp3(8,10)-go.arch,lerp3(-.6,-1.5)]])s.spike(x,y,a,7,8);leg(!0,!0),sit<.6&&leg(!1,!0);let trunk=s.tube([[chest3[0]+
1,chest3[1]+1,lerp3(12.5,12)],[chest3[0]*.55+nx*.45,chest3[1]*.6+ny*.4,10],[nx,ny+6,8.4],[nx,ny-6,9]]);sit>.6?s.blob([[61,60],[74,51],[88,59],[96,75],[91,82],[66,82],[59,72]].map(high),
trunk):s.tube([[...chest3,12.4],[(chest3[0]+hip[0])/2,(chest3[1]+hip[1])/2+1-go.arch,11],[...hip,10.5]],trunk),s.part(trunk,SKIN2,{deep:2});let soft3=s.shape(),front3=sit>.6?[[nx-10,
ny],[nx-4,ny+4],[(nx+chest3[0])/2-6,(ny+chest3[1])/2+1],...[[66,61],[67,72],[64,82],[54,80],[49,62]].map(high)]:[[nx-10,ny],[nx-3,ny+5],[chest3[0]-4,chest3[1]-2],[chest3[0]+8,chest3[1]+
7],[hip[0]-2,hip[1]+6],[hip[0]-4,hip[1]+14],[chest3[0],chest3[1]+16],[chest3[0]-16,chest3[1]+4]];s.blob(front3,soft3);for(let y=soft3.y0;y<=soft3.y1;y++)for(let x=soft3.x0;x<=soft3.
x1;x++){let i=y*W2+x;!soft3.on[i]||!trunk.on[i]||(s.px[i]=y%5===3?BELLY[0]:trunk.on[i-1]?BELLY[1]:BELLY[2])}if(s.swap(s.oval(nx-2,ny+6,12,4.6),[SKIN2[1],SKIN2[2]],SKIN2[0]),s.swap(
s.oval(nx-2,ny+6,12,4.6),[BELLY[1],BELLY[2]],BELLY[0]),sit>.6)s.part(s.oval(87,72-lift,9.6,9.8,.2),SKIN2,{deep:2}),s.join(85,63-lift,2.6),s.join(91,64-lift,2.4),s.foot(81,82,8.8,6),
s.join(86,78,2.6);else{let[bx,by]=leg(!1,!1);s.join(bx,by,7)}{let[bx,by]=leg(!0,!1);s.join(bx+2,by-4,5),s.join(bx+3,by,3.6)}for(let[x,y]of[[4,-5],[10,5],[5,1]])for(let[i,j]of[[0,0],
[1,1],[2,0]])s.box(chest3[0]+x+i,chest3[1]+y+j,1,1,SKIN2[0]);wing(s,spread,FIN,SKIN2),s.join(spread[0][0]-1,spread[0][1]+2,3.4);let cn=Math.cos(nod2),sn=Math.sin(nod2);s.to=([x,y])=>{
let u=x-62,v=y-36,[x0,y0]=base([nx,ny]);return[x0+u*cn-v*sn,y0+u*sn+v*cn]},s.part(s.tube([[56,12,3],[57,4,2.4],[63,-2,1.8],[69,-3,1]]),HORN),s.part(s.tube([[66,14,3.4],[71,6,2.8],[
79,1,2],[86,2,1.1]]),HORN);for(let p of[[[68,8],[73,11]],[[74,3],[77,7]]])s.line(p,HORN[0],HORN);let jaw=.4*(P.jaw||0),[cj,sj]=[Math.cos(jaw),Math.sin(jaw)],hang=([x,y,...r])=>[64+
(x-64)*cj+(y-33)*sj,33-(x-64)*sj+(y-33)*cj,...r];s.part(s.blob([...[[66,31],[46,32],[29,33],[24,37],[28,42],[42,44],[58,43]].map(hang),[69,36]]),BELLY),s.part(s.poly([[28,31],[60,31],
...[[58,37],[45,40],[31,39]].map(hang)]),MOUTH2,{flat:!0}),jaw>.15&&!tongue3&&!hold2&&s.part(s.blob([[34,38],[42,36.5],[54,36],[54,39],[44,40.5],[35,40]].map(hang)),TONGUE);let licks={
out:[[38,37,3.4],[35,44,3.8],[35+3*(P.flap||0),53,4.2],[36+5*(P.flap||0),59,4.2]],side:[[38,37,3.4],[46,43,3.8],[55,46+3*(P.flap||0),4.1],[64,47+7*(P.flap||0),4]],lick:[[38,37,3.4],
[26,41,4],[13,40-8*(P.flap||0),4.4],[4,36-22*(P.flap||0),4.6]]}[tongue3];if(licks){let all2=smooth(licks.map((q,i)=>i<2?hang(q):[q[0],q[1]+16*sj,q[2]]),!1,8),far3=(all2.length-1)*(P.
out??1),some3=all2.slice(0,Math.floor(far3)+1);some3.length<all2.length&&some3.push(all2[some3.length-1].map((v,k)=>v+(all2[some3.length][k]-v)*(far3%1))),s.part(s.tube(some3),TONGUE),
s.curve(some3.filter((_,i)=>i%6===0).map(([x,y],i)=>i?[x,y]:[x-1,y+2]),TONGUE[0],TONGUE)}let skull=s.blob([[70,19],[72,30],[64,37],[48,35],[32,36],[18,34],[14,28],[20,23],[33,23],[
42,17],[53,12],[64,13]]);s.part(s.oval(62,28,9.6,8.6,0,skull),SKIN2,{deep:2}),s.curve([[33,24],[25,24],[21,25]],SKIN2[2],SKIN2),s.curve([[52,35],[58,34],[62,31]],INK10),s.part(s.blob(
[[13,27],[15,21],[21,19],[27,22],[27,27],[20,30]]),NOSE),s.box(18,22,3,1,"#efe6ff"),s.box(17,26,2,1,"#15102a");let teeth=(l,y)=>l.forEach(([x,n])=>s.part(s.poly([[x,y],[x+3,y],[x+1.5,
y+n]]),TOOTH,{flat:!0}));hold2?(hold2==="log"?logOn(s,34,40):lanceOn(s,HELD[0],HELD[1],Math.PI),teeth([[25,3.4],[31,3.4]],34.6)):teeth([[25,3.4],[30,4.4],[44,4.4],[50,3.4]],34.6),s.
box(56,30,5,2,"#ff9dbb");let e=P.ear||0;s.part(s.blob([[67,16],[76,14-e],[86,18-4*e],[82,24-2*e],[87,31-5*e],[80,33-3*e],[80+2*e,41-6*e],[72,35],[66,25]]),FIN);for(let p of[[[70,21],
[83,19-4*e]],[[71,24],[84,30-5*e]],[[71,27],[78+2*e,38-6*e]]])s.line(p,FIN[0],FIN);let pair3=[[43,15.5,6.4],[55,13.5,7]];if(eyes==="happy"||eyes==="shut"){for(let[x,y,r]of pair3)s.
part(s.oval(x,y+1.5,r,r*.95),SKIN2);s.swap(s.poly([[34,18],[66,16],[66,25],[34,25]]),[INK10],SKIN2[1]);let k=eyes==="happy"?1:-.6;for(let[x,y]of[[43,16],[55.5,14.5]])for(let o of[0,
1])s.curve([[x-4,y+2*k+o],[x-1.6,y-2*k+o],[x+1.6,y-2*k+o],[x+4,y+2*k+o]],INK10)}else pair3.forEach(([x,y,r],i)=>{s.part(s.oval(x,y,r,r*1.05),EYE);let n=eyes==="wide"?2:3,[a,b]=P.lx===
void 0?[[-2.4,-1.4],[2.2,2.2]][i]:[lx*(r-3),ly*(r-3)],[u,v]=s.to([x,y]);for(let j=0;j<n;j++)for(let q=0;q<n;q++)s.dot(Math.round(u+a-n/2)+q,Math.round(v+b-n/2)+j,INK10);n>2&&s.dot(
u+a-n/2,v+b-n/2,WHITE)});return{w:W2,h:H3,px:s.px}}var round4=(v,n)=>Math.round(v*n)/n,within=(s,x,w,dir)=>{let{x0,x1}=s.sight||=s.world.view((s.ground.x0+s.ground.x1)/2,s.ground.y-
1),l=Math.max(0,x0-x),r=Math.max(0,x+w-x1);return`inset(0 ${dir<0?r:l}px 0 ${dir<0?l:r}px)`},Lance=class{constructor(s,of){Object.assign(this,{s,x:0,y:0,a:0,dir:1,prop:s.prop(lance(
0),0,0,"",{of})}),this.hide()}hide(){this.prop.el.style.visibility="hidden"}show(x=this.x,y=this.y,a=this.a){Object.assign(this,{x,y,a});let e=this.prop.el,{u}=this.s,p=lance(a),half2=p.
w*u/2,m=x+this.dir*Math.cos(a)*9*u;paint(e,p.w,p.h,p.px),e.style.visibility="",e.style.transformOrigin="50% 50%",e.style.transform=`translate(${crisp(m-half2)}px,${crisp(y-Math.sin(
a)*9*u-half2)}px) scaleX(${-this.dir})`,e.style.clipPath=within(this.s,m-half2,half2*2,this.dir)}fly(x,y,ms,{high=30,a=this.a}={}){let[x0,y0,a0]=[this.x,this.y,this.a];return this.
s.carry(ms,t=>this.show(lerp(x0,x,t),lerp(y0,y,t)-high*this.s.u*hill(t),lerp(a0,a,t)))}},MOUTHS={yip:[[0,.22,1]],woof:[[0,.14,1],[.2,.14,1]],huh:[[0,.26,.5]],whine:[[0,.42,.35]]},BREATHS=[
0,.17,.34],SNIFFS=[0,.16],Dragon=class{joy=0;pants=!1;eyes="look";eye=null;hold="";tongue="";going=null;turning=null;slip=0;lolls="";constructor(s,x,dir,of){let first=draw2(this.P=
{sit:0,bow:0,low:0,brake:0,fly:0,hx:0,hy:0,nod:0,wing:0,ear:0,jaw:0});Object.assign(this,{s,x,dir,y:s.ground.y,prop:s.prop(first,x,s.ground.y,"",{of}),kept:new Map,mind:Math.random()*
9}),this.show(),s.tick(()=>!this.gone&&(this.show(),!0))}from(P,x,y){let[nx,ny]=neckOf(P),[c,z]=[Math.cos(P.nod||0),Math.sin(P.nod||0)],[u,v]=[x-62,y-36];return[LEFT+nx+u*c-v*z-MIDDLE,
TOP+ny+u*z+v*c-FLOOR]}head(x,y,P={...this.P,...this.going}){let{u}=this.s,[a,b]=this.from(P,x,y);return[this.x-this.dir*a*u,this.y+b*u]}stand(P,x,y,at4,dir){return at4+dir*this.from(
{...this.P,...P},x,y)[0]*this.s.u}get mouth(){return this.head(29,38)}get top(){let it=this;return{get x(){return it.head(46,0)[0]},get y(){return it.head(46,2)[1]}}}says(name){this.
voice={at:now(),beats:MOUTHS[name]},this.s.sound(name,{x:this.x})}show(){let t=now()/1e3+this.mind,{P,s}=this,{u}=s,says8=mouthOf(this.voice,now()),nose=this.sniffing?this.breathes(
"sniff",SNIFFS,.1,620,.7):0,puff2=this.lolls==="out"&&this.pants&&this.slip===1?this.breathes("pant",BREATHS,.14,900,.45):0,q={sit:round4(P.sit,5),bow:round4(P.bow,5),nod:round4(P.
nod,20),wing:round4(P.wing+(this.flaps?this.flaps*Math.sin(t*15):0),6),ear:round4(P.ear,4),low:round4(P.low,4),brake:round4(P.brake,4),fly:round4(P.fly,3),hx:Math.round(P.hx),hy:Math.
round(P.hy+(this.pants?1-puff2:Math.sin(t*2.2)>.3)-2*says8-2*nose),jaw:round4(Math.max(P.jaw,says8,puff2*.35),5),wag:round4(this.joy*Math.sin(t*(9+6*this.joy)),4),lift:0,eyes:this.
eyes==="look"&&t%3.7<.13?"shut":this.eyes,hold:this.hold,tongue:this.hold?"":this.tongue||(this.pants?"out":"")};if(this.going){let{gait,step,amp}=this.going;Object.assign(q,{gait,
step:round4(frac(step),gait==="gallop"?14:16)%1,amp:round4(amp,4)}),gait==="gallop"&&(q.ear=round4(Math.max(q.ear,.4+.5*hill(frac(step))),4),!this.hold&&amp>.5&&(q.tongue="side"))}
let wants=q.tongue,past=Math.min(60,now()-(this.shown??now()));if(this.shown=now(),this.slip<=0&&(this.lolls=wants),this.slip=part2(this.slip+(wants&&wants===this.lolls?past/260:-past/
180)),q.tongue=this.hold?"":this.slip>0?this.lolls:"",q.tongue&&(q.out=round4(ease(this.slip),10)),q.tongue&&(q.flap=q.tongue==="lick"?round4(this.lap??0,6):q.tongue==="side"?round4(
Math.sin(t*17),2):puff2),this.eye){let[hx,hy]=this.head(49,15),a2=Math.atan2(this.eye.y-hy,(this.eye.x-hx)*-this.dir);q.lx=round4(Math.cos(a2),3),q.ly=round4(Math.sin(a2),3)}if(this.
turning){let{yaw,face:face12,feet}=this.turning,to=a2=>(round4(a2,26)||0)*Math.PI;Object.assign(q,{yaw:to(yaw),face:to(face12),feet:feet.map(([a2,up])=>[to(a2),round4(up,3)])})}let key=JSON.
stringify(q),e=this.prop.el;if(key!==this.last){let p=this.kept.get(this.last=key);p||this.kept.set(key,p=draw2(q)),paint(e,W2,H3,p.px)}let a=this.x-this.dir*(this.dir>0?W2-MIDDLE:
MIDDLE)*u*this.dir;e.style.transformOrigin="50% 50%",e.style.transform=`translate(${crisp(a)}px,${crisp(this.y-FLOOR*u)}px) scaleX(${-this.dir})`,e.style.clipPath=within(s,a,W2*u,this.
dir)}breathes(name,when,long,every2,loud){let t=now();(!this.breath||this.breath.name!==name||t-this.breath.at>=every2)&&(this.breath={name,at:t,n:0});let{breath}=this,k=(t-breath.
at)/1e3;return k>=when[breath.n]&&(breath.n++,(name!=="sniff"||breath.n===1)&&this.s.sound(name,{x:this.x,loud,pitch:breath.n%2?1:.8})),when.some(a=>k>=a&&k<a+long)?1:0}to(o,ms=260){
let from={...this.P};return this.s.carry(ms,t=>{for(let k in o)this.P[k]=lerp(from[k],o[k],ease(t))})}async go(x,{gait="walk",rounds:rounds2={walk:1.5,trot:2.1,gallop:2.7}[gait],back:back7=!1,
heavy:heavy3=!1,stop=!0}={}){let{s}=this,{u}=s,x0=this.x,dir=x<x0?-1:1,far3=Math.abs(x-x0)/u/roundOf(gait);if(far3<.02)return;!back7&&dir!==this.dir&&await this.turn(dir);let on2=dir===
this.dir?1:-1,grow=.5,ends2=stop?2:1,big=Math.min(1,far3/(grow*ends2/2)),all2=far3/big+grow*ends2/2,amp=r=>big*Math.min(1,r/grow,stop?(all2-r)/grow:1),come2=r=>big*(r<grow?r*r/2/grow:
!stop||r<all2-grow?r-grow/2:all2-grow-(all2-r)**2/2/grow),first=gait==="gallop"?.52-all2:.1,{front:front3,hind}=GAITS[gait].first,falls=[...new Set([...hind,...front3])],down2=r=>falls.
map(f=>Math.floor(first+on2*r-f)),beat=Math.floor(first+.5),trod=down2(0);await s.carry(all2/rounds2*1e3,t=>{let r=t*all2;this.x=x0+dir*come2(r)*roundOf(gait)*u,this.going={gait,step:first+
on2*r,amp:Math.max(0,amp(r))};let is2=down2(r);gait==="gallop"?(is2[0]>trod[0]&&s.sound("paws",{loud:heavy3?1:.6,pitch:heavy3?.85:1,x:this.x}),first>=0&&is2[2]>trod[2]&&this.tread(
.6),Math.floor(first+r+.5)>beat&&(beat++,this.dust(2))):is2.some((n,i)=>n!==trod[i])&&this.tread(this.sniffing?.22:.4),trod=is2}),this.x=x,stop&&(this.going=null)}tread(loud){let{ground}=this.
s;this.x>ground.x0&&this.x<ground.x1&&this.s.sound("step",{loud,pitch:.8,x:this.x})}async turn(dir=-this.dir,ms=620){if(dir===this.dir)return;let STEPS5=3,trod=0;await this.s.carry(
ms,t=>{let n=Math.floor((t*1.1-.05)*STEPS5*2);n>trod&&n<=STEPS5*2&&this.tread(.3),trod=Math.max(trod,n);let face12=ease(part2(t*1.4)),yaw=ease(part2(t*1.12-.12));this.turning={yaw,
face:Math.min(face12,yaw+.38),feet:LEGS.map((_,i)=>{let k=part2(t*1.1-.05)*STEPS5-(i<2?0:.5),n2=clamp3(Math.floor(k),0,STEPS5-1),q=part2((k-n2)*2);return[(n2+ease(q))/STEPS5,k>0?hill(
q):0]})}}),Object.assign(this,{dir,turning:null})}async up(ms=240){let{P}=this;(P.sit||P.bow||P.hx||P.hy||P.nod||P.wing||P.low||P.brake||P.jaw)&&await this.to({sit:0,bow:0,low:0,brake:0,
hx:0,hy:0,nod:0,wing:0,jaw:0},P.sit?ms*1.3:ms)}async run(x,{rounds:rounds2=2.7,slide=0,heavy:heavy3=!1,eye=null}={}){let{s}=this,{u}=s,dir=x<this.x?-1:1;if(await this.up(180),this.
eye=eye,await this.go(x-dir*slide*u,{gait:"gallop",rounds:rounds2,heavy:heavy3,stop:!slide}),!slide)return;s.sound("scrape",{loud:.5,x,pitch:clamp3(31/slide,1,1.5)});let from=this.
x,last=this.going,n=0;await s.carry(slide*13,t=>{this.x=lerp(from,x,1-(1-t)**2),this.P.brake=part2(t*5),this.going=t<.2?{...last,amp:1-t*5}:null,t>n/5&&(n++,this.dust(2))}),this.going=
null,await this.to({brake:0},200)}async flies(x,{out:out2=!1,high=34,loud=.6}={}){let{s,P}=this,{u}=s,ground=this.s.ground.y,from=this.x,far3=Math.abs(x-from)/u,ms=clamp3(far3*4.6,
420,2600),beats2=Math.max(1,Math.round(ms/230)),rise2=Math.min(1,520/ms),n=-1;out2&&s.sound("hop",{x:from}),this.going=null,this.flaps=0,await s.carry(ms,t=>{let up=out2?t:1-t,k=t*
beats2;Math.floor(k)>n&&n<beats2-1&&(n++,s.sound("flap",{x:this.x,loud,pitch:.75})),this.x=lerp(from,x,t),this.y=ground-u*(high*ease(part2(up/rise2))+5*Math.sin(k*Math.PI*2-1)*part2(
up/rise2)),P.wing=.5+.5*Math.cos(k*Math.PI*2),P.fly=part2(up*ms/160),P.nod=(out2?.12:-.12)*part2(up/rise2)}),Object.assign(P,{wing:0,fly:0,nod:0}),this.x=x,!out2&&(this.y=ground,s.
sound("thump",{x,loud:.8}),this.dust(2))}async jump(high=12,ms=340){let{s,P}=this,y=this.y;await this.to({low:1},110),s.sound("hop",{x:this.x}),await s.carry(ms,t=>{this.y=y-high*s.
u*hill(t),P.fly=part2(Math.min(t,1-t)*6),P.low=1-P.fly}),this.y=y,P.fly=0,s.sound("thump",{x:this.x,loud:.5}),this.dust(2),P.low=1,await this.to({low:0},130)}dust(n){let{s}=this,{u}=s;
for(let i=0;i<n;i++){let x=this.x+this.dir*(i*26-20)*u;x>s.ground.x0&&x<s.ground.x1&&s.bit(x,this.y-2*u,{color:["#b8b0c4","#8f8a9a"][i%2],size:(3-i%2)*u,ms:460,to:[[-this.dir*(6+4*
i)*u,-(4+3*i)*u,.7],[-this.dir*(11+5*i)*u,-(5+3*i)*u,0]]})}}async sit(ms=420){let was=this.P.sit;await this.to({sit:1,bow:0,hx:0,hy:0,nod:0},ms),was||this.s.sound("thump",{x:this.x,
loud:.3})}leave(){this.gone=!0,this.kept.clear(),this.prop.away(0)}};var rnd4=(a,b)=>a+Math.random()*(b-a),crew=(s,most2=9)=>{let me=s.pet,guests=s.world.together.guests(me,s.asked).filter(g=>g.pet.pack===me.pack).sort((a,b)=>Math.abs(a.pet.x-me.x)-
Math.abs(b.pet.x-me.x)).slice(0,most2-1);s.guests.push(...guests);for(let g of guests)g.pet.part=s;return{all:s.shared?s.shared.cast.map(id=>[me,...guests.map(g=>g.pet)].find(p=>p.
id===id)).filter(Boolean):[me,...guests.map(g=>g.pet)].sort((a,b)=>a.x-b.x),tell:(p,fn,ms=6e4)=>p===me?s._(fn(p)):guests.find(g=>g.pet===p).do(fn,ms)}},line=async(s,{all:all2,tell:tell2},gap,dir,ends2=gap/
2)=>{let me=s.pet,u=s.u,n=all2.length-1,wide2=(n*gap+ends2*2)*u,ground=s.world.together.stage(me,wide2),k=Math.min(1,(ground.x1-ground.x0)/wide2),mid=all2.reduce((sum2,p)=>sum2+p.x,
0)/all2.length,from=clamp3(mid-n/2*gap*u*k,ground.x0+ends2*u*k,ground.x1-(ends2+n*gap)*u*k),at4=all2.map((_,i)=>from+i*gap*u*k);return await s.all(all2.map((p,i)=>tell2(p,async x=>{
x!==me&&await x.wait(rnd4(80,500)),x.key!==ground.key?await x.jump(ground,at4[i]):await x.walk(at4[i]),x.dir=dir(i),x.loop(x.pick("quiet"))}))),aside(s,from-ends2*u*k,from+(n*gap+ends2)*
u*k),at4},kind=(id,few,more)=>({lead:p=>p.pack.id===id,with:(q,p)=>q.pack===p.pack,few,mood:1,...more}),zigzag=h=>{let px=Array(13*h).fill(null);for(let y=0;y<h;y++){let z=6+Math.round(
4*(2*Math.abs(y/14%1-.5)-.5)*Math.min(1,(h-y)/8));for(let[dx,c]of[[-2,"#e8912d"],[-1,"#ffd84d"],[0,"#fff6c8"],[1,"#ffd84d"],[2,"#e8912d"]])px[y*13+z+dx]=c}return{w:13,h,px}},Bird=class _Bird{constructor(s,p){
Object.assign(this,{s,p,..._Bird.home(p),dir:p.dir,fly:!1});let{pack:pack3}=p,u=s.u;this.c=s.prop({w:pack3.W,h:pack3.H,px:this.draw()},0,0,"",{of:p}),this.c.el.style.zIndex=1,s.tick(
()=>{let f=Math.floor(now()/1e3*16);f!==this.f&&(this.f=f,this.c.show(this.draw()));let{x}=this,y=this.y+34*u,low=Math.max(0,y-s.ground.y);return this.c.el.style.transform=`transla\
te(${Math.round(x-pack3.W/2*u)}px,${Math.round(y-pack3.H*u)}px)${this.dir>0?" scaleX(-1)":""}`,this.c.el.style.clipPath=low?`inset(0 0 ${low}px)`:"",!0})}static home(p){return{x:p.
x-p.dir*7*p.cell,y:p.y-38*p.cell}}draw(){let{pack:pack3,wears,colour}=this.p;return pack3.draw("bird",this.f||0,{colour,outfit:wears,fly:this.fly,open:this.open,shadow:!1})}async go(to,ms,high=10){
let{x,y}=this,end=typeof to=="function"?to:()=>to;this.fly=!0,Math.abs(end().x-x)>4&&(this.dir=Math.sign(end().x-x)),await this.s.carry(ms,t=>{let{x:a,y:b}=end(),k=ease(t);this.x=lerp(
x,a,k),this.y=lerp(y,b,k)-high*this.s.u*hill(t),this.has&&this.has.at(this.x+this.dir*5*this.s.u,this.y+6*this.s.u,Math.max(0,this.y+6*this.s.u-this.s.ground.y))}),this.fly=!1}},DOUBLES={
standoff:kind("bruno",2,{play:async s=>{let c=crew(s,2),{all:all2,tell:tell2}=c;await line(s,c,150,i=>i?-1:1,40),await s.wait(500);let both=all2.map((p,i)=>tell2(p,x=>x.play("stand\
off",{stay:[192,239],weed:!i})));await s.wait(17200);for(let p of all2)p.player.id==="standoff"&&p.player.go(p===all2[0]?240:243),await s.wait(420);await s.all(both),await s.all(all2.
map(p=>tell2(p,x=>x.act("meet",{rate:1.2}))))}}),bathhouse:kind("bruno",3,{play:async s=>{let c=crew(s,5),{all:all2,tell:tell2}=c,d=s.pet.dir;await line(s,c,80,()=>d,46),d>0&&all2.
reverse();let tubs=[];for(let p of all2)tubs.push(tell2(p,x=>x.play("bath",{stay:[48,95]}))),await s.wait(650);await s.wait(4200);let say2=async(i,text2,ms)=>{s.says(all2[i%all2.length],
text2,1700),await s.wait(ms)};await say2(1,"Mm.",2600),await say2(0,"Mm.",3e3),await say2(2,"Mm-hm.",4200),await say2(0,"Same time tomorrow?",2600),await say2(1,"Mm.",1900);for(let p of all2)
p.player.id==="bath"&&p.player.go(),await s.wait(260);await s.all(tubs)}}),pile:kind("bruno",4,{longest:9e4,play:async s=>{let c=crew(s,5),{all:all2,tell:tell2}=c,u=s.u,n=all2.length,
spots2=await line(s,c,66,i=>i<n/2?1:-1,40),base=all2[n>>1],mid=spots2[n>>1],d=base.dir,order2=[base,...all2.filter(p=>p!==base).sort((a,b)=>Math.abs(a.x-mid)-Math.abs(b.x-mid))],step=22*
u,floor2=base.y,birds=new Map,sway=0,from=0,down2=!1,lean2=i=>Math.sin((now()-from)/260)*sway*i*i*1.6*u,head2=i=>({x:mid+lean2(i)+d*11*u,y:floor2-i*step-30*u}),back7=(i,k)=>k>2?{x:head2(
i).x+lean2(1)*(n-1)*.4,y:head2(i).y-n*6*u}:{x:mid+lean2(i)-d*(k*12-1)*u,y:floor2-i*step-(29-k*k*.7)*u},off=p=>{let b=new Bird(s,p);return birds.set(p,b),p.player.bare={nobird:!0},p.
loop("quiet"),b};base.row=n+1;let top2=n-1,holding=[];for(let i=1;i<n;i++){let b=off(order2[i-1]);s.sound("tweet",{by:order2[i-1],x:b.x,loud:.5}),b.go({x:b.x-d*(30+i*12)*u,y:floor2-
(i+1)*step-40*u},700).then(()=>b.fly=!0),await s.wait(300);let p=order2[i],on3=!1;for(holding.push(tell2(p,async x=>{x.row=n+1-i,await hop(x,mid,floor2-i*step,26*u,720),x.dir=d,x.loop(
"quiet"),on3=!0,await x.every(()=>(x.x=mid+lean2(i),down2)),await x.fall((i%2?1:-1)*(70+75*i),-120-50*i),x.loop("idle"),await x.wait(500+150*i),x.row=0}));!on3;)await s.wait(50);s.
sound("thump",{x:mid,loud:.5}),s.sound("hm",{by:order2[i-1],x:mid,loud:.5}),await s.wait(500)}let last=off(order2[top2]),fruit=[];last.go(back7(top2,0),200,2);let pic3=base.pack.thing(
"yuzu"),flock=order2.map(p=>birds.get(p));for(let[i,b]of flock.entries()){let side2=i%2?1:-1,hole3={x:mid+side2*(64+8*i)*u,y:floor2+14*u};await b.go(hole3,620,4);let y=s.prop(pic3,
hole3.x,floor2+30*u,"",{of:order2[top2]});b.has=y,s.sound("pop",{x:hole3.x,loud:.5}),await b.go(()=>({x:head2(top2).x-b.dir*5*u,y:head2(top2).y-(i*6+6)*u}),1e3,16),b.has=null;let me={
y,on:!0};fruit.push(me),s.tick(()=>(me.on&&y.at(head2(top2).x+lean2(1)*i*.4,head2(top2).y-i*6*u),me.on)),s.sound("thump",{x:mid,loud:.3}),from||=now();let was2=sway;s.carry(500,t=>sway=
lerp(was2,(i+1)*.12,t)),b.go(()=>back7(top2,i),520,8).then(()=>(b.dir=d,b.sits=i)),await s.wait(420)}s.tick(()=>{for(let b of flock)b.sits>=0&&Object.assign(b,back7(top2,b.sits));return!down2}),
await s.wait(900);let was=sway;s.sound("creak",{x:mid}),s.carry(1800,t=>sway=lerp(was,1.25,ease(t))),await s.wait(1900),down2=!0;for(let[i,b]of flock.entries())b.sits=-1,b.go({x:mid+
(i-(n-1)/2)*34*u,y:floor2-n*step-(32+i%2*14)*u},500).then(()=>b.fly=!0);s.sound("alarm",{by:base,x:mid,loud:.6});let v=s.pet.view;fruit.forEach((q,i)=>{q.on=!1;let a=head2(top2);s.
carry(520+i*60,t=>q.y.at(a.x+(i-1.5)*12*u*t,lerp(a.y-i*6*u,v.y0-20*u,ease(t)),0,0))}),await s.all(holding);let again=[...all2].sort((p,q)=>p.x-q.x);s.pet.dir=d,await s.all(again.map(
(p,i)=>tell2(p,async x=>{await x.walk(spots2[i]),x.dir=d,x.loop("idle")}))),await s.wait(500);let row3=[...order2].sort((p,q)=>p.x-q.x),on2=p=>[p.x+p.dir*11*u,p.y-36*u];for(let[i,p]of row3.
entries()){let[x,y]=on2(p),q=fruit[i].y;await s.carry(420,t=>q.at(x,lerp(v.y0-20*u,y,t*t))),s.sound("pop",{x,loud:.6}),await s.wait(160)}await s.wait(1100),await s.all(row3.map(async(p,i)=>{
await s.wait(i*240);let[x,y]=on2(p),q=fruit[i].y,b=birds.get(p),home=b.go(Bird.home(p),700);await s.carry(380,t=>q.at(lerp(x,p.x+p.dir*35*u,t),lerp(y,p.y-2*u,t*t)-6*u*hill(t))),await home,
b.c.away(0),p.player.bare=null;let eats=tell2(p,x2=>x2.play("eat-yuzu",{at:84}));q.away(0),await eats}));for(let p of all2)s.world.count(p,"tower")}}),tilt:kind("gus",2,{play:async s=>{
let c=crew(s,2),{all:all2,tell:tell2}=c,u=s.u,[a,b]=all2;await line(s,c,170,i=>i?-1:1,46),s.sound("fanfare",{loud:.5}),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*160).then(()=>x.
play("enguard")))));for(let p of all2)p.loop("guard");s.sound("drumroll",{loud:.4}),await s.wait(1300);for(let p of all2)p.loop("charge");let[xa,xb]=[a.x,b.x],mid=(xa+xb)/2,stop=33*
u;await s.carry(Math.max(500,(xb-xa)/2/u/100*1e3),t=>{a.x=lerp(xa,mid-stop,t*t),b.x=lerp(xb,mid+stop,t*t)}),s.sound("clang",{x:mid,loud:.9}),s.sound("yelp",{by:a,x:a.x}),s.burst(mid,
a.y-24*u,["#fff3c4","#ffd166","#ffffff"],14,26*u,1.6*u),s.react("ouch");let poles=all2.map((p,i)=>{let l=new Lance(s,p);return l.dir=i?-1:1,l.show(mid+(i?14:-14)*u,p.y-24*u,.2),l}),
land2=poles.map((l,i)=>l.fly(mid+(i?41:-41)*u,a.y-2*u,1100,{high:74,a:Math.PI*4}).then(()=>s.sound("clatter",{x:l.x,loud:.6})));await s.all([...land2,...all2.map((p,i)=>tell2(p,x=>x.
fall((i?1:-1)*230,-260)))]);for(let[i,p]of all2.entries())p.dir=i?-1:1,p.loop("idle");await s.wait(500);for(let i=0;i<6;i++){let p=all2[i%2];await tell2(p,x=>x.play("honk",{rate:1.7+
i*.35})),p.loop("idle")}await s.wait(900),await s.all(all2.map((p,i)=>tell2(p,async x=>{await x.walk(poles[i].x-(i?-1:1)*32*u),x.dir=i?-1:1;let up=x.play("picks");await x.wait(460),
poles[i].hide(),await up,await x.play("sheathe"),x.dir=i?1:-1,await x.act("snubbed")})))}}),vee:kind("gus",3,{play:async s=>{let c=crew(s,7),{all:all2,tell:tell2}=c,u=s.u,d=s.side(
200*u),spots2=await line(s,c,62,()=>d,34),n=all2.length,lead=all2[n>>1],flock=[lead,...all2.filter(p=>p!==lead).sort((a2,b2)=>Math.abs(a2.x-lead.x)-Math.abs(b2.x-lead.x))],v=lead.view,
floor2=lead.y,wing2=n>>1,high=Math.max(v.y0+(58+wing2*20)*u,floor2-150*u),out2=(60+wing2*44)*u,slot=(i,k2)=>[-k2*Math.ceil(i/2)*44*u,(i%2?-1:1)*Math.ceil(i/2)*20*u];s.says(lead,"Ho\
nk.",900,{as:"honk"}),await s.wait(700);let x=lead.x,y=floor2-70*u,k=d,done2=!1,up=flock.map((p,i)=>tell2(p,async q=>{await q.wait(i*240),await q.play("takeoff"),q.air=!0,q.on="",q.
loop("fly");let[x0,y0]=[q.x,q.y];await q.over(1100,t=>{let[a2,b2]=slot(i,k);q.x=lerp(x0,x+a2,ease(t)),q.y=lerp(y0,y+b2,ease(t))}),await q.every(()=>{let[a2,b2]=slot(i,k);return q.x=
x+a2,q.y=y+b2+Math.sin(now()/300+i)*1.5*u,q.dir=k,done2}),await q.over(900+i*160,((a2,b2)=>t=>{q.x=lerp(a2,spots2[all2.indexOf(q)],ease(t)),q.y=lerp(b2,floor2,t*t)})(q.x,q.y)),q.land(
s.ground,q.x),await q.play("touchdown"),q.loop("idle")}));await s.wait(1500+n*240);let pass=async(from,to,y0,y1,dir)=>{k=dir;let ms=Math.abs(to-from)/u/165*1e3,said3=0;await s.carry(
ms,t=>{if(x=lerp(from,to,t),y=lerp(y0,y1,ease(t)),t*ms>300+said3*330&&x>v.x0&&x<v.x1){let p=flock[said3%n];s.sound("honk",{by:p,x:p.x,pitch:1.05-said3%n*.06,loud:.45}),said3++}})},
a=v.x0-out2,b=v.x1+out2;await pass(x,d>0?b:a,y,high,d),await s.wait(120),await pass(d>0?b:a,d>0?a:b,high,high,-d),await s.wait(120),await pass(d>0?a:b,spots2[n>>1]-d*60*u,high,floor2-
80*u,d),done2=!0,await s.all(up),s.says(lead,"Honk.",1e3,{as:"honk"}),await s.wait(1200)}}),heist:kind("gus",4,{longest:9e4,play:async s=>{let c=crew(s,5),{all:all2,tell:tell2}=c,u=s.
u,g=s.ground,side2=s.pet.x>(g.x0+g.x1)/2?1:-1,spots2=await line(s,c,58,i=>i%2?1:-1,34),thief=side2>0?all2.at(-1):all2[0],watch2=all2.filter(p=>p!==thief),end=side2>0?g.x1-thief.half-
4*u:g.x0+thief.half+4*u,far3=side2>0?g.x0+thief.half+4*u:g.x1-thief.half-4*u;for(let d of[1,-1,1])all2.forEach((p,i)=>p.dir=i%2?d:-d),await s.wait(520);s.says(watch2[1],"Psst. Now.",
1100,{as:"mutter"}),await s.wait(900);let seen3=new Set,safe=!1;for(let[i,p]of watch2.entries())tell2(p,x=>{let next=now()+i*300;return x.every(()=>(now()>next&&!seen3.has(x)&&(next=
now()+rnd4(700,1500),x.dir=-x.dir),safe))});let job=tell2(thief,async x=>{await x.walk(end,"sneak"),await x.duck(),s.sound("rummage",{x:end,loud:.5}),s.sound("rustle",{x:end,loud:.5}),
x.item="gift",await x.wait(1200),await x.rise(),x.loop("carry",{rate:.01,item:"gift"}),await x.wait(500),await x.walk(far3,"carry"),await x.duck(),x.item=null,await x.wait(700),s.sound(
"thump",{x:far3,loud:.4}),await x.wait(900),await x.rise(),safe=!0},6e4);s.tick(()=>{if(safe)return!1;if(thief.player.id==="carry")for(let p of watch2)!seen3.has(p)&&Math.abs(p.x-thief.
x)<50*u&&(seen3.add(p),s.says(p,one(["Nice weather.","I saw nothing.","What goose?","La la la."]),1300,{as:"mutter"}),p.dir=-Math.sign(thief.x-p.x)||1);return!0}),await job,await s.
all([tell2(thief,x=>x.walk(side2>0?spots2[0]-58*u:spots2.at(-1)+58*u,"run")),...watch2.map(p=>tell2(p,async x=>void(x.dir=-side2)))]),await s.wait(300),s.says(thief,"What present?",
1300,{as:"honk"}),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*140).then(()=>x.act("laugh"in x.pack.states?"laugh":"tickle")))))}}),wall:kind("brick",3,{play:async s=>{let c=crew(
s,7),{all:all2,tell:tell2}=c,u=s.u,n=all2.length,gap=37,low=Math.ceil((Math.sqrt(8*n+1)-1)/2),spots2=await line(s,c,gap,()=>1,40),first=n-low>>1,base=all2.slice(first,first+low),rest=[
...all2.slice(0,first),...all2.slice(first+low)],floor2=s.pet.y,step=31*u,rows3=[base.map((p,i)=>[p,spots2[first+i]])];for(;rest.length;){let under2=rows3.at(-1),now_=rest.splice(0,
Math.max(1,under2.length-1));rows3.push(now_.map((p,i)=>[p,(under2[i][1]+(under2[i+1]||under2[i])[1])/2]))}let down2=!1,up=[];for(let[r,list2]of rows3.entries())if(r)for(let[p,x]of list2){
let on2=!1;for(up.push(tell2(p,async q=>{await q.walk(clamp3(x,...q.range()),"run").catch(()=>{}),await hop(q,x,floor2-r*step,22*u,560),q.dir=1,q.loop("stare"),on2=!0,await q.every(
()=>down2),await q.fall((x<(spots2[0]+spots2.at(-1))/2?-1:1)*rnd4(140,240),-rnd4(180,300)),q.loop("idle")}));!on2;)await s.wait(50);s.sound("clang",{by:p,x,loud:.5,pitch:.9+r*.1}),
await s.wait(260)}for(let[p]of rows3[0])p.loop("stare");await s.wait(500),s.says(rows3.at(-1)[0][0],"Solid.",1300),await s.wait(1900);let nose=s.pickOne("sneezes",base),ah=tell2(nose,
x=>x.play("sneeze",{rate:.8}));await s.wait(900),down2=!0,s.sound("boom",{x:nose.x,loud:.6}),s.sound("clatter",{x:nose.x,loud:.7}),s.shake(4),s.react("ouch"),await s.all([ah,...up]);
let again=[...all2].sort((p,q)=>p.x-q.x),far3=(n-1)/2*52*u+30*u,mid=clamp3((spots2[0]+spots2.at(-1))/2,s.ground.x0+far3,Math.max(s.ground.x0+far3,s.ground.x1-far3));await s.all(again.
map((p,i)=>tell2(p,x=>x.walk(clamp3(mid+(i-(n-1)/2)*52*u,...x.range())))));for(let p of all2)p.dir=Math.sign(nose.x-p.x)||1,p.loop("stare");await s.wait(900),s.says(nose,"Sorry.",1500,
{as:"sad"}),await s.wait(1500)}}),shimmer:kind("rollo",3,{play:async s=>{let c=crew(s,7),{all:all2,tell:tell2}=c,u=s.u,n=all2.length,tints=["coral","amber","green","teal","blue","v\
iolet","pink"];await line(s,c,72,i=>i<n/2?1:-1,40);let end=!1,jumps=new Map(all2.map(p=>[p,[]]));for(let p of all2)tell2(p,async x=>{x.loop("idle"),await x.every(()=>{let l=jumps.get(
x),t=l.length?(now()-l[0].at)/l[0].ms:1;return x.lane=t<1?-l[0].high*u*hill(t):0,l.length&&t>=1&&l.shift(),end}),x.lane=0});let tint=(p,colour,i,ms,high)=>{p.player.bare=colour?{colour}:
null,jumps.get(p).push({at:now(),ms,high}),s.sound("pop",{x:p.x,loud:.4,pitch:.8+i*.14})},gap=420,k=0;for(let round7=0;round7<7;round7++){let go=round7%2?[...all2].reverse():all2;for(let[
i,p]of go.entries())tint(p,tints[k%tints.length],i,340,9),await s.wait(gap);k++,gap*=.7,round7<3&&await s.wait(gap)}all2.forEach((p,i)=>tint(p,tints[Math.round(i/Math.max(1,n-1)*(tints.
length-1))],i,620,20)),s.sound("tada",{loud:.5});for(let p of all2)s.burst(p.x,p.y-p.high,["#ff7a6b","#ffb84d","#6fd08c","#5aa9f0","#b48cf2"],10,34*u,1.6*u);await s.wait(1900);for(let[
i,p]of all2.entries())tint(p,null,n-i,340,6),await s.wait(150);await s.wait(400),end=!0,await s.wait(60),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*90).then(()=>x.act("laugh"in
x.pack.states?"laugh":"tickle")))))}}),street:kind("nook",3,{play:async s=>{let c=crew(s,8),{all:all2,tell:tell2}=c,u=s.u,n=all2.length;await line(s,c,56,()=>1,30);let night=!0,lit3=new Set,
homes=all2.map(p=>tell2(p,async x=>{x.loop("evening",{lit:!1}),await x.every(()=>(x.player.bare={lit:lit3.has(x)},!night)),x.player.bare=null},6e4));s.shade(.6),s.sound("cricket",{
loud:.4});let click=(p,on2)=>{on2?lit3.add(p):lit3.delete(p),s.sound("click",{by:p,x:p.x,loud:.6,pitch:on2?1.1:.9})};await s.wait(1300);for(let p of all2)click(p,!0),await s.wait(480);
await s.wait(700);let last=s.pickOne("last",all2);s.says(all2[0],"Evening.",1200,{as:"hm"}),await s.wait(1300),s.says(all2.at(-1),"Evening.",1200,{as:"hm"}),await s.wait(1500),s.sound(
"yawn",{by:all2[n>>1],x:all2[n>>1].x}),await s.wait(900);for(let p of all2)p!==last&&(click(p,!1),await s.wait(520));s.sound("cricket",{loud:.4}),await s.wait(1600),s.says(all2.find(
p=>p!==last),"Psst. Your light.",1500,{as:"grumble"}),await s.wait(1700),click(last,!1),await s.wait(1300),s.shade(0),night=!1,await s.all(homes),await s.all(all2.map((p,i)=>tell2(
p,x=>x.wait(i*120).then(()=>x.act("waking")))))}}),tempest:kind("nimbo",3,{play:async s=>{let c=crew(s,6),{all:all2,tell:tell2}=c,u=s.u,n=all2.length,spots2=await line(s,c,62,()=>1,
40),mid=(spots2[0]+spots2.at(-1))/2,floor2=s.pet.y,v=s.pet.view,high=Math.min(96,(floor2-v.y0)/u-62),phase="up",mad=!1,fly=all2.map((p,i)=>tell2(p,async x=>{let off=(i-(n-1)/2)*27*
u,lift=(i%2?12:0)*u;x.row=i%2?1:2,x.air=!0,x.on="",x.loop("pour"),s.sound("wisp",{by:x,x:x.x,loud:.5}),await x.over(1500+i*120,((a,b)=>t=>{x.x=lerp(a,mid+off,ease(t)),x.y=lerp(b,floor2-
high*u-lift,ease(t))})(x.x,x.y)),await x.every(()=>{let w=now()/420;return x.x=mid+off+Math.sin(w)*2*u,x.y=floor2-high*u-lift+Math.sin(w*1.3+i)*1.2*u,mad!==(x.player.id==="storm")&&
x.loop(mad?"storm":"pour",{high:!0}),phase==="down"}),x.loop("pour"),await x.over(1300+i*120,((a,b)=>t=>{x.x=lerp(a,spots2[i],ease(t)),x.y=lerp(b,floor2,ease(t))})(x.x,x.y)),x.land(
s.ground,x.x),x.row=0,x.loop("idle")},6e4));await s.wait(1900+n*120),s.shade(.35);let wide2=Math.max(150*u,(spots2.at(-1)-spots2[0])*1.1),rain2=k=>{for(let i=0;i<k;i++)s.bit(mid+rnd4(
-.5,.5)*wide2,floor2-(high+rnd4(0,10))*u,{color:one(["#7fc4ff","#a8dcff","#5aa6ee"]),size:1.6*u,to:[[-6*u,high*u,.9]],ms:rnd4(420,640),easing:"ease-in"})};s.sound("rain",{by:s.pet,
x:mid,loud:.6});for(let i=0;i<9;i++)rain2(3+i*1.5),await s.wait(150);s.react("warn"),mad=!0;for(let i=0;i<3;i++){let x0=mid+rnd4(-.35,.35)*wide2,bolt=s.prop(zigzag(Math.round(high)-
4),x0,floor2);s.sound("zap",{by:s.pet,x:x0,loud:.6}),s.burst(x0,floor2-2*u,["#fff3a8","#ffd84d"],8,16*u,1.4*u),rain2(8),await s.wait(170),bolt.away(120),await s.wait(230),s.sound("\
thunder",{by:s.pet,x:x0,loud:.7}),s.shake(3),s.react("ouch",{most:2});for(let j=0;j<7;j++)rain2(15),await s.wait(130)}mad=!1;for(let i=8;i>0;i--)rain2(i),await s.wait(150);s.shade(
0),phase="down",await s.all(fly),s.sound("tada",{loud:.4}),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*110).then(()=>x.act("party",{rate:1.2})))))}}),fountains:kind("moby",3,{play:async s=>{
let c=crew(s,6),{all:all2,tell:tell2}=c,n=all2.length;await line(s,c,78,()=>s.pet.dir,44),s.sound("fanfare",{loud:.4}),await s.wait(900);let blow=(p,rate=1.25)=>tell2(p,x=>x.play("\
spout",{at:10,rate}).then(()=>x.loop("idle"))),turn2=async(list2,ms,rate)=>{let l=[];for(let[i,p]of list2.entries())l.push(blow(p,rate)),i<list2.length-1&&await s.wait(ms);await s.
all(l)};await turn2(all2,520,1.3),await turn2([...all2].reverse(),380,1.5);let mid=(n-1)/2,far3=[...new Set(all2.map((_,i)=>Math.abs(i-mid)))].sort((a,b)=>b-a);for(let k of far3){let l=all2.
filter((_,i)=>Math.abs(i-mid)===k).map(p=>blow(p,1.7));await s.wait(1250),k===far3.at(-1)&&await s.all(l)}s.sound("drumroll",{loud:.4}),await s.wait(900);let big=all2.map(p=>tell2(
p,x=>x.play("spout",{at:10,rate:.8,big:1.45}).then(()=>x.loop("idle"))));await s.wait(500),s.sound("tada",{loud:.6}),s.react("gotcha"),await s.all(big),await s.all(all2.map((p,i)=>tell2(
p,x=>x.wait(i*90).then(()=>x.act("party",{rate:1.2})))))}}),taller:kind("cobble",2,{longest:9e4,play:async s=>{let c=crew(s,4),{all:all2,tell:tell2}=c,n=all2.length,half2=Math.ceil(
n/2);await line(s,c,58,i=>i<half2?1:-1,34),s.shade(.5);let teller3=null,big=0,over6=!1,fire2=all2[half2-1],sits=all2.map(p=>tell2(p,async x=>{x.player.bare={hush:!0,cold:x!==fire2},
x.loop("tale"),await x.every(()=>{let hush=teller3!==x;return(x.player.bare?.hush!==hush||x.player.bare?.big!==big)&&(x.player.bare={hush,big,cold:x!==fire2}),over6}),x.player.bare=
null},8e4));s.sound("fire",{x:fire2.x,loud:.5}),await s.wait(1500);for(let i=0;i<4;i++)teller3=all2[i%n],big=i,s.says(teller3,["I met a dragon once. THIS big.","Mine was as big as \
a house.","Mine ate the house.","Mine ate yours."][i],2300,{as:i%2?"grunt":"hello",pitch:1-i*.05}),await s.wait(2700);teller3=null,await s.wait(1300),s.says(all2[0],"It was a small\
 house.",2e3,{as:"mutter"}),await s.wait(2300),s.shade(0),over6=!0,await s.all(sits),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*100).then(()=>x.act("laugh"in x.pack.states?"la\
ugh":"tickle")))))}}),headcount:kind("mop",3,{longest:9e4,play:async s=>{let c=crew(s,6),{all:all2,tell:tell2}=c,u=s.u,n=all2.length,spots2=await line(s,c,54,i=>i?-1:1,66),first=all2[0],
last=all2[n-1],idle2=x=>x.loop(x.pick("quiet")),count3=async(who,others2)=>{s.says(who,"Is everybody here?",1700),await s.wait(1900);for(let[i,p]of others2.entries())s.says(who,`${i+
1}`,620,{pitch:.9+i*.06}),tell2(p,x=>x.act("nod",{rate:1.6}).then(()=>idle2(x))),await s.wait(760);await s.wait(500)};await count3(first,all2.slice(1)),s.says(first,"One of us is m\
issing!",2e3,{pitch:1.2}),await s.wait(500),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*70).then(()=>x.act("scared",{rate:1.3})))));let[a,b]=[all2[1],all2[2]],mid=(spots2[1]+spots2[2])/
2,near6=Math.min(23*u,(spots2[2]-spots2[1])/2);s.says(a,"Hello?",1300),setTimeout(()=>s.open&&s.says(b,"Hello?",1300,{pitch:1.15}),700),await s.all(all2.map((p,i)=>tell2(p,async x=>{
await x.wait(i*90),await x.walk(clamp3(spots2[i]+(p===a?-14:p===b?14:i?26:-22)*u,...x.range())),idle2(x),!(p!==a&&p!==b)&&(await x.walk(p===a?mid-near6:mid+near6),idle2(x))}))),s.sound(
"knock",{x:mid,loud:.6}),await s.all([a,b].map(p=>tell2(p,x=>x.act("scared",{rate:1.6})))),s.says(a,"Found one!",1500),await s.wait(500),s.says(b,"Found one!",1500,{pitch:1.15}),await s.
wait(1700),await s.all(all2.map((p,i)=>tell2(p,async x=>{await x.walk(spots2[i]),x.dir=p===last?-1:1,idle2(x)}))),await count3(last,all2.slice(0,-1).reverse()),await tell2(first,async x=>{
x.dir=-1,idle2(x),await x.wait(500),await x.play("lamp"),idle2(x)}),s.says(first,"There you are. Now we are all here!",2300),await s.wait(900),s.sound("tada",{loud:.5}),await s.all(
all2.map((p,i)=>tell2(p,x=>x.wait(i*90).then(()=>x.act("party",{rate:1.2})))))}}),yawns:kind("noodle",3,{longest:9e4,play:async s=>{let c=crew(s,7),{all:all2,tell:tell2}=c,n=all2.length;
await line(s,c,62,()=>1,40);let down2=0,up=!1,naps=all2.map((p,i)=>tell2(p,async x=>{x.loop("idle"),await x.wait(700+i*420),await x.play("yawn"),await x.wait(300),x.loop("sleep"),down2++,
await x.every(()=>up)},8e4));for(;down2<n;)await s.wait(100);s.shade(.45),s.sound("cricket",{loud:.4}),await s.wait(2600);let say2=async(i,text2,ms,as="hm")=>{s.says(all2[i%n],text2,
1700,{as}),await s.wait(ms)};await say2(0,"Are you asleep?",2100);for(let i=1;i<n;i++)await say2(i,i<n-1?"Yes.":"Me too.",i<n-1?900:2300);await say2(0,"Good.",2200),s.sound("cricke\
t",{loud:.4}),await s.wait(1800),s.shade(0),s.sound("tada",{loud:.25,pitch:1.3}),await s.wait(1e3),await say2(1,"Is it morning?",2100),await say2(n-1,"Five more minutes.",2e3,"mutt\
er"),await say2(0,"Ten.",1500,"mutter"),await say2(1,"Until spring.",2400,"mutter"),up=!0,await s.all(naps),await s.all(all2.map((p,i)=>tell2(p,x=>x.wait(i*160).then(()=>x.act("wak\
ing")))))}})};var rnd5=(a,b)=>a+Math.random()*(b-a),has5=(p,state)=>!!p.pack.states[state],heavy2=p=>p.pack.heavy||0;var runs2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,sneaks=p=>p.pack.moves.sneak||p.pack.moves.walk,beside2=(p,q,k=.95)=>(p.half+q.half)*k,face5=(p,x)=>{p.dir=x<p.x?
-1:1},grumble=p=>p.act(has5(p,"snubbed")?"snubbed":"failed",{rate:1.2}),innocent=async(s,p,away3,ms)=>{p.dir=away3,p.loop(p.pick("quiet"));for(let t=0;t<ms;t+=380)s.bit(p.x+p.dir*p.
half*.8,p.y-p.high,{text:one(["♪","♫"]),color:one(["#ffd45e","#6cc4ec","#ff7f8f"]),size:12+4*s.u,ms:1e3,to:[[p.dir*6*s.u,-12*s.u,1],[p.dir*14*s.u,-28*s.u,0]]}),await s.wait(Math.
min(380,ms-t))},roomy=(q,[a,b])=>q.x-a>b-q.x?-1:1,PESKY={block:{lead:p=>has5(p,"block")&&!!p.pack.pranks?.block,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.
range();if(!g)return;let d=q.x<p.x?1:-1,room2=Math.min((b-a)/2,130*u),x0=clamp3(p.x,a+room2,b-room2),start=x0-d*room2,gap=q.half+30*u;aside(s,Math.min(start-d*q.half,x0+d*room2),Math.
max(start-d*q.half,x0+d*room2));let near6=x0-d*(gap+44*u),ready=g.do(x=>come(x,s,clamp3(x.x,Math.min(start,near6),Math.max(start,near6))));if(await s.walk(x0,"run"),p.dir=-d,p.loop(
p.pick("quiet")),await s._(ready),await s._(g.do(x=>x.walk(x0-d*(gap+22*u)))),p.loop(p.pick("block")),await s._(g.do(x=>x.walk(x0-d*gap))),!g.here)return;if(g.do(x=>(x.dir=d,x.loop(
x.pick("waiting")))),await s.wait(900),s.say("No.",1400),s.shot([p,q]),await s.wait(1200),s.endShot(),heavy2(q)>heavy2(p)){let far3=x0+d*Math.max(0,room2-p.half),m={...q.pack.moves.
walk,rate:.7};p.loop(has5(p,"unmoved")?p.pick("unmoved"):p.idle());let going=!0,goes=g.do(x=>x.stride(far3-d*beside2(p,q,1.12),m).then(()=>going=!1),12e3);await s._(until2(p,()=>(p.
x=clamp3(d>0?Math.max(p.x,q.x+beside2(p,q,1.12)):Math.min(p.x,q.x-beside2(p,q,1.12)),a,b),Math.random()<.25&&s.bit(p.x+d*p.half*.6,p.y,{color:"#cfc8d4",size:3*u,to:[[d*8*u,-6*u,0]],
ms:400}),!going||!g.here),12e3)),await s._(goes),g.do(x=>x.act("done",{rate:1.3})),await s._(p.act("failed"));return}let tall=p.pack.anims.tall?"tall":p.pick("block"),crouch=g.do(async x=>{
await x.walk(x0-d*(gap+26*u)),x.dir=d,x.loop(x.idle()),await x.wait(450)});if(await s._(crouch),!g.here)return;let grown2=s.play(tall),hits=g.do(async x=>{await x.wait(260);let xa=x.
x,ya=x.y;x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(430,t=>{x.x=lerp(xa,x0-d*beside2(p,q,.8),t),x.y=ya-46*u*Math.sin(t*Math.PI/2)}),s.burst(x.x+d*x.half/2,x.y-x.high/2,["\
#ffd45e","#ffffff"],10,34*u,2*u),x.on=s.ground.key,await x.fall(-d*150,-120,s.ground.key),await x.act("failed",{rate:1.2})},14e3);await s._(grown2),p.dir=-d,p.loop(p.pick("block")),
await s._(hits),g.here&&g.do(x=>x.walk(start-d*40*u)),await s.wait(700),await s.walk(x0+d*rnd5(50,110)*u)}},unplug:{lead:p=>has5(p,"snip")&&!!p.pack.pranks?.unplug,with:p=>!!p.pack.
charges,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,C2=q.pack.charges,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;let d=roomy(q,[a,b]),bank=C2.at*q.cell,spot2=bank+30*u,lurk=spot2+
40*u,x0=clamp3(q.x,d>0?a:Math.min(b,a+lurk),d>0?Math.max(a,b-lurk):b);aside(s,Math.min(x0-d*q.half,x0+d*lurk),Math.max(x0-d*q.half,x0+d*lurk));let rate=.8,at4=f=>f/q.pack.fps(C2.play)/
rate*1e3,snip=p.pick("snip"),to=clamp3(x0+d*lurk,a,b),t0=0,off=!1,full=!1,charging=g.do(async x=>{if(x.key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=d,x.loop(x.idle()),
await until2(x,()=>Math.abs(p.x-to)<70*u&&!p.air,6e3),t0=now(),x.play(C2.play,{rate}),await until2(x,()=>off||now()-t0>at4(C2.to),2e4),!off){full=!0;return}await x.play(C2.cut,{skip:!0,
rate:1.6}),face5(x,p.x)},4e4);if(Math.abs(p.x-to)>5&&((p.x-q.x)*d<0?await s.jump(s.ground,to,{high:q.high+20*u}):await s.walk(to,"run")),await s._(until2(p,()=>t0||!g.here,9e3)),!g.
here)return;let near6=1600;await innocent(s,p,d,Math.max(400,at4(C2.from)-(now()-t0)-near6)),p.dir=-d,p.loop(sneaks(p).id,{rate:2});let[from,close]=[p.x,clamp3(x0+d*spot2,a,b)];await s.
carry(near6,t=>p.x=lerp(from,close,t)),p.loop(p.idle()),await s._(until2(p,()=>now()-t0>at4(C2.from+4),3e3));let done2=s.play(snip);if(await s.wait(17/p.pack.fps(snip)*1e3),!g.here)
return;if(full){await s._(done2),await s._(grumble(p));return}off=!0;let picture5=q.pack.thing(C2.item),it=s.prop(picture5,x0+d*bank,s.ground.y,"pxm-front"),place=(x,y,tilt=0)=>{it.
el.style.transformOrigin="50% 100%",it.el.style.transform=`translate(${crisp(x-picture5.w*u/2)}px,${crisp(y-picture5.h*u)}px) rotate(${tilt}rad) scaleX(${q.pack.faces*d})`},by=null,
held2=0,here=[x0+d*bank,s.ground.y],rest=[...here];place(...here),s.tick(()=>{if(by){carried(it.el,by),held2=Math.min(1,held2+.05);let k=ease(held2);here=[lerp(rest[0],by.x+by.dir*
(by.half+5*u),k),lerp(rest[1],by.y-by.pack.body.h*by.cell*.2,k)]}return place(...here),!0}),s.burst(x0+d*(bank-10*u),s.ground.y-5*u,["#ffe168","#ffffff"],12,30*u,2*u),s.shot([p,q],
it),await s._(done2);let got=s.play(snip,{rate:1.3});if(await s.wait(24/p.pack.fps(snip)/1.3*1e3),by=p,await s._(got),s.endShot(),await s._(p.stride(clamp3(x0+d*(lurk+30*u),a,b),{...p.
pack.moves.walk,rate:1.5})),p.dir=-d,p.loop(p.idle()),await s._(charging),!g.here)return it.away();await s._(g.do(async x=>{await x.walk(p.x-d*(beside2(p,x)+34*u),"run"),face5(x,p.
x),await x.act(has5(x,"shout")?"shout":"kick",{rate:1.2}),x.loop(x.pick("waiting"))})),s.say("It was blinking.",1700),await s.wait(1400);let end=[q.x+d*q.apart(C2.item),s.ground.y];
s.play(snip,{rate:1.6}),await s.wait(14/p.pack.fps(snip)/1.6*1e3),by=null;let start=[...here];await s.carry(480,t=>{here=[lerp(start[0],end[0],t),lerp(start[1],end[1],t)-34*u*hill(
t)]}),await s._(g.do(async x=>{face5(x,end[0]);let id=x.pick("take"),up=x.play(id,{item:C2.item});await x.wait(60),it.away(0),await up})),g.do(x=>grumble(x)),await s._(p.act("done"))}},
soak:{lead:p=>has5(p,"pour")&&!!p.pack.pranks?.soak,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),likes=!!q.pack.loves?.includes("rain"),stays=likes||has5(q,"wet");
if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let[a,b]=q.range();stays&&aside(s,q.x-q.half,q.x+q.half);let wet=!1,soaked=!1,over6=!1,under2=g.do(async x=>{if(x.
loop(x.idle()),await until2(x,()=>wet||over6,8e3),await x.wait(500),likes){x.loop(x.pick("party")),await until2(x,()=>over6,12e3);return}if(stays){x.loop(x.pick("unmoved"in x.pack.
states?"unmoved":"quiet")),await x.wait(1500),await x.act("wet"),soaked=!0;return}await x.act("scared",{rate:1.4});let d=roomy(x,[a,b]);for(let i=0;i<2;i++,d=-d)await x.stride(clamp3(
x.x+d*rnd5(130,190)*u,a,b),runs2(x)),x.loop(x.pick("quiet")),await x.wait(700);soaked=!0,await x.act("failed",{rate:1.1})},3e4),top2=()=>Math.max(p.high+4*u,q.y-q.high-20*u),[xa,ya]=[
p.x,p.y];face5(p,q.x),p.air=!0,p.on="",p.loop(p.pack.moves.fly?.id||p.pick("leap")),await s.carry(1100,t=>{let k=ease(t);p.x=lerp(xa,q.x,k),p.y=lerp(ya,top2(),Math.min(1,k*1.25))}),
p.loop(p.pick("pour")),s.every(45,()=>{if(!wet||over6)return;let x=p.x+rnd5(-.7,.7)*p.half,on2=Math.abs(x-q.x)<q.half*.9,y1=on2&&!q.air?q.y-q.high*rnd5(.75,.95):s.ground.y;s.bit(x,
p.y-2*u,{color:one(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*u,ms:330,to:[[0,y1-p.y,1]],easing:"ease-in"}),Math.random()<.4&&s.bit(x,y1,{color:"#c8ecff",size:1.6*u,delay:330,ms:220,to:[
[rnd5(-6,6)*u,-5*u,0]]})}),wet=!0,s.shotWhile(()=>!over6&&Math.abs(p.x-q.x)<q.half*.6,[p,q]);let t0=now(),most2=likes?3600:15e3;await s._(p.each(n=>(p.x+=(q.x-p.x)*(1-.86**Math.min(
n,4)),p.y+=(top2()-p.y)*.12,!g.here||now()-t0>most2||soaked&&now()-t0>2600))),likes||await s.wait(500),over6=!0;let side2=roomy(q,[a,b]),[xb,yb,xc]=[p.x,p.y,clamp3(q.x+side2*beside2(
p,q,1.4),a,b)];p.dir=side2,p.loop(p.pack.moves.fly?.id||p.pick("leap")),await s.carry(800,t=>{p.x=lerp(xb,xc,Math.min(1,ease(t)*1.3)),p.y=lerp(yb,s.ground.y,ease(t)**2)}),p.land(s.
ground,xc),p.loop(p.idle()),face5(p,q.x),likes?(g.do(x=>(face5(x,p.x),x.act("done"))),await s.wait(600),await s._(grumble(p))):(g.do(x=>(face5(x,p.x),grumble(x))),await s._(p.act("\
done"))),await s._(under2)}},shock:{lead:p=>!!p.pack.pranks?.shock&&has5(p,"kick"),mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==
p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let near6=p.x<q.x?-1:1,reach3=q.half*.6+40*u,side2=q.x+near6*reach3<a||q.x+near6*reach3>b?-near6:near6,spot2=clamp3(q.x+side2*reach3,
a,b);aside(s,Math.min(q.x-side2*q.half,spot2+side2*60*u),Math.max(q.x-side2*q.half,spot2+side2*60*u)),g.do(x=>(x.dir=-side2,x.loop(x.idle()))),side2!==near6?await s.jump(s.ground,clamp3(
spot2+side2*60*u,a,b),{high:q.high+20*u}):await s.walk(clamp3(spot2+side2*60*u,a,b)),p.dir=side2,s.every(170,()=>{on2&&s.bit(p.x+rnd5(-1,1)*p.half,p.y-rnd5(.2,1)*p.high,{color:one(
["#ffe168","#ffffff"]),size:2*u,ms:260,to:[[rnd5(-7,7)*u,rnd5(-7,7)*u,0]]})});let on2=!0;await s.play(p.pack.anims.fluff?"fluff":p.pick("tickle"),{rate:2.2}),await s._(p.stride(spot2,
{...sneaks(p),rate:1.8})),face5(p,q.x);let met=g.do(async x=>{face5(x,p.x),await x.act("hello",{rate:1.4})});await s._(met);let zap=async()=>{let id=p.pick("kick"),hit=s.play(id);return await s.
wait(13/p.pack.fps(id)*1e3),hit},first=zap();if(await s.wait(13/p.pack.fps(p.pick("kick"))*1e3),on2=!1,!g.here)return;if(q.pack.insulated){s.shot([p,q]),s.wait(900).then(()=>s.endShot()),
g.do(x=>x.loop(has5(x,"unmoved")?x.pick("unmoved"):x.pick("quiet"))),await s._(first),await s.wait(700),await s._(zap()),await s.wait(900),p.loop(p.pick("thinking")),await s.wait(1100),
s.burst(p.x,p.y-p.high*.4,["#ffe168","#ffffff"],18,44*u,2*u),await s._(p.fall(0,-520)),await s._(p.act("failed",{rate:1.1}));return}s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],
18,48*u,2*u),s.shot([p,q]),s.wait(420).then(()=>s.endShot());let hurt=g.do(async x=>{await x.fall(-side2*60,-640),await x.act("scared",{rate:1.3}),face5(x,p.x),await grumble(x)},14e3);
await s._(first),await s._(p.act("done",{rate:1.1})),p.loop(p.idle()),await s._(hurt)}},behind:{lead:p=>heavy2(p)<.5,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),
[a,b]=p.range();if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let gap=q.half+Math.max(p.half,p.reach)+10*u,mid=clamp3(q.x,a+gap,Math.max(a+gap,b-gap)),side2=p.
x<mid?-1:1;aside(s,mid-gap-p.half,mid+gap+p.half),await s._(g.do(async x=>{await x.walk(mid),x.dir=-side2,x.loop(x.idle())})),await s.walk(clamp3(mid+side2*(gap+30*u),a,b)),await s.
_(p.stride(clamp3(mid+side2*gap,a,b),{...sneaks(p),rate:1.6}));for(let i=0;i<3&&g.here;i++){face5(p,q.x),p.loop(p.idle()),await s.wait(450);let from=p.x,tap=s.carry(420,t=>p.x=from-
side2*14*u*hill(t));await s.wait(200);let x=q.x+side2*q.half*.7;if(s.burst(x,q.y-q.pack.body.h*q.cell*.5,["#ffffff"],5,14*u,2*u),i===2){g.do(z=>(z.dir=side2,z.loop(z.pick(has5(z,"u\
nmoved")?"unmoved":"quiet")))),await s._(tap);break}await s._(tap);let back7=side2;g.do(async z=>{z.loop(z.idle()),await z.wait(330),z.dir=back7,s.says(z,"?",1e3),z.loop(z.pick("th\
inking"))}),await s.jump(s.ground,clamp3(mid-side2*gap,a,b),{high:q.high+14*u}),side2=-side2,s.shot([p,q]),await innocent(s,p,side2,900),s.endShot()}g.here&&(p.dir=-side2,s.says(p,
"!",1e3),await s._(p.act("scared",{rate:1.3})),g.do(async x=>{await x.act(has5(x,"shout")?"shout":"kick",{rate:1.3}),await x.act("done",{rate:1.3})}),await s.wait(500),await s._(p.
stride(clamp3(p.x+side2*120*u,a,b),runs2(p))),await s._(p.act("done",{rate:1.2})))}},shove:{lead:()=>!0,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();
if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let d=roomy(q,[a,b]),far3=Math.min(132*u,Math.abs((d>0?b:a)-q.x)-p.half),gap=beside2(p,q,1.04),solid=heavy2(q)>
heavy2(p)+.2,x0=clamp3(q.x,a+(d>0?gap:0),b-(d>0?0:gap));aside(s,Math.min(x0-d*(gap+p.half),x0+d*(far3+gap)),Math.max(x0-d*(gap+p.half),x0+d*(far3+gap))),await s._(g.do(async x=>{await x.
walk(x0),x.dir=d,x.loop(x.idle())}));let at4=()=>q.x-d*gap;(q.x-p.x)*d<0?await s.jump(s.ground,at4(),{high:q.high+16*u}):await s.walk(at4());let push=async(ms,way)=>{let from=q.x;p.
dir=d,p.loop(p.pack.moves.walk.id,{rate:1.2}),s.shot([p,q]),s.wait(ms).then(()=>s.endShot()),await s.carry(ms,t=>{g.here&&(q.x=clamp3(from+d*way*ease(t),a,b),p.x=clamp3(at4(),a,b),
Math.random()<.3&&s.bit(way?q.x+d*q.half*.7:p.x-d*p.half*.6,p.y,{color:"#cfc8d4",size:3*u,ms:380,to:[[-d*8*u,-7*u,0]]}))})};if(solid){g.do(x=>x.loop(x.pick(has5(x,"unmoved")?"unmov\
ed":"quiet"))),await push(1700,0),g.do(x=>(x.dir=-d,x.loop(x.pick("quiet")))),p.loop(p.pick("quiet")),await s.wait(900),await push(1300,0),await s._(p.act("failed")),g.do(x=>x.act(
"done",{rate:1.3})),await s.wait(1200);return}for(let i=0;i<2&&g.here;i++)await push(700,far3/3),g.do(async x=>{await x.wait(250),x.dir=-d,i&&s.says(x,"?",1e3),x.loop(x.pick("quiet")),
await x.wait(1e3),x.dir=d,x.loop(x.idle())}),await s._(p.stride(clamp3(p.x-d*30*u,a,b),{...p.pack.moves.walk,rate:1.6})),await innocent(s,p,-d,900),await s._(p.stride(clamp3(at4(),
a,b),{...sneaks(p),rate:2}));if(!g.here)return;let over6=g.do(async x=>{await x.jump(s.ground,clamp3(p.x-d*beside2(p,x,1.3),a,b),{high:p.high+18*u}),face5(x,p.x),x.loop(x.idle())});
await s.wait(180);let x1=p.x;s.carry(700,t=>p.x=clamp3(x1+d*54*u*ease(t),a,b)),p.dir=d,await s._(p.act("slip")),await s._(over6),g.do(x=>x.act("done",{rate:1.1})),await s._(grumble(
p))}}};var rnd6=(a,b)=>a+Math.random()*(b-a),has6=(p,state)=>!!p.pack.states[state],runs3=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,secs2=(p,id)=>p.pack.total(id)/p.pack.fps(
id),near=(p,q,k=1)=>(p.half+q.half)*k,face6=(p,x)=>{p.dir=x<p.x?-1:1},sulk=p=>p.act(has6(p,"snubbed")?"snubbed":"failed",{rate:1.2}),roomy2=(p,x=p.x)=>{let[a,b]=p.range();return x-
a>b-x?-1:1},stage=(p,q,gap,to=0)=>{let[a,b]=p.range(),side2=to||roomy2(p),free=Math.max(0,b-a-gap)/2,[lo,hi]=side2>0?[a,Math.max(a,b-gap)]:[Math.min(b,a+gap),b],edge3=Math.min(free,
60*p.world.unit);return[side2,clamp3(p.x,lo+Math.min(edge3,(hi-lo)/2),hi-Math.min(edge3,(hi-lo)/2))]},says=(s,x,y,text2,color="#ffd23f",size2=15,ms=900)=>s.bit(x,y,{text:text2,color,
size:size2,ms,to:[[0,-8,1],[0,-10,1],[0,-14,0]]}),over=p=>[p.x,p.y-p.high-14*p.world.unit],poof=(s,x,y,size2=1,colours=["#ffffff","#e4d3ff","#b496f5"])=>{s.world.sounds.effect("pop",
{x});for(let i=0;i<22;i++)s.bit(x+rnd6(-9,9)*s.u*size2,y+rnd6(-9,9)*s.u*size2,{color:one(colours),size:rnd6(4,9)*s.u,ms:rnd6(420,800),to:[[rnd6(-20,20)*s.u*size2,rnd6(-22,8)*s.u*size2,
0]]})},piece=(s,pic3,by,k=by.cell)=>{let p=s.prop(pic3,-999,-999,"",{cell:k}),it={x:-999,y:-999,turn:0,flip:!1,over:!1,size:1,by,pic:pic3,k,el:p.el,away:ms=>(it.gone=!0,p.away(ms))};
return s.tick(()=>it.gone?!1:(it.follow?.(),it.by&&carried(p.el,it.by),p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(it.x-pic3.w*k/2)}px,${crisp(it.
y-pic3.h*k)}px) rotate(${it.turn}rad) scale(${it.flip?-it.size:it.size},${it.size})${it.over?" translateY(-100%) scaleY(-1)":""}`,!0)),it},bounds=(P,l)=>{let[x0,y0,x1,y1]=[P.W,P.H,
0,0];for(let px of l)px.forEach((c,i)=>{if(!c)return;let x=i%P.W,y=Math.floor(i/P.W);[x0,y0,x1,y1]=[Math.min(x0,x),Math.min(y0,y),Math.max(x1,x),Math.max(y1,y)]});return[x0,y0,x1-x0+
1,y1-y0+1]},release=(s,p)=>{let P=p.pack,{id,without:bare2}=P.rider,dress=P.dress(p.wears,p.colour),base={...dress,shadow:!1},idle2=P.states.idle[0],a=P.draw(idle2,0,base),b=P.draw(
idle2,0,{...base,[bare2]:1}),[hx,hy,hw,hh]=bounds(P,[a.map((c,i)=>c!==b[i]&&(c||b[i]))]),[x0,y0,w,h]=bounds(P,[0,2,4].flatMap(f=>[P.draw(id,f,{...base,fly:1}),P.draw(id,f,{...base,
open:1,eye:"mad"})])),cut=o=>P.draw(id,Math.floor(now()/60),{...base,...o}).filter((_,i)=>{let x=i%P.W,y=Math.floor(i/P.W);return x>=x0&&x<x0+w&&y>=y0&&y<y0+h}),home=()=>[p.x+facing(
p)*(hx+hw/2-P.feet.x)*p.cell,p.y-(P.feet.y-hy-hh)*p.cell],it=piece(s,{w,h,px:cut({})},p),way=P.faces||1;Object.assign(it,{dir:p.dir,fly:0,eye:"open",open:0}),[it.x,it.y]=home();let wear=on2=>{
p.player.dress=on2?{...P.dress(p.wears,p.colour),[bare2]:1}:P.dress(p.wears,p.colour),p.player.redraw=!0};wear(!0),s.risks.push(()=>wear(!1));let last="";return s.tick(()=>{if(it.gone)
return!1;it.flip=it.dir!==way;let key=[it.fly&&Math.floor(now()/60),it.eye,it.open].join();return key!==last&&(last=key,paint(it.el,w,h,cut({fly:it.fly,eye:it.eye,open:it.open}))),
!0}),it.to=async(to,ms=500,high=14)=>{ms>250&&s.sound("flap",{x:it.x,loud:.5});let at4=typeof to=="function"?to:()=>to,[xa,ya]=[it.x,it.y];it.fly=1,Math.abs(at4()[0]-xa)>4&&(it.dir=
at4()[0]<xa?-1:1),await s.carry(ms,t=>{let[x,y]=at4(),k=ease(t);it.x=lerp(xa,x,k),it.y=lerp(ya,y,k)-high*s.u*hill(t)})},it.tweet=(text2="TWEET!")=>{it.open=1,s.sound(text2==="♪"?
"song":"alarm",{x:it.x,by:p}),text2==="Mine!"?s.says({get x(){return it.x},get y(){return it.y-h*p.cell}},text2,1100):says(s,it.x,it.y-h*p.cell-6*s.u,text2),s.wait(420).then(()=>it.
open=0)},it.back=async()=>{it.eye="open",await it.to(home,700,22),wear(!1),it.away(0)},it},peck=async(s,bird,at4,d)=>{let[x,y]=at4();bird.dir=d,bird.eye="mad",await bird.to([x-d*16*
s.u,y-8*s.u],200,0),bird.dir=d,await bird.to(at4,110,0),s.world.sounds.effect("knock",{x}),s.burst(x+d*5*s.u,y-6*s.u,["#ffd23f","#ffffff"],7,16*s.u,2*s.u)},hatted=q=>{let on2=q.wears;
(!single(q)||!headOf(q))&&(on2=one(hatsOf(q)));let bare2=without(q,on2);return{on:on2,bare:bare2,hat:hatPic(q,on2,bare2),wear:x=>q.costume(x===q.wears?void 0:x)}},headAt=(q,hat3)=>[
q.x+facing(q)*hat3.dx*q.cell,q.y-hat3.dy*q.cell],CARROT=sketch({o:"#5a2410",a:"#ff9a3d",b:"#e8702a",c:"#ffc27a"},".....oooo","..oooaaab","ooaacabab","oaaaababb",".oobaaabb","...ooo\
ooo"),SPARKS=["#ffe168","#ff9a3d","#ffffff","#c39bff"],SPELLS={tiny:async(s,x)=>{s.sound("slide",{x:x.x});for(let k of[.7,1.1,.5,.8,.36])x.size=k,await x.wait(90);return x.act("sca\
red",{rate:1.4}).then(()=>x.size<1&&x.loop(x.pick("scared"))),async()=>{s.sound("whistle",{x:x.x});for(let k of[.6,.45,.85,.7,1.15,1])x.size=k,await x.wait(80)}},float:async(s,x)=>{
let y0=x.y;x.air=!0,x.on="",x.loop(x.pick("scared")),s.sound("ufo",{x:x.x});let up=0,on2=!0;x.over(900,t=>up=ease(t));let t0=now();return x.every(()=>(on2&&(x.y=y0-up*(46+5*Math.sin(
(now()-t0)/330))*s.u),!on2)),await x.wait(900),async()=>{on2=!1,await x.fall(0,0)}},carrot:async(s,x)=>{let it=piece(s,CARROT,x,s.u*1.15);return it.follow=()=>{let[a,b]=mouth(x);it.
flip=x.dir>0,it.x=a+x.dir*5*s.u,it.y=b},it.size=0,s.sound("boing",{x:x.x}),await x.over(260,t=>it.size=1.5*hill(t*.7)),it.size=1.2,x.act("scared",{rate:1.4}).then(()=>x.loop(x.pick(
"thinking"))),async()=>it.away(0)}},MISCHIEF={peck:{lead:p=>!!p.pack.pranks?.peck&&!!p.pack.rider,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let[a,
b]=p.range(),side2=q.x<p.x?-1:1,room2=near(p,q,1.3),x0=clamp3(p.x,a+(side2<0?room2:0),Math.max(a,b-(side2>0?room2:0)));aside(s,x0-p.half-(side2<0?q.half*2:0),x0+p.half+(side2>0?q.half*
2:0));let comes=g.do(async x=>{await come(x,s,clamp3(x0+side2*room2,...x.range()),"walk"),face6(x,x0),await x.act("hello",{rate:1.3}),x.loop(x.pick("quiet"))});await s.walk(x0),face6(
p,q.x),p.loop("idle"in p.pack.anims?"idle":p.idle()),await s._(comes);let bird=release(s,p),head2=()=>[q.x-Math.sign(q.x-bird.x||1)*q.half*.5,q.y-q.high*.8];bird.eye="mad",await bird.
to([bird.x,bird.y-16*u],350,0),await bird.to([q.x-side2*(q.half+12*u),q.y-q.high*.95],420,6),bird.dir=side2,bird.tweet(),await s.wait(900),bird.tweet(),await s.wait(700),s.eyes=()=>q.
x,s.react("notice"),await peck(s,bird,head2,side2),g.do(x=>x.loop(x.pick("scared"))),await peck(s,bird,head2,side2);let run2=!0,flees=g.do(async x=>{let d=side2;for(let i=0;i<3;i++){
let[c,e]=x.range(),to=d>0?e:c;i&&await x.jump(x.ground,clamp3(x.x+d*70*u,c,e),{high:34*u}),(p.x-x.x)*d>0&&(await x.stride(p.x-d*near(p,x,1.25),runs3(x)),await x.jump(x.ground,clamp3(
p.x+d*near(p,x,1.25),c,e),{high:p.high+16*u})),await x.stride(to,runs3(x)),d=-d}face6(x,p.x),x.loop(x.pick("scared"))},22e3);flees.then(()=>run2=!1),bird.fly=1;let next=now()+300,goes=()=>[
q.x-q.dir*(q.half*.6+7*u),q.y-q.high*.95];s.tick(()=>{if(!run2)return!1;let[x,y]=goes(),k=.16;return bird.dir=q.x<bird.x?-1:1,bird.x+=(x-bird.x)*k,bird.y+=(y+Math.sin(now()/70)*4*u-
bird.y)*k,now()>next&&Math.abs(x-bird.x)<26*u&&(next=now()+620,s.world.sounds.effect("knock",{x:bird.x}),s.burst(bird.x+bird.dir*8*u,bird.y-4*u,["#ffd23f","#ffffff"],6,16*u,2*u),Math.
random()<.3&&bird.tweet()),!0}),s.shotWhile(()=>run2&&!q.air&&Math.abs(q.x-bird.x)<q.half+22*u,[q],bird),s.passes=!0,await s._(flees),s.passes=!1,s.react("laugh");let top2=crownOf(
q);await bird.to(top2,420,12),bird.follow=()=>[bird.x,bird.y]=top2(),bird.fly=0,bird.eye="happy";for(let i=0;i<3;i++)bird.tweet("♪"),await s.wait(520);s.says(p,"?",1300);for(let d of[
-1,1])p.dir=d,p.loop(p.pick("quiet")),await s.wait(480);face6(p,q.x),s.says(p,"!",1e3),await s.wait(650),await s.walk(q.x-Math.sign(q.x-p.x)*near(p,q,1.02),"run"),face6(p,q.x),g.do(
x=>(face6(x,p.x),x.loop(x.pick("quiet")))),p.act("tap",{rate:1.2}),await s.wait(900),s.says(p,"Sorry!",1400),await s.wait(900),bird.follow=null,await bird.back(),p.loop(p.idle()),await s.
_(g.do(x=>x.act("tap",{rate:1.3})))}},nest:{lead:p=>!!p.pack.pranks?.nest&&!!p.pack.rider,with:p=>!!hatsOf(p).length,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),
{on:on2,bare:bare2,hat:hat3,wear}=hatted(q);if(!g||!hat3)return;let gap=near(p,q)+Math.max(hat3.w,20)*q.cell+40*u,[side2,x0]=stage(p,q,gap),at4=x0+side2*(p.half+14*u+hat3.w*q.cell/
2);aside(s,Math.min(x0-side2*p.half,x0+side2*(gap+q.half)),Math.max(x0-side2*p.half,x0+side2*(gap+q.half)));let taken=!1,comes=g.do(async x=>{await come(x,s,clamp3(x0+side2*gap,...x.
range()),"walk"),on2!==x.wears&&x.costume(on2),face6(x,x0),await x.act("done",{rate:1.3}),x.loop(x.idle())});await s.walk(x0),face6(p,at4),p.loop("idle"in p.pack.anims?"idle":p.idle()),
await s._(comes),await s.wait(300);let bird=release(s,p),over1=()=>{let[x,y]=headAt(q,hat3);return[x,y-hat3.h*q.cell]};await bird.to(over1,900,22),bird.eye="happy",await s.wait(350);
let it=piece(s,hat3,q);it.flip=facing(q)<0,[it.x,it.y]=headAt(q,hat3),q.costume(bare2),taken=!0;let under2=()=>{it.x=bird.x,it.y=bird.y+hat3.h*q.cell};it.follow=under2,s.eyes=()=>it.
x,s.react("notice"),await bird.to([bird.x+3*u,bird.y-22*u],520,0),g.do(x=>x.act("scared",{rate:1.3}));let ground=s.ground.y;await bird.to([at4,ground-hat3.h*q.cell-20*u],900,6),it.
follow=null,it.by=p,s.sound("whoosh",{x:at4,loud:.5}),await s.carry(240,t=>{it.turn=Math.PI*t,it.y=lerp(ground-20*u,ground,t)-(t<1?hat3.h*q.cell*hill(t):0)}),it.turn=0,it.over=!0,it.
y=ground,s.world.sounds.effect("thump",{x:at4,loud:.4}),it.el.before(bird.el);let inside2=[at4,ground-Math.max(3,hat3.h-9)*q.cell],peeps=[at4,inside2[1]-7*u];await bird.to([at4,ground-
(hat3.h+5)*q.cell],300,8),await bird.to(inside2,260,0),bird.fly=0,s.shot([p,q],it,bird);for(let i=0;i<3;i++)bird.tweet("♪"),await s.wait(480);let edge3=at4+side2*(hat3.w/2*q.cell+
q.half+4*u);for(let i=0;i<2;i++){let tries=g.do(async x=>{await x.walk(clamp3(edge3,...x.range())),face6(x,at4),x.loop(x.pick("quiet"))});await s._(tries),await s.wait(300),bird.eye=
"mad",bird.dir=side2,await bird.to(peeps,120,0),bird.fly=0,bird.tweet("Mine!");let back7=g.do(async x=>{let x1=x.x;x.loop(x.pick("scared")),await x.over(260,t=>x.x=clamp3(x1+side2*
34*u*ease(t),...x.range()))});await s._(back7),await s.wait(500),await bird.to(inside2,160,0),bird.fly=0,bird.eye=i?"shut":"happy",await s.wait(400)}s.react("laugh"),await s._(g.do(
x=>sulk(x))),s.endShot(),await s.walk(at4-side2*(hat3.w/2*q.cell+p.half*1.05)),face6(p,at4),await s._(p.act("tap",{rate:1.3})),bird.eye="open",bird.fly=1,await bird.back();let down2=p.
x;await s._(g.do(x=>x.walk(clamp3(edge3,...x.range())))),face6(q,down2);let[xa,ya]=[it.x,it.y];it.by=q,it.over=!1,it.turn=0,await s.carry(420,t=>{let[x,y]=headAt(q,hat3);it.x=lerp(
xa,x,t),it.y=lerp(ya,y,t)-16*u*hill(t),it.turn=Math.PI*(1-t)}),it.away(0),s.sound("pop",{x:q.x}),taken&&wear(on2);for(let i=0;i<4;i++)s.bit(q.x+rnd6(-4,4)*u,q.y-q.high,{color:one([
"#ffd23f","#fff0b0"]),size:2.5*u,delay:i*160,ms:1500,to:[[9*u,14*u,1],[-7*u,28*u,1],[5*u,44*u,0]]});await s._(g.do(x=>x.act("tap",{rate:1.3}))),p.loop(p.idle())}},spell:{lead:p=>!!p.
pack.pranks?.spell&&!!p.pack.spell,mood:1,play:async(s,q,kind2=s.pickOne("spell",Object.keys(SPELLS)))=>{let p=s.pet,u=s.u,S=p.pack.spell,[g]=s.invite(!0,q),food=one(q.pack.foods.filter(
f=>onShow("foods",f,q.own))),plate2=q.pack.thing(food.id);if(!g)return;let gap=near(p,q)+62*u,[side2,x0]=stage(p,q,gap,S.side);aside(s,Math.min(x0-side2*p.half,x0+side2*(gap+q.half)),
Math.max(x0-side2*p.half,x0+side2*(gap+q.half)));let comes=g.do(async x=>{await come(x,s,clamp3(x0+side2*gap,...x.range()),"walk"),face6(x,x0),x.loop(x.pick("quiet"))});await s.walk(
x0),face6(p,x0+side2),p.loop(p.pick("quiet")),await s._(comes);let wish=piece(s,plate2,q,u),[wx,wy]=[q.x,q.y-q.high-12*u],bubble2=s.box(wx-17*u,wy-28*u,34*u,32*u,"background:#fff;b\
order-radius:50%;box-shadow:0 0 0 2px #241822"),dots4=[[6,5],[3,9]].map(([n,k])=>s.box(wx-10*u,wy+k*u-3*u,n*u,n*u,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822"));
bubble2.el.after(wish.el),wish.by=null,wish.x=wx,wish.y=wy-12*u+plate2.h/2*u,s.sound("pop",{x:q.x,loud:.5}),await s.wait(1700),await s._(p.act("hello",{rate:1.4}));for(let x of[bubble2,
wish,...dots4])x.away(200);let cast2=async()=>{let turn3=s.play(S.play);await s.wait(S.f/p.pack.fps(S.play)*1e3-180),s.sound("magic"),await s.wait(180);let[xa,ya]=[p.x+p.dir*S.at[0]*
p.cell,p.y-S.at[1]*p.cell],to=[q.x,q.y-q.high*.55];for(let i=0;i<26;i++){let w=rnd6(-7,7)*u;s.bit(xa,ya,{color:one(SPARKS),size:rnd6(2,4.5)*u,delay:i*14,ms:520,to:[[(to[0]-xa)*.35,
(to[1]-ya)*.3-16*u+w,1],[(to[0]-xa)*.7,(to[1]-ya)*.7-12*u-w,1],[to[0]-xa,to[1]-ya,1]]})}return await s.wait(560),{done:turn3}},undo=null,again=!1,turn2=await cast2();poof(s,q.x,q.y-
q.high*.5,1.3);let odd=g.do(async x=>{x.loop(x.pick("scared")),undo=await SPELLS[kind2](s,x),await until2(x,()=>again,16e3),poof(s,x.x,x.y-q.high*.5,1.3),await undo(),x.loop(x.pick(
"quiet"))},24e3);await s._(turn2.done),p.loop(p.pick("scared")),s.eyes=()=>q.x,s.react("ouch"),s.sound("sting"),s.says(p,"Oops!",1300),s.wait(900).then(()=>s.shot([p,q])),await s.wait(
2600),p.loop(p.pick("thinking")),await s.wait(1300),turn2=await cast2(),s.endShot(),again=!0,await s._(odd);let fx=q.x+q.dir*q.apart(food.id,food.eat),it=piece(s,plate2,q,u);it.x=fx,
poof(s,fx,s.ground.y-78*u,.8),await s.carry(430,t=>it.y=s.ground.y-70*u*(1-t*t)),s.world.sounds.effect("thump",{x:fx,loud:.4}),await s.carry(200,t=>it.y=s.ground.y-7*u*hill(t)),await s.
_(turn2.done);let eats=g.do(async x=>{await x.wait(350),s.wait(60).then(()=>it.away(0));let got=await x.grab(food.id,food.eat);await x.play(food.eat,{item:food.id,skip:got||food.skip,
rate:1.2}),await x.act("thanks")},16e3);p.loop(p.pick("quiet")),await s.wait(900),await s._(p.act("done")),s.react("laugh"),p.loop(p.pick("quiet")),await s._(eats)}},setfree:{lead:p=>!!p.
pack.pranks?.setfree&&!!p.pack.foods.some(f=>f.id==="fish"),with:p=>!!p.pack.fishes,mood:1,play:async(s,q)=>{let p=s.pet,u=s.u,F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)
return;let turns=q.pack.turn!=="dir",dir=turns&&q.x>(a+b)/2?-1:1,side2=Math.sign(F.at)*(turns?dir:1),reach3=Math.abs(F.at)*u,room2=reach3+p.half*2+60*u,x0=clamp3(side2>0?Math.min(q.
x,b-room2):Math.max(q.x,a+room2),a,b);aside(s,Math.min(x0-side2*q.half,x0+side2*room2),Math.max(x0-side2*q.half,x0+side2*room2));let caught=!1,gone=!1,fishing=g.do(async x=>{await come(
x,s,x0,"walk"),x.dir=dir;for(let id of F.first)await x.play(id,{on:!!x.pack.chains?.[id]});caught=!0,x.loop(x.pick("catch")),await until2(x,()=>gone,14e3),await x.act("robbed"),face6(
x,p.x),x.loop(x.pick("quiet"))},4e4);if(await s._(p.walk(clamp3(x0+side2*(reach3+58*u),...p.range()))),p.dir=-side2,p.loop(p.pick("quiet")),await s._(until2(p,()=>caught||!g.here,26e3)),
!caught)return;await s.wait(500),p.loop(p.pick("scared")),s.says(p,"Oh no!",1200),await s.wait(1200);let pic3=q.pack.thing(F.item),pond=[x0+side2*reach3,s.ground.y];await s.walk(x0+
side2*(reach3+p.half*1.15)),p.dir=-side2,p.pack.hands&&(p.pack.hands.items.nothing??=()=>{});let got=s.play(p.pick("take"),{item:"nothing"});await s.wait(secs2(p,p.pick("take"))*340);
let fish=piece(s,pic3,p,u);fish.follow=()=>{let[x,y]=mouth(p);fish.x=x+p.dir*3*u,fish.y=y+pic3.h/2*u+Math.sin(now()/60)*u},gone=!0,await s._(got),p.loop(p.pick("quiet")),await s.wait(
700),fish.follow=null;let[xa,ya]=[fish.x,fish.y];await s.carry(620,t=>{fish.x=lerp(xa,pond[0],t),fish.y=lerp(ya,pond[1]+2*u,t)-34*u*hill(t),fish.turn=-side2*t*2.6}),fish.el.style.visibility=
"hidden";let wet=F.item==="fish"?void 0:["#ff9a3d","#ffe168","#f0503c"];s.sound(wet?"fire":"splash",{x:pond[0]}),wet?s.burst(...pond,wet,16,30*u,2*u):splash(s,...pond,16,30),await s.
wait(420),s.sound("twinkle",{x:pond[0]}),fish.el.style.visibility="",s.bit(pond[0],pond[1]-34*u,{text:"♥",color:"#ff6f91",size:20,ms:1300,to:[[0,-12*u,1],[0,-20*u,0]]}),s.shot([p,
q],fish),await s.carry(760,t=>{fish.x=pond[0]+side2*6*u*(t-.5),fish.y=pond[1]+2*u-30*u*hill(t),fish.turn=-side2*lerp(-1.4,1.4,t)}),s.endShot(),fish.away(0),s.sound(wet?"crackle":"d\
rip",{x:pond[0]}),wet?s.burst(...pond,wet,10,22*u,2*u):splash(s,...pond,10,22),s.react("gotcha",{most:1}),await s._(p.act("tickle",{rate:1.3})),await s._(fishing),await s.walk(x0+side2*
(q.half+p.lays+14*u)),face6(p,q.x),await s._(p.play("give",{item:"shell"}));let shell2=piece(s,p.pack.thing("shell"),p,u);shell2.x=p.x+p.dir*p.laid("shell"),shell2.y=s.ground.y,p.loop(
p.pick("quiet"));let own3=borrow(q.pack,p.pack,"shell");await s._(g.do(async x=>{face6(x,shell2.x),await x.walk(shell2.x-x.dir*x.apart("gift")),face6(x,shell2.x),own3&&(shell2.away(
0),await x.play(x.pick("take"),{item:own3}),x.item=own3,x.loop(x.pack.moves.carry.id,{item:own3,rate:.01}),await x.wait(500),says(s,...over(x),"♥","#ff6f91",22,1200),await x.wait(
900),x.item=null),await x.act("thanks")},16e3)),await s._(p.act("done"))}},morning:{lead:p=>!!p.pack.pranks?.morning&&has6(p,"shout"),several:!0,mood:-1,play:async(s,l)=>{let p=s.pet;
await s.gather(l),s.shade(.42),l.forEach((g,i)=>g.do(async x=>{face6(x,p.x),await x.wait(200+i*260),x.loop(x.pick("asleep"))})),await s.wait(500),p.loop(p.pick("asleep")),s.sound("\
cricket",{loud:.4}),await s.wait(2600),s.shade(0),s.sound("bell",{loud:.5}),await s.wait(700),await s._(p.act("waking",{rate:1.2})),face6(p,l[0].pet.x),await s._(p.act("done",{rate:1.2})),
p.loop(p.pick("quiet")),s.says(p,"Good morning…",1300),await s.wait(1300);let id=p.pick("shout"),call=s.play(id);await s.wait(secs2(p,id)*260),s.quake(.8),s.shot([p]),s.wait(700).
then(()=>s.endShot()),s.shake(7),await s.all(l.map(g=>g.do(async x=>{await x.fall(0,-rnd6(560,700)),x.loop(x.pick("scared"))}))),await s._(call),p.loop(p.pick("quiet")),await s.wait(
500);for(let g of l)g.do(x=>{face6(x,p.x),x.loop(x.pick("quiet"))}),await s.wait(180);s.sound("sting"),await s.wait(700),s.says(p,"…is it early?",1500),await s.wait(600),s.sound(
"cricket"),await s.wait(900),p.loop(p.pick("asleep")),await s.wait(900),await s.all(l.map(g=>g.do(x=>sulk(x)))),await s.wait(900),await s._(p.act("waking",{rate:1.4}))}},hatjet:{lead:p=>!!p.
pack.pranks?.hatjet,with:p=>!!hatsOf(p).length,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),{on:on2,bare:bare2,hat:hat3,wear}=hatted(q);if(!g||!hat3)return;let gap=near(
p,q,1.25),[side2,x0]=stage(p,q,gap);aside(s,Math.min(x0-side2*p.half,x0+side2*(gap+q.half)),Math.max(x0-side2*p.half,x0+side2*(gap+q.half)));let comes=g.do(async x=>{await come(x,s,
clamp3(x0+side2*gap,...x.range()),"walk"),on2!==x.wears&&x.costume(on2),face6(x,x0),await x.act("done",{rate:1.3}),x.loop(x.idle())});await s.walk(x0),face6(p,x0+side2),p.loop(p.pick(
"quiet")),await s._(comes);let water2=jet(s,p);s.play("spout"),await s.wait(15/p.pack.fps("spout")*1e3|0);let from=[water2.middle(),water2.foot()-10*u],to=headAt(q,hat3);s.world.sounds.
effect("splash",{x:p.x});for(let i=0;i<46;i++)s.bit(...from,{color:one(["#8fd8ff","#5bb6f2","#d8f3ff"]),size:rnd6(2,4)*u,delay:i*12,ms:420,to:[[(to[0]-from[0])*.35,-20*u+rnd6(-3,3)*
u,1],[(to[0]-from[0])*.75,-14*u+rnd6(-3,3)*u,1],[to[0]-from[0]+rnd6(-4,4)*u,to[1]-from[1]-hat3.h/2*q.cell,.9]]});await s.wait(420);let it=piece(s,hat3,q);it.flip=facing(q)<0,[it.x,
it.y]=to,q.costume(bare2),splash(s,to[0],to[1],16,26),g.do(async x=>{x.loop(x.pick("scared"))}),s.eyes=()=>it.x,s.react("ouch"),it.by=p,water2.blow(),s.carry(900,t=>water2.level=.7+
.3*ease(t));let t0=now(),lands=()=>[water2.middle()+Math.sin((now()-t0)/300)*u,water2.top()+3*u];await s.carry(900,t=>{let[x,y]=lands();it.x=lerp(to[0],x,ease(t)),it.y=lerp(to[1],y,
ease(t))-34*u*hill(t),it.turn=-side2*Math.PI*2*ease(t)}),it.follow=()=>{let k=(now()-t0)/1e3;[it.x,it.y]=lands(),it.turn=Math.sin(k*5)*.16},s.shot([p,q],it),s.every(420,()=>water2.
level>.5&&note(s,p)),await s.wait(1300),s.react("laugh"),await s._(g.do(async x=>{for(let i=0;i<2;i++){let y0=x.y;x.air=!0,x.loop(x.pick("leap")),await x.over(620,t=>x.y=y0-38*u*hill(
t)),x.land(s.ground,x.x),await x.wait(260)}await sulk(x),x.loop(x.pick("quiet"))},14e3)),await s.wait(300),s.endShot(),it.follow=null;let seat=crown2(p),head2=()=>[p.x+facing(p)*seat.
x*p.cell,p.y-seat.y*p.cell],[xa,ya,ta]=[it.x,it.y,it.turn];s.carry(700,t=>water2.level=1-ease(t)),s.sound("slide"),await s.carry(760,t=>{let[x,y]=head2();it.x=lerp(xa,x,t),it.y=lerp(
ya,y,t*t),it.turn=ta*(1-t)}),p.loop(p.pick("quiet")),it.follow=()=>[it.x,it.y]=head2(),await s._(p.act("done",{rate:1.2})),p.loop(p.pick("quiet")),await s.wait(500),it.follow=null,
s.sound("whoosh",{loud:.5});let[xb,yb]=[it.x,it.y];it.by=q,await s.carry(520,t=>{let[x,y]=headAt(q,hat3);it.x=lerp(xb,x,t),it.y=lerp(yb,y,t)-24*u*hill(t),it.turn=side2*Math.PI*2*t}),
it.away(0),wear(on2),s.sound("pop",{x:q.x}),s.burst(...headAt(q,hat3),["#8fd8ff","#d8f3ff"],8,14*u,2*u),water2.away(),await s._(g.do(x=>x.act("tap",{rate:1.3}))),await s._(p.act("t\
ickle",{rate:1.2}))}}},crownOf=q=>{let c=crown2(q);return()=>[q.x+facing(q)*c.x*q.cell,q.y-Math.min(q.high,Math.max(c.y*q.cell,q.high*.72))]};var face7=(p,q)=>{p.dir=q.x<p.x?-1:1},top=p=>(p.pack.body.back??(p.pack.body.h-(p.pack.body.over||0))*.94)*p.cell,NECKS=["gus","dunk","fringe"],has7=(p,state)=>!!p.pack.states[state],
says2=(s,p,text2,ms=2200)=>{p.say(text2,null,ms),s.voice(p)},JOKES=["I have to go to work.","My leg has gone to sleep.","I needed to be somewhere at three.","It is purring. I can’t\
.","Nobody move. Nobody breathe."],SEDAN={lapcat:{lead:p=>!!p.pack.pranks?.lapcat,with:q=>!NECKS.includes(q.pack.id),mood:3,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;
await s.gather([g],12),face7(p,q),await s._(p.act("thinking",{rate:1.4}));let here=!1,off=!1,tried2=0,lap=g.do(async x=>{if(face7(x,p),x.loop(x.idle()),await x.every(()=>here||off),
off)return;await x.act("scared",{rate:1.6}),x.loop(x.pick("quiet")),await x.wait(2600),says2(s,x,one(JOKES),2600),await x.wait(2800);let x0=x.x,d=x.x>(s.ground.x0+s.ground.x1)/2?-1:
1;for(let i=0;i<2;i++)await x.over(700,t=>x.x=x0+d*5*s.u*(i?1-t:t)),tried2++,await x.wait(i?500:900);x.loop(x.pick("quiet")),await x.every(()=>off),await x.act("waking",{rate:1.2}),
await x.act("tap")},4e4);if(await s.wait(400),await s._(hop(p,q.x,()=>q.y-top(q),30*s.u,760)),!g.here){p.land(s.ground,p.x);return}here=!0,s.sound("thump",{x:p.x}),s.shake(2),s.tick(
()=>off?!1:(p.x=q.x,p.y=q.y-top(q),!0)),p.loop("knead",{shadow:!1}),await s.wait(1500),p.loop(p.pick("asleep"),{shadow:!1}),s.sound("purr",{by:p,x:p.x,loud:.7}),await s._(until2(p,
()=>tried2>0||!g.here,12e3)),g.here&&(p.loop("stare",{shadow:!1}),s.sound("hm",{by:p,x:p.x}),await s._(until2(p,()=>tried2>1||!g.here,4e3)),p.loop(p.pick("asleep"),{shadow:!1}),await s.
wait(2600),await s._(p.act("waking",{shadow:!1})),says2(s,p,"You may go now.")),off=!0;let side2=q.x-s.ground.x0>s.ground.x1-q.x?-1:1;await s._(hop(p,clamp3(q.x+side2*(p.half+q.half+
10*s.u),...p.range()),s.ground.y,18*s.u,560)),p.land(s.ground,p.x),await s._(lap),s.world.together.bond(p,q,2),face7(p,q),await s._(p.act("tap"))}}},FOLLOWERS={duet:{for:["lump:ser\
enade"],nice:!0,play:async(s,g,id)=>{let p=s.pet,q=g.pet,side2=Math.sign(q.x-p.x)||1,sings2=!1,over6=!1,second=g.do(async x=>{await x.walk(clamp3(p.x+side2*(p.half+x.half+10*s.u),...x.
range()),"run"),face7(x,p),await x.every(()=>sings2||over6),x.loop(x.pick(has7(x,"sing")?"sing":"music"));for(let i=0;i<5&&!over6;i++)s.voice(x),s.bit(x.x+x.dir*8*s.u,x.y-x.high*.8,
{text:"♪",color:one(["#ffd45e","#ff9ec4","#a6e2ff"]),size:9*s.u,ms:1100,to:[[x.dir*-12*s.u,-26*s.u,0]]}),await x.wait(900);await x.every(()=>over6),await x.act("party",{rate:1.2})},
26e3);s.play(id).then(()=>over6=!0),await s._(until2(p,()=>p.player.f>=40||over6,8e3)),sings2=!0,await s._(until2(p,()=>over6,2e4)),await s._(second),s.react("laugh"),face7(p,q),says2(
s,p,"You were flat."),await s._(p.act("tap"))}},procession:{for:["lump:piper"],by:q=>!!q.pack.moves.walk,nice:!0,play:async(s,g,id)=>{let p=s.pet,q=g.pet,done2=!1,behind2=g.do(async x=>{
for(await x.wait(1500),x.loop(x.pick("quiet")),await x.wait(900);!done2;){let to=clamp3(p.x+(Math.sign(x.x-p.x)||1)*(p.half+x.half+26*s.u),...x.range());if(Math.abs(to-x.x)>12*s.u)
await x.walk(to);else{face7(x,p);let y=x.y;await x.over(300,t=>x.y=y-5*s.u*hill(t)),x.y=y,await x.wait(420)}}x.loop(x.idle()),await x.wait(500),await x.act("scared",{rate:1.3}),says2(
s,x,"How did I get here?"),await x.act("thinking",{rate:1.3})},4e4);await(typeof id=="function"?id(s):s.play(id)),done2=!0,await s._(behind2),face7(p,q),await s._(p.act("tap"))}}};var face8=(p,q)=>{p.dir=q.x<p.x?-1:1},sill=p=>[p.x+p.dir*2*p.cell,p.y-(p.pack.mouth?.[1]??14)*p.cell],roof=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell,says3=(s,p,text2,ms=2e3)=>{
p.say(text2,null,ms),s.voice(p)},enters=async(s,x,p)=>{let[a,b]=sill(p),x0=x.x,y0=x.y;face8(x,p),x.air=!0,x.on="",x.loop(x.pick("leap")),s.wait(160).then(()=>s.shot([p,x])),await x.
over(620,t=>{t>.62&&s.endShot(),x.x=lerp(x0,a,t),x.y=lerp(y0,b+x.pack.body.h*.1*p.cell,t)-26*s.u*hill(t),x.size=1-.85*ease(Math.max(0,t*1.6-.6))}),x.gone=!0,s.sound("gulp",{x:a})},
leaves=async(s,x,p,d)=>{let[a,b]=sill(p),to=clamp3(p.x+d*(p.half+x.half+18*s.u),...x.range(s.ground));x.gone=!1,x.dir=d,x.x=a,x.y=b,x.size=.15,x.loop(x.pick("leap")),s.sound("pop",
{x:a}),await x.over(680,t=>{x.x=lerp(a,to,t),x.y=lerp(b,s.ground.y,t*t)-24*s.u*hill(t),x.size=.15+.85*ease(Math.min(1,t*1.5))}),x.size=1,x.land(s.ground,to)},NEWS=["It has a cellar\
.","There is a second kitchen.","I took the wrong stairs.","He has a piano in there.","I counted nine doors."],HOUSECALLS={housecall:{lead:p=>!!p.pack.pranks?.housecall,play:async(s,q)=>{
let p=s.pet,[g]=s.invite(!0,q);if(!g)return;await s.gather([g],14),face8(p,q);let inside2=!1,out2=!1,side2=p.dir,visit=g.do(async x=>{face8(x,p),await x.act("hello"),s.sound("knock",
{x:p.x}),await x.wait(700),await enters(s,x,p),inside2=!0,await x.every(()=>out2),await leaves(s,x,p,side2),face8(x,p),says3(s,x,one(NEWS)),await x.act("done")},24e3);if(await s.wait(
900),says3(s,p,"It is open. Mind the step."),await s._(until2(p,()=>inside2||!g.here,9e3)),!!inside2){p.loop(p.pick("party")),s.shake(3);for(let i=0;i<6;i++)s.bit(p.x+(i%2?9:-9)*s.
u,p.y-roof(p)*.7,{text:"♪",color:["#ffd45e","#ff9ec4","#a6e2ff"][i%3],size:9*s.u,delay:i*420,ms:1100,to:[[(i%2?12:-12)*s.u,-24*s.u,0]]});s.react("notice"),await s.wait(3e3),out2=
!0,p.loop(p.idle()),await s._(visit),s.world.together.bond(p,q,1),await s._(p.act("tap"))}}}},MOVERS={passenger:{for:["nook:train","nook:lighthouse"],by:q=>(q.pack.heavy||0)<1,nice:!0,
play:async(s,g,id)=>{let p=s.pet,q=g.pet,on2=!1,off=!1,rides=g.do(async x=>{Math.abs(x.x-p.x)>p.half+x.half+30*s.u&&await x.walk(clamp3(p.x+Math.sign(x.x-p.x)*(p.half+x.half+12*s.u),
...x.range()),"run"),await hop(x,p.x,p.y-roof(p),34*s.u),s.sound("thump",{x:p.x}),x.dir=p.dir,x.loop(x.pick("party")),on2=!0,s.rides=()=>{off||(x.x=p.x,x.y=p.y-roof(p),x.dir=p.dir)},
await x.every(()=>(s.rides(),off)),await hop(x,clamp3(p.x-p.dir*(p.half+x.half+8*s.u),...x.range(s.ground)),s.ground.y,18*s.u,520),x.land(s.ground,x.x),await x.act("meet")},34e3);await s.
_(until2(p,()=>on2||!g.here,9e3)),await(typeof id=="function"?id(s):s.play(id)),off=!0,await s._(rides),face8(p,q),on2&&says3(s,p,"That was two tickets."),await s.wait(2200)}},lodger:{
for:["nook:rooms","nook:narnia"],by:q=>(q.pack.heavy||0)<1,nice:!0,play:async(s,g,id)=>{let p=s.pet,q=g.pet,side2=Math.sign(q.x-p.x)||1,show2=s.play(id),inside2=!1,out2=!1,moves=g.
do(async x=>{await x.wait(2200),await x.walk(clamp3(p.x+side2*(p.half+x.half+14*s.u),...x.range()),"run"),face8(x,p),await x.act("thinking",{rate:1.5}),await enters(s,x,p),inside2=
!0,await x.every(()=>out2),await leaves(s,x,p,-side2),says3(s,x,"That was not the bathroom.",2400),await x.act("done")},3e4);await show2,await s._(until2(p,()=>inside2||!g.here,9e3)),
inside2&&(await s.play(p.pick("scared")),says3(s,p,"There is somebody in here.",2200),await s.wait(2300),out2=!0,await s._(moves),s.react("laugh"),face8(p,q),await s.play(p.pick("t\
ap")))}}};var GOLD3=["#a8661a","#f2b632","#ffe48a"],INK11="#2a1a22",RED2=["#8f1d33","#c8283f","#ec5b62"],VIOLET=["#3d2470","#5e3aa3","#8560cf"],CLOTH=["#bcae9c","#fbf4e4","#ffffff"],royal=p=>!p.
suits||p.suits(["court"]),is=id=>p=>p.pack.id===id&&royal(p),drawing=(w,h,fn)=>{let px=Array(w*h).fill(null),inside2=(x,y)=>x>=0&&y>=0&&x<w&&y<h,shape2=(covers,colour,ink3=INK11)=>{
let on2=[];for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)covers(x,y)&&on2.push([x,y]);if(ink3)for(let[x,y]of on2)for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])inside2(x+i,y+j)&&!covers(x+
i,y+j)&&(px[(y+j)*w+x+i]=ink3);for(let[x,y]of on2)inside2(x,y)&&(px[y*w+x]=typeof colour=="string"?colour:colour(x,y)||px[y*w+x])};return fn({shape:shape2,box:(x,y,bw,bh,colour,ink3)=>shape2(
(i,j)=>i>=x&&j>=y&&i<x+bw&&j<y+bh,lit(colour,x,y,bw,bh),ink3),soft:(x,y,bw,bh,colour,ink3)=>shape2((i,j)=>i>=x&&j>=y&&i<x+bw&&j<y+bh&&!((i===x||i===x+bw-1)&&(j===y||j===y+bh-1)),lit(
colour,x,y,bw,bh),ink3),ball:(x,y,rx,ry,colour,ink3)=>shape2((i,j)=>((i-x)/rx)**2+((j-y)/ry)**2<=1,(i,j)=>typeof colour=="string"?colour:colour[(i-x)/rx+(j-y)/ry>.75?0:(i-x)/rx+(j-
y)/ry<-.8?2:1],ink3),dot:(x,y,colour,bw=1,bh=1)=>{for(let j=y;j<y+bh;j++)for(let i=x;i<x+bw;i++)inside2(i,j)&&(px[j*w+i]=colour)}}),{w,h,px}},lit=(c,x,y,w,h)=>typeof c=="string"||typeof c==
"function"?c:(i,j)=>j===y+h-1||i===x+w-1?c[0]:j===y||i===x?c[2]:c[1],SEAT=11,throne=drawing(66,66,({shape:shape2,box,soft:soft3,ball:ball2,dot})=>{let arch2=(x,y,k)=>x>=12+k&&x<=53-
k&&y>=18+k+Math.abs(x-32.5)**2/46&&y<58;shape2((x,y)=>arch2(x,y,0),(x,y)=>x+y<44?GOLD3[2]:x>50?GOLD3[0]:GOLD3[1]),shape2((x,y)=>arch2(x,y,4),(x,y)=>!arch2(x,y-2,4)||!arch2(x+1,y,5)?
VIOLET[0]:VIOLET[1]);for(let y=27;y<52;y+=6)for(let x=20+(y/3%2?0:4);x<48;x+=8)dot(x,y,VIOLET[2],2,1),dot(x,y+1,VIOLET[0],2,1);for(let x of[9,51])box(x,24,5,35,GOLD3),box(x-1,32,7,
2,GOLD3,null),box(x-1,46,7,2,GOLD3,null),ball2(x+2,20,3.4,3.4,RED2),dot(x+1,18,"#ffb3b8");ball2(32.5,17,4.4,3.4,GOLD3),dot(31,16,RED2[1],3,2),dot(31,16,"#ffb3b8"),box(5,61,56,5,GOLD3);
for(let x=9;x<58;x+=6)dot(x,63,GOLD3[0],2,1);soft3(6,55,54,6,RED2),dot(9,56,RED2[2],46,1);for(let x of[5,58])soft3(x,56,3,4,GOLD3),dot(x,60,GOLD3[1],1,3),dot(x+2,60,GOLD3[1],1,3)}),
pennant=(c,f=0)=>drawing(21,58,({shape:shape2,box,ball:ball2,dot})=>{box(9,6,2,52,["#5a3a22","#8a5a34","#b98350"]);let wide2=y=>y>34?7-(y-34):7,sway=y=>Math.round(Math.sin(f/5+y/9)*
Math.min(1,(y-12)/16));shape2((x,y)=>y>=12&&y<=40&&Math.abs(x-9.5-sway(y))<=wide2(y)+.6,(x,y)=>{let i=x-9.5-sway(y);return Math.abs(i)>wide2(y)-1.5?GOLD3[1]:i<-3?c[2]:i>4?c[0]:c[1]});
let m=sway(22);for(let[y,l]of["#.#.#","#####","#####"].entries())[...l].forEach((q,i)=>q==="#"&&dot(7+i+m,20+y*2,GOLD3[y?1:2],1,2));box(1,9,18,2,GOLD3),ball2(9.5,3.5,2.6,2.6,GOLD3)}),
roll=(r,turn2)=>{let w=Math.ceil(r)*2+3,m=(w-1)/2;return drawing(w,w,({shape:shape2})=>shape2((x,y)=>Math.hypot(x-m,y-m)<=r,(x,y)=>{let d=Math.hypot(x-m,y-m),a=Math.atan2(y-m,x-m)/
Math.PI/2;return(d/2.6-a+turn2+9)%1<.36?GOLD3[1]:x-m+y-m<-r*.4?RED2[2]:RED2[1]}))},CARPET=3,carpet=w=>({w,h:CARPET,px:Array.from({length:w*CARPET},(_,i)=>[i%8<4?RED2[2]:RED2[1],RED2[1],
GOLD3[1]][Math.floor(i/w)])}),plate=({soft:soft3},x,y)=>soft3(x-6,y-2,13,2,["#8d93a8","#dfe5f0","#ffffff"]),DISHES=[(d,x,y,n)=>{plate(d,x,y);let w=[11,8,4][n];d.soft(x-5,y-6,w,4,["\
#a86a30","#e0a050","#f8cf86"]),d.soft(x-5,y-9,w-1,3,["#c98a3c","#f0b860","#ffe0a0"]);for(let i=x-3;i<x-6+w;i+=3)d.dot(i,y-8,"#a86a30",1,1);n&&d.dot(x-6+w,y-6,"#9c2f4a",1,3)},(d,x,y,n)=>{
plate(d,x,y);let l=[[0,-4],[-4,-4],[4,-4],[-2,-7],[2,-7],[0,-10]].slice(0,[6,4,2][n]);for(let[i,j]of l)d.ball(x+i,y+j,2.3,2.3,["#4d2a72","#7d4bb0","#b98ae0"]),d.dot(x+i-1,y+j-1,"#e\
0c8f8");n||(d.dot(x,y-14,"#6a4a2a",1,2),d.dot(x+1,y-14,"#58a848",3,2))},(d,x,y,n)=>{plate(d,x,y),d.ball(x,y-6,7,4.8,["#c25a18","#f08a2c","#ffbe6a"]);for(let i of[-3,0,3])d.dot(x+i,
y-9,"#c25a18",1,6);if(n&&d.shape((i,j)=>i>x+(n>1?-3:1)&&i<x+8&&j>y-12&&j<y-2&&Math.hypot((i-x)/7,(j-y+6)/4.8)<=1,"#ffd98a"),n)for(let[i,j]of[[3,-7],[5,-5],[2,-4]])d.dot(x+i,y+j,"#c\
98a3c");n<2&&(d.dot(x-1,y-13,"#5a7a30",2,3),d.dot(x+1,y-13,"#5a7a30",2,1))},(d,x,y,n)=>{plate(d,x,y);let w=[12,8,4][n];d.shape((i,j)=>i>=x-5&&i<x-5+w&&j<y-2&&j>=y-3-(i-x+7)*.6,lit(
["#d9961e","#ffd04a","#fff0a8"],x-5,y-11,w,9));for(let[i,j,s]of[[-2,-4,2],[2,-6,2],[4,-4,1]])i<w-7&&d.dot(x+i,y+j,"#d9961e",s,s)},(d,x,y,n)=>{plate(d,x,y);let w=[13,9,5][n];d.shape(
(i,j)=>i>=x-6&&i<x-6+w&&Math.hypot((i-x)/7,(j-y+3)/5.4)<=1&&j<y-2,(i,j)=>j<y-6?"#f2c078":"#c9843c");for(let i of[-3,0,3])i<w-7&&(d.dot(x+i,y-7,"#fff0c8",1,2),d.dot(x+i+1,y-6,"#fff0\
c8"));n&&d.dot(x-6+w-1,y-6,"#fff0c8",1,4)}],candle=(d,x,y,f)=>{d.soft(x-3,y-2,7,2,GOLD3),d.box(x-1,y-10,3,8,CLOTH),d.box(x,y-14+f%2,1,4-f%2,"#ffb03a","#f0702a"),d.dot(x,y-12,"#fff6\
c0",1,2)},TOP2=15,OVER=17,SIT=12,table=(w,dishes,candles,f)=>drawing(w,TOP2+OVER,d=>{for(let x of[6,w-10])d.box(x,OVER+10,4,5,["#5a3a22","#8a5a34","#b98350"]);d.shape((x,y)=>x>=1&&
x<w-1&&y>=OVER&&y<=OVER+8+(Math.abs(x%10-4.5)<3.4?2:0),(x,y)=>y===OVER?CLOTH[2]:y>OVER+6&&y<OVER+9?GOLD3[1]:x%10===9&&y>OVER+2?CLOTH[0]:CLOTH[1]);for(let x of candles)candle(d,x,OVER,
f+x%2);for(let{x,kind:kind2,left}of dishes)left>2?plate(d,x,OVER):DISHES[kind2](d,x,OVER,left)}),bench=w=>drawing(w,SIT,({box,soft:soft3,dot})=>{for(let x of[8,Math.round(w/2)-2,w-
12])box(x,4,4,SIT-4,["#5a3a22","#8a5a34","#b98350"]);soft3(1,1,w-2,4,RED2);for(let x=6;x<w-4;x+=8)dot(x,3,GOLD3[1],2,1)}),BOX=84,MID=BOX/2,BLADE=25,carrier=(pack3,dress,f,a,open)=>{
let from=pack3.draw("bird",f,{...dress,nobird:!1,fly:1,shadow:!1,open}),left=1e9,y=0;return from.forEach((c,i)=>{c&&i%pack3.W<left&&([left,y]=[i%pack3.W,Math.floor(i/pack3.W)])}),drawing(
BOX,BOX,({shape:shape2,dot})=>{if(from.forEach((c2,i)=>c2&&dot(i%pack3.W-left+MID,Math.floor(i/pack3.W)-y+MID,c2)),a===void 0)return;let c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.
PI/180),at4=(i,j)=>[-(i-MID+1)*c-(j-MID)*s,(i-MID+1)*s-(j-MID)*c],part4=(ok2,colour)=>shape2((i,j)=>ok2(...at4(i,j)),(i,j)=>colour(...at4(i,j)));part4((u,v)=>u>4&&u<=BLADE&&Math.abs(
v)<=Math.min(1.5,(BLADE-u)*.6+.3),(u,v)=>v>.3?"#ffffff":v<-.7?"#93a0bd":"#d5deec"),part4((u,v)=>u>=-3.4&&u<3&&Math.abs(v)<1.2,()=>RED2[1]),part4((u,v)=>u>=2.6&&u<4.8&&Math.abs(v)<5,
(u,v)=>v>1?GOLD3[2]:GOLD3[1]),part4((u,v)=>Math.hypot(u+5,v)<2,()=>GOLD3[1])})},tipTo=(d,u,x,y,a)=>[x+d*Math.cos(a*Math.PI/180)*(BLADE-2)*u,y-Math.sin(-a*Math.PI/180)*(BLADE-2)*u],
Page=class{constructor(s,king){Object.assign(this,{s,king,dir:king.dir,x:king.x,y:king.y-king.high*.75,a:void 0,bob:0});let first=carrier(king.pack,king.player.dress,0);this.prop=s.
prop(first,this.x,this.y,"",{of:king}),this.prop.el.style.transformOrigin="50% 50%",this.lone(!0),s.risks.push(()=>this.lone(!1));let last="";s.tick(()=>{if(this.gone)return!1;let f=Math.
floor(now()/1e3*24)%12,a=this.a===void 0?void 0:Math.round(this.a/3)*3,key=`${f} ${a} ${this.open}`,e=this.prop.el;key!==last&&paint(e,BOX,BOX,carrier(king.pack,king.player.dress,(last=
key)&&f,a,this.open).px);let u=s.u,y=this.y+this.bob*1.5*u*Math.sin(now()/170);return e.style.transform=`translate(${Math.round(this.x-BOX*u/2)}px,${Math.round(y-BOX*u/2)}px) scale\
X(${-this.dir})`,!0})}lone(on2){let{player}=this.king;player.dress={...player.dress,nobird:on2},player.redraw=!0}fly(x,y,ms,{high=0,a=this.a}={}){let x0=this.x,y0=this.y,a0=this.a??
a;return this.s.carry(ms,t=>{let k=ease(t);this.x=lerp(x0,x,k),this.y=lerp(y0,y,k)-high*this.s.u*hill(k),a!==void 0&&(this.a=lerp(a0,a,k))})}layer(behind2){this.prop.el.style.zIndex=
this.king.tier??2,this.king.root[behind2?"before":"after"](this.prop.el)}home(){this.gone=!0,this.lone(!1),this.prop.away(0)}},court={lead:p=>is("bruno")(p)&&(!p.world||p.world.pets.
filter(royal).length>2),several:!0,whole:!0,mood:3,play:async(s,l)=>{let king=s.pet,u=s.u,tell2=teller(s,l),all2=everyone(s,l),who=id=>all2.find(is(id)),[guard,crier,minstrel,jester,
knight]=["brick","nook","nimbo","rollo","gus"].map(who),known3=[king,guard,crier,minstrel,jester,knight],guests=all2.filter(q=>!known3.includes(q)),say2=(q,id,o)=>tell2(q,x=>x.play(
id,o)),still3=q=>q.loop(q.pick("quiet")),bow2=q=>tell2(q,async x=>(await x.act("homage"),still3(x)));s.star=king;let{x0,x1}=s.ground,line3=[guard,crier,...guests,minstrel,jester,knight].
filter(Boolean),parts3=[[king,king.half*2],...line3.map(q=>[q,q.half*2.35+3*u]),["throne",74*u]],wide2=parts3.reduce((n,p)=>n+p[1],0),k=Math.min(1,(x1-x0-20*u)/wide2),d=king.x>(x0+
x1)/2?-1:1,spots2=new Map,at4=(x0+x1)/2-d*wide2*k/2;for(let[q,w]of parts3)spots2.set(q,at4+d*w*k/2),at4+=d*w*k;let gate=spots2.get(king)-d*king.half*k,seat=spots2.get("throne"),stop=seat-
d*24*u;await s.all(all2.map(q=>tell2(q,async x=>{await(x.key===s.pet.key?x.walk(spots2.get(x),"run"):x.jump(s.ground,spots2.get(x))),x.dir=x===king?d:-d,still3(x)})));let news=crier&&
say2(crier,"decree",{rate:1.35}),poles=[gate-d*2*u,seat+d*38*u].map((x,i)=>{let p=stand(s,pennant([RED2,VIOLET][i]),clamp3(x,x0+10*u,x1-10*u),"pxm-back"),was=0;return s.every(130,()=>paint(
p.el,21,58,pennant([RED2,VIOLET][i],++was*1.3+i*4).px)),p}),chair=stand(s,throne,seat,"pxm-back");s.sound("drumroll",{loud:.5}),await s.wait(crier?900:200),await put(s,poles),await put(
s,[chair]);let far3=Math.abs(stop-gate)/u,rug2=s.prop(carpet(Math.round(far3)),(gate+stop)/2,s.ground.y,"pxm-back"),BIG=7,left=t=>Math.sqrt(lerp(BIG**2,5,t)),bale=stand(s,roll(BIG,
0),gate,"pxm-back"),show2=t=>rug2.el.style.clipPath=d>0?`inset(0 ${(1-t)*100}% 0 0)`:`inset(0 0 0 ${(1-t)*100}%)`,unroll=(ms,back7)=>s.carry(ms,t=>{let q=back7?1-ease(t):ease(t),r=left(
q),p=roll(r,-d*q*far3/(2*Math.PI*5)%1);paint(bale.el,p.w,p.h,p.px),bale.el.style.width=p.w*u+"px",bale.x=lerp(gate,stop,q),bale.el.style.transform=`translate(${Math.round(bale.x-p.
w*u/2)}px,${Math.round(s.ground.y-p.h*u)}px)`,show2(q)});show2(0),await put(s,[bale]),s.sound("rolling",{loud:.6}),await unroll(1500),await s._(news),crier&&tell2(crier,still3);let tune2=s.
music("royal",{loud:.6}),bowed=new Set;s.tick(()=>{if(bowed.size===line3.length)return!1;for(let q of line3)!bowed.has(q)&&(q.x-king.x)*d<king.half+q.half+26*u&&(bowed.add(q),bow2(
q));return!0}),await s.walk(seat-d*44*u),king.dir=d,await s._(hop(king,seat,s.ground.y-SEAT*u,16*u,520)),s.sound("thump",{loud:.5}),await s.carry(260,t=>king.y=s.ground.y-(SEAT-3*hill(
t))*u),king.dir=-d,s.set(king.pick("quiet")),tune2.stop(),await s._(king.act("homage")),s.set(king.pick("quiet")),knight&&await knighting(s,{king,knight,tell:tell2,still:still3,d,seat,
line:line3}),await feast(s,{king,guard,crier,guests,minstrel,jester,knight,line:line3,tell:tell2,say:say2,still:still3,d}),s.sound("tada");for(let q of all2)s.world.count(q,"court");
let xs=all2.map(q=>q.x);for(let i=0;i<4;i++)setTimeout(()=>s.open&&s.burst(lerp(Math.min(...xs),Math.max(...xs),(i+.5)/4),s.ground.y-70*u,[GOLD3[1],GOLD3[2],RED2[1],VIOLET[2]],14,34*
u,2*u),i*260);await s.all(line3.map(q=>tell2(q,async x=>(await x.act("done"),still3(x)),7e3))),await s.jump(s.ground,seat-d*52*u),s.sound("rolling",{loud:.5}),await unroll(1e3,!0),
rug2.away(0),await put(s,[bale],!1),await put(s,[chair,...poles],!1)}},knighting=async(s,{king,knight,tell:tell2,still:still3,d,seat,line:line3})=>{let u=s.u,spot2=seat-d*64*u,was=knight.
x;await tell2(knight,async x=>{await x.walk(spot2),x.dir=d,await x.act("homage",{rate:1.6}),x.loop("kneel")});for(let q of line3)q!==knight&&tell2(q,x=>(face3(x,spot2),still3(x)));
let bird=new Page(s,king);bird.dir=-d;let back7=[king.x+d*14*u,king.y-14*u],over6=(x,y,a)=>tipTo(d,u,x,y,a),near6=[spot2+d*3*u,s.ground.y-19*u],rump=[spot2-d*9*u,s.ground.y-20*u];s.
sound("flap",{loud:.5}),await bird.fly(king.x+d*16*u,king.y-58*u,420),bird.layer(!0),await bird.fly(...back7,420),bird.a=84,s.sound("saber",{loud:.35}),await s.wait(160),await bird.
fly(king.x+d*12*u,king.y-62*u,620,{a:84}),bird.layer(!1),s.sound("drumroll",{loud:.5}),await bird.fly(...over6(near6[0],near6[1]-12*u,-36),760,{a:-36,high:8});let tap=async([x,y])=>{
await bird.fly(...over6(x,y,-36),200,{a:-36}),s.sound("clink",{loud:.7,x});for(let[i,j]of[[-1,-.4],[-.3,-1],[.8,-.6]])s.bit(x,y-2*u,{color:"#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*
u,0]]});await s.wait(420),await bird.fly(...over6(x,y-14*u,-30),240,{a:-30})};s.shot([king,knight]),await tap(near6),await bird.fly(...over6(rump[0],rump[1]-14*u,-30),460,{a:-30,high:14}),
await tap(rump),s.endShot(),bird.fly(king.x-d*4*u,king.y-62*u,700,{a:50,high:8}),s.sound("fanfare",{loud:.7});let proud=tell2(knight,async x=>(await x.play("knighted"),still3(x)));
await s.wait(700);for(let q of line3)q!==knight&&tell2(q,async x=>(await x.act("party",{rate:1.2}),still3(x)),2600);await bird.fly(king.x+d*12*u,king.y-62*u,320,{a:84}),bird.layer(
!0),await bird.fly(...back7,480,{a:84}),bird.a=void 0,await bird.fly(king.x+d*16*u,king.y-56*u,380),bird.layer(!1),await bird.fly(king.x+d*9*u,king.y-34*u,380),bird.home(),await s.
_(proud),await tell2(knight,async x=>(await x.walk(was),x.dir=-d,still3(x)))},feast=async(s,{king,guard,crier,guests,minstrel,jester,knight,line:line3,tell:tell2,say:say2,still:still3,
d})=>{let u=s.u,eat=[crier,...guests,...minstrel||jester?[]:[knight]].filter(Boolean),diners=eat.length?eat:line3.filter(q=>q!==guard).slice(0,3),a=Math.min(...diners.map(q=>q.x-q.
half))-4*u,b=Math.max(...diners.map(q=>q.x+q.half))+4*u,w=Math.round((b-a)/u),n=clamp3(Math.floor(w/19),2,9),gap=w/n,lit_=[],dishes=[];for(let i=0;i<n;i++){let x=Math.round((i+.5)*
gap);n>4&&i%4===2?lit_.push(x):dishes.push({x,kind:dishes.length%DISHES.length,left:0})}let flame2=0,board3=stand(s,table(w,dishes,lit_,0),(a+b)/2,"pxm-front"),redo=()=>paint(board3.
el,w,TOP2+OVER,table(w,dishes,lit_,flame2).px);s.every(170,()=>(flame2++,redo()));let seats=stand(s,bench(w-6),(a+b)/2,"pxm-back");await put(s,[seats]);for(let[i,q]of diners.entries())
tell2(q,async x=>{await x.wait(i*160),x.dir=-d,await hop(x,x.x,s.ground.y-SIT*u,14*u,420),s.sound("hop",{loud:.4,x:x.x}),still3(x)});await s.wait(700),await put(s,[board3]),s.sound(
"bell",{loud:.5});let tune2=s.music("banquet",{loud:minstrel?.35:.5,loop:!0}),acts=[minstrel&&tell2(minstrel,async x=>(x.dir=-d,await x.play("ballad",{rate:1.1}),still3(x))),jester&&
tell2(jester,async x=>(x.dir=-d,await x.play("egg-juggle",{rate:1.05}),still3(x)))],bite2=async x=>{let it=dishes.filter(q=>q.left<3).sort((p,q)=>Math.abs(a+p.x*u-x.x)-Math.abs(a+q.
x*u-x.x))[0];if(!it)return!1;let at4=a+it.x*u;face3(x,at4);let has13=x.act("dine");await x.wait(520),it.left++,redo(),s.sound("tick",{loud:.3,x:at4});for(let i=0;i<5;i++)s.bit(at4+
(i-2)*2*u,s.ground.y-(TOP2+7)*u,{color:["#f0b860","#7d4bb0","#f08a2c","#ffd04a","#e0a050"][it.kind],size:2*u,delay:i*40,ms:420,to:[[(i-2)*4*u,-7*u],[(i-2)*6*u,9*u,0]]});return await has13,
still3(x),!0},dine=(q,i)=>tell2(q,async x=>{await x.wait(i*330);for(let j=0;j<4&&await bite2(x);j++)await x.wait(120+(i*7+j*5)%4*110);still3(x)},14e3);knight||s.shot([king,...diners],
board3);let meal=diners.map(dine);guard&&tell2(guard,async x=>{let post=x.x;await x.wait(2600),await x.walk(a-d*6*u*(d>0?1:-1),"sneak"),await bite2(x),await x.walk(post,"run"),x.dir=
-d,await x.play("stare"),still3(x)},9e3),await s.all([...meal,...acts.filter(Boolean)]),tune2.stop(),knight||s.endShot(),s.set(king.pick("quiet")),await put(s,[board3],!1),await s.
all(diners.map(q=>tell2(q,async x=>(await x.jump(s.ground,x.x),x.dir=-d,still3(x))))),await put(s,[seats],!1)},COURT={court};var pretender=p=>!!p.pack.crew&&(!p.suits||p.suits(["king"])),TAKEN=104,LAID=[9,21],HERE=[11,14],THERE=[11,47],OUT=[59,46,33],NOSE2=45,HANGS=17,KINGS={kings:{lead:pretender,with:q=>is(
"bruno")(q),several:!0,mood:1,play:async(s,l)=>{let lump=s.pet,mine=l.find(g=>is("bruno")(g.pet));if(!mine)return;let king=mine.pet,u=lump.cell,tell2=teller(s,l),still3=q=>q.loop(q.
pick("quiet")),d=king.x<lump.x?-1:1,{x0,x1}=s.ground,room2=q=>q.half*2+42*u,ends2=lump.half+king.half+88*u,court2=everyone(s,l).filter(q=>q!==lump&&q!==king).sort((a,b)=>(royal(b)?
1:0)-(royal(a)?1:0)),between3=[],most2=x1-x0-lump.half-king.half-30*u,wide2=ends2;for(let q of court2)between3.length<4&&wide2+room2(q)<most2&&(between3.push(q),wide2+=room2(q));wide2=
Math.max(Math.min(most2,150*u),wide2);let spots2=new Map,stand2=()=>{let mid=clamp3((lump.x+king.x)/2,x0+wide2/2+lump.half+15*u,x1-wide2/2-king.half-15*u);return spots2.clear(),spots2.
set(lump,mid-d*wide2/2).set(king,mid+d*wide2/2),court2.filter(q=>!between3.includes(q)).every((q,i)=>{let at5=side2=>{let who=side2===d?king:lump,x2=spots2.get(who)+side2*(who.half+
q.half+(14+40*(i>>1))*u);return x2>x0+q.half+8*u&&x2<x1-q.half-8*u?x2:void 0},x=at5(i%2?-d:d)??at5(i%2?d:-d);return x!==void 0&&spots2.set(q,x),x!==void 0})};stand2()||(between3.splice(
0,between3.length,...court2),wide2=Math.max(ends2,most2),stand2());let from=spots2.get(lump)+d*(lump.half+50*u),left=wide2-ends2,need=between3.reduce((n,q)=>n+room2(q),0),k=need>left?
Math.max(left,Math.min(need,24*u))/need:1;between3.sort((a,b)=>(a.x-b.x)*d);let at4=from+d*(left-need*k)/2;for(let q of between3)spots2.set(q,at4+d*room2(q)*k/2),at4+=d*room2(q)*k;
await s.all([...spots2].map(([q,x])=>tell2(q,async p=>{await(p.key===lump.key?p.walk(x,q===king||q===lump?void 0:"run"):p.jump(s.ground,x)),p.dir=Math.sign((spots2.get(q===lump?king:
lump)-x)*(between3.includes(q)?-1:1))||1,still3(p)}))),lump.dir=d,s.set("stare");let over6=!1;s.tick(()=>over6?!1:mine.here&&royal(king)&&pretender(lump)?!0:(lump.go(async p=>{await p.
back(),await p.settle()}),!1)),await s.wait(1500);let torn2=!0,bows=court2.map((q,i)=>tell2(q,async p=>{await p.wait(160+i*330);let total=p.pack.total(p.pick("homage"))/p.pack.fps(
p.pick("homage"));for(let n=0;torn2;n++)between3.includes(q)&&face3(p,(n+i)%2?lump.x:king.x),await p.act("homage",{rate:Math.max(1,total/Math.max(.75,1.9-n*.16))});face3(p,lump.x),
still3(p)},2e4));await s.wait(7200);let crown3=s.prop(lump.pack.crown(),-999,-999,"",{of:lump,cell:u}),on2=(p,[x,y])=>crown3.at(p.x+p.dir*x*u,p.y-y*u),fall=s.play("outranked");await s.
wait(900),torn2=!1,await s.all(bows);let f=()=>lump.player.id==="outranked"?Math.floor(lump.player.f):0;await s._(until2(lump,()=>f()>=TAKEN-34,6e3));let bird=new Page(s,king);bird.
dir=-d,s.sound("flap",{loud:.6}),await bird.fly(lump.x+d*LAID[0]*u,lump.y-(LAID[1]+HANGS)*u,1250,{high:34}),await s._(until2(lump,()=>f()>=TAKEN,1500));let carried2=!0;s.tick(()=>(carried2&&
crown3.at(bird.x,bird.y+HANGS*u),carried2)),crown3.at(bird.x,bird.y+HANGS*u),s.among(crown3.el,king),s.sound("coin",{loud:.6}),bird.dir=d,await bird.fly(king.x+king.dir*THERE[0]*u,
king.y-(THERE[1]+HANGS)*u,1500,{high:26}),carried2=!1,on2(king,THERE),s.sound("clink",{loud:.7,x:king.x}),await bird.fly(king.x+d*24*u,king.y-62*u,380),bird.dir=king.dir,await bird.
fly(king.x+d*9*u,king.y-34*u,380),bird.home(),await s.all(court2.map((q,i)=>tell2(q,async p=>{await p.wait(i*170),face3(p,king.x),await p.act("homage",{rate:1.3}),still3(p)}))),await s.
_(fall),s.set("crownless");let crew2=new Crew2(s,lump,d);await s.wait(700);let back7=OUT[1]*u*d+lump.x,nose=king.x-d*NOSE2*u;crew2.go(!0),await crew2.run(nose,d),crew2.go(!1),crew2.
arms=!0,s.sound("peeps",{x:crew2.x}),await s.wait(1100);let[fx,fy]=[king.x+king.dir*THERE[0]*u,king.y-THERE[1]*u],nod2=tell2(king,async p=>{await p.act("homage"),still3(p)});await s.
wait(560),s.among(crown3.el,lump),await s.carry(620,t=>{let k2=t*t;crown3.at(lerp(fx,crew2.x,ease(t)),lerp(fy,s.ground.y-12*u,k2),0,-d*.5*hill(t))}),crew2.crown=crown3,crew2.dip(),
s.sound("clink",{loud:.5,x:crew2.x}),await s.wait(420),await nod2,crew2.arms=!1,crew2.go(!0),await crew2.run(back7+d*5*u,-d),crew2.go(!1),crew2.arms=!0,await s.wait(350),crew2.dip(),
await s.wait(180),crew2.crown=null,s.sound("heave",{by:lump,x:crew2.x});let[cx,cy]=[crew2.x,s.ground.y-12*u];await s.carry(560,t=>crown3.at(lerp(cx,lump.x+d*HERE[0]*u,t),lerp(cy,lump.
y-HERE[1]*u,t)-24*u*hill(t),0,-d*.35*hill(t))),crown3.away(0),crew2.away(),s.sound("thump",{loud:.4});let up=s.play("recrowned");await s.wait(3e3),await s.all(court2.map((q,i)=>tell2(
q,async p=>{await p.wait(i*240),face3(p,i%2?king.x:lump.x),await p.act("homage",{rate:1.5}),still3(p)}))),await up,over6=!0}}},Crew2=class{constructor(s,lump,d){Object.assign(this,
{s,lump,u:lump.cell,d,dir:d,x:lump.x+d*OUT[1]*lump.cell,f:0,low:0,near:0}),this.wide=13,this.prop=s.prop(this.pic(),this.x,s.ground.y+this.u,"",{of:lump,cell:this.u}),s.tick(()=>{if(this.
gone)return!1;this.f+=this.runs?.5:.25,this.low=Math.max(0,this.low-.12);let near6=this.runs||this.crown?1:0;return this.near+=(near6-this.near)*.12,this.show(),!0}),this.show()}pic(){
let w=13-4*(this.near||0);return this.lump.pack.crew([-1,0,1].map(i=>({x:i*w*-this.dir,i})),{f:Math.floor(this.f),runs:!!this.runs,dir:this.dir,arms:this.arms,low:this.low>.3},this.
lump.player.dress)}show(){let{u,s}=this,p=this.pic(),b=this.runs&&Math.floor(this.f)%6<3?u:0;this.prop.show(p.px),this.prop.at(this.x,s.ground.y+u),this.crown&&this.crown.at(this.x,
s.ground.y-(this.runs?9:10)*u+(this.low>.3?2*u:0)-b)}go(on2){this.runs=on2,on2&&(this.arms=!1)}dip(){this.low=1}run(to,dir){let x=this.x;return this.dir=dir,this.s.carry(clamp3(Math.
abs(to-x)/this.u/62*1e3,500,4200),t=>this.x=lerp(x,to,t))}away(){this.gone=!0,this.prop.away(0)}};var DOWN2={bow:.45,hx:-5,hy:21,nod:-.3},SNAP={bow:1,hx:0,hy:3,nod:0},WIDE={jaw:.9},SNIFF={bow:.3,hx:-6,hy:25,nod:-.2},AHEAD=230,on=(p,x,y)=>[p.x-p.dir*(x-38)*p.cell,p.y+(y-56)*p.cell],
GRIP=[16,53],wideEnough=p=>{let{together,unit}=p.world,s=together.stage(p,AHEAD*1.3*unit);return s.x1-s.x0>AHEAD*unit},dragon={lead:p=>is("gus")(p)&&(!p.world||wideEnough(p)),several:!0,
whole:!0,mood:2,longest:11e4,play:async(s,l)=>{let gus=s.pet,u=s.u,{world}=s;s.star=gus;let place=world.together.stage(gus,AHEAD*1.3*u);gus.key!==place.key&&await s.jump(place,clamp3(
gus.x,place.x0+gus.half,place.x1-gus.half));let tell2=teller(s,l),others2=everyone(s,l).slice(1),{x0,x1}=s.ground,half2=gus.x>(x0+x1)/2?-1:1,d=!world.exits(s.ground,half2)&&world.exits(
s.ground,-half2)?-half2:half2,side2=d>0?x1:x0,sight=world.view((x0+x1)/2,s.ground.y-1),end=d>0?Math.max(sight.x1,x1):Math.min(sight.x0,x0),off=end+d*110*u,brink=Math.abs(end-side2)>
12?side2-d*24*u:null,quiet=q=>q.loop(q.pick("quiet")),gusTo=id=>s.play(id),wide2=others2.reduce((n,q)=>n+q.half*2,0),free=Math.max(0,x1-x0-AHEAD*u-gus.half),crowd=Math.min(wide2,free),
home=side2-d*clamp3(AHEAD*u+Math.max(0,free-crowd)*.6,0,AHEAD*1.4*u),rumble=force=>s.shake(2+6*force);for(let force of[.35,.6,.9]){if(rumble(force),force>.5)for(let q of others2)tell2(
q,x=>(x.dir=d,x.loop(x.pick("scared"))));await s.wait(560)}let calm4=s.mute(others2);await s.walk(home,"run"),gus.dir=d,s.set("stare");let line3=[...others2].sort((a,b)=>(b.x-a.x)*
d),spots2=row(line3,home-d*(gus.half+(line3[0]?.half||0))*.95,-d,Math.max(1,crowd-gus.half));for(let[q,x]of spots2)tell2(q,async p=>{p.key!==s.pet.key?await p.jump(s.ground,clamp3(
x,...p.range())):await p.walk(clamp3(x,...p.range()),"run"),p.dir=d,p.loop(p.pick("scared"))});s.says(gus,"A dragon! Stand behind me!",1900,{as:"yelp"}),await gusTo("enguard"),s.set(
"guard");let at4=on({x:home,y:gus.y,dir:d,cell:gus.cell},...GRIP),it=new Dragon(s,off,-d,[gus,...others2]),pole4=new Lance(s,[gus]),near6=it.stand(DOWN2,...HELD,at4[0],-d),away3=async({
eye=null,rounds:rounds2,gait="gallop"}={})=>{gait==="gallop"?await it.up(180):await it.turn(d),it.eye=eye;let o={gait,rounds:rounds2,stop:!1},to=off+(it.hold==="log"?d*LOG*u/2:0);if(brink===
null)return it.go(to,o);(brink-it.x)*d>0&&await it.go(brink,o),await it.flies(to,{out:!0,high:it.hold==="log"?20:34})},back7=async(x,{sniffs,...o}={})=>{it.dir=-d,brink!==null&&(await it.
flies(brink,{high:it.hold==="log"?20:34}),o.heavy&&rumble(.8)),x!==void 0&&await it.run(x,o)};s.risks.push(()=>it.gone=!0),s.eyes=()=>it.x,pole4.prop.el.style.zIndex=6,it.eyes="wid\
e",calm4(),await s._(back7(near6+d*26*u,{slide:34,heavy:!0})),calm4=s.mute(others2),it.eye=gus,s.sound("drumroll",{loud:.5}),await s._(it.to({wing:1,nod:.35,hy:-4,hx:5},620)),await s.
wait(420),it.to({wing:.2,nod:-.05,hy:3,hx:-5},120).then(()=>it.jump(4,200)),it.says("yip"),s.says(it.top,"Woof!",1100),it.eyes="look",await s.wait(500),it.pants=!0,it.joy=1,await s.
_(it.to({wing:0,nod:0,hy:0,hx:0},300)),await s.wait(700),it.to({...SNAP,...WIDE,wing:.3},300),s.set("charge"),await s.carry(340,()=>{}),it.pants=!1;let from=gus.x,[hold2]=on({x:0,y:0,
dir:d,cell:gus.cell},12.5,33.4),meet2=it.head(...HELD,{...it.P,...SNAP})[0]-hold2;await s.carry(Math.max(260,Math.abs(meet2-from)/u/95*1e3),t=>gus.x=from+(meet2-from)*t),(what=>{pole4.
hide(),it.hold=what,it.P.jaw=0,s.sound("snap",{x:it.x})})("lance");let lost=gusTo("robbed");it.eyes="wide",await s.wait(260),await s._(it.to({bow:0,hy:-3,nod:.15,wing:0},240)),it.eyes=
"happy",it.flaps=.5,await s._(it.to({nod:0,hy:0},160)),await s._(it.jump(7,260)),await s._(it.jump(9,280)),it.flaps=0,it.eyes="look",it.eye=gus,await s._(lost),s.set(gus.pick("quie\
t"));let drop2=async(looks2=1)=>{await s._(it.to({sit:0,...DOWN2},380)),await s.wait(120),it.hold="",pole4.dir=d,pole4.show(...it.head(...HELD),-DOWN2.nod),it.P.jaw=.8,it.eye=pole4,
await s._(pole4.fly(...at4,100,{high:0,a:0})),s.sound("clatter",{x:at4[0],loud:.5}),await s._(it.up(260)),await s._(it.go(near6+d*13*u,{back:!0})),it.joy=1,await s._(it.sit()),it.pants=
!0;for(let e of[gus,pole4,gus].slice(0,looks2))it.eye=e,await s.wait(360)},pick2=async()=>{await s.walk(home),gus.dir=d;let has13=gusTo("picks");await s.wait(690),pole4.hide(),await s.
_(has13),it.eye=gus},hurl=async(x,ms,high)=>{let has13=gusTo("hurls");it.joy=1;let ready=it.up(180).then(()=>it.go(near6+d*34*u,{back:!0,rounds:2.9})).then(()=>it.to({bow:1,hy:5},150));
await s.wait(860),pole4.dir=d,pole4.show(...on(gus,10,28),.5),it.eye=pole4,it.pants=!1;let lands=s._(pole4.fly(x,gus.y-3*u,ms,{high,a:-Math.PI*3}));return await s._(ready),await s.
wait(170),await s._(it.to({bow:0,hy:0,nod:.2},160)),{lands,has:has13}};s.set(gus.pick("quiet"));let step=s.walk(home);await s._(it.go(near6,{back:it.x*d<near6*d})),await step,gus.dir=
d,await drop2(3),calm4();for(let q of others2)tell2(q,x=>(x.dir=d,quiet(x)));await pick2(),s.says(gus,"Shoo!",1100,{as:"cross"});let reach3=Math.abs(end-gus.x)/u,fling=high=>hurl(end+
d*60*u,clamp3(700+reach3*1.1,1050,2200),high),first=await fling(146),after3=s._(it.turn(d).then(()=>away3({eye:pole4})));await first.lands,pole4.hide(),s.sound("clatter",{x:end,loud:.5}),
await first.has,gus.dir=d,s.set(gus.pick("quiet")),await after3,await s.wait(500),it.hold="lance",it.flaps=.4,await s._(back7(near6,{slide:20})),it.flaps=0,it.eye=gus,await drop2(),
await pick2();let trick=gusTo("feints");it.up().then(()=>it.to({bow:.9},220)),await s.wait(1320),it.pants=!1;let search=away3();await s._(trick),s.set("sniggers");for(let[i,q]of others2.
entries())tell2(q,async x=>(await x.wait(i*140),await x.act("tickle",{rate:1.2}),quiet(x)),3500);await s._(search),await s.wait(900),it.joy=0,it.eyes="look",await s._(back7()),it.dir=
-d,brink===null?Object.assign(it.P,SNIFF):await s._(it.to(SNIFF,260)),it.eye={x:home,y:gus.y},it.sniffing=!0;for(let[far4,ms]of[[104,420],[84,300],[56,380]])await s._(it.go(near6+d*
far4*u,{rounds:1.8})),await s.wait(ms);it.sniffing=!1,await s._(it.up(280)),s.says(it.top,"?",1e3),it.says("huh"),it.eye=gus,await s._(it.sit()),await s._(it.to({nod:.22,hx:3},200)),
await s.wait(600),await gusTo("enguard"),s.set("guard"),it.joy=1,it.eyes="wide",it.P.ear=.6,await s._(it.to({nod:0,hx:0,hy:-3},120)),await s.wait(380),it.eyes="look",it.P.ear=0,await s.
_(it.run(near6,{slide:16})),it.eye=gus,await s.wait(300);let last=await fling(170),gone=s._(away3({eye:pole4}));await s.all([last.lands,last.has]),pole4.hide(),gus.dir=d;let triumph=s.
play("proud",{rate:1.7});await gone,await triumph,s.set("stare"),await s.wait(250),s.sound("cricket",{loud:.6}),await s.wait(1300);for(let force of[.4,.7])rumble(force),await s.wait(
420);it.hold="log",it.joy=1;let far3=near6+d*26*u;await s._(back7(far3,{slide:26,heavy:!0})),it.eye=gus,await s.wait(380),await s._(it.to({hy:9,hx:-4,bow:.8},340)),it.hold="",it.P.
jaw=.8;let wood=s.prop(log(),0,0,"pxm-back"),[wx,wy]=it.head(34,40);wood.el.style.transformOrigin="50% 50%";let lay2=(x,y)=>{wood.at(x,y),d>0?wood.el.style.transform+=" scaleX(1)":
wood.el.style.transform+=" scaleX(-1)",wood.el.style.clipPath=""};await s.carry(240,t=>lay2(wx,wy+8*u+(gus.y-wy-8*u)*t*t)),rumble(.8),s.sound("knock",{x:wx}),gus.dir=d,await s.carry(
200,t=>lay2(wx,gus.y-5*u*hill(t))),lay2(wx,gus.y),await s._(it.to({hy:0,hx:0,bow:0,jaw:0},220)),await s._(it.sit()),it.pants=!0,await s.wait(600),s.says(gus,"That is not my lance.",
1800),it.pants=!1,it.joy=0,it.to({hy:7,ear:-.3},400),s.wait(450).then(()=>it.says("whine")),await s.wait(1200),it.to({hy:0,ear:.6},160),it.eyes="wide",it.says("yip"),s.says(it.top,
"!",800),await s.wait(500),it.eyes="look",it.P.ear=0,await s._(away3({rounds:2.9})),await s.wait(500),it.hold="lance",it.joy=1,await s._(back7(near6,{slide:20})),it.eye=gus,await drop2(),
await pick2(),s.set("guard"),s.says(gus,"Good boy.",1700),await s.wait(700),it.pants=!1,it.eyes="happy",it.joy=.5,await s._(it.up()),await s._(it.go(near6)),await s._(it.sit()),await s.
_(it.to({hy:13,hx:-6},420)),s.sound("drumroll",{loud:.5}),s.shot([gus],it.prop);let dubbed=gusTo("dubs");for(let ms of[1080,1370]){await s.wait(ms);let[x,y]=it.head(22,18);for(let[
i,j]of[[-1,-.4],[-.3,-1],[.8,-.6]])s.bit(x,y,{color:"#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*u,0]]})}await s._(dubbed),s.endShot();let put3=gusTo("sheathes").then(()=>s.set(gus.pick(
"quiet")));s.sound("fanfare",{loud:.7}),s.burst(it.x-d*20*u,s.ground.y-80*u,["#f2b632","#ffe48a","#d62f3f","#8563d6"],18,34*u,2*u),it.joy=1,it.flaps=.9;for(let q of others2)tell2(q,
async x=>(await x.act("party",{rate:1.2}),quiet(x)),3200);await s._(it.up());for(let i=0;i<2;i++)await s._(it.jump(15,380));it.flaps=0,it.eyes="look",await s._(put3),it.eye=gus,await s.
_(it.go(near6-d*14*u)),await s._(it.to({hy:8,hx:-7,bow:.7,jaw:.6},260)),it.prop.el.style.zIndex=6,it.eyes="happy",it.tongue="lick",it.lap=-.6,await s.wait(150);let wet=gusTo("licke\
d");await s.carry(520,t=>(it.lap=-.6+1.5*ease(t),it.P.hy=8-6*ease(t),it.P.bow=.7*(1-ease(t)))),it.tongue="",it.pants=!0,await s._(it.to({hy:0,hx:0,jaw:0},220)),it.prop.el.style.zIndex=
"",wet.then(()=>s.set(gus.pick("quiet"))),await s.wait(1500),it.pants=!1,it.eyes="look",s.says(it.top,"Woof!",1e3),it.says("woof"),await s.wait(700),await s._(it.go(far3,{back:!0})),
await s._(it.to({...WIDE,hy:14,hx:-4,bow:.9},340)),it.hold="log",it.P.jaw=0,wood.away(0),s.sound("snap",{x:it.x}),await s._(it.to({hy:0,hx:0,bow:0},260));let leaves4=away3({gait:"t\
rot"});await s.wait(500);for(let q of[gus,...others2])tell2(q,async x=>(await x.act("hello",{rate:1.2}),quiet(x)),3e3);await s._(leaves4),it.leave();for(let q of[gus,...others2])world.
count(q,"dragon");await s.wait(500)}},DRAGON={dragon};var tossed=(g,away3)=>g.do(async x=>{await flung(x,away3,1.1),await x.act("failed",{rate:1.4}),near2(x)?await yields(x,away3):x.loop(x.idle())},9e3),near2=x=>{let n=x.world.spots.fought;
return!!n&&Math.abs(x.x-n.x)<n.half+x.half+20*x.world.unit},yields=async(x,away3)=>{let n=x.world.spots.fought;n&&(n.has(x)&&await n.out(x,away3),await x.walk(clamp3(n.x+away3*(n.half+
x.half+22*x.world.unit),...x.range())),face(x,n),x.loop(x.idle()))},TOOLS2={sweep:async(s,p,g,side2,hits)=>{let n=s.world.spots.of(p);await s._(p.walk(n.x+side2*47*s.u)),face(p,n),
g.do(x=>(face(x,p),x.loop(x.pick("scared"))));let call=s.play("sweep");for(let[i,f]of hits.entries())if(await s._(until(p,()=>p.player.f>=f||p.player.id!=="sweep")),s.sound("thump",
{x:n.x,loud:.5+i*.2}),i<hits.length-1)g.pet.wobble(.35+i*.2);else if(!s.firm){let gone=tossed(g,-side2);return s.react("laugh"),await s._(call),s._(gone)}await s._(call)},loud:async(s,p,g,side2,hits)=>{
let n=s.world.spots.of(p);await s._(p.walk(n.x+side2*62*s.u)),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));let call=s.play("loud");for(let[i,f]of hits.entries())if(await s._(until(
p,()=>p.player.f>=f||p.player.id!=="loud")),i<hits.length-1)g.pet.wobble(.25+i*.2),i||g.do(x=>x.loop(x.pick("scared")));else{let gone=tossed(g,-side2);return s.react("ouch"),await s.
_(call),s._(gone)}},knife:async(s,p,g,side2,hits)=>{let n=s.world.spots.of(p);await s._(p.walk(n.x+side2*(g.pet.half+49*s.u))),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));let call=s.
play("knife");await s._(until(p,()=>p.player.f>=hits[0]||p.player.id!=="knife")),g.do(x=>x.loop(x.pick("scared"))),s.react("ouch"),await s._(until(p,()=>p.player.f>=hits[1]||p.player.
id!=="knife")),s.says(g.pet,"I was just leaving.");let gone=g.do(async x=>{await x.wait(700),await n.out(x,-side2),await x.stride(clamp3(x.x-side2*90*s.u,...x.range()),x.pack.moves.
flee||x.pack.moves.run||x.pack.moves.walk),face(x,p),x.loop(x.pick("scared"))},9e3);await s._(call),await s._(gone)}},NESTS={squatter:{lead:p=>!!p.pack.spot?.tools,pick:lead=>{let n=lead.
world.spots.of(lead);return n.on&&n.sitter&&n.sitter!==lead?[n.sitter]:null},play:async(s,q)=>{let p=s.pet,w=s.world,n=w.spots.of(p),d=p.pack.spot,u=s.u,g=null;if(!n.sitter||n.sitter===
p){if([g]=s.invite(!0,q),!g||(g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),x.loop(x.idle())}),!n.on&&!await s._(n.build(p))))return;await s.wait(900);let[a2,b2]=p.range(),
k=q.x<n.x?1:-1,room2=d2=>d2>0?b2-n.x:n.x-a2,off=room2(k)>80*u?k:room2(-k)>room2(k)?-k:k;if(await s._(n.out(p,off)),await s._(p.walk(clamp3(n.x+off*96*u,a2,b2))),p.dir=off,p.loop(p.
pick("quiet")),await s._(g.do(x=>n.enter(x),12e3)),n.sitter!==q)return;g.do(x=>x.loop(x.pick("quiet"))),await s.wait(1600)}p.key!==n.key&&await s._(p.jump(n.surface,clamp3(n.x+(p.x<
n.x?-1:1)*100*u,...p.range(n.surface)))),s.star=p,n.keeps=q,s.risks.push(()=>{n.keeps===q&&(n.keeps=null)});let[a,b]=p.range(),d0=p.x<n.x?-1:1,side2=n.x+d0*74*u>=a&&n.x+d0*74*u<=b?
d0:-d0,far3=[n.x+side2*(74*u+p.half),n.x-side2*100*u];if(face(p,n),q.asleep||(g||=s.invite(!0,q)[0]),aside(s,Math.min(...far3),Math.max(...far3)),await s._(p.glance("notice")),s.says(
p,one(d.mine),1800),await s.wait(900),await s._(p.walk(n.x+side2*64*u,"run")),face(p,n),g||=s.invite(!0,q)[0],!g||n.sitter!==q)return;await s._(shout(p));let kind2=take(q,s),tools=Object.
keys(d.tools).filter(k=>k!==n.last),tool=one(tools);if(n.last=tool,kind2==="unmoved")await cushion(s,p,g,side2);else if(kind2==="hide"&&Math.random()<.5)await vanished(s,p,g,side2);else{
if(Math.random()<NEST.spite)return spite(s,p,g,side2);kind2==="stomp"&&await stomped(s,p,g,side2),g.here&&n.sitter===q&&(s.shot([p,q],n.front),await TOOLS2[tool](s,p,g,side2,d.tools[tool]),
s.endShot())}n.keeps=null,n.sitter===q&&g.here&&await s._(g.do(x=>yields(x,-side2))),!(!n.on||n.sitter&&n.sitter!==p)&&(w.count(p,"squatter"),await s._(n.enter(p))&&(n.rest(p),s.says(
p,one(d.back),1800),await s.wait(2e3)))}}};async function stomped(s,p,g,side2){let id=g.pet.pick("stomp"),ms=g.pet.pack.total(id)/g.pet.pack.fps(id)*1e3,hit=!1;p.loop(p.idle()),g.do(
async x=>{face(x,p),x.loop(id),await x.wait(ms*.4),hit=!0,x.pack.quakes?.[id]||x.world.quake(x,Math.max(.5,x.pack.heavy||0)),await x.wait(ms*.6),x.loop(x.idle())}),await s._(until(
p,()=>hit,3e3)),s.react("ouch"),await s._(flung(p,side2,.9)),await s._(p.act("failed",{rate:1.4}))}async function cushion(s,p,g,side2){let n=s.world.spots.of(p),q=g.pet,d=p.pack.spot,
calm4=()=>g.do(x=>(face(x,p),x.loop(x.pick("unmoved"))));calm4(),s.firm=!0,await TOOLS2.sweep(s,p,{...g,pet:q,do:calm4},side2,d.tools.sweep),await s._(p.act("snubbed",{rate:1.3}));
let{body:body2}=q.pack,top2=n.lift(q)+(body2.back??(body2.h-(body2.over||0))*.86)*q.cell;await s._(p.walk(n.x+side2*(n.half+p.half*.75))),await s._(p.jump(n.surface,n.x,{high:q.high+
10*s.u,seat:top2,on:q})),p.loop(p.pick("quiet")),s.says(p,one(d.top),2200),s.react("laugh"),s.shot([p,q],n.front),await s.wait(5200),s.endShot(),s.says(q,"…",900),await s.wait(900),
n.keeps=null;let off=g.do(x=>yields(x,-side2));p.loop(p.pick("scared")),await s.wait(140),await s._(p.jump(n.surface,n.x,{high:12*s.u,seat:n.lift(p)})),await s._(off)}async function vanished(s,p,g,side2){
let n=s.world.spots.of(p),q=g.pet,id=q.pick("hide"),there=!1;g.do(async x=>{there=!0,await x.play(id),x.loop(x.idle())},14e3),await s._(until(p,()=>there,2e3)),await s.wait(600),p.
loop(p.pick("thinking")),await s.wait(1500),s.says(p,"Hm. Nobody.",1200),await s._(p.walk(n.x+side2*(n.half+p.half*.75))),await s._(p.jump(n.surface,n.x,{high:40*s.u,seat:n.lift(q)+
q.pack.body.h*q.cell*.5,on:q})),s.sound("squeak",{by:q,x:q.x}),s.shot([p,q],n.front),s.wait(900).then(()=>s.endShot()),s.react("laugh"),g.do(x=>x.act("tickle",{rate:1.2})),await s.
_(flung(p,side2,1)),await s._(p.act("scared",{rate:1.3})),n.keeps=null,await s._(g.do(x=>yields(x,-side2)))}async function spite(s,p,g,side2){let n=s.world.spots.of(p);s.says(p,one(
p.pack.spot.spite),1800),g.do(x=>(face(x,p),x.loop(x.pick("scared")))),await s.wait(700),await s._(p.walk(n.x+side2*(p.pack.spot.gap+4)*s.u)),s.shot([p,g.pet],n.front);let apart3=n.
takeApart(p);g.do(async x=>{await until(p,()=>p.player.id===p.pack.spot.apart&&p.player.f>=24,3e3),n.keeps=null,await n.out(x,-side2),face(x,p),x.loop(x.pick("scared"))}),await s._(
apart3),s.endShot(),g.do(async x=>{await x.act("failed",{rate:1.3}),await x.walk(x.room(x.x-side2*60*s.u))}),s.react("laugh"),await s._(p.act("done"))}var rnd7=(a,b)=>a+Math.random()*(b-a),has8=(p,state)=>!!p.pack.states[state],INK12="#241c30",back2=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86,minds=p=>["sulk","stuck-shrug",
"grumpy"].find(id=>p.pack.anims[id])||p.pick(has8(p,"snubbed")?"snubbed":"waiting"),sulk2=(p,long=2600)=>{let id=minds(p);return p.play(id,{rate:clamp3(p.pack.total(id)/p.pack.fps(
id)/long*1e3,.8,2)})},brief=(p,state,long=1800)=>{let id=p.brief(state);return p.play(id,{rate:clamp3(p.pack.total(id)/p.pack.fps(id)/long*1e3,.8,1.8)})},absent=p=>p.world?friendsOf(
p.world.save,p.id).filter(id=>!p.world.pets.some(q=>q.id===id)).flatMap(id=>p.world.packs.find(k=>k.id===id)||[]):[],friendNear=(p,ok2=()=>!0)=>{let w=p.world,near6=w.pets.filter(q=>q!==
p&&!q.gone&&!q.held&&!q.air&&!q.roof&&q.key===p.key&&ok2(q)),bond=q=>bondOf(w.save,pair2(p.id,q.id));return near6.filter(q=>bond(q)>=5).sort((a,b)=>bond(b)-bond(a))[0]},foeNear=p=>{
let w=p.world;return w.pets.find(q=>q!==p&&!q.gone&&q.key===p.key&&Math.abs(q.x-p.x)<(q.half+p.half)*1.5+40*w.unit&&bondOf(w.save,pair2(p.id,q.id))<=-5)},pairUp=async(s,g,gap=10,{room:room2=0,
move}={})=>{let p=s.pet,q=g.pet,u=s.u,{x0,x1}=s.ground,d=q.x<p.x?-1:1,wide2=Math.min(2*p.half+2*q.half+gap*u,x1-x0),more=clamp3((x1-x0-wide2)/2,0,room2*u),mid=clamp3((p.x+q.x)/2,x0+
wide2/2+more,x1-wide2/2-more),a=mid-d*(wide2/2-p.half),b=mid+d*(wide2/2-q.half);aside(s,mid-wide2/2-more,mid+wide2/2+more);let there=g.do(async x=>{await come(x,s,b,move),face3(x,a),
x.loop(x.idle())});return await s.walk(a,move),p.dir=d,p.loop(p.idle()),await s._(there),d},mirror=l=>pic(l.w,l.h,(x,y)=>l.px[y*l.w+l.w-1-x]),load=0,carries=(s,p,picture5,d)=>{let{
pack:pack3}=p,turned3=pack3.turn==="flip"&&d*pack3.faces<0,id=p.pick("give");if(!pack3.hands||!has8(p,"give")||!has8(p,"take")||pack3.turn==="dir"&&d<0){let it=held(s,picture5,p,.42),
far3=p.half+(picture5.w/2+3)*s.u;return{picture:picture5,far:()=>far3,down:async()=>{let from=[p.x+p.dir*p.reach*.75,p.y-p.high*.3],x=p.x+d*far3;return await toss(s,it,from,[x,s.ground.
y],340,10),it.away(),s.prop(picture5,x,s.ground.y,"",{of:p})},gone:()=>it.away()}}let name=lend(pack3,`load ${load++%12}`,turned3?mirror(picture5):picture5),way=wayOf(pack3,id,pack3.
total(id)-1,name,d),off=()=>d*Math.abs(way?way[0]:p.half/p.cell+6)*p.cell;return p.item=name,{picture:picture5,name,far:()=>Math.abs(off()),down:async()=>{p.dir=d,await p.play(id,{
item:name,had:!0}),p.item=null;let it=s.prop(picture5,p.x+off(),s.ground.y,"",{of:p});return p.loop(p.idle()),it},gone:()=>{p.item=null,p.loop(p.idle())}}},fetches=async(s,p,picture5,d)=>{
let[a,b]=p.range();await p.walk(d<0?a:b,"run"),await p.duck(),await p.wait(450),p.dir=-d;let it=carries(s,p,picture5,-d);return await p.rise(),it},takes=async(s,p,prop,picture5)=>{
let at4=prop.where(),d=Math.sign(at4-p.x)||1;p.dir=d;let it=carries(s,p,picture5,d);if(it.name){let id=p.pick("take"),way=wayOf(p.pack,id,p.pack.intro(id),it.name,d);way&&await p.walk(
at4-d*Math.abs(way[0])*p.cell,"calm"),p.dir=d,p.wait(60).then(()=>prop.away(0)),await p.play(id,{item:it.name}),p.loop(p.pack.moves.carry.id,{item:it.name,rate:.01,had:!0,steady:!0})}else
prop.away(0);return it},takesAway=async(s,p,it,d)=>{let[a,b]=p.range();await p.walk(d<0?a:b,"carry"),await p.duck(),it.gone(),await p.wait(500),p.dir=-d,await p.rise()},snackOf=p=>{
let all2=p.pack.foods.filter(f=>onShow("foods",f,p.own)),l=all2.filter(f=>!WHOLE.includes(f.id));return p.pack.thing(one(l.length?l:all2).id)},half=(t,right)=>{let w=Math.ceil(t.w/
2);return pic(w,t.h,(x,y)=>t.px[y*t.w+x+(right?t.w-w:0)])},over2=(low,high,lift=0)=>{let w=Math.max(low.w,high.w),h=Math.max(low.h,high.h+lift),at4=(l,x,y)=>{let i=x-(w-l.w>>1);return i>=
0&&i<l.w&&y>=0&&y<l.h?l.px[y*l.w+i]:null};return pic(w,h,(x,y)=>at4(high,x,y-(h-high.h-lift))||at4(low,x,y-(h-low.h)))},PLATE=sketch({k:INK12,a:"#ffffff",b:"#c3c9dc"},"kkkkkkkkkkkk\
kkkkkkkk","kaaaaaaaaaaaaaaaaaak",".kkbbbbbbbbbbbbbbkk.","...kkkkkkkkkkkkkk..."),bitten=t=>{let r=Math.max(3,t.h*.34);return pic(t.w,t.h,(x,y)=>{let c=t.px[y*t.w+x],n=Math.min(Math.
hypot(x-t.w,y-t.h*.2),Math.hypot(x-t.w-1,y-t.h*.72))-r;return!c||n<0?null:n<1?INK12:c})},RIBBON="#8a5fe0",tied=t=>{let bow2=sketch({k:INK12,r:RIBBON,l:"#b79bff"},".kkk.kkk.","klrrk\
rrlk","krrrkrrrk",".kkkrkkk."),m=t.w>>1;return over2(pic(t.w,t.h,(x,y)=>{let c=t.px[y*t.w+x];return c&&Math.abs(x-m)<1.5?RIBBON:c}),bow2,t.h-1)},BOW=sketch({k:INK12,r:RIBBON,l:"#b7\
9bff"},".kkk.kkk.","klrrkrrlk","krrrkrrrk",".kkkrkkk.","..krkrk..","..kk.kk.."),WORD=["###.###.##..#.#","#...#.#.#.#.#.#","###.#.#.##...#.","..#.#.#.#.#..#.","###.###.#.#..#."],LETTER=pic(
21,17,(x,y)=>!x||!y||x===20||y===16?INK12:WORD[y-4]?.[x-3]==="#"?"#c0392f":y===12&&x>2&&x<9?"#b9b2c4":"#fffaf0"),hearts=(s,p,n=5)=>{for(let i=0;i<n;i++)s.bit(p.x+rnd7(-.6,.6)*p.half,
p.y-p.high*.9,{text:"♥",color:one(["#ff7f9f","#ff5f6d","#ffb0c4"]),size:rnd7(7,11)*s.u,delay:i*220,ms:1300,to:[[rnd7(-6,6)*s.u,-14*s.u,1],[rnd7(-12,12)*s.u,-30*s.u,0]]})},dust=(s,x,y,n=6,colors=[
"#ffffff","#dfe3f2"])=>{for(let i=0;i<n;i++)s.bit(x+rnd7(-5,5)*s.u,y-rnd7(0,5)*s.u,{color:one(colors),size:rnd7(1,2.2)*s.u,ms:rnd7(400,800),to:[[rnd7(-14,14)*s.u,rnd7(-10,-2)*s.u,0]]})},
MOVES={five:async(s,b,{mid,top:top2})=>{s.wait(230).then(()=>s.burst(mid,top2,["#ffd45e","#ffffff","#ff9ec4"],9,34*s.u,2*s.u)),await b(x=>x.jump(x.ground,x.x,{high:26*s.u}))},bump:async(s,b,{
mid,low})=>{await b(async x=>{let from=x.x,d=Math.sign(mid-x.x),near6=mid-d*x.half*.92;x.dir=d,x.loop(x.pick("quiet")),await x.over(260,t=>x.x=lerp(from,near6,t*t)),d>0&&(s.sound("\
thump",{x:mid}),s.burst(mid,low,["#ffffff","#ffd45e"],7,26*s.u,2*s.u)),await x.over(240,t=>x.x=lerp(near6,from,ease(t)))})},spin:async(s,b)=>{s.sound("whoosh"),await b(async x=>{x.
loop(x.idle());for(let i=0;i<6;i++)x.dir=-x.dir,await x.wait(110)})},bow:(s,b)=>b(x=>brief(x,has8(x,"homage")?"homage":"meet",1700)),hops:async(s,b)=>{await b(async(x,first)=>{first||
await x.wait(260);for(let i=0;i<2;i++){x.loop(x.pick("leap")),s.sound("hop",{x:x.x,loud:.6});let y=x.y;await x.over(300,t=>x.y=y-14*s.u*hill(t)),x.y=y,x.loop(x.idle()),await x.wait(
230)}})},wiggle:(s,b)=>b(x=>brief(x,"tickle",1300))},shakeOf=(a,b)=>{let l=Object.keys(MOVES),out2=[],n=[...pair2(a,b)].reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)>>>0,7);for(;out2.
length<3;)out2.push(...l.splice(n%l.length,1)),n=Math.floor(n/7)+11;return out2},shake=async(s,g,d)=>{let p=s.pet,q=g.pet,at4={mid:(p.x+d*p.half+q.x-d*q.half)/2,top:p.y-Math.min(p.
high,q.high)-12*s.u,low:p.y-Math.min(p.high,q.high)*.5},both=fn=>s.all([s._(fn(p,!0)),g.do(x=>fn(x,!1))]);for(let id of shakeOf(p.pack.id,q.pack.id))await MOVES[id](s,both,at4),both(
async x=>{face3(x,at4.mid),x.loop(x.idle())}),await s.wait(160)},LINE=pic(17,11,(x,y)=>Math.abs(16-x-y*1.5)<1.6&&y%4!==3?x%3?"#ffffff":"#dfe3f2":null),CHALK=sketch({k:"#8a8fa8",w:"\
#ffffff"},"kkkk","kwwk","kwwk","kwwk","kwwk","kkkk"),chalkLine=(s,x)=>{let line3=s.prop(LINE,x,s.ground.y,"pxm-back"),h=LINE.h*s.u;return{x,show:(k,gone=0)=>line3.el.style.clipPath=
`inset(${h*(1-k)}px 0 ${h*gone}px 0)`,away:()=>line3.away(0)}},smudge=async(s,p,line3,from,to)=>{let x=p.x,d=p.dir;p.loop(p.pack.moves.walk.id,{rate:1.6});for(let i=0;i<4;i++){let a=from+
(to-from)*(i+1)/4;s.sound("scrape",{x:line3.x,loud:.35}),await p.over(230,t=>p.x=x+d*(i%2?3:-3)*s.u*Math.sin(Math.PI*t)),line3.show(1,a),dust(s,line3.x,s.ground.y)}p.x=x,p.loop(p.idle())},
JOKES2={story:[["Once upon a time","there was a whale."],["He was very","hungry."],["So he ate","the story."]],end:"The end.",leaks:["Tell him he leaks.","Tell him he is a wall."],
tell:["Tell him I am not here.","Tell him I can see him."],peace:"He says you look nice today.",mine:["My side.","MY side."],line:["What line?","I see no line."],back:["There you a\
re!","You are late.","I counted the minutes."]},show=0,TRY=[async(s,g,d)=>{let p=s.pet,q=g.pet,it=await s._(fetches(s,p,LETTER,-d));await s.walk(q.x-d*(q.half+14*s.u+LETTER.w*.5*s.
u+it.far()),"carry");let paper3=await s._(it.down());await s.walk(p.x-d*16*s.u,"calm"),p.dir=d,p.loop(p.pick("quiet")),s.sound("page",{x:q.x}),await s._(g.do(async x=>{face3(x,p.x),
await brief(x,"thinking",2200),s.says(x,"It is one letter short.",2400),x.loop(x.idle()),await x.wait(1500)},12e3)),s.best?.([p,q],paper3),p.loop(p.pick("thinking")),await s._(g.do(
async x=>{x.dir=d,await sulk2(x),x.dir=d,x.loop(x.idle())}));let again=await s._(takes(s,p,paper3,LETTER));p.dir=-d,await s._(takesAway(s,p,again,-d))},async(s,g,d)=>{let p=s.pet,q=g.
pet,left=bitten(snackOf(q)),it=await s._(fetches(s,p,left,-d));await s.walk(q.x-d*(q.half+10*s.u+left.w*.5*s.u+it.far()),"carry");let lies2=await s._(it.down());await s._(g.do(async x=>{
face3(x,p.x),await brief(x,"thinking",1600),s.says(x,"...",1900),x.loop(x.idle()),await x.wait(1700),s.says(x,"There is a bite in it.",2200),await x.wait(1300)},12e3)),s.best?.([p,
q],lies2),p.loop(p.pick("thinking")),await s.wait(1100),s.says(p,"It came like that.",2e3),await s.wait(1500),g.do(async x=>{x.dir=d,await sulk2(x),x.dir=d,x.loop(x.idle())}),await s.
wait(900),await s._(bite(s,p,{picture:left,x:lies2.where(),prop:lies2})),s.react("blame"),await s.wait(700)},async(s,g,d)=>{let p=s.pet,q=g.pet,u=s.u,bread=p.pack.thing((p.pack.foods.
find(f=>!WHOLE.includes(f.id))||p.pack.foods[0]).id),gift2=tied(bread),it=await s._(fetches(s,p,gift2,-d));await s.walk(q.x-d*(q.apart("gift")+(bread.w/4+3)*u+it.far()),"carry");let lies2=await s.
_(it.down());p.pack.anims.kneel?p.loop("kneel"):p.loop(p.pick("quiet")),await s._(g.do(async x=>{x.dir=d,x.loop(x.idle()),await x.wait(1400),face3(x,p.x),await brief(x,"thinking",2200),
x.loop(x.idle()),await x.wait(500),s.says(x,"Fine.",1500),await x.wait(900)},14e3)),s.best?.([p,q],lies2);let mid=lies2.where(),w=Math.ceil(bread.w/2),off=(w/2+3)*u,y=s.ground.y;lies2.
away(0),s.sound("unknot",{x:mid});let bow2=s.prop(BOW,mid,y-bread.h*u),halves=[0,1].map(k=>{let picture5=half(bread,k);return{picture:picture5,k,x:mid+(k?off:-off),prop:s.prop(picture5,
mid+(k?1:-1)*w*u/2,y)}});s.sound("crack",{x:mid,loud:.5}),await s.carry(360,t=>{for(let h of halves)h.prop.at(mid+(h.k?1:-1)*(w/2+3*t)*u,y-6*u*hill(t));bow2.at(mid,y-bread.h*u*(1-t*
t)-10*u*hill(t))});let his=halves[d>0?0:1],theirs=halves[d>0?1:0];p.loop(p.idle()),await s.all([s._(bite(s,p,his)),g.do(x=>bite(s,x,theirs))]),s.best?.([p,q]),hearts(s,q),s.react("\
laugh"),g.do(x=>brief(x,"tap",2400)),await s._(brief(p,"done",2600));let again=await s._(takes(s,p,bow2,BOW));await s._(takesAway(s,p,again,p.nearer))}],TIES={sorry:{lead:p=>!!p.pack.
sorry,first:(q,p)=>p.world.together.owes(p,q)>0,mood:0,longest:9e4,play:async(s,q)=>{let p=s.pet,t=s.world.together,[g]=s.invite(!0,q);if(!g)return;let due4=t.owes(p,q),d=await pairUp(
s,g,60,{room:6}),n=due4||(s.shared?s.pickOne("try",[1,2,3]):show++%TRY.length+1);g.do(async x=>{await x.wait(500),x.dir=d,x.loop(x.idle())}),await s.wait(700),n<3&&has8(p,"thinking")&&
await s._(brief(p,"thinking",1500)),await TRY[n-1](s,g,d),due4&&t.sorry(p,q)}},line:{lead:()=>!0,only:"rivals",mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;
let d=await pairUp(s,g,74,{room:4}),mid=(p.x+d*p.half+q.x-d*q.half)/2,from=p.x,chalk=await s._(fetches(s,p,CHALK,-d));await s.walk(mid-d*(chalk.far()+2*u),"carry"),p.dir=d;let line3=chalkLine(
s,mid);line3.show(0),g.do(x2=>(face3(x2,p.x),x2.loop(x2.pick("quiet")))),p.loop(p.pack.moves.carry.id,{item:chalk.name,rate:.01,had:!0,steady:!0});let x=p.x;for(let i=0;i<6;i++)s.sound(
"scratch",{x:mid,loud:.4}),await s.carry(210,t=>{p.x=x+d*(i%2?-2:2)*u*Math.sin(Math.PI*t),line3.show((i+t)/6)}),dust(s,mid,s.ground.y-i/6*LINE.h*u,2);p.x=x,s.sound("crack",{x:mid,loud:.5}),
dust(s,p.x+d*p.half,s.ground.y-p.high*.3,10),chalk.gone(),await s._(p.stride(from,p.pack.moves.walk)),p.dir=d,p.loop(p.idle()),s.says(p,JOKES2.mine[0],1600),await s.wait(1300),s.says(
q,JOKES2.mine[1],1700),s.best?.([p,q]),await s.wait(1700);let off=g.do(async x2=>{x2.dir=d,await sulk2(x2),x2.dir=d,x2.loop(x2.pick("quiet"))});p.dir=-d,await s._(sulk2(p)),p.dir=-d,
p.loop(p.pick("quiet")),await s._(off);let m=s.guests.find(x2=>x2!==g&&x2.here&&!x2.pet.roof&&x2.pet.key===p.key),walks2=async x2=>{s.kept=null;let side2=Math.sign(mid-x2.x)||1;return await x2.
walk(mid,"calm"),x2.dir=side2,await smudge(s,x2,line3,0,1),line3.away(),s.says(x2,"Is this yours?",1700),await x2.wait(1500),side2};if(m){let passes=m.do(async x2=>{await walks2(x2),
await x2.walk(x2.room())},16e3);await until2(p,()=>Math.abs(m.pet.x-mid)<8*u||!m.here,6e3),await s.wait(900),p.dir=d,p.loop(p.pick("scared")),g.do(x2=>(face3(x2,mid),x2.loop(x2.pick(
"scared")))),await s._(passes)}else p.dir=d,await s.walk(mid,"calm"),await s._(smudge(s,p,line3,0,1)),line3.away(),await s._(brief(p,"thinking",1500)),await s.walk(from,"run");g.do(
async x2=>{x2.dir=d,await sulk2(x2)}),p.dir=-d,await s._(sulk2(p))}},tellhim:{lead:()=>!0,only:"rivals",needs:3,mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,t=s.world.together,third=s.
pickOne("who passes it on",t.others(p,!0).filter(x=>x!==q)),[g]=s.invite(!0,q),[h]=third?s.invite(!0,third):[];if(!g||!h)return;let m=h.pet,gap=p.half+q.half+2*m.half+24*u,{x0,x1}=s.
ground,d=q.x<p.x?-1:1,wide2=Math.min(gap+p.half+q.half,x1-x0),mid=clamp3((p.x+q.x)/2,x0+wide2/2,x1-wide2/2),a=mid-d*(wide2/2-p.half),b=mid+d*(wide2/2-q.half),c=(a+d*p.half+b-d*q.half)/
2;aside(s,mid-wide2/2,mid+wide2/2);let all2=[g.do(async x=>(await come(x,s,b),face3(x,c),x.loop(x.idle()))),h.do(async x=>(await come(x,s,c),face3(x,a),x.loop(x.idle())))];await s.
walk(a),p.dir=d,p.loop(p.idle()),await s.all(all2);let born=pair2(p.pack.id,q.pack.id)==="brick|nimbo",lines2=born?JOKES2.leaks:JOKES2.tell,say2=[p.pack.id==="nimbo"?1:0,p.pack.id===
"nimbo"?0:1],looks2=to=>h.do(async x=>(face3(x,to),x.loop(x.idle())));s.says(p,lines2[say2[0]],2400),await s.wait(1500),looks2(b),await s.wait(1300),s.says(q,lines2[say2[1]],2400),
await s.wait(1500),looks2(a),await s.wait(1300),s.says(m,JOKES2.peace,2600),await s.wait(1500),looks2(b),s.says(m,JOKES2.peace,2400),s.best?.([p,m,q]),p.loop(p.pick("scared")),g.do(
x=>x.loop(x.pick("scared"))),await s.wait(2300);let off=g.do(async x=>{x.dir=d,await sulk2(x)});p.dir=-d,await s._(sulk2(p)),await s._(off),h.do(x=>brief(x,"tickle",1500)),await s.
wait(1400)}},rub:{lead:()=>!0,only:"rivals",first:(q,p)=>p.world.together.tired(p,q),mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,t=s.world.together,[g]=s.invite(!0,q);if(!g)return;let over6=!!t.
feud(p,q),d=await pairUp(s,g,40,{room:30}),mid=q.x,line3=chalkLine(s,mid);await s._(g.do(async x=>{x.dir=d,await x.walk(clamp3(mid+d*(x.half+30*u),...x.range()),"calm"),x.dir=d,x.loop(
x.idle())})),await s.wait(500);for(let k of[-d,d])p.dir=k,p.loop(p.pick("quiet")),await s.wait(750);let creep=p.pack.moves.sneak?{...p.pack.moves.sneak,rate:2}:p.pack.moves.walk,sneaky=s.
music("tiptoe",{loop:!0,loud:.5});await s._(p.stride(mid-d*3*u,creep)),p.dir=d,await s._(smudge(s,p,line3,0,.55)),sneaky.stop(!0),await s._(g.do(async x=>(face3(x,p.x),x.loop(x.idle()),
await x.wait(500)))),p.loop(p.pick("scared")),await s.wait(900),s.says(p,JOKES2.line[0],1700),await s._(p.stride(mid-d*(p.half+9*u),p.pack.moves.walk)),p.dir=d,p.loop(p.idle()),await s.
wait(700),await s._(g.do(async x=>{await x.walk(mid+d*3*u,"calm"),x.dir=-d,await smudge(s,x,line3,.55,1),line3.away(),await x.walk(mid+d*(x.half+9*u),"calm"),face3(x,p.x),x.loop(x.
idle())},14e3)),s.says(q,JOKES2.line[1],1800),await s.wait(1500),over6&&t.settle(p,q),s.best?.([p,q]),hearts(s,p,3),hearts(s,q,3),g.do(x=>brief(x,"tap",2400)),await s._(brief(p,"ta\
p",2400))}},shake:{lead:()=>!0,only:"friends",mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let d=await pairUp(s,g,16);await s.wait(350),s.wait(500).then(()=>s.
best?.([p,q])),await shake(s,g,d),g.do(x=>brief(x,"done",2e3)),await s._(brief(p,"done",2e3));let m=s.guests.find(x=>x!==g&&x.here&&s.crowd.has(x.pet)&&!x.pet.roof);m&&(await s._(m.
do(async x=>{for(let i=0;i<9;i++)x.dir=-x.dir,await x.wait(90);await brief(x,has8(x,"woozy")?"woozy":"failed",1900)})),face3(p,m.pet.x),g.do(x=>(face3(x,m.pet.x),brief(x,"tickle",1500))),
await s._(brief(p,"tickle",1500)))}},finish:{lead:()=>!0,only:"friends",mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let d=await pairUp(s,g,56);s.react("not\
ice"),await s.wait(400);for(let[a,b]of JOKES2.story)s.says(p,a,2700),p.loop(p.pick(has8(p,"tale")?"tale":"quiet")),await s.wait(1200),s.says(q,b,1900),b===JOKES2.story[0][1]&&s.best?.(
[p,q]),await s.wait(1900);p.dir=-d,g.do(x=>(x.dir=d,x.loop(x.idle()))),p.loop(p.idle()),s.says(p,JOKES2.end,1700),s.says(q,JOKES2.end,1700),await s.wait(900),s.react("laugh"),g.do(
x=>brief(x,"done",2200)),await s._(brief(p,"done",2200))}},keep:{lead:()=>!0,mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let d=await pairUp(s,g,66,{room:4}),
food=snackOf(p),[mine,his]=d>0?[half(food,!1),half(food,!0)]:[half(food,!0),half(food,!1)],all2=over2(PLATE,food,2),kept4=over2(PLATE,his,2);g.do(x=>(face3(x,p.x),x.loop(x.pick("qu\
iet"))));let it=await s._(fetches(s,p,all2,-d));await s.walk(p.x+d*Math.max(0,(q.x-p.x)*d-q.half-26*u-it.far()),"carry");let plate2=await s._(it.down()),at4=plate2.where();await s.
wait(300),plate2.away(0);let rest=s.prop(kept4,at4,s.ground.y,"",{of:p}),own3=s.prop(mine,at4-d*4*u,s.ground.y-2*u,"",{of:p}),to=at4-d*(PLATE.w/2+mine.w/2+2)*u;s.sound("crack",{x:at4,
loud:.5}),await s.walk(to-d*p.apart("gift"),"calm"),p.dir=d,await s.carry(320,t=>own3.at(lerp(at4-d*4*u,to,t),s.ground.y-2*u*(1-t)-9*u*hill(t))),await s._(bite(s,p,{picture:mine,x:to,
prop:own3})),p.dir=d,p.loop(p.pick("quiet")),await s._(g.do(async x=>{await x.walk(at4+d*(x.half+(PLATE.w/2+2)*u),"sneak"),face3(x,at4),await brief(x,has8(x,"hungry")?"hungry":"thi\
nking",1800),x.loop(x.pick("quiet"))})),s.says(p,"That half is not for you.",2200),s.best?.([p,q],rest),await s.wait(1700),await s._(g.do(async x=>{x.dir=d,await x.walk(x.x+d*34*u),
face3(x,at4),await sulk2(x,2e3)})),p.loop(p.pick("asleep")),await s.wait(3200),await s._(brief(p,"waking",1500));let f=absent(p)[0];f&&s.world.together.kept.set(p.id,{id:f.id,picture:his});
let again=await s._(takes(s,p,rest,kept4));await s._(takesAway(s,p,again,-d))}},door:{lead:()=>!0,only:"friends",mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,kept4=s.world.together.kept.
get(p.id),[g]=s.invite(!0,q);if(!g)return;let run2=p.pack.moves.run||p.pack.moves.walk,d=q.x<p.x?-1:1;if(s.says(p,s.pickOne("hello",JOKES2.back),1900),g.do(x=>(face3(x,p.x),x.loop(
x.pick("party")))),await s._(p.stride(clamp3(q.x-d*(q.half+p.half)*1.05,...p.range()),{...run2,rate:(run2.rate||1)*1.7})),s.sound("thump",{x:p.x,loud:.4}),face3(p,q.x),s.best?.([p,
q]),g.do(x=>x.jump(x.ground,x.x,{high:18*u})),await s._(p.jump(p.ground,p.x,{high:24*u})),face3(p,q.x),g.do(x=>(face3(x,p.x),brief(x,"tap",2400))),await s._(brief(p,"tap",2400)),kept4?.
id!==q.id)return shake(s,g,Math.sign(q.x-p.x)||d);s.world.together.kept.delete(p.id);let side2=q.x<p.x?-1:1,it=await s._(fetches(s,p,over2(PLATE,kept4.picture,2),-side2));s.says(p,
"I kept you half.",2200),await s.walk(q.x-side2*(q.apart("gift")+it.far()),"carry");let plate2=await s._(it.down()),at4=plate2.where();plate2.away(0);let bare2=s.prop(PLATE,at4,s.ground.
y,"",{of:p}),prop=s.prop(kept4.picture,at4,s.ground.y-2*u,"",{of:q});await s._(g.do(x=>(face3(x,at4),bite(s,x,{picture:kept4.picture,x:at4,prop})),12e3)),hearts(s,q);let again=await s.
_(takes(s,p,bare2,PLATE));await s._(takesAway(s,p,again,-side2))}},standup:{lead:p=>!!p.pack.sorry,needs:3,first:(q,p)=>p.world.together.others(p).some(x=>x!==q&&p.world.together.tie(
q.id,x.id)==="friends"),mood:0,play:async(s,q)=>{let p=s.pet,u=s.u,t=s.world.together,l=t.others(p,!0).filter(x=>x!==q),friend=l.sort((a2,b2)=>t.mood(b2,q)-t.mood(a2,q))[0],[g]=s.invite(
!0,q),[h]=friend?s.invite(!0,friend):[];if(!g||!h)return;let f=h.pet,[a,b]=p.range(),d=q.x-a<b-q.x?1:-1,food=snackOf(q),start=clamp3(q.x,a+q.half+(d<0?150*u:40*u),Math.max(a,b-q.half-
(d>0?150*u:40*u)));aside(s,Math.min(start-d*60*u,start+d*190*u),Math.max(start-d*60*u,start+d*190*u));let down2=null,robbed=!1,got=null,lunch=g.do(async x=>{await come(x,s,start);let it=await fetches(
s,x,food,-d);await x.walk(start-d*it.far(),"carry"),down2=await it.down(),await x.wait(500),await until2(x,()=>robbed,9e3),await brief(x,"scared",1500),x.loop(x.pick("scared"))},3e4);
if(h.do(async x=>{await come(x,s,clamp3(start+d*170*u,x.range()[0]+2*p.half+14*u,x.range()[1]-2*p.half-14*u),"walk"),x.dir=d,x.loop(x.idle())},12e3),await s.walk(clamp3(start+d*74*
u,a,b)),p.dir=-d,p.loop(p.pick("quiet")),await until2(p,()=>down2||!g.here,16e3),!down2)return;await s.wait(300);let loud=s.music("chase",{loop:!0,loud:.6}),loot=await s._(takes(s,
p,down2,food));robbed=!0;let wall2=h.do(async x=>{face3(x,p.x),x.loop(x.idle())}),stop=f.x-d*(f.half+p.half+20*u);loot.gone(),p.dir=d;let run2=carries(s,p,food,d);await s._(p.stride(
stop,{...p.pack.moves.carry,rate:2})),await s._(wall2),loud.stop(),s.sound("thump",{x:f.x}),s.quake?.(.3),p.loop(p.pack.moves.carry.id,{item:run2.name,rate:.01,had:!0,steady:!0}),h.
do(async x=>{s.says(x,"Give it back.",2e3),await(has8(x,"stomp")?brief(x,"stomp",2e3):sulk2(x,2e3)),x.loop(x.idle())}),s.best?.([p,f]),await s.wait(2100),got=await s._(run2.down()),
p.loop(p.pick("scared")),await s.wait(700),s.react("gotcha");let out2=got.where();s.kept=null,await s._(p.jump(p.ground,clamp3(f.x+d*(f.half+p.half+14*u),a,b),{high:f.high+12*u})),
p.dir=d,p.loop(p.idle()),await s._(lunch),await s._(g.do(async x=>{await x.walk(out2-d*x.apart("gift"),"run"),x.dir=d,await bite(s,x,{picture:food,x:out2,prop:got}),face3(x,f.x),await brief(
x,"tap",1800)},16e3)),hearts(s,f,4),h.do(x=>(face3(x,q.x),brief(x,"tap",2e3))),t.bond(f,q,1,{kind:"help"}),t.bond(p,q,-1,{kind:"rob"}),await s._(sulk2(p))}}};var two=(a,b,play,o)=>({lead:p=>[a,b].includes(p.pack.id),with:(q,p)=>[a,b].includes(q.pack.id)&&q.pack.id!==p.pack.id,only:"friends",mood:1,play:async(s,q)=>{let[g]=s.invite(!0,q);
if(!g)return;let l=[s.pet,q];await play(s,l.find(p=>p.pack.id===a),l.find(p=>p.pack.id===b),teller(s,[g]),g)},...o}),FOG=pic(46,26,(x,y)=>{let near6=Math.min(...[[23,13,12],[11,17,
9],[35,16,10],[17,9,8],[30,8,7]].map(([a,b,r])=>Math.hypot(x-a,y-b)-r));return near6>0?null:near6>-2||y>21?"#d9d8eaE0":"#f3f1faF0"}),drops=(s,from,to,n=10,high=26)=>{for(let i=0;i<
n;i++){let a=[from[0]+rnd7(-3,3)*s.u,from[1]],b=[to[0]+rnd7(-8,8)*s.u-a[0],to[1]+rnd7(-4,4)*s.u-a[1]];s.bit(...a,{color:one(["#5bb8ff","#8fd4ff","#c8ecff"]),size:2*s.u,delay:i*60,ms:620,
to:Array.from({length:6},(_,k)=>{let t=(k+1)/6;return[b[0]*t,b[1]*t-high*s.u*hill(t)]})})}},rains=(s,from,on2,low)=>s.every(45,()=>{if(!on2())return;let x=from.x+rnd7(-.7,.7)*from.
half,y=low(x);s.bit(x,from.y-2*s.u,{color:one(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*s.u,ms:330,to:[[0,y-from.y,1]],easing:"ease-in"}),Math.random()<.4&&s.bit(x,y,{color:"#c8ecff",
size:1.6*s.u,delay:330,ms:220,to:[[rnd7(-6,6)*s.u,-5*s.u,0]]})}),flies=(x,to,y,ms=900)=>{let[a,b]=[x.x,x.y];return face3(x,to),x.air=!0,x.on="",x.loop(x.pack.moves.fly?.id||x.pick(
"leap")),x.over(ms,t=>{x.x=lerp(a,to,ease(t)),x.y=lerp(b,y,ease(Math.min(1,t*1.2)))})},BRICKS=["#c25a3c","#d16a48","#b54f35"],BW=9,BH=5,COLS=3,ROWS2=6,WALL=86,wall=(n,wet=0)=>{let W6=WALL,
H7=ROWS2*BH,out2=pic(W6,H7,()=>null),left=34,put3=(x,y,i)=>{for(let a=0;a<BW;a++)for(let b=0;b<BH;b++){let X3=Math.round(x)+a,Y2=y+b;X3<0||X3>=W6||Y2<0||Y2>=H7||(out2.px[Y2*W6+X3]=
a===BW-1||b===BH-1?"#3a2320":b?BRICKS[i%3]:"#e58a66")}};for(let i=0;i<n;i++){let r=Math.floor(i/COLS);put3(left+i%COLS*BW+(r%2?4:0),H7-(r+1)*BH,i*2+r)}let heap2=[[0,0],[10,0],[20,0],
[4,1],[14,1],[9,2]];for(let i=0;i<Math.ceil((COLS*ROWS2-n)/3);i++)put3(heap2[i][0],H7-(heap2[i][1]+1)*BH,i);return wet?pic(W6,H7,(x,y)=>{let drop2=Math.round(H7*wet*(.88+.12*Math.sin(
x*.55)*(1-wet))),c=y>=drop2?out2.px[(y-drop2)*W6+x]:null,from=Math.abs(x-left-15)/(8+24*wet);return from<1&&H7-1-y<(1-from*from)*6*wet?from>.86||y===H7-1?"#8a3d29":(x+y)%7?"#c0603f":
"#d97f5c":c}):out2},ARROW=sketch({k:INK12,y:"#ffd45e",o:"#d9a441"},"..kk.............kkk....",".kyykk...........kyykk..","kyyyykkkkkkkkkkkkkyyyykk","kyyyyyyyyyyyyyyyyyyyyyyk","kooo\
okkkkkkkkkkkkkooookk",".kookk...........kookk..","..kk.............kkk...."),CLOCK=sketch({k:INK12,r:"#e2495b",p:"#ff8f97",y:"#ffc83d",w:"#fff8e8",g:"#d9cdb8"},".kkk.....kkk.","kyy\
ykkkkkyyyk","kyykrrrrrkyyk",".kkrpwwwrrkk.","..krwwkwwrk..",".krwwwkwwwrk.",".krwwwkkkwrk.",".krwwwwwwwrk.","..krwwwwwrk..","..kkrgggrkk..",".kykkrrrkkyk.",".kk..kkk..kk."),ZED=sketch(
{z:"#cfc0ff"},"zzzz","..z.",".z..","zzzz"),DIGITS=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,2,2],[7,5,7,5,7],[7,5,7,1,7]],rounds=(n,fold2=1)=>pic(
25,46,(x,y)=>{if(y>14)return x===11||x===13?INK12:x===12?"#a06a3a":null;if(!x||x===24||!y||y===14)return INK12;if(x===1||x===23||y===1||y===13)return"#c08a4e";let i=Math.floor((x-2)/
7),a=(x-2)%7,b=y-2;if(i>2||a===6||i===2&&fold2<1&&Math.abs(b-5)>5*Math.abs(1-2*fold2))return"#3a2c48";let row3=DIGITS[+String(n)[i]][Math.floor((b-.5)/2)];return a>0&&a<5&&b>0&&b<11&&
row3!==void 0&&row3>>2-Math.floor((a-1)*3/4)&1?"#2a1a22":b===5?"#d9cdb8":"#fff8e8"}),PAIRS={sauna:two("cobble","moby",async(s,c,m,tell2,g)=>{let u=s.u;await pairUp(s,g,34,{room:14});
let mid=(c.x+m.x)/2,wide2=Math.abs(c.x-m.x)+c.half+m.half,fog=[];tell2(c,x=>(face3(x,m.x),x.loop("glow"))),s.sound("fire",{x:c.x,loud:.6}),await s.wait(900);for(let round7=0;round7<
3;round7++){let spout=tell2(m,x=>(face3(x,c.x),x.play("spout",{rate:1.7})));await s.wait(800);let hat3=[c.x,c.y-c.high*.8];drops(s,[m.x,m.y-m.high],hat3,12),await s.wait(600),s.sound(
"splash",{x:c.x,loud:.5}),s.sound("groan",{x:c.x,loud:.2,pitch:2});for(let i=0;i<4;i++){let k=round7*4+i,e=s.prop(FOG,...hat3,"pxm-front"),to=[mid+((k*5%12+.5)/12-.5)*(wide2+40*u),
s.ground.y-[0,14,30,6][k%4]*u+4*u],f={e,to,k};fog.push(f),s.wait(i*170).then(()=>s.carry(1300,t=>e.at(lerp(hat3[0],to[0],ease(t)),lerp(hat3[1],to[1],ease(t)),0,0,.15+1.15*ease(t)))),
e.at(...hat3,0,0,.15)}await s._(spout),tell2(m,x=>x.loop(x.idle()))}s.tick(t=>{if(fog.over)return!1;for(let{e,to,k}of fog)now()>fog.from&&e.at(to[0]+Math.sin(t/900+k)*4*u,to[1],0,0,
1.3);return!0}),fog.from=now()+900,await s.wait(700),s.says(m,"Aaah.",1700),await s.wait(1300),s.says(c,"Aaah.",1700),s.best?.([c,m]),await s.wait(1100),s.react("notice"),await s.wait(
2600),fog.over=!0,s.sound("whoosh",{x:mid,loud:.4}),s.carry(1900,t=>{for(let{e,to,k}of fog)e.at(to[0]+(to[0]-mid)*.4*t,to[1]-(30+k%4*9)*u*t*t,0,0,1.3),e.el.style.opacity=1-ease(Math.
max(0,t*1.3-.3))}),await s.wait(1500),tell2(c,x=>brief(x,"thanks",2400)),await tell2(m,x=>brief(x,"done",2400)),s.world.count(c,"sauna")}),siesta:two("bruno","gus",async(s,b,q,tell2,g)=>{
let u=s.u;s.star=q,await pairUp(s,g,14,{room:20}),tell2(b,x=>(face3(x,q.x),x.loop("bathnap"))),await s.wait(700),await tell2(q,x=>(face3(x,b.x),brief(x,"thinking",1500))),await tell2(
q,x=>x.play("yawn",{rate:1.3}));let seat=[b.x-b.dir*9*u,b.y-21*u],up=!0,nap2=tell2(q,async x=>{await hop(x,...seat,26*u),s.sound("thump",{x:b.x,loud:.3}),x.dir=b.dir,x.loop("sleep",
{shadow:!1}),await x.every(()=>([x.x,x.y]=seat,!up)),await x.play("stretch",{rate:1.4,shadow:!1}),await hop(x,clamp3(b.x-b.dir*(b.half+x.half+8*u),...x.range(s.ground)),s.ground.y,
16*u,520),x.land(s.ground,x.x),face3(x,b.x),await brief(x,"tap",2e3)},3e4);await s.wait(1600);let box=s.music("musicbox",{loop:!0,loud:.35});s.best?.([b,q]);let m=s.guests.find(x=>x!==
g&&x.here&&s.crowd.has(x.pet)&&!x.pet.roof&&x.pet.key===s.pet.key);m&&(s.kept=null,m.do(async x=>{let side2=Math.sign(b.x-x.x)||1;s.says(x,"Shh.",1500,{loud:.3}),await x.wait(900),
await x.walk(clamp3(b.x-side2*(b.half+x.half+(side2===b.dir?2*q.half+24*u:30*u)),...x.range()),"sneak"),face3(x,b.x),s.says(x,"He is asleep. Finally.",2300,{loud:.3}),x.loop(x.pick(
"quiet"))},14e3)),await s.wait(m?8500:6e3),box.stop(),up=!1,await nap2,await tell2(b,x=>x.act("waking",{rate:1.2}))}),contest:two("lump","noodle",async(s,l,n,tell2,g)=>{let u=s.u;await pairUp(
s,g,42,{room:12});let at4=(l.x+Math.sign(n.x-l.x)*l.half+n.x-Math.sign(n.x-l.x)*n.half)/2,board3=stand(s,rounds(214),at4,"pxm-back"),clock2=stand(s,CLOCK,at4,"pxm-front");tell2(l,x=>face3(
x,at4)),tell2(n,x=>face3(x,at4)),s.sound("pop",{x:at4}),clock2.up(),await board3.up(),await s.wait(700),s.says(l,"Ready?",1300),await s.wait(1500),s.says(n,"Goodnight.",1200),await s.
wait(900);let over6=!1,sleeps=x=>tell2(x,async q=>{q.loop("sleep"),await until2(q,()=>over6,4e4)},42e3);sleeps(n),await s.wait(250),sleeps(l),s.sound("bell",{x:at4,loud:.4}),await s.
wait(2600);for(let[ms,high,loud]of[[900,3,.35],[1300,7,.55],[1700,13,.75]])s.sound("buzz",{x:at4,loud}),s.sound("bell",{x:at4,loud,pitch:1.6}),await s.carry(ms,t=>{let k=t*ms/130;clock2.
at(at4+Math.sin(k*5)*u,s.ground.y-high*u*Math.abs(Math.sin(k))*hill(t),0,Math.sin(k*3)*.16*hill(t))}),clock2.at(at4,s.ground.y),await s.wait(900);s.sound("powerdown",{x:at4,loud:.4}),
await s.carry(700,t=>clock2.at(at4,s.ground.y+1*u*t,0,-1.45*ease(t))),s.sound("snooze",{x:at4,loud:.3,pitch:1.6}),s.best?.([l,n],board3);for(let i=0;i<4;i++){let z=s.prop(ZED,at4,s.
ground.y-12*u,"pxm-front");s.carry(1700,t=>{z.at(at4+(3*Math.sin(t*5)+3*t)*u,s.ground.y-(12+15*t)*u),z.el.style.opacity=1-ease(Math.max(0,t*2-1))}).then(()=>z.away(0)),await s.wait(
1050)}s.sound("snap",{x:at4,loud:.6}),await s.carry(420,t=>board3.show(rounds(t<.5?214:215,t).px)),s.react("laugh"),await s.wait(2200),over6=!0,s.world.count(l,"contest"),tell2(l,x=>x.
act("waking",{rate:1.3})),await tell2(n,x=>x.act("waking",{rate:1.3})),s.says(n,"Who won?",1500),await s.wait(1700),s.says(l,"The clock.",1700),await s.wait(1300),clock2.away(),await board3.
down()}),cycle:two("nimbo","moby",async(s,n,m,tell2,g)=>{let u=s.u;await pairUp(s,g,10,{room:10});let water2=jet(s,m),level=0,up=!1,over6=!1,pours=!1;tell2(m,x=>(face3(x,n.x),water2.
blow()));let ride=tell2(n,async x=>{await flies(x,m.x,m.y-m.high-26*u),up=!0,x.loop("hover",{shadow:!1}),await x.every(()=>(x.x+=(water2.middle()-x.x)*.2,x.y+=(Math.min(water2.top(),
m.y-m.high-14*u)+3*u-x.y)*.16,over6));let side2=x.x<(s.ground.x0+s.ground.x1)/2?1:-1;await flies(x,clamp3(m.x+side2*(m.half+x.half+8*u),...x.range(s.ground)),s.ground.y,800),x.land(
s.ground,x.x),face3(x,m.x)},32e3);if(rains(s,n,()=>pours,()=>m.y-m.high*.85),await s._(until2(s.pet,()=>up||!g.here,4e3)),!up)return water2.away();for(let i=0;i<3;i++){s.sound("spl\
ash",{x:m.x,loud:.5});let from=level;await s.carry(1e3,t=>water2.level=level=lerp(from,.95,ease(t))),await s.wait(500),i===1&&s.best?.([n,m]),pours=!0,tell2(n,x=>x.pack.anims.pour&&
(x.air=!0)),n.loop("pour",{shadow:!1}),await s.carry(1500,t=>water2.level=level=lerp(.95,.15,ease(t))),pours=!1,n.loop("hover",{shadow:!1}),await s.wait(250),i===0&&s.says(m,"Again\
!",1500)}await s.carry(300,t=>water2.level=level*(1-t)),water2.away(),over6=!0,tell2(m,x=>x.loop(x.idle())),await ride,splash(s,m.x,m.y-m.high,12),tell2(n,x=>brief(x,"tap",2200)),await tell2(
m,x=>brief(x,"tickle",2200))}),repairs:two("brick","nook",async(s,b,h,tell2,g)=>{await pairUp(s,g,26),tell2(h,x=>(face3(x,b.x),x.loop("idle"))),await tell2(b,x=>(face3(x,h.x),x.play(
"knock",{rate:1.5}))),s.says(b,"Load-bearing?",2200),tell2(b,x=>x.loop(x.idle())),await s.wait(1700),s.says(h,"Always was.",2e3),await s.wait(1500);let works=tell2(b,x=>x.play("ham\
mer",{rate:2}),12e3);if(s.wait(2300).then(()=>s.best?.([b,h])),await works,await tell2(b,x=>brief(x,"done",2e3)),!has8(h,"give")||!h.pack.foods.some(f=>f.id==="soup"))return;let picture5=h.
pack.thing("soup"),eats=b.pack.foods.find(f=>f.id==="soup"),bowl;await tell2(h,async x=>{face3(x,b.x),bowl=await carries(s,x,picture5,x.dir).down(),x.loop(x.idle())}),await tell2(b,
async x=>{let at4=bowl.where(),d=Math.sign(at4-x.x)||1;await x.walk(at4-d*x.apart("soup",eats.eat),"calm"),x.dir=d,bowl.away(0);let got=await x.grab("soup",eats.eat);await x.play(eats.
eat,{item:"soup",dir:d,skip:got||eats.skip,rate:1.6})},16e3),s.says(b,"Load-bearing soup.",2300),hearts(s,h,4),tell2(b,x=>x.loop(x.idle())),await tell2(h,x=>brief(x,"tap",2400))}),
hotel:two("mop","nook",async(s,m,h,tell2,g)=>{await pairUp(s,g,12,{room:12}),tell2(h,x=>(face3(x,m.x),x.loop("idle"))),await tell2(m,x=>(face3(x,h.x),x.play("who",{rate:1.3}))),s.says(
m,"A room, please.",2e3),tell2(m,x=>x.loop(x.idle())),await s.wait(700),s.react("notice"),await s.wait(1500),s.says(h,"I am the room.",2200),await s.wait(2400),s.says(m,"Is there b\
reakfast?",2e3),await tell2(h,x=>brief(x,"tap",2200)),tell2(h,x=>(face3(x,m.x),x.loop("evening")),3e4),tell2(m,x=>(face3(x,h.x),x.loop("loaf")),3e4);let box=s.music("musicbox",{loop:!0,
loud:.35});await s.wait(3200),s.best?.([m,h]),await s.wait(1800),h.pack.anims.evening&&h.loop("evening",{lit:!1}),await s.wait(4600),box.stop(),await tell2(h,x=>x.play("bell",{rate:1.3})),
await tell2(m,x=>x.act("waking",{rate:1.2})),s.says(m,"Lovely hotel.",1900),await s.wait(2100),s.says(m,"The lamp was very kind.",2300),hearts(s,h,4),await tell2(h,x=>brief(x,"tap",
2400))}),weathercock:two("rollo","nook",async(s,r,h,tell2,g)=>{let u=s.u;s.star=r,await pairUp(s,g,20,{room:20}),tell2(h,x2=>(face3(x2,r.x),x2.loop("idle")));let d=Math.sign(h.x-r.
x)||1,roof2=()=>h.y-back2(h),on2=!1,off=!1,it,sits=tell2(r,async x2=>{it=await fetches(s,x2,ARROW,-d),await x2.walk(h.x-d*(h.half+x2.half+6*u),"carry");let[a,b]=[x2.x,x2.y];x2.air=
!0,x2.on="",x2.dir=d,x2.loopLeap(),s.sound("hop",{x:x2.x}),await x2.over(620,t=>{x2.x=lerp(a,h.x,t),x2.y=lerp(b,roof2(),t)-26*u*hill(t)}),s.sound("thump",{x:h.x,loud:.4}),x2.loop(x2.
pack.moves.carry.id,{item:x2.item,rate:.01,had:!0,steady:!0,shadow:!1}),on2=!0,await x2.every(()=>(x2.x=h.x,x2.y=roof2(),off)),x2.dir=-d;let to=clamp3(h.x-d*(h.half+x2.half+12*u),...x2.
range(s.ground));x2.loopLeap(),await x2.over(560,t=>{x2.x=lerp(h.x,to,t),x2.y=lerp(roof2(),s.ground.y,t*t)-14*u*hill(t)}),x2.land(s.ground,to),await takesAway(s,x2,it,-d)},4e4),t0=now();
for(;!on2&&g.here&&now()-t0<2e4;)await s.wait(100);if(!on2)return;let gust=k=>{s.sound("wind",{x:h.x,loud:.5});for(let i=0;i<9;i++)s.bit(h.x-k*rnd7(40,90)*u,roof2()-rnd7(-20,40)*u,
{color:one(["#ffffffb0","#dfe8ffb0"]),size:1.5*u,delay:i*45,ms:700,to:[[k*rnd7(90,160)*u,rnd7(-5,5)*u,0]]})};await s.wait(500),s.best?.([r,h]);for(let k of[-d,d,-d])gust(k),await s.
wait(380),r.dir=k,s.sound("squeak",{x:r.x,loud:.4}),await s.wait(900);gust(d);for(let i=0;i<9;i++)r.dir=-r.dir,await s.wait(80+i*22);s.says(r,"It will rain.",2100),await s.wait(2500);
let[x,y]=[r.x+r.dir*5*u,r.y-r.high],from=Math.max(s.screen.y0,y-130*u);s.bit(x,from,{color:"#5bb8ff",size:3*u,ms:620,to:[[0,y-from,1]],easing:"ease-in"}),await s.wait(620),s.sound(
"drip",{x}),splash(s,x,y,7,14),await s.wait(500),s.says(r,"See?",1500),await s.wait(1300),off=!0,await sits,await tell2(h,x2=>(face3(x2,r.x),brief(x2,"tap",2200)))}),staff:two("dun\
k","lump",async(s,d,l,tell2,g)=>{await pairUp(s,g,52,{room:8}),tell2(l,x=>(face3(x,d.x),x.loop("idle"))),await tell2(d,x=>(face3(x,l.x),x.play("cough",{rate:1.3}))),s.says(d,"Thank\
 you, all three.",2300),await tell2(d,x=>x.play("bow",{rate:1.2})),tell2(d,x=>x.loop(x.idle())),s.says(l,"You are welcome.",1900),await tell2(l,x=>brief(x,"moment",1700)),s.says(d,
"I meant the staff.",2e3),await tell2(l,x=>x.play("stare",{rate:1.5}));let bows=tell2(l,x=>x.play("thanked"),12e3);await s.wait(2100),s.best?.([d,l]),await s.wait(1700),tell2(d,async x=>{
await x.play("bow",{rate:1.4}),x.loop(x.idle())}),await s.wait(900),s.says(l,s.pickOne("staff",["And who is holding me?","Hello? Down here.","This comes off your cheese."]),2300),await bows,
tell2(l,x=>x.loop("idle")),s.says(d,"After you, gentlemen.",2e3),await tell2(d,x=>brief(x,"thanks",2200)),await tell2(l,x=>x.play("sigh",{rate:1.2}))}),bed:two("mop","lump",async(s,m,l,tell2,g)=>{
let u=s.u;s.star=l,await pairUp(s,g,20,{room:20});let d=Math.sign(m.x-l.x)||1;tell2(m,x=>(x.dir=d,x.loop("loaf"))),await tell2(l,x=>(face3(x,m.x),brief(x,"stare",2e3))),s.says(l,"T\
hat one. Up.",1900),await tell2(l,x=>x.play("boost"));let crew2=l.pack.kit.offduty,at4=l.x,wear=l.dress,seat=[m.x-d*4*u,m.y-12*u],look2=(t2,f)=>{let c=crew2(t2,f,wear);return d*(l.
pack.faces||1)>0?c:pic(c.w,c.h,(x,y)=>c.px[y*c.w+c.w-1-x])},up=!0,t=0,cushion2=s.prop(look2(0,0),at4,l.y+u,"",{of:l,behind:!0}),began=now(),shows2=()=>cushion2.show(look2(t,(now()-
began)/1e3*l.pack.fps("bedded")).px),throws=async(x,to,y,high)=>{let[a,b]=[x.x,x.y];x.air=!0,x.on="",x.loop("tossed",{shadow:!1}),s.sound("boing",{x:a,loud:.4}),await x.over(720,k=>{
x.x=lerp(a,to,k),x.y=lerp(b,y,k)-high*hill(k)})},nap2=tell2(l,async x=>{x.y-=10*u,await throws(x,...seat,34*u),s.sound("thump",{x:m.x,loud:.3}),x.loop("bedded",{shadow:!1}),await x.
every(()=>([x.x,x.y]=seat,!up)),await throws(x,at4,s.ground.y-10*u,24*u),cushion2.away(0),x.land(s.ground,at4),x.loop("idle")},4e4);await s.carry(3600,k=>{t=k,shows2()}),s.every(90,
()=>t===1&&shows2()),s.says(m,"Humid today.",2300);let box=s.music("musicbox",{loop:!0,loud:.35});await s.wait(2400),s.best?.([m,l]),await s.wait(1500),s.says(m,s.pickOne("bed",["I\
s that thunder, or is it purring?","A low cloud. Very low.","It has claws today, the weather."]),2600),await s.wait(4200),box.stop(),s.sound("peeps",{x:at4}),await s.carry(2200,k=>{
t=1-k,shows2()}),up=!1;let wakes=tell2(m,async x=>{await x.play("wake",{rate:1.3}),x.loop(x.idle())});await nap2,s.says(m,"Ah. It has cleared up.",2200),await wakes,s.says(l,"Adequ\
ate.",1600),await tell2(l,x=>brief(x,"proud",1900))}),fence:two("brick","nimbo",async(s,b,n,tell2,g)=>{let u=s.u;await pairUp(s,g,92,{room:4});let d=Math.sign(n.x-b.x)||1,turned3=l=>d>
0?l:pic(l.w,l.h,(x,y)=>l.px[y*l.w+l.w-1-x]),full=COLS*ROWS2,heap2=pic(29,15,(x,y)=>wall(0).px[(y+ROWS2*BH-15)*WALL+x]),site;tell2(n,x=>(face3(x,b.x),x.loop(x.pick("quiet"))));let near6=b.
x;await tell2(b,async x=>{let it=await fetches(s,x,heap2,-d);await x.walk(near6,"carry");let pile=await it.down();s.sound("clatter",{x:x.x});let at4=pile.where()+d*(WALL/2-14.5)*u;
site=s.prop(turned3(wall(0)),at4,s.ground.y,"",{of:x}),pile.away(0)},2e4);let last={n:0};await tell2(b,async x=>{x.dir=d;for(let i=1;i<=full;i++){let y=x.y;x.loop(x.pick("quiet")),
await x.over(i<7?260:170,t=>x.y=y-4*u*hill(t)),x.y=y,site.show(turned3(wall(last.n=i)).px),s.sound("clink",{x:site.where(),loud:.4,pitch:.9+i*.02})}},2e4),s.says(b,"Finally. Peace.",
1900),await tell2(b,x=>brief(x,"done",2e3));let over6=site.where()+d*(49-WALL/2)*u,pours=!1,wet=0,on2="wall";await tell2(n,x=>flies(x,over6,s.ground.y-(ROWS2*BH+24)*u),5e3),n.loop(
"hover",{shadow:!1}),await s.wait(900),rains(s,n,()=>pours,()=>on2==="wall"?s.ground.y-ROWS2*BH*u*(1-wet):b.y-b.high*.85),n.loop("pour",{shadow:!1}),s.sound("splash",{x:over6,loud:.5}),
pours=!0,tell2(b,x=>x.loop(x.pick("scared"))),await s.wait(700),s.best?.([b,n],site);let drawn6=0;await s.carry(2600,t=>{wet=t,!(t-drawn6<.06&&t<1)&&(drawn6=t,site.show(turned3(wall(
full,Math.max(.01,t))).px))}),on2="him",await tell2(n,x=>{let from=x.x;return x.over(900,t=>x.x=lerp(from,b.x,ease(t)))}),await tell2(b,x=>x.act(has8(x,"wet")?"wet":"failed",{rate:1.6}),
8e3),pours=!1,await tell2(n,async x=>{await flies(x,clamp3(b.x+d*(b.half+60*u),...x.range(s.ground)),s.ground.y),x.land(s.ground,x.x),face3(x,b.x),x.loop(x.idle())}),s.says(b,"That\
 was a wall.",2e3),await s.wait(1700),s.says(n,"Now it is a puddle.",2100),await s.wait(1500),s.react("laugh"),tell2(n,x=>brief(x,"tickle",2e3)),await tell2(b,x=>(x.dir=-d,sulk2(x)))},
{only:"rivals",mood:0,longest:9e4})};var has9=(p,state)=>!!p.pack.states[state],taker=q=>!!q.pack.steals&&has9(q,"gobble"),GLOVE=32,CRUMB=32,BREAD=46,PULL=21,slice=(w,h=5)=>({w,h,px:Array.from({length:w*h},(_,i)=>{let x=i%
w,y=i/w|0;return x===0||y===0||x===w-1||y===h-1?"#17131f":y===1?"#ffe0a8":y===h-2?"#c98f4e":"#e6b06a"})}),turned=(pic3,dir)=>dir<0?pic3:{...pic3,px:pic3.px.map((_,i)=>pic3.px[i-i%pic3.
w+pic3.w-1-i%pic3.w])},puzzled=(q,id)=>q.pack.anims[id]?id:q.idle(),says4=async(s,p,text2,ms=2e3)=>{p.say(text2,null,ms),s.voice(p),await s.wait(ms)},meet=async(s,g,far3)=>{let p=s.
pet,q=g.pet,u=p.cell,[a,b]=p.range(),room2=far3*u+p.half,side2=Math.sign(p.x-q.x)||1;(side2>0?q.x+room2>b:q.x-room2<a)&&(side2=-side2);let at4=clamp3(q.x,side2>0?a:a+room2,side2>0?
b-room2:b);aside(s,Math.min(at4,at4+side2*far3*u)-q.half,Math.max(at4,at4+side2*far3*u)+p.half);let comes=g.do(async x=>{x.key!==p.key&&await x.jump(s.ground,at4),Math.abs(x.x-at4)>
2&&await x.walk(at4),x.dir=side2,x.loop(x.idle())},15e3);return await s._(comes),await s.walk(clamp3(q.x+side2*far3*u,a,b)),p.dir=-side2,s.set("idle"),side2},gulps=(q,item)=>q.act(
"gobble",{item}),GENTLE={glove:{lead:p=>!!p.pack.pranks?.glove,with:taker,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let pic3=p.pack.thing("glove",p.player.dress),
side2=await meet(s,g,GLOVE+26);await s.play("bows"),await says4(s,p,"Sir, this cannot go on.",1900),await s.play("glove"),s.set("waits");let glove=s.prop(turned(pic3,p.dir),p.x-side2*
GLOVE*p.cell,p.y,"",{of:[p,q],cell:p.cell});g.do(async x=>{x.dir=side2,x.loop(puzzled(x,"think")),await x.wait(1500)}),await s.wait(1700);let item=lend(q.pack,"glove",pic3),gone=!1,
eats=g.do(async x=>{let x0=x.x,x1=clamp3(glove.el?p.x-side2*(GLOVE+20)*p.cell:x0,...x.range());x.loop(x.pick("snatch"),{item:lend(x.pack,"nothing"),stay:[8,9]}),await x.over(320,t=>{
x.x=lerp(x0,x1,ease(t))}),glove.away(0),gone=!0,s.sound("snap",{x:x.x}),await gulps(x,item),x.loop(x.idle())},12e3);await s._(until(p,()=>gone,6e3)),await s._(eats),await s.wait(500),
s.react("laugh"),await s.play("spare"),await says4(s,p,"I brought a second one.",1900);let honk=g.do(async x=>{x.dir=side2,await shout(x),x.loop(x.idle())});await s.wait(600),s.set(
"waits"),await s._(honk),await says4(s,p,"I shall take that as an apology.",2300),await s.play("bows"),await s._(g.do(x=>x.act(has9(x,"snubbed")?"snubbed":"failed"))),s.world.count(
p,"gloves")}},halves:{lead:p=>!!p.pack.pranks?.halves,with:taker,mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let none=lend(q.pack,"nothing"),id=q.pick("sna\
tch"),front3=q.front(id,PULL),side2=await meet(s,g,BREAD-3+front3/p.cell);await says4(s,p,"Would you care for some bread?",1900);let pulls=!0;s.set("tug");let x0=q.x,his=g.do(async x=>{
x.dir=side2,x.loop(id,{item:none,stay:[PULL,PULL+2]}),await x.each(()=>!pulls)},14e3),home=p.x,t0=performance.now();s.tick(()=>{if(!pulls)return!1;let t=(performance.now()-t0)/1e3,
d=(3*Math.sin(t*5)+2*Math.sin(t*8.3))*p.cell;return p.x=home+d,q.x=x0+d,!0});for(let i=0;i<5;i++)s.sound("creak",{x:p.x,loud:.45}),await s.wait(620);pulls=!1,s.sound("crack",{x:p.x}),
s.burst(p.x-side2*(BREAD-7)*p.cell,p.y-22*p.cell,["#e6b06a","#ffe0a8"],9,22*s.u,2*s.u),await s._(his);let half2=lend(q.pack,"half a slice",slice(8)),eats=g.do(async x=>{await x.over(
260,t=>{x.x=lerp(x0,clamp3(x0-side2*7*s.u,...x.range()),ease(t))}),await gulps(x,half2),face(x,p),x.loop(puzzled(x,"stare"))},12e3);s.set("yours",{stay:[0,1]}),await s._(eats),await s.
wait(900),await says4(s,p,"Please, have mine as well.",1800),await s.play("yours"),s.set("quiet");let rest=s.prop(slice(6,4),p.x-side2*CRUMB*p.cell,p.y,"",{of:[p,q],cell:p.cell});await s.
_(g.do(async x=>{x.loop(puzzled(x,"stare")),await x.wait(1700),s.says(x,"Why?",1500),await x.wait(1700);let a=x.x;x.loop(id,{item:none,stay:[8,9]}),await x.over(300,t=>{x.x=lerp(a,
clamp3(p.x-side2*(CRUMB+front3/p.cell-4)*p.cell,...x.range()),ease(t))}),rest.away(0),await gulps(x,lend(x.pack,"half a slice",slice(6,4)))},14e3)),s.react("laugh"),await s.all([s.
play("bows"),g.do(x=>x.act("tap"))]),s.world.count(p,"halves")}},returns:{lead:p=>!!p.pack.pranks?.returns,with:q=>taker(q)&&!!q.pack.hands,mood:0,play:async(s,q)=>{let p=s.pet,[g]=s.
invite(!0,q);if(!g)return;let u=p.cell,carry2=q.pack.moves.carry,near6=(q.half+p.half)*1.2+9*u,[a,b]=p.range(),d=q.x-p.x>=0?1:-1,spot2=clamp3(q.x+d*50*u,Math.min(b,a+near6),Math.max(
a,b-near6)),side2=p.x<spot2?spot2-near6>=a?-1:1:spot2+near6<=b?1:-1,back7=b-a>near6+10*p.half?q.half+2.4*p.half+8*u:q.half,ends2=[spot2-side2*back7,spot2+side2*(near6+p.half)].sort(
(x,y)=>x-y),owner=aside(s,...ends2).find(o2=>o2.pet.pack.things?.length&&o2.pet.pack.thing),from=owner?owner.pet:p,what=owner?from.pack.things.find(t=>!t.gives)?.id||from.pack.things[0].
id:"key",his=borrow(q.pack,from.pack,what,from.player.dress),mine=borrow(p.pack,from.pack,what,from.player.dress);if(!his||!mine)return;let out2=!0,goes=g.do(async x=>{x.key!==p.key&&
await x.jump(s.ground,x.x),x.item=his,await x.stride(spot2,carry2),x.dir=-side2,x.loop(carry2.id,{item:his,stay:[0,1]}),out2=!1},14e3);await s._(until(p,()=>!out2,12e3)),await s._(
goes),await s.walk(clamp3(q.x+side2*near6,a,b)),p.dir=-side2,g.do(async x=>{x.dir=side2,x.loop(carry2.id,{item:his,stay:[0,1]}),await x.each(()=>!1)},1),await s.play("cough"),s.set(
"waits"),await s.wait(2600),s.says(p,"I have time.",1900),await s.wait(3200);let g2=s.invite(!0,q)[0];if(!g2)return;let gives=g2.do(async x=>{x.dir=side2,x.loop(carry2.id,{item:his,
stay:[0,1]}),await x.wait(500),x.dir=-side2,await x.wait(1300),x.dir=side2,await x.wait(1100),x.item=null,await x.act("give",{item:his}),x.loop(x.idle())},12e3);await s._(gives),await s.
play("take",{item:mine}),p.item=mine,s.set(p.pack.moves.carry.id,{item:mine,stay:[0,1]}),await says4(s,p,"Thank you, Gus.".replace("Gus",q.pack.name),1700),g2.do(x=>x.act(has9(x,"s\
nubbed")?"snubbed":"failed"));let o=owner?.here?owner.pet:null,goal=o?o.x+Math.sign(p.x-o.x||1)*(o.half+p.half)*1.1:lerp(a,b,.5);o&&o.key!==p.key&&await s._(owner.do(x=>x.jump(s.ground,
x.x))),await s._(p.stride(clamp3(goal,a,b),p.pack.moves.carry)),o&&face(p,o),p.item=null,await s.play("give",{item:mine}),o?await s._(owner.do(async x=>(face(x,p),await x.act("than\
ks")))):await says4(s,p,"I believe this is yours.",2200),o&&s.world.together.bond(p,o,1),await s.play("bow"),s.world.count(p,"returned")}}};var has10=(p,state)=>!!p.pack.states[state],dark=p=>!!p.pack.anims.bonk&&!!p.pack.anims.who,pace=(p,m)=>m.speed*p.cell*p.pack.fps(m.id),huff=p=>p.act(has10(p,"snubbed")?"snubbed":"\
failed"),says5=async(s,p,text2,ms=2e3)=>{p.say(text2,null,ms),s.voice(p),await s.wait(ms)},with$=(s,text2,name)=>s.world.line(text2).replace("$",()=>name),wrong=(s,...not)=>{let free=l=>l.
map(p=>p.name).filter(n=>!not.includes(n)),here=free(s.world.pets.filter(p=>p!==s.pet)),all2=free(s.world.packs.filter(p=>!s.world.pets.some(x=>x.pack===p)));return one(here.length?
here:all2)||"Carl"},keepUp=(p,to,v)=>{let m=p.pack.moves.walk,d=Math.sign(to-p.x)||1;return p.dir=d,p.loop(m.id,{rate:v/pace(p,m)}),p.each(n=>(p.x+=d*Math.min(Math.abs(to-p.x),m.speed*
p.cell*n),Math.abs(to-p.x)<1))},splat=(s,q)=>{s.sound("splat",{x:q.x}),s.burst(q.x,q.y-q.high*.55,["#6fae8f","#b9ecc8","#ffffff"],9,26*s.u,2*s.u)},BALL2={w:3,h:2,px:["#b9ecc8","#ff\
ffff","#b9ecc8","#6fae8f","#b9ecc8","#6fae8f"]},BLIND={lead:{lead:p=>!!p.pack.pranks?.lead&&dark(p),several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u;await s.gather(l);let[a,b]=p.
range(),left=l.filter(g=>g.pet.x<p.x).length,d=left>l.length/2||left===l.length/2&&p.x<(a+b)/2?1:-1,file=[...l].sort((g,h)=>(h.pet.x-g.pet.x)*d),back7=[],at4=p.half;for(let g of file)
back7.push(at4+g.pet.half+(back7.length?5:11)*u),at4=back7.at(-1)+g.pet.half;for(;file.length>1&&b-a-at4<60*u;){let out2=file.pop();at4=back7.pop()-out2.pet.half,out2.do(x=>x.loop(
x.idle()))}let wall2=(d>0?b:a)-d*7*p.cell,far3=clamp3(b-a-at4,30*u,230*u),start=wall2-d*far3,lines2=file.map((g,i)=>g.do(async x=>{await x.walk(clamp3(start-d*back7[i],...x.range())),
x.dir=d,x.loop(x.idle())}));await s.walk(start),await s.all(lines2),p.dir=-d,s.set("idle"),await says5(s,p,"Everybody behind me. I know the way.",2300),p.dir=d;let v=pace(p,p.pack.
moves.walk),there=!1,come2=file.map((g,i)=>g.do(async x=>{await x.wait(180+i*140),await keepUp(x,clamp3(wall2-d*back7[i],...x.range()),v),x.loop(x.idle()),await x.each(()=>there),await x.
wait(i*150);let x0=x.x;s.sound("knock",{x:x0,loud:.5}),await x.over(220,t=>{x.x=x0+d*6*u*Math.sin(Math.PI*t)}),x.x=x0,await x.act("scared",{rate:1.6}),x.loop(x.idle())},3e4));await s.
_(keepUp(p,wall2,v)),there=!0,await s.play("bonk"),await s.all(come2),p.dir=-d,s.set("idle"),await says5(s,p,"So. Here we are.",1700);let[first]=file;first?.here&&(s.says(first.pet,
"This is a wall.",1700),await s.wait(1900),await says5(s,p,"And what a wall!",1700)),file.forEach((g,i)=>g.do(async x=>(await x.wait(i*220),await huff(x)))),await s.play("proud"),s.
world.count(p,"guided")}},mistaken:{lead:p=>!!p.pack.pranks?.mistaken&&dark(p),mood:0,play:async(s,q)=>{let p=s.pet,u=p.cell,[g]=s.invite(!0,q);if(!g)return;let name=wrong(s,p.name,
q.name),[a,b]=p.range(),gap=q.half+p.half+8*u,room2=gap+p.half+46*u,side2=Math.sign(p.x-q.x)||1;(side2>0?q.x+room2>b:q.x-room2<a)&&(side2=-side2);let spot2=clamp3(q.x,side2>0?a:a+room2,
side2>0?b-room2:b);aside(s,Math.min(spot2-side2*q.half,spot2+side2*room2),Math.max(spot2-side2*q.half,spot2+side2*room2));let ready=g.do(async x=>{x.key!==p.key&&await x.jump(s.ground,
spot2),Math.abs(x.x-spot2)>2&&await x.walk(spot2),x.dir=side2,x.loop(x.idle())},15e3);await s._(ready),await s.walk(clamp3(q.x+side2*gap,a,b)),p.dir=-side2,s.set("idle"),await says5(
s,p,with$(s,"Good day, $!",name),1700),s.says(q,with$(s,"I am $.",q.name),1600),await s.wait(1700),g.do(async x=>{x.loop(x.pick("scared"),{rate:.6}),await x.wait(3600),x.loop(x.idle())}),
await s.play("who"),await says5(s,p,with$(s,"Yes. $. You have changed.",name),2300),await s._(g.do(x=>x.act("thinking",{rate:1.3}))),s.says(q,"I give up.",1500),await s.wait(1700),
await says5(s,p,with$(s,"And if you see $, say hello.",q.name),2200),g.do(async x=>{await huff(x),face(x,p),x.loop(x.idle())}),p.dir=side2,s.set("lamp"),await s.wait(1900),s.says(p,
with$(s,"$! There you are.",q.name),2300),await s.wait(2500),s.react("laugh"),await s._(g.do(x=>x.act(s.luck("takes it")<.5?"done":"failed"))),await s.wait(600),s.world.count(p,"mi\
staken")}},stray:{lead:p=>!!p.pack.pranks?.stray&&dark(p)&&has10(p,"snubbed"),mood:-1,play:async(s,q)=>{let p=s.pet,u=p.cell,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range();q.key!==
p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let near6=p.half+q.half+16*u;if(Math.abs(q.x-p.x)<near6){let d=Math.sign(q.x-p.x)||1,to=q.x-d*near6;await s.walk(clamp3(to>=a&&to<=b?
to:q.x+d*near6,a,b))}let side2=Math.sign(q.x-p.x)||1;g.do(async x=>{face(x,p),x.loop(x.idle()),await x.wait(4e3)}),p.dir=side2,s.set("idle"),await says5(s,p,"You there! I have had \
enough.",2100),p.dir=-side2,s.set("stare"),await s.wait(700);let other2=s.invite(!1).filter(o=>o.pet!==q&&(o.pet.x-p.x)*side2<0&&o.pet.key===p.key).sort((x,y)=>Math.abs(x.pet.x-p.x)-
Math.abs(y.pet.x-p.x))[0],act=s.play("spat");await s._(until(p,()=>p.player.f>=32,4e3));let x0=p.x-side2*52*u,y0=p.y-16*u,ball2=s.prop(BALL2,x0,y0,"",{cell:u}),fly=(from,to,y1,ms,hop6=0)=>s.
carry(ms,t=>ball2.at(lerp(from,to,t),lerp(y0,y1,t)-hop6*u*Math.sin(Math.PI*t)));if(other2&&Math.abs(other2.pet.x-p.x)>52*u){let o=other2.pet;await fly(x0,o.x+side2*o.half*.5,o.y-o.
high*.5,clamp3(Math.abs(o.x-x0)/u,60,500)*3,8),ball2.away(0),splat(s,o);let wet=other2.do(async x=>{await x.act("scared",{rate:1.3}),face(x,p),await huff(x)});await s._(act),await says5(
s,p,"Let that be a lesson to you.",2e3),g.do(x=>x.act("done",{rate:1.2})),await s._(wet),s.world.together.bond(p,o,-1)}else{let v=p.view,end=side2>0?v.x0-20:v.x1+20,start=side2>0?v.
x1+20:v.x0-20;await fly(x0,end,y0-14*u,900),await s._(act),await says5(s,p,"Let that be a lesson to you.",2e3),s.sound("whoosh",{x:start}),g.do(async x=>{x.dir=side2,x.loop(x.pick(
"scared")),await x.wait(1100),face(x,p)}),await s.carry(1100,t=>ball2.at(lerp(start,p.x+side2*p.half*.4,t),lerp(y0-40*u,p.y-30*u,ease(t)))),ball2.away(0),splat(s,p),await s.play("r\
uffle"),p.dir=side2,await says5(s,p,"Who was that?",1800),await s._(g.do(x=>x.act("done",{rate:1.2})))}s.world.count(p,"strayed")}},buff:{lead:p=>!!p.pack.pranks?.buff&&dark(p),several:!0,
mood:1,play:async(s,l)=>{let p=s.pet,u=p.cell;await s.gather(l);let[a,b]=p.range();await says5(s,p,"I am it. No peeking!",1900),p.dir=p.x<(a+b)/2?-1:1,s.set("hum");let calm4=x=>x.pack.
moves.sneak||x.pack.moves.walk;await s.all(l.map((g,i)=>g.do(async x=>{await x.wait(i*260);let to=clamp3(x.x+(Math.sign(x.x-p.x)||(i%2?1:-1))*(14+10*i)*s.u,...x.range());await x.stride(
to,calm4(x)),face(x,p),x.loop(x.pick("quiet"))},9e3))),await says5(s,p,"Ready or not!",1300);let found=[...l].filter(g=>g.here&&g.pet.key===p.key).sort((g,h)=>Math.abs(g.pet.x-p.x)-
Math.abs(h.pet.x-p.x));for(let g of found.slice(0,2)){let q=g.pet,side2=Math.sign(p.x-q.x)||1;await s._(p.stride(clamp3(q.x+side2*(q.half+p.half+5*u),a,b),p.pack.moves.sneak||p.pack.
moves.walk)),p.dir=-side2,g.do(async x=>{x.loop(x.pick("scared"),{rate:.7}),await x.wait(4200),x.loop(x.pick("quiet"))}),await s.play("who"),await says5(s,p,g===found[0]?"Hm. A cus\
hion.":"Somebody left a coat here.",2e3),await s.wait(200)}let[far3]=found.slice(-1),d=far3&&far3.pet.x<p.x?1:-1,wall2=(d>0?b:a)-d*7*u;Math.abs(wall2-p.x)>260*s.u?await s._(p.stride(
p.x+d*200*s.u,p.pack.moves.walk)):await s._(p.stride(wall2,p.pack.moves.walk)),p.dir=d,await s.play("bonk"),s.set("nuzzle"),s.says(p,with$(s,"Got you, $!",wrong(s)),2300),await s.wait(
900),l.forEach((g,i)=>g.do(async x=>(await x.wait(i*240),face(x,p),await x.act("done")))),await s.wait(1700),await says5(s,p,"You are very quiet today.",2100),await s.play("proud"),
s.world.count(p,"buffed")}}};var says6=async(s,p,text2,ms=1900)=>{p.say(text2,null,ms),s.voice(p),await s.wait(ms)},stands=x=>x.loop(x.pick("quiet")),topOf=p=>{let{W:W6,feet}=p.pack,pic3=alone(p.player.pic);for(let y=0;pic3&&
y<feet.y;y++)if(pic3[y*W6+feet.x])return(feet.y-y-2)*p.cell;return p.high},down=async(x,s,to,ms=460)=>{await hop(x,clamp3(to,...x.range()),s.ground.y,16*s.u,ms),x.land(s.ground,x.x)},
RIVALS2={bridge:{nice:!0,for:["brick:bridge"],play:async(s,g)=>{let p=s.pet,q=g.pet,deck=33*p.cell,end=36*p.cell,off=47*p.cell+q.half;await s.walk(s.inside(p.x,off+q.half));let d=q.
x<p.x?-1:1,show2=s.play("bridge",{stay:[76,98],closed:!0});await s._(g.do(async x=>{await over3(x,s,clamp3(p.x+d*off,...x.range()),"walk"),x.dir=-d,stands(x)})),await at2(s,74);let across=!1,
crossing=g.do(async x=>{await hop(x,p.x+d*end,p.y-deck,24*s.u),x.dir=-d;let walks2=async to=>{let x0=x.x;x.loop(x.pack.moves.walk.id),await x.over(Math.abs(to-x0)/(26*s.u)*1e3,t=>{
x.x=lerp(x0,to,t)})};await walks2(p.x),stands(x),s.best([p,x]),await x.wait(500);for(let i=0;i<2;i++)await x.over(380,t=>{x.y=p.y-deck-9*s.u*hill(t)}),s.shake(3),s.sound("thump",{x:x.
x,loud:.8}),s.sound("creak",{x:p.x,loud:.5});await x.wait(700),s.endShot(),await walks2(p.x-d*end),await down(x,s,p.x-d*off),x.dir=d,across=!0,stands(x)},24e3);await s._(until2(p,()=>across,
2e4)),await s._(crossing),p.player.go(100),await s.wait(3700),await show2,face9(p,q),s.react("laugh"),s.set(p.pick("unmoved")),await says6(s,p,"That is two coins."),await s._(g.do(
async x=>{await x.act("scared",{rate:1.3}),x.dir=-d,await x.stride(d<0?x.range()[1]:x.range()[0],quick2(x))}))}},statue:{for:["brick:thinker"],play:async(s,g,id)=>{let p=s.pet,q=g.
pet,head2=34.5*p.cell,[d,to]=beside3(p,q,near3(p,q,1.4)),show2=s.play(id,{stay:[78,100],seat:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),await at2(
s,78),await s._(g.do(async x=>{await hop(x,p.x,p.y-head2,26*s.u),x.dir=p.dir,stands(x),await x.wait(1100),await x.act("thinking"),stands(x)},14e3)),p.player.go(102),await at2(s,134);
let falls=g.do(async x=>{x.loop(x.pick("scared")),await x.wait(260),await down(x,s,to),x.dir=-d,stands(x)});await show2,await s._(falls),s.react("ouch"),face9(p,q),s.set(p.pick("un\
moved")),await says6(s,p,"I nearly had it. Since 1904.",2300),await s._(g.do(x=>x.act("tickle")))}},dance:{nice:!0,for:["brick:shuffle"],play:async(s,g,id)=>{let p=s.pet,q=g.pet,far3=near3(
p,q,1)+26*p.cell;await s.walk(s.inside(p.x,p.half+20*p.cell));let[d,to]=beside3(p,q,far3),show2=s.play(id,{stay:[44,92],duel:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),
x.dir=-d,stands(x),await x.wait(900),x.loop(x.pick("party"))})),await s.wait(2200);let[a,b]=q.range(),there=p.x-d*far3;there>=a&&there<=b&&await s._(g.do(async x=>{await x.jump(s.ground,
there,{high:p.high+18*s.u}),x.dir=d,x.loop(x.pick("party"))})),await s.wait(2e3),await at2(s,88),p.player.go(93),await at2(s,97),g.do(stands),await show2,face9(p,q),await s.all([s.
_(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(q,p,2)}},agree:{for:["brick:right"],play:async(s,g,id)=>{let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near3(p,q,1.5));p.dir=
d;let show2=s.play(id,{stay:[26,46],asked:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),p.player.opts={...p.player.opts,dir:void 0},await says6(s,q,
"The moon is a lamp."),p.player.go(48),p.player.stay=[96,114],await s.wait(3e3),await says6(s,q,"You owe me ten coins."),p.player.go(117),await at2(s,160),p.player.go(94),p.player.
stay=[96,114],await s.wait(500),await says6(s,q,"You are always wrong."),await s.wait(1700),s.react("laugh"),p.player.go(117),await show2,await s._(g.do(x=>x.act("tickle"))),s.set(
p.pick("unmoved")),await s.wait(900)}},count:{for:["nimbo:strawberry"],by:q=>!!q.pack.hands,play:async(s,g,id)=>{let p=s.pet,q=g.pet,B2=p.pack.props.berry,reach3=34.5*p.cell,far3=reach3+
20*p.cell+q.half,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far3>b:p.x-far3<a)&&(d=-d),(d>0?p.x+far3>b:p.x-far3<a)&&await s.walk(clamp3(d>0?b-far3:a+far3,...p.range())),p.dir=d;let show2=s.
play(id,{stay:[203,206],kept:!0});await s.wait(4200);let comes=g.do(async x=>{await over3(x,s,clamp3(p.x+d*far3,...x.range()),"walk"),x.dir=-d,stands(x)});await at2(s,203),await s.
_(comes),await says6(s,q,"Three.",1700);let bx=p.x+d*reach3,by=p.y,inHand=q.pack.hands.at[1]>-3,grip=inHand?[8,B2.h-2]:[8,3],mine=lend2(q,"berry",{...B2,grip}),berry=s.prop(B2,bx,by,
"",{of:[p,q],cell:p.cell});p.player.opts={...p.player.opts,taken:!0};let takes2=g.do(async x=>{x.dir=-d;let arm=Math.abs(holds(x)[0]-x.x);await x.walk(clamp3(bx+d*arm,...x.range())),
x.dir=-d,x.loop(x.pack.moves.carry.id,{item:"nothing",stay:[0,1]}),await x.wait(320),await x.over(380,t=>{let[mx,my]=holds(x),c=lerp(1,x.cell/p.cell,ease(t));berry.at(lerp(bx,mx,ease(
t)),lerp(by,my+(B2.h-grip[1]-.5)*p.cell,ease(t)),0,0,c)}),mine&&(x.item="berry",x.loop(x.pack.moves.carry.id,{item:"berry",stay:[0,1]})),berry.away(0),s.sound("pop",{x:x.x}),await x.
wait(500),x.say("And now there are none.",null,2200),s.voice(x),await x.wait(900),x.dir=d,await x.stride(d>0?x.range()[1]:x.range()[0],{...x.pack.moves.carry,rate:3}),await x.duck(),
x.item=null,await x.wait(700),await x.rise(),await x.act("tickle")},26e3);await s._(until2(p,()=>q.dir===d,9e3)),p.player.go(207),await show2,s.react("laugh"),s.set(p.pick("thinkin\
g")),await s.wait(1900),s.set(p.idle()),await says6(s,p,"Two."),await s._(takes2)}},ride:{nice:!0,for:["nimbo:kinto"],play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(
p,q,near3(p,q,1.3)),pure=s.world.together.mood(p,q)>-3&&(q.pack.heavy||0)<1,show2=s.play(id,{stay:[58,118],rider:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(
x)})),await at2(s,52);let up=()=>p.y-topOf(p);if(await s._(g.do(async x=>{await hop(x,p.x,up,26*u),x.dir=p.dir,x.loop(x.pick(pure?"party":"done"))})),!pure){let y=q.y;await s.carry(
420,t=>{y=up(),q.y=y,q.x=lerp(q.x,p.x,t)}),await s._(g.do(async x=>{s.sound("slide",{x:x.x}),x.loop(x.pick("scared")),await x.over(520,t=>{x.y=lerp(y,s.ground.y,t*t)}),x.land(s.ground,
x.x)})),s.react("ouch"),s.quake(.5);let sits=g.do(async x=>{await x.wait(700),await x.walk(to),x.dir=-d,await sulk3(x)});await says6(s,p,"Only for the pure of heart.",2300),p.player.
go(120),await show2,await s._(sits),s.world.together.bond(q,p,-1);return}let on2=!0;s.tick(()=>on2?(q.x=p.x,q.y=up(),q.dir=p.dir,!0):!1);let[a,b]=p.range(),home=p.x,e=p.dir;Math.abs(
(e>0?b:a)-p.x)<60*u&&(e=-e);for(let x1 of[e>0?b:a,clamp3(home-e*30*u,a,b),home]){let x0=p.x;Math.abs(x1-x0)<4*u||(p.dir=x1<x0?-1:1,s.sound("wind"),await s.carry(Math.max(700,Math.abs(
x1-x0)/(95*u)*1e3),t=>{p.x=lerp(x0,x1,ease(t))}))}on2=!1,await s._(g.do(async x=>{await down(x,s,beside3(p,x,near3(p,x,1.25))[1]),face9(x,p),stands(x)})),p.player.go(120),await show2,
face9(p,q),await s.all([s._(p.act("thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(q,p,3)}},hydrants:{nice:!0,for:["nimbo:captcha"],by:q=>q.pack.id==="brick",play:async(s,g,id)=>{
let p=s.pet,q=g.pet,c=p.cell,page=p.pack.props.hydrants,gap=36*c,room2=gap+2*Math.max(p.half,q.half),x0=clamp3(p.x+(q.x<p.x?-1:1)*(gap+p.half),s.ground.x0+room2,Math.max(s.ground.x0+
room2,s.ground.x1-room2)),d=q.x<p.x?-1:1,mine=clamp3(x0-d*(gap+p.half),...p.range()),his=clamp3(x0+d*(gap+q.half),...q.range()),watch2=()=>{p.dir=d,s.set(p.pick("quiet")),g.do(x=>{
x.dir=-d,stands(x)})},stare=()=>{s.set("stare"),g.do(x=>x.loop("stare"))},board3=null,show2=o=>{let was=board3;board3=s.prop(page(o),x0,s.ground.y,"",{of:[p,q],cell:c}),was?.away(0),
s.world.sounds.effect(o.on?"tick":"pop",{x:x0})};await s.all([s.walk(mine),s._(g.do(async x=>over3(x,s,his,"walk")))]),watch2(),board3=s.prop(page({}),x0,s.ground.y,"",{of:[p,q],cell:c}),
board3.at(x0,s.ground.y,board3.h),await s.carry(700,t=>board3.at(x0,s.ground.y,board3.h*(1-ease(t)))),await s.wait(900);let on2=[];s.play(id,{at:44,stay:[104,105],board:!0});for(let[
n,i]of[6,5,4,1].entries())n===3&&p.player.go(84),await at2(s,[61,79,97,97][n]),on2.push(i),show2({on:on2}),await s.wait(120);p.player.stay=[104,105],await says6(s,p,"Four.",1300),await says6(
s,q,"Five.",1300),await says6(s,p,"That one is a bin.",1700),g.do(x=>x.loop("knock",{side:!0})),await s.wait(420),show2({on:[...on2,8]}),await says6(s,q,"It has a hat.",1500),p.player.
play(id,{at:90,stay:[92,102],board:!0,rate:2}),g.do(x=>x.loop("knock",{side:!0,at:5,stay:[5,23],rate:1.6}));for(let[i,ms]of[600,480,340,240,180,140,120,120].entries())show2({on:i%2?
[...on2,8]:on2}),await s.wait(ms);show2({page:"wrong"}),s.sound("buzz",{x:x0}),s.shake(3),watch2(),await s.wait(900),stare(),await s.wait(1500),await says6(s,p,"It was never three.",
1700),await says6(s,q,"Finally we agree.",1700),show2({page:"robot"}),watch2(),await s.wait(1300),stare(),s.sound("sting"),s.wait(900).then(()=>s.sound("cricket")),await s.wait(1900),
await says6(s,q,"I am a brick.",1500),await says6(s,p,"I am the weather.",1600),show2({page:"ok"}),s.sound("bell",{x:x0}),watch2(),await s.wait(1500),await s.carry(600,t=>board3.at(
x0,s.ground.y,board3.h*ease(t))),board3.away(0),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(q,p,2)}},bolt:{for:["nimbo:zeus"],play:async(s,g)=>{let p=s.
pet,q=g.pet,u=s.u,far3=40*p.cell+q.half*.3,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far3>b:p.x-far3<a)&&(d=-d),(d>0?p.x+far3>b:p.x-far3<a)&&await s.walk(clamp3(d>0?b-far3:a+far3,...p.
range())),p.dir=d;let show2=s.play("zeus",{stay:[38,54],guest:!0}),x1=clamp3(p.x+d*far3,...q.range());await s._(g.do(async x=>{await over3(x,s,x1,"walk"),x.dir=-d,stands(x)})),await at2(
s,38);for(let i=0;i<2;i++)p.player.go(i?56:void 0),q.pack.insulated?(await at2(s,87),s.sound("crackle",{x:q.x}),s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],16,48*u,2*u),g.do(x=>x.
loop(x.pick("unmoved"))),await s.wait(700),await says6(s,q,i?"Was that the second one?":"That tickled.",1600)):(await at2(s,78),await s._(g.do(async x=>{x.loop(x.pick("leap")),x.air=
!0,x.on="",s.sound("hop",{x:x.x}),await x.over(900,t=>{x.y=s.ground.y-48*u*Math.min(1,1.5*hill(t))}),x.land(s.ground,x.x),x.loop(x.pick(i?"party":"quiet"))})),await says6(s,q,i?"Mi\
ssed again.":"Missed.",1300)),i||await at2(s,104);await show2,s.react("laugh"),await s._(p.act("failed")),await s._(g.do(x=>x.act("tickle")))}}};var rnd8=(a,b)=>a+Math.random()*(b-a),has11=(p,state)=>!!p.pack.states[state],can=(p,anim)=>!!p.pack.anims[anim],shout2=p=>p.act(has11(p,"shout")?"shout":"hello",{rate:1.3}),sulk3=p=>p.
act(has11(p,"snubbed")?"snubbed":"failed"),quick2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face9=(p,q)=>{p.dir=q.x<p.x?-1:1},near3=(p,q,k=1)=>(p.half+q.half)*k,secs3=(p,id)=>p.
pack.total(id)/p.pack.fps(id),at2=(s,f,p=s.pet)=>s._(until2(p,()=>p.player.f>=f,2e4)),spot=(p,pic3)=>[p.x+pic3.from[0]*p.cell,p.y-pic3.from[1]*p.cell],onItsSide=({w,h,px,grip:[a,b]})=>({
w:h,h:w,px:Array.from({length:w*h},(_,i)=>px[(h-1-i%h)*w+Math.floor(i/h)]),grip:[h-1-b,a]}),turnedOver=({w,h,px,grip:[a,b]})=>({w,h,px:[...px].reverse(),grip:[w-1-a,h-1-b]}),gripped=(q,pic3)=>q.
pack.hands?.up?turnedOver(pic3):onItsSide(pic3),lend2=(q,id,pic3)=>{let h=q.pack.hands;return h?(h.items[id]??=(d,x,y)=>{let a=Math.round(x+h.at[0])-pic3.grip[0],b=Math.round(y)>=floorOf(
q.pack)?Math.round(y)-pic3.h+1:Math.round(y+h.at[1])-pic3.grip[1],draw5=()=>{let fingers=(i,j)=>h.cell&&Math.abs(j-pic3.grip[1])<3&&h.cell(d,a+i,b+j);pic3.px.map((c,n)=>c&&!fingers(
n%pic3.w,Math.floor(n/pic3.w))&&c).forEach((c,n)=>c&&h.rect(d,a+n%pic3.w,b+Math.floor(n/pic3.w),1,1,c))};h.whole?h.whole(x,y,draw5):draw5()},h.items[id].grip=h.at,!0):!1},beside3=(p,q,far3)=>{
let[a,b]=p.range(),d=q.x<p.x?-1:1;return(d>0?p.x+far3>b:p.x-far3<a)&&(d=-d),[d,clamp3(p.x+d*far3,...q.range())]},over3=async(x,s,to,kind2="run")=>(s.enter(x),x.key!==s.pet.key?x.jump(
s.ground,to):Math.sign(to-s.pet.x)!==Math.sign(x.x-s.pet.x)?x.jump(s.ground,to,{high:s.pet.high+14*s.u}):x.walk(to,kind2)),landed=async(s,id)=>{let p=s.pet;await at2(s,80),splash(s,
p.x+p.dir*36*p.cell,s.ground.y-2*s.u,14,18),lend2(p,"minnow",{...MINNOW,grip:[4,2]}),await s.play(p.pick("take"),{item:"minnow",dir:p.dir}),p.loop(p.pack.moves.carry.id,{item:"minn\
ow",rate:.6}),s.says(p,"Got it!",1500);for(let i=0;i<2;i++){let y=p.y;s.sound("hop"),await s._(p.over(330,t=>p.y=y-12*s.u*hill(t))),p.y=y}return await s.wait(700),o=>s.play(id,{at:80,
stay:[84,108],had:!0,steady:!0,dry:!0,...o})},spray2=(s,from,to,ms,colours=["#8fd8ff","#5bb6f2","#d8f3ff"])=>{let t0=now(),last=0;s.tick(t=>{if(t-last<34)return t-t0<ms;last=t;let[
x,y]=from(),[a,b]=to(),dx=a-x+rnd8(-14,14)*s.u,dy=b-y;return s.bit(x,y,{color:one(colours),size:2*s.u,ms:620,to:[[dx*.3,Math.min(0,dy)-16*s.u],[dx*.7,Math.min(0,dy)-14*s.u],[dx,dy,
.8]]}),t-t0<ms})},steam2=(s,p,n=16)=>{for(let i=0;i<n;i++)s.bit(p.x+rnd8(-1,1)*p.half,p.y-rnd8(0,.5)*p.high,{color:one(["#ffffff","#dfe6ee","#c3ccd6"]),size:rnd8(3,6)*s.u,delay:rnd8(
0,900),ms:rnd8(700,1300),to:[[rnd8(-10,10)*s.u,-rnd8(20,44)*s.u,0]]})},WIRE2="#8b97c9",DARK="#241822",FIRE=["#ffe168","#ff9a3d","#f0503c"],HOOK=sketch({o:"#241822",m:"#9aa0b8",l:"#\
e4e7f4"},"...ooo...","...o.o...","...ooo...","...olo...","oo.olo.oo","olooloolo","omololomo",".ommlmmo.","..ooooo.."),MINNOW=sketch({o:"#5a3a10",a:"#ffd23f",b:"#e8a02a",k:"#241822"},
".oooo.oo","oaaaaoao","oakaabbo","obbbboao",".oooo.oo"),PLATE2=sketch({o:"#241822",w:"#f4f1ea",d:"#c9c2b6",y:"#f2c14e",Y:"#d99a2b",r:"#d8483f"},"......rryyrr......","....yyYyyyYyyy\
....","...yyyyYyyyYyyy...","owwwwwwwwwwwwwwwwo",".oddddddddddddddo.","...oooooooooooo...");var TWISTS={...RIVALS2,...MOVERS,...FOLLOWERS,spotlight:{nice:!0,play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,W6=Math.max(p.half,q.half)*3,H7=Math.min(s.ground.y-s.screen.y0,Math.
max(p.high,q.high)*2.6),y=s.ground.y;s.shade(.4);let cone=s.box(0,0,W6,H7,"background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0\
 96%);transform-origin:50% 0"),light3={x:p.x};cone.el.classList.add("pxm-back");let on2=()=>p.x;s.tick(()=>(light3.x+=(on2()-light3.x)*.14,cone.at(light3.x-W6/2,y-H7),!0)),s.sound(
"key",{loud:.9}),s.set(id),await s.wait(Math.min(3200,secs3(p,id)*450));let[d,to]=beside3(p,q,near3(p,q,1.5));await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act(
"hello",{rate:1.3})})),on2=()=>q.x,await s.wait(350),g.do(x=>x.loop(x.pick("party"))),await s.wait(900),p.dir=d,await s.play(p.pick("scared"),{rate:1.3});for(let i=0;i<2;i++){let was=q.
x;await s.walk(clamp3(was-(i%2?-d:d)*near3(p,q,.75),...p.range()),"run"),s.set(p.pick("done")),await s.wait(420);let e2=i%2?d:-d,[a,b]=q.range(),far3=clamp3(p.x+e2*near3(p,q,1.5),a,
b);await s._(g.do(async x=>{await x.jump(s.ground,far3,{high:p.high+16*u}),x.dir=-e2,x.loop(x.pick("party"))})),s.set(p.idle()),await s.wait(650),face9(p,q)}let e=Math.sign(q.x-p.x)||
1;if(s.world.together.mood(p,q)>-3&&s.luck("room for two")<.6){await s.walk(clamp3(q.x-e*near3(p,q,.9),...p.range()),"run"),on2=()=>(p.x+q.x)/2,p.dir=-e,await s.wait(300),s.sound("\
tada"),s.burst(light3.x,y-H7*.6,["#ffd45e","#ffffff","#ff9ec4"],24,100,2*u),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(q,p,2);return}s.world.together.
bond(q,p,-1),await s.walk(clamp3(q.x-e*near3(p,q,.6),...p.range()),"run");let off=g.do(async x=>{x.dir=-e,await x.fall(e*320,-320),await sulk3(x)});await s.walk(q.x-e*near3(p,q,.7),
"run"),on2=()=>p.x,await s.all([s._(p.act("done")),off])}},sword:{for:["cobble:sword"],play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,S=p.pack.props.sword,held2=gripped(q,S),[d,to]=beside3(
p,q,near3(p,q,1.25)),show2=s.play(id,{stay:[60,80],taken:!0,to:d});await at2(s,34),await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("thinking")},14e3)),await at2(
s,60);let[a,b]=q.range(),free=near3(p,q,1.25)+14*u,e=p.x-d*free>a&&p.x-d*free<b?-d:d,end=clamp3(p.x+e*free,a,b),[hx,hy]=spot(p,S),grip=[hx,hy-(S.h-S.grip[1]-.5)*p.cell],sword=null,
leaps=g.do(async x=>{let x0=x.x,high=Math.max(20*u,s.ground.y-grip[1]-(x.y-holds(x)[1])),top2=e===d?p.x+d*near3(p,q,.5):p.x;x.air=!0,x.on="",x.loop(x.pick("leap"));let mine=lend2(x,
"sword",held2),t0=0;await x.over(900,t=>{x.x=lerp(x0,end,t)+(e===d?(top2-x0)*hill(t):0),x.y=s.ground.y-high*hill(t);let[mx,my]=holds(x);if(!sword&&(t>.5||t>.3&&Math.abs(mx-grip[0])<
5*u)&&(t0=t,sword=s.prop(S,hx,hy,"",{of:[p,x],cell:p.cell}),p.player.go(81),s.react("notice"),s.sound("clang",{x:hx}),s.burst(hx,grip[1],["#ffe08a","#ffffff","#ffc53d"],22,90,2*u),
x.pack.hands?.up&&(x.dir=-Math.sign(end-x0)),mine&&x.loop(x.pack.moves.carry.id,{item:"nothing"})),!sword)return;let k=ease(Math.min(1,(t-t0)/.3)),side2=x.mirrored?-1:1,turn2=side2*
Math.PI*(x.pack.hands?.up?1:.5)*-k,c=lerp(1,x.cell/p.cell,k),ox=(S.w/2-S.grip[0]-.5)*p.cell*c,oy=(S.h/2-S.grip[1]-.5)*p.cell*c,gx=lerp(grip[0],mx,k)+ox*Math.cos(turn2)-oy*Math.sin(
turn2),gy=lerp(grip[1],my,k)+ox*Math.sin(turn2)+oy*Math.cos(turn2);sword.at(gx,gy+S.h/2*p.cell,0,turn2,c),k===1&&mine&&!x.item&&(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"\
sword"}),sword.away(0))}),x.land(s.ground,x.x),x.dir=x.x<p.x?1:-1,mine?(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"sword",rate:.01}),sword.away(0)):(x.loop(x.pick("party")),
s.tick(()=>{if(!sword.el.isConnected||!x.pack)return!1;let[mx,my]=mouth(x);return sword.at(mx+x.dir*S.h*x.cell/4,my+S.h/2*p.cell,0,-x.dir*Math.PI/2,x.cell/p.cell),!x.gone})),await x.
wait(500),s.sound("tada",{x:x.x}),await x.over(420,t=>x.y=s.ground.y-10*u*hill(t)),x.y=s.ground.y,await x.wait(900),x.dir=e,await x.stride(e>0?x.range()[1]:x.range()[0],x.pack.hands?
{...x.pack.moves.carry,rate:1.8}:quick2(x)),await x.duck(),x.item=null,sword.away(0),await x.wait(900),await x.rise(),await x.act("tickle")},3e4);await s._(until2(p,()=>!!sword,9e3)),
p.player.opts={...p.player.opts,to:e},await show2,p.dir=e,q.gone||await s.walk(clamp3(q.x-e*near3(p,q,1.3),...p.range()),"run"),await s._(p.act("failed")),await s._(leaps)}},hat:{for:[
"rollo:magic"],by:q=>(q.pack.heavy||0)<1,play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u;await s.walk(s.inside(p.x,150)),p.dir=-1;let hat3=p.x-24.5*u,lip=s.ground.y-9*u;s.set("egg-m\
agic"),await s.wait(1500);let into=g.do(async x=>{await over3(x,s,clamp3(hat3-x.half-26*u,...x.range())),face9(x,p),await x.act("thinking",{rate:1.6}),x.dir=1,x.air=!0,x.on="";let x0=x.
x;x.loop(x.pick("leap")),await x.over(620,t=>{x.x=lerp(x0,hat3,t),x.y=lerp(s.ground.y,lip,t)-46*u*hill(t),x.size=1-.85*ease(Math.max(0,t*2-1))}),x.gone=!0,s.sound("gulp",{x:hat3})},
14e3);if(await s._(into),!q.gone)return;for(let i=0;i<8;i++)s.bit(hat3,lip,{color:"#ffffff",size:2*u,delay:i*30,to:[[rnd8(-14,14)*u,-rnd8(8,24)*u,0]]});await s.wait(1700);let out2=g.
do(async x=>{x.gone=!1,x.dir=-1,x.loop(x.pick("party")),await x.over(900,t=>{x.x=hat3,x.size=.15+.85*ease(t),x.y=lip-6*u*ease(t)}),await x.over(1300,()=>{});let x1=clamp3(hat3-x.half*
1.3-14*u,...x.range());await hop(x,x1,s.ground.y,22*u,480),x.land(s.ground,x1),x.size=1,await x.act("done")},12e3);s.react("notice"),s.sound("tada",{x:hat3}),s.burst(hat3,lip-10*u,
["#ffd45e","#ff9ec4","#7fd46a","#ffffff"],30,120,2*u),await s._(until2(p,()=>!q.air&&q.size===1,9e3)),await s.play(p.pick("scared")),await s._(out2),s.react("laugh"),await s.play("\
stuck-shrug")}},zen:{for:["bruno:zen"],by:q=>has11(q,"shout"),play:async(s,g,id)=>{let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near3(p,q,1.5));s.play(id,{stay:[58,106],waits:!0});let comes=g.
do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,x.loop(x.pick("quiet"))});await at2(s,58),await s._(comes),await s.wait(500);let honk=g.do(shout2);await s.wait(420),p.dir=d,await s.
_(p.fall(0,-260)),s.react("ouch"),s.quake(.35),await s._(honk),has11(p,"unmoved")?await s.play(p.pick("unmoved")):await s.play(p.pick("waking")),await s._(g.do(async x=>{await x.act(
"scared"),x.dir=d,await x.walk(clamp3(x.x+d*90*s.u,...x.range()),"run")}))}},ballet:{for:["gus:ballet"],by:q=>can(q,"steal-ballet"),play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,[
d,to]=beside3(p,q,near3(p,q,1.35)),show2=s.play(id,{stay:[24,72]});await at2(s,24);let own3=q.pack.intro("steal-ballet"),dance=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.
act("hello",{rate:1.4}),await x.play("steal-ballet")},24e3);await s._(until2(p,()=>q.player.id==="steal-ballet"&&q.player.f>=own3+28,14e3));let c=(p.x+q.x)/2,r=Math.abs(p.x-q.x)/2;
s.sound("waltz"),await s.carry(1800,t=>{p.x=clamp3(c-d*r*Math.cos(Math.PI*ease(t)),...p.range()),q.x=clamp3(c+d*r*Math.cos(Math.PI*ease(t)),...q.range())}),p.player.go(),await show2,
s.set(p.pick("quiet")),await s._(dance),face9(p,q),s.set(p.pick("done")),await s._(g.do(async x=>{let back7=Math.sign(x.x-p.x)||1;await x.walk(clamp3(p.x+back7*near3(p,q,2),...x.range())),
s.sound("whistle",{x:x.x}),await hop(x,p.x,s.ground.y,60*u,760),x.land(s.ground,x.x)})),s.react("ouch"),s.quake(.6);let up=s.play(p.pick(has11(p,"flat")?"flat":"faint"));await s._(
g.do(async x=>{await x.act("scared");let back7=x.x>(x.range()[0]+x.range()[1])/2?-1:1;await x.walk(clamp3(p.x+back7*near3(p,q,1.2),...x.range())),face9(x,p)})),await up,has11(p,"re\
vive")&&await s.play(p.pick("revive"))}},mirror:{for:["gus:mirror"],by:q=>can(q,"steal-mirror"),play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,{mirror:mirror3}=p.pack.props,full=mirror3(
p.player.dress,82),far3=-full.from[0]*p.cell,[a,b]=p.range(),room2=Math.max(far3+14*u,q.half+far3);p.x-room2<a-p.half&&await s.walk(clamp3(a-p.half+room2,a,b)),p.dir=-1;let show2=s.
play(id,{stay:[74,89]});await at2(s,60),await s._(g.do(async x=>{await over3(x,s,clamp3(p.x-far3-x.half-16*u,...x.range()),"walk"),x.dir=1,x.loop(x.pick("quiet"))},14e3)),await at2(
s,74),await s.wait(500);let[mx,my]=[p.x-far3,p.y],put3=o=>s.prop(mirror3({...p.player.dress,...o},82),mx,my-full.from[1]*p.cell,"",{of:[p,q],cell:p.cell}),old=put3(),clear=put3({empty:2});
p.player.stay=null,s.set(p.pick("quiet")),await s._(g.do(x=>x.walk(clamp3(mx,...x.range()),"sneak"))),g.do(async x=>{x.dir=1,x.loop(x.pick("quiet"))}),s.sound("twinkle",{x:mx}),old.
away(420),await s.wait(900);for(let i=0;i<2;i++)await s._(p.player.finish()?p.away():null),s.set(p.pick(i?"tickle":"hello")),await s.wait(450),g.do(x=>x.act(i?"tickle":"hello",{rate:1.2})),
await s.wait(1700),s.set(p.pick("thinking")),await s.wait(350),g.do(x=>x.loop(x.pick("thinking"))),await s.wait(1100);s.react("laugh");let laughs=g.do(x=>x.act("tickle"));await s.wait(
500),await s.play(p.pick("scared")),await s._(p.fall(90,-300)),await s._(laughs),s.sound("slide",{x:mx}),await s.carry(420,t=>clear.at(mx,my-full.from[1]*p.cell,clear.h*ease(t))),clear.
away(0),await s.play(p.pick(has11(p,"shout")?"shout":"failed"))}},fire:{nice:!0,for:["bruno:fine","cobble:melt"],by:q=>can(q,"spout")||can(q,"steal-fine"),play:async(s,g,id)=>{let p=s.
pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near3(p,q,can(q,"spout")?1.7:1.3)),[stay,rest]=p.pack.id==="cobble"?[[46,64],65]:[[63,87],112],show2=s.play(id,{stay});if(await s.wait(2600),can(
q,"spout")){let wet=g.do(async x=>{await over3(x,s,to),x.dir=-d,await x.act("scared"),await x.play("spout")},2e4);await s._(until2(p,()=>q.player.id==="spout",9e3)),await s.wait(900),
s.sound("splash",{x:p.x}),s.react("notice"),spray2(s,()=>[q.x-d*2*u,q.y-q.high*1.1],()=>[p.x,p.y-p.high*.5],1700),await s.wait(700),s.sound("fire",{x:p.x}),steam2(s,p,30),await at2(
s,stay[0]),p.player.go(rest),await s.all([show2,s._(wet)]),s.set(p.pick("quiet")),await s._(g.do(x=>x.act("done"))),p.dir=d,await s._(p.act("thanks")),s.world.together.bond(q,p,2);
return}let sits=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.play("steal-fine")},24e3);await s._(sits),await at2(s,stay[0]),p.player.go(rest),g.do(x=>x.loop(x.pick("q\
uiet"))),await show2,await s.all([s._(p.act("tickle")),g.do(x=>x.act("tickle"))]),s.world.together.bond(q,p,2)}},duel:{nice:!0,for:["cobble:saber"],by:q=>can(q,"steal-saber"),play:async(s,g,id)=>{
let p=s.pet,q=g.pet,u=s.u,far3=near3(p,q,1)+14*u,d=-1;p.x-far3<q.range()[0]&&await s.walk(clamp3(q.range()[0]+far3,...p.range()));let to=p.x-far3;p.dir=d;let mine=s.play(id,{stay:[
38,40],duel:!0}),ready=!1,his=g.do(async x=>{await over3(x,s,to),x.dir=-d,ready=!0,await x.play("steal-saber",{stay:[31,33],duel:!0}),x.loop(x.pick("quiet"))},3e4);await s._(until2(
p,()=>ready&&q.player.id==="steal-saber"&&q.player.f>=31,12e3)),await at2(s,38),await s.wait(300),s.sound("saber");let x0=p.x,x1=q.x,HIT=[[31,27],[45,37],[59,47]];for(let i=0;i<7;i++){
let k=i%2?1:-1;p.player.go(HIT[i%3][0]),q.player.go(HIT[i%3][1]),s.wait(90).then(()=>{s.sound("clang",{x:(p.x+q.x)/2,loud:.6,pitch:1.1+i%3*.18}),s.burst((p.x+q.x)/2,s.ground.y-rnd8(
18,30)*u,["#ffffff","#8fe3ff","#ff9ec4","#ffe08a"],9,46,1.5*u)}),await s.carry(260,t=>{p.x=clamp3(x0+d*k*5*u*hill(t),...p.range()),q.x=clamp3(x1+d*k*5*u*hill(t),...q.range())}),await s.
wait(150)}s.react("laugh"),p.player.go(98),q.player.go(66),await s._(Promise.all([mine,his])),await s.all([s._(p.act("thanks")),g.do(x=>x.act("done"))])}},noodle:{nice:!0,for:["bru\
no:noodle","moby:noodle"],play:async(s,g)=>{let p=s.pet,q=g.pet,u=s.u,far3=near3(p,q,1)+26*u,[d,to]=beside3(p,q,far3);p.dir=d;let mid=(p.x+to)/2,y=s.ground.y,plate2=s.prop(PLATE2,mid,
y,"",{of:[p,q]});s.set(p.idle()),await s.carry(420,t=>plate2.at(mid,y,(1-ease(t))*plate2.h)),s.sound("clink",{x:mid}),await s.wait(500),await s.walk(clamp3(mid-d*(p.half+10*u),...p.
range())),p.dir=d,s.set(p.pick("quiet")),await s.wait(500),await s._(g.do(async x=>{await over3(x,s,clamp3(mid+d*(x.half+10*u),...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))})),
p.dir=d,s.set(p.pick("quiet"));let sag=()=>{let[a,b]=mouth(p),[c,e]=mouth(q);return[a,b,c,e]},whole3=!0,low=[.25,.5,.75],along2=k=>{let[a,b,c,e]=sag(),len=Math.abs(c-a);return[lerp(
a,c,k),lerp(b,e,k)+hill(k)*Math.min(12*u,len*.22)]};[0,...low].forEach((k,i)=>s.line("#f2c14e",1.5*u,()=>whole3?[...along2(k),...along2([...low,1][i])]:null,[p,q])),await s.wait(700),
plate2.down();let x0=p.x,x1=q.x,meet2=Math.max(0,Math.abs(mouth(q)[0]-mouth(p)[0])/2-1.5*u);if(s.world.together.mood(p,q)>-3&&s.luck("fond")<.65){for(let i=1;i<=4;i++)s.sound("slur\
p",{x:mid,pitch:1+i*.12}),await s.carry(420,t=>{let k=(i-1+ease(t))/4*meet2;p.x=clamp3(x0+d*k,...p.range()),q.x=clamp3(x1-d*k,...q.range())}),await s.wait(240);whole3=!1,s.react("l\
augh"),s.sound("twinkle",{x:mid});for(let i=0;i<7;i++)s.bit((p.x+q.x)/2+rnd8(-10,10)*u,s.ground.y-p.high*.8,{text:"♥",color:one(["#ff5f8a","#ff9ec4"]),size:rnd8(8,14)*u*.7,delay:i*
120,ms:1300,to:[[rnd8(-12,12)*u,-rnd8(22,46)*u,0]]});await s.wait(700),await s.all([s._(p.act("tickle")),g.do(x=>x.act("tickle"))]),s.world.together.bond(q,p,3);return}let pulls=g.
do(async x=>{x.loop(x.pick("quiet"),{rate:2}),await x.wait(520)});s.sound("creak",{x:mid}),s.set(p.pick("scared")),await s.carry(520,t=>{p.x=clamp3(x0+d*meet2*1.7*ease(t),...p.range())}),
whole3=!1,await s._(pulls),s.react("ouch"),s.sound("twang",{x:mid}),s.burst((p.x+q.x)/2,s.ground.y-p.high*.5,["#ffffff","#ffe08a"],12,60,2*u);let full=g.do(x=>x.act(has11(x,"full")?
"full":"done"));await s._(p.fall(-d*160,-240)),await s._(p.act("failed")),await s._(full)}},bow:{nice:!0,for:["bruno:bow"],by:q=>(q.pack.heavy||0)>=.4&&(q.pack.heavy||0)<1,play:async(s,g,id)=>{
let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near3(p,q,1.1));p.dir=d;let show2=s.play(id,{stay:[36,86]});await at2(s,40),await s._(g.do(async x=>{await over3(x,s,to),x.dir=d,x.loop(
x.pick("quiet"))})),p.player.go(100),await show2;let high=(q.pack.body.h-(q.pack.body.over||0))*q.cell*.86;p.air=!0,p.on="",s.set(p.pick("scared"));let x0=p.x;s.sound("hop"),await s.
carry(560,t=>{p.x=lerp(x0,q.x,ease(t)),p.y=s.ground.y-high*ease(t)-18*u*hill(t)}),s.react("laugh"),p.dir=d,s.set(p.pick("party"));let[a,b]=q.range(),rides=g.do(async x=>{let e=d>0?
b:a;Math.abs(e-x.x)<120*u&&(e=e===b?a:b),s.sound("waves",{x:x.x}),await x.stride(e,x.pack.moves.run||x.pack.moves.walk),x.dir*=-1,s.sound("waves",{x:x.x}),await x.stride(clamp3((a+
b)/2,a,b),x.pack.moves.run||x.pack.moves.walk),x.loop(x.idle())},2e4),on2=!0;s.tick(t=>on2?(p.x=q.x,p.dir=q.dir,p.y=s.ground.y-high-Math.abs(Math.sin(t/130))*2*u,!0):!1),await s._(
rides),on2=!1;let side2=q.x>(a+b)/2?-1:1;await s._(hop(p,clamp3(q.x+side2*near3(p,q,1.1),...p.range()),s.ground.y,16*u,460)),p.land(s.ground,p.x),face9(p,q),await s.all([s._(p.act(
"thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(q,p,3)}},catch:{for:["moby:caught"],by:q=>has11(q,"snatch")&&has11(q,"gobble"),play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.
u,reach3=40*u,[a,b]=p.range(),d=p.x+reach3+q.half*2>b?-1:p.x-reach3-q.half*2<a?1:p.dir;p.dir=d,s.play(id);let lurks=g.do(async x=>{await over3(x,s,clamp3(p.x+d*(reach3+x.half*2.2),
...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))}),big=await landed(s,id);await s._(lurks),await s.play(p.pick("give"),{item:"minnow",dir:p.dir}),big(),await s.wait(700);let eats=g.
do(async x=>{await x.walk(clamp3(p.x+d*(reach3+x.reach*.6),...x.range()),"sneak"),x.dir=-d,await x.act("snatch",{item:"minnow"}),x.dir=d,x.item="minnow",await x.stride(d>0?x.range()[1]-
24*u:x.range()[0]+24*u,{...x.pack.moves.carry,rate:1.8}),x.item=null,await x.act("gobble",{item:"minnow"})},2e4);await s._(until2(p,()=>q.player.id===q.pack.states.snatch[0]&&q.player.
f>=14,9e3)),s.react("warn",{most:1}),await s.play(p.pick("robbed"in p.pack.states?"robbed":"scared")),await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),s.react("laugh"),await s.
_(eats)}},lash:{for:["moby:caught"],by:q=>!!q.pack.tongue,play:async(s,g,id)=>{let p=s.pet,q=g.pet,u=s.u,T=q.pack.tongue,[a,b]=p.range(),far3=34*p.cell,need=far3+60*u+q.half*2,d=p.
x+need>b?p.x-need<a&&b-p.x>p.x-a?1:-1:p.x-need<a?1:p.dir;p.dir=d,s.play(id);let lurks=g.do(async x=>{await over3(x,s,clamp3(p.x+d*(far3+96*u),...x.range()),"walk"),x.dir=-d,x.loop(
x.pick("quiet"))}),big=await landed(s,id);await s._(lurks);let goal=holds(p),from=()=>[q.x+q.dir*T.at[0]*q.cell,q.y-T.at[1]*q.cell];g.do(x=>x.loop(T.open)),await s.wait(420);let out2=0;
s.line(T.colour,3*u,()=>{if(out2<0)return null;let[x,y]=from();return[x,y,lerp(x,goal[0],out2),lerp(y,goal[1],out2)]},q),s.sound("whoosh",{x:q.x}),await s.carry(200,t=>out2=t),s.sound(
"splat",{x:goal[0],loud:.6}),await s.wait(160),s.react("notice"),s.sound("slurp",{x:q.x}),s.set(p.pick("scared"));let fish=s.prop(MINNOW,...goal,"",{of:q});d<0&&(fish.el.style.scale=
"-1 1"),await s.carry(420,t=>{out2=1-ease(t);let[x,y]=from();fish.at(lerp(x,goal[0],out2),lerp(y,goal[1],out2)+3*u)}),out2=-1,fish.away(0);let enjoys=g.do(async x=>{await x.play(can(
x,"tap-blep")?"tap-blep":x.pick("tap")),x.loop(x.pick("quiet"))});s.says(p,"…?!",1100),await s.wait(1200),big({bare:1}),s.says(p,"It was THIS big!",1700),await s._(enjoys),await s.
wait(1500);let hides=g.do(async x=>{await x.wait(300),await x.act(has11(x,"hide")?"hide":"tickle"),x.loop(x.pick("quiet"))},14e3);p.dir=-d,s.set(p.pick("quiet")),await s.wait(600),
p.dir=d,await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),await s._(hides)}},snap:{for:["cobble:snap"],by:q=>can(q,"steal-snap")&&!!q.pack.tongue,play:async(s,g,id)=>{let p=s.
pet,q=g.pet,u=s.u,T=q.pack.tongue,[a,b]=p.range(),far3=near3(p,q,1)+34*u,tail=14*u;p.x+far3+tail>b&&await s.walk(clamp3(b-far3-tail,a,b)),p.dir=1;let G2=p.pack.props.glove;s.play(id,
{stay:[57,58]});let stands4=g.do(async x=>{await over3(x,s,clamp3(p.x+far3,...x.range()),"walk"),x.dir=-1,x.loop(x.pick("quiet"))});await s._(stands4),await at2(s,57),await s.wait(
250);let[gx,gy]=spot(p,G2),glove=[gx,gy-G2.h/2*p.cell],k=0,out2=!0,tip=()=>[q.x+q.dir*T.at[0]*q.cell,q.y-T.at[1]*q.cell];g.do(x=>x.loop(T.open)),s.line(T.colour,3*u,()=>{if(!out2)return null;
let[x,y]=tip();return[x,y,lerp(x,glove[0],k),lerp(y,glove[1],k)]},[p,q]),s.sound("whoosh",{x:q.x}),await s.carry(150,t=>k=t),s.sound("splat",{x:glove[0],loud:.6});let prize=s.prop(
G2,gx,gy,"",{of:[p,q],cell:p.cell}),low=G2.h/2*p.cell;s.set(p.pick("scared")),await s.carry(230,t=>{k=1-t;let[x,y]=tip();prize.at(lerp(glove[0],x,t),lerp(glove[1],y,t)+low)}),out2=
!1;let[a1,b1]=tip(),[hx,hy]=q.pack.gloved;await s.carry(220,t=>prize.at(lerp(a1,q.x+q.dir*hx*q.cell,t),lerp(b1,q.y-hy*q.cell,t)+low)),prize.away(0);let snaps=g.do(x=>x.play("steal-\
snap",{skip:!0}),2e4);await s.wait(1e3),p.dir=1,s.set(p.pick("thinking")),await s._(snaps),s.react("laugh"),await s._(p.act("tickle"))}},wire:{for:["rollo:wire"],by:q=>!!q.pack.cuts,
play:async(s,g)=>{let p=s.pet,q=g.pet,on2=s.ground,c=p.cell,how=q.pack.cuts,[reach3,high]=how.at,arm=reach3*q.cell,gap=p.half+(how.eats?22:12)*s.u,noise=(name,loud=.7,x2=p.x)=>s.world.
sounds.effect(name,{x:x2,loud}),[d,to]=how.side?[how.side,clamp3(p.x+how.side*(gap+arm),...q.range())]:beside3(p,q,gap+arm),x=clamp3(to-d*(gap+arm),...p.range()),hx=x+d*gap,roof2=s.
world.above(x)?.y??0,end=[hx,roof2],cookie=s.prop(p.pack.thing("cookie"),x-d*13*c,on2.y,"",{of:p});s.set(p.idle()),await cookie.up(),await s.wait(400),await s.duck();let guest2,fool,
finds2=()=>{let about2=s.world.pets.filter(z=>z!==p&&z!==q&&z.key===on2.key&&!z.gone&&z.busy!=="secret"),him=about2.find(z=>z.pack.blamed)||about2.find(z=>s.guests.some(o=>o.pet===
z))||about2[0];guest2=him&&(s.guests.find(z=>z.pet===him)||s.invite(!0,him)[0]),fool=guest2?.pet,fool&&(s.crowd.delete(fool),s.apart=fool,guest2.rest=null,guest2.do(async z=>{let k=Math.
sign(z.x-x)||1;for(let i=0;i<2;i++){let apart3=s.guests.filter(o=>o!==guest2).map(o=>o.pet.x+k*(near3(o.pet,z,1)+12*s.u)),out3=clamp3(k>0?Math.max(z.x,...apart3):Math.min(z.x,...apart3),
...z.range());Math.abs(out3-z.x)>4&&await z.walk(out3),z.dir=-k,z.loop(z.pick("quiet")),await z.wait(700)}}))};finds2(),await s.wait(300);let hook=s.prop(HOOK,hx,roof2,"",{of:q}),tied3=!0,
left=3,cutAt2=null,HIDE2=[-99,-99,-99,-99],along2=(from2,to2)=>()=>{if(!end)return null;let[a,b]=end,full=Math.hypot(a-hx,b-roof2)||1,at4=cutAt2?how.eats?full-9*s.u:full*clamp3((cutAt2[1]-
roof2)/(b-roof2),0,1):full,put3=k=>clamp3(k===0?0:k===3?full:at4+(k===1?-3.5:3.5)*s.u,0,full)/full,[i,j]=[put3(from2),put3(to2)];return j>i?[lerp(hx,a,i),lerp(roof2,b,i),lerp(hx,a,
j),lerp(roof2,b,j)]:HIDE2};s.line(WIRE2,s.u,along2(0,1),q,DARK),s.line(WIRE2,s.u,along2(2,3),q,DARK);let thin=along2(1,2);s.line(WIRE2,s.u,()=>left>2?thin():end&&HIDE2,q,DARK),s.line(
DARK,2*s.u,()=>left===2?thin():end&&HIDE2,q),s.line(DARK,s.u,()=>left===1?thin():end&&HIDE2,q),await s.carry(380,t=>{end[1]=lerp(roof2,on2.y,t*t)-5*s.u,tied3&&hook.at(hx,end[1]+5*s.
u)}),noise("clink",.6,hx),await s.wait(150);let low=on2.y-11*c,top2=Math.max(roof2+34*c,on2.y-62*c),out2=roof2-4*c,up=null;p.dir=-d,s.show(x,out2),p.dir=-d,s.set("egg-wire"),s.line(
WIRE2,s.u,()=>up===!1?null:[x+d*5.5*c,up??roof2,x+d*5.5*c,p.y-18*c],p,DARK),s.react("notice",{most:2}),await s.carry(800,t=>p.y=lerp(out2,lerp(out2,low,.6),ease(t)));let crowd=()=>s.
guests.filter(z=>z!==guest2&&z!==g),comes=g.do(async z=>{await over3(z,s,clamp3(hx+d*arm,...z.range()),"walk"),z.dir=-d,z.loop(z.pick("quiet"))});await s.wait(350);let from=p.y;await s.
carry(700,t=>p.y=lerp(from,low,ease(t))),await s.wait(250);let lick=(n,got)=>{p.player.opts={...p.player.opts,lick:n,got},p.player.redraw=!0};await s.carry(260,t=>lick(8*t,!1)),cookie.
away(0),await s.carry(320,t=>lick(8*(1-t),!0)),lick(0,!1),await s._(comes);let hand=()=>[q.x+q.dir*reach3*q.cell,q.y-high*q.cell],tail=0;if(how.eats){let[a,b]=end;await s.carry(300,
t=>{let[i,j]=hand();end[0]=lerp(a,i,t),end[1]=lerp(b,j,t)}),tied3=!1,await s._(g.do(z=>{let from2=z.x,to2=clamp3(from2+d*16*s.u,...z.range());return z.over(500,t=>{z.x=lerp(from2,to2,
ease(t)),end=hand()})}))}guest2||finds2(),await s.carry(900,t=>p.y=lerp(low,top2,ease(t))),await s.wait(250);let chips=how.sparks?["#ffe168","#ffffff","#8ff0ff"]:how.burns?FIRE:[WIRE2,
"#ffffff",DARK],where=()=>how.eats?[lerp(end[0],hx,.1),end[1]-9*s.u]:[hx,hand()[1]],cuts=g.do(z=>z.play(how.play),12e3);await s._(until2(q,()=>q.player.id===how.play,2e3)),cutAt2=where(),
how.burns&&s.every(60,()=>{if(left>2&&q.player.f<how.bites[0]-14||left<1)return;let[i,j]=where();for(let k=0;k<6-left;k++)s.bit(i+rnd8(-2,2)*s.u,j+rnd8(-2,2)*s.u,{color:one(FIRE),size:(5-
left)*s.u,to:[[rnd8(-3,3)*s.u,-rnd8(9,20)*s.u,0]],ms:380})}),how.eats&&s.tick(()=>left>0&&q.player.id===how.play&&(end=hand(),!0));let hang=top2;for(let[n,f]of how.bites.entries()){
await s._(until2(q,()=>q.player.f>=f,3e3)),left=2-n;let[i,j]=where();s.bit(i+d*16*s.u,j-16*s.u,{text:left?how.word:`${how.word}!`,color:"#ffd23f",size:14,ms:620,to:[[0,-8,1],[0,-10,
1],[0,-14,0]]});for(let k=0;k<6;k++)s.bit(i,j,{color:one(chips),size:1.5*s.u,to:[[rnd8(-11,11)*s.u,rnd8(-9,9)*s.u,0]],ms:360});if(n<2&&s.react(n?"warn":"notice",{most:n?2:1,gap:250}),
!left)break;n&&(p.player.play("egg-cut",{dir:p.dir,cycles:0}),s.says(p,"!",900));let from2=hang;noise("creak",.5),hang+=(how.eats?-9:3)*c,await s.carry(how.eats?320:130,t=>p.y=lerp(
from2,hang,t)+(how.eats?0:hill(t)*2*c))}let cut=where(),[sx,sy]=cut;if(noise("twang",.9,sx),noise("whoosh",.5,sx),s.burst(sx,sy,chips,12,20*s.u,2*s.u),p.player.play("egg-cut",{dir:p.
dir,cycles:0}),up=roof2,how.eats){tail=1;let noodle=part4=>()=>{if(tail<=0)return null;let[i,j]=hand(),floor2=on2.y-1.5*s.u,turn2=i+q.dir*4*s.u;return part4?[turn2,floor2,turn2+q.dir*
34*s.u*tail,floor2]:[i,j,turn2,floor2]};s.line(WIRE2,s.u,noodle(0),q,DARK),s.line(WIRE2,s.u,noodle(1),q,DARK),s.carry(2800,t=>tail=1-.8*t)}else{let foot=on2.y-2.5*s.u,long=foot-sy,
lean2=0;s.line(WIRE2,s.u,()=>[hx,foot,hx+d*long*Math.sin(lean2),foot-long*Math.cos(lean2)],q,DARK),s.carry(520,t=>lean2=1.57*t*t+.12*Math.sin(t*9)*(1-t))}end=null;{let tip=[sx,sy];
s.line(WIRE2,s.u,()=>tip&&[hx,roof2,lerp(hx,tip[0],.55)-(tip[0]-hx)*.3,lerp(roof2,tip[1],.55)],q,DARK),s.line(WIRE2,s.u,()=>tip&&[lerp(hx,tip[0],.55)-(tip[0]-hx)*.3,lerp(roof2,tip[1],
.55),...tip],q,DARK),s.carry(520,t=>tip=[hx+(sx-hx)*(1-t)+Math.sin(t*11)*16*s.u*(1-t*.6),lerp(sy,roof2,t*t)]).then(()=>tip=null)}await s.wait(600);let y0=p.y,[mx,my]=[p.x-d*15*c,y0-
12*c],goal=fool?fool.x+Math.sign(p.x-fool.x)*(fool.half+5*s.u):p.x-d*(p.half+9*s.u),loose2=s.prop(p.pack.thing("cookie"),mx,my,"",{of:fool?[p,fool]:p});await s.carry(clamp3((on2.y-
y0)/c*6.5,160,460),t=>{p.y=lerp(y0,on2.y,t*t),up=lerp(roof2,on2.y-40*c,t),loose2.at(mx,lerp(my,on2.y-14*c,t*t))}),noise("rolling",.6,goal);let cx=mx,rolling=!0,rolls=s.carry(clamp3(
Math.abs(goal-mx)*3,420,1500),t=>{let k=1-(1-t)**2;cx=lerp(mx,goal,k),rolling=t<1,loose2.at(lerp(mx,goal,k),lerp(on2.y-14*c,on2.y,Math.min(1,t*5))-Math.abs(Math.sin(t*Math.PI*3))*(1-
t)*14*c,0,(goal-mx)/(5*c)*k)});s.land(on2,x),p.dir=-d,s.shake(4);let last=up;s.carry(260,t=>up=lerp(last,p.y-18*c,t)).then(()=>up=!1),s.react("ouch",{gap:160}),s.eyes=()=>rolling?cx:
p.x,await s.play("egg-cut-end",{skip:!0,rate:1.35}),await s._(rolls),await s._(cuts);let look2=async(at4,what)=>{s.eyes=()=>at4.x;for(let z of crowd())Math.abs(at4.x-z.pet.x)>4&&!z.
doing&&face9(z.pet,at4),await s.wait(120);s.react(what,{most:3,who:at4})};if(fool){face9(p,fool),s.set(p.pick("quiet")),s.says(p,`${fool.name}!`);let points=g.do(async z=>{face9(z,
fool),z.loop(z.pick("quiet"))});await look2(fool,"blame"),await s._(points),noise("sting",.9,fool.x),await s._(guest2.do(async z=>{face9(z,p),z.loop(z.pick("quiet")),await z.wait(700),
noise("cricket",.6,z.x),await z.wait(1e3),z.pack.blamed?await shout2(z):(s.says(z,"Me?!",1300),await z.act("scared")),z.loop(z.pick("quiet"))})),await s.wait(300)}else{let stares=[
z=>can(z,"stare")?"stare":can(z,"idle-front")?"idle-front":z.pick("quiet"),{stay:[20,76]}];face9(p,q),s.set(p.pick("quiet")),s.says(p,"?!"),await s.wait(1e3),g.do(async z=>z.loop(stares[0](
z),stares[1])),await s.wait(500),s.says(q,"It was YOU!",1700),noise("knock",.7,q.x),await s.wait(900),s.set(stares[0](p),stares[1]),await s.wait(500),noise("sting",.9);let up2=t=>p.
size=q.size=1+.35*t;s.risks.push(()=>up2(0)),await s.carry(180,t=>up2(ease(t))),await s.wait(900),noise("cricket",.6),await s.wait(1500),await s.carry(320,t=>up2(1-ease(t)))}let tells=g.
do(async z=>{z.dir=-d,how.eats&&await z.over(500,t=>tail=.2*(1-t)),await z.play(can(z,how.tell)?how.tell:z.pick("hello"),{rate:1.35}),z.loop(z.pick("quiet"))},12e3);await s.wait(700),
face9(p,q),s.set(p.pick("quiet")),guest2?.do(z=>{face9(z,q),z.loop(z.pick("quiet"))}),await look2(q,"gotcha"),s.says(p,"?!"),await s._(tells);let caught=g.do(async z=>{face9(z,p),await z.
act("scared"),z.dir=d,z.loop(z.pick("quiet"))});if(await s.wait(500),fool){s.wait(1300).then(()=>(s.eyes=()=>fool.x,s.react("laugh")));let laughs=s.wait(900).then(()=>s._(p.act("ti\
ckle")));await s._(guest2.do(async z=>{z.dir=goal<z.x?-1:1,z.loop(z.pick("quiet")),z.pack.blamed&&z.play("snap"),await z.wait(260);let[i,j]=mouth(z);await z.over(140,t=>loose2.at(lerp(
goal,i,t),lerp(on2.y,j+4*c,hill(t/2)),0,0,1-t/2)),loose2.away(0),noise("crack",.6,i),s.burst(i,j,["#dba45c","#5a3420"],8,14*s.u,1.5*s.u),await z.wait(500),await z.act("thanks")})),
await laughs}else{p.dir=-d;let{eat}=p.pack.foods.find(f=>f.id==="cookie"),far3=p.apart("cookie",eat);await s.carry(200,t=>loose2.at(lerp(goal,p.x-d*far3,t),on2.y-hill(t)*10*c)),loose2.
away(0);let got=await s._(p.grab("cookie",eat));await s.play(eat,{item:"cookie",skip:got})}await s._(caught)}}};var has12=(p,state)=>!!p.pack.states[state],soft=p=>!!p.pack.anims.tailrest&&!!p.pack.anims.listen,huff2=p=>p.act(has12(p,"snubbed")?"snubbed":"failed"),calm3=p=>p.pack.moves.sneak||
p.pack.moves.walk,says7=async(s,p,text2,ms=1900)=>{p.say(text2,null,ms),s.voice(p),await s.wait(ms)},WIRES=[["#8b62e0","#c9b2ff"],["#3fa7a0","#9be8dc"],["#e08a3c","#ffcf94"],["#d95\
88c","#ffb0cf"],["#5b8cff","#b4ccff"]],wire=(w,h,[x0,y0],[x1,y1],[base,light3])=>{let far3=Math.abs(x1-x0),sag=clamp3(far3/5,Math.min(3,far3),12),path2=t=>[lerp(x0,x1,t),lerp(y0,y1,
t)+sag*hill(t)],px=Array(w*h).fill(null),n=Math.ceil(far3+Math.abs(y1-y0))*3+2,dots4=Array.from({length:n},(_,i)=>path2(i/(n-1)).map(Math.round)),dot=(r,c)=>{for(let[x,y]of dots4)for(let v=-r;v<=
r;v++)for(let u=-r;u<=r;u++)Math.abs(u)+Math.abs(v)<=r+(r>1?1:0)&&x+u>=0&&x+u<w&&y+v>=0&&y+v<h&&(px[(y+v)*w+x+u]=c)};dot(2,"#17131f"),dot(1,base);for(let[x,y]of dots4)x>=0&&x<w&&y>
0&&y<=h&&(px[(y-1)*w+x]=light3);return{px,path:path2}},cable=(s,p,q,next,port,colours)=>{let u=s.u,all2=[port(p,q),port(q,next),port(next,q)],x=Math.min(...all2.map(a2=>a2[0]))-4*u,
y=Math.min(...all2.map(a2=>a2[1]))-4*u,[from,a,b]=all2.map(([v,w2])=>[(v-x)/u,(w2-y)/u]),w=Math.ceil(Math.max(from[0],a[0],b[0]))+4,h=Math.ceil(Math.max(from[1],a[1],b[1]))+16,mid=(k,c,d)=>[
lerp(c[0],d[0],k),lerp(c[1],d[1],k)],draw5=k=>wire(w,h,mid(ease(clamp3(k/.6,0,1)),from,a),mid(ease(clamp3((k-.5)/.5,0,1)),from,b),colours),prop=s.prop({w,h,px:draw5(0).px},x+w*u/2,
y+h*u,"",{of:[q,next]}),{path:path2}=draw5(1);return{q,next,pull:k=>prop.show(draw5(k).px),away:()=>prop.away(0),at:t=>[x+path2(t)[0]*u,y+path2(t)[1]*u]}},SPARK={w:5,h:5,px:[..."..\
y...ywy.ywwwy.ywy...y.."].map(c=>({y:"#ffd45e",w:"#ffffff"})[c]||null)},PARTS2=["You are the model.","You are the prompt. Keep it short.","You are the noise.","You just load.","You\
 are the seed. Don't change.","You are the step everybody forgets.","You are an upscaler. Grow a little.","You were red a moment ago."],DROWSY={wiring:{lead:p=>!!p.pack.pranks?.wiring&&
soft(p),several:!0,mood:1,longest:6e4,play:async(s,l)=>{let p=s.pet,u=s.u;await s.gather(l,14*u);let left=l.filter(g=>g.pet.x<p.x),right=l.filter(g=>g.pet.x>=p.x),d=left.length<=right.
length?-1:1,near6=d<0?left:right,file=[...l].sort((a,b)=>(a.pet.x-b.pet.x)*-d);if(await says7(s,p,"Stand still, please. I have to connect you.",2200),near6.length){let spots2=file.
map(g=>g.pet.x).concat(p.x);spots2.sort((a,b)=>(a-b)*-d);let[mine,...rest]=spots2;await s.all([s._(p.walk(clamp3(mine,...p.range()))),...file.map((g,i)=>g.do(async x=>(await x.walk(
clamp3(rest[i],...x.range())),x.loop(x.idle())),9e3))])}p.dir=-d,file.forEach(g=>g.do(async x=>(face(x,p),x.loop(x.idle()))));let chain2=[...file].reverse(),port=(q,to)=>[q.x+Math.
sign(to.x-q.x)*q.half*.62,q.y-Math.min(q.high*.42,17*u)],wires=[];s.set("ears");for(let[i,g]of chain2.entries()){if(!g.here)continue;let q=g.pet,next=chain2.slice(i+1).find(o=>o.here)?.
pet||p,w=cable(s,p,q,next,port,WIRES[i%WIRES.length]);s.sound("whoosh",{x:p.x,loud:.4}),await s.carry(460,w.pull),s.sound("snap",{x:q.x}),wires.push(w),s.says(p,PARTS2[i%PARTS2.length],
1250),await s.wait(chain2.length>5?700:1100)}await says7(s,p,"And I am the output. I just have to wait.",2100),s.set("idle"),s.sound("tick");let first=chain2.find(g=>g.here);first&&
await s._(first.do(x=>x.act("writing",{rate:1.6}),2600));for(let w of wires){let spark=s.prop(SPARK,...w.at(0),"",{of:[w.q,w.next]});s.sound("whirr",{x:w.q.x,loud:.5}),await s.carry(
clamp3(Math.abs(w.at(1)[0]-w.at(0)[0])*5,260,900),t=>{let[x,y]=w.at(t);spark.at(x,y+2.5*u)}),spark.away(0);let g=chain2.find(o=>o.pet===w.next);g?.here&&(g.do(async x=>(await x.act(
has12(x,"thinking")?"thinking":"done",{rate:1.7}),x.loop(x.idle())),3e3),await s.wait(620))}s.luck("works")<.6?(s.sound("tada"),s.says(p,"Four hundred and seven tries. This is the \
one.",2600),l.forEach((g,i)=>g.do(async x=>(await x.wait(500+i*160),await x.act("party")))),await s.play("proud")):(await s.play("drop"),s.set("sleep"),await s.wait(1500),l.forEach(
(g,i)=>g.do(async x=>(await x.wait(i*180),await huff2(x)))),await s.wait(1900),await s._(p.act("waking",{rate:1.3})),await says7(s,p,"Is it done? I heard nothing.",2e3)),s.sound("u\
nknot"),await s.carry(460,t=>wires.forEach(w=>w.pull(1-t)));for(let w of wires)w.away();s.world.count(p,"wired")}},pillow:{lead:p=>!!p.pack.pranks?.pillow&&soft(p),several:!0,mood:1,
longest:5e4,play:async(s,l)=>{let p=s.pet;await s.gather(l),await says7(s,p,"Is anybody else tired? There is room.",2100),s.set("tailrest");let side2=[-1,1].map(d=>l.filter(g=>(g.pet.
x-p.x)*d>0).sort((a,b)=>(a.pet.x-b.pet.x)*d)),beds=side2.flatMap((file,i)=>{let at4=p.x,was=p;return file.map(g=>(at4+=(i?1:-1)*(was.half+g.pet.half)*.86,was=g.pet,[g,at4]))});await s.
all(beds.map(([g,at4],i)=>g.do(async x=>{await x.wait(400+i*320),await x.walk(clamp3(at4,...x.range())),face(x,p),x.loop(x.pick("asleep"))},12e3))),s.set("sleep");let quiet=s.mute(
[p,...l.map(g=>g.pet)]),beat=0,asleep2=!0;s.every(720,()=>{let all2=[p,...l.map(g=>g.pet)],q=all2[beat++%all2.length];asleep2&&s.sound("snooze",{by:q,x:q.x,loud:.5,pitch:2**(((q.pack.
sounds?.tone??57)-57)/24)})}),await s.wait(4600),s.set("chew"),await s.wait(2600),s.sound("flap"),await s.all(side2.flatMap((file,i)=>file.map((g,n)=>g.do(async x=>{await x.wait(n*
210),n<2&&s.sound("boing",{x:x.x,loud:.6}),await x.fall((i?1:-1)*70,-300),await x.act("waking",{rate:1.5}),face(x,p),x.loop(x.idle())},9e3)))),asleep2=!1,quiet(),s.set("sleep"),l.forEach(
(g,i)=>g.do(async x=>(await x.wait(300+i*220),await huff2(x),x.loop(x.idle())))),await s.wait(2500),await s._(p.act("waking",{rate:1.2})),await says7(s,p,"Why is everybody up? Did \
something happen?",2300),await s.play("plump"),s.world.count(p,"pillowed")}},overhear:{lead:p=>!!p.pack.pranks?.overhear&&soft(p),mood:1,longest:5e4,play:async(s,q)=>{let p=s.pet,u=s.
u,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range();q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let away3=Math.sign(q.x-p.x)||1,d=away3>0?b-q.x>40*u||p.x-a<60*u?1:-1:q.
x-a>40*u||b-p.x<60*u?-1:1,start=clamp3(q.x+d*(p.half+q.half+6*u)*(d===away3?0:1),a,b),far3=clamp3(p.x+d*(p.half+q.half+130*u),a,b);aside(s,Math.min(p.x,far3)-p.half,Math.max(p.x,far3)+
p.half),d!==away3&&await s._(g.do(x=>x.walk(clamp3(p.x+d*(p.half+x.half+6*u),a,b)))),p.dir=d,g.do(async x=>(face(x,p),x.loop(x.idle()))),s.set("ears"),await says7(s,p,"You had soup\
.",1600),await s._(g.do(x=>x.act("scared",{rate:1.3}),4e3));let steps=g.do(async x=>{let x0=x.x||start,to=lerp(x0,far3,.55);await x.stride(to,calm3(x)),x.loop(x.pick("quiet"))},9e3);
s.set("listen"),await s.wait(700),s.says(p,"Left foot.",1100),await s.wait(1300),s.says(p,"Right foot. That is the heavy one.",1700),await s._(steps),await s.wait(700),s.set("ears"),
await says7(s,p,"Now you have stopped.",1700),await s._(g.do(async x=>(await x.stride(far3,calm3(x)),face(x,p),x.loop(x.pick("quiet"))),9e3)),await says7(s,p,"You are holding your \
breath. Don't, that is loud.",2300),await s._(g.do(x=>x.act("failed",{rate:1.3}),4e3)),await says7(s,p,"And that is your heart. It is a good one.",2200);let near6=g.do(async x=>{await x.
walk(clamp3(p.x+d*(p.half+x.half+8*u),a,b)),face(x,p),x.loop(x.pick(has12(x,"nod")?"nod":"party")),await x.wait(3600),await x.act("done")},14e3);s.set("nod");let n=0;s.every(420,()=>{
n++<14&&s.sound("drum",{loud:n%2?.7:.4})}),await s._(near6),await s.play("hearts"),s.world.count(p,"overheard")}}};var TURN=5e4,SMALL2=8e3,NEAR=24;function places2(halves,wide2,luck){let gap=halves.map((_,i)=>1.15+luck(`gap${i}`)*.9),size2=i=>halves[i]*2*gap[i],all2=halves.reduce((n,_,i)=>n+size2(
i),0),k=Math.min(1,wide2/Math.max(1,all2)),x=(wide2-all2*k)*luck("where");return halves.map((half2,i)=>{let at4=x+size2(i)*k/2;return x+=size2(i)*k,clamp3(at4,Math.min(half2,wide2/
2),Math.max(wide2-half2,wide2/2))})}var mixed=(list2,luck)=>list2.map((x,i)=>[luck(`order${i}`),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]),Room=class{constructor(together){
this.t=together,this.on=""}get w(){return this.t.world}get now(){let r=this.t.room;return r?.clock?r:null}luck(...what){return luckOf(this.now.seed,what.join(":"))}pets(rests=!1){let{
room:room2}=this.t;return room2.ids.filter(id=>!!room2.rests?.includes(id)===rests).map(id=>this.w.pets.find(p=>p.id===id&&!p.gone)).filter(Boolean)}grounds(p){let l=this.w.standing(
p).filter(s=>!s.hang),floors2=l.filter(s=>s.place==="floor");return floors2.length?floors2:l.some(s=>!s.high)?l.filter(s=>!s.high):l}stage(p){let l=this.grounds(p),size2=s2=>s2.x1-
s2.x0,most2=Math.max(...l.map(size2)),mine=this.w.pets.find(q=>!q.friend&&this.t.inRoom(q)),s=l.find(s2=>s2.key===this.on&&size2(s2)>Math.min(most2*.4,500*this.w.unit))||l.find(s2=>s2.
key===mine?.key&&size2(s2)>most2*.4)||l.find(s2=>size2(s2)===most2);return this.on=s?.key||"",s}moved(p){this.now&&!p.friend&&this.t.inRoom(p)&&this.grounds(p).some(s=>s.key===p.key)&&
(this.on=p.key)}seat(p,k){let s=this.stage(p),l=mixed(this.pets(),x=>this.luck(k,x)),n=l.indexOf(p);if(!s||n<0)return;let[a,b]=s.pad||[0,0];return s.x0+a+places2(l.map(q=>q.half),s.
x1-s.x0-a-b,x=>this.luck(k,x))[n]}bed(p){let s=this.stage(p),x=s.x1-(s.pad?.[1]||0);for(let q of this.pets(!0)){if(q===p)return Math.max(s.x0+p.half,x-p.half);x-=q.half*2.1}return p.
x}async to(p,x,how){let s=this.stage(p);s&&(p.roof&&await p.down(),p.key!==s.key&&await p.jump(s,x),p.key===s.key&&Math.abs(p.x-x)>4&&await p.walk(x,how))}think(p){let{w}=this;if(!this.
now||!this.t.inRoom(p))return!1;if(this.t.resting(p)){if(!p.friend)return!1;if(p.asleep||p.busy||p.status!=="idle"||w.still)return!0;let x2=this.bed(p);return p.key===this.on&&Math.
abs(p.x-x2)<NEAR*w.unit?p.sleep():p.go(()=>this.to(p,x2)),p.dozed=!0,!0}if(p.asleep)return p.dozed&&p.go(()=>p.back()),p.dozed=!1,!0;if(p.busy||p.status!=="idle")return!0;if(p.food)
return void p.go(()=>p.dine())||!0;if(w.still||w.calm()||this.t.hush?.open||!p.friend&&!this.playing&&(w.odds.due("fresh")||w.odds.due("egg"))&&p.secret())return!0;let t=this.now.clock(),
i=this.now.ids.indexOf(p.id),turn2=Math.floor(t/TURN),k=t-turn2*TURN>this.luck(turn2,"sets off",i)*TURN*.08?turn2:turn2-1,x=this.seat(p,k);if(x===void 0)return!0;if(p.key!==this.on||
Math.abs(p.x-x)>NEAR*w.unit)return p.go(async()=>{await this.to(p,x,this.luck(k,"runs",i)<.3?"run":void 0);let q=this.beside(p);q&&(p.dir=q.x<p.x?-1:1),p.loop(p.idle())}),!0;let n=Math.
floor((t+i*2300)/SMALL2);if(p.did===n)return!0;let late2=p.did===void 0||(t+i*2300)%SMALL2>2500;return p.did=n,late2||this.small(p,n,i),!0}get settled(){let t=this.now?.clock()||0,
part4=t%TURN/TURN,l=this.pets();return part4>.25&&part4<.85&&l.every(p=>p.key!==this.on||Math.abs(p.x-this.seat(p,Math.floor(t/TURN)))<NEAR*2*this.w.unit||p.held||p.air)}get playing(){
return this.w.pets.some(p=>this.t.inRoom(p)&&(p.scene?.shared||p.scene?.secret))}beside(p){return this.pets().filter(q=>q!==p&&q.key===p.key).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(
b.x-p.x))[0]}small(p,n,i){let r=this.luck(n,"small",i),from=l=>l[Math.floor(this.luck(n,"which",i)*l.length)],{states}=p.pack,play=(q2,id)=>q2.go(async()=>(await q2.play(id),await q2.
back()));if(r<.3)return;if(r<.7)return void play(p,from(states.moment||states.idle));let q=this.beside(p),kind2=from(["hello","meet","tickle","meet"].filter(x=>states[x]));if(!q||q.
busy||q.asleep||q.held||q.air||!kind2)return void play(p,from(states.idle));p.dir=q.x<p.x?-1:1,play(p,states[kind2][0]),q.go(async()=>{q.dir=p.x<q.x?-1:1,q.loop(q.idle()),await q.wait(
900),await q.play((q.pack.states[kind2==="tickle"?"tickle":"meet"]||q.pack.states.idle)[0]),await q.back()})}};var COLOURS=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff","#7fd46a","#6cc4ec"],rnd9=(a,b)=>a+Math.random()*(b-a),poof2=(s,p)=>{if(p.pack.costume)for(let i=0;i<12;i++)s.bit(p.x+rnd9(-1,1)*
p.half,p.y-rnd9(.1,1)*p.high,{color:one(["#ffffff","#cfc8d4","#a59fae"]),size:rnd9(4,8)*s.u,to:[[rnd9(-14,14)*s.u,rnd9(-16,-4)*s.u,0]],ms:rnd9(350,650)})},COURSE=700;function planRace(l,shared){
let out2=l.map(x=>({...x,late:0,time:COURSE/x.pace+x.fall}));if(!shared)return out2;let order2=[...out2].sort((a,b)=>a.time-b.time||a.at-b.at);return order2[0].fall&&order2[1]&&order2.
splice(0,2,order2[1],order2[0]),order2.reduce((a,b)=>{let time=Math.max(b.time,a.time*1.06);return b.fall?b.late=time-b.time:b.pace=COURSE/time,b.time=time,b}),out2}var LINED_UP=9e3,
WHOLE2=["party","heroes","race"],ALONE=["wake","revenge","huff","rub","line","tellhim","keep","sorry","steal","court","kings","dragon"],BUSY2=["held","drop","thrown","secret","mome\
nt","group","danger","play"],Guest=class{constructor(pet,lead){this.pet=pet,this.list=[],this.rest=null,pet.go(async()=>{for(pet.cast=lead;!this.over;){let fn=this.list.shift();fn?
(this.doing=!0,await fn(pet),this.doing=!1):(await pet.wait(60),await this.rest?.(pet))}await this.onlooker?.over(),await pet.back(),await pet.settle()},"group"),this.run=pet.run}get here(){
return!this.pet.dead&&this.run===this.pet.run}do(fn,most2=9e3){let t0=now(),done2=!1;return this.list.push(async p=>{await fn(p),done2=!0}),new Promise(ok2=>{let look2=()=>done2||!this.
here||now()-t0>most2?ok2():setTimeout(look2,50);look2()})}free(cut=!1){this.over=!0;let stop=()=>{let p=this.pet;!this.here||!cut&&!this.doing||p.go(async()=>{await p.back(),await p.
settle()})};cut?stop():setTimeout(stop,5e3)}},GROUP={party:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)];s.every(430,()=>{let p=one(all2);s.burst(p.x+rnd9(-60,60),p.y-p.high-rnd9(
10,90),COLOURS,14,60,s.u*2)});let kids=[-1,1].map(k=>{let at4=k<0?Math.min(...all2.map(p=>p.x-p.half)):Math.max(...all2.map(p=>p.x+p.half));return s.little({x:s.inside(at4+k*14*s.u),
watch:()=>s.pet.x})});for(let k of kids)k.rise().then(()=>k.alive&&k.set("happy"));s.every(700,()=>{let k=one(kids);k.alive&&!k.moves.length&&k.hop()}),s.each(l,p=>p.loop(p.pick("p\
arty"))),s.set(s.pet.pick("party")),await s.wait(7500);for(let p of all2)s.world.count(p,"party")},heroes:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)].sort((a,b)=>a.x-b.x),mid=s.
pet.x;for(let p of all2)p.dir=p.x>mid?-1:1;s.shade(.35);let each=all2.map(async(p,i)=>{await s.wait(i*260);let g=l.find(q=>q.pet===p),show2=async q=>{poof2(s,q),q.costume(q.pack.costume);
let long=Math.min(...q.pack.states.hero.map(id=>q.pack.total(id)/q.pack.fps(id)));await q.act("hero",long<1.6?{cycles:Math.ceil(2.6/long)}:{}),poof2(s,q),q.costume()};await(g?g.do(
show2,12e3):s._(show2(p)))});await s.all(each),s.shade(0);for(let p of all2)s.world.count(p,"heroes")},race:async(s,l)=>{let p0=s.pet,{x0,x1}=s.ground,left=p0.x-x0>x1-p0.x,d=left?-1:
1,u=s.u,all2=[p0,...l.map(g=>g.pet)].sort((a,b)=>b.high-a.high),n=all2.length,tall=s.ground.y-s.screen.y0,step=clamp3(Math.min(tall*.26,tall-all2[0].high*1.3)/n,0,8*u),runs4=q=>q.pack.
moves.run||q.pack.moves.walk,nose=new Map(all2.map(q=>[q,(q.dir=d,q.front(runs4(q).id,0))])),tail=Math.max(...all2.map(q=>q.half+nose.get(q))),from=(left?x1:x0)+d*tail,lean2=i=>d*(n-
1-i)*step*.9,goal=(left?x0:x1)-d*Math.min((x1-x0)*.3,60*u+step*n),tell2=(p,fn,most3=15e3)=>{let g=l.find(q=>q.pet===p);return g?g.do(fn,most3):s._(fn(p))},deep4=step*(n-1)+3*u,track=s.
box(x0,s.ground.y-deep4,x1-x0,deep4,"z-index:0;overflow:hidden").el.appendChild(el("div","pxm-track"));track.style.setProperty("--lane",step+"px");for(let x of[from,goal]){let e=track.
appendChild(el("div","pxm-line"));e.style.transform=`skewX(${-d*42}deg)`,e.style.left=x-x0-1.5*u+"px",e.style.width=3*u+"px"}if(await s.all(all2.map((p,i)=>tell2(p,async q=>{q.row=
i+1,q.over(700,t=>q.lane=-step*(n-1-i)*t),await q.walk(from+lean2(i)-d*nose.get(q),"run"),q.dir=d,q.loop(q.idle())}))),s.shared?.at&&await s.wait(clamp3(s.shared.at+LINED_UP-now(),
0,LINED_UP)),s.shared)for(let q of all2)q.clumsy=!1;let out2=null,bird=referee(s,()=>d*Math.max(...all2.filter(q=>q!==out2).map(q=>d*q.x)),all2),cheat=cheater(all2,s);bird&&await bird.
come(from+d*34*u,s.ground.y-all2[0].high*1.15-10*u);for(let n2 of["3","2","1"]){if(n2==="1"&&cheat){let start=q=>from+lean2(all2.indexOf(q))-d*nose.get(q);await tell2(cheat,async q=>{
let m=runs4(q);if(await q.stride(start(q)+d*80*u,{...m,rate:(m.rate||1)*2}),bird)return q.loop(q.pick("quiet"));await q.wait(700),await q.act(q.has("shout")?"shout":"failed",{rate:1.5})}),
await bird?.foul(cheat,tell2)?(out2=cheat,tell2(cheat,async q=>{let was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.walk(clamp3(from-d*q.half*2,...q.range())),q.dir=d,q.loop(sulks(
q))})):await tell2(cheat,async q=>{await q.stride(start(q),{...q.pack.moves.walk,rate:2}),q.dir=d,q.loop(q.idle())})}bird?s.says({x:bird.x,y:bird.y-12*u},n2,540):s.bit((x0+x1)/2,s.
ground.y-p0.high*1.4,{text:n2,color:"#ffd45e",size:34,to:[[0,-8,1],[0,-26,0]],ms:700}),await s.wait(600)}let first=null,last=null,behind2=0;s.shotWhile(()=>all2.filter(q=>q!==out2&&
q.player.id===runs4(q).id).length>all2.length/2);let falls=s.luck("slips")<.35?s.pickOne("who slips",all2.filter(q=>q!==out2&&q.has("slip"))):null,speed=q=>runs4(q).speed*q.pack.fps(
runs4(q).id)*(runs4(q).rate||1),field=all2.filter(q=>q!==out2),plan=planRace(field.map(q=>({pace:s.between(62,82,"pace",q)+clamp3((speed(q)-70)*.1,-5,5),fall:q===falls?q.pack.total(
"slip")/q.pack.fps("slip")/1.7:0,at:s.shared?s.shared.cast.indexOf(q.id):0})),!!s.shared),ahead=s.shared&&field[plan.reduce((a,x,i)=>x.time<plan[a].time?i:a,0)],still3=q=>!!q&&(q===
p0||!!l.find(g=>g.pet===q)?.here),most2=1e4+Math.max(...plan.map(x=>x.time))*1e3*Math.abs(goal-from)/(COURSE*u);await s.all(all2.filter(q=>q!==out2).map(p=>tell2(p,async q=>{let m=runs4(
q),{pace:fast,late:late2}=plan[field.indexOf(p)],pace2={...m,through:!0,rate:(m.rate||1)*fast/speed(q)},end=goal+lean2(all2.indexOf(q))-d*nose.get(q);if(q===falls){let from2=q.x,began=now();
await q.stride(lerp(from2,end,rnd9(.35,.65)),pace2);let ran=now()-began,way=Math.abs(q.x-from2),fell=now();await q.act("slip",{rate:1.7});let left2=Math.abs(end-q.x)*ran/Math.max(1,
way),long=Math.abs(end-from2)/(COURSE*u),more=(now()-fell)*(long-1)+late2*long*1e3;pace2.rate*=clamp3(left2/Math.max(1,left2+more),.6,2.2)}await q.stride(end,pace2);let best=first||
(still3(ahead)?ahead:q);!first&&q===best&&(s.burst(goal,q.y-q.high,COLOURS,22,80,s.u*2),first=q),last&&(behind2+=(last.half+q.half)*.85),last=q;let mine=clamp3((left?x0:x1)-d*(best.
half+behind2),...q.range()),was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.stride(mine,runs4(q)),q.dir=-d,q.loop(q===best?q.pick("party"):q.idle())},most2)));for(let q of all2)
q.clumsy=void 0;track.classList.add("pxm-gone"),await s.all([s.wait(1300),bird?.leave()]),first&&s.world.count(first,"won")},snow:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)],tell2=(p,fn)=>{
let g=l.find(q=>q.pet===p);g?g.do(fn):fn(p)};for(let i=0;i<9;i++){let p=all2[i%all2.length],q=s.pickOne("hit",all2.filter(x=>x!==p)),d=Math.sign(q.x-p.x)||1,a=[p.x+d*p.half*.7,p.y-
p.high*.55],b=[q.x+rnd9(-8,8),q.y-q.pack.body.h*q.cell*rnd9(.4,.8)];tell2(p,x=>{x.dir=d,x.loop(x.pick("kick"))}),await s.wait(260),s.bit(...a,{color:"#f3f6ff",size:5*s.u,ms:460,to:Array.
from({length:8},(_,k)=>{let t=(k+1)/8;return[(b[0]-a[0])*t,(b[1]-a[1])*t-60*hill(t)]})}),await s.wait(460),s.burst(...b,["#fff","#dbe8f4"],9,36,2*s.u),s.shot([p,q]),s.wait(260).then(
()=>s.endShot());let x0=q.x;tell2(q,x=>{x.dir=-d,x.loop(x.pick(i>5?"tickle":"scared")),x.over(160,t=>{x.x=clamp3(x0+d*5*s.u*t,...x.range())})}),await s.wait(320)}s.each(l,p=>p.loop(
p.pick("tickle"))),await s.play(s.pet.pick("tickle"))}},SCENES={...DOUBLES,...PRANKS,...PLAYS2,...PESKY,...MISCHIEF,...HOUSECALLS,...COURT,...KINGS,...DRAGON,...NESTS,...DROWSY,...GENTLE,
...BLIND,...SEDAN,...TIES,...PAIRS,newyear:{hidden:!0,whole:!0,several:!0,mood:1,longest:17e4,lead:p=>!!p.world?.newyear?.near,play:(s,l)=>s.world.newyear.show(s,l)}},KIND={anyone:()=>!0,
everybody:()=>!0,"one-that-flies":p=>!!p.pack.moves.fly,"one-that-hangs":p=>!!p.pack.hang,"a-heavy-one":p=>(p.pack.heavy||0)>0,"a-light-one":p=>!p.pack.heavy},brought=packs=>new Map(
packs.flatMap(pack3=>(pack3.scenes||[]).map(x=>{let mine=p=>p.pack.id===pack3.id,fits2=p=>!mine(p)&&(KIND[x.with]?.(p)??p.pack.id===x.with),theirs=x.starts==="them",several=x.with===
"everybody",may=(me,q)=>!me.world||(!x.only||me.world.together.tie(me.id,q.id)===x.only)&&(!x.if||pack3.ok(x.if,me,q));return[`${pack3.id}:${x.id}`,{name:x.name,often:x.often,mood:x.
mood??0,several,lead:theirs?fits2:mine,with:(q,lead)=>theirs?mine(q)&&may(q,lead):fits2(q)&&may(lead,q),play:async(s,who)=>{let them=several?who:s.invite(!0,who)[0];them&&await(theirs?
x.play(s,them,s.pet):x.play(s,void 0,them))}}]}))),MOODS2={party:1,heroes:1,snow:1,campfire:2,tower:1,lullaby:1,chase:-2,wake:-2,fish:-2,squatter:-1},MEMORY={...Object.fromEntries(
["campfire","lullaby","bath","sit","yawn","morning","story","housecall","photo","nap"].map(id=>[id,"cosy"])),...Object.fromEntries(["band","listen","carol"].map(id=>[id,"music"])),
...Object.fromEntries(["ride","fountain","setfree","spell"].map(id=>[id,"help"])),share:"share",...Object.fromEntries(["sauna","siesta","cycle","contest"].map(id=>[id,"cosy"])),repairs:"\
help",hotel:"cosy",staff:"cosy",bed:"cosy",fish:"rob",tongue:"rob"},TEMPER=.1,TEMPER_SORRY=.35,LONGEST=75e3,NEAR2=380,TRY2=.4,pickBy=(l,weight,luck=Math.random())=>{let n=luck*l.reduce(
(sum2,x)=>sum2+weight(x),0);return l.find(x=>(n-=weight(x))<0)??l[0]},Together=class{book=new Map;kept=new Map;constructor(world){this.world=world,newDay(world.save,this.today),this.
dangers=new Set,this.ice=new Ice(world),this.brought=brought(world.packs),this.score=new Map,this.spots=new WeakMap,this.shared=new Room(this)}know(){this.brought=brought(this.world.
packs)}scene(id){return SCENES[id]||this.brought.get(id)}nameOf(id){return this.brought.get(id)?.name}others(lead,asked=!1){let w=this.world,x=this.sharing(lead);return(x?x.cast.map(
id=>w.pets.find(p=>p.id===id)).filter(Boolean):w.pets).filter(p=>p!==lead&&this.inRoom(p)===this.inRoom(lead)&&!this.resting(p)&&!p.held&&!p.air&&!p.silent&&p.status==="idle"&&w.standing(
p).some(s=>s.key===lead.key)&&(asked?!["held","drop","thrown"].includes(p.busy):!BUSY2.includes(p.busy)&&!p.asleep&&p.key===lead.key))}inRoom(p){return!!this.room?.ids.includes(p.id)}resting(p){
return this.inRoom(p)&&!!this.room.rests?.includes(p.id)}sharing(p){let x=p.shared;return x&&(p.scene?.shared===x||now()<x.until)?x:null}async perform(id,cast2,luck){let mine=this.
next={},at4=now();for(let i=0;i<50&&this.next===mine;i++){let l=cast2.map(id2=>this.world.pets.find(p=>p.id===id2)),[lead]=l;if(l.includes(void 0)||this.world.still||!(GROUP[id]||this.
scene(id)))return!1;let late2=this.shared.now&&now()-at4>6e3,up=this.shared.now?this.call(l):0;if(!lead.held&&!lead.air&&!lead.silent&&up<(late2?2:1)){lead.shared={cast:cast2,luck,
at:at4,until:now()+15e3};let n=this.others(lead,!0).length;if((n===l.length-1||late2&&n)&&this.ready(id,lead,!0))return this.begin(id,lead,!0),!0;lead.shared=null}await new Promise(
ok2=>setTimeout(ok2,200))}return!1}call(l){let s=this.shared.stage(l[0]);if(!s)return 0;for(let p of l)p.key!==s.key&&!p.held&&!p.air&&!p.silent&&!((this.called.get(p)||0)>now())&&
(this.called.set(p,now()+4e3),p.go(async()=>{await this.shared.to(p,clamp3(p.x,s.x0+p.half,s.x1-p.half),"run"),p.loop(p.idle())}));return l[0].key!==s.key?2:+l.some(p=>p.key!==s.key||
p.air)}propose(){let all2=this.shared.pets().filter(p=>!p.held&&!p.air&&!p.silent&&p.status==="idle"),leads=all2.filter(p=>p.id!==this.led).sort(()=>Math.random()-.5);if(all2.length<
2)return null;for(let lead of leads){let l=[...this.wishes(lead),...this.choices.map(id=>[id,2])].filter(([id,k])=>k>0&&!ALONE.includes(id)&&!this.had.includes(id)&&this.ready(id,lead,
!0)),n=all2.length,weigh=([id,k])=>WHOLE2.includes(id)||this.scene(id)?.whole||this.scene(id)?.several?6+n*3:Math.min(k,9),got=l.length&&pickBy(l,weigh);if(got)return[got[0],lead]}
return null}remember(id,lead){this.led=lead,this.had=[...this.had.filter(x=>x!==id),id].slice(-8)}had=[];called=new WeakMap;get choices(){let s=this.world.settings;return Object.keys(
GROUP).filter(k=>k!=="snow"||s.season&&isWinter(new Date))}scenes(ids=this.world.pets.map(p=>p.id)){return ids.length<2?[]:[...this.choices,...Object.keys(SCENES),...this.brought.keys(),
"steal"].filter(id=>GROUP[id]||!SCENES[id]?.hidden&&this.possible(id,ids))}tie(a,b){let n=bondOf(this.world.save,pair2(a,b));return n>=5?"friends":n<=-5?"rivals":""}mood(p,q){return this.
inRoom(p)&&this.inRoom(q)?BORN[pair2(p.pack.id,q.pack.id)]??0:bondOf(this.world.save,pair2(p.id,q.id))}bond(p,q,n,{kind:kind2=n>0?"help":"trick",temper=!1,small=!1}={}){if(!n||p===
q||p.friend||q.friend)return;let w=this.world;if(happen(w.save,pair2(p.id,q.id),n,{kind:small?"":kind2,who:p.id,today:this.today,here:w.pets.map(x=>x.id),temper:temper&&Math.random()<
(p.pack.sorry?TEMPER_SORRY:TEMPER),small,sorry:!!p.pack.sorry})==="friends")for(let x of[p,q])w.count(x,"friend");w.store()}get today(){return dayOf(new Date)}feud(p,q){return feudOf(
this.world.save,pair2(p.id,q.id))}owes(p,q){return p.pack.sorry?tryAt(this.world.save,p.id,q.id,this.today):0}owing(p){return this.others(p).some(q=>this.owes(p,q))}sorry(p,q){if(p.
friend||q.friend)return!1;let ok2=tried(this.world.save,p.id,q.id,this.today);return this.world.store(),ok2}tired(p,q){return!!this.feud(p,q)&&cooled(this.world.save,pair2(p.id,q.id),
this.today)}settle(p,q){p.friend||q.friend||(makeUp(this.world.save,pair2(p.id,q.id),"over",p.id,this.today),this.world.store())}best(p){return bestOf(this.world.save,p.id)}after(id,lead,pets){
let n=this.scene(id)?.mood??MOODS2[id]??0;for(let q of pets)this.bond(lead,q,n,{kind:MEMORY[id]||(n>0?"play":"trick"),temper:n<-1}),n<0&&this.tricked(lead);for(let q of[lead,...pets])
this.world.wishes?.saw(q,`scene:${id}`)}tricked(p){this.score.set(p.id,(this.score.get(p.id)||0)+1),this.last=p.id}culprit(){let l=this.world.pets,worst=p=>(this.score.get(p.id)?1e3+
(p.id===this.last?1e3:0):0)+(p.pack.pranks?.chase?100:0)+l.length-l.indexOf(p);return l.reduce((a,b)=>worst(b)>worst(a)?b:a,l[0])}even(q){this.score.delete(q.id)}any(lead){newDay(this.
world.save,this.today)&&this.world.store();let{odds}=this.world,sorry=this.world.pets.find(p=>p.pack.sorry&&(p===lead||!p.busy&&!p.asleep&&!p.held&&!p.air)&&this.ready("sorry",p)&&
this.owing(p));sorry&&(lead=sorry);let l=this.others(lead);if(!l.length||odds.lead===lead.id&&!sorry||this.inRoom(lead)&&!this.room.host)return!1;let can2=id2=>this.ready(id2,lead),
wish=this.wishes(lead).filter(([id2,k])=>k>0&&can2(id2));wish.push(["",5],...this.choices.filter(id2=>!WHOLE2.includes(id2)||can2(id2)).map(id2=>[id2,2]));let[id]=sorry?["sorry"]:pickBy(
odds.fresh("scene:",wish,x=>x[0]),x=>x[1]);return id?this.play(id,lead):this.world.meet(),this.world.pets.some(p=>p.busy&&(p===lead||!id&&l.includes(p)))?(odds.lead=lead.id,odds.took(
"scene","scene:"+id),!0):!1}wishes(lead){let l=this.others(lead),close=l.some(q=>this.mood(lead,q)>=5),sour=l.some(q=>this.mood(lead,q)<=-5),tired=l.some(q=>this.tired(lead,q)),fed=l.
some(q=>q===this.culprit()&&(this.score.get(q.id)||0)>=2);return[...Object.entries(lead.pack.pranks||{}).map(([id,k])=>[id,id==="wake"?0:k*4]),["revenge",fed?30:0],["share",close?8:
2],["sit",close?6:0],["huff",sour?4:0],["rub",tired?60:0],...["line","tellhim"].map(id=>[id,sour?7:0]),...["shake","finish"].map(id=>[id,close?9:0]),["keep",absent(lead).length?6:0],
["standup",lead.pack.sorry?3:0],...Object.keys(PAIRS).map(id=>[id,16]),...["hide","goal","copy","band","photo","yawn"].map(id=>[id,3]),...["behind","shove"].map(id=>[id,sour?6:2]),
["ice",3],["court",8],["kings",12],["dragon",5],["carol",isChristmas(new Date)&&this.world.settings.season?9:0],...[...this.brought].map(([id,x])=>[id,x.lead(lead)?x.often*2:0])]}rouse(lead){
return!lead.pack.pranks?.wake||this.world.odds.t<(this.roused||0)||!this.ready("wake",lead)?!1:(this.roused=this.world.odds.t+WAKE.minutes*60*this.world.odds.busy,Math.random()<WAKE.
chance&&this.play("wake",lead),lead.busy==="group")}ready(id,lead,asked=!1){if(id==="steal")return this.world.family.length>1;let make2=this.scene(id);return(make2?.whole||WHOLE2.includes(
id))&&!asked&&this.world.pets.some(p=>p.air||BUSY2.includes(p.busy))?!1:make2?(lead?[lead]:this.world.pets).some(p=>!p.held&&make2.lead(p)&&this.partners(id,p,asked).length>(make2.
few||2)-2):!!GROUP[id]&&!!lead&&this.others(lead,asked).length>0}possible(id,ids){if(id==="steal")return ids.length>1;let make2=this.scene(id);if(make2.few)return this.world.pets.filter(
p=>ids.includes(p.id)&&make2.lead(p)).length>=make2.few;let l=this.world.packs.filter(p=>ids.includes(p.id)).map(pack3=>({pack:pack3}));return l.length>=(make2.needs||2)&&l.some(p=>make2.
lead(p)&&l.some(q=>q!==p&&(!make2.with||make2.with(q,p))))}partners(id,lead,asked){let make2=this.scene(id),picked=make2.pick?.(lead);if(picked)return picked.filter(p=>!p.held&&!p.
air&&p.status==="idle");let l=(make2.sleepers&&!asked?this.asleep(lead):this.others(lead,asked)).filter(p=>(!make2.with||make2.with(p,lead))&&(asked||!make2.only||this.tie(lead.id,
p.id)===make2.only)&&(asked||!make2.not||this.tie(lead.id,p.id)!==make2.not));if(l.length+1<(make2.needs||2)&&this.others(lead,asked).length+1<make2.needs)return[];let first=make2.
first&&l.filter(p=>make2.first(p,lead));return first?.length?first:l}asleep(lead){return this.world.pets.filter(p=>p!==lead&&p.asleep&&!p.roof&&!p.held&&p.key===lead.key)}play(id,lead,asked=!1,who=null){
if(lead&&this.inRoom(lead)){if(!asked&&!this.room.host||this.resting(lead))return;id!=="steal"&&this.ready(id,lead,asked)&&this.room.start(id,lead,[lead,...this.others(lead,asked)]);
return}this.begin(id,lead,asked,who)}begin(id,lead,asked=!1,who=null){if(id==="steal")return this.steal(lead,asked);if(this.scene(id))return lead?this.dare(id,lead,asked,who):this.
prank(id,null,asked,who);!GROUP[id]||this.world.still||!lead||lead.go(async()=>{await lead.down(),lead.cast=lead;let s=lead.scene=new Scene(lead);s.asked=asked,s.name=id;let l=WHOLE2.
includes(id)?await this.everybody(s):s.invite(asked);l.length&&(await s.gather(l),await s._(Promise.race([GROUP[id](s,l),s.wait(LONGEST)])),this.after(id,lead,l.map(g=>g.pet)),lead.
scene.close(),await lead.settle())},"group")}start(id,lead){this.play(id,GROUP[id]||this.scene(id)&&this.ready(id,lead,!0)?lead:null,!0)}prank(id,lead,asked=!1,who=null){lead||=one(
this.world.pets.filter(p=>this.ready(id,p,asked))),lead&&!this.inRoom(lead)&&this.dare(id,lead,asked,who)}dare(id,lead,asked,who){this.world.still||!this.ready(id,lead,asked)||lead.
go(async()=>{await lead.down(),lead.cast=lead,await this.act(id,lead.scene=new Scene(lead),asked,who),lead.scene?.close(),await lead.settle()},"group")}async act(id,s,asked,wanted2){
let make2=this.scene(id);s.asked=asked,s.name=id,make2.whole&&(asked=!0,await this.land(s));let l=this.partners(id,s.pet,asked);if(!l.length)return;let n=make2.mood??MOODS2[id]??0,
who=make2.several?s.invite(asked):l.includes(wanted2)?wanted2:pickBy(l,q=>Math.max(1,6+Math.sign(n)*this.mood(s.pet,q)),s.luck("partner"));await s._(Promise.race([make2.play(s,who),
s.wait(make2.longest??LONGEST)])),this.after(id,s.pet,make2.several?who.map(g=>g.pet).filter(q=>!make2.with||make2.with(q,s.pet)):[who])}async land(s){this.hush=s;let up=p=>p!==s.pet&&
(p.air||["held","drop","thrown"].includes(p.busy));for(let i=0;i<30&&this.world.pets.some(up);i++)await s.wait(100)}async everybody(s){return await this.land(s),s.invite(!0)}guests(lead,asked,only2){
return this.others(lead,asked).filter(p=>!only2||p===only2).map(p=>new Guest(p,lead))}stage(lead,wide2){let here=lead.ground,size2=s=>s.x1-s.x0;if(size2(here)>=wide2*.9)return here;
let l=this.world.reach(lead).filter(s=>!s.hang&&!s.high&&size2(s)>size2(here));return l.filter(s=>size2(s)>=wide2*.9).sort((a,b)=>Math.abs(a.y-here.y)-Math.abs(b.y-here.y))[0]||l.sort(
(a,b)=>size2(b)-size2(a))[0]||here}async gather(stage2,guests,free=0,edge3=0){let lead=stage2.pet,all2=[lead,...guests.map(g=>g.pet)].sort((a,b)=>a.x-b.x),wide2=all2.reduce((n,p)=>n+
p.half*2.7,free+Math.abs(edge3)),s=this.stage(lead,wide2),full=stage2.central&&wide2>(s.x1-s.x0)*.55,rim=full?14*this.world.unit:0,k=Math.min(1,(s.x1-s.x0-rim*2)/wide2),x=full?(s.x0+
s.x1-wide2*k)/2:clamp3(lead.x-wide2*k/2,s.x0,Math.max(s.x0,s.x1-wide2*k));edge3<0&&(x-=edge3*k);let spots2=new Map;for(let p of all2)spots2.set(p,x+p.half*1.35*k),x+=(p.half*2.7+(p===
lead?free:0))*k;let mid=(s.x0+s.x1)/2,go=async p=>{let to=spots2.get(p);p!==lead&&(p.looks=()=>stage2.open?{x:lead.x,y:lead.y-lead.high*.5}:null,await p.wait(60+Math.random()*(160+
420*temperOf(p).wakes)),p.looks=null),p.key!==s.key?await p.jump(s,to):await p.walk(to,"run"),p.dir=p===lead?to>mid?-1:1:to>spots2.get(lead)?-1:1,p.loop(p.idle())};await stage2.all(
[go(lead),...guests.map(g=>g.do(go))])}onStage(p,stage2){let w=this.world;w.still||this.others(p).filter(q=>Math.abs(q.x-p.x)<NEAR2*w.unit+p.half+q.half).forEach(q=>{let{wakes,nosy}=temperOf(
q);setTimeout(()=>{if(!stage2.open)return;if(Math.abs(q.x-p.x)<this.beside(q,p)-4||Math.random()<.3+nosy*.7)return this.watch(q,p,stage2);if(q.busy)return;let till=now()+1500+Math.
random()*3e3,looks2=()=>stage2.open&&now()<till?{x:p.x,y:p.y-p.high*.5}:null;q.looks=looks2},300+Math.random()*(700+wakes*1600))})}welcome(p){let w=this.world,q=!w.still&&w.settings.
wander!=="none"&&friendNear(p,x=>!x.busy&&!x.asleep&&x.status==="idle");return!q||p.busy||!this.ready("door",q)?!1:(this.play("door",q,!1,p),!0)}gape(p){let w=this.world;if(!w.still)
for(let q of w.pets)q===p||q.busy||q.asleep||q.held||q.air||q.silent||q.roof||q.status!=="idle"||Math.abs(q.x-p.x)>NEAR2*w.unit+p.half+q.half||q.go(async()=>{q.loop(q.pick("quiet")),
q.looks=()=>({x:p.x,y:p.y-p.high*.5}),await q.wait(200+Math.random()*(300+700*temperOf(q).wakes)),q.dir=p.x<q.x?-1:1,await q.wait(200+Math.random()*400),await q.act(this.mood(q,p)<=
-5||Math.random()<.4?"tickle":"scared")},"watch")}show(q){return shows(this.world.pets).find(s=>s.pet.key===q.key&&!s.pet.gone)}inMiddle(q){let s=this.show(q);if(!s||s.passes||showOf(
q))return;let pets=this.world.pets,[x0,x1]=q.range(),[a,b]=middle(s,pets),out2=outside(q,[a,b],[x0,x1]);if(out2===void 0)return;let d=out2<(a+b)/2?-1:1,free=x=>pets.every(o=>o===q||
o.gone||o.key!==q.key||showOf(o)&&o!==s.apart||Math.abs(o.bound-x)>(o.half+q.half)*.9);for(let x=out2;x>=x0&&x<=x1;x+=d*8*this.world.unit)if(free(x))return x;return out2}patience(q,x){
let[a,b]=[q.x,x].sort((m,n)=>m-n);return b-a>q.half*4&&this.world.pets.some(o=>o!==q&&!o.gone&&o.key===q.key&&!showOf(o)&&o.x>a&&o.x<b)?5e3:this.passing(q)?2e3:0}passing(q){let s=this.
show(q),t=now(),any2=!1;for(let p of s?this.world.pets.filter(p2=>showOf(p2)===s):[]){let was=this.spots.get(p);!was||t-was.t>400?this.spots.set(p,{x:p.x,t,moves:!0}):t-was.t>90&&this.
spots.set(p,{x:p.x,t,moves:Math.abs(p.x-was.x)>2*this.world.unit}),any2||=!!p.way||this.spots.get(p).moves}return any2}beside(q,p){return p.pack.W/2*p.cell*.9+q.half}seat(q,p){let room2=this.
beside(q,p),[a,b]=q.range(),side2=q.x<p.x?-1:1,free=x=>this.world.pets.every(o=>o===q||o===p||o.gone||o.key!==q.key||Math.abs(o.bound-x)>(showOf(o)?wide(o)+q.half:(o.half+q.half)*.85));
return Math.abs(q.x-p.x)>=room2-4&&free(q.x)?q.x:[side2,-side2].flatMap(k=>Array.from({length:12},(_,i)=>p.x+k*(room2+i*24*this.world.unit))).filter(x=>x>=a&&x<=b).find(free)??q.x}attend(q){
let s=this.show(q);if(!s||s.pet.busy!=="group"||s.missed?.has(q)||this.hush?.open||this.world.still||this.world.calm())return!1;let o=new Onlooker(q,s);return q.go(async()=>{await o.
notice(this.inMiddle(q)!==void 0);let till=now()+1e3*(8+22*o.temper.nosy)*(.7+Math.random()*.6);for(;s.open&&now()<till;)await q.wait(100),await o.live();(s.missed||=new Set).add(q),
await o.over(),await q.back()},"watch"),!0}watch(q,p,stage2){if(!stage2.open||!this.others(p).includes(q))return;let like=p.pack.crowd?.[stage2.secret?.id],mood=this.mood(q,p),o=new Onlooker(
q,stage2,{eyes:()=>p.gone?q.x:p.x,like});q.go(async()=>{let inside2=Math.abs(q.x-p.x)<this.beside(q,p)-4;if(await o.notice(inside2),inside2){let to=this.seat(q,p);Math.abs(to-q.x)>
4&&await o.walk(to)}else o.stand();let mine=q.reaction("secret",p,stage2.secret?.id);mine&&(q.looks=null,await q.respond(mine,p),o.look());let till=now()+1e3*(6+16*o.temper.nosy)*(.7+
Math.random()*.6),next=now()+1500+Math.random()*1500;for(;stage2.open&&now()<till;)await q.wait(100),await o.live(),!(now()<next||like==="dance")&&(next=now()+3500+Math.random()*3e3,
!(!o.minds||!stage2.open)&&(await q.act(like==="laugh"?"tickle":like==="scared"?"scared":"meet"),o.stand()));let all2=!stage2.open;if(await o.over(),!all2)return q.back();!p.gone&&
Math.abs(p.x-q.x)>8&&(q.dir=p.x<q.x?-1:1),!p.gone&&mood<=-5?await q.act(q.pack.states.snubbed?"snubbed":"failed"):o.minds&&await q.act(like==="scared"?one(["scared","waking"]):like===
"laugh"?"tickle":one(["done","tickle","thanks"])),mood>-5&&Math.random()<.3&&this.bond(q,p,1,{small:!0});let own3=q.pack.copies?.[`${p.pack.id}:${stage2.secret?.id}`];own3&&Math.random()<
TRY2&&await q.play(own3),await q.back()},"watch")}turns(p,egg,asked=!1){if(egg.on||egg.byHand||this.world.still||p.roof)return[];let drawn6=egg.like||!egg.play||typeof egg.play=="s\
tring",l=this.others(p,asked);return(egg.stolen?l.filter(q=>KIND[egg.stolen.by]?.(q)??q.pack.id===egg.stolen.by).map(q=>({id:"own",egg,by:q,often:egg.stolen.often})):[]).concat(Object.
entries(TWISTS).flatMap(([id,t])=>(t.for?t.for.includes(`${p.pack.id}:${egg.id}`):drawn6)?l.filter(q=>!t.by||t.by(q)).map(q=>({id,egg,by:q,often:t.for?1:.1})):[]))}showing(p){return this.
world.pets.some(q=>q!==p&&q.busy==="secret"&&q.key===p.key&&Math.abs(q.x-p.x)<NEAR2*1.5*this.world.unit+p.half+q.half)}turn(p,eggs){let{odds}=this.world;if(!odds.due("steal"))return null;
let l=eggs.flatMap(egg=>this.turns(p,egg)),others2=l.filter(x2=>x2.by.id!==this.thief),x=this.whose(p,others2.length?others2:l);return x?(this.thief=x.by.id,odds.took("steal"),x):null}chance(p,egg){
let l=this.turns(p,egg);return l.length&&Math.random()<=TRY2*Math.max(...l.map(x=>x.often))?this.whose(p,l):null}whose(p,l){return l.length&&pickBy(l,x=>x.often*(2-Math.sign(this.mood(
p,x.by))))}async twist(stage2,{id,egg,by}){let p=stage2.pet,how=id==="own"?egg.stolen:TWISTS[id],[g]=stage2.invite(!0,by);if(!g)return!1;p.cast=p,stage2.thief=by;let[a,b]=p.range(),
others2=this.world.pets.filter(q=>q!==p&&q!==by&&!q.gone&&q.on===p.key),wide2=Math.min(p.half+by.half*2+34*this.world.unit,(b-a-others2.reduce((n,q)=>n+q.half*2,0))/2);wide2>p.half&&
aside(stage2,p.x-wide2,p.x+wide2),id==="own"&&stage2.enter(by);let own3=[egg.like||egg.play||egg.id,egg.id];return stage2.shotWhile(()=>!by.gone&&Math.abs(by.x-p.x)<(p.half+by.half)*
1.3&&(own3.includes(p.player.id)||own3.includes(by.player.id)),[p,by]),await stage2._(Promise.race([how.play(stage2,g,egg.like||egg.play||egg.id),stage2.wait(LONGEST)])),this.world.
count(by,"stage"),how.nice||(this.bond(by,p,-1,{kind:"stage",temper:!0}),this.tricked(by)),!0}steal(star,asked=!0){let l=this.world.pets.filter(p=>(!star||p===star)&&!p.held).flatMap(
p=>p.pack.secrets.filter(egg=>!p.muted(egg.id)&&p.dressed(egg)).flatMap(egg=>this.turns(p,egg,asked).map(x2=>({...x2,star:p}))));if(!l.length)return;let kinds=[...new Set(l.map(x2=>x2.
id))],kind2=one(kinds.filter(k=>k!==this.stole))||kinds[0],x=one(l.filter(y=>y.id===kind2));this.stole=kind2,x.star.secret(x.egg.id,x)}danger({from,surface,x,half:half2,luck=.35}){
let h={from,surface,at:x,half:half2,luck,x:x(),v:0,dir:0,on:!0,t:now(),seen:new Set};return this.dangers.add(h),()=>{h.on=!1,this.dangers.delete(h)}}step(t){let w=this.world;this.ice.
step(t);for(let h of this.dangers){let x=h.at(),dt=(t-h.t)/1e3;if(!(!Number.isFinite(x)||dt<=0)&&(h.v=h.v*.7+.3*(x-h.x)/dt,h.x=x,h.t=t,!(Math.abs(h.v)<30))){h.dir=Math.sign(h.v);for(let l of w.
littles)!l.lift&&!l.leaving&&!h.seen.has(l)&&Math.abs(l.x-x)<h.half*1.6&&!l.scene&&(h.seen.add(l),l.hop(h.half*2.2));for(let q of w.things.set)q.surface===h.surface&&!h.seen.has(q)&&
Math.abs(q.x-x)<h.half&&(h.seen.add(q),w.things.kick(q,h.dir*rnd9(120,420),rnd9(380,620)));for(let p of w.pets){let far3=(p.x-x)*h.dir-h.half-p.half;p===h.from||h.seen.has(p)||p.key!==
h.surface||p.roof||p.held||p.air||p.silent||far3<-h.half||["held","drop","thrown","secret","group"].includes(p.busy)||(h.seen.add(p),p.go(async()=>{await this.dodge(p,h),await p.back()},
"danger"))}}}}async dodge(p,h){let u=this.world.unit,P=p.pack,far3=()=>(p.x-h.x)*h.dir-h.half-p.half*.8,close=()=>!h.on||far3()<Math.max(6*u,Math.abs(h.v)*.12);p.hush();let soon=Math.
max(0,far3())/Math.max(60,Math.abs(h.v));p.loop(p.pick("quiet")),p.looks=()=>h.on?{x:h.x,y:p.y-h.half}:null,await p.wait(1e3*Math.min(soon*.3,rnd9(.1,.2+temperOf(p).wakes))),p.dir=
-h.dir,(soon<.8||!brave(p))&&p.loop(p.pick("scared"));let nerve=rnd9(50,130)*u;if(await p.every(()=>!h.on||far3()<nerve),h.on){let m=P.moves.flee||P.moves.run||P.moves.walk,end=()=>p.
range()[h.dir>0?1:0];Math.abs(end()-p.x)>12&&(p.dir=h.dir,p.loop(m.id,{rate:m.rate}),await p.each(n=>{let left=end()-p.x;return p.x+=Math.sign(left)*Math.min(Math.abs(left),m.speed*
p.cell*Math.min(n,4)),close()||Math.abs(end()-p.x)<1}),close()||(p.dir=-h.dir,p.loop(p.pick("scared")))),await p.every(close)}if(h.on){if(Math.random()<h.luck){await this.bowl(p,h.
dir);return}await this.over(p,h),p.dir=h.dir,await p.act("meet")}}async over(p,h){let u=this.world.unit,y=p.y,ms=clamp3((h.half+p.half)*2/Math.max(120,Math.abs(h.v))*1e3+200,520,1300),
high=h.half*2+16*u,key=p.key;p.air=!0,p.on="",p.loop(p.flies?p.pack.moves.fly.id:p.pick("air")),await p.over(ms,t=>{p.y=y-high*Math.min(1,hill(t)*1.25)}),p.land(this.world.surface(
key)||p.fallback(),p.x),await p.touch()}async bowl(p,dir){let u=this.world.unit,x0=p.x,flat2=p.pack.states.flat&&Math.random()<.5;p.dir=-dir,flat2||p.over(520,t=>{p.x=clamp3(x0+dir*
34*u*ease(t),...p.range())}),await p.act(flat2?"flat":p.pack.states.faint?"faint":"failed"),this.world.count(p,"bowled"),!(flat2||!p.pack.states.faint)&&(await p.wait(rnd9(700,1800)),
await p.act("revive"))}fiddle(p,t){if(!t.live||t.by)return;let w=this.world,owner=t.pet,free=q=>!q.dead&&!BUSY2.includes(q.busy)&&!q.asleep&&!q.held&&!q.air&&!q.roof&&q.status==="i\
dle"&&q.key===t.surface;p.go(async()=>{let s=w.surface(t.surface);await p.down(),s&&p.key!==s.key&&await p.jump(s);let side2=p.x<t.x?-1:1;if(await p.walk(t.x+side2*(p.half+4*w.unit)),
!(!t.live||t.by))if(p.dir=t.x>p.x?1:-1,Math.random()<(p.pack.steals??.3))await this.grab(p,t,owner,free);else{let to=free(owner)&&owner!==p&&Math.sign(owner.x-t.x)||p.dir;if(to!==p.
dir&&(await p.walk(t.x-to*(p.half+4*w.unit)),p.dir=to),!t.live)return;let kick=p.act("kick",{rate:1.4});await p.wait(220);let far3=owner!==p&&owner.key===t.surface?Math.abs(owner.x-
t.x):rnd9(80,200);w.things.kick(t,to*clamp3(far3*1.5,120,620),rnd9(380,520)),await kick,owner!==p&&free(owner)&&t.live&&owner.use(t)}})}async grab(p,t,owner,free){this.bond(p,owner,
-1,{kind:"rob",temper:!0});let w=this.world,item=borrow(p.pack,t.pet.pack,t.thing.id,t.dress);if(item){let side2=p.x<t.x?-1:1,[l,r]=p.range(),far3=p.apart(t.pet.pack===p.pack?t.thing.
id:"gift"),there=k2=>t.x+k2*far3,fits2=k2=>there(k2)>=l&&there(k2)<=r,same2=k2=>(p.pack.turn==="flip"&&-k2!==p.pack.faces)==!!t.flip,k=[-1,1].sort((a2,b2)=>fits2(b2)-fits2(a2)||same2(
b2)-same2(a2)||(b2===side2)-(a2===side2))[0];if(await p.walk(there(k)),!t.live||t.by)return;p.dir=-k}let[a,b]=p.range(),to=p.x-a>b-p.x?a:b,chased=owner!==p&&free(owner);t.by=p,w.things.
set.delete(t),w.things.set.add(t),p.hush(),item&&(t.drawn=item,await p.act("take",{item,rate:1.5}),p.item=item);let caught=!1;chased&&owner.go(async()=>{owner.dir=Math.sign(p.x-owner.
x)||1,await owner.act("scared",{rate:1.5});let m2=owner.pack.moves.run||owner.pack.moves.walk;owner.loop(m2.id,{rate:(m2.rate||1)*1.25}),await owner.each(n=>{let d=p.x-owner.x,gap=(owner.
half+p.half)*.9;return owner.dir=Math.sign(d)||1,Math.abs(d)<=gap+1||t.by!==p?!0:(owner.x=clamp3(owner.x+owner.dir*Math.min(Math.abs(d)-gap,m2.speed*owner.cell*1.25*Math.min(n,4)),
...owner.range()),owner.x===owner.range()[owner.dir>0?1:0])}),caught=!0,await owner.wait(500),t.live&&owner.use(t)});let{sneak:sneak2,run:run2,walk,carry:carry2}=p.pack.moves,m=item?
carry2:sneak2||walk;await p.stride(to,chased?item?{...carry2,rate:2}:run2||m:m),item&&p.loop(carry2.id,{item,rate:.01});for(let i=0;chased&&i<40&&!caught;i++)await p.wait(100);item&&
!caught&&await p.act("give",{item,rate:1.3}),this.put(t,item&&!caught),await p.act(caught?"scared":"tickle")}put(t,down2){let p=t.by;if(!p)return;let[x,y]=t.drawn?holds(p):mouth(p);
t.by=null,t.surface=p.shelf().key,t.x=down2?p.x+p.dir*p.laid(t.pet.pack===p.pack?t.thing.id:"gift"):x,t.alt=down2?0:Math.max(1,p.y-y-t.h*this.world.unit/2),t.v=0,t.drawn&&(p.player.
opts.item===t.drawn&&(p.player.opts={...p.player.opts,item:"nothing"},p.player.redraw=!0),p.item===t.drawn&&(p.item=null),!down2&&lies(p.pack,t.thing.id)&&!this.world.still&&t.c.animate?.(
[{rotate:p.dir*90+"deg"},{rotate:"0deg"}],{duration:220,easing:"ease-in"}),t.drawn="")}};var RISE=150,LONG=48,hump=(x,high)=>Math.round(high*(.5+.5*Math.sin(x/LONG*2*Math.PI)*.7+.15*Math.sin(x/LONG*6*Math.PI))),DEPTHS=["#7cc4ee6e","#5aa6e472","#3f86d478","#2f6bbe80","#\
25549f88"],HEX=Array.from({length:256},(_,i)=>i.toString(16).padStart(2,"0")),PIECE=LONG*10,seen2=new WeakMap,waterOn=c=>{if(seen2.get(c)===null){let w=Math.min(PIECE,c.width),d=c.
getContext("2d").getImageData(0,0,w,c.height).data,px=Array.from({length:w*c.height},(_,i)=>d[i*4+3]&&"#"+[0,1,2,3].map(k=>HEX[d[i*4+k]]).join(""));seen2.set(c,{w,h:c.height,px,long:LONG})}
return seen2.get(c)},Water=class{constructor(world,star){Object.assign(this,{world,star,swims:new Map,up:0,open:!0,t:0,way:null,parts:[]}),this.bits=new Set,this.draw()}basins(){let w=this.
world,{clientWidth:x1,clientHeight:y}=w.layer;return w.screens?.()?.length&&w.surfaces().filter(s=>s.place==="floor")||[{x0:0,x1,y}]}basin(x,y){let off=b=>Math.max(b.x0-x,x-b.x1,0)*
1e4+(b.y<y-4?1e3:0)+Math.abs(b.y-y);return this.pools.reduce((a,b)=>off(b)<off(a)?b:a)}line(x,y){return this.basin(x,y).y-this.up}get deep(){let w=this.world,u=w.unit,high=Math.min(
...(w.screens?.()||[]).map(s=>s.y1-s.y0),w.layer.clientHeight);return clamp3(high*.28,24*u,74*u)}draw(){let u=this.world.unit,deep4=this.deep;this.pools=this.basins(),this.size=this.
key();for(let{box}of this.parts)box.remove();this.parts=this.pools.flatMap(b=>{let high=deep4+12*u,wide2=b.x1-b.x0;return[0,1].map(front3=>{let box=el("div",`pxm-extra ${front3?"px\
m-front":"pxm-back"}`,this.world.layer);box.style.cssText=`left:${b.x0}px;top:${b.y-high}px;width:${wide2}px;height:${high}px;overflow:hidden`;let c=el("canvas","",box);return this.
waves(c,front3,Math.ceil(wide2/u)+LONG*2,Math.ceil(deep4/u)+10,u),{box,c,front:front3,high}})})}key(){return[this.world.unit,this.deep,...this.basins().flatMap(b=>[b.x0,b.x1,b.y])].
map(Math.round).join()}waves(c,front3,w,h,u){c.width=w,c.height=front3?h:8,seen2.set(c,null),c.style.cssText=`position:absolute;left:0;top:0;width:${w*u}px`;let g=c.getContext("2d"),
dot=(x,y,color,a=1,b=1)=>{g.fillStyle=color,g.fillRect(x,y,a,b)};for(let x=0;x<w;x++){let y=5-hump(front3?x:x+LONG/2,front3?4:5);if(!front3){dot(x,y,"#c9ecfb99"),dot(x,y+1,"#6fb3e6\
88",1,7-y);continue}dot(x,y,"#e9f9ffee"),dot(x,y+1,"#a5dcf6b0");for(let q=y+2;q<h;q++){let at4=(q-y)/(h-8)*DEPTHS.length,fray=[0,.5,.75,.25][x%2+2*(q%2)];dot(x,q,DEPTHS[clamp3(Math.
floor(at4+(fray-.4)*.45),0,DEPTHS.length-1)])}[9,10,11,30,31].includes(x%LONG)&&dot(x,y+5+(x%LONG>20?4:0),"#d6f3ff66")}}to(up,ms){return new Promise(ok2=>{this.way?.ok(),this.way={
from:this.up,to:up,t0:now(),ms:this.world.still?1:ms,ok:ok2}})}rise(ms=2800){return this.to(this.deep,ms)}async drain(ms=2400){this.ebbs=!0,await this.to(-8*this.world.unit,ms),this.
end()}end(){if(this.open){this.open=!1,this.way?.ok();for(let e of[...this.parts.map(q=>q.box),...this.bits])e.remove();this.world.water===this&&(this.world.water=null);for(let p of[
...this.swims.keys()])this.dry(p)}}has(p){return this.swims.has(p)}holds(p){return this.open&&!!this.swims.get(p)?.up}how(p){return{id:p.pack.swim?.sinks?"":p.pack.moves.walk.id,deep:p.
pack.body.h*.2,...p.pack.swim}}floor(p,at4){let w=this.world;return w.surface(at4.key)||w.surface("floor",p.x)}join(p){let how=this.how(p),at4={key:p.key,how,up:!how.sinks,bob:Math.
random()*6,way:Math.random()<.5?-1:1,next:0};this.swims.set(p,at4),p!==this.star&&this.swim(p,at4,!0),at4.up&&(p.air=!0,p.on="")}swim(p,at4,first){p.go(async()=>{first&&at4.how.say&&
p.say(at4.how.say,null,3200),p.loop(at4.how.sinks?at4.how.id||p.pick("quiet"):at4.how.id,{shadow:!!at4.how.sinks}),await p.every(()=>!this.swims.has(p));let after3=at4.how.after||"\
tickle";await(p.pack.states[after3]?p.act(after3):p.play(after3)),await p.back()},"swim")}dry(p){let at4=this.swims.get(p);this.swims.delete(p),at4?.up&&p.air&&!p.held&&p.land(this.
floor(p,at4),p.x)}step(dt){let w=this.world,u=w.unit;if(this.t+=dt,this.size!==this.key()&&(this.draw(),this.way&&!this.ebbs?this.way.to=this.deep:this.way||(this.up=this.deep)),this.
way){let{from,to,t0,ms,ok:ok2}=this.way,k=Math.min(1,(now()-t0)/ms);this.up=lerp(from,to,ease(k)),k===1&&(this.way=null,ok2())}if(this.open){this.parts.forEach(({c,front:front3,high})=>{
let run2=this.t*(front3?11:-7)%LONG-LONG;c.style.transform=`translate(${crisp((front3?run2:run2+LONG/2-LONG/2)*u)}px,${crisp(high-this.up-(front3?5:7)*u)}px)`});for(let p of[...w.pets])
this.carry(p,dt,u);for(let p of this.swims.keys())w.pets.includes(p)||this.swims.delete(p);for(let t of w.things.set){let s=!t.by&&w.surface(t.surface),up=s?s.y-this.line(t.x,s.y)-
5*u:0;up>0&&(t.alt=Math.max(t.alt>0&&t.alt<1?1:t.alt,Math.min(up,t.alt+RISE*u*dt)),t.v=0)}for(let l of w.littles){let s=w.surface(l.surface),up=s?s.y-this.line(l.x,s.y)-6*u:0;l.leaving||
up<=0&&!l.wet||(l.wet=up>0,l.lift=Math.max(0,Math.min(up+Math.sin(this.t*3+l.x)*u,l.lift+RISE*u*dt)),l.wet||(l.lift=0))}}}carry(p,dt,u){let at4=this.swims.get(p),line3=this.line(p.
x,p.y);if(!at4){if(p.held||p.air||p.gone||p.silent||p.sink||p.side||p.roof||!p.on)return;let{sinks,deep:deep4}=this.how(p);p.y-line3>(sinks?p.pack.body.h*.6:deep4)*p.cell&&this.join(
p);return}if(p.held||p.gone||p.side){this.swims.delete(p);return}let s=this.floor(p,at4);if(at4.how.sinks){if(p.y-line3<p.pack.body.h*.5*p.cell)return this.dry(p);this.t>at4.next&&
(at4.next=this.t+.25+Math.random()*.9,this.bubble(p.x+(Math.random()-.5)*p.half,p.y-p.pack.body.h*p.cell*.55,u))}else{let bob3=Math.sin(this.t*2.6+at4.bob)*1.4*u,want=line3+at4.how.
deep*p.cell+bob3;if(p.y=p.y>want?Math.max(want,p.y-RISE*u*dt):Math.min(want,s.y),line3+at4.how.deep*p.cell>=s.y)return this.dry(p);if(p.busy==="swim"&&p.player.id===at4.how.id){let[
a,b]=p.range(s);(p.x<=a+2||p.x>=b-2)&&(at4.way=p.x<=a+2?1:-1);for(let q of this.swims.keys())q!==p&&this.swims.get(q).up&&Math.abs(q.x-p.x)<(p.half+q.half)*1.15&&(at4.way=Math.sign(
p.x-q.x)||at4.way);p.dir=at4.way,p.x=clamp3(p.x+at4.way*13*u*dt,a,b)}}!p.busy&&p!==this.star&&this.swim(p,at4)}bubble(x,y,u){let e=el("div","pxm-extra",this.world.layer),size2=(Math.
random()<.4?3:2)*u,far3=Math.max(0,y-this.line(x,y)-3*u);e.style.cssText=`width:${size2}px;height:${size2}px;box-sizing:border-box;border:${u}px solid #e6f8ff;background:#9fd8f566`,
this.bits.add(e),e.animate([0,.25,.5,.75,1].map((k,i)=>({transform:`translate(${crisp(x+(i%2?2:-2)*u)}px,${crisp(y-far3*k)}px)`})),{duration:500+far3*7,easing:"linear"}).onfinish=()=>{
this.bits.delete(e),e.remove()}}};var WATCHES={notice:["meet","!"],warn:["hello","$!"],ouch:["scared"],blame:["snubbed","Again?"],gotcha:["meet","Aha!"],laugh:["tickle"]},Scene=class{constructor(pet){this.pet=pet,this.
world=pet.world,this.run=pet.run,this.open=!0,this.parts=new Set,this.extras=new Set,this.guests=[],this.crowd=new Set,this.kept=null,this.thief=null,this.eyes=()=>pet.x,this.apart=
null,this.key=null,this.risks=[],this.steps=new Set,this.timers=new Set,this.shared=this.world.together.sharing(pet),this.drawn={}}luck(what,p=null){if(!this.shared)return Math.random();
let k=`${what}:${p?this.shared.cast.indexOf((p.pet||p).id):""}`;return this.drawn[k]=(this.drawn[k]||0)+1,luckOf(this.shared.luck,`${k}:${this.drawn[k]}`)}between(a,b,what,p){return a+
this.luck(what,p)*(b-a)}pickOne(what,list2){let at4=x=>this.shared.cast.indexOf((x.pet||x).id),l=this.shared?[...list2].sort((a,b)=>at4(a)-at4(b)):list2;return l[Math.floor(this.luck(
what)*l.length)]}mixed(what,list2){let at4=x=>this.shared.cast.indexOf((x.pet||x).id);return(this.shared?[...list2].sort((a,b)=>at4(a)-at4(b)):[...list2]).map(x=>[this.luck(what),x]).
sort((a,b)=>a[0]-b[0]).map(x=>x[1])}rare(id){return this.shared?this.luck(id)<RARE[id].chance:this.world.odds.rare(id,this.asked)}get still(){return this.world.still}get u(){return this.
world.unit}get w(){return this.world.layer.clientWidth}get h(){return this.world.layer.clientHeight}get ground(){return this.pet.ground}shot(who=[],...things2){this.key={who:[who].
flat().filter(Boolean),things:things2.flat().filter(Boolean).map(x=>x.el||x)},this.shown=!0}endShot(){this.key=null}best(who,...things2){this.shot(who,...things2),this.key.best=!0}shotWhile(ok2,...what){
let on2=!1;this.tick(()=>{let is2=!!ok2();return is2&&!on2&&this.shot(...what),!is2&&on2&&this.endShot(),on2=is2,!0})}get screen(){return this.world.screen(this.pet.x,this.ground.y-
1)}sky(y,half2){let{y0,y1}=this.screen;return this.world.view(this.pet.x,clamp3(y,y0+1,y1-1),half2)}down(k){return lerp(this.screen.y0,this.ground.y,k)}above(){let x=Math.random()*
this.w,s=this.world.screen(x,this.ground.y-1);return{x:clamp3(x,s.x0,s.x1),y:s.y0}}get grounds(){let w=this.world,s=this.ground;return w.screens?.()?.length?s.place==="floor"?w.surfaces().
filter(q=>q.place==="floor"):[s]:[{x0:0,x1:this.w,y:s.y}]}get wall(){let{x0,x1}=this.pet.view;return this.pet.x<(x0+x1)/2?-1:1}get busy(){return!!(this.parts.size||this.extras.size||
this.guests.length||this.steps.size||this.risks.length)}found(){}used(){this.pet.holding=null}_(p){return Promise.resolve(p).then(v=>this.open?v:NEVER)}all(list2){return this._(Promise.
all(list2))}wait(ms){return this._(new Promise(ok2=>setTimeout(ok2,this.still?Math.min(ms,300):ms)))}every(ms,fn){this.still||this.timers.add(setInterval(fn,ms))}sound(name,o){this.
world.sounds.effect(name,{x:this.pet.x,asked:this.pet.answers,scene:this,...o})}voice(p,{as,...o}={}){let has13=p.pack.sounds?.make||{},name=as||["hm","mutter","coo","grunt"].find(
n=>has13[n]);name&&this.sound(name,{by:p,x:p.x,loud:.6,...o})}music(name,o){let m=this.world.sounds.score(name,{asked:this.pet.answers,...o});return this.risks.push(()=>m.stop()),m}mute(pets){
let{muted}=this.world.sounds,off=()=>pets.forEach(p=>muted.delete(p));for(let p of pets)muted.add(p);return this.risks.push(off),off}enter(q){this.entered||(this.entered=q,this.world.
sounds.enter(q,this.pet.answers))}play(id,o){return this._(this.pet.play(id,o))}set(id,o){this.pet.loop(id,o)}walk(x,move){return this._(this.pet.walk(x,move))}jump(surface,x,o){return this.
_(this.pet.jump(surface,x,o))}duck(){return this._(this.pet.duck())}rise(){return this._(this.pet.rise())}fly(x,y){return this.pet.air=!0,this.pet.on="",this._(this.pet.flap(x,y))}pane(){
return this._(this.pet.pane())}async soar(id,{up=80,along:along2=90,ms=2200,big=id,side:side2=this.side(along2*this.u+this.pet.half*2)}={}){let p=this.pet,{x:x0,y:y0}=p,wide2=Math.
max(p.half,p.front(id,0)),x1=this.inside(x0+side2*along2*this.u,wide2),y1=Math.min(y0,Math.max(p.view.y0+p.crestOf(big)+2*this.u,y0-up*this.u));return p.dir=side2,this.show(x0,y0),
this.set(id),await this.carry(ms,t=>{p.x=lerp(x0,x1,t),p.y=lerp(y0,y1,ease(t))}),side2}async glass(id,{up=60,speed=110,pace:pace2=t=>t,big=id,clear=this.pet.half*5}={}){let p=this.
pet,{x:x0,y:y0}=p,{x0:a,x1:b}=p.view,sides=b-x0<x0-a?[1,-1]:[-1,1],side2=sides.find(k=>(k>0?b-x0:x0-a)>clear)||sides[1],hold2=(what,f)=>(side2>0?p.view.x1:p.view.x0)-side2*p.front(
what,f),y1=p.air?y0:Math.min(y0,Math.max(p.view.y0+p.crestOf(big)+2*this.u,y0-up*this.u));p.dir=side2,this.show(x0,y0),this.set(id);let far3=Math.abs(hold2(id,0)-x0);return await this.
carry(clamp3(far3/this.u/speed*1e3,700,6e3),t=>{let id2=p.player.id;p.x=lerp(x0,hold2(id2,Math.floor(p.player.f)%p.pack.total(id2)),pace2(t)),p.y=lerp(y0,y1,ease(Math.min(1,t*1.6)))}),
{side:side2,hold:hold2}}async cling(id,hold2,move){let p=this.pet,on2=null;return p.play(id,{stay:[p.pack.total(id)-8,p.pack.total(id)-1]}),await this._(p.each(n=>{if(p.player.id!==
id)return!0;let f=Math.floor(p.player.f),y=p.y,down2=move(Math.min(f,p.pack.total(id)-1),n);return p.x=hold2(id,Math.min(f,p.pack.total(id)-1)),down2===!0?!0:(p.y+=(down2||0)*this.
u,on2=this.world.standing(p).filter(q=>!q.hang&&p.x>=q.x0-4&&p.x<=q.x1+4&&y<=q.y+3&&p.y>=q.y).sort((a,b)=>a.y-b.y)[0],!!on2||p.y>this.world.bottom(p.x))})),on2&&p.land(on2,p.x),on2}async beside(id,side2,hold2){
let p=this.pet,n=p.pack.total(id),x0=p.x,[a,b]=p.range(),x1=clamp3(x0,a,b),done2=p.play(id);p.x=side2>0?Math.min(x0,hold2(id,0)):Math.max(x0,hold2(id,0)),p.each(()=>{if(!this.open||
p.player.id!==id)return!0;let f=Math.min(n-1,Math.floor(p.player.f)),off=hold2(id,f),x=lerp(x0,x1,ease(clamp3((f-n*.55)/(n*.35),0,1)));return p.x=side2>0?Math.min(x,off):Math.max(x,
off),!1}),await this._(done2),p.x=x1}async descend(id,{fast=1e9,stay}={}){let p=this.pet,y0=p.y,v=0,s=null;return stay?p.play(id,{stay}):id&&this.set(id),await this._(p.every(dt=>{
let y=p.y;return v=Math.min(v+2400*dt,fast*this.u),p.y+=v*dt,s=this.world.standing(p).filter(q=>!q.hang&&p.x>=q.x0-4&&p.x<=q.x1+4&&y<=q.y+3&&p.y>=q.y).sort((a,b)=>a.y-b.y)[0],!!s||
p.y>this.world.bottom(p.x)})),p.land(s||this.world.surface("floor",p.x),p.x),(p.y-y0)/this.u}quake(force=1){this.world.sounds.effect("boom",{x:this.pet.x}),this.world.quake(this.pet,
force,!0)}stand(){return this._(this.pet.down())}say(text2,ms){this.pet.say(this.pet.called(text2),null,ms)}says(who,text2,ms=1400,o){if(who.say){who.say(text2,null,ms),this.voice(
who,o);return}let w=this.world;if(!w.settings.bubbles)return;let e=el("div","pxm-extra pxm-say pxm-tail",w.layer);e.setAttribute("role","status"),e.textContent=w.line(text2),e.style.
setProperty("--far","7px"),this.parts.add(e),this.tick(()=>{let wide2=e.offsetWidth,v=w.view(who.x,who.y),x=clamp3(who.x-wide2/2,v.x0+6,Math.max(v.x0,v.x1-wide2-12)+6);return e.style.
setProperty("--at",`${clamp3(who.x-x,14,wide2-14)}px`),e.style.transform=`translate(${Math.round(x)}px,${Math.round(Math.max(v.y0+6,who.y-e.offsetHeight-8))}px)`,e.isConnected}),this.
wait(ms).then(()=>this.drop(e,200))}hide(){this.pet.gone=!0}show(x,y){let p=this.pet;p.gone&&p.player.forget(),p.gone=!1,p.sink=0,p.side=0,x!==void 0&&(p.x=x),y!==void 0&&(p.y=y,p.
air=!0,p.on="")}land(surface,x){this.pet.land(surface,x)}carry(ms,fn){return this._(this.pet.over(ms,fn))}async sizes(list2,ms=110){for(let k of list2)this.pet.size=k,await this.wait(
this.still?0:ms)}side(room2=90){let s=this.ground;return this.pet.x+room2>s.x1?-1:this.pet.x-room2<s.x0?1:this.pet.x>(s.x0+s.x1)/2?-1:1}inside(x,room2=20){let s=this.ground;return clamp3(
x,s.x0+room2,Math.max(s.x0+room2,s.x1-room2))}floor(x,y){let l=this.world.standing(this.pet).filter(s=>!s.hang&&x>=s.x0&&x<=s.x1&&s.y>=y-6);return Math.min(this.world.bottom(x),...l.
map(s=>s.y))}over(){return this.world.above(this.pet.x)}little(o={}){let l=new Little(this.world,this.pet,{surface:this.pet.key,look:this.world.nextLook(),...o});return this.extras.
add(l),l.onclick=()=>l.set("happy",{},1),l}invite(asked,only2){let l=this.world.together.guests(this.pet,asked,only2);this.guests.push(...l);for(let g of l)g.pet.part=this;return l}react(what,{
most:most2=9,gap=380,who=this.pet}={}){let free=this.guests.filter(g=>this.crowd.has(g.pet)&&g.here&&g.rest&&!g.doing&&!g.list.length&&!g.pet.hushed).sort((a,b)=>(a.reacted||0)-(b.
reacted||0)||Math.random()-.5),say2=free.filter(g=>!g.onlooker||g.onlooker.minds);!say2.length&&free.length&&say2.push(free[0]);for(let g of free)say2.includes(g)||g.onlooker.perk();
say2.slice(0,most2).forEach((g,i)=>{g.reacted=now()+i,g.do(async p=>{if(await p.wait(i*gap*(.7+Math.random()*.8)+Math.random()*220),!this.open)return;let P=p.pack,[id,text2]=P.watches?.[what]||
WATCHES[what]||[],play=P.anims[id]?id:p.pick(id),d=Math.sign(this.eyes()-p.x);d&&(p.dir=d),text2&&this.says(p,this.world.line(text2).replace("$",who.name),1500,{loud:.35}),await p.
play(play,{rate:clamp3(P.total(play)/P.fps(play)/2.2,1,1.9)}),p.loop(p.pick("quiet")),g.onlooker?.set("look",1+Math.random()*3)})})}aside(a,b){return aside(this,a,b)}each(guests,fn,most2=380){
for(let g of guests)g.do(async p=>{await p.wait(Math.random()*most2),await fn(p,g)})}gather(guests,free,edge3){return this._(this.world.together.gather(this,guests,free,edge3))}async visit(id,free=20){
let w=this.world,pack3=[...w.packs,...w.cast].find(p=>p.id===id),me=this.pet;if(!pack3||w.pets.some(p=>p.pack.id===id))return null;let bodies=2*me.half+pack3.body.w*this.u,s=w.together.
stage(me,bodies+free*3*this.u);free=clamp3((s.x1-s.x0-bodies)/3/this.u,4,free);let room2=free*this.u,need=bodies+room2*3-me.half,apart3=me.half+room2+pack3.body.w/2*this.u,side2=me.
x>(s.x0+s.x1)/2?-1:1,spot2=clamp3(me.x,s.x0+(side2<0?need-room2:me.half+room2),s.x1-(side2>0?need-room2:me.half+room2));me.key!==s.key?await this.jump(s,spot2):await this.walk(spot2),
me.dir=side2,me.loop(me.idle());let v=new Visitor(w,pack3,s.key);return this.extras.add(v),await this._(v.arrive(me.x+side2*apart3,side2)),v}async prank(id){let w=this.world.together;
return this.still||!w.ready(id,this.pet,!0)?!1:(this.pet.cast=this.pet,await this._(w.act(id,this,!0)),!0)}async everybody(id){let l=this.still?[]:await this.world.together.everybody(
this);l.length&&(await this.gather(l),await this._(GROUP[id](this,l)))}danger(x,half2){if(this.still)return()=>{};let off=this.world.together.danger({from:this.pet,surface:this.pet.
key,x,half:half2});return this.risks.push(off),off}water(){return this.world.water?.end(),this.sea=this.world.water=new Water(this.world,this.pet)}swim(x,speed=30){let p=this.pet,a=p.
x,{x0,x1}=this.sea?this.sea.basin(p.x,p.y):{x0:0,x1:this.w},b=clamp3(x,x0+p.half,Math.max(x0+p.half,x1-p.half));return p.dir=b<a?-1:1,this.set(p.pack.swim?.id||p.pack.moves.walk.id,
{shadow:!1}),this.carry(Math.abs(b-a)/(speed*this.u)*1e3,t=>{p.x=lerp(a,b,t)})}actor(id,ms,path2,{onclick,behind:behind2,near:near6=0,...o}={},scale=1){if(this.still)return this.wait(
200);let pack3=this.pet.pack,c=el("canvas","pxm-extra",this.world.layer),k=cellOf(this.u,scale),W6=pack3.W*k,H7=pack3.H*k,t0=now(),last="";c.style.width=W6+"px",this.parts.add(c);let hit=!1,
at4=null,by=null;return behind2&&c.classList.add("pxm-back"),onclick&&(c.classList.add("pxm-press"),c.onclick=()=>{hit=onclick(at4)}),this._(new Promise(ok2=>{this.steps.add(t=>{let q=Math.
min(1,(t-t0)/ms),p=at4=path2(q),f=Math.floor((t-t0)/1e3*pack3.fps(id)),key=f+JSON.stringify(p.o||0),z=p.size||1,s=c.style;if(key!==last&&(last=key,paint(c,pack3.W,pack3.H,pack3.draw(
id,f,{shadow:!1,cycles:1e6,...o,...p.o}))),s.transformOrigin="50% 50%",s.transform=`translate(${crisp(p.x-W6/2)}px,${crisp(p.y-H7/2)}px) rotate(${p.turn||0}rad) scale(${p.flip?-z:z}\
,${z})`,s.opacity=p.fade??1,p.cut){let a=Math.max(0,p.cut[0]-p.x+W6/2),b=Math.max(0,p.x+W6/2-p.cut[1]);p.flip&&([a,b]=[b,a]),s.clipPath=`inset(0 ${b}px 0 ${a}px)`}let on2=q<1&&!hit,
is2=on2&&near6&&p.x>0&&p.x<this.w&&Math.abs(p.x-this.pet.x)<near6*this.u;return is2&&!this.key&&(this.shot(this.pet,c),by=this.key),!is2&&by&&(this.key===by&&this.endShot(),by=null),
on2?!0:(this.drop(c,0),ok2(),!1)})}))}among(e,owner,behind2){let l=[owner].flat(),thief=l.find(p=>p===this.thief),top2=thief?thief.root:l.map(p=>p.root).reduce((a,b)=>a.compareDocumentPosition(
b)&4?b:a);e.classList.add(thief?"pxm-top":"pxm-among"),top2[behind2?"before":"after"](e)}prop(pic3,x,y,cls="",{of,behind:behind2,cell}={}){let c=el("canvas","pxm-extra "+cls,this.world.
layer),k=cell||this.u;paint(c,pic3.w,pic3.h,pic3.px),of&&this.among(c,of,behind2),c.style.width=pic3.w*k+"px",this.parts.add(c);let last=[x,y],at4=(a,b,low=0,turn2=0,size2=1)=>{last=
[a,b],c.style.transform=`translate(${crisp(a-pic3.w*k/2)}px,${crisp(b-pic3.h*k+low)}px)`+(turn2||size2!==1?` rotate(${turn2}rad) scale(${size2})`:""),c.style.transformOrigin="50% 5\
0%",c.style.clipPath=low?`inset(0 0 ${low}px)`:""};at4(x,y);let h=pic3.h*k,away3=(ms=200)=>this.drop(c,ms);return{el:c,at:at4,h,where:()=>last[0],away:away3,show:px=>paint(c,pic3.w,
pic3.h,px),up:(ms=320)=>this.carry(ms,t=>at4(...last,h*(1-ease(t)))),down:(ms=320)=>this.carry(ms,t=>at4(...last,h*ease(t))).then(()=>away3(0))}}box(x,y,w,h,css){let e=el("div","px\
m-extra",this.world.layer);e.style.cssText=`width:${w}px;height:${h}px;${css}`,this.parts.add(e);let at4=(a,b)=>{e.style.transform=`translate(${crisp(a)}px,${crisp(b)}px)`};return at4(
x,y),{el:e,at:at4,away:(ms=200)=>this.drop(e,ms)}}glow(x,y,k=1){let u=this.u*k,e=this.box(x-210*u,y-190*u,420*u,200*u,"").el;return e.classList.add("pxm-back"),e.style.background="\
radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)",e.style.opacity=0,e.style.transition="opacity .9s",e.offsetWidth,e.style.opacity=1,()=>{e.style.
opacity=0}}line(color,thick,ends2,of,edge3=""){let e=el("div","pxm-extra",this.world.layer);e.style.cssText=`height:${thick}px;background:${color};transform-origin:0 50%${edge3&&`;\
box-shadow:0 ${thick}px ${edge3},0 -${thick}px ${edge3}`}`,this.parts.add(e),of&&this.among(e,of);let step=()=>{let p=ends2();if(!p)return this.drop(e,0),!1;let[a,b,c,d]=p;return e.
style.width=Math.hypot(c-a,d-b)+"px",e.style.transform=`translate(${a}px,${b-thick/2}px) rotate(${Math.atan2(d-b,c-a)}rad)`,!0};return step()&&this.steps.add(step),e}bit(x,y,{color="\
#fff",size:size2=6,to=[[0,40,0]],ms=700,delay=0,text:text2,easing="linear"}={}){if(this.still)return;let e=el("div",text2?"pxm-extra pxm-shout":"pxm-extra",this.world.layer);text2?
(e.textContent=text2,e.style.color=color,e.style.fontSize=size2+"px"):(e.style.width=e.style.height=size2+"px",e.style.background=color);let low=text2?1/0:Math.max(0,this.floor(x,y)-
size2/2-y),at4=(dx,dy)=>`translate(${crisp(x+dx-(text2?0:size2/2))}px,${crisp(y+Math.min(dy,low)-(text2?0:size2/2))}px)${text2?" translateX(-50%)":""}`;this.parts.add(e),delay&&(e.
style.opacity=0),e.animate([{transform:at4(0,0),opacity:1},...to.map(([dx,dy,o=1])=>({transform:at4(dx,dy),opacity:o}))],{duration:ms,delay,easing,fill:"both"}).onfinish=()=>this.drop(
e,0)}burst(x,y,colors,n=20,far3=90,size2=6){this.world.sounds.effect("pop",{x,loud:Math.min(1,.4+n/50)});for(let i=0;i<n;i++){let a=Math.random()*7,v=far3*(.4+Math.random()*.6);this.
bit(x,y,{color:one(colors),size:size2,to:[[Math.cos(a)*v,Math.sin(a)*v-far3*.4],[Math.cos(a)*v*1.2,Math.sin(a)*v+far3*.7,0]],ms:700+Math.random()*500})}}shade(k=.4){this.dark||(this.
dark=el("div","pxm-extra pxm-shade",this.world.layer),this.parts.add(this.dark),this.dark.offsetWidth),this.dark.style.opacity=k}shake(px=5){this.world.sounds.effect(px>6?"boom":"t\
hump",{loud:.8}),this.still||this.world.layer.animate([0,px,-px/2,px/3,0].map(y=>({transform:`translateY(${y}px)`})),{duration:240})}tick(fn){this.steps.add(fn)}drop(e,ms=200){if(this.
parts.delete(e),!ms||this.still){e.remove();return}e.style.transition=`opacity ${ms}ms`,e.style.opacity=0,setTimeout(()=>e.remove(),ms)}step(t){for(let f of[...this.steps])f(t)||this.
steps.delete(f)}close(cut=!1){if(this.open){this.open=!1,cut&&this.world.sounds.cut(this),this.sea?.open&&!this.sea.ebbs&&this.sea.drain(900);for(let t of this.timers)clearInterval(
t);this.steps.clear();for(let e of[...this.parts])this.drop(e,e===this.dark?600:180);for(let g of this.guests)g.free(cut);for(let off of this.risks)off();for(let l of this.extras)l.
alive&&l.leave()}}};var NEAR3=360,FULL2=160,TEMPER2={speed:5,patience:14},REST2=25,ease2=(dt,speed)=>1-Math.exp(-dt*speed),Gaze=class{constructor(temper){this.temper={...TEMPER2,...temper},this.k=this.
qk=this.x=this.y=this.qx=this.qy=0,this.mid={k:0,x:0,y:0},this.spent=this.rest=0}step(dt,at4,unit){let{speed,patience}=this.temper,near6=at4&&Math.hypot(at4.dx,at4.dy)<NEAR3*Math.max(
1,unit);this.rest>0?this.rest=Math.max(0,this.rest-dt):near6?(this.spent+=dt,this.spent>patience&&([this.rest,this.spent]=[REST2,0])):this.spent=Math.max(0,this.spent-dt/2);let on2=near6&&
!this.rest,{mid}=this,a=ease2(dt,speed*2);if(on2){let x=clamp3(at4.dx/FULL2,-1,1),y=clamp3(at4.dy/FULL2,-1,1);this.k<.02&&mid.k<.02&&(Object.assign(mid,{x,y}),Object.assign(this,{x,
y,qx:x,qy:y}));let q=ease2(dt,speed*3);this.qx+=(x-this.qx)*q,this.qy+=(y-this.qy)*q,mid.x+=(x-mid.x)*a,mid.y+=(y-mid.y)*a}this.x+=(mid.x-this.x)*a,this.y+=(mid.y-this.y)*a,this.qk+=
((on2?1:0)-this.qk)*ease2(dt,speed*3),mid.k+=((on2?1:0)-mid.k)*a,this.k+=(mid.k-this.k)*a}stop(){this.k=this.qk=this.mid.k=0}view(flip){if(this.k<.01&&this.qk<.01)return;let s=flip?
-1:1;return{k:this.k,x:this.x*s,y:this.y,qk:this.qk,qx:this.qx*s,qy:this.qy}}};var SWING=14,QUICK=330,STARTS=3,DIZZY=7,LOOSE=[9,24],rnd10=(a,b)=>a+Math.random()*(b-a),Shake=class{constructor(pet){this.pet=pet,this.row=0,this.n=0,this.on=!1,this.last=0}move(x,y){
let p=this.far||={x,y},d=[x-p.x,y-p.y],long=Math.hypot(...d);if(long<(this.way?6:SWING))return;let to=[d[0]/long,d[1]/long];if((this.way?to[0]*this.way[0]+to[1]*this.way[1]:1)>-.4)
this.far={x,y};else if(long>SWING)this.far={x,y},this.turn();else return;this.way=to}turn(){let t=now();if(this.row=t-this.last<QUICK?this.row+1:1,this.last=t,this.row<STARTS)return;
let{pet}=this,how=pet.pack.shake||{};this.n++,this.on||(this.on=!0,pet.loop(pet.pick(pet.has("shaken")?"shaken":"drag"),pet.has("shaken")?{}:{rate:1.8}),this.n===1&&(this.loot=pet.
world.lucky(1/8)?"coin":"",pet.world.count(pet,"shaken"),pet.world.together.gape(pet))),how.flicker&&pet.pack.colours.length>1&&(this.colour=one(pet.pack.colours.filter(c=>c.id!==this.
colour)).id,pet.player.dress=pet.pack.dress(pet.wears,this.colour),pet.player.redraw=!0),how.bits&&this.crumbs(typeof how.bits=="function"?how.bits(pet.player.dress):how.bits,how.from),
LOOSE.includes(this.n)&&this.spill(how)}step(){this.on&&now()-this.last>QUICK&&(this.on=!1,this.calm(),this.pet.loop(this.pet.pick("drag")))}calm(){this.colour&&(this.colour="",this.
pet.player.dress=this.pet.pack.dress(this.pet.wears,this.pet.colour),this.pet.player.redraw=!0)}get dizzy(){return this.n>=DIZZY}spot(from){let p=this.pet,{mouth:mouth2,feet,body:body2}=p.
pack;return from==="mouth"&&mouth2?[p.x+(mouth2[0]-feet.x)*p.cell*(p.mirrored?-1:1),p.y-(feet.y-mouth2[1])*p.cell]:[p.x+rnd10(-.4,.4)*body2.w*p.cell,p.y-rnd10(.2,.8)*body2.h*p.cell]}crumbs(colours,from){
let stage2=this.pet.scene,u=this.pet.world.unit;if(stage2)for(let i=0;i<3;i++){let side2=rnd10(-1,1)*26*u;stage2.bit(...this.spot(from),{color:one(colours),size:Math.round(rnd10(1,
2.4))*u,to:[[side2*.6,-rnd10(4,14)*u],[side2,rnd10(8,20)*u],[side2*1.2,rnd10(50,80)*u,0]],ms:rnd10(500,800)})}}spill({out:out2,from}){let p=this.pet,w=p.world,[x,y]=this.spot(from),
s=w.standing(p).filter(q=>!q.hang&&x>=q.x0&&x<=q.x1&&q.y>=p.y-4).sort((a,b)=>a.y-b.y)[0];if(!s)return;let fall={on:s.key,x,alt:w.still?0:Math.max(1,s.y-y)},t;if(this.loot==="coin")
this.loot="",w.save.purse.found++,w.store(),w.count(p,"coin"),t=w.things.coin(p,x,fall);else{let l=p.pack.things.filter(q=>out2?out2.includes(q.id):!0);if(!w.settings.things||!l.length||
!out2&&this.n>LOOSE[0])return;t=w.things.drop(p,one(l),fall)}w.still||([t.v,t.vx]=[-260,rnd10(-90,90)])}async after(){let p=this.pet,how=p.pack.shake||{};await p.act(p.has("woozy")?
"woozy":"failed"),how.after&&await p.play(one(how.after))}},hold=async pet=>{pet.scene=new Scene(pet),await NEVER};var LID=.42,part3=(pic3,a,b,flip)=>{let px=[];for(let y=a;y<b;y++)for(let x=0;x<pic3.w;x++)px.push(pic3.px[y*pic3.w+(flip?pic3.w-1-x:x)]);return{w:pic3.w,h:b-a,px}},inks2=pic3=>{let n=new Map;
for(let c of pic3.px)c&&n.set(c,(n.get(c)||0)+1);let l=[...n].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return l.length>2?l.filter(c=>parseInt(c.slice(1,3),16)+parseInt(c.slice(3,5),16)>
110).slice(0,5):l};async function unpack(s,t,ready,out2){let p=s.pet,u=s.u,pic3=t.thing.pic||t.pet.pack.thing(t.thing.id),cut=Math.max(1,Math.round(pic3.h*LID)),x=t.x,base=s.ground.
y+u,dir=Math.sign(x-p.x)||1,from=p.x,low=part3(pic3,cut,pic3.h,t.flip),top2=part3(pic3,0,cut,t.flip);s.world.things.lift(t);let box=s.prop(low,x,base),lid=s.prop(top2,x,base-box.h),
lean2=a=>{box.at(x+a*u*.5,base),lid.at(x+a*u,base-box.h)};s.set(p.idle());for(let far3 of[4,6])await s.carry(260,k=>{p.x=from+dir*far3*u*hill(k),lean2(k>.4?dir*2*hill((k-.4)/.6):0)}),
p.x=from,lean2(0),await s.wait(140);await s.carry(620,k=>lean2(k<1?1.6*Math.sin(k*34)*(.4+k*.6):0)),ready();let y=base-box.h,side2=dir*(pic3.w*.5+7)*u;s.burst(x,y,inks2(pic3),10,26*
u,2*u);let gone=s.carry(760,k=>{lid.at(x+side2*k,lerp(y,base,k*k)-34*u*hill(k)),lid.el.style.transform+=` rotate(${k<1?dir*k*Math.PI*2:0}rad)`});await out2({x,y,dir}),await gone;let scraps=inks2(
pic3);for(let[q,at4]of[[box,x],[lid,x+side2]])for(let i=0;i<(s.still?0:10);i++){let up=q.h*(i<5?.7:.3),far3=(i%5-2+Math.random()-.5)*u;s.bit(at4+(i%5-2)*pic3.w*.2*u,base-up,{color:scraps[i%
scraps.length],size:2*u,to:[[far3*5,-(4+Math.random()*9)*u],[far3*8,up-u],[far3*8,up-u,0]],ms:700+Math.random()*500})}box.away(0),lid.away(0)}function pocket(s,food,{x,y}){let p=s.
pet,pic3=p.pack.thing(food.id),q=s.prop(pic3,x,y);return p.dir=Math.sign(x-p.x)||p.dir,s.carry(620,k=>{let e=ease(k),high=p.y-p.pack.body.h*p.cell*.3;q.at(lerp(x,p.x,e),lerp(y,high,
e)-30*s.u*hill(k)),k>.6&&q.el.classList.add("pxm-back")}).then(()=>q.away(0))}async function hatch(s,{x,y}){let l=s.world.crew.friend(s.pet,x),up=s.ground.y-y;return l.sink=0,l.lift=
up,l.size=.3,l.set("happy"),await s._(l.over(620,k=>{l.size=lerp(.3,1,ease(Math.min(1,k*1.5))),l.lift=up*(1-k*k)+26*s.u*hill(k)})),l.below=!1,l.set("resting"),l}var INK13={k:"#5a3a1c",c:"#c98f4e",d:"#a8723a",r:"#e2483f"},ROWS3=["....rr.rr....","...r..r..r...","....rrrrr....","kkkkkkrkkkkkk","kcccccrccccck","kcccccrccccdk","krrrrrrrrrrrk","\
kcccccrccccdk","kcccccrccccdk","kcddddrdddddk","kkkkkkkkkkkkk"],PICTURE={w:13,h:11,px:ROWS3.flatMap(r=>[...r].map(c=>INK13[c]||null))},OFFICE={id:"post",thing:()=>PICTURE},FIRST2=2e4,
THERE2=6e4,AGAIN2=6e5,POINTS=[45e3,18e4,6e5,18e5];var over4=({pet,run:run2})=>pet.dead||pet.run!==run2,Post=class{constructor(world,mail){this.world=world,this.mail=mail,this.next=0,this.way=null,this.points=null,this.opens=null}get thing(){
let{version}=this.mail.due()||{},{t}=this.world;return{id:"parcel",name:version?t("version",{v:version}):t("parcelNew"),pic:PICTURE,mail:!0}}step(t){let w=this.world,lies2=w.things.
mail;if(!this.mail?.due()){lies2&&w.things.lift(lies2,!0);return}if(this.opens&&over4(this.opens))if(lies2)this.opens=null;else return this.show(this.opens.pet);if(lies2){this.next=
t+AGAIN2,this.way=null,this.remind(lies2,t);return}if(this.way){if(!over4(this.way))return;this.way=null,this.next=t+AGAIN2/30}this.opens||t<this.next||t-w.born<FIRST2||t-w.touched>
THERE2||w.calm()||!w.settings.things||this.bring()}remind(lies2,t){let w=this.world;this.points?.of!==lies2&&(this.points={of:lies2,n:0,at:t+POINTS[0],by:lies2.pet});let{points:q}=this;
if(t<q.at||this.opens||lies2.by||w.still||w.calm()||t-w.touched>THERE2)return;let l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&!p2.asleep&&!p2.roof&&p2.key===lies2.surface),p=l.find(x=>Math.
abs(x.x-lies2.x)<x.half*3)||one(l.filter(x=>x!==q.by))||l[0];p&&(q.by=p,q.at=t+(POINTS[++q.n]??1/0),p.present(lies2))}bring(){let w=this.world,l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&
!p2.asleep&&!p2.roof),p=one(l.filter(q=>q.pack.hands))||one(l);return!p||w.things.mail||!this.mail?.due()?null:(this.mail.brought(),w.still?w.things.drop(p,this.thing):(p.deliver(this.
thing,borrow(p.pack,OFFICE,"parcel")),this.way={pet:p,run:p.run}),p)}open(t){let w=this.world,far3=p2=>Math.abs(p2.x-t.x)+(p2.key===t.surface?0:1e4),p=!this.opens&&!w.still&&w.pets.
filter(q=>w.free(q,!0)&&q.key===t.surface).sort((a,b)=>far3(a)-far3(b))[0];if(p){p.unwrap(t),this.opens={pet:p,run:p.run};return}w.things.lift(t,!0),this.show(this.opens?.pet||t.pet)}show(p){
let w=this.world,who=w.pets.includes(p)?p:w.pets[0];this.opens=null,this.mail.opened(),who&&w.onPanel(who.id,"care")}toss(t){this.world.things.lift(t,!0),this.mail.opened()}},PAPER=[
"#ff5f6d","#ffd34d","#5fd38a","#6ea0ff","#ffffff"];var TURN2=170,PEEKS=.35,RUNUP=1.4,SOON=1.7,GRAVITY2=2600,THROW=1500,FAR3=12,STANDS2=["idle","quiet"],BRIEF=["done","tap","tickle","failed","thanks","thinking","full","meet"],BESIDE=1.1,
COIN_AT=34.5,Pet=class{constructor(world,pack3,friend=null){Object.assign(this,{world,pack:pack3,friend,id:friend?.id||pack3.id,x:0,y:0,dir:1,sink:0,side:0,perch:0,inFront:"",size:1,
on:"",run:0,busy:"",status:"idle",asleep:!1,air:!1,gone:!1,held:!1,fresh:!0,taps:0,meals:0,moves:[],bubble:null,scene:null,asking:null}),this.root=el("div","pxm-pet",world.layer),this.
canvas=el("canvas","pxm-art",this.root),this.canvas.ariaHidden="true",this.hit=el("button","pxm-hit",this.root),this.more=el("button","pxm-more",this.root),this.more.tabIndex=-1,el(
"i","",this.more),this.player=new Animator(pack3,this.canvas,()=>world.still),this.player.begun=()=>{world.wake?.(),world.sounds.prepare(this,this.player.id)},this.player.heard=(from,to)=>{
world.sounds.frames(this,from,to),this.strikes(from,to)},this.player.says=t=>mouthOf(this.voice,t),this.nextAt=now()+4e3,this.dressUp(),this.pointer(),this.arrive()}get own(){return this.
friend?.own||this.world.save.pets[this.id]}get name(){return this.own.name||this.pack.name}called(text2){return called(this.world.line(text2),this.pack.name,this.name)}get peckish(){
return hungry(this.own,this.world.settings)}get level(){return levelOf(this.own.xp)}get cell(){return this.world.unit*this.size}get high(){return(this.roof?this.pack.body.h:this.tall)*
this.cell}get crest(){return this.crestOf(this.pack.moves.fly.id)}crestOf(id){let dress=this.player.dress,p=this.pack;if(this.crested?.dress!==dress||this.crested.id!==id){let top2=p.
feet.y;for(let f=0;f<p.total(id);f+=3){let px=p.draw(id,f,dress);for(let y=0;y<top2;y++){let n=0;for(let x=0;x<p.W;x++)px[y*p.W+x]&&n++;n>2&&(top2=y)}}this.crested={dress,id,rows:p.
feet.y-top2+1}}return this.crested.rows*this.cell}get peak(){let{W:W6,feet,body:body2}=this.pack,px=alone(this.player.pic),[a,z]=[Math.max(0,Math.round(feet.x-body2.w/4)),Math.min(
W6-1,Math.round(feet.x+body2.w/4))],usual=Math.round(feet.y-this.high/this.cell);if(!px)return 0;for(let y=Math.max(0,usual-12);y<usual;y++){let n=0;for(let x=a;x<=z;x++)px[y*W6+x]&&
n++;if(n>5)return(usual-y)*this.cell}return 0}front(id,f){let p=this.pack,px=p.draw(id,f,this.player.dress),x=0;for(;x<p.feet.x&&!px.some((c,i)=>c&&i%p.W===x);)x++;return(p.feet.x-
x)*this.cell}get reach(){return(this.pack.body.reach??this.pack.body.w*.625)*this.cell}get lays(){return this.pack.body.lays?this.pack.body.lays*this.cell:this.reach}get half(){return this.
pack.body.w/2*this.cell}get ground(){return this.world.surface(this.on)||this.fallback()}get key(){return this.ground.key}get roof(){return!this.air&&!!this.ground.hang}fallback(){
let l=this.world.reach(this).filter(s=>!s.hang),free=l.filter(s=>this.world.roomy(this,s));for(let q of[free,l]){let s=q.find(x=>x.place===this.own?.place)||q.find(x=>!x.high);if(s)
return s}return this.world.surface("floor")}shelf(){let s=this.ground;return s.hang||s.high?this.world.reach(this).find(q=>!q.hang&&!q.high)||this.world.surface("floor"):s}range(s=this.
ground){let[l,r]=s.pad||[0,0],a=s.x0+this.half+l,b=s.x1-this.half-r;return a<b?[a,b]:[(s.x0+s.x1)/2,(s.x0+s.x1)/2]}homeX(s=this.ground){let[a,b]=this.range(s),mine=this.world.pets.
indexOf(this),row3=this.world.pets.slice(0,Math.max(0,mine)),along2=row3.length?row3.reduce((sum2,p)=>sum2+p.half*2+14*this.world.unit,this.half-row3[0].half):0,side2=this.world.settings.
side,at4=this.own.at;return at4!==null&&s.place===this.own.place?a+(b-a)*at4:side2==="middle"?clamp3((a+b)/2+along2,a,b):(side2==="auto"?this.world.homeSide(s.place):side2)==="left"?
Math.min(b,a+18+along2):Math.max(a,b-18-along2)}free(x,s=this.ground){let w=this.world;return w.covers(this,x,s)||w.crowded(this,x,s)?w.clear(this,s,x)??(s.key===this.key?this.room(
x):x):x}get bound(){return this.way?.key===(this.heading||this.on)?this.way.x:this.x}room(x=this.x){let[a,b]=this.range(),l=this.world.pets.filter(q=>q!==this&&!q.gone&&(q.heading||
q.on)===this.key),gap=at4=>l.reduce((n,q)=>Math.min(n,Math.abs(q.bound-at4)/(q.half+this.half)),BESIDE),best=clamp3(x,a,b),most2=gap(best);for(let d=8;most2<BESIDE&&d<b-a;d+=8)for(let at4 of[
x-d,x+d])at4>=a&&at4<=b&&gap(at4)>most2+.02&&(best=at4,most2=gap(at4));return best}async settle(){if(this.status!=="idle"||this.roof||this.air||this.world.spots.under(this))return;
let x=this.room(ROAM[this.world.settings.wander]>.2?this.x:this.homeX());Math.abs(x-this.x)>8&&await this.walk(x)}arrive(){let{called:called2}=this.friend||{};if(called2)return Object.
assign(this,{on:called2.surface.key,x:called2.x,y:called2.surface.y,heading:"",gone:!0,sink:1}),void this.loop(this.idle());let s=this.fallback();this.on=s.key,this.heading="",this.
x=this.free(this.homeX(s),s),this.y=s.y;let w=this.world,sly=this.aside&&!this.ledge(this.nearer)&&(w.settings.pets.length===1||w.last-w.born>5e3)&&Math.random()<.5;this.go(async()=>{
if(sly){let{x}=this,side2=this.nearer;this.x=this.past(side2),await this.peep(side2),await this.stride(x,Math.abs(x-this.x)>260&&this.pack.moves.run||this.pack.moves.walk),this.side=
0}else this.world.still||(this.y=s.y-120,this.air=!0,await this.fall(0,0,s.key));await this.act("hello")},"hello")}stay(){let s=this.ground,[a,b]=this.range(s);this.stray=0,this.world.
together.shared.moved(this),this.own.place=s.place,this.perched=now()+(s.high||s.hang?6e5:0),this.own.at=b>a?clamp3((this.x-a)/(b-a),0,1):0,this.world.store()}get invited(){return this.
asked||!!this.cast?.asked}get answers(){return this.invited||!!this.held||["tap","drop"].includes(this.busy)||this.pack.foods.some(f=>f.eat===this.player.id)}async go(fn,busy="act"){
if(this.parting&&busy!=="leave")return this.remove();this.heading="";let r=++this.run,dozing=this.asleep;if(this.moves=[],this.way=this.errand=null,this.letGo(),this.world.spots.dropped(
this,busy==="held"||busy==="thrown"),this.scene?.close(!0),this.scene=null,this.busy=busy,this.asked=this.world.sounds.clicked,this.clumsy=void 0,this.cast=null,this.part=null,this.
item=null,this.looks=null,this.hushed=!1,this.played&&this.costume(),this.asleep=!1,this.leaving=!1,this.root.classList.remove("pxm-asleep"),!(busy!=="held"&&(await this.recover(),
r!==this.run||(dozing&&!["tap","sleep","thrown","over"].includes(busy)&&await this.act("waking",{rate:1.5}),await this.world.spots.parts(this,busy),r!==this.run)))){try{await fn()}catch(e){
console.error("pixel mascots:",e)}r!==this.run||this.world.gone||(this.scene?.close(),this.scene=null,await this.recover(),this.busy="",this.cast=this.part=null,this.asked=!1,this.
nextAt=now()+pauseOf(this.world.settings.wander,this.world.pets.length)*1e3,this.status!=="idle"&&busy!=="work"?this.go(()=>this.work(),"work"):this.rest())}}wobble(k){let up=2+22*
k;this.root.animate?.([0,-up,0,-up*.4,0].map((y,i)=>({translate:`0 ${y}px`,rotate:`${[0,1.6,-1.6,.8,0][i]}deg`,transformOrigin:`${this.x}px ${this.y}px`})),{duration:420,easing:"ea\
se-out"})}letGo(){let h=this.holding,w=this.world;this.holding=null;for(let f of this.served||[])this.giveBack(f);if(this.served=null,!h||w.gone||this.dead)return;if(h.meal){!h.eats||
this.player.f<this.player.length/4?this.giveBack(h.meal):this.hadSnack(h.meal);return}if(h.carried?this.side||this.sink:h.using&&this.player.f>this.player.length*.7)return;let s=w.
surface(h.on||this.key);if(!s)return;this.player.on=!0;let t=w.things.drop(this,h.thing,{on:s.key,x:h.x??this.x+this.dir*this.lays,alt:h.x===void 0&&!w.still?this.pack.body.h*this.
cell*.38:0});t.known=h.known}async recover(){this.friend?.called?.waits||(this.size=this.flat=1,this.lane=this.row=0,this.player.bare=null,this.under=!1,this.air&&!this.world.water?.
holds(this)&&await this.fall(),this.gone&&(this.gone=!1,this.sink=1),this.side?await this.enter(this.side):this.sink&&(this.loop(this.idle()),await this.rise()))}_(p){let r=this.run;
return Promise.resolve(p).then(v=>r===this.run&&!this.world.gone?v:NEVER)}wait(ms){return this._(new Promise(ok2=>setTimeout(ok2,ms)))}over(ms,fn){return this._(new Promise(ok2=>{this.
moves.push({t0:now(),ms:this.world.still?1:ms,fn,ok:ok2}),this.world.wake?.()}))}every(tick){return this._(new Promise(ok2=>{this.moves.push({tick,ok:ok2}),this.world.wake?.()}))}get catchUp(){
return(this.scene||this.part)?.shared?60:4}each(frames){return this._(new Promise(ok2=>{this.moves.push({frames,ok:ok2}),this.world.wake?.()}))}has(state){return!!(this.roof?this.pack.
hang?.states[state]:this.pack.states[state])}pick(state){return state==="quiet"&&!this.quietly()?(this.roof&&this.pack.hang?.states.idle||this.pack.states.idle)[0]:one(this.roof&&this.
pack.hang?.states[state]||this.pack.states[state]||this.pack.states.idle)}brief(state){let{pack:pack3}=this,long=id=>pack3.total(id)/pack3.fps(id),all2=pack3.states[state]||[],least=Math.
max(4.5,Math.min(...all2.map(long))+.5),short=all2.filter(id=>long(id)<=least);return short.length?one(short):this.pick(state)}idle(){return this.pick(this.world.calm()||this.world.
together?.hush?.open?"quiet":"idle")}quietly(){return!!this.world.calm()&&!(this.scene||this.cast||this.part)}rest(){if(this.world.gone)return;let under2=this.world.spots.under(this);
under2?under2.rest(this):this.loop(this.idle())}loop(id,o={}){let had=o.item&&o.item===this.item;this.player.play(id,{dir:this.dir,...had&&{had,steady:!0},...this.empty(id===this.pack.
moves.carry?.id,o),cycles:0})}empty(holds2,o={}){return holds2&&!o.item&&this.pack.hands?{...o,item:lend(this.pack,"nothing")}:o}async play(id,o={}){this.nestles(id,o)&&await this.
nests(o)||(this.pack.chains?.[this.player.id]?.includes(id)||await this.away(),this.seen(id),await this._(this.player.play(id,{dir:this.dir,...o})))}nestles(id,o){let{spot:spot2}=this.
pack;return!!spot2&&(id===spot2.build||!!spot2.leads?.includes(id)&&!o.skip&&!o.item&&!["secret","group"].includes(this.busy))}async nests(o){let n=this.world.spots.of(this);if(n.on&&
(n.def.tools&&n.sitter?n.sitter===this:n.reached(this)))await n.enter(this);else if(!await n.build(this))return o.cycles??=4,!1;return o.cycles&&await this.wait(4e3),!0}away(){return this.
player.finish()?this._(new Promise(ok2=>{this.player.done=ok2})):this._()}reaction(on2,q,what){let l=this.pack.reacts?.filter(x=>x.on===on2&&(!x.of||x.of===q?.id||x.of===`${q?.id}:${what}`)&&
Math.random()<x.often&&(!x.if||this.pack.ok(x.if,this,q)));return l?.length?one(l):null}async respond(x,q){let stage2=this.scene=new Scene(this);await stage2._(x.play(stage2,q)),stage2.
close(),this.scene===stage2&&(this.scene=null),await this.recover()}act(state,o){let mine=this.pack.reacts&&!this.scene&&!this.cast&&!this.roof&&this.reaction(state);if(mine)return this.
_(this.respond(mine));let next=state==="waking"&&this.pack.wakes?.[this.player.id];if(next)return this.play(next,{skip:!0,...o});let id=this.cast&&!this.roof&&BRIEF.includes(state)?
this.brief(state):this.pick(state);return o=this.empty(["take","give"].includes(state),o),this.cast&&BRIEF.includes(state)&&(o={rate:clamp3(this.pack.total(id)/this.pack.fps(id)/3.2,
1,1.8),...o}),!this.scene&&!this.cast&&this.inwards(id),this.play(id,o)}get spread(){let p=this.pack,l=p.feet.x*this.cell,r=(p.W-p.feet.x)*this.cell;return p.faces<0?[l,r]:[r,l]}inwards(id){
let p=this.pack,{x0,x1}=this.view,room2=d=>d>0?x1-this.x:this.x-x0;p.turn!=="flip"||this.air||this.side||this.leaving||this.gone||this.item||id===p.states.takeoff?.[0]||room2(this.
dir)<this.spread[0]&&room2(-this.dir)>room2(this.dir)&&(this.dir=-this.dir)}proscenium(x,lo,hi,wide2){let[a,b]=this.range(),from=Math.max(a,lo),to=Math.min(b,hi),l=this.world.pets.
filter(q=>q!==this&&!q.gone&&(q.heading||q.on)===this.key),gap=at4=>l.reduce((n,q)=>Math.min(n,Math.abs(q.bound-at4)-q.half),wide2);if(from>=to)return x;let best=clamp3(x,from,to),
most2=gap(best);for(let d=8;most2<wide2&&d<to-from;d+=8)for(let at4 of[x-d,x+d])at4>=from&&at4<=to&&gap(at4)>most2+1&&(best=at4,most2=gap(at4));return best}async stage(x=this.x,id){
if(this.roof||this.air)return;let[front3,back7]=this.spread,[l,r]=this.pack.turn==="flip"?[front3,front3]:this.pack.faces<0?[front3,back7]:[back7,front3],{x0,x1}=this.view,at4=x0+l<
x1-r?clamp3(x,x0+l,x1-r):(x0+x1)/2,to=this.pack.stages?.[id]?this.proscenium(at4,x0+l,x1-r,Math.max(l,r)):at4===x?at4:this.free(at4);Math.abs(to-this.x)>5&&await this.walk(to),this.
inwards()}seen(id){this.world.watched[this.pack.id]?.has(id)&&this.world.count(this,"anim:"+id)}async walk(x,kind2){let s=this.ground,[a,b]=this.range(s);x=clamp3(x,a,b);let far3=Math.
abs(x-this.x);if(far3<5)return;if(await this.world.spots.out(this,Math.sign(x-this.x)),this.world.still){this.x=x;return}this.way={key:s.key,x};let P=this.pack,m=this.roof?P.hang.walk:
P.moves[kind2]||far3>260&&!kind2&&P.moves.run||P.moves.walk;await this.away(),await this.stride(x,this.cast&&!this.roof&&kind2!=="calm"?this.hurry(far3,m):m)}hurry(far3,m){let{walk,
run:run2,carry:carry2}=this.pack.moves,time=m2=>far3/(m2.speed*this.cell*this.pack.fps(m2.id)*(m2.rate||1));if(![walk,run2,carry2].includes(m))return m;m===walk&&run2&&time(m)>SOON&&
(m=run2);let k=clamp3(time(m)/SOON,1,7),legs=Math.min(k,3);return k>1?{...m,rate:(m.rate||1)*legs,speed:m.speed*k/legs}:m}slide(key,to){if(this.way?.key===key&&(this.way.x=to(this.
way.x,this.half)),this.held||this.air||this.on!==key)return;let x=this.x;this.x=to(x,this.half),this.scene?.busy?(this.moved=(this.moved||0)+Math.abs(this.x-x),this.moved>24&&this.
go(()=>this.back())):this.moved=0}speedUp(done2,left,through){let near6=clamp3(this.half*.9,12,60),k=(x,low)=>low+(1-low)*ease(clamp3(x/near6,0,1));return Math.min(k(done2,.45),through?
1:k(left,.5))}async stride(x,m){if(Math.abs(x-this.x)<1)return;this.dir=x>this.x?1:-1;let way=this.way={key:this.on,x},goal=()=>this.side||this.leaving||this.air?way.x:clamp3(way.x,
...this.range()),ice2=this.world.together.ice,from=this.x,slow=m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)<45*this.world.unit,even=m.ice||this.side||this.leaving,rate=m.rate||
1;for(let slips=!0;slips;)this.loop(m.id,{rate:rate*(m.ice||slow?1:this.speedUp(Math.abs(this.x-from),1/0)),item:this.item}),slips=!1,await this.each(n=>{let left=goal()-this.x,d=Math.
min(Math.abs(left),m.speed*this.cell*Math.min(n,this.catchUp));return this.x+=Math.sign(left)*d,m.ice?ice2.lay(this):slips=ice2.under(this),m.ice||this.player.pace(rate*this.speedUp(
Math.abs(this.x-from),left?Math.abs(left)-d:0,even||m.through)),slips||Math.abs(goal()-this.x)<1}),slips&&await ice2.slip(this);this.way===way&&(this.way=null);let r=this.run,at4=this.
x;setTimeout(()=>{r===this.run&&this.player.id===m.id&&!this.item&&!this.air&&!this.side&&!this.gone&&!this.leaving&&Math.abs(this.x-at4)<1&&this.rest()},150)}get aside(){return!this.
world.still&&!this.roof&&!this.air&&!!this.world.surface(this.on)&&this.world.mode()==="off"}get nearer(){return this.world.nearer(this.ground,this.x)}past(side2){let s=this.ground;
return side2>0?s.x1+this.half+10*this.cell:s.x0-this.half-10*this.cell}ledge(side2){return this.world.ledge(this.ground,side2)}loopLeap(){this.loop(this.item?this.pack.moves.carry.
id:this.pack.states.leap?this.pick("leap"):this.pick("air"),{item:this.item})}async exit(){let side2=this.nearer,m=this.pack.moves;if(await this.away(),this.ledge(side2)){await this.
leapOut(side2);return}this.side=side2,await this.stride(this.past(side2),this.item&&m.carry||this.parting&&m.leave||Math.abs(this.past(side2)-this.x)>260&&m.run||m.walk),this.gone=
!0,this.sink=1,this.side=0,this.x=clamp3(this.x,...this.range())}async leapOut(side2){let s=this.ground,P=this.pack,edge3=side2>0?s.x1:s.x0;this.leaving=!0;let wings=this.flies&&!this.
item,to=edge3-side2*(this.half*.5+(wings?this.runup:0));if((to-this.x)*side2>0&&await this.stride(to,P.moves.run&&Math.abs(edge3-this.x)>200?P.moves.run:P.moves.walk),this.dir=side2,
wings)await this.flap(this.outside(side2),Math.max(Math.min(this.sky,s.y),s.y-180));else{let vy=-560;this.loopLeap(),!this.item&&this.pack.states.leap&&await this.wait(420),this.leaving=
!1,this.air=!0,this.on="",await this.every(dt=>(vy+=GRAVITY2*dt,this.y+=vy*dt,this.x+=side2*210*dt,this.y>this.world.bottom(this.x)+this.high*1.3))}this.gone=!0,this.sink=1,this.land(
s,this.x)}async leapIn(side2){let s=this.ground,[a,b]=this.range(s),x1=side2>0?b-6:a+6,v=this.world.view(x1,s.y),x0=clamp3(x1+side2*(this.half+70),v.x0+this.half,Math.max(v.x0,v.x1-
this.half*2)+this.half),y0=this.world.bottom(x0)+this.high*1.2,item=this.item;if(this.sink=0,this.gone=!1,this.player.forget(),this.air=!0,this.on="",this.dir=-side2,this.flies&&!item)
this.y=Math.max(Math.min(v.y0+this.crest,s.y),s.y-180),this.x=this.outside(side2,v),await this.flap(x1,s.y);else{this.x=x0,this.y=y0,this.loop(item?this.pack.moves.carry.id:this.pick(
"air"),{item});let up=34*this.world.unit;await this.over(clamp3(300+Math.sqrt(y0-s.y)*24,460,1e3),t=>{let k=1-t;this.x=lerp(x0,x1,t),this.y=s.y-up*hill(Math.min(1,k*1.6))+(y0-s.y)*
Math.max(0,k*1.25-.25)**2})}this.land(s,x1),item||await this.touch()}get view(){return this.world.view(this.x,this.y)}get sky(){return this.view.y0+this.crest}outside(side2,{x0,x1}=this.
view){return side2>0?x1+this.half*2:x0-this.half*2}get flies(){return!!this.pack.moves.fly&&!this.world.still&&this.world.layer.clientHeight>this.crest*1.15}get runup(){let l=this.
pack.lifts;return l?.run===void 0?0:(l.at-l.run)*this.pack.moves.run.speed*this.cell}async flap(to,y,through=!1){let way=typeof to=="object"?to:{x:to},m=this.pack.moves.fly,l=this.
pack.lifts,s=this.air?null:this.ground;Math.abs(way.x-this.x)>4&&(this.dir=way.x>this.x?1:-1);let ahead=s&&(this.dir>0?s.x1-this.x:this.x-s.x0);await this.away(),this.leaving=!1,this.
air=!0,this.on="";let fast=this.cast?clamp3(Math.hypot(way.x-this.x,y-this.y)/(m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)*1.6)/SOON,1,2.6):1,up=!1,pace2=0;l&&s&&this.has("ta\
keoff")&&ahead>=this.runup?(this.act("takeoff",{rate:RUNUP}).then(()=>up&&this.loop(m.id,{rate:fast*(m.rate||1)})),await this.each(n=>{let f=this.player.f;return l.run!==void 0&&f>
l.run&&(this.x+=this.dir*this.pack.moves.run.speed*this.cell*Math.min(n,4)),f>=l.at}),up=!0,pace2=this.runup?this.pack.moves.run.speed*this.cell*this.pack.fps("takeoff")*RUNUP:0):this.
loop(m.id,{rate:fast*(m.rate||1)});let x0=this.x,y0=this.y,far3=Math.hypot(way.x-x0,y-y0),high=Math.min(60*this.world.unit,far3*.25),time=clamp3(far3/(m.speed*this.cell*this.pack.fps(
m.id)*(m.rate||1)*1.6*fast),up?1.3/fast:.5,5),push=Math.min(2.5,pace2*time/Math.max(1,Math.abs(way.x-x0)));await this.over(1e3*time,t=>{let k=ease(t);this.x=lerp(x0,way.x,t*t*(through?
2-t:3-2*t)+push*t*(1-t)**2);let line3=lerp(y0,y,k);this.y=Math.max(Math.min(this.sky,line3),line3-high*hill(k)+3*this.cell*Math.sin(t*far3*.03)*hill(t))}),up=!1}async enter(side2=0){
this.friend?.called&&(this.friend.called.waits=!1);let[a,b]=this.range(),to=clamp3(this.x,a,b),m=this.pack.moves;if(!side2&&this.ledge(this.nearer)){side2=this.nearer,await this.leapIn(
side2);let near6=110+this.half;await this.stride(side2>0?Math.max(to,b-near6):Math.min(to,a+near6),this.item?m.carry:m.walk),this.item||this.loop(this.idle());return}side2||(side2=
this.nearer,this.x=this.past(side2),!this.item&&!this.scene&&!this.asked&&this.status==="idle"&&Math.random()<PEEKS&&await this.peep(side2)),this.side=side2,this.sink=0,this.gone=!1;
let far3=150;await this.stride(side2>0?Math.max(to,b-far3):Math.min(to,a+far3),this.item?m.carry:m.walk),this.side=0,this.item||this.loop(this.idle())}async peep(side2){let s=this.
ground,m=this.pack.moves;this.side=side2,this.sink=0,this.gone=!1,await this.stride((side2>0?s.x1:s.x0)+side2*(this.pack.peeks??.1)*this.pack.body.w*this.cell,m.sneak&&!m.sneak.holds?
m.sneak:m.walk),this.dir=-side2,await this.play(this.pick("peek"))}corner(){let open=s=>this.world.exits(s,-1)||this.world.exits(s,1);return this.aside?[this.ground,...this.world.reach(
this).filter(s=>!s.hang&&!s.high)].find(open):null}lurk(s){this.go(async()=>{s.key!==this.on&&await this.jump(s,clamp3(this.x,s.x0,s.x1));let out2=d=>this.world.exits(this.ground,d),
side2=out2(this.nearer)?this.nearer:-this.nearer,back7=this.x;if(!out2(side2))return;let m=this.pack.moves;this.side=side2,await this.stride(this.past(side2),Math.abs(this.past(side2)-
this.x)>260&&m.run||m.walk),await this.wait(500+Math.random()*900),await this.peep(side2),Math.random()<.35&&(await this.stride(this.past(side2),m.walk),await this.wait(400+Math.random()*
600),await this.peep(side2));let far3=this.half+60+Math.random()*160,[a,b]=this.range(s);await this.stride(side2>0?Math.max(a,Math.min(back7,b-far3)):Math.min(b,Math.max(back7,a+far3)),
m.walk),this.side=0})}duck(behind2){if(!behind2&&this.aside&&!this.sink)return this.exit();let a=this.sink;return this.air=!1,this.over(340*(1-a),t=>{this.sink=lerp(a,1,t)}).then(v=>(this.
gone=!0,v))}rise(behind2){if(!behind2&&this.aside&&this.sink===1)return this.enter();let a=this.sink;return this.gone=!1,this.over(340*a,t=>{this.sink=lerp(a,0,t)})}strikes(from,to){
let f=this.pack.quakes?.[this.player.id];f===void 0||f<from||f>to||this.roof||this.air||this.sink||this.side||this.held||this.world.quake(this,this.pack.heavy||.5,!0)}async fall(vx=0,vy=0,onto=null,wings=1/0){
let w=this.world,was=this.on;if(onto===!1?onto="":onto||=this.air?this.hopped:this.on&&!this.ground.hang?this.on:"",this.hopped=onto,this.jumps="",this.air=!0,this.side=0,this.on="",
w.still){this.land(this.fallback(),this.x);return}this.loop(this.pick("air"));let bounced=!1,flies3=!1,slides=0,under2=null,hurt=!1,s=null,hard=Math.sqrt(3*GRAVITY2*this.high),weight=p=>p.
pack.heavy||0,bulk=p=>p.pack.body.w*p.pack.body.h,solid=q=>weight(q)>weight(this)||weight(q)===weight(this)&&bulk(q)>bulk(this)*1.4,crash=this.busy!=="thrown"&&!this.scene&&!this.cast;
if(await this.every(dt=>{let before2=this.y,low=w.bottom(this.x),{x0,x1}=this.view;vy+=GRAVITY2*dt,this.y+=vy*dt,this.x+=vx*dt;let q=crash&&!under2&&!hurt&&vy>hard*.45&&this.below(
before2);if(q){let d=this.x<q.x?-1:1;if(solid(q))return hurt=!0,this.y=q.y-q.high,vy=-Math.max(hard*.35,vy*.45),vx=d*(q.half+this.half)*1.6,w.sounds.effect("boing",{x:this.x,loud:.7}),
q.busy||q.go(()=>q.act(q.has("unmoved")?"unmoved":"land")),!1;under2={pet:q,off:!1},q.flat=.99,q.go(()=>q.flatten(under2),"thrown")}(this.x<x0+this.half||this.x>x1-this.half)&&(Math.
abs(vx)>900&&this.meet("wall"),this.x=clamp3(this.x,x0+this.half,Math.max(x0+this.half,x1-this.half)),vx*=-.45);let home=onto&&w.surface(onto);if(home){let[a,b]=this.range(home);(this.
x<a||this.x>b)&&(this.x=clamp3(this.x,a,b),vx*=-.45)}if(this.y<-this.pack.body.h*this.cell*1.5&&vy<-200&&this.meet("space"),s=w.standing(this).filter(q2=>!q2.hang&&(!home||q2.key===
onto)&&this.x>=q2.x0-4&&this.x<=q2.x1+4&&before2<=q2.y+3&&this.y>=q2.y).sort((a,b)=>a.y-b.y)[0]||null,!s&&this.y<low)return flies3=vy>wings&&!this.met&&this.y>this.high*1.3&&this.above()>
this.high*.8;if(this.y=s?s.y:low,under2&&!under2.off){let far3=(under2.pet.half+this.half)*1.15,[a,b]=this.range(s||w.surface("floor",this.x)),d=this.x<under2.pet.x?-1:1,to=this.x+
d*far3<a||this.x+d*far3>b?-d:d;return under2.off=!0,bounced=!0,w.sounds.effect("thump",{x:this.x,loud:.9}),weight(this)&&w.quake(this,weight(this)*Math.min(1,(vy/hard)**2),!1,s?.key||
"floor"),vy=-hard*.6,vx=to*far3*GRAVITY2/(-2*vy),!1}if(s&&Math.abs(vx)>Math.max(90,vy*.2)&&w.together.ice.at(s,this.x))return slides=vx*(.45+.55*Math.abs(vx)/Math.hypot(vx,vy)),!0;
let force=weight(this)*Math.min(1,(vy/hard)**2);return force>.04&&!bounced&&w.quake(this,force,!1,s?.key||"floor"),vy<hard||bounced?!0:(bounced=!0,w.sounds.effect("thump",{x:this.x,
loud:.6}),vy*=-.22,vx*=.4,!1)}),flies3){await this.remember(vx,vy);return}if(s)this.land(s,this.x);else{let f=w.surface("floor",this.x);if(this.x<f.x0-this.half||this.x>f.x1+this.half)
return this.climb(f);this.land(f,this.x)}was&&was!==this.on&&(this.stray=now()+5e3+Math.random()*9e3),slides?await this.glide(slides):await this.touch(),hurt&&await this.act(this.has(
"woozy")?"woozy":"failed"),!s&&!w.standing(this).includes(this.ground)&&await this.jump(this.fallback())}async climb(s){let side2=this.x>s.x1?1:-1,vy=700;await this.every(dt=>(vy+=
GRAVITY2*dt,this.y+=vy*dt,this.y>this.world.bottom(this.x)+this.high*1.3)),this.gone=!0,this.sink=1,this.land(s,clamp3(side2>0?s.x1:s.x0,...this.range(s))),await this.wait(400),await this.
enter()}below(before2){return this.world.pets.find(q=>q!==this&&!(q.held||q.air||q.silent||q.roof||q.gone||q.sink||q.side||q.dead)&&before2<=q.y-q.high*.75&&this.y>=q.y-q.high*.85&&
Math.abs(q.x-this.x)<(q.half+this.half)*.55)}async flatten(by){this.loop(this.pick("scared")),await this.over(80,t=>this.flat=1-.68*t);let t0=now();await this.every(()=>by.off||now()-
t0>1500),await this.wait(450),this.world.sounds.effect("boing",{x:this.x,loud:.6,pitch:1.2}),await this.over(520,t=>this.flat=1-.68*Math.cos(t*11)*(1-t)**2),this.flat=1,this.world.
count(this,"squashed"),await this.act(this.has("woozy")?"woozy":"failed"),await this.back()}async glide(v){let w=this.world,s=this.ground,u=w.unit,lies2=this.pack.glide,hit=new Set(
[this]),weight=p=>p.pack.heavy||0,t0=now(),sound=0,trail=0,over6=!1;this.dir=Math.sign(v);let up=lies2&&this.player.play(this.pick("slip"),{dir:this.dir,at:lies2[0],stay:lies2});if(lies2||
this.loop(this.pick("air")),w.together.ice.at(s,this.x)&&w.together.ice.spray(this,12,this.dir),await this.every(dt=>{let icy=w.together.ice.at(s,this.x),slow=(icy?95:520)*u*dt,ends2=w.
surface(s.key)||s;icy&&now()>sound&&(w.sounds.effect("ice",{x:this.x,loud:clamp3(Math.abs(v)/900,.25,.8),pitch:.8+Math.abs(v)/2500}),sound=now()+420),icy&&now()>trail&&(w.together.
ice.spray(this,2,-this.dir),trail=now()+70),this.x+=v*dt,v=Math.abs(v)<=slow?0:v-Math.sign(v)*slow;for(let p of w.pets){if(hit.has(p)||p.key!==s.key||p.held||p.air||p.roof||p.gone||
p.sink||p.side||p.silent)continue;let far3=(p.x-this.x)*Math.sign(v);if(far3<0||far3>(p.half+this.half)*.8||Math.abs(v)<60)continue;hit.add(p);let k=weight(p)>weight(this)?.4:.8,push=v*
k;v*=1-k*.75,w.sounds.effect("thump",{x:p.x,loud:.6}),p.go(async()=>{await p.glide(push),await p.back()},"thrown")}for(let l of w.littles)!l.lift&&!l.leaving&&l.surface===s.key&&Math.
abs(l.x-this.x)<this.half&&l.hop(18);let[a,b]=[ends2.x0,ends2.x1],side2=Math.sign(v);if(this.leaving=!!side2&&this.ledge(side2),side2&&(side2<0?this.x<a-6:this.x>b+6)&&this.ledge(side2))
return over6=!0;if(!this.ledge(side2)||!side2){let[l,r]=this.range(ends2);(this.x<l&&v<0||this.x>r&&v>0)&&(v*=-.45),this.x=clamp3(this.x,l,r)}return!v||now()-t0>6e3}),this.leaving=
!1,this.world.count(this,"slipped"),over6){this.stray=now()+5e3+Math.random()*9e3,await this.fall(v,0,!1);return}if(this.x=clamp3(this.x,...this.range()),!up)return this.touch();await this.
wait(250),this.player.go(),await this._(up)}above(){let l=this.world.standing(this).filter(s=>!s.hang&&this.x>=s.x0&&this.x<=s.x1&&s.y>=this.y);return Math.min(this.world.bottom(this.
x),...l.map(s=>s.y))-this.y}async remember(vx,vy){let w=this.world,m=this.pack.moves.fly,{lines:lines2}=this.pack.recalls,t0=now();Math.abs(vx)>60&&(this.dir=Math.sign(vx)),this.loop(
m.id,{rate:1.8}),await this.every(dt=>{vy+=(-110*w.unit-vy)*Math.min(1,dt*9),vx*=Math.exp(-dt*3);let{x0,x1}=this.view;return this.y=Math.max(this.y+vy*dt,Math.min(this.y,this.sky)),
this.x=clamp3(this.x+vx*dt,x0+this.half,x1-this.half),now()-t0>650}),lines2&&this.say(one(lines2),null,2200),this.loop(m.id);let l=w.standing(this).filter(s2=>!s2.hang),stays=w.settings.
wander==="none",below=l.filter(s2=>this.x>=s2.x0&&this.x<=s2.x1&&s2.y>=this.y).sort((a,b)=>a.y-b.y)[0],s=stays&&below||one(l)||this.fallback();await this.wing(s,this.free(this.x+this.
dir*(stays?40:90+Math.random()*260),s))}async wing(s,x){let way=this.way={key:s.key,x:clamp3(x,...this.range(s))};this.heading=s.key,await this.flap(way,s.y),this.land(this.world.surface(
s.key)||s,way.x),this.way=null,await this.touch(this.pack.states.touchdown?"touchdown":"land")}async pane(){let w=this.world,p=this.pack.pane,s=this.ground,{x0,x1}=this.view,far3=side3=>side3>
0?x1-this.x:this.x-x0,l=[-1,1].filter(side3=>far3(side3)>this.half*5),side2=l.length?one(l):far3(1)>far3(-1)?1:-1,wall2=()=>side2>0?this.view.x1:this.view.x0,touching=(id,f)=>wall2()-
side2*this.front(id,f),top2=Math.min(this.sky,s.y);await this.flap(touching(this.pack.moves.fly.id,0),clamp3(s.y-(60+Math.random()*60)*w.unit,top2,s.y),!0),this.dir=side2;let v=0,under2=null;
if(this.play(p.hit,{stay:[p.round,this.pack.total(p.hit)-1]}),await this.each(n=>{if(this.player.id!==p.hit)return!0;let f=Math.floor(this.player.f),y=this.y;return this.x=touching(
p.hit,f),f<p.slide?!1:(this.y+=v=Math.min(2*this.cell,v+.1*this.cell*n),under2=w.standing(this).filter(q=>!q.hang&&this.x>=q.x0-4&&this.x<=q.x1+4&&y<=q.y+3&&this.y>=q.y).sort((a,b)=>a.
y-b.y)[0],!!under2||this.y>w.bottom(this.x)-4*this.cell)}),!under2)await this.fall(0,60,!1);else{let room2=Math.max(...p.after.flatMap(id=>Array.from({length:this.pack.total(id)},(_,f)=>this.
front(id,f)))),[a,b]=p.hop,from=null;this.y=under2.y;let over6=this.play(p.off);await this.each(()=>{if(this.player.id!==p.off)return!0;let f=Math.floor(this.player.f);if(under2=w.
surface(under2.key)||under2,this.y=under2.y,f<a){let x=touching(p.off,f);return this.x=side2>0?Math.min(this.x,x):Math.max(this.x,x),!1}from??=this.x;let clear=clamp3(wall2()-side2*
(room2+3*this.cell),...this.range(under2));return this.x=from+(clear-from)*clamp3((f-a)/(b-a),0,1),f>=b}),this.land(under2,this.x),await over6}for(let id of p.after.slice(0,-1))await this.
play(id);p.lines&&this.say(one(p.lines),null,3200),this.dir=side2,await this.play(p.after.at(-1))}async mishap(){let stage2=this.scene=new Scene(this);await stage2._(this.pack.mishap.
play(stage2))}async drop(){if(this.world.still){let to=this.fallback();this.land(to,this.free(this.homeX(to),to));return}await this.fall(),this.world.standing(this).some(q=>q.key===
this.key)||await this.jump(this.fallback())}touch(state="land"){return this._(Promise.race([this.act(state,{rate:1.5}),this.wait(1200)]))}land(s,x=this.x){let[a,b]=this.range(s);this.
on!==s.key&&(this.since=now()),this.on=s.key,this.hopped="",this.stray=0,this.perch=0,this.heading="",this.jumps="",this.air=!1,this.side=0,this.x=clamp3(x,a,b),this.y=s.y}async near(s,x){
let w=this.world,seen3=new Set,far3=(m,n)=>Math.abs(m-n)>Math.max(160,this.half*2.6);for(;;){let g=this.ground;if(s=w.surface(s.key),!s)return null;if(s.key===g.key)return await this.
walk(x),null;if(!far3(clamp3(x,...this.range(s)),this.x))return x;if(this.roof){await this.down();continue}let at4=clamp3(x,...this.range(g)),to=clamp3(at4,...this.range(s));if(seen3.
add(g.key),far3(at4,to)){let floors2=w.surfaces().filter(q=>q.place==="floor"&&!seen3.has(q.key)&&q.key!==s.key),off=(q,n2)=>Math.max(q.x0-n2,n2-q.x1,0),[m,n]=[Math.min(at4,to),Math.
max(at4,to)],via=g.place==="floor"?floors2.filter(q=>q.x1>m&&q.x0<n).sort((p,q)=>off(p,at4)-off(q,at4))[0]:floors2.sort((p,q)=>off(p,this.x)-off(q,this.x))[0];if(via){await this.jump(
via,clamp3(at4,via.x0,via.x1));continue}}if(await this.walk(at4),this.key===g.key)return to}}onward(){let to=this.way?.x??this.x,e=this.errand;return()=>{let s=e&&this.world.surface(
e.key);return s?this.jump(s,e.x):this.walk(to)}}async jump(s,x,{anim,high,seat,on:on2}={}){if(!s)return;let end=x;if(!anim&&seat===void 0&&high===void 0&&!this.flies&&!this.world.still&&
this.on&&s.key!==this.key){let first=!this.errand;if(first&&(this.errand={key:s.key,x:end??this.x}),x=await this.near(s,x??this.x),first&&(this.errand=null),s=this.world.surface(s.
key),x===null||!s)return}let[a,b]=this.range(s),x0=this.x,y0=this.roof?this.y+this.pack.body.h*this.cell:this.y,hang=!!s.hang;x=clamp3(x??this.x,a,b);let sit=()=>{seat&&(this.perch=
seat,this.y-=seat,on2||this.world.spots.sits(this))};if(this.world.still){this.land(s,x),sit();return}let way=this.way={key:s.key,x};if(this.heading=s.key,await this.away(),Math.abs(
x-x0)>4&&(this.dir=x>x0?1:-1),this.flies&&!anim&&!hang&&seat===void 0&&(Math.abs(x-x0)>220||y0-s.y>90)){await this.wing(s,x);return}this.air=!0,this.on="";let id=anim||(hang?this.pack.
hang.up:this.pick("air"));this.jumps=anim?"":id,this.loop(id),anim||this.world.sounds.cue(this,"hop");let y1=hang?s.y+this.pack.body.h*this.cell:s.y-(seat||0),up=hang?10:high??Math.
max(46,(y0-y1)*.25+46);await this.over(1e3*clamp3(Math.hypot(x-x0,y1-y0)/700,.42,1),t=>{this.x=lerp(x0,way.x,t),this.y=lerp(y0,y1,t)-up*hill(t)}),this.land(this.world.surface(s.key)||
s,way.x),this.way=null,sit(),hang?await this.act("tap"):!anim&&seat===void 0&&(this.pack.heavy&&this.world.quake(this,this.pack.heavy*.5),await this.touch()),end!==void 0&&Math.abs(
clamp3(end,a,b)-x)>4&&await this.walk(end)}async down(){this.roof&&await this.fall()}react(status){let was=this.status;if(status===was||(this.status=status,status==="tool"&&(this.tooled=
!0),this.turned=now()+Math.random()*450,was==="idle"&&(this.alert=this===this.world.pets[0]),this.held||(this.busy==="moment"||this.busy==="secret")&&status!=="waiting")||this.world.
newyear?.on&&this.busy==="group"&&status!=="waiting"||this.busy==="over"&&status!=="waiting")return;if(status==="idle"){this.busy==="work"&&this.go(async()=>{was==="subagents"&&await this.
act("thanks")});return}if(this.busy==="work"&&status!=="waiting"&&was!=="waiting"||this.busy==="act"&&was!=="idle"&&status!=="waiting")return;let sat=this.busy==="mind";this.go(async()=>{
sat&&status!=="waiting"&&await this.world.company.nod(this),await this.work()},"work")}get doing(){return this.tooled&&["thinking","writing"].includes(this.status)?"tool":this.status}turnTo(t){
let r=this.round;this.busy!=="work"||!r||r.state===this.doing||t<r.until||t<this.turned+250||(this.round=null,r.pacing?this.way&&(this.way.x=this.x):this.player.finish()||this.player.
settle(!0))}async pace(){let{world:w,ground:s,pack:P}=this,[a,b]=this.range(s),far3=this.half*3,ends2=[-1,1].map(d=>{let x=this.x;for(let q=x+d*12;q>=a&&q<=b&&Math.abs(q-this.x)<=far3&&
!(w.covers(this,q,s)||w.crowded(this,q,s));q+=d*12)x=q;return x});if(w.still||this.roof||ends2[1]-ends2[0]<this.half*1.5)return!1;let round7=this.round;round7.pacing=!0,this.seen("\
pace");let i=ends2[1]-this.x>this.x-ends2[0]?1:0;for(let n=0;n<3&&this.round===round7&&(await this.stride(clamp3(ends2[i],...this.range()),P.pace),this.round===round7);n++,i=1-i)this.
loop(this.pick("quiet")),await this.wait(350);return!0}async glance(what){let id=this.pack.watches?.[what]?.[0];id&&this.pack.anims[id]&&!this.roof&&await this.play(id,{rate:clamp3(
this.pack.total(id)/this.pack.fps(id)/1.6,1,2.4)})}wince(){this.busy!=="work"||this.air||now()<(this.winced||0)||!this.pack.watches?.ouch||(this.winced=now()+8e3,this.go(()=>this.glance(
"ouch")))}async work(){this.alert&&(this.alert=!1,this.status!=="waiting"&&await this.glance("notice"));for(let last="";this.status!=="idle";){let now_=this.doing;now_==="tool"&&(this.
tooled=!1),this.has(now_)||await this.down(),now_==="subagents"&&last!==now_&&await this.act("calling"),last=now_;let P=this.pack,id=this.pick(now_),once=P.total(id)/P.fps(id),each=(P.
total(id)-P.intro(id)-P.outro(id))/P.fps(id);if(this.round={state:now_,until:now()+Math.max(1600,P.intro(id)/P.fps(id)*1e3+1200)},id==="pace"&&P.pace){await this.pace()||await this.
play(P.states[now_].find(x=>x!==id),{cycles:2});continue}this.inwards(id),await this.play(id,{cycles:P.anims[id].once?1:Math.max(1,Math.round((5-once)/each)+1)})}}async back(){this.
status!=="idle"&&(this.busy="work",await this.work())}moment(kind2,news){if(this.pack.states[kind2]){if(this.held||this.air){this.owed={kind:kind2,news,till:now()+8e3};return}this.
owed=null,this.go(async()=>{this.has(kind2)||await this.down(),await this.act(kind2),news&&(this.say(news),await this.wait(600)),await this.back()},"moment")}}get ducks(){return this.
world.mode()==="peek"&&!!this.pack.states.over&&this.status!=="waiting"&&!this.roof&&!this.held&&!this.air&&!this.gone&&!this.side}duckDown(){this.go(async()=>{await this.away(),this.
loop(this.pick("over")),await this.every(()=>!this.ducks),await this.away(),await this.back()},"over")}think(t){let w=this.world,s=w.settings;if(this.held||this.air||w.water?.has(this))
return;if(this.owed&&!["drop","thrown"].includes(this.busy)){let{kind:kind2,news,till}=this.owed;if(this.owed=null,t<till)return this.moment(kind2,news)}this.turnTo(t);let there=w.
surface(this.on),story=["secret","moment"].includes(this.busy);if(this.lostAt=this.on&&!there?this.lostAt||t:0,this.on&&!w.standing(this).some(q=>q.key===this.on)&&(!story||!there&&
t-this.lostAt>250)){let to=this.fallback();if(!there&&(this.gone||this.sink||this.side)){this.on=to.key,this.x=clamp3(this.x,...this.range(to)),this.go(()=>this.back());return}if(to.
key!==this.on){this.go(async()=>{w.surface(this.on)?await this.jump(to):await this.drop()});return}}if(this.ducks&&(["","work","sleep","mind"].includes(this.busy)||w.spots.rests(this)))
return this.duckDown();if(!this.asleep&&t-(this.ate??=t)>=6e4&&(this.ate=t,this.own.empty<HUNGRY&&(this.own.empty++,w.store())),!this.busy&&this.status==="idle"&&!this.roof&&w.together.
attend(this))return;let out2=this.busy||this.status!=="idle"||this.roof||t<(this.outAt||0)?void 0:w.together.inMiddle(this);if(this.pressed=out2===void 0?0:this.pressed||t,this.pressed&&
t<this.pressed+w.together.patience(this,out2))return;if(out2!==void 0){this.outAt=t+1500,this.pressed=0,this.go(async()=>{await this.wait(Math.random()*500),await this.walk(out2),this.
loop(this.idle())});return}if(w.together.shared.think(this)||w.spots.thinks(this,t)||this.makeWay(t)||this.busy||this.status!=="idle")return;if(this.food){this.go(()=>this.dine());
return}if(t<this.nextAt)return;if(s.sleep&&t-w.touched>s.sleep*6e4){if(!w.calm()&&!w.still&&!w.together.hush?.open&&w.together.rouse(this))return;this.sleep();return}if(this.nextAt=
t+2e3,w.calm()||w.still||w.together.hush?.open||w.together.show(this))return;let roam=ROAM[s.wander],lost=this.stray&&t>this.stray,old=one([...w.things.set].filter(q=>!q.by&&q.surface===
this.key&&t-q.born>15e3));if(lost){let l=w.reach(this).filter(q=>q.key!==this.on&&!q.hang),to=roam>0?one(l.filter(q=>w.roomy(this,q)))||one(l):this.fallback();if(this.stray=0,to&&to.
key!==this.on){this.go(()=>this.jump(to,roam>0?this.x:this.free(this.homeX(to),to)));return}}let due4=this.due(t);if(due4){due4.tried=t,this.use(due4);return}if(!w.together.showing(
this)&&((w.odds.due("fresh")||w.odds.due("egg"))&&this.secret()||roam>0&&w.odds.due("scene")&&w.together.any(this)))return;let p=Math.random(),corner=null,may=(chance2,ok2=!0)=>ok2?
(p-=chance2,p<0):!1;this.peckish&&this.has("hungry")&&w.odds.t>=(this.begs??=w.odds.t+HUNGER*60*Math.random())?(this.begs=w.odds.t+HUNGER*60,this.go(()=>this.act("hungry"))):may(SMALL.
fetch,w.things.size<s.things)?this.fetch():may(SMALL.old,!!old)?this.use(old):may(SMALL.lurk,roam>0&&!!(corner=this.corner()))?this.lurk(corner):may(SMALL.stroll,roam>0)?this.stroll(
roam):this.idly()}due(t){let w=this.world,wait=Math.min(75e3,(w.settings.tidy||5)*3e4);return[...w.things.set].find(q=>{let age=t-q.born,here=q.surface===this.key;return q.by||age<
wait||t-(q.tried||0)<15e3||!w.surface(q.surface)?!1:q.pet===this?here||w.reach(this).some(s=>s.key===q.surface):here&&age>wait*1.5})}makeWay(t){if(this.busy&&!["work","sleep","hell\
o","mind"].includes(this.busy)||this.gone||this.passing===this.run)return this.inWay=0,!1;if(t-(this.lookedAt||0)<600)return!1;this.lookedAt=t;let w=this.world,s=this.ground;if(!w.
covers(this,this.x,s)&&!(this!==w.pets[0]&&w.crowded(this,this.x,s)))return this.inWay=0,!1;if(this.inWay||=t,t-this.inWay<600)return!1;let x=w.clear(this,s),full=this!==w.pets[0]&&
!w.roomy(this,s);if(this.inWay=x===void 0?t+8e3:0,(x===void 0||full)&&!s.hang){let to=w.reach(this).find(q=>q.key!==s.key&&!q.hang&&w.roomy(this,q)&&w.clear(this,q,this.x)!==void 0);
if(to)return this.go(async()=>{await this.jump(to,w.clear(this,to,this.x)),await this.back()}),!0}return x===void 0||Math.abs(x-this.x)<5?!1:(this.go(async()=>{await this.walk(x),await this.
back()}),!0)}idly(){let foe=!this.roof&&foeNear(this);foe&&(this.dir=foe.x<this.x?1:-1);let mine=!this.roof&&this.reaction("idle");if(mine)return void this.go(()=>this.respond(mine));
let l=Object.values(this.pack.moments||{});!l.length||this.roof||Math.random()<.85?this.go(()=>this.act(!this.roof&&this.wintry&&Math.random()<.2?"snowy":"moment")):this.go(async()=>{
let stage2=this.scene=new Scene(this);await stage2._(one(l)(stage2))})}suits(list2){let cold=id=>["winter","christmas"].includes(this.pack.wear.find(x=>x.id===id)?.season);return has2(
this.wears,list2)||list2.some(cold)&&String(this.wears).split("+").some(cold)}get wintry(){return!!this.pack.states.snowy&&this.world.settings.season&&isWinter(new Date)}sleep(){this.
go(async()=>{let pal=!this.roof&&this.world.settings.wander!=="none"&&!this.world.spots.under(this)&&friendNear(this);pal&&Math.random()<.8&&await this.joins(pal);let inside2=this.
world.spots.under(this),bed=!this.roof&&!inside2&&this.has("bedtime")&&Math.random()<.5;bed&&await this.act("bedtime"),this.asleep=!0,this.root.classList.add("pxm-asleep"),this.loop(
bed?this.pack.states.asleep[0]:this.pick("asleep"),inside2?{laid:!0}:{}),await NEVER},"sleep")}async joins(q){let w=this.world,far3=(this.half+q.half)*1.02,side2=this.x<q.x?-1:1,[a,
b]=this.range(),x=[side2,-side2].map(d=>q.x+d*far3).find(x2=>x2>=a&&x2<=b&&!w.covers(this,x2,this.ground)&&w.pets.every(o=>o===this||o===q||o.key!==this.key||Math.abs((o.bound??o.x)-
x2)>(o.half+this.half)*.9));return x===void 0?!1:(await this.walk(x),this.dir=q.x<this.x?-1:1,!0)}stroll(k){this.go(async()=>{let pal=!this.roof&&Math.random()<.4&&friendNear(this);
if(pal&&Math.abs(pal.x-this.x)>(this.half+pal.half)*1.2&&await this.joins(pal))return this.act("quiet");if(this.pack.pane&&this.flies&&!this.roof&&k>.3&&Math.random()<this.pack.pane.
odds)return this.pane();let oops=this.pack.mishap;if(oops&&!this.world.still&&!this.roof&&!this.item&&k>.3&&allowed(oops,this.level)&&Math.random()<oops.odds)return this.mishap();let w=this.
world,others2=now()<this.perched?[]:w.reach(this).filter(s2=>s2.key!==this.on&&(s2.hang||w.roomy(this,s2))),up=others2.filter(s2=>s2.high||s2.hang),far3=this.flies||this.pack.hang?
.3:.15;if(others2.length&&Math.random()<(k===1?.4:k>.4?Math.max(.24,far3):.08)+(now()-this.since>6e4?k*.8:0)){let l=up.length&&Math.random()<.6?up:others2,to=one([...new Set(l.map(
s3=>s3.place))]),s2=one(l.filter(s3=>s3.place===to));this.has("edge")&&!s2.hang&&s2.y>this.ground.y+40&&await this.peer(s2),await this.jump(s2,clamp3(this.x,s2.x0,s2.x1)),(s2.high||
s2.hang)&&(this.perched=now()+9e4+Math.random()*18e4)}let s=this.ground,[a,b]=this.range(s),home=this.homeX(s),x=home;for(let i=0;i<8&&(Math.abs(x-this.x)<60||w.covers(this,x,s));i++)
x=clamp3(home+(Math.random()-.5)*2*(b-a)*k,a,b);let odd=Object.keys(this.pack.moves).filter(m=>{let q=this.pack.moves[m];return!["walk","run","carry"].includes(m)&&!q.hidden&&allowed(
q,this.level)&&(!q.wear||this.suits(q.wear))});await this.walk(this.free(x),this.roof||!odd.length||Math.random()<.7?void 0:one(odd))})}async peer(s){let[a,b]=this.range(),side2=Math.
abs(this.x-a)<Math.abs(this.x-b)?-1:1;(side2>0?this.ground.x1:this.ground.x0)===clamp3(side2>0?this.ground.x1:this.ground.x0,s.x0,s.x1)&&(await this.walk(side2>0?b:a),this.dir=side2,
await this.play(this.pick("edge")))}muted(id){return this.own.secrets.includes(id)&&this.world.settings.muted.includes(`${this.pack.id}:${id}`)}dressed(s){return!s.reward||this.suits(
s.wear)}secrets(){let w=this.world;return this.pack.secrets.filter(s=>!s.on&&!this.muted(s.id)&&allowed(s,this.level)&&(!s.wear||this.suits(s.wear))&&(!s.needs||s.needs!=="ceiling"||
w.above(this.x)))}secret(id,turn2){let w=this.world,name=`egg:${this.id}:`,seen3=w.save.pets[this.pack.id]?.secrets||[],unseen=s2=>!seen3.includes(s2.id),s=id&&this.pack.secrets.find(
x=>x.id===id),fresh=!1;if(!id){let all2=this.secrets();if(fresh=!this.friend&&w.odds.due("fresh")&&all2.some(unseen),!fresh&&!w.odds.due("egg"))return!1;let l=w.odds.fresh(name,all2.
filter(x=>unseen(x)===fresh),x=>x.id);turn2=w.together.turn(this,l),s=turn2?.egg||one(l)}return s?(fresh&&w.odds.tried(),w.odds.took("egg",name+s.id,!!id),this.go(async()=>{this.roof&&
!s.anywhere&&await this.down(),s.byHand||await this.stage(w.crowded(this,this.x,this.ground)?this.free(this.x):this.x,s.id);let stage2=this.scene=new Scene(this),found=()=>{if(!stage2.
open)return;let first=!this.friend&&unseen(s);w.found(this,s),first&&w.odds.learnt()},soon=s.byHand?0:setTimeout(found,5e3);stage2.found=found,stage2.secret=s,id&&(turn2||=w.together.
chance(this,s)),turn2||w.together.onStage(this,stage2),turn2&&await stage2._(w.together.twist(stage2,turn2))||await(typeof s.play=="function"?stage2._(s.play(stage2)):this.play(s.play||
s.id)),clearTimeout(soon),s.byHand||found(),!id&&!s.byHand&&await w.stories.follow(this,s.id)},"secret"),this.asked||=!!id,!0):!1}special(id){let a=this.pack.acts?.find(x=>x.id===id);
a&&(this.go(async()=>{await this.down(),await this.stage();let stage2=this.scene=new Scene(this);typeof a.play=="function"?await stage2._(a.play(stage2)):await this.play(a.play),this.
world.wishes?.saw(this,`act:${id}`)}),this.asked=!0)}meet(what){let s=this.pack.secrets.find(x=>x.on===what);s&&allowed(s,this.level)&&!this.muted(s.id)&&(this.met=s,this.world.found(
this,s))}trick(){let l=this.own.secrets.filter(id=>{let s=this.pack.secrets.find(x=>x.id===id);return!this.muted(id)&&!s.on&&this.dressed(s)});l.length&&Math.random()<.5?this.secret(
one(l)):this.idly()}coin(text2){this.go(async()=>{await this.down();let w=this.world,far3=(this.pack.coinAt??COIN_AT)*this.cell,[a,b]=this.range();this.pack.turn!=="dir"?await this.
walk(clamp3(this.x,a,Math.max(a,b-far3))):(this.x+this.dir*far3>b||this.x+this.dir*far3<a)&&(this.dir*=-1);let side2=this.pack.turn==="dir"?this.dir:1;this.dir=side2,await this.act(
this.has("coin")?"coin":"give"),this.dir=side2,w.things.coin(this,this.x+this.dir*far3),this.say(text2,()=>w.onPanel(this.id,"looks"),5e3,null,coinIcon),await this.act("done")},"mo\
ment")}fetch(id){if(!id&&this.world.lucky())return this.world.coin(this,this.world.t("coinFound"));this.go(async()=>{await this.down();let t=this.pack.things.find(x=>x.id===id)||one(
this.pack.things);await this.bring(t,t.id)})}deliver(t,item){this.go(async()=>{await this.down(),await this.bring(t,item),t.mail&&await this.offer()})}async offer(){this.say(one(this.
pack.post||["A parcel for you!"])),await this.act("waiting")}present(t){this.go(async()=>{await this.approach(t,this.pack.body.reach?this.reach:this.half+6)&&(this.world.things.kick(
t,0,190),await this.offer())})}async bring(t,item,at4){let w=this.world,[a,b]=this.range(),from=this.x,left=at4?.left??from-a<b-from,room2=(b-a)*Math.max(.12,ROAM[w.settings.wander]*
.5),side2=this.lets(left),far3=item?this.laid(item):this.lays,fits2=x=>w.things.room(x+side2*far3,this.ground)-side2*far3;await this.walk(left?a:b,"run"),await this.duck(),await this.
wait(700),this.dir=left?1:-1;let hangs=null;item?(this.item=item,this.holding={thing:t,carried:!0}):(hangs=w.things.drop(this,t),hangs.by=this,w.things.place(hangs)),this.loop(this.
pack.moves.carry.id,item?{item}:{}),await this.rise(),await this.walk(at4?.x()??clamp3(fits2(this.free(clamp3(from+(left?1:-1)*Math.random()*room2,a+20,b-20))),a,b),"carry"),this.dir=
side2,this.item=null,await this._(this.player.play(this.pick("give"),this.empty(!0,{...item&&{item},dir:this.dir}))),this.holding=null,hangs?w.together.put(hangs,!0):w.things.drop(
this,t,{x:this.x+this.dir*far3})}lets(left){return this.pack.turn==="dir"||left?1:-1}async approach(t,far3,side2=0){let s=this.world.surface(t.surface);await this.down(),s&&this.key!==
s.key&&await this.jump(s);let[a,b]=this.range(),fits2=k=>t.x+k*far3>=a-4&&t.x+k*far3<=b+4,back7=side2||(this.pack.turn==="dir"||this.x<t.x?-1:1);return!fits2(back7)&&fits2(-back7)&&
(back7=-back7),await this.walk(t.x+back7*far3),!t.live||t.by?!1:(this.dir=t.x>this.x?1:-1,!0)}unwrap(t){this.go(async()=>{let w=this.world,{post}=w;if(!await this.approach(t,this.pack.
body.reach?this.reach:this.half+6))return;let{version}=post.mail.due()||{},stage2=this.scene=new Scene(this);this.holding={thing:t.thing,on:t.surface,x:t.x},await stage2._(unpack(stage2,
t,()=>this.holding=null,async({x,y})=>{let{u}=stage2;stage2.burst(x,y,PAPER,26,60*u,2.5*u),version&&stage2.bit(x,y-4*u,{text:version,color:"#ffe08a",size:Math.max(16,12*u),to:[[0,-34*
u],[0,-38*u],[0,-40*u,0]],ms:2200,easing:"ease-out"}),stage2.set(this.has("happy")?"happy":this.idle()),await stage2.wait(1500),post.show(this)})),await this.act("party")},"secret"),
this.asked=!0}use(t){if(!t.live)return;let own3=this.pack.things.find(x=>x.id===t.thing.id);if(!own3||!(own3.gives||this.same(t))){this.world.together.fiddle(this,t);return}this.go(
async()=>{let w=this.world,k=own3,far3=this.apart(k.id,k.gives?null:k.use),back7=this.pack.turn==="flip"&&!t.even&&!k.gives&&this.pack.faces*(t.flip?1:-1);if(!await this.approach(t,
far3,back7))return;t.known||(w.count(this,"item:"+k.id),w.earn(this,"thing"),t.known=!0);let mine=this.holding={thing:t.thing,on:t.surface,x:t.x,known:!0};if(k.gives&&typeof k.use!=
"function"){let stage2=this.scene=new Scene(this),food=k.gives==="snack"&&w.treat(this),news="";await stage2._(unpack(stage2,t,()=>{this.holding=null,food&&(news=w.snack(this,food))},
from=>food?pocket(stage2,food,from).then(()=>this.say(news)):hatch(stage2,from))),await(food?this.play(k.use):this.act("tap"));return}if(w.things.take(t),k.quick||await this.grab(k.
id,k.use),typeof k.use=="function"){let stage2=this.scene=new Scene(this);await stage2._(k.use(stage2,t.x))}else mine.using=!0,await this._(this.player.play(k.use,{skip:!0,item:k.id,
dir:this.dir}));this.holding=null,k.gives==="snack"?this.say(w.snack(this)):k.says&&this.say(this.called(one(this.pack.sayings)),null,6e3)})}same(t){if(t.pet.pack===this.pack)return!0;
let[a,b]=[t.pet,this].map(p=>p.pack.thing(t.thing.id));return a.w===b.w&&a.h===b.h&&a.px.every((c,i)=>(c||null)===(b.px[i]||null))}feed(id){let f=this.pack.foods.find(x=>x.id===id),
own3=this.own;return!f||!own3.snacks[id]||this.held?!1:(this.wanted=this.peckish,own3.snacks[id]--,own3.empty=0,this.meals++,this.world.store(),this.dining===this.run&&this.busy?(this.
served?this.served.push(f):this.serve(f),!0):(this.go(async()=>{await this.down();for(let x of this.served)this.serve(x);this.served=null,await this.wait(this.world.still?0:650),await this.
dine()}),this.dining=this.run,this.served=[f],!0))}serve(f){let w=this.world,[a,b]=this.range(),first=this.pack.turn!=="dir"&&this.x+this.half*2.2>b?-1:1,wide2=this.pack.thing(f.id).
w*w.unit,near6=[...w.things.meals,...w.things.set].filter(t=>t.surface===this.key),clear=x2=>near6.every(t=>Math.abs(t.x-x2)>(t.w*w.unit+wide2)/2+2*w.unit),spots2=[first,-first].flatMap(
side3=>Array.from({length:24},(_,i)=>[this.x+side3*(this.half*1.6+i*wide2/2),side3])),free=spots2.filter(([x2])=>x2>=a&&x2<=b&&clear(x2)),others2=w.pets.filter(q=>q!==this&&q.key===
this.key),mine=([x2])=>others2.every(q=>Math.abs(q.x-x2)>q.half+wide2/2&&x2>q.x==this.x>q.x),[x,side2]=free.find(mine)||free[0]||[clamp3(spots2[0][0],a,b),first];w.things.drop(this,
f,{x,falls:!0,meal:!0,flip:this.pack.turn==="flip"&&side2*this.pack.faces<0})}get food(){let w=this.world;return[...w.things.meals].filter(t=>t.pet===this&&w.surface(t.surface)).sort(
(p,q)=>(q.surface===this.key)-(p.surface===this.key)||Math.abs(p.x-this.x)-Math.abs(q.x-this.x))[0]}async dine(){for(this.dining=this.run;this.food;){for(let t;t=this.food;)await this.
eat(t);(this.wanted||this.meals%3===0)&&await this.act("full"),this.wanted=!1}}giveBack(f){let{snacks:snacks2}=this.own;snacks2[f.id]=Math.min(MAX_SNACKS,snacks2[f.id]+1),this.world.
store()}apart(item,id){let spot2=this.lying(item,id)||this.lying(item,one(this.pack.states.take||[""]));return spot2?spot2*this.cell:this.pack.body.reach?this.reach:this.half+6}lying(item,id,last){
return this.pack.anims[id]?spotOf(this.pack,id,item,this.dir,last):0}laid(item){return this.lying(item,this.pack.states.give?.[0],!0)*this.cell||this.lays}async grab(item,id){let{take:take2}=this.
pack.states;return this.lying(item,id)?!0:(take2&&await this._(this.player.play(one(take2),{item,dir:this.dir})),!!take2)}async eat(t){let w=this.world,f=t.thing,s=w.surface(t.surface),
far3=this.apart(f.id,f.eat);await this.down(),s&&this.key!==s.key&&await this.jump(s);let[a,b]=this.range(),side2=this.pack.turn==="dir"?1:Math.sign(t.x-this.x)||1;for(this.pack.turn!==
"dir"&&(t.x-side2*far3<a-4||t.x-side2*far3>b+4)&&(side2=-side2),await this.walk(t.x-side2*far3);t.live&&t.alt>0;)await this.wait(60);if(!t.live)return;this.dir=side2,w.things.take(
t),this.holding={meal:f};let got=await this.grab(f.id,f.eat);this.holding.eats=!0,await this._(this.player.play(f.eat,{item:f.id,dir:side2,skip:got||f.skip})),this.holding=null,this.
hadSnack(f),f.after&&await this.play(f.after)}hadSnack(f){let w=this.world;w.count(this,"feed"),w.count(this,"feed:"+f.id),w.earn(this,"fed")}growUp(level,coins){this.go(async()=>{
this.has("growing")||await this.down(),await this.act("growing");for(let k of[1.12,1,1.18,1])this.size=this.world.still?1:k,await this.wait(90);this.say(this.world.t(coins?"levelCo\
ins":"level",{n:level,coins}),()=>this.world.onPanel(this.id,coins?"looks":"care"),9e3,null,coins?coinIcon:""),await this.act("done"),await this.back()},"moment")}dressUp(){this.hit.
ariaLabel=this.more.ariaLabel=this.world.t("open",{name:this.name});let s=this.world.settings,own3=[wearing(this.pack,this.own,s),coloured(this.pack,this.own,s)];this.tries&&own3.join()!==
this.tries.over.join()&&(this.tries=null);let[wear,colour]=this.tries?.look||own3;wear===this.wears&&colour===this.colour||(this.wears=wear,this.colour=colour,this.player.dress=this.
pack.dress(wear,colour),this.measure(),this.player.redraw=!0)}tryOn(look2){let s=this.world.settings;this.tries=look2&&{look:look2,over:[wearing(this.pack,this.own,s),coloured(this.
pack,this.own,s)]},this.dressUp()}costume(wear){this.played=!!wear,this.player.dress=this.pack.dress(wear||this.wears,this.colour),this.player.redraw=!0}measure(){let p=this.pack,id=p.
states.idle[0],px=p.draw(id,Math.min(6,p.total(id)-1),this.player.dress),half2=Math.round(p.body.w*.35),top2=0;scan:for(;top2<p.feet.y;top2++)for(let x=p.feet.x-half2;x<=p.feet.x+half2;x++)
if(px[top2*p.W+x])break scan;this.tall=clamp3(p.feet.y-top2,p.body.h*.6,p.body.h+16)}renew(){this.meals=0,this.dressUp(),this.go(()=>this.act("hello"),"hello")}say(text2,act,ms=4500,about2=null,pic3=""){
if(this.dead||this.asking&&!about2||(this.hush(),!this.world.settings.bubbles&&!act))return;this.asking=about2;let answers=Array.isArray(act),b=el(act&&!answers?"button":"div","pxm\
-say",this.world.layer);if(act&&!answers?b.onclick=()=>{act(),this.hush()}:b.setAttribute("role","status"),b.textContent=this.world.line(text2),answers){b.own=!0;let row3=el("div",
"pxm-answers",b);for(let[word,fn]of act)Object.assign(el("button","",row3),{textContent:word}).onclick=()=>{fn(),this.hush()}}pic3&&b.prepend(Object.assign(el("img","pxm-pic"),{src:pic3,
alt:""})),this.bubble=b,ms&&setTimeout(()=>{this.bubble===b&&(about2&&!answers&&(this.world.answered=about2),this.hush())},ms),this.placeBubble()}hush(){let b=this.bubble;this.bubble=
null,this.asking=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.remove(),200))}get silent(){return this.gone||this.held||!!this.side||this.sink>.5}get beside(){return!!this.
asking&&!this.bubble?.own}bubbleAt(x,s){let b=this.bubble,v=this.world.view(x,s?s.y:this.y),wide2=b.offsetWidth,high=b.offsetHeight,body2=this.high*(1-Math.max(this.sink,this.busy===
"over"?.5:0)),hang=!!s?.hang,top2=s?s.y:this.y,[lo,hi,over6]=[v.x0+6,v.x1-6,v.y0+6],fit=l2=>clamp3(l2,lo,Math.max(lo,hi-wide2)),free=l2=>l2>=lo&&l2+wide2<=hi&&!this.world.pets.some(
p=>p!==this&&p.x+p.half>l2&&p.x-p.half<l2+wide2&&Math.abs(p.y-this.y)<body2);if(this.beside){let gap2=this.half+10,l2=[x+gap2,x-gap2-wide2].find(free);if(l2!==void 0)return{x:l2,y:hang?
top2+body2*.3:top2-body2*.5-high/2}}let y=hang?top2+body2+8:top2-body2-5*this.world.unit-high;if(y>=over6)return{x:fit(x-wide2/2),y};let gap=this.half+10,l=x+gap+wide2<=hi?x+gap:x-
gap-wide2;return{x:fit(l),y:Math.max(over6,top2-body2)}}inTheWay(b){let l=[];for(let q of this.world.pets){if(q===this)continue;!q.silent&&!this.roof&&l.push({x0:q.x-q.half*.85,x1:q.
x+q.half*.85,y0:q.y-q.high,y1:q.y-q.high*.2});let o=q.bubble&&q.said;o&&q.bubble.since<b.since&&l.push({x0:o.x-4,x1:o.x+o.w+4,y0:o.y-4,y1:o.y+o.h+4})}return l}placeBubble(){let b=this.
bubble,p=this.bubbleAt(this.x,this.roof?this.ground:null),[w,h]=[b.offsetWidth,b.offsetHeight],v=this.view,top2=v.y0+6;!this.beside&&!this.ground.hang&&!this.sink&&(b.up=Math.max(b.
up||0,this.peak),p.y=Math.max(top2,p.y-b.up));let from=p.y,l=this.inTheWay(b),hits=(x,y)=>l.some(o=>x<o.x1&&x+w>o.x0&&y<o.y1&&y+h>o.y0);if(b.since??=now(),hits(p.x,p.y)){let fit=l2=>clamp3(
l2,v.x0+6,Math.max(v.x0+6,v.x1-w-6)),sides=[p.x,fit(this.x-16),fit(this.x+16-w),fit(this.x-w*.25),fit(this.x-w*.75)],try_=([k,up])=>p.y-up>=top2&&!hits(sides[k],p.y-up),at4=b.place&&
try_(b.place)?b.place:null;for(let up=0;!at4&&p.y-up>=top2;up+=6){let k=sides.findIndex((_,i)=>try_([i,up]));k>=0&&(at4=[k,up])}b.place=at4,at4&&Object.assign(p,{x:sides[at4[0]],y:p.
y-at4[1]})}else b.place=null;this.said={x:p.x,y:p.y,w,h},b.style.transform=`translate(${Math.round(p.x+(this.lag||0))}px,${Math.round(p.y)}px)`;let over6=!this.beside&&!this.ground.
hang&&p.y+h<this.y-this.high&&this.x>p.x&&this.x<p.x+w;b.cloud?b.lead(over6?this.x-p.x:null):b.classList.toggle("pxm-tail",over6),over6&&!b.cloud&&(b.style.setProperty("--at",`${Math.
round(clamp3(this.x-p.x,14,w-14))}px`),b.style.setProperty("--far",`${Math.round(from-p.y)+7}px`))}pointer(){let h=this.hit,w=this.world,d=null;h.onpointerdown=e=>{e.button||(this.
pulled=!1,d={x:e.clientX,y:e.clientY,ox:this.x,oy:this.roof?this.y+this.pack.body.h*this.cell:this.y,path:[]},h.setPointerCapture(e.pointerId))},h.onpointermove=e=>{if(!d)return;let x=e.
clientX-d.x,y=e.clientY-d.y,t=now();!d.go&&Math.hypot(x,y)>6&&(d.go=this.held=!0,this.hush(),this.go(async()=>{this.air=!0,this.on="",this.hopped="",this.gone=!1,this.sink=0,this.side=
0,this.size=this.flat=1,this.root.classList.add("pxm-held"),this.loop(this.pick("drag")),d.shake=new Shake(this),this.shake=d.shake,await hold(this)},"held")),d.go&&(this.x=d.ox+x,
this.y=d.oy+y,d.shake?.move(e.clientX,e.clientY),d.path=[...d.path.filter(p=>t-p[2]<90),[e.clientX,e.clientY,t]])};let drop2=()=>{let q=d;if(d=null,!q)return;if(w.touched=now(),!q.
go){this.tap();return}let a=q.path[0],z=q.path[q.path.length-1],dt=a&&z&&now()-z[2]<60?(z[2]-a[2])/1e3:0,v=i=>dt>.01?clamp3((z[i]-a[i])/dt,-THROW,THROW):0;this.held=!1,this.shake=null,
q.shake?.calm(),this.root.classList.remove("pxm-held"),this.air=!1;let above=s=>this.y-this.pack.body.h*this.cell-s.y,up=this.pack.hang&&w.standing(this).filter(s=>s.hang&&this.x>=
s.x0&&this.x<=s.x1&&above(s)>-160&&above(s)<80).sort((a2,b)=>Math.abs(above(a2))-Math.abs(above(b)))[0],y=this.y,x=this.x;this.go(async()=>{if(this.met=null,up)await this.jump(up,x);else{
this.y=y;let deep4=w.behind(this.x,y);deep4&&(this.air=this.pulled=!0,await this.over(120,t=>{this.y=y-deep4*ease(t)}),this.pulled=!1);let r=this.flies&&!q.shake?.dizzy&&this.pack.
recalls;await this.fall(v(0),v(1),null,r&&Math.random()<r.odds?150+Math.random()*350:1/0)}await w.spots.catches(this)?.caught(this),this.stay();let s=this.met;s?.play&&(this.scene=
new Scene(this),this.scene.secret=s,await this.scene._(s.play(this.scene))),q.shake?.dizzy&&!up&&await q.shake.after(),await this.back()},"drop")};h.onpointerup=drop2,h.onpointercancel=
drop2,h.onkeydown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),w.menu(this,!0))},h.oncontextmenu=e=>{e.preventDefault(),w.menu(this)},this.more.onclick=()=>w.menu(this)}tap(){
let w=this.world;if(this.asking){w.answer();return}if(clearTimeout(this.tapT),this.taps++,this.tapT=setTimeout(()=>{this.taps=0},900),w.count(this,"tap"),w.games.has(this)||this.air||
this.busy==="secret"||this.busy==="moment"||this.busy==="tap"&&this.taps<4)return;let woke=this.asleep;woke&&w.count(this,"wake"),!(this.taps>=4&&w.manners.dub(this))&&this.go(async()=>{
await this.act(woke?"waking":this.taps>=4?"tickle":"tap"),await this.back()},"tap")}step(t,dt,look2){let seen3=this.looks?.();seen3&&(look2=seen3);let minds2=this.world.company?.look(
this,dt),eyes=look2&&this.busy!=="mind"&&!this.asleep&&this.pack.gaze?.eyes?{lx:clamp3((look2.x-this.x)/160,-1.4,1.4)*(this.pack.turn==="flip"&&this.flip?-1:1),ly:clamp3((look2.y-this.
y+this.pack.body.h*this.cell*.6)/160,-1,1)}:void 0,flip=this.swung(t,this.mirrored),gaze=this.watch(dt,look2);flip!==this.flip&&(this.player.redraw=!0),this.flip=flip,!this.part||this.
part.open||this.busy!=="group"?this.late=0:t-(this.late||=t)>9e3&&this.go(()=>this.back());let shade=this.perch&&this.world.spots.under(this)?.def.floats?{shadow:!1}:null,n=this.player.
step(t,{...eyes,gaze:gaze&&gaze.view(flip),...minds2,...shade,flip,room:this.margins}),from=this.x+this.behind(t),strode=!1;if(this.moves.length){let l=this.moves,r=this.run;this.moves=
[];let keep2=[];for(let m of l){let over6;if(m.fn){let k=Math.min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(k),over6=k>=1}else m.tick?over6=m.tick(dt):n>0&&(over6=m.frames(n),strode=!0);over6?
m.ok():keep2.push(m)}r===this.run&&(this.moves=[...keep2,...this.moves]),strode&&(this.trail=this.follow(t,from-this.x))}if(!this.held&&!this.air){let s=this.world.surface(this.on);
if(s){this.y=s.y-this.perch;let[a,b]=this.range(s);this.stood===s.key&&Math.abs(s.y-this.wasY)>70&&!this.gone&&!this.side&&!this.world.still&&!s.hang?(this.y=this.wasY-this.perch,this.
stood="",this.go(async()=>{s.y>this.y?await this.fall():(this.air=!0,await this.jump(s,this.x)),await this.back()},"drop")):this.stood=s.key,this.wasY=s.y,!this.side&&!this.leaving&&
(this.x<a||this.x>b)&&(s.cut&&!this.gone&&!this.world.still&&(this.x<s.x0-this.half||this.x>s.x1+this.half)?(this.stood="",this.go(async()=>{await this.fall(0,-240,!1),await this.back()},
"thrown")):this.x=clamp3(this.x,a,b))}}this.shake?.step(),this.scene?.step(t),this.put(dt)}follow(t,off){return!this.world.glides||this.world.still||!off||Math.abs(off)>FAR3*this.cell?
null:{off,since:t,ms:1e3/(this.pack.fps(this.player.id)*this.player.rate)}}behind(t){let q=this.trail;if(!q)return 0;let left=1-(t-q.since)/q.ms;return left>0&&!this.held?q.off*Math.
min(1,left):(this.trail=null,0)}watch(dt,look2){let{pack:pack3}=this;if(pack3.gaze===!1)return;let g=this.gaze||=new Gaze(pack3.gaze),stands4=!this.held&&!this.air&&!this.asleep&&!this.
roof&&!this.gone&&!this.world.still&&STANDS2.some(s=>pack3.states[s]?.includes(this.player.id)),scene=stands4&&this.looks?.();if(scene)return g.rest=g.spent=0,g.step(dt,{dx:clamp3(
scene.x-this.x,-240,240),dy:clamp3(scene.y-(this.y-pack3.body.h*this.cell*.75),-160,160)},1),g;if(stands4&&this.busy&&(g.k>.01||g.qk>.01))return g.step(dt,null,1),g;if(!(!this.busy&&
!this.scene&&!this.item&&!this.held&&!this.air&&!this.asleep&&!this.roof&&!this.gone&&!this.side&&this.status==="idle"&&pack3.states.idle.includes(this.player.id)&&!this.world.still&&
!this.world.calm())){g.stop();return}return g.step(dt,look2&&{dx:look2.x-this.x,dy:look2.y-(this.y-pack3.body.h*this.cell*.75)},this.half/45),g}get margins(){if(this.roof)return;let c=this.
cell,{x0,y0,x1}=this.view,l=Math.max(this.x-x0,this.half)/c,r=Math.max(x1-this.x,this.half)/c;return[...this.mirrored?[r,l]:[l,r],(this.y-y0)/c].map(Math.floor)}swung(t,flip){let{pack:P}=this,
id=this.player.id,q=this.turning;if(this.flip===void 0||this.pack.turn!=="flip")return flip;if(q?q.to!==flip:this.flip!==flip){if(!(!this.world.still&&!this.item&&!this.held&&!this.
air&&!this.gone&&!this.roof&&!this.scene?.busy&&(P.moves.walk.id===id||P.moves.run?.id===id||STANDS2.some(s=>P.states[s]?.includes(id)))))return this.turning=null,flip;this.turning=
{to:flip,since:q?t-Math.max(0,TURN2-(t-q.since)):t,thin:1}}let w=this.turning;if(!w)return flip;let k=(t-w.since)/TURN2;return k>=1?(this.turning=null,flip):(w.thin=Math.round((.55+
.45*Math.abs(2*k-1))*20)/20,k<.5?!w.to:w.to)}get mirrored(){return this.pack.turn==="flip"&&this.dir*this.pack.faces<0}put(dt){let p=this.pack,w=this.world,c=this.cell,roof2=this.roof,
feet=roof2?p.hang.feet:p.feet,flat2=this.flat??1,lane=this.lane||0,over6=this.busy==="over",peek=w.mode()==="peek"&&this.status!=="waiting"&&!this.held&&!this.air&&(roof2||!p.states.
over)?.55:0;this.low=(this.low??peek)+(peek-(this.low??peek))*Math.min(1,dt*6),Math.abs(peek-this.low)<.01&&(this.low=peek);let sink=Math.max(ease(this.sink),this.low),off=sink*(roof2?
p.H-feet.y:feet.y)*c*(this.low===sink&&sink?p.body.h/feet.y:1),flip=this.flip,side2=this.side,edge3=side2&&(side2>0?this.ground.x1:this.ground.x0),deep4=this.air&&!this.held&&!this.
pulled?w.behind(this.x,this.y):0,hide=this.gone||w.mode()==="hidden",thin=this.turning?this.turning.thin:1,lag=this.lag=this.behind(w.last),at4=this.x+lag;dt>0&&(this.going=Math.hypot(
at4-(this.was?.[0]??at4),this.y-(this.was?.[1]??this.y))/dt),this.was=[at4,this.y];let key=[this.close,crisp(at4),crisp(this.y),c,this.high,hide,flip,off,deep4,roof2,side2,edge3,flat2,
lane,this.row,over6,thin].join();if(key!==this.drawn){this.drawn=key,w.stirred=now();let s=this.canvas.style,h=this.hit.style,bw=p.body.w*c,seen3=over6?p.body.h*c*.5:off,bh=Math.max(
0,this.high-seen3),top2=roof2?this.y:this.y-bh;this.root.style.visibility=hide?"hidden":"",this.root.style.zIndex=this.row||this.inFront||"",s.width=p.W*c+"px",s.height=p.H*c+"px",
s.transform=`translate(${crisp(at4-feet.x*c)}px,${crisp(this.y-feet.y*c+(roof2?-off:off)+lane)}px)${flip?` translateX(${2*feet.x*c}px) scaleX(-1)`:""}${thin===1?"":` translateX(${feet.
x*c}px) scaleX(${thin}) translateX(${-feet.x*c}px)`}${flat2===1?"":` translate(${feet.x*c}px,${feet.y*c}px) scale(${1+(1-flat2)*.45},${flat2}) translate(${-feet.x*c}px,${-feet.y*c}\
px)`}`,s.clipPath=roof2&&off>=1?`inset(${feet.y*c+off}px -40px -40px)`:cutAt({left:at4-(flip?p.W-feet.x:feet.x)*c,wide:p.W*c,side:side2,edge:edge3,flip,low:off+deep4<1?0:Math.max(0,
(p.H-feet.y)*c+off+deep4)});let x0=side2<0?Math.max(at4-bw/2,edge3):at4-bw/2,x1=side2>0?Math.min(at4+bw/2,edge3):at4+bw/2;h.width=Math.max(0,x1-x0)+"px",h.height=Math.max(14,bh)+"p\
x",h.transform=`translate(${crisp(x0)}px,${crisp(top2)}px)`,this.close&&this.dots(seen3,lane)}this.bubble&&this.silent?this.hush():this.bubble&&this.placeBubble()}get rim(){let{dress}=this.
player,p=this.pack,roof2=this.roof&&!!p.hang;if(this.rims?.dress!==dress||this.rims.roof!==roof2){let far3=new Array(p.W).fill(0),feet=roof2?p.hang.feet:p.feet;for(let id of roof2?
[p.hang.states.idle[0]]:[p.states.idle[0],p.moves.walk.id])for(let f=0;f<Math.min(p.total(id),96);f+=3)p.draw(id,f,dress).forEach((on2,i)=>{if(!on2)return;let x=i%p.W,y=(i-x)/p.W;far3[x]=
Math.max(far3[x],roof2?y-feet.y+1:feet.y-y)});this.rims={dress,roof:roof2,far:far3,x:feet.x}}return this.rims}dots(off,lane){let c=this.cell,{roof:roof2,far:far3,x:mid}=this.rim,v=this.
view,size2=2*Math.round(7+1.75*c),r=size2/2,box=size2+8,turned3=this.mirrored?-1:1,spot2=side2=>{let x2=side2*this.half*.85,up=0;for(let dx=-r;dx<=r;dx++){let n=far3[Math.floor(mid+
turned3*(x2+dx)/c)]||0;up=Math.max(up,n*c+Math.sqrt(r*r-dx*dx))}return{side:side2,x:this.x+x2,up:up+2}},fits2=s2=>s2.x>v.x0+box/2&&s2.x<v.x1-box/2,both=[-1,1].map(spot2),s=both.find(
q=>q.side===this.dotted);if(!s||!fits2(s)){let back7=this.pack.turn==="flip"?-this.dir:both[0].up<both[1].up?-1:1;s=both.find(q=>q.side===back7),fits2(s)||(s=both.find(fits2)||s),this.
dotted=s.side}let e=this.more.style,[lo,hi]=[v.x0+box/2,Math.max(v.x0,v.x1-box)+box/2],x=clamp3(s.x,lo,hi),y=roof2?this.y+s.up-off:this.y-s.up+off+lane,out2=0;if(y<v.y0+box/2)for(y=
v.y0+box/2;far3.some((n,i)=>n&&Math.abs(turned3*(i-mid)*c-(x+s.side*out2-this.x))<r+2);)out2+=c;e.setProperty("--dots",size2+"px"),e.transform=`translate(${crisp(clamp3(x+s.side*out2,
lo,hi)-box/2)}px,${crisp(y-box/2)}px)`}leave(){if(this.world.still||this.world.mode()!=="off"||this.gone||this.dead||document.hidden)return this.remove();this.hush(),this.status="i\
dle",this.parting=!0,this.hit.style.pointerEvents="none",this.go(async()=>{await this.down();let{spots:spots2}=this.world,mine=this.pack.spot&&spots2.of(this);mine?.on&&mine.key===
this.on?await mine.takeApart(this):await spots2.out(this),this.has("goodbye")&&Math.random()<.5?await this.act("goodbye"):await this.exit(),this.remove()},"leave")}remove(){this.world.
parting.delete(this),this.dead=!0,this.run++,this.moves=[],this.scene?.close(!0),this.hush(),this.root.remove()}};var createAddons=()=>({list:[],avoid:()=>[],fit(){},strip(){},tune:()=>!1,extend(){throw new Error("Not in Claude")},dress(){throw new Error("Not in Claude")}});var tunesOf=({chip:chip2,mix:mix7,note:note3,TRI:TRI2,DOWN:DOWN6,FADE:FADE2,SWELL:SWELL2})=>{let STEP6={C:0,D:2,E:4,F:5,G:7,A:9,B:11},half2=s=>12*(+s.at(-1)+1)+STEP6[s[0]]+(s[1]===
"#"?1:s[1]==="b"?-1:0),line3=(text2,step,o)=>{let at4=0;return text2.split(/\s+/).flatMap(w=>{let[name,n=1]=w.split(":"),d=n*step,from=at4;return at4+=d,name==="-"?[]:[chip2(from,d*
(o.short||.95),note3(half2(name)),{env:DOWN6,...o})]})},HIT={k:at4=>chip2(at4,.11,[[0,170],[1,45]],{w:TRI2,env:DOWN6,g:1.5}),s:at4=>chip2(at4,.11,3400,{w:"noise",env:DOWN6,g:.6}),h:at4=>chip2(
at4,.035,9e3,{w:"noise",env:DOWN6,g:.3})},song=(step,lead,bass,{drums="",lead2,loud=.65,echo,low={},...o}={})=>mix7([line3(lead,step,{duty:.25,vib:[6,.12],...o}),lead2?line3(lead2,
step,{duty:.125,g:.45,...o}):[],bass?line3(bass,step,{w:TRI2,g:1.2,...low}):[],[...drums].flatMap((c,i)=>HIT[c]?[HIT[c](i*step)]:[])],{loud,echo});return{"enter-cobble":()=>song(.1,
"E3:2 E3 G3:2 A3:3 E3 G3 E4:5","E2:5 A2:4 E2:6",{duty:.5,drums:"k.ss.k.ss.k",loud:.7}),"enter-rollo":()=>song(.09,"E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5","E3:3 A3:3 E3:3 D3:6",{duty:.25,
vib:[8,.5],drums:"h.kh.hk.h",loud:.6}),"enter-bruno":()=>song(.14,"C4:2 E4:2 G4:3 - F4 E4:4","C3:2 G3:2 C3:4 C3:5",{w:TRI2,lead2:"-:9 C7 - C7:2",loud:.65}),"enter-gus":()=>song(.09,
"G4 G4 - G4 - Bb4:2 A4 - G4 F#4 - C5:5","G2:3 D3:3 G2:3 D3:3 C3:5",{duty:.125,drums:"k.sk.sk.sk.k",loud:.7}),"enter-moby":()=>song(.16,"C3:2 G3:3 F3 E3:2 C4:5","C2:5 G2:3 C2:5",{w:TRI2,
vib:[4,.4],g:1.3,loud:.65,echo:[.16,.3]}),"enter-brick":()=>song(.11,"C4 C4 - F4 - C4 - G4 F4 - F4:5","F2:3 C2:3 F2:4 F2:5",{duty:.5,drums:"kk.s.k.kk.s",loud:.65}),"enter-nimbo":()=>song(
.08,"C5 E5 G5 B5 E6 B5 G5 B5 D6 F#6 A6:2 G6:6","C3:5 D3:5 G3:7",{duty:.125,loud:.55,echo:[.12,.35]}),"enter-nook":()=>song(.1,"E5 C5 - E5 C5 - G4 C5 E5 G5:2 F5 E5:4","C3:3 C3:3 E3:\
2 G2:4 C3:3",{duty:.25,drums:"k.kk.k.s.s.h",loud:.6}),"enter-dunk":()=>song(.13,"G4 C5:2 E5 D5 E5 F5 E5:2 D5 G5:2 - C6:5","C3:3 G3:3 F3:3 G2:3 C3:5",{duty:.25,vib:[5.5,.3],short:.9,
loud:.6,echo:[.13,.3]}),"enter-mop":()=>song(.14,"A4:2 C5 D5 E5:3 - G5 E5 D5 C5 D5:2 C5 A4:5","A2:2 E3:2 A2:2 E3:2 G2:2 D3:2 A2:2 E3 A2:4",{w:TRI2,vib:[5,.35],drums:"k..kk.k.k..kk.\
k.k",loud:.6,echo:[.14,.35]}),"enter-lump":()=>song(.13,"G4 - D5 - Bb4:3 A4 G4 - F#4 - G4:5","G2:2 D3:2 Bb2:2 D3:2 A2:2 D3:2 G2:5",{duty:.25,vib:[5,.4],drums:"k.h.s.h.k.h.k",loud:.6}),
"enter-noodle":()=>song(.1,"D5 F#5 A5 D6 - A5 B5:2 A5 F#5 E5:2 A5 D6:5","D3:4 G3:4 A2:3 D3:6",{w:TRI2,lead2:"A4:4 D5:4 C#5:3 F#5:6",drums:"k..hs..hk..s....",loud:.6,echo:[.1,.35]}),
newyear:()=>song(.125,"G4 G4 C5:2 E5 D5 E5 G5 - G5 A5 G5 E5:4 F5 F5 A5:2 G5 F5 E5 D5 - D5 E5 F5 G5:4 G4 G4 C5:2 E5 D5 E5 G5 - G5 A5 B5 C6:4 A5 B5 C6 A5 G5:2 E5 C5 D5:2 E5 D5 C5:4 E\
5:2 G5 E5 C6:3 B5 A5:2 G5 A5 G5:4 F5:2 A5 F5 D6:3 C6 B5:2 A5 B5 G5:4 E5:2 G5 E5 C6:3 D6 E6:2 D6 C6 A5:4 G5 A5 B5 C6 D6:2 B5:2 C6 - G5 - C6:4","C3:2 G3:2 C3:2 G3:2 C3:2 G3:2 C3:2 G3\
:2 F3:2 C4:2 F3:2 C4:2 G2:2 D3:2 G2:2 G3:2 C3:2 G3:2 C3:2 G3:2 A2:2 E3:2 A2:2 E3:2 F3:2 C4:2 E3:2 C4:2 G2:2 D3:2 C3:4 C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 D3:2 A3:2 G2\
:2 D3:2 G2:2 G3:2 C3:2 G3:2 A2:2 E3:2 F3:2 C4:2 F3:2 A3:2 G2:2 D3:2 G2:2 G3:2 C3:2 G2:2 C3:4",{duty:.25,drums:"k.hhs.hhk.hhs.hs".repeat(8),loud:.6,echo:[.125,.2]}),spy:()=>song(.13,
"E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4","E2:2 E3:2 F2:2 F3:2 F#2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4",{duty:.125,drums:"h.hhh.hhh.hhh.hhh.hhh.hh"}),march:()=>song(
.12,"D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6","D2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6",{duty:.5,drums:"k.ssk.k.k.ssk.k.k.ssk.k.k.ssk.k.",loud:.7}),royal:()=>song(
.13,"D5:3 D5 D5:2 A4:2 D5:2 E5:2 F#5:4 E5:3 E5 E5:2 A4:2 E5:2 F#5:2 G5:4 F#5:3 G5 A5:4 D5:2 E5:2 F#5:4 E5:4 D5:8","D3:4 D3:4 D3:4 D3:4 A2:4 A2:4 A2:4 A2:4 D3:4 B2:4 G2:4 A2:4 D2:8",
{duty:.5,lead2:"F#4:3 F#4 F#4:2 F#4:2 A4:2 A4:2 A4:4 C#5:3 C#5 C#5:2 A4:2 C#5:2 D5:2 E5:4 D5:3 E5 F#5:4 A4:2 C#5:2 D5:4 C#5:4 A4:8",drums:"k...s.ssk...s...k...s.ssk...s...k...s.ssk\
.s.s.s.k",loud:.6}),banquet:()=>song(.13,"A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G4:2 A4:3 B4 C5:2 A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G#4:2 A4:6","A2:4 E3:2 A2:4 E3:2 G2:4 D3:2 F\
2:4 C3:2 A2:4 E3:2 A2:4 E3:2 E2:4 E3:2 A2:6",{w:TRI2,env:FADE2,duty:.5,drums:"k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.",loud:.6}),monster:()=>song(.15,"C3:3 -  C3:3 - Eb3:2\
 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 C3:6","C2:4 C2:4 Eb2:4 C#2:4 C2:4 F#2:4 F2:4 C2:6",{duty:.5,drums:"k...k...k...k...k...k...k...k",loud:.75}),shanty:()=>song(.11,"D5:2 A4 D5:2 \
E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 D5 C5:3 D5:2 A4 D5:2 E5 F5:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6","D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 A2:3 D3:6",{duty:.5,
loud:.6}),banana:()=>song(.1,"G4 - C5 - E5 E5 - C5 D5 - B4 - G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4","C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 \
G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 C3:3 C3 C3:4",{duty:.5,drums:"k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh",loud:.6}),disco:()=>song(.12,"A4 - C5 D5 - E5 - D5 C5 \
- A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:3 G5 E5:4 A5:4","A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4",{drums:"k.h.s.h.k.h.s.h.k.\
h.s.h.k.h.s.h.k",loud:.7}),groove:()=>song(.125,"E5:2 - D5 C5:2 D5 - C5:2 - A4 C5:2 - - E5:2 - G5 E5:2 D5 - D5:2 - C5 A4:2 - -","A2:2 - A2 A3:2 - A2 F2:2 - F2 F3:2 - F2 C3:2 - C3 C\
3:2 - C3 G2:2 - G2 G3:2 G2:2",{duty:.25,vib:[5,.08],short:.8,g:.5,low:{short:1},drums:"k.h.s.h.k.hks.h.k.h.s.h.k.hks.hh",loud:.5}),lofi:()=>song(.19,"E5:3 D5 B4:2 G4:2 A4:3 B4 G4:4\
 E5:3 D5 B4:2 D5:2 A4:6","C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6",{w:TRI2,drums:"k..hs..hk.khs..hk..hs..hk.khs",loud:.5,echo:[.19,.25]}),romance:()=>song(.24,"E5:3 F5 G5:2 C5:2 A5:3 G5\
 E5:4 D5:3 E5 F5:2 B4:2 C5:5","C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C3:5",{w:TRI2,vib:[5,.35],loud:.6,echo:[.24,.3],low:{duty:.5,w:"pulse",g:.35}}),evensong:()=>song(.26,"G4:3 C5 D5:2 E5:\
4 D5 C5 A4:2 G4:5 A4:2 C5:2 B4 C5 D5:6","C3:4 E3:4 F3:4 C3:4 F3:4 G2:2 G2:6",{duty:.25,vib:[5,.35],lead2:"E4:4 G4:4 F4:4 E4:4 F4:4 D4:2 G4:6",loud:.55,echo:[.26,.35]}),savanna:()=>song(
.17,"G4:4 A4:2 C5:6 D5:2 C5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6","C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8",{duty:.5,drums:"k..k.hk..k.\
hk..k.hk..k.hk..k.hk..k.h",loud:.6,echo:[.17,.2]}),montage:()=>song(.12,"E4 - E4 G4 - A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5","E2 E2 E2 E2 E2 E2 E2 E2 G\
2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5",{duty:.5,drums:"k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk",loud:.7}),temple:()=>song(.12,"A4:2 A4 C5:3 E5:2 D5:\
2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 E5:6","A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A2:6",{drums:"k..k..s.k..k..s.k..k..s.k",loud:.7}),bossa:()=>song(.14,"E5:2 G5 - E5:3 D5 - C5:2\
 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4 B4:4 C5:5","C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5",{w:TRI2,drums:"h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh",loud:.5}),
news:()=>song(.1,"G5 G5 G5 - C6:2 G5:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6","C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6",{duty:.5,drums:"k.hhk.hhk.hhk.hhk.hk.k",loud:.6}),musicbox:()=>song(
.2,"E6:2 G6 C6:2 G5 A5 B5 C6 D6:3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4","C4:3 E4:3 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4",{w:TRI2,env:FADE2,vib:[0,0],loud:.5,echo:[.2,.3],low:{g:.6,env:FADE2}}),toccata:()=>song(
.11,"E5 D5 E5:5 - B4 C5 D5 C5 B4 A4:4 - G#4 A4 B4 C5 D5 E5 F5 E5:3 D5 C5 B4 A4:7","A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7",{duty:.5,loud:.65,echo:[.11,.35],low:{duty:.25,w:"pulse",g:.6}}),
opera:()=>song(.2,"C5:2 E5 G5:4 F5 E5 F5:2 A5:5 G5:2 F5 E5:2 D5:2 G5:2 C6:7","C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7",{duty:.125,vib:[6,.8],
loud:.65,echo:[.2,.25]}),desert:()=>song(.15,"E4:3 F4 G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6","E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6",{drums:"\
k..hk.h.k..hk.h.k..hk.h.k",loud:.6,vib:[6,.5]}),magicshow:()=>song(.12,"C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5","C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 \
Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G2:2 C3:5",{duty:.5,drums:"k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),chase:()=>song(.075,"E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 \
A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 - E6:5","E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5",{duty:.125,drums:"k.s.k.s.k.s.k.s.k.s.k.s.k.\
s.ssssk",loud:.6}),arcade:()=>song(.09,"C5 E5 G5 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5","C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:\
2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3:2 C3:5",{duty:.5,loud:.55}),accordion:()=>song(.17,"E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5","A2 E3 E3 A2 E3 E3 A2 E3 E3\
 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5",{duty:.5,vib:[7,.5],lead2:"C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5",loud:.55}),record:()=>song(.15,"G4:2 C5:2 E5:2 G5:4 E5:2\
 F5:2 D5:2 B4:2 A5:4 F5:2 E5:2 D5:2 B4:2 C5:4","C3:2 G3:2 G3:2 C3:2 G3:2 G3:2 G2:2 G3:2 G3:2 F2:2 A3:2 A3:2 G2:2 G3:2 G3:2 C3:4",{duty:.5,vib:[5,.2],drums:"h..h....h.h.....h...h..h\
......h.h",loud:.5,low:{g:.9}}),solo:()=>song(.08333333333333333,"E4 G4 A4:2 - C5 D5:2 E5:3 G5 E5:2 D5 C5:2 A4 - C5 D5 C5 A4:2 G4:2 E4 G4 A4:4","A2:4 A2:4 C3:4 D3:4 F2:4 G2:4 A2:8",
{duty:.5,vib:[6,.2],drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.",loud:.6}),dojo:()=>song(.17,"A4:2 C5 D5:3 E5:2 G5 E5:3 D5:2 C5 A4 G4 A4:8","A2:6 A2:6 D3:3 G2:2 A2:8",{duty:.125,vib:[5,
.6],drums:"k.....k.....k..k.k",loud:.6,echo:[.17,.3]}),space:()=>song(.22,"B4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6","B2:6 A2:6 E2:4 F#2:6",{w:TRI2,vib:[7,.9],loud:.6,echo:[.22,.45]}),
tiptoe:()=>song(.14,"C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - Eb5 - F#5 - G5 - Ab5 - B4 - C5:3","C3 -:3 G2 -:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3",{duty:.125,
short:.55,loud:.5}),choir:()=>song(.3,"G4:2 C5:2 E5:4 D5:2 F5:2 E5:5","C3:4 C3:4 G2:4 C3:5",{duty:.5,vib:[5,.25],env:SWELL2,lead2:"E4:2 G4:2 C5:4 B4:2 D5:2 C5:5",loud:.55,echo:[.15,
.4]}),island:()=>song(.16,"G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G5 E5:2 D5:5","G2:2 D3 D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3 G3 C3:2 G3 G3 G2:5",{w:TRI2,loud:.55}),ragtime:()=>song(
.1,"E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5 G5 A5 B5 C6:4","C3 G3 C3 G3 E3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4",{duty:.25,
short:.8,loud:.6}),snowtune:()=>song(.15,"G5 E5 C5 E5 G5:2 A5 G5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F5 E5 C5:3 C6:4","C3:3 G2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4",{w:TRI2,env:FADE2,loud:.5,
echo:[.15,.25],drums:"h.hh.hh.hh.hh.hh.hh.hh.hh"}),showdown:()=>song(.16,"A4 -  E5:3 D5 C5 B4:5 G4 - D5:3 C5 B4 A4:7","A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7",{w:TRI2,
vib:[5,.5],loud:.65,echo:[.24,.45],drums:"k.hhk.hhk.hhk.hhk.hhk"})}};var RATE=44100,TAU=Math.PI*2,line2=(p,t,log3)=>{if(!Array.isArray(p))return p;let i=0;for(;i<p.length-1&&p[i+1][0]<=t;)i++;let a=p[i],b=p[i+1];if(!b||t<=a[0])return a[1];let k=(t-a[0])/
(b[0]-a[0]);return log3?a[1]*(b[1]/a[1])**k:a[1]+(b[1]-a[1])*k},edge=(n,N5,a,r)=>Math.min(1,n/(a*RATE+1),(N5-n)/(r*RATE+1)),FRAME=1/60,LEVELS=15,WIDE2=32,table2=fn=>{let l=Array.from(
{length:WIDE2},(_,i)=>fn(i/WIDE2)),top2=Math.max(...l.map(Math.abs));return l.map(v=>Math.round((v/top2+1)/2*LEVELS)/LEVELS*2-1)},TRI=table2(t=>1-4*Math.abs(t-.5)),throat=(f,form,roll4=.6)=>{
let amp=Array.from({length:15},(_,i)=>form.reduce((m,[c,wide2,k])=>m+k/(1+(((i+1)*f-c)/wide2)**2),.03)/(i+1)**roll4);return table2(t=>amp.reduce((v,k,i)=>v+k*Math.sin(TAU*(i+1)*t+i*
i*.35),0))},soft2=(p,w)=>p<w?2*(p/w)-(p/w)**2-1:p>1-w?((p-1)/w)**2+2*(p-1)/w+1:0,read2=(w,p,plain3)=>{let i=Math.floor(p*WIDE2);return plain3?w[i]+(w[(i+1)%WIDE2]-w[i])*(p*WIDE2-i)*
plain3:w[i]};function chip(at4,d,f,{w="pulse",duty=.5,arp=[1],pace:pace2=1,vib=[0,0],env,g=1}={}){let N5=Math.round(d*RATE),x=new Float32Array(N5),duties=[duty].flat(),span=Math.round(
FRAME*RATE),noise=w==="noise"||w==="metal",p=0,bits=32767,turn2=0,up=0,half2=.5,amp=0,plain3=0,still3=0;for(let n=0;n<N5;n++){if(n%span===0){let i=n/span,t=Math.min(1,n/N5);turn2=line2(
f,t,!0)*arp[Math.floor(i/pace2)%arp.length]*2**(vib[1]*Math.sin(TAU*vib[0]*i*FRAME)/12)/RATE,plain3=clamp3((280-turn2*RATE)/100,0,1),half2=duties[Math.min(i,duties.length-1)],amp=Math.
round(clamp3(env?line2(env,t):1,0,1)*LEVELS)/LEVELS}if(still3+=(amp-still3)*.02,p+=turn2,noise)for(;p>=1;){p-=1;let b=(bits^bits>>1)&1;bits=bits>>1|b<<14,w==="metal"&&(bits=bits&-65|
b<<6),up=bits&1?1:-1}else p-=Math.floor(p);let v=noise?up:w==="pulse"?(p<half2?1:-1)+soft2(p,turn2)-soft2((p+1-half2)%1,turn2)+1-2*half2:read2(w,p,plain3);x[n]=v*g*still3*Math.min(
1,(N5-n)/90)}return{at:at4,x}}var tune=(at4,notes,o={})=>{let t=at4;return notes.flatMap(([n,long])=>{let from=t;return t+=long*FRAME,n==null?[]:[chip(from,long*FRAME,note2(n),{env:DOWN3,
...o})]})},note2=n=>440*2**((n-69)/12),DOWN3=[[0,1],[1,.35]],FADE=[[0,1],[1,0]],SWELL=[[0,.2],[.4,1],[1,0]];function mix3(parts3,{loud=1,echo}={}){parts3=[parts3].flat(3);let N5=Math.
max(...parts3.map(p=>Math.round(p.at*RATE)+p.x.length)),gap=echo?Math.round(echo[0]*RATE):0,out2=new Float32Array(N5+2*gap);for(let{at:at4,x}of parts3)for(let i=0,o=Math.round(at4*
RATE);i<x.length;i++)out2[o+i]+=x[i];for(let i=gap;gap&&i<out2.length;i++)out2[i]+=out2[i-gap]*echo[1];let W6=RATE/20,e=new Float32Array(out2.length),dull=0,flat2=0,last=0,sum2=0,top2=1e-6,
peak=1e-6;for(let i=0;i<out2.length;i++){let was=flat2;dull+=(out2[i]-dull)*.68,flat2=dull-last+.995*flat2,last=dull,out2[i]=flat2,e[i]=3*(flat2-.86*was)**2,sum2+=e[i]-(i>=W6?e[i-W6]:
0),top2=Math.max(top2,sum2/W6),peak=Math.max(peak,Math.abs(flat2))}let k=Math.min(.1*loud/Math.sqrt(top2),1.5/peak);for(let i=0;i<out2.length;i++)out2[i]=Math.tanh(out2[i]*k*1.1)*.82*
edge(i,out2.length,0,.01);return out2}var sung=d=>[[0,.25],[Math.min(.3,.06/d),1],[Math.max(.5,1-.12/d),.8],[1,0]],KIT={sung,chip,tune,mix:mix3,throat,table:table2,note:note2,TRI,DOWN:DOWN3,
FADE,SWELL},SHARED={...tunesOf(KIT),scratch:()=>mix3([chip(0,.14,[[0,900],[1,4200]],{w:"metal",env:SWELL}),chip(.13,.2,[[0,3800],[1,420]],{w:"metal",env:SWELL,g:1.2}),chip(.05,.28,
[[0,240],[.3,760],[1,90]],{duty:.25,env:DOWN3,g:.6})],{loud:.7}),feedback:()=>mix3([chip(0,.32,[[0,1250],[.7,1720],[1,1650]],{w:TRI,vib:[9,.3],env:[[0,0],[.45,1],[.7,.8],[1,0]]})],
{loud:.4}),micdrop:()=>mix3([chip(0,.13,[[0,260],[1,60]],{w:TRI,env:DOWN3,g:1.8}),chip(0,.06,2600,{w:"noise",env:DOWN3,g:.7}),chip(.5,.08,[[0,230],[1,80]],{w:TRI,env:DOWN3,g:.9}),chip(
.81,.06,[[0,210],[1,90]],{w:TRI,env:DOWN3,g:.5})],{loud:.8,echo:[.13,.2]}),referee:()=>mix3([[0,.09],[.13,.34]].map(([t,d])=>[chip(t,d,[[0,2450],[.15,2900],[1,2800]],{w:TRI,vib:[27,
1.1],env:[[0,.3],[.1,1],[.85,.8],[1,0]]}),chip(t,d,6200,{w:"noise",env:SWELL,g:.14})]),{loud:.62,echo:[.09,.15]}),twang:()=>mix3([chip(0,.03,7e3,{w:"metal",env:DOWN3,g:.8}),chip(.01,
.42,[[0,1180],[.12,760],[1,590]],{w:TRI,vib:[19,1.5],env:DOWN3,g:1.2}),chip(.01,.2,[[0,2360],[1,1300]],{duty:.25,vib:[19,1.5],env:FADE,g:.35}),chip(.05,.16,[[0,2200],[.5,7600],[1,3400]],
{w:"noise",env:SWELL,g:.35})],{loud:.65}),rolling:()=>mix3([[0,.07,.145,.225,.315,.415,.525,.65].map((t,i)=>[chip(t,.045,[[0,(i%2?390:440)-12*i],[1,210]],{w:TRI,env:DOWN3}),chip(t,
.03,3200-150*i,{w:"noise",env:FADE,g:.25})]),[.8,.9,.98,1.04,1.085,1.12].map((t,i)=>chip(t,.04,[[0,i%2?620:540],[1,300]],{w:TRI,env:DOWN3,g:.9-.12*i}))],{loud:.55}),cricket:()=>mix3(
[0,.62].map(t=>[0,.05,.1].map(u=>chip(t+u,.035,[[0,4100],[1,4350]],{w:TRI,env:SWELL}))),{loud:.42}),sting:()=>mix3([chip(0,.34,[[0,150],[.15,82],[1,52]],{w:TRI,env:DOWN3,g:1.5}),chip(
0,.16,[[0,620],[.3,430],[1,330]],{w:TRI,env:DOWN3,g:.7}),chip(0,.07,[[0,2400],[1,700]],{w:"noise",env:FADE,g:.8})],{loud:.9}),magic:()=>mix3([chip(0,.2,[[0,260],[1,1560]],{duty:.25,
env:SWELL,g:.7}),chip(.17,.12,[[0,8e3],[1,2600]],{w:"noise",env:FADE,g:.5}),[84,91,88,96].map((n,i)=>chip(.18+i*.055,.15,note2(n),{w:TRI,env:FADE}))],{loud:.6,echo:[.09,.22]}),drumroll:()=>mix3(
[Array.from({length:26},(_,i)=>chip(i*.045,.05,2300+i%2*500,{w:"noise",env:DOWN3,g:.25+i*.022})),Array.from({length:13},(_,i)=>chip(i*.09,.06,[[0,210],[1,150]],{w:TRI,env:DOWN3,g:.3+
i*.03}))],{loud:.6}),yellowcard:()=>mix3([chip(0,.09,note2(67),{duty:.25,env:DOWN3}),chip(.11,.34,note2(63),{duty:.25,vib:[6,.25],env:DOWN3}),chip(.11,.3,note2(48),{w:TRI,env:DOWN3})],
{loud:.6}),redcard:()=>mix3([[[60,63,66],0,.16],[[59,62,65],.2,.16],[[54,57,60],.4,.75]].map(([l,t,d])=>l.map(n=>chip(t,d,note2(n),{duty:.25,vib:d>.3?[5,.3]:[0,0],env:DOWN3,g:.6}))).
concat([chip(.4,.5,[[0,120],[1,40]],{w:TRI,env:DOWN3,g:1.8}),chip(.4,.4,5e3,{w:"noise",env:FADE,g:.4})]),{loud:.75}),boo:()=>mix3([0,1,2,3,4,5].map(i=>chip(i*.05,1-i*.03,[[0,150+i*
17],[.25,172+i*19],[1,118+i*14]],{w:throat(160+i*17,[[330,130,1],[780,240,.4]],.6),vib:[4+i*.6,.35],env:SWELL,g:.6})),{loud:.65,echo:[.07,.25]}),tada:()=>mix3([[60,64,67,72].map(n=>chip(
0,.1,note2(n),{duty:.25,env:DOWN3})),[65,69,72,77].map(n=>chip(.14,.6,note2(n),{duty:.25,vib:[6,.2],env:DOWN3})),chip(.14,.5,9e3,{w:"noise",env:FADE,g:.5})],{loud:.75}),powerdown:()=>mix3(
[chip(0,1.3,[[0,520],[.25,430],[1,38]],{duty:.25,env:[[0,1],[.7,.8],[1,0]]}),chip(.05,1.2,[[0,262],[1,30]],{w:TRI,vib:[5,.8],env:DOWN3})],{loud:.7}),startup:()=>mix3([tune(0,[[60,6],
[67,6],[72,6],[76,6],[79,30]],{w:TRI,env:FADE}),chip(.4,.7,note2(84),{duty:.125,env:FADE,g:.4}),chip(.4,.7,note2(88),{duty:.125,env:FADE,g:.4})],{loud:.7,echo:[.14,.3]}),snooze:()=>mix3(
[chip(0,.42,[[0,88],[.6,112],[1,96]],{w:TRI,arp:[1,1.3],pace:2,env:SWELL,g:1.4}),chip(.02,.4,[[0,900],[1,1500]],{w:"noise",env:SWELL,g:.3})],{loud:.6}),crowd:()=>mix3([chip(0,1.7,[
[0,1500],[.2,3600],[.6,3e3],[1,1400]],{w:"noise",env:SWELL,g:.9}),[0,1,2,3,4,5].map(i=>chip(.05+i*.07,1.2-i*.08,[[0,330+47*i],[.3,520+61*i],[1,430+40*i]],{duty:.25,vib:[7+i,.7],env:SWELL,
g:.3})),[.2,.55,.95].map(t=>chip(t,.16,[[0,1500],[1,2300]],{w:TRI,env:SWELL,g:.5}))],{loud:.7}),groan:()=>mix3([chip(0,1.1,[[0,1700],[1,600]],{w:"noise",env:SWELL,g:.5}),[0,1,2,3,4].
map(i=>chip(i*.03,1.1,[[0,300+36*i],[.25,290+34*i],[1,170+22*i]],{duty:.25,vib:[5+i,.4],env:SWELL,g:.45}))],{loud:.65}),coin:()=>mix3([tune(0,[[81,5],[88,18]],{env:FADE,duty:.5})],
{loud:.7}),snailbell:()=>mix3([[0,91],[.16,95],[.34,98]].map(([t,n])=>[chip(t,.4,note2(n),{w:TRI,env:FADE}),chip(t,.14,note2(n+12),{duty:.25,env:FADE,g:.25})]),{loud:.5,echo:[.15,.22]}),
bundle:()=>mix3([chip(0,.2,[[0,150],[1,48]],{w:TRI,g:1.7,env:DOWN3}),chip(0,.13,[[0,1500],[1,380]],{w:"noise",env:FADE,g:.9}),chip(.11,.06,1900,{w:"noise",env:SWELL,g:.3}),chip(.17,
.05,[[0,210],[1,120]],{w:TRI,env:DOWN3,g:.7})],{loud:.8}),strain:()=>mix3([[0,.09],[.1,.08],[.19,.07],[.27,.1]].map(([t,d],i)=>[chip(t,d,[[0,230+45*i],[1,300+60*i]],{duty:.125,arp:[
1,0],env:SWELL,g:.8}),chip(t,d,2600+500*i,{w:"noise",env:SWELL,g:.3})]),{loud:.42}),unknot:()=>mix3([chip(0,.03,7600,{w:"noise"}),chip(.01,.13,[[0,1250],[1,300]],{duty:.5,env:FADE,
g:.8}),chip(.03,.26,[[0,1600],[.4,6800],[1,2400]],{w:"noise",env:SWELL,g:.6}),chip(.02,.16,[[0,260],[1,520]],{w:TRI,env:DOWN3})],{loud:.75}),unfold:()=>mix3([chip(0,.2,[[0,1300],[.5,
3600],[1,1500]],{w:"noise",env:SWELL}),chip(.15,.09,[[0,900],[1,420]],{w:"noise",env:FADE,g:.8}),chip(.15,.08,[[0,130],[1,70]],{w:TRI,env:DOWN3,g:.8})],{loud:.5}),dressed:()=>mix3(
[chip(0,.09,[[0,1800],[1,4200]],{w:"noise",env:SWELL,g:.7}),chip(.07,.07,[[0,260],[1,170]],{w:TRI,env:DOWN3,g:1.2}),tune(.11,[[83,4],[90,12]],{w:TRI,env:FADE})],{loud:.6}),find1:()=>mix3(
[tune(0,[[79,5],[84,14]],{w:TRI,env:FADE,g:1.1})],{loud:.6,echo:[.12,.2]}),find2:()=>mix3([tune(0,[[76,5],[79,5],[84,18]],{w:TRI,env:FADE,g:1.1}),chip(.17,.25,note2(91),{duty:.25,env:FADE,
g:.3})],{loud:.62,echo:[.12,.22]}),find3:()=>mix3([tune(0,[[72,5],[76,5],[79,5],[84,8],[88,22]],{duty:.25}),tune(0,[[60,15],[67,30]],{w:TRI,g:1.1}),[96,100,103].map((n,i)=>chip(.42+
i*.07,.16,note2(n),{w:TRI,env:FADE,g:.5}))],{loud:.68,echo:[.13,.25]}),find4:()=>mix3([tune(0,[[67,5],[72,5],[76,5],[79,8],[76,5],[79,5],[84,32]],{duty:.25,vib:[6,.15]}),tune(0,[[55,
15],[60,18],[64,32]],{w:TRI,g:1.2}),[76,79].map(n=>chip(.55,.55,note2(n),{duty:.125,env:FADE,g:.4})),[96,100,103,108].map((n,i)=>chip(.62+i*.07,.18,note2(n),{w:TRI,env:FADE,g:.5}))],
{loud:.74,echo:[.14,.28]}),find5:()=>mix3([chip(0,.3,[[0,3200],[.2,8800],[1,3e3]],{w:"noise",env:FADE,g:.4}),chip(0,.4,[[0,120],[1,48]],{w:TRI,env:DOWN3,g:1.5}),tune(0,[[72,6],[null,
1],[72,4],[72,4],[79,15],[77,5],[76,5],[74,5],[84,46]],{duty:.25,vib:[6,.15]}),tune(0,[[60,15],[64,15],[65,8],[67,7],[72,46]],{w:TRI,g:1.3}),[76,79].map(n=>chip(.76,.75,note2(n),{duty:.125,
env:FADE,g:.45})),[96,100,103,108,112,115].map((n,i)=>chip(.84+i*.065,.2,note2(n),{w:TRI,env:FADE,g:.5}))],{loud:.82,echo:[.15,.3]}),hop:()=>mix3([chip(0,.17,[[0,210],[.3,260],[1,620]],
{duty:.25,env:DOWN3})],{loud:.65}),thump:()=>mix3([chip(0,.17,[[0,190],[1,45]],{w:TRI,g:1.6,env:DOWN3}),chip(0,.1,[[0,2400],[1,500]],{w:"noise",env:FADE})],{loud:.85}),knock:()=>mix3(
[chip(0,.06,[[0,420],[1,210]],{w:TRI,g:1.5,env:FADE}),chip(0,.02,5200,{w:"metal",g:.5})],{loud:.75}),pop:()=>mix3([chip(0,.03,9e3,{w:"noise"}),chip(.02,.09,[[0,900],[1,260]],{duty:.5,
env:FADE,g:.7})],{loud:.75}),gulp:()=>mix3([chip(0,.1,[[0,300],[1,130]],{w:TRI}),chip(.12,.1,[[0,150],[1,420]],{w:TRI,env:DOWN3})],{loud:.75}),splash:()=>mix3([chip(0,.34,[[0,9e3],
[.25,4200],[1,1300]],{w:"noise",env:FADE}),[0,1,2].map(i=>chip(.1+i*.07,.05,[[0,500+170*i],[1,1e3+260*i]],{w:TRI,g:.7}))],{loud:.7}),flap:()=>mix3([0,1,2].map(i=>chip(i*.13,.09,[[0,
900],[.5,2600],[1,1e3]],{w:"noise",env:SWELL})),{loud:.5}),whoosh:()=>mix3([chip(0,.36,[[0,700],[.6,5200],[1,1500]],{w:"noise",env:SWELL})],{loud:.5}),tummy:()=>mix3([[1,1],[4,.45]].
map(([up,g])=>chip(0,.7,[[0,70*up],[.25,104*up],[.5,66*up],[.75,116*up],[1,72*up]],{w:TRI,arp:[1,1.19],pace:2,env:[[0,.5],[.3,1],[.8,.9],[1,.1]],g})),{loud:.95}),levelup:()=>mix3([
tune(0,[[67,5],[71,5],[74,5],[79,5],[83,5],[86,22]],{duty:.25}),tune(0,[[55,15],[62,10],[67,22]],{w:TRI,g:1.2})],{loud:.85}),fanfare:()=>mix3([tune(0,[[72,6],[null,1],[72,4],[null,
1],[72,4],[76,9],[79,24]],{duty:.25}),tune(0,[[60,7],[null,9],[64,9],[60,24]],{w:TRI,g:1.2})],{loud:.8}),step:()=>mix3([chip(0,.04,[[0,300],[1,140]],{w:TRI,env:DOWN3}),chip(0,.03,[
[0,900],[1,600]],{w:TRI,env:FADE,g:.5})],{loud:.5}),patter:()=>mix3([0,.09,.18,.27].flatMap((t,i)=>[chip(t,.05,[[0,i%2?420:360],[1,150]],{w:TRI,g:1.3,env:DOWN3}),chip(t,.03,2600,{w:"\
noise",g:.5,env:FADE})]),{loud:.6}),gallop:()=>mix3([0,.1,.24].map((t,i)=>chip(t,.09,[[0,i>1?230:190],[1,60]],{w:TRI,g:i>1?1.6:1.2,env:DOWN3})).concat([0,.1,.24].map(t=>chip(t,.05,
[[0,760],[1,480]],{w:TRI,g:.7,env:FADE})),[0,.1,.24].map(t=>chip(t,.03,2300,{w:"noise",g:.8,env:FADE}))),{loud:.7}),key:()=>mix3([chip(0,.02,5200,{w:"metal",env:FADE}),chip(0,.03,[
[0,900],[1,500]],{duty:.25,g:.3})],{loud:.6}),keys:()=>mix3([0,.09,.15,.26,.33].map((t,i)=>chip(t,.02,4300+500*(i*3%4),{w:"metal",env:FADE})),{loud:.4}),scribble:()=>mix3([0,.1,.2,
.31].map((t,i)=>chip(t,.07,i%2?[[0,5200],[1,8e3]]:[[0,8e3],[1,5e3]],{w:"noise",env:SWELL})),{loud:.42}),page:()=>mix3([chip(0,.16,[[0,3e3],[.6,9e3],[1,5e3]],{w:"noise",env:SWELL}),
chip(.15,.03,2600,{w:"noise",env:FADE})],{loud:.55}),rustle:()=>mix3([0,.07,.17,.25].map((t,i)=>chip(t,.06,3200+1400*(i%3),{w:"noise",env:SWELL})),{loud:.5}),snore:()=>mix3([chip(0,
.75,[[0,700],[.7,1500],[1,900]],{w:"noise",env:SWELL,g:.5}),chip(0,.7,[[0,131],[.6,185],[1,165]],{w:TRI,env:SWELL}),chip(.85,.5,[[0,1500],[1,700]],{w:"noise",env:SWELL,g:.4})],{loud:.45}),
camera:()=>mix3([chip(0,.025,7e3,{w:"metal",env:FADE}),chip(.07,.05,[[0,9e3],[1,3e3]],{w:"noise",env:FADE}),chip(.2,.22,[[0,1500],[1,4200]],{duty:.125,env:FADE,g:.35})],{loud:.7}),
bell:()=>mix3([chip(0,.5,note2(88),{w:TRI,env:FADE}),chip(0,.3,note2(100),{duty:.25,env:FADE,g:.3})],{loud:.55,echo:[.16,.25]}),gong:()=>mix3([chip(0,1.1,[[0,224],[1,214]],{w:TRI,vib:[
5,.2],env:FADE,g:1.2}),chip(0,.8,[[0,604],[1,590]],{w:TRI,env:FADE,g:.35}),chip(0,.12,900,{w:"metal",env:DOWN3,g:.4})],{loud:.7,echo:[.21,.3]}),twinkle:()=>mix3([91,95,98,103].map(
(n,i)=>chip(i*.07,.12,note2(n),{duty:.5,env:FADE,g:.8})),{loud:.45,echo:[.13,.35]}),tick:()=>mix3([chip(0,.02,1800,{duty:.5}),chip(.25,.02,1350,{duty:.5})],{loud:.35}),crackle:()=>mix3(
[0,.06,.19,.24,.41,.52].map((t,i)=>chip(t,.03,2400+1300*(i*2%5),{w:"noise",env:FADE,g:1-i%3*.25})),{loud:.4}),crumble:()=>mix3([0,.05,.12,.2,.29,.4].flatMap((t,i)=>[chip(t,.07,2200-
i*260,{w:"noise",env:FADE}),chip(t,.06,[[0,210-i*16],[1,90]],{w:TRI,g:1.2})]),{loud:.8}),crack:()=>mix3([0,.05].map((t,i)=>chip(t,.05,8e3-i*3500,{w:"noise",env:DOWN3})).concat(chip(
.01,.05,[[0,500],[1,180]],{w:TRI})),{loud:.7}),boom:()=>mix3([chip(0,.9,[[0,5e3],[.15,1300],[1,200]],{w:"noise",env:FADE,g:1.2}),chip(0,.5,[[0,130],[1,32]],{w:TRI,g:1.6,env:DOWN3})],
{loud:1}),clink:()=>mix3([chip(0,.13,2350,{duty:.5,env:FADE}),chip(.03,.16,3130,{duty:.25,env:FADE,g:.6})],{loud:.5}),clang:()=>mix3([chip(0,.35,1500,{w:"metal",env:FADE}),chip(0,.3,
[[0,740],[1,730]],{duty:.125,env:FADE,g:.8})],{loud:.7,echo:[.12,.2]}),drip:()=>mix3([chip(0,.07,[[0,620],[1,1500]],{w:TRI,env:DOWN3})],{loud:.45,echo:[.15,.3]}),bubbles:()=>mix3([
0,.09,.21,.29].map((t,i)=>chip(t,.06,[[0,380+130*(i*3%4)],[1,900+200*(i*3%4)]],{w:TRI,env:DOWN3})),{loud:.5}),waves:()=>mix3([chip(0,1.2,[[0,1400],[.45,5200],[1,1100]],{w:"noise",env:SWELL})],
{loud:.4}),wind:()=>mix3([chip(0,1.1,[[0,900],[.3,2300],[.6,1500],[.8,2600],[1,800]],{w:"noise",env:SWELL})],{loud:.4}),engine:()=>mix3([...[0,.13,.25,.36,.47,.58].map((t,i)=>chip(
t,.09,[[0,1500-60*i],[1,700]],{w:"noise",env:DOWN3,g:.8})),...[0,.13,.25,.36,.47,.58].map(t=>chip(t,.1,[[0,210],[1,120]],{w:TRI,env:DOWN3,g:1.2}))],{loud:.55}),whirr:()=>mix3([chip(
0,.75,[[0,330],[.25,620],[.8,660],[1,390]],{w:TRI,env:SWELL}),chip(0,.75,[[0,660],[.25,1240],[.8,1320],[1,780]],{w:TRI,env:SWELL,g:.3}),chip(0,.75,[[0,2200],[.3,4200],[1,2400]],{w:"\
noise",env:SWELL,g:.3})],{loud:.36}),boing:()=>mix3([chip(0,.4,[[0,180],[.12,520],[.3,260],[.5,430],[.75,300],[1,360]],{duty:.25,env:DOWN3})],{loud:.6}),whistle:()=>mix3([chip(0,.18,
[[0,1100],[1,1900]],{w:TRI}),chip(.22,.32,[[0,1900],[.3,2100],[1,1250]],{w:TRI,env:DOWN3})],{loud:.5}),slide:()=>mix3([chip(0,.6,[[0,1500],[1,240]],{w:TRI,env:DOWN3})],{loud:.55}),
drum:()=>mix3([0,.16,.24,.4].map((t,i)=>chip(t,.1,[[0,i%3?260:170],[1,60]],{w:TRI,g:1.4,env:DOWN3})).concat([.08,.32].map(t=>chip(t,.04,9e3,{w:"noise",env:FADE,g:.5}))),{loud:.7}),
saber:()=>mix3([...[1,1.012].map(q=>chip(0,.6,[[0,165*q],[.3,330*q],[.7,220*q],[1,233*q]],{w:TRI,env:SWELL})),chip(0,.6,[[0,330],[.3,660],[.7,440],[1,466]],{duty:.5,env:SWELL,g:.18}),
chip(0,.3,[[0,2e3],[1,7e3]],{w:"noise",g:.2,env:SWELL})],{loud:.55}),laser:()=>mix3([chip(0,.26,[[0,2600],[1,260]],{duty:.25,env:DOWN3})],{loud:.5}),creak:()=>mix3([chip(0,.6,[[0,430],
[.35,700],[.55,590],[1,930]],{w:TRI,vib:[7,.5],env:SWELL}),chip(0,.6,[[0,860],[.35,1400],[.55,1180],[1,1860]],{w:TRI,vib:[7,.5],env:SWELL,g:.25}),chip(0,.05,1900,{w:"noise",env:DOWN3,
g:.35})],{loud:.34}),snow:()=>mix3([0,.05,.1].map((t,i)=>chip(t,.07,1500+500*i,{w:"noise",env:FADE})),{loud:.45}),ice:()=>mix3([chip(0,.5,[[0,5e3],[.5,8500],[1,4e3]],{w:"noise",env:SWELL,
g:.6}),chip(.05,.3,[[0,1900],[1,2300]],{duty:.125,env:SWELL,g:.2})],{loud:.65}),fire:()=>mix3([chip(0,.8,[[0,700],[.2,2400],[1,900]],{w:"noise",vib:[9,2],env:FADE})],{loud:.6}),splat:()=>mix3(
[chip(0,.14,[[0,2600],[1,500]],{w:"noise",env:FADE}),chip(.02,.14,[[0,380],[1,90]],{w:TRI,env:DOWN3})],{loud:.7}),squeak:()=>mix3([chip(0,.09,[[0,1300],[1,2300]],{duty:.5}),chip(.12,
.09,[[0,2200],[1,1300]],{duty:.5,env:DOWN3})],{loud:.45}),ufo:()=>mix3([chip(0,1,[[0,620],[1,760]],{w:TRI,vib:[7,3.5],env:SWELL})],{loud:.5,echo:[.17,.3]}),organ:()=>mix3([[45,57,60,
64],[44,56,59,64]].flatMap((l,i)=>l.map(n=>chip(i*.4,i?.7:.38,note2(n+12),{duty:.5,env:DOWN3,g:.6}))),{loud:.75,echo:[.18,.3]}),suspense:()=>mix3([tune(0,[[57,10],[60,10],[58,10],[
63,26]],{w:TRI,g:1.2}),tune(0,[[69,10],[72,10],[70,10],[75,26]],{duty:.5,g:.16})],{loud:.6,echo:[.2,.3]}),birthday:()=>mix3([tune(0,[[67,11],[67,5],[69,16],[67,16],[72,16],[71,32],
[67,11],[67,5],[69,16],[67,16],[74,16],[72,32],[67,11],[67,5],[79,16],[76,16],[72,16],[71,16],[69,24],[77,11],[77,5],[76,16],[72,16],[74,16],[72,36]],{duty:.25}),tune(16*FRAME,[[48,
16],[55,16],[55,16],[43,16],[55,16],[55,16],[43,16],[53,16],[53,16],[48,16],[55,16],[55,16],[48,16],[52,16],[55,16],[53,16],[57,24],[53,16],[48,16],[55,16],[43,16],[48,36]],{w:TRI,
g:1.2})],{loud:.55,echo:[.18,.2]}),waltz:()=>mix3([tune(0,[[76,12],[79,6],[83,12],[81,6],[79,18]],{duty:.5}),tune(0,[[52,6],[64,6],[64,6],[50,6],[62,6],[62,24]],{w:TRI})],{loud:.55}),
riff:()=>mix3([tune(0,[[64,6],[67,6],[null,3],[69,6],[67,3],[72,14]],{duty:.25}),tune(0,[[40,9],[40,6],[45,9],[43,14]],{w:TRI,g:1.4})],{loud:.6}),ditty:()=>mix3([tune(0,[[72,9],[74,
5],[76,9],[81,5],[79,14],[76,5],[77,9],[74,5],[72,9],[71,5],[72,30]],{w:TRI,vib:[6,.25],g:1.2}),tune(0,[48,60,53,57,55,59,48].map(n=>[n,14]),{duty:.125,g:.4})],{loud:.6}),funk:()=>mix3(
[tune(0,[[41,7],[null,7],[41,4],[44,7],[46,7],[null,5],[41,5],[51,7],[48,7],[null,4],[46,5],[41,24]],{w:TRI,g:1.6}),...[0,.47,.93,1.4].map((t,i)=>i%2?chip(t,.12,3200,{w:"noise",env:DOWN3,
g:.7}):chip(t,.12,[[0,180],[1,45]],{w:TRI,env:DOWN3,g:1.6})),chip(.7,.07,note2(75),{duty:.25,arp:[1,1.2,1.5]}),chip(1.17,.07,note2(75),{duty:.25,arp:[1,1.2,1.5]})],{loud:.75}),techno:()=>mix3(
[...[0,1,2,3,4,5].map(i=>chip(i*.44,.13,[[0,190],[1,42]],{w:TRI,env:DOWN3,g:1.7})),...[0,1,2,3,4,5].map(i=>chip(i*.44+.22,.05,9e3,{w:"noise",env:DOWN3,g:.4})),...[57,57,60,57,64,57,
62,60,57,57,60,57,67,64,62,60,57,57,60,57,64,69].map((n,i)=>chip(i*.11,.09,note2(n),{duty:.25,env:DOWN3,g:.7}))],{loud:.7}),surfrock:()=>mix3([tune(0,[[64,5],[64,5],[67,5],[67,5],[
71,5],[71,5],[74,5],[74,5],[73,5],[73,5],[69,5],[69,5],[71,28]],{duty:.125,vib:[9,.3]}),tune(0,[[40,10],[47,10],[43,10],[47,10],[45,10],[45,10],[40,28]],{w:TRI,g:1.4})],{loud:.65,echo:[
.14,.3]}),moo:()=>mix3([chip(0,.9,[[0,196],[.2,247],[.7,233],[1,165]],{w:throat(233,[[420,180,1],[900,260,.3]],.9),vib:[5,.25],env:SWELL})],{loud:.6}),baa:()=>mix3([chip(0,.6,[[0,360],
[.2,420],[1,350]],{duty:.125,vib:[9,1.2],env:DOWN3})],{loud:.5}),lullaby:()=>mix3([tune(0,[[79,12],[76,12],[74,12],[72,26]],{w:TRI})],{loud:.45,echo:[.2,.35]}),strings:()=>mix3([chip(
0,.5,note2(69),{duty:.5,vib:[6,.4],env:SWELL}),chip(.42,.5,note2(68),{duty:.5,vib:[6,.4],env:SWELL}),chip(.84,.9,note2(64),{duty:.5,vib:[6,.4],env:SWELL})],{loud:.5,echo:[.17,.25]}),
heroic:()=>mix3([tune(0,[[67,8],[64,5],[69,8],[71,5],[76,33]],{duty:.25}),tune(0,[[48,16],[55,13],[60,30]],{w:TRI,g:1.2})],{loud:.7,echo:[.15,.2]}),west:()=>mix3([tune(0,[[76,10],[
83,5],[81,5],[78,10],[71,26]],{w:TRI,vib:[6,.3]})],{loud:.55,echo:[.24,.45]}),bleeps:()=>mix3([tune(0,[[72,4],[79,4],[76,4],[84,8]],{duty:.5})],{loud:.45}),lose:()=>mix3([tune(0,[[
71,7],[67,7],[64,7],[59,20]],{duty:.5})],{loud:.55}),aww:()=>mix3([tune(0,[[62,14],[61,14],[60,14]],{duty:.25,vib:[5,.2]}),chip(.7,.7,[[0,note2(59)],[1,note2(56)]],{duty:.25,vib:[7,
.8],env:DOWN3})],{loud:.55}),woof:()=>mix3([0,.2].flatMap(t=>[chip(t,.13,[[0,190],[.25,340],[1,120]],{duty:.25,arp:[1,1.06],env:DOWN3}),chip(t,.09,[[0,1500],[1,600]],{w:"noise",env:FADE,
g:.6})]),{loud:.65}),yip:()=>mix3([chip(0,.11,[[0,620],[.4,1500],[1,900]],{duty:.5,env:DOWN3}),chip(.1,.12,[[0,900],[.3,1250],[1,700]],{duty:.25,env:DOWN3,g:.5})],{loud:.55}),pant:()=>mix3(
[chip(0,.12,[[0,1100],[1,2100]],{w:"noise",env:SWELL})],{loud:.28}),slurp:()=>mix3([chip(0,.4,[[0,900],[.8,3800],[1,5200]],{w:"noise",arp:[1,.6],env:SWELL}),chip(.04,.4,[[0,190],[.7,
420],[1,900]],{w:TRI,vib:[22,2],env:SWELL,g:.9})],{loud:.5}),sniff:()=>mix3([0,.16].map(t=>chip(t,.1,[[0,2600],[1,5600]],{w:"noise",env:SWELL})),{loud:.36}),whine:()=>mix3([chip(0,
.42,[[0,620],[.3,940],[.6,860],[1,540]],{w:TRI,vib:[9,.35],env:SWELL}),chip(0,.42,[[0,1240],[.3,1880],[.6,1720],[1,1080]],{duty:.25,vib:[9,.35],env:SWELL,g:.16})],{loud:.55}),huh:()=>mix3(
[chip(0,.26,[[0,430],[.4,460],[1,860]],{w:TRI,env:SWELL}),chip(0,.26,[[0,860],[.4,920],[1,1720]],{duty:.25,env:SWELL,g:.16})],{loud:.55}),paws:()=>mix3([0,.04,.16,.2].map((t,i)=>[chip(
t,.08,[[0,i>1?175:150],[1,52]],{w:TRI,env:DOWN3,g:i>1?1:1.3}),chip(t,.035,[[0,1300],[1,500]],{w:"noise",env:FADE,g:.3})]),{loud:.6}),snap:()=>mix3([chip(0,.03,4200,{w:"noise",env:FADE,
g:.6}),chip(.015,.07,[[0,760],[1,150]],{w:TRI,env:DOWN3,g:1.5})],{loud:.7}),clatter:()=>mix3([[0,1],[.13,.6],[.21,.35]].map(([t,g],i)=>[chip(t,.07,[[0,520-60*i],[1,240]],{w:TRI,env:FADE,
g:1.4*g}),chip(t,.02,3800,{w:"metal",g:.35*g})]).concat([[chip(.01,.2,2350,{duty:.25,env:FADE,g:.3})]]),{loud:.65}),scrape:()=>mix3([chip(0,.4,[[0,900],[.5,1500],[1,800]],{w:"metal",
arp:[1,.8],env:SWELL})],{loud:.4}),buzz:()=>mix3([chip(0,.5,[[0,370],[.5,440],[1,350]],{w:TRI,vib:[7,.6],env:SWELL}),chip(.03,.44,[[0,745],[.5,884],[1,704]],{w:TRI,vib:[7,.6],env:SWELL,
g:.25})],{loud:.36}),horn:()=>mix3([chip(0,.16,392,{duty:.25}),chip(0,.16,494,{duty:.25}),chip(.22,.3,392,{duty:.25,env:DOWN3}),chip(.22,.3,494,{duty:.25,env:DOWN3})],{loud:.65})},
TAKES2=12,LATE=1500,IDLE=6e4,ROUNDS=4,VOICES=4,STEPS3=[.6,.4,.25,.12],TOLD=[1,.8,.6,.45,.35],AGAIN3=[1,.75,.55,.4],REST3=15e3,LISTENS=["groove"],TUNE2=2.4,FULL3=.8,gainOf=volume=>FULL3*
(clamp3(volume,0,MAX_VOLUME)/MAX_VOLUME)**1.6,ROOM2=4,lean=v=>{let a=Math.abs(v);return a<=.6?v:Math.sign(v)*(.6+.37*Math.tanh((a-.6)/.37))},LEAN=Float32Array.from({length:8193},(_,i)=>lean(
(i/4096-1)*ROOM2)),at3=(l,i)=>l[Math.min(i,l.length-1)],told=pet=>!!(pet.scene||pet.cast||pet.part),getsAbout=(pack3,id)=>id==="pace"||id===pack3.hang?.walk?.id||Object.values(pack3.
moves||{}).some(m=>m.id===id);function cuesIn(pack3,id,from,to,all2=1/0){let loud=pack3.sounds?.cues[id],cues=loud||pack3.sounds?.soft?.[id],skip=loud?2:4,ends2=pack3.sounds?.ends?.[id];
if(!cues&&!ends2)return[];let a=pack3.intro(id),z=pack3.outro(id),len=pack3.total(id)-a-z,out2=[],end=all2-z,{bag}=pack3.sounds;for(let f=from;(ends2||bag)&&f<=to;f++){let name;f<a?
name=ends2?.first?ends2.first[f]:a>=TAKES2&&bag?.first?.[f]:f>=end&&(name=ends2?.last?ends2.last[f-end]:z>=TAKES2&&bag?.last?.[all2-f]),name&&out2.push(name)}for(let f=Math.max(a,from);cues&&
f<=to&&f<end;f++){let round7=Math.floor((f-a)/len),name=cues[(f-a)%len],every2=getsAbout(pack3,id)&&pack3.sounds.calls?.includes(name);name&&(pack3.anims[id].once?!round7:every2||round7<
ROUNDS||round7%skip===0)&&out2.push(name)}return out2}var SAYS={giggle:[[0,.08,0],[.11,.08,4],[.22,.08,0],[.33,.08,5],[.44,.14,2]],squeak:[[0,.06,7],[.07,.12,14]]},said=({sing=hum,
tone=60}={},name)=>SAYS[name]&&(k=>k.mix(SAYS[name].flatMap(([at4,d,n])=>[sing(k,tone+n,d)].flat(3).map(c=>({...c,at:c.at+at4}))))),keyOf2=({id,sounds})=>sounds?.key||id,parts2=new Map,
partFor=pack3=>{let{id,sounds}=pack3,k=keyOf2(pack3);return parts2.has(k)||parts2.set(k,()=>loop(mix3(partOf(KIT,sounds?.plays||id,!1,sounds?.sing||hum),{loud:.7}),RATE)),parts2.get(
k)},recipe=(pack3,name)=>(name==="part"&&pack3.id?partFor(pack3):0)||pack3.sounds?.make?.[name]||pack3.id&&said(pack3.sounds,name)||SHARED[name],pause=(ms=0)=>new Promise(done2=>setTimeout(
done2,ms)),Sounds=class{constructor(world,{Context=globalThis.AudioContext||globalThis.webkitAudioContext,time=()=>performance.now()}={}){Object.assign(this,{world,Context,time,ready:new Map,
last:new Map,muted:new Set,ways:new WeakMap,music:new WeakMap,out:null,tune:null}),this.voices=[],this.pressed=-1/0}get on(){return!!this.Context&&this.world.settings.on!==!1&&this.
world.settings.sound&&this.world.settings.volume>0}get may(){return this.free||=this.out?.state==="running",this.touched||!!globalThis.navigator?.userActivation?.hasBeenActive||this.
free}probe(){if(!(this.probed||this.may)&&(this.probed=!0,globalThis.navigator?.getAutoplayPolicy?.("audiocontext")!=="disallowed"))try{this.out||=new this.Context}catch{this.Context=
null}}touch(e){e?.isTrusted!==!1&&(this.touched=!0,e&&e.type!=="keydown"&&(this.pressed=this.time()),this.on&&this.wake())}get clicked(){return this.time()-this.pressed<250}quiet(pet){
let{heard}=this.world;return this.world.calm(pet?.answers)||document.hidden||!((heard?heard():document.hasFocus())||pet?.answers)}frames(pet,from,to){if(!this.on)return;let{player}=pet,
t=this.tune;if(t?.pet===pet&&(t.id!==player.id||this.quiet(pet))&&this.end(.08),t?.pet===pet&&(t.seen=this.time()),this.settle(pet),this.resume(pet),pet.jumps===player.id||player.id===
pet.pack.moves?.sneak?.id&&!told(pet)&&!pet.answers)return;let{pack:pack3}=pet,len=pack3.total(player.id)-pack3.intro(player.id)-pack3.outro(player.id),round7=pack3.anims[player.id].
once?0:Math.max(0,Math.floor((to-pack3.intro(player.id))/len)),way=getsAbout(pack3,player.id)&&this.under(pet);for(let name of cuesIn(pack3,player.id,Math.max(from,to-4),to,player.
on?1/0:player.length))this.cue(pet,name,way&&pack3.sounds.calls?.includes(name)?this.calling(pet):way||name==="step"?this.tread(pet):pet.answers||told(pet)?1:at3(AGAIN3,round7))}under(pet){
let t=this.time(),w=this.ways.get(pet);return(!w||t-w.t>REST3)&&this.ways.set(pet,w={n:0}),w.t=t,w}tread(pet){let n=this.under(pet).n++,crowd=pet.answers?1:1+.25*Math.max(0,this.world.
pets.length-1);return pet.answers||told(pet)?at3(TOLD,n)/crowd:(n&&pet.player.id===pet.pack.moves?.run?.id?0:STEPS3[n]||0)/crowd}calling(pet){return(pet.answers||told(pet)?TOLD[1]:
STEPS3[0])/(pet.answers?1:1+.25*Math.max(0,this.world.pets.length-1))}settle(pet){let{id}=pet.player,packing=this.packing(pet);for(let v of this.voices)v.pet===pet&&this.leave(v,v.
id!==id?.35:packing&&!v.packing?.8:1/0);packing&&this.tune?.pet===pet&&this.tune.id===id&&this.leave(this.tune,.2)}packing({pack:pack3,player:{id,f,on:on2,length=pack3.total(id)}}){
let out2=on2?0:pack3.outro(id);return out2>0&&f+1>=length-out2}resume(pet){let m=this.music.get(pet);m&&(m.id!==pet.player.id?this.music.delete(pet):!this.tune&&!this.song&&this.lasts(
pet)&&this.cue(pet,m.name))}leave(v,most2){v.left||!(v.over-v.c.currentTime>most2)||(v.left=!0,v===this.tune&&(this.tune=null),this.fade(v,.12))}obey(){let was=this.silent;this.silent=
!this.on||!!this.world.calm(!0)||document.hidden,this.silent&&was===!1&&this.hush()}cut(scene){for(let v of this.voices)v.scene===scene&&this.leave(v,.2)}cue(pet,name,ease5=1){if(!this.
on||this.sings(pet)||!this.may||this.quiet(pet))return;let{pack:pack3,player}=pet,{soft:soft3}=pack3.sounds||{},asked=pet.answers,still3=[...pack3.states.idle,...pack3.states.quiet||
[]].includes(player.id),music=this.ready.get(`${keyOf2(pack3)} ${name}`)?.duration>TUNE2;music&&this.world.hears&&LISTENS.includes(name)||!asked&&(still3&&soft3?.[player.id]||!music&&
this.voices.length>=VOICES-1)||this.play(pack3,name,this.side(pet),{loud:soft3?.[player.id]&&!asked?.65:1,ease:ease5,pet})&&this.speaks(pet,name)}effect(name,{x,by,loud=.7,pitch,asked=by?.
answers,scene}={}){let t=this.time(),k=by?`${by.pack.id} ${name}`:name;if(!this.on||!this.may||this.quiet({answers:asked})||t-(this.last.get(k)??-1e9)<90||this.voices.length>=VOICES&&
!asked)return;this.last.set(k,t),this.play(by?.pack||{id:""},name,by||x!==void 0?this.side({x:x??by.x}):0,{loud,pitch,scene})&&by&&this.speaks(by,name)}speaks(pet,name){let beats2=pet.
pack.sounds?.mouth?.[name];beats2&&(pet.voice={at:performance.now(),beats:beats2},this.world.wake?.())}enter(pet,asked){this.end(),this.music=new WeakMap,this.effect("scratch",{x:pet.
x,loud:.9,asked});let name=pet.pack.sounds?.enters||`enter-${pet.pack.id}`;setTimeout(()=>this.effect(SHARED[name]?name:"fanfare",{x:pet.x,loud:.8,asked}),380)}small(l){let t=this.
time(),{pack:pack3}=l.pet,name=pack3.sounds?.little;if(!name||this.sings(l.pet)||!this.on||!this.may||this.quiet(l.pet))return;let at4=Math.max(t,this.chatter||0);if(at4-t>600)return;
this.chatter=at4+150;let say2=()=>this.on&&!this.quiet(l.pet)&&this.play(pack3,name,this.side(l),{pitch:.88+l.look%5*.09,loud:.8});at4>t?setTimeout(say2,at4-t):say2()}stage(c,k){let all2=c.
createGain(),vol=()=>this.on&&!this.quiet({answers:!0})?gainOf(this.world.settings.volume)*k:0,watch2=setInterval(()=>{all2.gain.setTargetAtTime(vol(),c.currentTime,.08),this.ears()},
200);return all2.gain.value=vol(),all2.connect(this.desk(c)),clearTimeout(this.nap),{add:(buffer,{loud=1,side:side2=0,loop:loop2=!1,at:at4=0}={})=>{let s=c.createBufferSource(),g=c.
createGain(),pan=c.createStereoPanner?.();return Object.assign(s,{buffer,loop:loop2}),g.gain.value=loud,pan&&(pan.pan.value=side2),s.connect(g),(pan?g.connect(pan):g).connect(all2),
s.start(at4),Object.assign(s,{loud:g.gain})},end:()=>{clearInterval(watch2),all2.gain.setTargetAtTime(0,c.currentTime,.1),c===this.out&&this.wake()}}}async clear(song,work){if(this.
song?.stop(),!this.on||!this.may||!song.pets.size)return null;this.song=song,this.hush();let c=this.wake();c&&await work(c);for(let i=0;c&&c.state!=="running"&&i<20;i++)await pause(
50);return this.song!==song?null:c&&c===this.out&&!this.world.gone?c:(this.song=null,null)}async sing(pets){let cast2=castCarol(pets.map(p=>p.pack.id),Object.fromEntries(pets.map(p=>[
p.pack.id,p.pack.sounds?.tone]))),song={pets:new Set(pets),stop(){}},notes=[],c=await this.clear(song,async c2=>{for(let p of pets){let{notes:l,loud}=cast2.get(p.pack.id)||{notes:[]},
voice=p.pack.sounds?.sing||hum;for(let{at:at4,d,n}of l){let k=`${keyOf2(p.pack)} sings ${n} ${d.toFixed(3)}`;this.ready.has(k)||(this.ready.set(k,this.buffer(c2,mix3(voice(KIT,n,d),
{loud:.8}))),await pause()),notes.push({at:at4,buffer:this.ready.get(k),loud,side:this.side(p)})}}});if(!c)return{stop(){}};let{add,end}=this.stage(c,1/(1+.16*(cast2.size-1))),from=c.
currentTime+.05,singing=notes.map(({at:at4,buffer,loud,side:side2})=>add(buffer,{loud,side:side2,at:from+at4})),done2=setTimeout(()=>song.stop(),Math.max(...notes.map(n=>n.at+n.buffer.
duration))*1e3+200);return song.stop=()=>{if(this.song===song){this.song=null,clearTimeout(done2),end();for(let s of singing)s.stop(c.currentTime+.6)}},song}async jam(pets){let none={
join(){},rest(){},again(){},stop(){}},song={...none,pets:new Set(pets)},band2=pets.map(p=>p.pack.sounds?.plays||p.pack.id),lead=band2.indexOf(leadOf(band2)),made4=[],parts3=new Map,
c=await this.clear(song,async c2=>{song.pets.clear();for(let[i,p]of pets.entries()){let{sounds}=p.pack,first=i===lead,k=`${keyOf2(p.pack)} in the band ${first}`;if(!this.ready.has(
k)){let x=mix3(partOf(KIT,band2[i],first,sounds?.sing||hum),{loud:.8});this.ready.set(k,this.buffer(c2,loop(x,RATE))),await pause()}made4.push(k),parts3.set(p,{x:this.ready.get(k),
loud:loudOf(band2[i],first,band2.some(sings))})}});if(!c)return none;let{add,end}=this.stage(c,1/(1+.14*(pets.length-1))),now4=()=>Math.max(from,c.currentTime),from;return song.again=
()=>{if(this.song===song){from=c.currentTime+.05,song.pets.clear();for(let[p,v]of parts3)v.play?.stop(from),v.play=add(v.x,{loud:0,side:this.side(p),loop:!0,at:from})}},song.again(),
song.join=p=>{let v=parts3.get(p);!v||this.song!==song||song.pets.has(p)||(song.pets.add(p),v.play.loud.setTargetAtTime(v.loud,from+Math.ceil((now4()-from)/.5-.1)*.5,.004))},song.rest=
p=>{song.pets.delete(p)&&parts3.get(p).play.loud.setTargetAtTime(0,c.currentTime,.02)},song.stop=()=>{if(this.song===song){this.song=null,end();for(let{play}of parts3.values())play.
stop(c.currentTime+.6);for(let k of made4)this.ready.delete(k)}},song}score(name,{loud=.7,loop:again=!1,asked}={}){let none={stop(){},slow(){}};if(this.song||!this.on||!this.may||this.
quiet({answers:asked}))return none;let x=this.samples({id:""},name),c=x&&this.wake();if(!c)return none;this.end(),this.music=new WeakMap;let{add,end}=this.stage(c,loud),from=add(x,
{loop:again}),voice={name},quit=(dead=!1)=>{voice.over||(voice.over=!0,this.tune===voice&&(this.tune=null),end(),dead&&from.loud.setTargetAtTime(0,c.currentTime,.006),from.stop(c.currentTime+
(dead?.05:.5)))};return voice.quit=quit,from.onended=()=>quit(),this.tune=voice,{stop:quit,slow:(k,s)=>from.playbackRate.setTargetAtTime(k,c.currentTime,s/3)}}sings(pet){return!!(this.
song?.pets.has(pet)||this.muted.has(pet)||pet.hushed)}desk(c){if(this.table?.c===c)return this.ears(),this.table.into;let into=c.createGain(),bend=c.createWaveShaper?.();return bend?
(into.gain.value=1/ROOM2,bend.curve=LEAN,into.connect(bend).connect(c.destination)):into.connect(c.destination),this.table={c,into},this.ears(),into}ears(){let into=this.table?.into,
n=this.world.settings.ears==="single"?1:2;!into||into.channelCount===n||(into.channelCount=n,into.channelCountMode="explicit")}side(pet){let w=this.world.layer?.clientWidth;return w?
clamp3(pet.x/w*2-1,-1,1)*.5:0}lasts(pet){let p=pet.player,left=p.length-(p.on?0:pet.pack.outro(p.id))-p.f;return!pet.gone&&!pet.pack.anims[p.id].once&&left/(pet.pack.fps(p.id)*p.rate)>=
1}goes({pet,id,seen:seen3}){return pet?.player.id===id&&this.time()-seen3<=500&&this.lasts(pet)}play(pack3,name,side2=0,{pitch=1,loud=1,ease:ease5=1,pet,scene}={}){if(!this.on)return 0;
let x=this.samples(pack3,name),tune2=x?.duration>TUNE2;tune2||(loud*=ease5);let c=x&&loud>0&&this.wake();if(!c)return 0;let now4=this.tune;if(tune2&&this.song||tune2&&now4&&(now4.pet===
pet?now4.name===name:!pet?.answers))return 0;if(tune2)this.end();else for(;this.voices.length>=VOICES;)this.fade(this.voices.shift());if(c.state!=="running")for(let v of this.voices.
splice(0))v.gain.disconnect?.();let from=c.createBufferSource(),gain=c.createGain(),pan=c.createStereoPanner?.(),voice={from,gain,c,packing:!!pet&&this.packing(pet)};return from.buffer=
x,from.playbackRate.value=pitch*(tune2?1:.96+Math.random()*.08),gain.gain.value=loud*gainOf(this.world.settings.volume)/(1+this.voices.length*.3),pan&&(pan.pan.value=side2),from.connect(
gain),(pan?gain.connect(pan):gain).connect(this.desk(c)),tune2&&pet&&this.music.set(pet,{id:pet.player.id,name}),tune2?this.tune=Object.assign(voice,{pet,name,id:pet?.player.id,seen:this.
time()}):this.voices.push(Object.assign(voice,{pet,id:pet?.player.id,scene})),from.onended=()=>{let over6=this.tune===voice;over6&&(this.tune=null),this.voices=this.voices.filter(v=>v!==
voice),over6&&this.goes(voice)&&this.cue(pet,name)},voice.over=c.currentTime+x.duration/from.playbackRate.value,from.start(),voice.late=c.state!=="running"&&setTimeout(()=>c.state!==
"running"&&this.lost(c),LATE),x.duration/from.playbackRate.value}wake(){if(!this.may)return null;let t=this.time(),c=this.out;if(c?.state==="running"&&this.seen&&t-this.seen.t>1e3&&
(c.currentTime<=this.seen.at?(this.lost(c),c=null):this.seen={t,at:c.currentTime}),!c)try{c=this.out=new this.Context}catch{return this.Context=null,null}return c.state!=="running"||
this.napping?(this.napping=!1,this.seen=null,c.resume().then(()=>c===this.out&&!this.napping&&(this.seen={t:this.time(),at:c.currentTime}),()=>{})):this.seen||={t,at:c.currentTime},
clearTimeout(this.nap),this.nap=setTimeout(()=>{this.napping=!0,this.seen=null,c.suspend?.().catch(()=>{})},IDLE),c}lost(c){c===this.out&&(clearTimeout(this.nap),this.voices=[],this.
tune=this.out=this.seen=null,this.napping=!1,c.close?.().catch(()=>{}))}fade({from,gain,c,late:late2},soft3=.02){clearTimeout(late2),gain.gain.setTargetAtTime(0,c.currentTime,soft3),
from.stop(c.currentTime+6*soft3)}end(soft3){this.tune?.quit?this.tune.quit():this.tune&&this.fade(this.tune,soft3),this.tune=null}hush(){this.end(),this.music=new WeakMap;for(let v of this.
voices.splice(0))this.fade(v)}buffer(c,x){let b=c.createBuffer(1,x.length,RATE);return b.copyToChannel(x,0),b}samples(pack3,name){let k=`${keyOf2(pack3)} ${name}`,make2=recipe(pack3,
name);if(!this.ready.has(k)&&make2){let c=this.wake();if(!c)return null;let x=make2(KIT),b=this.buffer(c,x);this.ready.set(k,b)}return this.ready.get(k)}prepare(pet,id){let{pack:pack3}=pet;
if(!this.on||this.quiet(pet)||(this.probe(),!this.may))return;let{cues,soft:soft3,ends:ends2}=pack3.sounds||{},names=[cues?.[id],soft3?.[id],ends2?.[id]?.first,ends2?.[id]?.last].flatMap(
x=>Object.values(x||{}));if(!names.length)return;this.wake();let l=[...new Set(names)].filter(n=>!this.ready.has(`${keyOf2(pack3)} ${n}`));if(!l.length)return;let later2=(fn=>setTimeout(
fn,30)),next=()=>{let n=l.shift();!n||!this.on||this.world.gone||(this.samples(pack3,n),l.length&&later2(next,{timeout:200}))};later2(next,{timeout:200})}sample(){clearTimeout(this.
soon),this.on&&(this.touch(),this.soon=setTimeout(()=>{let pet=one(this.world.pets.filter(p=>p.pack.sounds)),pack3=pet?.pack||this.world.packs.find(p=>p.sounds);!this.on||!pack3||this.
world.calm(!0)||(this.hush(),this.play(pack3,pack3.sounds.hello,pet?this.side(pet):0))},150))}hello(pack3){let name=pack3?.sounds?.hello;!name||!this.on||this.world.calm(!0)||document.
hidden||(clearTimeout(this.soon),this.touch(),!this.song&&(this.hush(),this.play(pack3,name)))}close(){this.song?.stop(),clearTimeout(this.nap),clearTimeout(this.soon);for(let v of[
...this.voices,...this.tune?[this.tune]:[]])clearTimeout(v.late);this.hush(),this.out?.close?.().catch(()=>{}),this.out=this.seen=null,this.napping=!1,this.ready.clear()}};var COLOURS2={k:"#1b1524",w:"#ffffff",W:"#cdd5ea",h:"#969fbd",H:"#626a8c",j:"#3b3f5c",r:"#ee4f55",R:"#b02c46",q:"#ff9fb6",Q:"#dd6a90",o:"#ff9440",O:"#cc5e28",y:"#ffd552",Y:"#dc9a2a",
c:"#fff3c8",n:"#5cc873",N:"#2f8a58",l:"#b8ec78",b:"#4fa2f3",B:"#2d66c0",a:"#aee6ff",v:"#a07cf4",V:"#6545b6",u:"#d9c6ff",m:"#b0703e",M:"#71422b",t:"#e8ba80",z:"#4a4558",Z:"#6b6678"},
ENAMEL={finds:"#7a4fc0",food:"#c4574a",play:"#2f8a86",work:"#3f5fa8",together:"#b0508a",grown:"#7a3550",cobble:"#5f468a",rollo:"#2f7a4c",bruno:"#8f5a36",gus:"#a04a60",moby:"#1f6d94",
brick:"#7d5f43",nimbo:"#3f4c94",nook:"#55525e",dunk:"#356a62",mop:"#6f7a3a",lump:"#8a3346",noodle:"#3a5a66"},ICONS={shared:{"first-secret":"finds 111.2k29.k2yk28.k2yk24.4k4y4k19.k1\
2yk19.k2yc6yYk21.kyc5yYk22.k6y2Yk22.k3y2Y2yYk21.k2yY4k2Yyk21.3k4.3k56.k4.k25.kqk2.kqk21.k.k3q2k3qk.k17.kqk5qk3qQkQk16.k11q3Qk16.k11w3Wk16.k11w3Wk17.k9q3Qk18.k12vk19.k6q4Qk21.k5q3Qk\
23.2k4q2k26.4k","half-secrets":"finds 140.5k25.2k5y2k21.2k9y2k18.k4y3a6yk16.k3y7ab4yk15.k2y4a3k2ab3yk14.k3y3akq2Qka2b3yk13.k2y3ak2q3Qka2byYk12.k3y2ak3q4Qk2b3yk11.k3y2ak3w4Wk2b2yYk1\
1.k3y2ak3w4Wk2b2yYk11.k3y2ak3q4Qk2b2yYk11.k3ybak3q4Qk2b2yYk12.k2y2bk7vk2byYk13.k3y2bk2q3Qk2b2yYk14.k3y2bkq2Qk2b2yYk15.k4y2b3k2b2y2Yk16.k11y2Ykmk16.2kyY5y2Y2kM2mk17.2ky4Y2k2.kM2mk18\
.5k5.kM2mk28.kM2mk28.kMmk29.2k","all-secrets":"finds *110.4k25.3k4m3k21.k10mk19.k12mk17.k4m6k4mk15.k4m3k2y3k4mk14.km4k4y2Y4kmk13.kmk3qky2c3Yk3bkmk12.2kqwqk2y2c4Yk3b2k12.2kq2wk2y2c4\
Yk3b2k12.2kq2wk4y4Yk4bk12.2kq2wk4y4Yk4bk12.2k3vk4y4Yk4lk12.20k11.k20ck10.k20ck11.k14t4mk12.k2tm3tm3tm3t4mk12.k13t5mk13.k3tm3tm3t5mk14.k12t4mk14.k2tm3tm3tmt4mk15.k10t4mk16.k10t4mk17\
.14k","fed-1":"food 173.4k9.t15.3k4tk23.k8tk5.t15.k10tk19.kt3c7tk18.kt5c7tk6.t9.k2t5c7t2k15.k2t5c4tzM3t3k12.k3t3c5t2M5tmk10.k6tzM11t2mk9.k6t2M11t2mk9.k17tzM2mk9.k17t2M2mk9.k3tzM7tz\
M4t3mk10.k2t2M7t2M4t2mk11.k16t3mk11.k6tzM8t3mk12.k5t2M7t3mk14.k11t4mk16.kt2m5t5mk18.kt10mk20.3k5m3k24.5k","fed-50":"food 110.4k26.2k4w2k23.k8wk21.k10wk18.3k10w3k15.k16w2k12.k19wk10\
.k17w2Wwk10.k15w5Wwk8.k16w6Wk9.k15w6Wk9.k6wW3wW2w7Wk11.k5wW3wW2w7Wk12.k4wW3wW2w5W2k14.2k2wW3wW2w3W2k17.k2wW3wW2w3Wk18.k9w3Wk18.k12qk18.k9r3Rk18.k9r3Rk18.k9r3Rk18.k9r3Rk19.12k",menu:"\
food 174.4k27.k3yYk26.k3yYk26.k3yYk24.2k4W2h2k21.k8W2hk19.k3w7W2hk17.kW3w8W2hk15.kW5w8W2hk14.kW5w8W2hk13.k2W5w8W3hk12.k2W5w9W2hk12.k3W3w10W2hk11.k4W3w10W3hk10.k20hk9.24k7.ky8c6y9Yk\
6.k15y9Yk6.k15y9Yk7.24k46.12W",things:"play 105.3k27.2k3r2k6.k17.k7rk4.kyk16.kr2q4rk3.k2yk15.k2r2q5r4k3y3k12.k8rk10yk11.k9rk2yc4yYk13.k7rk.k5yYk14.k7rk.k5yYk15.2k3r2k.k3y2Y2yYk16.k\
Wk3.kyY4k2Yk16.kWk4.2k4.2k13.22k8.2k2ck16Mk2t2k5.k5ck15Mk4tk5.k4ck4t4c2t4mk5tk5.k5ck3t4c2t4mk4tk7.k4ck3t4c2t3mk5tk7.k2c2k4t4c2t4m2k2tk9.2k12t6m2k11.k12t6mk12.k12t6mk12.k12t6mk12.k1\
2t6mk13.18k","tap-100":"play 118.2k28.2k2q2k15.y9.k6qk15.y6.2k5qwqk15.y5.k6qwQ2qk15.y3.k6qw4Qk18.k7qw4Qk9.y7.k7qw4Qqk10.2y4.k7qw5Qk13.y3.k6qw6Qk16.k6qw4Q3k17.3k4qw6Qk16.k6qw6Qk11.5\
y.k5qw6Qk18.k4qwq3Q2kQk18.kqk2qw6Qk20.k2qwq5Qk21.2kqw4Q2k22.khkq2Q2k4.y18.kh5k7.2y16.khk13.y14.khk6.y21.khk8.y19.khk9.y18.khk11.y18.k","play-10":"play 175.7k24.kn2w4rk21.2k2n2w5r2k\
18.kn2w2nw7rk17.k4wnw7rk16.kn4wnw8rk14.k3n2w3n9rk13.kw7n7r2wk13.k4w3n3w2r5wk13.k4w3b3wy6wk13.k7b3w5y2wk13.k8b9yk13.k8bw8yk10.2c2.k6b2w7yk8.3c5.k5b2w6yk17.k4b3w5yYk15.c2.2k2b3w4y2k1\
5.c5.k5wyYk15.2c7.7k15.c38.c30.c30.c","wake-10":"play 110.4k22.4k.k4hk.4k15.k4y2k4h2k4yk13.ky2c3y2k2h2k6yk11.ky4c2y6k7yk10.k2y2cy2k6r2ky3Yyk10.k4yk10rk3Yyk11.k2yk4rw2hw4rk2Yk13.2k3\
r8w3r2k14.k3r4w2k4wrRrk14.k2r5w2k3wWwrRk13.k3r5w2k4wWr2Rk12.k2r6w2k4w2W2Rk12.k2rh5w5kwWhWRk12.k2rh5w5kwWhWRk12.k2r12w3WRk12.k3r10w4WRk13.k2r9w5Wk14.k3rwW5w5WRk15.k3rw9WRk17.krR2rW2\
h4WRk17.khkr3R5WRkhk15.khk.2k6R2k.khk14.khk3.6k3.khk13.khk14.khk13.k16.k",wardrobe:"play *47.2k28.2k2W2k25.k2W2k2Wk25.2k2.kWk27.2k2Wk26.k2W2k27.4k25.3k4W3k20.2kakW4kWka2k17.k3ba6ka\
3Bk14.2k5b6a5B2k10.2k13b7B2k7.k15b9Bk5.k16b10Bk5.k15b9Bk6.k5ba9b9Bk7.k4ba9b8Bk8.k4ba9b8Bk9.k2bka9b4Bk2Bk11.3k10y4Y3k14.k10y4Yk16.k10y4Yk16.ka9b4Bk16.ka9b4Bk16.ka9b4Bk16.k10b4Bk17.1\
4k",coins:"play 109.6k25.k6yk23.k8yk3.c17.k4c6yk.cwc15.ky2c4Y3y2Yk.c16.k2y2cy2Y4yYk17.k6y2Y4y2Yk16.k6y2Y4y2Yk16.k6y2Y4y2Yk17.k5y2Y3y2Yk18.k5y2Y2y3Yk19.k7y3Yk21.k8Yk23.k6Yk25.14k21.\
k4c6yk20.k10yk9.10k.k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk9.10k2.10k","crew-5":"work 207.2k28.2k2y2k25.k6yk20.4k8y4k15.k3nk2yk2yk2yk3bk13\
.k4nk2yk2yk2yk4bk11.k5nk2yk2yk2yk5bk10.k2nkn2k3y2R3y2kbk2bk10.k2nkn2k8y2kbk2bk10.k4n3k6y3k4bk10.k2n2k3rk4yk3v2k2bk10.knk6rk2yk6vkbk10.knk6rR2k7vkbk10.2k2rk2rkrR2k2vk2vkvV2k11.k2rk2\
rkrR2k2vk2vkvVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk13.8k2.8k","answers-100":"work 141.13k18.k13bk16.k15bk15.k12b3Bk15.k12b3Bk10.13k5b3Bk9.k13wk4b3Bk8.k\
15wk3b3Bk8.k15wk3b3Bk8.k10wn4wk3b3Bk8.k9wnN4wk3b3Bk8.k4wn3wnNn4wk3b3Bk8.k4wNnwnNn5wk3b3Bk8.k4wnNnNn6wk3b2Bk9.k5wnNn7wk3b2Bk9.k6wn8w2k2b2Bk9.k15wk.2k2Bk9.kw13Wwk3.kBk10.k13Wk5.k12.k\
5w7k19.k4wk26.k2w2k27.kwk30.k","days-7":"work 138.2k8.2k19.k2hk6.k2hk18.k2hk6.k2hk15.4k2h8k2h4k11.k3qk2hk6qk2hk3qk10.k3rk2hk6rk2hk3rk10.k3rk2hk6rk2hk3rk10.k4r2k8r2k4rk10.k20rk10.k1\
8w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k18w2Wk10.k3w2rw2r8wnw2Wk10.k3w2rw2r7wnNw2Wk10.k14wnN2w2Wk10.k3w2r4wn3wnN3w2Wk10.k3w2r4wNnwnN4w2Wk10.k10wNnN5w2Wk10.k11wN6w2\
Wk10.k20Wk10.k20Wk11.20k",grown:"grown *138.12k16.4k9y3Y4k11.k3yky2c6y3Yk3yk10.k3yky2c6y3Yk3yk10.k3yky2c2y2w2y3Yk3yk10.k2y2ky2c6w3Y2k2yk10.k2y2ky2cy4wy3Y2k2yk10.k2y2ky2cyw2ywy3Y2k2\
yk10.k3yky2c6y3Yk3yk11.k2yky2c6y3Yk2yk12.k2yk9y3Yk2yk13.3k9y3Y3k17.k8y2Yk20.k8y2Yk21.3k4y3k24.k4yk26.k4yk23.12k19.k12mk18.k3M6y3Mk18.k3M6y3Mk18.k12Mk19.12k","party-5":"together 78.\
4k27.k4yk25.ky2c3yk24.ky2c3yk3.2l19.k6yk3.2l13.2q4.k6yk18.2q5.2k2y3k25.kv2k2Vk25.k4vVk21.a2.k5v2Vk.w21.k4vyVYk22.k2v3y4Yk4.2o15.k5y4Yk4.2o9.2a4.k5y4Yk15.2a3.k7y4Yk19.k7y2Y2Vk19.k6y\
2v2VRk4.q13.k4y3v2r4Rk.2q14.k2y2v5r4Rk12.y3.k2v8rV4Rk12.2y.k11r4Rk15.k11r2R2Vk14.k11rv5Vk13.k8r4v5Vk14.17k",friend:"together 111.3k3.3k22.k3qk.k3qk20.k5qk5qk18.k2q2w9qk17.k2qw9qQk1\
7.k12qQk17.k12qQk18.k10qQk13.3k3.3k7qQk13.k3rk.k3rk5qQk13.k5rk5rk3qQk13.k2r2w9rkqQk14.kr2w9rRkQk15.krw10rR2k16.k11r2Rk17.k11r2Rk18.k9r2Rk20.k7r2Rk22.k5r2Rk24.k3r2Rk26.kr2Rk28.kRk30\
.k",stage:"together 110.4k26.2k4W2k17.y5.kWw6Wk15.3y3.kW3wHWH3Wk15.y4.k8W2hk3.y16.kWHWHWHWH2hk2.3y15.k8W2hk3.y16.k2WHWHWH3hk20.k2Wh2W5hk20.2kW7h2k19.k2y2k4h2k2Yk18.k4y4k4Yk18.k8y4Y\
k19.12k22.k4h3Hk17.c5.k4h2Hk17.3c4.k4h2Hk5.c12.c5.k4h2Hk4.3c17.k4h2Hk5.c18.k4h2Hk25.k3h2Hk25.k3hHk26.k3hHk26.k3hHk27.4k",photo:"together 120.w29.w.w.w28.3w17.10k7w14.k7h3Hk.3w16.k7\
h3Hkw.w.w10.19kw2k9.k22hk8.k8h6k8hk8.k2H2r3Hk6WkH3yH2jk8.k6Hk2W2bB2hWk3yH2jk8.k5Hk2W2w3bB2hk3H2jk8.k5HkWb2w2kb2Bhk3H2jk8.k4Hk2W2b4k2B2hk2H2jk8.k4HkWh2b4k2B2hk2H2jk8.k4HkWhBb4k2B2hk\
2H2jk8.k5Hkh2Bb2k3Bhk3H2jk8.k5HkWh6B2hk3H2jk8.k6Hk3h2B3hk4H2jk8.k7jk6hk7jk8.k8j6k8jk8.k22jk9.22k",hidden:"together 142.4k26.2k4n2k23.k2nl5nk20.2k10n2k16.2k3nl4nl3n2Nk2q12.k14n2Nqy2\
q10.k15n2N4q10.k4nl9nl3N2qk9.k3nl15n3Nk8.k4n14kn3Nk8.k4n2k4w2k4w2kn3Nk9.k3n2k2w4k2w4kn2Nk9.k4n2k2w4k2w4k3Nk9.k3nl2k2w4k2w4k4Nk7.k2nl2n14k4Nk7.k17n7Nk6.k17n7Nk6.kN4nM11n7Nk7.k9NM5NM\
6Nk8.k7NM5NM8Nk9.k20Nk11.k17N2k13.17k",goals:"together 172.8k22.2k2w5kw2k19.k5w3k4wk17.k6w2h6wk15.k7w2h7wk13.k8w2h8wk12.k8w2h8wk11.k8w4k5w2Wwk10.2k6w7k4wW2k10.2k2h2w10k2w2h2k10.3kw\
3h8k3hw3k10.2k5w8k4wW2k10.2k5w8k3w2W2k10.k6w8k3w3Wk10.k6wh6kh2w4Wk11.k4wh8whw3Wk12.k4wh8wh4Wk13.k2wh8w2Wh2Wk15.4kW4w3W4k17.4k6W4k19.3kw5W3k22.8k",bowled:"together 115.4k23.y3.k3wWk\
22.y3.k3wWk16.y6.y.k4w2Wk16.y5.y.k4w2Wk17.y6.k4w2Wk18.y6.k4rk26.k3wWk12.2y12.k5rk13.2y.5k3.k4w2Wk14.2k4bB2k.k4w3Wk12.k7b2Bk5w3Wk11.kb3ab2k2b2Bk4w4Wk10.kb3ab2kb2kBk4w4Wk9.k9b2k2Bk3w\
4Wk9.k6b2k3b2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k10b3Bk2w5Wk9.kB9b3Bk2w4Wk11.kB7b3Bk3w4Wk11.k3B3b5Bk3w4Wk12.k9Bk4w4Wk13.2k5B2k.8k16.5k",won:"together 103.2k29.k2yk3.4k8.2k10.k4y4k3w2k3.3k2w\
k10.k2y5k4w4k5wk10.8k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10\
.kWhk3w5k4w5k11.kWh4k4.2k3w3k13.kWhk9.3k16.kWhk28.kWhk28.kWhk28.kWhk28.kWhk28.kWhk28.kWhk29.2k",saves:"together 140.3k.3k24.kc2okc2ok23.kc2okc2o4k17.4kc2okc2ok3Ok15.kc2okc2okc2ok3O\
k15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok.k13.kc2okc2okc2ok3O2ko2k11.kc2ok3ok3ok3O2k3ok10.k3o9c3Ok4ok10.k3o9c3Ok4ok10.k3o2c5o2c3O4ok11.k3o2c5o2c3O4ok11.k3o9c3O4ok1\
1.k3o9c3O3ok12.k12o3O2ok13.k12o3Ook15.14kok16.k9b4Bk17.k13wk17.k9b4Bk17.k9b4Bk18.13k",band:"together 102.k18.k11.kck16.kck9.k3ck14.k3ck9.kctmk12.kmtck11.2ktmk10.kmt2k14.ktmk8.kmtk1\
7.ktm8kmtk18.3k8W3k16.2k14W2k13.k3W12w3Wk11.k2W16w2Wk10.k2W16w2Wk10.k3W14w3Wk10.kr4W10w4WRk10.kryr14WRyRk10.k2ry3r3Wy4Wr2Ry2Rk10.k2ry5ryry4r2Ry2Rk10.k3ry4ry2ry3rRy3Rk10.ky2ry3ry4ry\
2rRy2Ryk10.kry2ryry5ry2ry2RyRk10.k2ryryry6ryryRy2Rk11.k2ryry8ryRy2Rk13.2kr3y6r3yR2k16.3kr6yr3k21.8k",tower:"together 47.k2n3k25.kW5nk24.kW4nk25.kW2n2k24.3kW4k23.k3yk2y2Yk22.k6y2Yk2\
2.k2yk2yk2Yk22.k2yk2yk2Yk22.k6y2Yk21.2k6y2Y2k19.k2r8k2Rk18.k9r3Rk18.k3rk3rkr3Rk18.k3rk3rkr3Rk18.k9r3Rk18.k9r3Rk17.2k9r3R2k15.k2b12k2Bk14.k12b4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k4b\
2k4b2k4Bk14.k7b2k3b4Bk14.k12b4Bk14.k12b4Bk15.16k",heroes:"together 47.k30.kyk28.k3yk26.k5yk17.c8.k3yk23.2k2.kykyk4.k4.c11.2k2v2k.k.k3.2kV2k12.2k2vu3v2k3.2kv2u2V2k9.k2v2uv2u3v3kv2u3\
v3Vk7.kv2u5v2u3v2u5v4Vk6.k10v3u7v4Vk6.k5v4w6v4wv4Vk6.k4v6w5v5w4Vk7.k3v6w5v5w3Vk8.k4v4w6v4w4Vk8.k14v8Vk8.k11vk10Vk9.k8v4k8Vk11.2k5vk2.krk5V3k13.2k2vk3.k2r2kV2kR2rk14.2k4.k4rk4Rrk20.\
k5r4R2rk8.c11.k4r5Rrk20.k5r5Rk12.c7.k5r2k3Rrk19.k3r2k2.2k2Rk19.kr2k6.2k21.k",story:"together 198.4k12.4k11.k4w4k4.4k4wk9.2k8wk2.k8w2k7.kBk9w2kwW7wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3Wwy\
5wkBk6.kBk4w3h2wh3Wwy5wkBk6.kBk9wh2W5y3wkBk6.kBk2w2h5wh3W3y4wkBk6.kBk4w3h2wh3Wywy4wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3W7wkBk6.kBk4w3h2wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7\
wkBk6.k2B4k5wh3W3w4k2Bk6.k6B4kwh2W4k6Bk6.k10B4k10Bk7.11k2B11k19.kBk30.k",campfire:"together 79.k30.krk29.krk28.k3rk3.o19.o3.k3rk26.k5rk25.k2ro2rk5.o19.k2r2o2r2k18.o4.kr3o4rk20.2k2r\
4o4rk18.krk2r4o4rk18.k4r2oy2o4rk16.k4r2o2y3o3rk16.k4r2o3y3o2rk15.k4r2o4y3o3rk14.k4r2o5y2o3rk15.k2r2o6y2o2rk15.2k3ro2y2c2y2o2r2k13.k2mk2ro2y2c2y2ork2mk11.k2M2k3ro5yo2r2k2Mk11.2k2Mk2\
r5o3rk2M2k12.k.16k.k11.ktk4m8M4mktk9.k3t4M8k4M3tk8.k3t4k8.4k3tk9.3k16.3k"},cobble:{movies:"cobble 119.3k25.4k2w2k20.4k4w4k16.4k3w2k3w5k11.5k3w5k2w6k8.8k3w4k3w6k7.k3w4k3w5k2w6k8.k2w\
5k3w4k2w4k12.kwy3k3w7k16.k3y2k2w4k20.k3y19k9.2kyk16j4k8.k19j4k8.k19j4k8.k3j9h2j5y4k8.k14j5y4k8.k14j5y4k8.k3j6h5j5y4k8.k19j4k8.k19j4k8.24k8.24k8.24k9.22k","lava-10":"cobble 109.k30.\
krk29.k2rk25.y.kry2rk2.o23.kry2rk2.o22.kr3y2rk24.kr3y2rk21.15k16.k15yk15.k15y4k12.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3z2k2hk11.k3o2Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k\
2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Z3o3Z4z2k2hk11.k2h9Z4z2k2hk11.k2h9Z4zk3hk11.k2h9Z4zk3hk11.k2h9Z4z4k12.k2h9Z4zk15.k2h9Z4zk16.15k","marsh-5":"cobble 113.k9.k19.2kwk7.kmk17.k3wWk4.2kmkM\
k14.2k4w2Wk2.k2mkMk14.k7wWk.kmk2Mk14.k8w2WkmkM2k16.k3t4w3WkMk18.k4t4wWtWk20.k4t3w3tk21.ktMtw6tk20.k5tM3tk20.3k2tM4tk20.k2m2k5tk20.kmkM2k3t2k19.2km3kr2kt2k19.k2m2k4r3krk17.3k2Mk4rk3\
rk16.2kr3k3ro5rk17.k3rk3r2o5rk16.k6r3o5rk15.k7r6o2rk15.k3r10ork17.k2r3o3y3o2rk18.k2ro5y2ork20.kr2o3y2ork22.9k","pebble-5":"cobble 117.5w30.2w29.2w29.2w29.5w55.3w30.w30.3w55.7k22.3k\
5W2h3k17.2k11W2h2k14.k2W5w7W3hk12.k3W5w8W3hk11.k6W8h2W3hk10.kh3W17hk9.k2hWhk3hk3hk3hk4hk9.k5h3k5h3k5hk10.k16hq2hk11.k2hq6hk8hHk12.k2H13h2Hk14.2k2H9h2H2k17.3k7H3k22.7k","cairn-3":"c\
obble 111.2k28.2k2W2k25.k6Wk24.k4w2Wk24.k6Wk24.k6hk24.2k4Wkh2k21.k2W4kW3hk20.kh5W4hk20.k10hk20.k10Hk19.4k6h2k18.2k4h6kZ2k2n14.kZ9h4Znln14.k3Z5h5ZN2n15.k13ZNZk16.2k11z2k18.4k5Z5k16.\
2k4W5k5h2k13.k13W5hk11.k3h9W8hk10.k20hk11.k18Hk13.3k12h3k17.12k",thrown:"cobble 90.3k23.6k3rk19.3k5r2o2rk11.u6.k6r4ork8.w9.k4r4oyo2rk17.k3r4o2y2o2rk15.2k3r3o4yo3rk14.k4r3o4y2o2rk14\
.k4r2o5y2o3rk13.k3r2o6y3o3rk12.7k6y2o3rk12.k5W2hk4y3o3rk11.k4Wo3Whk2y3o3rk11.k2Ww2Wo3W2hk3o4rk10.k2W3w2Wo3W2hko4rk11.k7Wyo2W2hk4rk11.kho5W3h2o3hk2rk12.khW2o2W5ho3hk2rk12.kh3Wy6ho3h\
krk13.kh3Wo6ho3h2k15.kh2Wo9h2k6.w9.k2h2W2o7hk18.k5ho5hk20.k9hk6.u15.k7hk24.7k"},rollo:{hats:"rollo 101.22k9.k9ak2yk9qk8.k9ak2yk9qk8.k9bk2yk9Qk9.22k16.2kyk2Hky2k21.kr3y2k3yrk19.kqr8\
yrbk17.krqr8yr2bk15.krq2r8yr3bk14.krq2r8yr3bk13.krq3r8yr4bk12.k5r8yr4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk11.2k4r10y4b2k9.k22bk8.k22Bk8.k22Bk9.22k",hat:"rollo 84.k21.3\
k5.2kwk19.k3wk3.k3wk19.k3wk3.kwqwk3.y15.kw2qk3.k2qwk2.3y12.y.kw2qwk.kw2qwk3.y15.kw2qwk.kw2qwk15.y3.kw2qwk.kw2q2wk17.k2w3qk.k3q2wk17.k2w3qk.k3q2wk17.k2w3qwkw3q2wk14.22k9.k3H16k3Hk8.\
k3H16k3Hk9.3k2H11j6k12.k2H11j4k14.k13r3Rk14.k13r3Rk14.k13r3Rk14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k15.16k","coffee-10":"rollo 107.w5.w25.w5.w24.w5.w26.w\
5.w25.w5.w25.w5.w24.w5.w53.16k15.kw14MWk14.kw14MW5k10.k12w4Wk4wk9.k12w4Wk4wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4Wk4wk9.k\
12w4Wk4wk9.k12w4W5k10.k12w4Wk14.k12w4Wk15.16k","fish-1":"rollo 68.k30.kWk29.kWk29.kWk29.kWk29.kWk10.3k16.kWk7.3k3bk15.kWk6.k6bk15.kWk7.k6bk6.k7.kWk5.4k5bk5.kBk6.kWk3.2k6bB2b2k3.k2B\
k6.kWk2.kb7aBa3bk.k3Bk6.kWk.k2b7aBa4bk4Bk6.kWk.kb3w4a2bB5b4Bk6.kW2k2b2kw6bB5b4Bk6.kW2k2b2kw6bB5b4Bk7.kWkbk9bB5b4Bk7.kW2kWk8aB5b4Bk8.k2W2k7aB4abk4Bk9.3k8aB4a2k4Bk12.k7aB3ak2.k3Bk13.\
k9ak4.k2Bk14.9k6.kBk30.k","fish-huff-5":"rollo 110.a30.a6.2r.2r19.a8.3r21.a6.2r.2r21.a89.2k17.k11.k2w3k.2k10.kwk9.k6wk2wk.2k5.k2wk8.k7wk2w2k2w3k.k3wk8.4k4wk2w2k2wk2w2k3wk7.kw3k4wk2\
w2k2wk2wk4wk6.k2w3k19wk6.k9w15Wk6.k9wk2W2k2Wk2Wk4Wk7.k8Wk2W2k2Wk2W2k3Wk8.k7Wk2W2k2W3k2.k2Wk9.k6Wk2Wk.2k5.k2Wk10.k3W2k.2k10.kWk11.3k16.k",colours:"rollo 204.8k22.2k8t2k18.2k5t2y5t2k\
15.k6tyw2y5tmk13.k7t4y6tmk12.kt3r4t2y4t3ntk11.ktrw3r8tnw3nmk10.kt5r8t5nmk9.k3t3r10t3n2tmk8.k21tmk8.k21tmk8.k3t2b15t2mk8.kmtbw2b14t2mk9.kt4b7t3k4tmk10.kmt3b2t2v2tk3.k2t2mk11.km4tvw2\
vtk3.kt2mk12.k2m3t4v2t3kt3mk13.k3mt4v4t4mk15.2k3m2v7m2k18.2k8m2k22.8k"},bruno:{"baths-10":"bruno 111.a24.3a3.3a22.aw3a3.a6.w2a14.5a3.3k4.3a15.3a2.2k3w2k2.3a15.3k.k7wk17.2k3wk9wk15.\
k15w5k11.k20wk9.k11w5a6wk8.k7w13a2wk8.k6w15awk8.2k7w2k3a2k3a3w2k8.kt2k3w2ktm3ktm6kmk8.k3t3k3tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2\
t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk9.22k","tea-10":"bruno 107.w9.w21.w4.w4.w20.w5.w3.w22.w3.w5.w21.w4.w4.w21.w4.w4.w20.w5.w3.w26.w21.22k9.k2w18l2wk8.k2w18l2wk8.k17w5Bk8.k17b5Bk8\
.k17b5Bk9.k2bwbw2bwbw2bwbwb4Bk10.k3bw4bw4bw2b4Bk11.k15b3Bk12.k15b3Bk13.k14b2Bk15.k13bBk17.2k10b2k19.k10Bk20.k10Bk20.k10Bk21.10k","pups-5":"bruno 109.6k24.2k6M2k21.k10Mk18.2k12M2k15\
.k5M6k5Mk14.k3M2k6.2k3Mk13.kM3k10.3kMk11.kMk2m3k6.3k2MkMk10.kMk2m3t2k2.2k3m2MkMk10.kMk7t2k7mkMk10.kMkt2k2tkt2kmk2m2kmkMk9.kMk2t2k2tktk2mk2m2k2mkMk8.kMk4t2M2tk3m2M4mkMk9.2k8tk9m2k10\
.22k9.k22ck8.k18c4mk9.k17t4mk9.k2tm3tm3tm3tmt4mk10.k16t4mk10.k4tm3tm3tm3t4mk11.k15t4mk11.k2tm3tm3tm3t4mk12.k14t4mk13.18k","sit-5":"bruno 148.4k15.3k4.4k.k4Mk13.k3M4k4m3k3Mk13.k3Mk1\
0mk2Mk13.k2Mk9t3mkMk14.2k11t3mk15.k12t3mMk13.k2m9t5m2Mk12.k16m2Mk11.k3m4k6m4k3Mk10.k3m4k6m4k3Mk10.k17m3Mk10.k7m6M4m3Mk10.k6m8M3m3Mk10.k2m2q2mM2k2M2kM2m2q2Mk10.k6mM2k2M2kM3m3Mk10.k6\
m8M3m3Mk10.k6m2M4k2M3m3Mk11.k5m8M3m2Mk12.k6m6M4m2Mk13.k15mMk15.2k12m2k18.3k6m3k23.6k",thrown:"bruno 109.6k24.2k6W2k20.2k10W2k17.kW3k6B3kWk15.kWk3Mk4Bk3MkWk13.k2Wkw2M6k3MkhWk12.k2Wk\
3Mk4mk3Mk2hk11.k2W2B2k6t2m2k2B2hk10.k2W2Bk8t2mk2B2hk10.k2WBk2m5t5mkB2hk9.k2W2Bkm3k4m3kmk2B2hk8.k2W2Bk12mk2B2hk8.k2W2Bk12mk2B2hk9.k2WBk3m6M3mkB2hk10.k2WBk3mMk2MkM3mkB2hk10.k2W2Bk2m6\
M2mk2B2hk11.kWh2Bkm6Mmk2B2hk12.k2Wh2Bk6mk2B3hk13.kW2h2B6k2B3hk15.kW3h6B4hk17.14k17.k14Wk16.k3h2rh2yh2n3hk16.k14hk17.14k",movies:"bruno 79.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yY\
k16.9kyc3yY9k7.k24yk7.k2y2c17yYk9.k2y16k2Yk11.k2yk2a3k2yk2a3k2Yk13.kyk2a3k2yk2a3kYk15.7k2y7k16.7k2y7k16.k12y2Yk15.k14y2Yk14.k6y4k4y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y\
2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k",furs:"bruno 166.17k14.k14w3Qk12.kh14w3Qhk11.kh14q3Qh3k9.kh14q3Qk3hk8.kh14q3Qh2khk8.kh17Qh2khk9.k17Qk.khk10.k2q2kq7k2q2k2.khk11.2q2.q2.5k2q5khk11.2\
q2.q.k5h2q6hk11.2q4.kh12k12.2q4.3k28.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk28.3k",hats:"bruno 110.4k27.k4yk25.k6yk23.k8yk22.k8bk20.2k10b2k17.\
k7y7Yk16.k7y7Yk17.14k21.2k4y2k22.2k3c5y2k19.ky4c5y2Yk18.ky4c5y2Yk17.k3y3c5y3Yk16.k3y2c6y3Yk15.k12r4Rk14.k12r4Rk10.26k5.k2y8c16yk4.k26yk4.k26yk4.k26Yk5.2k22Y2k8.22k"},gus:{"honk-25":"\
gus 92.y30.y45.7k6.4k14.k7wk.4k4ok12.k9wk9ok10.k5wk3wk9oOk10.k4w2k2wk7o3Ok11.k4w2k2wk3o6Ok12.k9wk6O2k13.k9wk2O4k15.k7w2W2k3r6.3y9.k6wWk3o3k17.k5w2Wk6ok16.k5w2Wko2O4ok15.k5w2W2k4O3o\
k14.k5w2Wk.2k6Ok13.k5w2Wk3.2k3Ok14.k5w2Wk5.3k14.k5r4Rk9.y11.k5r4Rk10.y10.k5r4Rk11.y10.k5w2Wk23.k5w2Wk23.k5w2Wk24.7k","shoes-5":"gus 261.8k23.k8wk22.k8wrk21.k5R4rk21.k5R5rk20.k5R4rw\
2k19.k5R3rw3r2k17.k5R6r2wr3k14.k5R5rw4rwr2k12.k5R8r2wrw2rk11.k5R3r3yrw3r3wr2k9.k4R8y4r5wrk8.k4R9y3r7wk7.k4R10y2r7wk7.k5R11r7wk7.25k6.k24wk6.k24Wk6.k24Wk7.24k","eggs-5":"gus 78.k3.k\
26.kyk.kyk26.kykyk27.2kyk26.2k4y2k23.k8yk21.ky4c5yk19.k2y4c6yk18.k3y2c7yk18.k2ywk4ywk2yk18.k2y2k4y2k2yk18.k2y2k4o2k2yk18.k4yO2oO4yk18.k12yk16.k2.kyk5yk2yk2.k13.kwk2.kwk3ykw2k2.kwk1\
2.kwk.k3wkyk2wWk.k2wk12.k2wk5wk4wWk2Wwk12.k13wq4Wk13.k12w4Wk14.k2w2q7w5Wk14.k10wq5Wk15.k9w5Wk17.k4wqw6Wk19.k6w4Wk21.3k4w3k25.4k","keys-5":"gus 78.4k26.2k4y2k23.k8yk21.ky2c7yk16.c3.\
ky3c6yk3.c15.k4y4k4yk18.k4yk2.k3yYk18.k4yk2.k3yYk18.k4y4k2y2Yk18.k10y2Yk19.k8y2Yk20.k7y3Yk17.c3.k5y3Yk3.c19.2k2yY4yk23.k2yY4yk23.k2yY4k24.k2yY3yk24.k2yY3yk22.10k20.2k10m2k16.2k2m10\
M2m2k13.k2m14M2mk11.k8Mt11Mk9.k4Mt10Mt6Mk7.k8Mt11Mt3Mk5.k26Mk5.26k",thrown:"gus 47.k30.krk22.k6.k2rk6.k13.kr2k3.k3rk4.2krk12.k3r2k.kry2rk.2k3rk12.k5rk2r2yr2k5rk13.k2ry4r2ky4ry2rk13\
.k2r2y3k2w3k3yrk13.2k2ryk8wk2yr2k8.4k4rk10wk4r4k3.k7rkwkwk4wkwkwk7rk3.k3r3yk2wk6wk2wky5rk5.k3ryk2wkwk4wkwkWwk3yrk6.k4rk12w2Wk2y2rk7.k3rk5w4k3w2Wky2rk9.k2rk4wk4ok2w2Wk2rk9.k3rk3wk6o\
k3Wk3rk7.k3r2yk3wk4Ok3Wk2y2rk7.k2r4yk3w4k3Wk3y3rk5.k8rk2w6Wk2r3y3rk3.k9ry2kw3W2k9rk4.4k5r3y4k2y3r3k4rk7.3kr4y3r3y2rk3.4k10.kr2y5r2y3rk17.kry4rk2ry3rk17.k4r2k.k5rk17.k3rk4.2k2rk18.k\
r2k7.krk19.k10.k",trouble:"gus 68.2k29.k2W2k9.3k15.kw3Wk7.k3w3k12.kw3Wk5.2k3w4Wk4.k6.kw4Wk3.k5w5Wk.4k5.kw4Wk2.k6w5W6k5.kw4Wk2.17k6.kw4Wk2.4kw4kw7k6.kw4Wk.5kw4kw6k7.kw4Wk.18k6.kw4Wk\
.3k10w5k6.kw4W3k2ok9wk.4k5.kw3kWk4ok4w5Wk3.k7.k2mMk5Ok4w4Wk12.k2mMk5Ok4w4Wk12.k2mMk2O3k5w3Wk13.k2mM3k2.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk14.3k5.k5w3Wk22.k5w3Wk2\
2.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k",feathers:"gus 79.3k28.k2wWk26.k3w2Wk24.k2wh3Wk16.4k4.k2wh4Wk3.4k7.k3yYk2.k3wh4Wk2.k3bBk6.kycy2Y2k4wh5W2k3baBk6.k2ycyY2k4wh5W2k3baBk6.k2ycy2Yk4wh5Wk\
3ba2Bk6.k3yc2Yk4wh5Wk3ba2Bk6.k3ycyYk4wh5Wk2ba3Bk7.k3ycYk4wh5WkbBa2Bk8.k3ycYk4wh5Wkba3Bk9.k3yck4wh5WkBa2Bk11.k2ycYk3wh4WkBa2Bk12.k3ycYk2wh3WkbBa2Bk13.k2ycYk2wh3WkBa2Bk15.k2ycYkwh2Wk\
bBaBk17.3kY6kB3k19.khk.khHk.khk21.kh2khH2khk22.kh2khH2khk23.khkhHkhk24.khkhHkhk25.k2hHhk27.khHk29.2k",hats:"gus 141.6k22.4k2wk3w4k17.k5wkyk4w2Wk14.2k5wk3yk3w3W2k11.k7w2ky2k3w5Wk10.\
k6wkykykyk2w5Wk9.k8wk3yk3w6Wk8.k9wkyk4w6Wk8.k10wk5w6Wk8.k16w6Wk8.k16w6Wk9.kw18kWk11.k14w4Wk12.k14w4Wk12.k18Bk12.k18Bk12.k15w4k12.k14ykBbBk13.15kBbBk27.kBkbBk27.kBbBk27.kBbkBk26.kB2\
kBk27.k2.k"},moby:{"spout-25":"moby 105.k6.k23.kak4.kak21.2k2a4k2a2k19.k2ak2a2w2ak2ak18.kak.ka2wak.2kak16.kak3.k2wk3.kak17.k4.k2wk4.k23.k2ak13.k9.a3.ak2ak4.a6.2kbk13.k2ak9.2k3bk13.\
k2ak8.k5bk12.8k5.k5bk10.2k8b2k2.k6bk8.2kb9a2b3k6bk7.k2b11a9bk7.k23bk7.k3b2k17bk7.k4b2k16bk8.k22bk9.2kb2Wk8W5bkbk10.kW3k12W2b2k12.k16Wk15.2k12W2k18.2k8W2k22.8k","krill-10":"moby 110\
.5k17.2k6.2kQ3qQ2k14.k2rk3.2k2qQ3qQ2q2k13.2krk.k4qQ3qQ4qk13.kr2k5qQ2qQ4qQqk10.4kr2k4qQ2qQ3q2Qqk9.k4r2qk7qQ3q3Qqk9.4k7qk5qQq3Qk12.k4q3k.3kqQ2q3Qk13.3kqk5.k2q5Qk16.k7.k2q4Qk24.kq4Qk2\
5.k5Qk12.22k9.k22wk9.k15w5bk10.k15a5bk10.k15a5bk11.kaB3aB3aB4a4bk12.k3aB3aB3aB2a4bk13.k13a3bk15.k12a2bk17.2k10a2k19.k10bk20.k10bk21.10k","bottles-5":"moby 78.5k26.k3m2Mk25.k3m2Mk25\
.k3m2Mk25.k3m2Mk25.7k18.w6.k5nk17.3w5.k5nk18.w5.k7nk22.2k8nk20.k8n3Nk19.knl6n3Nk19.knl4c3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk19.knl2c2m3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.\
knl4c3t2Nk15.a3.knl3cm3t2Nk3.a10.a.a2.knl4c3t2Nk2.a.a8.a3.a.knl4c3t2Nk.a3.a13.k8n3Nk19.k8n3Nk20.11k","clams-5":"moby 88.w20.6k4.3w16.3k2u2v2u3k2.w16.k5u2v5uk17.kv5u2v5uvk15.k2uv4u2\
v4uv2uk13.k3uv4u2v4uv3uk11.k5uv3u2v3uv5uk10.k5uv3u2v3uv5uk9.kuv4uv3u2v3uv4uvuk8.k2uv4uvu4kuv4uv2uk8.k3uv3uvk4wkv3uv3uk8.ku7k6w7kuk9.k6jk6wk6jk10.k6jk3w3Wk6jk10.kj5Qk2w4Wk5Qjk10.8k2\
w4W8k9.k8uk2w2Wk2u6vk8.k4uv4u4k3uvV4vk8.k4uv5uv5uvV4vk9.k4uv4uv5uV4vk11.k3uv4uv5uV3vk13.k3uv3uv4uV3vk15.2kuv3uv4uVv2k18.3k2uv3u3k23.6k",hats:"moby 174.4k27.k4yk26.ky2jyk25.ky4jyk24\
.ky4jyk23.ky6jyk17.3k2.ky5wjyk2.3k11.k3y2ky7wjy2k3yk10.ky2j3yw2kw2kwj3y2jyk9.ky6j3wk3w7jyk8.ky7j5w8jyk8.ky7jwjwjw8jyk8.ky6jw6jw6jyk7.ky5j2w8j2w5jyk6.ky4jw12jw4jyk6.k24jk6.k25jk4.k1\
7y9Yk4.k17y9Yk5.26k",bath:"moby 169.6k25.k6yk23.k5c3yk21.ky5c4yk19.k4ywk5yk19.k4y2k6yk16.4k3y2k6yk15.k4ok10yk9.k5.k4ok9yk8.2kyk5.k3Ok9y3k5.k3yk6.4k12y5k4yk10.k19yk10.k10y2Y8yk9.k9y\
6Y6yk8.k9y8Y5yk8.k9y8Y5yk8.k10y7Y4yk9.k5y13Y3yk10.k2y16Ykyk11.k16Yk.k13.k14Yk14.3a3k3a3Y3a2k.2a10.2a3.3a3k3a2k.3a",thrown:"moby 142.u4.2k16.w12.6k2.w23.k5bk25.k5bk15.10k6b2k13.k3ba\
ba3bk5bk2yk11.k16bk3yk9.k2b2k13bk3yk8.k3b2k12bk5yk7.k16bk6yk7.3k4bW9bk4yYyk8.kW2k8W3bk5yYyk9.k11Wbk6y2Yk10.k9W2k7y2Yk11.10k7y3Yk11.w6.2k8y2Yk11.3w5k9y3Yk12.w14y3Yk14.k12y3Yk11.w4.k\
8y5Yk18.k3y8Yk20.2k3y4Y2k23.7k4.u",inside:"moby 139.4w3k2wk20.wk3wRkRk4wk17.2w2R2wkMk4w2Rw14.4w2RwRkMk2wk3R2w12.5w3RkWMk3wk2R4w9.6w2Rk2WMk3wk2R5w8.k6Rk3WMk3wWk5Rk8.k6Rk3WMk2w3Wk4Rk\
8.k5Rk4WMkw5Wk3Rk7.k5Rk5WMk6Wk4Rk6.k4Rk6WMk7Wk3Rk6.k5R6kM8k4Rk6.k3R8kM9k3Rk6.k2Rk18tk2Rk6.k3Rk16mk3Rk7.k3Rk15mk2Rk8.k3Rk14Mk3Rk8.k3Rqk12Mkq3Rk9.k2R2q12k2q2Rk11.kRq2w10Q2wqRk12.5w10\
Q5w13.4w10q4w15.3w10R3w18.w10kw",kinds:"moby 173.6k24.2k6r2k20.2k10r2k17.k5r4o5rk15.k3r10o3rk13.k3r4o4y4o3rk12.k2r3o8y3o2rk11.k2r3o3y4n3y3o2rk10.k2r2o2y8n2y2o2rk9.k2r2o2y3n4v3n2y2o\
2rk8.k2rko2y2nkv2k2vkn2y2okrk8.3ka2kn2ka2k.2ka2ky2ka2k8.k2ab2ak2ab2ak2ab2ak2abak7.ka5ba5ba5ba4bak6.k24bk6.k24bk7.k3b2a5b2a4b2a5bk7.k22Bk8.k22Bk8.k7Ba5Ba8Bk9.k20Bk11.2k16B2k14.2k12B\
2k18.12k"},brick:{"click-25":"brick 45.w3.w25.2k.w.w24.2k2ok6.2k18.k4ok3.3k2ok16.k5ok.wk6o2k13.k5ok2.w.k7ok11.k6ok2.w.k8ok9.k2o2t3ok2.w2.k8ok8.k2o2t3ok5.k6oOok8.k2o2t4ok4.k6o2Ok8.k\
2o2t4ok4.k5o3Ook6.k3o2t4ok3.k6o4Ok6.k3o2t5ok2.k6o4Ok6.k10oM2k6o5Ok7.k10ok7o4Ok8.k17o5Ok9.k15o5Ok10.k14o6Ok11.k12o6Ok13.k10o6Ok15.2k6o6O2k18.2k2o6O2k22.k7Ok23.k7Mk23.k7Ok23.k7Ok23.k\
7Ok24.7k","lump-5":"brick 151.3k28.k3ok27.k3ok16.k9.k5ok9.o2.3ko3k7.k3ok12.k7ok5.tk3ok11.ko4t4ok.2ktk.3k11.ko6t4ok4ok4.o8.k3o4t11ok12.k19ok11.k16o2O2ok10.k4o2k3o2k4o4Ook11.k3o2k3o2\
k2o7Ok10.k11o2Oo6Ok10.k14o6Ok10.k14o5Ok11.k7o12Ok11.k4o15Ok12.k2o15Ok14.ko14Ok16.ko12Ok18.3k7O3k22.7k","bricks-10":"brick 171.3k4.3k21.k3bk2.k2bBk20.k3b4k2bBk20.k9bBk20.12k19.k12yk\
18.k12yk18.k12Yk17.kq13k17.k13rk17.k13rk17.k13rk17.k13rk17.k13Rk13.5k13R6k7.k5q13k6qk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11Rk12Rk6.k11Rk12Rk7.11k.12k","cactus-5":"brick \
78.4k27.k4qk26.kqy2qk26.k4qk25.kn4kNk23.k4ncn2Nk2.4k16.knc4n2Nk.k4nk15.k6n2Nk.k2n2Nk9.4k2.k6n2Nk.knc2Nk8.k4nk.k4ncn2N3k2n2Nk8.k4nk.knc4n3N4n2Nk8.knc2nk.k6n3N4n2Nk8.k4n3k6n3N4n2Nk8.\
k11ncn3N4n2Nk8.k8nc4n2N7k9.k13n2Nk15.k8N5n2Nk16.19k15.k16tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k",hats:"brick 173.6k25.k2c2y2Yk24.k2c2y2Yk23.2k2c\
2y2Y2k21.k2y2c2y2Y2yk19.k3y2c2y2Y2yYk17.k2c2y2c2y2Y2y2Yk15.ky2c2y2c2y2Y2y3Yk13.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk11.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk10.k7y2\
c2y2Y2y5Yk9.24k7.ky7c16yk6.k24yk6.k24yk6.k24Yk7.24k",thrown:"brick 86.k30.kyk28.k2yk28.k2yk27.k4yk25.k5yk2.3k20.k3ywy3k3yk8.14k2w6yk8.k12t2Okw5yk5.4wk12o2Okw5yk9.k12o2Ok5wk10.k3oko\
k2okoko2Ok4wk11.k4ok4ok2o2Ok2w3yk5.5wk3okok2okoko2Ok3w2yk10.k12o2Ok4w2yk9.k5o4k3o2Okwy3w2yk8.k14Okw6yk4.4wk14Ok2y2k4yk7.k14Ok2yk.4k9.14kw2yk25.k5yk26.k3yk28.k2yk28.k2yk29.kyk30.k",
museum:"brick 111.2k28.2k2c2k25.k6ck22.2k7ct2k18.2k5c2r3c2t2k15.k7c2r3c3tck12.2k8c2r4c4t2k9.k22tk7.k24tk7.24k9.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c\
2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk9.24k7.k24ck6.k24ck6.k24tk6\
.k24tk7.24k",glazes:"brick 107.10k21.k10bk21.k6w3Wk21.k5w3Wk23.k4w3Wk23.k3w3Wk23.k5w3Wk21.k7w3Wk20.k7w4Wk18.k9w3Wk17.k10bW3Bk15.k11bW4Bk14.k12w4Wk14.k12w4Wk14.kwb5wb4w4Wk14.kwBb3wb\
Bb3w4Wk14.k2wBbwbBwBbwb4Wk14.k3wBbB3wBb5Wk15.k3wB5wB4Wk16.k10w4Wk17.k8B4Wk19.k7B3Wk20.k6w4Wk21.k5w3Wk23.8k"},nimbo:{"drizzle-25":"nimbo 110.5k25.2kw4W2k22.k6w3Wk20.k8w3Wk16.3k9w4Wk\
14.k4W7w6W2k11.k6W5w9Wk9.kW5w16Wk7.k2W5wW2k4W2k8Wk6.k3W3w2W2k4W2k8Wk6.k11W2k11Wk6.k24Wk7.k22hk9.k20hk11.2k3h10k4hk14.3k10.4k48.a5.a5.a19.a5.a5.a18.a5.a5.a55.b5.b5.b19.b5.b5.b18.b5.\
b5.b","cookies-10":"nimbo 139.5k25.2k5t2k21.2k9t2k18.k13tk16.k2t3c4t2M4tk15.kt5c3t2M4tk14.k3t3c9tmtk13.k4t2M10tmk12.k5t2M10t2mk11.k15t2M2mk11.k10t2M3tM4k11.k10t2M2t2k4n2k9.k13tk8nk\
9.k3t2M6tk10nk8.k3t2M6tk8nwnk9.k9tk8n2wNnk8.k9tk7n2wn2Nk9.k2t2m3tmk2nw3n2w2n2Nk10.2kt5mk2n2wn2w2n3Nk12.2k4mk3n3w3n3Nk14.6k3nw3n3Nk20.k2n8Nk21.k2n6Nk23.2kn3N2k26.4k","plant-5":"nimb\
o 79.2k29.k2yk27.k4yk24.3k4y3k21.k2yky2myk2yk19.k4y4m4yk18.k4y4m4yk18.k4y4m4yk19.k4y2m4yk20.k10yk20.k10y3k16.4k3y2k3yk3N2k13.k4n3kNn3k4n2Nk11.k5l2nkNn2N4n3Nk10.k2n3l4nNnk8Nk11.k7nk\
Nn2k5N2k13.k5n2kNnk.5k16.16k15.k16tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k","pad-5":"nimbo 108.y2.y2.y25.2y.y.2y25.7y86.14k17.k14uk14.2k15uv2k11.k\
20vk9.k4v3w9v2r3vVk8.k4v3w9v2r3vVk8.k2v2w3W2w4v2b4v2yVk7.k3v2w3W2w4v2b4v2y2Vk6.k5v3w9v2n2v3Vk6.k5v3w9v2nv4Vk6.k20v4Vk6.k18v6Vk6.k16v8Vk5.k8v10k8Vk4.k7vk10.k7Vk4.k7vk10.k7Vk5.k5vk12\
.k5Vk7.2k2vk14.k2V2k10.2k16.2k",hats:"nimbo 42.12k19.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k12rk18.k12rk18.k12rk15.4k8j8k11.k20jk10.k20jk11.20k15.kb7a4bk15.4k\
2b5a5b4k11.k20bk9.k22bk8.k6b3w4b3w7bk7.k6bw2k4bw2k7bk7.k6bw2k4bw2k7bk7.k23bk7.k9b4k9bk9.k21Bk10.2k17B2k13.17k",thrown:"nimbo 45.5k25.2k5W2k22.kW4w4Wk20.k7w4Wk19.k8w3Wk17.2kW8w4W3k1\
3.k4W6w8W2k10.k6W4w11Wk8.k22Wk8.k23Wk6.k24Wk7.k8W6k9Wk7.k7Wk4n2Nk7Wk9.k6hk4n2Nk7hk10.k5hk4n2Nk5h2k12.6k4n2N6k19.k3n3Nk20.5k3n3N5k15.k8n8Nk15.k7n7Nk17.k6n6Nk19.k5n5Nk21.k4n4Nk23.k3n\
3Nk25.k2n2Nk27.knNk29.kNk30.k",retro:"nimbo 133.19k12.k2a3b8W3h3bk11.k2a3b6W3j2h4bk10.k2a3b6W3j2h3b2Bk9.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b8W3h3b3Bk8.k2a17b\
3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10r2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10h2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w7h3w2Wb3Bk8.k2\
a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk9.22k",skies:"nimbo 42.kyk23.k5.kyk5.k16.kyk3.5k3.kyk16.kyk.k5yk.kyk18.k.k7yk.k20.ky4c4yk20.ky5c5yk18.k2y6c5yk15.3k2y6c5yk14.k2yk2y5c4y5\
k13.3k4y2c3y2k3w2W2k13.k8yk7w2Wk13.k5y3k7w2Wk14.k2y2k4W5w4W2k13.2k17Wk12.k19Wk11.k20Wk10.k20Wk10.k20Wk10.k20Wk11.k8h5k5hk13.2k5hk5yk2h2k16.5k5y4k21.k5y2k19.a3.k8yk.a16.a2.k8yk2.a15\
.a4.3k4yk2.a23.k3yk26.k2y2k27.kyk"},nook:{"pies-10":"nook 74.w5.w5.w20.w5.w5.w19.w5.w5.w19.w5.w5.w18.w5.w5.w53.8k21.3k5c3t3k17.k6c2R2c3tmk15.k3c2R2c2R2c2Rt2mk13.kt3c2R2c2R2c2Rt3mk1\
1.k4tc2R2c2R2t2Rt4mk9.k6t2R6t2Rt5mk8.k17t5mk8.24k7.k24Wk7.k18W5Hk7.k5hW4hW4hH2h4Hk9.k4hW4hW4hHh5Hk9.k4hW4hW4hHh4Hk11.k4hW3hW3hHh5Hk11.k4hW3hW3hHh4Hk13.k3hW3hW3h6Hk13.k12h4Hk15.16k",
"rings-25":"nook 105.14k17.k14tk16.k2t10m2Mk16.k2t10m2Mk16.k2t2m6c2m2Mk16.k2t2mc4mc2m2Mk16.k2t2m6c2m2Mk16.k2t3m4k3m2Mk16.k2t2mk4yk2m2Mk13.w2.k2tmk6ykm2Mk2.w10.w2.k2tk8yk2Mk2.w8.a.w\
2.ktk4y2r2yYykMk2.w.a6.a.w2.ktk3yrq2ry2YkMk2.w.a6.a.w2.ktk3y4ry2YkMk2.w.a6.a.w2.ktk3y4r3YkMk2.w.a6.a.w2.ktk4y2ry3YkMk2.w.a8.w2.k2tk2y6Yk2Mk2.w10.w2.k2tmky5Ykm2Mk2.w13.k2t2mk2y2Yk2m\
2Mk16.k2t3m4k3m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk17.14k","mats-5":"nook 136.6k5.6k14.k6ok3.k6ok13.k6ok3.k6ok13.k6ok3.k6ok13.k4r2Rk3.k4r2Rk13.krq2r2Rk3.\
krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk10.4k4r2R5k4r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2R\
2k8.k10wk10w2k9.10kt10k2mk8.k3m3trtrtrtrtrtr3t2mk8.k2m18t3mk6.k3m3tm2tm2tm2tm2tm3t2mk6.k2m20t3mk4.k26Mk5.26k","garden-5":"nook 110.4k27.k4yk25.k6yk23.k3y2m3yk18.3k.k3y2m3yk.3k13.k3\
q2k3y2m3y2k3bk11.k5q2k6y2k5bk9.k3qw3q2k4y2k3bw3bk8.k2q3w2qk.4k.k2b3w2bk8.k3qw3qk.k2Nk.k3bw3bk9.k5qk2.k2Nk2.k5bk11.k3qk3.k2Nk.3k3bk13.3k.k2.k2N2k2n4k14.kN2knk.k2Nk4nkNk14.kNk3n2k2N2\
k2n2kNk14.kN2knk.k2Nk.2k.kNk11.24k7.k24tk6.k24tk6.k20o4Ok6.k20o4Ok6.k20o4Ok6.k24Ok6.k24Ok7.24k",hats:"nook 43.10k21.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k10rk20.k10rk1\
8.3k7j6k15.k16jk14.k16jk15.16k16.2k8h4H2k15.k10h6Hk12.2k12h6H2k9.k14h8Hk7.k16h8Hk7.24k10.k14w4Wk12.k6w6k2w4Wk12.k6wk2wk4w4Wk12.k6wk2wk4w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12\
.k6w6k2w4Wk13.18k",thrown:"nook 145.k30.kRk27.2kr2R2k24.k4r3Rk22.k5r4Rk19.2k6r5R2k16.k9r6Rk14.kr15kRk8.5a.k11w4Wk15.k11w4Wk15.k4w7j4Wk15.k4w7j4Wk8.6w.k4wj2wj2wj4Wk15.k4wjwkjwkj4Wk1\
5.k4wj2wj2wj4Wk15.k4w7j4Wk9.5a.k4w7j4Wk15.k4w7j4Wk15.k3wk7jk3Wk16.3kH7kH3k18.kHk7.kHk19.kHk7.kHk18.kHk9.kHk18.k11.k",shell:"nook 164.24k7.k24hk6.k2h2rh2yh2n14hk6.k2h2rh2yh2n14hk6.k\
24hk6.k22j3k6.k22j3k6.k22j3k6.k3j2l17j3k6.k4j2l16j3k6.k5j2l8j2h5j3k6.k6j2l7j2h5j3k6.k5j2l15j3k6.k4j2l10j3w3j3k6.k3j2l4j6lj3w3j3k6.k9j6lj3w3j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k6.k22j\
3k7.24k",painted:"nook 109.6k25.k6hk7.2k14.kh6khk5.kmMk8.18k2.kmMk7.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k4W2n3Wn8WkmMk10.4k2n3kn9kmMk10.k2wk2nk2wk3w4W2kmMk10.k2wk2n\
k6w4WkmMk11.k3w2kr3y3b4W4k11.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k12w3Wk3nNk10.k12w4W4k11.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2\
W10h4Hk15.16k"},dunk:{"keys-5":"dunk 136.5k25.2k5y2k22.ky2c6yk21.k4c5yk20.k2y2c3k4y12k8.k3yk2.k16yk7.k3yk2.k16yk7.k3y4k3y13Yk7.k3yk2rk2y2Y5k2y2k3yk8.k2yk2rky2Yk4.k2y2k3yk8.k3yk2rk2\
Yk4.k2y2k3yk9.2kyk2r3k5.k2yk.3k12.4krk7.2k17.k3c5k23.k8c6k16.k15c3k13.k4c3r11ck12.k7c4r7ck12.k3c4h4c3r3ck12.k8c4h6ck12.k3t15ck13.3k5t10ck16.5k6t3ck22.6k3tk28.3k","peas-10":"dunk 14\
2.2k29.k2nk27.knl2nk26.k5nk23.3k5nk.2k19.k6nN2nk2nk17.knl9nl2nk16.k15nk15.k4nN4nN5nk14.k5nl9n2k13.knl9nl6nk12.k15nl3nk9.24k7.k24hk6.k16w8Wk7.k14w8Wk8.k22bk9.k20bk10.k12w8Wk11.k11w7\
Wk13.k10w6Wk15.k8w6Wk17.kw11Wk19.k10Wk21.10k","letters-5":"dunk 60.k30.kwk28.kwhk26.2kwhwk25.k3whWk24.k3wh2Wk23.k3w3Wwk23.k2w4Wk23.k3w3Wwk23.k2wh3Wk8.17k2wh2Wk8.km15wkwhw2Wk8.kcm13\
wkwh2wW2k8.k2cm12wkwhw2ktk8.k4cm11w3k2ctk8.k5cm4w2r4w5ctk8.k6cm2w4rwm6ctk8.k7cm2rq2Rr7ctk8.k7ct2r4Rt6ctk8.k6ctc2r4Rct5ctk8.k5ct3cr4R2ct4ctk8.k3c2t5cr2R4c2t2ctk8.k2ct16ctctk8.kct18c\
2tk8.kt20ctk8.k22tk9.22k","tea-10":"dunk 107.a4.a4.a21.a4.a4.a20.a4.a4.a22.a4.a4.a21.a4.a4.a21.a4.a4.a20.a4.a4.a49.18k13.kw16mWk12.k18bw2k10.k12w6W3wk9.k12w6W3wk10.k16qWk3wk9.k2wr3\
wr3wr3WrW2k3wk9.k10w6W2k3wk9.k10w6W4wk10.k10w6W4wk11.k9w5W3w2k13.k7w5W4k13.4k6w4W5k11.2k4wk5w3Wk5w2k8.k7w8k8wk7.k3w17W3wk8.2kw17Ww2k11.4k11w4k17.11k",thrown:"dunk 99.26k5.k26tk4.k6\
oO11oO7ok4.k6oO6ok4ok7ok4.k6oO7oko5k5ok4.k6oO8o7k4ok4.k15O9k2Ok4.k2oO12o12k4.k2oO3ok8o10kok4.k2oO4ok6o9kO2ok4.k2oO4ok6o8koO2ok4.k2oO5o14koO2ok4.k6O16k4Ok4.k4o18k4ok4.k5o17k4ok4.k5o\
16ko2k2ok4.k6o15k3okok4.k6o14k6ok4.k8O11k7Ok4.k3oO6o5k6oO4ok4.k3oO6okO9oO4ok4.k3oO6okO9oO4ok4.k3oO5okoO9oO4ok4.k3oO7oO9oO4ok5.26k",ships:"dunk 47.3k28.k3r4k24.k7rk23.k5r2k23.2k2r3k\
24.k2w2k2Wk24.k2w2k3Wk22.k3w2k3Wk21.k4w2k4Wk20.k4w2k5Wk18.k5w2k5Wk17.k6w2k6Wk16.k6w2k7Wk14.kw6r2k7Rk13.kw7r2k8Rk12.k8r2k8Rk11.k9r2k9Rk10.10kM11k9.k10tk11tk9.k21tk9.k12t8Mk11.k11m8M\
k9.5k3m5k3M6k9.kb3abkmkb3ab3kb3ab2k7.k2a3b2ak2a3b2ab2a3b3ak5.k26bk5.k25bk5.k25bk6.25k",hats:"dunk 135.18k.k11.k17Z2knk10.k15Z3knlk10.k5Z8z5knlk10.k5Z8z4knl2Nk9.k5Z8z3kn4Nk10.k4Z8z2\
k2n3Nnk10.k4Z8z2k2n3Nnk10.k4Z8zk2nl3Nk11.k4Z8zk2nl2Nnk11.k5Z7zknln2Nk12.k5Z7zknlnNnk12.k5Z6zknl2nNk13.k11rknl2nk15.k10rkl2nk16.k10rkl3k14.3k10rRk2R3k11.k2jk4Z7z4k2jk9.k3jk4Z7z4k3jk\
7.k5j14k5jk7.k2j18k2jk9.kj18kjk11.5k10j5k17.10k",feathers:"dunk 149.k29.2kb2k15.5k6.k5bk13.k5nk4.k7bk11.k7nk2.k5bwk2bk9.k5nwk2nk.k4bB2kBb3k7.k5n2k2n3k3b2B2kB4ok6.k4nN2kN3yk3b5B4ok6\
.k3n5N4Yk2b5B4k7.k3n6N5kb4Bk12.k2n5Nk4vk5wk12.k6wk6vk4wk12.k5wk8vk3wk12.k5Wk5vwk2vk2wk12.k4Wk6v2k2v5k11.k4Wk4v2V2kV6yk10.k4Wk4v5V6Yk11.6k2v7V5k17.k3v5Vk23.k2v4Vk23.k5w3Wk22.k5w3Wk2\
2.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k"},mop:{"combs-5":"mop 165.22k9.k19a3Bk8.k19a3Bk8.k19b3Bk8.k19b3Bk8.k19b3Bk8.k19b3Bk8.k19b3Bk8.k3bk3bk3bk2bk3bk3Bk8.k3bk3bk3bk2bk3bk3Bk8.k3bk3bk3bk2b\
k3bk3Bk8.k3bk3bk3bk2bk3bk3Bk8.k3bk3bk3b4k3bk3Bk8.k3bk3bk3bk2.k3bk3Bk8.k3bk3bk3bk2.k3bk3Bk8.k3bk3bk3bk2.k3bk3Bk8.k3bk3bk3bk2.k3bk3Bk9.3k.3k.3k4.3k.3k13.k7.3k5.kok12.ko2k3.2k3o2k2.ko\
k14.kOo3k2o3O2o2kok16.k2O2o2O3k2O2ok18.2k2O2k3.2k2Ok20.2k7.2k","cactus-10":"mop 138.3k28.k3qk26.k2qy2qk25.kq3yq3k23.k2qy2qk2nk23.k3qknN2nk22.4k2nN3nk16.k3.k2nl3n4Nnk14.kwk.k3nl3n5N\
n4k11.kw2k3nl2n7Nk3nk11.2k4nln7Nk5nk11.k4nln8Nk3nk12.k4nln9N3k10.k.2k4nl10Nk11.kwkwk3nln10Nk12.k.2k3nln10Nk.3k11.k3nln10N2k3nk11.k2nln9Nk.k3nk10.2k2nl2n8Nk.k3nk8.2kw2knl2n7Nk3.3k8.\
kw2k2.kl2n6Nk4.k11.k5.k3n4Nk4.knk17.k3n2Nk4.k3nk17.5k6.knk30.k","clips-5":"mop 182.3k27.2k3y2k24.k7yk22.2k2yc4yk21.2k2y3c2Y2yk18.2krk3y5Yyk17.k2rqk2y7Yk15.2kr2q2rky6Yk14.2k2rq4rk2y\
5Yk13.k2r2q4r2R2ky2Y2k12.2kr2q4r4R5k13.k2rq3r5R2k16.2kr2q2r5R2k17.k2rq2r4R3k18.k4r4R2k22.kr4R2k25.k2R2k12.3k13.2k4.3k5.2k3w2k15.2k3w2k2.k3w2k2wk13.k3w2k2wk.k3w2k2wk13.k3w2k2wk.k3w2\
k2wk13.k3w2k2wk2.2k3w2k15.2k3w2k5.3k19.3k","pipes-10":"mop 197.20k11.k20ck10.k20Mk10.k3tm3tm3tm3tm3tmk10.k3tm3tm3tm3tm3tmk10.k3tm3tm3tm3tm3tmk10.k20rk10.k20rk10.k20Rk10.k3tm3tm3tm3\
tm4k11.k3tm3tm3tm3tmk14.k3tm3tm3tm3tmk.k12.k3tm3tm3tm4k.ky2k10.k3tm3tm3tmk4.k3yk9.k3tm3tm3tmk4.ky2kyk8.k3tm3tm4k5.ky2kyk8.k3tm3tmk6.3ky2kyk8.k3tm3tmk5.k4yk.k9.k3tm4k5.k5yk11.k3tmk8\
.k5yk11.k3tmk8.k5yk12.4k10.k3yk28.3k",thrown:"mop 79.k30.kyk22.k6.k2yk6.k13.ky2k3.k3yk4.2kyk12.k3y2k.k4yk.2k3yk12.k5yk2yc2y2k5yk13.k7y2c8yk13.k2yc3y3c3y2c2yk14.k2y3cy4k4c2yk11.3k4y\
c2k4o2k2c3y3k6.2k7yk8ok7y2k3.k7y2ck4o3Ookc8yk3.k4y3ck2o2w2O2w2Ok3c4yk5.2k3y2ck2owk2Owk2Ok2c4yk8.k4yk2o8Okc3y2k10.2k2yk2o8Ok3yk13.k2ycko7Ok2c2yk12.k3yck2o6Ok2c3yk11.k2y3c2k4O2k4c2yk\
10.k3y2c3y4k4y2c3yk9.k9y3c9yk8.k6y2k2y2c3y2k6yk7.k2y4k.k3yc3yk.4k2yk8.2k6.k5yk6.2k18.k3yk27.k3yk28.kyk30.k",blind:"mop 47.kyk5.k23.k2yk3.kyk21.k3yk2.k2yk20.2k4yk.k3yk17.2k2o4kok4yk\
16.k10o4k16.k13ok16.k15ok9.k4.k8o5O4ok7.krk2.k6o11O2ok7.krk.k19qk8.krk21rk8.2k21rk8.2k21rk7.krk21rk7.kRk21Rk6.krRk21Rk6.krR2k2o17Ok6.krkR2k2o3O8k6Ok7.kRk2.k2oO10k4Ok8.kRk3.koO10k3O\
k10.k5.koO8k3Ok18.ko10Ok20.2k7O2k23.7k",hats:"mop 47.kvk28.k2vk27.k4vk26.k4vk25.k6vk23.2k6v2k21.2k8v2k20.kr8kRk20.k7r3Rk20.k10wk18.3k10w3k15.k10r3R3rk14.k10r3R3rk14.k16rk15.3k10r3k\
15.3ky10ky3k12.2k2b14y2b2k9.k22bk8.k4b4B6b4B4bk8.kb20Bbk9.2k18B2k12.4k10B4k14.k3o10k3Ok14.k12o4Ok14.k12o4Ok14.k12o4Ok14.k12o4Ok15.16k",wools:"mop 168.5k6.5k15.k5ok4.k5ck13.k6oOk2.k\
6ctk11.ko4toO2o2k6ct2ck9.k2o4tO3ok6ct4ck8.k2o2t2Ot3ok4c5t2ck8.k3oO2t2o2Ok3c7tck8.k2oO4oO2ok2c9tk8.koO4oO2o4kc8tk9.k3o2Oo2k4q2k6tk11.koO2ok5qQ2qk4tk13.k2ok5qQ4qk2tk15.2k5qQ5qQ2k17.k\
3q2Qq5Qqk18.k2qQq7Qqk18.kqQ2q8Qk18.kQ2q9Qk18.k3q9Qk18.k3q8Q2k4.k14.k3q6Qkq2k2.kqk14.kq7Q2k2q2kqk16.2k2q2Q2k2.2k2qk19.4k6.2k"},lump:{"cheese-10":"lump 179.k29.2kck27.k2y2c2k23.2k3y4\
ck21.k5y5ck18.2k6y6c2k15.k6y2Yy7ck12.2k6y4Y8ck10.k9y2Yy8ck8.2k13y8ck7.k15y8ck6.k24yk6.k17y2O5yk6.kY16y3O4Yk6.kY3yO2YO9y3O4Yk6.kY3y3YO9y2Oy4Yk6.kY3yO2YO4y3O5y4Yk6.kY4y3O4y3O5y4Yk6.k\
12Y3O9Yk6.k13YO10Yk6.k24Yk7.24k","bell-10":"lump 174.4k18.c8.k2c2yk8.c9.c7.k2c2yk7.c11.c6.6k6.c13.c3.3k4y3k3.c17.k10yk19.k9y2Yyk12.3c2.k10y4Yk2.3c10.k2y2c8y4Yk14.k2y3c8y3Yk13.k3y3c\
8y4Yk12.k3y2c9y4Yk12.k3y2c10y3Yk11.k16y4Yk10.k16y4Yk9.24k7.k24Hk6.k17j8k6.k17j8k6.k17j8k6.k17j8k7.24k","boxes-5":"lump 170.k10.k19.kck8.kck18.k2ck6.k2ck18.kcqck4.kcqck18.k3qc4kc3qk\
18.kc2q2c2m2c3qck16.ktc3kc2mc3k2ck16.ktklklk2cklklkck16.ktklklk2cklklkck14.5klkl4klkl5k11.kt2k14t2kmk9.k4tk12tk4mk7.k4tk5m4t4mMk4mk5.k4tk6m4t4m2Mk4mk3.k5tk6m4t4m2Mk5mk3.k3tk7m4t4m3\
Mk3mk5.ktk8m4t4m4Mkmk7.2k8m4t4m4M2k9.k8m4t4m4Mk10.k8m4t4m4Mk10.k8m4t4m4Mk10.k8m4t4m4Mk11.20k","kittens-5":"lump 109.6k24.2k6M2k20.2k10M2k17.k4M6k4Mk15.k3M2k6.2k3Mk13.2k2Mk5.k4.k3Mk\
11.2kh2k5.khk4.k3Mk10.2k2hk4.kh2k5.2kMk9.kMkhqh4khko2k3.2kokMk8.kMk8hk3o3k3okMk8.kMk8hkoq2oO2oqokMk8.kMk2hk4h2k4oO4okMk8.kMk8hk2ok3ok2okMk8.24k7.k17t7mk6.k24ck7.k4tM3tM3tM3tM5mk8.k\
16t6mk8.kt21Mk9.k5tM3tM3tM3mM2mk10.k14t6mk10.kt19Mk11.k13t5mk12.k13t5mk13.18k",thrown:"lump 147.5k17.w8.k5vk3.k20.k7vk.kck18.k3u5v2kckyk6.w9.kv3u4vk2c2yk13.y2.k2v3u3vkcky2k17.k6v2k\
c2ykVk17.k2v4k2cy2k2Vk15.5k4c2yk2v2Vk14.k5c4y2k2v3Vk14.k5y4k3v3Vk16.5k6v3Vk22.kv6Vk9.k.14kvk3Vk9.kyk14qky3k11.k15rRk14.k15rRk14.k15rRk14.kr15Rk6.w6.kyk14Rkyk13.k.14k.k48.a5.a5.a6.w\
11.a5.a5.a18.a5.a5.a",internet:"lump 133.22k9.k22Hk8.k22jk8.k2j18a2jk8.k2j3ak10ak3a2jk8.k2j2akt2k6a2ktk2a2jk8.k2j2ak3t6k3tk2a2jk8.k2j2aktq3t2m3tqtk2a2jk8.k2j2ak5tm3t3mk2a2jk8.k2j2a\
k2tlk3tlk3mk2a2jk8.k2j2ak2t2k3t2k3mk2a2jk8.k2j2bk5t2q2t3mk2b2jk8.k2j2bk3t6M3mk2b2jk8.k2j2bk9t3mk2b2jk8.k2j3b12k3b2jk8.k22jk8.24k7.k20W4hk6.k20W4hk5.k3W20H3hk4.k22W4hk3.k11W6H6W5hk2\
.k23W5hk3.28k",coats:"lump 140.k6.k23.khk4.knk21.k3hk2.k3nk19.kh2w2h2kn2l2nk18.kh2w2h2kn2l2nk18.k5h2k5nk18.k5h2k5nk15.4k5h2k5n5k10.k3o3kh2k2.2kn3k4yk8.k3cok2.k6.k.ky2c2yk8.k3c2ok2.\
6k2.ky2c3yk7.k5o3k6t3k6yk7.k4o2k10tk6yk7.k4ok2t3c7tk4yk9.5k2t2c8t5k14.k11tmk17.k12tmtk17.k10t2mk18.k9t3mk18.k2tm4t5mk19.k2t8mk21.2k6m2k24.6k",hats:"lump 47.2k29.k2yk27.k4yk27.k2yk2\
7.k2v2Vk26.k2v2Vk26.k2v2Vk25.k3v3Vk24.k4vVyk23.k2v4y2Vk22.k2y3v3Vk22.k5v3yk21.k2v4y4Vk20.k6v4Vk20.12k17.3k6b6B3k13.k13w5Wk12.k13w5Wk12.k13w5Wk13.18k16.k9j4k18.k9r4k18.k9r4k15.4k9j7\
k11.k20Hk10.k20jk10.k20jk11.20k"},noodle:{"noodles-10":"noodle 58.k16.a13.kmk10.a4.a11.2kmk11.a3.a11.k2mk3.k7.a5.a9.km2k2.2kmk7.a4.a7.2kmk2.2k2mk8.a5.7k2mk2.k2m2k13.2k5ykm5km2k13.2\
k2yc2y2kmky2k2mk14.k2yYcyck2m3k2m3k14.kyYycYkm3k2m2kyYyk12.k2yYc2yYkykm2k3yYyk12.kyYyc4ycyk6yYyk9.2k3yc16y2k7.k2c20k2ck6.k16r8Rk7.k22yk8.k14r8Rk8.k14r8Rk9.k13r7Rk10.k12r8Rk11.k11r7\
Rk13.k10r6Rk15.k9r5Rk17.k7r5Rk19.k10Rk20.k10Rk21.10k","clock-5":"noodle 78.4k22.2k3.k4yk3.2k14.2k2y2k.k4yk.2k2y2k11.k6yk.4k.k6yk9.k6y3k4r3k6yk8.k5yk10rk5yk8.k4yk12rk4yk8.k3yk6r2w6r\
k3yk9.kyk4r3w2h3wR3rkyk11.k4r4wk5wR3rk12.k3r4w3k5w2Rrk11.k3r5w3k6w2Rrk10.k3r5w3k4wWw2Rrk10.k3r5w3k6w3Rk10.k3rh4w3k5wh3Rk10.k3rh4w4k4wh3Rk10.k3r6w5kw2W3Rk10.k3r7w5k2W3Rk10.k3r9w2k3W\
3Rk11.k2rR9w3W3Rk12.k2r2R2wW4w4W3Rk13.k2r2R3w2h3W4Rk14.k3r3R4w6Rk15.2k2r10R2k15.kH2k2r8R2kHk14.kHk.2k2r4R2k.kHk13.kHk4.6k4.kHk13.k16.k","wires-10":"noodle 79.4k27.k4yk26.kyc2yk25.k\
2ycyk21.y4.kyc2yk4.y17.y3.kyc2yk3.y21.k2ycy4k12.k10.kyc6yk8.k2.vk8.k2yc5yk8.kv2.2vk7.k8yk8.kv2.Vvk8.3k4yk8.k2v2.kVvk6.4k3y4k6.kvV2.kVvk5.k3ok2y2k3ok5.kvV3.kVvk4.k2ok3y2k3ok4.kvVk3.\
kVv2k3.k2ok2yk.k3ok4.kvVk4.kV2v2k.k2okyk2.k3ok3.k2vVk4.kV4v2k3Ok3.k3O2k.2kvVk6.kVk3vk3Ok3.k3O3k3vVk7.k2VkvV3k5.3kV3v2Vk9.2k2Vk10.kVv2V2k12.2k12.kV2k29.k51.y8.y21.y10.y","harp-10":"\
noodle 77.k29.2kyk10.k15.2k4y2k7.kyk13.k4yY3y2k3.2k2yk13.k2y2YkY4y3k4yYk12.ky2Yk.k2Y8yYk13.k2yYk.a2k2Y3y2YyYk13.k2yYk.a2.2k3YkyYk14.k2yYk.a2.a.kakyYk15.k2yYk.a2.a2.akyYk15.k2yYk.a2\
.a2.ayYk3.2w11.k2yYk.a2.a2.ayYk3.w12.k2yYk.a2.a.kyYk3.2w13.k2yYka2.akyYk19.k2yYka2.akyYk19.k2yYka2.ayYk20.k2yYka.kyYk2.2w17.k2yYka.kyYk2.w18.k2yYkakyYk2.2w18.k2yYkakyYk22.k2yY2kyYk\
22.2k2yYkyY2k21.k10yk20.k10yk20.k10Yk20.k10Yk21.10k",thrown:"noodle 122.k19.3k8.krk17.k3Wk6.krk18.k3Wk5.krk17.3k3Wk4.krk16.2k2hk3Wk5.k16.k4hk3Wk3.k16.2k5hk3Wk2.kyk4.2k8.k7hk3Wk.kyk\
2.3k2rk4.3k8hk3W2kyk2.k3r2k4.k4W7hk3Wk.k4.3k6.k4W7hk3Wk15.k4W3H4hk3Wk.5k9.k4W7Hk3W2k5yk8.k4W7Hk3Wk.5k9.k4W7Hk3hk16.3k8Hk3hk.k4.2k11.k7Hk3h2kyk2.k2r3k9.2k5Hk3hk.kyk2.2k3rk10.k4Hk3hk\
2.kyk3.3k12.2k2Hk3hk3.k21.3k3hk5.k21.k3hk4.krk20.k3hk5.krk20.3k7.krk30.krk30.k",prompts:"noodle 163.26k5.k26Zk4.k2Z2rZ2yZ2n16Zk4.k2Z2rZ2yZ2n16Zk4.k26Zk4.k26zk4.k3zk3z8kz6k4zk4.k2zk\
nkzk8wk6uk3zk4.k3zkn2k8wk6uk3zk4.k4zkn9kz6k4zk4.k3zknkz5kz7k6zk4.k2zknkzk5uk7wk5zk4.k3zk2zk5uk7wk5zk4.k7z13k6zk4.k3z9k2yk2z5k4zk4.k2zk8wk2yk2z2kw4k2zk4.k2zk8wk2yk2z2k3w3kzk4.k3z8kz\
2k3z2k5w3k4.k17z2k3w3kzk5.19kwk2w3k23.5k2w2k24.2k.5k29.2k",hats:"noodle 73.k12.k17.ktk10.ktk14.2k3tk8.k3t2k11.k6tk6.k6tk9.k4tq2tk6.k2tq4tk8.k3t3q2tk4.k3t2q3tk8.k2t4q3tk2.k3t4q2tk8.\
k2t5q2tk2.k3t4q2tk8.k2t2q14k2q2tk8.k2tqk4Z7z4kq2tk7.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k3tqk4Z7z4kq3tk6.k4tk14rk4tk7.5kr12kr5k10.4k12z4k10.2k2z16Z2\
z2k7.kz22Zzk6.k4z16Z4zk6.k24zk7.2k20z2k10.4k12z4k16.12k",furs:"noodle 104.16k15.k16wk14.k16wk12.3k16w2k10.k3w16k2wk9.k5w3k6w3k4wk9.k4wk3tk4wk3vk3wk9.k3wk5tk2wk5vk2wk9.k2wk2twtm2t2k\
2vwvV2vkwk9.k2wk3t3mt2k3v3Vvkwk9.k2wk2t5m2k2v5Vkwk9.k3wk2t3mk2wk2v3Vk2wk9.k4wk2tmk4wk2vVk3wk9.k5w3k6w3k4wk9.k4wk3nk4wk3ok3wk9.k3wk5nk2wk5ok2wk9.k2wk2nwnN2n2k2owoO2okwk9.k2wk3n3Nn2k\
3o3Ookwk9.k2wk2n5N2k2o5Okwk9.k3wk2n3Nk2wk2o3Ok2wk9.k4wk2nNk4wk2oOk3wk9.k5w3k6w3k4wk9.k21wk10.21k"},unknown:{unknown:"finds 143.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY\
9k7.k9yc14yk7.k2y6c13yYk9.k18y2Yk11.k16y2Yk13.k14y2Yk15.k12y2Yk16.k12y2Yk16.k12y2Yk15.k14y2Yk14.k14y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4\
k"}};var N3=40,ART=32,AT2=(N3-ART)/2,EDGE="#1b1524",RIM2={bronze:["#ffc79c","#cd7f4f","#84482e"],silver:["#ffffff","#b9c4de","#6f7a9b"],gold:["#fff3b0","#ffc93f","#c07a1c"],none:["#6a70\
85","#4b5064","#353946"]},LATER="#2b2f3d",own2=(o,k)=>o&&Object.hasOwn(o,k)?o[k]:void 0,find=(pack3,id)=>own2(own2(ICONS,pack3),id)||own2(ICONS.shared,id);var rgb=hex4=>[1,3,5].map(i=>parseInt(hex4.slice(i,i+2),16)),hex=l=>"#"+l.map(v=>Math.round(v).toString(16).padStart(2,"0")).join(""),mix4=(a,b,k)=>{let[x,y]=[rgb(a),rgb(b)];return hex(
x.map((v,i)=>v+(y[i]-v)*k))},grey=c=>{let[r,g,b]=rgb(c),l=.2+(r*.3+g*.59+b*.11)/255*.36;return hex([235,240,255].map(v=>l*v))};function drawing2(runs4){let key=[],px=[];for(let[,n,
c]of runs4.matchAll(/(\d*)(\D)/g))for(let i=0;i<(+n||1);i++)key.push(c);for(let i=0;i<ART*ART;i++){let c=key[i]||".";if(c!=="k"){px.push(c==="."?"":COLOURS2[c]);continue}let beside4=[
i+1,i+ART,i-1,i-ART].map(j=>key[j]).find(x=>x&&x!=="."&&x!=="k");px.push(beside4?mix4(EDGE,COLOURS2[beside4],.16):EDGE)}return px}function emblem(pack3,id){let found=find(pack3,id);
return found?{w:ART,h:ART,px:drawing2(found.slice(found.indexOf(" ")+1).replace(/^\*/,""))}:null}function badge(pack3,id,metal=!0){let found=find(pack3,id)||ICONS.unknown.unknown,at4=found.
indexOf(" "),gold=found[at4+1]==="*",got=!!metal,rim=RIM2[got?own2(RIM2,metal)&&metal||(gold?"gold":"silver"):"none"],enamel=got?ENAMEL[found.slice(0,at4)]:LATER,art2=drawing2(found.
slice(at4+(gold?2:1))),mine=!!own2(own2(ICONS,pack3),id),mid=(N3-1)/2,[light3,dark2]=[mix4(enamel,"#ffffff",got?.16:.07),mix4(enamel,"#000000",.4)],px=Array.from({length:N3*N3},(_,i)=>{
let x=i%N3,y=i/N3|0,[dx,dy]=[x-mid,y-mid],far3=mine?Math.max(Math.abs(dx),Math.abs(dx)*.5+Math.abs(dy)*.92)*1.06:Math.hypot(dx,dy),deep4=N3/2-far3,side2=dx+dy,drawn6=art2[(y-AT2)*ART+
x-AT2];return x>=AT2&&y>=AT2&&x<N3-AT2&&y<N3-AT2&&drawn6?got?drawn6:grey(drawn6):deep4<.3?"":deep4<1.4?EDGE:deep4<2.5?side2<-3?rim[0]:side2>6?rim[2]:rim[1]:deep4<3.6?rim[1]:deep4<4.6?
side2<-3?rim[2]:side2>6?rim[0]:rim[1]:deep4<5.6?dark2:side2<-5?light3:enamel});return{w:N3,h:N3,px}}function draw3(pack3,id,metal){let{px}=badge(pack3,id,metal),paths=new Map;for(let y=0;y<
N3;y++)for(let x=0,w;x<N3;x+=w){let c=px[y*N3+x];for(w=1;x+w<N3&&px[y*N3+x+w]===c;)w++;c&&paths.set(c,`${paths.get(c)||""}M${x} ${y}h${w}v1h-${w}z`)}let body2=[...paths].map(([c,d])=>`\
<path fill="${c}" d="${d}"/>`).join("");return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 ${N3} ${N3}" sha\
pe-rendering="crispEdges">${body2}</svg>`)}`}var made3=new Map;function icon(pack3,id,metal=!0){let key=`${pack3}:${id}:${metal||""}`;return made3.has(key)||made3.set(key,draw3(pack3,
id,metal)),made3.get(key)}var LINE2="#2b1b33",NEAR4=[-2,-1,0,1,2];function islands(px,W6){let near6=NEAR4.flatMap(y=>NEAR4.map(x=>y*W6+x)),seen3=new Set,out2=[];return px.forEach((c,i)=>{if(!c||seen3.has(i))
return;let l=[],next=[i];for(seen3.add(i);next.length;){let j=next.pop();l.push(j);for(let d of near6)px[j+d]&&!seen3.has(j+d)&&(seen3.add(j+d),next.push(j+d))}out2.push(l)}),out2.
sort((a,b)=>b.length-a.length)}function change(pack3,wear,colour){let id=pack3.states.idle[0],draw5=w=>pack3.draw(id,0,{...pack3.dress(w,colour),shadow:!1,steady:!0,nobird:1,dir:pack3.
faces}),bare2=draw5(pack3.wear[0].id);return draw5(wear).map((c,i)=>c&&c!==bare2[i]?c:null)}function worn(pack3,wear){let{W:W6,feet}=pack3,px=change(pack3,wear,pack3.colours[0]?.id||
""),l=islands(px,W6),small=l[0].length<40,held2=pack3.slots?.hand?.includes(wear),top2=x=>Math.floor(Math.min(...x)/W6),main=small?l[0]:l.filter(x=>x.length>30).sort((x,y)=>top2(x)-
top2(y))[0],keep2=new Set(small||held2?l.filter(x=>x===main||x.length>(held2?1:Math.max(6,main.length*.25))).flat():main),x0=W6,x1=0,y0=pack3.H,y1=0;for(let i of keep2){let x=i%W6,
y=Math.floor(i/W6);x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)}if(held2){for(let y=y0+1;y<=y1;y++)if(!px.slice(y*W6+x0,y*W6+x1+1).some((_,i)=>keep2.has(
y*W6+x0+i)))for(let i=(y-1)*W6+x0;i<=(y-1)*W6+x1;i++)keep2.has(i)&&(px[i+W6]=px[i],keep2.add(i+W6))}let w=x1-x0+1,h=y1-y0+1;return{w,h,px:Array.from({length:w*h},(_,i)=>{let q=(y0+
Math.floor(i/w))*W6+x0+i%w;return keep2.has(q)?px[q]:null}),at:[(x0+x1+1)/2-feet.x-.5,feet.y-y1]}}var drawing3=(rows3,ink3)=>({w:rows3[0].length,h:rows3.length,px:rows3.flatMap(r=>[
...r].map(c=>ink3[c]||null))}),light=c=>parseInt(c.slice(1,3),16)+parseInt(c.slice(3,5),16)+parseInt(c.slice(5,7),16);function costume(pack3,wear,ribbon){let n=new Map;for(let c2 of change(
pack3,wear,pack3.colours[0]?.id||""))c2&&light(c2)>150&&n.set(c2,(n.get(c2)||0)+1);let[a="#dfe3f2",b=a,c=b]=[...n].sort((p,q)=>q[1]-p[1]).map(x=>x[0]);return drawing3([".......RR.R\
R.......",".......R.R.R.......",".kkkkkkkRRRkkkkkkk.","kaaaaaaaRRRaaaaaaak","kaaaaaaaRRRaaaaaaak","kkkkkkkkRRRkkkkkkkk","kbbbbbbbRRRbbbbbbbk","kbbbbbbbRRRbbbbbbbk","kkkkkkkkRRRkkkk\
kkkk","kcccccccRRRccccccck",".kkkkkkkRRRkkkkkkk."],{k:LINE2,a,b,c,R:ribbon})}var pot=swatch=>drawing3(["....hhhhh....","..hh.....hh..",".hkkkkkkkkkh.",".kccwwccccck.","kkkkkkkkkkkk\
k","kccmcccccmcsk","kccmcccccmssk","kcmmmcccmmssk","kcmmmcmcmmssk","kmmmmmmcmmssk","kmmmmmmmmmssk",".kkkkkkkkkkk."],{k:LINE2,h:"#5b6480",c:swatch,w:"#ffffff",m:"#c9d3e6",s:"#8a93ab"});
function apart(pack3,thing){let pic3=fitted(thing.id,pack3.id);if(!pic3)return null;let{W:W6,H:H7,feet}=pack3,px=change(pack3,thing.id,pack3.colours[0]?.id||""),dots4=pic3.px.flatMap(
(c,i)=>c?[[i%pic3.w,Math.floor(i/pic3.w),c]]:[]),best=[-1,0,0];for(let y=0;y<=H7-pic3.h;y++)for(let x=0;x<=W6-pic3.w;x++){let n=0;for(let[a,b,c]of dots4)px[(y+b)*W6+x+a]===c&&n++;n>
best[0]&&(best=[n,x,y])}let w=pic3.w+2,h=pic3.h+2,out2=Array(w*h).fill(null);for(let[x,y]of dots4)for(let d of[1,w,w+2,2*w+1])out2[y*w+x+d]=LINE2;for(let[x,y,c]of dots4)out2[(y+1)*
w+x+1]=c;return{w,h,px:out2,at:[best[1]+pic3.w/2-feet.x-.5,feet.y-best[2]-pic3.h]}}var known2=new Map,face10=back7=>drawing3([".kkkkkkkkkkkkk.","kwwwwwwwwwwwwwk","kwwwwkkkkkwwwwk",
"kwwwkyyyyykwwwk","kwwkyyyyyyykwwk","kwkyykyyykyykwk","kwkyykyyykyykwk","kwkyyyyyyyyykwk","kwkyykyyykyykwk","kwwkyykkkyykwwk","kwwwkyyyyykwwwk","kwwwwkkkkkwwwwk","kRRRRRRRRRRRRRk",
".kkkkkkkkkkkkk."],{k:LINE2,w:"#fffdf7",y:"#ffc93f",R:back7});function findOf(pack3,kind2,thing){let key=`${pack3.id} ${kind2} ${thing.id}`;return known2.has(key)||known2.set(key,kind2===
"foods"?{...pack3.thing(thing.id),how:kind2}:kind2==="emojis"?{...face10(RARITY[rarityOf(thing)].colour),how:kind2}:kind2==="colours"?{...pot(thing.swatch),how:kind2}:pack3.slots?.
full?.includes(thing.id)?{...costume(pack3,thing.id,RARITY[rarityOf(thing)].colour),how:"costume"}:{...apart(pack3,thing)||worn(pack3,thing.id),how:"worn"}),known2.get(key)}var TAU2=Math.PI*2;function make(w,h,fn){let px=Array(w*h).fill(null);return fn((x,y,a,b,c)=>{x=Math.round(x),y=Math.round(y);for(let j=Math.max(0,y);j<Math.min(h,y+b);j++)for(let i=Math.
max(0,x);i<Math.min(w,x+a);i++)px[j*w+i]=c},(inside2,ink3,line3)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)inside2(x,y)&&(px[y*w+x]=line3&&(!inside2(x-1,y)||!inside2(x+1,y)||!inside2(
x,y-1)||!inside2(x,y+1))?line3:ink3(x,y))}),{w,h,px}}var SNAIL={w:66,h:60,x:27},{w:W3,h:H4,x:X}=SNAIL,B=H4-1,LINE3="#2a2140",SHELL=["#ffb09a","#f56a5a","#d8443f","#a82d38","#7a2032"],
SKIN3=["#ffe3b8","#fbc286","#dc9660","#ad6c48"],CHEEK="#ff8c86",U={a:"#7d99f2",b:"#4562c8",c:"#30459c",d:"#22306f",g:"#ffd34d",h:"#d99526",k:"#1d1c40",w:"#fff6dc",o:"#b9802e"},CAP=[
"....KKKKKKK.....","..KKaaabbbbKK...",".KaaabbbohhoobK.","KaabbbbbhohohbcK","KabbbbbbhhohhbcK",".KbbbbbbbbbbccK.","..KggggggggwK...","..KddddddddddKK.","..KKKKKKdavvvvsK","........\
.KKKKKK."],CAP_INK={K:U.k,a:U.a,b:U.b,c:U.c,d:U.d,g:U.g,h:U.w,w:U.w,o:U.o,v:"#2c2f55",s:"#8ea2dc"},R4=15.6,SPIN=1.95,MOUTH3=.62,edge2=a=>R4*SPIN**-(((MOUTH3-a)%TAU2+TAU2)%TAU2/TAU2),
snail=({s=0,q=0,f=0,load:load2="",sway=0,sag=0,cap=0,peek=0,eyes="open",look:look2=0}={})=>make(W3,H4,(r,shape2)=>{let out2=1-q,long=Math.round(s*4),cy=B-13+Math.round(clamp3((q-.35)/
.65,0,1)*4)+sag,mx=X+Math.cos(MOUTH3)*R4*.76,my=cy+Math.sin(MOUTH3)*R4*.7,at4=clamp3(out2*1.1,0,1),hx=lerp(mx-1,X+22+long,at4),hy=lerp(my+1,B-17-(s>.5?0:1),at4),hr=5.6,tail=lerp(X-
4,X-19-long,clamp3(out2*1.15,0,1)),toe=lerp(mx,X+20+long,at4),neck=Array.from({length:9},(_,i)=>{let t=i/8;return[lerp(mx-2,hx,t**.75),lerp(B-4,hy,t*t),lerp(5,hr,t)]}),head2=q<.45;
if(q<.98){let foot=(x,y)=>y>=B-5+Math.max(0,(tail+9-x)*.55)&&x>=tail&&x<=toe-(y<B-3?1:0),end=tail+6+2*at4,hem=x=>{let back7=clamp3((end+8-x)/8,0,1),front3=clamp3((x-toe+4)/5,0,1);return B-
2-Math.round(3.4*(1-Math.sqrt(1-back7*back7))+2*front3*front3)};shape2((x,y)=>y<=B&&(foot(x,y)||head2&&neck.some(([a,c,d])=>Math.hypot(x-a,y-c)<=d)),(x,y)=>{let far3=Math.hypot(x-hx,
y-hy);if(head2&&far3<=hr){let l=(x-hx)*.5+(y-hy);return l<-3?SKIN3[0]:l<2.6?SKIN3[1]:SKIN3[2]}return y>=B-1?(x+Math.round(f*.6))%6<2?SKIN3[2]:SKIN3[3]:x>=end&&y<=hem(x)?head2&&far3<
hr+1.5?x>hx-1?"#ffffff":"#d9e2ff":y===hem(x)||x<end+8&&y>hem(x-1)?U.g:x>hx-1||x<X-8?U.a:x<hx-6?U.c:U.b:y===B-4?SKIN3[0]:y>B-3?SKIN3[2]:SKIN3[1]},LINE3)}if(head2){let bx=Math.round(
hx-1),by=Math.round(hy+hr);for(let d of[3,6])by+d<B-4&&(r(bx-(d>3),by+d,2,2,U.g),r(bx+1-(d>3),by+d+1,1,1,U.h));let up=clamp3(out2*1.5-.45,0,1),l=Math.round((eyes==="wide"?14:12)*up),
w=Math.round(Math.sin(f*.35)*.8*up);for(let[side2,high]of[[-1,l],[1,l-1]]){let from=hx+side2*4,ex=Math.round(hx+side2*(5+3*up)+w),ey=Math.round(hy-hr-high+1);for(let[wide2,ink3]of[
[3,LINE3],[1,0]])for(let i=0;i<=high+1;i++){let x=Math.round(lerp(from,ex,i/(high+1))),y=Math.round(hy-hr+1-i);r(x-(wide2>>1),y,wide2,1,ink3||SKIN3[i<2||side2>0?1:0])}eye(ex,ey)}let fx=Math.
round(hx),fy=Math.round(hy);eyes==="wide"?(r(fx+1,fy+1,3,3,LINE3),r(fx+2,fy+2,1,1,"#a8323c")):(r(fx+1,fy+1,1,1,LINE3),r(fx+2,fy+2,2,1,LINE3),r(fx+4,fy+1,1,1,LINE3)),r(fx-2,fy,2,2,CHEEK)}
function eye(x,y){let big=eyes==="wide"?4.3:3.3,lids=eyes==="shut"||eyes==="glad";if(shape2((a,c)=>Math.hypot(a-x,c-y)<=big,(a,c)=>lids?SKIN3[a+c<x+y?0:1]:a+c>x+y+2?"#dfe3f2":"#fff\
fff",LINE3),eyes==="shut")r(x-2,y+1,5,1,LINE3);else if(eyes==="glad")r(x-2,y+1,1,1,LINE3),r(x-1,y,3,1,LINE3),r(x+2,y+1,1,1,LINE3);else{let a=x+Math.round(look2);r(a,y-1,2,eyes==="w\
ide"?2:3,"#241733"),eyes!=="wide"&&r(a,y-1,1,1,"#ffffff")}}shape2((x,y)=>y<=B&&Math.hypot(x-X,y-cy)<=edge2(Math.atan2(y-cy,x-X)),(x,y)=>{let dx=x-X,dy=y-cy,d=Math.hypot(dx,dy)||.01,
a=Math.atan2(dy,dx),t=Math.log(edge2(a)/d)/Math.log(SPIN),k=Math.floor(t),u=t-k;if(d<2)return SHELL[2];if(k<2&&d-edge2(a)/SPIN**(k+1)<1)return SHELL[4];if(k>=2)return SHELL[a>0?2:1];
let l=(-dx*.55-dy*.85)/R4*1.15+(u>.18&&u<.55?.34:u<.16?-.28:-.05);return SHELL[l>.88?0:l>.18?1:l>-.42?2:3]},LINE3);let ax=Math.round(mx),ay=Math.round(Math.min(my,B-6)),top2=Math.round(
cy-edge2(-Math.PI/2));if(saddle(r,top2,Math.round(cy-1.5),Math.round(cy-8),cy),!head2)if(shape2((x,y)=>y<=B&&Math.hypot(x-ax,y-ay)<=7.3,(x,y)=>Math.hypot(x-ax,y-ay)<=5.3?"#241531":
SHELL[x+y<ax+ay-3?0:x+y<ax+ay+4?1:2],LINE3),q<=.85){let x0=ax+2,y0=ay-1;shape2((x,y)=>Math.hypot(x-x0,y-y0)<=4.6,(x,y)=>SKIN3[x+y<x0+y0-2?0:x+y>x0+y0+4?2:1],LINE3);for(let d of[-1,
2])r(x0+d,y0-1,2,1,LINE3);r(x0-3,y0+1,2,1,CHEEK),r(x0-3,y0+4,7,1,U.a),r(x0-2,y0+5,5,1,U.b),r(x0+1,y0+4,1,2,U.g),r(x0+1,y0+2,1,1,LINE3)}else{r(ax-3,ay+4,6,1,U.b),r(ax-2,ay+5,4,1,U.c),
r(ax-1,ay+4,2,1,U.g);let y=ay-(peek>.6?1:0);for(let x of[ax-4,ax+1])eyes==="shut"?r(x,y+1,3,1,SKIN3[1]):(r(x,y-1,3,4,"#ffffff"),r(x,y-1,1,1,"#241531"),r(x+2,y+2,1,1,"#241531"),r(x+
1+(look2>0?1:0),y,1,2,"#241733"))}let[cx,cap0]=head2?[Math.round(hx),Math.round(hy-hr+1)]:[ax,ay-6-(peek>.6?1:0)+cap];CAP.forEach((line3,j)=>[...line3].forEach((c,i)=>c!=="."&&r(cx-
7+i,cap0-7+j,1,1,CAP_INK[c]))),load2==="bundle"?tied2(r,shape2,X-1+Math.round(sway),top2+2,{sway}):load2==="cloth"&&folded(r,X-1+Math.round(sway),top2+1)});function saddle(r,from,low,y,cy){
for(let x=X-8;x<=X+6;x++){let top2=from-1;for(;top2<low&&Math.hypot(x-X,top2-cy)>edge2(Math.atan2(top2-cy,x-X));)top2++;for(let v=top2;v<=low;v++)r(x,v,1,1,x===X-8||x===X+6||v===low||
v===top2?LINE3:v===low-1||x===X-7||x===X+5?U.g:x<X-3?U.a:x>X+2?U.c:U.b)}r(X-5,y,9,5,U.d),r(X-4,y,7,4,U.w);for(let[a,b,n]of[[-4,0,1],[2,0,1],[-3,1,1],[1,1,1],[-2,2,3]])r(X+a,y+b,n,1,
U.o)}var C={k:"#143a44",a:"#8fe9da",b:"#46bfb4",c:"#2b8f92",d:"#1f6a74",w:"#fff6dc"},dots2=(u,v)=>(u+21+Math.floor((v+8)/4)%2*3)%6===1&&(v+8)%4===1;function tied2(r,shape2,x,y,{sway=0,
flat:flat2=0,ears=0,light:light3=""}={}){let h=6-flat2/2,wide2=9.6+flat2*.7,mid=y-h,top2=Math.round(y-2*h);shape2((a,b)=>{let u=a-x-Math.round(sway*(y-b)/14),v=b-mid;return v<=h&&v>=
-h&&Math.abs(u)<=(v<0?Math.sqrt(1-v*v/(h*h*1.11))*wide2:v<h-1?wide2+.2:wide2-.8)},(a,b)=>{let u=a-x,v=Math.round(b-mid);return dots2(u,v)?C.w:v>h-2||u>wide2-3.6?C.c:u<-3&&v<0&&v>-h+
1&&u>-8?C.a:C.b},C.k);let kx=x+Math.round(sway);for(let[a,n]of[[-4,2],[-2,4],[2,4],[4,2]])r(kx+a,top2+1,1,n,light3||C.d);r(kx-5,top2,11,1,ROPE[1]),r(kx-5,top2+1,11,1,light3||ROPE[2]);
for(let s of[-1,1]){let q=(a,b,n,m,c)=>r(s<0?kx-a-n+1:kx+a,top2+b+(sway*s>0?1:0)+ears*(a>4),n,m,c);q(2,-5,4,6,C.k),q(5,-7,5,7,C.k),q(3,-4,3,3,C.b),q(6,-6,3,5,s<0?C.a:C.b),q(6,-2,3,
1,C.c),q(3,-2,2,1,C.d)}r(kx-2,top2-4,5,5,C.k),r(kx-1,top2-3,3,3,light3||C.b),r(kx-1,top2-3,2,1,light3?"#ffffff":C.a)}function folded(r,x,y){r(x-8,y-6,17,7,C.k),r(x-7,y-5,15,5,C.b),
r(x-7,y-5,15,1,C.a),r(x-7,y-3,15,1,C.d),r(x-7,y-1,15,1,C.c);for(let a of[-5,4])r(x+a,y-4,1,1,C.w);r(x-1,y-6,2,7,ROPE[1]),r(x-2,y-8,4,2,ROPE[1]),r(x-1,y-8,2,1,ROPE[0])}var ROPE=["#f\
fe08a","#f2b84a","#8a4a1c"],STRING_END=25,TAIL=[[5,11,4],[8,10,2],[10,9,1],[11,7,1],[11,8,1],[12,5,1],[12,6,1],[12,4,1],[13,3,1],[13,2,2],[14,1,3],[16,0,8]],BUNDLE={w:73,h:40,x:36},
bundle=({open=-1,inside:inside2=!1,folds=0,string=0,...o}={})=>make(BUNDLE.w,BUNDLE.h,(r,shape2)=>{let{h:H7,x:X3}=BUNDLE,y0=H7-1;if(folds){if(folds>2)return folded(r,X3,y0);let wide2=folds>
1?11:16,high=folds>1?6:4;r(X3-wide2,y0-high,2*wide2+1,high+1,C.k),r(X3-wide2+1,y0-high+1,2*wide2-1,high-1,C.b),r(X3-wide2+1,y0-high+1,2*wide2-1,1,C.a),r(X3-wide2+1,y0-1,2*wide2-1,1,
C.c),folds>1&&r(X3-wide2+1,y0-3,2*wide2-1,1,C.d);for(let a=-wide2+3;a<wide2-1;a+=6)r(X3+a,y0-high+2,1,1,C.w);return}if(open<0){if(tied2(r,shape2,X3,y0,o),string){let at4=(a,b,n,c)=>r(
string<0?X3-a-n+1:X3+a,y0-b,n,1,c);for(let[a,b,n]of TAIL)at4(a,b,n,ROPE[2]),at4(a,b+1,n,ROPE[1]);PULL2.px.forEach((c,i)=>c&&r(X3+string*STRING_END-3+i%PULL2.w,y0-3+Math.floor(i/PULL2.
w),1,1,c))}return}let rim=Math.round(lerp(13,3,open)),half2=lerp(9,24,open),low=lerp(8.6,23,open**1.6),deep4=lerp(1.6,2.6,open),bow2=x=>deep4*Math.min(.85,Math.sqrt(Math.max(0,1-((x-
X3)/half2)**2)));if(inside2){shape2((x,y)=>Math.abs(x-X3)<=half2&&y>=y0-rim-bow2(x)-.4&&y<=y0-rim+4&&y<=y0,(x,y)=>dots2(x-X3,y-y0)?C.b:C.d,C.k);return}shape2((x,y)=>{let v=(y0-y)/rim;
return y<=y0&&y>=y0-rim+bow2(x)&&Math.abs(x-X3)<=lerp(low,half2,clamp3(v,0,1)**1.5)},(x,y)=>dots2(x-X3,y-y0)?C.w:y>y0-2||x>X3+half2*.6?C.c:x<X3-half2*.45&&y<y0-2?C.a:C.b,C.k);let drop2=Math.
min(rim,8);for(let s of[-1,1])shape2((x,y)=>{let u=(x-X3)*s-half2+2,v=y-(y0-rim);return u>=-2&&v>=-1&&y<=y0&&u<=6&&v<=drop2&&u+Math.abs(v-drop2*.45)*(.9+open)<=5.5},(x,y)=>y>y0-rim+
drop2*.6?C.c:s<0?C.a:C.b,C.k);rim>4&&shape2((x,y)=>{let v=y-(y0-rim+deep4-1);return v>=0&&v<=rim*.62&&Math.abs(x-X3)<=(rim*.62-v)*1.1+.4},(x,y)=>dots2(x-X3,y-y0)?C.w:x<X3?C.a:C.b,C.
d)}),STRING=make(19,4,r=>{for(let[x,y,n]of[[0,2,8],[6,1,5],[9,0,4],[11,1,3],[8,2,10]])r(x,y,n,2,ROPE[2]),r(x,y,n,1,ROPE[1])}),PULL2=make(6,4,r=>{r(0,0,6,4,ROPE[2]),r(1,1,4,2,ROPE[1]),
r(1,1,3,1,ROPE[0])});var STEP4=8,CRAWL=500,WAY=100,FAR4=150,FALL=2600,STAYS=1500,HANGS2=500,FIRST3=5e3,THROW2=62,ON_BACK=23,SEEN=8e3,ITEM="snail post",TIERS3=Object.keys(RARITY),SHOW=[{rays:0,sparks:6,
ms:620},{rays:0,sparks:10,ms:700},{rays:24,sparks:14,ms:850},{rays:32,sparks:20,ms:1150},{rays:38,sparks:34,ms:1600}],LIGHT=["#ffffff","#8fe8a8","#86c5ff","#d3a4ff","#ffd34d"],back3=t=>1+
2.7*(t-1)**3+1.7*(t-1)**2,beams=(reach3,turn2,colour)=>{let n=2*reach3+1,px=Array(n*n).fill(null),arc3=Math.PI/6;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let dx=x-reach3,dy=y-reach3,
d=Math.hypot(dx,dy)/reach3,a=((Math.atan2(dy,dx)+turn2)%arc3+arc3)%arc3;d>1||a>arc3*.5||(d>.72?(x+y)%2||d>.88&&x%2:d>.5&&(x+2*y)%5===0)||(px[y*n+x]=d<.36?"#fff6dc":colour)}return{w:n,
h:n,px}},TURNS=[9,7,3,1,3,7].map(w=>({w,h:COIN.h,px:Array.from({length:w*COIN.h},(_,i)=>COIN.px[Math.floor(i/w)*COIN.w+Math.floor((i%w+.5)/w*COIN.w)])})),Lying=class{constructor(world,{
surface,x,look:look2={},pic:pic3,mid,press,carry:carry2,name,z=1}){Object.assign(this,{world,surface,x,look:look2,pic:pic3,mid,lift:0,side:0,sink:0,flip:!1,seen:"",moves:[]}),this.
y=null,this.low=null,this.stood=0,this.el=el(press?"button":"div",press?"pxm-parcel pxm-press":"pxm-parcel",world.layer),this.c=el("canvas","pxm-art",this.el),this.el.style.zIndex=
z,this.c.style.transformOrigin="50% 50%",press&&(this.el.ariaLabel=name,this.el.onclick=()=>{this.dragged||press()},carry2&&this.carried(carry2))}carried(carry2){let b=this.el,d=null;
b.classList.add("pxm-carry"),b.onpointerdown=e=>{e.button||(this.dragged=!1,d={x:e.clientX,y:e.clientY},b.setPointerCapture(e.pointerId))},b.onpointermove=e=>{if(!d)return;let x=e.
clientX-d.x,y=e.clientY-d.y;if(!d.go){if(Math.hypot(x,y)<=6||!this.ground||!carry2.can())return;Object.assign(d,{go:!0,ox:this.x,oy:this.y??this.ground.y}),this.dragged=!0,carry2.up()}
carry2.move(d.ox+x,d.oy+y)},b.onpointerup=b.onpointercancel=()=>{let q=d;d=null,q?.go&&(carry2.down(),setTimeout(()=>this.dragged=!1))}}get ground(){return this.world.surface(this.
surface)}over(ms,fn){return new Promise(ok2=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn,ok:ok2}),this.world.wake()})}step(t){let l=this.moves;this.moves=[];for(let m of l){
let k=Math.min(1,(t-m.t0)/m.ms);m.fn(k),k<1?this.moves.push(m):m.ok()}let s=this.ground,u=this.world.unit,key=JSON.stringify(this.look);key!==this.seen&&(this.seen=key,this.at=this.
pic(this.look),paint(this.c,this.at.w,this.at.h,this.at.px));let{w,h}=this.at,mid=this.flip?w-1-this.mid:this.mid,left=this.x-(mid+.5)*u,low=ease(this.sink)*h*u,y=this.y??s?.y??(t-
this.stood<HANGS2?this.low??void 0:void 0);s&&Object.assign(this,{low:s.y,stood:t}),this.el.style.visibility=y!==void 0&&this.sink<1?"":"hidden",y!==void 0&&(this.c.style.width=w*u+
"px",this.c.style.transform=this.flip?"scaleX(-1)":"",this.el.style.transform=`translate(${crisp(left)}px,${crisp(y-(h-1)*u-this.lift+low)}px)`,this.c.style.clipPath=cutAt({left,flip:this.
flip,wide:w*u,side:this.side,edge:this.side>0?s?.x1:s?.x0,low:low&&low+u}))}remove(){this.el.remove();for(let m of this.moves)m.ok();this.moves=[]}},SnailPost=class _SnailPost{constructor(world,box){
Object.assign(this,{world,box,snail:null,bundle:null,state:"",busy:!1,opens:null,blinks:0,round:1,had:0,waited:0,wish:0,held:!1,asked:!1,trial:null,way:-1,stays:0,folds:0,lay:0,opener:null,
off:null})}get on(){return!!this.box&&this.world.settings.snail}active(t){let w=this.world,since2=(t-w.touched)/1e3,{state}=w.state;return since2<this.box.runsOn||!["idle","waiting"].
includes(state)&&since2<PARCELS.working}count(t){let past=Math.min(2,(t-(this.last||t))/1e3);if(this.last=t,!this.active(t))return;this.state==="here"&&(this.waited+=past),this.had+=
past;let whole3=Math.floor(this.had);whole3<5||(this.had-=whole3,this.box.gather(whole3))}get all(){return[...this.here,...this.off?.here||[]]}get here(){return[this.snail,this.inside,
this.bundle,this.string].filter(Boolean)}get moving(){return this.acts||!!this.off?.acts}get acts(){return this.busy||this.held||!!this.opens||this.here.some(q=>q.moves.length)}clear(){
this.off?.clear(),this.off=null,this.empty()}empty(){for(let q of this.here)q.remove();Object.assign(this,{snail:null,inside:null,bundle:null,string:null,state:"",busy:!1,opens:null,
held:!1,asked:!1}),this.trial?.q.tryOn(null),this.trial=null,this.waited=this.wish=this.folds=this.lay=0,this.opener=null,this.way=-1,this.round++}slide(key,to){for(let q of this.all)
q.surface===key&&(q.x=to(q.x,0));for(let p of[this,this.off])p?.route?.key===key&&(p.route.to=to(p.route.to,0))}step(t){for(let q of this.all)q.step(t)}async run(fn){let r=this.round;
this.busy=!0,this._=p=>Promise.resolve(p).then(v=>this.round===r?v:NEVER),await this._(fn()),this.busy=!1}stop(){let q=this.snail;this.round++,this.busy=!1,q.moves=[],q.sink=0,q.look=
{...q.look,s:0,sway:0,sag:0}}wait(ms){return this._(new Promise(ok2=>setTimeout(ok2,this.world.still?0:ms)))}think(t){let w=this.world;if(this.trial&&this.tried(t),!this.on||w.empty){
this.all.length&&this.clear();return}if(this.off&&!this.off.snail&&(this.off=null),this.count(t),this.opens&&(this.opens.pet.dead||this.opens.pet.run!==this.opens.run))return this.
hurry();if(this.acts||!w.family.length||t-w.born<FIRST3)return;let due4=this.box.due();if(!this.here.length){due4?.ready&&!this.off&&this.enter();return}if(!(this.snail||this.bundle).
ground){if(!this.snail&&this.state==="here")return this.fall();this.lost||=t,t-this.lost>3e3&&this.empty();return}if(this.lost=0,this.state==="way")this.crawl(due4);else if(this.state===
"cloth")this.tidy(t);else if(this.state==="here"){if(this.asked)return this.asked=!1,this.open(!0);if(this.wish&&(t>this.wish||w.family.some(p=>p.pack.hands&&w.free(p,!0))))return this.
open(!0);due4?.ready?!w.calm()&&!this.box.hush()&&this.waited>PARCELS.alone?this.open():this.snail&&t>this.stays?this.leave():this.snail&&this.rest(t):this.run(()=>this.home())}}enter(){
let w=this.world,l=w.standing(w.pets[0]).filter(s2=>!s2.hang&&!s2.high&&s2.x1-s2.x0>190*w.unit),s=l.find(q2=>q2.key===w.pets[0].key)||l[0];if(!s)return;let u=w.unit,out2=w.exits(s,
1),from=out2?s.x1+26*u:s.x1-30*u,middle2=Math.max(s.x0+this.needs(),lerp(s.x0,s.x1,.52));this.route={key:s.key,to:Math.min(s.x1-40*u,Math.max(middle2,s.x1-WAY*u)),out:out2};let mine=()=>this.
off?.snail===q?this.off:this,q=new Lying(w,{surface:s.key,x:from,look:{load:"bundle",q:0,eyes:"open",cap:0},pic:snail,mid:SNAIL.x,press:()=>mine().take(),carry:{can:()=>mine().loose,
up:()=>mine().lift(),move:(x,y)=>mine().move(x,y),down:()=>mine().drop()},name:w.t("snailParcel"),z:3});this.snail=q,q.flip=!0,this.tucked=!1,this.state="way",this.edges(),!out2&&(this.
snail.sink=1,this.run(()=>this._(this.snail.over(900,k=>this.snail.sink=1-k))))}needs(){let u=this.world.unit;return(THROW2+STRING_END)*u+Math.max(...this.world.pets.map(p=>this.far(
p)+p.half))+4*u}far(p){let id=p.pack.hands&&p.pack.states.take?.[0];return id?(lend(p.pack,ITEM,PULL2,!0),Math.abs(wayOf(p.pack,id,0,ITEM,this.snail&&!this.bundle?this.snail.flip?1:
-1:-this.way)?.[0]||p.lays/p.cell)*p.cell):p.lays}edges(){let q=this.snail,s=q.ground,far3=SNAIL.w*this.world.unit;q.side=!s||!this.route.out?0:q.x+far3>s.x1?1:q.x-far3<s.x0?-1:0}crawl(due4){
let w=this.world,q=this.snail;if(!due4?.ready)return this.run(()=>this.home());if(this.asked)return this.run(()=>this.unload());if(q.x-this.route.to>4*w.unit)return this.run(()=>this.
steps(Math.min(4,Math.ceil((q.x-this.route.to)/(STEP4*w.unit)))));this.run(()=>this.unload())}rest(t){let q=this.snail;if(t<this.blinks||this.world.still||(this.blinks=t+2600+Math.
random()*3400,this.tucked))return;let look2=Math.random()<.4?one([-1,1]):0;q.look={...q.look,eyes:"shut"},q.over(130,k=>k===1&&this.snail===q&&(q.look={...q.look,eyes:"open",look:look2}))}async steps(n,pace2=1){
let q=this.snail,way=q.flip?-1:1;for(let i=0;i<n;i++){let from=q.x,u=this.world.unit;await this._(q.over(CRAWL/pace2,k=>{let long=Math.round((1-Math.cos((k<.5?k*2:2-k*2)*Math.PI))*
2);q.x=from+way*u*(k<.5?long:STEP4-long),q.look={...q.look,s:long/4,f:Math.floor(now()/80)%60,sway:k>.2&&k<.45?-1:k>.7&&k<.95?1:0},this.edges()}))}q.look={...q.look,s:0,sway:0}}async wakes(){
this.tucked=!1,await this.pose({cap:0,peek:1,eyes:"open"},420),await this.pose({look:1},260);for(let[k,ms]of[[.65,130],[.35,130],[.2,110],[0,60]])await this.pose({q:k,look:0,peek:0},
ms)}async turn(){let q=this.snail;for(let[k,ms]of[[.2,90],[.35,90]])await this.pose({q:k},ms);q.flip=!q.flip,await this.pose({q:.2},90),q.look={...q.look,q:0}}take(){let w=this.world;
if(w.touched=now(),!this.held){if(this.state==="here")return this.open(!0);this.state!=="way"||this.asked||(this.asked=!0,!(this.bundle||!this.box.due()?.ready||this.snail.y!==null)&&
(this.stop(),this.run(()=>this.unload())))}}get loose(){return!this.opens&&(this.state==="here"?!this.busy:!this.bundle)}lift(){let w=this.world,q=this.snail,b=this.bundle,y=q.y??q.
ground.y;if(this.stop(),Object.assign(this,{held:!0,tucked:!0}),Object.assign(q,{y,side:0}),q.el.classList.add("pxm-held"),q.el.style.zIndex=5,w.sounds.effect("hop",{x:q.x,loud:.4,
pitch:1.2}),b){this.state="way",this.wish=0;let from=b.x;b.el.style.pointerEvents="none",b.look={flat:0,sway:0,ears:0,string:0},b.over(150,k=>{b.x=lerp(from,q.x,k),b.lift=(b.ground.
y-q.y+ON_BACK*w.unit)*k,k===1&&this.pack()})}this.run(async()=>{for(let[k,ms]of[[.35,50],[.65,60]])await this.pose({q:k,eyes:"wide",look:0},ms);await this.pose({q:1,eyes:"open",cap:4},
500),await this.pose({cap:0,peek:1},0)})}pack(){this.bundle&&(this.bundle.remove(),this.bundle=null,this.snail.look={...this.snail.look,load:"bundle"})}move(x,y){let q=this.snail;this.
held&&(q.look={...q.look,sway:Math.abs(x-q.x)>2?Math.sign(q.x-x)*(q.flip?-1:1):0},Object.assign(q,{x,y}),this.world.wake())}under(x,y){let w=this.world,l=w.standing(w.pets[0]).filter(
s=>!s.hang&&s.x1-s.x0>60*w.unit),off=s=>Math.max(s.x0-x,x-s.x1,0);return l.filter(s=>!off(s)&&s.y>=y-3).sort((a,b)=>a.y-b.y)[0]||l.sort((a,b)=>off(a)-off(b)||Math.abs(a.y-y)-Math.abs(
b.y-y))[0]}drop(){let w=this.world,q=this.snail,u=w.unit;if(!this.held)return;w.touched=now(),this.stop(),this.pack(),this.held=!1,q.el.classList.remove("pxm-held"),q.el.style.zIndex=
this.state==="home"?0:3;let s=this.under(q.x,q.y);if(!s)return this.clear();q.surface=s.key;let from={x:q.x,y:q.y},x=clamp3(q.x,s.x0+24*u,Math.max(s.x0+24*u,s.x1-24*u)),high=Math.max(
0,s.y-q.y);this.route={key:s.key,to:x,out:w.exits(s,1)},this.run(async()=>{await this._(q.over(Math.max(80,Math.sqrt(2*high/FALL)*1e3),k=>{q.x=lerp(from.x,x,Math.min(1,k*1.5)),q.y=
lerp(from.y,q.ground?.y??s.y,high?k*k:k)})),q.y=null,w.sounds.effect(high>60?"bundle":"step",{x:q.x,loud:.5}),high>60&&this.dust(q.x,7);for(let[sag,ms]of[[3,60],[2,60],[-1,70],[0,60]])
await this.pose({sag,cap:0,peek:0,q:1},ms);await this.wakes(),this.state==="home"&&await this.home()})}pose(o,ms){return this.snail.look={...this.snail.look,...o},this.wait(ms)}async unload(){
let w=this.world,q=this.snail,u=w.unit,look2={flat:0,sway:0,ears:0,string:0},room2=way2=>way2<0?q.x-q.ground.x0:q.ground.x1-q.x;w.sounds.effect("snailbell",{x:q.x,loud:.6}),this.tucked&&
await this.wakes(),await this.pose({eyes:"glad"},this.asked?160:520),room2(q.flip?-1:1)<this.needs()&&room2(q.flip?1:-1)>room2(q.flip?-1:1)&&await this.turn();let way=this.way=q.flip?
-1:1,x=clamp3(q.x+way*THROW2*u,q.ground.x0+16*u,q.ground.x1-16*u);await this.room(x,way),await this.pose({eyes:"open",sag:1,sway:-1},110),await this.pose({sag:2,sway:-2,eyes:"shut"},
230),this.put(q.x-way*u,look2);let b=this.bundle;b.lift=ON_BACK*u,q.look={...q.look,load:"",sag:-1,sway:0,eyes:"open",look:1},w.sounds.effect("whoosh",{x:q.x,loud:.4,pitch:1.5});let from=b.
x;await this._(b.over(500,k=>{b.x=lerp(from,x,k),b.lift=u*(lerp(ON_BACK,0,k*k)+42*hill(k)*(1-k*.3)),b.look={...look2,sway:(k<.6?-2:1)*-way,flat:k>.15&&k<.85?-2:0,ears:k>.55?-2:1},k>
.25&&q.look.sag&&(q.look={...q.look,sag:0})})),w.sounds.effect("bundle",{x,loud:.8}),this.dust(x,9);for(let[flat2,ears,ms]of[[5,0,60],[4,3,60],[1,4,50],[-2,1,70],[-1,-2,60],[1,-1,60],
[0,0,60]])b.look={...look2,flat:flat2,ears,string:flat2<5?way:0},await this.wait(ms);b.look={...look2,string:way},this.state="here",this.asked||await this.pose({eyes:"glad"},700),this.
stays=now()+STAYS,q.look={...q.look,eyes:"open",look:1};let p=w.family.filter(r=>w.free(r)&&r.key===q.surface).sort((a,c)=>Math.abs(a.x-x)-Math.abs(c.x-x))[0];p&&!p.busy&&!this.asked&&
p.say(w.t("snailHere"),null,2600)}leave(){let off=new _SnailPost(this.world,null),{snail:snail2,route,tucked}=this;Object.assign(off,{snail:snail2,route:{...route},tucked}),this.snail=
null,this.off=off,off.run(()=>off.home())}fall(){let w=this.world,b=this.bundle,u=w.unit,y=b.low??0,s=this.under(b.x,y);if(!s)return;let from=b.x,x=clamp3(b.x,s.x0+16*u,Math.max(s.
x0+16*u,s.x1-16*u)),high=Math.max(0,s.y-y);b.surface=s.key,b.y=y,this.run(async()=>{await this._(b.over(Math.max(80,Math.sqrt(2*high/FALL)*1e3),k=>{b.x=lerp(from,x,Math.min(1,k*1.5)),
b.y=lerp(y,b.ground?.y??s.y,high?k*k:k)})),b.y=null,w.sounds.effect("bundle",{x,loud:.6}),this.dust(x,7);let{look:look2}=b;for(let[flat2,ms]of[[4,60],[1,50],[-2,70],[0,0]])b.look={
...look2,flat:flat2},await this.wait(ms)})}async room(x,way){let w=this.world,l=w.family.filter(p=>p.key===this.snail.surface&&w.free(p,!0)&&Math.abs(p.x-x)<p.half+34*w.unit);if(!l.
length||w.still)return;let gone=l.map((p,i)=>new Promise(ok2=>p.go(async()=>{let[a,b]=p.range();await p.walk(clamp3(x+way*(p.half+(42+24*i)*w.unit),a,b)),p.dir=-way,ok2(),p.loop(p.
pick("quiet")),await p.wait(2600)},"moment")));await Promise.race([this._(Promise.all(gone)),this.wait(2500)])}put(x,look2){let w=this.world,o={surface:this.snail.surface,x,look:look2,
pic:bundle,mid:BUNDLE.x};this.bundle=new Lying(w,{...o,press:()=>{w.touched=now(),this.open(!0)},name:w.t("snailParcel"),z:3})}dust(x,n=8){let s=(this.bundle||this.snail).ground,w=this.
world,u=w.unit;if(!(!s||w.still))for(let i=0;i<n;i++){let e=el("div","pxm-extra",w.layer),d=i%2?1:-1,far3=(12+Math.random()*12)*u,at4=(a,y)=>`translate(${crisp(x+d*a)}px,${crisp(s.
y-y)}px)`;e.style.cssText=`width:${2*u}px;height:${2*u}px;background:${i%3?"#e9edf5":"#b9c2d4"}`,e.animate([{transform:at4(8*u,2*u),opacity:1},{transform:at4(far3*.8,(4+Math.random()*
4)*u),opacity:1},{transform:at4(far3,3*u),opacity:0}],{duration:380+Math.random()*200,easing:"ease-out"}).onfinish=()=>e.remove()}}open(asked=!1){let w=this.world,b=this.bundle;if(this.
state!=="here"||this.busy&&!this.opens)return;if(this.opens)return this.hurry();let near6=(p2,q)=>Math.abs(p2.x-b.x)-Math.abs(q.x-b.x),{x0=b.x,x1=b.x}=b.ground||{},room2=(this.way<
0?b.x-x0:x1-b.x)-STRING_END*w.unit,able=w.family.filter(p2=>p2.pack.hands&&p2.pack.states.take&&!p2.gone&&room2>this.far(p2)+p2.half-4&&w.reach(p2).some(s=>s.key===b.surface)),l=able.
filter(p2=>w.free(p2,!0)).sort(near6);if(!l.length&&able.length&&!w.still&&!this.wish){if(!asked)return;this.wish=now()+5e3,b.over(420,k=>b.look={...b.look,sway:k<1?Math.round(2*Math.
sin(k*4*Math.PI)):0});return}this.wish=0;let p=null,loot=this.box.open(pack3=>(p=l.find(q=>q.pack===pack3)||l.find(q=>q.key===b.surface)||l[0],p||w.family.find(q=>q.pack===pack3)||
w.family[0]));if(this.opener=p,this.opens={loot,pet:loot.pet,run:0,given:!1},!p||w.still)return this.hurry();p.go(async()=>{if(!await this.meet(p))return this.hurry();let s=p.scene=
new Scene(p);await s._(this.unpack(s,loot));let rank=loot.find?TIERS3.indexOf(rarityOf(loot.find.thing)):-1;s.close(),p.scene===s&&(p.scene=null),this.opens=null,this.run(()=>this.
home()),await p.act(rank>0?"party":"thanks")},"secret"),p.asked=asked,this.opens.run=p.run}async meet(p){let b=this.bundle,{way}=this,x=b.x+way*STRING_END*this.world.unit;return p.
approach({surface:b.surface,x,live:!0},this.far(p),way)}async unpack(s,loot){let w=this.world,p=s.pet,b=this.bundle,q=this.snail,{u}=s,{find:find2}=loot,rank=find2?TIERS3.indexOf(rarityOf(
find2.thing)):-1,glow=rank>1?LIGHT[rank]:"",way=Math.sign(p.x-b.x),base=s.ground.y+u,take2=p.pack.states.take[0],tie=o=>b.look={flat:0,sway:0,ears:0,string:0,...o},eyes=o=>q&&(q.look=
{...q.look,load:"",...o});eyes({eyes:"open",look:1}),p.hush(),p.dir=-way;let held2=!0,grip=()=>{let{id,f}=p.player,n=p.pack.total(id),at5=wayOf(p.pack,id,id===take2?clamp3(f,0,n-1):
f%n,ITEM,p.dir);return at5&&[p.x+(p.mirrored?-1:1)*at5[0]*p.cell,p.y-(at5[1]+1)*p.cell]};s.line("#f2b84a",u,()=>{if(!held2)return null;let g=grip(),up2=g&&base-g[1]>5*u;return up2&&
b.look.string&&tie({...b.look,string:0}),up2?[b.x+(b.look.sway+way*4)*u,base-(13-b.look.flat)*u,...g]:[0,-90,1,-90]},null,"#8a4a1c"),await s.play(take2,{item:ITEM,skip:!0,rate:1.6}),
s.set(p.pack.moves.carry.id,{item:ITEM,had:!0,steady:!0,rate:.7});let from=p.x,pull=async(ms,far3,trembles)=>{w.sounds.effect("strain",{x:b.x,loud:.5,pitch:1+far3/30,asked:p.asked}),
await s.carry(ms,k=>{let e=ease(Math.min(1,k*1.5));p.x=from+way*far3*u*e;let shiver=trembles&&k>.45?Math.floor(k*ms/45)%2?1:-1:0;tie({sway:way*Math.round(3*e)+shiver,flat:-Math.round(
3*e),light:glow&&k>.3?glow:""})})},slip=async()=>{w.sounds.effect("boing",{x:b.x,loud:.4,pitch:1.4});let at5=p.x;s.carry(200,k=>p.x=lerp(at5,from,ease(k)));for(let[sway,flat2,ms]of[
[-3,2,60],[2,-1,60],[-2,1,60],[1,0,60],[0,0,60]])tie({sway:sway*way,flat:flat2,light:glow}),await s.wait(ms)},watch2=rank>1?this.audience(p,b.x):[];if(rank>1){eyes({eyes:"wide"});let off=this.
shine(s,b.x,base-12*u,glow,rank);if(await pull(420,4),await slip(),rank>3){w.sounds.effect("drumroll",{x:b.x,loud:.7,asked:p.asked});for(let high of[4,7])await s.carry(210,k=>{b.lift=
high*u*hill(k),tie({flat:k>.1&&k<.9?-2:0,ears:k>.5?-2:2,light:glow})}),w.sounds.effect("bundle",{x:b.x,loud:.5}),tie({flat:4,ears:2,light:glow}),await s.wait(80);await pull(620,7,!0),
await s.wait(170)}else await pull(rank>2?520:380,6,rank>2);off()}else await pull(360,5);held2=!1,w.sounds.effect("unknot",{x:b.x,loud:.8,asked:p.asked});let tip=grip()||[p.x,p.y-12*
u];this.string=new Lying(w,{surface:b.surface,x:tip[0],pic:()=>STRING,mid:STRING.w>>1,z:1});let{string}=this,up=base-tip[1];string.over(420,k=>{string.x=lerp(tip[0],b.x+way*34*u,k),
string.lift=lerp(up,0,k*k)+10*u*hill(k)}),s.set(p.has("happy")?"happy":p.idle());let at4=p.x;s.carry(300,k=>p.x=lerp(at4,from,k)+way*4*u*hill(k)),tie({flat:5,ears:4,light:glow}),s.
burst(b.x,base-16*u,["#8fe9da","#46bfb4","#fff6dc"],6+3*Math.max(0,rank),(22+6*Math.max(0,rank))*u,2*u),await s.wait(70),this.inside=new Lying(w,{surface:b.surface,x:b.x,look:{open:0,
inside:!0},pic:bundle,mid:BUNDLE.x,z:3}),b.el.before(this.inside.el);let wide2=open=>{this.inside.look={open,inside:!0},b.look={open}};for(let[open,ms]of[[0,60],[.22,50],[.5,50],[.62,
70],[.5,60],[.55,90]])wide2(open),await s.wait(ms);let lip=open=>base-lerp(13,3,open)*u+u,pops=async(pic3,pitch)=>{let h=pic3.h*u,c=s.prop(pic3,b.x,lip(.55));return this.inside.el.
after(c.el),c.el.style.zIndex=3,c.at(b.x,lip(.55),h),wide2(.62),w.sounds.effect("hop",{x:b.x,loud:.45,pitch,asked:p.asked}),await s.carry(130,k=>c.at(b.x,lip(.55),h*(1-ease(k)))),wide2(
.5),c.el.style.zIndex=5,c},flying2=[];for(let i=0;i<loot.snacks.length;i++){let c=await pops(p.pack.thing(loot.snacks[i].id),1.1+i*.16);flying2.push(this.keep(s,c,p,lip(.55))),await s.
wait(110)}for(let i=0;i<loot.coins;i++){let c=await pops(COIN,1.5+i*.12);flying2.push(this.toss(s,c,i,way,lip(.55),base)),await s.wait(120)}if(find2&&s.set(p.pick("quiet")),find2)await this.
reveal(s,find2,rank,{base,wide:wide2,lip,watch:watch2,eyes});else{w.sounds.effect("unfold",{x:b.x,loud:.5});for(let[open,ms]of[[.75,60],[1,70],[.88,60],[1,60]])wide2(open),await s.
wait(ms);eyes({eyes:"glad"})}await s.all(flying2),loot.coins&&await s.wait(250)}keep(s,c,p,y,x=this.bundle.x,flip=!1){let{u}=s;return s.carry(480,k=>{let e=ease(k),high=p.y-p.pack.
body.h*p.cell*.3;c.at(lerp(x,p.x,e),lerp(y,high,e)-26*u*hill(k)),flip&&(c.el.style.transform+=" scaleX(-1)"),k>.62&&(c.el.style.zIndex=0)}).then(()=>c.away(0))}async toss(s,c,i,way,y,base){
let w=this.world,{u}=s,x=this.bundle.x,to=x-way*(26+i*9)*u,n=-1;await s.carry(560,k=>{let f=Math.floor(k*14)%TURNS.length;if(f!==n){let pic3=TURNS[n=f];paint(c.el,COIN.w,COIN.h,Array.
from({length:COIN.w*COIN.h},(_,j)=>{let a=j%COIN.w-(COIN.w-pic3.w>>1);return a>=0&&a<pic3.w?pic3.px[Math.floor(j/COIN.w)*pic3.w+a]:null}))}c.at(lerp(x,to,k),lerp(y,base,k*k)-40*u*hill(
k))}),c.away(0);let t=w.things.coin(s.pet,to,{on:this.bundle.surface,alt:1});w.things.kick(t,0,150),setTimeout(()=>w.things.pick(t,s.pet.asked),520+i*130)}audience(p,x){let l=this.
world.pets.filter(q=>q!==p&&this.world.free(q)&&!q.roof&&!q.asleep);for(let q of l)q.go(async()=>{q.dir=Math.sign(x-q.x)||q.dir,q.loop(q.pick("quiet")),await q.wait(9e3)},"moment");
return l}shine(s,x,y,colour,rank){let on2=!0,n=0;return(async()=>{for(;on2;)this.spark(s,x,y,one([colour,"#fff6dc","#ffffff"]),14),await s.wait(Math.max(45,150-12*++n-10*rank))})(),
()=>on2=!1}spark(s,x,y,color,far3){let{u}=s,a=Math.random()*Math.PI,v=far3*(.6+Math.random()*.8)*u;s.bit(x,y,{color,size:one([u,2*u]),to:[[Math.cos(a)*v,-Math.sin(a)*v-4*u],[Math.cos(
a)*v*1.3,-Math.sin(a)*v-2*u,0]],ms:420+Math.random()*380,easing:"ease-out"})}async reveal(s,find2,rank,{base,wide:wide2,lip,watch:watch2,eyes}){let w=this.world,p=s.pet,{u}=s,{x}=this.
bundle,colour=LIGHT[rank],pic3=findOf(find2.pack,find2.kind,find2.thing),h=pic3.h*u,show2=SHOW[rank],up=Math.round(Math.max(12,pic3.h*.55)),c=s.prop(pic3,x,lip(.55));this.inside.el.
after(c.el),c.el.style.zIndex=3,c.at(x,lip(.55),h),await s.wait(rank>2?200:90),show2.rays&&this.rays(s,x,up,show2.rays,colour,show2.ms+500),w.sounds.effect(`find${rank+1}`,{x,loud:.65+
rank*.05,asked:p.asked});let flat2=!1;await s.carry(rank>2?520:400,k=>{let e=back3(k),open=lerp(.55,1,clamp3(k*1.4-.2,0,1));wide2(open),c.at(x,lip(open)-(5+rank)*u*hill(k),h*Math.max(
0,1-Math.min(1,e*1.05))),k>.55&&!flat2&&(flat2=!0,w.sounds.effect("unfold",{x,loud:.45}),c.el.style.zIndex=5)}),wide2(1),c.at(x,lip(1));for(let i=0;i<show2.sparks;i++)s.wait(i*(show2.
ms/show2.sparks)*.7).then(()=>this.spark(s,x+(Math.random()-.5)*pic3.w*u,base-Math.random()*h,one([colour,"#fff6dc","#ffffff"]),12+4*rank));if(rank>2){w.sounds.effect("pop",{x,asked:p.
asked});for(let i=0;i<(rank>3?46:24);i++){let from=base-h*.6,far3=(Math.random()-.5)*(rank>3?190:130)*u,high=(30+Math.random()*(rank>3?70:40))*u,low=base-from-1.25*u;s.bit(x,from,{
color:one([colour,"#ffd34d","#ff5f6d","#5fd38a","#6ea0ff","#ffffff"]),size:2.5*u,to:[[far3*.45,-high*.85],[far3*.65,-high],[far3*.82,-high*.7],[far3,low],[far3,low,0]],ms:1100+Math.
random()*700})}}s.bit(x,base-Math.max(h+15*u,(up+show2.rays*.9)*u),{text:w.line(find2.thing.name),color:rank>3?"#ffffff":colour,size:Math.max(15,9*u),to:[[0,-9*u],[0,-11*u],[0,-12*
u,0]],ms:show2.ms+900,easing:"ease-out"}),eyes({eyes:rank>2?"wide":"glad"});for(let q of watch2)q.go(()=>q.act(rank>2?"party":"thanks"),"moment");await s.wait(show2.ms),await this.
give(s,c,pic3,find2,lip(1)),eyes({eyes:"glad"})}rays(s,x,up,reach3,colour,ms){if(s.still)return;let n=2*reach3+1,h=reach3+up,blank=()=>Array(n*h).fill(null),c=s.prop({w:n,h,px:blank()},
x,s.ground.y+s.u);c.el.style.zIndex=0;let last="";s.carry(ms,k=>{let r=Math.round(reach3*Math.min(1,back3(Math.min(1,k*5)),(1-k)*6)),turn2=Math.floor(k*ms/90),key=`${r} ${turn2}`;if(key===
last||r<4)return;last=key;let p=beams(r,turn2*.05,colour),px=blank(),off=reach3-r;p.px.forEach((ink3,i)=>{let y=off+Math.floor(i/p.w);ink3&&y<h&&(px[y*n+off+i%p.w]=ink3)}),paint(c.
el,n,h,px)}).then(()=>c.away(0))}place(q,pic3){let[x,y]=pic3.at||[0,q.pack.body.h*(pic3.how==="colours"?1.15:.8)];return[q.x+(q.mirrored?-1:1)*x*q.cell,q.y-(y-1)*q.cell]}async give(s,c,pic3,find2,y){
let w=this.world,{u}=s,{x}=this.bundle,q=w.family.find(p=>p.pack===find2.pack)||s.pet,look2=!q.gone&&!q.roof&&this.box.look(find2),on2=()=>{this.opens.given=!0,this.tries(q,find2,look2)};
if(!look2)return this.opens.given=!0,this.keep(s,c,q,y);let to=()=>this.place(q,pic3),flip=q.mirrored;w.sounds.effect("hop",{x,loud:.45,pitch:.9,asked:s.pet.asked}),await s.carry(pic3.
how==="worn"?480:560,k=>{let[a2,b2]=to();c.at(lerp(x,a2,ease(k)),lerp(y,b2,ease(k))-30*u*hill(k)),flip&&k>.5&&(c.el.style.transform+=" scaleX(-1)")});let[a,b]=to();if(pic3.how==="c\
olours"){let ink3=find2.thing.swatch;await s.carry(220,k=>c.at(a,b,0,Math.PI*.8*ease(k))),w.sounds.effect("splash",{x:a,loud:.6});for(let i=0;i<22;i++){let d=(Math.random()-.5)*q.half*
1.6;s.bit(a+d*.4,b,{color:ink3,size:one([2,3])*u,delay:i*14,to:[[d,q.pack.body.h*q.cell*.6],[d*1.1,b===void 0?0:q.y-b,1],[d*1.1,q.y-b,0]],ms:480,easing:"ease-in"})}await s.wait(230),
on2(),s.carry(260,k=>c.at(a,b,0,Math.PI*.8*(1-ease(k)))).then(()=>(c.el.style.zIndex=0,s.carry(300,k=>c.at(a,lerp(b,q.y-q.pack.body.h*q.cell*.3,k*k))).then(()=>c.away(0))));return}
w.sounds.effect("dressed",{x:a,loud:.6}),pic3.how==="costume"&&s.burst(a,q.y-q.pack.body.h*q.cell*.5,["#ffffff","#e9edf5",LIGHT[TIERS3.indexOf(rarityOf(find2.thing))]],26,34*u,3*u),
on2(),c.away(0),q.wobble(.1)}hurry(){let{loot,pet,run:run2,given:given2}=this.opens,w=this.world,{find:find2}=loot;if(this.opens=null,find2&&!given2){let q=w.family.find(p=>p.pack===
find2.pack),look2=q&&!q.gone&&this.box.look(find2);look2&&this.tries(q,find2,look2)}pet?.run===run2&&run2&&!pet.dead&&pet.go(()=>pet.act(find2?"party":"thanks"),"moment");let l=[find2&&
find2.thing.name,loot.coins&&w.t("coins",{n:loot.coins}),...loot.snacks.map(f=>f.name)].filter(Boolean);if(pet&&!pet.dead&&w.news(pet,w.t("snailBrought",{what:l.map(x=>w.line(x)).join(
", ")}),"looks"),!!this.bundle){if(this.bundle.look={open:1},w.sounds.effect("unfold",{x:this.bundle.x,loud:.5}),this.inside?this.inside.look={open:1,inside:!0}:(this.inside=new Lying(
w,{surface:this.bundle.surface,x:this.bundle.x,look:{open:1,inside:!0},pic:bundle,mid:BUNDLE.x,z:3}),this.bundle.el.before(this.inside.el)),!this.string){let{surface,x}=this.bundle;
this.string=new Lying(w,{surface,x:x+this.way*34*w.unit,pic:()=>STRING,mid:STRING.w>>1})}this.run(()=>this.home())}}tries(q,find2,look2){q.tryOn(look2),this.trial={q,find:find2,until:now()+
SEEN}}tried(t){let{q,find:find2,until:until3}=this.trial,w=this.world;if(q.dead||!q.tries)return this.trial=null;if(!(t<until3||!w.free(q,!0)&&t<until3+4*SEEN)){if(this.trial=null,
!w.free(q,!0)||w.still)return q.tryOn(null),this.kept(q,find2);q.go(async()=>{let s=q.scene=new Scene(q);await s._(this.change(s,q,find2)),s.close(),q.scene===s&&(q.scene=null),this.
kept(q,find2),await q.act("thanks")},"moment")}}kept(q,find2){let w=this.world;w.news(q,w.t("snailKept",{what:w.line(find2.thing.name)}),"looks","",()=>this.box.wear(find2))}async change(s,q,find2){
let w=this.world,{u}=s,pic3=findOf(find2.pack,find2.kind,find2.thing),[x,y]=this.place(q,pic3),mid=q.y-q.pack.body.h*q.cell*.5;if(pic3.how==="colours"){q.wobble(.2),w.sounds.effect(
"splash",{x,loud:.5,pitch:1.2});for(let i=0;i<26;i++){let d=i%2?1:-1,far3=q.half+(6+Math.random()*22)*u;s.bit(q.x+d*q.half*.7,mid-Math.random()*q.half*.6,{color:find2.thing.swatch,
size:one([2,3])*u,delay:i*9,to:[[d*far3*.5,-10*u],[d*far3*.8,q.y-mid],[d*far3*.8,q.y-mid,0]],ms:460,easing:"ease-in"})}return q.tryOn(null),s.wait(540)}let c=s.prop(pic3,x,y);c.at(
x,y),pic3.how==="costume"&&s.burst(q.x,mid,["#ffffff","#e9edf5","#cfd6e6"],22,30*u,3*u),w.sounds.effect("dressed",{x,loud:.45,pitch:.85}),q.tryOn(null),await this.keep(s,c,q,y,x,pic3.
how==="worn"&&q.mirrored)}async home(){let w=this.world,q=this.snail,b=this.bundle,u=w.unit;if(this.asked=!1,!q){this.state="cloth";return}if(this.state="home",q.el.style.zIndex=0,
q.el.ariaLabel=w.t("snail"),this.tucked&&await this.wakes(),b){let way=q.flip?-1:1;b.lift=0,b.el.style.pointerEvents="none",await this.wait(350),q.look={...q.look,eyes:"open",look:1},
await this.steps(1,1.8),await this.wrap(),q.look={...q.look,sag:1};let from=b.x;w.sounds.effect("hop",{x:b.x,loud:.4}),await this._(b.over(500,k=>{b.x=lerp(from,q.x-way*u,k),b.lift=
u*((ON_BACK+1)*k+40*hill(k))})),b.remove(),this.bundle=null,q.look={...q.look,load:"cloth",sag:2,eyes:"shut"},await this.wait(110),await this.pose({sag:0,eyes:"glad"},650)}else q.look=
{...q.look,load:""};q.look={...q.look,eyes:"open",look:0};let s=q.ground;if(!s)return this.empty();let side2=w.exits(s,1)||!w.exits(s,-1)?1:-1;side2>0===q.flip&&await this.turn(),this.
route.out=w.exits(s,side2);let gone=()=>side2>0?q.x>(q.ground?.x1??-1)+34*u*(this.route.out?1:-1):q.x<(q.ground?.x0??1e9)-34*u*(this.route.out?1:-1);for((side2>0?s.x1-q.x:q.x-s.x0)>
FAR4*u&&await this.slideOff(side2);!gone();)await this.steps(1,1.3);this.route.out||await this._(q.over(700,k=>q.sink=k)),this.empty()}async wrap(){let w=this.world,b=this.bundle,u=w.
unit;this.inside?.remove(),this.inside=null;for(let folds of[1,2])w.sounds.effect("page",{x:b.x,loud:.35,pitch:.9+folds*.15}),b.look={folds},await this.wait(150);let{string}=this;if(string){
let from=string.x;await this._(string.over(240,k=>(string.x=lerp(from,b.x,k),string.lift=14*u*hill(k)+5*u*k))),string.remove(),this.string=null}b.look={folds:3},await this.wait(140)}tidy(t){
let w=this.world,b=this.bundle,l=w.family.filter(p2=>w.free(p2)&&(!p2.busy||p2.busy==="act")&&w.reach(p2).some(s=>s.key===b.surface)),near6=l.sort((a,c)=>(a.key!==b.surface)-(c.key!==
b.surface)||Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(b.el.style.pointerEvents="none",w.still)return this.empty();if(this.lay||=t,this.opener&&!l.includes(this.opener)&&!this.opener.
dead&&t-this.lay<6e3)return;let p=l.includes(this.opener)?this.opener:near6;!p||this.folds>t||(this.folds=t+12e3,p.go(async()=>{!await p.approach({surface:b.surface,x:b.x,live:!0},
p.half+28*w.unit,Math.sign(p.x-b.x))||this.bundle!==b||(p.loop(p.pick("quiet")),this.run(()=>this.fold(p)),await p.wait(1300),this.folds=0)},"moment"))}async fold(p){let w=this.world,
b=this.bundle,u=w.unit;await this.wrap();let{x,y}={x:b.x,y:b.ground?.y??p.y};w.sounds.effect("hop",{x,loud:.4}),await this._(b.over(480,k=>{let e=ease(k);b.x=lerp(x,p.x,e),b.lift=lerp(
0,y-p.y+p.pack.body.h*p.cell*.3,e)+26*u*hill(k),k>.62&&(b.el.style.zIndex=0)})),this.empty()}async slideOff(side2){let q=this.snail,u=this.world.unit,{x}=q,end=()=>(side2>0?q.ground?.
x1??x:q.ground?.x0??x)+side2*36*u*(this.route.out?1:-1);for(let[k,ms]of[[.35,70],[.65,80],[1,160]])await this.pose({q:k},ms);this.world.sounds.effect("whoosh",{x,loud:.4,pitch:.8}),
await this._(q.over(clamp3(Math.abs(end()-x)/u*5,900,2600),k=>{q.x=lerp(x,end(),k*k),this.edges()}))}};var INK14="#1d1420";var plot=(w,h,fn)=>({w,h,px:Array.from({length:w*h},(_,i)=>fn(i%w,Math.floor(i/w))||null)}),rows2=(l,ink3)=>plot(l[0].length,l.length,(x,y)=>ink3[l[y][x]]),wavy=(t,k)=>Math.round(1.5*
Math.sin(t*.6+k)+.8*Math.sin(t*1.4+k*2)),torn=(t,k)=>Math.max(0,wavy(t,k)-1),paper2=(x,y)=>x>=torn(y,7)&&x<46-torn(y,9)&&y>=torn(x,3)&&y<27-torn(x,6),partOf2=(x,y)=>x<15+wavy(y,1)?
y<13+wavy(x,2)?0:1:x<30+wavy(y,4)?2:y<14+wavy(x,5)?3:4,near4=(x,y,a,b,rx,ry=rx)=>((x-a)/rx)**2+((y-b)/ry)**2<1,slope=(x,y,a,b,high,steep=1)=>y>=b&&y<b+high&&Math.abs(x-a)<=(y-b)*steep+
.6,coast=(x,y,k=0)=>Math.hypot((x-23)/20,(y-13.5)/10.5)+.07*Math.sin(x*.9+k)+.05*Math.sin(y*1.3+k),ISLANDS={map:{trail:[[8,13],[7,16],[9,19],[13,20],[17,18],[20,16],[24,13],[28,10],
[33,9],[37,12],[38,15]],cross:[36,19],colours:["#ecd6a0","#cfcb86","#8a6a42","#a5cfc9"],has(x,y){if(slope(x,y,9,4,8,.7))return y<6?"#ff8a3c":x<9?"#8f7f8a":"#5e5068";if(near4(x,y,23,
13,4,2))return"#79b9dc";if(near4(x,y,11,21,3,1.6))return"#8ed2cd";if(x>35&&x<38&&y>3&&y<9)return y%2?"#dc5240":"#fff6e4";for(let[a,b]of[[31,18],[32,21],[41,17],[17,8],[28,17]])if(near4(
x,y,a,b,1.9))return x<a?"#7fb05a":"#3f7a50"}},ice:{trail:[[7,12],[8,15],[10,18],[14,20],[18,19],[21,16],[23,13],[27,14],[30,17],[34,16],[36,13]],cross:[39,17],colours:["#edf5fb","#\
cfe2f0","#5f93ba","#3f76a4"],has(x,y){for(let[a,b]of[[10,5],[14,7],[34,5]])if(slope(x,y,a,b,11-b))return y<b+2?"#ffffff":x<a?"#b9cbe0":"#7d95b8";if(near4(x,y,22,8,4.4,1.9))return"#\
8fc9e6";if(near4(x,y,14,16,2.6,2)&&y<17)return y===16&&x===14?"#3f6f9c":"#d3e8f6";if(x>27&&x<32&&y>8&&y<12)return x===28||y===9?"#ffffff":"#7fbfe2";for(let[a,b]of[[7,20],[18,12],[40,
9],[30,20]])if(slope(x,y,a,b,3,.6))return x<a?"#4f9a86":"#2f6a63"}},sand:{trail:[[9,8],[7,11],[7,14],[9,17],[13,18],[18,18],[22,17],[26,14],[27,10],[31,8],[36,9],[38,12]],cross:[38,
17],colours:["#eec67c","#dba655","#9a5f36","#6fc0bd"],has(x,y){if(y>2&&y<24&&Math.abs(x-17-Math.round(1.6*Math.sin(y*.4)))<2)return x%2?"#8fd6cc":"#6fbfae";for(let[a,b]of[[30,4],[35,
6],[26,7]])if(slope(x,y,a,b,5))return x<a?"#ffe7a8":"#b9813f";if(x>6&&x<13&&y>3&&y<8&&(x!==9||y>5))return x%3===1?"#e08a5e":"#b5553a";if(near4(x,y,23,13,2.8,1.5))return"#4fa9d8";if(near4(
x,y,20,12,1.4)||near4(x,y,26,12,1.4))return"#4f9a50"}},deep:{trail:[[9,18],[11,15],[12,11],[14,8],[18,9],[21,13],[24,17],[28,17],[30,13],[32,9],[37,9],[38,13]],cross:[37,18],colours:[
"#cfd6a4","#9cc3a2","#4c6b5e","#1f5f94"],has(x,y){if(y>3&&y<9&&x>6&&x<13)return y===4||y===8||x%2?"#e6f0f2":"#6f9ab4";if(near4(x,y,29,5,2.6,2.2)||y===7&&x>25&&x<33&&x%2)return y===
5&&(x===28||x===30)?"#3a1f2e":"#f0785e";for(let[a,b]of[[6,12],[8,14]])if(slope(x,y,a,b,18-b,.5))return x<a?"#8a7a96":"#574b68";for(let[a,b]of[[20,6],[36,6],[41,12],[16,17]])if(Math.
abs(y-b)<3&&x===a+(y&1))return"#2f8a5a";if(near4(x,y,24,14,1.8)||near4(x,y,27,20,1.6))return(x+y)%2?"#e0609a":"#b4487e"}},sky:{trail:[[8,13],[7,16],[10,18],[14,17],[18,14],[21,11],
[25,8],[28,11],[29,15],[32,18]],cross:[37,17],colours:["#f4edfc","#dccff2","#f7a8b8","#8a78c8"],is:(x,y)=>[[10,9,7.5,5],[13,17,9.5,5],[25,9,6,5.5],[36,9,7,5],[32,18,9,4.6],[21,14,7,
4]].some(l=>near4(x,y,...l)),has(x,y){if(near4(x,y,7,4,2)&&!near4(x,y,8,3.4,1.7))return"#ffe08a";let d=Math.hypot(x-20,y-15);if(y<13&&d>5&&d<9)return["#e2495b","#ffc93f","#6cc06a",
"#5aa9e6"][Math.floor(8.99-d)];if(y>5&&y<10&&x>7&&x<13)return x%2||y>7?"#fff6fb":null;if(y>3&&y<6&&(x===8||x===10||x===12))return"#e2495b";if(near4(x,y,38,7,1.9,2.2))return x<38?"#\
5aa9e6":"#3a78b8";if(x===38&&y>8&&y<12)return y<11?"#6b4a3a":"#a8653a"}}};function land(x,y,{trail,cross,colours,has:has13,is:is2}){let[a,b]=cross;if(Math.abs(Math.abs(x-a)-Math.abs(
y-b))<1&&Math.abs(y-b)<3)return"#d8432f";if(trail.some(([u,v])=>(u===x||u+1===x)&&v===y))return"#c3392c";let there=has13(x,y);if(there)return there;if(Math.min(x,y,45-x,26-y)<3)return"\
#e2c48a";let far3=is2?is2(x,y)?0:AROUND.some(([p,q])=>is2(x+p,y+q))?1:2:coast(x,y);return far3>1.03?colours[3]:far3>.95?colours[2]:(x*7+y*13)%23?colours[0]:colours[1]}var AROUND=[[
1,0],[-1,0],[0,1],[0,-1]];function some(list2,island){let seen3=(x,y)=>x>=0&&y>=0&&x<46&&y<27&&paper2(x,y)&&list2.includes(partOf2(x,y)),[a,b,c,d]=[46,0,27,0];for(let y=0;y<27;y++)
for(let x=0;x<46;x++)seen3(x,y)&&([a,b,c,d]=[Math.min(a,x),Math.max(b,x),Math.min(c,y),Math.max(d,y)]);return{...plot(b-a+3,d-c+3,(i,j)=>{let[x,y]=[a-1+i,c-1+j];return seen3(x,y)?[
[1,0],[0,1]].some(([p,q])=>seen3(x+p,y+q)&&partOf2(x+p,y+q)!==partOf2(x,y))?"#b98f58":land(x,y,island):AROUND.some(([p,q])=>seen3(x+p,y+q))&&INK14}),at:[a+(b-a+1)/2-46/2,26-d]}}var drawn4={},
chart=id=>drawn4[id]||={pieces:Array.from({length:5},(_,i)=>some([i],ISLANDS[id])),all:some([0,1,2,3,4],ISLANDS[id])},back4=(w,h,creases)=>plot(w,h,(x,y)=>!x||!y||x===w-1||y===h-1?
INK14:creases.some(([p,q])=>p===x||q===y)?"#c9a66c":x<3||y<3?"#fbeac0":(x*x*3+y*y*7+x*y)%37?"#ecd6a0":"#d3b67c"),HALF=back4(25,28,[[-1,14]]),FOLDED2=back4(17,15,[[8,-1]]),SPADE=rows2(
["..kkkkk..",".kwwwwwk.",".kwkkkwk.","..kkwkk..","...kwk...","...kwk...","...kwk...","...kwk...","...kwk...","...kwk...","...kwk...",".kkkwkkk.","klllwlmmk","kllllmmmk","kllllmmdk",
"kllllmmdk","klllmmmdk",".kllmmdk.","..klmdk..","...kkk..."],{k:INK14,w:"#b9783f",l:"#dfe7ee",m:"#a9b6c4",d:"#7d8a9b"}),EARTHS={map:["#7a5232","#94663f","#5f3f27","#b98452"],ice:["\
#d3e8f6","#eaf6fd","#a3c8e2","#ffffff"],sand:["#dfae5e","#ecc67e","#bd8a40","#f8dfa0"],deep:["#bfb088","#d6c99e","#948460","#eee2ba"],sky:["#e8def8","#f6f0ff","#c4b0e6","#ffffff"]},
heaps=earth=>Array.from({length:7},(_,n)=>plot(74,13,(x,y)=>{let u=(x-36.5)/37,up=12.5-y,high=n/6*11*(1-u*u)+(x%3?0:.8)-.4;return!n||up>high?null:up>high-1.4?earth[3]:(x*5+y*3)%7?earth[0]:
earth[2]})),WOOD2=["#74402a","#a8653a","#c98550"],GOLD4=["#d9952a","#ffc93f","#fff0ab"],band=x=>x>4&&x<8||x>25&&x<29,gilt=x=>x===7||x===28?GOLD4[0]:GOLD4[1],BOX2=plot(34,15,(x,y)=>!x||
!y||x===33||y===14?INK14:x>13&&x<20&&y<8?x===14||x===19||y===7||x>15&&x<18&&y>2&&y<5?INK14:GOLD4[1]:band(x)?gilt(x):y<3?WOOD2[2]:y===8||y===12?WOOD2[0]:WOOD2[1]),LID2=plot(34,11,(x,y)=>{
let round7=[4,2,1,1,0,0,0,0,0,0,0][y];return x<round7||x>33-round7?null:x===round7||x===33-round7||!y||y===10?INK14:band(x)?gilt(x):y<3?WOOD2[2]:y===6?WOOD2[0]:WOOD2[1]}),OPEN=plot(
34,15,(x,y)=>y<2&&(x<2-y||x>31+y)||y>14?null:!x||!y||x===33||y===1&&(x===1||x===32)?INK14:x>2&&x<31&&y>3?"#3a2230":band(x)?gilt(x):y<3?WOOD2[2]:WOOD2[0]),HOARD=plot(28,7,(x,y)=>{let u=x-
13.5,high=5.2*Math.cos(u/10.5)+(x%4===1?1:0),up=6.5-y,gem=(a,b)=>Math.abs(x-a)<2&&Math.abs(y-b)<2;return gem(8,2)?x===7&&y===1?"#ffb3a6":"#e8503e":gem(19,3)?x===18&&y===2?"#d8f6ff":
"#4fc3e8":up>high?null:up>high-1?GOLD4[2]:(x+y)%3?GOLD4[1]:GOLD4[0]});var treasure_art_exports={};__export(treasure_art_exports,{BALLOONS:()=>BALLOONS,BLOCKS:()=>BLOCKS,CLAMS:()=>CLAMS,COFFIN:()=>COFFIN,FACE:()=>FACE,FLYING:()=>FLYING,PUDDLE:()=>PUDDLE,
SHARDS:()=>SHARDS,SHUT:()=>SHUT,aloft:()=>aloft2,clam:()=>clam,coffin:()=>coffin,thawed:()=>thawed});var INK15="#1d1420";function sheet2(w,h,low,...layers){let px=new Array(w*h).fill(null),box=(c,a,b,dw=1,dh=1)=>{[a,b]=[Math.round(a),Math.round(b)];for(let y=Math.max(0,b);y<Math.min(
h,b+dh);y++)for(let x=Math.max(0,a);x<Math.min(w,a+dw);x++)px[y*w+x]=c},s={box,put:(q,a,b)=>q.px.forEach((c,i)=>c&&box(c,a-(q.w>>1)+i%q.w,b-q.h+Math.floor(i/q.w))),stand([dw,dh],draw5,a,b,ink3=INK15){
let q=sheet2(dw+2,dh+2,0,o=>draw5((c,x,y,...at4)=>c&&o.box(c,x+1,y+1,...at4))),is2=(i,j)=>i>=0&&j>=0&&i<q.w&&j<q.h&&!!q.px[j*q.w+i],[l,t]=[Math.round(a-dw/2)-1,Math.round(b)-dh-1];
q.px.forEach((c,n)=>{let[i,j]=[n%q.w,Math.floor(n/q.w)];(c||is2(i+1,j)||is2(i-1,j)||is2(i,j+1)||is2(i,j-1))&&box(c||ink3,l+i,t+j)})}};for(let f of layers)f(s);return{w,h,px,low}}var round5=(put3,a,b,rx,ry,fn)=>{
for(let j=Math.floor(b-ry);j<=b+ry;j++)for(let i=Math.floor(a-rx);i<=a+rx;i++){let[u,v]=[(i-a)/rx,(j-b)/ry];u*u+v*v<=1&&put3(fn(u,v),i,j)}},chest=(a,b)=>s=>{s.put(OPEN,a,b-BOX2.h+1),
s.put(HOARD,a,b-BOX2.h+2),s.put(BOX2,a,b)},SHUT=sheet2(34,26,0,s=>(s.put(LID2,17,11),s.put(BOX2,17,26))),ICE="#3f6f9c",puddle=s=>round5(s.box,33,50,31,3.4,(u,v)=>u*u+v*v>.8?"#6fb0d\
8":v<-.2?"#dff6ff":"#a9dcf2"),shard=(a,b,w,h,lean2)=>s=>s.stand([w,h],p=>{for(let j=0;j<h;j++){let top2=Math.round((1-j/h)**1.4*w*.62);for(let i=0;i<w;i++){let q=lean2<0?w-1-i:i;q<
top2||p(q<top2+2?"#ffffff":(i*2+j)%13<2?"#ecfaff":lean2>0==i>w*.5?"#8cc8e8":"#b4e0f4",i,j)}}},a,b,ICE),shards=[shard(9,51,14,24,1),shard(57,51,14,19,-1),shard(20,53,11,8,1),shard(46,
53,12,7,-1)],icicles=s=>{for(let i of[20,26,38,44])for(let j=0;j<4+i%5;j++)s.box(j<3?"#d8f3ff":"#8cc8e8",i,22+j,j<3?2:1)},PUDDLE=sheet2(66,54,2,puddle),SHARDS=sheet2(66,54,2,...shards),
thawed=()=>sheet2(66,54,2,puddle,chest(33,50),...shards,icicles),mix5=(a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(
16).padStart(2,"0")).join(""),CRACKS=[[[4,6],[9,12],[8,18],[15,25],[13,31]],[[44,3],[36,11],[39,19],[30,24],[33,36]],[[15,25],[22,20],[30,24],[24,33],[25,41]]],BLOCKS=[0,1,2,3].map(
n=>sheet2(48,42,0,s=>{s.stand([46,40],p=>{for(let j=0;j<40;j++)for(let i=0;i<46;i++){if((i<2||i>43)&&(j<2-i%44||j>38&&i%45===0))continue;let inside2=SHUT.px[(j-10)*34+i-6],ice2=j<5?
"#ecfaff":i>40?"#8cc8e8":(i+j*.6)%26<5?"#dff6ff":"#b4e0f4";p(j>9&&j<36&&i>5&&i<40&&inside2?mix5(inside2,ice2,.5):ice2,i,j)}},24,41,ICE);for(let l of CRACKS.slice(0,n))for(let k=1;k<
l.length;k++)for(let t=0;t<=1;t+=.05){let[x,y]=[0,1].map(i=>l[k-1][i]+(l[k][i]-l[k-1][i])*t);s.box("#ffffff",x+1,y),s.box("#3f86b4",x,y)}})),shape=j=>j<12?7+Math.sqrt(144-(12-j)**2)*
.33:j<20?11+(j-12)*.35:13.6-(j-20)*.14,lying=(a,b)=>s=>{s.stand([30,54],p=>{for(let j=0;j<54;j++){let w=Math.round(shape(j));for(let i=-w;i<=w;i++){let rim=Math.abs(i)>w-3||j<3||j>
50;p(rim?i<0?"#ffd95e":"#d9952a":Math.abs(i)>w-4||j<4?"#6e3f1c":"#34202e",15+i,j)}}},a,b),HOARD.px.forEach((c,i)=>c&&Math.abs(i%HOARD.w-13.5)<10&&s.box(c,a-14+i%HOARD.w,b-9+Math.floor(
i/HOARD.w))),s.box("#ffc93f",a-10,b-4,21,2)},face11=(a,b)=>s=>s.stand([28,54],p=>{for(let j=0;j<54;j++){let w=Math.round(shape(j));for(let i=-w;i<=w;i++){let m=Math.abs(i),c=j%6<3?
"#2f6fc4":i<0?"#ffc93f":"#d9952a";j<20&&m<6&&j>4&&(c="#f0b84a"),j>=20&&j<26&&(c=j%2?"#e2495b":"#ffd95e"),j>34&&m<2&&(c="#fff0ab"),m===w&&(c=i<0?"#fff0ab":"#a86a1e"),p(c,14+i,j)}}for(let i of[
10,16])p("#ffffff",i,10,3,2),p("#22304e",i+1,10,1,2),p("#22304e",i-(i<14?1:0),12,4);p("#b9742a",13,15,3),p("#1f4a8f",13,18,3,7);for(let q=0;q<8;q++)p("#f0b84a",6+q,27+(q>>1),2,2),p(
"#f0b84a",21-q,27+(q>>1),2,2);p("#e2495b",11,1,6,2)},a,b),coffin=()=>sheet2(70,62,2,lying(24,60),face11(54,61)),COFFIN=sheet2(34,56,1,lying(17,55)),FACE=sheet2(34,56,1,face11(17,55)),
lit2=(u,v)=>u*u+v*v>.84?INK15:u<-.25&&v<-.25&&u>-.65?"#ffffff":u+v>.5?"#c3b4dc":u+v>0?"#e6dcf4":"#faf4ff",shell=open=>s=>{let high=Math.round(9+20*open),foot=Math.round(39-6*open);
s.stand([58,high+1],p=>round5(p,28.5,high,28.5,high,(u,v)=>{if(v>0)return null;let d=Math.hypot(u,v),rib=Math.abs(Math.sin(Math.atan2(u,-v)*5));return d>.86+rib*.14?null:d>.8||rib>
.92?"#fff0f4":rib<.25?"#d86a94":u<0?"#ffb3cc":"#f08cb0"}),33,foot),open&&round5(s.box,33,33,24,6*open,(u,v)=>v<0?"#6e2f56":"#a04a78"),open===1&&(s.put(HOARD,22,36),s.put(HOARD,45,37),
round5(s.box,33,26,9,9,lit2)),s.stand([58,17],p=>{for(let j=0;j<17;j++)for(let i=0;i<58;i++){let u=(i-28.5)/29,low=16*Math.sqrt(Math.max(0,1-u*u))+1,top2=2.4-2.4*Math.abs(Math.sin(
i/58*Math.PI*5));if(j<top2||j>low)continue;let rib=Math.abs(Math.sin(Math.atan2(u,(j+9)/20)*5));p(j<top2+2?"#fff0f4":rib<.3?"#b85c8c":i<24?"#f0a0c0":"#dc7ca4",i,j)}},33,51)},CLAMS=[
0,.35,1].map(k=>sheet2(66,52,1,shell(k))),clam=()=>CLAMS[2],balloons=s=>{for(let[a,b]of[[15,30],[49,30],[32,23]])for(let t=0;t<1;t+=.02)s.box("#6b4a3a",32+(a-32)*t,66+(b-60)*t-6);for(let[
a,b,l,m,d]of[[15,18,"#ffb0b8","#e2495b","#a82c47"],[49,18,"#bfe6ff","#5aa9e6","#3a78b8"],[32,14,"#fff0ab","#ffc93f","#d9952a"]])s.stand([23,26],p=>{round5(p,11,11,11,11.5,(u,v)=>(u+
.4)**2+(v+.45)**2<.07?"#ffffff":u<-.2&&v<.2?l:u+v>.75?d:m),p(d,10,22,3,2),p(d,9,24,5,1)},a,b+13)},aloft2=()=>sheet2(64,92,1,balloons,chest(32,91)),FLYING=sheet2(64,92,1,balloons,s=>(s.
box("#6b4a3a",32,60,1,6),s.put(SHUT,32,91))),BALLOONS=sheet2(64,92,1,balloons);var SAYS2={hard:"Clonk?",ice:"Clink?",nothing:"Nothing here?"},COLD=["#ffffff","#d3f0fc","#8cc8e8"],WET=["#dff6ff","#8fd3f0","#ffffff"],DUST=["#f8dfa0","#ecc67e","#dfae5e"],chest2=({
s,u,put:put3,x,y})=>{let shut,open=[];return{high:BOX2.h+4,from:BOX2.h,shut:()=>shut=put3(SHUT),async open(tell2){for(let a of[1.4,-1.4,1])await s.carry(120,k=>shut.at(x+a*u*hill(k),
y));return tell2(),s.sound("creak"),open=[put3(OPEN,0,1-BOX2.h),put3(HOARD,0,2-BOX2.h),put3(BOX2)],shut.away(0),open},close(){s.sound("thump",{loud:.5}),shut=put3(SHUT);for(let q of open)
q.away(0);return shut}}},rise=async(s,q,ms)=>{s.sound("crumble",{loud:.6}),await q.up(ms)};function map(o){let{s}=o,box=chest2(o);return{...box,knock:"knock",says:SAYS2.hard,async come(){
await rise(s,box.shut(),1100),await s.wait(500)},close:()=>box.close().down(800)}}function ice(o){let{s,x,y,u,put:put3,strike,spray:spray3,others:others2}=o,box=chest2(o),puddle2,shards2;
return{...box,knock:"clink",says:SAYS2.ice,async break(){let block=put3(BLOCKS[0]);await rise(s,block,1200),s.says(o.p,"Brrr!",1300),others2(q=>q.act("meet")),await s.wait(1300);for(let n=1;n<
BLOCKS.length;n++)await strike(()=>{s.sound(n<BLOCKS.length-1?"crack":"snap"),block.show(BLOCKS[n].px),spray3(COLD,24,7)});await strike(()=>{s.sound("splash"),s.sound("snap"),puddle2=
put3(PUDDLE,0,-2),box.shut(),shards2=put3(SHARDS,0,-2),block.away(0),s.burst(x,y-22*u,COLD,34,46*u,3*u)}),s.react("laugh")},come:()=>s.wait(300),async open(tell2){let l=await box.open(
tell2);return l[2].el.after(shards2.el),[...l,shards2]},async close(){let shut=box.close();shut.el.after(shards2.el),shards2.down(700),puddle2.down(700),await shut.down(800)}}}function sand({
s,p,u,x,y,put:put3,spray:spray3,others:others2}){let[at4,aside2]=[-11,19],UP2=8,foot=y+(1-UP2)*u,lid,coffin2;return{knock:"knock",says:SAYS2.hard,high:40,from:22,async come(){lid=put3(
FACE,at4,-UP2),await rise(s,lid,1500),spray3(DUST,2,14),s.says(p,"Knock, knock?",1500);for(let i=0;i<2;i++)s.sound("knock"),await s.carry(130,k=>lid.at(x+(at4+hill(k))*u,foot)),await s.
wait(120);others2(q=>q.act("meet")),await s.wait(1300)},async open(tell2){return s.sound("creak"),coffin2=put3(COFFIN,at4,-UP2),lid.el.before(coffin2.el),await s.carry(1100,k=>lid.
at(x+lerp(at4,aside2,ease(k))*u,foot,0,.05*hill(k))),s.sound("thump",{loud:.6}),spray3(DUST,2,10),tell2(),[coffin2,lid]},async close(){s.sound("scrape"),await s.carry(800,k=>lid.at(
x+lerp(aside2,at4,ease(k))*u,foot)),s.sound("thump",{loud:.5}),coffin2.away(0),await lid.down(1e3)}}}function deep({s,p,u,x,y,put:put3,others:others2}){let clam2,bubbles=n=>{for(let i=0;i<
n;i++)s.bit(x+(Math.random()-.5)*44*u,y-18*u,{color:WET[i%3],size:(1.5+Math.random()*2)*u,ms:1100+Math.random()*700,delay:i*70,to:[[(Math.random()-.5)*16*u,-26*u],[(Math.random()-.5)*
20*u,-52*u,0]]})};return{knock:"knock",says:SAYS2.hard,high:44,from:22,async come(){clam2=put3(CLAMS[0]),await rise(s,clam2,1100),s.sound("drip"),bubbles(6),await s.wait(900),s.sound(
"creak"),clam2.show(CLAMS[1].px),await s.wait(900),s.sound("clatter"),clam2.show(CLAMS[0].px),s.says(p,"Whoa!",1200),others2(q=>q.act("meet")),await s._(p.act("meet")),await s.wait(
500),s.says(p,"Please?",1300),await s.wait(1300)},async open(tell2){return s.sound("creak"),clam2.show(CLAMS[1].px),await s.wait(260),clam2.show(CLAMS[2].px),bubbles(12),tell2(),[clam2]},
async close(){clam2.show(CLAMS[1].px),await s.wait(160),s.sound("clatter",{loud:.7}),clam2.show(CLAMS[0].px),bubbles(5),await s.wait(400),await clam2.down(800)}}}function sky(o){let{
s,p,x,y,u,put:put3,others:others2}=o,box=chest2(o),flies3,sway=k=>7*u*Math.sin(k*Math.PI*3)*(1-k);return{...box,says:SAYS2.nothing,async come(){await s.wait(600),s.sound("wind",{loud:.6}),
flies3=put3(FLYING);let top2=s.screen.y0;flies3.at(x,top2),s.says(p,"Up there!",1800),others2(q=>q.act("meet")),await s.carry(3400,k=>flies3.at(x+sway(k),lerp(top2,y+u,1-(1-k)**1.6))),
s.sound("thump"),s.react("laugh"),await s.wait(500);let shut=box.shut(),hold2=put3(BALLOONS);shut.el.before(hold2.el),flies3.away(0),flies3=hold2},async open(tell2){return[...await box.
open(tell2),flies3]},async close(){box.close().away(0),flies3.away(0),flies3=put3(FLYING),await s.wait(500),s.sound("whoosh");let top2=s.screen.y0;await s.carry(2600,k=>flies3.at(x+
sway(1-k),lerp(y+u,top2,k**1.6))),flies3.away(0)}}}var REACH={map:17,ice:24,sand:28,deep:30,sky:17},FINDS={map,ice,sand,deep,sky};var SAYS3=["What is this?","Another piece!","And one more!","Only one is missing!","The last one!"],ORDER=[1,0,2,3,4],SCRAPS=["#ecd6a0","#c9a66c","#fbeac0"],DIGS=6,GOLD5=["#ffc93f",
"#ffe08a","#d9952a"],rnd11=(a,b)=>a+Math.random()*(b-a),Thing=class{constructor(s,p,name,picture5){Object.assign(this,{s,p,picture:picture5,item:p.pack.hands&&p.pack.states.take?lend(
p.pack,name,picture5):""})}async fetch(x){let{p}=this;await away2(p),this.item?p.item=this.item:this.hangs=held(this.s,this.picture,p),p.loop(p.pack.moves.carry.id,this.item?{item:this.
item}:{}),await p.rise(),await haul(p,x()),this.stands()}stands(){let{p}=this;this.item?p.loop(p.pack.moves.carry.id,{item:this.item,rate:.01,had:!0,steady:!0}):p.loop(p.idle())}get far(){
let{p}=this;return this.item?p.laid(this.item):p.half+this.picture.w/2*this.s.u}async lay(o){let{s,p}=this;return p.pack.turn==="dir"&&(p.dir=1),p.item=null,this.item?await p.play(
p.pick("give"),{item:this.item,...o}):await toss(s,this.hangs,this.where(),[p.x+p.dir*this.far,s.ground.y],360,12),this.lies=s.prop(this.picture,p.x+p.dir*this.far,s.ground.y,"",{of:p}),
this.hangs?.el.remove(),this.hangs=null,p.loop(p.idle()),this.lies}async take(lies2=this.lies,o){let{s,p,item}=this,x=lies2.where(),far3=item?p.apart(item):this.far,side2=p.pack.turn===
"dir"||p.x<x?1:-1;Math.abs(x-side2*far3-p.x)>2&&await p.stride(clamp3(x-side2*far3,...p.range()),p.pack.moves.walk),p.dir=side2,item?(p.wait(60).then(()=>lies2.away(0)),await p.play(
p.pick("take"),{item,...o}),p.item=item):(this.hangs=held(s,this.picture,p),lies2.away(0)),this.stands()}where(){let{p}=this;return this.item?bottomOf(p,this.item):[mouth(p)[0],p.y-
p.high*.3]}async throw(x,y,ms=620,high=46){let{s,p}=this,from=this.where(),flies3=s.prop(this.picture,...from,"pxm-front");return this.hangs?.el.remove(),this.hangs=p.item=null,s.sound(
"whoosh"),p.loop(p.idle()),await toss(s,flies3,from,[x,y],ms,high),flies3}async keep(){let{p}=this;await away2(p),this.hangs?.el.remove(),this.hangs=p.item=null,await p.rise(),await p.
walk(p.room())}},haul=(p,x)=>{let m=p.pack.moves.carry,to=clamp3(x,...p.range()),takes2=Math.abs(to-p.x)/(m.speed*p.cell*p.pack.fps(m.id));return p.stride(to,{...m,rate:clamp3(takes2/
3,m.rate||1,2.2)})},away2=async p=>{let x=p.nearer<0?p.range()[0]:p.range()[1];await(p.item?haul(p,x):p.walk(x,"run")),await p.duck(),await p.wait(600)},glint=(s,x,y,n=8)=>s.burst(
x,y,["#ffe08a","#fff6d8","#ffc93f"],n,24*s.u,2*s.u);async function piece2(s,map2,n,tell2){let p=s.pet,[a,b]=p.range(),from=p.x,it=new Thing(s,p,`map ${map2} ${n}`,chart(map2).pieces[n-
1]);s.world.together.onStage(p,s),await s._(it.fetch(()=>p.free(clamp3(from,lerp(a,b,.12),lerp(a,b,.88)))));let lies2=await s._(it.lay()),top2=s.ground.y-lies2.h;tell2(),s.shot(p,lies2),
glint(s,lies2.where(),top2+lies2.h/2),s.sound("coin",{loud:.4}),s.says(p,n===1&&map2!=="map"?"Another map?":SAYS3[n-1],2200),await s._(p.act(p.has("thinking")?"thinking":"meet")),s.
endShot(),await s._(it.take()),await s.wait(300),await s._(it.keep())}async function whole2(s,map2,parts3,tell2){let p=s.pet,{u}=s,{pieces:pieces2,all:sheet3}=chart(map2),guests=s.
invite(),who=n=>guests.find(g=>g.pet.id===parts3[n]?.by&&n<4)?.pet||p,all2=everyone(s,guests),wide2=sheet3.w+16;s.says(p,SAYS3[4],1800),await s.gather(guests,wide2*u);let spots2=new Map(
all2.map(q=>[q,q.x])),mid=clamp3(p.x+p.half+wide2/2*u,s.ground.x0+sheet3.w/2*u,s.ground.x1-sheet3.w/2*u),looks2=q=>face3(q,mid),has13=Array.from({length:5},(_,n)=>new Thing(s,who(n),
`map ${map2} ${n+1}`,pieces2[n]));for(let q of all2)looks2(q);let brings=all2.map(q=>[q,ORDER.map(n=>has13[n]).filter(t=>t.p===q)]).filter(([,l])=>l.length);await s.all(brings.map(
async([q,l],i)=>{let go=async()=>{await q.wait(i*260),await l[0].fetch(()=>spots2.get(q)),looks2(q),l[0].stands()};return q===p?go():guests.find(g=>g.pet===q).do(go,15e3)})),s.shot(
all2);let lie=[];for(let n of ORDER){let t=has13[n],[x,y]=pieces2[n].at,last=n===4,next=ORDER.slice(ORDER.indexOf(n)+1).map(m=>has13[m]).find(o=>o.p===t.p),down2=n===3?0:y;if(lie[n]=
await s._(t.throw(mid+x*u,s.ground.y-down2*u,last?900:560,last?80:46)),last){let[a,b]=pieces2[3].at;await s.carry(260,k=>lie[3].at(mid+a*u,s.ground.y-b*u*ease(k)-9*u*hill(k)))}s.sound(
"page",{loud:.6}),s.burst(mid+x*u,s.ground.y-y*u-pieces2[n].h/2*u,SCRAPS,last?16:5,18*u,2*u),next&&(next.item?next.p.item=next.item:next.hangs=held(s,next.picture,next.p),next.stands()),
await s.wait(last?200:260)}tell2();let lies2=s.prop(sheet3,mid,s.ground.y,"pxm-front");for(let x of lie)x.away(0);s.best(p,lies2),s.sound("tada"),glint(s,mid,s.ground.y-sheet3.h/2*
u,26),s.says(p,"It fits!",2200);for(let g of guests)g.do(q=>q.act("party"));await s._(p.act("party")),await s.wait(500),s.endShot(),await fold(s,lies2,"X",HALF.w/sheet3.w);let half2=s.
prop(HALF,mid-(sheet3.w-HALF.w)/2*u,s.ground.y,"pxm-front");lies2.away(0),await s.wait(160),await fold(s,half2,"Y",FOLDED2.h/HALF.h);let small=s.prop(FOLDED2,half2.where(),s.ground.
y,"pxm-front"),kept4=new Thing(s,p,"map folded",FOLDED2);half2.away(0),await s.wait(260),await s._(kept4.take(small));for(let g of guests)g.free();await s._(kept4.keep())}var fold=(s,q,way,to)=>{
s.sound("rustle",{loud:.5});let{style}=q.el,at4=style.transform;return style.transformOrigin=way==="X"?"0 100%":"50% 100%",s.carry(300,k=>style.transform=`${at4} scale${way}(${lerp(
1,to,ease(k))})`)};async function dig(s,map2,tale,tell2){let p=s.pet,{u}=s,guests=s.invite(),all2=everyone(s,guests),spade=new Thing(s,p,"spade",SPADE),earth=EARTHS[map2],grows=heaps(
earth);s.says(p,"Today we dig!",1800);let back7=Math.max(16*u,REACH[map2]*u+p.half*.85-spade.far);await s.gather(guests,(grows[0].w+6)*u+back7);let[least,most2]=p.range(),from=clamp3(
p.x+back7,least+back7,most2);await s._(spade.fetch(()=>from)),p.dir=1;let x=p.x+spade.far,y=s.ground.y,heap2=s.prop(grows[0],x,y+u,"",{of:all2,behind:!0});for(let g of guests)g.do(
async q=>(face3(q,x),q.loop(q.idle())));let quick3=id=>({rate:clamp3(p.pack.total(id)/p.pack.fps(id)/.8,1,3.4)}),spray3=(colours,high=4,n=9)=>{for(let i=0;i<n;i++)s.bit(x+rnd11(-6,
6)*u,y-high*u,{color:colours[i%colours.length],size:rnd11(2,3.4)*u,ms:rnd11(520,760),to:[[rnd11(-14,14)*u,-rnd11(16,40)*u],[rnd11(-30,30)*u,high*u]]})},hit=async then=>{let lies2=await s.
_(spade.lay(quick3(p.pick("give"))));return then(),lies2},again=lies2=>s._(spade.take(lies2,quick3(p.pick("take")))),find2=FINDS[map2]({s,p,u,x,y,spray:spray3,put(picture5,dx=0,dy=0){
let q=s.prop(picture5,x+dx*u,y+((picture5.low||0)+dy)*u,"",{of:all2,behind:!0});return heap2.el.before(q.el),q},strike:async then=>again(await hit(then)),others:fn=>guests.forEach(
g=>g.do(fn))});s.shot(p,heap2);for(let n=1;n<=DIGS;n++){let lies2=await hit(()=>{s.sound(n<DIGS||!find2.knock?"scrape":find2.knock),heap2.show(grows[n].px)});if(n===DIGS)break;spray3(
earth),await again(lies2),n===3&&s.react("laugh")}s.says(p,find2.says,1300);for(let g of guests)g.do(q=>q.act("meet"));await s.wait(1200),await again(spade.lies),await s._(p.walk(clamp3(
p.x-back7,...p.range()),"carry")),p.dir=1,find2.break&&await find2.break();let stuck=await s._(spade.lay());await find2.come();let box=await find2.open(tell2),dark2=s.glow(x,y,.5);
s.shot(p,...box,heap2),s.sound("tada"),s.burst(x,y-find2.high*u,GOLD5,34,60*u,2.5*u),tale.coins&&s.bit(x,y-(find2.high+15)*u,{text:`+${20}`,color:"#ffd45e",size:Math.max(16,14*u),ms:2200,
to:[[0,-26*u],[0,-32*u],[0,-36*u,0]]}),await s.wait(1700),s.says(p,"A hat for everybody!",2200),await s.all(all2.map((q,i)=>hatted2(s,q,tale,[x,y-find2.from*u],i*240))),s.best(p,...box,
heap2);for(let g of guests)g.do(async q=>(await q.act("party"),await q.act("party")));await s._(p.act("party")),s.shot(p,...box,heap2),await s._(p.act("party")),await s.wait(700),s.
endShot(),dark2(),await find2.close();for(let n=DIGS-1;n>=0;n--)heap2.show(grows[n].px),await s.wait(110);for(let g of guests)g.free();await s._(spade.take(stuck)),await s._(spade.
keep())}async function hatted2(s,q,tale,from,wait){await s.wait(wait);let id=tale.hat(q.pack.id);if(!id||!single(q)||q.gone)return;let bare2=without(q,q.wears),on2=putOn(q.pack,bare2,
id),pic3=hatPic(q,on2,bare2);if(!pic3)return;let hat3=s.prop(pic3,...from,"pxm-front");facing(q)<0&&(hat3.el.style.scale="-1 1"),s.sound("whoosh",{x:q.x}),await toss(s,hat3,from,[q.
x+facing(q)*pic3.dx*q.cell,q.y-pic3.dy*q.cell],700,50),hat3.away(0),tale.wear(q,on2),s.burst(q.x,q.y-q.high,["#ffd45e","#ffffff"],8,22*s.u,2*s.u)}var Stories=class{constructor(world,tale){
Object.assign(this,{world,tale})}async follow(pet,egg){let w=this.world,n=!w.still&&!w.calm()&&this.tale?.due(pet);if(!n)return;await pet.down(),pet.scene?.close();let s=pet.scene=
new Scene(pet);s.name="tornmap",s.part=n;let{map:map2}=this.tale,tell2=()=>(s.told=!0,this.tale.tell(pet,egg,s));if(n>5){let floor2=w.surface("floor",pet.x);floor2&&pet.ground.place!==
"floor"&&await s.jump(floor2,clamp3(pet.x,floor2.x0+pet.half,floor2.x1-pet.half))}await s._(n<5?piece2(s,map2,n,tell2):n===5?whole2(s,map2,this.tale.parts,tell2):dig(s,map2,this.tale,
tell2))}};function carry(e,{from,up,move,down:down2}){let press=e.onclick,d=null,dragged=!1;e.onclick=q=>{dragged||press?.(q)},e.onpointerdown=q=>{q.button||(dragged=!1,d={x:q.clientX,y:q.clientY,
at:null},e.setPointerCapture(q.pointerId))},e.onpointermove=q=>{if(!d)return;let x=q.clientX-d.x,y=q.clientY-d.y;if(!d.at){if(Math.hypot(x,y)<=6||(dragged=!0,d.at=from(),!d.at))return;
up()}move(d.at.x+x,d.at.y+y)},e.onpointerup=e.onpointercancel=()=>{let q=d;d=null,q?.at&&down2(),setTimeout(()=>dragged=!1)}}var W4=184,H5=132,X2=W4/2,Y=H5-6,hex2=new Map,code=(r,g,b,a)=>{let k=(r<<24|g<<16|b<<8|a)>>>0,v=hex2.get(k);return v||hex2.set(k,v="#"+k.toString(16).padStart(8,"0").slice(0,a===255?
6:8)),v},clamp01=v=>Math.max(0,Math.min(1,v)),ramp=(t,a,b)=>clamp01((t-a)/(b-a)),ease3=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),lerp2=(a,b,t)=>a+(b-a)*t;function picture4(fn){let p=new Picture(
W4,H5);p.ox=X2,p.oy=Y,fn(p);let[x0,y0,x1,y1]=p.box;if(y1=Math.min(y1,Y+1),x1<x0||y1<y0)return null;let w=x1-x0+1,h=y1-y0+1,px=Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=((y+
y0)*W4+x+x0)*4,d=p.data;px[y*w+x]=d[i+3]?code(d[i],d[i+1],d[i+2],d[i+3]):null}return{w,h,px,x:X2-x0,y:Y-y0}}function risen(p,down2,fn){let t=new Picture(W4,H5);t.ox=X2,t.oy=Y+Math.
round(down2),fn(t),t.data.fill(0,W4*4*(Y+2)),p.paste(t,0,0);let[a,b,c,d]=t.box;c>=a&&(p.box=[Math.min(p.box[0],a),Math.min(p.box[1],b),Math.max(p.box[2],c),Math.max(p.box[3],Math.min(
d,Y+1))])}function stands2(p,k,fn){if(k<=.02)return;let t=new Picture(W4,H5);t.ox=X2,t.oy=Y,fn(t);let[x0,y0,x1,y1]=t.box;for(let y=Math.floor(y0*k+Y*(1-k));y<=Math.max(y1,Y);y++){let v=y>
Y?y:Math.round(Y+(y-Y)/k);if(!(v<0||v>=H5))for(let x=x0;x<=x1;x++){let i=(v*W4+x)*4,d=t.data;d[i+3]&&p.put(x-X2,y-Y,code(d[i],d[i+1],d[i+2],d[i+3]))}}}function piece3(fn,r=40){let pic3=null;
return(p,x,y,a=0)=>{pic3||(pic3=new Picture(r*2,r*2),pic3.ox=pic3.oy=r,fn(pic3));let c=Math.cos(a),s=Math.sin(a);x=Math.round(x),y=Math.round(y);for(let v=-r;v<r;v++)for(let u=-r;u<
r;u++){let i=Math.round(u*c+v*s)+r,j=Math.round(v*c-u*s)+r,k=(j*pic3.w+i)*4;if(i<0||j<0||i>=pic3.w||j>=pic3.h||!pic3.data[k+3])continue;let d=pic3.data;p.put(x+u,y+v,code(d[k],d[k+
1],d[k+2],d[k+3]))}}}function stick(p,px,w,x,y,flip){for(let i=0;i<px.length;i++)if(px[i]){let u=i%w;p.put(x+(flip?w-1-u:u),y+Math.floor(i/w),px[i])}}var disc=(p,x,y,a,b,c)=>p.ell(
x,y,a>1.5?a+.35:a,b>1.5?b+.35:b,c);function steam3(p,x,y,high,f,round7,seed=0){for(let n=0;n<2;n++){let k=((f/round7+n/2+seed*.37)%1+1)%1,at4=y-k*high,long=Math.round(5*Math.sin(Math.
PI*k));for(let j=0;j<long;j++)p.rect(x+Math.round(Math.sin((at4-j)/2.6+seed)*1.6),at4-j,k<.6?2:1,1,k<.55?"#ffffffcc":"#ffffff77")}}function flame(p,x,y,w,h,s){let tongue3=(t,k,c)=>{
for(let j=0;j<=h*k;j++){let v=j/(h*k),half2=w/2*k*Math.sin(Math.PI*Math.min(1,.3+v*.7)),q=Math.sin(v*4+s)*v*2.2;half2>.3&&t.rect(Math.round(x+q-half2),Math.round(y-j),Math.max(1,Math.
round(half2*2)),1,c)}};p.part(t=>{tongue3(t,1,"#e2542a"),tongue3(t,.74,"#ff9a35"),tongue3(t,.45,"#ffe07a")},"#8a2f1c")}var HIGH2=15,TOP3=35,FOOT=31,DEEP2=5,LOOP=16,LINE4=-HIGH2-DEEP2,back5=p=>{p.part(q=>disc(q,0,LINE4,TOP3+1,DEEP2+1,"#8a5a34")),disc(p,0,LINE4,TOP3-1,DEEP2-1,"#7cc8de")},side=(u,i,j)=>{
let n=Math.floor((u+1)*8),gap=(u+1)*8-n<.13,c="#b97a48";return j===5||j===6||j===12||j===13?u<-.5?"#e8c070":u>.5?"#8a6430":"#c09448":gap?mix(c,INK,.45):u<-.55?mix(c,"#fff0cf",.3):u>
.6?mix(c,INK,.3):n%2?c:mix(c,"#fff0cf",.1)},front=p=>{p.part(q=>{for(let y=LINE4;y<=0;y++)for(let x=-TOP3;x<=TOP3;x++){let v=(y-LINE4)/-LINE4,u=x/lerp2(TOP3,FOOT,v);if(Math.abs(u)>
1)continue;let c=Math.sqrt(1-u*u)*DEEP2,a=LINE4+c,b=(c-DEEP2)/2;y>=a&&y<=b-.15&&q.put(x,y,side(u,x,Math.round((y-a)/(b-a)*HIGH2)))}}),p.part(q=>{for(let x=-TOP3-1;x<=TOP3+1;x++){let u=x/
(TOP3+1),c=Math.sqrt(Math.max(0,1-u*u))*DEEP2;for(let j=0;j<3;j++)q.put(x,LINE4+c+j-1,j===0?"#ecc08a":u>.5?"#96603a":"#d69a62")}}),p.part(t=>{t.rect(11,-16,10,11,"#f6f1f4"),t.rect(
11,-16,2,11,"#ffffff"),t.rect(11,-9,10,2,"#6cc4ec"),t.rect(19,-16,2,11,"#d5cfe0")})},yuzu=(p,x,y)=>p.part(t=>{disc(t,x,y,2.6,2.2,"#ffc83d"),t.put(x-1,y-1,"#fff0b0"),t.put(x,y-2,"#6\
fbf5a")},"#8a5a1c"),light2=(p,f,y,n,rough=0)=>{for(let i=0;i<n;i++){let u=hash(i*3+n)*2-1,v=hash(i*7+n)*2-1,k=Math.round((1.5+rough*2)*Math.sin((f+i*5)/LOOP*Math.PI*2));u*u+v*v<.8&&
p.rect(u*30+k,y+v*3,2+hash(i)*4,1,i%3?"#bfeaf4":"#ffffff")}},bob=(f,s)=>Math.round(.8*Math.sin(f/LOOP*Math.PI*2+s)),far2=(p,f,rough)=>{back5(p),light2(p,f,LINE4,13,rough)},near5=(p,f,rough)=>{
for(let x=-TOP3+2;x<=TOP3-2;x++){let c=Math.sqrt(1-(x/(TOP3-1))**2)*(DEEP2-1);c>1&&p.rect(x,LINE4+c-2,1,3,"#8ed6e6")}for(let[x,s]of[[-28,0],[20,2],[27,4]])yuzu(p,x,LINE4+2+(x===20?
2:0)+bob(f,s)+(rough?1:0));front(p)},DOWN4=HIGH2+DEEP2+9,HEAVES=[.26,.38,.5,.62],deep2=t=>DOWN4-HEAVES.reduce((n,a)=>n+ease3(ramp(t,a,a+.08))*(DOWN4/4+.75),0)+3*ramp(t,.72,.75)**2,
drops2=(p,t)=>{let k=ramp(t,.76,.9);if(!(k<=0||k>=1))for(let i=0;i<9;i++){let s=i%2?1:-1;p.rect(s*(8+i*3+12*k),LINE4-14*arc(k)*(.5+hash(i)*.7)+14*k*k,1,2,i%3?"#8ed6e6":"#ffffff")}},
flight2=(t,[x,y],low)=>{let grip=LINE4-25+low;if(t<.13)return[lerp2(x,0,ease3(ramp(t,0,.13))),y-12*arc(ramp(t,0,.13))-10*ramp(t,0,.13)];if(t<.2)return[0,lerp2(y-10,14,ramp(t,.13,.2)**
2)];if(t<.26)return[0,lerp2(14,grip,ease3(ramp(t,.21,.26)))];if(t<.8)return[0,grip-3*arc(HEAVES.reduce((n,a)=>n||(t>a&&t<a+.09?(t-a)/.09:0),0))];let k=ease3(ramp(t,.8,1));return[lerp2(
0,x,k),lerp2(grip,y,k)-10*arc(k)]},coming=({t,f,bird})=>{let low=deep2(t),seen3=t>.24,pulls=t>.24&&t<.79,[x,y]=bird?flight2(t,bird.at,low):[0,0],flies3=p=>{bird&&risen(p,0,q=>{pulls&&
q.line([[x,y+5],[x,Math.min(LINE4+low,0)]],"#a5743f");let b=bird.draw(f*2);stick(q,b.px,b.w,x-b.x,y-b.y,t<.8?bird.at[0]<0:bird.at[0]>0)})};return{far:picture4(p=>{seen3&&risen(p,low,
q=>far2(q,f,1)),flies3(p)}),near:picture4(p=>{seen3&&risen(p,low,q=>near5(q,f,1)),drops2(p,t)})}},TUB2={ends:[36,36],wall:-LINE4-5,hop:34,seats:[{x:0,up:8,shared:-4},{x:19,up:12}],
hit:[-36,LINE4-5,36,1],sound:"splash",ms:{in:5200,out:4200},cues:{in:[[600,"flap"],[1e3,"splash"],...HEAVES.map(a=>[a*5200,"creak"]),[3900,"thump"],[4e3,"splash"],[4400,"flap"]],out:[
[300,"flap"],[1300,"creak"],[2100,"creak"],[3e3,"splash"],[3500,"flap"]]},loop:LOOP,calls:()=>({id:"quiet",nobird:!0}),with:(p,far3,still3)=>{let{pack:pack3}=p,o={fly:1,...p.player.
dress},k=p.dir*-pack3.faces<0?1:-1,[x,y]=pack3.spot.bird(o);return{bird:()=>still3()&&{at:[far3+k*x,y],draw:f=>({px:pack3.draw("bird",f%60,o),w:pack3.W,x:52,y:41})}}},pic:s=>s.k?coming(
s):{far:picture4(p=>far2(p,s.f,0)),near:picture4(p=>{near5(p,s.f,0),!s.low&&(steam3(p,-31,LINE4-5,18,s.f,LOOP,1),steam3(p,30,LINE4-5,20,s.f,LOOP,2))})}};var FIRE2=31,APEX=-33,LOOP2=12,MS=6200,log2=piece3(p=>{p.wood(-23,-4,46,8,"#8a5a3a"),p.part(t=>disc(t,-23,0,3,4,"#c99a63")),disc(p,-23,0,1.6,2.2,"#a87848")}),STONES=[[-12,5],[12,5],
[-6,5],[7,5],[0,6]],pebbles=STONES.map(([,w])=>piece3(p=>stone(p,0,2,w,4,"#8b8794"),9)),sticks=piece3(p=>p.wood(-9,-1,18,3,"#7a4a30"),14),pole=(t,x0,y0,x1,y1)=>{let s=x0<x1?1:-1;t.
line([[x0,y0],[x1,y1]],"#8a5a3a"),t.line([[x0+s,y0],[x1+s,y1]],"#6e4530")},tripod=(p,x,y,k,a=0)=>{if(a)return bundle2(p,x,y-16,a);let w=Math.round(13*k);p.part(t=>{pole(t,x-w,y,x-1,
y+APEX),pole(t,x+w,y,x+1,y+APEX)})},bundle2=piece3(p=>{p.part(t=>{pole(t,-1,16,-1,-17),pole(t,1,16,1,-17)}),p.rect(-2,-8,5,1,"#d8c08a")},24),kettle=piece3(p=>{p.part(t=>{disc(t,0,0,
5,4,"#4a4e5c"),t.rect(-5,-3,11,2,"#6d7282"),t.rect(5,-1,3,1,"#6d7282"),t.rect(-3,1,1,2,"#7b8192")}),p.line([[-4,-4],[-2,-6],[2,-6],[4,-4]],"#9aa0ae")},12),HANGS3=-21,chain=p=>p.line(
[[FIRE2,APEX+1],[FIRE2,HANGS3-6]],"#9aa0ae"),shine2=(p,f)=>{let w=20+Math.round(1.5*Math.sin(f/LOOP2*Math.PI*4));for(let i=-w;i<=w;i++)hash(i*3)<1.15-Math.abs(i)/w&&p.put(FIRE2+i,1,
"#ff9a3555")},fire=(p,f,big)=>{if(big<=0)return;let a=f/LOOP2*Math.PI*2,high=(13+1.6*Math.sin(a*2)+.8*Math.sin(a*3))*big;shine2(p,f),high>3&&flame(p,FIRE2,-3,13*Math.min(1,.4+big*.6),
high,a);for(let i=0;i<3;i++){let k=(f/LOOP2+i/3)%1;big>.6&&k>.15&&p.put(FIRE2+(hash(i)-.5)*12+Math.sin(k*6+i*2)*2,-12-k*20,k<.6?"#ffd45e":"#ff8a35")}},embers=(p,f)=>{shine2(p,0);for(let i=-6;i<=
6;i++)p.rect(FIRE2+i,-5-(hash(i)>.5?1:0),1,3,Math.sin(f/LOOP2*Math.PI*2+i*2)>0?"#ff8a35":"#a83a22")},stands3=(p,f,{low,swing=0})=>{tripod(p,FIRE2,0,1),chain(p),kettle(p,FIRE2+swing,
HANGS3),low||fire(p,f,1),sticks(p,FIRE2,-3),low&&embers(p,f),STONES.forEach(([x],i)=>pebbles[i](p,FIRE2+x,-1)),low||steam3(p,FIRE2+9,HANGS3-3,14,f,LOOP2,1)},THROWS={log:[500,700],stones:[
1400,520,130],sticks:[2350,560],poles:[2950,640],kettle:[3850,620],spark:[4750,380]},flies2=(ms,[from,long],[x0,y0],[x1,y1],high)=>{let t=(ms-from)/long;return t<=0?null:t>=1?{x:x1,
y:y1,t:1,since:ms-from-long}:{x:lerp2(x0,x1,t),y:lerp2(y0,y1,t*t*.6+t*.4)-high*arc(t),t,since:0}},puffs=(p,x,wide2,since2)=>{if(since2<=0||since2>380)return;let k=since2/380;for(let s of[
-1,1])disc(p,x+s*(wide2+8*k),-1-3*k,2.4*(1-k)+.6,2*(1-k)+.6,"#b9b2c6")},coming2=({t,f,at:at4})=>{let ms=t*MS,T=THROWS,hat3=[at4[0],at4[1]],trunk=flies2(ms,T.log,hat3,[0,-5],30),wood=flies2(
ms,T.sticks,hat3,[FIRE2,-3],26),poles=flies2(ms,T.poles,hat3,[FIRE2,0],20),pot2=flies2(ms,T.kettle,hat3,[FIRE2,HANGS3],26),spark=flies2(ms,T.spark,hat3,[FIRE2,-6],18),turn2=(k,n)=>k<
1?-Math.PI/2+ease3(k)*Math.PI*(n-.5):0;return{far:picture4(p=>{trunk&&(log2(p,trunk.x,trunk.y-(trunk.since&&trunk.since<180?3*arc(trunk.since/180):0),turn2(trunk.t,1)),puffs(p,0,24,
trunk.since))}),near:picture4(p=>{if(poles&&(poles.t<1?bundle2(p,poles.x,poles.y-16*poles.t,(1-poles.t)*-Math.PI*2):tripod(p,FIRE2,0,ease3(ramp(poles.since,60,260)))),pot2){let swing=pot2.
t<1?0:3*Math.sin(pot2.since/90)*clamp01(1-pot2.since/900);pot2.t===1&&p.line([[FIRE2,APEX+1],[FIRE2+swing,HANGS3-6]],"#9aa0ae"),kettle(p,pot2.x+swing,pot2.y,pot2.t<1?pot2.t*Math.PI*
2:0)}if(spark?.t===1&&fire(p,f,ease3(clamp01(spark.since/700))*(1+.35*arc(clamp01(spark.since/700)))),wood&&sticks(p,wood.x,wood.y,turn2(wood.t,1)),STONES.forEach(([x],i)=>{let[from,
long,each]=T.stones,q=flies2(ms,[from+i*each,long],hat3,[FIRE2+x,-1],24+i*3);q&&pebbles[i](p,q.x,q.y-(q.since<140?3*arc(q.since/140):0))}),spark&&spark.t<1){disc(p,spark.x,spark.y,
1.6,1.6,"#ff9a35"),p.put(spark.x,spark.y,"#fff6cf");for(let i=1;i<5;i++)p.put(spark.x-i*2,spark.y-i*.6+i%2,i<3?"#ffd45e":"#ff8a35")}})}},CAMP={ends:[27,46],wall:0,hop:22,side:-1,seats:[
{x:0,up:6,own:!0,dir:1},{x:49,beside:!0,dir:-1},{x:-80,beside:!0,dir:1},{x:49,beside:!0,dir:-1,next:1}],treat:{f:78,from:[20,18],pic:picture4(p=>p.part(t=>t.rect(-2,-4,4,4,"#c8935a")))},
hit:[-28,-14,47,1],sound:"knock",ms:{in:MS,out:5200},cues:{in:[[500,"pop"],[1200,"thump"],...STONES.map((_,i)=>[1920+i*130,"step"]),[2350,"pop"],[2910,"knock"],[2950,"pop"],[3650,"\
knock"],[3850,"pop"],[4470,"clink"],[4750,"whoosh"],[5130,"fire"]],out:[[300,"whoosh"],[900,"clink"],[1500,"pop"],[2200,"pop"],[2700,"pop"],[3300,"pop"],[4700,"pop"]]},loop:LOOP2,calls:(p,k)=>({
id:p.pack.spot.unpacks[k],cycles:1}),asks:[8,25],with:(p,far3)=>({at:[far3,-40]}),pic:s=>s.k?coming2(s):{far:picture4(p=>{log2(p,0,-5),stands3(p,s.f,s)})}};var TOP4=-9,POLE2=34,HIGH3=-60,SWITCH=-19,AT3=[15,-12],LOOP3=24,MS2=6400,[DARK2,ROCK,PALE,SHINE]=tones("#a89a8a"),stone2=p=>{p.part(t=>{for(let j=0;j<=9;j++){let w=30-Math.max(0,2-
j)*2.5+Math.min(j,5)*.5;for(let i=-w;i<=w;i++)t.put(i,TOP4+j,j<2?SHINE:i<-w*.6&&j<6?PALE:j>6||i>w*.7||hash(i*3+j*11)>.9?DARK2:ROCK)}}),p.rect(-14,-5,9,1,"#80725f"),p.rect(8,-4,12,1,
"#80725f")},pole2=p=>{p.part(t=>{t.rect(POLE2,HIGH3+4,2,-HIGH3-5,"#9aa0ae"),t.rect(POLE2,HIGH3+4,1,-HIGH3-5,"#d5d9e4"),t.rect(10,HIGH3,25,2,"#9aa0ae"),t.rect(10,HIGH3,25,1,"#d5d9e4"),
t.rect(POLE2-1,HIGH3,3,4,"#9aa0ae")}),p.block(28,-2,14,3,"#4a5568")},head=(p,lit3)=>{p.part(t=>{for(let j=0;j<8;j++){let w=3+j*1.15;for(let i=-w;i<=w;i++)t.put(2+i,HIGH3-2+j,i<-w*.4?
"#ff9a78":i>w*.5?"#a83a42":"#e2495b")}}),p.rect(-6,HIGH3+6,17,1,lit3?"#fff0b0":"#7a2c36"),p.part(t=>t.ell(2,HIGH3+7,3,1.6,lit3?"#fff6cf":"#8a8698"),lit3?"#e0a030":void 0)},knob=(p,lit3)=>{
p.part(t=>t.rect(POLE2-1,SWITCH-3,4,7,"#f1ecf4")),p.rect(POLE2,lit3?SWITCH-2:SWITCH+1,2,2,lit3?"#6fdc7a":"#c8485a")},beam=(p,f)=>{let y=HIGH3+8;p.poly([[-9,y],[13,y],[30,TOP4],[-28,
TOP4]],"#ffe58a55"),p.poly([[-5,y],[9,y],[18,TOP4],[-16,TOP4]],"#fff0b055");for(let i=0;i<7;i++){let k=(f/LOOP3+hash(i))%1,v=.15+.75*hash(i*5),w=lerp2(8,24,v);k<.8&&p.put(2+(hash(i*
3)*2-1)*w+2*Math.sin(k*6.3+i),lerp2(y,TOP4,v)-5*k,k>.15&&k<.65?"#ffffff":"#fff6cf99")}},lamp=(p,f,lit3)=>{lit3&&beam(p,f),pole2(p),head(p,lit3),knob(p,lit3)},tongue=(p,[x0,y0],[x,y],k)=>{
if(k<=0)return;let mid=[lerp2(x0,x,.55),Math.min(y0,y)-10],at4=t=>[0,1].map(i=>(1-t)**2*[x0,y0][i]+2*t*(1-t)*mid[i]+t*t*[x,y][i]),n=Math.ceil(Math.hypot(x-x0,y-y0)*1.6);p.part(t=>{
for(let i=0;i<=n*k;i++)t.rect(...at4(i/n).map(Math.round),2,2,"#ff6f91");let[u,v]=at4(k).map(Math.round);t.rect(u-1,v-1,4,4,"#ff6f91"),t.rect(u-1,v-1,2,1,"#ffc2d2")},"#8a2450")},heaves=(t,a,b,n)=>{
let k=0;for(let i=0;i<n;i++)k+=ease3(ramp(t,a+(b-a)*i/n,a+(b-a)*(i+.6)/n))/n;return 1-k},LICKS=[[.04,.36],[.42,.78],[.84,.92]],out=(t,[a,b])=>Math.min(ease3(ramp(t,a,a+.05)),1-ease3(
ramp(t,b-.04,b))),coming3=({t,f,at:at4})=>{let low=16*heaves(t,.12,.31,3),deep4=(4-HIGH3)*heaves(t,.5,.73,4),lit3=t>.89;return{far:picture4(p=>{if(t>.49&&risen(p,deep4,q=>lamp(q,f,
lit3)),t>.11&&risen(p,low,stone2),!at4)return;let[a,b,c]=LICKS.map(l=>out(t,l));a>0&&tongue(p,at4,[-26,Math.min(4,TOP4+low)],a),b>0&&tongue(p,at4,[8,Math.min(4,HIGH3+deep4)],b),c>0&&
tongue(p,at4,[POLE2-2,SWITCH],c)})}},LAMP={ends:[33,42],wall:0,hop:20,side:-1,seats:[{x:-1,up:9,own:!0,dir:1},{x:-36,beside:!0,dir:1}],hit:[-33,TOP4-1,42,1],sound:"knock",ms:{in:MS2,
out:5600},cues:{in:[[250,"whoosh"],[800,"scrape"],[1210,"scrape"],[1620,"scrape"],[2050,"thump"],[2700,"whoosh"],[3220,"creak"],[3580,"creak"],[3950,"creak"],[4320,"creak"],[4700,"\
clang"],[5450,"whoosh"],[5700,"tick"]],out:[[450,"whoosh"],[620,"tick"],[1300,"whoosh"],[1700,"creak"],[2100,"creak"],[2500,"creak"],[3600,"whoosh"],[4e3,"scrape"],[4500,"scrape"]]},
loop:LOOP3,flicks:{plays:"flick",ms:700,off:.5,cue:"tick"},tease:{by:"gus",plays:"snap",times:1,at:9,x:POLE2,when:s=>s.dark,mood:"lit",cue:"tick"},calls:(p,k)=>({id:p.pack.spot.unpacks[k],
cycles:1}),with:(p,far3)=>({at:[far3-Math.sign(far3)*AT3[0],AT3[1]]}),pic:s=>s.k?coming3(s):{far:picture4(p=>{lamp(p,s.f,s.mood==="lit"||!s.asleep&&s.mood!=="off"),stone2(p)}),near:s.
flick?picture4(p=>tongue(p,[14,TOP4-12],[POLE2-2,SWITCH],s.flick)):null}};var WIDE3=41,HIGH4=12,DEEP3=5,AT4=[21,-10],LOOP4=16,MS3=7600,RINGS=["#f0567a","#fff6ea","#38b2c0"],round6=x=>Math.sqrt(Math.max(0,1-(x/WIDE3)**2))*DEEP3,inside=(p,high,w,full,f)=>{
let y=-high-DEEP3;if(p.part(q=>disc(q,0,y,WIDE3*w,DEEP3,"#ffd45e")),w<1||(disc(p,0,y,WIDE3-3,DEEP3-1.4,"#e8a83e"),full<=0))return;let k=.35+.65*full;disc(p,0,y+(1-full)*1.5,(WIDE3-
3)*k,(DEEP3-1.4)*k,"#6cc4ec");for(let i=0;i<14;i++){let u=hash(i*3+14)*2-1,v=hash(i*7+14)*2-1,s=Math.round(1.6*Math.sin((f+i*5)/LOOP4*Math.PI*2));u*u+v*v<.75&&p.rect(u*34*k+s,y+v*2.6*
k,2+hash(i)*4,1,i%3?"#bfeaf8":"#ffffff")}},rings=(p,high,w)=>{let wide2=Math.round(WIDE3*w),each=Math.max(1,high/3);p.part(q=>RINGS.forEach((c,i)=>{for(let x=-wide2;x<=wide2;x++){let s=round6(
x/w),top2=Math.round(-high-DEEP3+s+i*each),n=Math.round(each)+1;for(let j=0;j<n;j++)q.put(x,Math.min(0,top2+j),j===0?mix(c,"#ffffff",.65):j===1?mix(c,"#ffffff",.3):j>=n-1||x/wide2>
.88?mix(c,"#3a1a50",.3):c)}})),high>9&&(p.rect(-24,-8,4,1,"#ffffff"),p.rect(-30,-9,2,1,"#ffffff"))},duck=(p,x,y)=>{p.part(t=>{disc(t,x,y,3.2,2.2,"#ffd45e"),disc(t,x+2,y-4,2.2,2,"#f\
fd45e"),t.rect(x+4,y-4,2,1,"#ff8a35")},"#9a5a12"),p.put(x+3,y-5,INK),p.put(x-1,y-1,"#ffe99a")},bob2=f=>Math.round(.8*Math.sin(f/LOOP4*Math.PI*2)),strip=p=>{for(let x=-WIDE3+4;x<=WIDE3-
4;x++)p.rect(x,-HIGH4-DEEP3+round6(x)-2,1,3,"#8edaf4")},pack=(p,x,y)=>{p.part(t=>{t.rect(x-5,y-3,10,2,RINGS[0]),t.rect(x-5,y-1,10,2,RINGS[1]),t.rect(x-5,y+1,10,2,RINGS[2])}),p.rect(
x-1,y-3,2,6,"#ffd45e")},PUFFS=[.26,.35,.44,.53],PUFF=.05,JET=[.66,.86],blown=t=>{let k=0;for(let a of PUFFS)k+=ease3(ramp(t,a,a+PUFF))/PUFFS.length;let last=PUFFS.findLast(a=>t>a+PUFF*
.6);return k+(last?.05*Math.sin((t-last)*170)*(1-ramp(t,last,last+.09)):0)},coming4=({t,f,at:at4})=>{let[x0,y0]=at4||[-60,-12],side2=Math.sign(x0),flies3=ramp(t,.05,.12),open=ease3(
ramp(t,.15,.22)),high=lerp2(1,HIGH4,Math.max(0,blown(t))),full=ramp(t,JET[0]+.03,JET[1]),d=ramp(t,.85,.93);return{far:picture4(p=>{t>.15&&inside(p,high,Math.max(.15,open),full,f),d>
0&&d<1&&duck(p,lerp2(x0,-32,d),lerp2(y0,-HIGH4-DEEP3-1,d)-26*arc(d))}),near:picture4(p=>{if(flies3>0&&t<=.15&&pack(p,lerp2(x0,0,flies3),lerp2(y0,-3,flies3*flies3)-16*arc(flies3)),t>
.15&&rings(p,high,Math.max(.15,open)),d>=1&&duck(p,-32,-HIGH4-DEEP3+2+bob2(f)),at4)for(let a of PUFFS){let k=ramp(t,a,a+PUFF);if(k>0&&k<1)for(let i=0;i<3;i++)p.rect(lerp2(x0,side2*
(WIDE3+1),(k*1.6+i*.3)%1),y0-2+i*2,4,1,"#ffffff")}if(at4&&p.part(q=>{for(let i=0;i<40;i++){let k=i/39;t>JET[0]+k*.03&&t<JET[1]+k*.03&&q.rect(lerp2(x0,side2*14,k),lerp2(y0,-HIGH4-DEEP3+
1,k)-15*arc(k),2,2,(i+f*3)%7<3?"#ffffff":"#7cd0f8")}},"#2a78c0"),t>JET[0]+.03&&t<JET[1]+.03)for(let i=0;i<6;i++){let k=(f/7+i/6)%1;p.rect(side2*14+(i-2.5)*4*k,-HIGH4-DEEP3-9*arc(k),
1,2,i%2?"#ffffff":"#8edaf4")}})}},POOL={ends:[WIDE3+1,WIDE3+1],wall:HIGH4+2,hop:30,seats:[{x:0,up:7,shared:-10},{x:23,up:9}],hit:[-WIDE3-1,-HIGH4-DEEP3*2,WIDE3+1,1],sound:"splash",
ms:{in:MS3,out:5e3},cues:{in:[[380,"pop"],[900,"flap"],[1200,"unfold"],...PUFFS.map(a=>[a*MS3,"whoosh"]),...PUFFS.map(a=>[(a+PUFF)*MS3,"squeak"]).slice(-1),[5e3,"drip"],[5400,"bubb\
les"],[6100,"bubbles"],[6480,"pop"],[7080,"splash"]].sort((a,b)=>a[0]-b[0]),out:[[300,"pop"],[800,"slurp"],[1500,"slurp"],[2300,"whoosh"],[2800,"whoosh"],[3900,"unfold"],[4600,"gul\
p"]]},loop:LOOP4,calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3)=>({at:[far3-Math.sign(far3)*AT4[0],AT4[1]]}),pic:s=>s.k?coming4(s):{far:picture4(p=>inside(p,HIGH4,
1,1,s.f)),near:picture4(p=>{strip(p),rings(p,HIGH4,1),duck(p,-32,-HIGH4-DEEP3+2+bob2(s.f))})}};var AT5=[32,-30],LOOP5=8,MS4=7e3,brick=(t,x,y,w,c)=>{t.rect(x,y,w,5,c),t.rect(x,y,w,1,mix(c,"#fff0cf",.35)),t.rect(x,y+4,w,1,mix(c,INK,.25))},BRICKS2=[],GAP2=[-18,17];for(let r=0;r<
6;r++){let y=-6-r*6,off=r%2?6:0,[a,b]=GAP2;for(let k=-4;k<4;k++){let x0=k*12+off,x1=x0+11;if(r<4&&x1>a&&x0<b){let d0=Math.max(a+1,x0),d1=Math.min(b,x1);if(d1-d0>1&&BRICKS2.push({x:d0,
y,w:d1-d0,c:mix("#6b3f34","#7c4a3c",hash(k*5+r)),dark:!0}),x0>=a&&x1<=b)continue;x0<a?x1=a:x0=b+1}r<4&&x0>b&&x0-b<6&&(x0=b+1),r<4&&x1<a&&a-x1<6&&(x1=a),!(r===5&&(k===-4||k>1)||x0<-42||
x1>44||x1-x0<4)&&BRICKS2.push({x:x0,y,w:x1-x0,c:mix("#c8603f","#e08a68",hash(k*7+r*3)*.7)})}}var lays=(p,l)=>{for(let dark2 of[!0,!1])p.part(t=>{for(let b of l)!!b.dark===dark2&&t.
rect(b.x-1,b.y-1,b.w+2,7,dark2?"#5a3a34":"#d8c4b4");for(let b of l)!!b.dark===dark2&&brick(t,b.x,b.y,b.w,b.c)})},trowel=piece3(p=>{p.part(t=>{t.poly([[-8,0],[2,0],[-1,3],[-8,3]],"#\
b8c0cc"),t.rect(-8,0,9,1,"#eef2f8"),t.rect(2,0,5,2,"#a87044")})},12),loose=BRICKS2.map(b=>piece3(p=>p.part(t=>brick(t,-(b.w>>1),-2,b.w,b.c)),9)),TROWEL=[30,-40],HANDFULS=Array.from(
{length:14},(_,i)=>.06+i*.062),AIR=.055,EACH=Math.ceil(BRICKS2.length/(HANDFULS.length-1)),leaves2=i=>HANDFULS[Math.floor(i/EACH)]+i%EACH*.012,coming5=({t,at:at4})=>{let[x0,y0]=at4||
[-60,-20],there=BRICKS2.filter((b,i)=>t>=leaves2(i)+AIR),n=(t-HANDFULS.at(-1))/AIR;return{far:there.length||n>0?picture4(p=>{lays(p,there),n>=1&&trowel(p,...TROWEL)}):null,near:picture4(
p=>{BRICKS2.forEach((b,i)=>{let k=(t-leaves2(i))/AIR;if(k<=0||k>=1)return;let x=b.x+(b.w>>1);loose[i](p,lerp2(x0,x,k),lerp2(y0,b.y+2,k)-12*arc(k),(1-k)*-Math.PI*(i%2?2:1))}),n>0&&n<
1&&trowel(p,lerp2(x0,TROWEL[0],n),lerp2(y0,TROWEL[1],n)-14*arc(n),(1-n)*-Math.PI*2)})}},WALL2={ends:[43,44],wall:0,hop:0,walks:!0,side:-1,seats:[{x:0,up:0,own:!0,dir:1},{x:46,beside:!0,
dir:-1},{x:-46,beside:!0,dir:1}],hit:inside2=>[-43,-38,44,inside2?-25:1],sound:"thump",ms:{in:MS4,out:5e3},cues:{in:HANDFULS.map((a,i)=>[(a+AIR)*MS4,i===HANDFULS.length-1?"clink":i%
2?"knock":"thump"]),out:HANDFULS.map((a,i)=>[(1-a-AIR)*5e3,i===HANDFULS.length-1?"clink":"knock"]).reverse()},loop:LOOP5,calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3)=>({
at:[far3-Math.sign(far3)*AT5[0],AT5[1]]}),pic:s=>s.k?coming5(s):{far:picture4(p=>{lays(p,BRICKS2),trowel(p,...TROWEL)})}};var LOW2=-8,AT6=[14,-14],LOOP6=24,MS5=6600,PUFFS2=[[-9,-16,8.5],[4,-17,8.5],[0,-11,8],[-12,-11,7],[12,-11,7],[-21,-18,8],[17,-18,8.5],[-24,-11,6],[24,-11,6],[-31,-14,6],[29,-14,7]],
DROPS=[-22,-14,-8,-1,5,11,17,24],body=(p,sinks,big=()=>1)=>{let l=PUFFS2.map(([x,y,r],i)=>{let k=big(i);return[x*(1+sinks*.012),y+(1-k)*4+sinks*.6,r*k]}).filter(q=>q[2]>.8);l.length&&
p.part(t=>puff(t,l,["#ffffff","#f2f4ff","#ccd4f4","#a3addc"],LOW2+sinks,-.35))},rain=(p,f,low)=>{DROPS.forEach((x,i)=>{if(low&&i%2)return;let k=(f/LOOP6+hash(i*3))%1,y=LOW2+1+9*k*k;
y<-2?(p.rect(x,y,1,3,"#6cc4ec"),p.put(x,y+3,"#3f86c0")):(p.put(x-1-(k>.96?1:0),0,"#8edaf4"),p.put(x+1+(k>.96?1:0),0,"#8edaf4"))})},breathes=f=>Math.sin(f/LOOP6*Math.PI*2)>.3?1:0,BLOWS=[
.1,.27,.44,.61],BLOW=.1,AIR2=.09,leaves3=i=>BLOWS[Math.floor(i/3)]+i%3*.028,coming6=({t,f,at:at4})=>{let[x0,y0]=at4||[-50,-20];return{far:null,near:picture4(p=>{t>.86&&rain(p,f,t<.93),
body(p,0,i=>{let k=ramp(t,leaves3(i)+AIR2,leaves3(i)+AIR2+.09);return k<=0?0:.45+.55*ease3(k)+.12*arc(k)}),PUFFS2.forEach(([x,y,r],i)=>{let k=(t-leaves3(i))/AIR2;k>0&&k<1&&p.part(q=>puff(
q,[[lerp2(x0,x,ease3(k)),lerp2(y0,y+2,k)-5*arc(k),lerp2(1.4,r*.45,k)]],["#ffffff","#f2f4ff","#ccd4f4","#a3addc"],99,-.35))})})}},CLOUD={ends:[38,37],wall:22,hop:26,floats:!0,bounces:24,
seats:[{x:0,up:15,shared:-17},{x:25,up:19}],hit:[-38,-27,37,LOW2+1],sound:"whoosh",ms:{in:MS5,out:4600},cues:{in:[...BLOWS.map(a=>[a*MS5,"whoosh"]),[.87*MS5,"drip"],[.94*MS5,"drip"]],
out:[[300,"drip"],...BLOWS.map(a=>[(1-a-BLOW)*4600,"whoosh"]).reverse()]},loop:LOOP6,calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3)=>({at:[far3-Math.sign(far3)*AT6[0],
AT6[1]]}),pic:s=>s.k?coming6(s):{far:null,near:picture4(p=>{rain(p,s.f,s.low),body(p,s.sinks||breathes(s.f))})}};var HALF2=26,HIGH5=19,HOLES=[-15,0,15],HOLE=-6,LOOP7=48,MS6=7400,[DARK3,CARD2,PALE2]=tones("#cf9f66"),INSIDE="#8a6238",PRINT2="#8a4a2c",back6=(p,k)=>{p.part(t=>t.poly([[-HALF2,-HIGH5],
[HALF2,-HIGH5],[HALF2-2,-HIGH5-4*k],[2-HALF2,-HIGH5-4*k]],mix(INSIDE,INK,.2))),p.part(t=>t.rect(2-HALF2,-HIGH5-1,HALF2*2-3,3,INSIDE))},flap2=(p,s,k)=>{let x=s*(HALF2-1),out2=lerp2(
-9,9,k),low=lerp2(-1,7,k*k);p.part(t=>t.poly([[x,-HIGH5],[x+s*out2,-HIGH5-2+low],[x+s*(out2-3*k),-HIGH5+3+low],[x,-HIGH5+5]],s<0?PALE2:DARK3))},front2=(p,wide2)=>{p.part(t=>{for(let y=-HIGH5;y<=
0;y++){let b=HALF2+Math.round(wide2*arc((y+HIGH5)/HIGH5));t.rect(-b,y,b*2+1,1,y===-HIGH5?PALE2:CARD2),t.rect(-b,y,3,1,PALE2),t.rect(b-5,y,6,1,DARK3)}t.rect(-HALF2,0,HALF2*2+1,1,DARK3)}),
p.rect(-22,-16,9,1,PRINT2),p.rect(-22,-14,6,1,PRINT2),p.rect(15,-17,1,4,PRINT2),p.rect(14,-16,3,1,PRINT2),p.rect(12,-13,7,1,PRINT2)},hole=(p,x,k)=>{k>0&&p.part(t=>t.ell(x,HOLE,5.6*
k,4.9*k,"#3a2430"),"#7a5230")},mouse=(p,crew2,x,y,o)=>{let m=crew2(o);stick(p,m.px,m.w,Math.round(x)-(m.w>>1),Math.round(y)+2-m.h,!1)},peeks=(p,crew2,x,up,o)=>{let m=crew2(o);for(let i=0;i<
m.px.length;i++){let u=i%m.w-(m.w>>1),v=Math.floor(i/m.w)+1-m.h+5+Math.round((1-up)*9);m.px[i]&&(u/5.4)**2+(v/4.7)**2<=1&&p.put(x+u,HOLE+v,m.px[i])}},flat=(p,y)=>{p.part(t=>{t.rect(
-HALF2,y-3,HALF2*2+1,3,CARD2),t.rect(-HALF2,y-3,HALF2*2+1,1,PALE2),t.rect(HALF2-5,y-2,6,2,DARK3)})},DOWN5=.08,UP=.92,HEAVES2=[.28,.35,.42],THROW3=[.5,.6],PUNCH=[.64,.69,.74],LEAVE=[
.79,.82,.85],deep3=t=>26-HEAVES2.reduce((n,a)=>n+26/3*ease3(ramp(t,a,a+.045)),0),walks=(t,i,from,f)=>{let x=HOLES[i],side2=Math.sign(x-from)||1,edge3=side2>0?-x:x,a=DOWN5+(edge3+15)*
.0012,run2={f:f+i*2,runs:!0};if(t<a+.09)return[lerp2(from,x,ramp(t,DOWN5,a+.09)),0,{...run2,dir:side2}];if(t<a+.13){let k2=ramp(t,a+.09,a+.13);return[x,14*k2*k2-7*arc(k2),{arms:!0}]}
if(t<HEAVES2[0])return null;if(t<THROW3[0])return[x,deep3(t),{arms:!0,low:HEAVES2.some(h=>t>h&&t<h+.02)}];if(t<THROW3[1])return[x,0,{arms:t<.56,low:t>.57}];if(t<LEAVE[i])return null;
let k=ramp(t,LEAVE[i],LEAVE[i]+.035),land2=x+(from-x)*.3;return k<1?[lerp2(x,land2,k),lerp2(-HIGH5,0,k*k)-9*arc(k),{arms:!0}]:[lerp2(land2,from,ramp(t,LEAVE[i]+.035,UP)),0,{...run2,
dir:-side2}]},coming7=({t,f,bird:crew2})=>{let s=ramp(t,...THROW3),open=ease3(ramp(t,.61,.66)),unfolds=ramp(s,.15,.55),y=-24*arc(s)-lerp2(10,0,s),there=t>=THROW3[1],goes=[0,1,2].map(
i=>crew2?.from&&t>DOWN5&&t<UP&&walks(t,i,crew2.from[i],f)),on2=(p,l)=>l.forEach(m=>m&&mouse(p,crew2.draw,...m)),card=p=>{if(t<HEAVES2[0])return;if(t<THROW3[0])return flat(p,deep3(t)-
9);if(there)return front2(p,0);if(unfolds<=0)return flat(p,y);let h=Math.max(4,Math.round(HIGH5*unfolds));p.part(q=>{q.rect(-HALF2,y-h,HALF2*2+1,h,CARD2),q.rect(-HALF2,y-h,3,h,PALE2),
q.rect(HALF2-5,y-h,6,h,DARK3),q.rect(-HALF2,y-h,HALF2*2+1,1,PALE2)})},out2=i=>t>=LEAVE[i];return{far:picture4(p=>{there&&back6(p,open),on2(p,goes.filter((m,i)=>m&&!out2(i)))}),near:picture4(
p=>{if(card(p),there){for(let k of[-1,1])flap2(p,k,open);HOLES.forEach((x,i)=>{let k=ramp(t,PUNCH[i],PUNCH[i]+.012);hole(p,x,k),crew2?.from&&k>=1&&!out2(i)&&peeks(p,crew2.draw,x,ramp(
t,PUNCH[i]+.012,PUNCH[i]+.03),{happy:!0});let b=ramp(t,PUNCH[i],PUNCH[i]+.05);if(b>0&&b<1)for(let n=0;n<5;n++)p.rect(x+(hash(n+i*5)*2-1)*14*b,HOLE-12*arc(b)*hash(n*3+i)+6*b,2,1,n%2?
PALE2:CARD2)});let d=ramp(t,THROW3[1],THROW3[1]+.05);if(d<1)for(let k of[-1,1])for(let n=0;n<3;n++)p.rect(k*(HALF2+2+(4+n*3)*d),-n*2*d,2,1,d<.6?"#ffffffcc":"#ffffff77")}on2(p,goes.
filter((m,i)=>m&&out2(i)))})}},BOX3={ends:[36,36],wall:HIGH5-2,hop:34,seats:[{x:0,up:2},{x:34,beside:!0,dir:-1}],hit:[-HALF2,-HIGH5,HALF2,1],sound:"rustle",ms:{in:MS6,out:5600},cues:{
in:[[600,"patter"],[1500,"eek"],...HEAVES2.map(a=>[a*MS6,"scrape"]),[THROW3[0]*MS6,"heave"],[THROW3[1]*MS6,"thump"],[THROW3[1]*MS6+200,"unfold"],...PUNCH.map(a=>[a*MS6,"pop"]),[LEAVE[2]*
MS6+150,"patter"]],out:[[450,"patter"],[900,"hop"],[2200,"heave"],[2800,"rustle"],[3200,"scrape"],[3650,"scrape"],[4900,"patter"]]},loop:LOOP7,knows:spot2=>{let o=spot2.owner;return spot2.
has(o)&&!spot2.hops.length?{key:Object.values(o.player.dress).join(),draw:q=>o.pack.crew([{x:0,i:0}],q,o.player.dress)}:null},calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3,still3)=>{
let k=p.dir*-p.pack.faces<0?1:-1,from=p.pack.spot.staff.map(x=>far3+k*x),l=k>0?from:[...from].reverse(),dress=p.player.dress;return{bird:()=>still3()&&{from:l,draw:o=>p.pack.crew([
{x:0,i:0}],{f:0,...o},dress)}}},pic:s=>{if(s.k)return coming7(s);let{knows:m,f,asleep:asleep2}=s;return{far:picture4(p=>back6(p,1)),near:picture4(p=>{front2(p,m?2:0);for(let k of[-1,
1])flap2(p,k,1);HOLES.forEach((x,i)=>{hole(p,x,1);let n=(f+i*17)%LOOP7;m&&peeks(p,m.draw,x,1,{f:0,shut:asleep2||n<1,gx:asleep2?0:n>20&&n<30?1:n>34&&n<42?-1:0})})})}}};var LEFT2=-41,RIGHT=41,AT7=[4,-12],LOOP8=24,MS7=6200,FLOWERS=[[-22,"#ff8fa8"],[-16,"#ffd45e"],[20,"#ffd45e"],[32,"#ff8fa8"]],lawn=(p,to)=>p.part(t=>{for(let x=LEFT2;x<=to;x++){let h=4+
hash(x)*1.4;t.rect(x,-h,1,h+1,hash(x*3)>.6?"#7cc864":"#5fae50")}}),path=(p,to)=>{to<-11||p.part(t=>{for(let x=-11;x<=Math.min(7,to);x++)t.rect(x,-2,1,3,(x+30)%6===0?"#9a94a4":"#c4b\
ccc")})},tree=(p,sway)=>{p.part(t=>{t.rect(27,-24,3,22,"#7a5638"),t.rect(27,-24,1,22,"#a67c52")}),p.part(t=>crown(t,28+sway,-32,11,"#4f9f4a",2,.95));for(let[x,y]of[[23,-34],[31,-37],
[29,-28],[35,-30]])p.ell(x+sway,y,1.2,1.2,"#e2495b")},letterbox=p=>{p.part(t=>t.rect(-37,-24,2,24,"#8a5f3c")),p.part(t=>{t.rect(-43,-31,13,8,"#3f86c0"),t.rect(-43,-31,13,1,"#8ed0f4"),
t.rect(-32,-30,2,7,"#2b5f90")}),p.part(t=>{t.rect(-30,-35,1,6,"#e2495b"),t.rect(-30,-35,3,2,"#e2495b")}),p.rect(-40,-28,6,1,"#1c3a60")},fence=([a,b])=>p=>{p.part(t=>{t.rect(a,-10,b-
a,2,"#f6f1f4"),t.rect(a,-5,b-a,2,"#d5cfe0")});for(let x=a;x<=b-3;x+=6)p.part(t=>{t.rect(x,-13,3,14,"#ffffff"),t.rect(x+2,-12,1,13,"#cfc8da"),t.put(x+1,-14,"#ffffff")})},flower=(p,x,c,k)=>{
if(k<=0)return;let top2=Math.round(-12-7*k);if(p.rect(x,top2+2,1,-11-top2,"#3f8449"),k<.6)return p.part(t=>t.rect(x,top2,1,2,mix(c,"#3f8449",.4)));p.part(t=>{t.rect(x-1,top2,3,1,c),
t.rect(x,top2-1,1,3,c)}),p.put(x,top2,"#fff6ea")},hole2=(p,x)=>{p.rect(x,-14,1,2,"#3f8449");for(let i=0;i<4;i++)p.put(x-2+i*1.4,-11+hash(x+i)*8,"#7a5230");p.part(t=>t.rect(x-2,-1,5,
2,"#7a5230"))},flowers=(p,grown2)=>FLOWERS.forEach(([x,c],i)=>{let k=grown2(i);k!==null&&(k>0?flower(p,x,c,k):hole2(p,x))}),roll2=(p,x,r,y=-r)=>{p.part(t=>{t.ell(x,y,r+.35,r+.35,"#\
5fae50"),r>2.5&&t.ell(x,y,r-1.4,r-1.4,"#a07850"),r>4&&t.ell(x,y,r-3,r-3,"#5fae50")})},THROWN=[.06,.13],ROLLED=.6,coming8=({t,at:at4})=>{let[x0,y0]=at4||[-60,-12],air=ramp(t,...THROWN),
k=ramp(t,THROWN[1]+.03,ROLLED),x=Math.round(lerp2(LEFT2,RIGHT,k)),up=v=>{let when=THROWN[1]+.03+(ROLLED-THROWN[1]-.03)*clamp01((v-LEFT2)/(RIGHT-LEFT2))+.05,n=ramp(t,when,when+.07);
return n<=0?0:ease3(n)+.12*arc(n)};return{far:picture4(p=>{air<1||(stands2(p,up(28),q=>tree(q,0)),lawn(p,x))}),near:picture4(p=>{air>0&&air<1&&roll2(p,lerp2(x0,LEFT2,air),6,lerp2(y0,
-6,air*air)-6*arc(air)),!(air<1)&&(path(p,x),stands2(p,up(-26),fence([-40,-14])),stands2(p,up(26),fence([12,40])),stands2(p,up(-37),letterbox),flowers(p,i=>ease3(ramp(t,.76+i*.04,.84+
i*.04))||null),k<1&&roll2(p,x,lerp2(6,1.5,k)))})}},GARDEN={ends:[44,42],wall:13,hop:26,side:-1,seats:[{x:-1,up:2,own:!0,dir:-1},{x:46,beside:!0,dir:-1},{x:-50,beside:!0,dir:1}],hit:[
-44,-13,41,1],sound:"rustle",ms:{in:MS7,out:4800},cues:{in:[[400,"whoosh"],[820,"thump"],[1100,"rustle"],[1500,"pop"],[2100,"pop"],[3300,"pop"],[3700,"rustle"],[4900,"pop"],[5200,"\
pop"],[5500,"pop"]],out:[[300,"pop"],[900,"pop"],[1900,"rustle"],[2600,"pop"],[3300,"pop"],[4200,"whoosh"]]},loop:LOOP8,tease:{by:"gus",plays:"snap",times:3,at:9,x:32,when:s=>s.mood!==
"bare",mood:"bare",cue:"pop"},tends:{plays:"garden",at:.5,mood:""},calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3)=>({at:[far3-Math.sign(far3)*AT7[0],AT7[1]]}),pic:s=>s.
k?coming8(s):{far:picture4(p=>{tree(p,s.low?0:Math.round(.7*Math.sin(s.f/LOOP8*Math.PI*2))),lawn(p,RIGHT)}),near:picture4(p=>{path(p,RIGHT),fence([-40,-14])(p),fence([12,40])(p),letterbox(
p),flowers(p,i=>s.mood==="bare"?i<2?1:0:1)})}};var WIDE4=42,DEEP4=5,LINE5=-3,LOOP9=24,LEN=128,MS8=LEN/16*1e3,GOES2=96/16*1e3,TAPS=[10,20,30],LETS=[57,81,105],FLIES=9,at0=f=>f/LEN,BILL=26,FROM=[1,-26],reeds=[piece3(p=>{for(let[x,
h,head2]of[[-3,32,1],[2,40,1],[6,29,0],[9,36,1]])reed(p,x,18,h,head2);for(let[x,k]of[[0,-7],[5,8],[9,5]])blade(p,x,18,k)},44),piece3(p=>{for(let[x,h,head2]of[[1,26,1],[-3,20,0]])reed(
p,x,18,h,head2);for(let[x,k]of[[-1,7],[0,-6]])blade(p,x,18,k)},44)];function reed(p,x,y,h,head2){p.part(t=>t.rect(x,y-h,1,h,"#5f8f3e")),head2&&p.part(t=>{t.rect(x-1,y-h-1,3,8,"#7a4\
a30"),t.rect(x-1,y-h-1,1,8,"#a86c44")})}function blade(p,x,y,k){p.part(t=>{for(let j=0;j<22;j++)t.rect(x+k*(j/22)**2,y-2-j,j>16?1:2,1,j%2?"#6fae4a":"#5a963e")})}var STANDS3=[[27,-18],
[-37,-18]],STONES2=[-43,-38,39,43],pebble=piece3(p=>stone(p,0,3,7,5,"#a09cac"),9),LILIES=[[-28,-1,5],[15,0,4],[25,0,6]],lily=(p,[x,y,w],k)=>{k<=0||(w=Math.max(1,Math.round(w*k)),p.
part(t=>{t.ell(x,y,w,1.6,"#6fbf5a"),t.rect(x-w+1,y-1,w,1,"#a0e088")},"#2f6b3a"))},flower2=(p,k)=>{if(k<=0)return;let w=Math.round(1+2*k);p.part(t=>{t.poly([[25-w,-2],[25+w,-2],[25,
-3-4*k]],"#ff8fa8"),t.rect(24,-4,2,2,"#ffd0dc")},"#a83a62")},water=(p,x0,x1,half2,f,low=0)=>{let mid=(x0+x1)/2,w=(x1-x0)/2;if(w<1.5)return;let k=Math.min(1,w/20),part4=(t,more,c)=>{
let a=w+more*(more<0?5:2),b=DEEP4*k+more;for(let y=Math.ceil(-b);y<=b;y++){if(half2<0?y>0:y<0)continue;let r=Math.round(a*Math.sqrt(Math.max(0,1-(y/b)**2)));r>0&&t.rect(mid-r,LINE5+
y,r*2,1,typeof c=="function"?c(y):c)}};p.part(t=>part4(t,1,"#7a9a4a"),"#3f5a2a"),low&&part4(p,0,"#8a6a48"),part4(p,-2*low,y=>y<-2?"#3478b8":y<1?"#4a96d0":"#5fb8e0");let wide2=w-5-9*
low,deep4=DEEP4-2*low;for(let i=0;i<12*k;i++){let u=hash(i*3+5)*2-1,v=half2*(i%3)*deep4/3.4,s=Math.round(1.5*Math.sin((f/LOOP9+hash(i))*Math.PI*2)),long=3+Math.round(hash(i*7)*6);Math.
abs(u)*wide2+long<wide2*Math.sqrt(Math.max(0,1-(v/deep4)**2))&&p.rect(mid+u*wide2+s,LINE5+v,long,1,i%4?"#8edaf4":"#e2f8ff")}},drops3=(p,x,y,k)=>{if(!(k<=0||k>=1))for(let i=0;i<6;i++){
let a=(i/5-.5)*2;p.rect(x+a*(3+11*k),y-(9+5*(i%2))*arc(k),1,2,i%2?"#7cc7ff":"#d8f0ff")}},wells=(p,f)=>{for(let i=0;i<5;i++){let k=(f/LOOP9*3+i/5)%1;p.rect(-16+i*11%26,LINE5+2-5*k,1+
(k>.5),1+(k>.5),k>.5?"#e2f8ff":"#8edaf4")}},hop3=(since2,high=3)=>since2>0&&since2<.03?high*arc(since2/.03):0,coming9=({t,f,at:at4,level=0})=>{let[x0,y0]=at4||[60,-2],side2=Math.sign(
x0)||1,grown2=TAPS.reduce((n,a2)=>n+ease3(ramp(t,at0(a2),at0(a2+7)))/TAPS.length,0),low=level,edge3=side2*WIDE4,to=edge3-side2*2*WIDE4*grown2,a=Math.min(edge3,to),b=Math.max(edge3,
to),flight3=(n,x,y,high,late2=0)=>{let from=at0(LETS[n]+late2),k=ramp(t,from,from+at0(FLIES));if(t<from)return null;let s=x0-side2*(n<2?FROM[0]+10:FROM[0]+3),h=y0+FROM[1]-(n<2?14:0);
return{x:lerp2(s,x,k),y:lerp2(h,y,k*k)-high*arc(k),k,since:t-from-at0(FLIES)}},order2=[0,1].map(i=>flight3(i,STANDS3[i][0],STANDS3[i][1],16)),up=i=>ease3(ramp(t,.89+i*.03,.94+i*.03));
return{far:picture4(p=>{grown2>0&&water(p,a,b,-1,f,low),order2.forEach((q,i)=>{if(!q)return;let turn2=q.k<1?-side2*lerp2(.62,Math.PI*2,ease3(q.k)):0;reeds[i](p,q.x,q.y-hop3(q.since),
turn2),drops3(p,STANDS3[i][0],LINE5,ramp(q.since,0,.05))})}),near:picture4(p=>{grown2>0&&water(p,a,b,1,f,low);for(let n of TAPS)drops3(p,x0,0,ramp(t,at0(n),at0(n+9)));for(let n of LETS)
drops3(p,x0,0,ramp(t,at0(n-21),at0(n-12))),drops3(p,x0,0,ramp(t,at0(n-11),at0(n-2)));LILIES.forEach((l,i)=>lily(p,l,up(i))),flower2(p,ease3(ramp(t,.96,1))),STONES2.forEach((x,i)=>{
let q=flight3(2,x,1,14+i*3,i*1.5);q&&pebble(p,q.x,q.y-hop3(q.since))})})}},POND={ends:[47,47],wall:2,hop:24,seats:[{x:0,up:3,shared:-14},{x:22,up:1},{x:-47,beside:!0,dir:1},{x:47,beside:!0,
dir:-1}],hit:[-46,-9,46,1],sound:"splash",ms:{in:MS8,out:GOES2},cues:{in:[...TAPS.map(f=>[f,"drip"]),...LETS.flatMap((f,i)=>[[f-20,"splash"],[f,"whoosh"],...i<2?[[f+FLIES,"rustle"]]:
[0,1,2,3].map(n=>[f+FLIES+n*1.5,"step"])]),[116,"bubbles"],[124,"pop"]].sort((a,b)=>a[0]-b[0]).map(([f,c])=>[f*MS8/LEN,c]),out:[[300,"pop"],...[...LETS].reverse().map(f=>[(LEN-f)*GOES2/
LEN,"rustle"]),...[...LETS].reverse().map(f=>[(LEN-f+20)*GOES2/LEN,"splash"]),...[...TAPS].reverse().map(f=>[(LEN-f-6)*GOES2/LEN,"slurp"])].sort((a,b)=>a[0]-b[0])},loop:LOOP9,tease:{
by:"gus",plays:"drink",times:1,at:[14,40],x:33,when:s=>s.mood!=="low",mood:"low",cue:"slurp"},flows:{low:"low",down:700,up:2400,steps:8},tends:{plays:"dabble",at:.4,mood:""},calls:(p,k)=>({
id:p.pack.spot.unpacks[k],cycles:1}),with:(p,far3)=>({at:[far3-Math.sign(far3)*BILL,-1]}),pic:s=>{if(s.k)return coming9(s);let low=s.level||0;return{far:picture4(p=>{water(p,-WIDE4,
WIDE4,-1,s.f,low),reeds.forEach((r,i)=>r(p,...STANDS3[i],s.low?0:.015*Math.round(Math.sin(s.f/LOOP9*Math.PI*2+i))))}),near:picture4(p=>{water(p,-WIDE4,WIDE4,1,s.f,low),low&&s.mood!==
"low"&&wells(p,s.f),LILIES.forEach(l=>lily(p,l,1)),flower2(p,1);for(let x of STONES2)pebble(p,x,1)})}}};var WIDE5=46,STAND2=-25,LOOP10=24,LEN2=144,MS9=LEN2/16*1e3,GOES3=108/16*1e3,LETS2=[38,88,126],ROLLS=[46,62],FLIES2=9,RED3="#c84a58",TEAL="#3f7f8c",GOLD6="#ffc83d",CREAM="#f1e3c4",WOOD3="\
#8a5f3c",rug=(p,from=-WIDE5)=>{p.part(t=>{for(let j=0;j<=4;j++){let w=40+j*1.5;for(let x=Math.max(-w,from);x<=w;x++){let k=Math.abs(x)%14;t.put(x,-3+j,Math.abs(x)>w-4?CREAM:k<3?GOLD6:
k<7?RED3:TEAL)}}for(let j=0;j<=4;j+=2)from<=-WIDE5&&t.rect(-44-j,-3+j,3,1,CREAM),t.rect(41+j,-3+j,3,1,CREAM)})},roll3=(p,x,y,r,turn2)=>p.part(t=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=
r;i++){let d=Math.hypot(i,j);if(d>r+.3)continue;let ring2=((d+(Math.atan2(j,i)+turn2)/Math.PI*1.5)%3+3)%3;t.put(x+i,y+j,ring2<1?CREAM:ring2<2?RED3:TEAL)}}),MID2=25,pole3=(p,x,y)=>{
y+=MID2,p.part(t=>{t.rect(x-1,y-50,3,49,WOOD3),t.rect(x-1,y-50,1,49,"#c99a63");for(let[c,d]of[[WOOD3,-1],["#6e4530",0]])for(let s of[-1,1])t.line([[x+s*9-(s>0?1:0),y+d],[x+s,y-6+d]],
c)}),p.part(t=>{t.rect(x-10,y-41,2,4,"#a87044"),t.rect(x-10,y-38,21,2,WOOD3),t.rect(x+9,y-41,2,4,"#a87044")})},bare=piece3(p=>pole3(p,0,0),34),coat=piece3(p=>{p.part(t=>{for(let j=0;j<
21;j++){let w=5+j*.16;t.rect(-w,-10+j,w*2+1,1,"#4f6fa8"),t.rect(-w,-10+j,2,1,"#8fb0e0"),t.rect(w-2,-10+j,3,1,"#36507e")}}),p.rect(0,-9,1,20,"#36507e");for(let y of[-4,1,6])p.put(2,
y,"#ffd45e");p.part(t=>{t.rect(-5,-12,12,3,GOLD6),t.rect(-4,-10,3,10,GOLD6),t.rect(-4,-1,3,1,"#d99526")})},18),hat2=(p,x,y,a,askew)=>askew?tipped(p,x+4,y+2,a+.5):tipped(p,x,y,a),tipped=piece3(
p=>{p.part(t=>{t.rect(-8,0,16,2,"#5a4a5c"),t.rect(-5,-6,10,6,"#5a4a5c"),t.rect(-5,-6,2,6,"#8a7a8c")}),p.rect(-5,-2,10,1,"#e2495b")},14),HANGS4=-27,TOP5=-51,hop4=(since2,high=3)=>since2>
0&&since2<.03?high*arc(since2/.03):0,before=(p,x)=>({put:(u,v,c)=>u<x&&p.put(u,v,c)}),coming10=({t,x:x0=70,lips,has:has13,mood})=>{let f=t*LEN2,where=(n,[u,v],[x,y],high)=>{let from=LETS2[n],
k=ramp(f,from,from+FLIES2),[a,b]=lips(Math.min(f,from)),out3=ease3(ramp(f,from-16,from-6));return f<from-18||f<from&&!has13||out3<(n===1?.25:.3)?null:f<from?{x:x0+lerp2(n===1?18:4,
a+u,out3),y:lerp2(-16,b+v,out3),out:out3,k:0,since:0}:{x:lerp2(x0+a+u,x,k),y:lerp2(b+v,y,k*k)-high*arc(k),out:out3,k,since:t-(from+FLIES2)/LEN2}},r=6,r0=where(0,[-1,4],[WIDE5-4,-r],
4),out2=ease3(ramp(f,...ROLLS)),s=where(1,[0,0],[STAND2,-MID2],14),c=where(2,[-1,11],[STAND2,HANGS4],22),late2=s?.k===1?s.since:1,lean2=late2<.09?.16*Math.sin(late2*230)*(1-late2/.09):
0;return{far:picture4(p=>{if(out2>0){let x=lerp2(WIDE5-4,-WIDE5+2,out2),q=Math.round(lerp2(r,2,out2));rug(p,out2<1?x:-WIDE5),out2<1&&roll3(p,x,-q,q,out2*-14)}else r0&&roll3(p,r0.x,
r0.y-hop4(r0.since),r,0);if(s){let y=s.y-hop4(s.since,2),x=s.x+lean2*MID2,a=s.k===1?lean2:s.k>0?-s.k*Math.PI*2:-Math.PI/2*(1-ease3(ramp(s.out,.5,1))),q=s.out<1?before(p,x0+16):p;bare(
q,x,y,a),hat2(q,x+Math.sin(a)*26,y-Math.cos(a)*26,a,mood==="askew")}c&&coat(c.out<1?before(p,x0+16):p,c.x,c.y-hop4(c.since,2),c.k<1?.5*Math.sin(c.k*9)*(1-c.k):0)})}},COATS={ends:[48,
48],wall:0,hop:20,side:1,walks:!0,seats:[{x:9,up:0,own:!0,dir:-1},{x:48,beside:!0,dir:-1},{x:-48,beside:!0,dir:1},{x:48,beside:!0,dir:-1,next:1}],hit:[-WIDE5,-5,WIDE5,1],sound:"rus\
tle",ms:{in:MS9,out:GOES3},cues:{in:[[10,"rustle"],[LETS2[0]+FLIES2,"thump"],[ROLLS[0],"unfold"],[66,"rustle"],[LETS2[1],"whoosh"],[LETS2[1]+FLIES2,"knock"],[106,"rustle"],[LETS2[2],
"flap"],[LETS2[2]+FLIES2,"rustle"]].map(([f,c])=>[f*MS9/LEN2,c]),out:[[LETS2[2]+FLIES2,"rustle"],[LETS2[2]-8,"rustle"],[LETS2[1]+FLIES2,"pop"],[LETS2[1]-8,"rustle"],[ROLLS[1],"unfo\
ld"],[LETS2[0]-6,"rustle"]].map(([f,c])=>[(LEN2-f)*GOES3/LEN2,c])},loop:LOOP10,tease:{by:"gus",plays:"snap",times:1,at:9,x:-31,side:-1,when:s=>s.mood!=="askew",mood:"askew",cue:"kn\
ock"},tends:{plays:"confide",at:.72,mood:""},calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1}),with:(p,x,still3)=>({more:()=>({x,lips:p.pack.spot.lips,has:still3()})}),pic:s=>s.k?
coming10(s):{far:picture4(p=>{rug(p),bare(p,STAND2,-MID2),coat(p,STAND2,HANGS4),hat2(p,STAND2,TOP5,0,s.mood==="askew")})}};var TAU3=Math.PI*2,PAWS=10,REEL=26,LOOP11=24,IN=6400,OUT2=6800,COLOURS3=["#e2495b","#ffc83d","#6fbf5a","#6cc4ec","#b48cf0","#ff8a35","#f6a0d0"],EDGE2="#3a2c48",THROWS2=[.08,.21,.34,
.47,.6,.73],FLIES3=.1,WINDS=[.06,.2,.34,.48,.62,.76],WIND=.13,N4=THROWS2.length,cable2=(p,points,c,edge3=EDGE2)=>{let low=points.map(([x,y])=>[Math.round(x),Math.min(-1,Math.round(
y))]);p.part(t=>{for(let[x,y]of low)t.rect(x,y,2,2,c);for(let[x,y]of low)t.put(x,y,mix(c,"#ffffff",.5))},edge3)},bow=(r,y,deep4,off,k)=>{let l=[];for(let i=-r;i<=r;i+=.6)l.push([i+
off,y+Math.sqrt(1-(i/r)**2)*deep4-deep4*.6+Math.sin(i/6+k)*1.1]);return l},ring=(x,y,r)=>Array.from({length:64},(_,a)=>[x+Math.cos(a/10)*r,y+Math.sin(a/10)*r*.7]),FRONT=Array.from(
{length:24},(_,k)=>({y:-3-hash(k*3)*11,r:30+hash(k)*8,deep:3+hash(k*5)*4,off:(hash(k*7)-.5)*8,c:COLOURS3[k%7],k})).sort((a,b)=>b.y-a.y).map(q=>({c:q.c,l:bow(q.r,q.y,q.deep,q.off,q.
k)})),BACK=Array.from({length:12},(_,i)=>{let k=i+40;return{c:mix(COLOURS3[k%7],EDGE2,.3),l:bow(29+hash(k)*6,-10-i/12*7,-3-hash(k*5)*2,(hash(k*7)-.5)*6,k)}}),RINGS2=[[1,3,-5,6,COLOURS3[0]],
[3,-27,-8,6,COLOURS3[3]],[4,26,-8,7,COLOURS3[1]]],ends=p=>{let reach3=(x0,y0,x,y,high)=>Array.from({length:34},(_,k)=>[lerp2(x0,x,k/33),lerp2(y0,y,k/33)-high*Math.sin(k/33*3.14)]);
cable2(p,reach3(26,-9,40,-3,5),COLOURS3[4]),p.part(t=>{t.rect(40,-5,5,4,"#f1e3c4"),t.rect(40,-5,5,1,"#ffffff")}),p.rect(46,-5,2,1,"#8b8794"),p.rect(46,-3,2,1,"#8b8794"),cable2(p,reach3(
-27,-9,-41,-3,7),COLOURS3[2]),p.part(t=>t.ell(-43,-3,2.4,2.4,COLOURS3[2]))},kept2={},heap=n=>kept2[n]??={far:picture4(p=>BACK.slice(0,n*2).forEach(q=>cable2(p,q.l,q.c,mix(q.c,EDGE2,
.78)))),near:picture4(p=>{FRONT.slice(0,n*4).forEach(q=>cable2(p,q.l,q.c,mix(q.c,EDGE2,.78)));for(let[at4,x,y,r,c]of RINGS2)n>at4&&cable2(p,ring(x,y,r),c);n===N4&&ends(p)})},lay=(p,pic3)=>pic3&&
stick(p,pic3.px,pic3.w,-pic3.x,-pic3.y),sparks=(p,f)=>{for(let[i,s]of[[15,0],[19,9],[22,17]]){let{l}=FRONT[i],at4=(f+s)%LOOP11/LOOP11;for(let[d,c]of[[0,"#ffffff"],[.03,"#fff3b0"]]){
let[x,y]=l[Math.floor(Math.max(0,at4-d)*(l.length-1))];p.rect(Math.round(x),Math.min(-1,Math.round(y)),2,1,c)}}p.rect(-44,-4,2,2,f%LOOP11<LOOP11/2?"#e8ffd8":"#3f8449")},coming11=({
t,at:at4})=>{let n=THROWS2.filter(a=>t>=a+FLIES3).length;return{far:picture4(p=>lay(p,heap(n).far)),near:picture4(p=>{if(lay(p,heap(n).near),!at4)return;let side2=Math.sign(at4),x0=at4+
side2*PAWS;THROWS2.forEach((a,i)=>{let c=COLOURS3[i*3%7],up=ramp(t,a-.07,a),k=ramp(t,a,a+FLIES3);if(up>0&&k<=0&&cable2(p,Array.from({length:26},(_,j)=>[x0-5+j*.4,-9*up*arc(j/25)]),
c),k<=0||k>=1)return;let x=lerp2(x0,side2*6,k),y=lerp2(-6,-10,k)-34*arc(k),turn2=k*6*-side2;cable2(p,Array.from({length:46},(_,j)=>{let w=j/9+turn2,r=3+j/9;return[x+Math.cos(w)*r,y+
Math.sin(w)*r*.8]}),c)})})}},reel=(p,x,n,turn2,down2)=>{let y=-11+down2,low=(q,u,v,w,h,c)=>v<0&&q.rect(u,v,w,Math.min(h,-v),c);p.part(q=>{for(let s of[-1,1])for(let j=0;j<11;j++)low(
q,Math.round(x+s*(1+j*.6))-1,Math.round(y+j),2,1,"#8b8794")});let disc2=(r,c,edge3)=>{let fill2=q=>{for(let v=-r;v<=r;v++){let w=Math.round(Math.sqrt(r*r+r*.6-v*v));low(q,Math.round(
x)-w,Math.round(y)+v,w*2+1,1,c)}};edge3?p.part(fill2):fill2(p)};disc2(9,"#6a5fa0",!0),disc2(8,"#8d82c4");for(let i=n;i>0;i--)disc2(2+i,COLOURS3[(i-1)*3%7]);disc2(2,"#f1e3c4");for(let i=0;i<
3;i++){let a=turn2+i*TAU3/3;low(p,Math.round(x+Math.cos(a)*7),Math.round(y+Math.sin(a)*7),2,2,"#3a2c48")}},wound=({t,at:at4})=>{let n=N4-WINDS.filter(a=>t>=a+WIND*.3).length,side2=Math.
sign(at4||-1),x0=(at4||side2*70)-side2*REEL,down2=24*(1-ease3(ramp(t,0,.05))+ease3(ramp(t,.93,.99)));return{far:picture4(p=>lay(p,heap(n).far)),near:picture4(p=>{if(lay(p,heap(n).near),
!at4)return;WINDS.forEach((a,i)=>{let k=ramp(t,a,a+WIND);if(k<=0||k>=1)return;let c=COLOURS3[i*3%7],long=1-ramp(k,.3,1)**1.5,whip=6*Math.sin(k*26)*ramp(k,.3,.7),from=[x0,-20],to=[side2*
4,-4],l=[];for(let j=0;j<=44;j++){let v=j/44*long;l.push([lerp2(from[0],to[0],v),lerp2(from[1],to[1],v)-5*arc(v)+whip*v])}cable2(p,l,c);let[x,y]=l.at(-1);k>.35&&p.part(q=>q.rect(Math.
round(x)-1,Math.round(Math.min(-4,y))-1,4,4,"#f1e3c4"),INK)});let turned3=WINDS.reduce((s,a)=>s+ease3(ramp(t,a,a+WIND)),0);down2<23&&reel(p,x0,N4-n,-side2*turned3*TAU3*1.5,down2)})}},
WIRES2={ends:[44,44],wall:14,hop:30,seats:[{x:0,up:9,shared:-14},{x:21,up:10}],hit:[-40,-18,40,1],sound:"rustle",ms:{in:IN,out:OUT2},cues:{in:THROWS2.flatMap((a,i)=>[[a*IN,i%2?"who\
osh":"pop"],[(a+FLIES3)*IN,"rustle"]]),out:WINDS.flatMap(a=>[[a*OUT2,"whirr"],[(a+WIND)*OUT2,"clink"]])},loop:LOOP11,calls:(p,k)=>({id:p.pack.spot.unpacks[k],cycles:1,...k==="in"&&
{dir:-p.dir}}),with:(p,far3)=>({at:far3}),pic:s=>s.k==="in"?coming11(s):s.k?wound({...s,t:1-s.t}):{far:heap(N4).far,near:picture4(p=>{lay(p,heap(N4).near),s.low||sparks(p,s.f)})}};var GRAVITY3=2600,STAYS2=["nest","tap","sleep","thrown","held","leave"],KINDS2={tub:TUB2,camp:CAMP,lamp:LAMP,pool:POOL,wall:WALL2,cloud:CLOUD,garden:GARDEN,pond:POND,coats:COATS,box:BOX3,
wires:WIRES2},MOST2=2,PACE=150,PLAIN={ends:[22,22],wall:high=>high,hop:16,seats:[{x:0}],sound:"rustle"},NONE={w:1,h:1,px:new Uint32Array(1),x:0,y:0},arch=t=>t>0&&t<1?Math.min(1,6*t*
(1-t)):0,some2=([a,b])=>a+Math.random()*(b-a),raise=(p,z="")=>{p.inFront=z,p.root&&(p.root.style.zIndex=z)},Spot=class{constructor(world){this.world=world,this.clear()}clear(){this.
far?.remove(),this.near?.remove(),this.flies?.el.remove();let l=[...this.sat?.keys()||[]],mid=this.held||this.falls;for(let{p}of this.hops||[])raise(p);Object.assign(this,{on:!1,owner:null,
sat:new Map,hops:[],going:null,flies:null,mood:"",moodTill:0,teaser:null,drunk:1,level:0,flowed:0,flick:0,sinks:0,keeps:null,far:null,near:null,alt:0,v:0,yields:!1,held:!1,falls:null,
placed:!1,wish:null});for(let p of l)p.perch=0,raise(p),mid&&p.held&&this.spill(p)}get el(){return this.near}get c(){return this.front}get def(){return defOf(this.owner)}get inside(){
return[...this.sat.keys()].filter(p=>!this.seat(p).beside)}get sitter(){let l=this.inside;return l.includes(this.owner)?this.owner:l[0]||null}get hop(){return this.hops[0]||null}has(p){
return this.sat.has(p)}seat(p){return this.def.seats[this.sat.get(p)?.i??0]}spotOf(p){let s=this.seat(p);return s.beside?this.x+(this.sat.get(p)?.x??this.aside(p,s)):this.x+(s.shared!==
void 0&&this.inside.length>1?s.shared:s.x)*this.u}aside(p,s){let k=Math.sign(s.x),q=s.next&&[...this.sat].find(([,at4])=>at4.i===s.next);return(q?q[1].x+k*q[0].half*1.3:s.x*this.u)+
k*p.half*(q?1.05:.9)}get u(){return this.world.unit}get half(){return Math.max(...this.def.ends)*this.u}end(side2){return this.def.ends[side2<0?0:1]*this.u}wide(d=this.def){return(d.
ends[0]+d.ends[1]+10)*this.u}get surface(){return this.world.surface(this.key)}room(x,s,d=this.def){let[l,r]=s.pad||[0,0],[m,n]=d.ends,a=s.x0+l+(m+5)*this.u,b=s.x1-r-(n+5)*this.u;return a<
b?clamp3(x,a,b):(s.x0+s.x1)/2}fits(p){let s=p.ground,l=this.world.pets.filter(q=>!q.gone&&(q.heading||q.on)===s.key);return!s.hang&&l.reduce((n,q)=>n+q.half*1.7,this.wide(defOf(p)))<=
s.x1-s.x0}crowds(p,x,s){return this.on&&!this.sat.has(p)&&p!==this.owner&&this.key===s.key&&Math.abs(x-this.x)<(this.end(x-this.x)+p.half)*.8}lift(p){let{up,beside:beside4}=this.seat(
p);return beside4?0:up!==void 0?up*this.u:Math.min(p.pack.body.seat??6,this.high)*p.cell}lay(p,high,x){let w=this.world;this.clear();let near6=el("button","pxm-thing pxm-nest",w.layer);
Object.assign(this,{on:!0,owner:p,key:p.on||p.ground.key,high,near:near6,x:this.room(x,p.ground,defOf(p)),place:p.ground.place}),this.ground=p.ground,this.front=el("canvas","pxm-ar\
t",near6),this.far=el("canvas","pxm-extra pxm-nest",w.layer),this.far.ariaHidden="true",near6.ariaLabel=w.line(this.def.name),near6.onclick=()=>this.press(),near6.oncontextmenu=e=>{
e.preventDefault(),!this.held&&!this.falls&&this.call(q=>this.takeApart(q),!0)},carry(near6,{from:()=>!this.busy&&{x:this.x,y:this.y-this.alt},up:()=>this.lifted(),move:(x2,y)=>this.
moved(x2,y),down:()=>this.letGo()}),this.old=w.odds.t+NEST.old*60,this.back=w.odds.t+some2(NEST.away)*60,this.guest=w.odds.t+some2(NEST.empty)*60,this.shown=this.at=this.drawn="",this.
firm=null,this.show(),this.order()}show(){let d=this.def,w=this.world,{going:g}=this;if(d.build){if(this.shown===this.high)return;this.shown=this.high;let{far:far4,near:near7}=d.pic(
this.high);return this.paint({...d,...far4},{...d,...near7})}if(g){let t=Math.min(1,(w.last-g.t0)/d.ms[g.k]);this.shown="";let{far:far4,near:near7}=d.pic({k:g.k,t:g.k==="in"?t:1-t,
f:Math.floor((w.last-g.t0)/62),at:g.at,mood:this.mood,level:this.flow(),bird:g.bird?.(),...g.more?.()});return this.paint(far4,near7)}let low=!!w.calm()||this.owner.asleep,f=w.still?
0:Math.floor(w.last/PACE)%d.loop,flick=this.flick&&d.flicks?Math.round(6*arch((w.last-this.flick)/d.flicks.ms))/6:0,asleep2=!!this.owner.asleep,{mood,sinks}=this,level=this.flow(),
knows=d.knows?.(this),key=[low,f,mood,sinks,flick,asleep2,level,knows?.key].join();if(this.shown===key)return;this.shown=key;let kept4=d.kept??={},{far:far3,near:near6}=kept4[key]??=
d.pic({f,low,mood,sinks,flick,asleep:asleep2,level,knows});this.paint(far3,near6,!0)}flow(){let{flows}=this.def,{last,still:still3}=this.world;if(!flows)return 0;let to=this.mood===
flows.low?this.drunk:0,up=to<this.level,step=(up?flows.up:flows.down)/flows.steps;return still3?this.level=to:to===this.level?this.flowed=last:last-this.flowed>=step&&(this.flowed=
last,this.level=Math.round(this.level*flows.steps+(up?-1:1))/flows.steps),this.level}paint(far3,near6,idles){far3||=NONE,near6||=NONE,this.pics=[far3,near6],paint(this.far,far3.w,far3.
h,far3.px),paint(this.front,near6.w,near6.h,near6.px),this.drawn="",idles||(this.world.stirred=now())}press(){let p=this.sitter;this.held||this.falls||(p===this.owner?this.call(q=>this.
out(q),!0):!p||!this.def.tools?this.call(q=>this.enter(q)):this.call(null))}call(fn,soon=!1){let p=this.owner,w=this.world;if(w.touched=now(),this.wish=null,!(this.busy||!this.on)){
if(!this.reached(p)){fn&&soon&&this.fade();return}if(!w.free(p,soon)){this.wish={fn,soon,till:w.last+2e4};return}if(!fn){this.sitter&&this.sitter!==p&&w.together.prank("squatter",p);
return}p.go(()=>fn(p),"nest"),p.asked=!0}}get busy(){let{owner:o,sitter:p}=this;return!!(this.hops.length||this.keeps||this.falls||this.going||o.busy&&this.def.apart&&o.player.id===
this.def.apart||p&&this.inside.some(p2=>p2.gone||p2.side||p2.leaving||["secret","group"].includes(p2.busy)))}tips(word){let{name}=this.owner.pack,p=this.sitter;return[word(p===this.
owner?"nestOut":p&&this.def.tools?"nestBack":"nestIn",{name}),word("nestPack",{name}),word("nestDrag")]}box(){let r=this.near.getBoundingClientRect(),l=this.inside;return l.length?
{left:r.left,right:r.right,bottom:r.bottom,top:Math.min(r.top,...l.map(p=>r.bottom-p.perch-p.high))}:r}lifted(){let w=this.world,o=this.owner,l=this.inside;w.touched=now();for(let p of[
...this.sat.keys()])l.includes(p)||this.leaves(p);this.y-=this.alt,Object.assign(this,{held:!0,key:"",alt:0,v:0,lost:0,wish:null}),this.noise(.8);for(let p of l)p.hush(),p.go(async()=>{
Object.assign(p,{held:!0,air:!0,on:"",hopped:""}),p===o?this.rest(p):p.loop(p.pick("scared")),await NEVER},"held");!l.includes(o)&&!o.busy&&w.free(o)&&!o.roof&&o.go(async()=>{face(
o,this),this.grumble(o),await o.glance("notice")},"moment")}grumble(p){this.def.moved&&p.say(this.world.line(one(this.def.moved)),null,1800)}moved(x,y){this.held&&(Object.assign(this,
{x,y}),this.follow(),this.world.wake())}follow(){for(let p of this.inside)Object.assign(p,{x:this.spotOf(p),y:this.y-p.perch})}noise(loud){this.world.sounds.effect(this.def.sound,{
by:this.owner,x:this.x,loud})}below(){let l=this.world.standing(this.owner).filter(s=>s&&!s.hang),wide2=l.filter(s=>s.x1-s.x0>=this.wide()),off=s=>Math.max(s.x0-this.x,this.x-s.x1,
0);return wide2.filter(s=>!off(s)&&s.y>=this.y-3).sort((a,b)=>a.y-b.y)[0]||(wide2.length?wide2:l).sort((a,b)=>off(a)-off(b)||Math.abs(a.y-this.y)-Math.abs(b.y-this.y))[0]}letGo(){if(!this.
held&&!this.falls)return;let w=this.world,s=this.below();if(!s)return this.fade();let high=Math.max(0,s.y-this.y);Object.assign(this,{held:!1,placed:!0,key:s.key,ground:s,place:s.place,
falls:{t0:w.last,ms:w.still?1:Math.max(90,Math.sqrt(2*high/GRAVITY3)*1e3),x:this.x,y:this.y,high}}),this.makeRoom(s)}makeRoom(s){let w=this.world,x=this.room(this.x,s);if(!w.still)
for(let q of w.pets){let far3=this.end(q.x-x)+q.half+4*this.u;if(q===this.owner||this.sat.has(q)||q.key!==s.key||Math.abs(q.x-x)>far3*(this.def.build?.8:1)||!w.free(q,!0))continue;
let[a,b]=q.range(s),k=q.x<x?-1:1,o=this.owner,stands4=v=>o.key===s.key&&!this.sat.has(o)&&Math.abs(v-o.x)<(o.half+q.half)*.8,to=[x+k*far3,x-k*far3].find(v=>v>=a&&v<=b&&!stands4(v));
to!==void 0&&q.go(async()=>{await q.walk(to),face(q,this)},"moment")}}ride(){this.falls?this.falling():this.held&&this.follow()}falling(){let w=this.world,f=this.falls,s=this.surface;
if(!s)return this.letGo();let k=Math.min(1,(w.last-f.t0)/f.ms);if(this.x=lerp(f.x,this.room(f.x,s),Math.min(1,k*1.5)),this.y=lerp(f.y,s.y,f.high?k*k:k),this.follow(),k<1)return;this.
falls=null,this.ground=s,this.noise(f.high>60?1:.6);let{t}=w.odds;if(!this.inside.length){this.back=Math.min(this.back,t+some2(NEST.looks));return}for(let p of this.inside){Object.
assign(p,{held:!1,air:!1,on:s.key,stood:s.key,wasY:s.y});let at4=this.sat.get(p);at4.till=Math.max(at4.till,t+30),f.high>60&&p.wobble(Math.min(.6,f.high/700)),p.stay(),p.go(async()=>{
p===this.owner?(this.rest(p),this.grumble(p)):p.loop(p.pick(f.high>200?"scared":"quiet")),await p.wait(1200)},"nest")}}spill(p){Object.assign(p,{held:!1,air:!1}),!p.dead&&p.go(async()=>{
await p.fall(0,0,null,1/0),p.stay(),await p.back()},"drop")}reached(p){return p.key===this.key||this.world.reach(p).some(s=>s.key===this.key)}order(){if(this.solid(),this.held||this.
falls){let z2=this.sitter?this.sitter.tier??2:5;this.at="",this.far.style.zIndex=this.near.style.zIndex=z2;return}let{hops,high,def}=this,wall2=typeof def.wall=="function"?def.wall(
high):def.wall,l=this.inside;for(let h of hops)h.p.y<=this.y-wall2*this.u&&(h.inside=h.into),!h.into&&Math.abs(h.p.x-this.x)>this.end(h.p.x-this.x)+h.p.half&&(h.inside=!1),!h.into&&
h.p.y>this.y-this.alt-3*this.u&&(h.inside=!1),h.inside&&!l.includes(h.p)&&l.push(h.p);let all2=[...l,...hops.map(h=>h.p).filter(p=>!l.includes(p))],z=all2.length?Math.max(...all2.map(
p=>p.tier??2)):1,ahead=all2.length>1?all2.filter(p=>p!==this.owner||!l.includes(p)):[],{teaser}=this;teaser&&!all2.includes(teaser)&&ahead.push(teaser);let how=[all2.map(p=>p.id),l.
length,z,teaser?.id].join();if(how!==this.at){this.at=how;for(let p of this.raised||[])ahead.includes(p)||raise(p);for(let p of ahead)raise(p,z+(l.includes(p)?1:2));if(this.raised=
ahead,this.far.style.zIndex=z,this.near.style.zIndex=l.length&&ahead.some(p=>l.includes(p))?z+1:z,all2.length){let row3=[...all2].sort((p,q)=>p.root.compareDocumentPosition(q.root)&
4?-1:1),last=row3.filter(p=>l.includes(p)).at(-1);row3[0].root.before(this.far),last?last.root.after(this.near):row3[0].root.before(this.near)}else for(let e of[this.near,this.far])
this.world.layer.prepend(e)}}solid(){let no=!this.held&&this.busy;no!==this.firm&&(this.near.style.pointerEvents=(this.firm=no)?"none":"")}put(){let u=this.u,d=this.def,hide=!this.
surface&&this.lost&&this.world.last-this.lost>250,feet=this.owner.pack.feet.x,x=crisp(this.x-feet*u)+feet*u,base=this.y-this.alt,hit=typeof d.hit=="function"?d.hit(!!this.sitter):d.
hit,key=[x,base,u,!!hide,hit].join();if(key===this.drawn&&this.near.style.transform)return;key!==this.was&&(this.world.stirred=now()),this.drawn=this.was=key;let[far3,near6]=this.pics,
at4=(px,py)=>`translate(${x+px*u}px,${crisp(base-py*u)}px)`,[m,n,r,b]=hit||[];this.far.style.transform=at4(-far3.x,far3.y),hit?(Object.assign(this.near.style,{width:(r-m)*u+"px",height:(b-
n)*u+"px",transform:at4(m,-n)}),this.front.style.transform=`translate(${(-near6.x-m)*u}px,${(-near6.y-n)*u}px)`,Object.assign(this.front.style,{position:"absolute",left:0,top:0,pointerEvents:"\
none"})):this.near.style.transform=at4(-near6.x,near6.y);for(let e of[this.far,this.near])e.style.visibility=hide?"hidden":"",e.style.opacity=hide?"0":"";this.far.style.width=far3.
w*u+"px",this.front.style.width=near6.w*u+"px"}slide(key,to){this.on&&key===this.key&&(this.x=to(this.x,this.half+5*this.u))}step(dt){if(!this.on)return;let w=this.world,s=this.surface;
if(this.owner.dead&&!w.pets.some(q=>q.id===this.owner.id))return this.fade();if(this.held||this.falls){for(let p of this.inside)(p.dead||!p.held)&&(p.perch=0,this.sat.delete(p));return this.
show(),this.order(),this.put()}if(s&&w.settings.places.includes(s.place))this.lost=0,this.ground=s,this.y=s.y,this.x=this.room(this.x,s);else if(this.lost||=w.last,w.last-this.lost>
250&&(s||!this.ground?.el?.getClientRects().length)&&!this.loose())return;if(this.alt>0&&(this.v+=GRAVITY3*dt,this.alt=Math.max(0,this.alt-this.v*dt),this.alt||(this.v>160&&this.noise(
.8),this.v=0)),this.arrives(),this.flying(),!this.on)return;for(let p of[...this.sat.keys()]){let seat=this.seat(p),x=this.spotOf(p);if(p.held||p.air||p.dead||p.gone||p.on!==this.key||
seat.beside&&Math.abs(p.x-x)>14*this.u)this.release(p);else if(!seat.beside){let step=45*this.u*dt;p.x=Math.abs(p.x-x)<=Math.max(step,.5)||w.still?x:p.x+Math.sign(x-p.x)*step,p.perch=
this.lift(p)+(this.springs(p)?this.bounces(p):0)}}this.sinks&&!this.inside.some(p=>this.springs(p))&&(this.sinks=0),this.teaser&&this.teaser.busy!=="act"&&(this.teaser=null),this.moodTill&&
w.last>this.moodTill&&this.settles(),this.tended(),this.hops=this.hops.filter(h=>{let over6=h.p.dead||!(h.p.air||h.p.held)&&now()-h.t0>60;return over6&&!this.sat.has(h.p)&&raise(h.
p),!over6});let o=this.owner;this.sat.has(o)&&this.def.build&&this.high<this.def.rim&&o.busy==="nest"&&w.last-(this.grew||0)>160&&(this.grew=w.last,this.high=this.high<3?3:this.high+
1,w.sounds.effect("rustle",{by:o,x:this.x,loud:.4}),o.perch=this.lift(o)),this.show(),this.order(),this.put()}springs(p){return this.def.bounces&&p!==this.owner&&!this.seat(p).beside}bounces(p){
let w=this.world,high=this.def.bounces,at4=this.sat.get(p),ms=w.last-(at4.t0??=w.last),n=Math.floor(ms/640),k=ms%640/640,round7=n%18;if(w.still||w.calm()||p.busy!=="nest"||p.asleep||
round7>6)return this.sinks=0,at4.n=n,0;at4.n!==n&&(at4.n=n,w.sounds.effect("boing",{by:p,x:p.x,loud:.5-round7*.06}));let low=.16,tall=high*.84**round7;if(this.sinks=k<low?Math.round(
5*.84**round7*4*(k/low)*(1-k/low)):0,w.stirred=now(),k<low)return-this.sinks*.6*this.u;let t=(k-low)/(1-low);return tall*4*t*(1-t)*this.u}tended(){let{tends}=this.def,{player,pack:pack3}=this.
owner;if(!tends||!this.mood||player.id!==tends.plays||!this.sat.has(this.owner))return;let round7=pack3.total(tends.plays,2)-pack3.total(tends.plays,1)||pack3.total(tends.plays),done2=(player.
f-pack3.intro(tends.plays))%round7/round7;done2>=tends.at&&done2<tends.at+.1&&(this.mood=tends.mood)}settles(){let o=this.owner,d=this.def;if(this.moodTill=0,d.flicks&&this.mood===
"lit"&&this.sat.has(o)&&o.asleep&&this.world.free(o,!0)){o.go(async()=>{await this.flicks(o),o.sleep()},"nest");return}this.mood=""}async flicks(p){let{plays,ms,off,cue}=this.def.flicks,
w=this.world;this.mood="lit",this.flick=w.last,p.player.play(plays,{dir:p.dir,cycles:0,laid:!0}),await p.each(()=>w.last-this.flick>ms*off||!this.on),this.mood="off",this.moodTill=
w.last+4e3,w.sounds.effect(cue,{by:p,x:this.x,loud:.8}),await p.each(()=>w.last-this.flick>ms||!this.on),this.flick=0}teases(p){let d=this.def.tease,far3=d.x*this.u,side2=d.side||1,
[a,b]=p.range(),reach3=(p.pack.mouth?.[0]??p.pack.body.w/2)*1.35*p.cell*side2,to=this.x+far3+reach3;return to<a||to>b||this.world.crowded(p,to,p.ground)?!1:(p.go(async()=>{await p.
walk(to),this.teaser=p;for(let i=0;i<d.times;i++){if(!this.on||this.busy||p.key!==this.key||Math.abs(this.x+far3+reach3-p.x)>8*this.u)return;p.dir=-side2;let done2=p.player.play(d.
plays,{dir:-side2,laid:!0,skip:!0}),at4=[d.at].flat(),from=p.pack.intro(d.plays);for(let[k,f]of at4.entries()){if(await p.each(()=>p.player.id!==d.plays||p.player.f>=from+f),p.player.
id!==d.plays||!this.on)return;this.world.sounds.effect(d.cue,{by:p,x:p.x,loud:.7}),this.drunk=(k+1)/at4.length,this.mood=d.mood}this.def.flicks&&(this.moodTill=this.world.last+6e3),
await p._(done2)}await p.act("done")},"act"),!0)}arrives(){let{going:g,def:d}=this,w=this.world;if(!g)return;let ms=w.last-g.t0;for(let[at4,name]of d.cues[g.k].slice(g.heard)){if(at4>
ms)break;g.heard++,w.sounds.effect(name,{by:this.owner,x:this.x,loud:.7})}if(ms<d.ms[g.k])return;this.going=null;let{player,dir}=this.owner;player.opts?.brings&&player.id!==d.unpacks?.[g.
k]&&(player.play(this.owner.pick("quiet"),{dir,cycles:0}),player.step(now())),g.k==="out"&&this.clear()}loose(){let w=this.world,was=this.ground,open=w.surfaces().filter(s=>!s.hang&&
s.key!==this.key&&w.settings.places.includes(s.place)),twin=open.filter(s=>s.place===was.place),same2=twin.length===1&&!twin[0].high&&!twin[0].apart&&twin[0],to=same2||open.filter(
s=>s.y>=was.y-2&&this.x>s.x0&&this.x<s.x1).sort((a,b)=>a.y-b.y)[0];return to?(same2?this.x=along(this.x,was,to,this.half+5*this.u):w.still||(this.alt+=to.y-was.y),this.key=to.key,this.
ground=to,this.y=to.y,this.lost=0,!0):this.fade()}fade(){let l=[this.far,this.near];this.far=this.near=null,this.clear();for(let e of l)e.classList.add("pxm-fade"),setTimeout(()=>e.
remove(),300);return!1}release(p){let beside4=this.seat(p).beside;this.leaves(p),beside4||this.hops.push({p,into:!1,inside:!0,t0:now()})}leaves(p){this.sat.delete(p)&&(p.perch=0,this.
empty())}empty(){let{t}=this.world.odds;this.back=t+some2(NEST.away)*60,this.guest=t+some2(NEST.empty)*60}yield(at4,x,y){if(!this.on)return;let near6=at4&&!at4.down&&Math.abs(x-this.
x)<this.end(x-this.x)+6&&y>this.y-12*this.u&&y<this.y+2,on2=!!near6&&!!this.world.control(x,y,!0);on2!==this.yields&&(this.yields=on2,this.near.classList.toggle("pxm-yield",on2),this.
far.classList.toggle("pxm-yield",on2))}parts(p,busy){return this.sat.has(p)&&this.keeps!==p&&!STAYS2.includes(busy)}swap(p,laid){p.player.opts={...p.player.opts,laid},p.player.redraw=
!0,p.player.step(now())}free(p){let{seats,tools}=this.def;if(p===this.owner)return tools&&this.sitter&&this.sitter!==p?-1:0;let taken=[...this.sat.values()].map(q=>q.i),inside2=[...this.
inside,...this.hops.filter(h=>h.into&&h.p!==p).map(h=>h.p)],home=inside2.includes(this.owner);return seats.findIndex((q,i)=>{if(taken.includes(i)||q.own)return!1;if(!q.beside)return inside2.
length===+home&&i===+home;if(q.next&&!taken.includes(q.next))return!1;let x=this.x+this.aside(p,q),[a,b]=p.range(this.surface);return x>=a&&x<=b&&!this.world.pets.some(o=>o!==p&&!o.
gone&&o.key===this.key&&Math.abs(o.bound-x)<(o.half+p.half)*.7)})}async enter(p){if(!this.on||this.held||this.falls||this.going)return!1;if(this.sat.has(p))return!0;let i=this.free(
p);if(i<0)return!1;let s=this.surface,seat=this.def.seats[i],[a,b]=p.range(s);if(seat.beside){let x2=this.x+this.aside(p,seat);return p.key!==this.key&&await p.jump(s,x2),await p.walk(
x2),!this.on||this.held||this.falls||Math.abs(p.x-(this.x+this.aside(p,seat)))>14*this.u||this.free(p)!==i?!1:(this.sits(p,i),p.dir=seat.dir,p.loop(p.pick("quiet")),!0)}let gap=k=>this.
end(k)+p.half*.75,side2=this.def.side||(p.key===this.key&&p.x<this.x?-1:1),from=[side2,-side2].map(k=>this.x+k*gap(k)).find(x2=>x2>=a&&x2<=b)??clamp3(this.x+side2*gap(side2),a,b);if(p.
key!==this.key?await p.jump(s,from):await p.walk(from),!this.on||this.held||this.falls||this.going||this.free(p)<0)return!1;if(p.key!==this.key||Math.abs(this.x-p.x)>gap(side2)*1.5)
return this.enter(p);if(this.def.walks)return await p.walk(this.x+seat.x*this.u),this.on&&!this.held&&!this.falls&&Math.abs(p.x-this.x-seat.x*this.u)<8*this.u&&this.sits(p,i),this.
sat.has(p);this.hops.push({p,into:!0,inside:!1,t0:now()});let q=p===this.owner&&[...this.sat.keys()].find(q2=>this.sat.get(q2).i===0);q&&(this.sat.get(q).i=1),this.sat.set(p,{i:this.
free(p),till:1/0});let{x}=this.seat(p),seated=this.lift(p);return this.sat.delete(p),await p.jump(this.surface,this.x+x*this.u,{high:this.def.hop*this.u,seat:seated}),this.sat.has(
p)}sits(p,i=this.free(p)){if(!this.on||p.on!==this.key||this.sat.has(p)||i<0)return;let mine=p===this.owner,{t}=this.world.odds;this.hops=this.hops.filter(h=>h.p!==p),this.sat.set(
p,{i,till:t+some2(mine?NEST.sits:NEST.visits)*60,x:p.x-this.x}),this.notice=t+some2(NEST.notice),this.def.asks&&this.sat.has(this.owner)&&(this.guest=t+some2(this.def.asks));let{beside:beside4,
dir}=this.seat(p);beside4||(p.perch=this.lift(p),p.x=this.def.seats[i].x*this.u+this.x,p.y=this.y-p.perch,dir&&(p.dir=dir),this.noise(.7),!this.world.still&&(this.world.stirred=now()))}async out(p,side2=0){
if(!this.sat.has(p))return;if(this.seat(p).beside)return this.leaves(p);let[a,b]=p.range(),far3=k2=>this.end(k2)+p.half+3*this.u,fits2=k2=>this.x+k2*far3(k2)>=a&&this.x+k2*far3(k2)<=
b,free=k2=>fits2(k2)&&!this.world.crowded(p,this.x+k2*far3(k2),p.ground),by=this.def.side,l=by?[by,-by]:side2?[side2,-side2]:[p.dir,-p.dir],k=l.find(free)??l.find(fits2)??l[0];if(this.
sat.delete(p),this.def.walks)return p.perch=0,this.empty(),void await p.walk(this.x+k*far3(k));this.hops.push({p,into:!1,inside:!0,t0:now()}),this.empty(),await p.jump(p.ground,this.
x+k*far3(k),{high:this.def.hop*this.u,seat:0})}rests(p){return this.sat.has(p)&&p.busy==="nest"&&!this.busy&&!this.held}rest(p){if(p===this.owner&&!this.world.still){let[id]=this.def.
sits;p.loop(id,{at:p.pack.intro(id),laid:!0})}else p.loop(p.pick("quiet"))}sit(p){let{beside:beside4,dir}=this.seat(p);beside4&&(p.dir=dir),p.go(async()=>{for(let n=0;;n++)if(p===this.
owner){n%3===1&&await this.treats(p);let id=this.def.sits[n%this.def.sits.length],round7=(p.pack.anims[id]&&p.pack.total(id,2)-p.pack.total(id,1))/p.pack.fps(id);(n||p.player.id!==
id)&&p.loop(id,{at:p.pack.intro(id),laid:!0}),await p.wait(round7*1e3*(n%2?2:1))}else p.loop(p.pick(["quiet","idle","asleep"][n%3])),await p.wait(9e3+Math.random()*9e3)},"nest")}async treats(p){
let{treat:d,treats:id}=this.def,l=d?[...this.sat.keys()].filter(q=>q!==p&&!q.asleep):[];for(let q of l){if(!this.sat.has(q))continue;let done2=p.player.play(id,{dir:p.dir,laid:!0});
if(await p.each(()=>p.player.id!==id||p.player.f>=d.f),p.player.id!==id)return;this.tosses(p,q,d),await p._(done2)}}tosses(p,q,d){let c=el("canvas","pxm-extra",this.world.layer);paint(
c,d.pic.w,d.pic.h,d.pic.px),c.style.width=d.pic.w*this.u+"px",c.style.zIndex=(p.tier??2)+1,this.flies?.el.remove(),this.flies={el:c,q,pic:d.pic,t0:this.world.last,from:[p.x+d.from[0]*
this.u,p.y-d.from[1]*this.u]},this.world.sounds.effect("whoosh",{by:p,x:p.x,loud:.4})}flying(){let f=this.flies,w=this.world;if(!f)return;let t=(w.last-f.t0)/720,{q,pic:pic3,from}=f,
to=mouth(q);if(w.stirred=now(),t<1&&this.sat.has(q)){let x=lerp(from[0],to[0],t),y=lerp(from[1],to[1],t)-4*t*(1-t)*34*this.u;f.el.style.transform=`translate(${crisp(x-pic3.w/2*this.
u)}px,${crisp(y-pic3.h/2*this.u)}px)`;return}f.el.remove(),this.flies=null,!(!this.sat.has(q)||q.busy!=="nest")&&(w.sounds.effect("gulp",{by:q,x:q.x,loud:.6}),q.go(async()=>{await q.
act("thanks"),q.loop(q.pick("quiet")),await q.wait(1500)},"nest"))}async build(p){let w=this.world,d=defOf(p),s=p.ground;if(this.on||!w.spots.room(this)||w.still||p.roof||!this.fits(
p))return!1;let x=this.room(p.room(p.x),s,d);if(w.covers(p,x,s)&&(x=this.room(w.clear(p,s,x)??x,s,d)),!d.build)return this.bring(p,x);if(Math.abs(x-p.x)>4&&await p.walk(x),this.on||
!w.spots.room(this))return!1;let into=p.pack.intro(d.build);return p.seen(d.build),p.player.play(d.build,{dir:p.dir,cycles:0}),await p.each(()=>p.player.id!==d.build?!0:p.player.f<
into?!1:(this.lay(p,d.rim,p.x),this.sits(p),this.swap(p,!0),!0)),!0}async bring(p,x){let w=this.world,d=defOf(p),from=this.beside(p,x,d);if(from===void 0&&d.side){let[a,b]=p.range(),
far3=d.ends[d.side<0?0:1]*this.u+p.half+2*this.u;x=this.room(d.side<0?a+far3:b-far3,p.ground,d),from=this.beside(p,x,d)}if(from===void 0||(await p.walk(from),this.on||!w.spots.room(
this)))return!1;p.dir=x>p.x?1:-1,Object.assign(this,{owner:p,x,key:p.ground.key}),this.makeRoom(p.ground);let stands4=q=>q!==p&&!q.gone&&q.key===this.key&&Math.abs(q.x-x)<this.end(
q.x-x)+q.half*.8;for(let n=0;n<25&&w.pets.some(q=>q.busy==="moment"&&stands4(q));n++)await p.wait(100);return this.on||!w.spots.room(this)?!1:(this.lay(p,1,x),this.goes("in",p),await this.
watches(p,"in"),await p.wait(300),await this.enter(p),!0)}beside(p,x=this.x,d=this.def){let[a,b]=p.range(),at4=k=>x+k*(d.ends[k<0?0:1]*this.u+p.half+2*this.u);return(d.side?[d.side]:
[p.x<x?-1:1,p.x<x?1:-1]).map(at4).find(v=>v>=a&&v<=b)}goes(k,p){let d=this.def;this.going={k,t0:this.world.last,heard:0,...d.with?.(p,(p.x-this.x)/this.u,()=>p.player.opts.brings)},
this.show(),this.put()}async watches(p,k){let{id,dir=p.dir,...o}=this.def.calls(p,k);p.dir=dir,p.player.play(id,{dir,cycles:0,...o,brings:!0}),await p.each(()=>!this.going)}async fold(p){
if(this.going)return;for(let q of[...this.sat.keys()])q!==p&&(this.seat(q).beside?this.leaves(q):q.go(()=>this.out(q),"act"));let to=this.beside(p);if(this.def.walks&&to!==void 0&&
this.sat.delete(p)?(p.perch=0,this.empty()):await this.out(p),to=this.beside(p),to===void 0)return this.fade();p.key!==this.key&&await p.jump(this.surface,to),await p.walk(to);for(let n=0;this.
on&&(this.sat.size||this.hops.length)&&n<30;n++)await p.wait(100);!this.on||this.held||this.falls||(p.dir=this.x>p.x?1:-1,this.goes("out",p),await this.watches(p,"out"))}async packUp(p){
let{build}=this.def;if(!build)return this.fold(p);p.loop(build,{at:p.pack.intro(build),laid:!0}),await p.wait(500),await p.each(()=>(this.clear(),p.player.opts={...p.player.opts,laid:!1},
p.player.finish(1),p.player.step(now()),!0)),p.player.done&&await p._(new Promise(ok2=>p.player.done=ok2))}async takeApart(p){if(!this.on)return!1;if(this.sitter===p||!this.def.build)
return await this.packUp(p),!0;let d=this.def,far3=d.gap*this.u,s=this.surface;p.key!==this.key&&await p.jump(s,this.x+far3*2);let[a,b]=p.range(),side2=[p.x<this.x?-1:1,p.x<this.x?
1:-1].find(k=>this.x+k*far3>=a&&this.x+k*far3<=b);if(!side2)return this.fade();let{x}=this;if(await p.walk(x+side2*far3),!this.on||this.held||this.falls||this.key!==p.key||this.x!==
x)return!1;p.x=this.x+side2*far3,p.dir=-side2,p.seen(d.apart);let done2=p.player.play(d.apart,{dir:p.dir,laid:!0});return await p.each(()=>{let f=Math.max(0,p.player.f);return!this.
on||p.player.id!==d.apart?!0:f<d.flat?(this.high=Math.max(3,Math.round(d.torn(f))),this.sitter&&(this.sitter.perch=this.lift(this.sitter)),this.show(),!1):(this.clear(),this.swap(p,
!1),!0)}),await p._(done2),!0}dropped(p,hard){let d=p.pack.spot,q=p.player;if(!d?.build||this.on||!this.world.spots.room(this)||q.opts.laid||this.world.still||p.roof||p.air||(q.id===
d.build?!hard:q.id!==d.apart))return;let f=q.opts.undo?q.length-1-q.f:q.f,loop2=p.pack.total(q.id,2)-p.pack.total(q.id,1),into=p.pack.intro(q.id),at4=f<into||!(loop2>0)?f:f<q.length-
p.pack.outro(q.id)?into:p.pack.total(q.id)-(q.length-f),left=d.left(q.id,at4);left&&this.lay(p,left.high,p.x+p.dir*left.ahead*p.cell)}thinks(p,t){if(!this.on||this.held||this.falls||
this.going)return!1;let w=this.world,{odds}=w,mine=p===this.owner,idle2=!p.busy&&p.status==="idle";if(mine&&this.wish){let{fn,soon,till}=this.wish;if(w.last>till)this.wish=null;else if(w.
free(p,soon)&&!this.busy)return this.call(fn,soon),!0}if(this.sat.has(p)){if(idle2)return this.sit(p),!0;if(!["nest","sleep"].includes(p.busy)||w.still)return!1;if(t-(this.checked||
0)>1500&&(this.checked=t,this.hides=!this.placed&&mine&&w.covers(p,this.x,p.ground)?(this.hides||0)+1:0,this.hides>1))return this.hides=0,p.go(()=>mine?this.packUp(p):this.out(p),"\
nest"),!0;if(p.busy==="sleep")return!0;let{sleep}=w.settings;if(sleep&&t-w.touched>sleep*6e4)return mine&&this.def.flicks&&!w.calm()?p.go(async()=>{await this.flicks(p),p.sleep()},
"nest"):p.sleep(),!0;if(w.calm())return!0;let big=p===w.pets[0]&&(odds.due("egg")||odds.due("fresh")||w.pets.length>1&&odds.due("scene"));return(odds.t>this.sat.get(p).till||big)&&
p.go(()=>mine&&(odds.t>this.old||Math.random()<NEST.packs)?this.packUp(p):this.out(p),"nest"),!0}if(!idle2||p.roof||w.calm()||w.still||this.hops.length||w.together.hush?.open||w.together.
show(p))return!1;if(mine){if(!this.reached(p))return!1;if(this.sitter&&this.def.tools)return odds.t<this.notice?!1:(this.notice=odds.t+15,w.together.prank("squatter",p),!!p.busy);let hides=!this.
placed&&t-(this.checked||0)>3e3&&(this.checked=t,!!w.control(this.x,this.y-6*this.u));return odds.t<this.back&&!hides?!1:(p.go(async()=>{hides||odds.t>this.old||Math.random()<NEST.
undoes?await this.takeApart(p):await this.enter(p)},"nest"),!0)}let{tease}=this.def;return tease?.by===p.id&&p.key===this.key&&!this.busy&&!this.sat.has(p)&&odds.t>(this.teased??0)&&
tease.when({mood:this.mood,dark:!!this.owner.asleep&&this.sat.has(this.owner)&&this.mood!=="lit"})&&(this.teased=odds.t+some2(NEST.teases)*60,this.teases(p))?!0:p.key!==this.key||odds.
t<this.guest||this.free(p)<0||this.def.build&&this.high<this.def.rim||(this.guest=odds.t+some2(NEST.empty)*60,w.settings.wander==="none"||w.covers(p,this.x,p.ground))?!1:(p.go(()=>this.
enter(p),"nest"),!0)}under(p){return this.on&&!this.held&&!this.falls&&!this.going&&!this.sitter&&this.free(p)>=0&&!this.def.seats[this.free(p)].beside&&!this.world.still&&p.on===this.
key&&!p.roof&&Math.abs(p.x-this.x)<this.end(p.x-this.x)*1.2}async caught(p){this.hops.push({p,into:!0,inside:!1,t0:now()}),await p.jump(this.surface,this.x,{high:(this.def.hop-2)*this.
u,seat:this.lift(p)})}},defs=new WeakMap;function defOf(p){let{spot:spot2}=p.pack;if(!spot2)return null;let d=defs.get(spot2);return d||defs.set(spot2,d={...PLAIN,...KINDS2[spot2.kind],
...spot2}),d}var Spots=class{constructor(world){this.world=world,this.list=new Map}get all(){return[...this.list.values()].filter(n=>n.on)}room(n){return this.all.filter(q=>q!==n).
length<MOST2}of(p){let n=this.list.get(p.id);return n||this.list.set(p.id,n=new Spot(this.world)),n}under(p){return this.all.find(n=>n.has(p))}get fought(){return this.all.find(n=>n.
def.tools)}sits(p){let l=this.all.filter(n=>n.key===p.on);(l.find(n=>n.hops.some(h=>h.p===p))||l.sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0])?.sits(p)}async parts(p,busy){let n=this.
under(p);n?.parts(p,busy)&&await n.out(p)}async out(p,side2){await this.under(p)?.out(p,side2)}dropped(p,hard){p.pack.spot?.build&&this.of(p).dropped(p,hard)}rests(p){return!!this.
under(p)?.rests(p)}catches(p){return this.all.find(n=>n.under(p))}thinks(p,t){let l=this.all,rank=n=>n.has(p)?0:n.owner===p?1:2;return l.sort((a,b)=>rank(a)-rank(b)).some(n=>n.thinks(
p,t))}crowds(p,x,s){return this.all.some(n=>n.crowds(p,x,s))}taken(key){return this.all.filter(n=>n.key===key&&!n.sitter).reduce((sum2,n)=>sum2+(n.wide()-10*n.u)*.85,0)}slide(key,to){
for(let n of this.all)n.slide(key,to)}yield(at4,x,y){for(let n of this.all)n.yield(at4,x,y)}ride(){for(let n of this.all)n.ride()}step(dt){for(let n of this.all)n.step(dt)}get moving(){
return this.all.some(n=>n.hops.length||n.alt>0||n.held||n.falls||n.going)}};var WAIT=550,NEXT=90,WARM=500,Tag=class{constructor(world){this.world=world,this.on=this.done=this.el=null,this.warm=-1e9}all(){let{things:things2,toy,spots:spots2,wishes}=this.world;
return[...things2.set,...things2.coins,...things2.kept,...things2.mail?[things2.mail]:[],...toy?[toy]:[],...spots2?.all||[],...wishes?.on?.el?.cloud?[wishes.on]:[]]}word(key,v){let s=this.
world.t(key,v);return s&&s!==key?s:""}text(t){let w=this.world;if(t instanceof Spot)return[w.line(t.def.name),...t.tips((k,v)=>this.word(k,v))].filter(Boolean).join(`
`);let[name,more]=t===w.wishes?.on?[t.words,this.word("wishTip")]:t===w.toy?[this.word("ball"),this.word("ballTip")]:w.things.coins.has(t)?[this.word("coin"),this.word("coinTip")]:
t.thing.keeper?[t.thing.name,t.thing.keeper.tip()]:t===w.things.mail?[t.thing.name,this.word("parcelTip")]:[t.thing.name,!w.things.meals.has(t)&&this.word("thingTip",{name:t.pet.name})];
return[name,more].filter(Boolean).join(`
`)}box(t){if(t instanceof Spot)return t.box();let r=t.el.getBoundingClientRect();return r.height?r:t.c.getBoundingClientRect()}under(t){let p=this.world.pointer,r=p&&this.box(t);return!!r&&
p.x>=r.left-2&&p.x<=r.right+2&&p.y>=r.top-2&&p.y<=r.bottom+2}point(target){let w=this.world,p=w.pointer,t=null;p&&!p.touch&&!p.down&&(t=this.all().find(q=>q.el===target||q.el.contains(
target))||[...w.things.meals].find(q=>this.under(q))||null),t!==this.done&&(this.done=null),!(t===this.on||t&&t===this.done)&&(this.hide(),this.on=t,this.at=now()+(now()-this.warm<
WARM?NEXT:WAIT))}press(){this.done=this.on,this.hide()}hide(){this.el&&(this.warm=now()),this.el?.remove(),this.el=this.on=null}step(t){let q=this.on;if(!q)return;if(q.live===!1||q.
held===!0||q.falls||q.on===!1||!q.el?.isConnected||q.el.style.visibility==="hidden"||!this.under(q))return this.hide();if(t<this.at)return;let w=this.world;if(this.el){if(q instanceof
Spot){let text2=this.text(q);text2!==this.el.textContent&&(this.el.textContent=text2)}}else{let text2=this.text(q);if(!text2)return;this.el=el("div","pxm-extra pxm-say pxm-tag",w.layer),
this.el.setAttribute("role","tooltip"),this.el.textContent=text2}let r=this.box(q),b=w.layer.getBoundingClientRect(),[x,y]=[(r.left+r.right)/2-b.left,r.top-b.top],{offsetWidth:wide2,
offsetHeight:high}=this.el,v=w.view(x,y),up=y-high-8,to=up<v.y0+6?r.bottom-b.top+8:up;this.el.style.transform=`translate(${Math.round(clamp3(x-wide2/2,v.x0+6,Math.max(v.x0,v.x1-wide2-
12)+6))}px,${Math.round(to)}px)`}};var AGAIN4={bow:75e3,halt:2e5,mimic:24e4,knight:15e4,guest:15e4,rival:3e5,ninja:24e4,same:9e5},SAME={top:"tophat",beanie:"warm",winter:"warm",woolly:"warm",bowtie:"bow"},LOOKS2=["s\
anta","tophat","party","straw","crown","postie","bow","scarf","flowers","bunny","shades","warm"],looks=p=>String(p.wears||"").split("+").map(id=>SAME[id]||id).filter(id=>LOOKS2.includes(
id)),inBoth=(p,q)=>looks(p).find(id=>looks(q).includes(id)),about=p=>!p.held&&!p.air&&!p.gone&&!p.side&&!p.sink&&!p.asleep&&!p.roof&&!p.parting,idle=p=>about(p)&&!p.busy&&p.status===
"idle",strolls=p=>about(p)&&p.busy==="act"&&p.status==="idle"&&!p.scene&&!p.part&&p.way?.key===p.key,apart2=(p,q)=>Math.abs(p.x-q.x)-p.half-q.half,towards2=(p,q)=>(q.x-p.x)*Math.sign(
p.way.x-p.x)>0,turn=(p,q)=>p.dir=q.x<p.x?-1:1,still=p=>p.loop(p.pick("quiet")),Manners=class{constructor(world){this.world=world,this.next=new Map}may(what,...who){let key=[what,...who.
map(p=>p.id)].join();return now()<(this.next.get(key)||0)?!1:(this.next.set(key,now()+AGAIN4[what]),!0)}step(){let w=this.world,dressed2=w.pets.filter(p=>p.pack.wear.some(x=>x.id===
"court")&&royal(p));for(let p of w.pets)p.first=w.pets.length>1&&dressed2.includes(p)&&is("bruno")(p);if(w.still||w.calm()||w.together.hush?.open||w.pets.some(p=>p.busy==="group"))
return;let king=dressed2.find(is("bruno")),guard=dressed2.find(is("brick")),jester=dressed2.find(is("rollo")),u=w.unit;for(let p of w.pets){if(!strolls(p))continue;let near6=q=>q&&
q!==p&&idle(q)&&q.key===p.key&&!w.together.show(q),crowned=q=>q!==king&&(looks(q).includes("crown")||pretender(q));if(king){let other2=p===king?w.pets.find(q=>crowned(q)&&near6(q)):
crowned(p)&&near6(king)&&king;if(other2&&towards2(p,other2)&&apart2(p,other2)<26*u&&this.may("rival",p===king?other2:p))return this.rival(p,other2)}if(p===king){for(let q of dressed2)
near6(q)&&towards2(p,q)&&apart2(p,q)<54*u&&this.may("bow",q)&&this.bow(q,king);for(let q of w.pets)!dressed2.includes(q)&&!crowned(q)&&near6(q)&&!towards2(p,q)&&apart2(p,q)<14*u&&this.
may("guest",q)&&this.late(q,king);let far3=Math.abs(p.way.x-p.x);near6(jester)&&!towards2(p,jester)&&apart2(p,jester)<90*u&&far3>45*u&&this.may("mimic",jester)&&this.mimic(jester,king);
continue}if(near6(guard)&&towards2(p,guard)&&Math.abs(p.way.x-p.x)>Math.abs(guard.x-p.x)){let ninja=p.pack.id==="rollo"&&p.suits(["ninja"]);if(ninja&&apart2(p,guard)<40*u&&this.may(
"ninja",p))return this.ninja(guard,p);if(!ninja&&apart2(p,guard)<20*u&&this.may("halt",p))return this.halt(guard,p)}let twin=w.pets.find(q=>near6(q)&&towards2(p,q)&&apart2(p,q)<24*
u&&inBoth(p,q));if(twin&&this.may("same",...[p,twin].sort((a,b)=>a.id<b.id?-1:1)))return this.same(p,twin,inBoth(p,twin))}}late(q,king){q.go(async()=>{turn(q,king),q.say("Oh! The k\
ing!",null,1500),await q.play(q.pick("scared"),{cycles:1,rate:2}),turn(q,king),await q.act("homage",{rate:2.1}),still(q),await q.wait(500),await q.act("homage",{rate:2.1}),still(q),
await q.wait(600)})}rival(p,q){let other2=[p,q].find(pretender);if(other2)return this.world.together.play("kings",other2);let on2=p.onward(),each=async(x,y,wait,line3)=>{turn(x,y),
still(x),await x.wait(700+wait),x.say(line3,null,1500),await x.wait(3600-wait),await x.wait(500);let t=x.pack.total(x.pick("homage"))/x.pack.fps(x.pick("homage"));await x.act("homa\
ge",{rate:t/2.4}),still(x),await x.wait(400),x.say("Hm.",null,1300),await x.wait(1500)};q.go(()=>each(q,p,1700,"No, you first.")),p.go(async()=>{await each(p,q,0,"You first."),await on2()})}ninja(guard,p){
let to=p.way.x,on2=p.errand&&p.onward(),u=this.world.unit,d=Math.sign(guard.x-p.x)||1,tiptoe={...p.pack.moves.sneak,rate:1.7},beside4=guard.x-d*(guard.half+p.half+12*u);p.go(async()=>{
p.dir=d,still(p),await p.wait(300),(beside4-p.x)*d>0&&await p.stride(beside4,tiptoe),still(p),guard.go(async()=>{guard.dir=-d,still(guard),guard.say("?",null,900),await guard.wait(
1500),guard.dir=d,still(guard),await until2(guard,()=>(p.x-guard.x)*d>guard.half+p.half+14*u||p.busy!=="act"),await guard.wait(500),guard.dir=d,guard.say("Halt! Who went there?",null,
1900),await guard.play("stomp",{cycles:1,rate:1.3}),still(guard),await guard.wait(1600)}),await p.wait(2e3);let past=guard.x+d*(guard.half+p.half+26*u);await p.walk(clamp3(d>0?Math.
max(to,past):Math.min(to,past),...p.range()),tiptoe),still(p),await p.wait(500),await p.play("tickle-giggle",{rate:1.1}),await on2?.()})}same(p,q,look2){let on2=p.onward(),santa=look2===
"santa",[a,b]=santa?["I am the real one!","No, I am!"]:["You have good taste.","So do you."],each=async(x,y,wait,line3)=>{turn(x,y),still(x),await x.wait(500+wait),x.say(line3,null,
1700),await x.wait(2300-wait),santa?(x.dir=-x.dir,await x.act("snubbed",{rate:1.3})):await x.act("done",{rate:1.3}),still(x),await x.wait(300)};q.go(()=>each(q,p,1300,b)),p.go(async()=>{
await each(p,q,0,a),await on2()})}bow(q,king){q.go(async()=>{turn(q,king),await q.act("homage"),turn(q,king),still(q),await q.wait(700)})}halt(guard,p){let on2=p.onward();guard.go(
async()=>{turn(guard,p),guard.say("Halt! Who goes there?",null,1700),await guard.play("stomp",{cycles:1,rate:1.3}),still(guard),await guard.wait(1700),guard.say("Oh, it is you. You\
 may pass.",null,2200),await guard.act("homage"),still(guard),await guard.wait(1500)}),p.go(async()=>{turn(p,guard),still(p),await p.wait(1900),p.say("Me!",null,1300),await p.act("\
hello"),still(p),await p.wait(900),await on2()})}mimic(jester,king){let u=this.world.unit,run2=king.run,here=()=>king.run===run2&&king.way&&!king.air&&king.key===jester.key,pace2=(p,id)=>{
let m=Object.values(p.pack.moves).find(x=>x.id===id)||p.pack.moves.walk;return{m,v:m.speed*p.cell*p.pack.fps(m.id)*(m.rate||1)}};jester.go(async()=>{let{m,v}=pace2(jester),k=clamp3(
pace2(king,king.player.id).v/v*1.2,.8,3),gap=king.half+jester.half+17*u;if(jester.dir=king.dir,jester.loop(m.id,{rate:(m.rate||1)*k}),await jester.each(n=>{let left=clamp3(king.x-king.
dir*gap,...jester.range())-jester.x;return left*king.dir>0&&(jester.x+=Math.sign(left)*Math.min(Math.abs(left),m.speed*jester.cell*Math.min(n,4))),!here()&&(Math.abs(left)<2||king.
key!==jester.key||king.busy==="group")}),still(jester),await jester.wait(350),!idle(king)||king.key!==jester.key||apart2(king,jester)>55*u)return;let d=Math.sign(king.x-jester.x)||
1;jester.dir=d,king.go(async()=>{king.dir=d,still(king),await king.wait(1150),king.dir=-d,king.say("Hm.",null,1500),still(king),await king.wait(2500),king.dir=d,still(king),await king.
wait(2200)}),jester.play("tap-blep").catch(()=>{}),await jester.wait(1150),await jester.act("homage"),still(jester),await jester.wait(500),await jester.play("tickle-giggle",{rate:1.1})})}dub(king){
return this.world.still||!is("bruno")(king)||!about(king)||!this.may("knight",king)?!1:(king.hush(),king.go(async()=>{let s=king.scene=new Scene(king),w=this.world,u=s.u,d=-king.dir,
you=()=>{let at4=w.pointer&&!w.pointer.touch&&w.look?w.look:{x:king.x-d*26*u,y:king.y-34*u},v=w.view(at4.x,at4.y);return[clamp3(at4.x,v.x0+30*u,v.x1-30*u),clamp3(at4.y,v.y0+34*u,v.
y1-8*u)]},near6=d>0?17:-5,away3=d>0?-5:17,back7=[king.x+d*14*u,king.y-14*u];s.set(king.pick("quiet"));let bird=new Page(s,king);bird.dir=-d,s.sound("flap",{loud:.5}),await bird.fly(
king.x+d*16*u,king.y-58*u,420),bird.layer(!0),await bird.fly(...back7,420),bird.a=84,s.sound("saber",{loud:.35}),await s.wait(160),await bird.fly(king.x+d*12*u,king.y-62*u,560,{a:84}),
bird.layer(!1),s.sound("drumroll",{loud:.5});let over6=(side2,up,a)=>{let[x,y]=you();return tipTo(d,u,x+side2,y+8-up*u,a)};await bird.fly(...over6(near6,14,-36),760,{a:-36,high:8});
let tap=async side2=>{await bird.fly(...over6(side2,0,-36),200,{a:-36});let[x,y]=you();s.sound("clink",{loud:.7,x});for(let[i,j]of[[-1,-.4],[-.3,-1],[.8,-.6]])s.bit(x+side2,y+6,{color:"\
#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*u,0]]});await s.wait(420),await bird.fly(...over6(side2,14,-30),240,{a:-30})};await tap(near6),await bird.fly(...over6(away3,14,-30),420,{
a:-30,high:14}),await tap(away3),s.sound("fanfare",{loud:.7}),s.burst(...you(),[GOLD3[1],GOLD3[2],"#ffffff"],18,30*u,2*u),king.say("Arise! From now on you are a knight.",null,3600),
await bird.fly(king.x+d*12*u,king.y-62*u,620,{a:84,high:8}),bird.layer(!0),await bird.fly(...back7,480,{a:84}),bird.a=void 0,await bird.fly(king.x+d*16*u,king.y-56*u,380),bird.layer(
!1),await bird.fly(king.x+d*9*u,king.y-34*u,380),bird.home(),await s._(king.act("homage")),s.close(),king.scene=null,await king.back()},"moment"),!0)}};var between2=([a,b])=>a+Math.random()*(b-a),STEPS4=900,LOOKS3=8,ASIDE=120,HALF3=n=>Math.round(n*2)/2,Company=class{constructor(world){Object.assign(this,{world,start:0,last:-1e9,place:null,
next:0,nodded:-1e9,who:null,before:null,sized:new WeakMap})}note(place=null,t=now()){(!this.start||t-this.last>TYPING.pause*1e3)&&(this.start=t,this.next=t+between2(TYPING.first)*1e3),
this.last=t,this.place=place}get on(){let w=this.world;return w.settings.company&&w.mode()==="off"&&!w.still}get writing(){return this.on&&this.last-this.start>TYPING.least*1e3&&now()-
this.last<TYPING.pause*1e3}far(p){let s=this.place?.screen;return this.place===!1?!0:!!s&&(p.x<s.x0||p.x>s.x1||p.y<s.y0-40||p.y>s.y1+80)}long(p){return p.has("well")&&this.last-this.
start>TYPING.long*1e3&&(p.nodded??-1e9)<this.last-TYPING.nods*1e3}ready(state){let p=this.world.pets.find(p2=>p2.has(state)&&!this.sized.get(p2.player.dress)?.includes(p2.pack.id+state));
if(!p)return!0;let{dress}=p.player;return reach2(p,state,LOOKS3),this.sized.set(dress,[...this.sized.get(dress)||[],p.pack.id+state]),!1}step(t){if(!this.writing||!this.ready("mind"))
return;let{pets,together}=this.world;for(let p of pets)!(!p.busy&&p.status==="idle"&&!p.roof&&!p.held&&!p.air&&!p.gone&&!p.side&&!p.asleep)||!p.has("mind")||p.food||together.hush?.
open||this.far(p)?p.settles=0:t>(p.settles||=t+between2(TYPING.settle)*1e3)&&(p.settles=0,p.go(()=>this.sit(p),"mind"));if(t<this.next||this.who||!this.ready("types"))return;let l=pets.
filter(p=>p.busy==="mind"&&p.has("types")&&!this.far(p)&&this.spot(p)),others2=l.filter(p=>p!==this.before);l.length&&(this.who=this.before=one(others2.length?others2:l)),this.next=
t+between2(TYPING.again)*1e3}async sit(p){let id=p.pick("mind");this.face(p);let at4=this.spot(p,"mind",ASIDE);at4&&await this.go(p,at4.x),at4&&(p.dir=at4.d),p.tight=!at4,p.loop(id);
try{for(;this.writing&&!this.far(p);)await p.wait(250),this.who===p?(await this.along(p),this.who=null,p.loop(id)):this.face(p)&&p.loop(id)}finally{this.who===p&&(this.who=null)}await p.
wait(Math.random()*600),await this.nod(p),await p.back()}async nod(p){this.long(p)&&(p.nodded=this.last,await p.act("well"))}async along(p){let id=p.pick("types"),{pack:pack3}=p,fps=pack3.
fps(id),round7=(pack3.total(id,2)-pack3.total(id,1))/fps,at4=this.spot(p);if(!at4)return;await this.go(p,at4.x);let d=this.side(p);if(!d)return;p.dir=d,p.seen(id);let over6=!1,cycles=Math.
max(1,Math.round(between2(TYPING.along)/round7)),done2=p.player.play(id,{dir:d,cycles}).then(()=>over6=!0);for(;!over6;)if(await Promise.race([done2,p.wait(200)]),!over6&&(!this.writing||
this.far(p)||now()-this.last>TYPING.stops*1e3))return p.away()}async go(p,x){Math.abs(x-p.x)<=3||(p.passing=p.run,await p.walk(x),p.passing=0)}spot(p,state="types",most2=STEPS4){let s=p.
ground,[a,b]=p.range(s),here=this.side(p,state);if(here)return{x:p.x,d:here};if(this.world.settings.wander==="none")return null;for(let n=12;n<=most2;n+=12)for(let x of[p.x-n,p.x+n]){
let d=x>=a&&x<=b&&!this.world.covers(p,x,s)&&this.side(p,state,x);if(d)return{x,d}}return null}side(p,state="types",at4=p.x){let s=p.ground,{x0,x1}=p.view,ends2=(q,dir,state2,x=q.x)=>{
let[a,b]=reach2(q,state2,LOOKS3).map(n=>(n+2)*q.cell);return q.pack.turn==="flip"&&dir!==q.pack.faces?[x-b,x+a]:[x-a,x+b]},by=this.world.pets.filter(q=>q!==p&&!q.gone&&!q.air&&q.key===
p.key).map(q=>ends2(q,q.dir,q.has("mind")?"mind":"quiet")),fits2=d=>{let[a,b]=ends2(p,d,state,at4);return a>=Math.max(s.x0,x0)&&b<=Math.min(s.x1,x1)&&by.every(([c,e])=>b<c||a>e)};return(p.
pack.turn==="flip"?[p.dir,-p.dir]:[p.dir]).find(fits2)||0}face(p){let at4=this.at(p);if(!at4||Math.abs(at4.x)<.5||p.pack.gaze?.turns===!1||Math.sign(at4.x)===p.dir)return!1;let was=p.
dir;return p.dir=-was,this.side(p,"mind")===-was?!0:(p.dir=was,!1)}at(p){let b=this.place,below=p.tight?{x:0,y:1}:null;if(!b||b.y0>p.y-16&&p.x>b.x0-p.half&&p.x<b.x1+p.half)return below;
let x=(b.x0+b.x1)/2-p.x,y=(b.y0+b.y1)/2-(p.y-p.pack.body.h*p.cell*.75);return{x:HALF3(clamp3(x/280,-1,1)),y:HALF3(clamp3(y/180,-1,1))}}look(p,dt){let minds2=p.busy==="mind"&&p.pack.
states.mind?.includes(p.player.id),to=minds2&&this.at(p);if(!minds2||!to&&!p.heed){p.heed=null;return}let h=p.heed||={k:0,x:to.x,y:to.y,steady:!1},a=1-Math.exp(-dt*(p.pack.gaze?.speed||
5)),aim={k:to?1:0,x:to?to.x:h.x,y:to?to.y:h.y};h.steady=!0;for(let i in aim)Math.abs(aim[i]-h[i])<.02?h[i]=aim[i]:(h[i]+=(aim[i]-h[i])*a,h.steady=!1);if(!h.k){p.heed=null;return}let x=h.
x*(p.mirrored?-1:1),{k,y,steady:settled}=h;return p.pack.gaze?.eyes?{lx:x*k*1.4,ly:lerp1(y,k),settled}:{gaze:{k,x,y,qk:k,qx:x,qy:y},settled}}},lerp1=(y,k)=>1+(y-1)*k;import{MID as MID3,REST as REST4,cake,gift,trolley,wick}from"./cakes.js";var FIRST4=6e4,AGAIN5=4*6e4,THERE3=5*6e4,LONGEST2=12e4,ALL=4,FAR5=520,KNOB="trolley",BOX4="birthday present",CUP="birthday cupcake",COLOURS4=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff",
"#7fd46a","#6cc4ec"],SMOKE=["#e9e6ee","#cfc8d4"],G="#ffc83a",D="#8a4a1c",GRIP2={w:4,h:4,px:[D,D,D,D,D,G,G,D,D,G,G,D,D,D,D,D]},rnd12=(a,b)=>a+Math.random()*(b-a),mirror2=({w,h,px})=>({
w,h,px:px.map((_,i)=>px[i-2*(i%w)+w-1])}),Party=class{constructor(world,box){Object.assign(this,{world,box,next:0,tried:""})}due(){return this.world.pets.map(p=>({p,...this.box.due(
p.id)})).filter(x=>x.step)}think(t){let w=this.world;if(!this.box||w.empty||t-w.born<FIRST4||t<this.next||(this.next=t+2e3,t-w.touched>THERE3||w.calm()||this.box.hush()||w.state.waiting)||
w.pets.some(p=>p.scene||p.held||p.air))return;let l=this.due().filter(x=>w.free(x.p)&&x.p.pack.moves.walk);if(!l.length)return;this.next=t+AGAIN5;let cakes=l.filter(x=>x.years);cakes.
length?this.hold(cakes.length<ALL?cakes.slice(0,1):cakes):this.small(l[0])}held(x){x.hat=this.box.held(x.p.id,x.step),x.done=!0}quietly(x){let w=this.world;this.held(x),x.hat&&this.
box.wear(x.p.id,x.hat),this.tell(x)}tell({p,years}){let w=this.world;w.news(p,years?w.t(years>1?"birthdayYears":"birthdayYear",{n:years}):w.t("birthdayMonth"),"looks")}run(p,play,name,kids){
p.go(async()=>{await p.down(),p.cast=p;let s=p.scene=new Scene(p);s.name=name,s.risks.push(()=>kids.filter(x=>x.done).forEach(x=>this.tell(x))),await s._(Promise.race([play(s),s.wait(
LONGEST2)])),s.close(),p.scene===s&&(p.scene=null),await p.settle()},"group")}burn(s,pic3){let lit3=!0;return s.every(170,()=>lit3&&pic3(Math.random()<.5?1:2)),()=>{lit3=!1,pic3(0)}}async blow(s,p,at4,tell2){
let{u}=s,from=p.x,[x]=at4()[0],d=Math.sign(x-p.x)||1;await tell2(p,async q=>{q.dir=d,q.loop(q.pick("quiet")),await q.over(520,k=>{q.x=from-d*4*u*ease(k),q.size=1+.06*ease(k)}),await q.
wait(160),q.loop(q.pick("sing")),s.sound("whoosh",{by:q,x:q.x,loud:.8,pitch:1.3});for(let i=0;i<16;i++){let[a,b]=mouth(q),[x1,y1]=one(at4());s.bit(a,b,{color:one(["#ffffff","#e8f4f\
f","#cfe6f7"]),size:one([1,2,2,3])*u,delay:i*26,ms:rnd12(260,380),to:[[(x1-a)*.6,(y1-b)*.6+rnd12(-4,4)*u,.9],[x1-a+d*rnd12(2,16)*u,y1-b+rnd12(-5,5)*u,0]]})}await q.over(420,k=>{q.x=
from+d*(9*ease(Math.min(1,k*1.6))-4)*u,q.size=1.06-.06*k}),q.size=1})}smoke(s,at4){let{u}=s;for(let[x,y]of at4())for(let i=0;i<7;i++)s.bit(x,y,{color:one(SMOKE),size:one([2,2,3])*u,
delay:i*90,ms:rnd12(900,1300),to:[[rnd12(-3,3)*u,-10*u,.9],[rnd12(-7,7)*u,-24*u,.5],[rnd12(-10,10)*u,-34*u,0]]})}small(x){if(this.world.still)return this.quietly(x);this.run(x.p,s=>this.
cupcake(s,x),"cupcake",[x])}async cupcake(s,x){let{p}=x,{u}=s,w=this.world,pics=[0,1,2].map(k=>cake("cup",k)),thing={id:CUP,pic:pics[1],name:"",keeper:{open(){},toss(){}}},able=p.pack.
hands&&p.pack.moves.carry,step=1,flick=setInterval(()=>able&&lend(p.pack,CUP,pics[step=3-step]),170),off=()=>{clearInterval(flick);for(let t of[...w.things.kept])t.thing===thing&&w.
things.lift(t)};s.risks.push(off),able&&lend(p.pack,CUP,pics[1]),await s._(p.bring(thing,able?CUP:""));let lies2=[...w.things.kept].find(t=>t.thing===thing);if(!lies2)return;let at4=lies2.
x,base=s.ground.y+u;off();let c=s.prop(pics[1],at4,base+3*u,"",{of:p,behind:!0}),lights=()=>pics[1].lights.map(([a2,b2])=>[at4+(a2-38)*u,base-(80-b2)*u]),out2=this.burn(s,k=>c.show(
pics[k].px));s.shot([p],c),p.dir=Math.sign(at4-p.x)||p.dir,s.set(p.pick("quiet")),await s.wait(900),s.says(p,one(["One month already!","Make a wish …"]),1700),await s.play(p.pick(
"nod")),s.best([p],c),await this.blow(s,p,lights,teller(s,[])),out2(),this.held(x),this.smoke(s,lights),await s.wait(300),await s.play(p.pick("happy")||p.pick("party"),{cycles:1}),
p.dir=Math.sign(at4-p.x)||p.dir,s.set(p.pick("quiet")),c.show(cake("cup",-1).px);let stick2=s.prop(wick(),...lights()[0]);s.sound("pop",{x:at4,loud:.4});let[a,b]=lights()[0];await s.
carry(620,k=>{let e=ease(k);stick2.at(lerp(a,p.x,e),lerp(b+9*u,p.y-p.pack.body.h*p.cell*.3,e)-22*u*hill(k)),k>.6&&stick2.el.classList.add("pxm-back")}),s.endShot(),stick2.away(0),c.
away(0),await this.eats(s,p,at4)}async eats(s,p,at4){let w=this.world,food={id:"birthday-cupcake",name:"",price:0},gone=serve(p.pack,food,trimmed(cake("cup",-1)));s.risks.push(gone);
let meal=w.things.drop(p,food,{x:at4,meal:!0,flip:!1});await s._(p.eat(meal)),delete p.own.n["feed:"+food.id],p.has("full")&&await s.play(p.pick("full"))}hold(kids){if(this.world.still)
return kids.forEach(x=>this.quietly(x));this.run(kids[0].p,s=>this.feast(s,kids),"birthday",kids)}async feast(s,kids){let w=this.world,me=s.pet,{u}=s;await w.together.land(s);let l=s.
invite(!0),tell2=teller(s,l),guests=l.map(g2=>g2.pet),treats=kids.filter(x=>x.p===me||guests.includes(x.p)),stars=treats.map(x=>x.p),can2=guests.filter(q=>q.pack.hands&&q.pack.moves.
carry).sort((a,b2)=>stars.includes(a)-stars.includes(b2)),fits2=(q,d)=>q.pack.turn!=="dir"||d>0,cast2=way2=>{let by2=can2.find(q=>fits2(q,way2)),box2=can2.find(q=>q!==by2&&fits2(q,
-way2));return{way:way2,by:by2,box:box2,good:!!by2*2+!!box2+w.exits(me.ground,-way2)*1.5}},near6=me.x-me.ground.x0<me.ground.x1-me.x?1:-1,{way,...best}=[cast2(near6),cast2(-near6)].
reduce((a,b2)=>b2.good>a.good?b2:a),short=(by2,box2)=>{let need=me.half*2+((by2?by2.half*2.15+84*u:99*u)+(box2?box2.half*2.15+35*u:37*u)),g2=w.together.stage(me,need);return need>g2.
x1-g2.x0},by=short(best.by)?null:best.by,box=short(by,best.box)?null:best.box,wide2=q=>q.half*1.15,reach3=by&&this.gripOf(by,way),off=by?Math.max(Math.abs(reach3(0)[0])+37,by.half/
u+37)*u:44*u,cart=-(me.half+41*u),gap=me.half+21*u,laid=box&&this.laid(box,-way),spots2=new Map([[me,0]]);by&&spots2.set(by,cart-off),box&&spots2.set(box,gap+laid);let back7=cart-(by?
off+wide2(by)+10*u:58*u),front3=box?gap+laid+wide2(box):gap+16*u,core=[back7,front3];for(let q of guests.filter(q2=>!spots2.has(q2)).sort((a,b2)=>stars.includes(b2)-stars.includes(
a)))front3<=-back7?(spots2.set(q,front3+wide2(q)),front3+=2*wide2(q)):(spots2.set(q,back7-wide2(q)),back7-=2*wide2(q));let g=w.together.stage(me,front3-back7),[x0,x1]=[g.x0,g.x1],[
b,f]=front3-back7>x1-x0?core:[back7,front3],lo=way>0?-b:f,hi=way>0?f:-b,mid=lo+hi>x1-x0?x0+(x1-x0)*lo/(lo+hi):clamp3(me.x,x0+lo,x1-hi),spot2=q=>clamp3(mid+way*spots2.get(q),x0+q.half,
Math.max(x0+q.half,x1-q.half)),base=()=>s.ground.y+u,T=mid+way*cart;s.star=me,s.eyes=()=>T;let faces=q=>{q.dir=Math.sign(T-q.x)||q.dir,q.looks=()=>s.open?{x:T,y:base()-45*u}:null},
goes=async q=>{q.key!==g.key&&await q.jump(g,spot2(q))},leaves4=async(q,side2)=>{await goes(q);let start=mid+side2*Math.min(FAR5*u,Math.max(front3,-back7)),open2=w.exits(g,side2)&&
Math.abs((side2>0?x1:x0)-mid)<FAR5*u;if(open2){await q.away(),q.side=side2;let to=q.past(side2);await q.stride(to,q.hurry(Math.abs(to-q.x),q.pack.moves.run||q.pack.moves.walk)),q.gone=
!0,q.side=0,q.sink=1}else await q.walk(clamp3(start,...q.range()),"run"),await q.duck(!0);return open2},waits=[];for(let q of[me,...guests])q===by||q===box||waits.push(tell2(q,async p=>{
await goes(p),await p.walk(spot2(p),"walk"),p.dir=Math.sign(mid-p.x)||way*-1,p.loop(p.idle())}));let open=!1;by&&waits.push(tell2(by,async q=>open=await leaves4(q,-way))),box&&waits.
push(tell2(box,q=>leaves4(q,way))),await s.all(waits),by||(open=w.exits(g,-way)&&Math.abs((way>0?x0:x1)-mid)<FAR5*u),await s.wait(700);let id=treats.length<ALL?me.id:"shared",pics=[
0,1,2].map(k=>cake(id,k,treats[0].years)),foot=id==="noodle"?1:0,carts=new Map,shape2=hand2=>{let key=hand2.join();return carts.has(key)||carts.set(key,way>0?trolley(foot,hand2):mirror2(
trolley(foot,hand2))),carts.get(key)},hand=[-46,14],low=0,layer2=by||me,car=s.prop(shape2(hand),-999,-999,"",{of:layer2,behind:!0}),top2=s.prop(pics[1],-999,-999,"",{of:layer2,behind:!0}),
put3=()=>{let cut=(e,k)=>e.style.clipPath=k>0?`inset(0 0 ${k}px)`:"";car.at(T-way*(MID3-48)*u,base()+low),cut(car.el,low),top2.at(T,base()+low-(REST4-3)*u),cut(top2.el,low-(REST4-3)*
u)},lights=()=>pics[1].lights.map(([a,b2])=>[T+(a-38)*u,base()-(REST4-3+84-b2)*u]),out2=this.burn(s,k=>top2.show(pics[k].px)),pushers=d=>[0,1].map(i=>{let k=s.little({x:T});return k.
behind=d*(40+i*13)*u,k.x+=k.behind,k.dir=-d,k}),help=async d=>{let l2=pushers(d);await s._(Promise.all(l2.map(k=>k.rise(d))));for(let k of l2)k.dir=-d;return l2},there=!1,here=!1,crew2=by?
[]:pushers(-way);for(let k of crew2)k.sink=0;let stop=mid+way*cart;s.tick(()=>{here&&(low||!there)&&put3();for(let k of crew2)k.x=T+k.behind,k.side=open?-way:0,k.lift=-low;return!0}),
s.sound("snailbell",{x:stop,loud:.6});let rolls=by?tell2(by,async q=>{let m=q.pack.moves.carry,name=lend(q.pack,KNOB,GRIP2,!0),follow=()=>{if(there)return!1;let f2=Math.max(0,Math.
floor(q.player.f))%q.pack.total(m.id),[a,b2]=reach3(q.player.id===m.id?f2:0);return hand=[Math.round(Math.abs(a)-off/u),Math.round(b2)+1],T=q.x+way*off,here=!0,car.show(shape2(hand).
px),put3(),!0};if(q.item=name,q.dir=way,q.x=open?(way>0?x0:x1)-way*(off+44*u):clamp3(mid-way*Math.min(FAR5*u,-back7),...q.range()),q.gone=!1,q.sink=0,q.player.forget(),q.loop(m.id,
{item:name}),open?q.side=-way:(low=90*u,q.sink=1),s.tick(follow),!open){let from2=low;await q.over(700,k=>{low=from2*(1-ease(k)),q.sink=1-ease(k)}),low=0}await q.stride(spot2(q),q.
hurry(Math.abs(spot2(q)-q.x),m)),q.side=0,q.item=null,q.dir=way,there=!0,q.loop(q.idle())},2e4):(async()=>{let from2=open?(way>0?x0:x1)-way*46*u:mid+way*(cart-90*u);T=from2,low=open?
0:90*u,here=!0;for(let k of crew2)k.set("walking");await s.carry(clamp3(Math.abs(stop-from2)/(60*u)*1e3,1500,6e3),k=>{T=lerp(from2,stop,k),low=open?0:90*u*(1-ease(Math.min(1,k*2.5)))}),
there=!0;for(let k of crew2)k.set("happy")})();s.wait(900).then(()=>{for(let q of[me,...guests])q!==by&&q!==box&&tell2(q,async p=>{await p.wait(Math.random()*500),faces(p),p.loop(p.
pick("quiet"))})});let gave=null,pack3=gift(),brings=box?tell2(box,async q=>{let name=lend(q.pack,BOX4,pack3);await q.wait(600),q.item=name,q.dir=-way;let fromSide=w.exits(g,way)&&
Math.abs((way>0?x1:x0)-mid)<FAR5*u;q.gone=!1,q.player.forget(),q.loop(q.pack.moves.carry.id,{item:name}),fromSide?(q.side=way,q.x=q.past(way),q.sink=0):await q.rise(!0),await q.stride(
spot2(q),q.hurry(Math.abs(spot2(q)-q.x),q.pack.moves.carry)),q.side=0,q.item=null,q.dir=-way,await q.act("give",{item:name,dir:q.dir}),gave=s.prop(pack3,q.x-way*laid,base()),q.loop(
q.idle()),faces(q)},2e4):this.lugs(s,pack3,mid+way*gap,way,x=>gave=x);if(await s.all([rolls,brings]),gave||await this.lugs(s,pack3,mid+way*gap,way,x=>gave=x),by&&Math.abs(T-stop)>3*
u){there=!1,low=0,crew2=await help(-way);for(let k of crew2)k.set("walking");let from2=T;await s.carry(clamp3(Math.abs(stop-from2)/(60*u)*1e3,400,6e3),k=>T=lerp(from2,stop,k));for(let k of crew2)
k.set("happy")}there=!0;for(let q of[me,...guests])tell2(q,async p=>void faces(p));await s.wait(500),s.shot(stars,car,top2);let names=stars.length>2?"":stars.map(q=>q.name).join(" \
& "),tune2=s.music("birthday",{loud:.6});s.each(l,p=>p.loop(p.pick(stars.includes(p)?"happy":"sing"))),tell2(me,async p=>p.loop(p.pick("quiet")));for(let k of crew2)k.set("happy");
s.every(420,()=>singing&&note(s,one(guests.length?guests.filter(q=>!stars.includes(q)||stars.length>1):[me])));let singing=!0;s.says(guests.length?by||guests[0]:{x:crew2[0]?.x??T,y:base()-
22*u},w.line(names?"Happy birthday, $!":"Happy birthday!").replace("$",names),3600,{loud:.4}),await s.wait(guests.length?7600:5200),singing=!1,s.each(l,async p=>{p.loop(p.pick("qui\
et")),faces(p)}),await s.wait(500),s.best(stars,car,top2),await s.all(stars.map(p=>this.blow(s,p,lights,tell2))),out2(),tune2.stop();for(let x of treats)this.held(x);this.smoke(s,lights),
s.sound("tada",{x:me.x,loud:.7}),s.each(l,p=>p.loop(p.pick("party"))),s.set(me.pick("party")),s.burst(me.x,me.y-me.high-20*u,COLOURS4,26,90,2*u),await s.wait(1900),s.each(l,async p=>{
p.loop(p.pick("quiet")),p.dir=Math.sign(gave.where()-p.x)||p.dir,p.looks=()=>s.open?{x:gave.where(),y:base()-14*u}:null}),await tell2(me,async p=>{p.looks=null;let to=gave.where()-
way*(p.half+13*u);Math.abs(to-p.x)>4&&await p.walk(to,"walk"),p.dir=way});let t={thing:{pic:pack3},x:gave.where(),flip:!1,live:!0,el:gave.el};await unpack(s,t,()=>{},async from2=>{
s.sound("twinkle",{x:from2.x,loud:.6});for(let x of treats)x.hat&&await this.crowned(s,x,from2,tell2)}),await this.dance(s,l,crew2,tell2),s.endShot();for(let q of[me,...guests])tell2(
q,async p=>void(p.looks=null));if(!crew2.length)crew2=await help(way);else{let was=crew2.map(k=>k.behind);for(let k of crew2)k.dir=way;for(let k of crew2)k.set("walking");await s.carry(
1500,e=>crew2.forEach((k,i)=>k.behind=lerp(was[i],way*(40+i*13)*u,e)))}for(let k of crew2)k.dir=-way,k.pushes=!0;let from=T,exit=w.exits(g,-way)&&Math.abs((way>0?x0:x1)-T)<FAR5*u,end=exit?
(way>0?x0:x1)-way*110*u:T-way*24*u;open=exit,there=!1,by&&tell2(by,p=>p.walk(clamp3(mid+way*(cart-off),...p.range()),"walk"));for(let k of crew2)k.set("walking");await s.carry(clamp3(
Math.abs(end-from)/(75*u)*1e3,1400,6e3),k=>{T=lerp(from,end,k*(.4+.6*k)),exit||(low=90*u*ease(clamp3(k*1.6-.6,0,1))),put3()}),car.away(0),top2.away(0);for(let k of crew2)k.remove();
crew2=[]}gripOf(q,way){let{id}=q.pack.moves.carry,name=lend(q.pack,KNOB,GRIP2,!0),last=[20,14];return f=>last=wayOf(q.pack,id,f,name,way)||last}laid(q,dir){let id=q.pack.states.give?.[0],
at4=id&&wayOf(q.pack,id,q.pack.total(id)-1,lend(q.pack,BOX4,gift()),dir);return at4?Math.abs(at4[0])*q.cell:q.lays}async lugs(s,pack3,to,way,gives){let{u}=s,k=s.little({x:to}),box=s.
prop(pack3,-999,-999),high=()=>headOf2(k)*k.cell,on2=!0,out2=0;s.tick(()=>{if(!on2)return!1;let low=k.sink*k.pack.h*k.cell;return box.at(k.x,s.ground.y-high()+low-k.lift),k.sink!==
1&&out2++,box.el.style.visibility=out2<3?"hidden":"",!0}),await s._(k.rise(way)),await s.wait(200),on2=!1,k.set("happy");let y=s.ground.y-high();await s.carry(360,t=>box.at(k.x,lerp(
y,s.ground.y+u,t*t)-6*u*hill(t))),s.sound("thump",{x:k.x,loud:.4}),gives(box),k.leave()}async crowned(s,x,from,tell2){let{p,hat:id}=x,{u}=s,on2=putOn(p.pack,p.wears,id),at4=hatPic(
p,on2,without(p,on2)),pic3=at4&&outlined(hat(p.pack,HATS.indexOf(id)+1));if(!pic3){s.burst(p.x,p.y-p.high,COLOURS4,14,40,2*u),this.box.wear(p.id,id);return}let h=s.prop(pic3,from.x,
from.y,"",{cell:p.cell}),spot2=()=>[p.x+facing(p)*at4.dx*p.cell,p.y-at4.dy*p.cell];tell2(p,async q=>q.loop(q.pick("quiet"))),s.sound("hop",{x:from.x,loud:.5}),await s.carry(900,k=>{
let[a2,b2]=spot2(),e=ease(k);h.at(lerp(from.x,a2,e),lerp(from.y,b2,k*k*k)-58*u*hill(Math.min(1,k*1.05))*(1-k*.15))}),h.away(0),this.box.wear(p.id,id),s.sound("dressed",{x:p.x,loud:.6});
let[a,b]=spot2();s.burst(a,b-6*u,["#ffffff","#ffd45e","#ffabc0"],14,34,2*u),await s.wait(500)}async dance(s,l,crew2,tell2){let all2=[s.pet,...l.map(g=>g.pet)],{u}=s,on2=!0;s.every(
430,()=>{if(!on2)return;let p=one(all2);s.burst(p.x+rnd12(-60,60),p.y-p.high-rnd12(10,90),COLOURS4,14,60,u*2)}),s.sound("fanfare",{x:s.pet.x,loud:.6});for(let k of crew2)k.set("hap\
py");s.each(l,p=>p.loop(p.pick("party"))),await tell2(s.pet,async p=>p.loop(p.pick("party"))),await s.wait(7e3),on2=!1;for(let p of all2)s.world.count(p,"party");s.each(l,p=>p.loop(
p.idle())),s.set(s.pet.idle())}};function headOf2(k){let{w,h,px}=k.pack.draw(k.look,"resting",0,{dir:k.dir,like:k.pet.player.dress}),top2=px.findIndex(Boolean);return h-Math.floor(
top2/w)-1}function outlined({w,h,px}){let d={w:w+2,h:h+2,px:Array((w+2)*(h+2)).fill(null)};return px.forEach((c,i)=>d.px[(Math.floor(i/w)+1)*d.w+i%w+1]=c||null),ink2(d),d}function trimmed({
w,h,px}){let xs=[],ys=[];px.forEach((c,i)=>c&&(xs.push(i%w),ys.push(Math.floor(i/w))));let[x0,x1,y0,y1]=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],n=x1-x0+1;
return{w:n,h:y1-y0+1,px:Array.from({length:n*(y1-y0+1)},(_,i)=>px[(y0+Math.floor(i/n))*w+x0+i%n])}}var HUES={gold:["#fff6c4","#ffd45e","#e0912c","#7a4a1c"],rose:["#ffe0ea","#ff7f9c","#d43f6a","#6e2342"],mint:["#e2fff2","#6fe8b8","#2fae8a","#1b5a52"],sky:["#e4f6ff","#6cc4ec","#3a\
86d8","#22427e"],plum:["#f3e6ff","#c39bff","#8a5fe0","#44307c"],lime:["#f6ffd8","#a8e85e","#5fae3a","#2f5a28"]},DIGITS2=[".###.#...##..###.#.###..##...#.###.","..#...##....#....#..\
..#....#...###.",".###.#...#....#...#...#...#...#####",".###.#...#....#..##.....##...#.###.","...#...##..#.#.#..#.#####...#....#.","######....####.....#....##...#.###.",".###.#....\
#....####.#...##...#.###.","#####....#...#...#...#....#....#...",".###.#...##...#.###.#...##...#.###.",".###.#...##...#.####....#....#.###."],dots3=text2=>[...String(text2)].flatMap(
(c,n)=>[...DIGITS2[c]].flatMap((x,i)=>x==="#"?[[n*6+i%5,Math.floor(i/5)]]:[])),chance=n=>{let x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)},SHAPES={peony:()=>[...ball(
30,1,0),...ball(22,.72,0),...ball(12,.4,1)],ring:()=>[...ball(30,1,0),...ball(16,.42,1)],willow:()=>ball(26,1,0).map(([x,y],i)=>[x*(i%2?1:.62),y*(i%2?.8:.55)-.2,0]),heart:()=>around(
36,a=>[Math.sin(a)**3*.95,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17]),star:()=>around(40,a=>{let k=a/(2*Math.PI)*10%2,n=Math.floor(a/(2*Math.PI)*5),at4=i2=>{
let r=i2%2?.42:1,b=i2*Math.PI/5-Math.PI/2;return[Math.cos(b)*r,Math.sin(b)*r]},i=n*2+Math.floor(k),[p,q]=[at4(i),at4(i+1)],e=k%1;return[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e]})},around=(n,fn,hue=0)=>Array.
from({length:n},(_,i)=>[...fn(i/n*2*Math.PI),hue]),ball=(n,r,hue)=>around(n,a=>[Math.cos(a+r)*r,Math.sin(a+r)*r],hue),KINDS3=Object.keys(SHAPES);function firework(kind2,wide2,hues,seed=1){
let w=wide2|1,drip=kind2==="willow",h=Math.round(w*(drip?1.35:1.12)),mid=w>>1,R5=mid-3,l=SHAPES[kind2]().map(([x,y,hue],i)=>({x,y,hue:HUES[hues[hue%hues.length]],k:chance(seed*71+i)})),
tail=drip?9:6;return{w,h,at:t=>draw4(w,h,l,t,{mid,R:R5,drip,tail})}}function draw4(w,h,l,t,{mid,R:R5,drip,tail}){let px=Array(w*h).fill(null),put3=(x,y,c)=>{x>=0&&x<w&&y>=0&&y<h&&(px[y*
w+x]=c)};for(let{x,y,hue,k}of l){let end=.74+.26*k;if(!(t>=end))for(let i=tail;i>=0;i--){let q=t-i*(drip?.035:.022);if(q<0)continue;let far3=1-(1-Math.min(1,q*1.15))**3.2,fall=(drip?
.62:.2)*q*q,a=Math.round(mid+x*R5*far3),b=Math.round(mid+(y*far3+fall)*R5),old=Math.max(0,(t-.5)/.5),tone=Math.min(3,Math.floor((t<.16?0:1)+old*1.6+i/(tail+1)*2));if(!(t>.62&&chance(
k*991+Math.floor(t*26)*7+i)<(t-.62)*1.7)&&(put3(a,b,hue[tone]),i<2&&t<.86))for(let[m,n]of[[1,0],[0,1],[1,1]])put3(a+m,b+n,hue[Math.min(3,tone+(m&&n?1:0))])}}let f=5-t*60;for(let y=-5;y<=
5&&f>0;y++)for(let x=-5;x<=5;x++)(Math.abs(x)+Math.abs(y)<f||!(x*y)&&Math.abs(x+y)<f*1.4)&&put3(mid+x,mid+y,"#ffffff");return px}function yearInSky(year,each=5){let l=dots3(year).map(
([x,y],i)=>({x:x*each+4,y:y*each+4,k:chance(i+5),k2:chance(i*3+1),n:Math.floor(x/6)})),w=23*each+8-each+1,h=7*each+34,mx=w/2,my=4+3*each,hues=["gold","rose","mint","sky"],big=each>
8?2:1;return{w,h,mid:my,at(t){let px=Array(w*h).fill(null),put3=(x,y,c)=>{x>=0&&x<w&&y>=0&&y<h&&(px[y*w+x]=c)};for(let{x,y,k,k2,n}of l){let hue=HUES[hues[n%4]],fly=Math.min(1,t/.16),
far3=1-(1-fly)**3,out2=Math.max(0,(t-.74-k*.1)/.16);if(out2>=1)continue;let a=Math.round(mx+(x-mx)*far3),b=Math.round(my+(y-my)*far3+out2*out2*26),lit3=Math.sin(t*60+k2*40)>.55,c=out2?
hue[1+Math.floor(out2*2.9)]:hue[0];if(out2>.3&&k2<out2-.2||(put3(a,b,c),out2))continue;let rim=fly<1||lit3?hue[0]:hue[1];for(let q=-big;q<=big;q++)for(let p=-big;p<=big;p++){let far4=Math.
hypot(p,q);far4&&far4<big+.45&&put3(a+p,b+q,far4>big-.1&&(big>1||p&&q)?hue[2]:rim)}if(lit3)for(let[p,q]of[[1,0],[-1,0],[0,1],[0,-1]])put3(a+p*(big+1),b+q*(big+1),hue[2])}return px}}}
var INK16="#241c30",rocket=hue=>{let[h,c,d]=HUES[hue];return sketch({k:INK16,h,c,d,w:"#ffffff",s:"#c08a4e",t:"#8a562f"},"....k....","...khk...","..khcdk..","..khcdk..",".khcccdk.",
".kkkkkkk.",".kwwwwck.",".khcccdk.",".khcccdk.",".kwwwwck.",".khcccdk.",".kkkkkkk.","....st...","....st...","....st...","....st...","....st...","....st...","....st...","....st...")},
crate=pic(34,13,(x,y)=>{if(!y||y===12||!x||x===33)return INK16;if(y===1)return"#e0ac6c";if(y===6)return"#6e4226";if(x<4||x>29)return y<6?"#b27a42":"#8a562f";let a=Math.abs(x-16.5),
b=Math.abs(y-6);return a<5&&a+b*1.6<5.4?"#ffd45e":y<6?"#c08a4e":"#a06a3a"}),CLOCK2={w:66,h:96,dial:[33,33]};function clock(left,text2,lit3=null){let{w,h}=CLOCK2,[cx,cy]=CLOCK2.dial,
px=Array(w*h).fill(null),put3=(x,y,c)=>{x=Math.round(x),y=Math.round(y),x>=0&&x<w&&y>=0&&y<h&&(px[y*w+x]=c)},rect=(x,y,a,b,c)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)put3(x+i,y+j,
c)};rect(26,54,14,10,INK16),rect(27,54,12,10,"#3a3f86"),rect(27,54,3,10,"#5a62b8"),rect(36,54,3,10,"#2a2c62"),rect(20,86,26,4,INK16),rect(21,86,24,4,"#3a3f86"),rect(21,86,5,4,"#5a6\
2b8"),rect(12,89,42,7,INK16),rect(13,90,40,5,"#d99a2c"),rect(13,90,40,1,"#ffe9a0"),rect(13,94,40,1,"#8a5a1c"),rect(4,62,58,25,INK16),rect(5,63,56,23,"#e8b040"),rect(5,63,56,1,"#fff\
0b0"),rect(5,85,56,1,"#9a6420"),rect(7,65,52,19,INK16),rect(8,66,50,17,"#1c1838");let s=String(text2),from=33-Math.round((s.length*12-2)/2),on2=lit3===null?["#ffd45e","#e0912c"]:lit3%
2?["#ffffff","#ffd45e"]:["#ffd45e","#ff7f9c"];for(let[x,y]of dots3(s))rect(from+x*2,68+y*2,2,2,on2[0]),put3(from+x*2+1,68+y*2+1,on2[1]);for(let y=-28;y<=28;y++)for(let x=-28;x<=28;x++){
let r=Math.hypot(x,y),side2=(x+y)/Math.max(1,r);r>27.4||put3(cx+x,cy+y,r>26.3?INK16:r>21.6?side2<-.7?"#ffe9a0":side2<.5?"#e8b040":"#a86c22":r>20.6?INK16:r>19.4&&side2<0?"#d9cdb4":"\
#fff8e6")}for(let i=0;i<12;i++){let a=i*Math.PI/6,big=i%3===0;for(let r=big?14.6:16.6;r<=18;r++)put3(cx+Math.sin(a)*r,cy-Math.cos(a)*r,big?"#3a3f86":"#9a93b8"),big&&put3(cx+Math.sin(
a)*r+(i%6?0:1),cy-Math.cos(a)*r+(i%6?1:0),"#3a3f86");let[m,n]=[Math.round(cx+Math.sin(a)*24),Math.round(cy-Math.cos(a)*24)],c=lit3===null?"#fff3c4":[HUES.rose,HUES.mint,HUES.sky,HUES.
plum][(i+lit3)%4][(i+lit3)%2];rect(m-1,n-1,3,3,"#8a5a1c"),rect(m-1,n-1,2,2,c)}rect(cx-4,2,9,5,INK16),rect(cx-3,3,7,4,"#e8b040"),rect(cx-3,3,3,2,"#ffe9a0"),rect(cx-2,0,5,3,INK16),rect(
cx-1,1,3,2,"#ff7f9c");let hand=(turn2,long,c,thick)=>{let a=turn2*2*Math.PI;for(let r=-2;r<=long;r+=.5){let x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r;put3(x,y,c),thick&&put3(x+1,y,c)}},
t=-Math.max(0,left);return hand(t/43200,10,INK16,!0),hand(t/3600,16,"#3a3f86",!0),hand(Math.floor(t)/60,17,"#e8465a"),rect(cx-1,cy-1,3,3,INK16),put3(cx,cy,"#ffd45e"),{w,h,px}}var board=({
w,px})=>({w,h:CLOCK2.h-62,px:px.slice(w*62)});var LEAD=52e3,LAST=13e3,QUARTER=15*6e4,HOUR2=36e5,LATE2=HOUR2,LONGEST3=17e4,AFTER=24e3,AGAIN6=1500,READY=27e3,ALONE2=5e3,KEY="pixel-mascots.newyear",midnight=(t=Date.now())=>{let d=new Date(
t);return d.getMonth()===11&&d.getDate()===31?new Date(d.getFullYear()+1,0,1).getTime():0},passed=(t=Date.now())=>{let d=new Date(t);return d.getMonth()||d.getDate()!==1?0:new Date(
d.getFullYear(),0,1).getTime()},somewhere=(t=Date.now(),ahead=LEAD+15e3)=>{let at4=Math.ceil(t/QUARTER)*QUARTER,y=new Date(at4+14*HOUR2).getUTCFullYear(),from=Date.UTC(y,0,1)-14*HOUR2;
return at4-t<=ahead&&at4>=from&&at4<=from+26*HOUR2?at4:0},yearOf=at4=>new Date(at4+15*HOUR2).getUTCFullYear(),ROCKETS={"moby firework":[[-6,46]],"rollo fireworks":[[-5,41]],"nook s\
tand":[[-10,50],[-1,54],[7,50]]},rocketsOf=p=>ROCKETS[`${p.pack.id} ${p.wears}`],gala=(pack3,t)=>festive(pack3,{season:!0},t)?.id,said2={get last(){try{return+localStorage.getItem(
KEY)||0}catch{return 0}},set last(y){try{localStorage.setItem(KEY,y)}catch{}}},NewYear=class{constructor(world,hush=()=>!1){Object.assign(this,{world,hush,on:null,asked:0,first:0,done:0,
pause:0})}get soon(){return!!this.on||!!somewhere(Date.now(),LEAD+6e4)}get near(){return!!somewhere()}get quiet(){let w=this.world;return w.empty||w.mode()!=="off"||this.hush()||document.
hidden}think(){if(this.on)return;let t=Date.now(),at4=midnight(t);if(at4&&at4-t<=LEAD&&at4-t>LAST&&this.done!==at4)return void(this.quiet||this.world.still||now()<this.pause||this.
call(at4));let was=passed(t);!was||this.quiet||said2.last>=yearOf(was)||now()-this.world.born<6e3||(t-was<LATE2&&!this.world.still?this.begin(was,!0):this.wish(yearOf(was)))}wish(year){
let p=this.world.pets.find(p2=>!p2.silent&&!p2.asking);p&&(said2.last=year,p.say("Happy New Year!",null,6e3))}call(at4){let w=this.world,{together}=w,{room:room2}=together,t=now();
if(!room2)return this.begin(at4);if(t<this.asked)return;this.first||=t,this.asked=t+AGAIN6;let l=together.shared.pets().filter(p=>!together.resting(p));if(l.length<2||t-this.first>
ALONE2)return this.begin(at4);let lead=l[l.length>>1];room2.start("newyear",lead,[lead,...l.filter(p=>p!==lead)])}cast(){let w=this.world,ok2=w.pets.filter(p=>!p.held&&!p.gone&&!p.
dead&&!p.asking&&!p.leaving&&p.status!=="waiting"),sky2=s=>s.y-w.view((s.x0+s.x1)/2,s.y-1).y0,grounds=[...new Set(ok2.map(p=>p.ground))].filter(s=>s&&!s.hang),good=s=>Math.min(sky2(
s),260*w.unit)+Math.min(s.x1-s.x0,700)*.3+ok2.filter(p=>p.key===s.key).length*20,best=grounds.sort((a,b)=>good(b)-good(a))[0],there=ok2.filter(p=>!best||p.key===best.key).sort((a,b)=>a.
x-b.x),lead=there[there.length-1>>1];return lead?[lead,...ok2.filter(p=>p!==lead&&w.standing(p).some(s=>s.key===lead.key))]:[]}begin(at4,late2=!1){let w=this.world,[p,...rest]=this.
cast();p&&(this.done=at4,this.plan={at:at4,late:late2},p.go(async()=>{await p.down(),p.cast=p;let s=p.scene=new Scene(p);s.asked=!0,s.name="newyear",await w.together.land(s);let l=rest.
filter(q=>!q.held&&!q.dead).map(q=>new Guest(q,p));s.guests.push(...l);for(let g of l)g.pet.part=s;await s._(Promise.race([this.show(s,l),s.wait(LONGEST3)])),s.close(),p.scene===s&&
(p.scene=null),await p.settle()},"group"))}async show(s,l){let w=this.world,t=Date.now(),{late:late2=!1,at:at4=somewhere(t)||t+LEAD}=this.plan||{},zero=now()+at4-t,left=()=>(zero-now())/
1e3,here=late2||midnight(t)===at4,year=yearOf(at4),{u}=s,me=s.pet,all2=[me,...l.map(g2=>g2.pet)],tell2=teller(s,l);this.plan=null,this.on=s,s.star=me,s.risks.push(()=>{this.on===s&&
(this.on=null,this.first=this.asked=0,here&&left()<0?said2.last=year:left()*1e3>LAST&&Object.assign(this,{done:0,pause:now()+6e3}))}),here&&(this.done=at4),late2||(s.says(me,here?"\
Almost midnight!":"Somewhere it is almost midnight!",3200),s.each(l,p=>p.play(p.pick("meet"))),await s.wait(1600));let came=[];if(late2||left()>READY/1e3+8){let most2=late2?15e3:left()*
1e3-READY;await s._(Promise.race([this.arrives(s,l,all2,came,tell2),s.wait(most2)]))}let wide2=s.ground.x1-s.ground.x0,bodies=all2.reduce((n,p)=>n+p.half*2,0),boxes=wide2-bodies*1.2>
(CLOCK2.w+78)*u,gap=Math.min((CLOCK2.w+(boxes?82:6))*u,wide2*.6),free=Math.max(gap,bodies*1.35*gap/(wide2-gap));s.shade(0),s.central=!0,await s.gather(l,free);let next=all2.filter(
p=>p.x>me.x).sort((a,b)=>a.x-b.x)[0],g=s.ground,mid=clamp3(next?(me.x+me.half+next.x-next.half)/2:me.x+me.half+free/2,g.x0+35*u,g.x1-35*u),base=()=>s.ground.y+u,flat2=base()-s.world.
view(mid,base()-20*u).y0<CLOCK2.h*u,face12=(...a)=>flat2?board(clock(...a)):clock(...a),big=s.prop(face12(left(),year-1),mid,base(),"pxm-back");s.eyes=()=>mid;for(let p of all2)tell2(
p,async q=>{q.dir=Math.sign(mid-q.x)||q.dir,q.looks=()=>s.open?{x:mid,y:base()-60*u}:null,q.loop(q.idle())});s.sound("creak",{x:mid,loud:.5}),s.shot(all2,big);let shown="";s.tick(()=>{
let n=Math.ceil(left()),text2=n>10?year-1:n>0?n:year,lit3=n>0?null:Math.floor(-left()*3),key=`${n>0?n:0} ${lit3}`;return key!==shown&&big.show(face12(n,text2,lit3).px),shown=key,!0});
let boxed=boxes&&!late2&&!all2.some(rocketsOf)?this.boxes(s,mid,base):null;if(await s.all([big.up(1100),boxed?.up()]),!late2&&left()>15){let p=one(all2.filter(p2=>p2!==me).concat(all2.
length<2?me:[]));s.wait((left()-14.5)*1e3).then(()=>!p.silent&&s.says(p,"Make a wish …",2600))}late2||await this.count(s,all2,left,tell2),late2||await s.wait(left()*1e3),s.shade(
.45),s.sound("gong",{x:mid,loud:.9}),s.sound("crowd",{x:mid,loud:.6});let tune2=s.music("newyear",{loud:.45}),hush=s.mute(all2.filter((_,i)=>i%4));for(let p of all2)tell2(p,async q=>{
q.looks=null,q.loop(q.pick("party"))},6e4),w.count(p,"party");s.best(all2,big),this.cheer(s,all2),await this.sky(s,mid,base,year,boxed,all2.filter(rocketsOf)),tune2.stop(),hush(),s.
shade(0),s.endShot();for(let p of all2)tell2(p,async q=>q.loop(q.pick("happy")||q.idle()));await s.wait(900),s.sound("creak",{x:mid,loud:.4});for(let p of all2)tell2(p,async q=>q.loop(
q.idle()));await s.all([big.down(900),boxed?.down()]),await s.wait(500),this.leave(came),await s.all(all2.filter(p=>p.tries?.gala).map(p=>tell2(p,q=>this.redress(q,null),25e3)))}async redress(p,wear){
let{x}=p;p.looks=null,await p.exit(),this.wears(p,wear),p.asked=!0,await p.wait(500+Math.random()*500),await p.enter(),await p.walk(x,"run"),p.loop(p.idle())}wears(p,wear){p.tryOn(
wear&&[wear,p.colour]),p.tries&&(p.tries.gala=!0)}leave(came){let w=this.world;for(let p of came)w.friends.get(p.id)===p.friend&&w.farewell(p.id)}async arrives(s,l,all2,came,tell2){
let w=this.world,me=s.pet,g=s.ground,wide2=g.x1-g.x0;for(let p of w.pets)!all2.includes(p)&&!p.asking&&!p.held&&!p.gone&&!p.dead&&p.status!=="waiting"&&w.standing(p).some(q=>q.key===
g.key)&&this.joins(s,l,all2,p);s.risks.push(()=>{if(this.leave(came),!(now()<this.pause))for(let p of all2)p.tries?.gala&&!p.dead&&setTimeout(()=>!p.dead&&!this.on&&p.go(()=>this.redress(
p,null)),1500)});let own3=all2.map(p=>gala(p.pack)&&p.wears!==gala(p.pack)&&tell2(p,q=>this.redress(q,gala(q.pack)),25e3)),out2=new Set(w.pets.map(p=>p.pack.id)),rest=w.packs.filter(
p=>gala(p)&&!out2.has(p.id)).sort((a2,b2)=>!ROCKETS[`${a2.id} ${gala(a2)}`]-!ROCKETS[`${b2.id} ${gala(b2)}`]||Math.random()-.5),size2=p=>(p.pack||p).body.w*w.unit,room2=wide2-(CLOCK2.
w+10)*s.u-all2.reduce((n,p)=>n+size2(p)*1.15,0),fit=rest.filter(p=>room2>size2(p)*1.15?(room2-=size2(p)*1.15,!0):!1),sides=[[],[]],[a,b]=[-1,1].map(d=>all2.filter(p=>Math.sign(p.x-
(g.x0+g.x1)/2)===d).length);fit.sort(()=>Math.random()-.5).forEach(p=>sides[+(a+sides[0].length>b+sides[1].length)].push(p));let in_=sides.flatMap((list2,i)=>{let x=i?g.x1:g.x0;return list2.
map(p=>{let to=x+(i?-1:1)*size2(p)*.6;return x+=(i?-1:1)*size2(p)*1.15,[p,to]}).reverse().map(([p,to],n)=>{let q=w.invite(p.id,p.id,{wear:gala(p)},g,to);return q?(came.push(q),this.
joins(s,l,all2,q),tell2(q,async q2=>{q2.asked=!0,await q2.wait(300+n*1400+i*500),await q2.enter(),await q2.walk(to,"run"),q2.dir=i?-1:1,q2.loop(q2.idle())},25e3)):null})});await s.
all([...own3,...in_].filter(Boolean))}joins(s,l,all2,p){let g=new Guest(p,s.pet);p.part=s,s.guests.push(g),l.push(g),all2.push(p)}async count(s,all2,left,tell2){let row3=[...all2].
sort((a,b)=>a.x-b.x),from=Math.floor(row3.length/2);await s.wait((left()-10)*1e3);for(let n=Math.min(10,Math.ceil(left()-.2));n>0;n--){await s.wait((left()-n)*1e3);let p=row3[(from+
n*Math.max(1,Math.round(row3.length*.38)))%row3.length];p.silent||s.says(p,`${n}!`,800),s.sound(n>3?"tick":"drum",{x:p.x,loud:n>3?.9:.7})}}cheer(s,all2){let row3=[...all2].sort((a,b)=>a.
x-b.x),n=row3.length,some3=n<4?row3:[row3[0],row3[n>>1],row3[n-1]],rest=row3.filter(p=>!some3.includes(p));some3.forEach((p,i)=>s.wait(150+i*260).then(()=>!p.silent&&s.says(p,"Happ\
y New Year!",3600,{loud:.4}))),rest.filter((_,i)=>i%2===0).slice(0,3).forEach((p,i)=>s.wait(6200+i*1500).then(()=>!p.silent&&s.says(p,one(["Happy New Year!","Hooray!","Wow!"]),2400,
{loud:.3})))}boxes(s,mid,base){let{u}=s,l=[];for(let side2 of[-1,1]){let x=mid+side2*54*u;for(let i=0;i<4;i++){let hue=["rose","gold","mint","sky","plum"][(i+(side2>0?2:0))%5],a=x+
(i-1.5)*7*u,b=base()-5*u;l.push({hue,x:a,y:b,prop:s.prop(rocket(hue),a,b,"pxm-back")})}l.push({box:!0,prop:s.prop(crate,x,base(),"pxm-back")})}let go=up=>s.all(l.filter(x=>x.prop).
map(x=>x.prop[up?"up":"down"](up?900:700)));return{up:()=>go(!0),down:()=>go(!1),take(side2){let x=l.find(q=>!q.box&&q.prop&&Math.sign(q.x-mid)===side2)||l.find(q=>!q.box&&q.prop);
if(!x)return null;let{prop}=x;return x.prop=null,{...x,prop}}}}async sky(s,mid,base,year,boxes,armed){let{u}=s,v=s.world.view(mid,base()-60*u),top2=v.y0,room2=base()-top2,high=Math.
max(0,room2-105*u),size2=clamp3(Math.round(high/u*.75),Math.min(45,Math.max(25,Math.round(room2/u*.55))),111),each=clamp3(Math.floor(Math.min(high/u/14,(v.x1-v.x0)/u/28)),4,12),reach3=Math.
min((v.x1-v.x0)/2,400*u),lo=Math.max(v.x0+size2/2*u,mid-reach3),hi=Math.min(v.x1-size2/2*u,mid+reach3),spot2=k=>{let x=lerp(lo,Math.max(lo,hi),k),near6=(CLOCK2.w/2+size2/2)*u;return high||
Math.abs(x-mid)>near6?x:clamp3(mid+(k<.5?-near6:near6),lo,Math.max(lo,hi))},height=k=>top2+(size2/2+3)*u+Math.max(0,high-size2*u)*k,shots=[[0,.32,.45,"peony",["gold","rose"],1],[250,
.7,.3,"peony",["sky","gold"],1],[900,.5,.1,"ring",["rose","gold"],.9],[1700,.12,.6,"ring",["mint","rose"],.8],[2e3,.88,.5,"ring",["plum","gold"],.85],[2800,.44,.05,"willow",["gold"],
1.1],[3300,.7,.7,"peony",["mint","sky"],.7],[4200,.24,.3,"heart",["rose"],1],[4700,.78,.35,"star",["gold"],1],[5300,.52,.2,"peony",["plum","mint"],.95],[6100,.05,.7,"peony",["lime",
"gold"],.75],[6400,.95,.6,"peony",["rose","sky"],.8],[6900,.36,.2,"ring",["sky","plum"],1],[7300,.66,.1,"willow",["plum"],1.05],[8e3,.16,.4,"peony",["mint","gold"],.95],[8400,.86,.4,
"heart",["rose"],.95],[8900,.5,.3,"star",["mint"],.9],[10900,.5,0,"year"],[12600,.03,.8,"peony",["rose","gold"],.7],[12900,.97,.8,"peony",["mint","gold"],.7],[14e3,.12,.7,"ring",["\
sky","gold"],.75],[14300,.88,.7,"ring",["plum","rose"],.75],[15600,.2,.4,"willow",["gold"],1],[15800,.8,.4,"willow",["gold"],1],[16300,.5,.1,"peony",["gold","rose"],1.15],[16500,.32,
.35,"peony",["sky","plum"],.9],[16700,.68,.35,"peony",["plum","mint"],.9],[16900,.08,.5,"peony",["rose","gold"],.9],[17e3,.92,.5,"peony",["mint","gold"],.9],[17300,.42,.6,"ring",["\
lime","gold"],.8],[17400,.58,.6,"ring",["rose","sky"],.8]].map(async([ms,x,y,kind2,hues,k],i)=>{await s.wait(ms);let to=kind2==="year"?[clamp3(mid,v.x0+12*each*u,v.x1-12*each*u),top2+
(4+3.5*each)*u+Math.max(0,high-14*each*u)*.35]:[spot2(x),height(y)],from=this.muzzle(armed,to[0],u)||boxes?.take(to[0]<mid?-1:1);await this.rises(s,from,to,hues?.[0]||"gold",base);
let f=kind2==="year"?yearInSky(year,each):firework(kind2,Math.round(size2*k),hues,i+1);await this.bursts(s,f,to,kind2)});await s.all([...shots,s.wait(AFTER-4e3)])}muzzle(armed,x,u){
let l=armed.filter(p2=>!p2.dead&&!p2.gone&&!p2.held).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x)),p=Math.random()<.7?l[0]:one(l);if(!p)return null;let[ahead,up]=one(rocketsOf(p)||[
[0,30]]);return p.wobble(.05),{x:p.x+p.dir*ahead*u,y:p.y-(up-23)*u}}async rises(s,from,[x1,y1],hue,base){let{u}=s,x0=from?from.x:x1+(Math.random()-.5)*40*u,y0=from?from.y:base()+22*
u,it=from?.prop||s.prop(rocket(hue),x0,y0,"pxm-back"),ms=clamp3((y0-y1)/(230*u)*1e3,520,1150);s.sound("whistle",{x:x1,loud:.32,pitch:.9+Math.random()*.5});let trail=0;await s.carry(
ms,t=>{let k=1-(1-t)**1.7,x=lerp(x0,x1,ease(t)),y=lerp(y0,y1+10*u,k),low=Math.max(0,y-base());it.at(x,Math.min(y,base()),low),!(t-trail<.045||y>base())&&(trail=t,s.bit(x+(Math.random()-
.5)*2*u,y,{color:one(HUES.gold.slice(0,3)),size:one([1,2,2])*u,ms:420,to:[[(Math.random()-.5)*6*u,12*u,0]]}))}),it.away(0)}bursts(s,f,[x,y],kind2){let{u}=s,c=s.prop({w:f.w,h:f.h,px:f.
at(0)},x,y,"pxm-back"),down2=(kind2==="year"?f.h-f.mid:f.h-f.w/2)*u,ms=kind2==="year"?5200:kind2==="willow"?2700:1900,t0=now();c.at(x,y+down2),s.sound("boom",{x,loud:.85,pitch:1.1+
Math.random()*.4}),kind2!=="peony"&&s.wait(kind2==="year"?900:700).then(()=>s.sound("crackle",{x,loud:.85}));let last=0;return s._(new Promise(ok2=>{s.tick(()=>{let n=Math.floor((now()-
t0)/1e3*20);if(n===last)return!0;last=n;let t=n*50/ms;return t<1?c.show(f.at(t)):(c.away(0),ok2()),t<1})}))}};var INK17="#1d1420",art=(rows3,inks3)=>({w:rows3[0].length,h:rows3.length,px:[...rows3.join("")].map(c=>c==="#"?INK17:inks3[c]||null)}),SIGNS=[art(["...........","....####...","..#\
#ggg##..",".#gGGggg##.","#gGgggggd#.","#ggggggdd##","#gggggggdd#","#dggggdddd#",".##ddddd##.","...#####...","..........."],{g:"#8a90a0",G:"#b9bfcc",d:"#646a7a"}),art(["...........",
".#######...",".#wwwww##..",".#wlllw#w#.",".#wwwww###.",".#wlllllw#.",".#wwwwwww#.",".#wlllllw#.",".#wwwwwww#.",".#########.","..........."],{w:"#fffdf7",l:"#aab6cc"}),art([".##...\
..##.","#ss#...#ss#","#sss#.#sss#",".#sss#sss#.","..#sssss#..","...#sSs#...","..###S###..",".#rr###rr#.","#r##r#r##r#","#r##r#r##r#",".#rr#.#rr#."],{s:"#c9d2e0",S:"#8b9bb0",r:"#e04\
53c"})],KEY2=art([".####........","#yyyy########","#y##yyyyyyyy#","#y##yy###y#y#","#yyyy#..#y#y#",".####...####."],{y:"#ffc93f"}),CHILLI=art([".........##..","........#e#..",".....\
.###e#..","....##rrre#..","..##rRrrrr#..",".#rrrrrrrd#..","#rrrrrrrd#...",".##rrddd#....","...####......"],{r:"#f0503c",R:"#ff9a80",d:"#b9342a",e:"#3f9a3a"}),SOCK=art(["..######...",
"..#rrrr#...","..#wwww#...","..#rrrr#...","..#wwww#...","..#wwww##..",".#wwwwwwr#.","#wwwwwwrr#.","#wwwwwrr#..",".#######..."],{w:"#e9e2d2",r:"#6f8fd8"}),DIE=art([".########.","#ww\
wwwwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwrrwww#","#wwwrrwww#","#wrrwwrrw#","#wrrwwrrw#","#wwwwwwww#",".########."],{w:"#fffdf7",r:"#e0453c"}),BUBBLE=[19,21];function bubble(what){let[
w,h]=BUBBLE,px=Array(w*h).fill(null),set2=(x,y,c)=>px[y*w+x]=c;for(let y=0;y<18;y++)for(let x=0;x<w;x++){let edge3=x===0||x===w-1||y===0||y===17;(x===0||x===w-1)&&(y===0||y===17)||
set2(x,y,edge3?INK17:"#fffdf7")}[[8,"#fffdf7",10],[9,"#fffdf7",9]].forEach(([,c])=>[8,9,10].forEach(x=>set2(x,17,c)));for(let[x,y,c]of[[7,18,INK17],[8,18,"#fffdf7"],[9,18,"#fffdf7"],
[10,18,"#fffdf7"],[11,18,INK17],[8,19,INK17],[9,19,"#fffdf7"],[10,19,INK17],[9,20,INK17]])set2(x,y,c);if(typeof what=="number")for(let i=0;i<what;i++)for(let[x,y]of[[0,0],[1,0],[0,
1],[1,1]])set2(4+i*5+x,8+y,INK17);else what.px.forEach((c,i)=>c&&set2(4+i%what.w,3+Math.floor(i/what.w),c));return{w,h,px}}var beats=a=>(a+1)%3,won=(a,b)=>a===b?0:a===beats(b)?1:-1,
most=l=>[0,1,2].map(k=>l.filter(x=>x===k).length).reduce((a,n,k,all2)=>n>all2[a]?k:a,0),HABITS={turns:mine=>mine.length?(mine.at(-1)+1)%3:0,copies:(mine,yours)=>yours.at(-1)??1,stays:(mine,yours)=>mine.
length?won(mine.at(-1),yours.at(-1))<0?beats(mine.at(-1)):mine.at(-1):1,late:(mine,yours)=>yours.length?beats(yours.at(-1)):2,rock:(mine,yours,rnd13)=>rnd13()<.67?0:rnd13()<.5?1:2,
counts:(mine,yours)=>yours.length?beats(most(yours)):1,changes:(mine,yours,rnd13)=>mine.length?(mine.at(-1)+(rnd13()<.5?1:2))%3:2},habitOf=pack3=>{let l=Object.keys(HABITS);return HABITS[pack3.
games?.hand]||HABITS[l[[...pack3.id].reduce((n,c)=>n+c.charCodeAt(0),0)%l.length]]},BUTTON=48,GAP3=8;function board2(s,g,at4){let e=el("div","pxm-extra pxm-score",s.world.layer),text2=el(
"span","",e),stop=el("button","",e);e.setAttribute("role","status"),stop.textContent="×",stop.ariaLabel=s.world.t("game_stop"),stop.onclick=()=>g.stop(),s.parts.add(e);let was="",
put3=()=>{let{x,y}=at4(),v=s.screen,wide2=e.offsetWidth,left=clamp3(x-wide2/2,v.x0+6,Math.max(v.x0+6,v.x1-wide2-6));return e.style.transform=`translate(${Math.round(left)}px,${Math.
round(Math.max(v.y0+6,y-e.offsetHeight))}px)`,e.isConnected};return s.tick(put3),{el:e,off(){let last=e.animate?.({opacity:[1,0]},250);last?last.onfinish=()=>e.remove():e.remove()},
set(line3){line3!==was&&(text2.textContent=was=line3,put3())}}}var pic2=({w,h,px},k)=>{let c=el("canvas",""),g=c.getContext("2d");return Object.assign(c,{width:w,height:h}),c.style.
width=`${w*k}px`,px.forEach((v,i)=>{v&&(g.fillStyle=v,g.fillRect(i%w,Math.floor(i/w),1,1))}),c},brief2=(p,id,secs4)=>p.play(id,{rate:Math.min(1.6,Math.max(1,p.pack.total(id)/p.pack.
fps(id)/secs4))}),hop5=(s,p,high=5)=>{s.still||p.root.animate?.([0,high,0].map((k,i)=>({translate:`0 ${-k*s.u}px`,easing:i?"ease-in":"ease-out"})),{duration:240})},WINS=2,WAITS=25e3;
async function rps(s,g){let{pet:p,world:w,u}=s,t=w.t,wide2=3*BUTTON+2*GAP3,v=s.screen,room2=p.half+14*u+wide2,side2=p.pack.turn!=="dir"&&p.x+room2>v.x1-6||p.x+room2>v.x1-6?-1:1,mid=()=>clamp3(
p.x+side2*(p.half+14*u+wide2/2),v.x0+wide2/2+6,v.x1-wide2/2-6),foot=()=>p.y-Math.max(6,(p.high-BUTTON)/2),far3=room2+12*u,around2=side2>0?[p.x-p.half,p.x+far3]:[p.x-far3,p.x+p.half];
g.kept=aside(s,...around2),p.dir=side2,p.loop(p.pick("quiet")),p.looks=()=>({x:mid(),y:p.y-p.high/2});let row3=el("div","pxm-extra pxm-hand",w.layer);row3.setAttribute("role","grou\
p"),row3.ariaLabel=t("game_rps"),s.parts.add(row3);let pick2=null,buttons=SIGNS.map((x,i)=>{let b=el("button","",row3);return b.append(pic2(x,3)),b.ariaLabel=b.title=t(`game_sign${i}`),
b.onclick=()=>pick2?.(i),b});s.tick(()=>(row3.style.transform=`translate(${Math.round(mid()-wide2/2)}px,${Math.round(foot()-BUTTON)}px)`,row3.isConnected));let score=[0,0],sign=board2(
s,g,()=>({x:mid(),y:foot()-BUTTON-10})),tell2=()=>sign.set(t("game_score",{you:score[0],them:score[1],name:p.name})),k=2*u,shown=s.prop(bubble(0),0,0),{mine,yours}=p.fists||={mine:[],
yours:[]},show2=x=>{shown.show(bubble(x).px),shown.el.style.opacity=1},top2=()=>Math.max(v.y0+4,p.y-p.high-4*u-BUBBLE[1]*k);shown.el.style.width=`${BUBBLE[0]*k}px`,shown.el.style.opacity=
0,s.tick(()=>{let y=top2();return shown.el.style.transform=`translate(${Math.round(p.x-BUBBLE[0]*k/2)}px,${Math.round(y)}px)`,!0}),tell2(),s.say("Rock, paper or scissors?",6e3),s.voice(
p);let cheated=!1,same2=0;for(;Math.max(...score)<WINS;){let late2=0;row3.classList.add("pxm-on");let you=await s._(new Promise(ok2=>{pick2=ok2,late2=setTimeout(()=>ok2(null),WAITS)}));
if(clearTimeout(late2),pick2=null,row3.classList.remove("pxm-on"),you===null)return null;p.hush(),buttons.forEach((b,i)=>b.classList.toggle("pxm-mine",i===you)),await s.wait(200);let them=same2>
1?Math.floor(Math.random()*3):habitOf(p.pack)(mine,yours,Math.random);for(let n of[1,2,3])show2(n),hop5(s,p),s.sound("tick",{loud:.8,pitch:1+n*.06}),await s.wait(330);show2(SIGNS[them]),
s.sound("pop"),await s.wait(750),p.pack.games?.cheats&&!cheated&&won(you,them)>0&&score[0]<WINS-1&&(cheated=!0,await s.wait(350),p.dir=-side2,s.sound("huh",{loud:.4}),await s.wait(
500),them=beats(you),show2(SIGNS[them]),s.sound("flap",{loud:.7}),await s.wait(250),p.dir=side2,s.react("gotcha"),s.says({x:p.x,y:top2()},"It was that all along.",1700),s.voice(p),
await s.wait(1700)),mine.push(them),yours.push(you);for(let l of[mine,yours])l.splice(0,l.length-12);let r=won(you,them);same2=r?0:same2+1,r&&score[r>0?0:1]++,tell2(),buttons[you].
dataset.is=r>0?"won":r<0?"lost":"same",s.sound(r>0?"coin":r<0?"lose":"twang",{loud:.5}),r<0&&hop5(s,p,9),await s.wait(1e3),shown.el.style.opacity=0,buttons.forEach(b=>{b.classList.
remove("pxm-mine"),delete b.dataset.is})}return row3.classList.add("pxm-over"),score[0]>score[1]}var LASTS2=20,GOAL2=12,FIELD=620;async function snacks(s,g){let{pet:p,world:w,u}=s,
P=p.pack,to=w.together.stage(p,FIELD*u);to.key!==p.key&&await s.jump(to,clamp3(p.x,...p.range(to)));let v=s.screen,[l,r]=p.range(),[lo,hi]=[Math.max(l,v.x0+p.half),Math.min(r,v.x1-
p.half)],wide2=Math.min(hi-lo,FIELD*u),a=clamp3(p.x-wide2/2,lo,hi-wide2),b=a+wide2,floor2=p.y;g.kept=aside(s,a-p.half,b+p.half),s.eyes=()=>p.x;let run2=P.moves.run||P.moves.walk,pace2=190*
u,rate=clamp3(pace2/(run2.speed*p.cell*P.fps(run2.id)),.8,3),dine=P.games?.eats||P.states.dine?.[0],[bx,by,at4]=P.games?.bite||[...P.mouth||[P.body.w*.4,P.body.h*.5],7],likes=P.foods.
some(f=>f.id==="chilli"),bad=likes?SOCK:w.packs.flatMap(q=>q.foods.some(f=>f.id==="chilli")?[q.thing("chilli")]:[])[0]||CHILLI,foods=P.foods.filter(f=>!f.reward).map(f=>P.thing(f.id)),
lip=()=>({x:p.x+p.dir*bx*p.cell,y:p.y-by*p.cell}),drops4=new Set,sign=board2(s,g,()=>({x:(a+b)/2,y:floor2-p.high-70*u})),tell2=left=>sign.set(t("game_caught",{n:got,of:GOAL2,time:`\
0:${String(Math.ceil(left)).padStart(2,"0")}`})),t=w.t,got=0,last=0,begun=0,next=0,where=p.x,busy=0,hot=0,n=0;tell2(LASTS2),p.loop(p.pick("quiet")),s.say("You point, I run!",1900),
s.voice(p),await s.wait(2e3),p.hush(),s.sound("whistle",{loud:.5}),p.looks=()=>{let d=[...drops4].filter(d2=>!d2.done).sort((x,y)=>y.y-x.y)[0];return d?{x:d.x,y:d.y}:{x:p.x+p.dir*60*
u,y:v.y0}};let drop2=(clock2,t2)=>{let nasty=n>2&&Math.random()<.2,thing=nasty?bad:one(foods),gap=lerp(1.05,.68,clock2/LASTS2),reach3=pace2*gap*.95,x=clamp3(where+(Math.random()*2-
1)*reach3,a,b);where=clamp3(x,a,b),n++,next=t2+gap*1e3;let h=thing.h*u,q=s.prop(thing,x,v.y0,"pxm-falls");drops4.add({q,thing,nasty,x,y:v.y0-h/2,h,v:(floor2-v.y0+h)/lerp(2.9,2.1,clock2/
LASTS2),at:0})},eaten=(d,t2)=>{s.sound(d.nasty?"slurp":"gulp",{loud:.8});let inks3=d.thing.px.filter(c=>c&&c!==INK17&&!/^#[0-3]/.test(c)),m=lip();for(let i=0;i<6;i++)s.bit(m.x,m.y,
{color:one(inks3)||"#fff",size:2*u,to:[[(Math.random()-.5)*26*u,-8*u*Math.random()],[(Math.random()-.5)*40*u,40*u]],ms:520});d.nasty?(got=Math.max(0,got-1),hot=t2+1500,busy=hot,s.react(
"laugh")):(got++,got===GOAL2&&s.sound("fanfare",{loud:.5}))};return await s._(new Promise(ok2=>{s.tick(t2=>{begun||=t2;let dt=Math.min(.05,last?(t2-last)/1e3:0),clock2=(t2-begun)/1e3;
if(last=t2,p.air||p.held)return!0;clock2<LASTS2-2.4&&t2>=next&&drop2(clock2,t2);let goal=clamp3(w.look?.x??p.x,a,b),off=goal-p.x;if(t2>=busy){if(Math.abs(off)>5*u||p.player.id===run2.
id&&Math.abs(off)>u){let d=Math.sign(off);(p.player.id!==run2.id||p.dir!==d)&&(p.dir=d,p.loop(run2.id,{rate})),p.x+=d*Math.min(Math.abs(off),pace2*dt)}else(p.player.id===run2.id||hot||
p.player.id===dine)&&p.loop(p.pick("quiet"));hot=0}else if(hot&&Math.random()<dt*26){let[x,y]=mouth(p);s.bit(x,y,{color:one(["#ff5a3c","#ffb340","#ffe08a"]),size:3*u,to:[[p.dir*(14+
26*Math.random())*u,-(4+14*Math.random())*u,0]],ms:480})}for(let d of drops4){if(d.eat){let k=clamp3((t2-d.eat)/d.ms,0,1),m=lip();if(d.q.at(lerp(d.x,m.x,Math.sqrt(k)),lerp(d.y,m.y,
k*k)+d.h/2),k<1)continue;d.q.el.style.clipPath="inset(0 0 50% 0)",d.bit?t2-d.bit>90&&(d.q.away(0),drops4.delete(d)):(d.bit=t2,eaten(d,t2),d.nasty&&p.loop(p.pick("scared"),{rate:2}));
continue}if(d.done){let k=(t2-d.done)/1e3;k<.34?d.q.at(d.x+d.way*k*40*u,floor2-hill(k/.34)*9*u):k<.8?d.q.at(d.x+d.way*.34*40*u,floor2,d.h*ease((k-.34)/.46)):(d.q.away(0),drops4.delete(
d));continue}d.y+=d.v*dt,d.q.at(d.x,d.y+d.h/2);let soon=(floor2-by*p.cell-d.y)/d.v;if(t2>=busy&&soon<.24&&soon>-.08&&Math.abs(d.x-p.x)<p.half*.95){let turned3=d.x-p.x;Math.abs(turned3)>
p.half*.4&&(p.dir=Math.sign(turned3)),d.eat=t2,d.ms=Math.max(90,soon*1e3),busy=t2+d.ms+190,dine&&p.player.play(dine,{dir:p.dir,at:Math.max(0,at4-3),rate:3/P.fps(dine)/(d.ms/1e3)})}else
d.y+d.h/2>=floor2&&(d.done=t2,d.way=Math.random()<.5?-1:1,s.sound("step",{x:d.x,loud:.5}))}return tell2(Math.max(0,LASTS2-clock2)),clock2<LASTS2||drops4.size?!0:(ok2(),!1)})})),s.sound(
"whistle",{loud:.5}),w.most(p,"caught",got),got>=GOAL2}var FAR6=240,LOUD2=560,TRIES2=3,LONG2=5e4;async function sneak(s,g){let{pet:p,world:w,u}=s,P=p.pack,t=w.t,to=w.together.stage(
p,560*u);to.key!==p.key&&await s.jump(to,clamp3(p.x,...p.range(to)));let item=lend(P,"your key",KEY2),v=s.screen,sign=board2(s,g,()=>({x:p.x,y:p.y-p.high-46-4*u})),look2=()=>w.look||
{x:p.x,y:p.y},till=now()+LONG2,say2=(text2,ms)=>s.says(p,text2,ms),where=()=>look2().x<p.x?-1:1,side2=()=>P.turn==="dir"?1:where(),k=side2(),key=null,tries=TRIES2,mine=!1,free=!1;g.
sign=sign,sign.set(t("game_has",{name:p.name})),g.kept=[];let flee=async()=>{let[a,b]=p.range(),lo=Math.max(a,v.x0+p.half),hi=Math.max(lo,Math.min(b,v.x1-(P.turn==="dir"?p.laid(item)+
8*u:p.half))),{x}=look2(),spots2=P.turn==="dir"?[x-FAR6*u,hi]:[x-FAR6*u,x+FAR6*u].filter(q=>q>=lo&&q<=hi),far3=[...spots2].sort((m,n)=>Math.abs(m-p.x)-Math.abs(n-p.x))[0]??(x-lo>hi-
x?lo:hi),at4=clamp3(far3,lo,hi);p.item=item,p.loop(P.moves.carry.id,{item}),await s.walk(at4,"carry"),k=side2(),p.dir=k,p.item=null,await s._(p.player.play(p.pick("give"),{item,dir:k,
rate:2,had:!0}));let x1=p.x+k*p.laid(item);p.loop(p.pick("quiet")),key={q:s.prop(KEY2,x1,p.y,"",{of:p}),x:x1,y:p.y},s.sound("clink",{loud:.4})},fetch=async()=>{if(mine){mine=!1;let[
a2,b2]=p.range(),far4=p.apart(item,null),x0=key.x,x1=clamp3(x0,Math.max(a2,v.x0)+(P.turn==="dir"?far4:0),Math.min(b2,v.x1)),y0=Math.min(key.y,p.y);await s.carry(Math.max(160,Math.sqrt(
Math.max(0,p.y-y0)/1400)*1e3),q=>{key.x=lerp(x0,x1,q),key.y=lerp(y0,p.y,q*q),key.q.at(key.x,key.y)}),s.sound("clink",{loud:.6})}let[a,b]=p.range(),far3=p.apart(item,null),d=P.turn===
"dir"?1:Math.sign(key.x-p.x)||k;(key.x-d*far3<a-4||key.x-d*far3>b+4)&&(d=-d),P.turn==="dir"&&(d=1),await s.walk(key.x-d*far3,"run"),p.dir=d,key.q.away(0),key=null,await s._(p.player.
play(p.pick("take"),{item,dir:d,rate:2}))},has13=()=>{mine=!0,s.sound("keys",{loud:.8}),sign.set(t("game_got")),s.react("notice",{most:1})},trail=[],fast=!1,guard=null,seen3=!1;s.tick(
()=>{let q=look2(),n=now();for(trail.push([n,q.x,q.y]);trail[0][0]<n-140;)trail.shift();let[t0,x0,y0]=trail[0];return fast=n-t0>60&&Math.hypot(q.x-x0,q.y-y0)/((n-t0)/1e3)>LOUD2*Math.
max(1,u/1.5),guard&&Math.hypot(q.x-guard.x,q.y-guard.y)>5&&(seen3=!0),key&&(mine?(key.x=q.x+14+4*u,key.y=q.y+18+4*u,key.q.at(key.x,key.y),key.q.el.classList.contains("pxm-among")&&
key.q.el.classList.remove("pxm-among")):free&&Math.hypot(q.x-key.x,q.y-(key.y-3*u))<15*u&&has13()),!0});let away3=()=>mine&&Math.hypot(look2().x-p.x,look2().y-p.y)>FAR6*.8*u;for(p.
item=item,p.loop(P.moves.carry.id,{item}),say2("Look what I have!",1500),await s.wait(1500),await flee();now()<till;){guard=null,free=!0;let back7=-where();p.dir=back7,p.looks=()=>({
x:p.x+back7*300*u,y:p.y-p.high}),sign.set(mine?t("game_got"):t("game_away",{name:p.name})),sign.el.classList.remove("pxm-watch");let long=1e3+Math.random()*1500;for(let n=0;n<long&&
!(fast&&n>250);n+=40){if(away3())return finish();await s._(new Promise(ok2=>setTimeout(ok2,40)))}if(say2("?",700),await s._(new Promise(ok2=>setTimeout(ok2,420))),away3())return finish();
free=!1,p.dir=where(),p.looks=look2,sign.set(t("game_looks",{name:p.name})),sign.el.classList.add("pxm-watch"),seen3=!1,await s._(new Promise(ok2=>setTimeout(ok2,260))),guard={...look2()};
let stare=900+Math.random()*1100;for(let n=0;n<stare&&!seen3;n+=40)await s._(new Promise(ok2=>setTimeout(ok2,40)));if(seen3){if(guard=null,tries--,sign.set(t(tries?"game_seen":"gam\
e_lost",{n:tries})),s.react("laugh"),p.pack.states.shout?await s._(brief2(p,p.pick("shout"),1.5)):(s.voice(p,{as:P.sounds?.make?.angry?"angry":void 0,loud:.9}),hop5(s,p,9),say2("Sa\
w you!",1e3),await s.wait(700)),p.looks=null,await fetch(),!tries)break;await flee()}}return key&&await fetch(),p.dir=side2(),p.item=item,p.loop(P.moves.carry.id,{item}),await s.wait(
500),p.item=null,await s._(p.away()),!1;async function finish(){guard=null,free=!1,sign.set(t("game_yours"));let{x,y,q}=key,down2=w.bottom(x)+KEY2.h*u;return key=null,p.dir=where(),
p.looks=null,sign.el.classList.remove("pxm-watch"),await s._(new Promise(ok2=>{let t0=now();s.tick(t2=>{let at4=y+700*((t2-t0)/1e3)**2;return q.at(x,Math.min(at4,down2)-Math.max(0,
at4-(down2-KEY2.h*u)),Math.max(0,at4-(down2-KEY2.h*u))),at4<down2?!0:(q.away(0),ok2(),!1)})})),s.sound("coin",{loud:.6}),!0}}var LIST={rps:{play:rps,ok:()=>!0},catch:{play:snacks,ok:(p,w)=>w.
points},sneak:{play:sneak,ok:(p,w)=>w.points&&!!p.pack.hands&&!!p.pack.states.take&&!!p.pack.states.give}};var ASKS=9e3,NEAR5=420,Games=class{constructor(world,invites=()=>!1){this.world=world,this.invites=invites,this.now=null,this.ended=""}get on(){return this.now?.scene.open?this.now:
null}has(p){return this.on?.pet===p}list(p){return Object.keys(LIST).filter(id=>LIST[id].ok(p,this.world))}start(id,p){let w=this.world,make2=LIST[id];return!make2||!p||p.dead||p.held||
w.still||w.mode()!=="off"||!make2.ok(p,w)?!1:(this.stop("another game"),p.hush(),p.go(async()=>{await p.down(),p.cast=p;let s=p.scene=new Scene(p),g=this.now={id,pet:p,scene:s,stop:()=>this.
stop(),since:now(),typed:w.typed};this.ended="",s.risks.push(()=>{this.ended||queueMicrotask(()=>this.ended||=`cut off by: ${p.busy||(p.dead?"it left":"an error")}`)}),s.asked=!0,s.
name=id,p.root.classList.add("pxm-plays"),s.risks.push(()=>p.root.classList.remove("pxm-plays"));let good=await s._(make2.play(s,g));p.looks=null,p.item=null,await s._(this.over(g,
good)),s.close(),await p.settle()},"group"),!0)}async over({id,pet:p,scene:s,sign},good){let w=this.world;if(sign?.off(),this.ended=good===null?"left":good?"won":"lost",good===null)
return void s.say("Another time, then.",1800);if(w.count(p,"played"),good){w.count(p,"beaten"),w.earn(p,"game"),s.sound("tada",{loud:.6});let day2=dayOf(new Date);w.save.purse.won!==
day2&&(w.save.purse.won=day2,w.news(p,w.t("game_prize",{what:w.snack(p)}),"care"))}else s.sound("lose",{loud:.5});let{glad,sad}=p.pack.games||{},happy=id==="catch"||!good;id==="cat\
ch"?s.say(good?"That was tasty!":"A few got away.",2200):id==="sneak"?s.say(good?"Fine. Have it back.":"Mine now!",2200):s.say(good?"You win!":"I win!",2200),s.react(good?"notice":
"laugh"),await brief2(p,happy?glad||p.pick("party"):sad||p.pick("tickle"),2.6)}stop(why="its ×"){let g=this.on;if(!g)return;this.ended||=why,this.now=null;let p=g.pet;p.go(async()=>{
await p.away(),await p.back()})}press(e){let g=this.on;!g||now()-g.since<400||e.target.closest?.(".pxm-hand, .pxm-score")||g.pet.root.contains(e.target)||g.id==="sneak"&&this.world.
layer.contains(e.target)||this.stop("a click elsewhere")}think(){let w=this.world,g=this.on;if(g){let why=w.typed>g.typed?"typing":w.mode()!=="off"?"quiet hours":w.still?"holding s\
till":w.state.waiting?"waiting":"";why&&this.stop(why);return}if(!this.invites()||w.settings.surprises==="never"||w.still||w.calm()||w.state.waiting||!w.pointer||!w.odds.due("game"))
return;let near6=w.pets.filter(p=>!p.busy&&!p.roof&&!p.bubble&&w.free(p)&&now()-w.touched<4e3&&Math.hypot(w.look.x-p.x,w.look.y-p.y)<NEAR5*Math.max(1,w.unit));!near6.length||w.pets.
some(p=>p.scene)||this.ask(one(near6))}ask(p){let w=this.world,id=one(this.list(p));w.odds.took("game");let answers=[[w.t("game_yes"),()=>this.start(id,p)],[w.t("game_no"),()=>{}]];
id==="catch"?p.say("I could eat. Help me catch something?",answers,ASKS):id==="sneak"?p.say("I have your key. Come and get it!",answers,ASKS):p.say("Rock, paper, scissors?",answers,
ASKS),w.sounds.effect(p.pack.sounds?.make?.call?"call":"hm",{by:p,x:p.x,loud:.5})}};var W5=52,H6=38,FINE=2,INK18="#2a2433",SHADE="#dfe4f4",PUFFS3=[[12,13,11],[24,11,11],[38,12,11],[42,23,10],[30,27,11],[14,25,11]],DOTS2={w:12,h:14,puffs:[[7,4,3.4],[3.5,11,2.6]]};function puffy(w,h,puffs2,fine=1){
let inside2=(x,y,more)=>puffs2.some(([a,b,r])=>(x-a)**2+(y-b)**2<(r+more)**2),px=[];for(let j=0;j<h*fine;j++)for(let i=0;i<w*fine;i++){let x=Math.floor(i/fine),y=Math.floor(j/fine);
px.push(inside2(x,y,-1)?inside2(x+1,y+2,-1)?"#ffffff":SHADE:inside2(x,y,.3)?INK18:null)}return px}function trim2({w,h,px}){let[x0,x1,y0,y1]=[w,-1,h,-1];px.forEach((c,i)=>{if(!c)return;
let x=i%w,y=Math.floor(i/w);x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});let[W6,H7]=[Math.max(0,x1-x0+1),Math.max(0,y1-y0+1)];return{w:W6,h:H7,px:Array.
from({length:W6*H7},(_,i)=>px[(y0+Math.floor(i/W6))*w+x0+i%W6]||null)}}function grown({w,h,px},wide2,high){let k=Math.max(1,Math.floor(Math.min(wide2/w,high/h)));return k===1?{w,h,
px}:{w:w*k,h:h*k,px:Array.from({length:w*h*k*k},(_,i)=>px[Math.floor(i/(w*k*k))*w+Math.floor(i%(w*k)/k)])}}function drawn5(pic3,friend){let w=W5*FINE,h=H6*FINE,px=puffy(W5,H6,PUFFS3,
FINE),white=px.map(c=>c&&c!==INK18),put3=(p,x0,y0)=>p.px.forEach((c,i)=>{let x=x0+i%p.w,y=y0+Math.floor(i/p.w);c&&x>=0&&x<w&&y<h&&white[y*w+x]&&(px[y*w+x]=c)}),thing=friend?grown(trim2(
pic3),32,32):grown(trim2(pic3),72,50),mid=w/2+1;if(friend){let f=trim2(friend);put3(f,Math.round(33-f.w/2),Math.max(9,h-10-f.h)),mid=75}return put3(thing,Math.round(mid-thing.w/2),
Math.round(h/2-thing.h/2)),{w,h,px}}function cloud(layer2,unit,pic3,friend){let b=el("button","pxm-wish",layer2),add=(q,w,h)=>{let c=el("canvas","",b);return paint(c,q.w,q.h,q.px),
c.style.width=`${w*unit}px`,c.style.height=`${h*unit}px`,c};b.style.width=`${W5*unit}px`,b.style.height=`${(H6+DOTS2.h)*unit}px`,add(drawn5(pic3,friend),W5,H6);let dots4=add({w:DOTS2.
w,h:DOTS2.h,px:puffy(DOTS2.w,DOTS2.h,DOTS2.puffs)},DOTS2.w,DOTS2.h);return b.cloud=!0,b.lead=x=>{dots4.style.visibility=x===null?"hidden":"",x!==null&&(dots4.style.transform=`trans\
late(${Math.round(Math.max(8*unit,Math.min((W5-18)*unit,x-2*unit)))}px,${Math.round(H6*unit)}px)`)},b}var HERE2=6e4,LATE3=4e3,pixels=(w,rows3,ink3)=>({w,h:rows3.length,px:[...rows3.join("")].map(c=>ink3[c]||null)}),INK19={k:"#2a2433",w:"#ffffff",y:"#ffd34d"},HAND=pixels(12,["..kk..\
......",".kwwk.......",".kwwk.......",".kwwkkk.....",".kwwkwwkkk..","kkwwkwwkwwk.","kwkwwwwwwwk.","kwwwwwwwwwk.",".kwwwwwwwk..","..kwwwwwk...","..kkkkkkk..."],INK19),MOON=pixels(10,
["...kkkk...",".kkyyk....",".kyyk.....","kyyk......","kyyk......","kyyk.....k","kyyykk.kkk",".kyyyyyyk.",".kkyyyykk.","...kkkk..."],INK19),SCENES2=[{id:"photo",words:"wishPhoto",all:"\
wishPhotoAll",two:!0,pic:"photo"},{id:"party",words:"wishDance",pic:"party-5"},{id:"band",words:"wishBand",pic:"band"},{id:"hide",words:"wishHide",pic:"hidden"},{id:"goal",words:"w\
ishGoal",pic:"goals"},{id:"sit",words:"wishSit",two:!0},{id:"race",words:"wishRace",pic:"won"},{id:"story",words:"wishStory",two:!0,told:!0,pic:"story"}],portrait=p=>{let{pack:k}=p,
id=k.states.idle[0];return{w:k.W,h:k.H,px:k.draw(id,0,{...p.player.dress,shadow:!1})}},worn2=(p,id)=>{let{pack:k}=p,[bare2,on2]=[k.wear[0].id,id].map(w=>k.draw(k.states.idle[0],0,{
...k.dress(w,p.colour),shadow:!1}));return{w:k.W,h:k.H,px:Array.from(on2,(c,i)=>c!==bare2[i]?c:null)}},inColour=(p,colour)=>{let{pack:k}=p;return{w:k.W,h:k.H,px:k.draw(k.states.idle[0],
0,{...k.dress(p.wears,colour),shadow:!1})}},Wishes=class{constructor(world){this.world=world,this.on=null,this.hushed=0,this.last=now()}get may(){let{settings:s,still:still3,empty}=this.
world;return s.wishes&&s.bubbles&&!s.unlocked&&!s.through&&!still3&&!empty}words(key,v){let s=this.world.t(key,v);return s&&s!==key?s:""}of(p){let w=this.world,{together:g,settings:s}=w,
{pack:pack3}=p,out2=[],add=(id,words,pic3,needs,go,more={})=>words&&pic3&&out2.push({id,pet:p,words,pic:pic3,needs,go,...more});for(let x of SCENES2){let lead=x.told?w.pets.find(q=>q!==
p&&g.ready(x.id,q,!0)&&g.partners(x.id,q,!0).includes(p)):p;if(!lead||!g.ready(x.id,lead,!0))continue;let crowd=x.all&&g.others(p,!0).length>1,who=x.told?lead:x.two&&!crowd?this.friend(
p,g.partners(x.id,p,!0)):null;x.two&&!crowd&&!who||add(x.id,this.words(crowd?x.all:x.words,{name:who?.name}),x.pic?emblem("shared",x.pic):portrait(who),`scene:${x.id}`,()=>g.play(x.
id,lead,!0,who),{who,face:x.pic?who:null,ok:()=>g.ready(x.id,lead,!0)&&(!who||w.pets.includes(who))})}let f=one(pack3.foods.filter(x=>p.own.snacks[x.id]>0));f&&add(`feed:${f.id}`,this.
words("wishSnack",{what:f.name}),pack3.thing(f.id),`feed:${f.id}`,()=>p.feed(f.id),{ok:()=>p.own.snacks[f.id]>0});let wear=wearing(pack3,p.own,s),piece4=one(pack3.wear.slice(1).filter(
x=>bought("wear",x,p.own,s)&&!isOn(pack3,wear,x.id)));return piece4&&add(`wear:${piece4.id}`,this.words("wishWear",{what:piece4.name}),worn2(p,piece4.id),`wear:${piece4.id}`,()=>{p.
own.wear=putOn(pack3,wearing(pack3,p.own,s),piece4.id),p.dressUp(),w.count(p,`wear:${piece4.id}`)},{ok:()=>!isOn(pack3,wearing(pack3,p.own,w.settings),piece4.id)}),add("tap",this.words(
"wishStroke"),HAND,"tap",()=>{p.taps=3,p.tap()}),hushedNow(s)||add("quiet",this.words("wishQuiet"),MOON,"quiet",()=>this.quiet(p)),this.own(p,add),out2}own(p,add){let{together:g,settings:s}=this.
world,{pack:pack3}=p,x=pack3.wish,own3={own:!0},pic3=x&&emblem(p.id,x.pic);if(x){if(x.act){let a=pack3.acts?.find(q=>q.id===x.act);a&&add(`${p.id}:${x.act}`,a.name,pic3,`act:${x.act}`,
()=>p.special(x.act),own3)}else if(x.scene)g.ready(x.scene,p,!0)&&add(`${p.id}:${x.scene}`,this.words(x.words),pic3,`scene:${x.scene}`,()=>g.play(x.scene,p,!0),{...own3,ok:()=>g.ready(
x.scene,p,!0)});else if(x.colour){let is2=coloured(pack3,p.own,s),c=one(pack3.colours.filter(q=>q.id!==is2&&bought("colours",q,p.own,s)));c&&add(`${p.id}:colour`,this.words("wishCo\
lour",{what:c.name}),inColour(p,c.id),`colour:${c.id}`,()=>{p.own.colour=c.id,p.dressUp(),this.world.count(p,`colour:${c.id}`)},own3)}}}friend(p,l){let g=this.world.together,near6=l.
filter(q=>g.tie(p.id,q.id)==="friends"),fine=l.filter(q=>g.tie(p.id,q.id)!=="rivals");return one(near6.length&&Math.random()<.6?near6:fine)}start(pet,id){let w=this.world,p=pet||one(
w.pets.filter(q=>!q.friend&&this.clear(q)));if(!p||this.on)return!1;let all2=this.of(p),last=w.odds.fresh("wish:",all2,x=>x.id),l=id?all2.filter(x=>x.id===id||x.id.startsWith(`${id}\
:`)):last.length?last:all2,wish=one(l.flatMap(x=>x.own?[x,x,x]:x.who?[x,x]:[x]));return wish?(w.odds.took("wish",`wish:${wish.id}`,!0),this.on=Object.assign(wish,{left:WISH.stays*6e4,
el:null,asked:0}),p.go(()=>p.act("thinking")),!0):!1}clear(p){let w=this.world;return w.free(p)&&!p.asleep&&!p.roof&&!p.scene&&!p.part&&!p.busy&&!p.sink&&!p.side&&!w.together.hush?.
open}think(t){let w=this.world,gone=t-this.last;if(this.last=t,!this.may)return this.drop();if(this.on)return this.keep(t,gone);let today=dayOf(new Date),s=w.save;s.wish?.day!==today&&
(s.wish={day:today,had:!1},w.odds.dawn(),w.store()),!(s.wish.had||w.odds.t<(w.odds.pace.due.wish??0)||w.odds.t<w.odds.quiet)&&(w.calm()||w.games?.on||w.state.waiting||t-w.touched>HERE2||
w.pets.some(p=>["group","secret","held"].includes(p.busy))||this.start()&&(s.wish.had=!0,w.store()))}keep(t,gone){let w=this.world,o=this.on,p=o.pet;if(!w.pets.includes(p))return this.
drop();if(o.needs==="quiet"&&hushedNow(w.settings))return this.saw(p,"quiet");if(o.asked){if(t-o.asked<LATE3||p.busy)return;o.asked=0}let show2=w.mode()==="off"&&!w.games?.on&&!w.state.
waiting&&this.clear(p);if(o.who&&!w.pets.includes(o.who))return this.drop();if(o.off=show2&&o.ok&&!o.ok()?o.off||t:0,o.off&&t-o.off>LATE3/2)return this.hide();if(!show2)return this.
hide();o.off&&!o.el||p.bubble&&p.bubble!==o.el||((p.bubble!==o.el||!o.el)&&this.show(),t-w.touched<HERE2&&w.tag.on!==o&&(o.left-=gone),o.left<=0&&this.drop())}show(){let w=this.world,
o=this.on,p=o.pet;if(w.clouds){let b=cloud(w.layer,w.unit,o.pic,o.face&&portrait(o.face));b.setAttribute("aria-label",w.line(o.words)),b.onclick=()=>this.grant(),p.hush(),p.bubble=
b,p.placeBubble()}else p.say(o.words,()=>this.grant(),0);o.el=p.bubble,o.heard||w.sounds.effect("pop",{by:p,loud:.35,pitch:1.5}),o.heard=!0}hide(){let o=this.on;o?.el&&(this.world.
tag.on===o&&this.world.tag.hide(),o.pet.bubble===o.el&&o.pet.hush(),o.el=null)}drop(){this.on&&(this.hide(),this.on=null)}grant(){let o=this.on;!o||o.asked||(this.hide(),this.world.
tag.press(),o.asked=now(),o.go(),this.on===o&&(o.pet.asked=!0))}saw(p,what){let o=this.on;!o||o.pet!==p||o.needs!==what||(this.drop(),this.world.count(p,"wish"),this.world.coin(p,this.
words("wishThanks")))}quiet(p){this.hushed=now()+WISH.quiet*6e4,this.saw(p,"quiet"),p.sleep()}};var STEP5=28,LIFT=6,shifted=(was,is2)=>was.parts.length!==is2.parts.length||is2.parts.some((p,i)=>{let q=was.parts[i];return p.key!==q.key||Math.abs(p.x0-q.x0)>=.1||Math.abs(p.x1-q.
x1)>=.1}),TEXT="textarea, [contenteditable]:not([contenteditable=false]), input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=file])",CONTROLS="button, input\
, select, textarea, [role=button], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]",World=class{constructor({layer:layer2,packs,cast:cast2=[],
places:places3,settings,save,t,line:line3=text2=>text2,onSave=()=>{},onLevel=()=>{},onPanel=()=>{},onMenu=()=>!1,onOpen=()=>{},homeSide=()=>"right",still:still3,quakes=()=>layer2,lands=()=>{},
screens,heard,avoid=()=>[],taken=null,mail=null,parcels=null,tale=null,birthdays=null,naps=null,glides=!0,points=!0,invites,clouds=!0}){Object.assign(this,{layer:layer2,packs,cast:cast2,
places:places3,settings,save,t,line:line3,onSave,onLevel,onPanel,onMenu,onOpen,homeSide,quakes,lands,screens,heard,avoid,taken,naps,points,glides,clouds,stirred:now(),pets:[],parting:new Set,
friends:new Map,littles:new Set,toy:null,gone:!1,touched:now(),typed:-1e9,last:now(),born:now(),thought:0,looks:Math.floor(Math.random()*60),state:{state:"idle",helpers:[],waiting:null},
ids:new WeakMap,seen:new WeakMap,count_:0,steps:0,ends:new Map,told:new Set,tops:{}});let less=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this.
holds=still3||(()=>!!less?.matches),this.watched=Object.fromEntries(packs.map(p=>[p.id,watched(p)])),this.odds=new Odds(this),this.things=new Things(this),this.tag=new Tag(this),this.
spots=new Spots(this),this.post=new Post(this,mail),this.snailpost=new SnailPost(this,parcels),this.stories=new Stories(this,tale),this.party=new Party(this,birthdays),this.newyear=
new NewYear(this,()=>!!birthdays?.hush()),this.crew=new Crew(this),this.together=new Together(this),this.manners=new Manners(this),this.sounds=new Sounds(this),this.company=new Company(
this),this.games=new Games(this,invites),this.wishes=new Wishes(this),this.offs=[];let on2=(name,fn,o)=>{addEventListener(name,fn,o),this.offs.push(()=>removeEventListener(name,fn,
o))},touch2=()=>{this.touched=now()};layer2.onmousedown=e=>e.preventDefault(),on2("pointermove",e=>{touch2();let b=layer2.getBoundingClientRect();this.look={x:e.clientX-b.left,y:e.
clientY-b.top},this.pointer={x:e.clientX,y:e.clientY,down:e.buttons>0,touch:e.pointerType==="touch"},this.yield(),this.tag.point(e.target);let{x,y}=this.look;(this.tag.on||this.pets.
some(p=>Math.hypot(p.x-x,p.y-y)<NEAR3*Math.max(1,this.unit)+p.high))&&this.wake()},{passive:!0}),on2("pointerdown",e=>{touch2(),this.tag.press(),this.games.press(e);let b=layer2.getBoundingClientRect();
for(let p of this.pets){let s=p.bubble&&!p.asking&&p.said;s&&e.clientX-b.left>s.x&&e.clientX-b.left<s.x+s.w&&e.clientY-b.top>s.y&&e.clientY-b.top<s.y+s.h&&(p.bubble.contains(e.target)||
p.hush())}},{passive:!0});let up=e=>{this.pointer&&(this.pointer.down=!1),this.yield(),e.pointerType==="touch"&&(this.pointer=null)};on2("pointerup",up,{passive:!0}),on2("pointerca\
ncel",up,{passive:!0}),on2("visibilitychange",()=>this.sounds.obey()),on2("blur",()=>{this.pointer=null,this.yield()}),on2("pointerout",e=>{!e.relatedTarget&&e.pointerType!=="touch"&&
(this.pointer=null)},{passive:!0}),on2("keydown",touch2,!0);for(let e of["pointerup","click","keydown"])on2(e,q=>this.sounds.touch(q),{passive:!0,capture:!0});on2("input",e=>{touch2(),
this.typed=now();let x=e.target?.closest?.(TEXT);if(!x||this.layer.contains(x))return;let r=x.getBoundingClientRect(),b=layer2.getBoundingClientRect();this.company.note({x0:r.left-
b.left,x1:r.right-b.left,y0:r.top-b.top,y1:r.bottom-b.top})},!0);let ears=naps?null:listen(this);ears&&this.offs.push(ears.stop);let tick=t2=>{if(this.raf=requestAnimationFrame(tick),
this.step(this.dozed?Math.max(t2,now()):t2),this.dozed=!1,this.empty&&!this.parting.size)return this.rest();let early=this.naps?this.naps():ears?0:!1,ms=early===!1?0:nap(this,this.
last);if(!ms)return;ears?.see([layer2,...this.surfaces().flatMap(s=>s.el||[])]),cancelAnimationFrame(this.raf),this.raf=0,this.dozed=!0;let due4=this.last+ms-early;this.dozes=setTimeout(
()=>this.dozes=setTimeout(this.wake,due4-now()),due4-now()-25)};this.wake=()=>{clearTimeout(this.dozes),this.gone||(this.raf||=requestAnimationFrame(tick))},this.apply(settings),this.
wake()}get empty(){return this.settings.on===!1}rest(){clearTimeout(this.dozes),cancelAnimationFrame(this.raf),this.raf=0,this.sounds.close(),this.layer.classList.add("pxm-hidden")}get pace(){
let l=[...this.pets,...this.parting].filter(p=>p.air||p.player.id!==p.pack.moves.walk.id);return Math.max(0,...l.map(p=>p.going||0))*density()}get still(){return this.holds()}apply(s){
this.settings=s;let pets=this.empty?[]:s.pets;this.empty||this.wake(),this.unit=unitOf(s.size),this.layer.classList.toggle("pxm-through",s.through),this.layer.classList.toggle("pxm\
-hidden",this.mode()==="hidden"),this.measured=0;for(let p of[...this.pets])if(p.friend?this.empty||this.friends.get(p.id)!==p.friend:!pets.includes(p.id)){for(let t of this.things.
all)t.by===p&&this.together.put(t);this.parting.add(p),p.leave(),this.pets.splice(this.pets.indexOf(p),1);for(let t of[...this.things.set,...this.things.meals])t.pet===p&&this.things.
lift(t,!0)}for(let pack3 of pets.map(id=>this.packs.find(p=>p.id===id)))if(pack3&&!this.pets.some(p=>p.id===pack3.id)){for(let q of[...this.parting])q.id===pack3.id&&q.remove();let p=new Pet(
this,pack3);this.pets.push(p),p.x=p.free(p.homeX()),this.last-this.born>5e3&&setTimeout(()=>this.greet(p),2600)}if(!this.empty){for(let f of this.friends.values())if(!this.pets.some(
p=>p.friend===f)){let p=new Pet(this,f.pack,f);if(this.pets.push(p),f.called)continue;p.x=p.free(p.homeX()),setTimeout(()=>this.greet(p),2600)}}for(let p of this.pets)p.dressUp(),!s.
bubbles&&!p.asking&&p.hush();this.share(),this.things.trim(this.empty?0:s.things),this.sounds.on||this.sounds.close(),this.sync()}get family(){return this.pets.filter(p=>!p.friend)}welcome(id,pack3,{
of="",...how}={}){let p=this.packs.find(q=>q.id===pack3);if(!p||this.empty||this.packs.some(q=>q.id===id))return null;let f=this.friends.get(id);if(f?.pack===p){Object.assign(f,{of,
own:visiting(p,how)});for(let q of this.pets)q.friend===f&&q.dressUp()}else f||(this.friends.set(id,{id,pack:p,of,own:visiting(p,how)}),this.apply(this.settings));return this.pets.
find(q=>q.id===id)||null}invite(id,pack3,how,surface,x){let p=this.packs.find(q=>q.id===pack3);return!p||this.empty||this.friends.has(id)||this.pets.some(q=>q.id===id)?null:(this.friends.
set(id,{id,pack:p,of:"",own:visiting(p,how),called:{surface,x,waits:!0}}),this.apply(this.settings),this.pets.find(q=>q.id===id)||null)}farewell(id){for(let k of[...this.friends.keys()])
(!id||k===id)&&this.friends.delete(k);this.apply(this.settings)}know(){this.watched=Object.fromEntries(this.packs.map(p=>[p.id,watched(p)])),this.together.know()}greet(p){if(!(this.
gone||p.dead||this.together.welcome(p)))for(let q of this.pets){if(q===p||q.busy||q.status!=="idle"||q.roof||q.key!==p.key)continue;let x=q.reaction("arrives",p);x&&q.go(()=>q.respond(
x,p))}}mode(){return quietMode(this.settings)}types(place){if(typeof place=="string"){let s=this.surfaces().find(s2=>s2.place===place);place=s&&{x0:s.x0,x1:s.x1,y0:s.y,y1:s.y+40}}this.
touched=this.typed=now(),this.company.note(place)}calm(asked){return this.mode()!=="off"||!asked&&(now()<this.wishes.hushed||this.settings.quietTyping&&now()-this.typed<2500)}surfaces(){
if(this.measured===this.last)return this.all;this.measured=this.last,this.off=(this.avoid?.()||[]).filter(e=>e.isConnected&&this.shown(e)).map(e=>({e,r:e.getBoundingClientRect()}));
let b=this.layer.getBoundingClientRect(),out2=[],add=(place,key,x0,x1,y,{hang,high,of,apart:apart3,shut}={},e=null)=>{let all2=e&&of?.(e),part4=all2?{key,x0:all2.x0-b.left,x1:all2.
x1-b.left,y}:{key,x0,x1,y};out2.push({place,key,x0,x1,y,hang:!!hang,high:!!high,cut:!!all2,apart:!!apart3,shut:e&&shut?.(e)||[!1,!1],el:e,pad:e?.pad,parts:[part4]})};for(let p of this.
places)for(let e of p.elements?.()||[]){let r=e.isConnected&&this.shown(e)?e.getBoundingClientRect():null;if(!r||!e.drawn&&this.off.some(q=>q.e!==e&&q.e.contains(e))||r.width<60||r.
right<b.left+60||r.left>b.right-60)continue;let y=(p.at?.(e)??(p.hang?r.bottom:r.top))-b.top;if(y<0||y>b.height+1||!p.hang&&y<40)continue;let n=this.ids.get(e);n||this.ids.set(e,n=
++this.count_),add(p.id,`${p.id}#${n}`,Math.max(0,r.left-b.left),Math.min(b.width,r.right-b.left),y,p,e)}return this.join(out2),out2.some(s=>s.place==="floor")||add("floor","floor",
0,b.width,b.height),out2.some(s=>s.place==="ceiling")||add("ceiling","ceiling",0,b.width,0,{hang:!0}),this.all=out2}join(l){let row3=[...l].filter(s=>!s.hang&&!s.high&&!s.apart).sort(
(p,q)=>p.x0-q.x0);for(let s of row3){let to=row3.find(q=>q!==s&&!q.gone&&q.place===s.place&&Math.abs(q.parts[0].y-s.y)<LIFT&&q.x0<=s.x0&&s.x0-q.x1<=STEP5&&s.x0-q.x1>-LIFT);to&&(to.
x1=Math.max(to.x1,s.x1),to.y=Math.max(to.y,s.y),to.parts.push(...s.parts),s.gone=!0,l.splice(l.indexOf(s),1))}}slide(){for(let s of this.surfaces()){let was=this.ends.get(s.key);if(this.
ends.set(s.key,s),!was||!shifted(was,s))continue;let to=(x,half2)=>carriedAlong(x,was,s,half2);for(let p of this.pets)p.slide(s.key,to);this.spots.slide(s.key,to),this.snailpost.slide(
s.key,to);for(let l of this.littles)l.surface===s.key&&(l.x=to(l.x,0),l.way&&(l.way=l.way.map(x=>to(x,0))));for(let q of this.things.all)!this.things.coins.has(q)&&q.surface===s.key&&
!q.by&&(q.x=to(q.x,q.w*this.unit/2));this.toy&&this.toy.surface===s.key&&!this.toy.held&&(this.toy.x=to(this.toy.x,0))}}shown(e){if(e.drawn)return!0;let was=this.seen.get(e);if(was&&
this.last-was.at<250)return was.ok;let r=e.getBoundingClientRect(),hits=[.1,.35,.65,.9].map(k=>{let l=document.elementsFromPoint?.(r.left+r.width*k,r.top+Math.min(4,r.height/2))||[],
q=l.find(x=>!this.layer.contains(x));return!q||e.contains(q)||q.contains(e)||!this.solid(q,e)}),ok2=e.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})!==!1&&(r.height<
2||hits.some(Boolean));return this.seen.set(e,{at:this.last,ok:ok2}),ok2}solid(q,e){for(let x=q;x&&!x.contains(e);x=x.parentElement){if(x.matches("dialog, [role=dialog], [role=menu\
], [role=listbox], [aria-modal=true]"))return!1;let c=getComputedStyle(x).backgroundColor;if(!/^(transparent|rgba|.*\/)/.test(c))return!0}return!1}surface(key,x){let l=this.surfaces(),
s=l.find(q=>q.key===key);if(s||key!=="floor")return s;let off=q=>x===void 0?0:Math.max(q.x0-x,x-q.x1,0);return l.filter(q=>q.place==="floor").reduce((a,q)=>!a||off(q)<off(a)?q:a,void 0)}bottom(x){
let l=(this.screens?.()||[]).filter(s=>x>=s.x0&&x<=s.x1),low=s=>s.bar&&(x<s.bar.x0||x>s.bar.x1)?s.y1:s.work?.y1??s.y1;return l.length?Math.max(...l.map(low)):this.layer.clientHeight}behind(x,y){
return this.screens?.()?.length?Math.max(0,y-this.bottom(x)):0}view(x,y,half2=0){let v=this.screen(x,y),row3=(this.screens?.()||[]).filter(s=>s.y0<y-half2&&s.y1>=y+half2);for(let n=0;n<
row3.length;n++)for(let s of row3)Math.abs(s.x0-v.x1)<2&&(v.x1=s.x1),Math.abs(s.x1-v.x0)<2&&(v.x0=s.x0);return v}screen(x,y){let all2=this.screens?.();if(!all2?.length)return{x0:0,
y0:0,x1:this.layer.clientWidth,y1:this.layer.clientHeight};let off=s=>Math.hypot(Math.max(s.x0-x,x-s.x1,0),Math.max(s.y0-y,y-s.y1,0)),{x0,y0,x1,y1}=all2.reduce((a,s)=>off(s)<off(a)?
s:a);return{x0,y0,x1,y1}}ledge(s,side2){let all2=this.screens?.(),x=side2>0?s.x1:s.x0;return all2?.length?all2.some(q=>x+side2*14>q.x0&&x+side2*14<q.x1&&s.y-20>q.y0&&s.y-20<q.y1):s.
place!=="floor"&&(side2>0?x<this.layer.clientWidth-12:x>12)}nearer(s,x){let side2=x-s.x0<s.x1-x?-1:1,[l,r]=s.shut||[];return s.place==="floor"&&!this.exits(s,side2)&&this.exits(s,-side2)||
(side2<0?l&&!r:r&&!l)?-side2:side2}exits(s,side2){return!s.shut?.[side2<0?0:1]&&!this.ledge(s,side2)}reach(pet){return this.standing(pet).filter(s=>s.hang||(!s.high||pet.flies)&&s.
y-this.view((s.x0+s.x1)/2,s.y).y0>(pet.flies?pet.crest:pet.tall*pet.cell*.9))}roomy(pet,s){let l=this.pets.filter(p=>p!==pet&&!p.gone&&(p.heading||p.on)===s.key),taken=this.spots.taken(
s.key);return l.reduce((sum2,p)=>sum2+p.half*1.7,pet.half*1.7+taken)<=s.x1-s.x0}standing(pet){let l=this.surfaces().filter(s=>this.settings.places.includes(s.place)&&(!s.hang||pet.
pack.hang));return l.some(s=>!s.hang)?l:[...l,this.surface("floor")]}kept(x0,y0,x1,y1){if(this.surfaces(),!this.off.length)return null;let{left,top:top2}=this.layer.getBoundingClientRect();
return this.off.find(({r})=>r.left<x1+left&&r.right>x0+left&&r.top<y1+top2&&r.bottom>y0+top2)?.e||null}control(x,y,links=!1){let off=this.kept(x,y,x,y);if(off)return off;let b=this.
layer.getBoundingClientRect(),e=document.elementsFromPoint?.(x+b.left,y+b.top).find(q=>!this.layer.contains(q)),a=e?.closest("a[href]");return!e||a?links&&a?a:null:e.closest(CONTROLS)||
(getComputedStyle(e).cursor==="pointer"?e:null)}yield(){let at4=this.pointer,b=at4&&this.layer.getBoundingClientRect(),x=at4&&at4.x-b.left,y=at4&&at4.y-b.top,t=now();this.spots.yield(
at4,x,y);for(let p of this.pets){let up=at4&&(p.roof?y-p.y:p.y-y),far3=at4&&x-p.x,near6=at4&&Math.abs(far3)<p.half+6&&up>-2&&up<p.high+6,on2=!!near6&&!p.held&&!at4.down&&!!this.control(
x,y,!0);at4&&!at4.down&&!p.silent&&!p.air&&Math.abs(far3)<p.half+36&&up>-8&&up<p.high+34&&(p.nearTo=t+(at4.touch?3e3:400));let close=!p.held&&!p.silent&&!this.settings.through&&t<(p.
nearTo||0);on2!==!!p.yields&&p.root.classList.toggle("pxm-yield",p.yields=on2),close&&!p.close&&(p.dotted=0),close!==!!p.close&&p.root.classList.toggle("pxm-near",p.close=close)}}covers(p,x,s,talk=!0){
let high=p.pack.body.h*p.cell,wide2=p.half+4*this.unit;if(this.kept(x-wide2,s.hang?s.y+2:s.y-high,x+wide2,s.hang?s.y+high:s.y-2))return!0;for(let up of[.12,.5,.92,1+(p.pack.body.over??
8)/p.pack.body.h])for(let side2 of[-1,0,1])if(this.control(x+side2*wide2,s.hang?s.y+high*up:s.y-high*up))return!0;let b=p.asking&&p.bubble;if(!b||!talk)return!1;let at4=p.bubbleAt(
x,s);return[.1,.5,.9].some(k=>[.15,.85].some(m=>this.control(at4.x+k*b.offsetWidth,at4.y+m*b.offsetHeight)))}clear(p,s,near6=p.x){let[a,b]=p.range(s),l=[];for(let x=a;x<=b;x+=24)l.
push(x);l.sort((m,n)=>Math.abs(m-near6)-Math.abs(n-near6));let{left,top:top2}=this.layer.getBoundingClientRect(),full=x=>this.taken?.(x-p.half+left,(s.hang?s.y+2:s.y-p.high)+top2,x+
p.half+left,(s.hang?s.y+p.high:s.y-2)+top2),free=talk=>{let tries=this.taken?3:1/0;return l.find(x=>!this.crowded(p,x,s)&&!full(x)&&tries-- >0&&!this.covers(p,x,s,talk))};return free(
!0)??free(!1)}crowded(p,x,s){return this.spots.crowds(p,x,s)?!0:this.pets.some(q=>q!==p&&!q.gone&&(!q.air||q.busy==="hello")&&q.key===s.key&&Math.abs(q.bound-x)<(q.half+p.half)*.8)}above(x){
return this.surfaces().filter(s=>s.hang&&x>s.x0+30&&x<s.x1-30).sort((a,b)=>b.y-a.y)[0]}onState(s){this.state=s,this.share(),this.sync()}share(){let{state,crew:crew2=1/0}=this.state;
this.pets.forEach((p,i)=>p.react(i<crew2?state:"idle"))}onMoment(kind2,chat){let p=this.pets[0];if(this.steps=kind2==="tool"||kind2==="slip"?this.steps+1:0,!p)return;kind2==="tool"&&
this.steps<=TOOLS&&this.earn(p,"tool"),kind2==="slip"&&p.wince(),chat?.name&&this.settings.bubbles&&(kind2==="done"||kind2==="failed")&&this.news(p,this.t(kind2==="done"?"doneIn":"\
failedIn",{name:chat.name}),"","",()=>this.onOpen(chat.id));let all2=chat?[p]:this.pets;if(kind2==="failed")for(let q of all2)q.moment("failed");if(kind2==="done"){let news=this.settings.
snacks?this.snack(p):"";for(let q of this.pets)all2.includes(q)&&q.moment("done",q===p&&!chat?.name?news:""),this.count(q,"done"),this.earn(q,"done")}}sync(){this.crew.sync(this.empty||
this.mode()==="hidden"?[]:this.state.helpers.slice(0,this.settings.helpers)),this.ask()}ask(){let p=this.pets[0],{waiting:w,here,name}=this.state;w!==this.answered&&(this.answered=
null);let due4=!!w&&!this.answered;for(let q of this.pets)q.asking&&!q.bubble?.own&&(q!==p||!due4||q.asking!==w)&&q.hush();due4&&p&&!p.asking&&!p.silent&&!p.air&&!p.scene&&p.say(name&&
!here?this.t("needsYouIn",{name}):this.t("needsYou"),()=>this.answer(),here?5e3:0,w)}answer(){let w=this.state.waiting;this.answered=w,this.ask(),w&&this.onOpen(w)}nextLook(){return this.
looks++}store(){this.onSave(this.save)}treat(p){return one(p.pack.foods.filter(x=>bought("foods",x,p.own,this.settings)))}snack(p,f=this.treat(p)){return p.friend?"":(p.own.snacks[f.
id]=Math.min(MAX_SNACKS,p.own.snacks[f.id]+1),this.store(),this.t("snack",{name:f.name}))}coin(p,text2){if(p.friend)return;this.save.purse.found++,this.store(),this.count(p,"coin");
let bring=(tries=0)=>{this.gone||p.dead||(this.still||this.mode()!=="off"||tries>40?this.news(p,text2,"looks",coinIcon):now()<this.wishes.hushed?setTimeout(()=>bring(tries),1500):p.
held||p.air||p.silent||p.status!=="idle"||p.busy&&p.busy!=="sleep"?setTimeout(()=>bring(tries+1),1500):p.coin(text2))};bring()}lucky(odds=1/15){let{purse:purse2}=this.save;return this.
snailpost.on||this.settings.unlocked||purse2.lucky>=LUCKY||Math.random()>odds?!1:(purse2.lucky++,!0)}count(p,what){p.friend||(p.own.n[what]=(p.own.n[what]||0)+1,this.check(p),this.
wishes?.saw(p,what))}most(p,what,n){!p.friend&&n>(p.own.n[what]||0)&&(p.own.n[what]=n,this.check(p))}found(p,s){p.friend||p.own.secrets.includes(s.id)||(p.own.secrets.push(s.id),this.
earn(p,"secret"),this.news(p,this.t("found",{name:p.called(s.name)})),this.check(p))}eggs(){let known3=0,fresh=0;for(let p of this.pets.filter(q=>!q.friend))for(let s of p.secrets())
p.own.secrets.includes(s.id)?known3++:fresh++;return{known:known3,fresh,found:Object.values(this.save.pets).reduce((n,p)=>n+(p.secrets?.length||0),0)}}free(p,busy=!1){return(busy?p.
status!=="waiting"&&!p.asking:p.status==="idle")&&!p.held&&!p.air&&!p.silent&&!p.gone&&!["secret","group"].includes(p.busy)}scene(play,{lead,name,busy}={}){let p=lead?this.free(lead,
busy)&&lead:one(this.pets.filter(q=>this.free(q)));return!p||this.mode()!=="off"?!1:(p.go(async()=>{await p.down();let stage2=p.scene=new Scene(p);await stage2._(play(stage2)),name&&
(this.earn(p,"secret"),this.news(p,this.t("found",{name})))},"secret"),!0)}check(p){if(p.friend)return;let l=collect(p.pack,p.own);for(let a of l)a.earns&&this.earn(p,"badge"),this.
news(p,this.t("badge",{name:p.called(a.name)}),"finds",icon(p.id,a.id,a.metal));this.store()}news(p,text2,tab="finds",pic3="",act=null){if(p.friend||((p.queue??=[]).push([text2,tab,
pic3,act]),p.telling))return;p.telling=!0;let next=()=>{let s=p.queue.shift();if(!s||this.gone||p.dead){p.telling=!1;return}if(p.scene||p.air||p.silent){p.queue.unshift(s),setTimeout(
next,400);return}p.asking||p.say(s[0],s[3]===!1?null:s[3]||(()=>this.onPanel(p.id,s[1])),5e3,null,s[2]),setTimeout(next,5300)};setTimeout(next,700)}earn(p,kind2){if(p.friend)return;
let own3=p.own,a=levelOf(own3.xp);own3.xp+=XP[kind2]||0;let b=levelOf(own3.xp);if(this.store(),b===a)return;this.onLevel(p);let coins=this.settings.unlocked?0:levelCoins(b)-levelCoins(
a),up=(tries=0)=>{this.gone||p.dead||tries>40||(p.held||p.air||p.busy==="secret"||p.busy==="moment"?setTimeout(()=>up(tries+1),1500):p.growUp(b,coins))};setTimeout(up,1500)}ball(pet=this.
pets[0]){this.touched=now(),this.toy?(this.toy.remove(),this.toy=null):pet&&(pet.roof&&pet.go(()=>pet.down()),this.toy=new Ball(this,pet))}quake(from,force=1,asked=!1,on2=from.key){
if(this.still)return;if(this.lands({on:on2,force}),this.settings.shake){let px=1.5+10.5*force;this.quakes({on:on2,force})?.animate([0,px,-px*.6,px*.35,-px*.2,0].map(y=>({transform:`\
translateY(${y}px)`})),{duration:340})}let reach3=160+640*force,felt=(x,y)=>force*Math.max(0,1-Math.max(0,Math.hypot(x-from.x,y-from.y)-from.half)/reach3),yOf=key=>this.surface(key)?.
y??from.y;for(let t of this.things.set){let k=t.by?0:felt(t.x,yOf(t.surface));k<.02||(t.alt=Math.max(1,t.alt),t.v=-(Math.min(260,520*k)+260*k*Math.random()),k>.3&&(t.vx=Math.sign(t.
x-from.x||1)*160*k))}for(let l of this.littles){let k=felt(l.x,yOf(l.surface));!l.lift&&!l.leaving&&k>.02&&l.hop(16+26*k)}if(this.toy&&!this.toy.held){let k=felt(this.toy.x,yOf(this.
toy.surface));this.toy.vy=-500*k,this.toy.vx+=Math.sign(this.toy.x-from.x||1)*260*k}let weight=p=>p.pack.heavy||0,thrown=0;for(let p of this.pets){if(p===from||p.held||p.air||p.silent||
p.roof||p.sink||p.side||p.flat<1||weight(p)>weight(from)||from.cast&&p.cast===from.cast)continue;let k=felt(p.x,p.y)*(1-.6*weight(p));if(k<.01)continue;if(k<.08||k<.25&&p.busy){p.wobble(
k);continue}!thrown&&!asked&&this.sounds.effect("thump",{x:from.x,loud:1,pitch:.6,asked:from.answers}),setTimeout(()=>this.gone||this.sounds.effect("squeak",{by:p,loud:.8}),120+130*
thrown++);let slept=p.asleep,away3=k<.3?50*k:60+260*k;p.go(async()=>{await p.fall(Math.sign(p.x-from.x||1)*away3,-Math.min(380,160+900*k)-420*k,!1),slept&&await p.act("waking",{rate:1.3}),
await p.back()},"thrown")}}menu(p,keys2=!1){!this.onMenu(p.id,keys2)&&!p.friend&&this.onPanel(p.id)}meet(){let l=this.pets.filter(p=>!p.busy&&!p.roof&&p.status==="idle").slice(0,2).
sort((a2,b2)=>a2.x-b2.x),[a,b]=l;if(!b||a.key!==b.key)return;let mid=(a.x+b.x)/2,gap=(a.half+b.half)*.6+8,there=0;l.forEach((p,i)=>p.go(async()=>{await p.walk(mid+(i?gap:-gap)),there++;
for(let n=0;there<2&&n<80;n++)await p.wait(100);p.dir=i?-1:1;for(let n=0;n<2;n++)await p.act("meet");await p.walk(p.free(p.homeX()))}))}safely(f,pet){try{f()}catch(e){let what=String(
e?.message||e);if(this.told.has(what)||(this.told.add(what),(globalThis.reportError||console.error)(e)),!pet||pet.parting||pet.held||this.last-(pet.tripped||-5e3)<5e3)return;pet.tripped=
this.last,Promise.resolve(pet.go(()=>pet.back())).catch(()=>{})}}step(t){let past=Math.max(0,(t-this.last)/1e3),dt=Math.min(.05,past);if(this.last=t,this.safely(()=>this.sounds.obey()),
document.hidden)return;this.pets.length&&this.odds.step(Math.min(1,past))&&this.store();let look2=this.settings.eyes&&t-this.touched<4e3?this.look:null;this.safely(()=>this.slide()),
this.safely(()=>this.spots.ride());for(let p of[...this.pets,...this.parting])this.safely(()=>p.step(t,dt,look2),p);this.safely(()=>order(this.pets)),this.safely(()=>this.spots.step(
dt)),this.safely(()=>this.crew.step(t)),this.safely(()=>this.together.step(t));for(let l of[...this.littles])this.safely(()=>l.step(t));this.safely(()=>this.snailpost.step(t)),this.
safely(()=>this.toy?.step(dt,t)),this.safely(()=>this.things.step(dt)),this.safely(()=>this.tag.step(t)),this.safely(()=>this.water?.step(dt));let part4=this.unit*density()%1,between3=part4>
.01&&part4<.99;if((between3||this.between)&&sharpen(this.layer),this.between=between3,t-this.thought<300)return;this.thought=t,this.yield();for(let p of this.pets)this.safely(()=>p.
think(t),p);this.safely(()=>this.manners.step()),this.safely(()=>this.company.step(t)),this.safely(()=>this.games.think()),this.ask(),this.safely(()=>this.post.step(t)),this.safely(
()=>this.snailpost.think(t)),this.safely(()=>this.party.think(t)),this.safely(()=>this.newyear.think()),this.safely(()=>this.wishes.think(t)),this.settings.tidy&&this.things.old(this.
settings.tidy*6e4);let hidden=this.mode()==="hidden";hidden!==this.layer.classList.contains("pxm-hidden")&&(this.layer.classList.toggle("pxm-hidden",hidden),this.sync())}dispose(){
this.water?.end(),this.sounds.close(),this.snailpost.clear();for(let t of[...this.things.meals])this.things.lift(t);this.gone=!0,clearTimeout(this.dozes),cancelAnimationFrame(this.
raf);for(let f of this.offs)f();for(let p of[...this.pets,...this.parting])p.remove();this.layer.replaceChildren()}};var PLAIN2={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A c\
oin",coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",wishThanks:"Thank you! This is for you.",wishTip:"Click and it happens. There is a\
 coin in it for you.",wishPhoto:"A picture with {name}",wishPhotoAll:"A picture of all of us",wishDance:"Everybody dances",wishBand:"Make music together",wishHide:"Play hide and se\
ek",wishGoal:"Play football",wishSit:"Sit down beside {name}",wishRace:"Have a race",wishStory:"Hear a story from {name}",wishSnack:"A snack: {what}",wishWear:"Put this on: {what}",
wishStroke:"Be stroked",wishQuiet:"Five quiet minutes",wishColour:"Another colour: {what}",wishTower:"Build a tower of friends",snailParcel:"A bundle from the snail post: open it",
snailHere:"The snail post!",snailBrought:"From the snail post: {what}",snailKept:"New among the outfits: {what}. Click here to put it on.",seasonNew:"New for the season: {what}",rewardNew:"\
A present for you: {what}",birthdayMonth:"One month with you! Such a birthday needs a cupcake.",birthdayYear:"A year with you! The cake is a hat now, among the outfits.",birthdayYears:"\
{n} years with you! The cake hat has another candle.",coins:"Coins: {n}",needsYou:"A chat needs you",needsYouIn:"“{name}” needs you",doneIn:"“{name}” is done",failedIn:"“{n\
ame}” ran into a problem",open:"Open {name}'s panel",ball:"Ball",ballTip:"Drag it to throw it",thingTip:`Brought by {name}
Click to use, right-click to remove`,nestIn:"Click: {name} sits down",nestOut:"Click: {name} gets up",nestBack:"Click: {name} takes it back",nestPack:"Right-click: {name} packs it \
away",nestDrag:"Drag: put it somewhere else",version:"Version {v}",parcelNew:"A new version",parcelTip:"Click to unpack, right-click to remove",game_rps:"Rock, paper, scissors",game_sign0:"\
Rock",game_sign1:"Paper",game_sign2:"Scissors",game_score:"You {you} : {them} {name}",game_caught:"{n} of {of} · {time}",game_has:"{name} has your key",game_away:"{name} looks awa\
y. Sneak up!",game_looks:"{name} is looking. Hold still!",game_seen:"Seen! Tries left: {n}",game_lost:"Seen again",game_got:"You have it! Now away with it",game_yours:"Yours again",
game_prize:"First win of the day. {what}",game_stop:"Stop playing",game_yes:"Play",game_no:"Not now",room:"There is room for one more!",did_play:"Played together.",did_cosy:"Had a \
cosy time together.",did_share:"{who} shared something with {other}.",did_music:"Made music together.",did_help:"{who} helped {other}.",did_trick:"{who} played a trick on {other}.",
did_rob:"{who} took something from {other}.",did_stage:"{who} stole the show from {other}.",did_sorry:"{who} said sorry three times, and it was enough.",did_over:"Made up. Nobody r\
emembers why.",did_born:"They were like that when they came.",sorryOf:"{name} has said sorry {n} of {all} times.",sorryNone:"{name} has not said sorry yet.",snail:"Snail post"},fill=(s,v={})=>s.
replace(/\{(\w+)\}/g,(_,n)=>v[n]??""),plain2=(key,v)=>fill(PLAIN2[key]??"",v);var SLOW=45e3,same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);function createMascots({packs,places:places3,key="pixel-mascots",defaults={},t=plain2,line:line3,homeSide,onOpen,onPanel,
onMenu,points,invites,still:still3,quakes,lands,screens,heard,naps,glides,avoid,taken,elsewhere=null,clouds,snail:snail2=null,hush,emojis=!1,stories=null,starter=!1,cast:cast2=[]}){
packs=[...packs];for(let p of packs)treasures(p),hats(p);places3=[...places3],defaults={...defaults,...defaults.places&&{places:[...defaults.places]}};let home=()=>packs.filter(p=>!p.
custom),moved=()=>home().filter(p=>s.met.includes(p.id)).length,ears=new Set,rules={ids:packs.map(p=>p.id),places:places3.map(p=>p.id),fresh:places3.filter(p=>p.fresh).map(p=>p.id),
defaults},read3=k=>{try{return JSON.parse(localStorage.getItem(`${key}.${k}`))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(`${key}.${k}`,JSON.stringify(v))}catch{}},
save0=cleanSave(read3("save"),packs);snail2&&(save0.snail||=cleanSnail(),topUp(save0,coinsOf(save0)));let remote=null,alone2=null,soon=0,slow=0,dirty=!1,s={packs,places:places3,open:null,
tab:"care",offered:null,newest:!1,world:null,writable:!0,settings:null,save:save0,line:line3,subscribe:fn=>(ears.add(fn),()=>ears.delete(fn)),tell:()=>{for(let fn of[...ears])fn()},
get met(){return starter&&!s.settings.unlocked?packs.filter(p=>p.custom||s.save.met.includes(p.id)).map(p=>p.id):rules.ids},get room(){return moved()<Math.min(home().length,roomFor(
s.save))},get roomPrice(){return moved()>=home().length?null:s.room?0:MASCOT_PRICE},get coins(){return coinsOf(s.save)},get snail(){if(!snail2||!s.settings.snail)return null;let way=wayTo(
s.save.snail,dayOf(new Date));return{...way?{...way,done:!1}:{k:0,ready:!1,left:0,done:!0},had:s.save.snail.all,next:nextAt(packs,s.save)}},get story(){return stories?s.save.story||
cleanStory():null},readStory(i){let{story}=s.save,m=story&&s.writable&&maps(story)[i];!m||m.seen===far(m)||(m.seen=far(m),s.keep(),s.push())},priceOf:x=>priceOf(x,!!snail2),owns(id,kind2,what){
let x=s.pack(id)[kind2].find(y=>y.id===what);return!!x&&bought(kind2,x,s.save.pets[id],s.settings)},buy(id,kind2,what){let x=KINDS.includes(kind2)&&s.pack(id)?.[kind2].find(y=>y.id===
what);return!x||x.reward||!s.writable||s.owns(id,kind2,what)||s.priceOf(x)>s.coins?!1:(s.edit(v=>{v.pets[id].bought[keyOf(kind2,what)]=s.priceOf(x)}),s.push(),!0)},emojis(id){let own3=s.
save.pets[id];return emojis&&own3?emojisOf(id).map(x=>({...x,open:hasEmoji(x,own3,s.settings)})):[]},buyEmoji(id,what){let x=s.emojis(id).find(y=>y.id===what);return!x||x.open||!x.
price||!s.writable||x.price>s.coins?!1:(s.edit(v=>{v.pets[id].bought[keyOf("emojis",what)]=x.price}),s.push(),!0)},backs(id){let{unlocked}=s.settings,paid2=s.save.purse.trips;return backsOf(
s.pack(id)).map(x=>({...x,open:x.reward?s.save.awards.includes(x.reward):x.kind!=="trip"||unlocked||x.id in paid2||!s.priceOf(x)}))},scene(id){let l=s.backs(id);return l.find(x=>x.
id===s.save.pets[id]?.back&&x.open)||l[0]},back(id,back7){return!s.writable||!s.backs(id).some(x=>x.id===back7&&x.open)?!1:(s.edit(v=>{v.pets[id].back=back7}),!0)},travel(id){let x=TRIPS.
find(y=>y.id===id);return!x||!s.writable||s.settings.unlocked||id in s.save.purse.trips||s.priceOf(x)>s.coins?!1:(s.edit(v=>{v.purse.trips[id]=s.priceOf(x)}),s.push(),!0)},award(id){
if(!isAward(id)||s.save.awards.includes(id))return!1;let got=new Map;s.edit(v=>{v.awards.push(id);for(let p2 of packs)got.set(p2.id,rewards(p2,v.pets[p2.id],v.awards))}),s.push();let p=s.
world?.pets.find(q=>got.get(q.id)?.length);return p&&s.world.news(p,t("rewardNew",{what:got.get(p.id).map(x=>x.name).join(", ")}),"looks"),[...got.values()].some(l=>l.length)},get tipped(){
return s.save.awards.includes("tip")},thank(){if(s.tipped)return!1;s.award("tip");for(let p of packs){let best=p.wear.find(x=>x.reward==="tip");best&&s.met.includes(p.id)&&s.wear(p.
id,best.id)}for(let p of s.world?.pets||[])!p.gone&&!p.held&&p.go(async()=>{await p.down(),await p.act("party")});return!0},get next(){return moved()<home().length?{n:levelsOf(s.save),
of:roomAt(Math.max(1,moved()))}:null},choose(id){let price=s.roomPrice;price===null||price>s.coins||s.met.includes(id)||!s.pack(id)||(s.edit(v=>{price&&(v.purse.rooms[id]=price),v.
met.push(id)}),s.set({pets:[...s.settings.pets,id]}),s.hello(id),today(),s.push())},set(change2){let later2=(k,known3)=>[...change2[k]||s.settings[k],...wish[k].filter(id=>!known3.
includes(id))];"ears"in change2&&(change2={...change2,ownEars:!0}),wish=cleanSettings({...wish,...change2,pets:later2("pets",rules.ids),places:later2("places",rules.places)},rules),
write("settings",wish),remote?.write("settings",wish),fit(),s.settings.sound||alone2?.close(),("sound"in change2||"volume"in change2||"ears"in change2)&&s.world?.sounds.sample(),s.
open&&!s.settings.pets.includes(s.open)&&(s.open=s.settings.pets[0]||s.open),s.tell()},hello(id){let w=s.world;w||(alone2||=new Sounds({get settings(){return s.settings},calm:()=>quietMode(
s.settings)!=="off",pets:[],packs})),(w?.sounds||alone2).hello(s.pack(id))},add(pack3,out2=!1){let old=s.pack(pack3.id);if(old&&!old.custom)return!1;old&&lift(pack3.id),packs.push(
pack3),rules.ids.push(pack3.id),hats(pack3),addons.fit(pack3);let known3=cleanSave(s.save,packs);return s.save.pets[pack3.id]=known3.pets[pack3.id],delete s.save.away[pack3.id],s.world?.
know(),out2&&!wish.pets.includes(pack3.id)?s.set({pets:[...s.settings.pets,pack3.id]}):(fit(),s.tell()),today(),!0},remove(id,gone=!0){s.pack(id)?.custom&&(lift(id),gone&&(wish={...wish,
pets:wish.pets.filter(x=>x!==id)},write("settings",wish),remote?.write("settings",wish),s.keep()),fit(),s.open===id&&(s.open=s.settings.pets[0]||null),s.tell())},mute(pet,secret,off=!0){
let k=`${pet}:${secret}`,l=s.settings.muted.filter(x=>x!==k);s.set({muted:off?[...l,k]:l})},restart(id){let blank=cleanSave(null,packs);s.edit(v=>{id||(v.away={}),id||(v.purse={...blank.
purse,day:v.purse.day,lucky:v.purse.lucky});for(let p of packs)(!id||p.id===id)&&(v.pets[p.id]={...blank.pets[p.id],name:v.pets[p.id].name,again:v.pets[p.id].again+1,bare:dayOf(new Date)});
id||delete v.story;for(let l of[v.bonds,v.ties])for(let k of Object.keys(l))(!id||k.split("|").includes(id))&&delete l[k];for(let p of packs)rewards(p,v.pets[p.id],v.awards);v.purse.
made+=Math.max(0,-purse(v))}),(id||!starter)&&settle();for(let p of s.world?.pets||[])(!id||p.id===id)&&p.renew();starter&&!id&&(s.save.met=[],s.save.anew++,dirty=!0,fit(),s.tell()),
s.push()},reset(){let{pets,unlocked,rival,post,looks:looks2,daily,groups,favs}=s.settings;s.set({...cleanSettings({},rules),pets,unlocked,rival,post,looks:looks2,daily,groups,favs})},
hush:how=>s.set({quiet:how===!0?"peek":"off",hushTill:how&&how!==!0?hushUntil(how):0}),get hushed(){return hushedNow(s.settings)},look:id=>({wear:s.wears(s.pack(id)),colour:coloured(
s.pack(id),s.save.pets[id],s.settings),back:s.scene(id).id}),putLook(id,{wear,colour,back:back7}){s.wear(id,wear),colour&&s.colour(id,colour),back7&&s.back(id,back7)},keepLook(id){
let l=s.settings.looks[id]||[];s.set({looks:{...s.settings.looks,[id]:[s.look(id),...l].slice(0,LOOKS)}})},dropLook(id,look2){s.set({looks:{...s.settings.looks,[id]:(s.settings.looks[id]||
[]).filter(x=>!sameLook(x,look2))}})},dealLook(id){let open=s.backs(id).filter(x=>x.open);s.putLook(id,dealt(s.pack(id),s.save.pets[id],s.settings,open))},offer(news){let x=news&&{
...news,key:news.version||news.key};same(x,s.offered)&&s.newest===!x||(s.newest=!x,s.offered=x,s.tell())},get newer(){let x=s.settings.updates?s.offered:null;return x&&{...x,hid:about2(
x).hid}},dismiss(){s.set({post:{...about2(s.offered),done:!0,hid:!0}})},edit(fn){fn(s.save);for(let p of s.world?.pets||[])p.dressUp();s.keep(),s.tell()},keep(){dirty=!0,soon||=setTimeout(
()=>{soon=0,write("save",s.save),s.tell()},400),slow||=setTimeout(()=>{slow=0,s.push()},SLOW)},push(){dirty&&(write("save",s.save),remote&&(dirty=!1,remote.write("save",s.save)))},
pet:id=>s.world?.pets.find(p=>p.id===id),hand:id=>s.pet(id)||elsewhere?.hand(id),pack:id=>packs.find(p=>p.id===id)||(id?.includes("@")?packs.find(p=>p.id===id.split("@")[0]):void 0),
wears:p=>wearing(p,s.save.pets[p.id],s.settings),nameOf:id=>s.world?.friends.get(id)?.own.name||s.save.pets[id]?.name||s.pack(id)?.name||"",show(id,tab){s.open=id,tab&&(s.tab=tab),
s.tell()},putOn(id,piece4){let p=s.pack(id);s.wear(id,putOn(p,s.wears(p),piece4))},isOn:(id,piece4)=>isOn(s.pack(id),s.wears(s.pack(id)),piece4),wear(id,wear){s.edit(v=>{v.pets[id].
wear=wear});let p=s.pet(id);if(p)for(let x of pieces(wear))s.world.count(p,"wear:"+x)},colour(id,colour){s.edit(v=>{v.pets[id].colour=colour});let p=s.pet(id);p&&s.world.count(p,"c\
olour:"+colour)},goHome(){s.edit(v=>{for(let p of Object.values(v.pets))p.at=null,p.place=""});for(let p of s.world?.pets||[])if(!p.held){let f=p.fallback();p.go(()=>p.jump(f,p.free(
p.homeX(f),f)))}},mount(layer2){layer2.classList.add("pxm-layer"),alone2?.close(),alone2=null;let w=s.world=new World({layer:layer2,packs,cast:cast2,places:places3,settings:here(),
save:s.save,t,line:line3,homeSide,still:still3,onOpen,onSave:s.keep,onLevel:p=>{starter&&s.room&&w.news(p,t("room"),"care")},onPanel:(id,tab)=>{onPanel?.(id,tab)||s.show(id,tab)},onMenu,
points,invites,quakes,lands,screens,heard,avoid:avoid?()=>[...addons.avoid(),...avoid()]:addons.avoid,mail,naps,taken,glides,clouds,parcels,tale,birthdays});today();let day2=setInterval(
today,6e5),go=()=>{w.pets.length&&w.odds.pause()&&(dirty=!0),s.push()},leave=()=>{document.visibilityState==="hidden"&&go()};return addEventListener("storage",other2),addEventListener(
"pagehide",go),document.addEventListener("visibilitychange",leave),s.tell(),()=>{clearInterval(day2),removeEventListener("storage",other2),removeEventListener("pagehide",go),document.
removeEventListener("visibilitychange",leave),clearTimeout(soon),clearTimeout(slow),soon=slow=0,go(),w.dispose(),s.world===w&&(s.world=null)}},link(r){remote=r},get addons(){return addons.
list.filter(x=>!x.d.made)},extend:d=>addons.extend(d),dress:c=>addons.dress(c),retune(){wish=cleanSettings(wish,rules),fit(),s.tell()},receive(kind2,value){if(kind2==="settings"){let next=cleanSettings(
value,rules);if(same(next,wish))return;wish=next,write("settings",next),fit()}else{let other3=cleanSave(value,packs);snail2&&(other3.snail||=cleanSnail(),topUp(other3,coinsOf(other3)));
let next=mergeSaves(s.save,other3,packs);if(same(next,s.save))return;for(let p of packs)s.save.pets[p.id]=next.pets[p.id];s.save.met=next.met,s.save.awards=next.awards,s.save.anew=
next.anew,s.save.bonds=next.bonds,s.save.ties=next.ties,s.save.purse=next.purse,next.pace&&(s.save.pace=next.pace),next.snail&&(s.save.snail=next.snail),next.wish&&(s.save.wish=next.
wish),next.story&&(s.save.story=next.story),s.save.away=next.away,fit()}s.tell()}},about2=({key:v})=>s.settings.post?.v===v?s.settings.post:{v,at:0,done:!1,hid:!1},mail={due(){let x=s.
settings.updates&&s.writable&&s.offered,p=x&&about2(x);return x&&!p.done&&!p.hid&&(!p.at||Date.now()-p.at<DAY)?x:null},brought(){let p=about2(s.offered);p.at||s.set({post:{...p,at:Date.
now()}})},opened(){s.set({post:{...about2(s.offered),done:!0,hid:!1}})}},birthdays={hush:hush||(()=>!1),due:id=>s.save.pets[id]?due2(s.save.pets[id],dayOf(new Date)):null,held(id,step){
let own3=s.save.pets[id];return s.edit(()=>{own3.feted=Math.max(own3.feted,step),tidyHat(own3)}),s.push(),s.pack(id).wear.some(x=>x.id===hatOf(own3))?hatOf(own3):""},wear:(id,hat3)=>s.
isOn(id,hat3)||s.putOn(id,hat3)},parcels=snail2&&{runsOn:snail2.runsOn,hush:snail2.hush||(()=>!1),due:()=>s.snail?.done?null:s.snail,gather(sec){let had=s.save.snail.since;gather(s.
save.snail,sec,dayOf(new Date)),s.keep(),s.save.snail.since!==had&&s.push()},open(who){let{save,settings}=s,out2=pick(s.world.family.map(p=>p.pack),save,settings,Math.random,emojis),
date=dayOf(new Date),day2=save.snail.since||date;if(used(save.snail,date,out2.award?null:!!out2.find)&&!settings.unlocked&&save.purse.day<day2&&(out2.coins++,Object.assign(save.purse,
{day:day2,lucky:0})),save.purse.found+=out2.coins,out2.award){save.awards.push(out2.award);for(let p of packs)for(let x of rewards(p,save.pets[p.id],save.awards))p.foods.includes(x)&&
(save.pets[p.id].snacks[x.id]=Math.max(1,save.pets[p.id].snacks[x.id]||0))}else out2.find&&owned(save,out2.find);let pet=who(out2.find?.pack);return out2.snacks=Array.from({length:out2.
snacks},()=>{let f=s.world.treat(pet);return s.world.snack(pet,f),f}),out2.coins&&s.world.count(pet,"coin"),s.keep(),s.push(),s.tell(),{...out2,pet}},look({pack:pack3,kind:kind2,thing}){
let own3=s.save.pets[pack3.id],wear=wearing(pack3,own3,s.settings);return kind2==="wear"?[putOn(pack3,wear,thing.id),coloured(pack3,own3,s.settings)]:kind2==="colours"&&!pieces(wear).
some(x=>pack3.slots?.full?.includes(x))?[wear,thing.id]:null},wear({pack:pack3,kind:kind2,thing}){kind2==="colours"?s.colour(pack3.id,thing.id):s.putOn(pack3.id,thing.id)}},passed2={
day:"",n:0},tale=stories&&{due(pet){if(!s.settings.stories||pet.friend||!s.writable||stories.hush?.())return 0;let day2=dayOf(new Date),n=nextPart(s.story,day2,s.world.eggs().found);
if(!n)return 0;passed2.day!==day2&&(passed2={day:day2,n:0});let others2=s.world.pets.filter(p=>p!==pet&&!p.parting&&!p.friend).map(p=>p.id);return waitsFor(s.story,pet.id,others2,passed2.
n)?(passed2.n++,0):n},get map(){return mapOf(s.story)},get parts(){return latest(s.story).parts},get coins(){return!s.settings.unlocked},tell(pet,egg,scene){s.save.story=s.story,tell(
s.save.story,{by:pet.id,egg,day:dayOf(new Date)});let{end,parts:parts3}=latest(s.save.story);end&&(s.save.purse.found+=20,s.award(awardOf(s.save.story))),s.keep(),s.push(),s.tell(),
stories.told?.(end?6:parts3.length,scene)},hat(id){let award=awardOf(s.story);return s.pack(id)?.wear.find(x=>x.reward===award||x.gift===award)?.id},wear(pet,outfit){if(!pet.friend)
return s.wear(pet.id,outfit);pet.friend.own.wear=outfit,pet.dressUp()}},lift=id=>{let pack3=s.pack(id);s.save.away[id]={...s.save.pets[id],here:!1},s.world?.apply({...here(),pets:here().
pets.filter(x=>x!==id)}),packs.splice(packs.indexOf(pack3),1),addons.strip(pack3),rules.ids.splice(rules.ids.indexOf(id),1),delete s.save.pets[id],s.world?.know()},settle=()=>{let l=s.
met.filter(id=>!starter||s.pack(id).custom||s.save.met.includes(id)||s.settings.pets.includes(id)),any2=!1;for(let id of l)any2=moveIn(s.save.pets[id])||any2;any2&&s.keep()},today=()=>{
let w=s.world,date=dayOf(new Date);if(settle(),!w)return;for(let p of w.pets)greet(p.own)&&w.check(p);let{daily}=s.settings,others2=w.family.filter(p=>p.id in daily&&daily[p.id]!==
date);if(others2.length&&s.writable){s.set({daily:{...daily,...Object.fromEntries(others2.map(p=>[p.id,date]))}});for(let{id}of others2){let open=s.backs(id).filter(x=>x.open);s.putLook(
id,nextLook(s.pack(id),s.save.pets[id],s.settings,open))}}if(!s.settings.unlocked){for(let id of s.met){let l=gifts(s.pack(id),s.save.pets[id]);if(!l.length)continue;w.store();let p=s.
pet(id);p&&w.news(p,t("seasonNew",{what:l.slice(0,3).map(x=>x.name).join(", ")+(l.length>3?" …":"")}),"looks")}for(let p of w.pets)p.dressUp();s.save.purse.day===date||!w.pets.length||
s.snail||(Object.assign(s.save.purse,{day:date,lucky:0}),w.coin(w.family[Math.floor(Math.random()*w.family.length)],t("coinToday")))}},wish=cleanSettings(read3("settings"),rules),addons=createAddons(
{store:s,places:places3,rules}),fit=()=>{addons.tune(wish.without)&&(wish=cleanSettings(wish,rules)),s.settings=wish;let l=wish.places.filter(id=>rules.places.includes(id));s.settings=
{...wish,pets:wish.pets.filter(id=>s.met.includes(id)),places:l.length?l:rules.places.slice(0,1)},s.world?.apply(here())},here=()=>{let l=elsewhere?.ids()||[];return l.length?{...s.
settings,pets:s.settings.pets.filter(id=>!l.includes(id))}:s.settings};fit();let other2=e=>{for(let k of["save","settings"])e.key===`${key}.${k}`&&e.newValue&&s.receive(k,read3(k))};
return s}var WORDS2={...PLAIN2,coinsHelp:"Every new level brings a coin, and so does the first bundle of the snail post each day. The rarer something is, the more it costs. Season clothes a\
re free once their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",shortOne:"1 coin short",free_newyear:"Free at New Year",free_valentine:"Free on Va\
lentine's",free_spring:"Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"Fr\
ee at Christmas",free_winter:"Free in winter",newer:"Version {v} is here",newerNew:"A new version is here",whatsNew:"What is new",update:"Update",download:"Download",dismiss:"Hide \
this until the next version",newest:"This is the newest one.",updates:"Tell me about new versions",updatesHelp:"Once a day {who} is asked for the newest version. Nothing about you \
is sent.",care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",about:"About",close:"Close",name:"Name",rename:"Click to give it another name",levelLine:"Level {n}, {pct}% \
to the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Finished answers earn more",snacksOut:"Nothing left right now. They find more by themselves.",snacksAll:"\
All {n} snacks",snacksFew:"Only what is there",feedAll:"Feed everybody",favs:"Favourites",favsNone:"Right-click any button below, and it stays up here.",favIn:"Right-click to add i\
t to your favourites",favOut:"Right-click to take it out of your favourites",favNew:"“{name}” is in your favourites",favGone:"“{name}” is no longer in your favourites",andMore:"\
{n} more",looksMine:"My looks",looksHelp:"Outfit, colour and background as one.",looksKeep:"Keep this look",looksKept:"This look is kept",looksDrop:"Remove {name}",looksDaily:"Some\
thing else every day",looksDailyHelp:"One of your looks once you have two, or else something from the wardrobe.",groups:"Who is out together",groupAll:"Everybody",groupKeep:"Keep t\
hese as a group",groupName:"What to call it, like Work",groupDrop:"Remove {name}",keep:"Keep",gone:"{name} is removed",undo:"Undo",hush_30:"For 30 minutes",hush_60:"For an hour",hush_tomorrow:"\
Until tomorrow",hush_on:"Until I turn it off",hushTill:"Quiet until {at}",search:"Search the settings",searchNone:"Nothing has that in it. Try another word.",backTo:"Back to {name}",
helpOf:"What is this? {name}",none:"None",moreAbout:"More about {name}",more_who:"Your own mascots and clothes",more_where:"Bring everybody back home",more_does:"Pointer, typing, s\
haking",sub_who:"Who is here, how large, your own",sub_where:"Where they go, how much they wander",sub_does:"What they do by themselves",sub_sound:"Volume, quiet hours",sub_progress:"\
Snacks, snail post, start over",sub_app:"Updates, reset",sub_about:"Version, credits, tips",resetDone:"The settings are as they came",snackNew:"Answers will earn these too",left:"{\
n} left",atLevel:"Level {n}",fromLevel:"Not found yet, from level {n}",notYet:"Not found yet",with:"With {name}",poke:"Tickle {name}",playBall:"Play ball",ballAway:"Put the ball aw\
ay",game:"Small games",gameHelp:"Under a minute each, only with the mouse. A win brings experience, the first one of the day a snack.",game_catch:"Catch the snack",game_sneak:"Get \
it back",bring:"Bring me something",trick:"Show a trick",first:"Who moves in first?",firstHelp:"The others follow later, once you know each other better.",more:"Somebody new can mo\
ve in",moreHelp:"There is room for one more. Pick who comes next.",moreDo:"Choose",sooner:"Somebody new",soonerHelp:"Somebody new moves in for free when your mascots have {of} leve\
ls together. Now: {n}. Or right away, for coins.",on:"Show mascots",onHelp:"All of them at once. Levels and finds stay",away:"Nobody is out, and nothing runs. This switch is also o\
n the Plugins page, under Pixel mascots.",whoHelp:"Click one to let it in or send it out for a while.",free:"Free",take:"Take {name}",later:"Later",rival:"Claude Style's own mascot",
rivalHelp:"The little one the Claude Style plugin puts on the message box.",rivalAsk:"One mascot too many?",rivalWhy:"Claude Style also puts a mascot on the message box, right wher\
e yours like to be. You can change this later in our settings.",rivalOff:"Turn off Claude Style's",rivalKeep:"Keep both",everybody:"All together",surprise:"Surprise me",kind_games:"\
Games",kind_cosy:"Cosy",kind_pranks:"Pranks",kind_yours:"Your own",all_party:"Have a party",all_heroes:"Heroes, assemble",all_race:"Run a race",all_snow:"Snowball fight",all_chase:"\
Chase somebody",all_wake:"Wake a sleeper",all_fish:"Steal a fish",all_ice:"Slide on the ice",all_lullaby:"Sing a lullaby",all_tower:"Build a tower",all_campfire:"Light a campfire",
all_fountain:"Ride the fountain",all_bath:"Share a hot bath",all_ride:"Give a ride",all_hat:"Swap a hat",all_tongue:"Snatch a snack",all_revenge:"Get even",all_peck:"Set the bird o\
n somebody",all_nest:"Move into a hat",all_squatter:"Take over a nest",all_spell:"Enchant a snack",all_setfree:"Let the fish go",all_morning:"Say good morning",all_hatjet:"Juggle a\
 hat",all_hide:"Hide and seek",all_goal:"Play football",all_copy:"Copycat",all_band:"Start a band",all_listen:"Listen to music",all_housecall:"Visit the small house",all_lapcat:"Be\
 a lap for Lump",all_carol:"Sing a carol",all_story:"Tell a scary story",all_photo:"Take a group photo",all_yawn:"Pass on a yawn",all_share:"Share something",all_sit:"Sit together",
all_huff:"Have a sulk",all_block:"Stand in the way",all_unplug:"Pull the plug",all_soak:"Rain on somebody",all_shock:"Give a small shock",all_behind:"Tap and hide",all_shove:"Shove\
 somebody along",all_steal:"Steal the show",all_court:"Spend a day at court",all_kings:"Introduce the two kings",all_dragon:"Meet the dragon",all_standoff:"Have a slow duel",all_bathhouse:"\
Open the bath",all_pile:"Climb on each other",all_tilt:"Hold a joust",all_vee:"Fly in formation",all_heist:"Pull off a heist",all_wall:"Build a wall",all_shimmer:"Pass a colour on",
all_street:"Light up the street",all_tempest:"Make a real storm",all_fountains:"Put on a fountain show",all_taller:"Tell tall tales",all_sorry:"Say sorry",all_line:"Draw a line",all_tellhim:"\
Pass a message on",all_rub:"Rub out the line",all_shake:"Secret handshake",all_finish:"Finish each other's sentences",all_keep:"Keep half for a friend",all_door:"Welcome a friend b\
ack",all_standup:"Stand up for a friend",all_sauna:"Heat up the sauna",all_siesta:"Have a quiet hour",all_contest:"See who sleeps longer",all_cycle:"Send the water round",all_repairs:"\
Fix the house",all_hotel:"Stay at the hotel",all_weathercock:"Turn with the wind",all_staff:"Thank the staff",all_bed:"Try out the best bed",all_fence:"Wall somebody off",friendsWith:"\
Friends with {names}.",rivalsWith:"Not on speaking terms with {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what they do together.",board:"Friends",boardHelp:"\
Who likes whom comes from what they do together. Tap somebody, and the board says why.",boardAlone:"Nobody special for {name} yet. That comes with what they do together.",tie_best:"\
Best friends",tie_friends:"Friends",tie_rivals:"Not talking to each other",hush:"Quiet for a while, they only peek over the edge",unhush:"End quiet",stats:"Fed {fed} times, played \
{played} times, days in a row: {days}.",since:"Moved in on {day}.",peckish:"Could eat something.",content:"Well fed.",secrets:"Secrets",secretsHelp:"They happen by themselves, or w\
hen you do something clever. The switch says whether one may play by itself.",secretsNone:"They happen by themselves, or when you do something clever. Here is a hint for each.",toGo:"\
{n} to go",allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"Show {name} again",achievements:"Achievements",achievementsHelp:"Every \
one is a medal. Most start in bronze and go on to silver and gold.",medal_none:"Not earned yet",medal_bronze:"Bronze",medal_silver:"Silver",medal_gold:"Gold",reached:"Reached",progressOf:"\
{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {name}",tryStop:"Take off",sealed:"A thank-you for a tip",sealedTip:"Tip",sealedGo:"Read their letter",wearsNow:"Wears: {what}",tryHelp:"\
Click something to try it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"Common",rarity_uncommon:"Uncommon",rarity_rare:"Rare",rarity_epic:"\
Epic",rarity_legendary:"Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"Colours",backs:"Backgrounds",backLook:"Look at {name}",backNow:"\
Background: {what}",backHelp:"It is behind them here. Each mascot has its own.",backTrip:"A trip is paid for once, and then all of them can go.",backStop:"Go back",back_cave:NAMES.
cave,back_rainforest:NAMES.rainforest,back_spring:NAMES.spring,back_pond:NAMES.pond,back_harbour:NAMES.harbour,back_site:NAMES.site,back_sill:NAMES.sill,back_river:NAMES.river,back_clouds:NAMES.
clouds,back_street:NAMES.street,back_pasture:NAMES.pasture,back_room:NAMES.room,back_meadow:NAMES.meadow,back_beach:NAMES.beach,back_city:NAMES.city,back_dunes:NAMES.dunes,back_desert:NAMES.
desert,back_woods:NAMES.woods,back_cabin:NAMES.cabin,back_seafloor:NAMES.seafloor,back_moon:NAMES.moon,back_throne:NAMES.throne,hiddenNow:"Quiet mode is hiding them right now.",group_who:"\
Mascots",group_where:"Places",group_does:"Behaviour",group_sound:"Sound and quiet",group_progress:"Progress",group_app:"App",sWho:"Who is here",sCredits:"Credits",sTips:"Leave a ti\
p",letterTo:"Dear you,",letter:"we live here for free, and that stays so. DumiFlex draws us, builds our toys and cleans up after Gus. If you like having us around, a tip makes all \
of us very proud.",letterFrom:"From all of us",tipAsk:"Did you leave one? Then we dress up for you.",tipped:"I left a tip",tipThanks:"Thank you! We put on our finest: a royal costu\
me for each of us, under Outfits.",website:"Website",gallery:"Who left a tip",problem:"Report a problem",impressum:"Impressum",sOwn:"Your own mascots and clothes",ownHelp:"Add a ma\
scot or clothes that somebody made, or make them yourself. No programming.",ownAdd:"Add a mascot or clothes",ownDrop:"or drop the file here: a .mascot, a Codex pet, or a sheet from\
 Aseprite with its JSON",ownGuide:"Make a mascot",ownLooking:"Looking at it...",ownBy:"by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"From Aseprite",ownHas:"Drawn: {\
n} animations. The rest is played with those.",ownHasOne:"Drawn: 1 animation. The rest is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",ownN_things:"things",ownN_foods:"\
snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"Walking",ownShow_writing:"Working",
ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {name} move in",ownInstead:"Replace {na\
me}",ownInsteadHelp:"{name} is here already. The new one keeps its level, snacks and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",ownBadHelp:"Fix this in the fil\
e, then drop it here again:",ownTips:"It works. Something could be better:",ownMore:"And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"Kept in this browser only. Save \
it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name} as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Remove {name}? Its level and secr\
ets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"Keep it",clothesGuide:"Make clothes",clothesIn:"Hang {name} in the wardrobe",clothesSwap:"{name}\
 hangs here already. The new one takes its place.",clothesNobody:"It fits nobody who is here.",clothesBad:"These clothes can’t be worn yet",clothesSure:"Remove {name}? Whoever we\
ars it takes it off. The file is not kept.",ownBroken:"{file} is kept, but can’t be used:",sSound:"Sound",soundOn:"Turn sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"\
How loud all of them are. All the way down is off, and they make no sound while you type or in quiet mode.",ears:"Stereo or single",earsHelp:"Stereo comes from the side they are on\
. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"Volume",size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"Medium",size_large:"\
Large",size_huge:"Huge",places:"Where they may go",place_box:"Message box",place_floor:"Bottom of the window",place_sidebar:"Sidebar",place_chat:"Your messages in the chat",place_cards:"\
Cards on the start page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"Under the title bar and the cards beside the chat (only those who can hang)",placesHelp:"\
Click where they may go. Messages and the start page are for those who fly, but you can put anybody there.",lastPlace:"They need at least one place",map_box:"Message box",map_floor:"\
Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"Beside the chat",map_ceiling:"Title bar",wander:"How much they wander",wander_none:"\
Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",side_auto:"Automatic",side_left:"Left",side_middle:"Middle",side_right:"Right",sideHelp:"\
Drag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascots together.",shake:"Shake the window too when something heavy lands",shakeHelp:"The masco\
ts are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"A small window",panelHelp:"Without an open chat there is no sidebar, so it o\
pens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up after",helpers:"Helpers for subagents",min:"{n} min",never:"Never",surprisesOften:"\
Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",surprises_often:"Often",quiet:"Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",
quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet hours",quietHoursHelp:"They peek over the edge between these times.",from:"From",
to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",company:"Keep me company while I type",through:"Clicks go through them",throughHelp:"You can still open this from Plugin\
s.",season:"Dress for the season",unlocked:"Open everything now",unlockedHelp:"Every mascot, outfit, colour and snack",snailHelp:"While you work, a snail brings a bundle, at most t\
wice a day. The first one of a day has your coin of the day in it.",snailLeft:"The next bundle is {n} active minutes away.",snailReady:"A bundle is waiting to be opened.",snailDone:"\
That was all for today. The snail sets out again tomorrow.",snailNext:"Bundle {next} has something in it that can’t be bought. You have had {had}.",snailOdds:"Always {a} to {b} s\
nacks. On top: coins {coins} %, common {common} %, uncommon {uncommon} %, rare {rare} %, epic {epic} %, legendary {legendary} %. Nothing comes twice, and at least one bundle in {su\
re} has something to keep.",stories:"Stories",storiesHelp:"Now and then an easter egg goes on: a story in small parts, one a day at most. What has happened so far is in the book.",
hunger:"Get peckish now and then",wishes:"Wish for something now and then",earn:"Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"Back to how they came. Mas\
cots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes level, snacks, outfits, secrets and achievements. Names and settings stay. Starting over with all of t\
hem also empties the purse and lets you choose your first one again.",againAll:"All of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"Start over wit\
h every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with {owner}.",inspiredBy:"\
Some of {name}'s tricks are inspired by {what}. Not affiliated with them.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",fanMade:"Fan-made",creditsAll:"\
All credits",fromPlugin:"From the plugin {name}",madeBy:"Made by {name}",handmade:"Handmade",addons:"From other plugins",addonsHelp:"Switch one off and nothing of it is here. What \
you bought is kept.",addonTells:"Tells them what is going on.",brings_places:"places",brings_outfits:"outfits",brings_colours:"colours",brings_snacks:"snacks",brings_tricks:"tricks",
brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"Send",minutes:"{n} min",nothing:"nothing special",nrOf:"{n} of {all}",justOne:"\
Just {name}",friendsN:"{n} friends",card_when:"When",card_wears:"Wears",card_where:"Where",card_everyday:"Everyday",card_season:"Dressed up",card_together:"Together",card_egg:"East\
er egg",stage_any:"Somewhere special",in_winter:"winter",in_spring:"spring",in_summer:"summer",in_autumn:"autumn",book:"The book of moments",book_open:"Open the book",book_days:"Da\
ys",book_cards:"Cards",book_name:"Our moments",book_close:"Close",book_new:"new",book_rest:"Everyday and together",book_since:"since {day}",book_count:"{n} moments, {eggs} easter e\
ggs",book_count_1:"1 moment",book_empty:"Nothing in it yet",book_none:"No picture on this day.",book_hint:"Say yes when one of them has taken a picture.",book_found:"{name} found {\
egg}. First time!",book_level:"{name} is level {n} now.",book_tried:"{name} tried {food}.",book_hours:"{h} h {m}",book_worked:"You worked side by side for {time}.",book_note:"Write\
 something about this day",book_eggs:"{n} of {all} easter eggs",book_more:"{n} more cards of {name}",book_more_1:"1 more card of {name}",book_more_0:"The other cards of {name} go h\
ere",book_back:"Back",book_on:"Turn the page",book_sure:"Really? Press once more",book_as:"Save it as",book_where:"Background",book_room:"{name}’s room",book_picture:"Picture",book_waits:"\
Keep it?",book_name_edit:"The name of this moment",book_new_n:"{n} new pictures in it",book_new_1:"A new picture in it",book_toss:"Discard this picture",dress_them:"What they wear",
dress_who:"What does {name} wear?",dress_now:"Now: {what}",dress_other:"Click somebody else to dress them",dress_done:"Done",dress_was:"As it was",as_postcard:"Postcard",as_photo:"\
Photo",as_card:"Card",still:"Still",moving:"Moving",save:"Save",copy:"Copy",before:"a moment before",after:"a moment after",pressed:"when you pressed",makes:"One moment …",ago:"{\
n} seconds ago",ago_1:"A second ago",dragIt:"Drag to choose the moment",shot_took:"{name} took a picture!",shot_self:"We took a selfie!",shot_us:"We took a picture!",shot_by:"Taken\
 by {name}.",shot_bird:"a little bird",shot_Bird:"A bird",shot_waits:"It stays here for a week, unless you keep it.",shot_first:"The first time! It stays here until you decide.",shot_share:"\
Share …",shot_keep:"Keep",shot_no:"Discard",shot_now:"{name}, just now",shot_copied:"Copied! Paste me into a chat.",shot_in:"It is in your book now",photos:"They take pictures",photosHelp:"\
Now and then one of them takes a picture of something special. Only the mascots are in it.",keeping:"When there is a picture",keeping_ask:"Ask me",keeping_keep:"Keep it",keeping_wait:"\
Let it wait",keepingHelp_ask:"A small window asks right away. Without an answer the picture waits in the book for a week.",keepingHelp_keep:"Every picture goes into the book by its\
elf, and you can take it out there. Of the same moment the newest three stay.",keepingHelp_wait:"A number on the book says how many are waiting for you. Each stays for a week, unle\
ss you keep it.",keepNow:"Keep this moment",keepNowHelp:"The last ten seconds are still there. Only the mascots get into the picture, never your screen.",keepNobody:"There is nobod\
y to see right now.",keepIn:"Keep in the book",keep_egg:"An easter egg, so the card shines.",keep_together:"They are together, so the card is gold.",keep_season:"Dressed up, so the\
 card is silver.",keep_everyday:"Only the mascots are in it, never your screen.",keptIn:"It is in the book now.",keptNot:"The book is full. Take something out first.",savedAs:"Save\
d as {file}",savedNot:"That didn’t work. Try another folder.",copied:"Copied. Paste it into a chat or a picture.",copiedNot:"That didn’t work. Try Save.",share:"Share"},other={},
tongue2="en";var language=()=>tongue2,say=(k,v={})=>fill(other[k]??WORDS2[k]??k,v);function snailLine(way,{odds,snacks:[a,b],sure}){let minutes2=way&&Math.max(1,Math.ceil(way.left/60)),now4=way&&
(way.ready?say("snailReady"):way.done?say("snailDone"):say("snailLeft",{n:minutes2}));return[say("snailHelp"),now4,way?.next&&say("snailNext",way),say("snailOdds",{a,b,sure,...odds,
coins:odds.coin+odds.coins})].filter(Boolean).join(" ")}var VERSION=1,MOST3=36e5,bytesOf=text2=>Uint8Array.from(atob(text2),c=>c.charCodeAt(0)),textOf=bytes=>{let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(
i,i+8192));return btoa(s)},Bytes=class{constructor(){this.a=new Uint8Array(65536),this.n=0}put(v){if(this.n+5>this.a.length){let a=new Uint8Array(this.a.length*2);a.set(this.a),this.
a=a}for(;v>127;)this.a[this.n++]=v&127|128,v>>>=7;this.a[this.n++]=v}};function put2(out2,px,was,colours){let i=0,n=px.length,old=was?k=>was[k]:()=>0;for(;i<n;){let from=i;for(;i<n&&
px[i]===old(i);)i++;let a=i;for(;i<n&&px[i]!==old(i);)i++;out2.put(a-from),out2.put(i-a);for(let k=a;k<i;k++){let c=colours.get(px[k]);c===void 0&&colours.set(px[k],c=colours.size),
out2.put(c)}}}async function pack2({cuts,poses,...plain3},rest=async()=>{}){let out2=new Bytes,colours=new Map,w=cuts[0].width,h=cuts[0].height,was=null;for(let c of cuts){let{px}=c;
put2(out2,px,was,colours),was=px,await rest()}let things2=(poses?.things||[]).map(c=>(put2(out2,c.px,null,colours),[c.width,c.height])),head2=new TextEncoder().encode(JSON.stringify(
{...plain3,v:VERSION,n:cuts.length,w,h,things:things2,frames:poses?.frames,colours:[...colours.keys()]})),all2=new Uint8Array(4+head2.length+out2.n);return new DataView(all2.buffer).
setUint32(0,head2.length),all2.set(head2,4),all2.set(out2.a.subarray(0,out2.n),4+head2.length),textOf(await deflate(all2,rest))}async function unpack2(text2){let all2=await inflate(
bytesOf(text2)),size2=new DataView(all2.buffer,all2.byteOffset).getUint32(0),{v,n,w,h,things:things2,frames,colours,...plain3}=JSON.parse(new TextDecoder().decode(all2.subarray(4,4+
size2)));if(v!==VERSION||!(n>0)||!(w*h>0)||w*h>1e6)throw new Error("not one of our pictures");let starts=[4+size2],i=0,get=()=>{let x=0,by=0,b;do b=all2[i++],x|=(b&127)<<by,by+=7;while(b>
127);return x},read3=(from2,long,px2)=>{i=from2;for(let k=0;k<long;){k+=get();for(let q=get();q>0;q--,k++){let c=get();px2&&(px2[k]=colours[c])}if(i>all2.length)throw new Error("no\
t all of it is here")}return i};for(let k=0;k<n;k++)starts.push(read3(starts[k],w*h));let at4=-1,px=null,sheet3=k=>{if(k===at4)return px;px=k>at4&&px?px.slice():new Uint32Array(w*h);
for(let q=k>at4?at4+1:0;q<=k;q++)read3(starts[q],w*h,px);return at4=k,px},made4=[],from=starts[n];for(let[a,b]of things2||[]){let p=new Uint32Array(a*b);from=read3(from,a*b,p),made4.
push({width:a,height:b,px:p})}return{...plain3,cuts:Array.from({length:n},(_,k)=>({width:w,height:h,get px(){return sheet3(k)}})),...frames&&{poses:{things:made4,frames}}}}var cleanFlat=raw=>typeof raw?.
film=="string"&&raw.film.length<MOST3&&/^[A-Za-z0-9+/]+=*$/.test(raw.film)?{film:raw.film}:null;var TIPS=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{
id:"paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],LINKS=[["website","https://mascots.dumiflex.dev/"],["gallery","https://mascots.dumiflex.dev/gallery.html"],
["problem","https://github.com/DumiFlex/pixel-mascots/issues"],["fanMade","https://mascots.dumiflex.dev/fan-made.html"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blo\
b/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/impressum"]],signed=packs=>packs.filter(p=>!p.custom&&!p.from),dressed=(p,tipped2)=>(tipped2&&p.wear.find(x=>x.reward==="t\
ip")||p.wear[0]).id,crewOf=(packs,tipped2)=>signed(packs).map(p=>({id:p.id,name:p.name,looks:[dressed(p,tipped2),p.colours[0]?.id||""]})),INKS={k:"#33202c",r:"#e8435a",p:"#ff9aa8",
d:"#b02840",c:"#fff2dc",s:"#d9c3a4",b:"#6b3f24",g:"#f7c234",y:"#fff0a8",o:"#c98a1b",v:"#c9d3e6"},STAMPS={github:["..kkk..kkk..",".krrrkkrrrk.","krpprrrrrrrk","krprrrrrrrrk","krrrrr\
rrrrdk",".krrrrrrrdk.","..krrrrrdk..","...krrrdk...","....krdk....",".....kk.....","............"],kofi:["...v..v.....","..v..v......","...v..v.....","kkkkkkkkk...","kbbbbbbbkkk.",
"kccccccck.k.","kccrcrcck.k.","kccrrrcckkk.","kcccrcssk...",".kcccssk....","..kkkkk....."],paypal:["...kkkkkk...","..kyygggok..",".kyyggggook.","kyggggggggok","kygoggggogok","kygog\
gggogok","kyggggggggok","kygoooooogok",".kggggggook.","..kggggook..","...kkkkkk..."],seal:[".....ccccc.....","...cckkkkkcc...","..ckkrrrrrkkc..",".ckrrprrrrrrkc.",".ckrprrrrrrrkc.",
"ckrrgrrgrrgrrkc","ckrrggrgrggrrkc","ckrrgggggggrrkc","ckrrgggggggrdkc","ckrrooooooordkc",".ckrrrrrrrrdkc.",".ckrrrrrrrddkc.","..ckkrrdddkkc..","...cckkkkkcc...",".....ccccc....."],
heart:[".kk.kk.","krpkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."]},sizeOf=id=>[STAMPS[id][0].length,STAMPS[id].length],partsOf=id=>STAMPS[id].flatMap((row3,y)=>[...row3.
matchAll(/(\w)\1*/g)].map(m=>[m.index,y,m[0].length,INKS[m[1]]])),stampOf=(id,k)=>{let[w,h]=sizeOf(id),parts3=partsOf(id).map(([x,y,n,c])=>`<path fill='${c}' d='M${x} ${y}h${n}v1h-${n}\
z'/>`);return`<svg xmlns='http://www.w3.org/2000/svg' width='${w*k}' height='${h*k}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${parts3.join("")}</svg>`};function tidy(pack3,px){let{W:W6}=pack3,of=new Int32Array(px.length),pieces2=[];if(px.forEach((on2,i)=>{if(!on2||of[i])return;let p={l:[i],x0:W6,x1:0,y0:pack3.H,y1:0};of[i]=pieces2.
push(p);for(let q of p.l){let x=q%W6,y=(q-x)/W6;[p.x0,p.x1,p.y0,p.y1]=[Math.min(p.x0,x),Math.max(p.x1,x),Math.min(p.y0,y),Math.max(p.y1,y)];for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){
let k=q+b*W6+a;x+a<0||x+a>=W6||!px[k]||of[k]||(of[k]=of[i],p.l.push(k))}}}),pieces2.length<2)return px;let body2=pieces2.reduce((a,b)=>b.l.length>a.l.length?b:a),out2=[...px];for(let p of pieces2)
if(p.l.length<body2.l.length*.05&&(p.y1<body2.y0||p.x1<body2.x0||p.x0>body2.x1))for(let i of p.l)out2[i]=null;return out2}function still2(pack3,wear,colour,{id=pack3.states.idle[0],
f=0,...o}={}){return tidy(pack3,pack3.draw(id,f,{...pack3.dress?.(wear,colour),clean:!0,...o}))}var INK20="#17131c",UNDER=1,hex3=n=>n.toString(16).padStart(2,"0"),ramp2=(f,[a,b])=>Math.max(0,Math.min(1,(f-a)/(b-a))),ease4=t=>t*t*(3-2*t),upAt=(s,f)=>ease4(ramp2(f,s.up))*(1-ease4(
ramp2(f,s.down))),onAt=(s,f)=>{if(!s.moves)return 1;let[a,b,c,d]=s.moves,there=ease4(ramp2(f,[a,b]))*(d?1-ease4(ramp2(f,[c,d])):1);return Math.round(there*24)/24},turned2=(pack3,o)=>pack3.
turn!=="dir"&&!!(o.flip??o.dir>0),sceneOf=(pack3,id,f,o={})=>{let s=pack3.stages?.[id];return s?{scene:s.scene,on:onAt(s,f-pack3.intro(id)),flip:turned2(pack3,o)}:null},boxOf=(pack3,s)=>{
let{W:W6,H:H7,feet}=pack3,[left,right]=s.sides||[W6,W6],bottom=Math.min(H7-1,feet.y+UNDER);return{x0:Math.max(1,Math.round(feet.x-left)),x1:Math.min(W6-2,Math.round(feet.x+right)),
y0:Math.max(1,Math.round(feet.y-(s.high||H7))),y1:bottom}},kept3=new Map,KEEP=26;function framed(pack3,s,on2,flip){let key=[pack3.id,s.scene,s.sides,s.high,on2,flip].join(),p=kept3.
get(key);if(p)return p;let{x0,x1,y0,y1}=boxOf(pack3,s),w=x1-x0+1,h=y1-y0+1,pic3=stageOf(s.scene,w,h,{feet:pack3.feet.y-y0,middle:pack3.feet.x-x0,on:on2,flip}),px=new Array(w*h);for(let y=0,
i=0;y<h;y++)for(let x=0;x<w;x++,i++){let q=i*4,d=pic3.data;px[i]=!x||!y||x===w-1||y===h-1?INK20:`#${hex3(d[q])}${hex3(d[q+1])}${hex3(d[q+2])}`}return kept3.set(key,p={x0,y0,y1,w,h,
px}),kept3.size>KEEP&&kept3.delete(kept3.keys().next().value),p}var over5=(c,below)=>{let a=parseInt(c.slice(7,9),16)/255,at4=(s,i)=>parseInt(s.slice(i,i+2),16);return"#"+[1,3,5].map(
i=>hex3(Math.round(at4(c,i)*a+at4(below,i)*(1-a)))).join("")};function behind(d,pack3,s,k,on2,flip){let{x0,y0,y1,w,h,px}=framed(pack3,s,on2,flip),{W:W6}=pack3,down2=Math.round(h*(1-
k));for(let y=y0+down2;y<=y1;y++)for(let x=0;x<w;x++){let i=y*W6+x0+x,c=px[(y-y0-down2)*w+x],own3=d[i];d[i]=own3?own3.length>7?over5(own3,c):own3:c}for(let y=y0+down2;y<d.length/W6;y++)
for(let x=0;x<W6;x++){let i=y*W6+x;y>y1||x<x0||x>=x0+w?d[i]=null:(y===y1||x===x0||x===x0+w-1)&&(d[i]=INK20)}}function staged(pack3){let{draw:draw5,stages}=pack3;return!stages||pack3.
staged||(pack3.staged=!0,pack3.draw=(id,f,o={})=>{let s=stages[id],was=o.from?.stage,d=draw5(id,f,pack3.loose&&s?{...o,plain:1}:o);if(o.solo||pack3.loose)return d;if(was&&o.mix<1&&
was.id!==id&&!s){let k2=was.k*(1-o.mix);k2>0&&behind(d,pack3,stages[was.id],Math.min(k2,.999),was.on,was.flip)}if(!s)return d;let g=f-pack3.intro(id),k=upAt(s,g),on2=onAt(s,g),flip=turned2(
pack3,o);return k>0&&(d.own=d.slice(),behind(d,pack3,s,k,on2,flip),d.stage={id,k,on:on2,flip}),d}),pack3}export{achievementsFor,secretsOf,achievementsOf,medalDay,isKept,lerp,ease,hill,el,crisp,onCanvas,paint,Animator,PARCELS,TRIES,pair2 as pair,bondOf,tieOf,feudOf,bestOf,SORE,maps,latest,
pieces,fits,putOn,sameLook,wearable,MAX_THINGS,MAX_HELPERS,CHOICES,levelOf,progress,RARITY,rarityOf,priceOf,byRarity,mostOf,bought,onShow,sealed,seasonOf,SEASONS,coloured,dayOf,hungry,
INSTRUMENTS,nap,badge,middle,lend,holds,until2 as until,sketch,LIGHTS,shine,flash,release,waterOn,Scene,Pet,BOX2 as BOX,OPEN,HOARD,treasure_art_exports,createMascots,language,say,snailLine,
TIPS,LINKS,signed,crewOf,sizeOf,partsOf,stampOf,tidy,still2 as still,textOf,pack2 as pack,unpack2 as unpack,cleanFlat,sceneOf,staged};
