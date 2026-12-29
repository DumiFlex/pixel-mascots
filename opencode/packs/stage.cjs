/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
var __defProp=Object.defineProperty;var __getOwnPropDesc=Object.getOwnPropertyDescriptor;var __getOwnPropNames=Object.getOwnPropertyNames;var __hasOwnProp=Object.prototype.hasOwnProperty;var __export=(target,all2)=>{for(var name2 in all2)__defProp(target,name2,{get:all2[name2],enumerable:!0})},__copyProps=(to,from,except,desc)=>{if(from&&typeof from=="object"||typeof from==
"function")for(let key of __getOwnPropNames(from))!__hasOwnProp.call(to,key)&&key!==except&&__defProp(to,key,{get:()=>from[key],enumerable:!(desc=__getOwnPropDesc(from,key))||desc.
enumerable});return to};var __toCommonJS=mod3=>__copyProps(__defProp({},"__esModule",{value:!0}),mod3);var play_exports={};__export(play_exports,{ask:()=>ask,createActor:()=>createActor,createPlay:()=>createPlay,createStage:()=>createStage,hits:()=>hits,ink:()=>ink,landscape:()=>landscape,
menuOf:()=>menuOf,packs:()=>packs,picture:()=>picture5,reuse:()=>reuse,sign:()=>sign,straight:()=>straight,turned:()=>turned});module.exports=__toCommonJS(play_exports);var timers=new Map,frames=new Map,ids=0,later=(fn2,ms=0,every2=0)=>(timers.set(++ids,{fn:fn2,at:performance.now()+(+ms||0),every:every2}),ids),setTimeout=(fn2,ms)=>later(fn2,ms),setInterval=(fn2,ms)=>later(
fn2,ms,Math.max(4,ms||0)),clearTimeout=id3=>{timers.delete(id3)},clearInterval=clearTimeout,requestAnimationFrame=fn2=>(frames.set(++ids,fn2),ids),cancelAnimationFrame=id3=>{frames.
delete(id3)};function run(t=performance.now()){for(let[id3,q]of[...timers].filter(([,q2])=>q2.at<=t).sort((a,b)=>a[1].at-b[1].at))timers.has(id3)&&(q.every?q.at=t+q.every:timers.delete(
id3),q.fn());let l=[...frames.values()];frames.clear();for(let fn2 of l)fn2(t);for(let a of[...moving])a.step(t)}var ears=new Map,addEventListener=(name2,fn2)=>{ears.has(name2)||ears.
set(name2,new Set),ears.get(name2).add(fn2)},removeEventListener=(name2,fn2)=>{ears.get(name2)?.delete(fn2)},emit=(name2,e={})=>{for(let fn2 of[...ears.get(name2)||[]])fn2({type:name2,
preventDefault(){},...e})},moving=new Set,Motion=class{constructor(e,keys2,o){let n=keys2.length-1;this.keys=keys2.map((k,i)=>({at:k.offset??i/n,m:k.transform&&matrix(k.transform,e),
o:k.opacity})),Object.assign(this,{e,ms:o.duration||1,delay:o.delay||0,fill:o.fill,easing:o.easing,t0:performance.now()}),moving.add(this)}step(t){let past=t-this.t0-this.delay;if(past<
0&&this.fill!=="both")return;let k=Math.max(0,Math.min(1,past/this.ms)),over5=k===1;this.easing==="ease-out"?k=1-(1-k)**2:this.easing==="ease-in"?k*=k:/ease/.test(this.easing)&&(k=
k*k*(3-2*k));let i=Math.max(0,this.keys.findLastIndex(q2=>q2.at<=k)),a=this.keys[i],b=this.keys[Math.min(i+1,this.keys.length-1)],q=b.at>a.at?(k-a.at)/(b.at-a.at):0,mix6=(x,y)=>x+(y-
x)*q;this.now={m:a.m&&a.m.map((v,j)=>mix6(v,(b.m||a.m)[j])),o:a.o===void 0?void 0:mix6(+a.o,+(b.o??a.o))},this.e.motion=this,over5&&(moving.delete(this),(!this.fill||this.fill==="n\
one"||this.fill==="backwards")&&this.cancel(),this.onfinish?.())}cancel(){moving.delete(this),this.e.motion===this&&(this.e.motion=null)}},times=(p,q)=>[p[0]*q[0]+p[2]*q[1],p[1]*q[0]+
p[3]*q[1],p[0]*q[2]+p[2]*q[3],p[1]*q[2]+p[3]*q[3],p[0]*q[4]+p[2]*q[5]+p[4],p[1]*q[4]+p[3]*q[5]+p[5]],ONE=[1,0,0,1,0,0],known=new Map;function matrix(text4,e){if(!text4)return ONE;let m=known.
get(text4);if(m&&!text4.includes("%"))return m;m=ONE;for(let[,name2,args]of text4.matchAll(/(\w+)\(([^)]*)\)/g)){let raw=args.split(","),size2=[e?.offsetWidth||0,e?.offsetHeight||0],
v=raw.map((x,i)=>x.includes("%")?parseFloat(x)/100*size2[name2==="translateY"?1:i]:parseFloat(x)),turn2=raw[0].includes("deg")?v[0]*Math.PI/180:v[0];m=times(m,name2==="translate"?[
1,0,0,1,v[0],v[1]||0]:name2==="translateX"?[1,0,0,1,v[0],0]:name2==="translateY"?[1,0,0,1,0,v[0]]:name2==="rotate"?[Math.cos(turn2),Math.sin(turn2),-Math.sin(turn2),Math.cos(turn2),
0,0]:name2==="scale"?[v[0],0,0,v[1]??v[0],0,0]:name2==="scaleX"?[v[0],0,0,1,0,0]:name2==="scaleY"?[1,0,0,v[0],0,0]:name2==="skewX"?[1,0,Math.tan(turn2),1,0,0]:ONE)}return known.size>
4e3&&known.clear(),known.set(text4,m),m}var inks=new Map,ink=c=>{let v=inks.get(c);if(v===void 0){let h=c.length<6?"#"+[...c.slice(1)].map(x=>x+x).join(""):c,at4=i=>parseInt(h.slice(
i,i+2)||"ff",16);inks.set(c,v=(at4(7)<<24|at4(5)<<16|at4(3)<<8|at4(1))>>>0)}return v},over=(a,b)=>{let k=(a>>>24)/255;if(k===1||!b)return a;if(!k)return b;let kb=(b>>>24)/255,o=k+kb*
(1-k),ch=s=>Math.round(((a>>>s&255)*k+(b>>>s&255)*kb*(1-k))/o)<<s;return(Math.round(o*255)<<24|ch(16)|ch(8)|ch(0))>>>0},inked=new WeakMap,Paint=class{constructor(c){Object.assign(this,
{c,m:ONE,box:null,stack:[],fillStyle:"#000"})}createImageData(w,h){return{width:w,height:h,data:new Uint8ClampedArray(w*h*4)}}putImageData(img){let q=new Uint32Array(img.data.buffer);
this.c.px=q.slice(),this.c.turn++}save(){this.stack.push([this.m,this.box])}restore(){[this.m,this.box]=this.stack.pop()||[ONE,null]}translate(x,y){this.m=times(this.m,[1,0,0,1,x,y])}scale(x,y){
this.m=times(this.m,[x,0,0,y,0,0])}beginPath(){}rect(...r){this.path=r}clip(){this.box=this.path}dot(x,y,v){let{c,box:b}=this;if(x<0||y<0||x>=c.width||y>=c.height||b&&(x<b[0]||y<b[1]||
x>=b[0]+b[2]||y>=b[1]+b[3]))return;let i=y*c.width+x;c.px[i]=over(v,c.px[i])}fillRect(x,y,w,h){let v=ink(this.fillStyle);for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)this.dot(a+this.
m[4],b+this.m[5],v);this.c.turn++}drawImage(from,x,y,w=from.width,h=from.height){let n=from.width/w;for(let b=0;b<h;b++)for(let a=0;a<w;a++){let v=from.px[Math.floor(b*n)*from.width+
Math.floor(a*n)],X2=x+a;v&&this.dot(this.m[0]<0?this.m[4]-X2-1:this.m[4]+X2,this.m[5]+y+b,v)}this.c.turn++}},LEVELS={"pxm-front":5,"pxm-back":0,"pxm-top":3,"pxm-behind":1,"pxm-amon\
g":2,"pxm-shade":0,"pxm-say":6},FIRST={"pxm-pet":2,"pxm-thing":4,"pxm-ball":4,"pxm-little":4,"pxm-extra":4},camel=k=>k.startsWith("--")?k:k.replace(/-(\w)/g,(_,x)=>x.toUpperCase()),
Style=class{constructor(e){Object.defineProperty(this,"e",{value:e,enumerable:!1})}setProperty(k,v){this[camel(k)]=v}set cssText(text4){for(let s of text4.split(";")){let i=s.indexOf(
":");i>0&&(this[camel(s.slice(0,i).trim())]=s.slice(i+1).trim())}}},letters={w:8,h:16,most:30};function lines(text4,most=letters.most){if(String(text4).includes(`
`))return text4.split(`
`).flatMap(l2=>lines(l2,most+8));let out=[],l="";for(let w of String(text4).split(/\s+/)){for(;w.length>most;)l&&out.push(l),out.push(w.slice(0,most)),w=w.slice(most),l="";l&&l.length+
1+w.length>most?(out.push(l),l=w):l=l?`${l} ${w}`:w}return l&&out.push(l),out}var count=0,Element=class{constructor(tag){Object.assign(this,{tagName:tag.toUpperCase(),kids:[],parentElement:null,
names:new Set,told:{},style:new Style(this),n:++count}),this._text="",this.fades=null,tag==="canvas"&&Object.assign(this,{px:new Uint32Array(300*150),_w:300,_h:150,turn:0});let s=this.
names;this.classList={add:(...l)=>l.forEach(x=>this.gets(x)),remove:(...l)=>l.forEach(x=>s.delete(x)),contains:x=>s.has(x),toggle:(x,on2=!s.has(x))=>(on2?this.gets(x):s.delete(x),on2)}}gets(x){
!x||this.names.has(x)||(this.names.add(x),x==="pxm-fade"&&(this.fades={from:this.opacity(),to:0,t0:performance.now(),ms:200}))}get className(){return[...this.names].join(" ")}set className(v){
this.names.clear();for(let x of v.split(/\s+/))x&&this.names.add(x)}get textContent(){return this._text||this.kids.map(k=>k.textContent).join("")}set textContent(v){this.replaceChildren(),
this._text=String(v)}get width(){return this._w}set width(v){this._w=v|0,this.blank()}get height(){return this._h}set height(v){this._h=v|0,this.blank()}blank(){this.px&&(this.px=new Uint32Array(
this._w*this._h),this.turn++)}show(w,h,px){if(this._w=w,this._h=h,!(px instanceof Uint32Array)){let q=inked.get(px);q||inked.set(px,q=Uint32Array.from(px,c=>c?ink(c):0)),px=q}this.
px!==px&&this.turn++,this.px=this.whole=px}getContext(){return this.pen||=new Paint(this)}put(e,i){e.remove(),this.kids.splice(i,0,e),e.parentElement=this}append(...l){for(let e of l)
e.remove(),this.put(e,this.kids.length)}prepend(e){this.put(e,0)}before(e){e!==this&&(e.remove(),this.parentElement?.put(e,this.parentElement.kids.indexOf(this)))}after(e){e!==this&&
(e.remove(),this.parentElement?.put(e,this.parentElement.kids.indexOf(this)+1))}remove(){let l=this.parentElement?.kids;l&&l.splice(l.indexOf(this),1),this.parentElement=null}replaceChildren(){
for(let k of[...this.kids])k.remove()}get isConnected(){let e=this;for(;e.parentElement;)e=e.parentElement;return!!e.root}contains(e){for(;e;e=e.parentElement)if(e===this)return!0;
return!1}compareDocumentPosition(e){let p=this.parentElement?.kids||[];return p.indexOf(e)>p.indexOf(this)?4:2}getElementsByTagName(tag){let out=[],T2=tag.toUpperCase(),go=e=>{for(let k of e.
kids)k.tagName===T2&&out.push(k),go(k)};return go(this),out}matches(){return!1}closest(){return null}setAttribute(k,v){this.told[k]=String(v)}getAttribute(k){return this.told[k]??null}get offsetWidth(){
if(this.names.has("pxm-say"))return Math.max(...this.said.map(l=>l.length))*letters.w+2*letters.w;if(this._text)return this._text.length*letters.w;let w=parseFloat(this.style.width);
return Number.isFinite(w)?w:this.px?this._w:0}get offsetHeight(){if(this.names.has("pxm-say"))return this.said.length*letters.h;if(this._text)return letters.h;let h=parseFloat(this.
style.height);return Number.isFinite(h)?h:this.px&&this._w?this.offsetWidth*this._h/this._w:0}get said(){return(this.wrapped?.text===this.textContent?this.wrapped:this.wrapped={text:this.
textContent,l:lines(this.textContent)}).l}get clientWidth(){return this.offsetWidth}get clientHeight(){return this.offsetHeight}get level(){let z=this.style.zIndex;if(z!==void 0&&z!==
"")return+z;for(let k in LEVELS)if(this.names.has(k))return LEVELS[k];for(let k in FIRST)if(this.names.has(k))return FIRST[k];return 0}matrix(){let s=this.style,m=this.motion?.now?.
m||matrix(s.transform,this);if(s.scale){let[a,b=a]=String(s.scale).split(" ").map(Number);m=times([a,0,0,b,0,0],m)}if(m!==ONE&&s.transformOrigin&&!/^0 0/.test(s.transformOrigin)){let size2=[
this.offsetWidth,this.offsetHeight],[x,y]=s.transformOrigin.split(" ").map((v,i)=>v.includes("%")?parseFloat(v)/100*size2[i]:parseFloat(v));m=times(times([1,0,0,1,x,y],m),[1,0,0,1,
-x,-y])}return m}opacity(t=performance.now()){let s=this.style.opacity,o=s===void 0||s===""?this.names.has("pxm-shade")?0:1:+s;if(this.motion?.now?.o!==void 0)return this.motion.now.
o;let slow=/opacity ([\d.]+)(ms|s)/.exec(this.style.transition||""),ms=this.names.has("pxm-shade")?700:slow?slow[1]*(slow[2]==="s"?1e3:1):0;this.names.has("pxm-fade")?o=0:ms&&this.
fades?.to!==o&&(this.fades={from:this.fades?this.shown??o:this.names.has("pxm-shade")?0:1,to:o,t0:t,ms});let f=this.fades;if(f&&(ms||this.names.has("pxm-fade"))){let k=Math.min(1,(t-
f.t0)/f.ms);o=f.from+(f.to-f.from)*k}return this.shown=o}getBoundingClientRect(){let w=this.offsetWidth,h=this.offsetHeight,m=this.matrix();for(let p=this.parentElement;p;p=p.parentElement)
m=times(p.matrix(),m);let xs=[m[4],m[4]+m[0]*w,m[4]+m[2]*h,m[4]+m[0]*w+m[2]*h],ys=[m[5],m[5]+m[1]*w,m[5]+m[3]*h,m[5]+m[1]*w+m[3]*h],left2=Math.min(...xs),right=Math.max(...xs),top=Math.
min(...ys),bottom=Math.max(...ys);return{left:left2,right,top,bottom,x:left2,y:top,width:right-left2,height:bottom-top}}getClientRects(){return this.isConnected?[this.getBoundingClientRect()]:
[]}checkVisibility(){return!0}animate(keys2,o){return new Motion(this,keys2,typeof o=="number"?{duration:o}:o)}setPointerCapture(){hand.on=this}},layer=new Element("div");layer.root=
!0;var under=[],document={hidden:!1,visibilityState:"visible",baseURI:"https://localhost/",body:layer,createElement:tag=>new Element(tag),hasFocus:()=>layer.focused!==!1,addEventListener,
removeEventListener,elementsFromPoint:(x,y)=>under.filter(e=>x>=e.left&&x<=e.right&&y>=e.top&&y<=e.bottom)},getComputedStyle=()=>({backgroundColor:"transparent",cursor:"auto"}),devicePixelRatio=2,
setDensity=n=>{devicePixelRatio=n},matchMedia=void 0,kept=new Map,cupboard={onWrite:null},localStorage={getItem:k=>kept.get(k)??null,setItem:(k,v)=>{kept.set(k,v),cupboard.onWrite?.(
k,v)},removeItem:k=>kept.delete(k)},hand={on:null,pressed:null},SOLID=["pxm-hit","pxm-more","pxm-thing","pxm-coin","pxm-ball","pxm-little","pxm-press"];function grip(e){if(e.style.
pointerEvents==="none"||e.style.visibility==="hidden"||e.names.has("pxm-more")&&!e.parentElement.names.has("pxm-near")||!(e.names.has("pxm-say")&&e.tagName==="BUTTON")&&!SOLID.some(
c=>e.names.has(c))||e.names.has("pxm-picked"))return null;let r=e.getBoundingClientRect();return e.kids[0]?.px&&!r.height&&(r=e.kids[0].getBoundingClientRect()),e.names.has("pxm-mo\
re")&&(r={...r,right:r.left+dots(e)+8,bottom:r.top+dots(e)+8}),r}var touches=(e,x,y)=>{let r=grip(e);return!!r&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom},dots=e=>parseFloat(e.style["\
--dots"])||22;function at(x,y){let best=null,go=(e,z)=>{touches(e,x,y)&&(!best||z>=best.z)&&(best={e,z});for(let k of e.kids)go(k,e===layer?k.level:z)};for(let k of layer.kids)go(k,
k.level);return best?.e||null}function hits(){let out=[],go=(e,z)=>{let r=grip(e);r&&out.push({n:e.n,z,x:r.left,y:r.top,w:r.right-r.left,h:r.bottom-r.top,dots:e.names.has("pxm-more")});
for(let k of e.kids)go(k,z)};for(let k of layer.kids)go(k,k.level);return out.sort((a,b)=>a.z-b.z)}function point(type,x,y,button=0){let target=hand.on||at(x,y),e={type:"pointer"+type,
clientX:x,clientY:y,button,buttons:type==="up"?0:hand.pressed||type==="down"?1:0,pointerType:"mouse",pointerId:1,isTrusted:!0,target,preventDefault(){}};if(type==="down"&&(hand.pressed=
target),emit(e.type,e),type==="down"&&button===2){hand.pressed=null,target?.oncontextmenu?.(e);return}if(target?.["on"+e.type]?.(e),type!=="up")return;let was=hand.pressed;hand.on=
hand.pressed=null,was&&at(x,y)===was&&(emit("click",{...e,type:"click"}),was.onclick?.(e))}var import_node_crypto=require("node:crypto");var METALS=["bronze","silver","gold"],STEPS={3:[3,10,25],5:[5,15,50],7:[7,14,30],10:[5,10,50],25:[5,25,100],50:[10,50,250],100:[25,100,500]},ONCE=[1,5,25],common=pack=>[{id:"first-\
secret",name:"First secret",how:"Find one secret",when:{secrets:1}},{id:"half-secrets",name:"Halfway there",how:"Find half of the secrets",metal:"silver",when:{secrets:"half"}},{id:"\
all-secrets",name:"Nothing left to hide",how:"Find every secret",metal:"gold",when:{secrets:"all"}},{id:"fed-1",name:"First meal",how:"Give one snack",when:{count:"feed",of:1}},{id:"\
fed-50",name:"Good cook",how:"Give 50 snacks",when:{count:"feed",of:50}},{id:"menu",name:"Tried everything",how:"Give every kind of snack",when:{each:pack.foods.filter(f=>!f.reward).
map(f=>"feed:"+f.id)}},{id:"things",name:"Show and tell",how:"Use every kind of thing you are given",when:{each:pack.things.map(t=>"item:"+t.id)}},{id:"tap-100",name:"Tickle fight",
how:"Click 100 times",when:{count:"tap",of:100}},{id:"play-10",name:"Good throw",how:"Pass the ball 10 times",when:{count:"play",of:10}},{id:"wake-10",name:"Rude awakening",how:"Br\
eak off 10 naps",when:{count:"wake",of:10}},{id:"crew-5",name:"Full house",how:"See five little helpers at once",metal:"silver",when:{count:"crew",of:5}},{id:"answers-100",name:"Te\
am work",how:"Finish 100 answers together",when:{count:"done",of:100}},{id:"party-5",name:"Party animal",how:"Be at 5 parties with the others",when:{count:"party",of:5}},{id:"frien\
d",name:"Best friends",how:"Become friends with one of the others",metal:"silver",when:{count:"friend",of:1}},{id:"stage",name:"Thank you, thank you",how:"Steal the show in somebod\
y else's secret",steps:ONCE,when:{count:"stage",of:1}},{id:"photo",name:"Everybody say cheese",how:"Be in 3 group photos",when:{count:"photo",of:3}},{id:"hidden",name:"Ready or not",
how:"Be the last one found at hide and seek",steps:ONCE,when:{count:"hidden",of:1}},{id:"goals",name:"Top scorer",how:"Score 5 goals",when:{count:"goals",of:5}},{id:"bowled",name:"\
Did not see it coming",how:"Get bowled over by something big",steps:ONCE,when:{count:"bowled",of:1}},{id:"days-7",name:"Good company",how:"Meet on 7 days in a row",when:{days:7}},{
id:"wardrobe",name:"Dressed for everything",how:"Try on every outfit that is there all year",metal:"gold",when:{each:pack.wear.map(w=>"wear:"+w.id)}},{id:"coins",name:"Finders keep\
ers",how:"Bring you 10 coins",metal:"silver",steps:[10],when:{count:"coin",of:10}},{id:"grown",name:"All grown up",how:`Reach level ${MAX_LEVEL}`,metal:"gold",when:{level:"max"}},{
id:"won",name:"Photo finish",how:"Win a race",extra:!0,steps:ONCE,when:{count:"won",of:1}},{id:"saves",name:"Safe hands",how:"Save a shot at the goal",extra:!0,steps:ONCE,when:{count:"\
saves",of:1}},{id:"band",name:"Encore",how:"Play in the band",extra:!0,steps:ONCE,when:{count:"band",of:1}},{id:"tower",name:"Top heavy",how:"Be part of a tower",extra:!0,steps:ONCE,
when:{count:"tower",of:1}},{id:"heroes",name:"To the rescue",how:"Be heroes together",extra:!0,steps:ONCE,when:{count:"heroes",of:1}},{id:"story",name:"One more page",how:"Listen t\
o a story together",extra:!0,steps:ONCE,when:{count:"story",of:1}},{id:"campfire",name:"Round the fire",how:"Sit at the campfire with the others",extra:!0,steps:ONCE,when:{count:"c\
ampfire",of:1}}],achievementsFor=pack=>{let later2=pack.wear.filter(w=>w.season||w.reward).map(w=>"wear:"+w.id);return[...common(pack),...pack.achievements||[]].map(a=>a.when.each?
{...a,when:{...a.when,each:a.when.each.filter(k=>!later2.includes(k))}}:a)},counts=pack=>pack.secrets.filter(s=>!s.reward),owns=(pack,own3,s)=>!s.reward||pack.wear.some(w=>w.reward===
s.reward&&`wear:${w.id}`in own3.bought);function reach(pack,own3,when2){let all2=counts(pack).length;if(when2.count)return[Math.min(own3.n[when2.count]||0,when2.of),when2.of];if(when2.
each)return[when2.each.filter(k=>own3.n[k]>0).length,when2.each.length];if(when2.secretsOf)return[when2.secretsOf.filter(k=>own3.secrets.includes(k)).length,when2.secretsOf.length];
if(when2.secrets){let of=when2.secrets==="all"?all2:when2.secrets==="half"?Math.ceil(all2/2):when2.secrets;return[Math.min(own3.secrets.filter(id3=>!pack.secrets.find(s=>s.id===id3)?.
reward).length,of),of]}if(when2.level){let of=when2.level==="max"?MAX_LEVEL:when2.level;return[Math.min(levelOf(own3.xp),of),of]}return when2.days?[Math.min(own3.days,when2.days),when2.
days]:[0,1]}function stepsOf(a){let of=a.when.count?a.when.of:a.when.days;return a.steps?a.steps:STEPS[of]&&!a.metal&&new RegExp(`(^|\\D)${of}(\\D|$)`).test(a.how)&&STEPS[of]||(of?
[of]:[1])}var mainOf=a=>Math.max(0,stepsOf(a).indexOf(a.when.count?a.when.of:a.when.days)),metalOf=(a,step3)=>stepsOf(a).length>1?METALS[step3-1]:a.metal||(a.when.level==="max"||a.
when.secrets==="all"?"gold":a.when.each||a.when.secretsOf?"silver":"bronze"),stepOf=(a,own3)=>Math.max(own3.medals?.[a.id]?.step||0,own3.badges.includes(a.id)?mainOf(a)+1:0);function stepNow(pack,own3,a){
let steps3=stepsOf(a);if(steps3.length>1){let n2=a.when.count?own3.n[a.when.count]||0:own3.days;return steps3.filter(of2=>n2>=of2).length}let[n,of]=reach(pack,own3,a.when);return n>=
of?1:0}function collect(pack,own3,now2=new Date){let fresh=[];own3.medals||={};for(let a of pack.achievements){let was=stepOf(a,own3),step3=Math.max(was,stepNow(pack,own3,a)),earns=step3>
mainOf(a)&&!own3.badges.includes(a.id);earns&&own3.badges.push(a.id),step3>was&&(own3.medals[a.id]={step:step3,at:dayOf(now2)}),(step3>was||earns)&&fresh.push({...a,step:step3,metal:metalOf(
a,step3),earns:earns&&!a.extra})}return fresh}function cleanMedals(raw,pack,own3){let out={};for(let a of pack.achievements){let m=raw?.[a.id],most=stepsOf(a).length;if(m&&Number.isInteger(
m.step)&&m.step>0)out[a.id]={step:Math.min(m.step,most),at:/^\d{4}-\d\d-\d\d$/.test(m.at)?m.at:""};else if(!raw&&most>1){let step3=Math.max(stepNow(pack,own3,a),stepOf(a,own3));step3&&
(out[a.id]={step:step3,at:""}),step3>mainOf(a)&&a.extra&&!own3.badges.includes(a.id)&&own3.badges.push(a.id)}}return out}var mergeMedals=(x={},y={})=>Object.fromEntries([...new Set(
[...Object.keys(x),...Object.keys(y)])].map(k=>{let[a,b]=[x[k],y[k]];return!a||!b?[k,a||b]:a.step!==b.step?[k,a.step>b.step?a:b]:[k,!b.at||a.at&&a.at<=b.at?a:b]})),named=(pack,own3,x)=>Object.
fromEntries(["name","hint","how"].filter(k=>x[k]).map(k=>[k,called(x[k],pack.name,own3.name||pack.name)])),secretsOf=(pack,own3)=>pack.secrets.filter(s=>owns(pack,own3,s)).map(s=>({
...s,...named(pack,own3,s),found:own3.secrets.includes(s.id),locked:(s.level||1)>levelOf(own3.xp)})),achievementsOf=(pack,own3)=>pack.achievements.map(a=>{let steps3=stepsOf(a),step3=stepOf(
a,own3),done2=step3>=steps3.length,goal=steps3[Math.min(step3,steps3.length-1)],[n,all2]=steps3.length>1?[(a.when.count?own3.n[a.when.count]:own3.days)||0,goal]:reach(pack,own3,a.when),
as=x=>String(Math.floor(x*(a.per||1))),said2=named(pack,own3,a);return steps3.length>1&&(said2.how=said2.how.replace(as(steps3[mainOf(a)]),as(goal))),{...a,...said2,got:step3>0,done:done2,
step:step3,steps:steps3.length,metal:step3?metalOf(a,step3):"",at:own3.medals?.[a.id]?.at||"",n:+as(done2?all2:Math.min(n,all2)),of:+as(all2)}});function medalDay(at4,lang="en-GB",now2=new Date){
if(!at4)return"";let day2=new Date(`${at4}T12:00`);return day2.toLocaleDateString(lang==="en"?"en-GB":lang,{day:"numeric",month:"long",...day2.getFullYear()===now2.getFullYear()?{}:
{year:"numeric"}})}var watched=pack=>new Set(pack.achievements.flatMap(a=>[a.when.count,...a.when.each||[]]).filter(k=>k?.startsWith("anim:")).map(k=>k.slice(5)));var ROAM={none:0,little:.16,some:.45,lots:1},PAUSE={none:45,little:40,some:20,lots:5},CROWD={none:.25,little:.25,some:.25,lots:.08},pauseOf=(wander,n,rnd10=Math.random)=>PAUSE[wander]*
(1+CROWD[wander]*(n-1))*(.6+rnd10()*.9),SMALL={fetch:.12,old:.14,lurk:.04,stroll:.28},GAP={egg:{never:1/0,rarely:45,sometimes:15,often:5},scene:10,steal:90},BUSY={none:1.5,little:1.5,
some:1,lots:.25},MORE=.15,REST=2,WAKE={minutes:15,chance:.6},HUNGER=12,TYPING={least:1.5,settle:[2.5,7],first:[45,90],again:[150,300],along:[12,22],stops:5,pause:10,long:45,nods:180},
RARE={early:{chance:.25,hours:20},cheat:{chance:.35,hours:6},plug:{chance:.3,hours:20}},NEST={sits:[2,5],away:[1,3],empty:[1.5,5],visits:[1,3],notice:[6,14],looks:[3,9],old:20,packs:.2,
undoes:.15,spite:.15},AGAIN={egg:8,scene:6},KEPT=60,HOUR=3600,isTime=n=>Number.isFinite(n)&&n>=0&&n<1e10;function cleanPace(raw){let r=raw&&typeof raw=="object"?raw:{},times3=(o,ids2)=>Object.
fromEntries(ids2.filter(k=>isTime(o?.[k])).map(k=>[k,Math.round(o[k])]));return{t:isTime(r.t)?Math.round(r.t):0,due:times3(r.due,["egg","scene","steal"]),rare:times3(r.rare,Object.
keys(RARE)),past:(Array.isArray(r.past)?r.past:[]).filter(x=>typeof x=="string"&&x.length<80).slice(-KEPT)}}function mergePace(a,b){let[far,near3]=a.t>=b.t?[a,b]:[b,a],rare={...near3.
rare};for(let[k,t]of Object.entries(far.rare))rare[k]=Math.max(t,rare[k]??0);return{...far,rare}}var Odds=class{constructor(world,rnd10=Math.random){this.world=world,this.rnd=rnd10,
this.t=world.save.pace?.t||0,this.quiet=0,this.lead=""}get pace(){return this.world.save.pace||=cleanPace()}step(dt){return this.t=Math.max(this.t+dt,this.pace.t),this.t-this.pace.
t<600?!1:(this.pace.t=Math.round(this.t),!0)}pause(){return this.t-this.pace.t<5?!1:(this.pace.t=Math.round(this.t),!0)}gap(id3){let{surprises}=this.world.settings,n=Math.max(0,this.
world.pets.length-(id3==="egg"?1:2));return(id3==="egg"?GAP.egg[surprises]:GAP[id3])*60*this.busy/(1+MORE*n)}due(id3){let gap=this.gap(id3),{due:due2}=this.pace;return Number.isFinite(
gap)?(due2[id3]??=Math.round(this.t+gap*(.3+this.rnd()*.7)),due2[id3]=Math.min(due2[id3],Math.round(this.t+gap*1.5)),this.t>=due2[id3]&&(id3==="steal"||this.t>=this.quiet)):!1}took(id3,what2,asked){
let p=this.pace;p.t=Math.round(this.t),asked||(p.due[id3]=Math.round(this.t+this.gap(id3)*(.6+this.rnd()*.8))),what2&&(p.past=[...p.past.filter(x=>x!==what2),what2].slice(-KEPT)),this.
quiet=this.t+REST*60*this.busy,this.world.store?.()}get busy(){return BUSY[this.world.settings.wander]}fresh(kind2,list3,key){let last=this.pace.past.filter(x=>x.startsWith(kind2)),
n=Math.min(AGAIN[kind2.split(":")[0]],list3.length-1),out=n>0?last.slice(-n):[];return list3.filter(x=>!out.includes(kind2+key(x)))}rare(id3,asked){let{chance,hours}=RARE[id3],at4=this.
pace.rare[id3];return!asked&&at4!==void 0&&this.t-at4<hours*HOUR*this.busy||(asked||at4===void 0)&&this.rnd()>=chance?!1:(asked||(this.pace.rare[id3]=Math.round(this.t)),!0)}};var COSTS={uncommon:2,rare:3,epic:4},MOODS=[["ok","Thumbs up"],["lul","Laughing"],["love","In love"],["salute","Salute"],["sad","Sad"],["sleep","Asleep"],["pog","Wow",{rarity:"unco\
mmon"}],["cool","Deal with it",{rarity:"uncommon"}],["sip","Sipping tea",{rarity:"uncommon"}],["think","Thinking",{rarity:"uncommon"}],["sus","Suspicious",{rarity:"uncommon"}],["po\
pcorn","Popcorn",{rarity:"rare"}],["cry","Crying",{rarity:"rare"}],["rage","Rage",{rarity:"rare"}],["stonks","Stonks",{rarity:"epic"}],["fine","This is fine",{rarity:"epic"}],["fac\
epalm","Facepalm",{rarity:"epic"}],["comfy","Comfy",{level:5}],["clown","Clown",{level:8}],["bigbrain","Big brain",{level:10}]],OWN={cobble:{moai:"Stone face",nope:"You shall not p\
ass"},rollo:{hide:"Not here",vibe:"Vibing"},bruno:{yuzu:"Unbothered",spa:"Hot spring"},gus:{honk:"Honk",knife:"Knife"},moby:{spout:"Fountain",gulp:"Gulp"},brick:{snap:"Snap",wall:"\
Talking to a wall"},nimbo:{rain:"Raining",crash:"Crashed"},nook:{home:"Nobody home",move:"Moving out"}},EGGS=[3,8],made=(id3,name2,how={})=>({id:id3,name:name2,...how,price:COSTS[how.
rarity]||0}),emojisOf=id3=>Object.hasOwn(OWN,id3)?[...MOODS.map(x=>made(...x)),...Object.entries(OWN[id3]).map(([k,name2],i)=>made(k,name2,{eggs:EGGS[i]}))]:[],hasEmoji=(x,own3,settings)=>settings.
unlocked||keyOf("emojis",x.id)in own3.bought||(x.level?levelOf(own3.xp)>=x.level:x.eggs?own3.secrets.length>=x.eggs:!x.price),KEYS=new Set([...MOODS.map(x=>x[0]),...Object.values(OWN).
flatMap(o=>Object.keys(o))].map(id3=>`emojis:${id3}`)),isEmojiKey=k=>KEYS.has(k);var DRIFTS={cobble:["campfire","marshmallow","tale"],moby:["full","load","over","ponder","proud","rush","scribe","shaken","shower","snore","sulk","teach"]},LIVELY={cobble:["flowers",
"none","moss","clay","disco","quartz","cauldron","potion"],bruno:["goldbow","butterfly"],gus:["glitter","peacock","hen","tree"],moby:["scarf","monocle","firework","cupid","meadow",
"balloons"],brick:"lights rocket hearts nest squirrel candle clock flowerbox castle telly chimney robot court".split(" "),nimbo:"propeller dish bulb goblin antlers frog chicks owl \
ghost lantern gale thunder".split(" "),nook:"vane aerial cat washing stuck wreath lovebirds stork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fr\
idge caped".split(" ")},WORN=["outfit","hat","neck","suit","face"],CALM=[...WORN,"colour","lava","dir","flip","shadow","laid"],AT=["gaze","lx","ly","settled"],calm=(pack,o)=>Object.
keys(o).every(k=>CALM.includes(k)||o.settled&&AT.includes(k)||o[k]===void 0||o[k]===null||o[k]===!1)&&!WORN.some(k=>o[k]&&`${o[k]}`.split("+").some(x=>x.includes(":")||LIVELY[pack.
id]?.includes(x)))&&!`${o.colour||""}`.includes(":");function round(pack,id3,f,cycles=1){if(DRIFTS[pack.id]?.includes(id3))return;let into=pack.intro(id3),loop2=pack.total(id3,2)-pack.
total(id3,1);if(!(!(loop2>0)||f<into+loop2||f>=pack.total(id3,cycles)-pack.outro(id3)-loop2))return into+loop2+(f-into)%loop2}var nameOf=v=>{if(v===null||["string","number","boolea\
n","undefined"].includes(typeof v))return typeof v=="string"?JSON.stringify(v):`${v}`;if(Array.isArray(v)){let l=v.map(nameOf);return l.includes("")?"":`[${l}]`}if(typeof v!="objec\
t"||Object.getPrototypeOf(v)!==Object.prototype)return"";let s="{";for(let k in v){if(v[k]===void 0)continue;let n=nameOf(v[k]);if(!n)return"";s+=`${k}:${n},`}return s+"}"},watch=room2=>{
let seen2={asked:!1},l=[];return room2.forEach((v,i)=>Object.defineProperty(l,i,{enumerable:!0,get:()=>(seen2.asked=!0,v)})),[seen2,l]},Kept=class{constructor(w,h,x,y,wide3,inks4,dots3){
Object.assign(this,{w,h,x,y,wide:wide3,inks:inks4,dots:dots3})}get bytes(){return 120+this.dots.length+this.inks.length*4}fill(q){let{w,x,y,wide:wide3,inks:inks4,dots:dots3}=this;for(let i=0,
at4=y*w+x;i<dots3.length;at4+=w)for(let a=0;a<wide3;a++,i++)q[at4+a]=inks4[dots3[i]]}like(o){let same3=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);return this.w===o.w&&this.
h===o.h&&this.x===o.x&&this.y===o.y&&this.wide===o.wide&&same3(this.inks,o.inks)&&same3(this.dots,o.dots)}};function keep(px,w,h,ink3){let x0=w,x1=-1,y0=h,y1=-1;for(let y=0,i=0;y<h;y++)
for(let x=0;x<w;x++,i++)px[i]&&(x<x0&&(x0=x),x>x1&&(x1=x),y<y0&&(y0=y),y1=y);if(x1<0)return new Kept(w,h,0,0,0,Uint32Array.of(0),new Uint8Array);let wide3=x1-x0+1,dots3=new Uint8Array(
wide3*(y1-y0+1)),inks4=[0],at4=new Map;for(let y=y0,i=0;y<=y1;y++)for(let x=x0;x<=x1;x++,i++){let c=px[y*w+x];if(!c)continue;let n=at4.get(c);if(n===void 0){if(inks4.length>255)return null;
at4.set(c,n=inks4.length),inks4.push(ink3(c))}dots3[i]=n}return new Kept(w,h,x0,y0,wide3,Uint32Array.from(inks4),dots3)}var isKept=px=>px instanceof Kept,ROOM=Symbol("it depends on\
 the room"),Album=class{constructor(ink3,most=6e6){Object.assign(this,{ink:ink3,most,bytes:0,named:new Map,alike:new Map,ids:new WeakMap,count:0})}clear(){this.named.clear(),this.alike.
clear(),this.bytes=0}name(pack,id3,f,o){let{cycles,room:room2,from,mix:mix6,...look2}=o;if(from||!pack.anims[id3])return"";let n=nameOf(look2),at4=n&&calm(pack,look2)?round(pack,id3,
f,cycles):void 0;if(!n)return"";let p=this.ids.get(pack);return p||this.ids.set(pack,p=++this.count),`${p} ${id3} ${at4??`${f}!`} ${cycles} ${n}`}get(pack,id3,f,o){let name2=!o.settled&&
(o.gaze||o.lx!==void 0)||pack.custom?"":this.name(pack,id3,f,o);if(!name2)return{drawn:pack.draw(id3,f,o)};let kept3=this.find(name2);if(kept3===ROOM&&(kept3=this.find(name2+=` ${o.
room}`)),kept3)return{kept:kept3};let[seen2,room2]=o.room?watch(o.room):[],drawn4=pack.draw(id3,f,room2?{...o,room:room2}:o);return seen2?.asked&&!name2.endsWith(` ${o.room}`)&&(this.
put(name2,ROOM),name2+=` ${o.room}`),{drawn:drawn4,kept:this.put(name2,keep(drawn4,pack.W,pack.H,this.ink))}}find(name2){let x=this.named.get(name2);if(x)return this.named.delete(name2),
this.named.set(name2,x),x}put(name2,x){if(x){if(x!==ROOM){let sum2=x.x*31+x.y;for(let i=0;i<x.dots.length;i++)sum2=Math.imul(sum2,31)+x.dots[i]|0;let was=this.alike.get(sum2);was?.
like(x)?x=was:(x.sum=sum2,x.names=0,this.alike.set(sum2,x),this.bytes+=x.bytes),x.names++}for(this.named.set(name2,x),this.bytes+=name2.length+120;this.bytes>this.most&&this.named.
size>1;){let[old,y]=this.named.entries().next().value;this.named.delete(old),this.bytes-=old.length+120,!(y===ROOM||--y.names)&&(this.bytes-=y.bytes,this.alike.get(y.sum)===y&&this.
alike.delete(y.sum))}return x}}};var NEVER=new Promise(()=>{});var now=()=>performance.now(),DAY=864e5,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),hill=t=>4*t*(1-t),mouthOf=(voice2,t)=>{if(!voice2?.beats)return 0;let k=(t-voice2.at)/1e3;for(let[
from,long,far]of voice2.beats)if(k>=from&&k<from+long)return far;return 0},row=(pets,x,d,space=1/0,k=.92)=>{let need=pets.reduce((n,p,i)=>n+(i?p.half+pets[i-1].half:0),0)*k,tight=need>
space?Math.max(0,space/need):1,places2=new Map;return pets.forEach((p,i)=>{i&&(x+=d*(p.half+pets[i-1].half)*k*tight),places2.set(p,x)}),places2},el=(tag,cls,parent)=>{let e=document.
createElement(tag);return e.className=cls,tag==="button"&&(e.type="button"),parent?.append(e),e},known2=1,density=()=>{let n=devicePixelRatio;return n>0?known2=n:known2},crisp=v=>{
let dpr=density();return Math.round(v*dpr)/dpr},SIZES={small:1,medium:1.5,large:2,huge:3};function unitOf(size2){if(size2==="compact")return(unitOf("small")+unitOf("medium"))/2;let dpr=density(),
n=0;for(let k in SIZES)if(n=Math.max(n+1,Math.round(SIZES[k]*dpr)),k===size2)break;return n/dpr}var cellOf=(unit,scale=1)=>{let dpr=density();return scale===1?unit:Math.max(1,Math.
round(unit*scale*dpr))/dpr};function cutAt({left:left2,wide:wide3,side,edge:edge3,flip,low=0}){if(!side)return low?`inset(-40px -40px ${low}px)`:"";let out=Math.max(0,side>0?left2+
wide3-edge3:edge3-left2),right=side>0!=!!flip;return`inset(-40px ${right?out:-40}px ${low}px ${right?-40:out}px)`}var drop=(l,x)=>{let i=l?l.indexOf(x):-1;i>=0&&l.splice(i,1)};var inks2=new Map,ink2=c=>{let v=inks2.get(c);if(v===void 0){let h=c.length<6?"#"+[...c.slice(1)].map(x=>x+x).join(""):c,at4=i=>parseInt(h.slice(i,i+2)||"ff",16);inks2.set(c,v=(at4(
7)<<24|at4(5)<<16|at4(3)<<8|at4(1))>>>0)}return v},album=new Album(ink2),drawn=new WeakMap;function paint(canvas,w,h,px){if(canvas.show)return canvas.show(w,h,px);let n=drawn.get(canvas)?.n||1,W5=w*n;drawn.set(canvas,{w,h,px,n}),(canvas.width!==W5||canvas.height!==h*n)&&
(canvas.width=W5,canvas.height=h*n);let x=canvas.getContext("2d"),img=x.createImageData(W5,h*n),q=new Uint32Array(img.data.buffer),to=n===1?q:new Uint32Array(w*h);if(isKept(px))px.
fill(to);else for(let i=0;i<to.length;i++)to[i]=px[i]?ink2(px[i]):0;if(n>1)for(let b=0,i=0;b<h;b++){let from=b*W5*n;for(let a=0;a<w;a++,i++)to[i]&&q.fill(to[i],from+a*n,from+a*n+n);
for(let k=1;k<n;k++)q.copyWithin(from+k*W5,from,from+W5)}x.putImageData(img,0,0)}function sharp(canvas,cell2){let d=drawn.get(canvas),size2=cell2*density();if(!d||!(size2>0))return;
let even=Math.abs(size2-Math.round(size2))<.01,n=even||size2<1?1:Math.abs(size2*2-Math.round(size2*2))<.02?Math.round(size2*2):Math.ceil(size2)*2;canvas.style.imageRendering=even?"":
"auto",n!==d.n&&(d.n=n,paint(canvas,d.w,d.h,d.px))}function sharpen(layer2){for(let c of layer2.getElementsByTagName("canvas")){let d=drawn.get(c);d&&sharp(c,parseFloat(c.style.width)/
d.w)}}var STEPS2=5,ON_AND_ON=1e6,Animator=class{constructor(pack,canvas,still2=()=>!1){Object.assign(this,{pack,canvas,holds:still2,dress:{},id:"",opts:{},cycles:0,rate:1,f:-1,t0:0,
mix:1,pic:null,from:null,done:null}),canvas.addEventListener?.("contextrestored",()=>{drawn.delete(canvas),this.redraw=!0})}get still(){return this.holds()}get pic(){return this.picture||=
this.shown&&this.pack.draw(...this.shown)}set pic(px){this.picture=px,this.shown=null}play(id3,{cycles=1,rate=1,skip=!1,on:on2=!1,stay=null,at:at4=0,...opts}={},now2=performance.now()){
return this.settle(!1),this.pack.anims[id3]||(id3=this.pack.states.idle[0]),this.from=this.pic,this.mix=this.pic&&!this.still?0:1,skip&&(opts.lying=!0),Object.assign(this,{id:id3,opts,
on:on2,stay,rate,cycles:cycles||ON_AND_ON,f:at4-1,t0:now2-(skip?this.pack.intro(id3):at4)/this.pack.fps(id3)/rate*1e3}),this.begun?.(),new Promise(ok=>{this.done=ok})}go(f,now2=performance.
now()){this.stay=null,f!==void 0&&(this.f=f-1,this.t0=now2-f/this.pack.fps(this.id)/this.rate*1e3,this.redraw=!0)}forget(){this.pic=this.from=null,this.mix=1}pace(rate,now2=performance.
now()){rate===this.rate||!this.id||(this.t0=now2-(now2-this.t0)*this.rate/rate,this.rate=rate)}settle(ok){let d=this.done;this.done=null,d?.(ok)}get length(){return this.pack.total(
this.id,this.cycles)-(this.on?this.pack.outro(this.id):0)}finish(rate=2,now2=performance.now()){if(!this.id||this.opts.laid)return!1;let p=this.pack,[into,last,thrown=1/0]=p.hold?.(
this.id)||[0,1/0],round5=p.total(this.id)-p.intro(this.id)-p.outro(this.id),gets=p.intro(this.id)+(this.opts.lying?0:into),out=this.on?0:p.outro(this.id)+Math.max(0,round5-last),f=Math.
max(0,this.f),end=this.length-out;if(this.still||f>=end||this.opts.undo||!out&&!p.undo)return!1;if(p.undo&&f<gets)return this.opts={...this.opts,undo:!0},this.cycles=1,this.on=!1,this.
stay=null,this.f=this.length-f-1,this.rate=Math.max(this.rate,rate),this.t0=now2-(this.f+1)/p.fps(this.id)/this.rate*1e3,!0;if(!out)return!1;if(f-p.intro(this.id)>=thrown)return this.
stay=null,this.cycles=Math.min(this.cycles,Math.floor((f-p.intro(this.id))/round5)+1),this.rate=Math.max(this.rate,rate),this.t0=now2-(f+1)/p.fps(this.id)/this.rate*1e3,!0;let k=Math.
min(1,f/(gets||out));return f>=(gets||out)&&round5>0&&(this.opts={...this.opts,cut:(f-p.intro(this.id))%round5}),this.cycles=1,this.stay=null,this.f=this.length-Math.max(1,Math.round(
out*k))-1,this.rate=Math.max(this.rate,rate),this.t0=now2-(this.f+1)/p.fps(this.id)/this.rate*1e3,!0}step(now2,look2){let fps=this.pack.fps(this.id)*this.rate,f=Math.floor((now2-this.
t0)/1e3*fps);if(this.stay&&f>=this.stay[1]){let[a,b]=this.stay,back3=Math.ceil((f-b+1)/(b-a))*(b-a);this.t0+=back3/fps*1e3,this.f-=back3,f-=back3}let open2=this.says?.(now2)||0;if(open2!==
this.open&&(this.redraw=!0),this.open=open2,f<=this.f&&!this.redraw)return 0;this.redraw=!1;let n=this.f<0?1:Math.max(0,f-this.f),len=this.length;if(f>this.f&&this.heard?.(this.f+1,
Math.min(f,len-1)),this.open=this.says?.(now2)||0,this.f=f,f>=len){let id3=this.id;if(this.settle(!0),this.id!==id3||this.f!==f)return 0}return this.draw(this.still?Math.min(len-1,
this.pack.intro(this.id)+(this.pack.states?.over?.includes(this.id)?this.up:20)):f<len?f:this.pack.anims[this.id].once||this.pack.outro(this.id)?len-1:f%len,look2),n}get up(){let p=this.
pack,id3=this.id;return Math.round((p.total(id3)-p.intro(id3)-p.outro(id3))*.55)}draw(f,look2){let o={...this.dress,...this.opts,...this.bare,...look2,cycles:this.cycles};this.open&&
(o.talk=this.open),this.mix<1&&(this.mix=Math.min(1,this.mix+1/STEPS2),o.from=this.from,o.mix=this.mix);let{W:W5,H:H5}=this.pack;if(this.canvas.show)return this.pic=this.pack.draw(
this.id,f,o),paint(this.canvas,W5,H5,this.pic);let{drawn:px,kept:kept3}=album.get(this.pack,this.id,f,o);this.pic=px,this.shown=[this.id,f,o],(!kept3||drawn.get(this.canvas)?.px!==
kept3)&&paint(this.canvas,W5,H5,kept3||px)}};var{round:round2,abs,sqrt,atan2,asin,PI}=Math,sheet=(w,h)=>{let px=new Array(w*h).fill(null),put2=(x,y,c)=>{x=round2(x),y=round2(y),c!==void 0&&x>=0&&y>=0&&x<w&&y<h&&(px[y*w+x]=c)};
return{w,h,px,put:put2,fill:(x,y,a,b,fn2)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++){let c=typeof fn2=="function"?fn2(i,j):fn2;c&&put2(x+i,y+j,c)}},line:(x0,y0,x1,y1,c,thick=1)=>{let n=Math.
max(abs(x1-x0),abs(y1-y0),1);for(let i=0;i<=n;i++)for(let k=0;k<thick;k++)put2(x0+(x1-x0)*i/n+k,y0+(y1-y0)*i/n,c)}}},done=({w,h,px},pin)=>{let[x0,y0,x1,y1]=[w,h,0,0];px.forEach((c,i)=>{
if(!c)return;let x=i%w,y=i/w|0;[x0,y0,x1,y1]=[Math.min(x0,x),Math.min(y0,y),Math.max(x1,x),Math.max(y1,y)]});let out=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)out.push(px[y*
w+x]);return{w:x1-x0+1,h:y1-y0+1,px:out,pin:[pin[0]-x0,pin[1]-y0]}},sloped=(p,by)=>{let s=sheet(p.w,p.h+12);return p.px.forEach((c,i)=>c&&s.put(i%p.w,(i/p.w|0)+6+round2((i%p.w-p.pin[0])*
by),c)),done(s,[p.pin[0],p.pin[1]+6])},REDS={light:"#ff8f9c",mid:"#e2495b",dark:"#a82c47",band:"#7d2038"},beret=({w,deep=0,h=round2(w*.42),hang=1,aside:aside2=0,c=REDS,badge:badge2})=>{
let a=w/2+1.6,W5=round2(2*a)+6,m=(W5-1)/2,s=sheet(W5,h+6),top=3;s.fill(m-(w-5)/2,top+h-2,w-4,3,(i,j)=>i>w*.7||j>1?c.band:c.dark);for(let y=0;y<h;y++)for(let x=0;x<W5;x++){let u=(x-
m)/a,v=(y+.5-h*.52-u*hang)/(h*.52);if(abs(u)**2.3+abs(v)**2.3>1)continue;let lit2=((u+.42)/.36)**2+((v+.42)/.3)**2<1;s.put(x,top+y,v>.5||u>.55&&v>-.1?c.dark:lit2?c.light:c.mid)}if(s.
fill(m-1,top-2,2,3,(i,j)=>i||j>1?c.dark:c.mid),badge2){let x=m-w*.26;s.fill(x,top+h-4,3,3,(i,j)=>i===1||j===1?badge2:null),s.put(x+1,top+h-3,"#ffffff")}return done(s,[m-aside2,top+
h-deep])},PRINT={light:"#ffffff",mid:"#eef1f6",dark:"#c3cad6",fold:"#9aa3b5",ink:"#a9b2c2"},paper=({w,deep=0,h=round2(w*.55),brim=3,out=2,c=PRINT,boat,news})=>{let W5=w+2*out+(boat?
8:2),m=(W5-1)/2,s=sheet(W5,h+brim+8),top=6,half=w/2-.5;for(let y=0;y<h;y++){let r=half*(y+.6)/h;for(let x=0;x<W5;x++){let u=x-m;if(abs(u)>r)continue;let print=y>3&&y%2&&abs(u)<r-1.5&&
(round2(u)*5+y*3+60)%7>1;s.put(x,top+y,u>.4?print?c.fold:c.dark:print?c.ink:c.light)}y>1&&s.put(m+.4,top+y,c.fold)}for(let x=0;x<W5;x++){let u=(x-m)/(half+out),rise=round2(abs(u)**
2*(boat?4:2));if(abs(u)>1)continue;let low=top+h+brim-1-(abs(u)>.86?1:0)-(boat&&abs(u)>.7?1:0);for(let y=top+h-1-rise;y<=low;y++)s.put(x,y,y===top+h-1-rise?c.light:y===low||u>.62?c.
dark:c.mid);news&&abs(u)<.66&&(x+40)%4&&s.put(x,top+h+(brim>3?1:0),news)}return boat&&(s.fill(m,top-6,1,7,"#8a6236"),s.fill(m+1,top-6,5,3,(i,j)=>i+abs(j-1)<5?boat:null)),done(s,[m,
top+h+brim-1-deep])},BEANIE=["#2fb457","#eef3f6"],propeller=({w,deep=0,h=round2(w*.45),blade=round2(w*.42),panels=BEANIE,blades=["#ffd45e","#e2495b"],peak=0,band})=>{let W5=Math.max(
w+2*peak,2*blade+3)+4,m=(W5-1)/2,s=sheet(W5,h+10),top=7,half=w/2,dim2=c=>c.replace(/[0-9a-f]{2}/gi,x=>round2(parseInt(x,16)*.74).toString(16).padStart(2,"0"));for(let y=0;y<h;y++){
let r=half*sqrt(1-(1-(y+.7)/h)**2);for(let x=0;x<W5;x++){let u=x-m;if(abs(u)>r)continue;let turn2=asin(Math.max(-1,Math.min(1,u/(r+.4))))/PI+.5,n=Math.min(4,turn2*5|0),tone2=panels[n%
panels.length];s.put(x,top+y,turn2>.84||y===h-1&&turn2>.6?dim2(tone2):tone2)}}band&&s.fill(m-half+.5,top+h-2,w,2,(i,j)=>j||i>w*.8?dim2(band):band),peak&&s.fill(m-half-peak+.5,top+h-
1,peak+3,2,(i,j)=>j&&!i?null:j?dim2(band||panels[0]):band||panels[0]),s.fill(m-.5,top-2,2,2,"#c3ced8");for(let[i,c]of blades.entries()){let side=i?1:-1;for(let x=1;x<=blade;x++){let thick=x<
3?1:x===blade?2:3;for(let y=0;y<thick;y++)s.put(m+side*(x+.5),top-3-y+(side<0&&x>2?1:0)-0,y||thick===1?c:dim2(c))}}return s.fill(m-.5,top-4,2,2,(i,j)=>i||j?"#c3ced8":"#ffffff"),done(
s,[m,top+h-1-deep])},straps=(s,x,y,l,[light2,dark2])=>{if(typeof l=="number")return s.fill(x-(l>>1)+1,y-4,l,3,(i,j)=>!j&&(!i||i===l-1)?null:j>1||i>l*.7?dark2:light2);for(let[i,[[a,
b],[c,e]]]of l.entries())s.line(x+a,y+b,x+c,y+e,i?dark2:light2,2)},BODY={light:"#8b94aa",mid:"#5a6274",dark:"#3b4152",metal:"#dfe6ee",shade:"#a9b4c2"},camera=({w,h,c=BODY,lens=3,glass:glass2=[
"#1f3f6b","#4fa8e8","#c9ecff"],strap=[],band=["#c98a4a","#8f5a2c"],pin=[0,0]})=>{let s=sheet(48,40),x=24-(w>>1),y=16;straps(s,24,y,strap,band),s.fill(x,y,w,h,(i,j)=>(i===0||i===w-1)&&
(j===0||j===h-1)?null:j<2?i>w-3?c.shade:c.metal:i===0?c.light:j===h-1||i===w-1?c.dark:c.mid);let hump2=Math.max(4,w>>1)-((w^w>>1)&1);s.fill(24-(hump2>>1),y-2,hump2,2,(i,j)=>!j&&(i===
0||i===hump2-1)?null:i>hump2-2?c.shade:c.metal),s.fill(x+w-3,y-1,2,1,"#e2495b");let mx=x+(w>>1),my=y+(h+1>>1);for(let v=-lens;v<=lens;v++)for(let u=-lens;u<=lens;u++){let r=sqrt(u*
u+v*v);r>lens+.4||my+v<y||my+v>y+h-1||s.put(mx+u,my+v,r>lens-.6?u+v>1?c.shade:c.metal:r>lens-1.5?glass2[0]:glass2[1])}return s.put(mx-(lens>2?1:0),my-(lens>2?1:0),glass2[2]),done(s,
[24+pin[0],y+pin[1]])},GLOW=["#1b7f9f","#4fd0e8","#c8f7ff"],fan=({size:size2,frame:frame2=["#c3ced8","#7f8b99"],c=GLOW,blade=["#e6edf4","#97a5b5"],strap=[],band=["#e2495b","#a82c47"],
pin=[0,0],bare,back:back3="#232838"})=>{let s=sheet(48,44),x=24-(size2>>1),y=16,m=(size2-1)/2,R4=bare?m:m-.6;return straps(s,24,y,strap,band),s.fill(x,y,size2,size2,(i,j)=>{let u=i-
m,v=j-m,r=sqrt(u*u+v*v),far=i===size2-1||j===size2-1;if(r>R4+.3)return bare||(i===0||i===size2-1)&&(j===0||j===size2-1)?null:frame2[far?1:0];if(r>R4-.8)return u+v<-R4*.7?c[2]:u+v>R4*
.7?c[0]:c[1];if(r<1.5)return u+v>.5?"#a82c47":"#e2495b";let t=(atan2(v,u)/(2*PI)*3+4.75)%1;return t>.24&&t<.76?blade[t>.56?1:0]:back3}),done(s,[24+pin[0],y+pin[1]])},SLIP={page:"#f\
fffff",shade:"#d3dbe8",ink:"#a9b4c6",wire:"#2f7fd8",lit:"#8cc6ff"},clip=({w,h,c=SLIP,wide:wide3=5,long=8,at:at4=1,curl=2,strap=[],band=["#6cb4f0","#2f6fb0"],pin=[0,0],lines:lines2=!0,
drawn:drawn4})=>{let s=sheet(48,44),x=24-(w>>1),y=16;straps(s,24,y,strap,band),s.fill(x,y,w,h,(i,j)=>i+j>w+h-2-curl?null:i+j>w+h-3-curl||i===w-1?c.shade:lines2&&j>2&&j%2&&i>0&&i<w-
2-(j%4===1?2:0)?c.ink:c.page),drawn4&&drawn4(s,x,y);let a=x+at4,b=y-3,wire=(u,v,k=c.wire)=>s.put(a+u,b+v,k);for(let v=0;v<long;v++)for(let u=0;u<wide3;u++){let side=u===0||u===wide3-
1,end=v===0||v===long-1,inner=u===2&&v>1&&v<long-2||v===2&&u>1&&u<wide3-1;side&&!end||end&&!side?wire(u,v,u===0||v===0?c.lit:c.wire):inner&&wide3>4?wire(u,v):!side&&v<3&&wire(u,v,c.
shade)}return done(s,[24+pin[0],y+pin[1]])},V=(w,up,n,low=0)=>[[[-w-1,-up],[-n-1,low]],[[w,-up],[n,low]]],own=(l,pin,more)=>({w:l[0].length,h:l.length,px:l.flatMap(r=>[...r].map(k=>({
m:REDS.mid,l:REDS.light,d:REDS.dark,b:REDS.band})[k]||null)),pin,...more}),PIECES={"hwmon:propeller":{rollo:()=>propeller({w:13,h:6,blade:6,panels:["#ff8a3d","#fff3d6"],blades:["#4\
fd0e8","#e2495b"]}),cobble:()=>propeller({w:25,h:10,blade:9,band:"#1f8a40",deep:3}),bruno:()=>propeller({w:18,h:8,blade:8,band:"#1f8a40",peak:4,deep:1}),gus:()=>propeller({w:11,h:5,
blade:6,peak:3,deep:1}),moby:()=>propeller({w:21,h:9,blade:9,panels:["#ffb02e","#fff3d6"],blades:["#e2495b","#35c26a"],band:"#e2495b",deep:3}),brick:()=>propeller({w:27,h:10,blade:11,
panels:["#2f9a9a","#eef3f6"],blades:["#ffd45e","#5b8cff"],band:"#20757a",deep:3}),nimbo:()=>propeller({w:27,h:10,blade:11,panels:["#2fb457","#2fb457","#ffd45e"],blades:["#ffffff","\
#e2495b"],band:"#1f8a40",deep:6}),nook:()=>propeller({w:23,h:9,blade:10,band:"#1f8a40",deep:2})},"comfy-chat:beret":{rollo:()=>own([".......dm...........","....mmmmmmmm........",".\
.mlllmmmmmmmmm.....",".mllmmmmmmmmmmmmm...",".mmmmmmmmmmmmmmmmmd.","..dmmmmmmmmmmmmmmddd","...bbbbbbbbbmmmddddd","...........dddddddd.",".............dddd..."],[9,6],{flat:!0,front:own(
[".........d.........","........mm.........",".....mmmmmmmmmm....","..mmmllmmmmmmmmmm..","mmmllmmmmmmmmmmmmm.","mmmmmmmmmmmmmmmmmd.","mmmmmmmmmmmmmmdddd.",".ddddmmmmmdddddd...","..\
..bbbbbbbbbb....."],[8,6])}),cobble:()=>beret({w:25,h:10,hang:1.5,deep:3}),bruno:()=>beret({w:18,h:8,deep:1}),gus:()=>own(["......dm.....","..mmmmmmmmm..",".mllmmmmmmmm.","mllmmmmm\
mmmmd","mmmmmmmmmmmdd",".bbbbbbbbdddd","..........dd."],[6,2]),moby:()=>beret({w:21,h:9,aside:2,badge:"#ffd45e",deep:3}),brick:()=>beret({w:27,h:10,hang:1.5,c:{light:"#7f9bff",mid:"\
#3f5fd0",dark:"#2a3f96",band:"#1d2c6b"},deep:3}),nimbo:()=>beret({w:27,h:11,hang:1.5,deep:6}),nook:()=>beret({w:23,h:9,deep:2})},"clean-paste:hat":{rollo:()=>paper({w:14,h:8,out:1}),
cobble:()=>paper({w:26,h:13,brim:5,news:"#e2495b",deep:3}),bruno:()=>paper({w:19,h:10,brim:4,news:"#6b7690",deep:1}),gus:()=>paper({w:11,h:7,out:1,deep:1}),moby:()=>paper({w:20,h:8,
out:4,brim:5,boat:"#e2495b",deep:3}),brick:()=>paper({w:28,h:13,brim:5,news:"#6b7690",deep:3}),nimbo:()=>paper({w:27,h:12,brim:5,news:"#e2495b",deep:6}),nook:()=>paper({w:26,h:11,out:1,
brim:4,news:"#6b7690",deep:2})},"comfy-chat:camera":{rollo:()=>camera({w:11,h:7,lens:2,strap:[[[9,-9],[4,-1]]],pin:[1,1]}),cobble:()=>camera({w:15,h:8,strap:V(14,3,7,1),pin:[0,1]}),
bruno:()=>({...camera({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),gus:()=>({...camera({w:13,h:8}),cord:{colours:["#35b5ac","#1f7f7a"]}}),moby:()=>({...camera({w:13,h:8,c:{light:"\
#ffe58a",mid:"#ffc62e",dark:"#c98a12",metal:"#fff1b8",shade:"#e0a52a"},pin:[0,4]}),back:{x:48,y:40,strap:"#ff8a3d"}}),brick:()=>({...camera({w:13,h:9}),cord:{at:[5,4.4],colours:["#\
ffd45e","#d99526"]}}),nimbo:()=>camera({w:15,h:8,strap:V(16,2,7,1),pin:[0,3]}),nook:()=>camera({w:11,h:7,lens:2,pin:[0,-1]})},"hwmon:fan":{rollo:()=>fan({size:9,strap:[[[9,-9],[3,0]]],
pin:[1,1]}),cobble:()=>fan({size:11,strap:V(14,3,5,1),pin:[0,3]}),bruno:()=>({...fan({size:11}),cord:{colours:["#e2495b","#a82c47"]}}),gus:()=>({...fan({size:11,pin:[0,2]}),cord:{colours:[
"#e2495b","#a82c47"]}}),moby:()=>fan({size:15,bare:!0,c:["#a82c47","#e2495b","#ff8f9c"],back:"#1f5f9e",pin:[0,4]}),brick:()=>({...fan({size:11}),cord:{at:[5,3],colours:["#e2495b","\
#a82c47"]}}),nimbo:()=>fan({size:11,strap:V(16,2,5,1),pin:[0,4],c:["#8a3fc4","#c77dff","#f0d6ff"]}),nook:()=>fan({size:11,pin:[-14,7]})},"clean-paste:clip":{rollo:()=>clip({w:8,h:9,
wide:4,long:6,strap:[[[9,-9],[3,0]]],pin:[1,1]}),cobble:()=>clip({w:12,h:9,long:7,strap:V(14,3,5,1),pin:[0,1]}),bruno:()=>({...clip({w:10,h:11}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),
gus:()=>({...clip({w:9,h:9,c:{...SLIP,page:"#ffe98a",shade:"#e0b83e",ink:"#c49a2c"},at:2}),cord:{colours:["#6cb4f0","#2f6fb0"]}}),moby:()=>({...clip({w:11,h:10}),back:{x:50,y:37}}),
brick:()=>({...clip({w:9,h:8,long:6,pin:[1,0]}),cord:{at:[5,3],colours:["#7ddb8f","#2f9a55"]}}),nimbo:()=>clip({w:12,h:10,long:7,strap:V(16,2,5,1),pin:[0,3]}),nook:()=>clip({w:10,h:8,
long:6,pin:[0,-2]})}},INK="#17131f",rows=(l,key)=>{let w=l[0].length,of={k:INK,...key};return{w,h:l.length,px:l.flatMap(r=>[...r].map(c=>of[c]||null))}},RAM={g:"#2fb457",G:"#1f8a40",
d:"#2f3440",D:"#4d5566",y:"#ffd45e"},PAINTS={o:"#d9a05f",O:"#b87b3c",l:"#f0c083",r:"#e2495b",y:"#ffd45e",b:"#4fa8e8",g:"#4fb963",w:"#ffffff"},COOKIE={o:"#e8b566",l:"#ffdf9e",O:"#c0\
8a3e",w:"#ffffff",r:"#e2495b"},SNACKS={"hwmon:ram":[["kkkkkkkkkkk","kgggggggggk","kgddgddgddk","kgddgddgddk","kyykyyyyyyk",".kkkkkkkkk."],["kkkkkkkkkkkkkk","kggggggggggggk","kgDDdg\
DDdgDDdk","kgdddgdddgdddk","kgdddgdddgdddk","kGGGGGGGGGGGGk","kyykyyyyyykyyk",".kkkkkkkkkkkk."],["kkkkkkkkkkkkkkk","kgggggggggggggk","kgggggggggggggk","kgDDdgDDdgDDdgk","kgDddgDddg\
Dddgk","kgdddgdddgdddgk","kgdddgdddgdddgk","kGGGGGGGGGGGGGk","kyykyykyykyykyk","kyykyykyykyykyk",".kkkkkkkkkkkkk."],RAM],"comfy-chat:palette":[["..kkkkkk..",".klooooook","klrroyyoo\
k","korroyyobk","koooooobbk","kokkoggoOk",".kkkoggOk.","...kkkkk.."],["...kkkkkkk...",".kklllllookk.","klloyyoorrook","kloyyyyorrrok","koooyyoooooOk","kobbooooggoOk","kobbbookkggOk",
".koooookkoOk.","..kkOOOOOkk..","....kkkkk...."],["....kkkkkkk....","..kklllllookk..",".kllooyyoooook.","kllooyyyyorrrok","klobboyyoorwrok","kobbbbooooorrOk","kobwbooooooooOk","koo\
bbokkkoggoOk",".koooookkgggOk.",".kkOoooooggOkk.","...kkOOOOOkk...",".....kkkkk....."],PAINTS],"clean-paste:cookie":[["...kkkkk..",".kklloookk","kloooooook","kooookoooO","kooOkkkoO\
k",".kkkwwkkk.","...kwrwk..","....kkkk.."],["....kkkkk....","..kklllookk..",".kllooooooOk.","klloooooooOOk","koooookoooOOk","kooookkkooOOk","kOOOkwwwkOOk.",".kkkkwrrwkk..","....kww\
wwk...",".....kkkk...."],[".....kkkkkk....","...kkllllookk..","..kllloooooOOk.",".klloooooooooOk","klloooookoooOOk","klooooookkooOOk","kooooookkkooOOk","koooOkwwwwkOOk.",".kOOkkwrr\
rwkk..","..kkk.kwwwwwk..","......kwrrwwk..",".......kkkkk..."],COOKIE]},MOUTH={rollo:0,gus:1,cobble:1,bruno:2,moby:2,brick:2,nimbo:2,nook:1},SLOPE={bruno:-.14,rollo:.12},made2=new Map;
function fitted(thing,mascot){let key=`${thing}/${mascot}`;if(!made2.has(key)){let own3=Object.hasOwn(PIECES,thing)&&PIECES[thing][mascot],bite=Object.hasOwn(SNACKS,thing)&&Object.
hasOwn(MOUTH,mascot)&&SNACKS[thing],p=own3?own3():bite?rows(bite[MOUTH[mascot]],bite[3]):null,head=/propeller|beret|hat$/.test(thing);made2.set(key,p&&head&&!p.flat&&SLOPE[mascot]?
{...sloped(p,SLOPE[mascot]),front:p}:p)}return made2.get(key)}var FITTED=[...Object.keys(PIECES),...Object.keys(SNACKS)];var kitchens=new WeakMap;function kitchen(pack){if(kitchens.has(pack))return kitchens.get(pack);let food=Object.create(null),{draw:draw3,thing}=pack,[base,stands2]=pack.tailor?.bite||
[];pack.draw=(n,f,o={})=>{let items=pack.hands?.items;if(n!==base||!stands2||!food[o.item]||!items?.[o.item])return draw3(n,f,o);let mine=items[stands2];items[stands2]=items[o.item];
try{return draw3(n,f,o)}finally{items[stands2]=mine}},pack.thing=(n,o)=>food[n]||thing(n,o);let k={food,base};return kitchens.set(pack,k),k}function serve(pack,x,pic2){let{food,base}=kitchen(
pack),items=!pack.custom&&pack.hands?.items,own3=pack.foods.find(f=>f.eat===base)||pack.foods[0],snack=Object.assign(x,{eat:base||own3.eat,...own3.skip&&{skip:!0}});if(food[x.id]=pic2,
items){let{rect,whole:large}=pack.hands,{w,h,px}=pic2;items[x.id]=(d,a,b)=>{let x0=Math.round(a)-(w>>1),y0=Math.round(b)-h+1,draw3=()=>px.forEach((c,i)=>c&&rect(d,x0+i%w,y0+Math.floor(
i/w),1,1,c));large?large(a,b,draw3):draw3()}}return pack.tailor.food?.(x.id,pic2),pack.foods.push(snack),()=>{drop(pack.foods,snack),pack.tailor.food?.(x.id,null)}}var INK2={k:"#2b2433",r:"#e2495b",R:"#a82c47",p:"#ff8fa8",y:"#ffd45e",Y:"#d99526",w:"#ffffff",c:"#f1e3c4",g:"#6fbf5a",G:"#3f8449",b:"#6cc4ec",B:"#3f86c0",o:"#c98647",O:"#8a5428"},picture=(...rows2)=>{
let w=Math.max(...rows2.map(r=>r.length));return{w,h:rows2.length,px:rows2.flatMap(r=>[...r.padEnd(w,".")].map(c=>INK2[c]||null))}},PICS={gift:picture("..kk.kk..",".kyykyyk.","..ky\
yyk..","kkkkkkkkk","krrryrrrk","kkkkykkkk","krrryrrrk","krrryrrRk","krrryrRRk","kkkkkkkkk"),flower:picture("..kkk..",".kpppk.","kppyppk","kpyyypk","kppyppk",".kpppk.","..kgk..",".k\
kgkk.","kGkgkGk",".kkgkk.","..kgk.."),egg:picture("...kkk...","..kwwck..",".kwwwcck.",".kwbwcck.","kwwwwbcck","kwwwwwcck","kwbwwwcck","kcwwwbcck",".kccccck.","..kkkkk.."),cookie:picture(
"..kkkkk..",".kooooOk.","kookooook","koooookOk","kokooooOk","kooookoOk","koookooOk",".koooOOk.","..kkkkk.."),apple:picture("....kk...","...kGk...",".kkkOkkk.","krrrOrrRk","krwrrrrR\
k","krwrrrrRk","krrrrrrRk","krrrrrRRk",".krrrRRk.","..kkkkk.."),heart:picture(".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrRk","krrrrrrRk",".krrrrRk.","..krrRk..","...kRk...","....k\
...."),star:picture("....k....","...kyk...","...kyk...","kkkyyykkk","kyyyyyyYk",".kyyyyYk.","..kyyYk..",".kyyYyYk.",".kyYkkYk.",".kkk..kk."),note:picture("...kkkkk","...kbbbk","...\
kbkbk","...kbkbk","...kbkbk",".kkkbkbk","kbbbkbbk","kbbBkbBk",".kkk.kk."),drop:picture("...k...","..kbk..","..kbk..",".kbbbk.",".kwbbk.","kbwbbBk","kbbbbBk",".kbbBk.","..kkk.."),snowball:picture(
".kkkk.","kwwwbk","kwwwbk","kwwbbk","kbbbbk",".kkkk.")},pair=(at4,a,b=a)=>({at:at4,shots:[picture(...a),picture(...b)]}),PLAYED={accordion:pair("hand",[".kkkkkkkkkkkkkk..",".kwRkbB\
bBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kkkkkkkkkkkkkk.."],["kkkkkkkkkkkkkkkk.","kwRkb\
BbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kkkkkkkkkkkkkkkk."]),guitar:pair("hand",["...\
............kk","..............kOk","....kkk......kOk.","..kkoookk...kOk..",".koooooookkkOk...",".koookkooOOOk....","koookwwkOOkk.....","kooowOOwook......","koookwwkook......","koo\
oOkkoook......",".kooooooOk.......","..kkooOkk........","....kkk.........."]),trumpet:pair("mouth",["....k...k....kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkk\
kkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"],["......k......kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kY\
YYYYYk.kYk","....kkkkkk...kk"]),tuba:pair("mouth",[".....kkkkkkk....","....kyyyyyyyk...",".....kYyyyYk....","......kYyYk.....","kk....kyYYk.....","kykkkkkyYYkkk...",".kyyyyyyYYyyyk\
..","..kkkykkkkkkyyk.","....kyk.k.k.kyk.","....kyk.k.k.kyk.","....kyykkkkkyYk.",".....kyyyyyyYk..","......kkkkkkk..."]),microphone:pair("mouth",["..kkkk.",".kwbbbk",".kbBbBk",".kBb\
BBk",".kkkkk.","kRRk...","kRk....","kk....."]),drums:pair("floor",[".kkkkkk..................","kyyyyyYk.................",".kkkkkk......kk..........","...k........kok..........","\
...k.......kok...........","...k......kok....kk......","...k..kkkkkkkkkkkok......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrww\
wwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."],[".kkkkkk..................","kyyyyyYk.........kk...\
...",".kkkkkk.........kok......","...k...........kok.......","...k..........kok........","...k..kk......kk.........","...k..kokkkkkkkkkk.......","...k.kwwwwwwwwwwwwwk.....","...k.k\
rkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk\
......."]),keys:pair("floor",["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kwkwwkwkwkwwkwkwwkwwk","kwwwwwwwwwwwwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk\
...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk..\
...."],["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kbkwwkwkwkwbkwkwwkwwk","kbbwwwwwwwwbwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk...........kk...","...\
.kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"]),marimba:pair("\
floor",["....rr................","....rrk...............",".....kok......rr......","......kok....krr......",".......kk...kok.......","kkkkkkkkkkkkkkkkkkkkkk","koOkoOkoOkoOkoOkoOkoO\
k","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk..............kk..",".\
kk...............kk.."],["..............rr......",".............krr......","......rr....kok.......","......rrk..kok........",".......kok.kk.........","kkkkkkkkkkkkkkkkkkkkkk","koOk\
oOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk.....\
.........kk..",".kk...............kk.."])},larger=(p,k)=>k<2?p:{w:p.w*k,h:p.h*k,px:Array.from({length:p.w*p.h*k*k},(_,i)=>p.px[Math.floor(i/(p.w*k)/k)*p.w+Math.floor(i%(p.w*k)/k)])},
MARKS={thinking:[picture(".....",".....","w...."),picture(".....",".....","w.w.."),picture(".....",".....","w.w.w"),picture(".....",".w...","w.w.w")],writing:[picture("...rr","..yy\
r",".yyy.","cyy..","kc..."),picture("....rr","...yyr","..yyy.",".cyy..","wkc...")],tool:[picture(".b.b.","bBBBb",".BwB.","bBBBb",".b.b."),picture("b.b.b",".BBB.","bBwBb",".BBB.","b\
.b.b")],asleep:[picture("ww.",".w.","ww."),picture("....ww",".....w","....ww","ww....",".w....","ww....")],waiting:[picture("yy","yy","yy","..","yy"),picture("ww","ww","ww","..","w\
w")],failed:[picture(".b.","bbb","bwb",".b."),picture("...",".b.","bbb","bwb",".b.")],hungry:[PICS.cookie],singing:[PICS.note,picture("...kk....","...kyk...","...kykk..","...kyYk..",
".kkkk....","kyyyk....","kyyYk....",".kkk.....")],tap:[picture("r.r","rrr",".r."),picture("r.r","rrr","rrr",".r.")],done:[picture("..y..","..y..","yywyy","..y..","..y.."),picture("\
.....","..y..",".ywy.","..y..",".....")]},mirrored=p=>({...p,px:p.px.map((_,i)=>p.px[i-i%p.w+p.w-1-i%p.w])});function sewn(pic2,pin,flip){let p=flip?mirrored(pic2):pic2,pal={},names=new Map,rows2=[];for(let y=0;y<p.h;y++)rows2.push(p.px.slice(y*p.w,(y+1)*p.w).map(c=>{if(!c)return".";if(!names.
has(c)){let k=String.fromCharCode(57344+names.size);names.set(c,k),pal[k]=c.slice(0,7)}return names.get(c)}).join(""));let x=Math.round(pin[0]);return{...p,rows:rows2,pal,x:flip?p.
w-1-x:x,y:Math.round(pin[1])}}var TREASURES=[{at:3,id:"clean-paste:cookie",name:"Fortune cookie",kind:"foods",rarity:"rare"},{at:8,id:"clean-paste:hat",name:"Paper hat",on:"head",rarity:"rare"},{at:15,id:"comfy\
-chat:palette",name:"Palette cookie",kind:"foods",rarity:"rare"},{at:22,id:"clean-paste:clip",name:"Paper clip",on:"neck",rarity:"rare"},{at:30,id:"comfy-chat:beret",name:"Beret",on:"\
head",rarity:"epic"},{at:38,id:"hwmon:ram",name:"Memory stick",kind:"foods",rarity:"epic"},{at:47,id:"comfy-chat:camera",name:"Camera",on:"neck",rarity:"epic"},{at:58,id:"hwmon:fan",
name:"Little fan",on:"neck",rarity:"epic"},{at:70,id:"hwmon:propeller",name:"Propeller cap",on:"head",rarity:"legendary"}].map(x=>({kind:"wear",...x,reward:`snail-${x.id.replace(":",
"-")}`})),given=new WeakMap,things=new WeakMap;function treasures(pack){if(pack.custom||!pack.tailor)return;given.has(pack)||(given.set(pack,new Map),things.set(pack,{}));let mine=given.
get(pack),all2=things.get(pack);for(let{id:id3,name:name2,kind:kind2,on:on2,rarity,reward}of TREASURES){let pic2=fitted(id3,pack.id);if(!pic2||pack[kind2].some(x=>x.id===id3))continue;
let thing=all2[id3]||={id:id3,name:name2,rarity,reward,auto:!1};if(kind2==="foods"){mine.set(id3,serve(pack,thing,pic2));continue}let cut4=sewn(pic2,pic2.pin),slots=pack.slots||={},
l=slots[on2]||=[];pic2.front&&(cut4.front=sewn(pic2.front,pic2.front.pin)),pack.tailor[on2](id3,cut4),l.push(id3),pack.wear.push(thing),mine.set(id3,()=>{drop(pack.wear,thing),drop(
l,id3),pack.tailor[on2](id3,null)})}}function letGo(pack,plugin){let mine=given.get(pack);if(mine){for(let[id3,off2]of[...mine])id3.startsWith(plugin)&&(off2(),mine.delete(id3));album.
clear()}}function due(packs3,save,n){for(let x of TREASURES){if(x.at>n)return null;if(save.awards.includes(x.reward))continue;let l=packs3.filter(p=>p[x.kind].some(y=>y.id===x.id&&
y.reward));if(l.length)return{award:x.reward,all:l.map(pack=>({pack,kind:x.kind,thing:pack[x.kind].find(y=>y.id===x.id)}))}}return null}function nextAt(packs3,save){let x=TREASURES.
find(y=>!save.awards.includes(y.reward)&&packs3.some(p=>p[y.kind].some(z=>z.id===y.id&&z.reward)));return x?Math.max(x.at,save.snail.all+1):0}var MINUTE=60,PARCELS={each:[15*MINUTE,90*MINUTE],runsOn:30,working:5*MINUTE,alone:5*MINUTE,snacks:[1,3],odds:{coin:15,coins:2.5,common:6,uncommon:3.6,rare:2,epic:.9,legendary:.5},
coins:3,sure:15,topUp:.25},TIERS=["common","uncommon","rare","epic","legendary"];function finds(packs3,save,settings,emojis=!1){let out=Object.fromEntries(TIERS.map(r=>[r,[]]));for(let pack of packs3){
if(emojis)for(let thing of emojisOf(pack.id))thing.price&&!hasEmoji(thing,save.pets[pack.id],settings)&&out[thing.rarity].push({pack,kind:"emojis",thing});for(let kind2 of KINDS)for(let thing of pack[kind2])
priceOf(thing)&&!thing.season&&!thing.from&&!bought(kind2,thing,save.pets[pack.id],settings)&&out[rarityOf(thing)].push({pack,kind:kind2,thing})}return out}function pick(packs3,save,settings,rnd10=Math.
random,emojis=!1){let[a,b]=PARCELS.snacks,out={snacks:a+Math.floor(rnd10()*(b-a+1)),coins:0,find:null},special=due(packs3,save,save.snail.all+1);if(special)return{...out,award:special.
award,find:special.all[Math.floor(rnd10()*special.all.length)]};if(settings.unlocked)return out;let all2=finds(packs3,save,settings,emojis),{odds}=PARCELS,draw3=(names,r)=>names.find(
k=>(r-=odds[k])<0),due2=save.snail.dry+1>=PARCELS.sure,left2=TIERS.filter(k=>all2[k].length),what2=due2&&left2.length?draw3(left2,rnd10()*left2.reduce((n,k)=>n+odds[k],0))||left2[0]:
draw3(Object.keys(odds),rnd10()*100);return what2==="coin"||what2&&!all2[what2]?.length&&what2!=="coins"?out.coins=1:what2==="coins"?out.coins=PARCELS.coins:what2&&(out.find=all2[what2][Math.
floor(rnd10()*all2[what2].length)]),out}var count2=v=>Number.isFinite(v)&&v>0?Math.min(1e7,Math.floor(v)):0,isDay=d=>/^\d{4}-\d\d-\d\d$/.test(d);function cleanSnail(raw){let s=raw&&
typeof raw=="object"?raw:{};return{sec:count2(s.sec),day:isDay(s.day)?s.day:"",n:count2(s.n),all:count2(s.all),dry:count2(s.dry),since:isDay(s.since)?s.since:"",topped:s.topped===!0}}
function mergeSnail(a,b){return{...a.all!==b.all?a.all>b.all?a:b:a.day!==b.day?a.day>b.day?a:b:a.sec>=b.sec?a:b,topped:a.topped||b.topped}}function wayTo(s,today){let n=s.day===today?
s.n:0,need=PARCELS.each[n];return s.since?{k:1,ready:!0,left:0}:need===void 0?null:{k:Math.min(1,s.sec/need),ready:s.sec>=need,left:Math.max(0,need-s.sec)}}function gather(s,sec,today){
return!wayTo(s,today)||s.since||(s.sec+=sec,!wayTo(s,today).ready)?!1:(s.since=today,!0)}function used(s,today,found){let day2=s.since||today,n=s.day===day2?s.n:0;return Object.assign(
s,{sec:0,since:"",day:s.day>day2?s.day:day2,all:s.all+1,dry:found===null?s.dry:found?0:s.dry+1}),s.day===day2&&(s.n=n+1),!n}var owned=(save,{pack,kind:kind2,thing})=>{save.pets[pack.
id].bought[keyOf(kind2,thing.id)]=0};function topUp(save,coins){if(save.snail.topped)return 0;let more=Math.ceil(coins*PARCELS.topUp);return save.snail.topped=!0,save.purse.made+=more,
more}var MAX_THINGS=8,MAX_HELPERS=8,MAX_VOLUME=10,MAX_LEVEL=20,MAX_SNACKS=99,DEFAULTS={on:!0,pets:[],muted:[],places:[],size:"medium",wander:"some",side:"auto",things:3,tidy:5,helpers:4,
surprises:"sometimes",sleep:5,quiet:"off",panel:"side",quietTyping:!0,company:!0,snail:!0,quietFrom:"",quietTo:"",bubbles:!0,eyes:!0,through:!1,shake:!1,snacks:!0,hunger:!0,unlocked:!1,
season:!0,sound:!1,volume:5,ears:"single",updates:!0,post:null,without:[],rival:""},isForeign=x=>typeof x=="string"&&/^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(x),CHOICES={
size:["small","compact","medium","large","huge"],wander:["none","little","some","lots"],side:["auto","left","middle","right"],tidy:[1,5,15,0],surprises:["never","rarely","sometimes",
"often"],sleep:[1,5,15,0],quiet:["off","calm","peek","hidden"],panel:["side","window"],ears:["stereo","single"]},SWITCHES=["on","bubbles","quietTyping","snail","company","eyes","th\
rough","shake","snacks","hunger","season","unlocked","sound","updates"],clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),towards=(x,from,was,near3=0)=>Math.abs(x-from)>near3?Math.sign(x-from):
was;function luckOf(seed,word3){let n=(seed^2654435769)>>>0;for(let c of`${word3}`)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^
n>>>13,3266489909),((n^n>>>16)>>>0)/2**32}var one=list3=>list3[Math.floor(Math.random()*list3.length)],isTime2=t=>typeof t=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t),text=(v,n)=>typeof v==
"string"?v.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,n):"",isAward=x=>typeof x=="string"&&/^[a-z][\w-]{0,40}$/i.test(x),isId=x=>/^[a-z][\w-]{0,40}$/i.test(x),count3=v=>Number.
isFinite(v)?clamp(Math.floor(v),0,1e7):0,only=(list3,known6)=>known6.filter(x=>Array.isArray(list3)&&list3.includes(x));function cleanSettings(raw,{ids:ids2,places:places2,defaults={},
fresh=[]}){let s=raw&&typeof raw=="object"?raw:{},out={...DEFAULTS,pets:ids2.slice(0,1),places:places2.slice(0,1),...defaults};for(let k in CHOICES)CHOICES[k].includes(s[k])&&(out[k]=
s[k]);s.ears==="stereo"&&s.ownEars!==!0?out.ears=defaults.ears||DEFAULTS.ears:s.ears==="stereo"&&(out.ownEars=!0);for(let k of SWITCHES)typeof s[k]=="boolean"&&(out[k]=s[k]);Number.
isFinite(s.things)&&(out.things=clamp(Math.round(s.things),0,MAX_THINGS)),Number.isFinite(s.helpers)&&(out.helpers=clamp(Math.round(s.helpers),0,MAX_HELPERS)),Number.isFinite(s.volume)&&
(out.volume=clamp(Math.round(s.volume),0,MAX_VOLUME)),typeof s.rival=="string"&&/^[a-z]{0,20}$/.test(s.rival)&&(out.rival=s.rival);for(let k of["quietFrom","quietTo"])isTime2(s[k])&&
(out[k]=s[k]);s.post&&typeof s.post=="object"&&/^[\w.+-]{1,40}$/.test(s.post.v)&&(out.post={v:s.post.v,at:s.post.at>0&&Number.isFinite(s.post.at)?s.post.at:0,done:s.post.done===!0,
hid:s.post.hid===!0}),Array.isArray(s.pets)&&(out.pets=[...only(s.pets,ids2),...[...new Set(s.pets)].filter(x=>typeof x=="string"&&isId(x)&&!ids2.includes(x)).slice(0,40)]),Array.isArray(
s.muted)&&(out.muted=[...new Set(s.muted)].filter(k=>typeof k=="string"&&/^[\w-]{1,40}:[\w-]{1,40}$/.test(k)).slice(0,2e3)),Array.isArray(s.without)&&(out.without=[...new Set(s.without)].
filter(x=>typeof x=="string"&&isId(x)).slice(0,40));let absent=l=>Array.isArray(l)?[...new Set(l)].filter(x=>isForeign(x)&&!places2.includes(x)).slice(0,60):[],saved=only(s.places,
places2),later2=places2.filter(p=>(Array.isArray(s.knows)?!s.knows.includes(p):fresh.includes(p))&&defaults.places?.includes(p));return saved.length&&(out.places=only([...saved,...later2],
places2)),out.places=[...only(out.places,places2),...absent(s.places)],out.knows=[...places2,...absent(s.knows)],out}function along(x,was,is2,half=0){let a=was.x0+half,b=was.x1-half,
a2=is2.x0+half,b2=is2.x1-half;return x<=a||b<=a?x+is2.x0-was.x0:x>=b?x+is2.x1-was.x1:b2>a2?a2+(x-a)/(b-a)*(b2-a2):(a2+b2)/2}function carriedAlong(x,was,is2,half=0){let off2=p=>Math.
max(p.x0-x,x-p.x1,0),from=was.parts.reduce((p,q)=>off2(q)<off2(p)?q:p),to=is2.parts.find(p=>p.key===from.key);if(to)return along(x,from,to,half);let[a,b]=[is2.x0+half,is2.x1-half];
return b>a?Math.min(b,Math.max(a,x)):(a+b)/2}var TOOLS=4,XP={done:6,tool:1,helper:2,fed:3,play:2,secret:5,thing:2,badge:8},levelXp=level=>15*(level-1)**2,levelOf=xp=>Math.min(MAX_LEVEL,
1+Math.floor(Math.sqrt(Math.max(0,xp)/15))),progress=xp=>{let l=levelOf(xp);return l>=MAX_LEVEL?1:(xp-levelXp(l))/(levelXp(l+1)-levelXp(l))},ROOMS=[3,7,12,18],STEP=7,roomAt=n=>ROOMS[n-
1]??ROOMS[ROOMS.length-1]+STEP*(n-ROOMS.length),levelsOf=save=>save.met.reduce((n,id3)=>n+levelOf(save.pets[id3].xp),0);function roomFor(save){let sum2=levelsOf(save),n=1;for(;sum2>=
roomAt(n);)n++;return n}var allowed=(thing,level)=>(thing.level||1)<=level,RARITY={common:{price:1,colour:"#667085",ink:"#ffffff",from:2},uncommon:{price:2,colour:"#2e7d4f",ink:"#f\
fffff",from:4},rare:{price:3,colour:"#2b6cb0",ink:"#ffffff",from:6},epic:{price:5,dear:6,colour:"#7c3fc4",ink:"#ffffff",from:8},legendary:{price:8,dear:10,colour:"#f2b632",ink:"#2a\
1c04",from:9}},TIERS2=Object.keys(RARITY),DEAREST=Math.max(...Object.values(RARITY).map(r=>r.dear||r.price)),MASCOT_PRICE=5,LUCKY=1,KINDS=["wear","colours","foods"],levelCoins=level=>level-
1+2*Math.floor(level/5),rarityOf=thing=>Object.hasOwn(RARITY,thing.rarity||"")?thing.rarity:"common",priceOf=(thing,dear=!1)=>{let r=RARITY[rarityOf(thing)];return thing.rarity&&!thing.
reward?dear&&r.dear||r.price:0},byRarity=list3=>[...list3].sort((a,b)=>!!a.rarity-!!b.rarity||TIERS2.indexOf(rarityOf(a))-TIERS2.indexOf(rarityOf(b))),keyOf=(kind2,id3)=>`${kind2}:${id3}`,
bought=(kind2,thing,own3,settings)=>keyOf(kind2,thing.id)in own3.bought||!thing.reward&&(settings.unlocked||!priceOf(thing)),onShow=(kind2,thing,own3)=>!thing.reward||keyOf(kind2,thing.
id)in own3.bought,sealed=(kind2,thing,own3)=>thing.reward==="tip"&&!onShow(kind2,thing,own3);function rewards(pack,own3,awards){let l=KINDS.flatMap(k=>pack[k].filter(x=>awards.includes(
x.reward)&&!(keyOf(k,x.id)in own3.bought)).map(x=>[k,x]));for(let[k,x]of l)own3.bought[keyOf(k,x.id)]=0;return l.map(x=>x[1])}var sum=l=>Object.values(l).reduce((a,b)=>a+b,0),purse=save=>[
...Object.values(save.pets),...Object.values(save.away)].reduce((n,p)=>n+levelCoins(levelOf(p.xp))-sum(p.bought||{}),save.purse.found+save.purse.made-sum(save.purse.rooms)-sum(save.
purse.trips)),coinsOf=save=>Math.max(0,purse(save)),isChristmas=d=>d.getMonth()===11||d.getMonth()===0&&d.getDate()<=6,minutes=t=>+t.slice(0,2)*60+ +t.slice(3);function inQuietHours(s,d){
if(!s.quietFrom||!s.quietTo||s.quietFrom===s.quietTo)return!1;let n=d.getHours()*60+d.getMinutes(),a=minutes(s.quietFrom),b=minutes(s.quietTo);return a<b?n>=a&&n<b:n>=a||n<b}var quietMode=(s,d=new Date)=>s.
quiet!=="off"?s.quiet:inQuietHours(s,d)?"peek":"off",isWinter=d=>[11,0,1].includes(d.getMonth()),seasonOf=d=>isWinter(d)?"winter":["spring","summer","autumn"][Math.floor((d.getMonth()-
2)/3)];function easter(year){let a=year%19,b=Math.floor(year/100),c=year%100,h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*Math.floor(c/
4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(year,Math.floor(n/31)-1,n%31+1)}var day=d=>(d.getMonth()+1)*100+d.getDate(),sinceEaster=d=>Math.round((new Date(
d.getFullYear(),d.getMonth(),d.getDate())-easter(d.getFullYear()))/864e5),SEASONS={newyear:{on:!0,is:d=>day(d)>=1231||day(d)<=102,big:()=>!0},valentine:{on:!0,is:d=>day(d)>=207&&day(
d)<=215,big:d=>day(d)===214},easter:{on:!0,is:d=>{let n=sinceEaster(d);return n>=-14&&n<=1},big:d=>sinceEaster(d)>=0},halloween:{on:!0,is:d=>day(d)>=1015&&day(d)<=1031,big:d=>day(d)>=
1030},christmas:{on:!0,is:isChristmas,big:d=>day(d)>=1224&&day(d)<=1226},winter:{on:!0,is:isWinter},spring:{is:d=>[2,3,4].includes(d.getMonth())},summer:{is:d=>[5,6,7].includes(d.getMonth())},
autumn:{is:d=>[8,9,10].includes(d.getMonth())}},isNow=(x,now2=new Date)=>!!SEASONS[x.season]?.is(now2);function gifts(pack,own3,now2=new Date){let l=KINDS.flatMap(k=>pack[k].filter(
x=>priceOf(x)&&isNow(x,now2)&&!(keyOf(k,x.id)in own3.bought)).map(x=>[k,x]));for(let[k,x]of l)own3.bought[keyOf(k,x.id)]=0;return l.map(x=>x[1])}function festive(pack,settings,now2=new Date){
let other2;for(let s of settings.season?Object.keys(SEASONS):[]){let{on:on2,is:is2,big}=SEASONS[s];if(!on2||!is2(now2))continue;let all2=pack.wear.filter(x=>x.season===s&&x.auto!==
!1),l=all2.filter(x=>!!pack.slots?.full?.includes(x.id)==!!big?.(now2));if(l.length)return l[now2.getDate()%l.length];big&&(other2||=all2[now2.getDate()%all2.length])}return other2}
var SLOTS=["neck","head","hand"],pieces=wear=>String(wear||"").split("+"),has=(wear,list3)=>list3.includes(wear)||pieces(wear).some(x=>list3.includes(x)),slotOf=(pack,id3)=>SLOTS.findIndex(
k=>pack.slots?.[k]?.includes(id3));function fits(pack,wear){let l=pieces(wear);if(!l.every(x=>pack.wear.some(w=>w.id===x)))return!1;if(l.length===1)return!0;let at4=l.map(x=>slotOf(
pack,x));return!l.includes(pack.wear[0].id)&&at4.every((n,i)=>n>=0&&(!i||n>at4[i-1]))}var fitsLater=(pack,wear)=>{let l=pieces(wear),here=l.filter(x=>!isForeign(x)||pack.wear.some(
w=>w.id===x));return l.length<=SLOTS.length&&(!here.length||fits(pack,here.join("+")))};function putOn(pack,now2,id3){let bare=pack.wear[0].id,slot=slotOf(pack,id3);if(slot<0)return id3;
let on2=SLOTS.map((_,n)=>pieces(now2).find(x=>x!==bare&&slotOf(pack,x)===n));return on2[slot]=id3===bare||on2[slot]===id3?void 0:id3,on2.filter(Boolean).join("+")||bare}function isOn(pack,now2,id3){
let l=pieces(now2),slot=slotOf(pack,id3);return l.includes(id3)?!0:id3===pack.wear[0].id&&slot>=0&&l.every(x=>slotOf(pack,x)>=0&&slotOf(pack,x)!==slot)}var BARE_DAYS=45;function wearing(pack,own3,settings,now2=new Date){
let auto2=festive(pack,settings,now2),open2=id3=>{let x=pack.wear.find(w=>w.id===id3);return!!x&&(x===auto2||bought("wear",x,own3,settings))},here=own3.wear&&pieces(own3.wear).filter(
x=>!isForeign(x)||pack.wear.some(w=>w.id===x));return here&&!here.length?pack.wear[0].id:here&&fits(pack,here.join("+"))&&here.every(open2)?here.join("+"):((own3.bare?(now2-new Date(
`${own3.bare}T00:00`))/864e5:BARE_DAYS)<BARE_DAYS?pack.wear[0]:auto2||pack.wear[0]).id}var coloured=(pack,own3,settings)=>pack.colours.find(x=>x.id===own3.colour&&bought("colours",
x,own3,settings))?.id||pack.colours[0]?.id||"",dayOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;function greet(own3,now2=new Date){
let today=dayOf(now2),y=new Date(now2);return y.setDate(y.getDate()-1),own3.day===today?!1:(own3.days=own3.day===dayOf(y)?own3.days+1:1,own3.day=today,!0)}var HUNGRY=90,hungry=(own3,settings)=>settings.
hunger&&own3.empty>=HUNGRY,counters=raw=>Object.fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k,v])=>/^[a-z][\w:-]{0,40}$/.test(k)&&count3(v)>0).slice(0,200).
map(([k,v])=>[k,count3(v)])),BOND=12,FRIENDS=5,RIVALS=-5,pair2=(a,b)=>[a,b].sort().join("|");function visiting(pack,{name:name2,xp,wear,colour:colour3,place:place2,at:at4}={}){let own3=cleanSave(
{pets:{[pack.id]:{name:name2,xp,wear,colour:colour3,place:place2,at:at4}}},[pack]).pets[pack.id];for(let[kind2,l]of[["wear",pieces(own3.wear)],["colours",[own3.colour]]])for(let id3 of l)
pack[kind2].some(x=>x.id===id3)&&(own3.bought[keyOf(kind2,id3)]=0);return own3}var BORN={"brick|nimbo":-6,"brick|nook":4,"nimbo|nook":2},bondOf=(save,k)=>save.bonds[k]??BORN[k]??0,
bonds=raw=>{let out={};for(let[k,n]of Object.entries(raw&&typeof raw=="object"?raw:{}).slice(0,1e3)){let[a,b]=k.split("|");b&&isId(a)&&isId(b)&&a!==b&&pair2(a,b)===k&&Number.isFinite(
n)&&n&&(out[k]=clamp(Math.round(n),-BOND,BOND))}return out},paid=(raw,ok)=>Object.fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k])=>ok(k)).map(([k,v])=>[k,
Math.min(DEAREST,count3(v))])),isDay2=d=>/^\d{4}-\d\d-\d\d$/.test(d),cleanPurse=raw=>{let p=raw&&typeof raw=="object"?raw:{};return{found:count3(p.found),made:count3(p.made),rooms:paid(
p.rooms,isId),trips:paid(p.trips,isId),day:isDay2(p.day)?p.day:"",lucky:count3(p.lucky)}};function cleanSave(raw,packs3){let s=raw&&typeof raw=="object"?raw:{},out={v:1,met:[],anew:count3(
s.anew),pets:{},away:{},purse:cleanPurse(s.purse),bonds:bonds(s.bonds)};s.pace&&(out.pace=cleanPace(s.pace)),s.snail&&(out.snail=cleanSnail(s.snail)),out.awards=Array.isArray(s.awards)?
[...new Set(s.awards.filter(isAward))].slice(0,40):[];for(let p of packs3){let q=s.pets?.[p.id]||s.away?.[p.id]||{};out.pets[p.id]={name:text(q.name,24),xp:count3(q.xp),wear:q.wear&&
fitsLater(p,q.wear)?q.wear:"",colour:p.colours.some(c=>c.id===q.colour)||isForeign(q.colour)?q.colour:"",back:typeof q.back=="string"&&isId(q.back)?q.back:"",snacks:{...Object.fromEntries(
Object.entries(q.snacks||{}).filter(([k,v])=>isForeign(k)&&count3(v)>0).slice(0,100).map(([k,v])=>[k,Math.min(MAX_SNACKS,count3(v))])),...Object.fromEntries(p.foods.map((f,i)=>[f.id,
q.snacks?Math.min(MAX_SNACKS,count3(q.snacks[f.id])):i===0?3:0]))},empty:Math.min(HUNGRY,count3(q.empty)),place:text(q.place,24),at:Number.isFinite(q.at)?clamp(q.at,0,1):null,secrets:only(
q.secrets,p.secrets.map(x=>x.id)),badges:only(q.badges,p.achievements.map(x=>x.id)),n:counters(q.n),again:count3(q.again),bare:isDay2(q.bare)?q.bare:"",day:isDay2(q.day)?q.day:"",days:count3(
q.days)},out.pets[p.id].medals=cleanMedals(q.medals,p,out.pets[p.id]);let own3=out.pets[p.id],all2=Object.fromEntries(KINDS.flatMap(k=>p[k].map(x=>[keyOf(k,x.id),x])));own3.bought=
q.bought?paid(q.bought,k=>k in all2||isEmojiKey(k)||isForeign(k.slice(k.indexOf(":")+1))):Object.fromEntries(Object.entries(all2).filter(([,x])=>priceOf(x)&&levelOf(own3.xp)>=(x.level||
RARITY[rarityOf(x)].from)).map(([k])=>[k,0])),rewards(p,own3,out.awards)}for(let[id3,q]of Object.entries({...s.away,...s.pets}).slice(0,60))!out.pets[id3]&&isId(id3)&&q&&typeof q==
"object"&&(out.away[id3]={...q,xp:count3(q.xp),bought:q.bought&&paid(q.bought,()=>!0),here:q.here??!!s.met?.includes?.(id3)});let ids2=packs3.filter(p=>!p.custom).map(p=>p.id);return out.
met=Array.isArray(s.met)?[...new Set([...s.met,...ids2.filter(id3=>s.away?.[id3]?.here)])].filter(x=>ids2.includes(x)):ids2.some(id3=>out.pets[id3].xp>0)?ids2:[],out}function mergeSaves(a,b,packs3){
let out=cleanSave(a,packs3),other2=cleanSave(b,packs3);out.met=out.anew===other2.anew?[...new Set([...out.met,...other2.met])]:out.anew>other2.anew?out.met:other2.met;let known6=s=>Object.
values(s.pets).reduce((n,p)=>n+p.xp,0),again=(s,k)=>k.split("|").reduce((n,id3)=>n+(s.pets[id3]?.again||s.away[id3]?.again||0),s.anew*1e6),ahead=known6(other2)>known6(out),[mine,theirs]=[
out.bonds,other2.bonds];out.bonds={};for(let k of new Set([...Object.keys(mine),...Object.keys(theirs)])){let later2=again(other2,k)-again(out,k),n=later2>0?theirs[k]:later2<0?mine[k]:
ahead?theirs[k]??mine[k]:mine[k]??theirs[k];n&&(out.bonds[k]=n)}if(other2.anew>out.anew)out.away=other2.away;else if(other2.anew===out.anew)for(let[id3,q]of Object.entries(other2.away))
out.away[id3]?.xp>=q.xp||(out.away[id3]=q);let[c,d]=[out.purse,other2.purse];if(other2.anew>out.anew)out.purse=d;else if(other2.anew===out.anew){let late3=c.day>=d.day?c:d;out.purse=
{found:Math.max(c.found,d.found),made:Math.max(c.made,d.made),rooms:{...d.rooms,...c.rooms},trips:{...d.trips,...c.trips},day:late3.day,lucky:c.day===d.day?Math.max(c.lucky,d.lucky):
late3.lucky}}other2.snail&&(!out.snail||other2.anew>out.anew)?out.snail={...other2.snail,topped:other2.snail.topped||!!out.snail?.topped}:other2.snail&&other2.anew===out.anew&&(out.
snail=mergeSnail(out.snail,other2.snail)),out.pace&&other2.pace?out.pace=mergePace(out.pace,other2.pace):other2.pace&&(out.pace=other2.pace),out.anew=Math.max(out.anew,other2.anew);
for(let p of packs3){let x=out.pets[p.id],y=other2.pets[p.id],z=out.pets[p.id]=y.xp>x.xp?y:x;if(x.again!==y.again){out.pets[p.id]=x.again>y.again?x:y;continue}z.n=Object.fromEntries(
[...new Set([...Object.keys(x.n),...Object.keys(y.n)])].map(k=>[k,Math.max(x.n[k]||0,y.n[k]||0)]));for(let k of["secrets","badges"])z[k]=p[k==="badges"?"achievements":k].map(s=>s.id).
filter(s=>x[k].includes(s)||y[k].includes(s));z.medals=mergeMedals(x.medals,y.medals),z.bought={...y.bought,...x.bought};let late3=x.day>y.day?x:x.day<y.day?y:x.days>y.days?x:y;[z.
day,z.days]=[late3.day,late3.days]}out.awards=[...new Set([...out.awards,...other2.awards])];for(let p of packs3)rewards(p,out.pets[p.id],out.awards);return out}var called=(text4,was,name2)=>!text4||
!was||name2===was||name2.includes(was)&&text4.includes(name2)?text4:text4.replaceAll(was,()=>name2).replaceAll(was.toUpperCase(),()=>name2.toUpperCase());var OWN2={cobble:"cave",rollo:"rainforest",bruno:"spring",gus:"pond",moby:"harbour",brick:"site",nimbo:"clouds",nook:"street"},NAMES={cave:"Lava cave",rainforest:"Rainforest",spring:"\
Hot spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",room:"Room",meadow:"Meadow",beach:"Beach",city:"City roof",
desert:"Desert",woods:"Magic forest",cabin:"Northern lights",seafloor:"Sea floor",moon:"Moon",throne:"Throne room"},nameOf2=scene2=>NAMES[scene2.split(":")[0]],TRIPS=[{id:"beach",rarity:"\
common"},{id:"city",rarity:"common"},{id:"desert",rarity:"uncommon"},{id:"woods",rarity:"uncommon"},{id:"cabin",rarity:"rare"},{id:"seafloor",rarity:"rare"},{id:"moon",rarity:"epic"}],
REWARDS=[{id:"throne",reward:"tip"}],backsOf=pack=>[...!pack.custom&&Object.hasOwn(OWN2,pack.id)?[{id:"",kind:"place",scene:OWN2[pack.id]},{id:"room",kind:"room",scene:`room:${pack.
id}`},{id:"meadow",kind:"meadow",scene:"meadow"}]:[{id:"",kind:"meadow",scene:"meadow"}],...TRIPS.map(t=>({...t,kind:"trip",scene:t.id})),...REWARDS.map(t=>({...t,kind:"reward",scene:t.
id}))];var CHORDS=[[48,[60,64,67]],[45,[60,64,69]],[41,[60,65,69]],[43,[59,62,67]]],STOP=60,TUNE=[[0,76,2],[2,79,2],[4,76,2],[6,72,2],[8,74,3],[11,76,3],[14,67,2],[16,72,2],[18,76,2],[20,
72,2],[22,69,2],[24,71,3],[27,72,3],[30,76,2],[32,77,2],[34,81,2],[36,77,2],[38,72,2],[40,74,3],[43,77,3],[46,81,2],[48,79,4],[52,77,2],[54,74,2],[56,71,2],[58,74,2]],every=l=>CHORDS.
flatMap(([low,chord],b)=>l.map(([i,d,n,up=0])=>[b*16+i,(n<0?low:chord[n])+up,d])),strum=(steps3,d,up=0)=>every(steps3.flatMap(i=>[0,1,2].map(n=>[i,d,n,up]))),DOWN=[[0,1],[1,.3]],RING=[
[0,1],[.2,.55],[1,0]],HOLD=[[0,.6],[.1,1],[.8,.8],[1,0]],guitar=(k,at4,d,n)=>[k.chip(at4,d,k.note(n),{duty:.5,env:HOLD,vib:d>.3?[6,.25]:[0,0],g:.7}),k.chip(at4,d,k.note(n)*1.006,{duty:.25,
env:HOLD,g:.6}),k.chip(at4,d,k.note(n-5),{duty:.25,env:DOWN,g:.35})],marimba=(k,at4,d,n)=>[k.chip(at4,.24,k.note(n),{w:k.TRI,env:RING,g:1.2}),k.chip(at4,.05,k.note(n+24),{w:k.TRI,env:RING,
g:.5})],trumpet=(k,at4,d,n)=>{let f=[[0,k.note(n)*.93],[Math.min(.4,.035/d),k.note(n)],[1,k.note(n)]],env=[[0,.75],[.12,1],[.6,.7],[1,0]];return[k.chip(at4,d,f,{duty:.25,env,vib:d>
.3?[6,.2]:[0,0],g:.8}),k.chip(at4,d,f,{w:k.TRI,env,g:.6})]},accordion=(k,at4,d,n)=>[.994,1.006].map(x=>k.chip(at4,d,k.note(n)*x,{duty:.5,env:HOLD,vib:d>.3?[7,.2]:[0,0],g:.55})),tuba=(k,at4,d,n)=>[
k.chip(at4,d,k.note(n),{w:k.TRI,env:HOLD,g:1.5}),k.chip(at4,d,k.note(n),{w:k.throat(k.note(n),[[260,160,1],[620,260,.5]],.5),env:HOLD,g:.8})],keys=(k,at4,d,n)=>[.996,1.005].map(x=>k.
chip(at4,d,k.note(n)*x,{w:k.table(t=>1-2*t),env:DOWN,g:.6})),kit=k=>{let at4=(i,d,f,o)=>k.chip(i*.125,d,f,o),drop2=(i,a,b,d,g)=>at4(i,d,[[0,a],[1,b]],{w:k.TRI,env:k.DOWN,g}),kick=i=>drop2(
i,180,42,.14,1.8),snare=i=>[at4(i,.13,4200,{w:"noise",env:k.DOWN,g:.8}),drop2(i,250,150,.08,.8)],hat=i=>at4(i,i%4===2?.06:.03,11e3,{w:"noise",env:k.FADE,g:i%4===2?.35:.22}),out=[];
for(let b=0;b<4;b++){let o=b*16,last=b===3;out.push(kick(o),kick(o+7),kick(o+8),snare(o+4));for(let i=0;i<(last?8:16);i+=2)out.push(hat(o+i));last?out.push([snare(o+8),snare(o+9),snare(
o+10)],[240,190,140].map((f,i)=>drop2(o+10+i/2,f*1.6,f*.6,.13,1.5)),kick(o+11),at4(o+11,.12,8e3,{w:"noise",env:k.FADE,g:.6})):out.push(snare(o+12),b%2?kick(o+14):[])}return out},BEAK=[
[1050,290,1],[2025,380,.775],[3150,650,.4]],beak=(k,at4,d,n,mean)=>[k.chip(at4,d,[[0,k.note(n)*.84],[Math.min(.3,.04/d),k.note(n)],[.8,k.note(n)],[1,k.note(n)*(mean?.8:.94)]],{w:k.
throat(k.note(n),BEAK,.175),arp:mean?[1,1,.93]:[1],vib:d>.3&&!mean?[6,.2]:[0,0],env:[[0,.8],[.15,1],[.8,.8],[1,0]],g:1.25}),k.chip(at4,.03,2400,{w:"noise",env:DOWN,g:.2})],HONK=[62,
67,2.4],SUNG=TUNE.map(([i,n,d])=>i%16?[i,n-12,d]:[i+1,n-12,d-1]),WITH={trumpet:{play:trumpet,own:every([[0,6,1,12],[6,4,2,12],[10,5,1,12]]),up:0,loud:.56},guitar:{play:guitar,own:every(
[[0,2,0,-12],[3,2,0,-12],[6,2,2,-12],[8,3,0,-12],[11,2,2,-12],[14,2,1,-12]]),up:0,loud:.6},keys:{play:keys,own:strum([2,6,10,14],1.4),up:0,loud:.68},marimba:{play:marimba,own:every(
[[0,1,0],[2,1,1],[3,1,2],[5,1,1],[6,1,0],[8,1,2],[10,1,1],[11,1,0],[13,1,1],[14,1,2]].map(([i,d,n])=>[i,d,n,12])),up:12,loud:.62},tuba:{play:tuba,own:every([[0,3,-1],[3,2,-1],[6,2,
-1,12],[8,3,-1,7],[11,2,-1],[14,2,-1,12]]),up:-24,loud:.75},accordion:{play:accordion,own:strum([0,8],4),up:0,loud:.5},drums:{loud:1},microphone:{loud:1.3}},PLAYS={bruno:"trumpet",
cobble:"guitar",nimbo:"keys",rollo:"marimba",moby:"tuba",brick:"drums",gus:"microphone",nook:"accordion"},INSTRUMENTS=Object.keys(WITH),played=who2=>PLAYS[who2]||who2,sings=who2=>played(
who2)==="microphone",guest=sing=>({play:(k,at4,d,n)=>[sing(k,n,d)].flat(3).map(c=>({...c,at:c.at+at4})),own:every([[0,7,0],[8,6,2]]),up:0,loud:.6}),LEADS=["trumpet","guitar","accor\
dion","keys","marimba","microphone","tuba"],leadOf=l=>LEADS.map(i=>l.find(who2=>played(who2)===i)).find(Boolean)??l[0];function partOf(k,who2,lead,sing){let i=played(who2);if(i==="\
drums")return kit(k);let goose=who2==="gus",singer=i==="microphone",w=goose?{play:beak}:!singer&&WITH[i]||guest(sing);return[...(singer?SUNG:lead?TUNE.map(([at4,n,d])=>[at4,n+w.up,
d]):w.own).filter(([i2])=>i2<STOP).map(([i2,n,d])=>w.play(k,i2*.125,Math.min(d,STOP-i2)*.125*.94,n)),...goose?w.play(k,HONK[0]*.125,HONK[2]*.125,HONK[1],!0):[]]}var loudOf=(who2,lead,sung2)=>(WITH[played(
who2)]?.loud??.6)+(lead&&!sung2?.15:0),loop=(x,rate)=>{let n=Math.round(8*rate),out=new Float32Array(n);for(let i=0;i<x.length;i++)out[i%n]+=x[i];return out};var WORDS=["hello","happy","sad","scared","yawn","hm","laugh","angry","effort","call"],POP=[[0,1],[.6,.7],[1,0]],OPEN=[[0,.3],[.2,1],[.7,.7],[1,0]],voice=(name2,about2,tone2,say2,words,{
loud=.65,echo,ring=0}={})=>({name:name2,about:about2,tone:tone2,sing:(k,n,d)=>say2(k,0,Math.max(d,ring),k.note(n),k.note(n),{env:k.sung(d),sung:!0}),make:Object.fromEntries(WORDS.map(
w=>[w,k=>k.mix(words[w].map(([at4,d,h,more={}])=>{let l=[h].flat(),f=l.length<2?k.note(tone2+l[0]):l.map((n,i)=>[i/(l.length-1),k.note(tone2+n)]);return say2(k,at4,d,f,k.note(tone2+
l[l.length>>1]),more)}),{loud,...echo&&{echo}})]))}),noise=(k,at4,d,f,g,env=k.DOWN)=>k.chip(at4,d,f,{w:"noise",env,g}),VOICES={robot:voice("Robot","Clean beeps in small steps, ever\
y word a little code",72,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{duty:.25,env,g}),sung2?[]:k.chip(at4,.012,5200,{w:"metal",g:.3*g})],{hello:[[0,.08,0],[.1,.08,7],
[.2,.17,12]],happy:[[0,.06,7],[.07,.06,12],[.14,.06,7],[.21,.06,12],[.28,.15,19]],sad:[[0,.16,3],[.19,.16,-2],[.38,.36,-7]],scared:[[0,.05,17],[.06,.05,12],[.12,.05,17],[.18,.05,12],
[.24,.05,18],[.3,.12,21]],yawn:[[0,.75,[-7,2,7,0,-12],{env:OPEN}],[.82,.07,-12]],hm:[[0,.09,-5],[.13,.17,0]],laugh:[[0,.06,12],[.09,.06,9],[.18,.06,12],[.27,.06,9],[.36,.06,7],[.45,
.11,4]],angry:[[0,.1,-10],[.13,.1,-10],[.26,.26,[-9,-15]]],effort:[[0,.32,[-12,-5,2],{env:OPEN}],[.36,.09,12]],call:[[0,.13,12],[.18,.13,7],[.42,.13,12],[.6,.22,7]]},{loud:.55}),ghost:voice(
"Ghost","A hollow wobble that floats up and down, with an echo",64,(k,at4,d,f,mid,{env=OPEN,vib=[6,.45],g=1})=>[k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.12*Math.sin(18.85*t)),
vib,env,g}),noise(k,at4,d,Array.isArray(f)?f.map(([t,x])=>[t,x*5]):f*5,.05*g,env)],{hello:[[0,.6,[0,7,4]]],happy:[[0,.24,[5,12]],[.22,.42,[9,17,14]]],sad:[[0,.95,[5,6,0,-4]]],scared:[
[0,.55,[7,19,17],{vib:[13,1.1]}]],yawn:[[0,1.05,[-3,4,7,-5,-10]]],hm:[[0,.32,[-4,-5,-1],{vib:[5,.2]}]],laugh:[[0,.17,[9,5]],[.19,.17,[11,6]],[.38,.17,[9,4]],[.57,.3,[7,0]]],angry:[
[0,.7,[-5,2,-9],{vib:[9,.9]}]],effort:[[0,.42,[-7,-5,3],{vib:[8,.3]}],[.42,.2,[5,0]]],call:[[0,.32,[0,9]],[.34,.75,[9,14,12,2]]]},{echo:[.19,.38],loud:.62}),kitten:voice("Kitten","\
Small mews that open and close, and a chirp when it is glad",73,(k,at4,d,f,mid,{env=OPEN,g=1,shut,sung:sung2})=>[k.chip(at4,d,f,{w:k.TRI,env,vib:sung2?[5.5,.2]:[0,0],g:.9*g}),shut?
[]:k.chip(at4+d*.15,d*.8,Array.isArray(f)?f.map(([t,x])=>[Math.max(0,(t-.15)/.8),x]):f,{w:k.throat(mid,[[1150,420,1],[2600,700,.55]],.4),vib:sung2?[5.5,.2]:[0,0],env:[[0,0],[.3,1],
[.65,.7],[1,0]],g:.75*g})],{hello:[[0,.3,[0,6,1]]],happy:[[0,.09,[3,9],{shut:1}],[.1,.09,[5,11],{shut:1}],[.21,.26,[7,13,9]]],sad:[[0,.62,[4,6,2,-5]]],scared:[[0,.1,[10,17]],[.1,.3,
[17,19,12]]],yawn:[[0,.62,[-2,6,8,-4]],[.64,.12,[-3,-7],{shut:1,g:.6}]],hm:[[0,.22,[-5,-3,2],{shut:1}]],laugh:[[0,.08,[9,6]],[.11,.08,[11,8]],[.22,.08,[9,6]],[.33,.08,[11,8]],[.44,
.13,[8,3]]],angry:[[0,.16,[2,8]],[.17,.4,[8,5,-4]]],effort:[[0,.2,[-4,-1],{shut:1}],[.2,.18,[2,7,3]]],call:[[0,.26,[0,5,3]],[.32,.5,[2,9,7,3]]]}),puppy:voice("Puppy","Short yaps an\
d little whines, always a bit too eager",62,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2,whine})=>[k.chip(at4,d,f,{w:k.throat(mid,[[720,260,1],[1500,380,.7]],.4),env:whine?OPEN:env,vib:sung2?
[5,.15]:whine?[7,.2]:[0,0],g}),sung2||whine?[]:noise(k,at4,Math.min(d,.05),3e3,.4*g)],{hello:[[0,.09,[2,9,0]],[.16,.12,[4,12,2]]],happy:[[0,.07,[5,12,4]],[.11,.07,[5,12,4]],[.22,.07,
[7,14,6]],[.33,.12,[9,16,7]]],sad:[[0,.34,[14,16,10],{whine:1}],[.38,.42,[12,13,5],{whine:1}]],scared:[[0,.08,[12,20,14]],[.1,.34,[19,21,13],{whine:1}]],yawn:[[0,.7,[4,14,17,6],{whine:1}],
[.74,.07,[2,-3],{g:.6}]],hm:[[0,.24,[2,0,7],{whine:1}]],laugh:[[0,.05,[6,2],{g:.8}],[.09,.05,[8,4]],[.18,.05,[6,2],{g:.8}],[.27,.05,[8,4]],[.36,.05,[6,2],{g:.8}],[.45,.09,[9,3]]],angry:[
[0,.22,[-9,-7,-8],{g:.7}],[.26,.11,[-2,5,-4]],[.42,.13,[-1,6,-5]]],effort:[[0,.24,[-5,-3,3],{g:.7}],[.27,.08,[3,10,2]]],call:[[0,.1,[2,10,1]],[.15,.1,[2,10,1]],[.42,.32,[5,13,11,3],
{env:OPEN}]]}),frog:voice("Frog","Round croaks in two halves, the second one always higher",50,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.throat(mid,[[430,150,1],
[1250,260,.75]],.45),arp:sung2?[1]:[1,1.07],pace:2,env,vib:sung2?[5,.15]:[0,0],g}),k.chip(at4,d,f,{w:k.TRI,env,g:.7*g})],{hello:[[0,.1,[0,5]],[.13,.15,[7,14]]],happy:[[0,.08,[2,7]],
[.1,.1,[9,16]],[.25,.08,[4,9]],[.35,.14,[11,19]]],sad:[[0,.26,[5,7,2]],[.3,.5,[3,4,-4],{env:OPEN}]],scared:[[0,.07,[12,20]],[.08,.07,[14,22]],[.17,.18,[16,24,19]]],yawn:[[0,.85,[-2,
7,11,0,-6],{env:OPEN}]],hm:[[0,.1,[0,-2]],[.13,.16,[0,4]]],laugh:[[0,.08,[7,12]],[.12,.08,[5,10]],[.24,.08,[7,12]],[.36,.08,[5,10]],[.48,.14,[3,8]]],angry:[[0,.14,[2,-3]],[.17,.34,
[6,7,-5]]],effort:[[0,.3,[-3,0,6],{env:OPEN}],[.32,.12,[12,19]]],call:[[0,.11,[0,5]],[.14,.2,[7,14]],[.48,.11,[0,5]],[.62,.3,[7,15,13]]]},{loud:.68}),monster:voice("Little monster",
"Deep grumbles from something that would like to be bigger",43,(k,at4,d,f,mid,{env=OPEN,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.throat(mid,[[360,170,1],[820,260,.6]],.55),vib:sung2?
[4.5,.15]:[11,.55],env,g}),sung2?[]:noise(k,at4,d,Array.isArray(f)?f.map(([t,x])=>[t,x*9]):f*9,.16*g,env)],{hello:[[0,.2,[0,4]],[.22,.32,[7,9,2]]],happy:[[0,.13,[5,10]],[.15,.13,[7,
12]],[.3,.34,[10,17,12]]],sad:[[0,.8,[9,10,4,-1]]],scared:[[0,.12,[14,22]],[.13,.32,[22,24,15]]],yawn:[[0,1,[0,9,13,3,-4]]],hm:[[0,.36,[2,0,4]]],laugh:[[0,.13,[5,1]],[.17,.13,[7,3]],
[.34,.13,[5,1]],[.51,.26,[4,-3]]],angry:[[0,.75,[2,8,7,-4],{g:1.2}]],effort:[[0,.4,[-2,0,7]],[.42,.12,[5,0]]],call:[[0,.24,[2,9]],[.26,.62,[9,12,10,1]]]},{loud:.75}),slime:voice("S\
lime","Wet little bubbles that pop at the end of every word",60,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.35*Math.sin(12.566*t)),vib:sung2?
[7,.3]:[16,.7],env,g}),k.chip(at4+d*.8,.045,[[0,mid*1.5],[1,mid*4]],{w:k.TRI,env:k.DOWN,g:(sung2?.25:.7)*g})],{hello:[[0,.12,[0,9]],[.18,.16,[4,14]]],happy:[[0,.08,[2,10]],[.12,.08,
[5,13]],[.24,.08,[8,16]],[.36,.14,[11,21]]],sad:[[0,.3,[7,3]],[.36,.44,[4,-7]]],scared:[[0,.06,[10,20]],[.08,.06,[12,22]],[.16,.06,[10,20]],[.24,.16,[14,26]]],yawn:[[0,.8,[-5,5,9,-9],
{env:OPEN}]],hm:[[0,.24,[-2,-6,1]]],laugh:[[0,.07,[12,7]],[.11,.07,[10,5]],[.22,.07,[12,7]],[.33,.07,[10,5]],[.44,.12,[7,14]]],angry:[[0,.13,[3,-8]],[.16,.13,[4,-7]],[.33,.28,[5,-12]]],
effort:[[0,.36,[-10,-7,4],{env:OPEN}],[.42,.08,[4,14]]],call:[[0,.2,[0,12]],[.3,.2,[0,12]],[.6,.32,[3,15,10]]]}),fairy:voice("Fairy","Tiny bells, a word is a handful of them",79,(k,at4,d,f,mid,{
env=k.FADE,g=1,sung:sung2})=>[k.chip(at4,sung2?d:Math.max(d,.22),f,{w:k.TRI,env,g}),k.chip(at4,Math.min(d,.16),Array.isArray(f)?f.map(([t,x])=>[t,x*3]):f*3,{w:k.TRI,env:k.FADE,g:.32*
g})],{hello:[[0,.2,0],[.09,.2,4],[.18,.36,9]],happy:[[0,.16,0],[.06,.16,4],[.12,.16,7],[.18,.16,12],[.3,.16,9],[.36,.4,16]],sad:[[0,.3,5],[.2,.3,3],[.42,.5,-4]],scared:[[0,.1,12],[
.05,.1,13],[.1,.1,12],[.15,.1,13],[.2,.1,15],[.25,.26,[18,21]]],yawn:[[0,.7,[0,5,7,-5],{env:OPEN}],[.62,.3,-7,{g:.5}]],hm:[[0,.2,-3],[.14,.3,2]],laugh:[[0,.12,14],[.08,.12,11],[.16,
.12,14],[.24,.12,9],[.32,.12,11],[.4,.28,7]],angry:[[0,.14,-4],[.01,.14,2],[.16,.14,-4],[.17,.14,2],[.32,.3,[-5,-10]]],effort:[[0,.3,[-8,-5,2],{env:OPEN}],[.3,.12,7],[.36,.26,14]],
call:[[0,.3,7],[.16,.34,12],[.44,.3,7],[.6,.44,12]]},{echo:[.12,.3],loud:.55}),elder:voice("Old one","Mumbles through a long beard, and has seen it all before",46,(k,at4,d,f,mid,{env=OPEN,
g=1,sung:sung2,ah})=>k.chip(at4,d,f,{w:k.throat(mid,ah?[[640,170,1],[1080,220,.7]]:[[300,110,1],[2100,420,.22]],.5),vib:sung2?[5,.2]:[4,.2],env,g}),{hello:[[0,.16,[2,0]],[.18,.13,[
3,5],{ah:1}],[.33,.34,[5,3,-2],{ah:1}]],happy:[[0,.16,[3,7],{ah:1}],[.19,.12,[5,4]],[.33,.4,[7,12,7],{ah:1}]],sad:[[0,.3,[3,2]],[.34,.62,[4,0,-5],{ah:1}]],scared:[[0,.09,[7,10],{ah:1}],
[.12,.09,[8,11],{ah:1}],[.24,.32,[12,17,14],{ah:1}]],yawn:[[0,.8,[0,7,10,2,-5],{ah:1}],[.84,.24,[-3,-6]]],hm:[[0,.2,[0,-1]],[.24,.3,[2,5,1]]],laugh:[[0,.1,[7,4],{ah:1}],[.15,.1,[6,
3],{ah:1}],[.3,.1,[5,2],{ah:1}],[.45,.24,[4,-2]]],angry:[[0,.12,[4,3],{ah:1}],[.14,.1,[4,3]],[.26,.42,[7,9,-1],{ah:1}]],effort:[[0,.44,[-2,0,4]],[.46,.2,[5,-1],{ah:1}]],call:[[0,.24,
[3,4]],[.27,.66,[9,10,6,4],{ah:1}]]},{loud:.75}),whistler:voice("Whistler","Whistles instead of talking, and every word is a small tune",77,(k,at4,d,f,mid,{env=OPEN,g=1,sung:sung2})=>[
k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)),vib:d>.2||sung2?[6,.25]:[0,0],env,g}),noise(k,at4,d,9e3,.05*g,env)],{hello:[[0,.14,[-2,0]],[.16,.3,[2,9,7]]],happy:[[0,.09,[0,4]],[
.1,.09,[4,7]],[.2,.09,12],[.31,.32,[9,16,12]]],sad:[[0,.28,[4,3]],[.3,.6,[3,2,-5]]],scared:[[0,.07,[9,14]],[.08,.07,[9,14]],[.16,.07,[9,14]],[.24,.24,[12,19]]],yawn:[[0,.9,[-5,2,7,
2,-8]]],hm:[[0,.16,[-3,-5]],[.18,.2,[-3,2]]],laugh:[[0,.07,[12,9]],[.09,.07,[9,7]],[.18,.07,[12,9]],[.27,.07,[9,7]],[.36,.2,[7,0]]],angry:[[0,.1,[5,0]],[.12,.1,[5,0]],[.25,.32,[7,8,
-5]]],effort:[[0,.34,[-7,-5,0]],[.36,.14,[4,12]]],call:[[0,.3,[-5,7]],[.34,.5,[7,0,12]]]},{loud:.55})};var FORMAT=1,LIMITS={file:8*1024*1024,unpacked:24*1024*1024,files:40,side:8192,area:16e6,cell:128,frames:400,steps:400,deep:6},STATES={idle:"Standing there",quiet:"Standing there w\
hile you type or in quiet mode",moment:"Something small it does by itself now and then",thinking:"A chat is thinking",writing:"A chat is writing",tool:"A chat uses a tool",subagents:"\
Helpers are at work",calling:"Calls its helpers",thanks:"Thanks somebody",compacting:"A chat tidies up what it knows",waiting:"A chat needs you",done:"An answer is finished",failed:"\
Something went wrong",asleep:"Sleeping",waking:"Waking up",tap:"You clicked it",tickle:"You clicked it many times",drag:"You carry it",shaken:"You hold it and shake it. Without it:\
 drag, only faster",woozy:"It is dizzy from that. Without it: failed",air:"Falling or jumping",land:"Its feet touch the ground",kick:"Kicks or throws something",hungry:"Dreams of f\
ood",full:"Has eaten well",growing:"A new level",hello:"Has just arrived",meet:"Says hello to one of the others",give:"Puts down what it brought",coin:"Has found a coin",party:"Dan\
ces with the others",scared:"Gets a fright",sing:"Sings along with the others",music:"Plays its instrument. Without it: stands there with the one it `plays`",nod:"Listens to music \
and nods along, eight beats in four seconds",listen:"Takes out what it hears its music with. Without it: only nods along",mind:"You are typing: sits quietly and looks down at your \
text",types:"You are typing for a while: takes something out and types along",well:"You have stopped after typing for a while: a small nod",ready:"Waits with its instrument until i\
t is its turn",faint:"Falls over and stays there",revive:"Gets up again",leap:"Crouches and jumps",hero:"Strikes a pose",slip:"Slips on ice",shout:"Makes a noise",snubbed:"Is offen\
ded",take:"Takes something in its hand",peek:"Looks in from the side of the page",over:"Looks over the edge in quiet hours. Without it: stands there, only lower",bedtime:"Goes to b\
ed",goodbye:"Leaves for good",takeoff:"Runs up before it flies",snowy:"Something it only does in winter",wet:"Somebody poured water on it",catch:"Stands in goal, or catches somethi\
ng",robbed:"Somebody took its thing",pour:"Pours water on somebody from above, for `soak`",block:"Stands in the way with its arms out, for `block`",snip:"Cuts or pulls a cable, for\
 `unplug`"},GROUPS={walk:"Walking. Needed",run:"Running. Without it, it walks faster",carry:"Walking with something in its hand",sneak:"Walking on tiptoe",flee:"Running from someth\
ing",fly:'Flying, for one with "flies"',swim:"When the page is under water",work:"For thinking, writing and tool",read:"For tool",sleep:"For asleep and compacting",happy:"For done,\
 thanks, party, hello, tap and other good moments",sad:"For failed, hungry and snubbed",fall:"For air and drag",jump:"For leap and air",wave:"For hello, waiting, calling and meet",
eat:"Eating"},MOTIONS={hop:"Little jumps",nod:"Rocks from side to side",shake:"Trembles",squash:"Squashed and back",droop:"Sinks into itself",fall:"Falls over",getup:"Gets up from \
lying there",grow:"Swells up and back",lean:"Leans forward and back",spin:"Turns a somersault",duck:"Makes itself flat",doze:"Breathes slowly",munch:"Chews"},PICTURES=["gift","flow\
er","egg","cookie","apple","heart","star","note","drop","snowball"],NOISES={step:"A foot comes down",patter:"Little feet, quickly",gallop:"A few heavy steps",hop:"Jumps off",boing:"\
Bounces",thump:"Something heavy lands",knock:"Knocks",pop:"Pops up or out",whoosh:"Something quick goes by",flap:"Wings",slide:"Slides or drops, whistling",gulp:"Swallows",slurp:"D\
rinks",tummy:"An empty stomach",snore:"Asleep",giggle:"Giggles in its own voice",squeak:"Squeaks in its own voice",splash:"Water",drip:"One drop",bubbles:"Under water",waves:"The s\
ea",wind:"Wind",rustle:"Leaves or paper",page:"Turns a page",scribble:"Writes by hand",key:"One key",keys:"Typing",tick:"A clock",camera:"Takes a picture",bell:"A small bell",gong:"\
A large one",clink:"Glass",clang:"Metal",twinkle:"Something magic",coin:"A coin",levelup:"A new level",fanfare:"Ta-da, on trumpets",tada:"Look at that",lose:"Didn’t work",aww:"Wh\
at a pity",crowd:"People cheer",boo:"People don’t",whistle:"Whistles after somebody",drum:"A few beats",drumroll:"What is it going to be?",crack:"Something breaks",crumble:"And f\
alls apart",boom:"An explosion",fire:"Fire",crackle:"A small one",laser:"Pew",saber:"A sword made of light",ufo:"Not from here",engine:"An engine",whirr:"A small motor",horn:"A car",
creak:"An old door",scrape:"Something is pushed along",splat:"Something soft hits a wall",snow:"Steps in the snow",ice:"Skates",buzz:"A bee, humming",moo:"A cow",baa:"A sheep"},TUNES=[
"heroic","funk","techno","surfrock","riff","waltz","ditty","west","lullaby","suspense","organ","strings","spy","march","monster","shanty","banana","disco","lofi","romance","savanna",
"montage","temple","bossa","news","musicbox","toccata","opera","desert","magicshow","chase","arcade","accordion","dojo","space","tiptoe","choir","island","ragtime","snowtune","show\
down"],PLACES={them:"Beside the other one","on-them":"On top of the other one","past-them":"On the other side of the other one",me:"Beside your mascot, for who: them","on-me":"On t\
op of your mascot","past-me":"On the other side of your mascot",start:"Where it was at the beginning",left:"The left end",right:"The right end",middle:"The middle"},bad=(c,at4,text4)=>void c.
problems.push({at:at4,text:text4,level:"error"}),tip=(c,at4,text4)=>void c.problems.push({at:at4,text:text4,level:"tip"}),show=v=>{let s=JSON.stringify(v)??String(v);return s.length>
40?s.slice(0,39)+"…":s},plain=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g," ").trim(),text2=(max=80,min=1)=>({check:(v,at4,c)=>{if(typeof v!=
"string")return bad(c,at4,`should be a text in quotes, not ${show(v)}`);let s=plain(v);return s.length<min?bad(c,at4,"is empty"):(s.length>max&&tip(c,at4,`is longer than ${max} let\
ters, the rest is cut off`),s.slice(0,max))},schema:()=>({type:"string",maxLength:max}),says:`text, up to ${max} letters`}),number=(min,max,whole3=!1)=>({check:(v,at4,c)=>typeof v!=
"number"||!Number.isFinite(v)?bad(c,at4,`should be a number, not ${show(v)}`):v<min||v>max?bad(c,at4,`is ${v}, but has to be from ${min} to ${max}`):whole3&&!Number.isInteger(v)?bad(
c,at4,`is ${v}, but has to be a whole number`):v,schema:()=>({type:whole3?"integer":"number",minimum:min,maximum:max}),says:`${whole3?"whole number":"number"} from ${min} to ${max}`}),
whole=(min,max)=>number(min,max,!0),yes={check:(v,at4,c)=>typeof v=="boolean"?v:bad(c,at4,`should be true or false, not ${show(v)}`),schema:()=>({type:"boolean"}),says:"true or fal\
se"},colour={check:(v,at4,c)=>typeof v=="string"&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():bad(c,at4,`should be a colour like "#ffd45e", not ${show(v)}`),schema:()=>({type:"string",
pattern:"^#[0-9a-fA-F]{6}$"}),says:'colour like "#ffd45e"'},ID=/^[a-z][a-z0-9-]{0,30}$/,goodId=v=>typeof v=="string"&&ID.test(v)&&!(v in{}),id={check:(v,at4,c)=>goodId(v)?v:bad(c,at4,
`should be a short name in small letters, digits and dashes, like "big-hat", not ${show(v)}`),schema:()=>({type:"string",pattern:ID.source}),says:"short name: small letters, digits\
, dashes"};function closest(word3,list3){let far=(a,b)=>{let row3=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=
Math.min(row3[j]+1,next[j-1]+1,row3[j-1]+(a[i-1]===b[j-1]?0:1));row3=next}return row3[b.length]},w=String(word3).slice(0,40),[best,n]=list3.filter(x=>typeof x=="string").map(x=>[x,
far(w,x)]).sort((a,b)=>a[1]-b[1])[0]||[];return n<=Math.max(1,Math.floor(w.length/3))?best:""}var maybe=(word3,list3)=>{let x=closest(word3,list3);return x?`. Did you mean "${x}"?`:
""},word=(list3,more="")=>({check:(v,at4,c)=>typeof v=="string"&&list3.includes(v)?v:bad(c,at4,`can't be ${show(v)}${maybe(v,list3)||(list3.length>30?". The guide has a list of the\
m":`. It has to be one of: ${list3.join(", ")}`)}`),schema:()=>({enum:list3}),says:more||list3.map(x=>`\`${x}\``).join(" ")}),list=(of,max,min=0)=>({check:(v,at4,c)=>Array.isArray(
v)?(v.length>max&&bad(c,at4,`has ${v.length} entries, ${max} is the most`),v.length<min?bad(c,at4,`needs at least ${min}`):v.slice(0,max).map((x,i)=>of.check(x,`${at4}[${i}]`,c)).filter(
x=>x!==void 0)):bad(c,at4,`should be a list in [ ], not ${show(v)}`),of:[of],schema:()=>({type:"array",items:of.schema(),maxItems:max,...min&&{minItems:min}}),says:`list of: ${of.says}`}),
some=(n,of,says4)=>({check:(v,at4,c)=>{if(!Array.isArray(v)||v.length!==n)return bad(c,at4,`should be ${says4}, not ${show(v)}`);let l=v.map((x,i)=>of.check(x,`${at4}[${i}]`,c));return l.
includes(void 0)?void 0:l},schema:()=>({type:"array",items:of.schema(),minItems:n,maxItems:n}),says:says4}),map=(of,max,key=id)=>({check:(v,at4,c)=>{if(!v||typeof v!="object"||Array.
isArray(v))return bad(c,at4,`should be names and values in { }, not ${show(v)}`);let keys2=Object.keys(v),out=Object.create(null);keys2.length>max&&bad(c,at4,`has ${keys2.length} e\
ntries, ${max} is the most`);for(let k of keys2.slice(0,max)){if(key.check(k,`${at4}.${k}`,c)===void 0)continue;let x=of.check(v[k],`${at4}.${k}`,c);x!==void 0&&(out[k]=x)}return out},
of:[of],schema:()=>({type:"object",additionalProperties:of.schema()}),says:`names, each with: ${of.says}`}),object=(fields,title)=>({fields,check:(v,at4,c)=>{if(!v||typeof v!="obje\
ct"||Array.isArray(v))return bad(c,at4,`should be ${title||"fields"} in { }, not ${show(v)}`);let out={},p=at4?at4+".":"";for(let k of Object.keys(v))!Object.hasOwn(fields,k)&&k!==
"$schema"&&!k.startsWith("//")&&tip(c,p+plain(k).slice(0,40),`is not a field here, so it does nothing${maybe(k,Object.keys(fields))}`);for(let[k,[type,,need]]of Object.entries(fields)){
if(!Object.hasOwn(v,k)){need&&bad(c,p+k,"is missing");continue}let x=type.check(v[k],p+k,c);x!==void 0&&(out[k]=x)}return out},schema:()=>({type:"object",properties:Object.fromEntries(
Object.entries(fields).map(([k,[type,about2]])=>[k,{...type.schema(),description:about2.replace(/`/g,"")}])),required:Object.keys(fields).filter(k=>fields[k][2]),additionalProperties:!1,
patternProperties:{"^//":{}}}),says:title||"fields"}),either=(...l)=>({check:(v,at4,c)=>{let x=l.find(([is2])=>is2(v));return x?x[1].check(v,at4,c):bad(c,at4,`should be ${l.map(y=>y[1].
says).join(", or ")}, not ${show(v)}`)},of:l.map(x=>x[1]),schema:()=>({anyOf:l.map(x=>x[1].schema())}),says:l.map(x=>x[1].says).join(", or ")}),isText=v=>typeof v=="string",isNumber=v=>typeof v==
"number",isOff=v=>v===!1,off={check:()=>!1,schema:()=>({const:!1}),says:"false"},steps={check:(v,at4,c)=>{if(!Array.isArray(v))return bad(c,at4,`should be a list of steps in [ ], n\
ot ${show(v)}`);if((c.deep=(c.deep||0)+1)>LIMITS.deep)return c.deep--,bad(c,at4,`is ${LIMITS.deep+1} lists deep, ${LIMITS.deep} is the most`);let out=[];return v.slice(0,100).forEach(
(x,i)=>{let p=`${at4}[${i}]`;if(!x||typeof x!="object"||Array.isArray(x))return bad(c,p,'should be a step like { "do": "wait", "ms": 500 }');if(typeof x.do!="string"||!Object.hasOwn(
STEPS3,x.do))return bad(c,`${p}.do`,`can't be ${show(x.do)}${maybe(x.do,Object.keys(STEPS3))||`. It has to be one of: ${Object.keys(STEPS3).join(", ")}`}`);let{do:what2,...rest}=x,
s=STEPS3[what2].type.check(rest,p,c);s&&out.push({do:what2,...s})}),v.length>100&&bad(c,at4,`has ${v.length} steps, 100 is the most`),c.deep--,out},schema:()=>({$ref:"#/$defs/steps"}),
says:"list of steps"},who=[word(["me","them"]),"`them` is the other one in a scene. Without it, it is your mascot"],place=either([isNumber,number(-400,400)],[isText,word(Object.keys(
PLACES))]),picture2={...id,says:"name of a picture"},what={...id,says:"name of an animation or a state"},HEARD=[...WORDS,...Object.keys(NOISES)],heard=word(HEARD,"a word of its voi\
ce or a noise"),cond=object({level:[whole(1,20),"From this level on"],mood:[word(["friends","rivals","neither"]),"How the two get along"],wears:[id,"It has this outfit on"],here:[id,
"This mascot is out as well"],hour:[some(2,whole(0,24),"two hours like [22, 6]"),"From this hour to that one, also over midnight"],season:[word(Object.keys(SEASONS)),"In this seaso\
n"],room:[whole(0,2e3),"So many drawn pixels free in front of it"],chance:[number(0,1),"So often, 0.5 is every other time"]},"conditions"),step=(about2,fields)=>({about:about2,type:object(
fields)}),STEPS3={play:step("Plays an animation to its end",{what:[what,"One of your animations, or a state. The other one only knows states",!0],or:[word(Object.keys(STATES),"a st\
ate"),"For `them`: this instead when it has no such animation"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],times:[whole(
1,20),"How often"],who}),keep:step("Starts an animation and goes on with the next step while it plays",{what:[what,"As in `play`",!0],or:[word(Object.keys(STATES),"a state"),"As in\
 `play`"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],who}),walk:step("Walks there",{to:[place,"A place, or how many \
drawn pixels forward",!0],who}),run:step("Runs there",{to:[place,"As in `walk`",!0],who}),jump:step("Jumps, up and down again where it is, or to a place",{to:[place,"As in `walk`"],
high:[whole(4,160),"How high, in drawn pixels"],who}),fly:step("Flies there. One that has no wings jumps",{to:[place,"As in `walk`",!0],who}),leave:step("Goes out of sight by the n\
earer side",{who}),return:step("Comes back in",{who}),turn:step("Turns round",{to:[word(["them","me","left","right","round"]),"Which way it looks then",!0],who}),wait:step("Waits",
{ms:[whole(0,1e4),"Thousandths of a second",!0]}),say:step("Says something in a bubble",{text:[either([isText,text2(120)],[Array.isArray,list(text2(120),20,1)]),"The words, or a li\
st to take one from",!0],ms:[whole(500,1e4),"How long it stays there"],who}),burst:step("Little squares fly off",{colours:[list(colour,12,1),"Which colours they have",!0],from:[word(
["head","middle","feet","front"]),"Where they come from"],count:[whole(1,40),"How many"],far:[whole(10,200),"How far they fly"],who}),throw:step("Throws a picture",{picture:[picture2,
"What it throws",!0],at:[word(["them","me","ahead","up"]),"Where to"],count:[whole(1,12),"How many, one after another"],who}),show:step("Puts a picture there. It goes when the scen\
e ends",{picture:[picture2,"What to show",!0],at:[word(["here","front","behind","above","left","right","middle"]),"Where"],ms:[whole(100,3e4),"How long it stays. Without it: to the\
 end"],who}),shake:step("The ground shakes",{force:[whole(1,10),"How hard"]}),dark:step("Darkens the page behind them",{how:[number(0,.8),"0 is light again",!0]}),grow:step("Gets b\
igger or smaller. It is back to normal when the scene ends",{size:[number(.4,2.5),"1 is normal",!0],ms:[whole(0,4e3),"How long that takes"],who}),little:step("Little ones of its ow\
n come, do something and go again",{act:[word(["happy","jumping","working","resting"]),"What they do"],count:[whole(1,5),"How many"],ms:[whole(500,15e3),"How long they stay"]}),sound:step(
"Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the file. For what belongs to a drawing, use `sounds` of that animation",{what:[word([...HEARD,...TUNES],"a \
word of its voice, a noise or a tune"),"What is heard",!0],pitch:[number(.5,2),"Higher or lower, 1 is normal"],loud:[number(.1,1),"How loud. 0.8 without it"],who}),everybody:step("\
All who are free join in",{what:[word(["party","race","heroes","snow"]),"What they do",!0]}),repeat:step("Does some steps several times",{times:[whole(1,20),"How often",!0],steps:[
steps,"What",!0]}),all:step("Does several steps at the same time",{steps:[steps,"What",!0]}),"one-of":step("Takes one of several lists by chance",{lists:[list(steps,8,1),"The lists\
 of steps",!0]}),if:step("Only when something is so",{is:[cond,"All of these",!0],then:[steps,"What it does then",!0],else:[steps,"What it does otherwise"]})},point2=some(2,number(
-64,512),"two numbers like [24, 45]"),file={check:(v,at4,c)=>typeof v=="string"&&/^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(v)?v:bad(c,at4,`should be the name of a .png or .webp bes\
ide mascot.json, not ${show(v)}`),schema:()=>({type:"string",pattern:"\\.(png|webp)$"}),says:"name of a .png or .webp"},nth=(v,at4,c)=>/^(0|[1-9]\d{0,2})$/.test(v)?v:bad(c,at4,`sho\
uld be the number of a picture like "3", the first one is "0", not ${show(v)}`),animation=object({row:[whole(0,200),"Which row of the sheet, the top one is 0"],from:[whole(0,200),"\
The first column, when it isn’t 0"],frames:[either([isNumber,whole(1,60)],[Array.isArray,list(whole(0,400),120,1)]),"How many pictures, or their columns in the order they play, l\
ike `[0, 1, 2, 1]`. Without it: all that are drawn in the row"],fps:[number(1,30),"Pictures per second. 8 without it"],times:[list(whole(20,5e3),120,1),"How long each picture stays\
, in ms, instead of `fps`"],once:[yes,"Ends on its last picture instead of starting over"],intro:[whole(0,60),"So many pictures at the start play only once, such as taking somethin\
g out"],outro:[whole(0,60),"So many at the end play only once, such as putting it away"],speed:[number(.05,12),"For walking: drawn pixels it moves per picture, so the feet don’t sl\
ide"],for:[list(word(Object.keys(STATES)),40),"Moments it is used for, on top of the one it is named after"],name:[text2(40),"What it is called in lists"],head:[either([isOff,off],
[Array.isArray,list(point2,120,1)]),"Where the head is in each picture, for hats. `false`: no hat here"],neck:[either([isOff,off],[Array.isArray,list(point2,120,1)]),"The same for \
what goes round the neck"],hand:[either([isOff,off],[Array.isArray,list(point2,120,1)]),"The same for what it holds"],sounds:[either([isOff,off],[()=>!0,map(heard,60,{...whole(0,119),
check:nth})]),'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. Without it they are put where the mouth opens and the feet come down. `false`: s\
ilent']},"an animation"),goods={id:[id,"A name for the file",!0],name:[text2(40),"What people see",!0]},shop={rarity:[word(Object.keys(RARITY)),"Costs coins: 1, 2, 3, 5 or 8 (6 and\
 10 for the last two where the snail post comes). Without it, it is there from the start"],season:[word(Object.keys(SEASONS)),"A present once this season has begun"]},egg={play:[what,
"One animation, when that is all"],steps:[steps,"Or several steps"]},TIE=["anyone","everybody","one-that-flies","one-that-hangs","a-heavy-one","a-light-one"],NEWER=["shock","soak",
"block","unplug"],GAMES={chase:"runs after somebody",wake:"wakes whoever sleeps",fish:"steals a fish",lullaby:"sings somebody to sleep",tower:"they stand on each other",campfire:"l\
ights a fire",fountain:"plays in the water",bath:"takes a bath with somebody",ride:"gives them a ride",hat:"takes a hat",shock:"rubs its feet and gives somebody a shock",soak:"pour\
s water on somebody, with an animation `pour`",block:"stands in the way, with an animation `block`",unplug:"cuts a cable, with an animation `snip`"},NEEDS={soak:"pour",block:"block",
unplug:"snip"},EVENTS={done:"an answer is finished",failed:"something went wrong",thanks:"the helpers are done",tap:"you click it",tickle:"you click it many times",waking:"it wakes\
 up",full:"it has eaten well",hungry:"it is hungry",growing:"it reaches a new level",hello:"it has just arrived",idle:"nothing is going on",arrives:"somebody else arrives",secret:"\
it watches somebody else’s easter egg"},when={check:(v,at4,c)=>{let x=WHEN.check(v,at4,c);return x&&(x.count!==void 0&&x.of===void 0?bad(c,`${at4}.of`,"is missing: how often?"):[
"count","secrets","secretsOf","level","days"].some(k=>x[k]!==void 0)?x:bad(c,at4,"says nothing it could be reached with"))},schema:()=>WHEN.schema(),says:"what has to be reached",get fields(){
return WHEN.fields}},WHEN=object({count:[{check:(v,at4,c)=>typeof v=="string"&&/^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,at4,`should be a counter like "tap" or "feed:\
apple", not ${show(v)}`),schema:()=>({type:"string"}),says:"counter"},"`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `an\
im:<animation>`"],of:[whole(1,1e4),"How often"],secrets:[whole(1,60),"So many easter eggs found"],secretsOf:[list(id,60,1),"These easter eggs found"],level:[whole(2,20),"This level"],
days:[whole(2,365),"So many days in a row"]}),types={bad,text:text2,number,whole,yes,colour,id,word,list,some,map,object,either,steps},MASCOT=object({format:[whole(1,99),`The versi\
on of this format: ${FORMAT}`,!0],id:[id,"A name nobody else has. Progress is kept under it, so don’t change it later",!0],name:[text2(24),"What it is called",!0],about:[text2(120),
"One line about it"],by:[text2(60),"Who made it"],sheet:[object({file:[file,"The picture with all animations",!0],cell:[some(2,whole(8,512),"width and height like [48, 48]"),"Size \
of one picture in the sheet"],shrink:[whole(1,8),"For large drawings: 3 makes one pixel out of 3 by 3"],aseprite:[{check:(v,at4,c)=>typeof v=="string"&&/^[\w][\w .()-]{0,60}\.json$/i.
test(v)?v:bad(c,at4,`should be the name of a .json, not ${show(v)}`),schema:()=>({type:"string",pattern:"\\.json$"}),says:"name of a .json"},"The JSON that Aseprite exported with i\
t. Every tag is an animation then, and `cell` and `row` aren’t needed"]},"the sheet"),"Where the drawings are",!0],feet:[point2,"Where it touches the ground, seen from the top le\
ft of a picture. Found by itself without it"],body:[some(2,whole(4,512),"width and height like [36, 38]"),"How large the part is you can press. Found by itself without it"],faces:[
word(["right","left"]),"Which way it looks in the drawings. `right` without it"],points:[object({head:[point2,"Where hats sit: the middle of the top of the head"],neck:[point2,"Whe\
re scarves sit"],hand:[point2,"Where it holds things"],mouth:[point2,"Where food goes"]},"points"),"Places on the first standing picture. They move along with it; an animation can \
say it more exactly"],animations:[map(animation,80),"By name. `idle` and `walk` are needed",!0],pictures:[map(object({file:[file,"Another file. Without it, the sheet"],at:[some(4,whole(
0,8192),"left, top, width, height"),"Which part of it"]},"a picture"),80),`Small pictures for things, food and outfits. Always there: ${PICTURES.join(", ")}`],sound:[object({voice:[
word([...Object.keys(VOICES),"none"]),`How it talks: ${Object.entries(VOICES).map(([k,v])=>`\`${k}\` ${v.about[0].toLowerCase()}${v.about.slice(1)}`).join("; ")}; \`none\` only makes\
 noises. Without it, it gets one of them`],pitch:[number(-12,12),"Half tones higher, or lower with a minus. 12 is twice as high"],speed:[number(.6,1.7),"How fast it talks, 1 is nor\
mal"],plays:[word([...INSTRUMENTS,"voice"]),"Its instrument when they are a band. `microphone`: it is the singer. `voice` without it: it hums along"],enters:[word(TUNES),"The tune \
when it walks in and steals the show"]},"its sound"),"What it sounds like. People switch sounds on in the settings"],nature:[object({weight:[word(["light","heavy","very-heavy"]),"W\
hat a heavy one lands on shakes, and the others go up in the air"],flies:[yes,"Has wings. Needs an animation `fly`"],hangs:[yes,"Can hang from the top of the page, upside down"],sinks:[
yes,"Stays at the bottom when the page is under water"],chased:[word(["run","ignore","hide","hit-back"]),"What it does when somebody chases it"],steals:[number(0,1),"How often it w\
alks off with somebody else’s thing"],starts:[map(whole(0,5),16,word(Object.keys(GAMES),"a game")),`What it likes to start with the others, 1 to 5: ${Object.entries(GAMES).map(([
k,v])=>`\`${k}\` ${v}`).join(", ")}. ${NEWER.map(k=>`\`${k}\``).join(", ")} need version 1.2.0 of the plugin`]},"its nature"),"What it is like"],looks:[object({eyes:[list(some(4,whole(
0,512),"left, top, width, height"),6,1),"Boxes round its eyes on the first standing picture, a little larger than the eyes. What is inside moves towards the pointer"],ahead:[text2(
40),"An animation for when the pointer is in front of it, instead of moving the eyes"],up:[text2(40),"The same for above it"],down:[text2(40),"The same for below it"],behind:[text2(
40),"The same for behind it. It doesn’t turn round for the pointer"],quick:[whole(1,5),"How quick it is about it: 1 is slow, 5 is quick, 3 without it"],off:[yes,"It doesn’t care \
about the pointer"]},"how it looks"),"How it looks at the pointer while it has nothing to do. Without it, it leans over a little. Needs version 1.2.0 of the plugin for more"],things:[
list(object({...goods,picture:[picture2,"What it looks like",!0],use:[what,"The animation when somebody clicks it"],steps:[steps,"Or several steps"],gives:[word(["snack","friend"]),
"You get a snack, or a little one comes out"],says:[yes,"It says one of its `sayings`"]}),16),"What it brings you. Without any: a present, a flower and an egg"],foods:[list(object(
{...goods,picture:[picture2,"What it looks like",!0],...shop}),16),"What it eats. Without any: a cookie and an apple"],outfits:[list(object({...goods,on:[word(["head","neck","hand",
"full"]),"Where it goes. One of each can be on at once, `full` goes alone",!0],picture:[picture2,"The hat, scarf or stick"],pin:[point2,"The spot of that picture which sits on the \
head, neck or hand"],behind:[yes,"Behind the body, such as a cape"],hero:[yes,"Its costume when they are heroes"],sheet:[file,"For `full`: the whole sheet again in other clothes, l\
aid out the same"],auto:[yes,"`false`: it doesn’t put this on by itself in its season"],...shop}),40),"Clothes"],colours:[list(object({...goods,swatch:[colour,"The dot in the lis\
t",!0],swap:[map(colour,64,colour),"Colours of the drawing and what they turn into",!0],...shop}),24),"Other colours for it"],sayings:[list(text2(120),60),"For things with `says`"],
secrets:[list(object({...goods,hint:[text2(100),"What people read before they have found it",!0],...egg,on:[word(["wall","space"]),"Found by throwing it at the side of the window, \
or up out of it"],level:[whole(1,20),"From this level on"],wear:[id,"Only with this outfit on"],others:[word(["scared","laugh","dance"]),"How the others take it. They watch without\
 it"],stolen:[object({by:[{check:(v,at4,c)=>TIE.includes(v)&&v!=="everybody"||goodId(v)?v:bad(c,at4,`should be ${TIE.filter(x=>x!=="everybody").join(", ")}, or the name of a mascot\
, not ${show(v)}`),schema:()=>({type:"string"}),says:`${TIE.filter(x=>x!=="everybody").map(x=>`\`${x}\``).join(" ")}, or the id of a mascot`},"Who can. `anyone` without it"],often:[
number(0,1),"How often somebody does, when somebody is there. 0.5 without it"],nice:[yes,"It doesn’t mind"],steps:[steps,"What happens instead. `them` is who steals it",!0]},"ano\
ther ending"),"Another ending: somebody walks in and steals the show"]}),60),"Easter eggs: they happen by themselves now and then. Without any it gets three simple ones"],tricks:[list(
object({...goods,...egg}),24),"What people can ask it for, a button each"],when:[list(object({on:[word(Object.keys(EVENTS)),`When: ${Object.entries(EVENTS).map(([k,v])=>`\`${k}\` ${v}`).
join(", ")}`,!0],of:[{check:(v,at4,c)=>typeof v=="string"&&/^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,at4,`should be a mascot like "gus", or one of its easter\
 eggs like "gus:flood", not ${show(v)}`),schema:()=>({type:"string"}),says:"mascot, or `mascot:easter-egg`"},"For `arrives` and `secret`: only with this one"],often:[number(0,1),"H\
ow often, 0.5 is every other time. Always without it"],if:[cond,"Only when all of this is so"],steps:[steps,"What it does",!0]}),40),"How it reacts to what happens"],together:[list(
object({...goods,with:[{check:(v,at4,c)=>TIE.includes(v)||goodId(v)?v:bad(c,at4,`should be one of ${TIE.join(", ")}, or the name of a mascot, not ${show(v)}`),schema:()=>({type:"st\
ring"}),says:`${TIE.map(x=>`\`${x}\``).join(" ")}, or the id of a mascot`},"Who with. `anyone` without it"],only:[word(["friends","rivals"]),"Only with those"],starts:[word(["me","\
them"]),"`them`: the others walk up and start it, such as using something it offers"],often:[whole(1,5),"How much it likes to. 2 without it"],mood:[whole(-4,4),"What it does to how\
 they get along: more than 0 makes friends"],if:[cond,"Only when all of this is so"],steps:[steps,"What happens",!0]}),30),"Scenes with the others"],achievements:[list(object({...goods,
how:[text2(100),"How to get it",!0],when:[when,"What has to be reached",!0]}),40),"On top of the ones everybody has. When it counts to 3, 5, 7, 10, 25, 50 or 100 and `how` says tha\
t number, it gets bronze, silver and gold"]},"a mascot"),LISTS=["things","foods","outfits","colours","secrets","tricks","together","achievements"],cost=(l=[])=>l.reduce((n,x)=>n+1+
(x.do==="repeat"?(x.times||1)*cost(x.steps):x.do==="all"?cost(x.steps):x.do==="one-of"?Math.max(0,...(x.lists||[]).map(y=>cost(y))):x.do==="if"?Math.max(cost(x.then),cost(x.else)):
0),0),inside=(l,at4,fn2)=>l.forEach((x,i)=>{let p=`${at4}[${i}]`;fn2(x,p),x.steps&&inside(x.steps,`${p}.steps`,fn2),x.lists?.forEach((y,k)=>inside(y,`${p}.lists[${k}]`,fn2)),x.then&&
inside(x.then,`${p}.then`,fn2),x.else&&inside(x.else,`${p}.else`,fn2)});function check(raw,{taken=[],known:known6=[],aseprite=!1}={}){let c={problems:[]},m=MASCOT.check(raw,"",c);if(!m)
return{mascot:null,problems:c.problems};m.format>FORMAT&&bad(c,"format",`is ${m.format}, this version knows ${FORMAT}. The mascot is newer than the plugin: update the plugin`),taken.
includes(m.id)&&bad(c,"id",`can't be "${m.id}", that is one of the built-in mascots`),m.sheet&&!m.sheet.cell&&!m.sheet.aseprite&&bad(c,"sheet.cell","is missing: how large is one pi\
cture, like [48, 48]?");let k=m.sheet?.shrink||1;for(let[i,n]of(m.sheet?.cell||[]).entries())n/k>LIMITS.cell&&bad(c,`sheet.cell[${i}]`,`is ${n}, the largest is ${LIMITS.cell}. Add \
"shrink": ${Math.ceil(n/LIMITS.cell)} to make it smaller`);let A=m.animations||{};if(m.animations&&!aseprite)for(let x of["idle","walk"])!A[x]&&!c.problems.some(p=>p.at.startsWith(
`animations.${x}`))&&bad(c,`animations.${x}`,"is missing. Every mascot needs idle and walk");for(let[n,a]of Object.entries(A)){let p=`animations.${n}`,l=Array.isArray(a.frames)?a.frames.
length:a.frames;a.row===void 0&&!aseprite&&bad(c,`${p}.row`,"is missing: which row of the sheet?"),a.fps&&a.times&&tip(c,`${p}.fps`,'does nothing beside "times"'),l&&a.times&&a.times.
length!==l&&a.times.length!==1&&bad(c,`${p}.times`,`has ${a.times.length} entries, but there are ${l} pictures`);let most=l?l-1:119,late3=Object.keys(a.sounds||{}).find(i=>i>most);
late3&&tip(c,`${p}.sounds.${late3}`,`is never heard, the last picture is ${most}`),l&&(a.intro||0)+(a.outro||0)>=l&&bad(c,`${p}.intro`,"and outro leave nothing in between that coul\
d go on and on"),!Object.hasOwn(STATES,n)&&!Object.hasOwn(GROUPS,n)&&!a.for&&(a.own=!0)}for(let l of LISTS){let seen2=new Set;m[l]?.forEach((x,i)=>{x.id&&seen2.has(x.id)&&bad(c,`${l}\
[${i}].id`,`"${x.id}" is there twice`),seen2.add(x.id)})}let anims=[...Object.keys(A),...Object.keys(STATES)],pics=[...PICTURES,...Object.keys(m.pictures||{})],wear=(m.outfits||[]).
map(x=>x.id),anim=(x,at4)=>x&&!anims.includes(x)&&!aseprite&&bad(c,at4,`there is no animation "${x}"${maybe(x,anims)}`),pic2=(x,at4)=>x&&!pics.includes(x)&&bad(c,at4,`there is no p\
icture "${x}"${maybe(x,pics)}`),outfit=(x,at4)=>x&&!wear.includes(x)&&bad(c,at4,`there is no outfit "${x}"${maybe(x,wear)}`),run2=(l,at4,them)=>{if(!l)return;!l.length&&!c.problems.
some(p=>p.at.startsWith(at4))&&bad(c,at4,"is empty");let n=cost(l);n>LIMITS.steps&&bad(c,at4,`comes to ${n} steps with everything that repeats, ${LIMITS.steps} is the most`),inside(
l,at4,(x,p)=>{(x.who==="them"||[x.to,x.at].some(y=>typeof y=="string"&&y.endsWith("them"))||x.do==="if"&&x.is?.mood)&&!them&&bad(c,p,'speaks of "them", but nobody else is in this. \
That works in "together"'),(x.do==="play"||x.do==="keep")&&(x.who!=="them"?anim(x.what,`${p}.what`):!Object.hasOwn(STATES,x.what)&&!x.or&&bad(c,`${p}.what`,`the other one may not h\
ave "${x.what}". Add "or" with a state everybody has, like "party"${maybe(x.what,Object.keys(STATES)).replace(". Did",", or did")}`)),(x.do==="throw"||x.do==="show")&&pic2(x.picture,
`${p}.picture`),x.do==="throw"&&(x.at||"ahead")===(x.who||"me")&&bad(c,`${p}.at`,"can't be the one who throws"),x.do==="if"&&outfit(x.is?.wears,`${p}.is.wears`),["walk","run","jump",
"fly","turn"].includes(x.do)&&typeof x.to=="string"&&new RegExp(`${x.who||"me"}$`).test(x.to)&&x.to!=="start"&&bad(c,`${p}.to`,`can't be "${x.to}" for ${x.who==="them"?"them":"your\
 own mascot"}`)})};for(let way of["ahead","up","down","behind"])m.looks?.[way]&&!A[m.looks[way]]&&!aseprite&&bad(c,`looks.${way}`,`there is no animation "${m.looks[way]}"${maybe(m.
looks[way],Object.keys(A))}`);let[cellW,cellH]=m.sheet?.cell||[];for(let[i,e]of(m.looks?.eyes||[]).entries())(!e[2]||!e[3]||cellW&&(e[0]+e[2]>cellW||e[1]+e[3]>cellH))&&bad(c,`looks\
.eyes[${i}]`,e[2]&&e[3]?"goes past the edge of the picture":"needs a width and a height");let act=(x,at4,need=!0)=>{anim(x.play,`${at4}.play`),run2(x.steps,`${at4}.steps`),need&&!x.
play&&!x.steps&&!anims.includes(x.id)&&bad(c,at4,'does nothing: give it "play" or "steps"')};m.things?.forEach((x,i)=>{pic2(x.picture,`things[${i}].picture`),anim(x.use,`things[${i}\
].use`),run2(x.steps,`things[${i}].steps`)}),m.foods?.forEach((x,i)=>pic2(x.picture,`foods[${i}].picture`)),m.foods?.length&&m.foods.every(x=>x.rarity)&&bad(c,"foods","all cost coi\
ns. One has to be there from the start"),m.outfits?.forEach((x,i)=>{let p=`outfits[${i}]`;pic2(x.picture,`${p}.picture`),x.id==="plain"&&bad(c,`${p}.id`,`can't be "plain", that is \
what it wears without anything`),(x.on==="full"?!x.sheet&&!x.picture:x.on&&!x.picture)&&bad(c,p,x.on==="full"?'needs a "sheet" or a "picture"':'needs a "picture"'),x.sheet&&x.on!==
"full"&&tip(c,`${p}.sheet`,'is only for "on": "full"')}),m.colours?.forEach((x,i)=>x.id==="own"&&bad(c,`colours[${i}].id`,`can't be "own", that is the colour it is drawn in`)),m.secrets?.
forEach((x,i)=>{act(x,`secrets[${i}]`,!x.on),outfit(x.wear,`secrets[${i}].wear`),x.stolen?.by===m.id&&bad(c,`secrets[${i}].stolen.by`,"is the mascot itself"),x.stolen&&run2(x.stolen.
steps,`secrets[${i}].stolen.steps`,!0),x.stolen&&x.on&&tip(c,`secrets[${i}].stolen`,"does nothing: this one happens when you throw it")}),m.tricks?.forEach((x,i)=>act(x,`tricks[${i}\
]`)),m.when?.forEach((x,i)=>{outfit(x.if?.wears,`when[${i}].if.wears`);let other2=["arrives","secret"].includes(x.on);x.of&&!other2&&tip(c,`when[${i}].of`,`does nothing for "${x.on}\
"`),x.of?.includes(":")&&x.on==="arrives"&&bad(c,`when[${i}].of`,"should only be a mascot here"),run2(x.steps,`when[${i}].steps`,x.on==="arrives")}),m.together?.forEach((x,i)=>{outfit(
x.if?.wears,`together[${i}].if.wears`),x.with===m.id?bad(c,`together[${i}].with`,"is the mascot itself"):x.with&&!TIE.includes(x.with)&&known6.length&&!known6.includes(x.with)&&tip(
c,`together[${i}].with`,`there is no mascot "${x.with}" here right now${maybe(x.with,[...known6,...TIE])}. The scene waits until it moves in`),x.starts==="them"&&x.with==="everybod\
y"&&bad(c,`together[${i}].starts`,`can't be "them" when it is with everybody`),run2(x.steps,`together[${i}].steps`,!0)}),m.achievements?.forEach((x,i)=>x.when?.secretsOf?.forEach(y=>m.
secrets?.some(s=>s.id===y)||bad(c,`achievements[${i}].when.secretsOf`,`there is no easter egg "${y}"`)));for(let k2 of Object.keys(m.nature?.starts||{}))NEEDS[k2]&&!A[NEEDS[k2]]&&!Object.
values(A).some(a=>a.for?.includes(NEEDS[k2]))&&!aseprite&&tip(c,`nature.starts.${k2}`,`needs an animation "${NEEDS[k2]}". Without one it never starts it`);m.nature?.flies&&!A.fly&&
!aseprite&&bad(c,"nature.flies",'needs an animation "fly"'),m.things?.some(x=>x.says)&&!m.sayings?.length&&bad(c,"sayings","is missing: one of the things says something");let files=[
...new Set([m.sheet?.file,...Object.values(m.pictures||{}).map(x=>x.file),...(m.outfits||[]).map(x=>x.sheet)].filter(Boolean))];return{mascot:c.problems.some(p=>p.level==="error")?
null:m,files,problems:c.problems,draft:m}}var TAU=Math.PI*2,MOVE_FPS=20,MOVE_FRAMES=28,MOVES={hop:t=>({up:9*Math.abs(Math.sin(t*TAU)),sy:1+.07*Math.cos(t*TAU*2),sx:1-.05*Math.cos(t*TAU*2)}),nod:t=>({turn:.075*Math.sin(t*TAU)}),
shake:t=>({side:Math.round(1.4*Math.sin(t*TAU*6))}),squash:t=>({sy:1-.24*hill(t)*Math.cos(t*6),sx:1+.15*hill(t)*Math.cos(t*6)}),droop:t=>({sy:1-.15*Math.sin(Math.min(1,t*1.4)*Math.
PI),turn:.05*hill(t)}),fall:t=>({turn:TAU/4*Math.min(1,t*2.2)**2}),getup:t=>({turn:TAU/4*(1-Math.min(1,t*1.5))**1.5}),grow:t=>({sx:1+.16*hill(t),sy:1+.16*hill(t)}),lean:t=>({turn:.2*
hill(t)}),spin:t=>({spin:TAU*t*t*(3-2*t),up:14*hill(t)}),duck:t=>({sy:1-.68*Math.min(1,t*5,(1-t)*5),sx:1+.16*Math.min(1,t*5,(1-t)*5)}),doze:t=>({sy:.93+.03*Math.sin(t*TAU),sx:1.03-
.015*Math.sin(t*TAU)}),munch:t=>({sy:1-.07*Math.abs(Math.sin(t*TAU*2)),sx:1+.04*Math.abs(Math.sin(t*TAU*2))})},mover=({W:W5,H:H5,fx:fx2,fy,faces,bw,bh})=>(src,{up=0,side=0,sx=1,sy=1,
turn:turn2=0,spin=0})=>{let out=new Array(W5*H5).fill(null),a=-(turn2+spin)*faces,c=Math.cos(a),s=Math.sin(a),cy=spin?bh/2:0,lift=up+Math.abs(Math.sin(turn2))*bw*.42;for(let y=0;y<
H5;y++)for(let x=0;x<W5;x++){let p=x+.5-fx2-side,q=y+.5-fy+lift+cy,u=Math.floor((p*c-q*s)/sx+fx2),v=Math.floor((p*s+q*c-cy)/sy+fy);u>=0&&v>=0&&u<W5&&v<H5&&(out[y*W5+x]=src[v*W5+u])}
return out};var COLOURS={k:"#1b1524",w:"#ffffff",W:"#cdd5ea",h:"#969fbd",H:"#626a8c",j:"#3b3f5c",r:"#ee4f55",R:"#b02c46",q:"#ff9fb6",Q:"#dd6a90",o:"#ff9440",O:"#cc5e28",y:"#ffd552",Y:"#dc9a2a",
c:"#fff3c8",n:"#5cc873",N:"#2f8a58",l:"#b8ec78",b:"#4fa2f3",B:"#2d66c0",a:"#aee6ff",v:"#a07cf4",V:"#6545b6",u:"#d9c6ff",m:"#b0703e",M:"#71422b",t:"#e8ba80",z:"#4a4558",Z:"#6b6678"},
ENAMEL={finds:"#7a4fc0",food:"#c4574a",play:"#2f8a86",work:"#3f5fa8",together:"#b0508a",grown:"#7a3550",cobble:"#5f468a",rollo:"#2f7a4c",bruno:"#8f5a36",gus:"#a04a60",moby:"#1f6d94",
brick:"#7d5f43",nimbo:"#3f4c94",nook:"#55525e"},ICONS={shared:{"first-secret":"finds 111.2k29.k2yk28.k2yk24.4k4y4k19.k12yk19.k2yc6yYk21.kyc5yYk22.k6y2Yk22.k3y2Y2yYk21.k2yY4k2Yyk21.\
3k4.3k56.k4.k25.kqk2.kqk21.k.k3q2k3qk.k17.kqk5qk3qQkQk16.k11q3Qk16.k11w3Wk16.k11w3Wk17.k9q3Qk18.k12vk19.k6q4Qk21.k5q3Qk23.2k4q2k26.4k","half-secrets":"finds 140.5k25.2k5y2k21.2k9y2\
k18.k4y3a6yk16.k3y7ab4yk15.k2y4a3k2ab3yk14.k3y3akq2Qka2b3yk13.k2y3ak2q3Qka2byYk12.k3y2ak3q4Qk2b3yk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3w4Wk2b2yYk11.k3y2ak3q4Qk2b2yYk11.k3ybak3q4Qk2b2yYk12\
.k2y2bk7vk2byYk13.k3y2bk2q3Qk2b2yYk14.k3y2bkq2Qk2b2yYk15.k4y2b3k2b2y2Yk16.k11y2Ykmk16.2kyY5y2Y2kM2mk17.2ky4Y2k2.kM2mk18.5k5.kM2mk28.kM2mk28.kMmk29.2k","all-secrets":"finds *110.4k2\
5.3k4m3k21.k10mk19.k12mk17.k4m6k4mk15.k4m3k2y3k4mk14.km4k4y2Y4kmk13.kmk3qky2c3Yk3bkmk12.2kqwqk2y2c4Yk3b2k12.2kq2wk2y2c4Yk3b2k12.2kq2wk4y4Yk4bk12.2kq2wk4y4Yk4bk12.2k3vk4y4Yk4lk12.20\
k11.k20ck10.k20ck11.k14t4mk12.k2tm3tm3tm3t4mk12.k13t5mk13.k3tm3tm3t5mk14.k12t4mk14.k2tm3tm3tmt4mk15.k10t4mk16.k10t4mk17.14k","fed-1":"food 173.4k9.t15.3k4tk23.k8tk5.t15.k10tk19.kt3\
c7tk18.kt5c7tk6.t9.k2t5c7t2k15.k2t5c4tzM3t3k12.k3t3c5t2M5tmk10.k6tzM11t2mk9.k6t2M11t2mk9.k17tzM2mk9.k17t2M2mk9.k3tzM7tzM4t3mk10.k2t2M7t2M4t2mk11.k16t3mk11.k6tzM8t3mk12.k5t2M7t3mk14\
.k11t4mk16.kt2m5t5mk18.kt10mk20.3k5m3k24.5k","fed-50":"food 110.4k26.2k4w2k23.k8wk21.k10wk18.3k10w3k15.k16w2k12.k19wk10.k17w2Wwk10.k15w5Wwk8.k16w6Wk9.k15w6Wk9.k6wW3wW2w7Wk11.k5wW3w\
W2w7Wk12.k4wW3wW2w5W2k14.2k2wW3wW2w3W2k17.k2wW3wW2w3Wk18.k9w3Wk18.k12qk18.k9r3Rk18.k9r3Rk18.k9r3Rk18.k9r3Rk19.12k",menu:"food 174.4k27.k3yYk26.k3yYk26.k3yYk24.2k4W2h2k21.k8W2hk19.k\
3w7W2hk17.kW3w8W2hk15.kW5w8W2hk14.kW5w8W2hk13.k2W5w8W3hk12.k2W5w9W2hk12.k3W3w10W2hk11.k4W3w10W3hk10.k20hk9.24k7.ky8c6y9Yk6.k15y9Yk6.k15y9Yk7.24k46.12W",things:"play 105.3k27.2k3r2k\
6.k17.k7rk4.kyk16.kr2q4rk3.k2yk15.k2r2q5r4k3y3k12.k8rk10yk11.k9rk2yc4yYk13.k7rk.k5yYk14.k7rk.k5yYk15.2k3r2k.k3y2Y2yYk16.kWk3.kyY4k2Yk16.kWk4.2k4.2k13.22k8.2k2ck16Mk2t2k5.k5ck15Mk4t\
k5.k4ck4t4c2t4mk5tk5.k5ck3t4c2t4mk4tk7.k4ck3t4c2t3mk5tk7.k2c2k4t4c2t4m2k2tk9.2k12t6m2k11.k12t6mk12.k12t6mk12.k12t6mk12.k12t6mk13.18k","tap-100":"play 118.2k28.2k2q2k15.y9.k6qk15.y6\
.2k5qwqk15.y5.k6qwQ2qk15.y3.k6qw4Qk18.k7qw4Qk9.y7.k7qw4Qqk10.2y4.k7qw5Qk13.y3.k6qw6Qk16.k6qw4Q3k17.3k4qw6Qk16.k6qw6Qk11.5y.k5qw6Qk18.k4qwq3Q2kQk18.kqk2qw6Qk20.k2qwq5Qk21.2kqw4Q2k22\
.khkq2Q2k4.y18.kh5k7.2y16.khk13.y14.khk6.y21.khk8.y19.khk9.y18.khk11.y18.k","play-10":"play 175.7k24.kn2w4rk21.2k2n2w5r2k18.kn2w2nw7rk17.k4wnw7rk16.kn4wnw8rk14.k3n2w3n9rk13.kw7n7r2\
wk13.k4w3n3w2r5wk13.k4w3b3wy6wk13.k7b3w5y2wk13.k8b9yk13.k8bw8yk10.2c2.k6b2w7yk8.3c5.k5b2w6yk17.k4b3w5yYk15.c2.2k2b3w4y2k15.c5.k5wyYk15.2c7.7k15.c38.c30.c30.c","wake-10":"play 110.4\
k22.4k.k4hk.4k15.k4y2k4h2k4yk13.ky2c3y2k2h2k6yk11.ky4c2y6k7yk10.k2y2cy2k6r2ky3Yyk10.k4yk10rk3Yyk11.k2yk4rw2hw4rk2Yk13.2k3r8w3r2k14.k3r4w2k4wrRrk14.k2r5w2k3wWwrRk13.k3r5w2k4wWr2Rk12\
.k2r6w2k4w2W2Rk12.k2rh5w5kwWhWRk12.k2rh5w5kwWhWRk12.k2r12w3WRk12.k3r10w4WRk13.k2r9w5Wk14.k3rwW5w5WRk15.k3rw9WRk17.krR2rW2h4WRk17.khkr3R5WRkhk15.khk.2k6R2k.khk14.khk3.6k3.khk13.khk1\
4.khk13.k16.k",wardrobe:"play *47.2k28.2k2W2k25.k2W2k2Wk25.2k2.kWk27.2k2Wk26.k2W2k27.4k25.3k4W3k20.2kakW4kWka2k17.k3ba6ka3Bk14.2k5b6a5B2k10.2k13b7B2k7.k15b9Bk5.k16b10Bk5.k15b9Bk6.k\
5ba9b9Bk7.k4ba9b8Bk8.k4ba9b8Bk9.k2bka9b4Bk2Bk11.3k10y4Y3k14.k10y4Yk16.k10y4Yk16.ka9b4Bk16.ka9b4Bk16.ka9b4Bk16.k10b4Bk17.14k",coins:"play 109.6k25.k6yk23.k8yk3.c17.k4c6yk.cwc15.ky2c\
4Y3y2Yk.c16.k2y2cy2Y4yYk17.k6y2Y4y2Yk16.k6y2Y4y2Yk16.k6y2Y4y2Yk17.k5y2Y3y2Yk18.k5y2Y2y3Yk19.k7y3Yk21.k8Yk23.k6Yk25.14k21.k4c6yk20.k10yk9.10k.k10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k\
10Yk8.k4c6y2k4c6yk8.k10y2k10yk8.k10Y2k10Yk9.10k2.10k","crew-5":"work 207.2k28.2k2y2k25.k6yk20.4k8y4k15.k3nk2yk2yk2yk3bk13.k4nk2yk2yk2yk4bk11.k5nk2yk2yk2yk5bk10.k2nkn2k3y2R3y2kbk2bk\
10.k2nkn2k8y2kbk2bk10.k4n3k6y3k4bk10.k2n2k3rk4yk3v2k2bk10.knk6rk2yk6vkbk10.knk6rR2k7vkbk10.2k2rk2rkrR2k2vk2vkvV2k11.k2rk2rkrR2k2vk2vkvVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7rR2k7vVk12.k7\
rR2k7vVk12.k7rR2k7vVk13.8k2.8k","answers-100":"work 141.13k18.k13bk16.k15bk15.k12b3Bk15.k12b3Bk10.13k5b3Bk9.k13wk4b3Bk8.k15wk3b3Bk8.k15wk3b3Bk8.k10wn4wk3b3Bk8.k9wnN4wk3b3Bk8.k4wn3w\
nNn4wk3b3Bk8.k4wNnwnNn5wk3b3Bk8.k4wnNnNn6wk3b2Bk9.k5wnNn7wk3b2Bk9.k6wn8w2k2b2Bk9.k15wk.2k2Bk9.kw13Wwk3.kBk10.k13Wk5.k12.k5w7k19.k4wk26.k2w2k27.kwk30.k","days-7":"work 138.2k8.2k19.\
k2hk6.k2hk18.k2hk6.k2hk15.4k2h8k2h4k11.k3qk2hk6qk2hk3qk10.k3rk2hk6rk2hk3rk10.k3rk2hk6rk2hk3rk10.k4r2k8r2k4rk10.k20rk10.k18w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k3w2rw2rw2rw2rwr2w2Wk10.k18\
w2Wk10.k3w2rw2r8wnw2Wk10.k3w2rw2r7wnNw2Wk10.k14wnN2w2Wk10.k3w2r4wn3wnN3w2Wk10.k3w2r4wNnwnN4w2Wk10.k10wNnN5w2Wk10.k11wN6w2Wk10.k20Wk10.k20Wk11.20k",grown:"grown *138.12k16.4k9y3Y4k1\
1.k3yky2c6y3Yk3yk10.k3yky2c6y3Yk3yk10.k3yky2c2y2w2y3Yk3yk10.k2y2ky2c6w3Y2k2yk10.k2y2ky2cy4wy3Y2k2yk10.k2y2ky2cyw2ywy3Y2k2yk10.k3yky2c6y3Yk3yk11.k2yky2c6y3Yk2yk12.k2yk9y3Yk2yk13.3k9\
y3Y3k17.k8y2Yk20.k8y2Yk21.3k4y3k24.k4yk26.k4yk23.12k19.k12mk18.k3M6y3Mk18.k3M6y3Mk18.k12Mk19.12k","party-5":"together 78.4k27.k4yk25.ky2c3yk24.ky2c3yk3.2l19.k6yk3.2l13.2q4.k6yk18.2\
q5.2k2y3k25.kv2k2Vk25.k4vVk21.a2.k5v2Vk.w21.k4vyVYk22.k2v3y4Yk4.2o15.k5y4Yk4.2o9.2a4.k5y4Yk15.2a3.k7y4Yk19.k7y2Y2Vk19.k6y2v2VRk4.q13.k4y3v2r4Rk.2q14.k2y2v5r4Rk12.y3.k2v8rV4Rk12.2y.\
k11r4Rk15.k11r2R2Vk14.k11rv5Vk13.k8r4v5Vk14.17k",friend:"together 111.3k3.3k22.k3qk.k3qk20.k5qk5qk18.k2q2w9qk17.k2qw9qQk17.k12qQk17.k12qQk18.k10qQk13.3k3.3k7qQk13.k3rk.k3rk5qQk13.k\
5rk5rk3qQk13.k2r2w9rkqQk14.kr2w9rRkQk15.krw10rR2k16.k11r2Rk17.k11r2Rk18.k9r2Rk20.k7r2Rk22.k5r2Rk24.k3r2Rk26.kr2Rk28.kRk30.k",stage:"together 110.4k26.2k4W2k17.y5.kWw6Wk15.3y3.kW3wH\
WH3Wk15.y4.k8W2hk3.y16.kWHWHWHWH2hk2.3y15.k8W2hk3.y16.k2WHWHWH3hk20.k2Wh2W5hk20.2kW7h2k19.k2y2k4h2k2Yk18.k4y4k4Yk18.k8y4Yk19.12k22.k4h3Hk17.c5.k4h2Hk17.3c4.k4h2Hk5.c12.c5.k4h2Hk4.3\
c17.k4h2Hk5.c18.k4h2Hk25.k3h2Hk25.k3hHk26.k3hHk26.k3hHk27.4k",photo:"together 120.w29.w.w.w28.3w17.10k7w14.k7h3Hk.3w16.k7h3Hkw.w.w10.19kw2k9.k22hk8.k8h6k8hk8.k2H2r3Hk6WkH3yH2jk8.k6\
Hk2W2bB2hWk3yH2jk8.k5Hk2W2w3bB2hk3H2jk8.k5HkWb2w2kb2Bhk3H2jk8.k4Hk2W2b4k2B2hk2H2jk8.k4HkWh2b4k2B2hk2H2jk8.k4HkWhBb4k2B2hk2H2jk8.k5Hkh2Bb2k3Bhk3H2jk8.k5HkWh6B2hk3H2jk8.k6Hk3h2B3hk4H\
2jk8.k7jk6hk7jk8.k8j6k8jk8.k22jk9.22k",hidden:"together 142.4k26.2k4n2k23.k2nl5nk20.2k10n2k16.2k3nl4nl3n2Nk2q12.k14n2Nqy2q10.k15n2N4q10.k4nl9nl3N2qk9.k3nl15n3Nk8.k4n14kn3Nk8.k4n2k4\
w2k4w2kn3Nk9.k3n2k2w4k2w4kn2Nk9.k4n2k2w4k2w4k3Nk9.k3nl2k2w4k2w4k4Nk7.k2nl2n14k4Nk7.k17n7Nk6.k17n7Nk6.kN4nM11n7Nk7.k9NM5NM6Nk8.k7NM5NM8Nk9.k20Nk11.k17N2k13.17k",goals:"together 172.\
8k22.2k2w5kw2k19.k5w3k4wk17.k6w2h6wk15.k7w2h7wk13.k8w2h8wk12.k8w2h8wk11.k8w4k5w2Wwk10.2k6w7k4wW2k10.2k2h2w10k2w2h2k10.3kw3h8k3hw3k10.2k5w8k4wW2k10.2k5w8k3w2W2k10.k6w8k3w3Wk10.k6wh6\
kh2w4Wk11.k4wh8whw3Wk12.k4wh8wh4Wk13.k2wh8w2Wh2Wk15.4kW4w3W4k17.4k6W4k19.3kw5W3k22.8k",bowled:"together 115.4k23.y3.k3wWk22.y3.k3wWk16.y6.y.k4w2Wk16.y5.y.k4w2Wk17.y6.k4w2Wk18.y6.k4\
rk26.k3wWk12.2y12.k5rk13.2y.5k3.k4w2Wk14.2k4bB2k.k4w3Wk12.k7b2Bk5w3Wk11.kb3ab2k2b2Bk4w4Wk10.kb3ab2kb2kBk4w4Wk9.k9b2k2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k6b2k3b2Bk3w4Wk9.k10b3Bk2w5Wk9.kB9b3B\
k2w4Wk11.kB7b3Bk3w4Wk11.k3B3b5Bk3w4Wk12.k9Bk4w4Wk13.2k5B2k.8k16.5k",won:"together 103.2k29.k2yk3.4k8.2k10.k4y4k3w2k3.3k2wk10.k2y5k4w4k5wk10.8k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k1\
0.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWh5k4w4k5wk10.kWhk4w4k4w6k10.kWhk4w4k4w6k10.kWhk3w5k4w5k11.kWh4k4.2k3w3k13.kWhk9.3k16.kWhk28.kWhk28.kW\
hk28.kWhk28.kWhk28.kWhk28.kWhk29.2k",saves:"together 140.3k.3k24.kc2okc2ok23.kc2okc2o4k17.4kc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok15.kc2okc2okc2ok3Ok.\
k13.kc2okc2okc2ok3O2ko2k11.kc2ok3ok3ok3O2k3ok10.k3o9c3Ok4ok10.k3o9c3Ok4ok10.k3o2c5o2c3O4ok11.k3o2c5o2c3O4ok11.k3o9c3O4ok11.k3o9c3O3ok12.k12o3O2ok13.k12o3Ook15.14kok16.k9b4Bk17.k13w\
k17.k9b4Bk17.k9b4Bk18.13k",band:"together 102.k18.k11.kck16.kck9.k3ck14.k3ck9.kctmk12.kmtck11.2ktmk10.kmt2k14.ktmk8.kmtk17.ktm8kmtk18.3k8W3k16.2k14W2k13.k3W12w3Wk11.k2W16w2Wk10.k2W\
16w2Wk10.k3W14w3Wk10.kr4W10w4WRk10.kryr14WRyRk10.k2ry3r3Wy4Wr2Ry2Rk10.k2ry5ryry4r2Ry2Rk10.k3ry4ry2ry3rRy3Rk10.ky2ry3ry4ry2rRy2Ryk10.kry2ryry5ry2ry2RyRk10.k2ryryry6ryryRy2Rk11.k2ryr\
y8ryRy2Rk13.2kr3y6r3yR2k16.3kr6yr3k21.8k",tower:"together 47.k2n3k25.kW5nk24.kW4nk25.kW2n2k24.3kW4k23.k3yk2y2Yk22.k6y2Yk22.k2yk2yk2Yk22.k2yk2yk2Yk22.k6y2Yk21.2k6y2Y2k19.k2r8k2Rk18.\
k9r3Rk18.k3rk3rkr3Rk18.k3rk3rkr3Rk18.k9r3Rk18.k9r3Rk17.2k9r3R2k15.k2b12k2Bk14.k12b4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k4b2k4b2k4Bk14.k7b2k3b4Bk14.k12b4Bk14.k12b4Bk15.16k",heroes:"t\
ogether 47.k30.kyk28.k3yk26.k5yk17.c8.k3yk23.2k2.kykyk4.k4.c11.2k2v2k.k.k3.2kV2k12.2k2vu3v2k3.2kv2u2V2k9.k2v2uv2u3v3kv2u3v3Vk7.kv2u5v2u3v2u5v4Vk6.k10v3u7v4Vk6.k5v4w6v4wv4Vk6.k4v6w5\
v5w4Vk7.k3v6w5v5w3Vk8.k4v4w6v4w4Vk8.k14v8Vk8.k11vk10Vk9.k8v4k8Vk11.2k5vk2.krk5V3k13.2k2vk3.k2r2kV2kR2rk14.2k4.k4rk4Rrk20.k5r4R2rk8.c11.k4r5Rrk20.k5r5Rk12.c7.k5r2k3Rrk19.k3r2k2.2k2R\
k19.kr2k6.2k21.k",story:"together 198.4k12.4k11.k4w4k4.4k4wk9.2k8wk2.k8w2k7.kBk9w2kwW7wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3Wwy5wkBk6.kBk4w3h2wh3Wwy5wkBk6.kBk9wh2W5y3wkBk6.kBk2w2h5wh3W3y\
4wkBk6.kBk4w3h2wh3Wywy4wkBk6.kBk9wh3W7wkBk6.kBk2w2h5wh3W7wkBk6.kBk4w3h2wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.kBk9wh3W7wkBk6.k2B4k5wh3W3w4k2Bk6.k6B4kwh2W4k6Bk6.k10B4k10Bk7.11k2B1\
1k19.kBk30.k",campfire:"together 79.k30.krk29.krk28.k3rk3.o19.o3.k3rk26.k5rk25.k2ro2rk5.o19.k2r2o2r2k18.o4.kr3o4rk20.2k2r4o4rk18.krk2r4o4rk18.k4r2oy2o4rk16.k4r2o2y3o3rk16.k4r2o3y3o\
2rk15.k4r2o4y3o3rk14.k4r2o5y2o3rk15.k2r2o6y2o2rk15.2k3ro2y2c2y2o2r2k13.k2mk2ro2y2c2y2ork2mk11.k2M2k3ro5yo2r2k2Mk11.2k2Mk2r5o3rk2M2k12.k.16k.k11.ktk4m8M4mktk9.k3t4M8k4M3tk8.k3t4k8.4\
k3tk9.3k16.3k"},cobble:{movies:"cobble 119.3k25.4k2w2k20.4k4w4k16.4k3w2k3w5k11.5k3w5k2w6k8.8k3w4k3w6k7.k3w4k3w5k2w6k8.k2w5k3w4k2w4k12.kwy3k3w7k16.k3y2k2w4k20.k3y19k9.2kyk16j4k8.k19\
j4k8.k19j4k8.k3j9h2j5y4k8.k14j5y4k8.k14j5y4k8.k3j6h5j5y4k8.k19j4k8.k19j4k8.24k8.24k8.24k9.22k","lava-10":"cobble 109.k30.krk29.k2rk25.y.kry2rk2.o23.kry2rk2.o22.kr3y2rk24.kr3y2rk21.\
15k16.k15yk15.k15y4k12.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3zk3hk11.k3o2Zoyo2Z2o3z2k2hk11.k3o2Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Zoyo3Z4z2k2hk11.k2h3Z3o3Z4z2k2hk11.k2h9Z4z2k2hk11\
.k2h9Z4zk3hk11.k2h9Z4zk3hk11.k2h9Z4z4k12.k2h9Z4zk15.k2h9Z4zk16.15k","marsh-5":"cobble 113.k9.k19.2kwk7.kmk17.k3wWk4.2kmkMk14.2k4w2Wk2.k2mkMk14.k7wWk.kmk2Mk14.k8w2WkmkM2k16.k3t4w3Wk\
Mk18.k4t4wWtWk20.k4t3w3tk21.ktMtw6tk20.k5tM3tk20.3k2tM4tk20.k2m2k5tk20.kmkM2k3t2k19.2km3kr2kt2k19.k2m2k4r3krk17.3k2Mk4rk3rk16.2kr3k3ro5rk17.k3rk3r2o5rk16.k6r3o5rk15.k7r6o2rk15.k3r1\
0ork17.k2r3o3y3o2rk18.k2ro5y2ork20.kr2o3y2ork22.9k","pebble-5":"cobble 117.5w30.2w29.2w29.2w29.5w55.3w30.w30.3w55.7k22.3k5W2h3k17.2k11W2h2k14.k2W5w7W3hk12.k3W5w8W3hk11.k6W8h2W3hk10\
.kh3W17hk9.k2hWhk3hk3hk3hk4hk9.k5h3k5h3k5hk10.k16hq2hk11.k2hq6hk8hHk12.k2H13h2Hk14.2k2H9h2H2k17.3k7H3k22.7k","cairn-3":"cobble 111.2k28.2k2W2k25.k6Wk24.k4w2Wk24.k6Wk24.k6hk24.2k4Wk\
h2k21.k2W4kW3hk20.kh5W4hk20.k10hk20.k10Hk19.4k6h2k18.2k4h6kZ2k2n14.kZ9h4Znln14.k3Z5h5ZN2n15.k13ZNZk16.2k11z2k18.4k5Z5k16.2k4W5k5h2k13.k13W5hk11.k3h9W8hk10.k20hk11.k18Hk13.3k12h3k17\
.12k",thrown:"cobble 90.3k23.6k3rk19.3k5r2o2rk11.u6.k6r4ork8.w9.k4r4oyo2rk17.k3r4o2y2o2rk15.2k3r3o4yo3rk14.k4r3o4y2o2rk14.k4r2o5y2o3rk13.k3r2o6y3o3rk12.7k6y2o3rk12.k5W2hk4y3o3rk11.\
k4Wo3Whk2y3o3rk11.k2Ww2Wo3W2hk3o4rk10.k2W3w2Wo3W2hko4rk11.k7Wyo2W2hk4rk11.kho5W3h2o3hk2rk12.khW2o2W5ho3hk2rk12.kh3Wy6ho3hkrk13.kh3Wo6ho3h2k15.kh2Wo9h2k6.w9.k2h2W2o7hk18.k5ho5hk20.k\
9hk6.u15.k7hk24.7k"},rollo:{hats:"rollo 101.22k9.k9ak2yk9qk8.k9ak2yk9qk8.k9bk2yk9Qk9.22k16.2kyk2Hky2k21.kr3y2k3yrk19.kqr8yrbk17.krqr8yr2bk15.krq2r8yr3bk14.krq2r8yr3bk13.krq3r8yr4bk\
12.k5r8yr4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk12.k4r10y4bk11.2k4r10y4b2k9.k22bk8.k22Bk8.k22Bk9.22k",hat:"rollo 84.k21.3k5.2kwk19.k3wk3.k3wk19.k3wk3.kwqwk3.y15.kw2qk3.k2qwk2.3y12.\
y.kw2qwk.kw2qwk3.y15.kw2qwk.kw2qwk15.y3.kw2qwk.kw2q2wk17.k2w3qk.k3q2wk17.k2w3qk.k3q2wk17.k2w3qwkw3q2wk14.22k9.k3H16k3Hk8.k3H16k3Hk9.3k2H11j6k12.k2H11j4k14.k13r3Rk14.k13r3Rk14.k13r3\
Rk14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k14.k2H11j4k15.16k","coffee-10":"rollo 107.w5.w25.w5.w24.w5.w26.w5.w25.w5.w25.w5.w24.w5.w53.16k15.kw14MWk14.kw14MW5k10.k12w4\
Wk4wk9.k12w4Wk4wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4W3k2wk9.k5w4n2Nw4Wk4wk9.k12w4Wk4wk9.k12w4W5k10.k12w4Wk14.k12w4Wk15.16k","fish-1":"ro\
llo 68.k30.kWk29.kWk29.kWk29.kWk29.kWk10.3k16.kWk7.3k3bk15.kWk6.k6bk15.kWk7.k6bk6.k7.kWk5.4k5bk5.kBk6.kWk3.2k6bB2b2k3.k2Bk6.kWk2.kb7aBa3bk.k3Bk6.kWk.k2b7aBa4bk4Bk6.kWk.kb3w4a2bB5b4\
Bk6.kW2k2b2kw6bB5b4Bk6.kW2k2b2kw6bB5b4Bk7.kWkbk9bB5b4Bk7.kW2kWk8aB5b4Bk8.k2W2k7aB4abk4Bk9.3k8aB4a2k4Bk12.k7aB3ak2.k3Bk13.k9ak4.k2Bk14.9k6.kBk30.k","fish-huff-5":"rollo 110.a30.a6.2\
r.2r19.a8.3r21.a6.2r.2r21.a89.2k17.k11.k2w3k.2k10.kwk9.k6wk2wk.2k5.k2wk8.k7wk2w2k2w3k.k3wk8.4k4wk2w2k2wk2w2k3wk7.kw3k4wk2w2k2wk2wk4wk6.k2w3k19wk6.k9w15Wk6.k9wk2W2k2Wk2Wk4Wk7.k8Wk2W\
2k2Wk2W2k3Wk8.k7Wk2W2k2W3k2.k2Wk9.k6Wk2Wk.2k5.k2Wk10.k3W2k.2k10.kWk11.3k16.k",colours:"rollo 204.8k22.2k8t2k18.2k5t2y5t2k15.k6tyw2y5tmk13.k7t4y6tmk12.kt3r4t2y4t3ntk11.ktrw3r8tnw3nm\
k10.kt5r8t5nmk9.k3t3r10t3n2tmk8.k21tmk8.k21tmk8.k3t2b15t2mk8.kmtbw2b14t2mk9.kt4b7t3k4tmk10.kmt3b2t2v2tk3.k2t2mk11.km4tvw2vtk3.kt2mk12.k2m3t4v2t3kt3mk13.k3mt4v4t4mk15.2k3m2v7m2k18.2\
k8m2k22.8k"},bruno:{"baths-10":"bruno 111.a24.3a3.3a22.aw3a3.a6.w2a14.5a3.3k4.3a15.3a2.2k3w2k2.3a15.3k.k7wk17.2k3wk9wk15.k15w5k11.k20wk9.k11w5a6wk8.k7w13a2wk8.k6w15awk8.2k7w2k3a2k3\
a3w2k8.kt2k3w2ktm3ktm6kmk8.k3t3k3tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k22Hk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk8.k4tm4tm4tm2t5mk9.22k","tea-10":"brun\
o 107.w9.w21.w4.w4.w20.w5.w3.w22.w3.w5.w21.w4.w4.w21.w4.w4.w20.w5.w3.w26.w21.22k9.k2w18l2wk8.k2w18l2wk8.k17w5Bk8.k17b5Bk8.k17b5Bk9.k2bwbw2bwbw2bwbwb4Bk10.k3bw4bw4bw2b4Bk11.k15b3Bk1\
2.k15b3Bk13.k14b2Bk15.k13bBk17.2k10b2k19.k10Bk20.k10Bk20.k10Bk21.10k","pups-5":"bruno 109.6k24.2k6M2k21.k10Mk18.2k12M2k15.k5M6k5Mk14.k3M2k6.2k3Mk13.kM3k10.3kMk11.kMk2m3k6.3k2MkMk10\
.kMk2m3t2k2.2k3m2MkMk10.kMk7t2k7mkMk10.kMkt2k2tkt2kmk2m2kmkMk9.kMk2t2k2tktk2mk2m2k2mkMk8.kMk4t2M2tk3m2M4mkMk9.2k8tk9m2k10.22k9.k22ck8.k18c4mk9.k17t4mk9.k2tm3tm3tm3tmt4mk10.k16t4mk1\
0.k4tm3tm3tm3t4mk11.k15t4mk11.k2tm3tm3tm3t4mk12.k14t4mk13.18k","sit-5":"bruno 148.4k15.3k4.4k.k4Mk13.k3M4k4m3k3Mk13.k3Mk10mk2Mk13.k2Mk9t3mkMk14.2k11t3mk15.k12t3mMk13.k2m9t5m2Mk12.k\
16m2Mk11.k3m4k6m4k3Mk10.k3m4k6m4k3Mk10.k17m3Mk10.k7m6M4m3Mk10.k6m8M3m3Mk10.k2m2q2mM2k2M2kM2m2q2Mk10.k6mM2k2M2kM3m3Mk10.k6m8M3m3Mk10.k6m2M4k2M3m3Mk11.k5m8M3m2Mk12.k6m6M4m2Mk13.k15mM\
k15.2k12m2k18.3k6m3k23.6k",thrown:"bruno 109.6k24.2k6W2k20.2k10W2k17.kW3k6B3kWk15.kWk3Mk4Bk3MkWk13.k2Wkw2M6k3MkhWk12.k2Wk3Mk4mk3Mk2hk11.k2W2B2k6t2m2k2B2hk10.k2W2Bk8t2mk2B2hk10.k2WB\
k2m5t5mkB2hk9.k2W2Bkm3k4m3kmk2B2hk8.k2W2Bk12mk2B2hk8.k2W2Bk12mk2B2hk9.k2WBk3m6M3mkB2hk10.k2WBk3mMk2MkM3mkB2hk10.k2W2Bk2m6M2mk2B2hk11.kWh2Bkm6Mmk2B2hk12.k2Wh2Bk6mk2B3hk13.kW2h2B6k2B\
3hk15.kW3h6B4hk17.14k17.k14Wk16.k3h2rh2yh2n3hk16.k14hk17.14k",movies:"bruno 79.2k29.k2yk28.k2yk27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k24yk7.k2y2c17yYk9.k2y16k2Yk11.k2yk2a3k2yk2a\
3k2Yk13.kyk2a3k2yk2a3kYk15.7k2y7k16.7k2y7k16.k12y2Yk15.k14y2Yk14.k6y4k4y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k",furs:"bruno 166.17k14.k14\
w3Qk12.kh14w3Qhk11.kh14q3Qh3k9.kh14q3Qk3hk8.kh14q3Qh2khk8.kh17Qh2khk9.k17Qk.khk10.k2q2kq7k2q2k2.khk11.2q2.q2.5k2q5khk11.2q2.q.k5h2q6hk11.2q4.kh12k12.2q4.3k28.k2mMk27.k2mMk27.k2mMk2\
7.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk27.k2mMk28.3k",hats:"bruno 110.4k27.k4yk25.k6yk23.k8yk22.k8bk20.2k10b2k17.k7y7Yk16.k7y7Yk17.14k21.2k4y2k22.2k3c5y2k19.ky4c5y2Yk18.ky4\
c5y2Yk17.k3y3c5y3Yk16.k3y2c6y3Yk15.k12r4Rk14.k12r4Rk10.26k5.k2y8c16yk4.k26yk4.k26yk4.k26Yk5.2k22Y2k8.22k"},gus:{"honk-25":"gus 92.y30.y45.7k6.4k14.k7wk.4k4ok12.k9wk9ok10.k5wk3wk9oO\
k10.k4w2k2wk7o3Ok11.k4w2k2wk3o6Ok12.k9wk6O2k13.k9wk2O4k15.k7w2W2k3r6.3y9.k6wWk3o3k17.k5w2Wk6ok16.k5w2Wko2O4ok15.k5w2W2k4O3ok14.k5w2Wk.2k6Ok13.k5w2Wk3.2k3Ok14.k5w2Wk5.3k14.k5r4Rk9.y\
11.k5r4Rk10.y10.k5r4Rk11.y10.k5w2Wk23.k5w2Wk23.k5w2Wk24.7k","shoes-5":"gus 261.8k23.k8wk22.k8wrk21.k5R4rk21.k5R5rk20.k5R4rw2k19.k5R3rw3r2k17.k5R6r2wr3k14.k5R5rw4rwr2k12.k5R8r2wrw2r\
k11.k5R3r3yrw3r3wr2k9.k4R8y4r5wrk8.k4R9y3r7wk7.k4R10y2r7wk7.k5R11r7wk7.25k6.k24wk6.k24Wk6.k24Wk7.24k","eggs-5":"gus 78.k3.k26.kyk.kyk26.kykyk27.2kyk26.2k4y2k23.k8yk21.ky4c5yk19.k2y\
4c6yk18.k3y2c7yk18.k2ywk4ywk2yk18.k2y2k4y2k2yk18.k2y2k4o2k2yk18.k4yO2oO4yk18.k12yk16.k2.kyk5yk2yk2.k13.kwk2.kwk3ykw2k2.kwk12.kwk.k3wkyk2wWk.k2wk12.k2wk5wk4wWk2Wwk12.k13wq4Wk13.k12w\
4Wk14.k2w2q7w5Wk14.k10wq5Wk15.k9w5Wk17.k4wqw6Wk19.k6w4Wk21.3k4w3k25.4k","keys-5":"gus 78.4k26.2k4y2k23.k8yk21.ky2c7yk16.c3.ky3c6yk3.c15.k4y4k4yk18.k4yk2.k3yYk18.k4yk2.k3yYk18.k4y4k\
2y2Yk18.k10y2Yk19.k8y2Yk20.k7y3Yk17.c3.k5y3Yk3.c19.2k2yY4yk23.k2yY4yk23.k2yY4k24.k2yY3yk24.k2yY3yk22.10k20.2k10m2k16.2k2m10M2m2k13.k2m14M2mk11.k8Mt11Mk9.k4Mt10Mt6Mk7.k8Mt11Mt3Mk5.k\
26Mk5.26k",thrown:"gus 47.k30.krk22.k6.k2rk6.k13.kr2k3.k3rk4.2krk12.k3r2k.kry2rk.2k3rk12.k5rk2r2yr2k5rk13.k2ry4r2ky4ry2rk13.k2r2y3k2w3k3yrk13.2k2ryk8wk2yr2k8.4k4rk10wk4r4k3.k7rkwkw\
k4wkwkwk7rk3.k3r3yk2wk6wk2wky5rk5.k3ryk2wkwk4wkwkWwk3yrk6.k4rk12w2Wk2y2rk7.k3rk5w4k3w2Wky2rk9.k2rk4wk4ok2w2Wk2rk9.k3rk3wk6ok3Wk3rk7.k3r2yk3wk4Ok3Wk2y2rk7.k2r4yk3w4k3Wk3y3rk5.k8rk2w\
6Wk2r3y3rk3.k9ry2kw3W2k9rk4.4k5r3y4k2y3r3k4rk7.3kr4y3r3y2rk3.4k10.kr2y5r2y3rk17.kry4rk2ry3rk17.k4r2k.k5rk17.k3rk4.2k2rk18.kr2k7.krk19.k10.k",trouble:"gus 68.2k29.k2W2k9.3k15.kw3Wk7\
.k3w3k12.kw3Wk5.2k3w4Wk4.k6.kw4Wk3.k5w5Wk.4k5.kw4Wk2.k6w5W6k5.kw4Wk2.17k6.kw4Wk2.4kw4kw7k6.kw4Wk.5kw4kw6k7.kw4Wk.18k6.kw4Wk.3k10w5k6.kw4W3k2ok9wk.4k5.kw3kWk4ok4w5Wk3.k7.k2mMk5Ok4w4\
Wk12.k2mMk5Ok4w4Wk12.k2mMk2O3k5w3Wk13.k2mM3k2.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk13.k2mMk4.k5w3Wk14.3k5.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk22.k5w3Wk23.8k",feathers:"gus 79.3k28.k2\
wWk26.k3w2Wk24.k2wh3Wk16.4k4.k2wh4Wk3.4k7.k3yYk2.k3wh4Wk2.k3bBk6.kycy2Y2k4wh5W2k3baBk6.k2ycyY2k4wh5W2k3baBk6.k2ycy2Yk4wh5Wk3ba2Bk6.k3yc2Yk4wh5Wk3ba2Bk6.k3ycyYk4wh5Wk2ba3Bk7.k3ycYk4\
wh5WkbBa2Bk8.k3ycYk4wh5Wkba3Bk9.k3yck4wh5WkBa2Bk11.k2ycYk3wh4WkBa2Bk12.k3ycYk2wh3WkbBa2Bk13.k2ycYk2wh3WkBa2Bk15.k2ycYkwh2WkbBaBk17.3kY6kB3k19.khk.khHk.khk21.kh2khH2khk22.kh2khH2khk\
23.khkhHkhk24.khkhHkhk25.k2hHhk27.khHk29.2k",hats:"gus 141.6k22.4k2wk3w4k17.k5wkyk4w2Wk14.2k5wk3yk3w3W2k11.k7w2ky2k3w5Wk10.k6wkykykyk2w5Wk9.k8wk3yk3w6Wk8.k9wkyk4w6Wk8.k10wk5w6Wk8.k\
16w6Wk8.k16w6Wk9.kw18kWk11.k14w4Wk12.k14w4Wk12.k18Bk12.k18Bk12.k15w4k12.k14ykBbBk13.15kBbBk27.kBkbBk27.kBbBk27.kBbkBk26.kB2kBk27.k2.k"},moby:{"spout-25":"moby 105.k6.k23.kak4.kak21\
.2k2a4k2a2k19.k2ak2a2w2ak2ak18.kak.ka2wak.2kak16.kak3.k2wk3.kak17.k4.k2wk4.k23.k2ak13.k9.a3.ak2ak4.a6.2kbk13.k2ak9.2k3bk13.k2ak8.k5bk12.8k5.k5bk10.2k8b2k2.k6bk8.2kb9a2b3k6bk7.k2b11\
a9bk7.k23bk7.k3b2k17bk7.k4b2k16bk8.k22bk9.2kb2Wk8W5bkbk10.kW3k12W2b2k12.k16Wk15.2k12W2k18.2k8W2k22.8k","krill-10":"moby 110.5k17.2k6.2kQ3qQ2k14.k2rk3.2k2qQ3qQ2q2k13.2krk.k4qQ3qQ4qk\
13.kr2k5qQ2qQ4qQqk10.4kr2k4qQ2qQ3q2Qqk9.k4r2qk7qQ3q3Qqk9.4k7qk5qQq3Qk12.k4q3k.3kqQ2q3Qk13.3kqk5.k2q5Qk16.k7.k2q4Qk24.kq4Qk25.k5Qk12.22k9.k22wk9.k15w5bk10.k15a5bk10.k15a5bk11.kaB3aB\
3aB4a4bk12.k3aB3aB3aB2a4bk13.k13a3bk15.k12a2bk17.2k10a2k19.k10bk20.k10bk21.10k","bottles-5":"moby 78.5k26.k3m2Mk25.k3m2Mk25.k3m2Mk25.k3m2Mk25.7k18.w6.k5nk17.3w5.k5nk18.w5.k7nk22.2k\
8nk20.k8n3Nk19.knl6n3Nk19.knl4c3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk19.knl2c2m3t2Nk19.knl4c3t2Nk19.knl2cmc3t2Nk19.knl4c3t2Nk15.a3.knl3cm3t2Nk3.a10.a.a2.knl4c3t2Nk2.a.a8.a3\
.a.knl4c3t2Nk.a3.a13.k8n3Nk19.k8n3Nk20.11k","clams-5":"moby 88.w20.6k4.3w16.3k2u2v2u3k2.w16.k5u2v5uk17.kv5u2v5uvk15.k2uv4u2v4uv2uk13.k3uv4u2v4uv3uk11.k5uv3u2v3uv5uk10.k5uv3u2v3uv5u\
k9.kuv4uv3u2v3uv4uvuk8.k2uv4uvu4kuv4uv2uk8.k3uv3uvk4wkv3uv3uk8.ku7k6w7kuk9.k6jk6wk6jk10.k6jk3w3Wk6jk10.kj5Qk2w4Wk5Qjk10.8k2w4W8k9.k8uk2w2Wk2u6vk8.k4uv4u4k3uvV4vk8.k4uv5uv5uvV4vk9.k\
4uv4uv5uV4vk11.k3uv4uv5uV3vk13.k3uv3uv4uV3vk15.2kuv3uv4uVv2k18.3k2uv3u3k23.6k",hats:"moby 174.4k27.k4yk26.ky2jyk25.ky4jyk24.ky4jyk23.ky6jyk17.3k2.ky5wjyk2.3k11.k3y2ky7wjy2k3yk10.ky\
2j3yw2kw2kwj3y2jyk9.ky6j3wk3w7jyk8.ky7j5w8jyk8.ky7jwjwjw8jyk8.ky6jw6jw6jyk7.ky5j2w8j2w5jyk6.ky4jw12jw4jyk6.k24jk6.k25jk4.k17y9Yk4.k17y9Yk5.26k",bath:"moby 169.6k25.k6yk23.k5c3yk21.\
ky5c4yk19.k4ywk5yk19.k4y2k6yk16.4k3y2k6yk15.k4ok10yk9.k5.k4ok9yk8.2kyk5.k3Ok9y3k5.k3yk6.4k12y5k4yk10.k19yk10.k10y2Y8yk9.k9y6Y6yk8.k9y8Y5yk8.k9y8Y5yk8.k10y7Y4yk9.k5y13Y3yk10.k2y16Yk\
yk11.k16Yk.k13.k14Yk14.3a3k3a3Y3a2k.2a10.2a3.3a3k3a2k.3a",thrown:"moby 142.u4.2k16.w12.6k2.w23.k5bk25.k5bk15.10k6b2k13.k3baba3bk5bk2yk11.k16bk3yk9.k2b2k13bk3yk8.k3b2k12bk5yk7.k16bk\
6yk7.3k4bW9bk4yYyk8.kW2k8W3bk5yYyk9.k11Wbk6y2Yk10.k9W2k7y2Yk11.10k7y3Yk11.w6.2k8y2Yk11.3w5k9y3Yk12.w14y3Yk14.k12y3Yk11.w4.k8y5Yk18.k3y8Yk20.2k3y4Y2k23.7k4.u",inside:"moby 139.4w3k2\
wk20.wk3wRkRk4wk17.2w2R2wkMk4w2Rw14.4w2RwRkMk2wk3R2w12.5w3RkWMk3wk2R4w9.6w2Rk2WMk3wk2R5w8.k6Rk3WMk3wWk5Rk8.k6Rk3WMk2w3Wk4Rk8.k5Rk4WMkw5Wk3Rk7.k5Rk5WMk6Wk4Rk6.k4Rk6WMk7Wk3Rk6.k5R6kM\
8k4Rk6.k3R8kM9k3Rk6.k2Rk18tk2Rk6.k3Rk16mk3Rk7.k3Rk15mk2Rk8.k3Rk14Mk3Rk8.k3Rqk12Mkq3Rk9.k2R2q12k2q2Rk11.kRq2w10Q2wqRk12.5w10Q5w13.4w10q4w15.3w10R3w18.w10kw",kinds:"moby 173.6k24.2k6\
r2k20.2k10r2k17.k5r4o5rk15.k3r10o3rk13.k3r4o4y4o3rk12.k2r3o8y3o2rk11.k2r3o3y4n3y3o2rk10.k2r2o2y8n2y2o2rk9.k2r2o2y3n4v3n2y2o2rk8.k2rko2y2nkv2k2vkn2y2okrk8.3ka2kn2ka2k.2ka2ky2ka2k8.k\
2ab2ak2ab2ak2ab2ak2abak7.ka5ba5ba5ba4bak6.k24bk6.k24bk7.k3b2a5b2a4b2a5bk7.k22Bk8.k22Bk8.k7Ba5Ba8Bk9.k20Bk11.2k16B2k14.2k12B2k18.12k"},brick:{"click-25":"brick 45.w3.w25.2k.w.w24.2k\
2ok6.2k18.k4ok3.3k2ok16.k5ok.wk6o2k13.k5ok2.w.k7ok11.k6ok2.w.k8ok9.k2o2t3ok2.w2.k8ok8.k2o2t3ok5.k6oOok8.k2o2t4ok4.k6o2Ok8.k2o2t4ok4.k5o3Ook6.k3o2t4ok3.k6o4Ok6.k3o2t5ok2.k6o4Ok6.k10\
oM2k6o5Ok7.k10ok7o4Ok8.k17o5Ok9.k15o5Ok10.k14o6Ok11.k12o6Ok13.k10o6Ok15.2k6o6O2k18.2k2o6O2k22.k7Ok23.k7Mk23.k7Ok23.k7Ok23.k7Ok24.7k","lump-5":"brick 151.3k28.k3ok27.k3ok16.k9.k5ok9\
.o2.3ko3k7.k3ok12.k7ok5.tk3ok11.ko4t4ok.2ktk.3k11.ko6t4ok4ok4.o8.k3o4t11ok12.k19ok11.k16o2O2ok10.k4o2k3o2k4o4Ook11.k3o2k3o2k2o7Ok10.k11o2Oo6Ok10.k14o6Ok10.k14o5Ok11.k7o12Ok11.k4o15\
Ok12.k2o15Ok14.ko14Ok16.ko12Ok18.3k7O3k22.7k","bricks-10":"brick 171.3k4.3k21.k3bk2.k2bBk20.k3b4k2bBk20.k9bBk20.12k19.k12yk18.k12yk18.k12Yk17.kq13k17.k13rk17.k13rk17.k13rk17.k13rk1\
7.k13Rk13.5k13R6k7.k5q13k6qk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11rk12rk6.k11Rk12Rk6.k11Rk12Rk7.11k.12k","cactus-5":"brick 78.4k27.k4qk26.kqy2qk26.k4qk25.kn4kNk23.k4ncn2Nk2.4k16.kn\
c4n2Nk.k4nk15.k6n2Nk.k2n2Nk9.4k2.k6n2Nk.knc2Nk8.k4nk.k4ncn2N3k2n2Nk8.k4nk.knc4n3N4n2Nk8.knc2nk.k6n3N4n2Nk8.k4n3k6n3N4n2Nk8.k11ncn3N4n2Nk8.k8nc4n2N7k9.k13n2Nk15.k8N5n2Nk16.19k15.k16\
tk14.k16tk15.k10o4Ok16.k10o4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k",hats:"brick 173.6k25.k2c2y2Yk24.k2c2y2Yk23.2k2c2y2Y2k21.k2y2c2y2Y2yk19.k3y2c2y2Y2yYk17.k2c2y2c2y2Y2y2Yk1\
5.ky2c2y2c2y2Y2y3Yk13.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk12.k2y2c2y2c2y2Y2y4Yk11.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk10.k7y2c2y2Y2y5Yk9.24k7.ky7c16yk6.k24yk6.k24yk6.k24Yk7.24k",thrown:"\
brick 86.k30.kyk28.k2yk28.k2yk27.k4yk25.k5yk2.3k20.k3ywy3k3yk8.14k2w6yk8.k12t2Okw5yk5.4wk12o2Okw5yk9.k12o2Ok5wk10.k3okok2okoko2Ok4wk11.k4ok4ok2o2Ok2w3yk5.5wk3okok2okoko2Ok3w2yk10.k\
12o2Ok4w2yk9.k5o4k3o2Okwy3w2yk8.k14Okw6yk4.4wk14Ok2y2k4yk7.k14Ok2yk.4k9.14kw2yk25.k5yk26.k3yk28.k2yk28.k2yk29.kyk30.k",museum:"brick 111.2k28.2k2c2k25.k6ck22.2k7ct2k18.2k5c2r3c2t2k\
15.k7c2r3c3tck12.2k8c2r4c4t2k9.k22tk7.k24tk7.24k9.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2t\
k2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk10.k2c2tk2.k2c2tk2.k2c2tk9.24k7.k24ck6.k24ck6.k24tk6.k24tk7.24k",glazes:"brick 107.10k21.k10bk21.k6w3Wk21.k5w3Wk2\
3.k4w3Wk23.k3w3Wk23.k5w3Wk21.k7w3Wk20.k7w4Wk18.k9w3Wk17.k10bW3Bk15.k11bW4Bk14.k12w4Wk14.k12w4Wk14.kwb5wb4w4Wk14.kwBb3wbBb3w4Wk14.k2wBbwbBwBbwb4Wk14.k3wBbB3wBb5Wk15.k3wB5wB4Wk16.k10\
w4Wk17.k8B4Wk19.k7B3Wk20.k6w4Wk21.k5w3Wk23.8k"},nimbo:{"drizzle-25":"nimbo 110.5k25.2kw4W2k22.k6w3Wk20.k8w3Wk16.3k9w4Wk14.k4W7w6W2k11.k6W5w9Wk9.kW5w16Wk7.k2W5wW2k4W2k8Wk6.k3W3w2W2k\
4W2k8Wk6.k11W2k11Wk6.k24Wk7.k22hk9.k20hk11.2k3h10k4hk14.3k10.4k48.a5.a5.a19.a5.a5.a18.a5.a5.a55.b5.b5.b19.b5.b5.b18.b5.b5.b","cookies-10":"nimbo 139.5k25.2k5t2k21.2k9t2k18.k13tk16.\
k2t3c4t2M4tk15.kt5c3t2M4tk14.k3t3c9tmtk13.k4t2M10tmk12.k5t2M10t2mk11.k15t2M2mk11.k10t2M3tM4k11.k10t2M2t2k4n2k9.k13tk8nk9.k3t2M6tk10nk8.k3t2M6tk8nwnk9.k9tk8n2wNnk8.k9tk7n2wn2Nk9.k2t\
2m3tmk2nw3n2w2n2Nk10.2kt5mk2n2wn2w2n3Nk12.2k4mk3n3w3n3Nk14.6k3nw3n3Nk20.k2n8Nk21.k2n6Nk23.2kn3N2k26.4k","plant-5":"nimbo 79.2k29.k2yk27.k4yk24.3k4y3k21.k2yky2myk2yk19.k4y4m4yk18.k4\
y4m4yk18.k4y4m4yk19.k4y2m4yk20.k10yk20.k10y3k16.4k3y2k3yk3N2k13.k4n3kNn3k4n2Nk11.k5l2nkNn2N4n3Nk10.k2n3l4nNnk8Nk11.k7nkNn2k5N2k13.k5n2kNnk.5k16.16k15.k16tk14.k16tk15.k10o4Ok16.k10o\
4Ok16.k10o4Ok16.k10o4Ok17.k8o4Ok18.k8o4Ok19.12k","pad-5":"nimbo 108.y2.y2.y25.2y.y.2y25.7y86.14k17.k14uk14.2k15uv2k11.k20vk9.k4v3w9v2r3vVk8.k4v3w9v2r3vVk8.k2v2w3W2w4v2b4v2yVk7.k3v2\
w3W2w4v2b4v2y2Vk6.k5v3w9v2n2v3Vk6.k5v3w9v2nv4Vk6.k20v4Vk6.k18v6Vk6.k16v8Vk5.k8v10k8Vk4.k7vk10.k7Vk4.k7vk10.k7Vk5.k5vk12.k5Vk7.2k2vk14.k2V2k10.2k16.2k",hats:"nimbo 42.12k19.k2H6j5k1\
8.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k2H6j5k18.k12rk18.k12rk18.k12rk15.4k8j8k11.k20jk10.k20jk11.20k15.kb7a4bk15.4k2b5a5b4k11.k20bk9.k22bk8.k6b3w4b3w7bk7.k6bw2k4bw2k7bk7.k6bw2k\
4bw2k7bk7.k23bk7.k9b4k9bk9.k21Bk10.2k17B2k13.17k",thrown:"nimbo 45.5k25.2k5W2k22.kW4w4Wk20.k7w4Wk19.k8w3Wk17.2kW8w4W3k13.k4W6w8W2k10.k6W4w11Wk8.k22Wk8.k23Wk6.k24Wk7.k8W6k9Wk7.k7Wk4\
n2Nk7Wk9.k6hk4n2Nk7hk10.k5hk4n2Nk5h2k12.6k4n2N6k19.k3n3Nk20.5k3n3N5k15.k8n8Nk15.k7n7Nk17.k6n6Nk19.k5n5Nk21.k4n4Nk23.k3n3Nk25.k2n2Nk27.knNk29.kNk30.k",retro:"nimbo 133.19k12.k2a3b8W\
3h3bk11.k2a3b6W3j2h4bk10.k2a3b6W3j2h3b2Bk9.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b6W3j2h3b3Bk8.k2a3b8W3h3b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a17b3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2\
a2b12w2Wb3Bk8.k2a2b2w10r2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w10h2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b2w7h3w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk8.k2a2b12w2Wb3Bk9.22k",skies:"nim\
bo 42.kyk23.k5.kyk5.k16.kyk3.5k3.kyk16.kyk.k5yk.kyk18.k.k7yk.k20.ky4c4yk20.ky5c5yk18.k2y6c5yk15.3k2y6c5yk14.k2yk2y5c4y5k13.3k4y2c3y2k3w2W2k13.k8yk7w2Wk13.k5y3k7w2Wk14.k2y2k4W5w4W2k\
13.2k17Wk12.k19Wk11.k20Wk10.k20Wk10.k20Wk10.k20Wk11.k8h5k5hk13.2k5hk5yk2h2k16.5k5y4k21.k5y2k19.a3.k8yk.a16.a2.k8yk2.a15.a4.3k4yk2.a23.k3yk26.k2y2k27.kyk"},nook:{"pies-10":"nook 74.\
w5.w5.w20.w5.w5.w19.w5.w5.w19.w5.w5.w18.w5.w5.w53.8k21.3k5c3t3k17.k6c2R2c3tmk15.k3c2R2c2R2c2Rt2mk13.kt3c2R2c2R2c2Rt3mk11.k4tc2R2c2R2t2Rt4mk9.k6t2R6t2Rt5mk8.k17t5mk8.24k7.k24Wk7.k18\
W5Hk7.k5hW4hW4hH2h4Hk9.k4hW4hW4hHh5Hk9.k4hW4hW4hHh4Hk11.k4hW3hW3hHh5Hk11.k4hW3hW3hHh4Hk13.k3hW3hW3h6Hk13.k12h4Hk15.16k","rings-25":"nook 105.14k17.k14tk16.k2t10m2Mk16.k2t10m2Mk16.k\
2t2m6c2m2Mk16.k2t2mc4mc2m2Mk16.k2t2m6c2m2Mk16.k2t3m4k3m2Mk16.k2t2mk4yk2m2Mk13.w2.k2tmk6ykm2Mk2.w10.w2.k2tk8yk2Mk2.w8.a.w2.ktk4y2r2yYykMk2.w.a6.a.w2.ktk3yrq2ry2YkMk2.w.a6.a.w2.ktk3y\
4ry2YkMk2.w.a6.a.w2.ktk3y4r3YkMk2.w.a6.a.w2.ktk4y2ry3YkMk2.w.a8.w2.k2tk2y6Yk2Mk2.w10.w2.k2tmky5Ykm2Mk2.w13.k2t2mk2y2Yk2m2Mk16.k2t3m4k3m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t10m2Mk16.k2t\
10m2Mk16.k2t10m2Mk17.14k","mats-5":"nook 136.6k5.6k14.k6ok3.k6ok13.k6ok3.k6ok13.k6ok3.k6ok13.k4r2Rk3.k4r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2R\
k3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk13.krq2r2Rk3.krq2r2Rk10.4k4r2R5k4r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2Rk9.k8r2Rk8r2R2k8.k10wk10w2k9.10kt10k2mk8.k3m3trtrtrtrtrtr3t2mk8.k2m18t3mk\
6.k3m3tm2tm2tm2tm2tm3t2mk6.k2m20t3mk4.k26Mk5.26k","garden-5":"nook 110.4k27.k4yk25.k6yk23.k3y2m3yk18.3k.k3y2m3yk.3k13.k3q2k3y2m3y2k3bk11.k5q2k6y2k5bk9.k3qw3q2k4y2k3bw3bk8.k2q3w2qk.\
4k.k2b3w2bk8.k3qw3qk.k2Nk.k3bw3bk9.k5qk2.k2Nk2.k5bk11.k3qk3.k2Nk.3k3bk13.3k.k2.k2N2k2n4k14.kN2knk.k2Nk4nkNk14.kNk3n2k2N2k2n2kNk14.kN2knk.k2Nk.2k.kNk11.24k7.k24tk6.k24tk6.k20o4Ok6.k\
20o4Ok6.k20o4Ok6.k24Ok6.k24Ok7.24k",hats:"nook 43.10k21.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k2H5j4k20.k10rk20.k10rk18.3k7j6k15.k16jk14.k16jk15.16k16.2k8h4H2k15.k10h6Hk12.2k12h6\
H2k9.k14h8Hk7.k16h8Hk7.24k10.k14w4Wk12.k6w6k2w4Wk12.k6wk2wk4w4Wk12.k6wk2wk4w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk12.k6w6k2w4Wk13.18k",thrown:"nook 145.k30.kRk27.2kr2R2k24.k4r3\
Rk22.k5r4Rk19.2k6r5R2k16.k9r6Rk14.kr15kRk8.5a.k11w4Wk15.k11w4Wk15.k4w7j4Wk15.k4w7j4Wk8.6w.k4wj2wj2wj4Wk15.k4wjwkjwkj4Wk15.k4wj2wj2wj4Wk15.k4w7j4Wk9.5a.k4w7j4Wk15.k4w7j4Wk15.k3wk7jk\
3Wk16.3kH7kH3k18.kHk7.kHk19.kHk7.kHk18.kHk9.kHk18.k11.k",shell:"nook 164.24k7.k24hk6.k2h2rh2yh2n14hk6.k2h2rh2yh2n14hk6.k24hk6.k22j3k6.k22j3k6.k22j3k6.k3j2l17j3k6.k4j2l16j3k6.k5j2l8\
j2h5j3k6.k6j2l7j2h5j3k6.k5j2l15j3k6.k4j2l10j3w3j3k6.k3j2l4j6lj3w3j3k6.k9j6lj3w3j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k6.k22j3k7.24k",painted:"nook 109.6k25.k6hk7.2k14.kh6khk5.kmMk8.18k\
2.kmMk7.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k14n4N2kmMk8.k4W2n3Wn8WkmMk10.4k2n3kn9kmMk10.k2wk2nk2wk3w4W2kmMk10.k2wk2nk6w4WkmMk11.k3w2kr3y3b4W4k11.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk\
3nNk10.k3w3r3y3b3Wk3nNk10.k3w3r3y3b3Wk3nNk10.k12w3Wk3nNk10.k12w4W4k11.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk14.k2W10h4Hk15.16k"},unknown:{unknown:"finds 143.2k29.k2yk28.k2yk\
27.k4yk26.kyc2yk25.k2yc2yYk16.9kyc3yY9k7.k9yc14yk7.k2y6c13yYk9.k18y2Yk11.k16y2Yk13.k14y2Yk15.k12y2Yk16.k12y2Yk16.k12y2Yk15.k14y2Yk14.k14y2Yk14.k7y2Y5y2Yk13.k6y2Y2k2Y4y2Yk12.k4y2Y2k\
2.2k2Y2y2Yk12.k2y2Y2k6.2k4Yk13.4k10.4k"}};var N=40,ART=32,AT2=(N-ART)/2,EDGE="#1b1524",RIM={bronze:["#ffc79c","#cd7f4f","#84482e"],silver:["#ffffff","#b9c4de","#6f7a9b"],gold:["#fff3b0","#ffc93f","#c07a1c"],none:["#6a7085",
"#4b5064","#353946"]},LATER="#2b2f3d",own2=(o,k)=>o&&Object.hasOwn(o,k)?o[k]:void 0,find=(pack,id3)=>own2(own2(ICONS,pack),id3)||own2(ICONS.shared,id3);var rgb=hex2=>[1,3,5].map(i=>parseInt(hex2.slice(i,i+2),16)),hex=l=>"#"+l.map(v=>Math.round(v).toString(16).padStart(2,"0")).join(""),mix=(a,b,k)=>{let[x,y]=[rgb(a),rgb(b)];return hex(
x.map((v,i)=>v+(y[i]-v)*k))},grey=c=>{let[r,g,b]=rgb(c),l=.2+(r*.3+g*.59+b*.11)/255*.36;return hex([235,240,255].map(v=>l*v))};function drawing(runs4){let key=[],px=[];for(let[,n,c]of runs4.
matchAll(/(\d*)(\D)/g))for(let i=0;i<(+n||1);i++)key.push(c);for(let i=0;i<ART*ART;i++){let c=key[i]||".";if(c!=="k"){px.push(c==="."?"":COLOURS[c]);continue}let beside4=[i+1,i+ART,
i-1,i-ART].map(j=>key[j]).find(x=>x&&x!=="."&&x!=="k");px.push(beside4?mix(EDGE,COLOURS[beside4],.16):EDGE)}return px}function badge(pack,id3,metal=!0){let found=find(pack,id3)||ICONS.
unknown.unknown,at4=found.indexOf(" "),gold=found[at4+1]==="*",got=!!metal,rim=RIM[got?own2(RIM,metal)&&metal||(gold?"gold":"silver"):"none"],enamel=got?ENAMEL[found.slice(0,at4)]:
LATER,art=drawing(found.slice(at4+(gold?2:1))),mine=!!own2(own2(ICONS,pack),id3),mid=(N-1)/2,[light2,dark2]=[mix(enamel,"#ffffff",got?.16:.07),mix(enamel,"#000000",.4)],px=Array.from(
{length:N*N},(_,i)=>{let x=i%N,y=i/N|0,[dx,dy]=[x-mid,y-mid],far=mine?Math.max(Math.abs(dx),Math.abs(dx)*.5+Math.abs(dy)*.92)*1.06:Math.hypot(dx,dy),deep=N/2-far,side=dx+dy,drawn4=art[(y-
AT2)*ART+x-AT2];return x>=AT2&&y>=AT2&&x<N-AT2&&y<N-AT2&&drawn4?got?drawn4:grey(drawn4):deep<.3?"":deep<1.4?EDGE:deep<2.5?side<-3?rim[0]:side>6?rim[2]:rim[1]:deep<3.6?rim[1]:deep<4.6?
side<-3?rim[2]:side>6?rim[0]:rim[1]:deep<5.6?dark2:side<-5?light2:enamel});return{w:N,h:N,px}}function draw(pack,id3,metal){let{px}=badge(pack,id3,metal),paths=new Map;for(let y=0;y<
N;y++)for(let x=0,w;x<N;x+=w){let c=px[y*N+x];for(w=1;x+w<N&&px[y*N+x+w]===c;)w++;c&&paths.set(c,`${paths.get(c)||""}M${x} ${y}h${w}v1h-${w}z`)}let body=[...paths].map(([c,d])=>`<p\
ath fill="${c}" d="${d}"/>`).join("");return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 ${N} ${N}" shape-r\
endering="crispEdges">${body}</svg>`)}`}var made3=new Map;function icon(pack,id3,metal=!0){let key=`${pack}:${id3}:${metal||""}`;return made3.has(key)||made3.set(key,draw(pack,id3,
metal)),made3.get(key)}var ROWS=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],INK3={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},N2=ROWS.
length,COIN={w:N2,h:N2,px:[...ROWS.join("")].map(c=>INK3[c]||null)},coinIcon=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22\
" viewBox="-1 -1 ${N2+2} ${N2+2}" shape-rendering="crispEdges">${COIN.px.map((c,i)=>c?`<path fill="${c}" d="M${i%N2} ${Math.floor(i/N2)}h1v1h-1z"/>`:"").join("")}</svg>`)}`;var SAID={moment:"hm",thinking:"hm",writing:"scribble",tool:"key",subagents:"hm",calling:"call",thanks:"happy",compacting:"rustle",waiting:"call",done:"happy",failed:"sad",asleep:"\
snore",bedtime:"yawn",waking:"yawn",tap:"laugh",tickle:"laugh",drag:"effort",shaken:"scared",woozy:"hm",kick:"effort",hungry:"tummy",full:"happy",growing:"levelup",hello:"hello",meet:"\
hello",goodbye:"hello",give:"pop",take:"effort",coin:"coin",party:"happy",scared:"scared",faint:"sad",revive:"effort",leap:"effort",hero:"call",slip:"slide",shout:"call",snubbed:"a\
ngry",wet:"angry",robbed:"sad",peek:"hm",pour:"splash",block:"angry",snip:"clink",music:"part",fly:"flap",swim:"bubbles",work:"scribble",read:"page",sleep:"snore",happy:"happy",sad:"\
sad",fall:"scared",jump:"effort",wave:"hello",eat:"gulp",chase:"angry",hide:"scared",stomp:"thump"},SILENT=["idle","quiet","ready","sing","mind","nod","listen","air","land"],SOFT=[
"idle","quiet","thinking","writing","tool","subagents","compacting","asleep","moment"],PACES=["walk","run","carry","sneak","flee","chase"],MOVED={hop:[[0,"hop"],[.5,"step"]],spin:[
[0,"whoosh"],[.95,"step"]],fall:[[.45,"thump"]],munch:[[.25,"gulp"],[.75,"gulp"]]};function auto(shots,{name:name2,also=[],floor,heavy:heavy3=!1}){let out={},n=shots.length,set=(i,what2)=>out[(i%
n+n)%n]??=what2,word3=SAID[name2]??SAID[also.find(s=>SAID[s])]??(PACES.includes(name2)||SILENT.includes(name2)?"":"hm");if(word3){let differs=shots.map(s=>s.mouth.reduce((sum2,c,i)=>sum2+
(c!==shots[0].mouth[i]),0)),most=Math.max(...differs);set(most>2?differs.indexOf(most):0,word3)}if(["fly","swim","walk","run","carry"].includes(name2))return out;let up=shots.map(s=>s.
bottom<floor-2);if(up.includes(!0)&&up.includes(!1))for(let i=0;i<n;i++)up[i]&&!up[(i+n-1)%n]&&set(i,"hop"),!up[i]&&up[(i+n-1)%n]&&set(i,heavy3?"thump":"step");else if(PACES.includes(
name2)){let low=shots.map(s=>s.top),down2=low.flatMap((y,i)=>y>low[(i+n-1)%n]&&y>=low[(i+1)%n]?[i]:[]);for(let i of down2.length?down2:n>1?[0,n>>1]:[0])set(i,"step")}return out}function moved(state,move,frames2){
let out={};SAID[state]&&state!=="eat"&&(out[state==="music"?0:2]=SAID[state]);for(let[t,what2]of MOVED[move]||[])out[Math.round(t*(frames2-1))]??=what2;return out}var shifted=(k,pitch,speed)=>{
let up=2**(pitch/12);return{...k,chip:(at4,d,f,o)=>k.chip(at4/speed,d/speed,Array.isArray(f)?f.map(([t,x])=>[t,x*up]):f*up,o)}},voiceFor=id3=>{let l=Object.keys(VOICES);return l[[...id3].
reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7)%l.length]};function speech(id3,{voice:voice2=voiceFor(id3),pitch=0,speed=1,plays="voice",enters:enters2}={}){let v=VOICES[voice2],key=`${v?
voice2:"none"}/${pitch}/${speed}/${plays}`;if(!v)return{key,plays,enters:enters2,make:{},words:[]};let say2=(w,p=pitch,s=speed)=>k=>v.make[w](shifted(k,p,s));return{key,plays,enters:enters2,
voice:voice2,hello:"hello",little:"little",tone:v.tone+pitch,sing:v.sing,make:{...Object.fromEntries(WORDS.map(w=>[w,say2(w)])),little:say2("happy",pitch+7,speed*1.35)}}}var TALKS=/^(happy|done|tap-)/,TALK=24,GOES=/^(walking|rolling|jumping)$/,Little=class{constructor(world,pet,{look:look2=0,x=pet.x,surface=pet.key,sink=1,below=!1,watch:watch2=null}={}){
Object.assign(this,{world,pet,pack:pet.pack.little,look:look2,x,surface,sink,below,watch:watch2,side:0,pace:1,lift:0,back:0,size:1,dir:-1,state:"resting",opts:{},left:1/0,f:0,seen:-1,
start:now(),moves:[],alive:!0,done:null}),this.canvas=el("canvas","pxm-little",world.layer),this.canvas.onclick=()=>{world.touched=now(),this.onclick?this.onclick():this.lift===0&&
!this.leaving&&this.hop()},world.littles.add(this)}get cell(){return cellOf(this.world.unit,this.pack.scale)}get ground(){return this.world.surface(this.surface)}set(state,opts={},loops=1/0){
return this.done?.(),this.done=null,Object.assign(this,{state,opts,start:now(),seen:-1,left:loops===1/0?1/0:loops*this.pack.total(this.look,state)}),this}play(state,loops=1,opts){return this.
set(state,opts,loops),new Promise(ok=>{this.done=ok})}tempo(pace){let t=now();this.start=t-(t-this.start)*this.pace/pace,this.pace=pace}over(ms,fn2){return new Promise(ok=>{this.moves.
push({t0:now(),ms:this.world.still?1:ms,fn:fn2,ok}),this.world.wake?.()})}get aside(){return!this.below&&!this.lift&&!!this.ground&&!this.world.still}get nearer(){return this.world.
nearer(this.ground,this.x)}past(side){let s=this.ground,p=this.pack;return side>0?s.x1+p.w*this.cell:s.x0-p.w*this.cell}async scurry(x){let a=this.x,ms=Math.abs(x-a)/(this.pack.speed*
this.cell)*1e3;this.dir=x>a?1:-1,this.pace=clamp(ms/1500,1,4),this.set(this.pack.rolls?"rolling":"walking"),this.canvas.classList.add("pxm-back"),this.way=[a,x],await this.over(Math.
min(1500,ms),t=>{this.x=lerp(...this.way,t)}),this.canvas.classList.remove("pxm-back"),this.pace=1}ledge(side){return this.world.ledge(this.ground,side)}async leap(side,out){let s=this.
ground,p=this.pack,a=side>0?s.x1-6:s.x0+6,b=a+side*46*this.world.unit,deep=this.world.bottom(b)-s.y+p.h*this.cell,ms=clamp(260+Math.sqrt(deep)*26,420,1e3);this.dir=out?side:-side,this.
set("jumping"),this.sink=0,await this.over(ms,k=>{let t=out?k:1-k;this.x=lerp(a,b,t),this.lift=26*this.world.unit*hill(Math.min(1,t*1.6))-deep*Math.max(0,t*1.25-.25)**2}),out||(this.
lift=0)}async rise(from=0){if(!this.aside||this.sink!==1)return this.up();let x=this.x,side=from||this.nearer;if(this.ledge(side)){await this.leap(side,!1),await this.scurry(x),this.
set("resting");return}this.x=this.past(side),this.side=side,this.sink=0,await this.scurry(x),this.side=0,this.set("resting")}async duck(to=0){if(!this.aside||this.sink)return this.
under();let side=this.side||to||this.nearer;if(!this.side&&this.ledge(side)){await this.scurry(side>0?this.ground.x1-6:this.ground.x0+6),this.ground&&await this.leap(side,!0),this.
lift=0,this.sink=1;return}this.side=side,await this.scurry(this.past(side)),this.sink=1,this.side=0}up(){let a=this.sink;return this.over(300,t=>{this.sink=lerp(a,0,t)})}under(){let a=this.
sink;return this.over(300,t=>{this.sink=lerp(a,1,t)})}async walk(x,state="walking",opts){let a=this.x,far=Math.abs(x-a);far<3||(this.dir=x>a?1:-1,this.set(state,opts),this.way=[a,x],
await this.over(far/(this.pack.speed*this.cell)*1e3,t=>{this.x=lerp(...this.way,t)}),this.set("resting"))}async jump(x,lift=0,high2=30){let a=this.x,b=this.lift;Math.abs(x-a)>4&&(this.
dir=x>a?1:-1),this.set("jumping"),this.world.sounds.effect("hop",{x:a,loud:.35,pitch:1.5}),this.way=[a,x],await this.over(420,t=>{this.x=lerp(...this.way,t),this.lift=lerp(b,lift,t)+
high2*hill(t)}),this.set("resting")}async hop(high2=22){let was=this.state,o=this.opts,b=this.lift;this.set("happy"),await this.over(420,t=>{this.lift=b+high2*hill(t)}),this.state===
"happy"&&this.set(was,o)}async leave(){if(this.leaving)return;this.leaving=!0,this.moves=[];let b=this.lift;b&&await this.over(260,t=>{this.lift=b*(1-t*t)}),await this.duck(this.on),
this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.canvas.remove()}step(t){if(this.moves.length){let l=this.moves;this.moves=[];for(let m of l){let k2=Math.min(
1,(t-m.t0)/m.ms);m.fn(k2),k2<1?this.moves.push(m):m.ok()}}if(!this.alive)return;let p=this.pack,f=this.world.still?20:Math.max(0,Math.floor((t-this.start)/1e3*p.fps*this.pace)),k=this.
cell*this.size,s=this.ground,c=this.canvas.style;if(f>=this.left){let d=this.done;this.done=null,this.left=1/0,this.set("resting"),d?.();return}if(this.watch&&!GOES.test(this.state)&&
(this.dir=towards(this.watch(),this.x,this.dir,6*this.world.unit)),f!==this.seen||k!==this.wide||this.dir!==this.drawn){let calls=Math.min(3,Math.floor(f/TALK)+1);TALKS.test(this.state)&&
(this.seen<0||Math.floor(this.seen/TALK)+1<calls)&&this.world.sounds.small(this),this.seen=f,this.wide=k,this.drawn=this.dir;let pic2=p.draw(this.look,this.state,f,{dir:this.dir,like:this.
pet.player?.dress,...this.opts});paint(this.canvas,pic2.w,pic2.h,pic2.px),c.width=pic2.w*k+"px",this.flip=pic2.flip}if(!s){c.visibility="hidden";return}let low=ease(this.sink)*p.feet.
y*k,deep=this.lift<0?this.world.behind(this.x,s.y-this.lift):0;c.visibility=this.sink>=1?"hidden":"",c.transform=`translate(${crisp(this.x-p.feet.x*k)}px,${crisp(s.y-p.feet.y*k-this.
lift-this.back+low)}px)${this.flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,c.clipPath=cutAt({left:this.x-(this.flip?p.w-p.feet.x:p.feet.x)*k,wide:p.w*k,side:this.side,edge:this.
side>0?s.x1:s.x0,flip:this.flip,low:low+deep&&Math.max(0,(p.h-p.feet.y)*k+low+deep)})}},Crew=class{constructor(world){this.world=world,this.jobs=new Map,this.trail=new WeakMap}sync(ids2){
let w=this.world,pet=w.pets[0];for(let[id3,l]of this.jobs)(!pet||!ids2.includes(id3)||l.pet!==pet)&&(this.jobs.delete(id3),this.home(l));if(pet){for(let id3 of ids2)if(!this.jobs.has(
id3)){let slots=[...this.jobs.values()].map(l2=>l2.slot),slot=0;for(;slots.includes(slot);)slot++;let l=new Little(w,pet,{look:w.nextLook()});l.slot=slot,l.on=this.trail.get(pet)?.
dir?-this.trail.get(pet).dir:slot%2?-1:1,l.x=pet.x+l.on*1e4,this.jobs.set(id3,l),l.due=!0}this.jobs.size&&w.most(pet,"crew",this.jobs.size)}}async home(l){l.busy=!0,l.state==="walk\
ing"&&this.stop(l),await l.play("done"),await new Promise(ok=>setTimeout(ok,(l.slot||0)*160)),await l.leave()}friend(pet,x){let l=new Little(this.world,pet,{look:this.world.nextLook(),
x,below:!0});return l.slot=this.jobs.size,l.on=x<pet.x?-1:1,l.friend=now()+6e4,this.jobs.set("friend"+l.friend,l),l}places(pet){let s=pet.ground,l=[...this.jobs.values()].filter(q=>q.
pet===pet),at4=new Map;if(!s||!l.length)return at4;let gap=l[0].pack.gap*l[0].cell,a=s.x0+gap/2,b=s.x1-gap/2,far=i=>pet.half+gap*(i+.7),rows2=new Map([-1,1].map(d=>[d,l.filter(q=>q.
on===d).sort((q,r)=>(q.x-r.x)*d)])),fits2=(d,i)=>d>0?pet.x+far(i)<=b:pet.x-far(i)>=a;if(!this.trail.get(pet)?.dir)for(let d of[-1,1])for(let[mine,other2]=[rows2.get(d),rows2.get(-d)];mine.
length&&!fits2(d,mine.length-1)&&fits2(-d,other2.length);){let q=mine.pop();q.on=-d,other2.push(q)}for(let d of[-1,1])rows2.get(d).forEach((q,i)=>at4.set(q,clamp(pet.x+d*far(i),a,b)));
return at4}going(pet,dt){let w=this.trail.get(pet),v=w&&w.key===pet.key?pet.x-w.x:0;return!w||w.key!==pet.key?(this.trail.set(pet,{key:pet.key,x:pet.x,way:0,dir:0,speed:0,rest:0}),
0):(w.x=pet.x,Math.abs(v)<.05?(w.rest+=dt,w.rest>.25&&(w.dir=w.way=w.speed=0)):(w.rest=0,w.way=Math.sign(v)===Math.sign(w.way)?w.way+v:v,w.speed=Math.abs(v)/dt,Math.abs(w.way)>5*this.
world.unit&&(w.dir=Math.sign(v))),w.dir)}step(t){let dt=clamp((t-(this.t??t))/1e3,.001,.1);this.t=t;for(let pet of new Set([...this.jobs.values()].map(l=>l.pet)))this.follow(pet,dt,
t)}follow(pet,dt,t){let u=this.world.unit,out=!pet.on||pet.held||pet.air||pet.roof||pet.sink,dir=this.going(pet,dt),s=pet.ground;if(dir&&!out){for(let l of this.jobs.values())if(l.
pet===pet&&l.on===dir){let back3=pet.x-dir*(pet.half+l.pack.gap*l.cell*.7);back3>=s.x0&&back3<=s.x1&&(l.on=-dir)}}let at4=this.places(pet);for(let[id3,l]of this.jobs){if(l.pet!==pet)
continue;if(l.friend&&t>l.friend){this.jobs.delete(id3),this.home(l);continue}if(l.due){if(pet.side)continue;l.due=!1,l.surface=pet.key,l.x=at4.get(l)??pet.x,l.rise(l.on)}if(l.busy||
l.moves.length)continue;if(l.surface!==pet.key&&pet.on&&!pet.roof){l.busy=!0,l.duck().then(()=>(l.surface=pet.key,l.x=this.places(pet).get(l)??l.x,l.rise(l.on))).then(()=>{l.busy=!1});
continue}if(out||!at4.has(l)){l.state==="walking"&&this.stop(l);continue}let left2=at4.get(l)-l.x,far=Math.abs(left2),way=Math.sign(left2);if(this.world.still)l.x=at4.get(l);else if(far>
(l.state==="walking"?1:dir?4:l.friend?24:10)){let own3=l.pack.speed*l.cell,clear=pet.half+l.pack.gap*l.cell*.5,past=(l.x-pet.x)*l.on,round5=past<clear,v=Math.max(own3,(this.trail.get(
pet).speed||0)*1.15,round5?own3*3.5:Math.min(far*3,own3*3));l.state!=="walking"&&l.set("walking"),l.dir=way,l.tempo(clamp(v/own3,1,3)),l.x+=way*Math.min(far,v*dt),l.back=round5?4*u*
hill(clamp((past+clear)/(2*clear),0,1)):0,l.canvas.classList.toggle("pxm-back",round5);continue}if(l.state==="walking"&&this.stop(l),dir)continue;l.dir=pet.x>l.x?1:-1;let want=l.friend?
"resting":"working";l.state!==want&&l.state!=="happy"&&l.set(want)}}stop(l){l.tempo(1),l.back=0,l.canvas.classList.remove("pxm-back"),l.set("resting")}};var LONGEST=45e3,GROUND=4;function runner({pics,mixed,has:has7}){let ok=(is2,pet,them)=>{let w=pet.world,s=pet.ground,d=new Date,other2=Array.isArray(them)?them[0]:them,q=other2?.pet||
other2;if(!is2)return!0;if(is2.level&&pet.level<is2.level||is2.wears&&!has(pet.wears,[is2.wears])||is2.here&&!w.pets.some(p=>p.pack.id===is2.here&&p!==pet&&!p.gone)||is2.mood&&(q?w.
together.tie(pet.id,q.id)||"neither":"")!==is2.mood)return!1;if(is2.hour){let[a,b]=is2.hour,h=d.getHours();if(a<=b?h<a||h>=b:h<a&&h>=b)return!1}return is2.season&&!SEASONS[is2.season].
is(d)||is2.room&&(pet.dir>0?s.x1-pet.x:pet.x-s.x0)-pet.half<is2.room*w.unit?!1:is2.chance===void 0||Math.random()<is2.chance};async function run2(s,steps3,me,them){let guest2=g=>g?.
pet?g:null,mine={pet:guest2(me)?.pet||me||s.pet,guest:guest2(me)},others2=(Array.isArray(them)?them:them?[them]:[]).map(g=>({pet:guest2(g)?.pet||g,guest:guest2(g)})),starts=new Map(
[mine,...others2].map(a=>[a,a.pet.x])),end=now()+LONGEST,u=s.u,tell=(a,fn2)=>a.guest?s._(a.guest.do(fn2,15e3)):a.pet===s.pet?s._(fn2(a.pet)):s._(),each=(x,fn2)=>x.who==="them"?s.all(
others2.map((a,i)=>tell(a,p=>fn2(p,a,i)))):tell(mine,p=>fn2(p,mine,0)),facing2=a=>a===mine?[...others2].sort((p,q)=>Math.abs(p.pet.x-a.pet.x)-Math.abs(q.pet.x-a.pet.x))[0]?.pet:mine.
pet,spot2=(to,a,i=0)=>{let p=a.pet,[x0,x1]=p.range();if(typeof to=="number")return p.x+p.dir*to*u;if(to==="left")return x0;if(to==="right")return x1;if(to==="middle")return(x0+x1)/
2;if(to==="start")return starts.get(a);let q=/them$/.test(to)?facing2(a):mine.pet;if(!q)return p.x;if(to.startsWith("on-"))return q.x;let side=(p.x<q.x?-1:1)*(to.startsWith("past-")?
-1:1)*(i%2?-1:1),gap=(p.half+q.half)*.95+(i>>1)*p.half*1.8,x=q.x+side*gap;return x<x0-2||x>x1+2?clamp(q.x-side*gap,x0,x1):x},down2=async p=>{p.air&&await p.fall(0,0,p.hopped||null),
p.gone&&await p.rise()},look2=(p,x)=>{Math.abs(x-p.x)>4&&(p.dir=x>p.x?1:-1)},anim=(x,p,a)=>{let own3=a===mine&&has7(x.what),id3=own3||p.pack.anims[x.what]&&!p.pack.states[x.what]&&
a!==mine?x.what:p.pick(p.pack.states[x.what]?x.what:x.or||"moment");return x.move&&a===mine?mixed(own3?x.what:id3,x.move):id3},leap=async(x,p,a,i)=>{let on2=typeof x.to=="string"&&
x.to.startsWith("on-"),key=p.on||p.hopped||p.key,from2=[p.x,p.y],q=on2&&(x.to==="on-me"?mine.pet:facing2(a)),high2=(x.high||26)*u,to=x.to===void 0?p.x:clamp(spot2(x.to,a,i),...p.range(
p.world.surface(key)||p.ground)),floor=p.world.surface(key)?.y??p.ground.y,y=q?q.y-(q.pack.body.h-(q.pack.body.over||0))*q.cell*.9:x.to===void 0?p.y:floor,air=p.air&&x.to===void 0;
if(await p.away(),look2(p,to),p.air=!0,p.on="",p.hopped=key,p.jumps=p.pick("air"),p.loop(p.jumps),p.world.sounds.cue(p,"hop"),await p.over(clamp(240+Math.sqrt(high2)*34,320,900),t=>{
p.x=lerp(from2[0],to,t),p.y=lerp(from2[1],y,t)-high2*hill(t)}),q||air){p.loop(p.pick("quiet"));return}p.land(p.world.surface(key)||p.fallback(),to),await p.touch()},from=(p,where)=>{
let h=p.pack.body.h*p.cell;return where==="head"?[p.x,p.y-h]:where==="feet"?[p.x,p.y-GROUND]:where==="front"?[p.x+p.dir*p.reach,p.y-h*.4]:[p.x,p.y-h*.5]},DO={wait:x=>s.wait(x.ms),play:x=>each(
x,async(p,a)=>{p.gone&&await p.rise();for(let i=0;i<(x.times||1);i++)await p.play(anim(x,p,a),{rate:x.rate||1})}),keep:x=>each(x,async(p,a)=>{await p.away(),p.loop(anim(x,p,a),{rate:x.
rate||1})}),walk:x=>each(x,async(p,a,i)=>{await down2(p),await p.walk(spot2(x.to,a,i),"walk"),p.rest()}),run:x=>each(x,async(p,a,i)=>{await down2(p),await p.walk(spot2(x.to,a,i),"r\
un"),p.rest()}),jump:x=>each(x,(p,a,i)=>leap(x,p,a,i)),fly:x=>each(x,async(p,a,i)=>{if(!p.flies||String(x.to).startsWith("on-"))return leap({...x,high:60},p,a,i);let key=p.on||p.hopped||
p.key,to=clamp(spot2(x.to,a,i),...p.range(p.world.surface(key)||p.ground));await p.flap(to,(p.world.surface(key)||p.ground).y),p.land(p.world.surface(key)||p.fallback(),to),await p.
touch()}),leave:x=>each(x,async p=>p.gone?void 0:(await down2(p),p.duck())),return:x=>each(x,p=>p.gone?p.rise():void 0),turn:x=>each(x,(p,a)=>{if(x.to==="round")p.dir=-p.dir;else if(x.
to==="left"||x.to==="right")p.dir=x.to==="left"?-1:1;else{let q=x.to==="me"?mine.pet:facing2(a);q&&look2(p,q.x)}}),say:x=>{let say2=p=>p.say(Array.isArray(x.text)?one(x.text):x.text,
null,x.ms||2600);for(let a of x.who==="them"?others2.slice(0,1):[mine])say2(a.pet);return s._()},burst:x=>{for(let a of x.who==="them"?others2:[mine])s.burst(...from(a.pet,x.from||
"middle"),x.colours,x.count||16,(x.far||45)*u,2*u);return s._()},throw:async x=>{let pic2=pics[x.picture];await s.all((x.who==="them"?others2:[mine]).map(async a=>{for(let i=0;i<(x.
count||1);i++){let p=a.pet,q=x.at==="them"?facing2(a):x.at==="me"?mine.pet:null;q&&look2(p,q.x);let[x0,y0]=from(p,"front"),far=90*u,[x1,y1]=q?from(q,"middle"):x.at==="up"?[p.x,p.y-
p.high-far]:[clamp(p.x+p.dir*far*1.6,p.view.x0+8,p.view.x1-8),p.y];tell(a,z=>z.play(z.pick("kick"),{rate:1.6})),await s.wait(200);let it=s.prop(pic2,x0,y0);await fly2(480,t=>it.at(
lerp(x0,x1,t),lerp(y0,y1,t)-(x.at==="up"?0:46*u*hill(t))+it.h/2*(q?1:0))),x.at==="ahead"||!x.at?s.wait(700).then(()=>it.down()):it.away(120)}}))},show:x=>{for(let a of x.who==="the\
m"?others2:[mine]){let p=a.pet,g=p.world.surface(p.on)||p.ground,side=x.at==="behind"?-1:1,px=x.at==="left"?g.x0+24*u:x.at==="right"?g.x1-24*u:x.at==="middle"?(g.x0+g.x1)/2:x.at===
"front"||x.at==="behind"?p.x+p.dir*side*(p.reach+6*u):p.x,it=s.prop(pics[x.picture],px,x.at==="above"?p.y-p.high-6*u:p.air?p.y:g.y),lies2=x.at!=="above"&&!p.air;lies2&&it.up(),x.ms&&
setTimeout(()=>lies2?it.down():it.away(),s.still?300:x.ms)}return s._()},sound:x=>{let by=x.who==="them"?others2[0]?.pet:mine.pet;return by&&s.world.sounds.effect(x.what,{by,loud:x.
loud??.8,pitch:x.pitch}),s._()},shake:x=>(s.shake(x.force?x.force*1.5:5),s._()),dark:x=>(s.shade(x.how),s._()),grow:x=>each(x,p=>{let a=p.size;return p.over(x.ms??400,t=>{p.size=lerp(
a,x.size,t*t*(3-2*t))})}),little:async x=>{let p=mine.pet,n=x.count||1,l=Array.from({length:n},(_,i)=>{let side=i%2?-1:1,q=new Little(s.world,p,{surface:p.key,look:s.world.nextLook(),
x:clamp(p.x+side*(p.half+(14+18*(i>>1))*u),...p.range())});return s.extras.add(q),q.onclick=()=>q.set("happy",{},1),q});await s.all(l.map(q=>q.rise()));for(let q of l)q.set(x.act||
"happy");await s.wait(x.ms||3e3);for(let q of l)q.alive&&q.leave()},everybody:x=>s.everybody(x.what),repeat:async x=>{for(let i=0;i<x.times;i++)await go(x.steps)},all:x=>s.all(x.steps.
map(y=>go([y]))),"one-of":x=>go(one(x.lists)),if:x=>ok(x.is,mine.pet,others2[0]?.pet)?go(x.then):go(x.else||[])},fly2=(ms,fn2)=>s._(new Promise(done2=>{let t0=now();s.tick(t=>{let k=s.
still?1:clamp((t-t0)/ms,0,1);return fn2(k),k<1?!0:(done2(),!1)})})),go=async l=>{for(let x of l){if(now()>end)return;await s._(DO[x.do](x))}};await s._(Promise.race([go(steps3),s.wait(
LONGEST)])),s.shade(0)}return run2.ok=ok,run2}var STAND={idle:{},quiet:{use:["idle"]},mind:{use:["quiet","idle"]},moment:{use:["happy","wave"],move:"nod"},thinking:{use:["work"],move:"nod",slow:2,mark:"thinking"},writing:{use:[
"work"],move:"nod",mark:"writing"},tool:{use:["read","work"],move:"lean",slow:1.6,mark:"tool"},subagents:{use:["work","wave"],move:"nod",slow:2},calling:{use:["wave","shout","happy"],
move:"hop"},thanks:{use:["happy","wave"],move:"nod",mark:"done"},compacting:{use:["sleep","work"],move:"doze",slow:3},waiting:{use:["wave"],move:"hop",mark:"waiting"},done:{use:["h\
appy","jump"],move:"hop",mark:"done"},failed:{use:["sad"],move:"droop",slow:1.6,mark:"failed"},asleep:{use:["sleep"],move:"doze",slow:3,mark:"asleep"},waking:{move:"squash"},tap:{use:[
"happy"],move:"squash",mark:"tap"},tickle:{use:["happy"],move:"shake"},drag:{use:["fall"],move:"shake"},air:{use:["fall","jump"],still:!0},land:{move:"squash",once:!0,quick:!0},kick:{
move:"lean",quick:!0},hungry:{use:["sad"],move:"droop",slow:1.6,mark:"hungry"},full:{use:["happy"],move:"grow"},growing:{use:["happy"],move:"grow",mark:"done"},hello:{use:["wave","\
happy"],move:"hop"},meet:{use:["wave","happy"],move:"nod"},give:{move:"lean",item:"down"},coin:{move:"lean",item:"coin"},party:{use:["happy"],move:"hop"},scared:{move:"shake"},faint:{
move:"fall",once:!0},revive:{move:"getup",once:!0},leap:{use:["jump"],move:"squash",once:!0},hero:{use:["happy"],move:"grow"},slip:{move:"fall",once:!0},snubbed:{use:["sad"],move:"\
droop"},sing:{move:"nod",mark:"singing",open:"shout"},music:{move:"nod",plays:!0},nod:{move:"nod"},ready:{plays:!0,still:!0}},LYING=[14,27],EGGS2=[{id:"flip",name:"Did you see that\
?",hint:"It has been practising",steps:[{do:"play",what:"idle",move:"spin",rate:1.2},{do:"wait",ms:250},{do:"play",what:"idle",move:"spin",rate:1.6,times:2},{do:"burst",colours:["#\
ffd45e","#ffffff","#ff8fa8"],from:"head",count:18},{do:"play",what:"done"}]},{id:"big",name:"Everybody is big sometimes",hint:"It ate something odd",steps:[{do:"grow",size:2.2,ms:700},
{do:"shake",force:5},{do:"play",what:"hero"},{do:"grow",size:.5,ms:500},{do:"wait",ms:900},{do:"grow",size:1,ms:400},{do:"play",what:"tap"}]},{id:"gang",name:"The whole gang",hint:"\
It has a few friends about its own shape",steps:[{do:"play",what:"calling"},{do:"all",steps:[{do:"little",act:"happy",count:4,ms:5e3},{do:"play",what:"party",times:4}]}]}],HEX=Array.
from({length:256},(_,i)=>i.toString(16).padStart(2,"0"));function cut(img,x0,y0,w,h,k=1,coarse=!1){let W5=Math.ceil(w/k),H5=Math.ceil(h/k),out=new Array(W5*H5).fill(null),d=img.data;
for(let y=0;y<H5;y++)for(let x=0;x<W5;x++){let r=0,g=0,b=0,a=0;for(let j=0;j<k;j++)for(let i=0;i<k;i++){let p=x0+x*k+i,q=y0+y*k+j;if(p<0||q<0||p>=img.width||q>=img.height)continue;
let n=(q*img.width+p)*4,s=d[n+3];r+=d[n]*s,g+=d[n+1]*s,b+=d[n+2]*s,a+=s}let solid=a/(k*k);if(k>1?solid<110:solid<12)continue;let c=v=>HEX[coarse?Math.min(255,Math.round(v/a/8)*8):Math.
round(v/a)];out[y*W5+x]="#"+c(r)+c(g)+c(b)+(k>1||solid>243?"":HEX[Math.round(solid)])}return{w:W5,h:H5,px:out}}var empty=p=>!p.px.some(Boolean),bounds=p=>{let x0=p.w,x1=-1,y0=p.h,y1=-1;
return p.px.forEach((c,i)=>{if(!c)return;let x=i%p.w,y=i/p.w|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)}),x1<0?null:{x0,x1,y0,y1}};function shiftEye(px,W5,left2,top,w,h,wx,wy){
let at4=(c,r)=>(top+r)*W5+left2+c,count5=new Map;for(let r=0;r<h;r++)for(let c=0;c<w;c++)count5.set(px[at4(c,r)],(count5.get(px[at4(c,r)])||0)+1);let plain4=[...count5].sort((a,b)=>b[1]-
a[1])[0][0],seen2=new Set,parts2=[];for(let r=0;r<h;r++)for(let c=0;c<w;c++){if(px[at4(c,r)]===plain4||seen2.has(at4(c,r)))continue;let part3=[],todo=[[c,r]];for(seen2.add(at4(c,r));todo.
length;){let[a,b]=todo.pop();part3.push([a,b,px[at4(a,b)]]);for(let[d,e]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]])d<0||e<0||d>=w||e>=h||seen2.has(at4(d,e))||px[at4(d,e)]===plain4||(seen2.
add(at4(d,e)),todo.push([d,e]))}parts2.push(part3)}let free2=parts2.filter(p=>p.every(([c,r])=>c>0&&r>0&&c<w-1&&r<h-1)),eye=(free2.length?free2:parts2).flat(),own3=new Set(eye.map(
([c,r])=>at4(c,r))),open2=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&(px[at4(a,b)]===plain4||own3.has(at4(a,b))),against=(dx2,dy2)=>eye.reduce((n,[c,r])=>n+[at4(c+dx2+1,r+dy2),at4(c+dx2-1,r+dy2),
at4(c+dx2,r+dy2+1),at4(c+dx2,r+dy2-1)].filter(i=>px[i]!==plain4&&!own3.has(i)).length,0),rest=against(0,0),fits2=(dx2,dy2)=>eye.every(([c,r])=>open2(c+dx2,r+dy2))&&against(dx2,dy2)<=
rest,dx=Math.round(wx),dy=Math.round(wy);for(;dx&&!fits2(dx,0);)dx-=Math.sign(dx);for(;dy&&!fits2(dx,dy);)dy-=Math.sign(dy);if(!(!dx&&!dy)){for(let i of own3)px[i]=plain4;for(let[c,
r,v]of eye)px[at4(c+dx,r+dy)]=v}}var crown=p=>{let b=bounds(p);if(!b)return[0,0];let n=0,sum2=0;for(let y=b.y0;y<Math.min(p.h,b.y0+5);y++)for(let x=0;x<p.w;x++)p.px[y*p.w+x]&&(n++,
sum2+=x);return[sum2/n,b.y0]},rich=img=>{let seen2=new Set;for(let i=0;i<img.data.length;i+=28)img.data[i+3]>12&&seen2.add(img.data[i]<<16|img.data[i+1]<<8|img.data[i+2]);return seen2.
size>1500};function custom(m,images,tags=null){let problems=[],bad3=(at4,text4)=>void problems.push({at:at4,text:text4,level:"error"}),tip2=(at4,text4)=>void problems.push({at:at4,
text:text4,level:"tip"}),stop=()=>({pack:null,problems}),sheet4=images[m.sheet.file];if(!sheet4)return bad3("sheet.file",`there is no ${m.sheet.file} beside mascot.json`),stop();let k=m.
sheet.shrink||1,coarse=new Map,soft2=img=>(coarse.has(img)?coarse:coarse.set(img,rich(img))).get(img),[cw,ch]=m.sheet.cell||tags?.size||[0,0];if(!cw||!ch)return bad3("sheet.cell","\
is missing: how large is one picture, like [48, 48]?"),stop();if(cw/k>LIMITS.cell||ch/k>LIMITS.cell)return bad3("sheet.cell",`is ${cw} by ${ch}, the largest is ${LIMITS.cell}. Add \
"shrink": ${Math.ceil(Math.max(cw,ch)/LIMITS.cell)}`),stop();let columns2=Math.floor(sheet4.width/cw),rows2=Math.floor(sheet4.height/ch);if(!tags&&(columns2<1||rows2<1))return bad3(
"sheet.cell",`is ${cw} by ${ch}, but the whole sheet is only ${sheet4.width} by ${sheet4.height}`),stop();!tags&&(sheet4.width%cw||sheet4.height%ch)&&tip2("sheet.cell",`is ${cw} by\
 ${ch}, and the sheet is ${sheet4.width} by ${sheet4.height}: that leaves a strip over. Is the size right?`);let A=Object.create(null),cells2=new Map,[sw,sh]=[cw,ch],cell2=(r,file2=m.
sheet.file)=>{let key=`${file2}:${r.x},${r.y}`;if(!cells2.has(key)){let img=images[file2],p=cut(img,r.x,r.y,r.w??sw,r.h??sh,k,k>1||soft2(img));if(r.dx||r.dy||p.w!==Math.ceil(sw/k)){
let W6=Math.ceil(sw/k),H6=Math.ceil(sh/k),px=new Array(W6*H6).fill(null),dx=Math.round((r.dx||0)/k),dy=Math.round((r.dy||0)/k);p.px.forEach((c,i)=>{let x=i%p.w+dx,y=(i/p.w|0)+dy;c&&
x>=0&&y>=0&&x<W6&&y<H6&&(px[y*W6+x]=c)}),cells2.set(key,{w:W6,h:H6,px})}else cells2.set(key,p)}return cells2.get(key)},drawn4=tags?{...Object.fromEntries(Object.keys(tags.anims).map(
n=>[n,{}])),...m.animations}:m.animations,count5=0;for(let[n,a]of Object.entries(drawn4)){let p=`animations.${n}`,l,times3;if(tags&&a.row===void 0){let t=tags.anims[n];if(!t){bad3(
p,`there is no tag "${n}" in the Aseprite file. It has: ${Object.keys(tags.anims).join(", ")}`);continue}l=t.map(x=>x.at),times3=a.fps?null:a.times||t.map(x=>x.ms)}else{if(a.row>=rows2){
bad3(`${p}.row`,`is ${a.row}, but the sheet only has the rows 0 to ${rows2-1}`);continue}let from=a.from||0,at4=c=>({x:c*cw,y:a.row*ch});if(Array.isArray(a.frames))l=a.frames;else{
let last=columns2;for(;last>from&&empty(cell2(at4(last-1)));)last--;let there=last-from;if(there<1){bad3(`${p}.row`,`is ${a.row}, and that row is empty${from?` from column ${from} \
on`:""}`);continue}if(a.frames>columns2-from){bad3(`${p}.frames`,`is ${a.frames}, but row ${a.row} only has room for ${columns2-from}`);continue}a.frames>there&&tip2(`${p}.frames`,
`is ${a.frames}, but row ${a.row} has ${there} drawings: the rest would be invisible, so it stops there`),l=Array.from({length:Math.min(a.frames||there,there)},(_,i)=>from+i)}let off2=l.
find(c=>c>=columns2);if(off2!==void 0){bad3(`${p}.frames`,`names column ${off2}, but the sheet only has 0 to ${columns2-1}`);continue}l=l.map(at4),times3=a.times}if(count5+=l.length,
l.every(r=>empty(cell2(r)))){bad3(p,"is empty: nothing is drawn there");continue}let fps=a.fps||8,hold2=l.map(()=>1);if(times3){let t=l.map((_,i)=>times3[i]??times3[times3.length-1]),
tick=clamp(Math.min(...t),33,500);hold2=t.map(x=>clamp(Math.round(x/tick),1,60)),fps=1e3/tick}let seq=l.flatMap((_,i)=>new Array(hold2[i]).fill(i)),sum2=(from,to)=>hold2.slice(from,
to).reduce((s,x)=>s+x,0),intro=Math.min(a.intro||0,l.length-1),outro=Math.min(a.outro||0,l.length-1-intro);A[n]={...a,first:l.map((_,i)=>sum2(0,i)),at:l,seq,fps,intro:sum2(0,intro),
outro:outro?sum2(-outro):0,frames:l.length}}count5>LIMITS.frames&&bad3("animations",`come to ${count5} pictures, ${LIMITS.frames} is the most`);for(let n of["idle","walk"])!A[n]&&!problems.
some(p=>p.at.startsWith(`animations.${n}`)&&p.level==="error")&&bad3(`animations.${n}`,tags?`is missing. Name one of the tags "${n}": there are ${Object.keys(tags.anims).join(", ")||
"none"}`:"is missing. Every mascot needs idle and walk");if(m.nature?.flies&&!A.fly&&bad3("nature.flies",'needs an animation "fly"'),problems.some(p=>p.level==="error"))return stop();
cw=Math.ceil(cw/k),ch=Math.ceil(ch/k);let still2=cell2(A.idle.at[0]),box=bounds(still2)||bounds(cell2(A.idle.at.find(r=>!empty(cell2(r))))),given2=(v,by=k)=>v&&v.map(x=>Math.round(
x/by)),foot=given2(m.feet)||[Math.round((box.x0+box.x1+1)/2),box.y1+1],feet=[clamp(foot[0],0,cw),clamp(foot[1],1,ch)],[bw,bh]=m.body?given2(m.body).map((v,i)=>clamp(v,6,i?ch:cw)):[
Math.max(8,box.x1-box.x0+1),Math.max(8,box.y1-box.y0+1)],faces=m.faces==="left"?-1:1,top0=crown(still2),pt=m.points||{},points={head:given2(pt.head)||[Math.round(top0[0]),box.y0],neck:given2(
pt.neck)||[feet[0],Math.round(feet[1]-bh*.5)],hand:given2(pt.hand)||[Math.round(feet[0]+faces*(bw*.5+3)),Math.round(feet[1]-bh*.36)],mouth:given2(pt.mouth)||[Math.round(feet[0]+faces*
bw*.34),Math.round(feet[1]-bh*.55)]};(feet[0]<box.x0-4||feet[0]>box.x1+4)&&tip2("feet",`is at ${feet.join(", ")}, and the drawing is somewhere else (${box.x0} to ${box.x1} across).\
 It will stand beside itself`);let need=Math.max(46,bh+8),ox=Math.max(6,need-feet[0]),right=Math.max(6,need-(cw-feet[0])),oy=Math.max(26,Math.ceil(bh*.2)+18),W5=cw+ox+right,H5=Math.
ceil(oy+feet[1]+Math.max(4,ch-feet[1])),fx2=feet[0]+ox,fy=feet[1]+oy,pics=Object.create(null);for(let[n,p]of Object.entries(PICS))pics[n]=p;for(let[n,p]of Object.entries(m.pictures||
{})){let at4=`pictures.${n}`,img=images[p.file||m.sheet.file];if(!img){bad3(`${at4}.file`,`there is no ${p.file} beside mascot.json`);continue}let[x,y,w,h]=p.at||[0,0,img.width,img.
height],s=p.file?1:k;x+w>img.width||y+h>img.height||!w||!h?bad3(`${at4}.at`,`goes past the edge of the picture, which is ${img.width} by ${img.height}`):w/s>LIMITS.cell||h/s>LIMITS.
cell?bad3(`${at4}.at`,`is ${w} by ${h}, the largest is ${LIMITS.cell}`):empty(pics[n]=cut(img,x,y,w,h,s,soft2(img)))&&bad3(at4,"is empty: nothing is drawn there")}let outfits=Object.
create(null);for(let[i,o]of(m.outfits||[]).entries()){if(outfits[o.id]=o,!o.sheet)continue;let img=images[o.sheet];img?(img.width!==sheet4.width||img.height!==sheet4.height)&&bad3(
`outfits[${i}].sheet`,`is ${img.width} by ${img.height}, but has to be as large as the sheet, ${sheet4.width} by ${sheet4.height}`):bad3(`outfits[${i}].sheet`,`there is no ${o.sheet}\
 beside mascot.json`)}if(problems.some(p=>p.level==="error"))return stop();let put2=(out,pic2,x,y)=>{for(let i=0;i<pic2.px.length;i++){let c=pic2.px[i];if(!c)continue;let a=x+i%pic2.
w,b=y+(i/pic2.w|0);a>=0&&b>=0&&a<W5&&b<H5&&(out[b*W5+a]=c)}},PIN={head:p=>[p.w/2,p.h-1],neck:p=>[p.w/2,1],hand:p=>[p.w/2,p.h/2],full:p=>[p.w/2,p.h]},spot2=(a,i,on2,px)=>{if(on2==="\
full")return feet;let own3=a[on2];if(own3===!1)return null;if(own3)return given2(own3[Math.min(i,own3.length-1)]);let[x,y]=crown(px),share={head:1,neck:.7,hand:.4,mouth:.9}[on2];return[
points[on2][0]+Math.round((x-top0[0])*share),points[on2][1]+Math.round((y-top0[1])*share)]},made4=new Map,KEEP2=Math.max(24,Math.floor(16e5/(W5*H5))),base=(n,i,wear,colour3)=>{let a=A[n],
r=a.at[i],key=`${n},${i},${wear},${colour3}`,out=made4.get(key);if(out)return out;let on2=wear.split("+").map(x=>outfits[x]).filter(Boolean),suit=on2.find(x=>x.sheet),px=cell2(r,suit?.
sheet),plain4=suit?cell2(r):px,swap=(m.colours||[]).find(c=>c.id===colour3)?.swap,dress=back3=>{for(let o of on2){if(!o.picture||!!o.behind!==back3)continue;let at4=spot2(a,i,o.on,
plain4),pic2=pics[o.picture],pin=o.at||given2(o.pin,m.pictures?.[o.picture]?.file?1:k)||PIN[o.on](pic2);at4&&put2(out,pic2,ox+Math.round(at4[0]-pin[0]),oy+Math.round(at4[1]-pin[1]))}};
return out=new Array(W5*H5).fill(null),dress(!0),put2(out,swap?{...px,px:px.px.map(c=>c&&swap[c]||c)}:px,ox,oy),dress(!1),made4.size>=KEEP2&&made4.delete(made4.keys().next().value),
made4.set(key,out),out},moved3=mover({W:W5,H:H5,fx:fx2,fy,faces,bw,bh}),leaned=(src,n)=>{let by=Math.sign(n),rows3=[];for(let q=Math.round(fy-bh*.85);q<fy-bh*.12;q++){let d=0;for(let c=1;c<
W5-1;c++){let under3=src[(q+1)*W5+c];d+=(src[q*W5+c-by]!==under3)-(src[q*W5+c]!==under3)}rows3.push([d,q])}rows3.sort((a,b)=>a[0]-b[0]);let steps3=[];for(let[,q]of rows3)steps3.length<
Math.abs(n)&&steps3.every(r=>Math.abs(r-q)>bh*.15)&&steps3.push(q);if(!steps3.length)return src;let out=src.slice();for(let y=0;y<H5;y++){let go=by*steps3.filter(q=>y<=q).length;if(go)
for(let x=0;x<W5;x++)out[y*W5+x]=src[y*W5+x-go]&&x>=go&&x-go<W5?src[y*W5+x-go]:null}return out},tall=(src,n)=>{let out=src;for(let r=Math.abs(n);r>0;r--){let row3=0,best=1/0;for(let q=Math.
round(fy-bh*.7);q<fy-bh*.15;q++){let d=0;for(let c=0;c<W5;c++)d+=out[q*W5+c]!==out[(q+1)*W5+c];d<best&&([best,row3]=[d,q])}let next=out.slice();n>0?next.splice(0,row3*W5,...out.slice(
W5,(row3+1)*W5)):next.splice(0,(row3+1)*W5,...new Array(W5).fill(null),...out.slice(0,row3*W5)),out=next}return out},looks2=m.looks||{},eyes=(looks2.eyes||[]).map(e=>given2(e)).map(
([x,y,w,h])=>[x,y,Math.max(1,w),Math.max(1,h)]),looking=({k:k2,x,y})=>{if(k2<.5)return null;let ahead=x*faces,way=Math.abs(y)>Math.abs(x)?y<0?"up":"down":ahead>0?"ahead":"behind",n=Math.
max(Math.abs(x),Math.abs(y))>.3&&looks2[way];return n&&A[n]?n:null},follow=(src,a,i,{k:k2,x,y})=>{let out=src;if(eyes.length){let[hx,hy]=crown(cell2(a.at[i])),[mx,my]=[ox+Math.round(
hx-top0[0]),oy+Math.round(hy-top0[1])];out=src.slice();for(let[l,t,w,h]of eyes)shiftEye(out,W5,mx+l,my+t,w,h,x*k2*clamp(Math.round(w*.3),1,3),y*k2*clamp(Math.round(h*.25),1,2))}return tall(
leaned(out,Math.round(x*k2*clamp(bh*.06,1,4))),-Math.round(y*k2*clamp(bh*.05,1,3)))},plan=Object.create(null),anims=Object.create(null),states=Object.create(null),title=n=>n[0].toUpperCase()+
n.slice(1).replace(/-/g," ");for(let[n,a]of Object.entries(A)){plan[n]={a:n,fps:a.fps},anims[n]={name:a.name||STATES[n]||title(n),group:"Drawn",once:!!a.once};for(let s of new Set(
[...a.for||[],...Object.hasOwn(STATES,n)?[n]:[]]))(states[s]||=[]).push(n)}let missing=[],standIn=(s,from,x)=>{let n=`auto-${s}`,fps=x.move?MOVE_FPS:A[from].fps;return plan[n]={...x,
a:from,fps:fps*(x.quick?1.6:1)},anims[n]={name:STATES[s]||title(s),group:"Stand-in",once:!!x.once},n};for(let[s,x]of Object.entries(STAND)){if(states[s])continue;let own3=(x.use||[]).
find(n=>A[n]||states[n]);if(own3)states[s]=A[own3]?[own3]:states[own3];else{let open2=x.open&&[x.open,...states[x.open]||[]].find(n=>A[n]);states[s]=[standIn(s,open2||"idle",{...x,
end:!!open2})],missing.push(s)}}let voice2=speech(m.id,m.sound),toy=PLAYED[voice2.plays],big=Math.max(1,Math.round(bh/44)),band=toy&&{at:toy.at,mid:{trumpet:.45,tuba:.4,microphone:.2}[voice2.
plays]??.5,shots:toy.shots.map(s=>larger(faces<0?mirrored(s):s,big))};if(!band)for(let s of["music","ready"])missing.includes(s)&&(states[s]=s==="music"?states.sing:states.quiet);A.
eat?plan["auto-eat"]={a:"eat",fps:A.eat.fps,item:"mouth"}:plan["auto-eat"]={a:"idle",fps:MOVE_FPS,move:"munch",item:"mouth",rounds:2},anims["auto-eat"]={name:"Eating",group:A.eat?"\
Drawn":"Stand-in",once:!1};let chased=m.nature?.chased;chased==="ignore"&&(states.unmoved||=states.quiet),chased==="hide"&&(states.hide||=[standIn("hide","idle",{move:"duck",slow:2.4})]),
chased==="hit-back"&&(states.stomp||=[standIn("stomp","idle",{move:"squash",once:!0})]);let length=(n,cycles=1)=>{let p=plan[n],a=A[p.a];return p.move?Math.round(MOVE_FRAMES*(p.slow||
1))*(p.rounds||1)*cycles:p.still?(p.plays?40:1)*cycles:a.intro+(a.seq.length-a.intro-a.outro)*cycles+a.outro},cues={},daily={},ends={},placed={},known6=new Set([...HEARD,...TUNES].
filter(w=>voice2.make[w]||!WORDS.includes(w))),shot=(a,i)=>{let p=cell2(a.at[i]),b=bounds(p)||{y0:0,y1:0},[x,y]=spot2(a,i,"mouth",p),r=Math.max(2,Math.round(bh/9));return{top:b.y0,
bottom:b.y1+1,mouth:Array.from({length:(2*r+1)**2},(_,j)=>p.px[(y-r+(j/(2*r+1)|0))*p.w+x-r+j%(2*r+1)]||"")}};for(let[n,a]of Object.entries(A)){let own3=a.sounds===!1?{}:a.sounds||auto(
a.at.map((_,i)=>shot(a,i)),{name:n,also:a.for,floor:feet[1],heavy:!!m.nature?.weight&&m.nature.weight!=="light"}),len=a.seq.length;placed[n]={sounds:own3,auto:a.sounds===void 0,pictures:a.
at.length,seq:a.seq};let into=SOFT.includes(n)||(a.for||[]).some(s=>SOFT.includes(s))||["walk","sneak","work","read","sleep"].includes(n)?daily:cues;for(let[i,what3]of Object.entries(
own3)){let t=a.first[i];t===void 0||!known6.has(what3)||(t<a.intro?((ends[n]||={}).first||={})[t]=what3:t>=len-a.outro?((ends[n]||={}).last||={})[t-len+a.outro]=what3:(into[n]||={})[t-
a.intro]=what3)}}for(let[s,x]of Object.entries(STAND)){let id3=`auto-${s}`;plan[id3]&&x.move&&!x.still&&((SOFT.includes(s)?daily:cues)[id3]=moved(s,x.move,length(id3)))}if(A.eat)for(let l of[
cues,ends])l.eat&&(l["auto-eat"]=l.eat);else cues["auto-eat"]=moved("eat","munch",Math.round(MOVE_FRAMES));let mixed=(n,move)=>{let id3=`${n}~${move}`;if(!plan[id3]){let p=plan[n]||
plan[states[n]?.[0]]||plan.idle;plan[id3]={...p,move,fps:MOVE_FPS},anims[id3]={name:`${anims[n]?.name||title(n)}, ${MOTIONS[move].toLowerCase()}`,group:"Stand-in",once:["fall","get\
up"].includes(move)},cues[id3]=moved(p.a,move,Math.round(MOVE_FRAMES*(p.slow||1)))}return id3},wide3=n=>{let l=Object.entries(placed[n].sounds).filter(([,w])=>WORDS.includes(w)),[i]=l.
find(([,w])=>w==="call")||l.at(-1)||[A[n].at.length-1];return Math.min(+i,A[n].at.length-1)},draw3=(id3,f,o={})=>{let roof2=id3.startsWith("roof:"),n=roof2?id3.slice(5):id3,p=plan[n]||
plan.idle,a=A[p.a],cycles=o.cycles||1,all2=length(plan[n]?n:"idle",cycles),wear=o.outfit||"plain",colour3=o.colour||"own",t=0,i;if(p.move){let round_=Math.round(MOVE_FRAMES*(p.slow||
1));t=p.once||anims[n]?.once?Math.min(1,f/(round_-1)):f%round_/round_,i=p.end?wide3(p.a):a.seq[Math.floor(f*a.fps/MOVE_FPS)%a.seq.length]}else if(p.still)i=a.seq[Math.min(a.seq.length-
1,Math.floor(a.seq.length/2))];else{let loop2=a.seq.length-a.intro-a.outro,j=Math.min(f,all2-1),x=j<a.intro?j:j>=all2-a.outro?a.seq.length-(all2-j):a.intro+(j-a.intro)%loop2;i=a.seq[clamp(
x,0,a.seq.length-1)]}let gaze=!p.move&&!roof2&&o.gaze,turned2=gaze&&looking(gaze),out=turned2?base(turned2,A[turned2].seq[Math.floor(f*A[turned2].fps/a.fps)%A[turned2].seq.length],
wear,colour3):base(p.a,i,wear,colour3);gaze&&!turned2&&(out=follow(out,a,i,gaze)),o.mix<1&&!p.move&&(out=moved3(out,{sy:1-.09*hill(o.mix),sx:1+.05*hill(o.mix)}));let own3=out,write=()=>out===
own3?out=out.slice():out;p.move&&(out=moved3(out,MOVES[p.move](t)));let lent2=Object.hasOwn(hands.items,o.item||"")&&hands.items[o.item],pic2=p.item==="coin"?COIN:!lent2&&o.item&&thing(
o.item);if(lent2){let[x,y]=spot2(a,i,"hand",cell2(a.at[i]))||points.hand;lent2(write(),ox+x,oy+y)}if(p.plays&&band){let{at:at4,shots}=band,shot2=shots[p.still?0:Math.floor(t*8)%2],
[x,y]=at4==="floor"?[feet[0]+faces*(bw/2-2),feet[1]]:spot2(a,i,at4,cell2(a.at[i]))||points[at4],left2=Math.round(ox+x+(at4==="hand"?-shot2.w/2:faces>0?0:-shot2.w)),up=p.still||at4===
"floor"?0:Math.floor(t*8)%2;put2(write(),shot2,left2,Math.round(oy+y-(at4==="floor"?shot2.h:shot2.h*band.mid))-up)}if(pic2){let plain4=cell2(a.at[i]),at4=spot2(a,i,p.item==="mouth"?
"mouth":"hand",plain4)||points.hand,[x,y]=[ox+at4[0],oy+at4[1]],e=clamp((t||f/Math.max(1,all2-1))*1.7,0,1),down2=e*e*(3-2*e);p.item==="down"&&(y+=(fy-pic2.h/2-y)*down2),p.item==="c\
oin"&&(x+=(fx2+faces*34.5-x)*down2,y+=(fy-pic2.h/2-y)*down2);let q=p.item==="mouth"?clamp(Math.floor((f+1)/all2*5)/4,0,1)*pic2.w:0,left2=q&&{...pic2,px:pic2.px.map((c,j)=>(faces>0?
j%pic2.w:pic2.w-1-j%pic2.w)<q?null:c)};put2(write(),left2||pic2,Math.round(x-pic2.w/2),Math.round(y-pic2.h/2))}if(p.mark&&o.shadow!==!1){let l=MARKS[p.mark],mark=l[Math.floor(f/9)%
l.length],at4=[ox+points.head[0]+faces*9,oy+points.head[1]-3],pic3=o.flip?mirrored(mark):mark,rim={...pic3,px:pic3.px.map(c=>c&&"#2b2433")},x=Math.round(at4[0]-pic3.w/2),y=Math.round(
at4[1]-pic3.h);write();for(let[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])put2(out,rim,x+dx,y+dy);put2(out,pic3,x,y)}if(!roof2)return out;let over5=new Array(W5*H5);for(let y=0;y<H5;y++)for(let x=0;x<
W5;x++)over5[(H5-1-y)*W5+x]=out[y*W5+x];return over5},hands={items:Object.create(null),at:[0,0],up:!0,rect:(d,x,y,w,h,c)=>{for(let j=Math.max(0,y);j<Math.min(H5,y+h);j++)for(let i=Math.
max(0,x);i<Math.min(W5,x+w);i++)d[j*W5+i]=c}},thing=n=>{let x=goods4.find(y=>y.id===n);return pics[x?.picture]||pics.gift},pace=n=>A[n]?.speed||clamp(bw*.7/(A[n]||A.walk).seq.length,
.4,4),moves={walk:{id:"walk",speed:pace("walk")}};moves.run=A.run?{id:"run",speed:A.run.speed||pace("walk")*1.8}:{...moves.walk,rate:1.9},moves.carry=A.carry?{id:"carry",speed:pace(
"carry")}:{...moves.walk};for(let n of["sneak","flee"])A[n]&&(moves[n]={id:n,speed:pace(n),hidden:!0});m.nature?.flies&&(moves.fly={id:"fly",speed:A.fly.speed||3,hidden:!0});let hang=m.
nature?.hangs&&{feet:{x:fx2,y:H5-fy},up:states.air[0],walk:{id:"roof:walk",speed:pace("walk")},states:Object.fromEntries(["idle","quiet","moment","thinking","writing","tool","subag\
ents","waiting","asleep","waking","tap","tickle","done","failed","thanks"].map(s=>[s,states[s].map(n=>`roof:${n}`)]))};if(hang)for(let n of new Set(["walk",...Object.values(hang.states).
flat().map(x=>x.slice(5))])){anims[`roof:${n}`]={...anims[n],name:`${anims[n].name}, upside down`};for(let l of[cues,daily,ends])l[n]&&(l[`roof:${n}`]=l[n])}let run2=runner({id:m.id,
pics,mixed,has:n=>!!A[n]}),scene2=l=>s=>run2(s,l),what2=(x,more={})=>({...more,play:x.steps?scene2(x.steps):A[x.play||x.id]?x.play||x.id:states[x.play||x.id]?.[0]}),foods=m.foods?.
length?m.foods:[{id:"cookie",name:"Cookie",picture:"cookie"},{id:"apple",name:"Apple",picture:"apple"}],things2=m.things?.length?m.things:[{id:"gift",name:"Present",picture:"gift",
use:"party",gives:"snack"},{id:"flower",name:"Flower",picture:"flower",use:"thanks"},{id:"egg",name:"Egg",picture:"egg",gives:"friend"}],goods4=[...things2,...foods],eggs=m.secrets?.
length?m.secrets:EGGS2,named2=(l,on2)=>l.filter(x=>x.on===on2).map(x=>x.id),keep2=(x,...ks)=>Object.fromEntries(ks.filter(q=>x[q]!==void 0).map(q=>[q,x[q]])),firstOf=l=>{let s=l.find(
q=>(q.do==="play"||q.do==="keep")&&q.who!=="them");return s?A[s.what]?s.what:states[s.what]?.[0]||"idle":states.done[0]},half=Math.max(2,Math.round(bh/17)),small={w:Math.ceil(cw/half),
h:Math.ceil(ch/half)},smallOf=r=>{let key=`small:${r.x},${r.y}`;if(!cells2.has(key)){let p=cell2(r);cells2.set(key,{...small,px:Array.from({length:small.w*small.h},(_,i)=>p.px[Math.
min(ch-1,(i/small.w|0)*half+(half>>1))*cw+Math.min(cw-1,i%small.w*half+(half>>1))]||null)})}return cells2.get(key)},LITTLE={walking:"walk",working:"work",done:"happy",happy:"happy",
jumping:"jump"},smallAnim=s=>A[LITTLE[s]]?LITTLE[s]:"idle",pack={custom:!0,id:m.id,name:m.name,about:m.about||"",by:m.by||"",W:W5,H:H5,feet:{x:fx2,y:fy},body:{w:bw,h:bh,over:2,reach:Math.
max(bw*.5+4,Math.abs(points.hand[0]-feet[0]))},turn:"flip",faces,standing:{...still2,by:k},gaze:m.looks?.off?!1:m.looks?.quick?{speed:[0,2,3,5,7,9][m.looks.quick]}:{},anims,states,
moves,draw:draw3,total:(n,cycles)=>length(n.startsWith("roof:")?n.slice(5):n,cycles),intro:n=>plan[n.replace("roof:","")]?.move||plan[n.replace("roof:","")]?.still?0:A[plan[n.replace(
"roof:","")].a].intro,outro:n=>plan[n.replace("roof:","")]?.move||plan[n.replace("roof:","")]?.still?0:A[plan[n.replace("roof:","")].a].outro,fps:n=>plan[n.replace("roof:","")].fps,
thing,things:things2.map(x=>({...keep2(x,"id","name","gives","says"),use:x.steps?scene2(x.steps):A[x.use]?x.use:(states[x.use]||states.party)[0]})),foods:foods.map(x=>({...keep2(x,
"id","name","rarity","season"),eat:"auto-eat"})),wear:[{id:"plain",name:"As it is"},...(m.outfits||[]).map(x=>keep2(x,"id","name","rarity","season","auto"))],colours:[{id:"own",name:"\
Its own",swatch:main(still2)},...(m.colours||[]).map(x=>keep2(x,"id","name","swatch","rarity","season"))],dress:(outfit,colour3)=>({outfit,colour:colour3}),tailor:{...Object.fromEntries(
["head","neck"].map(on2=>[on2,(id3,p)=>{p?(outfits[id3]={on:on2,picture:id3,at:[p.x,p.y]},pics[id3]=p):(delete outfits[id3],delete pics[id3]),made4.clear()}])),food:(id3,p)=>{goods4.
splice(0,goods4.length,...goods4.filter(x=>x.id!==id3),...p?[{id:id3,picture:id3}]:[]),p?pics[id3]=p:delete pics[id3]},bite:["auto-eat"]},mouth:[Math.abs(points.mouth[0]-feet[0]),feet[1]-
points.mouth[1]],heavy:{heavy:.5,"very-heavy":1}[m.nature?.weight]||0,steals:m.nature?.steals??.2,pranks:{...m.nature?.starts},sayings:m.sayings?.length?m.sayings:["…"],secrets:eggs.
map(x=>({...what2(x),...x.steps&&{like:firstOf(x.steps)},...x.stolen&&{stolen:{...keep2(x.stolen,"nice"),by:x.stolen.by||"anyone",often:x.stolen.often??.5,play:(s,g)=>run2(s,x.stolen.
steps,s.pet,g)}},...keep2(x,"id","name","hint","on","level"),...x.wear&&{wear:[x.wear]}})),crowd:Object.fromEntries(eggs.filter(x=>x.others).map(x=>[x.id,x.others])),acts:(m.tricks||
[]).map(x=>({id:x.id,name:x.name,...what2(x)})),scenes:(m.together||[]).map(x=>({...keep2(x,"id","name","only","starts","mood","if"),with:x.with||"anyone",often:x.often||2,play:(s,me,them)=>run2(
s,x.steps,me,them)})),reacts:(m.when||[]).map(x=>({...keep2(x,"on","of","if"),often:x.often??1,play:(s,them)=>run2(s,x.steps,void 0,them)})),achievements:m.achievements||[],...hang&&
{hang},sounds:{...voice2,cues,soft:daily,ends},placed,hands,...band&&{stand:[band.at==="hand"?0:band.shots[0].w,0]},...m.outfits?.some(x=>x.hero)&&{costume:m.outfits.find(x=>x.hero).
id},...(missing.includes("slip")||A.slip?.once)&&{glide:missing.includes("slip")?LYING:[length("slip")-1,length("slip")]},...m.outfits?.length&&{slots:Object.fromEntries(["head","n\
eck","hand","full"].map(q=>[q,named2(m.outfits,q)]).filter(q=>q[1].length))},...(A.swim||m.nature?.sinks)&&{swim:m.nature?.sinks?{sinks:!0}:{id:"swim",deep:Math.round(bh*.3)}},little:{
names:["small"],...small,feet:{x:Math.round(feet[0]/half),y:Math.round(feet[1]/half)},gap:small.w+6,scale:1,speed:26,fps:8,total:(_,s)=>A[smallAnim(s)].seq.length,draw:(_,s,f,{dir}={})=>{
let a=A[smallAnim(s)];return{...smallOf(a.at[a.seq[f%a.seq.length]]),flip:dir*faces<0}}},drawn:Object.keys(A),missing,ok:(is2,pet,them)=>run2.ok(is2,pet,them)},blank={n:{},secrets:[],
badges:[],xp:0,days:0};return pack.achievements=achievementsFor(pack).filter(a=>{let[n,of]=reach(pack,blank,a.when);return of>0&&n<of&&(a.id!=="wardrobe"||pack.wear.length>1)}),pack.
badge=(a,got)=>badge(m.id,a,got),{pack,problems}}var main=p=>{let n=new Map;for(let c of p.px)c&&n.set(c.slice(0,7),(n.get(c.slice(0,7))||0)+1);let l=[...n].sort((a,b)=>b[1]-a[1]),
light2=c=>[1,3,5].reduce((s,i)=>s+parseInt(c.slice(i,i+2),16),0);return(l.find(([c])=>light2(c)>150&&light2(c)<700)||l[0])[0]};var MB=n=>`${Math.round(n/1048576*10)/10} MB`,oops=(at4,text4)=>({at:at4,text:text4,level:"error"}),Unreadable=class extends Error{},no=(text4,named2)=>{throw new Unreadable(named2?
text4:`The file ${text4}`)},u16=(b,i)=>b[i]|b[i+1]<<8,u32=(b,i)=>(u16(b,i)|u16(b,i+2)<<16)>>>0,isZip=b=>u32(b,0)===67324752;async function inflate(bytes,most){let reader=new Blob([
bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),parts2=[],n=0;for(;;){let{done:done2,value}=await reader.read();if(done2)break;(n+=value.length)>most&&
(reader.cancel().catch(()=>{}),no(`unpacks to more than ${MB(LIMITS.unpacked)}`)),parts2.push(value)}let out=new Uint8Array(n),at4=0;for(let p of parts2)out.set(p,at4),at4+=p.length;
return out}async function unzip(b){let end=b.length-22;for(;end>=0&&end>b.length-65600&&u32(b,end)!==101010256;)end--;(end<0||u32(b,end)!==101010256)&&no("is cut off or damaged: th\
e end of the zip is missing");let count5=u16(b,end+10),out=[],at4=u32(b,end+16),left2=LIMITS.unpacked;count5>500&&no(`holds ${count5} files, that is no mascot`);for(let i=0;i<count5;i++){
(at4+46>b.length||u32(b,at4)!==33639248)&&no("is damaged");let flags=u16(b,at4+8),how=u16(b,at4+10),size2=u32(b,at4+20),named2=u16(b,at4+28),name2=new TextDecoder().decode(b.subarray(
at4+46,at4+46+named2)),head=u32(b,at4+42);at4+=46+named2+u16(b,at4+30)+u16(b,at4+32);let base=name2.split(/[\\/]/).pop();if(!base||base.startsWith(".")||name2.startsWith("__MACOSX")||
!/\.(json|png|webp)$/i.test(base))continue;out.length>=LIMITS.files&&no(`holds more than ${LIMITS.files} files`),flags&1&&no("has a password"),(head+30>b.length||u32(b,head)!==67324752)&&
no("is damaged");let from=head+30+u16(b,head+26)+u16(b,head+28),raw=b.subarray(from,from+size2);how&&how!==8&&no("is packed in a way that can’t be read here. Make a normal zip"),
!how&&raw.length>left2&&no(`unpacks to more than ${MB(LIMITS.unpacked)}`);let bytes=raw;if(how)try{bytes=await inflate(raw,left2)}catch(e){if(e instanceof Unreadable)throw e;no(`is\
 damaged: ${base} can’t be unpacked`)}left2-=bytes.length,out.push({name:base,bytes})}return out}var table,crc=b=>{table||=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)
n=n&1?3988292384^n>>>1:n>>>1;return n});let c=-1;for(let i=0;i<b.length;i++)c=table[(c^b[i])&255]^c>>>8;return~c>>>0};function zip(files){let heads=[],parts2=[],at4=0;for(let{name:name2,
bytes}of files){let n=new TextEncoder().encode(name2),h=new DataView(new ArrayBuffer(46));h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),h.setUint16(6,20,!0),h.setUint16(8,2048,!0),
h.setUint16(14,33,!0),h.setUint32(16,crc(bytes),!0),h.setUint32(20,bytes.length,!0),h.setUint32(24,bytes.length,!0),h.setUint16(28,n.length,!0),h.setUint32(42,at4,!0);let front=new Uint8Array(
30);front.set(new Uint8Array(h.buffer,6,26),4),new DataView(front.buffer).setUint32(0,67324752,!0),parts2.push(front,n,bytes),heads.push(new Uint8Array(h.buffer),n),at4+=30+n.length+
bytes.length}let size2=heads.reduce((s,x)=>s+x.length,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,101010256,!0),end.setUint16(8,files.length,!0),end.setUint16(10,files.
length,!0),end.setUint32(12,size2,!0),end.setUint32(16,at4,!0);let out=new Uint8Array(at4+size2+22),to=0;for(let p of[...parts2,...heads,new Uint8Array(end.buffer)])out.set(p,to),to+=
p.length;return out}function sizeOf(b){let be=i=>(b[i]<<24|b[i+1]<<16|b[i+2]<<8|b[i+3])>>>0,word3=i=>String.fromCharCode(...b.subarray(i,i+4));if(b.length>24&&be(0)===2303741511&&be(
4)===218765834&&word3(12)==="IHDR")return{type:"image/png",w:be(16),h:be(20)};if(b.length>30&&word3(0)==="RIFF"&&word3(8)==="WEBP"){let u24=i=>b[i]|b[i+1]<<8|b[i+2]<<16,kind2=word3(
12);if(kind2==="VP8X")return{type:"image/webp",w:u24(24)+1,h:u24(27)+1};if(kind2==="VP8 ")return{type:"image/webp",w:u16(b,26)&16383,h:u16(b,28)&16383};if(kind2==="VP8L"){let n=u32(
b,21);return{type:"image/webp",w:(n&16383)+1,h:(n>>>14&16383)+1}}}return null}async function pixels(bytes,type){let img=await createImageBitmap(new Blob([bytes],{type}),{premultiplyAlpha:"\
none",colorSpaceConversion:"none"}),c=Object.assign(document.createElement("canvas"),{width:img.width,height:img.height}),g=c.getContext("2d",{willReadFrequently:!0});return g.drawImage(
img,0,0),img.close(),{width:c.width,height:c.height,data:g.getImageData(0,0,c.width,c.height).data}}var NAMES2={stand:"idle",standing:"idle",walking:"walk",move:"walk",running:"run",
sleeping:"sleep",jumping:"jump",falling:"fall",flying:"fly",waving:"wave",eating:"eat",working:"work",reading:"read",swimming:"swim"},slug=s=>s.normalize("NFKD").replace(/([a-z])([A-Z])/g,
"$1-$2").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^[-0-9]+|-+$/g,"").slice(0,30).replace(/-+$/,"");function tagsOf(json){let list3=Array.isArray(json?.frames)?json.frames:
json?.frames&&typeof json.frames=="object"?Object.values(json.frames):[];if(!list3.length||list3.length>LIMITS.frames)return`has ${list3.length} frames`;let frames2=[];for(let f of list3){
let r=f?.frame,s=f?.spriteSourceSize||{},n=v=>Number.isInteger(v)&&v>=0&&v<=LIMITS.side?v:null;if(!r||[r.x,r.y,r.w,r.h].some(v=>n(v)===null))return"has a frame without a place on t\
he sheet";if(f.rotated)return'has turned frames. Export it again without "Rotated"';frames2.push({ms:Math.min(5e3,Math.max(20,Number(f.duration)||100)),at:{x:r.x,y:r.y,w:r.w,h:r.h,
dx:n(s.x)||0,dy:n(s.y)||0},size:[n(f.sourceSize?.w)||r.w,n(f.sourceSize?.h)||r.h]})}let anims=Object.create(null),tags=Array.isArray(json.meta?.frameTags)?json.meta.frameTags:[];for(let t of tags.
slice(0,80)){let name2=typeof t?.name=="string"&&slug(t.name),id3=NAMES2[name2]||name2;if(!id3||!Number.isInteger(t.from)||!Number.isInteger(t.to)||t.from<0||t.to>=frames2.length||
t.to<t.from)continue;let l=frames2.slice(t.from,t.to+1);/reverse/.test(t.direction)&&l.reverse(),/^pingpong/.test(t.direction)&&l.length>2&&(l=[...l,...l.slice(1,-1).reverse()]),anims[id3]||=
l}return tags.length||(anims.idle=frames2),{size:frames2[0].size,anims}}var CODEX={w:192,h:208,columns:8},ROWS2={idle:{row:0,frames:6,times:[280,110,110,140,140,320]},walk:{row:1,frames:8,
fps:9},run:{row:1,frames:8,fps:14},wave:{row:3,frames:4,times:[140,140,140,280]},jump:{row:4,frames:5,times:[140,140,140,140,280]},sad:{row:5,frames:8,times:[140,140,140,140,140,140,
140,240]},waiting:{row:6,frames:6,times:[150,150,150,150,150,260]},work:{row:7,frames:6,times:[120,120,120,120,120,220]},read:{row:8,frames:6,times:[150,150,150,150,150,280]}},isCodex=s=>s&&
s.w===CODEX.w*CODEX.columns&&s.h%CODEX.h===0&&s.h>=CODEX.h*9,free=(id3,taken)=>{let s=goodId(id3)?id3:"my-mascot";return taken.includes(s)?`${s.slice(0,26)}-pet`:s},line=(v,n)=>typeof v==
"string"?v.replace(/\s+/g," ").trim().slice(0,n):"";async function open(files,opts={}){try{return await read(files,opts)}catch(e){if(e instanceof Unreadable)return{pack:null,mascot:null,
file:null,from:"",problems:[oops("",e.message)]};throw e}}async function read(files,{taken=[],known:known6=[],decode=pixels}){let total=files.reduce((n,f)=>n+f.bytes.length,0);(!files.
length||!total)&&no("is empty"),total>LIMITS.file&&no(`is ${MB(total)}, the most is ${MB(LIMITS.file)}`);let packed=files.find(f=>f.bytes.length>22&&isZip(f.bytes));packed&&(files=
await unzip(packed.bytes));let at4=new Map;for(let f of files)at4.set(f.name.toLowerCase(),f);let get=n=>at4.get(n?.toLowerCase()),json=f=>{try{return JSON.parse(new TextDecoder().
decode(f.bytes))}catch(e){let n=+/position (\d+)/.exec(e.message)?.[1],row3=Number.isFinite(n)?new TextDecoder().decode(f.bytes).slice(0,n).split(`
`).length:+/line (\d+)/.exec(e.message)?.[1];no(`${f.name} can’t be read${row3?`, look at line ${row3}`:""}. Often a comma is missing or there is one too many`,!0)}},pictures=files.
filter(f=>/\.(png|webp)$/i.test(f.name)),jsons=files.filter(f=>/\.json$/i.test(f.name)),raw,from="mascot",tags=null,own3=get("mascot.json")||jsons.find(f=>/"format"\s*:/.test(new TextDecoder().
decode(f.bytes.subarray(0,4e3)))&&json(f)?.sheet),pet=get("pet.json"),codex=pictures.find(p=>isCodex(sizeOf(p.bytes)));if(own3)raw=json(own3);else if(codex&&(pet||pictures.length===
1)){let p=pet?json(pet):{},sheet4=get(typeof p.spritesheetPath=="string"?p.spritesheetPath.split(/[\\/]/).pop():"")||codex,plain4=codex.name.replace(/\.\w+$/,""),name2=line(p.displayName,
24)||(/^(sprite)?sheet$/i.test(plain4)?"My pet":line(plain4,24));from="codex",raw={format:FORMAT,id:free(slug(line(p.id,60)||name2),taken),name:name2,...line(p.description,120)&&{about:line(
p.description,120)},sheet:{file:sheet4.name,cell:[CODEX.w,CODEX.h],shrink:3},animations:ROWS2}}else{let ase=jsons.find(f=>json(f)?.frames);if(ase){let j=json(ase),sheet4=get(typeof j.
meta?.image=="string"?j.meta.image.split(/[\\/]/).pop():"")||pictures.length===1&&pictures[0],plain4=ase.name.replace(/\.\w+$/,"");sheet4||no(`${ase.name} is from Aseprite, but its\
 picture isn’t here. Choose both files together`,!0),from="aseprite",raw={format:FORMAT,id:free(slug(plain4),taken),name:line(plain4,24)||"My mascot",sheet:{file:sheet4.name,aseprite:ase.
name},animations:{}};let s=tagsOf(j).size,big=s&&Math.ceil(Math.max(...s)/LIMITS.cell);big>1&&(raw.sheet.shrink=big)}else pet?no("has a pet.json, but no sheet of 1536 by 1872 besid\
e it"):jsons.length?no("holds no mascot.json"):pictures.length?no("is only a picture. It needs a mascot.json beside it that says where the animations are, or the JSON that Aseprite\
 exports. Choose both files together"):no("is no mascot. It should be a .mascot file, or a zip with a mascot.json in it")}if(raw?.sheet?.aseprite){let f=get(raw.sheet.aseprite),t=f?
tagsOf(json(f)):"isn’t here";if(typeof t=="string")return{pack:null,mascot:null,file:null,from,problems:[oops("sheet.aseprite",`${raw.sheet.aseprite} ${t}`)]};tags=t}let{mascot,files:need=[],
problems}=check(raw,{taken,known:known6,aseprite:!!tags}),done2=more=>({pack:null,mascot,file:null,from,problems:[...problems,...more||[]]});if(!mascot)return done2();let images={},
keep2=[];for(let n of need){let f=get(n),s=f&&sizeOf(f.bytes);if(f){if(!s)return done2([oops(n,"is no PNG or WebP picture")]);if(!s.w||!s.h||s.w>LIMITS.side||s.h>LIMITS.side||s.w*s.
h>LIMITS.area)return done2([oops(n,`is ${s.w} by ${s.h}: too large. ${LIMITS.side} on a side is the most, and ${LIMITS.area/1e6} million pixels in all`)]);try{images[n]=await decode(
f.bytes,s.type)}catch{return done2([oops(n,"can’t be opened, the picture is damaged")])}keep2.push({name:n,bytes:f.bytes})}}let made4=custom(mascot,images,tags);if(problems.push(
...made4.problems),!made4.pack)return done2();let text4=new TextEncoder().encode(JSON.stringify(raw,null,2)+`
`);return tags&&keep2.push({name:raw.sheet.aseprite,bytes:get(raw.sheet.aseprite).bytes}),{pack:made4.pack,mascot,file:zip([{name:"mascot.json",bytes:own3?own3.bytes:text4},...keep2]),
from,problems}}var GAP2=2e4,MOST={outfits:40,colours:16,snacks:16,tricks:24,animations:40,places:12,mascots:4},LARGEST={head:[44,32],neck:[44,32],snack:[16,16],frame:[128,128],prop:[64,64],icon:[
11,11]},{bad:bad2,text:text3,number:number2,whole:whole2,yes:yes2,colour:colour2,id:id2,word:word2,list:list2,some:some2,map:map2,object:object2,either:either2,steps:steps2}=types,
fn={check:(v,at4,c)=>typeof v=="function"?v:bad2(c,at4,"should be a function"),says:"function"},isText2=v=>typeof v=="string",isThing=v=>!!v&&typeof v=="object",drawing2={check:(v,at4,c)=>{
if(Array.isArray(v?.rows)){let rows2=v.rows,w=Math.max(0,...rows2.map(r=>isText2(r)?r.length:0));if(!rows2.every(isText2)||!w)return bad2(c,`${at4}.rows`,"should be a list of texts\
, one for each row");if(w>256||rows2.length>256)return bad2(c,at4,"is larger than 256 by 256");let key=map2(colour2,64,{check:k=>k}).check(v.colours||{},`${at4}.colours`,c);if(!key)
return;let none=[...new Set(rows2.join(""))].filter(k=>k!=="."&&k!==" "&&!key[k]);return none.length?bad2(c,`${at4}.colours`,`has no colour for "${none[0]}"`):{w,h:rows2.length,px:rows2.
flatMap(r=>[...r.padEnd(w,".")].map(k=>key[k]||null))}}return isThing(v)&&v.w>0&&v.h>0&&v.w<=256&&v.h<=256&&v.px?.length===v.w*v.h?{w:v.w,h:v.h,px:Array.from(v.px,x=>/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.
test(x)?x:null)}:bad2(c,at4,'should be a picture: { rows: ["..k..", ...], colours: { k: "#17131f" } }')},says:"picture"},image=[either2([isText2,id2],[isThing,drawing2]),"A picture\
, or the name of one in `pictures`",!0],point3=some2(2,number2(-64,256),"two numbers like [8, 11]"),goods2={id:[id2,"",!0],name:[text3(40),"",!0]},forWhom={for:[list2(id2,40,1),"On\
ly for these mascots"]},price={rarity:[word2(Object.keys(RARITY)),""]},piece=either2([isText2,id2],[isThing,object2({picture:image,pin:[point3,""]})]),DESCRIPTION=object2({id:[id2,
"",!0],name:[text3(40),"",!0],icon:[image[0],""],colour:[colour2,""],pictures:[map2(drawing2,80),""],places:[list2(object2({...goods2,elements:[fn,"",!0],at:[fn,""],hang:[yes2,""],
on:[yes2,""]}),MOST.places),""],avoid:[fn,""],outfits:[list2(object2({...goods2,on:[word2(["head","neck","full"]),"",!0],picture:[image[0],""],pin:[point3,""],head:[piece,""],neck:[
piece,""],fits:[map2(piece,16),""],tones:[some2(3,colour2,"three colours, from dark to light"),""],...forWhom,...price}),MOST.outfits),""],colours:[list2(object2({...goods2,tones:[
some2(3,colour2,"three colours, from dark to light"),"",!0],...forWhom,...price}),MOST.colours),""],snacks:[list2(object2({...goods2,picture:image,...forWhom,...price}),MOST.snacks),
""],animations:[list2(object2({id:goods2.id,name:[text3(40),""],frames:[list2(image[0],120,1),"",!0],feet:[point3,""],fps:[number2(1,30),""],once:[yes2,""],moments:[list2(word2(Object.
keys(STATES)),20),""],for:[list2(id2,40,1),"",!0]}),MOST.animations),""],tricks:[list2(object2({...goods2,steps:[steps2,"",!0],...forWhom}),MOST.tricks),""],mascots:[list2({check:(v,at4,c)=>isText2(
v)||v instanceof Uint8Array?v:bad2(c,at4,"should be the address of a .mascot, or its bytes")},MOST.mascots),""]}),REACT=object2({who:[id2,""],text:[text3(160),""],asked:[yes2,""],onClick:[
fn,""]}),fail=c=>{let l=c.problems.filter(p=>p.level==="error");if(l.length)throw new Error(`pixelMascots: ${l.map(p=>`${p.at} ${p.text}`).join("; ")}`)},INK4=70,tone=c=>[.3,.59,.11].
reduce((n,k,i)=>n+k*parseInt(c.slice(1+i*2,3+i*2),16),0);function peeled(p){let{w,h,px}=p,free2=(x,y)=>x<0||y<0||x>=w||y>=h||!px[y*w+x],out=px.map((c,i)=>{let x=i%w,y=Math.floor(i/
w),rim=[-1,0,1].some(a=>[-1,0,1].some(b=>free2(x+a,y+b)));return c&&rim&&tone(c)<INK4?null:c});return out.filter(Boolean).length*3>px.filter(Boolean).length?{...p,px:out}:p}var dark=c=>tone(
c)<80,EYE="#ffe08a",lent=new WeakMap;function lend(pack){if(lent.has(pack))return lent.get(pack);kitchen(pack);let own3=Object.fromEntries(["draw","total","fps","intro","outro","dr\
ess"].map(k=>[k,pack[k]])),plan=Object.create(null),suits=Object.create(null),{W:W5,H:H5,feet,body}=pack,moved3=mover({W:W5,H:H5,fx:feet.x,fy:feet.y,faces:pack.faces||1,bw:body.w,bh:body.
h}),still2=o=>({...o,from:void 0,mix:1});pack.draw=(n,f,o={})=>{o.from&&!o.from.P&&!pack.custom&&(o=still2(o));let p=plan[n];if(p?.move){let at4=Math.floor(f*pack.fps(p.of)/MOVE_FPS)%
pack.total(p.of),t=p.once?Math.min(1,f/(MOVE_FRAMES-1)):f%MOVE_FRAMES/MOVE_FRAMES;return moved3(pack.draw(p.of,at4,still2(o)),MOVES[p.move](t))}if(p){let pic2=p.frames[p.once?Math.
min(f,p.frames.length-1):f%p.frames.length],out=new Array(W5*H5).fill(null),x0=feet.x-Math.round(pic2.at[0]),y0=feet.y-Math.round(pic2.at[1]);return pic2.px.forEach((c,i)=>{let x=x0+
i%pic2.w,y=y0+Math.floor(i/pic2.w);c&&x>=0&&y>=0&&x<W5&&y<H5&&(out[y*W5+x]=c)}),out}return own3.draw(n,f,o)},pack.total=(n,cycles=1)=>plan[n]?(plan[n].move?MOVE_FRAMES:plan[n].frames.
length)*(plan[n].once?1:cycles):own3.total(n,cycles),pack.fps=n=>plan[n]?plan[n].move?MOVE_FPS:plan[n].fps:own3.fps(n),pack.intro=n=>plan[n]?0:own3.intro(n),pack.outro=n=>plan[n]?0:
own3.outro(n),pack.dress=(wear,tint)=>{let s=suits[wear];return s?own3.dress(s.wear||pack.wear[0].id,s.colour||tint):own3.dress(wear,tint)};let host={plan,suits,mixed:(n,move)=>{let name2=`${n}\
~${move}`;if(!plan[name2]){let once=["fall","getup"].includes(move);plan[name2]={of:n,move,once},pack.anims[name2]={name:`${pack.anims[n].name}, ${MOTIONS[move].toLowerCase()}`,group:"\
Stand-in",once}}return name2}};return lent.set(pack,host),host}var Addon=class{constructor(d,store){Object.assign(this,{d,id:d.id,name:d.name,store,on:!1,undo:new Map,last:-1e9,packs:[]}),
this.from={id:d.id,name:d.name},this.pics=Object.assign(Object.create(null),PICS,d.pictures),this.moves=new Set((d.animations||[]).map(a=>a.id)),this.clothes=new Set((d.outfits||[]).
map(a=>a.id))}get counts(){return Object.fromEntries(["places","outfits","colours","snacks","tricks","mascots"].filter(k=>this.d[k]?.length).map(k=>[k,this.d[k].length]))}named(x){
return`${this.id}:${x}`}check(c){let pic2=(v,at4,[w,h])=>{let p=isText2(v)?this.pics[v]:v;return p?p.w>w||p.h>h?bad2(c,at4,`is ${p.w} by ${p.h}, the largest is ${w} by ${h}`):p.px.
some(Boolean)?p:bad2(c,at4,"is empty: nothing is drawn there"):bad2(c,at4,`is "${v}", and there is no such picture`)},names=(k,l)=>{let seen2=new Set;for(let[i,x]of(l||[]).entries())
seen2.has(x.id)&&bad2(c,`${k}[${i}].id`,`is "${x.id}", and another one is called that too`),seen2.add(x.id)};for(let k of["places","outfits","colours","snacks","animations","tricks"])
names(k,this.d[k]);let sat=(v,on2,at4,pin)=>{let o=isText2(v)||v?.rows||v?.px?{picture:v,pin}:v,p=pic2(o.picture,at4,LARGEST[on2]);return p&&{pic:p,pin:o.pin||(on2==="head"?[(p.w-1)/
2,p.h-1]:[(p.w-1)/2,1])}};this.d.icon&&(this.from.icon=pic2(this.d.icon,"icon",LARGEST.icon)),this.d.colour&&(this.from.colour=this.d.colour),this.wear=(this.d.outfits||[]).map((o,i)=>{
let at4=`outfits[${i}]`;if(o.on==="full")return!o.head&&!o.neck&&!o.tones&&bad2(c,at4,"is a whole costume, and needs `head`, `neck` or `tones`"),{...o,head:o.head&&sat(o.head,"head",
`${at4}.head`),neck:o.neck&&sat(o.neck,"neck",`${at4}.neck`)};if(!o.picture)return bad2(c,`${at4}.picture`,"is missing");let fits2={};for(let[who2,v]of Object.entries(o.fits||{}))fits2[who2]=
sat(v,o.on,`${at4}.fits.${who2}`,o.pin);return{...o,fits:fits2,[o.on]:sat(o.picture,o.on,`${at4}.picture`,o.pin)}}),this.eats=(this.d.snacks||[]).map((x,i)=>({...x,pic:pic2(x.picture,
`snacks[${i}].picture`,LARGEST.snack)})),this.films=(this.d.animations||[]).map((a,i)=>({...a,frames:a.frames.map((x,n)=>{let p=pic2(x,`animations[${i}].frames[${n}]`,LARGEST.frame);
return p&&{...p,at:a.feet||[p.w/2,p.h]}})})),this.acts=(this.d.tricks||[]).map((x,i)=>({...x,steps:this.known(x.steps,c,`tricks[${i}].steps`)}))}known(l,c,at4){return l.map((x,i)=>{
let y={...x},here=`${at4}[${i}]`;x.what&&this.moves.has(x.what)&&(x.do==="play"||x.do==="keep")&&(y.what=this.named(x.what)),x.picture&&!this.pics[x.picture]&&bad2(c,`${here}.pictu\
re`,`is "${x.picture}", and there is no such picture`),x.is?.wears&&this.clothes.has(x.is.wears)&&(y.is={...x.is,wears:this.named(x.is.wears)});for(let k of["steps","then","else"])
x[k]&&(y[k]=this.known(x[k],c,`${here}.${k}`));return x.lists&&(y.lists=x.lists.map((q,n)=>this.known(q,c,`${here}.lists[${n}]`))),y})}play(pack,l){let{mixed}=lend(pack);return stage2=>runner(
{id:pack.id,pics:this.pics,mixed,has:n=>!!pack.anims[n]})(stage2,l)}fit(pack){if(this.undo.has(pack)||!pack.tailor)return;letGo(pack,`${this.id}:`);let{from}=this,host=lend(pack),out=[],
may=x=>!x.for||x.for.includes(pack.id),flip=(pack.faces||1)<0,put2=(l,x)=>{l.push(x),out.push(()=>drop(l,x))},keep2=(x,name2)=>({id:name2,name:x.name,from,auto:!1,...x.rarity&&{rarity:x.
rarity}}),slot=(on2,name2)=>{pack.slots||(pack.slots={},out.push(()=>delete pack.slots));let l=pack.slots;l[on2]||(l[on2]=[],out.push(()=>delete l[on2])),put2(l[on2],name2)},sew=(on2,name2,x)=>{
out.push(()=>pack.tailor[on2](name2,null));let own3=fitted(name2,pack.id)||x,cut4=own3===x?sewn(pack.custom?x.pic:peeled(x.pic),x.pin,flip):sewn(own3,own3.pin);own3.front&&(cut4.front=
sewn(own3.front,own3.front.pin)),pack.tailor[on2](name2,cut4),slot(on2,name2)},dye=(name2,tones2)=>{out.push(()=>pack.tailor.colour(name2,null)),pack.tailor.colour(name2,tones2,dark(
tones2[1])?EYE:void 0)};for(let x of this.wear.filter(may)){let name2=this.named(x.id);if(x.on!=="full"){sew(x.on,name2,x.fits[pack.id]||x[x.on]),put2(pack.wear,keep2(x,name2));continue}
let parts2=["neck","head"].filter(on2=>x[on2]),dyed=x.tones&&pack.tailor.colour;if(!(!parts2.length&&!dyed)){for(let on2 of parts2)sew(on2,`${name2}.${on2}`,x[on2]);dyed&&dye(name2,
x.tones),host.suits[name2]={wear:parts2.map(on2=>`${name2}.${on2}`).join("+"),colour:dyed&&name2},out.push(()=>delete host.suits[name2]),slot("full",name2),put2(pack.wear,keep2(x,name2))}}
for(let x of pack.tailor.colour?(this.d.colours||[]).filter(may):[]){let name2=this.named(x.id);dye(name2,x.tones),put2(pack.colours,{...keep2(x,name2),swatch:x.tones[1]})}for(let x of this.
eats.filter(may)){let name2=this.named(x.id),mine=this.store.save.pets[pack.id];mine&&(mine.snacks[name2]??=0),out.push(serve(pack,keep2(x,name2),fitted(name2,pack.id)||x.pic))}for(let x of this.
films.filter(may)){let name2=this.named(x.id);host.plan[name2]={fps:x.fps||8,once:!!x.once,frames:x.frames.map(p=>flip?{...mirrored(p),at:[p.w-p.at[0],p.at[1]]}:p)},pack.anims[name2]=
{name:x.name||x.id,group:this.name,once:!!x.once};for(let s of x.moments||[])Array.isArray(pack.states[s])&&put2(pack.states[s],name2);out.push(()=>delete pack.anims[name2])}for(let x of this.
acts.filter(may))pack.acts||(pack.acts=[],out.push(()=>delete pack.acts)),put2(pack.acts,{id:this.named(x.id),name:x.name,from,play:this.play(pack,x.steps)});this.undo.set(pack,out),
album.clear()}strip(pack){let l=this.undo.get(pack);if(this.undo.delete(pack),l)for(let fn2 of l.reverse())fn2();treasures(pack)}};function createAddons({store,places:places2,rules}){
let all2=[],spots2=(x,on2)=>{for(let p of x.d.places||[]){let id3=x.named(p.id);if(on2){let safe=(f,none)=>f&&(e=>attempt(x,()=>f(e))??none);places2.push({...p,id:id3,from:x.from,elements:safe(
p.elements,[]),at:safe(p.at)}),rules.places.push(id3),rules.defaults.places??=[places2[0].id],p.on!==!1&&rules.defaults.places.push(id3)}else drop(places2,places2.find(q=>q.id===id3)),
drop(rules.places,id3),drop(rules.defaults.places,id3)}},attempt=(x,f)=>{try{return f()}catch(e){x.told||console.error(`pixel mascots: ${x.name}`,e),x.told=!0;return}},bytesOf=async v=>isText2(
v)?new Uint8Array(await(await fetch(v)).arrayBuffer()):v,invite=async x=>{for(let v of x.d.mascots||[])try{let{pack,problems}=await open([{name:"guest.mascot",bytes:await bytesOf(v)}],
{known:store.packs.map(p=>p.id)});if(!x.on||!all2.includes(x))return;if(!pack)throw new Error(problems.map(p=>`${p.at} ${p.text}`).join("; "));if(store.pack(pack.id)){console.warn(
`pixel mascots: ${x.name} brings "${pack.id}", and one with that name lives here already`);continue}pack.from=x.from,x.packs.push(pack),store.add(pack)}catch(e){console.error(`pixe\
l mascots: ${x.name}`,e)}},start=x=>{x.on=!0,spots2(x,!0);for(let p of store.packs)x.fit(p);invite(x)},stop=x=>{x.on=!1,spots2(x,!1);for(let p of x.packs.splice(0))store.pack(p.id)===
p&&store.remove(p.id,!1);for(let p of[...x.undo.keys()])x.strip(p)},who2=(x,{who:id3,asked})=>{let w=store.world;if(!x.on||!all2.includes(x)||!w||w.gone||w.calm(asked)||!asked&&now()-
x.last<GAP2)return null;let l=w.pets.filter(p=>(!id3||p.id===id3)&&!p.gone&&!p.dead&&!p.held&&!p.silent);return l.length?{w,l}:null},checked=(type,v)=>{let c={problems:[]},out=type.
check(v,"",c);return fail(c),out};return{list:all2,avoid:()=>all2.flatMap(x=>x.on&&x.d.avoid&&attempt(x,()=>[...x.d.avoid()])||[]),fit:pack=>all2.forEach(x=>x.on&&x.fit(pack)),strip:pack=>all2.
forEach(x=>x.strip(pack)),tune(without2){let l=all2.filter(x=>x.on===without2.includes(x.id));for(let x of l)(x.on?stop:start)(x);return!!l.length},extend(raw){let c={problems:[]},
d=DESCRIPTION.check(raw,"",c);if(fail(c),d.id==="roof"||all2.some(x2=>x2.id===d.id))throw new Error(`pixelMascots: "${d.id}" is taken already`);let x=new Addon(d,store);x.check(c),
fail(c),all2.push(x),store.retune();let react=(what2,opts={})=>{let o=checked(REACT,opts),l=what2;if(isText2(what2)){if(l=x.acts.find(a=>a.id===what2)?.steps,!l)throw new Error(`pi\
xelMascots: there is no trick "${what2}"`)}else if(what2){let p2={problems:[]};l=x.known(steps2.check(what2,"steps",p2)||[],p2,"steps"),fail(p2)}let free2=who2(x,o);if(!free2)return!1;
let{w}=free2,p=l&&one(free2.l.filter(q=>q.pack.tailor&&w.free(q,!0))),words=w.settings.bubbles&&o.text,click=o.onClick||!1;if(!p&&!words)return!1;if(x.last=now(),p){let play=x.play(
p.pack,l);w.scene(stage2=>(words&&p.say(words,o.onClick||null,5e3),play(stage2)),{lead:p,busy:!0})}else w.news(one(free2.l),words,"","",click);return!0};return{react,say:(words,opts={})=>react(
null,{...opts,text:words}),remove:()=>{if(!all2.includes(x))return;let was=x.on;x.on=!1,drop(all2,x),was&&stop(x),store.retune()}}}}}var PARTS={melody:`G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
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
:6"},WORDS2=[[0,"Silent night,"],[1,"holy night"],[2,"All is calm,"],[3,"all is bright"],[4,"Round yon Virgin"],[5,"Mother and Child"],[6,"Holy Infant so"],[7,"tender and mild"],[8,
"Sleep in heavenly peace"],[10,"Sleep in heavenly peace"]],FIRST2={melody:["gus","rollo","brick","nimbo","nook","bruno","cobble","moby"],alto:["brick","nook","rollo","nimbo","cobbl\
e","bruno","moby","gus"],bass:["moby","bruno","cobble"],tenor:["bruno","nook","cobble","brick","moby"],bells:["nimbo","rollo","brick"],high:["rollo","nimbo","brick","gus"],drone:["\
cobble","moby","bruno"]},LOW=["bass","tenor","drone"],HIGH=["bells","high"],LOUD={melody:1,alto:.62,bass:.8,tenor:.5,bells:.3,high:.34,drone:.45},STEP2={C:0,D:2,E:4,F:5,G:7,A:9,B:11},
read2=text4=>{let at4=0;return text4.split(/[\s|]+/).flatMap(w=>{let[name2,beats=1]=w.split(":"),start=at4;return at4+=beats*.35,name2==="-"?[]:[{at:start,d:beats*.35,n:12*(+name2[1]+
1)+STEP2[name2[0]]}]})},NOTES=Object.fromEntries(Object.entries(PARTS).map(([k,text4])=>[k,read2(text4)]));function castCarol(ids2,heights2={}){let left2=[...new Set(ids2)],out=new Map;
for(;left2.length;)for(let part3 of Object.keys(FIRST2).slice(0,left2.length)){let guests=left2.filter(x=>!FIRST2.melody.includes(x)),id3=FIRST2[part3].find(x=>left2.includes(x))||
guests.find(x=>LOW.includes(part3)?heights2[x]<56:HIGH.includes(part3)&&heights2[x]>68)||guests[0]||left2[0];left2.splice(left2.indexOf(id3),1),out.set(id3,{part:part3,loud:LOUD[part3],
notes:NOTES[part3]})}return out}function carolFor(ids2,heights2){return{length:72*.35,words:WORDS2.map(([bar,text4])=>[bar*6*.35,text4]),parts:Object.fromEntries([...castCarol(ids2,
heights2)].map(([id3,{notes}])=>[id3,notes.map(({at:at4,d})=>[at4,d])]))}}var hum=(k,n,d)=>k.chip(0,d,k.note(n),{w:k.TRI,vib:[5,.12],env:k.sung(d)});var tunesOf=({chip:chip2,mix:mix6,note:note3,TRI:TRI2,DOWN:DOWN4,FADE:FADE2,SWELL:SWELL2})=>{let STEP7={C:0,D:2,E:4,F:5,G:7,A:9,B:11},half=s=>12*(+s.at(-1)+1)+STEP7[s[0]]+(s[1]==="\
#"?1:s[1]==="b"?-1:0),line4=(text4,step3,o)=>{let at4=0;return text4.split(/\s+/).flatMap(w=>{let[name2,n=1]=w.split(":"),d=n*step3,from=at4;return at4+=d,name2==="-"?[]:[chip2(from,
d*(o.short||.95),note3(half(name2)),{env:DOWN4,...o})]})},HIT={k:at4=>chip2(at4,.11,[[0,170],[1,45]],{w:TRI2,env:DOWN4,g:1.5}),s:at4=>chip2(at4,.11,3400,{w:"noise",env:DOWN4,g:.6}),
h:at4=>chip2(at4,.035,9e3,{w:"noise",env:DOWN4,g:.3})},song=(step3,lead,bass,{drums="",lead2,loud=.65,echo,low={},...o}={})=>mix6([line4(lead,step3,{duty:.25,vib:[6,.12],...o}),lead2?
line4(lead2,step3,{duty:.125,g:.45,...o}):[],bass?line4(bass,step3,{w:TRI2,g:1.2,...low}):[],[...drums].flatMap((c,i)=>HIT[c]?[HIT[c](i*step3)]:[])],{loud,echo});return{"enter-cobb\
le":()=>song(.1,"E3:2 E3 G3:2 A3:3 E3 G3 E4:5","E2:5 A2:4 E2:6",{duty:.5,drums:"k.ss.k.ss.k",loud:.7}),"enter-rollo":()=>song(.09,"E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5","E3:3 A3:3 \
E3:3 D3:6",{duty:.25,vib:[8,.5],drums:"h.kh.hk.h",loud:.6}),"enter-bruno":()=>song(.14,"C4:2 E4:2 G4:3 - F4 E4:4","C3:2 G3:2 C3:4 C3:5",{w:TRI2,lead2:"-:9 C7 - C7:2",loud:.65}),"en\
ter-gus":()=>song(.09,"G4 G4 - G4 - Bb4:2 A4 - G4 F#4 - C5:5","G2:3 D3:3 G2:3 D3:3 C3:5",{duty:.125,drums:"k.sk.sk.sk.k",loud:.7}),"enter-moby":()=>song(.16,"C3:2 G3:3 F3 E3:2 C4:5",
"C2:5 G2:3 C2:5",{w:TRI2,vib:[4,.4],g:1.3,loud:.65,echo:[.16,.3]}),"enter-brick":()=>song(.11,"C4 C4 - F4 - C4 - G4 F4 - F4:5","F2:3 C2:3 F2:4 F2:5",{duty:.5,drums:"kk.s.k.kk.s",loud:.65}),
"enter-nimbo":()=>song(.08,"C5 E5 G5 B5 E6 B5 G5 B5 D6 F#6 A6:2 G6:6","C3:5 D3:5 G3:7",{duty:.125,loud:.55,echo:[.12,.35]}),"enter-nook":()=>song(.1,"E5 C5 - E5 C5 - G4 C5 E5 G5:2 \
F5 E5:4","C3:3 C3:3 E3:2 G2:4 C3:3",{duty:.25,drums:"k.kk.k.s.s.h",loud:.6}),spy:()=>song(.13,"E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4","E2:2 E3:2 F2:2 F3:2 F#\
2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4",{duty:.125,drums:"h.hhh.hhh.hhh.hhh.hhh.hh"}),march:()=>song(.12,"D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6","D\
2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6",{duty:.5,drums:"k.ssk.k.k.ssk.k.k.ssk.k.k.ssk.k.",loud:.7}),royal:()=>song(.13,"D5:3 D5 D5:2 A4:2 D5:2 E5:2 F#5:4 E5:3 E5 E5:2 A4:2 E5:2 F#\
5:2 G5:4 F#5:3 G5 A5:4 D5:2 E5:2 F#5:4 E5:4 D5:8","D3:4 D3:4 D3:4 D3:4 A2:4 A2:4 A2:4 A2:4 D3:4 B2:4 G2:4 A2:4 D2:8",{duty:.5,lead2:"F#4:3 F#4 F#4:2 F#4:2 A4:2 A4:2 A4:4 C#5:3 C#5 \
C#5:2 A4:2 C#5:2 D5:2 E5:4 D5:3 E5 F#5:4 A4:2 C#5:2 D5:4 C#5:4 A4:8",drums:"k...s.ssk...s...k...s.ssk...s...k...s.ssk.s.s.s.k",loud:.6}),banquet:()=>song(.13,"A4:2 C5:2 D5:2 E5:3 F\
5 E5:2 D5:2 B4:2 G4:2 A4:3 B4 C5:2 A4:2 C5:2 D5:2 E5:3 F5 E5:2 D5:2 B4:2 G#4:2 A4:6","A2:4 E3:2 A2:4 E3:2 G2:4 D3:2 F2:4 C3:2 A2:4 E3:2 A2:4 E3:2 E2:4 E3:2 A2:6",{w:TRI2,env:FADE2,
duty:.5,drums:"k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.k..hk.",loud:.6}),monster:()=>song(.15,"C3:3 -  C3:3 - Eb3:2 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 C3:6","C2:4 C2:4 Eb2:4 C#2\
:4 C2:4 F#2:4 F2:4 C2:6",{duty:.5,drums:"k...k...k...k...k...k...k...k",loud:.75}),shanty:()=>song(.11,"D5:2 A4 D5:2 E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 D5 C5:3 D5:2 A4 D5:2 E5 F5\
:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6","D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 A2:3 D3:6",{duty:.5,loud:.6}),banana:()=>song(.1,"G4 - C5 - E5 E5 - C5 D5 - B4 - \
G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4","C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 C3:3 C3\
 C3:4",{duty:.5,drums:"k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh",loud:.6}),disco:()=>song(.12,"A4 - C5 D5 - E5 - D5 C5 - A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:3 G5 E5:4 A5:4","A2 A3 A2 \
A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4",{drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.k",loud:.7}),groove:()=>song(.125,"E5:2 - D5 C5\
:2 D5 - C5:2 - A4 C5:2 - - E5:2 - G5 E5:2 D5 - D5:2 - C5 A4:2 - -","A2:2 - A2 A3:2 - A2 F2:2 - F2 F3:2 - F2 C3:2 - C3 C3:2 - C3 G2:2 - G2 G3:2 G2:2",{duty:.25,vib:[5,.08],short:.8,
g:.5,low:{short:1},drums:"k.h.s.h.k.hks.h.k.h.s.h.k.hks.hh",loud:.5}),lofi:()=>song(.19,"E5:3 D5 B4:2 G4:2 A4:3 B4 G4:4 E5:3 D5 B4:2 D5:2 A4:6","C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6",
{w:TRI2,drums:"k..hs..hk.khs..hk..hs..hk.khs",loud:.5,echo:[.19,.25]}),romance:()=>song(.24,"E5:3 F5 G5:2 C5:2 A5:3 G5 E5:4 D5:3 E5 F5:2 B4:2 C5:5","C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C\
3:5",{w:TRI2,vib:[5,.35],loud:.6,echo:[.24,.3],low:{duty:.5,w:"pulse",g:.35}}),savanna:()=>song(.17,"G4:4 A4:2 C5:6 D5:2 C5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6","C3:2 G3:2 C3:2 G3\
:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8",{duty:.5,drums:"k..k.hk..k.hk..k.hk..k.hk..k.hk..k.h",loud:.6,echo:[.17,.2]}),montage:()=>song(.12,"E4 - E4 G4 \
- A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5","E2 E2 E2 E2 E2 E2 E2 E2 G2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5",{duty:.5,
drums:"k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk",loud:.7}),temple:()=>song(.12,"A4:2 A4 C5:3 E5:2 D5:2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 E5:6","A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A\
2:6",{drums:"k..k..s.k..k..s.k..k..s.k",loud:.7}),bossa:()=>song(.14,"E5:2 G5 - E5:3 D5 - C5:2 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4 B4:4 C5:5","C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D\
3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5",{w:TRI2,drums:"h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh",loud:.5}),news:()=>song(.1,"G5 G5 G5 - C6:2 G5:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6",
"C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6",{duty:.5,drums:"k.hhk.hhk.hhk.hhk.hk.k",loud:.6}),musicbox:()=>song(.2,"E6:2 G6 C6:2 G5 A5 B5 C6 D6:3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4","C4:3 E4:3\
 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4",{w:TRI2,env:FADE2,vib:[0,0],loud:.5,echo:[.2,.3],low:{g:.6,env:FADE2}}),toccata:()=>song(.11,"E5 D5 E5:5 - B4 C5 D5 C5 B4 A4:4 - G#4 A4 B4 C5 D5 E5 \
F5 E5:3 D5 C5 B4 A4:7","A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7",{duty:.5,loud:.65,echo:[.11,.35],low:{duty:.25,w:"pulse",g:.6}}),opera:()=>song(.2,"C5:2 E5 G5:4 F5 E5 F5:2 A5:5 G5:2 F5\
 E5:2 D5:2 G5:2 C6:7","C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7",{duty:.125,vib:[6,.8],loud:.65,echo:[.2,.25]}),desert:()=>song(.15,"E4:3 F4 \
G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6","E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6",{drums:"k..hk.h.k..hk.h.k..hk.h.k",loud:.6,vib:[6,.5]}),
magicshow:()=>song(.12,"C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5","C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G2:2 C3:5",
{duty:.5,drums:"k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),chase:()=>song(.075,"E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 - E6:5",
"E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5",{duty:.125,drums:"k.s.k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),arcade:()=>song(.09,"C5 E5 G5\
 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5","C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3:2 C\
3:5",{duty:.5,loud:.55}),accordion:()=>song(.17,"E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5","A2 E3 E3 A2 E3 E3 A2 E3 E3 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5",{duty:.5,
vib:[7,.5],lead2:"C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5",loud:.55}),record:()=>song(.15,"G4:2 C5:2 E5:2 G5:4 E5:2 F5:2 D5:2 B4:2 A5:4 F5:2 E5:2 D5:2 B4:2 C5:4","C3:2\
 G3:2 G3:2 C3:2 G3:2 G3:2 G2:2 G3:2 G3:2 F2:2 A3:2 A3:2 G2:2 G3:2 G3:2 C3:4",{duty:.5,vib:[5,.2],drums:"h..h....h.h.....h...h..h......h.h",loud:.5,low:{g:.9}}),solo:()=>song(.08333333333333333,
"E4 G4 A4:2 - C5 D5:2 E5:3 G5 E5:2 D5 C5:2 A4 - C5 D5 C5 A4:2 G4:2 E4 G4 A4:4","A2:4 A2:4 C3:4 D3:4 F2:4 G2:4 A2:8",{duty:.5,vib:[6,.2],drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.",loud:.6}),
dojo:()=>song(.17,"A4:2 C5 D5:3 E5:2 G5 E5:3 D5:2 C5 A4 G4 A4:8","A2:6 A2:6 D3:3 G2:2 A2:8",{duty:.125,vib:[5,.6],drums:"k.....k.....k..k.k",loud:.6,echo:[.17,.3]}),space:()=>song(
.22,"B4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6","B2:6 A2:6 E2:4 F#2:6",{w:TRI2,vib:[7,.9],loud:.6,echo:[.22,.45]}),tiptoe:()=>song(.14,"C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - E\
b5 - F#5 - G5 - Ab5 - B4 - C5:3","C3 -:3 G2 -:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3",{duty:.125,short:.55,loud:.5}),choir:()=>song(.3,"G4:2 C5:2 E5:4 D5:2 F5:2 E5:5",
"C3:4 C3:4 G2:4 C3:5",{duty:.5,vib:[5,.25],env:SWELL2,lead2:"E4:2 G4:2 C5:4 B4:2 D5:2 C5:5",loud:.55,echo:[.15,.4]}),island:()=>song(.16,"G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G\
5 E5:2 D5:5","G2:2 D3 D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3 G3 C3:2 G3 G3 G2:5",{w:TRI2,loud:.55}),ragtime:()=>song(.1,"E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5\
 G5 A5 B5 C6:4","C3 G3 C3 G3 E3 G3 C3 G3 A2 E3 A2 E3 A2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4",{duty:.25,short:.8,loud:.6}),snowtune:()=>song(.15,"G5 E5 C5 E5 G5:2 A5 G\
5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F5 E5 C5:3 C6:4","C3:3 G2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4",{w:TRI2,env:FADE2,loud:.5,echo:[.15,.25],drums:"h.hh.hh.hh.hh.hh.hh.hh.hh"}),showdown:()=>song(
.16,"A4 -  E5:3 D5 C5 B4:5 G4 - D5:3 C5 B4 A4:7","A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7",{w:TRI2,vib:[5,.5],loud:.65,echo:[.24,.45],drums:"k.hhk.hhk.hhk.hhk.hhk"})}};var RATE=44100,TAU2=Math.PI*2,line2=(p,t,log2)=>{if(!Array.isArray(p))return p;let i=0;for(;i<p.length-1&&p[i+1][0]<=t;)i++;let a=p[i],b=p[i+1];if(!b||t<=a[0])return a[1];let k=(t-
a[0])/(b[0]-a[0]);return log2?a[1]*(b[1]/a[1])**k:a[1]+(b[1]-a[1])*k},edge=(n,N4,a,r)=>Math.min(1,n/(a*RATE+1),(N4-n)/(r*RATE+1)),FRAME=1/60,LEVELS2=15,WIDE=32,table2=fn2=>{let l=Array.
from({length:WIDE},(_,i)=>fn2(i/WIDE)),top=Math.max(...l.map(Math.abs));return l.map(v=>Math.round((v/top+1)/2*LEVELS2)/LEVELS2*2-1)},TRI=table2(t=>1-4*Math.abs(t-.5)),throat=(f,form,roll2=.6)=>{
let amp=Array.from({length:15},(_,i)=>form.reduce((m,[c,wide3,k])=>m+k/(1+(((i+1)*f-c)/wide3)**2),.03)/(i+1)**roll2);return table2(t=>amp.reduce((v,k,i)=>v+k*Math.sin(TAU2*(i+1)*t+
i*i*.35),0))},soft=(p,w)=>p<w?2*(p/w)-(p/w)**2-1:p>1-w?((p-1)/w)**2+2*(p-1)/w+1:0,read3=(w,p,plain4)=>{let i=Math.floor(p*WIDE);return plain4?w[i]+(w[(i+1)%WIDE]-w[i])*(p*WIDE-i)*plain4:
w[i]};function chip(at4,d,f,{w="pulse",duty=.5,arp=[1],pace=1,vib=[0,0],env,g=1}={}){let N4=Math.round(d*RATE),x=new Float32Array(N4),duties=[duty].flat(),span=Math.round(FRAME*RATE),
noise2=w==="noise"||w==="metal",p=0,bits=32767,turn2=0,up=0,half=.5,amp=0,plain4=0,still2=0;for(let n=0;n<N4;n++){if(n%span===0){let i=n/span,t=Math.min(1,n/N4);turn2=line2(f,t,!0)*
arp[Math.floor(i/pace)%arp.length]*2**(vib[1]*Math.sin(TAU2*vib[0]*i*FRAME)/12)/RATE,plain4=clamp((280-turn2*RATE)/100,0,1),half=duties[Math.min(i,duties.length-1)],amp=Math.round(
clamp(env?line2(env,t):1,0,1)*LEVELS2)/LEVELS2}if(still2+=(amp-still2)*.02,p+=turn2,noise2)for(;p>=1;){p-=1;let b=(bits^bits>>1)&1;bits=bits>>1|b<<14,w==="metal"&&(bits=bits&-65|b<<
6),up=bits&1?1:-1}else p-=Math.floor(p);let v=noise2?up:w==="pulse"?(p<half?1:-1)+soft(p,turn2)-soft((p+1-half)%1,turn2)+1-2*half:read3(w,p,plain4);x[n]=v*g*still2*Math.min(1,(N4-n)/
90)}return{at:at4,x}}var tune=(at4,notes,o={})=>{let t=at4;return notes.flatMap(([n,long])=>{let from=t;return t+=long*FRAME,n==null?[]:[chip(from,long*FRAME,note(n),{env:DOWN2,...o})]})},
note=n=>440*2**((n-69)/12),DOWN2=[[0,1],[1,.35]],FADE=[[0,1],[1,0]],SWELL=[[0,.2],[.4,1],[1,0]];function mix2(parts2,{loud=1,echo}={}){parts2=[parts2].flat(3);let N4=Math.max(...parts2.
map(p=>Math.round(p.at*RATE)+p.x.length)),gap=echo?Math.round(echo[0]*RATE):0,out=new Float32Array(N4+2*gap);for(let{at:at4,x}of parts2)for(let i=0,o=Math.round(at4*RATE);i<x.length;i++)
out[o+i]+=x[i];for(let i=gap;gap&&i<out.length;i++)out[i]+=out[i-gap]*echo[1];let W5=RATE/20,e=new Float32Array(out.length),dull=0,flat=0,last=0,sum2=0,top=1e-6,peak=1e-6;for(let i=0;i<
out.length;i++){let was=flat;dull+=(out[i]-dull)*.68,flat=dull-last+.995*flat,last=dull,out[i]=flat,e[i]=3*(flat-.86*was)**2,sum2+=e[i]-(i>=W5?e[i-W5]:0),top=Math.max(top,sum2/W5),
peak=Math.max(peak,Math.abs(flat))}let k=Math.min(.1*loud/Math.sqrt(top),1.5/peak);for(let i=0;i<out.length;i++)out[i]=Math.tanh(out[i]*k*1.1)*.82*edge(i,out.length,0,.01);return out}
var sung=d=>[[0,.25],[Math.min(.3,.06/d),1],[Math.max(.5,1-.12/d),.8],[1,0]],KIT={sung,chip,tune,mix:mix2,throat,table:table2,note,TRI,DOWN:DOWN2,FADE,SWELL},SHARED={...tunesOf(KIT),
scratch:()=>mix2([chip(0,.14,[[0,900],[1,4200]],{w:"metal",env:SWELL}),chip(.13,.2,[[0,3800],[1,420]],{w:"metal",env:SWELL,g:1.2}),chip(.05,.28,[[0,240],[.3,760],[1,90]],{duty:.25,
env:DOWN2,g:.6})],{loud:.7}),feedback:()=>mix2([chip(0,.32,[[0,1250],[.7,1720],[1,1650]],{w:TRI,vib:[9,.3],env:[[0,0],[.45,1],[.7,.8],[1,0]]})],{loud:.4}),micdrop:()=>mix2([chip(0,
.13,[[0,260],[1,60]],{w:TRI,env:DOWN2,g:1.8}),chip(0,.06,2600,{w:"noise",env:DOWN2,g:.7}),chip(.5,.08,[[0,230],[1,80]],{w:TRI,env:DOWN2,g:.9}),chip(.81,.06,[[0,210],[1,90]],{w:TRI,
env:DOWN2,g:.5})],{loud:.8,echo:[.13,.2]}),referee:()=>mix2([[0,.09],[.13,.34]].map(([t,d])=>[chip(t,d,[[0,2450],[.15,2900],[1,2800]],{w:TRI,vib:[27,1.1],env:[[0,.3],[.1,1],[.85,.8],
[1,0]]}),chip(t,d,6200,{w:"noise",env:SWELL,g:.14})]),{loud:.62,echo:[.09,.15]}),twang:()=>mix2([chip(0,.03,7e3,{w:"metal",env:DOWN2,g:.8}),chip(.01,.42,[[0,1180],[.12,760],[1,590]],
{w:TRI,vib:[19,1.5],env:DOWN2,g:1.2}),chip(.01,.2,[[0,2360],[1,1300]],{duty:.25,vib:[19,1.5],env:FADE,g:.35}),chip(.05,.16,[[0,2200],[.5,7600],[1,3400]],{w:"noise",env:SWELL,g:.35})],
{loud:.65}),rolling:()=>mix2([[0,.07,.145,.225,.315,.415,.525,.65].map((t,i)=>[chip(t,.045,[[0,(i%2?390:440)-12*i],[1,210]],{w:TRI,env:DOWN2}),chip(t,.03,3200-150*i,{w:"noise",env:FADE,
g:.25})]),[.8,.9,.98,1.04,1.085,1.12].map((t,i)=>chip(t,.04,[[0,i%2?620:540],[1,300]],{w:TRI,env:DOWN2,g:.9-.12*i}))],{loud:.55}),cricket:()=>mix2([0,.62].map(t=>[0,.05,.1].map(u=>chip(
t+u,.035,[[0,4100],[1,4350]],{w:TRI,env:SWELL}))),{loud:.42}),sting:()=>mix2([chip(0,.34,[[0,150],[.15,82],[1,52]],{w:TRI,env:DOWN2,g:1.5}),chip(0,.16,[[0,620],[.3,430],[1,330]],{w:TRI,
env:DOWN2,g:.7}),chip(0,.07,[[0,2400],[1,700]],{w:"noise",env:FADE,g:.8})],{loud:.9}),magic:()=>mix2([chip(0,.2,[[0,260],[1,1560]],{duty:.25,env:SWELL,g:.7}),chip(.17,.12,[[0,8e3],
[1,2600]],{w:"noise",env:FADE,g:.5}),[84,91,88,96].map((n,i)=>chip(.18+i*.055,.15,note(n),{w:TRI,env:FADE}))],{loud:.6,echo:[.09,.22]}),drumroll:()=>mix2([Array.from({length:26},(_,i)=>chip(
i*.045,.05,2300+i%2*500,{w:"noise",env:DOWN2,g:.25+i*.022})),Array.from({length:13},(_,i)=>chip(i*.09,.06,[[0,210],[1,150]],{w:TRI,env:DOWN2,g:.3+i*.03}))],{loud:.6}),yellowcard:()=>mix2(
[chip(0,.09,note(67),{duty:.25,env:DOWN2}),chip(.11,.34,note(63),{duty:.25,vib:[6,.25],env:DOWN2}),chip(.11,.3,note(48),{w:TRI,env:DOWN2})],{loud:.6}),redcard:()=>mix2([[[60,63,66],
0,.16],[[59,62,65],.2,.16],[[54,57,60],.4,.75]].map(([l,t,d])=>l.map(n=>chip(t,d,note(n),{duty:.25,vib:d>.3?[5,.3]:[0,0],env:DOWN2,g:.6}))).concat([chip(.4,.5,[[0,120],[1,40]],{w:TRI,
env:DOWN2,g:1.8}),chip(.4,.4,5e3,{w:"noise",env:FADE,g:.4})]),{loud:.75}),boo:()=>mix2([0,1,2,3,4,5].map(i=>chip(i*.05,1-i*.03,[[0,150+i*17],[.25,172+i*19],[1,118+i*14]],{w:throat(
160+i*17,[[330,130,1],[780,240,.4]],.6),vib:[4+i*.6,.35],env:SWELL,g:.6})),{loud:.65,echo:[.07,.25]}),tada:()=>mix2([[60,64,67,72].map(n=>chip(0,.1,note(n),{duty:.25,env:DOWN2})),[
65,69,72,77].map(n=>chip(.14,.6,note(n),{duty:.25,vib:[6,.2],env:DOWN2})),chip(.14,.5,9e3,{w:"noise",env:FADE,g:.5})],{loud:.75}),powerdown:()=>mix2([chip(0,1.3,[[0,520],[.25,430],
[1,38]],{duty:.25,env:[[0,1],[.7,.8],[1,0]]}),chip(.05,1.2,[[0,262],[1,30]],{w:TRI,vib:[5,.8],env:DOWN2})],{loud:.7}),startup:()=>mix2([tune(0,[[60,6],[67,6],[72,6],[76,6],[79,30]],
{w:TRI,env:FADE}),chip(.4,.7,note(84),{duty:.125,env:FADE,g:.4}),chip(.4,.7,note(88),{duty:.125,env:FADE,g:.4})],{loud:.7,echo:[.14,.3]}),snooze:()=>mix2([chip(0,.42,[[0,88],[.6,112],
[1,96]],{w:TRI,arp:[1,1.3],pace:2,env:SWELL,g:1.4}),chip(.02,.4,[[0,900],[1,1500]],{w:"noise",env:SWELL,g:.3})],{loud:.6}),crowd:()=>mix2([chip(0,1.7,[[0,1500],[.2,3600],[.6,3e3],[
1,1400]],{w:"noise",env:SWELL,g:.9}),[0,1,2,3,4,5].map(i=>chip(.05+i*.07,1.2-i*.08,[[0,330+47*i],[.3,520+61*i],[1,430+40*i]],{duty:.25,vib:[7+i,.7],env:SWELL,g:.3})),[.2,.55,.95].map(
t=>chip(t,.16,[[0,1500],[1,2300]],{w:TRI,env:SWELL,g:.5}))],{loud:.7}),groan:()=>mix2([chip(0,1.1,[[0,1700],[1,600]],{w:"noise",env:SWELL,g:.5}),[0,1,2,3,4].map(i=>chip(i*.03,1.1,[
[0,300+36*i],[.25,290+34*i],[1,170+22*i]],{duty:.25,vib:[5+i,.4],env:SWELL,g:.45}))],{loud:.65}),coin:()=>mix2([tune(0,[[81,5],[88,18]],{env:FADE,duty:.5})],{loud:.7}),snailbell:()=>mix2(
[[0,91],[.16,95],[.34,98]].map(([t,n])=>[chip(t,.4,note(n),{w:TRI,env:FADE}),chip(t,.14,note(n+12),{duty:.25,env:FADE,g:.25})]),{loud:.5,echo:[.15,.22]}),bundle:()=>mix2([chip(0,.2,
[[0,150],[1,48]],{w:TRI,g:1.7,env:DOWN2}),chip(0,.13,[[0,1500],[1,380]],{w:"noise",env:FADE,g:.9}),chip(.11,.06,1900,{w:"noise",env:SWELL,g:.3}),chip(.17,.05,[[0,210],[1,120]],{w:TRI,
env:DOWN2,g:.7})],{loud:.8}),strain:()=>mix2([[0,.09],[.1,.08],[.19,.07],[.27,.1]].map(([t,d],i)=>[chip(t,d,[[0,230+45*i],[1,300+60*i]],{duty:.125,arp:[1,0],env:SWELL,g:.8}),chip(t,
d,2600+500*i,{w:"noise",env:SWELL,g:.3})]),{loud:.42}),unknot:()=>mix2([chip(0,.03,7600,{w:"noise"}),chip(.01,.13,[[0,1250],[1,300]],{duty:.5,env:FADE,g:.8}),chip(.03,.26,[[0,1600],
[.4,6800],[1,2400]],{w:"noise",env:SWELL,g:.6}),chip(.02,.16,[[0,260],[1,520]],{w:TRI,env:DOWN2})],{loud:.75}),unfold:()=>mix2([chip(0,.2,[[0,1300],[.5,3600],[1,1500]],{w:"noise",env:SWELL}),
chip(.15,.09,[[0,900],[1,420]],{w:"noise",env:FADE,g:.8}),chip(.15,.08,[[0,130],[1,70]],{w:TRI,env:DOWN2,g:.8})],{loud:.5}),dressed:()=>mix2([chip(0,.09,[[0,1800],[1,4200]],{w:"noi\
se",env:SWELL,g:.7}),chip(.07,.07,[[0,260],[1,170]],{w:TRI,env:DOWN2,g:1.2}),tune(.11,[[83,4],[90,12]],{w:TRI,env:FADE})],{loud:.6}),find1:()=>mix2([tune(0,[[79,5],[84,14]],{w:TRI,
env:FADE,g:1.1})],{loud:.6,echo:[.12,.2]}),find2:()=>mix2([tune(0,[[76,5],[79,5],[84,18]],{w:TRI,env:FADE,g:1.1}),chip(.17,.25,note(91),{duty:.25,env:FADE,g:.3})],{loud:.62,echo:[.12,
.22]}),find3:()=>mix2([tune(0,[[72,5],[76,5],[79,5],[84,8],[88,22]],{duty:.25}),tune(0,[[60,15],[67,30]],{w:TRI,g:1.1}),[96,100,103].map((n,i)=>chip(.42+i*.07,.16,note(n),{w:TRI,env:FADE,
g:.5}))],{loud:.68,echo:[.13,.25]}),find4:()=>mix2([tune(0,[[67,5],[72,5],[76,5],[79,8],[76,5],[79,5],[84,32]],{duty:.25,vib:[6,.15]}),tune(0,[[55,15],[60,18],[64,32]],{w:TRI,g:1.2}),
[76,79].map(n=>chip(.55,.55,note(n),{duty:.125,env:FADE,g:.4})),[96,100,103,108].map((n,i)=>chip(.62+i*.07,.18,note(n),{w:TRI,env:FADE,g:.5}))],{loud:.74,echo:[.14,.28]}),find5:()=>mix2(
[chip(0,.3,[[0,3200],[.2,8800],[1,3e3]],{w:"noise",env:FADE,g:.4}),chip(0,.4,[[0,120],[1,48]],{w:TRI,env:DOWN2,g:1.5}),tune(0,[[72,6],[null,1],[72,4],[72,4],[79,15],[77,5],[76,5],[
74,5],[84,46]],{duty:.25,vib:[6,.15]}),tune(0,[[60,15],[64,15],[65,8],[67,7],[72,46]],{w:TRI,g:1.3}),[76,79].map(n=>chip(.76,.75,note(n),{duty:.125,env:FADE,g:.45})),[96,100,103,108,
112,115].map((n,i)=>chip(.84+i*.065,.2,note(n),{w:TRI,env:FADE,g:.5}))],{loud:.82,echo:[.15,.3]}),hop:()=>mix2([chip(0,.17,[[0,210],[.3,260],[1,620]],{duty:.25,env:DOWN2})],{loud:.65}),
thump:()=>mix2([chip(0,.17,[[0,190],[1,45]],{w:TRI,g:1.6,env:DOWN2}),chip(0,.1,[[0,2400],[1,500]],{w:"noise",env:FADE})],{loud:.85}),knock:()=>mix2([chip(0,.06,[[0,420],[1,210]],{w:TRI,
g:1.5,env:FADE}),chip(0,.02,5200,{w:"metal",g:.5})],{loud:.75}),pop:()=>mix2([chip(0,.03,9e3,{w:"noise"}),chip(.02,.09,[[0,900],[1,260]],{duty:.5,env:FADE,g:.7})],{loud:.75}),gulp:()=>mix2(
[chip(0,.1,[[0,300],[1,130]],{w:TRI}),chip(.12,.1,[[0,150],[1,420]],{w:TRI,env:DOWN2})],{loud:.75}),splash:()=>mix2([chip(0,.34,[[0,9e3],[.25,4200],[1,1300]],{w:"noise",env:FADE}),
[0,1,2].map(i=>chip(.1+i*.07,.05,[[0,500+170*i],[1,1e3+260*i]],{w:TRI,g:.7}))],{loud:.7}),flap:()=>mix2([0,1,2].map(i=>chip(i*.13,.09,[[0,900],[.5,2600],[1,1e3]],{w:"noise",env:SWELL})),
{loud:.5}),whoosh:()=>mix2([chip(0,.36,[[0,700],[.6,5200],[1,1500]],{w:"noise",env:SWELL})],{loud:.5}),tummy:()=>mix2([[1,1],[4,.45]].map(([up,g])=>chip(0,.7,[[0,70*up],[.25,104*up],
[.5,66*up],[.75,116*up],[1,72*up]],{w:TRI,arp:[1,1.19],pace:2,env:[[0,.5],[.3,1],[.8,.9],[1,.1]],g})),{loud:.95}),levelup:()=>mix2([tune(0,[[67,5],[71,5],[74,5],[79,5],[83,5],[86,22]],
{duty:.25}),tune(0,[[55,15],[62,10],[67,22]],{w:TRI,g:1.2})],{loud:.85}),fanfare:()=>mix2([tune(0,[[72,6],[null,1],[72,4],[null,1],[72,4],[76,9],[79,24]],{duty:.25}),tune(0,[[60,7],
[null,9],[64,9],[60,24]],{w:TRI,g:1.2})],{loud:.8}),step:()=>mix2([chip(0,.04,[[0,300],[1,140]],{w:TRI,env:DOWN2}),chip(0,.03,[[0,900],[1,600]],{w:TRI,env:FADE,g:.5})],{loud:.5}),patter:()=>mix2(
[0,.09,.18,.27].flatMap((t,i)=>[chip(t,.05,[[0,i%2?420:360],[1,150]],{w:TRI,g:1.3,env:DOWN2}),chip(t,.03,2600,{w:"noise",g:.5,env:FADE})]),{loud:.6}),gallop:()=>mix2([0,.1,.24].map(
(t,i)=>chip(t,.09,[[0,i>1?230:190],[1,60]],{w:TRI,g:i>1?1.6:1.2,env:DOWN2})).concat([0,.1,.24].map(t=>chip(t,.05,[[0,760],[1,480]],{w:TRI,g:.7,env:FADE})),[0,.1,.24].map(t=>chip(t,
.03,2300,{w:"noise",g:.8,env:FADE}))),{loud:.7}),key:()=>mix2([chip(0,.02,5200,{w:"metal",env:FADE}),chip(0,.03,[[0,900],[1,500]],{duty:.25,g:.3})],{loud:.6}),keys:()=>mix2([0,.09,
.15,.26,.33].map((t,i)=>chip(t,.02,4300+500*(i*3%4),{w:"metal",env:FADE})),{loud:.4}),scribble:()=>mix2([0,.1,.2,.31].map((t,i)=>chip(t,.07,i%2?[[0,5200],[1,8e3]]:[[0,8e3],[1,5e3]],
{w:"noise",env:SWELL})),{loud:.42}),page:()=>mix2([chip(0,.16,[[0,3e3],[.6,9e3],[1,5e3]],{w:"noise",env:SWELL}),chip(.15,.03,2600,{w:"noise",env:FADE})],{loud:.55}),rustle:()=>mix2(
[0,.07,.17,.25].map((t,i)=>chip(t,.06,3200+1400*(i%3),{w:"noise",env:SWELL})),{loud:.5}),snore:()=>mix2([chip(0,.75,[[0,700],[.7,1500],[1,900]],{w:"noise",env:SWELL,g:.5}),chip(0,.7,
[[0,131],[.6,185],[1,165]],{w:TRI,env:SWELL}),chip(.85,.5,[[0,1500],[1,700]],{w:"noise",env:SWELL,g:.4})],{loud:.45}),camera:()=>mix2([chip(0,.025,7e3,{w:"metal",env:FADE}),chip(.07,
.05,[[0,9e3],[1,3e3]],{w:"noise",env:FADE}),chip(.2,.22,[[0,1500],[1,4200]],{duty:.125,env:FADE,g:.35})],{loud:.7}),bell:()=>mix2([chip(0,.5,note(88),{w:TRI,env:FADE}),chip(0,.3,note(
100),{duty:.25,env:FADE,g:.3})],{loud:.55,echo:[.16,.25]}),gong:()=>mix2([chip(0,1.1,[[0,224],[1,214]],{w:TRI,vib:[5,.2],env:FADE,g:1.2}),chip(0,.8,[[0,604],[1,590]],{w:TRI,env:FADE,
g:.35}),chip(0,.12,900,{w:"metal",env:DOWN2,g:.4})],{loud:.7,echo:[.21,.3]}),twinkle:()=>mix2([91,95,98,103].map((n,i)=>chip(i*.07,.12,note(n),{duty:.5,env:FADE,g:.8})),{loud:.45,echo:[
.13,.35]}),tick:()=>mix2([chip(0,.02,1800,{duty:.5}),chip(.25,.02,1350,{duty:.5})],{loud:.35}),crackle:()=>mix2([0,.06,.19,.24,.41,.52].map((t,i)=>chip(t,.03,2400+1300*(i*2%5),{w:"\
noise",env:FADE,g:1-i%3*.25})),{loud:.4}),crumble:()=>mix2([0,.05,.12,.2,.29,.4].flatMap((t,i)=>[chip(t,.07,2200-i*260,{w:"noise",env:FADE}),chip(t,.06,[[0,210-i*16],[1,90]],{w:TRI,
g:1.2})]),{loud:.8}),crack:()=>mix2([0,.05].map((t,i)=>chip(t,.05,8e3-i*3500,{w:"noise",env:DOWN2})).concat(chip(.01,.05,[[0,500],[1,180]],{w:TRI})),{loud:.7}),boom:()=>mix2([chip(
0,.9,[[0,5e3],[.15,1300],[1,200]],{w:"noise",env:FADE,g:1.2}),chip(0,.5,[[0,130],[1,32]],{w:TRI,g:1.6,env:DOWN2})],{loud:1}),clink:()=>mix2([chip(0,.13,2350,{duty:.5,env:FADE}),chip(
.03,.16,3130,{duty:.25,env:FADE,g:.6})],{loud:.5}),clang:()=>mix2([chip(0,.35,1500,{w:"metal",env:FADE}),chip(0,.3,[[0,740],[1,730]],{duty:.125,env:FADE,g:.8})],{loud:.7,echo:[.12,
.2]}),drip:()=>mix2([chip(0,.07,[[0,620],[1,1500]],{w:TRI,env:DOWN2})],{loud:.45,echo:[.15,.3]}),bubbles:()=>mix2([0,.09,.21,.29].map((t,i)=>chip(t,.06,[[0,380+130*(i*3%4)],[1,900+
200*(i*3%4)]],{w:TRI,env:DOWN2})),{loud:.5}),waves:()=>mix2([chip(0,1.2,[[0,1400],[.45,5200],[1,1100]],{w:"noise",env:SWELL})],{loud:.4}),wind:()=>mix2([chip(0,1.1,[[0,900],[.3,2300],
[.6,1500],[.8,2600],[1,800]],{w:"noise",env:SWELL})],{loud:.4}),engine:()=>mix2([...[0,.13,.25,.36,.47,.58].map((t,i)=>chip(t,.09,[[0,1500-60*i],[1,700]],{w:"noise",env:DOWN2,g:.8})),
...[0,.13,.25,.36,.47,.58].map(t=>chip(t,.1,[[0,210],[1,120]],{w:TRI,env:DOWN2,g:1.2}))],{loud:.55}),whirr:()=>mix2([chip(0,.75,[[0,330],[.25,620],[.8,660],[1,390]],{w:TRI,env:SWELL}),
chip(0,.75,[[0,660],[.25,1240],[.8,1320],[1,780]],{w:TRI,env:SWELL,g:.3}),chip(0,.75,[[0,2200],[.3,4200],[1,2400]],{w:"noise",env:SWELL,g:.3})],{loud:.36}),boing:()=>mix2([chip(0,.4,
[[0,180],[.12,520],[.3,260],[.5,430],[.75,300],[1,360]],{duty:.25,env:DOWN2})],{loud:.6}),whistle:()=>mix2([chip(0,.18,[[0,1100],[1,1900]],{w:TRI}),chip(.22,.32,[[0,1900],[.3,2100],
[1,1250]],{w:TRI,env:DOWN2})],{loud:.5}),slide:()=>mix2([chip(0,.6,[[0,1500],[1,240]],{w:TRI,env:DOWN2})],{loud:.55}),drum:()=>mix2([0,.16,.24,.4].map((t,i)=>chip(t,.1,[[0,i%3?260:
170],[1,60]],{w:TRI,g:1.4,env:DOWN2})).concat([.08,.32].map(t=>chip(t,.04,9e3,{w:"noise",env:FADE,g:.5}))),{loud:.7}),saber:()=>mix2([...[1,1.012].map(q=>chip(0,.6,[[0,165*q],[.3,330*
q],[.7,220*q],[1,233*q]],{w:TRI,env:SWELL})),chip(0,.6,[[0,330],[.3,660],[.7,440],[1,466]],{duty:.5,env:SWELL,g:.18}),chip(0,.3,[[0,2e3],[1,7e3]],{w:"noise",g:.2,env:SWELL})],{loud:.55}),
laser:()=>mix2([chip(0,.26,[[0,2600],[1,260]],{duty:.25,env:DOWN2})],{loud:.5}),creak:()=>mix2([chip(0,.6,[[0,430],[.35,700],[.55,590],[1,930]],{w:TRI,vib:[7,.5],env:SWELL}),chip(0,
.6,[[0,860],[.35,1400],[.55,1180],[1,1860]],{w:TRI,vib:[7,.5],env:SWELL,g:.25}),chip(0,.05,1900,{w:"noise",env:DOWN2,g:.35})],{loud:.34}),snow:()=>mix2([0,.05,.1].map((t,i)=>chip(t,
.07,1500+500*i,{w:"noise",env:FADE})),{loud:.45}),ice:()=>mix2([chip(0,.5,[[0,5e3],[.5,8500],[1,4e3]],{w:"noise",env:SWELL,g:.6}),chip(.05,.3,[[0,1900],[1,2300]],{duty:.125,env:SWELL,
g:.2})],{loud:.65}),fire:()=>mix2([chip(0,.8,[[0,700],[.2,2400],[1,900]],{w:"noise",vib:[9,2],env:FADE})],{loud:.6}),splat:()=>mix2([chip(0,.14,[[0,2600],[1,500]],{w:"noise",env:FADE}),
chip(.02,.14,[[0,380],[1,90]],{w:TRI,env:DOWN2})],{loud:.7}),squeak:()=>mix2([chip(0,.09,[[0,1300],[1,2300]],{duty:.5}),chip(.12,.09,[[0,2200],[1,1300]],{duty:.5,env:DOWN2})],{loud:.45}),
ufo:()=>mix2([chip(0,1,[[0,620],[1,760]],{w:TRI,vib:[7,3.5],env:SWELL})],{loud:.5,echo:[.17,.3]}),organ:()=>mix2([[45,57,60,64],[44,56,59,64]].flatMap((l,i)=>l.map(n=>chip(i*.4,i?.7:
.38,note(n+12),{duty:.5,env:DOWN2,g:.6}))),{loud:.75,echo:[.18,.3]}),suspense:()=>mix2([tune(0,[[57,10],[60,10],[58,10],[63,26]],{w:TRI,g:1.2}),tune(0,[[69,10],[72,10],[70,10],[75,
26]],{duty:.5,g:.16})],{loud:.6,echo:[.2,.3]}),waltz:()=>mix2([tune(0,[[76,12],[79,6],[83,12],[81,6],[79,18]],{duty:.5}),tune(0,[[52,6],[64,6],[64,6],[50,6],[62,6],[62,24]],{w:TRI})],
{loud:.55}),riff:()=>mix2([tune(0,[[64,6],[67,6],[null,3],[69,6],[67,3],[72,14]],{duty:.25}),tune(0,[[40,9],[40,6],[45,9],[43,14]],{w:TRI,g:1.4})],{loud:.6}),ditty:()=>mix2([tune(0,
[[72,9],[74,5],[76,9],[81,5],[79,14],[76,5],[77,9],[74,5],[72,9],[71,5],[72,30]],{w:TRI,vib:[6,.25],g:1.2}),tune(0,[48,60,53,57,55,59,48].map(n=>[n,14]),{duty:.125,g:.4})],{loud:.6}),
funk:()=>mix2([tune(0,[[41,7],[null,7],[41,4],[44,7],[46,7],[null,5],[41,5],[51,7],[48,7],[null,4],[46,5],[41,24]],{w:TRI,g:1.6}),...[0,.47,.93,1.4].map((t,i)=>i%2?chip(t,.12,3200,
{w:"noise",env:DOWN2,g:.7}):chip(t,.12,[[0,180],[1,45]],{w:TRI,env:DOWN2,g:1.6})),chip(.7,.07,note(75),{duty:.25,arp:[1,1.2,1.5]}),chip(1.17,.07,note(75),{duty:.25,arp:[1,1.2,1.5]})],
{loud:.75}),techno:()=>mix2([...[0,1,2,3,4,5].map(i=>chip(i*.44,.13,[[0,190],[1,42]],{w:TRI,env:DOWN2,g:1.7})),...[0,1,2,3,4,5].map(i=>chip(i*.44+.22,.05,9e3,{w:"noise",env:DOWN2,g:.4})),
...[57,57,60,57,64,57,62,60,57,57,60,57,67,64,62,60,57,57,60,57,64,69].map((n,i)=>chip(i*.11,.09,note(n),{duty:.25,env:DOWN2,g:.7}))],{loud:.7}),surfrock:()=>mix2([tune(0,[[64,5],[
64,5],[67,5],[67,5],[71,5],[71,5],[74,5],[74,5],[73,5],[73,5],[69,5],[69,5],[71,28]],{duty:.125,vib:[9,.3]}),tune(0,[[40,10],[47,10],[43,10],[47,10],[45,10],[45,10],[40,28]],{w:TRI,
g:1.4})],{loud:.65,echo:[.14,.3]}),moo:()=>mix2([chip(0,.9,[[0,196],[.2,247],[.7,233],[1,165]],{w:throat(233,[[420,180,1],[900,260,.3]],.9),vib:[5,.25],env:SWELL})],{loud:.6}),baa:()=>mix2(
[chip(0,.6,[[0,360],[.2,420],[1,350]],{duty:.125,vib:[9,1.2],env:DOWN2})],{loud:.5}),lullaby:()=>mix2([tune(0,[[79,12],[76,12],[74,12],[72,26]],{w:TRI})],{loud:.45,echo:[.2,.35]}),
strings:()=>mix2([chip(0,.5,note(69),{duty:.5,vib:[6,.4],env:SWELL}),chip(.42,.5,note(68),{duty:.5,vib:[6,.4],env:SWELL}),chip(.84,.9,note(64),{duty:.5,vib:[6,.4],env:SWELL})],{loud:.5,
echo:[.17,.25]}),heroic:()=>mix2([tune(0,[[67,8],[64,5],[69,8],[71,5],[76,33]],{duty:.25}),tune(0,[[48,16],[55,13],[60,30]],{w:TRI,g:1.2})],{loud:.7,echo:[.15,.2]}),west:()=>mix2([
tune(0,[[76,10],[83,5],[81,5],[78,10],[71,26]],{w:TRI,vib:[6,.3]})],{loud:.55,echo:[.24,.45]}),bleeps:()=>mix2([tune(0,[[72,4],[79,4],[76,4],[84,8]],{duty:.5})],{loud:.45}),lose:()=>mix2(
[tune(0,[[71,7],[67,7],[64,7],[59,20]],{duty:.5})],{loud:.55}),aww:()=>mix2([tune(0,[[62,14],[61,14],[60,14]],{duty:.25,vib:[5,.2]}),chip(.7,.7,[[0,note(59)],[1,note(56)]],{duty:.25,
vib:[7,.8],env:DOWN2})],{loud:.55}),woof:()=>mix2([0,.2].flatMap(t=>[chip(t,.13,[[0,190],[.25,340],[1,120]],{duty:.25,arp:[1,1.06],env:DOWN2}),chip(t,.09,[[0,1500],[1,600]],{w:"noi\
se",env:FADE,g:.6})]),{loud:.65}),yip:()=>mix2([chip(0,.11,[[0,620],[.4,1500],[1,900]],{duty:.5,env:DOWN2}),chip(.1,.12,[[0,900],[.3,1250],[1,700]],{duty:.25,env:DOWN2,g:.5})],{loud:.55}),
pant:()=>mix2([chip(0,.12,[[0,1100],[1,2100]],{w:"noise",env:SWELL})],{loud:.28}),slurp:()=>mix2([chip(0,.4,[[0,900],[.8,3800],[1,5200]],{w:"noise",arp:[1,.6],env:SWELL}),chip(.04,
.4,[[0,190],[.7,420],[1,900]],{w:TRI,vib:[22,2],env:SWELL,g:.9})],{loud:.5}),sniff:()=>mix2([0,.16].map(t=>chip(t,.1,[[0,2600],[1,5600]],{w:"noise",env:SWELL})),{loud:.36}),whine:()=>mix2(
[chip(0,.42,[[0,620],[.3,940],[.6,860],[1,540]],{w:TRI,vib:[9,.35],env:SWELL}),chip(0,.42,[[0,1240],[.3,1880],[.6,1720],[1,1080]],{duty:.25,vib:[9,.35],env:SWELL,g:.16})],{loud:.55}),
huh:()=>mix2([chip(0,.26,[[0,430],[.4,460],[1,860]],{w:TRI,env:SWELL}),chip(0,.26,[[0,860],[.4,920],[1,1720]],{duty:.25,env:SWELL,g:.16})],{loud:.55}),paws:()=>mix2([0,.04,.16,.2].
map((t,i)=>[chip(t,.08,[[0,i>1?175:150],[1,52]],{w:TRI,env:DOWN2,g:i>1?1:1.3}),chip(t,.035,[[0,1300],[1,500]],{w:"noise",env:FADE,g:.3})]),{loud:.6}),snap:()=>mix2([chip(0,.03,4200,
{w:"noise",env:FADE,g:.6}),chip(.015,.07,[[0,760],[1,150]],{w:TRI,env:DOWN2,g:1.5})],{loud:.7}),clatter:()=>mix2([[0,1],[.13,.6],[.21,.35]].map(([t,g],i)=>[chip(t,.07,[[0,520-60*i],
[1,240]],{w:TRI,env:FADE,g:1.4*g}),chip(t,.02,3800,{w:"metal",g:.35*g})]).concat([[chip(.01,.2,2350,{duty:.25,env:FADE,g:.3})]]),{loud:.65}),scrape:()=>mix2([chip(0,.4,[[0,900],[.5,
1500],[1,800]],{w:"metal",arp:[1,.8],env:SWELL})],{loud:.4}),buzz:()=>mix2([chip(0,.5,[[0,370],[.5,440],[1,350]],{w:TRI,vib:[7,.6],env:SWELL}),chip(.03,.44,[[0,745],[.5,884],[1,704]],
{w:TRI,vib:[7,.6],env:SWELL,g:.25})],{loud:.36}),horn:()=>mix2([chip(0,.16,392,{duty:.25}),chip(0,.16,494,{duty:.25}),chip(.22,.3,392,{duty:.25,env:DOWN2}),chip(.22,.3,494,{duty:.25,
env:DOWN2})],{loud:.65})},TAKES=12,LATE=1500,IDLE=6e4,ROUNDS=4,VOICES2=4,STEPS4=[.6,.4,.25,.12],TOLD=[1,.8,.6,.45,.35],AGAIN2=[1,.75,.55,.4],REST2=15e3,LISTENS=["groove"],TUNE2=2.4,
FULL=.8,gainOf=volume=>FULL*(clamp(volume,0,MAX_VOLUME)/MAX_VOLUME)**1.6,ROOM2=4,lean=v=>{let a=Math.abs(v);return a<=.6?v:Math.sign(v)*(.6+.37*Math.tanh((a-.6)/.37))},LEAN=Float32Array.
from({length:8193},(_,i)=>lean((i/4096-1)*ROOM2)),at2=(l,i)=>l[Math.min(i,l.length-1)],told=pet=>!!(pet.scene||pet.cast||pet.part),getsAbout=(pack,id3)=>id3==="pace"||id3===pack.hang?.
walk?.id||Object.values(pack.moves||{}).some(m=>m.id===id3);function cuesIn(pack,id3,from,to,all2=1/0){let loud=pack.sounds?.cues[id3],cues=loud||pack.sounds?.soft?.[id3],skip=loud?
2:4,ends=pack.sounds?.ends?.[id3];if(!cues&&!ends)return[];let a=pack.intro(id3),z=pack.outro(id3),len=pack.total(id3)-a-z,out=[],end=all2-z,{bag}=pack.sounds;for(let f=from;(ends||
bag)&&f<=to;f++){let name2;f<a?name2=ends?.first?ends.first[f]:a>=TAKES&&bag?.first?.[f]:f>=end&&(name2=ends?.last?ends.last[f-end]:z>=TAKES&&bag?.last?.[all2-f]),name2&&out.push(name2)}
for(let f=Math.max(a,from);cues&&f<=to&&f<end;f++){let round5=Math.floor((f-a)/len),name2=cues[(f-a)%len],every2=getsAbout(pack,id3)&&pack.sounds.calls?.includes(name2);name2&&(pack.
anims[id3].once?!round5:every2||round5<ROUNDS||round5%skip===0)&&out.push(name2)}return out}var SAYS={giggle:[[0,.08,0],[.11,.08,4],[.22,.08,0],[.33,.08,5],[.44,.14,2]],squeak:[[0,
.06,7],[.07,.12,14]]},said=({sing=hum,tone:tone2=60}={},name2)=>SAYS[name2]&&(k=>k.mix(SAYS[name2].flatMap(([at4,d,n])=>[sing(k,tone2+n,d)].flat(3).map(c=>({...c,at:c.at+at4}))))),
keyOf2=({id:id3,sounds})=>sounds?.key||id3,parts=new Map,partFor=pack=>{let{id:id3,sounds}=pack,k=keyOf2(pack);return parts.has(k)||parts.set(k,()=>loop(mix2(partOf(KIT,sounds?.plays||
id3,!1,sounds?.sing||hum),{loud:.7}),RATE)),parts.get(k)},recipe=(pack,name2)=>(name2==="part"&&pack.id?partFor(pack):0)||pack.sounds?.make?.[name2]||pack.id&&said(pack.sounds,name2)||
SHARED[name2],pause=(ms=0)=>new Promise(done2=>setTimeout(done2,ms)),Sounds=class{constructor(world,{Context=globalThis.AudioContext||globalThis.webkitAudioContext,time=()=>performance.
now()}={}){Object.assign(this,{world,Context,time,ready:new Map,last:new Map,muted:new Set,ways:new WeakMap,music:new WeakMap,out:null,tune:null}),this.voices=[],this.pressed=-1/0}get on(){
return!!this.Context&&this.world.settings.on!==!1&&this.world.settings.sound&&this.world.settings.volume>0}get may(){return this.free||=this.out?.state==="running",this.touched||!!globalThis.
navigator?.userActivation?.hasBeenActive||this.free}probe(){if(!(this.probed||this.may)&&(this.probed=!0,globalThis.navigator?.getAutoplayPolicy?.("audiocontext")!=="disallowed"))try{
this.out||=new this.Context}catch{this.Context=null}}touch(e){e?.isTrusted!==!1&&(this.touched=!0,e&&e.type!=="keydown"&&(this.pressed=this.time()),this.on&&this.wake())}get clicked(){
return this.time()-this.pressed<250}quiet(pet){let{heard:heard2}=this.world;return this.world.calm(pet?.answers)||document.hidden||!((heard2?heard2():document.hasFocus())||pet?.answers)}frames(pet,from,to){
if(!this.on)return;let{player}=pet,t=this.tune;if(t?.pet===pet&&(t.id!==player.id||this.quiet(pet))&&this.end(.08),t?.pet===pet&&(t.seen=this.time()),this.settle(pet),this.resume(pet),
pet.jumps===player.id||player.id===pet.pack.moves?.sneak?.id&&!told(pet)&&!pet.answers)return;let{pack}=pet,len=pack.total(player.id)-pack.intro(player.id)-pack.outro(player.id),round5=pack.
anims[player.id].once?0:Math.max(0,Math.floor((to-pack.intro(player.id))/len)),way=getsAbout(pack,player.id)&&this.under(pet);for(let name2 of cuesIn(pack,player.id,Math.max(from,to-
4),to,player.on?1/0:player.length))this.cue(pet,name2,way&&pack.sounds.calls?.includes(name2)?this.calling(pet):way||name2==="step"?this.tread(pet):pet.answers||told(pet)?1:at2(AGAIN2,
round5))}under(pet){let t=this.time(),w=this.ways.get(pet);return(!w||t-w.t>REST2)&&this.ways.set(pet,w={n:0}),w.t=t,w}tread(pet){let n=this.under(pet).n++,crowd=pet.answers?1:1+.25*
Math.max(0,this.world.pets.length-1);return pet.answers||told(pet)?at2(TOLD,n)/crowd:(n&&pet.player.id===pet.pack.moves?.run?.id?0:STEPS4[n]||0)/crowd}calling(pet){return(pet.answers||
told(pet)?TOLD[1]:STEPS4[0])/(pet.answers?1:1+.25*Math.max(0,this.world.pets.length-1))}settle(pet){let{id:id3}=pet.player,packing=this.packing(pet);for(let v of this.voices)v.pet===
pet&&this.leave(v,v.id!==id3?.35:packing&&!v.packing?.8:1/0);packing&&this.tune?.pet===pet&&this.tune.id===id3&&this.leave(this.tune,.2)}packing({pack,player:{id:id3,f,on:on2,length=pack.
total(id3)}}){let out=on2?0:pack.outro(id3);return out>0&&f+1>=length-out}resume(pet){let m=this.music.get(pet);m&&(m.id!==pet.player.id?this.music.delete(pet):!this.tune&&!this.song&&
this.lasts(pet)&&this.cue(pet,m.name))}leave(v,most){v.left||!(v.over-v.c.currentTime>most)||(v.left=!0,v===this.tune&&(this.tune=null),this.fade(v,.12))}obey(){let was=this.silent;
this.silent=!this.on||!!this.world.calm(!0)||document.hidden,this.silent&&was===!1&&this.hush()}cut(scene2){for(let v of this.voices)v.scene===scene2&&this.leave(v,.2)}cue(pet,name2,ease3=1){
if(!this.on||this.sings(pet)||!this.may||this.quiet(pet))return;let{pack,player}=pet,{soft:soft2}=pack.sounds||{},asked=pet.answers,still2=[...pack.states.idle,...pack.states.quiet||
[]].includes(player.id),music=this.ready.get(`${keyOf2(pack)} ${name2}`)?.duration>TUNE2;music&&this.world.hears&&LISTENS.includes(name2)||!asked&&(still2&&soft2?.[player.id]||!music&&
this.voices.length>=VOICES2-1)||this.play(pack,name2,this.side(pet),{loud:soft2?.[player.id]&&!asked?.65:1,ease:ease3,pet})&&this.speaks(pet,name2)}effect(name2,{x,by,loud=.7,pitch,
asked=by?.answers,scene:scene2}={}){let t=this.time(),k=by?`${by.pack.id} ${name2}`:name2;if(!this.on||!this.may||this.quiet({answers:asked})||t-(this.last.get(k)??-1e9)<90||this.voices.
length>=VOICES2&&!asked)return;this.last.set(k,t),this.play(by?.pack||{id:""},name2,by||x!==void 0?this.side({x:x??by.x}):0,{loud,pitch,scene:scene2})&&by&&this.speaks(by,name2)}speaks(pet,name2){
let beats=pet.pack.sounds?.mouth?.[name2];beats&&(pet.voice={at:performance.now(),beats},this.world.wake?.())}enter(pet,asked){this.end(),this.music=new WeakMap,this.effect("scratc\
h",{x:pet.x,loud:.9,asked});let name2=pet.pack.sounds?.enters||`enter-${pet.pack.id}`;setTimeout(()=>this.effect(SHARED[name2]?name2:"fanfare",{x:pet.x,loud:.8,asked}),380)}small(l){
let t=this.time(),{pack}=l.pet,name2=pack.sounds?.little;if(!name2||this.sings(l.pet)||!this.on||!this.may||this.quiet(l.pet))return;let at4=Math.max(t,this.chatter||0);if(at4-t>600)
return;this.chatter=at4+150;let say2=()=>this.on&&!this.quiet(l.pet)&&this.play(pack,name2,this.side(l),{pitch:.88+l.look%5*.09,loud:.8});at4>t?setTimeout(say2,at4-t):say2()}stage(c,k){
let all2=c.createGain(),vol=()=>this.on&&!this.quiet({answers:!0})?gainOf(this.world.settings.volume)*k:0,watch2=setInterval(()=>{all2.gain.setTargetAtTime(vol(),c.currentTime,.08),
this.ears()},200);return all2.gain.value=vol(),all2.connect(this.desk(c)),clearTimeout(this.nap),{add:(buffer,{loud=1,side=0,loop:loop2=!1,at:at4=0}={})=>{let s=c.createBufferSource(),
g=c.createGain(),pan=c.createStereoPanner?.();return Object.assign(s,{buffer,loop:loop2}),g.gain.value=loud,pan&&(pan.pan.value=side),s.connect(g),(pan?g.connect(pan):g).connect(all2),
s.start(at4),Object.assign(s,{loud:g.gain})},end:()=>{clearInterval(watch2),all2.gain.setTargetAtTime(0,c.currentTime,.1),c===this.out&&this.wake()}}}async clear(song,work){if(this.
song?.stop(),!this.on||!this.may||!song.pets.size)return null;this.song=song,this.hush();let c=this.wake();c&&await work(c);for(let i=0;c&&c.state!=="running"&&i<20;i++)await pause(
50);return this.song!==song?null:c&&c===this.out&&!this.world.gone?c:(this.song=null,null)}async sing(pets){let cast2=castCarol(pets.map(p=>p.pack.id),Object.fromEntries(pets.map(p=>[
p.pack.id,p.pack.sounds?.tone]))),song={pets:new Set(pets),stop(){}},notes=[],c=await this.clear(song,async c2=>{for(let p of pets){let{notes:l,loud}=cast2.get(p.pack.id)||{notes:[]},
voice2=p.pack.sounds?.sing||hum;for(let{at:at4,d,n}of l){let k=`${keyOf2(p.pack)} sings ${n} ${d.toFixed(3)}`;this.ready.has(k)||(this.ready.set(k,this.buffer(c2,mix2(voice2(KIT,n,
d),{loud:.8}))),await pause()),notes.push({at:at4,buffer:this.ready.get(k),loud,side:this.side(p)})}}});if(!c)return{stop(){}};let{add,end}=this.stage(c,1/(1+.16*(cast2.size-1))),from=c.
currentTime+.05,singing=notes.map(({at:at4,buffer,loud,side})=>add(buffer,{loud,side,at:from+at4})),done2=setTimeout(()=>song.stop(),Math.max(...notes.map(n=>n.at+n.buffer.duration))*
1e3+200);return song.stop=()=>{if(this.song===song){this.song=null,clearTimeout(done2),end();for(let s of singing)s.stop(c.currentTime+.6)}},song}async jam(pets){let none={join(){},
rest(){},again(){},stop(){}},song={...none,pets:new Set(pets)},band=pets.map(p=>p.pack.sounds?.plays||p.pack.id),lead=band.indexOf(leadOf(band)),parts2=new Map,c=await this.clear(song,
async c2=>{song.pets.clear();for(let[i,p]of pets.entries()){let{sounds}=p.pack,first=i===lead,x=mix2(partOf(KIT,band[i],first,sounds?.sing||hum),{loud:.8});parts2.set(p,{x:this.buffer(
c2,loop(x,RATE)),loud:loudOf(band[i],first,band.some(sings))}),await pause()}});if(!c)return none;let{add,end}=this.stage(c,1/(1+.14*(pets.length-1))),now2=()=>Math.max(from,c.currentTime),
from;return song.again=()=>{if(this.song===song){from=c.currentTime+.05,song.pets.clear();for(let[p,v]of parts2)v.play?.stop(from),v.play=add(v.x,{loud:0,side:this.side(p),loop:!0,
at:from})}},song.again(),song.join=p=>{let v=parts2.get(p);!v||this.song!==song||song.pets.has(p)||(song.pets.add(p),v.play.loud.setTargetAtTime(v.loud,from+Math.ceil((now2()-from)/
.5-.1)*.5,.004))},song.rest=p=>{song.pets.delete(p)&&parts2.get(p).play.loud.setTargetAtTime(0,c.currentTime,.02)},song.stop=()=>{if(this.song===song){this.song=null,end();for(let{
play}of parts2.values())play.stop(c.currentTime+.6)}},song}score(name2,{loud=.7,loop:again=!1,asked}={}){let none={stop(){},slow(){}};if(this.song||!this.on||!this.may||this.quiet(
{answers:asked}))return none;let x=this.samples({id:""},name2),c=x&&this.wake();if(!c)return none;this.end(),this.music=new WeakMap;let{add,end}=this.stage(c,loud),from=add(x,{loop:again}),
voice2={name:name2},quit=(dead=!1)=>{voice2.over||(voice2.over=!0,this.tune===voice2&&(this.tune=null),end(),dead&&from.loud.setTargetAtTime(0,c.currentTime,.006),from.stop(c.currentTime+
(dead?.05:.5)))};return voice2.quit=quit,from.onended=()=>quit(),this.tune=voice2,{stop:quit,slow:(k,s)=>from.playbackRate.setTargetAtTime(k,c.currentTime,s/3)}}sings(pet){return!!(this.
song?.pets.has(pet)||this.muted.has(pet)||pet.hushed)}desk(c){if(this.table?.c===c)return this.ears(),this.table.into;let into=c.createGain(),bend=c.createWaveShaper?.();return bend?
(into.gain.value=1/ROOM2,bend.curve=LEAN,into.connect(bend).connect(c.destination)):into.connect(c.destination),this.table={c,into},this.ears(),into}ears(){let into=this.table?.into,
n=this.world.settings.ears==="single"?1:2;!into||into.channelCount===n||(into.channelCount=n,into.channelCountMode="explicit")}side(pet){let w=this.world.layer?.clientWidth;return w?
clamp(pet.x/w*2-1,-1,1)*.5:0}lasts(pet){let p=pet.player,left2=p.length-(p.on?0:pet.pack.outro(p.id))-p.f;return!pet.gone&&!pet.pack.anims[p.id].once&&left2/(pet.pack.fps(p.id)*p.rate)>=
1}goes({pet,id:id3,seen:seen2}){return pet?.player.id===id3&&this.time()-seen2<=500&&this.lasts(pet)}play(pack,name2,side=0,{pitch=1,loud=1,ease:ease3=1,pet,scene:scene2}={}){if(!this.
on)return 0;let x=this.samples(pack,name2),tune2=x?.duration>TUNE2;tune2||(loud*=ease3);let c=x&&loud>0&&this.wake();if(!c)return 0;let now2=this.tune;if(tune2&&this.song||tune2&&now2&&
(now2.pet===pet?now2.name===name2:!pet?.answers))return 0;if(tune2)this.end();else for(;this.voices.length>=VOICES2;)this.fade(this.voices.shift());if(c.state!=="running")for(let v of this.
voices.splice(0))v.gain.disconnect?.();let from=c.createBufferSource(),gain=c.createGain(),pan=c.createStereoPanner?.(),voice2={from,gain,c,packing:!!pet&&this.packing(pet)};return from.
buffer=x,from.playbackRate.value=pitch*(tune2?1:.96+Math.random()*.08),gain.gain.value=loud*gainOf(this.world.settings.volume)/(1+this.voices.length*.3),pan&&(pan.pan.value=side),from.
connect(gain),(pan?gain.connect(pan):gain).connect(this.desk(c)),tune2&&pet&&this.music.set(pet,{id:pet.player.id,name:name2}),tune2?this.tune=Object.assign(voice2,{pet,name:name2,
id:pet?.player.id,seen:this.time()}):this.voices.push(Object.assign(voice2,{pet,id:pet?.player.id,scene:scene2})),from.onended=()=>{let over5=this.tune===voice2;over5&&(this.tune=null),
this.voices=this.voices.filter(v=>v!==voice2),over5&&this.goes(voice2)&&this.cue(pet,name2)},voice2.over=c.currentTime+x.duration/from.playbackRate.value,from.start(),voice2.late=c.
state!=="running"&&setTimeout(()=>c.state!=="running"&&this.lost(c),LATE),x.duration/from.playbackRate.value}wake(){if(!this.may)return null;let t=this.time(),c=this.out;if(c?.state===
"running"&&this.seen&&t-this.seen.t>1e3&&(c.currentTime<=this.seen.at?(this.lost(c),c=null):this.seen={t,at:c.currentTime}),!c)try{c=this.out=new this.Context}catch{return this.Context=
null,null}return c.state!=="running"||this.napping?(this.napping=!1,this.seen=null,c.resume().then(()=>c===this.out&&!this.napping&&(this.seen={t:this.time(),at:c.currentTime}),()=>{})):
this.seen||={t,at:c.currentTime},clearTimeout(this.nap),this.nap=setTimeout(()=>{this.napping=!0,this.seen=null,c.suspend?.().catch(()=>{})},IDLE),c}lost(c){c===this.out&&(clearTimeout(
this.nap),this.voices=[],this.tune=this.out=this.seen=null,this.napping=!1,c.close?.().catch(()=>{}))}fade({from,gain,c,late:late3},soft2=.02){clearTimeout(late3),gain.gain.setTargetAtTime(
0,c.currentTime,soft2),from.stop(c.currentTime+6*soft2)}end(soft2){this.tune?.quit?this.tune.quit():this.tune&&this.fade(this.tune,soft2),this.tune=null}hush(){this.end(),this.music=
new WeakMap;for(let v of this.voices.splice(0))this.fade(v)}buffer(c,x){let b=c.createBuffer(1,x.length,RATE);return b.copyToChannel(x,0),b}samples(pack,name2){let k=`${keyOf2(pack)}\
 ${name2}`,make2=recipe(pack,name2);if(!this.ready.has(k)&&make2){let c=this.wake();if(!c)return null;let x=make2(KIT),b=this.buffer(c,x);this.ready.set(k,b)}return this.ready.get(
k)}prepare(pet,id3){let{pack}=pet;if(!this.on||this.quiet(pet)||(this.probe(),!this.may))return;let{cues,soft:soft2,ends}=pack.sounds||{},names=[cues?.[id3],soft2?.[id3],ends?.[id3]?.
first,ends?.[id3]?.last].flatMap(x=>Object.values(x||{}));if(!names.length)return;this.wake();let l=[...new Set(names)].filter(n=>!this.ready.has(`${keyOf2(pack)} ${n}`));if(!l.length)
return;let later2=(fn2=>setTimeout(fn2,30)),next=()=>{let n=l.shift();!n||!this.on||this.world.gone||(this.samples(pack,n),l.length&&later2(next,{timeout:200}))};later2(next,{timeout:200})}sample(){
clearTimeout(this.soon),this.on&&(this.touch(),this.soon=setTimeout(()=>{let pet=one(this.world.pets.filter(p=>p.pack.sounds)),pack=pet?.pack||this.world.packs.find(p=>p.sounds);!this.
on||!pack||this.world.calm(!0)||(this.hush(),this.play(pack,pack.sounds.hello,pet?this.side(pet):0))},150))}hello(pack){let name2=pack?.sounds?.hello;!name2||!this.on||this.world.calm(
!0)||document.hidden||(clearTimeout(this.soon),this.touch(),!this.song&&(this.hush(),this.play(pack,name2)))}close(){this.song?.stop(),clearTimeout(this.nap),clearTimeout(this.soon);
for(let v of[...this.voices,...this.tune?[this.tune]:[]])clearTimeout(v.late);this.hush(),this.out?.close?.().catch(()=>{}),this.out=this.seen=null,this.napping=!1,this.ready.clear()}};var asleep=p=>!p.moves.length&&!p.held&&!p.air&&!p.scene&&!p.shake&&!p.side&&!p.leaving&&!p.turning&&!(p.heed&&!p.heed.steady)&&!(p.part&&p.part.open)&&p.busy!=="group"&&!(p.gaze&&
(p.gaze.k>.001||p.gaze.qk>.001||p.gaze.mid.k>.001));function calm2(w,t){return t-w.stirred>300&&!w.parting.size&&!w.littles.size&&!w.toy&&!w.nest?.hop&&!(w.nest?.alt>0)&&!w.nest?.held&&
!w.nest?.falls&&!w.snailpost?.moving&&!w.water&&!w.tag.on&&!w.together.dangers.size&&!w.together.ice.list.size&&w.things.all.every(q=>!q.by&&!q.vx&&!(q.alt>0))&&w.pets.every(asleep)}
function nap(w,t){if(!calm2(w,t))return 0;let next=t+100;for(let{player:q}of w.pets){let each=1e3/(q.pack.fps(q.id)*q.rate),due2=q.t0+(q.f+1)*each,on2=Math.ceil(due2/each-.01)*each;
on2-due2>1&&(q.t0+=on2-due2),next=Math.min(next,q.redraw?t:Math.max(due2,on2))}return next-t>12?next-t:0}function listen(world){if(typeof ResizeObserver>"u")return null;let stir=()=>{
world.stirred=performance.now(),world.wake()},foreign=e=>{world.layer.contains(e.target)||stir()},dragged=e=>{e.buttons&&stir()},known6=new Set,sizes=new ResizeObserver(l=>{let news=!1;
for(let{target}of l)known6.has(target)?news=!0:known6.add(target);news&&(world.dozed&&world.step(performance.now()),stir())}),on2=[["scroll",stir],["resize",stir],["transitionrun",
foreign],["animationstart",foreign],["pointermove",dragged]],how={passive:!0,capture:!0};for(let[name2,fn2]of on2)addEventListener(name2,fn2,how);let seen2=new Set;return{see(elements){
let now2=new Set(elements.filter(e=>e instanceof Element));for(let e of seen2)now2.has(e)||(sizes.unobserve(e),known6.delete(e));for(let e of now2)seen2.has(e)||sizes.observe(e);seen2=
now2},stop(){for(let[name2,fn2]of on2)removeEventListener(name2,fn2,how);sizes.disconnect()}}}var NEAR=360,FULL2=160,TEMPER={speed:5,patience:14},REST3=25,ease2=(dt,speed)=>1-Math.exp(-dt*speed),Gaze=class{constructor(temper){this.temper={...TEMPER,...temper},this.k=this.qk=
this.x=this.y=this.qx=this.qy=0,this.mid={k:0,x:0,y:0},this.spent=this.rest=0}step(dt,at4,unit){let{speed,patience}=this.temper,near3=at4&&Math.hypot(at4.dx,at4.dy)<NEAR*Math.max(1,
unit);this.rest>0?this.rest=Math.max(0,this.rest-dt):near3?(this.spent+=dt,this.spent>patience&&([this.rest,this.spent]=[REST3,0])):this.spent=Math.max(0,this.spent-dt/2);let on2=near3&&
!this.rest,{mid}=this,a=ease2(dt,speed*2);if(on2){let x=clamp(at4.dx/FULL2,-1,1),y=clamp(at4.dy/FULL2,-1,1);this.k<.02&&mid.k<.02&&(Object.assign(mid,{x,y}),Object.assign(this,{x,y,
qx:x,qy:y}));let q=ease2(dt,speed*3);this.qx+=(x-this.qx)*q,this.qy+=(y-this.qy)*q,mid.x+=(x-mid.x)*a,mid.y+=(y-mid.y)*a}this.x+=(mid.x-this.x)*a,this.y+=(mid.y-this.y)*a,this.qk+=
((on2?1:0)-this.qk)*ease2(dt,speed*3),mid.k+=((on2?1:0)-mid.k)*a,this.k+=(mid.k-this.k)*a}stop(){this.k=this.qk=this.mid.k=0}view(flip){if(this.k<.01&&this.qk<.01)return;let s=flip?
-1:1;return{k:this.k,x:this.x*s,y:this.y,qk:this.qk,qx:this.qx*s,qy:this.qy}}};var Visitor=class{constructor(world,pack,surface){Object.assign(this,{world,pack,surface,x:0,dir:1,lift:0,side:0,alive:!0,moves:[],bubble:null,scene:!0}),this.canvas=el("canvas","p\
xm-extra",world.layer),this.canvas.ariaHidden="true",this.canvas.style.visibility="hidden",this.player=new Animator(pack,this.canvas,()=>world.still),this.pet=this,this.loop(pack.states.
idle[0]),world.littles.add(this)}get name(){return this.world.save.pets[this.pack.id]?.name||this.pack.name}get high(){return this.pack.body.h*this.cell}get y(){return this.ground.
y-this.lift}get cell(){return this.world.unit}get half(){return this.pack.body.w/2*this.cell}get ground(){return this.world.surface(this.surface)}hop(){}play(id3,o){return this.player.
play(id3,o,now())}loop(id3,o={}){this.player.play(id3,{...o,cycles:0},now())}do(fn2,most=9e3){return Promise.race([Promise.resolve(fn2(this)),new Promise(ok=>setTimeout(ok,most))])}over(ms,fn2){
return new Promise(ok=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn:fn2,ok})})}say(text4,act,ms=4500){if(this.hush(),!this.world.settings.bubbles||this.leaving)return;let b=this.
bubble=el("div","pxm-say",this.world.layer);b.setAttribute("role","status"),b.textContent=this.world.line(text4),setTimeout(()=>{this.bubble===b&&this.hush()},ms)}hush(){let b=this.
bubble;this.bubble=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.remove(),200))}ledge(side){return this.world.ledge(this.ground,side)}past(side){let s=this.ground;return side>
0?s.x1+this.pack.feet.x*this.cell:s.x0-this.pack.feet.x*this.cell}async walk(x,kind2="walk"){let a=this.x,m=this.pack.moves[kind2]||this.pack.moves.walk;Math.abs(x-a)<1||(this.dir=
x>a?1:-1,this.loop(m.id),this.way=[a,x],await this.over(Math.abs(x-a)/(m.speed*this.cell*this.pack.fps(m.id))*1e3,t=>{this.x=lerp(...this.way,t)}),this.way=null,this.loop(this.pack.
states.idle[0]))}async leap(side,out){let s=this.ground,a=side>0?s.x1-this.half:s.x0+this.half,b=a+side*80*this.cell,deep=this.world.bottom(b)-s.y+this.pack.H*this.cell;this.dir=out?
side:-side,this.loop(this.pack.states.leap[0]),await this.over(clamp(300+Math.sqrt(deep)*28,500,1100),k=>{let t=out?k:1-k;this.x=lerp(a,b,t),this.lift=34*this.cell*hill(Math.min(1,
t*1.6))-deep*Math.max(0,t*1.25-.25)**2}),out||(this.lift=0)}async arrive(x,side){this.world.still?(this.x=x,this.dir=-side):this.ledge(side)?(this.x=this.past(side),await this.leap(
side,!1)):(this.x=this.past(side),this.side=side),await this.walk(x,"run"),this.side=0,this.dir=-side}async leave(side){if(this.leaving)return;this.leaving=!0,this.moves=[],this.hush();
let s=this.ground;s&&!this.world.still&&(side=this.side||side||this.world.nearer(s,this.x),!this.side&&this.ledge(side)?(await this.walk(side>0?s.x1-this.half:s.x0+this.half),this.
ground&&await this.leap(side,!0)):(this.side=side,await this.walk(this.past(side),"run"))),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.player.settle(!1),
this.canvas.remove(),this.hush()}step(t){let l=this.moves;this.moves=[];for(let m of l){let k2=Math.min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(Math.max(0,k2)),k2<1?this.moves.push(m):m.
ok()}if(!this.alive)return;let p=this.pack,k=this.cell,s=this.ground,c=this.canvas.style,deep=s&&this.lift<0?this.world.behind(this.x,s.y-this.lift):0,flip=p.turn==="flip"&&this.dir*
p.faces<0;if(flip!==this.flip&&(this.player.redraw=!0),this.flip=flip,this.player.step(t,{flip}),!s)return this.remove();c.visibility=this.world.mode()==="hidden"?"hidden":"",c.width=
p.W*k+"px",c.transform=`translate(${crisp(this.x-p.feet.x*k)}px,${crisp(s.y-p.feet.y*k-this.lift)}px)${flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,c.clipPath=cutAt({left:this.
x-(flip?p.W-p.feet.x:p.feet.x)*k,wide:p.W*k,side:this.side,edge:this.side>0?s.x1:s.x0,flip,low:deep&&(p.H-p.feet.y)*k+deep});let b=this.bubble;if(b){let v=this.world.view(this.x,s.
y-1),x=clamp(this.x-b.offsetWidth/2,v.x0+6,Math.max(v.x0+6,v.x1-b.offsetWidth-6)),y=Math.max(v.y0+6,s.y-this.lift-(p.body.h+5)*k-b.offsetHeight);b.style.transform=`translate(${Math.
round(x)}px,${Math.round(y)}px)`}}};var showOf=p=>{if(p.busy!=="secret"&&p.busy!=="group")return null;let s=p.scene?.open?p.scene:p.part?.open?p.part:null;return s&&!s.crowd?.has(p)?s:null},shows=pets=>[...new Set(pets.
map(showOf).filter(Boolean))],wanted=pets=>{let on2=pets.some(showOf);return pets.map(p=>{let s=showOf(p);return s&&p.under&&!p.held?1:p.held||(s?s.thief===p||s.star===p:p.first&&!on2)?
3:s||!on2?2:1})},owners=new WeakMap,carried=(e,p)=>{owners.get(e)!==p&&(owners.set(e,p),p.root.after(e));let z=p.tier??2;e.style.zIndex!=z&&(e.style.zIndex=z)},touch=(p,q)=>!p.gone&&
!q.gone&&Math.abs(p.x-q.x)<(p.half+q.half)*1.2&&Math.abs(p.y-q.y)<Math.max(p.high,q.high);function order(pets){let want=wanted(pets),main2=p=>p.held||showOf(p),ahead=(a,i,b,j)=>a>b||
a===b&&i>j;pets.forEach((p,i)=>{let was=p.tier??2,to=want[i];was===to||pets.some((q,j)=>{let at4=q.tier??2;return q!==p&&!main2(p)&&!main2(q)&&ahead(was,i,at4,j)!==ahead(to,i,at4,j)&&
touch(p,q)})||(p.tier=to,p.root.classList.toggle("pxm-behind",to===1),p.root.classList.toggle("pxm-top",to===3))})}var wide=p=>Math.max(p.half,(p.pack.body.reach||0)*p.cell),aloft=p=>p.
world?.surface(p.key)?.y-p.y>p.high,middle=(s,pets)=>{let l=pets.filter(p=>showOf(p)===s&&!p.gone&&!p.side&&p!==s.apart&&p.key===s.pet.key&&!aloft(p)),u=s.world.unit,a=1/0,b=-1/0;for(let p of l){
let r=p===s.pet&&p.busy==="secret"?Math.max(p.half,p.pack.W/2*p.cell*.8):wide(p)+2*u;a=Math.min(a,p.x-r),b=Math.max(b,p.x+r)}return[a,b]},outside=(p,[a,b],[x0,x1])=>p.x+p.half<=a||
p.x-p.half>=b?void 0:[a-p.half-4,b+p.half+4].filter(x=>x>=x0&&x<=x1).sort((x,y)=>Math.abs(x-p.x)-Math.abs(y-p.x))[0];function trim({w,h,px}){let x0=w,x1=0,y0=h,y1=0;px.forEach((c,i)=>{if(!c)return;let x=i%w,y=Math.floor(i/w);x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});
let n=x1-x0+1,m=y1-y0+1;return{w:n,h:m,px:Array.from({length:n*m},(_,i)=>px[(y0+Math.floor(i/n))*w+x0+i%n])}}var lies=(pack,id3)=>!!pack.hands&&!pack.hands.up&&["umbrella","pinwhee\
l","marsh"].includes(id3);function borrow(pack,owner,id3,dress){let{hands}=pack;if(!hands)return"";if(pack===owner)return id3;let look2=dress&&owner.thing.length>1?Object.values(dress).
join(",")+" ":"",name2=owner.id+" "+look2+id3;return hands.items[name2]||lend2(pack,name2,owner.thing(id3,dress)),name2}function lend2({hands},name2,picture6,pulls=!1){let pic2=picture6&&
trim(picture6);return hands.items[name2]=(d,x,y)=>{if(!pic2)return;let a=Math.round(x)-(pic2.w>>1),b=Math.round(y)-pic2.h+1,draw3=()=>pic2.px.forEach((c,i)=>c&&hands.rect(d,a+i%pic2.
w,b+Math.floor(i/pic2.w),1,1,c));hands.whole?hands.whole(x,y,draw3):draw3()},hands.items[name2].pulls=pulls,name2}var mouth=p=>{let[x,y]=p.pack.mouth||[p.pack.body.w*.4,p.pack.body.
h*.5];return[p.x+p.dir*x*p.cell,p.y-y*p.cell]},DOTS=[0,1,-1,2,-2,3,-3,4,-4].map(y=>[y,"#01020"+(y+5)]),grips=new WeakMap,floors=new WeakMap,floorOf=pack=>{let h=pack.hands,id3=pack.
states.give?.[0];if(!floors.has(pack)&&id3){let row3=1/0;h.items.floor=(d,x,y)=>row3=Math.round(y),pack.draw(id3,pack.total(id3)-1,{item:"floor",had:!0,steady:!0,dir:pack.turn==="d\
ir"?1:pack.faces}),floors.set(pack,row3)}return floors.get(pack)??1/0},holds=q=>{let{pack}=q,h=pack.hands;if(!h)return mouth(q);grips.has(pack)||grips.set(pack,{});let known6=grips.
get(pack),dir=pack.turn==="dir"?q.dir:pack.faces;if(!(dir in known6)){h.items.nothing??=()=>{},h.items.dot??=(d,x,y)=>{let draw3=()=>DOTS.forEach(([v,c])=>h.rect(d,Math.round(x+h.at[0]),
Math.round(y+h.at[1])+v,1,1,c));h.whole?h.whole(x,y,draw3):draw3()},h.items.dot.grip=h.at;let px=pack.draw(pack.moves.carry.id,0,{item:"dot",had:!0,steady:!0,cycles:1e6,dir}),seen2=DOTS.
map(([v,c])=>[v,px.indexOf(c)]).find(([,i])=>i>=0);known6[dir]=seen2?[seen2[1]%pack.W+.5-pack.feet.x,pack.feet.y-Math.floor(seen2[1]/pack.W)-.5+seen2[0]]:null}let at4=known6[dir];return at4?
[q.x+(q.mirrored?-1:1)*at4[0]*q.cell,q.y-at4[1]*q.cell]:mouth(q)};function bottomOf(q,item){let{pack}=q,dir=pack.turn==="dir"?q.dir:pack.faces,draw3=item2=>pack.draw(pack.moves.carry.
id,0,{item:item2,had:!0,steady:!0,cycles:1e6,dir}),empty2=draw3(lend2(pack,"nothing")),t=draw3(item),x0=1/0,x1=-1,y1=-1;return t.forEach((c,i)=>{if(c===empty2[i])return;let x=i%pack.
W;x0=Math.min(x0,x),x1=Math.max(x1,x),y1=Math.floor(i/pack.W)}),x1<0?holds(q):[q.x+(q.mirrored?-1:1)*((x0+x1+1)/2-pack.feet.x)*q.cell,q.y-(pack.feet.y-y1-1)*q.cell]}var spots=new WeakMap;
function spotOf(pack,id3,item,dir,last=!1){spots.has(pack)||spots.set(pack,new Map);let known6=spots.get(pack),d=pack.turn==="dir"?dir:pack.faces,key=`${id3} ${item} ${d} ${last}`;
return known6.has(key)||known6.set(key,look(pack,id3,item,d,last)),known6.get(key)}function look(pack,id3,item,dir,last){let t=trim(pack.thing(item)),px=last?pack.draw(id3,pack.total(
id3)-1,{item,dir,had:!0,steady:!0}):pack.draw(id3,pack.intro(id3),{item,dir,lying:!0}),{W:W5,feet}=pack,all2=t.px.filter(Boolean).length,best=0,at4=0;for(let y=feet.y-t.h-3;y<=feet.
y-t.h+3;y++)for(let x=0;x<=W5-t.w;x++){let n=0;for(let i=0;i<t.px.length;i++)t.px[i]&&px[(y+Math.floor(i/t.w))*W5+x+i%t.w]===t.px[i]&&n++;n<=best||(best=n,at4=(x+t.w/2-feet.x)*(pack.
turn==="dir"?1:dir))}return best>all2*.7&&at4>pack.body.w*.4?at4:0}var ways=new WeakMap;function wayOf(pack,id3,f,item,dir){ways.has(pack)||ways.set(pack,new Map);let known6=ways.get(
pack),d=pack.turn==="dir"?dir:pack.faces,key=`${id3} ${f} ${item} ${d}`;if(!known6.has(key)){let draw3=item2=>pack.draw(id3,f,{item:item2,dir:d,lying:!0,had:!0,steady:!0,shadow:!1,
cycles:1e6}),empty2=draw3(lend2(pack,"nothing there",null,!!pack.hands.items[item]?.pulls)),x0=1/0,x1=-1,y1=-1;draw3(item).forEach((c,i)=>{c!==empty2[i]&&(x0=Math.min(x0,i%pack.W),
x1=Math.max(x1,i%pack.W),y1=Math.floor(i/pack.W))}),known6.set(key,x1<0?null:[(x0+x1+1)/2-pack.feet.x-.5,pack.feet.y-y1])}return known6.get(key)}var ONLOOKER={wakes:.7,nosy:.55,shy:.4,own:[]},temperOf=p=>({...ONLOOKER,...p.pack.onlooker}),rnd=(a,b)=>a+Math.random()*(b-a),drawn2=o=>{let n=Math.random()*Object.values(o).reduce(
(a,b)=>a+b,0);return Object.keys(o).find(k=>(n-=o[k])<0)??"look"},STEP3=8,clearOf=(p,from,d,taken,[x0,x1],unit=1)=>{for(let x=from;x>=x0&&x<=x1;x+=d*STEP3*unit)if(taken.every(([at4,
half])=>Math.abs(at4-x)>half+p.half))return x},makeRoom=(l,[a,b],range,others2=[],unit=1)=>{let mid=(a+b)/2,inside3=p=>p.x+p.half>a&&p.x-p.half<b,taken=[...others2,...l.filter(p=>!inside3(
p))].map(p=>[p.bound??p.x,p.half]),to=new Map,far=(p,x)=>Math.abs(x-p.x)+((x-mid)*(p.x-mid)<0?160*unit:0);for(let p of l.filter(inside3).sort((p2,q)=>Math.abs(q.x-mid)-Math.abs(p2.
x-mid))){let spots2=[-1,1].map(d=>clearOf(p,d<0?a-p.half-4:b+p.half+4,d,taken,range(p),unit)).filter(x=>x!==void 0).sort((x,y)=>far(p,x)-far(p,y));if(!spots2.length)return null;to.
set(p,spots2[0]),taken.push([spots2[0],p.half])}return to},Onlooker=class{constructor(pet,scene2,{eyes=()=>scene2.eyes(),like}={}){Object.assign(this,{pet,scene:scene2,eyes,like,mode:"",
next:0,pressed:0}),this.temper=temperOf(pet),this.came=this.backed=!1}look(at4=this.eyes){let{pet,scene:scene2}=this;pet.looks=at4&&(()=>scene2.open?{x:at4(),y:scene2.pet.y-scene2.
pet.high*.5}:null)}face(){let p=this.pet,d=this.eyes()-p.x;Math.abs(d)>p.half*.6&&(p.dir=Math.sign(d))}stand(state="quiet"){let p=this.pet;p.loop(state==="idle"?p.idle():p.pick(state))}async notice(soon=!1){
let p=this.pet,{wakes,nosy}=this.temper;await p.wait(1e3*(soon?rnd(.05,.2+wakes*.45):rnd(.25,.5+wakes*1.3))),this.look(),await p.wait(rnd(180,420)),(soon||Math.random()<.35+nosy*.6)&&
this.face(),this.set("look",rnd(1.2,3)*(.6+nosy))}set(mode,seconds){this.mode=mode,this.next=now()+seconds*1e3}perk(){this.mode!=="own"&&this.set("perk",rnd(.1,.3+this.temper.wakes*
.5))}async walk(x){let p=this.pet;this.look(null),await p.walk(x,"calm"),this.look(),this.stand(),await p.wait(rnd(60,260)),this.face()}get closer(){let{pet:p,scene:s}=this,w=p.world,
ends=middle(s,w.pets),[a,b]=s.kept?[Math.min(ends[0],s.kept[0]),Math.max(ends[1],s.kept[1])]:ends,d=p.x<(a+b)/2?-1:1,gap=p.half+rnd(4,16)*w.unit,others2=w.pets.filter(q=>q!==p&&!q.
gone&&q.key===p.key&&q.busy!=="secret").map(q=>[q.bound,q.half]),x=clearOf(p,d<0?a-gap:b+gap,d,others2,p.range(),w.unit);return Number.isFinite(x)&&Math.abs(p.x-x)>p.half&&(p.x-x)*
d>0?x:void 0}get out(){let{pet:p,scene:s}=this,out=p.world.together.inMiddle(p);if(out===void 0||Math.abs(out-p.x)<p.half*1.5)return out;let edge3=outside(p,middle(s,p.world.pets),
p.range());return edge3!==void 0&&Math.abs(edge3-p.x)<p.half*.7?void 0:out}get further(){let p=this.pet,u=p.world.unit,d=p.x<this.eyes()?-1:1,others2=p.world.pets.filter(q=>q!==p&&
!q.gone&&q.key===p.key).map(q=>[q.bound,q.half]),x=p.x+d*rnd(16,40)*u;return clearOf(p,x,d,others2,p.range(),u)===x?x:void 0}get mate(){let p=this.pet;return p.world.pets.filter(q=>q!==
p&&q.looks&&!q.gone&&q.key===p.key&&Math.abs(q.x-p.x)<260*p.world.unit).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]}async live(){let{pet:p,scene:s,temper}=this,{nosy,shy,wakes}=temper,
w=p.world,t=now(),out=this.out;if(out===void 0)this.pressed=0;else if(!this.pressed)this.pressed=t+rnd(250,500+wakes*500);else if(t>this.pressed+w.together.patience(p,out)){this.pressed=
0,await this.walk(out),this.set("look",rnd(1.5,4));return}if(s.passes&&t>(this.brushed||0)&&w.pets.some(q=>q!==p&&showOf(q)===s&&Math.abs(q.x-p.x)<(q.half+p.half)*1.3)){this.brushed=
t+rnd(2500,6e3),this.look(),Math.random()<.25+shy&&(await p.glance("ouch"),this.stand(),this.set("look",rnd(1,3)));return}if(t<this.next)return;if(this.like==="dance"&&nosy>.4&&this.
mode!=="dance"){this.stand("party"),this.set("dance",rnd(3,7));return}let mate=this.mate,own3=temper.own.filter(id3=>p.pack.anims[id3]),busy=w.pets.some(q=>q!==p&&q.hushed),perked=this.
mode==="perk",mode=perked?"look":drawn2({look:this.mode==="look"?.1:.4+nosy,away:this.mode==="away"?0:.9-nosy*.6,own:own3.length&&!busy&&!w.calm()?1.3*(1-nosy):0,mate:mate&&this.mode===
"look"?.35:0,closer:this.came||s.passes||this.like==="scared"?0:nosy>.4?nosy*1.4:0,back:this.backed||this.like!=="scared"?0:shy*1.6});if(mode==="closer"||mode==="back"){let to=this[mode===
"closer"?"closer":"further"];this.came||=mode==="closer",this.backed||=mode==="back",to!==void 0&&await this.walk(to),this.set("look",rnd(2,5)*(.6+nosy))}else mode==="own"?(this.look(
null),this.set("own",30),p.hushed=!0,await p.play(one(own3)),p.hushed=!1,this.stand("idle"),this.set("away",rnd(.4,1.5))):mode==="away"?(this.look(null),this.stand("idle"),this.set(
"away",rnd(1.6,4.5)*(1.3-nosy*.6))):mode==="mate"?(this.look(()=>mate.x),this.set("mate",rnd(.8,1.7))):(this.look(),(!perked||Math.random()<.5)&&this.face(),this.mode!=="look"&&this.
mode!=="mate"&&!perked&&this.stand(),this.set("look",rnd(2,5)*(.6+nosy)))}async over(){let p=this.pet;await p.wait(rnd(100,500+this.temper.wakes*900)),p.looks=null}get minds(){return this.
mode!=="own"&&this.mode!=="away"&&Math.random()<.4+this.temper.nosy*.55}},brave=p=>Math.random()>clamp(temperOf(p).shy*1.3,.1,.95);var rnd2=(a,b)=>a+Math.random()*(b-a),has2=(p,state)=>!!p.pack.states[state],quick=p=>p.pack.moves.chase||p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,away=p=>p.pack.moves.
flee||p.pack.moves.run||p.pack.moves.walk,secs=(p,id3)=>p.pack.total(id3)/p.pack.fps(id3),beside=(p,q,k=.95)=>(p.half+q.half)*k,face=(p,q)=>{p.dir=q.x<p.x?-1:1},until=(p,ok,most=8e3)=>{
let t0=now();return p.every(()=>ok()||now()-t0>most)},shout=p=>p.act(has2(p,"shout")?"shout":"hello",{rate:1.3}),after=(p,q,m,stop=()=>!1,k=.95)=>(p.loop(m.id,{rate:m.rate}),p.each(
n=>{let d=q.x-p.x,gap=beside(p,q,k);return stop()||Math.abs(d)<=gap+1?!0:(p.dir=Math.sign(d),p.x=clamp(p.x+p.dir*Math.min(Math.abs(d)-gap,m.speed*p.cell*Math.min(n,4)),...p.range()),
p.x===p.range()[p.dir>0?1:0])})),flung=async(p,dir,force=1)=>{await p.fall(dir*240*force,-520*force)},aside=(s,a,b)=>{let all2=s.invite(!1),pets=all2.map(g=>g.pet),here=s.world.pets.
filter(q=>q!==s.pet&&!pets.includes(q)&&!q.gone&&q.key===s.pet.key&&q.part!==s),spots2=makeRoom(pets,[a,b],p=>p.range(),here,s.u)||closeUp(s,all2,a,b);s.kept=[a,b];for(let g of all2){
let o=g.onlooker=new Onlooker(g.pet,s),to=spots2.get(g.pet);s.crowd.add(g.pet),g.do(async x=>{await o.notice(to!==void 0),to!==void 0&&(await x.walk(to),o.stand(),o.face())}),g.rest=
()=>o.live()}return all2},closeUp=(s,all2,a,b)=>{let[x0,x1]=[s.ground.x0,s.ground.x1],ends={"-1":a,1:b},left2=a-x0>60*s.u,right=x1-b>60*s.u,spots2=new Map,wide3=all2.reduce((n,g)=>n+
g.pet.half*2.1,0),air=all2.length?clamp(((left2?a-x0:0)+(right?x1-b:0)-wide3)/all2.length,0,16*s.u):0;for(let{pet:p}of[...all2].sort((p2,q)=>Math.abs(p2.pet.x-(a+b)/2)-Math.abs(q.pet.
x-(a+b)/2))){let near3=p.x<(a+b)/2?-1:1,d=near3<0?left2?-1:right?1:-1:right?1:left2?-1:1,to=clamp(ends[d]+d*(p.half+air),...p.range());ends[d]=to+d*p.half*1.05,spots2.set(p,to)}return spots2},
TAKES2={unmoved:async(s,p,g)=>{let q=g.pet;g.do(async x=>{face(x,p),x.loop(x.pick("unmoved")),await x.wait(2e4)},100),await s._(after(p,q,quick(p))),await s._(shout(p)),await s.wait(
700),await s._(p.walk(p.x+(Math.sign(p.x-q.x)||1)*26*s.u)),face(p,q),await s._(p.act(has2(p,"snubbed")?"snubbed":"failed"))},hide:async(s,p,g)=>{let q=g.pet,d=Math.sign(q.x-p.x)||1,
id3=q.pick("hide"),there=!1,gone=g.do(async x=>{there=!0,await x.play(id3),await x.act("tickle")},14e3);await until(p,()=>there,1500),await s.wait(500);let m=quick(p),[a,b]=p.range(),
far=d>0?b:a;await s._(p.stride(clamp(q.x+d*beside(p,q,1.6),Math.min(a,far),Math.max(b,far)),m)),p.loop(p.pick("thinking")),await s.wait(1100),p.dir=-d,await s.wait(900),await s._(gone),
await s._(p.act("scared",{rate:1.4}))},stomp:async(s,p,g)=>{let q=g.pet;await flight(s,p,g,1);let id3=q.pick("stomp"),hit=!1;g.do(async x=>{face(x,p),x.loop(id3),await x.wait(secs(
x,id3)*400),hit=!0,x.pack.quakes?.[id3]||x.world.quake(x,Math.max(.5,x.pack.heavy||0)),await x.wait(secs(x,id3)*600),await x.act("tickle")},100),p.loop(p.pick("scared")),await s._(
until(p,()=>hit,2500)),await s._(flung(p,Math.sign(p.x-q.x)||1)),await s._(p.act("failed"))},run:async(s,p,g)=>{await flight(s,p,g,2+Math.round(Math.random())),g.here&&(face(p,g.pet),
g.do(x=>x.act("scared",{rate:1.3})),await s._(p.act("kick",{rate:1.4})),await s._(p.act("done")))}};async function flight(s,p,g,legs){let q=g.pet,u=s.u,run2=!0,d=Math.sign(q.x-p.x)||
1;g.do(async x=>{let[a,b]=x.range();(d>0?b-x.x<60*u:x.x-a<60*u)&&(d=-d,x.loop(x.pick("scared")),await x.wait(350),await x.jump(x.ground,x.x+d*beside(x,p,2.4),{high:p.high+14*u}));for(let i=0;i<
legs;i++){let[c,e]=x.range(),to=(d>0?e:c)-d*rnd2(0,40)*u;if(await x.stride(clamp(to,c,e),away(x)),i===legs-1)break;face(x,p),x.loop(x.pick("scared")),await until(x,()=>Math.abs(p.x-
x.x)<beside(x,p,1.5),2500),d=-d,await x.jump(x.ground,x.x+d*beside(x,p,2.6),{high:p.high+14*u})}face(x,p),x.loop(x.pick("scared"))},16e3).then(()=>run2=!1);let m=quick(p);for(;run2&&
g.here&&(await s._(after(p,q,m,()=>!run2||q.air,1.15)),!!run2);)p.loop(p.idle()),await s._(until(p,()=>!run2||!q.air&&Math.abs(q.x-p.x)>beside(p,q,1.3),1500));g.here&&await s._(after(
p,q,m))}var take=q=>{let l=["unmoved","hide","stomp"].filter(k=>has2(q,k));return l.length&&(l[0]==="unmoved"||Math.random()<.6)?one(l):"run"},PRANKS={chase:{lead:p=>!!p.pack.pranks?.
chase,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);g&&(s.passes=!0,q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x))),face(p,q),g.do(async x=>{x.loop(x.idle()),await x.wait(
700),face(x,p)}),await s._(shout(p)),await s._(TAKES2[take(q)](s,p,g)),s.world.count(p,"chased"))}},wake:{lead:p=>!!p.pack.pranks?.wake,sleepers:!0,play:async(s,q)=>{let p=s.pet;if(!q.
asleep){if(await s._(until(p,()=>!q.air,3e3)),q.key!==p.key){let here=!1;if(q.go(async()=>{await q.jump(p.ground,q.x),here=!0},"group"),await s._(until(p,()=>here,4e3)),!here)return}
q.sleep(),await s.wait(2200)}let d=Math.sign(p.x-q.x)||1,[a,b]=p.range(),side=q.x+d*beside(p,q)>b?-1:q.x+d*beside(p,q)<a?1:d,there=q.x+side*beside(p,q,1.05),far=q.x+side*(q.half+p.
half*2+50*s.u);if(aside(s,Math.min(q.x-side*q.half,far),Math.max(q.x-side*q.half,far)),await s._(p.walk(there+side*45*s.u)),await s._(p.walk(there,"sneak")),face(p,q),p.loop(p.idle()),
await s.wait(900),!q.asleep)return;let id3=p.pick(has2(p,"shout")?"shout":"hello"),call=s.play(id3);await s.wait(secs(p,id3)*350);let[g]=q.asleep?s.invite(!0,q):[];if(!g)return;let own3=take(
q),up=g.do(async x=>{if(own3==="unmoved")return face(x,p),x.act("unmoved");if(await x.fall(-side*40,-560),await x.act("waking",{rate:1.3}),face(x,p),own3!=="stomp")return x.act("sc\
ared",{rate:1.3})},12e3);await s._(call),own3!=="unmoved"&&p.loop(p.pick("tickle")),await s._(up),own3==="unmoved"?await s._(p.act(has2(p,"snubbed")?"snubbed":"failed")):own3==="st\
omp"?await s._(TAKES2.stomp(s,p,g)):await s._(p.stride(p.x+side*60*s.u,away(p))),s.world.count(p,"honked")}},fish:{lead:p=>!!p.pack.pranks?.fish,with:p=>!!p.pack.fishes,play:async(s,q)=>{
let p=s.pet,u=s.u,F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)return;let turns=q.pack.turn!=="dir",dir=turns&&q.x>(a+b)/2?-1:1,side=Math.sign(F.at)*(turns?dir:1),reach3=Math.
abs(F.at)*u,room2=reach3+p.half*2+70*u,x0=clamp(side>0?Math.min(q.x,b-room2):Math.max(q.x,a+room2),a,b);aside(s,Math.min(x0-side*q.half,x0+side*room2),Math.max(x0-side*q.half,x0+side*
room2));let caught=!1,gone=!1,fishing=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=dir;for(let id3 of F.first)await x.play(id3,{on:!!x.pack.chains?.[id3]});
caught=!0,x.loop(x.pick("catch")),await until(x,()=>gone,9e3),gone?await x.act("robbed"):await x.act("done")},3e4),lurk=clamp(x0+side*(reach3+66*u),...p.range());await s._(p.walk(lurk)),
p.dir=side,p.loop(p.idle());let t0=now();for(;!caught&&g.here&&now()-t0<24e3&&(await s.wait(1300),!caught);)p.dir=Math.random()<.5?side:-side;if(!caught)return;await s.wait(500);let spot2=x0+
side*(reach3+p.reach*.8);p.dir=-side;let creep=p.pack.moves.sneak||p.pack.moves.walk,sneaky=s.music("tiptoe",{loop:!0,loud:.6}),loud=s.mute([p]);await s._(p.stride(spot2+side*14*u,
creep)),await s._(p.stride(spot2,quick(p))),p.dir=-side;let own3=has2(p,"snatch"),item=own3?F.item:"fish",grab=own3?p.pick("snatch"):p.pick("take"),got=s.play(grab,{item});await s.
wait(secs(p,grab)*1e3*(p.pack.grabs??.45)),gone=!0,sneaky.stop(!0),loud(),await s._(got);let after2=s.music("chase",{loop:!0,loud:.65});p.item=item,await s._(p.stride(p.room(clamp(
p.x+side*80*u,...p.range())),{...p.pack.moves.carry,rate:2})),p.item=null,p.dir=-side,after2.stop(),await s._(own3?p.act("gobble",{item}):p.act("full")),s.world.count(p,"fishes"),F.
item!=="fish"?(g.do(x=>(face(x,p),x.act("tickle"))),await s._(p.act(own3?"burn":"failed"))):await s._(p.act("done")),await s._(fishing)}},ice:{lead:p=>!!slider(p),several:!0,play:async(s,l)=>{
let p=s.pet,m=slider(p),[a,b]=p.range(),left2=p.x-a<b-p.x,from=left2?a:b,wide3=Math.min(b-a,320*s.u),d=left2?1:-1,to=from+d*wide3,all2=l.map(g=>g.pet),waits=row(all2,from,d,wide3*.6),
ends=row([p,...all2],to,-d,wide3*.85);for(let g of l)g.pet.clumsy=!1;let ready=l.map(g=>g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,from),await x.walk(clamp(waits.get(x),...x.
range()),"run"),x.dir=d,x.loop(x.idle())}));await s._(p.walk(from,"run")),await s.all(ready),await s.wait(300),await s._(p.stride(to,m)),face(p,l[0].pet),p.loop(p.pick("party"));let falls=Math.
floor(s.luck("falls")*l.length);await s.all(l.map(async(g,i)=>{await s.wait(300+i*900),g.pet.clumsy=i===falls||s.luck("clumsy",g)<.5,await g.do(async x=>{await x.stride(clamp(ends.
get(x),...x.range()),x.pack.moves.run||x.pack.moves.walk),x.clumsy=!1,face(x,p),x.loop(x.idle())},14e3)})),await s._(p.act("tickle"))}},lullaby:{lead:p=>!!p.pack.pranks?.lullaby,several:!0,
play:async(s,l)=>{let p=s.pet;await s.gather(l),p.loop("song");let box=s.music("musicbox",{loop:!0,loud:.65}),choir=l.map(g=>g.pet),loud=s.mute([p,...choir]);box.slow(.45,1500+l.length*
1100+2600);let all2=l.map((g,i)=>g.do(async x=>{face(x,p),x.loop(x.idle()),await x.wait(rnd2(1800,2600)+i*1100),x.loop(x.pick("asleep"))}));await s.all(all2),await s.wait(2600),box.
stop();let beat=0,asleep2=!0;s.every(700,()=>{if(beat++,!!asleep2)for(let[i,q]of choir.entries())beat%2===i%2&&s.sound("snooze",{by:q,x:q.x,loud:.55,pitch:2**(((q.pack.sounds?.tone??
57)-57)/24)})}),await s._(p.act("done")),p.loop(p.idle()),await s.wait(1300),loud();let id3=p.pick(has2(p,"shout")?"shout":"hello"),call=s.play(id3);await s.wait(secs(p,id3)*400),asleep2=
!1,await s.all(l.map(g=>g.do(async x=>{await x.fall(0,-rnd2(380,520)),await x.act("waking",{rate:1.3}),await x.act("party",{rate:1.1})}))),await s._(call),s.world.count(p,"sung")}},
tower:{lead:p=>!!p.pack.pranks?.tower,several:!0,play:async(s,l)=>{let guest2=p=>l.find(g=>g.pet===p),size2=p=>(p.pack.heavy||0)*1e4+p.pack.body.w*p.pack.body.h,all2=[s.pet,...l.map(
g=>g.pet)].sort((a2,b2)=>size2(b2)-size2(a2)),tell=(p,fn2,most)=>p===s.pet?s._(fn2(p)):guest2(p).do(fn2,most),[base]=all2,[a,b]=s.pet.range(),room2=Math.min(150*s.u,(b-a)/2);await s.
walk(clamp(s.pet.x,a+room2,b-room2),"run"),await s.gather(l),base!==s.pet&&await s._(tell(base,x=>x.walk(clamp(x.x,a+room2,b-room2)))),face(base,all2[1]);let mid=base.x,tops=[0];for(let p of all2)
tops.push(tops.at(-1)+(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86);let floor=base.y,sway=0,t0=now(),down2=!1,lean2=i=>Math.sin((now()-t0)/230)*sway*i*i*2.2*s.u,holding=[];for(let i=1;i<
all2.length;i++){let p=all2[i];if(floor-tops[i+1]<10||p!==s.pet&&!guest2(p).here)break;let on2=!1,stays=async x=>{let xa=x.x,ya=x.y;face(x,base),x.air=!0,x.on="",x.loop(x.pick("lea\
p")),await x.over(620,t2=>{x.x=lerp(xa,mid+lean2(i),t2),x.y=lerp(ya,floor-tops[i],t2)-40*s.u*hill(t2)}),x.dir=base.dir,x.loop(i===all2.length-1?x.pick("party"):x.idle()),on2=!0,await x.
every(()=>(x.x=mid+lean2(i),down2)),await x.wait((all2.length-i)*40);let d=(i%2?1:-1)*base.dir;await x.fall(d*(90+70*i),-160-60*i)};holding.push(tell(p,stays,2e4));let t=now();for(;!on2&&
now()-t<1500;)await s.wait(60);await s.wait(260)}let top=all2[holding.length];s.burst(mid,floor-tops[holding.length+1],["#ffd45e","#ff5f6d","#6cc4ec"],18,70,s.u*2),has2(top,"shout")&&
top.loop(top.pick("shout")),await s.wait(1500),base!==s.pet?guest2(base).do(async x=>x.loop(x.pick("scared"))):base.loop(base.pick("scared")),t0=now(),s.carry(1700,t=>sway=ease(t)),
await s.wait(1750),down2=!0,await s.all(holding);for(let p of all2)s.world.count(p,"tower");await s.wait(400),await s.all(all2.map(p=>tell(p,async x=>{x!==base&&await x.walk(x.room()),
await x.act("tickle",{rate:1.2})},9e3)))}},campfire:{lead:p=>!!p.pack.pranks?.campfire,several:!0,play:async(s,l)=>{let p=s.pet,{x1}=s.ground;await s.walk(Math.min(p.x,x1-p.half-56*
s.u),"run"),await s.gather(l,52*s.u),p.dir=1,s.shade(.4);let dim2=s.glow(p.x+13*s.u,s.ground.y,.8);l.forEach((g,i)=>g.do(async x=>{face(x,p),x.loop(x.pick("quiet")),await x.wait(5200+
i*1500),x.loop(x.pick("asleep"))})),s.little({x:s.inside(p.x+42*s.u),watch:()=>p.x}).rise(),await s.play("marshmallow"),p.loop("campfire"),await s.wait(6500),s.shade(0),dim2(),await s.
wait(900),await s.all(l.map(g=>g.do(x=>x.act("waking",{rate:1.2}))));for(let x of[p,...l.map(g=>g.pet)])s.world.count(x,"campfire")}}};function slider(p){return Object.values(p.pack.
moves).find(m=>m.ice)}var MELTS=24e3,Ice=class{constructor(world){this.world=world,this.list=new Set}lay(p){if(this.world.still||p.roof||!p.on)return;let s=p.ground,i=[...this.list].
find(q=>q.by===p&&q.key===s.key&&!q.shut),x=p.x-s.x0;i||(i={by:p,key:s.key,a:x,b:x,seen:new Map,el:el("div","pxm-extra pxm-ice",this.world.layer)},this.list.add(i)),i.a=clamp(Math.
min(i.a,x-p.half*.7),0,s.x1-s.x0),i.b=clamp(Math.max(i.b,x+p.half*.7),0,s.x1-s.x0),i.t=now()}at(s,x){return[...this.list].some(i=>i.key===s.key&&x>s.x0+i.a&&x<s.x0+i.b)}spray(p,n,d=0){
let u=this.world.unit;for(let i=0;i<n;i++){let e=el("div","pxm-extra",this.world.layer),x=p.x+rnd2(-.5,.5)*p.half,dx=(d*rnd2(6,26)+rnd2(-10,10))*u;e.style.cssText=`width:${u}px;hei\
ght:${u}px;background:${one(["#f4fbff","#bfe4f8","#8fc3e6"])}`,e.animate([{transform:`translate(${x}px,${p.y-u}px)`},{transform:`translate(${x+dx*.6}px,${p.y-rnd2(5,14)*u}px)`,easing:"\
ease-in"},{transform:`translate(${x+dx}px,${p.y}px)`,opacity:0}],{duration:rnd2(320,600),easing:"ease-out"}).onfinish=()=>e.remove()}}under(p){if(p.roof||p.item||!p.on||p.side||p.asleep)
return!1;for(let i of this.list){let x=p.x-p.ground.x0;if(i.by===p||i.key!==p.key||p.clumsy===!1||x<i.a+6||x>i.b-6)continue;i.seen.has(p)||i.seen.set(p,p.clumsy||Math.random()<.45?
x+p.dir*rnd2(8,Math.min(140*this.world.unit,(i.b-i.a)*.5)):null);let at4=i.seen.get(p);if(!(at4===null||(at4-x)*p.dir>0))return i.seen.set(p,null),!0}return!1}async slip(p){let own3=has2(
p,"slip"),x0=p.x,far=40*this.world.unit*p.dir;p.over(1e3,t=>{p.x=clamp(x0+far*ease(t),...p.range())}),await p.act(own3?"slip":has2(p,"faint")?"faint":"failed",{rate:1.1}),!own3&&has2(
p,"faint")&&await p.act("revive",{rate:1.3}),this.world.count(p,"slipped")}step(t){let u=this.world.unit;for(let i of this.list){let s=this.world.surface(i.key),age=t-i.t;if(age>400&&
(i.shut=!0),!s||age>MELTS){i.el.remove(),this.list.delete(i);continue}let st=i.el.style;st.width=Math.max(0,i.b-i.a)+"px",st.height=2*u+"px",st.transform=`translate(${Math.round(s.
x0+i.a)}px,${Math.round(s.y-u)}px)`,st.opacity=String(clamp((MELTS-age)/3e3,0,1))}}};var GRAVITY=2600,Things=class{constructor(world){this.world=world,this.set=new Set,this.meals=new Set,this.coins=new Set,this.taken=new Set,this.mail=null,this.kept=new Set}get all(){
return[...this.set,...this.coins,...this.kept,...this.meals,this.mail].filter(Boolean)}get size(){return this.set.size}room(x,s){let edge3=14*this.world.unit;return clamp(x,s.x0+edge3,
Math.max(s.x0+edge3,s.x1-edge3))}drop(pet,thing,{x=pet.x+pet.dir*pet.lays,falls=!1,meal=!1,flip=!!pet.flip,on:on2=pet.key,alt=falls&&!this.world.still?130:0}={}){let w=this.world,dress=pet.
player?.dress,pic2=thing.pic||pet.pack.thing(thing.id,dress),{mail,keeper}=thing;mail?this.lift(this.mail):!meal&&!keeper&&this.trim(Math.max(1,w.settings.things)-1);let b=el(meal?
"div":"button","pxm-thing",w.layer),c=el("canvas","pxm-art",b),t={el:b,c,pet,thing,dress,x,surface:on2,live:!0,born:now(),alt,v:0,w:pic2.w,h:pic2.h};return this.turn(t,flip),t.even=
pic2.px.every((c2,i)=>(c2||null)===(pic2.px[i-2*(i%pic2.w)+pic2.w-1]||null)),paint(c,pic2.w,pic2.h,pic2.px),meal?this.meals.add(t):(b.ariaLabel=thing.name,b.onclick=()=>{w.touched=
now(),keeper?keeper.open(t):mail?w.post.open(t):this.press(t)},b.oncontextmenu=e=>{e.preventDefault(),keeper?keeper.toss(t):mail?w.post.toss(t):this.lift(t,!0)},keeper?this.kept.add(
t):mail?(this.mail=t,w.post.opens=null):this.set.add(t)),meal||carried(b,pet),this.place(t),t}coin(pet,x,{on:on2=pet.key,alt=0}={}){let w=this.world,b=el("button","pxm-thing pxm-co\
in",w.layer),t={el:b,c:el("canvas","pxm-art",b),pet,x,surface:on2,live:!0,born:now(),alt,v:0,w:COIN.w,h:COIN.h+1};return paint(t.c,COIN.w,COIN.h,COIN.px),b.ariaLabel=w.t("coin"),b.
onclick=()=>{w.touched=now(),this.pick(t,!0)},this.coins.add(t),this.place(t),t}pick(t,asked){t.live&&(this.world.sounds.effect("coin",{x:t.x,asked}),t.live=!1,this.coins.delete(t),
t.el.classList.add("pxm-picked"),setTimeout(()=>t.el.remove(),700))}press(t){let w=this.world,near3=w.pets.filter(p=>p!==t.pet&&p.key===t.surface&&!p.held&&!p.air&&!p.silent&&p.busy!==
"secret"),busy=t.pet.silent||t.pet.held||t.pet.key!==t.surface;if(t.by){let thief=t.by;w.together.put(t),thief.go(()=>thief.act("scared"))}else(near3.length&&Math.random()<(busy?.85:
.35)?one(near3):t.pet).use(t)}kick(t,vx,up){t.alt=Math.max(1,t.alt),t.v=-up,t.vx=vx}take(t){t.live&&(this.taken.add(t.el),this.meals.delete(t),this.lift(t,!1,!0))}lift(t,fade,taken){
t?.live&&(t.live=!1,this.set.delete(t),this.coins.delete(t),this.kept.delete(t),this.meals.delete(t)&&t.pet.giveBack(t.thing),this.mail===t&&(this.mail=null),fade&&!this.world.still?
(t.el.classList.add("pxm-fade"),setTimeout(()=>t.el.remove(),300)):taken||t.el.remove())}trim(n){n||this.lift(this.mail,!0);for(let t of[...this.set].slice(0,Math.max(0,this.set.size-
n)))this.lift(t,!0)}old(ms){for(let t of[...this.set])now()-t.born>ms&&this.lift(t,!0)}turn(t,flip){t.flip=flip,t.c.style.transformOrigin="50% 50%",t.c.style.transform=flip?"scaleX\
(-1)":""}place(t){let w=this.world,s=w.surface(t.surface),k=w.unit;if(t.by){let p=t.by;carried(t.el,p),t.el.style.visibility=p.silent?"hidden":"",t.c.style.width=t.w*k+"px",t.el.style.
opacity=t.drawn?0:"",t.drawn&&t.flip!==p.flip&&this.turn(t,p.flip);let[x,y]=t.drawn?holds(p):mouth(p);t.el.style.transform=`translate(${crisp(x+(p.lag||0)-t.w*k/2)}px,${crisp(y-k)}\
px)`;return}if(s&&(w.settings.places.includes(s.place)||s.place!==t.place))t.lost=0,t.on=s,t.place=w.settings.places.includes(s.place)?s.place:"";else if(t.lost||=w.last,w.last-t.lost>
300&&(s||!t.on?.el?.getClientRects().length))return this.loose(t);t.el.style.visibility=s?"":"hidden",t.el.style.opacity="",s&&(t.x=this.room(t.x,s),(t===this.mail||this.kept.has(t))&&
!t.by?t.el.style.zIndex=3:t.el.style.zIndex&&!w.pets.some(p=>!p.gone&&p.key===t.surface&&Math.abs(p.x-t.x)<p.half+t.w*k/2)&&(t.el.style.zIndex=""),t.c.style.width=t.w*k+"px",t.el.style.
transform=`translate(${crisp(t.x-t.w*k/2)}px,${crisp(s.y-(t.h-1)*k-t.alt)}px)`)}loose(t){let w=this.world,was=t.on,open2=w.surfaces().filter(s=>!s.hang&&s.key!==t.surface&&w.settings.
places.includes(s.place)),twin=was&&open2.filter(s=>s.place===was.place),same3=twin?.length===1&&!twin[0].high&&!twin[0].apart&&twin[0],to=same3||was&&open2.filter(s=>s.y>=was.y-2&&
t.x>s.x0&&t.x<s.x1).sort((a,b)=>a.y-b.y)[0];if(!to)return this.lift(t,!0);same3?t.x=along(t.x,was,to,t.w*w.unit/2):w.still||(t.alt+=to.y-was.y,t.v=0),t.surface=to.key,t.lost=0,this.
place(t)}step(dt){for(let el2 of this.taken)el2.remove();this.taken.clear();for(let t of this.coins)now()-t.born>9e3&&this.pick(t);for(let t of this.all){if(t.by&&(t.by.dead||t.by.
run!==t.held)&&(t.held===void 0&&!t.by.dead?t.held=t.by.run:this.world.together.put(t)),t.by||(t.held=void 0),t.vx){let s=this.world.surface(t.surface);t.x+=t.vx*dt,s&&this.room(t.
x,s)!==t.x&&(t.vx*=-.5),t.alt||(t.vx=0)}if(t.alt>0&&(t.v+=GRAVITY*dt,t.alt-=t.v*dt,t.alt<=0)){let hard=t.v>300;t.v>160&&this.world.sounds.effect(this.coins.has(t)?"clink":"knock",{
x:t.x,loud:Math.min(1,t.v/900)}),t.alt=hard?1:0,t.v=hard?-t.v*.3:0}this.place(t)}}clear(){for(let el2 of this.taken)el2.remove();this.trim(0);for(let t of[...this.meals])this.lift(
t);this.lift(this.mail);for(let t of[...this.coins,...this.kept])this.lift(t)}},N3=9,BALL=Array.from({length:N3*N3},(_,i)=>{let x=i%N3,y=Math.floor(i/N3),d=Math.hypot(x-4,y-4);return d>
4.4?null:d>3.5?"#1d1420":x<3&&y<4?"#ffffff":(x+y)%6<3?"#ff5f6d":"#ffe08a"});var Ball=class{constructor(world,pet){let s=pet.shelf(),[a,b]=pet.range(s);Object.assign(this,{world,x:clamp(pet.x+(pet.x>(a+b)/2?-1:1)*90,a,b),y:s.y-160,vx:(Math.random()-.5)*200,
vy:0,surface:s.key,until:now()+9e4,kicked:0,turn:0}),this.el=el("button","pxm-ball",world.layer),this.el.ariaLabel=world.t("ball"),this.c=el("canvas","pxm-art",this.el),paint(this.
c,N3,N3,BALL),this.grab()}get r(){return N3/2*this.world.unit}grab(){let b=this.el,L2=this.world.layer,path=null;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId),path=[[e.clientX,
e.clientY,now()]],this.held=!0},b.onpointermove=e=>{if(!path)return;let q=L2.getBoundingClientRect(),t=now();this.x=e.clientX-q.left,this.y=e.clientY-q.top+this.r,path=[...path.filter(
p=>t-p[2]<90),[e.clientX,e.clientY,t]]},b.onpointerup=b.onpointercancel=()=>{if(!path)return;let[a,z]=[path[0],path[path.length-1]],k=Math.max(.016,(z[2]-a[2])/1e3);this.held=!1,this.
vx=clamp((z[0]-a[0])/k,-1300,1300)||(Math.random()-.5)*500,this.vy=clamp((z[1]-a[1])/k,-1300,900)||-420,this.until=now()+9e4,path=null}}step(dt,t){let w=this.world,s=w.surface(this.
surface)||w.surface("floor"),r=this.r;if(!this.held){if(this.vy+=1500*dt,this.x+=this.vx*dt,this.y+=this.vy*dt,this.turn+=this.vx*dt/r,this.y>s.y&&(this.y=s.y,this.vy>90&&w.sounds.
effect("boing",{x:this.x,loud:Math.min(1,this.vy/900),pitch:1.3}),this.vy=Math.abs(this.vy)>90?-this.vy*.62:0,this.vx*=.86),(this.x<s.x0+r||this.x>s.x1-r)&&(this.x=clamp(this.x,s.x0+
r,Math.max(s.x0+r,s.x1-r)),this.vx*=-.7,Math.abs(this.vx)>60&&w.sounds.effect("knock",{x:this.x,loud:.5})),t>this.until){w.ball();return}this.chase(s,t)}this.c.style.width=N3*w.unit+
"px",this.el.style.transform=`translate(${crisp(this.x-r)}px,${crisp(this.y-r*2)}px)`,this.c.style.transform=`rotate(${Math.round(this.turn*4)/4}rad)`}chase(s,t){let w=this.world,free2=w.
pets.filter(p=>p.key===this.surface&&!p.held&&!p.air&&(!p.busy||p.busy==="play")&&(!p.status||p.status==="idle")),pet=free2.sort((a,b)=>Math.abs(a.x-this.x)-Math.abs(b.x-this.x))[0];
if(!pet)return;let far=Math.abs(pet.x-this.x),reach3=pet.half+this.r;if(far>reach3){pet.busy||pet.go(()=>pet.walk(this.x,"run"),"play");return}if(this.y<s.y-26*w.unit||t-this.kicked<
700)return;let other2=free2.find(p=>p!==pet),dir=other2?Math.sign(other2.x-pet.x)||1:pet.x>(s.x0+s.x1)/2?-1:1;this.kicked=t,w.sounds.effect("thump",{x:this.x,pitch:1.5}),this.vx=dir*
(180+Math.random()*260),this.vy=-480-Math.random()*160,pet.dir=dir,w.count(pet,"play"),w.earn(pet,"play"),pet.go(()=>pet.act("kick",{rate:1.6}),"play")}remove(){this.el.remove()}};var W=44,H=46,FEET=22,INK5="#17131f",CARDS={yellow:["#ffd43d","#ffe98c","#e0a51c"],red:["#e5343f","#ff7f7f","#a81d2c"]},CARD=[12,16],picture3=(pack,f,{fly:fly2,card,up=0,blow})=>{let from=pack.
draw("bird",f,{colour:"brown",fly:fly2,shadow:!1}),px=Array(W*H).fill(null),put2=(x,y,c)=>{x>=0&&x<W&&y>=0&&y<H&&(px[Math.round(y)*W+Math.round(x)]=c)},low=0,left2=1e9;from.forEach(
(c,i)=>{c&&(low=Math.max(low,Math.floor(i/pack.W)),left2=Math.min(left2,i%pack.W))});let x0=FEET-8,y0=H-1-low;if(card&&up>0){let[w,h]=CARD,cx=x0+9,cy=Math.round(lerp(H-10,H-30,up)),
[main2,light2,dark2]=CARDS[card];for(let y=0;y<h;y++)for(let x=0;x<w;x++){let rim=!x||!y||x===w-1||y===h-1;(!x||x===w-1)&&(!y||y===h-1)||put2(cx+x,cy+y,rim?INK5:x===1||y===1?light2:
x===w-2||y===h-2?dark2:main2)}}from.forEach((c,i)=>{if(!c)return;let x=i%pack.W-left2,y=Math.floor(i/pack.W);put2(x0+x,y0+y,c!==INK5&&x>6&&!/^#f/.test(c)?x%4<2?"#f7f7fb":"#34303f":
c)});let wy=y0+low-(fly2?8:6);for(let[x,y,c]of[[-1,0,"#c9cde4"],[-2,0,"#8e93b5"],[-3,0,"#8e93b5"],[-2,1,"#8e93b5"],[-3,1,"#5c617f"]])put2(x0+x,wy+y,c);if(blow)for(let[x,y]of[[-6,-1],
[-7,1],[-6,3]])put2(x0+x-(f%6<3?1:0),wy+y,"#ffffff");return px},Referee=class{constructor(s,pack,watch2,cast2){this.s=s,this.pack=pack,this.cell=s.u,this.o={fly:1},this.dir=-1,this.
watch=watch2,this.busy=0,this.el=el("canvas","pxm-extra pxm-top",s.world.layer),this.el.style.width=W*this.cell+"px",s.parts.add(this.el),this.home=(s.shared?cast2:s.world.pets).find(
p=>p.pack.id==="bruno"&&p.on===s.pet.key)||null,this.home&&this.lone(!0),s.risks.push(()=>this.home&&this.lone(!1));let last="";s.steps.add(t=>{if(this.gone)return!1;this.watch&&!this.
busy&&(this.dir=towards(this.watch(),this.x,this.dir,8*s.u));let f=Math.floor(t/1e3*30),o=this.o,key=JSON.stringify([o.fly?f%12:0,o])+(o.blow?f:"");key!==last&&(last=key,paint(this.
el,W,H,picture3(pack,f%60,o)));let bob=o.fly?2*this.cell*Math.sin(t/260):0;return this.el.style.transformOrigin="50% 100%",this.el.style.transform=`translate(${this.x-W*this.cell/2}\
px,${this.y-H*this.cell+bob}px) scaleX(${-this.dir})`,!0})}lone(on2){let p=this.home;p.player.dress={...p.player.dress,nobird:on2},p.player.redraw=!0}async fly(x,y,ms){let{s}=this,
a=this.x,b=this.y,far=Math.hypot(x-a,y-b);this.o={fly:1},Math.abs(x-a)>4&&(this.dir=x>a?1:-1),this.busy++,await s.carry(ms??clamp(far*2.2,260,1100),t=>{let k=ease(t);this.x=lerp(a,
x,k),this.y=lerp(b,y,k)-Math.min(40,far*.12)*hill(t)}),this.busy--}async come(x,y){let{s,home}=this,{x0,x1}=s.sky(y);this.x=home?home.x:x<(x0+x1)/2?x0-40:x1+40,this.y=home?home.y-home.
high*.8:y-60,this.post=[x,y],await this.fly(x,y)}whistle(){return this.o={...this.o,blow:!0},this.s.world.sounds.effect("referee",{x:this.x,loud:.8,scene:this.s}),this.s.wait(750).
then(()=>this.o={...this.o,blow:!1})}async foul(p,tell){let{s}=this,book=s.world.together.book,red=s.shared?s.luck("red card")<.3:(book.get(p.id)||0)>0,card=red?"red":"yellow",side=p.
x>(p.view.x0+p.view.x1)/2?-1:1,sound=(name2,o)=>s.world.sounds.effect(name2,{x:p.x,scene:s,...o});s.shared||(red?book.delete(p.id):book.set(p.id,1)),await this.whistle(),this.busy++,
tell(p,async x=>{x.dir=side,x.loop(x.pick("quiet"))}),await this.fly(p.x+side*(p.half+14*s.u),p.y+(p.lane||0)-p.high*.55),this.dir=-side,sound("drumroll",{loud:.6}),await s.wait(1200),
sound(red?"redcard":"yellowcard",{loud:.85}),await s.carry(140,t=>this.o={fly:1,card,up:Math.ceil(t*5)/5}),p.pack.sounds?.make?.protest&&setTimeout(()=>s.open&&s.world.sounds.cue(p,
"protest"),red?1100:550),red&&setTimeout(()=>s.open&&s.world.sounds.effect("boo",{loud:.5,scene:s}),700);let kind2=p.pack.id==="bruno";kind2&&s.burst(p.x,p.y-p.high,["#ff7d9c","#ff\
b3c4"],10,40*s.u,2*s.u);let upset=tell(p,x=>x.act(kind2?"tap":"failed",{rate:1.4}),4e3);return await s.wait(1500),await s.carry(180,t=>this.o={fly:1,card,up:Math.ceil((1-t)*5)/5}),
await upset,await this.fly(...this.post),this.busy--,red}async leave(){let{s,home}=this;if(home)await this.fly(home.x,home.y-home.high*.75);else{let{x0,x1}=s.sky(this.y);await this.
fly(this.x<(x0+x1)/2?x0-60:x1+60,this.y-60,900)}home&&this.lone(!1),this.home=null,this.gone=!0,s.drop(this.el,0)}},cheater=(all2,s)=>s.rare("cheat")?s.pickOne("who cheats",all2.flatMap(
p=>p.pack.cheats?[p,p,p]:[p])):null,sulks=p=>["sulk","grumpy"].find(id3=>p.pack.anims[id3])||p.pick("quiet"),referee=(s,watch2,cast2)=>{let pack=s.world.packs.find(p=>p.id==="bruno");
return pack&&!s.still?new Referee(s,pack,watch2,cast2):null};var seen=new WeakMap;function reach2(p,state,looks2=1){let P=p.pack,id3=p.pick(state),{dress}=p.player,was=seen.get(dress)?.[id3];if(was)return was;let round5=P.total(id3,2)-P.total(
id3,1),[a,b]=[P.W,0];for(let n=0;n<looks2;n++){let px=P.draw(id3,P.total(id3,2)-P.outro(id3)+Math.round(round5*n/looks2),{...dress,cycles:3});for(let i=0;i<px.length;i++)px[i]&&(a=
Math.min(a,i%P.W),b=Math.max(b,i%P.W+1))}let r=a<b?[P.feet.x-a,b-P.feet.x]:[P.body.w/2,P.body.w/2];return seen.set(dress,{...seen.get(dress),[id3]:r}),r}var BAR=.5*4e3,late=p=>p.mirrored?BAR/2:0,mod=(a,b)=>(a%b+b)%b,times2=(p,id3)=>{let P=p.pack,fps=P.fps(id3)/1e3,round5=(P.total(id3,2)-P.total(id3,1))/fps;return{into:P.intro(id3)/
fps,out:P.outro(id3)/fps,round:round5,fits:round5>0&&mod(round5+1,BAR)<2}};function nod(p){let id3=p.pick(p.has("nod")?"nod":"quiet"),{round:round5,fits:fits2}=times2(p,id3);if(p.loop(
id3),!fits2)return;let at4=mod(now()-late(p),round5);p.player.t0=now()-at4,p.player.f=Math.floor(at4/1e3*p.pack.fps(id3))-1}async function listen2(p,from,until3,on2=()=>!0){let id3=p.
pick("listen"),{into,out,round:round5}=times2(p,id3),first=from+into-late(p),start=from+mod(-first,BAR);if(await p.wait(Math.max(0,start-now())),!on2())return;p.seen(id3);let over5=!1,
cycles=Math.max(1,Math.round((until3-start-into-out)/round5)),done2=p.player.play(id3,{dir:p.dir,cycles}).then(()=>over5=!0);for(p.player.t0=Math.min(now(),start);!over5;)if(await Promise.
race([done2,p.wait(200)]),!over5&&!on2())return p.away()}var others=(w,all2,key)=>[...w.pets.filter(q=>!all2.includes(q)&&!q.gone&&!q.air&&q.key===key),...(w.snailpost?.all||[]).filter(q=>q.surface===key&&q.at).map(q=>({bound:q.x,wide:q.
at.w/2*w.unit}))];function places(all2,{x0,x1},u,by=[],gap=5){let row3=[...all2].sort((a,b)=>a.x-b.x),mid=Math.ceil(row3.length/2),alone=row3.length===1,dirs=new Map(row3.map((p,i)=>[
p,alone?p.dir:i<mid?1:-1])),gear=new Set(row3.filter(p=>p.has("listen"))),sides=(p,state)=>{let[a,b]=reach2(p,state).map(n=>(n+gap/2)*p.cell);return p.pack.turn==="flip"&&dirs.get(
p)!==p.pack.faces?[b,a]:[a,b]},of=p=>sides(p,gear.has(p)?"listen":p.has("nod")?"nod":"quiet"),wide3=()=>row3.reduce((n,p)=>n+of(p)[0]+of(p)[1],0),more=p=>{let[a,b]=sides(p,"listen"),
[c,d]=sides(p,p.has("nod")?"nod":"quiet");return a+b-c-d},middle2=row3.reduce((n,p)=>n+p.x,0)/row3.length,bare=row3.reduce((n,p)=>n+sides(p,p.has("nod")?"nod":"quiet").reduce((a,b)=>a+
b),0),want=wide3(),ends=by.map(q=>[q.bound,q.wide?q.wide+gap/2*u:(Math.max(...reach2(q,"quiet"))+gap/2)*q.cell]).map(([x2,r])=>[x2-r,x2+r]).sort((a,b)=>a[0]-b[0]),gaps=[],from=x0;for(let[
a,b]of[...ends,[x1,x1]])gaps.push([from,Math.min(a,x1)]),from=Math.max(from,b);let far=([a,b])=>Math.abs(clamp(middle2,a+want/2,b-want/2)-middle2),fit=gaps.filter(([a,b])=>b-a>=want).
sort((a,b)=>far(a)-far(b))[0],best=fit||gaps.reduce((a,b)=>b[1]-b[0]>a[1]-a[0]?b:a);for(best[1]-best[0]>=Math.min(bare,x1-x0)?[x0,x1]=best:alone&&gear.clear();gear.size>(alone?0:1)&&
wide3()>x1-x0;){let most=[...gear].reduce((a,b)=>more(b)>more(a)?b:a);if(more(most)<=u)break;gear.delete(most)}let k=Math.min(1,(x1-x0)/wide3()),spots2=new Map,x=clamp(middle2-wide3()*
k/2,x0,Math.max(x0,x1-wide3()*k));for(let p of row3){let[a,b]=of(p);spots2.set(p,x+a*k),x+=(a+b)*k}return{spots:spots2,dirs,gear}}var INK6="#241822",WIRE="#dfe5ee",R=5,H2=9,HANDLE=7,tub=(x,y,full2)=>{let half=y<2?5.6:5-(y-2)*.35;return y<0||y>=H2-1||Math.abs(x)>half?null:y<1?full2?Math.abs(x+2)<1.2?"#c8ecff":
"#6cc4ec":"#3f4a5e":y<2||y>=4.6&&y<5.6?"#5d6a80":x<2-half?"#dfe5ee":x>half-1.6?"#737f93":"#a3aebf"},drawn3=(high2,a,full2)=>{let at4=new Map,[sin,cos]=[Math.sin(a),Math.cos(a)],low=Math.
max(high2,Math.round(Math.abs(R*sin))+3),put2=(x,y,c)=>at4.set(`${x} ${y}`,[x,y,c]);for(let y=-H2;y<=H2;y++)for(let x=-H2;x<=H2;x++){let c=tub(x*cos+y*sin,y*cos-x*sin+.01,full2);c&&
put2(x,low+y,c)}for(let k of[-1,1]){let[x,y]=[k*R*cos,low+k*R*sin];for(let i=0;i<=20;i++){let t=i/20*(Math.PI/2);put2(Math.round(x*Math.sin(t)),Math.round(y*(1-Math.cos(t))),WIRE)}}
for(let[x,y]of[...at4.values()])for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])at4.has(`${x+i} ${y+j}`)||put2(x+i,y+j,INK6);return[...at4.values()]},pail=(p,a=0,full2=!0)=>{let h=p.pack.
hands;if(!h)return"";let id3=`pail ${a.toFixed(1)} ${full2}`;if(!h.items[id3]){let[hx,hy]=h.hook||[0,0],face10=p.pack.turn==="dir"?1:p.pack.faces,grip2=(p.y-holds(p)[1])/p.cell-hy,
dots3=drawn3(Math.max(2,Math.min(HANDLE,Math.floor(grip2)-H2)),a*face10,full2),low=Math.max(...dots3.map(([,j])=>j));h.items[id3]=(d,x,y)=>{let u=Math.round(x+h.at[0])+hx,ground=floorOf(
p.pack)-low,v=Math.round(y)>=ground+low?ground:Math.min(Math.round(y+h.at[1])+hy,ground),draw3=()=>dots3.forEach(([i,j,c])=>h.rect(d,u+i,v+j,1,1,c));h.whole?h.whole(x,y,draw3):draw3()},
h.items[id3].grip=h.at}return id3},PAIL=(()=>{let dots3=drawn3(2,0,!1),W5=13,top=Math.min(...dots3.map(([,y])=>y)),high2=Math.max(...dots3.map(([,y])=>y))-top+1,px=new Array(W5*high2).
fill(null);for(let[x,y,c]of dots3)Math.abs(x)<7&&(px[(y-top)*W5+x+6]=c);return{w:W5,h:high2,px}})();var INK7="#05030c",EYES="#ff5a2e",HOT="#ffc15a";function outline(pack,id3,f,dress){let{W:W5,H:H5}=pack,px=pack.draw(id3,f,{...dress,shadow:!1}),seen2=new Uint8Array(W5*H5),best=[];
for(let i=0;i<W5*H5;i++){if(!px[i]||seen2[i])continue;let piece3=[i];seen2[i]=1;for(let n=0;n<piece3.length;n++){let x=piece3[n]%W5,y=(piece3[n]-x)/W5;for(let[a,b]of[[x-1,y],[x+1,y],
[x,y-1],[x,y+1]]){let j=b*W5+a;a<0||b<0||a>=W5||b>=H5||!px[j]||seen2[j]||(seen2[j]=1,piece3.push(j))}}piece3.length>best.length&&(best=piece3)}let xs=best.map(i=>i%W5),ys=best.map(
i=>Math.floor(i/W5)),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1,on2=new Uint8Array(w*h);best.forEach((_,n)=>on2[(ys[n]-y0)*w+xs[n]-x0]=1);let out=new Set,
todo=[],open2=(x,y)=>{let i=y*w+x;x<0||y<0||x>=w||y>=h||on2[i]||out.has(i)||(out.add(i),todo.push([x,y]))};for(let x=0;x<w;x++)open2(x,0),open2(x,h-1);for(let y=0;y<h;y++)open2(0,y),
open2(w-1,y);for(let[x,y]of todo)open2(x-1,y),open2(x+1,y),open2(x,y-1),open2(x,y+1);for(let i=0;i<w*h;i++)out.has(i)||(on2[i]=1);return{w,h,on:on2,foot:pack.feet.x-x0}}var face2=(x,y,open2)=>{
let side=Math.abs(x),eye=side-5.6,v=y-27;if(Math.abs(eye)<3&&v>-1.7*open2&&v<(.7+.5*eye)*open2)return Math.abs(eye)<.9&&v<0?HOT:EYES;let m=y-(16.5+.05*side*side);return side<9&&Math.
abs(m+.9*(Math.abs(side%3-1.5)-.75))<.75*open2*(1-(side/9)**3)?EYES:null};function room({w,h,foot},max,lean2){return{w:(Math.ceil(Math.max(foot,w-foot)*max+Math.abs(lean2))+3)*2,h:Math.
ceil(h*max)}}function cast(shape,{w,h},{size:size2,lean:lean2=0,open:open2=0}){let px=new Array(w*h).fill(null),tall=Math.min(h,Math.round(shape.h*size2));for(let up=0;up<tall;up++){
let y=(up+.5)/size2,row3=shape.h-1-Math.min(shape.h-1,Math.floor(y)),off2=w/2+Math.round(lean2*(up/h));for(let x=0;x<w;x++){let at4=(x+.5-off2)/size2,col=Math.floor(at4+shape.foot);
col<0||col>=shape.w||!shape.on[row3*shape.w+col]||(px[(h-1-up)*w+x]=open2>0&&face2(at4,y,open2)||INK7)}}return px}var SWAY=3,rnd3=(a,b)=>a+Math.random()*(b-a),has3=(p,state)=>!!p.pack.states[state],anybody=()=>!0,heavy=p=>p.pack.heavy||0,tough=p=>heavy(p)>=1,size=p=>heavy(p)*1e4+p.pack.body.w*
p.pack.body.h,back=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86,runs=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face3=(p,x)=>{p.dir=x<p.x?-1:1},mix3=l=>l.map(
x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);var until2=(p,ok,most=8e3)=>{let t0=now();return p.every(()=>ok()||now()-t0>most)},teller=(s,l)=>{let line4=Promise.resolve();return(p,fn2,most)=>p===s.pet?line4=line4.then(()=>s._(
fn2(p))):l.find(g=>g.pet===p)?.do(fn2,most)??Promise.resolve()},heights=l=>Object.fromEntries(l.map(q=>[q.pack.id,q.pack.sounds?.tone])),everyone=(s,l)=>[s.pet,...l.map(g=>g.pet)],
STAND2={gus:[16,0],moby:[24,0],rollo:[10,0],cobble:[9,0],brick:[6,16],bruno:[2,0]},lineUp=(all2,singer,{x0,x1},u)=>{let row3=all2.filter(q=>q!==singer).sort((a,b)=>a.x-b.x),mid=row3.
length>>1;singer&&row3.splice(mid,0,singer);let dirs=new Map(row3.map((q,i)=>[q,i<mid||q===singer&&row3.length>1?1:-1])),parts2=row3.map(q=>{let[front,back3]=STAND2[q.pack.id]||q.pack.
stand||[0,0],[a,b]=dirs.get(q)>0?[back3,front]:[front,back3];return[q,q.half*1.15+a*u,q.half*1.15+b*u]}),wide3=parts2.reduce((n,[,a,b])=>n+a+b,0),k=Math.min(1,(x1-x0)/wide3),spots2=new Map,
x=(x0+x1-wide3*k)/2;for(let[q,a,b]of parts2)spots2.set(q,x+a*k),x+=(a+b)*k;return{spots:spots2,dirs}},come=async(x,s,to,kind2="run")=>{x.key!==s.pet.key?await x.jump(s.ground,to):await x.
walk(to,kind2)},hop=async(x,to,y,high2,ms=620)=>{let x0=x.x,y0=x.y;face3(x,to),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(ms,t=>{x.x=lerp(x0,to,t),x.y=lerp(y0,typeof y=="\
function"?y():y,t)-high2*hill(t)})},pic=(w,h,fn2)=>({w,h,px:Array.from({length:w*h},(_,i)=>fn2(i%w,Math.floor(i/w))||null)}),sketch=(key,...rows2)=>{let w=Math.max(...rows2.map(r=>r.
length));return pic(w,rows2.length,(x,y)=>key[rows2[y][x]])},INK8="#2a1a22",WOOD=["#c08a4e","#a06a3a","#8a562f","#6e4226"],TUB=17,tub2=w=>pic(w,TUB,(x,y)=>{let e=Math.min(x,w-1-x);
return e<Math.floor(y/6)?null:e===Math.floor(y/6)||y===TUB-1||y===0&&e>0?INK8:y<3?y===1?WOOD[0]:WOOD[1]:y===6||y===12?"#d9a441":x%9===4||y>12?WOOD[3]:WOOD[x%9<4?1:2]}),BUSH=pic(46,
25,(x,y)=>{let blobs=[[10,16,10],[23,12,12],[36,16,10]],near3=9;for(let[a,b,r]of blobs)near3=Math.min(near3,Math.hypot(x-a,(y-b)*1.05)-r);return y>14&&(near3=Math.min(near3,x<1||x>
44?9:-1)),near3>0?null:near3>-1.2||y===24?"#173a24":(x*7+y*13)%53===0?"#ff6b6b":y<8||(x+y*3)%11<2?"#7fd46a":(x*5+y*7)%13<3?"#2f7a3c":"#49a653"}),CRATE=pic(42,25,(x,y)=>{let e=Math.
min(x,41-x,y,24-y);return e?e<4?e===1?WOOD[0]:WOOD[1]:e===4?WOOD[3]:Math.abs((y-4)*2-(x-4))<4?WOOD[0]:y%6===2?WOOD[3]:WOOD[2]:INK8}),SNOWY=pic(44,23,(x,y)=>{let top=3+5*Math.abs(Math.
sin(x/7.2))*(x/44)+Math.max(0,7-x)*1.6+Math.max(0,x-36)*1.6;return y<top?null:y<top+1?"#7d9cc4":y<top+4?"#ffffff":(x+y)%9===0?"#c9dcf0":y>18?"#b9cfe8":"#e8f1fb"}),CAMERA=sketch({k:INK8,
a:"#4a4560",b:"#6b6588",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:WOOD[1]},"....kkkkk......","..kkkaaakkkkkk.",".kaabbbbbbbbark",".kabbkkkkbbbbak",".kabkllwkkbbbak",".kabklllkkbbbak","\
.kabbkkkkbbbbak",".kaaaaaaaaaaaak","..kkkkkkkkkkkk.","......kok......","......kok......",".....kookk.....",".....kokok.....","....kok.kok....","....kok.kok....","...kok...kok...","\
...kok...kok...","..kok.....kok..","..kok.....kok..",".kok.......kok.",".kkk.......kkk."),BRIGHT={w:"#ffffff",y:"#fff2ad",o:"#ffd76a",h:"#fff6c866"},LIGHTS=[sketch(BRIGHT,"........\
.......","...............","...............","...............",".......y.......","......ywy......",".....ywwwy.....","....ywwwwwy....",".....ywwwy.....","......ywy......",".......y\
.......","...............","...............","...............","..............."),sketch(BRIGHT,".......y.......",".......w.......","..o....w....o..","...y.hhwhh.y...","....whywyhw\
....","...hhwwwwwhh...","...hywwwwwyh...","ywwwwwwwwwwwwwy","...hywwwwwyh...","...hhwwwwwhh...","....whywyhw....","...y.hhwhh.y...","..o....w....o..",".......w.......",".......y...\
...."),sketch(BRIGHT,".......o.......","...............",".o.....y.....o.","...............","...............","......yyy......",".....yhwhy.....","o.y..ywwwy..y.o",".....yhwhy....\
.","......yyy......","...............","...............",".o.....y.....o.","...............",".......o.......")],LASTS=[40,110,80],shine=(e,show2,gone)=>{if(typeof matchMedia=="fun\
ction"&&matchMedia("(prefers-reduced-motion: reduce)").matches){e.style.opacity=.4,setTimeout(gone,160);return}LASTS.reduce((at4,ms,i)=>(setTimeout(()=>LIGHTS[i+1]?show2(LIGHTS[i+1].
px):gone(),at4+ms),at4+ms),0)},flash=(s,x,y)=>{let[first]=LIGHTS,e=s.prop(first,x,y+first.h/2*s.u,"pxm-front pxm-snap");shine(e.el,e.show,()=>e.away(0))},GOAL=pic(26,48,(x,y)=>y<3||
x<3?y===0||x===0||y===2&&x>2||x===2&&y>2?"#8e93b5":"#ffffff":x>24-(47-y)*.12?x<26-(47-y)*.12?"#c9cde4":null:(x+y)%5===0||(x-y+60)%5===0?"#c9cde488":null),put=async(s,l,up=!0)=>{if(await s.
carry(380,t=>{let k=up?1-ease(t):ease(t);for(let p of l)p.at(p.x,p.y,k*p.h)}),!up)for(let p of l)p.away(0)},STANDS="pxm-stands",stand=(s,picture6,x,cls)=>{let y=s.ground.y+(cls?.startsWith(
STANDS)?s.u:0),p=s.prop(picture6,x,y,cls);return Object.assign(p,{x,y}),p.at(x,p.y,p.h),p},vault=async(s,x,to,thing,under3,high2=thing.h+6*s.u)=>{let base=x.y,top=x.y,there=!1;s.tick(
()=>there?!1:(top=Math.min(top,x.y),x.y<=top||base-top<high2*.7?!0:(x.under=under3,!1))),await x.jump(s.ground,to,{high:high2}),there=!0,x.under=under3},WHOLE=["water","mug","soup",
"noodles","jar","drop","battery","cable"],held=(s,picture6,first,lift=.38)=>{let p=s.prop(picture6,-999,-999),it={by:first,away:()=>(it.by=null,p.away(0)),el:p.el,at:p.at,h:p.h,tilt:0};
return s.tick(()=>{let q=it.by;if(!q)return!1;carried(p.el,q);let{x0,x1}=s.ground,w=picture6.w*s.u,a=q.x+(it.dx?it.dx(q):q.dir*q.reach*.75)-w/2,b=q.y-(it.dy?it.dy(q):q.pack.body.h*
q.cell*lift+p.h/2);return p.el.style.visibility=q.gone?"hidden":"",p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(a)}px,${crisp(b)}px) rotate(${it.tilt}\
rad) scaleX(${it.flip?-1:1})`,p.el.style.clipPath=`inset(-40px ${Math.max(0,a+w-x1)}px -40px ${Math.max(0,x0-a)}px)`,!0}),it},toss=(s,it,from,to,ms=520,high2=60)=>(it.by=null,s.carry(
ms,t=>{it.at(lerp(from[0],to[0],t),lerp(from[1],to[1],t)-high2*s.u*hill(t))})),splash=(s,x,y,n=14,far=40)=>s.burst(x,y,["#6cc4ec","#c8ecff","#4a8fe0"],n,far*s.u,2*s.u),steam=(s,x,y)=>s.
bit(x,y,{color:one(["#ffffffcc","#dfe6f0cc"]),size:rnd3(3,6)*s.u,ms:rnd3(900,1500),to:[[rnd3(-6,6)*s.u,-18*s.u,.8],[rnd3(-12,12)*s.u,-38*s.u,0]]}),NOTES2=["#ffd45e","#6cc4ec","#ff7\
f8f","#8fe07a","#c39bff"],note2=(s,p)=>s.bit(p.x+rnd3(-.6,.6)*p.half,p.y-p.high-4*s.u,{text:one(["♪","♫"]),color:one(NOTES2),size:12+4*s.u,ms:1300,to:[[rnd3(-8,8)*s.u,-14*s.u,1],
[rnd3(-18,18)*s.u,-34*s.u,0]]}),headOf=p=>pieces(p.wears).find(x=>p.pack.slots?.head?.includes(x))||(p.pack.bald?p.pack.wear[0].id:null),hatsOf=p=>(p.pack.slots?.head||[]).filter(x=>!x.
includes(":")&&x!==p.pack.bald&&x!==p.pack.wear[0].id),single=p=>!p.pack.slots?.full?.includes(p.wears)||p.wears===p.pack.wear[0].id,without=(p,wears)=>{let hat=headOf({pack:p.pack,
wears}),off2=putOn(p.pack,wears,p.pack.bald||hat),hand2=p.pack.brings?.[hat];return hand2&&!pieces(wears).some(x=>p.pack.slots.hand?.includes(x))?putOn(p.pack,off2,hand2):off2},biggest=(W5,on2)=>{
let best=[],seen2=new Set;return on2.forEach((x,i)=>{if(!x||seen2.has(i))return;let l=[i];seen2.add(i);for(let k of l)for(let d of[-W5-1,-W5,1-W5,-1,1,W5-1,W5,W5+1])on2[k+d]&&!seen2.
has(k+d)&&(seen2.add(k+d),l.push(k+d));l.length>best.length&&(best=l)}),best},hatPic=(p,on2,off2)=>{let P=p.pack,id3=P.states.idle[0],a=P.draw(id3,0,{...P.dress(on2,p.colour),shadow:!1}),
b=P.draw(id3,0,{...P.dress(off2,p.colour),shadow:!1}),hits2=biggest(P.W,a.map((c,i)=>!!c&&c!==b[i])).map(i=>[i%P.W,Math.floor(i/P.W)]);if(!hits2.length)return null;let all2=new Set(
hits2.map(([x,y])=>y*P.W+x)),xs=hits2.map(q=>q[0]),ys=hits2.map(q=>q[1]),[x0,x1,y0,y1]=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],w=x1-x0+1;return{...pic(w,y1-
y0+1,(x,y)=>{let i=(y0+y)*P.W+x0+x;return all2.has(i)?a[i]:null}),dx:x0+w/2-P.feet.x,dy:P.feet.y-y1-1}},facing=p=>p.pack.turn==="flip"?p.dir*p.pack.faces:1,crown2=p=>{let id3=hatsOf(
p)[0],bare=p.pack.bald||p.pack.wear[0].id,h=id3&&hatPic(p,id3,bare);return h?{x:h.dx,y:h.dy}:{x:0,y:p.pack.body.h}},FULL3=1.35,WATER={edge:"#2a63b8",dark:"#4aa8f0",mid:"#8fd6ff",light:"\
#ffffff"},jet=(s,p)=>{let u=s.u,own3=p.pack.fountain,flow={sp:0,at:null},t0=now(),it={level:0},high2=()=>Math.max(0,it.level*(FULL3+.11*Math.sin((now()-t0)/230)+.05*Math.sin((now()-
t0)/97))),side=()=>(p.mirrored?-1:1)*p.cell,back_=back(p)*.92;return it.middle=()=>p.x+(flow.at?flow.at[0]*side():0),it.foot=()=>p.y-(flow.at?flow.at[1]*p.cell:back_),it.top=()=>p.
y-(flow.at?flow.at[2]*p.cell:back_+(22*high2()+3)*u),it.blow=()=>own3?p.loop(own3,{flow}):p.loop(p.pick("party")),it.away=()=>it.level=0,s.tick(()=>(flow.sp=high2(),!0)),own3||spray(
s,p,it,high2,()=>p.y-back_),it},spray=(s,p,it,high2,foot)=>{let f=0,draw3=k=>{let on2=new Uint8Array(2132),h=Math.round(22*k),top=42-h,q=Math.min(1,h/9),get=(x,y)=>x>=0&&y>=0&&x<41&&
y<52&&on2[y*41+x],set=(x,y)=>{x>=0&&y>=0&&x<41&&y<52&&(on2[y*41+x]=1)};for(let j=0;j<=h;j++){let r=1.5+(j<3?.6:0)+.5*Math.sin((j+f*1.6)*.8),wide3=Math.max(2,Math.round(r*2));for(let i=0;i<
wide3;i++)set(Math.round(20-r)+i,42-j)}let P=[[-7,3.5],[-5,-1.4],[0,-3.4],[5,-1.4],[7,3.5],[3,1.6],[0,2.8],[-3,1.6]].map(([x,y],i)=>[20+x*q,top+y*q+(i===2?Math.sin(f/2)*.7:0)]),line4=P.
flatMap((_,i)=>{let[a,b,c,d]=[7,0,1,2].map(n=>P[(i+n)%8]);return Array.from({length:10},(_2,n)=>[0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*(n/10)+(2*a[z]-5*b[z]+4*c[z]-d[z])*(n/10)**2+(3*
b[z]-a[z]-3*c[z]+d[z])*(n/10)**3)))});for(let y=0;y<52;y++)for(let x=0;x<41;x++){let inside3=!1;line4.forEach(([x1,y1],i)=>{let[x2,y2]=line4[(i+1)%line4.length];y1>y!=y2>y&&x<(x2-x1)*
(y-y1)/(y2-y1)+x1&&(inside3=!inside3)}),inside3&&set(x,y)}let px=new Array(2132).fill(null),dot=(x,y,c)=>{x>=0&&y>=0&&x<41&&y<52&&(px[Math.round(y)*41+Math.round(x)]=c)};for(let y=0;y<
52;y++)for(let x=0;x<41;x++)get(x,y)?dot(x,y,!get(x,y+1)||!get(x+1,y)||!get(x+1,y+1)?WATER.dark:!get(x,y-1)||!get(x-1,y-1)?WATER.light:WATER.mid):(get(x-1,y)||get(x+1,y)||get(x,y-1)||
get(x,y+1))&&dot(x,y,WATER.edge);for(let j=1;j<h-1;j++)(j+f*2)%7<3&&dot(20,42-j,WATER.light);if(h>6)for(let i=0;i<6;i++){let t=(f+i*4)%24/24,x=Math.round(20+(i%2?1:-1)*(6+5*t+i*.5)),
y=Math.round(top+2+(h+8)*t*t),c=i%3?WATER.mid:WATER.light;if(y<52)for(let[a,b]of[[0,-1],[0,0],[-1,0]])dot(x+a,y+b,c)}return px},col=s.prop({w:41,h:52,px:draw3(0)},p.x,p.y,"",{of:p,
behind:!0});s.every(1e3/16,()=>f++),s.tick(()=>{let k=high2();return col.el.style.visibility=k<.05?"hidden":"",k>=.05&&paint(col.el,41,52,draw3(k)),col.at(it.middle(),foot()+9*s.u),
!0})},PLAYS2={fountain:{lead:p=>!!p.pack.pranks?.fountain,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,big=l.find(g=>tough(g.pet)),riders=[...mix3(l.filter(g=>g!==big)).slice(
0,big?2:3),...big?[big]:[]],[a,b]=p.range(),room2=Math.min(110*u,(b-a)/2);await s.walk(clamp(p.x,a+room2,b-room2),"run"),await s.gather(l);let water2=jet(s,p),{top,foot}=water2;for(let g of riders){
if(!g.here)continue;let q=g.pet,cheer=state=>{for(let o of l)o!==g&&o.do(x=>(face3(x,p.x),x.loop(x.pick(state))))};cheer("quiet"),water2.blow();let up=!1,off2=!1,ride=g.do(async x=>{
await hop(x,water2.middle(),()=>top()+4*u,46*u),up=!0,tough(x)&&splash(s,p.x,foot(),10),x.loop(x.pick("scared"),{shadow:!1}),await x.every(()=>(x.x=water2.middle()+Math.sin(now()/260)*
3*u*water2.level,x.y=top()+4*u,off2)),await x.fall(one([-1,1])*rnd3(170,260),-240),tough(x)||await x.walk(x.room()),face3(x,p.x),await x.act(tough(x)?"failed":"tap",{rate:1.3}),tough(
x)&&await x.walk(x.room()),x.loop(x.pick("quiet"))},2e4);await until2(p,()=>up||!g.here,2500),g.here&&(tough(q)?(await s.carry(900,t=>water2.level=.14*Math.abs(Math.sin(t*9))),p.loop(
p.pick("scared")),s.every(110,()=>water2.level&&steam(s,p.x+rnd3(-1,1)*q.half,top())),await s.carry(1500,t=>water2.level=.1+.05*Math.sin(t*40)),s.burst(p.x,foot(),["#ffffff","#c8ec\
ff","#6cc4ec"],26,90*u,3*u),off2=!0,water2.level=0,p.loop(p.pick("tickle"))):(await s.carry(900,t=>water2.level=ease(t)),q.loop(q.pick("party"),{shadow:!1}),cheer("party"),await s.
wait(1900),off2=!0,await s.carry(420,t=>water2.level=1-ease(t))),await s._(ride))}water2.away(),s.each(l,x=>x.act("tickle",{rate:1.2})),await s._(p.act("done"));for(let x of everyone(
s,l))s.world.count(x,"fountain")}},bath:{lead:p=>!!p.pack.pranks?.bath,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell=teller(s,l),{x0,x1,y}=s.ground,gap=.72,in_=[p],wide3=p.
half*2,queue=l.map(g=>g.pet).sort((a,b)=>(a.pack.hot?1:0)-(b.pack.hot?1:0)||size(b)-size(a));for(let q of queue)(wide3+q.half*2*gap<x1-x0-30*u||q.pack.hot)&&(in_.push(q),wide3+=q.half*
2*gap);wide3=Math.min(wide3,x1-x0-16*u);let mid=clamp(p.x,x0+wide3/2+8*u,x1-wide3/2-8*u),seats=new Map,at4=mid-wide3/2,row3=[...in_].sort((a,b)=>a.x-b.x),k=wide3/row3.reduce((n,q)=>n+
q.half*2,0);for(let q of row3)seats.set(q,at4+q.half*k),at4+=q.half*2*k;let edge3=q=>q.x<mid?mid-wide3/2-q.half*1.1:mid+wide3/2+q.half*1.1;await s.all(row3.map(q=>tell(q,x=>come(x,
s,clamp(edge3(x),...x.range())).then(()=>face3(x,mid)))));let box=stand(s,tub2(Math.round(wide3/u)+16),mid,STANDS);await put(s,[box]);let hot2=0,brim=y-TUB*u;s.every(260,()=>steam(
s,mid+rnd3(-.45,.45)*wide3,brim)),s.every(70,()=>{hot2&&s.bit(mid+rnd3(-.47,.47)*wide3,brim+u,{color:one(["#ffb35c","#ff7a33","#ffffff"]),size:rnd3(2,4)*u,ms:420,to:[[rnd3(-3,3)*u,
-rnd3(6,16)*u,0]]})});let enter=async x=>{let to=seats.get(x);await vault(s,x,to,box,!0,44*u),splash(s,x.x,brim,12,26),face3(x,mid),x.loop(x.pick(has3(x,"bathing")?"bathing":"quiet"))},
warm=in_.filter(q=>q.pack.hot);for(let q of in_.filter(x=>!x.pack.hot))await tell(q,enter),await s.wait(350);await s.wait(warm.length?1200:3e3);for(let q of warm){await tell(q,enter),
await s.wait(900),hot2=1,box.el.animate([0,1,-1,1,0].map(n=>({marginLeft:n*u+"px"})),{duration:160,iterations:16});for(let x of in_)x!==q&&!has3(x,"unmoved")&&(x===p?p.loop(p.pick(
"scared")):tell(x,z=>z.loop(z.pick("scared"))));await s.wait(1300);let jump=x=>async z=>{splash(s,z.x,brim,10,34);let d=z.x<mid?-1:1,to=z.room(clamp(mid+d*(wide3/2+rnd3(.9,1.6)*z.half),
...z.range()));await vault(s,z,to,box,!1,90*u),await z.act("scared",{rate:1.3}),face3(z,mid),z.loop(z.idle())};await s.all(in_.filter(x=>x!==q&&!has3(x,"unmoved")).map(x=>tell(x,jump(
x)))),await tell(q,x=>x.act("done")),hot2=0}await s.wait(warm.length?700:1500),await put(s,[box],!1);for(let x of in_)x.under=!1,s.world.count(x,"bath");await s.all(in_.map(x=>tell(
x,z=>z.act("tap"),6e3)))}},ride:{lead:p=>!!p.pack.pranks?.ride,with:p=>!tough(p),mood:3,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range(),far=p.x-a>b-
p.x?a:b,near3=far===a?b:a;await s.walk(Math.abs(far-p.x)<200*s.u?near3:p.x,"run"),await s._(g.do(x=>come(x,s,clamp(p.x-Math.sign(far-p.x)*(p.half+x.half),...x.range())))),p.dir=Math.
sign(far-p.x)||1,p.loop(p.idle());let up=!1,off2=!1,sudden=s.luck("sudden")<.5,ride=g.do(async x=>{await hop(x,p.x,p.y-back(p),34*s.u),x.dir=p.dir,x.loop(x.pick("party")),up=!0,await x.
every(()=>(x.x=p.x,x.y=p.y-back(p)+Math.abs(Math.sin(now()/150))*1.5*s.u,off2)),await x.fall(p.dir*(sudden?-420:-190),sudden?-420:-200),face3(x,p.x),await x.act(sudden?"failed":"me\
et",{rate:1.2}),await x.walk(x.room())},3e4);if(await until2(p,()=>up||!g.here,2500),!g.here)return;await s.wait(500);let m={...p.pack.moves.walk,rate:1.8};await s._(p.stride(p.x+(far-
p.x)*.55,m)),sudden?(off2=!0,await s._(p.stride(far,p.pack.moves.run||m)),await s._(p.act("thinking"))):(await s._(p.stride(far,m)),off2=!0),await s._(ride),face3(p,q.x),await s._(
p.act("tap")),s.world.count(p,"rides"),s.world.count(q,"rides")}},hat:{lead:p=>!!p.pack.pranks?.hat,with:p=>!!hatsOf(p).length,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(
!0,q);if(!g)return;let on2=q.wears;(!single(q)||!headOf(q))&&(on2=one(hatsOf(q)));let bare=without(q,on2),hat=hatPic(q,on2,bare);if(!hat)return;let[a,b]=p.range(),side=q.x-a>b-q.x?
1:-1,gone=!1,fled=!1,there=!1,again=!1,owner=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),x.dir=-side,on2!==x.wears&&x.costume(on2),await x.act("done"),x.loop(x.idle()),
await until2(x,()=>gone,15e3),x.costume(bare),await x.act("scared",{rate:1.4}),x.loop(x.pick("thinking")),await until2(x,()=>fled,5e3),face3(x,p.x);let m={...runs(x),rate:(runs(x).
rate||1)*1.1};x.loop(m.id,{rate:m.rate}),await x.each(n=>{let d=p.x-x.x,gap=(x.half+p.half)*.95;if(x.dir=Math.sign(d)||1,Math.abs(d)<=gap+1)return there;x.x=clamp(x.x+x.dir*Math.min(
Math.abs(d)-gap,m.speed*x.cell*Math.min(n,4)),...x.range())}),x.loop(x.idle()),await until2(x,()=>again,9e3),x.costume(on2===x.wears?void 0:on2),await x.act("tap")},4e4),spot2=clamp(
q.x+side*(q.half+p.half)*.95,a,b);await s.walk(clamp(spot2+side*60*u,a,b)),await s.wait(700),await s._(p.stride(spot2,p.pack.moves.sneak||p.pack.moves.walk)),face3(p,q.x);let grab=p.
pick(has3(p,"snatch")?"snatch":"take"),got=s.play(grab,{item:null});if(await s.wait(p.pack.total(grab)/p.pack.fps(grab)*1e3*(p.pack.grabs??.45)),!g.here)return;q.costume(bare),gone=
!0;let it=held(s,hat,p,.6);it.flip=facing(q)<0,await s._(got);let end=side>0?a:b;await s.jump(s.ground,clamp(q.x-side*(q.half+p.half)*1.3,a,b),{high:q.high+12*u}),fled=!0,await s._(
p.stride(end,p.pack.moves.run||p.pack.moves.walk)),there=!0,p.dir=side;let seat=crown2(p);if(it.dx=z=>facing(z)*seat.x*z.cell,it.dy=z=>seat.y*z.cell+it.h,p.loop(p.pick("quiet")),s.
burst(p.x,p.y-p.high,["#ffd45e","#ffffff"],10,30*u,2*u),await until2(p,()=>Math.abs(q.x-p.x)<(q.half+p.half)*1.1||!g.here,9e3),!g.here)return;await s.wait(900),p.loop(p.pick("scare\
d"));let own3=[q.x+facing(q)*hat.dx*q.cell,q.y-hat.dy*q.cell];it.flip=!1,it.el.style.clipPath="",await toss(s,it,[p.x+facing(p)*seat.x*p.cell,p.y-seat.y*p.cell],own3,520,30),again=
!0,it.el.remove(),await s._(p.act(has3(p,"snubbed")?"snubbed":"failed")),await s._(owner),s.world.count(p,"hats")}},tongue:{lead:p=>!!p.pack.pranks?.tongue&&!!p.pack.tongue,mood:-1,
play:async(s,q)=>{let p=s.pet,u=s.u,T2=p.pack.tongue,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range(),side=q.x-a>b-q.x?-1:1,food=one(q.pack.foods.filter(f=>onShow("foods",f,q.own))),
picture6=q.pack.thing(food.id),own3=!!q.pack.hands?.items[food.id]&&!!q.pack.states.take;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let x0=own3?q.x+side*q.apart(food.id):
clamp(q.x+side*(q.half+(picture6.w/2+4)*u),a,b),y0=s.ground.y,free2=p.room(clamp(x0+side*rnd3(120,190)*u,a,b)),from=(free2-x0)*side>80*u?free2:clamp(x0+side*150*u,a,b);g.do(x=>{x.dir=
side,x.loop(x.idle())}),await s.walk(from,"run"),p.dir=-side;let it=s.prop(picture6,x0,y0,"pxm-front");await it.up(380);let enjoys=g.do(async x=>{if(!own3){await x.act("tap",{rate:1.3}),
x.loop(x.pick("quiet"));return}it.el.style.visibility="hidden",await x.act("take",{item:food.id,dir:side}),x.item=food.id,x.loop(x.pack.moves.carry.id,{item:food.id,rate:.5}),s.says(
x,"Yum!",1300);let y=x.y;for(let i=0;i<2;i++)await x.over(300,t=>x.y=y-9*u*hill(t));x.y=y,await x.wait(700)});p.loop(p.pick("quiet")),await s._(enjoys),p.loop(T2.open),await s.wait(
420);let mouth2=()=>[p.x+p.dir*T2.at[0]*p.cell,p.y-T2.at[1]*p.cell],goal=own3?holds(q):[x0,y0-picture6.h/2*u],out=0,full2=!1;s.line(T2.colour,3*u,()=>{if(out<0)return null;let[mx,my]=mouth2();
return[mx,my,lerp(mx,goal[0],out),lerp(my,goal[1],out)]},p),await s.carry(170,t=>out=t),full2=!0,it.el.style.visibility="",q.item=null,own3&&g.do(x=>x.loop(x.pick("scared"))),await s.
carry(300,t=>{out=1-t;let[mx,my]=mouth2();it.at(lerp(mx,goal[0],out),lerp(my,goal[1],out)+picture6.h/2*u)}),out=-1,it.away(0);let wonders=g.do(async x=>{own3||await x.act("scared",
{rate:1.4}),s.says(x,"…?",1300);for(let d of[-side,side,-side])x.dir=d,x.loop(x.pick("thinking")),await x.wait(700);x.dir=side,x.loop(x.idle()),await x.wait(900)},12e3);await s._(
p.act("tap",{rate:1.2})),full2&&has3(p,"hide")?await s._(p.act("hide")):await s._(p.act("tickle")),await s._(wonders),await s._(g.do(x=>x.act("failed",{rate:1.2}))),s.world.count(p,
"tongue")}},revenge:{lead:p=>!p.world||p!==p.world.together.culprit(),with:p=>!p.world||p===p.world.together.culprit(),several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,T2=s.world.
together,bad3=l.find(g=>g.pet===T2.culprit());if(!bad3)return;let q=bad3.pet,rest=l.filter(g=>g!==bad3),[a,b]=p.range(),side=p.x<q.x?-1:1,x0=clamp(q.x,a+70*u,Math.max(a+70*u,b-70*u)),
hand2=dir=>Math.sign(holds({pack:p.pack,dir,x:0,y:0,cell:1})[0]),near3=p.pack.turn==="dir"&&hand2(1)===hand2(-1)?-hand2(1):p.nearer<0?-1:1,sits=row([q,...rest.map(g=>g.pet)],x0,-near3,
near3<0?b-x0:x0-a),wet=!1,lies2=!1,done2=!1,victim=bad3.do(async x=>{if(await come(x,s,x0,"walk"),lies2=!0,x.dir=-side,x.loop(x.pick("asleep")),await until2(x,()=>wet,4e4),await x.
fall(0,-620),x.pack.loves?.includes("rain")&&!x.pack.pranks?.chase){await x.act("done"),await x.act("party",{rate:1.1}),face3(x,p.x),await x.act("thanks"),done2=!0;return}if(tough(
x)){s.sound("fire",{x:x.x});for(let i=0;i<26;i++)s.wait(i*60).then(()=>steam(s,x.x+rnd3(-1,1)*x.half,x.y-rnd3(.3,1)*x.high));done2=!0,x.loop(x.pick("scared")),await x.wait(1600),face3(
x,p.x),await x.act("failed");return}for(let i=0,d2=-side;i<2;i++,d2=-d2){let[c,e]=x.range();await x.stride(d2>0?Math.min(e,x.x+190*u):Math.max(c,x.x-190*u),runs(x))}await x.walk(x.
room()),face3(x,p.x),await x.act("snubbed"in x.pack.states?"snubbed":"failed"),done2=!0},6e4);rest.forEach(g=>g.do(async x=>{await come(x,s,clamp(sits.get(x),...x.range()),"run"),face3(
x,x0),x.loop(x.idle())})),await s.walk(near3<0?a:b,"run"),await s.duck(),await s.wait(600);let own3=pail(p),it=own3?null:held(s,PAIL,p,.5),tip2=(a2,full2)=>p.loop(p.pack.moves.carry.
id,{item:p.item=pail(p,a2,full2),rate:.01});p.item=own3||null,await s._(until2(p,()=>lies2||!bad3.here,8e3)),await s.rise();let at4=clamp(x0+(p.x<x0?-1:1)*(own3?wide(q)+Math.abs(holds(
p)[0]-p.x)+10*u:q.half+p.half+8*u),a,b),d=Math.sign(x0-at4)||1,close=clamp(at4-d*40*u,a,b);if(await(own3?s._(p.stride(close,p.pack.moves.carry)):s.walk(close)),await s._(p.stride(at4,
own3?{...p.pack.moves.carry,rate:.5}:p.pack.moves.sneak||{...p.pack.moves.walk,rate:.6})),p.dir=d,own3?tip2(0,!0):p.loop(p.idle()),await s.wait(900),own3){s.sound("creak",{x:p.x,loud:.5});
for(let a2 of[-.3,-.6,-.8])tip2(a2,!0),await s.wait(110);await s.wait(260),s.sound("whoosh",{x:p.x});for(let a2 of[-.2,.5])tip2(a2,!0),await s.wait(50);tip2(1.2,!0)}else it.dy=z=>z.
high*.9+it.h*.4,await s.carry(260,t=>{it.tilt=d*1.9*ease(t)});let[hx,hy]=own3?holds(p):[p.x+d*p.reach*.9,p.y-p.high],[bx,by]=own3?[hx+d*7*p.cell,hy+6*p.cell]:[hx,hy],over5=own3?Math.
min(-10*u,s.ground.y-q.high-14*u-by):0;for(let i=0;i<60;i++)s.bit(bx+rnd3(-3,3)*u,by,{color:one(["#6cc4ec","#c8ecff","#4a8fe0"]),size:rnd3(2,4)*u,delay:i*5,ms:460,to:[...own3?[[(q.
x-bx)*rnd3(.45,.6),over5+rnd3(-4,9)*u,1]]:[],[q.x-bx+rnd3(-16,16)*u,s.ground.y-by-rnd3(0,24)*u,.8]]});own3&&s.wait(130).then(()=>tip2(1.9,!1)),await s.wait(330),wet=!0,s.sound("spl\
ash",{x:q.x,loud:1}),splash(s,q.x,s.ground.y-q.high*.5,44,60),s.every(140,()=>{!done2&&!q.gone&&s.bit(q.x+rnd3(-1,1)*q.half,q.y-rnd3(.2,.9)*q.high,{color:"#8fd4f5",size:2*u,ms:480,
to:[[0,26*u,0]]})});for(let g of rest)g.do(x=>x.act("tickle").then(()=>x.loop(x.pick("party"))));await s.wait(500);let left2=null;if(own3){for(let a2 of[1.2,.5,0])tip2(a2,!1),await s.
wait(70);let empty2=p.item;p.item=null,await s.play(p.pick("give"),{item:empty2,dir:d,had:!0,steady:!0}),left2=s.prop(PAIL,p.x+d*p.lays,s.ground.y)}else await s.carry(240,t=>it.tilt=
d*1.9*(1-ease(t))),it.dy=null;p.loop(p.pick("party")),await s.wait(own3?1500:2600),own3?await left2.down(260):it.away(),s.burst(p.x+d*(own3?p.lays:p.reach*.75),own3?s.ground.y-6*u:
p.y-p.high*.4,["#ffffff","#cfc8d4"],8,24*u,3*u),await s._(victim),T2.even(q);for(let x of[p,...rest.map(g=>g.pet)])s.world.count(x,"revenge")}},hide:{lead:anybody,several:!0,mood:1,
play:async(s,l)=>{let p=s.pet,u=s.u,{x0,x1}=s.ground,[a,b]=p.range(),left2=p.x-a<b-p.x,d=left2?1:-1,need=Math.max(...l.map(g=>g.pet.half*2))+26*u,n=Math.min(l.length,Math.max(1,Math.
floor((x1-x0-p.half*4)/need))),hiders=mix3(l).slice(0,n),step3=(x1-x0-p.half*3)/n,winter=s.world.settings.season&&[11,0,1].includes(new Date().getMonth()),spots2=hiders.map((g,i)=>(left2?
x0+p.half*3:x1-p.half*3)+d*step3*(i+.5));await s.walk(left2?a:b,"run"),p.dir=-d,p.loop(p.pick("quiet"));let kinds=mix3([BUSH,CRATE,winter?SNOWY:BUSH,BUSH,CRATE]),bare=g=>has3(g.pet,
"hide"),props=hiders.map((g,i)=>bare(g)?null:stand(s,kinds[i%kinds.length],spots2[i],STANDS));await put(s,props.filter(Boolean));let found=new Set,hidden=new Set;hiders.forEach((g,i)=>g.
do(async x=>{await x.wait(i*200),await come(x,s,spots2[i],"run"),x.dir=-d;let bush=props[i];if(bare(g)){for(hidden.add(g),await until2(x,()=>p.dir===d,6e4);!found.has(g);)await Promise.
race([x.act("hide",{rate:.6}),until2(x,()=>found.has(g),2e4)]);return}await vault(s,x,spots2[i],bush,!0),x.dir=-d,x.loop(x.pick("quiet")),await x.over(260,t=>x.sink=.85*t),hidden.add(
g),await until2(x,()=>found.has(g),6e4),await x.over(160,t=>x.sink=.85*(1-t)),x.sink=0,await vault(s,x,spots2[i],bush,!1),await x.act("tickle",{rate:1.2}),x.loop(x.idle())},7e4)),s.
each(l.filter(g=>!hiders.includes(g)),x=>(face3(x,p.x),x.loop(x.pick("quiet"))));for(let i=1;i<=10||i<=30&&hiders.some(g=>g.here&&!hidden.has(g));i++)p.say(String(i),null,690),s.world.
sounds.effect("tick",{x:p.x,pitch:.8+Math.min(i,10)*.06}),await s.wait(700);p.dir=d,l.length<3&&await s._(p.act("meet",{rate:1.3}));let best=null;for(let[i,g]of hiders.entries()){if(!g.
here)continue;let beside4=clamp(spots2[i]-d*(g.pet.half+p.half*.7),a,b);if(await s.walk(beside4,n>2&&!i?"run":"walk"),p.dir=d,p.loop(p.pick("thinking")),s.sound("giggle",{by:g.pet,
loud:.5}),await s.wait(n>2?700:1100),bare(g)){best?.here||(best=g),await s.jump(s.ground,clamp(spots2[i]+d*(g.pet.half+p.half),a,b),{high:g.pet.high+14*u});continue}found.add(g),s.
sound("tada"),props[i].el.animate([0,2,-2,2,0].map(k=>({marginLeft:k*u+"px"})),{duration:200}),await s._(p.act(has3(p,"shout")?"shout":"meet",{rate:1.5})),s.world.count(p,"found")}
if(await put(s,props.filter(Boolean),!1),!best?.here)for(let g of hiders)found.add(g);if(best?.here){for(let k of[-d,d,-d])p.dir=k,p.loop(p.pick("thinking")),await s.wait(700);for(let g of hiders)
found.add(g);await s.wait(900),s.burst(best.pet.x,best.pet.y-best.pet.high,NOTES2,20,70*u,2*u),s.sound("tada",{x:best.pet.x}),s.each(l,(x,g)=>x.act(g===best?"party":"tickle")),s.world.
count(best.pet,"hidden"),await s._(p.act("failed",{rate:1.2}))}else s.each(l,x=>x.act("party")),await s._(p.act("done"))}},goal:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.
pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),{x0,x1,y}=s.ground,mid=(x0+x1)/2,right=p.x<mid,d=right?1:-1,keeper=s.pickOne("keeper",l).pet,line4=(right?x1:x0)-d*(30*u+keeper.half),
team=all2.filter(q=>q!==keeper),most=Math.max(...team.map(q=>q.half)),queue=team.reduce((n,q)=>n+q.half*1.8,0),free2=x1-x0-60*u-keeper.half*2-most*2.2-26*u,spot2=line4-d*clamp(free2-
queue,90*u,240*u),k=Math.min(1,Math.max(.4,(free2-Math.abs(line4-spot2))/queue)),places2=new Map,at4=spot2-d*(most*2.2+26*u);for(let q of team)places2.set(q,at4-d*q.half*.9*k),at4-=
d*q.half*1.8*k;let net={...GOAL};right?net.px=GOAL.px.map((_,i)=>GOAL.px[i]):net.px=GOAL.px.map((_,i)=>GOAL.px[Math.floor(i/26)*26+25-i%26]);let goal=stand(s,net,(right?x1:x0)-d*15*
u,"pxm-back"),ready=tell(keeper,async x=>{await come(x,s,line4),x.dir=-d,x.loop(x.idle())});await put(s,[goal]),await s.all(team.map(q=>tell(q,async x=>{await come(x,s,clamp(places2.
get(x),...x.range())),x.dir=d,x.loop(x.idle())}))),await s._(ready);let ball=s.prop({w:N3,h:N3,px:BALL},spot2,y,"pxm-front");ball.up(),ball.el.style.transformOrigin="50% 50%";let watch2=ball.
where,kid=s.little({x:s.inside((line4+spot2)/2),watch:watch2});kid.rise();let bird=referee(s,watch2,team.slice(0,3)),cheat=cheater(team.slice(0,3),s);bird&&await bird.come((right?x1:
x0)-d*15*u,y-net.h*u);let goals=0,plugged=!1;for(let q of team.slice(0,3)){if(q!==p&&!l.find(g=>g.pet===q)?.here)continue;if(ball.at(spot2,y),q===cheat&&bird){let near3=line4-d*(keeper.
half+44*u);await tell(q,async x=>{await x.walk(spot2-d*x.half*.8);let a=x.x,to2=near3-d*x.half*.8,need=m2=>Math.abs(to2-a)/u/(m2.speed*x.pack.fps(m2.id)*2.4),{sneak,walk}=x.pack.moves,
m=sneak&&need(sneak)<3?sneak:walk,over5=!1;s.steps.add(()=>{if(x.x===a&&ball.near===void 0)return!0;let b=clamp(x.x+d*x.half*.8,...right?[spot2,near3]:[near3,spot2]);return ball.near=
b,ball.at(b,y,0,(b-spot2)/(6*u)),!over5&&kid.alive&&Math.abs(b-kid.x)<20*u&&(over5=!0,kid.hop(34)),!ball.stop}),await x.stride(to2,{...m,rate:Math.max(m.rate||1,need(m))}),x.loop(x.
pick("quiet"))}),ball.stop=!0;let red=await bird.foul(q,tell);if(s.carry(500,t=>ball.at(lerp(near3,spot2,t),y-20*u*hill(t),0,-8*t)),red){tell(q,async x=>{await x.walk(clamp(mid-d*9999,
...x.range())),x.dir=d,x.loop(sulks(x))}),await s.wait(700);continue}await tell(q,x=>x.walk(clamp(places2.get(x),...x.range())))}let plug=!plugged&&keeper.pack.plugs&&s.rare("plug"),
save=plug||s.luck("save")<.42,high2=rnd3(4,26)*u,into=(right?x1:x0)-d*12*u,hands=line4-d*keeper.half*.6;if(await tell(q,async x=>{await x.walk(clamp(spot2-d*(x.half+26*u),...x.range())),
x.dir=d,x.loop(x.idle()),await x.wait(400),await x.stride(spot2-d*x.half*.95,x.pack.moves.run||x.pack.moves.walk)}),plug){plugged=!0;let{id:id3,x:far,y:up,hits:hits2,out}=keeper.pack.
plugs,c=keeper.cell,f=n=>s._(until2(keeper,()=>keeper.player.id!==id3||keeper.player.f>=n,6e3)),mouth2=()=>[keeper.x-d*far*c,y-up*c+(ball.h||0)/2];tell(keeper,async x=>{x.dir=-d,await x.
play(id3),x.loop(x.idle())}),await s._(until2(keeper,()=>keeper.player.id===id3,3e3)),await f(hits2-10),tell(q,x=>x.act("kick",{rate:1.6})),await s.carry(330,t=>{let[a2,b2]=mouth2();
ball.at(lerp(spot2,a2,t),lerp(y,b2,t)-14*u*hill(t))}),s.world.sounds.effect("thump",{x:keeper.x,loud:.6}),s.burst(...mouth2(),["#ffffff","#ffd45e"],8,24*u,2*u);let stuck=!0;s.steps.
add(()=>stuck&&(ball.at(...mouth2()),!0)),await f(out),stuck=!1,s.world.sounds.effect("boing",{x:keeper.x,loud:.8});let[a,b]=mouth2();await s.carry(800,t=>ball.at(lerp(a,spot2,t),lerp(
b,y,t*t)-40*u*hill(t),0,-d*12*t)),tell(q,x=>x.act("failed",{rate:1.6})),s.world.count(keeper,"saves"),await s.wait(900),tell(q,async x=>{await x.walk(clamp(places2.get(x),...x.range())),
x.dir=d,x.loop(x.idle())});continue}tell(q,x=>x.act("kick",{rate:1.6})),tell(keeper,async x=>{await x.wait(120),save||Math.random()<.5?await x.jump(s.ground,x.x-d*4*u,{high:24*u}):
await x.act("scared",{rate:1.6}),x.dir=-d,x.loop(x.idle())});let to=save?hands:into;await s.carry(430,t=>ball.at(lerp(spot2,to,t),y-high2*t-16*u*hill(t))),save?(s.burst(hands,y-high2,
["#ffffff","#ffd45e"],8,24*u,2*u),s.sound("groan",{x:mid}),tell(q,x=>x.act("failed",{rate:1.6})),await s.carry(700,t=>ball.at(lerp(hands,spot2+d*40*u,t),y-high2*(1-t)-50*u*Math.abs(
Math.sin(t*7))*(1-t))),s.world.count(keeper,"saves")):(goals++,s.sound("crowd",{x:mid}),s.bit(mid,y-96*u,{text:"GOAL!",color:"#ffd45e",size:30,ms:1300,to:[[0,-10,1],[0,-22,0]]}),s.
burst(q.x,q.y-q.high,NOTES2,16,60*u,2*u),tell(q,x=>x.act("party",{rate:1.2})),await s.carry(420,t=>ball.at(into,y-high2*(1-t)*(1-t))),s.world.count(q,"goals")),await s.wait(900),tell(
q,async x=>{await x.walk(clamp(places2.get(x),...x.range())),x.dir=d,x.loop(x.idle())})}ball.down();let won=goals*2>=Math.min(3,team.length);kid.alive&&kid.hop(),await s.all(all2.map(
q=>tell(q,x=>x.act(q===keeper!==won?"party":"failed")))),await s.all([put(s,[goal],!1),bird?.leave()])}},copy:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.pet;await s.
gather(l);let mid=(s.ground.x0+s.ground.x1)/2,same3=async(state,o,stay)=>{let rest=l.map((g,i)=>g.do(async x=>{await x.wait(260+i*170),x.dir=p.dir,await x.act(has3(x,state)?state:"\
failed",o),!stay&&(x.dir=p.dir,x.loop(x.idle()))}));await s._(p.act(state,o)),stay||p.loop(p.idle()),await s.all(rest)};p.dir=p.x<mid?1:-1,await same3("hello",{rate:1.3}),p.dir=-p.
dir,p.loop(p.idle()),await s.wait(500),await same3("kick",{rate:1.2}),s.each(l,x=>(x.dir=-x.dir,x.loop(x.idle())),260),p.dir=-p.dir,p.loop(p.pick("thinking")),await s.wait(1700),await same3(
"tickle",{rate:1.2}),await same3(has3(p,"faint")?"faint":"failed",{rate:1.1},!0),has3(p,"revive")&&await s._(p.act("revive",{rate:1.4})),await s._(p.act("done")),await s.all(l.map(
g=>g.do(x=>x.act(has3(x,"revive")?"revive":"tap"))))}},band:{lead:p=>has3(p,"music"),several:!0,whole:!0,mood:2,play:async(s,l,{early=s.rare("early")}={})=>{let p=s.pet,u=s.u,tell=teller(
s,l),all2=everyone(s,l),singer=all2.find(q=>has3(q,"mic"))||all2.find(q=>sings(q.pack.sounds?.plays)),others2=mix3(all2).filter(q=>q!==singer),tuning=Promise.resolve(s.world.sounds.
jam?.(all2));s.risks.push(()=>tuning.then(m=>m?.stop())),await s.gather(l),s.star=singer;let{spots:spots2,dirs}=lineUp(all2,singer,s.ground,u),wait=q=>{q.dir=dirs.get(q),q.loop(q.pick(
has3(q,"ready")?"ready":"quiet"))},ready=s.all(all2.map(q=>tell(q,async x=>(await come(x,s,clamp(spots2.get(x),...x.range()),"walk"),wait(x)))));s.shade(.45);let music=await s._(tuning);
await ready,singer&&has3(singer,"mic")?await tell(singer,async x=>(await x.act("mic"),wait(x))):await s.wait(900);let BAR2=8*1e3/4,playing=new Map,t0=now()+50,at4=q=>q.player.id===
playing.get(q),bar=async(n,q)=>{await s.wait(Math.max(0,t0+n*BAR2-90-now())),music?.join(q),await s.wait(Math.max(0,t0+n*BAR2-now()));let id3=q.pick(has3(q,"music")?"music":"party");
return playing.set(q,id3),tell(q,x=>x.loop(id3))};music?.again(),s.every(380,()=>{for(let q of playing.keys())at4(q)&&Math.random()<.7&&note2(s,q)}),s.every(120,()=>{for(let q of playing.
keys())at4(q)?music?.join(q):music?.rest(q)});for(let i=0;i<others2.length;i++)await bar(i,others2[i]),early&&singer&&has3(singer,"early")&&i===Math.min(1,others2.length-1)&&tell(singer,
async x=>(await x.act("early"),wait(x)));let sung2=Math.ceil((others2.length+(early?1:0))/4)*4;early&&sung2<8&&(sung2=8),singer&&await bar(sung2,singer),s.every(520,()=>s.burst(one(
all2).x+rnd3(-30,30)*u,s.ground.y-rnd3(60,110)*u,NOTES2,10,40*u,2*u)),await s.wait(t0+(sung2+4)*BAR2-now()),playing.clear();for(let q of others2)tell(q,wait);let drop2=singer&&tell(
singer,x=>x.act(has3(x,"micdrop")?"micdrop":"done"),7e3);music?.stop(),await s.wait(singer?3e3:400),s.sound("tada"),s.shade(0);for(let q of all2)s.world.count(q,"band");await s.all(
all2.map(q=>q===singer?drop2:tell(q,x=>x.act("done"),7e3)))}},listen:{lead:p=>has3(p,"nod"),with:q=>has3(q,"nod"),several:!0,mood:1,play:async(s,l)=>{let w=s.world,all2=everyone(s,
l),tell=teller(s,l),real=!!w.hears,width=all2.reduce((n,q)=>n+q.half*3,0),floor=w.together.stage(s.pet,width),{spots:spots2,dirs,gear}=places(all2,floor,s.u,others(w,all2,floor.key));
await s.all(all2.map(q=>tell(q,async x=>{let to=clamp(spots2.get(x),...x.range(floor));x.key!==floor.key?await x.jump(floor,to):Math.abs(to-x.x)>3&&await x.walk(to),x.dir=dirs.get(
x),nod(x)})));let quiet=0,on2=()=>(!real||w.hears?quiet=0:quiet||=now(),!quiet||now()-quiet<800),start=Math.ceil((now()+300)/BAR)*BAR,step3=gear.size>5?BAR/2:BAR,end=start+(gear.size+
1)*step3+(real?rnd3(8,14)*1e3:5*BAR);await s.wait(start-now());let music=!real&&s.asked&&s.music("groove",{loop:!0});for(s.every(BAR/2,()=>{for(let q of all2)!has3(q,"listen")&&!q.
gone&&q.player.id===q.pick("nod")&&note2(s,q)}),await s.all(mix3([...gear]).map((q,i)=>tell(q,async x=>(await listen2(x,start+(i+1)*step3,end,on2),nod(x)),end-start+9e3)));on2()&&now()<
end;)await s.wait(200);music?.stop?.(),await s.wait(BAR/4)}},carol:{lead:()=>!0,several:!0,whole:!0,mood:2,play:async(s,l)=>{let all2=everyone(s,l),tell=teller(s,l),u=s.u,singing=new Map;
await s.gather(l);let mid=(Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2;s.shade(.45),s.every(110,()=>{let{x,y:top}=s.above(),y=Math.max(s.ground.y,s.world.screen(
x,s.ground.y-1).y1)-top;s.bit(x,top,{color:one(["#ffffff","#dbe8f4","#f3f6ff"]),size:one([1,2,2,3])*u,ms:rnd3(4200,6800),to:[[rnd3(-20,20)*u,y*.5,.9],[rnd3(-30,30)*u,y,.7]]})});for(let q of all2)
tell(q,x=>{Math.abs(mid-x.x)>4&&face3(x,mid),x.loop(x.pick("quiet"))});await s.wait(1100);let song=carolFor(all2.map(q=>q.pack.id),heights(all2)),music=Promise.resolve(s.world.sounds.
sing?.(all2));s.risks.push(()=>music.then(m=>m?.stop())),await s._(music);let t0=now(),line4=-1;for(s.every(230,()=>{for(let[q,on2]of singing)on2&&Math.random()<.28&&note2(s,q)});now()-
t0<song.length*1e3;){let t=(now()-t0)/1e3,i=song.words.findLastIndex(w=>w[0]<=t);i>line4&&(line4=i,s.say(song.words[i][1],1e3*((song.words[i+1]?.[0]??song.length)-song.words[i][0])-
150));for(let q of all2){let on2=(song.parts[q.pack.id]||[]).some(([at4,d])=>t>=at4&&t<at4+d);singing.get(q)!==on2&&(singing.set(q,on2),tell(q,x=>x.loop(x.pick(on2?has3(x,"sing")?"\
sing":"music":"quiet"))))}await s.wait(50)}singing.clear(),await s.wait(500),s.shade(0);for(let q of all2)s.burst(q.x,q.y-q.high,NOTES2,14,50*u,2*u),s.world.count(q,"carol");await s.
all(all2.map(q=>tell(q,x=>x.act("party",{rate:1.3}),7e3)))}},story:{lead:p=>!!p.pack.pranks?.story&&!!p.pack.anims.campfire,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,{x1,
y}=s.ground;await s.walk(Math.min(p.x,x1-p.half-56*u),"run"),await s.gather(l,52*u,-22*u),p.dir=1;let watch2=g=>g.do(x2=>(face3(x2,p.x),x2.loop(x2.pick("quiet"))));l.forEach(watch2),
s.shade(.62);let dim2=s.glow(p.x+8*u,y);await s.play("marshmallow",{rate:1.8}),p.loop(p.pick(has3(p,"tale")?"tale":"asleep"));let shape=outline(p.pack,p.pick("party"),8,p.pack.dress(
p.wears,p.colour)),left2=(p.x-p.view.x0)/u,max=Math.max(1.2,Math.min(3,(y-p.view.y0-10)/(shape.h*u))),lean2=clamp(shape.foot*max-left2,0,24),size2=room(shape,max,lean2+SWAY),wall2={
...size2,px:cast(shape,size2,{size:1})},dark2=s.prop(wall2,p.x,y,"pxm-back"),big=1,open2=0,x=p.x,drawn4=0,st=dark2.el.style;s.tick(t=>{if(dark2.at(x,y),t-drawn4<66)return!0;drawn4=
t;let k=(big-1)/Math.max(.1,max-1);return paint(dark2.el,size2.w,size2.h,cast(shape,size2,{size:big,lean:k*(lean2+SWAY*Math.sin(t/620)),open:open2})),!0}),st.opacity=0,st.transition=
"opacity .8s",dark2.el.offsetWidth,st.opacity=.88;for(let[k,g]of[[.35,null],[.7,s.pickOne("scared",l)],[1,s.pickOne("scared",l)]]){let from2=big,to=1+(max-1)*k;g?.do(async x2=>{await x2.
act("scared",{rate:1.2}),x2.loop(x2.pick("quiet"))}),await s.carry(1500,t=>big=lerp(from2,to,ease(t))),await s.wait(500)}s.sound("sting",{x:p.x,loud:.9}),await s.carry(260,t=>open2=
lerp(.4,1,t)),s.each(l,x2=>x2.loop(x2.pick("scared")),260),await s.wait(1100),s.says({x:p.x+lean2/2*u,y:y-33*max*u},"BOO!",1300);let brave2=l.find(g=>has3(g.pet,"unmoved"))||l.reduce(
(m,g)=>size2(g.pet)>size2(m.pet)?g:m),rest=l.filter(g=>g!==brave2);brave2.do(x2=>(face3(x2,p.x),x2.loop(x2.pick(has3(x2,"unmoved")?"unmoved":"scared"))));let pile2=rest.map((g,i)=>g.
do(async x2=>{await x2.fall(0,-rnd3(420,560));let q=brave2.pet,top=q.y-back(q);!i&&!tough(x2)?(await hop(x2,q.x,top,40*u,480),x2.loop(x2.pick("scared")),await x2.wait(2600),await x2.
fall(-(q.dir||1)*130,-220),await x2.walk(x2.room())):(await x2.jump(s.ground,clamp(q.x+(i%2?1:-1)*(q.half+x2.half)*.62,...x2.range()),{high:50*u}),face3(x2,p.x),x2.loop(x2.pick("sc\
ared")),await x2.wait(2e3),await x2.walk(x2.room()))},14e3));await s.wait(1600);let from=big,there=s.inside(p.x-(p.half+14*u));s.shade(.25),dim2(),await s.carry(700,t=>{let k=ease(
t);big=lerp(from,.4,k),x=lerp(p.x,there,k),open2=Math.max(0,1-3*t)});let kid=s.little({x:there,watch:()=>p.x});kid.rise().then(()=>kid.alive&&kid.set("happy")),dark2.away(400),await s.
_(p.act("tickle")),s.shade(0),await s.all(pile2);for(let x2 of everyone(s,l))s.world.count(x2,"story");await s.all(l.map(g=>g.do(x2=>x2.act("tickle",{rate:1.3}))))}},photo:{lead:anybody,
several:!0,whole:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),[a,b]=p.range(),d=p.x-a<b-p.x?-1:1;await s.gather(l,0,d*30*u);let own3=p.x,x=clamp(
d<0?Math.min(...all2.map(q=>q.x-q.half))-34*u:Math.max(...all2.map(q=>q.x+q.half))+34*u,s.ground.x0+10*u,s.ground.x1-10*u),cam={...CAMERA};d<0&&(cam.px=CAMERA.px.map((_,i)=>CAMERA.
px[Math.floor(i/15)*15+14-i%15]));let box=stand(s,cam,x,`${STANDS} pxm-snap`);await put(s,[box]),await s.walk(clamp(x-d*(p.half+8*u),a,b),"run"),p.dir=d,await s._(p.act("take",{rate:1.3,
item:p.pack.hands&&lend2(p.pack,"nothing")})),s.each(l,z=>(z.dir=d,z.loop(z.pick("party")))),s.every(500,()=>s.bit(x,box.y-23*u,{color:"#ff5f6d",size:3*u,ms:240,to:[[0,0,1]]})),await s.
walk(own3,"run"),p.dir=d,p.loop(p.pick("party"));let away2=l.length>1&&s.luck("away")<.6?s.pickOne("who looks away",l):null;away2?.do(z=>(z.dir=-d,z.loop(z.pick("moment")))),await s.
wait(1500),flash(s,x-d*2*u,box.y-16*u);let shot=picture4(s,all2);shot.el.style.opacity=0,await s.wait(110),await s.wait(500);for(let q of all2)tell(q,z=>z.loop(z.idle()));let W5=shot.
w*shot.k,H5=shot.h*shot.k,v=s.screen,mid=(Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2,cx=clamp(mid,v.x0+W5/2+8,Math.max(v.x0+W5/2+8,v.x1-W5/2-8)),cy=Math.max(v.y0+
H5/2+W5*.026+16,s.ground.y-Math.max(...all2.map(q=>q.high))-H5/2-26*u),at4=(px,py,z,turn2)=>{shot.el.style.transform=`translate(${crisp(px-W5/2)}px,${crisp(py-H5/2)}px) rotate(${turn2}\
deg) scale(${z})`};at4(x,box.y-18*u,.08,-14),shot.el.style.opacity=1,await s.carry(760,t=>at4(lerp(x,cx,ease(t)),lerp(box.y-18*u,cy,ease(t)),.08+.92*ease(t),-14+11*t)),s.burst(cx,cy,
NOTES2,18,W5*.5,2*u),await s.wait(3400);let laugh=s.all(all2.map(q=>tell(q,z=>z.act(z===away2?.pet?"failed":"tickle"),7e3)));await s.wait(1500),await s.carry(520,t=>{at4(cx,cy-20*u*
ease(t),1-.2*t,-3),shot.el.style.opacity=1-t}),await laugh,await put(s,[box],!1);for(let q of all2)s.world.count(q,"photo")}},yawn:{lead:p=>!!p.pack.anims.yawn,several:!0,mood:1,play:async(s,l)=>{
let p=s.pet,line4=[...l].sort((a,b)=>Math.abs(a.pet.x-p.x)-Math.abs(b.pet.x-p.x)),yawn=x=>x.play(x.pack.anims.yawn?"yawn":x.pick("moment"),{rate:1.1}),dawn=!1;line4.forEach((g,i)=>g.
do(async x=>{x.loop(x.idle()),await x.wait(1500+i*1300),await yawn(x),x.loop(x.pick("asleep")),await until2(x,()=>dawn,4e4),await x.wait(i*250),await x.act("waking",{rate:1.2})},1)),
await s._(yawn(p)),p.loop(p.idle()),await s.wait(1500+line4.length*1300+900);let kids=[...s.world.littles].filter(k=>k.pet===p||l.some(g=>g.pet===k.pet)).slice(0,4);for(let i=0;i<4;i++)
kids[i]&&s.sound("yawn",{by:kids[i].pet,x:kids[i].x,loud:.35,pitch:1.9+i*.12}),await s.wait(325);for(let g of[line4[0],line4.at(-1)])face3(p,g.pet.x),p.loop(p.pick("thinking")),await s.
wait(1e3);await s._(yawn(p)),p.loop(p.pick("asleep")),await s.wait(6e3),dawn=!0,await s._(p.act("waking",{rate:1.2})),await s.wait(line4.length*250+600)}},share:{lead:anybody,mood:4,
play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let sour=s.world.together.mood(p,q)<-2,d=q.x>p.x?1:-1,all2=p.pack.foods.filter(f=>onShow("foods",f,p.own)),foods=all2.
filter(f=>!WHOLE.includes(f.id)),food=one(foods.length?foods:all2),thing=p.pack.thing(food.id);g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),sour?(x.dir=d,await x.act(has3(
x,"snubbed")?"snubbed":"failed"),x.dir=d):face3(x,p.x),x.loop(x.idle())}),await s.walk(p.nearer<0?p.range()[0]:p.range()[1],"run"),await s.duck(),await s.wait(500);let it=held(s,thing,
p,.42);await s.rise();let side=p.x<q.x?-1:1,w=Math.ceil(thing.w/2),off2=(w/2+3)*u,mid=clamp(q.x+side*(q.apart("gift")+off2),s.ground.x0,s.ground.x1);await s.walk(clamp(mid+side*(p.
apart("gift")+off2),...p.range())),face3(p,q.x),p.loop(p.idle()),await toss(s,it,[p.x+p.dir*p.reach*.75,p.y-p.high*.3],[mid,s.ground.y],360,12),await s._(g.do(async x=>{face3(x,p.x),
await x.act(sour?"thinking":"tap",{rate:1.3}),x.loop(x.idle())})),it.el.remove();let halves=[0,1].map(k=>{let picture6=pic(w,thing.h,(x,y)=>thing.px[y*thing.w+x+k*(thing.w-w)]);return{
pet:k===(side>0?1:0)?p:q,picture:picture6,x:mid+(k?off2:-off2),prop:s.prop(picture6,mid+(k?1:-1)*(w/2)*u,s.ground.y,"pxm-front")}});await s.carry(300,t=>halves.forEach((h,k)=>h.prop.
at(mid+(k?1:-1)*(w/2+3*t)*u,s.ground.y-8*u*hill(t))));let crumbs=(x,y)=>{for(let i=0;i<6;i++)s.bit(x,y,{color:one(thing.px.filter(Boolean)),size:2*u,delay:i*40,ms:420,to:[[rnd3(-6,
6)*u,14*u,0]]})},bite=async(x,h)=>{if(await x.wait(250),x.pack.hands&&x.pack.states.take){let{px}=h.picture,some4=n=>pic(w,thing.h,(i,j)=>j<thing.h*n/3+(n&&i%4<2?1:0)?null:px[j*w+(x.
mirrored?w-1-i:i)]),left2=[0,1,2].map(n=>lend2(x.pack,`half ${n}`,some4(n))),none=lend2(x.pack,"nothing"),hold2=item=>x.loop(x.pack.moves.carry.id,{item,rate:.01,had:!0,steady:!0}),
to=h.x-x.dir*x.apart("gift");Math.abs(to-x.x)>2&&await x.stride(clamp(to,...x.range()),x.pack.moves.walk);let{el:el2}=h.prop;if(x.wait(60).then(()=>el2.style.visibility="hidden"),await x.
act("take",{item:left2[0],rate:1.2}),hold2(left2[0]),await x.wait(420),x.pack.hands.up){let[ax,ay]=bottomOf(x,left2[0]),[bx,by]=mouth(x),low=thing.h/2*u;el2.style.visibility="",hold2(
none),await x.over(420,t=>h.prop.at(lerp(ax,bx,t),lerp(ay,by+low,t)-16*u*hill(t),0,0,1-.5*t*t)),h.prop.away(0),s.sound("crack",{x:x.x,loud:.4}),crumbs(bx,by),await x.wait(500)}else
for(let item of[left2[1],left2[2],none])s.sound("crack",{x:x.x,loud:.4}),crumbs(...holds(x)),hold2(item),await x.wait(420);await x.act("tap",{rate:1.1});return}let[hx,hy]=[mid+(h.prop===
halves[1].prop?1:-1)*(w/2+3)*u,s.ground.y];await x.over(200,t=>h.prop.at(lerp(hx,x.x+x.dir*x.half*.8,ease(t)),lerp(hy,x.y-x.high*.35,ease(t)))),h.prop.away(0),crumbs(x.x+x.dir*x.half*
.8,x.y-x.high*.4),await x.act("tap",{rate:1.1})};await s.all(halves.map(h=>h.pet===p?s._(bite(p,h)):g.do(x=>bite(x,h))));for(let x of[p,q])s.world.count(x,"shared")}},sit:{lead:anybody,
mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let side=p.x<q.x?-1:1;q.key!==p.key&&await s.jump(q.ground),g.do(x=>(face3(x,p.x),x.loop(x.idle()))),await s.walk(
clamp(q.x+side*(q.half+p.half)*.86,...p.range())),face3(p,q.x),await s._(p.act("meet")),await s._(g.do(x=>x.act("tap")));let d=p.x<(s.ground.x0+s.ground.x1)/2?1:-1;g.do(x=>(x.dir=d,
x.loop(x.pick("quiet")))),p.dir=d,p.loop(p.pick("quiet")),s.every(1500,()=>s.bit((p.x+q.x)/2+rnd3(-8,8)*s.u,p.y-Math.max(p.high,q.high)-2*s.u,{text:"♥",color:"#ff7f9f",size:10+4*
s.u,ms:1500,to:[[rnd3(-6,6)*s.u,-14*s.u,1],[rnd3(-10,10)*s.u,-30*s.u,0]]})),await s.wait(rnd3(7e3,11e3))}},huff:{lead:anybody,mood:0,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);
if(!g)return;let side=p.x<q.x?-1:1,music;s.world.together.tie(p.id,q.id)==="rivals"&&(s.mute([p,q]),music=s.music("showdown",{loop:!0})),q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,
x.x))),g.do(x=>x.loop(x.idle())),await s.walk(clamp(q.x+side*(q.half+p.half)*1.25,...p.range())),face3(p,q.x),p.loop(p.pick("scared")),g.do(x=>(face3(x,p.x),x.loop(x.pick("scared")))),
await s.wait(900),p.dir=side,p.loop(p.idle()),g.do(x=>(x.dir=-side,x.loop(x.idle()))),await s.wait(1100);let sulk3=x=>x.act(has3(x,"snubbed")?"snubbed":"waiting",{rate:1.2});await s.
all([s._(sulk3(p)),g.do(sulk3)]),music?.stop(),g.do(x=>x.walk(x.x-side*rnd3(50,110)*s.u)),await s.walk(p.x+side*rnd3(60,130)*s.u)}}};function picture4(s,all2){let u=s.u,edge3=4,x0=Math.
min(...all2.map(p=>p.x-p.half))-10*u,x1=Math.max(...all2.map(p=>p.x+p.half))+10*u,y1=s.ground.y,v=s.screen,w=Math.round((x1-x0)/u),tall=Math.round(Math.max(...all2.map(p=>p.high))/
u)+16,W5=w+edge3*2,H5=tall+8+edge3+12,c=document.createElement("canvas"),k=Math.max(1,Math.min(u*.8,(v.x1-v.x0)*.6/W5,(y1-v.y0)*.55/H5));c.className="pxm-extra pxm-front",c.width=W5,
c.height=H5;let g=c.getContext("2d");g.imageSmoothingEnabled=!1;let fill=(col,...r)=>{g.fillStyle=col,g.fillRect(...r)};fill("#fffdf4",0,0,W5,H5),["#5b6fb8","#8a86cf","#c99bc4","#f\
2b8a0"].forEach((col,i)=>fill(col,edge3,edge3+Math.floor(tall*i/4),w,Math.ceil(tall/4))),fill("#4f7a55",edge3,edge3+tall,w,8),g.save(),g.beginPath(),g.rect(edge3,edge3,w,tall+8),g.
clip();for(let p of all2){let flip=p.mirrored,P=p.pack,fx2=edge3+Math.round((p.x-x0)/u),fy=edge3+tall+3;g.save(),g.translate(fx2,fy),g.scale(flip?-1:1,1),g.drawImage(p.canvas,-P.feet.
x,-P.feet.y,P.W,P.H),g.restore()}return g.restore(),s.world.layer.append(c),s.parts.add(c),Object.assign(c.style,{width:W5*k+"px",filter:"drop-shadow(0 4px 10px #0008)",zIndex:6}),
{el:c,w:W5,h:H5,k}}var W2=248,H3=118,FLOOR=106,MIDDLE=124,LEFT=48,TOP=FLOOR-82,INK9="#1a1424",WHITE="#ffffff",SKIN=["#5a3f9e","#8563d6","#b79cf5"],BELLY=["#d9a0b8","#ffd0dc","#fff0f3"],FIN=["#1f8f96",
"#38c4c0","#8cebdf"],FAR=["#176a72","#1f8f96","#38c4c0"],NOSE=["#2a1f45","#3d2f63","#7f6cb5"],HORN=["#bf9a6b","#f0dcae","#fffbe8"],TONGUE=["#c9446a","#ff7f9c","#ffb3c1"],TOOTH=["#c\
9c6da",WHITE,WHITE],MOUTH2=["#5e1a30","#7e2439","#7e2439"],EYE2=["#cfd0e6",WHITE,WHITE],POLE=["#cbbfa8","#f7efe0",WHITE],STEEL=["#8d96b5","#cfd6e8",WHITE],GOLD=["#a8661a","#f2b632",
"#ffe48a"],RED="#d62f3f",smooth=(p,closed,n)=>{let out=[],L2=p.length,at4=i=>closed?p[(i+L2)%L2]:p[clamp(i,0,L2-1)];for(let i=0;i<(closed?L2:L2-1);i++){let[a,b,c,d]=[at4(i-1),at4(i),
at4(i+1),at4(i+2)];for(let s=0;s<n;s++){let t=s/n;out.push(b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)))}}return closed||out.
push(p[L2-1]),out},Sheet=class{constructor(w,h){this.w=w,this.h=h,this.px=Array(w*h).fill(null),this.to=p=>p}shape(){return{on:new Uint8Array(this.w*this.h),x0:this.w,y0:this.h,x1:-1,
y1:-1}}mark(m,x,y){x<0||y<0||x>=this.w||y>=this.h||(m.on[y*this.w+x]=1,x<m.x0&&(m.x0=x),x>m.x1&&(m.x1=x),y<m.y0&&(m.y0=y),y>m.y1&&(m.y1=y))}poly(points,m=this.shape()){let p=points.
map(this.to),ys=p.map(q=>q[1]);for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<Math.min(this.h,Math.max(...ys)+1);y++){let c=y+.5,cuts=[];for(let i=0,j=p.length-1;i<p.length;j=
i++){let[a,b]=p[i],[e,g]=p[j];b>c!=g>c&&cuts.push(a+(c-b)/(g-b)*(e-a))}cuts.sort((a,b)=>a-b);for(let i=0;i+1<cuts.length;i+=2)for(let x=Math.ceil(cuts[i]-.5);x<cuts[i+1]-.5;x++)this.
mark(m,x,y)}return m}blob(p,m){return this.poly(smooth(p,!0,10),m)}oval(x,y,a,b=a,turn2=0,m){let c=Math.cos(turn2),s=Math.sin(turn2);return this.poly(Array.from({length:32},(_,i)=>{
let q=i/16*Math.PI,u=a*Math.cos(q),v=b*Math.sin(q);return[x+u*c-v*s,y+u*s+v*c]}),m)}tube(p,m=this.shape()){for(let q of smooth(p,!1,12)){let[x,y]=this.to(q),r=q[2];for(let v=Math.floor(
y-r);v<=y+r;v++)for(let u=Math.floor(x-r);u<=x+r;u++)(u+.5-x)**2+(v+.5-y)**2<=r*r&&this.mark(m,u,v)}return m}part(m,[low,mid,high2],{deep=1,flat=!1}={}){let{w,h,px}=this,at4=(x,y)=>x>=
0&&y>=0&&x<w&&y<h&&m.on[y*w+x];for(let y=Math.max(0,m.y0-1);y<=Math.min(h-1,m.y1+1);y++)for(let x=Math.max(0,m.x0-1);x<=Math.min(w-1,m.x1+1);x++){let i=y*w+x;if(!m.on[i]){(at4(x+1,
y)||at4(x-1,y)||at4(x,y+1)||at4(x,y-1))&&(px[i]=INK9);continue}let shade=!1;for(let k=1;k<=deep;k++)shade||=!at4(x+k,y+k)||!at4(x,y+k);px[i]=flat?mid:shade?low:!at4(x-1,y-1)&&(!at4(
x,y-1)||!at4(x-1,y))?high2:mid}return m}dot(x,y,c){x=Math.round(x),y=Math.round(y),x>=0&&y>=0&&x<this.w&&y<this.h&&(this.px[y*this.w+x]=c)}box(x,y,w,h,c){let[a,b]=this.to([x,y]);for(let j=0;j<
h;j++)for(let i=0;i<w;i++)this.dot(Math.round(a)+i,Math.round(b)+j,c)}line(p,c,only2){for(let k=0;k+1<p.length;k++){let[a,b]=this.to(p[k]),[e,g]=this.to(p[k+1]),n=Math.max(1,Math.ceil(
Math.max(Math.abs(a-e),Math.abs(b-g))));for(let i=0;i<=n;i++){let x=Math.round(a+(e-a)*i/n),y=Math.round(b+(g-b)*i/n);(!only2||only2.includes(this.px[y*this.w+x]))&&this.dot(x,y,c)}}}curve(p,c,only2){
this.line(smooth(p,!1,8),c,only2)}swap(m,from,to){for(let y=m.y0;y<=m.y1;y++)for(let x=m.x0;x<=m.x1;x++){let i=y*this.w+x;m.on[i]&&from.includes(this.px[i])&&(this.px[i]=to)}}join(x,y,r){
this.swap(this.oval(x,y,r),[INK9],SKIN[1])}foot(x,y,w,h,heel=0){let c=Math.cos(heel),z=Math.sin(heel),at4=([a,b])=>[x+2+(a-x-2)*c-(b-y+3)*-z,y-3-(a-x-2)*z+(b-y+3)*c];this.part(this.
blob([[x-w,y],[x-w+.5,y-h*.7],[x-w*.2,y-h],[x+w*.7,y-h*.8],[x+w,y]].map(at4)),SKIN);for(let i=0;i<3;i++)this.box(...at4([x-w+1+i*Math.round(w*.62),y-2]),1,2,WHITE)}spike(x,y,a,w,h){
let c=Math.cos(a),s=Math.sin(a);this.part(this.poly([[-1,w/2],[h,0],[-1,-w/2]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c])),FIN)}},mix4=(a,b,t)=>a.map((p,i)=>p.map((v,k)=>v+(b[i][k]-v)*t)),
FOLDED=[[76,51],[83,43],[91,36],[111,41],[111,51],[103,59],[88,61]],RAISED=[[76,51],[82,38],[92,25],[115,13],[120,28],[112,43],[89,58]],LOWERED=[[76,51],[87,48],[98,50],[120,62],[112,
69],[102,70],[90,60]],wing=(s,q,c,arm)=>{let[root,elbow,wrist,...rest]=q,end=rest.pop(),out=[root,elbow,wrist];rest.forEach((t,i)=>{let n=rest[i+1]||end,m=[0,1].map(k=>(t[k]+n[k])/
2*.7+wrist[k]*.3);for(let j=0;j<7;j++){let v=j/7;out.push([0,1].map(k=>(1-v)**2*t[k]+2*v*(1-v)*m[k]+v*v*n[k]))}}),s.part(s.poly([...out,end]),c);for(let t of rest.slice(1))s.line([
wrist,[0,1].map(k=>t[k]+(wrist[k]-t[k])*.08)],c[0],c);s.part(s.tube([[...root,arm?3.4:2],[...elbow,arm?2.5:2],[...wrist,arm?1.9:1.6]]),arm||c),arm&&s.part(s.tube([[...wrist,1.2],[(wrist[0]+
rest[0][0])/2,(wrist[1]+rest[0][1])/2-.3,1],[rest[0][0]-2,rest[0][1],.7]]),arm)},lanceOn=(s,x,y,a=0)=>{let c=Math.cos(a),z=Math.sin(a),at4=(i,side=0)=>[x-(i-4)*c-side*z,y-(i-4)*z+side*
c];s.part(s.poly([at4(0,-1.5),at4(20,-1.5),at4(20,1.5),at4(0,1.5)]),POLE);for(let i=0;i<20;i+=8)s.swap(s.poly([at4(i,-1.5),at4(i+4,-1.5),at4(i+4,1.5),at4(i,1.5)]),POLE,RED);s.part(
s.poly([at4(20,2.9),at4(26.5),at4(20,-2.9)]),STEEL),s.part(s.oval(...at4(7),2.6),GOLD)},BARK=["#5a3a22","#8a5a34","#b98350"],LEAF=["#2f7a3c","#55b04a","#a6e07a"],LOG=104,HELD=[10,38],
logOn=(s,x,y)=>{let h=LOG/2-3;s.part(s.tube([[x+18,y-3,2.6],[x+22,y-11,2],[x+28,y-15,1.4]]),BARK),s.part(s.blob([[x+26,y-15],[x+28,y-22],[x+35,y-23],[x+33,y-16]]),LEAF),s.part(s.blob(
[[x+28,y-13],[x+35,y-15],[x+40,y-10],[x+33,y-9]]),LEAF),s.part(s.poly([[x-h,y-6],[x+h-2,y-5],[x+h,y],[x+h-2,y+5],[x-h,y+6]]),BARK,{deep:2});for(let[i,j,n]of[[-38,-2,11],[-20,2,14],
[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])s.line([[x+i,y+j],[x+i+n,y+j]],BARK[0],BARK);s.part(s.oval(x-h,y,3.6,6.2),["#c99a5c","#ecc88e","#fff0cc"]),s.part(s.oval(x-h,y,1.4,2.6),["#\
a8743c","#c99a5c","#c99a5c"])},timber=null,log=()=>{if(!timber){let s=new Sheet(LOG,34);logOn(s,LOG/2,26),timber={w:s.w,h:s.h,px:s.px}}return timber},LANCE=34,lances=new Map,lance=a=>{
let k=Math.round(a*12);if(!lances.has(k)){let s=new Sheet(LANCE*2,LANCE*2);lanceOn(s,LANCE-9*Math.cos(k/12),LANCE-9*Math.sin(k/12),k/12),lances.set(k,{w:s.w,h:s.h,px:s.px})}return lances.
get(k)},GAITS={walk:{on:.64,reach:12,high:5,first:{hind:[0,.5],front:[.25,.75]}},trot:{on:.46,reach:12,high:7,first:{hind:[0,.5],front:[.5,0]}},gallop:{on:.29,reach:13,high:9,first:{
hind:[0,.1],front:[.44,.56]}}},roundOf=gait=>2*GAITS[gait].reach/GAITS[gait].on,part=x=>clamp(x,0,1),frac=x=>x-Math.floor(x),wave=(x,at4)=>Math.cos((x-at4)*2*Math.PI),footOf=({gait,
step:step3=0,amp=1},front,far)=>{if(!gait)return[0,0,0];let{on:on2,reach:reach3,high:high2,first}=GAITS[gait],p=frac(step3-first[front?"front":"hind"][far?1:0]),mid=gait==="gallop"?
front?-4:-3:0;if(p<on2)return[amp*(mid-reach3+2*reach3*p/on2),0,p>on2*.8?.35*amp:0];let q=(p-on2)/(1-on2);return[amp*(mid+reach3-2*reach3*ease(q)+(gait==="gallop"?7*hill(part(q*2)):
2*hill(part(q*2)))),amp*high2*hill(q**.8),amp*(q<.7?.9*hill(part(q/.7))+.35*(1-q):-.25*hill((q-.7)/.3))]},bodyOf=({gait,step:step3=0,amp=1})=>gait==="gallop"?{chest:amp*(1.5+4.5*wave(
step3,.34)),hip:amp*(1.5+4.5*wave(step3,.86)),long:amp*5*wave(step3,.4),arch:amp*3.5*Math.max(0,wave(step3,.93)),head:amp*2.4*wave(step3,.4)}:gait==="trot"?{chest:amp*(1+1.4*wave(step3*
2,.96)),hip:amp*(1+1.4*wave(step3*2,.96)),long:0,arch:0,head:amp*(1+wave(step3*2,.9))}:gait?{chest:.8*amp*wave(step3*2,.1),hip:.8*amp*wave(step3*2,.6),long:0,arch:0,head:1.2*amp*wave(
step3*2,.25)}:{chest:0,hip:0,long:0,arch:0,head:0},neckOf=P=>{let{sit=1,bow=0,low=0,brake=0,hx=0,hy=0,lift=0}=P,t=1-sit,go=bodyOf(P);return[62-14*t-4*bow+5*brake+hx-go.long*.5,36-2*
t+20*bow+5*low+2*brake+hy-lift-go.head]},LEGS=[[!0,1],[!1,-1],[!0,-1],[!1,1]];function round3(P){let{yaw,face:face10=yaw,feet=[],wag=0,nod:nod2=0,eyes="look",hold:hold2,tongue="",out=1,
ly=0}=P,s=new Sheet(W2,H3),AXIS=MIDDLE-LEFT,[nx,ny]=neckOf({...P,sit:0}),list3=[],at4=([x,y,z],a=yaw)=>{let near3=z*Math.cos(a)-(x-AXIS)*Math.sin(a);return[AXIS+(x-AXIS)*Math.cos(a)+
z*Math.sin(a),y+near3*.07*Math.sin(a),near3]},[hx,hy,hz]=at4([nx,ny,0]),of=([x,y,z])=>{let u=(x-62)*Math.cos(nod2)-(y-36)*Math.sin(nod2),v=(x-62)*Math.sin(nod2)+(y-36)*Math.cos(nod2);
return[hx+u*Math.cos(face10)+z*Math.sin(face10),hy+v,hz+z*Math.cos(face10)-u*Math.sin(face10)]},flat=l=>l.map(([x,y])=>[x,y]),tube2=l=>l.map(([p,r])=>[p[0],p[1],r]),add=(near3,paint2)=>list3.
push([near3,paint2]);s.to=([x,y])=>[x+LEFT,y+TOP];let chest=[69,57,0],hip=[100,57,0],tail=[[103,57,0,6.4],[116,54,2*wag,5],[128,49,8*wag,3.9],[137,42,13*wag,2.9]].map(([x,y,z,r])=>[
at4([x,y,z]),r]);add(tail[2][0][2],()=>{let along4=smooth(tube2(tail),!1,10),[e,q]=[tail[3][0],tail[2][0]],wide3=Math.max(.55,Math.abs(Math.cos(yaw))),lean2=Math.max(-.7,Math.min(.7,
(e[0]-q[0])*.08));for(let k of[8,14,20,26])s.spike(along4[k][0],along4[k][1]-along4[k][2],-Math.PI/2+lean2,5*wide3,6);s.part(s.poly([[-2,3],[-6,1],[-4,-5],[0,-12],[5,-5],[6,1],[2,3]].
map(([u,v])=>[e[0]+u*wide3-v*lean2,e[1]-1+v+u*lean2])),FIN),s.part(s.tube(tube2(tail)),SKIN,{deep:2})}),LEGS.forEach(([front,side],i)=>{let[a,up]=feet[i]||[yaw,0],top=at4([front?65:
99,58,side*8]),foot=at4([front?65:99,79,side*8.5],a),bend=at4([front?60:105,0,side*9]),ankle=[foot[0],foot[1]-6*up],knee=[(top[0]+ankle[0])/2+(bend[0]-top[0])*.55,(top[1]+ankle[1])/
2-2*up],far=top[2]<-3;add(top[2]-2,()=>{let m2=s.tube([[top[0],top[1],front?6:6.8],[...knee,4.9],[...ankle,4.1]]);s.part(m2,SKIN,{deep:far?2:1}),far&&s.swap(m2,[SKIN[1],SKIN[2]],SKIN[0]);
let w=6.2+.8*Math.abs(Math.cos(a)),x=ankle[0]-2*Math.cos(a),y=ankle[1]+3;s.part(s.blob([[x-w,y],[x-w+.7,y-4],[x,y-5.2],[x+w-.7,y-4],[x+w,y]]),SKIN);for(let j of[-1,0,1])s.box(x+j*3.6-
Math.cos(a)*1.6-.5,y-2,1,2,WHITE);far||s.join(ankle[0],ankle[1]-2,2.2)})});for(let side of[1,-1]){let behind=6*Math.max(0,-side*Math.cos(yaw)),pts=FOLDED.map(([x,y],i)=>at4([x+2,y-
7-behind*(i?1:.5),side*(5+(x-76)*.62)])).map(([x,y,z])=>[x+behind*Math.sign(Math.cos(yaw)),y,z]),near3=pts[0][2]>-3.5;add(side*Math.cos(yaw)*20-14*Math.sin(yaw),()=>wing(s,flat(pts),
near3?FIN:FAR,near3?SKIN:[SKIN[0],SKIN[0],SKIN[1]]))}add(0,()=>{let neck=[[70,58,12],[60,47,10],[nx,ny+6,8.4],[nx,ny-6,9]].map(([x,y,r])=>[at4([x,y,0]),r]),body=[[...chest,12.4],[84,
58,0,11.4],[...hip,10.5]].map(([x,y,z,r])=>[at4([x,y,z]),r]),soft2=s.shape(),back3=body[2][0][2]>0?body:[...body].reverse(),trunk=s.tube(tube2(neck),s.tube(tube2(back3)));for(let[x,
y,a]of[[nx+9,ny+2,-.35],[68,43,-.5],[75,45,-1.3],[91,46,-1.5]]){let[u,v]=at4([x,y,0]);s.spike(u,v,-Math.PI/2+(a+Math.PI/2)*Math.cos(yaw),7*Math.max(.6,Math.abs(Math.cos(yaw))),8)}s.
part(trunk,SKIN,{deep:2}),s.tube(tube2([[nx-5,ny+4,6],[57,52,7],[62,64,8.5],[70,68,7.5]].map(([x,y,r])=>[at4([x,y,0]),r])),soft2),s.tube(tube2([[70,69,7.5],[98,69,5]].map(([x,y,r])=>[
at4([x,y,0]),r])),soft2);for(let y=soft2.y0;y<=soft2.y1;y++)for(let x=soft2.x0;x<=soft2.x1;x++){let i=y*W2+x;!soft2.on[i]||!trunk.on[i]||(s.px[i]=y%5===3?BELLY[0]:BELLY[1])}let shade=s.
oval(hx,hy+6,11,5);s.swap(shade,[SKIN[1],SKIN[2]],SKIN[0]),s.swap(shade,[BELLY[1],BELLY[2]],BELLY[0])}),list3.sort((a,b)=>a[0]-b[0]).forEach(([,paint2])=>paint2());let c=Math.cos(face10),
parts2=[],put2=(near3,paint2)=>parts2.push([near3,paint2]);for(let side of[1,-1]){let x=61+side*5*c,horn=[[x,13,6,3.2],[x+3,5,8,2.6],[x+10,-1,10,1.9],[x+17,-1,10,1.1]].map(([u,v,z,
r])=>[of([u,v,side*z]),r]),e=P.ear||0,ear=[[67,16],[76,14-e],[86,18-4*e],[82,24-2*e],[87,31-5*e],[80,33-3*e],[80+2*e,41-6*e],[72,35],[66,25]].map(([u,v])=>of([u,v,side*(8+(u-66)*.85)]));
put2(-30+side*c,()=>s.part(s.tube(tube2(horn)),HORN)),put2(side*c>.25?40:-20+side*c,()=>{let col=side*c>-.25?FIN:FAR;s.part(s.blob(flat(ear)),col);for(let k of[2,4,6])s.line([flat(
[ear[8]])[0],flat([ear[k]])[0]].map((q,i,l)=>i?[q[0]+(l[0][0]-q[0])*.15,q[1]+(l[0][1]-q[1])*.15]:q),col[0],col)})}let m=s.shape();put2(0,()=>{s.part(s.tube(tube2([[62,37,0,5.6],[46,
39,0,4.8],[31,38.5,0,4.4]].map(([x,y,z,r])=>[of([x,y,z]),r]).sort((a,b)=>a[0][2]-b[0][2]))),BELLY),s.part(s.tube(tube2([[56,35,0,3.6],[44,36,0,3.4],[32,36,0,3.2]].map(([x,y,z,r])=>[
of([x,y,z]),r]))),MOUTH2,{flat:!0}),s.tube(tube2([[62,27,0,10],[54,23,0,10.5],[44,27,0,8.4],[32,29.4,0,6.6],[22,28.6,0,6]].map(([x,y,z,r])=>[of([x,y,z]),r])),m),s.part(m,SKIN,{deep:2})}),
parts2.push([10,()=>{for(let side of[1,-1]){if(side*c<-.45)continue;let[x,y]=of([57,31,side*8.5]);s.box(x-2,y,Math.round(5-2*(1-Math.abs(c))),2,"#ff9dbb")}}]);let eye=[1,-1].map(side=>[
of([49+side*6*c,14.5-side*c,side*7.4]),6.7+.3*side*c]).sort((a,b)=>a[0][2]-b[0][2]);return put2(20,()=>{for(let[[x,y],r]of eye){if(eyes==="happy"||eyes==="shut"){s.part(s.oval(x,y+
1.5,r,r*.95),SKIN);let k=eyes==="happy"?1:-.6;for(let o of[0,1])s.curve([[x-4,y+2*k+o],[x-1.6,y-2*k+o],[x+1.6,y-2*k+o],[x+4,y+2*k+o]],INK9);continue}s.part(s.oval(x,y,r,r*1.05),EYE2);
let[u,v]=s.to([x-3*c-1.5,y+ly*(r-3)-1.5]),n=eyes==="wide"?2:3;for(let j=0;j<n;j++)for(let q=0;q<n;q++)s.dot(Math.round(u)+q,Math.round(v)+j,INK9);n>2&&s.dot(Math.round(u),Math.round(
v),WHITE)}}),put2(30,()=>{let[x,y]=of([20,25,0]);if(Math.abs(c)<.8){let[a,b]=of([27,29,0]);s.part(s.oval(a,b,8.2,7),SKIN,{deep:2})}if(s.part(s.oval(x,y,7,5.3),NOSE),s.box(x-3,y-3,3,
1,"#efe6ff"),Math.abs(c)<.8)for(let j of[-3,2])s.box(x+j-2*c,y+1,2,1,"#15102a");if(hold2==="log"){let[a,b]=[of([34-LOG/2+3,40,0]),of([34+LOG/2-3,40,0])];s.part(s.poly([[a[0],a[1]-6],
[b[0],b[1]-6],[b[0],b[1]+6],[a[0],a[1]+6]]),BARK,{deep:2});for(let[k,v,n]of[[-38,-2,11],[-20,2,14],[-6,-3,9],[8,1,16],[30,-2,12],[-34,3,7]])s.line([of([34+k,40+v,0]),of([34+k+n,40+
v,0])],BARK[0],BARK);let twig=l=>l.map(([x2,y2,r])=>[...of([34+x2,40+y2,0]).slice(0,2),r]),broad=Math.max(.6,Math.abs(c));s.part(s.tube(twig([[18,-3,2.6],[22,-11,2],[28,-15,1.4]])),
BARK);for(let[x2,y2]of twig([[31,-19,0],[34,-12,0]]))s.part(s.oval(x2,y2,4.6*broad,3.6,-.3*c),LEAF);s.part(s.oval(a[0],a[1],3.4+2.6*Math.abs(Math.sin(face10)),6.2),["#c99a5c","#ecc\
88e","#fff0cc"]),s.part(s.oval(a[0],a[1],1.4+1.2*Math.abs(Math.sin(face10)),2.6),["#a8743c","#c99a5c","#c99a5c"])}else if(hold2){let p=k=>of([k,38,0]).slice(0,2);s.part(s.tube([[...p(
30),1.5],[...p(6),1.5]]),POLE);for(let k of[6,14,22])s.swap(s.tube([[...p(k),1.5],[...p(k+3),1.5]]),POLE,RED);s.part(s.oval(...p(13),2.6),GOLD)}else if(tongue){let q=[[36,38,0],[31,
44,0],[29,52,0],[29,58,0]].slice(0,1+Math.ceil(3*out)).map((k,i)=>[...of(k).slice(0,2),3.4+.25*i]);q.length>1&&s.part(s.tube(q),TONGUE)}for(let side of[1,-1])for(let[k,n]of[[26,3.4],
[32,4.2],[46,4.2],[52,3.4]]){if(hold2&&k>40)continue;let[a,b,near3]=of([k,35,side*4.6]);near3-hz+(k-40)*Math.sin(face10)*.9<2||s.part(s.poly([[a-1.5,b],[a+1.5,b],[a,b+n]]),TOOTH,{flat:!0})}}),
parts2.sort((a,b)=>a[0]-b[0]).forEach(([,paint2])=>paint2()),{w:W2,h:H3,px:s.px}}function draw2(P){if(P.yaw!==void 0)return round3(P);let{sit=1,bow=0,low=0,brake=0,fly:fly2=0,wag=0,
wing:up=0,nod:nod2=0,tongue="",eyes="look",lx=0,ly=0,hold:hold2,gait,lift=0}=P,s=new Sheet(W2,H3),t=1-sit,go=bodyOf(P),base=([x,y])=>[x+LEFT,y+TOP],high2=p=>[p[0],p[1]-lift,...p.slice(
2)],[nx,ny]=neckOf(P);s.to=base;let lerp2=(a,b)=>a+(b-a)*t,chest=[lerp2(74,69)-2*bow+3*brake-go.long*.6,lerp2(63,57)+13*bow+5*low+brake-lift-go.chest],hip=[lerp2(87,100)-3*brake+go.
long*.6,lerp2(71,57)-4*bow+5*low+8*brake-lift-go.hip],at4=[chest[0]-74,chest[1]-63],spread=(up>=0?mix4(FOLDED,RAISED,up):mix4(FOLDED,LOWERED,-up)).map(([x,y])=>[x+at4[0]+7*t,y+at4[1]-
1*t]);wing(s,spread.map(([x,y],i)=>[x+(i?6:3),y-(i?6:3)]),FAR,[SKIN[0],SKIN[0],SKIN[1]]);let sway=9*wag,root=[hip[0]+3,hip[1]+lerp2(5,0)],tail=[[...root,6.4],[root[0]+lerp2(14,13),
root[1]+lerp2(1,-3)-5*bow,5],[root[0]+lerp2(26,25)+sway*.3,root[1]+lerp2(-3,-8)-9*bow-Math.abs(sway)*.1,3.9],[root[0]+lerp2(30,34)+sway,root[1]+lerp2(-13,-15)-12*bow+Math.abs(sway)*
.35,2.9]],along4=smooth(tail,!1,10);for(let k of[8,14,20,26]){let q=along4[k],n=along4[k+1],a=Math.atan2(n[1]-q[1],n[0]-q[0])-Math.PI/2;s.spike(q[0]+Math.cos(a)*q[2],q[1]+Math.sin(
a)*q[2],a,5,6)}let[ex,ey]=tail[3],[px,py]=tail[2],turn2=Math.atan2(ey-py,ex-px)+Math.PI/2-.25,c=1.15*Math.cos(turn2),z=1.15*Math.sin(turn2);s.part(s.poly([[-2,3],[-6,1],[-4,-5],[0,
-12],[5,-5],[6,1],[2,3]].map(([u,v])=>[ex+u*c-v*z,ey-1+u*z+v*c])),FIN),s.part(s.tube(tail),SKIN,{deep:2});let leg=(front2,far)=>{let[dx,dy,heel]=fly2?[front2?-3*fly2:6*fly2,(front2?
7:5)*fly2+(far?2:0),.7*fly2]:footOf(P,front2,far),steps3=front2||gait?0:5*hill(part(far?t*1.6:t*1.6-.6)),[bx,by]=front2?[chest[0]-(far?1:6),chest[1]+1]:hip,fx2=(front2?lerp2(far?71:
61,far?72:62)-17*bow-9*brake:lerp2(far?90:83,far?104:96)-9*brake)+dx,fy=79-dy-steps3-(fly2?lift:0),bone=front2?lerp2(8.5,10.8):12.6,d=Math.hypot(fx2-bx,fy-by)||1,out=Math.sqrt(Math.
max(front2?2:9,bone*bone-d*d/4))*(front2?1:.9),elbow=front2?part(bow*1.6-.4):0,kx=(bx+fx2)/2+(front2?-1:1)*(fy-by)*out/d,ky=(by+fy)/2+(front2?1:-1)*(fx2-bx)*out/d,knee=[kx+(bx-1-kx)*
elbow,ky+(78-ky)*elbow],thick=far?[5,4.4,3.9]:front2?[6,4.8,4.1]:[7,5,4.2],m=s.tube([[bx,by+(far?2:0),thick[0]],[...knee,thick[1]],[fx2,fy,thick[2]]]);return s.part(m,SKIN,{deep:far?
2:1}),far&&s.swap(m,[SKIN[1],SKIN[2]],SKIN[0]),s.foot(fx2-2,fy+3,far?6.4:7,5.2,heel),far||s.join(fx2,fy-2,2.2),[bx,by]};for(let[x,y,a]of[[nx+9,ny+2,-.35],[(nx+chest[0])/2+9,(ny+chest[1])/
2-2,-.5],[chest[0]+6,chest[1]-lerp2(11,11),lerp2(-.8,-1.3)],[(chest[0]+hip[0])/2+6,(chest[1]+hip[1])/2-lerp2(8,10)-go.arch,lerp2(-.6,-1.5)]])s.spike(x,y,a,7,8);leg(!0,!0),sit<.6&&leg(
!1,!0);let trunk=s.tube([[chest[0]+1,chest[1]+1,lerp2(12.5,12)],[chest[0]*.55+nx*.45,chest[1]*.6+ny*.4,10],[nx,ny+6,8.4],[nx,ny-6,9]]);sit>.6?s.blob([[61,60],[74,51],[88,59],[96,75],
[91,82],[66,82],[59,72]].map(high2),trunk):s.tube([[...chest,12.4],[(chest[0]+hip[0])/2,(chest[1]+hip[1])/2+1-go.arch,11],[...hip,10.5]],trunk),s.part(trunk,SKIN,{deep:2});let soft2=s.
shape(),front=sit>.6?[[nx-10,ny],[nx-4,ny+4],[(nx+chest[0])/2-6,(ny+chest[1])/2+1],...[[66,61],[67,72],[64,82],[54,80],[49,62]].map(high2)]:[[nx-10,ny],[nx-3,ny+5],[chest[0]-4,chest[1]-
2],[chest[0]+8,chest[1]+7],[hip[0]-2,hip[1]+6],[hip[0]-4,hip[1]+14],[chest[0],chest[1]+16],[chest[0]-16,chest[1]+4]];s.blob(front,soft2);for(let y=soft2.y0;y<=soft2.y1;y++)for(let x=soft2.
x0;x<=soft2.x1;x++){let i=y*W2+x;!soft2.on[i]||!trunk.on[i]||(s.px[i]=y%5===3?BELLY[0]:trunk.on[i-1]?BELLY[1]:BELLY[2])}if(s.swap(s.oval(nx-2,ny+6,12,4.6),[SKIN[1],SKIN[2]],SKIN[0]),
s.swap(s.oval(nx-2,ny+6,12,4.6),[BELLY[1],BELLY[2]],BELLY[0]),sit>.6)s.part(s.oval(87,72-lift,9.6,9.8,.2),SKIN,{deep:2}),s.join(85,63-lift,2.6),s.join(91,64-lift,2.4),s.foot(81,82,
8.8,6),s.join(86,78,2.6);else{let[bx,by]=leg(!1,!1);s.join(bx,by,7)}{let[bx,by]=leg(!0,!1);s.join(bx+2,by-4,5),s.join(bx+3,by,3.6)}for(let[x,y]of[[4,-5],[10,5],[5,1]])for(let[i,j]of[
[0,0],[1,1],[2,0]])s.box(chest[0]+x+i,chest[1]+y+j,1,1,SKIN[0]);wing(s,spread,FIN,SKIN),s.join(spread[0][0]-1,spread[0][1]+2,3.4);let cn=Math.cos(nod2),sn=Math.sin(nod2);s.to=([x,y])=>{
let u=x-62,v=y-36,[x0,y0]=base([nx,ny]);return[x0+u*cn-v*sn,y0+u*sn+v*cn]},s.part(s.tube([[56,12,3],[57,4,2.4],[63,-2,1.8],[69,-3,1]]),HORN),s.part(s.tube([[66,14,3.4],[71,6,2.8],[
79,1,2],[86,2,1.1]]),HORN);for(let p of[[[68,8],[73,11]],[[74,3],[77,7]]])s.line(p,HORN[0],HORN);let jaw=.4*(P.jaw||0),[cj,sj]=[Math.cos(jaw),Math.sin(jaw)],hang=([x,y,...r])=>[64+
(x-64)*cj+(y-33)*sj,33-(x-64)*sj+(y-33)*cj,...r];s.part(s.blob([...[[66,31],[46,32],[29,33],[24,37],[28,42],[42,44],[58,43]].map(hang),[69,36]]),BELLY),s.part(s.poly([[28,31],[60,31],
...[[58,37],[45,40],[31,39]].map(hang)]),MOUTH2,{flat:!0}),jaw>.15&&!tongue&&!hold2&&s.part(s.blob([[34,38],[42,36.5],[54,36],[54,39],[44,40.5],[35,40]].map(hang)),TONGUE);let licks={
out:[[38,37,3.4],[35,44,3.8],[35+3*(P.flap||0),53,4.2],[36+5*(P.flap||0),59,4.2]],side:[[38,37,3.4],[46,43,3.8],[55,46+3*(P.flap||0),4.1],[64,47+7*(P.flap||0),4]],lick:[[38,37,3.4],
[26,41,4],[13,40-8*(P.flap||0),4.4],[4,36-22*(P.flap||0),4.6]]}[tongue];if(licks){let all2=smooth(licks.map((q,i)=>i<2?hang(q):[q[0],q[1]+16*sj,q[2]]),!1,8),far=(all2.length-1)*(P.
out??1),some4=all2.slice(0,Math.floor(far)+1);some4.length<all2.length&&some4.push(all2[some4.length-1].map((v,k)=>v+(all2[some4.length][k]-v)*(far%1))),s.part(s.tube(some4),TONGUE),
s.curve(some4.filter((_,i)=>i%6===0).map(([x,y],i)=>i?[x,y]:[x-1,y+2]),TONGUE[0],TONGUE)}let skull=s.blob([[70,19],[72,30],[64,37],[48,35],[32,36],[18,34],[14,28],[20,23],[33,23],[
42,17],[53,12],[64,13]]);s.part(s.oval(62,28,9.6,8.6,0,skull),SKIN,{deep:2}),s.curve([[33,24],[25,24],[21,25]],SKIN[2],SKIN),s.curve([[52,35],[58,34],[62,31]],INK9),s.part(s.blob([
[13,27],[15,21],[21,19],[27,22],[27,27],[20,30]]),NOSE),s.box(18,22,3,1,"#efe6ff"),s.box(17,26,2,1,"#15102a");let teeth=(l,y)=>l.forEach(([x,n])=>s.part(s.poly([[x,y],[x+3,y],[x+1.5,
y+n]]),TOOTH,{flat:!0}));hold2?(hold2==="log"?logOn(s,34,40):lanceOn(s,HELD[0],HELD[1],Math.PI),teeth([[25,3.4],[31,3.4]],34.6)):teeth([[25,3.4],[30,4.4],[44,4.4],[50,3.4]],34.6),s.
box(56,30,5,2,"#ff9dbb");let e=P.ear||0;s.part(s.blob([[67,16],[76,14-e],[86,18-4*e],[82,24-2*e],[87,31-5*e],[80,33-3*e],[80+2*e,41-6*e],[72,35],[66,25]]),FIN);for(let p of[[[70,21],
[83,19-4*e]],[[71,24],[84,30-5*e]],[[71,27],[78+2*e,38-6*e]]])s.line(p,FIN[0],FIN);let pair3=[[43,15.5,6.4],[55,13.5,7]];if(eyes==="happy"||eyes==="shut"){for(let[x,y,r]of pair3)s.
part(s.oval(x,y+1.5,r,r*.95),SKIN);s.swap(s.poly([[34,18],[66,16],[66,25],[34,25]]),[INK9],SKIN[1]);let k=eyes==="happy"?1:-.6;for(let[x,y]of[[43,16],[55.5,14.5]])for(let o of[0,1])
s.curve([[x-4,y+2*k+o],[x-1.6,y-2*k+o],[x+1.6,y-2*k+o],[x+4,y+2*k+o]],INK9)}else pair3.forEach(([x,y,r],i)=>{s.part(s.oval(x,y,r,r*1.05),EYE2);let n=eyes==="wide"?2:3,[a,b]=P.lx===
void 0?[[-2.4,-1.4],[2.2,2.2]][i]:[lx*(r-3),ly*(r-3)],[u,v]=s.to([x,y]);for(let j=0;j<n;j++)for(let q=0;q<n;q++)s.dot(Math.round(u+a-n/2)+q,Math.round(v+b-n/2)+j,INK9);n>2&&s.dot(u+
a-n/2,v+b-n/2,WHITE)});return{w:W2,h:H3,px:s.px}}var round4=(v,n)=>Math.round(v*n)/n,within=(s,x,w,dir)=>{let{x0,x1}=s.sight||=s.world.view((s.ground.x0+s.ground.x1)/2,s.ground.y-1),
l=Math.max(0,x0-x),r=Math.max(0,x+w-x1);return`inset(0 ${dir<0?r:l}px 0 ${dir<0?l:r}px)`},Lance=class{constructor(s,of){Object.assign(this,{s,x:0,y:0,a:0,dir:1,prop:s.prop(lance(0),
0,0,"",{of})}),this.hide()}hide(){this.prop.el.style.visibility="hidden"}show(x=this.x,y=this.y,a=this.a){Object.assign(this,{x,y,a});let e=this.prop.el,{u}=this.s,p=lance(a),half=p.
w*u/2,m=x+this.dir*Math.cos(a)*9*u;paint(e,p.w,p.h,p.px),e.style.visibility="",e.style.transformOrigin="50% 50%",e.style.transform=`translate(${crisp(m-half)}px,${crisp(y-Math.sin(
a)*9*u-half)}px) scaleX(${-this.dir})`,e.style.clipPath=within(this.s,m-half,half*2,this.dir)}fly(x,y,ms,{high:high2=30,a=this.a}={}){let[x0,y0,a0]=[this.x,this.y,this.a];return this.
s.carry(ms,t=>this.show(lerp(x0,x,t),lerp(y0,y,t)-high2*this.s.u*hill(t),lerp(a0,a,t)))}},MOUTHS={yip:[[0,.22,1]],woof:[[0,.14,1],[.2,.14,1]],huh:[[0,.26,.5]],whine:[[0,.42,.35]]},
BREATHS=[0,.17,.34],SNIFFS=[0,.16],Dragon=class{joy=0;pants=!1;eyes="look";eye=null;hold="";tongue="";going=null;turning=null;slip=0;lolls="";constructor(s,x,dir,of){let first=draw2(
this.P={sit:0,bow:0,low:0,brake:0,fly:0,hx:0,hy:0,nod:0,wing:0,ear:0,jaw:0});Object.assign(this,{s,x,dir,y:s.ground.y,prop:s.prop(first,x,s.ground.y,"",{of}),kept:new Map,mind:Math.
random()*9}),this.show(),s.tick(()=>!this.gone&&(this.show(),!0))}from(P,x,y){let[nx,ny]=neckOf(P),[c,z]=[Math.cos(P.nod||0),Math.sin(P.nod||0)],[u,v]=[x-62,y-36];return[LEFT+nx+u*
c-v*z-MIDDLE,TOP+ny+u*z+v*c-FLOOR]}head(x,y,P={...this.P,...this.going}){let{u}=this.s,[a,b]=this.from(P,x,y);return[this.x-this.dir*a*u,this.y+b*u]}stand(P,x,y,at4,dir){return at4+
dir*this.from({...this.P,...P},x,y)[0]*this.s.u}get mouth(){return this.head(29,38)}get top(){let it=this;return{get x(){return it.head(46,0)[0]},get y(){return it.head(46,2)[1]}}}says(name2){
this.voice={at:now(),beats:MOUTHS[name2]},this.s.sound(name2,{x:this.x})}show(){let t=now()/1e3+this.mind,{P,s}=this,{u}=s,says4=mouthOf(this.voice,now()),nose=this.sniffing?this.breathes(
"sniff",SNIFFS,.1,620,.7):0,puff2=this.lolls==="out"&&this.pants&&this.slip===1?this.breathes("pant",BREATHS,.14,900,.45):0,q={sit:round4(P.sit,5),bow:round4(P.bow,5),nod:round4(P.
nod,20),wing:round4(P.wing+(this.flaps?this.flaps*Math.sin(t*15):0),6),ear:round4(P.ear,4),low:round4(P.low,4),brake:round4(P.brake,4),fly:round4(P.fly,3),hx:Math.round(P.hx),hy:Math.
round(P.hy+(this.pants?1-puff2:Math.sin(t*2.2)>.3)-2*says4-2*nose),jaw:round4(Math.max(P.jaw,says4,puff2*.35),5),wag:round4(this.joy*Math.sin(t*(9+6*this.joy)),4),lift:0,eyes:this.
eyes==="look"&&t%3.7<.13?"shut":this.eyes,hold:this.hold,tongue:this.hold?"":this.tongue||(this.pants?"out":"")};if(this.going){let{gait,step:step3,amp}=this.going;Object.assign(q,
{gait,step:round4(frac(step3),gait==="gallop"?14:16)%1,amp:round4(amp,4)}),gait==="gallop"&&(q.ear=round4(Math.max(q.ear,.4+.5*hill(frac(step3))),4),!this.hold&&amp>.5&&(q.tongue="\
side"))}let wants=q.tongue,past=Math.min(60,now()-(this.shown??now()));if(this.shown=now(),this.slip<=0&&(this.lolls=wants),this.slip=part(this.slip+(wants&&wants===this.lolls?past/
260:-past/180)),q.tongue=this.hold?"":this.slip>0?this.lolls:"",q.tongue&&(q.out=round4(ease(this.slip),10)),q.tongue&&(q.flap=q.tongue==="lick"?round4(this.lap??0,6):q.tongue==="s\
ide"?round4(Math.sin(t*17),2):puff2),this.eye){let[hx,hy]=this.head(49,15),a2=Math.atan2(this.eye.y-hy,(this.eye.x-hx)*-this.dir);q.lx=round4(Math.cos(a2),3),q.ly=round4(Math.sin(a2),
3)}if(this.turning){let{yaw,face:face10,feet}=this.turning,to=a2=>(round4(a2,26)||0)*Math.PI;Object.assign(q,{yaw:to(yaw),face:to(face10),feet:feet.map(([a2,up])=>[to(a2),round4(up,
3)])})}let key=JSON.stringify(q),e=this.prop.el;if(key!==this.last){let p=this.kept.get(this.last=key);p||this.kept.set(key,p=draw2(q)),paint(e,W2,H3,p.px)}let a=this.x-this.dir*(this.
dir>0?W2-MIDDLE:MIDDLE)*u*this.dir;e.style.transformOrigin="50% 50%",e.style.transform=`translate(${crisp(a)}px,${crisp(this.y-FLOOR*u)}px) scaleX(${-this.dir})`,e.style.clipPath=within(
s,a,W2*u,this.dir)}breathes(name2,when2,long,every2,loud){let t=now();(!this.breath||this.breath.name!==name2||t-this.breath.at>=every2)&&(this.breath={name:name2,at:t,n:0});let{breath}=this,
k=(t-breath.at)/1e3;return k>=when2[breath.n]&&(breath.n++,(name2!=="sniff"||breath.n===1)&&this.s.sound(name2,{x:this.x,loud,pitch:breath.n%2?1:.8})),when2.some(a=>k>=a&&k<a+long)?
1:0}to(o,ms=260){let from={...this.P};return this.s.carry(ms,t=>{for(let k in o)this.P[k]=lerp(from[k],o[k],ease(t))})}async go(x,{gait="walk",rounds={walk:1.5,trot:2.1,gallop:2.7}[gait],
back:back3=!1,heavy:heavy3=!1,stop=!0}={}){let{s}=this,{u}=s,x0=this.x,dir=x<x0?-1:1,far=Math.abs(x-x0)/u/roundOf(gait);if(far<.02)return;!back3&&dir!==this.dir&&await this.turn(dir);
let on2=dir===this.dir?1:-1,grow=.5,ends=stop?2:1,big=Math.min(1,far/(grow*ends/2)),all2=far/big+grow*ends/2,amp=r=>big*Math.min(1,r/grow,stop?(all2-r)/grow:1),come2=r=>big*(r<grow?
r*r/2/grow:!stop||r<all2-grow?r-grow/2:all2-grow-(all2-r)**2/2/grow),first=gait==="gallop"?.52-all2:.1,{front,hind}=GAITS[gait].first,falls=[...new Set([...hind,...front])],down2=r=>falls.
map(f=>Math.floor(first+on2*r-f)),beat=Math.floor(first+.5),trod=down2(0);await s.carry(all2/rounds*1e3,t=>{let r=t*all2;this.x=x0+dir*come2(r)*roundOf(gait)*u,this.going={gait,step:first+
on2*r,amp:Math.max(0,amp(r))};let is2=down2(r);gait==="gallop"?(is2[0]>trod[0]&&s.sound("paws",{loud:heavy3?1:.6,pitch:heavy3?.85:1,x:this.x}),first>=0&&is2[2]>trod[2]&&this.tread(
.6),Math.floor(first+r+.5)>beat&&(beat++,this.dust(2))):is2.some((n,i)=>n!==trod[i])&&this.tread(this.sniffing?.22:.4),trod=is2}),this.x=x,stop&&(this.going=null)}tread(loud){let{ground}=this.
s;this.x>ground.x0&&this.x<ground.x1&&this.s.sound("step",{loud,pitch:.8,x:this.x})}async turn(dir=-this.dir,ms=620){if(dir===this.dir)return;let STEPS6=3,trod=0;await this.s.carry(
ms,t=>{let n=Math.floor((t*1.1-.05)*STEPS6*2);n>trod&&n<=STEPS6*2&&this.tread(.3),trod=Math.max(trod,n);let face10=ease(part(t*1.4)),yaw=ease(part(t*1.12-.12));this.turning={yaw,face:Math.
min(face10,yaw+.38),feet:LEGS.map((_,i)=>{let k=part(t*1.1-.05)*STEPS6-(i<2?0:.5),n2=clamp(Math.floor(k),0,STEPS6-1),q=part((k-n2)*2);return[(n2+ease(q))/STEPS6,k>0?hill(q):0]})}}),
Object.assign(this,{dir,turning:null})}async up(ms=240){let{P}=this;(P.sit||P.bow||P.hx||P.hy||P.nod||P.wing||P.low||P.brake||P.jaw)&&await this.to({sit:0,bow:0,low:0,brake:0,hx:0,
hy:0,nod:0,wing:0,jaw:0},P.sit?ms*1.3:ms)}async run(x,{rounds=2.7,slide=0,heavy:heavy3=!1,eye=null}={}){let{s}=this,{u}=s,dir=x<this.x?-1:1;if(await this.up(180),this.eye=eye,await this.
go(x-dir*slide*u,{gait:"gallop",rounds,heavy:heavy3,stop:!slide}),!slide)return;s.sound("scrape",{loud:.5,x,pitch:clamp(31/slide,1,1.5)});let from=this.x,last=this.going,n=0;await s.
carry(slide*13,t=>{this.x=lerp(from,x,1-(1-t)**2),this.P.brake=part(t*5),this.going=t<.2?{...last,amp:1-t*5}:null,t>n/5&&(n++,this.dust(2))}),this.going=null,await this.to({brake:0},
200)}async flies(x,{out=!1,high:high2=34,loud=.6}={}){let{s,P}=this,{u}=s,ground=this.s.ground.y,from=this.x,far=Math.abs(x-from)/u,ms=clamp(far*4.6,420,2600),beats=Math.max(1,Math.
round(ms/230)),rise=Math.min(1,520/ms),n=-1;out&&s.sound("hop",{x:from}),this.going=null,this.flaps=0,await s.carry(ms,t=>{let up=out?t:1-t,k=t*beats;Math.floor(k)>n&&n<beats-1&&(n++,
s.sound("flap",{x:this.x,loud,pitch:.75})),this.x=lerp(from,x,t),this.y=ground-u*(high2*ease(part(up/rise))+5*Math.sin(k*Math.PI*2-1)*part(up/rise)),P.wing=.5+.5*Math.cos(k*Math.PI*
2),P.fly=part(up*ms/160),P.nod=(out?.12:-.12)*part(up/rise)}),Object.assign(P,{wing:0,fly:0,nod:0}),this.x=x,!out&&(this.y=ground,s.sound("thump",{x,loud:.8}),this.dust(2))}async jump(high2=12,ms=340){
let{s,P}=this,y=this.y;await this.to({low:1},110),s.sound("hop",{x:this.x}),await s.carry(ms,t=>{this.y=y-high2*s.u*hill(t),P.fly=part(Math.min(t,1-t)*6),P.low=1-P.fly}),this.y=y,P.
fly=0,s.sound("thump",{x:this.x,loud:.5}),this.dust(2),P.low=1,await this.to({low:0},130)}dust(n){let{s}=this,{u}=s;for(let i=0;i<n;i++){let x=this.x+this.dir*(i*26-20)*u;x>s.ground.
x0&&x<s.ground.x1&&s.bit(x,this.y-2*u,{color:["#b8b0c4","#8f8a9a"][i%2],size:(3-i%2)*u,ms:460,to:[[-this.dir*(6+4*i)*u,-(4+3*i)*u,.7],[-this.dir*(11+5*i)*u,-(5+3*i)*u,0]]})}}async sit(ms=420){
let was=this.P.sit;await this.to({sit:1,bow:0,hx:0,hy:0,nod:0},ms),was||this.s.sound("thump",{x:this.x,loud:.3})}leave(){this.gone=!0,this.kept.clear(),this.prop.away(0)}};var rnd4=(a,b)=>a+Math.random()*(b-a),crew=(s,most=9)=>{let me=s.pet,guests=s.world.together.guests(me,s.asked).filter(g=>g.pet.pack===me.pack).sort((a,b)=>Math.abs(a.pet.x-me.x)-Math.
abs(b.pet.x-me.x)).slice(0,most-1);s.guests.push(...guests);for(let g of guests)g.pet.part=s;return{all:s.shared?s.shared.cast.map(id3=>[me,...guests.map(g=>g.pet)].find(p=>p.id===
id3)).filter(Boolean):[me,...guests.map(g=>g.pet)].sort((a,b)=>a.x-b.x),tell:(p,fn2,ms=6e4)=>p===me?s._(fn2(p)):guests.find(g=>g.pet===p).do(fn2,ms)}},line3=async(s,{all:all2,tell},gap,dir,ends=gap/
2)=>{let me=s.pet,u=s.u,n=all2.length-1,wide3=(n*gap+ends*2)*u,ground=s.world.together.stage(me,wide3),k=Math.min(1,(ground.x1-ground.x0)/wide3),mid=all2.reduce((sum2,p)=>sum2+p.x,
0)/all2.length,from=clamp(mid-n/2*gap*u*k,ground.x0+ends*u*k,ground.x1-(ends+n*gap)*u*k),at4=all2.map((_,i)=>from+i*gap*u*k);return await s.all(all2.map((p,i)=>tell(p,async x=>{x!==
me&&await x.wait(rnd4(80,500)),x.key!==ground.key?await x.jump(ground,at4[i]):await x.walk(at4[i]),x.dir=dir(i),x.loop(x.pick("quiet"))}))),aside(s,from-ends*u*k,from+(n*gap+ends)*
u*k),at4},kind=(id3,few,more)=>({lead:p=>p.pack.id===id3,with:(q,p)=>q.pack===p.pack,few,mood:1,...more}),zigzag=h=>{let px=Array(13*h).fill(null);for(let y=0;y<h;y++){let z=6+Math.
round(4*(2*Math.abs(y/14%1-.5)-.5)*Math.min(1,(h-y)/8));for(let[dx,c]of[[-2,"#e8912d"],[-1,"#ffd84d"],[0,"#fff6c8"],[1,"#ffd84d"],[2,"#e8912d"]])px[y*13+z+dx]=c}return{w:13,h,px}},
Bird=class _Bird{constructor(s,p){Object.assign(this,{s,p,..._Bird.home(p),dir:p.dir,fly:!1});let{pack}=p,u=s.u;this.c=s.prop({w:pack.W,h:pack.H,px:this.draw()},0,0,"",{of:p}),this.
c.el.style.zIndex=1,s.tick(()=>{let f=Math.floor(now()/1e3*16);f!==this.f&&(this.f=f,this.c.show(this.draw()));let{x}=this,y=this.y+34*u,low=Math.max(0,y-s.ground.y);return this.c.
el.style.transform=`translate(${Math.round(x-pack.W/2*u)}px,${Math.round(y-pack.H*u)}px)${this.dir>0?" scaleX(-1)":""}`,this.c.el.style.clipPath=low?`inset(0 0 ${low}px)`:"",!0})}static home(p){
return{x:p.x-p.dir*7*p.cell,y:p.y-38*p.cell}}draw(){let{pack,wears,colour:colour3}=this.p;return pack.draw("bird",this.f||0,{colour:colour3,outfit:wears,fly:this.fly,open:this.open,
shadow:!1})}async go(to,ms,high2=10){let{x,y}=this,end=typeof to=="function"?to:()=>to;this.fly=!0,Math.abs(end().x-x)>4&&(this.dir=Math.sign(end().x-x)),await this.s.carry(ms,t=>{
let{x:a,y:b}=end(),k=ease(t);this.x=lerp(x,a,k),this.y=lerp(y,b,k)-high2*this.s.u*hill(t),this.has&&this.has.at(this.x+this.dir*5*this.s.u,this.y+6*this.s.u,Math.max(0,this.y+6*this.
s.u-this.s.ground.y))}),this.fly=!1}},DOUBLES={standoff:kind("bruno",2,{play:async s=>{let c=crew(s,2),{all:all2,tell}=c;await line3(s,c,150,i=>i?-1:1,40),await s.wait(500);let both=all2.
map((p,i)=>tell(p,x=>x.play("standoff",{stay:[192,239],weed:!i})));await s.wait(17200);for(let p of all2)p.player.id==="standoff"&&p.player.go(p===all2[0]?240:243),await s.wait(420);
await s.all(both),await s.all(all2.map(p=>tell(p,x=>x.act("meet",{rate:1.2}))))}}),bathhouse:kind("bruno",3,{play:async s=>{let c=crew(s,5),{all:all2,tell}=c,d=s.pet.dir;await line3(
s,c,80,()=>d,46),d>0&&all2.reverse();let tubs=[];for(let p of all2)tubs.push(tell(p,x=>x.play("bath",{stay:[48,95]}))),await s.wait(650);await s.wait(4200);let say2=async(i,text4,ms)=>{
s.says(all2[i%all2.length],text4,1700),await s.wait(ms)};await say2(1,"Mm.",2600),await say2(0,"Mm.",3e3),await say2(2,"Mm-hm.",4200),await say2(0,"Same time tomorrow?",2600),await say2(
1,"Mm.",1900);for(let p of all2)p.player.id==="bath"&&p.player.go(),await s.wait(260);await s.all(tubs)}}),pile:kind("bruno",4,{longest:9e4,play:async s=>{let c=crew(s,5),{all:all2,
tell}=c,u=s.u,n=all2.length,spots2=await line3(s,c,66,i=>i<n/2?1:-1,40),base=all2[n>>1],mid=spots2[n>>1],d=base.dir,order2=[base,...all2.filter(p=>p!==base).sort((a,b)=>Math.abs(a.
x-mid)-Math.abs(b.x-mid))],step3=22*u,floor=base.y,birds=new Map,sway=0,from=0,down2=!1,lean2=i=>Math.sin((now()-from)/260)*sway*i*i*1.6*u,head=i=>({x:mid+lean2(i)+d*11*u,y:floor-i*
step3-30*u}),back3=(i,k)=>k>2?{x:head(i).x+lean2(1)*(n-1)*.4,y:head(i).y-n*6*u}:{x:mid+lean2(i)-d*(k*12-1)*u,y:floor-i*step3-(29-k*k*.7)*u},off2=p=>{let b=new Bird(s,p);return birds.
set(p,b),p.player.bare={nobird:!0},p.loop("quiet"),b};base.row=n+1;let top=n-1,holding=[];for(let i=1;i<n;i++){let b=off2(order2[i-1]);s.sound("tweet",{by:order2[i-1],x:b.x,loud:.5}),
b.go({x:b.x-d*(30+i*12)*u,y:floor-(i+1)*step3-40*u},700).then(()=>b.fly=!0),await s.wait(300);let p=order2[i],on3=!1;for(holding.push(tell(p,async x=>{x.row=n+1-i,await hop(x,mid,floor-
i*step3,26*u,720),x.dir=d,x.loop("quiet"),on3=!0,await x.every(()=>(x.x=mid+lean2(i),down2)),await x.fall((i%2?1:-1)*(70+75*i),-120-50*i),x.loop("idle"),await x.wait(500+150*i),x.row=
0}));!on3;)await s.wait(50);s.sound("thump",{x:mid,loud:.5}),s.sound("hm",{by:order2[i-1],x:mid,loud:.5}),await s.wait(500)}let last=off2(order2[top]),fruit=[];last.go(back3(top,0),
200,2);let pic2=base.pack.thing("yuzu"),flock=order2.map(p=>birds.get(p));for(let[i,b]of flock.entries()){let side=i%2?1:-1,hole2={x:mid+side*(64+8*i)*u,y:floor+14*u};await b.go(hole2,
620,4);let y=s.prop(pic2,hole2.x,floor+30*u,"",{of:order2[top]});b.has=y,s.sound("pop",{x:hole2.x,loud:.5}),await b.go(()=>({x:head(top).x-b.dir*5*u,y:head(top).y-(i*6+6)*u}),1e3,16),
b.has=null;let me={y,on:!0};fruit.push(me),s.tick(()=>(me.on&&y.at(head(top).x+lean2(1)*i*.4,head(top).y-i*6*u),me.on)),s.sound("thump",{x:mid,loud:.3}),from||=now();let was2=sway;
s.carry(500,t=>sway=lerp(was2,(i+1)*.12,t)),b.go(()=>back3(top,i),520,8).then(()=>(b.dir=d,b.sits=i)),await s.wait(420)}s.tick(()=>{for(let b of flock)b.sits>=0&&Object.assign(b,back3(
top,b.sits));return!down2}),await s.wait(900);let was=sway;s.sound("creak",{x:mid}),s.carry(1800,t=>sway=lerp(was,1.25,ease(t))),await s.wait(1900),down2=!0;for(let[i,b]of flock.entries())
b.sits=-1,b.go({x:mid+(i-(n-1)/2)*34*u,y:floor-n*step3-(32+i%2*14)*u},500).then(()=>b.fly=!0);s.sound("alarm",{by:base,x:mid,loud:.6});let v=s.pet.view;fruit.forEach((q,i)=>{q.on=!1;
let a=head(top);s.carry(520+i*60,t=>q.y.at(a.x+(i-1.5)*12*u*t,lerp(a.y-i*6*u,v.y0-20*u,ease(t)),0,0))}),await s.all(holding);let again=[...all2].sort((p,q)=>p.x-q.x);s.pet.dir=d,await s.
all(again.map((p,i)=>tell(p,async x=>{await x.walk(spots2[i]),x.dir=d,x.loop("idle")}))),await s.wait(500);let row3=[...order2].sort((p,q)=>p.x-q.x),on2=p=>[p.x+p.dir*11*u,p.y-36*u];
for(let[i,p]of row3.entries()){let[x,y]=on2(p),q=fruit[i].y;await s.carry(420,t=>q.at(x,lerp(v.y0-20*u,y,t*t))),s.sound("pop",{x,loud:.6}),await s.wait(160)}await s.wait(1100),await s.
all(row3.map(async(p,i)=>{await s.wait(i*240);let[x,y]=on2(p),q=fruit[i].y,b=birds.get(p),home=b.go(Bird.home(p),700);await s.carry(380,t=>q.at(lerp(x,p.x+p.dir*35*u,t),lerp(y,p.y-
2*u,t*t)-6*u*hill(t))),await home,b.c.away(0),p.player.bare=null;let eats=tell(p,x2=>x2.play("eat-yuzu",{at:84}));q.away(0),await eats}));for(let p of all2)s.world.count(p,"tower")}}),
tilt:kind("gus",2,{play:async s=>{let c=crew(s,2),{all:all2,tell}=c,u=s.u,[a,b]=all2;await line3(s,c,170,i=>i?-1:1,46),s.sound("fanfare",{loud:.5}),await s.all(all2.map((p,i)=>tell(
p,x=>x.wait(i*160).then(()=>x.play("enguard")))));for(let p of all2)p.loop("guard");s.sound("drumroll",{loud:.4}),await s.wait(1300);for(let p of all2)p.loop("charge");let[xa,xb]=[
a.x,b.x],mid=(xa+xb)/2,stop=33*u;await s.carry(Math.max(500,(xb-xa)/2/u/100*1e3),t=>{a.x=lerp(xa,mid-stop,t*t),b.x=lerp(xb,mid+stop,t*t)}),s.sound("clang",{x:mid,loud:.9}),s.sound(
"yelp",{by:a,x:a.x}),s.burst(mid,a.y-24*u,["#fff3c4","#ffd166","#ffffff"],14,26*u,1.6*u),s.react("ouch");let poles=all2.map((p,i)=>{let l=new Lance(s,p);return l.dir=i?-1:1,l.show(
mid+(i?14:-14)*u,p.y-24*u,.2),l}),land=poles.map((l,i)=>l.fly(mid+(i?41:-41)*u,a.y-2*u,1100,{high:74,a:Math.PI*4}).then(()=>s.sound("clatter",{x:l.x,loud:.6})));await s.all([...land,
...all2.map((p,i)=>tell(p,x=>x.fall((i?1:-1)*230,-260)))]);for(let[i,p]of all2.entries())p.dir=i?-1:1,p.loop("idle");await s.wait(500);for(let i=0;i<6;i++){let p=all2[i%2];await tell(
p,x=>x.play("honk",{rate:1.7+i*.35})),p.loop("idle")}await s.wait(900),await s.all(all2.map((p,i)=>tell(p,async x=>{await x.walk(poles[i].x-(i?-1:1)*32*u),x.dir=i?-1:1;let up=x.play(
"picks");await x.wait(460),poles[i].hide(),await up,await x.play("sheathe"),x.dir=i?1:-1,await x.act("snubbed")})))}}),vee:kind("gus",3,{play:async s=>{let c=crew(s,7),{all:all2,tell}=c,
u=s.u,d=s.side(200*u),spots2=await line3(s,c,62,()=>d,34),n=all2.length,lead=all2[n>>1],flock=[lead,...all2.filter(p=>p!==lead).sort((a2,b2)=>Math.abs(a2.x-lead.x)-Math.abs(b2.x-lead.
x))],v=lead.view,floor=lead.y,wing2=n>>1,high2=Math.max(v.y0+(58+wing2*20)*u,floor-150*u),out=(60+wing2*44)*u,slot=(i,k2)=>[-k2*Math.ceil(i/2)*44*u,(i%2?-1:1)*Math.ceil(i/2)*20*u];
s.says(lead,"Honk.",900,{as:"honk"}),await s.wait(700);let x=lead.x,y=floor-70*u,k=d,done2=!1,up=flock.map((p,i)=>tell(p,async q=>{await q.wait(i*240),await q.play("takeoff"),q.air=
!0,q.on="",q.loop("fly");let[x0,y0]=[q.x,q.y];await q.over(1100,t=>{let[a2,b2]=slot(i,k);q.x=lerp(x0,x+a2,ease(t)),q.y=lerp(y0,y+b2,ease(t))}),await q.every(()=>{let[a2,b2]=slot(i,
k);return q.x=x+a2,q.y=y+b2+Math.sin(now()/300+i)*1.5*u,q.dir=k,done2}),await q.over(900+i*160,((a2,b2)=>t=>{q.x=lerp(a2,spots2[all2.indexOf(q)],ease(t)),q.y=lerp(b2,floor,t*t)})(q.
x,q.y)),q.land(s.ground,q.x),await q.play("touchdown"),q.loop("idle")}));await s.wait(1500+n*240);let pass=async(from,to,y0,y1,dir)=>{k=dir;let ms=Math.abs(to-from)/u/165*1e3,said2=0;
await s.carry(ms,t=>{if(x=lerp(from,to,t),y=lerp(y0,y1,ease(t)),t*ms>300+said2*330&&x>v.x0&&x<v.x1){let p=flock[said2%n];s.sound("honk",{by:p,x:p.x,pitch:1.05-said2%n*.06,loud:.45}),
said2++}})},a=v.x0-out,b=v.x1+out;await pass(x,d>0?b:a,y,high2,d),await s.wait(120),await pass(d>0?b:a,d>0?a:b,high2,high2,-d),await s.wait(120),await pass(d>0?a:b,spots2[n>>1]-d*60*
u,high2,floor-80*u,d),done2=!0,await s.all(up),s.says(lead,"Honk.",1e3,{as:"honk"}),await s.wait(1200)}}),heist:kind("gus",4,{longest:9e4,play:async s=>{let c=crew(s,5),{all:all2,tell}=c,
u=s.u,g=s.ground,side=s.pet.x>(g.x0+g.x1)/2?1:-1,spots2=await line3(s,c,58,i=>i%2?1:-1,34),thief=side>0?all2.at(-1):all2[0],watch2=all2.filter(p=>p!==thief),end=side>0?g.x1-thief.half-
4*u:g.x0+thief.half+4*u,far=side>0?g.x0+thief.half+4*u:g.x1-thief.half-4*u;for(let d of[1,-1,1])all2.forEach((p,i)=>p.dir=i%2?d:-d),await s.wait(520);s.says(watch2[1],"Psst. Now.",
1100,{as:"mutter"}),await s.wait(900);let seen2=new Set,safe=!1;for(let[i,p]of watch2.entries())tell(p,x=>{let next=now()+i*300;return x.every(()=>(now()>next&&!seen2.has(x)&&(next=
now()+rnd4(700,1500),x.dir=-x.dir),safe))});let job=tell(thief,async x=>{await x.walk(end,"sneak"),await x.duck(),s.sound("rummage",{x:end,loud:.5}),s.sound("rustle",{x:end,loud:.5}),
x.item="gift",await x.wait(1200),await x.rise(),x.loop("carry",{rate:.01,item:"gift"}),await x.wait(500),await x.walk(far,"carry"),await x.duck(),x.item=null,await x.wait(700),s.sound(
"thump",{x:far,loud:.4}),await x.wait(900),await x.rise(),safe=!0},6e4);s.tick(()=>{if(safe)return!1;if(thief.player.id==="carry")for(let p of watch2)!seen2.has(p)&&Math.abs(p.x-thief.
x)<50*u&&(seen2.add(p),s.says(p,one(["Nice weather.","I saw nothing.","What goose?","La la la."]),1300,{as:"mutter"}),p.dir=-Math.sign(thief.x-p.x)||1);return!0}),await job,await s.
all([tell(thief,x=>x.walk(side>0?spots2[0]-58*u:spots2.at(-1)+58*u,"run")),...watch2.map(p=>tell(p,async x=>void(x.dir=-side)))]),await s.wait(300),s.says(thief,"What present?",1300,
{as:"honk"}),await s.all(all2.map((p,i)=>tell(p,x=>x.wait(i*140).then(()=>x.act("laugh"in x.pack.states?"laugh":"tickle")))))}}),wall:kind("brick",3,{play:async s=>{let c=crew(s,7),
{all:all2,tell}=c,u=s.u,n=all2.length,gap=37,low=Math.ceil((Math.sqrt(8*n+1)-1)/2),spots2=await line3(s,c,gap,()=>1,40),first=n-low>>1,base=all2.slice(first,first+low),rest=[...all2.
slice(0,first),...all2.slice(first+low)],floor=s.pet.y,step3=31*u,rows2=[base.map((p,i)=>[p,spots2[first+i]])];for(;rest.length;){let under3=rows2.at(-1),now_=rest.splice(0,Math.max(
1,under3.length-1));rows2.push(now_.map((p,i)=>[p,(under3[i][1]+(under3[i+1]||under3[i])[1])/2]))}let down2=!1,up=[];for(let[r,list3]of rows2.entries())if(r)for(let[p,x]of list3){let on2=!1;
for(up.push(tell(p,async q=>{await q.walk(clamp(x,...q.range()),"run").catch(()=>{}),await hop(q,x,floor-r*step3,22*u,560),q.dir=1,q.loop("stare"),on2=!0,await q.every(()=>down2),await q.
fall((x<(spots2[0]+spots2.at(-1))/2?-1:1)*rnd4(140,240),-rnd4(180,300)),q.loop("idle")}));!on2;)await s.wait(50);s.sound("clang",{by:p,x,loud:.5,pitch:.9+r*.1}),await s.wait(260)}for(let[
p]of rows2[0])p.loop("stare");await s.wait(500),s.says(rows2.at(-1)[0][0],"Solid.",1300),await s.wait(1900);let nose=s.pickOne("sneezes",base),ah=tell(nose,x=>x.play("sneeze",{rate:.8}));
await s.wait(900),down2=!0,s.sound("boom",{x:nose.x,loud:.6}),s.sound("clatter",{x:nose.x,loud:.7}),s.shake(4),s.react("ouch"),await s.all([ah,...up]);let again=[...all2].sort((p,q)=>p.
x-q.x),far=(n-1)/2*52*u+30*u,mid=clamp((spots2[0]+spots2.at(-1))/2,s.ground.x0+far,Math.max(s.ground.x0+far,s.ground.x1-far));await s.all(again.map((p,i)=>tell(p,x=>x.walk(clamp(mid+
(i-(n-1)/2)*52*u,...x.range())))));for(let p of all2)p.dir=Math.sign(nose.x-p.x)||1,p.loop("stare");await s.wait(900),s.says(nose,"Sorry.",1500,{as:"sad"}),await s.wait(1500)}}),shimmer:kind(
"rollo",3,{play:async s=>{let c=crew(s,7),{all:all2,tell}=c,u=s.u,n=all2.length,tints=["coral","amber","green","teal","blue","violet","pink"];await line3(s,c,72,i=>i<n/2?1:-1,40);let end=!1,
jumps=new Map(all2.map(p=>[p,[]]));for(let p of all2)tell(p,async x=>{x.loop("idle"),await x.every(()=>{let l=jumps.get(x),t=l.length?(now()-l[0].at)/l[0].ms:1;return x.lane=t<1?-l[0].
high*u*hill(t):0,l.length&&t>=1&&l.shift(),end}),x.lane=0});let tint=(p,colour3,i,ms,high2)=>{p.player.bare=colour3?{colour:colour3}:null,jumps.get(p).push({at:now(),ms,high:high2}),
s.sound("pop",{x:p.x,loud:.4,pitch:.8+i*.14})},gap=420,k=0;for(let round5=0;round5<7;round5++){let go=round5%2?[...all2].reverse():all2;for(let[i,p]of go.entries())tint(p,tints[k%tints.
length],i,340,9),await s.wait(gap);k++,gap*=.7,round5<3&&await s.wait(gap)}all2.forEach((p,i)=>tint(p,tints[Math.round(i/Math.max(1,n-1)*(tints.length-1))],i,620,20)),s.sound("tada",
{loud:.5});for(let p of all2)s.burst(p.x,p.y-p.high,["#ff7a6b","#ffb84d","#6fd08c","#5aa9f0","#b48cf2"],10,34*u,1.6*u);await s.wait(1900);for(let[i,p]of all2.entries())tint(p,null,
n-i,340,6),await s.wait(150);await s.wait(400),end=!0,await s.wait(60),await s.all(all2.map((p,i)=>tell(p,x=>x.wait(i*90).then(()=>x.act("laugh"in x.pack.states?"laugh":"tickle")))))}}),
street:kind("nook",3,{play:async s=>{let c=crew(s,8),{all:all2,tell}=c,u=s.u,n=all2.length;await line3(s,c,56,()=>1,30);let night3=!0,lit2=new Set,homes=all2.map(p=>tell(p,async x=>{
x.loop("evening",{lit:!1}),await x.every(()=>(x.player.bare={lit:lit2.has(x)},!night3)),x.player.bare=null},6e4));s.shade(.6),s.sound("cricket",{loud:.4});let click=(p,on2)=>{on2?lit2.
add(p):lit2.delete(p),s.sound("click",{by:p,x:p.x,loud:.6,pitch:on2?1.1:.9})};await s.wait(1300);for(let p of all2)click(p,!0),await s.wait(480);await s.wait(700);let last=s.pickOne(
"last",all2);s.says(all2[0],"Evening.",1200,{as:"hm"}),await s.wait(1300),s.says(all2.at(-1),"Evening.",1200,{as:"hm"}),await s.wait(1500),s.sound("yawn",{by:all2[n>>1],x:all2[n>>1].
x}),await s.wait(900);for(let p of all2)p!==last&&(click(p,!1),await s.wait(520));s.sound("cricket",{loud:.4}),await s.wait(1600),s.says(all2.find(p=>p!==last),"Psst. Your light.",
1500,{as:"grumble"}),await s.wait(1700),click(last,!1),await s.wait(1300),s.shade(0),night3=!1,await s.all(homes),await s.all(all2.map((p,i)=>tell(p,x=>x.wait(i*120).then(()=>x.act(
"waking")))))}}),tempest:kind("nimbo",3,{play:async s=>{let c=crew(s,6),{all:all2,tell}=c,u=s.u,n=all2.length,spots2=await line3(s,c,62,()=>1,40),mid=(spots2[0]+spots2.at(-1))/2,floor=s.
pet.y,v=s.pet.view,high2=Math.min(96,(floor-v.y0)/u-62),phase="up",mad=!1,fly2=all2.map((p,i)=>tell(p,async x=>{let off2=(i-(n-1)/2)*27*u,lift=(i%2?12:0)*u;x.row=i%2?1:2,x.air=!0,x.
on="",x.loop("pour"),s.sound("wisp",{by:x,x:x.x,loud:.5}),await x.over(1500+i*120,((a,b)=>t=>{x.x=lerp(a,mid+off2,ease(t)),x.y=lerp(b,floor-high2*u-lift,ease(t))})(x.x,x.y)),await x.
every(()=>{let w=now()/420;return x.x=mid+off2+Math.sin(w)*2*u,x.y=floor-high2*u-lift+Math.sin(w*1.3+i)*1.2*u,mad!==(x.player.id==="storm")&&x.loop(mad?"storm":"pour",{high:!0}),phase===
"down"}),x.loop("pour"),await x.over(1300+i*120,((a,b)=>t=>{x.x=lerp(a,spots2[i],ease(t)),x.y=lerp(b,floor,ease(t))})(x.x,x.y)),x.land(s.ground,x.x),x.row=0,x.loop("idle")},6e4));await s.
wait(1900+n*120),s.shade(.35);let wide3=Math.max(150*u,(spots2.at(-1)-spots2[0])*1.1),rain=k=>{for(let i=0;i<k;i++)s.bit(mid+rnd4(-.5,.5)*wide3,floor-(high2+rnd4(0,10))*u,{color:one(
["#7fc4ff","#a8dcff","#5aa6ee"]),size:1.6*u,to:[[-6*u,high2*u,.9]],ms:rnd4(420,640),easing:"ease-in"})};s.sound("rain",{by:s.pet,x:mid,loud:.6});for(let i=0;i<9;i++)rain(3+i*1.5),await s.
wait(150);s.react("warn"),mad=!0;for(let i=0;i<3;i++){let x0=mid+rnd4(-.35,.35)*wide3,bolt=s.prop(zigzag(Math.round(high2)-4),x0,floor);s.sound("zap",{by:s.pet,x:x0,loud:.6}),s.burst(
x0,floor-2*u,["#fff3a8","#ffd84d"],8,16*u,1.4*u),rain(8),await s.wait(170),bolt.away(120),await s.wait(230),s.sound("thunder",{by:s.pet,x:x0,loud:.7}),s.shake(3),s.react("ouch",{most:2});
for(let j=0;j<7;j++)rain(15),await s.wait(130)}mad=!1;for(let i=8;i>0;i--)rain(i),await s.wait(150);s.shade(0),phase="down",await s.all(fly2),s.sound("tada",{loud:.4}),await s.all(
all2.map((p,i)=>tell(p,x=>x.wait(i*110).then(()=>x.act("party",{rate:1.2})))))}}),fountains:kind("moby",3,{play:async s=>{let c=crew(s,6),{all:all2,tell}=c,n=all2.length;await line3(
s,c,78,()=>s.pet.dir,44),s.sound("fanfare",{loud:.4}),await s.wait(900);let blow=(p,rate=1.25)=>tell(p,x=>x.play("spout",{at:10,rate}).then(()=>x.loop("idle"))),turn2=async(list3,ms,rate)=>{
let l=[];for(let[i,p]of list3.entries())l.push(blow(p,rate)),i<list3.length-1&&await s.wait(ms);await s.all(l)};await turn2(all2,520,1.3),await turn2([...all2].reverse(),380,1.5);let mid=(n-
1)/2,far=[...new Set(all2.map((_,i)=>Math.abs(i-mid)))].sort((a,b)=>b-a);for(let k of far){let l=all2.filter((_,i)=>Math.abs(i-mid)===k).map(p=>blow(p,1.7));await s.wait(1250),k===
far.at(-1)&&await s.all(l)}s.sound("drumroll",{loud:.4}),await s.wait(900);let big=all2.map(p=>tell(p,x=>x.play("spout",{at:10,rate:.8,big:1.45}).then(()=>x.loop("idle"))));await s.
wait(500),s.sound("tada",{loud:.6}),s.react("gotcha"),await s.all(big),await s.all(all2.map((p,i)=>tell(p,x=>x.wait(i*90).then(()=>x.act("party",{rate:1.2})))))}}),taller:kind("cob\
ble",2,{longest:9e4,play:async s=>{let c=crew(s,4),{all:all2,tell}=c,n=all2.length,half=Math.ceil(n/2);await line3(s,c,58,i=>i<half?1:-1,34),s.shade(.5);let teller2=null,big=0,over5=!1,
fire=all2[half-1],sits=all2.map(p=>tell(p,async x=>{x.player.bare={hush:!0,cold:x!==fire},x.loop("tale"),await x.every(()=>{let hush=teller2!==x;return(x.player.bare?.hush!==hush||
x.player.bare?.big!==big)&&(x.player.bare={hush,big,cold:x!==fire}),over5}),x.player.bare=null},8e4));s.sound("fire",{x:fire.x,loud:.5}),await s.wait(1500);for(let i=0;i<4;i++)teller2=
all2[i%n],big=i,s.says(teller2,["I met a dragon once. THIS big.","Mine was as big as a house.","Mine ate the house.","Mine ate yours."][i],2300,{as:i%2?"grunt":"hello",pitch:1-i*.05}),
await s.wait(2700);teller2=null,await s.wait(1300),s.says(all2[0],"It was a small house.",2e3,{as:"mutter"}),await s.wait(2300),s.shade(0),over5=!0,await s.all(sits),await s.all(all2.
map((p,i)=>tell(p,x=>x.wait(i*100).then(()=>x.act("laugh"in x.pack.states?"laugh":"tickle")))))}})};var rnd5=(a,b)=>a+Math.random()*(b-a),has4=(p,state)=>!!p.pack.states[state],heavy2=p=>p.pack.heavy||0;var runs2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,sneaks=p=>p.pack.moves.sneak||p.pack.moves.walk,beside2=(p,q,k=.95)=>(p.half+q.half)*k,face5=(p,x)=>{p.dir=x<p.x?
-1:1},grumble=p=>p.act(has4(p,"snubbed")?"snubbed":"failed",{rate:1.2}),innocent=async(s,p,away2,ms)=>{p.dir=away2,p.loop(p.pick("quiet"));for(let t=0;t<ms;t+=380)s.bit(p.x+p.dir*p.
half*.8,p.y-p.high,{text:one(["♪","♫"]),color:one(["#ffd45e","#6cc4ec","#ff7f8f"]),size:12+4*s.u,ms:1e3,to:[[p.dir*6*s.u,-12*s.u,1],[p.dir*14*s.u,-28*s.u,0]]}),await s.wait(Math.
min(380,ms-t))},roomy=(q,[a,b])=>q.x-a>b-q.x?-1:1,PESKY={block:{lead:p=>has4(p,"block")&&!!p.pack.pranks?.block,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.
range();if(!g)return;let d=q.x<p.x?1:-1,room2=Math.min((b-a)/2,130*u),x0=clamp(p.x,a+room2,b-room2),start=x0-d*room2,gap=q.half+30*u;aside(s,Math.min(start-d*q.half,x0+d*room2),Math.
max(start-d*q.half,x0+d*room2));let near3=x0-d*(gap+44*u),ready=g.do(x=>come(x,s,clamp(x.x,Math.min(start,near3),Math.max(start,near3))));if(await s.walk(x0,"run"),p.dir=-d,p.loop(
p.pick("quiet")),await s._(ready),await s._(g.do(x=>x.walk(x0-d*(gap+22*u)))),p.loop(p.pick("block")),await s._(g.do(x=>x.walk(x0-d*gap))),!g.here)return;if(g.do(x=>(x.dir=d,x.loop(
x.pick("waiting")))),await s.wait(900),s.say("No.",1400),await s.wait(1200),heavy2(q)>heavy2(p)){let far=x0+d*Math.max(0,room2-p.half),m={...q.pack.moves.walk,rate:.7};p.loop(has4(
p,"unmoved")?p.pick("unmoved"):p.idle());let going=!0,goes=g.do(x=>x.stride(far-d*beside2(p,q,1.12),m).then(()=>going=!1),12e3);await s._(until2(p,()=>(p.x=clamp(d>0?Math.max(p.x,q.
x+beside2(p,q,1.12)):Math.min(p.x,q.x-beside2(p,q,1.12)),a,b),Math.random()<.25&&s.bit(p.x+d*p.half*.6,p.y,{color:"#cfc8d4",size:3*u,to:[[d*8*u,-6*u,0]],ms:400}),!going||!g.here),12e3)),
await s._(goes),g.do(x=>x.act("done",{rate:1.3})),await s._(p.act("failed"));return}let tall=p.pack.anims.tall?"tall":p.pick("block"),crouch=g.do(async x=>{await x.walk(x0-d*(gap+26*
u)),x.dir=d,x.loop(x.idle()),await x.wait(450)});if(await s._(crouch),!g.here)return;let grown=s.play(tall),hits2=g.do(async x=>{await x.wait(260);let xa=x.x,ya=x.y;x.air=!0,x.on="",
x.loop(x.pick("leap")),await x.over(430,t=>{x.x=lerp(xa,x0-d*beside2(p,q,.8),t),x.y=ya-46*u*Math.sin(t*Math.PI/2)}),s.burst(x.x+d*x.half/2,x.y-x.high/2,["#ffd45e","#ffffff"],10,34*
u,2*u),x.on=s.ground.key,await x.fall(-d*150,-120,s.ground.key),await x.act("failed",{rate:1.2})},14e3);await s._(grown),p.dir=-d,p.loop(p.pick("block")),await s._(hits2),g.here&&g.
do(x=>x.walk(start-d*40*u)),await s.wait(700),await s.walk(x0+d*rnd5(50,110)*u)}},unplug:{lead:p=>has4(p,"snip")&&!!p.pack.pranks?.unplug,with:p=>!!p.pack.charges,mood:-2,play:async(s,q)=>{
let p=s.pet,u=s.u,C2=q.pack.charges,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;let d=roomy(q,[a,b]),bank=C2.at*q.cell,spot2=bank+30*u,lurk=spot2+40*u,x0=clamp(q.x,d>0?a:Math.min(
b,a+lurk),d>0?Math.max(a,b-lurk):b);aside(s,Math.min(x0-d*q.half,x0+d*lurk),Math.max(x0-d*q.half,x0+d*lurk));let rate=.8,at4=f=>f/q.pack.fps(C2.play)/rate*1e3,snip=p.pick("snip"),to=clamp(
x0+d*lurk,a,b),t0=0,off2=!1,full2=!1,charging=g.do(async x=>{if(x.key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=d,x.loop(x.idle()),await until2(x,()=>Math.abs(p.x-to)<
70*u&&!p.air,6e3),t0=now(),x.play(C2.play,{rate}),await until2(x,()=>off2||now()-t0>at4(C2.to),2e4),!off2){full2=!0;return}await x.play(C2.cut,{skip:!0,rate:1.6}),face5(x,p.x)},4e4);
if(Math.abs(p.x-to)>5&&((p.x-q.x)*d<0?await s.jump(s.ground,to,{high:q.high+20*u}):await s.walk(to,"run")),await s._(until2(p,()=>t0||!g.here,9e3)),!g.here)return;let near3=1600;await innocent(
s,p,d,Math.max(400,at4(C2.from)-(now()-t0)-near3)),p.dir=-d,p.loop(sneaks(p).id,{rate:2});let[from,close]=[p.x,clamp(x0+d*spot2,a,b)];await s.carry(near3,t=>p.x=lerp(from,close,t)),
p.loop(p.idle()),await s._(until2(p,()=>now()-t0>at4(C2.from+4),3e3));let done2=s.play(snip);if(await s.wait(17/p.pack.fps(snip)*1e3),!g.here)return;if(full2){await s._(done2),await s.
_(grumble(p));return}off2=!0;let picture6=q.pack.thing(C2.item),it=s.prop(picture6,x0+d*bank,s.ground.y,"pxm-front"),place2=(x,y,tilt=0)=>{it.el.style.transformOrigin="50% 100%",it.
el.style.transform=`translate(${crisp(x-picture6.w*u/2)}px,${crisp(y-picture6.h*u)}px) rotate(${tilt}rad) scaleX(${q.pack.faces*d})`},by=null,held2=0,here=[x0+d*bank,s.ground.y],rest=[
...here];place2(...here),s.tick(()=>{if(by){carried(it.el,by),held2=Math.min(1,held2+.05);let k=ease(held2);here=[lerp(rest[0],by.x+by.dir*(by.half+5*u),k),lerp(rest[1],by.y-by.pack.
body.h*by.cell*.2,k)]}return place2(...here),!0}),s.burst(x0+d*(bank-10*u),s.ground.y-5*u,["#ffe168","#ffffff"],12,30*u,2*u),await s._(done2);let got=s.play(snip,{rate:1.3});if(await s.
wait(24/p.pack.fps(snip)/1.3*1e3),by=p,await s._(got),await s._(p.stride(clamp(x0+d*(lurk+30*u),a,b),{...p.pack.moves.walk,rate:1.5})),p.dir=-d,p.loop(p.idle()),await s._(charging),
!g.here)return it.away();await s._(g.do(async x=>{await x.walk(p.x-d*(beside2(p,x)+34*u),"run"),face5(x,p.x),await x.act(has4(x,"shout")?"shout":"kick",{rate:1.2}),x.loop(x.pick("w\
aiting"))})),s.say("It was blinking.",1700),await s.wait(1400);let end=[q.x+d*q.apart(C2.item),s.ground.y];s.play(snip,{rate:1.6}),await s.wait(14/p.pack.fps(snip)/1.6*1e3),by=null;
let start=[...here];await s.carry(480,t=>{here=[lerp(start[0],end[0],t),lerp(start[1],end[1],t)-34*u*hill(t)]}),await s._(g.do(async x=>{face5(x,end[0]);let id3=x.pick("take"),up=x.
play(id3,{item:C2.item});await x.wait(60),it.away(0),await up})),g.do(x=>grumble(x)),await s._(p.act("done"))}},soak:{lead:p=>has4(p,"pour")&&!!p.pack.pranks?.soak,mood:-2,play:async(s,q)=>{
let p=s.pet,u=s.u,[g]=s.invite(!0,q),likes=!!q.pack.loves?.includes("rain"),stays=likes||has4(q,"wet");if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let[a,b]=q.
range();stays&&aside(s,q.x-q.half,q.x+q.half);let wet=!1,soaked=!1,over5=!1,under3=g.do(async x=>{if(x.loop(x.idle()),await until2(x,()=>wet||over5,8e3),await x.wait(500),likes){x.
loop(x.pick("party")),await until2(x,()=>over5,12e3);return}if(stays){x.loop(x.pick("unmoved"in x.pack.states?"unmoved":"quiet")),await x.wait(1500),await x.act("wet"),soaked=!0;return}
await x.act("scared",{rate:1.4});let d=roomy(x,[a,b]);for(let i=0;i<2;i++,d=-d)await x.stride(clamp(x.x+d*rnd5(130,190)*u,a,b),runs2(x)),x.loop(x.pick("quiet")),await x.wait(700);soaked=
!0,await x.act("failed",{rate:1.1})},3e4),top=()=>Math.max(p.high+4*u,q.y-q.high-20*u),[xa,ya]=[p.x,p.y];face5(p,q.x),p.air=!0,p.on="",p.loop(p.pack.moves.fly?.id||p.pick("leap")),
await s.carry(1100,t=>{let k=ease(t);p.x=lerp(xa,q.x,k),p.y=lerp(ya,top(),Math.min(1,k*1.25))}),p.loop(p.pick("pour")),s.every(45,()=>{if(!wet||over5)return;let x=p.x+rnd5(-.7,.7)*
p.half,on2=Math.abs(x-q.x)<q.half*.9,y1=on2&&!q.air?q.y-q.high*rnd5(.75,.95):s.ground.y;s.bit(x,p.y-2*u,{color:one(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*u,ms:330,to:[[0,y1-p.y,1]],
easing:"ease-in"}),Math.random()<.4&&s.bit(x,y1,{color:"#c8ecff",size:1.6*u,delay:330,ms:220,to:[[rnd5(-6,6)*u,-5*u,0]]})}),wet=!0;let t0=now(),most=likes?3600:15e3;await s._(p.each(
n=>(p.x+=(q.x-p.x)*(1-.86**Math.min(n,4)),p.y+=(top()-p.y)*.12,!g.here||now()-t0>most||soaked&&now()-t0>2600))),likes||await s.wait(500),over5=!0;let side=roomy(q,[a,b]),[xb,yb,xc]=[
p.x,p.y,clamp(q.x+side*beside2(p,q,1.4),a,b)];p.dir=side,p.loop(p.pack.moves.fly?.id||p.pick("leap")),await s.carry(800,t=>{p.x=lerp(xb,xc,Math.min(1,ease(t)*1.3)),p.y=lerp(yb,s.ground.
y,ease(t)**2)}),p.land(s.ground,xc),p.loop(p.idle()),face5(p,q.x),likes?(g.do(x=>(face5(x,p.x),x.act("done"))),await s.wait(600),await s._(grumble(p))):(g.do(x=>(face5(x,p.x),grumble(
x))),await s._(p.act("done"))),await s._(under3)}},shock:{lead:p=>!!p.pack.pranks?.shock&&has4(p,"kick"),mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();
if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let near3=p.x<q.x?-1:1,reach3=q.half*.6+40*u,side=q.x+near3*reach3<a||q.x+near3*reach3>b?-near3:near3,spot2=clamp(
q.x+side*reach3,a,b);aside(s,Math.min(q.x-side*q.half,spot2+side*60*u),Math.max(q.x-side*q.half,spot2+side*60*u)),g.do(x=>(x.dir=-side,x.loop(x.idle()))),side!==near3?await s.jump(
s.ground,clamp(spot2+side*60*u,a,b),{high:q.high+20*u}):await s.walk(clamp(spot2+side*60*u,a,b)),p.dir=side,s.every(170,()=>{on2&&s.bit(p.x+rnd5(-1,1)*p.half,p.y-rnd5(.2,1)*p.high,
{color:one(["#ffe168","#ffffff"]),size:2*u,ms:260,to:[[rnd5(-7,7)*u,rnd5(-7,7)*u,0]]})});let on2=!0;await s.play(p.pack.anims.fluff?"fluff":p.pick("tickle"),{rate:2.2}),await s._(p.
stride(spot2,{...sneaks(p),rate:1.8})),face5(p,q.x);let met=g.do(async x=>{face5(x,p.x),await x.act("hello",{rate:1.4})});await s._(met);let zap=async()=>{let id3=p.pick("kick"),hit=s.
play(id3);return await s.wait(13/p.pack.fps(id3)*1e3),hit},first=zap();if(await s.wait(13/p.pack.fps(p.pick("kick"))*1e3),on2=!1,!g.here)return;if(q.pack.insulated){g.do(x=>x.loop(
has4(x,"unmoved")?x.pick("unmoved"):x.pick("quiet"))),await s._(first),await s.wait(700),await s._(zap()),await s.wait(900),p.loop(p.pick("thinking")),await s.wait(1100),s.burst(p.
x,p.y-p.high*.4,["#ffe168","#ffffff"],18,44*u,2*u),await s._(p.fall(0,-520)),await s._(p.act("failed",{rate:1.1}));return}s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],18,48*u,2*
u);let hurt=g.do(async x=>{await x.fall(-side*60,-640),await x.act("scared",{rate:1.3}),face5(x,p.x),await grumble(x)},14e3);await s._(first),await s._(p.act("done",{rate:1.1})),p.
loop(p.idle()),await s._(hurt)}},behind:{lead:p=>heavy2(p)<.5,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==p.key&&await s._(g.
do(x=>x.jump(p.ground,x.x)));let gap=q.half+Math.max(p.half,p.reach)+10*u,mid=clamp(q.x,a+gap,Math.max(a+gap,b-gap)),side=p.x<mid?-1:1;aside(s,mid-gap-p.half,mid+gap+p.half),await s.
_(g.do(async x=>{await x.walk(mid),x.dir=-side,x.loop(x.idle())})),await s.walk(clamp(mid+side*(gap+30*u),a,b)),await s._(p.stride(clamp(mid+side*gap,a,b),{...sneaks(p),rate:1.6}));
for(let i=0;i<3&&g.here;i++){face5(p,q.x),p.loop(p.idle()),await s.wait(450);let from=p.x,tap=s.carry(420,t=>p.x=from-side*14*u*hill(t));await s.wait(200);let x=q.x+side*q.half*.7;
if(s.burst(x,q.y-q.pack.body.h*q.cell*.5,["#ffffff"],5,14*u,2*u),i===2){g.do(z=>(z.dir=side,z.loop(z.pick(has4(z,"unmoved")?"unmoved":"quiet")))),await s._(tap);break}await s._(tap);
let back3=side;g.do(async z=>{z.loop(z.idle()),await z.wait(330),z.dir=back3,s.says(z,"?",1e3),z.loop(z.pick("thinking"))}),await s.jump(s.ground,clamp(mid-side*gap,a,b),{high:q.high+
14*u}),side=-side,await innocent(s,p,side,900)}g.here&&(p.dir=-side,s.says(p,"!",1e3),await s._(p.act("scared",{rate:1.3})),g.do(async x=>{await x.act(has4(x,"shout")?"shout":"kick",
{rate:1.3}),await x.act("done",{rate:1.3})}),await s.wait(500),await s._(p.stride(clamp(p.x+side*120*u,a,b),runs2(p))),await s._(p.act("done",{rate:1.2})))}},shove:{lead:()=>!0,mood:-2,
play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let d=roomy(q,[a,b]),far=Math.min(132*u,
Math.abs((d>0?b:a)-q.x)-p.half),gap=beside2(p,q,1.04),solid=heavy2(q)>heavy2(p)+.2,x0=clamp(q.x,a+(d>0?gap:0),b-(d>0?0:gap));aside(s,Math.min(x0-d*(gap+p.half),x0+d*(far+gap)),Math.
max(x0-d*(gap+p.half),x0+d*(far+gap))),await s._(g.do(async x=>{await x.walk(x0),x.dir=d,x.loop(x.idle())}));let at4=()=>q.x-d*gap;(q.x-p.x)*d<0?await s.jump(s.ground,at4(),{high:q.
high+16*u}):await s.walk(at4());let push=async(ms,way)=>{let from=q.x;p.dir=d,p.loop(p.pack.moves.walk.id,{rate:1.2}),await s.carry(ms,t=>{g.here&&(q.x=clamp(from+d*way*ease(t),a,b),
p.x=clamp(at4(),a,b),Math.random()<.3&&s.bit(way?q.x+d*q.half*.7:p.x-d*p.half*.6,p.y,{color:"#cfc8d4",size:3*u,ms:380,to:[[-d*8*u,-7*u,0]]}))})};if(solid){g.do(x=>x.loop(x.pick(has4(
x,"unmoved")?"unmoved":"quiet"))),await push(1700,0),g.do(x=>(x.dir=-d,x.loop(x.pick("quiet")))),p.loop(p.pick("quiet")),await s.wait(900),await push(1300,0),await s._(p.act("faile\
d")),g.do(x=>x.act("done",{rate:1.3})),await s.wait(1200);return}for(let i=0;i<2&&g.here;i++)await push(700,far/3),g.do(async x=>{await x.wait(250),x.dir=-d,i&&s.says(x,"?",1e3),x.
loop(x.pick("quiet")),await x.wait(1e3),x.dir=d,x.loop(x.idle())}),await s._(p.stride(clamp(p.x-d*30*u,a,b),{...p.pack.moves.walk,rate:1.6})),await innocent(s,p,-d,900),await s._(p.
stride(clamp(at4(),a,b),{...sneaks(p),rate:2}));if(!g.here)return;let over5=g.do(async x=>{await x.jump(s.ground,clamp(p.x-d*beside2(p,x,1.3),a,b),{high:p.high+18*u}),face5(x,p.x),
x.loop(x.idle())});await s.wait(180);let x1=p.x;s.carry(700,t=>p.x=clamp(x1+d*54*u*ease(t),a,b)),p.dir=d,await s._(p.act("slip")),await s._(over5),g.do(x=>x.act("done",{rate:1.1})),
await s._(grumble(p))}}};var rnd6=(a,b)=>a+Math.random()*(b-a),has5=(p,state)=>!!p.pack.states[state],runs3=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,secs2=(p,id3)=>p.pack.total(id3)/p.pack.
fps(id3),near=(p,q,k=1)=>(p.half+q.half)*k,face6=(p,x)=>{p.dir=x<p.x?-1:1},sulk=p=>p.act(has5(p,"snubbed")?"snubbed":"failed",{rate:1.2}),roomy2=(p,x=p.x)=>{let[a,b]=p.range();return x-
a>b-x?-1:1},stage=(p,q,gap,to=0)=>{let[a,b]=p.range(),side=to||roomy2(p),free2=Math.max(0,b-a-gap)/2,[lo,hi]=side>0?[a,Math.max(a,b-gap)]:[Math.min(b,a+gap),b],edge3=Math.min(free2,
60*p.world.unit);return[side,clamp(p.x,lo+Math.min(edge3,(hi-lo)/2),hi-Math.min(edge3,(hi-lo)/2))]},says=(s,x,y,text4,color="#ffd23f",size2=15,ms=900)=>s.bit(x,y,{text:text4,color,
size:size2,ms,to:[[0,-8,1],[0,-10,1],[0,-14,0]]}),over2=p=>[p.x,p.y-p.high-14*p.world.unit],poof=(s,x,y,size2=1,colours=["#ffffff","#e4d3ff","#b496f5"])=>{s.world.sounds.effect("po\
p",{x});for(let i=0;i<22;i++)s.bit(x+rnd6(-9,9)*s.u*size2,y+rnd6(-9,9)*s.u*size2,{color:one(colours),size:rnd6(4,9)*s.u,ms:rnd6(420,800),to:[[rnd6(-20,20)*s.u*size2,rnd6(-22,8)*s.u*
size2,0]]})},piece2=(s,pic2,by,k=by.cell)=>{let p=s.prop(pic2,-999,-999,"",{cell:k}),it={x:-999,y:-999,turn:0,flip:!1,over:!1,size:1,by,pic:pic2,k,el:p.el,away:ms=>(it.gone=!0,p.away(
ms))};return s.tick(()=>it.gone?!1:(it.follow?.(),it.by&&carried(p.el,it.by),p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(it.x-pic2.w*k/2)}px,${crisp(
it.y-pic2.h*k)}px) rotate(${it.turn}rad) scale(${it.flip?-it.size:it.size},${it.size})${it.over?" translateY(-100%) scaleY(-1)":""}`,!0)),it},bounds2=(P,l)=>{let[x0,y0,x1,y1]=[P.W,
P.H,0,0];for(let px of l)px.forEach((c,i)=>{if(!c)return;let x=i%P.W,y=Math.floor(i/P.W);[x0,y0,x1,y1]=[Math.min(x0,x),Math.min(y0,y),Math.max(x1,x),Math.max(y1,y)]});return[x0,y0,
x1-x0+1,y1-y0+1]},release=(s,p)=>{let P=p.pack,{id:id3,without:bare}=P.rider,dress=P.dress(p.wears,p.colour),base={...dress,shadow:!1},idle2=P.states.idle[0],a=P.draw(idle2,0,base),
b=P.draw(idle2,0,{...base,[bare]:1}),[hx,hy,hw,hh]=bounds2(P,[a.map((c,i)=>c!==b[i]&&(c||b[i]))]),[x0,y0,w,h]=bounds2(P,[0,2,4].flatMap(f=>[P.draw(id3,f,{...base,fly:1}),P.draw(id3,
f,{...base,open:1,eye:"mad"})])),cut4=o=>P.draw(id3,Math.floor(now()/60),{...base,...o}).filter((_,i)=>{let x=i%P.W,y=Math.floor(i/P.W);return x>=x0&&x<x0+w&&y>=y0&&y<y0+h}),home=()=>[
p.x+facing(p)*(hx+hw/2-P.feet.x)*p.cell,p.y-(P.feet.y-hy-hh)*p.cell],it=piece2(s,{w,h,px:cut4({})},p),way=P.faces||1;Object.assign(it,{dir:p.dir,fly:0,eye:"open",open:0}),[it.x,it.
y]=home();let wear=on2=>{p.player.dress=on2?{...P.dress(p.wears,p.colour),[bare]:1}:P.dress(p.wears,p.colour),p.player.redraw=!0};wear(!0),s.risks.push(()=>wear(!1));let last="";return s.
tick(()=>{if(it.gone)return!1;it.flip=it.dir!==way;let key=[it.fly&&Math.floor(now()/60),it.eye,it.open].join();return key!==last&&(last=key,paint(it.el,w,h,cut4({fly:it.fly,eye:it.
eye,open:it.open}))),!0}),it.to=async(to,ms=500,high2=14)=>{ms>250&&s.sound("flap",{x:it.x,loud:.5});let at4=typeof to=="function"?to:()=>to,[xa,ya]=[it.x,it.y];it.fly=1,Math.abs(at4()[0]-
xa)>4&&(it.dir=at4()[0]<xa?-1:1),await s.carry(ms,t=>{let[x,y]=at4(),k=ease(t);it.x=lerp(xa,x,k),it.y=lerp(ya,y,k)-high2*s.u*hill(t)})},it.tweet=(text4="TWEET!")=>{it.open=1,s.sound(
text4==="♪"?"song":"alarm",{x:it.x,by:p}),text4==="Mine!"?s.says({get x(){return it.x},get y(){return it.y-h*p.cell}},text4,1100):says(s,it.x,it.y-h*p.cell-6*s.u,text4),s.wait(420).
then(()=>it.open=0)},it.back=async()=>{it.eye="open",await it.to(home,700,22),wear(!1),it.away(0)},it},peck=async(s,bird,at4,d)=>{let[x,y]=at4();bird.dir=d,bird.eye="mad",await bird.
to([x-d*16*s.u,y-8*s.u],200,0),bird.dir=d,await bird.to(at4,110,0),s.world.sounds.effect("knock",{x}),s.burst(x+d*5*s.u,y-6*s.u,["#ffd23f","#ffffff"],7,16*s.u,2*s.u)},hatted=q=>{let on2=q.
wears;(!single(q)||!headOf(q))&&(on2=one(hatsOf(q)));let bare=without(q,on2);return{on:on2,bare,hat:hatPic(q,on2,bare),wear:x=>q.costume(x===q.wears?void 0:x)}},headAt=(q,hat)=>[q.
x+facing(q)*hat.dx*q.cell,q.y-hat.dy*q.cell],CARROT=sketch({o:"#5a2410",a:"#ff9a3d",b:"#e8702a",c:"#ffc27a"},".....oooo","..oooaaab","ooaacabab","oaaaababb",".oobaaabb","...oooooo"),
SPARKS=["#ffe168","#ff9a3d","#ffffff","#c39bff"],SPELLS={tiny:async(s,x)=>{s.sound("slide",{x:x.x});for(let k of[.7,1.1,.5,.8,.36])x.size=k,await x.wait(90);return x.act("scared",{
rate:1.4}).then(()=>x.size<1&&x.loop(x.pick("scared"))),async()=>{s.sound("whistle",{x:x.x});for(let k of[.6,.45,.85,.7,1.15,1])x.size=k,await x.wait(80)}},float:async(s,x)=>{let y0=x.
y;x.air=!0,x.on="",x.loop(x.pick("scared")),s.sound("ufo",{x:x.x});let up=0,on2=!0;x.over(900,t=>up=ease(t));let t0=now();return x.every(()=>(on2&&(x.y=y0-up*(46+5*Math.sin((now()-
t0)/330))*s.u),!on2)),await x.wait(900),async()=>{on2=!1,await x.fall(0,0)}},carrot:async(s,x)=>{let it=piece2(s,CARROT,x,s.u*1.15);return it.follow=()=>{let[a,b]=mouth(x);it.flip=
x.dir>0,it.x=a+x.dir*5*s.u,it.y=b},it.size=0,s.sound("boing",{x:x.x}),await x.over(260,t=>it.size=1.5*hill(t*.7)),it.size=1.2,x.act("scared",{rate:1.4}).then(()=>x.loop(x.pick("thi\
nking"))),async()=>it.away(0)}},MISCHIEF={peck:{lead:p=>!!p.pack.pranks?.peck&&!!p.pack.rider,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.
range(),side=q.x<p.x?-1:1,room2=near(p,q,1.3),x0=clamp(p.x,a+(side<0?room2:0),Math.max(a,b-(side>0?room2:0)));aside(s,x0-p.half-(side<0?q.half*2:0),x0+p.half+(side>0?q.half*2:0));let comes=g.
do(async x=>{await come(x,s,clamp(x0+side*room2,...x.range()),"walk"),face6(x,x0),await x.act("hello",{rate:1.3}),x.loop(x.pick("quiet"))});await s.walk(x0),face6(p,q.x),p.loop("id\
le"in p.pack.anims?"idle":p.idle()),await s._(comes);let bird=release(s,p),head=()=>[q.x-Math.sign(q.x-bird.x||1)*q.half*.5,q.y-q.high*.8];bird.eye="mad",await bird.to([bird.x,bird.
y-16*u],350,0),await bird.to([q.x-side*(q.half+12*u),q.y-q.high*.95],420,6),bird.dir=side,bird.tweet(),await s.wait(900),bird.tweet(),await s.wait(700),s.eyes=()=>q.x,s.react("noti\
ce"),await peck(s,bird,head,side),g.do(x=>x.loop(x.pick("scared"))),await peck(s,bird,head,side);let run2=!0,flees=g.do(async x=>{let d=side;for(let i=0;i<3;i++){let[c,e]=x.range(),
to=d>0?e:c;i&&await x.jump(x.ground,clamp(x.x+d*70*u,c,e),{high:34*u}),(p.x-x.x)*d>0&&(await x.stride(p.x-d*near(p,x,1.25),runs3(x)),await x.jump(x.ground,clamp(p.x+d*near(p,x,1.25),
c,e),{high:p.high+16*u})),await x.stride(to,runs3(x)),d=-d}face6(x,p.x),x.loop(x.pick("scared"))},22e3);flees.then(()=>run2=!1),bird.fly=1;let next=now()+300,goes=()=>[q.x-q.dir*(q.
half*.6+7*u),q.y-q.high*.95];s.tick(()=>{if(!run2)return!1;let[x,y]=goes(),k=.16;return bird.dir=q.x<bird.x?-1:1,bird.x+=(x-bird.x)*k,bird.y+=(y+Math.sin(now()/70)*4*u-bird.y)*k,now()>
next&&Math.abs(x-bird.x)<26*u&&(next=now()+620,s.world.sounds.effect("knock",{x:bird.x}),s.burst(bird.x+bird.dir*8*u,bird.y-4*u,["#ffd23f","#ffffff"],6,16*u,2*u),Math.random()<.3&&
bird.tweet()),!0}),s.passes=!0,await s._(flees),s.passes=!1,s.react("laugh");let top=crownOf(q);await bird.to(top,420,12),bird.follow=()=>[bird.x,bird.y]=top(),bird.fly=0,bird.eye=
"happy";for(let i=0;i<3;i++)bird.tweet("♪"),await s.wait(520);s.says(p,"?",1300);for(let d of[-1,1])p.dir=d,p.loop(p.pick("quiet")),await s.wait(480);face6(p,q.x),s.says(p,"!",1e3),
await s.wait(650),await s.walk(q.x-Math.sign(q.x-p.x)*near(p,q,1.02),"run"),face6(p,q.x),g.do(x=>(face6(x,p.x),x.loop(x.pick("quiet")))),p.act("tap",{rate:1.2}),await s.wait(900),s.
says(p,"Sorry!",1400),await s.wait(900),bird.follow=null,await bird.back(),p.loop(p.idle()),await s._(g.do(x=>x.act("tap",{rate:1.3})))}},nest:{lead:p=>!!p.pack.pranks?.nest&&!!p.pack.
rider,with:p=>!!hatsOf(p).length,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),{on:on2,bare,hat,wear}=hatted(q);if(!g||!hat)return;let gap=near(p,q)+Math.max(hat.w,
20)*q.cell+40*u,[side,x0]=stage(p,q,gap),at4=x0+side*(p.half+14*u+hat.w*q.cell/2);aside(s,Math.min(x0-side*p.half,x0+side*(gap+q.half)),Math.max(x0-side*p.half,x0+side*(gap+q.half)));
let taken=!1,comes=g.do(async x=>{await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),on2!==x.wears&&x.costume(on2),face6(x,x0),await x.act("done",{rate:1.3}),x.loop(x.idle())});
await s.walk(x0),face6(p,at4),p.loop("idle"in p.pack.anims?"idle":p.idle()),await s._(comes),await s.wait(300);let bird=release(s,p),over1=()=>{let[x,y]=headAt(q,hat);return[x,y-hat.
h*q.cell]};await bird.to(over1,900,22),bird.eye="happy",await s.wait(350);let it=piece2(s,hat,q);it.flip=facing(q)<0,[it.x,it.y]=headAt(q,hat),q.costume(bare),taken=!0;let under3=()=>{
it.x=bird.x,it.y=bird.y+hat.h*q.cell};it.follow=under3,s.eyes=()=>it.x,s.react("notice"),await bird.to([bird.x+3*u,bird.y-22*u],520,0),g.do(x=>x.act("scared",{rate:1.3}));let ground=s.
ground.y;await bird.to([at4,ground-hat.h*q.cell-20*u],900,6),it.follow=null,it.by=p,s.sound("whoosh",{x:at4,loud:.5}),await s.carry(240,t=>{it.turn=Math.PI*t,it.y=lerp(ground-20*u,
ground,t)-(t<1?hat.h*q.cell*hill(t):0)}),it.turn=0,it.over=!0,it.y=ground,s.world.sounds.effect("thump",{x:at4,loud:.4}),it.el.before(bird.el);let inside3=[at4,ground-Math.max(3,hat.
h-9)*q.cell],peeps=[at4,inside3[1]-7*u];await bird.to([at4,ground-(hat.h+5)*q.cell],300,8),await bird.to(inside3,260,0),bird.fly=0;for(let i=0;i<3;i++)bird.tweet("♪"),await s.wait(
480);let edge3=at4+side*(hat.w/2*q.cell+q.half+4*u);for(let i=0;i<2;i++){let tries=g.do(async x=>{await x.walk(clamp(edge3,...x.range())),face6(x,at4),x.loop(x.pick("quiet"))});await s.
_(tries),await s.wait(300),bird.eye="mad",bird.dir=side,await bird.to(peeps,120,0),bird.fly=0,bird.tweet("Mine!");let back3=g.do(async x=>{let x1=x.x;x.loop(x.pick("scared")),await x.
over(260,t=>x.x=clamp(x1+side*34*u*ease(t),...x.range()))});await s._(back3),await s.wait(500),await bird.to(inside3,160,0),bird.fly=0,bird.eye=i?"shut":"happy",await s.wait(400)}s.
react("laugh"),await s._(g.do(x=>sulk(x))),await s.walk(at4-side*(hat.w/2*q.cell+p.half*1.05)),face6(p,at4),await s._(p.act("tap",{rate:1.3})),bird.eye="open",bird.fly=1,await bird.
back();let down2=p.x;await s._(g.do(x=>x.walk(clamp(edge3,...x.range())))),face6(q,down2);let[xa,ya]=[it.x,it.y];it.by=q,it.over=!1,it.turn=0,await s.carry(420,t=>{let[x,y]=headAt(
q,hat);it.x=lerp(xa,x,t),it.y=lerp(ya,y,t)-16*u*hill(t),it.turn=Math.PI*(1-t)}),it.away(0),s.sound("pop",{x:q.x}),taken&&wear(on2);for(let i=0;i<4;i++)s.bit(q.x+rnd6(-4,4)*u,q.y-q.
high,{color:one(["#ffd23f","#fff0b0"]),size:2.5*u,delay:i*160,ms:1500,to:[[9*u,14*u,1],[-7*u,28*u,1],[5*u,44*u,0]]});await s._(g.do(x=>x.act("tap",{rate:1.3}))),p.loop(p.idle())}},
spell:{lead:p=>!!p.pack.pranks?.spell&&!!p.pack.spell,mood:1,play:async(s,q,kind2=one(Object.keys(SPELLS)))=>{let p=s.pet,u=s.u,S=p.pack.spell,[g]=s.invite(!0,q),food=one(q.pack.foods.
filter(f=>onShow("foods",f,q.own))),plate2=q.pack.thing(food.id);if(!g)return;let gap=near(p,q)+62*u,[side,x0]=stage(p,q,gap,S.side);aside(s,Math.min(x0-side*p.half,x0+side*(gap+q.
half)),Math.max(x0-side*p.half,x0+side*(gap+q.half)));let comes=g.do(async x=>{await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),face6(x,x0),x.loop(x.pick("quiet"))});await s.
walk(x0),face6(p,x0+side),p.loop(p.pick("quiet")),await s._(comes);let wish=piece2(s,plate2,q,u),[wx,wy]=[q.x,q.y-q.high-12*u],bubble=s.box(wx-17*u,wy-28*u,34*u,32*u,"background:#f\
ff;border-radius:50%;box-shadow:0 0 0 2px #241822"),dots3=[[6,5],[3,9]].map(([n,k])=>s.box(wx-10*u,wy+k*u-3*u,n*u,n*u,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #24182\
2"));bubble.el.after(wish.el),wish.by=null,wish.x=wx,wish.y=wy-12*u+plate2.h/2*u,s.sound("pop",{x:q.x,loud:.5}),await s.wait(1700),await s._(p.act("hello",{rate:1.4}));for(let x of[
bubble,wish,...dots3])x.away(200);let cast2=async()=>{let turn3=s.play(S.play);await s.wait(S.f/p.pack.fps(S.play)*1e3-180),s.sound("magic"),await s.wait(180);let[xa,ya]=[p.x+p.dir*
S.at[0]*p.cell,p.y-S.at[1]*p.cell],to=[q.x,q.y-q.high*.55];for(let i=0;i<26;i++){let w=rnd6(-7,7)*u;s.bit(xa,ya,{color:one(SPARKS),size:rnd6(2,4.5)*u,delay:i*14,ms:520,to:[[(to[0]-
xa)*.35,(to[1]-ya)*.3-16*u+w,1],[(to[0]-xa)*.7,(to[1]-ya)*.7-12*u-w,1],[to[0]-xa,to[1]-ya,1]]})}return await s.wait(560),{done:turn3}},undo=null,again=!1,turn2=await cast2();poof(s,
q.x,q.y-q.high*.5,1.3);let odd=g.do(async x=>{x.loop(x.pick("scared")),undo=await SPELLS[kind2](s,x),await until2(x,()=>again,16e3),poof(s,x.x,x.y-q.high*.5,1.3),await undo(),x.loop(
x.pick("quiet"))},24e3);await s._(turn2.done),p.loop(p.pick("scared")),s.eyes=()=>q.x,s.react("ouch"),s.sound("sting"),s.says(p,"Oops!",1300),await s.wait(2600),p.loop(p.pick("thin\
king")),await s.wait(1300),turn2=await cast2(),again=!0,await s._(odd);let fx2=q.x+q.dir*q.apart(food.id,food.eat),it=piece2(s,plate2,q,u);it.x=fx2,poof(s,fx2,s.ground.y-78*u,.8),await s.
carry(430,t=>it.y=s.ground.y-70*u*(1-t*t)),s.world.sounds.effect("thump",{x:fx2,loud:.4}),await s.carry(200,t=>it.y=s.ground.y-7*u*hill(t)),await s._(turn2.done);let eats=g.do(async x=>{
await x.wait(350),s.wait(60).then(()=>it.away(0));let got=await x.grab(food.id,food.eat);await x.play(food.eat,{item:food.id,skip:got||food.skip,rate:1.2}),await x.act("thanks")},16e3);
p.loop(p.pick("quiet")),await s.wait(900),await s._(p.act("done")),s.react("laugh"),p.loop(p.pick("quiet")),await s._(eats)}},setfree:{lead:p=>!!p.pack.pranks?.setfree&&!!p.pack.foods.
some(f=>f.id==="fish"),with:p=>!!p.pack.fishes,mood:1,play:async(s,q)=>{let p=s.pet,u=s.u,F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)return;let turns=q.pack.turn!=="d\
ir",dir=turns&&q.x>(a+b)/2?-1:1,side=Math.sign(F.at)*(turns?dir:1),reach3=Math.abs(F.at)*u,room2=reach3+p.half*2+60*u,x0=clamp(side>0?Math.min(q.x,b-room2):Math.max(q.x,a+room2),a,
b);aside(s,Math.min(x0-side*q.half,x0+side*room2),Math.max(x0-side*q.half,x0+side*room2));let caught=!1,gone=!1,fishing=g.do(async x=>{await come(x,s,x0,"walk"),x.dir=dir;for(let id3 of F.
first)await x.play(id3,{on:!!x.pack.chains?.[id3]});caught=!0,x.loop(x.pick("catch")),await until2(x,()=>gone,14e3),await x.act("robbed"),face6(x,p.x),x.loop(x.pick("quiet"))},4e4);
if(await s._(p.walk(clamp(x0+side*(reach3+58*u),...p.range()))),p.dir=-side,p.loop(p.pick("quiet")),await s._(until2(p,()=>caught||!g.here,26e3)),!caught)return;await s.wait(500),p.
loop(p.pick("scared")),s.says(p,"Oh no!",1200),await s.wait(1200);let pic2=q.pack.thing(F.item),pond2=[x0+side*reach3,s.ground.y];await s.walk(x0+side*(reach3+p.half*1.15)),p.dir=-side,
p.pack.hands&&(p.pack.hands.items.nothing??=()=>{});let got=s.play(p.pick("take"),{item:"nothing"});await s.wait(secs2(p,p.pick("take"))*340);let fish=piece2(s,pic2,p,u);fish.follow=
()=>{let[x,y]=mouth(p);fish.x=x+p.dir*3*u,fish.y=y+pic2.h/2*u+Math.sin(now()/60)*u},gone=!0,await s._(got),p.loop(p.pick("quiet")),await s.wait(700),fish.follow=null;let[xa,ya]=[fish.
x,fish.y];await s.carry(620,t=>{fish.x=lerp(xa,pond2[0],t),fish.y=lerp(ya,pond2[1]+2*u,t)-34*u*hill(t),fish.turn=-side*t*2.6}),fish.el.style.visibility="hidden";let wet=F.item==="f\
ish"?void 0:["#ff9a3d","#ffe168","#f0503c"];s.sound(wet?"fire":"splash",{x:pond2[0]}),wet?s.burst(...pond2,wet,16,30*u,2*u):splash(s,...pond2,16,30),await s.wait(420),s.sound("twin\
kle",{x:pond2[0]}),fish.el.style.visibility="",s.bit(pond2[0],pond2[1]-34*u,{text:"♥",color:"#ff6f91",size:20,ms:1300,to:[[0,-12*u,1],[0,-20*u,0]]}),await s.carry(760,t=>{fish.x=
pond2[0]+side*6*u*(t-.5),fish.y=pond2[1]+2*u-30*u*hill(t),fish.turn=-side*lerp(-1.4,1.4,t)}),fish.away(0),s.sound(wet?"crackle":"drip",{x:pond2[0]}),wet?s.burst(...pond2,wet,10,22*
u,2*u):splash(s,...pond2,10,22),s.react("gotcha",{most:1}),await s._(p.act("tickle",{rate:1.3})),await s._(fishing),await s.walk(x0+side*(q.half+p.lays+14*u)),face6(p,q.x),await s.
_(p.play("give",{item:"shell"}));let shell2=piece2(s,p.pack.thing("shell"),p,u);shell2.x=p.x+p.dir*p.laid("shell"),shell2.y=s.ground.y,p.loop(p.pick("quiet"));let own3=borrow(q.pack,
p.pack,"shell");await s._(g.do(async x=>{face6(x,shell2.x),await x.walk(shell2.x-x.dir*x.apart("gift")),face6(x,shell2.x),own3&&(shell2.away(0),await x.play(x.pick("take"),{item:own3}),
x.item=own3,x.loop(x.pack.moves.carry.id,{item:own3,rate:.01}),await x.wait(500),says(s,...over2(x),"♥","#ff6f91",22,1200),await x.wait(900),x.item=null),await x.act("thanks")},16e3)),
await s._(p.act("done"))}},morning:{lead:p=>!!p.pack.pranks?.morning&&has5(p,"shout"),several:!0,mood:-1,play:async(s,l)=>{let p=s.pet;await s.gather(l),s.shade(.42),l.forEach((g,i)=>g.
do(async x=>{face6(x,p.x),await x.wait(200+i*260),x.loop(x.pick("asleep"))})),await s.wait(500),p.loop(p.pick("asleep")),s.sound("cricket",{loud:.4}),await s.wait(2600),s.shade(0),
s.sound("bell",{loud:.5}),await s.wait(700),await s._(p.act("waking",{rate:1.2})),face6(p,l[0].pet.x),await s._(p.act("done",{rate:1.2})),p.loop(p.pick("quiet")),s.says(p,"Good mor\
ning…",1300),await s.wait(1300);let id3=p.pick("shout"),call=s.play(id3);await s.wait(secs2(p,id3)*260),s.quake(.8),s.shake(7),await s.all(l.map(g=>g.do(async x=>{await x.fall(0,
-rnd6(560,700)),x.loop(x.pick("scared"))}))),await s._(call),p.loop(p.pick("quiet")),await s.wait(500);for(let g of l)g.do(x=>{face6(x,p.x),x.loop(x.pick("quiet"))}),await s.wait(180);
s.sound("sting"),await s.wait(700),s.says(p,"…is it early?",1500),await s.wait(600),s.sound("cricket"),await s.wait(900),p.loop(p.pick("asleep")),await s.wait(900),await s.all(l.
map(g=>g.do(x=>sulk(x)))),await s.wait(900),await s._(p.act("waking",{rate:1.4}))}},hatjet:{lead:p=>!!p.pack.pranks?.hatjet,with:p=>!!hatsOf(p).length,mood:-1,play:async(s,q)=>{let p=s.
pet,u=s.u,[g]=s.invite(!0,q),{on:on2,bare,hat,wear}=hatted(q);if(!g||!hat)return;let gap=near(p,q,1.25),[side,x0]=stage(p,q,gap);aside(s,Math.min(x0-side*p.half,x0+side*(gap+q.half)),
Math.max(x0-side*p.half,x0+side*(gap+q.half)));let comes=g.do(async x=>{await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),on2!==x.wears&&x.costume(on2),face6(x,x0),await x.act(
"done",{rate:1.3}),x.loop(x.idle())});await s.walk(x0),face6(p,x0+side),p.loop(p.pick("quiet")),await s._(comes);let water2=jet(s,p);s.play("spout"),await s.wait(15/p.pack.fps("spo\
ut")*1e3|0);let from=[water2.middle(),water2.foot()-10*u],to=headAt(q,hat);s.world.sounds.effect("splash",{x:p.x});for(let i=0;i<46;i++)s.bit(...from,{color:one(["#8fd8ff","#5bb6f2",
"#d8f3ff"]),size:rnd6(2,4)*u,delay:i*12,ms:420,to:[[(to[0]-from[0])*.35,-20*u+rnd6(-3,3)*u,1],[(to[0]-from[0])*.75,-14*u+rnd6(-3,3)*u,1],[to[0]-from[0]+rnd6(-4,4)*u,to[1]-from[1]-hat.
h/2*q.cell,.9]]});await s.wait(420);let it=piece2(s,hat,q);it.flip=facing(q)<0,[it.x,it.y]=to,q.costume(bare),splash(s,to[0],to[1],16,26),g.do(async x=>{x.loop(x.pick("scared"))}),
s.eyes=()=>it.x,s.react("ouch"),it.by=p,water2.blow(),s.carry(900,t=>water2.level=.7+.3*ease(t));let t0=now(),lands=()=>[water2.middle()+Math.sin((now()-t0)/300)*u,water2.top()+3*u];
await s.carry(900,t=>{let[x,y]=lands();it.x=lerp(to[0],x,ease(t)),it.y=lerp(to[1],y,ease(t))-34*u*hill(t),it.turn=-side*Math.PI*2*ease(t)}),it.follow=()=>{let k=(now()-t0)/1e3;[it.
x,it.y]=lands(),it.turn=Math.sin(k*5)*.16},s.every(420,()=>water2.level>.5&&note2(s,p)),await s.wait(1300),s.react("laugh"),await s._(g.do(async x=>{for(let i=0;i<2;i++){let y0=x.y;
x.air=!0,x.loop(x.pick("leap")),await x.over(620,t=>x.y=y0-38*u*hill(t)),x.land(s.ground,x.x),await x.wait(260)}await sulk(x),x.loop(x.pick("quiet"))},14e3)),await s.wait(300),it.follow=
null;let seat=crown2(p),head=()=>[p.x+facing(p)*seat.x*p.cell,p.y-seat.y*p.cell],[xa,ya,ta]=[it.x,it.y,it.turn];s.carry(700,t=>water2.level=1-ease(t)),s.sound("slide"),await s.carry(
760,t=>{let[x,y]=head();it.x=lerp(xa,x,t),it.y=lerp(ya,y,t*t),it.turn=ta*(1-t)}),p.loop(p.pick("quiet")),it.follow=()=>[it.x,it.y]=head(),await s._(p.act("done",{rate:1.2})),p.loop(
p.pick("quiet")),await s.wait(500),it.follow=null,s.sound("whoosh",{loud:.5});let[xb,yb]=[it.x,it.y];it.by=q,await s.carry(520,t=>{let[x,y]=headAt(q,hat);it.x=lerp(xb,x,t),it.y=lerp(
yb,y,t)-24*u*hill(t),it.turn=side*Math.PI*2*t}),it.away(0),wear(on2),s.sound("pop",{x:q.x}),s.burst(...headAt(q,hat),["#8fd8ff","#d8f3ff"],8,14*u,2*u),water2.away(),await s._(g.do(
x=>x.act("tap",{rate:1.3}))),await s._(p.act("tickle",{rate:1.2}))}}},crownOf=q=>{let c=crown2(q);return()=>[q.x+facing(q)*c.x*q.cell,q.y-Math.min(q.high,Math.max(c.y*q.cell,q.high*
.72))]};var face7=(p,q)=>{p.dir=q.x<p.x?-1:1},sill=p=>[p.x+p.dir*2*p.cell,p.y-(p.pack.mouth?.[1]??14)*p.cell],roof=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell,says2=(s,p,text4,ms=2e3)=>{
p.say(text4,null,ms),s.voice(p)},enters=async(s,x,p)=>{let[a,b]=sill(p),x0=x.x,y0=x.y;face7(x,p),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(620,t=>{x.x=lerp(x0,a,t),x.y=lerp(
y0,b+x.pack.body.h*.1*p.cell,t)-26*s.u*hill(t),x.size=1-.85*ease(Math.max(0,t*1.6-.6))}),x.gone=!0,s.sound("gulp",{x:a})},leaves=async(s,x,p,d)=>{let[a,b]=sill(p),to=clamp(p.x+d*(p.
half+x.half+18*s.u),...x.range(s.ground));x.gone=!1,x.dir=d,x.x=a,x.y=b,x.size=.15,x.loop(x.pick("leap")),s.sound("pop",{x:a}),await x.over(680,t=>{x.x=lerp(a,to,t),x.y=lerp(b,s.ground.
y,t*t)-24*s.u*hill(t),x.size=.15+.85*ease(Math.min(1,t*1.5))}),x.size=1,x.land(s.ground,to)},NEWS=["It has a cellar.","There is a second kitchen.","I took the wrong stairs.","He ha\
s a piano in there.","I counted nine doors."],HOUSECALLS={housecall:{lead:p=>!!p.pack.pranks?.housecall,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;await s.gather(
[g],14),face7(p,q);let inside3=!1,out=!1,side=p.dir,visit=g.do(async x=>{face7(x,p),await x.act("hello"),s.sound("knock",{x:p.x}),await x.wait(700),await enters(s,x,p),inside3=!0,await x.
every(()=>out),await leaves(s,x,p,side),face7(x,p),says2(s,x,one(NEWS)),await x.act("done")},24e3);if(await s.wait(900),says2(s,p,"It is open. Mind the step."),await s._(until2(p,()=>inside3||
!g.here,9e3)),!!inside3){p.loop(p.pick("party")),s.shake(3);for(let i=0;i<6;i++)s.bit(p.x+(i%2?9:-9)*s.u,p.y-roof(p)*.7,{text:"♪",color:["#ffd45e","#ff9ec4","#a6e2ff"][i%3],size:9*
s.u,delay:i*420,ms:1100,to:[[(i%2?12:-12)*s.u,-24*s.u,0]]});s.react("notice"),await s.wait(3e3),out=!0,p.loop(p.idle()),await s._(visit),s.world.together.bond(p,q,1),await s._(p.act(
"tap"))}}}},MOVERS={passenger:{for:["nook:train","nook:lighthouse"],by:q=>(q.pack.heavy||0)<1,nice:!0,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,on2=!1,off2=!1,rides=g.do(async x=>{
Math.abs(x.x-p.x)>p.half+x.half+30*s.u&&await x.walk(clamp(p.x+Math.sign(x.x-p.x)*(p.half+x.half+12*s.u),...x.range()),"run"),await hop(x,p.x,p.y-roof(p),34*s.u),s.sound("thump",{x:p.
x}),x.dir=p.dir,x.loop(x.pick("party")),on2=!0,s.rides=()=>{off2||(x.x=p.x,x.y=p.y-roof(p),x.dir=p.dir)},await x.every(()=>(s.rides(),off2)),await hop(x,clamp(p.x-p.dir*(p.half+x.half+
8*s.u),...x.range(s.ground)),s.ground.y,18*s.u,520),x.land(s.ground,x.x),await x.act("meet")},34e3);await s._(until2(p,()=>on2||!g.here,9e3)),await(typeof id3=="function"?id3(s):s.
play(id3)),off2=!0,await s._(rides),face7(p,q),on2&&says2(s,p,"That was two tickets."),await s.wait(2200)}},lodger:{for:["nook:rooms","nook:narnia"],by:q=>(q.pack.heavy||0)<1,nice:!0,
play:async(s,g,id3)=>{let p=s.pet,q=g.pet,side=Math.sign(q.x-p.x)||1,show2=s.play(id3),inside3=!1,out=!1,moves=g.do(async x=>{await x.wait(2200),await x.walk(clamp(p.x+side*(p.half+
x.half+14*s.u),...x.range()),"run"),face7(x,p),await x.act("thinking",{rate:1.5}),await enters(s,x,p),inside3=!0,await x.every(()=>out),await leaves(s,x,p,-side),says2(s,x,"That wa\
s not the bathroom.",2400),await x.act("done")},3e4);await show2,await s._(until2(p,()=>inside3||!g.here,9e3)),inside3&&(await s.play(p.pick("scared")),says2(s,p,"There is somebody\
 in here.",2200),await s.wait(2300),out=!0,await s._(moves),s.react("laugh"),face7(p,q),await s.play(p.pick("tap")))}}};var GOLD2=["#a8661a","#f2b632","#ffe48a"],INK10="#2a1a22",RED2=["#8f1d33","#c8283f","#ec5b62"],VIOLET=["#3d2470","#5e3aa3","#8560cf"],CLOTH=["#bcae9c","#fbf4e4","#ffffff"],royal=p=>!p.
suits||p.suits(["court"]),is=id3=>p=>p.pack.id===id3&&royal(p),drawing3=(w,h,fn2)=>{let px=Array(w*h).fill(null),inside3=(x,y)=>x>=0&&y>=0&&x<w&&y<h,shape=(covers,colour3,ink3=INK10)=>{
let on2=[];for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++)covers(x,y)&&on2.push([x,y]);if(ink3)for(let[x,y]of on2)for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])inside3(x+i,y+j)&&!covers(x+
i,y+j)&&(px[(y+j)*w+x+i]=ink3);for(let[x,y]of on2)inside3(x,y)&&(px[y*w+x]=typeof colour3=="string"?colour3:colour3(x,y)||px[y*w+x])};return fn2({shape,box:(x,y,bw,bh,colour3,ink3)=>shape(
(i,j)=>i>=x&&j>=y&&i<x+bw&&j<y+bh,lit(colour3,x,y,bw,bh),ink3),soft:(x,y,bw,bh,colour3,ink3)=>shape((i,j)=>i>=x&&j>=y&&i<x+bw&&j<y+bh&&!((i===x||i===x+bw-1)&&(j===y||j===y+bh-1)),lit(
colour3,x,y,bw,bh),ink3),ball:(x,y,rx,ry,colour3,ink3)=>shape((i,j)=>((i-x)/rx)**2+((j-y)/ry)**2<=1,(i,j)=>typeof colour3=="string"?colour3:colour3[(i-x)/rx+(j-y)/ry>.75?0:(i-x)/rx+
(j-y)/ry<-.8?2:1],ink3),dot:(x,y,colour3,bw=1,bh=1)=>{for(let j=y;j<y+bh;j++)for(let i=x;i<x+bw;i++)inside3(i,j)&&(px[j*w+i]=colour3)}}),{w,h,px}},lit=(c,x,y,w,h)=>typeof c=="strin\
g"||typeof c=="function"?c:(i,j)=>j===y+h-1||i===x+w-1?c[0]:j===y||i===x?c[2]:c[1],SEAT=11,throne=drawing3(66,66,({shape,box,soft:soft2,ball,dot})=>{let arch3=(x,y,k)=>x>=12+k&&x<=
53-k&&y>=18+k+Math.abs(x-32.5)**2/46&&y<58;shape((x,y)=>arch3(x,y,0),(x,y)=>x+y<44?GOLD2[2]:x>50?GOLD2[0]:GOLD2[1]),shape((x,y)=>arch3(x,y,4),(x,y)=>!arch3(x,y-2,4)||!arch3(x+1,y,5)?
VIOLET[0]:VIOLET[1]);for(let y=27;y<52;y+=6)for(let x=20+(y/3%2?0:4);x<48;x+=8)dot(x,y,VIOLET[2],2,1),dot(x,y+1,VIOLET[0],2,1);for(let x of[9,51])box(x,24,5,35,GOLD2),box(x-1,32,7,
2,GOLD2,null),box(x-1,46,7,2,GOLD2,null),ball(x+2,20,3.4,3.4,RED2),dot(x+1,18,"#ffb3b8");ball(32.5,17,4.4,3.4,GOLD2),dot(31,16,RED2[1],3,2),dot(31,16,"#ffb3b8"),box(5,61,56,5,GOLD2);
for(let x=9;x<58;x+=6)dot(x,63,GOLD2[0],2,1);soft2(6,55,54,6,RED2),dot(9,56,RED2[2],46,1);for(let x of[5,58])soft2(x,56,3,4,GOLD2),dot(x,60,GOLD2[1],1,3),dot(x+2,60,GOLD2[1],1,3)}),
pennant=(c,f=0)=>drawing3(21,58,({shape,box,ball,dot})=>{box(9,6,2,52,["#5a3a22","#8a5a34","#b98350"]);let wide3=y=>y>34?7-(y-34):7,sway=y=>Math.round(Math.sin(f/5+y/9)*Math.min(1,
(y-12)/16));shape((x,y)=>y>=12&&y<=40&&Math.abs(x-9.5-sway(y))<=wide3(y)+.6,(x,y)=>{let i=x-9.5-sway(y);return Math.abs(i)>wide3(y)-1.5?GOLD2[1]:i<-3?c[2]:i>4?c[0]:c[1]});let m=sway(
22);for(let[y,l]of["#.#.#","#####","#####"].entries())[...l].forEach((q,i)=>q==="#"&&dot(7+i+m,20+y*2,GOLD2[y?1:2],1,2));box(1,9,18,2,GOLD2),ball(9.5,3.5,2.6,2.6,GOLD2)}),roll=(r,turn2)=>{
let w=Math.ceil(r)*2+3,m=(w-1)/2;return drawing3(w,w,({shape})=>shape((x,y)=>Math.hypot(x-m,y-m)<=r,(x,y)=>{let d=Math.hypot(x-m,y-m),a=Math.atan2(y-m,x-m)/Math.PI/2;return(d/2.6-a+
turn2+9)%1<.36?GOLD2[1]:x-m+y-m<-r*.4?RED2[2]:RED2[1]}))},CARPET=3,carpet=w=>({w,h:CARPET,px:Array.from({length:w*CARPET},(_,i)=>[i%8<4?RED2[2]:RED2[1],RED2[1],GOLD2[1]][Math.floor(
i/w)])}),plate=({soft:soft2},x,y)=>soft2(x-6,y-2,13,2,["#8d93a8","#dfe5f0","#ffffff"]),DISHES=[(d,x,y,n)=>{plate(d,x,y);let w=[11,8,4][n];d.soft(x-5,y-6,w,4,["#a86a30","#e0a050","#\
f8cf86"]),d.soft(x-5,y-9,w-1,3,["#c98a3c","#f0b860","#ffe0a0"]);for(let i=x-3;i<x-6+w;i+=3)d.dot(i,y-8,"#a86a30",1,1);n&&d.dot(x-6+w,y-6,"#9c2f4a",1,3)},(d,x,y,n)=>{plate(d,x,y);let l=[
[0,-4],[-4,-4],[4,-4],[-2,-7],[2,-7],[0,-10]].slice(0,[6,4,2][n]);for(let[i,j]of l)d.ball(x+i,y+j,2.3,2.3,["#4d2a72","#7d4bb0","#b98ae0"]),d.dot(x+i-1,y+j-1,"#e0c8f8");n||(d.dot(x,
y-14,"#6a4a2a",1,2),d.dot(x+1,y-14,"#58a848",3,2))},(d,x,y,n)=>{plate(d,x,y),d.ball(x,y-6,7,4.8,["#c25a18","#f08a2c","#ffbe6a"]);for(let i of[-3,0,3])d.dot(x+i,y-9,"#c25a18",1,6);if(n&&
d.shape((i,j)=>i>x+(n>1?-3:1)&&i<x+8&&j>y-12&&j<y-2&&Math.hypot((i-x)/7,(j-y+6)/4.8)<=1,"#ffd98a"),n)for(let[i,j]of[[3,-7],[5,-5],[2,-4]])d.dot(x+i,y+j,"#c98a3c");n<2&&(d.dot(x-1,y-
13,"#5a7a30",2,3),d.dot(x+1,y-13,"#5a7a30",2,1))},(d,x,y,n)=>{plate(d,x,y);let w=[12,8,4][n];d.shape((i,j)=>i>=x-5&&i<x-5+w&&j<y-2&&j>=y-3-(i-x+7)*.6,lit(["#d9961e","#ffd04a","#fff\
0a8"],x-5,y-11,w,9));for(let[i,j,s]of[[-2,-4,2],[2,-6,2],[4,-4,1]])i<w-7&&d.dot(x+i,y+j,"#d9961e",s,s)},(d,x,y,n)=>{plate(d,x,y);let w=[13,9,5][n];d.shape((i,j)=>i>=x-6&&i<x-6+w&&Math.
hypot((i-x)/7,(j-y+3)/5.4)<=1&&j<y-2,(i,j)=>j<y-6?"#f2c078":"#c9843c");for(let i of[-3,0,3])i<w-7&&(d.dot(x+i,y-7,"#fff0c8",1,2),d.dot(x+i+1,y-6,"#fff0c8"));n&&d.dot(x-6+w-1,y-6,"#\
fff0c8",1,4)}],candle=(d,x,y,f)=>{d.soft(x-3,y-2,7,2,GOLD2),d.box(x-1,y-10,3,8,CLOTH),d.box(x,y-14+f%2,1,4-f%2,"#ffb03a","#f0702a"),d.dot(x,y-12,"#fff6c0",1,2)},TOP2=15,OVER=17,SIT=12,
table3=(w,dishes,candles2,f)=>drawing3(w,TOP2+OVER,d=>{for(let x of[6,w-10])d.box(x,OVER+10,4,5,["#5a3a22","#8a5a34","#b98350"]);d.shape((x,y)=>x>=1&&x<w-1&&y>=OVER&&y<=OVER+8+(Math.
abs(x%10-4.5)<3.4?2:0),(x,y)=>y===OVER?CLOTH[2]:y>OVER+6&&y<OVER+9?GOLD2[1]:x%10===9&&y>OVER+2?CLOTH[0]:CLOTH[1]);for(let x of candles2)candle(d,x,OVER,f+x%2);for(let{x,kind:kind2,
left:left2}of dishes)left2>2?plate(d,x,OVER):DISHES[kind2](d,x,OVER,left2)}),bench=w=>drawing3(w,SIT,({box,soft:soft2,dot})=>{for(let x of[8,Math.round(w/2)-2,w-12])box(x,4,4,SIT-4,
["#5a3a22","#8a5a34","#b98350"]);soft2(1,1,w-2,4,RED2);for(let x=6;x<w-4;x+=8)dot(x,3,GOLD2[1],2,1)}),BOX=84,MID=BOX/2,BLADE=25,carrier=(pack,dress,f,a,open2)=>{let from=pack.draw(
"bird",f,{...dress,nobird:!1,fly:1,shadow:!1,open:open2}),left2=1e9,y=0;return from.forEach((c,i)=>{c&&i%pack.W<left2&&([left2,y]=[i%pack.W,Math.floor(i/pack.W)])}),drawing3(BOX,BOX,
({shape,dot})=>{if(from.forEach((c2,i)=>c2&&dot(i%pack.W-left2+MID,Math.floor(i/pack.W)-y+MID,c2)),a===void 0)return;let c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),at4=(i,j)=>[
-(i-MID+1)*c-(j-MID)*s,(i-MID+1)*s-(j-MID)*c],part3=(ok,colour3)=>shape((i,j)=>ok(...at4(i,j)),(i,j)=>colour3(...at4(i,j)));part3((u,v)=>u>4&&u<=BLADE&&Math.abs(v)<=Math.min(1.5,(BLADE-
u)*.6+.3),(u,v)=>v>.3?"#ffffff":v<-.7?"#93a0bd":"#d5deec"),part3((u,v)=>u>=-3.4&&u<3&&Math.abs(v)<1.2,()=>RED2[1]),part3((u,v)=>u>=2.6&&u<4.8&&Math.abs(v)<5,(u,v)=>v>1?GOLD2[2]:GOLD2[1]),
part3((u,v)=>Math.hypot(u+5,v)<2,()=>GOLD2[1])})},tipTo=(d,u,x,y,a)=>[x+d*Math.cos(a*Math.PI/180)*(BLADE-2)*u,y-Math.sin(-a*Math.PI/180)*(BLADE-2)*u],Page=class{constructor(s,king){
Object.assign(this,{s,king,dir:king.dir,x:king.x,y:king.y-king.high*.75,a:void 0,bob:0});let first=carrier(king.pack,king.player.dress,0);this.prop=s.prop(first,this.x,this.y,"",{of:king}),
this.prop.el.style.transformOrigin="50% 50%",this.lone(!0),s.risks.push(()=>this.lone(!1));let last="";s.tick(()=>{if(this.gone)return!1;let f=Math.floor(now()/1e3*24)%12,a=this.a===
void 0?void 0:Math.round(this.a/3)*3,key=`${f} ${a} ${this.open}`,e=this.prop.el;key!==last&&paint(e,BOX,BOX,carrier(king.pack,king.player.dress,(last=key)&&f,a,this.open).px);let u=s.
u,y=this.y+this.bob*1.5*u*Math.sin(now()/170);return e.style.transform=`translate(${Math.round(this.x-BOX*u/2)}px,${Math.round(y-BOX*u/2)}px) scaleX(${-this.dir})`,!0})}lone(on2){let{
player}=this.king;player.dress={...player.dress,nobird:on2},player.redraw=!0}fly(x,y,ms,{high:high2=0,a=this.a}={}){let x0=this.x,y0=this.y,a0=this.a??a;return this.s.carry(ms,t=>{
let k=ease(t);this.x=lerp(x0,x,k),this.y=lerp(y0,y,k)-high2*this.s.u*hill(k),a!==void 0&&(this.a=lerp(a0,a,k))})}layer(behind){this.prop.el.style.zIndex=this.king.tier??2,this.king.
root[behind?"before":"after"](this.prop.el)}home(){this.gone=!0,this.lone(!1),this.prop.away(0)}},court={lead:p=>is("bruno")(p)&&(!p.world||p.world.pets.filter(royal).length>2),several:!0,
whole:!0,mood:3,play:async(s,l)=>{let king=s.pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),who2=id3=>all2.find(is(id3)),[guard,crier,minstrel,jester,knight]=["brick","nook","nimbo",
"rollo","gus"].map(who2),known6=[king,guard,crier,minstrel,jester,knight],guests=all2.filter(q=>!known6.includes(q)),say2=(q,id3,o)=>tell(q,x=>x.play(id3,o)),still2=q=>q.loop(q.pick(
"quiet")),bow=q=>tell(q,async x=>(await x.act("homage"),still2(x)));s.star=king;let{x0,x1}=s.ground,line4=[guard,crier,...guests,minstrel,jester,knight].filter(Boolean),parts2=[[king,
king.half*2],...line4.map(q=>[q,q.half*2.35+3*u]),["throne",74*u]],wide3=parts2.reduce((n,p)=>n+p[1],0),k=Math.min(1,(x1-x0-20*u)/wide3),d=king.x>(x0+x1)/2?-1:1,spots2=new Map,at4=(x0+
x1)/2-d*wide3*k/2;for(let[q,w]of parts2)spots2.set(q,at4+d*w*k/2),at4+=d*w*k;let gate=spots2.get(king)-d*king.half*k,seat=spots2.get("throne"),stop=seat-d*24*u;await s.all(all2.map(
q=>tell(q,async x=>{await(x.key===s.pet.key?x.walk(spots2.get(x),"run"):x.jump(s.ground,spots2.get(x))),x.dir=x===king?d:-d,still2(x)})));let news=crier&&say2(crier,"decree",{rate:1.35}),
poles=[gate-d*2*u,seat+d*38*u].map((x,i)=>{let p=stand(s,pennant([RED2,VIOLET][i]),clamp(x,x0+10*u,x1-10*u),"pxm-back"),was=0;return s.every(130,()=>paint(p.el,21,58,pennant([RED2,
VIOLET][i],++was*1.3+i*4).px)),p}),chair=stand(s,throne,seat,"pxm-back");s.sound("drumroll",{loud:.5}),await s.wait(crier?900:200),await put(s,poles),await put(s,[chair]);let far=Math.
abs(stop-gate)/u,rug2=s.prop(carpet(Math.round(far)),(gate+stop)/2,s.ground.y,"pxm-back"),BIG=7,left2=t=>Math.sqrt(lerp(BIG**2,5,t)),bale=stand(s,roll(BIG,0),gate,"pxm-back"),show2=t=>rug2.
el.style.clipPath=d>0?`inset(0 ${(1-t)*100}% 0 0)`:`inset(0 0 0 ${(1-t)*100}%)`,unroll=(ms,back3)=>s.carry(ms,t=>{let q=back3?1-ease(t):ease(t),r=left2(q),p=roll(r,-d*q*far/(2*Math.
PI*5)%1);paint(bale.el,p.w,p.h,p.px),bale.el.style.width=p.w*u+"px",bale.x=lerp(gate,stop,q),bale.el.style.transform=`translate(${Math.round(bale.x-p.w*u/2)}px,${Math.round(s.ground.
y-p.h*u)}px)`,show2(q)});show2(0),await put(s,[bale]),s.sound("rolling",{loud:.6}),await unroll(1500),await s._(news),crier&&tell(crier,still2);let tune2=s.music("royal",{loud:.6}),
bowed=new Set;s.tick(()=>{if(bowed.size===line4.length)return!1;for(let q of line4)!bowed.has(q)&&(q.x-king.x)*d<king.half+q.half+26*u&&(bowed.add(q),bow(q));return!0}),await s.walk(
seat-d*44*u),king.dir=d,await s._(hop(king,seat,s.ground.y-SEAT*u,16*u,520)),s.sound("thump",{loud:.5}),await s.carry(260,t=>king.y=s.ground.y-(SEAT-3*hill(t))*u),king.dir=-d,s.set(
king.pick("quiet")),tune2.stop(),await s._(king.act("homage")),s.set(king.pick("quiet")),knight&&await knighting(s,{king,knight,tell,still:still2,d,seat,line:line4}),await feast(s,
{king,guard,crier,guests,minstrel,jester,knight,line:line4,tell,say:say2,still:still2,d}),s.sound("tada");for(let q of all2)s.world.count(q,"court");let xs=all2.map(q=>q.x);for(let i=0;i<
4;i++)setTimeout(()=>s.open&&s.burst(lerp(Math.min(...xs),Math.max(...xs),(i+.5)/4),s.ground.y-70*u,[GOLD2[1],GOLD2[2],RED2[1],VIOLET[2]],14,34*u,2*u),i*260);await s.all(line4.map(
q=>tell(q,async x=>(await x.act("done"),still2(x)),7e3))),await s.jump(s.ground,seat-d*52*u),s.sound("rolling",{loud:.5}),await unroll(1e3,!0),rug2.away(0),await put(s,[bale],!1),await put(
s,[chair,...poles],!1)}},knighting=async(s,{king,knight,tell,still:still2,d,seat,line:line4})=>{let u=s.u,spot2=seat-d*64*u,was=knight.x;await tell(knight,async x=>{await x.walk(spot2),
x.dir=d,await x.act("homage",{rate:1.6}),x.loop("kneel")});for(let q of line4)q!==knight&&tell(q,x=>(face3(x,spot2),still2(x)));let bird=new Page(s,king);bird.dir=-d;let back3=[king.
x+d*14*u,king.y-14*u],over5=(x,y,a)=>tipTo(d,u,x,y,a),near3=[spot2+d*3*u,s.ground.y-19*u],rump=[spot2-d*9*u,s.ground.y-20*u];s.sound("flap",{loud:.5}),await bird.fly(king.x+d*16*u,
king.y-58*u,420),bird.layer(!0),await bird.fly(...back3,420),bird.a=84,s.sound("saber",{loud:.35}),await s.wait(160),await bird.fly(king.x+d*12*u,king.y-62*u,620,{a:84}),bird.layer(
!1),s.sound("drumroll",{loud:.5}),await bird.fly(...over5(near3[0],near3[1]-12*u,-36),760,{a:-36,high:8});let tap=async([x,y])=>{await bird.fly(...over5(x,y,-36),200,{a:-36}),s.sound(
"clink",{loud:.7,x});for(let[i,j]of[[-1,-.4],[-.3,-1],[.8,-.6]])s.bit(x,y-2*u,{color:"#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*u,0]]});await s.wait(420),await bird.fly(...over5(x,
y-14*u,-30),240,{a:-30})};await tap(near3),await bird.fly(...over5(rump[0],rump[1]-14*u,-30),460,{a:-30,high:14}),await tap(rump),bird.fly(king.x-d*4*u,king.y-62*u,700,{a:50,high:8}),
s.sound("fanfare",{loud:.7});let proud=tell(knight,async x=>(await x.play("knighted"),still2(x)));await s.wait(700);for(let q of line4)q!==knight&&tell(q,async x=>(await x.act("par\
ty",{rate:1.2}),still2(x)),2600);await bird.fly(king.x+d*12*u,king.y-62*u,320,{a:84}),bird.layer(!0),await bird.fly(...back3,480,{a:84}),bird.a=void 0,await bird.fly(king.x+d*16*u,
king.y-56*u,380),bird.layer(!1),await bird.fly(king.x+d*9*u,king.y-34*u,380),bird.home(),await s._(proud),await tell(knight,async x=>(await x.walk(was),x.dir=-d,still2(x)))},feast=async(s,{
king,guard,crier,guests,minstrel,jester,knight,line:line4,tell,say:say2,still:still2,d})=>{let u=s.u,eat=[crier,...guests,...minstrel||jester?[]:[knight]].filter(Boolean),diners=eat.
length?eat:line4.filter(q=>q!==guard).slice(0,3),a=Math.min(...diners.map(q=>q.x-q.half))-4*u,b=Math.max(...diners.map(q=>q.x+q.half))+4*u,w=Math.round((b-a)/u),n=clamp(Math.floor(
w/19),2,9),gap=w/n,lit_=[],dishes=[];for(let i=0;i<n;i++){let x=Math.round((i+.5)*gap);n>4&&i%4===2?lit_.push(x):dishes.push({x,kind:dishes.length%DISHES.length,left:0})}let flame2=0,
board2=stand(s,table3(w,dishes,lit_,0),(a+b)/2,"pxm-front"),redo=()=>paint(board2.el,w,TOP2+OVER,table3(w,dishes,lit_,flame2).px);s.every(170,()=>(flame2++,redo()));let seats=stand(
s,bench(w-6),(a+b)/2,"pxm-back");await put(s,[seats]);for(let[i,q]of diners.entries())tell(q,async x=>{await x.wait(i*160),x.dir=-d,await hop(x,x.x,s.ground.y-SIT*u,14*u,420),s.sound(
"hop",{loud:.4,x:x.x}),still2(x)});await s.wait(700),await put(s,[board2]),s.sound("bell",{loud:.5});let tune2=s.music("banquet",{loud:minstrel?.35:.5,loop:!0}),acts=[minstrel&&tell(
minstrel,async x=>(x.dir=-d,await x.play("ballad",{rate:1.1}),still2(x))),jester&&tell(jester,async x=>(x.dir=-d,await x.play("egg-juggle",{rate:1.05}),still2(x)))],bite=async x=>{
let it=dishes.filter(q=>q.left<3).sort((p,q)=>Math.abs(a+p.x*u-x.x)-Math.abs(a+q.x*u-x.x))[0];if(!it)return!1;let at4=a+it.x*u;face3(x,at4);let has7=x.act("dine");await x.wait(520),
it.left++,redo(),s.sound("tick",{loud:.3,x:at4});for(let i=0;i<5;i++)s.bit(at4+(i-2)*2*u,s.ground.y-(TOP2+7)*u,{color:["#f0b860","#7d4bb0","#f08a2c","#ffd04a","#e0a050"][it.kind],size:2*
u,delay:i*40,ms:420,to:[[(i-2)*4*u,-7*u],[(i-2)*6*u,9*u,0]]});return await has7,still2(x),!0},dine=(q,i)=>tell(q,async x=>{await x.wait(i*330);for(let j=0;j<4&&await bite(x);j++)await x.
wait(120+(i*7+j*5)%4*110);still2(x)},14e3),meal=diners.map(dine);guard&&tell(guard,async x=>{let post=x.x;await x.wait(2600),await x.walk(a-d*6*u*(d>0?1:-1),"sneak"),await bite(x),
await x.walk(post,"run"),x.dir=-d,await x.play("stare"),still2(x)},9e3),await s.all([...meal,...acts.filter(Boolean)]),tune2.stop(),s.set(king.pick("quiet")),await put(s,[board2],!1),
await s.all(diners.map(q=>tell(q,async x=>(await x.jump(s.ground,x.x),x.dir=-d,still2(x))))),await put(s,[seats],!1)},COURT={court};var DOWN3={bow:.45,hx:-5,hy:21,nod:-.3},SNAP={bow:1,hx:0,hy:3,nod:0},WIDE2={jaw:.9},SNIFF={bow:.3,hx:-6,hy:25,nod:-.2},AHEAD=230,on=(p,x,y)=>[p.x-p.dir*(x-38)*p.cell,p.y+(y-56)*p.cell],
GRIP=[16,53],wideEnough=p=>{let{together,unit}=p.world,s=together.stage(p,AHEAD*1.3*unit);return s.x1-s.x0>AHEAD*unit},dragon={lead:p=>is("gus")(p)&&(!p.world||wideEnough(p)),several:!0,
whole:!0,mood:2,longest:11e4,play:async(s,l)=>{let gus2=s.pet,u=s.u,{world}=s;s.star=gus2;let place2=world.together.stage(gus2,AHEAD*1.3*u);gus2.key!==place2.key&&await s.jump(place2,
clamp(gus2.x,place2.x0+gus2.half,place2.x1-gus2.half));let tell=teller(s,l),others2=everyone(s,l).slice(1),{x0,x1}=s.ground,half=gus2.x>(x0+x1)/2?-1:1,d=!world.exits(s.ground,half)&&
world.exits(s.ground,-half)?-half:half,side=d>0?x1:x0,sight=world.view((x0+x1)/2,s.ground.y-1),end=d>0?Math.max(sight.x1,x1):Math.min(sight.x0,x0),off2=end+d*110*u,brink2=Math.abs(
end-side)>12?side-d*24*u:null,quiet=q=>q.loop(q.pick("quiet")),gusTo=id3=>s.play(id3),wide3=others2.reduce((n,q)=>n+q.half*2,0),free2=Math.max(0,x1-x0-AHEAD*u-gus2.half),crowd=Math.
min(wide3,free2),home=side-d*clamp(AHEAD*u+Math.max(0,free2-crowd)*.6,0,AHEAD*1.4*u),rumble=force=>s.shake(2+6*force);for(let force of[.35,.6,.9]){if(rumble(force),force>.5)for(let q of others2)
tell(q,x=>(x.dir=d,x.loop(x.pick("scared"))));await s.wait(560)}let calm3=s.mute(others2);await s.walk(home,"run"),gus2.dir=d,s.set("stare");let line4=[...others2].sort((a,b)=>(b.x-
a.x)*d),spots2=row(line4,home-d*(gus2.half+(line4[0]?.half||0))*.95,-d,Math.max(1,crowd-gus2.half));for(let[q,x]of spots2)tell(q,async p=>{p.key!==s.pet.key?await p.jump(s.ground,clamp(
x,...p.range())):await p.walk(clamp(x,...p.range()),"run"),p.dir=d,p.loop(p.pick("scared"))});s.says(gus2,"A dragon! Stand behind me!",1900,{as:"yelp"}),await gusTo("enguard"),s.set(
"guard");let at4=on({x:home,y:gus2.y,dir:d,cell:gus2.cell},...GRIP),it=new Dragon(s,off2,-d,[gus2,...others2]),pole=new Lance(s,[gus2]),near3=it.stand(DOWN3,...HELD,at4[0],-d),away2=async({
eye=null,rounds,gait="gallop"}={})=>{gait==="gallop"?await it.up(180):await it.turn(d),it.eye=eye;let o={gait,rounds,stop:!1},to=off2+(it.hold==="log"?d*LOG*u/2:0);if(brink2===null)
return it.go(to,o);(brink2-it.x)*d>0&&await it.go(brink2,o),await it.flies(to,{out:!0,high:it.hold==="log"?20:34})},back3=async(x,{sniffs,...o}={})=>{it.dir=-d,brink2!==null&&(await it.
flies(brink2,{high:it.hold==="log"?20:34}),o.heavy&&rumble(.8)),x!==void 0&&await it.run(x,o)};s.risks.push(()=>it.gone=!0),s.eyes=()=>it.x,pole.prop.el.style.zIndex=6,it.eyes="wid\
e",calm3(),await s._(back3(near3+d*26*u,{slide:34,heavy:!0})),calm3=s.mute(others2),it.eye=gus2,s.sound("drumroll",{loud:.5}),await s._(it.to({wing:1,nod:.35,hy:-4,hx:5},620)),await s.
wait(420),it.to({wing:.2,nod:-.05,hy:3,hx:-5},120).then(()=>it.jump(4,200)),it.says("yip"),s.says(it.top,"Woof!",1100),it.eyes="look",await s.wait(500),it.pants=!0,it.joy=1,await s.
_(it.to({wing:0,nod:0,hy:0,hx:0},300)),await s.wait(700),it.to({...SNAP,...WIDE2,wing:.3},300),s.set("charge"),await s.carry(340,()=>{}),it.pants=!1;let from=gus2.x,[hold2]=on({x:0,
y:0,dir:d,cell:gus2.cell},12.5,33.4),meet=it.head(...HELD,{...it.P,...SNAP})[0]-hold2;await s.carry(Math.max(260,Math.abs(meet-from)/u/95*1e3),t=>gus2.x=from+(meet-from)*t),(what2=>{
pole.hide(),it.hold=what2,it.P.jaw=0,s.sound("snap",{x:it.x})})("lance");let lost=gusTo("robbed");it.eyes="wide",await s.wait(260),await s._(it.to({bow:0,hy:-3,nod:.15,wing:0},240)),
it.eyes="happy",it.flaps=.5,await s._(it.to({nod:0,hy:0},160)),await s._(it.jump(7,260)),await s._(it.jump(9,280)),it.flaps=0,it.eyes="look",it.eye=gus2,await s._(lost),s.set(gus2.
pick("quiet"));let drop2=async(looks2=1)=>{await s._(it.to({sit:0,...DOWN3},380)),await s.wait(120),it.hold="",pole.dir=d,pole.show(...it.head(...HELD),-DOWN3.nod),it.P.jaw=.8,it.eye=
pole,await s._(pole.fly(...at4,100,{high:0,a:0})),s.sound("clatter",{x:at4[0],loud:.5}),await s._(it.up(260)),await s._(it.go(near3+d*13*u,{back:!0})),it.joy=1,await s._(it.sit()),
it.pants=!0;for(let e of[gus2,pole,gus2].slice(0,looks2))it.eye=e,await s.wait(360)},pick2=async()=>{await s.walk(home),gus2.dir=d;let has7=gusTo("picks");await s.wait(690),pole.hide(),
await s._(has7),it.eye=gus2},hurl=async(x,ms,high2)=>{let has7=gusTo("hurls");it.joy=1;let ready=it.up(180).then(()=>it.go(near3+d*34*u,{back:!0,rounds:2.9})).then(()=>it.to({bow:1,
hy:5},150));await s.wait(860),pole.dir=d,pole.show(...on(gus2,10,28),.5),it.eye=pole,it.pants=!1;let lands=s._(pole.fly(x,gus2.y-3*u,ms,{high:high2,a:-Math.PI*3}));return await s._(
ready),await s.wait(170),await s._(it.to({bow:0,hy:0,nod:.2},160)),{lands,has:has7}};s.set(gus2.pick("quiet"));let step3=s.walk(home);await s._(it.go(near3,{back:it.x*d<near3*d})),
await step3,gus2.dir=d,await drop2(3),calm3();for(let q of others2)tell(q,x=>(x.dir=d,quiet(x)));await pick2(),s.says(gus2,"Shoo!",1100,{as:"cross"});let reach3=Math.abs(end-gus2.x)/
u,fling=high2=>hurl(end+d*60*u,clamp(700+reach3*1.1,1050,2200),high2),first=await fling(146),after2=s._(it.turn(d).then(()=>away2({eye:pole})));await first.lands,pole.hide(),s.sound(
"clatter",{x:end,loud:.5}),await first.has,gus2.dir=d,s.set(gus2.pick("quiet")),await after2,await s.wait(500),it.hold="lance",it.flaps=.4,await s._(back3(near3,{slide:20})),it.flaps=
0,it.eye=gus2,await drop2(),await pick2();let trick=gusTo("feints");it.up().then(()=>it.to({bow:.9},220)),await s.wait(1320),it.pants=!1;let search=away2();await s._(trick),s.set("\
sniggers");for(let[i,q]of others2.entries())tell(q,async x=>(await x.wait(i*140),await x.act("tickle",{rate:1.2}),quiet(x)),3500);await s._(search),await s.wait(900),it.joy=0,it.eyes=
"look",await s._(back3()),it.dir=-d,brink2===null?Object.assign(it.P,SNIFF):await s._(it.to(SNIFF,260)),it.eye={x:home,y:gus2.y},it.sniffing=!0;for(let[far2,ms]of[[104,420],[84,300],
[56,380]])await s._(it.go(near3+d*far2*u,{rounds:1.8})),await s.wait(ms);it.sniffing=!1,await s._(it.up(280)),s.says(it.top,"?",1e3),it.says("huh"),it.eye=gus2,await s._(it.sit()),
await s._(it.to({nod:.22,hx:3},200)),await s.wait(600),await gusTo("enguard"),s.set("guard"),it.joy=1,it.eyes="wide",it.P.ear=.6,await s._(it.to({nod:0,hx:0,hy:-3},120)),await s.wait(
380),it.eyes="look",it.P.ear=0,await s._(it.run(near3,{slide:16})),it.eye=gus2,await s.wait(300);let last=await fling(170),gone=s._(away2({eye:pole}));await s.all([last.lands,last.
has]),pole.hide(),gus2.dir=d;let triumph=s.play("proud",{rate:1.7});await gone,await triumph,s.set("stare"),await s.wait(250),s.sound("cricket",{loud:.6}),await s.wait(1300);for(let force of[
.4,.7])rumble(force),await s.wait(420);it.hold="log",it.joy=1;let far=near3+d*26*u;await s._(back3(far,{slide:26,heavy:!0})),it.eye=gus2,await s.wait(380),await s._(it.to({hy:9,hx:-4,
bow:.8},340)),it.hold="",it.P.jaw=.8;let wood=s.prop(log(),0,0,"pxm-back"),[wx,wy]=it.head(34,40);wood.el.style.transformOrigin="50% 50%";let lay=(x,y)=>{wood.at(x,y),d>0?wood.el.style.
transform+=" scaleX(1)":wood.el.style.transform+=" scaleX(-1)",wood.el.style.clipPath=""};await s.carry(240,t=>lay(wx,wy+8*u+(gus2.y-wy-8*u)*t*t)),rumble(.8),s.sound("knock",{x:wx}),
gus2.dir=d,await s.carry(200,t=>lay(wx,gus2.y-5*u*hill(t))),lay(wx,gus2.y),await s._(it.to({hy:0,hx:0,bow:0,jaw:0},220)),await s._(it.sit()),it.pants=!0,await s.wait(600),s.says(gus2,
"That is not my lance.",1800),it.pants=!1,it.joy=0,it.to({hy:7,ear:-.3},400),s.wait(450).then(()=>it.says("whine")),await s.wait(1200),it.to({hy:0,ear:.6},160),it.eyes="wide",it.says(
"yip"),s.says(it.top,"!",800),await s.wait(500),it.eyes="look",it.P.ear=0,await s._(away2({rounds:2.9})),await s.wait(500),it.hold="lance",it.joy=1,await s._(back3(near3,{slide:20})),
it.eye=gus2,await drop2(),await pick2(),s.set("guard"),s.says(gus2,"Good boy.",1700),await s.wait(700),it.pants=!1,it.eyes="happy",it.joy=.5,await s._(it.up()),await s._(it.go(near3)),
await s._(it.sit()),await s._(it.to({hy:13,hx:-6},420)),s.sound("drumroll",{loud:.5});let dubbed=gusTo("dubs");for(let ms of[1080,1370]){await s.wait(ms);let[x,y]=it.head(22,18);for(let[
i,j]of[[-1,-.4],[-.3,-1],[.8,-.6]])s.bit(x,y,{color:"#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*u,0]]})}await s._(dubbed);let put2=gusTo("sheathes").then(()=>s.set(gus2.pick("quiet")));
s.sound("fanfare",{loud:.7}),s.burst(it.x-d*20*u,s.ground.y-80*u,["#f2b632","#ffe48a","#d62f3f","#8563d6"],18,34*u,2*u),it.joy=1,it.flaps=.9;for(let q of others2)tell(q,async x=>(await x.
act("party",{rate:1.2}),quiet(x)),3200);await s._(it.up());for(let i=0;i<2;i++)await s._(it.jump(15,380));it.flaps=0,it.eyes="look",await s._(put2),it.eye=gus2,await s._(it.go(near3-
d*14*u)),await s._(it.to({hy:8,hx:-7,bow:.7,jaw:.6},260)),it.prop.el.style.zIndex=6,it.eyes="happy",it.tongue="lick",it.lap=-.6,await s.wait(150);let wet=gusTo("licked");await s.carry(
520,t=>(it.lap=-.6+1.5*ease(t),it.P.hy=8-6*ease(t),it.P.bow=.7*(1-ease(t)))),it.tongue="",it.pants=!0,await s._(it.to({hy:0,hx:0,jaw:0},220)),it.prop.el.style.zIndex="",wet.then(()=>s.
set(gus2.pick("quiet"))),await s.wait(1500),it.pants=!1,it.eyes="look",s.says(it.top,"Woof!",1e3),it.says("woof"),await s.wait(700),await s._(it.go(far,{back:!0})),await s._(it.to(
{...WIDE2,hy:14,hx:-4,bow:.9},340)),it.hold="log",it.P.jaw=0,wood.away(0),s.sound("snap",{x:it.x}),await s._(it.to({hy:0,hx:0,bow:0},260));let leaves2=away2({gait:"trot"});await s.
wait(500);for(let q of[gus2,...others2])tell(q,async x=>(await x.act("hello",{rate:1.2}),quiet(x)),3e3);await s._(leaves2),it.leave();for(let q of[gus2,...others2])world.count(q,"d\
ragon");await s.wait(500)}},DRAGON={dragon};function carry(e,{from,up,move,down:down2}){let press=e.onclick,d=null,dragged=!1;e.onclick=q=>{dragged||press?.(q)},e.onpointerdown=q=>{q.button||(dragged=!1,d={x:q.clientX,y:q.clientY,
at:null},e.setPointerCapture(q.pointerId))},e.onpointermove=q=>{if(!d)return;let x=q.clientX-d.x,y=q.clientY-d.y;if(!d.at){if(Math.hypot(x,y)<=6||(dragged=!0,d.at=from(),!d.at))return;
up()}move(d.at.x+x,d.at.y+y)},e.onpointerup=e.onpointercancel=()=>{let q=d;d=null,q?.at&&down2(),setTimeout(()=>dragged=!1)}}var GRAVITY2=2600,STAYS=["nest","tap","sleep","thrown","held","leave"],some3=([a,b])=>a+Math.random()*(b-a),Nest=class{constructor(world){this.world=world,this.clear()}clear(){this.
far?.remove(),this.near?.remove();let p=this.sitter,mid=this.held||this.falls;Object.assign(this,{on:!1,owner:null,sitter:null,hop:null,keeps:null,far:null,near:null,alt:0,v:0,yields:!1,
held:!1,falls:null,placed:!1,wish:null}),p&&(p.perch=0),p&&mid&&this.spill(p)}get el(){return this.near}get c(){return this.front}get def(){return this.owner.pack.nest}get u(){return this.
world.unit}get half(){return 22*this.u}get surface(){return this.world.surface(this.key)}room(x,s){let[l,r]=s.pad||[0,0],a=s.x0+l+27*this.u,b=s.x1-r-27*this.u;return a<b?clamp(x,a,
b):(s.x0+s.x1)/2}fits(p){let s=p.ground,l=this.world.pets.filter(q=>!q.gone&&(q.heading||q.on)===s.key);return!s.hang&&l.reduce((n,q)=>n+q.half*1.7,54*this.u)<=s.x1-s.x0}crowds(p,x,s){
return this.on&&p!==this.sitter&&p!==this.owner&&this.key===s.key&&Math.abs(x-this.x)<(this.half+p.half)*.8}lift(p){return Math.min(p.pack.body.seat??6,this.high)*p.cell}lay(p,high2,x){
let w=this.world;this.clear();let{nest}=p.pack,near3=el("button","pxm-thing pxm-nest",w.layer);Object.assign(this,{on:!0,owner:p,key:p.on||p.ground.key,high:high2,near:near3,x:this.
room(x,p.ground),place:p.ground.place}),this.ground=p.ground,this.front=el("canvas","pxm-art",near3),this.far=el("canvas","pxm-extra pxm-nest",w.layer),this.far.ariaHidden="true",near3.
ariaLabel=w.line(nest.name),near3.onclick=()=>this.press(),near3.oncontextmenu=e=>{e.preventDefault(),!this.held&&!this.falls&&this.call(q=>this.takeApart(q),!0)},carry(near3,{from:()=>!this.
busy&&{x:this.x,y:this.y-this.alt},up:()=>this.lifted(),move:(x2,y)=>this.moved(x2,y),down:()=>this.letGo()}),this.old=w.odds.t+NEST.old*60,this.back=w.odds.t+some3(NEST.away)*60,this.
guest=w.odds.t+some3(NEST.empty)*60,this.shown=this.at="",this.firm=null,this.show(),this.order()}show(){if(this.shown===this.high)return;this.shown=this.high;let{far,near:near3}=this.
def.pic(this.high);paint(this.far,far.w,far.h,far.px),paint(this.front,near3.w,near3.h,near3.px),this.world.stirred=now()}press(){let p=this.sitter;this.held||this.falls||(p?p===this.
owner?this.call(q=>this.out(q),!0):this.call(null):this.call(q=>this.enter(q)))}call(fn2,soon=!1){let p=this.owner,w=this.world;if(w.touched=now(),this.wish=null,!(this.busy||!this.
on)){if(!this.reached(p)){fn2&&soon&&this.fade();return}if(!w.free(p,soon)){this.wish={fn:fn2,soon,till:w.last+2e4};return}if(!fn2){this.sitter&&this.sitter!==p&&w.together.prank("\
squatter",p);return}p.go(()=>fn2(p),"nest"),p.asked=!0}}get busy(){let{owner:o,sitter:p}=this;return!!(this.hop||this.keeps||this.falls||o.busy&&o.player.id===this.def.apart||p&&(p.
gone||p.side||p.leaving||["secret","group"].includes(p.busy)))}tips(word3){let{name:name2}=this.owner.pack,p=this.sitter;return[word3(p?p===this.owner?"nestOut":"nestBack":"nestIn",
{name:name2}),word3("nestPack",{name:name2}),word3("nestDrag")]}box(){let r=this.near.getBoundingClientRect(),p=this.sitter;return p?{left:r.left,right:r.right,bottom:r.bottom,top:Math.
min(r.top,r.bottom-p.perch-p.high)}:r}lifted(){let w=this.world,p=this.sitter,o=this.owner;w.touched=now(),this.y-=this.alt,Object.assign(this,{held:!0,key:"",alt:0,v:0,lost:0,wish:null}),
w.sounds.effect("rustle",{by:o,x:this.x,loud:.8}),p?(p.hush(),p.go(async()=>{Object.assign(p,{held:!0,air:!0,on:"",hopped:""}),p===o?this.rest(p):p.loop(p.pick("scared")),await NEVER},
"held")):!o.busy&&w.free(o)&&!o.roof&&o.go(async()=>{face(o,this),this.grumble(o),await o.glance("notice")},"moment")}grumble(p){this.def.moved&&p.say(this.world.line(one(this.def.
moved)),null,1800)}moved(x,y){this.held&&(Object.assign(this,{x,y}),this.seat(),this.world.wake())}seat(){let p=this.sitter;p&&Object.assign(p,{x:this.x,y:this.y-p.perch})}below(){
let l=this.world.standing(this.owner).filter(s=>s&&!s.hang),wide3=l.filter(s=>s.x1-s.x0>=54*this.u),off2=s=>Math.max(s.x0-this.x,this.x-s.x1,0);return wide3.filter(s=>!off2(s)&&s.y>=
this.y-3).sort((a,b)=>a.y-b.y)[0]||(wide3.length?wide3:l).sort((a,b)=>off2(a)-off2(b)||Math.abs(a.y-this.y)-Math.abs(b.y-this.y))[0]}letGo(){if(!this.held&&!this.falls)return;let w=this.
world,s=this.below();if(!s)return this.fade();let high2=Math.max(0,s.y-this.y);Object.assign(this,{held:!1,placed:!0,key:s.key,ground:s,place:s.place,falls:{t0:w.last,ms:w.still?1:
Math.max(90,Math.sqrt(2*high2/GRAVITY2)*1e3),x:this.x,y:this.y,high:high2}}),this.makeRoom(s)}makeRoom(s){let w=this.world,x=this.room(this.x,s);if(!w.still)for(let q of w.pets){let far=this.
half+q.half+4*this.u;if(q===this.sitter||q.key!==s.key||Math.abs(q.x-x)>far*.8||!w.free(q,!0))continue;let[a,b]=q.range(s),k=q.x<x?-1:1,to=[x+k*far,x-k*far].find(v=>v>=a&&v<=b);to!==
void 0&&q.go(async()=>{await q.walk(to),face(q,this)},"moment")}}ride(){this.falls?this.falling():this.held&&this.seat()}falling(){let w=this.world,f=this.falls,s=this.surface;if(!s)
return this.letGo();let k=Math.min(1,(w.last-f.t0)/f.ms);if(this.x=lerp(f.x,this.room(f.x,s),Math.min(1,k*1.5)),this.y=lerp(f.y,s.y,f.high?k*k:k),this.seat(),k<1)return;this.falls=
null,this.ground=s,w.sounds.effect("rustle",{by:this.owner,x:this.x,loud:f.high>60?1:.6});let p=this.sitter,{t}=w.odds;if(!p){this.back=Math.min(this.back,t+some3(NEST.looks));return}
Object.assign(p,{held:!1,air:!1,on:s.key,stood:s.key,wasY:s.y}),this.until=Math.max(this.until,t+30),f.high>60&&p.wobble(Math.min(.6,f.high/700)),p.stay(),p.go(async()=>{p===this.owner?
(this.rest(p),this.grumble(p)):p.loop(p.pick(f.high>200?"scared":"quiet")),await p.wait(1200)},"nest")}spill(p){Object.assign(p,{held:!1,air:!1}),!p.dead&&p.go(async()=>{await p.fall(
0,0,null,1/0),p.stay(),await p.back()},"drop")}reached(p){return p.key===this.key||this.world.reach(p).some(s=>s.key===this.key)}order(){if(this.solid(),this.held||this.falls){let z2=this.
sitter?this.sitter.tier??2:5;this.at="",this.far.style.zIndex=this.near.style.zIndex=z2;return}let h=this.hop,p=this.sitter||h?.p;h&&(h.p.y<=this.y-this.high*this.u&&(h.inside=h.into),
!h.into&&Math.abs(h.p.x-this.x)>this.half+h.p.half&&(h.inside=!1),!h.into&&h.p.y>this.y-this.alt-3*this.u&&(h.inside=!1));let inside3=!!this.sitter||!!h?.inside,z=inside3||h?p.tier??
2:1,how=`${p&&(inside3||h)?p.id:""}${inside3}${z}`;if(how!==this.at)if(this.at=how,this.far.style.zIndex=this.near.style.zIndex=z,p)p.root.before(this.far),inside3?p.root.after(this.
near):p.root.before(this.near);else for(let e of[this.near,this.far])this.world.layer.prepend(e)}solid(){let no2=!this.held&&this.busy;no2!==this.firm&&(this.near.style.pointerEvents=
(this.firm=no2)?"none":"")}put(){let u=this.u,d=this.def,hide=!this.surface&&this.lost&&this.world.last-this.lost>250,left2=54-d.x,x=crisp(this.x-54*u)+left2*u,y=crisp(this.y-d.y*u-
this.alt),key=[x,y,u,!!hide].join();if(!(key===this.drawn&&this.near.style.transform)){this.drawn=key,this.world.stirred=now();for(let e of[this.far,this.near])e.style.transform=`t\
ranslate(${x}px,${y}px)`,e.style.visibility=hide?"hidden":"",e.style.opacity=hide?"0":"";this.far.style.width=this.front.style.width=d.w*u+"px"}}slide(key,to){this.on&&key===this.key&&
(this.x=to(this.x,27*this.u))}step(dt){if(!this.on)return;let w=this.world,s=this.surface,p=this.sitter;if(this.owner.dead&&!w.pets.some(q=>q.id===this.owner.id))return this.fade();
if(this.held||this.falls)return p&&(p.dead||!p.held)&&(p.perch=0,this.sitter=null),this.order(),this.put();if(s&&w.settings.places.includes(s.place))this.lost=0,this.ground=s,this.
y=s.y,this.x=this.room(this.x,s);else if(this.lost||=w.last,w.last-this.lost>250&&(s||!this.ground?.el?.getClientRects().length)&&!this.loose())return;this.alt>0&&(this.v+=GRAVITY2*
dt,this.alt=Math.max(0,this.alt-this.v*dt),this.alt||(this.v>160&&w.sounds.effect("rustle",{by:this.owner,x:this.x,loud:.8}),this.v=0)),p&&(p.held||p.air||p.dead||p.gone||p.on!==this.
key)&&this.release();let h=this.hop;h&&!(h.p.air||h.p.held)&&now()-h.t0>60&&(this.hop=null),h?.p.dead&&(this.hop=null),this.sitter&&(this.sitter.x=this.x,this.sitter===this.owner&&
this.high<this.def.rim&&this.owner.busy==="nest"&&w.last-(this.grew||0)>160&&(this.grew=w.last,this.high=this.high<3?3:this.high+1,w.sounds.effect("rustle",{by:this.owner,x:this.x,
loud:.4}),this.owner.perch=this.lift(this.owner))),this.show(),this.order(),this.put()}loose(){let w=this.world,was=this.ground,open2=w.surfaces().filter(s=>!s.hang&&s.key!==this.key&&
w.settings.places.includes(s.place)),twin=open2.filter(s=>s.place===was.place),same3=twin.length===1&&!twin[0].high&&!twin[0].apart&&twin[0],to=same3||open2.filter(s=>s.y>=was.y-2&&
this.x>s.x0&&this.x<s.x1).sort((a,b)=>a.y-b.y)[0];return to?(same3?this.x=along(this.x,was,to,27*this.u):w.still||(this.alt+=to.y-was.y),this.key=to.key,this.ground=to,this.y=to.y,
this.lost=0,!0):this.fade()}fade(){let l=[this.far,this.near];this.far=this.near=null,this.clear();for(let e of l)e.classList.add("pxm-fade"),setTimeout(()=>e.remove(),300);return!1}release(){
let p=this.sitter;p&&(p.perch=0,this.sitter=null,this.hop={p,into:!1,inside:!0,t0:now()},this.empty())}empty(){let{t}=this.world.odds;this.back=t+some3(NEST.away)*60,this.guest=t+some3(
NEST.empty)*60}yield(at4,x,y){if(!this.on)return;let near3=at4&&!at4.down&&Math.abs(x-this.x)<this.half+6&&y>this.y-12*this.u&&y<this.y+2,on2=!!near3&&!!this.world.control(x,y,!0);
on2!==this.yields&&(this.yields=on2,this.near.classList.toggle("pxm-yield",on2),this.far.classList.toggle("pxm-yield",on2))}parts(p,busy){return this.sitter===p&&this.keeps!==p&&!STAYS.
includes(busy)}swap(p,laid){p.player.opts={...p.player.opts,laid},p.player.redraw=!0,p.player.step(now())}async enter(p){if(!this.on||this.held||this.falls||this.sitter&&this.sitter!==
p)return!1;if(this.sitter===p)return!0;let s=this.surface,[a,b]=p.range(s),far=this.half+p.half*.75,side=p.key===this.key&&p.x<this.x?-1:1,from=[side,-side].map(k=>this.x+k*far).find(
x=>x>=a&&x<=b)??clamp(this.x+side*far,a,b);return p.key!==this.key?await p.jump(s,from):await p.walk(from),!this.on||this.sitter||this.held||this.falls?!1:p.key!==this.key||Math.abs(
this.x-p.x)>far*1.5?this.enter(p):(this.hop={p,into:!0,inside:!1,t0:now()},await p.jump(this.surface,this.x,{high:16*this.u,seat:this.lift(p)}),this.sitter===p)}sits(p){if(!this.on||
p.on!==this.key||this.sitter&&this.sitter!==p)return;this.hop=null,this.sitter=p,p.perch=this.lift(p),p.x=this.x,p.y=this.y-p.perch;let mine=p===this.owner,{t}=this.world.odds;this.
until=t+some3(mine?NEST.sits:NEST.visits)*60,this.notice=t+some3(NEST.notice),this.world.sounds.effect("rustle",{by:this.owner,x:this.x,loud:.7}),!this.world.still&&(this.world.stirred=
now())}async out(p,side=0){if(this.sitter!==p)return;let[a,b]=p.range(),far=this.half+p.half+3*this.u,fits2=k2=>this.x+k2*far>=a&&this.x+k2*far<=b,free2=k2=>fits2(k2)&&!this.world.
crowded(p,this.x+k2*far,p.ground),l=side?[side,-side]:[p.dir,-p.dir],k=l.find(free2)??l.find(fits2)??l[0];this.sitter=null,this.hop={p,into:!1,inside:!0,t0:now()},this.empty(),await p.
jump(p.ground,this.x+k*far,{high:16*this.u,seat:0})}rests(p){return this.sitter===p&&p.busy==="nest"&&!this.busy&&!this.held}rest(p){if(p===this.owner&&!this.world.still){let[id3]=this.
def.sits;p.loop(id3,{at:p.pack.intro(id3),laid:!0})}else p.loop(p.pick("quiet"))}sit(p){p.go(async()=>{for(let n=0;;n++)if(p===this.owner){let id3=this.def.sits[n%this.def.sits.length],
round5=(p.pack.anims[id3]&&p.pack.total(id3,2)-p.pack.total(id3,1))/p.pack.fps(id3);(n||p.player.id!==id3)&&p.loop(id3,{at:p.pack.intro(id3),laid:!0}),await p.wait(round5*1e3*(n%2?
2:1))}else p.loop(p.pick(["quiet","idle","asleep"][n%3])),await p.wait(9e3+Math.random()*9e3)},"nest")}async build(p){let w=this.world,{nest:d}=p.pack,s=p.ground;if(this.on||w.still||
p.roof||!this.fits(p))return!1;let x=this.room(p.room(p.x),s);if(w.covers(p,x,s)&&(x=this.room(w.clear(p,s,x)??x,s)),Math.abs(x-p.x)>4&&await p.walk(x),this.on)return!1;let into=p.
pack.intro(d.build);return p.seen(d.build),p.player.play(d.build,{dir:p.dir,cycles:0}),await p.each(()=>p.player.id!==d.build?!0:p.player.f<into?!1:(this.lay(p,d.rim,p.x),this.sits(
p),this.swap(p,!0),!0)),!0}async packUp(p){let{build}=this.def;p.loop(build,{at:p.pack.intro(build),laid:!0}),await p.wait(500),await p.each(()=>(this.clear(),p.player.opts={...p.player.
opts,laid:!1},p.player.finish(1),p.player.step(now()),!0)),p.player.done&&await p._(new Promise(ok=>p.player.done=ok))}async takeApart(p){if(!this.on)return!1;if(this.sitter===p)return await this.
packUp(p),!0;let d=this.def,far=d.gap*this.u,s=this.surface;p.key!==this.key&&await p.jump(s,this.x+far*2);let[a,b]=p.range(),side=[p.x<this.x?-1:1,p.x<this.x?1:-1].find(k=>this.x+
k*far>=a&&this.x+k*far<=b);if(!side)return this.fade();let{x}=this;if(await p.walk(x+side*far),!this.on||this.held||this.falls||this.key!==p.key||this.x!==x)return!1;p.x=this.x+side*
far,p.dir=-side,p.seen(d.apart);let done2=p.player.play(d.apart,{dir:p.dir,laid:!0});return await p.each(()=>{let f=Math.max(0,p.player.f);return!this.on||p.player.id!==d.apart?!0:
f<d.flat?(this.high=Math.max(3,Math.round(d.torn(f))),this.sitter&&(this.sitter.perch=this.lift(this.sitter)),this.show(),!1):(this.clear(),this.swap(p,!1),!0)}),await p._(done2),!0}dropped(p,hard){
let d=p.pack.nest,q=p.player;if(!d||this.on||q.opts.laid||this.world.still||p.roof||p.air||(q.id===d.build?!hard:q.id!==d.apart))return;let f=q.opts.undo?q.length-1-q.f:q.f,loop2=p.
pack.total(q.id,2)-p.pack.total(q.id,1),into=p.pack.intro(q.id),at4=f<into||!(loop2>0)?f:f<q.length-p.pack.outro(q.id)?into:p.pack.total(q.id)-(q.length-f),left2=d.left(q.id,at4);left2&&
this.lay(p,left2.high,p.x+p.dir*left2.ahead*p.cell)}thinks(p,t){if(!this.on||this.held||this.falls)return!1;let w=this.world,{odds}=w,mine=p===this.owner,idle2=!p.busy&&p.status===
"idle";if(mine&&this.wish){let{fn:fn2,soon,till}=this.wish;if(w.last>till)this.wish=null;else if(w.free(p,soon)&&!this.busy)return this.call(fn2,soon),!0}if(this.sitter===p){if(idle2)
return this.sit(p),!0;if(!["nest","sleep"].includes(p.busy)||w.still)return!1;if(t-(this.checked||0)>1500&&(this.checked=t,this.hides=!this.placed&&w.covers(p,this.x,p.ground)?(this.
hides||0)+1:0,this.hides>1))return this.hides=0,p.go(()=>mine?this.packUp(p):this.out(p),"nest"),!0;if(p.busy==="sleep")return!0;let{sleep}=w.settings;if(sleep&&t-w.touched>sleep*6e4)
return p.sleep(),!0;if(w.calm())return!0;let big=p===w.pets[0]&&(odds.due("egg")||w.pets.length>1&&odds.due("scene"));return(odds.t>this.until||big)&&p.go(()=>mine&&(odds.t>this.old||
Math.random()<NEST.packs)?this.packUp(p):this.out(p),"nest"),!0}if(!idle2||p.roof||w.calm()||w.still||this.hop||w.together.hush?.open||w.together.show(p))return!1;if(mine){if(!this.
reached(p))return!1;if(this.sitter)return odds.t<this.notice?!1:(this.notice=odds.t+15,w.together.prank("squatter",p),!!p.busy);let hides=!this.placed&&t-(this.checked||0)>3e3&&(this.
checked=t,!!w.control(this.x,this.y-6*this.u));return odds.t<this.back&&!hides?!1:(p.go(async()=>{hides||odds.t>this.old||Math.random()<NEST.undoes?await this.takeApart(p):await this.
enter(p)},"nest"),!0)}return this.sitter||p.key!==this.key||odds.t<this.guest||this.high<this.def.rim||(this.guest=odds.t+some3(NEST.empty)*60,w.settings.wander==="none"||w.covers(
p,this.x,p.ground))?!1:(p.go(()=>this.enter(p),"nest"),!0)}under(p){return this.on&&!this.held&&!this.falls&&!this.sitter&&!this.world.still&&p.on===this.key&&!p.roof&&Math.abs(p.x-
this.x)<this.half*1.2}async caught(p){this.hop={p,into:!0,inside:!1,t0:now()},await p.jump(this.surface,this.x,{high:14*this.u,seat:this.lift(p)})}},tossed=(g,away2)=>g.do(async x=>{
await flung(x,away2,1.1),await x.act("failed",{rate:1.4}),Math.abs(x.x-x.world.nest.x)<x.world.nest.half+x.half+20*x.world.unit?await yields(x,away2):x.loop(x.idle())},9e3),yields=async(x,away2)=>{
let n=x.world.nest;n.sitter===x&&await n.out(x,away2),await x.walk(clamp(n.x+away2*(n.half+x.half+22*x.world.unit),...x.range())),face(x,n),x.loop(x.idle())},TOOLS2={sweep:async(s,p,g,side,hits2)=>{
let n=s.world.nest;await s._(p.walk(n.x+side*47*s.u)),face(p,n),g.do(x=>(face(x,p),x.loop(x.pick("scared"))));let call=s.play("sweep");for(let[i,f]of hits2.entries())if(await s._(until(
p,()=>p.player.f>=f||p.player.id!=="sweep")),s.sound("thump",{x:n.x,loud:.5+i*.2}),i<hits2.length-1)g.pet.wobble(.35+i*.2);else if(!s.firm){let gone=tossed(g,-side);return s.react(
"laugh"),await s._(call),s._(gone)}await s._(call)},loud:async(s,p,g,side,hits2)=>{let n=s.world.nest;await s._(p.walk(n.x+side*62*s.u)),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));
let call=s.play("loud");for(let[i,f]of hits2.entries())if(await s._(until(p,()=>p.player.f>=f||p.player.id!=="loud")),i<hits2.length-1)g.pet.wobble(.25+i*.2),i||g.do(x=>x.loop(x.pick(
"scared")));else{let gone=tossed(g,-side);return s.react("ouch"),await s._(call),s._(gone)}},knife:async(s,p,g,side,hits2)=>{let n=s.world.nest;await s._(p.walk(n.x+side*(g.pet.half+
49*s.u))),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));let call=s.play("knife");await s._(until(p,()=>p.player.f>=hits2[0]||p.player.id!=="knife")),g.do(x=>x.loop(x.pick("scared"))),
s.react("ouch"),await s._(until(p,()=>p.player.f>=hits2[1]||p.player.id!=="knife")),s.says(g.pet,"I was just leaving.");let gone=g.do(async x=>{await x.wait(700),await n.out(x,-side),
await x.stride(clamp(x.x-side*90*s.u,...x.range()),x.pack.moves.flee||x.pack.moves.run||x.pack.moves.walk),face(x,p),x.loop(x.pick("scared"))},9e3);await s._(call),await s._(gone)}},
NESTS={squatter:{lead:p=>!!p.pack.nest,pick:lead=>{let{nest}=lead.world;return nest?.on&&nest.owner===lead&&nest.sitter&&nest.sitter!==lead?[nest.sitter]:null},play:async(s,q)=>{let p=s.
pet,w=s.world,n=w.nest,d=p.pack.nest,u=s.u;if(n.on&&n.owner!==p)return;let g=null;if(!n.sitter||n.sitter===p){if([g]=s.invite(!0,q),!g||(g.do(async x=>{x.key!==p.key&&await x.jump(
p.ground,x.x),x.loop(x.idle())}),!n.on&&!await s._(n.build(p))))return;await s.wait(900);let[a2,b2]=p.range(),k=q.x<n.x?1:-1,room2=d2=>d2>0?b2-n.x:n.x-a2,off2=room2(k)>80*u?k:room2(
-k)>room2(k)?-k:k;if(await s._(n.out(p,off2)),await s._(p.walk(clamp(n.x+off2*96*u,a2,b2))),p.dir=off2,p.loop(p.pick("quiet")),await s._(g.do(x=>n.enter(x),12e3)),n.sitter!==q)return;
g.do(x=>x.loop(x.pick("quiet"))),await s.wait(1600)}p.key!==n.key&&await s._(p.jump(n.surface,clamp(n.x+(p.x<n.x?-1:1)*100*u,...p.range(n.surface)))),s.star=p,n.keeps=q,s.risks.push(
()=>{n.keeps===q&&(n.keeps=null)});let[a,b]=p.range(),d0=p.x<n.x?-1:1,side=n.x+d0*74*u>=a&&n.x+d0*74*u<=b?d0:-d0,far=[n.x+side*(74*u+p.half),n.x-side*100*u];if(face(p,n),q.asleep||
(g||=s.invite(!0,q)[0]),aside(s,Math.min(...far),Math.max(...far)),await s._(p.glance("notice")),s.says(p,one(d.mine),1800),await s.wait(900),await s._(p.walk(n.x+side*64*u,"run")),
face(p,n),g||=s.invite(!0,q)[0],!g||n.sitter!==q)return;await s._(shout(p));let kind2=take(q),tools=Object.keys(d.tools).filter(k=>k!==n.last),tool=one(tools);if(n.last=tool,kind2===
"unmoved")await cushion(s,p,g,side);else if(kind2==="hide"&&Math.random()<.5)await vanished(s,p,g,side);else{if(Math.random()<NEST.spite)return spite(s,p,g,side);kind2==="stomp"&&await stomped(
s,p,g,side),g.here&&n.sitter===q&&await TOOLS2[tool](s,p,g,side,d.tools[tool])}n.keeps=null,n.sitter===q&&g.here&&await s._(g.do(x=>yields(x,-side))),!(!n.on||n.sitter&&n.sitter!==
p)&&(w.count(p,"squatter"),await s._(n.enter(p))&&(n.rest(p),s.says(p,one(d.back),1800),await s.wait(2e3)))}}};async function stomped(s,p,g,side){let id3=g.pet.pick("stomp"),ms=g.pet.
pack.total(id3)/g.pet.pack.fps(id3)*1e3,hit=!1;p.loop(p.idle()),g.do(async x=>{face(x,p),x.loop(id3),await x.wait(ms*.4),hit=!0,x.pack.quakes?.[id3]||x.world.quake(x,Math.max(.5,x.
pack.heavy||0)),await x.wait(ms*.6),x.loop(x.idle())}),await s._(until(p,()=>hit,3e3)),s.react("ouch"),await s._(flung(p,side,.9)),await s._(p.act("failed",{rate:1.4}))}async function cushion(s,p,g,side){
let n=s.world.nest,q=g.pet,d=p.pack.nest,calm3=()=>g.do(x=>(face(x,p),x.loop(x.pick("unmoved"))));calm3(),s.firm=!0,await TOOLS2.sweep(s,p,{...g,pet:q,do:calm3},side,d.tools.sweep),
await s._(p.act("snubbed",{rate:1.3}));let{body}=q.pack,top=n.lift(q)+(body.back??(body.h-(body.over||0))*.86)*q.cell;await s._(p.walk(n.x+side*(n.half+p.half*.75))),await s._(p.jump(
n.surface,n.x,{high:q.high+10*s.u,seat:top,on:q})),p.loop(p.pick("quiet")),s.says(p,one(d.top),2200),s.react("laugh"),await s.wait(5200),s.says(q,"…",900),await s.wait(900),n.keeps=
null;let off2=g.do(x=>yields(x,-side));p.loop(p.pick("scared")),await s.wait(140),await s._(p.jump(n.surface,n.x,{high:12*s.u,seat:n.lift(p)})),await s._(off2)}async function vanished(s,p,g,side){
let n=s.world.nest,q=g.pet,id3=q.pick("hide"),there=!1;g.do(async x=>{there=!0,await x.play(id3),x.loop(x.idle())},14e3),await s._(until(p,()=>there,2e3)),await s.wait(600),p.loop(
p.pick("thinking")),await s.wait(1500),s.says(p,"Hm. Nobody.",1200),await s._(p.walk(n.x+side*(n.half+p.half*.75))),await s._(p.jump(n.surface,n.x,{high:40*s.u,seat:n.lift(q)+q.pack.
body.h*q.cell*.5,on:q})),s.sound("squeak",{by:q,x:q.x}),s.react("laugh"),g.do(x=>x.act("tickle",{rate:1.2})),await s._(flung(p,side,1)),await s._(p.act("scared",{rate:1.3})),n.keeps=
null,await s._(g.do(x=>yields(x,-side)))}async function spite(s,p,g,side){let n=s.world.nest;s.says(p,one(p.pack.nest.spite),1800),g.do(x=>(face(x,p),x.loop(x.pick("scared")))),await s.
wait(700),await s._(p.walk(n.x+side*(p.pack.nest.gap+4)*s.u));let apart3=n.takeApart(p);g.do(async x=>{await until(p,()=>p.player.id===p.pack.nest.apart&&p.player.f>=24,3e3),n.keeps=
null,await n.out(x,-side),face(x,p),x.loop(x.pick("scared"))}),await s._(apart3),g.do(async x=>{await x.act("failed",{rate:1.3}),await x.walk(x.room(x.x-side*60*s.u))}),s.react("la\
ugh"),await s._(p.act("done"))}var says3=async(s,p,text4,ms=1900)=>{p.say(text4,null,ms),s.voice(p),await s.wait(ms)},stands=x=>x.loop(x.pick("quiet")),topOf=p=>{let{W:W5,feet}=p.pack,pic2=p.player.pic;for(let y=0;pic2&&
y<feet.y;y++)if(pic2[y*W5+feet.x])return(feet.y-y-2)*p.cell;return p.high},down=async(x,s,to,ms=460)=>{await hop(x,clamp(to,...x.range()),s.ground.y,16*s.u,ms),x.land(s.ground,x.x)},
RIVALS2={bridge:{nice:!0,for:["brick:bridge"],play:async(s,g)=>{let p=s.pet,q=g.pet,deck2=33*p.cell,end=36*p.cell,off2=47*p.cell+q.half;await s.walk(s.inside(p.x,off2+q.half));let d=q.
x<p.x?-1:1,show2=s.play("bridge",{stay:[76,98],closed:!0});await s._(g.do(async x=>{await over3(x,s,clamp(p.x+d*off2,...x.range()),"walk"),x.dir=-d,stands(x)})),await at3(s,74);let across2=!1,
crossing=g.do(async x=>{await hop(x,p.x+d*end,p.y-deck2,24*s.u),x.dir=-d;let walks=async to=>{let x0=x.x;x.loop(x.pack.moves.walk.id),await x.over(Math.abs(to-x0)/(26*s.u)*1e3,t=>{
x.x=lerp(x0,to,t)})};await walks(p.x),stands(x),await x.wait(500);for(let i=0;i<2;i++)await x.over(380,t=>{x.y=p.y-deck2-9*s.u*hill(t)}),s.shake(3),s.sound("thump",{x:x.x,loud:.8}),
s.sound("creak",{x:p.x,loud:.5});await x.wait(700),await walks(p.x-d*end),await down(x,s,p.x-d*off2),x.dir=d,across2=!0,stands(x)},24e3);await s._(until2(p,()=>across2,2e4)),await s.
_(crossing),p.player.go(100),await s.wait(3700),await show2,face8(p,q),s.react("laugh"),s.set(p.pick("unmoved")),await says3(s,p,"That is two coins."),await s._(g.do(async x=>{await x.
act("scared",{rate:1.3}),x.dir=-d,await x.stride(d<0?x.range()[1]:x.range()[0],quick2(x))}))}},statue:{for:["brick:thinker"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,head=34.5*p.cell,
[d,to]=beside3(p,q,near2(p,q,1.4)),show2=s.play(id3,{stay:[78,100],seat:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),await at3(s,78),await s._(g.do(
async x=>{await hop(x,p.x,p.y-head,26*s.u),x.dir=p.dir,stands(x),await x.wait(1100),await x.act("thinking"),stands(x)},14e3)),p.player.go(102),await at3(s,134);let falls=g.do(async x=>{
x.loop(x.pick("scared")),await x.wait(260),await down(x,s,to),x.dir=-d,stands(x)});await show2,await s._(falls),s.react("ouch"),face8(p,q),s.set(p.pick("unmoved")),await says3(s,p,
"I nearly had it. Since 1904.",2300),await s._(g.do(x=>x.act("tickle")))}},dance:{nice:!0,for:["brick:shuffle"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,far=near2(p,q,1)+26*p.cell;
await s.walk(s.inside(p.x,p.half+20*p.cell));let[d,to]=beside3(p,q,far),show2=s.play(id3,{stay:[44,92],duel:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(
x),await x.wait(900),x.loop(x.pick("party"))})),await s.wait(2200);let[a,b]=q.range(),there=p.x-d*far;there>=a&&there<=b&&await s._(g.do(async x=>{await x.jump(s.ground,there,{high:p.
high+18*s.u}),x.dir=d,x.loop(x.pick("party"))})),await s.wait(2e3),await at3(s,88),p.player.go(93),await at3(s,97),g.do(stands),await show2,face8(p,q),await s.all([s._(p.act("done")),
g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2)}},agree:{for:["brick:right"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near2(p,q,1.5));p.dir=d;let show2=s.
play(id3,{stay:[26,46],asked:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),p.player.opts={...p.player.opts,dir:void 0},await says3(s,q,"The moon is\
 a lamp."),p.player.go(48),p.player.stay=[96,114],await s.wait(3e3),await says3(s,q,"You owe me ten coins."),p.player.go(117),await at3(s,160),p.player.go(94),p.player.stay=[96,114],
await s.wait(500),await says3(s,q,"You are always wrong."),await s.wait(1700),s.react("laugh"),p.player.go(117),await show2,await s._(g.do(x=>x.act("tickle"))),s.set(p.pick("unmove\
d")),await s.wait(900)}},count:{for:["nimbo:strawberry"],by:q=>!!q.pack.hands,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,B3=p.pack.props.berry,reach3=34.5*p.cell,far=reach3+20*p.cell+
q.half,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far>b:p.x-far<a)&&(d=-d),(d>0?p.x+far>b:p.x-far<a)&&await s.walk(clamp(d>0?b-far:a+far,...p.range())),p.dir=d;let show2=s.play(id3,{stay:[
203,206],kept:!0});await s.wait(4200);let comes=g.do(async x=>{await over3(x,s,clamp(p.x+d*far,...x.range()),"walk"),x.dir=-d,stands(x)});await at3(s,203),await s._(comes),await says3(
s,q,"Three.",1700);let bx=p.x+d*reach3,by=p.y,inHand=q.pack.hands.at[1]>-3,grip2=inHand?[8,B3.h-2]:[8,3],mine=lend3(q,"berry",{...B3,grip:grip2}),berry=s.prop(B3,bx,by,"",{of:[p,q],
cell:p.cell});p.player.opts={...p.player.opts,taken:!0};let takes=g.do(async x=>{x.dir=-d;let arm=Math.abs(holds(x)[0]-x.x);await x.walk(clamp(bx+d*arm,...x.range())),x.dir=-d,x.loop(
x.pack.moves.carry.id,{item:"nothing",stay:[0,1]}),await x.wait(320),await x.over(380,t=>{let[mx,my]=holds(x),c=lerp(1,x.cell/p.cell,ease(t));berry.at(lerp(bx,mx,ease(t)),lerp(by,my+
(B3.h-grip2[1]-.5)*p.cell,ease(t)),0,0,c)}),mine&&(x.item="berry",x.loop(x.pack.moves.carry.id,{item:"berry",stay:[0,1]})),berry.away(0),s.sound("pop",{x:x.x}),await x.wait(500),x.
say("And now there are none.",null,2200),s.voice(x),await x.wait(900),x.dir=d,await x.stride(d>0?x.range()[1]:x.range()[0],{...x.pack.moves.carry,rate:3}),await x.duck(),x.item=null,
await x.wait(700),await x.rise(),await x.act("tickle")},26e3);await s._(until2(p,()=>q.dir===d,9e3)),p.player.go(207),await show2,s.react("laugh"),s.set(p.pick("thinking")),await s.
wait(1900),s.set(p.idle()),await says3(s,p,"Two."),await s._(takes)}},ride:{nice:!0,for:["nimbo:kinto"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,
1.3)),pure=s.world.together.mood(p,q)>-3&&(q.pack.heavy||0)<1,show2=s.play(id3,{stay:[58,118],rider:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),await at3(
s,52);let up=()=>p.y-topOf(p);if(await s._(g.do(async x=>{await hop(x,p.x,up,26*u),x.dir=p.dir,x.loop(x.pick(pure?"party":"done"))})),!pure){let y=q.y;await s.carry(420,t=>{y=up(),
q.y=y,q.x=lerp(q.x,p.x,t)}),await s._(g.do(async x=>{s.sound("slide",{x:x.x}),x.loop(x.pick("scared")),await x.over(520,t=>{x.y=lerp(y,s.ground.y,t*t)}),x.land(s.ground,x.x)})),s.react(
"ouch"),s.quake(.5);let sits=g.do(async x=>{await x.wait(700),await x.walk(to),x.dir=-d,await sulk2(x)});await says3(s,p,"Only for the pure of heart.",2300),p.player.go(120),await show2,
await s._(sits),s.world.together.bond(p,q,-1);return}let on2=!0;s.tick(()=>on2?(q.x=p.x,q.y=up(),q.dir=p.dir,!0):!1);let[a,b]=p.range(),home=p.x,e=p.dir;Math.abs((e>0?b:a)-p.x)<60*
u&&(e=-e);for(let x1 of[e>0?b:a,clamp(home-e*30*u,a,b),home]){let x0=p.x;Math.abs(x1-x0)<4*u||(p.dir=x1<x0?-1:1,s.sound("wind"),await s.carry(Math.max(700,Math.abs(x1-x0)/(95*u)*1e3),
t=>{p.x=lerp(x0,x1,ease(t))}))}on2=!1,await s._(g.do(async x=>{await down(x,s,beside3(p,x,near2(p,x,1.25))[1]),face8(x,p),stands(x)})),p.player.go(120),await show2,face8(p,q),await s.
all([s._(p.act("thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,3)}},hydrants:{nice:!0,for:["nimbo:captcha"],by:q=>q.pack.id==="brick",play:async(s,g,id3)=>{let p=s.pet,
q=g.pet,c=p.cell,page=p.pack.props.hydrants,gap=36*c,room2=gap+2*Math.max(p.half,q.half),x0=clamp(p.x+(q.x<p.x?-1:1)*(gap+p.half),s.ground.x0+room2,Math.max(s.ground.x0+room2,s.ground.
x1-room2)),d=q.x<p.x?-1:1,mine=clamp(x0-d*(gap+p.half),...p.range()),his=clamp(x0+d*(gap+q.half),...q.range()),watch2=()=>{p.dir=d,s.set(p.pick("quiet")),g.do(x=>{x.dir=-d,stands(x)})},
stare=()=>{s.set("stare"),g.do(x=>x.loop("stare"))},board2=null,show2=o=>{let was=board2;board2=s.prop(page(o),x0,s.ground.y,"",{of:[p,q],cell:c}),was?.away(0),s.world.sounds.effect(
o.on?"tick":"pop",{x:x0})};await s.all([s.walk(mine),s._(g.do(async x=>over3(x,s,his,"walk")))]),watch2(),board2=s.prop(page({}),x0,s.ground.y,"",{of:[p,q],cell:c}),board2.at(x0,s.
ground.y,board2.h),await s.carry(700,t=>board2.at(x0,s.ground.y,board2.h*(1-ease(t)))),await s.wait(900);let on2=[];s.play(id3,{at:44,stay:[104,105],board:!0});for(let[n,i]of[6,5,4,
1].entries())n===3&&p.player.go(84),await at3(s,[61,79,97,97][n]),on2.push(i),show2({on:on2}),await s.wait(120);p.player.stay=[104,105],await says3(s,p,"Four.",1300),await says3(s,
q,"Five.",1300),await says3(s,p,"That one is a bin.",1700),g.do(x=>x.loop("knock",{side:!0})),await s.wait(420),show2({on:[...on2,8]}),await says3(s,q,"It has a hat.",1500),p.player.
play(id3,{at:90,stay:[92,102],board:!0,rate:2}),g.do(x=>x.loop("knock",{side:!0,at:5,stay:[5,23],rate:1.6}));for(let[i,ms]of[600,480,340,240,180,140,120,120].entries())show2({on:i%
2?[...on2,8]:on2}),await s.wait(ms);show2({page:"wrong"}),s.sound("buzz",{x:x0}),s.shake(3),watch2(),await s.wait(900),stare(),await s.wait(1500),await says3(s,p,"It was never thre\
e.",1700),await says3(s,q,"Finally we agree.",1700),show2({page:"robot"}),watch2(),await s.wait(1300),stare(),s.sound("sting"),s.wait(900).then(()=>s.sound("cricket")),await s.wait(
1900),await says3(s,q,"I am a brick.",1500),await says3(s,p,"I am the weather.",1600),show2({page:"ok"}),s.sound("bell",{x:x0}),watch2(),await s.wait(1500),await s.carry(600,t=>board2.
at(x0,s.ground.y,board2.h*ease(t))),board2.away(0),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2)}},bolt:{for:["nimbo:zeus"],play:async(s,g)=>{
let p=s.pet,q=g.pet,u=s.u,far=40*p.cell+q.half*.3,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far>b:p.x-far<a)&&(d=-d),(d>0?p.x+far>b:p.x-far<a)&&await s.walk(clamp(d>0?b-far:a+far,...p.
range())),p.dir=d;let show2=s.play("zeus",{stay:[38,54],guest:!0}),x1=clamp(p.x+d*far,...q.range());await s._(g.do(async x=>{await over3(x,s,x1,"walk"),x.dir=-d,stands(x)})),await at3(
s,38);for(let i=0;i<2;i++)p.player.go(i?56:void 0),q.pack.insulated?(await at3(s,87),s.sound("crackle",{x:q.x}),s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],16,48*u,2*u),g.do(x=>x.
loop(x.pick("unmoved"))),await s.wait(700),await says3(s,q,i?"Was that the second one?":"That tickled.",1600)):(await at3(s,78),await s._(g.do(async x=>{x.loop(x.pick("leap")),x.air=
!0,x.on="",s.sound("hop",{x:x.x}),await x.over(900,t=>{x.y=s.ground.y-48*u*Math.min(1,1.5*hill(t))}),x.land(s.ground,x.x),x.loop(x.pick(i?"party":"quiet"))})),await says3(s,q,i?"Mi\
ssed again.":"Missed.",1300)),i||await at3(s,104);await show2,s.react("laugh"),await s._(p.act("failed")),await s._(g.do(x=>x.act("tickle")))}}};var rnd7=(a,b)=>a+Math.random()*(b-a),has6=(p,state)=>!!p.pack.states[state],can=(p,anim)=>!!p.pack.anims[anim],shout2=p=>p.act(has6(p,"shout")?"shout":"hello",{rate:1.3}),sulk2=p=>p.
act(has6(p,"snubbed")?"snubbed":"failed"),quick2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face8=(p,q)=>{p.dir=q.x<p.x?-1:1},near2=(p,q,k=1)=>(p.half+q.half)*k,secs3=(p,id3)=>p.
pack.total(id3)/p.pack.fps(id3),at3=(s,f,p=s.pet)=>s._(until2(p,()=>p.player.f>=f,2e4)),spot=(p,pic2)=>[p.x+pic2.from[0]*p.cell,p.y-pic2.from[1]*p.cell],onItsSide=({w,h,px,grip:[a,
b]})=>({w:h,h:w,px:Array.from({length:w*h},(_,i)=>px[(h-1-i%h)*w+Math.floor(i/h)]),grip:[h-1-b,a]}),turnedOver=({w,h,px,grip:[a,b]})=>({w,h,px:[...px].reverse(),grip:[w-1-a,h-1-b]}),
gripped=(q,pic2)=>q.pack.hands?.up?turnedOver(pic2):onItsSide(pic2),lend3=(q,id3,pic2)=>{let h=q.pack.hands;return h?(h.items[id3]??=(d,x,y)=>{let a=Math.round(x+h.at[0])-pic2.grip[0],
b=Math.round(y)>=floorOf(q.pack)?Math.round(y)-pic2.h+1:Math.round(y+h.at[1])-pic2.grip[1],draw3=()=>{let fingers=(i,j)=>h.cell&&Math.abs(j-pic2.grip[1])<3&&h.cell(d,a+i,b+j);pic2.
px.map((c,n)=>c&&!fingers(n%pic2.w,Math.floor(n/pic2.w))&&c).forEach((c,n)=>c&&h.rect(d,a+n%pic2.w,b+Math.floor(n/pic2.w),1,1,c))};h.whole?h.whole(x,y,draw3):draw3()},h.items[id3].
grip=h.at,!0):!1},beside3=(p,q,far)=>{let[a,b]=p.range(),d=q.x<p.x?-1:1;return(d>0?p.x+far>b:p.x-far<a)&&(d=-d),[d,clamp(p.x+d*far,...q.range())]},over3=async(x,s,to,kind2="run")=>(s.
enter(x),x.key!==s.pet.key?x.jump(s.ground,to):Math.sign(to-s.pet.x)!==Math.sign(x.x-s.pet.x)?x.jump(s.ground,to,{high:s.pet.high+14*s.u}):x.walk(to,kind2)),landed=async(s,id3)=>{let p=s.
pet;await at3(s,80),splash(s,p.x+p.dir*36*p.cell,s.ground.y-2*s.u,14,18),lend3(p,"minnow",{...MINNOW,grip:[4,2]}),await s.play(p.pick("take"),{item:"minnow",dir:p.dir}),p.loop(p.pack.
moves.carry.id,{item:"minnow",rate:.6}),s.says(p,"Got it!",1500);for(let i=0;i<2;i++){let y=p.y;s.sound("hop"),await s._(p.over(330,t=>p.y=y-12*s.u*hill(t))),p.y=y}return await s.wait(
700),o=>s.play(id3,{at:80,stay:[84,108],had:!0,steady:!0,dry:!0,...o})},spray2=(s,from,to,ms,colours=["#8fd8ff","#5bb6f2","#d8f3ff"])=>{let t0=now(),last=0;s.tick(t=>{if(t-last<34)
return t-t0<ms;last=t;let[x,y]=from(),[a,b]=to(),dx=a-x+rnd7(-14,14)*s.u,dy=b-y;return s.bit(x,y,{color:one(colours),size:2*s.u,ms:620,to:[[dx*.3,Math.min(0,dy)-16*s.u],[dx*.7,Math.
min(0,dy)-14*s.u],[dx,dy,.8]]}),t-t0<ms})},steam2=(s,p,n=16)=>{for(let i=0;i<n;i++)s.bit(p.x+rnd7(-1,1)*p.half,p.y-rnd7(0,.5)*p.high,{color:one(["#ffffff","#dfe6ee","#c3ccd6"]),size:rnd7(
3,6)*s.u,delay:rnd7(0,900),ms:rnd7(700,1300),to:[[rnd7(-10,10)*s.u,-rnd7(20,44)*s.u,0]]})},WIRE2="#8b97c9",DARK="#241822",FIRE=["#ffe168","#ff9a3d","#f0503c"],HOOK=sketch({o:"#2418\
22",m:"#9aa0b8",l:"#e4e7f4"},"...ooo...","...o.o...","...ooo...","...olo...","oo.olo.oo","olooloolo","omololomo",".ommlmmo.","..ooooo.."),MINNOW=sketch({o:"#5a3a10",a:"#ffd23f",b:"\
#e8a02a",k:"#241822"},".oooo.oo","oaaaaoao","oakaabbo","obbbboao",".oooo.oo"),PLATE=sketch({o:"#241822",w:"#f4f1ea",d:"#c9c2b6",y:"#f2c14e",Y:"#d99a2b",r:"#d8483f"},"......rryyrr..\
....","....yyYyyyYyyy....","...yyyyYyyyYyyy...","owwwwwwwwwwwwwwwwo",".oddddddddddddddo.","...oooooooooooo...");var TWISTS={...RIVALS2,...MOVERS,spotlight:{nice:!0,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,W5=Math.max(p.half,q.half)*3,H5=Math.min(s.ground.y-s.screen.y0,Math.max(p.high,
q.high)*2.6),y=s.ground.y;s.shade(.4);let cone=s.box(0,0,W5,H5,"background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0 96%);trans\
form-origin:50% 0"),light2={x:p.x};cone.el.classList.add("pxm-back");let on2=()=>p.x;s.tick(()=>(light2.x+=(on2()-light2.x)*.14,cone.at(light2.x-W5/2,y-H5),!0)),s.sound("key",{loud:.9}),
s.set(id3),await s.wait(Math.min(3200,secs3(p,id3)*450));let[d,to]=beside3(p,q,near2(p,q,1.5));await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("hello",{rate:1.3})})),
on2=()=>q.x,await s.wait(350),g.do(x=>x.loop(x.pick("party"))),await s.wait(900),p.dir=d,await s.play(p.pick("scared"),{rate:1.3});for(let i=0;i<2;i++){let was=q.x;await s.walk(clamp(
was-(i%2?-d:d)*near2(p,q,.75),...p.range()),"run"),s.set(p.pick("done")),await s.wait(420);let e2=i%2?d:-d,[a,b]=q.range(),far=clamp(p.x+e2*near2(p,q,1.5),a,b);await s._(g.do(async x=>{
await x.jump(s.ground,far,{high:p.high+16*u}),x.dir=-e2,x.loop(x.pick("party"))})),s.set(p.idle()),await s.wait(650),face8(p,q)}let e=Math.sign(q.x-p.x)||1;if(s.world.together.mood(
p,q)>-3&&s.luck("room for two")<.6){await s.walk(clamp(q.x-e*near2(p,q,.9),...p.range()),"run"),on2=()=>(p.x+q.x)/2,p.dir=-e,await s.wait(300),s.sound("tada"),s.burst(light2.x,y-H5*
.6,["#ffd45e","#ffffff","#ff9ec4"],24,100,2*u),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2);return}s.world.together.bond(p,q,-1),await s.walk(
clamp(q.x-e*near2(p,q,.6),...p.range()),"run");let off2=g.do(async x=>{x.dir=-e,await x.fall(e*320,-320),await sulk2(x)});await s.walk(q.x-e*near2(p,q,.7),"run"),on2=()=>p.x,await s.
all([s._(p.act("done")),off2])}},sword:{for:["cobble:sword"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,S=p.pack.props.sword,held2=gripped(q,S),[d,to]=beside3(p,q,near2(p,q,1.25)),
show2=s.play(id3,{stay:[60,80],taken:!0,to:d});await at3(s,34),await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("thinking")},14e3)),await at3(s,60);let[a,b]=q.
range(),free2=near2(p,q,1.25)+14*u,e=p.x-d*free2>a&&p.x-d*free2<b?-d:d,end=clamp(p.x+e*free2,a,b),[hx,hy]=spot(p,S),grip2=[hx,hy-(S.h-S.grip[1]-.5)*p.cell],sword=null,leaps=g.do(async x=>{
let x0=x.x,high2=Math.max(20*u,s.ground.y-grip2[1]-(x.y-holds(x)[1])),top=e===d?p.x+d*near2(p,q,.5):p.x;x.air=!0,x.on="",x.loop(x.pick("leap"));let mine=lend3(x,"sword",held2),t0=0;
await x.over(900,t=>{x.x=lerp(x0,end,t)+(e===d?(top-x0)*hill(t):0),x.y=s.ground.y-high2*hill(t);let[mx,my]=holds(x);if(!sword&&(t>.5||t>.3&&Math.abs(mx-grip2[0])<5*u)&&(t0=t,sword=
s.prop(S,hx,hy,"",{of:[p,x],cell:p.cell}),p.player.go(81),s.react("notice"),s.sound("clang",{x:hx}),s.burst(hx,grip2[1],["#ffe08a","#ffffff","#ffc53d"],22,90,2*u),x.pack.hands?.up&&
(x.dir=-Math.sign(end-x0)),mine&&x.loop(x.pack.moves.carry.id,{item:"nothing"})),!sword)return;let k=ease(Math.min(1,(t-t0)/.3)),side=x.mirrored?-1:1,turn2=side*Math.PI*(x.pack.hands?.
up?1:.5)*-k,c=lerp(1,x.cell/p.cell,k),ox=(S.w/2-S.grip[0]-.5)*p.cell*c,oy=(S.h/2-S.grip[1]-.5)*p.cell*c,gx=lerp(grip2[0],mx,k)+ox*Math.cos(turn2)-oy*Math.sin(turn2),gy=lerp(grip2[1],
my,k)+ox*Math.sin(turn2)+oy*Math.cos(turn2);sword.at(gx,gy+S.h/2*p.cell,0,turn2,c),k===1&&mine&&!x.item&&(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"sword"}),sword.away(0))}),
x.land(s.ground,x.x),x.dir=x.x<p.x?1:-1,mine?(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"sword",rate:.01}),sword.away(0)):(x.loop(x.pick("party")),s.tick(()=>{if(!sword.el.
isConnected||!x.pack)return!1;let[mx,my]=mouth(x);return sword.at(mx+x.dir*S.h*x.cell/4,my+S.h/2*p.cell,0,-x.dir*Math.PI/2,x.cell/p.cell),!x.gone})),await x.wait(500),s.sound("tada",
{x:x.x}),await x.over(420,t=>x.y=s.ground.y-10*u*hill(t)),x.y=s.ground.y,await x.wait(900),x.dir=e,await x.stride(e>0?x.range()[1]:x.range()[0],x.pack.hands?{...x.pack.moves.carry,
rate:1.8}:quick2(x)),await x.duck(),x.item=null,sword.away(0),await x.wait(900),await x.rise(),await x.act("tickle")},3e4);await s._(until2(p,()=>!!sword,9e3)),p.player.opts={...p.
player.opts,to:e},await show2,p.dir=e,q.gone||await s.walk(clamp(q.x-e*near2(p,q,1.3),...p.range()),"run"),await s._(p.act("failed")),await s._(leaps)}},hat:{for:["rollo:magic"],by:q=>(q.
pack.heavy||0)<1,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u;await s.walk(s.inside(p.x,150)),p.dir=-1;let hat=p.x-24.5*u,lip=s.ground.y-9*u;s.set("egg-magic"),await s.wait(1500);
let into=g.do(async x=>{await over3(x,s,clamp(hat-x.half-26*u,...x.range())),face8(x,p),await x.act("thinking",{rate:1.6}),x.dir=1,x.air=!0,x.on="";let x0=x.x;x.loop(x.pick("leap")),
await x.over(620,t=>{x.x=lerp(x0,hat,t),x.y=lerp(s.ground.y,lip,t)-46*u*hill(t),x.size=1-.85*ease(Math.max(0,t*2-1))}),x.gone=!0,s.sound("gulp",{x:hat})},14e3);if(await s._(into),!q.
gone)return;for(let i=0;i<8;i++)s.bit(hat,lip,{color:"#ffffff",size:2*u,delay:i*30,to:[[rnd7(-14,14)*u,-rnd7(8,24)*u,0]]});await s.wait(1700);let out=g.do(async x=>{x.gone=!1,x.dir=
-1,x.loop(x.pick("party")),await x.over(900,t=>{x.x=hat,x.size=.15+.85*ease(t),x.y=lip-6*u*ease(t)}),await x.over(1300,()=>{});let x1=clamp(hat-x.half*1.3-14*u,...x.range());await hop(
x,x1,s.ground.y,22*u,480),x.land(s.ground,x1),x.size=1,await x.act("done")},12e3);s.react("notice"),s.sound("tada",{x:hat}),s.burst(hat,lip-10*u,["#ffd45e","#ff9ec4","#7fd46a","#ff\
ffff"],30,120,2*u),await s._(until2(p,()=>!q.air&&q.size===1,9e3)),await s.play(p.pick("scared")),await s._(out),s.react("laugh"),await s.play("stuck-shrug")}},zen:{for:["bruno:zen"],
by:q=>has6(q,"shout"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near2(p,q,1.5));s.play(id3,{stay:[58,106],waits:!0});let comes=g.do(async x=>{await over3(x,s,to,
"walk"),x.dir=-d,x.loop(x.pick("quiet"))});await at3(s,58),await s._(comes),await s.wait(500);let honk=g.do(shout2);await s.wait(420),p.dir=d,await s._(p.fall(0,-260)),s.react("ouc\
h"),s.quake(.35),await s._(honk),has6(p,"unmoved")?await s.play(p.pick("unmoved")):await s.play(p.pick("waking")),await s._(g.do(async x=>{await x.act("scared"),x.dir=d,await x.walk(
clamp(x.x+d*90*s.u,...x.range()),"run")}))}},ballet:{for:["gus:ballet"],by:q=>can(q,"steal-ballet"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,1.35)),
show2=s.play(id3,{stay:[24,72]});await at3(s,24);let own3=q.pack.intro("steal-ballet"),dance=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("hello",{rate:1.4}),await x.
play("steal-ballet")},24e3);await s._(until2(p,()=>q.player.id==="steal-ballet"&&q.player.f>=own3+28,14e3));let c=(p.x+q.x)/2,r=Math.abs(p.x-q.x)/2;s.sound("waltz"),await s.carry(1800,
t=>{p.x=clamp(c-d*r*Math.cos(Math.PI*ease(t)),...p.range()),q.x=clamp(c+d*r*Math.cos(Math.PI*ease(t)),...q.range())}),p.player.go(),await show2,s.set(p.pick("quiet")),await s._(dance),
face8(p,q),s.set(p.pick("done")),await s._(g.do(async x=>{let back3=Math.sign(x.x-p.x)||1;await x.walk(clamp(p.x+back3*near2(p,q,2),...x.range())),s.sound("whistle",{x:x.x}),await hop(
x,p.x,s.ground.y,60*u,760),x.land(s.ground,x.x)})),s.react("ouch"),s.quake(.6);let up=s.play(p.pick(has6(p,"flat")?"flat":"faint"));await s._(g.do(async x=>{await x.act("scared");let back3=x.
x>(x.range()[0]+x.range()[1])/2?-1:1;await x.walk(clamp(p.x+back3*near2(p,q,1.2),...x.range())),face8(x,p)})),await up,has6(p,"revive")&&await s.play(p.pick("revive"))}},mirror:{for:[
"gus:mirror"],by:q=>can(q,"steal-mirror"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,{mirror}=p.pack.props,full2=mirror(p.player.dress,82),far=-full2.from[0]*p.cell,[a,b]=p.range(),
room2=Math.max(far+14*u,q.half+far);p.x-room2<a-p.half&&await s.walk(clamp(a-p.half+room2,a,b)),p.dir=-1;let show2=s.play(id3,{stay:[74,89]});await at3(s,60),await s._(g.do(async x=>{
await over3(x,s,clamp(p.x-far-x.half-16*u,...x.range()),"walk"),x.dir=1,x.loop(x.pick("quiet"))},14e3)),await at3(s,74),await s.wait(500);let[mx,my]=[p.x-far,p.y],put2=o=>s.prop(mirror(
{...p.player.dress,...o},82),mx,my-full2.from[1]*p.cell,"",{of:[p,q],cell:p.cell}),old=put2(),clear=put2({empty:2});p.player.stay=null,s.set(p.pick("quiet")),await s._(g.do(x=>x.walk(
clamp(mx,...x.range()),"sneak"))),g.do(async x=>{x.dir=1,x.loop(x.pick("quiet"))}),s.sound("twinkle",{x:mx}),old.away(420),await s.wait(900);for(let i=0;i<2;i++)await s._(p.player.
finish()?p.away():null),s.set(p.pick(i?"tickle":"hello")),await s.wait(450),g.do(x=>x.act(i?"tickle":"hello",{rate:1.2})),await s.wait(1700),s.set(p.pick("thinking")),await s.wait(
350),g.do(x=>x.loop(x.pick("thinking"))),await s.wait(1100);s.react("laugh");let laughs=g.do(x=>x.act("tickle"));await s.wait(500),await s.play(p.pick("scared")),await s._(p.fall(90,
-300)),await s._(laughs),s.sound("slide",{x:mx}),await s.carry(420,t=>clear.at(mx,my-full2.from[1]*p.cell,clear.h*ease(t))),clear.away(0),await s.play(p.pick(has6(p,"shout")?"shout":
"failed"))}},fire:{nice:!0,for:["bruno:fine","cobble:melt"],by:q=>can(q,"spout")||can(q,"steal-fine"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,can(
q,"spout")?1.7:1.3)),[stay,rest]=p.pack.id==="cobble"?[[46,64],65]:[[63,87],112],show2=s.play(id3,{stay});if(await s.wait(2600),can(q,"spout")){let wet=g.do(async x=>{await over3(x,
s,to),x.dir=-d,await x.act("scared"),await x.play("spout")},2e4);await s._(until2(p,()=>q.player.id==="spout",9e3)),await s.wait(900),s.sound("splash",{x:p.x}),s.react("notice"),spray2(
s,()=>[q.x-d*2*u,q.y-q.high*1.1],()=>[p.x,p.y-p.high*.5],1700),await s.wait(700),s.sound("fire",{x:p.x}),steam2(s,p,30),await at3(s,stay[0]),p.player.go(rest),await s.all([show2,s.
_(wet)]),s.set(p.pick("quiet")),await s._(g.do(x=>x.act("done"))),p.dir=d,await s._(p.act("thanks")),s.world.together.bond(p,q,2);return}let sits=g.do(async x=>{await over3(x,s,to,
"walk"),x.dir=-d,await x.play("steal-fine")},24e3);await s._(sits),await at3(s,stay[0]),p.player.go(rest),g.do(x=>x.loop(x.pick("quiet"))),await show2,await s.all([s._(p.act("tickl\
e")),g.do(x=>x.act("tickle"))]),s.world.together.bond(p,q,2)}},duel:{nice:!0,for:["cobble:saber"],by:q=>can(q,"steal-saber"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,far=near2(
p,q,1)+14*u,d=-1;p.x-far<q.range()[0]&&await s.walk(clamp(q.range()[0]+far,...p.range()));let to=p.x-far;p.dir=d;let mine=s.play(id3,{stay:[38,40],duel:!0}),ready=!1,his=g.do(async x=>{
await over3(x,s,to),x.dir=-d,ready=!0,await x.play("steal-saber",{stay:[31,33],duel:!0}),x.loop(x.pick("quiet"))},3e4);await s._(until2(p,()=>ready&&q.player.id==="steal-saber"&&q.
player.f>=31,12e3)),await at3(s,38),await s.wait(300),s.sound("saber");let x0=p.x,x1=q.x,HIT=[[31,27],[45,37],[59,47]];for(let i=0;i<7;i++){let k=i%2?1:-1;p.player.go(HIT[i%3][0]),
q.player.go(HIT[i%3][1]),s.wait(90).then(()=>{s.sound("clang",{x:(p.x+q.x)/2,loud:.6,pitch:1.1+i%3*.18}),s.burst((p.x+q.x)/2,s.ground.y-rnd7(18,30)*u,["#ffffff","#8fe3ff","#ff9ec4",
"#ffe08a"],9,46,1.5*u)}),await s.carry(260,t=>{p.x=clamp(x0+d*k*5*u*hill(t),...p.range()),q.x=clamp(x1+d*k*5*u*hill(t),...q.range())}),await s.wait(150)}s.react("laugh"),p.player.go(
98),q.player.go(66),await s._(Promise.all([mine,his])),await s.all([s._(p.act("thanks")),g.do(x=>x.act("done"))])}},noodle:{nice:!0,for:["bruno:noodle","moby:noodle"],play:async(s,g)=>{
let p=s.pet,q=g.pet,u=s.u,far=near2(p,q,1)+26*u,[d,to]=beside3(p,q,far);p.dir=d;let mid=(p.x+to)/2,y=s.ground.y,plate2=s.prop(PLATE,mid,y,"",{of:[p,q]});s.set(p.idle()),await s.carry(
420,t=>plate2.at(mid,y,(1-ease(t))*plate2.h)),s.sound("clink",{x:mid}),await s.wait(500),await s.walk(clamp(mid-d*(p.half+10*u),...p.range())),p.dir=d,s.set(p.pick("quiet")),await s.
wait(500),await s._(g.do(async x=>{await over3(x,s,clamp(mid+d*(x.half+10*u),...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))})),p.dir=d,s.set(p.pick("quiet"));let sag=()=>{let[
a,b]=mouth(p),[c,e]=mouth(q);return[a,b,c,e]},whole3=!0,low=[.25,.5,.75],along4=k=>{let[a,b,c,e]=sag(),len=Math.abs(c-a);return[lerp(a,c,k),lerp(b,e,k)+hill(k)*Math.min(12*u,len*.22)]};
[0,...low].forEach((k,i)=>s.line("#f2c14e",1.5*u,()=>whole3?[...along4(k),...along4([...low,1][i])]:null,[p,q])),await s.wait(700),plate2.down();let x0=p.x,x1=q.x,meet=Math.max(0,Math.
abs(mouth(q)[0]-mouth(p)[0])/2-1.5*u);if(s.world.together.mood(p,q)>-3&&s.luck("fond")<.65){for(let i=1;i<=4;i++)s.sound("slurp",{x:mid,pitch:1+i*.12}),await s.carry(420,t=>{let k=(i-
1+ease(t))/4*meet;p.x=clamp(x0+d*k,...p.range()),q.x=clamp(x1-d*k,...q.range())}),await s.wait(240);whole3=!1,s.react("laugh"),s.sound("twinkle",{x:mid});for(let i=0;i<7;i++)s.bit(
(p.x+q.x)/2+rnd7(-10,10)*u,s.ground.y-p.high*.8,{text:"♥",color:one(["#ff5f8a","#ff9ec4"]),size:rnd7(8,14)*u*.7,delay:i*120,ms:1300,to:[[rnd7(-12,12)*u,-rnd7(22,46)*u,0]]});await s.
wait(700),await s.all([s._(p.act("tickle")),g.do(x=>x.act("tickle"))]),s.world.together.bond(p,q,3);return}let pulls=g.do(async x=>{x.loop(x.pick("quiet"),{rate:2}),await x.wait(520)});
s.sound("creak",{x:mid}),s.set(p.pick("scared")),await s.carry(520,t=>{p.x=clamp(x0+d*meet*1.7*ease(t),...p.range())}),whole3=!1,await s._(pulls),s.react("ouch"),s.sound("twang",{x:mid}),
s.burst((p.x+q.x)/2,s.ground.y-p.high*.5,["#ffffff","#ffe08a"],12,60,2*u);let full2=g.do(x=>x.act(has6(x,"full")?"full":"done"));await s._(p.fall(-d*160,-240)),await s._(p.act("fai\
led")),await s._(full2)}},bow:{nice:!0,for:["bruno:bow"],by:q=>(q.pack.heavy||0)>=.4&&(q.pack.heavy||0)<1,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,
q,1.1));p.dir=d;let show2=s.play(id3,{stay:[36,86]});await at3(s,40),await s._(g.do(async x=>{await over3(x,s,to),x.dir=d,x.loop(x.pick("quiet"))})),p.player.go(100),await show2;let high2=(q.
pack.body.h-(q.pack.body.over||0))*q.cell*.86;p.air=!0,p.on="",s.set(p.pick("scared"));let x0=p.x;s.sound("hop"),await s.carry(560,t=>{p.x=lerp(x0,q.x,ease(t)),p.y=s.ground.y-high2*
ease(t)-18*u*hill(t)}),s.react("laugh"),p.dir=d,s.set(p.pick("party"));let[a,b]=q.range(),rides=g.do(async x=>{let e=d>0?b:a;Math.abs(e-x.x)<120*u&&(e=e===b?a:b),s.sound("waves",{x:x.
x}),await x.stride(e,x.pack.moves.run||x.pack.moves.walk),x.dir*=-1,s.sound("waves",{x:x.x}),await x.stride(clamp((a+b)/2,a,b),x.pack.moves.run||x.pack.moves.walk),x.loop(x.idle())},
2e4),on2=!0;s.tick(t=>on2?(p.x=q.x,p.dir=q.dir,p.y=s.ground.y-high2-Math.abs(Math.sin(t/130))*2*u,!0):!1),await s._(rides),on2=!1;let side=q.x>(a+b)/2?-1:1;await s._(hop(p,clamp(q.
x+side*near2(p,q,1.1),...p.range()),s.ground.y,16*u,460)),p.land(s.ground,p.x),face8(p,q),await s.all([s._(p.act("thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,3)}},
catch:{for:["moby:caught"],by:q=>has6(q,"snatch")&&has6(q,"gobble"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,reach3=40*u,[a,b]=p.range(),d=p.x+reach3+q.half*2>b?-1:p.x-reach3-
q.half*2<a?1:p.dir;p.dir=d,s.play(id3);let lurks=g.do(async x=>{await over3(x,s,clamp(p.x+d*(reach3+x.half*2.2),...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))}),big=await landed(
s,id3);await s._(lurks),await s.play(p.pick("give"),{item:"minnow",dir:p.dir}),big(),await s.wait(700);let eats=g.do(async x=>{await x.walk(clamp(p.x+d*(reach3+x.reach*.6),...x.range()),
"sneak"),x.dir=-d,await x.act("snatch",{item:"minnow"}),x.dir=d,x.item="minnow",await x.stride(d>0?x.range()[1]-24*u:x.range()[0]+24*u,{...x.pack.moves.carry,rate:1.8}),x.item=null,
await x.act("gobble",{item:"minnow"})},2e4);await s._(until2(p,()=>q.player.id===q.pack.states.snatch[0]&&q.player.f>=14,9e3)),s.react("warn",{most:1}),await s.play(p.pick("robbed"in
p.pack.states?"robbed":"scared")),await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),s.react("laugh"),await s._(eats)}},lash:{for:["moby:caught"],by:q=>!!q.pack.tongue,play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,u=s.u,T2=q.pack.tongue,[a,b]=p.range(),far=34*p.cell,need=far+60*u+q.half*2,d=p.x+need>b?p.x-need<a&&b-p.x>p.x-a?1:-1:p.x-need<a?1:p.dir;p.dir=d,s.play(id3);let lurks=g.
do(async x=>{await over3(x,s,clamp(p.x+d*(far+96*u),...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))}),big=await landed(s,id3);await s._(lurks);let goal=holds(p),from=()=>[q.
x+q.dir*T2.at[0]*q.cell,q.y-T2.at[1]*q.cell];g.do(x=>x.loop(T2.open)),await s.wait(420);let out=0;s.line(T2.colour,3*u,()=>{if(out<0)return null;let[x,y]=from();return[x,y,lerp(x,goal[0],
out),lerp(y,goal[1],out)]},q),s.sound("whoosh",{x:q.x}),await s.carry(200,t=>out=t),s.sound("splat",{x:goal[0],loud:.6}),await s.wait(160),s.react("notice"),s.sound("slurp",{x:q.x}),
s.set(p.pick("scared"));let fish=s.prop(MINNOW,...goal,"",{of:q});d<0&&(fish.el.style.scale="-1 1"),await s.carry(420,t=>{out=1-ease(t);let[x,y]=from();fish.at(lerp(x,goal[0],out),
lerp(y,goal[1],out)+3*u)}),out=-1,fish.away(0);let enjoys=g.do(async x=>{await x.play(can(x,"tap-blep")?"tap-blep":x.pick("tap")),x.loop(x.pick("quiet"))});s.says(p,"…?!",1100),await s.
wait(1200),big({bare:1}),s.says(p,"It was THIS big!",1700),await s._(enjoys),await s.wait(1500);let hides=g.do(async x=>{await x.wait(300),await x.act(has6(x,"hide")?"hide":"tickle"),
x.loop(x.pick("quiet"))},14e3);p.dir=-d,s.set(p.pick("quiet")),await s.wait(600),p.dir=d,await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),await s._(hides)}},snap:{for:["co\
bble:snap"],by:q=>can(q,"steal-snap")&&!!q.pack.tongue,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,T2=q.pack.tongue,[a,b]=p.range(),far=near2(p,q,1)+34*u,tail=14*u;p.x+far+tail>
b&&await s.walk(clamp(b-far-tail,a,b)),p.dir=1;let G=p.pack.props.glove;s.play(id3,{stay:[57,58]});let stands2=g.do(async x=>{await over3(x,s,clamp(p.x+far,...x.range()),"walk"),x.
dir=-1,x.loop(x.pick("quiet"))});await s._(stands2),await at3(s,57),await s.wait(250);let[gx,gy]=spot(p,G),glove=[gx,gy-G.h/2*p.cell],k=0,out=!0,tip2=()=>[q.x+q.dir*T2.at[0]*q.cell,
q.y-T2.at[1]*q.cell];g.do(x=>x.loop(T2.open)),s.line(T2.colour,3*u,()=>{if(!out)return null;let[x,y]=tip2();return[x,y,lerp(x,glove[0],k),lerp(y,glove[1],k)]},[p,q]),s.sound("whoos\
h",{x:q.x}),await s.carry(150,t=>k=t),s.sound("splat",{x:glove[0],loud:.6});let prize=s.prop(G,gx,gy,"",{of:[p,q],cell:p.cell}),low=G.h/2*p.cell;s.set(p.pick("scared")),await s.carry(
230,t=>{k=1-t;let[x,y]=tip2();prize.at(lerp(glove[0],x,t),lerp(glove[1],y,t)+low)}),out=!1;let[a1,b1]=tip2(),[hx,hy]=q.pack.gloved;await s.carry(220,t=>prize.at(lerp(a1,q.x+q.dir*hx*
q.cell,t),lerp(b1,q.y-hy*q.cell,t)+low)),prize.away(0);let snaps=g.do(x=>x.play("steal-snap",{skip:!0}),2e4);await s.wait(1e3),p.dir=1,s.set(p.pick("thinking")),await s._(snaps),s.
react("laugh"),await s._(p.act("tickle"))}},wire:{for:["rollo:wire"],by:q=>!!q.pack.cuts,play:async(s,g)=>{let p=s.pet,q=g.pet,on2=s.ground,c=p.cell,how=q.pack.cuts,[reach3,high2]=how.
at,arm=reach3*q.cell,gap=p.half+(how.eats?22:12)*s.u,noise2=(name2,loud=.7,x2=p.x)=>s.world.sounds.effect(name2,{x:x2,loud}),[d,to]=how.side?[how.side,clamp(p.x+how.side*(gap+arm),
...q.range())]:beside3(p,q,gap+arm),x=clamp(to-d*(gap+arm),...p.range()),hx=x+d*gap,roof2=s.world.above(x)?.y??0,end=[hx,roof2],cookie=s.prop(p.pack.thing("cookie"),x-d*13*c,on2.y,
"",{of:p});s.set(p.idle()),await cookie.up(),await s.wait(400),await s.duck();let guest2,fool,finds2=()=>{let about2=s.world.pets.filter(z=>z!==p&&z!==q&&z.key===on2.key&&!z.gone&&
z.busy!=="secret"),him=about2.find(z=>z.pack.blamed)||about2.find(z=>s.guests.some(o=>o.pet===z))||about2[0];guest2=him&&(s.guests.find(z=>z.pet===him)||s.invite(!0,him)[0]),fool=guest2?.
pet,fool&&(s.crowd.delete(fool),s.apart=fool,guest2.rest=null,guest2.do(async z=>{let k=Math.sign(z.x-x)||1;for(let i=0;i<2;i++){let apart3=s.guests.filter(o=>o!==guest2).map(o=>o.
pet.x+k*(near2(o.pet,z,1)+12*s.u)),out2=clamp(k>0?Math.max(z.x,...apart3):Math.min(z.x,...apart3),...z.range());Math.abs(out2-z.x)>4&&await z.walk(out2),z.dir=-k,z.loop(z.pick("qui\
et")),await z.wait(700)}}))};finds2(),await s.wait(300);let hook=s.prop(HOOK,hx,roof2,"",{of:q}),tied2=!0,left2=3,cutAt2=null,HIDE=[-99,-99,-99,-99],along4=(from2,to2)=>()=>{if(!end)
return null;let[a,b]=end,full2=Math.hypot(a-hx,b-roof2)||1,at4=cutAt2?how.eats?full2-9*s.u:full2*clamp((cutAt2[1]-roof2)/(b-roof2),0,1):full2,put2=k=>clamp(k===0?0:k===3?full2:at4+
(k===1?-3.5:3.5)*s.u,0,full2)/full2,[i,j]=[put2(from2),put2(to2)];return j>i?[lerp(hx,a,i),lerp(roof2,b,i),lerp(hx,a,j),lerp(roof2,b,j)]:HIDE};s.line(WIRE2,s.u,along4(0,1),q,DARK),
s.line(WIRE2,s.u,along4(2,3),q,DARK);let thin=along4(1,2);s.line(WIRE2,s.u,()=>left2>2?thin():end&&HIDE,q,DARK),s.line(DARK,2*s.u,()=>left2===2?thin():end&&HIDE,q),s.line(DARK,s.u,
()=>left2===1?thin():end&&HIDE,q),await s.carry(380,t=>{end[1]=lerp(roof2,on2.y,t*t)-5*s.u,tied2&&hook.at(hx,end[1]+5*s.u)}),noise2("clink",.6,hx),await s.wait(150);let low=on2.y-11*
c,top=Math.max(roof2+34*c,on2.y-62*c),out=roof2-4*c,up=null;p.dir=-d,s.show(x,out),p.dir=-d,s.set("egg-wire"),s.line(WIRE2,s.u,()=>up===!1?null:[x+d*5.5*c,up??roof2,x+d*5.5*c,p.y-18*
c],p,DARK),s.react("notice",{most:2}),await s.carry(800,t=>p.y=lerp(out,lerp(out,low,.6),ease(t)));let crowd=()=>s.guests.filter(z=>z!==guest2&&z!==g),comes=g.do(async z=>{await over3(
z,s,clamp(hx+d*arm,...z.range()),"walk"),z.dir=-d,z.loop(z.pick("quiet"))});await s.wait(350);let from=p.y;await s.carry(700,t=>p.y=lerp(from,low,ease(t))),await s.wait(250);let lick=(n,got)=>{
p.player.opts={...p.player.opts,lick:n,got},p.player.redraw=!0};await s.carry(260,t=>lick(8*t,!1)),cookie.away(0),await s.carry(320,t=>lick(8*(1-t),!0)),lick(0,!1),await s._(comes);
let hand2=()=>[q.x+q.dir*reach3*q.cell,q.y-high2*q.cell],tail=0;if(how.eats){let[a,b]=end;await s.carry(300,t=>{let[i,j]=hand2();end[0]=lerp(a,i,t),end[1]=lerp(b,j,t)}),tied2=!1,await s.
_(g.do(z=>{let from2=z.x,to2=clamp(from2+d*16*s.u,...z.range());return z.over(500,t=>{z.x=lerp(from2,to2,ease(t)),end=hand2()})}))}guest2||finds2(),await s.carry(900,t=>p.y=lerp(low,
top,ease(t))),await s.wait(250);let chips=how.sparks?["#ffe168","#ffffff","#8ff0ff"]:how.burns?FIRE:[WIRE2,"#ffffff",DARK],where=()=>how.eats?[lerp(end[0],hx,.1),end[1]-9*s.u]:[hx,
hand2()[1]],cuts=g.do(z=>z.play(how.play),12e3);await s._(until2(q,()=>q.player.id===how.play,2e3)),cutAt2=where(),how.burns&&s.every(60,()=>{if(left2>2&&q.player.f<how.bites[0]-14||
left2<1)return;let[i,j]=where();for(let k=0;k<6-left2;k++)s.bit(i+rnd7(-2,2)*s.u,j+rnd7(-2,2)*s.u,{color:one(FIRE),size:(5-left2)*s.u,to:[[rnd7(-3,3)*s.u,-rnd7(9,20)*s.u,0]],ms:380})}),
how.eats&&s.tick(()=>left2>0&&q.player.id===how.play&&(end=hand2(),!0));let hang=top;for(let[n,f]of how.bites.entries()){await s._(until2(q,()=>q.player.f>=f,3e3)),left2=2-n;let[i,
j]=where();s.bit(i+d*16*s.u,j-16*s.u,{text:left2?how.word:`${how.word}!`,color:"#ffd23f",size:14,ms:620,to:[[0,-8,1],[0,-10,1],[0,-14,0]]});for(let k=0;k<6;k++)s.bit(i,j,{color:one(
chips),size:1.5*s.u,to:[[rnd7(-11,11)*s.u,rnd7(-9,9)*s.u,0]],ms:360});if(n<2&&s.react(n?"warn":"notice",{most:n?2:1,gap:250}),!left2)break;n&&(p.player.play("egg-cut",{dir:p.dir,cycles:0}),
s.says(p,"!",900));let from2=hang;noise2("creak",.5),hang+=(how.eats?-9:3)*c,await s.carry(how.eats?320:130,t=>p.y=lerp(from2,hang,t)+(how.eats?0:hill(t)*2*c))}let cut4=where(),[sx,
sy]=cut4;if(noise2("twang",.9,sx),noise2("whoosh",.5,sx),s.burst(sx,sy,chips,12,20*s.u,2*s.u),p.player.play("egg-cut",{dir:p.dir,cycles:0}),up=roof2,how.eats){tail=1;let noodle=part3=>()=>{
if(tail<=0)return null;let[i,j]=hand2(),floor=on2.y-1.5*s.u,turn2=i+q.dir*4*s.u;return part3?[turn2,floor,turn2+q.dir*34*s.u*tail,floor]:[i,j,turn2,floor]};s.line(WIRE2,s.u,noodle(
0),q,DARK),s.line(WIRE2,s.u,noodle(1),q,DARK),s.carry(2800,t=>tail=1-.8*t)}else{let foot=on2.y-2.5*s.u,long=foot-sy,lean2=0;s.line(WIRE2,s.u,()=>[hx,foot,hx+d*long*Math.sin(lean2),
foot-long*Math.cos(lean2)],q,DARK),s.carry(520,t=>lean2=1.57*t*t+.12*Math.sin(t*9)*(1-t))}end=null;{let tip2=[sx,sy];s.line(WIRE2,s.u,()=>tip2&&[hx,roof2,lerp(hx,tip2[0],.55)-(tip2[0]-
hx)*.3,lerp(roof2,tip2[1],.55)],q,DARK),s.line(WIRE2,s.u,()=>tip2&&[lerp(hx,tip2[0],.55)-(tip2[0]-hx)*.3,lerp(roof2,tip2[1],.55),...tip2],q,DARK),s.carry(520,t=>tip2=[hx+(sx-hx)*(1-
t)+Math.sin(t*11)*16*s.u*(1-t*.6),lerp(sy,roof2,t*t)]).then(()=>tip2=null)}await s.wait(600);let y0=p.y,[mx,my]=[p.x-d*15*c,y0-12*c],goal=fool?fool.x+Math.sign(p.x-fool.x)*(fool.half+
5*s.u):p.x-d*(p.half+9*s.u),loose=s.prop(p.pack.thing("cookie"),mx,my,"",{of:fool?[p,fool]:p});await s.carry(clamp((on2.y-y0)/c*6.5,160,460),t=>{p.y=lerp(y0,on2.y,t*t),up=lerp(roof2,
on2.y-40*c,t),loose.at(mx,lerp(my,on2.y-14*c,t*t))}),noise2("rolling",.6,goal);let cx=mx,rolling=!0,rolls=s.carry(clamp(Math.abs(goal-mx)*3,420,1500),t=>{let k=1-(1-t)**2;cx=lerp(mx,
goal,k),rolling=t<1,loose.at(lerp(mx,goal,k),lerp(on2.y-14*c,on2.y,Math.min(1,t*5))-Math.abs(Math.sin(t*Math.PI*3))*(1-t)*14*c,0,(goal-mx)/(5*c)*k)});s.land(on2,x),p.dir=-d,s.shake(
4);let last=up;s.carry(260,t=>up=lerp(last,p.y-18*c,t)).then(()=>up=!1),s.react("ouch",{gap:160}),s.eyes=()=>rolling?cx:p.x,await s.play("egg-cut-end",{skip:!0,rate:1.35}),await s.
_(rolls),await s._(cuts);let look2=async(at4,what2)=>{s.eyes=()=>at4.x;for(let z of crowd())Math.abs(at4.x-z.pet.x)>4&&!z.doing&&face8(z.pet,at4),await s.wait(120);s.react(what2,{most:3,
who:at4})};if(fool){face8(p,fool),s.set(p.pick("quiet")),s.says(p,`${fool.name}!`);let points=g.do(async z=>{face8(z,fool),z.loop(z.pick("quiet"))});await look2(fool,"blame"),await s.
_(points),noise2("sting",.9,fool.x),await s._(guest2.do(async z=>{face8(z,p),z.loop(z.pick("quiet")),await z.wait(700),noise2("cricket",.6,z.x),await z.wait(1e3),z.pack.blamed?await shout2(
z):(s.says(z,"Me?!",1300),await z.act("scared")),z.loop(z.pick("quiet"))})),await s.wait(300)}else{let stares=[z=>can(z,"stare")?"stare":can(z,"idle-front")?"idle-front":z.pick("qu\
iet"),{stay:[20,76]}];face8(p,q),s.set(p.pick("quiet")),s.says(p,"?!"),await s.wait(1e3),g.do(async z=>z.loop(stares[0](z),stares[1])),await s.wait(500),s.says(q,"It was YOU!",1700),
noise2("knock",.7,q.x),await s.wait(900),s.set(stares[0](p),stares[1]),await s.wait(500),noise2("sting",.9);let up2=t=>p.size=q.size=1+.35*t;s.risks.push(()=>up2(0)),await s.carry(
180,t=>up2(ease(t))),await s.wait(900),noise2("cricket",.6),await s.wait(1500),await s.carry(320,t=>up2(1-ease(t)))}let tells=g.do(async z=>{z.dir=-d,how.eats&&await z.over(500,t=>tail=
.2*(1-t)),await z.play(can(z,how.tell)?how.tell:z.pick("hello"),{rate:1.35}),z.loop(z.pick("quiet"))},12e3);await s.wait(700),face8(p,q),s.set(p.pick("quiet")),guest2?.do(z=>{face8(
z,q),z.loop(z.pick("quiet"))}),await look2(q,"gotcha"),s.says(p,"?!"),await s._(tells);let caught=g.do(async z=>{face8(z,p),await z.act("scared"),z.dir=d,z.loop(z.pick("quiet"))});
if(await s.wait(500),fool){s.wait(1300).then(()=>(s.eyes=()=>fool.x,s.react("laugh")));let laughs=s.wait(900).then(()=>s._(p.act("tickle")));await s._(guest2.do(async z=>{z.dir=goal<
z.x?-1:1,z.loop(z.pick("quiet")),z.pack.blamed&&z.play("snap"),await z.wait(260);let[i,j]=mouth(z);await z.over(140,t=>loose.at(lerp(goal,i,t),lerp(on2.y,j+4*c,hill(t/2)),0,0,1-t/2)),
loose.away(0),noise2("crack",.6,i),s.burst(i,j,["#dba45c","#5a3420"],8,14*s.u,1.5*s.u),await z.wait(500),await z.act("thanks")})),await laughs}else{p.dir=-d;let{eat}=p.pack.foods.find(
f=>f.id==="cookie"),far=p.apart("cookie",eat);await s.carry(200,t=>loose.at(lerp(goal,p.x-d*far,t),on2.y-hill(t)*10*c)),loose.away(0);let got=await s._(p.grab("cookie",eat));await s.
play(eat,{item:"cookie",skip:got})}await s._(caught)}}};var COLOURS2=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff","#7fd46a","#6cc4ec"],rnd8=(a,b)=>a+Math.random()*(b-a),poof2=(s,p)=>{if(p.pack.costume)for(let i=0;i<12;i++)s.bit(p.x+rnd8(-1,
1)*p.half,p.y-rnd8(.1,1)*p.high,{color:one(["#ffffff","#cfc8d4","#a59fae"]),size:rnd8(4,8)*s.u,to:[[rnd8(-14,14)*s.u,rnd8(-16,-4)*s.u,0]],ms:rnd8(350,650)})},COURSE=700;function planRace(l,shared){
let out=l.map(x=>({...x,late:0,time:COURSE/x.pace+x.fall}));if(!shared)return out;let order2=[...out].sort((a,b)=>a.time-b.time||a.at-b.at);return order2[0].fall&&order2[1]&&order2.
splice(0,2,order2[1],order2[0]),order2.reduce((a,b)=>{let time=Math.max(b.time,a.time*1.06);return b.fall?b.late=time-b.time:b.pace=COURSE/time,b.time=time,b}),out}var WHOLE2=["par\
ty","heroes","race"],BUSY2=["held","drop","thrown","secret","moment","group","danger","play"],Guest=class{constructor(pet,lead){this.pet=pet,this.list=[],this.rest=null,pet.go(async()=>{
for(pet.cast=lead;!this.over;){let fn2=this.list.shift();fn2?(this.doing=!0,await fn2(pet),this.doing=!1):(await pet.wait(60),await this.rest?.(pet))}await this.onlooker?.over(),await pet.
back(),await pet.settle()},"group"),this.run=pet.run}get here(){return!this.pet.dead&&this.run===this.pet.run}do(fn2,most=9e3){let t0=now(),done2=!1;return this.list.push(async p=>{
await fn2(p),done2=!0}),new Promise(ok=>{let look2=()=>done2||!this.here||now()-t0>most?ok():setTimeout(look2,50);look2()})}free(cut4=!1){this.over=!0;let stop=()=>{let p=this.pet;
!this.here||!cut4&&!this.doing||p.go(async()=>{await p.back(),await p.settle()})};cut4?stop():setTimeout(stop,5e3)}},GROUP={party:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)];s.
every(430,()=>{let p=one(all2);s.burst(p.x+rnd8(-60,60),p.y-p.high-rnd8(10,90),COLOURS2,14,60,s.u*2)});let kids=[-1,1].map(k=>{let at4=k<0?Math.min(...all2.map(p=>p.x-p.half)):Math.
max(...all2.map(p=>p.x+p.half));return s.little({x:s.inside(at4+k*14*s.u),watch:()=>s.pet.x})});for(let k of kids)k.rise().then(()=>k.alive&&k.set("happy"));s.every(700,()=>{let k=one(
kids);k.alive&&!k.moves.length&&k.hop()}),s.each(l,p=>p.loop(p.pick("party"))),s.set(s.pet.pick("party")),await s.wait(7500);for(let p of all2)s.world.count(p,"party")},heroes:async(s,l)=>{
let all2=[s.pet,...l.map(g=>g.pet)].sort((a,b)=>a.x-b.x),mid=s.pet.x;for(let p of all2)p.dir=p.x>mid?-1:1;s.shade(.35);let each=all2.map(async(p,i)=>{await s.wait(i*260);let g=l.find(
q=>q.pet===p),show2=async q=>{poof2(s,q),q.costume(q.pack.costume);let long=Math.min(...q.pack.states.hero.map(id3=>q.pack.total(id3)/q.pack.fps(id3)));await q.act("hero",long<1.6?
{cycles:Math.ceil(2.6/long)}:{}),poof2(s,q),q.costume()};await(g?g.do(show2,12e3):s._(show2(p)))});await s.all(each),s.shade(0);for(let p of all2)s.world.count(p,"heroes")},race:async(s,l)=>{
let p0=s.pet,{x0,x1}=s.ground,left2=p0.x-x0>x1-p0.x,d=left2?-1:1,u=s.u,all2=[p0,...l.map(g=>g.pet)].sort((a,b)=>b.high-a.high),n=all2.length,tall=s.ground.y-s.screen.y0,step3=clamp(
Math.min(tall*.26,tall-all2[0].high*1.3)/n,0,8*u),runs4=q=>q.pack.moves.run||q.pack.moves.walk,nose=new Map(all2.map(q=>[q,(q.dir=d,q.front(runs4(q).id,0))])),tail=Math.max(...all2.
map(q=>q.half+nose.get(q))),from=(left2?x1:x0)+d*tail,lean2=i=>d*(n-1-i)*step3*.9,goal=(left2?x0:x1)-d*Math.min((x1-x0)*.3,60*u+step3*n),tell=(p,fn2)=>{let g=l.find(q=>q.pet===p);return g?
g.do(fn2,15e3):s._(fn2(p))},deep=step3*(n-1)+3*u,track=s.box(x0,s.ground.y-deep,x1-x0,deep,"z-index:0;overflow:hidden").el.appendChild(el("div","pxm-track"));track.style.setProperty(
"--lane",step3+"px");for(let x of[from,goal]){let e=track.appendChild(el("div","pxm-line"));e.style.transform=`skewX(${-d*42}deg)`,e.style.left=x-x0-1.5*u+"px",e.style.width=3*u+"p\
x"}if(await s.all(all2.map((p,i)=>tell(p,async q=>{q.row=i+1,q.over(700,t=>q.lane=-step3*(n-1-i)*t),await q.walk(from+lean2(i)-d*nose.get(q),"run"),q.dir=d,q.loop(q.idle())}))),s.shared)
for(let q of all2)q.clumsy=!1;let out=null,bird=referee(s,()=>d*Math.max(...all2.filter(q=>q!==out).map(q=>d*q.x)),all2),cheat=cheater(all2,s);bird&&await bird.come(from+d*34*u,s.ground.
y-all2[0].high*1.15-10*u);for(let n2 of["3","2","1"]){if(n2==="1"&&cheat){let start=q=>from+lean2(all2.indexOf(q))-d*nose.get(q);await tell(cheat,async q=>{let m=runs4(q);if(await q.
stride(start(q)+d*80*u,{...m,rate:(m.rate||1)*2}),bird)return q.loop(q.pick("quiet"));await q.wait(700),await q.act(q.has("shout")?"shout":"failed",{rate:1.5})}),await bird?.foul(cheat,
tell)?(out=cheat,tell(cheat,async q=>{let was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.walk(clamp(from-d*q.half*2,...q.range())),q.dir=d,q.loop(sulks(q))})):await tell(cheat,
async q=>{await q.stride(start(q),{...q.pack.moves.walk,rate:2}),q.dir=d,q.loop(q.idle())})}bird?s.says({x:bird.x,y:bird.y-12*u},n2,540):s.bit((x0+x1)/2,s.ground.y-p0.high*1.4,{text:n2,
color:"#ffd45e",size:34,to:[[0,-8,1],[0,-26,0]],ms:700}),await s.wait(600)}let first=null,last=null,behind=0,falls=s.luck("slips")<.35?s.pickOne("who slips",all2.filter(q=>q!==out&&
q.has("slip"))):null,speed=q=>runs4(q).speed*q.pack.fps(runs4(q).id)*(runs4(q).rate||1),field2=all2.filter(q=>q!==out),plan=planRace(field2.map(q=>({pace:s.between(62,82,"pace",q)+
clamp((speed(q)-70)*.1,-5,5),fall:q===falls?q.pack.total("slip")/q.pack.fps("slip")/1.7:0,at:s.shared?s.shared.cast.indexOf(q.id):0})),!!s.shared);await s.all(all2.filter(q=>q!==out).
map(p=>tell(p,async q=>{let m=runs4(q),{pace:fast,late:late3}=plan[field2.indexOf(p)],pace={...m,through:!0,rate:(m.rate||1)*fast/speed(q)},end=goal+lean2(all2.indexOf(q))-d*nose.get(
q);if(q===falls){let from2=q.x,began=now();await q.stride(lerp(from2,end,rnd8(.35,.65)),pace);let ran=now()-began,way=Math.abs(q.x-from2),fell=now();await q.act("slip",{rate:1.7});
let left3=Math.abs(end-q.x)*ran/Math.max(1,way),long=Math.abs(end-from2)/(COURSE*u),more=(now()-fell)*(long-1)+late3*long*1e3;pace.rate*=clamp(left3/Math.max(1,left3+more),.6,2.2)}
await q.stride(end,pace),first||s.burst(goal,q.y-q.high,COLOURS2,22,80,s.u*2),first||=q,last&&(behind+=(last.half+q.half)*.85),last=q;let mine=clamp((left2?x0:x1)-d*(first.half+behind),
...q.range()),was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.stride(mine,runs4(q)),q.dir=-d,q.loop(q===first?q.pick("party"):q.idle())})));for(let q of all2)q.clumsy=void 0;track.
classList.add("pxm-gone"),await s.all([s.wait(1300),bird?.leave()]),first&&s.world.count(first,"won")},snow:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)],tell=(p,fn2)=>{let g=l.
find(q=>q.pet===p);g?g.do(fn2):fn2(p)};for(let i=0;i<9;i++){let p=all2[i%all2.length],q=s.pickOne("hit",all2.filter(x=>x!==p)),d=Math.sign(q.x-p.x)||1,a=[p.x+d*p.half*.7,p.y-p.high*
.55],b=[q.x+rnd8(-8,8),q.y-q.pack.body.h*q.cell*rnd8(.4,.8)];tell(p,x=>{x.dir=d,x.loop(x.pick("kick"))}),await s.wait(260),s.bit(...a,{color:"#f3f6ff",size:5*s.u,ms:460,to:Array.from(
{length:8},(_,k)=>{let t=(k+1)/8;return[(b[0]-a[0])*t,(b[1]-a[1])*t-60*hill(t)]})}),await s.wait(460),s.burst(...b,["#fff","#dbe8f4"],9,36,2*s.u);let x0=q.x;tell(q,x=>{x.dir=-d,x.loop(
x.pick(i>5?"tickle":"scared")),x.over(160,t=>{x.x=clamp(x0+d*5*s.u*t,...x.range())})}),await s.wait(320)}s.each(l,p=>p.loop(p.pick("tickle"))),await s.play(s.pet.pick("tickle"))}},
SCENES={...DOUBLES,...PRANKS,...PLAYS2,...PESKY,...MISCHIEF,...HOUSECALLS,...COURT,...DRAGON,...NESTS},KIND={anyone:()=>!0,everybody:()=>!0,"one-that-flies":p=>!!p.pack.moves.fly,"\
one-that-hangs":p=>!!p.pack.hang,"a-heavy-one":p=>(p.pack.heavy||0)>0,"a-light-one":p=>!p.pack.heavy},brought=packs3=>new Map(packs3.flatMap(pack=>(pack.scenes||[]).map(x=>{let mine=p=>p.
pack.id===pack.id,fits2=p=>!mine(p)&&(KIND[x.with]?.(p)??p.pack.id===x.with),theirs=x.starts==="them",several=x.with==="everybody",may=(me,q)=>!me.world||(!x.only||me.world.together.
tie(me.id,q.id)===x.only)&&(!x.if||pack.ok(x.if,me,q));return[`${pack.id}:${x.id}`,{name:x.name,often:x.often,mood:x.mood??0,several,lead:theirs?fits2:mine,with:(q,lead)=>theirs?mine(
q)&&may(q,lead):fits2(q)&&may(lead,q),play:async(s,who2)=>{let them=several?who2:s.invite(!0,who2)[0];them&&await(theirs?x.play(s,them,s.pet):x.play(s,void 0,them))}}]}))),MOODS2={
party:1,heroes:1,snow:1,campfire:2,tower:1,lullaby:1,chase:-2,wake:-2,fish:-2,squatter:-1},LONGEST2=75e3,NEAR2=380,TRY=.4,pickBy=(l,weight)=>{let n=Math.random()*l.reduce((sum2,x)=>sum2+
weight(x),0);return l.find(x=>(n-=weight(x))<0)??l[0]},Together=class{book=new Map;constructor(world){this.world=world,this.dangers=new Set,this.ice=new Ice(world),this.brought=brought(
world.packs),this.score=new Map,this.spots=new WeakMap}know(){this.brought=brought(this.world.packs)}scene(id3){return SCENES[id3]||this.brought.get(id3)}nameOf(id3){return this.brought.
get(id3)?.name}others(lead,asked=!1){let w=this.world,x=this.sharing(lead);return(x?x.cast.map(id3=>w.pets.find(p=>p.id===id3)).filter(Boolean):w.pets).filter(p=>p!==lead&&this.inRoom(
p)===this.inRoom(lead)&&!this.resting(p)&&!p.held&&!p.air&&!p.silent&&p.status==="idle"&&w.standing(p).some(s=>s.key===lead.key)&&(asked?!["held","drop","thrown"].includes(p.busy):
!BUSY2.includes(p.busy)&&!p.asleep&&p.key===lead.key))}inRoom(p){return!!this.room?.ids.includes(p.id)}resting(p){return this.inRoom(p)&&!!this.room.rests?.includes(p.id)}sharing(p){
let x=p.shared;return x&&(p.scene?.shared===x||now()<x.until)?x:null}async perform(id3,cast2,luck){let mine=this.next={};for(let i=0;i<50&&this.next===mine;i++){let l=cast2.map(id4=>this.
world.pets.find(p=>p.id===id4)),[lead]=l;if(l.includes(void 0)||this.world.still||!(GROUP[id3]||this.scene(id3)))return!1;if(!lead.held&&!lead.air&&!lead.silent){if(lead.shared={cast:cast2,
luck,until:now()+15e3},this.others(lead,!0).length===l.length-1&&this.ready(id3,lead,!0))return this.play(id3,lead,!0),!0;lead.shared=null}await new Promise(ok=>setTimeout(ok,200))}
return!1}get choices(){let s=this.world.settings;return Object.keys(GROUP).filter(k=>k!=="snow"||s.season&&isWinter(new Date))}scenes(ids2=this.world.pets.map(p=>p.id)){return ids2.
length<2?[]:[...this.choices,...Object.keys(SCENES),...this.brought.keys(),"steal"].filter(id3=>GROUP[id3]||this.possible(id3,ids2))}tie(a,b){let n=bondOf(this.world.save,pair2(a,b));
return n>=FRIENDS?"friends":n<=RIVALS?"rivals":""}mood(p,q){return this.inRoom(p)&&this.inRoom(q)?BORN[pair2(p.pack.id,q.pack.id)]??0:bondOf(this.world.save,pair2(p.id,q.id))}bond(p,q,n){
if(!n||p===q||p.friend||q.friend)return;let w=this.world,k=pair2(p.id,q.id),was=bondOf(w.save,k),is2=clamp(was+n,-BOND,BOND)||(k in BORN?Math.sign(n):0);if(is2?w.save.bonds[k]=is2:
delete w.save.bonds[k],is2>=FRIENDS&&was<FRIENDS)for(let x of[p,q])w.count(x,"friend");w.store()}after(id3,lead,pets){let n=this.scene(id3)?.mood??MOODS2[id3]??0;for(let q of pets)
this.bond(lead,q,n),n<0&&this.tricked(lead)}tricked(p){this.score.set(p.id,(this.score.get(p.id)||0)+1),this.last=p.id}culprit(){let l=this.world.pets,worst=p=>(this.score.get(p.id)?
1e3+(p.id===this.last?1e3:0):0)+(p.pack.pranks?.chase?100:0)+l.length-l.indexOf(p);return l.reduce((a,b)=>worst(b)>worst(a)?b:a,l[0])}even(q){this.score.delete(q.id)}any(lead){let l=this.
others(lead),{odds}=this.world;if(!l.length||odds.lead===lead.id||this.inRoom(lead)&&!this.room.host)return!1;let can2=id4=>this.ready(id4,lead),close=l.some(q=>this.mood(lead,q)>=
FRIENDS),sour=l.some(q=>this.mood(lead,q)<=RIVALS),fed=l.some(q=>q===this.culprit()&&(this.score.get(q.id)||0)>=2),wish=[...Object.entries(lead.pack.pranks||{}).map(([id4,k])=>[id4,
id4==="wake"?0:k*4]),["revenge",fed?30:0],["share",close?8:sour?5:2],["sit",close?8:0],["huff",sour?8:0],...["hide","goal","copy","band","photo","yawn"].map(id4=>[id4,3]),...["behi\
nd","shove"].map(id4=>[id4,sour?6:2]),["ice",3],["court",8],["dragon",5],["carol",isChristmas(new Date)&&this.world.settings.season?9:0],...[...this.brought].map(([id4,x])=>[id4,x.
lead(lead)?x.often*2:0])].filter(([id4,k])=>k>0&&can2(id4));wish.push(["",5],...this.choices.filter(id4=>!WHOLE2.includes(id4)||can2(id4)).map(id4=>[id4,2]));let[id3]=pickBy(odds.fresh(
"scene:",wish,x=>x[0]),x=>x[1]);return id3?this.play(id3,lead):this.world.meet(),this.world.pets.some(p=>p.busy&&(p===lead||!id3&&l.includes(p)))?(odds.lead=lead.id,odds.took("scen\
e","scene:"+id3),!0):!1}rouse(lead){return!lead.pack.pranks?.wake||this.world.odds.t<(this.roused||0)||!this.ready("wake",lead)?!1:(this.roused=this.world.odds.t+WAKE.minutes*60*this.
world.odds.busy,Math.random()<WAKE.chance&&this.play("wake",lead),lead.busy==="group")}ready(id3,lead,asked=!1){if(id3==="steal")return this.world.family.length>1;let make2=this.scene(
id3);return(make2?.whole||WHOLE2.includes(id3))&&!asked&&this.world.pets.some(p=>p.air||BUSY2.includes(p.busy))?!1:make2?(lead?[lead]:this.world.pets).some(p=>!p.held&&make2.lead(p)&&
this.partners(id3,p,asked).length>(make2.few||2)-2):!!GROUP[id3]&&!!lead&&this.others(lead,asked).length>0}possible(id3,ids2){if(id3==="steal")return ids2.length>1;let make2=this.scene(
id3);if(make2.few)return this.world.pets.filter(p=>ids2.includes(p.id)&&make2.lead(p)).length>=make2.few;let l=this.world.packs.filter(p=>ids2.includes(p.id)).map(pack=>({pack}));return l.
some(p=>make2.lead(p)&&l.some(q=>q!==p&&(!make2.with||make2.with(q,p))))}partners(id3,lead,asked){let make2=this.scene(id3),picked=make2.pick?.(lead);return picked?picked.filter(p=>!p.
held&&!p.air&&p.status==="idle"):(make2.sleepers&&!asked?this.asleep(lead):this.others(lead,asked)).filter(p=>!make2.with||make2.with(p,lead))}asleep(lead){return this.world.pets.filter(
p=>p!==lead&&p.asleep&&!p.roof&&!p.held&&p.key===lead.key)}play(id3,lead,asked=!1){if(lead&&this.inRoom(lead)&&!this.sharing(lead)){if(!asked&&!this.room.host||this.resting(lead))return;
id3!=="steal"&&this.ready(id3,lead,asked)&&this.room.start(id3,lead,[lead,...this.others(lead,asked)]);return}if(id3==="steal")return this.steal(lead,asked);if(this.scene(id3))return this.
prank(id3,lead,asked);!GROUP[id3]||this.world.still||!lead||lead.go(async()=>{await lead.down(),lead.cast=lead;let s=lead.scene=new Scene(lead);s.asked=asked,s.name=id3;let l=WHOLE2.
includes(id3)?await this.everybody(s):s.invite(asked);l.length&&(await s.gather(l),await s._(Promise.race([GROUP[id3](s,l),s.wait(LONGEST2)])),this.after(id3,lead,l.map(g=>g.pet)),
lead.scene.close(),await lead.settle())},"group")}start(id3,lead){this.play(id3,GROUP[id3]||this.scene(id3)&&this.ready(id3,lead,!0)?lead:null,!0)}prank(id3,lead,asked=!1){lead||=one(
this.world.pets.filter(p=>this.ready(id3,p,asked))),!(!lead||this.world.still||!this.ready(id3,lead,asked)||this.inRoom(lead)&&!this.sharing(lead))&&lead.go(async()=>{await lead.down(),
lead.cast=lead,await this.act(id3,lead.scene=new Scene(lead),asked),lead.scene?.close(),await lead.settle()},"group")}async act(id3,s,asked){let make2=this.scene(id3);s.asked=asked,
s.name=id3,make2.whole&&(asked=!0,await this.land(s));let l=this.partners(id3,s.pet,asked);if(!l.length)return;let n=make2.mood??MOODS2[id3]??0,who2=make2.several?s.invite(asked):pickBy(
l,q=>Math.max(1,6+Math.sign(n)*this.mood(s.pet,q)));await s._(Promise.race([make2.play(s,who2),s.wait(make2.longest??LONGEST2)])),this.after(id3,s.pet,make2.several?who2.map(g=>g.pet).
filter(q=>!make2.with||make2.with(q,s.pet)):[who2])}async land(s){this.hush=s;let up=p=>p!==s.pet&&(p.air||["held","drop","thrown"].includes(p.busy));for(let i=0;i<30&&this.world.pets.
some(up);i++)await s.wait(100)}async everybody(s){return await this.land(s),s.invite(!0)}guests(lead,asked,only2){return this.others(lead,asked).filter(p=>!only2||p===only2).map(p=>new Guest(
p,lead))}stage(lead,wide3){let here=lead.ground,size2=s=>s.x1-s.x0;if(size2(here)>=wide3*.9)return here;let l=this.world.reach(lead).filter(s=>!s.hang&&!s.high&&size2(s)>size2(here));
return l.filter(s=>size2(s)>=wide3*.9).sort((a,b)=>Math.abs(a.y-here.y)-Math.abs(b.y-here.y))[0]||l.sort((a,b)=>size2(b)-size2(a))[0]||here}async gather(stage2,guests,free2=0,edge3=0){
let lead=stage2.pet,all2=[lead,...guests.map(g=>g.pet)].sort((a,b)=>a.x-b.x),wide3=all2.reduce((n,p)=>n+p.half*2.7,free2+Math.abs(edge3)),s=this.stage(lead,wide3),k=Math.min(1,(s.x1-
s.x0)/wide3),x=clamp(lead.x-wide3*k/2,s.x0,Math.max(s.x0,s.x1-wide3*k));edge3<0&&(x-=edge3*k);let spots2=new Map;for(let p of all2)spots2.set(p,x+p.half*1.35*k),x+=(p.half*2.7+(p===
lead?free2:0))*k;let mid=(s.x0+s.x1)/2,go=async p=>{let to=spots2.get(p);p!==lead&&(p.looks=()=>stage2.open?{x:lead.x,y:lead.y-lead.high*.5}:null,await p.wait(60+Math.random()*(160+
420*temperOf(p).wakes)),p.looks=null),p.key!==s.key?await p.jump(s,to):await p.walk(to,"run"),p.dir=p===lead?to>mid?-1:1:to>spots2.get(lead)?-1:1,p.loop(p.idle())};await stage2.all(
[go(lead),...guests.map(g=>g.do(go))])}onStage(p,stage2){let w=this.world;w.still||this.others(p).filter(q=>Math.abs(q.x-p.x)<NEAR2*w.unit+p.half+q.half).forEach(q=>{let{wakes,nosy}=temperOf(
q);setTimeout(()=>{if(!stage2.open)return;if(Math.abs(q.x-p.x)<this.beside(q,p)-4||Math.random()<.3+nosy*.7)return this.watch(q,p,stage2);if(q.busy)return;let till=now()+1500+Math.
random()*3e3,looks2=()=>stage2.open&&now()<till?{x:p.x,y:p.y-p.high*.5}:null;q.looks=looks2},300+Math.random()*(700+wakes*1600))})}gape(p){let w=this.world;if(!w.still)for(let q of w.
pets)q===p||q.busy||q.asleep||q.held||q.air||q.silent||q.roof||q.status!=="idle"||Math.abs(q.x-p.x)>NEAR2*w.unit+p.half+q.half||q.go(async()=>{q.loop(q.pick("quiet")),q.looks=()=>({
x:p.x,y:p.y-p.high*.5}),await q.wait(200+Math.random()*(300+700*temperOf(q).wakes)),q.dir=p.x<q.x?-1:1,await q.wait(200+Math.random()*400),await q.act(this.mood(q,p)<=RIVALS||Math.
random()<.4?"tickle":"scared")},"watch")}show(q){return shows(this.world.pets).find(s=>s.pet.key===q.key&&!s.pet.gone)}inMiddle(q){let s=this.show(q);if(!s||s.passes||showOf(q))return;
let pets=this.world.pets,[x0,x1]=q.range(),[a,b]=middle(s,pets),out=outside(q,[a,b],[x0,x1]);if(out===void 0)return;let d=out<(a+b)/2?-1:1,free2=x=>pets.every(o=>o===q||o.gone||o.key!==
q.key||showOf(o)&&o!==s.apart||Math.abs(o.bound-x)>(o.half+q.half)*.9);for(let x=out;x>=x0&&x<=x1;x+=d*8*this.world.unit)if(free2(x))return x;return out}patience(q,x){let[a,b]=[q.x,
x].sort((m,n)=>m-n);return b-a>q.half*4&&this.world.pets.some(o=>o!==q&&!o.gone&&o.key===q.key&&!showOf(o)&&o.x>a&&o.x<b)?5e3:this.passing(q)?2e3:0}passing(q){let s=this.show(q),t=now(),
any=!1;for(let p of s?this.world.pets.filter(p2=>showOf(p2)===s):[]){let was=this.spots.get(p);!was||t-was.t>400?this.spots.set(p,{x:p.x,t,moves:!0}):t-was.t>90&&this.spots.set(p,{
x:p.x,t,moves:Math.abs(p.x-was.x)>2*this.world.unit}),any||=!!p.way||this.spots.get(p).moves}return any}beside(q,p){return p.pack.W/2*p.cell*.9+q.half}seat(q,p){let room2=this.beside(
q,p),[a,b]=q.range(),side=q.x<p.x?-1:1,free2=x=>this.world.pets.every(o=>o===q||o===p||o.gone||o.key!==q.key||Math.abs(o.bound-x)>(showOf(o)?wide(o)+q.half:(o.half+q.half)*.85));return Math.
abs(q.x-p.x)>=room2-4&&free2(q.x)?q.x:[side,-side].flatMap(k=>Array.from({length:12},(_,i)=>p.x+k*(room2+i*24*this.world.unit))).filter(x=>x>=a&&x<=b).find(free2)??q.x}attend(q){let s=this.
show(q);if(!s||s.pet.busy!=="group"||s.missed?.has(q)||this.hush?.open||this.world.still||this.world.calm())return!1;let o=new Onlooker(q,s);return q.go(async()=>{await o.notice(this.
inMiddle(q)!==void 0);let till=now()+1e3*(8+22*o.temper.nosy)*(.7+Math.random()*.6);for(;s.open&&now()<till;)await q.wait(100),await o.live();(s.missed||=new Set).add(q),await o.over(),
await q.back()},"watch"),!0}watch(q,p,stage2){if(!stage2.open||!this.others(p).includes(q))return;let like=p.pack.crowd?.[stage2.secret?.id],mood=this.mood(q,p),o=new Onlooker(q,stage2,
{eyes:()=>p.gone?q.x:p.x,like});q.go(async()=>{let inside3=Math.abs(q.x-p.x)<this.beside(q,p)-4;if(await o.notice(inside3),inside3){let to=this.seat(q,p);Math.abs(to-q.x)>4&&await o.
walk(to)}else o.stand();let mine=q.reaction("secret",p,stage2.secret?.id);mine&&(q.looks=null,await q.respond(mine,p),o.look());let till=now()+1e3*(6+16*o.temper.nosy)*(.7+Math.random()*
.6),next=now()+1500+Math.random()*1500;for(;stage2.open&&now()<till;)await q.wait(100),await o.live(),!(now()<next||like==="dance")&&(next=now()+3500+Math.random()*3e3,!(!o.minds||
!stage2.open)&&(await q.act(like==="laugh"?"tickle":like==="scared"?"scared":"meet"),o.stand()));let all2=!stage2.open;if(await o.over(),!all2)return q.back();!p.gone&&Math.abs(p.x-
q.x)>8&&(q.dir=p.x<q.x?-1:1),!p.gone&&mood<=RIVALS?await q.act(q.pack.states.snubbed?"snubbed":"failed"):o.minds&&await q.act(like==="scared"?one(["scared","waking"]):like==="laugh"?
"tickle":one(["done","tickle","thanks"])),mood>RIVALS&&Math.random()<.3&&this.bond(q,p,1);let own3=q.pack.copies?.[`${p.pack.id}:${stage2.secret?.id}`];own3&&Math.random()<TRY&&await q.
play(own3),await q.back()},"watch")}turns(p,egg2,asked=!1){if(egg2.on||egg2.byHand||this.world.still||p.roof)return[];let drawn4=egg2.like||!egg2.play||typeof egg2.play=="string",l=this.
others(p,asked);return(egg2.stolen?l.filter(q=>KIND[egg2.stolen.by]?.(q)??q.pack.id===egg2.stolen.by).map(q=>({id:"own",egg:egg2,by:q,often:egg2.stolen.often})):[]).concat(Object.entries(
TWISTS).flatMap(([id3,t])=>(t.for?t.for.includes(`${p.pack.id}:${egg2.id}`):drawn4)?l.filter(q=>!t.by||t.by(q)).map(q=>({id:id3,egg:egg2,by:q,often:t.for?1:.1})):[]))}showing(p){return this.
world.pets.some(q=>q!==p&&q.busy==="secret"&&q.key===p.key&&Math.abs(q.x-p.x)<NEAR2*1.5*this.world.unit+p.half+q.half)}turn(p,eggs){let{odds}=this.world;if(!odds.due("steal"))return null;
let l=eggs.flatMap(egg2=>this.turns(p,egg2)),others2=l.filter(x2=>x2.by.id!==this.thief),x=this.whose(p,others2.length?others2:l);return x?(this.thief=x.by.id,odds.took("steal"),x):
null}chance(p,egg2){let l=this.turns(p,egg2);return l.length&&Math.random()<=TRY*Math.max(...l.map(x=>x.often))?this.whose(p,l):null}whose(p,l){return l.length&&pickBy(l,x=>x.often*
(2-Math.sign(this.mood(p,x.by))))}async twist(stage2,{id:id3,egg:egg2,by}){let p=stage2.pet,how=id3==="own"?egg2.stolen:TWISTS[id3],[g]=stage2.invite(!0,by);if(!g)return!1;p.cast=p,
stage2.thief=by;let[a,b]=p.range(),others2=this.world.pets.filter(q=>q!==p&&q!==by&&!q.gone&&q.on===p.key),wide3=Math.min(p.half+by.half*2+34*this.world.unit,(b-a-others2.reduce((n,q)=>n+
q.half*2,0))/2);return wide3>p.half&&aside(stage2,p.x-wide3,p.x+wide3),id3==="own"&&stage2.enter(by),await stage2._(Promise.race([how.play(stage2,g,egg2.like||egg2.play||egg2.id),stage2.
wait(LONGEST2)])),this.world.count(by,"stage"),how.nice||(this.bond(p,by,-1),this.tricked(by)),!0}steal(star,asked=!0){let l=this.world.pets.filter(p=>(!star||p===star)&&!p.held).flatMap(
p=>p.pack.secrets.filter(egg2=>!p.muted(egg2.id)&&p.dressed(egg2)).flatMap(egg2=>this.turns(p,egg2,asked).map(x2=>({...x2,star:p}))));if(!l.length)return;let kinds=[...new Set(l.map(
x2=>x2.id))],kind2=one(kinds.filter(k=>k!==this.stole))||kinds[0],x=one(l.filter(y=>y.id===kind2));this.stole=kind2,x.star.secret(x.egg.id,x)}danger({from,surface,x,half,luck=.35}){
let h={from,surface,at:x,half,luck,x:x(),v:0,dir:0,on:!0,t:now(),seen:new Set};return this.dangers.add(h),()=>{h.on=!1,this.dangers.delete(h)}}step(t){let w=this.world;this.ice.step(
t);for(let h of this.dangers){let x=h.at(),dt=(t-h.t)/1e3;if(!(!Number.isFinite(x)||dt<=0)&&(h.v=h.v*.7+.3*(x-h.x)/dt,h.x=x,h.t=t,!(Math.abs(h.v)<30))){h.dir=Math.sign(h.v);for(let l of w.
littles)!l.lift&&!l.leaving&&!h.seen.has(l)&&Math.abs(l.x-x)<h.half*1.6&&!l.scene&&(h.seen.add(l),l.hop(h.half*2.2));for(let q of w.things.set)q.surface===h.surface&&!h.seen.has(q)&&
Math.abs(q.x-x)<h.half&&(h.seen.add(q),w.things.kick(q,h.dir*rnd8(120,420),rnd8(380,620)));for(let p of w.pets){let far=(p.x-x)*h.dir-h.half-p.half;p===h.from||h.seen.has(p)||p.key!==
h.surface||p.roof||p.held||p.air||p.silent||far<-h.half||["held","drop","thrown","secret","group"].includes(p.busy)||(h.seen.add(p),p.go(async()=>{await this.dodge(p,h),await p.back()},
"danger"))}}}}async dodge(p,h){let u=this.world.unit,P=p.pack,far=()=>(p.x-h.x)*h.dir-h.half-p.half*.8,close=()=>!h.on||far()<Math.max(6*u,Math.abs(h.v)*.12);p.hush();let soon=Math.
max(0,far())/Math.max(60,Math.abs(h.v));p.loop(p.pick("quiet")),p.looks=()=>h.on?{x:h.x,y:p.y-h.half}:null,await p.wait(1e3*Math.min(soon*.3,rnd8(.1,.2+temperOf(p).wakes))),p.dir=-h.
dir,(soon<.8||!brave(p))&&p.loop(p.pick("scared"));let nerve=rnd8(50,130)*u;if(await p.every(()=>!h.on||far()<nerve),h.on){let m=P.moves.flee||P.moves.run||P.moves.walk,end=()=>p.range()[h.
dir>0?1:0];Math.abs(end()-p.x)>12&&(p.dir=h.dir,p.loop(m.id,{rate:m.rate}),await p.each(n=>{let left2=end()-p.x;return p.x+=Math.sign(left2)*Math.min(Math.abs(left2),m.speed*p.cell*
Math.min(n,4)),close()||Math.abs(end()-p.x)<1}),close()||(p.dir=-h.dir,p.loop(p.pick("scared")))),await p.every(close)}if(h.on){if(Math.random()<h.luck){await this.bowl(p,h.dir);return}
await this.over(p,h),p.dir=h.dir,await p.act("meet")}}async over(p,h){let u=this.world.unit,y=p.y,ms=clamp((h.half+p.half)*2/Math.max(120,Math.abs(h.v))*1e3+200,520,1300),high2=h.half*
2+16*u,key=p.key;p.air=!0,p.on="",p.loop(p.flies?p.pack.moves.fly.id:p.pick("air")),await p.over(ms,t=>{p.y=y-high2*Math.min(1,hill(t)*1.25)}),p.land(this.world.surface(key)||p.fallback(),
p.x),await p.touch()}async bowl(p,dir){let u=this.world.unit,x0=p.x,flat=p.pack.states.flat&&Math.random()<.5;p.dir=-dir,flat||p.over(520,t=>{p.x=clamp(x0+dir*34*u*ease(t),...p.range())}),
await p.act(flat?"flat":p.pack.states.faint?"faint":"failed"),this.world.count(p,"bowled"),!(flat||!p.pack.states.faint)&&(await p.wait(rnd8(700,1800)),await p.act("revive"))}fiddle(p,t){
if(!t.live||t.by)return;let w=this.world,owner=t.pet,free2=q=>!q.dead&&!BUSY2.includes(q.busy)&&!q.asleep&&!q.held&&!q.air&&!q.roof&&q.status==="idle"&&q.key===t.surface;p.go(async()=>{
let s=w.surface(t.surface);await p.down(),s&&p.key!==s.key&&await p.jump(s);let side=p.x<t.x?-1:1;if(await p.walk(t.x+side*(p.half+4*w.unit)),!(!t.live||t.by))if(p.dir=t.x>p.x?1:-1,
Math.random()<(p.pack.steals??.3))await this.grab(p,t,owner,free2);else{let to=free2(owner)&&owner!==p&&Math.sign(owner.x-t.x)||p.dir;if(to!==p.dir&&(await p.walk(t.x-to*(p.half+4*
w.unit)),p.dir=to),!t.live)return;let kick=p.act("kick",{rate:1.4});await p.wait(220);let far=owner!==p&&owner.key===t.surface?Math.abs(owner.x-t.x):rnd8(80,200);w.things.kick(t,to*
clamp(far*1.5,120,620),rnd8(380,520)),await kick,owner!==p&&free2(owner)&&t.live&&owner.use(t)}})}async grab(p,t,owner,free2){this.bond(p,owner,-1);let w=this.world,item=borrow(p.pack,
t.pet.pack,t.thing.id,t.dress);if(item){let side=p.x<t.x?-1:1,[l,r]=p.range(),far=p.apart(t.pet.pack===p.pack?t.thing.id:"gift"),there=k2=>t.x+k2*far,fits2=k2=>there(k2)>=l&&there(
k2)<=r,same3=k2=>(p.pack.turn==="flip"&&-k2!==p.pack.faces)==!!t.flip,k=[-1,1].sort((a2,b2)=>fits2(b2)-fits2(a2)||same3(b2)-same3(a2)||(b2===side)-(a2===side))[0];if(await p.walk(there(
k)),!t.live||t.by)return;p.dir=-k}let[a,b]=p.range(),to=p.x-a>b-p.x?a:b,chased=owner!==p&&free2(owner);t.by=p,w.things.set.delete(t),w.things.set.add(t),p.hush(),item&&(t.drawn=item,
await p.act("take",{item,rate:1.5}),p.item=item);let caught=!1;chased&&owner.go(async()=>{owner.dir=Math.sign(p.x-owner.x)||1,await owner.act("scared",{rate:1.5});let m2=owner.pack.
moves.run||owner.pack.moves.walk;owner.loop(m2.id,{rate:(m2.rate||1)*1.25}),await owner.each(n=>{let d=p.x-owner.x,gap=(owner.half+p.half)*.9;return owner.dir=Math.sign(d)||1,Math.
abs(d)<=gap+1||t.by!==p?!0:(owner.x=clamp(owner.x+owner.dir*Math.min(Math.abs(d)-gap,m2.speed*owner.cell*1.25*Math.min(n,4)),...owner.range()),owner.x===owner.range()[owner.dir>0?1:
0])}),caught=!0,await owner.wait(500),t.live&&owner.use(t)});let{sneak,run:run2,walk,carry:carry2}=p.pack.moves,m=item?carry2:sneak||walk;await p.stride(to,chased?item?{...carry2,rate:2}:
run2||m:m),item&&p.loop(carry2.id,{item,rate:.01});for(let i=0;chased&&i<40&&!caught;i++)await p.wait(100);item&&!caught&&await p.act("give",{item,rate:1.3}),this.put(t,item&&!caught),
await p.act(caught?"scared":"tickle")}put(t,down2){let p=t.by;if(!p)return;let[x,y]=t.drawn?holds(p):mouth(p);t.by=null,t.surface=p.shelf().key,t.x=down2?p.x+p.dir*p.laid(t.pet.pack===
p.pack?t.thing.id:"gift"):x,t.alt=down2?0:Math.max(1,p.y-y-t.h*this.world.unit/2),t.v=0,t.drawn&&(p.player.opts.item===t.drawn&&(p.player.opts={...p.player.opts,item:"nothing"},p.player.
redraw=!0),p.item===t.drawn&&(p.item=null),!down2&&lies(p.pack,t.thing.id)&&!this.world.still&&t.c.animate?.([{rotate:p.dir*90+"deg"},{rotate:"0deg"}],{duration:220,easing:"ease-in"}),
t.drawn="")}};var RISE=150,LONG=48,hump=(x,high2)=>Math.round(high2*(.5+.5*Math.sin(x/LONG*2*Math.PI)*.7+.15*Math.sin(x/LONG*6*Math.PI))),DEPTHS=["#7cc4ee6e","#5aa6e472","#3f86d478","#2f6bbe80",
"#25549f88"],Water=class{constructor(world,star){Object.assign(this,{world,star,swims:new Map,up:0,open:!0,t:0,way:null,parts:[]}),this.bits=new Set,this.draw()}basins(){let w=this.
world,{clientWidth:x1,clientHeight:y}=w.layer;return w.screens?.()?.length&&w.surfaces().filter(s=>s.place==="floor")||[{x0:0,x1,y}]}basin(x,y){let off2=b=>Math.max(b.x0-x,x-b.x1,0)*
1e4+(b.y<y-4?1e3:0)+Math.abs(b.y-y);return this.pools.reduce((a,b)=>off2(b)<off2(a)?b:a)}line(x,y){return this.basin(x,y).y-this.up}get deep(){let w=this.world,u=w.unit,high2=Math.
min(...(w.screens?.()||[]).map(s=>s.y1-s.y0),w.layer.clientHeight);return clamp(high2*.28,24*u,74*u)}draw(){let u=this.world.unit,deep=this.deep;this.pools=this.basins(),this.size=
this.key();for(let{box}of this.parts)box.remove();this.parts=this.pools.flatMap(b=>{let high2=deep+12*u,wide3=b.x1-b.x0;return[0,1].map(front=>{let box=el("div",`pxm-extra ${front?
"pxm-front":"pxm-back"}`,this.world.layer);box.style.cssText=`left:${b.x0}px;top:${b.y-high2}px;width:${wide3}px;height:${high2}px;overflow:hidden`;let c=el("canvas","",box);return this.
waves(c,front,Math.ceil(wide3/u)+LONG*2,Math.ceil(deep/u)+10,u),{box,c,front,high:high2}})})}key(){return[this.world.unit,this.deep,...this.basins().flatMap(b=>[b.x0,b.x1,b.y])].map(
Math.round).join()}waves(c,front,w,h,u){c.width=w,c.height=front?h:8,c.style.cssText=`position:absolute;left:0;top:0;width:${w*u}px`;let g=c.getContext("2d"),dot=(x,y,color,a=1,b=1)=>{
g.fillStyle=color,g.fillRect(x,y,a,b)};for(let x=0;x<w;x++){let y=5-hump(front?x:x+LONG/2,front?4:5);if(!front){dot(x,y,"#c9ecfb99"),dot(x,y+1,"#6fb3e688",1,7-y);continue}dot(x,y,"\
#e9f9ffee"),dot(x,y+1,"#a5dcf6b0");for(let q=y+2;q<h;q++){let at4=(q-y)/(h-8)*DEPTHS.length,fray=[0,.5,.75,.25][x%2+2*(q%2)];dot(x,q,DEPTHS[clamp(Math.floor(at4+(fray-.4)*.45),0,DEPTHS.
length-1)])}[9,10,11,30,31].includes(x%LONG)&&dot(x,y+5+(x%LONG>20?4:0),"#d6f3ff66")}}to(up,ms){return new Promise(ok=>{this.way?.ok(),this.way={from:this.up,to:up,t0:now(),ms:this.
world.still?1:ms,ok}})}rise(ms=2800){return this.to(this.deep,ms)}async drain(ms=2400){this.ebbs=!0,await this.to(-8*this.world.unit,ms),this.end()}end(){if(this.open){this.open=!1,
this.way?.ok();for(let e of[...this.parts.map(q=>q.box),...this.bits])e.remove();this.world.water===this&&(this.world.water=null);for(let p of[...this.swims.keys()])this.dry(p)}}has(p){
return this.swims.has(p)}holds(p){return this.open&&!!this.swims.get(p)?.up}how(p){return{id:p.pack.swim?.sinks?"":p.pack.moves.walk.id,deep:p.pack.body.h*.2,...p.pack.swim}}floor(p,at4){
let w=this.world;return w.surface(at4.key)||w.surface("floor",p.x)}join(p){let how=this.how(p),at4={key:p.key,how,up:!how.sinks,bob:Math.random()*6,way:Math.random()<.5?-1:1,next:0};
this.swims.set(p,at4),p!==this.star&&this.swim(p,at4,!0),at4.up&&(p.air=!0,p.on="")}swim(p,at4,first){p.go(async()=>{first&&at4.how.say&&p.say(at4.how.say,null,3200),p.loop(at4.how.
sinks?at4.how.id||p.pick("quiet"):at4.how.id,{shadow:!!at4.how.sinks}),await p.every(()=>!this.swims.has(p));let after2=at4.how.after||"tickle";await(p.pack.states[after2]?p.act(after2):
p.play(after2)),await p.back()},"swim")}dry(p){let at4=this.swims.get(p);this.swims.delete(p),at4?.up&&p.air&&!p.held&&p.land(this.floor(p,at4),p.x)}step(dt){let w=this.world,u=w.unit;
if(this.t+=dt,this.size!==this.key()&&(this.draw(),this.way&&!this.ebbs?this.way.to=this.deep:this.way||(this.up=this.deep)),this.way){let{from,to,t0,ms,ok}=this.way,k=Math.min(1,(now()-
t0)/ms);this.up=lerp(from,to,ease(k)),k===1&&(this.way=null,ok())}if(this.open){this.parts.forEach(({c,front,high:high2})=>{let run2=this.t*(front?11:-7)%LONG-LONG;c.style.transform=
`translate(${crisp((front?run2:run2+LONG/2-LONG/2)*u)}px,${crisp(high2-this.up-(front?5:7)*u)}px)`});for(let p of[...w.pets])this.carry(p,dt,u);for(let p of this.swims.keys())w.pets.
includes(p)||this.swims.delete(p);for(let t of w.things.set){let s=!t.by&&w.surface(t.surface),up=s?s.y-this.line(t.x,s.y)-5*u:0;up>0&&(t.alt=Math.max(t.alt>0&&t.alt<1?1:t.alt,Math.
min(up,t.alt+RISE*u*dt)),t.v=0)}for(let l of w.littles){let s=w.surface(l.surface),up=s?s.y-this.line(l.x,s.y)-6*u:0;l.leaving||up<=0&&!l.wet||(l.wet=up>0,l.lift=Math.max(0,Math.min(
up+Math.sin(this.t*3+l.x)*u,l.lift+RISE*u*dt)),l.wet||(l.lift=0))}}}carry(p,dt,u){let at4=this.swims.get(p),line4=this.line(p.x,p.y);if(!at4){if(p.held||p.air||p.gone||p.silent||p.
sink||p.side||p.roof||!p.on)return;let{sinks,deep}=this.how(p);p.y-line4>(sinks?p.pack.body.h*.6:deep)*p.cell&&this.join(p);return}if(p.held||p.gone||p.side){this.swims.delete(p);return}
let s=this.floor(p,at4);if(at4.how.sinks){if(p.y-line4<p.pack.body.h*.5*p.cell)return this.dry(p);this.t>at4.next&&(at4.next=this.t+.25+Math.random()*.9,this.bubble(p.x+(Math.random()-
.5)*p.half,p.y-p.pack.body.h*p.cell*.55,u))}else{let bob=Math.sin(this.t*2.6+at4.bob)*1.4*u,want=line4+at4.how.deep*p.cell+bob;if(p.y=p.y>want?Math.max(want,p.y-RISE*u*dt):Math.min(
want,s.y),line4+at4.how.deep*p.cell>=s.y)return this.dry(p);if(p.busy==="swim"&&p.player.id===at4.how.id){let[a,b]=p.range(s);(p.x<=a+2||p.x>=b-2)&&(at4.way=p.x<=a+2?1:-1);for(let q of this.
swims.keys())q!==p&&this.swims.get(q).up&&Math.abs(q.x-p.x)<(p.half+q.half)*1.15&&(at4.way=Math.sign(p.x-q.x)||at4.way);p.dir=at4.way,p.x=clamp(p.x+at4.way*13*u*dt,a,b)}}!p.busy&&p!==
this.star&&this.swim(p,at4)}bubble(x,y,u){let e=el("div","pxm-extra",this.world.layer),size2=(Math.random()<.4?3:2)*u,far=Math.max(0,y-this.line(x,y)-3*u);e.style.cssText=`width:${size2}\
px;height:${size2}px;box-sizing:border-box;border:${u}px solid #e6f8ff;background:#9fd8f566`,this.bits.add(e),e.animate([0,.25,.5,.75,1].map((k,i)=>({transform:`translate(${crisp(x+
(i%2?2:-2)*u)}px,${crisp(y-far*k)}px)`})),{duration:500+far*7,easing:"linear"}).onfinish=()=>{this.bits.delete(e),e.remove()}}};var WATCHES={notice:["meet","!"],warn:["hello","$!"],ouch:["scared"],blame:["snubbed","Again?"],gotcha:["meet","Aha!"],laugh:["tickle"]},Scene=class{constructor(pet){this.pet=pet,this.
world=pet.world,this.run=pet.run,this.open=!0,this.parts=new Set,this.extras=new Set,this.guests=[],this.crowd=new Set,this.kept=null,this.thief=null,this.eyes=()=>pet.x,this.apart=
null,this.risks=[],this.steps=new Set,this.timers=new Set,this.shared=this.world.together.sharing(pet),this.drawn={}}luck(what2,p=null){if(!this.shared)return Math.random();let k=`${what2}\
:${p?this.shared.cast.indexOf((p.pet||p).id):""}`;return this.drawn[k]=(this.drawn[k]||0)+1,luckOf(this.shared.luck,`${k}:${this.drawn[k]}`)}between(a,b,what2,p){return a+this.luck(
what2,p)*(b-a)}pickOne(what2,list3){let at4=x=>this.shared.cast.indexOf((x.pet||x).id),l=this.shared?[...list3].sort((a,b)=>at4(a)-at4(b)):list3;return l[Math.floor(this.luck(what2)*
l.length)]}rare(id3){return this.shared?this.luck(id3)<RARE[id3].chance:this.world.odds.rare(id3,this.asked)}get still(){return this.world.still}get u(){return this.world.unit}get w(){
return this.world.layer.clientWidth}get h(){return this.world.layer.clientHeight}get ground(){return this.pet.ground}get screen(){return this.world.screen(this.pet.x,this.ground.y-
1)}sky(y,half){let{y0,y1}=this.screen;return this.world.view(this.pet.x,clamp(y,y0+1,y1-1),half)}down(k){return lerp(this.screen.y0,this.ground.y,k)}above(){let x=Math.random()*this.
w,s=this.world.screen(x,this.ground.y-1);return{x:clamp(x,s.x0,s.x1),y:s.y0}}get grounds(){let w=this.world,s=this.ground;return w.screens?.()?.length?s.place==="floor"?w.surfaces().
filter(q=>q.place==="floor"):[s]:[{x0:0,x1:this.w,y:s.y}]}get wall(){let{x0,x1}=this.pet.view;return this.pet.x<(x0+x1)/2?-1:1}get busy(){return!!(this.parts.size||this.extras.size||
this.guests.length||this.steps.size||this.risks.length)}found(){}used(){this.pet.holding=null}_(p){return Promise.resolve(p).then(v=>this.open?v:NEVER)}all(list3){return this._(Promise.
all(list3))}wait(ms){return this._(new Promise(ok=>setTimeout(ok,this.still?Math.min(ms,300):ms)))}every(ms,fn2){this.still||this.timers.add(setInterval(fn2,ms))}sound(name2,o){this.
world.sounds.effect(name2,{x:this.pet.x,asked:this.pet.answers,scene:this,...o})}voice(p,{as,...o}={}){let has7=p.pack.sounds?.make||{},name2=as||["hm","mutter","coo","grunt"].find(
n=>has7[n]);name2&&this.sound(name2,{by:p,x:p.x,loud:.6,...o})}music(name2,o){let m=this.world.sounds.score(name2,{asked:this.pet.answers,...o});return this.risks.push(()=>m.stop()),
m}mute(pets){let{muted}=this.world.sounds,off2=()=>pets.forEach(p=>muted.delete(p));for(let p of pets)muted.add(p);return this.risks.push(off2),off2}enter(q){this.entered||(this.entered=
q,this.world.sounds.enter(q,this.pet.answers))}play(id3,o){return this._(this.pet.play(id3,o))}set(id3,o){this.pet.loop(id3,o)}walk(x,move){return this._(this.pet.walk(x,move))}jump(surface,x,o){
return this._(this.pet.jump(surface,x,o))}duck(){return this._(this.pet.duck())}rise(){return this._(this.pet.rise())}fly(x,y){return this.pet.air=!0,this.pet.on="",this._(this.pet.
flap(x,y))}pane(){return this._(this.pet.pane())}async soar(id3,{up=80,along:along4=90,ms=2200,big=id3,side=this.side(along4*this.u+this.pet.half*2)}={}){let p=this.pet,{x:x0,y:y0}=p,
wide3=Math.max(p.half,p.front(id3,0)),x1=this.inside(x0+side*along4*this.u,wide3),y1=Math.min(y0,Math.max(p.view.y0+p.crestOf(big)+2*this.u,y0-up*this.u));return p.dir=side,this.show(
x0,y0),this.set(id3),await this.carry(ms,t=>{p.x=lerp(x0,x1,t),p.y=lerp(y0,y1,ease(t))}),side}async glass(id3,{up=60,speed=110,pace=t=>t,big=id3,clear=this.pet.half*5}={}){let p=this.
pet,{x:x0,y:y0}=p,{x0:a,x1:b}=p.view,sides=b-x0<x0-a?[1,-1]:[-1,1],side=sides.find(k=>(k>0?b-x0:x0-a)>clear)||sides[1],hold2=(what2,f)=>(side>0?p.view.x1:p.view.x0)-side*p.front(what2,
f),y1=p.air?y0:Math.min(y0,Math.max(p.view.y0+p.crestOf(big)+2*this.u,y0-up*this.u));p.dir=side,this.show(x0,y0),this.set(id3);let far=Math.abs(hold2(id3,0)-x0);return await this.carry(
clamp(far/this.u/speed*1e3,700,6e3),t=>{let id4=p.player.id;p.x=lerp(x0,hold2(id4,Math.floor(p.player.f)%p.pack.total(id4)),pace(t)),p.y=lerp(y0,y1,ease(Math.min(1,t*1.6)))}),{side,
hold:hold2}}async cling(id3,hold2,move){let p=this.pet,on2=null;return p.play(id3,{stay:[p.pack.total(id3)-8,p.pack.total(id3)-1]}),await this._(p.each(n=>{if(p.player.id!==id3)return!0;
let f=Math.floor(p.player.f),y=p.y,down2=move(Math.min(f,p.pack.total(id3)-1),n);return p.x=hold2(id3,Math.min(f,p.pack.total(id3)-1)),down2===!0?!0:(p.y+=(down2||0)*this.u,on2=this.
world.standing(p).filter(q=>!q.hang&&p.x>=q.x0-4&&p.x<=q.x1+4&&y<=q.y+3&&p.y>=q.y).sort((a,b)=>a.y-b.y)[0],!!on2||p.y>this.world.bottom(p.x))})),on2&&p.land(on2,p.x),on2}async beside(id3,side,hold2){
let p=this.pet,n=p.pack.total(id3),x0=p.x,[a,b]=p.range(),x1=clamp(x0,a,b),done2=p.play(id3);p.x=side>0?Math.min(x0,hold2(id3,0)):Math.max(x0,hold2(id3,0)),p.each(()=>{if(!this.open||
p.player.id!==id3)return!0;let f=Math.min(n-1,Math.floor(p.player.f)),off2=hold2(id3,f),x=lerp(x0,x1,ease(clamp((f-n*.55)/(n*.35),0,1)));return p.x=side>0?Math.min(x,off2):Math.max(
x,off2),!1}),await this._(done2),p.x=x1}async descend(id3,{fast=1e9,stay}={}){let p=this.pet,y0=p.y,v=0,s=null;return stay?p.play(id3,{stay}):id3&&this.set(id3),await this._(p.every(
dt=>{let y=p.y;return v=Math.min(v+2400*dt,fast*this.u),p.y+=v*dt,s=this.world.standing(p).filter(q=>!q.hang&&p.x>=q.x0-4&&p.x<=q.x1+4&&y<=q.y+3&&p.y>=q.y).sort((a,b)=>a.y-b.y)[0],
!!s||p.y>this.world.bottom(p.x)})),p.land(s||this.world.surface("floor",p.x),p.x),(p.y-y0)/this.u}quake(force=1){this.world.sounds.effect("boom",{x:this.pet.x}),this.world.quake(this.
pet,force,!0)}stand(){return this._(this.pet.down())}say(text4,ms){this.pet.say(this.pet.called(text4),null,ms)}says(who2,text4,ms=1400,o){if(who2.say){who2.say(text4,null,ms),this.
voice(who2,o);return}let w=this.world;if(!w.settings.bubbles)return;let e=el("div","pxm-extra pxm-say pxm-tail",w.layer);e.setAttribute("role","status"),e.textContent=w.line(text4),
e.style.setProperty("--far","7px"),this.parts.add(e),this.tick(()=>{let wide3=e.offsetWidth,v=w.view(who2.x,who2.y),x=clamp(who2.x-wide3/2,v.x0+6,Math.max(v.x0,v.x1-wide3-12)+6);return e.
style.setProperty("--at",`${clamp(who2.x-x,14,wide3-14)}px`),e.style.transform=`translate(${Math.round(x)}px,${Math.round(Math.max(v.y0+6,who2.y-e.offsetHeight-8))}px)`,e.isConnected}),
this.wait(ms).then(()=>this.drop(e,200))}hide(){this.pet.gone=!0}show(x,y){let p=this.pet;p.gone&&p.player.forget(),p.gone=!1,p.sink=0,p.side=0,x!==void 0&&(p.x=x),y!==void 0&&(p.y=
y,p.air=!0,p.on="")}land(surface,x){this.pet.land(surface,x)}carry(ms,fn2){return this._(this.pet.over(ms,fn2))}async sizes(list3,ms=110){for(let k of list3)this.pet.size=k,await this.
wait(this.still?0:ms)}side(room2=90){let s=this.ground;return this.pet.x+room2>s.x1?-1:this.pet.x-room2<s.x0?1:this.pet.x>(s.x0+s.x1)/2?-1:1}inside(x,room2=20){let s=this.ground;return clamp(
x,s.x0+room2,Math.max(s.x0+room2,s.x1-room2))}floor(x,y){let l=this.world.standing(this.pet).filter(s=>!s.hang&&x>=s.x0&&x<=s.x1&&s.y>=y-6);return Math.min(this.world.bottom(x),...l.
map(s=>s.y))}over(){return this.world.above(this.pet.x)}little(o={}){let l=new Little(this.world,this.pet,{surface:this.pet.key,look:this.world.nextLook(),...o});return this.extras.
add(l),l.onclick=()=>l.set("happy",{},1),l}invite(asked,only2){let l=this.world.together.guests(this.pet,asked,only2);this.guests.push(...l);for(let g of l)g.pet.part=this;return l}react(what2,{
most=9,gap=380,who:who2=this.pet}={}){let free2=this.guests.filter(g=>this.crowd.has(g.pet)&&g.here&&g.rest&&!g.doing&&!g.list.length&&!g.pet.hushed).sort((a,b)=>(a.reacted||0)-(b.
reacted||0)||Math.random()-.5),say2=free2.filter(g=>!g.onlooker||g.onlooker.minds);!say2.length&&free2.length&&say2.push(free2[0]);for(let g of free2)say2.includes(g)||g.onlooker.perk();
say2.slice(0,most).forEach((g,i)=>{g.reacted=now()+i,g.do(async p=>{if(await p.wait(i*gap*(.7+Math.random()*.8)+Math.random()*220),!this.open)return;let P=p.pack,[id3,text4]=P.watches?.[what2]||
WATCHES[what2]||[],play=P.anims[id3]?id3:p.pick(id3),d=Math.sign(this.eyes()-p.x);d&&(p.dir=d),text4&&this.says(p,this.world.line(text4).replace("$",who2.name),1500,{loud:.35}),await p.
play(play,{rate:clamp(P.total(play)/P.fps(play)/2.2,1,1.9)}),p.loop(p.pick("quiet")),g.onlooker?.set("look",1+Math.random()*3)})})}aside(a,b){return aside(this,a,b)}each(guests,fn2,most=380){
for(let g of guests)g.do(async p=>{await p.wait(Math.random()*most),await fn2(p,g)})}gather(guests,free2,edge3){return this._(this.world.together.gather(this,guests,free2,edge3))}async visit(id3,free2=20){
let w=this.world,pack=[...w.packs,...w.cast].find(p=>p.id===id3),me=this.pet;if(!pack||w.pets.some(p=>p.pack.id===id3))return null;let bodies=2*me.half+pack.body.w*this.u,s=w.together.
stage(me,bodies+free2*3*this.u);free2=clamp((s.x1-s.x0-bodies)/3/this.u,4,free2);let room2=free2*this.u,need=bodies+room2*3-me.half,apart3=me.half+room2+pack.body.w/2*this.u,side=me.
x>(s.x0+s.x1)/2?-1:1,spot2=clamp(me.x,s.x0+(side<0?need-room2:me.half+room2),s.x1-(side>0?need-room2:me.half+room2));me.key!==s.key?await this.jump(s,spot2):await this.walk(spot2),
me.dir=side,me.loop(me.idle());let v=new Visitor(w,pack,s.key);return this.extras.add(v),await this._(v.arrive(me.x+side*apart3,side)),v}async prank(id3){let w=this.world.together;
return this.still||!w.ready(id3,this.pet,!0)?!1:(this.pet.cast=this.pet,await this._(w.act(id3,this,!0)),!0)}async everybody(id3){let l=this.still?[]:await this.world.together.everybody(
this);l.length&&(await this.gather(l),await this._(GROUP[id3](this,l)))}danger(x,half){if(this.still)return()=>{};let off2=this.world.together.danger({from:this.pet,surface:this.pet.
key,x,half});return this.risks.push(off2),off2}water(){return this.world.water?.end(),this.sea=this.world.water=new Water(this.world,this.pet)}swim(x,speed=30){let p=this.pet,a=p.x,
{x0,x1}=this.sea?this.sea.basin(p.x,p.y):{x0:0,x1:this.w},b=clamp(x,x0+p.half,Math.max(x0+p.half,x1-p.half));return p.dir=b<a?-1:1,this.set(p.pack.swim?.id||p.pack.moves.walk.id,{shadow:!1}),
this.carry(Math.abs(b-a)/(speed*this.u)*1e3,t=>{p.x=lerp(a,b,t)})}actor(id3,ms,path,{onclick,...o}={},scale=1){if(this.still)return this.wait(200);let pack=this.pet.pack,c=el("canv\
as","pxm-extra",this.world.layer),k=cellOf(this.u,scale),W5=pack.W*k,H5=pack.H*k,t0=now(),last="";c.style.width=W5+"px",this.parts.add(c);let hit=!1,at4=null;return onclick&&(c.classList.
add("pxm-press"),c.onclick=()=>{hit=onclick(at4)}),this._(new Promise(ok=>{this.steps.add(t=>{let q=Math.min(1,(t-t0)/ms),p=at4=path(q),f=Math.floor((t-t0)/1e3*pack.fps(id3)),key=f+
JSON.stringify(p.o||0),z=p.size||1,s=c.style;if(key!==last&&(last=key,paint(c,pack.W,pack.H,pack.draw(id3,f,{shadow:!1,cycles:1e6,...o,...p.o}))),s.transformOrigin="50% 50%",s.transform=
`translate(${crisp(p.x-W5/2)}px,${crisp(p.y-H5/2)}px) rotate(${p.turn||0}rad) scale(${p.flip?-z:z},${z})`,s.opacity=p.fade??1,p.cut){let a=Math.max(0,p.cut[0]-p.x+W5/2),b=Math.max(
0,p.x+W5/2-p.cut[1]);p.flip&&([a,b]=[b,a]),s.clipPath=`inset(0 ${b}px 0 ${a}px)`}return q<1&&!hit?!0:(this.drop(c,0),ok(),!1)})}))}among(e,owner,behind){let l=[owner].flat(),thief=l.
find(p=>p===this.thief),top=thief?thief.root:l.map(p=>p.root).reduce((a,b)=>a.compareDocumentPosition(b)&4?b:a);e.classList.add(thief?"pxm-top":"pxm-among"),top[behind?"before":"af\
ter"](e)}prop(pic2,x,y,cls="",{of,behind,cell:cell2}={}){let c=el("canvas","pxm-extra "+cls,this.world.layer),k=cell2||this.u;paint(c,pic2.w,pic2.h,pic2.px),of&&this.among(c,of,behind),
c.style.width=pic2.w*k+"px",this.parts.add(c);let last=[x,y],at4=(a,b,low=0,turn2=0,size2=1)=>{last=[a,b],c.style.transform=`translate(${crisp(a-pic2.w*k/2)}px,${crisp(b-pic2.h*k+low)}\
px)`+(turn2||size2!==1?` rotate(${turn2}rad) scale(${size2})`:""),c.style.transformOrigin="50% 50%",c.style.clipPath=low?`inset(0 0 ${low}px)`:""};at4(x,y);let h=pic2.h*k,away2=(ms=200)=>this.
drop(c,ms);return{el:c,at:at4,h,where:()=>last[0],away:away2,show:px=>paint(c,pic2.w,pic2.h,px),up:(ms=320)=>this.carry(ms,t=>at4(...last,h*(1-ease(t)))),down:(ms=320)=>this.carry(
ms,t=>at4(...last,h*ease(t))).then(()=>away2(0))}}box(x,y,w,h,css){let e=el("div","pxm-extra",this.world.layer);e.style.cssText=`width:${w}px;height:${h}px;${css}`,this.parts.add(e);
let at4=(a,b)=>{e.style.transform=`translate(${crisp(a)}px,${crisp(b)}px)`};return at4(x,y),{el:e,at:at4,away:(ms=200)=>this.drop(e,ms)}}glow(x,y,k=1){let u=this.u*k,e=this.box(x-210*
u,y-190*u,420*u,200*u,"").el;return e.classList.add("pxm-back"),e.style.background="radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)",e.style.opacity=
0,e.style.transition="opacity .9s",e.offsetWidth,e.style.opacity=1,()=>{e.style.opacity=0}}line(color,thick,ends,of,edge3=""){let e=el("div","pxm-extra",this.world.layer);e.style.cssText=
`height:${thick}px;background:${color};transform-origin:0 50%${edge3&&`;box-shadow:0 ${thick}px ${edge3},0 -${thick}px ${edge3}`}`,this.parts.add(e),of&&this.among(e,of);let step3=()=>{
let p=ends();if(!p)return this.drop(e,0),!1;let[a,b,c,d]=p;return e.style.width=Math.hypot(c-a,d-b)+"px",e.style.transform=`translate(${a}px,${b-thick/2}px) rotate(${Math.atan2(d-b,
c-a)}rad)`,!0};step3()&&this.steps.add(step3)}bit(x,y,{color="#fff",size:size2=6,to=[[0,40,0]],ms=700,delay=0,text:text4,easing="linear"}={}){if(this.still)return;let e=el("div",text4?
"pxm-extra pxm-shout":"pxm-extra",this.world.layer);text4?(e.textContent=text4,e.style.color=color,e.style.fontSize=size2+"px"):(e.style.width=e.style.height=size2+"px",e.style.background=
color);let low=text4?1/0:Math.max(0,this.floor(x,y)-size2/2-y),at4=(dx,dy)=>`translate(${crisp(x+dx-(text4?0:size2/2))}px,${crisp(y+Math.min(dy,low)-(text4?0:size2/2))}px)${text4?"\
 translateX(-50%)":""}`;this.parts.add(e),delay&&(e.style.opacity=0),e.animate([{transform:at4(0,0),opacity:1},...to.map(([dx,dy,o=1])=>({transform:at4(dx,dy),opacity:o}))],{duration:ms,
delay,easing,fill:"both"}).onfinish=()=>this.drop(e,0)}burst(x,y,colors,n=20,far=90,size2=6){this.world.sounds.effect("pop",{x,loud:Math.min(1,.4+n/50)});for(let i=0;i<n;i++){let a=Math.
random()*7,v=far*(.4+Math.random()*.6);this.bit(x,y,{color:one(colors),size:size2,to:[[Math.cos(a)*v,Math.sin(a)*v-far*.4],[Math.cos(a)*v*1.2,Math.sin(a)*v+far*.7,0]],ms:700+Math.random()*
500})}}shade(k=.4){this.dark||(this.dark=el("div","pxm-extra pxm-shade",this.world.layer),this.parts.add(this.dark),this.dark.offsetWidth),this.dark.style.opacity=k}shake(px=5){this.
world.sounds.effect(px>6?"boom":"thump",{loud:.8}),this.still||this.world.layer.animate([0,px,-px/2,px/3,0].map(y=>({transform:`translateY(${y}px)`})),{duration:240})}tick(fn2){this.
steps.add(fn2)}drop(e,ms=200){if(this.parts.delete(e),!ms||this.still){e.remove();return}e.style.transition=`opacity ${ms}ms`,e.style.opacity=0,setTimeout(()=>e.remove(),ms)}step(t){
for(let f of[...this.steps])f(t)||this.steps.delete(f)}close(cut4=!1){if(this.open){this.open=!1,cut4&&this.world.sounds.cut(this),this.sea?.open&&!this.sea.ebbs&&this.sea.drain(900);
for(let t of this.timers)clearInterval(t);this.steps.clear();for(let e of[...this.parts])this.drop(e,e===this.dark?600:180);for(let g of this.guests)g.free(cut4);for(let off2 of this.
risks)off2();for(let l of this.extras)l.alive&&l.leave()}}};var SWING=14,QUICK=330,STARTS=3,DIZZY=7,LOOSE=[9,24],rnd9=(a,b)=>a+Math.random()*(b-a),Shake=class{constructor(pet){this.pet=pet,this.row=0,this.n=0,this.on=!1,this.last=0}move(x,y){
let p=this.far||={x,y},d=[x-p.x,y-p.y],long=Math.hypot(...d);if(long<(this.way?6:SWING))return;let to=[d[0]/long,d[1]/long];if((this.way?to[0]*this.way[0]+to[1]*this.way[1]:1)>-.4)
this.far={x,y};else if(long>SWING)this.far={x,y},this.turn();else return;this.way=to}turn(){let t=now();if(this.row=t-this.last<QUICK?this.row+1:1,this.last=t,this.row<STARTS)return;
let{pet}=this,how=pet.pack.shake||{};this.n++,this.on||(this.on=!0,pet.loop(pet.pick(pet.has("shaken")?"shaken":"drag"),pet.has("shaken")?{}:{rate:1.8}),this.n===1&&(this.loot=pet.
world.lucky(1/8)?"coin":"",pet.world.count(pet,"shaken"),pet.world.together.gape(pet))),how.flicker&&pet.pack.colours.length>1&&(this.colour=one(pet.pack.colours.filter(c=>c.id!==this.
colour)).id,pet.player.dress=pet.pack.dress(pet.wears,this.colour),pet.player.redraw=!0),how.bits&&this.crumbs(typeof how.bits=="function"?how.bits(pet.player.dress):how.bits,how.from),
LOOSE.includes(this.n)&&this.spill(how)}step(){this.on&&now()-this.last>QUICK&&(this.on=!1,this.calm(),this.pet.loop(this.pet.pick("drag")))}calm(){this.colour&&(this.colour="",this.
pet.player.dress=this.pet.pack.dress(this.pet.wears,this.pet.colour),this.pet.player.redraw=!0)}get dizzy(){return this.n>=DIZZY}spot(from){let p=this.pet,{mouth:mouth2,feet,body}=p.
pack;return from==="mouth"&&mouth2?[p.x+(mouth2[0]-feet.x)*p.cell*(p.mirrored?-1:1),p.y-(feet.y-mouth2[1])*p.cell]:[p.x+rnd9(-.4,.4)*body.w*p.cell,p.y-rnd9(.2,.8)*body.h*p.cell]}crumbs(colours,from){
let stage2=this.pet.scene,u=this.pet.world.unit;if(stage2)for(let i=0;i<3;i++){let side=rnd9(-1,1)*26*u;stage2.bit(...this.spot(from),{color:one(colours),size:Math.round(rnd9(1,2.4))*
u,to:[[side*.6,-rnd9(4,14)*u],[side,rnd9(8,20)*u],[side*1.2,rnd9(50,80)*u,0]],ms:rnd9(500,800)})}}spill({out,from}){let p=this.pet,w=p.world,[x,y]=this.spot(from),s=w.standing(p).filter(
q=>!q.hang&&x>=q.x0&&x<=q.x1&&q.y>=p.y-4).sort((a,b)=>a.y-b.y)[0];if(!s)return;let fall={on:s.key,x,alt:w.still?0:Math.max(1,s.y-y)},t;if(this.loot==="coin")this.loot="",w.save.purse.
found++,w.store(),w.count(p,"coin"),t=w.things.coin(p,x,fall);else{let l=p.pack.things.filter(q=>out?out.includes(q.id):!0);if(!w.settings.things||!l.length||!out&&this.n>LOOSE[0])
return;t=w.things.drop(p,one(l),fall)}w.still||([t.v,t.vx]=[-260,rnd9(-90,90)])}async after(){let p=this.pet,how=p.pack.shake||{};await p.act(p.has("woozy")?"woozy":"failed"),how.after&&
await p.play(one(how.after))}},hold=async pet=>{pet.scene=new Scene(pet),await NEVER};var LID=.42,part2=(pic2,a,b,flip)=>{let px=[];for(let y=a;y<b;y++)for(let x=0;x<pic2.w;x++)px.push(pic2.px[y*pic2.w+(flip?pic2.w-1-x:x)]);return{w:pic2.w,h:b-a,px}},inks3=pic2=>{let n=new Map;
for(let c of pic2.px)c&&n.set(c,(n.get(c)||0)+1);let l=[...n].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return l.length>2?l.filter(c=>parseInt(c.slice(1,3),16)+parseInt(c.slice(3,5),16)>
110).slice(0,5):l};async function unpack(s,t,ready,out){let p=s.pet,u=s.u,pic2=t.thing.pic||t.pet.pack.thing(t.thing.id),cut4=Math.max(1,Math.round(pic2.h*LID)),x=t.x,base=s.ground.
y+u,dir=Math.sign(x-p.x)||1,from=p.x,low=part2(pic2,cut4,pic2.h,t.flip),top=part2(pic2,0,cut4,t.flip);s.world.things.lift(t);let box=s.prop(low,x,base),lid=s.prop(top,x,base-box.h),
lean2=a=>{box.at(x+a*u*.5,base),lid.at(x+a*u,base-box.h)};s.set(p.idle());for(let far of[4,6])await s.carry(260,k=>{p.x=from+dir*far*u*hill(k),lean2(k>.4?dir*2*hill((k-.4)/.6):0)}),
p.x=from,lean2(0),await s.wait(140);await s.carry(620,k=>lean2(k<1?1.6*Math.sin(k*34)*(.4+k*.6):0)),ready();let y=base-box.h,side=dir*(pic2.w*.5+7)*u;s.burst(x,y,inks3(pic2),10,26*
u,2*u);let gone=s.carry(760,k=>{lid.at(x+side*k,lerp(y,base,k*k)-34*u*hill(k)),lid.el.style.transform+=` rotate(${k<1?dir*k*Math.PI*2:0}rad)`});await out({x,y,dir}),await gone;let scraps=inks3(
pic2);for(let[q,at4]of[[box,x],[lid,x+side]])for(let i=0;i<(s.still?0:10);i++){let up=q.h*(i<5?.7:.3),far=(i%5-2+Math.random()-.5)*u;s.bit(at4+(i%5-2)*pic2.w*.2*u,base-up,{color:scraps[i%
scraps.length],size:2*u,to:[[far*5,-(4+Math.random()*9)*u],[far*8,up-u],[far*8,up-u,0]],ms:700+Math.random()*500})}box.away(0),lid.away(0)}function pocket(s,food,{x,y}){let p=s.pet,
pic2=p.pack.thing(food.id),q=s.prop(pic2,x,y);return p.dir=Math.sign(x-p.x)||p.dir,s.carry(620,k=>{let e=ease(k),high2=p.y-p.pack.body.h*p.cell*.3;q.at(lerp(x,p.x,e),lerp(y,high2,e)-
30*s.u*hill(k)),k>.6&&q.el.classList.add("pxm-back")}).then(()=>q.away(0))}async function hatch(s,{x,y}){let l=s.world.crew.friend(s.pet,x),up=s.ground.y-y;return l.sink=0,l.lift=up,
l.size=.3,l.set("happy"),await s._(l.over(620,k=>{l.size=lerp(.3,1,ease(Math.min(1,k*1.5))),l.lift=up*(1-k*k)+26*s.u*hill(k)})),l.below=!1,l.set("resting"),l}var INK11={k:"#5a3a1c",c:"#c98f4e",d:"#a8723a",r:"#e2483f"},ROWS3=["....rr.rr....","...r..r..r...","....rrrrr....","kkkkkkrkkkkkk","kcccccrccccck","kcccccrccccdk","krrrrrrrrrrrk","\
kcccccrccccdk","kcccccrccccdk","kcddddrdddddk","kkkkkkkkkkkkk"],PICTURE={w:13,h:11,px:ROWS3.flatMap(r=>[...r].map(c=>INK11[c]||null))},OFFICE={id:"post",thing:()=>PICTURE},FIRST3=2e4,
THERE=6e4,AGAIN3=6e5,POINTS=[45e3,18e4,6e5,18e5];var over4=({pet,run:run2})=>pet.dead||pet.run!==run2,Post=class{constructor(world,mail){this.world=world,this.mail=mail,this.next=0,this.way=null,this.points=null,this.opens=null}get thing(){
let{version}=this.mail.due()||{},{t}=this.world;return{id:"parcel",name:version?t("version",{v:version}):t("parcelNew"),pic:PICTURE,mail:!0}}step(t){let w=this.world,lies2=w.things.
mail;if(!this.mail?.due()){lies2&&w.things.lift(lies2,!0);return}if(this.opens&&over4(this.opens))if(lies2)this.opens=null;else return this.show(this.opens.pet);if(lies2){this.next=
t+AGAIN3,this.way=null,this.remind(lies2,t);return}if(this.way){if(!over4(this.way))return;this.way=null,this.next=t+AGAIN3/30}this.opens||t<this.next||t-w.born<FIRST3||t-w.touched>
THERE||w.calm()||!w.settings.things||this.bring()}remind(lies2,t){let w=this.world;this.points?.of!==lies2&&(this.points={of:lies2,n:0,at:t+POINTS[0],by:lies2.pet});let{points:q}=this;
if(t<q.at||this.opens||lies2.by||w.still||w.calm()||t-w.touched>THERE)return;let l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&!p2.asleep&&!p2.roof&&p2.key===lies2.surface),p=l.find(x=>Math.
abs(x.x-lies2.x)<x.half*3)||one(l.filter(x=>x!==q.by))||l[0];p&&(q.by=p,q.at=t+(POINTS[++q.n]??1/0),p.present(lies2))}bring(){let w=this.world,l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&
!p2.asleep&&!p2.roof),p=one(l.filter(q=>q.pack.hands))||one(l);return!p||w.things.mail||!this.mail?.due()?null:(this.mail.brought(),w.still?w.things.drop(p,this.thing):(p.deliver(this.
thing,borrow(p.pack,OFFICE,"parcel")),this.way={pet:p,run:p.run}),p)}open(t){let w=this.world,far=p2=>Math.abs(p2.x-t.x)+(p2.key===t.surface?0:1e4),p=!this.opens&&!w.still&&w.pets.
filter(q=>w.free(q,!0)&&q.key===t.surface).sort((a,b)=>far(a)-far(b))[0];if(p){p.unwrap(t),this.opens={pet:p,run:p.run};return}w.things.lift(t,!0),this.show(this.opens?.pet||t.pet)}show(p){
let w=this.world,who2=w.pets.includes(p)?p:w.pets[0];this.opens=null,this.mail.opened(),who2&&w.onPanel(who2.id,"care")}toss(t){this.world.things.lift(t,!0),this.mail.opened()}},PAPER=[
"#ff5f6d","#ffd34d","#5fd38a","#6ea0ff","#ffffff"];var TURN=170,PEEKS=.35,RUNUP=1.4,SOON=1.7,GRAVITY3=2600,THROW=1500,FAR2=12,STANDS2=["idle","quiet"],BRIEF=["done","tap","tickle","failed","thanks","thinking","full","meet"],BESIDE=1.1,
COIN_AT=34.5,Pet=class{constructor(world,pack,friend=null){Object.assign(this,{world,pack,friend,id:friend?.id||pack.id,x:0,y:0,dir:1,sink:0,side:0,perch:0,size:1,on:"",run:0,busy:"",
status:"idle",asleep:!1,air:!1,gone:!1,held:!1,fresh:!0,taps:0,meals:0,moves:[],bubble:null,scene:null,asking:null}),this.root=el("div","pxm-pet",world.layer),this.canvas=el("canva\
s","pxm-art",this.root),this.canvas.ariaHidden="true",this.hit=el("button","pxm-hit",this.root),this.more=el("button","pxm-more",this.root),this.more.tabIndex=-1,el("i","",this.more),
this.player=new Animator(pack,this.canvas,()=>world.still),this.player.begun=()=>{world.wake?.(),world.sounds.prepare(this,this.player.id)},this.player.heard=(from,to)=>{world.sounds.
frames(this,from,to),this.strikes(from,to)},this.player.says=t=>mouthOf(this.voice,t),this.nextAt=now()+4e3,this.dressUp(),this.pointer(),this.arrive()}get own(){return this.friend?.
own||this.world.save.pets[this.id]}get name(){return this.own.name||this.pack.name}called(text4){return called(this.world.line(text4),this.pack.name,this.name)}get peckish(){return hungry(
this.own,this.world.settings)}get level(){return levelOf(this.own.xp)}get cell(){return this.world.unit*this.size}get high(){return(this.roof?this.pack.body.h:this.tall)*this.cell}get crest(){
return this.crestOf(this.pack.moves.fly.id)}crestOf(id3){let dress=this.player.dress,p=this.pack;if(this.crested?.dress!==dress||this.crested.id!==id3){let top=p.feet.y;for(let f=0;f<
p.total(id3);f+=3){let px=p.draw(id3,f,dress);for(let y=0;y<top;y++){let n=0;for(let x=0;x<p.W;x++)px[y*p.W+x]&&n++;n>2&&(top=y)}}this.crested={dress,id:id3,rows:p.feet.y-top+1}}return this.
crested.rows*this.cell}get peak(){let{W:W5,feet,body}=this.pack,px=this.player.pic,[a,z]=[Math.max(0,Math.round(feet.x-body.w/4)),Math.min(W5-1,Math.round(feet.x+body.w/4))],usual=Math.
round(feet.y-this.high/this.cell);if(!px)return 0;for(let y=Math.max(0,usual-12);y<usual;y++){let n=0;for(let x=a;x<=z;x++)px[y*W5+x]&&n++;if(n>5)return(usual-y)*this.cell}return 0}front(id3,f){
let p=this.pack,px=p.draw(id3,f,this.player.dress),x=0;for(;x<p.feet.x&&!px.some((c,i)=>c&&i%p.W===x);)x++;return(p.feet.x-x)*this.cell}get reach(){return(this.pack.body.reach??this.
pack.body.w*.625)*this.cell}get lays(){return this.pack.body.lays?this.pack.body.lays*this.cell:this.reach}get half(){return this.pack.body.w/2*this.cell}get ground(){return this.world.
surface(this.on)||this.fallback()}get key(){return this.ground.key}get roof(){return!this.air&&!!this.ground.hang}fallback(){let l=this.world.reach(this).filter(s=>!s.hang),free2=l.
filter(s=>this.world.roomy(this,s));for(let q of[free2,l]){let s=q.find(x=>x.place===this.own.place)||q.find(x=>!x.high);if(s)return s}return this.world.surface("floor")}shelf(){let s=this.
ground;return s.hang||s.high?this.world.reach(this).find(q=>!q.hang&&!q.high)||this.world.surface("floor"):s}range(s=this.ground){let[l,r]=s.pad||[0,0],a=s.x0+this.half+l,b=s.x1-this.
half-r;return a<b?[a,b]:[(s.x0+s.x1)/2,(s.x0+s.x1)/2]}homeX(s=this.ground){let[a,b]=this.range(s),mine=this.world.pets.indexOf(this),row3=this.world.pets.slice(0,Math.max(0,mine)),
along4=row3.length?row3.reduce((sum2,p)=>sum2+p.half*2+14*this.world.unit,this.half-row3[0].half):0,side=this.world.settings.side,at4=this.own.at;return at4!==null&&s.place===this.
own.place?a+(b-a)*at4:side==="middle"?clamp((a+b)/2+along4,a,b):(side==="auto"?this.world.homeSide(s.place):side)==="left"?Math.min(b,a+18+along4):Math.max(a,b-18-along4)}free(x,s=this.
ground){let w=this.world;return w.covers(this,x,s)||w.crowded(this,x,s)?w.clear(this,s,x)??(s.key===this.key?this.room(x):x):x}get bound(){return this.way?.key===(this.heading||this.
on)?this.way.x:this.x}room(x=this.x){let[a,b]=this.range(),l=this.world.pets.filter(q=>q!==this&&!q.gone&&(q.heading||q.on)===this.key),gap=at4=>l.reduce((n,q)=>Math.min(n,Math.abs(
q.bound-at4)/(q.half+this.half)),BESIDE),best=clamp(x,a,b),most=gap(best);for(let d=8;most<BESIDE&&d<b-a;d+=8)for(let at4 of[x-d,x+d])at4>=a&&at4<=b&&gap(at4)>most+.02&&(best=at4,most=
gap(at4));return best}async settle(){if(this.status!=="idle"||this.roof||this.air||this.world.nest.sitter===this)return;let x=this.room(ROAM[this.world.settings.wander]>.2?this.x:this.
homeX());Math.abs(x-this.x)>8&&await this.walk(x)}arrive(){let s=this.fallback();this.on=s.key,this.heading="",this.x=this.free(this.homeX(s),s),this.y=s.y;let w=this.world,sly=this.
aside&&!this.ledge(this.nearer)&&(w.settings.pets.length===1||w.last-w.born>5e3)&&Math.random()<.5;this.go(async()=>{if(sly){let{x}=this,side=this.nearer;this.x=this.past(side),await this.
peep(side),await this.stride(x,Math.abs(x-this.x)>260&&this.pack.moves.run||this.pack.moves.walk),this.side=0}else this.world.still||(this.y=s.y-120,this.air=!0,await this.fall(0,0,
s.key));await this.act("hello")},"hello")}stay(){let s=this.ground,[a,b]=this.range(s);this.stray=0,this.own.place=s.place,this.perched=now()+(s.high||s.hang?6e5:0),this.own.at=b>a?
clamp((this.x-a)/(b-a),0,1):0,this.world.store()}get invited(){return this.asked||!!this.cast?.asked}get answers(){return this.invited||!!this.held||["tap","drop"].includes(this.busy)||
this.pack.foods.some(f=>f.eat===this.player.id)}async go(fn2,busy="act"){if(this.parting&&busy!=="leave")return this.remove();this.heading="";let r=++this.run,dozing=this.asleep;if(this.
moves=[],this.way=null,this.letGo(),this.world.nest.dropped(this,busy==="held"||busy==="thrown"),this.scene?.close(!0),this.scene=null,this.busy=busy,this.asked=this.world.sounds.clicked,
this.clumsy=void 0,this.cast=null,this.part=null,this.item=null,this.looks=null,this.hushed=!1,this.played&&this.costume(),this.asleep=!1,this.leaving=!1,this.root.classList.remove(
"pxm-asleep"),!(busy!=="held"&&(await this.recover(),r!==this.run||(dozing&&!["tap","sleep","thrown","over"].includes(busy)&&await this.act("waking",{rate:1.5}),this.world.nest.parts(
this,busy)&&await this.world.nest.out(this),r!==this.run)))){try{await fn2()}catch(e){console.error("pixel mascots:",e)}r!==this.run||this.world.gone||(this.scene?.close(),this.scene=
null,await this.recover(),this.busy="",this.cast=this.part=null,this.asked=!1,this.nextAt=now()+pauseOf(this.world.settings.wander,this.world.pets.length)*1e3,this.status!=="idle"&&
busy!=="work"?this.go(()=>this.work(),"work"):this.rest())}}wobble(k){let up=2+22*k;this.root.animate?.([0,-up,0,-up*.4,0].map((y,i)=>({translate:`0 ${y}px`,rotate:`${[0,1.6,-1.6,.8,
0][i]}deg`})),{duration:420,easing:"ease-out"})}letGo(){let h=this.holding,w=this.world;this.holding=null;for(let f of this.served||[])this.giveBack(f);if(this.served=null,!h||w.gone||
this.dead)return;if(h.meal){(!h.eats||this.player.f<this.player.length/4)&&this.giveBack(h.meal);return}if(h.carried?this.side||this.sink:h.using&&this.player.f>this.player.length*
.7)return;let s=w.surface(h.on||this.key);if(!s)return;this.player.on=!0;let t=w.things.drop(this,h.thing,{on:s.key,x:h.x??this.x+this.dir*this.lays,alt:h.x===void 0&&!w.still?this.
pack.body.h*this.cell*.38:0});t.known=h.known}async recover(){this.size=this.flat=1,this.lane=this.row=0,this.player.bare=null,this.under=!1,this.air&&!this.world.water?.holds(this)&&
await this.fall(),this.gone&&(this.gone=!1,this.sink=1),this.side?await this.enter(this.side):this.sink&&(this.loop(this.idle()),await this.rise())}_(p){let r=this.run;return Promise.
resolve(p).then(v=>r===this.run&&!this.world.gone?v:NEVER)}wait(ms){return this._(new Promise(ok=>setTimeout(ok,ms)))}over(ms,fn2){return this._(new Promise(ok=>{this.moves.push({t0:now(),
ms:this.world.still?1:ms,fn:fn2,ok}),this.world.wake?.()}))}every(tick){return this._(new Promise(ok=>{this.moves.push({tick,ok}),this.world.wake?.()}))}each(frames2){return this._(
new Promise(ok=>{this.moves.push({frames:frames2,ok}),this.world.wake?.()}))}has(state){return!!(this.roof?this.pack.hang?.states[state]:this.pack.states[state])}pick(state){return state===
"quiet"&&!this.quietly()?(this.roof&&this.pack.hang?.states.idle||this.pack.states.idle)[0]:one(this.roof&&this.pack.hang?.states[state]||this.pack.states[state]||this.pack.states.
idle)}idle(){return this.pick(this.world.calm()||this.world.together?.hush?.open?"quiet":"idle")}quietly(){return!!this.world.calm()&&!(this.scene||this.cast||this.part)}rest(){this.
world.gone||(this.world.nest.sitter===this?this.world.nest.rest(this):this.loop(this.idle()))}loop(id3,o={}){let had=o.item&&o.item===this.item;this.player.play(id3,{dir:this.dir,...had&&
{had,steady:!0},...this.empty(id3===this.pack.moves.carry?.id,o),cycles:0})}empty(holds2,o={}){return holds2&&!o.item&&this.pack.hands?{...o,item:lend2(this.pack,"nothing")}:o}async play(id3,o={}){
id3===this.pack.nest?.build&&await this.nests(o)||(this.pack.chains?.[this.player.id]?.includes(id3)||await this.away(),this.seen(id3),await this._(this.player.play(id3,{dir:this.dir,
...o})))}async nests(o){let n=this.world.nest;if(n.on&&n.owner===this&&(n.sitter?n.sitter===this:n.reached(this)))await n.enter(this);else if(!await n.build(this))return o.cycles??=
4,!1;return o.cycles&&await this.wait(4e3),!0}away(){return this.player.finish()?this._(new Promise(ok=>{this.player.done=ok})):this._()}reaction(on2,q,what2){let l=this.pack.reacts?.
filter(x=>x.on===on2&&(!x.of||x.of===q?.id||x.of===`${q?.id}:${what2}`)&&Math.random()<x.often&&(!x.if||this.pack.ok(x.if,this,q)));return l?.length?one(l):null}async respond(x,q){
let stage2=this.scene=new Scene(this);await stage2._(x.play(stage2,q)),stage2.close(),this.scene===stage2&&(this.scene=null),await this.recover()}act(state,o){let mine=this.pack.reacts&&
!this.scene&&!this.cast&&!this.roof&&this.reaction(state);if(mine)return this._(this.respond(mine));let next=state==="waking"&&this.pack.wakes?.[this.player.id];if(next)return this.
play(next,{skip:!0,...o});let id3=this.pick(state);return o=this.empty(["take","give"].includes(state),o),this.cast&&BRIEF.includes(state)&&(o={rate:clamp(this.pack.total(id3)/this.
pack.fps(id3)/3.2,1,1.8),...o}),!this.scene&&!this.cast&&this.inwards(id3),this.play(id3,o)}get spread(){let p=this.pack,l=p.feet.x*this.cell,r=(p.W-p.feet.x)*this.cell;return p.faces<
0?[l,r]:[r,l]}inwards(id3){let p=this.pack,{x0,x1}=this.view,room2=d=>d>0?x1-this.x:this.x-x0;p.turn!=="flip"||this.air||this.side||this.leaving||this.gone||this.item||id3===p.states.
takeoff?.[0]||room2(this.dir)<this.spread[0]&&room2(-this.dir)>room2(this.dir)&&(this.dir=-this.dir)}async stage(x=this.x){if(this.roof||this.air)return;let[front,back3]=this.spread,
[l,r]=this.pack.turn==="flip"?[front,front]:this.pack.faces<0?[front,back3]:[back3,front],{x0,x1}=this.view,at4=x0+l<x1-r?clamp(x,x0+l,x1-r):(x0+x1)/2;Math.abs(at4-this.x)>5&&await this.
walk(at4===x?at4:this.free(at4)),this.inwards()}seen(id3){this.world.watched[this.pack.id]?.has(id3)&&this.world.count(this,"anim:"+id3)}async walk(x,kind2){let s=this.ground,[a,b]=this.
range(s);x=clamp(x,a,b);let far=Math.abs(x-this.x);if(far<5)return;if(this.world.nest.sitter===this&&await this.world.nest.out(this,Math.sign(x-this.x)),this.world.still){this.x=x;
return}this.way={key:s.key,x};let P=this.pack,m=this.roof?P.hang.walk:P.moves[kind2]||far>260&&!kind2&&P.moves.run||P.moves.walk;await this.away(),await this.stride(x,this.cast&&!this.
roof&&kind2!=="calm"?this.hurry(far,m):m)}hurry(far,m){let{walk,run:run2,carry:carry2}=this.pack.moves,time=m2=>far/(m2.speed*this.cell*this.pack.fps(m2.id)*(m2.rate||1));if(![walk,
run2,carry2].includes(m))return m;m===walk&&run2&&time(m)>SOON&&(m=run2);let k=clamp(time(m)/SOON,1,7),legs=Math.min(k,3);return k>1?{...m,rate:(m.rate||1)*legs,speed:m.speed*k/legs}:
m}slide(key,to){if(this.way?.key===key&&(this.way.x=to(this.way.x,this.half)),this.held||this.air||this.on!==key)return;let x=this.x;this.x=to(x,this.half),this.scene?.busy?(this.moved=
(this.moved||0)+Math.abs(this.x-x),this.moved>24&&this.go(()=>this.back())):this.moved=0}speedUp(done2,left2,through){let near3=clamp(this.half*.9,12,60),k=(x,low)=>low+(1-low)*ease(
clamp(x/near3,0,1));return Math.min(k(done2,.45),through?1:k(left2,.5))}async stride(x,m){if(Math.abs(x-this.x)<1)return;this.dir=x>this.x?1:-1;let way=this.way={key:this.on,x},goal=()=>this.
side||this.leaving||this.air?way.x:clamp(way.x,...this.range()),ice=this.world.together.ice,from=this.x,slow=m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)<45*this.world.unit,even=m.
ice||this.side||this.leaving,rate=m.rate||1;for(let slips=!0;slips;)this.loop(m.id,{rate:rate*(m.ice||slow?1:this.speedUp(Math.abs(this.x-from),1/0)),item:this.item}),slips=!1,await this.
each(n=>{let left2=goal()-this.x,d=Math.min(Math.abs(left2),m.speed*this.cell*Math.min(n,4));return this.x+=Math.sign(left2)*d,m.ice?ice.lay(this):slips=ice.under(this),m.ice||this.
player.pace(rate*this.speedUp(Math.abs(this.x-from),left2?Math.abs(left2)-d:0,even||m.through)),slips||Math.abs(goal()-this.x)<1}),slips&&await ice.slip(this);this.way===way&&(this.
way=null);let r=this.run,at4=this.x;setTimeout(()=>{r===this.run&&this.player.id===m.id&&!this.item&&!this.air&&!this.side&&!this.gone&&!this.leaving&&Math.abs(this.x-at4)<1&&this.
rest()},150)}get aside(){return!this.world.still&&!this.roof&&!this.air&&!!this.world.surface(this.on)&&this.world.mode()==="off"}get nearer(){return this.world.nearer(this.ground,
this.x)}past(side){let s=this.ground;return side>0?s.x1+this.half+10*this.cell:s.x0-this.half-10*this.cell}ledge(side){return this.world.ledge(this.ground,side)}loopLeap(){this.loop(
this.item?this.pack.moves.carry.id:this.pack.states.leap?this.pick("leap"):this.pick("air"),{item:this.item})}async exit(){let side=this.nearer,m=this.pack.moves;if(await this.away(),
this.ledge(side)){await this.leapOut(side);return}this.side=side,await this.stride(this.past(side),this.item&&m.carry||this.parting&&m.leave||Math.abs(this.past(side)-this.x)>260&&
m.run||m.walk),this.gone=!0,this.sink=1,this.side=0,this.x=clamp(this.x,...this.range())}async leapOut(side){let s=this.ground,P=this.pack,edge3=side>0?s.x1:s.x0;this.leaving=!0;let wings=this.
flies&&!this.item,to=edge3-side*(this.half*.5+(wings?this.runup:0));if((to-this.x)*side>0&&await this.stride(to,P.moves.run&&Math.abs(edge3-this.x)>200?P.moves.run:P.moves.walk),this.
dir=side,wings)await this.flap(this.outside(side),Math.max(Math.min(this.sky,s.y),s.y-180));else{let vy=-560;this.loopLeap(),!this.item&&this.pack.states.leap&&await this.wait(420),
this.leaving=!1,this.air=!0,this.on="",await this.every(dt=>(vy+=GRAVITY3*dt,this.y+=vy*dt,this.x+=side*210*dt,this.y>this.world.bottom(this.x)+this.high*1.3))}this.gone=!0,this.sink=
1,this.land(s,this.x)}async leapIn(side){let s=this.ground,[a,b]=this.range(s),x1=side>0?b-6:a+6,v=this.world.view(x1,s.y),x0=clamp(x1+side*(this.half+70),v.x0+this.half,Math.max(v.
x0,v.x1-this.half*2)+this.half),y0=this.world.bottom(x0)+this.high*1.2,item=this.item;if(this.sink=0,this.gone=!1,this.player.forget(),this.air=!0,this.on="",this.dir=-side,this.flies&&
!item)this.y=Math.max(Math.min(v.y0+this.crest,s.y),s.y-180),this.x=this.outside(side,v),await this.flap(x1,s.y);else{this.x=x0,this.y=y0,this.loop(item?this.pack.moves.carry.id:this.
pick("air"),{item});let up=34*this.world.unit;await this.over(clamp(300+Math.sqrt(y0-s.y)*24,460,1e3),t=>{let k=1-t;this.x=lerp(x0,x1,t),this.y=s.y-up*hill(Math.min(1,k*1.6))+(y0-s.
y)*Math.max(0,k*1.25-.25)**2})}this.land(s,x1),item||await this.touch()}get view(){return this.world.view(this.x,this.y)}get sky(){return this.view.y0+this.crest}outside(side,{x0,x1}=this.
view){return side>0?x1+this.half*2:x0-this.half*2}get flies(){return!!this.pack.moves.fly&&!this.world.still&&this.world.layer.clientHeight>this.crest*1.15}get runup(){let l=this.pack.
lifts;return l?.run===void 0?0:(l.at-l.run)*this.pack.moves.run.speed*this.cell}async flap(to,y,through=!1){let way=typeof to=="object"?to:{x:to},m=this.pack.moves.fly,l=this.pack.
lifts,s=this.air?null:this.ground;Math.abs(way.x-this.x)>4&&(this.dir=way.x>this.x?1:-1);let ahead=s&&(this.dir>0?s.x1-this.x:this.x-s.x0);await this.away(),this.leaving=!1,this.air=
!0,this.on="";let fast=this.cast?clamp(Math.hypot(way.x-this.x,y-this.y)/(m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)*1.6)/SOON,1,2.6):1,up=!1,pace=0;l&&s&&this.has("takeoff")&&
ahead>=this.runup?(this.act("takeoff",{rate:RUNUP}).then(()=>up&&this.loop(m.id,{rate:fast*(m.rate||1)})),await this.each(n=>{let f=this.player.f;return l.run!==void 0&&f>l.run&&(this.
x+=this.dir*this.pack.moves.run.speed*this.cell*Math.min(n,4)),f>=l.at}),up=!0,pace=this.runup?this.pack.moves.run.speed*this.cell*this.pack.fps("takeoff")*RUNUP:0):this.loop(m.id,
{rate:fast*(m.rate||1)});let x0=this.x,y0=this.y,far=Math.hypot(way.x-x0,y-y0),high2=Math.min(60*this.world.unit,far*.25),time=clamp(far/(m.speed*this.cell*this.pack.fps(m.id)*(m.rate||
1)*1.6*fast),up?1.3/fast:.5,5),push=Math.min(2.5,pace*time/Math.max(1,Math.abs(way.x-x0)));await this.over(1e3*time,t=>{let k=ease(t);this.x=lerp(x0,way.x,t*t*(through?2-t:3-2*t)+push*
t*(1-t)**2);let line4=lerp(y0,y,k);this.y=Math.max(Math.min(this.sky,line4),line4-high2*hill(k)+3*this.cell*Math.sin(t*far*.03)*hill(t))}),up=!1}async enter(side=0){let[a,b]=this.range(),
to=clamp(this.x,a,b),m=this.pack.moves;if(!side&&this.ledge(this.nearer)){side=this.nearer,await this.leapIn(side);let near3=110+this.half;await this.stride(side>0?Math.max(to,b-near3):
Math.min(to,a+near3),this.item?m.carry:m.walk),this.item||this.loop(this.idle());return}side||(side=this.nearer,this.x=this.past(side),!this.item&&!this.scene&&!this.asked&&this.status===
"idle"&&Math.random()<PEEKS&&await this.peep(side)),this.side=side,this.sink=0,this.gone=!1;let far=150;await this.stride(side>0?Math.max(to,b-far):Math.min(to,a+far),this.item?m.carry:
m.walk),this.side=0,this.item||this.loop(this.idle())}async peep(side){let s=this.ground,m=this.pack.moves;this.side=side,this.sink=0,this.gone=!1,await this.stride((side>0?s.x1:s.
x0)+side*(this.pack.peeks??.1)*this.pack.body.w*this.cell,m.sneak&&!m.sneak.holds?m.sneak:m.walk),this.dir=-side,await this.play(this.pick("peek"))}corner(){let open2=s=>this.world.
exits(s,-1)||this.world.exits(s,1);return this.aside?[this.ground,...this.world.reach(this).filter(s=>!s.hang&&!s.high)].find(open2):null}lurk(s){this.go(async()=>{s.key!==this.on&&
await this.jump(s,clamp(this.x,s.x0,s.x1));let out=d=>this.world.exits(this.ground,d),side=out(this.nearer)?this.nearer:-this.nearer,back3=this.x;if(!out(side))return;let m=this.pack.
moves;this.side=side,await this.stride(this.past(side),Math.abs(this.past(side)-this.x)>260&&m.run||m.walk),await this.wait(500+Math.random()*900),await this.peep(side),Math.random()<
.35&&(await this.stride(this.past(side),m.walk),await this.wait(400+Math.random()*600),await this.peep(side));let far=this.half+60+Math.random()*160,[a,b]=this.range(s);await this.
stride(side>0?Math.max(a,Math.min(back3,b-far)):Math.min(b,Math.max(back3,a+far)),m.walk),this.side=0})}duck(behind){if(!behind&&this.aside&&!this.sink)return this.exit();let a=this.
sink;return this.air=!1,this.over(340*(1-a),t=>{this.sink=lerp(a,1,t)}).then(v=>(this.gone=!0,v))}rise(behind){if(!behind&&this.aside&&this.sink===1)return this.enter();let a=this.
sink;return this.gone=!1,this.over(340*a,t=>{this.sink=lerp(a,0,t)})}strikes(from,to){let f=this.pack.quakes?.[this.player.id];f===void 0||f<from||f>to||this.roof||this.air||this.sink||
this.side||this.held||this.world.quake(this,this.pack.heavy||.5,!0)}async fall(vx=0,vy=0,onto=null,wings=1/0){let w=this.world,was=this.on;if(onto===!1?onto="":onto||=this.air?this.
hopped:this.on&&!this.ground.hang?this.on:"",this.hopped=onto,this.jumps="",this.air=!0,this.side=0,this.on="",w.still){this.land(this.fallback(),this.x);return}this.loop(this.pick(
"air"));let bounced=!1,flies=!1,slides=0,under3=null,hurt=!1,s=null,hard=Math.sqrt(3*GRAVITY3*this.high),weight=p=>p.pack.heavy||0,bulk=p=>p.pack.body.w*p.pack.body.h,solid=q=>weight(
q)>weight(this)||weight(q)===weight(this)&&bulk(q)>bulk(this)*1.4,crash=this.busy!=="thrown"&&!this.scene&&!this.cast;if(await this.every(dt=>{let before=this.y,low=w.bottom(this.x),
{x0,x1}=this.view;vy+=GRAVITY3*dt,this.y+=vy*dt,this.x+=vx*dt;let q=crash&&!under3&&!hurt&&vy>hard*.45&&this.below(before);if(q){let d=this.x<q.x?-1:1;if(solid(q))return hurt=!0,this.
y=q.y-q.high,vy=-Math.max(hard*.35,vy*.45),vx=d*(q.half+this.half)*1.6,w.sounds.effect("boing",{x:this.x,loud:.7}),q.busy||q.go(()=>q.act(q.has("unmoved")?"unmoved":"land")),!1;under3=
{pet:q,off:!1},q.flat=.99,q.go(()=>q.flatten(under3),"thrown")}(this.x<x0+this.half||this.x>x1-this.half)&&(Math.abs(vx)>900&&this.meet("wall"),this.x=clamp(this.x,x0+this.half,Math.
max(x0+this.half,x1-this.half)),vx*=-.45);let home=onto&&w.surface(onto);if(home){let[a,b]=this.range(home);(this.x<a||this.x>b)&&(this.x=clamp(this.x,a,b),vx*=-.45)}if(this.y<-this.
pack.body.h*this.cell*1.5&&vy<-200&&this.meet("space"),s=w.standing(this).filter(q2=>!q2.hang&&(!home||q2.key===onto)&&this.x>=q2.x0-4&&this.x<=q2.x1+4&&before<=q2.y+3&&this.y>=q2.
y).sort((a,b)=>a.y-b.y)[0]||null,!s&&this.y<low)return flies=vy>wings&&!this.met&&this.y>this.high*1.3&&this.above()>this.high*.8;if(this.y=s?s.y:low,under3&&!under3.off){let far=(under3.
pet.half+this.half)*1.15,[a,b]=this.range(s||w.surface("floor",this.x)),d=this.x<under3.pet.x?-1:1,to=this.x+d*far<a||this.x+d*far>b?-d:d;return under3.off=!0,bounced=!0,w.sounds.effect(
"thump",{x:this.x,loud:.9}),weight(this)&&w.quake(this,weight(this)*Math.min(1,(vy/hard)**2),!1,s?.key||"floor"),vy=-hard*.6,vx=to*far*GRAVITY3/(-2*vy),!1}if(s&&Math.abs(vx)>Math.max(
90,vy*.2)&&w.together.ice.at(s,this.x))return slides=vx*(.45+.55*Math.abs(vx)/Math.hypot(vx,vy)),!0;let force=weight(this)*Math.min(1,(vy/hard)**2);return force>.04&&!bounced&&w.quake(
this,force,!1,s?.key||"floor"),vy<hard||bounced?!0:(bounced=!0,w.sounds.effect("thump",{x:this.x,loud:.6}),vy*=-.22,vx*=.4,!1)}),flies){await this.remember(vx,vy);return}if(s)this.
land(s,this.x);else{let f=w.surface("floor",this.x);if(this.x<f.x0-this.half||this.x>f.x1+this.half)return this.climb(f);this.land(f,this.x)}was&&was!==this.on&&(this.stray=now()+5e3+
Math.random()*9e3),slides?await this.glide(slides):await this.touch(),hurt&&await this.act(this.has("woozy")?"woozy":"failed"),!s&&!w.standing(this).includes(this.ground)&&await this.
jump(this.fallback())}async climb(s){let side=this.x>s.x1?1:-1,vy=700;await this.every(dt=>(vy+=GRAVITY3*dt,this.y+=vy*dt,this.y>this.world.bottom(this.x)+this.high*1.3)),this.gone=
!0,this.sink=1,this.land(s,clamp(side>0?s.x1:s.x0,...this.range(s))),await this.wait(400),await this.enter()}below(before){return this.world.pets.find(q=>q!==this&&!(q.held||q.air||
q.silent||q.roof||q.gone||q.sink||q.side||q.dead)&&before<=q.y-q.high*.75&&this.y>=q.y-q.high*.85&&Math.abs(q.x-this.x)<(q.half+this.half)*.55)}async flatten(by){this.loop(this.pick(
"scared")),await this.over(80,t=>this.flat=1-.68*t);let t0=now();await this.every(()=>by.off||now()-t0>1500),await this.wait(450),this.world.sounds.effect("boing",{x:this.x,loud:.6,
pitch:1.2}),await this.over(520,t=>this.flat=1-.68*Math.cos(t*11)*(1-t)**2),this.flat=1,this.world.count(this,"squashed"),await this.act(this.has("woozy")?"woozy":"failed"),await this.
back()}async glide(v){let w=this.world,s=this.ground,u=w.unit,lies2=this.pack.glide,hit=new Set([this]),weight=p=>p.pack.heavy||0,t0=now(),sound=0,trail=0,over5=!1;this.dir=Math.sign(
v);let up=lies2&&this.player.play(this.pick("slip"),{dir:this.dir,at:lies2[0],stay:lies2});if(lies2||this.loop(this.pick("air")),w.together.ice.at(s,this.x)&&w.together.ice.spray(this,
12,this.dir),await this.every(dt=>{let icy=w.together.ice.at(s,this.x),slow=(icy?95:520)*u*dt,ends=w.surface(s.key)||s;icy&&now()>sound&&(w.sounds.effect("ice",{x:this.x,loud:clamp(
Math.abs(v)/900,.25,.8),pitch:.8+Math.abs(v)/2500}),sound=now()+420),icy&&now()>trail&&(w.together.ice.spray(this,2,-this.dir),trail=now()+70),this.x+=v*dt,v=Math.abs(v)<=slow?0:v-
Math.sign(v)*slow;for(let p of w.pets){if(hit.has(p)||p.key!==s.key||p.held||p.air||p.roof||p.gone||p.sink||p.side||p.silent)continue;let far=(p.x-this.x)*Math.sign(v);if(far<0||far>
(p.half+this.half)*.8||Math.abs(v)<60)continue;hit.add(p);let k=weight(p)>weight(this)?.4:.8,push=v*k;v*=1-k*.75,w.sounds.effect("thump",{x:p.x,loud:.6}),p.go(async()=>{await p.glide(
push),await p.back()},"thrown")}for(let l of w.littles)!l.lift&&!l.leaving&&l.surface===s.key&&Math.abs(l.x-this.x)<this.half&&l.hop(18);let[a,b]=[ends.x0,ends.x1],side=Math.sign(v);
if(this.leaving=!!side&&this.ledge(side),side&&(side<0?this.x<a-6:this.x>b+6)&&this.ledge(side))return over5=!0;if(!this.ledge(side)||!side){let[l,r]=this.range(ends);(this.x<l&&v<
0||this.x>r&&v>0)&&(v*=-.45),this.x=clamp(this.x,l,r)}return!v||now()-t0>6e3}),this.leaving=!1,this.world.count(this,"slipped"),over5){this.stray=now()+5e3+Math.random()*9e3,await this.
fall(v,0,!1);return}if(this.x=clamp(this.x,...this.range()),!up)return this.touch();await this.wait(250),this.player.go(),await this._(up)}above(){let l=this.world.standing(this).filter(
s=>!s.hang&&this.x>=s.x0&&this.x<=s.x1&&s.y>=this.y);return Math.min(this.world.bottom(this.x),...l.map(s=>s.y))-this.y}async remember(vx,vy){let w=this.world,m=this.pack.moves.fly,
{lines:lines2}=this.pack.recalls,t0=now();Math.abs(vx)>60&&(this.dir=Math.sign(vx)),this.loop(m.id,{rate:1.8}),await this.every(dt=>{vy+=(-110*w.unit-vy)*Math.min(1,dt*9),vx*=Math.
exp(-dt*3);let{x0,x1}=this.view;return this.y=Math.max(this.y+vy*dt,Math.min(this.y,this.sky)),this.x=clamp(this.x+vx*dt,x0+this.half,x1-this.half),now()-t0>650}),lines2&&this.say(
one(lines2),null,2200),this.loop(m.id);let l=w.standing(this).filter(s2=>!s2.hang),stays=w.settings.wander==="none",below=l.filter(s2=>this.x>=s2.x0&&this.x<=s2.x1&&s2.y>=this.y).sort(
(a,b)=>a.y-b.y)[0],s=stays&&below||one(l)||this.fallback();await this.wing(s,this.free(this.x+this.dir*(stays?40:90+Math.random()*260),s))}async wing(s,x){let way=this.way={key:s.key,
x:clamp(x,...this.range(s))};this.heading=s.key,await this.flap(way,s.y),this.land(this.world.surface(s.key)||s,way.x),this.way=null,await this.touch(this.pack.states.touchdown?"to\
uchdown":"land")}async pane(){let w=this.world,p=this.pack.pane,s=this.ground,{x0,x1}=this.view,far=side2=>side2>0?x1-this.x:this.x-x0,l=[-1,1].filter(side2=>far(side2)>this.half*5),
side=l.length?one(l):far(1)>far(-1)?1:-1,wall2=()=>side>0?this.view.x1:this.view.x0,touching=(id3,f)=>wall2()-side*this.front(id3,f),top=Math.min(this.sky,s.y);await this.flap(touching(
this.pack.moves.fly.id,0),clamp(s.y-(60+Math.random()*60)*w.unit,top,s.y),!0),this.dir=side;let v=0,under3=null;if(this.play(p.hit,{stay:[p.round,this.pack.total(p.hit)-1]}),await this.
each(n=>{if(this.player.id!==p.hit)return!0;let f=Math.floor(this.player.f),y=this.y;return this.x=touching(p.hit,f),f<p.slide?!1:(this.y+=v=Math.min(2*this.cell,v+.1*this.cell*n),
under3=w.standing(this).filter(q=>!q.hang&&this.x>=q.x0-4&&this.x<=q.x1+4&&y<=q.y+3&&this.y>=q.y).sort((a,b)=>a.y-b.y)[0],!!under3||this.y>w.bottom(this.x)-4*this.cell)}),!under3)await this.
fall(0,60,!1);else{let room2=Math.max(...p.after.flatMap(id3=>Array.from({length:this.pack.total(id3)},(_,f)=>this.front(id3,f)))),[a,b]=p.hop,from=null;this.y=under3.y;let over5=this.
play(p.off);await this.each(()=>{if(this.player.id!==p.off)return!0;let f=Math.floor(this.player.f);if(under3=w.surface(under3.key)||under3,this.y=under3.y,f<a){let x=touching(p.off,
f);return this.x=side>0?Math.min(this.x,x):Math.max(this.x,x),!1}from??=this.x;let clear=clamp(wall2()-side*(room2+3*this.cell),...this.range(under3));return this.x=from+(clear-from)*
clamp((f-a)/(b-a),0,1),f>=b}),this.land(under3,this.x),await over5}for(let id3 of p.after.slice(0,-1))await this.play(id3);p.lines&&this.say(one(p.lines),null,3200),this.dir=side,await this.
play(p.after.at(-1))}async mishap(){let stage2=this.scene=new Scene(this);await stage2._(this.pack.mishap.play(stage2))}async drop(){if(this.world.still){let to=this.fallback();this.
land(to,this.free(this.homeX(to),to));return}await this.fall(),this.world.standing(this).some(q=>q.key===this.key)||await this.jump(this.fallback())}touch(state="land"){return this.
_(Promise.race([this.act(state,{rate:1.5}),this.wait(1200)]))}land(s,x=this.x){let[a,b]=this.range(s);this.on!==s.key&&(this.since=now()),this.on=s.key,this.hopped="",this.stray=0,
this.perch=0,this.heading="",this.jumps="",this.air=!1,this.side=0,this.x=clamp(x,a,b),this.y=s.y}async jump(s,x,{anim,high:high2,seat,on:on2}={}){if(!s)return;let[a,b]=this.range(
s),x0=this.x,y0=this.roof?this.y+this.pack.body.h*this.cell:this.y,hang=!!s.hang;x=clamp(x??this.x,a,b);let sit=()=>{seat&&(this.perch=seat,this.y-=seat,on2||this.world.nest.sits(this))};
if(this.world.still){this.land(s,x),sit();return}let way=this.way={key:s.key,x};if(this.heading=s.key,await this.away(),Math.abs(x-x0)>4&&(this.dir=x>x0?1:-1),this.flies&&!anim&&!hang&&
seat===void 0&&(Math.abs(x-x0)>220||y0-s.y>90)){await this.wing(s,x);return}this.air=!0,this.on="";let id3=anim||(hang?this.pack.hang.up:this.pick("air"));this.jumps=anim?"":id3,this.
loop(id3),anim||this.world.sounds.cue(this,"hop");let y1=hang?s.y+this.pack.body.h*this.cell:s.y-(seat||0),up=hang?10:high2??Math.max(46,(y0-y1)*.25+46);await this.over(1e3*clamp(Math.
hypot(x-x0,y1-y0)/700,.42,1),t=>{this.x=lerp(x0,way.x,t),this.y=lerp(y0,y1,t)-up*hill(t)}),this.land(this.world.surface(s.key)||s,way.x),this.way=null,sit(),hang?await this.act("ta\
p"):!anim&&seat===void 0&&(this.pack.heavy&&this.world.quake(this,this.pack.heavy*.5),await this.touch())}async down(){this.roof&&await this.fall()}react(status){let was=this.status;
if(status===was||(this.status=status,status==="tool"&&(this.tooled=!0),this.turned=now()+Math.random()*450,was==="idle"&&(this.alert=this===this.world.pets[0]),this.held||(this.busy===
"moment"||this.busy==="secret")&&status!=="waiting")||this.busy==="over"&&status!=="waiting")return;if(status==="idle"){this.busy==="work"&&this.go(async()=>{was==="subagents"&&await this.
act("thanks")});return}if(this.busy==="work"&&status!=="waiting"&&was!=="waiting"||this.busy==="act"&&was!=="idle"&&status!=="waiting")return;let sat=this.busy==="mind";this.go(async()=>{
sat&&status!=="waiting"&&await this.world.company.nod(this),await this.work()},"work")}get doing(){return this.tooled&&["thinking","writing"].includes(this.status)?"tool":this.status}turnTo(t){
let r=this.round;this.busy!=="work"||!r||r.state===this.doing||t<r.until||t<this.turned+250||(this.round=null,r.pacing?this.way&&(this.way.x=this.x):this.player.finish()||this.player.
settle(!0))}async pace(){let{world:w,ground:s,pack:P}=this,[a,b]=this.range(s),far=this.half*3,ends=[-1,1].map(d=>{let x=this.x;for(let q=x+d*12;q>=a&&q<=b&&Math.abs(q-this.x)<=far&&
!(w.covers(this,q,s)||w.crowded(this,q,s));q+=d*12)x=q;return x});if(w.still||this.roof||ends[1]-ends[0]<this.half*1.5)return!1;let round5=this.round;round5.pacing=!0,this.seen("pa\
ce");let i=ends[1]-this.x>this.x-ends[0]?1:0;for(let n=0;n<3&&this.round===round5&&(await this.stride(clamp(ends[i],...this.range()),P.pace),this.round===round5);n++,i=1-i)this.loop(
this.pick("quiet")),await this.wait(350);return!0}async glance(what2){let id3=this.pack.watches?.[what2]?.[0];id3&&this.pack.anims[id3]&&!this.roof&&await this.play(id3,{rate:clamp(
this.pack.total(id3)/this.pack.fps(id3)/1.6,1,2.4)})}wince(){this.busy!=="work"||this.air||now()<(this.winced||0)||!this.pack.watches?.ouch||(this.winced=now()+8e3,this.go(()=>this.
glance("ouch")))}async work(){this.alert&&(this.alert=!1,this.status!=="waiting"&&await this.glance("notice"));for(let last="";this.status!=="idle";){let now_=this.doing;now_==="to\
ol"&&(this.tooled=!1),this.has(now_)||await this.down(),now_==="subagents"&&last!==now_&&await this.act("calling"),last=now_;let P=this.pack,id3=this.pick(now_),once=P.total(id3)/P.
fps(id3),each=(P.total(id3)-P.intro(id3)-P.outro(id3))/P.fps(id3);if(this.round={state:now_,until:now()+Math.max(1600,P.intro(id3)/P.fps(id3)*1e3+1200)},id3==="pace"&&P.pace){await this.
pace()||await this.play(P.states[now_].find(x=>x!==id3),{cycles:2});continue}this.inwards(id3),await this.play(id3,{cycles:P.anims[id3].once?1:Math.max(1,Math.round((5-once)/each)+
1)})}}async back(){this.status!=="idle"&&(this.busy="work",await this.work())}moment(kind2,news){if(this.pack.states[kind2]){if(this.held||this.air){this.owed={kind:kind2,news,till:now()+
8e3};return}this.owed=null,this.go(async()=>{this.has(kind2)||await this.down(),await this.act(kind2),news&&(this.say(news),await this.wait(600)),await this.back()},"moment")}}get ducks(){
return this.world.mode()==="peek"&&!!this.pack.states.over&&this.status!=="waiting"&&!this.roof&&!this.held&&!this.air&&!this.gone&&!this.side}duckDown(){this.go(async()=>{await this.
away(),this.loop(this.pick("over")),await this.every(()=>!this.ducks),await this.away(),await this.back()},"over")}think(t){let w=this.world,s=w.settings;if(this.held||this.air||w.
water?.has(this))return;if(this.owed&&!["drop","thrown"].includes(this.busy)){let{kind:kind2,news,till}=this.owed;if(this.owed=null,t<till)return this.moment(kind2,news)}this.turnTo(
t);let there=w.surface(this.on),story=["secret","moment"].includes(this.busy);if(this.lostAt=this.on&&!there?this.lostAt||t:0,this.on&&!w.standing(this).some(q=>q.key===this.on)&&(!story||
!there&&t-this.lostAt>250)){let to=this.fallback();if(!there&&(this.gone||this.sink||this.side)){this.on=to.key,this.x=clamp(this.x,...this.range(to)),this.go(()=>this.back());return}
if(to.key!==this.on){this.go(async()=>{w.surface(this.on)?await this.jump(to):await this.drop()});return}}if(this.ducks&&(["","work","sleep","mind"].includes(this.busy)||w.nest.rests(
this)))return this.duckDown();if(!this.asleep&&t-(this.ate??=t)>=6e4&&(this.ate=t,this.own.empty<HUNGRY&&(this.own.empty++,w.store())),!this.busy&&this.status==="idle"&&!this.roof&&
w.together.attend(this))return;let out=this.busy||this.status!=="idle"||this.roof||t<(this.outAt||0)?void 0:w.together.inMiddle(this);if(this.pressed=out===void 0?0:this.pressed||t,
this.pressed&&t<this.pressed+w.together.patience(this,out))return;if(out!==void 0){this.outAt=t+1500,this.pressed=0,this.go(async()=>{await this.wait(Math.random()*500),await this.
walk(out),this.loop(this.idle())});return}if(w.nest.thinks(this,t)||this.makeWay(t)||this.busy||this.status!=="idle")return;if(this.food){this.go(()=>this.dine());return}if(t<this.
nextAt)return;if(s.sleep&&t-w.touched>s.sleep*6e4){if(!w.calm()&&!w.still&&!w.together.hush?.open&&w.together.rouse(this))return;this.sleep();return}if(this.nextAt=t+2e3,w.calm()||
w.still||w.together.hush?.open||w.together.show(this))return;let roam=ROAM[s.wander],lost=this.stray&&t>this.stray,old=one([...w.things.set].filter(q=>!q.by&&q.surface===this.key&&
t-q.born>15e3));if(lost){let l=w.reach(this).filter(q=>q.key!==this.on&&!q.hang),to=roam>0?one(l.filter(q=>w.roomy(this,q)))||one(l):this.fallback();if(this.stray=0,to&&to.key!==this.
on){this.go(()=>this.jump(to,roam>0?this.x:this.free(this.homeX(to),to)));return}}let due2=this.due(t);if(due2){due2.tried=t,this.use(due2);return}if(!w.together.showing(this)&&(w.
odds.due("egg")&&this.secret()||roam>0&&w.odds.due("scene")&&w.together.any(this)))return;let p=Math.random(),corner=null,may=(chance,ok=!0)=>ok?(p-=chance,p<0):!1;this.peckish&&this.
has("hungry")&&w.odds.t>=(this.begs??=w.odds.t+HUNGER*60*Math.random())?(this.begs=w.odds.t+HUNGER*60,this.go(()=>this.act("hungry"))):may(SMALL.fetch,w.things.size<s.things)?this.
fetch():may(SMALL.old,!!old)?this.use(old):may(SMALL.lurk,roam>0&&!!(corner=this.corner()))?this.lurk(corner):may(SMALL.stroll,roam>0)?this.stroll(roam):this.idly()}due(t){let w=this.
world,wait=Math.min(75e3,(w.settings.tidy||5)*3e4);return[...w.things.set].find(q=>{let age=t-q.born,here=q.surface===this.key;return q.by||age<wait||t-(q.tried||0)<15e3||!w.surface(
q.surface)?!1:q.pet===this?here||w.reach(this).some(s=>s.key===q.surface):here&&age>wait*1.5})}makeWay(t){if(this.busy&&!["work","sleep","hello","mind"].includes(this.busy)||this.gone||
this.passing===this.run)return this.inWay=0,!1;if(t-(this.lookedAt||0)<600)return!1;this.lookedAt=t;let w=this.world,s=this.ground;if(!w.covers(this,this.x,s)&&!(this!==w.pets[0]&&
w.crowded(this,this.x,s)))return this.inWay=0,!1;if(this.inWay||=t,t-this.inWay<600)return!1;let x=w.clear(this,s),full2=this!==w.pets[0]&&!w.roomy(this,s);if(this.inWay=x===void 0?
t+8e3:0,(x===void 0||full2)&&!s.hang){let to=w.reach(this).find(q=>q.key!==s.key&&!q.hang&&w.roomy(this,q)&&w.clear(this,q,this.x)!==void 0);if(to)return this.go(async()=>{await this.
jump(to,w.clear(this,to,this.x)),await this.back()}),!0}return x===void 0||Math.abs(x-this.x)<5?!1:(this.go(async()=>{await this.walk(x),await this.back()}),!0)}idly(){let mine=!this.
roof&&this.reaction("idle");if(mine)return void this.go(()=>this.respond(mine));let l=Object.values(this.pack.moments||{});!l.length||this.roof||Math.random()<.85?this.go(()=>this.
act(!this.roof&&this.wintry&&Math.random()<.2?"snowy":"moment")):this.go(async()=>{let stage2=this.scene=new Scene(this);await stage2._(one(l)(stage2))})}suits(list3){let cold=id3=>[
"winter","christmas"].includes(this.pack.wear.find(x=>x.id===id3)?.season);return has(this.wears,list3)||list3.some(cold)&&String(this.wears).split("+").some(cold)}get wintry(){return!!this.
pack.states.snowy&&this.world.settings.season&&isWinter(new Date)}sleep(){this.go(async()=>{let bed=!this.roof&&this.world.nest.sitter!==this&&this.has("bedtime")&&Math.random()<.5;
bed&&await this.act("bedtime"),this.asleep=!0,this.root.classList.add("pxm-asleep"),this.loop(bed?this.pack.states.asleep[0]:this.pick("asleep")),await NEVER},"sleep")}stroll(k){this.
go(async()=>{if(this.pack.pane&&this.flies&&!this.roof&&k>.3&&Math.random()<this.pack.pane.odds)return this.pane();let oops2=this.pack.mishap;if(oops2&&!this.world.still&&!this.roof&&
!this.item&&k>.3&&allowed(oops2,this.level)&&Math.random()<oops2.odds)return this.mishap();let w=this.world,others2=now()<this.perched?[]:w.reach(this).filter(s2=>s2.key!==this.on&&
(s2.hang||w.roomy(this,s2))),up=others2.filter(s2=>s2.high||s2.hang),far=this.flies||this.pack.hang?.3:.15;if(others2.length&&Math.random()<(k===1?.4:k>.4?Math.max(.24,far):.08)+(now()-
this.since>6e4?k*.8:0)){let l=up.length&&Math.random()<.6?up:others2,to=one([...new Set(l.map(s3=>s3.place))]),s2=one(l.filter(s3=>s3.place===to));this.has("edge")&&!s2.hang&&s2.y>
this.ground.y+40&&await this.peer(s2),await this.jump(s2,clamp(this.x,s2.x0,s2.x1)),(s2.high||s2.hang)&&(this.perched=now()+9e4+Math.random()*18e4)}let s=this.ground,[a,b]=this.range(
s),home=this.homeX(s),x=home;for(let i=0;i<8&&(Math.abs(x-this.x)<60||w.covers(this,x,s));i++)x=clamp(home+(Math.random()-.5)*2*(b-a)*k,a,b);let odd=Object.keys(this.pack.moves).filter(
m=>{let q=this.pack.moves[m];return!["walk","run","carry"].includes(m)&&!q.hidden&&allowed(q,this.level)&&(!q.wear||this.suits(q.wear))});await this.walk(this.free(x),this.roof||!odd.
length||Math.random()<.7?void 0:one(odd))})}async peer(s){let[a,b]=this.range(),side=Math.abs(this.x-a)<Math.abs(this.x-b)?-1:1;(side>0?this.ground.x1:this.ground.x0)===clamp(side>
0?this.ground.x1:this.ground.x0,s.x0,s.x1)&&(await this.walk(side>0?b:a),this.dir=side,await this.play(this.pick("edge")))}muted(id3){return this.own.secrets.includes(id3)&&this.world.
settings.muted.includes(`${this.pack.id}:${id3}`)}dressed(s){return!s.reward||this.suits(s.wear)}secrets(){let w=this.world;return this.pack.secrets.filter(s=>!s.on&&!this.muted(s.
id)&&allowed(s,this.level)&&(!s.wear||this.suits(s.wear))&&(!s.needs||s.needs!=="ceiling"||w.above(this.x)))}secret(id3,turn2){let w=this.world,name2=`egg:${this.id}:`,l=w.odds.fresh(
name2,this.secrets(),x=>x.id),fresh=l.filter(s2=>!this.own.secrets.includes(s2.id));id3||(turn2=w.together.turn(this,l));let s=turn2?.egg||(id3?this.pack.secrets.find(x=>x.id===id3):
fresh.length&&Math.random()<.7?one(fresh):one(l));return s?(w.odds.took("egg",name2+s.id,!!id3),this.go(async()=>{this.roof&&!s.anywhere&&await this.down(),s.byHand||await this.stage(
w.crowded(this,this.x,this.ground)?this.free(this.x):this.x);let stage2=this.scene=new Scene(this),found=()=>{stage2.open&&this.world.found(this,s)},soon=s.byHand?0:setTimeout(found,
5e3);stage2.found=found,stage2.secret=s,id3&&(turn2||=w.together.chance(this,s)),turn2||w.together.onStage(this,stage2),turn2&&await stage2._(w.together.twist(stage2,turn2))||await(typeof s.
play=="function"?stage2._(s.play(stage2)):this.play(s.play||s.id)),clearTimeout(soon),s.byHand||found()},"secret"),this.asked||=!!id3,!0):!1}special(id3){let a=this.pack.acts?.find(
x=>x.id===id3);a&&(this.go(async()=>{await this.down(),await this.stage();let stage2=this.scene=new Scene(this);typeof a.play=="function"?await stage2._(a.play(stage2)):await this.
play(a.play)}),this.asked=!0)}meet(what2){let s=this.pack.secrets.find(x=>x.on===what2);s&&allowed(s,this.level)&&!this.muted(s.id)&&(this.met=s,this.world.found(this,s))}trick(){let l=this.
own.secrets.filter(id3=>{let s=this.pack.secrets.find(x=>x.id===id3);return!this.muted(id3)&&!s.on&&this.dressed(s)});l.length&&Math.random()<.5?this.secret(one(l)):this.idly()}coin(text4){
this.go(async()=>{await this.down();let w=this.world,far=(this.pack.coinAt??COIN_AT)*this.cell,[a,b]=this.range();this.pack.turn!=="dir"?await this.walk(clamp(this.x,a,Math.max(a,b-
far))):(this.x+this.dir*far>b||this.x+this.dir*far<a)&&(this.dir*=-1);let side=this.pack.turn==="dir"?this.dir:1;this.dir=side,await this.act(this.has("coin")?"coin":"give"),this.dir=
side,w.things.coin(this,this.x+this.dir*far),this.say(text4,()=>w.onPanel(this.id,"looks"),5e3,null,coinIcon),await this.act("done")},"moment")}fetch(id3){if(!id3&&this.world.lucky())
return this.world.coin(this,this.world.t("coinFound"));this.go(async()=>{await this.down();let t=this.pack.things.find(x=>x.id===id3)||one(this.pack.things);await this.bring(t,t.id)})}deliver(t,item){
this.go(async()=>{await this.down(),await this.bring(t,item),t.mail&&await this.offer()})}async offer(){this.say(one(this.pack.post||["A parcel for you!"])),await this.act("waiting")}present(t){
this.go(async()=>{await this.approach(t,this.pack.body.reach?this.reach:this.half+6)&&(this.world.things.kick(t,0,190),await this.offer())})}async bring(t,item,at4){let w=this.world,
[a,b]=this.range(),from=this.x,left2=at4?.left??from-a<b-from,room2=(b-a)*Math.max(.12,ROAM[w.settings.wander]*.5),side=this.lets(left2),far=item?this.laid(item):this.lays,fits2=x=>w.
things.room(x+side*far,this.ground)-side*far;await this.walk(left2?a:b,"run"),await this.duck(),await this.wait(700),this.dir=left2?1:-1;let hangs=null;item?(this.item=item,this.holding=
{thing:t,carried:!0}):(hangs=w.things.drop(this,t),hangs.by=this,w.things.place(hangs)),this.loop(this.pack.moves.carry.id,item?{item}:{}),await this.rise(),await this.walk(at4?.x()??
clamp(fits2(this.free(clamp(from+(left2?1:-1)*Math.random()*room2,a+20,b-20))),a,b),"carry"),this.dir=side,this.item=null,await this._(this.player.play(this.pick("give"),this.empty(
!0,{...item&&{item},dir:this.dir}))),this.holding=null,hangs?w.together.put(hangs,!0):w.things.drop(this,t,{x:this.x+this.dir*far})}lets(left2){return this.pack.turn==="dir"||left2?
1:-1}async approach(t,far,side=0){let s=this.world.surface(t.surface);await this.down(),s&&this.key!==s.key&&await this.jump(s);let[a,b]=this.range(),fits2=k=>t.x+k*far>=a-4&&t.x+k*
far<=b+4,back3=side||(this.pack.turn==="dir"||this.x<t.x?-1:1);return!fits2(back3)&&fits2(-back3)&&(back3=-back3),await this.walk(t.x+back3*far),!t.live||t.by?!1:(this.dir=t.x>this.
x?1:-1,!0)}unwrap(t){this.go(async()=>{let w=this.world,{post}=w;if(!await this.approach(t,this.pack.body.reach?this.reach:this.half+6))return;let{version}=post.mail.due()||{},stage2=this.
scene=new Scene(this);this.holding={thing:t.thing,on:t.surface,x:t.x},await stage2._(unpack(stage2,t,()=>this.holding=null,async({x,y})=>{let{u}=stage2;stage2.burst(x,y,PAPER,26,60*
u,2.5*u),version&&stage2.bit(x,y-4*u,{text:version,color:"#ffe08a",size:Math.max(16,12*u),to:[[0,-34*u],[0,-38*u],[0,-40*u,0]],ms:2200,easing:"ease-out"}),stage2.set(this.has("happ\
y")?"happy":this.idle()),await stage2.wait(1500),post.show(this)})),await this.act("party")},"secret"),this.asked=!0}use(t){if(!t.live)return;let own3=this.pack.things.find(x=>x.id===
t.thing.id);if(!own3||!(own3.gives||this.same(t))){this.world.together.fiddle(this,t);return}this.go(async()=>{let w=this.world,k=own3,far=this.apart(k.id,k.gives?null:k.use),back3=this.
pack.turn==="flip"&&!t.even&&!k.gives&&this.pack.faces*(t.flip?1:-1);if(!await this.approach(t,far,back3))return;t.known||(w.count(this,"item:"+k.id),w.earn(this,"thing"),t.known=!0);
let mine=this.holding={thing:t.thing,on:t.surface,x:t.x,known:!0};if(k.gives&&typeof k.use!="function"){let stage2=this.scene=new Scene(this),food=k.gives==="snack"&&w.treat(this),
news="";await stage2._(unpack(stage2,t,()=>{this.holding=null,food&&(news=w.snack(this,food))},from=>food?pocket(stage2,food,from).then(()=>this.say(news)):hatch(stage2,from))),await(food?
this.play(k.use):this.act("tap"));return}if(w.things.take(t),k.quick||await this.grab(k.id,k.use),typeof k.use=="function"){let stage2=this.scene=new Scene(this);await stage2._(k.use(
stage2,t.x))}else mine.using=!0,await this._(this.player.play(k.use,{skip:!0,item:k.id,dir:this.dir}));this.holding=null,k.gives==="snack"?this.say(w.snack(this)):k.says&&this.say(
this.called(one(this.pack.sayings)),null,6e3)})}same(t){if(t.pet.pack===this.pack)return!0;let[a,b]=[t.pet,this].map(p=>p.pack.thing(t.thing.id));return a.w===b.w&&a.h===b.h&&a.px.
every((c,i)=>(c||null)===(b.px[i]||null))}feed(id3){let f=this.pack.foods.find(x=>x.id===id3),own3=this.own;return!f||!own3.snacks[id3]||this.held?!1:(this.wanted=this.peckish,own3.
snacks[id3]--,own3.empty=0,this.meals++,this.world.store(),this.dining===this.run&&this.busy?(this.served?this.served.push(f):this.serve(f),!0):(this.go(async()=>{await this.down();
for(let x of this.served)this.serve(x);this.served=null,await this.wait(this.world.still?0:650),await this.dine()}),this.dining=this.run,this.served=[f],!0))}serve(f){let w=this.world,
[a,b]=this.range(),first=this.pack.turn!=="dir"&&this.x+this.half*2.2>b?-1:1,wide3=this.pack.thing(f.id).w*w.unit,near3=[...w.things.meals,...w.things.set].filter(t=>t.surface===this.
key),clear=x2=>near3.every(t=>Math.abs(t.x-x2)>(t.w*w.unit+wide3)/2+2*w.unit),spots2=[first,-first].flatMap(side2=>Array.from({length:24},(_,i)=>[this.x+side2*(this.half*1.6+i*wide3/
2),side2])),free2=spots2.filter(([x2])=>x2>=a&&x2<=b&&clear(x2)),others2=w.pets.filter(q=>q!==this&&q.key===this.key),mine=([x2])=>others2.every(q=>Math.abs(q.x-x2)>q.half+wide3/2&&
x2>q.x==this.x>q.x),[x,side]=free2.find(mine)||free2[0]||[clamp(spots2[0][0],a,b),first];w.things.drop(this,f,{x,falls:!0,meal:!0,flip:this.pack.turn==="flip"&&side*this.pack.faces<
0})}get food(){let w=this.world;return[...w.things.meals].filter(t=>t.pet===this&&w.surface(t.surface)).sort((p,q)=>(q.surface===this.key)-(p.surface===this.key)||Math.abs(p.x-this.
x)-Math.abs(q.x-this.x))[0]}async dine(){for(this.dining=this.run;this.food;){for(let t;t=this.food;)await this.eat(t);(this.wanted||this.meals%3===0)&&await this.act("full"),this.
wanted=!1}}giveBack(f){let{snacks}=this.own;snacks[f.id]=Math.min(MAX_SNACKS,snacks[f.id]+1),this.world.store()}apart(item,id3){let spot2=this.lying(item,id3)||this.lying(item,one(
this.pack.states.take||[""]));return spot2?spot2*this.cell:this.pack.body.reach?this.reach:this.half+6}lying(item,id3,last){return this.pack.anims[id3]?spotOf(this.pack,id3,item,this.
dir,last):0}laid(item){return this.lying(item,this.pack.states.give?.[0],!0)*this.cell||this.lays}async grab(item,id3){let{take:take2}=this.pack.states;return this.lying(item,id3)?
!0:(take2&&await this._(this.player.play(one(take2),{item,dir:this.dir})),!!take2)}async eat(t){let w=this.world,f=t.thing,s=w.surface(t.surface),far=this.apart(f.id,f.eat);await this.
down(),s&&this.key!==s.key&&await this.jump(s);let[a,b]=this.range(),side=this.pack.turn==="dir"?1:Math.sign(t.x-this.x)||1;for(this.pack.turn!=="dir"&&(t.x-side*far<a-4||t.x-side*
far>b+4)&&(side=-side),await this.walk(t.x-side*far);t.live&&t.alt>0;)await this.wait(60);if(!t.live)return;this.dir=side,w.things.take(t),this.holding={meal:f};let got=await this.
grab(f.id,f.eat);this.holding.eats=!0,await this._(this.player.play(f.eat,{item:f.id,dir:side,skip:got||f.skip})),this.holding=null,w.count(this,"feed"),w.count(this,"feed:"+f.id),
w.earn(this,"fed"),f.after&&await this.play(f.after)}growUp(level,coins){this.go(async()=>{this.has("growing")||await this.down(),await this.act("growing");for(let k of[1.12,1,1.18,
1])this.size=this.world.still?1:k,await this.wait(90);this.say(this.world.t(coins?"levelCoins":"level",{n:level,coins}),()=>this.world.onPanel(this.id,coins?"looks":"care"),9e3,null,
coins?coinIcon:""),await this.act("done"),await this.back()},"moment")}dressUp(){this.hit.ariaLabel=this.more.ariaLabel=this.world.t("open",{name:this.name});let s=this.world.settings,
own3=[wearing(this.pack,this.own,s),coloured(this.pack,this.own,s)];this.tries&&own3.join()!==this.tries.over.join()&&(this.tries=null);let[wear,colour3]=this.tries?.look||own3;wear===
this.wears&&colour3===this.colour||(this.wears=wear,this.colour=colour3,this.player.dress=this.pack.dress(wear,colour3),this.measure(),this.player.redraw=!0)}tryOn(look2){let s=this.
world.settings;this.tries=look2&&{look:look2,over:[wearing(this.pack,this.own,s),coloured(this.pack,this.own,s)]},this.dressUp()}costume(wear){this.played=!!wear,this.player.dress=
this.pack.dress(wear||this.wears,this.colour),this.player.redraw=!0}measure(){let p=this.pack,id3=p.states.idle[0],px=p.draw(id3,Math.min(6,p.total(id3)-1),this.player.dress),half=Math.
round(p.body.w*.35),top=0;scan:for(;top<p.feet.y;top++)for(let x=p.feet.x-half;x<=p.feet.x+half;x++)if(px[top*p.W+x])break scan;this.tall=clamp(p.feet.y-top,p.body.h*.6,p.body.h+16)}renew(){
this.meals=0,this.dressUp(),this.go(()=>this.act("hello"),"hello")}say(text4,act,ms=4500,about2=null,pic2=""){if(this.dead||this.asking&&!about2||(this.hush(),!this.world.settings.
bubbles&&!act))return;this.asking=about2;let answers=Array.isArray(act),b=el(act&&!answers?"button":"div","pxm-say",this.world.layer);if(act&&!answers?b.onclick=()=>{act(),this.hush()}:
b.setAttribute("role","status"),b.textContent=this.world.line(text4),answers){b.own=!0;let row3=el("div","pxm-answers",b);for(let[word3,fn2]of act)Object.assign(el("button","",row3),
{textContent:word3}).onclick=()=>{fn2(),this.hush()}}pic2&&b.prepend(Object.assign(el("img","pxm-pic"),{src:pic2,alt:""})),this.bubble=b,ms&&setTimeout(()=>{this.bubble===b&&(about2&&
!answers&&(this.world.answered=about2),this.hush())},ms),this.placeBubble()}hush(){let b=this.bubble;this.bubble=null,this.asking=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.
remove(),200))}get silent(){return this.gone||this.held||!!this.side||this.sink>.5}get beside(){return!!this.asking&&!this.bubble?.own}bubbleAt(x,s){let b=this.bubble,v=this.world.
view(x,s?s.y:this.y),wide3=b.offsetWidth,high2=b.offsetHeight,body=this.high*(1-Math.max(this.sink,this.busy==="over"?.5:0)),hang=!!s?.hang,top=s?s.y:this.y,[lo,hi,over5]=[v.x0+6,v.
x1-6,v.y0+6],fit=l2=>clamp(l2,lo,Math.max(lo,hi-wide3)),free2=l2=>l2>=lo&&l2+wide3<=hi&&!this.world.pets.some(p=>p!==this&&p.x+p.half>l2&&p.x-p.half<l2+wide3&&Math.abs(p.y-this.y)<
body);if(this.beside){let gap2=this.half+10,l2=[x+gap2,x-gap2-wide3].find(free2);if(l2!==void 0)return{x:l2,y:hang?top+body*.3:top-body*.5-high2/2}}let y=hang?top+body+8:top-body-5*
this.world.unit-high2;if(y>=over5)return{x:fit(x-wide3/2),y};let gap=this.half+10,l=x+gap+wide3<=hi?x+gap:x-gap-wide3;return{x:fit(l),y:Math.max(over5,top-body)}}inTheWay(b){let l=[];
for(let q of this.world.pets){if(q===this)continue;!q.silent&&!this.roof&&l.push({x0:q.x-q.half*.85,x1:q.x+q.half*.85,y0:q.y-q.high,y1:q.y-q.high*.2});let o=q.bubble&&q.said;o&&q.bubble.
since<b.since&&l.push({x0:o.x-4,x1:o.x+o.w+4,y0:o.y-4,y1:o.y+o.h+4})}return l}placeBubble(){let b=this.bubble,p=this.bubbleAt(this.x,this.roof?this.ground:null),[w,h]=[b.offsetWidth,
b.offsetHeight],v=this.view,top=v.y0+6;!this.beside&&!this.ground.hang&&!this.sink&&(b.up=Math.max(b.up||0,this.peak),p.y=Math.max(top,p.y-b.up));let from=p.y,l=this.inTheWay(b),hits2=(x,y)=>l.
some(o=>x<o.x1&&x+w>o.x0&&y<o.y1&&y+h>o.y0);if(b.since??=now(),hits2(p.x,p.y)){let fit=l2=>clamp(l2,v.x0+6,Math.max(v.x0+6,v.x1-w-6)),sides=[p.x,fit(this.x-16),fit(this.x+16-w),fit(
this.x-w*.25),fit(this.x-w*.75)],try_=([k,up])=>p.y-up>=top&&!hits2(sides[k],p.y-up),at4=b.place&&try_(b.place)?b.place:null;for(let up=0;!at4&&p.y-up>=top;up+=6){let k=sides.findIndex(
(_,i)=>try_([i,up]));k>=0&&(at4=[k,up])}b.place=at4,at4&&Object.assign(p,{x:sides[at4[0]],y:p.y-at4[1]})}else b.place=null;this.said={x:p.x,y:p.y,w,h},b.style.transform=`translate(${Math.
round(p.x+(this.lag||0))}px,${Math.round(p.y)}px)`;let over5=!this.beside&&!this.ground.hang&&p.y+h<this.y-this.high&&this.x>p.x&&this.x<p.x+w;b.classList.toggle("pxm-tail",over5),
over5&&(b.style.setProperty("--at",`${Math.round(clamp(this.x-p.x,14,w-14))}px`),b.style.setProperty("--far",`${Math.round(from-p.y)+7}px`))}pointer(){let h=this.hit,w=this.world,d=null;
h.onpointerdown=e=>{e.button||(this.pulled=!1,d={x:e.clientX,y:e.clientY,ox:this.x,oy:this.roof?this.y+this.pack.body.h*this.cell:this.y,path:[]},h.setPointerCapture(e.pointerId))},
h.onpointermove=e=>{if(!d)return;let x=e.clientX-d.x,y=e.clientY-d.y,t=now();!d.go&&Math.hypot(x,y)>6&&(d.go=this.held=!0,this.hush(),this.go(async()=>{this.air=!0,this.on="",this.
hopped="",this.gone=!1,this.sink=0,this.side=0,this.size=this.flat=1,this.root.classList.add("pxm-held"),this.loop(this.pick("drag")),d.shake=new Shake(this),this.shake=d.shake,await hold(
this)},"held")),d.go&&(this.x=d.ox+x,this.y=d.oy+y,d.shake?.move(e.clientX,e.clientY),d.path=[...d.path.filter(p=>t-p[2]<90),[e.clientX,e.clientY,t]])};let drop2=()=>{let q=d;if(d=
null,!q)return;if(w.touched=now(),!q.go){this.tap();return}let a=q.path[0],z=q.path[q.path.length-1],dt=a&&z&&now()-z[2]<60?(z[2]-a[2])/1e3:0,v=i=>dt>.01?clamp((z[i]-a[i])/dt,-THROW,
THROW):0;this.held=!1,this.shake=null,q.shake?.calm(),this.root.classList.remove("pxm-held"),this.air=!1;let above=s=>this.y-this.pack.body.h*this.cell-s.y,up=this.pack.hang&&w.standing(
this).filter(s=>s.hang&&this.x>=s.x0&&this.x<=s.x1&&above(s)>-160&&above(s)<80).sort((a2,b)=>Math.abs(above(a2))-Math.abs(above(b)))[0],y=this.y,x=this.x;this.go(async()=>{if(this.
met=null,up)await this.jump(up,x);else{this.y=y;let deep=w.behind(this.x,y);deep&&(this.air=this.pulled=!0,await this.over(120,t=>{this.y=y-deep*ease(t)}),this.pulled=!1);let r=this.
flies&&!q.shake?.dizzy&&this.pack.recalls;await this.fall(v(0),v(1),null,r&&Math.random()<r.odds?150+Math.random()*350:1/0)}w.nest.under(this)&&await w.nest.caught(this),this.stay();
let s=this.met;s?.play&&(this.scene=new Scene(this),this.scene.secret=s,await this.scene._(s.play(this.scene))),q.shake?.dizzy&&!up&&await q.shake.after(),await this.back()},"drop")};
h.onpointerup=drop2,h.onpointercancel=drop2,h.onkeydown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),w.menu(this,!0))},h.oncontextmenu=e=>{e.preventDefault(),w.menu(this)},
this.more.onclick=()=>w.menu(this)}tap(){let w=this.world;if(this.asking){w.answer();return}if(clearTimeout(this.tapT),this.taps++,this.tapT=setTimeout(()=>{this.taps=0},900),w.count(
this,"tap"),this.air||this.busy==="secret"||this.busy==="moment"||this.busy==="tap"&&this.taps<4)return;let woke=this.asleep;woke&&w.count(this,"wake"),!(this.taps>=4&&w.manners.dub(
this))&&this.go(async()=>{await this.act(woke?"waking":this.taps>=4?"tickle":"tap"),await this.back()},"tap")}step(t,dt,look2){let seen2=this.looks?.();seen2&&(look2=seen2);let minds=this.
world.company?.look(this,dt),eyes=look2&&this.busy!=="mind"&&!this.asleep&&this.pack.gaze?.eyes?{lx:clamp((look2.x-this.x)/160,-1.4,1.4)*(this.pack.turn==="flip"&&this.flip?-1:1),ly:clamp(
(look2.y-this.y+this.pack.body.h*this.cell*.6)/160,-1,1)}:void 0,flip=this.swung(t,this.mirrored),gaze=this.watch(dt,look2);flip!==this.flip&&(this.player.redraw=!0),this.flip=flip,
!this.part||this.part.open||this.busy!=="group"?this.late=0:t-(this.late||=t)>9e3&&this.go(()=>this.back());let n=this.player.step(t,{...eyes,gaze:gaze&&gaze.view(flip),...minds,flip,
room:this.margins}),from=this.x+this.behind(t),strode=!1;if(this.moves.length){let l=this.moves,r=this.run;this.moves=[];let keep2=[];for(let m of l){let over5;if(m.fn){let k=Math.
min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(k),over5=k>=1}else m.tick?over5=m.tick(dt):n>0&&(over5=m.frames(n),strode=!0);over5?m.ok():keep2.push(m)}r===this.run&&(this.moves=[...keep2,...this.
moves]),strode&&(this.trail=this.follow(t,from-this.x))}if(!this.held&&!this.air){let s=this.world.surface(this.on);if(s){this.y=s.y-this.perch;let[a,b]=this.range(s);this.stood===
s.key&&Math.abs(s.y-this.wasY)>70&&!this.gone&&!this.side&&!this.world.still&&!s.hang?(this.y=this.wasY-this.perch,this.stood="",this.go(async()=>{s.y>this.y?await this.fall():(this.
air=!0,await this.jump(s,this.x)),await this.back()},"drop")):this.stood=s.key,this.wasY=s.y,!this.side&&!this.leaving&&(this.x<a||this.x>b)&&(s.cut&&!this.gone&&!this.world.still&&
(this.x<s.x0-this.half||this.x>s.x1+this.half)?(this.stood="",this.go(async()=>{await this.fall(0,-240,!1),await this.back()},"thrown")):this.x=clamp(this.x,a,b))}}this.shake?.step(),
this.scene?.step(t),this.put(dt)}follow(t,off2){return!this.world.glides||this.world.still||!off2||Math.abs(off2)>FAR2*this.cell?null:{off:off2,since:t,ms:1e3/(this.pack.fps(this.player.
id)*this.player.rate)}}behind(t){let q=this.trail;if(!q)return 0;let left2=1-(t-q.since)/q.ms;return left2>0&&!this.held?q.off*Math.min(1,left2):(this.trail=null,0)}watch(dt,look2){
let{pack}=this;if(pack.gaze===!1)return;let g=this.gaze||=new Gaze(pack.gaze),stands2=!this.held&&!this.air&&!this.asleep&&!this.roof&&!this.gone&&!this.world.still&&STANDS2.some(s=>pack.
states[s]?.includes(this.player.id)),scene2=stands2&&this.looks?.();if(scene2)return g.rest=g.spent=0,g.step(dt,{dx:clamp(scene2.x-this.x,-240,240),dy:clamp(scene2.y-(this.y-pack.body.
h*this.cell*.75),-160,160)},1),g;if(stands2&&this.busy&&(g.k>.01||g.qk>.01))return g.step(dt,null,1),g;if(!(!this.busy&&!this.scene&&!this.item&&!this.held&&!this.air&&!this.asleep&&
!this.roof&&!this.gone&&!this.side&&this.status==="idle"&&pack.states.idle.includes(this.player.id)&&!this.world.still&&!this.world.calm())){g.stop();return}return g.step(dt,look2&&
{dx:look2.x-this.x,dy:look2.y-(this.y-pack.body.h*this.cell*.75)},this.half/45),g}get margins(){if(this.roof)return;let c=this.cell,{x0,y0,x1}=this.view,l=Math.max(this.x-x0,this.half)/
c,r=Math.max(x1-this.x,this.half)/c;return[...this.mirrored?[r,l]:[l,r],(this.y-y0)/c].map(Math.floor)}swung(t,flip){let{pack:P}=this,id3=this.player.id,q=this.turning;if(this.flip===
void 0||this.pack.turn!=="flip")return flip;if(q?q.to!==flip:this.flip!==flip){if(!(!this.world.still&&!this.item&&!this.held&&!this.air&&!this.gone&&!this.roof&&!this.scene?.busy&&
(P.moves.walk.id===id3||P.moves.run?.id===id3||STANDS2.some(s=>P.states[s]?.includes(id3)))))return this.turning=null,flip;this.turning={to:flip,since:q?t-Math.max(0,TURN-(t-q.since)):
t,thin:1}}let w=this.turning;if(!w)return flip;let k=(t-w.since)/TURN;return k>=1?(this.turning=null,flip):(w.thin=Math.round((.55+.45*Math.abs(2*k-1))*20)/20,k<.5?!w.to:w.to)}get mirrored(){
return this.pack.turn==="flip"&&this.dir*this.pack.faces<0}put(dt){let p=this.pack,w=this.world,c=this.cell,roof2=this.roof,feet=roof2?p.hang.feet:p.feet,flat=this.flat??1,lane=this.
lane||0,over5=this.busy==="over",peek=w.mode()==="peek"&&this.status!=="waiting"&&!this.held&&!this.air&&(roof2||!p.states.over)?.55:0;this.low=(this.low??peek)+(peek-(this.low??peek))*
Math.min(1,dt*6),Math.abs(peek-this.low)<.01&&(this.low=peek);let sink=Math.max(ease(this.sink),this.low),off2=sink*(roof2?p.H-feet.y:feet.y)*c*(this.low===sink&&sink?p.body.h/feet.
y:1),flip=this.flip,side=this.side,edge3=side&&(side>0?this.ground.x1:this.ground.x0),deep=this.air&&!this.held&&!this.pulled?w.behind(this.x,this.y):0,hide=this.gone||w.mode()==="\
hidden",thin=this.turning?this.turning.thin:1,lag=this.lag=this.behind(w.last),at4=this.x+lag;dt>0&&(this.going=Math.hypot(at4-(this.was?.[0]??at4),this.y-(this.was?.[1]??this.y))/
dt),this.was=[at4,this.y];let key=[this.close,crisp(at4),crisp(this.y),c,this.high,hide,flip,off2,deep,roof2,side,edge3,flat,lane,this.row,over5,thin].join();if(key!==this.drawn){this.
drawn=key,w.stirred=now();let s=this.canvas.style,h=this.hit.style,bw=p.body.w*c,seen2=over5?p.body.h*c*.5:off2,bh=Math.max(0,this.high-seen2),top=roof2?this.y:this.y-bh;this.root.
style.visibility=hide?"hidden":"",this.root.style.zIndex=this.row||"",s.width=p.W*c+"px",s.height=p.H*c+"px",s.transform=`translate(${crisp(at4-feet.x*c)}px,${crisp(this.y-feet.y*c+
(roof2?-off2:off2)+lane)}px)${flip?` translateX(${2*feet.x*c}px) scaleX(-1)`:""}${thin===1?"":` translateX(${feet.x*c}px) scaleX(${thin}) translateX(${-feet.x*c}px)`}${flat===1?"":
` translate(${feet.x*c}px,${feet.y*c}px) scale(${1+(1-flat)*.45},${flat}) translate(${-feet.x*c}px,${-feet.y*c}px)`}`,s.clipPath=roof2&&off2>=1?`inset(${feet.y*c+off2}px -40px -40p\
x)`:cutAt({left:at4-(flip?p.W-feet.x:feet.x)*c,wide:p.W*c,side,edge:edge3,flip,low:off2+deep<1?0:Math.max(0,(p.H-feet.y)*c+off2+deep)});let x0=side<0?Math.max(at4-bw/2,edge3):at4-bw/
2,x1=side>0?Math.min(at4+bw/2,edge3):at4+bw/2;h.width=Math.max(0,x1-x0)+"px",h.height=Math.max(14,bh)+"px",h.transform=`translate(${crisp(x0)}px,${crisp(top)}px)`,this.close&&this.
dots(seen2,lane)}this.bubble&&this.silent?this.hush():this.bubble&&this.placeBubble()}get rim(){let{dress}=this.player,p=this.pack,roof2=this.roof&&!!p.hang;if(this.rims?.dress!==dress||
this.rims.roof!==roof2){let far=new Array(p.W).fill(0),feet=roof2?p.hang.feet:p.feet;for(let id3 of roof2?[p.hang.states.idle[0]]:[p.states.idle[0],p.moves.walk.id])for(let f=0;f<Math.
min(p.total(id3),96);f+=3)p.draw(id3,f,dress).forEach((on2,i)=>{if(!on2)return;let x=i%p.W,y=(i-x)/p.W;far[x]=Math.max(far[x],roof2?y-feet.y+1:feet.y-y)});this.rims={dress,roof:roof2,
far,x:feet.x}}return this.rims}dots(off2,lane){let c=this.cell,{roof:roof2,far,x:mid}=this.rim,v=this.view,size2=2*Math.round(7+1.75*c),r=size2/2,box=size2+8,turned2=this.mirrored?
-1:1,spot2=side=>{let x2=side*this.half*.85,up=0;for(let dx=-r;dx<=r;dx++){let n=far[Math.floor(mid+turned2*(x2+dx)/c)]||0;up=Math.max(up,n*c+Math.sqrt(r*r-dx*dx))}return{side,x:this.
x+x2,up:up+2}},fits2=s2=>s2.x>v.x0+box/2&&s2.x<v.x1-box/2,both=[-1,1].map(spot2),s=both.find(q=>q.side===this.dotted);if(!s||!fits2(s)){let back3=this.pack.turn==="flip"?-this.dir:
both[0].up<both[1].up?-1:1;s=both.find(q=>q.side===back3),fits2(s)||(s=both.find(fits2)||s),this.dotted=s.side}let e=this.more.style,[lo,hi]=[v.x0+box/2,Math.max(v.x0,v.x1-box)+box/
2],x=clamp(s.x,lo,hi),y=roof2?this.y+s.up-off2:this.y-s.up+off2+lane,out=0;if(y<v.y0+box/2)for(y=v.y0+box/2;far.some((n,i)=>n&&Math.abs(turned2*(i-mid)*c-(x+s.side*out-this.x))<r+2);)
out+=c;e.setProperty("--dots",size2+"px"),e.transform=`translate(${crisp(clamp(x+s.side*out,lo,hi)-box/2)}px,${crisp(y-box/2)}px)`}leave(){if(this.world.still||this.world.mode()!==
"off"||this.gone||this.dead||document.hidden)return this.remove();this.hush(),this.status="idle",this.parting=!0,this.hit.style.pointerEvents="none",this.go(async()=>{await this.down();
let{nest}=this.world;nest.owner===this&&nest.key===this.on?await nest.takeApart(this):await nest.out(this),this.has("goodbye")&&Math.random()<.5?await this.act("goodbye"):await this.
exit(),this.remove()},"leave")}remove(){this.world.parting.delete(this),this.dead=!0,this.run++,this.moves=[],this.scene?.close(!0),this.hush(),this.root.remove()}};var LINE="#2b1b33",NEAR3=[-2,-1,0,1,2];function islands(px,W5){let near3=NEAR3.flatMap(y=>NEAR3.map(x=>y*W5+x)),seen2=new Set,out=[];return px.forEach((c,i)=>{if(!c||seen2.has(i))return;
let l=[],next=[i];for(seen2.add(i);next.length;){let j=next.pop();l.push(j);for(let d of near3)px[j+d]&&!seen2.has(j+d)&&(seen2.add(j+d),next.push(j+d))}out.push(l)}),out.sort((a,b)=>b.
length-a.length)}function change(pack,wear,colour3){let id3=pack.states.idle[0],draw3=w=>pack.draw(id3,0,{...pack.dress(w,colour3),shadow:!1,steady:!0,nobird:1,dir:pack.faces}),bare=draw3(
pack.wear[0].id);return draw3(wear).map((c,i)=>c&&c!==bare[i]?c:null)}function worn(pack,wear){let{W:W5,feet}=pack,px=change(pack,wear,pack.colours[0]?.id||""),l=islands(px,W5),small=l[0].
length<40,held2=pack.slots?.hand?.includes(wear),top=x=>Math.floor(Math.min(...x)/W5),main2=small?l[0]:l.filter(x=>x.length>30).sort((x,y)=>top(x)-top(y))[0],keep2=new Set(small||held2?
l.filter(x=>x===main2||x.length>(held2?1:Math.max(6,main2.length*.25))).flat():main2),x0=W5,x1=0,y0=pack.H,y1=0;for(let i of keep2){let x=i%W5,y=Math.floor(i/W5);x0=Math.min(x0,x),
x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)}if(held2){for(let y=y0+1;y<=y1;y++)if(!px.slice(y*W5+x0,y*W5+x1+1).some((_,i)=>keep2.has(y*W5+x0+i)))for(let i=(y-1)*W5+x0;i<=
(y-1)*W5+x1;i++)keep2.has(i)&&(px[i+W5]=px[i],keep2.add(i+W5))}let w=x1-x0+1,h=y1-y0+1;return{w,h,px:Array.from({length:w*h},(_,i)=>{let q=(y0+Math.floor(i/w))*W5+x0+i%w;return keep2.
has(q)?px[q]:null}),at:[(x0+x1+1)/2-feet.x-.5,feet.y-y1]}}var drawing4=(rows2,ink3)=>({w:rows2[0].length,h:rows2.length,px:rows2.flatMap(r=>[...r].map(c=>ink3[c]||null))}),light=c=>parseInt(
c.slice(1,3),16)+parseInt(c.slice(3,5),16)+parseInt(c.slice(5,7),16);function costume(pack,wear,ribbon){let n=new Map;for(let c2 of change(pack,wear,pack.colours[0]?.id||""))c2&&light(
c2)>150&&n.set(c2,(n.get(c2)||0)+1);let[a="#dfe3f2",b=a,c=b]=[...n].sort((p,q)=>q[1]-p[1]).map(x=>x[0]);return drawing4([".......RR.RR.......",".......R.R.R.......",".kkkkkkkRRRkkk\
kkkk.","kaaaaaaaRRRaaaaaaak","kaaaaaaaRRRaaaaaaak","kkkkkkkkRRRkkkkkkkk","kbbbbbbbRRRbbbbbbbk","kbbbbbbbRRRbbbbbbbk","kkkkkkkkRRRkkkkkkkk","kcccccccRRRccccccck",".kkkkkkkRRRkkkkkkk\
."],{k:LINE,a,b,c,R:ribbon})}var pot=swatch=>drawing4(["....hhhhh....","..hh.....hh..",".hkkkkkkkkkh.",".kccwwccccck.","kkkkkkkkkkkkk","kccmcccccmcsk","kccmcccccmssk","kcmmmcccmmss\
k","kcmmmcmcmmssk","kmmmmmmcmmssk","kmmmmmmmmmssk",".kkkkkkkkkkk."],{k:LINE,h:"#5b6480",c:swatch,w:"#ffffff",m:"#c9d3e6",s:"#8a93ab"});function apart(pack,thing){let pic2=fitted(thing.
id,pack.id);if(!pic2)return null;let{W:W5,H:H5,feet}=pack,px=change(pack,thing.id,pack.colours[0]?.id||""),dots3=pic2.px.flatMap((c,i)=>c?[[i%pic2.w,Math.floor(i/pic2.w),c]]:[]),best=[
-1,0,0];for(let y=0;y<=H5-pic2.h;y++)for(let x=0;x<=W5-pic2.w;x++){let n=0;for(let[a,b,c]of dots3)px[(y+b)*W5+x+a]===c&&n++;n>best[0]&&(best=[n,x,y])}let w=pic2.w+2,h=pic2.h+2,out=Array(
w*h).fill(null);for(let[x,y]of dots3)for(let d of[1,w,w+2,2*w+1])out[y*w+x+d]=LINE;for(let[x,y,c]of dots3)out[(y+1)*w+x+1]=c;return{w,h,px:out,at:[best[1]+pic2.w/2-feet.x-.5,feet.y-
best[2]-pic2.h]}}var known3=new Map,face9=back3=>drawing4([".kkkkkkkkkkkkk.","kwwwwwwwwwwwwwk","kwwwwkkkkkwwwwk","kwwwkyyyyykwwwk","kwwkyyyyyyykwwk","kwkyykyyykyykwk","kwkyykyyykyy\
kwk","kwkyyyyyyyyykwk","kwkyykyyykyykwk","kwwkyykkkyykwwk","kwwwkyyyyykwwwk","kwwwwkkkkkwwwwk","kRRRRRRRRRRRRRk",".kkkkkkkkkkkkk."],{k:LINE,w:"#fffdf7",y:"#ffc93f",R:back3});function findOf(pack,kind2,thing){
let key=`${pack.id} ${kind2} ${thing.id}`;return known3.has(key)||known3.set(key,kind2==="foods"?{...pack.thing(thing.id),how:kind2}:kind2==="emojis"?{...face9(RARITY[rarityOf(thing)].
colour),how:kind2}:kind2==="colours"?{...pot(thing.swatch),how:kind2}:pack.slots?.full?.includes(thing.id)?{...costume(pack,thing.id,RARITY[rarityOf(thing)].colour),how:"costume"}:
{...apart(pack,thing)||worn(pack,thing.id),how:"worn"}),known3.get(key)}var TAU3=Math.PI*2;function make(w,h,fn2){let px=Array(w*h).fill(null);return fn2((x,y,a,b,c)=>{x=Math.round(x),y=Math.round(y);for(let j=Math.max(0,y);j<Math.min(h,y+b);j++)for(let i=Math.
max(0,x);i<Math.min(w,x+a);i++)px[j*w+i]=c},(inside3,ink3,line4)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)inside3(x,y)&&(px[y*w+x]=line4&&(!inside3(x-1,y)||!inside3(x+1,y)||!inside3(
x,y-1)||!inside3(x,y+1))?line4:ink3(x,y))}),{w,h,px}}var SNAIL={w:66,h:60,x:27},{w:W3,h:H4,x:X}=SNAIL,B=H4-1,LINE2="#2a2140",SHELL=["#ffb09a","#f56a5a","#d8443f","#a82d38","#7a2032"],
SKIN2=["#ffe3b8","#fbc286","#dc9660","#ad6c48"],CHEEK="#ff8c86",U={a:"#7d99f2",b:"#4562c8",c:"#30459c",d:"#22306f",g:"#ffd34d",h:"#d99526",k:"#1d1c40",w:"#fff6dc",o:"#b9802e"},CAP=[
"....KKKKKKK.....","..KKaaabbbbKK...",".KaaabbbohhoobK.","KaabbbbbhohohbcK","KabbbbbbhhohhbcK",".KbbbbbbbbbbccK.","..KggggggggwK...","..KddddddddddKK.","..KKKKKKdavvvvsK","........\
.KKKKKK."],CAP_INK={K:U.k,a:U.a,b:U.b,c:U.c,d:U.d,g:U.g,h:U.w,w:U.w,o:U.o,v:"#2c2f55",s:"#8ea2dc"},R2=15.6,SPIN=1.95,MOUTH3=.62,edge2=a=>R2*SPIN**-(((MOUTH3-a)%TAU3+TAU3)%TAU3/TAU3),
snail=({s=0,q=0,f=0,load="",sway=0,sag=0,cap=0,peek=0,eyes="open",look:look2=0}={})=>make(W3,H4,(r,shape)=>{let out=1-q,long=Math.round(s*4),cy=B-13+Math.round(clamp((q-.35)/.65,0,
1)*4)+sag,mx=X+Math.cos(MOUTH3)*R2*.76,my=cy+Math.sin(MOUTH3)*R2*.7,at4=clamp(out*1.1,0,1),hx=lerp(mx-1,X+22+long,at4),hy=lerp(my+1,B-17-(s>.5?0:1),at4),hr=5.6,tail=lerp(X-4,X-19-long,
clamp(out*1.15,0,1)),toe=lerp(mx,X+20+long,at4),neck=Array.from({length:9},(_,i)=>{let t=i/8;return[lerp(mx-2,hx,t**.75),lerp(B-4,hy,t*t),lerp(5,hr,t)]}),head=q<.45;if(q<.98){let foot=(x,y)=>y>=
B-5+Math.max(0,(tail+9-x)*.55)&&x>=tail&&x<=toe-(y<B-3?1:0),end=tail+6+2*at4,hem=x=>{let back3=clamp((end+8-x)/8,0,1),front=clamp((x-toe+4)/5,0,1);return B-2-Math.round(3.4*(1-Math.
sqrt(1-back3*back3))+2*front*front)};shape((x,y)=>y<=B&&(foot(x,y)||head&&neck.some(([a,c,d])=>Math.hypot(x-a,y-c)<=d)),(x,y)=>{let far=Math.hypot(x-hx,y-hy);if(head&&far<=hr){let l=(x-
hx)*.5+(y-hy);return l<-3?SKIN2[0]:l<2.6?SKIN2[1]:SKIN2[2]}return y>=B-1?(x+Math.round(f*.6))%6<2?SKIN2[2]:SKIN2[3]:x>=end&&y<=hem(x)?head&&far<hr+1.5?x>hx-1?"#ffffff":"#d9e2ff":y===
hem(x)||x<end+8&&y>hem(x-1)?U.g:x>hx-1||x<X-8?U.a:x<hx-6?U.c:U.b:y===B-4?SKIN2[0]:y>B-3?SKIN2[2]:SKIN2[1]},LINE2)}if(head){let bx=Math.round(hx-1),by=Math.round(hy+hr);for(let d of[
3,6])by+d<B-4&&(r(bx-(d>3),by+d,2,2,U.g),r(bx+1-(d>3),by+d+1,1,1,U.h));let up=clamp(out*1.5-.45,0,1),l=Math.round((eyes==="wide"?14:12)*up),w=Math.round(Math.sin(f*.35)*.8*up);for(let[
side,high2]of[[-1,l],[1,l-1]]){let from=hx+side*4,ex=Math.round(hx+side*(5+3*up)+w),ey=Math.round(hy-hr-high2+1);for(let[wide3,ink3]of[[3,LINE2],[1,0]])for(let i=0;i<=high2+1;i++){
let x=Math.round(lerp(from,ex,i/(high2+1))),y=Math.round(hy-hr+1-i);r(x-(wide3>>1),y,wide3,1,ink3||SKIN2[i<2||side>0?1:0])}eye(ex,ey)}let fx2=Math.round(hx),fy=Math.round(hy);eyes===
"wide"?(r(fx2+1,fy+1,3,3,LINE2),r(fx2+2,fy+2,1,1,"#a8323c")):(r(fx2+1,fy+1,1,1,LINE2),r(fx2+2,fy+2,2,1,LINE2),r(fx2+4,fy+1,1,1,LINE2)),r(fx2-2,fy,2,2,CHEEK)}function eye(x,y){let big=eyes===
"wide"?4.3:3.3,lids=eyes==="shut"||eyes==="glad";if(shape((a,c)=>Math.hypot(a-x,c-y)<=big,(a,c)=>lids?SKIN2[a+c<x+y?0:1]:a+c>x+y+2?"#dfe3f2":"#ffffff",LINE2),eyes==="shut")r(x-2,y+
1,5,1,LINE2);else if(eyes==="glad")r(x-2,y+1,1,1,LINE2),r(x-1,y,3,1,LINE2),r(x+2,y+1,1,1,LINE2);else{let a=x+Math.round(look2);r(a,y-1,2,eyes==="wide"?2:3,"#241733"),eyes!=="wide"&&
r(a,y-1,1,1,"#ffffff")}}shape((x,y)=>y<=B&&Math.hypot(x-X,y-cy)<=edge2(Math.atan2(y-cy,x-X)),(x,y)=>{let dx=x-X,dy=y-cy,d=Math.hypot(dx,dy)||.01,a=Math.atan2(dy,dx),t=Math.log(edge2(
a)/d)/Math.log(SPIN),k=Math.floor(t),u=t-k;if(d<2)return SHELL[2];if(k<2&&d-edge2(a)/SPIN**(k+1)<1)return SHELL[4];if(k>=2)return SHELL[a>0?2:1];let l=(-dx*.55-dy*.85)/R2*1.15+(u>.18&&
u<.55?.34:u<.16?-.28:-.05);return SHELL[l>.88?0:l>.18?1:l>-.42?2:3]},LINE2);let ax=Math.round(mx),ay=Math.round(Math.min(my,B-6)),top=Math.round(cy-edge2(-Math.PI/2));if(saddle(r,top,
Math.round(cy-1.5),Math.round(cy-8),cy),!head)if(shape((x,y)=>y<=B&&Math.hypot(x-ax,y-ay)<=7.3,(x,y)=>Math.hypot(x-ax,y-ay)<=5.3?"#241531":SHELL[x+y<ax+ay-3?0:x+y<ax+ay+4?1:2],LINE2),
q<=.85){let x0=ax+2,y0=ay-1;shape((x,y)=>Math.hypot(x-x0,y-y0)<=4.6,(x,y)=>SKIN2[x+y<x0+y0-2?0:x+y>x0+y0+4?2:1],LINE2);for(let d of[-1,2])r(x0+d,y0-1,2,1,LINE2);r(x0-3,y0+1,2,1,CHEEK),
r(x0-3,y0+4,7,1,U.a),r(x0-2,y0+5,5,1,U.b),r(x0+1,y0+4,1,2,U.g),r(x0+1,y0+2,1,1,LINE2)}else{r(ax-3,ay+4,6,1,U.b),r(ax-2,ay+5,4,1,U.c),r(ax-1,ay+4,2,1,U.g);let y=ay-(peek>.6?1:0);for(let x of[
ax-4,ax+1])eyes==="shut"?r(x,y+1,3,1,SKIN2[1]):(r(x,y-1,3,4,"#ffffff"),r(x,y-1,1,1,"#241531"),r(x+2,y+2,1,1,"#241531"),r(x+1+(look2>0?1:0),y,1,2,"#241733"))}let[cx,cap0]=head?[Math.
round(hx),Math.round(hy-hr+1)]:[ax,ay-6-(peek>.6?1:0)+cap];CAP.forEach((line4,j)=>[...line4].forEach((c,i)=>c!=="."&&r(cx-7+i,cap0-7+j,1,1,CAP_INK[c]))),load==="bundle"?tied(r,shape,
X-1+Math.round(sway),top+2,{sway}):load==="cloth"&&folded(r,X-1+Math.round(sway),top+1)});function saddle(r,from,low,y,cy){for(let x=X-8;x<=X+6;x++){let top=from-1;for(;top<low&&Math.
hypot(x-X,top-cy)>edge2(Math.atan2(top-cy,x-X));)top++;for(let v=top;v<=low;v++)r(x,v,1,1,x===X-8||x===X+6||v===low||v===top?LINE2:v===low-1||x===X-7||x===X+5?U.g:x<X-3?U.a:x>X+2?U.
c:U.b)}r(X-5,y,9,5,U.d),r(X-4,y,7,4,U.w);for(let[a,b,n]of[[-4,0,1],[2,0,1],[-3,1,1],[1,1,1],[-2,2,3]])r(X+a,y+b,n,1,U.o)}var C={k:"#143a44",a:"#8fe9da",b:"#46bfb4",c:"#2b8f92",d:"#\
1f6a74",w:"#fff6dc"},dots2=(u,v)=>(u+21+Math.floor((v+8)/4)%2*3)%6===1&&(v+8)%4===1;function tied(r,shape,x,y,{sway=0,flat=0,ears:ears2=0,light:light2=""}={}){let h=6-flat/2,wide3=9.6+
flat*.7,mid=y-h,top=Math.round(y-2*h);shape((a,b)=>{let u=a-x-Math.round(sway*(y-b)/14),v=b-mid;return v<=h&&v>=-h&&Math.abs(u)<=(v<0?Math.sqrt(1-v*v/(h*h*1.11))*wide3:v<h-1?wide3+
.2:wide3-.8)},(a,b)=>{let u=a-x,v=Math.round(b-mid);return dots2(u,v)?C.w:v>h-2||u>wide3-3.6?C.c:u<-3&&v<0&&v>-h+1&&u>-8?C.a:C.b},C.k);let kx=x+Math.round(sway);for(let[a,n]of[[-4,
2],[-2,4],[2,4],[4,2]])r(kx+a,top+1,1,n,light2||C.d);r(kx-5,top,11,1,ROPE[1]),r(kx-5,top+1,11,1,light2||ROPE[2]);for(let s of[-1,1]){let q=(a,b,n,m,c)=>r(s<0?kx-a-n+1:kx+a,top+b+(sway*
s>0?1:0)+ears2*(a>4),n,m,c);q(2,-5,4,6,C.k),q(5,-7,5,7,C.k),q(3,-4,3,3,C.b),q(6,-6,3,5,s<0?C.a:C.b),q(6,-2,3,1,C.c),q(3,-2,2,1,C.d)}r(kx-2,top-4,5,5,C.k),r(kx-1,top-3,3,3,light2||C.
b),r(kx-1,top-3,2,1,light2?"#ffffff":C.a)}function folded(r,x,y){r(x-8,y-6,17,7,C.k),r(x-7,y-5,15,5,C.b),r(x-7,y-5,15,1,C.a),r(x-7,y-3,15,1,C.d),r(x-7,y-1,15,1,C.c);for(let a of[-5,
4])r(x+a,y-4,1,1,C.w);r(x-1,y-6,2,7,ROPE[1]),r(x-2,y-8,4,2,ROPE[1]),r(x-1,y-8,2,1,ROPE[0])}var ROPE=["#ffe08a","#f2b84a","#8a4a1c"],STRING_END=25,TAIL=[[5,11,4],[8,10,2],[10,9,1],[
11,7,1],[11,8,1],[12,5,1],[12,6,1],[12,4,1],[13,3,1],[13,2,2],[14,1,3],[16,0,8]],BUNDLE={w:73,h:40,x:36},bundle=({open:open2=-1,inside:inside3=!1,folds=0,string=0,...o}={})=>make(BUNDLE.
w,BUNDLE.h,(r,shape)=>{let{h:H5,x:X2}=BUNDLE,y0=H5-1;if(folds){if(folds>2)return folded(r,X2,y0);let wide3=folds>1?11:16,high2=folds>1?6:4;r(X2-wide3,y0-high2,2*wide3+1,high2+1,C.k),
r(X2-wide3+1,y0-high2+1,2*wide3-1,high2-1,C.b),r(X2-wide3+1,y0-high2+1,2*wide3-1,1,C.a),r(X2-wide3+1,y0-1,2*wide3-1,1,C.c),folds>1&&r(X2-wide3+1,y0-3,2*wide3-1,1,C.d);for(let a=-wide3+
3;a<wide3-1;a+=6)r(X2+a,y0-high2+2,1,1,C.w);return}if(open2<0){if(tied(r,shape,X2,y0,o),string){let at4=(a,b,n,c)=>r(string<0?X2-a-n+1:X2+a,y0-b,n,1,c);for(let[a,b,n]of TAIL)at4(a,
b,n,ROPE[2]),at4(a,b+1,n,ROPE[1]);PULL.px.forEach((c,i)=>c&&r(X2+string*STRING_END-3+i%PULL.w,y0-3+Math.floor(i/PULL.w),1,1,c))}return}let rim=Math.round(lerp(13,3,open2)),half=lerp(
9,24,open2),low=lerp(8.6,23,open2**1.6),deep=lerp(1.6,2.6,open2),bow=x=>deep*Math.min(.85,Math.sqrt(Math.max(0,1-((x-X2)/half)**2)));if(inside3){shape((x,y)=>Math.abs(x-X2)<=half&&
y>=y0-rim-bow(x)-.4&&y<=y0-rim+4&&y<=y0,(x,y)=>dots2(x-X2,y-y0)?C.b:C.d,C.k);return}shape((x,y)=>{let v=(y0-y)/rim;return y<=y0&&y>=y0-rim+bow(x)&&Math.abs(x-X2)<=lerp(low,half,clamp(
v,0,1)**1.5)},(x,y)=>dots2(x-X2,y-y0)?C.w:y>y0-2||x>X2+half*.6?C.c:x<X2-half*.45&&y<y0-2?C.a:C.b,C.k);let drop2=Math.min(rim,8);for(let s of[-1,1])shape((x,y)=>{let u=(x-X2)*s-half+
2,v=y-(y0-rim);return u>=-2&&v>=-1&&y<=y0&&u<=6&&v<=drop2&&u+Math.abs(v-drop2*.45)*(.9+open2)<=5.5},(x,y)=>y>y0-rim+drop2*.6?C.c:s<0?C.a:C.b,C.k);rim>4&&shape((x,y)=>{let v=y-(y0-rim+
deep-1);return v>=0&&v<=rim*.62&&Math.abs(x-X2)<=(rim*.62-v)*1.1+.4},(x,y)=>dots2(x-X2,y-y0)?C.w:x<X2?C.a:C.b,C.d)}),STRING=make(19,4,r=>{for(let[x,y,n]of[[0,2,8],[6,1,5],[9,0,4],[
11,1,3],[8,2,10]])r(x,y,n,2,ROPE[2]),r(x,y,n,1,ROPE[1])}),PULL=make(6,4,r=>{r(0,0,6,4,ROPE[2]),r(1,1,4,2,ROPE[1]),r(1,1,3,1,ROPE[0])});var STEP4=8,CRAWL=500,WAY=100,FAR3=150,FALL=2600,STAYS2=1500,HANGS=500,FIRST4=5e3,THROW2=62,ON_BACK=23,SEEN=8e3,ITEM="snail post",TIERS3=Object.keys(RARITY),SHOW=[{rays:0,sparks:6,
ms:620},{rays:0,sparks:10,ms:700},{rays:24,sparks:14,ms:850},{rays:32,sparks:20,ms:1150},{rays:38,sparks:34,ms:1600}],LIGHT=["#ffffff","#8fe8a8","#86c5ff","#d3a4ff","#ffd34d"],back2=t=>1+
2.7*(t-1)**3+1.7*(t-1)**2,beams=(reach3,turn2,colour3)=>{let n=2*reach3+1,px=Array(n*n).fill(null),arc=Math.PI/6;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let dx=x-reach3,dy=y-reach3,
d=Math.hypot(dx,dy)/reach3,a=((Math.atan2(dy,dx)+turn2)%arc+arc)%arc;d>1||a>arc*.5||(d>.72?(x+y)%2||d>.88&&x%2:d>.5&&(x+2*y)%5===0)||(px[y*n+x]=d<.36?"#fff6dc":colour3)}return{w:n,
h:n,px}},TURNS=[9,7,3,1,3,7].map(w=>({w,h:COIN.h,px:Array.from({length:w*COIN.h},(_,i)=>COIN.px[Math.floor(i/w)*COIN.w+Math.floor((i%w+.5)/w*COIN.w)])})),Lying=class{constructor(world,{
surface,x,look:look2={},pic:pic2,mid,press,carry:carry2,name:name2,z=1}){Object.assign(this,{world,surface,x,look:look2,pic:pic2,mid,lift:0,side:0,sink:0,flip:!1,seen:"",moves:[]}),
this.y=null,this.low=null,this.stood=0,this.el=el(press?"button":"div",press?"pxm-parcel pxm-press":"pxm-parcel",world.layer),this.c=el("canvas","pxm-art",this.el),this.el.style.zIndex=
z,this.c.style.transformOrigin="50% 50%",press&&(this.el.ariaLabel=name2,this.el.onclick=()=>{this.dragged||press()},carry2&&this.carried(carry2))}carried(carry2){let b=this.el,d=null;
b.classList.add("pxm-carry"),b.onpointerdown=e=>{e.button||(this.dragged=!1,d={x:e.clientX,y:e.clientY},b.setPointerCapture(e.pointerId))},b.onpointermove=e=>{if(!d)return;let x=e.
clientX-d.x,y=e.clientY-d.y;if(!d.go){if(Math.hypot(x,y)<=6||!this.ground||!carry2.can())return;Object.assign(d,{go:!0,ox:this.x,oy:this.y??this.ground.y}),this.dragged=!0,carry2.up()}
carry2.move(d.ox+x,d.oy+y)},b.onpointerup=b.onpointercancel=()=>{let q=d;d=null,q?.go&&(carry2.down(),setTimeout(()=>this.dragged=!1))}}get ground(){return this.world.surface(this.
surface)}over(ms,fn2){return new Promise(ok=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn:fn2,ok}),this.world.wake()})}step(t){let l=this.moves;this.moves=[];for(let m of l){
let k=Math.min(1,(t-m.t0)/m.ms);m.fn(k),k<1?this.moves.push(m):m.ok()}let s=this.ground,u=this.world.unit,key=JSON.stringify(this.look);key!==this.seen&&(this.seen=key,this.at=this.
pic(this.look),paint(this.c,this.at.w,this.at.h,this.at.px));let{w,h}=this.at,mid=this.flip?w-1-this.mid:this.mid,left2=this.x-(mid+.5)*u,low=ease(this.sink)*h*u,y=this.y??s?.y??(t-
this.stood<HANGS?this.low??void 0:void 0);s&&Object.assign(this,{low:s.y,stood:t}),this.el.style.visibility=y!==void 0&&this.sink<1?"":"hidden",y!==void 0&&(this.c.style.width=w*u+
"px",this.c.style.transform=this.flip?"scaleX(-1)":"",this.el.style.transform=`translate(${crisp(left2)}px,${crisp(y-(h-1)*u-this.lift+low)}px)`,this.c.style.clipPath=cutAt({left:left2,
flip:this.flip,wide:w*u,side:this.side,edge:this.side>0?s?.x1:s?.x0,low:low&&low+u}))}remove(){this.el.remove();for(let m of this.moves)m.ok();this.moves=[]}},SnailPost=class _SnailPost{constructor(world,box){
Object.assign(this,{world,box,snail:null,bundle:null,state:"",busy:!1,opens:null,blinks:0,round:1,had:0,waited:0,wish:0,held:!1,asked:!1,trial:null,way:-1,stays:0,folds:0,lay:0,opener:null,
off:null})}get on(){return!!this.box&&this.world.settings.snail}active(t){let w=this.world,since=(t-w.touched)/1e3,{state}=w.state;return since<this.box.runsOn||!["idle","waiting"].
includes(state)&&since<PARCELS.working}count(t){let past=Math.min(2,(t-(this.last||t))/1e3);if(this.last=t,!this.active(t))return;this.state==="here"&&(this.waited+=past),this.had+=
past;let whole3=Math.floor(this.had);whole3<5||(this.had-=whole3,this.box.gather(whole3))}get all(){return[...this.here,...this.off?.here||[]]}get here(){return[this.snail,this.inside,
this.bundle,this.string].filter(Boolean)}get moving(){return this.acts||!!this.off?.acts}get acts(){return this.busy||this.held||!!this.opens||this.here.some(q=>q.moves.length)}clear(){
this.off?.clear(),this.off=null,this.empty()}empty(){for(let q of this.here)q.remove();Object.assign(this,{snail:null,inside:null,bundle:null,string:null,state:"",busy:!1,opens:null,
held:!1,asked:!1}),this.trial?.q.tryOn(null),this.trial=null,this.waited=this.wish=this.folds=this.lay=0,this.opener=null,this.way=-1,this.round++}slide(key,to){for(let q of this.all)
q.surface===key&&(q.x=to(q.x,0));for(let p of[this,this.off])p?.route?.key===key&&(p.route.to=to(p.route.to,0))}step(t){for(let q of this.all)q.step(t)}async run(fn2){let r=this.round;
this.busy=!0,this._=p=>Promise.resolve(p).then(v=>this.round===r?v:NEVER),await this._(fn2()),this.busy=!1}stop(){let q=this.snail;this.round++,this.busy=!1,q.moves=[],q.sink=0,q.look=
{...q.look,s:0,sway:0,sag:0}}wait(ms){return this._(new Promise(ok=>setTimeout(ok,this.world.still?0:ms)))}think(t){let w=this.world;if(this.trial&&this.tried(t),!this.on||w.empty){
this.all.length&&this.clear();return}if(this.off&&!this.off.snail&&(this.off=null),this.count(t),this.opens&&(this.opens.pet.dead||this.opens.pet.run!==this.opens.run))return this.
hurry();if(this.acts||!w.family.length||t-w.born<FIRST4)return;let due2=this.box.due();if(!this.here.length){due2?.ready&&!this.off&&this.enter();return}if(!(this.snail||this.bundle).
ground){if(!this.snail&&this.state==="here")return this.fall();this.lost||=t,t-this.lost>3e3&&this.empty();return}if(this.lost=0,this.state==="way")this.crawl(due2);else if(this.state===
"cloth")this.tidy(t);else if(this.state==="here"){if(this.asked)return this.asked=!1,this.open(!0);if(this.wish&&(t>this.wish||w.family.some(p=>p.pack.hands&&w.free(p,!0))))return this.
open(!0);due2?.ready?!w.calm()&&!this.box.hush()&&this.waited>PARCELS.alone?this.open():this.snail&&t>this.stays?this.leave():this.snail&&this.rest(t):this.run(()=>this.home())}}enter(){
let w=this.world,l=w.standing(w.pets[0]).filter(s2=>!s2.hang&&!s2.high&&s2.x1-s2.x0>190*w.unit),s=l.find(q2=>q2.key===w.pets[0].key)||l[0];if(!s)return;let u=w.unit,out=w.exits(s,1),
from=out?s.x1+26*u:s.x1-30*u,middle2=Math.max(s.x0+this.needs(),lerp(s.x0,s.x1,.52));this.route={key:s.key,to:Math.min(s.x1-40*u,Math.max(middle2,s.x1-WAY*u)),out};let mine=()=>this.
off?.snail===q?this.off:this,q=new Lying(w,{surface:s.key,x:from,look:{load:"bundle",q:0,eyes:"open",cap:0},pic:snail,mid:SNAIL.x,press:()=>mine().take(),carry:{can:()=>mine().loose,
up:()=>mine().lift(),move:(x,y)=>mine().move(x,y),down:()=>mine().drop()},name:w.t("snailParcel"),z:3});this.snail=q,q.flip=!0,this.tucked=!1,this.state="way",this.edges(),!out&&(this.
snail.sink=1,this.run(()=>this._(this.snail.over(900,k=>this.snail.sink=1-k))))}needs(){let u=this.world.unit;return(THROW2+STRING_END)*u+Math.max(...this.world.pets.map(p=>this.far(
p)+p.half))+4*u}far(p){let id3=p.pack.hands&&p.pack.states.take?.[0];return id3?(lend2(p.pack,ITEM,PULL,!0),Math.abs(wayOf(p.pack,id3,0,ITEM,this.snail&&!this.bundle?this.snail.flip?
1:-1:-this.way)?.[0]||p.lays/p.cell)*p.cell):p.lays}edges(){let q=this.snail,s=q.ground,far=SNAIL.w*this.world.unit;q.side=!s||!this.route.out?0:q.x+far>s.x1?1:q.x-far<s.x0?-1:0}crawl(due2){
let w=this.world,q=this.snail;if(!due2?.ready)return this.run(()=>this.home());if(this.asked)return this.run(()=>this.unload());if(q.x-this.route.to>4*w.unit)return this.run(()=>this.
steps(Math.min(4,Math.ceil((q.x-this.route.to)/(STEP4*w.unit)))));this.run(()=>this.unload())}rest(t){let q=this.snail;if(t<this.blinks||this.world.still||(this.blinks=t+2600+Math.
random()*3400,this.tucked))return;let look2=Math.random()<.4?one([-1,1]):0;q.look={...q.look,eyes:"shut"},q.over(130,k=>k===1&&this.snail===q&&(q.look={...q.look,eyes:"open",look:look2}))}async steps(n,pace=1){
let q=this.snail,way=q.flip?-1:1;for(let i=0;i<n;i++){let from=q.x,u=this.world.unit;await this._(q.over(CRAWL/pace,k=>{let long=Math.round((1-Math.cos((k<.5?k*2:2-k*2)*Math.PI))*2);
q.x=from+way*u*(k<.5?long:STEP4-long),q.look={...q.look,s:long/4,f:Math.floor(now()/80)%60,sway:k>.2&&k<.45?-1:k>.7&&k<.95?1:0},this.edges()}))}q.look={...q.look,s:0,sway:0}}async wakes(){
this.tucked=!1,await this.pose({cap:0,peek:1,eyes:"open"},420),await this.pose({look:1},260);for(let[k,ms]of[[.65,130],[.35,130],[.2,110],[0,60]])await this.pose({q:k,look:0,peek:0},
ms)}async turn(){let q=this.snail;for(let[k,ms]of[[.2,90],[.35,90]])await this.pose({q:k},ms);q.flip=!q.flip,await this.pose({q:.2},90),q.look={...q.look,q:0}}take(){let w=this.world;
if(w.touched=now(),!this.held){if(this.state==="here")return this.open(!0);this.state!=="way"||this.asked||(this.asked=!0,!(this.bundle||!this.box.due()?.ready||this.snail.y!==null)&&
(this.stop(),this.run(()=>this.unload())))}}get loose(){return!this.opens&&(this.state==="here"?!this.busy:!this.bundle)}lift(){let w=this.world,q=this.snail,b=this.bundle,y=q.y??q.
ground.y;if(this.stop(),Object.assign(this,{held:!0,tucked:!0}),Object.assign(q,{y,side:0}),q.el.classList.add("pxm-held"),q.el.style.zIndex=5,w.sounds.effect("hop",{x:q.x,loud:.4,
pitch:1.2}),b){this.state="way",this.wish=0;let from=b.x;b.el.style.pointerEvents="none",b.look={flat:0,sway:0,ears:0,string:0},b.over(150,k=>{b.x=lerp(from,q.x,k),b.lift=(b.ground.
y-q.y+ON_BACK*w.unit)*k,k===1&&this.pack()})}this.run(async()=>{for(let[k,ms]of[[.35,50],[.65,60]])await this.pose({q:k,eyes:"wide",look:0},ms);await this.pose({q:1,eyes:"open",cap:4},
500),await this.pose({cap:0,peek:1},0)})}pack(){this.bundle&&(this.bundle.remove(),this.bundle=null,this.snail.look={...this.snail.look,load:"bundle"})}move(x,y){let q=this.snail;this.
held&&(q.look={...q.look,sway:Math.abs(x-q.x)>2?Math.sign(q.x-x)*(q.flip?-1:1):0},Object.assign(q,{x,y}),this.world.wake())}under(x,y){let w=this.world,l=w.standing(w.pets[0]).filter(
s=>!s.hang&&s.x1-s.x0>60*w.unit),off2=s=>Math.max(s.x0-x,x-s.x1,0);return l.filter(s=>!off2(s)&&s.y>=y-3).sort((a,b)=>a.y-b.y)[0]||l.sort((a,b)=>off2(a)-off2(b)||Math.abs(a.y-y)-Math.
abs(b.y-y))[0]}drop(){let w=this.world,q=this.snail,u=w.unit;if(!this.held)return;w.touched=now(),this.stop(),this.pack(),this.held=!1,q.el.classList.remove("pxm-held"),q.el.style.
zIndex=this.state==="home"?0:3;let s=this.under(q.x,q.y);if(!s)return this.clear();q.surface=s.key;let from={x:q.x,y:q.y},x=clamp(q.x,s.x0+24*u,Math.max(s.x0+24*u,s.x1-24*u)),high2=Math.
max(0,s.y-q.y);this.route={key:s.key,to:x,out:w.exits(s,1)},this.run(async()=>{await this._(q.over(Math.max(80,Math.sqrt(2*high2/FALL)*1e3),k=>{q.x=lerp(from.x,x,Math.min(1,k*1.5)),
q.y=lerp(from.y,q.ground?.y??s.y,high2?k*k:k)})),q.y=null,w.sounds.effect(high2>60?"bundle":"step",{x:q.x,loud:.5}),high2>60&&this.dust(q.x,7);for(let[sag,ms]of[[3,60],[2,60],[-1,70],
[0,60]])await this.pose({sag,cap:0,peek:0,q:1},ms);await this.wakes(),this.state==="home"&&await this.home()})}pose(o,ms){return this.snail.look={...this.snail.look,...o},this.wait(
ms)}async unload(){let w=this.world,q=this.snail,u=w.unit,look2={flat:0,sway:0,ears:0,string:0},room2=way2=>way2<0?q.x-q.ground.x0:q.ground.x1-q.x;w.sounds.effect("snailbell",{x:q.
x,loud:.6}),this.tucked&&await this.wakes(),await this.pose({eyes:"glad"},this.asked?160:520),room2(q.flip?-1:1)<this.needs()&&room2(q.flip?1:-1)>room2(q.flip?-1:1)&&await this.turn();
let way=this.way=q.flip?-1:1,x=clamp(q.x+way*THROW2*u,q.ground.x0+16*u,q.ground.x1-16*u);await this.room(x,way),await this.pose({eyes:"open",sag:1,sway:-1},110),await this.pose({sag:2,
sway:-2,eyes:"shut"},230),this.put(q.x-way*u,look2);let b=this.bundle;b.lift=ON_BACK*u,q.look={...q.look,load:"",sag:-1,sway:0,eyes:"open",look:1},w.sounds.effect("whoosh",{x:q.x,loud:.4,
pitch:1.5});let from=b.x;await this._(b.over(500,k=>{b.x=lerp(from,x,k),b.lift=u*(lerp(ON_BACK,0,k*k)+42*hill(k)*(1-k*.3)),b.look={...look2,sway:(k<.6?-2:1)*-way,flat:k>.15&&k<.85?
-2:0,ears:k>.55?-2:1},k>.25&&q.look.sag&&(q.look={...q.look,sag:0})})),w.sounds.effect("bundle",{x,loud:.8}),this.dust(x,9);for(let[flat,ears2,ms]of[[5,0,60],[4,3,60],[1,4,50],[-2,
1,70],[-1,-2,60],[1,-1,60],[0,0,60]])b.look={...look2,flat,ears:ears2,string:flat<5?way:0},await this.wait(ms);b.look={...look2,string:way},this.state="here",this.asked||await this.
pose({eyes:"glad"},700),this.stays=now()+STAYS2,q.look={...q.look,eyes:"open",look:1};let p=w.family.filter(r=>w.free(r)&&r.key===q.surface).sort((a,c)=>Math.abs(a.x-x)-Math.abs(c.
x-x))[0];p&&!p.busy&&!this.asked&&p.say(w.t("snailHere"),null,2600)}leave(){let off2=new _SnailPost(this.world,null),{snail:snail2,route,tucked}=this;Object.assign(off2,{snail:snail2,
route:{...route},tucked}),this.snail=null,this.off=off2,off2.run(()=>off2.home())}fall(){let w=this.world,b=this.bundle,u=w.unit,y=b.low??0,s=this.under(b.x,y);if(!s)return;let from=b.
x,x=clamp(b.x,s.x0+16*u,Math.max(s.x0+16*u,s.x1-16*u)),high2=Math.max(0,s.y-y);b.surface=s.key,b.y=y,this.run(async()=>{await this._(b.over(Math.max(80,Math.sqrt(2*high2/FALL)*1e3),
k=>{b.x=lerp(from,x,Math.min(1,k*1.5)),b.y=lerp(y,b.ground?.y??s.y,high2?k*k:k)})),b.y=null,w.sounds.effect("bundle",{x,loud:.6}),this.dust(x,7);let{look:look2}=b;for(let[flat,ms]of[
[4,60],[1,50],[-2,70],[0,0]])b.look={...look2,flat},await this.wait(ms)})}async room(x,way){let w=this.world,l=w.family.filter(p=>p.key===this.snail.surface&&w.free(p,!0)&&Math.abs(
p.x-x)<p.half+34*w.unit);if(!l.length||w.still)return;let gone=l.map((p,i)=>new Promise(ok=>p.go(async()=>{let[a,b]=p.range();await p.walk(clamp(x+way*(p.half+(42+24*i)*w.unit),a,b)),
p.dir=-way,ok(),p.loop(p.pick("quiet")),await p.wait(2600)},"moment")));await Promise.race([this._(Promise.all(gone)),this.wait(2500)])}put(x,look2){let w=this.world,o={surface:this.
snail.surface,x,look:look2,pic:bundle,mid:BUNDLE.x};this.bundle=new Lying(w,{...o,press:()=>{w.touched=now(),this.open(!0)},name:w.t("snailParcel"),z:3})}dust(x,n=8){let s=(this.bundle||
this.snail).ground,w=this.world,u=w.unit;if(!(!s||w.still))for(let i=0;i<n;i++){let e=el("div","pxm-extra",w.layer),d=i%2?1:-1,far=(12+Math.random()*12)*u,at4=(a,y)=>`translate(${crisp(
x+d*a)}px,${crisp(s.y-y)}px)`;e.style.cssText=`width:${2*u}px;height:${2*u}px;background:${i%3?"#e9edf5":"#b9c2d4"}`,e.animate([{transform:at4(8*u,2*u),opacity:1},{transform:at4(far*
.8,(4+Math.random()*4)*u),opacity:1},{transform:at4(far,3*u),opacity:0}],{duration:380+Math.random()*200,easing:"ease-out"}).onfinish=()=>e.remove()}}open(asked=!1){let w=this.world,
b=this.bundle;if(this.state!=="here"||this.busy&&!this.opens)return;if(this.opens)return this.hurry();let near3=(p2,q)=>Math.abs(p2.x-b.x)-Math.abs(q.x-b.x),{x0=b.x,x1=b.x}=b.ground||
{},room2=(this.way<0?b.x-x0:x1-b.x)-STRING_END*w.unit,able=w.family.filter(p2=>p2.pack.hands&&p2.pack.states.take&&!p2.gone&&room2>this.far(p2)+p2.half-4&&w.reach(p2).some(s=>s.key===
b.surface)),l=able.filter(p2=>w.free(p2,!0)).sort(near3);if(!l.length&&able.length&&!w.still&&!this.wish){if(!asked)return;this.wish=now()+5e3,b.over(420,k=>b.look={...b.look,sway:k<
1?Math.round(2*Math.sin(k*4*Math.PI)):0});return}this.wish=0;let p=null,loot=this.box.open(pack=>(p=l.find(q=>q.pack===pack)||l.find(q=>q.key===b.surface)||l[0],p||w.family.find(q=>q.
pack===pack)||w.family[0]));if(this.opener=p,this.opens={loot,pet:loot.pet,run:0,given:!1},!p||w.still)return this.hurry();p.go(async()=>{if(!await this.meet(p))return this.hurry();
let s=p.scene=new Scene(p);await s._(this.unpack(s,loot));let rank=loot.find?TIERS3.indexOf(rarityOf(loot.find.thing)):-1;s.close(),p.scene===s&&(p.scene=null),this.opens=null,this.
run(()=>this.home()),await p.act(rank>0?"party":"happy")},"secret"),p.asked=asked,this.opens.run=p.run}async meet(p){let b=this.bundle,{way}=this,x=b.x+way*STRING_END*this.world.unit;
return p.approach({surface:b.surface,x,live:!0},this.far(p),way)}async unpack(s,loot){let w=this.world,p=s.pet,b=this.bundle,q=this.snail,{u}=s,{find:find2}=loot,rank=find2?TIERS3.
indexOf(rarityOf(find2.thing)):-1,glow=rank>1?LIGHT[rank]:"",way=Math.sign(p.x-b.x),base=s.ground.y+u,take2=p.pack.states.take[0],tie=o=>b.look={flat:0,sway:0,ears:0,string:0,...o},
eyes=o=>q&&(q.look={...q.look,load:"",...o});eyes({eyes:"open",look:1}),p.hush(),p.dir=-way;let held2=!0,grip2=()=>{let{id:id3,f}=p.player,n=p.pack.total(id3),at5=wayOf(p.pack,id3,
id3===take2?clamp(f,0,n-1):f%n,ITEM,p.dir);return at5&&[p.x+(p.mirrored?-1:1)*at5[0]*p.cell,p.y-(at5[1]+1)*p.cell]};s.line("#f2b84a",u,()=>{if(!held2)return null;let g=grip2(),up2=g&&
base-g[1]>5*u;return up2&&b.look.string&&tie({...b.look,string:0}),up2?[b.x+(b.look.sway+way*4)*u,base-(13-b.look.flat)*u,...g]:[0,-90,1,-90]},null,"#8a4a1c"),await s.play(take2,{item:ITEM,
skip:!0,rate:1.6}),s.set(p.pack.moves.carry.id,{item:ITEM,had:!0,steady:!0,rate:.7});let from=p.x,pull=async(ms,far,trembles)=>{w.sounds.effect("strain",{x:b.x,loud:.5,pitch:1+far/
30,asked:p.asked}),await s.carry(ms,k=>{let e=ease(Math.min(1,k*1.5));p.x=from+way*far*u*e;let shiver=trembles&&k>.45?Math.floor(k*ms/45)%2?1:-1:0;tie({sway:way*Math.round(3*e)+shiver,
flat:-Math.round(3*e),light:glow&&k>.3?glow:""})})},slip=async()=>{w.sounds.effect("boing",{x:b.x,loud:.4,pitch:1.4});let at5=p.x;s.carry(200,k=>p.x=lerp(at5,from,ease(k)));for(let[
sway,flat,ms]of[[-3,2,60],[2,-1,60],[-2,1,60],[1,0,60],[0,0,60]])tie({sway:sway*way,flat,light:glow}),await s.wait(ms)},watch2=rank>1?this.audience(p,b.x):[];if(rank>1){eyes({eyes:"\
wide"});let off2=this.shine(s,b.x,base-12*u,glow,rank);if(await pull(420,4),await slip(),rank>3){w.sounds.effect("drumroll",{x:b.x,loud:.7,asked:p.asked});for(let high2 of[4,7])await s.
carry(210,k=>{b.lift=high2*u*hill(k),tie({flat:k>.1&&k<.9?-2:0,ears:k>.5?-2:2,light:glow})}),w.sounds.effect("bundle",{x:b.x,loud:.5}),tie({flat:4,ears:2,light:glow}),await s.wait(
80);await pull(620,7,!0),await s.wait(170)}else await pull(rank>2?520:380,6,rank>2);off2()}else await pull(360,5);held2=!1,w.sounds.effect("unknot",{x:b.x,loud:.8,asked:p.asked});let tip2=grip2()||
[p.x,p.y-12*u];this.string=new Lying(w,{surface:b.surface,x:tip2[0],pic:()=>STRING,mid:STRING.w>>1,z:1});let{string}=this,up=base-tip2[1];string.over(420,k=>{string.x=lerp(tip2[0],
b.x+way*34*u,k),string.lift=lerp(up,0,k*k)+10*u*hill(k)}),s.set(p.has("happy")?"happy":p.idle());let at4=p.x;s.carry(300,k=>p.x=lerp(at4,from,k)+way*4*u*hill(k)),tie({flat:5,ears:4,
light:glow}),s.burst(b.x,base-16*u,["#8fe9da","#46bfb4","#fff6dc"],6+3*Math.max(0,rank),(22+6*Math.max(0,rank))*u,2*u),await s.wait(70),this.inside=new Lying(w,{surface:b.surface,x:b.
x,look:{open:0,inside:!0},pic:bundle,mid:BUNDLE.x,z:3}),b.el.before(this.inside.el);let wide3=open2=>{this.inside.look={open:open2,inside:!0},b.look={open:open2}};for(let[open2,ms]of[
[0,60],[.22,50],[.5,50],[.62,70],[.5,60],[.55,90]])wide3(open2),await s.wait(ms);let lip=open2=>base-lerp(13,3,open2)*u+u,pops=async(pic2,pitch)=>{let h=pic2.h*u,c=s.prop(pic2,b.x,
lip(.55));return this.inside.el.after(c.el),c.el.style.zIndex=3,c.at(b.x,lip(.55),h),wide3(.62),w.sounds.effect("hop",{x:b.x,loud:.45,pitch,asked:p.asked}),await s.carry(130,k=>c.at(
b.x,lip(.55),h*(1-ease(k)))),wide3(.5),c.el.style.zIndex=5,c},flying=[];for(let i=0;i<loot.snacks.length;i++){let c=await pops(p.pack.thing(loot.snacks[i].id),1.1+i*.16);flying.push(
this.keep(s,c,p,lip(.55))),await s.wait(110)}for(let i=0;i<loot.coins;i++){let c=await pops(COIN,1.5+i*.12);flying.push(this.toss(s,c,i,way,lip(.55),base)),await s.wait(120)}if(find2&&
s.set(p.pick("quiet")),find2)await this.reveal(s,find2,rank,{base,wide:wide3,lip,watch:watch2,eyes});else{w.sounds.effect("unfold",{x:b.x,loud:.5});for(let[open2,ms]of[[.75,60],[1,
70],[.88,60],[1,60]])wide3(open2),await s.wait(ms);eyes({eyes:"glad"})}await s.all(flying),loot.coins&&await s.wait(250)}keep(s,c,p,y,x=this.bundle.x,flip=!1){let{u}=s;return s.carry(
480,k=>{let e=ease(k),high2=p.y-p.pack.body.h*p.cell*.3;c.at(lerp(x,p.x,e),lerp(y,high2,e)-26*u*hill(k)),flip&&(c.el.style.transform+=" scaleX(-1)"),k>.62&&(c.el.style.zIndex=0)}).
then(()=>c.away(0))}async toss(s,c,i,way,y,base){let w=this.world,{u}=s,x=this.bundle.x,to=x-way*(26+i*9)*u,n=-1;await s.carry(560,k=>{let f=Math.floor(k*14)%TURNS.length;if(f!==n){
let pic2=TURNS[n=f];paint(c.el,COIN.w,COIN.h,Array.from({length:COIN.w*COIN.h},(_,j)=>{let a=j%COIN.w-(COIN.w-pic2.w>>1);return a>=0&&a<pic2.w?pic2.px[Math.floor(j/COIN.w)*pic2.w+a]:
null}))}c.at(lerp(x,to,k),lerp(y,base,k*k)-40*u*hill(k))}),c.away(0);let t=w.things.coin(s.pet,to,{on:this.bundle.surface,alt:1});w.things.kick(t,0,150),setTimeout(()=>w.things.pick(
t,s.pet.asked),520+i*130)}audience(p,x){let l=this.world.pets.filter(q=>q!==p&&this.world.free(q)&&!q.roof&&!q.asleep);for(let q of l)q.go(async()=>{q.dir=Math.sign(x-q.x)||q.dir,q.
loop(q.pick("quiet")),await q.wait(9e3)},"moment");return l}shine(s,x,y,colour3,rank){let on2=!0,n=0;return(async()=>{for(;on2;)this.spark(s,x,y,one([colour3,"#fff6dc","#ffffff"]),
14),await s.wait(Math.max(45,150-12*++n-10*rank))})(),()=>on2=!1}spark(s,x,y,color,far){let{u}=s,a=Math.random()*Math.PI,v=far*(.6+Math.random()*.8)*u;s.bit(x,y,{color,size:one([u,
2*u]),to:[[Math.cos(a)*v,-Math.sin(a)*v-4*u],[Math.cos(a)*v*1.3,-Math.sin(a)*v-2*u,0]],ms:420+Math.random()*380,easing:"ease-out"})}async reveal(s,find2,rank,{base,wide:wide3,lip,watch:watch2,
eyes}){let w=this.world,p=s.pet,{u}=s,{x}=this.bundle,colour3=LIGHT[rank],pic2=findOf(find2.pack,find2.kind,find2.thing),h=pic2.h*u,show2=SHOW[rank],up=Math.round(Math.max(12,pic2.
h*.55)),c=s.prop(pic2,x,lip(.55));this.inside.el.after(c.el),c.el.style.zIndex=3,c.at(x,lip(.55),h),await s.wait(rank>2?200:90),show2.rays&&this.rays(s,x,up,show2.rays,colour3,show2.
ms+500),w.sounds.effect(`find${rank+1}`,{x,loud:.65+rank*.05,asked:p.asked});let flat=!1;await s.carry(rank>2?520:400,k=>{let e=back2(k),open2=lerp(.55,1,clamp(k*1.4-.2,0,1));wide3(
open2),c.at(x,lip(open2)-(5+rank)*u*hill(k),h*Math.max(0,1-Math.min(1,e*1.05))),k>.55&&!flat&&(flat=!0,w.sounds.effect("unfold",{x,loud:.45}),c.el.style.zIndex=5)}),wide3(1),c.at(x,
lip(1));for(let i=0;i<show2.sparks;i++)s.wait(i*(show2.ms/show2.sparks)*.7).then(()=>this.spark(s,x+(Math.random()-.5)*pic2.w*u,base-Math.random()*h,one([colour3,"#fff6dc","#ffffff"]),
12+4*rank));if(rank>2){w.sounds.effect("pop",{x,asked:p.asked});for(let i=0;i<(rank>3?46:24);i++){let from=base-h*.6,far=(Math.random()-.5)*(rank>3?190:130)*u,high2=(30+Math.random()*
(rank>3?70:40))*u,low=base-from-1.25*u;s.bit(x,from,{color:one([colour3,"#ffd34d","#ff5f6d","#5fd38a","#6ea0ff","#ffffff"]),size:2.5*u,to:[[far*.45,-high2*.85],[far*.65,-high2],[far*
.82,-high2*.7],[far,low],[far,low,0]],ms:1100+Math.random()*700})}}s.bit(x,base-Math.max(h+15*u,(up+show2.rays*.9)*u),{text:w.line(find2.thing.name),color:rank>3?"#ffffff":colour3,
size:Math.max(15,9*u),to:[[0,-9*u],[0,-11*u],[0,-12*u,0]],ms:show2.ms+900,easing:"ease-out"}),eyes({eyes:rank>2?"wide":"glad"});for(let q of watch2)q.go(()=>q.act(rank>2?"party":"h\
appy"),"moment");await s.wait(show2.ms),await this.give(s,c,pic2,find2,lip(1)),eyes({eyes:"glad"})}rays(s,x,up,reach3,colour3,ms){if(s.still)return;let n=2*reach3+1,h=reach3+up,blank=()=>Array(
n*h).fill(null),c=s.prop({w:n,h,px:blank()},x,s.ground.y+s.u);c.el.style.zIndex=0;let last="";s.carry(ms,k=>{let r=Math.round(reach3*Math.min(1,back2(Math.min(1,k*5)),(1-k)*6)),turn2=Math.
floor(k*ms/90),key=`${r} ${turn2}`;if(key===last||r<4)return;last=key;let p=beams(r,turn2*.05,colour3),px=blank(),off2=reach3-r;p.px.forEach((ink3,i)=>{let y=off2+Math.floor(i/p.w);
ink3&&y<h&&(px[y*n+off2+i%p.w]=ink3)}),paint(c.el,n,h,px)}).then(()=>c.away(0))}place(q,pic2){let[x,y]=pic2.at||[0,q.pack.body.h*(pic2.how==="colours"?1.15:.8)];return[q.x+(q.mirrored?
-1:1)*x*q.cell,q.y-(y-1)*q.cell]}async give(s,c,pic2,find2,y){let w=this.world,{u}=s,{x}=this.bundle,q=w.family.find(p=>p.pack===find2.pack)||s.pet,look2=!q.gone&&!q.roof&&this.box.
look(find2),on2=()=>{this.opens.given=!0,this.tries(q,find2,look2)};if(!look2)return this.opens.given=!0,this.keep(s,c,q,y);let to=()=>this.place(q,pic2),flip=q.mirrored;w.sounds.effect(
"hop",{x,loud:.45,pitch:.9,asked:s.pet.asked}),await s.carry(pic2.how==="worn"?480:560,k=>{let[a2,b2]=to();c.at(lerp(x,a2,ease(k)),lerp(y,b2,ease(k))-30*u*hill(k)),flip&&k>.5&&(c.el.
style.transform+=" scaleX(-1)")});let[a,b]=to();if(pic2.how==="colours"){let ink3=find2.thing.swatch;await s.carry(220,k=>c.at(a,b,0,Math.PI*.8*ease(k))),w.sounds.effect("splash",{
x:a,loud:.6});for(let i=0;i<22;i++){let d=(Math.random()-.5)*q.half*1.6;s.bit(a+d*.4,b,{color:ink3,size:one([2,3])*u,delay:i*14,to:[[d,q.pack.body.h*q.cell*.6],[d*1.1,b===void 0?0:
q.y-b,1],[d*1.1,q.y-b,0]],ms:480,easing:"ease-in"})}await s.wait(230),on2(),s.carry(260,k=>c.at(a,b,0,Math.PI*.8*(1-ease(k)))).then(()=>(c.el.style.zIndex=0,s.carry(300,k=>c.at(a,lerp(
b,q.y-q.pack.body.h*q.cell*.3,k*k))).then(()=>c.away(0))));return}w.sounds.effect("dressed",{x:a,loud:.6}),pic2.how==="costume"&&s.burst(a,q.y-q.pack.body.h*q.cell*.5,["#ffffff","#\
e9edf5",LIGHT[TIERS3.indexOf(rarityOf(find2.thing))]],26,34*u,3*u),on2(),c.away(0),q.wobble(.1)}hurry(){let{loot,pet,run:run2,given:given2}=this.opens,w=this.world,{find:find2}=loot;
if(this.opens=null,find2&&!given2){let q=w.family.find(p=>p.pack===find2.pack),look2=q&&!q.gone&&this.box.look(find2);look2&&this.tries(q,find2,look2)}pet?.run===run2&&run2&&!pet.dead&&
pet.go(()=>pet.act(find2?"party":"happy"),"moment");let l=[find2&&find2.thing.name,loot.coins&&w.t("coins",{n:loot.coins}),...loot.snacks.map(f=>f.name)].filter(Boolean);if(pet&&!pet.
dead&&w.news(pet,w.t("snailBrought",{what:l.map(x=>w.line(x)).join(", ")}),"looks"),!!this.bundle){if(this.bundle.look={open:1},w.sounds.effect("unfold",{x:this.bundle.x,loud:.5}),
this.inside?this.inside.look={open:1,inside:!0}:(this.inside=new Lying(w,{surface:this.bundle.surface,x:this.bundle.x,look:{open:1,inside:!0},pic:bundle,mid:BUNDLE.x,z:3}),this.bundle.
el.before(this.inside.el)),!this.string){let{surface,x}=this.bundle;this.string=new Lying(w,{surface,x:x+this.way*34*w.unit,pic:()=>STRING,mid:STRING.w>>1})}this.run(()=>this.home())}}tries(q,find2,look2){
q.tryOn(look2),this.trial={q,find:find2,until:now()+SEEN}}tried(t){let{q,find:find2,until:until3}=this.trial,w=this.world;if(q.dead||!q.tries)return this.trial=null;if(!(t<until3||
!w.free(q,!0)&&t<until3+4*SEEN)){if(this.trial=null,!w.free(q,!0)||w.still)return q.tryOn(null),this.kept(q,find2);q.go(async()=>{let s=q.scene=new Scene(q);await s._(this.change(s,
q,find2)),s.close(),q.scene===s&&(q.scene=null),this.kept(q,find2),await q.act("happy")},"moment")}}kept(q,find2){let w=this.world;w.news(q,w.t("snailKept",{what:w.line(find2.thing.
name)}),"looks","",()=>this.box.wear(find2))}async change(s,q,find2){let w=this.world,{u}=s,pic2=findOf(find2.pack,find2.kind,find2.thing),[x,y]=this.place(q,pic2),mid=q.y-q.pack.body.
h*q.cell*.5;if(pic2.how==="colours"){q.wobble(.2),w.sounds.effect("splash",{x,loud:.5,pitch:1.2});for(let i=0;i<26;i++){let d=i%2?1:-1,far=q.half+(6+Math.random()*22)*u;s.bit(q.x+d*
q.half*.7,mid-Math.random()*q.half*.6,{color:find2.thing.swatch,size:one([2,3])*u,delay:i*9,to:[[d*far*.5,-10*u],[d*far*.8,q.y-mid],[d*far*.8,q.y-mid,0]],ms:460,easing:"ease-in"})}
return q.tryOn(null),s.wait(540)}let c=s.prop(pic2,x,y);c.at(x,y),pic2.how==="costume"&&s.burst(q.x,mid,["#ffffff","#e9edf5","#cfd6e6"],22,30*u,3*u),w.sounds.effect("dressed",{x,loud:.45,
pitch:.85}),q.tryOn(null),await this.keep(s,c,q,y,x,pic2.how==="worn"&&q.mirrored)}async home(){let w=this.world,q=this.snail,b=this.bundle,u=w.unit;if(this.asked=!1,!q){this.state=
"cloth";return}if(this.state="home",q.el.style.zIndex=0,q.el.ariaLabel=w.t("snail"),this.tucked&&await this.wakes(),b){let way=q.flip?-1:1;b.lift=0,b.el.style.pointerEvents="none",
await this.wait(350),q.look={...q.look,eyes:"open",look:1},await this.steps(1,1.8),await this.wrap(),q.look={...q.look,sag:1};let from=b.x;w.sounds.effect("hop",{x:b.x,loud:.4}),await this.
_(b.over(500,k=>{b.x=lerp(from,q.x-way*u,k),b.lift=u*((ON_BACK+1)*k+40*hill(k))})),b.remove(),this.bundle=null,q.look={...q.look,load:"cloth",sag:2,eyes:"shut"},await this.wait(110),
await this.pose({sag:0,eyes:"glad"},650)}else q.look={...q.look,load:""};q.look={...q.look,eyes:"open",look:0};let s=q.ground;if(!s)return this.empty();let side=w.exits(s,1)||!w.exits(
s,-1)?1:-1;side>0===q.flip&&await this.turn(),this.route.out=w.exits(s,side);let gone=()=>side>0?q.x>(q.ground?.x1??-1)+34*u*(this.route.out?1:-1):q.x<(q.ground?.x0??1e9)-34*u*(this.
route.out?1:-1);for((side>0?s.x1-q.x:q.x-s.x0)>FAR3*u&&await this.slideOff(side);!gone();)await this.steps(1,1.3);this.route.out||await this._(q.over(700,k=>q.sink=k)),this.empty()}async wrap(){
let w=this.world,b=this.bundle,u=w.unit;this.inside?.remove(),this.inside=null;for(let folds of[1,2])w.sounds.effect("page",{x:b.x,loud:.35,pitch:.9+folds*.15}),b.look={folds},await this.
wait(150);let{string}=this;if(string){let from=string.x;await this._(string.over(240,k=>(string.x=lerp(from,b.x,k),string.lift=14*u*hill(k)+5*u*k))),string.remove(),this.string=null}
b.look={folds:3},await this.wait(140)}tidy(t){let w=this.world,b=this.bundle,l=w.family.filter(p2=>w.free(p2)&&(!p2.busy||p2.busy==="act")&&w.reach(p2).some(s=>s.key===b.surface)),
near3=l.sort((a,c)=>(a.key!==b.surface)-(c.key!==b.surface)||Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(b.el.style.pointerEvents="none",w.still)return this.empty();if(this.lay||=t,
this.opener&&!l.includes(this.opener)&&!this.opener.dead&&t-this.lay<6e3)return;let p=l.includes(this.opener)?this.opener:near3;!p||this.folds>t||(this.folds=t+12e3,p.go(async()=>{
!await p.approach({surface:b.surface,x:b.x,live:!0},p.half+28*w.unit,Math.sign(p.x-b.x))||this.bundle!==b||(p.loop(p.pick("quiet")),this.run(()=>this.fold(p)),await p.wait(1300),this.
folds=0)},"moment"))}async fold(p){let w=this.world,b=this.bundle,u=w.unit;await this.wrap();let{x,y}={x:b.x,y:b.ground?.y??p.y};w.sounds.effect("hop",{x,loud:.4}),await this._(b.over(
480,k=>{let e=ease(k);b.x=lerp(x,p.x,e),b.lift=lerp(0,y-p.y+p.pack.body.h*p.cell*.3,e)+26*u*hill(k),k>.62&&(b.el.style.zIndex=0)})),this.empty()}async slideOff(side){let q=this.snail,
u=this.world.unit,{x}=q,end=()=>(side>0?q.ground?.x1??x:q.ground?.x0??x)+side*36*u*(this.route.out?1:-1);for(let[k,ms]of[[.35,70],[.65,80],[1,160]])await this.pose({q:k},ms);this.world.
sounds.effect("whoosh",{x,loud:.4,pitch:.8}),await this._(q.over(clamp(Math.abs(end()-x)/u*5,900,2600),k=>{q.x=lerp(x,end(),k*k),this.edges()}))}};var WAIT=550,NEXT=90,WARM=500,Tag=class{constructor(world){this.world=world,this.on=this.done=this.el=null,this.warm=-1e9}all(){let{things:things2,toy,nest}=this.world;return[...things2.
set,...things2.coins,...things2.kept,...things2.mail?[things2.mail]:[],...toy?[toy]:[],...nest?.on?[nest]:[]]}word(key,v){let s=this.world.t(key,v);return s&&s!==key?s:""}text(t){let w=this.
world;if(t===w.nest)return[w.line(t.def.name),...t.tips((k,v)=>this.word(k,v))].filter(Boolean).join(`
`);let[name2,more]=t===w.toy?[this.word("ball"),this.word("ballTip")]:w.things.coins.has(t)?[this.word("coin"),this.word("coinTip")]:t.thing.keeper?[t.thing.name,t.thing.keeper.tip()]:
t===w.things.mail?[t.thing.name,this.word("parcelTip")]:[t.thing.name,!w.things.meals.has(t)&&this.word("thingTip",{name:t.pet.name})];return[name2,more].filter(Boolean).join(`
`)}box(t){if(t===this.world.nest)return t.box();let r=t.el.getBoundingClientRect();return r.height?r:t.c.getBoundingClientRect()}under(t){let p=this.world.pointer,r=p&&this.box(t);
return!!r&&p.x>=r.left-2&&p.x<=r.right+2&&p.y>=r.top-2&&p.y<=r.bottom+2}point(target){let w=this.world,p=w.pointer,t=null;p&&!p.touch&&!p.down&&(t=this.all().find(q=>q.el===target||
q.el.contains(target))||[...w.things.meals].find(q=>this.under(q))||null),t!==this.done&&(this.done=null),!(t===this.on||t&&t===this.done)&&(this.hide(),this.on=t,this.at=now()+(now()-
this.warm<WARM?NEXT:WAIT))}press(){this.done=this.on,this.hide()}hide(){this.el&&(this.warm=now()),this.el?.remove(),this.el=this.on=null}step(t){let q=this.on;if(!q)return;if(q.live===
!1||q.held===!0||q.falls||q.on===!1||!q.el.isConnected||q.el.style.visibility==="hidden"||!this.under(q))return this.hide();if(t<this.at)return;let w=this.world;if(this.el){if(q===
w.nest){let text4=this.text(q);text4!==this.el.textContent&&(this.el.textContent=text4)}}else{let text4=this.text(q);if(!text4)return;this.el=el("div","pxm-extra pxm-say pxm-tag",w.
layer),this.el.setAttribute("role","tooltip"),this.el.textContent=text4}let r=this.box(q),b=w.layer.getBoundingClientRect(),[x,y]=[(r.left+r.right)/2-b.left,r.top-b.top],{offsetWidth:wide3,
offsetHeight:high2}=this.el,v=w.view(x,y),up=y-high2-8,to=up<v.y0+6?r.bottom-b.top+8:up;this.el.style.transform=`translate(${Math.round(clamp(x-wide3/2,v.x0+6,Math.max(v.x0,v.x1-wide3-
12)+6))}px,${Math.round(to)}px)`}};var AGAIN4={bow:75e3,halt:2e5,mimic:24e4,knight:15e4,guest:15e4,rival:3e5,ninja:24e4,same:9e5},SAME={top:"tophat",beanie:"warm",winter:"warm",woolly:"warm",bowtie:"bow"},LOOKS=["sa\
nta","tophat","party","straw","crown","postie","bow","scarf","flowers","bunny","shades","warm"],looks=p=>String(p.wears||"").split("+").map(id3=>SAME[id3]||id3).filter(id3=>LOOKS.includes(
id3)),inBoth=(p,q)=>looks(p).find(id3=>looks(q).includes(id3)),about=p=>!p.held&&!p.air&&!p.gone&&!p.side&&!p.sink&&!p.asleep&&!p.roof&&!p.parting,idle=p=>about(p)&&!p.busy&&p.status===
"idle",strolls=p=>about(p)&&p.busy==="act"&&p.status==="idle"&&!p.scene&&!p.part&&p.way?.key===p.key,apart2=(p,q)=>Math.abs(p.x-q.x)-p.half-q.half,towards2=(p,q)=>(q.x-p.x)*Math.sign(
p.way.x-p.x)>0,turn=(p,q)=>p.dir=q.x<p.x?-1:1,still=p=>p.loop(p.pick("quiet")),Manners=class{constructor(world){this.world=world,this.next=new Map}may(what2,...who2){let key=[what2,
...who2.map(p=>p.id)].join();return now()<(this.next.get(key)||0)?!1:(this.next.set(key,now()+AGAIN4[what2]),!0)}step(){let w=this.world,dressed2=w.pets.filter(p=>p.pack.wear.some(
x=>x.id==="court")&&royal(p));for(let p of w.pets)p.first=w.pets.length>1&&dressed2.includes(p)&&is("bruno")(p);if(w.still||w.calm()||w.together.hush?.open||w.pets.some(p=>p.busy===
"group"))return;let king=dressed2.find(is("bruno")),guard=dressed2.find(is("brick")),jester=dressed2.find(is("rollo")),u=w.unit;for(let p of w.pets){if(!strolls(p))continue;let near3=q=>q&&
q!==p&&idle(q)&&q.key===p.key&&!w.together.show(q),crowned=q=>q!==king&&looks(q).includes("crown");if(king){let other2=p===king?w.pets.find(q=>crowned(q)&&near3(q)):crowned(p)&&near3(
king)&&king;if(other2&&towards2(p,other2)&&apart2(p,other2)<26*u&&this.may("rival",p===king?other2:p))return this.rival(p,other2)}if(p===king){for(let q of dressed2)near3(q)&&towards2(
p,q)&&apart2(p,q)<54*u&&this.may("bow",q)&&this.bow(q,king);for(let q of w.pets)!dressed2.includes(q)&&!crowned(q)&&near3(q)&&!towards2(p,q)&&apart2(p,q)<14*u&&this.may("guest",q)&&
this.late(q,king);let far=Math.abs(p.way.x-p.x);near3(jester)&&!towards2(p,jester)&&apart2(p,jester)<90*u&&far>45*u&&this.may("mimic",jester)&&this.mimic(jester,king);continue}if(near3(
guard)&&towards2(p,guard)&&Math.abs(p.way.x-p.x)>Math.abs(guard.x-p.x)){let ninja=p.pack.id==="rollo"&&p.suits(["ninja"]);if(ninja&&apart2(p,guard)<40*u&&this.may("ninja",p))return this.
ninja(guard,p);if(!ninja&&apart2(p,guard)<20*u&&this.may("halt",p))return this.halt(guard,p)}let twin=w.pets.find(q=>near3(q)&&towards2(p,q)&&apart2(p,q)<24*u&&inBoth(p,q));if(twin&&
this.may("same",...[p,twin].sort((a,b)=>a.id<b.id?-1:1)))return this.same(p,twin,inBoth(p,twin))}}late(q,king){q.go(async()=>{turn(q,king),q.say("Oh! The king!",null,1500),await q.
play(q.pick("scared"),{cycles:1,rate:2}),turn(q,king),await q.act("homage",{rate:2.1}),still(q),await q.wait(500),await q.act("homage",{rate:2.1}),still(q),await q.wait(600)})}rival(p,q){
let to=p.way.x,each=async(x,y,wait,line4)=>{turn(x,y),still(x),await x.wait(700+wait),x.say(line4,null,1500),await x.wait(3600-wait),await x.wait(500);let t=x.pack.total(x.pick("ho\
mage"))/x.pack.fps(x.pick("homage"));await x.act("homage",{rate:t/2.4}),still(x),await x.wait(400),x.say("Hm.",null,1300),await x.wait(1500)};q.go(()=>each(q,p,1700,"No, you first.")),
p.go(async()=>{await each(p,q,0,"You first."),await p.walk(to)})}ninja(guard,p){let to=p.way.x,u=this.world.unit,d=Math.sign(guard.x-p.x)||1,tiptoe={...p.pack.moves.sneak,rate:1.7},
beside4=guard.x-d*(guard.half+p.half+12*u);p.go(async()=>{p.dir=d,still(p),await p.wait(300),(beside4-p.x)*d>0&&await p.stride(beside4,tiptoe),still(p),guard.go(async()=>{guard.dir=
-d,still(guard),guard.say("?",null,900),await guard.wait(1500),guard.dir=d,still(guard),await until2(guard,()=>(p.x-guard.x)*d>guard.half+p.half+14*u||p.busy!=="act"),await guard.wait(
500),guard.dir=d,guard.say("Halt! Who went there?",null,1900),await guard.play("stomp",{cycles:1,rate:1.3}),still(guard),await guard.wait(1600)}),await p.wait(2e3);let past=guard.x+
d*(guard.half+p.half+26*u);await p.walk(clamp(d>0?Math.max(to,past):Math.min(to,past),...p.range()),tiptoe),still(p),await p.wait(500),await p.play("tickle-giggle",{rate:1.1})})}same(p,q,look2){
let to=p.way.x,santa=look2==="santa",[a,b]=santa?["I am the real one!","No, I am!"]:["You have good taste.","So do you."],each=async(x,y,wait,line4)=>{turn(x,y),still(x),await x.wait(
500+wait),x.say(line4,null,1700),await x.wait(2300-wait),santa?(x.dir=-x.dir,await x.act("snubbed",{rate:1.3})):await x.act("done",{rate:1.3}),still(x),await x.wait(300)};q.go(()=>each(
q,p,1300,b)),p.go(async()=>{await each(p,q,0,a),await p.walk(to)})}bow(q,king){q.go(async()=>{turn(q,king),await q.act("homage"),turn(q,king),still(q),await q.wait(700)})}halt(guard,p){
let to=p.way.x;guard.go(async()=>{turn(guard,p),guard.say("Halt! Who goes there?",null,1700),await guard.play("stomp",{cycles:1,rate:1.3}),still(guard),await guard.wait(1700),guard.
say("Oh, it is you. You may pass.",null,2200),await guard.act("homage"),still(guard),await guard.wait(1500)}),p.go(async()=>{turn(p,guard),still(p),await p.wait(1900),p.say("Me!",null,
1300),await p.act("hello"),still(p),await p.wait(900),await p.walk(to)})}mimic(jester,king){let u=this.world.unit,run2=king.run,here=()=>king.run===run2&&king.way&&!king.air&&king.
key===jester.key,pace=(p,id3)=>{let m=Object.values(p.pack.moves).find(x=>x.id===id3)||p.pack.moves.walk;return{m,v:m.speed*p.cell*p.pack.fps(m.id)*(m.rate||1)}};jester.go(async()=>{
let{m,v}=pace(jester),k=clamp(pace(king,king.player.id).v/v*1.2,.8,3),gap=king.half+jester.half+17*u;if(jester.dir=king.dir,jester.loop(m.id,{rate:(m.rate||1)*k}),await jester.each(
n=>{let left2=clamp(king.x-king.dir*gap,...jester.range())-jester.x;return left2*king.dir>0&&(jester.x+=Math.sign(left2)*Math.min(Math.abs(left2),m.speed*jester.cell*Math.min(n,4))),
!here()&&(Math.abs(left2)<2||king.key!==jester.key||king.busy==="group")}),still(jester),await jester.wait(350),!idle(king)||king.key!==jester.key||apart2(king,jester)>55*u)return;
let d=Math.sign(king.x-jester.x)||1;jester.dir=d,king.go(async()=>{king.dir=d,still(king),await king.wait(1150),king.dir=-d,king.say("Hm.",null,1500),still(king),await king.wait(2500),
king.dir=d,still(king),await king.wait(2200)}),jester.play("tap-blep").catch(()=>{}),await jester.wait(1150),await jester.act("homage"),still(jester),await jester.wait(500),await jester.
play("tickle-giggle",{rate:1.1})})}dub(king){return this.world.still||!is("bruno")(king)||!about(king)||!this.may("knight",king)?!1:(king.hush(),king.go(async()=>{let s=king.scene=
new Scene(king),w=this.world,u=s.u,d=-king.dir,you=()=>{let at4=w.pointer&&!w.pointer.touch&&w.look?w.look:{x:king.x-d*26*u,y:king.y-34*u},v=w.view(at4.x,at4.y);return[clamp(at4.x,
v.x0+30*u,v.x1-30*u),clamp(at4.y,v.y0+34*u,v.y1-8*u)]},near3=d>0?17:-5,away2=d>0?-5:17,back3=[king.x+d*14*u,king.y-14*u];s.set(king.pick("quiet"));let bird=new Page(s,king);bird.dir=
-d,s.sound("flap",{loud:.5}),await bird.fly(king.x+d*16*u,king.y-58*u,420),bird.layer(!0),await bird.fly(...back3,420),bird.a=84,s.sound("saber",{loud:.35}),await s.wait(160),await bird.
fly(king.x+d*12*u,king.y-62*u,560,{a:84}),bird.layer(!1),s.sound("drumroll",{loud:.5});let over5=(side,up,a)=>{let[x,y]=you();return tipTo(d,u,x+side,y+8-up*u,a)};await bird.fly(...over5(
near3,14,-36),760,{a:-36,high:8});let tap=async side=>{await bird.fly(...over5(side,0,-36),200,{a:-36});let[x,y]=you();s.sound("clink",{loud:.7,x});for(let[i,j]of[[-1,-.4],[-.3,-1],
[.8,-.6]])s.bit(x+side,y+6,{color:"#fff0a0",size:2*u,ms:420,to:[[i*13*u,j*13*u,0]]});await s.wait(420),await bird.fly(...over5(side,14,-30),240,{a:-30})};await tap(near3),await bird.
fly(...over5(away2,14,-30),420,{a:-30,high:14}),await tap(away2),s.sound("fanfare",{loud:.7}),s.burst(...you(),[GOLD2[1],GOLD2[2],"#ffffff"],18,30*u,2*u),king.say("Arise! From now \
on you are a knight.",null,3600),await bird.fly(king.x+d*12*u,king.y-62*u,620,{a:84,high:8}),bird.layer(!0),await bird.fly(...back3,480,{a:84}),bird.a=void 0,await bird.fly(king.x+
d*16*u,king.y-56*u,380),bird.layer(!1),await bird.fly(king.x+d*9*u,king.y-34*u,380),bird.home(),await s._(king.act("homage")),s.close(),king.scene=null,await king.back()},"moment"),
!0)}};var between=([a,b])=>a+Math.random()*(b-a),STEPS5=900,LOOKS2=8,ASIDE=120,HALF=n=>Math.round(n*2)/2,Company=class{constructor(world){Object.assign(this,{world,start:0,last:-1e9,place:null,
next:0,nodded:-1e9,who:null,before:null,sized:new WeakMap})}note(place2=null,t=now()){(!this.start||t-this.last>TYPING.pause*1e3)&&(this.start=t,this.next=t+between(TYPING.first)*1e3),
this.last=t,this.place=place2}get on(){let w=this.world;return w.settings.company&&w.mode()==="off"&&!w.still}get writing(){return this.on&&this.last-this.start>TYPING.least*1e3&&now()-
this.last<TYPING.pause*1e3}far(p){let s=this.place?.screen;return this.place===!1?!0:!!s&&(p.x<s.x0||p.x>s.x1||p.y<s.y0-40||p.y>s.y1+80)}long(p){return p.has("well")&&this.last-this.
start>TYPING.long*1e3&&(p.nodded??-1e9)<this.last-TYPING.nods*1e3}ready(state){let p=this.world.pets.find(p2=>p2.has(state)&&!this.sized.get(p2.player.dress)?.includes(p2.pack.id+state));
if(!p)return!0;let{dress}=p.player;return reach2(p,state,LOOKS2),this.sized.set(dress,[...this.sized.get(dress)||[],p.pack.id+state]),!1}step(t){if(!this.writing||!this.ready("mind"))
return;let{pets,together}=this.world;for(let p of pets)!(!p.busy&&p.status==="idle"&&!p.roof&&!p.held&&!p.air&&!p.gone&&!p.side&&!p.asleep)||!p.has("mind")||p.food||together.hush?.
open||this.far(p)?p.settles=0:t>(p.settles||=t+between(TYPING.settle)*1e3)&&(p.settles=0,p.go(()=>this.sit(p),"mind"));if(t<this.next||this.who||!this.ready("types"))return;let l=pets.
filter(p=>p.busy==="mind"&&p.has("types")&&!this.far(p)&&this.spot(p)),others2=l.filter(p=>p!==this.before);l.length&&(this.who=this.before=one(others2.length?others2:l)),this.next=
t+between(TYPING.again)*1e3}async sit(p){let id3=p.pick("mind");this.face(p);let at4=this.spot(p,"mind",ASIDE);at4&&await this.go(p,at4.x),at4&&(p.dir=at4.d),p.tight=!at4,p.loop(id3);
try{for(;this.writing&&!this.far(p);)await p.wait(250),this.who===p?(await this.along(p),this.who=null,p.loop(id3)):this.face(p)&&p.loop(id3)}finally{this.who===p&&(this.who=null)}
await p.wait(Math.random()*600),await this.nod(p),await p.back()}async nod(p){this.long(p)&&(p.nodded=this.last,await p.act("well"))}async along(p){let id3=p.pick("types"),{pack}=p,
fps=pack.fps(id3),round5=(pack.total(id3,2)-pack.total(id3,1))/fps,at4=this.spot(p);if(!at4)return;await this.go(p,at4.x);let d=this.side(p);if(!d)return;p.dir=d,p.seen(id3);let over5=!1,
cycles=Math.max(1,Math.round(between(TYPING.along)/round5)),done2=p.player.play(id3,{dir:d,cycles}).then(()=>over5=!0);for(;!over5;)if(await Promise.race([done2,p.wait(200)]),!over5&&
(!this.writing||this.far(p)||now()-this.last>TYPING.stops*1e3))return p.away()}async go(p,x){Math.abs(x-p.x)<=3||(p.passing=p.run,await p.walk(x),p.passing=0)}spot(p,state="types",most=STEPS5){
let s=p.ground,[a,b]=p.range(s),here=this.side(p,state);if(here)return{x:p.x,d:here};if(this.world.settings.wander==="none")return null;for(let n=12;n<=most;n+=12)for(let x of[p.x-
n,p.x+n]){let d=x>=a&&x<=b&&!this.world.covers(p,x,s)&&this.side(p,state,x);if(d)return{x,d}}return null}side(p,state="types",at4=p.x){let s=p.ground,{x0,x1}=p.view,ends=(q,dir,state2,x=q.
x)=>{let[a,b]=reach2(q,state2,LOOKS2).map(n=>(n+2)*q.cell);return q.pack.turn==="flip"&&dir!==q.pack.faces?[x-b,x+a]:[x-a,x+b]},by=this.world.pets.filter(q=>q!==p&&!q.gone&&!q.air&&
q.key===p.key).map(q=>ends(q,q.dir,q.has("mind")?"mind":"quiet")),fits2=d=>{let[a,b]=ends(p,d,state,at4);return a>=Math.max(s.x0,x0)&&b<=Math.min(s.x1,x1)&&by.every(([c,e])=>b<c||a>
e)};return(p.pack.turn==="flip"?[p.dir,-p.dir]:[p.dir]).find(fits2)||0}face(p){let at4=this.at(p);if(!at4||Math.abs(at4.x)<.5||p.pack.gaze?.turns===!1||Math.sign(at4.x)===p.dir)return!1;
let was=p.dir;return p.dir=-was,this.side(p,"mind")===-was?!0:(p.dir=was,!1)}at(p){let b=this.place,below=p.tight?{x:0,y:1}:null;if(!b||b.y0>p.y-16&&p.x>b.x0-p.half&&p.x<b.x1+p.half)
return below;let x=(b.x0+b.x1)/2-p.x,y=(b.y0+b.y1)/2-(p.y-p.pack.body.h*p.cell*.75);return{x:HALF(clamp(x/280,-1,1)),y:HALF(clamp(y/180,-1,1))}}look(p,dt){let minds=p.busy==="mind"&&
p.pack.states.mind?.includes(p.player.id),to=minds&&this.at(p);if(!minds||!to&&!p.heed){p.heed=null;return}let h=p.heed||={k:0,x:to.x,y:to.y,steady:!1},a=1-Math.exp(-dt*(p.pack.gaze?.
speed||5)),aim={k:to?1:0,x:to?to.x:h.x,y:to?to.y:h.y};h.steady=!0;for(let i in aim)Math.abs(aim[i]-h[i])<.02?h[i]=aim[i]:(h[i]+=(aim[i]-h[i])*a,h.steady=!1);if(!h.k){p.heed=null;return}
let x=h.x*(p.mirrored?-1:1),{k,y,steady:settled}=h;return p.pack.gaze?.eyes?{lx:x*k*1.4,ly:lerp1(y,k),settled}:{gaze:{k,x,y,qk:k,qx:x,qy:y},settled}}},lerp1=(y,k)=>1+(y-1)*k;var STEP5=28,LIFT=6,shifted2=(was,is2)=>was.parts.length!==is2.parts.length||is2.parts.some((p,i)=>{let q=was.parts[i];return p.key!==q.key||Math.abs(p.x0-q.x0)>=.1||Math.abs(p.x1-
q.x1)>=.1}),TEXT="textarea, [contenteditable]:not([contenteditable=false]), input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=file])",CONTROLS="button, inp\
ut, select, textarea, [role=button], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]",World=class{constructor({layer:layer2,packs:packs3,
cast:cast2=[],places:places2,settings,save,t,line:line4=text4=>text4,onSave=()=>{},onLevel=()=>{},onPanel=()=>{},onMenu=()=>!1,onOpen=()=>{},homeSide=()=>"right",still:still2,quakes=()=>layer2,
lands=()=>{},screens,heard:heard2,avoid=()=>[],mail=null,parcels=null,naps=null,glides=!0}){Object.assign(this,{layer:layer2,packs:packs3,cast:cast2,places:places2,settings,save,t,
line:line4,onSave,onLevel,onPanel,onMenu,onOpen,homeSide,quakes,lands,screens,heard:heard2,avoid,naps,glides,stirred:now(),pets:[],parting:new Set,friends:new Map,littles:new Set,toy:null,
gone:!1,touched:now(),typed:-1e9,last:now(),born:now(),thought:0,looks:Math.floor(Math.random()*60),state:{state:"idle",helpers:[],waiting:null},ids:new WeakMap,seen:new WeakMap,count_:0,
steps:0,ends:new Map,told:new Set,tops:{}});let less=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this.holds=still2||(()=>!!less?.matches),this.
watched=Object.fromEntries(packs3.map(p=>[p.id,watched(p)])),this.odds=new Odds(this),this.things=new Things(this),this.tag=new Tag(this),this.nest=new Nest(this),this.post=new Post(
this,mail),this.snailpost=new SnailPost(this,parcels),this.crew=new Crew(this),this.together=new Together(this),this.manners=new Manners(this),this.sounds=new Sounds(this),this.company=
new Company(this),this.offs=[];let on2=(name2,fn2,o)=>{addEventListener(name2,fn2,o),this.offs.push(()=>removeEventListener(name2,fn2,o))},touch2=()=>{this.touched=now()};layer2.onmousedown=
e=>e.preventDefault(),on2("pointermove",e=>{touch2();let b=layer2.getBoundingClientRect();this.look={x:e.clientX-b.left,y:e.clientY-b.top},this.pointer={x:e.clientX,y:e.clientY,down:e.
buttons>0,touch:e.pointerType==="touch"},this.yield(),this.tag.point(e.target);let{x,y}=this.look;(this.tag.on||this.pets.some(p=>Math.hypot(p.x-x,p.y-y)<NEAR*Math.max(1,this.unit)+
p.high))&&this.wake()},{passive:!0}),on2("pointerdown",e=>{touch2(),this.tag.press();let b=layer2.getBoundingClientRect();for(let p of this.pets){let s=p.bubble&&!p.asking&&p.said;
s&&e.clientX-b.left>s.x&&e.clientX-b.left<s.x+s.w&&e.clientY-b.top>s.y&&e.clientY-b.top<s.y+s.h&&(p.bubble.contains(e.target)||p.hush())}},{passive:!0});let up=e=>{this.pointer&&(this.
pointer.down=!1),this.yield(),e.pointerType==="touch"&&(this.pointer=null)};on2("pointerup",up,{passive:!0}),on2("pointercancel",up,{passive:!0}),on2("visibilitychange",()=>this.sounds.
obey()),on2("blur",()=>{this.pointer=null,this.yield()}),on2("pointerout",e=>{!e.relatedTarget&&e.pointerType!=="touch"&&(this.pointer=null)},{passive:!0}),on2("keydown",touch2,!0);
for(let e of["pointerup","click","keydown"])on2(e,q=>this.sounds.touch(q),{passive:!0,capture:!0});on2("input",e=>{touch2(),this.typed=now();let x=e.target?.closest?.(TEXT);if(!x||
this.layer.contains(x))return;let r=x.getBoundingClientRect(),b=layer2.getBoundingClientRect();this.company.note({x0:r.left-b.left,x1:r.right-b.left,y0:r.top-b.top,y1:r.bottom-b.top})},
!0);let ears2=naps?null:listen(this);ears2&&this.offs.push(ears2.stop);let tick=t2=>{if(this.raf=requestAnimationFrame(tick),this.step(this.dozed?Math.max(t2,now()):t2),this.dozed=
!1,this.empty&&!this.parting.size)return this.rest();let early=this.naps?this.naps():ears2?0:!1,ms=early===!1?0:nap(this,this.last);if(!ms)return;ears2?.see([layer2,...this.surfaces().
flatMap(s=>s.el||[])]),cancelAnimationFrame(this.raf),this.raf=0,this.dozed=!0;let due2=this.last+ms-early;this.dozes=setTimeout(()=>this.dozes=setTimeout(this.wake,due2-now()),due2-
now()-25)};this.wake=()=>{clearTimeout(this.dozes),this.gone||(this.raf||=requestAnimationFrame(tick))},this.apply(settings),this.wake()}get empty(){return this.settings.on===!1}rest(){
clearTimeout(this.dozes),cancelAnimationFrame(this.raf),this.raf=0,this.sounds.close(),this.layer.classList.add("pxm-hidden")}get pace(){let l=[...this.pets,...this.parting].filter(
p=>p.air||p.player.id!==p.pack.moves.walk.id);return Math.max(0,...l.map(p=>p.going||0))*density()}get still(){return this.holds()}apply(s){this.settings=s;let pets=this.empty?[]:s.
pets;this.empty||this.wake(),this.unit=unitOf(s.size),this.layer.classList.toggle("pxm-through",s.through),this.layer.classList.toggle("pxm-hidden",this.mode()==="hidden"),this.measured=
0;for(let p of[...this.pets])if(p.friend?this.empty||this.friends.get(p.id)!==p.friend:!pets.includes(p.id)){for(let t of this.things.all)t.by===p&&this.together.put(t);this.parting.
add(p),p.leave(),this.pets.splice(this.pets.indexOf(p),1);for(let t of[...this.things.set,...this.things.meals])t.pet===p&&this.things.lift(t,!0)}for(let pack of this.packs)if(pets.
includes(pack.id)&&!this.pets.some(p=>p.id===pack.id)){for(let q of[...this.parting])q.id===pack.id&&q.remove();let p=new Pet(this,pack);this.pets.push(p),p.x=p.free(p.homeX()),this.
last-this.born>5e3&&setTimeout(()=>this.greet(p),2600)}if(!this.empty){for(let f of this.friends.values())if(!this.pets.some(p=>p.friend===f)){let p=new Pet(this,f.pack,f);this.pets.
push(p),p.x=p.free(p.homeX()),setTimeout(()=>this.greet(p),2600)}}for(let p of this.pets)p.dressUp(),!s.bubbles&&!p.asking&&p.hush();this.share(),this.things.trim(this.empty?0:s.things),
this.sounds.on||this.sounds.close(),this.sync()}get family(){return this.pets.filter(p=>!p.friend)}welcome(id3,pack,{of="",...how}={}){let p=this.packs.find(q=>q.id===pack);if(!p||
this.empty||this.packs.some(q=>q.id===id3))return null;let f=this.friends.get(id3);if(f?.pack===p){Object.assign(f,{of,own:visiting(p,how)});for(let q of this.pets)q.friend===f&&q.
dressUp()}else f||(this.friends.set(id3,{id:id3,pack:p,of,own:visiting(p,how)}),this.apply(this.settings));return this.pets.find(q=>q.id===id3)||null}farewell(id3){for(let k of[...this.
friends.keys()])(!id3||k===id3)&&this.friends.delete(k);this.apply(this.settings)}know(){this.watched=Object.fromEntries(this.packs.map(p=>[p.id,watched(p)])),this.together.know()}greet(p){
if(!(this.gone||p.dead))for(let q of this.pets){if(q===p||q.busy||q.status!=="idle"||q.roof||q.key!==p.key)continue;let x=q.reaction("arrives",p);x&&q.go(()=>q.respond(x,p))}}mode(){
return quietMode(this.settings)}types(place2){if(typeof place2=="string"){let s=this.surfaces().find(s2=>s2.place===place2);place2=s&&{x0:s.x0,x1:s.x1,y0:s.y,y1:s.y+40}}this.touched=
this.typed=now(),this.company.note(place2)}calm(asked){return this.mode()!=="off"||!asked&&this.settings.quietTyping&&now()-this.typed<2500}surfaces(){if(this.measured===this.last)
return this.all;this.measured=this.last,this.off=(this.avoid?.()||[]).filter(e=>e.isConnected&&this.shown(e)).map(e=>({e,r:e.getBoundingClientRect()}));let b=this.layer.getBoundingClientRect(),
out=[],add=(place2,key,x0,x1,y,{hang,high:high2,of,apart:apart3,shut}={},e=null)=>{let all2=e&&of?.(e),part3=all2?{key,x0:all2.x0-b.left,x1:all2.x1-b.left,y}:{key,x0,x1,y};out.push(
{place:place2,key,x0,x1,y,hang:!!hang,high:!!high2,cut:!!all2,apart:!!apart3,shut:e&&shut?.(e)||[!1,!1],el:e,pad:e?.pad,parts:[part3]})};for(let p of this.places)for(let e of p.elements?.()||
[]){let r=e.isConnected&&this.shown(e)?e.getBoundingClientRect():null;if(!r||this.off.some(q=>q.e!==e&&q.e.contains(e))||r.width<60||r.right<b.left+60||r.left>b.right-60)continue;let y=(p.
at?.(e)??(p.hang?r.bottom:r.top))-b.top;if(y<0||y>b.height+1||!p.hang&&y<40)continue;let n=this.ids.get(e);n||this.ids.set(e,n=++this.count_),add(p.id,`${p.id}#${n}`,Math.max(0,r.left-
b.left),Math.min(b.width,r.right-b.left),y,p,e)}return this.join(out),out.some(s=>s.place==="floor")||add("floor","floor",0,b.width,b.height),out.some(s=>s.place==="ceiling")||add(
"ceiling","ceiling",0,b.width,0,{hang:!0}),this.all=out}join(l){let row3=[...l].filter(s=>!s.hang&&!s.high&&!s.apart).sort((p,q)=>p.x0-q.x0);for(let s of row3){let to=row3.find(q=>q!==
s&&!q.gone&&q.place===s.place&&Math.abs(q.parts[0].y-s.y)<LIFT&&q.x0<=s.x0&&s.x0-q.x1<=STEP5&&s.x0-q.x1>-LIFT);to&&(to.x1=Math.max(to.x1,s.x1),to.y=Math.max(to.y,s.y),to.parts.push(
...s.parts),s.gone=!0,l.splice(l.indexOf(s),1))}}slide(){for(let s of this.surfaces()){let was=this.ends.get(s.key);if(this.ends.set(s.key,s),!was||!shifted2(was,s))continue;let to=(x,half)=>carriedAlong(
x,was,s,half);for(let p of this.pets)p.slide(s.key,to);this.nest.slide(s.key,to),this.snailpost.slide(s.key,to);for(let l of this.littles)l.surface===s.key&&(l.x=to(l.x,0),l.way&&(l.
way=l.way.map(x=>to(x,0))));for(let q of this.things.all)!this.things.coins.has(q)&&q.surface===s.key&&!q.by&&(q.x=to(q.x,q.w*this.unit/2));this.toy&&this.toy.surface===s.key&&!this.
toy.held&&(this.toy.x=to(this.toy.x,0))}}shown(e){let was=this.seen.get(e);if(was&&this.last-was.at<250)return was.ok;let r=e.getBoundingClientRect(),hits2=[.1,.35,.65,.9].map(k=>{
let l=document.elementsFromPoint?.(r.left+r.width*k,r.top+Math.min(4,r.height/2))||[],q=l.find(x=>!this.layer.contains(x));return!q||e.contains(q)||q.contains(e)||!this.solid(q,e)}),
ok=e.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})!==!1&&(r.height<2||hits2.some(Boolean));return this.seen.set(e,{at:this.last,ok}),ok}solid(q,e){for(let x=q;x&&!x.
contains(e);x=x.parentElement){if(x.matches("dialog, [role=dialog], [role=menu], [role=listbox], [aria-modal=true]"))return!1;let c=getComputedStyle(x).backgroundColor;if(!/^(transparent|rgba|.*\/)/.
test(c))return!0}return!1}surface(key,x){let l=this.surfaces(),s=l.find(q=>q.key===key);if(s||key!=="floor")return s;let off2=q=>x===void 0?0:Math.max(q.x0-x,x-q.x1,0);return l.filter(
q=>q.place==="floor").reduce((a,q)=>!a||off2(q)<off2(a)?q:a,void 0)}bottom(x){let l=(this.screens?.()||[]).filter(s=>x>=s.x0&&x<=s.x1);return l.length?Math.max(...l.map(s=>s.work?.
y1??s.y1)):this.layer.clientHeight}behind(x,y){return this.screens?.()?.length?Math.max(0,y-this.bottom(x)):0}view(x,y,half=0){let v=this.screen(x,y),row3=(this.screens?.()||[]).filter(
s=>s.y0<y-half&&s.y1>=y+half);for(let n=0;n<row3.length;n++)for(let s of row3)Math.abs(s.x0-v.x1)<2&&(v.x1=s.x1),Math.abs(s.x1-v.x0)<2&&(v.x0=s.x0);return v}screen(x,y){let all2=this.
screens?.();if(!all2?.length)return{x0:0,y0:0,x1:this.layer.clientWidth,y1:this.layer.clientHeight};let off2=s=>Math.hypot(Math.max(s.x0-x,x-s.x1,0),Math.max(s.y0-y,y-s.y1,0)),{x0,
y0,x1,y1}=all2.reduce((a,s)=>off2(s)<off2(a)?s:a);return{x0,y0,x1,y1}}ledge(s,side){let all2=this.screens?.(),x=side>0?s.x1:s.x0;return all2?.length?all2.some(q=>x+side*14>q.x0&&x+
side*14<q.x1&&s.y-20>q.y0&&s.y-20<q.y1):s.place!=="floor"&&(side>0?x<this.layer.clientWidth-12:x>12)}nearer(s,x){let side=x-s.x0<s.x1-x?-1:1,[l,r]=s.shut||[];return s.place==="floo\
r"&&!this.exits(s,side)&&this.exits(s,-side)||(side<0?l&&!r:r&&!l)?-side:side}exits(s,side){return!s.shut?.[side<0?0:1]&&!this.ledge(s,side)}reach(pet){return this.standing(pet).filter(
s=>s.hang||(!s.high||pet.flies)&&s.y-this.view((s.x0+s.x1)/2,s.y).y0>(pet.flies?pet.crest:pet.tall*pet.cell*.9))}roomy(pet,s){let l=this.pets.filter(p=>p!==pet&&!p.gone&&(p.heading||
p.on)===s.key),taken=this.nest.on&&this.nest.key===s.key&&!this.nest.sitter?this.nest.half*1.7:0;return l.reduce((sum2,p)=>sum2+p.half*1.7,pet.half*1.7+taken)<=s.x1-s.x0}standing(pet){
let l=this.surfaces().filter(s=>this.settings.places.includes(s.place)&&(!s.hang||pet.pack.hang));return l.some(s=>!s.hang)?l:[...l,this.surface("floor")]}kept(x0,y0,x1,y1){if(this.
surfaces(),!this.off.length)return null;let{left:left2,top}=this.layer.getBoundingClientRect();return this.off.find(({r})=>r.left<x1+left2&&r.right>x0+left2&&r.top<y1+top&&r.bottom>
y0+top)?.e||null}control(x,y,links=!1){let off2=this.kept(x,y,x,y);if(off2)return off2;let b=this.layer.getBoundingClientRect(),e=document.elementsFromPoint?.(x+b.left,y+b.top).find(
q=>!this.layer.contains(q)),a=e?.closest("a[href]");return!e||a?links&&a?a:null:e.closest(CONTROLS)||(getComputedStyle(e).cursor==="pointer"?e:null)}yield(){let at4=this.pointer,b=at4&&
this.layer.getBoundingClientRect(),x=at4&&at4.x-b.left,y=at4&&at4.y-b.top,t=now();this.nest.yield(at4,x,y);for(let p of this.pets){let up=at4&&(p.roof?y-p.y:p.y-y),far=at4&&x-p.x,near3=at4&&
Math.abs(far)<p.half+6&&up>-2&&up<p.high+6,on2=!!near3&&!p.held&&!at4.down&&!!this.control(x,y,!0);at4&&!at4.down&&!p.silent&&!p.air&&Math.abs(far)<p.half+36&&up>-8&&up<p.high+34&&
(p.nearTo=t+(at4.touch?3e3:400));let close=!p.held&&!p.silent&&!this.settings.through&&t<(p.nearTo||0);on2!==!!p.yields&&p.root.classList.toggle("pxm-yield",p.yields=on2),close&&!p.
close&&(p.dotted=0),close!==!!p.close&&p.root.classList.toggle("pxm-near",p.close=close)}}covers(p,x,s,talk=!0){let high2=p.pack.body.h*p.cell,wide3=p.half+4*this.unit;if(this.kept(
x-wide3,s.hang?s.y+2:s.y-high2,x+wide3,s.hang?s.y+high2:s.y-2))return!0;for(let up of[.12,.5,.92,1+(p.pack.body.over??8)/p.pack.body.h])for(let side of[-1,0,1])if(this.control(x+side*
wide3,s.hang?s.y+high2*up:s.y-high2*up))return!0;let b=p.asking&&p.bubble;if(!b||!talk)return!1;let at4=p.bubbleAt(x,s);return[.1,.5,.9].some(k=>[.15,.85].some(m=>this.control(at4.
x+k*b.offsetWidth,at4.y+m*b.offsetHeight)))}clear(p,s,near3=p.x){let[a,b]=p.range(s),l=[];for(let x=a;x<=b;x+=24)l.push(x);l.sort((m,n)=>Math.abs(m-near3)-Math.abs(n-near3));let free2=talk=>l.
find(x=>!this.covers(p,x,s,talk)&&!this.crowded(p,x,s));return free2(!0)??free2(!1)}crowded(p,x,s){return this.nest.crowds(p,x,s)?!0:this.pets.some(q=>q!==p&&!q.gone&&(!q.air||q.busy===
"hello")&&q.key===s.key&&Math.abs(q.bound-x)<(q.half+p.half)*.8)}above(x){return this.surfaces().filter(s=>s.hang&&x>s.x0+30&&x<s.x1-30).sort((a,b)=>b.y-a.y)[0]}onState(s){this.state=
s,this.share(),this.sync()}share(){let{state,crew:crew2=1/0}=this.state;this.pets.forEach((p,i)=>p.react(i<crew2?state:"idle"))}onMoment(kind2,chat){let p=this.pets[0];if(this.steps=
kind2==="tool"||kind2==="slip"?this.steps+1:0,!p)return;kind2==="tool"&&this.steps<=TOOLS&&this.earn(p,"tool"),kind2==="slip"&&p.wince(),chat?.name&&this.settings.bubbles&&(kind2===
"done"||kind2==="failed")&&this.news(p,this.t(kind2==="done"?"doneIn":"failedIn",{name:chat.name}),"","",()=>this.onOpen(chat.id));let all2=chat?[p]:this.pets;if(kind2==="failed")for(let q of all2)
q.moment("failed");if(kind2==="done"){let news=this.settings.snacks?this.snack(p):"";for(let q of this.pets)all2.includes(q)&&q.moment("done",q===p&&!chat?.name?news:""),this.count(
q,"done"),this.earn(q,"done")}}sync(){this.crew.sync(this.empty||this.mode()==="hidden"?[]:this.state.helpers.slice(0,this.settings.helpers)),this.ask()}ask(){let p=this.pets[0],{waiting:w,
here,name:name2}=this.state;w!==this.answered&&(this.answered=null);let due2=!!w&&!this.answered;for(let q of this.pets)q.asking&&!q.bubble?.own&&(q!==p||!due2||q.asking!==w)&&q.hush();
due2&&p&&!p.asking&&!p.silent&&!p.air&&!p.scene&&p.say(name2&&!here?this.t("needsYouIn",{name:name2}):this.t("needsYou"),()=>this.answer(),here?5e3:0,w)}answer(){let w=this.state.waiting;
this.answered=w,this.ask(),w&&this.onOpen(w)}nextLook(){return this.looks++}store(){this.onSave(this.save)}treat(p){return one(p.pack.foods.filter(x=>bought("foods",x,p.own,this.settings)))}snack(p,f=this.
treat(p)){return p.friend?"":(p.own.snacks[f.id]=Math.min(MAX_SNACKS,p.own.snacks[f.id]+1),this.store(),this.t("snack",{name:f.name}))}coin(p,text4){if(p.friend)return;this.save.purse.
found++,this.store(),this.count(p,"coin");let bring=(tries=0)=>{this.gone||p.dead||(this.still||this.mode()!=="off"||tries>40?this.news(p,text4,"looks",coinIcon):p.held||p.air||p.silent||
p.status!=="idle"||p.busy&&p.busy!=="sleep"?setTimeout(()=>bring(tries+1),1500):p.coin(text4))};bring()}lucky(odds=1/15){let{purse:purse3}=this.save;return this.snailpost.on||this.
settings.unlocked||purse3.lucky>=LUCKY||Math.random()>odds?!1:(purse3.lucky++,!0)}count(p,what2){p.friend||(p.own.n[what2]=(p.own.n[what2]||0)+1,this.check(p))}most(p,what2,n){!p.friend&&
n>(p.own.n[what2]||0)&&(p.own.n[what2]=n,this.check(p))}found(p,s){p.friend||p.own.secrets.includes(s.id)||(p.own.secrets.push(s.id),this.earn(p,"secret"),this.news(p,this.t("found",
{name:p.called(s.name)})),this.check(p))}free(p,busy=!1){return(busy?p.status!=="waiting"&&!p.asking:p.status==="idle")&&!p.held&&!p.air&&!p.silent&&!p.gone&&!["secret","group"].includes(
p.busy)}scene(play,{lead,name:name2,busy}={}){let p=lead?this.free(lead,busy)&&lead:one(this.pets.filter(q=>this.free(q)));return!p||this.mode()!=="off"?!1:(p.go(async()=>{await p.
down();let stage2=p.scene=new Scene(p);await stage2._(play(stage2)),name2&&(this.earn(p,"secret"),this.news(p,this.t("found",{name:name2})))},"secret"),!0)}check(p){if(p.friend)return;
let l=collect(p.pack,p.own);for(let a of l)a.earns&&this.earn(p,"badge"),this.news(p,this.t("badge",{name:p.called(a.name)}),"finds",icon(p.id,a.id,a.metal));this.store()}news(p,text4,tab="\
finds",pic2="",act=null){if(p.friend||((p.queue??=[]).push([text4,tab,pic2,act]),p.telling))return;p.telling=!0;let next=()=>{let s=p.queue.shift();if(!s||this.gone||p.dead){p.telling=
!1;return}if(p.scene||p.air||p.silent){p.queue.unshift(s),setTimeout(next,400);return}p.asking||p.say(s[0],s[3]===!1?null:s[3]||(()=>this.onPanel(p.id,s[1])),5e3,null,s[2]),setTimeout(
next,5300)};setTimeout(next,700)}earn(p,kind2){if(p.friend)return;let own3=p.own,a=levelOf(own3.xp);own3.xp+=XP[kind2]||0;let b=levelOf(own3.xp);if(this.store(),b===a)return;this.onLevel(
p);let coins=this.settings.unlocked?0:levelCoins(b)-levelCoins(a),up=(tries=0)=>{this.gone||p.dead||tries>40||(p.held||p.air||p.busy==="secret"||p.busy==="moment"?setTimeout(()=>up(
tries+1),1500):p.growUp(b,coins))};setTimeout(up,1500)}ball(pet=this.pets[0]){this.touched=now(),this.toy?(this.toy.remove(),this.toy=null):pet&&(pet.roof&&pet.go(()=>pet.down()),this.
toy=new Ball(this,pet))}quake(from,force=1,asked=!1,on2=from.key){if(this.still)return;if(this.lands({on:on2,force}),this.settings.shake){let px=1.5+10.5*force;this.quakes({on:on2,
force})?.animate([0,px,-px*.6,px*.35,-px*.2,0].map(y=>({transform:`translateY(${y}px)`})),{duration:340})}let reach3=160+640*force,felt=(x,y)=>force*Math.max(0,1-Math.max(0,Math.hypot(
x-from.x,y-from.y)-from.half)/reach3),yOf=key=>this.surface(key)?.y??from.y;for(let t of this.things.set){let k=t.by?0:felt(t.x,yOf(t.surface));k<.02||(t.alt=Math.max(1,t.alt),t.v=
-(Math.min(260,520*k)+260*k*Math.random()),k>.3&&(t.vx=Math.sign(t.x-from.x||1)*160*k))}for(let l of this.littles){let k=felt(l.x,yOf(l.surface));!l.lift&&!l.leaving&&k>.02&&l.hop(
16+26*k)}if(this.toy&&!this.toy.held){let k=felt(this.toy.x,yOf(this.toy.surface));this.toy.vy=-500*k,this.toy.vx+=Math.sign(this.toy.x-from.x||1)*260*k}let weight=p=>p.pack.heavy||
0,thrown=0;for(let p of this.pets){if(p===from||p.held||p.air||p.silent||p.roof||p.sink||p.side||p.flat<1||weight(p)>weight(from)||from.cast&&p.cast===from.cast)continue;let k=felt(
p.x,p.y)*(1-.6*weight(p));if(k<.01)continue;if(k<.08||k<.25&&p.busy){p.wobble(k);continue}!thrown&&!asked&&this.sounds.effect("thump",{x:from.x,loud:1,pitch:.6,asked:from.answers}),
setTimeout(()=>this.gone||this.sounds.effect("squeak",{by:p,loud:.8}),120+130*thrown++);let slept=p.asleep,away2=k<.3?50*k:60+260*k;p.go(async()=>{await p.fall(Math.sign(p.x-from.x||
1)*away2,-Math.min(380,160+900*k)-420*k,!1),slept&&await p.act("waking",{rate:1.3}),await p.back()},"thrown")}}menu(p,keys2=!1){!this.onMenu(p.id,keys2)&&!p.friend&&this.onPanel(p.
id)}meet(){let l=this.pets.filter(p=>!p.busy&&!p.roof&&p.status==="idle").slice(0,2).sort((a2,b2)=>a2.x-b2.x),[a,b]=l;if(!b||a.key!==b.key)return;let mid=(a.x+b.x)/2,gap=(a.half+b.
half)*.6+8,there=0;l.forEach((p,i)=>p.go(async()=>{await p.walk(mid+(i?gap:-gap)),there++;for(let n=0;there<2&&n<80;n++)await p.wait(100);p.dir=i?-1:1;for(let n=0;n<2;n++)await p.act(
"meet");await p.walk(p.free(p.homeX()))}))}safely(f,pet){try{f()}catch(e){let what2=String(e?.message||e);if(this.told.has(what2)||(this.told.add(what2),(globalThis.reportError||console.
error)(e)),!pet||pet.parting||pet.held||this.last-(pet.tripped||-5e3)<5e3)return;pet.tripped=this.last,Promise.resolve(pet.go(()=>pet.back())).catch(()=>{})}}step(t){let past=Math.
max(0,(t-this.last)/1e3),dt=Math.min(.05,past);if(this.last=t,this.safely(()=>this.sounds.obey()),document.hidden)return;this.pets.length&&this.odds.step(Math.min(1,past))&&this.store();
let look2=this.settings.eyes&&t-this.touched<4e3?this.look:null;this.safely(()=>this.slide()),this.safely(()=>this.nest.ride());for(let p of[...this.pets,...this.parting])this.safely(
()=>p.step(t,dt,look2),p);this.safely(()=>order(this.pets)),this.safely(()=>this.nest.step(dt)),this.safely(()=>this.crew.step(t)),this.safely(()=>this.together.step(t));for(let l of[
...this.littles])this.safely(()=>l.step(t));this.safely(()=>this.snailpost.step(t)),this.safely(()=>this.toy?.step(dt,t)),this.safely(()=>this.things.step(dt)),this.safely(()=>this.
tag.step(t)),this.safely(()=>this.water?.step(dt));let part3=this.unit*density()%1,between2=part3>.01&&part3<.99;if((between2||this.between)&&sharpen(this.layer),this.between=between2,
t-this.thought<300)return;this.thought=t,this.yield();for(let p of this.pets)this.safely(()=>p.think(t),p);this.safely(()=>this.manners.step()),this.safely(()=>this.company.step(t)),
this.ask(),this.safely(()=>this.post.step(t)),this.safely(()=>this.snailpost.think(t)),this.settings.tidy&&this.things.old(this.settings.tidy*6e4);let hidden=this.mode()==="hidden";
hidden!==this.layer.classList.contains("pxm-hidden")&&(this.layer.classList.toggle("pxm-hidden",hidden),this.sync())}dispose(){this.water?.end(),this.sounds.close(),this.snailpost.
clear();for(let t of[...this.things.meals])this.things.lift(t);this.gone=!0,clearTimeout(this.dozes),cancelAnimationFrame(this.raf);for(let f of this.offs)f();for(let p of[...this.
pets,...this.parting])p.remove();this.layer.replaceChildren()}};var SLOW=45e3,same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);function createMascots({packs:packs3,places:places2,key="pixel-mascots",defaults={},t,line:line4,homeSide,onOpen,onPanel,
onMenu,still:still2,quakes,lands,screens,heard:heard2,naps,glides,snail:snail2=null,emojis=!1,starter=!1,cast:cast2=[]}){packs3=[...packs3];for(let p of packs3)treasures(p);places2=
[...places2],defaults={...defaults,...defaults.places&&{places:[...defaults.places]}};let home=()=>packs3.filter(p=>!p.custom),moved3=()=>home().filter(p=>s.met.includes(p.id)).length,
ears2=new Set,rules={ids:packs3.map(p=>p.id),places:places2.map(p=>p.id),fresh:places2.filter(p=>p.fresh).map(p=>p.id),defaults},read4=k=>{try{return JSON.parse(localStorage.getItem(
`${key}.${k}`))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(`${key}.${k}`,JSON.stringify(v))}catch{}},save0=cleanSave(read4("save"),packs3);snail2&&(save0.snail||=cleanSnail(),
topUp(save0,coinsOf(save0)));let remote=null,alone=null,soon=0,slow=0,dirty=!1,s={packs:packs3,places:places2,open:null,tab:"care",offered:null,newest:!1,world:null,writable:!0,settings:null,
save:save0,subscribe:fn2=>(ears2.add(fn2),()=>ears2.delete(fn2)),tell:()=>{for(let fn2 of[...ears2])fn2()},get met(){return starter&&!s.settings.unlocked?packs3.filter(p=>p.custom||
s.save.met.includes(p.id)).map(p=>p.id):rules.ids},get room(){return moved3()<Math.min(home().length,roomFor(s.save))},get roomPrice(){return moved3()>=home().length?null:s.room?0:
MASCOT_PRICE},get coins(){return coinsOf(s.save)},get snail(){if(!snail2||!s.settings.snail)return null;let way=wayTo(s.save.snail,dayOf(new Date));return{...way?{...way,done:!1}:{
k:0,ready:!1,left:0,done:!0},had:s.save.snail.all,next:nextAt(packs3,s.save)}},priceOf:x=>priceOf(x,!!snail2),owns(id3,kind2,what2){let x=s.pack(id3)[kind2].find(y=>y.id===what2);return!!x&&
bought(kind2,x,s.save.pets[id3],s.settings)},buy(id3,kind2,what2){let x=KINDS.includes(kind2)&&s.pack(id3)?.[kind2].find(y=>y.id===what2);return!x||x.reward||!s.writable||s.owns(id3,
kind2,what2)||s.priceOf(x)>s.coins?!1:(s.edit(v=>{v.pets[id3].bought[keyOf(kind2,what2)]=s.priceOf(x)}),s.push(),!0)},emojis(id3){let own3=s.save.pets[id3];return emojis&&own3?emojisOf(
id3).map(x=>({...x,open:hasEmoji(x,own3,s.settings)})):[]},buyEmoji(id3,what2){let x=s.emojis(id3).find(y=>y.id===what2);return!x||x.open||!x.price||!s.writable||x.price>s.coins?!1:
(s.edit(v=>{v.pets[id3].bought[keyOf("emojis",what2)]=x.price}),s.push(),!0)},backs(id3){let{unlocked}=s.settings,paid2=s.save.purse.trips;return backsOf(s.pack(id3)).map(x=>({...x,
open:x.reward?s.save.awards.includes(x.reward):x.kind!=="trip"||unlocked||x.id in paid2||!s.priceOf(x)}))},scene(id3){let l=s.backs(id3);return l.find(x=>x.id===s.save.pets[id3].back&&
x.open)||l[0]},back(id3,back3){return!s.writable||!s.backs(id3).some(x=>x.id===back3&&x.open)?!1:(s.edit(v=>{v.pets[id3].back=back3}),!0)},travel(id3){let x=TRIPS.find(y=>y.id===id3);
return!x||!s.writable||s.settings.unlocked||id3 in s.save.purse.trips||s.priceOf(x)>s.coins?!1:(s.edit(v=>{v.purse.trips[id3]=s.priceOf(x)}),s.push(),!0)},award(id3){if(!isAward(id3)||
s.save.awards.includes(id3))return!1;let got=new Map;s.edit(v=>{v.awards.push(id3);for(let p2 of packs3)got.set(p2.id,rewards(p2,v.pets[p2.id],v.awards))}),s.push();let p=s.world?.
pets.find(q=>got.get(q.id)?.length);return p&&s.world.news(p,t("rewardNew",{what:got.get(p.id).map(x=>x.name).join(", ")}),"looks"),[...got.values()].some(l=>l.length)},get tipped(){
return s.save.awards.includes("tip")},thank(){if(s.tipped)return!1;s.award("tip");for(let p of packs3){let best=p.wear.find(x=>x.reward==="tip");best&&s.met.includes(p.id)&&s.wear(
p.id,best.id)}for(let p of s.world?.pets||[])!p.gone&&!p.held&&p.go(async()=>{await p.down(),await p.act("party")});return!0},get next(){return moved3()<home().length?{n:levelsOf(s.
save),of:roomAt(Math.max(1,moved3()))}:null},choose(id3){let price2=s.roomPrice;price2===null||price2>s.coins||s.met.includes(id3)||!s.pack(id3)||(s.edit(v=>{price2&&(v.purse.rooms[id3]=
price2),v.met.push(id3)}),s.set({pets:[...s.settings.pets,id3]}),s.hello(id3),today(),s.push())},set(change2){let later2=(k,known6)=>[...change2[k]||s.settings[k],...wish[k].filter(
id3=>!known6.includes(id3))];"ears"in change2&&(change2={...change2,ownEars:!0}),wish=cleanSettings({...wish,...change2,pets:later2("pets",rules.ids),places:later2("places",rules.places)},
rules),write("settings",wish),remote?.write("settings",wish),fit(),s.settings.sound||alone?.close(),("sound"in change2||"volume"in change2||"ears"in change2)&&s.world?.sounds.sample(),
s.open&&!s.settings.pets.includes(s.open)&&(s.open=s.settings.pets[0]||s.open),s.tell()},hello(id3){let w=s.world;w||(alone||=new Sounds({get settings(){return s.settings},calm:()=>quietMode(
s.settings)!=="off",pets:[],packs:packs3})),(w?.sounds||alone).hello(s.pack(id3))},add(pack,out=!1){let old=s.pack(pack.id);if(old&&!old.custom)return!1;old&&lift(pack.id),packs3.push(
pack),rules.ids.push(pack.id),addons.fit(pack);let known6=cleanSave(s.save,packs3);return s.save.pets[pack.id]=known6.pets[pack.id],delete s.save.away[pack.id],s.world?.know(),out&&
!wish.pets.includes(pack.id)?s.set({pets:[...s.settings.pets,pack.id]}):(fit(),s.tell()),today(),!0},remove(id3,gone=!0){s.pack(id3)?.custom&&(lift(id3),gone&&(wish={...wish,pets:wish.
pets.filter(x=>x!==id3)},write("settings",wish),remote?.write("settings",wish),s.keep()),fit(),s.open===id3&&(s.open=s.settings.pets[0]||null),s.tell())},mute(pet,secret,off2=!0){let k=`${pet}\
:${secret}`,l=s.settings.muted.filter(x=>x!==k);s.set({muted:off2?[...l,k]:l})},restart(id3){let blank=cleanSave(null,packs3);s.edit(v=>{id3||(v.away={}),id3||(v.purse={...blank.purse,
day:v.purse.day,lucky:v.purse.lucky});for(let p of packs3)(!id3||p.id===id3)&&(v.pets[p.id]={...blank.pets[p.id],name:v.pets[p.id].name,again:v.pets[p.id].again+1,bare:dayOf(new Date)});
for(let k of Object.keys(v.bonds))(!id3||k.split("|").includes(id3))&&delete v.bonds[k];for(let p of packs3)rewards(p,v.pets[p.id],v.awards);v.purse.made+=Math.max(0,-purse(v))});for(let p of s.
world?.pets||[])(!id3||p.id===id3)&&p.renew();starter&&!id3&&(s.save.met=[],s.save.anew++,dirty=!0,fit(),s.tell()),s.push()},reset(){let{pets,rival,post}=s.settings;s.set({...cleanSettings(
{},rules),pets,rival,post})},offer(news){let x=news&&{...news,key:news.version||news.key};same(x,s.offered)&&s.newest===!x||(s.newest=!x,s.offered=x,s.tell())},get newer(){let x=s.
settings.updates?s.offered:null;return x&&{...x,hid:about2(x).hid}},dismiss(){s.set({post:{...about2(s.offered),done:!0,hid:!0}})},edit(fn2){fn2(s.save);for(let p of s.world?.pets||
[])p.dressUp();s.keep(),s.tell()},keep(){dirty=!0,soon||=setTimeout(()=>{soon=0,write("save",s.save),s.tell()},400),slow||=setTimeout(()=>{slow=0,s.push()},SLOW)},push(){dirty&&(write(
"save",s.save),remote&&(dirty=!1,remote.write("save",s.save)))},pet:id3=>s.world?.pets.find(p=>p.id===id3),pack:id3=>packs3.find(p=>p.id===id3),wears:p=>wearing(p,s.save.pets[p.id],
s.settings),nameOf:id3=>s.save.pets[id3].name||s.pack(id3).name,show(id3,tab){s.open=id3,tab&&(s.tab=tab),s.tell()},putOn(id3,piece3){let p=s.pack(id3);s.wear(id3,putOn(p,s.wears(p),
piece3))},isOn:(id3,piece3)=>isOn(s.pack(id3),s.wears(s.pack(id3)),piece3),wear(id3,wear){s.edit(v=>{v.pets[id3].wear=wear});let p=s.pet(id3);if(p)for(let x of pieces(wear))s.world.
count(p,"wear:"+x)},colour(id3,colour3){s.edit(v=>{v.pets[id3].colour=colour3});let p=s.pet(id3);p&&s.world.count(p,"colour:"+colour3)},goHome(){s.edit(v=>{for(let p of Object.values(
v.pets))p.at=null,p.place=""});for(let p of s.world?.pets||[])if(!p.held){let f=p.fallback();p.go(()=>p.jump(f,p.free(p.homeX(f),f)))}},mount(layer2){layer2.classList.add("pxm-laye\
r"),alone?.close(),alone=null;let w=s.world=new World({layer:layer2,packs:packs3,cast:cast2,places:places2,settings:s.settings,save:s.save,t,line:line4,homeSide,still:still2,onOpen,
onSave:s.keep,onLevel:p=>{starter&&s.room&&w.news(p,t("room"),"care")},onPanel:(id3,tab)=>{onPanel?.(id3,tab)||s.show(id3,tab)},onMenu,quakes,lands,screens,heard:heard2,avoid:addons.
avoid,mail,naps,glides,parcels});today();let day2=setInterval(today,6e5),go=()=>{w.pets.length&&w.odds.pause()&&(dirty=!0),s.push()},leave=()=>{document.visibilityState==="hidden"&&
go()};return addEventListener("storage",other2),addEventListener("pagehide",go),document.addEventListener("visibilitychange",leave),s.tell(),()=>{clearInterval(day2),removeEventListener(
"storage",other2),removeEventListener("pagehide",go),document.removeEventListener("visibilitychange",leave),clearTimeout(soon),clearTimeout(slow),soon=slow=0,go(),w.dispose(),s.world===
w&&(s.world=null)}},link(r){remote=r},get addons(){return addons.list},extend:d=>addons.extend(d),retune(){wish=cleanSettings(wish,rules),fit(),s.tell()},receive(kind2,value){if(kind2===
"settings"){let next=cleanSettings(value,rules);if(same(next,wish))return;wish=next,write("settings",next),fit()}else{let other3=cleanSave(value,packs3);snail2&&(other3.snail||=cleanSnail(),
topUp(other3,coinsOf(other3)));let next=mergeSaves(s.save,other3,packs3);if(same(next,s.save))return;for(let p of packs3)s.save.pets[p.id]=next.pets[p.id];s.save.met=next.met,s.save.
awards=next.awards,s.save.anew=next.anew,s.save.bonds=next.bonds,s.save.purse=next.purse,next.pace&&(s.save.pace=next.pace),next.snail&&(s.save.snail=next.snail),s.save.away=next.away,
fit()}s.tell()}},about2=({key:v})=>s.settings.post?.v===v?s.settings.post:{v,at:0,done:!1,hid:!1},mail={due(){let x=s.settings.updates&&s.writable&&s.offered,p=x&&about2(x);return x&&
!p.done&&!p.hid&&(!p.at||Date.now()-p.at<DAY)?x:null},brought(){let p=about2(s.offered);p.at||s.set({post:{...p,at:Date.now()}})},opened(){s.set({post:{...about2(s.offered),done:!0,
hid:!1}})}},parcels=snail2&&{runsOn:snail2.runsOn,hush:snail2.hush||(()=>!1),due:()=>s.snail?.done?null:s.snail,gather(sec){let had=s.save.snail.since;gather(s.save.snail,sec,dayOf(
new Date)),s.keep(),s.save.snail.since!==had&&s.push()},open(who2){let{save,settings}=s,out=pick(s.world.family.map(p=>p.pack),save,settings,Math.random,emojis),date=dayOf(new Date),
day2=save.snail.since||date;if(used(save.snail,date,out.award?null:!!out.find)&&!settings.unlocked&&save.purse.day<day2&&(out.coins++,Object.assign(save.purse,{day:day2,lucky:0})),
save.purse.found+=out.coins,out.award){save.awards.push(out.award);for(let p of packs3)for(let x of rewards(p,save.pets[p.id],save.awards))p.foods.includes(x)&&(save.pets[p.id].snacks[x.
id]=Math.max(1,save.pets[p.id].snacks[x.id]||0))}else out.find&&owned(save,out.find);let pet=who2(out.find?.pack);return out.snacks=Array.from({length:out.snacks},()=>{let f=s.world.
treat(pet);return s.world.snack(pet,f),f}),out.coins&&s.world.count(pet,"coin"),s.keep(),s.push(),s.tell(),{...out,pet}},look({pack,kind:kind2,thing}){let own3=s.save.pets[pack.id],
wear=wearing(pack,own3,s.settings);return kind2==="wear"?[putOn(pack,wear,thing.id),coloured(pack,own3,s.settings)]:kind2==="colours"&&!pieces(wear).some(x=>pack.slots?.full?.includes(
x))?[wear,thing.id]:null},wear({pack,kind:kind2,thing}){kind2==="colours"?s.colour(pack.id,thing.id):s.putOn(pack.id,thing.id)}},lift=id3=>{let pack=s.pack(id3);s.save.away[id3]={...s.
save.pets[id3],here:!1},s.world?.apply({...s.settings,pets:s.settings.pets.filter(x=>x!==id3)}),packs3.splice(packs3.indexOf(pack),1),addons.strip(pack),rules.ids.splice(rules.ids.
indexOf(id3),1),delete s.save.pets[id3],s.world?.know()},today=()=>{let w=s.world,date=dayOf(new Date);if(w){for(let p of w.pets)greet(p.own)&&w.check(p);if(!s.settings.unlocked){for(let id3 of s.
met){let l=gifts(s.pack(id3),s.save.pets[id3]);if(!l.length)continue;w.store();let p=s.pet(id3);p&&w.news(p,t("seasonNew",{what:l.slice(0,3).map(x=>x.name).join(", ")+(l.length>3?"\
 …":"")}),"looks")}for(let p of w.pets)p.dressUp();s.save.purse.day===date||!w.pets.length||s.snail||(Object.assign(s.save.purse,{day:date,lucky:0}),w.coin(w.family[Math.floor(Math.
random()*w.family.length)],t("coinToday")))}}},wish=cleanSettings(read4("settings"),rules),addons=createAddons({store:s,places:places2,rules}),fit=()=>{addons.tune(wish.without)&&(wish=
cleanSettings(wish,rules)),s.settings=wish;let l=wish.places.filter(id3=>rules.places.includes(id3));s.settings={...wish,pets:wish.pets.filter(id3=>s.met.includes(id3)),places:l.length?
l:rules.places.slice(0,1)},s.world?.apply(s.settings)};fit();let other2=e=>{for(let k of["save","settings"])e.key===`${key}.${k}`&&e.newValue&&s.receive(k,read4(k))};return s}var WORDS3={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A c\
oin",coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",snailParcel:"A bundle from the snail post: open it",snailHere:"The snail post!",snailBrought:"\
From the snail post: {what}",snailKept:"New among the outfits: {what}. Click here to put it on.",seasonNew:"New for the season: {what}",rewardNew:"A present for you: {what}",coins:"\
Coins: {n}",coinsHelp:"Every new level brings a coin, and so does the first bundle of the snail post each day. The rarer something is, the more it costs. Season clothes are free on\
ce their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",shortOne:"1 coin short",free_newyear:"Free at New Year",free_valentine:"Free on Valentine's",
free_spring:"Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"Free at Chris\
tmas",free_winter:"Free in winter",needsYou:"A chat needs you",needsYouIn:"“{name}” needs you",doneIn:"“{name}” is done",failedIn:"“{name}” ran into a problem",open:"Op\
en {name}'s panel",ball:"Ball",ballTip:"Drag it to throw it",thingTip:`Brought by {name}
Click to use, right-click to remove`,nestIn:"Click: {name} gets in",nestOut:"Click: {name} gets out",nestBack:"Click: {name} takes it back",nestPack:"Right-click: {name} packs it a\
way",nestDrag:"Drag: put it somewhere else",version:"Version {v}",parcelNew:"A new version",parcelTip:"Click to unpack, right-click to remove",newer:"Version {v} is here",newerNew:"\
A new version is here",whatsNew:"What is new",update:"Update",download:"Download",dismiss:"Hide this until the next version",newest:"This is the newest one.",updates:"Tell me about\
 new versions",updatesHelp:"Once a day {who} is asked for the newest version. Nothing about you is sent.",care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",about:"About",
close:"Close",name:"Name",rename:"Click to give it another name",levelLine:"Level {n}, {pct}% to the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Fini\
shed answers earn more",snackNew:"Answers will earn these too",left:"{n} left",atLevel:"Level {n}",fromLevel:"Not found yet, from level {n}",notYet:"Not found yet",with:"With {name\
}",poke:"Tickle {name}",playBall:"Play ball",ballAway:"Put the ball away",bring:"Bring me something",trick:"Show a trick",room:"There is room for one more!",first:"Who moves in fir\
st?",firstHelp:"The others follow later, once you know each other better.",more:"Somebody new can move in",moreHelp:"There is room for one more. Pick who comes next.",moreDo:"Choos\
e",sooner:"Somebody new",soonerHelp:"Somebody new moves in for free when your mascots have {of} levels together. Now: {n}. Or right away, for coins.",on:"Show mascots",onHelp:"All \
of them at once. Levels and finds stay",away:"Nobody is out, and nothing runs. This switch is also on the Plugins page, under Pixel mascots.",whoHelp:"Click one to let it in or sen\
d it out for a while.",free:"Free",take:"Take {name}",later:"Later",rival:"Claude Style's own mascot",rivalHelp:"The little one the Claude Style plugin puts on the message box.",rivalAsk:"\
One mascot too many?",rivalWhy:"Claude Style also puts a mascot on the message box, right where yours like to be. You can change this later in our settings.",rivalOff:"Turn off Cla\
ude Style's",rivalKeep:"Keep both",everybody:"All together",surprise:"Surprise me",kind_games:"Games",kind_cosy:"Cosy",kind_pranks:"Pranks",kind_yours:"Your own",all_party:"Have a \
party",all_heroes:"Heroes, assemble",all_race:"Run a race",all_snow:"Snowball fight",all_chase:"Chase somebody",all_wake:"Wake a sleeper",all_fish:"Steal a fish",all_ice:"Slide on \
the ice",all_lullaby:"Sing a lullaby",all_tower:"Build a tower",all_campfire:"Light a campfire",all_fountain:"Ride the fountain",all_bath:"Share a hot bath",all_ride:"Give a ride",
all_hat:"Swap a hat",all_tongue:"Snatch a snack",all_revenge:"Get even",all_peck:"Set the bird on somebody",all_nest:"Move into a hat",all_squatter:"Take over a nest",all_spell:"En\
chant a snack",all_setfree:"Let the fish go",all_morning:"Say good morning",all_hatjet:"Juggle a hat",all_hide:"Hide and seek",all_goal:"Play football",all_copy:"Copycat",all_band:"\
Start a band",all_listen:"Listen to music",all_housecall:"Visit the small house",all_carol:"Sing a carol",all_story:"Tell a scary story",all_photo:"Take a group photo",all_yawn:"Pa\
ss on a yawn",all_share:"Share something",all_sit:"Sit together",all_huff:"Have a sulk",all_block:"Stand in the way",all_unplug:"Pull the plug",all_soak:"Rain on somebody",all_shock:"\
Give a small shock",all_behind:"Tap and hide",all_shove:"Shove somebody along",all_steal:"Steal the show",all_court:"Spend a day at court",all_dragon:"Meet the dragon",all_standoff:"\
Have a slow duel",all_bathhouse:"Open the bath",all_pile:"Climb on each other",all_tilt:"Hold a joust",all_vee:"Fly in formation",all_heist:"Pull off a heist",all_wall:"Build a wal\
l",all_shimmer:"Pass a colour on",all_street:"Light up the street",all_tempest:"Make a real storm",all_fountains:"Put on a fountain show",all_taller:"Tell tall tales",friendsWith:"\
Friends with {names}.",rivalsWith:"Not on speaking terms with {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what they do together.",hush:"Quiet for now, they\
 only peek over the edge",unhush:"End quiet",stats:"Fed {fed} times, played {played} times, days in a row: {days}.",peckish:"Could eat something.",content:"Well fed.",secrets:"Secr\
ets",secretsHelp:"They happen by themselves, or when you do something clever. The switch says whether one may play by itself.",secretsNone:"They happen by themselves, or when you d\
o something clever. Here is a hint for each.",toGo:"{n} to go",allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"Show {name} again",
achievements:"Achievements",achievementsHelp:"Every one is a medal. Most start in bronze and go on to silver and gold.",medal_none:"Not earned yet",medal_bronze:"Bronze",medal_silver:"\
Silver",medal_gold:"Gold",reached:"Reached",progressOf:"{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {name}",tryStop:"Take off",sealed:"A thank-you for a tip",sealedTip:"Tip",sealedGo:"\
Read their letter",wearsNow:"Wears: {what}",tryHelp:"Click something to try it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"Comm\
on",rarity_uncommon:"Uncommon",rarity_rare:"Rare",rarity_epic:"Epic",rarity_legendary:"Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"C\
olours",backs:"Backgrounds",backLook:"Look at {name}",backNow:"Background: {what}",backHelp:"It is behind them here. Each mascot has its own.",backTrip:"A trip is paid for once, an\
d then all of them can go.",backStop:"Go back",back_cave:NAMES.cave,back_rainforest:NAMES.rainforest,back_spring:NAMES.spring,back_pond:NAMES.pond,back_harbour:NAMES.harbour,back_site:NAMES.
site,back_clouds:NAMES.clouds,back_street:NAMES.street,back_room:NAMES.room,back_meadow:NAMES.meadow,back_beach:NAMES.beach,back_city:NAMES.city,back_desert:NAMES.desert,back_woods:NAMES.
woods,back_cabin:NAMES.cabin,back_seafloor:NAMES.seafloor,back_moon:NAMES.moon,back_throne:NAMES.throne,hiddenNow:"Quiet mode is hiding them right now.",group_who:"Mascots",group_where:"\
Places",group_does:"Behaviour",group_sound:"Sound",group_progress:"Progress",group_app:"App",sWho:"Who is here",sCredits:"Credits",sTips:"Leave a tip",letterTo:"Dear you,",letter:"\
we live here for free, and that stays so. DumiFlex draws us, builds our toys and cleans up after Gus. If you like having us around, a tip makes all of us very proud.",letterFrom:"F\
rom all of us",tipAsk:"Did you leave one? Then we dress up for you.",tipped:"I left a tip",tipThanks:"Thank you! We put on our finest: a royal costume for each of us, under Outfits\
.",website:"Website",problem:"Report a problem",impressum:"Impressum",sOwn:"Your own mascots",ownHelp:"Add one that somebody made, or make one yourself: a picture with a few animat\
ions and a list of what it can do. No programming.",ownAdd:"Add a mascot",ownDrop:"or drop its file here: a .mascot, a Codex pet, or a sheet from Aseprite with its JSON",ownGuide:"\
How to make one",ownLooking:"Looking at it...",ownBy:"by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"From Aseprite",ownHas:"Drawn: {n} animations. The rest is played\
 with those.",ownHasOne:"Drawn: 1 animation. The rest is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",ownN_things:"things",ownN_foods:"snacks",ownN_secrets:"secr\
ets",ownN_scenes:"scenes with the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"Walking",ownShow_writing:"Working",ownShow_waiting:"Needs y\
ou",ownShow_done:"Finished",ownShow_failed:"Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {name} move in",ownInstead:"Replace {name}",ownInsteadHelp:"{na\
me} is here already. The new one keeps its level, snacks and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",ownBadHelp:"Fix this in the file, then drop it here aga\
in:",ownTips:"It works. Something could be better:",ownMore:"And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"Kept in this browser only. Save it as a file to use it s\
omewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name} as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Remove {name}? Its level and secrets are kept in case it \
comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"Keep it",ownBroken:"{file} is kept, but can’t be used:",sSound:"Sound",soundOn:"Turn sound on",soundOff:"Turn sound of\
f",sound:"Volume",soundHelp:"How loud all of them are. All the way down is off, and they make no sound while you type or in quiet mode.",ears:"Stereo or single",earsHelp:"Stereo co\
mes from the side they are on. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"Volume",size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"\
Medium",size_large:"Large",size_huge:"Huge",places:"Where they may go",place_box:"Message box",place_floor:"Bottom of the window",place_sidebar:"Sidebar",place_chat:"Your messages \
in the chat",place_cards:"Cards on the start page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"Under the title bar and the cards beside the chat (only tho\
se who can hang)",placesHelp:"Click where they may go. Messages and the start page are for those who fly, but you can put anybody there.",lastPlace:"They need at least one place",map_box:"\
Message box",map_floor:"Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"Beside the chat",map_ceiling:"Title bar",wander:"How much \
they wander",wander_none:"Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",side_auto:"Automatic",side_left:"Left",side_middle:"Middle",
side_right:"Right",sideHelp:"Drag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascots together.",shake:"Shake the window too when something heav\
y lands",shakeHelp:"The mascots are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"A small window",panelHelp:"Without an open chat\
 there is no sidebar, so it opens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up after",helpers:"Helpers for subagents",min:"{n\
} min",never:"Never",surprisesOften:"Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",surprises_often:"Often",quiet:"Quiet mode",quiet_off:"\
Off",quiet_calm:"Sit still",quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet hours",quietHoursHelp:"They peek over the edge betwee\
n these times.",from:"From",to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",company:"Keep me company while I type",through:"Clicks go through them",throughHelp:"You can\
 still open this from Plugins.",season:"Dress for the season",unlocked:"Open everything now",unlockedHelp:"Every mascot, outfit, colour and snack",snail:"Snail post",snailHelp:"Whi\
le you work, a snail brings a bundle, at most twice a day. The first one of a day has your coin of the day in it.",snailLeft:"The next bundle is {n} active minutes away.",snailReady:"\
A bundle is waiting to be opened.",snailDone:"That was all for today. The snail sets out again tomorrow.",snailNext:"Bundle {next} has something in it that can’t be bought. You hav\
e had {had}.",snailOdds:"Always {a} to {b} snacks. On top: coins {coins} %, common {common} %, uncommon {uncommon} %, rare {rare} %, epic {epic} %, legendary {legendary} %. Nothing\
 comes twice, and at least one bundle in {sure} has something to keep.",hunger:"Get peckish now and then",earn:"Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"\
Back to how they came. Mascots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes level, snacks, outfits, secrets and achievements. Names and settings stay. S\
tarting over with all of them also empties the purse and lets you choose your first one again.",againAll:"All of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"\
Start over with every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with\
 {owner}.",inspiredBy:"Some of {name}'s tricks are inspired by {what}. Not affiliated with them.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"\
All credits",fromPlugin:"From the plugin {name}",addons:"From other plugins",addonsHelp:"Switch one off and nothing of it is here. What you bought is kept.",addonTells:"Tells them \
what is going on.",brings_places:"places",brings_outfits:"outfits",brings_colours:"colours",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody\
 back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS3[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");function snailLine(way,{odds,snacks:[a,b],sure}){let minutes2=way&&Math.max(1,Math.ceil(way.left/60)),
now2=way&&(way.ready?say("snailReady"):way.done?say("snailDone"):say("snailLeft",{n:minutes2}));return[say("snailHelp"),now2,way?.next&&say("snailNext",way),say("snailOdds",{a,b,sure,
...odds,coins:odds.coin+odds.coins})].filter(Boolean).join(" ")}var plain2=(_,v)=>{if(typeof v=="function")throw new TypeError("no name");return v};var drawer=new Map,WANDERS={cobble:["marshmallow"],moby:["shower","ponder","rush","proud","sulk","shaken"]},late2=new Set,thrift={every:1,together:1,spent:0,walked:0,due:null,turn(together){
Object.assign(thrift,{together:Math.max(1,together),spent:0,walked:0,due:null});for(let me of late2)if(late2.delete(me),performance.now()-me.asked<GONE)return void(thrift.due=me)}},
TURN2=8,SAVED=250,GONE=200,purse2=SAVED,counted=performance.now(),left=()=>{let t=performance.now();return purse2=Math.min(SAVED,purse2+(t-counted)/2),counted=t,purse2},asking=room2=>{
let watched2={asked:!1};return room2.forEach((v,i)=>Object.defineProperty(watched2,i,{get:()=>(watched2.asked=!0,v)})),watched2},ASKS=Symbol("it depends on the room");function reuse(pack){
let had=null,next=0,runs4=o=>"cycles"in o&&!o.steady,rough2=new Map([[pack.moves?.fly?.id,12],[pack.moves?.walk?.id,24],[pack.states?.idle?.[0],24],[pack.hang?.states?.idle?.[0],24]]),
me={asked:0},ways2=new Set([...Object.values(pack.moves||{}),pack.hang?.walk].map(m=>m?.id)),waits=(id3,o)=>!runs4(o)||had?.id!==id3||(me.asked=performance.now(),thrift.due===me||ways2.
has(id3)&&thrift.walked<=TURN2||thrift.spent<=TURN2&&(left()>0||me.asked>=next))?!1:(late2.add(me),!0),make2=(id3,f,o)=>{runs4(o)&&late2.delete(me);let t0=performance.now(),px=draw3(
id3,f,o),t1=performance.now();return left(),purse2-=t1-t0,thrift[ways2.has(id3)?"walked":"spent"]+=t1-t0,runs4(o)&&(next=t1+(t1-t0)*(2*thrift.together-1)),px},keep2=(id3,o,px)=>(runs4(
o)&&(had={id:id3,px}),px),{draw:draw3}=pack,rounds=new Map,round5=id3=>{let r=rounds.get(id3);return r||rounds.set(id3,r={into:pack.intro(id3),out:pack.outro(id3),same:[pack.moves?.
walk?.id,pack.hang?.walk?.id].includes(id3)&&!pack.intro(id3),loop:WANDERS[pack.id]?.includes(id3)?0:pack.total(id3,2)-pack.total(id3,1)}),r};return{...pack,draw(id3,f,o={}){if(o.from||
!pack.anims[id3])return waits(id3,o)?had.px:keep2(id3,o,make2(id3,f,o));let{into,out,loop:loop2,same:same3}=round5(id3),{cycles,room:room2,...look2}=o,end=pack.total(id3,cycles||1)-
out,middle2=loop2>0&&f>=(same3?0:into+loop2)&&f<end-loop2,now2=middle2?into+loop2+(f-into)%loop2:f,few=runs4(o)?thrift.every:!o.steady&&rough2.get(id3)||1,at4=now2-now2%few,key;try{
key=`${pack.id} ${id3} ${at4} ${middle2?"":cycles} ${JSON.stringify(look2,plain2)}`}catch{return keep2(id3,o,make2(id3,f,o))}let there=k=>{let px2=drawer.get(k);return px2&&(drawer.
delete(k),drawer.set(k,px2)),px2},px=there(key);if(px===ASKS&&(px=there(key+=` ${room2}`)),!px){if(waits(id3,o))return had.px;let watched2=room2&&asking(room2);for(px=make2(id3,f-(now2-
at4),watched2?{...o,room:watched2}:o),watched2?.asked&&!key.endsWith(` ${room2}`)&&(drawer.set(key,ASKS),key+=` ${room2}`),drawer.set(key,px);drawer.size>700;)drawer.delete(drawer.
keys().next().value)}return keep2(id3,o,px)}}}var colourOf=text4=>{let m=/#[0-9a-f]{3,8}\b/i.exec(text4||"");return m?m[0].length<6?"#"+[...m[0].slice(1)].map(x=>x+x).join(""):m[0]:null};function inset(text4,w,h){let v=/inset\(([^)]*)\)/.
exec(text4||"");if(!v)return null;let n=v[1].trim().split(/\s+/).map(parseFloat),[t,r=t,b=t,l=r]=n;return[l,t,w-r,h-b]}function scene(t){let out=[],go=(e,m,o,z)=>{let s=e.style;if(s.
visibility==="hidden"||s.display==="none")return;let k=o*e.opacity(t)*(e.names.has("pxm-art")&&e.parentElement.names.has("pxm-yield")?.3:1),M=times(m,e.matrix());if(k<.02)return;if(e.
names.has("pxm-more")){e.parentElement.names.has("pxm-near")&&out.push({kind:"dots",x:M[4]+4,y:M[5]+4,size:dots(e),z});return}if(e.names.has("pxm-hit"))return;let w=e.offsetWidth,h=e.
offsetHeight;if(e.names.has("pxm-say"))out.push({kind:"say",x:M[4],y:M[5],w,h,lines:e.said,o:k,press:e.tagName==="BUTTON",z});else if(e.px)w&&e.width&&out.push({kind:"picture",e,m:times(
M,[w/e.width,0,0,h/e.height,0,0]),cut:inset(s.clipPath,w,h),w,h,o:k,z});else if(e._text)out.push({kind:"word",x:M[4],y:M[5],text:e._text,color:colourOf(s.color)||"#ffffff",o:k,z});else if(e.
names.has("pxm-shade"))out.push({kind:"shade",o:k,z});else{let c=colourOf(s.background);c&&w&&h&&!/gradient/.test(s.background)&&out.push({kind:"box",m:M,w,h,color:c,o:k,z})}for(let q of e.
kids)go(q,M,k,z)},base=layer.motion?.now?.m||ONE;return layer.kids.map((e,i)=>({e,i,z:e.level})).sort((a,b)=>a.z-b.z||a.i-b.i).forEach(({e,z})=>{let from=out.length;go(e,base,1,z);
for(let i=from;i<out.length;i++)out[i].root=e}),out}var known4=new WeakMap,count4=0,name=e=>e.px!==e.whole?++count4:(known4.has(e.px)||known4.set(e.px,++count4),known4.get(e.px)),sign=(list3,steps3=1)=>list3.
map(q=>{let m=q.m||[1,0,0,1,q.x,q.y],[x,y]=[Math.round(m[4]*steps3),Math.round(m[5]*steps3)];return`${q.kind} ${q.e?name(q.e):""} ${x} ${y} ${m.slice(0,4).map(v=>v.toFixed(3))} ${q.
cut?.map(Math.round)||""} ${q.w||0} ${q.h||0} ${q.size||""} ${(q.o??1).toFixed(2)} ${q.color||""} ${q.lines||q.text||""}`}).join("|"),straight=m=>Math.abs(m[1])<.001&&Math.abs(m[2])<
.001;function turned(e,m){let cell2=Math.max(.5,Math.hypot(m[0],m[1])),{width:W5,height:H5,px}=e,xs=[0,W5*m[0],H5*m[2],W5*m[0]+H5*m[2]],ys=[0,W5*m[1],H5*m[3],W5*m[1]+H5*m[3]],x0=Math.
floor(Math.min(...xs)/cell2),y0=Math.floor(Math.min(...ys)/cell2),w=Math.ceil(Math.max(...xs)/cell2)-x0,h=Math.ceil(Math.max(...ys)/cell2)-y0,d=m[0]*m[3]-m[1]*m[2];if(!d||w*h>6e4)return null;
let out=new Uint32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let X2=(x+x0+.5)*cell2,Y=(y+y0+.5)*cell2,a=Math.floor((m[3]*X2-m[2]*Y)/d),b=Math.floor((m[0]*Y-m[1]*X2)/d);a>=
0&&b>=0&&a<W5&&b<H5&&(out[y*w+x]=px[b*W5+a])}return{px:out,w,h,cell:cell2,x:m[4]+x0*cell2,y:m[5]+y0*cell2}}var WALKS={little:25,some:5,lots:3},FULL4=4,stepOnce=Animator.prototype.step;Animator.prototype.step=function(...a){return this.id?stepOnce.apply(this,a):0};function createStage({packs:packs3,
key,kept:kept3={},letters:letters2,density:density2=2,places:places2,onKeep,...more}){let seen2={state:"",moments:[]},coming=[],stop=null,told2=null;Object.assign(letters,letters2),
setDensity(density2);let start=()=>{let pets=kept3.settings?.pets||[],first={...kept3};pets.length>1&&(first.settings={...kept3.settings,pets:pets.slice(0,1)},coming=pets.slice(1));
for(let k of["save","settings"])first[k]&&localStorage.setItem(`${key}.${k}`,JSON.stringify(first[k]));let store=stage2.store=createMascots({packs:packs3.map(reuse),key,t:say,starter:!0,
snail:{runsOn:120},places:places2,quakes:()=>null,naps:()=>!1,glides:!1,...more});cupboard.onWrite=(k,v)=>{let kind2=k.slice(key.length+1);coming.length&&kind2==="settings"||onKeep?.(
kind2,v)},stop=store.mount(layer)},calm3=0,walkAt=0,walked=null,walk=world=>{let t=performance.now(),{wander}=world.settings,gap=WALKS[wander]*Math.max(1,FULL4/world.pets.length);if(!(!gap||
t<walkAt)){if(walkAt&&!world.still&&!world.calm()&&!world.together.hush?.open){let free2=world.pets.filter(p=>!p.busy&&!p.asleep&&p.status==="idle"&&!p.held&&!p.air&&!p.gone&&!world.
together.showing(p)),fresh=free2.filter(p=>p!==walked),l=fresh.length?fresh:free2;if(!l.length)return void(walkAt=t+1e3);walked=l[Math.floor(Math.random()*l.length)],walked.stroll(
ROAM[wander])}walkAt=t+gap*(600+Math.random()*800)}},rubbing=new Set,stage2={store:null,get arriving(){return performance.now()<calm3},state(x){told2=x},moment:kind2=>seen2.moments.
push(kind2),letters:l=>Object.assign(letters,l),wake(){emit("keydown",{type:"keydown",isTrusted:!0,target:layer});let{world}=stage2.store||{};if(!(!world||world.mode()!=="off"))for(let p of world.
pets)p.busy==="sleep"&&!rubbing.has(p)&&(rubbing.add(p),setTimeout(()=>{rubbing.delete(p),p.busy==="sleep"&&!p.held&&!p.gone&&p.go(async()=>p.loop(p.idle()))},Math.random()*2500))},
typing(){stage2.store?.world?.types("box")},density:setDensity,point(type,x,y,button=0){type==="out"?emit("pointerout",{relatedTarget:null,pointerType:"mouse"}):point(type,x,y,button)},
beat({width,height,focused=!0}){if(Object.assign(layer.style,{width:`${width}px`,height:`${height}px`}),!stage2.store)return start(),calm3=performance.now()+1500,[];let{store}=stage2,
{world}=store;thrift.turn(world.pets.length),layer.focused=focused;let s=JSON.stringify(told2);told2&&s!==seen2.state&&(seen2.state=s,world.onState(told2));for(let kind2 of seen2.moments.
splice(0))world.onMoment(kind2);return coming.length?calm3=performance.now()+2500:walk(world),run(),coming.length&&store.set({pets:[...store.settings.pets,coming.shift()]}),scene(performance.
now())},stop(){stop?.(),stop=null}};return stage2}function createActor(packs3,still2=()=>!1){let now2={n:null,id:"",f:0,opts:{},pet:"",last:0,asked:!1},props=null,px=null,idle2=pack=>{let l=pack.states.idle;Object.assign(now2,{id:Math.
random()<.7?l[0]:l[Math.floor(Math.random()*l.length)],f:0,opts:{},asked:!1})},act=(pack,id3,opts)=>{pack.anims[id3]||(id3=pack.states[id3]?.[0]),id3&&Object.assign(now2,{id:id3,opts,
f:opts.skip?pack.intro(id3):0,asked:!0,last:0})};return{set(p){props=p},tap(){let pack=packs3.find(p=>p.id===props?.pet);pack&&act(pack,"tap",{})},step(t){let pack=packs3.find(p=>p.
id===props?.pet);if(!pack)return null;let[n=0,what2,opts]=props.cue||[];if(now2.pet!==pack.id&&(now2.pet=pack.id,now2.n??=n,now2.last=0,idle2(pack)),n!==now2.n&&(now2.n=n,act(pack,
what2,opts||{})),px&&t-now2.last<1e3/pack.fps(now2.id)-8)return{pack,px};now2.last=t,still2()?now2.f=now2.asked?Math.floor(pack.total(now2.id)*.55):0:++now2.f>=pack.total(now2.id)&&
idle2(pack);let{skip,...look2}=now2.opts;return px=pack.draw(now2.id,Math.min(now2.f,pack.total(now2.id)-1),{...pack.dress(look2.wear||props.wear,props.colour),...look2,lying:skip,
cycles:1}),{pack,px}}}}var NOTES3="https://github.com/DumiFlex/pixel-mascots/releases";function hearNews(store,x){x.version&&(store.version=x.version),store.asks="OpenCode",store.offer(x.outdated?{key:`after-${x.version||"this"}`,notes:NOTES3}:null)}var signed=packs3=>packs3.filter(p=>!p.custom&&!p.from),dressed=(p,tipped)=>(tipped&&p.wear.find(x=>x.reward==="tip")||p.wear[0]).id,crewOf=(packs3,tipped)=>signed(packs3).map(p=>({
id:p.id,name:p.name,looks:[dressed(p,tipped),p.colours[0]?.id||""]}));var GAMES2=["race","goal","hide","snow","ice","chase","tower","heroes","copy","fountain","ride"],COSY=["party","campfire","carol","band","listen","bath","story","photo","sit","lull\
aby","share","yawn","setfree","court","dragon"],goods3=(s,pack,own3,kind2,more)=>byRarity(pack[kind2].filter(x=>onShow(kind2,x,own3)||sealed(kind2,x,own3))).map(x=>{let has7=bought(
kind2,x,own3,s.settings);return{id:x.id,name:x.name,rare:RARITY[rarityOf(x)].colour,...has7?{}:x.reward?{sealed:!0,about:say("sealed")}:{price:priceOf(x,!0),about:[say(`rarity_${rarityOf(
x)}`),x.season&&say(`free_${x.season}`)].filter(Boolean).join(". ")},...more(x)}}),rackOf=pack=>{let placed=Object.values(pack.slots||{}).flat();return x=>["head","neck","hand","fu\
ll"].find(k=>pack.slots?.[k]?.includes(x.id))||(pack.slots&&!placed.includes(x.id)?"full":"head")};function feedAll(s){let fed=0;if(s.settings.on===!1)return fed;for(let id3 of s.settings.
pets){let{snacks}=s.save.pets[id3],[best]=s.pack(id3).foods.filter(f=>snacks[f.id]>0).sort((a,b)=>snacks[b.id]-snacks[a.id]);best&&(s.pet(id3)?.feed(best.id),fed++)}return fed}var ASKS2={
feed:(s,id3,food)=>s.pet(id3)?.feed(food),feedAll,trick:(s,id3)=>s.pet(id3)?.trick(),secret:(s,id3,what2)=>s.pet(id3)?.secret(what2),fetch:(s,id3)=>s.pet(id3)?.fetch(),act:(s,id3,what2)=>s.
pet(id3)?.special(what2),ball:(s,id3)=>s.world.ball(s.pet(id3)),scene:(s,name2,id3)=>s.world.together.start(name2,s.pet(id3)),hello:(s,id3)=>s.hello(id3),home:s=>s.goHome(),set:(s,change2)=>s.
set(change2),choose:(s,id3)=>s.choose(id3),mute:(s,id3,what2,off2)=>s.mute(id3,what2,off2),buy:(s,id3,kind2,what2)=>kind2==="backs"?s.travel(what2):s.buy(id3,kind2,what2),back:(s,id3,what2)=>s.
back(id3,what2),put:(s,id3,piece3)=>s.putOn(id3,piece3),colour:(s,id3,colour3)=>s.colour(id3,colour3),restart:(s,id3)=>s.restart(id3),reset:s=>s.reset(),news:hearNews,dismiss:s=>s.
dismiss(),thank:s=>s.thank(),receive:(s,kind2,value)=>s.receive(kind2,value)},ask=(s,what2,...rest)=>Object.hasOwn(ASKS2,what2)&&ASKS2[what2](s,...rest);function menuOf(s,pet){let{
settings}=s;return{coins:s.coins,snail:snailLine(s.snail,PARCELS),roomPrice:s.roomPrice,ball:!!s.world?.toy,version:s.version||"",crew:crewOf(s.packs,s.tipped),tipped:s.tipped,looks:!!s.
asks,newer:s.newer&&{hid:s.newer.hid},settings:Object.fromEntries(["on","size","wander","side","surprises","quiet","bubbles","eyes","company","snail","shake","snacks","hunger","sea\
son","unlocked","sound","volume","pets","things","tidy","sleep","helpers","places","updates"].map(k=>[k,settings[k]])),choices:CHOICES,most:{things:MAX_THINGS,helpers:MAX_HELPERS},
all:s.packs.map(p=>p.id).filter(id3=>s.met.length<99||settings.pets.includes(id3)),others:s.met.length<99?s.packs.filter(p=>!settings.pets.includes(p.id)).map(p=>({id:p.id,name:p.name,
about:p.about,met:s.met.includes(p.id),looks:[p.wear[0].id,p.colours[0]?.id||""]})):[],scenes:settings.pets.length>1&&s.world?s.world.together.scenes(settings.pets).map(k=>[k,s.world.
together.nameOf(k)||say(`all_${k}`),s.world.together.nameOf(k)?"yours":GAMES2.includes(k)?"games":COSY.includes(k)?"cosy":"pranks"]):[],pets:settings.pets.map(id3=>{let pack=s.pack(
id3),own3=s.save.pets[id3],colour3=coloured(pack,own3,settings),rack2=rackOf(pack),scene2=s.scene(id3),card={id:id3,name:s.nameOf(id3),looks:[s.wears(pack),colour3||""],scene:scene2.
scene};return id3!==(settings.pets.includes(pet)?pet:settings.pets[0])?card:{...card,plain:pack.wear[0].id,level:levelOf(own3.xp),part:Math.round(progress(own3.xp)*100)/100,mood:`${settings.
hunger?`${say(hungry(own3,settings)?"peckish":"content")} `:""}${say("stats",{fed:own3.n.feed||0,played:own3.n.play||0,days:own3.days||1})}`,racks:Object.fromEntries(["head","neck",
"hand","full"].map(k=>[k,pack.slotNames?.[k]||say(`wear_${k}`)])),foods:goods3(s,pack,own3,"foods",f=>({left:own3.snacks[f.id]||0,play:[f.after||f.eat,{item:f.id,...f.skip?{skip:!0}:
{}}]})),wear:goods3(s,pack,own3,"wear",x=>({rack:rack2(x),alone:putOn(pack,pack.wear[0].id,x.id),worn:putOn(pack,s.wears(pack),x.id),...s.isOn(id3,x.id)?{on:!0}:{}})),colours:goods3(
s,pack,own3,"colours",x=>({swatch:x.swatch,...x.id===colour3?{on:!0}:{}})),backs:s.backs(id3).map(x=>({id:x.id,name:nameOf2(x.scene),scene:x.scene,...x.rarity?{rare:RARITY[x.rarity].
colour}:{},...x.open?{}:x.reward?{sealed:!0,about:say("sealed")}:{price:priceOf(x,!0),about:`${say(`rarity_${x.rarity}`)}. ${say("backTrip")}`},...x.id===scene2.id?{on:!0}:{}})),acts:(pack.
acts||[]).map(a=>[a.id,a.name,typeof a.play=="string"?a.play:pack.anims[a.id]?a.id:"moment"]),secrets:secretsOf(pack,own3).map(x=>({id:x.id,hint:x.hint,...x.found?{found:!0,name:x.
name,wear:x.wear?.[0]||pack.wear[0].id,drawn:!!pack.anims[x.id],off:settings.muted.includes(`${id3}:${x.id}`),always:!!x.on}:{level:x.locked?x.level:0}})),badges:achievementsOf(pack,
own3).map(a=>({id:a.id,name:a.name,how:a.how,n:a.n,of:a.of,...a.got?{got:!0,metal:a.metal}:{},...a.done?{done:medalDay(a.at)||"Reached"}:{}}))}})}}function tidy(pack,px){let{W:W5}=pack,of=new Int32Array(px.length),pieces2=[];if(px.forEach((on2,i)=>{if(!on2||of[i])return;let p={l:[i],x0:W5,x1:0,y0:pack.H,y1:0};of[i]=pieces2.push(
p);for(let q of p.l){let x=q%W5,y=(q-x)/W5;[p.x0,p.x1,p.y0,p.y1]=[Math.min(p.x0,x),Math.max(p.x1,x),Math.min(p.y0,y),Math.max(p.y1,y)];for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){let k=q+
b*W5+a;x+a<0||x+a>=W5||!px[k]||of[k]||(of[k]=of[i],p.l.push(k))}}}),pieces2.length<2)return px;let body=pieces2.reduce((a,b)=>b.l.length>a.l.length?b:a),out=[...px];for(let p of pieces2)
if(p.l.length<body.l.length*.05&&(p.y1<body.y0||p.x1<body.x0||p.x0>body.x1))for(let i of p.l)out[i]=null;return out}var L=0,R3=194,T=0,B2=104,INK12="#17131c",rgb2=new Map,parse=c=>{let v=rgb2.get(c);return v||rgb2.set(c,v=[1,3,5,7].map(i=>i<c.length?parseInt(c.slice(i,i+2),16):255)),v};function sheet2(more=0,up=0,down2=0){L=-more,R3=194+more,T=-up,B2=104+down2;let p=new Picture(194+more*2,B2-T);return p.ox=more,p.oy=up,p}var hash=n=>{let v=Math.sin(n*127.1+11.7)*
43758.5453;return v-Math.floor(v)},mix5=(a,b,t)=>{let p=parse(a),q=parse(b);return"#"+[0,1,2].map(i=>Math.round(p[i]+(q[i]-p[i])*t).toString(16).padStart(2,"0")).join("")},tones=c=>[
mix5(c,"#1a1030",.42),c,mix5(c,"#fff0cf",.28),mix5(c,"#fff6e0",.58)],BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],step2=(v,x,y,n)=>Math.floor(v*n+.5+(BAYER[y%4*4+x%4]/16-.5)*.45)/
n,Picture=class _Picture{constructor(w,h){this.w=w=Math.ceil(w),this.h=h=Math.ceil(h),this.ox=this.oy=0,this.only=null,this.data=new Uint8ClampedArray(w*h*4),this.box=[w,h,-1,-1]}put(x,y,c){
if(x=Math.round(x)+this.ox,y=Math.round(y)+this.oy,x<0||y<0||x>=this.w||y>=this.h||this.only&&!this.only((y*this.w+x)*4))return;let e=this.box;x<e[0]&&(e[0]=x),y<e[1]&&(e[1]=y),x>e[2]&&
(e[2]=x),y>e[3]&&(e[3]=y);let[r,g,b,a]=parse(c),i=(y*this.w+x)*4,d=this.data;if(a===255||!d[i+3])d.set([r,g,b,a],i);else{let t=a/255;d[i]+=(r-d[i])*t,d[i+1]+=(g-d[i+1])*t,d[i+2]+=(b-
d[i+2])*t,d[i+3]=Math.max(d[i+3],a)}}rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.put(Math.round(x)+i,Math.round(y)+j,c)}ell(cx,cy,rx,ry,c){for(let y=Math.ceil(cy-ry);y<=
cy+ry;y++)for(let x=Math.ceil(cx-rx);x<=cx+rx;x++)((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&this.put(x,y,c)}line(pts,c){for(let i=1;i<pts.length;i++){let[x,y]=pts[i-1],[u,v]=pts[i],n=Math.
max(Math.abs(u-x),Math.abs(v-y),1);for(let k=0;k<=n;k++)this.put(x+(u-x)*k/n,y+(v-y)*k/n,c)}}poly(pts,c){let ys=pts.map(p=>p[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++){let cut4=[];
for(let i=0,j=pts.length-1;i<pts.length;j=i++){let[a,b]=pts[i],[d,e]=pts[j];b>y!=e>y&&cut4.push(a+(y-b)*(d-a)/(e-b))}cut4.sort((p,q)=>p-q);for(let i=0;i+1<cut4.length;i+=2)for(let x=Math.
ceil(cut4[i]);x<=cut4[i+1];x++)this.put(x,y,c)}this.line([...pts,pts[0]],c)}art(x,y,rows2,pal){rows2.forEach((r,j)=>[...r].forEach((k,i)=>pal[k]&&this.put(x+i,y+j,pal[k])))}part(fn2,ink3=INK12){
let t=new _Picture(this.w,this.h),{w,h,ox,oy}=this;t.ox=ox,t.oy=oy,fn2(t),this.ox=this.oy=0;let on2=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&t.data[(y*w+x)*4+3],[x0,y0,x1,y1]=t.box;for(let y=Math.
max(0,y0-1);y<=Math.min(h-1,y1+1);y++)for(let x=Math.max(0,x0-1);x<=Math.min(w-1,x1+1);x++){let i=(y*w+x)*4;t.data[i+3]?this.data.set(t.data.subarray(i,i+4),i):(on2(x-1,y)||on2(x+1,
y)||on2(x,y-1)||on2(x,y+1))&&this.put(x,y,ink3)}this.ox=ox,this.oy=oy}block(x,y,w,h,c,ink3){let[a,b,d,e]=tones(c);this.part(t=>{t.rect(x,y,w,h,b),t.rect(x,y,w,1,e),t.rect(x,y+1,1,h-
1,d),t.rect(x+w-1,y+1,1,h-1,a),t.rect(x,y+h-1,w,1,a)},ink3)}wood(x,y,w,h,c,planks=0){this.block(x,y,w,h,c);let[a,,d]=tones(c);for(let j=1;j<h-1;j++)if(planks&&j%planks===0)this.rect(
x,y+j,w,1,a);else if(hash(x*3+y+j*7)>.45){let at4=hash(x+j*13+y)*w,long=2+hash(x+j*5)*w*.35;for(let i=0;i<long;i++)at4+i>1&&at4+i<w-2&&this.put(x+at4+i,y+j,j%2?mix5(c,a,.4):mix5(c,
d,.5))}}glow(cx,cy,rx,ry,c,strong=.5,steps3=5){cx+=this.ox,cy+=this.oy;let[r,g,b]=parse(c),d=this.data;for(let y=Math.max(0,Math.ceil(cy-ry));y<=Math.min(this.h-1,cy+ry);y++)for(let x=Math.
max(0,Math.ceil(cx-rx));x<=Math.min(this.w-1,cx+rx);x++){let far=Math.hypot((x-cx)/rx,(y-cy)/ry),i=(y*this.w+x)*4;if(far>=1||!d[i+3])continue;let t=step2(1-far,x,y,steps3)*strong*Math.
min(1,Math.max(0,(d[i]+d[i+1]+d[i+2]-84)/90));d[i]+=(255-(255-d[i])*(1-r/255)-d[i])*t,d[i+1]+=(255-(255-d[i+1])*(1-g/255)-d[i+1])*t,d[i+2]+=(255-(255-d[i+2])*(1-b/255)-d[i+2])*t}}shade(at4,c="\
#160c22"){let[r,g,b]=parse(c),d=this.data;for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){let i=(y*this.w+x)*4,t=step2(at4(x,y-this.oy),x,y,8);t<=0||!d[i+3]||(d[i]+=(r-d[i])*t,d[i+
1]+=(g-d[i+1])*t,d[i+2]+=(b-d[i+2])*t)}}paste(p,x,y){for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){let k=(j*p.w+i)*4;p.data[k+3]&&x+i>=0&&x+i<this.w&&y+j>=0&&y+j<this.h&&this.data.set(
p.data.subarray(k,k+4),((y+j)*this.w+x+i)*4)}}onto(canvas){return canvas.width=this.w,canvas.height=this.h,canvas.getContext("2d").putImageData(new ImageData(this.data,this.w,this.
h),0,0),canvas}},th=(x,y)=>(BAYER[(y&3)*4+(x&3)]+.5)/16;function sky(p,cols,to,from=T*.7){let n=cols.length;for(let y=T;y<to;y++){let v=(y-from)/(to-from)*n-.5;for(let x=L;x<R3;x++)
p.put(x,y,cols[Math.max(0,Math.min(n-1,Math.floor(v+.5+(th(x,y)-.5)*.5)))])}}var bump=(x,seed,long)=>{let i=Math.floor(x/long),f=x/long-i,s=f*f*(3-2*f);return hash(i+seed*57.3)*(1-
s)+hash(i+1+seed*57.3)*s},rough=(x,seed,long)=>bump(x,seed,long)*.6+bump(x,seed+3,long/2.3)*.28+bump(x,seed+7,long/5)*.12,field=(x,y,seed,long)=>{let i=Math.floor(y/long),f=y/long-
i,s=f*f*(3-2*f);return bump(x,seed+i*7.7,long)*(1-s)+bump(x,seed+(i+1)*7.7,long)*s},disc=(p,x,y,r,c)=>p.ell(x,y,r+.3,r+.3,c);function stars(p,n,top,cols,seed=1){n=across(n);for(let i=0;i<
n*(1-T/top);i++){let x=along2(hash(i*3+seed)),y=i<n?hash(i*7+seed+2)*top:T+hash(i*7+seed+2)*(3-T),k=hash(i*5+seed+4);if(p.put(x,y,cols[k>.75?0:k>.35?1:2]),k>.95)for(let[a,b]of[[1,0],
[-1,0],[0,1],[0,-1]])p.put(x+a,y+b,cols[1])}}function puff(p,blobs,cols,low,lx=.35){let own3=new Map,top=new Map,deep=6;blobs.forEach(([x,y,r])=>{deep=Math.max(deep,r*2.1);for(let j=-Math.
ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){if(i*i+j*j>r*r+r*.5||y+j>=low)continue;let X2=Math.round(x+i),Y=Math.round(y+j);own3.set(X2+","+Y,[i/r,j/r]),top.get(X2)<=Y||top.
set(X2,Y)}});for(let[k,[i,j]]of own3){let[x,y]=k.split(",").map(Number),v=i*lx-j*.62+.42-(y-top.get(x))/deep*.9+(th(x,y)-.5)*.14;p.put(x,y,v>.82?cols[0]:v>.26?cols[1]:v>-.34?cols[2]:
cols[3])}}function cumulus(p,x,base,w,h,cols,seed=1){let l=[],rows2=Math.max(2,Math.round(h/7));for(let k=0;k<rows2;k++){let u=k/rows2,half=w/2*(1-u)**.75,r=Math.max(2.6,h/rows2*(1.25-
u*.35)),n=Math.max(1,Math.round(half*2/(r*1.25)));for(let i=0;i<n;i++)l.push([x+(n<2?0:(i/(n-1)*2-1)*(half-r*.7))+(hash(i*5+k*11+seed)-.5)*r+(hash(seed+3)-.5)*u*w*.3,base-u*h-r*.3-
hash(i+k*7+seed)*r*.5,r*(.75+hash(i*3+k+seed*2)*.5)])}puff(p,l.reverse(),cols,base)}function high(p,cols){for(let j=-8,k=0;j>T+4;j-=24,k++)for(let i=-1;i<(R3-L)/100;i++){if(hash(k*
11+i*5+3)>.62)continue;let x=L+40+i*100+hash(k*7+i)*70,y=Math.max(T+10,j-hash(k*3+i*9)*14),r=3.2+hash(k*5+i*3+2)*2.6;puff(p,[[x,y,r],[x+r*1.5,y-r*.6,r*1.3],[x+r*3.2,y-r*.1,r*1.05],
[x+r*4.4,y+r*.4,r*.7],[x-r*1.2,y+r*.5,r*.6]],cols,y+r*.9)}}function crown3(p,x,y,r,c,seed=1,flat=.72){let[a,b,d,e]=tones(c),deep=mix5(a,INK12,.3),size2=Math.max(2.6,Math.min(5.4,r*
.34)),heaps=[],high2=r*flat;for(let j=-high2+size2*.8,k=0;j<=high2-size2*.5;j+=size2*.92,k++){let half=r*Math.sqrt(Math.max(0,1-(j/high2)**2))-size2*.55,n=Math.max(1,Math.round(half*
2/(size2*1.25))+1);for(let i=0;i<n;i++)heaps.push([x+(n<2?0:i/(n-1)*2-1)*half+(hash(k*7+i+seed)-.5)*size2*.8,y+j+(hash(k*3+i*5+seed)-.5)*size2*.8,size2*(.82+hash(i*3+k*5+seed)*.5)])}
let own3=new Map;heaps.sort((m,n)=>m[1]-n[1]);for(let[hx,hy,hr]of heaps)for(let j=-Math.ceil(hr);j<=hr;j++)for(let i=-Math.ceil(hr);i<=hr;i++){let X2=Math.round(hx+i),Y=Math.round(
hy+j*.92);Math.hypot(i,j)/hr+(hash(hash(X2)*97+Y)-.5)*.3<=1&&own3.set(X2*4096+Y+1024,[i/hr,j/hr])}for(let[k,[i,j]]of own3){let Y=mod2(k,4096)-1024,X2=Math.round((k-Y-1024)/4096),whole3=(x-
X2)/r*.26-(Y-y)/(high2+1)*.46,v=-i*.46-j*.86+whole3+(hash(hash(Math.floor((X2+(Y&1))/2))*97+Y)-.5)*.4;p.put(X2,Y,v>.94?mix5(d,e,.6):v>.42?d:v>-.26?b:v>-.74?a:deep)}}function tree(p,x,y,h,r,c,{
bark="#6e4a3a",seed=1,flat=.72,ink:ink3}={}){let[a,b,d]=tones(bark),w=Math.max(1.4,r*.13),m=y-h+r*flat;p.part(t=>{for(let j=0;j<h-r*flat*.9;j++){let half=w*(.8+Math.max(0,1-j/(r*.4))**
2*.9),q=x+Math.sin(j/9+seed)*w*.4;for(let i=-half;i<=half;i++)t.put(q+i,y-1-j,hash(Math.round(i)*5+(j>>2))>.8?a:i<-half*.3?d:i>half*.4?a:b)}for(let s of[-1,1])for(let k=0;k<r*.62;k++)
t.rect(x+s*k*.9,m+r*flat*.72-k*.7,2,1,s<0?b:a)},ink3),p.part(t=>crown3(t,x,m,r,c,seed,flat),ink3)}function cell(x,y,w,h,seed=0,loose=.5){let best=[9e9,0,0,0],next=9e9,c0=Math.floor(
x/w),r0=Math.floor(y/h);for(let c=c0-1;c<c0+3;c++)for(let r=r0-1;r<r0+3;r++){let id3=c*7.3+r*13.1+seed,dx=x-(c+(hash(id3)-.5)*loose)*w,dy=y-(r+mod2(c,2)/2+(hash(id3+.7)-.5)*loose)*
h,d=Math.hypot(dx,dy*w/h);d<best[0]?[next,best]=[best[0],[d,id3,dx,dy]]:d<next&&(next=d)}return[next-best[0],hash(best[1]+3.3),best[2],best[3]]}function rock(p,x,y,c,seed=1,w=15,h=10){
let[edge3,own3,dx,dy]=cell(x+(rough(y,seed,9)-.5)*5,y+(rough(x,seed+2,11)-.5)*5,w,h,seed,.8),[a,b,d]=tones(c),v=-dy/h-dx/w*.5+(own3-.5)*.5;p.put(x,y,edge3<1.3?mix5(a,INK12,.45):edge3<
3.2&&v>.2?d:v>.34?mix5(b,d,.5):v>-.3?b:mix5(a,b,.45))}var shadow=(p,x,y,w)=>{p.rect(x-w/2,y,w,1,"#17131c70"),p.rect(x-w/2+2,y+1,w-4,1,"#17131c40")};function stone(p,x,y,w,h,c){let[
a,b,d,e]=tones(c);p.part(t=>{for(let j=0;j<h;j++){let u=1-j/h,half=w/2*Math.min(1,Math.sqrt(1-u*u*.92)+.06);for(let i=-half;i<=half;i++){let v=i/half*.6-u*.9+(hash(i*3.1+j*7+x)-.5)*
.22;t.put(x+i,y-h+j,v<-.72?e:v<-.3?d:v<.32?b:a)}}})}var across=n=>Math.round(n*(R3-L)/194),along2=v=>L+v*(R3-L),full=(p,y,h,c)=>p.rect(L,y,R3-L,h,c),mod2=(x,n)=>(x%n+n)%n;function within2(p,below,rule,fn2){
let d=below.data;p.only=i=>rule(d[i],d[i+1],d[i+2]),fn2(),p.only=null}var column=(p,x,w,top,low,c,seed)=>{let[a,b,d,e]=tones(c),dark2=mix5(a,INK12,.45),l=Math.max(2,Math.round(w*.27)),r=w-l,bow=i=>i<l?Math.floor(i*2/l):i>=r?Math.floor((w-1-i)*2/l):2;
for(let i=0;i<w;i++){let side=i<l?d:i<r?b:a,from=top+bow(i);for(let y=top-bow(i)+1;y<from;y++)p.put(x+i,y,mix5(d,e,i<l?.75:.4));p.put(x+i,from,i>=r?b:e);for(let y=from+1;y<low;y++)
p.put(x+i,y,i===w-1?dark2:i===0?mix5(d,b,.4):side);for(let y=top+9+hash(seed)*16,k=0;y<low;k++,y+=9+hash(seed+k*3+1)*27){let at4=Math.round(y)+bow(i);if(at4>=low-1)break;p.put(x+i,
at4,dark2),p.put(x+i,at4+1,i<l?e:i<r?d:b)}}for(let k=0;k<(low-top)/26;k++){let y=top+5+hash(seed*3+k)*(low-top-8);y<low-3&&p.rect(x+(k%2?r-1:l),y,1,2+hash(seed+k)*3,k%2?dark2:e)}},
columns=(p,from,to,w,c,seed,top,low)=>{for(let i=Math.floor(from/w)-1;i*w<to;i++){let x=i*w+Math.round(hash(i+seed)*2),y=top(x+w/2,i);y!==null&&x+w>from&&x<to&&column(p,x,w+1,Math.
round(y),low,mix5(c,INK12,hash(i*3+seed)*.16),i+seed*17)}},hanging=(p,w,c,seed,low)=>{for(let i=Math.floor(L/w)-1;i*w<R3;i++){let x=i*w,[a,b,d]=tones(mix5(c,INK12,hash(i*7+seed)*.2)),
y=Math.round(low(x+w/2,i)),l=Math.max(2,Math.round(w*.27));for(let j=0;j<w;j++){let up=j<l?Math.floor(j*2/l):j>=w-l?Math.floor((w-1-j)*2/l):2;for(let q=T;q<y-up;q++)p.put(x+j,q,j===
0?INK12:j<l?d:j<w-l?b:a);for(let q=y-up;q<y+up;q++)p.put(x+j,q,mix5(a,INK12,.35));p.put(x+j,y+up,INK12);for(let k=0,q=y-9-hash(i+seed)*8;q>T;k++,q-=9+hash(i+k*5)*12)p.put(x+j,q-up,
INK12)}}},crystal=(p,x,y,h,w,lean2,c)=>p.part(t=>{let[a,b,d,e]=tones(c);for(let j=0;j<h;j++){let u=j/h,half=u>.72?w*(1-(u-.72)/.28):w*(.72+u*.4),m=x+lean2*j;for(let i=-half;i<=half;i++)
t.put(m+i,y-j,i<-half*.3?d:i<half*.35?u>.72?e:b:a);t.put(m-half*.3,y-j,e)}},"#1a1028"),fx=124,LIP=35,LAKE=77,HOT2=["#fff6c8","#ffe07a","#ffae38","#f47420","#d2431c"],STEP6=56,RUNS=[
[LIP-6,STEP6+2,y=>[fx,8.4-Math.min(1.8,Math.max(0,y-LIP))+Math.max(0,y-STEP6+5)*1.1]],[STEP6,LAKE+1,y=>[fx-9,4.6+(rough(y,5,7)-.5)*1.4+Math.max(0,y-LAKE+4)]],[STEP6,LAKE+1,y=>[fx+8,
5.8+(rough(y,9,7)-.5)*1.4+Math.max(0,y-LAKE+4)]]],lavafall=(p,f)=>{for(let[from,to,at4]of RUNS)for(let y=from;y<to;y++){let[m,h]=at4(y);for(let x=Math.ceil(m-h);x<=m+h;x++){let k=x-
fx+60,run2=(n,long)=>mod2(y-f*(2+n)+hash(Math.floor(k/2)+n*40)*90+k%2*2,long)/long,v=1.02-(Math.abs(x-m)/h)**2*.85+(run2(1,26)<.34?.3:0)-(run2(0,34)<.22?.42:0);p.put(x,y,HOT2[y>to-
3||v>1.05?0:v>.72?1:v>.42?2:v>.14?3:4])}}for(let i=0;i<14;i++){let a=mod2(f/6+hash(i),1),s=i%2?1:-1;p.put(fx+s*(9+hash(i+3)*7+a*5),LAKE-Math.sin(a*Math.PI)*(3+hash(i+8)*6),HOT2[a<.5?
0:2])}};function cave(more,{up,down:down2}={}){let p=sheet2(more,up,down2),layer2=()=>Object.assign(new Picture(p.w,p.h),{ox:p.ox,oy:p.oy});full(p,T,B2-T,"#120c1c");for(let y=8;y<LIP+
2;y++)for(let x=fx-20;x<fx+20;x++){let far=Math.hypot((x-fx)/15,(y-LIP+2)/20);p.put(x,y,far<.3?"#ffb347":far<.48?"#e8662a":far<.68?"#a03a2c":far<.86?"#5c2432":"#34182c")}for(let y=LIP-
8;y<LIP+1;y++){let h=2.5+(y-LIP+8)*.75;for(let x=Math.ceil(fx-h);x<=fx+h;x++)p.put(x,y,HOT2[Math.abs(x-fx)>h-1.5?3:hash(Math.floor(x/3)+y*5)>.5?0:1])}let open2=x=>Math.abs(x-fx)<17,
wall2=layer2(),loft=T<-30,ground=i=>-26-Math.round(rough(i,6,4)*4)*3;if(loft){columns(p,L,R3,6,"#2c2040",5,()=>T-6,0);for(let i=0;i<(R3-L)/26;i++){let x=L+12+i*26+hash(i)*12;if(Math.
abs(x-fx)<26)continue;let c=i%3?"#8a5ad8":"#4aa8d8",y=ground(Math.floor(x/8))+3;p.glow(x,y-8,22,22,c,.8);for(let[dx,h,w,lean2]of[[-4,9,1.6,-.4],[4,7,1.5,.4],[0,14,2.2,.05]])crystal(
p,x+dx,y,h,w,lean2,c)}}columns(wall2,L,R3,8,"#4a3854",2,(x,i)=>open2(x)?null:loft?ground(i):T-6,84),hanging(wall2,8,"#4a3854",2,(x,i)=>open2(x)?12+Math.max(0,Math.abs(x-fx)-4)*.8:loft?
-58+rough(i,8,3)*16:T-9),columns(wall2,L,R3,8,"#54405c",9,x=>open2(x)?LIP+(Math.abs(x-fx)>9?-3:0):null,84),p.paste(wall2,0,0);let stand2=(w,c,seed,base,steep,free2)=>columns(p,L,R3,
w,c,seed,(x,i)=>{let d=Math.abs(x-fx)-free2;return d<0?null:base-Math.min(1,d/60)*steep-Math.round(rough(i,seed,5)*5)*5},86);stand2(9,"#5a4460",4,66,26,13),p.glow(fx,58,78,66,"#ff7\
a30",.66,7),stand2(10,"#4e3a58",7,78,22,22),columns(p,fx-16,fx+16,8,"#6a4c60",3,x=>Math.abs(x-fx)<18?STEP6+(Math.abs(x-fx)>12?3:0):null,84),p.glow(fx,78,110,34,"#ff7a30",.5,6),lavafall(
p,0);for(let y=LAKE;y<92;y++)for(let x=L;x<R3;x++){let d=Math.hypot((x-fx)/46,(y-LAKE)/9),long=5+(y-LAKE)*.7,k=hash(Math.floor((x+hash(y)*40)/long)+y*23),v=k*.75+Math.max(0,1-d)*.8;
p.put(x,y,y===LAKE&&d>.4?"#ffb040":HOT2[v>1.02?0:v>.7?1:v>.34?2:v>.1?3:4])}for(let i=0;i<(R3-L)/13;i++){let x=L+i*13+hash(i)*9,y=LAKE+3+Math.floor(hash(i+5)*9),w=6+hash(i+9)*10;Math.
abs(x+w/2-fx)<17&&y<LAKE+9||(p.rect(x+1,y-1,w-2,1,"#8a4a44"),p.rect(x,y,w,1,"#54303a"),p.rect(x+1,y+1,w-2,1,"#3a2030"),p.rect(x+1,y+2,w-3,1,"#ffe07a"))}for(let x=L;x<R3;x++){let edge3=88+
Math.round(rough(Math.floor((x+3)/7),31,3)*3);for(let y=edge3;y<B2;y++){let[gap,k,,dy]=cell(x,y-88,13,8,0,.16),c=mix5("#5c4660","#46344e",k);p.put(x,y,y===edge3?"#e08850":gap<1.7?"\
#231730":dy<-2?mix5(c,"#e8a07a",.32):dy>2?mix5(c,INK12,.25):c)}}p.glow(fx,88,100,12,"#ff8a3a",.4);let group=(x,y,k,l)=>l.forEach(([dx,h,w,lean2,c])=>crystal(p,x+dx*k,y,h*k,w*k,lean2,
c));shadow(p,44,96,34),group(44,96,1,[[-10,17,3,-.42,"#8a5ad8"],[9,20,3.4,.34,"#6f6ae0"],[-3,33,4.6,-.1,"#a56af0"],[5,14,3,.1,"#c98aff"],[-15,9,2.4,-.6,"#6f6ae0"]]),p.glow(42,78,36,
38,"#a070ff",.7),shadow(p,172,98,26),group(172,98,1,[[7,18,3,.38,"#4aa8d8"],[-6,14,2.8,-.36,"#5ac8e0"],[0,27,4,.05,"#62d8ee"]]),p.glow(172,84,28,30,"#5ad8ff",.55);for(let[x,y,k]of[
[64,97,1],[70,99,0]])p.part(t=>{t.rect(x-1,y-5-k*2,2,5+k*2,"#e6d4d0"),t.rect(x-3-k,y-6-k*2,7+k*2,2,"#58d8b0"),t.rect(x-2-k,y-8-k*2,5+k*2,2,"#8af0cc")});return p.glow(67,92,15,13,"#\
5affc8",.6),stone(p,148,97,17,7,"#5e4a5c"),stone(p,147,90,12,6,"#6e586a"),stone(p,148,84,7,5,"#5e4a5c"),p}var BAY=66,THRONE=97+BAY,FLOOR2=84,GOLD3="#e0a030",RED3="#c02c40",STONE="#a8958e",MARBLE="#e4d8cc",BLUE="#3f4aa8",candles=()=>{let l=[];for(let x=97-BAY/2-BAY*8;x<R3+8;x+=BAY)if(x>
L-8)for(let i of[-5,0,5])l.push([x+i,i?40:37]);for(let[cx,cy]of lustres())for(let i of[-15,-9,0,9,15])l.push([cx+i,cy-6+(Math.abs(i)===9?2:0)]);return l},lustres=()=>T>-44?[]:[97-BAY,
97+BAY,97-BAY*3,97+BAY*3].map(x=>[x,T<-100?T+36+Math.min(44,Math.round(-T*.32)):Math.round(T*.5)-6]),CROWN=["g..g..g","gg.g.gg","ggggggg","grgbgrg","ggggggg"],GEMS={g:"#ffd45e",r:"\
#ff5a6e",b:"#6ac8ff",d:"#c88a28"},wall=p=>{for(let y=T;y<FLOOR2;y++){let row3=Math.floor((y+400)/9),j=mod2(y+400,9);for(let x=L;x<R3;x++){let at4=x+4e3+row3%2*11,i=mod2(at4,22),k=hash(
Math.floor(at4/22)*3.1+row3*7.7),c=mix5(STONE,k>.6?"#c8b4a4":"#7f6f80",Math.abs(k-.6)*.42),grain=hash(x*3.3+y*17.1);p.put(x,y,j===8||i===21?mix5(STONE,"#4a3c54",.42):j===0||i===0?mix5(
c,"#f4e4cc",.3):j===7?mix5(c,"#5a4a60",.2):grain>.965?mix5(c,"#5a4a60",.26):grain<.03?mix5(c,"#f4e4cc",.24):c)}}},arch=(y,top,w)=>{let up=top+w*1.732-y;return up<=0?w:Math.sqrt(Math.
max(0,4*w*w-up*up))-w},glass=(p,cx,top,foot,w,lights)=>{let spring2=top+w*1.732,ry=Math.round(top+w*.98),round5=w*.38,PALE=["#fff0b0","#ffe48a","#cfeefc","#a8dcf4","#ffd8c0"],RIM2=[
"#d83a50","#3f62d8","#e8a83a","#2f9a7a"];p.part(t=>{for(let y=Math.floor(top)-3;y<foot+3;y++){let h=arch(y,top-3,w+3);for(let x=Math.ceil(-h);x<=h;x++)t.put(cx+x,y,x<-h+1.2?"#fff4e\
2":x<0?MARBLE:x>h-1.2?"#a08c90":"#ccbcb4")}});let wide3=(w*2-2*(lights-1))/lights;for(let y=Math.floor(top);y<foot;y++){let h=arch(y,top,w);for(let x=Math.ceil(-h);x<=h;x++){let X2=cx+
x,far=Math.hypot(x,y-ry);if(y>foot-1||x<=-h+.6){p.put(X2,y,"#6a5868");continue}if(far<round5+1.4){let a=Math.floor((Math.atan2(y-ry,x)+Math.PI)/6.283*12);p.put(X2,y,far>round5?"#8a\
7880":far>round5-2.6?far>round5-.7?"#3a2c48":RIM2[a%2?1:0]:"#4a3aa8");continue}let u=x+w,n=Math.min(lights-1,Math.floor(u/(wide3+2))),i=u-n*(wide3+2),head=ry+round5+1+Math.abs(n-(lights-
1)/2)*-3,mid=wide3/2,side=arch(y,head,mid),off2=Math.abs(i-mid+.5);if(i>=wide3||y<head+1&&far<w*1.1||off2>side){let small=y<spring2+2&&i<wide3&&off2>side+1.5&&far>round5+3&&Math.abs(
x)<h-2,lead=mod2(X2+y*2,9)===0||mod2(X2-y*2,9)===0,cell2=Math.floor((X2+y*2)/9)*3+Math.floor((X2-y*2)/9),tint=RIM2[mod2(n+(x>0?2:1)+(hash(cell2)>.6?1:0),4)];p.put(X2,y,small?lead?"\
#3a2c48":mix5(tint,"#fff4d0",hash(cell2*5)*.35):i>=wide3&&mod2(Math.round(i),2)?"#8a7880":"#cabab2");continue}let edge3=side-off2,q=mod2(X2+y,8)===0||mod2(X2-y,8)===0,pane2=Math.floor(
(X2+y)/8)*5+Math.floor((X2-y)/8)*11,sun=1-(y-top)/(foot-top),c;edge3<.8?c="#3a2c48":edge3<2.4?c=mod2(y,6)===0?"#3a2c48":RIM2[mod2(Math.floor(y/6)+n,4)]:edge3<3.2?c="#5a4a68":q?c="#\
a88c78":c=mix5(PALE[Math.floor(hash(pane2+n)*PALE.length)],"#ffffff",sun*.3+(hash(pane2*3)>.7?.25:0)),p.put(X2,y,c)}}w>16?p.art(cx-3,ry-2,CROWN,GEMS):p.rect(cx-1,ry-1,2,3,"#ffd45e"),
p.block(cx-w-6,foot+1,w*2+12,4,MARBLE)},arms=(p,x,y)=>{p.part(t=>{for(let j=0;j<13;j++){let h=j<7?5:5-(j-6)*.8;t.rect(x-h,y+j,h,1,j<6?"#d83a50":"#ffd45e"),t.rect(x,y+j,h+1,1,j<6?"#\
ffd45e":"#3f62d8")}},"#4a3448")},column2=(p,x,top)=>{let[a,b,d,e]=tones(MARBLE);p.part(t=>{for(let y=top;y<80;y++)for(let i=-5;i<=5;i++){let flute=mod2(i+5,3)===2;t.put(x+i,y,flute?
mix5(a,b,i<0?.55:.3):i<-3?d:i<-1?"#ffffff":i<2?b:i<4?mix5(b,a,.35):mix5(b,a,.62)),Math.abs(i-Math.sin(y/7+x)*4-Math.sin(y/2.7)*.8)<.5&&hash(y+x)>.35&&t.put(x+i,y,mix5(b,"#9a7f96",.5))}}),
p.block(x-6,top+5,13,2,GOLD3),p.part(t=>{for(let j=0;j<6;j++){let h=6+j*0+(5-j)*.6;for(let i=-h;i<=h;i++)t.put(x+i,top-1+j,mod2(Math.round(i)+20,4)===0?"#9a6420":j<2?"#ffe08a":i<0?
"#f0b840":"#c88a28")}for(let s of[-1,1])t.ell(x+s*8,top,2,2,s<0?"#ffe08a":GOLD3)}),p.block(x-10,top-5,21,4,MARBLE),p.block(x-6,78,13,2,GOLD3),p.block(x-7,80,15,3,MARBLE),p.block(x-
9,83,19,4,mix5(MARBLE,"#a08c90",.25))},sconce=(p,x)=>{p.part(t=>{t.rect(x-1,47,3,8,GOLD3),t.rect(x-1,47,1,8,"#ffe08a"),t.ell(x,55,2,1.6,"#c88a28");for(let i=-5;i<=5;i++)t.rect(x+i,
48-(Math.abs(i)>3?1:0)+(Math.abs(i)<2?1:0),1,1,i<0?"#ffe08a":GOLD3);for(let i of[-5,0,5])t.rect(x+i-1,i?46:43,3,1,"#ffd45e");t.rect(x,44,1,5,GOLD3);for(let i of[-5,0,5])t.rect(x+i,
i?42:39,1,4,"#fff8e8"),t.rect(x+i+1,i?42:39,1,4,"#dccdb8")})},banner=(p,cx,y,long,c)=>{let[a,b,d]=tones(c);p.part(t=>{for(let i=-11;i<=11;i++){let end=long-(11-Math.abs(i))*-.1-Math.
max(0,9-Math.abs(Math.abs(i)-11)*1)*0+Math.abs(i)/11*7-7,fold=Math.sin(i*.62+.6);for(let j=0;j<end;j++){let rim=Math.abs(i)>9||j>end-3;t.put(cx+i,y+j,rim?fold>.3?"#ffe08a":fold>-.5?
"#e8ac3a":"#b47820":fold>.45?d:fold>-.45?b:mix5(b,a,.6))}}}),p.art(cx-6,y+Math.round(long*.1)+1,["g.....g.....g","gg...ggg...gg","ggg.ggggg.ggg","ggggggggggggg","gwggggwggggwg","gg\
ggggggggggg",".ddddddddddd.",".............",".ggggggggggg."],{g:"#ffd45e",w:"#fff8dc",d:"#c88a28"});for(let j of[.5,.72])for(let i of[-5,0,5])p.art(cx+i-1,y+Math.round(long*j),[".\
g.","ggg",".g."],{g:mix5("#ffd45e",c,.25)});p.part(t=>{t.rect(cx-14,y-2,29,2,GOLD3),t.rect(cx-14,y-2,29,1,"#ffe08a");for(let s of[-15,15])t.ell(cx+s,y-1,1.6,1.6,"#ffd45e")})},armour=(p,x)=>{
let S="#a4b0c8",[a,b,d,e]=tones(S);shadow(p,x,92,26),p.block(x-11,86,22,6,mix5(MARBLE,"#a08c90",.3)),p.block(x+11,34,1,52,"#8a5a38"),p.part(t=>t.art(x+6,24,[".....e....",".....e...\
.",".....e....",".....ed...","....eedb..","e...ee.dbb","dd..ee.ddb",".dddeedddb","..d.ee.ddb","....ee.dbb",".....e.bb.",".....e...."],{a,b,d,e}));for(let s of[-1,1])p.part(t=>{let X2=x+
s*4-2;t.rect(X2,74,5,10,b),t.rect(X2,74,1,10,e),t.rect(X2+4,74,1,10,a),t.rect(X2-1,76,6,3,d),t.rect(X2,79,5,1,a),t.rect(X2-(s<0?2:0),83,7,3,d),t.rect(X2-(s<0?2:0),85,7,1,a)});p.oy+=
9,p.part(t=>{for(let j=0;j<7;j++){let h=6+j*.45;t.rect(x-h,61+j,h*2+1,1,j%3===2?a:b),t.rect(x-h,61+j,2,1,d)}for(let j=0;j<16;j++){let h=j<9?8:8-(j-8)*.35;for(let i=-h;i<=h;i++)t.put(
x+i,45+j,i<-h+2?d:Math.abs(i)<.6?e:i<0?mix5(b,d,.4):i>h-2?a:b)}t.rect(x-6,59,13,2,"#8a4a30"),t.rect(x-1,59,3,2,"#ffd45e");for(let i of[-5,5])t.put(x+i,48,"#ffd45e")}),p.part(t=>{t.
ell(x-10,48,3.6,3.6,d),t.ell(x-9,49.5,2.6,2.2,b),t.rect(x-12,52,4,12,b),t.rect(x-12,52,1,12,e),t.rect(x-12,57,4,1,a),t.rect(x-12,63,5,3,d)}),p.part(t=>{t.ell(x+10,48,3.6,3.6,b),t.ell(
x+9,47,2,1.6,d),t.rect(x+9,52,4,7,b),t.rect(x+12,52,1,7,a),t.rect(x+8,58,5,4,d),t.rect(x+8,61,5,1,a)}),p.part(t=>{for(let i=0;i<11;i++){let y=28-Math.sin(i/10*Math.PI*.8)*5+i*.5;t.
rect(x-1-i,y,2,4-Math.abs(i-6)*.25,i%3===2?"#e8566a":"#c8283e")}}),p.part(t=>{t.ell(x,37,6,7,b),t.ell(x-1.6,35,3.6,4.4,d),t.rect(x-3,31,2,2,e),t.rect(x-6,36,13,3,a),t.rect(x-5,37,11,
1,"#20182c"),t.rect(x-6,35,13,1,e);for(let i of[-3,0,3])for(let j of[40,42])t.put(x+i,j,"#3a3450");t.rect(x-5,44,11,2,d),t.rect(x,30,1,5,"#ffd45e")}),p.oy-=9},throne2=(p,x,top)=>{let[
a,b,d]=tones(RED3);p.part(t=>{for(let y=top+8;y<80;y++)for(let i=-21;i<=21;i++){let f=Math.sin(i*.72);t.put(x+i,y,mix5(BLUE,"#141638",f>.4?.2:f>-.4?.36:.52))}});for(let y=top+14;y<
78;y+=9)for(let i of[-15,15])p.art(x+i-1,y,["c.c","ccc"],{c:"#8a7ac0"});for(let s of[-1,1])p.part(t=>{for(let y=top+6;y<80;y++){let v=y<56?(y-top)/(56-top):1-(y-56)/40,wide3=12-v*v*
6;for(let i=0;i<wide3;i++){let f=Math.sin(i/wide3*9+.6);t.put(x+s*(23-i),y,f>.4?d:f>-.3?b:mix5(b,a,.7))}}t.rect(x+s*20-3,55,6,2,"#ffd45e"),t.rect(x+s*17-1,57,2,5,GOLD3)});p.part(t=>{
for(let i=-25;i<=25;i++){let u=mod2(i+25,10),deep=5+Math.sqrt(Math.max(0,25-(u-5)**2))*.6;for(let j=0;j<deep;j++)t.put(x+i,top+3+j,j>deep-2?"#ffd45e":u<3?d:u<7?b:mix5(b,a,.6))}t.rect(
x-26,top,53,4,GOLD3),t.rect(x-26,top,53,1,"#ffe08a"),t.rect(x-26,top+3,53,1,"#9a6420");for(let i=-22;i<=22;i+=4)t.rect(x+i,top+1,2,1,"#fff0b8")});for(let i=-20;i<=20;i+=10)p.art(x+
i-1,top+12,["g","y","g"].map(k=>k+k),{g:GOLD3,y:"#ffe08a"});for(let[y,h,half]of[[86,7,28],[80,6,23]]){p.block(x-half,y,half*2+1,h,MARBLE),p.rect(x-half+1,y+1,half*2-1,1,"#fff8ec"),
p.rect(x-half,y+2,half*2+1,1,"#b8a4a4");for(let i=-half+6;i<half;i+=11)p.rect(x+i,y+3,1,h-4,"#c4b2ae")}for(let[y,h]of[[80,6],[86,7]])for(let i=-12;i<=12;i++)for(let j=0;j<h;j++)p.put(
x+i,y+j,Math.abs(i)>10?j<2?"#ffe08a":GOLD3:j<2?d:j===2?a:b);p.part(t=>{for(let y=33;y<70;y++){let h=arch(y,26,11);for(let i=Math.ceil(-h);i<=h;i++){let e=h-Math.abs(i);t.put(x+i,y,
e<1?i<0?"#ffe08a":"#b47820":e<2.6?i<0?"#f0b840":GOLD3:e<3.4?"#8a4a20":i<-3?d:i<4?b:mix5(b,a,.5))}}});for(let r=0;r<4;r++)for(let i=-1;i<=1;i++){let X2=x+i*5+(r%2?2.5:0),Y=42+r*5;Math.
abs(X2-x)>6||(p.put(X2,Y,"#ffd45e"),p.put(X2-1,Y+1,a),p.put(X2+1,Y+1,a),p.put(X2,Y-1,mix5(b,a,.5)))}p.part(t=>{t.art(x-5,22,["g....g....g","gg..ggg..gg","ggg.ggg.ggg","ggggggggggg",
"gbggrrrggbg","ggggrrrgggg",".ddddddddd."],{g:"#ffd45e",r:"#ff5a6e",b:"#6ac8ff",d:"#b47820"});for(let s of[-1,1])t.ell(x+s*11,37,1.6,1.6,"#ffe08a")}),p.part(t=>{t.rect(x-11,62,23,5,
b),t.rect(x-11,62,23,1,"#f08a90"),t.rect(x-10,63,21,1,d),t.rect(x-12,67,25,3,GOLD3),t.rect(x-12,67,25,1,"#ffe08a");for(let i=-10;i<=10;i+=5)t.rect(x+i,68,1,1,"#ff5a6e");for(let s of[
-1,1])t.rect(x+s*10-1,70,3,9,s<0?"#f0b840":"#b47820"),t.rect(x+s*10-2,77,5,2,"#ffd45e")});for(let s of[-1,1])p.part(t=>{t.rect(x+s*12-1,55,3,12,s<0?"#f0b840":"#b47820"),t.rect(x+s*
12-2,53,5,2,"#ffe08a"),t.ell(x+s*12,51.5,2,2,s<0?"#ffe08a":"#e8ac3a")})},portrait=(p,x,y)=>{p.part(t=>{t.rect(x-17,y,35,32,GOLD3),t.rect(x-17,y,35,1,"#ffe08a"),t.rect(x-17,y,1,32,"\
#ffe08a"),t.rect(x-17,y+31,35,1,"#8a5a1c"),t.rect(x+17,y,1,32,"#8a5a1c");for(let i=-15;i<17;i+=4)for(let j of[1,29])t.rect(x+i,y+j,2,1,"#fff0b8");for(let j=3;j<29;j+=4)for(let i of[
-16,16])t.rect(x+i,y+j,1,2,"#fff0b8");t.rect(x-14,y+3,29,26,"#7a4a20");for(let j=0;j<24;j++)for(let i=-13;i<=13;i++)t.put(x+i,y+4+j,Math.hypot(i+2,j-10)+th(x+i,y+j)*3<12?"#6a7a68":
"#46564e")});for(let j=0;j<9;j++){let h=7+j*.6;p.rect(x-h,y+19+j,h*2+1,1,j<3?"#fff4ec":RED3),j<3&&p.put(x-4+j*4,y+20+j%2,INK12)}p.rect(x-7,y+11,13,9,"#b07840"),p.rect(x-6,y+10,11,1,
"#c89058"),p.rect(x-9,y+14,6,6,"#8a5a38"),p.rect(x-9,y+14,6,1,"#a87048"),p.put(x-8,y+15,INK12),p.rect(x-2,y+13,3,1,INK12),p.put(x-1,y+14,INK12),p.rect(x+4,y+9,2,3,"#8a5a38"),p.art(
x-5,y+5,["g..g..g..","gg.g.gg..","ggggggg..","wwwwwwww."],{g:"#ffd45e",w:"#fff4ec"})},harp=(p,x)=>{shadow(p,x,92,30);for(let i=0;i<9;i++)p.line([[x-9+i*2,50+Math.abs(i-3)*.8],[x-7+
i*2,86-i*3.6]],"#fff4d8");p.part(t=>{for(let j=0;j<42;j++)t.rect(x-13+(j>36,0),47+j,3,1,mod2(j,7)===0?"#9a6420":"#f0b840");for(let j=0;j<42;j++)t.rect(x-13,47+j,1,1,"#ffe08a");for(let i=0;i<
24;i++)t.rect(x-11+i,46+Math.sin(i/5.4)*4-i*.1,1,3,i<12?"#ffd45e":GOLD3);for(let j=0;j<36;j++)t.rect(x+12-j*.56,50+j,4,1,j%9===0?"#ffe08a":"#c88a28");t.ell(x-12,45,3,3,"#ffe08a"),t.
ell(x-12,45,1.2,1.2,"#c88a28"),t.rect(x-15,87,18,4,"#c88a28"),t.rect(x-15,87,18,1,"#ffe08a")})},lustre=(p,x,y)=>{for(let j=T;j<y-14;j++)p.put(x+(j%3===0?1:0),j,j%3?"#8a5a1c":"#ffd4\
5e");p.part(t=>{t.ell(x,y-13,2,2,"#ffe08a"),t.rect(x-1,y-12,3,14,GOLD3),t.rect(x-1,y-12,1,14,"#ffe08a");for(let i=-16;i<=16;i++)t.rect(x+i,y+3-(i/16)**2*3,1,2,i<0?"#ffd45e":"#c88a2\
8");t.ell(x,y+6,3,2.4,GOLD3);for(let i of[-15,-9,0,9,15]){let b=y+(Math.abs(i)===9?2:0);t.rect(x+i-1,b,3,1,"#ffe08a"),t.rect(x+i,b-4,1,4,"#fff8e8"),t.rect(x+i+1,b-4,1,4,"#dccdb8")}});
for(let i of[-12,-6,0,6,12])p.art(x+i,y+7-Math.round((i/12)**2*2)+(i?0:3),["w","b","w"],{w:"#ffffff",b:"#a8dcf4"})};function throneRoom(more,{up,down:down2}={}){let p=sheet2(more,up,
down2),top=Math.round(T*.62);wall(p);let far=Math.ceil((R3-97)/BAY)+1;for(let k=-far;k<=far;k++){let x=97+k*BAY;if(!(x<L-50||x>R3+50)){if(k)k%2&&k!==1?banner(p,x,18+Math.round(T*.4),
40-Math.round(T*.22),k%4===3||k%4===-1?RED3:BLUE):k===-2?portrait(p,x,26+Math.round(T*.1)):k!==1&&glass(p,x,16+top,62,13,2);else{glass(p,x,8+top,71,21,3);for(let[i,y]of[[-15,51],[15,
51]])arms(p,x+i,y);p.art(x-4,50,["..r...r..",".rrr.rrr.","rrrrrrrrr","rwrrrrrrr",".rrrrrrr.","..rrrrr..","...rrr...","....r...."],{r:"#e8384e",w:"#ffc0c8"})}T<-100&&k&&(k%2||k===-2)&&
glass(p,x,T+18,T+18+Math.min(44,-T*.32),11,1)}}for(let k=-far;k<=far;k++)column2(p,97+BAY/2+k*BAY,T+11),sconce(p,97+BAY/2+k*BAY);p.rect(L,T,R3-L,6,"#8a2438"),p.rect(L,T,R3-L,1,"#5a\
1830"),p.rect(L,T+5,R3-L,1,"#ffe08a"),p.rect(L,T+6,R3-L,1,INK12);for(let x=L-mod2(L,8);x<R3;x+=8)p.art(x,T+1,[".g..","ggg.",".g.."],{g:"#e8ac3a"});for(let[x,y]of lustres())lustre(p,
x,y);for(let y=FLOOR2;y<B2;y++){let d2=y-58,v=1500/d2;for(let x=L;x<R3;x++){let u=(x-97)*30/d2/17+500.5,odd=(Math.floor(u)+Math.floor(v/9))%2,rim=u-Math.floor(u)<.045,vein=hash(Math.
floor(x/3+y*2.3)*1.7+y)>.93,c=odd?"#e8dac8":"#9c8494";p.put(x,y,rim?mix5(c,"#5a4860",.3):vein?mix5(c,odd?"#b8a0a0":"#b8a0b0",.55):c)}}p.rect(L,FLOOR2,R3-L,1,"#4a3c50"),p.rect(L,FLOOR2+
1,R3-L,1,"#c8b4a8");for(let y=FLOOR2+2;y<B2;y++)for(let x=58;x<124;x++){let i=x+(y-FLOOR2)*1.1-70,n=Math.floor(i/7);i>=0&&i<49&&mod2(i,7)>1&&th(x,y)>.2&&p.put(x,y,["#ff8a8a50","#ff\
e48a60","#8ac8ff50"][n%3])}throne2(p,THRONE,9+Math.round(T*.3));for(let k=-far;k<=far;k++){let x=97+k*BAY;if(k%2&&k!==1)armour(p,x);else if(k&&k!==1&&k!==-2)harp(p,x);else if(k===-2){
shadow(p,x,92,44);for(let s of[-1,1])p.block(x+s*16-1,80,3,11,GOLD3);p.block(x-20,76,41,5,RED3),p.rect(x-19,76,39,1,"#f08a90"),p.rect(x-20,81,41,1,"#ffd45e");for(let i=-14;i<=14;i+=
7)p.put(x+i,78,"#ffd45e")}}let[a,b,d]=tones(RED3);for(let y=93;y<102;y++)for(let x=L;x<R3;x++){let j=y-93,q=mod2(x,12),rug2=hash(x*2.1+y*9.7);p.put(x,y,j===0||j===8?"#6a1428":j===1||
j===7?q%3===0?"#b47820":j===1?"#ffd870":"#e0a030":Math.abs(q-6)+Math.abs(j-4)===2||q===6&&j===4?mix5("#ffd45e",RED3,.3):rug2>.86?mix5(b,d,.6):rug2<.14?mix5(b,a,.35):b)}for(let[x,y]of candles())
mod2(x-97-BAY/2,BAY)===0&&p.glow(x,y-2,26,26,"#ffb85a",.34);for(let[x,y]of lustres())p.glow(x,y-4,42,34,"#ffb85a",.36);return p.shade((x,y)=>Math.max(0,(Math.abs(x-p.w/2)-p.w/2+26)/
26)*.24+Math.max(0,1-(y-T)/26)*.22),p}var places_exports={};__export(places_exports,{brink:()=>brink,clouds:()=>clouds,floors:()=>floors2,harbour:()=>harbour,lantern:()=>lantern,pond:()=>pond,rainforest:()=>rainforest,
spring:()=>spring,steam:()=>steam3,street:()=>street,waterfall:()=>waterfall});var same2=c=>c;function mountains(p,{tops,base,to,c,seed=1,snow="#ffffff",cap=.42,haze,at:at4=same2,jag=4,cool="#4a5a94"}){let rock2=[mix5(c,cool,.62),mix5(c,cool,.36),c,mix5(c,"#f\
ff4e0",.24),mix5(c,"#fff8ec",.46)].map(q=>at4(q)),white=snow&&[mix5(snow,cool,.5),mix5(snow,cool,.3),mix5(snow,c,.2),snow,snow].map(q=>at4(q)),mist=haze&&at4(haze[0]);for(let x=L;x<
R3;x++){let best=null;for(let t of tops){let y=t[1]-Math.abs(x-t[0])/t[2]-rough(x,seed+2,6)*jag-hash(x+seed)*.8;(!best||y>best[0])&&(best=[y,t])}let[high2,[m,h,wide3]]=best,top=Math.
round(base-high2);for(let y=top;y<to;y++){let d=y-(base-h),u=x-m-(rough(d,seed+m,9)-.5)*d*.34,side=u<0?-1:1,q=Math.abs(u)-d*wide3*.52+rough(d,seed+5,13)*7,k=seed+m*.13+side,slope=bump(
q+1.6,k,5.5)-bump(q-1.6,k,5.5)+(bump(q*2+d*.6,k+4,3.4)-.5)*.3,v=-side*.34+slope*side*-.9+(th(x,y)-.5)*.12,s=v>.62?4:v>.24?3:v>-.12?2:v>-.5?1:0,line4=h*cap*(.72+bump(q,k+9,4)*.75)-(slope*
side>.18?3:0),one3=white&&d<line4&&!(d>5&&s===0&&hash(x*1.7+y*3.1)>.45)?white[s]:rock2[s];y===top&&(one3=white&&d<line4?white[3]:rock2[4]),haze&&y>haze[1]&&(y-haze[1])/(to-haze[1])+
(th(x,y)-.5)*.35>.5&&(one3=mix5(one3,mist,.42)),p.put(x,y,one3)}}}var chain=(seed,tall,gap,wide3=1)=>{let l=[];for(let k=Math.floor(L/gap)-1;k*gap<R3+gap;k++)l.push([k*gap+(hash(k+
seed)-.5)*gap*.6,tall*(.62+hash(k*3+seed)*.55),wide3*(.85+hash(k*7+seed)*.5)]);return l},strew=(n,from,to,seed,skip,draw3)=>{let l=[],span=Math.max(1,Math.min(to,102)-from);for(let more=0;from+
more*span<to;more++)for(let i=0;i<across(n);i++){let k=i+more*1e3,y=from+(more+hash(k*5.3+seed+9))*span;y<=to&&l.push([along2(hash(k*3.7+seed)),y,k])}for(let[x,y,k]of l.sort((a,b)=>a[1]-
b[1]))skip?.(x,y)||draw3(Math.round(x),Math.round(y),Math.min(1,(y-from)/span),hash(k*7.1+seed))};function tufts(p,n,from,to,[dark2,middle2,light2],{seed=1,skip}={}){strew(n,from,to,
seed,skip,(x,y,near3,k)=>{let blades=3+Math.round(near3*2+k*1.4);p.rect(x,y+1,blades-1,1,dark2);for(let i=0;i<blades;i++){let h=2+Math.round((1.4+near3*2.2)*(1-Math.abs(i/(blades-1)-
.5))+hash(i+k*90)*1.2),out=i<blades/3?-1:i>blades*2/3-.4?1:0;for(let j=0;j<h;j++)p.put(x+i+(j===h-1&&h>2?out:0),y-j,j===h-1?light2:j?middle2:dark2)}})}function ripples(p,n,from,to,light2,dark2,{
seed=1,skip,long=9}={}){strew(n,from,to,seed,skip,(x,y,near3,k)=>{let w=Math.round(long*(.6+near3*.7+k*.6));for(let i=0;i<w;i++){let u=i/(w-1)*2-1,j=Math.round(u*u*1.6);skip?.(x+i,
y+j)||(p.put(x+i,y+j,light2),Math.abs(u)<.8&&p.put(x+i,y+j+1,dark2))}})}function pebbles(p,n,from,to,c,{seed=1,skip}={}){let[a,b,d,e]=tones(c);strew(n,from,to,seed,skip,(x,y,near3,k)=>{
let w=k>.6?4:k>.25?3:2;p.rect(x,y+1,w+1,1,mix5(a,INK12,.3)+"90"),w>2&&p.rect(x+1,y-1,w-2,1,e),p.rect(x,y,w,1,b),p.put(x,y,d),p.put(x+w-1,y,a)})}function plaster(p,x,y,w,h,c,{seed=1,
foot="#a89a92"}={}){let[a,b,d]=tones(c);p.block(x,y,w,h,c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=hash((x+i)*2.3+(y+j)*7.9+seed);p.put(x+i,y+j,j<1?mix5(a,b,.35):j<2?mix5(a,
b,.7):i>w*.82?mix5(a,b,k>.85?.45:.66):k>.93?mix5(a,b,.7):k<.12||i<1?d:b)}let bx=x+2+Math.floor(hash(seed+4)*(w-9)),by=y+3+Math.floor(hash(seed+8)*Math.max(1,h-9));p.rect(bx,by,4,1,
mix5("#b8604a",c,.35)),p.rect(bx+1,by+1,4,1,mix5("#9c4c3e",c,.35));let[fa,fb,fd]=tones(foot);for(let i=0;i<w;i++){let k=Math.floor((x+i)/3);p.put(x+i,y+h-2,(x+i)%3===0?fa:hash(k+seed)>
.5?fd:fb),p.put(x+i,y+h-1,(x+i+1)%3===0?fa:fb)}}var steam3=(p,x,y,high2,seed,c="#fff4f0",f=0)=>{for(let j=0;j<high2;j++){let u=j/high2,half=Math.round(Math.sin(Math.min(1,u*1.15)*Math.PI)*2.6*(.7+.3*Math.sin(j/3+seed-f/4))),m=Math.
round(x+Math.sin(j/5.5+seed-f/7)*(1+u*4)),a=u<.35?"9c":u<.7?"74":"44";p.rect(m-half,y-j,half*2+1,1,c+a),half>1&&p.rect(m-half+1,y-j,half,1,c+"50")}};function spring(more,{up,down:down2}={}){
let p=sheet2(more,up,down2);sky(p,["#3d3a7c","#5a4590","#80529b","#aa649c","#d57d92","#f29d86","#fbc08d","#ffdfa8"],72),stars(p,16,26,["#ffffff","#c9b6ea","#9486c8"],4),disc(p,128,
50,9,"#ffe9b0"),disc(p,128,50,7,"#fff6d8");for(let[x,y,w]of[[20,36,34],[92,24,26],[140,42,40],[58,46,30]])p.rect(x,y,w,1,"#f6b0a4"),p.rect(x+4,y-1,w*.6,1,"#ffd0b4"),p.rect(x-6,y+1,
w*.7,1,"#c97a9a");high(p,["#e8a8b8","#c98cb4","#a074ac","#7c5c9c"]);let peak=26+Math.round(T*.32);mountains(p,{tops:[[92,78-peak,1.55]],base:78,to:78,c:"#8a6ab0",cool:"#3f3478",snow:"\
#ffe6dc",cap:.4,seed:6,jag:2,haze:["#e0a0b8",56]});for(let[seed,base,tall,long,c,mist]of[[4,66,12,34,"#8a6aa2","#c98fae"],[9,72,11,22,"#66538c","#a679a4"]])for(let x=L;x<R3;x++){let top=Math.
round(base-rough(x,seed,long)*tall);for(let y=top;y<80;y++){let v=(y-top)/(80-top);p.put(x,y,y===top?mix5(c,"#ffd0c0",.35):v+(th(x,y)-.5)*.2>.62?mist:c)}}for(let k=Math.floor(L/6)-
1;k*6<R3+6;k++){let x=k*6+Math.round(hash(k+9)*3),h=9+Math.round(hash(k*3+2)*8);for(let j=0;j<h;j++){let w=Math.round(j%4*.5+j*.24);p.rect(x-w,80-h+j,w*2+1,1,"#3d3564"),p.rect(x+1,
80-h+j,w,1,"#544880")}}let hx=142,end=Math.min(R3,232);more&&tree(p,262,84,60-T*.4,22-T*.1,"#d8502f",{seed:6,bark:"#5a3a38",ink:"#2a1a28"}),p.wood(hx,46,end-hx,34,"#6e4433",0);for(let x=hx;x<
end;x+=13)p.rect(x,46,2,34,"#472b28");for(let x of[hx+4,hx+17,hx+58,hx+71])if(!(x>end-8)){p.rect(x,52,9,17,"#ffdf9a"),p.rect(x,52,9,5,"#fff2c4"),p.rect(x+4,52,1,17,"#8a5638");for(let y of[
57,63])p.rect(x,y,9,1,"#8a5638")}p.rect(hx+30,50,22,30,"#2f1f2a"),p.rect(hx+32,58,18,22,"#ffc673");for(let i=0;i<4;i++)p.rect(hx+30+i*5.5,51,5,13,i%2?"#2f5d8e":"#356aa0"),p.rect(hx+
30+i*5.5,51,1,13,"#5b93c4");p.art(hx+38,53,[".w..w.w","w..w..w",".w..w.w",".......","w.....w",".wwwww."],{w:"#fff4dc"}),p.part(t=>{for(let j=0;j<13;j++){let x=hx-12+Math.round(18*(1-
((j+1)/13)**1.8));for(let q=x;q<Math.min(R3,248-(x-hx));q++)t.put(q,34+j,j>10?"#2a2440":(q+(j>>2)*2)%5===0?"#332d50":j%4===0?"#6a6796":"#4a4672")}}),p.glow(hx+14,62,34,26,"#ffb35a",
.5),p.glow(hx+41,70,28,24,"#ffb35a",.5);let grown=-T*.42;for(let[x,h,r,c,seed]of[[-104,66,25,"#f0a0c0",5],[-46,62,23,"#d8502f",9],[14,74,27,"#ee94b8",4]])x>L-30&&tree(p,x,80,h+grown,
r+grown*.22,c,{seed,bark:"#5a3a44",flat:.66,ink:"#3a1f38"});for(let x=Math.floor(L/4)*4;x<46;x+=4){let top=50+(x%8?1:0);p.rect(x,top,4,30,"#a8874a"),p.rect(x,top,1,30,"#e0c07a"),p.
rect(x+3,top,1,30,"#6d5230");for(let y=top+7+mod2(x,3)*2;y<78;y+=11)p.rect(x,y,4,1,"#6d5230");p.rect(x,top-1,4,1,INK12)}p.rect(46,50,1,30,INK12);for(let y of[56,71]){p.rect(L,y,46-
L,2,"#7d5c34"),p.rect(L,y,46-L,1,"#c49a5a");for(let x=2-Math.floor(more/8)*8;x<46;x+=8)p.rect(x,y-1,1,4,"#33242a")}full(p,78,26,"#6d5a6a");for(let y=78;y<91;y++)for(let x=20;x<176;x++)
if(((x-98)/78)**2+((y-84)/7)**2<1){let v=(y-77)/13;p.put(x,y,v<.3?"#3f8c96":v<.62?"#55aaa8":"#77c6b6"),hash(Math.floor(x/5)+y*13)>.78&&p.put(x,y,"#a9e6cc"),Math.abs(x-128+Math.sin(
y*2)*3)<6&&y&1&&p.put(x,y,"#ffe3a8")}for(let y=89;y<B2;y++)for(let x=L;x<R3;x++){if(((x-98)/80)**2+((y-84)/8.5)**2<1)continue;let r=y<95?0:1,k=Math.floor((x+r*13)/24),c=mix5("#8a72\
80","#9d8490",hash(k+r*9)),f=mod2(x+r*13,24);p.put(x,y,f===0||y===95?"#5b4a5e":f===1||y===96?"#b79ca2":hash(x*1.7+y*31)>.95?"#7c6674":c)}for(let[x,y,w,h,c]of[[22,88,17,9,"#77697e"],
[39,91,13,6,"#8a7a8a"],[55,92,14,6,"#74667a"],[146,92,15,7,"#80708a"],[131,93,13,5,"#6d6076"],[164,91,14,8,"#8a7a8a"],[181,88,16,10,"#74667a"]])stone(p,x,y,w,h,c);let lx=53;shadow(
p,lx,97,20),p.block(lx-6,93,13,4,"#8b8296"),p.block(lx-2,81,5,12,"#7d7488"),p.block(lx-5,78,11,3,"#968ca0"),p.block(lx-4,69,9,9,"#7d7488"),p.rect(lx-2,71,5,5,"#ffd774"),p.rect(lx-1,
72,3,3,"#fff4c0"),p.part(t=>[5,7,9].forEach((h,j)=>t.rect(lx-h,66+j,h*2+1,1,j?"#756c82":"#a89fb2"))),p.block(lx-1,62,3,3,"#968ca0"),p.glow(lx,73,34,30,"#ffb04a",.65),shadow(p,141,101,
18),p.wood(134,92,14,9,"#b87c48"),p.rect(134,95,14,1,"#ffd98a"),p.part(t=>{t.rect(135,89,9,4,"#fff4e4"),t.rect(135,91,9,1,"#e8a0a0")});for(let[x,y]of[[84,86],[76,90],[62,95],[18,96],
[106,82],[150,87],[112,98],[30,99]])p.rect(x,y,2,1,"#ffc4d8"),p.put(x,y+1,"#d87ca4");return p}function clouds(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#15143f",
"#1d1c52","#292766","#38337b","#4e418f","#6d519e","#9365a8","#bd7fae"],78),stars(p,90,62,["#ffffff","#b9b4f0","#7a74c0"],8);for(let x=L;x<R3;x++)for(let j=-9;j<9;j++){let y=46+T*.5-
x*.2+j;hash(x*3.3+j*17)>.9+Math.abs(j)*.011&&p.put(x,y,hash(x+j)>.6?"#d8ccff":"#7f74c8")}let mx=126,my=29+Math.round(T*.42);for(let[r,c]of[[27,"#8f86ff22"],[22,"#a79cff30"]])p.ell(
mx,my,r,r,c);for(let y=-15;y<=15;y++)for(let x=-15;x<=15;x++)if(x*x+y*y<=232){let far=Math.hypot(x-3,y+3);p.put(mx+x,my+y,far<9?"#fffbe6":far<15.4?"#fdeebc":"#ecd097")}for(let[x,y,
r]of[[-5,-4,3],[4,5,4],[-7,6,2],[6,-7,2],[0,10,2]])disc(p,mx+x,my+y,r,"#e8cd96"),disc(p,mx+x+1,my+y+1,r-1,"#f3dcab");let bank=(seed,base,gap,w,h,cols)=>{for(let k=Math.floor((L-w/2)/
gap);k*gap<R3+w/2;k++){let x=k*gap+hash(k+seed)*gap*.5,side=Math.min(1,Math.abs(x-122)/80);cumulus(p,x,base,w*(.8+hash(k*3+seed)*.5),h*(.4+side*.4+hash(k*5+seed)*.4),cols,seed+k)}for(let x=L;x<
R3;x++)for(let y=base-2;y<92;y++)p.put(x,y,cols[y-base>4+rough(x,seed,12)*4?3:2])};bank(3,68,44,60,26-T*.34,["#a489c6","#7f6bb2","#64579f","#544c90"]),bank(11,80,38,52,22-T*.08,["#\
dcbce0","#b39cd4","#8d7fc0","#776bb0"]),puff(p,[[34,63,7],[24,69,6],[44,68,6],[14,71,4],[54,71,4]],["#f3e2f6","#cdbce6","#9b8fcc","#7269b0"],74),p.part(t=>{for(let y=30;y<62;y++){let half=1+
(y-30)/9;t.put(38-half,y,"#d8d4f0"),t.put(38+half,y,"#8f8ac0"),y%6===0?t.rect(38-half,y,half*2,1,"#b4aede"):t.put(38-half+y%6/6*half*2,y,"#8f8ac0")}}),p.block(35,45,5,3,"#8f8ac0");
let bowl=(t,r,c)=>{for(let y=-11;y<=11;y++)for(let x=-11;x<=11;x++){let u=(x+y*.62)/1.177,v=(y-x*.62)/1.177;(u/(r*.62))**2+(v/r)**2<=1&&t.put(28+x,44+y,typeof c=="function"?c(u/r,v/
r):c)}};p.part(t=>{bowl(t,10,"#ffffff"),bowl(t,8.7,(u,v)=>Math.abs(v)<.07||Math.abs(u)<.05?"#b4aede":u+v*.3>.22?"#efeafc":u+v*.3>-.2?"#cfc8ea":"#9d95cc")}),p.part(t=>{for(let i=0;i<
9;i++)t.rect(20+i,36+i,2,1,i<5?"#d8d4f0":"#6a639e");t.rect(18,34,4,4,"#5de0ff"),t.rect(18,34,2,2,"#d8f8ff")}),p.rect(38,27,1,3,INK12),p.rect(37,25,3,3,"#ff5a6e"),p.glow(38,26,8,8,"\
#ff5a6e",.7),puff(p,[[38,66,6],[30,67,5],[47,68,5],[22,69,4],[55,70,3]],["#fbf0fb","#dccdee","#aca0d6","#7d74b8"],73);let l=[];for(let i=0;i<(R3-L)/10+2;i++)l.push([L+i*10-4,95+hash(
i+4)*3-Math.min(9,Math.abs(L+i*10-100)*.09),8+hash(i+8)*3]);puff(p,l,["#ffffff","#e8dff8","#c1b4e4","#968ccb"],B2);for(let y=92;y<B2;y++)for(let x=L;x<R3;x++){let v=(y-91)/13,row3=Math.
floor((y-90)/5),f=mod2(x+row3*11+rough(row3*9,3,5)*9,22)-11,r=(y-90-row3*5)/5-(1-(f/11)**2)*.55,k=v*.5+r*.55+(th(x,y)-.5)*.22;p.put(x,y,k<.02?"#ffffff":k<.42?"#e8dff8":k<.72?"#d2c7\
ee":"#b9addf")}for(let i=0;i<across(20);i++)p.rect(along2(hash(i+70)),94+hash(i+80)*9,5+hash(i)*9,1,i%2?"#ffffff":"#b9addf");return shadow(p,134,96,14),p.block(130,91,9,5,"#5a5490"),
p.block(133,77,3,14,"#8f8ac0"),p.part(t=>{t.ell(134,72,5,5,"#aef0ff"),t.ell(133,71,3,3,"#f2fdff")}),p.glow(134,73,36,32,"#7fe0ff",.45),p}var leaf=(p,x,y,dx,dy,w,c,bend=0,cuts=0)=>p.
part(t=>{let[a,b,d,e]=tones(c),long=Math.hypot(dx,dy),n=Math.ceil(long*1.6),nx=-dy/long,ny=dx/long;for(let k=0;k<=n;k++){let u=k/n,mx=x+dx*u,my=y+dy*u+bend*u*u,h=Math.sin(Math.min(
1,u*.94+.06)*Math.PI)**.75*w;for(let s=-h;s<=h;s+=.5){if(cuts&&Math.abs(s)>h*.45&&(k+Math.round(Math.abs(s)))%cuts<2)continue;let vein=(k+Math.round(Math.abs(s)*1.2))%7===0;t.put(mx+
nx*s,my+ny*s,vein?s<0?b:a:s<-h*.55?d:s<0?mix5(b,d,.5):s>h*.6?a:b)}}for(let k=0;k<=n;k++)t.put(x+dx*k/n,y+dy*k/n+bend*(k/n)**2,e)},"#10261f"),orchid=(p,x,y,c)=>{let[a,b,,e]=tones(c);
p.part(t=>t.art(x-3,y-2,[".ee.bb.","eebebbb",".bbyba.","..byb..",".bb.ba."],{a,b,e,y:"#ffe27a"}),"#3a1538")},brink=()=>25+Math.round(T*.5),waterfall=(p,f,from,to)=>{for(let y=from;y<
to;y++){let h=9+(y-from)*.05+rough(y,4,12)*2,m=141+(rough(y,3,26)-.5)*4;for(let x=Math.floor(m-h);x<=m+h;x++){let d=Math.abs(x-m)/h,k=Math.floor((x-m)/2),v=hash(k*5.7+Math.floor((y-
f*2+hash(k)*23)/11));p.put(x,y,d>.86?"#6fb4c4":v>.6?"#ffffff":v>.28?"#cdf2f4":"#93d6e2")}}};function rainforest(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#d9f2b0",
"#b9e4a4","#93d09a","#6fb98f","#559f82","#438a76"],90,T);let trunks=(seed,gap,w,c,top)=>{for(let x=L-6-mod2(L,gap);x<R3+6;x+=gap*(.7+hash(x+seed)*.7)){let k=w*(.7+hash(x*2+seed)*.6);
for(let y=T;y<90;y++){let m=x+Math.sin(y/19+x)*1.6,h=k+Math.max(0,y-66)**1.5*.035;if(p.rect(m-h,y,h*2,1,c),p.rect(m-h,y,Math.max(1,h*.5),1,mix5(c,"#e8ffc0",.18)),w>2)for(let i=Math.
ceil(-h)+1;i<h;i++){let k2=hash(i*7+Math.floor((y+hash(i+x)*9)/6)*3+x);k2>.72&&p.put(m+i,y,mix5(c,k2>.9?"#a8e08a":"#1c4c48",k2>.9?.4:.3))}}crown3(p,x,T+top+hash(x+seed)*8,17,mix5(c,
"#5fc07a",.35),Math.floor(seed+x),.62)}};trunks(3,25,1.6,"#7fbd92",10);for(let y=40;y<90;y++)for(let x=L;x<R3;x++)y>47+rough(x,15,30)*14&&p.put(x,y,y>66+rough(x,19,24)*10?"#b4e4b26\
0":"#b4e4b240");trunks(8,34,2.8,"#4b8c74",3);for(let y=T;y<88;y++)for(let[x,w]of[[52,7],[70,4],[98,9]])for(let i=0;i<w+Math.max(0,y)*.06;i++)p.put(x+i-y*.32,y,y<40?"#f4ffcf4c":y<66?
"#f4ffcf36":"#f4ffcf1e");let step3=brink()+(74-brink())*.45,cliff=x=>x<113?step3+rough(x,9,9)*5+Math.max(0,100-x)*2.2:brink()-2+rough(x,17,15)*8*(Math.abs(x-141)<14?0:1);for(let x=82;x<
R3;x++){let top=Math.round(cliff(x)),moss=3+bump(x,2,3)*5;for(let y=top;y<90;y++)y<top+moss?p.put(x,y,y===top?"#b4e87a":y<top+2?"#7cc463":"#4f9a55"):rock(p,x,y,"#55776f",5);if(hash(
x*1.3)>.8&&Math.abs(x-141)>13)for(let j=0;j<6+hash(x)*14;j++)p.put(x+(j>5?1:0),top+moss+j,j%3?"#4f9a55":"#8fd062")}waterfall(p,0,brink(),84);for(let x=130;x<152;x++)p.rect(x,brink()-
1,1,2,x%5?"#e4faff":"#a8dfe8");for(let y=80;y<92;y++)for(let x=70;x<R3;x++){if(((x-146)/74)**2+((y-85)/6.4)**2>1&&x<146)continue;let v=(y-80)/12,l=hash(Math.floor((x+y*5)/6)+y*17);
p.put(x,y,l>.84?"#b8f0e4":v<.35?"#2f8a90":v<.7?"#3fa39c":"#5cbcaa")}puff(p,[[128,83,4],[135,81,5],[142,82,6],[150,81,5],[156,83,4]],["#ffffff","#f0fcff","#cdeff4","#a5dce4"],87);for(let x=L;x<
R3;x++){let top=Math.round(88+rough(x,7,18)*3);for(let y=top;y<B2;y++){let v=(y-top)/16+(th(x,y)-.5)*.3,k=hash(x*3.1+y*13);p.put(x,y,y===top?"#b2e070":v<.28?"#6db554":v<.62?"#4b954\
c":"#357844"),k>.972&&p.rect(x,y,2,1,k>.988?"#c8a050":"#8fd062")}hash(x*1.9)>.6&&p.rect(x,top-1-hash(x)*2,1,2,"#8fd062")}tufts(p,40,91,B2-2,["#2f6c42","#5aa84e","#a4dc6c"],{seed:5}),
pebbles(p,8,92,B2-2,"#8a9a8c",{seed:3}),shadow(p,164,98,44),p.part(t=>{for(let i=0;i<40;i++)for(let j=0;j<9;j++)t.put(143+i,89+j,j===0?"#a8d868":j===1?"#6fb050":(i*3+j*11)%17<2?"#4\
a3228":j<4?"#a5764c":j<7?"#835838":"#60402e");t.ell(183,93,3,4.3,"#e0b880"),t.ell(183,93,1.6,2.6,"#a87848"),t.put(183,93,"#e0b880")});for(let[x,k]of[[150,0],[156,1]])p.part(t=>{t.rect(
x,84+k,2,5-k,"#ffe8d0"),t.rect(x-2,82+k,6,2,"#ff7a5a"),t.rect(x-1,81+k,4,1,"#ffb08a"),t.put(x,82+k,"#fff4e0")});for(let[x,long,seed]of[[40,38,1],[58,26,4],[104,21,2],[116,30,6],[172,
40,3],[L+6,44,5]])for(let y=T;y<long;y++){let m=x+Math.sin(y/9+seed)*2;if(p.put(m,y,"#1f4a38"),p.put(m+1,y,"#3f8a50"),mod2(y,5)===seed%5){let s=y%2?1:-1;p.rect(m+(s>0?2:-3),y,3,2,"\
#5fb45a"),p.rect(m+(s>0?2:-3),y,3,1,"#96dc6e")}}return shadow(p,24,98,46),leaf(p,22,97,-18,-34,8,"#2f8a58",6),leaf(p,24,97,6,-46,9,"#3a9c5c",4,9),leaf(p,26,97,28,-30,8,"#46ac5e",10),
leaf(p,20,98,-26,-14,6,"#46ac5e",8),leaf(p,28,98,24,-10,5,"#2f8a58",8),orchid(p,30,82,"#e86ac0"),orchid(p,37,87,"#f08ad0"),orchid(p,24,88,"#c85ad8"),leaf(p,R3+4,T+26,-36,6,8,"#2f8a\
58",14,8),leaf(p,R3+4,T+12,-46,4,8,"#3a9c5c",12),leaf(p,L-4,T+6,40,4,8,"#3a9c5c",14,9),leaf(p,L-4,T+18,26,4,6,"#2f8a58",14),p}var cottage=(p,x,y,w,h,wall2,roof2,seed=0)=>{let[ra,rb,
rd]=tones(roof2);p.block(x+w*.68,y-h-13,5,12,"#a5685a"),p.rect(x+w*.68,y-h-10,5,1,"#7c4a44"),p.rect(x+w*.68,y-h-7,5,1,"#7c4a44"),plaster(p,x,y-h,w,h,wall2,{seed:seed+2}),p.part(t=>{
for(let j=0;j<11;j++)for(let i=-3+(10-j)*.75;i<w+3-(10-j)*.75;i++)t.put(x+i,y-h-9+j,j%3===2||(Math.round(i)+j/3*2)%4<1?ra:j<4?rd:rb)});let dx=x+Math.round(w*(seed%2?.16:.62));p.part(
t=>{t.rect(dx,y-11,6,11,"#7a4a38"),t.rect(dx,y-11,2,11,"#a86a4c")}),p.put(dx+4,y-5,"#ffd45e");for(let q=x+3;q<x+w-6;q+=9)if(q+5<dx-1||q>dx+7){p.block(q,y-h+5,5,5,"#8fd0ea"),p.rect(
q+2,y-h+5,1,5,"#fff8e8"),p.rect(q-1,y-h+11,7,2,"#5aa84e");for(let i=0;i<3;i++)p.put(q+i*2+(seed&1),y-h+10,i%2?"#ff7a8a":"#ffd45e")}};function pond(more,{up,down:down2}={}){let p=sheet2(
more,up,down2);sky(p,["#5cb4f0","#78c4f4","#98d5f7","#b9e4f8","#d9f1f4"],66);let cl=["#ffffff","#ffffff","#e4f1fa","#c4e0f2"];high(p,cl),puff(p,[[70,30,5],[79,27,7],[89,29,6],[97,32,
4],[62,33,3]],cl,35),puff(p,[[150,25,4],[157,23,5],[165,25,4]],cl,28);let hill2=(seed,base,up2,long,c2)=>{for(let x=L;x<R3;x++){let top=Math.round(base-rough(x,seed,long)*up2);for(let y=top;y<
84;y++)p.put(x,y,y===top?mix5(c2,"#ffffc0",.4):(x+(y-top)*3)%14===0?mix5(c2,"#205030",.16):c2)}};hill2(4,64,18,46,"#9fd492"),hill2(9,70,14,38,"#7cc274");for(let x=L;x<R3;x+=11+hash(
x)*14)crown3(p,x,63-hash(x+4)*3,4,"#4f9f62",x);let c=Math.round(T*.2);p.block(110,42+c,9,28-c,"#e4dcd0"),p.rect(111,60+c,7,1,"#b8aca4"),p.part(t=>{for(let j=0;j<14;j++)t.rect(114-j*
.45,28+c+j,1+j*.9,1,j%3===2?"#4a5a80":j*.45<1?"#8aa0c4":"#6a80a8")}),p.rect(114,23+c,1,5,INK12),p.rect(113,24+c,3,1,INK12),p.part(t=>t.ell(114,48+c,2.4,2.4,"#fff8e4")),p.put(114,47+
c,INK12),p.put(114,48+c,INK12),p.put(115,48+c,INK12);for(let y=55+c;y<66;y+=9)for(let x of[112,116])p.rect(x,y,1,4,"#5a7aa0");if(more>24){p.part(t=>{let[a,b,d]=tones("#e8dcc8");for(let j=0;j<
34;j++){let h=5+j*.13;for(let i=-h;i<=h;i++)t.put(-52+i,38+j,i<-h*.4?d:i>h*.45?a:b)}for(let j=0;j<6;j++)t.rect(-54-j*.6,32+j,5+j*1.2,1,j>4?"#5a3a34":"#a8583c");t.rect(-54,62,5,10,"\
#7a4a38"),t.rect(-53,46,3,4,"#5aa0c8")});for(let[i,j]of[[1,-1],[-1,-1],[1,1],[-1,1]])p.part(t=>{for(let k=3;k<17;k++)t.rect(-52+i*k,38+j*k,2,1,"#8a6a50"),k>5&&t.rect(-52+i*k+(i>0?2:
-3),38+j*k,3,1,k%3?"#fff6e4":"#d0c0aa")});p.part(t=>t.ell(-52,38,1.4,1.4,"#5a3a34"))}for(let i=0,x=128;x<R3+6;i++,x+=37)cottage(p,x,72,27,18-i%2*2,i%2?"#f2cf9c":"#f6ead6",i%2?"#c86\
03e":"#a8583c",i+1);cottage(p,74,71,24,15,"#f2d8a8","#c8743e",0);for(let i=0,x=-30;x>L-30;i++,x-=i===1?64:34)cottage(p,x,72,27,17,i%2?"#f6ead6":"#f2cf9c","#b8603e",i);for(let x=L;x<
R3;x+=5)crown3(p,x,73+hash(x)*1.5,4,"#4a9a52",x);full(p,74,30,"#79c25c");for(let y=74;y<B2;y++)for(let x=L;x<R3;x++){let v=(y-74)/30+(th(x,y)-.5)*.16;p.put(x,y,v<.18?"#9ad868":v<.55?
"#80c85c":v<.85?"#69b554":"#559f4c"),hash(x*2.7+y*19)>.975&&p.rect(x,y-1,1,2,"#4a9448")}let water2=(x,y)=>((x-92)/67)**2+((y-84)/9.5)**2<1;tufts(p,58,78,B2-1,["#4a9448","#62b052","\
#c4ee84"],{seed:7,skip:water2});for(let y=76;y<93;y++)for(let x=28;x<156;x++){let e=((x-92)/(62+rough(y,3,5)*3))**2+((y-84)/7.4)**2;if(e>=1)continue;let l=hash(Math.floor((x+y*7)/6)+
y*23),v=(y-77)/14;p.put(x,y,e>.86?y<84?"#8a6a48":"#d8c08a":l>.88?"#e4faff":v<.35?"#3f94cc":v<.7?"#58aedd":"#7cc8e8")}for(let[x,y]of[[60,82],[73,87],[122,80],[134,85]])p.rect(x-3,y,
7,2,"#3f8f4c"),p.rect(x-3,y,6,1,"#7cd068"),p.put(x+1,y+1,"#58aedd");p.art(71,84,[".w.w.","wpwpw",".pyp."],{w:"#ffffff",p:"#ffb0cc",y:"#ffe27a"});let reeds=(x,y,n,seed)=>{for(let i=0;i<
n;i++){let q=x+i*2.4,h=12+hash(i+seed)*11,lean2=(hash(i+seed+8)-.5)*5;p.line([[q,y],[q+lean2,y-h]],i%2?"#3f8a48":"#5fae50"),i%2===0&&(p.rect(q+lean2-1,y-h-5,2,6,"#7a4a2e"),p.rect(q+
lean2-1,y-h-5,1,6,"#b0764a"))}};reeds(41,90,8,3),reeds(140,87,6,11),shadow(p,164,97,12),p.block(163,74,2,23,"#9a6a44"),p.block(152,55,25,21,"#fff8ea"),p.part(t=>{t.ell(164,65,8.4,8.4,
"#e03c36"),t.ell(164,65,6.4,6.4,"#ffffff")},"#e03c36"),p.art(158,60,["..kk........","okkk........","..kk........","..kk....kk..","..kkkkkkkk..","...kkkkkkk..","...kkkkkk...","....k\
kkk....",".....k.k....","....oo.oo..."],{k:"#3a3444",o:"#f08a2c"});for(let i=-5;i<=5;i++)p.rect(164+i,65+i,1,1,"#e03c36");let wy=24+Math.round(T*.42),wx=13;shadow(p,wx,91,26),p.part(
t=>{let[a,b,d]=tones("#7a5a44");for(let y=wy;y<91;y++){let h=3.4+Math.max(0,y-80)**1.6*.12+Math.max(0,wy+12-y)*.2,m=wx+Math.sin(y/13)*1.4;for(let i=-h;i<=h;i++)t.put(m+i,y,hash(Math.
round(i)*3+Math.floor(y/7))>.72?a:i<-h*.3?d:i>h*.4?a:b)}},"#2c2020");let strands=(n,wide3,from,long,cols,seed)=>{for(let k=0;k<n;k++){let u=k/(n-1)*2-1,x=wx+u*wide3,top=from+u*u*13,
end=top+long*(.62+hash(k+seed)*.5)-(1-Math.abs(u))*long*.32;for(let y=Math.round(top);y<end;y++){let m=x+u*Math.min(6,(y-top)*.3)+Math.sin(y/9+k*2)*1.1;p.put(m,y,cols[2]),mod2(y+k,
3)<2&&p.rect(mod2(y+k,6)<3?m-1:m,y,2,1,cols[y-top<long*.4?0:1])}p.put(x+u*6,Math.round(end),cols[1])}},drop2=40-T*.2;strands(24,40,wy-10,drop2,["#5a9c4c","#4a8a46","#3c763e"],3),crown3(
p,wx,wy-7,32,"#7cbc52",5,.4),strands(20,43,wy-9,drop2+5,["#b4e47a","#8cc85c","#64a64c"],9);let bx=8;shadow(p,bx+17,98,44);for(let x of[bx,bx+32])p.block(x,78,2,20,"#5a5a6e");for(let y of[
77,82])p.wood(bx-3,y,40,3,"#b87a48");p.wood(bx-4,88,42,4,"#c88850"),p.part(t=>{t.rect(bx+17,83,11,2,"#f2c880"),t.rect(bx+18,82,9,1,"#fbe2a8"),t.rect(bx+17,85,11,1,"#6fc05c"),t.rect(
bx+17,86,11,2,"#e8b468")});for(let[x,y,c2]of[[118,97,"#ffffff"],[126,101,"#ffe27a"],[62,100,"#ffffff"],[148,100,"#ff9ab8"],[180,95,"#ffffff"],[76,96,"#ffe27a"]])p.rect(x-1,y,3,1,c2),
p.rect(x,y-1,1,3,c2),p.put(x,y,"#f0a030");return p}var lantern=()=>({x:151,y:27+Math.round(T*.42)});function harbour(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#4\
a8fd8","#6aa8e4","#90c2ee","#b8d9f2","#e2e6e8","#fbe4c4","#ffd8a4"],64);let cl=["#fffaf0","#fff0e0","#e0dcec","#b4c4e4"];high(p,cl),puff(p,[[20,40,5],[30,36,8],[42,38,7],[52,42,4],
[10,43,4]],cl,46),puff(p,[[104,29,4],[112,26,6],[121,28,5]],cl,32);for(let x=L;x<R3;x++){let h=Math.max(0,rough(x,6,34)*13-2.5);for(let j=0;j<h;j++)p.put(x,63-j,j>h-2?"#b4cfe4":"#8\
fb2d4")}for(let y=64;y<B2;y++)for(let x=L;x<R3;x++){let v=(y-64)/26+(th(x,y)-.5)*.14,l=hash(Math.floor((x+y*9)/(4+(y-60)*.22))+y*19);p.put(x,y,y===64?"#e8f0e8":l>.87?v<.4?"#a8daf0":
"#6fc4e0":v<.25?"#4a98cc":v<.6?"#3480bc":v<.9?"#286aa8":"#1f5894")}p.ox-=38,p.part(t=>{t.poly([[84,64],[104,64],[100,70],[87,70]],"#3a6a5a"),t.rect(85,65,18,1,"#f2ead8"),t.rect(94,
40,1,24,"#7a4a34");for(let j=0;j<20;j++)t.rect(96,42+j,1+j*.42,1,j%6===5?"#c8503c":"#ec7a54"),j>4&&t.rect(93-j*.42,42+j,j*.42,1,"#fff2dc")}),p.rect(86,67,16,1,"#2a5046"),p.rect(88,
69,12,1,"#2a5046");for(let x of[89,93,97])p.put(x,66,"#f2ead8");for(let j of[9,14,19])p.rect(93-j*.42,42+j,j*.42,1,"#d8c8b8");p.rect(94,37,4,2,"#e8483c"),p.rect(82,71,24,1,"#cdeef8"),
p.ox+=38,more&&p.part(t=>{for(let j=0;j<9;j++)t.rect(-34-j*.4,62+j,3+j*.8,1,j>2&&j<6?"#ffffff":"#e2503e");t.rect(-40,71,15,2,"#a83a38"),t.rect(-33,59,1,3,"#ffe27a")});for(let x=120;x<
R3;x++){let top=76-Math.sin(Math.min(1,(x-120)/28)*Math.PI*.5)*17+rough(x,9,8)*5;for(let y=Math.round(top);y<90;y++){let d=y-top;d<3+bump(x,4,3)*3?p.put(x,y,d<1?"#cdea8c":d<2?"#94c\
868":"#6ba658"):rock(p,x,y,y>86?"#55525f":"#8a7e86",3,14,9)}}for(let x=118;x<R3;x++)hash(x)>.25&&p.rect(x,89+(hash(x*2)>.5?1:0),1,2,"#e8faff");let{x:lx,y:ly}=lantern();p.part(t=>{for(let y=ly+
5;y<63;y++){let h=5+(y-ly-5)*(T<-30?.055:.08),red=mod2(Math.floor((62-y)/7),2)===1;for(let i=-h;i<=h;i++){let u=i/h,k=u<-.55?0:u<-.1?1:u<.5?2:3;t.put(lx+i,y,(red?["#ff9478","#ee605\
0","#d8423e","#9c2a3a"]:["#ffffff","#fbf4e8","#ece2d8","#bcb0c0"])[k])}}});for(let y=41-Math.floor((41-ly-9)/14)*14;y<50;y+=14)p.block(lx-1,y,3,4,"#3a4a70"),p.put(lx-1,y,"#8fb0dc");
p.block(lx-2,53,5,9,"#3a5a80"),p.put(lx+1,58,"#ffd45e"),p.block(lx-8,ly+3,17,2,"#4a5474");for(let x=lx-8;x<lx+10;x+=4)p.rect(x,ly,1,3,"#2c3450");p.rect(lx-8,ly-1,17,1,"#2c3450"),p.
part(t=>{t.rect(lx-4,ly-4,9,7,"#ffe89a"),t.rect(lx-1,ly-4,3,7,"#fffbe0"),t.rect(lx-5,ly-6,11,2,"#c43a3c"),t.rect(lx-4,ly-8,9,2,"#e25a4c"),t.rect(lx-2,ly-9,5,1,"#ff9478"),t.rect(lx,
ly-12,1,3,"#4a5474")});let house2=(x,w,wall2,roof2)=>{let[a,b,d]=tones(roof2);p.block(x+w-8,38,5,9,"#a5685a"),plaster(p,x,50,w,13,wall2,{seed:x}),p.part(t=>{for(let j=0;j<9;j++)for(let i=-3+
(8-j)*.6;i<w+3-(8-j)*.6;i++)t.put(x+i,42+j,j%3===2?a:mod2(Math.round(i)+j,5)?j<3?d:b:a)});for(let q=x+4;q<x+w-12;q+=10)p.block(q,54,4,4,"#8fd0ea"),p.put(q,54,"#e4f8ff");p.block(x+w-
8,54,5,9,"#3a6a86")};if(house2(172,28,"#f6efe2","#6476a4"),more>24){house2(220,32,"#f2cf9c","#b8603e");for(let x=201;x<218;x+=5)p.block(x,57,1,6,"#f4f0e4");p.rect(200,59,18,1,"#f4f\
0e4"),tree(p,270,64,36,15,"#5aa04e",{seed:4})}for(let x=12-Math.ceil(more/34)*34;x<R3;x+=34)p.wood(x,80,5,24,"#7a5440"),p.rect(x,80,5,2,"#f4f0e4"),p.rect(x,82,5,1,"#a8a0a8");for(let y=90;y<
B2;y++)for(let x=L;x<R3;x++){let q=97+(x-97)/(1+(y-90)*.02),k=Math.floor((q+400)/11),f=(q+400)%11,c=mix5("#a87c58","#c09468",hash(k));p.put(x,y,y===90?"#e0b88a":y>101?y===102?"#4a3\
038":"#6a4840":f<1?"#5f4038":f<2?"#d4ab7c":hash(k*9+Math.floor(y/2)*5+Math.floor(q))>.93?"#8e6448":c),y===92&&f>5&&f<6&&p.put(x,y,"#5f4038")}full(p,89,1,INK12);for(let a=14-Math.ceil(
more/34)*34;a<R3;a+=34)for(let i=0;i<=34;i++){let y=84+Math.sin(i/34*Math.PI)*4;p.put(a+i,y,i%3?"#e4cc98":"#a88858"),p.put(a+i,y+1,"#6a4a40")}shadow(p,32,98,40),p.wood(15,82,20,15,
"#b8824e",5),p.wood(30,88,18,9,"#a06c42",4),p.art(33,83,["..bbb...b.",".bbbbb.bb.","bkbbbbbbb.",".wwwwb.bb.","..www...b."],{b:"#6a9ac8",w:"#dceaf4",k:INK12}),p.part(t=>{t.ell(22,76,
6.4,6.4,"#fffaf0");for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)x*x+y*y<=42&&(Math.abs(x)<2||Math.abs(y)<2)&&t.put(22+x,76+y,"#e8503f")}),p.part(t=>t.ell(22,76,2.4,2.4,"#c8dcea")),p.
ox+=17,shadow(p,146,98,22),p.part(t=>{let c="#5f6a88";t.rect(145,78,3,19,c),t.rect(140,82,13,2,c),t.ell(146,76,3,3,c);for(let i=-9;i<=9;i++)t.rect(146+i,97-i*i/13,1,3,c);t.rect(135,
88,4,2,c),t.rect(154,88,4,2,c),t.rect(145,79,1,17,"#a4b0cc"),t.rect(140,82,13,1,"#a4b0cc")}),p.rect(146,76,1,1,"#c8dcea"),p.ox-=17,p.ox+=9,shadow(p,178,99,20);for(let j=0;j<3;j++)p.
part(t=>{t.ell(178,96-j*3,8-j,2.4,"#dcc08a");for(let i=-7;i<8;i+=3)t.rect(178+i,96-j*3,1,2,"#a88858")});return p.ell(178,89.5,3.6,1,"#4a3038"),p.ox-=9,p}var floors2=i=>Math.round(-T/
12*(.28+hash(i+3)*.3))*12;function street(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#1c2458","#26306c","#363e80","#504e94","#7a62a0","#ac7aa2","#dc9a9c"],78),stars(
p,46,44,["#ffffff","#b8c0f0","#7078b8"],31);for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++)x*x+y*y<=40&&(x-3)**2+(y+2)**2>28&&p.put(106+x,20+Math.round(T*.5)+y,"#fff0c8");full(p,78,9,
"#3f3c78");for(let x=L-mod2(L,23),i=0;x<R3;i++,x+=15+Math.round(hash(i+3)*9)){let h=20+hash(i+2)*12-T*.5;p.rect(x,78-h,17,h,"#3f3c78");for(let j=0;j<8;j++)p.rect(x+8-j-1,70-h+j,j*2+
3,1,"#35326c");i%2&&p.rect(x+11,68-h,3,7,"#35326c");for(let y=82-h;y<72;y+=6)for(let q=3;q<14;q+=6)hash(q+y+i)>.5&&p.rect(x+q,y,2,3,"#e8b070")}let house2=(x,w,h,c,roof2,how,seed)=>{
let top=86-h,[,,,e]=tones(c),m=x+w/2-.5;if(how===0&&(p.block(x+w-8,top-12,4,11,"#8a5a68"),p.part(t=>{let n2=Math.ceil(w/2)+2;for(let j=0;j<n2;j++)t.rect(m-j,top-n2+j+1,j*2+1,1,j<2||
j%3===2?mix5(roof2,"#fff0cf",.25):roof2)})),how===1&&p.part(t=>{for(let j=0;j<4;j++)t.rect(x+j*3,top-3-j*3,w-j*6,4,j===3?e:c);for(let j=0;j<4;j++)t.rect(x+j*3,top-3-j*3,w-j*6,1,"#f\
ff4e0")}),p.block(x,top,w,h,c),how===2){p.block(x-1,top-3,w+2,3,roof2);for(let q=x;q<x+w;q+=3)p.rect(q,top-2,1,2,mix5(roof2,INK12,.4))}let lit2=k2=>hash(seed*9+k2)>.28,n=Math.max(2,
Math.floor((w-2)/9)),gap=(w-n*5)/(n+1),k=0;for(let y=top+5;y<68;y+=12)for(let i=0;i<n;i++){let q=Math.round(x+gap+i*(5+gap)),on2=lit2(k++);p.block(q,y,5,7,on2?"#ffcf74":"#4a5a94"),
p.rect(q,y,5,2,on2?"#fff0b8":"#6f84bc"),p.rect(q+2,y,1,7,"#fff4e0"),p.rect(q,y+3,5,1,"#fff4e0"),p.rect(q-1,y+8,7,1,"#fff4e0"),on2&&p.glow(q+2,y+4,9,9,"#ffb85a",.5)}let d=Math.round(
x+gap),sh=Math.round(x+w-gap-8);if(p.part(t=>{t.rect(d,73,6,13,mix5(roof2,"#2a4a80",.35)),t.rect(d,73,6,3,"#ffd884"),t.rect(d,73,1,13,mix5(roof2,"#fff0cf",.4))}),p.put(d+4,80,"#ffe\
27a"),w>20){p.block(sh,74,8,8,"#ffcf74"),p.rect(sh,74,8,2,"#fff0b8"),p.rect(sh+4,74,1,8,"#fff4e0"),p.part(t=>{for(let i=-1;i<9;i++)t.rect(sh+i,71,1,3+(Math.floor((i+1)/2)%2?0:1),Math.
floor((i+1)/2)%2?"#fff4e0":"#e0584a")}),p.rect(sh-1,83,10,2,"#4a8a5c");for(let i=0;i<4;i++)p.put(sh+i*2.5,82,i%2?"#ff8fb0":"#ffe27a");p.glow(sh+4,79,16,13,"#ffb85a",.45)}},ROW=[[25,
38,"#c86a6a","#5a3a68",0],[23,46,"#5f8aa8","#e8dcc8",1],[28,34,"#e0a868","#8a4a4c",0],[22,42,"#8a6aa8","#e4d4d0",2],[26,36,"#6a9a84","#a85a50",0],[24,47,"#d8867a","#f0e0d0",1],[27,
38,"#7484b8","#4a3a6c",0]],total=ROW.reduce((a,r)=>a+r[0]+1,0);for(let s=-2-Math.ceil(more/total);s<=2+Math.ceil(more/total);s++){let x=4+s*total;ROW.forEach(([w,h,c,roof2,how],i)=>{
x+w+6>L&&x-6<R3&&house2(x,w,h+floors2(i),c,roof2,how,i+1),x+=w+1})}full(p,86,5,"#8a7f9c"),full(p,86,1,"#b4a8c0");for(let x=L-mod2(L,12);x<R3;x+=12)p.rect(x,87,1,4,"#665c80");full(p,
91,2,"#c0b4c8"),full(p,92,1,"#574e74");for(let y=93;y<B2;y++)for(let x=L;x<R3;x++){let r=Math.floor((y-93)/4),f=mod2(x+r*4,8),g=(y-93)%4,k=hash(Math.floor((x+r*4)/8)*5+r*11);p.put(
x,y,f===7||g===3?"#3c3660":g===0&&f>0&&f<6?"#8a80a8":mix5("#5f5684","#736a98",k))}let lamp2=x=>{shadow(p,x,97,12),p.block(x-3,94,7,3,"#3a3c5c"),p.block(x,50,1,44,"#4a4e74"),p.block(
x-1,70,3,2,"#5a5f88"),p.part(t=>{t.rect(x-3,40,7,9,"#ffd874"),t.rect(x-1,41,3,7,"#fffbe0"),t.rect(x-4,38,9,2,"#4a4e74"),t.rect(x-2,36,5,2,"#4a4e74"),t.rect(x-3,49,7,1,"#4a4e74")}),
p.glow(x,45,26,26,"#ffc060",.5,9),p.glow(x,97,36,7,"#ffc060",.45)};lamp2(148);for(let x=18;x>L;x-=130)x<0&&lamp2(x);shadow(p,172,98,18),p.block(169,92,6,6,"#7a2f44"),p.part(t=>{let[
a,b,d,e]=tones("#e0483f");for(let j=0;j<19;j++){let h=j<4?3+j:7;t.rect(172-h,73+j,h*2+1,1,b),t.rect(172-h,73+j,2,1,d),t.rect(172+h-1,73+j,2,1,a),j<2&&t.rect(172-h+1,73+j,h,1,e)}}),
p.rect(168,80,9,2,INK12),p.rect(168,82,9,1,"#ff9a86"),p.rect(169,85,7,4,"#fff4e0"),p.rect(170,86,5,1,"#a89cb8"),shadow(p,30,98,26),p.block(29,78,2,11,"#6a4648"),crown3(p,30,68,9,"#\
3f8a70",6),p.wood(22,88,17,9,"#a8705a",3);for(let[x,y]of[[25,66],[33,70],[30,62],[36,64],[27,72]])p.rect(x,y,1,1,"#ffe27a");let wheel=x=>p.part(t=>{for(let i=0;i<40;i++)t.put(x+Math.
cos(i/40*6.283)*6,90+Math.sin(i/40*6.283)*6,"#c4bcd4")});wheel(52),wheel(70);let F="#5ad0c0";return p.part(t=>{t.line([[52,90],[57,81],[67,81],[61,90],[52,90]],F),t.line([[57,81],[
61,90]],F),t.line([[66,77],[70,90]],F),t.rect(54,79,5,2,"#7a4a3a"),t.rect(63,76,5,1,"#e8e0f0")}),p}var bricks=(p,x,y,w,h,c,seed=0)=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){let row3=Math.floor(j/4),f=mod2(x+i+row3%2*4,8),k=hash(Math.floor((x+i+row3%2*4)/8)*3+
row3*7+seed);p.put(x+i,y+j,j%4===3||f===7?mix5(a,"#c8a894",.42):j%4===0?mix5(b,d,.75):k>.7?mix5(b,d,.42):k<.25?mix5(b,a,.4):b)}},STEEL2="#aeb8ca",PLANK="#d8a868",CRANE="#f4b730",jib=()=>27+
Math.round(T*.55),lattice=(p,x,y,long,w,up)=>p.part(t=>{let[a,b,,e]=tones(CRANE);for(let k=0;k<long;k++){let z=mod2(k,w*2)<w?mod2(k,w*2):w*2-mod2(k,w*2),put2=(i,c)=>up?t.put(x+i,y+
k,c):t.put(x+k,y+i,c);if(put2(z,mix5(a,b,.5)),put2(0,e),put2(w,a),k%(w*2)===0)for(let i=1;i<w;i++)put2(i,b)}},"#5a4030"),tube=(p,x,y,w,h)=>{p.block(x,y,w,h,STEEL2,"#3a4054")},pallet=(p,x,y,w,rows2,seed)=>{
shadow(p,x+w/2,y,w+6),p.part(t=>{t.rect(x,y-4,w,1,"#e0b47c");for(let i=0;i<3;i++)t.rect(x+1+i*(w-4)/2,y-3,3,2,"#a87a4c");t.rect(x,y-1,w,1,"#c89860")}),p.part(t=>bricks(t,x+1,y-5-rows2*
4+1,w-2,rows2*4,"#cc5c3c",seed));for(let i of[.28,.7])p.rect(x+w*i,y-4-rows2*4,1,rows2*4,"#f0ead8")},MIXER={x:160,y:74,lean:.62},drum=(p,fn2)=>{let{x,y,lean:lean2}=MIXER,[c,n]=[Math.
cos(lean2),Math.sin(lean2)];for(let j=-19;j<=19;j++)for(let i=-19;i<=19;i++){let s=-i*n*1-j*c,t=i*c-j*n,r=s<-4?11.6*Math.sqrt(Math.max(0,1-((s+4)/9.5)**2)*.72+.28):s<3?11.6:11.6-(s-
3)*.52;if(s<-12||s>14||Math.abs(t)>r)continue;let colour3=fn2(s,t/r);colour3&&p.put(x+i,y+j,colour3)}},mixer=p=>{let{x,y}=MIXER,[a,b,d,e]=tones("#f0842a"),F="#4c5a78";shadow(p,x+1,
98,44),p.line([[x+3,y+4],[x+9,96]],INK12),p.part(t=>{for(let j=0;j<20;j++)t.rect(x+6+j*.42,y+4+j,3,1,tones(F)[0])}),p.part(t=>drum(t,(s,u)=>s>12.4?"#fbb060":s>-3.4&&s<.6?Math.abs(s+
1.4)<1?"#54505e":mod2(Math.floor(u*9),2)?"#8a8894":"#34303e":u<-.72?d:u<-.38?e:u<.02?d:u<.55?b:a));let{lean:lean2}=MIXER,mx=x-Math.sin(lean2)*14,my=y-Math.cos(lean2)*14;p.part(t=>{
for(let j=-6;j<=6;j++)for(let i=-7;i<=7;i++){let s=-i*Math.sin(lean2)-j*Math.cos(lean2),v=i*Math.cos(lean2)-j*Math.sin(lean2),far=(v/6.2)**2+(s/2.6)**2;far<=1&&t.put(mx+i,my+j,far>
.62?"#ffc888":s<-.4?"#b4aca6":"#3a3240")}}),p.part(t=>{let[f,g,h]=tones(F);for(let j=0;j<20;j++)t.rect(x-1-j*.55,y+2+j,3,1,g),t.rect(x-1-j*.55,y+2+j,1,1,h),t.rect(x+j*.36,y+2+j,3,1,
f);t.rect(x-15,93,34,2,g),t.rect(x-15,93,34,1,h),t.rect(x+15,95,3,3,f),t.ell(x+.5,y+1,3,3,g),t.ell(x+.5,y+1,1.2,1.2,"#d8dcea")}),p.block(x+12,y+9,9,8,"#3f8a78");for(let i of[11,13])
p.rect(x+14,y+i,5,1,"#1f4a48");p.part(t=>{t.ell(x-11,93,5,5,"#3a3444"),t.ell(x-11,93,3,3,"#c4ccd8"),t.ell(x-11,93,1,1,"#54586c")}),p.put(x-13,89,"#6a6478")};function site(more,{up,
down:down2}={}){let p=sheet2(more,up,down2),J=jib();sky(p,["#6cb8ec","#8ac8f0","#a8d8f4","#c8e6f4","#e8f0ea","#fbeccc"],74);let cl=["#ffffff","#ffffff","#e6f0f8","#c8deee"];high(p,
cl),puff(p,[[72,40,4],[80,37,6],[89,39,5],[96,41,3]],cl,43);for(let[seed,c2,light2,tall]of[[3,"#b4d0e6","#c8deee",20],[8,"#98b8d6","#b8d2e8",12]])for(let x=L-mod2(L,15)-15,i=Math.floor(
x/15);x<R3;i++,x+=15){let h=Math.round(9+hash(i+seed)*tall),w=12+Math.round(hash(i*3+seed)*5),roof2=Math.floor(hash(i*7+seed)*3);if(p.rect(x,78-h,w,h,c2),p.rect(x,78-h,1,h,light2),
roof2)for(let j=0;j<(roof2>1?5:2);j++)p.rect(x+j*(roof2>1?1.3:2),77-h-j,w-j*(roof2>1?2.6:4),1,c2);for(let y=81-h;y<74;y+=4)for(let q=2;q<w-2;q+=3)hash(i*5+y+q)>.25&&p.rect(x+q,y,1,
2,light2)}let top=46-Math.max(0,Math.floor(-T/22))*13;for(let y=72;y>=top;y-=13){for(let x of[44,57,70])p.rect(x,y-10,3,12,"#a4aec2"),p.rect(x,y-10,1,12,"#ccd4e2");p.rect(42,y-13,33,
3,"#b4bdce"),p.rect(42,y-13,33,1,"#dce2ec"),p.rect(42,y-11,33,1,"#8690a8");for(let x=46;x<74;x+=5)p.put(x,y-12,"#8f99b0");for(let x of[44,57,70])for(let j of[7,3])p.rect(x+1,y-j,2,
1,"#8690a8");for(let x of[50,53,63,66])p.rect(x,y-10,1,10,"#a8a0a4"),p.rect(x-1,y-10,3,1,"#c8c4c8");if(y>top)for(let x=47;x<70;x++)for(let j=0;j<4;j++)(x+j)%2&&(x<57||x>59)&&p.put(
x,y-4+j,"#d8b8a8")}for(let x of[44,46,57,59,70,72])p.rect(x,top-17,1,4,"#8a7468");let cx=126;lattice(p,cx,J+5,84-J,6,!0),p.block(cx-5,76,17,5,"#c4c0bc");for(let[a,b]of[[cx-44,0],[cx+
40,1]])p.line([[cx+3+(b?1:-1),J-13],[a,J]],"#5a4030");p.part(t=>{let[a,b,d]=tones(CRANE);for(let j=0;j<14;j++){let h=.6+j*.2;t.rect(cx+3-h,J-14+j,1.4,1,d),t.rect(cx+3+h,J-14+j,1.4,
1,a),j%4===3&&t.rect(cx+3-h,J-14+j,h*2+1,1,b)}},"#5a4030"),lattice(p,cx-62,J,118,4,!1),p.block(cx+38,J+5,15,9,"#a8a4a8"),p.rect(cx+45,J+6,1,7,"#6a6670"),p.block(cx-10,J+5,10,10,"#f\
6efe0"),p.rect(cx-9,J+7,6,5,"#5aa8d4"),p.rect(cx-9,J+7,2,2,"#c4ecff");for(let x=L-mod2(L,7)-7,i=Math.floor(x/7);x<R3;i++,x+=7)p.wood(x,73+(hash(i)>.8?1:0),6,15,mix5("#c49a68","#a87\
c50",hash(i+5)));full(p,77,2,"#e0b880"),full(p,79,1,"#7a5638"),p.block(74,74,12,9,"#3f7ac8"),p.art(76,75,["..www...",".wwwww..","wwwwwww.","........",".wwwwww.","..wwww.."],{w:"#ff\
ffff"});for(let x=L;x<R3;x++){let top2=Math.round(86+rough(x,14,16)*2);for(let y=top2;y<B2;y++){let v=(y-top2)/17+(th(x,y)-.5)*.3,k=hash(x*3.3+y*7);p.put(x,y,y===top2?"#e8c08c":v<.3?
"#cc9c68":v<.7?"#b98858":"#a0724a"),k>.975&&p.rect(x,y,2,1,k>.987?"#e4be90":"#8a6042");for(let r of[91,100])y>=r&&y<r+3&&p.put(x,y,mod2(x+(y-r)*2,6)<3?"#8a6040":y===r?"#93683f":"#a\
b7c50")}}pebbles(p,26,88,B2-2,"#b09078",{seed:6});let E=46,start=Math.max(L-9,-86),c="#cc5c3c",wall2=(t,y,h,end)=>{for(let j=0;j<h;j+=4)bricks(t,start,y+j,end(j)-start,4,c,(y+j)/4%
2?3:0)};p.part(t=>{wall2(t,58,36,j=>j<8?22+j/4*4:j<24?30:E+4+(j>27?4:0)),wall2(t,34,24,j=>6+Math.floor(j/4)*2.7-(j%8?0:4))});for(let x=2;x>start+6;x-=38)for(let y of[66,40])y<50&&x>
0||(p.block(x-2,y-4,20,3,"#d8d0c4"),p.part(t=>t.rect(x,y,16,15,"#e8c890")),p.rect(x+2,y+2,12,13,"#8ac0e4"),p.rect(x+2,y+2,12,5,"#b4dcf2"),p.rect(x+7,y+2,2,13,"#e8c890"),p.rect(x+2,
y+2,12,1,"#5a4a4c"),p.block(x-2,y+15,20,2,"#c4bcb0"));p.block(start,94,E+14-start,4,"#bdb6b0"),p.wood(31,60,2,34,"#e8c890"),p.wood(47,60,2,34,"#e8c890"),p.wood(29,57,22,3,"#e8c890");
for(let x=26;x>start-8;x-=34)tube(p,x,22,1,76),p.block(x-1,97,3,1,"#6a7084");tube(p,start-4,27,30-start+4,1),tube(p,start-4,34,30-start+4,1),p.wood(start-5,54,34-start+5,2,PLANK);for(let x=26;x>
start;x-=34)for(let y of[27,34,53])p.block(x-1,y-1,3,3,"#e8a13c");p.part(t=>{for(let y=40;y<97;y++)t.put(16,y,"#ffd45e"),t.put(22,y,"#c8922a"),y%5===2&&t.rect(17,y,5,1,"#e8b040")}),
p.part(t=>bricks(t,0,48,12,5,"#d86a44",1)),p.part(t=>{t.rect(26,47,7,6,"#5a88b8"),t.rect(26,47,1,6,"#8ab4dc"),t.rect(26,47,7,1,"#e8e4dc")}),shadow(p,134,98,16),p.block(128,95,13,2,
"#e8602c"),p.part(t=>{for(let j=0;j<15;j++)t.rect(134-j*.3,80+j,1+j*.6,1,j>3&&j<7||j>9&&j<13?"#ffffff":"#ff7a34")});for(let j=2;j<15;j++)p.put(134+j*.3,80+j,"#c04a2a");if(mixer(p),
pallet(p,186,99,26,4,4),more>24){p.block(252,62,46,32,"#e8c04a");for(let x=255;x<297;x+=4)p.rect(x,64,1,28,"#c49a34");p.block(249,59,52,4,"#f4f0e4"),p.block(258,68,14,10,"#8ac0e4"),
p.rect(259,69,12,3,"#c4e6f8"),p.block(280,68,11,26,"#7a5a44"),p.rect(288,81,1,2,"#ffd45e"),shadow(p,230,98,40),p.part(t=>{let[a,b,d,e]=tones("#e8c078");for(let j=0;j<15;j++){let h=2+
j*1.2+rough(j,4,4)*2;for(let i=-h;i<=h;i++)t.put(230+i,83+j,i/h+th(i&15,j)*.3<-.5?e:i/h<.05?d:i/h<.6?b:mix5(a,b,.5))}}),p.block(238,66,1,22,"#b07a48"),p.block(236,64,5,1,"#b07a48")}
return p}var trips_exports={};__export(trips_exports,{aurora:()=>aurora,beach:()=>beach,cabin:()=>cabin,city:()=>city,desert:()=>desert,moon:()=>moon,woods:()=>woods});function city(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#12123a","#1a1a4c","#28245f","#3d2f74","#5b3a84","#83488c","#b45c8e","#e07c88"],84),stars(p,40,36,["#ffff\
ff","#a8a4e6","#6a66b0"],12);let my=22+Math.round(T*.6);p.ell(120,my,14,14,"#c89adf28"),p.ell(120,my,8.3,8.3,"#fff0c0"),disc(p,119,my-1,6,"#fffbe2"),p.rect(121,my+2,2,2,"#ecd49a"),
p.rect(116,my-3,2,1,"#ecd49a");let row3=(seed,base,lo,hi,w0,c,lit2,n)=>{let x=-4,i=0;for(;x>L;)x-=Math.round(w0*(.7+hash(--i*3+seed)*.8));for(;x<R3;){let w=Math.round(w0*(.7+hash(i*
3+seed)*.8)),h=Math.round(lo+hash(i*5+seed)*(hi-lo)),top=base-h;p.rect(x,top,w,h,c),p.rect(x,top,w,1,mix5(c,"#ff9ab0",.3)),p.rect(x+w-1,top,1,h,mix5(c,INK12,.35)),p.rect(x,top,1,h,
mix5(c,"#c0a0ff",.18));let k=hash(i*11+seed);if(k>.72)p.rect(x+w/2,top-9,1,9,c),p.put(x+w/2,top-10,"#ff5a6e");else if(k>.45)p.rect(x+2,top-3,w-6,3,c);else if(k>.25)for(let j=0;j<4;j++)
p.rect(x+j*2,top-1-j*2,w-j*4,2,c);for(let y=top+3;y<base;y+=n)for(let q=x+2;q<x+w-2;q+=3){let v=hash(q*1.3+y*7.7+seed);v>.55&&p.rect(q,y,n>4?2:1,n>4?3:2,v>.93?"#7fe0ff":v>.7?lit2:mix5(
lit2,c,.55))}x+=w,i++}};row3(4,84,26-T*.3,60-T*.75,12,"#4b3878","#d890a8",4),row3(17,86,14-T*.12,42-T*.5,17,"#33285e","#ffc877",5),row3(29,90,6,26-T*.12,22,"#221c46","#ffd98a",6),full(
p,79,8,"#7a5468");for(let r=0;r<2;r++)for(let x=r%2*6-Math.ceil(more/12)*12;x<R3;x+=12)p.rect(x,80+r*4,1,3,"#4f3450");full(p,83,1,"#4f3450"),full(p,87,1,INK12),full(p,75,4,"#a98a98"),
full(p,75,1,"#dcbcc0"),full(p,78,1,"#6d5268"),full(p,74,1,INK12),full(p,79,1,"#4a304a");for(let y=88;y<B2;y++)for(let x=L;x<R3;x++){let r=y<94?0:1,f=mod2(x+r*9+200+Math.round((x-97)*
(104-y)*.004),19);p.put(x,y,f===0||y===94?"#342a4a":f===1||y===95?"#6e5f84":hash(x*3+y*17)>.94?"#4a3e60":"#56496f")}if(more>24){p.block(-60,50,36,37,"#8a6478");for(let y=54;y<86;y+=
5)for(let x=-59+(y/5&1)*5;x<-26;x+=10)p.rect(x,y,5,1,"#6d4c62");p.block(-62,46,40,4,"#a98a98"),p.block(-48,62,13,25,"#4a7a86"),p.rect(-46,65,9,8,"#ffd98a"),p.rect(-42,65,1,8,"#2f56\
62"),p.rect(-38,76,1,2,"#ffe27a"),p.block(-43,55,3,3,"#fff2c0"),p.glow(-42,60,22,22,"#ffc870",.6,7),p.block(214,52,1,35,"#5a5478"),p.block(256,52,1,35,"#5a5478");for(let x=215;x<256;x++)
p.put(x,54+Math.sin((x-215)/41*Math.PI)*2,INK12);for(let[x,w,h,c]of[[218,9,13,"#7fc8e8"],[230,7,10,"#ffd45e"],[240,12,15,"#f2e8f0"]])p.block(x,57,w,h,c),p.rect(x+w-3,59,1,h-3,mix5(
c,"#3d2f74",.35))}let tx=32;for(let x of[tx-9,tx-1,tx+8])p.block(x,60,2,26,"#5a3f50");p.line([[tx-8,78],[tx+8,63]],"#3a2838"),p.line([[tx-8,63],[tx+8,78]],"#3a2838"),p.wood(tx-13,58,
26,3,"#7a5040"),p.part(t=>{for(let x=-11;x<12;x++){let v=x/11;t.rect(tx+x,38,1,20,x%4===0?"#6b4034":v<-.5?"#c08458":v<.3?"#a56a48":"#7c4c3c")}for(let y of[42,51])t.rect(tx-11,y,23,
1,"#4a3040"),t.rect(tx-11,y-1,23,1,"#d8a070");for(let j=0;j<8;j++)t.rect(tx-2-j*1.5,30+j,5+j*3,1,j<2?"#8a80a8":j%3?"#5c5480":"#75709c")});let nx=146;p.block(nx+3,66,2,20,"#4a4460"),
p.block(nx+33,66,2,20,"#4a4460"),p.block(nx,41,38,26,"#241d40");let bowl=["....p...p...p.....","...p...p...p......","....p...p...p.....","..................","cccccccccccccccccc","\
.cyyyyyyyyyyyyyyc.",".c..............c.","..c............c..","...c..........c...","....cccccccccc....",".....c......c.....",".....cccccccc....."];p.art(nx+10,47,bowl,{p:"#ff7ab8",
c:"#6af0ff",y:"#ffe27a"}),p.rect(nx+2,43,34,1,"#ff5aa0"),p.rect(nx+2,64,34,1,"#ff5aa0"),p.rect(nx+2,43,1,22,"#ff5aa0"),p.rect(nx+35,43,1,22,"#ff5aa0"),p.glow(nx+19,54,36,30,"#ff5aa\
8",.55,8);let last;for(let x=45;x<=146;x++){let u=(x-45)/101,y=46+Math.sin(u*Math.PI)*15;last&&p.line([last,[x,y]],"#17131c"),last=[x,y]}for(let i=1;i<12;i++){let u=i/12,x=45+u*101,
y=48+Math.sin(u*Math.PI)*15,c=["#ffd45e","#ff8a6a","#8af0c0","#ffd45e","#7fc8ff"][i%5];p.rect(x,y,2,3,c),p.put(x,y,"#ffffff"),p.glow(x,y+1,6,6,c,.55)}shadow(p,60,96,30),p.wood(46,88,
26,8,"#8a5840"),crown3(p,53,84,5,"#3f8a62",3),crown3(p,65,84,5,"#3f8a62",8);for(let[x,y,c]of[[50,81,"#ff8fb0"],[55,84,"#ffe27a"],[58,80,"#ffffff"],[63,83,"#ff8fb0"],[68,81,"#ffe27a"]])
p.rect(x-1,y,3,1,c),p.rect(x,y-1,1,3,c),p.put(x,y,"#c8742f");shadow(p,134,98,24),p.block(123,82,22,16,"#8f8ab0"),p.part(t=>t.ell(131,90,6,6,"#3a3558"));for(let[a,b]of[[-3,-2],[2,-3],
[3,2],[-2,3]])p.rect(131+a-1,90+b-1,3,2,"#6f6a98");return p.rect(140,85,3,1,"#4a4568"),p.rect(140,87,3,1,"#4a4568"),p.rect(140,89,3,1,"#4a4568"),p}function beach(more,{up,down:down2}={}){
let p=sheet2(more,up,down2);sky(p,["#3f9ee8","#56b0f0","#74c2f5","#98d5f8","#bfe7fa","#def4f8"],60);let sy=24+Math.round(T*.5);p.ell(150,sy,12,12,"#fff8c838"),disc(p,150,sy,7,"#fff\
2a8"),disc(p,149,sy-1,5,"#fffbe0");let cl=["#ffffff","#ffffff","#dff0fb","#b9dcf2"];high(p,cl),puff(p,[[96,32,6],[105,28,8],[115,31,7],[87,35,4],[124,34,4]],cl,37),puff(p,[[172,45,
4],[179,42,6],[187,45,5]],cl,48),puff(p,[[60,47,3],[66,45,4],[73,47,3]],cl,49);for(let x=98;x<146;x++){let y=60-Math.max(0,Math.sin((x-98)/48*Math.PI))**.8*(9+rough(x,2,9)*7);for(let j=Math.
round(y);j<60;j++)p.put(x,j,j>57?"#f0dca0":th(x,j)<(x-98)/60?"#5cb87a":"#3f9a72")}for(let i=0;i<9;i++){let x=106+i*4+hash(i)*2,y=59-Math.sin((x-98)/48*Math.PI)*(4+hash(i+3)*6);p.rect(
x,y,3,1,"#8ad88a"),p.rect(x,y+1,4,1,"#2f7f64")}for(let y=60;y<86;y++)for(let x=L;x<R3;x++){let v=(y-60)/24+(th(x,y)-.5)*.12,l=hash(Math.floor((x+y*9)/7)+y*19);p.put(x,y,y===60?"#1f\
74b8":l>.86?v>.55?"#c4f6ee":"#7fd0ee":v<.2?"#2784c8":v<.45?"#2fa0d4":v<.7?"#45bfd6":"#74dcd4")}p.ox+=36,p.part(t=>{t.poly([[75,62],[90,62],[87,66],[78,66]],"#e8553f"),t.rect(82,44,
1,18,"#7a4a34");for(let j=0;j<15;j++)t.rect(84,45+j,1+j*.6,1,"#ffffff"),j>3&&t.rect(81-j*.42,45+j,j*.42,1,"#ffd9b8")}),p.rect(76,62,14,1,"#ffd0a8"),p.rect(78,64,10,1,"#b83c30");for(let j of[
5,10])p.rect(84,45+j,1+j*.6,1,"#c8dcec");p.rect(82,41,3,2,"#ffd45e"),p.rect(74,67,18,1,"#e8fbff"),p.ox-=36;let shore=x=>81+Math.sin(x/21)*2+rough(x,4,13)*3;for(let x=L;x<R3;x++){let s=Math.
round(shore(x));p.rect(x,s-2,1,1,"#d8fbf4"),p.rect(x,s-1,1,2,"#ffffff"),p.rect(x,s+1,1,3,"#d3a868");for(let y=s+4;y<B2;y++){let v=(y-s)/22+(th(x,y)-.5)*.2;p.put(x,y,v<.42?"#ecc684":
v<.8?"#f6d898":"#fbe3aa"),hash(x*5.1+y*3.7)>.965&&p.put(x,y,"#d9ae6c")}}ripples(p,22,89,B2-2,"#fff2c8","#dcb270",{seed:6});for(let i=0;i<across(7);i++){let x=along2(hash(i+81)),y=90+
hash(i+86)*11;p.rect(x,y,3,1,i%2?"#ffc4b8":"#fff8ec"),p.put(x+1,y-1,i%2?"#ffe4dc":"#ffffff"),p.rect(x,y+1,3,1,"#c8965c")}pebbles(p,9,90,B2-2,"#d0a878",{seed:14});let palm=(x,y,tall,k,way)=>{
let lean2=j=>x+way*13*(j/tall)**1.7;shadow(p,x,y,26*k),p.part(t=>{for(let j=0;j<tall;j++){let h=(3.6-j/tall*1.5)*k+Math.max(0,4-j)*.3;for(let i=-h;i<=h;i++)t.put(lean2(j)+i,y-j,j%5===
0?"#6e4630":i<-h*.3?"#d8a468":i<h*.5?"#b07c4a":"#855637")}});let px=lean2(tall-1),py=y-tall+1,leaf2=(dx,dy,bend,c)=>p.part(t=>{let[a,b,d,e]=tones(c),n=Math.round(34*k);for(let q=0;q<=
n;q++){let u=q/n,m=px+dx*k*u,v=py+(dy*u+bend*u*u)*k,h=Math.sin(Math.min(1,u*1.05)*Math.PI)**.7*5*k;t.rect(m,v-h*.35,1,h*.35+1,d),t.rect(m,v+1,1,h*(q%3===2?.35:.9),q%3?b:a),t.put(m,
v,e)}},"#1d4038");leaf2(-30,-7,24,"#3f9a58"),leaf2(31,-8,26,"#3f9a58"),leaf2(-22,-14,14,"#54b464"),leaf2(24,-15,15,"#54b464"),leaf2(-15,4,20,"#358a50"),leaf2(17,3,22,"#4aa860");for(let[
i,j]of[[-3,3],[3,4],[0,6]])p.part(t=>{t.ell(px+i*k,py+j*k,2.6*k,2.6*k,"#8a5634"),t.put(px+i*k-1,py+j*k-1,"#d8a070")})};if(more>24){palm(-62,91,46-T*.3,.8,-1),palm(268,91,50-T*.3,.8,
1);for(let x of[214,246])p.block(x,58,2,35,"#a87848");p.wood(213,74,36,18,"#c8925c",5),p.wood(210,72,42,3,"#e8b878"),p.part(t=>{let[a,b,d]=tones("#d8b060");for(let j=0;j<13;j++)for(let i=-9-
j*1.1;i<=9+j*1.1;i++)t.put(231+i,47+j,j>10&&Math.round(i)%3===0?a:hash(Math.round(i)*3+(j>>2))>.6?d:j%4===3?a:b)});for(let[x,c]of[[-22,"#ff7a5a"],[-12,"#4ac0c8"]])p.part(t=>{let[a,
b,d]=tones(c);for(let j=0;j<36;j++){let h=Math.sin((j+2)/40*Math.PI)**.6*4;for(let i=-h;i<=h;i++)t.put(x+i,59+j,Math.abs(i)<.6||j>14&&j<18?"#fff6e4":i<-h*.4?d:i>h*.5?a:b)}})}palm(22,
95,58-Math.round(T*.42),1,1),shadow(p,160,98,44),p.part(t=>{t.poly([[136,95],[172,95],[178,101],[138,101]],"#4fb0d8");for(let i=0;i<5;i++)t.poly([[139+i*7,95],[142+i*7,95],[145+i*7.4,
101],[142+i*7.4,101]],"#ffffff")},"#1c4a68"),p.block(163,58,2,38,"#f4ead8"),p.part(t=>{for(let j=0;j<17;j++){let h=27*Math.sqrt(1-(1-(j+1)/17)**2);for(let i=-h;i<=h;i++){let k=Math.
floor((i/h+1)*3.5);t.put(164+i,49+j,k%2?i>h*.5?"#ecdcc8":"#fffaf0":i>h*.5?"#c8382f":i<-h*.55?"#ff8a6a":"#ec5342")}}for(let i=-27;i<27;i+=8)t.rect(164+i,66,7,2,"#d8453a")}),p.block(
163,45,3,3,"#ffd45e"),shadow(p,57,97,30);let S="#e2b468";p.block(45,88,24,9,S);for(let x of[43,65]){p.block(x,81,7,16,S);for(let i=0;i<3;i++)p.rect(x+i*3,79,1,2,INK12);p.rect(x,80,
2,1,tones(S)[3]),p.rect(x+5,80,2,1,S)}p.block(53,77,9,12,S);for(let[x,y,w,h]of[[45,88,24,9],[43,81,7,16],[65,81,7,16],[53,77,9,12]])for(let j=0;j<h;j++)for(let i=0;i<w;i++){let k=hash(
(x+i)*3.1+(y+j)*5.3);j%4===3||mod2(x+i+(y+j>>2)*3,6)===0?p.put(x+i,y+j,i>w*.7?"#a87c40":"#c89850"):k>.9?p.put(x+i,y+j,"#ffe4a4"):i>w*.7&&p.put(x+i,y+j,"#cc9c54")}p.part(t=>t.rect(55,
91,5,6,"#8a5c34")),p.rect(57,80,2,3,"#8a5c34"),p.rect(57,66,1,10,INK12),p.part(t=>t.poly([[58,66],[65,68],[58,71]],"#ff6a5a"));for(let x of[49,63])p.put(x,92,"#ff9ab8");return p.part(
t=>t.art(119,96,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),p}function moon(more,{up,down:down2}={}){let p=sheet2(more,up,down2);
sky(p,["#07071c","#0a0a26","#0f0e31","#16143e"],84),stars(p,130,80,["#ffffff","#a8b0ee","#565aa0"],20);for(let i=0;i<across(420);i++){let x2=along2(hash(i+5)),y=60-x2*.24+(hash(i+9)+
hash(i+29)-1)*26;y<80&&p.put(x2,y,i%5?"#2b2560":"#5a4a9a")}let er=23+Math.round(Math.min(9,-T*.13)),ex=78,ey=32+Math.round(T*.42);p.ell(ex,ey,er+6,er+6,"#3f78e01c"),p.ell(ex,ey,er+
3,er+3,"#5fa0ff30"),p.ell(ex,ey,er+1,er+1,"#9fd0ff50");for(let y=-er;y<=er;y++)for(let x2=-er;x2<=er;x2++){if(x2*x2+y*y>er*er+er*.4)continue;let z=Math.sqrt(Math.max(.04,1-(x2*x2+y*
y)/(er*er+er))),u=(Math.atan2(x2/er,z)*20+60)*1.1,w=Math.asin(Math.max(-1,Math.min(1,y/(er+.5))))*20+80,land=field(u,w,5,15)*.72+field(u,w,9,6)*.28,cloud=field(u*.55+w*.2,w*1.5,21,
8)*.7+field(u,w*2,33,4)*.3,v=(x2*.8-y*.35)/er+(th(ex+x2,ey+y-T)-.5)*.12,c=land>.56?land>.72?"#d8bc7c":land>.64?"#8cc068":"#56a862":land>.52?"#5cb8e4":"#2c78d0";Math.abs(y)>er-3+field(
u,0,3,5)*2&&(c="#f4fbff"),cloud>.6&&(c=cloud>.66?"#ffffff":mix5(c,"#ffffff",.55)),p.put(ex+x2,ey+y,v<-.6?mix5(c,"#080824",.86):v<-.36?mix5(c,"#0a0a34",.62):v<-.14?mix5(c,"#0a0a40",
.3):v>.62?mix5(c,"#d8f4ff",.3):c)}let hill2=(base,up2,seed,long,c)=>{for(let x2=L;x2<R3;x2++){let y0=Math.round(base-rough(x2,seed,long)*up2),s=rough(x2+1,seed,long)-rough(x2-1,seed,
long);for(let y=y0;y<B2;y++){let d=y-y0,q=x2+d*.7+rough(d,seed,9)*6,v=bump(q-1.4,seed+6,6)-bump(q+1.4,seed+6,6)+s*1.2+(th(x2,y)-.5)*.1;p.put(x2,y,d<1?mix5(c,"#ffffff",.5):v>.2?mix5(
c,"#ffffff",.26):v<-.2?mix5(c,"#14143a",.3):d<4?mix5(c,"#ffffff",.12):c)}}};hill2(82,24,5,44,"#5a5a86"),hill2(88,13,11,34,"#7c7ca6");for(let y=86;y<B2;y++)for(let x2=L;x2<R3;x2++){
let v=(y-86)/18+(th(x2,y)-.5)*.16+(rough(x2,6,40)-.5)*.3;y>86+rough(x2,9,20)*3&&p.put(x2,y,v<.32?"#c2c2de":v<.72?"#adadcd":"#9797bc"),y>90&&hash(x2*2.3+y*11)>.975&&p.put(x2,y,"#808\
0a8")}let crater=(x2,y,w,h)=>{p.ell(x2,y+.8,w+1.4,h+.9,"#8a8ab2"),p.ell(x2,y,w+1,h+.6,"#e8e8f8");for(let j=-Math.ceil(h);j<=h;j++)for(let i=-Math.ceil(w);i<=w;i++){let far=(i/w)**2+
(j/h)**2;if(far>1)continue;let v=-i/w-j/h*.5+(th(x2+i,y+j)-.5)*.3;p.put(x2+i,y+j,far>.72&&j<0?"#54547e":v>.4?"#b4b4d4":v>-.2?"#8484ac":"#64648e")}};ripples(p,12,90,B2-2,"#d0d0e8","\
#9696bc",{seed:8,long:7});for(let i=0;i<across(11);i++)crater(along2(hash(i+71)),90+hash(i+77)*12,1.6+hash(i)*2,.8+hash(i)*.6);pebbles(p,14,89,B2-2,"#a4a4c6",{seed:5}),crater(74,98,
11,3),crater(132,93,7,2),crater(20,97,10,3),crater(116,101,6,1.6),crater(182,101,9,2.4);for(let[x2,y,w,h]of[[104,90,9,5],[112,91,5,3],[40,91,7,4],[186,91,12,8],[-20,92,16,9],[-7,93,
8,4],[212,99,10,5]])stone(p,x2,y,w,h,"#9a9abc");if(more>24){shadow(p,-46,97,40),p.block(-60,83,29,4,"#d8d8ea"),p.block(-58,77,9,6,"#e8b23e"),p.block(-43,76,2,7,"#ec5f4e"),p.block(-43,
81,7,2,"#ec5f4e"),p.block(-54,62,1,15,"#c8c8de"),p.part(t=>{for(let j=0;j<4;j++)t.rect(-60+j,58+j,13-j*2,1,j?"#d8d8ea":"#ffffff")});for(let x2 of[-57,-34])p.part(t=>{t.ell(x2,92,5.4,
5.4,"#6a6a90"),t.ell(x2,92,3.4,3.4,"#b8b8d4"),t.ell(x2,92,1,1,"#4a4a6c")});for(let x2=-68;x2>L;x2-=4)p.rect(x2,97,2,1,"#8080a8");crater(240,96,24,4)}let x=154;shadow(p,x,96,42);for(let s of[
-1,1])p.line([[x+s*9,77],[x+s*18,94]],"#e8b64a"),p.line([[x+s*9+1,77],[x+s*18+1,94]],"#8a5a24"),p.line([[x+s*8,85],[x+s*15,88]],"#8a5a24"),p.block(x+s*18-3,94,7,2,"#c8c8de");p.block(
x-13,74,27,11,"#e8b23e");for(let i=0;i<27;i++)for(let j=1;j<10;j++)hash(i*3+j*9)>.72&&p.put(x-13+i,74+j,i%2?"#fff0a0":"#b87a24");p.block(x-4,85,9,4,"#5a5a78"),p.block(x-1,75,3,19,"\
#c8c8de");for(let y=77;y<94;y+=3)p.rect(x-1,y,3,1,"#5a5a78");p.part(t=>{t.poly([[x-9,73],[x-12,65],[x-8,56],[x+8,56],[x+12,65],[x+9,73]],"#d4d4e8"),t.poly([[x-9,73],[x-12,65],[x-8,
56],[x-4,56],[x-6,73]],"#f6f6ff"),t.poly([[x+9,73],[x+12,65],[x+8,56],[x+6,56],[x+6,73]],"#9a9abc")});for(let[i,y0,y1]of[[-6,57,72],[6,57,72]])p.rect(x+i,y0,1,y1-y0,"#8c8cb0");p.rect(
x-10,69,21,1,"#a8a8c8"),p.rect(x-7,59,15,1,"#b8b8d4");for(let[i,y]of[[-9,66],[-9,63],[9,63],[9,66],[-4,71],[0,71],[4,71]])p.put(x+i,y,"#6a6a92");for(let i=-12;i<13;i+=4)p.rect(x+i,
75,1,9,"#9c6420");for(let i=-11;i<13;i+=4)p.rect(x+i,76,1,6,"#ffe894");p.part(t=>t.ell(x,64,5,5,"#ffd45e")),p.ell(x,64,3.4,3.4,"#4a9ad8"),p.rect(x-2,62,2,2,"#d8f4ff"),p.rect(x+5,45,
1,11,"#c8c8de"),disc(p,x+5,44,1,"#ff5a6e"),p.rect(x-6,53,1,3,"#c8c8de"),p.part(t=>{t.rect(x-10,49,9,1,"#9a9abc"),t.rect(x-10,50,9,1,"#f0f0ff"),t.rect(x-8,51,5,1,"#c8c8de")}),p.glow(
x+5,44,12,12,"#ff5a6e",.8),p.ox-=23,shadow(p,44,97,10),p.block(43,66,1,31,"#e8e8f6"),p.part(t=>{for(let i=0;i<22;i++){let y=66+Math.round(Math.sin(i/3.4));t.rect(45+i,y,1,14,i%7===
5?"#c8443c":"#ec5f4e")}}),p.art(51,69,["..w..w..","..w..w..","w......w","w.wwww.w","..wwww..","..wwww.."],{w:"#ffffff"}),p.ox+=23;for(let i=0;i<6;i++)p.rect(80+i*8,96+i%2*2+i*.4,3,
1,"#7a7aa4");return p}function desert(more,{up,down:down2}={}){let p=sheet2(more,up,down2),dusk=["#4a5cb0","#7a6cba","#ae7cb8","#de8ea0","#f8a884","#ffc884","#ffe29c"];sky(p,T<-20?
["#28316f","#323e84","#3e4d9a",...dusk]:dusk,85),stars(p,26,22,["#fff4e4","#c8b8f0","#8f8cd8"],5),high(p,["#ffc8b0","#e89cb0","#b480b8","#8a6cb4"]),disc(p,118,58,15,"#ffeaa8"),disc(
p,118,58,12,"#fff8d8");for(let[x,y,w]of[[74,40,34],[30,32,26],[130,34,38],[104,60,40]])p.rect(x,y,w,1,"#ffd8b0"),p.rect(x+5,y+1,w*.7,1,"#f0a0a0");let mesa=(x,w,top,c,seed)=>{top+=Math.
round(T*(.1+w*.0045));let face10=top+(82-top)*.56,[a,,d,e]=tones(c);for(let y=top;y<84;y++){let steep=y<face10,half=w/2+(steep?(y-top)*.07+(y>top+5?1:0):(face10-top)*.07+2+(y-face10)*
.95);for(let i=Math.round(-half-rough(y,seed,5)*1.6);i<=half+rough(y,seed+4,5)*1.6;i++){let u=i/half,band=bump(y+rough(x+i,seed,30)*3,seed,4),groove=hash(Math.floor((x+i+rough(y,seed+
2,14)*2)/3)+seed),q=mix5(c,band>.62?"#ffc090":band<.3?"#7a3458":c,band>.62?.3:.24);y===top?q=mix5(e,"#ffe8c0",.5):y<top+2?q=d:steep&&groove>.74?q=mix5(q,a,.6):steep&&groove<.2?q=mix5(
q,d,.5):!steep&&hash(x+i*3.1+y*7)>.9&&(q=mix5(q,a,.5));let lit2=x<118?u:-u;q=lit2>.62?mix5(q,"#ffd8a0",.34):lit2<-.2?mix5(q,"#4a2a5c",.36):q,p.put(x+i,y,q)}}};mesa(74,30,52,"#b8688\
a",3),mesa(166,38,42,"#c06a78",6),mesa(12,34,47,"#c06a78",9),mesa(143,8,48,"#cc7468",5),more>20&&(mesa(R3-12,30,50,"#b8688a",11),mesa(L+14,26,53,"#b8688a",13));let dune=(seed,base,up2,long,c)=>{
let[a,b,d,e]=tones(c);for(let x=L;x<R3;x++){let y0=Math.round(base-bump(x,seed,long)*up2);for(let y=y0;y<B2;y++){let q=x+(y-y0)*1.7,s=bump(q+2,seed,long)-bump(q-2,seed,long)+(th(x,
y)-.5)*.02,w=mod2(y+Math.sin(x/8+y/3)*1.6,5)<1;p.put(x,y,y===y0?e:s>.012?w?b:mix5(a,b,.55):w?mix5(b,a,.25):y-y0<4?d:b)}}};dune(4,82,13,40,"#e0935c"),dune(9,90,10,52,"#eca864");for(let y=90;y<
B2;y++)for(let x=L;x<R3;x++){let w=mod2(y*1+Math.sin(x/9+y/4)*1.8,4.5)<1;y>91+rough(x,2,30)*2&&p.put(x,y,w?"#e0a060":y<97?"#f6c47c":"#eeb46c"),y>93&&hash(x*3.7+y*9)>.985&&p.put(x,y,
"#fff0c0")}let cactus=(x,y,h,arms2)=>{shadow(p,x+2,y+1,20),p.part(t=>{let[a,b,d,e]=tones("#4f9a5a"),tube2=(cx,y0,y1,w)=>{for(let j=y1;j<=y0;j++){let r=j<y1+2?w-2+(j-y1):w;for(let i=-r;i<=
r;i++)t.put(cx+i,j,i===r?e:i===r-1?d:(i+w)%2===0?a:b)}};for(let[side,at4,up2]of arms2){let ax=x+side*10;for(let i=0;i<=10;i++)t.rect(x+side*i,y-at4,1,4,i%2?b:a);tube2(ax,y-at4+3,y-
at4-up2,2)}tube2(x,y,y-h,4)}),p.part(t=>{t.rect(x-1,y-h-2,3,2,"#ff7ab0"),t.put(x,y-h-2,"#ffe27a")})},grown=Math.round(-T*.3);cactus(28,97,46+grown,[[-1,22+(grown>>1),12+(grown>>2)],
[1,28+(grown>>1),9+(grown>>2)]]),more>24&&(cactus(-44,95,36+(grown>>1),[[1,16,9]]),cactus(238,96,42+(grown>>1),[[-1,18,10],[1,25,6]]),stone(p,-18,94,14,7,"#c0745c"),stone(p,262,99,
20,11,"#b86c5c")),cactus(174,98,30,[[1,14,8]]);for(let[x,y,r]of[[50,97,6],[152,96,5]])shadow(p,x,y+1,r*2+4),p.part(t=>{let[a,b,d,e]=tones("#6aa85a");for(let j=0;j<r*1.7;j++){let h=Math.
sqrt(Math.max(0,1-((j-r*.85)/(r*.95))**2))*r;for(let i=-h;i<=h;i++)t.put(x+i,y-j,Math.round(i)%3===0?a:i>h*.5?e:i>0?d:b)}}),p.rect(x-1,y-r*1.7,3,1,"#ffd45e");return stone(p,7,99,18,
10,"#c0745c"),stone(p,188,100,18,9,"#b86c5c"),shadow(p,136,99,18),p.part(t=>t.art(128,89,["h............h","hh..........hh",".hhwwwwwwwwhh.","...wwwwwwww...","...wkkwwkkw...","...w\
kkwwkkw...","....wwwwwws...","....wwwwss....",".....wkkw.....",".....wwss....."],{h:"#fff0d8",w:"#fff8e8",s:"#dcc4a8",k:"#4a3040"})),p}function woods(more,{up,down:down2}={}){let p=sheet2(
more,up,down2);sky(p,["#141a4a","#1a2660","#223a78","#2a568c","#34789a","#4a9ca4"],88,T),stars(p,40,40,["#ffffff","#b0d4f4","#5a80b8"],44);let my=40+Math.round(T*.42);p.ell(104,my,
15,15,"#c8f4ff30"),disc(p,104,my,11,"#dffaff"),disc(p,103,my-1,9,"#f8ffff");for(let[x,y,r]of[[100,-4,2],[108,3,2],[105,-5,1],[99,4,1]])disc(p,x,my+y,r,"#c4e8f0");let wood=(seed,gap,w,c,low)=>{
for(let x=L-10-mod2(L,gap);x<R3+10;x+=gap*(.6+hash(x+seed)*.8)){if(Math.abs(x-104)<low)continue;let k=w*(.7+hash(x*2+seed)*.6),lean2=(hash(x*3+seed)-.5)*9;for(let y=T;y<92;y++){let m=x+
Math.sin(y/17+x)*1.8+lean2*(1-y/92),h=k+Math.max(0,y-72)**1.6*.05;if(p.rect(m-h,y,h*2,1,c),p.put(m+(x<104?h:-h),y,mix5(c,"#a8f4f0",.35)),w>2)for(let i=-Math.floor(h)+1;i<h-1;i++){let k2=hash(
Math.round(i)*7+Math.floor((y+hash(i+x)*9)/7)*3+x);k2>.78&&p.put(m+i,y,mix5(c,k2>.9?"#7ad0e0":"#0c1c40",k2>.9?.22:.4))}}for(let[at4,side]of[[22+hash(x)*12,1],[34+hash(x+1)*12,-1]])
for(let i=0;i<(Math.abs(x+side*14-104)<20?0:13);i++)p.rect(x+lean2*(1-at4/92)+side*(k+i),at4-i*.7,1,Math.max(1,3-i*.2),c)}};wood(3,16,1.5,"#2c6088",10),wood(7,25,2.8,"#1f4470",21),
full(p,T,14,"#1c4c74");for(let x=L-4;x<R3+8;x+=9)crown3(p,x,T+5,8,"#1c4c74",x+9);for(let x=L-4;x<R3+8;x+=8)crown3(p,x,T+14+rough(x,5,20)*9+Math.abs(x-104)*-.02,8,"#24608a",x);for(let x=L-
4;x<R3+8;x+=10)Math.abs(x-104)>24&&crown3(p,x,T+19+rough(x,9,20)*14,8,"#2f8088",x+5);for(let x=L;x<R3;x++){let top=Math.round(86+rough(x,7,18)*3);for(let y=top;y<B2;y++){let v=(y-top)/
17+(th(x,y)-.5)*.3;p.put(x,y,y===top?"#84ecc0":v<.3?"#38967e":v<.65?"#2c7870":"#225c64"),hash(x*2.7+y*11)>.975&&p.rect(x,y-1,1,2,"#58c49c")}}tufts(p,44,89,B2-1,["#1f5a5c","#38967e",
"#84ecc0"],{seed:4});for(let[x,y,w]of[[98,89,10],[86,92,13],[106,95,15],[84,100,18],[118,101,14]])p.ell(x,y,w/2,1.6,"#6f8ab4"),p.rect(x-w/2+2,y-1,w-5,1,"#b4d4ec");let shroom=(x,y,h,w,c,home)=>{
let[a,b,d,e]=tones(c);shadow(p,x,y+1,w*1.1);let n=Math.round(w*.42),stem2=j=>(home?9:w*.13)+Math.max(0,5-j)*.6+(home?0:Math.max(0,j-h+7)*.3);p.part(t=>{for(let j=0;j<h;j++){let k=stem2(
j);for(let i=-k;i<=k;i++){let fibre=hash(Math.round(i)*7+Math.floor((j+hash(Math.round(i))*6)/6)+x);t.put(x+i,y-j,fibre>.76?i<0?"#dcc8c4":"#a490ac":i<-k*.4?"#fff6ea":i<k*.45?"#eedc\
d4":"#b8a4b8")}}for(let i=-stem2(0);i<=stem2(0);i++)for(let j=0;j<1+hash(i*3+x)*3;j++)t.put(x+i,y-j,j?"#58c49c":"#38967e")}),!home&&h>16&&p.part(t=>{let k=stem2(h-8)+2;t.rect(x-k,y-
h+8,k*2+1,2,"#f8ece0"),t.rect(x-k+1,y-h+10,k*2-1,1,"#cdb8bc"),t.rect(x+k*.4,y-h+8,k*.6,2,"#d8c4c8")}),p.part(t=>{for(let j=0;j<n;j++){let k2=w/2*Math.sqrt(1-(1-(j+1)/n)**2);for(let i=-k2;i<=
k2;i++){let v=-(i/(w/2))*.62-j/n*.8+.42+(th(x+i,y+j)-.5)*.24+(hash((x+i)*1.9+j*4.7)-.5)*.16;t.put(x+i,y-h-n+j+3,v>.62?e:v>.2?d:v>-.42?b:a)}}let k=w/2-1;for(let i=-k;i<=k;i++)t.put(
x+i,y-h+3,mix5(a,INK12,.3)),Math.abs(i)<k-2&&t.put(x+i,y-h+4,mod2(Math.round(i),3)?"#d8c0c8":"#8c7490"),Math.abs(i)<k-5&&t.put(x+i,y-h+5,mod2(Math.round(i),3)?"#b8a0b4":"#74607c");
let spots2=[];for(let i=0;i<60&&spots2.length<w/4.5;i++){let u=(hash(i*2.7+x)-.5)*w*.84,v=2+hash(i*3+x+5)*(n-5),edge3=w/2*Math.sqrt(1-(1-(v+1)/n)**2),size2=Math.min(2.6,(1-Math.abs(
u)/(w/2))*w*.07+.5);Math.abs(u)>edge3-2-size2||v>n-2.5-size2||spots2.some(([a2,b2,r])=>Math.hypot(a2-u,(b2-v)*1.2)<r+size2+2.4)||(spots2.push([u,v,size2]),t.ell(x+u,y-h-n+v+4,size2+
.5,size2*.8+.4,a),t.ell(x+u,y-h-n+v+3,size2+.5,size2*.8+.4,"#fff6ea"),size2>1.2&&t.put(x+u+1,y-h-n+v+4,"#e0c8cc"))}}),p.glow(x,y-h+6,w*.7,18,mix5(c,"#ffffff",.3),.4)};shroom(166,97,
20,46,"#e0508a",!0),p.part(t=>{t.rect(161,85,7,13,"#8a5438"),t.rect(162,84,5,1,"#8a5438"),t.rect(161,85,2,13,"#c08050")}),p.put(166,91,"#ffe27a"),p.block(170,82,4,5,"#ffd874"),p.rect(
170,82,4,2,"#fff4c0"),p.glow(171,85,20,16,"#ffc060",.55),shroom(24,97,24,34,"#4ac0e8",!1),shroom(44,98,12,20,"#8a6af0",!1),shroom(8,99,10,16,"#b05ae8",!1),more>24&&(shroom(-46,96,34,
40,"#f0904a",!1),shroom(-20,98,14,22,"#4ac0e8",!1),shroom(224,97,28,32,"#8a6af0",!1),shroom(246,99,12,20,"#e0508a",!1));for(let[x,y]of[[140,97],[146,99],[57,100],[188,99]])p.part(t=>{
t.rect(x,y-4,1,4,"#eedcd4"),t.rect(x-1,y-6,3,2,"#7af0d0")});return p}var aurora=()=>27+Math.round(T*.42);function cabin(more,{up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,[
"#0c1238","#101a48","#162658","#1e3668","#2a4c7c","#3c688e"],78),stars(p,90,60,["#ffffff","#b4c4f0","#5a70b0"],52);for(let[seed,base,tall,a,b]of[[3,aurora(),30-T*.4,"#4af0a0","#3a9\
0d0"],[8,aurora()+11-T*.12,22-T*.2,"#7af0c0","#8a6ae8"]])for(let x=L;x<R3;x++){let y0=base+Math.sin(x/26+seed)*7+rough(x,seed,20)*7,k=tall*(.55+rough(x,seed+4,9)*.7);for(let j=0;j<
k;j++){let u=j/k;p.put(x,y0-j,mix5(a,b,u)+(u<.12?"b0":u<.35?"84":u<.65?"52":"28"))}}let night3={c:"#5272a4",cool:"#101c4c",snow:"#d4ecf8",haze:["#5c88b0",66],to:90};mountains(p,{...night3,
tops:chain(4,38-T*.22,52,.95),base:84,seed:4,cap:.55}),mountains(p,{...night3,tops:chain(12,20,37,1),base:87,seed:9,c:"#5f80b0",cap:.6});let fir=(x,y,h)=>{p.rect(x-1,y-3,3,4,"#4a34\
40"),p.part(t=>{for(let j=0;j<h;j++){let u=j/h,v=j%6*.55+u*h*.26;for(let i=-v;i<=v;i++)t.put(x+i,y-3-h+j,j%6<2||i<0&&j%6<3?i<v*.4?"#f4fbff":"#b0cce4":i<-v*.3?"#3a7a74":i<v*.4?"#2c6\
068":"#204858")}})};for(let x=L-mod2(L,9);x<R3;x+=7+hash(x+3)*6)(x<70||x>112)&&fir(x,85,13+hash(x)*9);for(let x=L;x<R3;x++){let top=Math.round(86-rough(x,7,40)*5);for(let y=top;y<B2;y++){
let v=(y-top)/20+(th(x,y)-.5)*.2+(rough(x,11,26)-.5)*.3;p.put(x,y,y===top?"#ffffff":v<.3?"#dceefa":v<.7?"#c4dcf0":"#accae4"),hash(x*3.9+y*7)>.985&&p.put(x,y,"#ffffff")}}ripples(p,20,
89,B2-2,"#ffffff","#9cbcdc",{seed:5,long:11});for(let i=0;i<14;i++){let x=68+i*5,y=97+Math.round(Math.sin(i/3)*1.4)+i%2*2;p.rect(x,y,2,1,"#8aaccf"),p.rect(x,y+1,2,1,"#f4fbff")}fir(
12,97,40-Math.round(T*.45)),fir(32,95,26-Math.round(T*.2)),more>24&&(fir(-42,97,44-Math.round(T*.45)),fir(-20,94,24),fir(222,96,36-Math.round(T*.4)),fir(246,98,46-Math.round(T*.4))),
shadow(p,164,97,58),p.block(176,46,7,16,"#7a6a78"),p.part(t=>t.rect(175,43,9,3,"#f4fbff"));for(let j=0;j<6;j++){p.part(t=>{t.rect(140,68+j*5,50,4,"#9a6440"),t.rect(140,68+j*5,50,1,
"#cc925c"),t.rect(140,71+j*5,50,1,"#6c4434")});for(let x of[138,187])p.part(t=>{t.rect(x,68+j*5,5,4,"#e0ac74"),t.rect(x+1,69+j*5,3,2,"#b87c4c")})}p.part(t=>{for(let j=0;j<17;j++)t.
rect(156-j*1.35,52+j,17+j*2.7,1,j<13?j<2?"#ffffff":"#ecf6fd":"#b8d2e8");for(let j=2;j<14;j++)for(let i=-10-j*1.35;i<10+j*1.35;i++){let v=field(i*.7+j,j*2.2,5,6)+i/40*.5+(th(i+80,j)-
.5)*.16;v>.6?t.put(164+i,52+j,v>.8?"#b4cee6":"#d2e4f2"):v<.3&&t.put(164+i,52+j,"#ffffff")}for(let i=0;i<60;i++)hash(i+4)>.45&&t.rect(134+i,69,1,1+hash(i)*3,"#d8eaf8")}),p.block(147,
78,11,19,"#7a3c3c"),p.rect(148,79,1,17,"#b0605a"),p.rect(152,79,1,17,"#5c2c34"),p.put(156,88,"#ffe27a"),p.part(t=>t.ell(152,82,3,3,"#3f8a5a")),p.ell(152,82,1,1,"#7a3c3c"),p.rect(151,
84,3,1,"#f04a4a"),p.block(166,77,14,10,"#ffcc6a"),p.rect(166,77,14,3,"#fff0b4"),p.rect(172,77,2,10,"#7a4a34"),p.rect(166,81,14,1,"#7a4a34"),p.rect(165,88,16,2,"#ffffff"),p.glow(173,
82,32,24,"#ffb450",.6),p.glow(170,98,34,6,"#ffb450",.5),shadow(p,54,98,24),p.part(t=>{for(let[y,r]of[[91,7],[80,5.4],[71,4.4]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)i*i+j*j<=
r*r+2&&t.put(54+i,y+j,i+j<-r*.3?"#ffffff":i+j<r*.6?"#e4f0fa":"#b4cce4");t.rect(49,66,11,1,"#3a3450"),t.rect(51,60,7,6,"#3a3450"),t.rect(51,64,7,1,"#e0483f"),t.rect(49,75,11,2,"#e04\
83f"),t.rect(57,77,2,5,"#e0483f")}),p.put(52,70,INK12),p.put(56,70,INK12),p.rect(54,72,4,1,"#ff8a34");for(let y of[81,84,90])p.put(54,y,INK12);return p.line([[49,80],[42,75]],"#6a4\
a40"),p.line([[59,80],[65,77]],"#6a4a40"),shadow(p,134,99,26),p.part(t=>{t.rect(122,91,22,2,"#d8503f"),t.rect(122,91,22,1,"#ff8a70");for(let x of[126,138])t.rect(x,93,2,4,"#a86a44");
t.rect(120,97,26,1,"#c8d4e4"),t.rect(119,94,1,3,"#c8d4e4"),t.rect(120,93,1,1,"#c8d4e4")}),p}var SIDE=60/2,water=(r,g,b)=>b>r+45,night=(r,g,b)=>r+g+b<330,hot=(r,g,b)=>r>180&&b<175,twinkle=(p,f,n,top,c="#ffffff",seed=1)=>{for(let i=0;i<across(n);i++){let at4=mod2(f+hash(i+seed)*
40,40),x=along2(hash(i*3+seed+200)),y=hash(i*7+seed+90)*top;if(!(at4>7)&&(p.put(x,y,c),at4>2&&at4<5))for(let[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])p.put(x+a,y+b,c+"80")}},glints=(p,f,n,[
cx,cy,rx,ry],c="#ffffff")=>{for(let i=0;i<n;i++){let round5=Math.floor(f/9+hash(i)),at4=mod2(f/9+hash(i),1),a=hash(i*5+round5*3)*6.283,k=Math.sqrt(hash(i*11+round5))*.86,long=at4<.25||
at4>.75?2:4;p.rect(cx+Math.cos(a)*rx*k-long/2,cy+Math.sin(a)*ry*k,long,1,c)}},sea=(p,f,n,from,to,c)=>{for(let i=0;i<across(n);i++){let round5=Math.floor(f/11+hash(i)),at4=mod2(f/11+
hash(i),1),y=Math.floor(from+hash(i*7+round5)*(to-from)),long=(at4<.25||at4>.75?2:5)+(y-from)*.1;p.rect(along2(hash(i*13+round5*5))+at4*3,y,long,1,c)}},smoke=(p,f,x,y,c="#d8dcec",high2=20)=>{
for(let i=0;i<5;i++){let u=mod2(f/26+i/5,1),r=1+u*2.6;p.ell(x+Math.sin(u*5+i)*1.6+u*5,y-u*high2,r,r,c+(u<.3?"b0":u<.6?"78":u<.85?"44":"20"))}},fumes=(p,f,x,y,high2,seed,c)=>{for(let j=0;j<
high2;j++){let u=j/high2,w=Math.sin(j/3-f/2+seed)*(.6+u*1.6);mod2(j-f+seed*5,9)<6&&p.rect(x+w,y-j,u<.6?2:1,1,c+(u<.4?"90":u<.7?"60":"30"))}},flame=(p,f,x,y,n,gap,high2)=>{for(let i=0;i<
n;i++){let h=high2*(.55+hash(i+5+Math.floor(f+hash(i)*3)*7)*.55)*(1-Math.abs(i-(n-1)/2)/n*.9);for(let j=0;j<h;j++)p.rect(x+i*gap-(j<h/2?1:0)+Math.sin(j/2+i+f)*.8,y-j,j<h/2?3:2,1,j<
h*.3?"#fff0b0":j<h*.6?"#ffb43a":"#f0601c")}},sparks=(p,f,n,[x,y,w,h],cols)=>{for(let i=0;i<n;i++){let u=mod2(f/(22+hash(i)*20)+hash(i+3),1);u<.9&&p.put(x+hash(i+7)*w+Math.sin(u*9+i)*
2.4,y-u*h,cols[Math.floor(u*cols.length)])}},fly=(p,f,x,y,c,light2)=>{let open2=f%2;p.art(x,y,open2?["bb...bb","bcb.bcb",".bbkbb.","..bkb..",".bb.bb."]:[".......","..b.b..","..bkb.\
.","..bkb..","...b..."],{b:c,c:light2,k:INK12})},gull=(p,f,i,y,c="#ffffff")=>{let long=R3-L+30,x=R3+10-mod2(f*.7+i*71,long),up=mod2(Math.floor(f/2)+i,6)<2;p.art(x,y+Math.sin(f/9+i)*
2,up?["w.....w",".w...w.","..wgw.."]:[".......",".ww.ww.","w..g..w"],{w:c,g:"#8a98b0"})},leafDown=(p,f,i,[x,y,w,h],cols)=>{let t=f/(50+hash(i)*26)+hash(i+2),u=mod2(t,1),m=x+hash(i*
3+Math.floor(t))*w+Math.sin(u*13+i)*5;u>.96||(p.rect(m,y+u*h,Math.sin(u*13+i)>0?2:1,1,cols[i%cols.length]),p.put(m,y+u*h+1,mix5(cols[i%cols.length],INK12,.3)))},bubbles=(p,f,i,x,y,high2)=>{
let u=mod2(f/(34+hash(i)*20)+hash(i+5),1),r=hash(i+9)>.5?1:0,m=x+Math.sin(u*12+i)*2,q=y-u*high2;if(r)for(let[a,b]of[[1,0],[2,0],[0,1],[3,1],[0,2],[3,2],[1,3],[2,3]])p.put(m+a,q+b,"\
#c8f4ffb0");else p.rect(m,q,1,1,"#e8fcffc0")},live={throne(p,f){candles().forEach(([x,y],i)=>{let k=hash(i*5+Math.floor(f/2+hash(i)*4)*3),lean2=k>.74?1:k<.2?-1:0;p.rect(x-1,y-2,3,3,
"#ffb04a"),p.rect(x,y-3,1,4,"#fff0a8"),p.put(x+lean2,y-4,"#ffb04a"),k>.5&&p.put(x+lean2,y-5,"#ff7a3a90")});for(let i=0;i<14;i++){let u=mod2(f/(90+hash(i)*60)+hash(i+7),1),y=34+u*52,
x=82+hash(i*3+1)*32-(y-34)*.3+Math.sin(f/9+i)*2;mod2(f+i*7,16)<11&&p.put(x,y,u<.12||u>.88?"#fff4c870":"#fff8dcd0")}let[gx,gy]=[[THRONE-5,23],[THRONE+12,51],[THRONE-11,37],[THRONE+5,
23]][Math.floor(f/17)%4],s=mod2(f,17);if(s<5&&(p.put(gx,gy,"#ffffff"),s>0&&s<4))for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])p.put(gx+i,gy+j,"#fff4c8b0");let w=mod2(f,150);if(w>96&&w<
132&&w!==112&&w!==113){let look2=w<106?-1:w<120?0:1;for(let i of[-2,2])p.put(97-BAY+i+look2,46,"#fff6d8")}let m=mod2(f,210)-60;if(m>0&&m<96){let sits=m>=36&&m<58,x=Math.round(66+(m<
36?m:sits?36:m-22)*.9),y=90;p.part(t=>sits?t.art(x,y-4,["pp..","mmm.","mkmn",".mm.","mmm.","mmm."],{m:"#a49cb0",p:"#f0a8b0",k:INK12,n:"#f0a8b0"}):t.art(x,y-1,["..pp.","mmmkn",mod2(
f,2)?"m..m.":".m.m."],{m:"#a49cb0",p:"#f0a8b0",k:INK12,n:"#f0a8b0"})),p.put(x-2,y+(mod2(f,4)<2?0:1),"#f0a8b0"),p.put(x-3,y+1,"#f0a8b0")}},spring(p,f,below){within2(p,below,water,()=>glints(
p,f,9,[98,84,66,5],"#d4fbe4")),[[72,30,1],[93,36,3],[113,26,0],[130,32,5]].forEach(([x,h,s])=>steam3(p,x,82,h,s,"#fff4f0",f));for(let i=0;i<7;i++)leafDown(p,f,i,[4,28,80,66],["#ffc\
4d8","#ff9ec0","#ffe4ee"]);within2(p,below,night,()=>twinkle(p,f,6,24,"#ffffff",4))},cave(p,f,below){lavafall(p,f+1);for(let i=0;i<across(16);i++){let y=78+Math.floor(hash(i+4)*8),
x=L+mod2(hash(i)*(R3-L)+f*(.4+hash(i+2)*.4),R3-L);within2(p,below,hot,()=>p.rect(x,y,3+hash(i+9)*5,1,i%3?"#ffe694":"#fff6c8"))}sparks(p,f,22,[74,82,104,62],["#fff0a8","#ffb04a","#f\
f8a3a","#d8502a"])},clouds(p,f,below){within2(p,below,night,()=>twinkle(p,f,26,58,"#ffffff",8));let long=R3-L+60,at4=p.ox,y=Math.round(Math.sin(f/14)*1.4+T*.3)-4;p.ox+=Math.round(L-
100+mod2(f*.3+88-L,long)),p.part(t=>{t.ell(88,32+y,12,5,"#e8705a"),t.rect(77,30+y,23,1,"#ffb08a"),t.ell(86,30+y,8,2,"#ff9a7a"),t.rect(77,34+y,22,1,"#a8425a"),t.poly([[74,28+y],[79,
31+y],[79,33+y],[74,36+y]],"#ffd45e")}),p.block(84,39+y,9,3,"#7a4a5a"),p.rect(86,40+y,1,1,"#ffe9a0"),p.rect(89,40+y,1,1,"#ffe9a0"),p.ox=at4;let sent=mod2(f,30);for(let k=0;k<2;k++){
let r=sent-k*4+3;if(!(r<4||r>14))for(let i=-r;i<=r;i++)for(let j=-r;j<=0;j++)i<=0&&Math.round(Math.hypot(i,j))===r&&Math.abs(i-j)<r*.75&&p.put(18+i,34+j,r<9?"#a8f0ff":"#a8f0ff90")}
mod2(f,12)<6?p.rect(37,25,3,3,"#7a2f4a"):p.ell(38,26,5,5,"#ff5a6e50")},rainforest(p,f,below){waterfall(p,f,brink(),77),within2(p,below,water,()=>glints(p,f,8,[150,87,40,3.4],"#e4ff\
f4")),sparks(p,f,9,[126,86,32,12],["#ffffff","#e4faff","#b8e8f0"]),fly(p,f,100+Math.sin(f/17)*26,50+Math.sin(f/7)*8,"#3f8af0","#a8dcff"),fly(p,f+1,50+Math.sin(f/23+2)*18,62+Math.sin(
f/9+1)*7,"#ff9a3c","#ffe08a")},pond(p,f,below){within2(p,below,water,()=>glints(p,f,10,[92,84,50,5],"#f0fcff")),fly(p,f,74+Math.sin(f/19)*40,58+Math.sin(f/8)*7,"#ffffff","#ffe27a");
let u=mod2(f/40,1);if(u<.3){let r=1+u*22;for(let a=0;a<40;a++)p.put(100+Math.cos(a/6.366)*r,85+Math.sin(a/6.366)*r*.32,"#d8f4ff90")}for(let i=0;i<3;i++)leafDown(p,f,i,[L,40,44-L,50],
["#a4dc68","#74bc54"])},harbour(p,f,below){within2(p,below,water,()=>sea(p,f,18,66,82,"#c8ecf8"));for(let i=0;i<3;i++)gull(p,f,i,34+i*5);let on2=mod2(f,24)<9,{x,y}=lantern();p.rect(
x-1,y-4,3,7,on2?"#ffffff":"#ffd86a"),on2&&p.ell(x,y-1,11,8,"#fff2b038")},site(p,f){let lift=Math.round((1-Math.cos(f/22))*3),dx=Math.round(Math.sin(f/9)*1.4),x=88+dx,y=jib()+13+lift;
p.block(85,jib()+5,7,2,"#5a5f74"),p.rect(88,jib()+8,1,y-jib()-8,INK12),p.block(x-1,y-2,3,3,"#e8a13c");for(let[from,to]of[[x-1,x-8],[x+1,x+8]])p.line([[from,y+2],[to,y+7]],INK12);p.
part(t=>bricks(t,x-9,y+8,19,8,"#d0603c",5)),p.wood(x-10,y+16,21,2,"#c89058"),drum(p,(s,u)=>{if(Math.abs(u)>.94)return null;let a=mod2(Math.asin(u)/6.283-f/26+s*.012,.25);return s>-3.4&&
s<.6?Math.abs(s+1.4)<1||mod2(a*24,1)>.5?null:"#c4c2cc":a<.022&&s>1&&s<11?"#a8501c":a>.022&&a<.04&&s>1&&s<11?"#ffc888":null}),gull(p,f,1,24)},street(p,f,below){within2(p,below,night,
()=>twinkle(p,f,18,40,"#ffffff",31)),smoke(p,f,24,32-floors2(0),"#a8a4d0",18),smoke(p,f+9,76,37-floors2(2),"#a8a4d0",16);for(let i=0;i<3;i++)p.put(148+Math.sin(f/3+i*2)*(5+i*2),45+
Math.cos(f/2.3+i*4)*(5+i),"#fff6d8")},meadow(p,f,below,{season="summer",dark:dark2=!1}={}){if(dark2&&within2(p,below,night,()=>twinkle(p,f,16,34,"#ffffff",61)),season==="winter")for(let i=0;i<
across(30);i++){let u=mod2(f/(44+hash(i)*40)+hash(i+5),1);p.rect(along2(hash(i+8))+Math.sin(u*9+i)*4,u*104,i%4?1:2,i%4?1:2,"#ffffffe0")}else if(season==="spring"||season==="autumn")
for(let i=0;i<across(7);i++)leafDown(p,f,i,[L,40,R3-L,56],season==="spring"?["#ffc4d8","#ffffff","#f7a0c0"]:["#e07b35","#c4532f","#f0b04a"]);else if(dark2)for(let i=0;i<across(12);i++)
Math.sin(f/5+i*1.7)<0||p.put(along2(hash(i+3))+Math.sin(f/(13+i)+i)*8,66+hash(i+11)*32+Math.sin(f/9+i*2)*4,"#f4ff9a");else fly(p,f,60+Math.sin(f/21)*30,66+Math.sin(f/8)*7,"#ff9a3c",
"#ffe08a"),fly(p,f+1,138+Math.sin(f/27+2)*20,62+Math.sin(f/9+1)*8,"#ffffff","#ffe27a")},beach(p,f,below){within2(p,below,water,()=>sea(p,f,16,62,78,"#e8fffb"));let u=(1-Math.cos(f/
9))/2;for(let x=L;x<R3;x++){if(R3>218&&(x>-76&&x<-52||x>-28&&x<-6||x>208&&x<253||x>258)||x>16&&x<31||x>41&&x<75||x>160&&x<167)continue;let s=81+Math.sin(x/21)*2+Math.sin(x/7)*.8+u*
5;p.rect(x,s,1,1,u>.12?"#ffffff":"#ffffff80"),u>.2&&p.rect(x,s-2,1,2,"#c4f4ee80")}for(let i=0;i<2;i++)gull(p,f,i,33+i*9)},city(p,f,below){within2(p,below,night,()=>twinkle(p,f,14,34,
"#ffffff",12));for(let k=0;k<3;k++)fumes(p,f,160+k*4,50,7,k,"#ff9ac8");for(let i=1;i<12;i++)mod2(Math.floor(f/4)+i,3)===0&&p.ell(45+i/12*101,49+Math.sin(i/12*Math.PI)*15,2.4,2.4,"#\
fff4c070");let x=L-10+mod2(f*.5,R3-L+60);p.put(x,27,mod2(f,6)<3?"#ff5a6e":"#ffffff"),p.put(x-2,27,"#d8e0ff")},moon(p,f,below){within2(p,below,night,()=>twinkle(p,f,28,60,"#ffffff",
20)),mod2(f,14)<7&&p.ell(159,44,3.4,3.4,"#ff5a6e60");let u=mod2(f,90);if(u>40&&u<48)for(let i=0;i<9;i++)p.put(100+(u-40)*8-i,24+(u-40)*2.4-i*.3,"#ffffff"+(i<3?"ff":i<6?"90":"40"))},
seafloor(p,f){for(let i=0;i<13;i++){let x=R3+40-mod2(f*.9+70-hash(i+3)*46,R3-L+90),y2=30+hash(i+30)*17+Math.sin(f/5+i)*1.2,tail=mod2(f+i,4)<2?1:0;p.rect(x,y2,4,2,i%3?"#a8ecf4":"#e0\
fcff"),p.put(x+4,y2+tail,"#6cc4e0"),p.put(x+5,y2-1+tail,"#6cc4e0"),p.put(x+5,y2+tail+1,"#6cc4e0"),p.put(x,y2,"#1c4680")}for(let[x,h,c]of[[70,20,"#3f9a5c"],[74,13,"#5fb45a"],[134,24,
"#3f9a5c"],[130,15,"#5fb45a"],[139,17,"#2f8a58"]])for(let j=0;j<h;j++){let m=x+Math.sin(j/4-f/5+x)*(j/h)*2.6;p.rect(m,96-j,2,1,c),j%4===1&&p.rect(m+(j%8<4?2:-2),96-j,2,1,mix5(c,"#e\
8ffb0",.3))}let b=Math.round(Math.sin(f/7)*1.4);p.part(t=>t.art(57+Math.round(Math.sin(f/13)*3),82+b,["..oowo..o",".oowwoooo","okowwowoo",".oowwoooo","..oowo..o"],{o:"#ff8a34",w:"#\
ffffff",k:INK12}));let at4=p.ox,y=Math.round(Math.sin(f/12)*2),down2=Math.sin(f/5)*4;p.ox+=Math.round(L-80+mod2(f*.35+80-L,R3-L+60)),p.part(t=>{t.poly([[62,47+y],[67,51+y+down2*.8],
[63,50+y+down2*.7],[58,48+y]],"#a4c878"),t.poly([[50,46+y],[45,51+y-down2*.4],[48,47+y]],"#a4c878"),t.ell(58,44+y,9,5.4,"#4f9a5c");for(let j=-5;j<=5;j++)for(let i=-9;i<=9;i++)(i/9)**
2+(j/5.4)**2<.9&&(mod2(i+j,6)===0||mod2(i-j,6)===0)&&t.put(58+i,44+y+j,"#2f6a4c");t.rect(53,40+y,7,1,"#9adc8a"),t.ell(69,42+y,3.2,2.6,"#b8d884"),t.put(70,41+y,INK12)}),p.ox=at4;for(let i=0;i<
8;i++)bubbles(p,f,i,[22,30,41,155,164,118,86,176][i],84,84)},desert(p,f){let long=R3-L+120,x=R3+20-mod2(f*1.5+60,long),y=92-Math.abs(Math.sin(f/5))*6,turn2=f/4;p.rect(x-5,99,10,1,"\
#8a523060");for(let k=0;k<3;k++)for(let a=0;a<26;a++){let q=a/26*6.283,r=3+k*1.6+Math.sin(q*3+k*2)*1.4;p.put(x+Math.cos(q+turn2)*r,y+Math.sin(q+turn2)*r,["#7a4a2c","#b07c48","#d8a8\
68"][(a+k)%3])}for(let i=0;i<across(9);i++)p.rect(R3-mod2(f*(1.4+hash(i))+hash(i+4)*(R3-L),R3-L),84+hash(i+8)*18,4+hash(i)*4,1,"#ffe8b880");p.art(74+Math.cos(f/16)*18,31+Math.sin(f/
16)*4,["kk...kk","..kkk.."],{k:"#4a3458"})},woods(p,f,below){within2(p,below,night,()=>twinkle(p,f,8,30,"#ffffff",44));for(let i=0;i<across(20);i++){let x=along2(hash(i+3))+Math.sin(
f/(13+i)+i)*9,y=48+hash(i+11)*46+Math.sin(f/(9+i%5)+i*2)*5,on2=Math.sin(f/5+i*1.7);on2<-.4||(on2>.3&&p.ell(x,y,2,2,"#e8ff9040"),p.put(x,y,on2>.3?"#fbffc8":"#c8e870"))}sparks(p,f,8,
[10,70,30,30],["#c8f4ff","#8ad8f8","#5aa8e0"]),sparks(p,f+11,8,[148,78,36,34],["#ffe0f0","#ff9ac8","#c85a98"])},cabin(p,f,below){within2(p,below,night,()=>twinkle(p,f,24,46,"#fffff\
f",52)),smoke(p,f,180,41,"#c8d4e8",26);for(let i=0;i<across(8);i++){let x=L+mod2(hash(i)*(R3-L)+f*(.3+hash(i+1)*.5),R3-L);if(!(Math.sin(f/11+i*2)<0))for(let k=0;k<6;k++){let long=(k<
1||k>4?11:k===2?23:17)-T*.2;for(let j=0;j<long;j++)p.put(x+k,aurora()+Math.sin((x+k)/26+3)*7-j,"#b8ffdc"+(j<long*.3?"34":j<long*.7?"22":"12"))}}for(let i=0;i<across(34);i++){let u=mod2(
f/(40+hash(i)*40)+hash(i+5),1);p.rect(along2(hash(i+8))+Math.sin(u*9+i)*4,u*104,i%4?1:2,i%4?1:2,"#ffffffd0")}}},inside2={cobble(p,f){flame(p,f,97,78,9,2.3,15),p.wood(96,76,20,4,"#5\
a3420"),sparks(p,f,5,[98,70,16,12],["#fff0a8","#ffb04a","#ff6a2a"]);for(let i=0;i<4;i++){let u=mod2(f/16+i/4,1);p.rect(-21+i*4,67-u*12,u<.5?2:1,u<.5?2:1,u<.6?"#9affa0":"#6ae07a80")}
if(mod2(f,5)<2)for(let[x,y]of[[89,30],[94,33]])p.put(x,y-1,"#fff6c8")},rollo(p,f){let at4=mod2(f,16);at4<9&&p.rect(103+at4,at4<5?38:43,2,1,"#ffffff"),mod2(f,8)<4&&p.rect(119,48,3,1,
"#ffffff");let y=mod2(f/5,26);y<8&&p.ell(56+y*3,24,2,1,"#ffffffc0");for(let i=0;i<2;i++)leafDown(p,f,i,[20,18,100,70],["#7cc45a","#5aa848"])},bruno(p,f){for(let i=0;i<4;i++){let u=mod2(
f/(30+i*7)+i/4,1);p.rect(80-u*17+.5,19+u*28+Math.sin(u*9+i)*2,1,1,"#ffc0d0")}for(let i=0;i<3;i++)fumes(p,f,145+i*3,64,13,i,"#ffffff")},gus(p,f){let s=mod2(f,60),on2=s<26?2:s<32?1:0;
[[29,"#ff5a4a"],[38,"#ffc93c"],[47,"#5fe07a"]].forEach(([y,c],i)=>{p.ell(-14.5,y,3.4,3.4,i===on2?c:mix5(c,"#20242e",.62)),i===on2&&p.rect(-16,y-2,2,1,"#ffffff")})},moby(p,f){for(let[
cx,c,s]of[[38,"#ffb23e",0],[74,"#ff8fa0",9]]){let u=Math.sin(f/9+s),left2=Math.cos(f/9+s)<0;p.art(cx-2+u*4,33+Math.sin(f/5+s)*1.5,left2?[".ff.f","fkfff",".ff.f"]:["f.ff.","fffkf","\
f.ff."],{f:c,k:INK12});for(let i=0;i<2;i++)p.put(cx+5-i*9+Math.sin(f/4+i),40-mod2(f/3+i*6+s,13),"#d8f6ff")}mod2(f,20)<3&&p.rect(27-mod2(f,20)*5,60+mod2(f,2),1,1,"#ffffff")},brick(p,f){
flame(p,f,100,79,7,2.5,11),sparks(p,f,4,[99,74,16,10],["#fff0a8","#ffb04a","#ff6a2a"])},nimbo(p,f){for(let[x,seed]of[[5,1],[23,40],[-13,71]])for(let r=0;r<8;r++)for(let i=0;i<2;i++)
hash(seed+r*3+i+Math.floor(f/2+hash(r+i))*17)>.55&&p.rect(x+10+i*2,29+r*6.4+2,1,1,"#1c2032");mod2(f,34)<2&&p.rect(104,41,8,2,"#132a4a"),mod2(f,40)<3&&(p.rect(149,63,1,2,"#ffffff"),
p.rect(148,65,1,2,"#ffffff"))},nook(p,f){let x=18+Math.round(Math.sin(f/3)*2);p.line([[18,43],[x,60]],"#c99b3e"),p.part(t=>t.ell(x+.5,63,2.5,2.5,"#ffd45e"),"#6b4a18"),mod2(f,6)<3&&
p.rect(99,53,2,1,"#0d1a14")}};for(let[id3,draw3]of Object.entries(inside2))live["room:"+id3]=(p,f,below)=>{p.ox+=SIDE,draw3(p,f,below),p.ox-=SIDE};var LAND={spring:{far:"#a4cfd0",near:"#8fd08c",leaf:"#f2a4c0",top:"#93d66c",dots:["#ffffff","#fff3a8","#ffb0cc"]},summer:{far:"#93c8d0",near:"#74c27c",leaf:"#4aa45c",top:"#8ed262",
dots:["#ffe06b","#ffffff","#ff8a7a"]},autumn:{far:"#cdb3a6",near:"#d9a35d",leaf:"#e07b35",top:"#e0b863",dots:["#c4532f","#e8902f","#a8432c"]},winter:{far:"#9dc1e2",near:"#b4d2e6",leaf:"\
#3a8274",top:"#f2f9ff",dots:["#ffffff","#b3cfe8","#ffffff"]}},NIGHT="#1c1e52";function meadow(more,{season="summer",dark:dark2=!1,up,down:down2}={}){let p=sheet2(more,up,down2),at4=(c,t=.6)=>dark2?
mix5(c,NIGHT,t):c,land=LAND[season],snow=season==="winter";sky(p,dark2?["#101238","#181a48","#242760","#353a78","#4b5090"]:snow?["#8fbde6","#a8cfee","#c2dff4","#dcedf8","#eff6fa"]:
["#5fb0ec","#7fc2f1","#a2d4f5","#c6e6f9","#e4f3f8"],76);let sun=30+Math.round(T*.45);if(dark2){stars(p,60,56,["#ffffff","#a9adea","#6d71b8"],61);for(let y=-7;y<=7;y++)for(let x=-7;x<=
7;x++)x*x+y*y<=54&&(x-4)**2+(y+3)**2>38&&p.put(132+x,sun+y,"#fff0c2")}else p.ell(132,sun,12,12,"#fff8d040"),disc(p,132,sun,7,"#fff3b5"),disc(p,131,sun-1,5,"#fffce4");let cl=dark2?[
"#5a5e9c","#4c508e","#40447e","#363a70"]:["#ffffff","#ffffff","#e6f1fa","#c6def2"];high(p,cl),puff(p,[[34,40,5],[43,36,7],[53,38,6],[62,41,4],[26,42,3]],cl,44),puff(p,[[96,30,3],[103,
28,5],[111,30,4]],cl,33),puff(p,[[172,48,4],[180,45,6],[189,47,5]],cl,51);let far={seed:4,haze:["#ffffff",60],at:c=>at4(c,.66),to:84};mountains(p,{...far,tops:chain(4,34-T*.28,58,1.05),
base:76,c:mix5(land.far,"#ffffff",.2),cap:snow?.8:.44}),mountains(p,{...far,seed:9,tops:chain(9,20-T*.12,43,1.1),base:80,c:mix5(land.far,"#5a78a0",.22),snow:snow?"#ffffff":null});let hill2=(seed,base,up2,long,c)=>{
for(let x=L;x<R3;x++){let top=Math.round(base-rough(x,seed,long)*up2);for(let y=top;y<B2;y++){let k=field(x*.6,y*2,seed,7)+(th(x,y)-.5)*.16;p.put(x,y,y===top?mix5(c,"#ffffff",dark2?
.16:.4):k>.62?mix5(c,"#ffffff",.14):k<.34?mix5(c,"#205060",.13):c)}}};hill2(4,80,16,40,at4(mix5(land.near,land.far,.45))),hill2(9,84,11,34,at4(land.near));let hx=74,hy=Math.round(80-
rough(hx+8,9,34)*8);p.block(hx+14,hy-25,4,10,at4("#a5685a"),at4(INK12,.1)),p.rect(hx+14,hy-22,4,1,at4("#7c4a44")),p.rect(hx+14,hy-25,4,1,at4(snow?"#ffffff":"#c88a78")),plaster(p,hx,
hy-11,22,12,at4("#f6ead6"),{seed:3,foot:at4("#a89a92")}),p.part(t=>{let[ra,rb,rd]=tones(snow?"#dce9f6":"#cc6248").map(c=>at4(c));for(let j=0;j<10;j++)for(let i=-3+(9-j)*.75;i<25-(9-
j)*.75;i++)t.put(hx+i,hy-20+j,snow?j>7?at4("#a84a3a"):hash(i*3+j)>.86||i>15?rb:at4("#ffffff"):j%3===2||mod2(Math.round(i)+j/3*2,4)<1?ra:j<4?rd:rb)},at4(INK12,.1)),p.block(hx+4,hy-8,
5,5,dark2?"#ffd87a":"#8fd0ea",at4(INK12,.1)),p.rect(hx+6,hy-8,1,5,at4("#fff8e8")),p.rect(hx+4,hy-6,5,1,at4("#fff8e8")),p.block(hx+14,hy-8,5,9,at4("#7a4a38"),at4(INK12,.1)),p.rect(hx+
14,hy-8,2,9,at4("#a86a4c")),dark2&&p.glow(hx+6,hy-6,12,9,"#ffc060",.7);for(let x=L-mod2(L,11);x<R3;x+=11){let y=Math.round(85-rough(x,9,34)*8);p.rect(x,y-7,2,8,at4("#a47c58")),p.rect(
x,y-7,1,8,at4("#d0a87c")),snow&&p.rect(x,y-8,2,1,at4("#ffffff"));let z=Math.round(85-rough(x+11,9,34)*8);for(let d of[5,2])p.line([[x+2,y-d],[x+11,z-d]],at4("#bc926a"))}let tree2=(x,y,r,seed)=>{
snow?(p.rect(x-1,y-4,3,5,at4("#5f4436")),p.part(t=>{let h=Math.round(r*2.5);for(let j=0;j<h;j++){let v=j%7*.55+j/h*r*.72;for(let i=-v;i<=v;i++)t.put(x+i,y-3-h+j,at4(j%7<2?i<v*.4?"#\
ffffff":"#c8dcee":i<0?land.leaf:mix5(land.leaf,"#17334a",.4)))}},at4(INK12,.1))):(p.part(t=>{for(let j=0;j<r*1.1;j++){let w=2+(j<2?1:0)+(r>11?1:0);for(let i=-w;i<w;i++)t.put(x+i,y-
1-j,at4(hash(i*5+(j>>1))>.78?"#6a4432":i<-w+2?"#b88460":i>w-2?"#6a4432":"#8a5c40"))}}),p.part(t=>crown3(t,x+.5,y-r*1.6,r,at4(land.leaf),seed),at4(mix5(land.leaf,INK12,.75),.4)))},grown=Math.
round(-T*.13);tree2(38,86,8,8),tree2(12,89,14+grown,3),tree2(156,86,8,11),tree2(182,89,15+grown,5);for(let x=L-mod2(L,47)+8;x<R3;x+=47)(x<-4||x>198)&&tree2(x,87,9+hash(x)*5+grown/2,
x);for(let x=L;x<R3;x++){let top=Math.round(88+rough(x,15,30)*2);for(let y=top;y<B2;y++){let v=(y-top)/16+(th(x,y)-.5)*.2,c=snow?v<.35?"#ffffff":v<.75?"#e6f1fa":"#cfe2f2":v<.3?land.
top:mix5(land.top,"#2f7a3c",v<.72?.16:.3);p.put(x,y,at4(y===top?mix5(land.top,"#ffffff",.45):season==="autumn"&&v>=.3?mix5(land.top,"#9a6a34",v<.72?.2:.36):c)),!snow&&hash(x*2.7+y*
19)>.97&&p.rect(x,y-1,1,2,at4(mix5(land.top,"#2f6a34",.45)))}}if(snow)ripples(p,14,92,B2-2,at4("#ffffff"),at4("#b8d0e8"),{seed:3});else{let g=land.top;tufts(p,46,91,B2-1,[mix5(g,"#\
1f5a34",.5),mix5(g,"#2f7a3c",.24),mix5(g,"#fdffd0",.45)].map(c=>at4(c)),{seed:5})}for(let i=0;i<across(24);i++){let x=along2(hash(i+21)),y=93+hash(i+31)*10,c=at4(land.dots[i%3],.4);
snow||season==="autumn"?p.rect(x,y,2+i%2,1,c):(p.rect(x-1,y,3,1,c),p.rect(x,y-1,1,3,c),p.put(x,y,at4("#f0a030",.4)))}return!dark2&&!snow&&full(p,B2-1,1,mix5(land.top,"#2f6a34",.4)),
p}var WALL=80,SIDE2=60/2,W4=194,wide2=(p,f)=>{let at4=p.ox;p.ox=0,W4=p.w,f(),p.ox=at4};function walls(p,{wall:wall2,skirt,floor,stone:stone2,tile=1}){let{oy}=p;for(let k=Math.ceil(-T/
tile);k>=0;k--)p.oy=oy-k*tile,p.rect(0,0,W4,WALL,wall2[0]),wall2[1](p,k);p.oy=oy;let[a,b,c]=tones(floor);p.rect(0,WALL,W4,B2-WALL,b);for(let y=WALL;y<B2;y++){let near3=(y-WALL)/(104-
WALL),open2=1+near3*.55;stone2&&[3,9,17].includes(y-WALL)&&p.rect(0,y,W4,1,a);for(let i=-Math.ceil(W4/24);i<=W4/24;i++){let x=W4/2+(i+(stone2&&near3>.4?.5:0))*(stone2?19:12)*open2;
p.put(x,y,a),p.put(x+1,y,c)}}for(let i=0;i<W4/5.7;i++)p.rect(hash(i+3)*W4,WALL+3+hash(i+50)*20,2+hash(i+9)*5,1,i%2?mix5(b,a,.45):mix5(b,c,.5));p.rect(0,WALL-5,W4,5,tones(skirt)[1]),
p.rect(0,WALL-5,W4,1,tones(skirt)[2]),p.rect(0,WALL-1,W4,1,tones(skirt)[0]),p.rect(0,WALL,W4,1,INK12)}var dim=(p,strong=.5)=>wide2(p,()=>p.shade((x,y)=>strong*Math.max(1-x/26,1-(W4-
1-x)/26,y<T+16?1-(y-T)/16:0)**1.4)),beam=(p,c)=>{wide2(p,()=>p.wood(-2,T-2,W4+4,7,c))},under2=(p,x,y,w)=>{p.rect(x,y,w,1,"#17131c80"),p.rect(x+1,y+1,w-2,1,"#17131c50")};function frame(p,x,y,w,h,c,view2){
p.block(x,y,w,h,c);let t=new Picture(w-4,h-4);view2(t),p.part(q=>q.rect(x+2,y+2,w-4,h-4,"#000000"),tones(c)[0]),p.paste(t,x+2+p.ox,y+2+p.oy)}function pane(p,x,y,w,h,c,view2){frame(
p,x,y,w,h,c,view2);let[,b,d]=tones(c),mx=x+(w>>1),my=y+Math.round(h*.45);p.rect(mx-1,y+2,2,h-4,b),p.rect(x+2,my,w-4,2,b),p.rect(mx-1,y+2,1,h-4,d),p.rect(x+2,my,w-4,1,d),p.block(x-2,
y+h,w+4,3,c)}var lamp=(p,x,y,c,light2="#ffd98a")=>{p.rect(x,T+5,1,y-T-5,INK12),p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<7;j++){let half=2+j;t.rect(x-half,y+j,half*2+1,1,b),t.rect(
x-half,y+j,2,1,d),t.rect(x+half-1,y+j,2,1,a)}}),p.rect(x-4,y+8,9,1,"#fff6d8"),p.rect(x-2,y+9,5,1,"#fff6d8"),p.glow(x,y+12,46,52,light2,.42)},plant=(p,x,y,pot2,leaf2,tall=16,seed=1)=>{
under2(p,x-7,y,14);let[a,b,c,d]=tones(leaf2);for(let i=0;i<7;i++){let lean2=(i-3)*3.4+(hash(i+seed)-.5)*2,high2=tall*(.75+hash(i+seed*7)*.35)-Math.abs(i-3)*1.6;p.part(t=>{for(let j=0;j<=
high2;j++){let u=j/high2,fat=Math.sin(Math.min(1,u*1.1)*Math.PI)*2.6;for(let q=-fat;q<=fat;q++)t.put(x+lean2*u*u*1.5+q,y-9-j,q<-1?c:q>1?a:b);t.put(x+lean2*u*u*1.5,y-9-j,i%2?c:d)}})}
p.part(t=>{let[e,f,g]=tones(pot2);for(let j=0;j<9;j++){let half=6-(j>2?Math.floor((j-1)/3):0);t.rect(x-half,y-9+j,half*2,1,j===3?e:f),t.rect(x-half,y-9+j,2,1,g),t.rect(x+half-2,y-9+
j,2,1,e)}})},BOOKS=["#b8402f","#d79a35","#3d6fa3","#4f8a56","#7b4f92","#c96a3a","#d8c9a0","#2f7f86"],books=(p,x,y,w,seed)=>{for(let i=0;i<w;){let c=BOOKS[Math.floor(hash(seed+i)*BOOKS.
length)],wide3=2+Math.round(hash(seed+i+4)*1.4),high2=7+Math.round(hash(seed+i+9)*3);if(i+wide3>w)break;if(hash(seed+i+77)>.1){let[a,b,d,e]=tones(c);p.rect(x+i,y-high2,wide3,high2,
b),p.rect(x+i,y-high2,1,high2,d),p.rect(x+i+wide3-1,y-high2,1,high2,a),p.rect(x+i,y-high2+2,wide3,1,e)}i+=wide3}},shelves=(p,x,y,w,h,c,rows2)=>{under2(p,x-1,y+h+1,w+2),p.wood(x,y,w,
h,c);let[a]=tones(c),step3=(h-3)/rows2.length;rows2.forEach((fill,i)=>{let top=Math.round(y+3+i*step3),low=Math.round(y+3+(i+1)*step3)-3;p.rect(x+3,top,w-6,low-top,mix5(a,INK12,.45)),
p.rect(x+3,top,w-6,2,INK12),fill(x+3,low,w-6)})},board=(p,x,y,w,c)=>{p.rect(x+3,y+3,1,4,INK12),p.rect(x+w-4,y+3,1,4,INK12),p.wood(x,y,w,3,c)},rug=(p,cx,w,c,trim3)=>{let[a,b,d]=tones(
c);for(let y=0;y<13;y++){let half=w/2+y*.8,edge3=y<1||y>11;if(p.rect(cx-half,88+y,half*2,1,edge3?a:b),!edge3)if(p.rect(cx-half+2,88+y,2,1,trim3),p.rect(cx+half-4,88+y,2,1,trim3),y===
2||y===10)p.rect(cx-half+2,88+y,half*2-4,1,trim3);else for(let i=0;i<half*2-14;i+=8)p.rect(cx-half+8+i+y%2*1,88+y,y===6?4:2,1,y===6?trim3:d);y%2&&(p.put(cx-half-1,88+y,trim3),p.put(
cx+half,88+y,trim3))}},view=(t,l)=>l.forEach((c,i)=>t.rect(0,Math.floor(i*t.h/l.length),t.w,t.h,c)),night2=(p,cx,cy)=>{p.part(t=>t.ell(cx,cy,13,13,"#8a6a4c")),p.ell(cx,cy,11,11,INK12);
for(let y=-10;y<=10;y++)for(let x=-10;x<=10;x++)x*x+y*y<=102&&p.put(cx+x,cy+y,y<-3?"#1d2350":y<4?"#2d3270":"#4a4690");p.ell(cx+4,cy-4,4,4,"#fff0c4"),p.ell(cx+2,cy-5,3.4,3.4,"#1d235\
0");for(let[x,y]of[[-7,-5],[-4,4],[7,4],[-1,-8],[-7,2]])p.put(cx+x,cy+y,"#fff6d8");p.rect(cx-1,cy-11,1,22,"#8a6a4c"),p.rect(cx-11,cy,22,1,"#8a6a4c")},rack=(p,x,seed)=>{p.block(x,26,
16,56,"#3a4058");for(let r=0;r<8;r++){let y=29+r*6.4;p.rect(x+2,y,12,5,"#1c2032"),p.rect(x+2,y,12,1,"#59617e");for(let i=0;i<3;i++)p.rect(x+3+i*2,y+2,1,2,"#3c445f");for(let i=0;i<2;i++){
let c=["#5df08a","#5df08a","#5bc8ff","#ffc04d","#ff6a7a"][Math.floor(hash(seed+r*3+i)*5)];p.rect(x+10+i*2,y+2,1,1,c)}}p.glow(x+11,54,18,34,"#5de0c0",.22)},lantern2=(p,x,y)=>{p.rect(
x,T+5,1,y-T,INK12),p.part(t=>{t.ell(x,y+9,8,9,"#e8583c"),t.ell(x-2,y+7,5,6,"#ff8a5c");for(let j=0;j<5;j++)t.rect(x-8,y+2+j*3.6,17,1,"#b83a2c");t.rect(x-3,y-1,7,2,"#33242a"),t.rect(
x-3,y+18,7,2,"#33242a")}),p.glow(x,y+10,32,32,"#ff9a5a",.55)},barrel=(p,x,y,w,h,c)=>{under2(p,x-w/2,y,w),p.part(t=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++){let half=w/2-2+Math.sin(
(j+.5)/h*Math.PI)*2,ring=j===3||j===h-4;for(let i=-half;i<half;i++)t.put(x+i,y-h+j,ring?i<-half*.4?"#b8bcc8":"#7a7e90":mod2(Math.round(i),5)===0?a:i<-half*.4?d:i>half*.6?a:b)}t.ell(
x-.5,y-h,w/2-2.5,1.6,tones(c)[2])})},hole=(p,cx,cy,r)=>{p.part(t=>(t.ell(cx,cy,r,r,"#b88a3c"),t.ell(cx-.6,cy-.6,r-1,r-1,"#e0b65c"))),p.ell(cx,cy,r-3,r-3,INK12);for(let y=-r;y<=r;y++)
for(let x=-r;x<=r;x++)x*x+y*y<(r-4)**2&&p.put(cx+x,cy+y,y<-r/3?"#4fb0d0":y<r/4?"#3892bc":"#2873a0");for(let i=0;i<8;i++){let a=i/8*Math.PI*2;p.put(cx+Math.cos(a)*(r-1.5),cy+Math.sin(
a)*(r-1.5),"#6b4a18")}p.line([[cx-r/2,cy-r/3],[cx-r/5,cy-r/1.7]],"#d8f6ff"),p.rect(cx+r/3,cy-3,1,1,"#d8f6ff"),p.rect(cx+r/3-1,cy+2,1,1,"#d8f6ff"),p.glow(cx,cy,r*2.6,r*2.6,"#6fd8ff",
.3)};var MIDDLE2=67,FIRST5=153,NEXT2=108,moved2=(p,x,draw3)=>{p.ox+=x,draw3(),p.ox-=x},further=(p,id3)=>{let spots2=[];for(let k=0;;k++){let far=FIRST5+k*NEXT2,left2=MIDDLE2-far+56>-p.ox,
right=MIDDLE2+far-56<p.w-p.ox;if(!left2&&!right)break;left2&&spots2.push([MIDDLE2-far,k%2]),right&&spots2.push([MIDDLE2+far,1-k%2])}let tall=T<-34;tall&&moved2(p,MIDDLE2,()=>UP[id3](
p,!0));for(let[x,which]of spots2)moved2(p,x,()=>{BAYS[id3][which](p),tall&&UP[id3](p,!1)})},cord=(p,x,y,c=INK12)=>p.rect(x,T+5,1,y-T-5,c),candle2=(p,x,y,h=6)=>{p.part(t=>(t.rect(x,
y-h,3,h,"#f4e8cc"),t.rect(x+2,y-h,1,h,"#cdb890"))),p.rect(x+1,y-h-3,1,2,"#ffd45e"),p.glow(x+1,y-h-3,12,12,"#ffb84a",.6)},banner2=(p,x,y,c,mark)=>{p.wood(x-9,y-2,19,2,"#6b4228"),p.part(
t=>{let[a,b,d]=tones(c);for(let j=0;j<32;j++){let notch=j>26?j-26:0;for(let i=-7;i<=7;i++)Math.abs(i)>=notch&&t.put(x+i,y+j,i<-5?d:i>5?a:b)}}),p.rect(x-5,y+2,11,1,"#e8c05a"),p.art(
x-3,y+8,mark,{y:"#ffd86a",d:"#d8983a"})},basket=(p,x,y,leaf2,c="#c98a52")=>{cord(p,x,y-8,"#d8c9a0");for(let j=0;j<9;j++)for(let s of[-1,1])p.put(x+s*j*.7,y-8+j,"#d8c9a0");let[a,b,d]=tones(
leaf2);p.part(t=>{for(let i=-7;i<=7;i++)for(let j=0;j<5-Math.abs(i)/3;j++)t.put(x+i,y-1-j,(i+j)%3?b:d);for(let[i,long]of[[-8,13],[-5,7],[5,10],[8,16]])for(let j=0;j<long;j++)t.rect(
x+i+(j%4<2?0:1),y-1+j,2,1,j%3===0?d:j%3===1?b:a)}),p.part(t=>{let[e,f,g]=tones(c);for(let j=0;j<7;j++){let half=6-Math.max(0,j-3);t.rect(x-half,y+j,half*2+1,1,j%3===2?e:f),t.rect(x-
half,y+j,2,1,g)}})},table4=(p,x,y,w,h,c)=>{under2(p,x-1,y+h,w+2),p.wood(x+2,y+3,4,h-3,c),p.wood(x+w-6,y+3,4,h-3,c),p.wood(x,y,w,4,c)},curtains=(p,x,y,w,h,c)=>{for(let s of[1,-1])p.
part(t=>{let[a,b,d]=tones(c);for(let j=0;j<h;j++){let wide3=9-Math.round(3*Math.sin(j/h*Math.PI)),at4=s>0?x:x+w-wide3;t.rect(at4,y+j,wide3,1,b);for(let i=1;i<wide3;i+=3)t.put(at4+i,
y+j,d);t.put(at4+wide3-1,y+j,a)}});p.wood(x-4,y-3,w+8,3,"#c99b5a")},hills=t=>{view(t,["#8fd2e6","#b4e4e2","#d6f0d8"]),t.ell(5,t.h-1,11,8,"#5fa85a"),t.ell(t.w-6,t.h,12,7,"#4b9150"),
t.ell(t.w-9,7,4,1.5,"#ffffff"),t.ell(t.w-6,6,2,1.5,"#ffffff")},evening=t=>{view(t,["#5a4a94","#a8608c","#e8886a","#fbc27c"]);for(let i=0;i*5<t.w;i++){let h=6+i*7%5*2;t.rect(i*5,t.h-
h,5,h,"#3f3266");for(let j=1;j<h-1;j+=3)(i+j)%4&&t.rect(i*5+1+j%2*2,t.h-h+j,1,1,"#ffd98a")}},duck=(p,x,y)=>p.part(t=>t.art(x,y,[".....ww......",".....bww.....","......bww.gg.","bww\
wwwwwwwggk",".bwwwwwwwwggoo","...bbwwwww...",".....bww.....","....bww......"],{w:"#f4ecdc",b:"#b8a88e",g:"#3f8a68",k:"#1c2a28",o:"#f0a030"})),house=(t,roof2,wall2)=>{t.rect(0,0,t.w,
t.h,"#a9cbd0"),t.rect(0,t.h-2,t.w,2,"#7fae72");let m=t.w/2;t.poly([[m-5,t.h-7],[m,t.h-12],[m+5,t.h-7]],roof2),t.rect(m-4,t.h-7,8,6,wall2),t.rect(m-1,t.h-4,2,3,"#5b4030")},arch2=(p,x,y,w,h)=>{
let r=w/2;p.part(t=>{t.ell(x+r-.5,y+r,r,r,"#8a8f98"),t.rect(x,y+r,w,h-r,"#8a8f98")}),p.part(t=>{t.ell(x+r-.5,y+r,r-3,r-3,"#9fdaf0"),t.rect(x+3,y+r,w-6,h-r-3,"#c4ecf4")}),p.ell(x+r-
4,y+r+4,5,2,"#ffffff"),p.ell(x+r-1,y+r+2,3,2,"#ffffff"),p.rect(x+r-1,y+2,2,h-4,"#6a7080"),p.rect(x+3,y+r+6,w-6,2,"#6a7080"),p.block(x-2,y+h,w+4,3,"#a4a8b0")},jars=(p,l)=>{for(let[x,
y,c,s]of l)p.part(t=>{let[a,b,d]=tones(c);t.ell(x,y-5,s,4,b),t.rect(x-s+1,y-7,1,4,d),t.rect(x+s-1,y-6,1,3,a),t.rect(x-2,y-11,5,2,b),t.rect(x-2,y-11,5,1,d)})},pile=(p,x,y,rows2,wide3)=>{
under2(p,x-1,y+1,wide3*8+2);for(let r=0;r<rows2;r++)for(let i=0;i<wide3-r%2;i++)p.block(x+i*8+r%2*4,y-4-r*5,7,4,["#c4633f","#b4553a","#d57a55"][(r*2+i)%3])},MOON=["..yyy..",".yyd..\
.","yyd....","yyd....","yyd....",".yyd...","..yyy.."],STAR=["...y...","...y...","..yyy..","yyyyyyy","..yyy..",".yy.yy.",".y...y."],UP={cobble(p,main2){let x=main2?-8:0,y=-14;cord(p,
x,y-9,"#8a8494");for(let j=0;j<9;j++)for(let s of[-1,1])p.put(x+s*j*1.8,y-9+j,"#8a8494");p.wood(x-18,y,37,4,"#7a4a2e");for(let i of[-17,-6,4,15])candle2(p,x+i,y,5);p.glow(x,y-4,44,
30,"#ffb84a",.3),banner2(p,-47,-42,"#6a4a9a",MOON),banner2(p,main2?72:46,-42,"#3f6a8a",STAR)},rollo(p,main2){basket(p,-40,-16,"#5aa848"),basket(p,2,main2?-34:-26,"#7cc45a","#8fb0c4"),
basket(p,43,-14,"#4f9f6a","#d8a45a")},bruno(p,main2){for(let x of main2?[-39,-7,25]:[-46,-14,18])frame(p,x,-44,28,24,"#7d4c30",t=>{t.rect(0,0,24,20,"#fdf0d6");for(let i=6;i<24;i+=6)
t.rect(i-1,0,1,20,"#b98a60");for(let j=6;j<20;j+=7)t.rect(0,j,24,1,"#b98a60")});p.glow(0,-30,62,34,"#ffd9a0",.35)},gus(p,main2){for(let[x,y]of[[-38,-20],[-20,-31],[-2,-42]])duck(p,
x,y);p.part(t=>{for(let j=0;j<21;j++){let half=10-Math.max(0,6-j,j-14);t.rect(38-half,-44+j,half*2+1,1,"#f4ecdc")}});for(let j=0;j<19;j++){let half=9-Math.max(0,5-j,j-13);p.rect(38-
half,-43+j,half*2+1,1,"#d0453c")}p.art(31,-36,["ww.www.w.ww","w...w.w.www",".w..w.w.ww.","ww..w.w.w.."],{w:"#ffffff"}),main2&&(p.block(-66,-40,22,8,"#3f7a9a"),p.rect(-63,-37,16,1,"\
#e8f4f8"),p.rect(-63,-35,11,1,"#e8f4f8"))},moby(p){hole(p,-34,-24,15),hole(p,34,-24,15),p.part(t=>{for(let x=-17;x<=17;x++){let top=-42+Math.round((1-(x/17)**2)*5),low=top+20+Math.
round((1-(x/17)**2)*6);for(let y=top;y<=low;y++)((x+y+100)%6===0||(x-y+102)%6===0||y===top)&&t.put(x,y,"#d8c49a")}},"#1d3f6380");for(let[x,y]of[[-13,-39],[-4,-37],[5,-37],[14,-40]])
p.part(t=>(t.ell(x,y,2,2,"#e0763c"),t.put(x-1,y-1,"#ffb884")));p.part(t=>t.art(-5,-26,["....o...",".o.ooo.o",".ooohooo","..ooooo.","..oo.oo."],{o:"#f0885c",h:"#ffc4a0"}))},brick(p,main2){
if(!main2){arch2(p,-14,-46,28,36);return}arch2(p,4,-48,28,36),p.wood(-46,T+7,4,9,"#8a5a3a"),p.part(t=>(t.ell(-44,T+19,4,4,"#8a93a0"),t.ell(-44,T+19,1.4,1.4,"#3a3f4a"))),p.rect(-48,
T+19,1,-26-T,"#d8b878"),p.part(t=>{for(let j=0;j<10;j++)t.rect(-54+j*.3,-6+j,13-j*.6,1,j===3?"#5a6472":"#98a4b0");t.rect(-53,-5,2,8,"#d0d8e0"),t.rect(-53,-8,11,2,"#d8ccb4")})},nimbo(p){
let thread=(x,y)=>cord(p,x,y,"#8a80c4");for(let[x,y,s]of[[-44,-20,1],[6,-30,1.3],[48,-16,1]])thread(x,y),p.part(t=>{t.ell(x,y,6*s,4*s,"#e8ecff"),t.ell(x-6*s,y+2,4*s,3*s,"#e8ecff"),
t.ell(x+6*s,y+2,5*s,3*s,"#e8ecff"),t.rect(x-9*s,y+3*s,19*s,2,"#b0b4e4"),t.ell(x-2,y-2,3*s,1.6,"#ffffff")},"#2c2858");thread(-20,-36),p.part(t=>t.art(-24,-36,MOON,{y:"#fff0b4",d:"#e\
8c46a"}),"#2c2858"),p.glow(-21,-33,16,16,"#ffe8a0",.4);for(let[x,y]of[[-32,-42],[-7,-18],[26,-44],[31,-22]])thread(x,y),p.part(t=>t.art(x-2,y,["..y..",".yyy.","yyyyy",".yyy.",".y.y\
."],{y:"#ffe27a"}),"#2c2858")},nook(p){let l=[[-46,"#d9785a","#f2e2be",9],[-33,"#5f8fb0","#e8d0a8",12],[-19,"#6f9a5c","#f0dcc0",8],[-6,"#d0a040","#f4e6d8",11]];board(p,-52,-14,58,"\
#8a5a38");for(let[x,roof2,wall2,h]of l)p.part(t=>{let[a,b,d]=tones(roof2);t.rect(x+1,-14-h,9,h,wall2);for(let j=0;j<6;j++)t.rect(x+5-j,-20-h+j,1+j*2,1,j===5?a:j<2?d:b);t.rect(x+4,-18,
3,4,"#5b4030"),t.rect(x+2,-13-h,2,2,"#ffe08a"),t.rect(x+7,-13-h,2,2,"#ffe08a")});p.part(t=>{for(let j=0;j<9;j++)t.rect(34-j,-46+j,1+j*2,1,j>6?"#5a3220":"#8a5232");t.rect(27,-37,15,
15,"#a86a3e"),t.rect(27,-37,2,15,"#c88a58"),t.ell(34,-29,5,5,"#f8efd8"),t.rect(32,-41,5,4,"#3a2018")}),p.rect(34,-32,1,4,INK12),p.rect(34,-29,3,1,INK12);for(let[x,long]of[[30,11],[
38,7]])p.rect(x,-21,1,long,"#6a5a48"),p.part(t=>t.rect(x-1,-21+long,3,6,"#7a5a34"))}},BAYS={cobble:[p=>{night2(p,6,27),table4(p,16,60,32,23,"#6e4429"),p.part(t=>{for(let j=0;j<9;j++)
t.rect(20+(j%3===2?1:0),60+j,24-(j%3===2?2:0),1,j===7?"#e8c05a":"#7a4a9a")}),p.block(27,56,10,3,"#c99b3e"),p.part(t=>{t.ell(31.5,49,7,7,"#7a6ad0"),t.ell(30,47,4.5,4.5,"#a89af0"),t.
rect(28,45,2,2,"#ffffff")}),p.glow(32,49,20,20,"#a08aff",.5),candle2(p,42,60,8),barrel(p,-36,86,22,24,"#7a4a30")},p=>{shelves(p,-44,18,34,61,"#6e4429",[(x,y,w)=>books(p,x+1,y,w-2,61),
(x,y)=>jars(p,[[x+5,y,"#5f8a6a",4],[x+14,y,"#a85a6a",3],[x+23,y,"#6a7ab0",4]]),(x,y,w)=>books(p,x+1,y,w-8,87),(x,y,w)=>books(p,x+1,y,w-2,17)]),night2(p,22,27),p.part(t=>{t.rect(6,36,
2,34,"#a8713f");for(let j=0;j<14;j++)t.rect(4-j/4,70+j,6+j/2,1,j<2?"#d6453d":j%3?"#e0b45e":"#b8883c")}),barrel(p,34,86,22,19,"#7a4a30")}],rollo:[p=>{pane(p,-8,14,32,30,"#e2d3ae",hills),
plant(p,36,86,"#7a6ab0","#4f9f4a",30,11),p.oy+=5,table4(p,-14,64,40,15,"#96653f"),p.part(t=>t.rect(-9,48,30,16,"#b8dcd4")),p.rect(-9,59,30,5,"#7a5236"),p.rect(-9,58,30,1,"#5aa848");
for(let[x,h]of[[-5,6],[0,9],[6,5],[12,8],[17,5]])p.rect(x,58-h,1,h,"#2f7a42"),p.ell(x,58-h,2,2,"#63b552");p.rect(-7,50,1,6,"#ffffff"),p.rect(-9,48,30,1,"#e8fff8"),p.oy-=5,plant(p,-38,
86,"#c4643c","#7fb84a",36,4)},p=>{plant(p,-38,87,"#d8b26a","#4f9f4a",24,8),pane(p,-20,14,32,30,"#e2d3ae",hills),shelves(p,22,34,28,47,"#7a5236",[(x,y,w)=>books(p,x+1,y,w-2,23),(x,y)=>jars(
p,[[x+5,y,"#e0a45a",4],[x+16,y,"#5fb0c4",4]]),(x,y,w)=>books(p,x+1,y,w-6,48)]),under2(p,-20,86,32),p.part(t=>{t.ell(-4,78,16,9,"#e0763c"),t.ell(-7,73,10,5,"#ff9a5c"),t.ell(-9,72,5,
2,"#ffc08a"),t.rect(-19,84,31,2,"#b8542a")})}],bruno:[p=>{frame(p,-26,16,60,64,"#7d4c30",t=>{t.rect(0,0,56,60,"#fdf0d6");for(let i=7;i<56;i+=7)t.rect(i,0,1,44,"#b98a60");for(let j=8;j<
44;j+=9)t.rect(0,j,56,1,"#b98a60");t.rect(0,44,56,16,"#a8713f"),t.rect(0,44,56,1,"#7d4c30"),t.rect(27,0,3,60,"#7d4c30"),t.rect(23,28,2,6,"#5a3424"),t.rect(32,28,2,6,"#5a3424")}),p.
glow(4,36,44,38,"#ffd9a0",.3),plant(p,44,88,"#5a6f86","#5a9a4c",22,5),plant(p,-40,87,"#8a5736","#6fae58",30,2)},p=>{lantern2(p,40,12),under2(p,-42,86,44),p.part(t=>{let[a,b,d]=tones(
"#c08a50");for(let j=0;j<26;j++)for(let i=0;i<42;i++)t.put(-41+i,60+j,i%7===0?a:i<7?d:i>35?a:b);t.rect(-41,66,42,2,"#e0b45e"),t.rect(-41,79,42,2,"#e0b45e"),t.rect(-39,60,38,2,"#8fd\
8e0")}),p.part(t=>t.art(-8,52,["..yyy..","..yky..","o.yyy..",".yyyyyy",".yyyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"})),p.wood(-30,14,20,2,"#5a3424"),p.part(t=>t.rect(-28,16,16,34,
"#f8efd8")),p.wood(-30,50,20,2,"#5a3424"),p.ell(-20,24,4,4,"#e0604a"),p.poly([[-27,44],[-21,33],[-14,44]],"#7a86a8"),shelves(p,12,48,24,33,"#8a5736",[(x,y,w)=>p.part(t=>(t.rect(x+2,
y-4,w-5,4,"#f4ead8"),t.rect(x+2,y-8,w-5,4,"#7fb4d0"))),(x,y,w)=>p.part(t=>(t.rect(x+2,y-4,w-5,4,"#e08a7a"),t.rect(x+2,y-8,w-5,4,"#f4ead8")))])}],gus:[p=>{pane(p,-12,14,34,32,"#f6ee\
da",hills),curtains(p,-17,12,44,38,"#e0a84a"),under2(p,24,87,26),p.part(t=>{t.rect(20,58,6,2,"#d0453c");for(let j=0;j<14;j++)for(let i=j/3;i<26-j/4;i++)(j%4===0||Math.round(i)%4===
0||j===13)&&t.put(25+i,60+j,"#c8d0dc");t.rect(28,78,21,2,"#8a93a4"),t.rect(28,73,2,6,"#8a93a4"),t.ell(31,84,2.4,2.4,"#3a3f4a"),t.ell(46,84,2.4,2.4,"#3a3f4a")});for(let[x,c]of[[30,"\
#e8a24a"],[36,"#6fae58"],[42,"#d8655a"]])p.part(t=>t.ell(x,58,3.4,4,c));under2(p,-42,86,20),p.part(t=>{t.ell(-33,50,8,5,"#e05a4a"),t.rect(-41,50,17,35,"#d0453c"),t.rect(-41,50,3,35,
"#f08070"),t.rect(-27,50,3,35,"#9a2f2c"),t.rect(-42,83,19,3,"#5a2024")}),p.rect(-38,55,11,2,"#33141a"),p.rect(-37,62,9,7,"#f4ecdc")},p=>{under2(p,-42,86,24);for(let k=0;k<4;k++)p.part(
t=>{if(t.rect(-40,72-k*7,18,3,k%2?"#f0ece0":"#5fae9a"),t.rect(-40,60-k*7,3,14,k%2?"#f0ece0":"#5fae9a"),!k)for(let x of[-39,-25])t.rect(x,75,2,11,"#c8ccd8")});pane(p,-8,14,34,32,"#f\
6eeda",hills),curtains(p,-13,12,44,38,"#d8655a"),under2(p,-10,84,40),p.wood(-8,58,36,25,"#b07a4a",8);for(let y of[62,70,78])p.block(6,y-1,8,2,"#e8c05a");for(let x of[-6,4,14])p.part(
t=>t.art(x,51,["..yyy.","o.yky.","..yyy.","yyyyyy",".yyyyy",".yyyy."],{y:"#ffd84a",k:"#33242a",o:"#f08a3c"}));p.part(t=>{t.rect(42,40,2,44,"#e8e0d0");for(let j=0;j<26;j++)t.rect(43-
(3+Math.sin(j/26*3)*2),22+j,7+Math.sin(j/26*3)*4,1,(j>>2)%2?"#e8583c":"#fff0dc");t.rect(36,84,14,3,"#7a8090")})}],moby:[p=>{hole(p,4,36,14),under2(p,16,86,34),p.part(t=>{let c="#8a\
98a8";t.ell(33,42,5,5,c),t.rect(31,46,5,36,c),t.rect(24,51,19,4,c);for(let i=-15;i<=15;i++)t.rect(33+i,82-i*i/14,2,5,c);for(let s of[-1,1])t.poly([[33+s*11,66],[33+s*19,66],[33+s*17,
74]],c);t.rect(31,46,1,36,"#c4d0dc"),t.rect(24,51,19,1,"#c4d0dc")}),p.ell(33,42,2.4,2.4,"#2f5f8c"),barrel(p,-20,86,24,27,"#a06c42"),barrel(p,-42,87,18,18,"#8a5a38"),p.part(t=>{for(let k=0;k<
3;k++)for(let a=0;a<6.3;a+=.05)t.put(-30+Math.cos(a)*(6-k),34+Math.sin(a)*(10-k),k%2?"#a88248":"#e0c080")}),p.block(-32,21,4,4,"#c99b3e")},p=>{hole(p,-6,36,14),p.part(t=>{for(let x=12;x<
56;x++){let u=(x-12)/43,y=48+Math.sin(u*Math.PI)*17;t.rect(x,y,1,4+Math.sin(u*Math.PI)*6,x%6<3?"#e8d8b4":"#d8655a"),x>20&&x<48&&t.rect(x,y-1,1,2,"#fff4dc")}});for(let x of[11,55])p.
block(x-1,45,4,4,"#c99b3e");under2(p,-43,86,30),p.wood(-42,71,28,15,"#a8713f",5),p.part(t=>{for(let i=0;i<4;i++)t.art(-40+i*6,65+i%2,[".bbb.b","bwwwbb",".www.b"],{b:"#7aa8cc",w:"#d\
cecf4"})}),barrel(p,0,87,18,16,"#8a5a38")}],brick:[p=>{arch2(p,-12,11,28,36),pile(p,20,86,6,4),under2(p,-34,87,44),p.part(t=>{for(let j=0;j<14;j++)t.rect(-22+j*.7,64+j,28-j*1.3,1,j<
2?"#7fd0a4":"#4f9f78");t.rect(-42,72,24,2,"#a8713f"),t.rect(-20,77,2,9,"#5a6472"),t.ell(4,82,5,5,"#3a3f4a"),t.ell(4,82,2,2,"#c8ccd8")}),p.part(t=>(t.ell(-8,63,11,4,"#d8ccb4"),t.ell(
-10,61,6,2,"#f4ecd8")))},p=>{pile(p,-48,87,4,3),arch2(p,-14,11,28,36),board(p,22,34,28,"#8a5a3a"),jars(p,[[27,34,"#7f9a90",4],[36,34,"#c4643c",3],[45,34,"#e0a45a",4]]),table4(p,-14,
62,58,24,"#a8713f"),p.block(-6,54,14,5,"#6a7486"),p.block(-2,59,6,3,"#4a5262"),p.part(t=>{t.rect(20,58,18,3,"#d0d8e0"),t.rect(36,55,6,6,"#d0603c");for(let i=20;i<36;i+=2)t.put(i,61,
"#98a4b0")}),p.part(t=>(t.rect(8,76,20,9,"#e8b84a"),t.rect(8,76,20,2,"#ffe08a"),t.rect(15,73,6,3,"#4a5262")))}],nimbo:[p=>{under2(p,12,82,36),rack(p,14,12),rack(p,31,25),pane(p,-32,
15,38,33,"#d8d4f0",evening),p.glow(-13,34,44,40,"#ffb088",.3),under2(p,-36,86,40),p.block(-34,68,22,17,"#c89a68"),p.rect(-25,69,4,15,"#e8c898"),p.block(-12,73,16,12,"#b88858"),p.rect(
-6,74,3,10,"#e8c898"),p.block(-30,57,14,11,"#d8aa78"),p.rect(-25,58,3,9,"#f0d4a8"),plant(p,-44,87,"#5a6ab0","#6fc4a0",24,6)},p=>{pane(p,-40,15,38,33,"#d8d4f0",evening),p.glow(-21,34,
44,40,"#ffb088",.3),p.rect(-42,86,42,1,"#2c285880"),p.part(t=>{for(let[x,y,r]of[[-34,76,8],[-22,74,9],[-10,76,8]])t.ell(x,y,r,r*.7,"#e8ecff");t.rect(-42,77,41,5,"#e8ecff"),t.rect(-40,
80,37,2,"#b0b4e4"),t.ell(-24,70,5,2,"#ffffff")},"#2c2858"),p.part(t=>(t.rect(-39,65,13,6,"#ff9ab8"),t.rect(-38,65,11,2,"#ffc4d4"))),under2(p,8,82,36),rack(p,10,33),rack(p,27,52)}],
nook:[p=>{pane(p,-14,14,34,32,"#a8804e",hills),curtains(p,-19,12,44,38,"#8a9ab0"),table4(p,-14,64,34,20,"#8a5a38"),p.part(t=>{t.ell(3,58,7,5,"#5f8fb0"),t.rect(1,51,5,2,"#5f8fb0"),t.
rect(10,55,4,2,"#5f8fb0"),t.rect(-1,56,2,3,"#b4dcec")});for(let x of[-10,13])p.part(t=>(t.rect(x,60,5,4,"#f4ecdc"),t.rect(x,60,1,4,"#ffffff")));plant(p,38,86,"#5a7a86","#6f9a5c",34,
7),shelves(p,-50,30,24,53,"#7a4a2e",[(x,y,w)=>books(p,x+1,y,w-1,9),(x,y,w)=>books(p,x+1,y,w-1,27),(x,y,w)=>books(p,x+1,y,w-1,55),(x,y,w)=>books(p,x+1,y,w-1,83)])},p=>{plant(p,-40,87,
"#a85a4a","#6f9a5c",26,9),pane(p,-24,14,34,32,"#a8804e",hills),curtains(p,-29,12,44,38,"#8a9ab0"),frame(p,22,20,24,20,"#a8804e",t=>house(t,"#8a6aa0","#f4e6d8")),under2(p,14,85,38),
p.wood(16,58,34,26,"#8f5a38",9);for(let y of[62,71,80])p.rect(30,y,6,1,"#e8c05a");p.block(22,47,20,11,"#c98a52"),p.ell(28,52,3,3,mix5("#c98a52",INK12,.6)),p.rect(34,50,6,2,"#ffe8a0"),
p.rect(35,54,2,2,"#f4ecdc"),p.rect(39,42,1,5,"#8a93a0"),under2(p,-22,86,26),p.wood(-19,80,3,6,"#7a4a2e"),p.wood(-2,80,3,6,"#7a4a2e"),p.part(t=>(t.rect(-21,72,24,8,"#b8564a"),t.rect(
-21,72,24,2,"#dc8070")))}]};var shell=(p,id3,o)=>{wide2(p,()=>walls(p,o)),EXTRA[id3](p),further(p,id3)};function cobble(p){shell(p,"cobble",{tile:18,wall:["#4a3a4a",q=>{for(let r=0;r<9;r++)for(let i=-1;i<W4/20;i++){
let x=i*20+r%2*10,y=r*9,c=mix5("#4f3f50","#5d4a5a",hash(r*9+i));q.rect(x,y,19,8,c),q.rect(x,y,19,1,mix5(c,"#d8b0b0",.22)),q.rect(x,y+7,19,1,mix5(c,INK12,.3)),q.rect(x+19,y,1,9,"#33\
273a"),q.rect(x,y+8,20,1,"#33273a"),hash(r*5+i*3)>.7&&q.rect(x+4+hash(i)*8,y+3,3,1,mix5(c,INK12,.25))}}],skirt:"#3c2f3e",floor:"#4b4450",stone:!0}),beam(p,"#5b3a2a"),night2(p,67,27),
shelves(p,5,18,34,59,"#6e4429",[(x,y,w)=>{books(p,x+1,y,w-12,11),p.part(t=>t.ell(x+w-6,y-5,4,4,"#6fd0e8")),p.put(x+w-8,y-7,"#ffffff"),p.block(x+w-9,y-2,6,2,"#c99b3e")},(x,y,w)=>{for(let[
i,c]of[[2,"#5fd06a"],[10,"#d85fc0"],[18,"#ffb23e"]])p.part(t=>{t.rect(x+i+1,y-9,2,3,"#cfe6ee"),t.ell(x+i+1.5,y-4,3,3,c),t.rect(x+i,y-5,1,2,"#ffffff")}),p.rect(x+i+1,y-10,2,1,"#8a5a\
34")},(x,y,w)=>books(p,x+1,y,w-2,31),(x,y)=>{for(let i=0;i<4;i++)p.part(t=>(t.rect(x+2+i*6,y-4,4,4,"#e8d6ac"),t.rect(x+2+i*6,y-4,1,4,"#fff6dc"),t.rect(x+3+i*6,y-3,2,2,"#b99a68")))}]),
under2(p,84,81,46),p.block(90,T+6,32,36-T,"#5d5564");for(let y=37;y>T+7;y-=8)p.rect(91,y,30,1,"#3f3946"),p.rect(y%16===5?100:111,y-7,1,7,"#3f3946");p.block(86,48,40,32,"#6b6272");for(let r=0;r<
4;r++)for(let i=0;i<5;i++)p.rect(86+i*9+r%2*4,49+r*8,1,7,"#474050");for(let r=1;r<4;r++)p.rect(86,48+r*8,40,1,"#474050");p.part(t=>{t.ell(106,64,13,11,"#1a1014"),t.rect(93,64,27,16,
"#1a1014")}),p.glow(106,78,22,22,"#ff6a20",.9),p.wood(96,76,20,4,"#5a3420"),p.block(83,42,46,5,"#7c7284");for(let[x,h]of[[88,9],[93,6]])p.part(t=>(t.rect(x,42-h,3,h,"#f4e8cc"),t.rect(
x+2,42-h,1,h,"#cdb890"))),p.rect(x+1,39-h,1,2,"#ffd45e"),p.glow(x+1,39-h,12,12,"#ffb84a",.6);p.part(t=>t.art(111,32,[".ww.","wwww","wkwk","wwww",".ww.","gggg","gggg"],{w:"#e9e2d2",
k:"#3a2f3a",g:"#8a3428"})),p.part(t=>t.art(119,34,["..e..",".eee.","eedde",".eee.","ggggg"],{e:"#b48cff",d:"#e6d3ff",g:"#c99b3e"})),p.glow(106,82,60,34,"#ff8a3a",.5),dim(p,.42)}function rollo(p){
shell(p,"rollo",{tile:30,wall:["#2f7258",q=>{for(let r=0;r<6;r++)for(let i=0;i<W4/16+1;i++){let x=i*16+r%2*8,y=r*15+4;for(let[a,b]of[[0,0],[1,-1],[2,-2],[3,-3],[1,0],[2,-1]])q.put(
x+a,y+b,"#3f8a68"),q.put(x-a,y+b,"#3f8a68");q.rect(x,y-1,1,5,"#276349")}}],skirt:"#7a5236",floor:"#a3703f"}),beam(p,"#7a5236"),pane(p,49,14,32,30,"#e2d3ae",t=>{view(t,["#8fd2e6","#\
b4e4e2","#d6f0d8"]),t.ell(7,24,9,8,"#5fa85a"),t.ell(20,25,11,7,"#4b9150"),t.ell(5,8,3,1.5,"#ffffff")}),under2(p,86,81,44),p.wood(88,62,4,19,"#8a5c38"),p.wood(124,62,4,19,"#8a5c38"),
p.wood(108,62,16,13,"#96653f"),p.rect(108,68,16,1,"#5b3a24"),p.rect(115,65,3,1,"#ffd45e"),p.rect(115,71,3,1,"#ffd45e"),p.wood(84,58,48,4,"#b07a4a"),p.block(105,54,8,4,"#4b5160"),p.
block(92,31,35,23,"#4b5160"),p.rect(94,33,31,18,"#16202b");let node=(x,y,w,h,c)=>(p.rect(x,y,w,h,"#33424f"),p.rect(x,y,w,2,c));p.line([[103,38],[107,38],[108,43],[111,43]],"#ffd45e"),
p.line([[103,46],[107,46],[108,44],[111,44]],"#7fd858"),p.line([[119,41],[121,41],[121,47]],"#ff8fc0"),node(96,35,7,6,"#7fd858"),node(96,43,7,6,"#5fc8e8"),node(111,39,8,8,"#d79aff"),
node(118,47,6,3,"#ff8fc0"),p.glow(109,42,34,26,"#7ff0c0",.25),p.part(t=>(t.rect(87,53,4,5,"#e85f5f"),t.rect(87,53,1,5,"#ff9a8a"),t.put(91,55,"#e85f5f"))),plant(p,14,82,"#c4643c","#\
4f9f4a",34,3),plant(p,31,84,"#d8b26a","#7fb84a",15,9),board(p,5,30,26,"#8a5c38"),p.part(t=>(t.rect(9,24,6,6,"#e8e0cc"),t.rect(9,24,1,6,"#ffffff"),t.rect(14,24,1,6,"#b8ab90")));for(let[
x,y]of[[9,21],[11,19],[13,21],[12,22],[10,22]])p.part(t=>t.rect(x,y,2,2,"#63b552"));p.part(t=>(t.ell(23,26,3.5,3.5,"#e0567a"),t.line([[20,25],[26,28]],"#ff9db4"),t.line([[21,28],[25,
23]],"#ff9db4"))),wide2(p,()=>{p.part(t=>{for(let x=0;x<W4;x++){let y=T+9+Math.round(1.5*Math.sin(x/13));t.rect(x,y,1,4,"#6e4a30"),t.put(x,y,"#9a6d48"),t.put(x,y+3,"#4a3022")}});for(let i=0;i<
W4/12.5;i++){let x=4+i*12.5+hash(i)*5,long=i%3===1?15+hash(i+3)*10:5+hash(i+8)*5;for(let j=0;j<long;j++){let at4=x+Math.sin(j/4+i)*1.4;p.put(at4,T+13+j,"#2f6a35"),j%3===1&&p.part(t=>t.
rect(at4+(j%2?1:-3),T+13+j,2,2,j%2?"#7cc45a":"#5aa848"),"#1d4527")}}}),p.glow(64,26,60,60,"#f4ffc8",.3),dim(p,.38)}function bruno(p){shell(p,"bruno",{tile:76,wall:["#c08a58",q=>{for(let x=0;x<
W4;x+=12){q.rect(x,0,11,WALL,mix5("#bd8756","#cc9a68",hash(x))),q.rect(x,0,1,WALL,"#dcb07c"),q.rect(x+11,0,1,WALL,"#8d5d38");for(let j=0;j<9;j++)q.rect(x+2+hash(x+j)*6,hash(x+j*3)*
76,1,3+hash(j+x)*6,"#a9764a")}}],skirt:"#8a5736",floor:"#b8875a"}),beam(p,"#7d4c30"),frame(p,44,15,56,38,"#7d4c30",t=>{view(t,["#f6b98a","#f8cfa0","#fbe3bd"]),t.ell(38,12,6,6,"#fff\
6dc"),t.poly([[4,34],[22,9],[27,9],[46,34]],"#7f7bb0"),t.poly([[17,16],[22,9],[27,9],[32,16],[29,14],[26,18],[23,14],[20,17]],"#fdf6f0");for(let i=0;i<9;i++)t.ell(i*7,34,6,5+hash(i)*
4,i%2?"#5d8a62":"#4b7a58")});for(let x of[46,83]){p.rect(x,17,15,34,"#fdf0d6");for(let i=0;i<=3;i++)p.rect(x+i*5-(i===3?1:0),17,1,34,"#9a6844");for(let j=0;j<=4;j++)p.rect(x,17+j*8.4,
15,1,"#9a6844")}p.glow(72,34,52,44,"#ffd9a0",.4),p.rect(21,T+5,1,7-T,INK12),p.part(t=>{t.ell(21,21,8,9,"#e8583c"),t.ell(19,19,5,6,"#ff8a5c");for(let j=0;j<5;j++)t.rect(13,14+j*3.6,
17,1,"#b83a2c");t.rect(18,11,7,2,"#33242a"),t.rect(18,30,7,2,"#33242a")}),p.rect(21,33,1,4,"#ffd45e"),p.glow(21,22,32,32,"#ff9a5a",.55),p.wood(6,46,30,2,"#6b3f28");for(let[x,c]of[[
8,"#5f9fc4"],[18,"#f4ead8"],[27,"#e08a7a"]])p.part(t=>{let[a,b,d]=tones(c);t.rect(x,46,7,17,b),t.rect(x,46,2,17,d),t.rect(x+6,46,1,17,a),t.rect(x,58,7,2,d)});under2(p,8,83,28),p.wood(
9,69,26,14,"#a8713f",5);for(let i=0;i<5;i++)p.part(t=>(t.ell(12+i*5,67-i%2*2,3,3,"#f2b632"),t.put(11+i*5,65-i%2*2,"#fff0a8")));p.part(t=>t.rect(19,72,6,6,"#f7e6c4")),p.ell(21.5,74.5,
2,2,"#f2b632");for(let i=0;i<4;i++){let x=109+i*6,top=14+hash(i)*14;p.part(t=>{t.rect(x,top,3,68-top,"#6fae58"),t.rect(x,top,1,68-top,"#a4d67a");for(let y=top+6;y<66;y+=10)t.rect(x,
y,3,1,"#3f7a42")});for(let j=0;j<4;j++){let y=top+4+j*9,s=j%2?1:-1;p.part(t=>t.poly([[x+1+s*2,y],[x+1+s*7,y+2],[x+1+s*8,y+5],[x+1+s*3,y+2]],j%2?"#8cc868":"#5a9a4c"),"#2a5230")}}under2(
p,106,83,27),p.block(107,68,25,15,"#5a6f86"),p.rect(107,72,25,1,"#8fa8bd"),p.ell(119,77,3,3,"#8fa8bd"),dim(p,.4)}function gus(p){shell(p,"gus",{tile:14,wall:["#7fa9b8",q=>{for(let x=0;x<
W4;x+=14)q.rect(x,0,7,WALL,"#8db7c4"),q.rect(x,0,1,WALL,"#a6cbd4");for(let r=0;r<6;r++)for(let i=0;i<W4/14;i++)q.art(i*14+2,r*14+i%2*7+4,[".w.","www",".y."],{w:"#dceef0",y:"#e8a24a"})}],
skirt:"#f0e6d2",floor:"#8d6a4c"}),beam(p,"#e9dcc2"),pane(p,50,14,34,32,"#f6eeda",t=>{view(t,["#a8dcee","#c6ecf2","#e2f6ee"]),t.ell(8,26,10,8,"#7fbf6a"),t.ell(24,27,11,8,"#68ab5c");
for(let i=0;i<6;i++)t.rect(2+i*5,20,2,9,"#e8dcc0"),t.rect(0,23,30,1,"#e8dcc0")});for(let[x,s]of[[46,1],[78,-1]])p.part(t=>{for(let j=0;j<38;j++){let w=10-Math.round(3*Math.sin(j/38*
Math.PI)),at4=s>0?x:x+10-w;t.rect(at4,12+j,w,1,"#d8655a");for(let i=1;i<w;i+=3)t.put(at4+i,12+j,"#ef8a78");t.put(at4+w-1,12+j,"#a8423f")}});p.wood(42,9,50,3,"#c99b5a"),p.part(t=>t.
rect(12,14,25,33,"#efdcae")),p.rect(12,14,25,1,"#fff2cc"),p.rect(36,14,1,33,"#c4a870"),p.art(13,17,["w.w.www.ww..www.www.ww.","w.w.w.w.w.w..w..w...w.w","w.w.www.w.w..w..ww..w.w","w\
ww.w.w.w.w..w..w...w.w","w.w.w.w.w.w..w..www.ww."],{w:"#7a4a30"}),p.rect(17,24,15,14,"#c9e0de"),p.part(t=>t.art(19,26,["..www......",".wwkw......","oowww......","..www......","..ww\
w...w..","..wwwwwwww.","..wwwwwwww.","...wwwwww..","....o.o...."],{w:"#ffffff",k:"#17131c",o:"#ff9d3c"}),"#5a7a80"),p.rect(16,41,17,1,"#7a4a30"),p.rect(18,43,13,1,"#a98a5c"),p.rect(
24,15,1,1,"#d6453d"),under2(p,90,82,40),p.wood(120,38,3,44,"#a87b4c"),p.part(t=>{t.poly([[121,24],[131,34],[121,44],[111,34]],"#ffcc3a"),t.poly([[121,27],[128,34],[121,41],[114,34]],
"#ffdc6a")}),p.part(t=>t.art(117,30,[".kk....","kkk....",".kk..k.",".kkkkk.","..kkk..","..k.k.."],{k:"#2b2233"}),"#ffdc6a"),p.part(t=>{for(let j=0;j<20;j++)t.rect(98-j*.3,60+j,3+j*
.6,1,j>5&&j<9||j>13&&j<17?"#ffffff":"#f0702c");t.rect(90,80,19,2,"#d85a1c")}),p.part(t=>{for(let j=0;j<9;j++)t.rect(113-Math.min(5,j*.8),66+j,2+Math.min(10,j*1.6),1,"#e8b83a");t.rect(
107,75,14,2,"#c08c22"),t.rect(110,68,1,6,"#fff0a8"),t.rect(113,64,2,2,"#c08c22"),t.rect(113,77,2,2,"#7a5214")}),p.part(t=>t.art(121,68,[".rr...",".rrr..","rrrrr.","fffff.","fkfkf.",
"wwwww.","wwwww.",".www..","bbbbb.","bbbbb.","bbbbb.","nn.nn.","nn.nn."],{r:"#d6453d",f:"#f4c4a0",k:"#17131c",w:"#ffffff",b:"#3f6fb0",n:"#6b4228"})),under2(p,5,84,38),p.block(6,67,
35,16,"#9a5c3c"),p.rect(12,67,3,16,"#6a3c28"),p.rect(32,67,3,16,"#6a3c28"),p.rect(12,74,3,2,"#ffd45e"),p.rect(32,74,3,2,"#ffd45e"),p.part(t=>t.rect(19,71,8,6,"#e9d8b0")),p.rect(20,
73,6,1,"#d6453d"),p.part(t=>{t.ell(23,66,19,6,"#b8923f");for(let i=0;i<46;i++){let x=5+hash(i)*34,y=66-hash(i+40)*5.5*Math.sin(Math.min(33,x-4)/35*Math.PI);t.line([[x,y],[x+4+hash(
i+9)*3,y-2+hash(i+2)*4]],["#e2c069","#f2da92","#cfa550"][i%3])}}),p.block(6,67,35,3,"#b8714c"),p.glow(67,34,60,50,"#e8fbff",.32),dim(p,.34)}function moby(p){shell(p,"moby",{tile:40,
wall:["#2f5f8c",q=>{for(let y=0;y<WALL;y+=20)for(let x=0;x<W4;x+=45){q.rect(x,y,44,19,mix5("#2d5b88","#356a99",hash(x+y))),q.rect(x,y,44,1,"#5a90ba"),q.rect(x,y,1,19,"#477ca8"),q.rect(
x,y+19,45,1,"#1d3f63"),q.rect(x+44,y,1,20,"#1d3f63");for(let[a,b]of[[3,3],[40,3],[3,15],[40,15]])q.rect(x+a,y+b,2,2,"#1f4469"),q.put(x+a,y+b,"#7fb0d2")}}],skirt:"#8a6a3c",floor:"#7\
a5a42"}),wide2(p,()=>{for(let[y,c]of[[3,"#b87a3a"],[10,"#4d7f8a"]]){let[a,b,d,e]=tones(c);p.rect(0,T+y-1,W4,1,INK12),p.rect(0,T+y,W4,5,b),p.rect(0,T+y+1,W4,1,e),p.rect(0,T+y,W4,1,d),
p.rect(0,T+y+4,W4,1,a),p.rect(0,T+y+5,W4,1,INK12);for(let x=20+y*2;x<W4;x+=48)p.block(x,T+y-1,4,7,c)}}),hole(p,38,34,14),hole(p,74,34,14),p.wood(107,54,6,28,"#6b4228"),p.part(t=>{for(let i=0;i<
8;i++){let a=i/8*Math.PI*2+.2;for(let q=3;q<19;q++)t.put(110+Math.cos(a)*q,42+Math.sin(a)*q,"#c08a4c"),t.put(111+Math.cos(a)*q,42+Math.sin(a)*q,"#94622f")}for(let a=0;a<6.3;a+=.04)
for(let[r,c]of[[11,"#dba868"],[12,"#b07a40"],[13,"#855328"]])t.put(110+Math.cos(a)*r,42+Math.sin(a)*r,c);t.ell(110.5,42,3,3,"#e8c05a")}),p.put(109,41,"#fff6c8"),under2(p,4,84,36),p.
wood(5,68,34,15,"#8a5230",6),p.part(t=>{t.rect(6,60,32,7,"#33201a"),t.ell(22,60,17,7,"#9a6038"),t.rect(5,60,34,1,"#6b3d22"),t.ell(20,57,10,2,"#bd8050")}),p.rect(6,62,32,6,"#2a1a18");
for(let i=0;i<15;i++){let x=8+i*2;p.part(t=>t.rect(x,65-hash(i)*4,2,2,i%4===2?"#7fe0d0":"#ffd45e"),"#8a5c14")}p.art(12,58,["..s",".ss","sss","ss."],{s:"#ff7f9a"});for(let x of[8,33])
p.rect(x,68,3,15,"#c99b3e");p.block(19,68,6,6,"#e8c05a"),p.rect(21,70,2,3,INK12),board(p,51,62,32,"#6b4228"),p.part(t=>(t.rect(58,53,16,5,"#cfe8f0"),t.rect(60,51,10,2,"#cfe8f0"),t.
rect(74,55,4,2,"#cfe8f0"),t.rect(78,55,2,2,"#a8713f"))),p.rect(61,56,10,1,"#8a5230"),p.rect(65,51,1,5,"#5b3a24"),p.poly([[66,52],[69,55],[66,55]],"#fffbe6"),p.art(53,56,[".o.","ooo",
"ooo","ooo","ooo"],{o:"#e07a5a"}),dim(p,.42),p.glow(56,92,60,14,"#6fd8ff",.22)}function brick(p){shell(p,"brick",{tile:78,wall:["#e2c69a",(q,k)=>{for(let i=0;i<W4/2;i++)q.rect(hash(
i)*W4,hash(i+100)*WALL,3+hash(i+7)*8,1,i%2?"#d6b684":"#eed6ae");let c=["#b4553a","#c4633f","#a84a34","#cf7450"];for(let r=k?14:Math.floor(T/6);r<14;r++)for(let i=-1;i<W4/11;i++){let x=i*
11+r%2*5,y=r*6,edge3=W4/2-58-r*3.4+hash(r)*7;if(x>edge3&&x<W4/2+34+r*1.8+hash(r+9)*5)continue;let one3=c[Math.floor(hash(r*7+i*3)*4)];q.rect(x-1,y-1,12,7,"#8f7a68"),q.rect(x,y,10,5,
one3),q.rect(x,y,10,1,mix5(one3,"#ffd9b0",.35)),q.rect(x,y+4,10,1,mix5(one3,INK12,.3))}}],skirt:"#9a6a48",floor:"#a8896a",stone:!0}),beam(p,"#8a5a3a"),p.part(t=>t.rect(46,15,36,25,
"#2f63a0"));for(let i=1;i<6;i++)p.rect(46+i*6,15,1,25,"#3f74b2");for(let j=1;j<4;j++)p.rect(46,15+j*6,36,1,"#3f74b2");p.line([[51,36],[51,25],[59,19],[67,25],[67,36],[51,36]],"#e6f\
2ff"),p.line([[57,36],[57,30],[61,30],[61,36]],"#e6f2ff"),p.line([[71,22],[78,22]],"#e6f2ff"),p.line([[71,26],[76,26]],"#a8cbee"),p.line([[71,30],[78,30]],"#a8cbee");for(let[x,y]of[
[47,16],[80,16]])p.rect(x,y,1,1,"#ff8a5a");under2(p,86,82,44),p.part(t=>{t.ell(108,62,20,23,"#b85c3e"),t.rect(88,62,41,20,"#b85c3e")});for(let y=40;y<82;y+=5)for(let x=86;x<130;x++)
((x-108)/20)**2+(Math.min(0,y-62)/23)**2<.96&&(p.put(x,y,"#7c3828"),p.put(x,y+1,"#d88058"),(x+y/5%2*5)%10===0&&p.rect(x,y,1,5,"#7c3828"));p.block(103,T+6,11,34-T,"#9a4a34");for(let y=36;y>
T+7;y-=4)p.rect(104,y,9,1,"#7c3828"),p.rect(y%8?107:110,y-3,1,3,"#7c3828");p.part(t=>{t.ell(108,68,11,10,"#22100f"),t.rect(97,68,23,13,"#22100f")},"#6a6070"),p.glow(108,80,17,20,"#\
ff7a2a",1),p.block(94,80,29,3,"#6a6070"),p.glow(108,84,54,34,"#ffa050",.42),board(p,48,56,32,"#8a5a3a");for(let[x,c,s]of[[53,"#c4643c",4],[63,"#e0a45a",3],[73,"#7f9a90",4]])p.part(
t=>{let[a,b,d]=tones(c);t.ell(x,51,s,4,b),t.rect(x-s+1,49,1,4,d),t.rect(x+s-1,50,1,3,a),t.rect(x-2,45,5,2,b),t.rect(x-2,45,5,1,d),t.rect(x-s+1,52,s*2-1,1,d)});under2(p,5,84,32);for(let r=0;r<
5;r++)for(let i=0;i<4-(r>2?r-2:0);i++)p.block(6+i*8+r%2*3-(r%2?1:0),79-r*5,7,4,["#c4633f","#b4553a","#d57a55"][(r+i)%3]);p.part(t=>(t.poly([[28,57],[36,60],[29,62]],"#b8c2cc"),t.rect(
24,58,4,2,"#8a5a3a"))),lamp(p,64,5,"#4d6a72"),dim(p,.36)}function nimbo(p){shell(p,"nimbo",{tile:28,wall:["#574f96",q=>{for(let x=0;x<W4;x+=13)q.rect(x,0,6,90,"#5c549d"),q.rect(x,0,
1,90,"#4f478c");for(let r=0;r<6;r++)for(let i=0;i<W4/26;i++){q.art(i*26+r%2*13+16,7+r*14,[".s.","sls",".s."],{s:"#7a70bc",l:"#b4aae4"});let x=i*26+r%2*13,y=5+r*14;q.art(x,y,["...ww\
....",".wwwwww..","wwwwwwwww",".ddddddd."],{w:"#665ea8",d:"#4c4486"})}}],skirt:"#3f3a72",floor:"#6a5f8a",stone:!0}),beam(p,"#3f3a72"),pane(p,48,15,38,33,"#d8d4f0",t=>{view(t,["#5a4\
a94","#a8608c","#e8886a","#fbc27c"]),t.ell(22,21,6,6,"#fff0b8");for(let i=0;i<8;i++){let h=5+hash(i+2)*9;t.rect(i*5,t.h-h,5,h,"#3f3266");for(let j=0;j<h-2;j+=3)hash(i*5+j)>.4&&t.rect(
i*5+1+j%2*2,t.h-h+1+j,1,1,"#ffd98a")}t.ell(8,7,5,2,"#d69ab0"),t.ell(12,6,4,2,"#e8b0bc")}),p.glow(67,34,48,44,"#ffb088",.34),under2(p,4,82,36),rack(p,5,1),rack(p,23,40);for(let[a,c]of[
[0,"#ff8fb0"],[3,"#5bc8ff"],[6,"#ffd45e"]])p.line([[12+a,26],[12+a,18-a/3],[30+a/2,15+a/2],[32-a/3,26]],c);under2(p,90,81,40),p.wood(93,64,4,18,"#7a5f8a"),p.wood(124,64,4,18,"#7a5f\
8a"),p.wood(89,60,42,4,"#9a7cab"),p.block(96,34,30,26,"#d8cfb8"),p.block(99,37,24,17,"#8f866f"),p.rect(100,38,22,15,"#132a4a"),p.art(104,41,[".w....w.",".w....w.","........","w....\
..w",".wwwwww."],{w:"#9fe8ff"}),p.rect(118,56,4,2,"#6fe06a"),p.rect(99,56,9,2,"#a89d84");for(let j=0;j<15;j+=2)p.rect(100,38+j,22,1,"#ffffff14");p.glow(111,46,34,30,"#6fc0ff",.36),
under2(p,46,83,12);for(let[x,c,l]of[[48,"#e8586a",-2],[51,"#5fc0a0",0],[55,"#f2b84a",2]])p.part(t=>{for(let j=0;j<17;j++)t.rect(x+l*(16-j)/8-(j<12?1:0),57+j,j<12?3:1,1,j%5?c:tones(
c)[2])}),p.line([[x+l*2,56],[x+l*2,53],[x+l*2+2,53]],"#8a5a3a");p.part(t=>(t.rect(45,70,13,13,"#b8784a"),t.rect(45,70,2,13,"#dca06a"),t.rect(56,70,2,13,"#7a4a2c"),t.rect(45,73,13,1,
"#7a4a2c"))),dim(p,.42)}function nook(p){shell(p,"nook",{tile:13,wall:["#c9c0aa",q=>{for(let x=4;x<W4;x+=11)q.rect(x,0,1,52,"#b3a88f"),q.rect(x+1,0,1,52,"#ddd5c0");for(let r=0;r<4;r++)
for(let i=0;i<W4/11;i++)q.art(i*11+7,r*13+6+i%2*6,[".r.","rrr","w.w","www"],{r:"#b0a084",w:"#d9d0ba"});q.rect(0,52,W4,30,"#6d7f7a"),q.rect(0,52,W4,2,"#93a69c"),q.rect(0,54,W4,1,"#4\
b5b58");for(let x=2;x<W4;x+=22)q.rect(x,58,18,14,"#64756f"),q.rect(x,58,18,1,"#4b5b58"),q.rect(x,71,18,1,"#8b9d94")}],skirt:"#8b9d94",floor:"#9a7a5a"}),beam(p,"#6d5a48");let kin=[[
47,13,"#d9785a","#f2e2be"],[63,13,"#5f8fb0","#e8d0a8"],[79,13,"#6f9a5c","#f0dcc0"],[55,30,"#8a6aa0","#dfe6d0"],[71,30,"#d0a040","#f4e6d8"]];for(let[x,y,roof2,wall2]of kin)frame(p,x,
y,14,14,"#a8804e",t=>{t.rect(0,0,10,10,"#a9cbd0"),t.rect(0,8,10,2,"#7fae72"),t.poly([[1,4],[5,1],[8,4]],roof2),t.rect(2,4,6,5,wall2),t.rect(4,6,2,3,"#5b4030")});under2(p,9,82,20),p.
wood(12,24,14,58,"#7a4a2e"),p.wood(9,20,20,5,"#8f5a38"),p.wood(9,76,20,6,"#8f5a38"),p.part(t=>t.ell(18.5,33,5.5,5.5,"#f8efd8")),p.line([[18,33],[18,30]],INK12),p.line([[18,33],[21,
34]],INK12),p.rect(15,43,8,28,"#2a1a18"),p.rect(15,43,1,28,"#6a5148"),under2(p,32,84,28),p.part(t=>{let[a,b,c]=tones("#b85a4a");t.rect(36,56,20,24,b),t.ell(46,57,10,5,b),t.rect(37,
54,3,18,c),t.rect(53,57,3,22,a)}),p.part(t=>(t.rect(32,68,6,14,"#c86a56"),t.rect(32,68,6,2,"#e08a70"),t.rect(54,68,6,14,"#a84f42"),t.rect(54,68,6,2,"#d07a64"))),p.part(t=>(t.rect(38,
71,16,5,"#d67a64"),t.rect(38,71,16,1,"#f0a088"),t.rect(38,76,16,6,"#94443a"))),p.part(t=>t.art(42,63,["yyyyyyy","yowowoy","ywowowy","yowowoy","yyyyyyy"],{y:"#e8c05a",o:"#c9902f",w:"\
#fff0c0"})),under2(p,88,82,28),p.wood(90,66,3,16,"#8a5c38"),p.wood(110,66,3,16,"#8a5c38"),p.wood(87,62,29,4,"#a87148"),p.block(90,41,23,21,"#53565e"),p.rect(92,43,19,14,"#0d1a14");
for(let[y,w,c]of[[45,9,"#6fe08a"],[47,13,"#4aa868"],[49,6,"#6fe08a"],[51,11,"#4aa868"],[53,4,"#6fe08a"]])p.rect(94,y,w,1,c);p.rect(99,53,2,1,"#d8ffe0"),p.rect(108,59,2,1,"#6fe08a"),
p.glow(101,50,28,24,"#6fe08a",.32),p.rect(125,38,2,42,"#3a3038"),p.rect(125,38,1,42,"#7a6a68"),p.block(120,80,12,3,"#4a3f46"),p.part(t=>{for(let j=0;j<12;j++){let half=4+j*.45;t.rect(
126-half,26+j,half*2,1,"#f6dca0"),t.rect(126-half,26+j,2,1,"#fff6d8"),t.rect(126+half-2,26+j,2,1,"#cfa765")}}),p.glow(126,40,46,46,"#ffd68a",.55),rug(p,72,56,"#5a7a86","#e8d6a8"),dim(
p,.36)}var EXTRA={cobble(p){under2(p,-27,88,26),p.part(t=>{for(let x of[-22,-7])t.rect(x,84,2,5,"#2b2834");for(let j=0;j<15;j++){let h=11.5*Math.sqrt(1-((j-6)/10)**2);for(let i=-h;i<=
h;i++)t.put(-14+i,71+j,i<-h*.5?"#6a6678":i<h*.3?"#494554":"#33303e")}t.rect(-26,69,25,2,"#6a6678"),t.ell(-14,69,10,2,"#5fe06a"),t.rect(-20,68,6,1,"#c8ffb0")}),p.glow(-14,66,22,18,"\
#6aff7a",.45),p.part(t=>{for(let[x,y,l]of[[142,58,-1],[147,54,0],[152,59,1]])for(let j=0;j<16;j++)t.rect(x-l*j/8,y+j,4,1,j<1?"#c4a870":j===7?"#d6453d":"#f0e2bc")}),barrel(p,149,86,
22,19,"#7a4a30")},rollo(p){plant(p,149,86,"#5f9fc4","#3f9a5a",38,6),frame(p,139,20,18,22,"#8a5c38",t=>{t.rect(0,0,14,18,"#f4e8c8"),t.rect(7,8,1,10,"#4f9f4a"),t.rect(4,12,3,2,"#7fc4\
5a");for(let[x,y]of[[7,3],[4,6],[10,6],[7,9]])t.ell(x,y,2,2,"#e86ab0");t.ell(7,6,1.4,1.4,"#ffd45e")}),under2(p,-22,85,14),p.part(t=>{t.rect(-16,40,3,26,"#6b4228"),t.rect(-17,36,5,5,
"#4a2c1c"),t.ell(-15,66,5,5,"#d8883c"),t.ell(-15,76,7,8,"#d8883c"),t.ell(-17,74,3,6,"#f0b05c"),t.ell(-15,71,2,2,"#33241c"),t.rect(-17,79,5,1,"#6b4228"),t.rect(-15,40,1,39,"#fff0cf")})},
bruno(p){plant(p,-14,88,"#5a6f86","#5a9a4c",26,3),lantern2(p,148,12),under2(p,139,86,20),p.wood(139,74,20,3,"#8a5736"),p.wood(141,77,3,9,"#8a5736"),p.wood(154,77,3,9,"#8a5736"),p.part(
t=>{t.rect(143,70,12,4,"#f4ead8"),t.rect(143,66,12,4,"#7fb4d0"),t.rect(143,66,12,1,"#b4dcec"),t.rect(143,70,12,1,"#ffffff")})},gus(p){under2(p,-23,86,18),p.block(-20,83,12,3,"#4a4e\
5c"),p.block(-15,52,2,31,"#6a7080"),p.block(-20,24,12,29,"#3c4250");for(let[y,c,on2]of[[29,"#ff5a4a",0],[38,"#ffc93c",0],[47,"#5fe07a",1]])p.ell(-14.5,y,3.4,3.4,on2?c:mix5(c,"#2024\
2e",.62)),on2&&p.rect(-16,y-2,2,1,"#e0ffd8");p.glow(-14,47,16,16,"#5fe07a",.4),under2(p,142,86,14),p.part(t=>{t.rect(148,68,1,18,"#c8743c"),t.rect(152,68,1,18,"#c8743c"),t.ell(151,
62,8,6,"#f07aa8"),t.ell(153,60,5,3,"#ffa8c8"),t.line([[144,61],[142,54],[146,48],[144,42]],"#f07aa8"),t.line([[145,61],[143,54],[147,48],[145,42]],"#ffa8c8"),t.rect(141,40,5,4,"#f0\
7aa8"),t.rect(138,42,3,2,"#fff0e0"),t.rect(137,43,2,3,"#33242a")}),p.put(143,41,INK12)},moby(p){barrel(p,-15,86,22,27,"#a06c42"),p.part(t=>{for(let i=0;i<3;i++)t.art(-22+i*5,52+i%2*
2,[".b.","bwb","bwb","bwb",".b.","b.b"],{b:"#8ab4d0",w:"#dcecf4"})}),p.part(t=>t.rect(136,24,24,22,"#ecd8a4")),p.rect(136,24,24,1,"#fff2cc"),p.ell(143,32,4,3,"#a8b870"),p.ell(153,39,
4,3,"#a8b870");for(let i=0;i<6;i++)p.put(144+i*1.6,34+i*.8+i%2,"#8a5a34");p.rect(152,38,1,3,"#d6453d"),p.rect(151,39,3,1,"#d6453d"),barrel(p,149,86,18,15,"#8a5a38"),p.block(145,58,
9,11,"#c99b3e"),p.rect(147,60,5,7,"#fff0a8"),p.rect(149,55,1,3,INK12),p.glow(149,63,26,24,"#ffc860",.55)},brick(p){under2(p,135,87,28);for(let[x,y,w]of[[136,77,25],[138,68,21]])p.part(
t=>{t.rect(x,y,w,9,"#d8ccb4"),t.rect(x+1,y,w-2,2,"#f4ecd8"),t.rect(x,y+7,w,2,"#a89c88"),t.rect(x+w/2-3,y+3,6,3,"#d0603c")});under2(p,-26,86,24),p.part(t=>{for(let x of[-24,-13])t.rect(
x,26,2,60,"#d8a464");for(let y=32;y<84;y+=9)t.rect(-22,y,9,2,"#b87c44")}),p.part(t=>{t.rect(-4,38,2,34,"#a8713f"),t.rect(-6,35,6,3,"#6b4228"),t.rect(-7,71,8,10,"#a4b0bc"),t.rect(-6,
81,6,3,"#a4b0bc"),t.rect(-7,71,2,10,"#e0e8f0")})},nimbo(p){under2(p,-25,82,36),rack(p,-13,71),under2(p,137,85,24),p.block(140,70,18,14,"#4a5070"),p.rect(142,74,14,1,"#2c3048"),p.rect(
142,78,14,1,"#2c3048"),p.rect(144,81,2,1,"#5df08a"),p.part(t=>{t.rect(142,50,14,19,"#8f9ad8"),t.rect(142,50,2,19,"#d8e0ff"),t.rect(141,47,16,3,"#d8cfb8")}),p.ell(150,59,4,3,"#fffff\
f"),p.ell(147,60,2.4,2,"#ffffff"),p.rect(146,62,8,1,"#c8d0f4"),p.rect(150,64,1,2,"#ffe27a"),p.rect(149,65,1,2,"#ffe27a"),p.glow(149,60,20,20,"#b8c8ff",.4)},nook(p){under2(p,-21,85,
14),p.part(t=>{t.rect(-15,32,2,53,"#7a4a2e"),t.rect(-20,83,12,2,"#7a4a2e"),t.rect(-21,36,14,2,"#7a4a2e"),t.rect(-22,33,2,4,"#7a4a2e"),t.rect(-8,33,2,4,"#7a4a2e")}),p.part(t=>{for(let j=0;j<
27;j++)t.rect(-24-j*.12,39+j,8+j*.2,1,j%9===8?"#c8942c":"#e8b84a");t.rect(-23,39,2,26,"#ffd87c")}),p.part(t=>{t.ell(-8,33,5,3,"#5a7a86"),t.rect(-14,34,13,2,"#486470")}),shelves(p,139,
30,22,53,"#7a4a2e",[(x,y,w)=>books(p,x+1,y,w-1,5),(x,y,w)=>books(p,x+1,y,w-1,19),(x,y,w)=>books(p,x+1,y,w-1,43),(x,y,w)=>books(p,x+1,y,w-1,71)])}},ROOMS2={cobble,rollo,bruno,gus,moby,
brick,nimbo,nook},rooms=Object.fromEntries(Object.entries(ROOMS2).map(([id3,draw3])=>[id3,(more,{up,down:down2}={})=>{let p=sheet2(more,up,down2);return p.ox+=SIDE2,draw3(p),p.ox-=
SIDE2,p}]));var deck=x=>60-Math.max(0,152-x)**1.7*.034-Math.max(0,x-166)*.03,stem=y=>120+Math.max(0,y-50)**1.5*.085,WOOD2=["#a88460","#8c6c52","#7a5c4a","#664c42"],hull=(t,from,to,left2,right)=>{
for(let x=from;x<=to;x++){let top=Math.round(deck(x));for(let y=top;y<96;y++){if(x<left2(y)||x>right(y))continue;let j=y-top,band=Math.floor(j/4),k=hash(band*7+Math.floor((x+band*9)/
17)),seam=j%4===3||mod2(x+band*9,17)===0,c=j<2?"#d0aa7c":seam?"#4a3838":WOOD2[Math.min(3,Math.floor(k*1.6+j/15))];j>9&&j<13&&(c=j===12?"#4a3838":j===10?"#c89a5c":"#a87a48"),!seam&&
j%4===0&&j>2&&(j<9||j>13)&&(c=mix5(c,"#e0c498",.22)),j>26&&hash(x*1.7+y*3)>.72&&(c="#5a7a58"),t.put(x,y,mix5(c,"#2a6a9c",.12))}}},weedy=(t,x,y,n)=>{for(let i=0;i<n;i++){let long=hash(
x*3+i)**2*9+1;for(let j=0;j<long;j++)t.put(x+i+(j>4?1:0),y+j,j<1?"#8ac86a":i%2?"#3f8a58":"#5aa860")}};function wreck(p,more){let shade=c=>mix5(c,"#2a6a9c",.12),[ma,mb,md,me]=tones(
shade("#8a6a50")),up=Math.min(6,6+Math.round(T*.4)),lean2=y=>163+Math.round((60-y)/7),pole=(t,y0,y1,w)=>{for(let y=y0;y<y1;y++){let x=lean2(y);t.rect(x,y,w,1,mb),t.put(x,y,me),t.put(
x+1,y,md),t.put(x+w-1,y,ma)}};for(let k=0;k<4;k++)p.line([[146+k*4,deck(146+k*4)],[lean2(up+16)+1,up+16]],"#4c5c74");for(let y=up+24;y<57;y+=5){let u=(y-up-16)/(58-up-16),x=lean2(up+
16)+1;p.rect(x+(146-x)*u,y,Math.max(1,12*u),1,"#4c5c74")}let yard=up+9;p.part(t=>{for(let i=-13;i<15;i++){let long=15+rough(i+40,6,6)*17-(i>4?(i-4)*1.4:0);for(let j=0;j<long;j++)hash(
Math.floor((i+40)/3)*3+Math.floor(j/4)*7)>.9&&j>5||t.put(lean2(yard)+1+i,yard+2+j,mod2(i+40,7)===0?"#8cb0c4":mod2(i+40,7)<3?"#cfe2e6":"#b0ccd6")}},"#2c4a68"),p.part(t=>pole(t,up,62,
4)),p.part(t=>{t.rect(lean2(yard)-15,yard,34,2,mb),t.rect(lean2(yard)-15,yard,34,1,me)});for(let[i,j]of[[0,2],[2,3],[3,1]])p.rect(lean2(up)+i,up-j,1,j,me);if(p.part(t=>{for(let i=0;i<
27;i++)t.rect(124-i,50-Math.round(i/3),1,3,i>24?me:mb),t.put(124-i,50-Math.round(i/3),me)}),more>16&&p.part(t=>{let high2=x=>Math.round(x<238?63+(x-216)*.05:x<252?52-(x-238)*.12:41-
(x-252)*.16),back3=y=>276-Math.max(0,y-58)**1.5*.06;for(let x=216;x<280;x++){let top=high2(x);for(let y=top;y<96;y++){if(x<217+rough(y,7,4)*15-(y<70?2:0)||x>back3(y))continue;let j=y-
60-Math.round((x-216)*-.07),band=Math.floor(j/4),k=hash(band*7+Math.floor((x+band*9)/17)),seam=mod2(j,4)===3||mod2(x+band*9,17)===0,c=y-top<2?"#d0aa7c":seam?"#4a3838":WOOD2[Math.min(
3,Math.floor(k*1.6+Math.max(0,j)/15))];j>9&&j<13?c=j===12?"#4a3838":j===10?"#c89a5c":"#a87a48":!seam&&mod2(j,4)===0&&y-top>2&&(c=mix5(c,"#e0c498",.22)),!seam&&hash(x*2.1+y*5)>.94&&
(c="#5c4640"),y>86&&hash(x*1.7+y*3)>.72&&(c="#5a7a58"),x>back3(y)-2&&(c="#c89a5c"),t.put(x,y,shade(c))}}}),more>16){for(let[from,to,y0]of[[224,238,62],[240,252,51],[254,274,39]]){for(let x=from;x<
to;x+=4)hash(x+2)>.2&&p.block(x,y0-5-(x-from)*.12,1,5,shade("#a88460"));for(let x=from;x<to;x++)hash(Math.floor(x/5))>.18&&p.rect(x,y0-6-Math.round((x-from)*.12),1,2,shade("#c89a5c"))}
p.block(253,48,21,2,shade("#d8a860")),p.block(253,61,21,2,shade("#d8a860"));for(let x of[255,262,269])p.block(x,51,5,9,shade("#e0b870")),p.rect(x+1,52,3,7,"#16304c"),x!==262?(p.rect(
x+2,52,1,7,shade("#e0b870")),p.rect(x+1,55,3,1,shade("#e0b870")),p.put(x+1,53,"#6ab4d8")):p.rect(x+1,57,1,2,"#6ab4d8");for(let x of[241,256])p.block(x,76,7,6,shade("#b08a5c")),p.rect(
x+1,77,5,4,x>250?shade("#7a5c4a"):"#142640"),x>250&&p.rect(x+3,77,1,4,shade("#4a3838"));for(let y=80;y<94;y++)for(let x=224;x<240;x++){let far=Math.hypot((x-232)/7,(y-87)/6)+(hash(
Math.floor(y/2)*3+(x>232?9:0))-.5)*.36;far<=1&&p.put(x,y,far>.82?"#3a2c34":mod2(x,5)<2?"#3c4a5c":"#122238")}p.block(276,38,2,8,shade("#8c6c52")),p.block(275,32,5,6,shade("#e8c46a")),
p.rect(276,33,3,4,"#2c5878"),p.block(272,76,6,19,shade("#7a5c4a")),p.rect(272,76,2,19,shade("#a88460"));for(let y of[80,88])p.rect(270,y,7,2,shade("#5a6474"));weedy(p,240,53,9),weedy(
p,258,64,11),weedy(p,226,64,8);for(let x=214;x<288;x++){let h=3+rough(x,9,12)*6*Math.min(1,(x-213)/14,(288-x)/14);for(let y=Math.round(96-h);y<97;y++)p.put(x,y,y<97-h?"#f4ecc0":hash(
x*3+y*5)>.8?"#ecdca8":"#d2c498")}}for(let k=0;k<4;k++){let x=182+k*7,top=64+k*5+Math.round(hash(k+3)*5);p.part(t=>{for(let y=top;y<96;y++){let m=x+Math.round(((96-y)/34)**2*5);t.rect(
m,y,3,1,shade("#8c6c52")),t.put(m,y,shade("#c8a47a")),t.put(m+2,y,shade("#5c4640"))}})}p.part(t=>{hull(t,118,188,stem,y=>176+rough(y,11,5)*13-(y<66?2:0)-(y>84?3:0));for(let y=47;y<
95;y++){let x=Math.floor(stem(y));t.rect(x-1,y,3,1,shade("#5c4640")),t.put(x-1,y,shade("#c8a47a"))}});for(let x=128;x<176;x+=6){let y=Math.round(deck(x));x===158||x===164||p.block(
x,y-5,1,4,shade("#a88460"))}for(let x=127;x<156;x++)p.rect(x,Math.round(deck(x))-7,1,2,shade(x%9?"#c09a70":"#8c6c52"));for(let x of[134,148]){let y=Math.round(deck(x+3))+16;p.block(
x,y,7,6,shade("#b08a5c")),p.rect(x+1,y+1,5,4,"#142640")}p.block(133,Math.round(deck(137))+11,9,3,shade("#8c6c52"));for(let y=74;y<90;y++)for(let x=158;x<176;x++){let far=Math.hypot(
(x-167)/8.5,(y-82)/7.5)+(hash(Math.floor(y/2)*3+(x>167?9:0))-.5)*.34;far>1||p.put(x,y,far>.84?"#3a2c34":mod2(x,6)<2&&y>75?"#3c4a5c":"#122238")}p.part(t=>t.art(112,50,["..yyy..y",".\
ywyyyyy","ykyyyoyo",".yyyooyy","..ooo..o"],{y:"#ffd45e",w:"#fff2b8",o:"#d8922a",k:INK12})),weedy(p,139,57,11),weedy(p,165,60,14),weedy(p,lean2(yard)-13,yard,9);for(let x=134;x<214;x++){
let h=3+rough(x,9,12)*6*Math.min(1,(x-133)/14,(214-x)/14);for(let y=Math.round(96-h);y<97;y++)p.put(x,y,y<97-h?"#f4ecc0":hash(x*3+y*5)>.8?"#ecdca8":"#d2c498")}}function seafloor(more,{
up,down:down2}={}){let p=sheet2(more,up,down2);sky(p,["#5fd0e0","#45b8d8","#339dcc","#2a82bc","#256aa8","#205694","#1c4680"],92,T);for(let k=Math.floor((L-40)/38);k<R3/38+2;k++){let x=24+
k*38+hash(k+2)*9,w=4+hash(k+5)*8;for(let y=T;y<86;y++)for(let i=0;i<w+(y-T)*.06;i++)p.put(x+i-Math.round(y*.22),y,y<30+T*.4?"#d8fff440":y<60?"#d8fff42a":"#d8fff414")}for(let k=0;k<
(R3-L)/9;k++){let x=L+k*9+hash(k+2)*7,near3=hash(k+9)>.6;if(hash(Math.floor(k/4)+5)>.62)continue;let top=24+hash(k+4)*26+T*(.35+hash(k+7)*.55),c=near3?"#2a7c92":"#2f86a8";for(let y=Math.
round(top);y<92;y++){let m=x+Math.sin(y/13+k)*2.2;p.put(m,y,c),near3&&p.put(m+1,y,mix5(c,"#205694",.4)),mod2(y+k,7)<3&&p.rect(mod2(y+k,14)<7?m+1:m-3+(mod2(y+k,7)===0?1:0),y,mod2(y+
k,7)===1?4:3,1,near3?"#38949c":c)}}let reef=(seed,base,up2,long,c)=>{for(let x=L;x<R3;x++){let top=Math.round(base-rough(x,seed,long)*up2),lean2=rough(x+3,seed,long)-rough(x-3,seed,
long);for(let y=top;y<B2;y++){let d=y-top,v=lean2*2.2+(rough(x+d*.5,seed+3,7)-.5)*1.5+(rough(d-x*.2,seed+6,5)-.5)*.8-d*.012;p.put(x,y,d<1?mix5(c,"#9fe8f0",.36):v>.42?mix5(c,"#7fd0e\
8",.2):v<-.4?mix5(c,"#0c2c60",.34):c)}if(hash(x*2.3+seed)>.72)for(let j=1;j<2+hash(x+seed)*5;j++)p.put(x+(j>3?1:0),top-j,mix5(c,"#3fae9c",.4))}};reef(5,84,34,24,"#24629e"),reef(12,
90,26,17,"#1f528c");for(let x=L;x<R3;x++){let top=Math.round(87+rough(x,8,26)*4);for(let y=top;y<B2;y++){let w=Math.sin(x/7+(y-top)*1.7+rough(x,3,20)*5),v=(y-top)/17;p.put(x,y,y===
top?"#f4ecc0":w>.72?"#ecdca8":w<-.8?"#a89c88":v<.4?"#d2c498":"#c0b48e"),hash(x*4.1+y*5.3)>.985&&p.put(x,y,"#fff8dc")}}pebbles(p,26,90,B2-2,"#a89a88",{seed:3}),wreck(p,more),shadow(
p,158,100,30),p.part(t=>{t.rect(147,82,21,7,"#8a5434"),t.rect(147,82,21,1,"#c88a54"),t.rect(148,83,19,5,"#3a2430");for(let x of[147,157,167])t.rect(x,82,1,7,"#e8c46a")}),p.part(t=>{
for(let i=0;i<17;i++)for(let j=0;j<3+Math.sin(i/16*Math.PI)*3;j++)t.put(149+i,91-j,hash(i*3+j*5)>.6?"#fff0a8":hash(i+j*7)>.4?"#ffc93c":"#d8922a")}),p.wood(147,91,21,9,"#a5683f",4);
for(let x of[148,166])p.rect(x,91,2,9,"#e8c46a");p.block(156,92,3,4,"#ffe27a"),p.put(157,94,INK12);let coral=(x,y,h,c)=>{let[a,b,d,e]=tones(c),arm=(t,x0,y0,out,long,w)=>{let n=Math.
abs(out),s=Math.sign(out),m=x0,top=y0;for(let k=0;k<n;k++)m=x0+s*k,top=y0-Math.round((k/n)**2*n*.7),t.rect(m,top-1,1,w+1,b),t.put(m,top-1,d),t.put(m,top+w-1,a);for(let j=0;j<long;j++){
let i=m-(w>>1);j<long-1?(t.rect(i,top-j,w,1,b),t.put(i,top-j,d),t.put(i+w-1,top-j,a)):t.rect(i+(w>2?1:0),top-j,w>2?w-2:w,1,e),j===long-2&&t.rect(i,top-j,w,1,d)}};p.part(t=>{arm(t,x,
y-h*.5,-h*.34,h*.26,3),arm(t,x,y-h*.3,h*.42,h*.3,3),arm(t,x,y-h*.66,h*.2,h*.3,3),arm(t,x-h*.2,y-h*.56,-h*.24,h*.1,2),arm(t,x,y,0,h,4);for(let j=0;j<3;j++)t.rect(x-2-(j>>1),y-2+j,5+
j,1,b);for(let j=4;j<h-3;j+=5)t.put(x-1+j%2,y-j,e)})};if(shadow(p,26,98,46),coral(15,97,36,"#f0648c"),coral(42,97,23,"#ff9a4a"),p.part(t=>{let[a,b,d,e]=tones("#b45ae0");for(let j=0;j<
12;j++){let h=Math.sqrt(1-(1-(j+1)/12)**2)*10;for(let i=-h;i<=h;i++)t.put(29+i,86+j,(Math.round(i)+j%3)%4===0?a:i<-h*.5?e:i<0?d:b)}}),more>16){shadow(p,-36,98,34),coral(-52,97,28,"\
#f0b848");for(let[x,h,w]of[[-38,26,7],[-29,18,7],[-45,13,6]])p.part(t=>{let[a,b,d]=tones("#8a6ae0");for(let j=0;j<h;j++)for(let i=0;i<w;i++)t.put(x+i,97-j,i<2?d:i>w-3?a:j%4?b:mix5(
a,b,.5));t.rect(x,97-h,w,1,"#c8b0ff"),t.rect(x+1,98-h,w-2,1,"#3a2470")})}return shadow(p,59,98,18),p.part(t=>{for(let k=0;k<8;k++)for(let j=0;j<10-Math.abs(k-3.5);j++)t.rect(51+k*2.2+
Math.sin(j/2+k)*.8,96-j,2,1,j>6-Math.abs(k-3.5)?"#ffe0f0":k%2?"#f07ab8":"#c8509c")},"#4a1c48"),p.part(t=>t.art(118,98,["...r...","...r...","rrryrrr",".ryyyr.","..rrr..",".rr.rr."],
{r:"#ff7a5a",y:"#ffb48a"}),"#8a3a34"),p}var DRAW={meadow,cave,seafloor,site,throne:throneRoom};for(let id3 of["rainforest","spring","pond","harbour","clouds","street"])DRAW[id3]=places_exports[id3];for(let id3 of["beach",
"city","desert","woods","cabin","moon"])DRAW[id3]=trips_exports[id3];for(let id3 in rooms)DRAW["room:"+id3]=rooms[id3];var SCENES2=Object.keys(DRAW),extra=width=>Math.max(0,Math.ceil(
(width-194)/2/8)*8),KEEP=12,kept2=new Map;function backdrop(scene2,{width=194,season="summer",dark:dark2=!1,up=0,down:down2=0}={}){DRAW[scene2]||(scene2="meadow");let more=extra(width),
key=[scene2,more,up,down2,scene2==="meadow"&&season,scene2==="meadow"&&dark2].join(),p=kept2.get(key);return p?kept2.delete(key):p=DRAW[scene2](more,{season,dark:dark2,up,down:down2}),
kept2.set(key,p),kept2.size>KEEP&&kept2.delete(kept2.keys().next().value),p}function moving2(scene2,f,look2={}){let below=backdrop(scene2,look2),p=sheet2(extra(look2.width||194),look2.
up,look2.down);return live[DRAW[scene2]?scene2:"meadow"](p,f,below,look2),p}function cut2(scene2,w,h,{f=0,feet=h-7,...look2}={}){let o={...look2,width:Math.max(w,194),up:Math.max(0,
feet-97),down:Math.max(0,h-feet-7)},p=new Picture(w,h),a=backdrop(scene2,o),b=moving2(scene2,f,o),left2=Math.floor((a.w-w)/2),top=o.up+97-feet;for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let i=((y+top)*a.w+x+left2)*4,q=(y*w+x)*4,t=b.data[i+3]/255;for(let k=0;k<3;k++)p.data[q+k]=a.data[i+k]+(b.data[i+k]-a.data[i+k])*t;p.data[q+3]=255}return p}var LETTERS={" ":[4,""],"!":[3,"M0 -10H2V-3H0zM0 -2H2V0H0z"],'"':[6,"M0 -10H2V-7H0zM3 -10H5V-7H3z"],"#":[12,"M6 -5H7V-7H5V-5H4V-3H6zM0 -3H2V-5H3V-7H2V-8H4V-10H6V-8H8V-10H10V-8H11V-\
7H9V-5H8V-3H9V-2H7V0H5V-2H3V0H1V-2H0z"],$:[8,"M5 -4H4V-2H5zM3 0H1V-1H0V-3H2V-2H3V-4H1V-5H0V-9H1V-10H3V-11H4V-10H6V-9H7V-7H5V-8H2V-6H3V-8H4V-6H6V-5H7V-1H6V0H4V1H3z"],"%":[12,"M1 -2H\
2V-3H3V-4H4V-5H5V-6H6V-7H7V-8H8V-9H9V-10H10V-8H9V-7H8V-6H7V-5H6V-4H5V-3H4V-2H3V-1H2V0H1zM0 -8H1V-9H2V-10H3V-9H4V-8H5V-7H4V-6H3V-5H2V-6H1V-7H0zM8 -2H9V-3H8zM3 -7V-8H2V-7zM6 -3H7V-4H\
8V-5H9V-4H10V-3H11V-2H10V-1H9V0H8V-1H7V-2H6z"],"&":[11,"M2 -6H4V-8H2zM0 -5H1V-6H0V-9H1V-10H5V-9H6V-6H5V-5H6V-4H7V-5H9V-3H8V-2H9V-1H10V0H7V-1H6V0H1V-1H0zM2 -2H5V-3H4V-4H2z"],"'":[3,
"M0 -10H2V-7H0z"],"(":[5,"M0 -8H1V-9H2V-10H4V-9H3V-8H2V0H3V1H4V2H2V1H1V0H0z"],")":[5,"M4 -8V0H3V1H2V2H0V1H1V0H2V-8H1V-9H0V-10H2V-9H3V-8z"],"*":[6,"M2 -10H3V-7H2zM4 -9H5V-8H4zM0 -9H\
1V-8H0zM3 -7H4V-6H3zM1 -7H2V-6H1z"],"+":[7,"M2 -4H0V-6H2V-8H4V-6H6V-4H4V-2H2z"],",":[3,"M1 0H0V-2H2V1H1zM0 1H1V2H0z"],"-":[7,"M0 -6H6V-4H0z"],".":[3,"M0 -2H2V0H0z"],"/":[6,"M0 -1H1\
V-4H2V-7H3V-10H5V-7H4V-4H3V-1H2V2H0z"],0:[7,"M0 -9H1V-10H5V-9H6V-1H5V0H1V-1H0zM4 -8H2V-2H4z"],1:[4,"M0 -10H3V0H1V-8H0z"],2:[8,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H2V-7H0V-9H1V-10H6V-9H7\
V-6H6V-5H5V-4H4V-3H3V-2H7V0H0z"],3:[8,"M0 -3H2V-2H5V-4H2V-6H5V-8H2V-7H0V-9H1V-10H6V-9H7V-6H6V-4H7V-1H6V0H1V-1H0z"],4:[7,"M3 -7V-6H2V-4H4V-7zM0 -6H1V-7H2V-8H3V-9H4V-10H6V0H4V-2H0z"],
5:[7,"M0 -3H2V-2H4V-4H1V-5H0V-10H6V-8H2V-6H5V-5H6V-1H5V0H1V-1H0z"],6:[8,"M5 -4H2V-2H5zM2 -6H6V-5H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H2z"],7:[7,"M2 -5H3V-6H4V-8H0V-10H6V-5H5V-3H\
4V0H2z"],8:[8,"M0 -5H1V-6H0V-9H1V-10H6V-9H7V-6H6V-5H7V-1H6V0H1V-1H0zM2 -6H5V-8H2zM5 -4H2V-2H5z"],9:[8,"M1 -1H0V-3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-1H6V0H1zM2 -6H5V-8H2z"],":":[3,"\
M0 -8H2V-6H0zM0 -2H2V0H0z"],";":[3,"M0 -8H2V-6H0zM1 0H0V-2H2V1H1zM0 1H1V2H0z"],"<":[9,"M1 -3H0V-6H1V-7H3V-8H5V-9H8V-7H6V-6H4V-5H3V-4H4V-3H6V-2H8V0H5V-1H3V-2H1z"],"=":[7,"M0 -7H6V-5\
H0zM0 -4H6V-2H0z"],">":[9,"M0 -2H2V-3H4V-4H5V-5H4V-6H2V-7H0V-9H3V-8H5V-7H7V-6H8V-3H7V-2H5V-1H3V0H0z"],"?":[7,"M2 -6H3V-7H4V-8H2V-7H0V-9H1V-10H5V-9H6V-6H5V-5H4V-3H2zM2 -2H4V0H2z"],"\
@":[12,"M1 -1H0V-8H1V-9H2V-10H9V-9H10V-8H11V-3H10V-2H7V-3H6V-2H4V-3H3V-6H4V-7H8V-3H9V-7H8V-8H3V-7H2V-2H3V-1H9V0H8V1H2V0H1zM5 -4H6V-5H5z"],A:[8,"M0 -7H1V-8H2V-9H3V-10H4V-9H5V-8H6V-7\
H7V0H5V-2H2V0H0zM2 -4H5V-6H4V-7H3V-6H2z"],B:[8,"M5 -8H2V-6H5zM2 -2H5V-4H2zM6 -5H7V-1H6V0H0V-10H6V-9H7V-6H6z"],C:[8,"M5 -3H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H3V-7H2V-3H3V-2H5z"],
D:[8,"M0 -10H6V-9H7V-1H6V0H0zM4 -3H5V-7H4V-8H2V-2H4z"],E:[7,"M2 -2H6V0H0V-10H6V-8H2V-6H5V-4H2z"],F:[7,"M2 -6H5V-4H2V0H0V-10H6V-8H2z"],G:[8,"M3 -6H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7\
H5V-8H3V-7H2V-3H3V-2H5V-4H3z"],H:[8,"M2 -6H5V-10H7V0H5V-4H2V0H0V-10H2z"],I:[3,"M0 -10H2V0H0z"],J:[7,"M2 -2H3V-3H4V-10H6V-1H5V0H1V-1H0V-3H2z"],K:[7,"M3 -4H2V0H0V-10H2V-6H3V-7H4V-10H\
6V-7H5V-6H4V-5H5V-4H6V0H4V-3H3z"],L:[6,"M2 -2H5V0H0V-10H2z"],M:[10,"M4 -5H3V-6H2V0H0V-10H2V-9H3V-8H4V-7H5V-8H6V-9H7V-10H9V0H7V-6H6V-5H5V-4H4z"],N:[9,"M4 -3H3V-5H2V0H0V-10H3V-8H4V-6\
H5V-4H6V-10H8V0H5V-1H4z"],O:[8,"M0 -9H1V-10H6V-9H7V-1H6V0H1V-1H0zM4 -3H5V-7H4V-8H3V-7H2V-3H3V-2H4z"],P:[8,"M0 -10H6V-9H7V-4H6V-3H2V0H0zM5 -8H2V-5H5z"],Q:[8,"M4 -3H5V-7H4V-8H3V-7H2V\
-3H3V-2H4zM3 0H1V-1H0V-9H1V-10H6V-9H7V-1H5V0H7V2H4V1H3z"],R:[8,"M0 -10H6V-9H7V-5H6V-4H7V0H5V-3H2V0H0zM5 -5V-8H2V-5z"],S:[8,"M0 -3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-7H5V-8H2V-6H6V-5\
H7V-1H6V0H1V-1H0z"],T:[7,"M2 -8H0V-10H6V-8H4V0H2z"],U:[8,"M4 -3H5V-10H7V-1H6V0H1V-1H0V-10H2V-3H3V-2H4z"],V:[8,"M4 -4H5V-10H7V-3H6V-2H5V-1H4V0H3V-1H2V-2H1V-3H0V-10H2V-4H3V-3H4z"],W:[
11,"M0 -10H2V-3H4V-10H6V-3H8V-10H10V-2H9V-1H8V0H7V-1H6V-2H4V-1H3V0H2V-1H1V-2H0z"],X:[8,"M0 -4H1V-5H2V-6H1V-7H0V-10H2V-8H3V-7H4V-8H5V-10H7V-7H6V-6H5V-5H6V-4H7V0H5V-3H4V-4H3V-3H2V0H0\
z"],Y:[9,"M3 -3H2V-4H1V-5H0V-10H2V-6H3V-5H5V-6H6V-10H8V-5H7V-4H6V-3H5V0H3z"],Z:[9,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H0V-10H8V-7H7V-6H6V-5H5V-4H4V-3H3V-2H8V0H0z"],"[":[5,"M2 0H4V1H0V-1\
0H4V-9H2z"],"\\":[6,"M5 -1V2H3V-1H2V-4H1V-7H0V-10H2V-7H3V-4H4V-1z"],"]":[5,"M2 0V-9H0V-10H4V1H0V0z"],"^":[8,"M0 -7H1V-8H2V-9H5V-8H6V-7H7V-5H5V-6H4V-7H3V-6H2V-5H0z"],_:[8,"M0 2V0H7V\
2z"],"`":[3,"M2 -10H3V-9H1V-10H0V-12H1V-11H2z"],a:[8,"M1 -1H0V-4H1V-5H5V-6H0V-7H1V-8H6V-7H7V0H5V-1H4V0H1zM2 -2H5V-3H2z"],b:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H6V0H0V-10H2z"],c:[8,
"M5 -3H7V-1H6V0H1V-1H0V-7H1V-8H6V-7H7V-5H5V-6H2V-2H5z"],d:[8,"M5 -8V-10H7V0H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],e:[8,"M0 -7H1V-8H6V-7H7V-3H2V-2H7V-1H6V0H1V-1H0zM2 -5H5V-6H2z"],
f:[6,"M0 -7H1V-9H2V-10H5V-8H3V-7H5V-5H3V0H1V-5H0z"],g:[8,"M0 0H5V-2H4V-1H1V-2H0V-7H1V-8H7V1H6V2H1V1H0zM2 -3H5V-6H2z"],h:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-10H2z"],i:[3,"M0 -10H2V-\
8H0zM0 -7H2V0H0z"],j:[4,"M1 -10H3V-8H1zM0 0H1V-7H3V1H2V2H0z"],k:[7,"M3 -4H2V0H0V-10H2V-5H3V-6H4V-8H6V-6H5V-5H4V-4H5V-3H6V0H4V-3H3z"],l:[3,"M0 -10H2V0H0z"],m:[11,"M2 -7H3V-8H5V-7H7V\
-8H9V-7H10V0H8V-6H6V0H4V-6H2V0H0V-8H2z"],n:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-8H2z"],o:[8,"M0 -7H1V-8H6V-7H7V-1H6V0H1V-1H0zM5 -6H2V-2H5z"],p:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H\
6V0H2V2H0V-8H2z"],q:[8,"M7 -8V2H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],r:[7,"M4 -6H3V-5H2V0H0V-8H2V-7H3V-8H5V-7H6V-6H5V-5H4z"],s:[7,"M1 -1H0V-2H4V-3H1V-4H0V-7H1V-8H5V-7H6V-6H2V-5\
H5V-4H6V-1H5V0H1z"],t:[6,"M0 -7H1V-9H2V-10H3V-7H5V-5H3V-2H5V0H2V-1H1V-5H0z"],u:[8,"M4 0H1V-1H0V-8H2V-2H5V-8H7V0H5V-1H4z"],v:[8,"M2 -2H1V-3H0V-8H2V-4H3V-3H4V-4H5V-8H7V-3H6V-2H5V-1H4\
V0H3V-1H2z"],w:[11,"M1 -2H0V-8H2V-3H3V-2H4V-8H6V-2H7V-3H8V-8H10V-2H9V-1H8V0H6V-1H4V0H2V-1H1z"],x:[8,"M0 -3H1V-4H2V-5H1V-6H0V-8H2V-7H3V-6H4V-7H5V-8H7V-6H6V-5H5V-4H6V-3H7V0H5V-2H4V-3\
H3V-2H2V0H0z"],y:[7,"M0 0H1V-1H2V-2H1V-3H0V-8H2V-4H3V-3H4V-8H6V-2H5V-1H4V0H3V1H2V2H0z"],z:[8,"M0 -2H1V-3H2V-4H3V-5H4V-6H0V-8H7V-5H6V-4H5V-3H4V-2H7V0H0z"],"{":[5,"M2 1H1V-3H0V-5H1V-\
9H2V-10H4V-9H3V-5H2V-3H3V1H4V2H2z"],"|":[3,"M0 -10H2V2H0z"],"}":[5,"M1 1V-3H2V-5H1V-9H0V-10H2V-9H3V-5H4V-3H3V1H2V2H0V1z"],"~":[8,"M0 -6H1V-7H4V-6H6V-7H7V-4H6V-3H3V-4H1V-3H0z"]};var sheet3=(w,h)=>{let px=new Uint32Array(w*h);return{box(colour3,x,y,wide3,tall){[x,y]=[Math.round(x),Math.round(y)];let v=ink(colour3);for(let j=Math.max(0,y);j<Math.min(h,y+tall);j++)
px.fill(v,j*w+Math.max(0,x),j*w+Math.max(0,Math.min(w,x+wide3)))},get done(){return{w,h,px}}}};function landscape(scene2,w,h,dark2,date){let{data}=cut2(scene2,w,h,{dark:dark2,season:seasonOf(
date)});return{w,h,px:new Uint32Array(data.buffer)}}var plain3=text4=>text4.normalize("NFD").replace(/[\u0300-\u036f]/g,""),known5=ch=>LETTERS[ch]||LETTERS["?"],HIGH6=10,UNDER=3,cells=new Map,
cellsOf=ch=>{if(cells.has(ch))return cells.get(ch);let[wide3,path]=known5(ch),lines2=[],out=[],[x,y,x0,y0]=[0,0,0,0];for(let[,k,args]of path.matchAll(/([MHVz])([^MHVz]*)/g)){let v=args.
trim().split(/[ ,]+/).map(Number);if(k==="M")[x,y,x0,y0]=[v[0],v[1],v[0],v[1]];else if(k==="H")x=v[0];else{let to=k==="V"?v[0]:y0;to!==y&&lines2.push([x,Math.min(y,to),Math.max(y,to)]),
y=to,k==="z"&&(x=x0)}}for(let j=-HIGH6-2;j<UNDER;j++)for(let i=-1;i<=wide3;i++)lines2.filter(([a,b,c])=>a<=i&&b<=j&&c>j).length%2&&out.push([i,j]);return cells.set(ch,{wide:wide3,out}),
cells.get(ch)};function written(text4,colour3,edge3){let l=[...plain3(text4)].map(cellsOf),w=l.reduce((n,c)=>n+c.wide,1),s=sheet3(w,HIGH6+UNDER+3);for(let[d,c]of edge3?[[1,edge3],[
0,colour3]]:[[0,colour3]]){let at4=0;for(let{wide:wide3,out}of l){for(let[x,y]of out)s.box(c,at4+x+d,y+HIGH6+2+d,1,1);at4+=wide3}}return s.done}var COIN2=["..kkkkk..",".khhhyyk.","\
khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],INK13={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},coin=()=>{let s=sheet3(9,9);return COIN2.
forEach((row3,y)=>[...row3].forEach((c,x)=>INK13[c]&&s.box(INK13[c],x,y,1,1))),s.done};function cut3(pack,px,pad,whole3){let w=Math.min(pack.W,pack.body.w+pad),h=Math.min(pack.H,pack.body.h+pad),x0=Math.max(0,Math.min(pack.W-w,Math.round(pack.feet.x-w/2))),y0=Math.max(
0,pack.feet.y+2-h);if(whole3){px=tidy(pack,px);let[x1,y1]=[x0+w,y0+h];px.forEach((on2,i)=>{if(!on2)return;let x=i%pack.W,y=Math.floor(i/pack.W);[x0,x1,y0,y1]=[Math.min(x0,x),Math.max(
x1,x+1),Math.min(y0,y),Math.max(y1,y+1)]}),[w,h]=[x1-x0,y1-y0]}let out=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)out.push(px[(y+y0)*pack.W+x+x0]);return{w,h,px:out}}function trim2({
w,h,px}){let c=document.createElement("canvas");paint(c,w,h,px),px=c.px;let[x0,x1,y0,y1]=[w,0,h,0];if(px.forEach((v,i)=>{if(!(v>>>24))return;let x=i%w,y=i/w|0;[x0,x1,y0,y1]=[Math.min(
x0,x),Math.max(x1,x+1),Math.min(y0,y),Math.max(y1,y+1)]}),x1<=x0)return null;let W5=x1-x0,out=[];for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)out.push(px[y*w+x]);return{w:W5,h:y1-y0,
px:out}}var MAKE={wear:(pack,wear,colour3)=>cut3(pack,pack.draw(pack.states.idle[0],0,pack.dress(wear,colour3)),20,!0),thing:(pack,id3)=>pack.thing(id3,0),play:(pack,id3,wear)=>cut3(
pack,pack.draw(id3,Math.floor(pack.total(id3)*.55),pack.dress(wear,pack.colours[0]?.id)),14),badge:(pack,id3,got)=>pack.badge(id3,got!=="none"&&got)},READY={land:(scene2,w,h,dark2)=>landscape(
scene2,+w,+h,dark2==="dark",new Date),text:(colour3,edge3,...words)=>written(words.join(" "),colour3,edge3==="-"?"":edge3),coin};function picture5(packs3,name2){let[kind2,id3,...rest]=String(
name2).split(" "),pack=packs3.find(p=>p.id===id3);try{return READY[kind2]?READY[kind2](id3,...rest):trim2(MAKE[kind2](pack,...rest))}catch{return null}}var import_node_zlib=require("node:zlib");var SIGN=Buffer.from([137,80,78,71,13,10,26,10]),chunk=(kind2,data)=>{let out=Buffer.alloc(12+data.length);return out.writeUInt32BE(data.length,0),out.write(kind2,4,"latin1"),data.
copy(out,8),out.writeUInt32BE((0,import_node_zlib.crc32)(out.subarray(4,8+data.length))>>>0,8+data.length),out};function png(px,w,k=1,flip=!1){let h=px.length/w,colours=new Map,at4=new Uint32Array(
px.length);for(let i=0;i<px.length;i++){let v=px[i],full2=(typeof v=="number"?v:v?ink(v):0)>>>0,c=full2>>>24?full2:0,n=colours.get(c);n===void 0&&colours.set(c,n=colours.size),at4[i]=
n}let few=colours.size<=256,each=few?1:4,line4=1+w*k*each,raw=Buffer.alloc(line4*h*k),list3=[...colours.keys()];for(let y=0;y<h;y++){let top=y*k*line4;for(let x=0;x<w;x++){let n=at4[y*
w+(flip?w-1-x:x)],from=top+1+x*k*each;if(few)raw.fill(n,from,from+k);else for(let i=0;i<k;i++)raw.writeUInt32LE(list3[n],from+i*4)}for(let i=1;i<k;i++)raw[top+i*line4]=2}let head=Buffer.
alloc(13);return head.writeUInt32BE(w*k,0),head.writeUInt32BE(h*k,4),head.set([8,few?3:6],8),Buffer.concat([SIGN,chunk("IHDR",head),...few?[chunk("PLTE",Buffer.from(list3.flatMap(c=>[
c&255,c>>8&255,c>>16&255]))),chunk("tRNS",Buffer.from(list3.map(c=>c>>>24)))]:[],chunk("IDAT",(0,import_node_zlib.deflateSync)(raw,{level:3})),chunk("IEND",Buffer.alloc(0))])}function wav(x){let n=x.length>>1,b=Buffer.alloc(44+n*2);b.write("RIFF",0),b.writeUInt32LE(36+n*2,4),b.write("WAVEfmt ",8),b.writeUInt32LE(16,16),b.writeUInt16LE(1,20),b.writeUInt16LE(
1,22),b.writeUInt32LE(22050,24),b.writeUInt32LE(22050*2,28),b.writeUInt16LE(2,32),b.writeUInt16LE(16,34),b.write("data",36),b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(
Math.round(Math.max(-1,Math.min(1,(x[2*i]+x[2*i+1])/2))*32767),44+i*2);return b}var all=[require("./pack-cobble.cjs"),require("./pack-rollo.cjs"),require("./pack-bruno.cjs"),require("./pack-gus.cjs"),require("./pack-moby.cjs"),require("./pack-brick.cjs"),require("./pack-nimbo.cjs"),
require("./pack-nook.cjs")],packs=all.map(({pack:p,clock})=>(clock(setTimeout),p.colours||=[],p.achievements=achievementsFor(p),p.badge=(a,got)=>badge(p.id,a,got),p));var TUNE3=2.4,MOST2=3e3,OFF=300,packs2=packs.map(reuse);function createPlay({kept:kept3={},options={}}={}){let dpr=2,still2=!1,lastThings="",lastHits="",lastMenu="",menuAt=0,keptAt=0,
saved=null,ids2=Date.now(),sounds=[],asked=null,out={},half=v=>Math.round(v*dpr)/dpr,known6=new WeakMap,there=new Map,turnedOnes=new Map,named2=new Set,file2=(px,w,k,flip)=>[w*k,px.
length/w*k,png(px,w,k,flip).toString("base64")],looksOf=(px,w,k,flip)=>{let l=new Array(px.length);for(let i=0;i<l.length;i++)l[i]=px[i]||"";return(0,import_node_crypto.createHash)(
"md5").update(`${w} ${k} ${flip} ${l.join()}`).digest("latin1")},send=(px,w,k,flip)=>{let looks2=looksOf(px,w,k,flip),n=there.get(looks2);return n?there.delete(looks2):(out.pictures||=
{},out.pictures[(n={id:++ids2,looks:looks2}).id]=file2(px,w,k,flip)),there.set(looks2,n),n},again=n=>!n||there.get(n.looks)!==n?null:(there.delete(n.looks),there.set(n.looks,n),n),
thin=()=>{if(!(there.size<=MOST2)){for(let[looks2,n]of there){if(there.size<=MOST2-OFF)break;there.delete(looks2),(out.gone||=[]).push(n.id)}for(let[k,p]of turnedOnes)there.has(p.n.
looks)||turnedOnes.delete(k)}},large=v=>Math.max(1,Math.min(8,Math.round(v*dpr))),numberOf=(e,k,flip)=>{let way=`${k} ${flip}`,l;return e.whole===e.px?(l=known6.get(e.px),l||known6.
set(e.px,l={})):((e.sent?.known!==known6||e.sent.turn!==e.turn)&&(e.sent={known:known6,turn:e.turn,l:{}}),l=e.sent.l),(l[way]=again(l[way])||send(e.px,e.width,k,flip)).id},colours=e=>((e.
told?.turn!==e.turn||e.told.px!==e.px)&&(e.told={turn:e.turn,px:e.px,looks:looksOf(e.px,e.width)}),e.told.looks),forget=()=>{known6=new WeakMap,turnedOnes.clear(),there.clear(),lastThings=
lastHits=lastMenu="",named2.clear(),voices.clear()},voices=new Set,tune2=null,greeting=0,lengths=new Map,sound=(pack,name2,volume,asked2)=>{let k=`${pack.id} ${name2}`,t=performance.
now();if(!lengths.has(k)){let make2=recipe(pack,name2);lengths.set(k,make2?make2(KIT):null)}let x=lengths.get(k);if(!x||volume<.02)return 0;let long=x.length/44100;return tune2&&t<
tune2.until&&!asked2?0:(long>TUNE3?tune2={until:t+long*1e3}:asked2&&(tune2=null),sounds.push({k,volume:Math.min(1,Math.round(volume*100)/100)}),long)};Object.defineProperty(Sounds.
prototype,"on",{configurable:!0,get(){return this.world.settings.sound&&this.world.settings.volume>0}}),Object.defineProperty(Sounds.prototype,"may",{configurable:!0,get:()=>!0}),Object.
assign(Sounds.prototype,{samples:()=>null,prepare(){},wake:()=>null,clear:async()=>null,settle(){},hush(){(tune2||!this.on||this.world.calm(!0))&&sounds.push(null),tune2=null},end(){
this.hush()},close(){this.hush()},score(name2,{loud=.7,asked:asked2}={}){let none={stop(){},slow(){}};if(!this.on||this.quiet({answers:asked2})||!sound({id:""},name2,loud*gainOf(this.
world.settings.volume),!0))return none;let mine=tune2||={until:performance.now()+1e3};return{slow(){},stop:()=>tune2===mine&&this.hush()}},play(pack,name2,side,{loud=1,ease:ease3=1,
pet}={}){if(!this.on)return 0;if(stage2.arriving){let t=performance.now();if(name2!==pack.sounds?.hello||t<greeting)return 0;let long=sound(pack,name2,loud*gainOf(this.world.settings.
volume),!0);return greeting=t+long*1e3,long}return sound(pack,name2,loud*ease3*gainOf(this.world.settings.volume),!!pet?.answers)}});let land={box:[0,0,0]},news=null,parts2=new Map,
floors3=()=>(land.beside?.length?[...land.beside,land.box]:[land.box]).sort((a,b)=>a[0]-b[0]),besides=()=>land.beside||[],part3=(name2,at4)=>(parts2.has(name2)||parts2.set(name2,{get isConnected(){
return!!at4()},contains:()=>!1,getBoundingClientRect(){let[left2,right,y]=at4()||[0,0,0];return{left:left2,right,top:y,bottom:y+1,width:right-left2,height:1}}}),parts2.get(name2)),
spot2=(name2,all2,q)=>{let side=q2=>q2[1]<=land.box[0]?"left":q2[0]>=land.box[1]?"right":"box",is2=side(q);return part3(`${name2} ${is2}`,()=>all2().find(q2=>side(q2)===is2))},shut=e=>{
let{left:left2,right}=e.getBoundingClientRect(),[from,to,y]=land.box;return land.beside?.some(q=>q[0]===left2&&q[2]>y)?[left2>=to,right<=from]:null},stage2=createStage({packs,key:"\
opencode-pixel-mascots",kept:kept3,letters:{w:7,h:17,most:30},density:dpr,still:()=>still2,screens:()=>[...floors3(),...land.gaps||[]].map(q=>({x0:q[0],y0:0,x1:q[1],y1:q[2]})),places:[
{id:"box",elements:()=>[part3("box",()=>land.box)]},{id:"floor",elements:()=>floors3().map(q=>spot2("floor",floors3,q)),shut},{id:"beside",fresh:!0,shut,elements:()=>besides().map(
q=>spot2("beside",besides,q))},{id:"ceiling",fresh:!0,hang:!0,elements:()=>land.top?[part3("top",()=>land.top)]:[]}],defaults:{sound:!0,size:"medium",places:["box","beside","ceilin\
g"]},onKeep:(kind2,v)=>{saved={...saved,[kind2]:JSON.parse(v)},menuAt=0},onOpen(){},onPanel:(id3,tab)=>(asked=[id3,tab||"care"],!0),...options}),things2=list3=>{let l=[];for(let q of list3){
let o=Math.round(q.o*50)/50;if(q.kind==="picture"){let{e,m}=q;if(straight(m)){let W5=half(Math.abs(m[0])*e.width),H5=half(Math.abs(m[3])*e.height),flip=m[0]<0,sx=W5/q.w,sy=H5/q.h;if(!W5||
!H5)continue;let c=q.cut;l.push(["p",e.n,numberOf(e,large(W5/e.width),flip),half(flip?m[4]-W5:m[4]),half(m[3]<0?m[5]-H5:m[5]),W5,H5,o,...c?[[flip?W5-c[2]*sx:c[0]*sx,c[1]*sy,flip?W5-
c[0]*sx:c[2]*sx,c[3]*sy].map(half)]:[]])}else{let k=`${colours(e)} ${m.slice(0,4).map(v=>v.toFixed(1))}`,p=turnedOnes.get(k);if(!again(p?.n)){if(p=turned(e,m),!p)continue;p={w:p.w,
h:p.h,cell:p.cell,dx:p.x-m[4],dy:p.y-m[5],n:send(p.px,p.w,large(p.cell),!1)},turnedOnes.set(k,p)}l.push(["p",e.n,p.n.id,half(m[4]+p.dx),half(m[5]+p.dy),half(p.w*p.cell),half(p.h*p.
cell),o])}}else if(q.kind==="box"){let{m,w,h,color}=q;if(straight(m))l.push(["b",half(m[4]+Math.min(0,m[0]*w)),half(m[5]+Math.min(0,m[3]*h)),half(Math.abs(m[0]*w)),half(Math.abs(m[3]*
h)),color,o]);else{let thick=Math.max(1,h*Math.hypot(m[2],m[3])),n=Math.min(120,Math.ceil(w*Math.hypot(m[0],m[1])/thick));for(let i=0;i<n;i++){let p=(i+.5)/n*w;l.push(["b",half(m[4]+
m[0]*p+m[2]*h/2-thick/2),half(m[5]+m[1]*p+m[3]*h/2-thick/2),thick,thick,color,o])}}}else q.kind==="say"?l.push(["s",half(q.x),half(q.y),q.w,q.h,q.lines,q.press?1:0,o]):q.kind==="wo\
rd"?l.push(["w",half(q.x),half(q.y),q.text,q.color,o]):q.kind==="dots"&&l.push(["d",half(q.x),half(q.y),q.size])}return l},actor=createActor(packs2,()=>still2);return{stage:stage2,
beat(x){out={},x.forget&&(forget(),out.fresh=!0),dpr=x.dpr>0?Math.max(1,Math.round(x.dpr)):dpr,still2=!!x.still;for(let e of x.events||[])stage2.point(...e);land=x.land||{box:[0,x.
w,x.h]},x.awake&&stage2.wake(),x.typed&&stage2.typing(),x.state&&stage2.state(x.state);for(let m of x.moments||[])stage2.moment(m);x.news&&(news=x.news);let list3=stage2.beat({width:x.
w,height:x.h,focused:x.focused!==!1}),s=stage2.store,t=performance.now();if(news&&s?.world&&(ask(s,"news",news),news=null),s?.world)for(let[what2,...rest]of x.asks||[])try{what2===
"tap"?actor.tap():ask(s,what2,...rest),menuAt=0}catch(e){out.error=String(e?.stack||e)}let root=s?.world?.pets.find(p=>p.held)?.root,from=root?list3.findIndex(q=>q.root===root):-1,
to=list3.findLastIndex(q=>q.root===root)+1,parts3=from<0?[things2(list3)]:[[0,from],[from,to],[to]].map(q=>things2(list3.slice(...q))),l=parts3.flat(),looks2=JSON.stringify(l);from>=
0&&(out.carry=[parts3[0].length,parts3[0].length+parts3[1].length]),looks2!==lastThings&&(lastThings=looks2,out.things=l),thin();let h=hits().map(q=>[q.n,half(q.x),half(q.y),Math.ceil(
q.w),Math.ceil(q.h)]),holds2=JSON.stringify(h);if(holds2!==lastHits&&(lastHits=holds2,out.hits=h),x.panel&&s?.world){if(t-menuAt>400){menuAt=t;let menu=menuOf(s,x.panel.pet),is2=JSON.
stringify(menu);is2!==lastMenu&&(lastMenu=is2,out.menu=menu)}if(x.panel.pet&&!x.panel.quick){actor.set(x.panel);let a=actor.step(t);if(a){let n=numberOf({px:a.px,whole:a.px,width:a.
pack.W},large(3),!1);out.actor=[n,a.pack.W,a.pack.H,a.pack.feet.x,a.pack.feet.y]}}let t0=performance.now();for(let name2 of x.wants||[]){if(named2.has(name2))continue;named2.add(name2);
let[,k,what2]=name2.match(/^(?:(\d+):)?(.*)$/),p=picture5(packs2,what2);if((out.named||={})[name2]=p&&(k?file2(p.px,p.w,Math.min(8,+k),!1):[p.w,p.h]),performance.now()-t0>12)break}}
if(sounds.length){let last=sounds[sounds.length-1];out.sound=last?{...last,...voices.has(last.k)?{}:{wav:wav(lengths.get(last.k)).toString("base64")}}:{stop:!0},last&&voices.add(last.
k),sounds=[]}return saved&&t-keptAt>1e3&&(out.kept=saved,saved=null,keptAt=t),asked&&(out.open=asked),asked=null,out},stop:()=>stage2.stop()}}
