/* Built by pi/build.mjs from pi/src, opencode/src and player/. Change those, not this file. */
import{readFileSync as readFileSync3}from"node:fs";import{join}from"node:path";import{getAgentDir}from"@earendil-works/pi-coding-agent";var QUARTERS=" ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█",OCTANTS=(()=>{let old={1:118440,2:118443,3:129922,20:130022,40:130023,63:129925,64:118435,128:118432,192:9602};old[252]=
9606,[...QUARTERS].forEach((c,q)=>{let bits=0;for(let i=0;i<8;i++)q&1<<(i>>2)*2+(i&1)&&(bits|=1<<i);old[bits]=c.codePointAt(0)});let next=118016;return Array.from({length:256},(_,i)=>String.
fromCodePoint(old[i]||next++))})(),far=(a,b)=>((a&255)-(b&255))**2+((a>>>8&255)-(b>>>8&255))**2+((a>>>16&255)-(b>>>16&255))**2;function quarters(l,behind,fine){let all=[...new Set(
l)];if(all.length===1)return l[0]?["█",l[0],0]:null;let parts=fine?l.map((_,i)=>[i]):[0,1,4,5].map(i=>[i,i+2]),best=null;for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
let off=0,bits=0,[a,b]=all[i]?[all[i],all[j]]:[all[j],all[i]];parts.forEach((part,q)=>{let x=0,y=0;for(let p of part)x+=far(l[p]||behind,a),y+=far(l[p]||behind,b||behind);(x<y||x===
y&&l[part[0]]===a)&&(bits|=1<<q),off+=Math.min(x,y)}),(!best||off<best.off)&&(best={off,bits,a,b})}return best.bits||best.b?[(fine?OCTANTS:QUARTERS)[best.bits],best.a,best.b]:null}
function createSheet({straight,turned,ink}){let W=0,H=0,CW=1,CH=2,K=1,[top,low]=[0,0],px=new Uint32Array(0),words=[],dot=(x,y,v,o=1)=>{if((v>>>24)*o<128)return;let[x0,x1]=[Math.max(
0,Math.round(x*K)),Math.min(W,Math.round((x+1)*K))],[y0,y1]=[Math.max(0,Math.round(y*K)),Math.min(H,Math.round((y+1)*K))];if(!(x0>=x1||y0>=y1))if([top,low]=[Math.min(top,y0),Math.max(
low,y1)],v=(v|4278190080)>>>0,x1-x0===1)for(let j=y0;j<y1;j++)px[j*W+x0]=v;else for(let j=y0;j<y1;j++)px.fill(v,j*W+x0,j*W+x1)},at=v=>Math.round(v*K)/K,picture=({m,e,w,h,cut,o})=>{
if(!straight(m)){let p=turned(e,m);p?.px.forEach((v,i)=>v&&dot(at(p.x)+Math.round(i%p.w*p.cell),at(p.y)+Math.round((i/p.w|0)*p.cell),v,o));return}let c=cut?.map((v,i)=>v/(i%2?h/e.height:
w/e.width)),wide=Math.round(Math.abs(m[0])*e.width),tall=Math.round(Math.abs(m[3])*e.height),[x0,y0]=[at(m[4]),at(m[5])];for(let y=0;y<tall;y++)for(let x=0;x<wide;x++){let a=Math.floor(
(x+.5)*e.width/wide),b=Math.floor((y+.5)*e.height/tall),v=e.px[b*e.width+a];v&&(!c||a>=c[0]&&b>=c[1]&&a<c[2]&&b<c[3])&&dot(m[0]<0?x0-x-1:x0+x,m[3]<0?y0-y-1:y0+y,v,o)}},button=({x,y,
size})=>{let n=Math.max(9,Math.round((size-1)/2)*2+1),c=(n-1)/2,[x0,y0]=[Math.round(x+(size-n)/2),Math.round(y+(size-n)/2)],[wide,away]=n<17?[0,2]:[1,4],dotted=(i,j)=>Math.abs(j-c)<=
wide&&[-away,0,away].some(m=>Math.abs(i-c-m)<=wide);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let far2=Math.hypot(i-c,j-c);far2<n/2+.2&&dot(x0+i,y0+j,far2>n/2-.9||dotted(i,j)?INK2:PAPER)}},
sheet={clear(w,h,size,k=1){[CW,CH]=size,K=k;let[a,b]=[Math.floor(w*CW*K),Math.floor(h*CH*K)];a!==W||b!==H?px=new Uint32Array((W=a)*(H=b)):px.fill(0,top*W,low*W),[top,low]=[H,0],words=
[]},stamp({w,px:l},x0,y0){l.forEach((v,i)=>v&&dot(x0+i%w,y0+(i/w|0),typeof v=="number"?v:ink(v)))},scene(list,round){for(let q of list)if(q.kind==="picture")picture(q);else if(q.kind===
"box"){let v=ink(q.color),n=Math.max(1,Math.ceil(q.w)),k=Math.max(1,Math.round(q.h));for(let i=0;i<n;i++)for(let j=0;j<k;j++)dot(at(q.m[4])+Math.round(q.m[0]*i+q.m[2]*j),at(q.m[5])+
Math.round(q.m[1]*i+q.m[3]*j),v,q.o)}else q.kind==="dots"&&round?button(q):q.kind!=="shade"&&words.push(q)},show(cell,text,behind,fine){if(CW>1)for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=
2){let l=[];for(let i=0;i<8;i++)l.push(px[(y+(i>>1))*W+x+(i&1)]);let c=quarters(l,behind,fine);c&&cell(x>>1,y>>2,...c)}else for(let y=0;y<H;y+=2)for(let x=0;x<W;x++){let a=px[y*W+x],
b=px[(y+1)*W+x];a?cell(x,y>>1,"▀",a,b):b&&cell(x,y>>1,"▄",b,0)}sheet.words(text)},words(text){for(let q of words){let y=Math.round(q.y/CH),x=Math.round(q.x/CW);if(q.kind==="say"){
let wide=Math.max(...q.lines.map(l=>l.length));x=Math.max(0,Math.min(W/CW-wide-2,x)),q.lines.forEach((l,i)=>text(x,y+i,` ${l.padEnd(wide)} `,INK2,PAPER,!!q.press))}else q.kind==="w\
ord"?text(x,y,q.text,ink(q.color),0,!0):text(...sheet.dots(q)," ··· ",INK2,PAPER,!0)}},dots:({x,y,size})=>[Math.round((x+size/2)/CW-2.5),Math.floor((y+size-1)/CH)],get painted(){
return{w:W,h:H,px,rows:[Math.min(top,low),low]}},sum(){let a=2166136261;for(let i=top*W;i<low*W;i++)px[i]&&(a=Math.imul(a^px[i]^Math.imul(i,2654435761),16777619));return`${a} ${words.
map(q=>[Math.round(q.x/CW),Math.round(q.y/CH),q.lines||q.text||""])}`}},INK2=ink("#2a2145"),PAPER=ink("#fffaf0");return sheet}function createGround({size,page,edge=0}){let kept=new WeakMap,element=rect=>({get pad(){let r=rect(),p=page();return r&&[r.x-p.x,p.x+p.w-r.x-r.w].map(free=>Math.max(0,edge-free)*size()[0])},
get isConnected(){return!!rect()},contains:()=>!1,getBoundingClientRect(){let[cw,ch]=size(),r=rect(),p=page(),[left,top]=[(r.x-p.x)*cw,(r.y-p.y)*ch];return{left,top,right:left+r.w*
cw,bottom:top+r.h*ch,width:r.w*cw,height:r.h*ch}}});return{element,of(b){return kept.has(b)||kept.set(b,element(()=>b.isDestroyed?null:{x:b.x,y:b.y,w:b.width,h:b.height})),kept.get(
b)}}}function depths(page,box,foot,least){let end=foot?foot.x:page.x+page.w,low=page.y+page.h,[a,b]=[box.x-page.x<least?page.x:box.x,end-box.x-box.w<least?end:box.x+box.w];return[{
x:page.x,y:low,w:a-page.x},{x:a,y:box.y,w:b-a},{x:b,y:low,w:end-b},...foot?[{x:end,y:Math.min(foot.y,low),w:page.x+page.w-end}]:[]].filter(q=>q.w>0)}import{existsSync,readFileSync}from"node:fs";import{createRequire}from"node:module";import{fileURLToPath}from"node:url";import{compileFunction}from"node:vm";var need=createRequire(
import.meta.url),packs=["./packs/","../opencode/packs/"].map(p=>new URL(p,import.meta.url)).find(p=>existsSync(p)),load=name=>{let filename=fileURLToPath(new URL(name,packs)),module={
exports:{}};return compileFunction(readFileSync(filename,"utf8"),["module","exports","require"],{filename})(module,module.exports,x=>x.startsWith("./")?load(x.slice(2)):need(x)),module.
exports},player=()=>load("stage.cjs");import{spawn}from"node:child_process";var WITH={win32:["rundll32","url.dll,FileProtocolHandler"],darwin:["open"]};function openPage(url){let[program,...more]=WITH[process.platform]||
["xdg-open"];try{spawn(program,[...more,url],{stdio:"ignore",detached:!0,windowsHide:!0}).on("error",()=>{}).unref()}catch{}}import{deflateSync}from"node:zlib";var MANY=4,KEPT=300,BEGIN="\x1B[?2026h",END="\x1B[?2026l",MINE=7513,TRY=`\x1B_Ga=q,t=d,f=32,o=z,s=1,v=1,i=${MINE};${deflateSync(new Uint8Array(4)).
toString("base64")}\x1B\\`,ASK="\x1B[16t\x1B[c",step=(sum,v)=>Math.imul(sum^v,16777619),sign=(px,wide,high)=>{let sum=step(step(2166136261,wide),high),more=5381;for(let i=0;i<px.length;i++)
sum=step(sum,px[i]),more=Math.imul(more,33)+px[i]|0;return`${wide} ${high} ${sum} ${more}`},forget=i=>`\x1B_Ga=d,d=I,i=${i},q=2\x1B\\`,row=y=>`\x1B[${y+1};1H`,go=q=>`\x1B[${q.y+1};${q.
x+1}H`;function crop(q,x0,y0,x1,y1){let[a,b,c,d]=[Math.max(x0,q.x),Math.max(y0,q.y),Math.min(x1,q.x+q.w),Math.min(y1,q.y+q.h)];if(a>=c||b>=d)return null;if(a===q.x&&b===q.y&&c===q.
x+q.w&&d===q.y+q.h)return q;let[cw,ch]=[q.wide/q.w,q.high/q.h],wide=(c-a)*cw,high=(d-b)*ch,px=new Uint32Array(wide*high);for(let y=0;y<high;y++){let at=((b-q.y)*ch+y)*q.wide+(a-q.x)*
cw;px.set(q.px.subarray(at,at+wide),y*wide)}return{...q,x:a,y:b,w:c-a,h:d-b,wide,high,px,key:`${q.key} ${a-q.x} ${b-q.y} ${c-a} ${d-b}`}}function fewer(px,most=256){let often=new Map;
for(let v of px)v&&often.set(v,(often.get(v)||0)+1);let all=[...often.keys()];if(all.length<=most)return[all,new Map(all.map((v,i)=>[v,i]))];let at=(v,c)=>v>>>8*c&255,group=l=>{let wide=-1,
by=0;for(let c=0;c<3;c++){let[a,b]=[255,0];for(let v of l)[a,b]=[Math.min(a,at(v,c)),Math.max(b,at(v,c))];b-a>wide&&([wide,by]=[b-a,c])}return{l,wide,by}},groups=[group(all)];for(;groups.
length<most;){let i=groups.reduce((best,g,n)=>g.wide>groups[best].wide?n:best,0),{l,by}=groups[i];l.sort((a,b)=>at(a,by)-at(b,by));let mid=(at(l[0],by)+at(l.at(-1),by))/2,cut=l.findIndex(
v=>at(v,by)>mid);groups.splice(i,1,group(l.slice(0,cut)),group(l.slice(cut)))}let numbers=new Map;return[groups.map(({l},n)=>{let sum=[0,0,0],many=0;for(let v of l){let k=often.get(
v);numbers.set(v,n),many+=k;for(let c=0;c<3;c++)sum[c]+=at(v,c)*k}return(4278190080|Math.round(sum[2]/many)<<16|Math.round(sum[1]/many)<<8|Math.round(sum[0]/many))>>>0}),numbers]}function sixel(px,wide,high){
let[colours3,numbers]=fewer(px),out=`\x1BP0;1;0q"1;1;${wide};${high}`,part=v=>Math.round((v&255)/2.55);colours3.forEach((v,n)=>out+=`#${n};2;${part(v)};${part(v>>>8)};${part(v>>>16)}`);
for(let y=0;y<high;y+=6){let rows=new Map;for(let j=0;j<6&&y+j<high;j++)for(let x=0;x<wide;x++){let v=px[(y+j)*wide+x];if(!v)continue;let n=numbers.get(v);rows.has(n)||rows.set(n,new Uint8Array(
wide)),rows.get(n)[x]|=1<<j}let first=!0;for(let[n,bits]of rows){out+=`${first?"":"$"}#${n}`,first=!1;let end=wide;for(;end&&!bits[end-1];)end--;for(let x=0;x<end;){let many=1;for(;x+
many<end&&bits[x+many]===bits[x];)many++;let c=String.fromCharCode(63+bits[x]);out+=many>3?`!${many}${c}`:c.repeat(many),x+=many}}y+6<high&&(out+="-")}return`${out}\x1B\\`}var kitty=(px,wide,high,id)=>{
let data=deflateSync(new Uint8Array(px.buffer,px.byteOffset,px.byteLength),{level:1}).toString("base64"),out="";for(let i=0;i<data.length;i+=4096)out+=`\x1B_G${i?"":`a=t,f=32,o=z,t\
=d,s=${wide},v=${high},i=${id},`}q=2,m=${+(i+4096<data.length)};${data.slice(i,i+4096)}\x1B\\`;return out},KITTY=()=>!!(process.env.KITTY_WINDOW_ID||process.env.GHOSTTY_RESOURCES_DIR||
/kitty|ghostty/i.test(`${process.env.TERM} ${process.env.TERM_PROGRAM}`)),INSIDE=()=>!!(process.env.TMUX||process.env.STY),SIMPLE=()=>process.env.TERM_PROGRAM==="Apple_Terminal"||process.
env.TERM==="linux";function createPictures({tui}){let terminal=tui.terminal,write=terminal.write.bind(terminal),made=new Map,from=1+Math.floor(Math.random()*32767)*65536,size=null,
way=null,says=!1,known=!1,asked="",count=0,now=[],on=!1,picture=q=>{let it2=made.get(q.key),out="";return it2===void 0?way==="kitty"?(it2=from+count++%65536,out=kitty(q.px,q.wide,q.
high,it2)):it2=sixel(q.px,q.wide,q.high):made.delete(q.key),made.set(q.key,it2),way==="kitty"?`${out}${go(q)}\x1B_Ga=p,i=${it2},p=${q.n},z=1,C=1,q=2\x1B\\`:go(q)+it2},room=()=>{if(made.
size<=KEPT)return"";let there=new Set(now.map(q=>q.key)),out="";for(let[key,i]of made)there.has(key)||(made.delete(key),way==="kitty"&&(out+=forget(i)));return out},gone=q=>way==="\
kitty"&&made.has(q.key)?`\x1B_Ga=d,d=i,i=${made.get(q.key)},p=${q.n},q=2\x1B\\`:"",after=data=>{if(!on||typeof data!="string"||!data.endsWith(END)||!/\x1b\[\d+;1H/.test(data))return data;
let all=data.includes("\x1B[2J")||data.includes("\x1B_Ga=d");all&&made.clear();let rows=new Set([...data.matchAll(/\x1b\[(\d+);1H\x1b\[2K/g)].map(m=>m[1]-1)),out=change(it.latest?.()||
now,rows,all);return out?`${data.slice(0,-END.length)}\x1B7${out}\x1B8${END}`:data},change=(l,rows=new Set,all=!1)=>{let{columns,rows:high}=terminal;l=l.map(q=>crop(q,0,0,columns,way===
"kitty"?high:high-1)).filter(Boolean);let id=q=>`${q.x} ${q.y} ${q.key}`,was=new Map(now.map(q=>[id(q),q])),next=new Set(l.map(id)),left=now.filter(q=>!next.has(id(q))),again=new Set(
all?l:[...touched(rows,l),...l.filter(q=>!was.has(id(q)))]);if(!left.length&&!again.size)return"";let taken=new Set;for(let q of l)q.n=was.get(id(q))?.n,q.n&&taken.add(q.n);let n=1;
for(let q of l)if(!q.n){for(;taken.has(n);)n++;taken.add(q.n=n)}let out=room();if(now=l,way==="kitty")out+=left.map(gone).join("");else{let lines=new Set;if(!all)for(let q of left)
for(let y=q.y;y<Math.min(q.y+q.h,high);y++)rows.has(y)||lines.add(y);for(let y of lines)out+=`${row(y)}\x1B[2K${tui.previousScreen[y]??""}`;for(let q of touched(lines,l))again.add(
q)}return out+l.filter(q=>again.has(q)).map(picture).join("")},touched=(rows,l)=>l.filter(q=>Array.from({length:q.h},(_,i)=>q.y+i).some(y=>rows.has(y)));terminal.write=data=>{write(
after(data)),typeof data=="string"&&data.endsWith(END)&&(data.match(/\x1b\[2K/g)||[]).length>MANY&&it.scrolled?.()};let it={get ready(){return!!(size&&way)&&tui.mode!=="regular"&&Array.
isArray(tui.previousScreen)},get told(){return it.ready&&way==="kitty"&&!known},cell:()=>size||[8,16],ask(){let key=`${terminal.columns} ${terminal.rows}`;key===asked||INSIDE()||(asked=
key,write(SIMPLE()?ASK:TRY+ASK))},hear(data){let s=/^\x1b\[6;(\d+);(\d+)t$/.exec(data),can=/^\x1b\[\?([\d;]+)c$/.exec(data),kitty2=new RegExp(`^\\x1b_G(?:[^;]*,)?i=${MINE}(?:,[^;]*\
)?;(.*)\\x1b\\\\$`).exec(data);return s&&+s[1]>3&&+s[2]>3&&(size=[+s[2],+s[1]]),kitty2&&(says=kitty2[1]==="OK"),can&&(known=KITTY()),can&&(way=known?"kitty":can[1].split(";").includes(
"4")?"sixel":null),says&&(way||="kitty"),!!(s||can||kitty2)},cut({w,h,px,rows:[y0,y1]},k,hide){let[cw,ch]=it.cell(),out=[],full=Uint8Array.from({length:w},(_,x)=>{for(let y=y0;y<y1;y++)
if(px[y*w+x])return 1;return 0});for(let a=0;a<w;a++){if(!full[a])continue;let b=a;for(;b<w&&full[b];)b++;let top=y1,low=y0;for(let y2=y0;y2<y1;y2++)for(let x2=a;x2<b;x2++)if(px[y2*
w+x2]){top=Math.min(top,y2),low=y2+1;break}let x=Math.floor(a*k/cw),y=Math.floor(top*k/ch),q={x,y,w:Math.ceil(b*k/cw)-x,h:Math.ceil(low*k/ch)-y};q.wide=q.w*cw,q.high=q.h*ch,q.px=new Uint32Array(
q.wide*q.high);for(let j=0;j<q.high;j++){let v=Math.floor((y*ch+j+.5)/k);if(!(v<top||v>=low))for(let i=0;i<q.wide;i++){let u=Math.floor((x*cw+i+.5)/k);u<a||u>=b||!px[v*w+u]||hide?.(
x+Math.floor(i/cw),y+Math.floor(j/ch))||(q.px[j*q.wide+i]=px[v*w+u]|4278190080)}}q.key=sign(q.px,q.wide,q.high),out.push(q),a=b}return out},tiles(px,w,h,tile=w){let[cw,ch]=it.cell(),
high=h*ch,out=[];for(let x=0;x<w;x+=tile){let n=Math.min(tile,w-x),wide=n*cw,part=new Uint32Array(wide*high);for(let y=0;y<high;y++)part.set(px.subarray((y*w+x)*cw,(y*w+x)*cw+wide),
y*wide);out.push({x,y:0,w:n,h,wide,high,px:part,key:sign(part,wide,high)})}return out},show(grid,pieces,x,y){for(let q of pieces)grid.drawImage?.({...q,x:q.x+x,y:q.y+y})},latest:null,
scrolled:null,put(l){let out=change(l);return on=!0,out&&tui.mode!=="regular"&&write(`${BEGIN}\x1B7${out}\x1B8${END}`),!!out},at:(x,y)=>now.some(q=>{if(q.panel||x<q.x||y<q.y||x>=q.
x+q.w||y>=q.y+q.h)return!1;let[cw,ch]=[q.wide/q.w,q.high/q.h];for(let j=(y-q.y)*ch;j<(y-q.y+1)*ch;j+=2)for(let i=(x-q.x)*cw;i<(x-q.x+1)*cw;i+=2)if(q.px[j*q.wide+i])return!0;return!1}),
stop(){it.put([]),way==="kitty"&&write([...made.values()].map(forget).join("")),made.clear(),on=!1,delete terminal.write}};return it}var RGBA=class _RGBA{constructor(l){this.l=l}static fromInts(...l){return new _RGBA(l.length<4?[...l,255]:l)}toInts(){return this.l}},word=c=>{let[r,g,b,a]=c.toInts();return(a<<24|
b<<16|g<<8|r)>>>0};function createGrid(w,h){let n=w*h,chars=Array(n).fill(" "),over=new Uint32Array(n),under=new Uint32Array(n),bold=new Uint8Array(n),[x0,y0,x1,y1]=[0,0,w,h],grid={
w,h,images:[],chars,over,under,bold,within(q,fn){let was=[x0,y0,x1,y1];[x0,y0,x1,y1]=[Math.max(x0,q.x),Math.max(y0,q.y),Math.min(x1,q.x+q.width),Math.min(y1,q.y+q.height)],fn(),[x0,
y0,x1,y1]=was},put(x,y,char,a,b,thick=0){if(x<x0||y<y0||x>=x1||y>=y1)return;let i=y*w+x;char==="█"&&([char,a,b]=[" ",0,a]),chars[i]=char,over[i]=a,b&&(under[i]=b),bold[i]=thick},
drawImage(q){let part=crop(q,x0,y0,x1,y1);part&&grid.images.push(part)},fill(q,colour2){for(let y=q.y;y<q.y+q.height;y++)for(let x=q.x;x<q.x+q.width;x++)grid.put(x,y," ",0,colour2)},
setCellWithAlphaBlending(x,y,char,a,b){grid.put(x,y,char,word(a),word(b))},drawText(text,x,y,a,b,thick){[...text].forEach((c,i)=>grid.put(x+i,y,c,word(a),b?word(b):0,thick))}};return grid}
var wrap=(text,w)=>{let out=[];for(let line of text.split(`
`)){let now="";for(let part of line.split(/(?<= )/)){for(now&&(now+part).trimEnd().length>w&&(out.push(now.trimEnd()),now="");part.trimEnd().length>w;part=part.slice(w))out.push(part.
slice(0,w));now+=part}out.push(now.trimEnd())}return out},changed=()=>{},onChange=fn=>{changed=fn},BoxRenderable=class{constructor(_,o={}){Object.assign(this,{x:0,y:0,width:0,tall:0,
visible:!0,parent:null,isDestroyed:!1});let{width,height,...more}=o;Object.assign(this,more),this.want={w:width,h:height},this.list=[]}get height(){return this.tall}set height(n){this.
want.h=n,changed()}get backgroundColor(){return this.ground}set backgroundColor(c){this.ground=c,changed()}add(b){b.parent=this,this.list.push(b)}getChildren(){return[...this.list]}destroyRecursively(){
this.isDestroyed=!0;for(let c of this.getChildren())c.destroyRecursively();this.parent&&(this.parent.list=this.parent.list.filter(c=>c!==this)),this.parent=null}requestRender(){changed()}get across(){
return(this.paddingLeft||0)+(this.paddingRight||0)}get down(){return(this.paddingTop||0)+(this.paddingBottom||0)}get shown(){return this.list.filter(c=>c.visible!==!1)}get isRow(){
return this.flexDirection==="row"}wish(room){if(typeof this.want.w=="number")return this.want.w;if(this.want.w)return room;let l=this.shown.map(c=>c.wish(room-this.across)),gap=this.
columnGap||0,w=this.isRow?l.reduce((a,b)=>a+b+gap,-gap):Math.max(0,...l);return Math.min(room,Math.max(0,w)+this.across)}arrange(w,h=this.want.h){this.width=w;let high=this.isRow?this.
asRow(w-this.across,h):this.asColumn(w-this.across,h);return this.tall=typeof h=="number"?h:high+this.down}asColumn(room,h){let l=this.shown,gap=this.rowGap||0,grows=l.filter(c=>c.
flexGrow&&typeof h=="number"),used=gap*Math.max(0,l.length-1);for(let c of l){let w=typeof c.want.w=="number"||this.alignItems==="center"?c.wish(room):room;c.dx=(this.paddingLeft||
0)+(this.alignItems==="center"?Math.max(0,room-w>>1):0),used+=(c.marginTop||0)+(c.marginBottom||0),grows.includes(c)||(used+=c.arrange(w))}let left=typeof h=="number"?Math.max(0,h-
this.down-used):0;grows.forEach((c,i)=>{let part=Math.floor(left/(grows.length-i));left-=part,c.arrange(room,part)});let y=(this.paddingTop||0)+(this.justifyContent==="center"&&!grows.
length?left>>1:0);for(let c of l)c.dy=y+=c.marginTop||0,y+=c.height+(c.marginBottom||0)+gap;return used}asRow(room,h){let gap=this.columnGap||0,lines=[[]],x=0;for(let c of this.shown)
c.base=c.flexBasis===0?0:c.wish(room),this.flexWrap==="wrap"&&x&&x+gap+c.base>room&&(lines.push([]),x=0),x+=(x?gap:0)+c.base,lines.at(-1).push(c);let y=this.paddingTop||0,one=lines.
length<2&&typeof h=="number"?h-this.down:0;for(let line of lines){let free=room-line.reduce((a,c)=>a+c.base+gap,-gap),some=line.filter(c=>free>0?c.flexGrow:c.flexShrink),all=some.reduce(
(a,c)=>a+(free>0?c.flexGrow:c.base),0);if(some.forEach((c,i)=>{let part=i===some.length-1?free:Math.round(free*(c.flexGrow&&free>0?c.flexGrow:c.base)/(all||1));c.more=Math.max(-c.base,
part)}),some.length>1){let off=free-some.reduce((a,c)=>a+c.more,0);some.at(-1).more+=off}for(let c of line)c.arrange(c.base+(c.more||0)),c.more=0;free=room-line.reduce((a,c)=>a+c.width+
gap,-gap);let high=Math.max(one,0,...line.map(c=>c.height+(c.marginTop||0)+(c.marginBottom||0))),between=this.justifyContent==="space-between"&&line.length>1?Math.max(0,free)/(line.
length-1):0,left=(this.paddingLeft||0)+(this.justifyContent==="center"?Math.max(0,free>>1):0);for(let c of line)c.dx=Math.round(left),c.dy=y+(c.marginTop||0)+(this.alignItems==="ce\
nter"?high-c.height>>1:0),left+=c.width+gap+between;y+=high+(this.rowGap||0)}return Math.max(0,y-(this.rowGap||0)-(this.paddingTop||0))}settle(x,y){this.x=x,this.y=y;for(let c of this.
shown)c.settle(x+c.dx,y+c.dy)}paint(grid){this.ground?.toInts()[3]&&grid.fill(this,word(this.ground)),this.inner?.(grid);for(let c of this.shown)c.paint(grid);this.renderAfter?.(grid)}under(x,y){
if(x<this.x||y<this.y||x>=this.x+this.width||y>=this.y+this.height)return[];for(let c of this.shown){let l=c.under(x,y);if(l.length)return[...l,this]}return[this]}},TextRenderable=class extends BoxRenderable{constructor(r,o){
super(r,o),this.content=String(this.content)}wish(room){if(typeof this.want.w=="number")return this.want.w;let w=Math.max(...this.content.split(`
`).map(l=>l.length));return this.wrapMode==="none"?w:Math.min(room,w)}arrange(w,h){return this.width=w,this.lines=this.wrapMode==="none"?this.content.split(`
`):wrap(this.content,Math.max(1,w)),this.tall=typeof h=="number"?h:this.lines.length}inner(grid){grid.within(this,()=>this.lines.forEach((l,i)=>grid.drawText(l,this.x,this.y+i,this.
fg,null,this.attributes)))}},ScrollBoxRenderable=class extends BoxRenderable{constructor(r,{contentOptions,...o}){super(r,o),this.content=new BoxRenderable(r,contentOptions),super.
add(this.content),this.top=0}add(b){this.content.add(b)}get most(){return Math.max(0,this.content.height-this.height)}get scrollTop(){return this.top}set scrollTop(v){this.top=Math.
max(0,Math.round(v)),changed()}arrange(w,h){return this.width=w,this.content.arrange(w-1),this.tall=h??this.content.height,this.top=Math.min(this.top,this.most),this.height}settle(x,y){
this.x=x,this.y=y,this.content.settle(x,y-this.top)}paint(grid){if(grid.within(this,()=>this.content.paint(grid)),!this.most)return;let long=Math.max(1,Math.round(this.height*this.
height/this.content.height)),at=Math.round((this.height-long)*this.top/this.most);for(let i=0;i<this.height;i++)grid.put(this.x+this.width-1,this.y+i,i>=at&&i<at+long?"┃":"│",this.
bar?.[+(i>=at&&i<at+long)]||4286611584,0)}};var colours=new Map,rgba=v=>(colours.has(v)||colours.set(v,RGBA.fromInts(v&255,v>>>8&255,v>>>16&255,v>>>24)),colours.get(v)),painter=(buf,x0,y0,from=0)=>[(x,y,char,over,under)=>x0+
x>=from&&y0+y>=0&&buf.setCellWithAlphaBlending(x0+x,y0+y,char,rgba(over),rgba(under)),(x,y,text,over,under,bold)=>{let off=Math.max(0,from-x0-x);y0+y>=0&&off<text.length&&buf.drawText(
text.slice(off),x0+x+off,y0+y,rgba(over),under?rgba(under):void 0,bold?1:0)}];function stamp(on,{w,h,px},x0,y0,k,ink=v=>v){[x0,y0]=[Math.round(x0),Math.round(y0)];let wide=Math.round(w*k),high=Math.round(h*k),even=Number.isInteger(k),at=(x,y)=>{let v=px[Math.
min(h-1,Math.floor(y/k))*w+Math.min(w-1,Math.floor(x/k))];return v?typeof v=="number"?v:ink(v):0};for(let y=Math.max(0,-y0);y<high&&y+y0<on.h;y++)for(let x=Math.max(0,-x0);x<wide&&
x+x0<on.w;x++){let i=(y+y0)*on.w+x+x0;if(even){let v=at(x,y);v>>>24>=128&&(on.px[i]=(v|4278190080)>>>0);continue}let under=on.px[i],sum=[0,0,0],seen=0;for(let[a,b]of[[.25,.25],[.75,
.25],[.25,.75],[.75,.75]]){let v=at(x+a,y+b),full=v>>>24>=128,c=full?v:under;full&&seen++;for(let j=0;j<3;j++)sum[j]+=c>>>8*j&255}seen&&(on.px[i]=(255<<24|sum[2]>>2<<16|sum[1]>>2<<
8|sum[0]>>2)>>>0)}}var mix=(a,b,part)=>{let[x,y]=[a.toInts(),b.toInts()];return RGBA.fromInts(...[0,1,2].map(i=>Math.round(x[i]+(y[i]-x[i])*part)),255)};function createButtons({renderer},theme){let over="",
pressed="",since=0,buttons={at:"",get down(){return since},forget(){over=pressed="",since=0},press(key,label,run,{on,dim,plain,main,children,w,h=1}={}){let{text,background}=theme(),
ground=main?background.action.primary.focused:on?background.raised.max:background.raised.high,base=plain?void 0:ground,light=part=>mix(ground,main?text.action.primary.focused:text.
base,part),colour2=()=>over!==key&&buttons.at!==key?base:light(pressed===key?.28:.14),word2=new TextRenderable(renderer,{content:label,fg:main?text.action.primary.focused:on?text.action.
primary.selected:dim?text.muted:text.base,attributes:on||main?1:0,wrapMode:children?"word":"none",flexShrink:0}),b=new BoxRenderable(renderer,{flexShrink:0,flexDirection:"row",columnGap:1,
paddingLeft:children?0:1,paddingRight:children?0:1,height:h,...w?{width:w}:{},...w&&!children?{alignItems:"center",justifyContent:"center"}:{},backgroundColor:colour2(),onMouseOver(){
over=key,b.backgroundColor=colour2()},onMouseOut(){over===key&&(over=""),pressed===key&&(pressed=""),b.backgroundColor=colour2()},onMouseDown(e){e.button||(pressed=key,since=performance.
now(),b.backgroundColor=colour2())},onMouseUp(e){e.stopPropagation(),since=0,pressed===key&&(pressed="",b.backgroundColor=colour2(),buttons.at="",run())}});for(let c of children?children(
word2):[word2])c&&b.add(c);let plainly=x=>{x.selectable=!1,x.getChildren().forEach(plainly)};return plainly(b),b}};return buttons}var TIPS=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{
id:"paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],LINKS=[["website","https://mascots.dumiflex.dev/"],["gallery","https://mascots.dumiflex.dev/gallery.html"],
["problem","https://github.com/DumiFlex/pixel-mascots/issues"],["fanMade","https://mascots.dumiflex.dev/fan-made.html"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blo\
b/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/impressum"]];var NAMES={cave:"Lava cave",rainforest:"Rainforest",spring:"Hot spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",
river:"Morning by the river",pasture:"Mountain pasture",sill:"Sunny windowsill",dunes:"Dunes at night",room:"Room",meadow:"Meadow",beach:"Beach",city:"City roof",desert:"Desert",woods:"\
Magic forest",cabin:"Northern lights",seafloor:"Sea floor",moon:"Moon",throne:"Throne room"};var PLAIN={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A co\
in",coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",wishThanks:"Thank you! This is for you.",wishTip:"Click and it happens. There is a \
coin in it for you.",wishPhoto:"A picture with {name}",wishPhotoAll:"A picture of all of us",wishDance:"Everybody dances",wishBand:"Make music together",wishHide:"Play hide and see\
k",wishGoal:"Play football",wishSit:"Sit down beside {name}",wishRace:"Have a race",wishStory:"Hear a story from {name}",wishSnack:"A snack: {what}",wishWear:"Put this on: {what}",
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
replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var WORDS={...PLAIN,coinsHelp:"Every new level brings a coin, and so does the first bundle of the snail post each day. The rarer something is, the more it costs. Season clothes are\
 free once their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",shortOne:"1 coin short",free_newyear:"Free at New Year",free_valentine:"Free on Vale\
ntine's",free_spring:"Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"Free\
 at Christmas",free_winter:"Free in winter",newer:"Version {v} is here",newerNew:"A new version is here",whatsNew:"What is new",update:"Update",download:"Download",dismiss:"Hide th\
is until the next version",newest:"This is the newest one.",updates:"Tell me about new versions",updatesHelp:"Once a day {who} is asked for the newest version. Nothing about you is\
 sent.",care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",about:"About",close:"Close",name:"Name",rename:"Click to give it another name",levelLine:"Level {n}, {pct}% to\
 the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Finished answers earn more",snacksOut:"Nothing left right now. They find more by themselves.",snacksAll:"\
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
d as {file}",savedNot:"That didn’t work. Try another folder.",copied:"Copied. Paste it into a chat or a picture.",copiedNot:"That didn’t work. Try Save.",share:"Share"},other={};var say=(k,v={})=>fill(other[k]??WORDS[k]??k,v);var AWAY="Nobody is out, and nothing runs. /mascots brings you back here.",PAGES=[["care","Care"],["looks","Outfits"],["finds","Finds"],["album","Album"],["settings",say("settings")]],
RACKS=["mine","head","neck","hand","full","colours","backs"],KINDS=[["games","Games"],["cosy","Cosy"],["pranks","Pranks"],["yours","Your own"]],GROUPS=["who","where","does","sound",
"progress","app","about"],BLOCKS=[["auto","Automatic"],["fine","Fine blocks"],["plain","Plain blocks"]],WHAT={pictures:"real pictures",fine:"fine blocks",plain:"plain blocks"},CREW=9,
STAGE=40,LOW=7,WHITE=4294967295,INK=4281013015,GOLD=4283285759,RED=4283058917,HOST={places:[["box","Message box"],["sidebar","Sidebar"],["chat","Your messages"],["ceiling","Under t\
he tabs"]],placesHelp:"Those who fly go to your messages, and those who can hang go under the tabs. The others stay where you put them.",updates:"OpenCode looks once a day by itsel\
f. This is only about whether they tell you.",newest:"There is no newer one that OpenCode knows of.",cross:!1,quick:"Snacks in the sidebar"},MARKS={best:"♥",friends:"+",rivals:"×"},
CLEAR={group:"",more:!1,help:"",list:"",want:"",naming:null,hush:!1,sure:"",trying:null},HOWS=[30,60,"tomorrow",!0],PUTS={wear:"put",colours:"colour",backs:"back"},STOPS={foods:"No\
t now",backs:say("backStop")};function createPanel({ctx,player:player2,stage,pixels,look:drawnAs,own,setOwn,update,notes,open:visit,slides=()=>null,host=HOST}){let{renderer}=ctx,sheet=createSheet(
player2),actor=player2.createActor(player2.packs.map(player2.reuse)),see={tab:"care",pet:"",rack:"head",kind:"",finds:"secrets",fold:"",every:!1,cue:null,...CLEAR},open=!1,root=null,
crowd=null,top=null,over=null,body=null,foot=null,frame="",canvas=null,menu=null,menuAt=0,drawn="",shown=null,items=[],land=null,p=null,rich=!1,made=new Map,shot="",unseen=new Set,
pagesNow=()=>PAGES.filter(([id])=>id!=="album"||slides()),ask=(...a)=>{player2.ask(stage.store,...a),menuAt=0},look=change=>Object.assign(see,change),act=(what,opts)=>look({cue:[(see.
cue?.[0]||0)+1,what,opts||{}]}),theme=()=>ctx.theme.surface?.("dialog")||ctx.theme,buttons=createButtons(ctx,theme),box=(children,more)=>{let b=new BoxRenderable(renderer,{flexShrink:0,
...more});for(let c of children)c&&b.add(c);return b},col=(children,more)=>box(children,{flexDirection:"column",...more}),row2=(children,more)=>box(children,{flexDirection:"row",flexWrap:"\
wrap",columnGap:1,rowGap:1,...more}),say2=(content,{bold,dim,fg,...more}={})=>new TextRenderable(renderer,{content:String(content),fg:fg||(dim?theme().text.muted:theme().text.base),
attributes:bold?1:0,wrapMode:"word",flexShrink:0,...more}),head=text=>rich?pixelWords(text):say2(text,{bold:!0}),section=(...children)=>col(children,{marginBottom:1}),note=text=>say2(
text,{dim:!0,marginTop:1}),dark=()=>ctx.themeMode!=="light",int=c=>{let[r,g,b]=c.toInts();return(255<<24|b<<16|g<<8|r)>>>0},unit=()=>pixels.cell()[1]/20,half=n=>Math.max(1,Math.round(
n*2)/2),ground=b=>{for(let up=b.parent;up;up=up.parent)if(up.backgroundColor?.toInts?.()[3]>250)return int(up.backgroundColor);return int(theme().background.base)},sheetOf=(w,h,colour2)=>{
let[cw,ch]=pixels.cell(),on={w:Math.round(w*cw),h:Math.round(h*ch)};return on.px=new Uint32Array(on.w*on.h).fill(colour2),on},fill2=(on,colour2,x,y,w,h)=>{[x,y,w,h]=[x,y,w,h].map(Math.
round);for(let j=Math.max(0,y);j<Math.min(on.h,y+h);j++)on.px.fill(colour2,j*on.w+x,j*on.w+Math.min(on.w,x+w))},shows=(key,w,h,paint2,more)=>{let b=new BoxRenderable(renderer,{width:w,
height:h,flexShrink:0,renderAfter(buf){let under=ground(b),id=`${key} ${w} ${h} ${under} ${pixels.cell()}`;if(!made.has(id)){if(made.size>300&&made.clear(),key.startsWith("shot"))for(let k of made.
keys())k.startsWith("shot")&&made.delete(k);let on=sheetOf(w,h,under);paint2(on),made.set(id,pixels.tiles(on.px,w,h))}pixels.show(buf,made.get(id),b.x,b.y)},...more});return b},pic=(name,w,h,feet=!0)=>shows(
name,w,h,on=>{let q=player2.picture(player2.packs,name);if(!q)return;let fit=Math.min(on.w/q.w,on.h/q.h,3*unit()),k=fit<1?fit:Math.floor(fit*2)/2;stamp(on,q,(on.w-q.w*k)/2,(on.h-q.
h*k)/(feet?1:2),k,player2.ink)}),pixelWords=(text,colour2=dark()?"#f2f2f2":"#1c1c1c",line2=0,more="")=>{let q=player2.picture(player2.packs,`text ${colour2} - ${text}`),red=more&&player2.
picture(player2.packs,`text #e54a4a - ${more}`),k=half(2*unit()),from=(q.w+3)*k;return shows(`words ${text} ${colour2} ${line2} ${more}`,Math.ceil((red?from+red.w*k:q.w*k)/pixels.cell()[0]),
2,on=>{stamp(on,q,0,0,k,player2.ink),red&&stamp(on,red,from,0,k,player2.ink),line2&&fill2(on,line2,0,on.h-4*unit(),q.w*k,3*unit())})},looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,
across=least=>{let room=Math.min(88,renderer.width-2)-4-(beside()?left()+2:0);return Math.floor(room/Math.max(1,Math.floor(room/(least+1))))-1},viewOf=scene=>{let[w,h]=pixels.cell(),
k=half(unit());return`land ${scene} ${Math.floor(8*w/k)} ${Math.floor(4*h/k)} light`},card=(key,name,run,{image,w=across(19),h=4,wide:wide2=9,gap=0,feet,note:note2,...more})=>press(
key,name,run,{...more,w,h,children:word2=>[pic(image,wide2,h,feet),col([word2,note2&&say2(note2,{dim:!0})],{flexGrow:1,flexShrink:1,flexBasis:0,justifyContent:"center",paddingLeft:gap})]}),
press=(key,label,run,more)=>{let b=buttons.press(key,label,run,more);return items.push({key,run,b}),b},close=()=>ctx.ui.dialog.clear(),show=(...a)=>{ask(...a),close()},kinds=(id,list,now,pick,more)=>row2(
list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===now,dim:k!==now,plain:!0,h:2,children:word2=>[col([word2,say2((k===now?"━":" ").repeat(name.length),{fg:theme().text.
action.primary.selected})])]})),{columnGap:2,rowGap:0,...more}),answers=(id,list,now,pick)=>row2(list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===now})),{columnGap:0,
rowGap:0}),bar=(part,wide2)=>{let n=Math.round(Math.min(1,part)*wide2);return row2([say2("━".repeat(n),{fg:theme().text.action.secondary.base}),say2("━".repeat(wide2-n),{fg:theme().
text.faint})],{columnGap:0,flexWrap:"no-wrap"})},coins=n=>`${n} ${n===1?"coin":"coins"}`,toSettings=(group="")=>look({...CLEAR,tab:"settings",group}),titleOf=k=>k==="about"?say("ab\
out"):say(`group_${k}`),way=(key,name,sub,run,open2)=>press(key,name,run,{plain:!0,h:2,children:word2=>[say2(open2?"▾":"›",{fg:theme().text.action.secondary.base,width:1}),col(
[word2,say2(sub,{dim:!0,wrapMode:"none"})],{flexGrow:1,flexShrink:1,flexBasis:0})]}),trying=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&(x.
price||x.sealed)):null,tryOn=(type,x)=>look({trying:see.trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),withPic=(image,...lines)=>rich?row2([pic(image,7,3,!1),col(lines,{flexGrow:1,
flexShrink:1,flexBasis:0,justifyContent:"center"})],{flexWrap:"no-wrap",columnGap:2,marginBottom:1}):section(...lines),line=(name,...more)=>row2([say2(name,{width:beside()?14:22}),
col(more,{flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}),friends=()=>{let{board}=menu,who=board.who.find(x=>x.id===(see.friend?.[0]===p.id&&see.friend[1]))||
board.who.find(x=>x.id===p.id)||board.who[0],[cw,ch]=pixels.cell(),room=Math.min(88,renderer.width-2)-4-(beside()?left()+2:0),k=Math.max(1,Math.min(half(1.5*unit()),Math.floor(room*
cw/board.size[0]*2)/2)),[w,h]=[Math.ceil(board.size[0]*k/cw),Math.ceil(board.size[1]*k/ch)],notes2=section(say2(who.name,{bold:!0}),...who.notes.length?[]:[say2(who.alone,{dim:!0})],
...who.notes.map(n=>col([say2(`${MARKS[n.tie]} ${n.name}: ${n.word}`,{fg:theme().text.action.secondary.base,marginTop:1}),col(n.why.map(x=>say2(x,{dim:!0})),{paddingLeft:2})])));return[
section(say2(board.help,{dim:!0})),section(row2(board.who.map(x=>press(`friend-${x.id}`,x.name,()=>look({friend:[p.id,x.id]}),{on:x===who})),{columnGap:1,rowGap:0})),...rich?room>=
w+26?[row2([pic(board.name+who.id,w,h,!1),col([notes2],{flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",columnGap:2})]:[pic(board.name+who.id,w,h,!1),notes2]:[notes2]]},
mine=()=>{let daily=p.id in menu.settings.daily;return[section(say2(say("looksHelp"),{dim:!0,marginBottom:1}),row2([p.mine.some(x=>x.on)?say2(say("looksKept"),{dim:!0}):press("look\
-keep",say("looksKeep"),()=>ask("keepLook",p.id),{main:!0}),press("look-deal",say("surprise"),()=>(ask("dealLook",p.id),act("tap")))])),p.mine.length>0&&section(row2(p.mine.map((x,n)=>{
let run=()=>x.gone||(ask("putLook",p.id,n),act("tap")),more={on:x.on,dim:x.gone},name=x.name||p.name;return row2([rich?card(`look-${n}`,name,run,{...more,image:`wear ${p.id} ${x.wear}\
 ${x.colour}`,w:across(26)-4}):press(`look-${n}`,name,run,more),press(`look-drop-${n}`,"×",()=>ask("dropLook",p.id,n,name),{plain:!0,dim:!0})],{columnGap:0,flexWrap:"no-wrap"})}))),
section(press("daily",`${daily?"[x]":"[ ]"} ${say("looksDaily")}`,()=>ask("daily",p.id,!daily),{plain:!0,children:word2=>[word2]}),say2(say("looksDailyHelp"),{dim:!0}))]},pages={care(){
let list=KINDS.filter(([k])=>menu.scenes.some(s=>s[2]===k)),kind=list.some(([k])=>k===see.kind)?see.kind:list[0]?.[0],there=p.foods.filter(f=>!f.price&&f.left),foods=see.every?p.foods:
there,some=l=>`${l.slice(0,2).join(", ")}${l.length>2?`, ${l.length-2} more`:""}`,inner={marginTop:1,paddingLeft:2},plays=[["fetch","Bring me something",()=>show("fetch",p.id)],["t\
rick","Show a trick",()=>show("trick",p.id)],...p.acts.map(([id,name])=>[`act-${id}`,name,()=>show("act",p.id,id)]),["ball",say(menu.ball?"ballAway":"playBall"),()=>show("ball",p.id)]],
folds=[["with",`With ${p.name}`,some(plays.map(x=>x[1])),()=>[row2(plays.map(x=>press(...x)),inner),say2(p.mood,{dim:!0,...inner})]],list.length>0&&["all","All together",list.map(k=>k[1]).
join(", "),()=>[kinds("kind",list,kind,k=>look({kind:k}),inner),row2(menu.scenes.filter(s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show("scene",id,p.id))),inner)]],
slides()&&["keep",say("book"),say("keepNow"),()=>[col([keepNow()],inner)]]];return[section(row2([head("Snacks"),menu.pets.length>1&&press("feed-all",say("feedAll"),()=>show("feedAl\
l")),p.foods.length>there.length&&press("every",see.every?say("snacksFew"):say("snacksAll",{n:p.foods.length}),()=>look({every:!see.every,trying:null}),{plain:!0,dim:!0})],{columnGap:2,
rowGap:0,alignItems:"center"}),foods.length>0&&row2(foods.map(f=>{let run=()=>{if(f.price)return tryOn("foods",f);f.left&&show("feed",p.id,f.id)},more={dim:f.price||!f.left,on:see.
trying?.id===f.id},note2=f.price?coins(f.price):`×${f.left}`;return rich?card(`food-${f.id}`,f.name,run,{...more,image:`thing ${p.id} ${f.id}`,wide:5,feet:!1,note:note2}):press(`f\
ood-${f.id}`,f.price?`${f.name}, ${note2}`:`${f.name} ${note2}`,run,more)}),{marginTop:rich?0:1}),note(there.length?"Finished answers earn more.":say("snacksOut"))),...folds.filter(
Boolean).map(([id,name,sub,inside2])=>{let open2=see.fold===id;return section(way(`fold-${id}`,name,sub,()=>look({fold:open2?"":id}),open2),...open2?inside2():[])})]},looks(){let racks=RACKS.
filter(k=>k==="mine"||p[k]?.length||p.wear.some(x=>x.rack===k)),rack=racks.includes(see.rack)?see.rack:"head",type=p[rack]?rack:"wear",list=p[rack]||p.wear.filter(x=>x.rack===rack),
tabs=section(kinds("rack",racks.map(k=>[k,k==="mine"?say("looksMine"):p.racks[k]||say(k)]),rack,k=>look({rack:k,trying:null})));return rack==="mine"?[tabs,...mine()]:[tabs,section(
row2(list.map(x=>{let run=()=>{if(x.price||x.sealed)return tryOn(type,x);ask(PUTS[type],p.id,x.id),look({trying:null})},more={dim:x.price||x.sealed,on:see.trying?see.trying.id===x.
id:x.on};return rich?card(`${type}-${x.id}`,x.name,run,{...more,image:type==="backs"?viewOf(x.scene):type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.
id}`,...type==="backs"&&{wide:8,gap:1},w:across(22),note:x.sealed?say("sealedTip"):x.price?coins(x.price):x.on?type==="backs"?"Here":"Wears it":type==="backs"?"":"Yours"}):press(`${type}\
-${x.id}`,x.price||x.sealed?`${x.name}, ${x.sealed?say("sealed"):coins(x.price)}`:x.name,run,more)}))),say2(rack==="backs"?say("backHelp"):"Pick something to try it on. You pay onl\
y to keep it.",{dim:!0})]},finds(){let found=p.secrets.filter(x=>x.found).length,got=p.badges.filter(x=>x.got).length,kind=see.finds==="board"&&!menu.board?"secrets":see.finds;return[
section(kinds("finds",[["secrets",`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.badges.length}`],...menu.board?[["board",menu.board.title]]:[]],kind,k=>look(
{finds:k}))),...kind==="board"?friends():kind==="secrets"?[...p.secrets].sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)).map(x=>x.found?withPic(x.drawn?`play ${p.id} ${x.
id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,row2([say2(x.name,{bold:!0}),!x.always&&press(`secret-${x.id}`,"Play",()=>show("secret",p.id,x.id)),press(`mute-${x.id}`,x.off?
"By itself: off":"By itself: on ",()=>ask("mute",p.id,x.id,!x.off),{dim:!0,plain:!0})]),say2(x.hint,{dim:!0})):say2(`?  ${x.hint}${x.level?`, from level ${x.level}`:""}`,{dim:!0})):
[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/b.of-a.n/a.of).map(a=>{let far2=a.done||a.of<2?"":` (${a.n} of ${a.of})`;return rich?withPic(`badge ${p.id} ${a.id} ${a.metal||"none"}`,
say2(a.name,{bold:a.got}),say2(a.how+far2,{dim:!0})):say2(`${a.got?"✓":"·"}  ${a.name}: ${a.how}${far2}`,{dim:!a.got})})]},album(){let s=slides(),l=s.list,at=Math.max(0,l.findIndex(
x=>x.id===shot)),m=l[at];if(!m)return[section(head(say("book")),say2(say("book_empty")),say2("Now and then one of them takes a picture.",{dim:!0})),keepNow(),s.says&&say2(s.says)];
let go2=to=>{shot=l[to].id,look({sure:""})},room=Math.min(88,renderer.width-2)-5-(beside()?left()+2:0),side=room>=60||!rich,w=side?Math.min(room-28,Math.max(45,Math.round(room*.56))):
room,h=Math.max(8,Math.min(22,high()-(rich&&!beside()?tall()+7:4)-(side?0:7))),q=s.picture(m.id),others=l.filter(x=>x.news&&x.id!==m.id).length;shot=m.id,q&&m.news&&(unseen.add(m.id),
s.seen(m.id));let day=new Date(m.at),two=n=>String(n).padStart(2,"0"),away=(key,name,to)=>press(key,name,()=>l[to]&&go2(to),{dim:!l[to]}),about2=[say2(m.name,{bold:!0}),say2(`${day.
toLocaleDateString("en-GB",{weekday:"long"})}, ${two(day.getDate())}/${two(day.getMonth()+1)}/${day.getFullYear()}`,{dim:!0}),say2(unseen.has(m.id)?say("book_new"):" ",{fg:rgba(RED),
bold:!0})],way2=[away("older","‹ Older",at+1),away("newer","Newer ›",at-1)],does=[m.waits&&press("yes",say("keepIn"),()=>s.settle(m.id,!0),{main:!0}),press("save","Save",()=>s.
save(m.id,!1)),press("film","Save film",()=>s.save(m.id,!0)),press("toss",see.sure==="toss"?"Really?":"Discard",()=>see.sure!=="toss"?look({sure:"toss"}):(s.settle(m.id,!1),shot=(l[at+
1]||l[at-1])?.id||"",look({sure:""})),{main:see.sure==="toss"})],end=[say2(`${at+1} of ${l.length}${others?`, ${others} ${others<2?"other is":"others are"} new`:""}`,{dim:!0,marginTop:1}),
s.says&&(!s.about||s.about===m.id)&&say2(s.says,{marginTop:side?1:0})],frame2=box([q?printOf(q,m.id,w,h):say2(q===null?say("makes"):say("book_none"),{dim:!0})],{width:w,height:h,flexDirection:"\
column",alignItems:"center",justifyContent:"center"});return[side?row2([frame2,col([...about2,row2(way2,{marginTop:1,marginBottom:1}),row2(does),...end],{flexGrow:1,flexShrink:1,flexBasis:0})],
{flexWrap:"no-wrap",columnGap:2}):col([frame2,row2(about2,{columnGap:2,rowGap:0,marginTop:1,marginBottom:1}),row2([...way2,...does],{rowGap:0}),...end])]},settings(){let v=menu.settings,
set=(k,x)=>ask("set",{[k]:x}),item=(name,help,draw)=>({text:`${name} ${help||""}`.toLowerCase(),draw}),rare=x=>({...x,rare:!0}),mark=(name,help)=>help&&press(`help ${name}`,"?",()=>look(
{help:see.help===name?"":name}),{plain:!0,dim:see.help!==name}),told=(name,help)=>help&&see.help===name&&say2(help,{dim:!0}),beside2=(name,help,...more)=>section(row2([row2([say2(name),
mark(name,help)],{columnGap:0,rowGap:0}),col([],{flexGrow:1}),more[0]],{rowGap:0,flexWrap:"wrap"}),told(name,help),...more.slice(1)),choose=(k,name,list,help,value=v[k],put=x=>set(
k,x))=>item(name,help,()=>{let open2=see.list===k,bar2=()=>answers(k,list,value,x=>(put(x),look({list:""})));if(list.length<4)return beside2(name,help,bar2());let now2=list.find(x=>x[0]===
value)?.[1]??"";return beside2(name,help,press(`list-${k}`,`${now2} ▾`,()=>look({list:open2?"":k}),{on:open2}),open2&&row2([bar2()],{marginTop:1}))}),pick=(k,name,wordOf=x=>say(`${k}\
_${x}`),help)=>choose(k,name,menu.choices[k].map(x=>[x,wordOf(x)]),help),minutes=x=>x?say("min",{n:x}):say("never"),many=(k,name,help)=>choose(k,name,Array.from({length:menu.most[k]+
1},(_,i)=>[i,String(i)]),help),box2=(key,on,name,run,more)=>press(key,`${on?"[x]":"[ ]"} ${name}`,run,{plain:!0,...more}),first2={children:word2=>[word2]},tick=(k,name,help,on=v[k],run=()=>set(
k,!on))=>item(name,help,()=>section(row2([box2(k,on,name,run,first2),mark(name,help)],{columnGap:1,rowGap:0}),told(name,help))),met=menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.
others.find(x=>x.id===id&&x.met)).filter(Boolean),sure=met.find(x=>x.id===see.sure);if(!v.on)return[section(box2("on",!1,say("on"),()=>set("on",!0),first2),say2(AWAY,{dim:!0}))];let out=l=>l.
length===v.pets.length&&l.every(id=>v.pets.includes(id)),all=v.groups.map(g=>({...g,pets:g.pets.filter(id=>menu.met.includes(id))})).filter(g=>g.pets.length),now=all.find(g=>out(g.
pets)),together=()=>menu.met.length>1&&row2([...[{name:say("groupAll"),pets:menu.met},...all].map((g,n)=>press(`group-${n}`,g.name,()=>set("pets",[...v.pets.filter(id=>g.pets.includes(
id)),...g.pets.filter(id=>!v.pets.includes(id))]),{on:out(g.pets)})),now?press("group-drop",say("groupDrop",{name:now.name}),()=>ask("dropGroup",now.name),{plain:!0,dim:!0}):see.naming!==
null?row2([say2(`${see.naming||say("groupName")}▏`,{dim:!see.naming}),press("group-save","Keep",nameIt)]):!out(menu.met)&&all.length<8&&press("group-keep",say("groupKeep"),()=>look(
{naming:""}),{plain:!0,dim:!0})],{rowGap:0,marginBottom:1}),groups={who:()=>[tick("on",say("on"),say("onHelp")),item(say("sWho"),say("whoHelp"),()=>section(row2([head(say("sWho")),
mark(say("sWho"),say("whoHelp"))],{rowGap:0,columnGap:0}),told(say("sWho"),say("whoHelp")),row2([],{height:1}),together(),row2([...menu.all.map(id=>{let here=menu.pets.find(x2=>x2.
id===id),x=here||menu.others.find(q=>q.id===id),free=here||x.met||v.unlocked,cost=menu.roomPrice?coins(menu.roomPrice):"can move in",run=()=>{free?here?menu.pets.length<2?set("on",
!1):set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.pets,id]):ask("choose",id)},more=here?{on:!0}:{dim:!0};return rich?card(`who-${id}`,x.name,run,{...more,image:looksOf(x),note:here?
"Here":free?"Out":cost}):press(`who-${id}`,free?x.name:`${x.name}, ${cost}`,run,more)})]))),choose("size",say("size"),[drawnAs()==="pictures"&&["tiny","Tiny"],["small","Small"],["l\
arge","Large"]].filter(Boolean),"",own().size,k=>setOwn({size:k,large:k==="large"})),tick("season",say("season"))],where:()=>[item(say("places"),host.places.map(x=>x[1]).join(" "),
()=>section(row2([say2(say("places")),mark(say("places"),host.placesHelp)],{columnGap:0}),told(say("places"),host.placesHelp),col(host.places.map(([id,name])=>box2(`at-${id}`,v.places.
includes(id),name,()=>{let l=v.places.includes(id)?v.places.filter(x=>x!==id):[...v.places,id];l.length&&set("places",l)}))))),pick("wander",say("wander")),rare(pick("side",say("si\
de"),void 0,say("sideHelp"))),rare(item(say("forget"),say("forgetHelp"),()=>beside2(say("forget"),say("forgetHelp"),press("home",say("forgetDo"),()=>ask("home")))))],does:()=>[pick(
"surprises",say("surprisesOften")),many("things",say("things"),say("thingsHelp")),pick("tidy",say("tidy"),minutes),pick("sleep",say("sleep"),minutes),tick("hunger",say("hunger")),tick(
"wishes",say("wishes")),tick("bubbles",say("bubbles")),slides()&&tick("photos",say("photos")),slides()&&v.photos&&pick("keeping",say("keeping")),rare(tick("eyes",say("eyes"))),rare(
tick("company",say("company"))),rare(many("helpers",say("helpers")))],sound:()=>[pick("quiet",say("quiet")),item(say("sound"),"",()=>say2("There is no sound in the terminal.",{dim:!0}))],
progress:()=>[item(say("snail"),menu.snail,()=>section(box2("snail",v.snail,say("snail"),()=>set("snail",!v.snail),first2),say2(menu.snail,{dim:!0}))),tick("unlocked",say("unlocked"),
say("unlockedHelp")),tick("snacks",say("earn")),item(say("sAgain"),say("againHelp"),()=>section(say2(say("sAgain"),{marginBottom:1}),...see.sure?[say2(sure?say("againSure",{name:sure.
name}):say("againSureAll"),{marginBottom:1}),row2([press("no",say("againNo"),()=>look({sure:""})),press("yes",say("againYes"),()=>(ask("restart",sure?sure.id:void 0),look({sure:"",
tab:"care"})),{main:!0})])]:[row2([...met.map(x=>press(`over-${x.id}`,x.name,()=>look({sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))]),note(say("againHelp"))]))],
app:()=>[menu.looks&&tick("updates",say("updates"),host.updates),choose("blocks","Drawn as",BLOCKS,own().blocks==="auto"?`In this terminal that is ${WHAT[drawnAs()]}.`:own().blocks===
"fine"?"Do you see empty boxes instead of a mascot? Then the font has no fine blocks yet.":"They look the same in every font.",own().blocks,k=>setOwn({blocks:k})),host.quick&&tick(
"quick",host.quick,"",own().quick,()=>setOwn({quick:!own().quick})),item(say("reset"),say("resetHelp"),()=>section(row2([say2(say("reset")),press("reset",say("resetDo"),()=>ask("re\
set"))]),say2(say("resetHelp"),{dim:!0})))]};if(see.group==="about")return about();if(see.group){let l=groups[see.group]().filter(Boolean),less=l.filter(x=>x.rare);return[...l.filter(
x=>!x.rare).map(x=>x.draw()),less.length>0&&section(way("more-about",say("moreAbout",{name:titleOf(see.group)}),say(`more_${see.group}`),()=>look({more:!see.more}),see.more)),...see.
more?less.map(x=>x.draw()):[]]}let want=see.want.trim().toLowerCase(),hits=want?Object.keys(groups).flatMap(k=>{let l=groups[k]().filter(x=>x&&x.text.includes(want));return l.length?
[head(titleOf(k)),...l.map(x=>x.draw())]:[]}):GROUPS.map(k=>way(`row-${k}`,titleOf(k),say(`sub_${k}`),()=>look({...CLEAR,group:k})));return[section(row2([say2(see.want?`${see.want}\
▏`:`${say("search")}: just type`,{dim:!see.want}),see.want&&press("want-none","×",()=>look({want:""}),{plain:!0})])),...hits.length?hits:[say2(say("searchNone"),{dim:!0})]]}},nameIt=()=>{
let name=(see.naming||"").trim();name&&ask("group",name),look({naming:null})},about=()=>[section(head(say("letterTo")),say2(say("letter"),{marginTop:rich?0:1}),rich?row2(menu.crew.
map(x=>col([pic(looksOf(x),CREW,3),say2(x.name)],{width:CREW,alignItems:"center"})),{marginTop:1,columnGap:1}):say2(menu.crew.map(x=>x.name).join(", "),{bold:!0,marginTop:1}),row2(
TIPS.map(x=>press(`tip-${x.id}`,x.name,()=>visit(x.url),{main:!0})),{marginTop:1}),say2(say(menu.tipped?"tipThanks":"tipAsk"),{marginTop:1}),!menu.tipped&&press("left-a-tip",say("t\
ipped"),()=>show("thank"))),menu.version&&line(say("version",{v:menu.version}),menu.newer?row2([say2(say("newerNew")),again("app-update")]):!panel.told&&say2(host.newest,{dim:!0}),
panel.told&&say2(panel.told,{dim:!0})),line(say("sCredits"),say2("Salty is a fan-made mascot based on Basalt, Moby on the DeepSeek whale, Brick on Claude, Nimbo on ChatGPT, Nook on\
 the OpenCode logo, Mop on Llama and Ollama, and Noodle on ComfyUI. Not affiliated with any of them.",{dim:!0})),row2(LINKS.map(([k,url])=>press(`link-${k}`,say(k),()=>visit(url))))],
keepNow=()=>section(row2([press("keep-now",say("keepNow"),()=>{look({tab:"album",sure:""}),slides().take().then(id=>{id&&(shot=id)})})]),note(say("keepNowHelp"))),printOf=(q,id,w,h)=>{
if(rich){let[cw,ch]=pixels.cell(),fit=Math.min((w-2)*cw/q.w,h*ch/q.h),k=Math.max(1,Math.floor(fit)),size=Math.min(1,fit);return shows(`shot ${id} ${k}`,w,h,on=>{let print=q.print(k);
stamp(on,print,(on.w-print.w*size)/2,(on.h-print.h*size)/2,size,player2.ink)})}let pic2=q.scene(w*2,h*4),wide2=Math.ceil(pic2.w/2),high2=Math.ceil(pic2.h/4),b=new BoxRenderable(renderer,
{width:wide2,height:high2,flexShrink:0,renderAfter(buf){sheet.clear(wide2,high2,[2,4]),sheet.stamp(pic2,0,0),sheet.show(painter(buf,b.x,b.y)[0],()=>{},INK,drawnAs()==="fine")}});return b},
first=()=>[section((!rich||beside())&&head("Who moves in first?"),say2("The others follow later, once you know each other better.",{dim:!0,marginTop:rich?1:0})),rich&&row2(menu.others.
map(x=>card(`in-${x.id}`,x.name,()=>ask("choose",x.id),{image:looksOf(x),w:across(38),h:4,note:x.about}))),...(rich?[]:menu.others).map(x=>row2([press(`in-${x.id}`,x.name.padEnd(7),
()=>ask("choose",x.id),{on:see.pet===x.id}),say2(x.about,{dim:!0,flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}))],offer=x=>row2([say2(`${x.name}. ${x.about}`,
{bold:!0,flexShrink:1}),row2([press("not-now",STOPS[see.trying.type]||"Take off",()=>look({trying:null})),x.sealed?press("letter",say("sealedGo"),()=>toSettings("about"),{main:!0}):
x.price>menu.coins?say2(`${coins(x.price-menu.coins)} short`,{dim:!0}):press("buy",`Buy for ${coins(x.price)}`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(
PUTS[type],p.id,x.id),look({trying:null}),type!=="foods"&&act("party")},{main:!0})],{flexShrink:0})],{marginTop:1}),beside=()=>rich&&renderer.width>=76&&renderer.height<40,left=()=>renderer.
width<90?26:28,big=()=>rich&&renderer.width>=70,face=()=>Math.floor(left()/4),faces=()=>Math.ceil(((menu?.pets.length||0)+(menu?.others.length&&p?1:0))/4),high=()=>Math.max(12,Math.
min(rich?38:26,renderer.height-6)),tall=()=>high()>24?10:7,wide=()=>renderer.width>=84,paged=()=>see.tab==="settings"&&!!p?.foods&&menu.settings.on,empty=b=>{for(let c of b.getChildren())
c.destroyRecursively()},build=()=>{let now=`${rich} ${wide()} ${paged()} ${!rich&&see.tab==="album"} ${high()} ${renderer.width} ${beside()&&faces()}`,page=`${see.tab} ${see.tab===
"settings"&&see.group} ${see.pet}`;now!==frame?(frame=now,empty(root),setUp()):[crowd,over,top,body.content,foot].forEach(b=>b&&empty(b)),see.page!==page&&(body.scrollTop=0),see.page=
page,items=[];let x=trying(),room=Math.min(10,Math.floor((Math.min(88,renderer.width-2)-8)/(menu?.pets.length||1))-1),portraits=w=>[...menu.pets.map(q=>press(`pet-${q.id}`,q.name,()=>look(
{pet:q.id,trying:null}),{on:q.id===p.id,plain:q.id!==p.id,w,h:3,children:()=>[pic(looksOf(q),w,3)]})),menu.others.length>0&&menu.settings.on&&press("more","+",()=>toSettings("who"),
{plain:!0,w,h:3})];if(crowd&&p)for(let c of portraits(face()))c&&crowd.add(c);let tools=()=>menu.settings.on?[press("quiet","Quiet",()=>menu.hushed?ask("hush",0):look({hush:!see.hush}),
{on:menu.hushed||see.hush,plain:!menu.hushed&&!see.hush,dim:!0}),press("tab-settings",say("settings"),()=>toSettings(),{plain:!0,dim:!0})]:[],names=()=>row2((menu.settings.on?pagesNow():
[]).filter(([id])=>id!=="settings").map(([id,name],i)=>{let on=see.tab===id,news=id==="album"&&slides().news,red=news&&say2(news,{fg:rgba(RED),bold:!0}),colour2=on?dark()?"#ffffff":
"#111111":dark()?"#a0a0a0":"#6a6a6a";return press(`tab-${id}`,rich?name:`${i+1} ${name}`,()=>look({...CLEAR,tab:id}),{on,plain:!0,...big()?{h:2,children:()=>[pixelWords(name,colour2,
on&&int(theme().text.action.primary.selected),news||"")]}:red?{children:word2=>[say2(" "),word2,red,say2(" ")]}:{}})}).concat(rich?[col([],{flexGrow:1}),...tools()]:[]).concat(crowd&&
renderer.width>=90&&!host.cross?[press("close","×",close)]:[]),big()?{marginBottom:1,columnGap:renderer.width<80?1:2,marginTop:crowd?0:1,flexWrap:"no-wrap"}:{marginTop:1,marginBottom:1}),
back=()=>row2([press("back","‹ Back",()=>see.group||see.want?look({...CLEAR}):look({...CLEAR,tab:"care"})),head(see.group?titleOf(see.group):say("settings")),col([],{flexGrow:1}),
rich&&!(crowd&&host.cross)&&press("close","Close",close)],{marginTop:1,marginBottom:1,alignItems:"center",columnGap:2,flexWrap:"no-wrap"});over&&p&&over.add(paged()?back():names());
let pagesBar=p&&[rich&&!crowd&&!paged()&&row2([...portraits(room),col([],{flexGrow:1}),press("close","Close",close)],{alignItems:"center"}),!rich&&!paged()&&row2([menu.pets.length>
1&&answers("pet",menu.pets.map(q=>[q.id,q.name]),p.id,id=>look({pet:id,trying:null})),col([],{flexGrow:1}),...tools()],{rowGap:0}),!crowd&&(paged()?back():names()),see.hush&&!paged()&&
row2([answers("hush",HOWS.map(x2=>[x2,say(`hush_${x2===!0?"on":x2}`)]),null,x2=>(ask("hush",x2),look({hush:!1})))],{marginBottom:1}),menu.hushTill&&!paged()&&say2(menu.hushTill,{dim:!0,
marginBottom:1})];for(let c of menu?p?p.foods?pages[menu.settings.on?see.tab:"settings"]():[]:first():[say2("One moment")])c&&body.add(c);for(let c of[p&&menu.newer&&!menu.newer.hid&&
fresh(),p&&panel.told&&see.group!=="about"&&say2(panel.told,{marginBottom:1}),!canvas&&p&&!paged()&&say2(`${p.name}, level ${p.level||1}, ${coins(menu.coins)}`,{bold:!0}),...pagesBar||
[]])c&&top.add(c);menu?.undo&&foot.add(row2([say2(menu.undo),press("undo",say("undo"),()=>ask("undo"),{main:!0})],{marginTop:1})),x&&foot.add(offer(x))},again=key=>press(key,panel.
updating?"One moment":say("update"),()=>update(),{main:!panel.updating,dim:panel.updating}),fresh=()=>row2([say2(say("newerNew"),{bold:!0}),again("update"),press("notes",say("whats\
New"),notes),press("hide","×",()=>ask("dismiss"))],{marginBottom:1,marginTop:rich&&!crowd?1:0}),setUp=()=>{let by=beside();canvas=rich&&(by||!paged())||!rich&&wide()&&see.tab!=="a\
lbum"?new BoxRenderable(renderer,{width:by?left():rich?"100%":STAGE,height:by?high()-3-3*faces():rich?tall():high(),flexShrink:0,renderAfter:buf=>rich?paintWide(buf):paint(buf),onMouseUp(e){
e.stopPropagation(),p&&(actor.tap(),ask("hello",p.id))}}):null,crowd=by?row2([],{rowGap:0,columnGap:0,alignItems:"center",width:left()}):null,over=by?col([],{height:3,flexShrink:0}):
null,top=col([]),foot=col([]),body=new ScrollBoxRenderable(renderer,{flexGrow:1,flexShrink:1,scrollY:!0,contentOptions:{flexDirection:"column",paddingRight:1}});let h=high()-(by?3:
0);over&&root.add(over),root.add(rich&&!by?col([canvas,top,body,foot],{height:h}):row2([by?col([canvas,crowd]):canvas,col([top,body,foot],{flexGrow:1,flexShrink:1,height:h})],{flexWrap:"\
no-wrap",columnGap:2,height:h}))},sceneNow=()=>trying()?.scene||p?.scene||"meadow",landOf=(w,h)=>{let way2=`${sceneNow()} ${w} ${h} ${dark()} ${new Date().getMonth()}`;return land?.
way!==way2&&(land={way:way2,pic:player2.landscape(sceneNow(),w,h,dark(),new Date)}),land.pic},paint=buf=>{let w=STAGE,h=high();if(sheet.clear(w,h,[2,4]),sheet.stamp(landOf(w*2,h*4),
0,0),shown){let{pack,px}=shown;sheet.stamp({w:pack.W,px},w-pack.feet.x,h*4-LOW-pack.feet.y)}let[cell,text]=painter(buf,canvas.x,canvas.y);if(sheet.show(cell,text,INK,drawnAs()==="f\
ine"),p){text(1,1,` ${p.name} `,WHITE,INK,!0),text(1,2,` Level ${p.level||1} ${"▰".repeat(Math.round((p.part||0)*6)).padEnd(6,"▱")} `,WHITE,INK);let c=` ${coins(menu.coins)} `;
text(w-c.length-1,1,c,GOLD,INK,!0)}},scenery=null,paintWide=buf=>{let[w,h]=[canvas.width,canvas.height],u=unit(),k=Math.max(1,Math.min(Math.round(3.4*u),Math.floor(h*pixels.cell()[1]/
55))),key=`${sceneNow()} ${w} ${h} ${pixels.cell()} ${dark()} ${p&&[p.name,p.level,p.part,menu.coins]}`;if(scenery?.key!==key){let on2=sheetOf(w,h,INK),[a,b]=[Math.ceil(on2.w/k),Math.
ceil(on2.h/k)],words=(text,colour2,x,y,size)=>{let q=player2.picture(player2.packs,`text ${colour2} #14122b ${text}`);return x<0&&(x+=on2.w-q.w*size),stamp(on2,q,x,y,size,player2.ink),
q.w*size};if(stamp(on2,landOf(a,b),0,on2.h-b*k,k,player2.ink),p){let wide2=108*u;words(p.name,"#ffffff",12*u,4*u,half(2.5*u)),fill2(on2,INK,12*u,48*u,wide2,8*u),fill2(on2,GOLD,12*u,
48*u,wide2*Math.min(1,p.part||0),6*u);let level=`Level ${p.level||1}`,q=player2.picture(player2.packs,`text #ffffff #14122b ${level}`),size=half(1.5*u);fill2(on2,INK,12*u,60*u,q.w*
size+8*u,q.h*size+4*u),words(level,"#ffffff",16*u,62*u,size);let s=half(2*u),c=player2.picture(player2.packs,"coin"),m=player2.picture(player2.packs,`text #ffd34d #14122b ${menu.coins}`),
[mw,mh]=[m.w*s,Math.max(m.h,c.h)*s],left2=on2.w-18*u-mw-c.w*s;fill2(on2,INK,left2-4*u,7*u,on2.w-4*u-left2,mh+6*u),words(String(menu.coins),"#ffd34d",-12*u,8*u,s),stamp(on2,c,left2,
12*u,s,player2.ink)}else beside()||words("Who moves in first?","#ffffff",12*u,4*u,half(2.5*u));scenery={key,on:on2}}let{on}=scenery,now={...on,px:on.px.slice()};if(shown){let{pack,
px}=shown;stamp(now,{w:pack.W,h:pack.H,px},on.w/2-pack.feet.x*k,on.h-(LOW+pack.feet.y)*k,k,player2.ink)}let part=Number.isInteger(pixels.cell()[0])?12:w;pixels.show(buf,pixels.tiles(
now.px,w,h,part),canvas.x,canvas.y)},keys=k=>{if(!open||k.eventType==="release")return;let at=items.findIndex(x=>x.key===buttons.at),page=pagesNow()[+k.name-1],field=see.naming!==null?
"naming":paged()&&!see.group?"want":"",letter=k.ctrl||k.meta||k.option?"":k.name==="space"?" ":k.name?.length===1?k.name:"",writes=field==="naming"||field&&(see.want?letter!==" "||
!buttons.at:/[^\d\s]/.test(letter));if(field&&k.name==="backspace"&&see[field])look({[field]:see[field].slice(0,-1)});else if(field==="naming"&&k.name==="return")nameIt();else if(writes&&
letter)buttons.at="",look({[field]:(see[field]+(k.shift?letter.toUpperCase():letter)).slice(0,20)});else if(page&&p)buttons.at="",look({...CLEAR,tab:page[0]});else if(["down","righ\
t","tab","up","left"].includes(k.name)&&items.length){let back=k.name==="up"||k.name==="left"||k.name==="tab"&&k.shift,next=items[at<0?back?items.length-1:0:(at+(back?-1:1)+items.length)%
items.length];buttons.at=next.key,drawn="";let{b}=next;b.y<body.y&&b.parent&&inside(b)?body.scrollTop-=body.y-b.y:b.y>=body.y+body.height&&inside(b)&&(body.scrollTop+=b.y-body.y-body.
height+1)}else if((k.name==="return"||k.name==="space")&&at>=0)items[at].run();else return;k.preventDefault()},inside=b=>{for(let up=b.parent;up;up=up.parent)if(up===body)return!0;
return!1},panel={get open(){return open},updating:!1,told:"",show(tab,pet){look(CLEAR),tab==="about"?toSettings("about"):tab?look({tab:pagesNow().some(([id])=>id===tab)?tab:"care"}):
see.tab==="settings"&&look({tab:"care"}),pet&&look({pet}),buttons.at="",menuAt=0,drawn="",!open&&(open=!0,frame="",buttons.forget(),ctx.ui.dialog.show(()=>root=new BoxRenderable(renderer,
{flexDirection:"column",paddingLeft:2,paddingRight:1,paddingBottom:1,height:high()+1}),()=>{open=!1,root=null,renderer.keyInput.off("keypress",keys)}),ctx.ui.dialog.set({size:"larg\
e",centered:!0}),renderer.keyInput.on("keypress",keys))},beat(){if(!open||!root||root.isDestroyed||!stage.store?.world)return!1;let t=performance.now();t-menuAt>400&&(menuAt=t,menu=
player2.menuOf(stage.store,see.pet),p=menu.pets.find(x2=>x2.id===see.pet)||menu.pets[0]||null,p&&(see.pet=p.id));let{cue,page,...rest}=see,looks=JSON.stringify([menu,own(),drawnAs(),
rest,panel.updating,panel.told,slides()?.mark,shot,renderer.width,renderer.height,ctx.themeMode]);if(looks!==drawn&&t-buttons.down>600&&(rich=drawnAs()==="pictures"&&renderer.width>=
60&&renderer.height>=(renderer.width<76?26:20),root.height=high()+1,build(),drawn=looks),!canvas)return!1;let x=trying(),who=p||menu.others[0];actor.set({pet:who.id,wear:x&&see.trying.
type==="wear"?x.worn:who.looks[0],colour:x&&see.trying.type==="colours"?x.id:who.looks[1],...cue?{cue}:{}});let a=actor.step(t);return a&&a.px!==shown?.px&&(shown=a,canvas.requestRender()),
!0}};return panel}import{mkdirSync,readFileSync as readFileSync2,renameSync,statSync,unlinkSync,writeFileSync}from"node:fs";import{dirname}from"node:path";var WAIT=1e3,LOOK=5e3;function createKeep(file,onNews=()=>{}){
let seen=0,text="",due=0,looked=0,stamp2=()=>{try{let s=statSync(file);return`${s.mtimeMs} ${s.size}`}catch{return 0}},read=()=>{let now=stamp2();if(!now||now===seen)return null;seen=
now;try{text=readFileSync2(file,"utf8");let x=JSON.parse(text);return x&&typeof x=="object"&&!Array.isArray(x)?x:null}catch{try{renameSync(file,`${file}.broken`)}catch{}return null}},
keep={data:read()||{},set(change){Object.assign(keep.data,change),due||=performance.now()+WAIT},hear(){let other2=read();other2&&onNews(other2)},write(){due=0;let next=`${file}.${process.
pid}.new`;try{keep.hear(),due=0;let now=JSON.stringify(keep.data);if(now===text)return;mkdirSync(dirname(file),{recursive:!0}),writeFileSync(next,now),renameSync(next,file),seen=stamp2(),
text=now}catch{try{unlinkSync(next)}catch{}}},beat(){let t=performance.now();due&&t>due?keep.write():t-looked>LOOK&&(looked=t,keep.hear())},get waits(){return!!due}};return keep}import{backgroundAnsi,foregroundAnsi,rgbColor}from"@earendil-works/pi-tui";var MOST=160,STEP=100,colour=v=>rgbColor(v&255,v>>>8&255,v>>>16&255);function createInk(mode){let known=[
new Map,new Map],ansi=(v,back)=>{let m=known[+back];return m.size>4e3&&m.clear(),m.has(v)||m.set(v,(back?backgroundAnsi:foregroundAnsi)(colour(v),mode())),m.get(v)};return(grid,y,from,to,before)=>{
let out="",last="";for(let x=from;x<to;x++){let i=y*grid.w+x,over=grid.over[i],under=grid.under[i],style=`\x1B[0m${grid.bold[i]?"\x1B[1m":""}${under?ansi(under,!0):before?.[x]||""}${over?
ansi(over,!1):""}`;out+=(style===last?"":style)+grid.chars[i],last=style}return`${out}\x1B[0m`}}var WIDE=/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6\u{1f300}-\u{1faff}\u{20000}-\u{3fffd}]/u,
PIECES=/\x1b\[([\d;:]*)m|\x1b\[[\d;?]*[ -/]*[@-~]|\x1b[\]_P^][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b.|([^\x1b])/gsu;function groundOf(line){let grounds=[],ground="",turned=!1,front="",text="";
for(let[,codes,char]of line.matchAll(PIECES))if(char){if(/[\p{M}\u200d\ufe0f]/u.test(char))continue;let now=turned?front.replace("[38","[48"):ground;for(let i=WIDE.test(char)?2:1;i;i--)
grounds.push(now);text+=char}else if(codes!==void 0){let l=codes.replace(/:/g,";").split(";").map(Number);for(let i=0;i<l.length;i++){let c=l[i];if(!c)[ground,front,turned]=["","",
!1];else if(c===49)ground="";else if(c===39)front="";else if(c===7||c===27)turned=c===7;else if(c>=40&&c<=47||c>=100&&c<=107)ground=`\x1B[${c}m`;else if(c===48||c===38||c===58){let n=l[i+
1]===2?5:3,code=`\x1B[${l.slice(i,i+n).join(";")}m`;c===48&&(ground=code),c===38&&(front=code),i+=n-1}}}return{grounds,text}}function createScreen({tui,theme}){let ink=createInk(()=>theme().
getColorMode()),shared=()=>hooks(tui),slots=[],used=0,boxAt=-1/0,box=null,ears=null,make=()=>{let ours=shared(),slot={on:!1,line:"",options:null};return slot.options={nonCapturing:!0,
row:0,col:0,width:1,visible:()=>slot.on&&!ours.asking},slot.handle=tui.showOverlay({render:()=>[slot.line],invalidate(){}},slot.options),slot},redraw=()=>tui.requestViewRender?tui.
requestViewRender():tui.requestRender(),find=()=>{let l=tui.children||[],{rows,columns:w}=tui.terminal,at=l.findIndex(c=>c.children?.length===1&&typeof c.children[0].getText=="func\
tion"&&c.children[0].handleInput);if(at<0)return null;let high=from=>l.slice(from).reduce((n,c)=>n+c.render(w).length,0),y=rows-high(at);return screen.full||(y-=Math.max(0,rows-high(
0))),y>0?{x:0,y,w}:null},screen={get alone(){return!tui.hasOverlay?.()},get full(){return tui.mode!=="regular"},size:()=>({w:tui.terminal.columns,h:tui.terminal.rows}),box(){let t=performance.
now();return t-boxAt>STEP&&(boxAt=t,box=find()),box},lines:()=>tui.currentLayout?.lines||[],at:(x,y)=>slots.some(q=>q.on&&q.options.row===y&&x>=q.options.col&&x<q.options.col+q.options.
width),show(grid){if(!slots.length){if(tui.hasOverlay?.())return;slots=Array.from({length:MOST},make)}let lines=screen.lines(),runs=[];for(let y=0;y<grid.h;y++){let from=-1;for(let x=0;x<=
grid.w;x++){let there=x<grid.w&&(grid.over[y*grid.w+x]||grid.under[y*grid.w+x]);there&&from<0?from=x:!there&&from>=0&&(runs.push([y,from,x]),from=-1)}}let moved=!1,grounds=new Map;
runs.slice(0,MOST).forEach(([y,from,to],i)=>{grounds.has(y)||grounds.set(y,lines[y]?groundOf(lines[y]).grounds:null);let slot=slots[i],line=ink(grid,y,from,to,grounds.get(y)),{options:o}=slot;
slot.on&&slot.line===line&&o.row===y&&o.col===from&&o.width===to-from||(Object.assign(o,{row:y,col:from,width:to-from}),Object.assign(slot,{on:!0,line}),moved=!0)});for(let i=Math.
min(MOST,runs.length);i<used;i++)slots[i].on&&(slots[i].on=!1,moved=!0);return used=Math.min(MOST,runs.length),moved&&redraw(),moved},hide(){if(slots.length){for(let s of slots)s.on=
!1,s.handle.hide();slots=[],used=0,redraw()}},redraw,ink,mouse(fn){ears=fn},listen(){shared().hear=ears},stop(){screen.hide(),shared().hear=ears=null}};return screen}function hooks(tui){
if(tui.pixelMascots)return tui.pixelMascots;let shared=tui.pixelMascots={asking:!1,hear:null},{hasOverlay,handleMouseEvent}=tui;return typeof hasOverlay=="function"&&(tui.hasOverlay=
()=>{shared.asking=!0;try{return hasOverlay()}finally{shared.asking=!1}}),typeof handleMouseEvent=="function"&&(tui.handleMouseEvent=raw=>{try{if(shared.hear?.(raw))return}catch{}shared.
asking=!0;try{handleMouseEvent(raw)}finally{shared.asking=!1}}),shared}var PARTS={thinking_start:"thinking",thinking_delta:"thinking",text_start:"writing",text_delta:"writing",toolcall_start:"tool",toolcall_delta:"tool"};function createSignals(onMoment){
let at="idle",packing=!1,asks=0,failed=!1,HEARS={agent_start(){at="thinking",failed=!1},message_update(e){at=PARTS[e.assistantMessageEvent?.type]||at},message_end(e){e.message?.role===
"assistant"&&(failed=e.message.stopReason==="error")},turn_start:()=>at="thinking",tool_execution_start:()=>at="tool",tool_execution_end(e){onMoment(e.isError?"slip":"tool"),at="th\
inking"},agent_settled(e){at="idle",onMoment(e.aborted?"stopped":failed?"failed":"done")},ui_prompt_start:()=>asks++,ui_prompt_end:()=>asks=Math.max(0,asks-1),session_before_compact:()=>packing=
!0,session_compact:()=>packing=!1,session_compact_failed:()=>packing=!1};return{names:Object.keys(HEARS),hear:(type,e)=>void HEARS[type]?.(e),read:()=>({state:asks?"waiting":packing?
"compacting":at,helpers:[],waiting:asks?"here":null,here:asks>0})}}import{colorToRgb,isKeyRelease,parseKey}from"@earendil-works/pi-tui";var WIDE2=100,WHEEL=3,NAMES2={enter:"return"};function colours2(theme){let l=theme.colors,get=name=>{let c=colorToRgb(l[name]);return[c.r,c.g,c.b]},mix2=(a,b,part)=>RGBA.fromInts(...a.
map((v,i)=>Math.round(v+(b[i]-v)*part)),255),dark=theme.appearance!=="light",ink=get("text"),paper=get("toolPendingBg"),accent=get("accent"),of=c=>RGBA.fromInts(...c,255),light=accent[0]*
.3+accent[1]*.59+accent[2]*.11>140,main={focused:of(accent)},chosen={selected:of(accent),focused:light?RGBA.fromInts(20,20,24,255):RGBA.fromInts(255,255,255,255)};return{dark,text:{
base:of(ink),muted:of(get("muted")),faint:mix2(paper,ink,.25),action:{primary:chosen,secondary:{base:of(accent)}}},background:{base:of(paper),raised:{high:mix2(paper,ink,.1),max:mix2(
paper,ink,.22)},action:{primary:main}}}}function createWindow({tui,theme,screen}){let root=null,handle=null,grid=null,onClose=null,lit=[],stale=!0,keys=new Set,of={theme:null,name:"",
is:null},pi=()=>{let now=theme(),name=`${now.name} ${now.appearance} ${now.getBgAnsi("toolPendingBg")} ${now.getFgAnsi("text")} ${now.getFgAnsi("accent")}`;return of.name!==name&&Object.
assign(of,{name,is:colours2(now)}),of.is},wide=()=>Math.min(WIDE2,tui.terminal.columns-2);onChange(()=>{!root||stale||(stale=!0,tui.requestViewRender?tui.requestViewRender():tui.requestRender())});
let open=()=>{!root||handle||!root.getChildren().length||(handle=tui.showOverlay(component,{anchor:"center",get width(){return wide()}}))},close=()=>{if(!root)return;let[was,told]=[
handle,onClose];root=handle=onClose=grid=null,lit=[],was?.hide(),told?.()},draw=w=>{let h=root.arrange(w)+1,{text,background}=pi();root.settle(0,1),grid=createGrid(w,h),grid.fill({
x:0,y:0,width:w,height:h},0);let back=background.base;root.backgroundColor=back;let[r,g,b]=back.toInts(),colour2=(255<<24|b<<16|g<<8|r)>>>0;grid.fill({x:0,y:0,width:w,height:h},colour2),
root.paint(grid),grid.drawText("Pixel mascots",2,0,text.muted,null,0),grid.drawText("esc ×",w-7,0,text.muted,null,0),stale=!1},tell=(name,l,e={})=>{let over=!1,event={button:0,...e,
stopPropagation:()=>over=!0,preventDefault(){}};for(let b of l){if(over||!root)return;b[name]?.(event)}},component={render(w){if(!root)return[];try{draw(w)}catch{return[""]}return Array.
from({length:grid.h},(_,y)=>screen.ink(grid,y,0,w))},invalidate(){},handleInput(data){if(isKeyRelease(data))return;let key=parseKey(data);if(key==="escape"||key==="ctrl+c")return close();
let l=(key||"").split("+"),last=l.pop(),event={name:NAMES2[last]||last,shift:l.includes("shift"),eventType:"press",preventDefault(){}};for(let fn of[...keys])fn(event);stale=!1,root?.
requestRender()},handleMouse(e){if(!root)return;let l=root.under(e.x,e.y);if(e.type==="wheel"){let b=l.find(q=>"scrollTop"in q);return b&&(b.scrollTop=Math.min(b.most,b.scrollTop+Math.
sign(e.wheelDelta||0)*WHEEL)),{handled:!0}}if(e.type!=="click"){let now=l.filter(b=>b.onMouseOver);for(let b of lit)now.includes(b)||b.onMouseOut?.({});for(let b of now)lit.includes(
b)||b.onMouseOver({});lit=now}return e.type==="press"&&e.y===0&&e.x>=e.width-8?close():e.type==="press"?tell("onMouseDown",l,{button:e.button==="left"?0:1}):e.type==="release"&&tell(
"onMouseUp",l),e.type==="press"?{handled:!0,capture:!0}:{handled:!0}}};return{get open(){return!!root},bounds:()=>grid&&handle?.getBounds()||null,beat:open,images(){let at=grid&&handle?.
getBounds();return at?grid.images.map(q=>({...q,x:q.x+at.col,y:q.y+at.row,panel:!0})):[]},beside(raw){if(!handle||raw.release||raw.button&32||raw.button>2)return!1;let at=handle.getBounds();
return!at||raw.x>=at.col&&raw.x<at.col+at.width&&raw.y>=at.row&&raw.y<at.row+at.height?!1:(close(),!0)},close,ctx:{get theme(){return pi()},get themeMode(){return pi().dark?"dark":
"light"},renderer:{get width(){return tui.terminal.columns},get height(){return tui.terminal.rows},requestRender:()=>root?.requestRender(),keyInput:{on:(_,fn)=>keys.add(fn),off:(_,fn)=>keys.
delete(fn)}},ui:{dialog:{show(make,closed){root=make()||new BoxRenderable,onClose=closed},set(){},clear:close}}}}}var NAME="pixel-mascots",HIDDEN=.4,LITTLE=28,BEAT=40,REST=120,AWAY2=500,CALM=600,FIND=200,EDGE=3,LEAST=60,ROOM=6,LOWEST=14,NARROW=40,FINE=/kitty|ghostty|foot/i,HOST2={cross:!0,places:[
["box","Message box"],["chat","Your messages"],["ceiling","Top of the screen"]],placesHelp:"Those who fly go to your messages, and those who can hang go to the top of the screen. T\
he others stay where you put them.",newest:'Pi tells you when there is a newer one. Then "pi update --extensions" gets it.'},version=()=>{try{return JSON.parse(readFileSync3(new URL(
"./package.json",import.meta.url),"utf8")).version||""}catch{return""}},covered=(q,{col,row:row2,width,height})=>Math.max(0,Math.min(q.x+q.w,col+width)-Math.max(q.x,col))*Math.max(
0,Math.min(q.y+q.h,row2+height)-Math.max(q.y,row2))/(q.w*q.h);function start(ctx,tui){let player2=player(),sheet=createSheet(player2),theme=()=>ctx.ui.theme,screen=createScreen({tui,
theme}),pictures=createPictures({tui}),window=createWindow({tui,theme,screen}),copy=v=>v?JSON.parse(JSON.stringify(v)):void 0,keep=createKeep(join(getAgentDir(),`${NAME}.json`),other2=>{
for(let kind of["save","settings"])other2[kind]&&stage.store?.receive(kind,copy(other2[kind]));for(let k of["size","large","blocks","told","greeted"])k in other2&&(keep.data[k]=other2[k])}),
own=keep.data,page=null,place=null,cards=[],foundAt=0,movedAt=0,seen="",pieces=[],cutFor="",timer=null,slides=null,gone=!1,look=()=>own.blocks==="fine"||own.blocks==="plain"?own.blocks:
pictures.ready?"pictures":FINE.test(`${process.env.TERM} ${process.env.TERM_PROGRAM} ${process.env.KITTY_WINDOW_ID?"kitty":""}`)?"fine":"plain",size=()=>own.size==="tiny"&&look()!==
"pictures"?"small":own.size||"small",scale=()=>Math.max(1,Math.round(pictures.cell()[1]/(size()==="large"?2.5:size()==="tiny"||tui.terminal.rows<LITTLE?7.5:5))),steps=()=>look()===
"pictures"?[5,4,3,2,1].find(n=>scale()%n===0):1,grain=()=>look()==="pictures"?pictures.cell().map(v=>v/scale()):size()==="large"?[1,2]:[2,4],letters=()=>({w:grain()[0],h:grain()[1],
most:30}),ground=createGround({size:grain,page:()=>page,edge:EDGE}),top=()=>({...place,y:place.y+(look()==="pictures"?.45:-1/grain()[1])}),box=ground.element(()=>place&&{...top(),h:3}),
deep=()=>page&&place?depths(page,top(),null,Math.ceil(LEAST/grain()[0])):[],floors=[0,1,2].map(i=>ground.element(()=>deep()[i]&&{...deep()[i],h:1})),visit=url=>{openPage(url),ctx.ui.
notify(`Opened in your browser: ${url}`,"info")};for(let p of player2.packs)p.loose=!0;let stage=player2.createStage({packs:player2.packs,key:`pi-${NAME}`,kept:{save:copy(own.save),
settings:copy(own.settings)},letters:letters(),density:1,still:()=>!1,clouds:!1,screens:()=>deep().map(q=>{let[w,h]=grain();return{x0:q.x*w,y0:0,x1:(q.x+q.w)*w,y1:q.y*h}}),places:[
{id:"box",elements:()=>place?[box]:[]},{id:"chat",fresh:!0,high:!0,elements:()=>cards.filter(b=>!b.isDestroyed).map(ground.of)},{id:"ceiling",fresh:!0,hang:!0},{id:"floor",elements:()=>floors.
slice(0,deep().length)}],defaults:{sound:!1,size:"small",places:["box","chat","ceiling"]},onKeep:(kind,v)=>keep.set({[kind]:JSON.parse(v)}),onOpen(){},onPanel(id,tab){return panel.
show(tab||"care",id),!0}}),panel=createPanel({ctx:window.ctx,player:player2,stage,pixels:pictures,look,own:()=>({size:size(),blocks:own.blocks||"auto"}),setOwn:change=>keep.set(change),
update(){},notes(){},open:visit,slides:()=>slides,host:HOST2}),signals=createSignals(kind=>stage.moment(kind)),findCards=()=>{let colour2=theme().getBgAnsi("userMessageBg"),lines=colour2&&
screen.full?screen.lines():[],found=[],now=null;lines.slice(0,place.y).forEach((line,y)=>{let mine=line.includes(colour2)&&groundOf(line);if(!mine||mine.grounds[1]!==colour2)return void(now=
null);now?(now.height++,now.words+=mine.text.trim()):found.push(now={x:0,y,width:page.w,height:1,words:mine.text.trim()})});let l=found.filter(q=>q.y>=ROOM),next=l.map(q=>{let b=cards.
find(c=>c.words===q.words&&!c.taken)||{};return Object.assign(b,q,{taken:!0,isDestroyed:!1})});for(let b of cards)next.includes(b)||(b.isDestroyed=!0);for(let b of next)b.taken=!1;
cards=next},behind=()=>theme().appearance==="light"?4294967295:4279769114,spare=()=>{let{w,px}=sheet.painted,[cw,ch]=grain(),from=place.y*ch*w;for(let x=0;x<w;x+=cw){let low=0;for(let y=1;y<
ch;y++)for(let i=0;i<cw;i++)low|=px[from+y*w+x+i];if(!low)for(let i=0;i<cw;i++)px[from+x+i]=0}},held=!1,over=!1,point=(type,{x,y,button})=>{let[w,h]=grain();stage.point(type,(x+.5)*
w,(y+.5)*h,button&3)},there=({x,y})=>{let q=window.bounds();return(q?x>=q.col&&x<q.col+q.width&&y>=q.row&&y<q.row+q.height:!screen.alone)?!1:pictures.at(x,y)||screen.at(x,y)};screen.
mouse(raw=>{if(window.beside(raw))return!0;let moves=raw.button&32,free2=(raw.button&3)===3;return held?(point(raw.release?"up":"move",raw),raw.release&&(held=!1),!0):!raw.release&&
(!moves||free2)&&there(raw)?(over=!0,held=!moves,point(held?"down":"move",raw),!0):(over&&stage.point("out"),over=!1)});let painted=!1,opens=0,free=()=>`${JSON.stringify(window.bounds())}\
 ${window.open||screen.alone}`,cut=()=>{cutFor=free();let lies=window.bounds(),under=(x,y)=>x>=lies.col&&x<lies.col+lies.width&&y>=lies.row&&y<lies.row+lies.height;pieces=painted&&
(window.open||screen.alone)?pictures.cut(sheet.painted,scale()/steps(),lies&&under):[],lies&&(pieces=pieces.filter(q=>covered(q,lies)<HIDDEN))},all=()=>(free()!==cutFor&&cut(),[...pieces,
...window.images()]);pictures.latest=all,pictures.scrolled=()=>{gone||window.open||!cards.length||(foundAt=0,clearTimeout(timer),timer=setTimeout(turn,0))};let beat=()=>{let t0=performance.
now(),{w,h}=screen.size(),moves=!1;if(screen.listen(),pictures.ask(),pictures.told&&!own.told&&keep.set({told:!0,...own.blocks&&{blocks:"auto"}}),panel.open?window.bounds()||(place=
screen.box()||place):place=w>=NARROW&&h>=LOWEST?screen.box():null,page={x:0,y:0,w,h},place){t0-foundAt>FIND&&(foundAt=t0,findCards()),stage.state(signals.read()),stage.letters(letters()),
stage.density(steps());let cells=grain(),list=stage.beat({width:Math.floor(w*cells[0]),height:Math.floor(h*cells[1])}),real=look()==="pictures",lies=window.bounds(),now=`${player2.
sign(list,steps())} ${w} ${h} ${place.y} ${look()} ${cells} ${theme().name} ${lies&&Object.values(lies)} ${screen.alone}`;if(now!==seen||t0-movedAt>REST){seen=now,sheet.clear(w,h,cells,
steps()),sheet.scene(list,real);let grid=createGrid(w,h),[cell,text]=painter(grid,0,0);painted=real,real?sheet.words(text):(spare(),sheet.show(cell,text,behind(),look()==="fine")),
cut(),moves=screen.show(grid)}!own.greeted&&stage.store&&!stage.store.settings.pets.length&&(keep.set({greeted:!0}),panel.show("care")),!slides&&stage.store?.world&&(slides=player2.
createSlides({store:stage.store,t:say,dir:join(getAgentDir(),NAME,"book")})),stage.store&&!stage.store.version&&(stage.store.version=version())}else screen.hide(),painted=!1,pieces=
[];opens?opens--:moves=panel.beat()||moves,window.beat(),moves=pictures.put(all())||moves,keep.beat(),moves&&(movedAt=t0);let took=performance.now()-t0;gone||(timer=setTimeout(turn,
Math.max(5,took,(!place||stage.store?.settings.on===!1?AWAY2:t0-movedAt<CALM?BEAT:REST)-took)))},turn=()=>{try{beat()}catch(e){stop(),ctx.ui.notify(`The pixel mascots stopped: ${e?.
message||e}`,"warning")}},deaf=ctx.ui.onTerminalInput(data=>{if(pictures.hear(data))return{consume:!0};panel.open||stage.typing()}),stop=()=>{gone||(gone=!0,clearTimeout(timer),deaf?.(),
keep.waits&&keep.write(),window.close(),pictures.stop(),screen.stop(),slides?.stop(),stage.stop())};return timer=setTimeout(turn,BEAT),{signals,stop,show(tab){return gone?ctx.ui.notify(
"The pixel mascots have stopped. /reload brings them back.","info"):(opens=2,panel.show(tab))},feed(){let{store}=stage;!store?.world||player2.ask(store,"feedAll")||ctx.ui.notify(store.
settings.on===!1?"All of them are away. /mascots brings them back.":"No snacks left. Finished answers earn more.","info")}}}function pi_default(pi){let here=null,stop=()=>{here?.stop(),
here=null};pi.on("session_start",(_,ctx)=>{ctx.mode==="tui"&&(stop(),ctx.ui.setWidget(NAME,tui=>{if(!here)try{here=start(ctx,tui)}catch(e){ctx.ui.notify(`The pixel mascots can't co\
me: ${e?.message||e}`,"warning")}return{render:()=>[],invalidate(){}}}))}),pi.on("session_shutdown",stop);for(let name of createSignals(()=>{}).names)pi.on(name,e=>void here?.signals.
hear(name,e));let command=(name,description,run)=>pi.registerCommand(name,{description,handler:async(_,ctx)=>{here?run():ctx.hasUI&&ctx.ui.notify("The mascots only live in the term\
inal window of Pi.","info")}});command("mascots","Feed your pixel mascots, dress them up, and their settings",()=>here.show()),command("feed","Every pixel mascot who is here gets a\
 snack",()=>here.feed())}export{pi_default as default};
