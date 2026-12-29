/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{Animator,CHOICES,MAX_HELPERS,MAX_THINGS,ONE,PARCELS,Pet,RARITY,achievementsFor,achievementsOf,badge,bought,byRarity,coloured,createMascots,cupboard,cut,document,dots,due,emit,
hungry,layer,letters,levelOf,localStorage,medalDay,nameOf,nap,onShow,paint,point,priceOf,progress,putOn,rarityOf,run,say,sealed,seasonOf,secretsOf,setDensity,setTimeout,snailLine,tidy,
times,under}from"./shared.js";var TIPS=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{
id:"paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],LINKS=[["website","https://dumiflex.github.io/pixel-mascots/"],["problem","https://github.com/DumiFlex/p\
ixel-mascots/issues"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/impressum"]],signed=packs2=>packs2.filter(
p=>!p.custom&&!p.from),dressed=(p,tipped)=>(tipped&&p.wear.find(x=>x.reward==="tip")||p.wear[0]).id,crewOf=(packs2,tipped)=>signed(packs2).map(p=>({id:p.id,name:p.name,looks:[dressed(
p,tipped),p.colours[0]?.id||""]})),INKS={k:"#33202c",r:"#e8435a",p:"#ff9aa8",d:"#b02840",c:"#fff2dc",s:"#d9c3a4",b:"#6b3f24",g:"#f7c234",y:"#fff0a8",o:"#c98a1b",v:"#c9d3e6"},STAMPS={
github:["..kkk..kkk..",".krrrkkrrrk.","krpprrrrrrrk","krprrrrrrrrk","krrrrrrrrrdk",".krrrrrrrdk.","..krrrrrdk..","...krrrdk...","....krdk....",".....kk.....","............"],kofi:[
"...v..v.....","..v..v......","...v..v.....","kkkkkkkkk...","kbbbbbbbkkk.","kccccccck.k.","kccrcrcck.k.","kccrrrcckkk.","kcccrcssk...",".kcccssk....","..kkkkk....."],paypal:["...kk\
kkkk...","..kyygggok..",".kyyggggook.","kyggggggggok","kygoggggogok","kygoggggogok","kyggggggggok","kygoooooogok",".kggggggook.","..kggggook..","...kkkkkk..."],seal:[".....ccccc...\
..","...cckkkkkcc...","..ckkrrrrrkkc..",".ckrrprrrrrrkc.",".ckrprrrrrrrkc.","ckrrgrrgrrgrrkc","ckrrggrgrggrrkc","ckrrgggggggrrkc","ckrrgggggggrdkc","ckrrooooooordkc",".ckrrrrrrrrdk\
c.",".ckrrrrrrrddkc.","..ckkrrdddkkc..","...cckkkkkcc...",".....ccccc....."],heart:[".kk.kk.","krpkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."]},sizeOf=id=>[STAMPS[id][0].
length,STAMPS[id].length],partsOf=id=>STAMPS[id].flatMap((row,y)=>[...row.matchAll(/(\w)\1*/g)].map(m=>[m.index,y,m[0].length,INKS[m[1]]])),stampOf=(id,k)=>{let[w,h]=sizeOf(id),parts=partsOf(
id).map(([x,y,n,c])=>`<path fill='${c}' d='M${x} ${y}h${n}v1h-${n}z'/>`);return`<svg xmlns='http://www.w3.org/2000/svg' width='${w*k}' height='${h*k}' viewBox='0 0 ${w} ${h}' shape\
-rendering='crispEdges'>${parts.join("")}</svg>`};var GAMES=["race","goal","hide","snow","ice","chase","tower","heroes","copy","fountain","ride"],COSY=["party","campfire","carol","band","listen","bath","story","photo","sit","lulla\
by","share","yawn","setfree","court","dragon"],WORDS=Object.fromEntries([...["who","where","does","sound","progress","app"].map(k=>`group_${k}`),...["size","wander","side","surpris\
es","ears","quiet"].flatMap(k=>CHOICES[k].map(x=>`${k}_${x}`)),"on","onHelp","sWho","whoHelp","size","places","place_chat","wander","side","sideHelp","forget","forgetHelp","forgetD\
o","surprisesOften","things","thingsHelp","tidy","sleep","never","bubbles","eyes","company","helpers","sound","ears","earsHelp","quiet","season","earn","hunger","snail","unlocked",
"unlockedHelp","backs","backHelp","backLook","backStop","sealed","sealedTip","sealedGo","whatsNew","update","dismiss","updates","reset","resetHelp","resetDo","sAgain","againHelp","\
againAll","againYes","againNo","photos","photosHelp","keepNow","keepNobody","book","book_open","book_close","book_note","book_name_edit","book_back","book_on","sTips","tipAsk","tip\
ped","tipThanks","sCredits","letterTo","letter"].map(k=>[k,say(k)])),goods=(s,pack,own,kind,more)=>byRarity(pack[kind].filter(x=>onShow(kind,x,own)||sealed(kind,x,own))).map(x=>{let has=bought(
kind,x,own,s.settings);return{id:x.id,name:x.name,rare:RARITY[rarityOf(x)].colour,...has?{}:x.reward?{sealed:!0,about:say("sealed")}:{price:priceOf(x,!0),about:[say(`rarity_${rarityOf(
x)}`),x.season&&say(`free_${x.season}`)].filter(Boolean).join(". ")},...more(x)}}),rackOf=pack=>{let placed=Object.values(pack.slots||{}).flat();return x=>["head","neck","hand","fu\
ll"].find(k=>pack.slots?.[k]?.includes(x.id))||(pack.slots&&!placed.includes(x.id)?"full":"head")};function menuOf(s,pet){let{settings}=s;return{coins:s.coins,snail:snailLine(s.snail,
PARCELS),roomPrice:s.roomPrice,ball:!!s.world?.toy,version:s.version&&say("version",{v:s.version}),newer:s.newer&&{hid:s.newer.hid,name:say("newer",{v:s.newer.version}),notes:s.newer.
notes},audio:!!globalThis.AudioContext,settings:Object.fromEntries(["on","size","wander","side","surprises","quiet","bubbles","eyes","company","snail","snacks","hunger","season","u\
nlocked","sound","volume","ears","pets","things","helpers","tidy","sleep","places","updates","photos"].map(k=>[k,settings[k]])),choices:{...CHOICES,things:Array.from({length:MAX_THINGS+
1},(_,i)=>i),helpers:Array.from({length:MAX_HELPERS+1},(_,i)=>i)},words:{...WORDS,updatesHelp:say("updatesHelp",{who:"GitHub"})},again:[...s.packs.filter(p=>s.met.includes(p.id)).map(
p=>[p.id,s.nameOf(p.id),say("againSure",{name:s.nameOf(p.id)})]),["all",say("againAll"),say("againSureAll")]],seal:{on:partsOf("seal"),heart:stampOf("heart",2)},tips:TIPS.map(x=>({
...x,stamp:stampOf(x.id,3)})),links:LINKS.map(([k,href])=>({href,label:say(k)})),crew:crewOf(s.packs,s.tipped),tipped:s.tipped,credits:[...s.packs.filter(p=>p.basedOn||p.inspiredBy).
map(p=>[p.basedOn&&say("basedOn",{name:p.name,...p.basedOn}),p.inspiredBy&&say("inspiredBy",{name:p.name,what:p.inspiredBy})].filter(Boolean).join(" ")),say("credits")].join(" "),others:s.
met.length<99?s.packs.filter(p=>!settings.pets.includes(p.id)).map(p=>({id:p.id,name:p.name,about:p.about,met:s.met.includes(p.id),looks:[p.wear[0].id,p.colours[0]?.id||""]})):[],scenes:settings.
pets.length>1&&s.world?s.world.together.scenes(settings.pets).map(k=>[k,s.world.together.nameOf(k)||say(`all_${k}`),s.world.together.nameOf(k)?"yours":GAMES.includes(k)?"games":COSY.
includes(k)?"cosy":"pranks"]):[],pets:settings.pets.map(id=>{let pack=s.pack(id),own=s.save.pets[id],colour=coloured(pack,own,settings),rack=rackOf(pack),scene2=s.scene(id),card={id,
name:s.nameOf(id),looks:[s.wears(pack),colour||""],scene:scene2.scene};return id!==(settings.pets.includes(pet)?pet:settings.pets[0])?card:{...card,plain:pack.wear[0].id,level:levelOf(
own.xp),part:Math.round(progress(own.xp)*100)/100,mood:`${settings.hunger?`${say(hungry(own,settings)?"peckish":"content")} `:""}${say("stats",{fed:own.n.feed||0,played:own.n.play||
0,days:own.days||1})}`,racks:Object.fromEntries(["head","neck","hand","full"].map(k=>[k,pack.slotNames?.[k]||say(`wear_${k}`)])),foods:goods(s,pack,own,"foods",f=>({left:own.snacks[f.
id]||0,play:[f.after||f.eat,{item:f.id,...f.skip?{skip:!0}:{}}]})),wear:goods(s,pack,own,"wear",x=>({rack:rack(x),alone:putOn(pack,pack.wear[0].id,x.id),worn:putOn(pack,s.wears(pack),
x.id),...s.isOn(id,x.id)?{on:!0}:{}})),colours:goods(s,pack,own,"colours",x=>({swatch:x.swatch,...x.id===colour?{on:!0}:{}})),backs:s.backs(id).map(x=>({id:x.id,name:nameOf(x.scene),
scene:x.scene,...x.rarity?{rare:RARITY[x.rarity].colour}:{},...x.open?{}:x.reward?{sealed:!0,about:say("sealed")}:{price:priceOf(x,!0),about:`${say(`rarity_${x.rarity}`)}. ${say("b\
ackTrip")}`},...x.id===scene2.id?{on:!0}:{}})),acts:(pack.acts||[]).map(a=>[a.id,a.name,typeof a.play=="string"?a.play:pack.anims[a.id]?a.id:"moment"]),secrets:secretsOf(pack,own).
map(x=>({id:x.id,hint:x.hint,...x.found?{found:!0,name:x.name,wear:x.wear?.[0]||pack.wear[0].id,drawn:!!pack.anims[x.id],off:settings.muted.includes(`${id}:${x.id}`),always:!!x.on}:
{level:x.locked?x.level:0}})),badges:achievementsOf(pack,own).map(a=>({id:a.id,name:a.name,how:a.how,n:a.n,of:a.of,...a.got?{got:!0,metal:a.metal}:{},...a.done?{done:medalDay(a.at)||
"Reached"}:{}}))}})}}var hex=n=>n.toString(16).padStart(2,"0"),css=(v,k=1)=>{let a=Math.round((v>>>24)*k);return"#"+hex(v&255)+hex(v>>>8&255)+hex(v>>>16&255)+(a<255?hex(a):"")};function mesh(px,W,H){let sizes=new Map;
for(let v of px)v>>>24&&sizes.set(v,(sizes.get(v)||0)+1);let solid=v=>v>>>24===255,order=[...sizes].sort((a,b)=>solid(b[0])-solid(a[0])||b[1]-a[1]).map(x=>x[0]),rank=new Map(order.
map((v,i)=>[v,i])),ranks=new Int32Array(W*H);for(let i=0;i<ranks.length;i++)ranks[i]=px[i]>>>24?rank.get(px[i]):-1;let where=order.map(()=>[]);for(let i=0;i<ranks.length;i++)ranks[i]>=
0&&where[ranks[i]].push(i);let done=new Uint8Array(W*H),out=[];return order.forEach((v,r)=>{let whole=solid(v),ok=i=>ranks[i]===r||whole&&ranks[i]>r&&solid(px[i]);for(let i of where[r]){
if(done[i])continue;let x0=i%W,y0=i/W|0,x1=x0+1,y1=y0+1,col=(x,a,b)=>{for(let y=a;y<b;y++)if(!ok(y*W+x)||!whole&&done[y*W+x])return!1;return!0},line=(y,a,b)=>{for(let x=a;x<b;x++)if(!ok(
y*W+x)||!whole&&done[y*W+x])return!1;return!0};for(let more=!0;more;)more=!1,x1<W&&col(x1,y0,y1)&&(x1++,more=!0),y1<H&&line(y1,x0,x1)&&(y1++,more=!0),x0>0&&col(x0-1,y0,y1)&&(x0--,more=
!0),y0>0&&line(y0-1,x0,x1)&&(y0--,more=!0);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)ranks[y*W+x]===r&&(done[y*W+x]=1);out.push([x0,y0,x1,y1,v])}}),out}var sum=(px,w)=>{let a=2166136261^
w;for(let i=0;i<px.length;i++)px[i]&&(a=Math.imul(a^px[i]^Math.imul(i,2654435761),16777619));return a>>>0},MOST=500,meshes=new Map;function meshOf(c){if(c.meshed===c.turn)return c.
mesh;let key=`${c.width}x${c.height}:${sum(c.px,c.width)}`,m=meshes.get(key);return m?meshes.delete(key):m=mesh(c.px,c.width,c.height),meshes.set(key,m),meshes.size>MOST&&meshes.delete(
meshes.keys().next().value),c.meshed=c.turn,c.mesh=m}var colourOf=text=>{let m=/#[0-9a-f]{3,8}\b/i.exec(text||"");return m?m[0].length<6?"#"+[...m[0].slice(1)].map(x=>x+x).join(""):
m[0]:null};function inset(text,w,h){let v=/inset\(([^)]*)\)/.exec(text||"");if(!v)return null;let n=v[1].trim().split(/\s+/).map(parseFloat),[t,r=t,b=t,l=r]=n;return[l,t,w-r,h-b]}function scene(t){
let out=[],go=(e,m,o,z)=>{let s=e.style;if(s.visibility==="hidden"||s.display==="none")return;let k=o*e.opacity(t)*(e.names.has("pxm-art")&&e.parentElement.names.has("pxm-yield")?.3:
1),M=times(m,e.matrix());if(k<.02)return;if(e.names.has("pxm-more")){e.parentElement.names.has("pxm-near")&&out.push({kind:"dots",x:M[4]+4,y:M[5]+4,size:dots(e),z});return}if(e.names.
has("pxm-hit"))return;let w=e.offsetWidth,h=e.offsetHeight;if(e.names.has("pxm-say"))out.push({kind:"say",x:M[4],y:M[5],w,h,lines:e.said,tail:e.names.has("pxm-tail")&&parseFloat(s["\
--at"])||0,o:k,press:e.tagName==="BUTTON",tag:e.names.has("pxm-tag"),z});else if(e.px)w&&e.width&&out.push({kind:"picture",e,m:times(M,[w/e.width,0,0,h/e.height,0,0]),cut:inset(s.clipPath,
w,h),w,h,o:k,z});else if(e._text)out.push({kind:"word",x:M[4],y:M[5],text:e._text,color:colourOf(s.color)||"#ffffff",o:k,z});else if(e.names.has("pxm-shade"))out.push({kind:"shade",
o:k,z});else{let c=colourOf(s.background);c&&w&&h&&!/gradient/.test(s.background)&&out.push({kind:"box",m:M,w,h,color:c,o:k,z})}for(let q of e.kids)go(q,M,k,z)},base=layer.motion?.
now?.m||ONE;return layer.kids.map((e,i)=>({e,i,z:e.level})).sort((a,b)=>a.z-b.z||a.i-b.i).forEach(({e,z})=>go(e,base,1,z)),out}var straight=m=>Math.abs(m[1])<.001&&Math.abs(m[2])<.001;
function turned(e,m){let cell2=Math.max(.5,Math.hypot(m[0],m[1])),{width:W,height:H,px}=e,xs=[0,W*m[0],H*m[2],W*m[0]+H*m[2]],ys=[0,W*m[1],H*m[3],W*m[1]+H*m[3]],x0=Math.floor(Math.min(
...xs)/cell2),y0=Math.floor(Math.min(...ys)/cell2),w=Math.ceil(Math.max(...xs)/cell2)-x0,h=Math.ceil(Math.max(...ys)/cell2)-y0,d=m[0]*m[3]-m[1]*m[2];if(!d||w*h>6e4)return null;let out=new Uint32Array(
w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let X=(x+x0+.5)*cell2,Y=(y+y0+.5)*cell2,a=Math.floor((m[3]*X-m[2]*Y)/d),b=Math.floor((m[0]*Y-m[1]*X)/d);a>=0&&b>=0&&a<W&&b<H&&(out[y*w+
x]=px[b*W+a])}return{px:out,w,h,cell:cell2,x:m[4]+x0*cell2,y:m[5]+y0*cell2}}var r3=v=>Math.round(v*1e3)/1e3,looks=(list,fine=8)=>{let out="";for(let q of list)out+=q.kind[0]+q.z+(q.
o<1?~~(q.o*50):""),q.m?q.m.forEach((v,i)=>out+=","+~~(v*(i<4?8:fine))):out+=","+~~(q.x*fine)+","+~~(q.y*fine),q.e?out+="#"+q.e.n+"."+q.e.turn+(q.cut||""):out+=q.text||q.lines||q.w||
"";return out},BOX=150,PAPER="#fffaf0",INK="#2a2145",SOFT="#645b80";function desktop(els,cell2,list){let{Box,Text}=els,out=[],box2=(x,y,w,h,backgroundColor,children)=>{let props3={
position:"absolute",left:r3(x/cell2.w),top:r3(y/cell2.h),width:r3(w/cell2.w),height:r3(h/cell2.h)};return backgroundColor&&(props3.backgroundColor=backgroundColor),children&&(props3.
children=children),Box(props3)},put=(what,size=1)=>out.push({what,size:size*BOX});for(let q of list)if(q.kind==="picture"){let{m}=q,rects,x=m[4],y=m[5],sx=m[0],sy=m[3];if(straight(
m))rects=meshOf(q.e);else{let p=turned(q.e,m);if(!p)continue;rects=mesh(p.px,p.w,p.h),{x,y}=p,sx=sy=p.cell}let cut3=q.cut&&straight(m)?q.cut.map((v,i)=>v/(i%2?q.h/q.e.height:q.w/q.
e.width)):null,key=`${sx} ${sy} ${q.o} ${cut3} ${cell2.w} ${cell2.h}`,kids2=rects.key===key?rects.kids:null;if(!kids2){kids2=[];let seam=Math.min(Math.abs(sx),Math.abs(sy))*.06;for(let[
a,b,c,d,v]of rects){if(cut3&&(a=Math.max(a,cut3[0]),b=Math.max(b,cut3[1]),c=Math.min(c,cut3[2]),d=Math.min(d,cut3[3]),a>=c||b>=d))continue;let s=v>>>24===255&&q.o===1?seam:0;kids2.
push(box2(sx<0?c*sx:a*sx,sy<0?d*sy:b*sy,(c-a)*Math.abs(sx)+s,(d-b)*Math.abs(sy)+s,css(v,q.o)))}rects.key=key,rects.kids=kids2}kids2.length&&put(box2(x,y,.001,.001,null,kids2),kids2.
length+1)}else if(q.kind==="box"){let{m,w,h}=q;if(straight(m))put(box2(m[4]+Math.min(0,m[0]*w),m[5]+Math.min(0,m[3]*h),Math.abs(m[0]*w),Math.abs(m[3]*h),q.color));else{let thick=Math.
max(1,h*Math.hypot(m[2],m[3])),n=Math.min(160,Math.ceil(w*Math.hypot(m[0],m[1])/thick));for(let i=0;i<n;i++){let p=(i+.5)/n*w;put(box2(m[4]+m[0]*p+m[2]*h/2-thick/2,m[5]+m[1]*p+m[3]*
h/2-thick/2,thick,thick,q.color))}}}else if(q.kind==="say"){let kids2=[Box({position:"absolute",left:0,top:0,width:r3(q.w/cell2.w),height:r3((q.h+8)/cell2.h),padding:0,borderStyle:"\
round",borderColor:PAPER,backgroundColor:PAPER}),...q.lines.map((l,n)=>Box({position:"absolute",left:1,top:r3(n+4/cell2.h),width:l.length+1,height:1,children:[Text({color:q.tag&&n?
SOFT:INK,bold:!!q.press||q.tag&&!n,wrap:"clip",children:[l]})]}))];if(q.tail)for(let n=0;n<3;n++)kids2.push(box2(q.tail-5+n*2,q.h+8+n*2,10-n*4,2.2,PAPER));put(box2(q.x,q.y-8,q.w,q.
h+8,null,kids2),6+2*q.lines.length)}else if(q.kind==="word")put(box2(q.x,q.y,(q.text.length+1)*cell2.w,cell2.h,null,[Text({color:q.color,bold:!0,children:[q.text]})]),2);else if(q.
kind==="dots"){let odd=n=>Math.floor(n/2)*2+1,size=odd(q.size),d=odd(size/7),mid=(size-d)/2,kids2=[Box({width:r3(size/cell2.w),height:r3(size/cell2.h),padding:0,borderStyle:"round",
borderColor:"#b9b2a6",backgroundColor:PAPER}),...[-1,0,1].map(n=>box2(mid+n*d*2,mid,d,d,INK))];put(box2(Math.round(q.x),Math.round(q.y),size,size,null,kids2),5)}return out}function deal(pieces,sheets2,most=92e3){
let out=Array.from({length:sheets2},()=>[]),i=0,used=0;for(let{what,size}of pieces){if(used+size>most){if(i===sheets2-1)continue;i++,used=0}size>most||(out[i].push(what),used+=size)}
return out}var UNIT=2,now={n:null,id:"",f:0,opts:{},pet:"",last:0},canvas=document.createElement("canvas"),props=null,on=null,kids=[],shown="",turn=0,idle=pack=>{let l=pack.states.idle;Object.
assign(now,{id:Math.random()<.7?l[0]:l[Math.floor(Math.random()*l.length)],f:0,opts:{},asked:!1})};function actor(next,surface,packs2){props=next;let{Box}=surface.elements;return on!==
surface&&(on=surface,shown="",surface.every(33,()=>step(surface,packs2)),surface.onPointer(e=>{let pack=packs2.find(p=>p.id===props.pet);e.type==="down"&&pack&&Math.abs(e.x-surface.
columns/2)<pack.body.w*UNIT/props.cell.w&&play(pack,"tap",{})})),Box({width:surface.columns||"100%",height:surface.rows||"100%",children:kids})}function play(pack,id,opts){pack.anims[id]||
(id=pack.states[id]?.[0]),id&&Object.assign(now,{id,opts,f:opts.skip?pack.intro(id):0,asked:!0})}function step(surface,packs2){let pack=packs2.find(p=>p.id===props.pet),{columns,rows}=surface,
t=performance.now();if(!pack||!columns||!rows)return;let still=surface.isMotionReduced,[n=0,what,opts]=props.cue||[];if(now.pet!==pack.id&&(now.pet=pack.id,now.n??=n,idle(pack)),n!==
now.n&&(now.n=n,play(pack,what,opts||{}),now.last=0),t-now.last<1e3/pack.fps(now.id)-8)return;now.last=t,still?now.f=now.asked?Math.floor(pack.total(now.id)*.55):0:++now.f>=pack.total(
now.id)&&idle(pack);let own=pack.dress(now.opts.wear||props.wear,props.colour),{skip,...look2}=now.opts,look1=`${pack.id} ${now.id} ${now.f} ${props.wear} ${props.colour} ${columns}\
 ${rows}`;if(look1===shown)return;shown=look1,paint(canvas,pack.W,pack.H,pack.draw(now.id,Math.min(now.f,pack.total(now.id)-1),{...own,...look2,lying:skip,cycles:1}));let{w,h}=props.
cell,x0=columns*w/2-pack.feet.x*UNIT,y0=props.height-props.ground+4-pack.feet.y*UNIT,r=v=>Math.round(v*1e3)/1e3;kids=mesh(canvas.px,pack.W,pack.H).map(([a,b,c,d,v])=>Box1(surface,{
position:"absolute",left:r((x0+a*UNIT)/w),top:r((y0+b*UNIT)/h),width:r(((c-a)*UNIT+.1)/w),height:r(((d-b)*UNIT+.1)/h),backgroundColor:css(v)})),kids.length>620&&(kids.length=620),surface.
setState(++turn)}var Box1=(surface,p)=>surface.elements.Box(p);var SUMS=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?n>>>1^3988292384:n>>>1;return n}),sum2=l=>~l.reduce((n,b)=>n>>>8^SUMS[(n^b)&255],-1),chunk=(kind,data)=>{let out=new Uint8Array(
12+data.length),v=new DataView(out.buffer);return v.setUint32(0,data.length),out.set([...kind].map(c=>c.charCodeAt(0)),4),out.set(data,8),v.setUint32(8+data.length,sum2(out.subarray(
4,8+data.length))),out},pressed=async raw=>new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());async function png({
w,h,data},k){let line=1+w*k*3,raw=new Uint8Array(line*h*k),head=new DataView(new ArrayBuffer(13));for(let y=0;y<h;y++){let top=y*k*line;for(let x=0;x<w*k;x++){let i=(y*w+(x/k|0))*4;
raw.set(data.subarray(i,i+3),top+1+x*3)}for(let i=1;i<k;i++)raw[top+i*line]=2}head.setUint32(0,w*k),head.setUint32(4,h*k),head.setUint8(8,8),head.setUint8(9,2);let parts=[new Uint8Array(
[137,80,78,71,13,10,26,10]),chunk("IHDR",new Uint8Array(head.buffer)),chunk("IDAT",await pressed(raw)),chunk("IEND",new Uint8Array)],text="";for(let p of parts)for(let b of p)text+=
String.fromCharCode(b);return btoa(text)}function cut2(pack,px,pad,whole){let w=Math.min(pack.W,pack.body.w+pad),h=Math.min(pack.H,pack.body.h+pad),x0=Math.max(0,Math.min(pack.W-w,Math.round(pack.feet.x-w/2))),y0=Math.max(
0,pack.feet.y+2-h);if(whole){px=tidy(pack,px);let[x1,y1]=[x0+w,y0+h];px.forEach((on2,i)=>{if(!on2)return;let x=i%pack.W,y=Math.floor(i/pack.W);[x0,x1,y0,y1]=[Math.min(x0,x),Math.max(
x1,x+1),Math.min(y0,y),Math.max(y1,y+1)]}),[w,h]=[x1-x0,y1-y0]}let out=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)out.push(px[(y+y0)*pack.W+x+x0]);return{w,h,px:out}}var dotsOf=({w,
h,px})=>{let c=document.createElement("canvas");return paint(c,w,h,px),{w,h,px:c.px}};function trim({w,h,px}){let x0=w,x1=0,y0=h,y1=0;if(px.forEach((v,i)=>{if(!(v>>>24))return;let x=i%
w,y=i/w|0;[x0,x1,y0,y1]=[Math.min(x0,x),Math.max(x1,x+1),Math.min(y0,y),Math.max(y1,y+1)]}),x1<=x0)return{w,h,px};let out=new Uint32Array((x1-x0)*(y1-y0));for(let y=y0;y<y1;y++)for(let x=x0;x<
x1;x++)out[(y-y0)*(x1-x0)+x-x0]=px[y*w+x];return{w:x1-x0,h:y1-y0,px:out}}function shapes(pic){let{w,h,px}=trim(dotsOf(pic)),by=[];for(let[a,b,c,d,v]of mesh(px,w,h)){let colour=css(
v);by[by.length-1]?.colour!==colour&&by.push({colour,box:"",line:"",at:null,on:null});let l=by[by.length-1],from=(p,x,y)=>p?`m${x-p[0]}${y<p[1]?"":" "}${y-p[1]}`:null;d-b===1?(l.line+=
`${from(l.on,a,b)||`M${a} ${b}.5`}h${c-a}`,l.on=[c,b]):(l.box+=`${from(l.at,a,b)||`M${a} ${b}`}h${c-a}v${d-b}h${a-c}z`,l.at=[a,b])}return[w,h,by.map(({colour,box:box2,line})=>(box2?
`<path fill='${colour}' d='${box2}'/>`:"")+(line?`<path stroke='${colour}' d='${line}'/>`:"")).join("")]}var MAKE={wear:(pack,wear,colour)=>shapes(cut2(pack,pack.draw(pack.states.idle[0],
0,pack.dress(wear,colour)),20,!0)),thing:(pack,id)=>shapes(pack.thing(id,0)),play:(pack,id,wear)=>shapes(cut2(pack,pack.draw(id,Math.floor(pack.total(id)*.55),pack.dress(wear,pack.
colours[0]?.id)),14)),badge:(pack,id,got)=>shapes(pack.badge(id,got!=="none"&&got))};async function scenery(name){let[,scene2,w,h,seal]=name.split(" "),now2=new Date,p=cut(scene2,+w,
+h,{season:seasonOf(now2),dark:now2.getHours()<7||now2.getHours()>=18});if(seal){let left=(p.w>>1)-sizeOf("seal")[0],top=p.h-34;for(let[x,y,n,ink]of partsOf("seal")){let dot=[1,3,5].
map(i=>parseInt(ink.slice(i,i+2),16));for(let k=0;k<4*n;k++)p.data.set(dot,((top+2*y+(k&1))*p.w+left+2*x+(k>>1))*4)}}return[+w,+h,await png(p,2)]}function picture(packs2,name){let[
kind,id,...rest]=name.split(" "),pack=packs2.find(p=>p.id===id);try{return MAKE[kind](pack,...rest)}catch{return[1,1,""]}}import{createBook}from"./album.js";import cobble,{clock as cobbleClock}from"./pack-cobble.js";import rollo,{clock as rolloClock}from"./pack-rollo.js";import bruno from"./pack-bruno.js";import gus from"./pack-gus.js";
import moby from"./pack-moby.js";import brick from"./pack-brick.js";import nimbo from"./pack-nimbo.js";import nook from"./pack-nook.js";cobbleClock(setTimeout);rolloClock(setTimeout);
var packs=[cobble,rollo,bruno,gus,moby,brick,nimbo,nook];for(let p of packs)p.colours||=[],p.achievements=achievementsFor(p),p.badge=(a,got)=>badge(p.id,a,got);var plain=(_,v)=>{if(typeof v=="function")throw new TypeError("no name");return v};var drawer=new Map,WANDERS={cobble:["marshmallow"],moby:["shower","ponder","rush","proud","sulk","shaken"]},thrift={every:1,together:1,owed:!1};function reuse(pack){let had=null,next=0,
runs=o=>"cycles"in o&&!o.steady,rough=new Map([[pack.moves?.fly?.id,12],[pack.moves?.walk?.id,24],[pack.states?.idle?.[0],24],[pack.hang?.states?.idle?.[0],24]]),waits=(id,o)=>runs(
o)&&had?.id===id&&performance.now()<next&&(thrift.owed=!0),make=(id,f,o)=>{let t0=performance.now(),px=draw(id,f,o),t1=performance.now();return runs(o)&&(next=t1+(t1-t0)*(2*thrift.
together-1)),px},keep=(id,o,px)=>(runs(o)&&(had={id,px}),px),{draw}=pack,rounds=new Map,round=id=>{let r=rounds.get(id);return r||rounds.set(id,r={into:pack.intro(id),out:pack.outro(
id),loop:WANDERS[pack.id]?.includes(id)?0:pack.total(id,2)-pack.total(id,1)}),r};return{...pack,draw(id,f,o={}){if(o.from||!pack.anims[id])return waits(id,o)?had.px:keep(id,o,make(
id,f,o));let{into,out,loop}=round(id),{cycles,...look2}=o,end=pack.total(id,cycles||1)-out,middle=loop>0&&f>=into+loop&&f<end-loop,now2=middle?into+loop+(f-into)%loop:f,few=runs(o)?
thrift.every:!o.steady&&rough.get(id)||1,at2=now2-now2%few,key;try{key=`${pack.id} ${id} ${at2} ${middle?"":cycles} ${JSON.stringify(look2,plain)}`}catch{return keep(id,o,make(id,f,
o))}let px=drawer.get(key);if(px)drawer.delete(key);else{if(waits(id,o))return had.px;px=make(id,f-(now2-at2),o)}return drawer.set(key,px),drawer.size>700&&drawer.delete(drawer.keys().
next().value),keep(id,o,px)}}}var KEY="claude-pixel-mascots",store=null,stop=null,props2={},cell={w:7.15,h:16},stale=!0,menuAt=0,focus="",box=null,postedAt=0,book=null,tell=x=>{napUntil=0,box={...box,...x,kept:x.
kept||box?.kept?{...box?.kept,...x.kept}:void 0}},NOTES="https://github.com/DumiFlex/pixel-mascots/releases",offered="",seen={moment:0,ask:0,state:""},known=[],alike=(q,r)=>Math.abs(
q.left-r.left)<12&&Math.abs(q.right-r.right)<24;function drift(talk){let ways=new Map;for(let q of known)if(q.kind==="chat"){for(let r of talk)if(alike(q,r)){let d=Math.round((r.top-
q.top)/4)*4;ways.set(d,(ways.get(d)||0)+1)}}return[...ways].sort((a,b)=>b[1]-a[1]||Math.abs(a[0])-Math.abs(b[0]))[0]?.[0]||0}var ledge=(kind,r,by=0)=>{let off=q=>Math.abs(q.top+by-
r.top),e=known.filter(q=>!q.used&&q.kind===kind&&(kind==="box"||alike(q,r)&&off(q)<24)).sort((p,q)=>off(p)-off(q))[0];return e||(e={kind,get isConnected(){return this.used},contains:q=>q===
e,checkVisibility:()=>!0,getBoundingClientRect:()=>e,getClientRects:()=>e.used?[e]:[],matches:()=>!1,closest:()=>null},known.push(e)),Object.assign(e,r,{kind,used:!0,width:r.right-
r.left,height:r.bottom-r.top})},lately=[],noted="";function note(beneath,columns,rows){let n=v=>Math.round(v*10)/10,what=[columns,rows,...beneath.slice(0,10).map(b=>[b.kind[0],b.x,
b.y,b.columns,b.rows].map(v=>v.toFixed?n(v):v).join(" "))],now2=JSON.stringify(what);now2!==noted&&(noted=now2,lately.push([Math.round(performance.now()),...what]),lately.length>24&&
lately.shift())}var ROOM=110,box0=null,hangs="",since=0,SURE=350;function aside(beneath,columns,rows,t){let tall=beneath.filter(b=>b.kind==="interface"&&b.y<.5&&b.rows>rows-1&&b.columns<
columns*.6),left=tall.find(b=>b.x<.5),right=tall.find(b=>b.x+b.columns>columns-.5),by=((left?left.x+left.columns:0)-(right?columns-right.x:0))/(left&&right?2:1),now2=Math.abs(by)<.6?
"":`${columns} ${by.toFixed(1)}`;now2!==hangs&&(hangs=now2,since=t),!(!now2||t-since<SURE)&&(since=t,tell({shift:by,at:columns}))}function look(beneath,W,H){for(let e of known)e.used=
!1;let rects=beneath.map(b=>({kind:b.kind,left:b.x*cell.w,top:b.y*cell.h,right:(b.x+b.columns)*cell.w,bottom:(b.y+b.rows)*cell.h}));under.length=0;let lids=rects.filter(r=>r.kind===
"interface"),open=r=>!lids.some(q=>q.bottom>r.top-ROOM&&q.top<r.top&&q.left<r.right&&q.right>r.left),talk=rects.filter(r=>r.kind==="conversation"),by=drift(talk);for(let r of talk)
r.right-r.left<60||r.top<ROOM||r.top>H-36||!open(r)||talk.some(q=>q!==r&&q.bottom<=r.top+2&&q.bottom>r.top-cell.h*1.2&&q.left<r.right&&q.right>r.left)||under.push(ledge("chat",r,by));
box0&&under.push(ledge("box",{left:Math.max(0,W/2+box0[0]*cell.w),right:Math.min(W,W/2+box0[1]*cell.w),top:H,bottom:H+40}));for(let i=known.length-1;i>=0;i--)known[i].used||known.splice(
i,1)}function oneByOne(pets){return coming=pets.slice(1),pets.slice(0,1)}var resting=()=>!!store&&!store.settings.on&&!store.world?.raf&&!coming.length;function start(surface){let kept={
...props2.kept},pets=kept.settings?.pets||[];pets.length>1&&(kept.settings={...kept.settings,pets:oneByOne(pets)}),kept.settings?.places?.includes("floor")&&(kept.settings={...kept.
settings,places:["box",...kept.settings.places.filter(x=>x!=="floor")]});for(let k of["save","settings"])kept?.[k]&&localStorage.setItem(`${KEY}.${k}`,JSON.stringify(kept[k]));setDensity(
2),store=createMascots({packs:packs.map(reuse),key:KEY,t:say,starter:!props2.all,snail:{runsOn:120},still:()=>surface.isMotionReduced,onOpen:()=>{},onPanel:(id,tab)=>(tell({panel:[
id,tab||"care"]}),!0),quakes:()=>null,naps:()=>!1,glides:!1,places:[{id:"box",elements:()=>under.filter(e=>e.kind==="box")},{id:"floor"},{id:"chat",high:!0,elements:()=>under.filter(
e=>e.kind==="chat")}],defaults:{places:["box","chat"],size:"medium",...props2.defaults}}),cupboard.onWrite=(k,v)=>{if(stale=!0,coming.length)return;let what=k.slice(KEY.length+1),now2=JSON.
parse(v);tell({kept:{[what]:now2}})};for(let[n]of props2.moments||[])seen.moment=Math.max(seen.moment,n);for(let[n]of props2.asks||[])seen.ask=Math.max(seen.ask,n);seen.news=props2.
news?.[0]||0,seen.typed=props2.typed||0,stop=store.mount(layer),store.world?.sounds.touch(),store.version=props2.version,store.asks="GitHub",store.subscribe(()=>stale=!0),book=createBook(
{store,t:say,changed:()=>stale=!0,wake:()=>napUntil=0})}var ASKS={feed:(id,food)=>store.pet(id)?.feed(food),trick:id=>store.pet(id)?.trick(),secret:(id,what)=>store.pet(id)?.secret(
what),fetch:id=>store.pet(id)?.fetch(),act:(id,what)=>store.pet(id)?.special(what),ball:id=>store.world.ball(store.pet(id)),scene:(name,id)=>store.world.together.start(name,store.pet(
id)),hello:id=>store.hello(id),home:()=>store.goHome(),set:change=>change.on?store.set({on:!0,pets:oneByOne(store.settings.pets)}):store.set(change),choose:id=>store.choose(id),mute:(id,what,off)=>store.
mute(id,what,off),buy:(id,kind,what)=>store.buy(id,kind,what),put:(id,piece)=>store.putOn(id,piece),colour:(id,colour)=>store.colour(id,colour),restart:id=>store.restart(id==="all"?
void 0:id),reset:()=>store.reset(),dismiss:()=>store.dismiss(),thank:()=>store.thank(),book:(...a)=>book.ask(...a)},AGAIN=3e3,askedAt=0;function others(t){if(coming.length)return;let[
n,{save,settings}={}]=props2.news||[0];if(n>(seen.news||0)){if(seen.news=n,settings&&store.receive("settings",settings.on&&!store.settings.on?{...settings,pets:oneByOne(settings.pets)}:
settings),save){store.receive("save",save),book.refresh();let now2=JSON.parse(JSON.stringify(store.save));plain2(now2)!==plain2(save)&&tell({kept:{save:now2}})}stale=!0}t-askedAt<AGAIN||
(askedAt=t,tell({again:!0}))}var plain2=v=>JSON.stringify(v,(_,x)=>x&&typeof x=="object"&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a<b?-1:1)):x);function hear(){
let{state,moments=[],asks=[]}=props2,s=JSON.stringify(state||null);state&&s!==seen.state&&(JSON.parse(seen.state||"{}").state==="idle"&&(store.world.touched=performance.now()),seen.
state=s,store.world.onState(state)),props2.typed>seen.typed&&store.world.types("box"),seen.typed=props2.typed||0;let fresh=props2.newer?.version||"";fresh!==offered&&(offered=fresh,
store.offer(fresh?{version:fresh,notes:NOTES}:null));for(let[n,kind]of moments)n>seen.moment&&(seen.moment=n,store.world.onMoment(kind));for(let[n,what,...args]of asks)n>seen.ask&&
(seen.ask=n,ASKS[what]?.(...args),stale=!0)}var sent=new Map,drawing=!1;function draws(t){let list=(props2.wants||[]).filter(w=>!(t-sent.get(w)<1e3));if(!list.length||box)return;let pictures={},
t0=performance.now(),size=0;for(let name of list){if(name.startsWith("land ")){if(drawing||size)continue;drawing=!0,sent.set(name,t),scenery(name).then(p2=>tell({pictures:{...box?.
pictures,[name]:p2}})).catch(()=>{}).finally(()=>drawing=!1);continue}let p=picture(packs,name);if(size+=p[2].length,pictures[name]=p,sent.set(name,t),size>4e4||performance.now()-t0>
12)break}size&&tell({pictures})}var stepOnce=Animator.prototype.step;Animator.prototype.step=function(...a){return this.id?stepOnce.apply(this,a):0};Object.defineProperty(Pet.prototype,
"peak",{get(){let{W,feet}=this.pack,px=this.player.pic,usual=Math.round(feet.y-this.high/this.cell);if(!px)return 0;for(let y=Math.max(0,usual-18);y<usual;y++){let n=0;for(let x=Math.
round(W*.1);x<W*.9;x++)px[y*W+x]&&n++;if(n>1)return(usual-y)*this.cell}return 0}});var meter={n:0,drawn:0,step:0,draw:0,worst:0,size:0,t0:0},surfaces=new Map,sheets=[],wide=0,lastWide=0,
hold=0,turns=[],shownLooks="",took=0,began=0,quicker=-1/0,patience=3e3,coming=[],eased=0,pace=1,frames=0,late=16,tickAt=0,restUntil=0,napUntil=0;function ease(t){if(t-eased<1500)return;
let share=at2=>took/(16.7*at2),now2=[pace,thrift.every].join();share(pace)>.4||late>24?(thrift.every<2?thrift.every++:pace<3?pace++:thrift.every<3&&thrift.every++,now2!==[pace,thrift.
every].join()&&t-quicker<5e3&&(patience=Math.min(6e4,patience*2))):late<19&&t-eased>patience&&(pace>1&&share(pace-1)<.35?pace--:thrift.every>1&&share(pace)<.25&&thrift.every--,now2!==
[pace,thrift.every].join()&&(quicker=t)),now2!==[pace,thrift.every].join()&&(eased=t,late=16)}var lay="",lies=({beneath=[],columns,rows})=>[columns,rows,...beneath.flatMap(b=>[b.x,
b.y,b.columns,b.rows])].join();function beat(surface){let t0=performance.now(),{columns,rows}=surface;if(tickAt&&t0-tickAt<200&&(late+=(t0-tickAt-late)*.05),tickAt=t0,++frames%pace||
!columns||!rows||!props2.surface||t0<restUntil||t0<napUntil&&lies(surface)===lay)return;if(Object.assign(layer.style,{width:columns*cell.w+"px",height:rows*cell.h+"px"}),aside(surface.
beneath||[],columns,rows,t0),note(surface.beneath||[],columns,rows),look(surface.beneath||[],columns*cell.w,rows*cell.h),!store){start(surface);return}thrift.together=Math.max(1,store.
world?.pets.length||1),document.focused=surface.isWindowFocused;for(let p of store.world?.pets||[])p.held&&(p.y=Math.max(p.y,Math.min(p.high*1.15+8*p.cell,rows*cell.h)),p.x=Math.max(
p.half*1.4+15,Math.min(columns*cell.w-(p.half*1.4+15),p.x)));if(hear(),book.hear(props2.mail||{},t0),others(t0),thrift.owed=!1,run(),coming.length){let[next]=coming.splice(0,1);store.
set({pets:[...store.settings.pets,next]})}props2.focus!==focus&&(focus=props2.focus,stale=!0,menuAt=0),stale&&t0-menuAt>500&&(stale=!1,menuAt=t0,tell({menu:{...menuOf(store,focus),
book:book.menu}}));let t1=performance.now(),list=scene(t1),now2=`${looks(list,8)} ${columns} ${rows}`;if(columns!==lastWide&&(lastWide=columns,hold=shownLooks?thrift.every+1:0),hold)
hold--;else if(now2!==shownLooks){shownLooks=now2;let pieces=desktop(surface.elements,cell,list),was=sheets;sheets=deal(pieces,surfaces.size),wide=columns,sheets.forEach((l,i)=>{(l.
length||was[i]?.length)&&(turns[i]=(turns[i]||0)+1)}),meter.drawn++,meter.size=Math.max(meter.size,pieces.reduce((n,p)=>n+p.size,0))}let t2=performance.now();restUntil=t2+(t2-t0)/2,
lay=lies(surface);let w=store.world;if(napUntil=w&&!thrift.owed&&!hold&&!coming.length&&!stale&&!box?Math.min(w.last+nap(w,w.last),due()):0,took+=(t2-t0-took)*.03,coming.length||!began?
(coming.length||(began=t2),eased=t2,took=0,late=16):ease(t2),meter.n++,meter.step+=t1-t0,meter.draw+=t2-t1,meter.worst=Math.max(meter.worst,t2-t0),t0-meter.t0>5e3&&(meter.t0&&tell(
{facts:{ticks:meter.n/(t0-meter.t0)*1e3,drawn:meter.drawn/(t0-meter.t0)*1e3,step:meter.step/meter.n,draw:meter.draw/meter.n,worst:meter.worst,every:thrift.every,pace,late,took,size:meter.
size,sound:store.settings.sound&&store.settings.volume,speakers:store.world?.sounds.out?.state||"none",sheets:sheets.map(l=>l.length),columns,rows,who:(store.world?.pets||[]).map(p=>[
p.pack.id,Math.round(p.x),Math.round(p.y),p.on,p.status,p.busy,p.player.id]),typed:Math.round(t0-store.world?.company.last),lately}}),Object.assign(meter,{n:0,drawn:0,step:0,draw:0,
worst:0,size:0,t0})),draws(t0),t0-postedAt<30)return;let mail=!box&&book.next(t0);(box||mail)&&(postedAt=t0,surface.post(JSON.parse(JSON.stringify(box||{mail}))),box=null)}var show=(surface,sheet)=>{
(turns[sheet]||0)!==(surface.state||0)&&surface.setState(turns[sheet])},pulse=(surface,fn)=>{let slow=!1,halt=null,arm=()=>{halt?.(),halt=surface.every(slow?250:16,()=>{fn(),resting()!==
slow&&(slow=!slow,arm())})};arm()},rulers=new WeakMap;function ruler({width},surface){if(!rulers.has(surface)){let n=0,done=surface.every(100,()=>{let{columns}=surface;!columns&&++n<
10||(surface.post({wide:columns?width/(columns+.5):null}),done())});rulers.set(surface,done)}return surface.elements.Box({width:"100%",height:"100%"})}function edge(surface){let l=(surface.
beneath||[]).filter(b=>b.kind==="interface"&&b.columns>surface.columns*.3);return l.length&&(box0=[Math.min(...l.map(b=>b.x)),Math.max(...l.map(b=>b.x+b.columns))].map(x=>x-surface.
columns/2)),surface.elements.Box({width:"100%",height:"100%"})}function Stage(next,surface){if(next?.edge)return edge(surface);if(next?.ruler)return ruler(next.ruler,surface);if(next?.
actor)return actor(next.actor,surface,packs);let{sheet=0}=next||{},{columns,rows}=surface,{Box}=surface.elements;return sheet||(next!==props2&&(napUntil=0),props2=next||{},cell=props2.
cell||cell,Object.assign(letters,cell,{most:Math.max(10,Math.min(34,Math.floor(columns*.5)))})),surfaces.get(sheet)!==surface&&(surfaces.set(sheet,surface),pulse(surface,()=>{sheet||
beat(surface),show(surface,sheet)}),surface.onPointer(e=>{if(!store)return;napUntil=0;let x=(e.fine?.x??e.x+.5)*cell.w,y=(e.fine?.y??e.y+.5)*cell.h,type={down:"down",up:"up",move:"\
move"}[e.type];type?point(type,x,y,e.button==="right"?2:e.button==="middle"?1:0):e.type==="leave"&&emit("pointerout",{relatedTarget:null,pointerType:"mouse"})})),Box({width:"100%",
height:"100%",justifyContent:"center",children:[Box({width:wide||columns||"100%",height:rows||"100%",flexShrink:0,children:sheets[sheet]||[]})]})}export{Stage as default,stop};
