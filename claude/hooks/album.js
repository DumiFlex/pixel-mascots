/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
import{BOX,HOARD,INSTRUMENTS,LIGHTS,LINKS,OPEN,RARITY,SEASONS,Scene,byRarity,cleanFlat,crisp,ease,el,fits,flash,hill,holds,isKept,language,latest,lend,lerp,levelOf,maps,middle,onCanvas,
pack,paint,putOn,release,say,sceneOf,shine,signed,sketch,still,textOf,treasure_art_exports,unpack,until,waterOn}from"./shared.js";import{DOMMatrix,INK,Image,ImageData,
Picture,Pieces,SCENES,__export,addEventListener,backgrounds_exports,begin,breaks,cancelAnimationFrame,chunk,clearInterval,clearTimeout,cut,devicePixelRatio,document,fonts,getComputedStyle,
joined,matchMedia,mix,removeEventListener,requestAnimationFrame,setInterval,setTimeout,tones}from"./scenes.js";var ID=/^[0-9a-f]{12}$/,DAY=/^\d{4}-\d\d-\d\d$/,PNG=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,KINDS=["everyday","season","together","egg"],AS=["card","photo","postcard","airmail"],
PLACE=/^(room:)?[a-z]{2,20}$/,CHANGES=["as","back","fresh","diary","waits","pic","name","clothes","box","wears","was","auto"],WEAR=/^[\w:+-]{1,200}$/,ICONS=["egg","heart","time","s\
tar"],text=(x,most=80)=>typeof x=="string"?x.slice(0,most):"",whole=(x,from2,to)=>Number.isFinite(x)?Math.min(to,Math.max(from2,Math.round(x))):from2,list=(l,most,one3)=>Array.isArray(
l)?l.slice(0,most).map(one3):[],share=x=>Number.isFinite(x)?Math.min(1,Math.max(0,x)):0,boxed=l=>Array.isArray(l)&&l.length===4&&l.map(x=>whole(x,0,300)),cleanClothes=raw=>Object.fromEntries(
Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k,v])=>k.length<=60&&k!=="__proto__"&&typeof v=="string"&&WEAR.test(v)).slice(0,20));function cleanMoment(raw){if(!raw||typeof raw!=
"object"||!ID.test(raw.id)||!KINDS.includes(raw.kind)||!Number.isFinite(raw.at)||!Number.isFinite(new Date(raw.at).getTime())||!Array.isArray(raw.box)||raw.box.length!==4)return null;
let who2=list(raw.who,20,x=>text(x,60)).filter(Boolean);if(!who2.length)return null;let clothes=cleanClothes(raw.clothes),was=boxed(raw.was?.box);return{id:raw.id,at:raw.at,kind:raw.
kind,of:text(raw.of),by:text(raw.by,60)||who2[0],who:who2,name:text(raw.name)||"…",names:list(raw.names,20,x=>text(x,40)),wears:text(raw.wears,120),said:text(raw.said,160),nr:Array.
isArray(raw.nr)?[whole(raw.nr[0],0,999),whole(raw.nr[1],0,999)]:null,box:boxed(raw.box),ground:whole(raw.ground,0,400),...typeof raw.stage?.scene=="string"&&/^[a-z]{1,30}$/.test(raw.
stage.scene)&&{stage:{scene:raw.stage.scene,x:whole(raw.stage.x,0,400),flip:raw.stage.flip===!0}},as:AS.includes(raw.as)?raw.as:"card",...typeof raw.back=="string"&&PLACE.test(raw.
back)&&{back:raw.back},fresh:raw.fresh===!0,...raw.diary===!0&&{diary:!0},...raw.first===!0&&{first:!0},...raw.waits===!0&&{waits:!0},...raw.auto===!0&&{auto:!0},...raw.story>0&&{story:whole(
raw.story,1,20)},...raw.taker&&{taker:text(raw.taker,60)},...Object.keys(clothes).length&&was&&{clothes,was:{box:was,wears:text(raw.was.wears,120)}},...Number.isFinite(raw.pic)&&{pic:whole(
raw.pic,0,239)}}}function cleanFilm(raw){let cuts=list(raw?.cuts,240,x=>x);if(!cuts.length||!cuts.every(x=>typeof x=="string"&&x.length<4e5&&PNG.test(x)))return null;let poses=cleanPoses(
raw.poses,cuts.length);return{cuts,ms:cuts.map((_,i)=>whole(raw.ms?.[i],20,2e3)),still:whole(raw.still,0,cuts.length-1),...Array.isArray(raw.on)&&{on:cuts.map((_,i)=>share(raw.on[i]??
1))},...Array.isArray(raw.dark)&&{dark:cuts.map((_,i)=>share(raw.dark[i]))},...poses&&{poses},...isSound(raw.sound)&&{sound:raw.sound}}}function isSound(s){let text4=(x,most)=>typeof x==
"string"&&x.length<=most&&/^[A-Za-z0-9+/]*={0,2}$/.test(x);return!!s&&["aac","opus"].includes(s.kind)&&[s.from,s.rate,s.channels,s.step].every(Number.isInteger)&&s.from>=0&&s.channels>
0&&s.channels<3&&text4(s.about,400)&&text4(s.data,6e6)&&Array.isArray(s.sizes)&&s.sizes.length>0&&s.sizes.length<2e4&&s.sizes.every(n=>Number.isInteger(n)&&n>0)&&s.sizes.reduce((a,b)=>a+
b,0)<=s.data.length*3/4&&Object.keys(s).length===8}var PARTS=400,THINGS=3e3,HEAVY=12e6,at=(l,n)=>Array.isArray(l)&&l.length===n&&l.every(Number.isFinite),size=x=>Number.isFinite(x)?
Math.min(4e3,Math.max(0,x)):1,short=(x,deep3=0)=>Number.isFinite(x)||typeof x=="boolean"||typeof x=="string"&&x.length<=80||deep3<4&&!!x&&typeof x=="object"&&Object.keys(x).length<=
40&&Object.values(x).every(v=>short(v,deep3+1)),cleanLook=l=>{if(!l||typeof l!="object"||!short(l))return null;let all=(x,most=40)=>Array.isArray(x)&&x.length>0&&x.length<=most&&x.
every(Array.isArray);return l.shade&&(!all(l.shade.stops)||!["linear","radial","conic"].includes(l.shade.kind))||l.shade?.head!==void 0&&typeof l.shade.head!="string"||l.cut&&!all(
l.cut)||l.edge&&!Array.isArray(l.edge)||l.shadows&&!(Array.isArray(l.shadows)&&l.shadows.every(s=>Array.isArray(s?.at)))?null:Object.fromEntries(["colour","shade","cut","round","ed\
ge","shadows","light"].filter(k=>k in l).map(k=>[k,l[k]]))};function part(p,things){if(!p||typeof p!="object"||!at(p.m,6))return null;let where={m:p.m,...at(p.clip,4)&&{clip:p.clip},
...at(p.within,4)&&{within:p.within},...Number.isFinite(p.fade)&&{fade:Math.min(1,Math.max(0,p.fade))}};if(typeof p.pet=="string"){let[id3,f,o]=Array.isArray(p.shown)?p.shown:[];return typeof id3!=
"string"||!Number.isFinite(f)||!o||typeof o!="object"||Array.isArray(o)?null:{pet:text(p.pet,60),shown:[id3,f,o],wears:list(p.wears,2,x=>typeof x=="string"?text(x,200):null),...where}}
if(Number.isInteger(p.thing))return p.thing>=0&&p.thing<things?{thing:p.thing,...where}:null;if(p.look){let look3=cleanLook(p.look);return look3&&{look:look3,wide:size(p.wide),tall:size(
p.tall),...where}}if(typeof p.colour!="string")return null;let colour3=text(p.colour,60);return typeof p.text=="string"?{text:text(p.text),colour:colour3,size:Number.isFinite(p.size)?
Math.min(200,Math.max(1,p.size)):9,...at(p.mid,2)&&{mid:p.mid},...where}:{colour:colour3,wide:whole(p.wide,1,600),tall:whole(p.tall,1,600),...where}}function cleanPoses(raw,n){if(!raw||
!Array.isArray(raw.things)||!Array.isArray(raw.frames)||raw.frames.length!==n)return null;let{things}=raw;if(things.length>THINGS||!things.every(x=>typeof x=="string"&&x.length<4e5&&
PNG.test(x)))return null;let frames=raw.frames.map(l=>Array.isArray(l)&&l.length<=PARTS?l.map(p=>part(p,things.length)):[null]);if(frames.some(l=>l.includes(null)))return null;let poses={
things,frames};return JSON.stringify(poses).length<HEAVY?poses:null}var cleanDays=raw=>Object.fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k])=>DAY.test(k)).
slice(-4e3).map(([k,v])=>[k,{note:text(v?.note,400),minutes:whole(v?.minutes,0,1440),lines:list(v?.lines,12,l=>[ICONS.includes(l?.[0])?l[0]:"star",text(l?.[1],90)]).filter(l=>l[1]),
...v?.together>0&&{together:whole(v.together,0,1440)},...v?.eggs>0&&{eggs:whole(v.eggs,0,9999)},...v?.scenes>0&&{scenes:whole(v.scenes,0,9999)},...Array.isArray(v?.wear)&&v.wear.length&&
{wear:list(v.wear,40,l=>[text(l?.[0],60),text(l?.[1],60)]).filter(l=>l[0]&&l[1])},...ID.test(v?.lead)&&{lead:v.lead},...v?.read===!0&&{read:!0}}]).filter(([,v])=>v.minutes||Object.
values(v).some(x=>x?.length||x===!0||x>0))),cleanList=raw=>unique(list(raw,1/0,cleanMoment).filter(Boolean)),unique=l=>[...new Map(l.map(m=>[m.id,m])).values()].slice(-1e3),changed=(m,x)=>cleanMoment(
{...m,...Object.fromEntries(CHANGES.filter(k=>x[k]!==void 0&&(x[k]!==""||k==="wears")).map(k=>[k,x[k]]))}),withDay=(days,day2,value2)=>cleanDays({...days,[day2]:{...days[day2],...value2}}),
over=(m,now2)=>m.waits&&!m.first&&now2-m.at>6048e5;var TRIES=6;function createAlbumKeep(files,{now:now2=Date.now,film=cleanFilm,locks=globalThis.navigator?.locks}={}){let at3=name=>`book/${name}.json`,read=async(name,broken)=>{let r=await files.
get(at3(name));return r?r.json().catch(()=>broken):null},write2=(name,value2)=>files.put(at3(name),JSON.stringify(value2)),list5=async()=>{let l=await read("moments",!1);if(l!==!1)
return cleanList(l);let all=[];for(let n of await files.names())ID.test(n)&&all.push(await read(n));return cleanList(all).sort((a,b)=>a.at-b.at)},last=Promise.resolve(),turn2=fn=>{
let again=async(n=1)=>{try{return await fn()}catch(e){if(!e?.stale||n===TRIES)throw e;return again(n+1)}},mine=last.then(()=>locks?locks.request("pixel-mascots-book",()=>again()):again());
return last=mine.catch(e=>console.error("Pixel Mascots:",e)),mine},does={async add(raw){let m=cleanMoment(raw),f=film(raw),l=await list5();return!m||!f||l.length>=1e3||l.some(x=>x.
id===m.id)?!1:(await write2(m.id,{...m,...f}),await write2("moments",[...l,m]),!0)},async change(id3,x){let l=await list5();l.some(m=>m.id===id3)&&await write2("moments",l.map(m=>m.
id===id3?changed(m,x):m))},async remove(id3){let l=await list5();l.some(m=>m.id===id3)&&(await write2("moments",l.filter(m=>m.id!==id3)),await files.del(at3(id3)))},async day(day2,value2){
DAY.test(day2)&&await write2("days",withDay(cleanDays(await read("days")),day2,value2))}},tidy2=!1;return{book:()=>turn2(async()=>{let moments=await list5(),old=tidy2?[]:moments.filter(
m=>over(m,now2()));if(tidy2=!0,old.length){await write2("moments",moments=moments.filter(m=>!old.includes(m)));for(let m of old)await files.del(at3(m.id))}return{moments,days:cleanDays(
await read("days"))}}),async film(id3){let f=ID.test(id3)&&film(await read(id3));if(!f)throw new Error("not here");return f},store:m=>turn2(()=>does.add(m)).then(ok=>ok,()=>!1),say:(_,what2,...x)=>void turn2(
()=>does[what2](...x)).catch(()=>{})}}var BASE=65521,NEAR=32768;async function sheet({width:w,height:h,px},rest2=async()=>{}){let out=new Pieces(65536),line2=1+w*4,last=new Map,a=1,b=0,again=(long2,far)=>{for(;long2>0;){
let n=Math.min(258,long2);long2-n&&long2-n<3&&(n-=3),out.again(n,far),long2-=n,out.full&&out.part()}},rowA=0,rowB=0,near=line2<=NEAR;for(let y=0;y<h;y++){let from2=y*w,to=from2+w,same2=near&&
y>0;for(let i=from2;same2&&i<to;i++)same2=px[i]===px[i-w];if(same2)again(line2,line2);else{out.byte(0),rowA=rowB=0;for(let i=from2;i<to;){let v=px[i],run2=1;for(;i+run2<to&&px[i+run2]===
v;)run2++;let[p,q,r,s]=[v&255,v>>>8&255,v>>>16&255,v>>>24],all=p+q+r+s;rowB+=4*run2*rowA+2*run2*(run2-1)*all+run2*(4*p+3*q+2*r+s),rowA+=run2*all,i+=run2}rowA%=BASE,rowB%=BASE;for(let i=from2;i<
to;){let v=px[i],at3=y*line2+1+(i-from2)*4,n=0;if(y&&near)for(;i+n<to&&px[i+n]===px[i+n-w];)n++;if(n)again(n*4,line2),last.set(px[i+n-1],at3+(n-1)*4);else{let was=last.get(v);if(was!==
void 0&&at3-was<=NEAR)out.again(4,at3-was);else for(let by of[0,8,16,24])out.byte(v>>>by&255);for(n=1;i+n<to&&px[i+n]===v;)n++;n>1&&again((n-1)*4,4),last.set(v,at3+(n-1)*4)}i+=n,out.
full&&out.part()}}b=(b+line2*a+rowB)%BASE,a=(a+rowA)%BASE,y&15||await rest2()}let data=out.end((b<<16|a)>>>0);return await rest2(),joined([begin(w,h,6),chunk("IDAT",data),chunk("IE\
ND",new Uint8Array)])}var KEY={k:"#2a1a22",a:"#4a4560",b:"#6b6588",c:"#8d87ab",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:"#a06a3a",p:"#c08a4e"},BODY=["..krrk..kkk....",".kkkkkkkkwwk...","kccccccckkkkk..","k\
bbbbbbbkaaakk.","kbbkkbbbkaaklk.","kbbkkbbbkaakwk.","kbbbbbbbkaaklk.","kaaaaaaakaaakk.","kkkkkkkkkkkkk.."],LEGS=[".....kok.......",".....kok.......","....kopok......","....kokok...\
...","...kok.kok.....","...kok.kok.....","..kok...kok....","..kok...kok....",".kok.....kok...",".kok.....kok...","kok.......kok..","kkk.......kkk.."],BRICK=["kkkkkkkkkkkkkkk","keee\
eeekeeeeeek","kdddddekdddddek","kfffffdkfffffdk","kkkkkkkkkkkkkkk"],CLAY={k:"#3a1c1c",e:"#e08a6a",d:"#c76a4c",f:"#a65238"},CAMERA=sketch(KEY,...BODY,...LEGS),BOX2=sketch(KEY,...BODY),
ROW=sketch(CLAY,...BRICK),STONE=sketch(CLAY,".kkk.","keeek","kdddk","kkkkk"),SPARK=sketch({w:"#ffffff",y:"#ffe168"},"..y..","..w..","ywwwy","..w..","..y.."),PHONE=sketch({k:"#17131\
c",g:"#4a4560",s:"#9fdcff",w:"#ffffff"},".kkkk.","kggwgk","kggggk","kggggk","kggggk","kggggk",".kkkk."),turned=(pic,d)=>d>0?pic:{...pic,px:pic.px.map((_,i)=>pic.px[Math.floor(i/pic.
w)*pic.w+pic.w-1-i%pic.w])},PLAYED={gus:["honk",9],moby:["squirt",22],nimbo:["photo",39]},GAPS={gus:44,moby:48,cobble:46,bruno:46,nook:36,nimbo:0,rollo:50,brick:34,dunk:44,mop:44,lump:46,
noodle:44},SIDES={cobble:-1},OWN=34,HELD=[34,15],played=async(s,id3,f,press)=>{let p=s.pet,done=s.play(id3);await s._(until(p,()=>p.player.id===id3&&p.player.f>=f,6e3)),press(),await done},
WAYS={async bruno(s,at3,press){let u=s.u,bird=release(s,s.pet);await bird.to([at3.x,at3.y-9*u],600,16),await s.wait(120),await bird.to([at3.x,at3.y+u],90,0),press(),await s.wait(450),
await bird.back()},async cobble(s,at3,press){let p=s.pet,u=s.u,done=s.play("cast");await s._(until(p,()=>p.player.id==="cast"&&p.player.f>=25,6e3));let x=p.x+p.dir*58*p.cell,y=p.y-
46*p.cell,star=s.prop(SPARK,x,y,"pxm-front");await s.carry(260,t=>star.at(lerp(x,at3.x,t),lerp(y,at3.y+2*u,t*t))),star.away(0),press(),await done},async nook(s,at3,press){let p=s.pet;
s.play("switch"),await s._(until(p,()=>p.player.id==="switch"&&p.player.f>=10,6e3)),press(),await s._(until(p,()=>p.player.id!=="switch"||p.player.f>=23,3e3))},async dunk(s,at3,press){
await s.play("bow"),await pressed(s,at3,press)},async mop(s,at3,press){await s.play("greet"),await pressed(s,at3,press)},async noodle(s,at3,press){let p=s.pet;p.act("take",{rate:1.2,
item:lend(p.pack,"nothing")}),await s.wait(420);let out=0,from2=()=>[p.x+p.dir*15*p.cell,p.y-15*p.cell];for(let[colour3,wide2]of[["#17131f",3],["#ff9cf9",1]])s.line(colour3,wide2*s.
u,()=>{if(out<=0)return null;let[x,y]=from2();return[x,y,lerp(x,at3.x,out),lerp(y,at3.y,out)]},p);await s.carry(380,t=>out=t),press(),await s.wait(260),await s.carry(320,t=>out=1-t),
out=-1},async brick(s,at3,press){let p=s.pet,u=s.u,[x,y]=[at3.x-p.dir*14*u,p.y-6*u],stone=s.prop(STONE,x,y,"pxm-front");p.act("give",{rate:1.6,item:lend(p.pack,"nothing")}),await s.
carry(420,t=>stone.at(lerp(x,at3.x,t),lerp(y,at3.y+u,t)-22*u*Math.sin(Math.PI*t))),press(),await s.wait(500),await s.carry(260,t=>stone.at(at3.x-p.dir*8*u*t,lerp(at3.y+u,s.ground.y+
u,t*t))),stone.down(200)},async rollo(s,at3,press){let p=s.pet,T=p.pack.tongue;p.loop(T.open),await s.wait(420);let out=0;s.line(T.colour,3*s.u,()=>{if(out<0)return null;let x=p.x+
p.dir*T.at[0]*p.cell,y=p.y-T.at[1]*p.cell;return[x,y,lerp(x,at3.x,out),lerp(y,at3.y,out)]},p),await s.carry(150,t=>out=t),press(),await s.wait(90),await s.carry(260,t=>out=1-t),out=
-1}},pressed=async(s,at3,press)=>{let p=s.pet;setTimeout(()=>s.open&&press(),420),await s._(p.act("take",{rate:1.3,item:p.pack.hands&&lend(p.pack,"nothing")}))};function room(scene,pets){
let[a,b]=middle(scene,pets),{left,bottom}=scene.world.layer.getBoundingClientRect(),u=scene.u,floor=scene.ground.y+bottom-scene.h;for(let e of scene.parts){let r=e.getBoundingClientRect();
r.width<6*u||r.width>160*u||r.bottom<floor-12*u||r.right<left+a-90*u||r.left>left+b+90*u||(a=Math.min(a,r.left-left),b=Math.max(b,r.right-left))}return[a,b]}function spotFor(p,scene){
let ends=room(scene,p.world.pets);return Number.isFinite(ends[0])?beside(p,ends):null}function beside(p,ends){let u=p.world.unit,[x0,x1]=p.range(),gap=(GAPS[p.pack.id]??30)*u,own=p.
pack.id==="nimbo";return[-1,1].map(side=>{let edge=side<0?ends[0]:ends[1],at3=edge+side*(own?OWN:17)*u;return{x:at3+side*gap,d:-side,at:at3}}).filter(q=>q.x>=x0&&q.x<=x1&&(!SIDES[p.
pack.id]||SIDES[p.pack.id]===q.d)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]||null}async function snap(s,spot3,taken,{scene,ready:ready2=()=>!0}={}){for(let i=0;spot3&&s.
open;i++){if(await take(s,spot3,taken,ready2,i<2&&scene))return;spot3=spotFor(s.pet,scene)}}async function take(s,{x,d,at:at3},taken,ready2,scene){let p=s.pet,{id:id3}=p.pack,u=s.u,
bricks=id3==="brick",own=id3==="nimbo";await s.walk(x,"run"),p.dir=d,p.loop(p.pick("quiet"));let parts2=[],prop=(pic,low2)=>{let e=s.prop(turned(pic,d),at3,s.ground.y+u-low2*u,"pxm\
-stands pxm-snap");return parts2.push(e),e},high=CAMERA.h;if(bricks){high=ROW.h*2+BOX2.h;for(let[i,pic]of[ROW,ROW,BOX2].entries()){let y=s.ground.y+u-i*(ROW.h-1)*u,e=prop(pic,i*(ROW.
h-1)),from2=12*u;p.act("give",{rate:1.6,item:p.pack.hands&&lend(p.pack,"nothing")}),await s.carry(260,t=>{e.at(at3-d*from2*(1-t),lerp(s.ground.y-6*u,y,t)-9*u*Math.sin(Math.PI*t))}),
e.at(at3,y),s.sound("tick",{loud:.4}),await s.wait(140)}}else own||await prop(CAMERA,0).up(380);let top={x:at3-d*4*u,y:s.ground.y+u-(high-1)*u},done=!1,press=()=>{done||!s.open||(done=
!0,s.sound("camera"),own?flash(s,p.x+d*HELD[0]*p.cell,p.y-HELD[1]*p.cell):flash(s,at3+d*8*u,top.y+4*u),taken())},gone=async()=>{await s.wait(300),await s.all(parts2.reverse().map((e,i)=>s.
wait(i*90).then(()=>e.down(300))))},past=()=>{let l=scene?.open?scene.key?.who||[scene.pet,...s.world.pets.filter(q=>q.part===scene)]:[];return l.length>0&&(l.reduce((n,q)=>n+q.x,0)/
l.length-at3)*d<0};if(await s._(until(p,ready2,12e4)),past()&&(await s._(until(p,()=>!past(),1500)),past()))return gone();let way=WAYS[id3]||(PLAYED[id3]?(z,_,go)=>played(z,...PLAYED[id3],
go):pressed);return await s.wait(200),await way(s,top,press),press(),p.loop(p.pick("quiet")),await gone(),!0}async function selfie(s,l,taken,there=!1){let p=s.pet,own=p.pack.anims.
selfie;if(there||await s.gather(l,0),s.each(l,z=>{z.dir=Math.sign(p.x-z.x)||1,z.loop(z.pick("party"))}),await s.wait(500),!own)return holding(s,taken);let done=s.play("selfie");await s.
_(until(p,()=>p.player.id==="selfie"&&p.player.f>=p.pack.intro("selfie")+43,9e3)),taken(),await done}async function holding(s,taken){let p=s.pet;await s._(p.act("take",{rate:1.6,item:p.
pack.hands&&lend(p.pack,"phone for a selfie",PHONE)})),await s.wait(500);let[x,y]=holds(p);s.sound("camera"),flash(s,x,y-3*p.cell),taken(),await s.wait(700)}var WORDS=["hello","happy","sad","scared","yawn","hm","laugh","angry","effort","call"],POP=[[0,1],[.6,.7],[1,0]],OPEN2=[[0,.3],[.2,1],[.7,.7],[1,0]],voice=(name,about,tone,say2,words2,{
loud=.65,echo,ring=0}={})=>({name,about,tone,sing:(k,n,d)=>say2(k,0,Math.max(d,ring),k.note(n),k.note(n),{env:k.sung(d),sung:!0}),make:Object.fromEntries(WORDS.map(w=>[w,k=>k.mix(words2[w].
map(([at3,d,h,more={}])=>{let l=[h].flat(),f=l.length<2?k.note(tone+l[0]):l.map((n,i)=>[i/(l.length-1),k.note(tone+n)]);return say2(k,at3,d,f,k.note(tone+l[l.length>>1]),more)}),{loud,
...echo&&{echo}})]))}),noise=(k,at3,d,f,g,env=k.DOWN)=>k.chip(at3,d,f,{w:"noise",env,g}),VOICES={robot:voice("Robot","Clean beeps in small steps, every word a little code",72,(k,at3,d,f,mid,{
env=POP,g=1,sung})=>[k.chip(at3,d,f,{duty:.25,env,g}),sung?[]:k.chip(at3,.012,5200,{w:"metal",g:.3*g})],{hello:[[0,.08,0],[.1,.08,7],[.2,.17,12]],happy:[[0,.06,7],[.07,.06,12],[.14,
.06,7],[.21,.06,12],[.28,.15,19]],sad:[[0,.16,3],[.19,.16,-2],[.38,.36,-7]],scared:[[0,.05,17],[.06,.05,12],[.12,.05,17],[.18,.05,12],[.24,.05,18],[.3,.12,21]],yawn:[[0,.75,[-7,2,7,
0,-12],{env:OPEN2}],[.82,.07,-12]],hm:[[0,.09,-5],[.13,.17,0]],laugh:[[0,.06,12],[.09,.06,9],[.18,.06,12],[.27,.06,9],[.36,.06,7],[.45,.11,4]],angry:[[0,.1,-10],[.13,.1,-10],[.26,.26,
[-9,-15]]],effort:[[0,.32,[-12,-5,2],{env:OPEN2}],[.36,.09,12]],call:[[0,.13,12],[.18,.13,7],[.42,.13,12],[.6,.22,7]]},{loud:.55}),ghost:voice("Ghost","A hollow wobble that floats \
up and down, with an echo",64,(k,at3,d,f,mid,{env=OPEN2,vib=[6,.45],g=1})=>[k.chip(at3,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.12*Math.sin(18.85*t)),vib,env,g}),noise(k,at3,d,Array.isArray(
f)?f.map(([t,x])=>[t,x*5]):f*5,.05*g,env)],{hello:[[0,.6,[0,7,4]]],happy:[[0,.24,[5,12]],[.22,.42,[9,17,14]]],sad:[[0,.95,[5,6,0,-4]]],scared:[[0,.55,[7,19,17],{vib:[13,1.1]}]],yawn:[
[0,1.05,[-3,4,7,-5,-10]]],hm:[[0,.32,[-4,-5,-1],{vib:[5,.2]}]],laugh:[[0,.17,[9,5]],[.19,.17,[11,6]],[.38,.17,[9,4]],[.57,.3,[7,0]]],angry:[[0,.7,[-5,2,-9],{vib:[9,.9]}]],effort:[[
0,.42,[-7,-5,3],{vib:[8,.3]}],[.42,.2,[5,0]]],call:[[0,.32,[0,9]],[.34,.75,[9,14,12,2]]]},{echo:[.19,.38],loud:.62}),kitten:voice("Kitten","Small mews that open and close, and a ch\
irp when it is glad",73,(k,at3,d,f,mid,{env=OPEN2,g=1,shut,sung})=>[k.chip(at3,d,f,{w:k.TRI,env,vib:sung?[5.5,.2]:[0,0],g:.9*g}),shut?[]:k.chip(at3+d*.15,d*.8,Array.isArray(f)?f.map(
([t,x])=>[Math.max(0,(t-.15)/.8),x]):f,{w:k.throat(mid,[[1150,420,1],[2600,700,.55]],.4),vib:sung?[5.5,.2]:[0,0],env:[[0,0],[.3,1],[.65,.7],[1,0]],g:.75*g})],{hello:[[0,.3,[0,6,1]]],
happy:[[0,.09,[3,9],{shut:1}],[.1,.09,[5,11],{shut:1}],[.21,.26,[7,13,9]]],sad:[[0,.62,[4,6,2,-5]]],scared:[[0,.1,[10,17]],[.1,.3,[17,19,12]]],yawn:[[0,.62,[-2,6,8,-4]],[.64,.12,[-3,
-7],{shut:1,g:.6}]],hm:[[0,.22,[-5,-3,2],{shut:1}]],laugh:[[0,.08,[9,6]],[.11,.08,[11,8]],[.22,.08,[9,6]],[.33,.08,[11,8]],[.44,.13,[8,3]]],angry:[[0,.16,[2,8]],[.17,.4,[8,5,-4]]],
effort:[[0,.2,[-4,-1],{shut:1}],[.2,.18,[2,7,3]]],call:[[0,.26,[0,5,3]],[.32,.5,[2,9,7,3]]]}),puppy:voice("Puppy","Short yaps and little whines, always a bit too eager",62,(k,at3,d,f,mid,{
env=POP,g=1,sung,whine})=>[k.chip(at3,d,f,{w:k.throat(mid,[[720,260,1],[1500,380,.7]],.4),env:whine?OPEN2:env,vib:sung?[5,.15]:whine?[7,.2]:[0,0],g}),sung||whine?[]:noise(k,at3,Math.
min(d,.05),3e3,.4*g)],{hello:[[0,.09,[2,9,0]],[.16,.12,[4,12,2]]],happy:[[0,.07,[5,12,4]],[.11,.07,[5,12,4]],[.22,.07,[7,14,6]],[.33,.12,[9,16,7]]],sad:[[0,.34,[14,16,10],{whine:1}],
[.38,.42,[12,13,5],{whine:1}]],scared:[[0,.08,[12,20,14]],[.1,.34,[19,21,13],{whine:1}]],yawn:[[0,.7,[4,14,17,6],{whine:1}],[.74,.07,[2,-3],{g:.6}]],hm:[[0,.24,[2,0,7],{whine:1}]],
laugh:[[0,.05,[6,2],{g:.8}],[.09,.05,[8,4]],[.18,.05,[6,2],{g:.8}],[.27,.05,[8,4]],[.36,.05,[6,2],{g:.8}],[.45,.09,[9,3]]],angry:[[0,.22,[-9,-7,-8],{g:.7}],[.26,.11,[-2,5,-4]],[.42,
.13,[-1,6,-5]]],effort:[[0,.24,[-5,-3,3],{g:.7}],[.27,.08,[3,10,2]]],call:[[0,.1,[2,10,1]],[.15,.1,[2,10,1]],[.42,.32,[5,13,11,3],{env:OPEN2}]]}),frog:voice("Frog","Round croaks in\
 two halves, the second one always higher",50,(k,at3,d,f,mid,{env=POP,g=1,sung})=>[k.chip(at3,d,f,{w:k.throat(mid,[[430,150,1],[1250,260,.75]],.45),arp:sung?[1]:[1,1.07],pace:2,env,
vib:sung?[5,.15]:[0,0],g}),k.chip(at3,d,f,{w:k.TRI,env,g:.7*g})],{hello:[[0,.1,[0,5]],[.13,.15,[7,14]]],happy:[[0,.08,[2,7]],[.1,.1,[9,16]],[.25,.08,[4,9]],[.35,.14,[11,19]]],sad:[
[0,.26,[5,7,2]],[.3,.5,[3,4,-4],{env:OPEN2}]],scared:[[0,.07,[12,20]],[.08,.07,[14,22]],[.17,.18,[16,24,19]]],yawn:[[0,.85,[-2,7,11,0,-6],{env:OPEN2}]],hm:[[0,.1,[0,-2]],[.13,.16,[
0,4]]],laugh:[[0,.08,[7,12]],[.12,.08,[5,10]],[.24,.08,[7,12]],[.36,.08,[5,10]],[.48,.14,[3,8]]],angry:[[0,.14,[2,-3]],[.17,.34,[6,7,-5]]],effort:[[0,.3,[-3,0,6],{env:OPEN2}],[.32,
.12,[12,19]]],call:[[0,.11,[0,5]],[.14,.2,[7,14]],[.48,.11,[0,5]],[.62,.3,[7,15,13]]]},{loud:.68}),monster:voice("Little monster","Deep grumbles from something that would like to b\
e bigger",43,(k,at3,d,f,mid,{env=OPEN2,g=1,sung})=>[k.chip(at3,d,f,{w:k.throat(mid,[[360,170,1],[820,260,.6]],.55),vib:sung?[4.5,.15]:[11,.55],env,g}),sung?[]:noise(k,at3,d,Array.isArray(
f)?f.map(([t,x])=>[t,x*9]):f*9,.16*g,env)],{hello:[[0,.2,[0,4]],[.22,.32,[7,9,2]]],happy:[[0,.13,[5,10]],[.15,.13,[7,12]],[.3,.34,[10,17,12]]],sad:[[0,.8,[9,10,4,-1]]],scared:[[0,.12,
[14,22]],[.13,.32,[22,24,15]]],yawn:[[0,1,[0,9,13,3,-4]]],hm:[[0,.36,[2,0,4]]],laugh:[[0,.13,[5,1]],[.17,.13,[7,3]],[.34,.13,[5,1]],[.51,.26,[4,-3]]],angry:[[0,.75,[2,8,7,-4],{g:1.2}]],
effort:[[0,.4,[-2,0,7]],[.42,.12,[5,0]]],call:[[0,.24,[2,9]],[.26,.62,[9,12,10,1]]]},{loud:.75}),slime:voice("Slime","Wet little bubbles that pop at the end of every word",60,(k,at3,d,f,mid,{
env=POP,g=1,sung})=>[k.chip(at3,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.35*Math.sin(12.566*t)),vib:sung?[7,.3]:[16,.7],env,g}),k.chip(at3+d*.8,.045,[[0,mid*1.5],[1,mid*4]],{w:k.TRI,env:k.
DOWN,g:(sung?.25:.7)*g})],{hello:[[0,.12,[0,9]],[.18,.16,[4,14]]],happy:[[0,.08,[2,10]],[.12,.08,[5,13]],[.24,.08,[8,16]],[.36,.14,[11,21]]],sad:[[0,.3,[7,3]],[.36,.44,[4,-7]]],scared:[
[0,.06,[10,20]],[.08,.06,[12,22]],[.16,.06,[10,20]],[.24,.16,[14,26]]],yawn:[[0,.8,[-5,5,9,-9],{env:OPEN2}]],hm:[[0,.24,[-2,-6,1]]],laugh:[[0,.07,[12,7]],[.11,.07,[10,5]],[.22,.07,
[12,7]],[.33,.07,[10,5]],[.44,.12,[7,14]]],angry:[[0,.13,[3,-8]],[.16,.13,[4,-7]],[.33,.28,[5,-12]]],effort:[[0,.36,[-10,-7,4],{env:OPEN2}],[.42,.08,[4,14]]],call:[[0,.2,[0,12]],[.3,
.2,[0,12]],[.6,.32,[3,15,10]]]}),fairy:voice("Fairy","Tiny bells, a word is a handful of them",79,(k,at3,d,f,mid,{env=k.FADE,g=1,sung})=>[k.chip(at3,sung?d:Math.max(d,.22),f,{w:k.TRI,
env,g}),k.chip(at3,Math.min(d,.16),Array.isArray(f)?f.map(([t,x])=>[t,x*3]):f*3,{w:k.TRI,env:k.FADE,g:.32*g})],{hello:[[0,.2,0],[.09,.2,4],[.18,.36,9]],happy:[[0,.16,0],[.06,.16,4],
[.12,.16,7],[.18,.16,12],[.3,.16,9],[.36,.4,16]],sad:[[0,.3,5],[.2,.3,3],[.42,.5,-4]],scared:[[0,.1,12],[.05,.1,13],[.1,.1,12],[.15,.1,13],[.2,.1,15],[.25,.26,[18,21]]],yawn:[[0,.7,
[0,5,7,-5],{env:OPEN2}],[.62,.3,-7,{g:.5}]],hm:[[0,.2,-3],[.14,.3,2]],laugh:[[0,.12,14],[.08,.12,11],[.16,.12,14],[.24,.12,9],[.32,.12,11],[.4,.28,7]],angry:[[0,.14,-4],[.01,.14,2],
[.16,.14,-4],[.17,.14,2],[.32,.3,[-5,-10]]],effort:[[0,.3,[-8,-5,2],{env:OPEN2}],[.3,.12,7],[.36,.26,14]],call:[[0,.3,7],[.16,.34,12],[.44,.3,7],[.6,.44,12]]},{echo:[.12,.3],loud:.55}),
elder:voice("Old one","Mumbles through a long beard, and has seen it all before",46,(k,at3,d,f,mid,{env=OPEN2,g=1,sung,ah})=>k.chip(at3,d,f,{w:k.throat(mid,ah?[[640,170,1],[1080,220,
.7]]:[[300,110,1],[2100,420,.22]],.5),vib:sung?[5,.2]:[4,.2],env,g}),{hello:[[0,.16,[2,0]],[.18,.13,[3,5],{ah:1}],[.33,.34,[5,3,-2],{ah:1}]],happy:[[0,.16,[3,7],{ah:1}],[.19,.12,[5,
4]],[.33,.4,[7,12,7],{ah:1}]],sad:[[0,.3,[3,2]],[.34,.62,[4,0,-5],{ah:1}]],scared:[[0,.09,[7,10],{ah:1}],[.12,.09,[8,11],{ah:1}],[.24,.32,[12,17,14],{ah:1}]],yawn:[[0,.8,[0,7,10,2,
-5],{ah:1}],[.84,.24,[-3,-6]]],hm:[[0,.2,[0,-1]],[.24,.3,[2,5,1]]],laugh:[[0,.1,[7,4],{ah:1}],[.15,.1,[6,3],{ah:1}],[.3,.1,[5,2],{ah:1}],[.45,.24,[4,-2]]],angry:[[0,.12,[4,3],{ah:1}],
[.14,.1,[4,3]],[.26,.42,[7,9,-1],{ah:1}]],effort:[[0,.44,[-2,0,4]],[.46,.2,[5,-1],{ah:1}]],call:[[0,.24,[3,4]],[.27,.66,[9,10,6,4],{ah:1}]]},{loud:.75}),whistler:voice("Whistler","\
Whistles instead of talking, and every word is a small tune",77,(k,at3,d,f,mid,{env=OPEN2,g=1,sung})=>[k.chip(at3,d,f,{w:k.table(t=>Math.sin(6.2832*t)),vib:d>.2||sung?[6,.25]:[0,0],
env,g}),noise(k,at3,d,9e3,.05*g,env)],{hello:[[0,.14,[-2,0]],[.16,.3,[2,9,7]]],happy:[[0,.09,[0,4]],[.1,.09,[4,7]],[.2,.09,12],[.31,.32,[9,16,12]]],sad:[[0,.28,[4,3]],[.3,.6,[3,2,-5]]],
scared:[[0,.07,[9,14]],[.08,.07,[9,14]],[.16,.07,[9,14]],[.24,.24,[12,19]]],yawn:[[0,.9,[-5,2,7,2,-8]]],hm:[[0,.16,[-3,-5]],[.18,.2,[-3,2]]],laugh:[[0,.07,[12,9]],[.09,.07,[9,7]],[
.18,.07,[12,9]],[.27,.07,[9,7]],[.36,.2,[7,0]]],angry:[[0,.1,[5,0]],[.12,.1,[5,0]],[.25,.32,[7,8,-5]]],effort:[[0,.34,[-7,-5,0]],[.36,.14,[4,12]]],call:[[0,.3,[-5,7]],[.34,.5,[7,0,
12]]]},{loud:.55})};var FORMAT=1,LIMITS={file:8*1024*1024,unpacked:24*1024*1024,files:40,side:8192,area:16e6,cell:128,frames:400,steps:400,deep:6},STATES={idle:"Standing there",quiet:"Standing there w\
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
 `unplug`"};var MOTIONS={hop:"Little jumps",nod:"Rocks from side to side",shake:"Trembles",squash:"Squashed and back",droop:"Sinks into itself",fall:"Falls over",getup:"Gets up from lying ther\
e",grow:"Swells up and back",lean:"Leans forward and back",spin:"Turns a somersault",duck:"Makes itself flat",doze:"Breathes slowly",munch:"Chews"},PICTURES=["gift","flower","egg",
"cookie","apple","heart","star","note","drop","snowball"],NOISES={step:"A foot comes down",patter:"Little feet, quickly",gallop:"A few heavy steps",hop:"Jumps off",boing:"Bounces",
thump:"Something heavy lands",knock:"Knocks",pop:"Pops up or out",whoosh:"Something quick goes by",flap:"Wings",slide:"Slides or drops, whistling",gulp:"Swallows",slurp:"Drinks",tummy:"\
An empty stomach",snore:"Asleep",giggle:"Giggles in its own voice",squeak:"Squeaks in its own voice",splash:"Water",drip:"One drop",bubbles:"Under water",waves:"The sea",wind:"Wind",
rustle:"Leaves or paper",page:"Turns a page",scribble:"Writes by hand",key:"One key",keys:"Typing",tick:"A clock",camera:"Takes a picture",bell:"A small bell",gong:"A large one",clink:"\
Glass",clang:"Metal",twinkle:"Something magic",coin:"A coin",levelup:"A new level",fanfare:"Ta-da, on trumpets",tada:"Look at that",lose:"Didn’t work",aww:"What a pity",crowd:"Pe\
ople cheer",boo:"People don’t",whistle:"Whistles after somebody",drum:"A few beats",drumroll:"What is it going to be?",crack:"Something breaks",crumble:"And falls apart",boom:"An\
 explosion",fire:"Fire",crackle:"A small one",laser:"Pew",saber:"A sword made of light",ufo:"Not from here",engine:"An engine",whirr:"A small motor",horn:"A car",creak:"An old door",
scrape:"Something is pushed along",splat:"Something soft hits a wall",snow:"Steps in the snow",ice:"Skates",buzz:"A bee, humming",moo:"A cow",baa:"A sheep"},TUNES=["heroic","funk",
"techno","surfrock","riff","waltz","ditty","west","lullaby","suspense","organ","strings","spy","march","monster","shanty","banana","disco","lofi","romance","savanna","montage","tem\
ple","bossa","news","musicbox","toccata","opera","desert","magicshow","chase","arcade","accordion","dojo","space","tiptoe","choir","island","ragtime","snowtune","showdown"],PLACES={
them:"Beside the other one","on-them":"On top of the other one","past-them":"On the other side of the other one",me:"Beside your mascot, for who: them","on-me":"On top of your masc\
ot","past-me":"On the other side of your mascot",start:"Where it was at the beginning",left:"The left end",right:"The right end",middle:"The middle"},bad=(c,at3,text4)=>void c.problems.
push({at:at3,text:text4,level:"error"}),tip=(c,at3,text4)=>void c.problems.push({at:at3,text:text4,level:"tip"}),show=v=>{let s=JSON.stringify(v)??String(v);return s.length>40?s.slice(
0,39)+"…":s},plain=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g," ").trim(),text2=(max=80,min=1)=>({check:(v,at3,c)=>{if(typeof v!="s\
tring")return bad(c,at3,`should be a text in quotes, not ${show(v)}`);let s=plain(v);return s.length<min?bad(c,at3,"is empty"):(s.length>max&&tip(c,at3,`is longer than ${max} lette\
rs, the rest is cut off`),s.slice(0,max))},schema:()=>({type:"string",maxLength:max}),says:`text, up to ${max} letters`}),number=(min,max,whole6=!1)=>({check:(v,at3,c)=>typeof v!="\
number"||!Number.isFinite(v)?bad(c,at3,`should be a number, not ${show(v)}`):v<min||v>max?bad(c,at3,`is ${v}, but has to be from ${min} to ${max}`):whole6&&!Number.isInteger(v)?bad(
c,at3,`is ${v}, but has to be a whole number`):v,schema:()=>({type:whole6?"integer":"number",minimum:min,maximum:max}),says:`${whole6?"whole number":"number"} from ${min} to ${max}`}),
whole2=(min,max)=>number(min,max,!0),yes={check:(v,at3,c)=>typeof v=="boolean"?v:bad(c,at3,`should be true or false, not ${show(v)}`),schema:()=>({type:"boolean"}),says:"true or fa\
lse"},colour={check:(v,at3,c)=>typeof v=="string"&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():bad(c,at3,`should be a colour like "#ffd45e", not ${show(v)}`),schema:()=>({type:"strin\
g",pattern:"^#[0-9a-fA-F]{6}$"}),says:'colour like "#ffd45e"'},ID2=/^[a-z][a-z0-9-]{0,30}$/,goodId=v=>typeof v=="string"&&ID2.test(v)&&!(v in{}),id={check:(v,at3,c)=>goodId(v)?v:bad(
c,at3,`should be a short name in small letters, digits and dashes, like "big-hat", not ${show(v)}`),schema:()=>({type:"string",pattern:ID2.source}),says:"short name: small letters,\
 digits, dashes"};function closest(word3,list5){let far=(a,b)=>{let row2=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)
next[j]=Math.min(row2[j]+1,next[j-1]+1,row2[j-1]+(a[i-1]===b[j-1]?0:1));row2=next}return row2[b.length]},w=String(word3).slice(0,40),[best2,n]=list5.filter(x=>typeof x=="string").map(
x=>[x,far(w,x)]).sort((a,b)=>a[1]-b[1])[0]||[];return n<=Math.max(1,Math.floor(w.length/3))?best2:""}var maybe=(word3,list5)=>{let x=closest(word3,list5);return x?`. Did you mean "${x}\
"?`:""},word=(list5,more="")=>({check:(v,at3,c)=>typeof v=="string"&&list5.includes(v)?v:bad(c,at3,`can't be ${show(v)}${maybe(v,list5)||(list5.length>30?". The guide has a list of\
 them":`. It has to be one of: ${list5.join(", ")}`)}`),schema:()=>({enum:list5}),says:more||list5.map(x=>`\`${x}\``).join(" ")}),list2=(of,max,min=0)=>({check:(v,at3,c)=>Array.isArray(
v)?(v.length>max&&bad(c,at3,`has ${v.length} entries, ${max} is the most`),v.length<min?bad(c,at3,`needs at least ${min}`):v.slice(0,max).map((x,i)=>of.check(x,`${at3}[${i}]`,c)).filter(
x=>x!==void 0)):bad(c,at3,`should be a list in [ ], not ${show(v)}`),of:[of],schema:()=>({type:"array",items:of.schema(),maxItems:max,...min&&{minItems:min}}),says:`list of: ${of.says}`}),
some=(n,of,says)=>({check:(v,at3,c)=>{if(!Array.isArray(v)||v.length!==n)return bad(c,at3,`should be ${says}, not ${show(v)}`);let l=v.map((x,i)=>of.check(x,`${at3}[${i}]`,c));return l.
includes(void 0)?void 0:l},schema:()=>({type:"array",items:of.schema(),minItems:n,maxItems:n}),says}),map=(of,max,key=id)=>({check:(v,at3,c)=>{if(!v||typeof v!="object"||Array.isArray(
v))return bad(c,at3,`should be names and values in { }, not ${show(v)}`);let keys=Object.keys(v),out=Object.create(null);keys.length>max&&bad(c,at3,`has ${keys.length} entries, ${max}\
 is the most`);for(let k of keys.slice(0,max)){if(key.check(k,`${at3}.${k}`,c)===void 0)continue;let x=of.check(v[k],`${at3}.${k}`,c);x!==void 0&&(out[k]=x)}return out},of:[of],schema:()=>({
type:"object",additionalProperties:of.schema()}),says:`names, each with: ${of.says}`}),object=(fields,title2)=>({fields,check:(v,at3,c)=>{if(!v||typeof v!="object"||Array.isArray(v))
return bad(c,at3,`should be ${title2||"fields"} in { }, not ${show(v)}`);let out={},p=at3?at3+".":"";for(let k of Object.keys(v))!Object.hasOwn(fields,k)&&k!=="$schema"&&!k.startsWith(
"//")&&tip(c,p+plain(k).slice(0,40),`is not a field here, so it does nothing${maybe(k,Object.keys(fields))}`);for(let[k,[type,,need]]of Object.entries(fields)){if(!Object.hasOwn(v,
k)){need&&bad(c,p+k,"is missing");continue}let x=type.check(v[k],p+k,c);x!==void 0&&(out[k]=x)}return out},schema:()=>({type:"object",properties:Object.fromEntries(Object.entries(fields).
map(([k,[type,about]])=>[k,{...type.schema(),description:about.replace(/`/g,"")}])),required:Object.keys(fields).filter(k=>fields[k][2]),additionalProperties:!1,patternProperties:{
"^//":{}}}),says:title2||"fields"}),either=(...l)=>({check:(v,at3,c)=>{let x=l.find(([is])=>is(v));return x?x[1].check(v,at3,c):bad(c,at3,`should be ${l.map(y=>y[1].says).join(", o\
r ")}, not ${show(v)}`)},of:l.map(x=>x[1]),schema:()=>({anyOf:l.map(x=>x[1].schema())}),says:l.map(x=>x[1].says).join(", or ")}),isText=v=>typeof v=="string",isNumber=v=>typeof v==
"number",isOff=v=>v===!1,off={check:()=>!1,schema:()=>({const:!1}),says:"false"},steps={check:(v,at3,c)=>{if(!Array.isArray(v))return bad(c,at3,`should be a list of steps in [ ], n\
ot ${show(v)}`);if((c.deep=(c.deep||0)+1)>LIMITS.deep)return c.deep--,bad(c,at3,`is ${LIMITS.deep+1} lists deep, ${LIMITS.deep} is the most`);let out=[];return v.slice(0,100).forEach(
(x,i)=>{let p=`${at3}[${i}]`;if(!x||typeof x!="object"||Array.isArray(x))return bad(c,p,'should be a step like { "do": "wait", "ms": 500 }');if(typeof x.do!="string"||!Object.hasOwn(
STEPS,x.do))return bad(c,`${p}.do`,`can't be ${show(x.do)}${maybe(x.do,Object.keys(STEPS))||`. It has to be one of: ${Object.keys(STEPS).join(", ")}`}`);let{do:what2,...rest2}=x,s=STEPS[what2].
type.check(rest2,p,c);s&&out.push({do:what2,...s})}),v.length>100&&bad(c,at3,`has ${v.length} steps, 100 is the most`),c.deep--,out},schema:()=>({$ref:"#/$defs/steps"}),says:"list \
of steps"},who=[word(["me","them"]),"`them` is the other one in a scene. Without it, it is your mascot"],place=either([isNumber,number(-400,400)],[isText,word(Object.keys(PLACES))]),
picture={...id,says:"name of a picture"},what={...id,says:"name of an animation or a state"},HEARD=[...WORDS,...Object.keys(NOISES)],heard=word(HEARD,"a word of its voice or a nois\
e"),cond=object({level:[whole2(1,20),"From this level on"],mood:[word(["friends","rivals","neither"]),"How the two get along"],wears:[id,"It has this outfit on"],here:[id,"This mas\
cot is out as well"],hour:[some(2,whole2(0,24),"two hours like [22, 6]"),"From this hour to that one, also over midnight"],season:[word(Object.keys(SEASONS)),"In this season"],room:[
whole2(0,2e3),"So many drawn pixels free in front of it"],chance:[number(0,1),"So often, 0.5 is every other time"]},"conditions"),step=(about,fields)=>({about,type:object(fields)}),
STEPS={play:step("Plays an animation to its end",{what:[what,"One of your animations, or a state. The other one only knows states",!0],or:[word(Object.keys(STATES),"a state"),"For \
`them`: this instead when it has no such animation"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],times:[whole2(1,20),
"How often"],who}),keep:step("Starts an animation and goes on with the next step while it plays",{what:[what,"As in `play`",!0],or:[word(Object.keys(STATES),"a state"),"As in `play\
`"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],who}),walk:step("Walks there",{to:[place,"A place, or how many drawn \
pixels forward",!0],who}),run:step("Runs there",{to:[place,"As in `walk`",!0],who}),jump:step("Jumps, up and down again where it is, or to a place",{to:[place,"As in `walk`"],high:[
whole2(4,160),"How high, in drawn pixels"],who}),fly:step("Flies there. One that has no wings jumps",{to:[place,"As in `walk`",!0],who}),leave:step("Goes out of sight by the nearer\
 side",{who}),return:step("Comes back in",{who}),turn:step("Turns round",{to:[word(["them","me","left","right","round"]),"Which way it looks then",!0],who}),wait:step("Waits",{ms:[
whole2(0,1e4),"Thousandths of a second",!0]}),say:step("Says something in a bubble",{text:[either([isText,text2(120)],[Array.isArray,list2(text2(120),20,1)]),"The words, or a list \
to take one from",!0],ms:[whole2(500,1e4),"How long it stays there"],who}),burst:step("Little squares fly off",{colours:[list2(colour,12,1),"Which colours they have",!0],from:[word(
["head","middle","feet","front"]),"Where they come from"],count:[whole2(1,40),"How many"],far:[whole2(10,200),"How far they fly"],who}),throw:step("Throws a picture",{picture:[picture,
"What it throws",!0],at:[word(["them","me","ahead","up"]),"Where to"],count:[whole2(1,12),"How many, one after another"],who}),show:step("Puts a picture there. It goes when the sce\
ne ends",{picture:[picture,"What to show",!0],at:[word(["here","front","behind","above","left","right","middle"]),"Where"],ms:[whole2(100,3e4),"How long it stays. Without it: to th\
e end"],who}),shake:step("The ground shakes",{force:[whole2(1,10),"How hard"]}),dark:step("Darkens the page behind them",{how:[number(0,.8),"0 is light again",!0]}),grow:step("Gets\
 bigger or smaller. It is back to normal when the scene ends",{size:[number(.4,2.5),"1 is normal",!0],ms:[whole2(0,4e3),"How long that takes"],who}),little:step("Little ones of its\
 own come, do something and go again",{act:[word(["happy","jumping","working","resting"]),"What they do"],count:[whole2(1,5),"How many"],ms:[whole2(500,15e3),"How long they stay"]}),
sound:step("Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the file. For what belongs to a drawing, use `sounds` of that animation",{what:[word([...HEARD,...TUNES],
"a word of its voice, a noise or a tune"),"What is heard",!0],pitch:[number(.5,2),"Higher or lower, 1 is normal"],loud:[number(.1,1),"How loud. 0.8 without it"],who}),everybody:step(
"All who are free join in",{what:[word(["party","race","heroes","snow"]),"What they do",!0]}),repeat:step("Does some steps several times",{times:[whole2(1,20),"How often",!0],steps:[
steps,"What",!0]}),all:step("Does several steps at the same time",{steps:[steps,"What",!0]}),"one-of":step("Takes one of several lists by chance",{lists:[list2(steps,8,1),"The list\
s of steps",!0]}),if:step("Only when something is so",{is:[cond,"All of these",!0],then:[steps,"What it does then",!0],else:[steps,"What it does otherwise"]})},point2=some(2,number(
-64,512),"two numbers like [24, 45]"),file={check:(v,at3,c)=>typeof v=="string"&&/^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(v)?v:bad(c,at3,`should be the name of a .png or .webp bes\
ide mascot.json, not ${show(v)}`),schema:()=>({type:"string",pattern:"\\.(png|webp)$"}),says:"name of a .png or .webp"},nth=(v,at3,c)=>/^(0|[1-9]\d{0,2})$/.test(v)?v:bad(c,at3,`sho\
uld be the number of a picture like "3", the first one is "0", not ${show(v)}`),animation=object({row:[whole2(0,200),"Which row of the sheet, the top one is 0"],from:[whole2(0,200),
"The first column, when it isn’t 0"],frames:[either([isNumber,whole2(1,60)],[Array.isArray,list2(whole2(0,400),120,1)]),"How many pictures, or their columns in the order they pla\
y, like `[0, 1, 2, 1]`. Without it: all that are drawn in the row"],fps:[number(1,30),"Pictures per second. 8 without it"],times:[list2(whole2(20,5e3),120,1),"How long each picture\
 stays, in ms, instead of `fps`"],once:[yes,"Ends on its last picture instead of starting over"],intro:[whole2(0,60),"So many pictures at the start play only once, such as taking s\
omething out"],outro:[whole2(0,60),"So many at the end play only once, such as putting it away"],speed:[number(.05,12),"For walking: drawn pixels it moves per picture, so the feet \
don’t slide"],for:[list2(word(Object.keys(STATES)),40),"Moments it is used for, on top of the one it is named after"],name:[text2(40),"What it is called in lists"],head:[either([
isOff,off],[Array.isArray,list2(point2,120,1)]),"Where the head is in each picture, for hats. `false`: no hat here"],neck:[either([isOff,off],[Array.isArray,list2(point2,120,1)]),"\
The same for what goes round the neck"],hand:[either([isOff,off],[Array.isArray,list2(point2,120,1)]),"The same for what it holds"],sounds:[either([isOff,off],[()=>!0,map(heard,60,
{...whole2(0,119),check:nth})]),'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. Without it they are put where the mouth opens and the feet com\
e down. `false`: silent']},"an animation"),goods={id:[id,"A name for the file",!0],name:[text2(40),"What people see",!0]},shop={rarity:[word(Object.keys(RARITY)),"Costs coins: 1, 2\
, 3, 5 or 8 (6 and 10 for the last two where the snail post comes). Without it, it is there from the start"],season:[word(Object.keys(SEASONS)),"A present once this season has begu\
n"]},egg={play:[what,"One animation, when that is all"],steps:[steps,"Or several steps"]},TIE=["anyone","everybody","one-that-flies","one-that-hangs","a-heavy-one","a-light-one"],NEWER=[
"shock","soak","block","unplug"],GAMES={chase:"runs after somebody",wake:"wakes whoever sleeps",fish:"steals a fish",lullaby:"sings somebody to sleep",tower:"they stand on each oth\
er",campfire:"lights a fire, with an animation `campfire`",fountain:"plays in the water",bath:"takes a bath with somebody",ride:"gives them a ride",hat:"takes a hat",shock:"rubs it\
s feet and gives somebody a shock",soak:"pours water on somebody, with an animation `pour`",block:"stands in the way, with an animation `block`",unplug:"cuts a cable, with an anima\
tion `snip`"};var EVENTS={done:"an answer is finished",failed:"something went wrong",thanks:"the helpers are done",tap:"you click it",tickle:"you click it many times",waking:"it wakes up",full:"\
it has eaten well",hungry:"it is hungry",growing:"it reaches a new level",hello:"it has just arrived",idle:"nothing is going on",arrives:"somebody else arrives",secret:"it watches \
somebody else’s easter egg"},when={check:(v,at3,c)=>{let x=WHEN.check(v,at3,c);return x&&(x.count!==void 0&&x.of===void 0?bad(c,`${at3}.of`,"is missing: how often?"):["count","se\
crets","secretsOf","level","days"].some(k=>x[k]!==void 0)?x:bad(c,at3,"says nothing it could be reached with"))},schema:()=>WHEN.schema(),says:"what has to be reached",get fields(){
return WHEN.fields}},WHEN=object({count:[{check:(v,at3,c)=>typeof v=="string"&&/^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,at3,`should be a counter like "tap" or "feed:\
apple", not ${show(v)}`),schema:()=>({type:"string"}),says:"counter"},"`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `an\
im:<animation>`"],of:[whole2(1,1e4),"How often"],secrets:[whole2(1,60),"So many easter eggs found"],secretsOf:[list2(id,60,1),"These easter eggs found"],level:[whole2(2,20),"This l\
evel"],days:[whole2(2,365),"So many days in a row"]}),types={bad,tip,text:text2,number,whole:whole2,yes,colour,id,word,list:list2,some,map,object,either,steps},MASCOT=object({format:[
whole2(1,99),`The version of this format: ${FORMAT}`,!0],id:[id,"A name nobody else has. Progress is kept under it, so don’t change it later",!0],name:[text2(24),"What it is call\
ed",!0],about:[text2(120),"One line about it"],by:[text2(60),"Who made it"],sheet:[object({file:[file,"The picture with all animations",!0],cell:[some(2,whole2(8,512),"width and he\
ight like [48, 48]"),"Size of one picture in the sheet"],shrink:[whole2(1,8),"For large drawings: 3 makes one pixel out of 3 by 3"],aseprite:[{check:(v,at3,c)=>typeof v=="string"&&
/^[\w][\w .()-]{0,60}\.json$/i.test(v)?v:bad(c,at3,`should be the name of a .json, not ${show(v)}`),schema:()=>({type:"string",pattern:"\\.json$"}),says:"name of a .json"},"The JSO\
N that Aseprite exported with it. Every tag is an animation then, and `cell` and `row` aren’t needed"]},"the sheet"),"Where the drawings are",!0],feet:[point2,"Where it touches t\
he ground, seen from the top left of a picture. Found by itself without it"],body:[some(2,whole2(4,512),"width and height like [36, 38]"),"How large the part is you can press. Foun\
d by itself without it"],faces:[word(["right","left"]),"Which way it looks in the drawings. `right` without it"],points:[object({head:[point2,"Where hats sit: the middle of the top\
 of the head"],neck:[point2,"Where scarves sit"],hand:[point2,"Where it holds things"],mouth:[point2,"Where food goes"]},"points"),"Places on the first standing picture. They move \
along with it; an animation can say it more exactly"],animations:[map(animation,80),"By name. `idle` and `walk` are needed",!0],pictures:[map(object({file:[file,"Another file. With\
out it, the sheet"],at:[some(4,whole2(0,8192),"left, top, width, height"),"Which part of it"]},"a picture"),80),`Small pictures for things, food and outfits. Always there: ${PICTURES.
join(", ")}`],sound:[object({voice:[word([...Object.keys(VOICES),"none"]),`How it talks: ${Object.entries(VOICES).map(([k,v])=>`\`${k}\` ${v.about[0].toLowerCase()}${v.about.slice(
1)}`).join("; ")}; \`none\` only makes noises. Without it, it gets one of them`],pitch:[number(-12,12),"Half tones higher, or lower with a minus. 12 is twice as high"],speed:[number(
.6,1.7),"How fast it talks, 1 is normal"],plays:[word([...INSTRUMENTS,"voice"]),"Its instrument when they are a band. `microphone`: it is the singer. `voice` without it: it hums al\
ong"],enters:[word(TUNES),"The tune when it walks in and steals the show"]},"its sound"),"What it sounds like. People switch sounds on in the settings"],nature:[object({weight:[word(
["light","heavy","very-heavy"]),"What a heavy one lands on shakes, and the others go up in the air"],flies:[yes,"Has wings. Needs an animation `fly`"],hangs:[yes,"Can hang from the\
 top of the page, upside down"],sinks:[yes,"Stays at the bottom when the page is under water"],chased:[word(["run","ignore","hide","hit-back"]),"What it does when somebody chases i\
t"],steals:[number(0,1),"How often it walks off with somebody else’s thing"],starts:[map(whole2(0,5),16,word(Object.keys(GAMES),"a game")),`What it likes to start with the others\
, 1 to 5: ${Object.entries(GAMES).map(([k,v])=>`\`${k}\` ${v}`).join(", ")}. ${NEWER.map(k=>`\`${k}\``).join(", ")} need version 1.2.0 of the plugin`]},"its nature"),"What it is li\
ke"],looks:[object({eyes:[list2(some(4,whole2(0,512),"left, top, width, height"),6,1),"Boxes round its eyes on the first standing picture, a little larger than the eyes. What is in\
side moves towards the pointer"],ahead:[text2(40),"An animation for when the pointer is in front of it, instead of moving the eyes"],up:[text2(40),"The same for above it"],down:[text2(
40),"The same for below it"],behind:[text2(40),"The same for behind it. It doesn’t turn round for the pointer"],quick:[whole2(1,5),"How quick it is about it: 1 is slow, 5 is quic\
k, 3 without it"],off:[yes,"It doesn’t care about the pointer"]},"how it looks"),"How it looks at the pointer while it has nothing to do. Without it, it leans over a little. Need\
s version 1.2.0 of the plugin for more"],things:[list2(object({...goods,picture:[picture,"What it looks like",!0],use:[what,"The animation when somebody clicks it"],steps:[steps,"O\
r several steps"],gives:[word(["snack","friend"]),"You get a snack, or a little one comes out"],says:[yes,"It says one of its `sayings`"]}),16),"What it brings you. Without any: a \
present, a flower and an egg"],foods:[list2(object({...goods,picture:[picture,"What it looks like",!0],...shop}),16),"What it eats. Without any: a cookie and an apple"],outfits:[list2(
object({...goods,on:[word(["head","neck","hand","full"]),"Where it goes. One of each can be on at once, `full` goes alone",!0],picture:[picture,"The hat, scarf or stick"],pin:[point2,
"The spot of that picture which sits on the head, neck or hand"],behind:[yes,"Behind the body, such as a cape"],hero:[yes,"Its costume when they are heroes"],sheet:[file,"For `full\
`: the whole sheet again in other clothes, laid out the same"],auto:[yes,"`false`: it doesn’t put this on by itself in its season"],...shop}),40),"Clothes"],colours:[list2(object(
{...goods,swatch:[colour,"The dot in the list",!0],swap:[map(colour,64,colour),"Colours of the drawing and what they turn into",!0],...shop}),24),"Other colours for it"],sayings:[list2(
text2(120),60),"For things with `says`"],secrets:[list2(object({...goods,hint:[text2(100),"What people read before they have found it",!0],...egg,on:[word(["wall","space"]),"Found \
by throwing it at the side of the window, or up out of it"],level:[whole2(1,20),"From this level on"],wear:[id,"Only with this outfit on"],others:[word(["scared","laugh","dance"]),
"How the others take it. They watch without it"],stolen:[object({by:[{check:(v,at3,c)=>TIE.includes(v)&&v!=="everybody"||goodId(v)?v:bad(c,at3,`should be ${TIE.filter(x=>x!=="every\
body").join(", ")}, or the name of a mascot, not ${show(v)}`),schema:()=>({type:"string"}),says:`${TIE.filter(x=>x!=="everybody").map(x=>`\`${x}\``).join(" ")}, or the id of a masc\
ot`},"Who can. `anyone` without it"],often:[number(0,1),"How often somebody does, when somebody is there. 0.5 without it"],nice:[yes,"It doesn’t mind"],steps:[steps,"What happens\
 instead. `them` is who steals it",!0]},"another ending"),"Another ending: somebody walks in and steals the show"]}),60),"Easter eggs: they happen by themselves now and then. Witho\
ut any it gets three simple ones"],tricks:[list2(object({...goods,...egg}),24),"What people can ask it for, a button each"],when:[list2(object({on:[word(Object.keys(EVENTS)),`When:\
 ${Object.entries(EVENTS).map(([k,v])=>`\`${k}\` ${v}`).join(", ")}`,!0],of:[{check:(v,at3,c)=>typeof v=="string"&&/^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,
at3,`should be a mascot like "gus", or one of its easter eggs like "gus:flood", not ${show(v)}`),schema:()=>({type:"string"}),says:"mascot, or `mascot:easter-egg`"},"For `arrives` \
and `secret`: only with this one"],often:[number(0,1),"How often, 0.5 is every other time. Always without it"],if:[cond,"Only when all of this is so"],steps:[steps,"What it does",!0]}),
40),"How it reacts to what happens"],together:[list2(object({...goods,with:[{check:(v,at3,c)=>TIE.includes(v)||goodId(v)?v:bad(c,at3,`should be one of ${TIE.join(", ")}, or the nam\
e of a mascot, not ${show(v)}`),schema:()=>({type:"string"}),says:`${TIE.map(x=>`\`${x}\``).join(" ")}, or the id of a mascot`},"Who with. `anyone` without it"],only:[word(["friend\
s","rivals"]),"Only with those"],starts:[word(["me","them"]),"`them`: the others walk up and start it, such as using something it offers"],often:[whole2(1,5),"How much it likes to.\
 2 without it"],mood:[whole2(-4,4),"What it does to how they get along: more than 0 makes friends"],if:[cond,"Only when all of this is so"],steps:[steps,"What happens",!0]}),30),"S\
cenes with the others"],achievements:[list2(object({...goods,how:[text2(100),"How to get it",!0],when:[when,"What has to be reached",!0]}),40),"On top of the ones everybody has. Wh\
en it counts to 3, 5, 7, 10, 25, 50 or 100 and `how` says that number, it gets bronze, silver and gold"]},"a mascot");var TAU=Math.PI*2;var HEX=Array.from({length:256},(_,i)=>i.toString(16).padStart(2,"0"));var SIZES={head:[44,32],neck:[44,32]};var{bad:bad2,tip:tip2,text:text3,whole:whole3,colour:colour2,id:id2,list:list3,some:some2,map:map2,object:object2}=types;var KEYS={check:(k,at3,c)=>[...k].length===1&&!". ".includes(k)?k:bad2(c,at3,"should be one letter")},one2=object2({rows:[list3(text3(SIZES.head[0]),SIZES.head[1],1),"The picture: \
a letter is a pixel, a dot is nothing",!0],pin:[some2(2,whole3(-20,60),"two whole numbers like [8, 11]"),"The pixel that sits on top of the head, or at the throat",!0]},"a drawing");
one2.fields.rows[0]={...one2.fields.rows[0],check:(v,at3,c)=>{if(!Array.isArray(v)||!v.length||v.length>SIZES.head[1])return bad2(c,at3,`should be a list of 1 to ${SIZES.head[1]} r\
ows`);let n=v.findIndex(r=>typeof r!="string"||[...r].length>SIZES.head[0]);return n<0?v:bad2(c,`${at3}[${n}]`,`should be a text of at most ${SIZES.head[0]} letters`)}};var part2=object2(
{colours:[map2(colour2,64,KEYS),"A colour for each letter",!0],fits:[map2(one2,40),"The drawing for each mascot",!0]},"a piece"),FIELDS=object2({format:[whole3(1,99),"The version o\
f this format: 1",!0],id:[id2,"A name no other clothes have. What people wear is kept under it, so don’t change it later",!0],name:[text3(30),"What it is called",!0],about:[text3(
120),"One line about it"],by:[text3(60),"Who made it"],for:[list3(id2,40,1),"Only for these mascots. Without it: for everybody, those who come later as well"],head:[part2,"What is \
on the head"],neck:[part2,"What is round the neck"],tones:[some2(3,colour2,"three colours, from dark to light"),"The colours of the body"]},"clothes");var NONE=/^(none|normal|auto|0px|)$/,split=(s,by=",")=>{let l=[""],deep3=0;for(let c of s)c==="("&&deep3++,c===")"&&deep3--,c===by&&!deep3?l.push(""):l[l.length-1]+=c;return l.map(
x=>x.trim()).filter(Boolean)},CLEAR=/^(transparent|rgba\([^)]*,\s*0\)|rgb\([^)]*\/\s*0\))$/,HUE=/^(rgba?\([^)]*\)|#[0-9a-f]+|[a-z]+)\s*(.*)$/i;function looks(g,px){let len=v=>Math.
round(parseFloat(v)/px*100)/100,size2=v=>v.endsWith("%")?v:len(v),out={};CLEAR.test(g.backgroundColor)||(out.colour=g.backgroundColor);let is=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/.
exec(g.backgroundImage||"");if(is){let l=split(is[3]),head2=HUE.test(l[0])&&!/^(to|circle|ellipse|from|at)\b/.test(l[0])?"":l.shift();out.shade={kind:is[2],...is[1]&&{again:!0},...is[2]===
"conic"&&{each:len((g.backgroundSize||"").split(" ")[0])||4},...head2&&{head:head2},stops:l.map(x=>{let[,colour3,at3]=HUE.exec(x)||[0,x,""];return[colour3,...split(at3," ").map(size2)]})}}
let clip2=/^polygon\((.*)\)$/.exec(g.clipPath||"");return clip2&&(out.cut=split(clip2[1]).map(p=>split(p," ").map(size2))),parseFloat(g.borderTopLeftRadius)>0&&(out.round=g.borderTopLeftRadius.
endsWith("%")?g.borderTopLeftRadius:len(g.borderTopLeftRadius)),parseFloat(g.borderTopWidth)>0&&g.borderTopStyle!=="none"&&(out.edge=[len(g.borderTopWidth),g.borderTopColor]),NONE.
test(g.boxShadow||"")||(out.shadows=split(g.boxShadow).map(s=>{let inside2=/ inset$/.test(s),[colour3,...l]=split(s.replace(/ inset$/,"")," ");return{colour:colour3,inside:inside2,
at:l.map(len)}})),g.mixBlendMode==="screen"&&(out.light=!0),Object.keys(out).some(k=>["colour","shade","edge","shadows"].includes(k))?out:null}var part3=(v,all)=>typeof v=="string"?
parseFloat(v)/100*all:v;function steps2(stops,far){let l=stops.flatMap(([c,...at3])=>at3.length?at3.map(v=>[c,part3(v,far)/far]):[[c,null]]);l[0][1]===null&&(l[0][1]=0),l.at(-1)[1]===
null&&(l.at(-1)[1]=1);for(let i=1;i<l.length;i++)if(l[i][1]===null){let j=l.findIndex((q,k)=>k>i&&q[1]!==null),a=l[i-1][1];l[i][1]=a+(l[j][1]-a)/(j-i+1)}return l}var fills=(g,l)=>{
let last=0;for(let[c,at3]of l)g.addColorStop(last=Math.min(1,Math.max(last,at3)),c);return g};function fill(x,w,h,{kind,head:head2="",stops,again,each}){if(kind==="conic"){let[a,b]=[
stops[0][0],stops.at(-1)[0]],n=Math.max(1,Math.round(each/2));for(let j=0;j<h;j+=n)for(let i=0;i<w;i+=n)x.fillStyle=(i/n+j/n)%2?a:b,x.fillRect(i,j,n,n);return}if(kind==="radial"){let[
size2,where="50% 50%"]=head2.split(/\s*at\s*/),[rx,ry=rx]=split(size2.replace(/ellipse|circle/,"")," "),[cx,cy]=where.split(" ").map((v,i)=>part3(v.endsWith("%")?v:parseFloat(v),[w,
h][i])),a=rx?part3(rx.endsWith("%")?rx:parseFloat(rx),w):w/2,b=ry?part3(ry.endsWith("%")?ry:parseFloat(ry),h):h/2;if(!(a>0)||!(b>0))return;x.save(),x.translate(cx,cy),x.scale(1,b/a),
x.fillStyle=fills(x.createRadialGradient(0,0,0,0,0,a),steps2(stops,a)),x.fillRect(-cx,-cy*a/b,w,h*a/b),x.restore();return}let turn2={"to top":0,"to right":90,"to bottom":180,"to le\
ft":270}[head2]??(head2?parseFloat(head2):180),r=turn2*Math.PI/180,[dx,dy]=[Math.sin(r),-Math.cos(r)],far=Math.abs(w*dx)+Math.abs(h*dy),l=steps2(stops,far);if(again){let from2=l[0][1],
once=l.at(-1)[1]-from2;once>0&&(l=Array.from({length:Math.min(200,Math.ceil(1/once))},(_,i)=>l.map(([c,at3])=>[c,at3+i*once])).flat()),l=l.filter(([,at3])=>at3<=1)}x.fillStyle=fills(
x.createLinearGradient(w/2-dx*far/2,h/2-dy*far/2,w/2+dx*far/2,h/2+dy*far/2),l),x.fillRect(0,0,w,h)}function paintBox(x,w,h,look3){if(!x.fill)return x.fillStyle=look3.colour||"trans\
parent",x.fillRect(0,0,w,h);let{colour:colour3,shade:shade2,cut:cut2,round:round3,edge,shadows=[],light}=look3,r=round3?Math.min(w/2,h/2,part3(round3,Math.min(w,h))):0,shape=(by=0,dx=0,dy=0)=>{
let path=new Path2D,size2=[w-2*by,h-2*by];return size2[0]>0&&size2[1]>0&&(r?path.roundRect(by+dx,by+dy,...size2,Math.max(0,r-by)):path.rect(by+dx,by+dy,...size2)),path};if(x.save(),
light&&(x.globalCompositeOperation="screen"),cut2){x.beginPath();for(let[a,b]of cut2)x.lineTo(part3(a,w),part3(b,h));x.clip()}for(let s of shadows.toReversed())if(!s.inside){let[dx=0,
dy=0,,wide2=0]=s.at,ring=new Path2D;ring.addPath(shape(-wide2,dx,dy)),ring.addPath(shape()),x.fillStyle=s.colour,x.fill(ring,"evenodd")}x.save(),x.clip(shape()),colour3&&(x.fillStyle=
colour3,x.fillRect(0,0,w,h)),shade2&&fill(x,w,h,shade2);for(let s of shadows.toReversed())if(s.inside){let[dx=0,dy=0,,wide2=0]=s.at,ring=shape();ring.addPath(shape(wide2,dx,dy)),x.
fillStyle=s.colour,x.fill(ring,"evenodd")}if(edge){let ring=shape();ring.addPath(shape(edge[0])),x.fillStyle=edge[1],x.fill(ring,"evenodd")}x.restore(),x.restore()}var EVERY=100,BACK=1e4,LONG=12e4,DEEP=[["pxm-back",0],["pxm-behind",1],["pxm-front",5],["pxm-top",3],["pxm-among",2],["pxm-pet",2]],deep=e=>DEEP.find(([c])=>e.classList.contains(c))?.[1]??
4,inPixels=(t,wide2,tall)=>t.replace(/translate([XY]?)\(([^)]*)\)/g,(_,way,l)=>{let px=l.split(",").map((v,i)=>v.trim().endsWith("%")?`${parseFloat(v)/100*(way==="Y"||i?tall:wide2)}\
px`:v);return`translate${way}(${px.join(",")})`});function place2(style,wide2,tall,u,k){let m=new DOMMatrix(style.transform==="none"?"":inPixels(style.transform,wide2,tall)),[ox,oy]=(style.
transformOrigin||"0 0").split(" ").map((v,i)=>v.endsWith("%")?parseFloat(v)/100*[wide2,tall][i]:parseFloat(v)||0),e=(m.e+ox-m.a*ox-m.c*oy)/u,f=(m.f+oy-m.b*ox-m.d*oy)/u,even=!m.b&&!m.
c;return[m.a*k/u,m.b*k/u,m.c*k/u,m.d*k/u,even?Math.round(e):e,even?Math.round(f):f]}function shows(clip2,w,h,k){let l=/^inset\(([^)]*)\)/.exec(clip2||"")?.[1].split(" ").map(v=>parseFloat(
v)/k||0);if(!l)return null;let[t,r=t,b=t,a=r]=l;return[Math.max(0,a),Math.max(0,t),Math.min(w,w-r),Math.min(h,h-b)]}var keyOf=s=>s.key?{key:s.key.who.map(p=>p.id),...s.key.best&&{best:!0}}:
{};function goings(w){let open3=w.pets.filter(p=>p.scene?.open),joins=s=>(s.guests||[]).filter(g=>g.here&&!s.crowd?.has(g.pet)).map(g=>g.pet.id);return[...open3.filter(p=>p.scene.secret).
map(p=>({kind:"egg",id:p.scene.secret.id,by:p.id,run:p.scene,...keyOf(p.scene),with:joins(p.scene)})),...open3.filter(p=>!p.scene.secret&&p.scene.name).map(p=>({kind:"group",id:p.scene.
name,by:p.id,run:p.scene,...keyOf(p.scene),with:w.pets.filter(q=>q!==p&&q.part===p.scene).map(q=>q.id)}))]}var going=w=>goings(w)[0]||null,shotsOf=(list5,run2)=>list5.flatMap(m=>{if(m.
on?.run===run2)return[m];let on=m.also?.find(o=>o.run===run2);return on?[{...m,on,said:on.said}]:[]});function middle2(pack3,id3,f,cycles=1){let a=pack3.intro(id3),b=pack3.total(id3,
cycles)-pack3.outro(id3);return f>=a&&f<b}function under2(w,pet){let s=pet.on&&w.surface(pet.on);if(s)return s.y;let l=w.surfaces().filter(q=>!q.hang&&pet.x>=q.x0&&pet.x<=q.x1&&q.y>=
pet.y-2);return l.length?Math.min(...l.map(q=>q.y)):pet.y}function boxed2(e,g,to,u,more,within2){let wide2=parseFloat(g.width),tall=parseFloat(g.height),fade=Number(g.opacity)*more.
fade;if(!(wide2>0)||!(tall>0)||fade<.02)return[];let own=new DOMMatrix(place2(g,wide2,tall,u,u)),at3=to?to.multiply(new DOMMatrix([1,0,0,1,e.offsetLeft/u,e.offsetTop/u])).multiply(
own):own,m=[at3.a,at3.b,at3.c,at3.d,at3.e,at3.f],look3=looks(g,u),size2={wide:wide2/u,tall:tall/u},room3=g.overflow==="hidden"?[m[4],m[5],m[4]+size2.wide,m[5]+size2.tall]:within2,text4=!e.
children.length&&e.textContent;return[...look3?[{...more,look:look3,...size2,m,fade,...within2&&{within:within2}}]:[],...text4?[{z:more.z,text:text4,mid:!0,colour:g.color,size:parseFloat(
g.fontSize)/u,...size2,m,fade}]:[],...[...e.children].flatMap(c=>boxed2(c,getComputedStyle(c),at3,u,{...more,fade},room3))]}var poseOf=({pack:pack3,shown})=>pack3.exact?pack3.exact(
...shown):pack3.draw(...shown);function look2(w,now2){let u=w.unit,[on=null,...also]=goings(w),pets=new Map(w.pets.map(p=>[p.root,p])),parts2=[],stages=[],crew=[],keys=new Map(goings(
w).flatMap(o=>(o.run.key?.things||[]).map(e=>[e,o.run]))),out=new Set(w.pets.flatMap(p=>p.scene?.unseen?[...p.scene.parts]:[])),said2="",dark=0;for(let e of w.layer.children){let pet=pets.
get(e);if(pet){let{player:q,pack:pack3}=pet,s2=pet.canvas.style;if(pet.gone||e.style.visibility==="hidden"||!q.shown)continue;let[id3,f,o]=q.shown,k=pet.cell,{from:_,mix:__,...plain3}=o;
id3==="selfie"&&(plain3.bare=!0);let behind2=sceneOf(pack3,id3,f,plain3);behind2&&(plain3.solo=!0,stages.push({by:pet.id,x:pet.x/u,...behind2})),parts2.push({z:2+(pet.row||0),pack:pack3,
shown:[id3,f,plain3],m:place2(s2,pack3.W*k,pack3.H*k,u,k),clip:shows(s2.clipPath,pack3.W,pack3.H,k),pet:pet.id,wears:[String(pet.wears),pet.colour??null]});let whole6=!pet.side&&!pet.
sink&&!pet.leaving&&!pet.held&&pet.x-pet.half>=0&&pet.x+pet.half<=w.layer.clientWidth;crew.push({id:pet.id,x:pet.x/u,y:pet.y/u,floor:under2(w,pet)/u,half:pet.half/u,high:pet.high/u,
anim:id3,f,wear:String(pet.wears),whole:whole6,good:whole6&&middle2(pack3,id3,f,o.cycles),calm:!pet.busy&&!pet.air});continue}if(e.classList.contains("pxm-say"))continue;if(e.classList.
contains("pxm-shade")){dark=Math.max(dark,Math.round(Number(getComputedStyle(e).opacity)*100)/100);continue}if(on&&e.classList.contains("pxm-parcel")||out.has(e)||e.classList.contains(
"pxm-snap"))continue;let c=e.tagName==="CANVAS"?e:e.querySelector("canvas"),s=e.style,fade=s.opacity===""?1:Number(s.opacity);if(c){let water=waterOn(c);if(water){let about=w.pets.
find(p=>p.id===on?.by)?.x??0,[x0,y0,wide3]=[s.left,s.top,s.width].map(parseFloat);if(about<x0||about>x0+wide3)continue;let m2=place2(c.style,0,0,u,u);m2[4]+=x0/u,m2[5]+=y0/u,m2[4]+=
Math.max(0,Math.round((about/u-m2[4]-water.w/2)/water.long))*water.long,parts2.push({z:deep(e),w:water.w,h:water.h,px:water.px,m:m2,clip:null,fade:1});continue}let d=onCanvas(c),k=d&&
parseFloat(c.style.width||s.width)/d.w;if(!d||!(k>0)||!fade)continue;let m=place2({transform:s.transform,transformOrigin:s.transformOrigin},d.w*k,d.h*k,u,k);parts2.push({z:deep(e),
w:d.w,h:d.h,px:d.px,m,clip:shows(s.clipPath,d.w,d.h,k),fade,...keys.has(e)&&{key:keys.get(e)}});continue}let g=getComputedStyle(e),wide2=parseFloat(g.width),tall=parseFloat(g.height),
text4=e.classList.contains("pxm-shout")&&e.textContent;if(!(!(wide2>0)||!(tall>0)||Number(g.opacity)<.02))if(text4)parts2.push({z:4,text:text4,colour:g.color,size:parseFloat(g.fontSize)/
u,m:place2(g,wide2,tall,u,u),wide:wide2/u,tall:tall/u,fade:Number(g.opacity)});else{let l=boxed2(e,g,null,u,{z:deep(e),fade:1,...keys.has(e)&&{key:keys.get(e)}});for(let{look:look3,
...p}of l)parts2.push(look3&&Object.keys(look3).join()==="colour"?{...p,colour:look3.colour,wide:Math.max(1,Math.round(p.wide)),tall:Math.max(1,Math.round(p.tall))}:{...p,...look3&&
{look:look3}})}}let says=p=>p?.bubble&&!p.bubble.own&&!p.asking&&p.bubble.tagName==="DIV"?p.bubble.textContent:"";if(on)for(let p of[on.run.pet,...also.length?[]:w.pets])said2||=says(
p);for(let o of also)o.said=says(o.run.pet);return parts2.sort((a,b)=>a.z-b.z),{t:now2,on,...also.length&&{also},parts:parts2,crew,said:said2,...dark&&{dark},...stages.length&&{stages}}}
var Moments=class{constructor(world,tape2=null){this.world=world,this.list=[],this.tape=tape2}start(){this.timer||=setInterval(()=>this.step(),EVERY)}stop(){this.timer=clearInterval(
this.timer),this.list=[]}step(now2=performance.now()){let w=this.world();if(!w||w.empty){this.list=[];return}this.tape?.attach(w,()=>w.pets.some(p=>p.scene?.open));let last=this.list.
at(-1),busy=w.pets.some(p=>p.scene||p.busy);if(last&&!busy&&!last.busy&&now2-last.t<EVERY*4)return;this.list.push({...look2(w,now2),busy});let runs2=x=>[x.on,...x.also||[]].flatMap(
o=>o?.run||[]),here=runs2(this.list.at(-1)),late=here.length?here:runs2(this.list.findLast(x=>x.on&&now2-x.t<BACK)||{}),first=this.list.find(x=>runs2(x).some(r=>late.includes(r)))?.
t??1/0;this.list=this.list.filter(x=>now2-x.t<BACK||x.t>=first&&(now2-x.t<LONG||x.on?.key&&late.includes(x.on.run)))}};var BEST={gus:{wall:["dizzy",20],scream:["scream",81],reeds:["reeds",46],golden:["golden",54],snowgoose:["snowgoose",61],thief:["mine",16],crate:["crate",85],migrate:["flap",11],choir:[
"flap",8],flake:["flake",38]},rollo:{disco:["groove",24],lick:["egg-lick",17],snowballs:["egg-snowed",5],plane:["look",7,5],wire:[],chomp:.6,giant:["egg-freeze",24],gold:["idle-fro\
nt",20],ghost:["idle-calm",27],yarn:["egg-run",48,9],shark:["fright",8],dodge:["egg-dodge",40],firefly:["egg-firefly",15]},bruno:{wall:["hearts",20],yuzus:["yuzus",121],trojan:["tr\
ojan",108],flock:["sneeze",20],flood:["float",41],flake:["flake",48],sub:["sub",25],blocks:["blocks",83],noodle:["noodle",81],space:["ride",63],fanfare:["fanfare",106],snowcap:["sn\
owcap",74]},cobble:{saber:["saber",37],chase:["run",58],party:["fireworks",22],pebbles:["tapcall",40],space:["stars",4],wish:["stars",54],boulder:["boulder",41,15]},moby:{wall:["di\
zzy",28],lonely:["sink",63,5],sky:["fly",20,18],birds:["birds",66],balloon:["balloon",76],petunia:["petunia",26],angry:["smash",43],snowwhale:["snowwhale",62],blocks:["blocks",106],
pop:["stare",22],frozen:["frozen",47],rainbow:["rainbow",28],orchestra:["orchestra",51],space:["balloon",71],caught:["caught",21]},brick:{rival:["dance",15],wall:["knock",14],kiln:[
"kiln",63],igloo:["igloo",122],snowcube:["snowcube",117,6],oz:["oz",124],army:["scared",8],tungsten:["tungsten",166],qblock:["qblock",61],portal:["portal",60],thinker:["thinker",136],
rave:["rave",65],anvil:["anvil",60],pyramid:["proud",8]},nimbo:{wall:["dizzy",20],thumbs:["thumbs",91,9],hamster:["hamster",41],snake:["scared",62],clip:["clip",34],dialup:["dialup",
150],corner:["fly",45],shapes:["shapes",94],goblins:["goblins",164],angel:["angel",120],rival:["dance",15],hal:["hal",113]},nook:{wall:["dizzy",20],sudo:["sudo",112],football:["foo\
tball",69],balcony:["balcony",151],rubber:["rubber",172],droste:["droste",70],advent:["advent",170],vim:["vim",111],tumble:["tumble",175],tap:["tap",174],rmrf:["rmrf",98],puppet:["\
puppet",92],train:["train",186],bigbad:["bigbad",44]},dunk:{rabbit:["rabbit",37],clockwork:["clockwork",65],cargo:["cargo",44],hook:["hook",74],vault:["vault",111],agent:["agent",69],
decoy:["decoy",73],detective:["detective",44],fog:["fog",112],shield:["shield",65],lake:["lake",99],band:["band",80],raft:["raft",128],jekyll:["jekyll",80],rolls:["rolls",44],silly:[
"silly",26],teaparty:["teaparty",122],coat:["coat",128],newton:["newton",41],season:["season",41],nessie:["nessie",96],question:["question",107],poppins:["poppins",76],flake:["flak\
e",32],snowduck:["snowduck",65],icehole:["icehole",111],midnight:["midnight",122],announce:["announce",80]},mop:{wall:["dizzy",20],cousin:["cousin",72],emperor:["emperor",148],player:[
"player",106],credits:["credits",125],drama:["drama",119],two:["two",66],justice:["justice",117],swing:["swing",171],abbey:["abbey",131],selfie:["selfie",92],carpet:["carpet",120],
mop:["mop",147],rapunzel:["rapunzel",125],barber:["barber",102],coyote:["coyote",114],luck:["luck",106],cowbell:["cowbell",117],quiff:["quiff",125],thread:["thread",111],noon:["noo\
n",106],circle:["circle",88],chess:["chess",143],optician:["optician",143],flake:["flake",69],slalom:["slalom",119],pole:["pole",69],guard:["guard",66]},lump:{boss:["boss",88],longcat:[
"longcat",84],cheshire:["cheshire",68],schrod:["schrod",88],plead:["plead",61],piper:["piper",104],pea:["pea",104],blimp:["blimp",92],belt:["belt",88],vacuum:["vacuum",72],strike:[
"strike",72],cucumber:["cucumber",76],loaf:["loaf",115],serenade:["serenade",70],flap:["flap",81],liquid:["liquid",100],maneki:["maneki",75],lion:["lion",88],sawn:["sawn",115],xray:[
"xray",115],dejavu:["dejavu",115],sumo:["sumo",130],keyspam:["keyspam",92],flake:["flake",40],snowcat:["snowcat",94],fanfare:["fanfare",57],audit:["audit",80],wall:["knead",20],space:[
"blimp",92]},noodle:{wall:["dizzy",20],prince:["prince",125],grapes:["grapes",145],genie:["genie",65],feather:["feather",85],signal:["signal",85],mirage:["mirage",45],harvest:["har\
vest",145],count:["count",65],plug:["plug",105],armchair:["armchair",105],horse:["horse",125],sandman:["sandman",105],dream:["dream",125],nine:["nine",85],twin:["twin",85],globe:["\
globe",85],say:["say",105],tomb:["tomb",145],alarm:["alarm",85],pin:["pin",45],theremin:["theremin",105],hourglass:["hourglass",65],anubis:["anubis",65],flake:["flake",65],snowglobe:[
"snowglobe",105],telemark:["telemark",85],spindle:["spindle",200]}},bestOf=(id3,egg2)=>Array.isArray(BEST[id3]?.[egg2])?BEST[id3][egg2]:void 0,isBest=(m,c)=>{let b=bestOf(m.on?.by,
m.on?.id);return b&&(b[0]?c?.anim===b[0]&&Math.abs(c.f-b[1])<(b[2]||3):!c?.anim)},SAYS={},seenBest=(list5,on)=>!(bestOf(on.by,on.id)||SAYS[on.by]?.includes(on.id))||list5.some(m=>m.
on?.run===on.run&&(m.on.key||isBest(m,m.crew.find(c=>c.id===on.by)))),boxes=new WeakMap;function boxOf(px,w,h){if(boxes.has(px))return boxes.get(px);let q=px;isKept(px)&&px.fill(q=
new Uint32Array(w*h));let[a,b,c,d]=[w,h,-1,-1];for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)q[i]&&(x<a&&(a=x),x>c&&(c=x),y<b&&(b=y),d=y);let box3=c<0?null:[a,b,c+1,d+1];return boxes.
set(px,box3),box3}var drawnPart=p=>p.pack?p.px||=poseOf(p):p.px;function spot(p){let w=p.pack?.W??p.w??p.wide,h=p.pack?.H??p.h??p.tall,box3=p.pack||p.px?boxOf(drawnPart(p),w,h):[0,
0,w,h];if(!box3||(p.clip&&(box3=[Math.max(box3[0],p.clip[0]),Math.max(box3[1],p.clip[1]),Math.min(box3[2],p.clip[2]),Math.min(box3[3],p.clip[3])]),box3[2]<=box3[0]||box3[3]<=box3[1]))
return null;let[a,b,c,d,e,f]=p.m,xs=[],ys=[];for(let x of[box3[0],box3[2]])for(let y of[box3[1],box3[3]])xs.push(a*x+c*y+e),ys.push(b*x+d*y+f);return[Math.min(...xs),Math.min(...ys),
Math.max(...xs),Math.max(...ys)]}var around=(a,b)=>a&&b?[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]:a||b,SMALL=114,NEAR2=60,WIDE=254,LOOSE=24,
CLOSE=.4,HIGH=150,cast=(m,only2)=>{let l=m.on?[m.on.by,...m.on.with||[]]:[only2];return m.crew.filter(c=>l.includes(c.id))},boxAround=(m,c)=>m.parts.reduce((b,p)=>p.pet===c.id?around(
b,spot(p)):b,null)||[c.x-c.half,c.y-c.high,c.x+c.half,c.y],keyBox=m=>m.on?.key&&[...m.crew.filter(c=>m.on.key.includes(c.id)).map(c=>boxAround(m,c)),...m.parts.filter(p=>p.key===m.
on.run&&p.fade!==0).map(spot)].reduce(around,null);function frame(m,only2,stay=[]){let who2=cast(m,only2),box3=null,key=keyBox(m),must=key?who2.filter(c=>m.on.key.includes(c.id)):[],
first=key?null:who2.find(c=>c.id===m.on?.by)||who2[0],mid=key?(key[0]+key[2])/2:first?.x;if(first||key){let l=who2.filter(c=>!must.includes(c)).map(c=>({c,b:boxAround(m,c)})).sort(
(p,q)=>Math.abs(p.c.x-mid)-Math.abs(q.c.x-mid));who2=[...must],box3=key;for(let{c,b}of l){let all2=around(box3,b),more=stay.includes(c.id)?LOOSE:0;c!==first&&(all2[2]-all2[0]>WIDE+
more||all2[3]-all2[1]>HIGH+more)||(box3=all2,who2.push(c))}}let names=new Set(who2.map(c=>c.id));if(!box3){if(m.on)for(let p of m.parts){let s=p.px&&spot(p);s&&s[2]-s[0]<WIDE&&s[3]-
s[1]<HIGH&&(!box3||(s[2]-s[0])*(s[3]-s[1])>(box3[2]-box3[0])*(box3[3]-box3[1]))&&(box3=s)}if(!box3)return null}let far=m.on?NEAR2:3,near=[box3[0]-far,box3[1]-NEAR2*1.5,box3[2]+far,
box3[3]+12],all=[];for(let p of m.parts){if(p.pet){names.has(p.pet)&&all.push(p);continue}let s=spot(p);if(p.key&&p.key===m.on?.run){all.push(p);continue}if(!s||s[0]>near[2]||s[2]<
near[0]||s[1]>near[3]||s[3]<near[1])continue;all.push(p);let more=around(box3,s);p.px&&more[2]-more[0]<WIDE&&more[3]-more[1]<HIGH&&(box3=more)}return{parts:all,box:box3,who:who2}}var FACE=9,
pixelsOf=p=>{let{W:W8,H:H8}=p.pack,px=drawnPart(p);if(!isKept(px))return px;let q=pixels2.get(px);return q||(pixels2.set(px,q=new Uint32Array(W8*H8)),px.fill(q)),q},pixels2=new WeakMap;
function hidden(parts2,by={}){let top=new Map,all={};for(let p of parts2){if(!p.pet||!p.pack)continue;let{W:W8,H:H8,mouth,feet,body}=p.pack,px=pixelsOf(p),[a,b,c,d,e,f]=p.m,[l,t,r,
u]=p.clip||[0,0,W8,H8],[ahead,up]=mouth||[body.w*.4,body.h*.5],way=p.shown[2]?.dir===1?1:-1,[mx,my]=[feet.x+way*ahead,feet.y-up-4],n=all[p.pet]||=[0,0,0,0];for(let y=Math.max(0,t|0);y<
Math.min(H8,u);y++)for(let x=Math.max(0,l|0);x<Math.min(W8,r);x++){if(!px[y*W8+x])continue;let at3=Math.round(a*x+c*y+e+(by[p.pet]||0))*8192+Math.round(b*x+d*y+f),face2=Math.abs(x-
mx)<=FACE&&Math.abs(y-my)<=FACE,was=top.get(at3);was&&was[0]!==p.pet&&(all[was[0]][1]++,was[1]&&all[was[0]][3]++),n[0]++,face2&&n[2]++,top.set(at3,[p.pet,face2])}}return Object.fromEntries(
Object.entries(all).map(([id3,[n,k,f,g]])=>[id3,[k/(n||1),g/(f||1)]]))}var DULL=/^(idle|walk|run|sway|look|roof|stare|sneak)/,ASLEEP=/^(sleep|oneleg|nap|hang-sleep)/;function worth(m,only2){
let x=frame(m,only2);if(!x)return 0;let[a,b,c,d]=x.box,all=(c-a)*(d-b),seen=new Set;for(let p of x.parts){let s=(p.pack||p.px)&&spot(p);if(s&&s[2]-s[0]<WIDE&&s[3]-s[1]<HIGH)for(let u=s[0]>>
2;u<s[2]/4;u++)for(let v=s[1]>>2;v<s[3]/4;v++)seen.add(u*4096+v)}let sum=seen.size*16,group=m.on?.kind==="group",many=group||m.on?.with?.length>0,does=c2=>ASLEEP.test(c2.anim)&&m.on.
id!=="lullaby"?0:DULL.test(c2.anim)?.35:1,lead2=x.who.find(c2=>c2.id===m.on?.by),busy=group?(x.who.reduce((n,c2)=>n+does(c2),0)/x.who.length+(lead2?does(lead2):0))/2:1,good=x.who.length?
x.who.filter(p=>p.good).length/x.who.length:1,fits3=m.on?.key?1:Math.min(1,(many?WIDE:SMALL)/(c-a),HIGH/(d-b));return(.1+good)*(.3+busy)*(.3+x.who.length/(cast(m,only2).length||1))*
Math.sqrt(sum)*(.4+.6*Math.min(1,sum/all))*fits3**2*(group?1.1-Math.min(1,Math.max(0,...Object.values(hidden(x.parts)).map(([a2,b2])=>Math.max(a2,b2)))):1)*(group&&m.on.id==="tower"?
((d-b)/40)**3:1)*(group&&m.on.id==="carol"&&!m.said?.2:1)*(isBest(m,x.who[0])?99:1)*(m.on?.key?999:1)*(m.on?.best?99*m.on.key.length:1)}var RANK={egg:2,group:1};function*picks(list5,only2){
if(!list5.length)return null;let last=list5.at(-1),on=list5.reduce((best3,m)=>m.on&&(!best3||RANK[m.on.kind]>=RANK[best3.kind])?m.on:best3,null),from2=0,to=list5.length-1;if(on){from2=
list5.findIndex(m=>m.on?.run===on.run),to=list5.findLastIndex(m=>m.on?.run===on.run);let what2=m=>m?.crew.find(c=>c.id===on.by)?.anim,before2=what2(list5[from2-1]),after=list5.findIndex(
(m,i)=>i>from2&&i<=to&&what2(m)!==before2);before2&&before2===what2(list5[from2])&&before2!==on.id&&after>0&&(from2=after)}else from2=list5.findIndex(m=>last.t-m.t<1500);let at3=to,
best2=-1,share3=BEST[on?.by]?.[on?.id],then=share3>0?list5[from2].t+share3*(list5[to].t-list5[from2].t):NaN;for(let i=from2;i<=to;i++){let v=(Math.abs(list5[i].t-then)<400?99:1)*worth(
nearer(list5[i]),only2??on?.by);(v>best2||!on&&v===best2)&&([at3,best2]=[i,v]),yield}return{at:at3,from:from2,to,on}}function pick(...a){let steps5=picks(...a);for(;;){let{done,value:value2}=steps5.
next();if(done)return value2}}var CLEAR2=[[.06,.02],[.15,.05],[.3,.12],[1,.12]],over2=(parts2,by,[some4,face2])=>Object.entries(hidden(parts2,by)).filter(([,[a,b]])=>a>some4||b>face2),
BLOCK="*";function apart(list5,i){let m=list5[i],x=m.on?.kind==="group"&&frame(m);if(!x||x.who.length<2)return list5;let as=id3=>m.on.key?.includes(id3)?BLOCK:id3,names=new Set(x.who.
map(c=>c.id)),parts2=x.parts.filter(p=>p.pet&&p.pack&&names.has(p.pet)).map(p=>as(p.pet)===p.pet?p:{...p,pet:BLOCK});if(!over2(parts2,{},CLEAR2[0]).length)return list5;let l=[...new Set(
x.who.map(c=>as(c.id)))].map(id3=>{let c=x.who.find(c2=>as(c2.id)===id3),[a,,b]=parts2.filter(p=>p.pet===id3).reduce((q,p)=>around(q,spot(p)),null)||[c.x,0,c.x];return{id:id3,x:id3===
BLOCK?(a+b)/2:c.x,a,b}}).sort((p,q)=>p.x-q.x),by=null,most=null;for(let much of CLEAR2){let goes={[l[0].id]:0};for(let k=1;k<l.length;k++){let{id:id3}=l[k],there=parts2.filter(p=>p.
pet in goes||p.pet===id3);for(goes[id3]=goes[l[k-1].id];goes[id3]<WIDE&&over2(there,goes,much).length;)goes[id3]+=2}if(Math.max(...l.map(c=>c.b+goes[c.id]))-Math.min(...l.map(c=>c.
a+goes[c.id]))<=WIDE){by=goes;break}most=goes}if(!by&&m.on.key?.length>1)return list5;by||=most;let mid=Math.round((Math.min(...Object.values(by))+Math.max(...Object.values(by)))/2);
for(let id3 in by)by[id3]-=mid;if(BLOCK in by)for(let id3 of m.on.key)by[id3]=by[BLOCK];return list5.map(q=>{let at3=q.crew.filter(c=>c.id in by).sort((c,d)=>c.x-d.x),near=v=>{let k=at3.
findIndex(c2=>c2.x>=v);if(!at3.length)return 0;if(k<1)return by[at3.at(k).id];let[c,d]=[at3[k-1],at3[k]];return Math.round(by[c.id]+(by[d.id]-by[c.id])*(v-c.x)/(d.x-c.x))};return{...q,
crew:q.crew.map(c=>({...c,x:c.x+(by[c.id]||0)})),parts:q.parts.map(p=>{let s=!p.pet&&spot(p),go=p.pet?by[p.pet]||0:s&&s[2]-s[0]<WIDE?near((s[0]+s[2])/2):0;return go?{...p,m:[...p.m.
slice(0,4),p.m[4]+go,p.m[5]]}:p})}})}var AIR=4,NARROW=WIDE-10;function closer(m){if(!m.on)return null;let key=keyBox(m),has2=c=>(m.on.key||[m.on.by]).includes(c.id),who2=cast(m).filter(
c=>m.parts.some(p=>p.pet===c.id)),blocks=boxes3=>boxes3.toSorted((a,b)=>a[0]-b[0]).reduce((all,[a,,b])=>{let last=all.at(-1);return last&&a<=last[1]+AIR?last[1]=Math.max(last[1],b):
all.push([a,b]),all},[]),fits3=boxes3=>blocks(boxes3).reduce((n,[a,b])=>n+b-a+AIR,-AIR)<=NARROW,boxes2=[...who2.filter(has2).map(c=>boxAround(m,c)),...key?m.parts.filter(p=>p.key===
m.on.run&&p.fade!==0).map(spot):[]].filter(Boolean);if(!boxes2.length)return null;let mid=(Math.min(...boxes2.map(b=>b[0]))+Math.max(...boxes2.map(b=>b[2])))/2;for(let c of who2.filter(
c2=>!has2(c2)).sort((p,q)=>Math.abs(p.x-mid)-Math.abs(q.x-mid))){let more=[...boxes2,boxAround(m,c)];fits3(more)&&(boxes2=more)}let l=blocks(boxes2),wide2=l.at(-1)[1]-l[0][0];if(wide2<=
NARROW)return null;let gaps=l.slice(1).map(([a],i)=>a-l[i][1]-AIR),free2=gaps.reduce((a,b)=>a+b,0),k=free2&&Math.min(1,(wide2-NARROW+2)/free2);if(!k)return null;let goes=[0];for(let g of gaps)
goes.push(goes.at(-1)-g*k);return x=>{let i=l.findLastIndex(([a])=>x>=a);return i<0?0:x<=l[i][1]||i===l.length-1?Math.round(goes[i]):Math.round(goes[i]+(goes[i+1]-goes[i])*(x-l[i][1])/
(l[i+1][0]-l[i][1]))}}var bent=(p,to)=>{let[a,b,c,d,e,f]=p.m,h=p.tall/2,x0=e+c*h,y0=f+d*h,x1=x0+a*p.wide,p0=x0+to(x0),dx=x1+to(x1)-p0,dy=b*p.wide,wide2=Math.hypot(dx,dy),[cos,sin]=[
dx/wide2,dy/wide2];return{...p,wide:wide2,m:[cos,sin,-sin,cos,p0+sin*h,y0-cos*h]}},moved2=(m,to)=>{let by=new Map(m.crew.map(c=>[c.id,to(c.x)]));return{...m,crew:m.crew.map(c=>({...c,
x:c.x+by.get(c.id)})),parts:m.parts.map(p=>{if(p.key&&p.wide>8&&p.m[1])return bent(p,to);if(!p.pet&&!p.px&&!p.key&&p.wide>30&&p.tall<12&&!p.m[1]){let x0=p.m[4]+to(p.m[4]),x1=p.m[4]+
p.wide+to(p.m[4]+p.wide);return x1>x0?{...p,wide:x1-x0,m:[...p.m.slice(0,4),x0,p.m[5]]}:p}let s=!p.pet&&spot(p),has2=s&&m.crew.find(c=>Math.abs((s[0]+s[2])/2-c.x)<c.half),go=p.pet?
by.get(p.pet)||0:s?has2&&!p.key?by.get(has2.id):to((s[0]+s[2])/2):0;return go?{...p,m:[...p.m.slice(0,4),p.m[4]+go,p.m[5]]}:p})}},nearer=m=>{let to=closer(m);return to?moved2(m,to):
m};function moveUp(list5,i){if(list5[i].on&&list5[i].on.id!=="selfie"){let to=closer(list5[i]);return to?list5.map(m2=>moved2(m2,to)):list5}let m=list5[i],who2=m.on?.id==="selfie"?
cast(m):[];if(who2.length<2)return list5;let xs=who2.map(c=>c.x),mid=(Math.max(...xs)+Math.min(...xs))/2,l=who2.map(c=>{let[a,,b]=boxAround(m,c);return{...c,a,b}}),goes=(c,f2)=>Math.
round((mid-c.x)*(1-f2)),wide2=f2=>Math.max(...l.map(c=>c.b+goes(c,f2)))-Math.min(...l.map(c=>c.a+goes(c,f2))),f=1;for(;f>CLOSE&&wide2(f)>WIDE;)f-=.05;if(f===1)return list5;let by=new Map(
l.map(c=>[c.id,goes(c,f)]));return list5.map(x=>({...x,crew:x.crew.map(c=>({...c,x:c.x+(by.get(c.id)||0)})),parts:x.parts.map(p=>by.get(p.pet)?{...p,m:[...p.m.slice(0,4),p.m[4]+by.
get(p.pet),p.m[5]]}:p)}))}var whose=(name,what2)=>`${name}’${/s$/i.test(name)?"":"s"} ${what2}`;var pictures_exports={};__export(pictures_exports,{KINDS:()=>KINDS6,airmail:()=>airmail_exports,backdrop:()=>backdrop,book:()=>book_exports,clothes:()=>clothes_exports,layOut:()=>layOut,
little:()=>little_exports,lookOf:()=>lookOf,moving:()=>moving,paper:()=>paper_exports,partsOf:()=>partsOf2,png:()=>png,ready:()=>ready,show:()=>show2,spanOf:()=>spanOf,storyPages:()=>storyPages,
strip:()=>strip,take:()=>take2,talking:()=>talking,theirs:()=>theirs,thumbs:()=>thumbs,wornBy:()=>wornBy});var sheet2=(w,h)=>{let c=document.createElement("canvas");c.width=w,c.height=h;let x=c.getContext("2d");return x.imageSmoothingEnabled=!1,[c,x]};function print(to,parts2,x,y){for(let p of parts2){
let[a,b,c,d,e,f]=p.m;if(to.save(),to.globalAlpha=p.fade??1,p.within){let[l,t,r,u]=p.within.map(Math.round);to.beginPath(),to.rect(l+x,t+y,r-l,u-t),to.clip()}if(to.setTransform(a,b,
c,d,e+x,f+y),p.pack||p.px||p.sheet){let w=p.pack?.W??p.sheet?.width??p.w,h=p.pack?.H??p.sheet?.height??p.h,o=p.sheet||sheet2(1,1)[0];p.sheet||paint(o,w,h,p.pack?p.px||=poseOf(p):p.
px);let[l,t,r,u]=p.clip||[0,0,w,h];r>l&&u>t&&to.drawImage(o,l,t,r-l,u-t,l,t,r-l,u-t)}else p.text?(to.font=`700 ${p.size}px system-ui, sans-serif`,to.textBaseline=p.mid?"middle":"to\
p",p.mid?to.textAlign="center":(to.fillStyle="#2a2145",to.fillText(p.text,1,1)),to.fillStyle=p.colour,to.fillText(p.text,p.mid?p.wide/2:0,p.mid?p.tall/2:0)):p.look?paintBox(to,p.wide,
p.tall,p.look):(to.fillStyle=p.colour,to.fillRect(0,0,p.wide,p.tall));to.restore()}}var TITLE="Pixel Mascots",SMALL2="Pixel Mascots Small",DARK="#2b2433",SMALLS=`'${SMALL2}', system-ui, sans-serif`,FOREIGN=/[^\u0000-\u024f\u1e00-\u206f\u20ac]/,TALL=14,JERSEY=1400/
75,hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix2=(a,b,t)=>"#"+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,"0")).join(""),BAYER=[0,8,2,10,12,4,
14,6,3,11,1,9,15,7,13,5],grain=(x,y)=>(BAYER[(y&3)*4+(x&3)]+.5)/16,dice=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+2654435769|0,((s^s>>>13)>>>0)/4294967296);function make(w,h){let c=document.
createElement("canvas");c.width=w,c.height=h;let x=c.getContext("2d",{willReadFrequently:!0});return x.imageSmoothingEnabled=!1,[c,x]}var box=(x,colour3,a,b,w=1,h=1)=>{x.fillStyle=
colour3,x.fillRect(Math.round(a),Math.round(b),w,h)},dim=(x,cut2,w,h)=>{cut2?.dark&&(x.globalAlpha=cut2.dark,box(x,"#07060f",0,0,w,h),x.globalAlpha=1)},line=(x,colour3,a,b,w,h)=>{box(
x,colour3,a,b,w,1),box(x,colour3,a,b+h-1,w,1),box(x,colour3,a,b,1,h),box(x,colour3,a+w-1,b,1,h)},dots2=(x,rows,colours,a,b)=>rows.forEach((r,j)=>[...r].forEach((k,i)=>k!=="."&&box(
x,colours[k],a+i,b+j))),inks=new Map;function ink(text4){if(inks.has(text4))return inks.get(text4);let z=8,font=FOREIGN.test(text4)?`700 ${TALL*z}px ${SMALLS}`:`${JERSEY*z}px '${TITLE}\
'`,[,ask]=make(1,1);ask.font=font;let w=Math.ceil(ask.measureText(text4).width/z)+4,h=28,base=20,[,big]=make(w*z,h*z);big.font=font,big.fillText(text4,z,base*z);let{data}=big.getImageData(
0,0,w*z,h*z),[c,x]=make(w,h),left=w,right=-1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)data[((j*z+z/2)*w*z+i*z+z/2)*4+3]>127&&(x.fillRect(i,j,1,1),left=Math.min(left,i),right=Math.max(
right,i));let got={c,left,w:Math.max(0,right-left+1),base};return inks.size>200&&inks.clear(),inks.set(text4,got),got}function measure(text4,size2){let[,x]=make(1,1);return x.font=
`700 ${size2}px ${SMALLS}`,x.measureText(text4).width}var wide=text4=>FOREIGN.test(text4)?measure(text4,TALL):ink(text4).w,ALIGN={left:0,center:.5,right:1};function title(x,text4,a,y,{
colour:colour3=DARK,align="left",edge}={}){let k=ink(text4),at3=Math.round(a-k.w*ALIGN[align])-k.left,[c,o]=make(k.c.width,k.c.height),put2=(col,dx,dy)=>{o.globalCompositeOperation=
"copy",o.drawImage(k.c,0,0),o.globalCompositeOperation="source-in",o.fillStyle=col,o.fillRect(0,0,c.width,c.height),x.drawImage(c,at3+dx,Math.round(y)-k.base+dy)};if(edge)for(let i=-1;i<=
1;i++)for(let j=-1;j<=2;j++)put2(edge,i,j);put2(colour3,0,0)}function split2(text4,n,long2){let w=text4.split(" ");if(n<2||w.length<2)return[text4];let best2=null;for(let i=1;i<w.length;i++){
let l=[w.slice(0,i).join(" "),w.slice(i).join(" ")],most=Math.max(...l.map(long2));(!best2||most<best2.most)&&(best2={l,most})}return best2.l}var Print=class{constructor(w,h){[this.
c,this.x]=make(w,h),this.w=w,this.h=h,this.words=[]}small(text4,x,y,{colour:colour3=DARK,align="left",size:size2=7.4,most,edge}={}){text4&&this.words.push({text:text4,x,y:y-.2,colour:colour3,
align,size:size2,most,edge})}title(text4,x,y,{most=1/0,lines:lines2=2,align="left",step:step2=16,...o}={}){let fits3=[1,2].slice(0,lines2).map(n=>split2(text4,n,wide)).find(q=>q.every(
t=>wide(t)<=most));return fits3&&FOREIGN.test(text4)?(fits3.forEach((t,i)=>this.small(t,x,y+i*step2,{...o,align,size:TALL})),fits3.length):fits3?(fits3.forEach((t,i)=>title(this.x,
t,x,y+i*step2,{...o,align})),fits3.length):(split2(text4,2,t=>t.length).forEach((t,i)=>this.small(t,x,y-6+i*10,{...o,align,size:9.4,most})),2)}window(x,y,under4,over4){this.hole={x,
y,w:under4.width,h:under4.height,under:under4,over:over4}}};function letter(x,words2,k){x.textBaseline="alphabetic";for(let w of words2){x.textAlign=w.align;let{size:size2}=w;x.font=
`700 ${size2*k}px ${SMALLS}`;let is=x.measureText(w.text).width/k;w.most&&is>w.most&&(x.font=`700 ${(size2*=w.most/is)*k}px ${SMALLS}`),w.edge&&(x.strokeStyle=w.edge,x.lineWidth=2*
k,x.lineJoin="round",x.strokeText(w.text,w.x*k,w.y*k)),x.fillStyle=w.colour,x.fillText(w.text,w.x*k,w.y*k)}}function develop(print2,k,cut2,dx,dy,to){let{hole}=print2,[c,x]=to||make(
print2.w*k,print2.h*k);if(x.imageSmoothingEnabled=!1,x.drawImage(print2.c,0,0,print2.w*k,print2.h*k),hole){let see=make(hole.w,hole.h),f=k/(print2.far||1);see[1].drawImage(hole.under,
0,0),dim(see[1],cut2,hole.w,hole.h),cut2&&see[1].drawImage(cut2,dx,dy),hole.over&&see[1].drawImage(hole.over,0,0),x.imageSmoothingEnabled=f%1>0,x.drawImage(see[0],hole.x*k,hole.y*k,
hole.w*f,hole.h*f)}return letter(x,print2.words,k),[c,x]}var SHEET={w:264,h:184,most:300},FLOOR=160,SIDE=2500,MOST2=240;function ground(who2){if(!who2.length)return null;let l=who2.filter(p=>Math.abs(p.y-p.floor)<3);return l.length?Math.
max(...l.map(p=>p.floor)):Math.min(...who2.map(p=>p.floor))}function aim(m,only2){let x=frame(m,only2);if(!x)return null;let[a,b,c,d]=x.box,stands=ground(x.who)??d,floor=Math.round(
Math.max(stands,d-6)),left=Math.round((a+c)/2-SHEET.w/2),up=Math.round(Math.min(floor-FLOOR,b-10)),tall=Math.min(SHEET.most,Math.max(SHEET.h,floor-up+SHEET.h-FLOOR));return{left,up,
tall,who:x.who.map(p=>p.id),ground:floor-up,box:[Math.max(0,a-left),Math.max(0,b-up),Math.min(SHEET.w,c-left),Math.min(tall,d-up)].map(Math.round)}}function stageIn(l,at3,lead2){let all=l.
flatMap(m=>m.stages||[]).filter(s=>at3.who.includes(s.by));return all.find(s=>s.by===lead2)||all[0]}function cutOut(m,at3,only2){let[c,x]=make(SHEET.w,at3.tall),parts2=frame(m,only2,
at3.who)?.parts.filter(p=>!p.pet||at3.who.includes(p.pet));parts2&&print(x,parts2,-at3.left,-at3.up),m.dark&&(c.dark=m.dark);let on=stageIn([m],at3,only2)?.on;return on!==void 0&&(c.
on=on),c}var some3=(l,n,here)=>{let k=l.length/Math.max(1,n);return k<=1?l:l.filter((x,q)=>x===here||!q||Math.floor(q/k)!==Math.floor((q-1)/k)).slice(0,n)};function round(list5,i,from2=0){
let{t,on}=list5[i],all=list5.filter(m=>on?m.on?.run===on.run:Math.abs(m.t-t)<=SIDE),before2=all.filter(m=>m.t<from2),few2=Math.min(before2.length,MOST2/6),l=all.length<=MOST2?all:[
...some3(before2,few2,list5[i]),...some3(all.slice(before2.length),MOST2-few2,list5[i])];return{l,still:Math.max(0,l.indexOf(list5[i]))}}var made=new Map,form=(kind,o)=>{let lang=language(),key=`${lang} ${JSON.stringify(o)}`;return made.has(key)||made.set(key,new Intl[kind](lang==="en"?"en-GB":lang,o)),made.get(key)},
day=o=>form("DateTimeFormat",o),longDate=at3=>day({day:"numeric",month:"long",year:"numeric"}).format(at3),monthYear=at3=>day({month:"long",year:"numeric"}).format(new Date(at3)),weekday=at3=>{
let s=day({weekday:"long"}).format(at3);return s[0].toUpperCase()+s.slice(1)},month=at3=>{let s=day({month:"short"}).format(at3).replace(".","").toUpperCase();return/^\d/.test(s)?s:
s.slice(0,3)},both=list5=>form("ListFormat",{type:"conjunction"}).format(list5),low=s=>language()==="de"?s:s.toLowerCase();var SEASONS2=["winter","spring","summer","autumn"],seasonAt=d=>SEASONS2[Math.floor((d.getMonth()+1)%12/3)],darkAt=d=>d.getHours()<6||d.getHours()>20,lookAt=(scene,d)=>({scene,season:seasonAt(
d),dark:darkAt(d)});function backdrop({w,h,feet,ms=0,scene,season,dark,stage,on=1,aside:aside2=Math.round((w-SHEET.w)/2)}){let[c,x]=make(w,h);if(stage){let at3=Math.max(0,Math.min(
w-1,aside2+stage.x)),p2=backgrounds_exports.stageOf(stage.scene,w,h,{feet,middle:stage.flip?w-1-at3:at3,on,flip:stage.flip}),[one3,y]=make(w,h);return y.putImageData(new ImageData(
p2.data,w,h),0,0),stage.flip&&x.setTransform(-1,0,0,1,w,0),x.drawImage(one3,0,0),x.setTransform(1,0,0,1,0,0),c}let p=backgrounds_exports.cut(scene,w,h,{feet,season,dark,f:Math.floor(
ms/1e3*backgrounds_exports.SPEED)});return x.putImageData(new ImageData(p.data,w,h),0,0),c}var two=n=>String(n).padStart(2,"0"),dayOf=d=>`${two(d.getDate())}/${two(d.getMonth()+1)}`,dateOf=d=>`${dayOf(d)}/${d.getFullYear()}`,clockOf=d=>`${two(d.getHours())}:${two(d.getMinutes())}`,
SCENES2={selfie:"Selfie!",party:"The party",heroes:"Heroes",race:"The race",snow:"Snowball fight",chase:"After you!",wake:"Good morning!",fish:"My fish!",ice:"On the ice",lullaby:"\
The lullaby",tower:"The tower",campfire:"Around the fire",birthday:"Happy birthday!",newyear:"Happy New Year!",cupcake:"One month already!",fountain:"The fountain",bath:"The hot ba\
th",ride:"Hold on tight",hat:"Nice hat!",tongue:"Snack attack",revenge:"Getting even",peck:"Bird attack",nest:"The new nest",spell:"A bit of magic",setfree:"Swim away!",morning:"Go\
od morning!",hatjet:"Up it goes",hide:"Hide and seek",goal:"Goal!",copy:"Copycat",band:"The band",carol:"The carol",story:"A scary story",photo:"Say cheese!",yawn:"So sleepy",share:"\
For you",sit:"Side by side",huff:"Not talking",block:"No way past",unplug:"Lights out",soak:"A bit of rain",shock:"Bzzt!",behind:"It wasn’t me",shove:"Move along",steal:"Mine now",
listen:"Good music",housecall:"Come on in",squatter:"That is my nest!",court:"At court",dragon:"The knight and the dragon",sorry:"Sorry about that",line:"My side, your side",tellhim:"\
Pass it on",rub:"The line is gone",shake:"The secret handshake",finish:"Two voices, one sentence",keep:"Half for a friend",door:"Welcome back!",standup:"Hands off!",sauna:"In the s\
auna",siesta:"A quiet hour",contest:"Who sleeps longer",cycle:"Round it goes",repairs:"Fixing the house",hotel:"A room for the night",weathercock:"Where the wind blows",staff:"A wo\
rd of thanks",bed:"The best bed",fence:"A wall between them",tornmap:"The torn map"},ALONE=[[/^(honk|loud)/,"Honk!"],[/^(flap|stretch|preen)/,"A good stretch"],[/^(sleep|oneleg|bathnap|snore|nap|hang-sleep)/,
"Fast asleep"],[/^yawn|^hang-yawn/,"So sleepy"],[/^(eat|drink|crumb|toast|sip|snack|hang-snack)/,"Snack time"],[/^(run|flee|chase)/,"In a hurry"],[/^(walk|sneak)/,"Out for a walk"],
[/^(fly|glide|takeoff|touchdown|hover)/,"Up in the air"],[/^(dance|groove|party|rave)/,"Dancing"],[/^(sing|croon|carols|song|trumpet|marimba|guitar|tuba|drums|keys|squeeze)/,"Music\
!"],[/^(wave|hello|hey|wait-wave)/,"Hello there"],[/^(hearts|nuzzle|tap-hearts|tap-nuzzle|hug)/,"Friends"],[/^(giggle|tickle)/,"That tickles!"],[/^(sneeze|hang-sneeze)/,"Achoo!"],[
/^(coin)/,"A coin!"],[/^(ball|play-ball|hold)/,"With the ball"],[/^(scared|wake-jump|fright)/,"Oh no!"],[/^(sulk|grumpy|tantrum)/,"In a mood"],[/^(jump|leap|roll)/,"Hop!"],[/^(hang)/,
"Just hanging"],[/^(skate|slip|slide)/,"On the ice"],[/^(fish)/,"Gone fishing"],[/^(bath|soak|spa|puddle|shower|rainy|bubbles)/,"Bath time"],[/^(read|story|recital)/,"A good book"],
[/^(cold|snowman|flake|boots)/,"Brrr!"],[/^(campfire|marshmallow|tale)/,"By the fire"]],clothesOf=(pack3,wear)=>pack3?.wear.filter(x=>wear.split("+").includes(x.id)&&x!==pack3.wear[0])||
[],wornBy=(pack3,wear)=>clothesOf(pack3,wear).map(x=>low(x.name)).join(", "),theirs=id3=>!!id3?.includes("@");function recordOf({m,at:at3,store,now:now2=new Date}){let{on}=m,line2=store.
line||(x=>x),who2=[...new Set([...at3.who,on?.by,...on?.with||[]])].filter(id3=>at3.who.includes(id3)||store.pack(id3)),first=on?.by||at3.who[0],lead2=theirs(first)&&who2.find(id3=>!theirs(
id3))||first,of=m.crew.find(c=>c.id===lead2),pack3=store.pack(lead2),egg2=on?.kind==="egg"&&lead2===first&&!theirs(first)&&pack3?.secrets.find(s=>s.id===on.id),wear=of?.wear||"",dressed3=clothesOf(
pack3,wear),kind=egg2?"egg":who2.length>1?"together":dressed3.length?"season":"everyday";return{at:now2.getTime(),kind,of:on?.id||of?.anim||"",by:lead2,who:who2,name:egg2?egg2.name:
on?.kind==="group"?line2(SCENES2[on.id])||store.world.together.nameOf(on.id)||line2("All together"):who2.length>1?line2("Side by side"):line2(ALONE.find(([r])=>r.test(of?.anim||""))?.[1])||
say("justOne",{name:store.nameOf(lead2)}),names:who2.map(id3=>store.nameOf(id3)),wears:wornBy(pack3,wear),said:m.said||"",back:store.scene(lead2).scene,...egg2&&{nr:[pack3.secrets.
indexOf(egg2)+1,pack3.secrets.length]}}}function factsOf(r,t){let d=new Date(r.at);return{kind:r.kind,name:r.name,who:both(r.names),date:dateOf(d),day:dayOf(d),clock:clockOf(d),wears:r.
wears||t("nothing"),where:stageOf(r)?placeIn(`stage_${r.stage.scene}`,t):t(`back_${lookOf(r).scene.split(":")[0]}`),nr:r.nr?t("nrOf",{n:r.nr[0],all:r.nr[1]}):r.who.length>1?t("frie\
ndsN",{n:r.who.length}):""}}var placeIn=(k,t)=>t(k)===k?t("stage_any"):t(k),stageOf=r=>backgrounds_exports.STAGES.includes(r.stage?.scene)?r.stage:null,lookOf=r=>({...lookAt([r.back,
backgrounds_exports.OWN[r.by]].find(x=>backgrounds_exports.SCENES.includes(x))||"meadow",new Date(r.at)),...stageOf(r)&&{stage:r.stage}});var airmail_exports={};__export(airmail_exports,{BLUE:()=>BLUE,CREAM:()=>CREAM,RED:()=>RED,SIZES:()=>SIZES2,around:()=>around2,found:()=>found,guard:()=>guard,hash:()=>hash,meant:()=>meant,
mend:()=>mend,short:()=>short2,stripes:()=>stripes,written:()=>written2});var RED=[214,64,60],CREAM=[251,241,220],BLUE=[58,98,190],HUES=[RED,CREAM,BLUE],LONG2=3,DEEP2=6,PIECES=4,NAME=12,ON=8,DATA=ON+2*PIECES+NAME,VERSION=1,SIZES2=[[242,210],[316,252]],hash=text4=>{
let h=2166136261;for(let c of new TextEncoder().encode(text4))h=Math.imul(h^c,16777619)>>>0;return(h>>>16^h)&65535},two2=n=>[n>>8,n&255],short2=name=>{let out="";for(let c of String(
name||"").trim()){if(new TextEncoder().encode(out+c).length>NAME)break;out+=c}return out.trim()},EXP=new Uint8Array(512),LOG=new Uint8Array(256);for(let i=0,x=1;i<255;i++)EXP[i]=EXP[i+
255]=x,LOG[x]=i,x=x&128?(x<<1^285)&255:x<<1;var mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0,over3=(a,b)=>a?EXP[LOG[a]+255-LOG[b]]:0,value=(p,x)=>p.reduce((s,c)=>mul(s,x)^c,0),times2=(a,b)=>{
let out=new Array(a.length+b.length-1).fill(0);return a.forEach((x,i)=>b.forEach((y,j)=>out[i+j]^=mul(x,y))),out};function guard(data,more){let g=[1];for(let i=0;i<more;i++)g=times2(
g,[1,EXP[i]]);let left=[...data,...new Array(more).fill(0)];for(let i=0;i<data.length;i++){let c=left[i];if(c)for(let j=1;j<g.length;j++)left[i+j]^=mul(g[j],c)}return[...data,...left.
slice(data.length)]}function mend(bytes2,more){let n=bytes2.length,check2=b=>Array.from({length:more},(_,i)=>value(b,EXP[i])),s=check2(bytes2);if(s.every(x=>!x))return bytes2.slice(
0,n-more);let l=[1],old=[1],wrong=0,since=1,last=1;for(let i=0;i<more;i++){let d=s[i];for(let j=1;j<=wrong;j++)d^=mul(l[j]||0,s[i-j]);if(!d){since++;continue}let was=[...l],f=over3(
d,last);old.forEach((c,j)=>l[j+since]=(l[j+since]||0)^mul(f,c)),l=Array.from(l,c=>c||0),2*wrong<=i?(wrong=i+1-wrong,old=was,last=d,since=1):since++}if(2*wrong>more)return null;let at3=[];
for(let i=0;i<n;i++)value([...l].reverse(),EXP[(255-i)%255])||at3.push(i);if(at3.length!==wrong)return null;let om=Array.from({length:more},(_,i)=>l.reduce((t,c,j)=>j>i?t:t^mul(c,s[i-
j]),0)),out=[...bytes2];for(let i of at3){let inv=EXP[(255-i)%255],top=value([...om].reverse(),inv),low2=l.reduce((t,c,j)=>{if(j%2===0)return t;let p=c;for(let q=1;q<j;q++)p=mul(p,
inv);return t^p},0);if(!low2)return null;out[n-1-i]^=mul(EXP[i],over3(top,low2))}return check2(out).every(x=>!x)?out.slice(0,n-more):null}function written2({pack:pack3,colour:colour3,
wear,scene,of,nr}){let name=new TextEncoder().encode(short2(of)),on=(wear||"").split("+").filter(Boolean).slice(0,PIECES);return[VERSION,...two2(hash(pack3)),colour3?hash(colour3)&
255||1:0,...two2(nr&65535),...two2(hash(scene||"")),...Array.from({length:PIECES},(_,i)=>two2(on[i]?hash(on[i])||1:0)).flat(),...Array.from({length:NAME},(_,i)=>name[i]||0)]}function meant(b,packs,scenes){
if(!b||b[0]!==VERSION)return null;let n=i=>b[i]<<8|b[i+1],pack3=packs.find(p=>hash(p.id)===n(1));if(!pack3)return null;let on=Array.from({length:PIECES},(_,i)=>n(ON+2*i)).filter(Boolean).
map(h=>pack3.wear.find(x=>(hash(x.id)||1)===h)?.id).filter(Boolean),name=b.slice(ON+2*PIECES),end=name.indexOf(0),of=new TextDecoder().decode(new Uint8Array(end<0?name:name.slice(0,
end)));return{pack:pack3.id,colour:b[3]&&pack3.colours?.find(c=>(hash(c.id)&255||1)===b[3])?.id||"",wear:on.join("+"),scene:scenes.find(s=>hash(s)===n(6))||"",of:of.replace(/[^\p{L}\p{M}\p{N} .'’-]/gu,
"").trim(),nr:n(4)}}function around2(w,h){let nx=Math.ceil((w+2)/LONG2),ny=Math.ceil((h+2)/LONG2),W8=nx*LONG2+2*DEEP2,H8=ny*LONG2+2*DEEP2,along3=n=>Array.from({length:n},(_,i)=>DEEP2+
i*LONG2),cells=[...along3(nx).map(x=>[x,0,LONG2,DEEP2]),...along3(ny).map(y=>[W8-DEEP2,y,DEEP2,LONG2]),...along3(nx).reverse().map(x=>[x,H8-DEEP2,LONG2,DEEP2]),...along3(ny).reverse().
map(y=>[0,y,DEEP2,LONG2])];return{w:W8,h:H8,x:Math.floor((W8-w)/2),y:Math.floor((H8-h)/2),cells}}var mixed=bytes2=>{let r=90;return bytes2.map(b=>b^(r=r*73+41&255)^r>>4)},room2=cells=>Math.
floor(Math.floor(cells.length/2)*3/8);function stripes(visit,cells){let n=room2(cells),bytes2=mixed(guard(written2(visit),n-DATA)),bit=i=>(bytes2[i>>3]||0)>>(i&7)&1;return cells.map(
(_,i)=>{let q=(i>>1)*3,v=bit(q)|bit(q+1)<<1|bit(q+2)<<2;return i%2?v%3:Math.floor(v/3)})}function found({data,width,height}){for(let[w,h]of SIZES2){let a=around2(w,h);if(Math.abs(width/
height/(a.w/a.h)-1)>.02)continue;let hue=([x,y,cw,ch])=>{let px=Math.min(width-1,Math.floor((x+cw/2)*width/a.w)),py=Math.min(height-1,Math.floor((y+ch/2)*height/a.h)),i=4*(py*width+
px),far=HUES.map(c=>c.reduce((s,v,k)=>s+(v-data[i+k])**2,0));return far.indexOf(Math.min(...far))},all=a.cells.map(hue),n=room2(a.cells),bytes2=new Array(n).fill(0);for(let i=0;i+1<
all.length;i+=2){let v=all[i]*3+all[i+1];for(let k=0;k<3;k++){let b=i/2*3+k;b>>3<n&&(bytes2[b>>3]|=(v>>k&1)<<(b&7))}}let good=mend(mixed(bytes2),n-DATA);if(good)return good}return null}function behind(w,h,feet,cut2,look3,top=6,paint2=()=>{}){let{box:b,ground:ground2}=cut2,dy=feet-ground2;b[1]+dy<top&&(dy=Math.min(top-b[1],h-4-b[3])),dy=Math.round(dy);let at3=(ms,on)=>{
let c=backdrop({w,h,feet:ground2+dy,ms,on,...look3});return paint2(c.getContext("2d")),c};return{under:at3(0),at:at3,dx:Math.round(w/2-SHEET.w/2),dy}}var paper=(w,h,colour3="#fffdf\
7",low2="#e9e3d6")=>{let p=new Print(w,h);box(p.x,colour3,0,0,w,h),box(p.x,low2,0,h-1,w,1),box(p.x,low2,w-1,0,1,h);for(let[a,b]of[[0,0],[w-1,0],[0,h-1],[w-1,h-1]])p.x.clearRect(a,b,
1,1);return p},wideOf=cut2=>cut2.box[2]-cut2.box[0],highOf=cut2=>cut2.box[3]-cut2.box[1];function photo({facts,cut:cut2,look:look3,low:low2}){let w=wideOf(cut2)>94?wideOf(cut2)>168?
254:172:98,h=low2?100:Math.max(100,Math.min(236,Math.ceil(cut2.ground-cut2.box[1])+18)),p=paper(w+18,h+40),{under:under4,...at3}=behind(w,h,h-12,cut2,look3),[over4,x]=make(w,h);for(let j=0;j<
h;j++){let a=w*.72-j,from2=Math.max(0,a);a+22>0&&box(x,"#ffffff26",from2,j,Math.round(a+22-from2))}box(p.x,"#c9c2b4",8,8,w+2,1),box(p.x,"#c9c2b4",8,8,1,h+2),p.window(9,9,under4,over4);
let n=p.title(facts.name,p.w/2,h+25,{align:"center",colour:"#3b3448",most:w,lines:1});return p.small(facts.date,p.w/2,h+(n>1?37:35),{align:"center",colour:"#9a92a6",size:n>1?6.4:7.4}),
{print:p,...at3}}function stamp(x,a,b,face2){let w=face2.width+14,h=face2.height+13,red="#e8857a",[c,o]=make(w,h),[edge,e]=make(w,h);box(o,"#ffffff",0,0,w,h);for(let i=2;i<w-1;i+=4)
for(let j of[0,h-1])o.clearRect(i,j,2,1);for(let j=2;j<h-1;j+=4)for(let i of[0,w-1])o.clearRect(i,j,1,2);for(let j=3;j<h-3;j++)for(let i=3;i<w-3;i++)box(o,grain(i,j)<j/h*.8?mix2(red,
"#ffffff",.25):red,i,j);line(o,mix2(red,"#000000",.25),3,3,w-6,h-6),o.drawImage(face2,7,h-6-face2.height),e.drawImage(c,0,0),e.globalCompositeOperation="source-in",box(e,"#b79f74",
0,0,w,h);for(let[i,j]of[[1,0],[-1,0],[0,-1],[1,1],[0,2],[1,2]])x.drawImage(edge,a+i,b+j);x.drawImage(c,a,b)}function mark(p,cx,cy,day2,most){let ink2="#4a4a8c",at3=new Set;for(let r of[
17,12])for(let k=0;k<720;k++)at3.add(`${Math.round(cx+r*Math.cos(k/360*Math.PI))},${Math.round(cy+r*Math.sin(k/360*Math.PI))}`);p.x.globalAlpha=.75;for(let[a,b]of[...at3].map(k=>k.
split(",").map(Number)))a<most&&box(p.x,ink2,a,b);p.x.globalAlpha=1,p.small(day2,cx,cy+2.6,{align:"center",colour:ink2,size:6.6})}function postcard({facts,cut:cut2,look:look3,face:face2}){
let large=wideOf(cut2)>200||highOf(cut2)>104,[w,h]=large?[300,170]:[226,128],p=paper(w+16,h+82,"#fbf1dc","#dccfb4"),{under:under4,...at3}=behind(w,h,h-16,cut2,look3),[over4,x]=make(
w,h);line(x,"#00000014",0,0,w,h),p.window(8,8,under4,over4);let left=p.w-9-(face2?face2.width+14:0),cx=left-12,most=cx-36;return face2&&stamp(p.x,left,h+11+Math.round((53-face2.height)/
2),face2),mark(p,cx,h+44,facts.day,left+6),p.title(facts.name,14,h+32,{colour:"#3b3448",most}),p.small(facts.who,14,h+64,{colour:"#6d6478",size:8,most}),p.small(`${facts.date}, ${facts.
where}`,14,h+74,{colour:"#978b86",most}),{print:p,...at3}}function airmail({visit,...o}){let card2=postcard(o),{print:q}=card2,a=around2(q.w,q.h),p=new Print(a.w,a.h),ink2=c=>`rgb(${c.
join()})`;return box(p.x,ink2(BLUE),0,0,a.w,a.h),box(p.x,ink2(CREAM),6,6,a.w-12,a.h-12),stripes(visit,a.cells).forEach((s,i)=>box(p.x,ink2([RED,CREAM,BLUE][s]),...a.cells[i])),p.x.
drawImage(q.c,a.x,a.y),p.hole={...q.hole,x:q.hole.x+a.x,y:q.hole.y+a.y},p.words=q.words.map(w=>({...w,x:w.x+a.x,y:w.y+a.y})),{...card2,print:p}}var KINDS3={everyday:{stars:1,a:"#d9\
b98a",b:"#c09a68",c:"#f0d9b0",d:"#8d6a42",head:"#9a6f45",low:"#7d5733",plate:"#fff6e2",ink:"#4b3626",soft:"#8a6a47"},season:{stars:2,a:"#b9c6d8",b:"#93a4bd",c:"#eef4fb",d:"#5e6f8b",
head:"#5b7fae",low:"#44628c",plate:"#f4f8fd",ink:"#2b3550",soft:"#5f6f8a"},together:{stars:3,a:"#f3c74b",b:"#d99a2b",c:"#fff0a8",d:"#9a6218",head:"#c9801c",low:"#a05f10",plate:"#ff\
f7d8",ink:"#4a2f10",soft:"#8f6720"},egg:{stars:4,a:"#c9a2ff",b:"#7f6be0",c:"#ffffff",d:"#4b3b96",head:"#6a4fc4",low:"#4b3699",plate:"#f7f1ff",ink:"#33265f",soft:"#77679f"}},STARS=Math.
max(...Object.values(KINDS3).map(k=>k.stars)),RAINBOW=["#ff9fb2","#ffc78f","#fff0a0","#a9ecb4","#9fdcff","#c3b2ff","#f5b0f0"],shine2=(kind,a,y,long2=100)=>{let m=KINDS3[kind],v=(a+
y*.9+4*long2)%long2/long2;if(kind!=="egg")return v<.12||v>.62&&v<.68?m.c:v<.5?m.a:m.b;let k=Math.floor(v*7);return mix2(RAINBOW[k%7],RAINBOW[(k+1)%7],Math.floor((v*7-k)*3)/3)},STAR=[
"...k...","..kyk..","kkkykkk","kyyyyyk",".kyyyk.",".kykyk.","kkk.kkk"];function gloss(x,w,h,kind){if(kind!=="everyday"){for(let j=0;j<h;j++){let a=Math.round(w*.72-j*.6);if(kind===
"season")box(x,"#ffffff29",a,j,14);else for(let q=0;q<26;q++)box(x,`${RAINBOW[Math.floor(q/4)%7]}26`,a+q,j);box(x,"#ffffff29",a+32,j,2)}if(kind==="egg")for(let[a,b]of[[.1,.2],[.88,
.14],[.8,.62],[.14,.66],[.62,.1]]){let[q,r]=[Math.round(a*w),Math.round(b*h)];box(x,"#ffffff",q,r-2,1,5),box(x,"#ffffff",q-2,r,5,1)}}}function rays(w,h,cy){let[c,x]=make(w,h);for(let j=0;j<
h;j++)for(let i=0;i<w;i++){let d=Math.hypot(i-w/2,j-cy);if(d>=92)continue;let ray=Math.sin(Math.atan2(j-cy,i-w/2)*10+.6)>.1,v=Math.floor((1-d/92)*5+(ray?1:0))/6;x.globalAlpha=v*(ray?
.5:.3),box(x,"#ffdf94",i,j)}return c}function card({facts,cut:cut2,look:look3,words:words2}){let{kind}=facts,m=KINDS3[kind],tall=Math.max(0,highOf(cut2)-92),W8=wideOf(cut2)>114?280:
140,H8=214+tall,p=new Print(W8,H8),{x}=p,w=W8-16,h=108+tall;for(let b=0;b<H8;b++){let k=[3,1,1][Math.min(b,H8-1-b)]||0;box(x,DARK,k,b,W8-2*k,1)}for(let y2=2;y2<H8-2;y2++)for(let a=2;a<
W8-2;a++){let side=Math.min(a,W8-1-a)-2,end=Math.min(y2,H8-1-y2)-2;side>=5&&end>=5||side+end<2||box(x,shine2(kind,a,y2),a,y2)}let light=mix2(m.c,"#ffffff",.3);box(x,light,5,2,W8-10,
1),box(x,m.d,5,H8-3,W8-10,1),box(x,light,2,5,1,H8-10),box(x,m.d,W8-3,5,1,H8-10),line(x,DARK,7,7,w+2,H8-14),box(x,m.plate,8,8,w,H8-16),box(x,m.head,8,8,w,19),box(x,mix2(m.head,"#fff\
fff",.3),8,8,w,1),box(x,m.low,8,27,w,2),box(x,DARK,8,29,w,1);let on={colour:"#ffffff",align:"center",most:w-8};wide(facts.name)>w-8?p.small(facts.name,W8/2,22,{...on,size:11.5}):p.
title(facts.name,W8/2,24,on);let feet=h-14,behindIt=kind==="egg"&&!look3.stage&&rays(w,h,feet-Math.min(70,8+highOf(cut2)/2)),{under:under4,...at3}=behind(w,h,feet,cut2,look3,6,y2=>behindIt&&
y2.drawImage(behindIt,0,0)),[over4,o]=make(w,h);gloss(o,w,h,kind),p.window(8,30,under4,over4);let y=30+h;box(x,DARK,8,y,w,1),box(x,mix2(m.plate,m.a,.55),8,y+1,w,12),p.small(facts.who,
W8/2,y+9.6,{align:"center",colour:m.ink,size:8,most:w-10}),y+=24,[["when",`${facts.day}, ${facts.clock}`],["where",facts.where],["wears",facts.wears]].forEach(([k,v],i)=>{if(i)for(let q=15;q<
W8-15;q+=2)box(x,mix2(m.plate,m.a,.6),q,y-8);p.small(words2[k],15,y,{colour:m.soft}),p.small(v,W8-15,y,{align:"right",colour:m.ink,most:W8-62}),y+=11});let none2=mix2(m.plate,m.a,.45);
for(let i=0;i<STARS;i++)dots2(x,STAR,i<m.stars?{k:DARK,y:"#ffcf3f"}:{k:none2,y:none2},14+i*9,H8-20);return p.small(words2[kind],53,H8-13,{colour:m.ink}),p.small(facts.nr,W8-14,H8-13,
{align:"right",colour:m.soft}),{print:p,...at3}}function little({facts,cut:cut2,look:look3}){let m=KINDS3[facts.kind],W8=wideOf(cut2)>112?186:88,p=new Print(W8,132),s=[1,1.5,2,3].find(
q=>wideOf(cut2)<=(W8-10)*q&&highOf(cut2)<=74*q)||3;box(p.x,DARK,1,0,W8-2,132),box(p.x,DARK,0,1,W8,130);for(let y=1;y<131;y++)for(let a=1;a<W8-1;a++)(a<5||a>W8-6||y<5||y>126)&&box(p.
x,shine2(facts.kind,a,y,60),a,y);box(p.x,DARK,5,5,W8-10,122),box(p.x,m.plate,6,6,W8-12,120),box(p.x,DARK,6,92,W8-12,1);let at3=behind((W8-12)*s,86*s,Math.round(76*s),cut2,look3);return p.
window(6,6,at3.under),p.far=s,p.small(facts.name,W8/2,107,{align:"center",colour:m.ink,size:8.6,most:W8-18}),p.small(facts.date,W8/2,119,{align:"center",colour:m.soft,size:7}),{print:p,
...at3}}var FORMATS={postcard,airmail,photo,card};var paper_exports={};__export(paper_exports,{SHEET_OF_PAPER:()=>SHEET_OF_PAPER,inside:()=>inside,paper:()=>paper2,story:()=>story});var ICONS2={egg:["..kkk..",".kwyyk.","kwyyyyk","kryyryk","kyrryrk",".kyyyk.","..kkk.."],heart:[".kk.kk.","kwrkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."],time:["..kkk..",
".kwkwk.","kwwkwwk","kwwkkwk","kwwwwwk",".kwwwk.","..kkk.."],cam:[".......",".kkk...","kkkkkkk","kwkkkgk","kkgggkk","kkgwgkk","kkkkkkk"],hanger:["..kk...","...k...","..kk...",".kgg\
k..","kggggk.","kkkkkk.","......."],star:["...k...","..kyk..","kkkykkk","kyyyyyk",".kyyyk.","kyykyyk","kkk.kkk"]},INKS={k:"#2b2433",w:"#ffffff",y:"#ffd45e",r:"#e2495b",g:"#8fb4d8"};var INK2="#2f2a2a",SOFT2="#7b746a",PAPER="#f3efe4",M=13,SHEET_OF_PAPER={w:300,h:338},rule=(p,y,thick=1)=>box(p.x,INK2,M,y,p.w-2*M,thick),sheet3=(w,h,seed2)=>{let p=new Print(w,h),r=dice(
seed2);box(p.x,PAPER,0,0,w,h);for(let i=0;i<w*h/60;i++)box(p.x,mix2(PAPER,"#b7ab92",.15+.15*r()),r()*w,r()*h,r()>.7?2:1,1);return box(p.x,"#d9d2c0",0,h-1,w,1),box(p.x,"#d9d2c0",w-1,
0,1,h),p},between=(p,text4,y)=>{let c=p.w/2,n=wide(text4)/2+9;p.title(text4,c,y,{align:"center",colour:INK2,lines:1});for(let s of[-1,1])for(let[long2,down]of[[p.w/2-M-n,0],[p.w/2-
M-n-18,3]])box(p.x,INK2,s<0?c-n-long2:c+n,y-7+down,Math.round(long2),1)},said=(p,[icon2,text4],x,y,most)=>{dots2(p.x,ICONS2[icon2],INKS,x,y-7),p.small(text4,x+12,y,{colour:INK2,size:8.2,
most})},row=(p,l,a,y,w)=>l.forEach(({head:head2,word:word3},i)=>{let each=Math.min(w/l.length,64),c=Math.round(a+each*(i+.5));p.x.drawImage(head2,Math.round(c-head2.width/2),y-head2.
height),box(p.x,SOFT2,c-Math.floor(each/2)+2,y,Math.floor(each)-4,1),p.small(word3,c,y+9,{align:"center",colour:INK2,size:6.8,most:each-4})});function paper2({facts,cut:cut2,look:look3,
issue,low:low2}){let wideIt=cut2.box[2]-cut2.box[0]>168?254:212,high=low2?100:Math.max(100,Math.min(236,Math.ceil(cut2.ground-cut2.box[1])+18)),p=sheet3(SHEET_OF_PAPER.w,SHEET_OF_PAPER.
h-100+high,8),s=[1,1.5,2,3].find(q=>cut2.box[2]-cut2.box[0]<=(wideIt-8)*q&&cut2.ground-cut2.box[1]<=(high-16)*q)||3,c=p.w/2;p.small(issue.nr,M,13,{colour:SOFT2,size:7.4}),p.small(issue.
motto,c,13,{colour:SOFT2,size:7.4,align:"center"}),p.small(issue.month,p.w-M,13,{colour:SOFT2,size:7.4,align:"right"}),rule(p,18),between(p,issue.name,38),rule(p,45,2),rule(p,48),p.
title(facts.name,c,67,{align:"center",colour:INK2,most:p.w-2*M,lines:1});let a=Math.round((p.w-wideIt)/2),{under:under4,...at3}=behind(wideIt*s,high*s,Math.round((high-11)*s),cut2,
look3);line(p.x,INK2,a-1,74,wideIt+2,high+2),p.window(a,75,under4),p.far=s;let y=75+high+11;p.small(issue.taken,c,y,{align:"center",colour:SOFT2,size:7.6,most:p.w-2*M}),rule(p,y+=6),
y+=17;let half=p.w-112;return box(p.x,INK2,half-8,y-11,1,p.h-y+1),p.title(issue.fashion.title,M,y,{colour:INK2,lines:1,most:half-M-12}),row(p,issue.fashion.l,M-2,y+66,half-M-6),issue.
fashion.words.forEach((l,i)=>p.small(l,M,y+91+i*11,{colour:INK2,size:8,most:half-M-12})),p.title(issue.title,half,y,{colour:INK2,lines:1}),issue.numbers.slice(0,5).forEach((n,i)=>said(
p,n,half,y+18+i*17,88)),{print:p,...at3}}function ad(p,{title:title2,words:words2,by},x,y,w,h,large){line(p.x,INK2,x,y,w,h),line(p.x,INK2,x+2,y+2,w-4,h-4);let seen=large&&by&&by.height<=
h-12&&by,c=x+(seen?Math.round((w+seen.width+20)/2):w/2),most=seen?w-seen.width-36:w-12,b=y+Math.round((h-12-words2.length*11)/2);seen&&p.x.drawImage(seen,x+14,y+h-7-seen.height),p.
small(title2,c,b+9,{colour:INK2,size:large?12:9.6,align:"center",most}),words2.forEach((l,i)=>p.small(l,c,b+23+i*11,{colour:INK2,size:large?9:7.8,align:"center",most}))}function inside({
issue,stories}){let p=sheet3(SHEET_OF_PAPER.w,SHEET_OF_PAPER.h,21);p.small(issue.month,M,13,{colour:SOFT2,size:7.4}),p.small("2",p.w-M,13,{colour:SOFT2,size:7.4,align:"right"}),rule(
p,18);let y=35;if(stories.length){p.title(issue.also,M,y,{colour:INK2,lines:1});let each=(p.w-2*M+8)/stories.length;y+=8,p.room=stories.map((s,i)=>{let w=Math.floor(each)-8,x=Math.
round(M+i*each);return line(p.x,INK2,x,y,w,74),p.small(s.name,x,y+84,{colour:INK2,size:8.4,most:w}),p.small(s.day,x,y+94,{colour:SOFT2,size:7.2}),{x:x+1,y:y+1,w:w-2,h:72}}),rule(p,
y+101),y+=118}p.title(issue.briefly,M,y,{colour:INK2,lines:1});let lines2=issue.short.slice(0,stories.length?5:11);lines2.forEach(([icon2,day2,text4],i)=>{dots2(p.x,ICONS2[icon2],INKS,
M,y+9+i*13),p.small(day2,M+12,y+16+i*13,{colour:SOFT2,size:7.6}),p.small(text4,M+38,y+16+i*13,{colour:INK2,size:8.4,most:p.w-2*M-40})}),y+=16+lines2.length*13,issue.rest&&p.small(issue.
rest,M+12,y,{colour:SOFT2,size:8.2,most:p.w-2*M-14});let foot=p.h-89,room3=foot-y;return room3>70&&ad(p,issue.ads[1],M,y+Math.max(4,Math.round((room3-100)/2)),p.w-2*M,Math.min(92,room3-
10),!0),rule(p,foot),p.title(issue.most,M,foot+17,{colour:INK2,lines:1}),row(p,issue.stars,M-2,foot+74,162),ad(p,issue.ads[0],p.w-M-108,foot+8,108,74),p}function story(cut2,{box:b,
ground:ground2},look3,{w,h}){let s=[1,1.5,2,3].find(q=>b[2]-b[0]<=(w-4)*q&&ground2-b[1]<=(h-10)*q)||3,[wide2,high]=[Math.round(w*s),Math.round(h*s)],{under:under4,dx,dy}=behind(wide2,
high,Math.round((h-7)*s),{box:b,ground:ground2},look3),x=under4.getContext("2d");return dim(x,cut2,wide2,high),x.drawImage(cut2,dx,dy),under4}var plain2=v=>v===null||Number.isFinite(v)||["string","boolean","undefined"].includes(typeof v)||typeof v=="object"&&(Array.isArray(v)||Object.getPrototypeOf(v)===Object.prototype)&&
Object.values(v).every(plain2),short3=l=>l.map(v=>Math.round(v*1e5)/1e5);function posesOf(l,at3,only2){let things=[],known2=new Map,same2=new WeakMap,thing=(p,w,h)=>{if(same2.has(p.
px))return same2.get(p.px);let[c]=make(w,h);print(c.getContext("2d"),[{...p,m:[1,0,0,1,0,0],clip:null,fade:1}],0,0);let url=c.toDataURL(),key=url.mark?.()??url;return known2.has(key)||
known2.set(key,things.push(url)-1),same2.set(p.px,known2.get(key)),known2.get(key)},frames=l.map(m=>(frame(m,only2,at3.who)?.parts||[]).filter(p=>!p.pet||at3.who.includes(p.pet)).map(
p=>{let[a,b,c,d,e,f]=p.m,where={m:short3([a,b,c,d,e-at3.left,f-at3.up]),...p.clip&&{clip:short3(p.clip)},...p.within&&{within:short3(p.within.map((v,i)=>v-(i%2?at3.up:at3.left)))},
...(p.fade??1)<1&&{fade:Math.round(p.fade*100)/100}};return p.pack&&p.pet&&plain2(p.shown)?{pet:p.pet,shown:p.shown,wears:p.wears,...where}:p.pack?{thing:thing(p,p.pack.W,p.pack.H),
...where}:p.px?{thing:thing(p,p.w,p.h),...where}:p.text?{text:p.text,colour:p.colour,size:p.size,...p.mid&&{mid:[p.wide,p.tall]},...where}:p.look?{look:p.look,wide:p.wide,tall:p.tall,
...where}:{colour:p.colour,wide:p.wide,tall:p.tall,...where}}));return{things,frames}}var before=([id3,f,o],pack3)=>pack3?.stages?.[id3]&&!o.solo?[id3,f,{...o,solo:!0,plain:!0}]:[id3,
f,o],partsOf2=(parts2,things,packOf)=>parts2.map(p=>p.pet?{...p,shown:before(p.shown,packOf(p.pet)),pack:packOf(p.pet)}:"thing"in p?{...p,sheet:things[p.thing]}:p.mid?{...p,wide:p.
mid[0],tall:p.mid[1]}:p);function palette(counts,most=255){let at3=c=>[c>>16&255,c>>8&255,c&255],span=l=>{let best2=[0,0];for(let k=0;k<3;k++){let[a,b]=[255,0];for(let[c]of l){let v=at3(c)[k];v<a&&(a=v),v>
b&&(b=v)}b-a>best2[0]&&(best2=[b-a,k])}return{l,long:best2[0],k:best2[1],n:l.reduce((n,x)=>n+x[1],0)}},boxes2=[span([...counts])];for(;boxes2.length<most;){let i=-1,top=0;if(boxes2.
forEach((b,q)=>{let v=b.long*Math.sqrt(b.n);b.l.length>1&&v>top&&([top,i]=[v,q])}),i<0)break;let{l,k,n}=boxes2[i];l.sort((a,b)=>at3(a[0])[k]-at3(b[0])[k]);let half=0,cut2=0;for(;cut2<
l.length-1&&half<n/2;)half+=l[cut2++][1];cut2=Math.max(1,cut2),boxes2.splice(i,1,span(l.slice(0,cut2)),span(l.slice(cut2)))}return boxes2.map(({l,n})=>[0,1,2].map(k=>Math.round(l.reduce(
(s,[c,q])=>s+at3(c)[k]*q,0)/n)))}function pack2(px,bits){let out=[],clear=1<<bits,LEAST=bits+1,size2=LEAST,next=clear+2,hold=0,held=0,codes=new Map,put2=code=>{for(hold|=code<<held,
held+=size2;held>=8;)out.push(hold&255),hold>>>=8,held-=8};put2(clear);let now2=px[0];for(let i=1;i<px.length;i++){let key=now2<<8|px[i],got=codes.get(key);if(got!==void 0){now2=got;
continue}put2(now2),next<4096?(next===1<<size2&&size2<12&&size2++,codes.set(key,next++)):(put2(clear),codes=new Map,size2=LEAST,next=clear+2),now2=px[i]}return put2(now2),next===1<<
size2&&size2<12&&size2++,put2(clear+1),held&&out.push(hold&255),out}var word2=n=>[n&255,n>>8&255],breathe=()=>new Promise(r=>setTimeout(r));async function gif(w,h,next,ms,rest2=breathe){
let views=[],counts=new Map;for(let i=0;;i++){let data=await next(i);if(!data)break;await rest2();let px=new Uint32Array(w*h),was=-1,n=0;for(let q=0,o2=0;q<px.length;q++,o2+=4){let c=data[o2]<<
16|data[o2+1]<<8|data[o2+2];px[q]=c,c===was?n++:(n&&counts.set(was,(counts.get(was)||0)+n),was=c,n=1)}counts.set(was,(counts.get(was)||0)+n),views.push(px)}let colours=palette(counts),
CLEAR3=colours.length,bits=Math.max(2,Math.ceil(Math.log2(CLEAR3+1))),nearest=new Map,of=c=>{let k=nearest.get(c);if(k!==void 0)return k;let[r,g,b]=[c>>16&255,c>>8&255,c&255],best2=1/0;
return colours.forEach((q,i)=>{let d=2*(q[0]-r)**2+4*(q[1]-g)**2+3*(q[2]-b)**2;d<best2&&([best2,k]=[d,i])}),nearest.set(c,k),k},chunks=[Uint8Array.from([..."GIF89a".split("").map(c=>c.
charCodeAt(0)),...word2(w),...word2(h),240|bits-1,0,0,...Array.from({length:1<<bits},(_,i)=>colours[i]||[0,0,0]).flat(),33,255,11,..."NETSCAPE2.0".split("").map(c=>c.charCodeAt(0)),
3,1,0,0,0])];for(let i=0;i<views.length;i++){let px=views[i],old=views[i-1],[a,b,c,d]=[0,0,w-1,h-1];if(old){[a,b,c,d]=[w,h,-1,-1];for(let y=0,q=0;y<h;y++)for(let x=0;x<w;x++,q++)px[q]!==
old[q]&&(x<a&&(a=x),x>c&&(c=x),y<b&&(b=y),d=y);c<0&&([a,b,c,d]=[0,0,0,0])}let wide2=c-a+1,tall=d-b+1,l=new Uint8Array(wide2*tall);for(let y=0,o2=0;y<tall;y++)for(let x=0;x<wide2;x++,
o2++){let q=(y+b)*w+x+a;l[o2]=old&&px[q]===old[q]?CLEAR3:of(px[q])}let body=pack2(l,bits),out=[33,249,4,old?5:4,...word2(Math.max(2,Math.round(ms[i]/10))),CLEAR3,0];out.push(44,...word2(
a),...word2(b),...word2(wide2),...word2(tall),0,bits);for(let q=0;q<body.length;q+=255){let part4=body.slice(q,q+255);out.push(part4.length,...part4)}out.push(0),chunks.push(Uint8Array.
from(out)),await rest2()}chunks.push(Uint8Array.of(59));let all=new Uint8Array(chunks.reduce((n,c)=>n+c.length,0)),o=0;for(let c of chunks)all.set(c,o),o+=c.length;return all}var bytes=(...l)=>{let all=l.flat(1/0).map(x=>typeof x=="number"?[x]:typeof x=="string"?[...x].map(c=>c.charCodeAt(0)):x),out=new Uint8Array(all.reduce((n,x)=>n+x.length,0)),at3=0;
for(let x of all)out.set(x,at3),at3+=x.length;return out},u16=n=>Uint8Array.of(n>>8,n),u32=n=>Uint8Array.of(n>>>24,n>>16,n>>8,n),list4=l=>{let out=new Uint8Array(l.length*4),v=new DataView(
out.buffer);return l.forEach((n,i)=>v.setUint32(i*4,n)),out},box2=(name,...l)=>{let x=bytes(...l);return bytes(u32(x.length+8),name,x)},full=(name,flags,...l)=>box2(name,u32(flags),
...l),none=n=>new Uint8Array(n),STILL=bytes(u32(65536),none(12),u32(65536),none(12),u32(1073741824)),runs=l=>l.reduce((all,d)=>(all.at(-1)?.[1]===d?all.at(-1)[0]++:all.push([1,d]),
all),[]),small=(tag3,x)=>bytes(tag3,128|x.length>>>21,128|x.length>>>14,128|x.length>>>7,x.length&127,x);function heard2({kind,description,channels,rate,skip}){let plain3=[none(6),
u16(1),none(8),u16(channels),u16(16),none(4),u32(rate*65536)];if(kind==="opus")return box2("Opus",plain3,box2("dOps",0,channels,u16(skip),u32(rate),none(3)));let how=small(3,bytes(
u16(2),0,small(4,bytes(64,21,none(3),u32(0),u32(0),small(5,description))),small(6,bytes(2))));return box2("mp4a",plain3,full("esds",0,how))}function track(id3,{rate,l,how,w=0,h=0,skip=0},at3){
let long2=l.reduce((n,x)=>n+x.long,0),ms=Math.round((long2-skip)/rate*1e3),keys=l.flatMap((x,i)=>x.key?[i+1]:[]),steps5=runs(l.map(x=>x.long));return box2("trak",full("tkhd",3,none(
8),u32(id3),none(4),u32(ms),none(12),u16(w?0:256),none(2),STILL,u32(w*65536),u32(h*65536)),skip?box2("edts",full("elst",0,u32(1),u32(ms),u32(skip),u32(65536))):[],box2("mdia",full(
"mdhd",0,none(8),u32(rate),u32(long2),u16(21956),none(2)),full("hdlr",0,none(4),w?"vide":"soun",none(12),"Mascots",0),box2("minf",w?full("vmhd",1,none(8)):full("smhd",0,none(4)),box2(
"dinf",full("dref",0,u32(1),full("url ",1))),box2("stbl",full("stsd",0,u32(1),how),full("stts",0,u32(steps5.length),list4(steps5.flat())),w?full("stss",0,u32(keys.length),list4(keys)):
[],full("stsc",0,u32(1),u32(1),u32(1),u32(1)),full("stsz",0,u32(0),u32(l.length),list4(l.map(x=>x.data.length))),full("stco",0,u32(at3.length),list4(at3))))))}function mp4({picture:picture4,
sound}){let see={...picture4,rate:9e4,how:box2("avc1",none(6),u16(1),none(16),u16(picture4.w),u16(picture4.h),u32(4718592),u32(4718592),none(4),u16(1),none(32),u16(24),u16(65535),box2(
"avcC",picture4.description))},hear=sound&&{...sound,how:heard2(sound)},all=[see,hear].filter(Boolean),order=all.flatMap(t=>{let when2=0;return t.l.map((x,i)=>{let it={t,i,when:when2,
data:x.data};return when2+=x.long/t.rate,it})});order=order.sort((a,b)=>a.when-b.when);let head2=box2("ftyp","isom",u32(512),"isom","iso2","avc1","mp41"),long2=Math.max(...all.map(
t=>t.l.reduce((n,x)=>n+x.long,0)/t.rate*1e3)),about=from2=>{let at3=new Map(all.map(t=>[t,[]])),here=from2;for(let{t,i,data}of order)at3.get(t)[i]=here,here+=data.length;return box2(
"moov",full("mvhd",0,none(8),u32(1e3),u32(Math.round(long2)),u32(65536),u16(256),none(10),STILL,none(24),u32(all.length+1)),all.map((t,i)=>track(i+1,t,at3.get(t))))},start=head2.length+
about(0).length+8;return bytes(head2,about(start),box2("mdat",order.map(x=>x.data)))}var copied=chunk2=>{let x=new Uint8Array(chunk2.byteLength);return chunk2.copyTo(x),x};async function packed(Coder,config,feed){
let l=[],no,about=null,coder=new Coder({output(chunk2,more){about||=more?.decoderConfig,l.push({data:copied(chunk2),at:chunk2.timestamp,key:chunk2.type==="key",us:chunk2.duration})},
error:e=>no=e});try{coder.configure(config),await feed(coder),await coder.flush()}finally{coder.state!=="closed"&&coder.close()}if(no)throw no;let d=about?.description,description=d&&
(ArrayBuffer.isView(d)?new Uint8Array(d.buffer,d.byteOffset,d.byteLength):new Uint8Array(d)).slice();return{l,description}}var LOUD=128e3,KINDS4=[["aac","mp4a.40.2",1024],["opus","\
opus",960]];async function packSound(buffer,from2=0){let{sampleRate:rate,numberOfChannels:channels}=buffer,first=Math.round(from2*rate),length=buffer.length-first;for(let[kind,codec,
step2]of KINDS4){let config={codec,sampleRate:rate,numberOfChannels:channels,bitrate:LOUD};try{if(!(await AudioEncoder.isConfigSupported(config)).supported)continue;let{l,description}=await packed(
AudioEncoder,config,async coder=>{for(let at3=0;at3<length;at3+=rate){let n=Math.min(rate,length-at3),data=new Float32Array(n*channels);for(let i=0;i<channels;i++)data.set(buffer.getChannelData(
i).subarray(first+at3,first+at3+n),i*n);let x=new AudioData({format:"f32-planar",sampleRate:rate,numberOfFrames:n,numberOfChannels:channels,timestamp:at3/rate*1e6,data});coder.encode(
x),x.close()}});if(!l.length||kind==="aac"&&!description)continue;return{from:Math.round(from2*1e3),kind,rate,channels,step:step2,description:description||new Uint8Array,l:l.map(x=>x.
data)}}catch(e){console.error(e)}}return null}var written3=x=>{let s="";for(let i=0;i<x.length;i+=8192)s+=String.fromCharCode(...x.subarray(i,i+8192));return btoa(s)},readBack=s=>Uint8Array.
from(atob(s),c=>c.charCodeAt(0)),keepSound=s=>s&&{from:s.from||0,kind:s.kind,rate:s.rate,channels:s.channels,step:s.step,about:written3(s.description),sizes:s.l.map(x=>x.length),data:written3(
bytes(s.l))};function openSound(s){let all=readBack(s.data),at3=0;return{...s,description:readBack(s.about),l:s.sizes.map(n=>all.subarray(at3,at3+=n))}}var CODECS=["avc1.640028","a\
vc1.4d0028","avc1.42e028"],canFilm=()=>typeof VideoEncoder=="function"&&typeof AudioEncoder=="function";function lead(ms,begins2){let at3=0;if(begins2>6)for(let n of ms)if((at3+n)/
1e3<=begins2-3)at3+=n;else break;return at3/1e3}async function movie({w,h,draw:draw2,ms,sound}){let[W8,H8]=[w+w%2,h+h%2],base={width:W8,height:H8,bitrate:6e6,framerate:12,avc:{format:"\
avc"},latencyMode:"quality"},c=new OffscreenCanvas(W8,H8),x=c.getContext("2d"),config=null;for(let hardwareAcceleration of["prefer-software","no-preference"])for(let codec of CODECS){
let o={...base,codec,hardwareAcceleration};!config&&(await VideoEncoder.isConfigSupported(o)).supported&&(config=o)}if(!config)throw new Error("no way to make a video here");let{l,
description}=await packed(VideoEncoder,config,async coder=>{let at3=0;for(let[i,long2]of ms.entries()){x.fillStyle="#2b2638",x.fillRect(0,0,W8,H8),x.drawImage(draw2(i),0,0);let frame3=new VideoFrame(
c,{timestamp:at3*1e3,duration:long2*1e3});for(coder.encode(frame3,{keyFrame:i%48===0}),frame3.close(),at3+=long2;coder.encodeQueueSize>4;)await new Promise(r=>setTimeout(r,5))}});if(l.
length!==ms.length||l.some((f,i)=>i&&f.at<=l[i-1].at))throw new Error("pictures are missing");let s=sound&&openSound(sound);return mp4({picture:{w:W8,h:H8,description,l:l.map((f,i)=>({
...f,long:ms[i]*90}))},sound:s&&{...s,skip:s.kind==="opus"?312:s.step,l:s.l.map(data=>({data,long:s.step}))}})}var show2=(laid,cut2,k,to,ms)=>(ms!==void 0&&laid.at&&(laid.print.hole.under=laid.at(ms,cut2?.on)),develop(laid.print,k,cut2,laid.dx,laid.dy,to));var book_exports={};__export(book_exports,{BOOK:()=>BOOK,FACE:()=>FACE2,GREEN:()=>GREEN,INK:()=>INK3,LEFT:()=>LEFT,PAGE:()=>PAGE,RIGHT:()=>RIGHT,SLIP:()=>SLIP,SOFT:()=>SOFT3,TAB:()=>TAB,
alone:()=>alone,asks:()=>asks,besides:()=>besides,blank:()=>blank,cardPages:()=>cardPages,clip:()=>clip,corners:()=>corners,cover:()=>cover,dayPages:()=>dayPages,doll:()=>doll,drawn:()=>drawn,
face:()=>face,fold:()=>fold,head:()=>head,label:()=>label,mark:()=>mark2,numbers:()=>numbers,open:()=>open2,paperPages:()=>paperPages,pose:()=>pose,printBook:()=>printBook,ribbon:()=>ribbon,
seatsOf:()=>seatsOf,shelves:()=>shelves,slip:()=>slip,soft:()=>soft,spot:()=>spot2,tape:()=>tape,turn:()=>turn,under:()=>under3,wardrobe:()=>wardrobe,whole:()=>whole4,write:()=>write});var INK3="#4a3a30",SOFT3="#94806a",PAPER2="#fdf4df",SHADE="#eddfc1",RULE="#e3d3b2",LEATHER=["#5b2c22","#7d4030","#96523d","#b06b50"],GOLD=["#8a5a1c","#d59a34","#f5cf6b","#fff0b3"],
BOOK={w:736,h:452,x:10,y:48,wide:690,tall:384},{x:BX,y:BY,wide:BW,tall:BH}=BOOK,PX=BX+16,PY=BY+10,PW=329,PH=BH-22,MID=PX+PW,PAGE={x:PX,y:PY,w:PW,h:PH},LEFT=PX+18,RIGHT=MID+20;function drawn(pack3,id3,f,wear=pack3.
wear[0].id,colour3=pack3.colours[0]?.id){pack3.anims[id3]||(id3=[pack3.states.idle].flat(2).find(x=>pack3.anims[x]));let[c,g]=make(pack3.W,pack3.H),stands=[pack3.states.idle].flat(
2).includes(id3);paint(c,pack3.W,pack3.H,stands?still(pack3,wear,colour3,{id:id3,f,dir:-1,solo:1}):pack3.draw(id3,f,{dir:-1,...pack3.dress?.(wear,colour3),solo:1}));let{data}=g.getImageData(
0,0,pack3.W,pack3.H),[a,b,r,d]=[pack3.W,pack3.H,0,0];for(let y=0,i=3;y<pack3.H;y++)for(let x=0;x<pack3.W;x++,i+=4)data[i]>90&&(a=Math.min(a,x),r=Math.max(r,x+1),b=Math.min(b,y),d=y+
1);return[c,data,[a,b,r,d]]}function pose(pack3,id3,f,wear,part4,colour3){let[c,,box3]=drawn(pack3,id3,f,wear,colour3),[a,b,r,d]=box3;part4&&(a+=Math.round(part4[0]*(r-a)),r=a+Math.
min(part4[1],r-a),b+=part4[3]||0,d=Math.min(d,b+part4[2]));let[o,x]=make(r-a,d-b);return x.drawImage(c,-a,-b),o}function head(pack3,w,h,wear,colour3){let all=pose(pack3,"idle",0,wear,
void 0,colour3),{width:W8,height:H8}=all,{data}=all.getContext("2d").getImageData(0,0,W8,H8),of=new Int32Array(W8*H8),best2=[0];for(let i=0,n=0;i<W8*H8;i++){if(of[i]||data[i*4+3]<=
90)continue;let l=[i];of[i]=++n;for(let q of l)for(let[a2,b2]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]]){let x2=q%W8+a2,y=Math.floor(q/W8)+b2,k=y*W8+x2;x2<0||y<0||x2>=
W8||y>=H8||of[k]||data[k*4+3]<=90||(of[k]=n,l.push(k))}l.length>best2.length&&(best2=l)}let xs=best2.map(q=>q%W8),ys=best2.map(q=>Math.floor(q/W8)),[a,b]=[xs,ys].map(l=>l.reduce((m,v)=>Math.
min(m,v))),[e,f]=[xs,ys].map(l=>l.reduce((m,v)=>Math.max(m,v))+1),[c,x]=make(Math.min(w,e-a),Math.min(h,f-b));return x.drawImage(all,-a,-b),c}var blank=c=>{let{data}=c.getContext("\
2d").getImageData(0,0,c.width,c.height),n=0;for(let i=3;i<data.length;i+=4)data[i]>90&&n++;return n>c.width*c.height*.8},flat=(from2,colour3)=>{let[c,x]=make(from2.width,from2.height);
return x.drawImage(from2,0,0),x.globalCompositeOperation="source-in",box(x,colour3,0,0,c.width,c.height),c},soft=(x,colour3,a,b,w,h,k=1)=>{for(let i=0;i<k;i++)box(x,colour3,a+k-i,b+
i,w-2*(k-i),1),box(x,colour3,a+k-i,b+h-1-i,w-2*(k-i),1);box(x,colour3,a,b+k,w,h-2*k)},under3=(x,a,b,w,h,d=3)=>{for(let i=1;i<=d;i++)box(x,`rgba(94,62,30,${.2-i*.045})`,a+i,b+i,w,h)};
function leather(x,a,b,w,h){soft(x,DARK,a,b,w,h,3),soft(x,LEATHER[1],a+2,b+2,w-4,h-4,2);let r=dice(5);for(let i=0;i<w*h/26;i++){let p=a+3+r()*(w-8),q=b+3+r()*(h-6);box(x,r()>.5?mix2(
LEATHER[1],LEATHER[2],.45):mix2(LEATHER[1],LEATHER[0],.35),p,q,r()>.6?2:1,1)}box(x,LEATHER[3],a+4,b+2,w-8,1),box(x,LEATHER[2],a+3,b+3,w-6,1),box(x,LEATHER[2],a+2,b+4,1,h-8),box(x,LEATHER[0],
a+3,b+h-4,w-6,2),box(x,LEATHER[0],a+w-4,b+4,2,h-8)}function corner(x,a,b,i,j,n=26){for(let q=0;q<n;q++)for(let p=0;p<n-q;p++){if(p+q<3)continue;let edge=p+q>n-4||p<2||q<2,v=(p+q*2)/
(n*1.5);box(x,p+q>n-3?DARK:edge?GOLD[2]:p===q+3||p===q+4?GOLD[3]:v<.32?mix2(GOLD[1],GOLD[2],.5):GOLD[1],a+i*p,b+j*q)}for(let[p,q]of[[7,7],[15,4],[4,15]])box(x,GOLD[0],a+i*p-1,b+j*q-
1,3,3),box(x,GOLD[3],a+i*p,b+j*q)}var stitches=(x,a,b,w,h)=>{for(let i=a;i<a+w-4;i+=7)for(let y of[b,b+h])box(x,"#e8b98a",i,y,4,1),box(x,LEATHER[0],i,y+1,4,1);for(let j=b+3;j<b+h-4;j+=
7)for(let y of[a,a+w])box(x,"#e8b98a",y,j,1,4),box(x,LEATHER[0],y+1,j,1,4)};function layers(p){p.lies=[],p.spots=[],p.over=make(p.w,p.h)[0],p.top=p.over.getContext("2d")}var spot2=(p,does,x,y,w,h,label2,more)=>p.
spots.push({does,x,y,w,h,label:label2,...more}),GREEN="#5c9a63",TABS={days:["#d9534a",[".w...w.","wwwwwww","w.....w","w.w.w.w","w.....w","w.w.w.w","wwwwwww"],0],cards:["#4f83cc",["\
..wwwww","..w...w","wwwww.w","w...w.w","w...w.w","w...www","wwwww.."],0],stories:[GREEN,[".wwwwww..","w.w....w.",".ww....w.","..w.w..w.","..w..w.ww","..w.....w","..wwwwww."],1],thanks:[
"#c98a2b",[".ww.ww.","wwwwwww","wwwwwww","wwwwwww",".wwwww.","..www..","...w..."],0]},whole4=steps5=>{let q;do q=steps5.next();while(!q.done);return q.value};function*open2(tab,t,half,news2){
let p=new Print(BOOK.w,BOOK.h),{x}=p;layers(p),p.news=news2;for(let i=5;i>0;i--)soft(x,"rgba(24,16,40,.07)",BX-2,BY+i+3,BW+4,BH+1,3);(news2?.tabs||["days","cards"]).forEach((k,i)=>{
let on=k===tab,y=BY+26+i*50,w=on?34:27,[c,icon2,at3]=TABS[k];soft(x,DARK,BX+BW-6,y,w+6,40,2),soft(x,c,BX+BW-6,y+1,w+5,38,2),box(x,mix2(c,"#ffffff",.4),BX+BW,y+1,w-3,1),box(x,mix2(c,
"#000000",.25),BX+BW,y+38,w-3,1);for(let q=0;q<5;q++)box(x,`rgba(20,10,20,${.3-q*.05})`,BX+BW+q,y+1,1,38);dots2(x,icon2,{w:"#ffffff"},BX+BW+(on?12:9)-at3,y+8),spot2(p,{tab:k},BX+BW,
y,w,40,told(t,t(`book_${k}`),news2?.[k]),{on,lit:[0,1,1,1]}),p.small(t(`book_${k}`),BX+BW+(on?16:13),y+28,{colour:"#ffffff",align:"center",size:7.6,most:on?34:30}),mark2(p,BX+BW+w-
7,y+3,news2?.[k])}),yield,leather(x,BX,BY,BW,BH),yield;for(let[a,b,i,j]of[[BX+2,BY+2,1,1],[BX+BW-3,BY+2,-1,1],[BX+2,BY+BH-3,1,-1],[BX+BW-3,BY+BH-3,-1,-1]])corner(x,a,b,i,j,22);for(let i=4;i>=
0;i--)box(x,i%2?"#c9b48a":"#f3e6c6",PX-i*2,PY+i,PW*2+i*4,PH),box(x,"#a58c62",PX-i*2,PY+i+PH-1,PW*2+i*4,1);box(x,PAPER2,PX,PY,PW*2,PH);let r=dice(11);for(let i=0;i<900;i++)box(x,r()>
.5?"#f8ebcf":"#fffaeb",PX+r()*(PW*2-2),PY+r()*(PH-1),r()>.7?2:1,1);yield;for(let y=0;y<PH;y++){y%100===99&&(yield);for(let i=0;i<30;i++){let v=(1-i/30)**2;for(let a of half?[]:[MID-
1-i,MID+i])v>grain(a,y)*1.15&&box(x,i<2?"#cbb185":i<6?"#e2cfa8":"#f3e6c8",a,PY+y);if(i<10)for(let a of[PX+i,PX+PW*2-1-i])(1-i/10)*.55>grain(a,y)&&box(x,"#f3e5c5",a,PY+y)}}if(half)return p;
for(let y=0;y<PH;y+=1)box(x,"#a98a5c",MID,PY+y);for(let i=0;i<4;i++){let y=PY+40+i*92;box(x,"#fff8e6",MID-1,y,3,14),box(x,"#c5aa7c",MID+2,y,1,14)}return p}function ribbon(p,colour3="\
#c8414b",a=MID-14){p.ribbon=colour3;let{top:x}=p,end=BY+BH+14;for(let y=PY-1;y<end;y++){let cut2=Math.max(0,y-end+5);for(let i=0;i<9;i++)Math.abs(i-4)<cut2||box(x,i<1||i>7?mix2(colour3,
"#000000",.32):i<3?mix2(colour3,"#ffffff",.24):colour3,a+i+0,y);y<PY+PH&&box(p.x,"rgba(94,62,30,.16)",a+9+0,y,2,1)}}var TAPES={stripes:(i,j)=>(i+j)%8<4?"#f2a6b0":"#fbd9dc",dots:(i,j)=>i%
7===3&&j%6===2||i%7===0&&j%6===5?"#ffffff":"#8fc6b4",check:(i,j)=>["#f7dc8b","#eebf5e","#f2cd74"][Math.floor(i/3)%2+Math.floor(j/3)%2],snow:(i,j)=>i%9===4&&j>2&&j<8||j===5&&i%9>1&&
i%9<7?"#ffffff":"#7fa7dd"};function tape(p,a,b,w=40,kind="stripes"){let{top:x}=p;for(let j=0;j<11;j++)for(let i=0;i<w;i++)(i===0||i===w-1)&&j%2||(x.globalAlpha=.9,box(x,j===0?mix2(
TAPES[kind](i,j),"#ffffff",.4):j===10?mix2(TAPES[kind](i,j),"#6b4a3a",.25):TAPES[kind](i,j),a+i,b+j));x.globalAlpha=1}function corners(p,a,b,w,h,colour3="#3b3448"){for(let[u,v,i,j]of[
[a-2,b-2,1,1],[a+w+1,b-2,-1,1],[a-2,b+h+1,1,-1],[a+w+1,b+h+1,-1,-1]])for(let q=0;q<13;q++)for(let k=0;k<13-q;k++)box(p.top,k+q>10?mix2(colour3,"#ffffff",.35):colour3,u+i*k,v+j*q)}function clip(p,a,b){
let l=["..kkkkk..",".kssssdk.","ksdkkksdk","ksk...ksk","kskkk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk","ksksk.ksk"],end=["ksksk.ksk","kskskkksk",
".k.ksssk.","....kkk.."];dots2(p.top,[...l,...end],{k:"#54607c",s:"#dfe7f5",d:"#a9b6d0"},a,b)}function put(p,laid,cut2,x,y){under3(p.x,x+1,y+1,laid.print.w-2,laid.print.h-2),p.lies.
push({laid,cut:cut2,x,y})}var FLAKE=["....w....",".w..w..w.","..w.w.w..","...www...","wwwwwwwww","...www...","..w.w.w..",".w..w..w.","....w...."];function twig(p,a,b){let{top:x}=p,
r=dice(3);for(let i=0;i<74;i++){let X=a-i,Y=b+Math.round(i*.3+3*Math.sin(i/16));for(let s of[-1,1]){let n=5+Math.floor(r()*5)-Math.floor(i/20);if(i%2)for(let k=1;k<n;k++)box(x,k>n-
3?"#58a37c":k%3?"#2f7a5c":"#24614c",X-Math.round(k*.8),Y+s*k)}box(x,"#7a4f36",X,Y,1,2)}for(let[i,j,c]of[[16,12,"#e2574c"],[40,17,"#f0b93f"],[60,22,"#5f8fd0"]])box(x,"#8a6a47",a-i+3,
b+j-3,1,3),soft(x,DARK,a-i-1,b+j-1,9,9,2),soft(x,c,a-i,b+j,7,7,2),box(x,mix2(c,"#ffffff",.65),a-i+1,b+j+2,2,2),box(x,mix2(c,"#000000",.25),a-i+2,b+j+6,4,1)}var FEET={gus:["...o...",
"o..o..o","o..o..o","ooooooo",".ooooo.","..ooo..","...o..."],bruno:["..o.o..","o.o.o.o","o.....o","..ooo..",".ooooo.",".ooooo.","..o.o.."],rollo:[".oo.oo.",".oo.oo.","..o.o..","..o\
oo..","...oo..","...o...","......."]};function steps3(p,id3,a,b,n,colour3="#e4d2ab"){for(let i=0;i<n;i++){let l=(FEET[id3]||FEET.bruno).map(r=>r),turned2=l[0].split("").map((_,q)=>l.
map(r=>r[q]).reverse().join(""));dots2(p.x,turned2,{o:colour3},a+i*12,b+(i%2?6:0)-Math.round(4*Math.sin(i/3)))}}var told=(t,word3,n)=>n?`${word3}. ${t(n>1?"book_new_n":"book_new_1",
{n})}`:word3;function mark2(p,a,b,n){n&&(soft(p.top,DARK,a-8,b-6,15,14,3),soft(p.top,"#e2574c",a-7,b-5,13,12,2),p.high=[...p.high||[],{text:n>9?"9+":String(n),x:a-.5,y:b+4,colour:"\
#ffffff",align:"center",size:8.4,most:12}])}function label(p,text4,a,b,w){soft(p.top,DARK,a,b,w,13,2),soft(p.top,"#e2574c",a+1,b+1,w-2,11,2),p.high=[...p.high||[],{text:text4,x:a+w/
2,y:b+9.2,colour:"#ffffff",align:"center",size:7.4,most:w-6}]}var SCATTER={winter:[FLAKE,{w:"#a9c4ea"}],spring:[[".pp.pp.","ppppppp",".ppypp.","ppyyypp",".ppypp.","ppppppp",".pp.pp\
."],{p:"#f6b9cf",y:"#f3c74b"}],summer:[["...y...",".y...y.","..yyy..","y.yyy.y","..yyy..",".y...y.","...y..."],{y:"#f3b93f"}],autumn:[["...o...",".o.o.o.",".ooooo.","ooorooo",".oor\
oo.","...r...","...r..."],{o:"#e08a45",r:"#b3532b"}]};function*dayPages(day2,t){let p=yield*open2("days",t,day2.half,day2.news),{x}=p,d=new Date(day2.at);yield,under3(x,LEFT,PY+13,
38,42),soft(x,DARK,LEFT-1,PY+12,40,44,2),soft(x,"#fffdf7",LEFT,PY+13,38,42,1),soft(x,"#d9534a",LEFT,PY+13,38,14,1),box(x,"#b53d37",LEFT,PY+26,38,1);for(let a of[9,27])box(x,DARK,LEFT+
a,PY+10,3,6),box(x,"#dfe7f5",LEFT+a+1,PY+10,1,5);p.small(month(day2.at),LEFT+19,PY+24,{colour:"#ffffff",align:"center",size:7.4}),p.title(String(d.getDate()),LEFT+19,PY+48,{align:"\
center",colour:INK3}),p.title(weekday(day2.at),LEFT+48,PY+34,{colour:INK3}),p.small(day2.under,LEFT+48,PY+49,{colour:SOFT3,size:9});let stick=(m,as,a,b)=>{put(p,as.laid,as.cut,a,b),
spot2(p,{take:m.id},a,b,as.laid.print.w,as.laid.print.h,m.name),m.waits?label(p,t("book_waits"),a+as.laid.print.w-34,b-5,40):m.fresh&&label(p,t("book_new"),a+as.laid.print.w-24,b-7,
30)},[big,...rest2]=day2.moments;if(big){let{w}=big.laid.print,a=LEFT+Math.round((284-w)/2);stick(big,big,a,PY+68),tape(p,a+Math.round(w/2)-25,PY+62,50,day2.season==="winter"?"snow":
"check")}else p.small(t("book_none"),LEFT+142,PY+140,{colour:SOFT3,size:9,align:"center"});let y=PY+232;day2.lines.slice(0,6).forEach(([icon2,text4],i)=>{dots2(x,ICONS2[icon2],INKS,
LEFT+2,y+i*17-7),p.small(text4,LEFT+15,y+i*17,{colour:INK3,size:9,most:268})});for(let i=0;day2.first&&i<6;i++)for(let a=0;a<284;a+=3)box(x,RULE,LEFT+2+a,y+4+i*17,2,1);steps3(p,day2.
feet,LEFT+112,y+85+13,11),yield;let wide2=rest2[0]?.wide,[one3,two4,three]=wide2?[rest2[0],null,rest2[1]]:rest2;if(one3){let a=wide2?RIGHT+Math.round((292-one3.laid.print.w)/2):RIGHT+
4;stick(one3,one3,a,PY+(wide2?30:20)),corners(p,a,PY+(wide2?30:20),one3.laid.print.w,one3.laid.print.h)}two4&&(stick(two4,two4.card,RIGHT+148,PY+52),clip(p,RIGHT+166,PY+44)),three&&
(stick(three,three,RIGHT+14,PY+190),tape(p,RIGHT+14+38,PY+185,40,"stripes")),yield;let top=PY+(two4?80+two4.card.laid.print.h:wide2||one3?214:60),from2=three||two4?RIGHT+146:RIGHT+
4,n=Math.floor((PY+PH-24-top)/17)+1,long2=RIGHT+288-from2;for(let i=0;day2.first&&i<n;i++)for(let a=0;a<long2;a+=3)box(x,RULE,from2+a,top+4+i*17,2,1);day2.first&&(p.note={x:from2,y:top-
12,w:long2,h:n*17,step:17,size:9}),day2.season==="winter"&&twig(p,PX+PW*2-1,PY+2);for(let[a,b]of[[262,24],[240,38],[276,44]])dots2(x,...SCATTER[day2.season],LEFT+a,PY+b);return numbers(
p,day2.page),turn(p,day2.turns,t,day2.news),ribbon(p),day2.sits&&p.top.drawImage(day2.sits,LEFT+190,BY+3-day2.sits.height),p}var numbers=(p,n)=>{p.small(String(n),PX+18,PY+PH-5,{colour:SOFT3,
size:8}),p.small(String(n+1),PX+PW*2-18,PY+PH-5,{colour:SOFT3,size:8,align:"right"})};function turn(p,[back,on]=[],t,news2){back&&fold(p,-1,PX,t,news2?.back),on&&fold(p,1,PX+PW*2-1,
t,news2?.on)}function fold(p,side,a,t,news2){let b=PY+PH-1,n=17;for(let q=0;q<n;q++)for(let i=0;i<n-q;i++){let c=i+q>n-3?"#c5aa7c":i+q>n-6?"#fffaf0":i+q>n-12?"#f1e3c4":"#e6d5b0";box(
p.top,c,a-side*i,b-q)}spot2(p,{turn:side},side<0?a:a-38,b-38,39,39,told(t,t(`book_${side<0?"back":"on"}`),news2),{fold:side}),mark2(p,side<0?a+22:a-14,b-14,news2)}function*paperPages({
month:month2,front:front2,inside:inside2,name,page,turns,half,news:news2,fresh},t){let p=yield*open2("days",t,half,news2),[a,b,y]=[LEFT-6,RIGHT-6,PY+12],{print:print2}=front2.laid;
return put(p,front2.laid,front2.cut,a,y),put(p,{print:inside2.print},null,b,y),spot2(p,{paper:month2},a,y,print2.w,print2.h,name),fresh&&label(p,t("book_new"),a+print2.w-44,y-9,30),
inside2.stories.forEach((s,i)=>{let r=inside2.print.room[i];p.lies.push({picture:s.picture,x:b+r.x,y:y+r.y,w:r.w,h:r.h}),spot2(p,{take:s.id},b+r.x,y+r.y,r.w,r.h,s.name)}),numbers(p,
page),turn(p,turns,t,news2),ribbon(p),p}function pocket(p,a,b,w=88){let{x}=p;box(x,SHADE,a-4,b-4,w+8,140),line(x,"#d5c29a",a-4,b-4,w+8,140),box(x,"#fff9ea",a-3,b+135,w+6,1);for(let i=a-
1;i<a+w;i+=5)box(x,"#c3ab7d",i,b+134,3,1);for(let j=b;j<b+130;j+=5)for(let q of[a-3,a+w+2])box(x,"#c3ab7d",q,j,1,3)}function front(p,a,b,w=88){let{top:x}=p;for(let j=14;j<133;j++)for(let[
at3,n,v]of[[w*.9,9,"24"],[w*.9+14,3,"1c"]]){let q=Math.round(at3-(j-14)*.55),f=Math.max(0,q),e=Math.min(w,q+n);e>f&&box(x,`#ffffff${v}`,a+f,b+j,e-f,1)}for(let i=0;i<w;i++){let m=Math.
abs(i-w/2+.5),y=m<15?14+Math.round(Math.sqrt(225-m*m)*.5):14;box(x,"#ffffff66",a+i,b+y,1,1)}}var TAB={w:46,h:42};function seatsOf(ids,who2,half){let w=half?TAB.w-2:TAB.w,first=half?
PX:PX+8,room3=half?338:PW*2-16,n=ids.length,each=Math.floor((room3-w)/Math.max(1,n-1));if(each>=w)return ids.map((_,i)=>({a:first+i*Math.min(w+4,each),w,seen:w}));let me=ids.indexOf(
who2),step2=Math.floor((room3-2*w)/Math.max(1,n-2));return ids.map((_,i)=>({a:first+i*step2+(i>me?w-step2:0),w,seen:i===me||i===n-1?w:step2}))}function tabOf(x,m,a,y,w,up,light){let b=y-
(up?4:0),h=BY+18-b;soft(x,DARK,a,b,w,h,3),soft(x,mix2(m.colour,"#ffffff",light?.5:.18),a+1,b+1,w-2,h,3),box(x,mix2(m.colour,"#ffffff",.75),a+4,b+1,w-8,1),x.drawImage(m.head,a+Math.
round((w-m.head.width)/2),b+3+TAB.h-m.head.height)}var risen=(m,w,n)=>k=>{let[c,x]=make(w,TAB.h+6),p={top:x};tabOf(x,m,0,4,w,!0,!0),mark2(p,w-9,6,n);let[o,g]=make(c.width*k,c.height*
k);return g.drawImage(c,0,0,o.width,o.height),write(g,k,p.high),o};function*cardPages({who:who2,crew,slots,kept,page,turns,half,news:news2},t){let p=yield*open2("cards",t,half,news2),
{x}=p,y=BY-TAB.h-2,seats=seatsOf(crew.map(m=>m.id),who2.id,half),tabs=make(BOOK.w,BOOK.h);crew.forEach((m,i)=>{let{a,w:w2,seen}=seats[i],on=m.id===who2.id,n=!on&&news2?.of(m.id);tabOf(
tabs[1],m,a,y,w2,on,on),spot2(p,{who:m.id},a,y-4,seen,TAB.h+6,told(t,m.name,n),{on,...seen<w2?{rise:risen(m,w2,n)}:{lit:[1,5,1,0]}})}),yield;let book2=make(BOOK.w,BOOK.h);book2[1].
drawImage(p.c,0,0),x.clearRect(0,0,BOOK.w,BOOK.h),x.drawImage(tabs[0],0,0),x.drawImage(book2[0],0,0),yield,soft(x,DARK,LEFT-1,PY+6,50,49,4),soft(x,GOLD[1],LEFT,PY+7,48,47,4),soft(x,
mix2(who2.colour,"#ffffff",.62),LEFT+2,PY+9,44,43,3),x.drawImage(who2.head,LEFT+2+Math.round((44-who2.head.width)/2),PY+52-who2.head.height),p.title(who2.name,LEFT+58,PY+29,{colour:INK3}),
p.small(who2.count,LEFT+284,PY+28,{colour:SOFT3,size:9,align:"right"});let all=who2.all,w=226;soft(x,DARK,LEFT+58,PY+38,w,11,2),soft(x,"#fff9ea",LEFT+59,PY+39,w-2,9,1);for(let i=0;i<
all;i++){let a=LEFT+60+Math.round(i*(w-4)/all),b=LEFT+60+Math.round((i+1)*(w-4)/all)-1,c=["#ff9fb2","#ffc78f","#f7dc74","#a9ecb4","#9fdcff","#c3b2ff"][i%6];box(x,i<who2.got?c:"#ead\
cbb",a,PY+40,b-a,7),i<who2.got&&(box(x,"#ffffffaa",a,PY+40,b-a,2),box(x,"#00000022",a,PY+46,b-a,1))}let place3=(side,i)=>[(side?RIGHT+4:LEFT)+i%3*98,PY+63+Math.floor(i/3)*144],fill3=function*(side,l){
let i=0;for(let s of l){yield;let[a,b]=place3(side,i),w2=s?.laid?s.laid.print.w:88;if(pocket(p,a,b,w2),s?.laid)put(p,s.laid,s.cut,a,b),spot2(p,{take:s.id},a,b,w2,132,s.name),front(
p,a,b,w2),s.fresh&&label(p,t("book_new"),a+w2-24,b-7,30);else if(s?.shape){soft(x,"#dfcda5",a+4,b+4,80,124,2);for(let j=0;j<124;j++)for(let q=0;q<80;q++)(q+j)%8===0&&(q-j+800)%8===
0&&box(x,"#d3bf93",a+4+q,b+4+j);let c=flat(s.shape,"#bda678"),[win,v]=make(78,84);v.drawImage(c,Math.round(39-c.width/2),82-c.height),x.drawImage(win,a+5,b+6),p.small(s.hint,a+44,b+
108,{colour:"#8f7849",align:"center",size:7.6,most:74}),p.small(s.nr,a+44,b+120,{colour:"#a8925f",align:"center",size:7}),front(p,a,b,w2)}else front(p,a,b,w2);i+=w2>100?2:1}};return yield*fill3(
0,slots),p.title(t("book_rest"),RIGHT+4,PY+29,{colour:INK3}),p.small(who2.rest,RIGHT+4,PY+45,{colour:SOFT3,size:9}),yield*fill3(1,kept),numbers(p,page),turn(p,turns,t,news2),crew.forEach(
(m,i)=>mark2(p,seats[i].a+seats[i].seen-5,y+2,m.id!==who2.id&&news2?.of(m.id))),ribbon(p,"#4f83cc"),p}function cover({crew,name,count,since},t){let p=new Print(372,452),{x}=p,a=14,
b=22,w=332,h=404;layers(p);for(let i=5;i>0;i--)soft(x,"rgba(24,16,40,.07)",a-2,b+i+3,w+6,h+1,3);soft(x,DARK,a+6,b+4,w,h-5,3);for(let i=0;i<5;i++)box(x,i%2?"#c9b48a":"#f3e6c6",a+w+i,
b+7,1,h-11);leather(x,a,b,w,h);for(let i=0;i<24;i++)box(x,`rgba(30,10,10,${[.35,.2,.1,.05][Math.min(3,Math.abs(i-21))]??0})`,a+2+i,b+4,1,h-8);for(let y of[40,120,270,350])box(x,GOLD[0],
a+2,b+y+5,20,1),box(x,GOLD[1],a+2,b+y,20,5),box(x,GOLD[3],a+2,b+y+1,20,1);stitches(x,a+34,b+12,w-48,h-25),corner(x,a+w-3,b+2,-1,1,40),corner(x,a+w-3,b+h-3,-1,-1,40);let wx=a+54,wy=b+
108,ww=244,wh=190;soft(x,LEATHER[0],wx-7,wy-7,ww+14,wh+14,5),soft(x,GOLD[0],wx-5,wy-5,ww+10,wh+10,4),soft(x,GOLD[2],wx-4,wy-4,ww+8,wh+8,3),soft(x,GOLD[1],wx-3,wy-3,ww+6,wh+6,3),line(
x,DARK,wx-1,wy-1,ww+2,wh+2);let view=crew.view(ww,wh);x.drawImage(view,wx,wy);for(let j=0;j<wh;j++){let q=Math.round(ww*.8-j*.7);for(let[d,n]of[[0,20],[28,5]]){let f=Math.max(0,q+d),
e=Math.min(ww,q+d+n);e>f&&box(x,"#ffffff1c",wx+f,wy+j,e-f,1)}}spot2(p,{tab:"days"},a,b,w,h,t("book_open"),{lit:[w,0,0,0]});let mid=wx+ww/2;soft(x,LEATHER[0],mid-87,b+31,174,52,5),soft(
x,GOLD[0],mid-85,b+33,170,48,4),soft(x,GOLD[2],mid-84,b+34,168,46,3),soft(x,GOLD[1],mid-82,b+36,164,42,3),soft(x,PAPER2,mid-81,b+37,162,40,3),line(x,SHADE,mid-78,b+40,156,34),p.title(
name,mid,b+63,{colour:LEATHER[0],align:"center"}),(y=>{for(let i=0;i<70;i++)for(let s of[-1,1])box(x,i%9===8?GOLD[3]:GOLD[1],mid+s*(12+i),y);dots2(x,["...g...","..gwg..",".gwggg.",
"gwggggg",".ggggg.","..ggg..","...g..."],{g:GOLD[1],w:GOLD[3]},mid-3,y-3)})(b+326),p.small(count,mid,b+350,{colour:GOLD[2],align:"center",size:9.6}),p.small(since,mid,b+364,{colour:"\
#d8a583",align:"center",size:8.4});for(let y=b+h-4;y<448;y++)for(let i=0;i<9;i++)Math.abs(i-4)>=y-452+9&&box(x,i<1||i>7?"#8d2c35":i<3?"#dc6d73":"#c8414b",a+60+i,y);return p}function windowFor({
laid,cut:cut2,w,tall,below,foot=0}){let{w:cw,h:ch}=laid.print,down=below?ch+14:0,high=below?down+tall:Math.max(ch,tall),W8=below?36+w:40+cw+20+w,H8=40+high+foot,p=new Print(W8,H8),
{x}=p,left=below?Math.round((W8-cw)/2):16,top=below?18:16+Math.round((high-ch)/2);layers(p);for(let i=4;i>0;i--)soft(x,"rgba(24,16,40,.07)",2-i/2,i+3,W8-6,H8-8,4);return soft(x,DARK,
3,2,W8-6,H8-7,4),soft(x,LEATHER[1],4,3,W8-8,H8-9,4),soft(x,LEATHER[3],5,3,W8-10,1,0),soft(x,PAPER2,8,7,W8-16,H8-17,3),p.lies.push({laid,cut:cut2,x:left,y:top}),under3(x,left+1,top+
1,cw-2,ch-2),{p,x,W:W8,high,down,left,top,c:below?18:cw+40}}function touch(p,{laid,left,top},people,does){let{hole}=laid.print;return people.map(([id3,name,b])=>{let a=Math.max(0,b[0]+
laid.dx),u=Math.max(0,b[1]+laid.dy),w=Math.min(hole.w,b[2]+laid.dx)-a,h=Math.min(hole.h,b[3]+laid.dy)-u,at3=[left+hole.x+a,top+hole.y+u,w,h];return w>4&&h>4&&spot2(p,does(id3),...at3,
name,{lit:[0,0,0,0]}),[id3,at3]})}var cross=(p,W8,down,close)=>{dots2(p.x,["kk...kk",".kk.kk.","..kkk..","..kkk..",".kk.kk.","kk...kk"],{k:SOFT3},W8-26,down+18),spot2(p,close,W8-31,
down+12,18,18,"close")};function oneOf(p,l,on,does,c,y,w){let wide2=(w-4)/l.length;soft(p.x,SHADE,c-1,y,w-2,20,2),l.forEach(([v,word3],k)=>{let f=Math.round(c+k*wide2),m=Math.floor(
wide2);v===on&&(soft(p.x,DARK,f,y+1,m,18,2),soft(p.x,"#fffdf7",f+1,y+2,m-2,16,2)),p.small(word3,f+m/2,y+13,{colour:v===on?INK3:SOFT3,align:"center",size:9,most:m-6}),spot2(p,does(v),
f,y+1,m,18,word3,{on:v===on,lit:[1,1,1,1]})})}function buttons(p,keys,c,y,w){let room3=w-2-6*(keys.length-1),k=c-1;for(let[word3,does,size2,main]of keys){let m=Math.round(room3*size2);
soft(p.x,DARK,k,y,m,24,3),soft(p.x,main?"#d99a2b":SHADE,k+1,y+1,m-2,22,2),soft(p.x,main?"#f3c74b":"#fffdf7",k+1,y+1,m-2,19,2),p.small(word3,k+m/2,y+14,{colour:INK3,align:"center",size:9.6,
most:m-8}),spot2(p,does,k,y,m,24,word3,{lit:[1,1,1,2]}),k+=m+6}}var doll=(pack3,wear,colour3)=>pose(pack3,"idle",0,wear,void 0,colour3);function face(pack3,wear,colour3,w,h){let[all,
,[left,top]]=drawn(pack3,"idle",0,wear,colour3),[ahead,up]=pack3.mouth||[pack3.body.w*.4,pack3.body.h*.5],[o,x]=make(w,h);return box(x,"#fffdf7",0,0,w,h),x.drawImage(all,-Math.max(
left-3,Math.round(pack3.feet.x-ahead-w*.42)),-Math.min(pack3.feet.y+1-h,Math.max(top-2,Math.round(pack3.feet.y-up-h*.62)))),o}var FACE2=32,beside2=n=>n>6?270:222,besides=n=>Math.min(
45,Math.floor((beside2(n)+2)/n)),SHELVES=186,shelves=dolls=>dolls.every(d=>d.height<=51)?3:2;function wardrobe({laid,cut:cut2,name,under:wears,people,who:who2,kinds,kind,items,rows,
pages,hint,keys,close,below}){let{w:cw}=laid.print,w=below?Math.max(270,cw):222,q=windowFor({laid,cut:cut2,w,tall:322,below}),{p,x,W:W8,c,down}=q,each=(w+2)/3,wide2=Math.floor(each)-
4,tall=SHELVES/rows-4;p.title(name,c,down+33,{colour:INK3,most:w-26,lines:1}),p.small(wears,c,down+48,{colour:SOFT3,size:9,most:w-4}),cross(p,W8,down,close);let at3=touch(p,{laid,...q},
people,id3=>({dress:id3})).find(([id3])=>id3===who2)?.[1];at3&&people.length>1&&dots2(p.top,["kkkkkkkkk","kyyyyyyyk",".kyyyyyk.","..kyyyk..","...kyk...","....k...."],{k:DARK,y:GOLD[2]},
Math.round(at3[0]+at3[2]/2)-4,Math.max(q.top+laid.print.hole.y+1,at3[1]-8));let y=down+60;kinds.length>1&&oneOf(p,kinds,kind,k=>({kind:k}),c,y,w),y+=28,items.forEach(([id3,word3,picture4,
on],i)=>{let a=Math.round(c-1+i%3*each),b=y+Math.floor(i/3)*(tall+4),{width:W9,height:H8}=picture4,s=[1,1.5,2].find(n=>W9<=(wide2-2)*n&&H8<=(tall-6)*n)||3;soft(x,DARK,a,b,wide2,tall,
2),soft(x,on?"#fdeeb8":"#fffdf7",a+1,b+1,wide2-2,tall-2,1),box(x,on?"#f3d98c":SHADE,a+2,b+tall-9,wide2-4,7),p.lies.push({picture:picture4,x:a+Math.round((wide2-W9/s)/2),y:b+tall-5-
Math.round(H8/s),w:W9/s,h:H8/s}),on&&[GOLD[2],GOLD[1]].forEach((colour3,n)=>line(p.top,colour3,a-n-1,b-n-1,wide2+2+2*n,tall+2+2*n)),spot2(p,{piece:id3},a,b,wide2,tall,word3,{on,lit:[
1,1,1,1]})}),y+=SHELVES;let[page,many]=pages,side=(by,f,l)=>{let can=by<0?page>0:page<many-1;dots2(x,l,{k:can?INK3:"#d9cbae"},f,y+4),can&&spot2(p,{turn:by},f-7,y-2,19,18,String(page+
by+1),{lit:[0,0,0,0]})};return hint&&p.small(hint,c,y+10,{colour:SOFT3,size:8.4,most:w-66}),many>1&&(side(-1,c+w-56,["..kk",".kk.","kk..",".kk.","..kk"]),p.small(`${page+1} / ${many}`,
c+w-30,y+10,{colour:INK3,size:9,align:"center"}),side(1,c+w-9,["kk..",".kk.","..kk",".kk.","kk.."])),buttons(p,keys,c,y+20,w),p}function alone({laid,cut:cut2,name,under:when2,rows,
keys,more,says,lines:lines2=0,strip:strip2,close,renames,below,people=[]}){let{w:cw}=laid.print,w=below?Math.max(270,cw):beside2(people.length),ROW2=w<270?5:6,tall=([,l,,,faces])=>faces?
FACE2+18:l[0][2]?13+28*Math.ceil(l.length/ROW2):40,taken=rows.reduce((n2,r2)=>n2+tall(r2),0),asks2=115+taken+12*lines2,win=windowFor({laid,cut:cut2,w,tall:asks2,below,foot:strip2?68:
0}),{p,x,W:W8,high,down,c}=win,a=16;touch(p,{laid,...win},people,id3=>({dress:id3}));let n=p.title(name,c,down+33,{colour:INK3,most:w-(renames?42:26)});renames&&(dots2(x,[".....kk",
"....kyk","...kyk.","..kyk..",".kyk...","kwk....","kk....."],{k:SOFT3,y:"#f3c74b",w:"#fffdf7"},W8-46,down+18),p.name={x:c-3,y:down+16,w:w-24,h:22});let y=down+33+(n-1)*14;p.small(when2,
c,y+15,{colour:SOFT3,size:9,most:w}),cross(p,W8,down,close);let q=y+28;for(let row2 of rows){let[what2,l,on,does,faces]=row2,step2=faces?besides(l.length):45,wide2=step2-3,high2=faces?
FACE2:23;if(p.small(what2,c,q+6,{colour:SOFT3,size:8.4}),l[0][2]){p.small(l.find(([v])=>v===on)?.[1]||"",c+w-3,q+6,{colour:INK3,size:8.4,align:"right"}),l.forEach(([v,word3,picture4],k)=>{
let f=c-1+(faces?k:k%ROW2)*step2,g=q+11+(faces?0:Math.floor(k/ROW2)*28),is=v===on;soft(x,DARK,f,g,wide2,high2+2,1),p.lies.push({picture:picture4,x:f+1,y:g+1,w:wide2-2,h:high2}),is&&
[GOLD[2],GOLD[1],DARK].forEach((colour3,n2)=>line(p.top,colour3,f-n2+1,g-n2+1,wide2-2+2*n2,high2+2*n2)),spot2(p,does(v),f,g,wide2,high2+2,word3,{on:is,lit:[1,1,1,1]})}),q+=tall(row2);
continue}oneOf(p,l,on,does,c,q+11,w),q+=tall(row2)}buttons(p,keys,c,q+6,w);let r=q+46;if(says&&says.forEach((l,i)=>p.small(l,c,r+i*12,{colour:SOFT3,size:8.6,most:w})),more){r+=lines2*
12+10;let RED3="#b3483f",wide2=Math.ceil(measure(more[0],9))+32;soft(x,RED3,c,r-14,wide2,21,3),soft(x,"#fff6ee",c+1,r-13,wide2-2,19,2),dots2(x,["...kkk...","kkkkkkkkk",".........",
".kkkkkkk.",".k.k.k.k.",".k.k.k.k.",".k.k.k.k.",".kkkkkkk."],{k:RED3},c+8,r-8),p.small(more[0],c+22,r,{colour:RED3,size:9}),spot2(p,more[1],c,r-14,wide2,21,more[0],{lit:[1,1,1,1]})}
if(strip2){let top=26+high+6,many=strip2.cuts.length,each=(W8-32)/many,small2=(q2,i)=>{let f2=Math.round(a+i*each),m2=Math.floor(each)-3;box(x,DARK,f2,top,m2,38);let[see,v]=make((m2-
2)*2,72);v.drawImage(strip2.back,Math.round((see.width-strip2.back.width)/2),0),dim(v,q2,see.width,72),q2&&v.drawImage(q2,Math.round(see.width/2-132),strip2.down),p.lies.push({picture:see,
x:f2+1,y:top+1,w:m2-2,h:36})};strip2.cuts.forEach(small2),small2(strip2.now,strip2.at);let f=Math.round(a+strip2.at*each),m=Math.floor(each)-3;for(let i=1;i<4;i++)line(p.top,i===3?
DARK:GOLD[i===1?2:1],f-i,top-i,m+2*i,38+2*i);line(p.top,DARK,f,top,m,38),p.strip={x:a,y:top-3,w:W8-32,h:44,many},p.small(strip2.words[0],a,top+52,{colour:SOFT3,size:8.4}),p.small(strip2.
words[1],W8/2,top+52,{colour:SOFT3,size:8.4,align:"center"}),p.small(strip2.words[2],W8-19,top+52,{colour:SOFT3,size:8.4,align:"right"})}return p}function asks({laid,cut:cut2,word:word3,
keys}){let{w:cw,h:ch}=laid.print,W8=Math.max(176,cw+24),H8=ch+66,p=new Print(W8,H8),{x}=p,a=Math.round((W8-cw)/2);layers(p),soft(x,DARK,0,0,W8,H8,3),soft(x,PAPER2,1,1,W8-2,H8-2,2),
box(x,SHADE,3,H8-3,W8-6,1),p.title(word3,W8/2,20,{colour:INK3,align:"center",most:W8-16,lines:1}),under3(x,a+1,28,cw-2,ch-1),p.lies.push({laid,cut:cut2,x:a,y:27});let room3=Math.min(
W8-16,184)-8,k=Math.round((W8-room3-8)/2);for(let[text4,does,size2,main]of keys){let m=Math.round(room3*size2),y=H8-31;soft(x,DARK,k,y,m,23,3),soft(x,main?"#d99a2b":SHADE,k+1,y+1,m-
2,21,2),soft(x,main?"#f3c74b":"#fffdf7",k+1,y+1,m-2,18,2),p.small(text4,k+m/2,y+14,{colour:INK3,align:"center",size:9.6,most:m-6}),spot2(p,does,k,y,m,23,text4,{lit:[1,1,1,2]}),k+=m+
4}return p}var SLIP={w:76,h:52};function slip(picture4,name){let{w,h}=SLIP,p=new Print(w+12,h+24),{x}=p;return layers(p),soft(x,DARK,0,0,p.w,p.h),box(x,"#fffdf7",1,1,p.w-2,p.h-2),box(
x,"#e9e3d6",1,p.h-2,p.w-2,1),box(x,"#c9c2b4",5,5,w+1,h+1),p.lies.push({picture:picture4,x:6,y:6,w,h}),p.small(name,p.w/2,h+17,{align:"center",colour:"#3b3448",size:8.4,most:p.w-8}),
p}function*printBook(p,k){let[c,x]=make(p.w*k,p.h*k);x.drawImage(p.c,0,0,p.w*k,p.h*k),yield;for(let{laid,cut:cut2,picture:picture4,x:a,y:b,w,h}of p.lies)x.imageSmoothingEnabled=!!picture4&&
k%2>0,picture4?x.drawImage(picture4,a*k,b*k,w*k,h*k):x.drawImage(show2(laid,cut2,k)[0],a*k,b*k),yield;x.imageSmoothingEnabled=!1,x.drawImage(p.over,0,0,p.w*k,p.h*k),yield;for(let l of[
p.words,p.high||[]])write(x,k,l);return c}var write=(x,k,words2)=>words2?.length&&letter(x,words2,k);var picture2=name=>()=>{let{w,h,px,low:low2}=treasure_art_exports[name](),[c,x]=make(w,h);return px.forEach((k,i)=>k&&box(x,k,i%w,Math.floor(i/w))),[c,w/2,h-low2]},thawed=picture2(
"thawed"),coffin=picture2("coffin"),clam=picture2("clam"),aloft=picture2("aloft");var INK4="#4b2f22",L=INK4,noise2=seed2=>{let v=(x,y)=>{let n=Math.imul(x*374761393+y*668265263+seed2*69069,1274126177);return n^=n>>>13,n=Math.imul(n,1103515245),((n^n>>>16)>>>0)/4294967296},
s=t=>t*t*(3-2*t);return(x,y)=>{let X=Math.floor(x),Y=Math.floor(y),a=s(x-X),b=s(y-Y);return(v(X,Y)*(1-a)+v(X+1,Y)*a)*(1-b)+(v(X,Y+1)*(1-a)+v(X+1,Y+1)*a)*b}},steps4=(list5,v,x,y)=>{
let t=Math.max(0,Math.min(.9999,v))*(list5.length-1),i=Math.floor(t);return list5[t-i>grain(x,y)?i+1:i]},S=(x,rows,ink2,a,b)=>dots2(x,rows,{k:L,...ink2},Math.round(a-rows[0].length/
2),Math.round(b-rows.length));function shadow(x,a,b,rx,ry,c="#3b2a1c40"){for(let j=Math.ceil(-ry);j<=ry;j++){let w=Math.round(rx*Math.sqrt(Math.max(0,1-(j/ry)**2)));w&&box(x,c,Math.
round(a-w),Math.round(b+j),w*2,1)}}var TUFT=["g..g",".gg."],GRASS=["#8aa552","#6f9145"],PEBBLE=[".ll.","lsss"];function footing(x,a,b,w,bulge,seed2,{grass=GRASS,stone=["#f2e2b8","#\
a98a5c"],n=w/5}={}){let r=dice(seed2);for(let i=0;i<n;i++){let u=r()*2-1,y=b+bulge*(1-u*u)+r()*3;r()<.6&&grass?dots2(x,TUFT,{g:grass[i%grass.length]},Math.round(a+u*w),Math.round(y-
1)):dots2(x,PEBBLE,{l:stone[0],s:stone[1]},Math.round(a+u*w),Math.round(y-1))}}function drift(x,a,b,w,c,{tall=4,seed:seed2=a,low:low2=3}={}){let n=noise2(seed2);for(let i=-w-2;i<=w+
2;i++){let u=Math.min(1,Math.abs(i)/(w+2)),t=Math.round(tall*(.25+.75*n(i/4,3))*(1-u**6)),X=Math.round(a+i);for(let j=-t;j<=low2;j++)(j<=0||(1-j/(low2+1))*(1-u**4)>grain(X,b+j))&&box(
x,j===-t?c[0]:c[1],X,b+j)}}var zig=(t,n)=>Math.abs((t/n%1+1)%1*4-2)-1;function mount(x,a,b,h,snow=1,c=["#e9cf9c","#c39a63","#8f6844"],ground2={}){let r=dice(a*7+b),n=noise2(a*3+b),
bulge=Math.max(2,Math.round(h*.17)),turn2=r()*9,wide2=j=>[j*.92+.6+n(j/4,1)*2.4-1,j*1.02+.6+n(j/4,9)*2.4-1],[wl,wr]=wide2(h);shadow(x,a+h*.34,b+1,wr+h*.22,bulge+1,ground2.shade);for(let j=0;j<
h+bulge;j++){let[l,q]=wide2(Math.min(j,h)).map(Math.round),ridge=Math.round(j*.1+zig(j+turn2,11)*Math.min(2.6,j*.3));for(let i=-l;i<=q;i++){let u=i<0?i/wl:i/wr,end=h+bulge*(1-u*u)-
1-j;if(end<0||end<3&&(end+1)/4<grain(a+i,b+j))continue;let lit=i<ridge,rib=((j-Math.abs(i-ridge)*.62+turn2)%9+9)%9,cap=snow&&j<h*.4+zig(i+turn2,6)*h*.09,col=(i===-l||i===q||!j)&&end>
3?ground2.ink||L:cap?lit?"#fffdf6":rib<3?"#a9bccd":"#c9d8e4":lit?i===1-l||rib>7?mix2(c[0],"#fff6d8",.55):rib<1.6?c[1]:c[0]:rib<2.4?c[1]:c[2];box(x,col,a+i,b-h+j)}}footing(x,a,b-1,(wl+
wr)/2,bulge,a+b,ground2)}function volcano(x,a,b,h=34){let n=noise2(5),wide2=j=>7+j*.5+j*j/88,W8=wide2(h),STONE4=["#a897a6","#8a7889","#6b5a72","#51425f","#3d3050"];shadow(x,a+14,b+
3,W8+12,10);for(let j=-4;j<16;j++)for(let i=-W8-12;i<=W8+12;i++){let d=Math.hypot(i/(W8+11),(j-1)/14);d<1&&(1-d)*1.5>grain(Math.round(a+i),b+j)&&box(x,"#8d7a68",Math.round(a+i),b+j)}
for(let[i,j,R]of[[31,-27,5],[25,-26,6],[17,-23,7],[9,-18,7],[3,-12,6],[0,-6,4]])for(let q=-R-1;q<=R+1;q++)for(let k=-R-1;k<=R+1;k++){let d=Math.hypot(q,k);d<=R+.4&&box(x,d>R-.6?"#7\
d6c70":q+k*1.4<-R*.55?"#fdf6ec":q+k*1.4<R*.55?"#dccfc8":"#b5a5a4",a+i+q,b-h+j+k)}for(let j=0;j<h+7;j++){let w=Math.round(wide2(Math.min(j,h))+n(j/3,2)*1.6);for(let i=-w;i<=w;i++){let u=i/
w,end=h+7*(1-u*u)-1-j;if(end<0||end<3&&(end+1)/4<grain(a+i,b+j))continue;let gully=Math.sin(u*13+n(j/9,u*4)*3),v=1.9+u*2+(gully>.55?.9:gully<-.6?-.9:0)+(n((a+i)/5,j/7)-.5)*.8;box(x,
(Math.abs(i)===w||!j)&&end>3?L:STONE4[Math.max(0,Math.min(4,Math.round(v)))],a+i,b-h+j)}}for(let j=-3;j<=3;j++)for(let i=-8;i<=8;i++){let d=Math.hypot(i/8.3,j/3.2);d<=1&&box(x,d>.8?
j<0?"#3d3050":"#a897a6":j<-1?"#c8402c":j<1?"#ff9a3c":"#ffd76a",a+i,b-h+j)}for(let[u,len,fat]of[[-.2,30,3],[.12,h+5,4],[.42,20,2]])for(let j=2;j<len;j++){let X=Math.round(a+u*wide2(
j)+1.6*Math.sin(j/4+u*9)),k=j/len,w=Math.max(1,Math.round(fat*(k>.86&&fat>3?1.9:1-k*.35)));box(x,"#7a2a30",X-1,b-h+j,w+2,1),box(x,k>.88?"#d9452f":"#ff7a35",X,b-h+j,w,1),k<.8&&w>1&&
box(x,k<.35?"#ffe28a":"#ffb347",X+(j%7<4?0:1),b-h+j)}footing(x,a,b,W8,7,3,{grass:null,stone:["#a897a6","#4a3d55"],n:14})}function tree(x,a,b,k=0,s=(a*7+b*3)%3){if(k===1){let h=15+s*
2;shadow(x,a+4,b,6+s,2),box(x,L,a-1,b-4,3,4),box(x,"#8a5a36",a,b-4,1,4);for(let j=0;j<h;j++){let t=j/h,step2=t<.36?t*9:t<.68?(t-.2)*11:(t-.38)*11,w=Math.round(step2+s*t*.6);for(let i=-w;i<=
w;i++)(j<h-1||(i+9)%3)&&box(x,Math.abs(i)===w||j===h-1?"#1f3a2c":i<-w*.35?"#7fb56e":i<w*.3?"#4f8f58":"#34694a",a+i,b-h-2+j)}dots2(x,TUFT,{g:"#5c8440"},a-5,b-1);return}let R=6+s*.7,
y=b-9-s;shadow(x,a+4,b,7+s,2.4),box(x,L,a-1,b-5,3,5),box(x,"#9a6a42",a,b-5,1,5),box(x,L,a-2,b-1,5,1);for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){let q=Math.atan2(j,i),d=Math.hypot(
i,j*1.1)+.7*Math.cos(q*5+s),v=i+j*1.3+2.2*Math.sin(i*1.1+s)*Math.cos(j*.9);d<R&&box(x,d>R-1.1?"#2c4a2f":v<-4?"#c3dc84":v<1?"#8fbd62":v<5?"#649a4c":"#467a40",a+i,y+j)}dots2(x,TUFT,{
g:"#6f9145"},a+3,b-1)}function hill2(x,a,b,w,c=["#d9dc96","#b9c878","#8fa858"],edge="#6d7d42"){let h=Math.round(w*.5);for(let j=0;j<h+3;j++)for(let i=-w;i<=w;i++){let u=i/w,top=h*(1-
u*u)**.8,y=j-(h-top),end=h+3*(1-u*u)-1-j;if(y<0||end<0||end<3&&(end+1)/4<grain(a+i,b+j))continue;let v=u*1.2+y/h*.5;box(x,y<1?edge:v<-.35+grain(a+i,b+j)*.3?c[0]:v<.45+grain(a+i,b+j)*
.3?c[1]:c[2],a+i,b-h+j)}}function built(x,rows,ink2,a,b,w=rows[0].length/2,{shade:shade2,grass=GRASS}={}){shadow(x,a+w*.7,b-.5,w+1,3,shade2),S(x,rows,ink2,a,b),grass&&(dots2(x,TUFT,
{g:grass[1]},Math.round(a-w-1),b-1),dots2(x,TUFT,{g:grass[0]},Math.round(a+w*.4),b))}function afloat(x,a,b,w,{foam="#ffffff",deep:deep3="#3f7f94"}={}){for(let j=0;j<5;j++)for(let i=-w;i<=
w;i++){let u=Math.abs(i)/w,end=5*(1-u*u);j<end&&(1-j/5)*.75>grain(Math.round(a+i),b+j)&&box(x,deep3,Math.round(a+i),b+j)}for(let i=-w-3;i<=w+3;i++)(i+40)%7<5&&box(x,foam,Math.round(
a+i),b+(Math.abs(i)>w?1:(i+40)%14<7?0:-1));for(let i=-w+4;i<=w-6;i++)(i+40)%9<4&&box(x,foam+"99",Math.round(a+i),b+3)}var PALM=["...kkk..kkk....","..kggGkkGggk...",".kgGkkgGkkGgk..",
"kgGkkgGgGk.kGk.","kGk.kGkkGgk.kk.",".k.kGk.kkGGk...","....k..kwk.k...","......kwWk.....","......kwk......",".....kwWk......",".....kwk.......",".....kwWk......","....kkwwkk....."],
PALMI={g:"#9ccc62",G:"#5b9348",w:"#c99a5e",W:"#94673c"},LIGHT=[".....k.....","....krk....","...krrrk...","..kkkkkkk..","..kYyyyok..","..kYyyyok..",".kkkkkkkkk.","...kwwsk...","...k\
wwsk...","...krrRk...","..kRrrrRk..","..kwwwwsk..","..kwwwwsk..","..krrrrRk..","..krrrrRk..",".kwwwwwssk.",".kwwwwwssk.",".krrrrrRRk.",".krrrkkRRk.","kwwwkddkssk","kwwwkddkssk","kk\
kkkkkkkkk"],LIGHTI={r:"#dc5240",R:"#a83a30",w:"#fff6e4",s:"#d5c6b0",y:"#ffd95e",Y:"#fff3ae",o:"#f0a63a",d:"#7a4a2c"},HUT=["......kkkkk..k..","....kkrrrrrkkmk.","..kkrrrrrrrrkmk.","\
.krrrrRrrrRrrrk.","krrRrrrrRrrrrrRk","kkkkkkkkkkkkkkkk",".kwwwwwwwwwwssk.",".kwkkkwwkkkwssk.",".kwkbkwwkdkwssk.",".kwkkkwwkdkwssk.",".kwwwwwwkdkwssk.",".kkkkkkkkkkkkkk."],HUTI={r:"\
#cf6146",R:"#a5452f",w:"#f6e3bd",s:"#d2b98c",b:"#8fd0e0",d:"#8a5530",m:"#b0a79c"},SHIP=["............k..............","...........krrk............","............krrrk..........",".\
...........k.kk...........","......kkkkkkkkkkkkkk.......",".....kwwwwwwwwwwwwsk.......",".....kwwwwwkkwwwwssk..k....","......kwwwkwwkwwwsk..kwk...","......kwwwkkkkwwwsk..kwwk..",".\
....kwwwwkwwkwwwssk.kwwsk.",".....kwwwwwwwwwwwssk.kwwwsk",".....kkkkkkkkkkkkkkkkkkkkkk","............kk........k....","kkk.........kk.......kk....","kbbkkkkkkkkkkkkkkkkkkkbkkkk","k\
bbbbbbbbbbbbbbbbbbbbbbbbk.",".kByBByBByBByBByBByBBbbbk..",".kBBBBBBBBBBBBBBBBBBBBbk...","..kDDDDDDDDDDDDDDDDDDDk....","...kkkkkkkkkkkkkkkkkkk....."],SHIPI={r:"#dc5240",w:"#fff3da",
s:"#d8c199",b:"#c98a52",B:"#a4683a",D:"#7a4a2c",y:"#ffd95e"},SNAKE=["....kkkkk.............................","..kkgggggk............................",".kggwkgggGk........kkkkk.....\
.........","kgggkkgggGk......kkgggggkk......kkkk..","kgggggggGGk.....kggGGGGGggk....kggGGk.",".kkkkkgggGk....kggGkkkkkGggk..kgGkkgk.",".....kgggGk....kgGk.....kgGk..kgGk.kk.","....\
.kgggGk...kggGk.....kggGkkggGk....",".....kgggGk...kggGk.....kggGGggGk....."],SNAKEI={g:"#7fc08a",G:"#4b8d6c",w:"#ffffff"},CROSS=[".kkkk......kkkk.","kRrrrk....krrrRk","krrrrrk..kr\
rrrrk",".krrrrrkkrrrrrk.","..krrrrrrrrrrk..","...krrrrrrrrk...","....krrrrrrk....","...krrrrrrrrk...","..krrrrkkrrrrk..",".krrrrk..krrrrk.","krrrrk....krrrrk","krrRk......kRrrk",".\
kkk........kkk."];function pond(x,a,b,w=26,h=11,hot){for(let j=-h-1;j<=h+1;j++)for(let i=-w-1;i<=w+1;i++){let q=Math.atan2(j*w/h,i),R=1+.08*Math.sin(q*3+1)+.05*Math.sin(q*7),d=Math.
hypot(i/w,j/h)/R;d<1&&box(x,d>.9?j<0?L:"#6e5236":d>.78&&j<0?hot?"#5a98a4":"#4f88b0":(j+40)%5===0&&(i+j*3+90)%13<5?"#e4f8fb":hot?"#8ed2cd":"#79b9dc",a+i,b+j)}if(hot)for(let[i,k]of[[
-10,0],[0,2],[11,1]])for(let j=0;j<14;j++)box(x,j>10?"#fdf4dfaa":"#ffffff",a+i+Math.round(2*Math.sin(j/2.4+k)),b-6-j,2,1);else for(let i of[-w+2,-w+5,w-4])box(x,"#4f7a3c",a+i,b-10,
1,9),box(x,"#8a5530",a+i-0,b-12,1,4),box(x,"#4f7a3c",a+i+2,b-6,1,6)}function compass(x,a,b,R=25,north=L){for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){let d=Math.hypot(i,j);d<R-5.5&&
d>R-7?box(x,L,a+i,b+j):d<=R-7&&box(x,d>R-10?"#f7e8c0":"#ecd3a0",a+i,b+j)}for(let[n,c,e]of[[R*.62,"#c08c55","#8a5c36"],[R,"#d9563f","#8f2f28"]])for(let k=0;k<4;k++)for(let t=0;t<n;t++){
let w=(n-t)*.24;for(let q=-Math.ceil(w);q<=Math.ceil(w);q++){if(Math.abs(q)>w+.4)continue;let c2=Math.abs(q)>w-.7?L:q<0==k%2>0?c:e,D=n<R?[[1,1],[1,-1],[-1,1],[-1,-1]][k]:[[0,-1],[1,
0],[0,1],[-1,0]][k];n<R?box(x,c2,a+D[0]*(t*.8)+q*.7,b+D[1]*(t*.8)-q*.7*D[0]*D[1],1,1):box(x,c2,a+D[0]*t+(D[0]?0:q),b+D[1]*t+(D[1]?0:q))}}box(x,L,a-2,b-2,5,5),box(x,"#ffd95e",a-1,b-
1,3,3),title(x,"N",a+1,b-R-3,{colour:north,align:"center"})}function stand(x,[w,h],draw2,a,b,ink2=INK4){let[c,y]=make(w+2,h+2);y.translate(1,1),draw2((k,...at3)=>k&&box(y,k,...at3),
y);let{data}=y.getImageData(0,0,w+2,h+2),is=(i,j)=>i>=0&&j>=0&&i<w+2&&j<h+2&&data[(j*(w+2)+i)*4+3]>200,[l,t]=[Math.round(a-w/2)-1,Math.round(b)-h-1];if(ink2)for(let j=0;j<h+2;j++)for(let i=0;i<
w+2;i++)!is(i,j)&&(is(i+1,j)||is(i-1,j)||is(i,j+1)||is(i,j-1))&&box(x,ink2,l+i,t+j);x.drawImage(c,l,t)}var round2=(put2,a,b,rx,ry,fn)=>{for(let j=Math.floor(b-ry);j<=b+ry;j++)for(let i=Math.
floor(a-rx);i<=a+rx;i++){let u=(i-a)/rx,v=(j-b)/ry;u*u+v*v<=1&&put2(typeof fn=="function"?fn(u,v,i,j):fn,i,j)}},PLANK=["#d9a566","#b17c45","#6b452b"],bridge=(x,a,b)=>{shadow(x,a+1,
b+2,11,2,"#2c4a6a66");for(let i=-11;i<=11;i++){let y=b-5-Math.round(3*Math.cos(i/11*1.5));box(x,L,a+i,y-1,1,9),box(x,i%3?PLANK[0]:PLANK[1],a+i,y,1,6),box(x,PLANK[2],a+i,y+6),Math.abs(
i)%5===0&&box(x,L,a+i,y-4,1,4),Math.abs(i)<11&&box(x,PLANK[1],a+i,y-4)}};var W=640,H=344,L2="#1c2b4a",SHADE2="#1c4a5e4c",SILT=["#fff0c4","#dfd3a0"],STONES={grass:null,stone:["#fff0c4","#7f9484"]},branch=(put2,x,y,way,len,thick,c,r)=>{if(len<2)return;let[
a,b]=[x,y];for(let i=0;i<len;i++){a+=Math.sin(way),b-=Math.cos(way);for(let q=0;q<thick;q++)put2(q||thick<2?c[1]:c[0],Math.round(a)+q,Math.round(b))}for(let s of[-1,1])branch(put2,
a,b,way+s*(.35+r()*.35),len*.68,Math.max(1,thick-1),c,r)},coral=(x,a,b,c,h=24,seed2=a)=>{shadow(x,a+7,b,h*.62,2.8,SHADE2),stand(x,[h*2,h+4],put2=>branch(put2,h,h+4,0,h*.36,3,c,dice(
seed2)),a,b-2,L2),stand(x,[15,6],put2=>round2(put2,7,6,7,6,(u,v)=>v>0?null:u<-.2?"#a9b8a4":u<.45?"#7f9484":"#5a7070"),a,b,L2),drift(x,a,b,9,SILT,{tall:2})},PINK=["#ffb3c4","#ec5f86"],
ORANGE=["#ffd08a","#ff8a3c"],VIOLET=["#dcb8ff","#9a62d8"],brain=(x,a,b,w=13,c=["#ffe08a","#e5a63c","#b9742f"])=>{shadow(x,a+6,b,w+3,3,SHADE2),stand(x,[w*2+1,w+1],put2=>round2(put2,
w,w,w,w,(u,v,i,j)=>v>0?null:(i+Math.round(2*Math.sin(j/1.5)))%4===0?c[2]:u<-.1?c[0]:c[1]),a,b,L2),drift(x,a,b,w,SILT,{tall:3})},kelp=(x,a,b,h,k=0)=>{shadow(x,a+6,b,8,2,SHADE2),stand(
x,[13,h],put2=>{for(let j=0;j<h;j++){let i=6+Math.round(2.2*Math.sin(j/5+k));put2("#3f8a52",i,j,2),j%6===0&&put2("#7cc46a",i+2,j,3,2),j%6===3&&put2("#5cab5a",i-3,j,3,2)}},a,b,L2),drift(
x,a,b,6,SILT,{tall:3})},chimney=(x,a,b,h)=>{for(let n2=15;n2>=0;n2--){let y=b-h-2-n2*2.2,R=2+n2*.32;round2((k,i,j)=>box(x,k,i,j),a+3*Math.sin(n2/2.6),y,R,R,(u,v)=>u*u+v*v>.78?"#434\
d74":u+v<-.3?"#8f9ab5":"#626d95")}let n=noise2(a),bulge=5,W8=3+h*.42;shadow(x,a+7,b+2,W8+9,bulge+2,SHADE2);for(let j=0;j<h+bulge;j++){let w=Math.round(3+Math.min(j,h)*.3+(j/h)**3*h*
.12+n(j/2.5,1)*2.4-1);for(let i=-w;i<=w;i++){let u=i/W8,end=h+bulge*(1-u*u)-1-j;if(end<0||end<3&&(end+1)/4<grain(a+i,b+j))continue;let v=u*1.4+.5*Math.sin(i*1.5+n(j/8,3)*5),hot=n(i/
1.6,j/5)>.83&&end>4;box(x,Math.abs(i)===w&&end>3?L2:j<2?"#ffb84a":hot?"#ff7a35":v<-.5?"#a08fa8":v<.25?"#75658a":v<.8?"#574a70":"#3f3556",a+i,b-h+j)}}footing(x,a,b,W8,bulge,a,{grass:null,
stone:["#a08fa8","#3f3556"],n:7})},MARBLE=["#f4f6ea","#cfdcd8","#8fb0b8"],column=(put2,i,top,low2)=>{put2(MARBLE[1],i-1,top,7,2);for(let j=top+2;j<low2-2;j++)for(let q=0;q<5;q++)put2(
MARBLE[q===1?0:q===4||q===2?2:1],i+q,j);put2(MARBLE[1],i-1,low2-2,7,2)},temple=(x,a,b)=>{shadow(x,a+16,b,38,5,SHADE2),stand(x,[58,40],put2=>{put2("#24436a",6,16,45,20);for(let n=0;n<
5;n++)column(put2,5+n*10,n===4?24:15,36);put2(MARBLE[1],1,11,41,4),put2(MARBLE[2],1,14,41);for(let j=0;j<11;j++)for(let i=21-j*2;i<=21+j*2;i++)(i<35||j>7)&&put2(j>3&&Math.hypot(i-21,
j-7)<2.6?"#3b8fb0":i<21?MARBLE[0]:MARBLE[1],i,j);put2(MARBLE[0],0,36,58,2),put2(MARBLE[2],0,38,58,2);for(let[i,j]of[[12,11],[13,12],[13,13],[30,36],[31,37]])put2("#5cab5a",i,j,1,3)},
a,b,L2),stand(x,[22,6],put2=>{for(let i=0;i<22;i++)if(i%8!==7)for(let j=0;j<5;j++)put2(MARBLE[j<1?0:j<3?1:2],i,j+(i>15?1:0))},a+30,b+7,L2),drift(x,a+30,b+7,12,SILT,{tall:3}),drift(
x,a-2,b,30,SILT,{tall:7,low:4}),footing(x,a,b+1,30,3,8,STONES)},statue=(x,a,b)=>{shadow(x,a+9,b,13,3,SHADE2),stand(x,[16,26],put2=>{round2(put2,7,5,4.4,5,u=>u<0?MARBLE[0]:MARBLE[1]),
put2(MARBLE[2],5,5),put2(MARBLE[2],8,5),put2(MARBLE[1],5,10,5,2);for(let j=12;j<20;j++)put2(MARBLE[j%3?0:1],2,j,11);put2(MARBLE[2],11,12,2,8),put2(MARBLE[1],0,20,16,6),put2(MARBLE[2],
0,24,16,2),put2("#5cab5a",3,0,5,2)},a,b,L2),drift(x,a,b,10,SILT,{tall:6})},WRECK=["......................kk........",".........k............kwk.......","........kwk..........kwk...\
.....","........kwk.k........kwk....kk..","......kkkwkkwk......kwk....kbbk.",".....kssskwkk.......kwk...kbbbk.","......ksk.kwk......kwk...kbbbk..",".......k...kwk....kkwkkkkbbbBk..",
"kkkk.......kwkkkkkbbbbbbbbbBBk..","kbbbkkkkkkkkbbbbbbbbbbbkkbbBk...","kbbbbbbbbbkkbbbkkbbbbbkddkBBk...",".kbbkkbbbkddkbkddkbbbbbkkBBk....",".kBBBBBBBkddkBBkkBBBBBBBBBBk....","..kB\
kddkBBkkBBBBBBBBkdddkBk.....","..kBBkkBBBBBBBBBBBBkddkBBBk.....","...kkkkkkkkkkkkkkkkkkkkkkk......"],OCTO=["#ff9a7a","#e8604f","#b33f48"],octopus=(x,a,b)=>{shadow(x,a+5,b,25,4,SHADE2),
stand(x,[44,37],put2=>{for(let n=0;n<6;n++){let d=n<3?-1:1,k=n<3?2-n:n-3;for(let t=0;t<1;t+=.03){let i=21+d*(4+k*5*t+3*k*t+4*t),j=18+12*Math.sin(t*2.3)-(t>.75?(t-.75)*18*(k?1:.3):0);
put2(OCTO[t<.25?1:k===1?0:1],i,j,3,3),t>.3&&k!==1&&put2("#ffd2c0",i+1,j+2)}}round2(put2,21,10,11,10.5,(u,v)=>u<-.35&&v<-.2?"#ffc0a6":u<.45?OCTO[0]:OCTO[1]),put2(OCTO[0],13,14,17,5);
for(let i of[15,24])put2("#ffffff",i,11,4,4),put2("#2a1a30",i+1,12,2,3);put2(OCTO[2],20,17,3)},a,b,L2),drift(x,a,b,24,SILT,{tall:4})},JELLY=(x,a,b,c=["#ffe1f4","#f0a6dc","#c06ab8"])=>{
round2((k,i,j)=>k&&box(x,k,i,j),a,b,7,7,(u,v)=>v>.1?null:u*u+v*v>.78?c[0]:u<0?c[1]:c[2]);for(let n=-2;n<3;n++)for(let j=1;j<11-Math.abs(n)*2;j++)box(x,c[n%2?2:1],a+n*2.6+Math.sin(j/
2+n),b+j)},bubbles=(x,a,b,n,seed2)=>{let r=dice(seed2);for(let i=0;i<n;i++){let[q,y,s]=[a+r()*10-5,b-i*7-r()*4,r()>.55?2:1.3];round2((k,i2,j)=>k&&box(x,k,i2,j),q,y,s,s,(u,v)=>u*u+v*
v>.4?"#d6f4fb":null)}},FISH=["..kkk..k",".kaaakkk","kwabaaak",".kaaakkk","..kkk..k"],fish=(x,a,b,c,d,flip)=>S(x,flip?FISH.map(r=>[...r].reverse().join("")):FISH,{k:L2,a:c,b:d,w:"#f\
fffff"},a,b),ANGLER=[".....kkk...........","....k...k..........","...yy....kkkkk.....","..yyyy.kkdddddkk.k.","...yy.kdddddddddkdk",".....kddwwdddddddDk","....kdddwkdddddDDDk","....\
kkwkwkwkddDDkDk","....k.......kDDk.k.","....kwkwkwkwDDk....",".....kkddddDkk.....",".......kkkkk......."],ANCHOR=["....kkk....","...kaaak...","...kakak...",".kkkaakkkk.",".kaaaaaaa\
k.",".kkkkakkkk.","....kak....","k...kak...k","kk..kak..kk","kak.kak.kak","kaakkakkaak",".kaaaaaaak.","..kkaaakk..","....kkk...."],deep2={ink:"#6b5a4a",seeds:[61,24,40],ground:["#f\
3e3b0","#dfd6a6","#b7cba4","#8fbba0"],beach:"#fff3c8",crumbs:[1400,260],cliff:{rock:["#d3c79a","#9aa88e","#66888c","#2b5a78"],tall:8,foam:"#1b4473"},shore:"#3a7f96",sea:["#6cc3cc",
"#3f9ab8","#2c759f","#225a8a","#1b4473"],foam:"#a2e2e0",wave:"#4b9cbc",old:"#8a7a52",north:"#fbeac0",trail:"#d8322f",spots:[[.13,.68],[.29,.27],[.5,.66],[.67,.32],[.82,.68]],seats:[
[208,160],[196,270],[296,178],[566,138],[448,262],[574,262]],treasure:clam,way:[[.17,.72],[.235,.52],[.265,.38],[.33,.35],[.4,.4],2,[.62,.62],3,[.82,.36],4],is(a,b,n){let X=a/W,Y=b/
H,q=(cx,cy,rx,ry)=>1-Math.hypot((X-cx)/rx,(Y-cy)/ry);return Math.max(q(.17,.62,.15,.33),q(.28,.32,.17,.26),q(.48,.62,.17,.27),q(.65,.36,.17,.27),q(.82,.55,.13,.33),q(.4,.45,.1,.16),
q(.74,.5,.1,.18))+(n(a/20,b/20)-.5)*.5+(n(a/7,b/7)-.5)*.16>0},under({x,M:M2}){for(let[a,w]of[[60,26],[190,40],[330,24],[430,46],[560,22]])for(let y=0;y<190;y++)for(let i=0;i<w;i++)
.42-y/460>grain(a+i,y)&&box(x,"rgba(226,255,246,.34)",a+i-Math.round(y*.35),y);let r=dice(5);for(let k=0;k<150;k++){let[a,b]=[Math.floor(8+r()*(W-20)),Math.floor(8+r()*(H-20))];if(!M2[b*
W+a]||!M2[(b+7)*W+a+5]||!M2[(b-6)*W+a-4])continue;let w=r();w<.4?dots2(x,[".ll.","lsss"],{l:"#fff0c4",s:"#8a9a86"},a,b):w<.62?dots2(x,["..o..","ooooo",".ooo.",".o.o."],{o:"#f0825e"},
a,b):w<.8?dots2(x,[".p.p.","ppppp",".ppp."],{p:"#fbe6ee"},a,b):dots2(x,["g..g",".gg."],{g:"#4f9468"},a,b)}for(let k=0;k<90;k++){let[a,b]=[Math.floor(r()*W),Math.floor(r()*H)];for(let i=0;i<
12;i++){let y=b+Math.round(1.4*Math.sin(i/2.4));M2[y*W+a+i]&&M2[(y+6)*W+a+i+6]&&M2[(y-6)*W+a+i-6]&&box(x,i%6<3?"#fff6d2":"#a9a878",a+i,y)}}},lay({x,put:put2,at:at3,q}){let[a0,b0]=at3(
0),[a1,b1]=at3(1),[a2,b2]=at3(2),[a3,b3]=at3(3),[a4,b4]=at3(4);for(let[i,j,h]of[[-30,-6,34],[-10,-14,44],[10,-8,28]])put2(b0+j,()=>chimney(x,a0+i,b0+j,h));put2(b1-4,()=>temple(x,a1-
26,b1+2)),put2(b1+14,()=>statue(x,a1+28,b1+12));for(let[i,j,c,h]of[[-44,4,PINK,26],[-26,16,ORANGE,20],[38,-14,VIOLET,26],[52,6,PINK,22]])put2(b2+j,()=>coral(x,a2+i,b2+j,c,h));put2(
b2-10,()=>brain(x,a2-16,b2-8,11)),put2(b2+22,()=>brain(x,a2+22,b2+24,9,["#c8f0b8","#7cc07a","#4b8d6c"])),put2(b3,()=>{shadow(x,a3+14,b3+1,24,5,SHADE2),S(x,WRECK,{k:L2,b:"#b9804e",B:"\
#7f5234",d:"#22304e",w:"#e0c69a",s:"#fff3da"},a3+4,b3+1),drift(x,a3+2,b3+1,17,SILT,{tall:4,low:4}),footing(x,a3,b3+1,20,3,6,STONES)});for(let[i,j,w]of[[214,176,18],[330,142,20],[452,
170,18],[96,268,16],[540,206,15],[300,262,15]])put2(j,()=>hill2(x,i,j,w,["#fff0c4","#dcd2a2","#a5b692"],"#7f9484"));put2(b4+7,()=>S(x,CROSS,{r:"#e8402f",R:"#ff9d88"},a4,b4+7)),put2(
b3+26,()=>{shadow(x,a3+48,b3+26,9,2.4,SHADE2),S(x,ANCHOR,{k:L2,a:"#9fb2c8"},a3+44,b3+28),drift(x,a3+44,b3+27,9,SILT,{tall:3})});for(let[a,b,h,k]of[[.36,.42,40,1],[.38,.45,32,3],[.345,
.46,28,5],[.79,.44,36,0],[.81,.47,26,2],[.9,.56,38,4],[.92,.6,28,1],[.75,.62,30,3],[.09,.5,30,2],[.24,.72,34,0],[.26,.76,24,4],[.57,.42,28,2]]){let[i,j]=q(a,b);put2(j,()=>kelp(x,i,
j,h,k))}for(let[a,b,c,h]of[[.2,.5,ORANGE,18],[.19,.83,PINK,20],[.74,.48,ORANGE,18],[.43,.42,VIOLET,16]]){let[i,j]=q(a,b);put2(j,()=>coral(x,i,j,c,h))}},loose({x}){octopus(x,398,86),
S(x,ANGLER,{k:"#101b34",d:"#5a5f8c",D:"#3c4270",w:"#f4f6ff",y:"#ffe98a"},238,330),JELLY(x,52,40),JELLY(x,82,62,["#e2f6ff","#9fd4f4","#6a9ad8"]),JELLY(x,540,300);for(let f of[[330,60,
"#ffc93f","#ff8a3c"],[346,68,"#ffc93f","#ff8a3c"],[326,74,"#ffc93f","#ff8a3c"],[500,40,"#7fd0f0","#3f86b5",1],[518,48,"#7fd0f0","#3f86b5",1],[260,268,"#ff9fb4","#e2495b"],[40,300,"\
#ffc93f","#ff8a3c",1],[420,322,"#ff9fb4","#e2495b",1]])fish(x,...f);bubbles(x,212,300,6,3),bubbles(x,452,60,6,9),bubbles(x,26,200,7,4)}};var W2=640,H2=344,L3="#33415e",SNOW=["#ffffff","#e3eef8","#b7cfe4","#8fb0cf"],ROCK=["#c3d7e8","#8fadc9","#6485a8"],SHADE3="#2f558a3c",WHITE=["#ffffff","#f3f8fc"],COLD={ink:L3,shade:SHADE3,
grass:null,stone:["#ffffff","#8fb0cf"]},SEA={foam:"#eaf8fc",deep:"#2a5f90"},inSnow=(x,a,b,w,tall=3)=>drift(x,a,b,w,WHITE,{tall}),fir=(x,a,b)=>{shadow(x,a+5,b,8,2.4,SHADE3);for(let j=0;j<
15;j++){let w=Math.round(j<5?j*.8+.5:j<10?(j-3)*.85:(j-6)*.9);for(let i=-w;i<=w;i++){let cap=(j<4||j>4&&j<7||j>9&&j<12)&&i<w*.6;box(x,Math.abs(i)===w||j===14?L3:cap?SNOW[i>0?1:0]:i<
0?"#5b9a8c":"#3b7474",a+i,b-17+j)}}box(x,L3,a-1,b-2,3,2),inSnow(x,a,b,5,2)},igloo=(x,a,b)=>{shadow(x,a+9,b,22,4,SHADE3),stand(x,[34,17],put2=>{for(let j=0;j<17;j++)for(let i=0;i<26;i++){
let u=(i-12.5)/13,v=(16.5-j)/16.5;if(u*u+v*v>1)continue;let row2=Math.floor((16-j)/4),joint=(16-j)%4===3||(i+row2%2*4)%8===0;put2(joint?SNOW[2]:u<-.3?SNOW[0]:u>.5?"#cbdeee":SNOW[1],
i,j)}for(let j=6;j<17;j++)for(let i=19;i<34;i++){let u=(i-26)/7.5,v=(16.5-j)/10.5,d=u*u+v*v;d<1&&put2(d<.4?"#26324d":(i+j)%5?SNOW[1]:SNOW[2],i,j)}},a,b,L3),drift(x,a-5,b,13,WHITE,{
tall:4}),shadow(x,a+11,b+1,6,2,"#8fb0cf")},PENGUIN=["..kkk..",".kddwk.",".kdkwoo",".kdwwk.","kddwwwk","kddwwwk","kddwwwk",".kdwwk.",".koook."],penguin=(x,a,b,flip)=>{shadow(x,a+6,b,
5,1.6,SHADE3),dots2(x,flip?PENGUIN.map(r=>[...r].reverse().join("")):PENGUIN,{k:L3,d:"#3d4a68",w:"#ffffff",o:"#ffa53c"},a,b-9)},BEAR=["..........................","................\
.kk.kk....","....kkkkkkkkkk..kwwkwwk...","..kkwwwwwwwwwwkkwwwwwwk...",".kwwwwwwwwwwwwwwwwwkwwkkk.","kwwwwwwwwwwwwwwwwwwwwwwwkk","kwwwwwwwwwwwwwwwwwwwwwwsk.","kwwwwwwwwwwwwwwwwwsskk\
kk..","kwwwwwwwwwwwwwwwwsk.......","kwwwwssssssswwwwwsk.......","kwwwskkkkkkkkwwwwk........","kwwsk.......kwwwsk........","kwwwk.......kwwwwk........",".kkk.........kkkk........."],
bear=(x,a,b)=>{shadow(x,a+4,b,14,2.6,SHADE3),S(x,BEAR,{k:L3,w:"#fffdf6",s:"#cddbe8"},a,b);for(let i=0;i<7;i++)dots2(x,["oo"],{o:"#a8c4dc"},a-20-i*6,b-1+i%2*2+Math.round(i*.7))},MAMMOTH=[
"......hhhhh.........","....hhhhhhhhhhh.....","...hhhhhhhhhhhhhh...","..hhhhhhhhhhhhhhhh..","..hhehhhhhhhhhhhhh..","..hhhhhhhhhhhhhhhhh.","..hhhtthhhhhhhhhhh.h","..hh.ttt.hhhhhhhhh\
.h","..hh...tthhhhhhhhh..","..hh..tt.hhhhhhhhh..","..hhh....hhh...hhh..","...hh....hhh...hhh..",".........hhh...hhh.."],frozen=(x,a,b)=>{shadow(x,a+16,b,27,5,SHADE3),stand(x,[34,29],
put2=>{for(let j=0;j<29;j++)for(let i=0;i<34;i++){let top=j<5-(i%11===3?1:0),side=i>28-(j<5?j-5:0);top&&i+j<5||top&&i<0||side&&i>33-(j<3?3-j:0)||put2(top?"#f2fbff":side?"#7fb4d8":(i*
2+j)%17<2?"#d9f1fb":"#a9d6ec",i,j)}MAMMOTH.forEach((r,j)=>[...r].forEach((k,i)=>k!=="."&&put2({h:(i+j)%4?"#8a6a72":"#775863",t:"#fff4dc",e:"#33263a"}[k],5+i,11+j)));for(let[i,j,n]of[
[3,8,6],[24,14,8]])for(let q=0;q<n;q++)put2("#f2fbff",i+(n-q)/2,j+q)},a,b,L3),drift(x,a,b,22,WHITE,{tall:7,low:4});for(let[i,j,p]of[[-24,2,-1],[22,4,1],[-6,6,-1]])for(let n=0;n<11;n++)
box(x,n%4===3?"#a4d4ea":"#6f9cc4",a+i+p*n,b+j+(n*3%5>>1)+(n>>2))};function lake(x,a,b,w=40,h=14){for(let j=-h;j<=h;j++)for(let i=-w;i<=w;i++){let q=Math.atan2(j*w/h,i),d=Math.hypot(
i/w,j/h)/(1+.08*Math.sin(q*3+1)+.05*Math.sin(q*7));d<1&&box(x,d>.93?"#5d86ac":d>.8&&j<0?"#7cb0d4":(i*2+j*3+300)%41<4?"#f2fbff":"#a4d4ea",a+i,b+j)}round2((k,i,j)=>box(x,k,i,j),a-14,
b+4,7,3,(u,v)=>u*u+v*v>.6?"#f2fbff":"#28486e");for(let i=0;i<13;i++)box(x,L3,a-14+i,b-6-Math.round(i*.35));box(x,"#e8f6ff",a-14,b-5,1,8);for(let[i,j,p,q]of[[12,-4,2,1],[18,2,-2,1]])
for(let n=0;n<7;n++)box(x,"#5d86ac",a+i+p*n/1.6,b+j+q*(n>>1))}var floe=(x,a,b,w,h=5)=>{for(let j=0;j<h+3;j++)for(let i=-w;i<=w;i++){let e=w-Math.abs(i)-(j<2?(2-j)*3:0)-(j>h?2:0)+((i*
7+90)%5===0?1:0);e>=0&&box(x,j>=h?"#6fa6cc":e<1?"#c5dff0":(i+j*3+90)%19<3?"#dcecf7":"#ffffff",a+i,b+j)}},berg=(x,a,b,h)=>{stand(x,[h*2,h],put2=>{for(let j=0;j<h;j++){let l=h-j*.8-(j%
5<2?1:0),r=h+j*.62+(j%7<3?2:0);for(let i=Math.round(l);i<=r;i++)put2(i<h+(j%6<3?1:-2)?i<l+3?"#ffffff":"#e6f4fc":"#9ccbe6",i,j)}},a,b,"#4d7ba3"),afloat(x,a,b-1,h-2,SEA)},NARWHAL=["k\
.........................","kwk.......................",".kwk......................","..kwk...kkkkkkk...........","...kwkkkggggggGkk....kk.kk","....kkgggggggggGGkk.kGkkGk","...kggk\
ggggggggggGGkkGGGk.","...kggggggggggggggGGGGkk..","....kwwwwggggggggGGGkk...."],SLEDGE=["...........kk.......",".kkkkkkkk.kddk......",".krrRkyyk.kddk......",".krrRkyykkkkkkk.....",
".kkkkkkkkkkkkkkkk.k.","..k...k...k...k..kk.","kkkkkkkkkkkkkkkkkk.."],ice={ink:L3,seeds:[14,31,8],ground:["#ffffff","#eef5fb","#d9e7f3","#bdd3e6"],beach:"#ffffff",crumbs:[900,160],
cliff:{rock:["#eef8fe","#b9dcef","#84b6d9","#3f6f98"],tall:7},shore:"#3f6f98",sea:["#b9e2ee","#7fbfd8","#559dc4","#3f80ad","#356c99"],foam:"#eaf8fc",wave:"#8cc6de",old:"#c2a57a",trail:"\
#d8432f",spots:[[.14,.4],[.27,.71],[.46,.33],[.68,.6],[.79,.66]],seats:[[208,112],[100,262],[300,186],[560,130],[446,282],[552,240]],treasure:thawed,way:[[.16,.45],[.16,.6],[.24,.72],
[.33,.74],[.41,.58],[.43,.5],[.53,.5],[.57,.62],[.65,.66],[.72,.5],4],is(a,b,n){let X=a/W2,Y=b/H2,q=(cx,cy,rx,ry)=>1-Math.hypot((X-cx)/rx,(Y-cy)/ry);return Math.max(q(.24,.52,.2,.4),
q(.47,.42,.24,.27),q(.7,.55,.19,.36),q(.84,.42,.1,.24),q(.44,.72,.12,.1))+(n(a/24,b/24)-.5)*.5+(n(a/8,b/8)-.5)*.16-Math.max(0,q(.545,.86,.08,.2))*1.4-Math.max(0,q(.925,.19,.085,.2))*
2>0},under({x}){for(let[a,b,n,d]of[[432,226,24,1],[404,118,26,-1]])for(let i=0;i<n;i++){let y=b+d*Math.round(i*.35+2*Math.abs(i/7%2-1)),h=1+Math.round(3*Math.sin(i/n*Math.PI));box(
x,"#ffffff",a+i,y-1);for(let j=0;j<h;j++)box(x,j<1?"#33638f":j<3?"#4f8dbd":"#8fc3e2",a+i,y+j)}for(let[a,b,w]of[[150,120,20],[130,205,16],[260,185,24],[330,175,18],[420,140,20],[470,
250,18],[180,262,18],[540,190,12]])for(let i=0;i<w;i++)box(x,i%7<5?"#a8c4dc":"#ffffff",a+i,b+Math.round(2*Math.sin(i/5)))},lay({x,put:put2,at:at3,q}){let[a0,b0]=at3(0),[a1,b1]=at3(
1),[a2,b2]=at3(2),[a3,b3]=at3(3),[a4,b4]=at3(4);for(let[i,j,h]of[[2,-14,44],[30,-8,34],[-22,-4,26],[52,-2,22]])put2(b0+j,()=>mount(x,a0+i+14,b0+j,h,1,ROCK,COLD));put2(b1,()=>igloo(
x,a1-34,b1-12)),put2(b1+14,()=>igloo(x,a1+38,b1+16)),put2(b1+22,()=>S(x,SLEDGE,{k:L3,r:"#dc5240",R:"#a83a30",y:"#ffd95e",d:"#a8653a"},a1-24,b1+24));for(let[a,b,w]of[[236,158,20],[262,
164,14],[402,196,18],[540,130,18],[128,190,15],[470,300,20]])put2(b,()=>hill2(x,a,b,w,["#ffffff","#e6f0f8","#b9d0e5"],"#9dbbd6"));put2(b2,()=>lake(x,a2,b2-6)),put2(b2+4,()=>penguin(
x,a2+24,b2+4,1)),put2(b2+14,()=>(penguin(x,a2+44,b2+16),penguin(x,a2+54,b2+13),penguin(x,a2+63,b2+18,1))),put2(b2+34,()=>bear(x,a2+28,b2+40)),put2(b3-6,()=>frozen(x,a3-34,b3+2)),put2(
b4+7,()=>S(x,CROSS,{r:"#e04a3a",R:"#ff8d78"},a4,b4+7));for(let[a,b,h]of[[.655,.32,24],[.7,.34,32],[.745,.32,20]]){let[i,j]=q(a,b);put2(j,()=>mount(x,i,j,h,1,ROCK,COLD))}for(let[a,b]of[
[.33,.4],[.31,.45],[.345,.47],[.35,.27],[.38,.245],[.12,.62],[.14,.67],[.2,.84],[.42,.74],[.45,.72],[.59,.72],[.61,.77],[.88,.5],[.9,.44],[.79,.33],[.54,.24]]){let[i,j]=q(a,b);put2(
j,()=>fir(x,i,j))}},loose({x}){for(let f of[[38,120,15],[70,70,10,4],[44,290,14],[330,312,13],[366,322,9,3],[400,40,12],[470,48,8,3],[596,250,14],[340,30,9,3],[560,300,16]])floe(x,
...f);penguin(x,34,121),penguin(x,555,301,1),berg(x,40,72,26),berg(x,596,214,24),floe(x,352,268,32,6),S(x,SHIP,SHIPI,352,272),drift(x,352,271,18,WHITE,{tall:6}),S(x,NARWHAL,{g:"#8f\
a9c9",G:"#637fa6",w:"#f4f1e2"},46,332),afloat(x,48,330,11,SEA)}};var W3=640,H3=344,L4="#5a2f22",STONE2=["#ffe6a6","#eec06a","#c98a45","#a86a35"],SHADE4="#7a3a1c48",DUST=["#ffeab4","#f6cc80"],SAND={grass:null,stone:["#ffeab4","#a8653a"]},SEA2={foam:"\
#f6fbe8",deep:"#2f7f92"},pyramid=(x,a,b,h)=>{for(let j=0;j<h*.42;j++)box(x,SHADE4,a+4+j,b+2-j,h*1.55-j*1.9,1);stand(x,[h*2,h],put2=>{for(let j=0;j<h;j++){let row2=j>>2,w=row2*4+2;for(let i=-w;i<=
w;i++){if(Math.abs(i)>=h)continue;let lit=i<w*.25,joint=j%4===3||(i+row2%2*4+400)%9===0;put2(j<5?lit?"#fff3b0":"#ffc93f":lit?joint?STONE2[1]:STONE2[0]:joint?STONE2[3]:STONE2[2],h+i,
j)}}},a,b,L4),drift(x,a,b,h-1,DUST,{tall:6,low:4}),footing(x,a,b,h,2,a,SAND)},CAT=["..k..k..................",".kwkkwk.................",".kbwbwbk................","kbkwwkwbk......\
.........","kbwwwwwbk...............","kbwkkwwbk....kkkkkkkk...","kbbwwwbbkkkkkwwwwwwwwkk.",".kbwwwbwwwwwwwwwwwwwwwsk",".kwwwwwwwwwwwwwwwwwwwssk",".kwwwwwwwwwwwwwwwwwwsssk","kwwwww\
wkkkkkwwwwwwwwsssk","kwwwwwwwwwwwkwwwwwwssssk","kkkkkkkkkkkkkkkkkkkkkkkk"],CAMEL=["................kkk..","....kk...kk....kcckk.","...kcck.kcck...kckcck","..kcccckcccck..kccckk",".\
kcccccccccccckkcck..","kcccccrrrrccccccck...","kkccccryyrccccccck...","k.kcccrrrrcccckkk....","..kccccccccccck......","..kckckkkkkckck......","..kckck...kckck......","..kckck...kck\
ck......","..kckck...kckck......","..kkkkk...kkkkk......"],CAMELI={k:L4,c:"#b8743a",r:"#d8432f",y:"#ffd95e"},TENT=["........k........",".......kwk.......","......kwrwk......","....\
.kwwrrwk.....","....kwwrrrrwk....","...kwwwrrwwrwk...","..kwwwrrkkwwrwk..",".kwwwrrkddkwwrwk.","kwwwwrrkddkwwrrwk","kwwwrrkddddkwwrwk","kkkkkkkkkkkkkkkkk"],CROC=[".....kk..........\
..........","..kkkgGkkkkkkkkkkkk........","kkggggggGgGgGgGgGgGkkk.....","kggggggggggggggggggggGkkkk.","kwkwkwkkgggggggggggggggggGk",".k.k.k..kkkkkkkkkkkkkkkkkk."],DHOW=["..........\
kk.......",".........kwk.......","........kwwk.......",".......kwwwk.......","......kwwwwk.......",".....kwwwwsk.......","....kwwwwwsk.......","...kwwwwwssk.......","..kwwwwwwssk..\
.....","..kkkkkkkkkk.....kk","..........k....kkbk","kkkkkkkkkkkkkkkkbbk","kbbbbbbbbbbbbbbbbk.",".kBBBBBBBBBBBBBBk..","..kkkkkkkkkkkkkk..."],obelisk=(x,a,b,h=28)=>{shadow(x,a+13,b,16,
2.4,SHADE4),stand(x,[9,h],put2=>{for(let j=0;j<h;j++){let w=j<4?j:j>h-4?9:6+(j>h/2?1:0),l=Math.round((9-w)/2);for(let i=0;i<w;i++)put2(j<4?"#ffc93f":i<w/2?STONE2[0]:STONE2[2],l+i,j)}
for(let j=7;j<h-6;j+=4)put2("#8a5530",3,j,2,j%8===7?2:1)},a,b,L4),drift(x,a,b,9,DUST,{tall:4})},mesa=(x,a,b,w,h)=>{let n=noise2(a),W8=(w>>1)+6;shadow(x,a+14,b+2,W8+13,7,SHADE4);for(let i=-W8;i<=
W8;i++){let u=i/W8,col=n((i+50)/3.4,2),low2=Math.round(b+5*(1-u*u));for(let y=b-h;y<low2;y++){let j=y-(b-h),t=j/(h+5),out=(w>>1)-1+Math.round(col*2+(t>.55?((t-.55)/.45)**1.6*7:0));
if(Math.abs(i)>out)continue;let end=low2-y;if(end<3&&end/4<grain(a+i,y))continue;let v=u*1.1+(col-.5)*1.1,band=Math.floor((j+Math.sin((i+a)/6)*1.4)/4)%3,c=v<-.25?["#f0a066","#de845\
0","#e6925a"]:v<.4?["#d97a48","#c1623c","#cc6e42"]:["#a04c36","#863c2e","#93442f"];box(x,(Math.abs(i)>=out||!j)&&end>3?L4:j<4?v<.4?"#ffd79c":"#e6a060":c[band],a+i,y)}}footing(x,a,b,
W8,5,a,{grass:null,stone:["#f0a066","#863c2e"],n:9})},CACTUS=["...kk...","..kggk..","..kgGk.k","k.kgGkkgk".slice(0,8),"kgkgGkgk","kggggggk",".kkgGkk.","..kgGk..","..kgGk..","..kkkk\
.."],BONES=["....kkkk..............","..kkwwwwk..k..k..k....",".kwwwwkwwkkwkkwkkwk...",".kwkkwwwwwwwwwwwwwwkk.",".kwwwwwwkkwkkwkkwkkwwk","..kwkwkk..k..k..k..kk."],sand={ink:L4,seeds:[
42,5,77],ground:["#ffe2a0","#f8cf82","#efb966","#e2a052"],beach:"#fff0c2",crumbs:[700,200],cliff:{rock:["#f3bd78","#d08f50","#a5663a","#6b3a26"],tall:5},shore:"#a87a4a",sea:["#d8f0\
d8","#9fdccb","#68c2be","#4aa7b2","#3f93a6"],foam:"#f6fbe8",wave:"#a8e0d8",old:"#b9743c",trail:"#b3202c",spots:[[.21,.3],[.17,.66],[.44,.64],[.6,.35],[.79,.7]],seats:[[168,146],[66,
262],[322,288],[566,132],[412,246],[566,262]],treasure:coffin,way:[[.21,.36],[.14,.45],[.13,.62],[.2,.76],[.3,.76],[.4,.74],[.52,.72],[.53,.55],[.56,.43],[.7,.41],[.78,.5],4],is(a,b,n){
let X=a/W3,Y=b/H3,q=(cx,cy,rx,ry)=>1-Math.hypot((X-cx)/rx,(Y-cy)/ry);return!(Math.abs(X-.335-.035*Math.sin(Y*9)-(Y-.5)*.1)<.011+Math.max(0,.3-Y)*.06)&&Math.max(q(.3,.5,.29,.45),q(.62,
.48,.34,.42),q(.8,.62,.17,.32))+(n(a/30,b/30)-.5)*.34+(n(a/9,b/9)-.5)*.1>0},under({x,M:M2}){let dune=(a,b,w,h)=>{for(let i=0;i<w;i++){let t=i/w,y=b-Math.round(Math.sin(t*Math.PI)**
1.5*h);for(let j=0;j<h*.9*Math.sin(t*Math.PI);j++){let X=a+i+Math.round(j*.5);M2[(y+j)*W3+X]&&(1-j/h)*1.1>grain(X,y+j)&&box(x,"#cf8a42",X,y+j)}M2[y*W3+a+i]&&box(x,"#fff3c4",a+i,y-1)}};
for(let d of[[100,150,60,9],[72,190,44,7],[120,276,60,8],[238,130,62,10],[262,170,48,7],[330,110,40,7],[330,276,60,9],[420,250,50,8],[440,190,64,10],[510,200,50,8],[540,160,36,6],[
400,300,50,7]])dune(...d);for(let j=-24;j<=24;j++)for(let i=-56;i<=56;i++){let d=Math.hypot(i/54,j/23),[a,b]=[282+i,222+j];M2[b*W3+a]&&(1-d)*2.2>grain(a,b)&&box(x,d<.72?"#8fb257":"\
#b3c26c",a,b)}for(let i=0;i<26;i++)box(x,"#b9743c",336+i*5,188-Math.round(6*Math.sin(i/5))-i%2*2,2,1);for(let y=20;y<H3-14;y++)for(let a=190;a<250;a++){let i=y*W3+a,near=d=>!M2[i-d]||
!M2[i+d];M2[i]&&(near(4)||near(9)&&grain(a,y)>.5)&&box(x,near(3)?"#6f9d4c":"#9dbb62",a,y)}},lay({x,put:put2,at:at3,q}){let palm=(i,j)=>built(x,PALM,PALMI,i,j,5,{shade:SHADE4}),camel=(i,j)=>{
shadow(x,i+4,j,10,2,SHADE4),S(x,CAMEL,CAMELI,i,j)},[a0,b0]=at3(0),[a1,b1]=at3(1),[a2,b2]=at3(2),[a3,b3]=at3(3),[a4,b4]=at3(4);for(let[i,j,w,h]of[[-32,-6,24,24],[-4,-12,30,34],[28,-4,
20,18]])put2(b0+j,()=>mesa(x,a0+i,b0+j,w,h));for(let[i,j,r,d]of[[-30,-4,"#d8432f","#6b2c2a"],[-12,8,"#3f86b5","#23405a"]])put2(b1+j,()=>{shadow(x,a1+i+7,b1+j,12,2.6,SHADE4),S(x,TENT,
{k:L4,w:"#fff3da",r,d},a1+i,b1+j),drift(x,a1+i-5,b1+j,4,DUST,{tall:2,low:2}),drift(x,a1+i+7,b1+j,3,DUST,{tall:2,low:2})});put2(b1+14,()=>camel(a1+20,b1+14)),put2(b2,()=>pond(x,a2,b2,
30,11));for(let[i,j]of[[-36,-2],[-28,12],[32,-6],[40,6],[22,16],[-18,-10]])put2(b2+j,()=>palm(a2+i,b2+j));for(let[i,j,h]of[[-34,-14,30],[8,-10,46],[52,-4,34]])put2(b3+j,()=>pyramid(
x,a3+i,b3+j,h));put2(b3+14,()=>{shadow(x,a3-16,b3+14,16,3,SHADE4),S(x,CAT,{k:L4,w:STONE2[1],s:STONE2[2],b:"#3f86b5"},a3-24,b3+14),drift(x,a3-22,b3+14,13,DUST,{tall:4})}),put2(b4+7,
()=>S(x,CROSS,{r:"#d8232f",R:"#ff7d6a"},a4,b4+7)),put2(b4-6,()=>obelisk(x,a4-18,b4-6)),put2(b4-7,()=>obelisk(x,a4+18,b4-6));for(let[a,b,what2]of[[.3,.2,0],[.27,.52,0],[.3,.86,1],[.53,
.75,1],[.86,.6,1],[.68,.62,1],[.5,.24,1],[.63,.78,2],[.37,.4,0],[.38,.45,0]]){let[i,j]=q(a,b);put2(j,()=>what2===1?built(x,CACTUS,{k:L4,g:"#8fbf5a",G:"#5b8f43"},i,j,3,{shade:SHADE4,
grass:null}):what2?(S(x,BONES,{k:L4,w:"#fff8e4"},i,j),drift(x,i,j,13,DUST,{tall:3})):palm(i,j))}put2(268,()=>bridge(x,246,262));for(let[i,j,w]of[[530,184,14],[360,262,18],[96,128,16]])
put2(j,()=>hill2(x,i,j,w,["#fff0c0","#f8cf82","#d99a50"],"#b9743c"));for(let[i,j,f]of[[262,196,0],[286,190,0],[310,186,0]])put2(j+f,()=>camel(i+14,j))},loose({x}){S(x,DHOW,{k:L4,w:"\
#fff3da",s:"#d8c199",b:"#c98a52",B:"#8a5530"},34,100),afloat(x,34,99,9,SEA2),S(x,CROC,{k:L4,g:"#8fae5a",G:"#64853f",w:"#ffffff"},262,332),afloat(x,263,330,12,SEA2),S(x,DHOW,{k:L4,w:"\
#ffd9a0",s:"#e0a860",b:"#c98a52",B:"#8a5530"},606,300),afloat(x,606,299,9,SEA2),round2((k,i,j)=>box(x,k,i,j),40,40,11,11,(u,v)=>u*u+v*v>.8?"#f0a63a":"#ffd95e");for(let k=0;k<12;k++)
for(let n=14;n<19;n++)box(x,"#f0a63a",40+Math.cos(k*Math.PI/6)*n,40+Math.sin(k*Math.PI/6)*n,1,1)}};var W4=640,H4=344,L5="#4a3a6e",STONE3=["#fff4e6","#e6d3dc","#b59fc2"],ROOF=["#ff8f7a","#dc5240","#a83a48"],SHADE5="#6a4a9a44",heap=(x,a,b,l)=>{for(let[i,j,r]of l)round2((k,u,v)=>k&&
box(x,k,u,v),a+i,b+j,r,r*.8,(u,v)=>{let d=u*u+v*v,t=v*1.1+u*.35;return d>.82&&v<.15?"#c4aedb":t<-.35?"#ffffff":t<.25?"#fdf3f8":v>.55&&(1-v)*2.2<grain(Math.round(a+i+u*r),Math.round(
b+j+v*r*.8))?null:"#eadcf0"})},castle=(x,a,b)=>{heap(x,a,b,[[-34,-9,13],[-22,-15,12],[30,-13,14],[42,-6,11]]),shadow(x,a+14,b+1,42,7,SHADE5),stand(x,[64,56],put2=>{let tower=(i,top,w,cone)=>{
for(let j=top;j<56;j++)for(let q=0;q<w;q++)put2(q<2?STONE3[0]:q>w-3||(j+(q>>2)*3)%9===0?STONE3[2]:STONE3[1],i+q,j);for(let j=0;j<cone;j++){let r=(w/2+2)*(j+1)/cone;for(let q=-Math.
floor(r);q<r;q++)put2(q<-r*.3?ROOF[0]:q<r*.4?ROOF[1]:ROOF[2],i+w/2+q,top-cone+j)}put2("#5a4a86",i+(w>>1)-1,top+5,2,4)};put2(STONE3[1],8,34,48,22);for(let i=8;i<56;i+=6)put2(STONE3[0],
i,31,3,3);tower(24,20,14,17),put2("#ffd95e",30,1,5,2),tower(4,30,10,12),tower(50,28,10,12),round2(put2,31,47,5,6,"#6b4a4a"),put2("#6b4a4a",27,47,9,9),put2("#8a6a5a",29,45,1,11),put2(
"#8a6a5a",33,45,1,11)},a,b,L5);for(let j=0;j<6;j++)box(x,j%2?STONE3[1]:STONE3[0],a-5-j,b+j,10+j*2,1);box(x,L5,a-11,b+6,22,1),heap(x,a,b,[[-30,1,11],[-19,5,9],[-38,6,9],[18,5,9],[30,
2,12],[41,6,9]])},mill=(x,a,b)=>{heap(x,a,b,[[-11,-4,8],[11,-5,9]]),shadow(x,a+7,b,15,3.4,SHADE5),stand(x,[18,26],put2=>{for(let j=6;j<26;j++){let w=5+(j-6)*.18;for(let i=Math.round(
9-w);i<=8+w;i++)put2(i<7?"#fffaf0":i>11?"#cdb8d2":"#efe2ea",i,j)}for(let j=0;j<7;j++)for(let i=8-j;i<=9+j;i++)i>1&&i<16&&put2(i<8?"#8fb0f0":"#5f80cc",i,j);put2("#7a4a5a",7,20,4,6)},
a,b,L5);for(let k=0;k<4;k++)for(let n=1;n<16;n++){let t=.5+k*Math.PI/2,[i,j]=[a-1+Math.cos(t)*n,b-19+Math.sin(t)*n];if(box(x,L5,i,j),n>4)for(let q=1;q<5;q++)box(x,q===4||n===15?L5:
"#fff4e6",i-Math.sin(t)*q,j+Math.cos(t)*q)}heap(x,a,b,[[-9,2,7],[9,2,8],[0,5,6]])},floating=(x,a,b,w=46)=>{shadow(x,a+6,b+52,w*.8,6,SHADE5);let r=dice(4);stand(x,[w*2,44],put2=>{for(let j=0;j<
44;j++){let half=j<6?w-(6-j)*1.6:(w-2)*(1-(j-6)/38)**.8+(j%4<2?1:-1);for(let i=Math.round(-half);i<=half;i++)put2(j<5?i<0?"#a8d86a":"#86c05a":j<8?"#5b9348":r()>.9?"#caa0a0":i<-half*
.2?"#b98a7a":i<half*.5?"#96686a":"#74505f",w+i,j)}},a,b+40,L5);for(let j=0;j<64;j++)for(let i=0;i<7;i++)(j<34||1-(j-34)/30>grain(a+i,j))&&box(x,(i+(j>>2))%3?"#a8def4":"#ffffff",a+w*
.45+i,b+j)},balloon=(x,a,b,c)=>stand(x,[25,38],put2=>{round2(put2,12,12,12,12.4,(u,v,i)=>c[Math.floor((Math.asin(Math.max(-1,Math.min(1,u/Math.sqrt(1.001-v*v))))/Math.PI+.5)*4.99)%
2]);for(let j=0;j<5;j++)put2(c[0],6+j,21+j,13-j*2);put2(L5,9,26,1,6),put2(L5,15,26,1,6),put2("#c98a52",8,32,9,6),put2("#8a5a3a",8,34,9),put2("#8a5a3a",8,37,9)},a,b,L5),airship=(x,a,b)=>stand(
x,[66,40],put2=>{for(let[i,j,w,h]of[[54,4,11,6],[54,18,11,6]])put2("#dc5240",i,j,w,h);round2(put2,30,14,30,13.5,(u,v)=>Math.abs(v+.06)<.14?"#dc5240":v<-.45?"#fff8e4":v<.35?"#f6dfb4":
"#cda884");for(let i of[18,40])put2(L5,i,27,1,5);put2("#c98a52",14,31,32,3);for(let j=0;j<6;j++)put2(j>3?"#7a4a3a":"#a4683a",15+j,34+j,30-j*2);for(let i=20;i<40;i+=6)put2("#ffe98a",
i,35,3,2)},a,b,L5),rainbow=(x,a,b,R)=>{let C=["#ff7a7a","#ffb45e","#ffe57a","#8fe08a","#7ac4ff","#b48cf0"];for(let j=-R;j<=0;j++)for(let i=-R;i<=R;i++){let d=R-Math.hypot(i,j*1.25);
d>=0&&d<18&&box(x,C[Math.floor(d/3)]+(j>-14?"88":"dd"),a+i,b+j)}},MOON=(x,a,b)=>{round2((k,i,j)=>k&&box(x,k,i,j),a,b,19,19,(u,v)=>Math.hypot(u-.5,v+.25)<.78?null:u*u+v*v>.86?"#ffe9\
a0":u<-.6?"#fff6cc":"#ffdf80"),box(x,"#b98a4a",a-11,b+1,3,1),box(x,"#b98a4a",a-7,b+7,3,1)},BIRD=["k...k",".k.k.","..k.."],STAR2=["...w...","...w...","..wyw..","wwyyyww","..wyw..","\
...w...","...w..."],PUFFS=[[96,190,44],[140,150,50],[70,226,34],[150,216,54],[200,186,48],[116,262,34],[190,250,38],[236,226,34],[300,120,34],[336,98,38],[376,116,36],[340,134,34],
[330,256,38],[376,238,46],[424,252,40],[380,276,34],[470,150,40],[516,128,46],[560,156,40],[500,176,42],[544,190,40],[470,232,32],[500,250,44],[552,244,42],[588,214,30],[520,282,30]],
sky={ink:"#8a72ae",seeds:[12,50,18],ground:["#fffdfa","#fbeef2","#ecd8ec","#d2bfe4"],beach:"#ffffff",shore:"#a288c4",sea:["#ffd9b0","#fbb6a6","#dd96b8","#a981c6","#7f74c0"],foam:"#\
ffe6cc",wave:"#ffe3c8",old:"#c08a62",north:"#fbeac0",trail:"#d8322f",spots:[[.19,.42],[.26,.72],[.53,.32],[.6,.72],[.83,.66]],seats:[[150,182],[156,288],[336,154],[474,150],[470,262],
[580,246]],treasure:aloft,way:[[.175,.47],[.14,.58],[.2,.74],[.3,.76],[.4,.66],[.46,.46],[.54,.33],[.585,.42],[.56,.6],[.6,.77],[.7,.8],[.79,.77],4],is:(a,b)=>PUFFS.some(([p,q,r])=>Math.
hypot(a-p,(b-q)*1.15)<r*(b>q+r*.5?.92:1)),under({x,M:M2}){for(let a=0;a<W4;a++)for(let y=1;y<H4-1;y++)if(M2[y*W4+a]&&!M2[(y+1)*W4+a])for(let j=0;j<20&&M2[(y-j)*W4+a];j++)(1-j/20)*1.1>
grain(a,y-j)&&box(x,j<5?"#b79fd4":"#cdb9e2",a,y-j);for(let[p,q,r]of[...PUFFS].sort((a,b)=>a[1]-b[1]))for(let t=Math.PI*1.02;t<Math.PI*1.9;t+=.5/r){let[a,b]=[Math.round(p+Math.cos(t)*
r*.9),Math.round(q+Math.sin(t)*r*.9/1.15)];if(!(!M2[b*W4+a]||!M2[(b-7)*W4+a])){box(x,"#c4aedb",a,b);for(let n=1;n<7;n++)1-n/7>grain(a,b-n)&&box(x,"#dccbe9",a,b-n);box(x,"#ffffff",a,
b+1,1,2)}}rainbow(x,258,196,92);for(let[a,b]of[[176,192],[341,224]])for(let[i,j,r]of[[-10,4,9],[2,0,11],[12,5,8]])round2((k,u,v)=>box(x,k,u,v),a+i,b+j,r,r*.8,(u,v)=>v<-.2?"#ffffff":
"#fbeef2")},lay({x,put:put2,at:at3,q}){let[a0,b0]=at3(0),[a1,b1]=at3(1),[a3,b3]=at3(3),[a4,b4]=at3(4);put2(b0-6,()=>castle(x,a0-8,b0-2)),put2(b1+6,()=>mill(x,a1-46,b1+6)),put2(b1-10,
()=>mill(x,a1+24,b1-6)),put2(b3-4,()=>floating(x,a3+34,b3-26,32)),put2(b3-3,()=>tree(x,a3+18,b3-24)),put2(b3-2,()=>tree(x,a3+30,b3-25)),put2(b4+7,()=>S(x,CROSS,{r:"#e8402f",R:"#ff9\
d88"},a4,b4+7));for(let[a,b]of[[.72,.4],[.87,.55],[.76,.78],[.33,.62],[.13,.7]]){let[i,j]=q(a,b);put2(j,()=>dots2(x,STAR2,{w:"#fff0b0",y:"#ffc93f"},i,j-7))}},loose({x}){let r=dice(
77);for(let i=0;i<46;i++)box(x,i%3?"#fff3d8":"#ffffff",14+r()*(W4-28),10+r()*90,1,1);MOON(x,44,52),balloon(x,54,150,["#ffc93f","#e2495b"]),balloon(x,436,208,["#7ac4ff","#fff4e6"]),
balloon(x,296,318,["#8fe08a","#fff4e6"]),airship(x,456,70);for(let[a,b]of[[90,120],[102,114],[112,122],[420,160],[600,120],[608,126],[250,300]])dots2(x,BIRD,{k:L5},a,b)}};var W5=640,H5=344,along=(l,fn)=>{for(let i=0;i<l.length-1;i++)for(let t=0;t<1;t+=.02){let p=[l[i-1]||l[i],l[i],l[i+1],l[i+2]||l[i+1]],[a,b]=[0,1].map(k=>.5*(2*p[1][k]+(p[2][k]-p[0][k])*
t+(2*p[0][k]-5*p[1][k]+4*p[2][k]-p[3][k])*t*t+(3*p[1][k]-p[0][k]-3*p[2][k]+p[3][k])*t**3));fn(Math.round(a),Math.round(b),(i+t)/(l.length-1))}},river=(x,l)=>{let w=t=>Math.round(4+
t*5);along(l,(a,b,t)=>box(x,"#6e5236",a-(w(t)>>1)-1,b,w(t)+2,2)),along(l,(a,b,t)=>box(x,"#79b9dc",a-(w(t)>>1),b,w(t),2)),along(l,(a,b,t)=>box(x,"#4f88b0",a-(w(t)>>1),b,1,2)),along(
l,(a,b,t)=>(b+a)%11<3&&box(x,"#e4f8fb",a-(w(t)>>2),b,2,1))},fall=(x,a,b,w)=>{for(let j=0;j<10;j++)for(let i=0;i<w;i++)box(x,(i*3+(j>>1))%5<2?"#ffffff":i%3?"#9fd2ec":"#79b9dc",a-(w>>
1)+i,b+j);for(let i=-w;i<=w;i++)(i+20)%5<4&&box(x,"#ffffff",a+i,b+10+((i+20)%3?0:1),1,2)},field=(x,a,b,w,h,[c,d])=>{for(let j=0;j<h;j++){let l=a-(w>>1)+Math.round((h-j)*.6);if(box(
x,"#7a5a38",l-1,b+j,w+2,1),j&&j<h-1)for(let i=0;i<w;i++)box(x,(i+Math.round(j*.6))%5<3?c:d,l+i,b+j)}},jetty=(x,a,b)=>{for(let j=0;j<24;j++)j%6===0&&(box(x,INK4,a-1,b-j,2,5),box(x,INK4,
a+8,b-j,2,5)),box(x,INK4,a,b-j,9,1),box(x,j%3?PLANK[0]:PLANK[1],a+1,b-j,7,1);box(x,INK4,a,b-24,9),dots2(x,[".....k......","....kwk.....","....kwwk....","....kwwwk...","....kwwwsk..",
"....kkkkkkk.",".....k......","kkkkkkkkkkkk","krrrrrrrrrrk",".kRRRRRRRRk.","..kkkkkkkk.."],{k:INK4,w:"#fff3da",s:"#d8c199",r:"#dc5240",R:"#a83a30"},a-17,b-26),afloat(x,a-11,b-16,6)},
torn={seeds:[3,9,21],ground:["#ecd6a0","#e2cf92","#cfcb86","#b9c47c"],beach:"#f8e9bd",shore:"#8a7250",sea:["#e7efd4","#c4dfd0","#9fcfcb","#8cc2c6","#7fb5bf"],foam:"#f4f7e4",wave:"#\
5f9fae",spots:[[.2,.33],[.25,.72],[.49,.47],[.77,.33],[.76,.74]],way:[[.225,.42],[.175,.5],[.15,.62],[.17,.72],[.25,.757],[.36,.655],[.45,.56],[.55,.5],[.61,.37],[.76,.395],[.85,.5],
[.81,.66],4],is(a,b,n1){let X=a/W5,Y=b/H5,q=(cx,cy,rx,ry)=>1-Math.hypot((X-cx)/rx,(Y-cy)/ry),z=26;return Math.max(q(.33,.49,.235,.36),q(.15,.31,.05,.1),q(.61,.53,.28,.29),q(.73,.42,
.16,.27),q(.75,.68,.15,.17),q(.84,.52,.09,.16),q(.47,.33,.18,.2))+(n1(a/z,b/z)-.5)*.42+(n1(a/z*3,b/z*3)-.5)*.13-Math.max(0,q(.62,.12,.1,.2))*.9>0||q(.93,.56,.035,.06)+(n1(a/9,b/9)-
.5)*.6>0},crumbs:[900,260],cliff:{rock:["#dcb47c","#bd8d5a","#94683f","#5d402b"]},under({x,M:M2,D,r}){for(let i=0;i<420;i++){let a=Math.floor(r()*W5),b=Math.floor(r()*H5),k=r();!M2[b*
W5+a]||D[b*W5+a]<6||(k<.72?dots2(x,["g..g",".gg."],{g:k<.35?"#a9b56a":"#94a859"},a,b):k<.86?dots2(x,[".ll","lss"],{l:"#f7ebc4",s:"#b79a68"},a,b):dots2(x,[".f.","fyf",".f."],{f:k<.93?
"#fff6e4":"#ef9a86",y:"#ffc93f"},a,b))}river(x,[[306,168],[300,188],[286,204],[292,224],[283,242],[280,257]]),fall(x,280,258,8),field(x,414,146,30,15,["#e6c765","#c9a040"]),field(x,
448,152,26,13,["#a7c56a","#79a04a"]),field(x,352,118,24,12,["#d7a86a","#a97a48"]),shadow(x,486,256,21,9,"#8a623a55"),shadow(x,485,255,17,7,"#e9cf9c")},lay({x,put:put2,at:at3,q,dry}){
let trees=(l,kind)=>{for(let[a,b]of l)dry(a,b,5)&&put2(b,()=>tree(x,a,b,kind))};{let[a,b]=at3(0);put2(b,()=>volcano(x,a+8,b,44));for(let[i,j,s]of[[-28,22,17],[62,14,20],[80,21,15]])
put2(b+j,()=>mount(x,a+i,b+j,s,0))}{let[a,b]=at3(1);put2(b,()=>pond(x,a,b,26,10,1));for(let[i,j,s]of[[-36,-12,22],[-24,-17,30],[2,-15,17],[58,-20,22]])put2(b+j,()=>mount(x,a+i,b+j,
s));put2(b+13,()=>dots2(x,[".lll..","lssdd.","ssdddk"],{l:"#f7ebc4",s:"#c9b083",d:"#94744c",k:INK4},a+22,b+7)),put2(b+13,()=>dots2(x,[".ll.","lssd","sddk"],{l:"#f7ebc4",s:"#c9b083",
d:"#94744c",k:INK4},a-27,b+6))}{let[a,b]=at3(2);put2(b,()=>pond(x,a,b,30,12)),put2(b-22,()=>built(x,HUT,HUTI,a+6,b-20)),put2(b-13,()=>built(x,HUT,{...HUTI,r:"#7f9bd0",R:"#5674ab"},
a+34,b-13)),trees([[258,146],[246,156],[268,158],[256,170],[238,170],[272,180],[290,136],[388,174],[400,180],[394,166]]),put2(199,()=>bridge(x,288,199))}{put2(66,()=>built(x,LIGHT,
LIGHTI,477,66));for(let[i,j,c]of[[472,116,{}],[494,123,{r:"#7f9bd0",R:"#5674ab"}],[451,122,{r:"#d9a441",R:"#ab7a2a"}],[474,132,{}]])put2(j,()=>built(x,HUT,{...HUTI,...c},i,j));put2(
99,()=>jetty(x,412,100));for(let[i,j]of[[540,118],[553,126],[524,92]])put2(j,()=>built(x,PALM,PALMI,i,j,5))}{let[a,b]=at3(4);put2(b+6,()=>S(x,CROSS,{r:"#e04a3a",R:"#ff8d78"},a,b+7)),
trees([[452,240],[441,248],[432,258],[447,259],[461,230],[470,222],[437,268],[452,272],[426,244],[482,226],[546,232],[519,254],[508,268],[531,256],[536,230]],1)}for(let[a,b,s]of[[206,
88,22],[226,98,32],[250,90,24],[268,98,15],[374,210,20],[396,219,32],[420,212,22]])put2(b,()=>mount(x,a,b,s));for(let[a,b,w]of[[180,192,17],[204,199,13],[336,78,17],[314,84,12],[568,
188,13],[440,184,12],[120,160,12]])put2(b,()=>hill2(x,a,b,w));trees([[196,172],[208,180],[222,172],[186,160],[232,184],[300,100],[288,106],[276,116],[520,180],[508,188],[498,178],[
350,96],[150,168],[138,176]]),trees([[84,206],[94,216],[78,218],[104,206],[262,246],[252,254],[300,250],[312,256],[324,248],[336,258],[556,252],[568,246]],1);for(let[a,b]of[[.89,.61],
[.91,.64],[.17,.79]].map(l=>q(...l)))dry(a,b)&&put2(b,()=>built(x,PALM,PALMI,a,b,5))},loose({x}){let[a,b]=[.06*W5,.6*H5].map(Math.round);S(x,SHIP,SHIPI,a,b),afloat(x,a-2,b-1,13);let[
i,j]=[.42*W5,.955*H5].map(Math.round);S(x,SNAKE,SNAKEI,i,j);for(let[m,w]of[[-10,4],[0,5],[8,4],[15,4]])afloat(x,i+m,j-1,w)}},ISLANDS={map:torn,ice,sand,deep:deep2,sky};var W6=640,H6=344,HEX2=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));function tidied(M2,least){let seen=new Uint8Array(W6*H6);for(let i=0;i<W6*H6;i++){if(seen[i])continue;let l=[i];
seen[i]=1;for(let q of l)for(let k of[q%W6&&q-1,(q+1)%W6&&q+1,q-W6,q+W6])k>0&&k<W6*H6&&!seen[k]&&M2[k]===M2[i]&&l.push(k)&&(seen[k]=1);if(l.length<least[M2[i]])for(let q of l)M2[q]=
1-M2[q]}}function cliffs(x,M2,n,{rock,tall=5,foam}){for(let a=1;a<W6-1;a++)for(let y=1;y<H6-12;y++){if(!M2[y*W6+a]||M2[(y+1)*W6+a])continue;let h=0;for(;h<9&&y-h>0&&M2[(y-h)*W6+a];)
h++;h=Math.round(Math.min(h*.7,tall+(n(a/13,y/13)-.5)*5));for(let j=1;j<=h+2&&!M2[(y+j)*W6+a];j++){let v=n(a/2.6,40)+j/h*.25;box(x,j>h+1?foam:j>h?rock[3]:v<.42?rock[0]:v<.72?rock[1]:
rock[2],a,y+j)}}}function island(name,def){let{ink:L6=INK4,spots,old="#b98a4c"}=def,[c,x]=make(W6,H6),n1=noise2(def.seeds[0]),n2=noise2(def.seeds[1]),r=dice(def.seeds[2]),land=(a,b)=>def.
is(a,b,n1),M2=new Uint8Array(W6*H6),D=new Int16Array(W6*H6).fill(999);for(let i=0;i<W6*H6;i++)M2[i]=land(i%W6,Math.floor(i/W6))?1:0;def.crumbs&&tidied(M2,def.crumbs);let l=[];for(let y=0;y<
H6;y++)for(let a=0;a<W6;a++){let i=y*W6+a;for(let[p,q2]of[[1,0],[-1,0],[0,1],[0,-1]]){let X=a+p,Y=y+q2;if(X>=0&&Y>=0&&X<W6&&Y<H6&&M2[Y*W6+X]!==M2[i]){D[i]=0,l.push(i);break}}}for(let i=0;i<
l.length;i++){let a=l[i]%W6,y=Math.floor(l[i]/W6);for(let[p,q2]of[[1,0],[-1,0],[0,1],[0,-1]]){let X=a+p,Y=y+q2,j=Y*W6+X;X>=0&&Y>=0&&X<W6&&Y<H6&&D[j]===999&&(D[j]=D[l[i]]+1,l.push(j))}}
let im=x.createImageData(W6,H6);for(let y=0;y<H6;y++)for(let a=0;a<W6;a++){let i=y*W6+a,d=D[i],v=n2(a/40,y/40),col;M2[i]?col=d===0?L6:d<3?def.beach:steps4(def.ground,(n2(a/30+9,y/30)-
.3)*1.3+d/160,a,y):(col=d===0?def.shore:steps4(def.sea,d/46+(v-.5)*.25,a,y),[4,9].includes(d)&&(a+y)%9<6&&(col=def.foam));let e=Math.min(a,y,W6-1-a,H6-1-y),s=(1-e/26)*.8+(n2(a/14,y/
14+30)-.55)*.55;e<30&&s>grain(a,y)&&(col=mix2(col,old,e<5?.55:.33)),r()>.985&&(col=mix2(col,"#8a6238",.22)),im.data.set([...HEX2(col),255],i*4)}x.putImageData(im,0,0);for(let i=0;i<
60;i++){let a=Math.floor(12+r()*(W6-30)),y=Math.floor(12+r()*(H6-24));if(!M2[y*W6+a]&&D[y*W6+a]>13)for(let q2 of[0,6])dots2(x,[".ww...","w..w.."],{w:def.wave},a+q2,y)}def.cliff&&cliffs(
x,M2,n1,{foam:def.foam,...def.cliff}),def.under?.({x,M:M2,D,r});let at3=i=>[Math.round(spots[i][0]*W6),Math.round(spots[i][1]*H6)],way=def.way.map(w=>typeof w=="number"?at3(w):[w[0]*
W6,w[1]*H6]),cr=(p0,p1,p2,p3,t)=>.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3),far=0,last;for(let i=0;i<way.length-1;i++)for(let t=0;t<1;t+=.002){let q2=[0,1].
map(j=>cr((way[i-1]||way[i])[j],way[i][j],way[i+1][j],(way[i+2]||way[i+1])[j],t));last&&(far+=Math.hypot(q2[0]-last[0],q2[1]-last[1])),last=q2,far%9<5&&box(x,def.trail||"#c3392c",q2[0],
q2[1]+4,3,2)}let T=[],put2=(y,f)=>T.push([y,f]),q=(a,b)=>[Math.round(a*W6),Math.round(b*H6)],dry=(a,b,d=4)=>M2[Math.round(b)*W6+Math.round(a)]&&D[Math.round(b)*W6+Math.round(a)]>=d;
def.lay({x,put:put2,at:at3,q,dry}),T.sort((a,b)=>a[0]-b[0]).forEach(t=>t[1]()),def.loose({x}),compass(x,Math.round(.925*W6),Math.round(.17*H6)+6,23,def.north);for(let[f,v]of[[1/4,1],
[1/2,1],[3/4,1],[1/2,0]])for(let i=0;i<(v?H6:W6);i++){let p=Math.round(f*(v?W6:H6));v?(box(x,"#6b442820",p,i),box(x,"#fffbe440",p+1,i)):(box(x,"#6b442820",i,p),box(x,"#fffbe440",i,
p+1))}{let m=Math.round(.36*W6),Y=12,t=wide(name)+30,a=m-(t>>1);for(let s of[-1,1])for(let j=0;j<17;j++)for(let i=0;i<17;i++)i>11+Math.abs(j-8)*.6||box(x,j===0||j===16||i>9+Math.abs(
j-8)*.6?L6:"#c98f55",s<0?a-i+3:a+t-4+i,Y+6+j);box(x,L6,a,Y,t,21),box(x,"#fbeac0",a+1,Y+1,t-2,19),box(x,"#e6c98e",a+1,Y+17,t-2,3),title(x,name,m,Y+16,{colour:INK4,align:"center"})}return c}
function tear(){let n=noise2(17),of=new Int8Array(W6*H6),seeds=[[.19,.22],[.22,.8],[.48,.5],[.8,.22],[.79,.8]],rough=(x,y,a,b)=>(n(x/11+a,y/11)-.5)*15+(n(x/4,y/4+b)-.5)*5;for(let y=0;y<
H6;y++)for(let x=0;x<W6;x++){let e=Math.min(x,y,W6-1-x,H6-1-y),X=x+rough(x,y,0,0),Y=y+rough(x,y,50,60),far=seeds.map(([p,q],i)=>Math.hypot((X-p*W6)*(i===2?1.12:1),(Y-q*H6)*1.25));of[y*
W6+x]=e<1+n(x/6,y/6)*4.4?-1:far.indexOf(Math.min(...far))}let seen=new Uint8Array(W6*H6);for(let i=0;i<W6*H6;i++){if(seen[i]||of[i]<0)continue;let l=[i],beside3=-1;seen[i]=1;for(let q of l)
for(let k of[q-1,q+1,q-W6,q+W6])of[k]!==void 0&&(of[k]!==of[i]?beside3=Math.max(beside3,of[k]):seen[k]||l.push(k)&&(seen[k]=1));if(l.length<2e3)for(let q of l)of[q]=beside3}return of}
var drawn2=new Map,whole5=null;function mapOf(n,name,id3="map"){let key=`${id3} ${n} ${name}`;if(drawn2.has(key))return drawn2.get(key);(whole5?.name!==name||whole5.id!==id3)&&(whole5=
{id:id3,name,of:whole5?.of||tear(),px:island(name,ISLANDS[id3]).getContext("2d").getImageData(0,0,W6,H6).data},drawn2.clear());let{of,px}=whole5,[c,x]=make(W6+4,H6+4),im=x.createImageData(
W6+4,H6+4),at3=(a,y)=>{let i=a>=0&&y>=0&&a<W6&&y<H6?of[y*W6+a]:-1;return i<n?i:-1};for(let y=0;y<H6+4;y++)for(let a=0;a<W6+4;a++){let me=at3(a,y),to=(y*(W6+4)+a)*4;if(me<0){let d=[
1,2,3].find(q=>at3(a-q,y-q)>=0);d&&im.data.set([94,62,30,[0,77,51,31][d]],to);continue}let near=(l,is)=>l.some(([p,q])=>is(at3(a+p,y+q))),sides=[[1,0],[0,1],[-1,0],[0,-1]],further=[
[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]],colour3=near(sides,i=>i<0)?"#7b5636":near(sides.slice(0,2),i=>i!==me)?"#a47b4a":near(further,i=>i<0)||near(sides.slice(2),i=>i!==
me)?"#fff5d8":null,from2=(y*W6+a)*4;im.data.set(colour3?[...HEX2(colour3),255]:px.subarray(from2,from2+4),to)}return x.putImageData(im,0,0),drawn2.set(key,c),c}var AT=[PAGE.x+9,PAGE.y+9],MID2=PAGE.x+PAGE.w,PENCIL="#b9a78a",SPACELESS=/[\u3000-\u9fff]/,RED2="#c3392c",SPOTS=[[212,150],[226,300],[372,226],[572,146],[452,226],[520,288]],seatsOf2=id3=>ISLANDS[id3].
seats||SPOTS,sidesOf=id3=>seatsOf2(id3).map(([a])=>AT[0]+a<MID2?0:1),POSES={cobble:["wave",20],bruno:["dig",88],gus:["stare",18],moby:["stare",20],rollo:["search-glass",31,!0]},DOODLES={
bread:["...kkkkkkkkk....","..k.........kk..",".k..k..k..k...k.","k..k..k..k.....k","k.k..k..k......k","k..............k",".k............k.","..kkkkkkkkkkkk.."],ask:["..kkkkk..",".k\
k...kk.","kk.....kk","kk.....kk",".......kk","......kk.",".....kk..","....kk...","....kk...","....kk...",".........","....kk...","....kk..."],fish:["....kkkk....k","..kk....kk.kk",
".k.k......k.k","k..........kk",".k......k.k.k","..kk....kk.kk","....kkkk....k"],fly:[".kk...kk.","k..k.k..k","k...k...k",".kkkkkkk.","...k.k...","..k.k.k..","...kkk..."]},pencil=(x,what2,a,y)=>dots2(
x,DOODLES[what2],{k:PENCIL},AT[0]+a,AT[1]+y);function outline(x){let[a,b]=AT.map(v=>v+4),[w,h]=[W6-8,H6-8];for(let i=0;i<w;i++)if(i%6<3)for(let y of[b,b+h-1])box(x,PENCIL,a+i,y);for(let j=0;j<
h;j++)if(j%6<3)for(let q of[a,a+w-1])box(x,PENCIL,q,b+j)}function bend(x){for(let i=0;i<16;i++)for(let a of[MID2-1-i,MID2+i])box(x,`rgba(96,62,28,${.3*(1-i/16)**2})`,a,PAGE.y,1,PAGE.
h);box(x,"rgba(80,50,24,.5)",MID2,PAGE.y,1,PAGE.h)}function sticker(x,c,a,y,fa,fy){let[w,h]=[c.width+6,c.height+6],{data}=c.getContext("2d").getImageData(0,0,c.width,c.height),is=(i,j)=>i>=
3&&j>=3&&i<w-3&&j<h-3&&data[((j-3)*c.width+i-3)*4+3]>200,[edge,e]=make(w,h),[x0,y0]=[a-fa-3,y-fy-3],[l,t,r,b]=[w,h,0,0];for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(is(i,j)){for(let q=-2;q<=
2;q++)box(e,"#fffdf7",i+q,j-3+Math.max(1,Math.abs(q)),1,7-2*Math.max(1,Math.abs(q)));[l,t,r,b]=[Math.min(l,i-2),Math.min(t,j-2),Math.max(r,i+3),Math.max(b,j+3)]}let[dark,d]=make(w,
h);d.drawImage(edge,0,0),d.globalCompositeOperation="source-in",box(d,"rgba(60,36,16,.38)",0,0,w,h),x.drawImage(dark,x0+2,y0+2),x.drawImage(edge,x0,y0);for(let j=0;j<h;j++)for(let i=0;i<
w;i++)is(i,j)&&x.drawImage(c,i-3,j-3,1,1,x0+i,y0+j,1,1);return[x0+l,y0+t,r-l,b-t]}function standing(pack3,wear,colour3){let[anim,f,flip]=POSES[pack3.id]||["idle",0],[c]=drawn(pack3,
anim,f,wear,colour3);if(!flip)return[c,pack3.feet.x,pack3.feet.y];let[o,x]=make(c.width,c.height);return x.scale(-1,1),x.drawImage(c,-c.width,0),[o,c.width-pack3.feet.x,pack3.feet.
y]}function chest(){let[c,x]=make(BOX.w+8,50),put2=(q,y)=>q.px.forEach((k,i)=>k&&box(x,k,(c.width-q.w>>1)+i%q.w,y-q.h+Math.floor(i/q.w)));return put2(OPEN,50-BOX.h+1),put2(HOARD,50-
BOX.h+2),put2(BOX,50),[c,c.width>>1,50]}function tag(p,n,day2,a,y,now2){let{x}=p,w=47;under3(x,a,y,w,14,2),soft(x,DARK,a,y,w,14,1),soft(x,now2?"#ffe28a":"#fff9ea",a+1,y+1,w-2,12,1),
soft(x,RED2,a+2,y+2,11,10,2),p.small(String(n),a+7.5,y+10,{colour:"#ffffff",align:"center",size:8}),p.small(day2,a+30,y+10,{colour:INK3,align:"center",size:8.2})}var paper3=(x,a,y,w,h)=>{
under3(x,a,y,w,h),soft(x,"#8a6238",a,y,w,h,1),soft(x,"#fffaf0",a+1,y+1,w-2,h-2,1)};function*storyPages({parts:parts2,pieces:pieces3,words:words2,half,news:news2,id:id3="map",turns=[]},t){
let p=yield*open2("stories",t,half,news2),{x}=p,[a,y]=AT,n=parts2.length,whole6=n>=pieces3;if(whole6||(outline(x),n<4&&pencil(x,"ask",516,40)),x.drawImage(mapOf(n,words2.map,id3),a,
y),half||bend(x),parts2.forEach(({day:day2,pack:pack3,wear,colour:colour3,take:take3,name,fresh},i)=>{let[u,v]=seatsOf2(id3)[i],[l,top,w,h]=sticker(x,...((c,fa,fy)=>[c,a+u,y+v,fa,fy])(
...pack3?standing(pack3,wear,colour3):ISLANDS[id3].treasure?.()||chest()));tag(p,i+1,day2,a+u-24,y+v+5,i===n-1),take3&&spot2(p,{take:take3},Math.min(l,a+u-24),top,Math.max(w,47),h+
22,name),fresh&&label(p,t("book_new"),l+w-22,top-5,30)}),whole6){let q=a+W6-(turns[1]?44:14)-236;paper3(x,q,y+314,236,18),p.small(words2.lines.join(SPACELESS.test(words2.lines[0])?
"":" "),q+236/2,y+326,{colour:INK3,size:9.2,align:"center",most:224})}else{let[q,r]=[a+440,y+(n<4?116:236)];paper3(x,q,r,186,88),p.title(words2.title,q+12,r+21,{colour:INK3,most:164,
lines:1}),words2.lines.forEach((l,i)=>p.small(l,q+12,r+37+i*13,{colour:INK3,size:9.6,most:164})),p.small(words2.count,q+12,r+79,{colour:SOFT3,size:8.4}),n<4&&(pencil(x,"bread",474,
262),pencil(x,"fly",590,250),pencil(x,"fish",556,300),p.small(words2.scribble,a+483,y+286,{colour:SOFT3,size:8.4,align:"center"}))}return half&&ribbon(p,GREEN),turn(p,turns,t,news2),
p.first=sidesOf(id3)[n-1],p}var little_exports={};__export(little_exports,{book:()=>book,framed:()=>framed,tome:()=>tome});var sheet4=(w,h,draw2)=>{let[c,x]=make(w,h);return draw2((colour3,a,b,m=1,n=1)=>box(x,colour3,a,b,m,n),x),c},book=()=>sheet4(30,36,b=>{b("#c9b48a",26,4,2,28),b("#f3e6c6",26,5,1,26),
b(DARK,28,4,1,28),b(DARK,26,3,2),b(DARK,26,32,2),b(DARK,1,2,25,32),b(DARK,2,1,23,34),b("#7d4030",2,2,23,32),b("#96523d",3,2,21),b("#5b2c22",2,32,23,2),b("#5b2c22",2,3,4,30);for(let y of[
6,14,24])b("#d59a34",2,y,3,2),b("#f5cf6b",2,y,3);for(let i=0;i<5;i++)b(i>3?"#8a5a1c":"#f5cf6b",20+i,2,1,i+1),b(i>3?"#8a5a1c":"#d59a34",20+i,33-i,1,i+1);b("#8a5a1c",8,6,13,6),b("#f5\
cf6b",8,6,13,5),b("#fdf4df",9,7,11,3),b("#5b2c22",11,8,7),b("#8a5a1c",8,14,14,13),b("#f5cf6b",8,14,14,12),b("#8fc3ee",9,15,12,6),b("#ffffff",11,16,4),b("#e6f0fa",9,20,12,5),b("#e06\
62f",10,19,2,4),b("#a8683c",13,20,3,3),b("#ffffff",17,19,2,4),b("#6cc24a",19,21,2,2),b("#c8414b",10,34,3,2)});function tome(k){let c=sheet4(66,76,b=>{let corner2=(x2,y,i,j)=>{for(let q=0;q<
11;q++)for(let p=0;p<11-q;p++)b(p+q>9?DARK:p+q>8||p<1||q<1?"#f5cf6b":"#d59a34",x2+i*p,y+j*q);b("#fff0b3",x2+i*3,y+j*3)};b(DARK,56,3,9,71),b("#5b2c22",57,4,7,69),b(DARK,55,6,7,65),b(
"#f3e6c6",56,7,5,63);for(let y=9;y<69;y+=3)b("#d9c69c",56,y,5);b(DARK,1,1,57,73),b(DARK,2,0,55,75),b("#7d4030",2,1,55,73),b("#96523d",3,1,53,2),b("#5b2c22",2,71,55,3),b("#5b2c22",2,
3,8,69),b("#96523d",4,3,1,68),b("#4a221b",10,3,1,69);for(let y of[11,34,57])b("#8a5a1c",2,y+3,8),b("#d59a34",2,y,8,3),b("#f5cf6b",2,y,8);corner2(56,1,-1,1),corner2(56,73,-1,-1),b("\
#8a5a1c",16,14,28,11),b("#f5cf6b",16,14,28,10),b("#fdf4df",18,16,24,6),b("#5b2c22",21,18,18,1),b("#c9a37e",24,20,12,1),b("#8a5a1c",16,31,30,28),b("#f5cf6b",16,31,30,27),b("#8fc3ee",
18,33,26,15),b("#ffffff",21,36,8,2),b("#ffffff",23,35,4),b("#8fd07a",18,47,26,9),b("#6cb35c",18,53,26,3),b("#e0662f",20,44,5,8),b(DARK,21,46),b(DARK,23,46),b("#a8683c",27,46,7,6),b(
DARK,32,48),b("#ffffff",36,43,3,6),b("#ffffff",36,47,6,4),b("#f2a23c",39,44,2),b("#c8414b",22,74,5,2)}),[big,x]=make(66*k,76*k);return x.drawImage(c,0,0,66*k,76*k),big}var EDGE=8;function framed(r,cut2,most=200){
let[a,b,c]=r.box,w=Math.max(72,Math.min(most,c-a+14)),h=Math.max(62,Math.min(130,r.ground-b+22)),feet=h-10,W8=w+2*EDGE,H8=h+2*EDGE;return sheet4(W8,H8+6,(q,x)=>{for(let f of[12,W8-
20])q(DARK,f,H8,8,6),q("#8a5a30",f+1,H8,6,5);q(DARK,1,0,W8-2,H8),q(DARK,0,1,W8,H8-2),q("#b07a45",1,1,W8-2,H8-2),q("#d59c62",2,1,W8-4,2),q("#d59c62",1,2,2,H8-5),q("#8a5a30",2,H8-4,W8-
4,3),q("#8a5a30",W8-4,3,3,H8-5);for(let f of[3,W8-5])for(let y of[3,H8-5])q("#f5cf6b",f,y,2,2);q("#f5cf6b",EDGE-2,EDGE-2,w+4,h+4),q("#8a5a1c",EDGE-2,EDGE+h+1,w+4),q(DARK,EDGE-1,EDGE-
1,w+2,h+2);let[see,v]=make(w,h);v.drawImage(backdrop({w,h,feet,...lookOf(r),aside:Math.round(w/2-(a+c)/2)}),0,0),dim(v,cut2,w,h),v.drawImage(cut2,Math.round(w/2-(a+c)/2),feet-r.ground);
for(let y=0;y<h;y++)box(v,"#ffffff2c",w-16-Math.round(y*.3),y,6,1);x.drawImage(see,EDGE,EDGE)})}var clothes_exports={};__export(clothes_exports,{boxWith:()=>boxWith,change:()=>change,dressed:()=>dressed,instead:()=>instead,parts:()=>parts,places:()=>places,racks:()=>racks,shows:()=>shows2,
wearing:()=>wearing2,wearsIt:()=>wearsIt,worn:()=>worn});var pieces=wear=>String(wear).split("+"),KINDS5=["head","neck","hand"],kindOf=(pack3,id3)=>KINDS5.find(k=>pack3.slots?.[k]?.includes(id3)),bare=pack3=>pack3.wear[0].id;function racks(pack3,mine,on=""){
let has2=x=>x.id===bare(pack3)||mine(x.id)||pieces(on).includes(x.id);return[...KINDS5,"full"].map(k=>{let l=pack3.wear.filter(x=>(kindOf(pack3,x.id)||"full")===k&&x.id!==bare(pack3)&&
has2(x));return[k,l.length?[pack3.wear[0],...byRarity(l)]:[]]}).filter(([,l])=>l.length)}function change(pack3,now2,kind,id3){return id3!==bare(pack3)?putOn(pack3,now2,id3):(kind===
"full"?[]:pieces(now2).filter(x=>x!==bare(pack3)&&kindOf(pack3,x)!==kind)).join("+")||bare(pack3)}var wearsIt=(pack3,now2,kind,id3)=>id3===bare(pack3)?!pieces(now2).some(x=>x!==id3&&
(kindOf(pack3,x)||"full")===kind):pieces(now2).includes(id3);function instead(pack3,was,to,now2){if(now2===was)return to;let whole6=w=>pieces(w).some(x=>x!==bare(pack3)&&!kindOf(pack3,
x));if([was,to,now2].some(whole6))return now2;let of=(w,k)=>pieces(w).find(x=>kindOf(pack3,x)===k);return KINDS5.map(k=>of(now2,k)===of(was,k)?of(to,k):of(now2,k)).filter(Boolean).
join("+")||bare(pack3)}var same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);function wearing2(part4,wear){let{pack:pack3,shown,wears}=part4,[id3,f,o]=shown,old=pack3.dress(...wears),
own=Object.fromEntries(Object.entries(o).filter(([k,v])=>!(k in old&&same(v,old[k]))));return{...part4,px:null,shown:[id3,f,{...pack3.dress(wear,wears[1]),...own}],wears:[wear,wears[1]]}}
function worn({poses,still:still2}){let all=new Map;for(let l of[poses.frames[still2],...poses.frames])for(let p of l)p.pet&&!all.has(p.pet)&&all.set(p.pet,p.wears);return all}var fits2=(p,was,clothes)=>p.
pet&&clothes[p.pet]?wearing2(p,instead(p.pack,was.get(p.pet)[0],clothes[p.pet],p.wears[0])):p,inThem=(film,i,clothes,things,packOf)=>{let was=worn(film);return partsOf2(film.poses.
frames[i],things,packOf).map(p=>fits2(p,was,clothes))};function aside(film,clothes,things,packOf){let b=places(inThem(film,film.still,clothes,things,packOf)).reduce((n,[,q])=>around(
n,q),null);if(!b)return 0;let[left,right]=[Math.floor(b[0]),Math.floor(SHEET.w-b[2])];return left<0&&right>0?Math.min(-left,right):right<0&&left>0?-Math.min(-right,left):0}function parts(film,i,clothes,things,packOf){
let l=inThem(film,i,clothes,things,packOf),by=Object.keys(clothes).length?aside(film,clothes,things,packOf):0;return by?l.map(p=>({...p,m:p.m.map((v,k)=>k===4?v+by:v)})):l}function shows2(part4,wear,kind,list5){
let{pack:pack3}=part4,drawn4=w=>poseOf(wearing2(part4,w)),now2=drawn4(wear);return list5.slice(0,4).some(x=>wearsIt(pack3,wear,kind,x.id)?!1:drawn4(change(pack3,wear,kind,x.id)).some(
(v,i)=>v!==now2[i]))}function dressed(film,clothes,things,packOf){let cuts=[];return film.cuts.forEach((_,i)=>Object.defineProperty(cuts,i,{enumerable:!0,configurable:!0,get(){let[
c,x]=make(SHEET.w,film.cuts[0].height);return print(x,parts(film,i,clothes,things,packOf),0,0),film.dark?.[i]&&(c.dark=film.dark[i]),film.on&&(c.on=film.on[i]),Object.defineProperty(
cuts,i,{value:c,enumerable:!0}),c}})),{...film,cuts}}function places(l){let at3=new Map;for(let p of l)p.pet&&at3.set(p.pet,around(at3.get(p.pet),spot(p)));return[...at3].filter(([
,b])=>b)}var boxWith=(box3,l)=>places(l).reduce((b,[,q])=>around(b,q),box3).map((v,i)=>Math.round(Math.min(i%2?SHEET.most:SHEET.w,Math.max(0,v))));var KINDS6=Object.keys(FORMATS),K=4,ready=()=>Promise.all([document.fonts.load(`19px '${TITLE}'`),document.fonts.load(`700 9px '${SMALL2}'`)]);function take2({list:all,i,only:only2,
store,now:now2,film=!0,from:from2,later:later2=draw2=>draw2()}){let list5=apart(moveUp(all,i),i),m=list5[i],lead2=only2||m.on?.by||m.crew[0]?.id,at3=aim(m,lead2);if(!at3)return null;
let{l,still:still2}=film?round(list5,i,from2):{l:[m],still:0},stage=stageIn([m,...l],at3,lead2),on=l.map(x=>stageIn([x],at3,lead2)?.on??1);return{...recordOf({m,at:at3,store,now:now2}),
box:at3.box,ground:at3.ground,...stage&&{stage:{scene:stage.scene,x:Math.round(stage.x-at3.left),flip:stage.flip}},cuts:l.map(x=>later2(()=>cutOut(x,at3,lead2))),ms:l.map((x,q)=>Math.
min(2e3,Math.round((l[q+1]?.t??x.t+100)-x.t))),still:still2,...film&&{span:[l[0].t,l.at(-1).t+100]},...l.some(x=>x.dark)&&{dark:l.map(x=>x.dark||0)},...stage&&film&&on.some(k=>k<1)&&
{on},...film&&{poses:posesOf(l,at3,lead2)}}}var spanOf=(list5,i)=>{let{l}=round(list5,i);return[l[0].t,l.at(-1).t+100]},words=t=>new Proxy({},{get:(_,k)=>t(`card_${String(k)}`)}),layOut=(r,as,{
t,face:face2,visit,title:title2,from:from2,low:low2,issue})=>({little,paper:paper2}[as]||FORMATS[as])({facts:{...factsOf(r,t),...title2&&{name:title2},...from2&&{who:from2}},cut:r,
look:lookOf(r),words:words(t),face:face2,visit,low:low2,issue}),png=(r,as,o)=>new Promise((done,no)=>show2(layOut(r,as,o),r.cuts[r.still],K)[0].toBlob(b=>b?b.arrayBuffer().then(a=>done(
new Uint8Array(a))):no(new Error("no picture")),"image/png")),moving=(r,as,o)=>{let k=as==="postcard"?2:3,laid=layOut(r,as,o),to=show2(laid,r.cuts[0],k),{width:w,height:h}=to[0],ms=0;
return gif(w,h,i=>r.cuts[i]?(show2(laid,r.cuts[i],k,to,ms),ms+=r.ms[i],to[1].getImageData(0,0,w,h).data):null,r.ms,o.rest)},talking=(r,as,o)=>{let laid=layOut(r,as,o),to=show2(laid,
r.cuts[0],4),first=0,ms=0;for(;r.sound&&ms<r.sound.from&&first<r.cuts.length-1;)ms+=r.ms[first++];let draw2=i=>(show2(laid,r.cuts[first+i],4,to,ms),ms+=r.ms[first+i],to[0]);return movie(
{w:to[0].width,h:to[0].height,draw:draw2,ms:r.ms.slice(first),sound:r.sound})},strip=(r,cuts,n)=>({cuts:Array.from({length:n},(_,i)=>cuts[Math.round(i/(n-1)*(cuts.length-1))]),back:backdrop(
{w:150,h:72,feet:62,...lookOf(r)}),down:62-r.ground});function thumbs({list:all,at:at3,only:only2,from:from2,to,n,look:look3}){let list5=apart(moveUp(all,at3),at3),lead2=only2||list5[at3].
on?.by||list5[at3].crew[0]?.id,where=aim(list5[at3],lead2),down=62-look3.ground,one3=i=>cutOut(list5[i],where,lead2);return{one:one3,cuts:Array.from({length:n},(_,i)=>one3(Math.round(
from2+i/(n-1)*(to-from2)))),back:backdrop({w:150,h:72,feet:62,...lookOf(look3)}),down}}var OUT=[[334,668],[26,360]],ONE2=BOOK.w-OUT[0][1]+OUT[0][0],BENT=Math.PI*1.4793,SEEN=22,SMALLER=.145;function rest(x){let mid=BOOK.y+BOOK.tall/2,column2=(d,colour3,top,tall)=>{let s=1-
SMALLER*d/SEEN,y=Math.round(mid+(top-mid)*s);box(x,colour3,PAGE.x-1-d,y,1,Math.round(mid+(top+tall-mid)*s)-y)};for(let d=0;d<SEEN+3;d++){let v=d/SEEN,paper4=d<2?"#b0946a":mix2("#d3\
bd93","#efe0bf",Math.min(1,v*1.6));for(let i=5;i>0;i--)column2(d,"rgba(24,16,40,.07)",BOOK.y,BOOK.tall+i);if(column2(d,DARK,BOOK.y,BOOK.tall),d!==SEEN+2&&(column2(d,d>SEEN?"#96523d":
"#7d4030",BOOK.y+2,BOOK.tall-4),column2(d,"#b06b50",BOOK.y+2,1),!(d>SEEN-4))){for(let i=4;i>0;i--)column2(d,i%2?"#a58c62":"#e3d2ac",PAGE.y,PAGE.h+i);column2(d,paper4,PAGE.y,PAGE.h)}}}
function bend2(x){for(let i=0;i<26;i++){let v=(1-i/26)**2;for(let y=0;y<PAGE.h;y++)v>grain(PAGE.x+i,y)*1.15&&box(x,i<1?"#a98a5c":i<3?"#cbb185":i<7?"#e2cfa8":"#f3e6c8",PAGE.x+i,PAGE.
y+y)}}function onePage(p,im,k,side,t){let[a,b]=OUT[side],[c,x]=make(ONE2*k,BOOK.h*k),piece=(from2,to,w,y,h,at3=y)=>x.drawImage(im,from2*k,y*k,w*k,h*k,to*k,at3*k,w*k,h*k);piece(0,0,
ONE2,0,BOOK.y),piece(PAGE.x,PAGE.x,a-PAGE.x,BOOK.y,BOOK.h-BOOK.y),piece(b,a,BOOK.w-b,BOOK.y,BOOK.h-BOOK.y),piece(40,PAGE.x,304,BOOK.y,4);for(let y of[BOOK.y,PAGE.y+PAGE.h])piece(60,
PAGE.x,30,y,y===BOOK.y?PAGE.y-y:BOOK.h-y);side||(piece(b,a,PAGE.x+PAGE.w*2-b,PAGE.y+60,50,PAGE.y),piece(300,a,14,PAGE.y-3,3)),x.save(),x.scale(k,k),rest(x),bend2(x),ribbon({x,top:x},
p.ribbon,PAGE.x-8),x.restore();let spots=p.spots.filter(s=>(s.y<BOOK.y?s.x<ONE2:s.x+s.w/2<a||s.x+s.w/2>=b)&&!(s.does.turn&&s.fold===(side?-1:1))).map(s=>s.y>=BOOK.y&&s.x+s.w/2>=b?{
...s,x:s.x-(b-a)}:s),q={top:x,spots};x.save(),x.scale(k,k);let{news:news2}=p,there=news2&&news2[side?"back":"on"]+news2.here.filter(n=>n.side!==side&&!n.guest).length;side?fold(q,-1,
PAGE.x,t,there):fold(q,1,PAGE.x+PAGE.w*2-1-(b-a),t,there),x.restore(),write(x,k,q.high);let{note}=p;return{picture:c,p:{...p,w:ONE2,spots,note:note&&side?{...note,x:note.x-(b-a)}:void 0}}}var LOOKS={plain:{colour:"#8d5a34",b:4,tag:"#b99a6c"},carved:{colour:"#c0713c",b:5,tag:"#cb8450"},silver:{colour:"#b4b8c8",b:6,tag:"#c3c7d6"},gold:{colour:"#dca33a",b:7,tag:"#e2b04\
1"}},CORNER=[".ooooo...","ohhhmoo..","ohdddmmoo","ohdmddooo","omddo....","omdo.....","oomo.....",".ooo.....","..o......"],SHELL=[".......mmm.......",".....mmhhhmm.....","....mhohoh\
ohm....","..m.mhohohohm.m..",".mdmmdhohohdmmdm.","mdhdmmdhohdmmdhdm",".mddddmmmmmddddm."],CROWN=[".........h.........","....h...hoh...h....","....oh..ogo..ho....",".....oohhGhhoo..\
...","..mm..oggogggo..mm.",".mddm.oooooooo.mddm","mdhhdmdddddddmdhhdm",".mdddmmmmmmmmmdddm.","...mmoooooooomm...."],RUBY="#d8344a",SAPPHIRE="#3a8fe0",paletteOf=(c,gem)=>{let[d,,m,h]=tones(
c);return{o:c,d,m,h,g:gem,G:gem&&mix(gem,"#ffffff",.5)}},drawn3=(p,rows,x,y,pal,flipX,flipY)=>p.part(t=>rows.forEach((r,j)=>[...r].forEach((q,i)=>pal[q]&&t.put(x+(flipX?r.length-1-
i:i),y+(flipY?rows.length-1-j:j),pal[q]))));function bars(p,x,y,w,h,b,colour3,{grain:grain2,line:line2}){let[a,,d,e]=tones(colour3),W8=w+2*b,H8=h+2*b;p.part(t=>{t.rect(x-b,y-b,W8,H8,
colour3);for(let i=0;i<b;i++){let k=i/(b-1),far=2*(b-i);t.rect(x-b+i,y-b+i,w+far,1,k<.34?e:k<.67?d:colour3),t.rect(x-b+i,y-b+i,1,h+far,k<.34?d:colour3),t.rect(x-b+i,y+h+b-1-i,w+far,
1,k<.34?a:k<.67?colour3:d),t.rect(x+w+b-1-i,y-b+i,1,h+far,k<.34?a:colour3)}if(grain2)for(let i=0;i<W8;i++)i*37%23<5&&(t.put(x-b+i,y-b+2,a),t.put(x-b+i*5%W8,y+h+2,a));line2&&(t.rect(
x-2,y-2,w+4,1,line2),t.rect(x-2,y+h+1,w+4,1,line2),t.rect(x-2,y-2,1,h+4,line2),t.rect(x+w+1,y-2,1,h+4,line2))})}function beads(p,x,y,w,h,b,colour3){let[a,,,e]=tones(colour3),m=Math.
floor(b/2),bead=(u,v)=>{p.rect(u,v,2,2,e),p.put(u+1,v+1,a)};for(let i=2;i<w-3;i+=5)for(let v of[y-m-1,y+h+m-1])bead(x+i,v);for(let i=2;i<h-3;i+=5)for(let u of[x-m-1,x+w+m-1])bead(u,
y+i)}function frame2(p,x,y,w,h,name="plain",b=LOOKS[name].b){let{colour:colour3}=LOOKS[name],rich=Object.keys(LOOKS).indexOf(name),pal=paletteOf(colour3);for(let i=0;i<4;i++)p.rect(
x-b+3+i,y-b+4+i,w+2*b,h+2*b,"#14081a28");if(bars(p,x,y,w,h,b,colour3,{grain:!rich,line:rich>2&&"#8a1f33"}),rich)for(let u of[0,1])for(let v of[0,1])drawn3(p,CORNER,u?x+w+b-8:x-b-1,
v?y+h+b-8:y-b-1,pal,u,v);if(rich>1&&beads(p,x,y,w,h,b,colour3),rich>2){let m=Math.ceil(b/2)+1;for(let[u,v,c]of[[x+w/2-1,y+h+m-3,RUBY],[x-m+1,y+h/2-1,SAPPHIRE],[x+w+m-3,y+h/2-1,SAPPHIRE]])
p.rect(u-1,v-1,4,4,"#6b4310"),p.rect(u,v,2,2,c),p.put(u,v,mix(c,"#ffffff",.65))}let top=rich>2?CROWN:rich>1&&SHELL;top&&drawn3(p,top,Math.round(x+w/2)-(top[0].length>>1),y-b-top.length+
2,paletteOf(colour3,RUBY)),p.rect(x-1,y-1,w+2,h+2,INK)}var SIGNS={heart:[".oo.oo.","ohooooo","ohooooo",".ooooo.","..ooo..","...o..."],star:["...o...","..hoo..","ohhoooo",".ohooo.",
".oo.oo.",".o...o."]},sign=(p,x,y,what2)=>SIGNS[what2]&&drawn3(p,SIGNS[what2],x-3,y-3,what2==="heart"?{o:"#d8344a",h:"#ff9aa6"}:{o:"#f7d35a",h:"#fff6c8"});var COURT="court";var dayOf2=on=>on.split("-").reverse().join("/"),seed=(d,what2="")=>[...`${what2}${d.name}${d.on}`].reduce((n,c)=>Math.imul(n^c.codePointAt(0),16777619)>>>0,2166136261)>>>3,PLACES2=[
"harbour","beach","street","pond","woods","clouds","site","spring","rainforest","moon","cabin","city","cave","desert","meadow"],mascotOf=(d,packs)=>packs.find(p=>p.id===d.mascot)||
packs[seed(d)%packs.length],placeOf=(d,scenes)=>scenes.includes(d.place)?d.place:PLACES2[seed(d,"place")%PLACES2.length],ours=id3=>!id3.includes(":"),wearsOf=pack3=>pack3.wear.map(
w=>w.id).filter(id3=>id3!==COURT&&ours(id3)),pick2=(l,n)=>[...l].sort()[Math.floor(n*l.length)];function anyLook(pack3,dice2=Math.random){let{neck=[],head:head2=[],hand=[]}=pack3.slots||
{},bare2=pack3.wear[0].id,two4=[neck,dice2()<.8||!hand.length?head2:hand].map(l=>l.filter(x=>x!==bare2&&ours(x))),wear=dice2()<.35&&two4.every(l=>l.length)?two4.map(l=>pick2(l,dice2())).
join("+"):pick2(wearsOf(pack3),dice2());return{colour:pick2(pack3.colours.map(c=>c.id),dice2()),wear}}function lookOf2(d,pack3){let n=0,any=anyLook(pack3,()=>seed(d,`look${n++}`)%1e3/
1e3),theirs2=d.mascot===pack3.id;return{colour:theirs2&&pack3.colours.some(c=>c.id===d.colour)?d.colour:any.colour,wear:theirs2&&d.wear&&fits(pack3,d.wear)?d.wear:any.wear}}var kingOf=(d,packs)=>packs.
find(p=>p.id===d.mascot)||packs.find(p=>p.id==="bruno")||packs[0],kingLook=(d,pack3)=>{let theirs2=d.mascot===pack3.id;return{colour:theirs2&&pack3.colours.some(c=>c.id===d.colour)?
d.colour:pack3.colours[0].id,wear:theirs2&&d.wear&&fits(pack3,d.wear)?d.wear:COURT}};var WIDE2=80,TALL2=78,LOW=4,long=c=>c.length<6?`#${[...c.slice(1)].map(k=>k+k).join("")}`:c;function stand2(p,pack3,x,y,{pose:pose2="idle",wear,colour:colour3,dir=-1,centred}={}){pack3.
anims[pose2]||(pose2=[pack3.states.idle].flat(2).find(q=>pack3.anims[q]));let px=pack3.draw(pose2,0,{dir,...pack3.dress(wear||pack3.wear[0].id,colour3||pack3.colours[0]?.id)}),from2=x-
pack3.feet.x;if(centred){let[a,b]=[pack3.W,0];px.forEach((c,i)=>{c&&(a=Math.min(a,i%pack3.W),b=Math.max(b,i%pack3.W))}),from2=Math.round(x-(a+b)/2)}px.forEach((c,i)=>c&&p.put(from2+
i%pack3.W,y-pack3.feet.y+Math.floor(i/pack3.W),long(c)))}function picture3(p,x,y,w,h,scene,floor,cast2){let t=cut(scene,w,h,{feet:h-floor});for(let[pack3,at3,down,look3]of cast2)stand2(
t,pack3,Math.round(at3),h-floor+down+1,look3);p.paste(t,x,y);for(let j=0;j<10;j++)p.rect(x,y+j,1,1,"#ffffff30")}var ASKS=[".kkkkk.","kk...kk",".....kk","....kk.","...kk..","...kk..",
".......","...kk..","...kk.."];function empty(p,x,y,w,h,k=1){p.rect(x,y,w,h,"#e9dcc0");for(let j=0;j<h;j++)for(let i=0;i<w;i++)(i*7+j*3)%11===0&&p.put(x+i,y+j,"#dccba8");let a=x+Math.
round((w-7*k)/2),b=y+Math.round((h-9*k)/2);ASKS.forEach((r,j)=>[...r].forEach((c,i)=>c==="k"&&p.rect(a+i*k,b+j*k,k,k,"#a58c62")))}function painting(p,x,y,w,h,d,packs,b=9){if(frame2(
p,x,y,w,h,"gold",b),!d)return empty(p,x,y,w,h,4);let floor=Math.round(h*.14),king=packs&&kingOf(d,packs),court=packs?["gus","rollo","bruno"].map(id3=>packs.find(q=>q.id===id3)).filter(
q=>q&&q!==king):[],look3={pose:"proud",wear:"court"},at3=[king,court[0],court[1]].map((q,i)=>q&&[q,w/2+[0,-.33,.33][i]*w,[0,3,4][i],i?look3:{...look3,...kingLook(d,q)}]);picture3(p,
x,y,w,h,"throne",floor,at3.filter(Boolean))}function framed2(p,x,y,w,h,d,packs){if(frame2(p,x,y,w,h,d?.frame||"plain"),!d)return empty(p,x,y,w,h,2);let pack3=packs&&mascotOf(d,packs);
picture3(p,x,y,w,h,placeOf(d,SCENES),LOW,pack3?[[pack3,(w-1)/2,0,{...lookOf2(d,pack3),centred:!0}]]:[])}function tag2(p,x,y,w,h,d){plate(p,x,y,w,h,LOOKS[d?.frame||"plain"].tag),sign(
p,x+w-1,y+1,d?.sign)}function plate(p,x,y,w,h,colour3="#cfa24a"){let[a,,d,e]=tones(colour3);if(p.part(t=>{t.rect(x+2,y,w-4,h,colour3),t.rect(x,y+2,w,h-4,colour3),t.rect(x+1,y+1,w-2,
h-2,colour3),t.rect(x+2,y,w-4,1,e),t.rect(x,y+2,1,h-4,d),t.rect(x+2,y+h-1,w-4,1,a),t.rect(x+w-1,y+2,1,h-4,a);for(let j=3;j<h-3;j++)for(let i=3;i<w-3;i++){let k=(i+j*.8)%70;(k<7||k>
10&&k<12)&&t.put(x+i,y+j,mix(colour3,"#fff6d0",.35))}}),!(h<25)){for(let[i,j,n,m]of[[4,4,w-8,1],[4,h-5,w-8,1],[4,4,1,h-8],[w-5,4,1,h-8]])p.rect(x+i,y+j,n,m,a);for(let i of[7,w-9])for(let j of[
7,h-9])p.rect(x+i,y+j,3,3,a),p.put(x+i,y+j,e)}}var HIGH2=366,FLOOR2=HIGH2-58,STAND=FLOOR2+34;var INK5="#4a3a30",SOFT4="#94806a",NAME2="#3a2208",BIG={x:28,y:22,w:236,h:150,b:10},SMALL3={x:9,y:15,right:98,down:117},NINE=9,spreadsOf=n=>1+Math.ceil(Math.max(0,n-NINE)/(2*NINE)),
from=i=>i?1+NINE+(i-1)*2*NINE:0,named=(p,text4,x,y)=>/[^ -\u024f]/.test(text4)?p.small(text4,x,y,{colour:NAME2,align:"center",size:13,most:134}):p.title(text4,x,y,{colour:NAME2,align:"\
center",most:134,lines:1});function*thanksPages({donors,packs,i,says,half,news:news2},t){let p=yield*open2("thanks",t,half,news2),top=PAGE.y+6,names=[],lay=(pic,a,b)=>p.x.drawImage(
pic.onto(make(1,1)[0]),a,b),leads=(d,x,y,w,h,name)=>{names.push(name),d?d.link&&spot2(p,{visit:d.link},x,y,w,h,t("thanks_visit",{name})):spot2(p,{tip:!0},x,y,w,h,`${name} ${t("than\
ks_tip")}`)},nine=(left,n)=>{let pic=new Picture(304,354);for(let k=0;k<NINE&&n+k<=donors.length;k++){let d=donors[n+k],x=SMALL3.x+k%3*SMALL3.right,y=SMALL3.y+Math.floor(k/3)*SMALL3.
down,name=d?d.name||t("thanks_somebody"):t("thanks_you");framed2(pic,x,y,WIDE2,TALL2,d,packs),tag2(pic,x-2,y+TALL2+9,84,13,d),p.small(name,left+x+WIDE2/2,top+y+TALL2+13,{colour:NAME2,
align:"center",size:8.4,most:76}),leads(d,left+x-7,top+y-12,WIDE2+14,TALL2+29,name)}lay(pic,left,top-5)};if(i)nine(LEFT-6,from(i)),nine(RIGHT-3,from(i)+NINE);else{let[d]=donors,pic=new Picture(
292,248),a=LEFT-4,b=top+42,name=d?d.name||t("thanks_somebody"):says.length?"…":t("thanks_free");p.title(t("thanks_title"),LEFT,PAGE.y+30,{colour:INK5}),p.small(t("thanks_about"),
LEFT,PAGE.y+45,{colour:SOFT4,size:9,most:284}),painting(pic,BIG.x,BIG.y,BIG.w,BIG.h,d,packs,BIG.b),plate(pic,66,196,160,40,"#d9a33c"),lay(pic,a,b),named(p,name,a+146,b+216),p.small(
d?[t("thanks_first"),d.on&&dayOf2(d.on)].filter(Boolean).join(" · "):says.length?"":t("thanks_first_free"),a+146,b+228,{colour:"#5a3508",align:"center",size:8}),(d||!says.length)&&
leads(d,a+BIG.x-BIG.b,b+BIG.y-BIG.b,BIG.w+2*BIG.b,224,name),says.forEach((s,k)=>p.small(s,LEFT+142,b+254+k*12,{colour:SOFT4,align:"center",size:9,most:284})),d&&nine(RIGHT-3,1)}return numbers(
p,i*2+1),turn(p,[i>0,i<spreadsOf(donors.length)-1],t,news2),ribbon(p,"#c98a2b"),p.names=names,p}var PAGE2={left:26,y:58,w:329,h:362},MID3=PAGE2.left+PAGE2.w,COVER={x:16,y:22,w:332,h:404},HALF=BOOK.wide/2,OUT2=44,EYE=1900,PAPER3="#f6ead0",LEATHER2="#7d4030",SINGLE={x:PAGE2.left,
y:PAGE2.y,w:ONE2-2*PAGE2.left-26,h:PAGE2.h},soft2=q=>q*q*(3-2*q),within=q=>Math.max(0,Math.min(1,q)),roomOf=one3=>({x:one3?400:40,y:60});function leaf(x,k,to,near,far,front2,back,dark,rim=0){
let n=Math.round(to.w),cols=[new Map,new Map],mid=to.y+to.h/2,a=0,z=0,was=0;for(let i=0;i<n;i++){let turn2=near+(far-near)*((i+.5)/n);a+=Math.cos(turn2),z+=Math.sin(turn2);let big=EYE/
(EYE-z),is=a*big,l=cols[z<-.01||turn2>1.5*Math.PI?0:1];for(let c=Math.floor(Math.min(was,is));c<Math.max(was,is);c++)l.get(c)?.z>z||l.set(c,{z,i,big,up:is>was,dim:dark*(1-Math.abs(
Math.cos(turn2))**1.5)});was=is}return cols.map(l=>()=>{for(let[c,{z:z2,i,big,up,dim:dim2}]of l){let tall=Math.round(to.h*big),left=(to.x+c)*k,top=Math.round(mid-tall/2-z2*.03)*k,f=up?
front2:back,at3=(i+.5)/n;if(f){let col=Math.floor(at3*f.w),s2=f.k||k;x.drawImage(f.im,(f.x+(up?col:f.w-1-col))*s2,f.y*s2,s2,f.h*s2,left,top,k,tall*k)}else{x.fillStyle=i<n-rim?PAPER3:
LEATHER2,x.fillRect(left,top,k,tall*k),x.fillStyle=LEATHER2;for(let y of rim?[top,top+(tall-rim)*k]:[])x.fillRect(left,y,k,rim*k)}let s=up?dim2:dim2*.6;s>.02&&(x.fillStyle=`rgba(58\
,34,16,${s})`,x.fillRect(left,top,k,tall*k)),i>n-2&&(x.fillStyle=rim?DARK:"#c5aa7c",x.fillRect(left,top,k,tall*k))}})}var bent2=(q,dir,all)=>{let[near,far]=[soft2(within((q-.16)/.84)),
soft2(within(q/.86))].map(v=>(dir>0?v:1-v)*all);return[near,far]},only=(x,k,a,b,w,h,draw2)=>{x.save(),x.beginPath(),x.rect(a*k,b*k,w*k,h*k),x.clip(),draw2(),x.restore()},shade=(x,k,from2,dir,page,wide2,up)=>{
let n=Math.round(Math.min(page.w,page.w*(wide2+.3*up)));for(let i=0;i<n;i++)x.fillStyle=`rgba(60,36,16,${.34*up*Math.min(1,(n-i)/70)})`,x.fillRect((dir>0?from2+i:from2-1-i)*k,page.
y*k,k,page.h*k)};function turnPage(x,k,a,b,q,dir){let[A,B]=dir>0?[a,b]:[b,a],[near,far]=bent2(q,dir,Math.PI),f=(near+far)/2,right={x:MID3,y:PAGE2.y,w:PAGE2.w,h:PAGE2.h},left={...right,
x:PAGE2.left},[,sheet5]=leaf(x,k,right,near,far,{im:A,...right},{im:B,...left},.34);x.drawImage(b,0,0),only(x,k,left.x,left.y,left.w,left.h,()=>x.drawImage(A,0,0)),only(x,k,right.x,
right.y,right.w,right.h,()=>x.drawImage(B,0,0)),shade(x,k,MID3,Math.cos(f)>0?1:-1,right,Math.abs(Math.cos(f)),Math.sin(f)),only(x,k,MID3-14,PAGE2.y-1,9,PAGE2.h,()=>x.drawImage(b,0,
0)),sheet5()}function turnOne(x,k,a,b,q,dir){let[over4,below]=dir>0?[a,b]:[b,a],[near,far]=bent2(q,dir,BENT),[behind2,before2]=leaf(x,k,SINGLE,near,far,{im:over4,...SINGLE},null,.34),
f=(near+far)/2;x.drawImage(b,0,0),only(x,k,SINGLE.x,SINGLE.y,SINGLE.w,SINGLE.h,()=>x.drawImage(below,0,0)),f<Math.PI&&shade(x,k,SINGLE.x,1,SINGLE,Math.max(0,Math.cos(f)),Math.sin(f)),
behind2(),before2()}var between2=(q,x,wide2,a,r)=>{let at3=(m,n)=>Math.round(m+(n-m)*within(q*2.5));return{x,y:at3(BOOK.h/2+(COVER.y-a.h/2)*r,BOOK.y),w:at3(COVER.w*r,wide2),h:at3(COVER.
h*r,BOOK.tall)}},comeOut=(x,k,b,q,over4,from2)=>{let out=Math.round(OUT2*(1-Math.max(0,(q-.7)/.3)));out>=OUT2||(only(x,k,from2,BOOK.y,OUT2,BOOK.tall,()=>x.drawImage(b,(over4-out)*k,
0)),only(x,k,-OUT2,0,BOOK.w,BOOK.y-1,()=>x.drawImage(b,over4*k,out*k)))};function swingOpen(x,k,a,b,q){let over4=-Math.round((1-soft2(q))*(HALF/2)),mid=MID3+over4,left=q<.5?0:3,[,cover2]=leaf(
x,k,between2(q,mid,HALF,a,a.k/k),q*Math.PI,q*Math.PI,{...a,...COVER},{im:b,x:BOOK.x,y:BOOK.y,w:HALF,h:BOOK.tall},.4,7);comeOut(x,k,b,q,over4,mid+HALF),only(x,k,mid-left,BOOK.y-1,HALF+
1+left,BOOK.tall+20,()=>x.drawImage(b,over4*k,0)),cover2()}function swingOne(x,k,a,b,q){let at3=PAGE2.left,wide2=ONE2-(BOOK.w-BOOK.wide)+BOOK.x-at3,from2=Math.round((ONE2-COVER.w*a.
k/k)/2)-at3,over4=Math.round((1-soft2(within(q*2.5)))*from2),f=q*BENT,[behind2,before2]=leaf(x,k,between2(q,at3+over4,wide2,a,a.k/k),f,f,{...a,...COVER},null,.4,8);comeOut(x,k,b,q,
over4,at3+over4+wide2),only(x,k,at3+over4,BOOK.y-1,wide2,BOOK.tall+20,()=>x.drawImage(b,over4*k,0)),behind2(),before2()}var RATE=48e3;var LOUD2=.14;function begins(l){let span=RATE/2,each=Array.from({length:Math.floor(l[0].length/span)},(_,i2)=>Math.sqrt(l[0].subarray(i2*span,(i2+1)*span).reduce((a,v)=>a+v*v,0)/span)),i=each.findIndex(
(_,k)=>k+4<=each.length&&each.slice(k,k+4).every(v=>v>LOUD2/5));return Math.max(0,i)/2}var two3=n=>String(n).padStart(2,"0"),dayKey=t=>{let d=new Date(t);return`${d.getFullYear()}-${two3(d.getMonth()+1)}-${two3(d.getDate())}`},EVERY2=5,MOST3=5,spelled=(m,t)=>m<60?t("\
minutes",{n:m}):t("book_hours",{h:Math.floor(m/60),m:two3(m%60)}),known=save=>Object.fromEntries(Object.entries(save.pets||{}).map(([id3,p])=>[id3,{eggs:[...p.secrets||[]],level:levelOf(
p.xp||0),wear:Object.keys(p.bought||{}).filter(k=>k.startsWith("wear:")),foods:Object.keys(p.n||{}).filter(k=>k.startsWith("feed:")&&p.n[k]>0)}]));function news(was,now2,{pack:pack3,
nameOf:nameOf2,t}){let out=[];for(let[id3,q]of Object.entries(now2)){let old=was[id3],p=pack3(id3);if(!old||!p)continue;let name=nameOf2(id3);for(let e of q.eggs){let s=!old.eggs.includes(
e)&&p.secrets.find(x=>x.id===e);s&&out.push(["egg",t("book_found",{name,egg:s.name})])}q.level>old.level&&out.push(["star",t("book_level",{name,n:q.level})]);for(let f of q.foods){
let x=!old.foods.includes(f)&&p.foods.find(y=>`feed:${y.id}`===f);x&&out.push(["heart",t("book_tried",{name,food:low(x.name)})])}}return out}var dressed2=(was,now2)=>Object.entries(
now2).flatMap(([id3,q])=>was[id3]?q.wear.filter(k=>!was[id3].wear.includes(k)).map(k=>[id3,k.slice(5)]):[]);function createDiary({store,t,days,write:write2,now:now2=Date.now}){let was=known(
store.save),timer=0,sum={secs:0,eggs:0,scenes:0},day2="",seen=new WeakSet,keep=()=>{let minutes=Math.floor(sum.secs/60),had=days()[day2]||{},more={...minutes&&{together:(had.together||
0)+minutes},...sum.eggs&&{eggs:(had.eggs||0)+sum.eggs},...sum.scenes&&{scenes:(had.scenes||0)+sum.scenes}};sum={secs:sum.secs-minutes*60,eggs:0,scenes:0},Object.keys(more).length&&
write2(day2,more)},look3=()=>{timer=0;let is=known(store.save),l=news(was,is,{pack:id3=>store.pack(id3),nameOf:id3=>store.nameOf(id3),t}),wear=dressed2(was,is);if(was=is,wear.length){
let k=dayKey(now2());write2(k,{wear:[...days()[k]?.wear||[],...wear]})}if(!l.length)return;let day3=dayKey(now2()),before2=days()[day3]?.lines||[],fresh=l.filter(([,x])=>!before2.some(
([,y])=>y===x)),all=[...before2,...fresh],few2=all.length>MOST3?[...all.filter(x=>x[0]==="egg"),...all.filter(x=>x[0]!=="egg")].slice(0,MOST3):all;fresh.length&&write2(day3,{lines:all.
filter(x=>few2.includes(x))})},away=store.subscribe(()=>{timer||=setTimeout(look3,500)});return{look:look3,tick(idle,world){if(!world?.pets.length||idle>=60)return;let today=dayKey(
now2());today!==day2&&(day2&&keep(),day2=today),sum.secs++;for(let{run:run2,kind}of goings(world))seen.has(run2)||(seen.add(run2),sum[kind==="egg"?"eggs":"scenes"]++);sum.secs>=EVERY2*
60&&keep()},keep,stop(){away(),clearTimeout(timer)},worked(minutes){let day3=dayKey(now2());write2(day3,{minutes:(days()[day3]?.minutes||0)+minutes})}}}var SHORT=5,LONG3=11,STORIES=3,LOOKS2=3,monthOf=day2=>day2.slice(0,7),lastOf=month2=>{let[y,m]=month2.split("-").map(Number);return`${month2}-${new Date(y,m,0).getDate()}`},monthsOf=(moments,dayKey2,now2)=>[
...new Set(moments.filter(m=>!m.waits).map(m=>monthOf(dayKey2(m.at))))].filter(x=>dayKey2(now2)>=lastOf(x)).sort(),worth2=m=>({egg:3,together:2,season:1,everyday:0})[m.kind]+Math.min(
5,m.who.length)*.6+(m.first?2:0)+(m.said?.3:0)+(m.clothes||Number.isFinite(m.pic)?1:0),best=moments=>[...moments].sort((a,b)=>worth2(b)-worth2(a)||b.at-a.at);function others(l,lead2,n){
let out=[lead2];for(let good of[m=>out.every(x=>x.of!==m.of&&x.by!==m.by),m=>out.every(x=>x.of!==m.of||x.by!==m.by)])for(let m of l)out.length<=n&&!out.includes(m)&&good(m)&&out.push(
m);return out.slice(1)}function few(lines2,n,any){let kinds=["egg","heart","star","time"].map(k=>lines2.filter(l=>l[0]===k)).filter(l=>l.length),out=[];for(;out.length<n&&kinds.some(
l=>l.length);)for(let l of kinds)l.length&&out.length<n&&out.push(...l.splice(Math.floor(any()*l.length),1));return out.sort((a,b)=>a[1]<b[1]?-1:1)}function issueOf({month:month2,book:book2,
dayKey:dayKey2,now:now2}){let kept=book2.moments.filter(m=>!m.waits&&monthOf(dayKey2(m.at))===month2),l=best(kept),lead2=l.find(m=>m.id===book2.days[`${month2}-01`]?.lead)||l[0];if(!lead2)
return null;let any=dice([...month2].reduce((n,c)=>n*31+c.charCodeAt(0),7)),days=Object.entries(book2.days).filter(([k])=>monthOf(k)===month2).sort(([a],[b])=>a<b?-1:1),stories=others(
l,lead2,STORIES),told2=days.flatMap(([k,v])=>(v.lines||[]).map(([icon2,text4])=>[icon2,k,text4])),room3=stories.length?SHORT:LONG3,short4=few(told2,room3,any),sum=k=>days.reduce((n,[
,v])=>n+(v[k]||0),0),fresh=days.flatMap(([,v])=>v.wear||[]).reverse(),wear=[...fresh.filter((x,i)=>fresh.findIndex(y=>y[0]===x[0])===i),...fresh].filter((x,i,a)=>a.indexOf(x)===i),
often=new Map;for(let m of kept)for(let id3 of m.who)often.set(id3,(often.get(id3)||0)+1);let found2=told2.filter(x=>x[0]==="egg").length;return{nr:monthsOf(book2.moments,dayKey2,now2).
indexOf(month2)+1,lead:lead2,best:others(l,lead2,4),stories,short:short4,rest:told2.length-short4.length,wear:wear.slice(0,LOOKS2),looks:fresh.length,stars:[...often].sort((a,b)=>b[1]-
a[1]).slice(0,3),sums:{together:sum("together"),minutes:sum("minutes"),eggs:Math.max(sum("eggs"),found2,kept.filter(m=>m.kind==="egg").length),found:found2,scenes:sum("scenes"),levels:told2.
filter(x=>x[0]==="star").length,pictures:kept.length},any}}var BIRD2="bird",W7=30,H7=24,FEET2=17,INK6="#17131f",BLUE2={"#fff0a0":"#d3f3ff","#ffd04f":"#79c8f5","#e09a2b":"#3c83c4","#f3ba41":"#5aa7e4","#906426":"#2b5a92"},BOX3=["...rkk...","\
kkkkkkkkk","kllkccccK","kwlkbbbbk","kllkbbbbk","kkkkkkkkk"],KEY2={k:INK6,K:INK6,r:"#ff5f6d",l:"#9fdcff",w:"#ffffff",c:"#8d87ab",b:"#6b6588"};function draw(pack3,f,{fly=!1,up=0}={}){
let from2=pack3.draw("bird",f,{colour:"brown",fly,shadow:!1}),px=Array(W7*H7).fill(null),put2=(x,y,c)=>{x>=0&&x<W7&&y>=0&&y<H7&&(px[y*W7+x]=c)},has2=[];from2.forEach((c,i)=>c&&has2.
push([i%pack3.W,Math.floor(i/pack3.W),c]));let left=Math.min(...has2.map(h=>h[0])),low2=Math.max(...has2.map(h=>h[1])),x0=FEET2-8,y0=H7-1-low2;for(let[x,y,c]of has2)put2(x0+x-left,
y0+y,BLUE2[c]||c);let cx=x0+Math.round(lerp(0,-6,up)),cy=Math.round(lerp(H7-6,H7-12,up)),neck=H7-(fly?9:7);if(up<1)for(let[a,b]of[[1,4],[8,9]])for(let y=neck;y<cy;y++)put2(Math.round(
lerp(x0+b,cx+a,(y-neck)/Math.max(1,cy-neck))),y,"#d8475c");return BOX3.forEach((row2,y)=>[...row2].forEach((c,x)=>KEY2[c]&&put2(cx+x,cy+y,KEY2[c]))),px}function perch({x,y,half,high,
x0,x1,top,u}){let side=x-x0>x1-x?-1:1,at3=x+side*(half+58*u);return{x:Math.max(x0+24*u,Math.min(x1-24*u,at3)),y:Math.max(top+(H7+6)*u,y-high-6*u),side}}var Reporter=class{constructor(w,top){
Object.assign(this,{w,top,dir:-1,up:0,fly:!0}),this.pack=w.packs.find(p=>p.id==="bruno"),this.u=w.unit,this.el=el("canvas","pxm-extra pxm-top pxm-snap",w.layer),this.el.style.width=
W7*this.u+"px",this.el.style.transformOrigin="50% 100%"}get high(){return 14*this.u}show(t){let f=Math.floor(t/1e3*30)%60,up=Math.round(this.up*4)/4,key=[f,this.fly,up].join();key!==
this.last&&(this.last=key,paint(this.el,W7,H7,draw(this.pack,f,{fly:this.fly,up})));let bob=this.fly?2*this.u*Math.sin(t/260):0;this.el.style.transform=`translate(${crisp(this.x-(FEET2+
.5)*this.u)}px,${crisp(this.y-H7*this.u+bob)}px)`+(this.dir>0?" scaleX(-1)":""),this.el.style.transformOrigin=`${(FEET2+.5)/W7*100}% 100%`}face(){let x=this.look?.();x!=null&&Math.
abs(x-this.x)>6*this.u&&(this.dir=x>this.x?1:-1)}over(ms,fn=()=>{}){let from2=performance.now();return new Promise((ok,no)=>{let step2=()=>{if(this.w.gone||!this.el.isConnected)return no(
new Error("gone"));let t=performance.now(),k=ms?Math.min(1,(t-from2)/ms):0,end=fn(k,t);if(!this.off&&!this.holds&&this.face(),this.show(t),k===1||!ms&&end)return ok();requestAnimationFrame(
step2)};step2()})}async to(x,y,ms,high=12){let[a,b]=[this.x,this.y];this.fly=this.off=!0,Math.abs(x-a)>4&&(this.dir=x>a?1:-1),this.w.sounds.effect("flap",{x,loud:.3}),await this.over(
ms,t=>{let k=ease(t);this.x=lerp(a,x,k),this.y=lerp(b,y,k)-high*this.u*hill(t),t>.75&&(this.off=!1)})}async come(p,all=[p],look3=()=>p.x){let{u}=this,top=this.top(p.x,p.y),x0=Math.
min(...all.map(q=>q.x-q.half)),x1=Math.max(...all.map(q=>q.x+q.half)),high=Math.max(...all.map(q=>p.y-q.y+q.high)),at3=this.at=perch({x:(x0+x1)/2,y:p.y,half:(x1-x0)/2,high,x0:p.view.
x0,x1:p.view.x1,top,u});this.x=at3.x+at3.side*90*u,this.y=top-4*u,this.look=look3,await this.to(at3.x,at3.y,1300,-8)}async click(ready2=()=>!0,goes=()=>!0){await this.over(320,t=>this.
up=t),await this.over(260),await this.over(0,ready2),goes()&&await this.flash(),await this.over(320,t=>this.up=1-t)}async flash(){this.holds=!0;let{u,w}=this,[{w:n,h,px}]=LIGHTS,light=el(
"canvas","pxm-extra pxm-front pxm-snap",w.layer),show3=l=>paint(light,n,h,l);show3(px),light.style.width=n*u+"px",light.style.transform=`translate(${crisp(this.x+this.dir*14*u-n/2*
u)}px,${crisp(this.y-9*u-h/2*u)}px)`,shine(light,show3,()=>light.remove()),w.sounds.effect("camera",{x:this.x}),await this.over(420),this.holds=!1}async land(y){await this.to(this.
x,y,700,0),this.fly=!1}async leave(){this.look=null;let side=this.at.side,top=this.top(this.x,this.y);await this.to(this.x+side*110*this.u,top-4*this.u,1200,-10)}gone(){this.el.remove()}};function share2(moments,wide2){let out=[];for(let l=[...moments];l.length||!out.length;){let[big,...rest2]=l,n=rest2.length?wide2(rest2[0])?rest2[1]&&!wide2(rest2[1])?2:1:[...rest2.
slice(0,3),null].findIndex(m=>!m||wide2(m)):0;out.push([big,...rest2.slice(0,n)].filter(Boolean)),l=rest2.slice(n)}return out}var POCKETS=6,widthOf=m=>m.box[2]-m.box[0],wideAsPhoto=m=>widthOf(m)>94,wideAsCard=m=>widthOf(m)>112;function daysOf({moments,days},dayKey2,now2=0){let all=new Map;for(let[k,v]of Object.
entries(days))(v.note||v.minutes||v.lines?.length)&&all.set(k,[]);for(let m of moments){let k=dayKey2(m.at);all.set(k,[...all.get(k)||[],m])}let out=[...all].sort(([a],[b])=>a<b?-1:
1).flatMap(([day2,l])=>share2(l.sort((a,b)=>a.at-b.at),wideAsPhoto).map(m=>({day:day2,moments:m}))),papers=monthsOf(moments,dayKey2,now2);return papers.forEach((day2,n)=>{let at3=out.
findLastIndex(x=>x.day.slice(0,7)<=day2),fresh=n===papers.length-1&&!days[`${day2}-01`]?.read;out.splice(at3+1,0,{day:day2,paper:!0,fresh,moments:[]})}),out}function fill2(cards,wide2=wideAsCard){
let left=[...cards],pages=[[]],at3=0;for(;left.length;){at3===POCKETS&&(pages.push([]),at3=0);let i=at3%3===2?left.findIndex(m2=>!wide2(m2)):0,[m=null]=i<0?[]:left.splice(i,1);pages.
at(-1).push(m),at3+=m&&wide2(m)?2:1}for(;at3++<POCKETS;)pages.at(-1).push(null);return pages}function cardsOf(moments,id3,eggs){let first=new Map;for(let m of moments)m.kind==="egg"&&
m.by===id3&&!first.has(m.of)&&first.set(m.of,m);let slots=eggs.map((egg2,i)=>({egg:egg2,nr:i+1,m:first.get(egg2.id)})),got=slots.filter(s=>s.m).length,others2=moments.filter(m=>m.who.
includes(id3)&&!(m.kind==="egg"&&m.by===id3&&first.get(m.of)===m)),rest2=fill2(others2.reverse()),own=fill2(slots,s=>!!s.m&&wideAsCard(s.m)),none2=Array(POCKETS).fill(null),out=[];
for(let i=0;i<Math.max(own.length,rest2.length);i++)out.push({eggs:own[i]||none2,rest:rest2[i]||none2,got,more:others2.length});return out}function newsOf({days,kept,crew,stories=[]}){
let l=stories.flatMap(({sides,seen},i)=>sides.flatMap((side,n)=>n<seen?[]:[{tab:"stories",i,side,id:`story ${i} ${n+1}`}]));days.forEach(({moments,day:day2,fresh},i)=>{fresh&&l.push(
{tab:"days",i,side:0,id:day2,paper:day2}),moments.forEach((m,n)=>(m.diary||m.waits)&&l.push({tab:"days",i,side:n?1:0,id:m.id}))});for(let[who2,eggs]of crew)kept.some(m=>m.fresh&&m.
who.includes(who2))&&cardsOf(kept,who2,eggs).forEach((page,i)=>[page.eggs.map(s=>s?.m),page.rest].forEach((cards,side)=>{for(let m of cards)m?.fresh&&l.push({tab:"cards",who:who2,i,
side,id:m.id,guest:m.by!==who2})}));return l}var ALIKE=3;function leaving(moments,most,not){let mine=moments.filter(m=>m.auto&&!m.waits&&!m.first&&!m.story),alike=new Map,out=new Set;
for(let m of mine){if(!m.of)continue;let key=JSON.stringify(m.kind==="egg"?[m.by,m.of]:[m.of,...[...m.who].sort()]);alike.set(key,[...alike.get(key)||[],m])}for(let l of alike.values())
for(let m of l.slice(0,-ALIKE))out.add(m);for(let m of mine){if(moments.length-out.size<most)break;m.id!==not&&out.add(m)}return[...out]}var CACHED=40,WAITING=20,THUMBS=10,TURNS=560,OPENS=700,RISES=260,FINDERS=["cobble","bruno","gus","moby","rollo","brick","nimbo","nook","noodle","mop","dunk","lump"],lights=({lit,w,
h},k)=>lit&&{"--lit":`${lit[0]*k}px ${lit[1]*k}px / ${(w-lit[0]-lit[2])*k}px ${(h-lit[1]-lit[3])*k}px`},TABS2=["days","cards","stories","thanks"],calm=()=>matchMedia("(prefers-redu\
ced-motion: reduce)").matches,COLOURS={gus:"#f2a23c",rollo:"#6cc24a",bruno:"#a8683c",cobble:"#e0662f",moby:"#4a6cf0",brick:"#d9775a",nimbo:"#6f7fe8",nook:"#8d8f99",dunk:"#2f8a5c",mop:"\
#d8743c",lump:"#c9425a",noodle:"#e0a35c"},MORE=["#d98aa8","#5fae9a","#b08ad9","#c9a24a"],image=src=>new Promise((ok,no)=>{let i=new Image;i.onload=()=>ok(i),i.onerror=no,i.src=src}),
MAIL=["postcard","airmail"];function createAlbum({React,store,desktop,moments,shares,thanks,ours:ours2=[],called=()=>"",news:news2=!1,stills,copies=!0,keeping=()=>store.settings.keeping,
later:later2,cached=CACHED,t,room:room3,changed:changed2=()=>{}}){let h=React?.createElement,takerOf=(id3,first)=>id3===BIRD2?t(first?"shot_Bird":"shot_bird"):store.nameOf(id3),book2={
moments:[],days:{}},view=null,says="",place3=null,tell=()=>{},films=new Map,edits=0,refresh=async()=>{let n=edits,b=await desktop.book();!b||n!==edits||(book2=b,changed2())},loaded=refresh();
async function drawn4(id3){if(!films.has(id3)){let f=desktop.film(id3).then(async x=>{if(!x)return x;let cuts=await Promise.all(x.cuts.map(image));return x.dark?.forEach((k,i)=>k&&
(cuts[i].dark=k)),x.on?.forEach((k,i)=>cuts[i].on=k),{...x,cuts}});f.catch(()=>films.delete(id3)),films.set(id3,f),films.size>cached&&films.delete(films.keys().next().value)}return films.
get(id3).catch(()=>null)}let loadedThings=f=>f.things||=Promise.all(f.poses.things.map(image));async function film(id3){let f=await drawn4(id3),{clothes}=book2.moments.find(m=>m.id===
id3)||{};if(!clothes||!canDress(f))return f;let key=JSON.stringify(clothes);return f.worn?.key!==key&&(f.worn={key,film:clothes_exports.dressed(f,clothes,await loadedThings(f),store.
pack)}),f.worn.film}let canDress=f=>!!f?.poses&&f.poses.frames.flat().every(p=>!p.pet||store.pack(p.pet)),kept=()=>book2.moments.filter(m=>!m.waits),stillOf=(m,f)=>Math.min(f.cuts.
length-1,m.pic??f.still),writeDay=(day2,value2)=>{edits++,book2={...book2,days:{...book2.days,[day2]:{note:"",lines:[],minutes:0,...book2.days[day2],...value2}}},desktop.say("book",
"day",day2,value2)},change2=(id3,x)=>{let value2=Object.keys(x).every(k=>["fresh","diary"].includes(k))?x:{...x,auto:!1};edits++,book2={...book2,moments:book2.moments.map(m=>m.id===
id3?{...m,...value2}:m)},desktop.say("book","change",id3,value2)},stamped=id3=>{let p=store.pack(id3);return p&&pose(p,"idle",0,void 0,[0,80,48])},narrow=()=>{let both2=sizeOf2(BOOK.
w,BOOK.h);return sizeOf2(ONE2,BOOK.h)>both2||room3().w<BOOK.w*both2},placeOf2=scene=>{let[what2,id3]=scene.split(":");return id3?t("book_room",{name:store.nameOf(id3)}):t(`back_${what2}`)},
{hash:hash2}=airmail_exports,visitOf=r=>{let pack3=ours2.find(p=>p.id===r.by),was=r.poses&&clothes_exports.worn(r).get(r.by);return pack3&&{pack:pack3.id,colour:was?.[1]||store.save.
pets[pack3.id]?.colour||"",wear:r.clothes?.[pack3.id]||was?.[0]||"",scene:lookOf(r).scene,of:called(),nr:hash2(String(r.at))}},outfit=(r,as)=>{let visit=as==="airmail"?visitOf(r):null;
return{t,face:MAIL.includes(as)?stamped(r.by):null,visit,title:visit?t("mailTitle"):"",from:visit?.of?whose(visit.of,store.pack(visit.pack).name):""}},formOf=(r,as)=>as==="airmail"&&
!visitOf(r)?"postcard":as,lay=(r,as,low2,issue)=>layOut(r,formOf(r,as),{...outfit(r,as),low:low2,issue}),whenOf=r=>`${longDate(r.at)}, ${new Date(r.at).toTimeString().slice(0,5)}`;
function drawCover(){let l=kept(),asks2=book2.moments.length,eggs=l.filter(m=>m.kind==="egg").length,none2=asks2?t(asks2>1?"book_new_n":"book_new_1",{n:asks2}):t("book_empty"),all=store.
met.map(id3=>store.pack(id3)).filter(Boolean);return cover({name:t("book_name"),count:l.length?l.length===1?t("book_count_1"):t("book_count",{n:l.length,eggs}):none2,since:l.length?
t("book_since",{day:longDate(Math.min(...l.map(m=>m.at)))}):t("book_hint"),crew:{view(w,hi){let l2=all.map(p=>pose(p,"idle",0,store.wears(p))).sort((a,b)=>b.height-a.height),rows=Math.
max(l2.length>2?2:1,Math.ceil(l2.length/5)),each=Math.ceil(l2.length/rows),deep3=rows>1?Math.min(42,42/(rows-1)):0,feet=hi-(rows>1?48:28),c=backdrop({w,h:hi,feet,scene:"meadow",season:seasonAt(
new Date)}),x=c.getContext("2d");for(let r=0;r<rows;r++){let row2=l2.slice(r*each,(r+1)*each),y=hi-14-Math.round((rows-1-r)*deep3)-(rows>1?0:14),gap=(w-row2.reduce((n,q)=>n+q.width,
0))/(row2.length+1),a=gap+(rows>1?r%2?6:-6:0);for(let q of row2){let left=Math.round(a);x.fillStyle="#2b243333",x.fillRect(left+Math.round(q.width*.14),y-1,Math.round(q.width*.72),
2),x.drawImage(q,left,y-q.height),a+=q.width+gap}}return c}}},t)}let spreads=()=>{let l=daysOf(book2,dayKey,news2?Date.now():0);return l.length?l:[{day:dayKey(Date.now()),moments:[]}]},
told2=()=>(store.story?maps(store.story):[]).map(({id:id3,parts:parts2,end,seen:seen2=0})=>({id:id3,seen:seen2,parts:[...parts2,...end?[end]:[]]})).filter(m=>m.parts.length),partOf=(n,day2)=>kept().
findLast(m=>m.story===n&&dayKey(m.at)===day2),titleOf=(id3,n)=>t(id3!=="map"&&(n===1||n>5)?`story_${id3}_${n}`:`story_${n}`);function drawStories(v){let all=told2();if(!all.length)
return null;let at3=v.i??all.findIndex(m=>m.seen<m.parts.length),i=at3<0||at3>=all.length?all.length-1:at3,{id:id3,parts:l}=all[i],n=l.length,{by}=l[n-1],shown=seenOn(v,`stories ${i}`),
news3=newIn({tab:"stories",i}),own=!i&&n<5&&l.findIndex(p=>p.by===by)===n-1&&FINDERS.includes(by);return v.i=i,drawnBy(storyPages({id:id3,turns:[i>0,i<all.length-1],parts:l.map((p,k)=>{
let pack3=k<5&&(store.pack(p.by)||store.pack(store.met[0])),m=partOf(k+1,p.day),name=`story ${i} ${k+1}`;return{day:short4(p.day),...pack3&&{pack:pack3,wear:store.wears(pack3)},take:m?.
id,name:m?.name,fresh:news3.here.some(x=>x.id===name)||shown.has(name)}}),pieces:5,words:{map:t(`story_${id3}`),title:titleOf(id3,n),lines:t(`story_text_${own?by:i?`${id3}_${n}`:n}`,
{name:store.nameOf(by)}).split("|"),count:t("story_count",{n,all:5}),scribble:t("story_scribble")},half:narrow(),news:news3},t))}let newIn=at3=>{let l=newsOf({days:spreads(),kept:kept(),
crew:store.met.map(id3=>store.pack(id3)).filter(Boolean).map(p=>[p.id,p.secrets]),stories:told2().map(({id:id3,parts:parts2,seen:seen2})=>({sides:sidesOf(id3).slice(0,parts2.length),
seen:seen2}))}),here=x=>at3&&x.tab===at3.tab&&x.i===at3.i&&(x.tab!=="cards"||x.who===at3.who),far=l.filter(x=>!here(x)&&!x.guest),mine2=far.filter(x=>at3&&x.tab===at3.tab&&(x.tab!==
"cards"||x.who===at3.who));return{tabs:TABS2.filter(k=>(k!=="thanks"||thanks)&&(k!=="stories"||told2().length)),all:l,here:l.filter(here),days:far.filter(x=>x.tab==="days").length,
cards:far.filter(x=>x.tab==="cards").length,stories:far.filter(x=>x.tab==="stories").length,of:id3=>far.filter(x=>x.who===id3).length,back:mine2.filter(x=>x.i<at3.i).length,on:mine2.
filter(x=>x.i>at3.i).length}},seenOn=(v,key)=>(v.page0!==key&&Object.assign(v,{page0:key,shown:new Set}),v.shown),see=(v,{here},side)=>{let now2=here.filter(x=>side===void 0||x.side===
side),any=!1;for(let x of now2){if(here.splice(here.indexOf(x),1),x.tab==="stories"){v.shown.add(x.id),store.readStory(x.i),any=!0;continue}if(x.paper){v.shown.add(x.id),writeDay(`${x.
paper}-01`,{read:!0}),any=!0;continue}let m=book2.moments.find(q=>q.id===x.id),what2=x.tab==="days"?"diary":"fresh";v.shown.add(x.id),m?.[what2]&&change2(x.id,{[what2]:!1}),any=!0}
any&&changed2()};async function drawDays(v){let all=spreads(),i=Math.max(0,Math.min(all.length-1,v.i??all.findIndex(x=>x.day===all.at(-1).day))),{day:day2,moments:l}=all[i],at3=new Date(
`${day2}T12:00`),kept2=book2.days[day2],first=!all[i-1]||all[i-1].day!==day2,shown=seenOn(v,`days ${i}`),stuck=[];if(all[i].paper)return drawPapers(v,all,i,shown);for(let[n,m]of l.
entries()){let f=await film(m.id);if(!f)continue;await pause?.();let cut2=f.cuts[stillOf(m,f)];stuck.push({id:m.id,name:m.name,waits:m.waits,fresh:m.diary||shown.has(m.id),wide:wideAsPhoto(
m),laid:lay(m,"photo",!0),cut:cut2,card:n===2&&{laid:lay(m,"card"),cut:cut2}})}await pause?.();let often=l.map(m=>m.by).sort((a,b)=>l.filter(m=>m.by===b).length-l.filter(m=>m.by===
a).length)[0],pack3=store.pack(often||store.met[0]);return v.i=i,v.day=day2,v.note=kept2?.note||"",v.first=first,drawnBy(dayPages({at:at3,under:`${longDate(at3)}, ${t(`in_${seasonAt(
at3)}`)}`,page:i*2+1,half:narrow(),season:seasonAt(at3),feet:often,moments:stuck,lines:first?[...kept2?.lines||[],...kept2?.minutes?[["time",t("book_worked",{time:spelled(kept2.minutes,
t)})]]:[]]:[],sits:pack3&&pose(pack3,"idle",4,store.wears(pack3)),first,turns:[i>0,i<all.length-1],news:newIn({tab:"days",i})},t))}let monthName=month2=>monthYear(`${month2}-15T12:\
00`),some4=(key,n,o)=>t(n===1?`${key}_1`:key,{n,...o}),short4=day2=>`${day2.slice(8)}/${day2.slice(5,7)}`,issueFor=async(month2,lost=[])=>{let all={...book2,moments:book2.moments.filter(
m=>!lost.includes(m))},is=issueOf({month:month2,book:all,dayKey,now:Date.now()});if(!is)return null;let{lead:lead2,stars,sums:s,any}=is,f=await film(lead2.id);if(!f)return issueFor(
month2,[...lost,lead2]);let seen2=new Map;if(!is.wear.length)for(let m of[lead2,...is.stories]){let x=m===lead2?f:await film(m.id);if(canDress(x))for(let[id3,[wear,colour3]]of clothes_exports.
worn(x))!theirs(id3)&&(!seen2.has(id3)||wornBy(store.pack(id3),wear))&&seen2.set(id3,[id3,m.clothes?.[id3]||wear,colour3])}let looks2=(is.wear.length?is.wear:[...seen2.values()]).filter(
([id3])=>store.pack(id3)).slice(0,3),wornBy2=([id3,wear])=>wornBy(store.pack(id3),wear),headOf=(w,id3,wear,colour3)=>head(store.pack(id3),w,56,wear,colour3??void 0),star=looks2[Math.
floor(any()*looks2.length)]?.[0]||lead2.by,ads=store.met.filter(id3=>t(`paper_ad_${id3}`)!==`paper_ad_${id3}`),adOf=()=>{let[id3]=ads.length?ads.splice(Math.floor(any()*ads.length),
1):[],end=id3?`_${id3}`:"";return{title:t(`paper_ad${end}`),words:t(`paper_adText${end}`).split("|"),by:id3&&pose(store.pack(id3),"idle",0,store.wears(store.pack(id3)))}},numbers2=[
s.together>9&&["time",t("paper_together",{time:spelled(s.together,t)})],s.eggs&&["egg",some4("paper_eggs",s.eggs)],s.found>1&&s.found<s.eggs&&["egg",t("paper_first",{n:s.found})],[
"cam",some4("paper_pictures",s.pictures)],s.levels&&["star",some4("paper_levels",s.levels)],s.scenes&&["heart",some4("paper_scenes",s.scenes)],s.minutes&&["time",t("paper_focus",{time:spelled(
s.minutes,t)})]];return{...is,film:f,name:t("paper_name"),motto:t("paper_motto"),month:monthName(month2),nr:t("paper_nr",{n:is.nr}),taken:lead2.taker&&!lead2.who.includes(lead2.taker)?
t("paper_taken",{name:takerOf(lead2.taker),day:short4(dayKey(lead2.at))}):t("paper_kept",{day:short4(dayKey(lead2.at))}),fashion:{title:t("paper_fashion"),l:looks2.map(([id3,wear,colour3])=>({
head:headOf(54,id3,wear,colour3),word:wornBy2([id3,wear])||store.nameOf(id3)})),words:[is.wear.length?some4("paper_new",is.looks):t(looks2.some(wornBy2)?"paper_worn":"paper_bare"),
t(`paper_quip_${Math.floor(any()*6)}`,{name:store.nameOf(star)})]},title:t("paper_numbers"),numbers:numbers2.filter(Boolean),also:t("paper_also"),briefly:t("paper_short"),short:is.
short.map(([icon2,day2,text4])=>[icon2,short4(day2),text4]),rest:is.rest>0&&is.short.length?some4("paper_rest",is.rest):"",most:t("paper_most"),stars:stars.filter(([id3])=>store.pack(
id3)&&!theirs(id3)).map(([id3,n])=>({head:headOf(51,id3,store.wears(store.pack(id3))),word:some4("paper_shots",n)})),ads:[adOf(),adOf()]}};async function drawPapers(v,all,i,shown){
let month2=all[i].day,it=await issueFor(month2);Object.assign(v,{i,day:month2,note:"",first:!1});let stories=[];for(let m of it?.stories||[]){let f=await film(m.id);f&&stories.push(
{id:m.id,name:m.name,day:short4(dayKey(m.at)),m,cut:f.cuts[stillOf(m,f)]})}let inside2=paper_exports.inside({issue:it,stories});return stories.forEach((s,n)=>s.picture=paper_exports.
story(s.cut,s.m,lookOf(s.m),inside2.room[n])),drawnBy(paperPages({month:month2,front:{laid:lay(it.lead,"paper",!0,it),cut:it.film.cuts[stillOf(it.lead,it.film)]},inside:{print:inside2,
stories},name:t("paper_open",{month:it.month}),page:i*2+1,half:narrow(),turns:[i>0,i<all.length-1],fresh:all[i].fresh||shown.has(month2),news:newIn({tab:"days",i})},t))}async function drawPaper(v){
let it=await issueFor(v.paper);if(!it)return null;let{lead:lead2,film:f}=it,at3=stillOf(lead2,f);Object.assign(v,{from:0,to:0,at:at3,as:"paper",issue:it,rec:{...lead2,...f,still:at3}});
let quiet=hushed(v),word3=says||quiet,others2=[];for(let m of it.best.toSpliced(0,0,lead2).sort((a,b)=>a.at-b.at)){let x=await film(m.id);x&&others2.push([m.id,m.name,paper_exports.
story(x.cuts[stillOf(m,x)],m,lookOf(m),{w:80,h:46})])}return fits3(alone,{laid:v.laid=lay(lead2,"paper",!1,it),cut:f.cuts[at3],name:it.name,under:`${it.month}, ${it.nr}`,rows:[(await choices(
v,lead2))[1],...others2.length>1?[[t("paper_lead"),others2,lead2.id,id3=>({lead:id3})]]:[]],keys:sends(1,!0,v.moving),says:word3?wrap2(word3):null,lines:linesOf(v,quiet),close:{close:!0}})}
async function drawCards(v){let crew=store.met.map(id3=>store.pack(id3)).filter(Boolean).map((p,i2)=>({id:p.id,name:store.nameOf(p.id),colour:COLOURS[p.id]||MORE[i2%MORE.length],head:head(
p,TAB.w-2,TAB.h)})),mine2=kept(),who2=crew.find(c=>c.id===(v.who||mine2.at(-1)?.by))||crew[0],pack3=store.pack(who2.id),all=cardsOf(mine2,who2.id,pack3.secrets),i=Math.max(0,Math.min(
all.length-1,v.i||0)),{eggs,rest:rest2,got,more}=all[i];v.who=who2.id,v.i=i;let shown=seenOn(v,`cards ${who2.id} ${i}`),card2=async m=>{let f=await film(m.id);return f&&{id:m.id,name:m.
name,fresh:m.fresh||shown.has(m.id),laid:lay(m,"little"),cut:f.cuts[stillOf(m,f)]}},shape=({egg:egg2,nr})=>{let[a,f]=bestOf(who2.id,egg2.id)||[],id3=a||(pack3.anims[egg2.id]?egg2.id:
[pack3.states.idle].flat(2).find(x=>pack3.anims[x])),there=[.5,.35,.65,.2,.8].map(x=>Math.round(pack3.total(id3)*x)),full3=x=>boxOf(pack3.draw(id3,x,{solo:1}),pack3.W,pack3.H),look3=[
f,...there.filter(full3),0].filter(x=>x!=null),shape2;for(let x of look3)if(!blank(shape2=pose(pack3,id3,x)))break;return{shape:blank(shape2)?pose(pack3,"idle",0):shape2,hint:"?",nr:`${nr}\
/${pack3.secrets.length}`}},slots=await Promise.all(eggs.map(s=>s&&(s.m?card2(s.m):shape(s)))),others2=await Promise.all(rest2.map(m=>m&&card2(m)));return drawnBy(cardPages({who:{...who2,
got,all:pack3.secrets.length,count:t("book_eggs",{n:got,all:pack3.secrets.length}),rest:t(more>1?"book_more":`book_more_${more}`,{n:more,name:who2.name})},crew,slots,kept:others2,page:i*
2+1,turns:[i>0,i<all.length-1],half:narrow(),news:newIn({tab:"cards",who:who2.id,i})},t))}let pause=null,AS2=["postcard","airmail","photo","card"];function drawThanks(v){let{donors,
known:known2}=thanks,i=Math.max(0,Math.min(spreadsOf(donors.length)-1,v.i||0));return v.i=i,thanks.look(),drawnBy(thanksPages({donors,packs:signed(store.packs),i,says:known2?[]:wrap2(
t(store.settings.updates?"thanks_soon":"thanks_off")),half:narrow(),news:newIn({tab:"thanks",i})},t))}let small2=new Map,placesOf=async r=>{let all=r.who.filter(id3=>store.pack(id3)&&
!theirs(id3)).flatMap(id3=>store.backs(id3).filter(x=>x.open)),order=["place","room","meadow","trip","reward"],scenes=[...all].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)).
map(x=>x.scene),{season,dark}=lookOf(r),out=[];for(let scene of new Set(scenes)){let key=[scene,season,dark].join();small2.has(key)||small2.set(key,backdrop({w:80,h:46,feet:41,scene,
season,dark})),out.push([scene,placeOf2(scene),small2.get(key)]),await pause?.()}return out},sounds=v=>!!moments.tape&&canFilm()&&(v.shots?moments.tape.music(v.shots[v.from].t,v.shots[v.
to].t):!!v.rec?.sound),filmed=async o=>{let x=null,at3=0;try{x=moments.tape&&canFilm()&&await moments.tape.play(...spanOf(o.list,o.i)),x&&(at3=begins([x.getChannelData(0)]))}catch(e){
console.error(e)}let from2=at3>6?spanOf(o.list,o.i)[0]+(at3-3)*1e3:0,r=take2({...o,from:from2});if(!r||!x)return r;try{return{...r,sound:keepSound(await packSound(x,lead(r.ms,at3)))}}catch(e){
return console.error(e),r}},hushed=v=>v.moving==="sound"&&!(store.settings.sound&&store.settings.volume>0)?t("talkingHush"):"",choices=async(v,r)=>[[t("book_as"),AS2.filter(a=>a!==
"airmail"||visitOf(r)).map(a=>[a,t(`as_${a}`)]),v.as,as=>({as})],[t("book_picture"),[[!1,t("still")],[!0,t("moving")],...sounds(v)?[["sound",t("talking")]]:[]].slice(0,v.as==="airm\
ail"?1:3),v.moving,moving2=>({moving:moving2})],...lookOf(r).stage?[]:[[t("book_where"),await placesOf(r),lookOf(r).scene,place4=>({place:place4})]]],wrap2=text4=>{let out=[""];for(let w of text4.
split(" "))(out.at(-1)+w).length>46&&out.push(""),out[out.length-1]+=`${out.at(-1)?" ":""}${w}`;return out},linesOf=(v,quiet)=>{let ext=v.moving==="sound"?".mp4":v.moving?".gif":".\
png",all=["makes","copied","copiedFile","copiedNot","shareNot","savedNot","dragNow",...v.shots?["keptIn","keptNot"]:[],...sounds(v)?["talkingHush"]:[]];return Math.max(...[quiet,t(
"savedAs",{file:`Downloads/${calledOf(v)}${ext}`}),...all.map(k=>t(k))].map(x=>wrap2(x||"").length))};async function peopleOf(m,f,at3){if(!canDress(f))return[];let{clothes}=pictures_exports,
was=clothes.worn(f),l=clothes.parts(f,at3,m.clothes||{},await loadedThings(f),store.pack);return clothes.places(l).filter(([id3])=>!theirs(id3)).map(([id3,b])=>{let pack3=store.pack(
id3),[first,colour3]=was.get(id3),wear=m.clothes?.[id3]||first,part4=l.findLast(p=>p.pet===id3),all=clothes.racks(pack3,x=>store.owns(id3,"wear",x),`${wear}+${first}`).filter(([kind,
list5])=>clothes.shows(part4,wear,kind,list5));return[id3,store.nameOf(id3),b,wear,colour3??void 0,all]}).filter(p=>p[5].length)}let seen=new Map,smallOf=(make2,id3,wear,colour3,...size2)=>{
let key=[make2.name,id3,wear,colour3,...size2].join();return seen.has(key)||seen.set(key,make2(store.pack(id3),wear,colour3,...size2)),seen.get(key)},keep=shares?.4:.52,sends=(room4,first,moving2)=>{
let l=[...shares?["share"]:[],...!copies||stills&&moving2?[]:["copy"],"save"];return l.map((k,i)=>[t(k),{[k]:!0},room4/l.length,!!first&&!i])};function drawWardrobe(v,m,f,people){let[
id3,name,,wear,colour3,all]=people.find(p=>p[0]===v.dress),pack3=store.pack(id3),{wearsIt:wearsIt2}=clothes_exports,[kind,list5]=all.find(([k])=>k===v.kind)||all.find(([k])=>k==="f\
ull")||all[0],items=list5.map(x=>{let on=wearsIt2(pack3,wear,kind,x.id),next=on?wear:clothes_exports.change(pack3,wear,kind,x.id);return[x.id,x.name,smallOf(doll,id3,next,colour3),
on]}),rows=shelves(items.map(([,,d])=>d)),many=Math.max(1,Math.ceil(items.length/(3*rows))),page=Math.min(many-1,Math.max(0,v.page||0));Object.assign(v,{from:0,to:0,kind,page});let it={
laid:v.laid=lay(m,v.as),cut:f.cuts[v.at],name:t("dress_who",{name}),under:t("dress_now",{what:wornBy(pack3,wear)||t("nothing")}),people,who:id3,kinds:all.map(([k])=>[k,pack3.slotNames?.[k]||
t(`wear_${k}`)]),kind,items:items.slice(page*3*rows,(page+1)*3*rows),rows,pages:[page,many],hint:people.length>1&&t("dress_other"),keys:[[t("dress_done"),{dressed:!0},.6,!0],[t("dr\
ess_was"),{undress:id3},.4]],close:{close:!0}};return fits3(wardrobe,it)}async function putOnIn(v,id3,wear){let m=book2.moments.find(x=>x.id===v.take),f=await drawn4(m.id),old=clothes_exports.
worn(f),{[id3]:_,...others2}=m.clothes||{},clothes=wear&&wear!==old.get(id3)[0]?{...others2,[id3]:wear}:others2,was=m.was||{box:m.box,wears:m.wears};if(!Object.keys(clothes).length)
return change2(m.id,{clothes:{},was:null,...was});let l=clothes_exports.parts(f,stillOf(m,f),clothes,await loadedThings(f),store.pack),now2=[m.by,...m.who.filter(x=>x!==m.by)].map(
x=>{let pack3=store.pack(x);return pack3?wornBy(pack3,clothes[x]||old.get(x)?.[0]||""):""}),words2=now2.filter(Boolean).join(", ").split(", ");return change2(m.id,{clothes,was,box:clothes_exports.
boxWith(was.box,l),wears:words2.length>3?`${words2.slice(0,3).join(", ")} …`:words2.join(", ")})}async function drawTaken(v){let m=book2.moments.find(x=>x.id===v.take),f=m&&await film(
m.id);if(!f)return null;let last=f.cuts.length-1;Object.assign(v,{from:0,to:last,at:Math.min(last,v.at??stillOf(m,f))}),v.rec={...m,...f,still:v.at};let people=await peopleOf(m,await drawn4(
m.id),v.at);if(v.dress&&people.some(p=>p[0]===v.dress))return drawWardrobe(v,m,f,people);v.dress=null,(!v.thumbs||v.where!==m.back||v.wore!==m.clothes)&&(v.where=m.back,v.wore=m.clothes,
v.thumbs=strip(m,f.cuts,THUMBS));let by=m.taker&&!m.who.includes(m.taker)?t("shot_by",{name:takerOf(m.taker)}):"",quiet=hushed(v)||[by,m.waits&&t(m.first?"shot_first":"shot_waits")].
filter(Boolean).join(" "),word3=says||quiet;return fits3(alone,{laid:v.laid=lay(m,v.as),cut:f.cuts[v.at],renames:!0,name:m.name,under:`${m.names[0]}${m.names.length>1?` +${m.names.
length-1}`:""}, ${whenOf(m)}`,rows:[...await choices(v,m),...people.length?[[t("dress_them"),people.map(([id3,name,,wear,colour3])=>[id3,name,smallOf(face,id3,wear,colour3,besides(
people.length)-5,FACE2)]),null,id3=>({dress:id3}),!0]]:[]],people,keys:m.waits?[[t("keepIn"),{yes:!0},keep,!0],...sends(1-keep,!1,v.moving)]:sends(1,!0,v.moving),more:[t(v.sure?"bo\
ok_sure":"book_toss"),{remove:!0}],says:word3?wrap2(word3):null,lines:linesOf(v,quiet),close:{close:!0},strip:last>1&&{...v.thumbs,now:f.cuts[v.at],at:v.at/last*(THUMBS-1),words:[t(
"before"),t("dragIt"),t("after")]}})}async function drawKeep(v){let r=v.rec=v.recs[v.at]||=take2({list:v.shots,i:v.at,only:v.only,store,now:v.now,film:!1});if(!r)return null;v.place&&
(r.back=v.place),await pause?.(),v.laid=lay(r,v.as),await pause?.(),(!v.thumbs||v.where!==r.back)&&(v.where=r.back,v.thumbs=thumbs({list:v.shots,at:v.at,only:v.only,from:v.from,to:v.
to,n:THUMBS,look:r}),await pause?.());let quiet=hushed(v)||(v.as==="card"?t(`keep_${r.kind}`):""),word3=says||quiet,ago=Math.round((v.shots.at(-1).t-v.shots[v.from].t)/1e3);return fits3(
alone,{laid:v.laid,cut:r.cuts[r.still],name:t("keepNow"),under:`${r.names[0]}${r.names.length>1?` +${r.names.length-1}`:""}, ${whenOf(r)}`,rows:await choices(v,r),keys:[v.kept?[t("\
book_open"),{open:!0},keep,!0]:[t("keepIn"),{keep:!0},keep,!0],...sends(1-keep,!1,v.moving)],more:v.kept?null:[t("book_toss"),{close:!0}],says:word3?wrap2(word3):null,lines:linesOf(
v,quiet),close:{close:!0},strip:{...v.thumbs,now:v.thumbs.one(v.at),at:(v.at-v.from)/Math.max(1,v.to-v.from)*(THUMBS-1),words:[t(ago>1?"ago":"ago_1",{n:ago}),t("dragIt"),t("pressed")]}})}
let stepped=async(steps5,rest2)=>{if(!rest2)return whole4(steps5);for(;;){let{done,value:value2}=steps5.next();if(done)return value2;await rest2()}},drawnBy=steps5=>stepped(steps5,
pause),drawAny=v=>v.shots?drawKeep(v):v.take?drawTaken(v):v.paper?drawPaper(v):v.tab==="cards"?drawCards(v):v.tab==="days"?drawDays(v):v.tab==="stories"?drawStories(v):v.tab==="tha\
nks"?drawThanks(v):drawCover(),leaves=null,go=(next,word3="")=>{says=word3,view=next,tell()},asked=v=>({list:v.shots,i:v.at,only:v.only,store,now:v.now,film:!0,later:later2}),placed=(v,r)=>r&&
{...r,back:v.place||r.back},full2=v=>v.shots?placed(v,take2(asked(v))):v.rec,loud=async v=>v.shots?placed(v,await filmed(asked(v))):v.rec,made2=async(v,as)=>{let moving2=as!=="airm\
ail"&&v.moving,r=moving2==="sound"?await loud(v):full2(v),o={...outfit(r,as),issue:v.issue};return moving2==="sound"?talking(r,as,o):moving2?moving(r,as,o):png(r,formOf(r,as),o)},writes2=0,
choose=(id3,pic)=>{book2={...book2,moments:book2.moments.map(m=>m.id===id3?{...m,pic}:m)},clearTimeout(writes2),writes2=setTimeout(()=>change2(id3,{pic}),300)},calledOf=v=>v.paper?
`${t("paper_name")}, ${monthName(v.paper)}`:`${v.rec.names[0]}, ${v.rec.name} ${dayKey(v.rec.at)}`,newId=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(b=>b.toString(16).padStart(
2,"0")).join("");async function does(what2){let v=view;if(!v&&!what2.take)return;if("tab"in what2)return go({tab:what2.tab});if(what2.visit||what2.tip)return window.open(what2.visit||
`${LINKS[0][1]}support.html`),leaves?leaves():close();if("who"in what2)return go({tab:"cards",who:what2.who});if(v?.dress){if(what2.close||what2.dressed)return go({...v,dress:null,
page:0,moving:v.moved});if(what2.turn)return go({...v,page:v.page+what2.turn});if(what2.kind)return go({...v,kind:what2.kind,page:0});if(what2.piece||what2.undress){let m=book2.moments.
find(x=>x.id===v.take),f=await drawn4(m.id),now2=m.clothes?.[v.dress]||clothes_exports.worn(f).get(v.dress)[0];return await putOnIn(v,v.dress,what2.piece?clothes_exports.change(store.
pack(v.dress),now2,v.kind,what2.piece):null),view===v&&go({...v})}}if(what2.dress)return go({...v,dress:what2.dress,page:0,moving:!1,moved:v.dress?v.moved:v.moving,sure:!1});if("tu\
rn"in what2)return go({...v,i:v.i+what2.turn});if("as"in what2||"moving"in what2||"place"in what2)return!("moving"in what2)&&(v.take||v.kept)&&change2(v.take||v.kept,what2.place?{back:what2.
place}:what2),go({...v,...what2,...what2.as==="airmail"&&{moving:!1},sure:!1});if(what2.take){let m=book2.moments.find(x=>x.id===what2.take);return(m.fresh||m.diary)&&change2(m.id,
{fresh:!1,diary:!1}),go({take:m.id,as:m.as,moving:!m.waits&&m.as!=="airmail",back:v})}if(what2.paper)return go({paper:what2.paper,moving:!0,back:v});if(what2.lead)return writeDay(`${v.
paper}-01`,{lead:what2.lead}),go({...v});if(what2.close)return v.back?go(v.back):leaves?leaves():close();if(what2.open)return go({tab:"days"});if(what2.yes)return settle(v.take,!0),
go({...v,sure:!1},t("keptIn"));if(what2.name)return change2(v.take,{name:what2.name}),go({...v});if(what2.remove)return v.sure?(settle(v.take,!1),go(v.back||{tab:"days"})):go({...v,
sure:!0});if(v.busy)return;v.busy=!0;let word3=(next,more)=>{v.busy=!1,view&&(view===v||view.busy)&&go({...view,busy:!1,...more},next)};says?go({...v}):go({...v},t("makes")),await new Promise(
r=>setTimeout(r,40));try{if(what2.keep){let{cuts,span:_,...rest2}=await loud(v),m={...rest2,id:newId(),as:v.as,fresh:!0,diary:!0},ok=await stored({...m,cuts:cuts.map(c=>c.toDataURL())});
if(ok){let{ms,still:still2,poses,dark,sound,...plain3}=m;edits++,book2={...book2,moments:[...book2.moments,plain3]},changed2()}return word3(t(ok?"keptIn":"keptNot"),{kept:ok&&m.id})}
let bytes2=await made2(v,v.as),called2=calledOf(v);if(v.take&&mine(v.take),what2.copy)return word3(t(await desktop.copy(bytes2,called2)?v.moving?"copiedFile":"copied":"copiedNot"));
if(what2.share){let b=document.querySelector(".pxm-out")?.getBoundingClientRect(),ok=b&&await desktop.share(bytes2,called2,b.left+b.width/2,b.top+b.height/2);return word3(ok?"":t("\
shareNot"))}let name=await desktop.save(bytes2,called2);return word3(name?t("savedAs",{file:name}):name===!1?t("savedNot"):"")}catch(e){return console.error(e),word3(t("savedNot"))}}
let held=null,pulled=!1,hold=v=>{let m=v.rec,key=JSON.stringify([v.take,v.paper,m.at,v.at,v.as,v.moving,v.place,m.back,m.name,m.clothes]);if(held?.key===key)return held;let it=held=
{key,ready:!1};return it.done=(async()=>{let bytes2=await made2(v,v.as);if(held!==it)return!1;let[c]=show2(v.laid,v.rec.cuts[v.shots?0:v.at],1),small3=new Uint8Array(await(await new Promise(
r=>c.toBlob(r,"image/png"))).arrayBuffer());return held===it&&(it.ready=await desktop.hold(bytes2,calledOf(v),small3))})().catch(e=>(console.error(e),held===it&&(held=null),!1)),it},
close=()=>go(null);function settle(id3,yes2){yes2?change2(id3,{waits:!1}):(edits++,book2={...book2,moments:book2.moments.filter(m=>m.id!==id3)},films.delete(id3),desktop.say("book",
"remove",id3)),changed2()}let mine=id3=>book2.moments.some(m=>m.id===id3&&m.auto)&&change2(id3,{auto:!1}),tidy2=not=>leaving(book2.moments,1e3,not).forEach(m=>settle(m.id,!1)),stored=m=>(book2.
moments.length>=1e3&&tidy2(),desktop.store(m)),sizeOf2=(w,hi)=>{let{w:W8,h:H8}=room3(),d=devicePixelRatio||1,fit=Math.min(W8*d/w,H8*d/hi),k=fit<2?Math.floor(fit*2)/2:Math.floor(fit);
return Math.max(1,Math.min(k,Math.round(2*d)))/d};function Rises({of,k,fine}){let ref=React.useRef(null);return React.useLayoutEffect(()=>{let from2=of(fine),c=ref.current;c.width=
from2.width,c.height=from2.height,Object.assign(c.style,{width:`${from2.width/fine*k}px`,height:`${from2.height/fine*k}px`}),c.getContext("2d").drawImage(from2,0,0)},[of,k,fine]),h(
"canvas",{ref,"aria-hidden":!0})}function Moving({v,k}){let ref=React.useRef(null);React.useEffect(()=>{let r=v.shots?full2(v):v.rec,d=devicePixelRatio||1,c=ref.current;if(!r||!c)return;
let i=r.still,ms=0,timer=0,to=show2(v.laid,r.cuts[i],Math.max(1,Math.round(k*d))),x2=c.getContext("2d");c.width=to[0].width,c.height=to[0].height;let next=()=>{show2(v.laid,r.cuts[i],
Math.max(1,Math.round(k*d)),to,ms),x2.drawImage(to[0],0,0),ms+=r.ms[i],timer=setTimeout(next,r.ms[i]),i=(i+1)%r.cuts.length};return next(),()=>clearTimeout(timer)},[v.laid,v.at,k]);
let{x,y}=v.print.lies[0],{w,h:hi}=v.laid.print;return h("canvas",{ref,"aria-hidden":!0,style:{left:x*k,top:y*k,width:w*k,height:hi*k}})}let turned2=(all,side)=>({...all,side,...onePage(
all.both,all.whole,all.fine,side,t)}),fits3=async(draw2,it)=>{await pause?.();let beside3=draw2(it);await pause?.();let below=draw2({...it,below:!0}),[a,b]=[beside3,below].map(p=>sizeOf2(
p.w,p.h));return b>a||b===a&&beside3.w*a>room3().w?below:beside3},printed=function*(v,p,b,first){let half=p.w===BOOK.w&&narrow(),k=sizeOf2(half?ONE2:p.w,p.h),fine=Math.ceil(k*(devicePixelRatio||
1)),all={v,p,k,half,fine,book:p.w===BOOK.w,both:p,picture:yield*printBook(p,fine)};if(yield,!half)return all;let same2=b?.half&&b.v.tab===v.tab&&b.v.who===v.who&&b.v.i===v.i;return turned2(
{...all,whole:all.picture},same2?b.side:p.first??first)};function View(){let[,again]=React.useReducer(n=>n+1,0),[done,set]=React.useState(null),root=React.useRef(null),sheet5=React.
useRef(null),over4=React.useRef(null),was=React.useRef(null),first=React.useRef(0),run2=React.useRef(0);tell=again;let v=view;leaves=async()=>{let at4=view,e=calm()?null:root.current?.
animate([{},{opacity:0,transform:"translateY(24px)"}],{duration:130,fill:"forwards"});await e?.finished.catch(()=>{}),view===at4?close():e?.cancel()},React.useEffect(()=>{let n=++run2.
current;if(!v){set(null);return}(async()=>{await Promise.all([loaded,ready()]);let p2=await drawAny(v);if(n!==run2.current)return;if(!p2)return go(v.back||null);v.print=p2;let all=whole4(
printed(v,p2,was.current,first.current));set(all),all.half&&(first.current=0)})().catch(e=>{console.error(e),go(null)})},[v]),React.useLayoutEffect(()=>{let c=sheet5.current;if(!c||
!done)return;c.width=done.picture.width,c.height=done.picture.height,c.getContext("2d").drawImage(done.picture,0,0);let a=was.current;return was.current=done,a?moves(a,done):rises()},
[done]);let rises=()=>{let e=root.current,from2=place3;if(place3=null,!from2||calm())return;e.style.animation="none";let b=e.getBoundingClientRect(),dx=from2.left+from2.width/2-b.left-
b.width/2,dy=from2.top+from2.height/2-b.top-b.height/2;e.animate([{transform:`translate(${dx}px, ${dy}px) scale(${from2.height/b.height})`},{transform:"none"}],{duration:RISES,easing:"\
cubic-bezier(0.2, 0.8, 0.3, 1)"})},moves=(a,b)=>{let c=over4.current,page=x2=>x2.v.tab&&x2.v.tab!=="cover",opens=a.v.tab==="cover"&&page(b),turns=page(a)&&page(b)&&(a.v.tab!==b.v.tab||
a.v.who!==b.v.who||a.v.i!==b.v.i||a.side!==b.side);if(!c||!opens&&(!b.half!=!a.half||a.fine!==b.fine)||calm()||!(opens||turns))return;let fine=b.picture.width/b.p.w,x=c.getContext(
"2d"),room4=roomOf(b.half),shut2={im:a.picture,h:a.p.h,k:a.fine},[here,there]=[a,b].map(x2=>TABS2.indexOf(x2.v.tab)),dir=here===there?a.v.who===b.v.who?Math.sign(b.v.i-a.v.i||b.side-
a.side):1:Math.sign(there-here),ms=opens?OPENS:TURNS,start=performance.now(),id3=0;c.width=b.picture.width+2*room4.x*fine,c.height=b.picture.height+2*room4.y*fine,Object.assign(c.style,
{left:`${-room4.x*b.k}px`,top:`${-room4.y*b.k}px`,width:`${(b.p.w+2*room4.x)*b.k}px`,height:`${(b.p.h+2*room4.y)*b.k}px`}),root.current.classList.add("pxm-turns"),root.current.classList.
toggle("pxm-opens",opens);let end=()=>{cancelAnimationFrame(id3),c.width=c.height=0,root.current?.classList.remove("pxm-opens","pxm-turns")},step3=()=>{let q=(performance.now()-start)/
ms;if(q>=1)return end();x.imageSmoothingEnabled=!1,x.setTransform(1,0,0,1,0,0),x.clearRect(0,0,c.width,c.height),x.translate(room4.x*fine,room4.y*fine),opens?(b.half?swingOne:swingOpen)(
x,fine,shut2,b.picture,q*q*(3-2*q)):(b.half?turnOne:turnPage)(x,fine,a.picture,b.picture,q,dir),id3=requestAnimationFrame(step3)};return step3(),end};if(React.useEffect(()=>{done?.
both.news&&see(done.v,done.both.news,done.half?done.side:void 0)},[done]),React.useEffect(()=>{done||(was.current=null),done&&root.current?.focus({preventScroll:!0})},[!!done]),React.
useEffect(()=>{done&&document.activeElement===document.body&&root.current?.focus({preventScroll:!0})},[done]),!v||!done)return null;let{p,k,half,side,book:book3}=done,{w}=p,step2=by=>{
if(half&&side!==(by>0?1:0))return set(turned2(done,by>0?1:0));if(done.both.spots.some(s=>s.does.turn===by))return first.current=by>0?0:1,does({turn:by})},key=e=>{if(e.key==="Escape")
return e.preventDefault(),does({close:!0});let by={ArrowLeft:-1,ArrowRight:1}[e.key];if(!(!by||/TEXTAREA|INPUT/.test(e.target.tagName)))return v.to>v.from?move(v,v.at+by):step2(by)},
drag=e=>{if(!(e.buttons&1)&&e.type!=="pointerdown")return;e.type==="pointerdown"&&e.currentTarget.setPointerCapture(e.pointerId);let b=e.currentTarget.getBoundingClientRect(),each=1/
THUMBS,f=((e.clientX-b.left)/b.width-each/2)/(1-each);move(v,v.from+f*(v.to-v.from))},lie=desktop.hold&&v.laid&&!v.dress&&p.lies[0],out=lie&&{x:lie.x,y:lie.y,w:v.laid.print.w,h:v.laid.
print.h},pulls=async e=>{if(e.preventDefault(),pulled||v.busy)return;let it=hold(v);if(pulled=!0,!it.ready){go({...v},t("makes"));let up=!1,lets=()=>up=!0;addEventListener("pointer\
up",lets,{once:!0});let ok=await it.done;if(removeEventListener("pointerup",lets),pulled=!1,!view||held!==it||(go({...view},ok?up?t("dragNow"):"":t("copiedNot")),!ok||up))return;pulled=
!0}let box3=root.current;box3?.classList.add("pxm-aside"),await new Promise(r=>setTimeout(r,30)),await desktop.drag(),pulled=!1,box3?.classList.remove("pxm-aside")},inside2=s=>out&&
s.does.dress&&s.x>=out.x&&s.x<out.x+out.w&&s.y>=out.y&&s.y<out.y+out.h,{w:W8,h:H8}=room3(),tall=p.h*k;!book3&&!v.tab&&(v.seat||=[(W8+w*k)/2,(H8-tall)/2]);let[right,top]=v.seat||[],
shift=v.seat&&{left:Math.round(Math.max(0,right-w*k)-(W8-w*k)/2),top:Math.round(Math.min(H8-tall,top)-(H8-tall)/2)},shut=style=>h("button",{type:"button",className:"pxm-shut","aria\
-label":t("book_close"),style,onClick:()=>does({close:!0})}),at3=s=>({left:s.x*k,top:s.y*k,width:s.w*k,height:s.h*k,...lights(s,k)});return h("div",{ref:root,className:`pxm-book${book3?
"":" pxm-one"}`,role:"dialog","aria-label":t(v.shots?"keepNow":"book"),tabIndex:-1,onKeyDown:key,style:{width:w*k,height:tall,...shift}},h("div",{className:"pxm-leaf",style:{width:w*
k,height:tall}},h("p",{className:"pxm-said",role:"status"},says),p.names&&h("ol",{className:"pxm-said"},p.names.map((n,i)=>h("li",{key:i},n))),h("canvas",{ref:sheet5,"aria-hidden":!0,
style:{left:0,top:0,width:p.w*k,height:p.h*k}}),v.moving&&done.v===v&&v.laid&&h(Moving,{v,k}),out&&h("div",{className:"pxm-out",title:t("dragOut"),draggable:!0,style:{left:out.x*k,
top:out.y*k,width:out.w*k,height:out.h*k},onPointerEnter:()=>hold(v),onPointerMove:()=>pulled||hold(v),onDragStart:pulls}),h("canvas",{ref:over4,className:"pxm-over","aria-hidden":!0,
width:0,height:0}),p.spots.map((s,i)=>h("button",{key:`${JSON.stringify(s.does)}${i}`,type:"button","aria-label":s.label==="close"?t("book_close"):s.label,"data-fold":s.fold,"aria-\
pressed":"on"in s?!!s.on:void 0,title:s.does.take||s.does.paper||s.does.lead||s.does.who||s.does.piece||s.does.dress||s.does.visit||s.does.tip?s.label:void 0,style:at3(s),className:s.
rise?"pxm-rises":void 0,...inside2(s)&&{draggable:!0,onPointerEnter:()=>hold(v),onDragStart:pulls},onClick:()=>s.does.turn?step2(s.does.turn):does(s.does)},s.rise&&h(Rises,{of:s.rise,
k,fine:done.fine}))),p.strip&&h("div",{className:"pxm-strip",role:"slider",tabIndex:0,"aria-label":t("dragIt"),"aria-valuemin":0,"aria-valuemax":v.to-v.from,"aria-valuenow":v.at-v.
from,style:at3(p.strip),onPointerDown:drag,onPointerMove:drag}),p.name&&h("input",{key:`${v.take} ${v.rec?.name}`,className:"pxm-name",defaultValue:v.rec?.name,maxLength:40,"aria-l\
abel":t("book_name_edit"),title:t("book_name_edit"),spellCheck:!1,style:{...at3(p.name),fontSize:18.7*k},onKeyDown:e=>{e.key==="Escape"?e.target.value=v.rec.name:e.stopPropagation(),
(e.key==="Escape"||e.key==="Enter")&&(e.stopPropagation(),e.target.blur(),root.current?.focus({preventScroll:!0}))},onBlur:e=>{let name=e.target.value.trim();name&&name!==v.rec.name&&
does({name})}}),p.note&&h("textarea",{key:v.day,defaultValue:v.note,maxLength:400,placeholder:t("book_note"),"aria-label":t("book_note"),spellCheck:!1,style:{...at3(p.note),fontSize:p.
note.size*k,lineHeight:`${p.note.step*k}px`},onKeyDown:e=>e.key!=="Escape"&&e.stopPropagation(),onChange:e=>writeDay(v.day,{note:e.target.value})})),book3&&shut({top:44*k-40,right:half?
0:(BOOK.w-700)*k}))}let move=(v,at3)=>{let to=Math.max(v.from,Math.min(v.to,Math.round(at3)));to!==v.at&&(v.take&&choose(v.take,to),go({...v,at:to,kept:!1}))},me={View,flat:{async draw(v,b,first){
await Promise.all([loaded,ready()]),pause=breaks(r=>setTimeout(r));let p=await drawAny(v);return await pause(),p&&drawnBy(printed(v,v.print=p,b,first))},does,move,see,turned:turned2,
writeDay,get view(){return view},get says(){return says},hear:fn=>tell=fn,lost:v=>go(v.back||null)},single:{get all(){return[...book2.moments].sort((a,b)=>a.at-b.at)},async print(id3){
await Promise.all([loaded,ready()]);let m=book2.moments.find(x=>x.id===id3),f=m&&await film(id3);return f?{laid:lay(m,"photo"),cut:f.cuts[stillOf(m,f)],box:m.box}:null},async save(id3,moving2){
let m=book2.moments.find(x=>x.id===id3),f=m&&await film(id3);if(!f)return!1;let rec={...m,...f,still:stillOf(m,f)};return desktop.save(await made2({rec,moving:moving2},"photo"),calledOf(
{rec}))},take:()=>me.shoot({shots:[...moments.list],yours:!0}),seen:id3=>change2(id3,{fresh:!1,diary:!1}),settle},close,get open(){return!!view},get days(){return book2.days},get kept(){
return kept()},pictured:({kind,by,id:id3,with:l=[]})=>[by,...l].some(theirs)?book2.moments.some(m=>m.of===id3&&m.who.some(theirs)):book2.moments.some(m=>m.of===id3&&kind==="egg"==(m.
kind==="egg")&&(kind!=="egg"||m.by===by)),get news(){return new Set(newIn().all.map(x=>x.id)).size},writeDay,fit:()=>view&&go({...view}),loaded,refresh,async shoot({by,shots,on,last,
first,story:story2,yours,asked:asked2}){let keeps=keeping()==="keep";await Promise.all([loaded,ready()]);let calm2=later2?breaks(r2=>setTimeout(r2)):null,k=await stepped(picks(shots,
on?.by),calm2);if(!k)return null;let r=await filmed({list:shots,i:last?shots.length-1:k.at,only:on?.by||yours&&k.on?.by,store,now:new Date,later:later2});if(!r)return null;let{span:_,
...rest2}=r,{cuts,ms,still:still2,poses,dark,sound,...plain3}={...rest2,id:newId(),as:"photo",...story2?{story:story2,name:titleOf(latest(store.story).id,story2)}:{fresh:!0,diary:!0,
...first&&{first},...!yours&&{taker:by,...keeps?!asked2&&{auto:!0}:{waits:!0}}}};if(!await stored({...plain3,ms,still:still2,poses,dark,sound,cuts:cuts.map(c=>c.toDataURL())}))return null;
edits++,book2={...book2,moments:[...book2.moments,plain3]},later2||films.set(plain3.id,Promise.resolve({cuts,ms,still:still2,poses,dark,sound}));let waits2=book2.moments.filter(m=>m.
waits&&!m.first);return waits2.length>WAITING&&settle(waits2[0].id,!1),plain3.auto&&tidy2(plain3.id),changed2(),plain3},async card(m,by,k,does2,asked2){let f=await film(m.id),d=devicePixelRatio||
1,name=takerOf(by,!0),word3=asked2?t("shot_now",{name}):t(m.who.includes(by)?m.of==="selfie"?"shot_self":"shot_us":"shot_took",{name}),p=asks({laid:lay(m,"photo"),cut:f.cuts[stillOf(
m,f)],word:word3,keys:asked2?[...shares?[[t("shot_share"),"send",.4,!0]]:[],[t("copy"),"copy",shares?.3:.5,!shares],m.waits?[t("shot_keep"),"yes",shares?.3:.5]:[t("shot_no"),"no",shares?
.3:.5]]:[[t("shot_share"),"share",.42,!0],[t("shot_keep"),"yes",.3],[t("shot_no"),"no",.28]]}),e=document.createElement("div"),c=whole4(printBook(p,Math.max(1,Math.round(k*d))));return e.
className="pxm-asked",e.setAttribute("role","dialog"),e.setAttribute("aria-label",word3),Object.assign(e.style,{width:`${p.w*k}px`,height:`${p.h*k}px`}),Object.assign(c.style,{width:"\
100%",height:"100%"}),e.append(c,...p.spots.map(s=>{let b=document.createElement("button");return b.type="button",b.setAttribute("aria-label",s.label),Object.assign(b.style,{left:`${s.
x*k}px`,top:`${s.y*k}px`,width:`${s.w*k}px`,height:`${s.h*k}px`}),b.style.setProperty("--lit",lights(s,k)?.["--lit"]||""),b.onclick=()=>does2(s.does),b})),e},async slip(m,k,open3){
let f=await film(m.id),d=devicePixelRatio||1,fine=Math.max(1,Math.round(k*d)),e=document.createElement("div"),b=document.createElement("button"),put2=(c,name)=>{c.className=name,Object.
assign(c.style,{width:`${c.width/fine*k}px`,height:`${c.height/fine*k}px`}),b.append(c)};return e.className="pxm-slip",e.setAttribute("role","status"),b.type="button",b.setAttribute(
"aria-label",`${m.name}. ${t("shot_in")}`),b.onclick=open3,put2(whole4(printBook(slip(paper_exports.story(f.cuts[stillOf(m,f)],m,lookOf(m),SLIP),m.name),fine)),"pxm-slip-photo"),put2(
little_exports.tome(fine),"pxm-slip-book"),b.style.setProperty("--k",`${k}px`),e.append(b),e},async out(id3,what2,x,y){let m=book2.moments.find(q=>q.id===id3),f=m&&await drawn4(id3);
if(!f)return!1;mine(id3);let rec={...m,...f,still:stillOf(m,f)},bytes2=await made2({rec,moving:!1},m.as),called2=calledOf({rec});return what2==="copy"?desktop.copy(bytes2,called2):
desktop.share(bytes2,called2,x,y)},answer(id3,what2){what2==="open"?does({take:id3}):what2==="share"?go({take:id3,as:"photo",moving:!1}):settle(id3,what2==="yes")},async inFrame(m,k,most){
let f=m&&await film(m.id),c=f&&little_exports.framed(m,f.cuts[stillOf(m,f)],most);return c?(Object.assign(c.style,{width:`${c.width*k}px`,height:`${c.height*k}px`}),c):null},thanked:()=>view?.
tab==="thanks"&&go({...view}),show:(tab,from2)=>{place3=from2,go({tab:tab||"cover"})},async put(m){let all={...m,id:newId(),fresh:!0,diary:!0};if(!await stored({...all,cuts:m.cuts.
map(c=>c.toDataURL())}))return!1;let{ms,still:still2,cuts,...plain3}=all;return edits++,book2={...book2,moments:[...book2.moments,plain3]},changed2(),!0},keep(only2,as="card"){let shots=[
...moments.list],k=pick(shots,only2);return k?(go({shots,only:only2||k.on?.by,at:k.at,from:k.from,to:k.to,recs:{},now:new Date,as,moving:!1}),!0):!1}};return me}var REST=10*6e4,TIRED=3,OFTEN={egg:.35,group:.3},SELFIE=.15,MORE2=6e4,LOOKS3=[2e3,3600],STAYS=6e4,HEARS=12e3,LATE=6e4,LANDS=6e3,TAKES=["photo","selfie"],STORY="tornmap",BIG2="party\
 birthday newyear heroes race snow campfire fountain bath tower band carol story lullaby ice ride hide goal standoff bathhouse pile tilt vee heist wall shimmer street tempest fount\
ains taller headcount".split(" "),free=(w,on)=>w.pets.filter(p=>{let lead2=on.run.pet,part4=p.part?.open&&p.part,only2=!part4||part4.crowd?.has(p);return p!==lead2&&p.key===lead2.key&&
only2&&!(p.scene?.open&&p.scene!==on.run)&&!w.together?.inRoom(p)&&!(p.dead||p.gone||p.leaving||p.parting||p.held||p.air||p.roof||p.side||p.sink||p.asleep||p.item)&&!["held","drop",
"thrown","secret","moment","danger","play","leave","sleep"].includes(p.busy)}),SHOTS="race snow wake chase fish ice lullaby tower campfire fountain bath ride hat tongue revenge hid\
e goal copy band listen carol story photo yawn share sit huff block unplug soak shock behind shove peck bird spell setfree morning hatjet housecall squatter court dragon".split(" "),
waits=on=>on?.kind==="group"&&SHOTS.includes(on.id),missedIt=on=>waits(on)&&!on.run.shown,along2=on=>[on.by,...on.with||[]].some(theirs),keyOf2=on=>(on.kind==="egg"?`${on.by}:${on.
id}`:`all:${on.id}`)+(along2(on)?"@":""),castOf=(w,on)=>w.pets.filter(p=>p===on.run.pet||p.part===on.run),Photographer=class{constructor({world,list:list5,on,hush=()=>!1,known:known2,
pictured=()=>!0,part:part4=()=>{},taken,asking=()=>!1,missed=()=>0,dice:dice2=Math.random,clock=()=>performance.now(),top=()=>0}){Object.assign(this,{world,list:list5,on,hush,known:known2,
pictured,part:part4,taken,asking,missed,dice:dice2,clock,top}),this.last=-1/0,this.runs=new Map,this.owed=[],this.had=new Map,this.news=new Set,this.shot=new Set,this.hits=[]}get rested(){
return this.clock()-this.last>REST*2**Math.min(TIRED,this.missed())}start(){this.timer||=setInterval(()=>this.step(),250)}stop(){this.timer=clearInterval(this.timer),this.runs.clear(),
this.owed=[],this.hits=[]}notice(w,now2){for(let p of w.pets){let is=p.own?.secrets;if(!is)continue;let was=this.had.get(p.id),fresh=was?is.filter(id3=>!was.includes(id3)):[];if((was?.
length!==is.length||fresh.length)&&this.had.set(p.id,[...is]),fresh.length!==1)continue;let on={kind:"egg",id:fresh[0],by:p.id,run:{pet:p,open:!1}};this.news.add(keyOf2(on)),this.hits.
push({on,t:now2})}}plan(on,now2,hush){let key=keyOf2(on),without=!this.shot.has(key)&&!this.pictured(on),first=along2(on)?without:on.kind==="egg"?!this.shot.has(key)&&(!this.known(
on.by,on.id)||this.news.has(key)):without&&BIG2.includes(on.id),often=without?1:OFTEN[on.kind],goes=!TAKES.includes(on.id)&&on.id!==STORY&&(first||!hush&&this.rested&&this.dice()<often);
return{...on,on,key,first:first&&!TAKES.includes(on.id),at:goes?now2+LOOKS3[0]+this.dice()*(LOOKS3[1]-LOOKS3[0]):0}}step(){let w=this.world();if(!w||w.empty||w.still)return;let now2=this.
clock(),hush=this.hush();if(this.notice(w,now2),!this.on()){this.runs.clear(),this.owed=[],this.hits=[];return}let all=goings(w);for(let on of all)this.runs.has(on.run)||this.runs.
set(on.run,this.plan(on,now2,hush));for(let[run2,r]of this.runs){let lost=r.who&&!r.pressed&&!(r.who.scene?.open&&r.who.scene.unseen);if(all.some(o=>o.run===run2)){if(lost&&Object.
assign(r,{who:null,taken:!1,at:now2}),!r.at||now2<=r.at||hush||(r.at=0,this.send(w,r.on,r)))continue;this.out(w,run2.pet)||this.bird&&r.first?r.at=now2+500:this.fly(w,r.on,r);continue}
if(this.runs.delete(run2),r.shots=shotsOf(this.list(),run2),r.id===STORY){run2.told&&r.shots.length&&this.part(r.on,r.shots,run2.part);continue}if((r.first||lost)&&!missedIt(r.on)&&
this.owed.push({...r,r,over:now2,shots:r.shots}),!hush)if(r.id==="photo"){let p=w.pets.find(q=>q.id===r.by);this.show(r.by,r.on),p&&!w.together?.inRoom(p)&&p.go(()=>this.stay(p),"m\
oment")}else r.kind==="group"&&r.id!=="selfie"&&!r.taken&&this.rested&&this.dice()<SELFIE&&this.together(w)}this.hit(w,now2),this.pay(w,now2,hush)}hit(w,now2){this.hits=this.hits.filter(
h=>{let{on}=h,key=keyOf2(on),p=on.run.pet;return this.shot.has(key)||[...this.runs.values(),...this.owed].some(r=>r.key===key)?!1:(!h.shots&&now2-h.t>=1e3&&(h.shots=this.list().filter(
m=>m.t>h.t-1500).map(m=>({...m,on}))),now2-h.t<LANDS||["held","drop","thrown"].includes(p.busy)?!0:(this.owed.push({on,key,r:{},over:now2,shots:h.shots||[]}),!1))})}pay(w,now2,hush){
this.owed=this.owed.filter(o=>{let{r}=o,p=o.on.run.pet;return r.done||r.shows||this.shot.has(o.key)||!o.shots.length?!!r.shows&&!r.done:r.flies||r.who?.scene?.open&&r.who.scene.unseen?
!0:hush||w.gone||now2-o.over>LATE||!this.flown(w)?(this.show(BIRD2,o.on,{shots:o.shots,r,quiet:!0}),!0):(!this.bird&&!this.waits&&!this.asking()&&!this.out(w,p)&&this.fly(w,o.on,r,
o.shots),!0)})}flown(w){return!!w.packs?.some(q=>q.id==="bruno")}async show(by,on,{not,last,shots:had,who:who2,r={},quiet}={}){let at3=this.clock();for(quiet||(this.last=at3),r.shows=
this.waits=!0;!last&&!had&&on?.run.open&&this.clock()-at3<MORE2;)await new Promise(r2=>setTimeout(r2,200));this.waits=!1;let now2=on?shotsOf(this.list(),on.run):this.list(),shots=(had||
(r.shots?.length>now2.length?r.shots:now2)).map(m2=>m2.on?.with?.includes(not)?{...m2,on:{...m2.on,with:m2.on.with.filter(q=>q!==not)}}:m2),key=on&&!TAKES.includes(on.id)&&keyOf2(on),
first=!!key&&!this.shot.has(key)&&(r.first||this.news.has(key));key&&this.shot.add(key);let m=await this.taken({by,shots,on,last,who:who2,first,quiet});key&&m===null&&this.shot.delete(
key),r.done=!0}async stay(p){for(p.loop(p.pack.states.idle[0]);this.waits||this.asking();)await p.wait(250)}ready(on){return on.run.open?on.kind==="egg"?seenBest(this.list(),on):!waits(
on)||!!on.run.shown:!0}send(w,on,r={}){if(!on)return!1;let l=free(w,on).map(p2=>({p:p2,at:spotFor(p2,on.run)})).filter(q=>q.at);if(!l.length)return!1;let x=on.run.pet.x,near=l.filter(
q=>q.p.x<x==q.at.x<x),some4=near.length?near:l,{p,at:at3}=some4[Math.floor(this.dice()*some4.length)];return Object.assign(r,{taken:!0,who:p}),p.go(async()=>{let s=p.scene=new Scene(
p);s.unseen=!0;let press=()=>{r.pressed=!0,missedIt(on)||this.show(p.id,on,{not:p.id,r})};await s._(snap(s,at3,press,{scene:on.run,ready:()=>this.ready(on)})),s.close(),await this.
stay(p)},"play"),p}out(w,p){let{x0,x1}=p.view||{x0:-1/0,x1:1/0};return!!p.gone||p.root?.style.visibility==="hidden"||p.x<x0||p.x>x1}async fly(w,on,r={},had){if(!on||this.bird)return;
let p=on.run.pet;if(!this.flown(w))return;r.flies=!0;let bird=this.bird=new Reporter(w,this.top),from2=this.clock(),shots=had||[],watch=()=>{if(missedIt(on))return!on.run.open;let l=shotsOf(
this.list(),on.run);return l.length>=shots.length&&(shots=l),!on.run.open||this.clock()-from2>STAYS};try{let look3=()=>{let l=(on.run.open?on.run.key?.who||castOf(w,on):[p]).filter(
q=>!this.out(w,q));return l.length?l.reduce((x,q)=>x+q.x,0)/l.length:null};if(await bird.come(p,castOf(w,on),look3),had?await bird.click():on.run.open&&(await bird.click(()=>this.ready(
on),()=>!missedIt(on)),await bird.over(0,watch)),shots.length&&this.on()){w.pets.some(q=>!q.gone&&Math.abs(q.x-bird.x)<q.half+16*w.unit)||await bird.land(p.gone||p.air||p.roof||p.side?
p.ground.y:p.y);let began=this.clock(),quiet=began;await bird.over(0,()=>{let t=this.clock();return p.bubble&&!p.bubble.cloud&&(quiet=t),t-quiet>600||t-began>HEARS}),this.show(BIRD2,
on,{shots,who:()=>bird,r}),await bird.over(0,()=>!this.waits&&!this.asking())}await bird.leave()}catch{}finally{bird.gone(),this.bird=null,r.flies=!1}}together(w){if(w.together?.room)
return;let p=w.pets.find(q=>q.pack.anims.selfie&&!q.busy&&!q.asleep&&!q.air&&!q.roof&&!q.gone);return p?(p.go(async()=>{let s=p.scene=new Scene(p),l=s.invite();l.length&&(s.name="s\
elfie",await s._(selfie(s,l,()=>this.show(p.id,going(w),{last:!0}))),s.close(),await this.stay(p))},"moment"),p):!1}};var JERSEY2={em:75,letters:{" ":[16.1,""],"!":[12.1,"m0-40l8 0l0 28l-8 0m0 4l8 0l0 8l-8 0"],'"':[24.1,"m0-40l8 0l0 12l-8 0m12-12l8 0l0 12l-8 0"],"#":[48.2,"m24-20l4 0l0-8l-8 0l0 8l\
-4 0l0 8l8 0m-24 0l8 0l0-8l4 0l0-8l-4 0l0-4l8 0l0-8l8 0l0 8l8 0l0-8l8 0l0 8l4 0l0 4l-8 0l0 8l-4 0l0 8l4 0l0 4l-8 0l0 8l-8 0l0-8l-8 0l0 8l-8 0l0-8l-4 0"],$:[32.1,"m20-16l-4 0l0 8l4 \
0m-8 8l-8 0l0-4l-4 0l0-8l8 0l0 4l4 0l0-8l-8 0l0-4l-4 0l0-16l4 0l0-4l8 0l0-4l4 0l0 4l8 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 8l4 0l0-8l4 0l0 8l8 0l0 4l4 0l0 16l-4 0l0 4l-8 0l0 4l-4 0"],"%":[
48.2,"m4-8l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0m-4-32l4 0l0-4l4 0l0-\
4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0m32 20l4 0l0-4l-4 0m-20-16l0-4l-4 0l0 4m16 16l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-\
4 0l0-4l-4 0"],"&":[44.2,"m8-24l8 0l0-8l-8 0m-8 12l4 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 4l4 0l0-4l8 0l0 8l-4 0l0 4l4 0l0 4l4 0l0 4l-12 0l0-4l-4 0l0 4l-20 0l0-\
4l-4 0m8-4l12 0l0-4l-4 0l0-4l-8 0"],"'":[12.1,"m0-40l8 0l0 12l-8 0"],"(":[20.1,"m0-32l4 0l0-4l4 0l0-4l8 0l0 4l-4 0l0 4l-4 0l0 32l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0-4l-4 0"],")":[20.1,
"m16-32l0 32l-4 0l0 4l-4 0l0 4l-8 0l0-4l4 0l0-4l4 0l0-32l-4 0l0-4l-4 0l0-4l8 0l0 4l4 0l0 4"],"*":[24.1,"m8-40l4 0l0 12l-4 0m8-8l4 0l0 4l-4 0m-16-4l4 0l0 4l-4 0m12 4l4 0l0 4l-4 0m-8\
-4l4 0l0 4l-4 0"],"+":[28.1,"m8-16l-8 0l0-8l8 0l0-8l8 0l0 8l8 0l0 8l-8 0l0 8l-8 0"],",":[12.1,"m4 0l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"-":[28.1,"m0-24l24 0l0 8l-24 0"],".":[
12.1,"m0-8l8 0l0 8l-8 0"],"/":[24.1,"m0-4l4 0l0-12l4 0l0-12l4 0l0-12l8 0l0 12l-4 0l0 12l-4 0l0 12l-4 0l0 12l-8 0"],0:[28.1,"m0-36l4 0l0-4l16 0l0 4l4 0l0 32l-4 0l0 4l-16 0l0-4l-4 0m\
16-28l-8 0l0 24l8 0"],1:[16.1,"m0-40l12 0l0 40l-8 0l0-32l-4 0"],2:[32.1,"m0-12l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-12 0l0 4l-8 0l0-8l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l-4 0l0 \
4l-4 0l0 4l-4 0l0 4l16 0l0 8l-28 0"],3:[32.1,"m0-12l8 0l0 4l12 0l0-8l-12 0l0-8l12 0l0-8l-12 0l0 4l-8 0l0-8l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 8l4 0l0 12l-4 0l0 4l-20 0l0-4l-4 0"],4:[
28.1,"m12-28l0 4l-4 0l0 8l8 0l0-12m-16 4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l8 0l0 40l-8 0l0-8l-16 0"],5:[28.1,"m0-12l8 0l0 4l8 0l0-8l-12 0l0-4l-4 0l0-20l24 0l0 8l-16 0l0 8l12 0l0 4l4 \
0l0 16l-4 0l0 4l-16 0l0-4l-4 0"],6:[32.1,"m20-16l-12 0l0 8l12 0m-12-16l16 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0"],7:[28.1,"m8-20l4 0l0\
-4l4 0l0-8l-16 0l0-8l24 0l0 20l-4 0l0 8l-4 0l0 12l-8 0"],8:[32.1,"m0-20l4 0l0-4l-4 0l0-12l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0m8-20l12 0l0-8l-12 0m12\
 16l-12 0l0 8l12 0"],9:[32.1,"m4-4l-4 0l0-8l8 0l0 4l12 0l0-8l-16 0l0-4l-4 0l0-16l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0m4-24l12 0l0-8l-12 0"],":":[12.1,"m0-32l8 0l0 8l-8 0m0 16l8\
 0l0 8l-8 0"],";":[12.1,"m0-32l8 0l0 8l-8 0m4 24l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"<":[36.2,"m4-12l-4 0l0-12l4 0l0-4l8 0l0-4l8 0l0-4l12 0l0 8l-8 0l0 4l-8 0l0 4l-4 0l0 4l4\
 0l0 4l8 0l0 4l8 0l0 8l-12 0l0-4l-8 0l0-4l-8 0"],"=":[28.1,"m0-28l24 0l0 8l-24 0m0 4l24 0l0 8l-24 0"],">":[36.2,"m0-8l8 0l0-4l8 0l0-4l4 0l0-4l-4 0l0-4l-8 0l0-4l-8 0l0-8l12 0l0 4l8 \
0l0 4l8 0l0 4l4 0l0 12l-4 0l0 4l-8 0l0 4l-8 0l0 4l-12 0"],"?":[28.1,"m8-24l4 0l0-4l4 0l0-4l-8 0l0 4l-8 0l0-8l4 0l0-4l16 0l0 4l4 0l0 12l-4 0l0 4l-4 0l0 8l-8 0m0 4l8 0l0 8l-8 0"],"@":[
48.2,"m4-4l-4 0l0-28l4 0l0-4l4 0l0-4l28 0l0 4l4 0l0 4l4 0l0 20l-4 0l0 4l-12 0l0-4l-4 0l0 4l-8 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 16l4 0l0-16l-4 0l0-4l-20 0l0 4l-4 0l0 20l4 0l0 4l24 0l0\
 4l-4 0l0 4l-24 0l0-4l-4 0m16-16l4 0l0-4l-4 0"],A:[32.1,"m0-28l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],
B:[32.1,"m20-32l-12 0l0 8l12 0m-12 16l12 0l0-8l-12 0m16-4l4 0l0 16l-4 0l0 4l-24 0l0-40l24 0l0 4l4 0l0 12l-4 0"],C:[32.1,"m20-12l8 0l0 8l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 \
4l4 0l0 8l-8 0l0-4l-8 0l0 4l-4 0l0 16l4 0l0 4l8 0"],D:[32.1,"m0-40l24 0l0 4l4 0l0 32l-4 0l0 4l-24 0m16-12l4 0l0-16l-4 0l0-4l-8 0l0 24l8 0"],E:[28.1,"m8-8l16 0l0 8l-24 0l0-40l24 0l0\
 8l-16 0l0 8l12 0l0 8l-12 0"],F:[28.1,"m8-24l12 0l0 8l-12 0l0 16l-8 0l0-40l24 0l0 8l-16 0"],G:[32.1,"m12-24l16 0l0 20l-4 0l0 4l-20 0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4\
l-8 0l0 4l-4 0l0 16l4 0l0 4l8 0l0-8l-8 0"],H:[32.1,"m8-24l12 0l0-16l8 0l0 40l-8 0l0-16l-12 0l0 16l-8 0l0-40l8 0"],I:[12.1,"m0-40l8 0l0 40l-8 0"],J:[28.1,"m8-8l4 0l0-4l4 0l0-28l8 0l\
0 36l-4 0l0 4l-16 0l0-4l-4 0l0-8l8 0"],K:[28.1,"m12-16l-4 0l0 16l-8 0l0-40l8 0l0 16l4 0l0-4l4 0l0-12l8 0l0 12l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 16l-8 0l0-12l-4 0"],L:[24.1,"m8-8l12 0\
l0 8l-20 0l0-40l8 0"],M:[40.2,"m16-20l-4 0l0-4l-4 0l0 24l-8 0l0-40l8 0l0 4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l4 0l0-4l8 0l0 40l-8 0l0-24l-4 0l0 4l-4 0l0 4l-4 0"],N:[36.2,"m16-12l-4 0l\
0-8l-4 0l0 20l-8 0l0-40l12 0l0 8l4 0l0 8l4 0l0 8l4 0l0-24l8 0l0 40l-12 0l0-4l-4 0"],O:[32.1,"m0-36l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4\
l-4 0l0 16l4 0l0 4l4 0"],P:[32.1,"m0-40l24 0l0 4l4 0l0 20l-4 0l0 4l-16 0l0 12l-8 0m20-32l-12 0l0 12l12 0"],Q:[32.1,"m16-12l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0m-4 8l-8 \
0l0-4l-4 0l0-32l4 0l0-4l20 0l0 4l4 0l0 32l-8 0l0 4l8 0l0 8l-12 0l0-4l-4 0"],R:[32.1,"m0-40l24 0l0 4l4 0l0 16l-4 0l0 4l4 0l0 16l-8 0l0-12l-12 0l0 12l-8 0m20-20l0-12l-12 0l0 12"],S:[
32.1,"m0-12l8 0l0 4l12 0l0-8l-16 0l0-4l-4 0l0-16l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 8l16 0l0 4l4 0l0 16l-4 0l0 4l-20 0l0-4l-4 0"],T:[28.1,"m8-32l-8 0l0-8l24 0l0 8l-8 0l0 32l\
-8 0"],U:[32.1,"m16-12l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],V:[32.1,"m16-16l4 0l0-24l8 0l0 28l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0l0-4\
l-4 0l0-28l8 0l0 24l4 0l0 4l4 0"],W:[44.2,"m0-40l8 0l0 28l8 0l0-28l8 0l0 28l8 0l0-28l8 0l0 32l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-8 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0"],X:[32.1,
"m0-16l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-12l8 0l0 8l4 0l0 4l4 0l0-4l4 0l0-8l8 0l0 12l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 16l-8 0l0-12l-4 0l0-4l-4 0l0 4l-4 0l0 12l-8 0"],Y:[36.2,"m12-12l-\
4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l8 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 12l-8 0"],Z:[36.2,"m0-12l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-20 0l0-8l32 0l0 12l\
-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l20 0l0 8l-32 0"],"[":[20.1,"m8 0l8 0l0 4l-16 0l0-44l16 0l0 4l-8 0"],"\\":[24.1,"m20-4l0 12l-8 0l0-12l-4 0l0-12l-4 0l0-12l-4 0l0-12l8 0l\
0 12l4 0l0 12l4 0l0 12"],"]":[20.1,"m8 0l0-36l-8 0l0-4l16 0l0 44l-16 0l0-4"],"^":[32.1,"m0-28l4 0l0-4l4 0l0-4l12 0l0 4l4 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0-4l-4 0l0 4l-4 0l0 4l-8 0"],_:[
32.1,"m0 8l0-8l28 0l0 8"],"`":[12.1,"m8-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0"],a:[32.1,"m4-4l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-1\
2 0m4-8l12 0l0-4l-12 0"],b:[32.1,"m8-8l12 0l0-16l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-24 0l0-40l8 0"],c:[32.1,"m20-12l8 0l0 8l-4 0l0 4l-20 0l0-4l-4 0l0-24l4 0l0-4l20 0l0 4\
l4 0l0 8l-8 0l0-4l-12 0l0 16l12 0"],d:[32.1,"m20-32l0-8l8 0l0 40l-8 0l0-4l-4 0l0 4l-12 0l0-4l-4 0l0-24l4 0l0-4m16 24l0-16l-12 0l0 16"],e:[32.1,"m0-28l4 0l0-4l20 0l0 4l4 0l0 16l-20 \
0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],f:[24.1,"m0-28l4 0l0-8l4 0l0-4l12 0l0 8l-8 0l0 4l8 0l0 8l-8 0l0 20l-8 0l0-20l-4 0"],g:[32.1,"m0 0l20 0l0-8l-4 0l0 4l-12\
 0l0-4l-4 0l0-20l4 0l0-4l24 0l0 36l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-12l-12 0"],h:[32.1,"m8-28l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-40l8 0"],i:[12.1,"m0-40l8 0l0\
 8l-8 0m0 4l8 0l0 28l-8 0"],j:[16.1,"m4-40l8 0l0 8l-8 0m-4 32l4 0l0-28l8 0l0 32l-4 0l0 4l-8 0"],k:[28.1,"m12-16l-4 0l0 16l-8 0l0-40l8 0l0 20l4 0l0-4l4 0l0-8l8 0l0 8l-4 0l0 4l-4 0l0\
 4l4 0l0 4l4 0l0 12l-8 0l0-12l-4 0"],l:[12.1,"m0-40l8 0l0 40l-8 0"],m:[44.2,"m8-28l4 0l0-4l8 0l0 4l8 0l0-4l8 0l0 4l4 0l0 28l-8 0l0-24l-8 0l0 24l-8 0l0-24l-8 0l0 24l-8 0l0-32l8 0"],
n:[32.1,"m8-28l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-32l8 0"],o:[32.1,"m0-28l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],p:[32.1,"m8-8\
l12 0l0-16l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-16 0l0 8l-8 0l0-40l8 0"],q:[32.1,"m28-32l0 40l-8 0l0-12l-4 0l0 4l-12 0l0-4l-4 0l0-24l4 0l0-4m16 24l0-16l-12 0l0 16"],r:[28.1,
"m16-24l-4 0l0 4l-4 0l0 20l-8 0l0-32l8 0l0 4l4 0l0-4l8 0l0 4l4 0l0 4l-4 0l0 4l-4 0"],s:[28.1,"m4-4l-4 0l0-4l16 0l0-4l-12 0l0-4l-4 0l0-12l4 0l0-4l16 0l0 4l4 0l0 4l-16 0l0 4l12 0l0 4\
l4 0l0 12l-4 0l0 4l-16 0"],t:[24.1,"m0-28l4 0l0-8l4 0l0-4l4 0l0 12l8 0l0 8l-8 0l0 12l8 0l0 8l-12 0l0-4l-4 0l0-16l-4 0"],u:[32.1,"m16 0l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 \
32l-8 0l0-4l-4 0"],v:[32.1,"m8-8l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0"],w:[44.2,"m4-8l-4 0l0-24l8 0l0 20l4 0l0 4l4\
 0l0-24l8 0l0 24l4 0l0-4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-8 0l0-4l-8 0l0 4l-8 0l0-4l-4 0"],x:[32.1,"m0-12l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-8l8 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l8 0l\
0 8l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 12l-8 0l0-8l-4 0l0-4l-4 0l0 4l-4 0l0 8l-8 0"],y:[28.1,"m0 0l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l\
0 4l-4 0l0 4l-4 0l0 4l-8 0"],z:[32.1,"m0-8l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l-16 0l0-8l28 0l0 12l-4 0l0 4l-4 0l0 4l-4 0l0 4l12 0l0 8l-28 0"],"{":[20.1,"m8 4l-4 0l0-16l-4 0l0-8l4 0l0-\
16l4 0l0-4l8 0l0 4l-4 0l0 16l-4 0l0 8l4 0l0 16l4 0l0 4l-8 0"],"|":[12.1,"m0-40l8 0l0 48l-8 0"],"}":[20.1,"m4 4l0-16l4 0l0-8l-4 0l0-16l-4 0l0-4l8 0l0 4l4 0l0 16l4 0l0 8l-4 0l0 16l-4\
 0l0 4l-8 0l0-4"],"~":[32.1,"m0-24l4 0l0-4l12 0l0 4l8 0l0-4l4 0l0 12l-4 0l0 4l-12 0l0-4l-8 0l0 4l-4 0"],"¡":[12.1,"m8-32l-8 0l0-8l8 0m0 40l-8 0l0-28l8 0"],"¢":[32.1,"m12-4l-8 0l0\
-4l-4 0l0-20l4 0l0-4l8 0l0-4l4 0l0 4l8 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0 12l4 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m-4-12l4 0l0-12l-4 0"],"£":[28.1,"m0-12l4 0l0-4l-4 0l0-4l4 0l0-16l4 0\
l0-4l12 0l0 4l4 0l0 8l-8 0l0-4l-4 0l0 12l8 0l0 4l-8 0l0 4l-4 0l0 4l16 0l0 8l-24 0"],"¥":[36.2,"m4-8l8 0l0-4l-8 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-16l8 0l0 12l4 0l0 4l8 0l0-4l4 0l0-12l8\
 0l0 16l-4 0l0 4l-4 0l0 4l4 0l0 4l-8 0l0 4l8 0l0 4l-8 0l0 4l-8 0l0-4l-8 0"],"§":[28.1,"m16-20l-8 0l0 8l8 0m-16 8l4 0l0 4l12 0l0-4l-8 0l0-4l-4 0l0-4l-4 0l0-8l4 0l0-8l-4 0l0-8l4 0l0\
-4l16 0l0 4l4 0l0 8l-4 0l0-4l-12 0l0 4l8 0l0 4l4 0l0 4l4 0l0 8l-4 0l0 8l4 0l0 8l-4 0l0 4l-16 0l0-4l-4 0"],"¨":[20.1,"m12-44l8 0l0 8l-8 0m-12-8l8 0l0 8l-8 0"],"©":[48.2,"m8-8l4 0l\
0 4l20 0l0-4l4 0l0-20l-4 0l0-4l-20 0l0 4l-4 0m8 16l-4 0l0-12l4 0l0-4l12 0l0 8l-8 0l0 4l8 0l0 8l-12 0m-12 4l-4 0l0-28l4 0l0-4l4 0l0-4l28 0l0 4l4 0l0 4l4 0l0 28l-4 0l0 4l-4 0l0 4l-28\
 0l0-4l-4 0"],ª:[32.1,"m4-4l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],"«":[44.2,"m16-4l-4 0l0-4l-4 0l0-4l-4 0l0-\
4l-4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 4l-4 0m20 4l-4 0l0-4l-4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l\
-4 0l0 4l4 0l0 4l4 0l0 4l-4 0"],"®":[36.2,"m0-36l4 0l0-4l24 0l0 4l4 0l0 24l-4 0l0 4l-24 0l0-4l-4 0m12-16l8 0l0 4l-4 0l0 4l-4 0m12 4l0-16l-16 0l0 16"],"¯":[20.1,"m0-48l20 0l0 8l-2\
0 0"],"°":[28.1,"m8-28l-4 0l0-4l-4 0l0-8l4 0l0-4l4 0l0-4l8 0l0 4l4 0l0 4l4 0l0 8l-4 0l0 4l-4 0l0 4l-8 0m8-8l0-8l-8 0l0 8"],"´":[12.1,"m0-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0"],
"¶":[28.1,"m20-40l4 0l0 40l-4 0m-20-36l4 0l0-4l12 0l0 40l-4 0l0-20l-8 0l0-4l-4 0"],"·":[12.1,"m0-24l8 0l0 8l-8 0"],"¸":[8,"m0 0l4 0l0 4l-4 0m4 0l4 0l0 12l-8 0l0-8l4 0"],º:[32.1,
"m0-28l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],"»":[44.2,"m20-8l0-4l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 4l-4 \
0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0-4m-20 4l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4"],"¿":[28.1,"m16-32l-8 0l0\
-8l8 0m-4 28l-4 0l0 4l8 0l0-4l8 0l0 8l-4 0l0 4l-16 0l0-4l-4 0l0-12l4 0l0-4l4 0l0-8l8 0l0 12l-4 0"],À:[32.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 36l12 0l0-8l-4 0l0-4l-4\
 0l0 4l-4 0m-8-4l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0"],Á:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-16 28l4 0l0-4l4 0l0-4l4 0l0-4l4 \
0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Â:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 16l4\
 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ã:[32.1,"m16-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4\
 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 16l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ä:[32.1,"m4-52l\
8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-16 16l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Å:[32.1,"m16-48l0-4l-\
4 0l0 4m-12 20l4 0l0-4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 28l-8 0l0-8l-12 0l0 8l-8 0m8-56l12 0l0 12l-12 0m0 28l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Æ:[52.2,"m0-28l4 0l0-4l\
4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-8l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0l0 8l16 0l0 8l-28 0l0-8l-12 0l0 8l-8 0m8-16l12 0l0-8l-4 0l0-4l-4 0l0 4l-4 0"],Ç:[32.1,"m12 0l-8 0l0-4l-4 0\
l0-32l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-8 0l0 4l-4 0l0 16l4 0l0 4l8 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m0 4l4 0l0-4l4 0l0 12l-8 0"],È:[28.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0\
l0 4l4 0m-8 44l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],É:[28.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-8 48l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],
Ê:[28.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m4 36l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],Ë:[28.1,"m4-52l8 0l0 8l-8 0m12-8l8 0l0 \
8l-8 0m-8 36l16 0l0 8l-24 0l0-40l24 0l0 8l-16 0l0 8l12 0l0 8l-12 0"],Ì:[12.1,"m8-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 12l8 0l0 40l-8 0"],Í:[12.1,"m12-56l0 8l-4 0l0 4l-4 0l\
0-8l4 0l0-4m-8 16l8 0l0 40l-8 0"],Î:[16.1,"m0-52l4 0l0-4l8 0l0 4l4 0l0 8l-4 0l0-4l-8 0l0 4l-4 0m4 4l8 0l0 40l-8 0"],Ï:[16.1,"m12-52l8 0l0 8l-8 0m-16-8l8 0l0 8l-8 0m8 4l8 0l0 40l-\
8 0"],Ð:[36.2,"m0-24l4 0l0-16l24 0l0 4l4 0l0 32l-4 0l0 4l-24 0l0-16l-4 0m20 4l4 0l0-16l-4 0l0-4l-8 0l0 8l8 0l0 8l-8 0l0 8l8 0"],Ñ:[36.2,"m20-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4\
l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-4 32l-4 0l0-8l-4 0l0 20l-8 0l0-40l12 0l0 8l4 0l0 8l4 0l0 8l4 0l0-24l8 0l0 40l-12 0l0-4l-4 0"],Ò:[32.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0\
l0-8l4 0l0 4l4 0m-16 16l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ó:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-16\
 20l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ô:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l\
0 4l-8 0m-4 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Õ:[32.1,"m16-48l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l\
4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],Ö:[32.1,"m4-52l8 0l0 8l-8 0m1\
2-8l8 0l0 8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 32l-4 0l0 4l-20 0l0-4l-4 0m16-8l4 0l0-16l-4 0l0-4l-4 0l0 4l-4 0l0 16l4 0l0 4l4 0"],"×":[32.1,"m4-4l0-4l-4 0l0-4l4 0l0-4l4 0l0-4l-4 0l\
0-4l-4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0 4l4 0l0 4l4 0l0 4l-4 0l0 4l-4 0l0-4l-4 0l0-4l-4 0l0 4l-4 0l0 4"],Ø:[48.2,"m16-20l4 0l0-4l8 0l0\
-4l-4 0l0-4l-4 0l0 4l-4 0m-16 16l4 0l0-4l4 0l0-20l4 0l0-4l20 0l0 4l4 0l0 4l8 0l0 4l-4 0l0 4l-4 0l0 20l-4 0l0 4l-20 0l0-4l-4 0l0-4l-8 0m24-4l4 0l0-8l-4 0l0 4l-8 0l0 4l4 0l0 4l4 0"],
Ù:[32.1,"m16-48l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m0 40l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ú:[32.1,"m20-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m0 4\
4l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Û:[32.1,"m4-48l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m12 32l4 0l0-28l8 0l0 36l-4 0l\
0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ü:[32.1,"m4-52l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m0 32l4 0l0-28l8 0l0 36l-4 0l0 4l-20 0l0-4l-4 0l0-36l8 0l0 28l4 0l0 4l4 0"],Ý:[36.2,"m\
24-56l0 8l-4 0l0 4l-4 0l0-8l4 0l0-4m-8 44l-4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l8 0l0-4l4 0l0-16l8 0l0 20l-4 0l0 4l-4 0l0 4l-4 0l0 12l-8 0"],Þ:[32.1,"m24-28l4 0l0 12l-4 0l0\
 8l-16 0l0 8l-8 0l0-40l8 0l0 8l16 0m-4 8l-12 0l0 8l12 0"],ß:[32.1,"m12-8l8 0l0-8l-8 0l0-8l8 0l0-8l-12 0l0 32l-8 0l0-36l4 0l0-4l20 0l0 4l4 0l0 12l-4 0l0 4l4 0l0 16l-4 0l0 4l-12 0"],
à:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-12 40l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],á:[32.1,"\
m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-4 32l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0m4-8l12 0l0-4l-12 0"],â:[32.1,"m4-40l4 0l0-\
4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m4 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0"],ã:[32.1,
"m16-40l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-8 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8\
 0l0-4l-4 0l0 4l-12 0"],ä:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-8 28l12 0l0-4l-12 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-1\
2 0"],å:[32.1,"m8-48l12 0l0 12l-12 0m0 28l12 0l0-4l-12 0m8-32l-4 0l0 4l4 0m-12 36l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0 28l-8 0l0-4l-4 0l0 4l-12 0"],æ:[48.2,
"m36-24l-8 0l0 4l8 0m-28 12l8 0l0-4l-8 0m-4 8l-4 0l0-12l4 0l0-4l16 0l0-4l-20 0l0-4l4 0l0-4l20 0l0 4l4 0l0-4l12 0l0 4l4 0l0 16l-16 0l0 4l16 0l0 4l-4 0l0 4l-20 0l0-4l-4 0l0 4l-12 0"],
ç:[32.1,"m12 0l-8 0l0-4l-4 0l0-24l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 16l12 0l0-4l8 0l0 8l-4 0l0 4l-8 0l0 4l-4 0m0 4l4 0l0-4l4 0l0 12l-8 0"],è:[32.1,"m16-40l4 0l0 4l-8 0l0-\
4l-4 0l0-8l4 0l0 4l4 0m-16 16l4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],é:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-8 8l\
4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ê:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 8l4 0l0\
-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ë:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 16l-20 0l0 4l20 0l\
0 4l-4 0l0 4l-20 0l0-4l-4 0m8-16l12 0l0-4l-12 0"],ì:[12.1,"m8-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m-8 16l8 0l0 28l-8 0"],í:[12.1,"m0-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m\
0 8l8 0l0 28l-8 0"],î:[16.1,"m0-44l4 0l0-4l8 0l0 4l4 0l0 8l-4 0l0-4l-8 0l0 4l-4 0m4 8l8 0l0 28l-8 0"],ï:[16.1,"m12-44l8 0l0 8l-8 0m-16-8l8 0l0 8l-8 0m8 8l8 0l0 28l-8 0"],ð:[32.1,
"m20-40l4 0l0 4l-4 0m-12 0l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0l0-16l4 0l0-4l12 0l0-4l-4 0l0-4l-4 0m12 24l0-8l-12 0l0 8"],ñ:[32.1,"m16-40l-4 0l0-4l-4 0\
l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-8 8l4 0l0-4l12 0l0 4l4 0l0 28l-8 0l0-24l-12 0l0 24l-8 0l0-32l8 0"],ò:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4\
 0l0 4l4 0m4 20l-12 0l0 16l12 0m-20-20l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0"],ó:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m12 12l-12 0l0 16l12 0m-20-20l4 0l0-\
4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0"],ô:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m-4 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m\
20-20l-12 0l0 16l12 0"],õ:[32.1,"m16-40l-4 0l0-4l-4 0l0 4l-4 0l0-8l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 4l-4 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20\
-20l-12 0l0 16l12 0"],ö:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m-16 8l4 0l0-4l20 0l0 4l4 0l0 24l-4 0l0 4l-20 0l0-4l-4 0m20-20l-12 0l0 16l12 0"],"÷":[28.1,"m8-36l8 0l0 8l-8 0m\
-8 4l24 0l0 8l-24 0m8 4l8 0l0 8l-8 0"],ø:[40.2,"m20-16l0 4l-8 0l0 4l12 0l0-8m-12 0l4 0l0-4l8 0l0-4l-12 0m-12 16l4 0l0-20l4 0l0-4l20 0l0 4l4 0l0-4l4 0l0 8l-4 0l0 20l-4 0l0 4l-20 0l\
0-4l-4 0l0 4l-4 0"],ù:[32.1,"m16-40l4 0l0 4l-8 0l0-4l-4 0l0-8l4 0l0 4l4 0m0 44l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ú:[32.1,"m8-40l4 0l0-4l4 0l0-4l4 0l\
0 8l-4 0l0 4l-8 0m8 36l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],û:[32.1,"m4-40l4 0l0-4l4 0l0-4l4 0l0 4l4 0l0 4l4 0l0 4l-8 0l0-4l-4 0l0 4l-8 0m12 36l-12 0l0-\
4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ü:[32.1,"m4-44l8 0l0 8l-8 0m12-8l8 0l0 8l-8 0m0 36l-12 0l0-4l-4 0l0-28l8 0l0 24l12 0l0-24l8 0l0 32l-8 0l0-4l-4 0"],ý:[28.1,
"m8-40l4 0l0-4l4 0l0-4l4 0l0 8l-4 0l0 4l-8 0m-8 36l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 0l0 4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-8 0"],þ:[32.1,"m8-8l1\
2 0l0-16l-12 0m0-4l4 0l0-4l12 0l0 4l4 0l0 24l-4 0l0 4l-16 0l0 8l-8 0l0-48l8 0"],ÿ:[28.1,"m0-48l8 0l0 8l-8 0m16-8l8 0l0 8l-8 0m-16 40l4 0l0-4l4 0l0-4l-4 0l0-4l-4 0l0-20l8 0l0 16l4 \
0l0 4l4 0l0-20l8 0l0 24l-4 0l0 4l-4 0l0 4l-4 0l0 4l-4 0l0 4l-8 0"],"–":[32.1,"m0-24l28 0l0 8l-28 0"],"—":[44.2,"m0-24l40 0l0 8l-40 0"],"‘":[12.1,"m4-40l4 0l0 4l-4 0m-4 0l4 0l\
0 4l4 0l0 8l-8 0"],"’":[12.1,"m4-32l-4 0l0-8l8 0l0 12l-4 0m-4 0l4 0l0 4l-4 0"],"“":[24.1,"m4-40l4 0l0 4l-4 0m12-4l4 0l0 4l-4 0m-16 0l4 0l0 4l4 0l0 8l-8 0m12-12l4 0l0 4l4 0l0 8l\
-8 0"],"”":[24.1,"m4-32l-4 0l0-8l8 0l0 12l-4 0m12-4l-4 0l0-8l8 0l0 12l-4 0m-16 0l4 0l0 4l-4 0m12-4l4 0l0 4l-4 0"],"•":[16.1,"m0-28l12 0l0 12l-12 0"],"…":[36.2,"m12-8l8 0l0 8l\
-8 0m12-8l8 0l0 8l-8 0m-24-8l8 0l0 8l-8 0"],"€":[36.2,"m0-16l4 0l0-4l-4 0l0-4l4 0l0-8l4 0l0-4l20 0l0 4l4 0l0 8l-8 0l0-4l-12 0l0 4l8 0l0 4l-8 0l0 4l8 0l0 4l-8 0l0 4l12 0l0-4l8 0l0\
 8l-4 0l0 4l-20 0l0-4l-4 0l0-8l-4 0"]}},NUNITO={em:250,letters:{" ":[67.8,""],"!":[62,"m31-51q-5 0-2-3q-3-3 0-5l-8-96q-1-9 5-6q5-5 9 0q9 0 5 5q5 6-1 9l-8 96q0 5-3 3q-2 3-5 0m0 52q-\
8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],'"':[112,"m30-102q-4 0-3-3q-4-3 0-6l-5-46q-1-8 5-5q5-5 7 0q6 0 3 2q4 2 2 5q2 4 0 5l-5 46q0 6-4 3q-3 3-5 0m52 0q-\
5 0-3-3q-4-3 0-6l-5-46q-1-8 5-5q5-5 8 0q5 0 4 2q3 2 2 5q2 4 0 5l-5 46q0 6-3 3q-4 3-4 0"],"#":[150,"m32 2q-6 0-2-4q-2-3 0-6l7-34l11 2l-18 0q-4 0-3-1q-3-1-1-3q-1-2 0-3q0-5 3-2q3-3 6 \
0l21 0l-11 2l11-57l8 3l-24 0q-4 0-3-1q-2-2-2-2q-1-2 0-4q0-4 3-3q3-2 6 0l28 0l-9 2l7-35q1-5 3-3q3-2 5 0q5 0 3 3q2 3-1 6l-6 31l32 0l6-33q1-5 3-3q4-2 4 0q6 0 2 3q2 3-1 6l-6 33l-8-2l15\
 0q4 0 3 1q3 1 1 2q1 2 0 3q0 5-3 3q-3 3-6 0l-19 0l9-3l-11 57l-8-2l24 0q4 0 3 1q2 1 2 3q1 2 0 3q0 5-3 2q-3 3-6 0l-28 0l9-2l-7 37q-1 5-3 3q-3 2-6 0q-5 0-2-3q-3-4 2-6l6-32l-32 0l-6 35\
q-1 5-3 3q-4 2-4 0m22-65l32 0l10-52l-32 0"],$:[150,"m78 31q-6 0-4-4q-3-3 0-6l0-22l6 6q-17-1-14-4q-13-4-9-5q-5-3-2-4q-1-4 0-5q0-4 3-3q3-3 4-1q4-1 5 3q7 4 11 4q12 3 16 0q12 0 8-2q8-4\
 3-5q4-5 0-7q0-5-2-4q-3-4-6-4q-5-3-10-2l-27-5q-23-6-11-11q-11-12 0-19q0-15 7-11q7-12 14-7q12-7 18-1l-5 3l0-20q0-6 3-3q4-4 6 0q5 0 3 4q4 3 0 6l0 20l-5-4q11 1 12 4q13 4 9 7q4 3 2 4q1\
 4-1 3q-1 4-3 2q-3 3-4 0q-4 1-5-3q-8-5-8-2q-10-3-12 0q-16 0-9 7q-9 8 0 11q0 9 5 5q6 5 13 3l27 6q24 5 11 11q12 12 0 18q0 15-8 11q-7 11-12 7q-13 6-17 2l5-5l0 22q0 6-4 3q-3 4-5 0"],"%":[
236.2,"m82-2q-2 4-4 2q-4 1-3-1q-4 0-2-3q-3-3 0-4q-1-4 3-4l92-160q2-4 4-2q4-2 3 1q4 1 2 3q3 3 0 4q1 4-3 4m-118 91q-22 0-11-15q-12-14 0-25q0-17 5-12q6-12 10-6q10-7 14 0q20 0 12 15q12\
 14 0 25q0 17-5 12q-5 12-10 6q-10 7-14 0m0-21q6 0 4-4q4-3 2-7q2-8 0-11q0-17-4-8q-6-8-8 0q-6 0-5 4q-4 3-2 7q-3 8 0 11q0 17 6 8q4 8 10 0m125 94q-21 0-12-14q-12-14 0-26q0-16 6-12q5-12\
 10-7q10-6 14 0q21 0 12 14q12 15 0 24q0 17-6 12q-5 13-10 6q-10 6-14 0m0-20q6 0 4-4q5-4 2-7q2-7 0-12q0-16-5-8q-5-8-9 0q-6 0-4 3q-5 4-2 7q-2 7 0 11q0 18 5 8q5 8 9 0"],"&":[181.5,"m75\
 2q-19 0-13-6q-14-6-7-10q-8-11 0-14q0-9 3-7q2-7 5-7q4-6 7-6q7-5 8-5l8-5l-4 6q-11-10-5-10q-5-10 0-11q0-12 6-10q6-9 11-6q11-5 15 0q20 0 12 11q12 10 0 18q0 9-3 9q-4 8-8 8q-9 8-13 7l0-\
7l43 45l-7 0q3-5 2-7q3-7 2-7q2-8 1-8q1-7 3-3q3-3 6 0q7 0 3 4q3 4 0 6q-2 12-3 11q-3 10-4 9q-4 10-5 7l-1-7l24 24q5 4 0 5q0 5-4 3q-3 3-6 0q-6 0-4-2q-3-2-4-4l-16-17l7 0q-10 12-15 7q-15\
 6-17 0m2-24q12 0 9-5q10-5 8-9l-1 8l-52-53l13 1l-7 5q-9 4-5 5q-5 5-2 6q-3 6 0 6q0 12 9 7q8 7 15 0m5-134q-9 0-5 5q-6 5 0 8q0 5 2 4q1 5 4 4q3 5 7 7l-7 0q10-6 7-5q6-5 3-4q2-5 0-6q0-9-\
5-4q-5-4-8 0"],"'":[60.8,"m30-102q-4 0-3-3q-4-3 0-6l-5-46q-1-8 5-5q5-5 7 0q6 0 3 2q4 2 2 5q2 4 0 5l-5 46q0 6-4 3q-3 3-5 0"],"(":[89.5,"m54 41q-15-25-7-27q-7-27 0-28q0-18 3-18q3-19 \
7-17q6-18 10-16q3-5 5-1q4-1 4 2q4 1 2 5q2 5-2 7q-6 16-4 15q-4 16-2 15q-2 15 0 16q0 16 2 16q2 15 4 15q4 16 6 16q2 7-2 4q-2 5-4 2q-4 2-4-2q-5-1-3-4"],")":[89.5,"m35 41q-3 4-4 1q-5 2-\
4-2q-4-2-2-5q-2-4 3-7q6-16 4-16q3-15 2-15q2-16 0-16q0-16-2-15q-2-15-4-16q-4-15-5-16q-3-7 2-5q2-5 4-1q5-2 4 1q4 1 3 5q15 24 8 27q6 27 0 28q0 19-3 18q-3 18-6 18q-6 17-11 17"],"*":[113.2,
"m32-90q-5-2-1-4q0-5 3-5l16-24l4 6l-29 2q-6 0-3-2q-4-3 0-5q0-5 4-3q3-3 6 1l29 2l-4 6l-16-25q-3-5 0-4q1-4 5-3q4-3 4 2q4 2 3 6l11 24l-3 0l11-24q3-6 4-2q4-2 5 3q4 3 1 4q1 4-4 6l-16 24\
l-4-6l29-2q6-1 3 3q4 3 0 5q0 5-4 3q-3 2-6 0l-29-2l4-6l16 24q4 5-1 4q-1 5-4 2q-5 3-4-2q-4-2-3-5l-11-24l3 0l-11 24q-3 5-4 2q-4 2-4-3"],"+":[150,"m75-8q-5 0-4-3q-2-3 0-6l0-41l-41 0q-5\
 0-3-3q-3-2 0-6q0-5 3-3q3-3 5 0l41 0l0-39q0-6 2-3q4-3 5 0q6 0 3 3q2 3 0 6l0 39l41 0q5 0 3 3q3 3 0 5q0 6-3 2q-3 3-5 0l-41 0l0 41q0 6-2 3q-3 3-6 0"],",":[62,"m35 27q-3 4-4 0q-3 1-3-2\
q-3-2 0-4q0-3 3-5q5-6 2-6q2-6 0-5l1 8q-9 0-5-5q-6-5 0-9q0-8 6-5q4-5 9 0q9 0 5 6q5 6 0 11q0 6-1 6q-1 7-4 7q-3 7-6 7"],"-":[108.5,"m28-54q-6 0-3-4q-4-4 0-5q0-5 4-4q3-4 6 0l53 0q5 0 4\
 4q4 4 0 5q0 5-4 4q-4 4-5 0"],".":[62,"m31 1q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"/":[78.2,"m22 7q-2 5-3 2q-3 2-4 0q-4 0-3-2q-3-2-2-3q-1-4 1-5l58-1\
79q2-5 3-2q3-2 4 0q4 0 3 2q3 2 2 3q1 4-1 5"],0:[150,"m75 2q-31 0-17-23q-16-24 0-43q0-30 7-20q8-20 14-10q14-11 21 0q31 0 17 23q16 23 0 44q0 29-7 21q-8 20-14 11q-14 10-21 0m0-26q17 0\
 8-16q8-15 0-34q0-33-8-15q-8-15-17 0q-17 0-8 15q-8 15 0 33q0 34 8 15q8 16 17 0"],1:[150,"m39 0q-7 0-3-4q-4-3 0-7q0-6 4-3q3-3 7 0l28 0l0-123l15 0l-36 22q-5 3-4-1q-4-1-3-2q-3-3-1-4q-\
1-4 2-4q1-5 5-2l35-21q4-3 6-2q4-2 5 0q5 0 4 3q3 3 0 6l0 140l25 0q7 0 4 3q3 3 0 6q0 7-3 3q-4 4-7 0"],2:[150,"m33 0q-8 0-3-4q-4-3 0-7q0-4 2-4q2-4 5-5l50-53q11-12 6-10q4-10 0-10q0-13-\
7-6q-8-7-15 0q-9 0-8 3q-9 2-8 6q-5 3-4-1q-4 0-3-3q-2-3-2-4q0-4 1-4q1-4 5-3q11-7 13-4q13-4 14 0q19 0 13 6q13 6 7 11q6 11 0 15q0 11-3 10q-3 10-7 10q-7 11-11 11l-47 49l0-8l73 0q7 0 4 \
3q3 3 0 6q0 7-3 3q-4 4-7 0"],3:[150,"m72 2q-14 0-14-3q-15-3-11-8q-5-3-1-4q-2-4 1-4q1-4 2-3q3-2 5-1q4-1 5 3q11 6 9 2q9 3 10 0q12 0 7-4q7-2 4-6q4-6 0-9q0-13-8-6q-8-6-16 0l-16 0q-8 0-\
3-3q-4-4 0-6q0-6 4-4q3-3 8 0l12 0q10 0 7-3q7-3 3-6q4-6 0-8q0-12-8-6q-7-6-15 0q-9 0-8 2q-8 2-10 6q-4 3-5-1q-4 0-3-3q-2-3-1-3q-1-4 1-4q2-5 5-2q10-8 13-3q13-4 14 0q18 0 13 6q13 5 7 11\
q7 10 0 15q0 10-4 9q-4 9-7 6q-7 6-11 2l0-3q18 3 10 12q10 12 0 18q0 15-7 12q-8 11-14 6q-15 6-19 0"],4:[150,"m103 2q-7 0-4-4q-5-4 0-8l0-20l-61 0q-8 0-5-3q-5-3 0-7q0-4 3-5q2-4 5-8l69-\
100q3-5 4-3q5-2 5 0q7 0 4 4q4 4 0 8l0 102l13 0q7 0 3 3q4 4 0 6q0 7-4 3q-3 3-7 0l-13 0l0 20q0 8-4 4q-4 4-8 0m-16-62l0-78l7 0l-58 86l0-8"],5:[150,"m76 2q-13 0-13-3q-14-3-12-8q-4-3-2-\
4q-2-4 1-4q1-4 3-3q3-3 4-1q4 0 5 3q9 5 10 3q9 3 11 0q10 0 8-4q8-4 4-7q4-7 0-8q0-14-9-9q-9-9-14 0q-8 0-8 3q-7 3-7 6q-3 2-3 2q-4 2-4 0q-6 0-3-4q-3-3 0-5l0-82q0-7 3-4q4-3 7 0l82 0q6 0\
 4 3q4 3 0 7q0 6-4 4q-4 3-6 0l-65 0l0 56l-9 0q7-8 11-5q10-5 13 0q17 0 12 7q13 7 7 13q6 13 0 16q0 18-7 13q-8 13-14 7q-15 7-20 0"],6:[150,"m82 2q-22 0-16-10q-15-10-8-20q-8-19 0-28q0-\
23 5-17q5-17 10-12q10-12 14-6q14-7 18 0q11 0 11 4q11 3 10 7q4 2 2 4q1 4-1 4q-1 4-2 3q-3 3-4 0q-4 1-5-3q-8-5-8-2q-7-2-8 0q-14 0-10 7q-10 7-5 13q-5 14 0 20l0 19l-4 0q2-13 7-9q6-9 10-\
5q10-5 13 0q15 0 11 7q12 8 7 12q7 13 0 17q0 16-8 14q-7 13-13 8q-13 7-17 0m-2-25q9 0 7-4q6-4 4-7q4-8 0-9q0-10-4-7q-4-8-6-4q-7-4-9 0q-9 0-7 4q-7 4-4 8q-3 7 0 10q0 9 3 8q4 7 7 4q7 4 9\
 0"],7:[150,"m43 2q-6 0-3-3q-4-3-1-4q-1-5 3-5l76-142l0 10l-81 0q-7 0-4-3q-3-3 0-7q0-6 3-4q4-3 7 0l96 0q7 0 5 3q4 4 0 6q0 6-2 4q-1 4-3 5l-71 136q-3 5-4 3q-4 2-7 0"],8:[150,"m75 2q-2\
1 0-14-5q-15-6-8-11q-7-12 0-16q0-12 5-10q5-9 9-6q9-6 11-2l0 5q-16-3-9-12q-10-12 0-16q0-15 8-11q7-11 14-5q13-6 19 0q19 0 14 6q13 5 8 11q7 11 0 15q0 11-4 9q-4 9-8 6q-8 6-11 2l0-5q18 \
3 11 12q10 12 0 18q0 16-7 12q-8 11-15 6q-14 5-21 0m0-24q18 0 9-7q9-7 0-14q0-13-9-7q-9-7-18 0q-17 0-10 7q-9 7 0 13q0 14 9 7q10 7 17 0m0-80q10 0 7-3q7-3 4-6q3-6 0-8q0-12-8-7q-8-7-15 \
0q-15 0-8 7q-8 7 0 12q0 12 8 7q8 7 15 0"],9:[150,"m61 2q-11 0-11-3q-11-3-10-7q-4-3-2-4q-1-4 1-3q1-4 2-3q3-3 4-1q4 0 5 2q8 6 8 2q7 2 8 0q14 0 10-7q10-7 5-14q5-13 0-20l0-19l4 0q-2 12\
-7 10q-6 9-10 5q-10 5-13 0q-14 0-12-7q-12-8-7-13q-7-13 0-16q0-17 8-13q7-14 13-7q14-8 16 0q22 0 16 11q15 10 8 19q8 20 0 28q0 22-5 18q-5 17-10 12q-10 12-14 6q-14 6-18 0m9-91q10 0 6-4\
q7-4 4-7q4-8 0-9q0-10-4-7q-4-8-7-4q-6-4-10 0q-8 0-7 4q-7 4-4 8q-4 7 0 10q0 9 4 8q4 7 7 4q7 4 8 0"],":":[62,"m31 1q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0\
m0-87q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 5q-5 6-9 0"],";":[62,"m35 27q-3 4-4 0q-3 1-3-2q-3-2 0-4q0-3 3-5q5-6 2-6q2-6 0-5l1 8q-9 0-5-5q-6-5 0-9q0-8 6-5q4-5 9 0q\
9 0 5 6q5 6 0 11q0 6-1 6q-1 7-4 7q-3 7-6 7m-4-113q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 5q-5 6-9 0"],"<":[150,"m124-13l-100-43q-11-4 0-12q0-6 3-4q3-4 5-2l100-42q5\
-2 3 1q4 1 2 2q2 3 0 4q0 3-2 3q-1 3-5 2l-108 46l0-16l108 46q5 2 1 3q2 3 0 4q0 3-2 3q-2 2-4 2q-3 0-5-1"],"=":[150,"m23-86q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5\
-3 3q-3 3-5 0m-104 50q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5-3 3q-3 3-5 0"],">":[150,"m26-13q-4 1-4 0q-3-2-2-2q-2-3-1-3q0-4 2-3q2-3 4-2l109-46l0 16l-109-46q-4-\
2-2-3q-2-3 0-3q1-4 2-3q2-2 3-1q4-1 4 2l100 42q11 5 0 11q0 6-3 4q-2 4-6 2"],"?":[114.8,"m56-51q-5 0-3-3q-2-3 0-5q0-8 2-7q2-7 4-7q4-7 7-8q5-6 3-4q3-5 2-4q1-5 0-4q0-8-6-5q-6-5-11 0q-1\
0 0-8 3q-8 3-8 4q-6 4-4-1q-4 0-3-3q-3-3-1-4q-1-4 2-4q2-4 6-4q10-7 13-3q13-4 12 0q16 0 12 5q12 6 6 9q7 9 0 13q0 7-2 7q-3 7-4 7q-6 7-8 8q-8 7-5 6q-4 5-2 6q-3 5 0 6q0 3-3 3q-3 2-4 0m-\
1 52q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"@":[237.5,"m122 41q-24 0-20-7q-20-8-15-14q-14-15-8-20q-7-19 0-25q0-25 8-21q8-20 14-15q16-15 20-8q21-8 25 \
0q29 0 22 12q23 11 12 21q12 21 0 28q0 22-6 16q-6 16-11 9q-11 8-14 0q-16 0-8-8q-8-9-1-14l8-3q-7 17-11 9q-11 8-14 0q-20 0-11-12q-11-13 0-22q0-18 7-14q7-14 12-8q12-9 16 0q13 0 8 7q9 6\
 3 13l-5 0l3-13q1-11 12 0q6 0 2 3q3 4-1 6l-8 48q-1 4-1 3q0 4 0 3q0 7 3 4q3 4 7 0q8 0 6-7q7-6 3-12q3-12 0-16q0-23-9-16q-10-17-17-9q-18-9-24 0q-28 0-20 12q-20 11-12 21q-11 21 0 28q0 \
28 11 20q10 20 20 10q19 11 27 0q16 0 13-4q14-4 11-7q4-3 4 0q4 1 2 3q2 4-1 4q-1 4-4 3q-12 8-16 5q-16 5-20 0m-10-75q10 0 7-6q8-6 4-11q4-10 0-13q0-12-5-7q-6-6-10 0q-10 0-8 6q-7 5-4 10\
q-5 10 0 12q0 14 6 6q6 8 10 0"],A:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 \
0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84"],B:[172,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l60 0q19 0 13 5q13 6 7 10q6 10 0 15q0 16-9 10q-9 12-16 3l\
0-3q18 2 11 12q10 11 0 18q0 23-16 13q-16 13-28 0m-49-24l45 0q17 0 8-7q8-7 0-13q0-13-8-7q-8-6-17 0l-45 0m0-25l41 0q16 0 8-6q9-6 0-13q0-12-9-7q-8-6-16 0l-41 0"],C:[170,"m101 2q-27 0-\
20-11q-20-11-10-20q-10-20 0-28q0-21 6-17q6-16 11-12q11-12 16-6q17-7 20 0q14 0 13 4q14 3 10 7q5 3 1 5q2 4-1 5q-1 4-3 3q-3 3-5 0q-4 1-6-4q-7-5-10-2q-8-2-10 0q-18 0-12 7q-12 7-6 14q-6\
 14 0 20q0 20 6 14q6 14 12 7q12 7 18 0q10 0 9-2q9-3 8-5q6-3 4 0q5 1 3 2q3 3 1 4q1 5-2 4q-1 4-5 4q-10 7-14 4q-13 3-15 0"],D:[190.5,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l49 \
0q44 0 24 22q24 23 0 43q0 21-6 16q-6 17-12 11q-12 11-17 6q-17 6-22 0m-34-26l32 0q15 0 12-4q11-4 8-8q7-8 4-11q4-12 0-15q0-31-16-15q-15-16-30 0l-32 0"],E:[149.2,"m36 0q-8 0-4-4q-5-5 \
0-8l0-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0"],F:[140.5,"m36 2q\
-8 0-4-4q-5-5 0-8l0-144q0-9 5-4q4-4 8 0l88 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-73 0l0 50l67 0q6 0 4 3q3 4 0 6q0 6-3 3q-4 3-6 0l-67 0l0 61q0 17-15 0"],G:[184,"m104 2q-29 0-20-10q-21\
-12-10-20q-10-20 0-28q0-21 6-17q6-16 11-12q12-12 17-6q16-7 22 0q14 0 14 4q14 3 12 8q5 3 1 4q2 4-2 4q0 4-3 3q-3 3-4 1q-4 0-5-2q-10-6-9-2q-10-3-12 0q-19 0-13 8q-12 7-7 14q-6 14 0 20q\
0 31 15 16q14 16 30 0q10 0 10-2q10-2 10-3l-6 14l0-54l-28 0q-6 0-4-3q-3-3 0-6q0-5 3-3q4-3 6 0l41 0q7 0 3 3q3 4 0 6l0 60q0 6-2 4q-2 4-5 1q-11 4-14 3q-14 2-14 0"],H:[193.2,"m35 2q-7 0\
-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 59l91 0l0-59q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0q-8 0-4-4q-4-5 0-7l0-62l-91 0l0 62q0 7-4 5q-4 4-8 0"],I:[70.5,
"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0"],J:[88.5,"m12 2q-8 0-4-4q-4-4 0-6q0-5 3-4q3-3 6 0l7-1q11-1 6-6q6-6 0-12l0-112q0-8 4-4q4-4 8 0\
q7 0 4 4q5 4 0 8l0 112q0 16-6 11q-6 11-11 6q-11 6-16 1"],K:[166.2,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 64l1 0l72-72q4-4 4-2q4-2 4 0q8 0 3 4q3 3-1 5q0 5-\
5 5l-72 72l0-15l76 78q5 5 1 5q0 6-4 3q-4 4-6 0q-6 0-4-2q-4-3-4-5l-74-74l-1 0l0 68q0 7-4 5q-4 4-8 0"],L:[140.5,"m36 0q-8 0-4-4q-5-5 0-7l0-145q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 134l7\
3 0q6 0 4 3q4 4 0 6q0 7-4 3q-4 4-6 0"],M:[217,"m34 2q-7 0-3-4q-4-4 0-7l0-150q0-7 4-4q4-4 7 0q6 0 4 2q3 2 3 6l62 114l-8 0l62-114q3-6 3-2q4-2 6 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-4 4-7\
 0q-7 0-4-4q-4-4 0-7l0-116l6 0l-52 96q-3 4-3 2q-2 2-5 0q-5 0-3-2q-3-2-2-4l-53-96l6 0l0 116q0 7-4 4q-3 4-8 0"],N:[187,"m34 2q-7 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 6 0q6 0 3 2q3 2 4 5l\
95 124l-6 0l0-118q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-3 4-6 0q-6 0-3-2q-4-2-4-6l-95-124l6 0l0 118q0 8-4 4q-3 4-8 0"],O:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27\
q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q\
-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0"],P:[163,"m35 2q-7 0-5-4q-4-5 0-7l0-146q0-8 5-4q4-4 8 0l60 0q29 0 15 14q16 15 0 26q0 26-16 14q-15 15-29 0l-45 0l0 52q0 7-4 5q\
-4 4-8 0m16-93l40 0q17 0 8-8q9-7 0-15q0-15-9-8q-8-7-17 0l-40 0"],Q:[196.2,"m166 28q3 6-1 4q0 5-4 3q-3 3-5 1q-4 1-5-2q-5-2-3-5l-17-28q-4-6-6-3q-6-3-8 0l25-9q11 0 8 4q6 4 7 10m-57-9q\
-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-\
14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0"],R:[171.5,"m35 2q-7 0-5-4q-4-5 0-7l0-146q0-8 5-4q4-4 8 0l60 0q29 0 15 14q16 14 0 24q0 17\
-7 11q-7 12-14 6q-13 7-19 0l2-4l8 0q10 0 8 5q8 5 6 11l18 34q3 6 0 5q0 5-4 3q-3 3-7 0q-7 0-4-3q-4-3-4-6l-25-46q-4-9-6-3q-7-2-9 0l-24 0l0 56q0 7-4 5q-4 4-8 0m16-96l39 0q18 0 8-7q9-7 \
0-15q0-14-9-7q-8-7-18 0l-39 0"],S:[157.8,"m80 2q-11 0-11-1q-11-2-10-3q-9-4-8-4q-5-4-1-4q-2-4 0-4q1-4 3-3q2-3 4-1q4-1 5 3q11 7 12 2q12 4 14 0q20 0 9-7q9-7 0-10q0-9-7-5q-6-5-15-3l-28\
-6q-24-5-11-12q-12-12 0-19q0-12 5-10q5-10 9-8q9-7 13-4q12-4 16 0q15 0 13 4q14 4 10 7q4 3 2 4q1 4-1 4q0 3-3 3q-3 3-4 0q-4 1-5-3q-9-5-10-3q-10-2-10 0q-12 0-8 4q-8 3-5 6q-4 5 0 8q0 10\
 6 5q6 5 14 3l27 6q25 5 12 12q13 11 0 19q0 12-5 9q-5 10-9 7q-9 7-13 4q-13 3-16 0"],T:[155.2,"m78 2q-8 0-4-4q-4-5 0-7l0-136l-49 0q-7 0-3-3q-4-4 0-6q0-7 4-3q3-3 7 0l129 0q7 0 4 3q3 3\
 0 7q0 6-3 4q-4 3-7 0l-48 0l0 136q0 7-4 5q-4 4-8 0"],U:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0\
 11-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0"],V:[178.2,"m89 2q-7 0-4-3q-4-3-3-6l-65-147q-3-6 1-5q2-5 4-3q4-2 5 0q7 0 4 3q4 3 2 6l59 \
138l-11 0l60-138q2-6 4-3q4-3 6 0q6 0 4 2q3 3 1 5q1 5-3 6l-65 147q-3 6-4 3q-4 3-7 0"],W:[278.2,"m81 2q-7 0-4-3q-4-3-2-8l-52-147q-3-8 4-6q3-5 10 0q6 0 4 3q4 3 2 7l45 133l-10 0l47-133\
q3-7 3-3q4-3 6 0q6 0 4 3q3 3 3 7l45 133l-9 0l46-133q2-7 4-3q4-3 6 0q8 0 4 5q4 6-3 8l-53 148q-2 7-4 3q-4 3-7 0q-7 0-4-3q-4-3-2-8l-44-124l6 0l-44 125q-2 7-4 3q-4 3-7 0"],X:[168,"m25 \
2q-6 0-4-3q-4-4-1-5q0-5 4-5l57-76l0 13l-55-73q-4-5 1-5q1-6 4-3q4-3 6 0q4 0 4 2q4 2 4 6l45 62l-10 0l45-62q4-6 4-2q4-2 5 0q6 0 4 3q4 3 1 5q0 5-4 6l-55 73l0-13l57 76q4 5 0 5q-1 5-4 4q\
-4 3-6 0q-5 0-4-2q-4-3-4-5l-48-66l12 0l-48 66q-4 5-4 3q-4 2-5 0"],Y:[154.5,"m77 2q-7 0-5-4q-4-5 0-8l0-76l7 19l-60-84q-4-5 1-5q0-5 4-4q4-3 7 0q4 0 5 2q4 3 3 5l45 64l-7 0l45-64q4-6 4\
-2q4-2 5 0q7 0 3 3q4 3 0 6q0 4-4 6l-59 84l6-19l0 76q0 17-16 0"],Z:[151.2,"m26 0q-6 0-4-2q-4-3-1-4q-1-5 1-5q1-5 5-6l95-130l0 10l-88 0q-7 0-4-3q-3-3 0-7q0-7 3-3q4-3 7 0l104 0q6 0 4 2\
q4 3 1 4q1 4-1 6q-1 5-5 6l-95 129l0-10l92 0q7 0 3 4q4 3 0 6q0 7-4 3q-3 4-7 0"],"[":[88.5,"m40 45q-6 0-4-4q-4-3 0-6l0-195q0-6 4-4q4-3 6 0l36 0q5 0 3 3q4 3 0 6q0 4-4 4q-3 3-5 0l-18 0\
l0 175l18 0q5 0 3 3q4 3 0 5q0 5-4 4q-3 3-5 0"],"\\":[78.2,"m56 7l-58-179q-1-5 1-4q2-3 3-2q3-2 4 0q4 0 3 2q3 2 2 5l58 179q1 5-1 4q-2 3-3 2q-3 2-4 0q-4 0-3-2q-3-2-2-5"],"]":[88.5,"m1\
3 45q-5 0-4-3q-3-4 0-5q0-5 3-3q4-3 5 0l18 0l0-175l-18 0q-5 0-4-3q-3-4 0-4q0-6 3-3q4-3 5 0l36 0q5 0 4 3q4 4 0 6l0 195q0 6-4 3q-4 4-5 0"],"^":[150,"m27-33q-8 0-2-5q-3-4 3-6l43-101q2-\
5 4-3q4-2 5 0q11 0 4 10l43 101q3 6-3 4q-2 5-8 0q-4 0-3-2q-2-2-2-5l-44-106l15 0l-45 106q-2 5-2 2q-3 2-4 0"],_:[125,"m13 19q-4 0-3-3q-3-2 0-4q0-4 3-3q3-3 4 0l99 0q4 0 3 3q3 3 0 4q0 4\
-3 2q-3 3-4 0"],"`":[94.2,"m52-140l-25-35q-3-4 1-4q1-4 3-3q3-2 3-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-1 3-4 2q-3 1-3 0q-4 0-2-4"],a:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-\
8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4\
 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0"],b:[150,"m87 2q-16 0-11-7q-12-8-4-13l3-6\
l0 18q0 8-4 4q-4 4-7 0q-8 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 64l-4 0q4-12 12-7q12-8 15 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 7-16 0m-9-23q9 0\
 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],c:[118,"m73 2q-19 0-15-7q-14-8-8-15q-7-14 0-20q0-14 4-12q4-12 8-8q9-8 11-4q12-5 15 0q8 \
0 10 3q9 2 9 5q4 3 1 3q1 3-1 4q0 4-3 2q-2 3-3 1q-4 0-4-2q-6-3-6-2q-5-1-5 0q-9 0-6 2q-6 3-5 5q-4 4-2 8q-2 7 0 9q0 19 8 11q9 10 17 0q5 0 5-1q6-2 6-3q4-2 3 0q4 1 2 3q2 2 1 4q0 4-1 3q-\
1 4-4 2q-8 5-10 2q-9 2-8 0"],d:[150,"m63 2q-16 0-12-7q-12-8-7-14q-6-15 0-19q0-20 6-14q7-14 12-8q12-8 16 0q15 0 12 8q11 7 4 12l-3 0l0-64q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 148q0 8-4 \
4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-20l3 8q-4 13-12 8q-11 7-16 0m9-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],e:[135.5,"m76 2q-20\
 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4\
 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0"],f:[91,"m40 2q-7 0-4-4q-5-4 0-8l0-85l-11 0q-6 0-3-3q-4-3 0-5q0-\
6 4-3q3-3 6 0l21 0l-10 8l0-8q0-26 14-13q12-13 25-2l9-1q4-1 4 3q2 2 2 3q0 4 0 3q-1 3-2 3q-3 3-4 0l-3 0q-14 1-7 7q-6 6 0 12l0 10l-4-4l25 0q6 0 3 3q4 3 0 6q0 5-4 3q-3 3-6 0l-21 0l0 85\
q0 16-16 0"],g:[151,"m73 48q-13 0-13-3q-13-3-10-5q-4-2-2-4q-2-3 1-4q1-4 2-2q2-3 4-1q3-1 4 2q11 5 10 2q10 2 7 0q17 0 8-8q8-8 0-16l0-23l2 0q-3 13-12 7q-12 8-15 0q-16 0-13-8q-12-7-7-1\
4q-6-14 0-18q0-14 3-11q4-11 7-8q8-8 10-4q10-5 12 0q16 0 11 8q12 7 3 13l-2 6l0-17q0-8 4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 96q0 30-16 14q-16 16-30 0m-1-75q10 0 7-4q7-5 4-8q4-8 0-12q0-17-8-\
10q-9-10-15 0q-9 0-7 5q-7 4-4 8q-4 8 0 12q0 17 9 10q8 10 14 0"],h:[146.2,"m32 2q-8 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 64l-4 0q6-13 11-7q12-7 15 0q14 0 10 6q9 5 \
5 11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q0-14-6-7q-5-6-11 0q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0"],i:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4q5 \
5 0 8l0 92q0 8-4 4q-4 5-8 0m0-149q-9 0-5-5q-5-4 0-8q0-8 5-4q5-4 9 0q9 0 5 4q4 4 0 8q0 8-4 4q-5 5-9 0"],j:[64.8,"m1 47q-5 1-4-2q-3-2-2-4q-1-3 0-3q1-4 2-3q3-2 4-1q11 0 5-6q5-5 0-11l0\
-110q0-8 4-4q5-4 7 0q7 0 4 4q4 4 0 8l0 107q0 16-5 10q-5 11-10 5q-10 5-17 1m32-194q-9 0-5-5q-5-4 0-8q0-8 5-4q5-4 9 0q9 0 4 4q5 4 0 8q0 8-5 4q-4 5-9 0"],k:[134,"m32 2q-8 0-4-4q-4-4 0\
-8l0-148q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 92l0 0l41-44q5-5 4-3q4-2 6 0q7 0 3 3q4 3 0 5q0 5-5 5l-43 46l0-13l47 51q5 5-1 5q0 5-4 3q-3 3-6 0q-7 0-4-3q-5-3-4-5l-44-45l0 0l0 40q0 16-16\
 0"],l:[79.8,"m58 2q-21 0-10-11q-11-12 0-23l0-118q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 116q0 12 4 5q5 6 9 0q2 0 2 0q2-1 2 0q3 0 1 2q2 2 0 8q0 6-3 4q-3 3-5 1q-3 0-2 0q-3 0-3 0"],m:[219.2,
"m32 2q-7 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 7 0q7 0 4 4q4 4 0 8l0 18l-3-8q6-12 10-8q10-7 15 0q15 0 9 7q10 7 3 15l-3 0q5-14 12-7q11-8 15 0q14 0 9 6q9 5 5 11q4 11 0 18l0 60q0 8-4 4q-4 \
4-7 0q-8 0-4-4q-4-4 0-8l0-59q0-14-5-7q-4-6-11 0q-12 0-8 8q-6 9 0 15l0 54q0 8-4 4q-4 4-8 0q-8 0-4-4q-4-4 0-8l0-59q0-14-4-7q-5-6-11 0q-12 0-7 8q-7 9 0 15l0 54q0 16-16 0"],n:[146.2,"m\
32 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 16l-3-6q6-13 11-7q12-7 15 0q14 0 10 6q9 5 5 11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q0-14-6-7q-5-6-11\
 0q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0"],o:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-\
11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],p:[150,"m32 47q-8 0-4-4q-4-4 0-8l0-139q0-8 4-4q4-4 8 0q7 0 4 4q\
4 4 0 8l0 19l-3-7q4-13 12-8q11-8 16 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 7-16 0q-15 0-12-7q-12-8-4-12l4 0l0 56q0 8-5 4q-4 4-7 0m46-68q9 0 7-5q7-4 4-9q4-9 0-13q0\
-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],q:[150,"m118 47q-8 0-4-4q-4-4 0-8l0-56l3 0q-4 12-11 8q-12 7-15 0q-16 0-12-7q-12-8-7-14q-6-15 0-19q0-20 6-14q7-\
14 12-8q12-8 16 0q16 0 11 8q12 8 4 13l-3 7l0-19q0-8 4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 139q0 8-4 4q-4 4-8 0m-46-68q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0\
 13q0 19 9 11q8 10 14 0"],r:[98,"m32 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 15l-3 0q4-15 10-8q10-7 17-2q5 0 4 3q3 3 0 7q1 6-4 4q-3 4-7 0l-5 1q-15 1-8 8q-8 8 0 1\
4l0 52q0 8-4 4q-4 4-8 0"],s:[122,"m61 2q-11 0-12-2q-12-2-9-6q-4-2-2-3q-1-4 0-3q0-4 2-2q2-2 4-1q3-1 4 2q10 5 9 2q9 1 8 0q12 0 6-4q6-4 0-6q0-6-4-3q-4-3-7-2l-26-5q-15-3-8-8q-8-8 0-14q\
0-12 6-8q7-9 12-5q12-5 15 0q11 0 9 3q10 2 9 5q4 2 1 3q1 4 0 3q-1 3-2 3q-3 3-3 0q-3 1-4-2q-8-4-7-2q-7-2-7 0q-12 0-6 5q-6 4 0 7q0 5 3 4q4 3 7 1l25 5q16 3 9 8q8 8 0 14q0 18-14 10q-14 \
10-24 0"],t:[96,"m72 2q-16 0-11-5q-11-5-5-11q-5-11 0-16l0-53l-13 0q-6 0-3-3q-4-3 0-5q0-6 4-3q3-3 6 0l13 0l0-23q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 23l27 0q6 0 3 3q3 3 0 6q0 5-3 3q-3 \
3-6 0l-27 0l0 52q0 12 5 6q6 6 11 0q5 0 3-1q3-1 2 0q4 0 2 2q2 2 0 7q0 4-2 4q-2 4-4 2q-3 1-5 1q-6 0-4 0"],u:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 \
4q4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0"],v:[131.8,"m66 2q-6 0-5-3q-\
5-3-3-7l-39-93q-3-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l35-84q2-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-41 93q-2 7-5 3q-5 3-6 0"],w:[213.2,"m64 2q-7 0-4-3q-5-3-2-7l-37-93\
q-2-6 1-4q1-5 3-3q4-2 6 0q6 0 4 2q3 3 3 7l30 84l-6 0l31-86q2-5 4-3q3-2 6 0q5 0 3 2q4 3 2 5l30 86l-5 0l31-84q2-7 4-3q4-2 5 0q6 0 3 3q3 3 1 4q0 5-2 5l-36 93q-2 7-5 3q-5 3-6 0q-6 0-5-\
3q-5-3-2-7l-33-87l15 0l-32 87q-3 7-5 3q-4 3-6 0"],x:[136.5,"m25 1q-6 0-3-3q-4-3 0-5q0-5 4-5l40-50l0 14l-38-46q-4-6 0-5q0-5 4-3q4-3 5 0q6 0 4 2q4 2 3 4l30 38l-11 0l30-38q4-4 3-2q4-2\
 6 0q6 0 3 3q3 3 1 5q0 5-5 6l-38 46l0-14l41 50q5 5-1 5q0 5-4 3q-3 3-6 0q-6 0-3-2q-4-2-3-4l-33-41l11 0l-33 41q-3 4-4 2q-4 2-5 0"],y:[131.5,"m47 47q-5 0-4-3q-3-3-1-5q0-4 2-6l17-37l0 \
13l-46-106q-2-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0"],z:[118.5,"m24 0q-5 0-3-2q-3-3-1-3q-1-4 1-5q\
1-4 3-4l65-81l0 7l-59 0q-6 0-3-3q-3-3 0-5q0-6 3-3q3-3 6 0l74 0q6 0 3 2q4 2 1 4q1 4-1 4q-1 4-3 4l-66 83l0-9l62 0q12 0 0 12q0 6-3 3q-3 3-6 0"],"{":[97.8,"m66 45q-10 0-6-3q-7-4-4-7q-3\
-7 0-9l0-49q0-10-4-5q-4-4-9-1q-5 0-2-3q-3-4 0-5q0-5 3-3q2-4 5 0q9 0 4-5q4-5 0-10l0-48q0-14 8-8q8-8 14 0l18 0q6 0 3 3q4 3 0 6q0 4-3 4q-3 3-5 0l-9 0q-5 0-2 3q-3 3 0 5l0 48q0 8-3 6q-4\
 7-5 4q-5 4-7 0l0-1q7 0 5 4q5 4 4 6q3 7 0 7l0 48q0 6 3 3q2 3 5 0l9 0q5 0 3 3q3 3 0 5q0 5-4 4q-3 3-6 0"],"|":[72,"m36 47q-8 0-4-4q-4-4 0-7l0-194q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 19\
4q0 15-16 0"],"}":[97.8,"m14 45q-6 0-3-3q-4-4 0-5q0-5 3-3q3-3 5 0l9 0q5 0 2-3q3-3 0-6l0-48q0-7 3-7q3-6 6-4q5-4 7 0l0 1q-7 0-5-4q-6-4-3-7q-3-6 0-8l0-48q0-5-3-3q-2-3-5 0l-9 0q-5 0-3-\
3q-3-4 0-4q0-6 4-3q3-3 6 0l18 0q10 0 6 3q7 4 3 7q4 6 0 10l0 48q0 10 4 5q4 5 9 0q5 0 2 4q3 4 0 4q0 5-3 4q-2 3-5 0q-9 1-4 4q-4 5 0 10l0 49q0 14-8 8q-8 8-14 0"],"~":[150,"m102-52q-6 0\
-7-2q-7-3-9-5q-9-5-6-2q-5-1-3 0q-5 0-4 1q-4 1-3 6q-3 4-4 1q-4 0-3-2q-3-2-1-4q-1-4 3-4q5-9 8-5q8-5 9 0q6 0 7 3q7 2 9 5q8 4 6 2q5 3 4 0q5 0 4-2q4-1 4-6q3-4 3-1q4 0 3 2q3 3 1 3q1 4-3 \
5q-5 8-8 5q-8 5-9 0"],"¡":[62,"m31 47q-9 0-5-6q-5-5 1-10l8-86q0-6 3-3q2-3 5 0q5 0 2 3q3 3 1 6l6 86q1 10-4 5q-5 6-9 0m0-133q-8 0-5-6q-6-5 0-8q0-8 6-5q5-6 8 0q9 0 5 6q5 5 0 8q0 8-5 \
5q-5 6-9 0"],"¢":[150,"m80 31q-5 0-4-4q-3-3 0-6l0-24l4 7q-15-2-12-9q-12-8-6-13q-7-13 0-17q0-12 4-11q4-10 7-8q7-8 9-6q10-5 11-2l-4 8l0-27q0-5 3-4q4-3 5 0q6 0 3 3q4 4 0 5l0 26l-8-8q\
10 0 10 3q10 2 8 5q3 3 2 3q1 4-1 3q0 4-3 3q-2 2-3 1q-4 1-4-3q-6-3-6-2q-6-2-7 0q-8 0-6 3q-7 3-4 5q-5 5-2 7q-3 7 0 8q0 17 10 11q9 11 16 0q6 0 6-2q7-1 6-4q4-2 4 0q4 1 2 3q2 2 0 4q1 4-\
2 4q-1 3-4 3q-8 4-10 3q-10 3-10 0l9-7l0 23q0 6-4 3q-3 4-6 0"],"£":[150,"m22 0q-5 0-4-4q-4-4 0-5q0-6 4-4q4-3 5 0l16 0l-6 5l0-63l6 6l-18 0q-4 0-4-3q-3-3 0-4q0-6 3-2q4-4 4 0l18 0l-6 \
7l0-31q0-17 6-12q7-12 13-7q13-7 20 0q13 0 13 4q13 4 8 6q4 3 2 4q1 4-1 4q-2 4-2 2q-3 2-4 1q-5 0-4-3q-8-5-8-2q-8-2-8 0q-14 0-7 7q-7 7 0 13l0 32l-3-6l35 0q5 0 3 4q4 2 0 6q0 4-4 3q-3 3\
-5 0l-32 0l0 52l65 0q6 0 3 3q4 4 0 6q0 5-4 4q-3 4-6 0"],"¤":[150,"m12 3q-2-3 0-4q0-3 2-3l14-14q-6-8-3-10q-3-9 0-10q0-11 3-9q3-10 6-7l-14-15q-2-3 0-3q0-3 2-4q3-2 4 0q3 0 3 3l14 14q\
7-6 10-3q9-3 10 0q10 0 9 3q9 3 7 5l14-13q2-3 4 0q4 0 3 2q3 3 0 4q0 4-3 3l-13 14q5 8 3 9q3 9 0 11q0 10-3 9q-3 10-6 8l14 14q3 3 0 3q0 4-3 3q-2 3-4 0q-4 0-3-4l-13-14q-8 6-9 4q-9 3-10 \
0q-10 0-9-3q-10-4-7-5l-14 14q-3 3-3 0q-4 0-3-3m63-27q9 0 8-6q8-4 5-9q4-8 0-10q0-11-4-8q-5-8-8-5q-8-5-9 0q-10 0-8 5q-8 5-4 8q-5 8 0 11q0 10 5 8q4 9 8 4q8 6 10 0"],"¥":[150,"m75 2q-\
8 0-4-4q-4-5 0-8l0-25l-32 0q-6 0-3-3q-3-3 0-5q0-5 3-3q3-3 6 0l32 0l0-17l-32 0q-6 0-3-3q-3-2 0-6q0-5 3-3q3-3 6 0l25 0l0 6l-43-63q-3-4 1-5q0-5 4-3q3-3 7 0q5 0 3 2q4 2 3 6l42 63l-6 0l\
42-63q4-6 3-2q4-2 5 0q6 0 4 3q4 3 0 5q0 5-3 5l-43 62l0-6l25 0q6 0 3 3q3 3 0 5q0 6-3 2q-3 3-6 0l-32 0l0 17l32 0q6 0 3 3q3 3 0 5q0 5-3 3q-3 3-6 0l-32 0l0 25q0 17-16 0"],"¦":[72,"m36\
-91q-8 0-4-4q-4-4 0-8l0-55q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 55q0 16-16 0m0 138q-8 0-4-4q-4-4 0-8l0-55q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 55q0 16-16 0"],"§":[142.5,"m66 48q-13 0-12\
-3q-12-3-9-4q-4-3-1-3q-1-4 0-3q1-3 2-3q3-3 3 0q3-1 4 2q8 4 10 2q9 2 9 0q8 0 6-2q6-3 4-5q4-5 0-6q0-8-4-5q-4-6-11-5l-32-14q-12-6-8-6q-7-6-4-8q-3-8 0-9q0-12 6-10q5-10 11-7l-2 9q-5-5-2\
-6q-3-6 0-8q0-15 7-10q8-11 12-5q13-6 17 0q13 0 11 3q12 2 9 6q3 2 2 3q1 3 0 4q-1 4-2 2q-2 3-4 1q-3 0-5-2q-7-4-9-2q-9-2-9 0q-8 0-6 2q-6 2-4 5q-3 5 0 7q0 7 4 6q4 5 11 5l31 14q13 6 8 7\
q7 6 3 8q4 7 0 10q0 12-6 10q-6 10-11 6l3-8q4 4 3 7q3 6 0 8q0 15-8 10q-7 10-13 6q-13 6-17 0m-30-130q0 7 6 7q5 6 12 6l27 12q7 3 5 4q4 3 4 4l-8 0q4-4 2-5q2-5 0-5q0-8-5-6q-5-7-12-5l-28\
-13q-6-2-5-4q-5-4-3-3l8-1q-4 4-2 5q-3 5 0 6"],"¨":[128,"m88-148q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q\
4 4 0 7q0 8-4 4q-4 4-8 0"],"©":[203.8,"m102 2q-19 0-17-6q-16-7-13-13q-12-12-7-16q-7-17 0-19q0-20 7-16q7-16 12-13q13-12 16-7q17-7 19 0q19 0 17 7q16 7 12 12q13 13 7 16q6 16 0 20q0 1\
9-6 17q-7 16-13 12q-12 13-16 7q-17 6-19 0m0-13q16 0 14-6q14-5 11-11q10-11 6-14q5-14 0-16q0-17-5-14q-6-14-10-10q-11-11-14-6q-14-6-16 0q-16 0-14 6q-14 6-11 11q-10 10-6 14q-6 14 0 17q\
0 16 6 14q6 14 10 11q11 11 14 5q14 6 16 0m4-23q-24 0-15-15q-15-15 0-25q0-25 15-14q15-14 24 0q8 0 8 2q8 2 7 4q3 2 2 3q1 3-1 3q0 3-2 3q-2 2-3 1q-3 0-4-2q-4-2-6-2q-4-1-5 0q-14 0-8 9q-\
8 8 0 16q0 15 8 9q8 9 14 0q5 0 4-1q5-2 6-2q4-3 4 2q3 1 2 4q1 3-1 4q-1 4-4 3q-7 4-8 2q-8 2-8 0"],ª:[84.8,"m34-102q-13 0-8-7q-7-7 0-10q0-11 10-5q10-5 20 0l13 0l0 11l-12 0q-11 0-5 2q\
-5 3 0 5q0 4 3 3q3 3 7 0q5 0 4-2q4-2 3-5q2-5 0-6l0-14q0-7-4-3q-4-4-9 0q-4 0-4 1q-5 1-6 2q-4 2-3-2q-2-2-1-2q-1-3 1-3q2-3 4-1q6-3 7-1q6-1 6 0q12 0 8 4q7 3 4 6q4 7 0 10l0 37q0 10-9 0q\
-5 0-3-3q-2-3 0-4l0-5l-1 0q-4 7-5 4q-6 4-8 0"],"«":[123.5,"m52-21q-5 2-4-1q-4-1-3-4l-19-31q-3-5 0-5q0-6 3-5l19-31q3-4 4-1q4-1 4 2q5 2 2 5q1 5-3 5l-13 29l13 28q3 6-1 4q-2 5-4 2m51 \
0q-4 2-4-1q-4-1-3-4l-19-31q-3-5 0-5q0-6 3-5l19-31q2-4 5-1q4-1 4 2q5 2 1 5q2 5-3 5l-13 29l13 28q3 6-1 4q-2 5-5 2"],"¬":[150,"m124-33q-5 0-3-3q-3-3 0-6l0-41l-90 0q-5 0-3-3q-3-3 0-5q\
0-5 3-3q3-3 5 0l101 0q6 0 3 3q3 3 0 6l0 51q0 12-12 0"],"®":[203.8,"m102 2q-19 0-17-6q-16-7-13-13q-12-12-7-16q-7-17 0-19q0-20 7-16q7-16 12-13q13-12 16-7q17-7 19 0q19 0 17 7q16 7 12\
 12q13 13 7 16q6 16 0 20q0 19-6 17q-7 16-13 12q-12 13-16 7q-17 6-19 0m0-13q16 0 14-6q14-5 11-11q10-11 6-14q5-14 0-16q0-17-5-14q-6-14-10-10q-11-11-14-6q-14-6-16 0q-16 0-14 6q-14 6-1\
1 11q-10 10-6 14q-6 14 0 17q0 16 6 14q6 14 10 11q11 11 14 5q14 6 16 0m-27-23q-12 0 0-12l0-81q0-7 4-4q3-3 8 0l31 0q18 0 9 8q10 9 0 14q0 14-10 8q-9 8-17 0l6-3q8 0 4 3q5 4 4 10l5 17q3\
 7-4 4q-4 4-6 0q-5 0-2-3q-3-2-1-5l-8-23q-1-5-4-2q-4-2-5 0l-15 0l4-3l0 33q0 12-12 0m12-60l19 0q8 0 4-4q5-3 0-8q0-7-5-4q-4-3-8 0l-19 0"],"¯":[131.2,"m35-154q-10 0 0-9q0-5 3-2q2-2 5 \
0l61 0q10 0 0 9q0 4-2 3q-3 2-5 0"],"°":[94.8,"m48-102q-12 0-9-5q-9-5-5-8q-5-9 0-11q0-11 5-9q5-8 9-6q9-5 12 0q11 0 9 5q8 5 5 9q5 9 0 11q0 11-5 9q-5 8-8 6q-9 4-11 0m0-17q8 0 6-6q5-6\
 0-9q0-9-5-6q-6-6-8 0q-9 0-6 6q-5 6 0 9q0 9 5 6q6 6 9 0"],"±":[150,"m75-33q-5 0-4-3q-2-3 0-5l0-29l-40 0q-6 0-3-3q-3-2 0-6q0-5 3-3q3-3 6 0l40 0l0-28q0-6 2-3q4-3 5 0q6 0 3 3q2 3 0 6\
l0 28l41 0q5 0 3 3q3 3 0 5q0 6-3 2q-3 3-5 0l-41 0l0 29q0 5-2 3q-3 3-6 0m-52 33q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l104 0q5 0 3 3q3 3 0 5q0 5-3 3q-3 3-5 0"],"²":[95,"m23-70q-5 0-3-4q\
-4-3 0-5q0-4 2-3q2-3 3-3l25-26q6-7 3-5q2-5 0-6q0-6-3-3q-4-3-7 0q-4 0-5 1q-4 1-4 2q-5 3-3-1q-4-2-2-3q-1-3 0-4q2-4 4-3q6-4 9-2q9-2 8 0q11 0 8 3q8 4 4 7q5 7 0 9q0 8-4 8q-4 8-9 9l-24 2\
5l0-3l36 0q11 0 0 11q0 5-3 3q-3 3-5 0"],"³":[95,"m46-69q-10 0-8-2q-8-3-7-4q-5-2-1-4q-1-4 2-4q2-3 4-1q3-2 5 3q6 3 5 1q5 1 5 0q9 0 4-3q5-3 0-7q0-6-4-2q-5-2-7 0l-11 0q-6 0-3-3q-3-3 0\
-5q0-5 3-3q3-2 6 0l8 0q8 0 4-3q4-3 0-5q0-5-4-3q-4-3-8 0q-4 0-5 1q-5 1-4 2q-5 2-4-1q-4-1-2-3q-1-3 0-4q2-4 4-3q7-4 8-2q9-2 8 0q17 0 10 7q9 8 0 12q0 11-6 7q-7 7-9 2l0-3q12 1 6 7q8 6 0\
 12q0 10-6 7q-5 7-9 3q-8 4-12 0"],"´":[94.2,"m43-140q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q2 3 1 4q1 4-3 4"],µ:[150,"m34 47q-7 0-4-4q-4-4 0-8l0-139q0-\
8 4-4q4-4 7 0q8 0 4 4q4 4 0 8l0 60q0 13 5 6q5 7 12 0q12 0 8-9q8-9 0-14l0-54q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 94q0 16-16 0q-7 0-4-4q-4-4 0-6l0-14l1 0q-3 14-8 7q-9 7-11 0q-9 0-6-3q-\
6-3-4-9l2 0l1 44q1 7-4 5q-4 4-8 0"],"¶":[156,"m74 47q-6 0-3-3q-3-3 0-5l0-106q-16 0-12-7q-12-7-6-12q-7-12 0-16q0-15 7-12q6-12 12-7q12-6 17 0l59 0q7 0 4 4q4 4 0 7l0 197q0 11-11 0q-6\
 0-3-3q-3-3 0-5l0-190l-29 0l0 190q0 11-11 0"],"·":[62,"m31-48q-8 0-5-6q-6-5 0-8q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 8-5 5q-5 6-9 0"],"¸":[105.2,"m50 49q-4 0-6-1q-5 0-4-2q-4-1-1-3q-\
2-3 1-3q1-3 3-1q3-2 3 2q3 1 4 0q2 1 4 0q6 0 4-2q4-2 0-4q0-2-3-2q-2-2-5 0q-2 0-1 1q-2 0-2 0q-2 1-1 0q-2 0-1-2q-1 0 0-2q0-2 0-2l2-19l17 0l-3 19l-8-3q3-1 3 0q3-1 3 0q10 0 6 5q6 5 0 8q\
0 10-8 6q-8 6-14 0"],"¹":[95,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0l-20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3-1q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12\
 0 0 11q0 5-3 3q-3 3-6 0"],º:[88.2,"m44-102q-11 0-9-5q-9-5-5-8q-5-9 0-12q0-11 5-9q5-9 9-4q9-5 11 0q12 0 8 5q9 4 5 9q6 9 0 11q0 12-6 9q-5 8-9 5q-8 5-12 0m0-16q9 0 5-6q5-6 0-11q0-11\
-5-6q-5-5-9 0q-8 0-5 5q-5 6 0 11q0 11 5 6q5 6 8 0"],"»":[123.5,"m20-21q-4-2-2-5q-1-4 2-6l14-28l-14-29q-2-5 1-5q2-5 5-2q4-2 4 1q5 1 2 4l19 31q3 5 0 6q0 4-3 6l-19 31q-3 4-4 1q-5 1-4\
-2m52 0q-5-2-1-5q-2-4 3-6l14-28l-14-29q-3-5 2-5q2-5 4-2q5-2 4 1q4 1 3 4l18 31q4 5 0 6q0 4-4 6l-19 31q-2 4-5 1q-4 1-4-2"],"¼":[228,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0\
l-20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3-1q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12 0 0 11q0 5-3 3q-3 3-6 0m9 68q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-1\
60q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m20 163q-6 0-3-3q-3-3 0-6l0-7l-35 0q-6 0-3-3q-4-3 0-5q0-3 2-4q2-3 2-4l38-55q2-2 3-4q4-3 7 0q6 0 4 3q3 4 0 6l0 55l5 0q4 0 3 3q3 2 0 6q0 6-3\
 2q-3 2-4 0l-5 0l0 7q0 6-3 3q-4 3-6 0m-12-40l0-41l6 0l-32 46l0-5"],"½":[240,"m26-70q-11 0 0-11q0-5 3-3q3-3 5 0l16 0l0-62l10 0l-20 12q-6 2-4-1q-4-1-2-4q-2-4 1-4q1-4 5-3l21-12q4-2 3\
-1q3-1 4 0q3 0 3 1q2 2 1 2q1 2 0 4l0 74l10 0q12 0 0 11q0 5-3 3q-3 3-6 0m9 68q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-160q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m-10 162q-5 \
0-3-3q-4-3 0-5q0-4 2-3q2-3 3-3l25-27q6-6 3-5q3-6 0-5q0-6-4-4q-4-3-7 0q-4 0-5 1q-4 2-4 2q-5 3-3-2q-4-1-2-3q-2-4 2-4q0-4 5-2q7-4 8-3q8-2 9 0q11 0 8 4q8 4 4 7q4 6 0 10q0 8-3 8q-4 7-9 \
9l-24 25l0-2l36 0q11 0 0 11q0 4-3 3q-2 3-6 0"],"¾":[228,"m46-69q-10 0-8-2q-8-3-7-4q-5-2-1-4q-1-4 2-4q2-3 4-1q3-2 5 3q6 3 5 1q5 1 5 0q9 0 4-3q5-3 0-7q0-6-4-2q-5-2-7 0l-11 0q-6 0-3-\
3q-3-3 0-5q0-5 3-3q3-2 6 0l8 0q8 0 4-3q4-3 0-5q0-5-4-3q-4-3-8 0q-4 0-5 1q-5 1-4 2q-5 2-4-1q-4-1-2-3q-1-3 0-4q2-4 4-3q7-4 8-2q9-2 8 0q17 0 10 7q9 8 0 12q0 11-6 7q-7 7-9 2l0-3q12 1 6\
 7q8 6 0 12q0 10-6 7q-5 7-9 3q-8 4-12 0m39 67q-3 4-3 2q-3 1-4-1q-4-1-2-3q-2-2-1-4q-1-4 3-4l93-160q2-4 4-2q3-1 3 1q4 1 2 2q3 3 1 4q0 4-2 4m20 163q-6 0-3-3q-3-3 0-6l0-7l-35 0q-6 0-3-\
3q-4-3 0-5q0-3 2-4q2-3 2-4l38-55q2-2 3-4q4-3 7 0q6 0 4 3q3 4 0 6l0 55l5 0q4 0 3 3q3 2 0 6q0 6-3 2q-3 2-4 0l-5 0l0 7q0 6-3 3q-4 3-6 0m-12-40l0-41l6 0l-32 46l0-5"],"¿":[114.8,"m56 4\
8q-15 0-12-5q-12-5-6-9q-7-9 0-12q0-10 5-10q5-9 13-11q8-6 5-6q4-5 2-5q2-5 1-4q1-4 2-2q2-2 5 0q5 0 2 3q3 3 0 5q0 6-2 6q-1 6-5 7q-4 7-7 6q-8 8-3 6q-3 6 0 6q0 7 6 5q6 4 10 0q10 0 8-2q9\
-2 8-4q5-4 5 1q5 1 2 2q3 3 1 4q0 4-2 5q-2 4-5 3q-11 6-12 3q-12 4-14 0m4-134q-9 0-5-6q-5-5 0-8q0-8 5-5q5-6 9 0q8 0 5 6q5 5 0 8q0 8-5 5q-5 6-8 0"],À:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1\
-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-8\
4m-12-51l-24-26q-3-3 0-4q0-4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4 0 3q-1 3-3 3q-3 2-4 0q-3-1-3-3"],Á:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7\
l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m13-51q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l2\
0-28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Â:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-\
16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m-21-51q-3 3-3 1q-4 0-3-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q2 3 0 3q-\
1 3-3 2q-3 2-4 0q-3-1-4-3l-21-24"],Ã:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-\
106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m-47-50q-4 0-2-3q-2-3 0-4q4-14 8-7q9-8 12 0q7 0 6 3q6 2 6 3q5 3 5 3q5 3 5 0q7 0 4-4q3-3 2-5q1-4 2-1q2-2 3 0q4\
 1 3 2q2 2-1 5q-3 14-8 7q-9 8-12 0q-7 0-6-2q-7-3-5-3q-5-4-6-2q-5-2-5 0q-6 0-4 3q-4 3-1 5q-1 3-2 2q-2 2-4 0"],Ä:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6 0 5 \
3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m24-54q-7 0-4-4q-4-4 0-8q0-7 4-4q4-\
4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Å:[186,"m21 2q-6 0-4-3q-3-3-1-4q-1-5 3-5l66-147q3-7 5-3q4-3 6 0q6\
 0 5 3q4 3 4 7l66 147q2 5 0 5q-1 5-3 2q-4 3-6 0q-7 0-4-3q-3-4-4-7l-16-38l14 9l-106 0l14-9l-16 38q-4 8-3 3q-3 3-7 0m72-144l-35 84l-7-8l84 0l-7 8l-35-84m0-47q-9 0-7-4q-7-4-4-7q-4-7 0\
-9q0-8 4-7q4-7 7-4q7-4 9 0q9 0 7 4q7 4 5 7q4 7 0 8q0 9-4 7q-5 7-7 4q-7 4-9 0m0-14q7 0 5-5q5-4 0-8q0-6-5-5q-5-5-7 0q-7 0-4 5q-5 5 0 6q0 8 5 4q4 5 7 0"],Æ:[248.2,"m14 2q-8 0-3-3q-4-\
3 0-4q0-5 3-5l93-150q3-4 4-2q4-2 5 0l113 0q6 0 4 3q3 3 0 6q0 6-3 4q-4 3-6 0l-98 0l7-8l15 65l-11-8l82 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-77 0l7-9l15 70l-11-10l71 0q6 0 4 4q3 3 0 6q\
0 7-3 3q-4 3-6 0l-73 0q-12 0-3-12l-8-38l11 9l-97 0l12-8l-24 41q-3 5-4 2q-3 3-6 0m94-142l-48 82l-3-8l76 0l-6 8l-18-82"],Ç:[170,"m101 2q-27 0-20-11q-20-11-10-20q-10-20 0-28q0-21 6-1\
7q6-16 11-12q11-12 16-6q17-7 20 0q14 0 13 4q14 3 10 7q5 3 1 5q2 4-1 5q-1 4-3 3q-3 3-5 0q-4 1-6-4q-7-5-10-2q-8-2-10 0q-18 0-12 7q-12 7-6 14q-6 14 0 20q0 20 6 14q6 14 12 7q12 7 18 0q\
10 0 9-2q9-3 8-5q6-3 4 0q5 1 3 2q3 3 1 4q1 5-2 4q-1 4-5 4q-10 7-14 4q-13 3-15 0m-3 47q-5 0-5-1q-5 0-5-2q-3-1-2-3q-1-3 1-3q1-3 2-1q3-2 4 2q3 1 3 0q3 1 4 0q6 0 4-2q3-2 0-4q0-2-2-2q-2\
-2-5 0q-2 0-2 1q-2 0-2 0q-2 1-1 0q-1 0-2-2q0 0-1-2q0-2 0-2l3-19l17 0l-3 19l-8-3q2-1 4 0q2-1 3 0q10 0 7 5q6 5 0 8q0 10-8 6q-9 6-13 0"],È:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5\
-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-56-193l-24-26q-4-3 0-4q1-4 2-3q3\
-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4-1 3q0 3-3 3q-3 2-4 0q-4-1-2-3"],É:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 \
4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-31-193q-3 3-4 1q-4 0-2-2q-3-3-1-3q-1-3 2-4l20-28q3-4 3-1q4-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Ê:[149.2,
"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6\
 0m-65-193q-3 3-4 1q-4 0-2-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q4-3 6 0q6 0 4 3q5 2 3 5l18 26q3 3-1 3q0 3-3 2q-3 2-4 0q-4-1-3-3l-21-24"],Ë:[149.2,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5\
-4q4-4 8 0l90 0q6 0 3 3q3 3 0 6q0 6-3 4q-3 3-6 0l-76 0l0 49l70 0q6 0 4 3q3 3 0 6q0 7-3 3q-4 3-6 0l-70 0l0 51l76 0q6 0 3 4q3 3 0 6q0 7-3 3q-3 3-6 0m-20-196q-8 0-4-4q-4-4 0-8q0-7 4-4\
q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],Ì:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4\
q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m-12-195l-24-26q-3-3 0-4q0-4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4 0 3q-1 3-3 3q-3 2-4 0q-3-1-3-3"],Í:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5\
-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m13-195q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l20-28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Î:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8\
 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m-21-195q-3 3-3 1q-4 0-3-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q2 3 0 3q-1 3-3 2q-3 2-4 0q-3-1-4-3l-21-2\
4"],Ï:[70.5,"m35 2q-7 0-5-4q-4-5 0-7l0-148q0-8 4-4q5-4 7 0q8 0 4 4q4 4 0 8l0 148q0 7-4 5q-4 4-8 0m24-198q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-\
8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Ð:[190.5,"m36 0q-8 0-4-4q-5-5 0-8l0-142q0-9 5-4q4-4 8 0l49 0q44 0 24 22q24 23 0 43q0 21-6 16q-6 17-12 11q-12 11\
-17 6q-17 6-22 0m-34-26l32 0q15 0 12-4q11-4 8-8q7-8 4-11q4-12 0-15q0-31-16-15q-15-16-30 0l-32 0m-43 72q-6 0-3-3q-3-3 0-5q0-6 3-3q3-3 6 0l81 0q5 0 4 3q3 3 0 6q0 5-3 3q-4 3-5 0"],Ñ:[
187,"m34 2q-7 0-4-4q-4-4 0-8l0-148q0-8 4-4q4-4 6 0q6 0 3 2q3 2 4 5l95 124l-6 0l0-118q0-7 4-4q4-4 7 0q7 0 4 4q4 4 0 7l0 150q0 7-4 4q-3 4-6 0q-6 0-3-2q-4-2-4-6l-95-124l6 0l0 118q0 8-\
4 4q-3 4-8 0m12-194q-4 0-2-3q-2-3 1-4q3-14 8-7q9-8 12 0q7 0 6 3q6 2 6 3q5 3 5 3q6 3 4 0q7 0 4-4q4-3 1-5q1-4 2-1q3-2 3 0q4 1 2 2q2 2-1 5q-3 14-8 7q-9 8-12 0q-7 0-6-2q-6-3-6-3q-5-4-5\
-2q-5-2-6 0q-6 0-4 3q-4 3-1 5q-1 3-2 2q-2 2-4 0"],Ò:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q\
0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-12-168l-24-26q-4-3 0-\
4q1-4 2-3q3-3 3-1q4-1 4 1q4 1 3 4l19 28q2 4-1 3q0 3-3 3q-3 2-4 0q-4-1-2-3"],Ó:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 \
11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 2\
4 0m13-168q-3 3-4 1q-4 0-2-2q-3-3-1-3q-1-3 2-4l20-28q3-4 3-1q4-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Ô:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6\
q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20\
q0 30 13 16q14 17 24 0m-21-168q-3 3-4 1q-4 0-2-2q-3-2-1-3q-1-3 3-3l18-26q3-5 5-2q4-3 6 0q6 0 4 3q5 2 3 5l18 26q3 3-1 3q0 3-3 2q-3 2-4 0q-4-1-3-3l-21-24"],Õ:[196.2,"m98 2q-25 0-19-\
11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0\
-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-47-167q-4 0-3-3q-2-3 1-4q3-14 9-7q9-8 12 0q7 0 6 3q6 2 5 3q6 3 5 3q5 3 5 0q7 0 3-4q4-3 1-5q2-4 2-\
1q2-2 3 0q4 1 3 2q2 2-1 5q-3 14-9 7q-8 8-13 0q-6 0-7-2q-6-3-5-3q-6-4-5-2q-5-2-5 0q-6 0-4 3q-4 3-1 5q-2 3-2 2q-2 2-3 0"],Ö:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6\
-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-1\
1 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m24-171q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 \
8-4 4q-4 4-8 0"],"×":[150,"m38-20q-4 4-4 0q-4 0-3-3q-3-3 0-5q-1-4 4-4l37-36l-38-37q-3-4 0-3q-1-4 2-3q2-2 3-2q3-2 3 0q4 1 3 3l37 37l37-37q4-4 4 0q5 1 3 3q3 3 0 4q1 5-4 4l-38 37l37 \
36q3 3 0 4q1 3-2 3q-1 3-3 2q-3 1-4 0q-3 0-3-4l-37-36"],Ø:[196.2,"m98 2q-25 0-19-11q-20-11-10-20q-10-21 0-27q0-21 6-17q6-16 11-12q11-12 15-6q16-7 19 0q26 0 19 11q19 12 10 20q11 20 \
0 28q0 20-6 17q-6 17-11 12q-11 12-16 6q-15 6-20 0m0-27q16 0 12-7q11-8 6-14q7-14 0-20q0-30-14-17q-13-16-25 0q-16 0-11 7q-12 8-6 14q-6 14 0 20q0 30 13 16q14 17 24 0m-41 32q-3 5-3 1q-\
4 1-4-1q-3-1-3-3q-3-3 0-3q-1-4 3-5l11-18l9-16l66-112l6-12l12-20q2-4 4-1q3-1 4 1q4 1 2 2q3 3 1 4q0 4-3 4l-11 19l-9 15l-66 113l-6 12"],Ù:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-1\
4q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m-12-195\
l-24-26q-3-3 0-4q0-4 3-3q2-3 4-1q4-1 3 1q4 1 3 4l20 28q2 4-1 3q-1 3-3 3q-3 2-3 0q-4-1-3-3"],Ú:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4\
q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m13-195q-3 3-3 1q-4 0-3-2q-3-3-1-3q0-3 2-4l19-28q\
3-4 4-1q4-1 4 1q3 1 3 3q2 3 0 4q0 4-3 3"],Û:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-\
12 0-23l0-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m-20-195q-4 3-3 1q-4 0-3-2q-3-2-1-3q0-3 2-3l18-26q4-5 4-2q5-3 5 0q6 0 5 3q4 2 4 5l18 26q3 3-1 3q-1 \
3-3 2q-3 2-4 0q-3-1-3-3l-22-24"],Ü:[184.5,"m92 2q-18 0-14-4q-14-5-9-9q-9-10-5-14q-5-14 0-18l0-90q0-8 4-4q4-4 8 0q8 0 4 4q4 4 0 8l0 90q0 23 11 12q11 12 20 0q21 0 11-12q11-12 0-23l0\
-90q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 90q0 24-8 17q-8 17-17 8q-16 8-25 0m24-198q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0m-47 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4\
-4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],Ý:[154.5,"m77 2q-7 0-5-4q-4-5 0-8l0-76l7 19l-60-84q-4-5 1-5q0-5 4-4q4-3 7 0q4 0 5 2q4 3 3 5l45 64l-7 0l45-64q4-6 4-2q4-2 5 0q7 0 3 3q4 3 \
0 6q0 4-4 6l-59 84l6-19l0 76q0 17-16 0m13-195q-3 3-4 1q-3 0-3-2q-3-3-1-3q-1-3 2-4l20-28q3-4 4-1q3-1 4 1q4 1 2 3q3 3 0 4q0 4-3 3"],Þ:[163.8,"m35 1q-7 0-5-5q-4-4 0-8l0-145q0-8 5-4q4\
-4 8 0q7 0 4 4q4 4 0 7l0 15l45 0q29 0 16 15q16 14 0 26q0 26-16 15q-16 15-29 0l-45 0l0 20q0 8-4 4q-4 5-8 0m16-63l40 0q17 0 9-7q9-8 0-15q0-14-9-8q-9-8-17 0l-40 0"],ß:[163.2,"m109 2q\
-11 0-11-2q-11-3-9-5q-4-3-2-3q-1-4 0-4q1-3 2-3q3-2 3-1q4-1 4 2q8 5 9 2q9 2 7 0q9 0 5-4q5-3 0-8q0-5-5-4q-5-4-13-4q-20-6-8-8q-8-9 0-12q0-5 1-5q2-5 4-5q4-6 7-6q6-7 3-4q3-5 0-5q0-7-5-4\
q-5-4-10 0q-16 0-8 10q-8 9 0 17l0 106q0 8-5 4q-4 4-7 0q-8 0-4-4q-4-4 0-8l0-101q0-31 17-16q17-17 30 0q16 0 11 5q11 4 5 8q6 7 0 11q0 9-4 7q-3 8-10 8q-5 6-3 3q-3 3-1 3q-2 3 0 2q0 6 6 \
4q5 4 14 4q19 5 8 9q8 9 0 14q0 12-6 9q-6 8-11 6q-11 4-15 0"],à:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 \
6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 \
60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m2-142l-24-35q-3-4 1-4q0-4 3-3q3-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],á:[136.8,
"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0\
-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-1\
0 0m26-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 2 2q3 3 1 4q0 4-2 4"],â:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18\
l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 \
0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m49-151q3 4-2 3q-1 3-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-3 4-3 0q-4 0-2\
-1q-4-2-1-3q-1-3 2-4l18-33q3-6 5-3q4-3 6 0q6 0 4 3q4 3 4 6"],ã:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 \
6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 \
60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m-27-147q-4-1-2-2q-2-2 1-5q1-5 2-5q3-5 3-4q3-5 6-2q4-3 7 0q7 0 4 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q4-4 1-5\
q0-3 2-1q2-2 4 0q4 0 2 3q2 2-1 5q-1 6-4 7q-3 7-6 4q-6 5-9 0q-6 0-5-3q-5-2-4-3q-4-3-4-3q-4-3-4 0q-6 0-3 4q-4 4-1 5q-1 3-2 2q-2 1-4 0"],ä:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-1\
1q0-14 7-8q7-8 15-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-\
4 0-3q0-4 2-4q2-3 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m38-150q-8 0-4-4q-4-4 0-8q0-7 4-4\
q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],å:[136.8,"m56 2q-13 0-10-5q-11-5-5-8q-6-9 0-11q0-14 7-8q7-8 15\
-3q16-3 27 0l12 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q8 0 7-4q6-4 4-7q4-6 0-9l0-29q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4 0-3q0-4 2-4q2-3\
 5-2q11-5 11-2q11-2 8 0q18 0 12 6q12 5 6 11q5 11 0 18l0 60q0 8-3 4q-4 4-7 0q-7 0-4-4q-4-4 0-8l0-12l2 0q-2 9-5 6q-5 7-8 3q-8 3-10 0m14-138q-9 0-7-5q-8-4-4-7q-4-7 0-8q0-9 4-7q4-7 8-4\
q7-4 9 0q9 0 7 4q7 4 4 7q4 7 0 9q0 8-4 7q-4 7-7 4q-7 5-9 0m0-15q7 0 5-5q4-4 0-7q0-7-4-5q-5-5-7 0q-7 0-5 5q-4 5 0 7q0 7 4 4q5 5 7 0"],æ:[216.2,"m59 2q-15 0-10-5q-11-5-6-8q-6-9 0-11\
q0-14 7-8q7-8 16-3q15-3 28 0l11 0l0 18l-12 0q-15 0-10 1q-9 1-4 4q-4 4 0 6q0 8 6 6q6 5 10 0q9 0 6-4q6-4 4-7q4-7 0-9l0-28q0-12-6-6q-6-5-12 0q-8 0-8 1q-8 2-10 4q-4 3-4-1q-4-1-2-3q-2-4\
 0-3q0-4 2-4q2-3 5-2q12-5 10-2q11-2 9 0q17 0 11 7q12 6 5 13l-8 0q7-13 13-6q12-7 14 0q13 0 10 5q11 4 7 8q7 8 4 11q4 11 0 14l0 1q0 5-3 2q-3 2-6 0l-77 0l0-18l67 0l-4 3q0-11-4-8q-3-8-6\
-4q-7-4-9 0q-10 0-7 5q-7 5-4 8q-3 9 0 13l0 2q0 20 8 10q10 11 18 0q7 0 8-2q8-1 7-4q6-4 4 1q4 0 2 3q2 2 1 4q0 4-2 3q-1 4-5 3q-9 5-11 3q-11 2-10 0q-21 0-15-8q-15-9-6-17l5 0q-4 16-12 9\
q-12 9-19 0"],ç:[118,"m73 2q-19 0-15-7q-14-8-8-15q-7-14 0-20q0-14 4-12q4-12 8-8q9-8 11-4q12-5 15 0q8 0 10 3q9 2 9 5q4 3 1 3q1 3-1 4q0 4-3 2q-2 3-3 1q-4 0-4-2q-6-3-6-2q-5-1-5 0q-9 \
0-6 2q-6 3-5 5q-4 4-2 8q-2 7 0 9q0 19 8 11q9 10 17 0q5 0 5-1q6-2 6-3q4-2 3 0q4 1 2 3q2 2 1 4q0 4-1 3q-1 4-4 2q-8 5-10 2q-9 2-8 0m-2 47q-5 0-5-1q-5 0-4-2q-4-1-1-3q-2-3 1-3q1-3 3-1q2\
-2 4 2q3 1 3 0q3 1 4 0q6 0 4-2q3-2 0-4q0-2-2-2q-2-2-5 0q-2 0-2 1q-1 0-2 0q-2 1-2 0q-1 0-1-2q-1 0-1-2q0-2 0-2l3-19l17 0l-3 19l-8-3q3-1 3 0q3-1 2 0q10 0 7 5q6 5 0 8q0 10-8 6q-9 6-13 \
0"],è:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6\
-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m-16-142l-25-35q-3-4 1-4q1-4 3-3q3-2 3-1q\
4-1 4 1q4 1 2 5l19 37q2 4-1 4q-1 3-4 2q-3 1-3 0q-4 0-2-4"],é:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4\
-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-1\
1 3q-12 2-10 0m7-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q2 3 1 4q1 4-3 4"],ê:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 \
18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5\
-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m30-151q3 4-1 3q-2 3-3 2q-3 1-3 0q-3 0-3-4l-20-32l-20 32q-3 4-3 0q-3 0-3-1q-3-2-2-3q-1-3 3-4l18-33q2-6 5-3q4-3 6 0q6 0 4\
 3q5 3 3 6"],ë:[135.5,"m76 2q-20 0-15-7q-15-8-8-14q-8-15 0-19q0-19 7-14q8-14 14-9q14-8 18 0q13 0 10 5q10 4 8 8q7 8 4 11q4 11 0 15q0 4-3 3q-3 2-6 0l-80 0l0-18l70 0l-4 4q0-12-3-8q-4\
-7-6-4q-6-5-10 0q-10 0-8 5q-7 5-4 9q-4 9 0 12l0 2q0 20 10 11q9 10 19 0q7 0 8-2q8-1 7-4q5-4 4 1q4 0 3 3q2 2 1 4q0 4-2 3q-2 4-4 3q-9 5-11 3q-12 2-10 0m19-150q-8 0-4-4q-4-4 0-8q0-7 4-\
4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-47 0q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],ì:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4\
q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m-12-142l-24-35q-3-4 1-4q0-4 3-3q3-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],í:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4\
 8 0q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m12-142q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 2 2q3 3 1 4q0 4-2 4"],î:[63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5\
q4-4 8 0q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m35-151q3 4-2 3q-1 3-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-3 4-3 0q-4 0-2-1q-4-2-1-3q-1-3 2-4l18-33q3-6 5-3q4-3 6 0q6 0 4 3q4 3 4 6"],ï:[
63.8,"m32 2q-8 0-4-5q-4-4 0-8l0-92q0-8 4-5q4-4 8 0q7 0 4 4q5 5 0 8l0 92q0 8-4 4q-4 5-8 0m24-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4\
-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],ð:[145.2,"m71 2q-19 0-13-7q-14-7-8-13q-7-13 0-18q0-16 7-13q7-13 14-7q13-7 17 0q12 0 9 3q9 3 6 8q6 7 3 12l-7 0q0-21-9-16q-\
9-16-14-8l5 0l-36 16q-6 3-4-2q-4-1-2-4q-1-3 1-4q2-5 6-2l24-11l1 4q-4-2-5-2q-5-2-5-1q-6-2-2-4q-3-4 2-4q0-4 4-2q4-2 7 1q11 3 10 4q9 4 9 5l-8 0l30-14q6-3 4 2q4 1 2 4q2 3-2 4q-1 4-6 2l\
-20 10l1-4q12 10 9 12q8 13 4 14q5 15 0 16q0 18-4 13q-5 14-8 10q-9 9-12 6q-12 4-15 0m1-24q10 0 6-4q8-4 3-8q4-7 0-11q0-15-8-9q-9-9-14 0q-10 0-7 4q-7 4-3 8q-4 7 0 10q0 16 8 10q8 8 15 \
0"],ñ:[146.2,"m32 2q-8 0-4-4q-4-4 0-8l0-94q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 16l-3-6q6-13 11-7q12-7 15 0q14 0 10 6q9 5 5 11q5 11 0 18l0 60q0 8-4 4q-4 4-8 0q-7 0-4-4q-4-4 0-8l0-59q\
0-14-6-7q-5-6-11 0q-14 0-8 8q-8 9 0 14l0 55q0 16-16 0m1-147q-4-1-2-2q-2-2 1-5q1-5 2-5q2-5 4-4q3-5 5-2q5-3 7 0q6 0 5 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q3-4 2-5q0-3 2-1q2-2 4 0q4 0 2 \
3q2 2-1 5q-1 6-4 7q-3 7-6 4q-6 5-9 0q-6 0-5-3q-5-2-4-3q-4-3-4-3q-4-3-4 0q-6 0-4 4q-3 4-1 5q-1 3-2 2q-2 1-4 0"],ò:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-\
8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 1\
0 14 0m-12-119l-24-35q-2-4 0-4q1-4 3-3q2-2 4-1q4-1 4 1q4 1 2 5l19 37q2 4-1 4q-2 3-3 2q-3 1-4 0q-3 0-3-4"],ó:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-\
4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 \
0m12-119q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1 3 2q3 3 0 4q1 4-3 4"],ô:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q1\
9 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m36-128q2 4-\
2 3q-1 3-3 2q-3 1-3 0q-4 0-2-4l-20-32l-20 32q-2 4-4 0q-3 0-3-1q-3-2-1-3q-2-3 2-4l18-33q4-6 4-3q4-3 6 0q6 0 4 3q5 3 3 6"],õ:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4\
-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 1\
9 9 11q8 10 14 0m-41-124q-3-1-2-2q-2-2 0-5q2-5 2-5q2-5 3-4q4-5 5-2q5-3 7 0q6 0 4 2q5 3 4 3q4 4 4 2q4 2 5 0q5 0 4-3q4-4 1-5q0-3 3-1q2-2 4 0q3 0 2 3q2 2 0 5q-2 6-3 7q-4 7-6 4q-5 5-10\
 0q-6 0-4-3q-5-2-4-3q-5-3-4-3q-4-3-4 0q-5 0-4 4q-4 4-1 5q0 3-3 2q-2 1-4 0"],ö:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 1\
4q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m24-127q-8 0-4-4q-4-4 0-8q0-7\
 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],"÷":[150,"m23-61q-5 0-3-3q-3-2 0-6q0-5 3-3q3-3 5 0l104 0q5\
 0 3 3q3 3 0 5q0 6-3 2q-3 3-5 0m-53 52q-7 0-4-3q-3-4 0-6q0-7 3-4q4-3 7 0q6 0 4 3q3 4 0 7q0 6-3 4q-4 3-6 0m0-98q-7 0-4-4q-3-3 0-7q0-7 3-3q4-4 7 0q6 0 4 4q3 3 0 7q0 7-3 3q-4 4-6 0"],
ø:[144,"m72 2q-19 0-14-7q-14-8-8-14q-7-15 0-19q0-15 4-12q4-11 8-9q9-8 11-4q12-5 14 0q19 0 14 8q14 8 8 14q7 14 0 20q0 15-4 11q-4 12-8 8q-9 9-11 4q-12 4-14 0m0-23q9 0 7-5q7-4 4-9q4-\
9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0m-29 29q-3 5-4 0q-4 1-3-2q-3-2-2-4q-1-4 3-4l76-129q2-4 4-1q4 0 3 2q3 2 2 4q1 3-3 5"],ù:[144.8,"m60 2q-15\
 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-\
19l4 7q-6 14-10 7q-11 7-15 0m1-142l-25-35q-2-5 0-3q1-4 3-3q3-2 4-2q3 0 4 1q4 1 2 5l19 37q2 4-1 4q-1 3-3 1q-4 2-3 0q-4-1-2-3"],ú:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60\
q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m24-14\
2q-2 3-4 1q-4 0-3-2q-3-1-1-3q-2-4 2-4l19-37q2-5 4-1q4-1 4 0q4 2 3 2q3 3 0 4q1 4-3 4"],û:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0 \
14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m48-152q2 4-1 4q-1 3-4 2q-2 1-4 0q-3-1-3-3l-20\
-32l-20 32q-2 3-4 1q-3 0-3-1q-3-2-1-3q-2-4 3-4l18-32q3-6 4-3q4-3 6 0q6 0 4 3q5 3 3 6"],ü:[144.8,"m60 2q-15 0-10-5q-10-6-5-11q-4-11 0-17l0-60q0-8 4-4q4-4 7 0q7 0 5 4q4 4 0 8l0 60q0\
 14 5 6q5 6 12 0q12 0 8-9q8-8 0-15l0-54q0-8 4-4q4-4 8 0q7 0 4 4q4 4 0 8l0 94q0 16-15 0q-7 0-4-4q-4-4 0-8l0-19l4 7q-6 14-10 7q-11 7-15 0m36-150q-8 0-4-4q-4-4 0-8q0-7 4-4q4-4 8 0q7 0\
 4 4q4 4 0 7q0 8-4 4q-3 4-8 0m-47 0q-7 0-5-4q-4-4 0-8q0-7 4-4q5-4 7 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0"],ý:[131.5,"m47 47q-5 0-4-3q-3-3-1-5q0-4 2-6l17-37l0 13l-46-106q-2-5 1-5q0-4\
 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0m31-187q-3 4-3 0q-4 0-3-1q-3-2-2-3q-1-4 2-4l19-37q2-5 4-1q4-1 4 1q4 1\
 3 2q3 3 0 4q1 4-3 4"],þ:[150,"m32 47q-8 0-4-4q-4-4 0-8l0-193q0-8 4-4q4-4 8 0q7 0 4 4q5 4 0 8l0 66l-4 0q4-13 12-8q11-8 16 0q16 0 12 8q12 8 7 14q6 14 0 20q0 19-6 15q-7 14-12 8q-12 \
7-16 0q-15 0-12-7q-12-8-4-12l4 0l0 56q0 8-5 4q-4 4-7 0m46-68q9 0 7-5q7-4 4-9q4-9 0-13q0-20-9-10q-8-10-14 0q-9 0-7 4q-7 5-4 9q-4 9 0 13q0 19 9 11q8 10 14 0"],ÿ:[131.5,"m47 47q-5 0-\
4-3q-3-3-1-5q0-4 2-6l17-37l0 13l-46-106q-2-5 1-5q0-4 4-3q4-3 7 0q6 0 3 2q4 3 2 7l34 84l-7 0l34-84q3-7 4-3q4-2 6 0q5 0 3 3q4 3 0 4q1 5-2 5l-61 139q-3 7-4 2q-4 3-6 0m43-195q-8 0-4-4q\
-4-4 0-8q0-7 4-4q4-4 8 0q7 0 4 4q4 4 0 7q0 8-4 4q-4 4-7 0m-48 0q-7 0-4-4q-4-4 0-8q0-7 4-4q4-4 7 0q8 0 4 4q4 4 0 7q0 8-4 4q-4 4-8 0"],"–":[125,"m8-58q-4 0-3-2q-3-3 0-4q0-4 3-3q3-2\
 4 0l109 0q5 0 2 2q3 3 0 4q0 4-3 3q-2 2-5 0"],"—":[250,"m8-58q-4 0-3-2q-3-3 0-4q0-4 3-3q3-2 4 0l234 0q4 0 3 2q3 3 0 4q0 4-3 3q-3 2-4 0"],"‘":[62,"m27-172q3-4 4 0q4-1 2 2q3 2 0 \
4q1 3-4 4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q6 5 0 8q0 8-5 6q-5 5-9 0q-9 0-4-6q-6-6 0-11q0-6 2-6q1-7 3-7q3-6 6-8"],"’":[62,"m35-115q-3 4-4 1q-3 0-3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5\
l1 9q-9 0-5-6q-6-4 0-9q0-8 6-5q4-6 9 0q9 0 5 6q5 6 0 11q0 6-1 7q-1 6-4 7q-3 7-6 7"],"“":[110.8,"m27-172q3-4 4 0q4-1 2 2q3 2 0 4q1 3-4 4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q6 5 0 8q0 8\
-5 6q-5 5-9 0q-9 0-4-6q-6-6 0-11q0-6 2-6q1-7 3-7q3-6 6-8m49 0q3-4 4 0q3-1 3 2q3 2 0 4q0 3-3 4q-5 7-2 6q-2 6 0 5l-1-8q9 0 5 5q5 5 0 8q0 8-4 6q-6 5-8 0q-9 0-5-6q-5-6 0-11q0-6 1-6q2-7\
 3-7q3-6 6-8"],"”":[110.8,"m35-115q-3 4-4 1q-3 0-3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5l1 9q-9 0-5-6q-6-4 0-9q0-8 6-5q4-6 9 0q9 0 5 6q5 6 0 11q0 6-1 7q-1 6-4 7q-3 7-6 7m49 0q-3 4-4\
 1q-3 0-3-2q-3-2 0-3q0-4 3-4q5-7 2-6q2-6 0-5l1 9q-9 0-5-6q-6-4 0-9q0-8 5-5q5-6 9 0q8 0 6 6q4 6 0 11q0 6-1 7q-1 6-3 7q-3 7-6 7"],"•":[131,"m66-22q-13 0-10-6q-10-6-7-10q-6-10 0-12q\
0-12 6-10q6-10 10-6q10-7 14 0q12 0 10 6q10 6 6 10q7 10 0 13q0 12-6 10q-7 10-10 6q-10 6-12 0"],"…":[186.2,"m94 1q-9 0-5-5q-5-5 0-9q0-8 5-5q5-5 9 0q8 0 5 5q5 5 0 8q0 9-5 5q-5 5-8 0\
m62 0q-9 0-5-5q-5-5 0-9q0-8 5-5q5-5 9 0q8 0 5 5q5 5 0 8q0 9-5 5q-5 5-8 0m-125 0q-8 0-5-5q-6-5 0-9q0-8 6-5q5-5 8 0q9 0 5 5q5 5 0 8q0 9-5 5q-5 5-9 0"],"€":[150,"m97 2q-18 0-15-7q-1\
4-8-9-15q-10-15-3-22l4 7l-17 0q-5 0-3-3q-3-3 0-5q0-5 3-3q3-3 5 0l16 0l-5 6q0-8 0-7q0-7 1-7l4 6l-16 0q-5 0-3-3q-3-3 0-5q0-4 3-4q3-3 5 0l19 0l-6 7q3-21 10-15q9-15 14-8q15-8 18 0q12 0\
 11 4q12 3 9 8q3 4 2 4q0 4-1 3q-1 4-2 2q-3 3-4 0q-4 0-4-3q-5-5-8-2q-7-2-7 0q-10 0-8 5q-8 4-6 8q-5 9-3 14l-4-7l34 0q4 0 3 3q3 4 0 4q0 5-3 3q-3 3-4 0l-37 0l5-5q0 6 0 7q0 7 0 7l-5-5l3\
7 0q4 0 3 4q3 3 0 4q0 5-3 3q-3 3-4 0l-34 0l4-6q3 14 5 8q6 9 8 4q8 4 10 0q7 0 7-2q6-1 7-5q5-3 4 0q3 0 3 3q2 2 2 3q0 4 0 4q-1 4-4 3q-8 8-12 4q-12 3-12 0"]}};Object.assign(fonts,{pixel:JERSEY2,small:NUNITO});function writes({picture:picture4,fine},{x,y,w,h,step:step2,size:size2},text4,empty2){let g=picture4.getContext("2d"),out=[];for(let line2 of(text4||
empty2).split(`
`)){let l="";for(let word3 of line2.split(" ")){let next=l?`${l} ${word3}`:word3;l&&measure(next,size2)>w?(out.push(l),l=word3):l=next}out.push(l)}g.font=`700 ${size2*fine}px 'Pixe\
l Mascots Small'`,g.textAlign="left",g.fillStyle=text4?"#5a6fae":"#b9a583",out.slice(0,Math.floor(h/step2)).forEach((l,i)=>g.fillText(l,x*fine,(y+13+i*step2)*fine))}function createFlat({
album,show:show3,words:words2}){let{flat:flat2}=album,done=null,spots=[],first=0,run2=0,box3=({x,y,w,h})=>({x:x*done.k,y:y*done.k,w:w*done.k,h:h*done.k}),put2=next=>{done=next;let{
v,p,k,picture:picture4,fine}=done;if(spots=p.spots.map(s=>({...s,label:s.label==="close"?words2("book_close"):s.label})),p.strip&&v.to>v.from)for(let i=0;i<p.strip.many;i++)spots.push(
{x:p.strip.x+i*p.strip.w/p.strip.many,y:p.strip.y,w:p.strip.w/p.strip.many,h:p.strip.h,label:`${words2("dragIt")} ${i+1}`,does:{at:v.from+i/(p.strip.many-1)*(v.to-v.from)}});p.note&&
writes(done,p.note,v.note,words2("book_note")),show3({picture:picture4,fine,k,w:p.w*k,h:p.h*k,book:done.book,spots:spots.map((s,n)=>({...box3(s),n,label:s.label,..."on"in s&&{on:!!s.
on}})),name:p.name&&{...box3(p.name),text:v.rec?.name||""},note:p.note&&{...box3(p.note),text:v.note||"",day:v.day,letters:p.note.size*k,line:p.note.step*k},says:flat2.says,turns:[
-1,1].map(by=>done.half&&done.side!==(by>0?1:0)||p.spots.some(s=>s.does.turn===by))}),done.both.news&&flat2.see(v,done.both.news,done.half?done.side:void 0)};async function draw2(){
let n=++run2,v=flat2.view;if(!v)return done=null,show3(null);try{let next=await flat2.draw(v,done,first);return n!==run2?void 0:next?(next.half&&(first=0),put2(next)):flat2.lost(v)}catch(e){
return console.error(e),n===run2&&album.close()}}flat2.hear(draw2);function step2(by){if(done){if(done.half&&done.side!==(by>0?1:0))return put2(flat2.turned(done,by>0?1:0));if(done.
both.spots.some(s=>s.does.turn===by))return first=by>0?0:1,flat2.does({turn:by})}}return{step:step2,draw:draw2,press(n){let s=spots[n];if(s)return"at"in s.does?flat2.move(done.v,s.
does.at):s.does.turn?step2(s.does.turn):flat2.does(s.does)},rename(text4){let name=String(text4).trim().slice(0,40);return name&&name!==done?.v.rec?.name?flat2.does({name}):void 0},
write(day2,text4){flat2.writeDay(day2,{note:String(text4).slice(0,400)}),done?.v.day===day2&&(done.v.note=String(text4).slice(0,400))},close:()=>flat2.does({close:!0})}}var later=draw2=>{let size2=null,sheet5=()=>{let c=draw2();return size2||={width:c.width,height:c.height,dark:c.dark},c};return{get width(){return size2?.width??sheet5().width},get height(){
return size2?.height??sheet5().height},get dark(){return size2?size2.dark:sheet5().dark},get px(){return sheet5().px},toDataURL(){return this}}};function createStand({store,t,keep,save,show:show3,nobody,changed:changed2=()=>{}}){let here=!1,room3={w:700,h:560},desktop={...keep,book:()=>keep.book().then(b=>(here=!0,changed2(),
b),()=>null),async store({cuts,ms,still:still2,poses,dark,on,...plain3}){let rest2=()=>new Promise(r=>setTimeout(r));return here&&keep.store({...plain3,film:await pack({cuts,ms,still:still2,
poses,dark,on},rest2)})},film:async id3=>unpack((await keep.film(id3)).film),save(bytes2,called){let end=bytes2[0]===71?".gif":".png";return save(bytes2,called.endsWith(end)?called:
called+end)}},moments=new Moments(()=>store.world),album=createAlbum({React:null,store,desktop,moments,shares:!1,stills:!0,copies:!1,later,cached:3,t,room:()=>({w:room3.w,h:room3.h}),
changed:changed2}),flat2=createFlat({album,words:t,show:show3}),photographer=new Photographer({world:()=>here?store.world:null,list:()=>moments.list,on:()=>store.settings.photos,hush:()=>album.
open,known:(id3,egg2)=>!!store.save.pets?.[id3]?.secrets?.includes(egg2),pictured:on=>album.pictured(on),taken:x=>album.shoot(x).catch(e=>(console.error(e),null)),asking:()=>!1,missed:()=>0});
moments.start(),photographer.start();let diary=createDiary({store,t,days:()=>album.days,write:album.writeDay}),refresh=()=>album.refresh().catch(()=>{}),does={open(size2){Object.assign(
room3,size2),refresh(),album.show()},room(size2){Object.assign(room3,size2),album.fit()},close:()=>album.close(),press:n=>flat2.press(n),step:by=>flat2.step(by),rename:text4=>flat2.
rename(text4),write(day2,text4,draw2){flat2.write(day2,text4),draw2&&flat2.draw()},keep:()=>album.keep()||nobody()};return{room:room3,get menu(){return here?{news:album.news}:void 0},
ask:(what2,...x)=>Object.hasOwn(does,what2)&&does[what2](...x),refresh,stop(){moments.stop(),photographer.stop?.(),diary?.stop?.()},album,photographer,moments,diary}}function outbox(most,mark3=""){let n=0,id3=0,waiting=[];return{get length(){return waiting.length},send(text4){let parts2=[];for(let i=0;i<text4.length||!i;){let long2=most;for(;long2>
1&&JSON.stringify(text4.slice(i,i+long2)).length>most;)long2=Math.floor(long2*.8);parts2.push(text4.slice(i,i+long2)),i+=long2}id3++,waiting.push(...parts2.map((p,i)=>({piece:[++n,
`${mark3}${id3}`,i,parts2.length,p],at:-1/0})))},next(t,many=3){let q=waiting.slice(0,many).find(x=>t-x.at>2500);return q&&(q.at=t),q?.piece},get first(){return waiting[0]?.piece},
got(numbers2){waiting=waiting.filter(x=>!numbers2.includes(x.piece[0]))},clear(){waiting=[]}}}function inbox(){let parts2=new Map,seen=[];return{get seen(){return seen},take([n,id3,
i,of,text4]){if(seen.includes(n))return null;seen=[...seen,n].slice(-24);let l=parts2.get(id3)||[];return l[i]=text4,parts2.set(id3,l),Object.keys(l).length<of?null:(parts2.delete(
id3),l.join(""))}}}var wrap=(head2,body="")=>`${JSON.stringify(head2)}
${body}`,unwrap=text4=>{let i=text4.indexOf(`
`);return[JSON.parse(text4.slice(0,i)),text4.slice(i+1)]};var PIECE=8e4;function createBook({store,t,changed:changed2,wake}){let run2=Math.random().toString(36).slice(2,8),out=outbox(PIECE,`${run2}-`),came=inbox(),asked=new Map,calls=0,told2=[],
said2=told2,saidAt=0,send=(head2,body)=>{out.send(wrap({run:run2,...head2},body)),wake()},call=(head2,body)=>new Promise((ok,no)=>{asked.set(++calls,[ok,no]),send({re:calls,...head2},
body)}),lists=new Map,files={async get(at3){let name=nameOf(at3),[{none:none2,version},text4]=await call({do:"get",name});return ID3.test(name)||lists.set(name,version),none2?null:
{json:async()=>JSON.parse(text4)}},async put(at3,text4){let name=nameOf(at3),[{stale,version}]=await call({do:"put",name,version:ID3.test(name)?void 0:lists.get(name)},text4);if(stale)
throw Object.assign(new Error("somebody else wrote it"),{stale});ID3.test(name)||lists.set(name,version)},del:at3=>call({do:"del",name:nameOf(at3)}),names:async()=>(await call({do:"\
names"}))[0].names},pages=0,last="",stand3=createStand({store,t,changed:changed2,keep:createAlbumKeep(files,{film:cleanFlat,locks:null}),async save(bytes2,name){let[{called}]=await call(
{do:"save",name},textOf(bytes2));return`Downloads/${called}`},nobody:()=>send({page:null,nobody:!0}),async show(x){let n=++pages;if(!x)return last="",send({page:null});let{picture:picture4,
w,h,spots,name,note,says,turns}=x,{cw,ch}=stand3.room,columns=Math.max(1,Math.min(255,Math.ceil(w/cw))),rows=Math.max(1,Math.min(255,Math.ceil(h/ch))),rest2=breaks(r=>setTimeout(r)),
fine=picture4.width/w,width=Math.max(picture4.width,Math.round(columns*cw*fine)),height=Math.max(picture4.height,Math.round(rows*ch*fine)),px=new Uint32Array(width*height);for(let y=0;y<
picture4.height;y++)px.set(picture4.px.subarray(y*picture4.width,(y+1)*picture4.width),y*width);await rest2();let text4=textOf(await sheet({width,height,px},rest2));if(n!==pages)return;
let same2=text4===last;last=text4;let near=({x:a,y:b,w:wide2,h:high,...rest3})=>({...rest3,x:Math.round(a),y:Math.round(b),w:Math.round(wide2),h:Math.round(high)});return send({page:{
columns,rows,w,h,spots:spots.map(near),name:name?.text,note:note&&[note.day,note.text],says,turns},same:same2},same2?"":text4)}});return stand3.room.cw=8,stand3.room.ch=20,{stand:stand3,
ask(what2,...x){what2==="open"&&(last=""),stand3.ask(what2,...x)},hear({got,down},now2){if(got&&out.got(got),!down)return;if(told2.includes(down[0])){now2-saidAt>1e3&&(said2=null);
return}told2=[...told2,down[0]].slice(-8),wake();let text4=came.take(down);if(text4===null)return;let[head2,body]=unwrap(text4);if(head2.run!==run2)return;let[ok,no]=asked.get(head2.
re)||[];asked.delete(head2.re),head2.error?no?.(new Error(head2.error)):ok?.([head2,body])},next(now2){let piece=out.next(now2);return!piece&&!(said2!==told2)?null:(said2=told2,saidAt=
now2,{piece,got:told2})}}}var ID3=/^[0-9a-f]{12}$/,nameOf=at3=>at3.replace(/^book\/|\.json$/g,"");export{createBook};
