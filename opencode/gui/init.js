/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
function createSignals({current,parentOf=()=>null,waiting=()=>[],onMoment=()=>{}}){let busy=new Map,packing=new Set,topOf=id=>{for(let n=0,up;n<8&&(up=parentOf(id));n++)id=up;return id},
mine=id=>!current()||topOf(id)===topOf(current()),over=(id,how)=>{busy.delete(id),packing.delete(id),mine(id)&&!parentOf(id)&&onMoment(how)},HEARS={"execution.started":id=>busy.set(
id,"thinking"),"step.started":id=>busy.set(id,"thinking"),"reasoning.started":id=>busy.set(id,"thinking"),"text.started":id=>busy.set(id,"writing"),"tool.input.started":id=>busy.set(
id,"tool"),"tool.called":id=>busy.set(id,"tool"),"tool.success":id=>{mine(id)&&onMoment("tool")},"tool.failed":id=>{mine(id)&&onMoment("slip")},"compaction.started":id=>packing.add(
id),"compaction.ended":id=>packing.delete(id),"compaction.failed":id=>packing.delete(id),"execution.succeeded":id=>over(id,"done"),"execution.failed":id=>over(id,"failed"),"executi\
on.interrupted":id=>over(id,"stopped"),deleted:id=>{busy.delete(id),packing.delete(id)}};return{hear(type,data){let id=data?.sessionID;id&&type.startsWith("session.")&&HEARS[type.slice(
8)]?.(id)},read(){let here=current(),waits=waiting().filter(mine),ids=[...busy.keys()].filter(mine),helpers=ids.filter(id=>parentOf(id)),top=ids.filter(id=>!parentOf(id));return{state:waits.
length?"waiting":[...packing].some(mine)?"compacting":helpers.length?"subagents":top.length?here?busy.get(top[0]):"writing":"idle",helpers,waiting:waits[0]||null,here:!!waits.length&&
waits[0]===here}}}}function createGlide(now=Date.now){let at=new Map,took=33,last=0,moving=!1,spot=q=>{let k=Math.min(1,(now()-q.since)/took);return[q.from[0]+(q.to[0]-q.from[0])*k,q.from[1]+(q.to[1]-
q.from[1])*k]};return{stay:()=>at.clear(),news(l){let t=now(),seen=new Set;t-last<100&&(took+=(t-last-took)/8),last=t,moving=!1;for(let[who,...to]of l){seen.add(who);let q=at.get(who),
from=q&&spot(q),near=from&&Math.hypot(to[0]-from[0],to[1]-from[1])<40;near&&(to[0]!==from[0]||to[1]!==from[1])&&(moving=!0),at.set(who,{from:near?from:to,to,since:t})}for(let who of at.
keys())seen.has(who)||at.delete(who)},behind(who){let q=at.get(who);if(!q)return[0,0];let[x,y]=spot(q);return[x-q.to[0],y-q.to[1]]},get moving(){return moving&&now()-last<took+20}}}var AT_ONCE={enter:"none",exit:"none"},nameOf=(image,seen)=>seen===1?`${image}`:`${image} on its way`;function createShelf(Images,now=Date.now){let files=new Map,there=new Map,lines=new Map,
used=0,waiting=!1,drop=name=>{let p=there.get(name);p&&(Images.Release(p.id),used-=p.size,there.delete(name))},get=name=>{let p=there.get(name);if(p)there.delete(name);else{let file=files.
get(name);if(!file)return null;let id=Images.FromEncoded(Uint8Array.fromBase64(file[2]));if(id==null)return null;p={id,size:file[0]*file[1]*4,ready:!1,from:0,at:0,times:0},used+=p.
size}there.set(name,p);let{status}=Images.State(p.id);return p.ready=status==="loaded",p.failed=status==="failed",p},warm=(p,waited)=>{let t=now();return(!p.ready||!waited&&t-p.at>
100)&&Object.assign(p,{from:t,times:0}),p.at=t,p.ready&&++p.times>2&&t-p.from>=45},stand=(was,to,carried)=>{if(was===to||!was||!(to?.length>3))return was;let x=to[0]+(to[2]-was[2])/
2,y=to[1]+to[3]-was[3];return carried||Math.hypot(x-was[0],y-was[1])<90?[x,y,...was.slice(2)]:was};return{take(l){for(let n in l)files.set(n,l[n])},lose:l=>l.forEach(n=>files.delete(
String(n))),has:name=>files.has(name)||there.has(name),still(name){let p=get(name);return p?.ready?p.id:null},show(who,n,place,carried){n=String(n);let l=lines.get(who)||[];lines.set(
who,l);let fresh=null;l.at(-1)?.[0]===n?l.at(-1)[1]=place:l.push(fresh=[n,place]);for(let j=l.length-2;j>0;j--)(!get(l[j][0])||there.get(l[j][0]).failed)&&l.splice(j,1);l.length>6&&
l.splice(-2,1);let seen=l.map(q=>get(q[0])),i=l.length-1,done=seen.map((p,j)=>!!p&&warm(p,l[j]!==fresh));for(;i>0&&!done[i];)i--;return l.splice(0,i),done[i]&&(l[0][2]=!0),(l.length>
1||!done[i])&&(waiting=!0),l.map(([,was,shown],j)=>{let p=seen[i+j],at=stand(was,place,carried);return p&&[p.id,at,j===0&&shown&&p.ready?1:.01]}).filter(Boolean)},waits(){let is=waiting;
return waiting=!1,is},tidy(){for(let name of[...there.keys()]){if(used<48e6)break;drop(name)}},forget:()=>files.clear(),clear(){files.clear(),lines.clear();for(let name of[...there.
keys()])drop(name)}}}function createSlide(now=Date.now){let way=null,spot=()=>{if(now()-way.since>2*600)return way.to;let t=(now()-way.since)/1e3*(2*Math.PI/.3);return way.to+(way.from-way.to)*(1+t)*Math.
exp(-t)};return{to(wide,like,still){return way?.like!==like||still?way={from:wide,to:wide,like,since:-1/0}:way.to!==wide&&(way={from:spot(),to:wide,like,since:now()}),spot()},get on(){
return!!way&&now()-way.since<600}}}function ride(was,is,x,wide){let c=x+wide/2;if(c<=was.left)return[0,(was.left?c/was.left-1:0)*is.left-wide/2];if(c<was.right)return[(c-was.left)/
(was.right-was.left),-wide/2];let room=was.w-was.right;return[1,(room?(c-was.right)/room:0)*(is.w-is.right)-wide/2]}var NARROW=[480,800],LITTLE=[450,320],DRAGGED=400,USUAL=240,LEAST=136,MOST=640,gave=side=>NARROW.includes(Math.round(side)),least=side=>Math.round(side)===LITTLE[1],chats=(side,window)=>{
if(gave(side))return[];if(side<NARROW[0]&&window-24-LITTLE[0]-NARROW[0]>USUAL)return[];if(side>NARROW[0])return[600];let part=side/LITTLE[1];return part<1?[LITTLE[0]*part,DRAGGED*part]:
[LITTLE[0]]};function createSidebar(){let was=null,wide=null,sure=!0,fits=n=>n!==null&&n>=LEAST&&n<=MOST;return Object.assign(({window,side,drawn,like,bar=null})=>{if(!drawn||window<=
3*USUAL)return was=null,sure=!0,0;if(bar!==null)return wide=bar<LEAST/2?0:fits(Math.round(bar))?Math.round(bar):wide??USUAL,was={window,side,like,sure:!0},sure=!least(side),wide;if(was?.
window===window&&was.side===side&&was.like===like)return was.sure=!0,wide;if(window-24-side<DRAGGED*Math.min(1,side/LITTLE[1])-1)return wide??USUAL;let same=was?.window===window&&was.
like===like,jump=same&&was.sure?Math.round(was.side-side):0,rests=chats(side,window).map(chat=>Math.round(window-24-side-chat)),most=window-24-side-LITTLE[0],likely=(gave(side)?[wide,
0,USUAL]:[0,USUAL,wide]).find(n=>gave(side)?n!==null&&n<=most&&n>=most+LITTLE[0]-600:rests.includes(n)),full=side>=LITTLE[1]&&window-24-side-DRAGGED<(wide||USUAL),rest=full?0:likely??
(least(side)?null:rests[0])??null;return rest===0?wide=0:gave(side)&&likely?wide=likely:wide===null?wide=fits(rest)?rest:USUAL:jump&&jump===-wide?wide=0:!wide&&fits(jump)?wide=jump:
rest===USUAL&&(wide=USUAL),sure=!least(side)&&(likely!==void 0||full||sure&&jump!==0),was={window,side,like,sure:!was||same},wide},{sure:()=>sure})}function createSlots(now=Date.now){let there=new Map;return{news(){for(let[name,late]of there)late||there.set(name,[now(),0])},drew:name=>void there.set(name,null),all(){for(let[name,
late]of there)late&&++late[1]>1&&now()-late[0]>400&&there.delete(name)},has:name=>there.has(name)}}var TIPS=[{id:"github",name:"GitHub Sponsors",short:"Sponsors",url:"https://github.com/sponsors/DumiFlex"},{id:"kofi",name:"Ko-fi",short:"Ko-fi",url:"https://ko-fi.com/dumiflex"},{
id:"paypal",name:"PayPal",short:"PayPal",url:"https://paypal.me/DumiFlex"}],LINKS=[["website","https://mascots.dumiflex.dev/"],["gallery","https://mascots.dumiflex.dev/gallery.html"],
["problem","https://github.com/DumiFlex/pixel-mascots/issues"],["fanMade","https://mascots.dumiflex.dev/fan-made.html"],["creditsAll","https://github.com/DumiFlex/pixel-mascots/blo\
b/main/CREDITS.md"],["impressum","https://wp.dumiflex.dev/impressum"]];var INKS={k:"#33202c",r:"#e8435a",p:"#ff9aa8",d:"#b02840",c:"#fff2dc",s:"#d9c3a4",b:"#6b3f24",g:"#f7c234",y:"#fff0a8",o:"#c98a1b",v:"#c9d3e6"},STAMPS={github:["..kkk..kkk..",".krrr\
kkrrrk.","krpprrrrrrrk","krprrrrrrrrk","krrrrrrrrrdk",".krrrrrrrdk.","..krrrrrdk..","...krrrdk...","....krdk....",".....kk.....","............"],kofi:["...v..v.....","..v..v......",
"...v..v.....","kkkkkkkkk...","kbbbbbbbkkk.","kccccccck.k.","kccrcrcck.k.","kccrrrcckkk.","kcccrcssk...",".kcccssk....","..kkkkk....."],paypal:["...kkkkkk...","..kyygggok..",".kyyg\
gggook.","kyggggggggok","kygoggggogok","kygoggggogok","kyggggggggok","kygoooooogok",".kggggggook.","..kggggook..","...kkkkkk..."],seal:[".....ccccc.....","...cckkkkkcc...","..ckkrr\
rrrkkc..",".ckrrprrrrrrkc.",".ckrprrrrrrrkc.","ckrrgrrgrrgrrkc","ckrrggrgrggrrkc","ckrrgggggggrrkc","ckrrgggggggrdkc","ckrrooooooordkc",".ckrrrrrrrrdkc.",".ckrrrrrrrddkc.","..ckkrr\
dddkkc..","...cckkkkkcc...",".....ccccc....."],heart:[".kk.kk.","krpkrrk","krrrrrk","krrrrrk",".krrrk.","..krk..","...k..."]},sizeOf=id=>[STAMPS[id][0].length,STAMPS[id].length],partsOf=id=>STAMPS[id].
flatMap((row,y)=>[...row.matchAll(/(\w)\1*/g)].map(m=>[m.index,y,m[0].length,INKS[m[1]]]));var NAMES={cave:"Lava cave",rainforest:"Rainforest",spring:"Hot spring",pond:"Village pond",harbour:"Harbour",site:"Building site",clouds:"Above the clouds",street:"Evening street",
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
d as {file}",savedNot:"That didn’t work. Try another folder.",copied:"Copied. Paste it into a chat or a picture.",copiedNot:"That didn’t work. Try Save.",share:"Share"},other={};var say=(k,v={})=>fill(other[k]??WORDS[k]??k,v);var DRAWN={care:".##...##.|####.####|#########|#########|.#######.|..#####..|...###...|....#....",play:".#######.|#########|##.###.##|#...####.|##.###.##|#########|###...###|##....\
.##",friends:"..##.....|.####.##.|.####.###|..##..###|......##.|.####....|######.##|######.##|######.##",book:"####.####|#..###..#|#...#...#|#...#...#|#...#...#|#...#...#|#########",
windows:"#########|#.......#|#########|#.......#|#.......#|#.......#|#########",settings:"...###...|.#.###.#.|.#######.|###...###|###...###|###...###|.#######.|.#.###.#.|...###...",
who:"##....##.|###..###.|########.|#.####.#.|########.|###..###.|.######..",where:"..#####..|.##...##.|.#.....#.|.##...##.|..#####..|...###...|....#....|.#######.",does:".....###.|\
....###..|...###...|..######.|....###..|...###...|..##.....|.#.......",sound:"...#...#.|..##....#|####..#.#|####..#.#|####..#.#|..##....#|...#...#.",progress:"#########|.#######.|.\
#######.|.#######.|..#####..|...###...|....#....|..#####..",app:"#########|#.......#|#########|#.......#|#.......#|#.......#|#########",about:"#########|##.....##|#.#...#.#|#..#.#.\
.#|#...#...#|#.......#|#########",search:".####...|#....#..|#....#..|#....#..|.####...|....##..|.....##.|......##",back:"...##|..##.|.##..|##...|.##..|..##.|...##",go:"##...|.##..|\
..##.|...##|..##.|.##..|##...",down:"##...##|.##.##.|..###..|...#..."},rowsOf=id=>DRAWN[id].split("|");var GLYPHS=Object.keys(DRAWN);var GAP=12,BAR=32,FIELD=56,LINE=34;function createAlbum({shelf,ask,onChange,fields,soon}){let book=null,note={day:"",text:""},name="",to=(...a)=>ask("book",...a),roomFor=(w,h)=>({w:Math.
max(200,w),h:Math.max(160,h-BAR-FIELD-2*GAP)}),noteDown=draw=>{if(!book?.typed)return;let[day,text]=book.typed;book.typed=null,note={day,text},to("write",day,text,draw)},named=()=>{
let text=fields.name.Text().trim();book?.page?.name===void 0||!text||text===name||(name=text,to("rename",text))},done=()=>(noteDown(),named());fields.note.Changed.Connect(text=>{if(!book?.
page?.note||text===note.text)return;let typed=book.typed=[note.day,text];soon(1.2,()=>book?.typed===typed&&noteDown(!0))}),fields.note.FocusChanged.Connect(on=>!on&&noteDown(!0)),fields.
name.FocusChanged.Connect(on=>!on&&named());let leave=()=>{book&&(done(),book=null,to("close"),onChange())};return{get open(){return!!book},leave,show(what,w,h){let room=roomFor(w,
h);book={room:`${room.w} ${room.h}`},to("room",room),to(what),onChange()},lost:()=>book=null,hear(page){if(book){if(!page){book.page&&(book=null);return}Object.assign(book,{page,pressed:null}),
page.note&&(page.note[0]!==note.day||!book.typed&&page.note[1]!==note.text&&!fields.note.Focused())&&(note={day:page.note[0],text:page.note[1]},book.typed=null,fields.note.SetText(
note.text)),page.name!==void 0&&page.name!==name&&!fields.name.Focused()&&fields.name.SetText(name=page.name)}},render({ui:ui2,press,dim,w,h}){let{page}=book,room=roomFor(w,h);book.
room!==`${room.w} ${room.h}`&&(book.room=`${room.w} ${room.h}`,to("room",room));let spot=s=>ui2.box({key:`spot ${s.n} ${s.label}`,role:"button",label:s.label||" ",pin:{left:Math.round(
s.x),top:Math.round(s.y)},w:Math.round(s.w),h:Math.round(s.h),radius:4,cursor:"pointer",hover:"#6ea0ff2e",press:"#6ea0ff5c",...book.pressed===s.n?{fill:"#6ea0ff2e"}:{},onPress(){done(),
book.pressed=s.n,to("press",s.n),onChange()}}),lines=()=>{let[left,top,w2,h2]=page.lines,label=page.note?say("book_note"):say("book_name_edit");return ui2.box({key:"lines",role:"bu\
tton",label,pin:{left,top},w:w2,h:h2,cursor:"text",onPress:()=>(page.note?fields.note:fields.name).Focus()})},leaf=()=>ui2.box({key:"page",w:page.w,h:page.h,shrink:!1},[...shelf.show(
"page",page.picture,[page.w,page.h]).map(([image,[a,b],opacity])=>ui2.image({key:nameOf(image,opacity),...AT_ONCE,image,label:say("book"),w:a,h:b,fit:"fill",opacity,pin:{left:(page.
w-a)/2,top:(page.h-b)/2}})),...page.lines?[lines()]:[],...page.spots.map(spot)]),step=(key,sign,label,by)=>press(key,sign,()=>(done(),to("step",by)),{w:32,px:0,label,help:label}),field=page?.
note?ui2.field({key:"note",editor:fields.note,placeholder:say("book_note"),label:say("book_note"),w:"full",h:FIELD,multiline:!0,onSubmit:()=>noteDown(!0)}):page?.name!==void 0&&ui2.
field({key:"name",editor:fields.name,placeholder:say("book_name_edit"),label:say("book_name_edit"),w:"full",h:LINE,onSubmit:named});return ui2.col({key:"book",w:"full",grow:1,minH:0,
pad:16,gap:GAP},[ui2.col({key:"leaf",w:"full",grow:1,minH:0,align:"center",justify:"center"},[page?.nobody?dim(say("keepNobody")):page?leaf():dim("One moment")]),ui2.row({key:"bar",
w:"full",h:BAR,gap:8,align:"center",shrink:!1},[press("book-close",say("book_close"),leave),...page?.turns?.[0]?[step("book-back","‹",say("book_back"),-1)]:[],...page?.turns?.[1]?
[step("book-on","›",say("book_on"),1)]:[],ui2.col({grow:1,minW:0},[dim(page?.says||" ",{maxLines:2})])]),...field?[field]:[]])}}}var AWAY="Nobody is out, and nothing runs. /mascots brings you back here.",UPDATES="You update it in the settings of OpenCode, under Extensions.",LOOKS="OpenCode looks once a day b\
y itself. This is only about whether they tell you.",PAD=16,STAGE=184,ROOM=1420,CELL=2,LOW=7*CELL,INK="#17132b",VIEW=160,TABS=["care","looks","finds"],RACKS=["mine","head","neck","\
hand","full","colours","backs"],KINDS=["games","cosy","pranks","yours"],GROWS={small:.5,compact:.75,medium:1,large:1.5,huge:2},PUTS={wear:"put",colours:"colour",backs:"back"},STOPS={
foods:"Not now",backs:say("backStop")},NAMES2={care:"Care",looks:"Outfits",finds:"Finds",games:"Games",cosy:"Cosy",pranks:"Pranks",yours:"Your own"},GROUPS=["who","where","does","s\
ound","progress","app","about"],CLEAR={group:"",more:!1,help:"",list:"",naming:!1,hush:!1,sure:"",trying:null,page:0},PLACES=[["box","Message box"],["beside","Beside the message bo\
x"],["ceiling","Under the title"]];function createPanel({ui:ui2,shelf,ask,onChange,quick,menu:tray,update,notes,open:visit,fields,soon}){let pulled=null,across=440,high=600,open=!1,
sliding=null,dragged=!1,menu=null,runs=null,onStage=null,wear=null,none=new Set,sizes=new Map,broad=1200,album=createAlbum({shelf,ask,onChange,fields,soon}),missing=new Set,see={pet:"",
tab:"care",rack:"head",kind:"",finds:"secrets",cue:null,fold:"",every:!1,want:"",...CLEAR};fields.want.Changed.Connect(text=>text!==see.want&&look({want:text}));let look=change=>{Object.
assign(see,change),onChange()},shut=()=>{open=!1,album.leave(),onChange()},toSettings=(group="")=>{see.tab!=="settings"&&fields.want.SetText(see.want=""),look({...CLEAR,tab:"settin\
gs",group})},toBook=what=>album.show(what,across-2*PAD,high-2*PAD),act=(what,opts)=>look({cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),show=(play,...a)=>{if(ask(...a),broad-across<ROOM)
shut();else if(play)return act(...play);onChange()},dark=!0,p=null,say2=(text,more)=>ui2.text(String(text),{size:13,lineHeight:18,color:"text-strong",wrap:!0,...more}),dim=(text,more)=>say2(
text,{size:12,lineHeight:17,color:"text-base",...more}),col=(children,more)=>ui2.col({gap:8,w:"full",...more},children.filter(Boolean)),row=(children,more)=>ui2.row({gap:8,align:"c\
enter",...more},children.filter(Boolean)),has=name=>sizes.has(name)?!0:(none.has(name)||missing.add(name),!1),drawn=(name,f)=>has(name)?(name=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}\
:${name}`,shelf.has(name)?shelf.still(name):(missing.add(name),null)):null,fitOf=(name,w,h)=>{if(!has(name))return 1/0;let f=Math.min(w/sizes.get(name)[0],h/sizes.get(name)[1]);return f<
1?f:Math.floor(f*2)/2},pic=(name,w,h,k=0,align="end")=>{let inside=null;if(has(name)){let[a,b]=sizes.get(name),f=Math.min(k||1/0,fitOf(name,w,h)),image=drawn(name,f);image!=null&&(inside=
ui2.image({image,w:a*f,h:b*f,fit:"fill"}))}return ui2.box({w,h,align,justify:"center",shrink:!1},inside?[inside]:[])},portrait=(where,name,w,h,sit=1)=>{let n=name,size=null;if(has(
name)){let f=fitOf(name,w,h);size=sizes.get(name).map(v=>v*f),n=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}:${name}`,shelf.has(n)||missing.add(n)}let l=none.has(name)?[]:shelf.show(
where,n,size);return ui2.box({w,h,shrink:!1},l.map(([image,[a,b],opacity])=>ui2.image({key:nameOf(image,opacity),...AT_ONCE,image,w:a,h:b,fit:"fill",opacity,pin:{left:(w-a)/2,top:(h-
b)*sit}})))},pixels=(text,k,colour,edge="-",more)=>{let name=`text ${colour} ${edge} ${text}`,image=drawn(name,k),[w,h]=sizes.get(name)||[];return image!=null?ui2.image({image,w:w*
k,h:h*k,fit:"fill",label:text,...more}):say2(text,{weight:"bold",color:colour,...more})},named=(where,text,k,colour,edge="-")=>{let name=`text ${colour} ${edge} ${text}`;if(!has(name))
return pixels(text,k,colour,edge);let[w,h]=sizes.get(name).map(v=>v*k),n=`${Math.ceil(k*2)}:${name}`;return shelf.has(n)||missing.add(n),ui2.box({w,h,shrink:!1,label:text},shelf.show(
where,n,[w,h]).map(([image,[a,b],opacity])=>ui2.image({key:nameOf(image,opacity),...AT_ONCE,image,w:a,h:b,fit:"fill",opacity,pin:{left:0,top:0}})))},heading=text=>pixels(text,1.5,dark?
"#f2f2f2":"#1c1c1c"),coin=()=>{let image=drawn("coin",1.5);return image!=null?ui2.image({image,w:13.5,h:13.5,fit:"fill"}):ui2.box({w:13.5,h:13.5})},price=n=>row([coin(),say2(n,{weight:"\
semibold"})],{gap:5}),stamped=(id,k,more)=>{let[w,h]=sizeOf(id);return ui2.box({key:id,w:w*k,h:h*k,shrink:!1,...more},partsOf(id).map(([a,b,n,fill2])=>ui2.box({key:`${a} ${b}`,pin:{
left:a*k,top:b*k},w:n*k,h:k,fill:fill2})))},seal=(pin={right:4,top:4})=>stamped("seal",2,{pin}),tip=()=>row([stamped("heart",2),say2(say("sealedTip"),{weight:"semibold"})],{gap:5}),
costs=x=>x.sealed?say("sealed"):`${x.price} coins`,press=(key,text,run,{variant="soft",children,...more}={})=>ui2.row({key,role:"button",label:text,h:32,px:variant==="link"?8:12,...variant===
"link"?{mr:-8}:{},gap:6,align:"center",justify:"center",shrink:!1,radius:4,cursor:"pointer",...variant==="primary"?{fill:"accent",hover:"accent-hover"}:variant==="link"||variant===
"bare"?{hover:"surface-hover"}:{fill:"surface-1",hover:"surface-3",press:"surface-press"},onPress:run,...more},children||[say2(text,{noWrap:!0,weight:variant==="soft"?"regular":"me\
dium",color:variant==="primary"?"#ffffff":variant==="link"?"accent":"text-strong"})]),kinds=(id,list,now,pick)=>ui2.col({key:`kinds ${id}`,w:"full",shrink:!1},[ui2.box({key:"line",
pin:{left:0,right:0,bottom:0},h:1,fill:"border-weak"}),ui2.row({key:"tabs",wrap:!0,w:"full"},list.map(([k,name])=>ui2.col({key:`${id}-${k}`,role:"tab",label:name,h:32,mr:12,justify:"\
between",shrink:!1,cursor:"pointer",onPress:()=>pick(k)},[ui2.box({h:30,align:"center"},[say2(name,{noWrap:!0,color:k===now?"text-strong":"text-base",weight:k===now?"medium":"regul\
ar"})]),ui2.box({w:"full",h:2,...k===now?{fill:"accent"}:{}})])))]),answers=(id,list,now,pick)=>ui2.row({key:`answers ${id}`,w:"full",radius:4,fill:"surface-1"},list.map(([k,name])=>ui2.
box({key:`${id}-${k}`,role:"button",label:name,h:32,px:6,grow:1,align:"center",justify:"center",radius:4,cursor:"pointer",...k===now?{fill:"accent-subtle",border:"accent"}:{hover:"\
surface-2",press:"surface-press"},onPress:()=>pick(k)},[say2(name,{noWrap:!0,weight:k===now?"medium":"regular"})]))),cards=(list,most)=>{let n=across<400?most-1:most,wide=Math.floor(
(across-2*PAD-8*(n-1))/n);return ui2.row({wrap:!0,gap:8,w:"full"},list.map(f=>f(wide)))},card=(key,label,onPress,children,{wide,h,on,rare}={})=>ui2.col({key,role:"button",label,w:wide,
h,px:4,pt:8,pb:8,gap:4,align:"center",justify:"end",radius:4,clip:!0,cursor:"pointer",fill:on?"accent-subtle":"surface-1",hover:on?"surface-3":"surface-2",press:"surface-press",border:on?
"accent":"border-weak",borderWidth:on?2:1,onPress},[...children.filter(Boolean),ui2.box({key:"edge",pin:{left:0,right:0,bottom:0},h:3,fill:rare||(on?"accent":"border-weak")})]),small=text=>say2(
text,{size:12,lineHeight:16,textAlign:"center",maxLines:2,w:"full"}),bar=(part2,w,colour="accent")=>ui2.box({w,h:6,fill:"surface-2"},[ui2.box({w:Math.max(0,Math.round((typeof w=="n\
umber"?w:across-120)*Math.min(1,part2))),h:6,fill:colour})]),looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,PAW=["..##.##..","..##.##..","##.....##","##.###.##","..#####..",
".#######.",".#######.","..##.##.."],ICON={close:["#.....#",".#...#.","..#.#..","...#...","..#.#..",".#...#.","#.....#"],sound:["...#...","..##..#","####.#.","####.#.","####.#.",".\
.##..#","...#..."],mute:["...#....","..##....","####.#.#","####..#.","####.#.#","..##....","...#...."],sun:["...#...",".#...#.","..###..","#.###.#","..###..",".#...#.","...#..."],book:[
".##.##.","#..#..#","#..#..#","#..#..#","#..#..#","###.###","...#..."],moon:["..###..",".##....","##.....","##.....","##....#",".#####.","..###.."]},rowsAt=name=>ICON[name]||rowsOf(
name),dots=(lines,fill2,at=0)=>lines.flatMap((l,y)=>[...l].map((c,x)=>c==="#"&&ui2.box({key:`${x} ${y}`,pin:{left:at+x*2,top:at+y*2},w:2,h:2,fill:fill2})).filter(Boolean)),icon=(key,name,label,run,lit)=>ui2.
box({key,role:"button",label,help:label,w:32,h:32,radius:4,fill:lit?"#ffc04d":`${INK}b0`,hover:lit?"#ffd27d":INK,cursor:"pointer",onPress:run},dots(rowsAt(name),lit?INK:"#ffffff",16-
rowsAt(name).length)),sign=(name,w=24)=>{let l=rowsOf(name);return ui2.box({w,h:20,align:"center",justify:"center",shrink:!1},[ui2.box({w:l[0].length*2,h:l.length*2,shrink:!1},dots(
l,"text-base"))])},hair=key=>ui2.box({key,w:"full",h:1,fill:"border-weak",shrink:!1}),way=(key,icon2,name,sub,run,open2=null)=>ui2.row({key,role:"button",label:name,w:"full",py:9,gap:12,
align:"center",shrink:!1,cursor:"pointer",hover:"surface-1",press:"surface-press",onPress:run},[...icon2?[sign(icon2)]:[],ui2.col({grow:1,minW:0,gap:1},[say2(name,{weight:"medium"}),
dim(sub,{maxLines:1})]),sign(open2?"down":"go")]),lined=(list,gap)=>ui2.col({w:"full",gap,shrink:!1},list.filter(Boolean).flatMap((x,i)=>i?[hair(`line ${i}`),x]:[x])),cross=(key,label,run,more)=>press(
key,label,run,{w:28,h:28,px:0,variant:"bare",help:label,children:[ui2.box({w:14,h:14,shrink:!1},dots(ICON.close,"text-base"))],...more}),count=n=>ui2.box({key:"count",pin:{right:-4,
top:-4},minW:16,h:16,px:4,radius:8,fill:"#d9333f",align:"center",justify:"center"},[ui2.text(n>9?"9+":String(n),{size:11,lineHeight:16,color:"#ffffff",weight:"semibold",noWrap:!0})]),
landOf=()=>{let[w,h]=[Math.ceil(across/CELL),Math.ceil(STAGE/CELL)];return[`land ${tryingOf()?.scene||p?.scene||"meadow"} ${w} ${h} ${dark?"dark":"light"}`,w,h]},stage=()=>{let[land,
w,h]=landOf(),rests=!!menu?.hushed,l=[ui2.box({key:"sky",pin:{left:0,top:0},w:across,h:STAGE,fill:dark?"#251f49":"#a3d0ef"})];if(none.has(land)||l.push(ui2.box({key:"land",pin:{left:0,
top:0}},[portrait("land",land,w*CELL,h*CELL)])),p&&onStage){let[n,...place]=onStage,k=CELL,poses=shelf.show("actor",n,place);poses.length&&l.push(ui2.box({key:"shadow",pin:{left:across/
2-18,top:STAGE-LOW-4},w:36,h:4,fill:"#00000033"}),...poses.map(([image,[W,H,fx,fy],opacity])=>ui2.image({key:`actor ${nameOf(image,opacity)}`,...AT_ONCE,image,pin:{left:Math.round(
across/2-fx*k),top:STAGE-LOW-fy*k},w:W*k,h:H*k,fit:"fill",opacity})),ui2.box({key:"tap",role:"button",label:`Say hello to ${p.name}`,pin:{left:across/2-48,top:STAGE-LOW-128},w:96,h:128,
cursor:"pointer",onPress:()=>(ask("tap"),ask("hello",p.id))}))}return l.push(ui2.col({key:"plate",pin:{left:PAD,top:12},gap:5},p?[named("name",p.name,2,"#ffffff",INK),ui2.box({w:108,
h:8,fill:`${INK}99`},[ui2.box({w:Math.round(108*(p.part||0)),h:6,fill:"#ffc04d"})]),p.level&&ui2.row([ui2.box({px:6,pt:3,pb:2,radius:4,fill:`${INK}d9`},[named("level",`Level ${p.level}`,
1.5,"#ffffff")])])].filter(Boolean):[pixels("Who moves in first?",2,"#ffffff",INK)]),ui2.row({key:"tools",pin:{right:12,top:12},gap:6,align:"center"},[menu&&p&&ui2.row({h:32,px:10,
gap:7,align:"center",radius:4,fill:`${INK}b0`,label:`${menu.coins} coins`},[coin(),pixels(menu.coins,1.5,"#ffffff")]),menu?.book&&p&&ui2.box({key:"book",w:32,h:32},[icon("open","bo\
ok",menu.book.news?`${say("book_open")}, ${menu.book.news} ${say("book_new")}`:say("book_open"),()=>toBook("open")),...menu.book.news?[count(menu.book.news)]:[]]),menu&&p&&icon("mo\
on",rests?"moon":"sun",say(rests?"unhush":"hush"),()=>rests?ask("hush",0):look({hush:!see.hush}),rests),menu&&p&&icon("sound",menu.settings.sound?"sound":"mute",menu.settings.sound?
"Turn sounds off":"Turn sounds on",()=>ask("set",{sound:!menu.settings.sound})),menu&&p&&menu.settings.on&&icon("gear","settings",say("settings"),()=>toSettings()),icon("close","cl\
ose","Close",shut)].filter(Boolean))),ui2.box({key:"stage",w:across,h:STAGE,clip:!0,shrink:!1},l)},who=()=>ui2.row({key:"who",px:PAD,pt:10,gap:6,align:"end",shrink:!1,wrap:!0},[...menu.
pets.map(x=>ui2.box({key:x.id,role:"button",label:x.name,h:50,w:50,align:"center",justify:"center",cursor:"pointer",radius:4,clip:!0,hover:x===p?"surface-3":"surface-1",press:"surf\
ace-press",...x===p?{fill:"accent-subtle"}:{},onPress:()=>look({pet:x.id,trying:null,page:0})},[portrait(`row ${x.id}`,looksOf(x),44,42),x===p&&ui2.box({key:"edge",pin:{left:0,right:0,
bottom:0},h:3,fill:"accent"})].filter(Boolean))),...menu.others.length&&menu.settings.on?[press("more","+",()=>toSettings("who"),{w:34,h:50,px:0,fill:void 0,hover:"surface-1"})]:[]]),
toUpdate=()=>(shut(),update()),link=(key,text,run)=>ui2.box({key,role:"link",label:text,cursor:"pointer",shrink:!1,onPress:run},[say2(text,{color:"accent",noWrap:!0})]),fresh=()=>ui2.
row({key:"newer",w:across,pl:PAD,pr:8,py:8,gap:8,align:"center",shrink:!1,fill:"accent-subtle"},[ui2.col({grow:1,minW:0,gap:1,align:"start"},[say2(say("newerNew"),{weight:"semibold",
noWrap:!0}),link("notes",say("whatsNew"),notes)]),press("update",say("update"),toUpdate,{h:28,variant:"primary",help:UPDATES}),cross("hide",say("dismiss"),()=>ask("dismiss"))]),tabName=(id,on)=>pixels(
NAMES2[id],1.5,on?dark?"#ffffff":"#111111":dark?"#a0a0a0":"#6a6a6a"),tabs=()=>ui2.col({key:"tabs",w:across,shrink:!1,pt:10},[ui2.row({px:PAD-8,gap:2},TABS.map(id=>ui2.col({key:id,role:"\
tab",label:NAMES2[id],cursor:"pointer",gap:5,px:8,pt:6,hover:"surface-1",press:"surface-press",onPress:()=>look({...CLEAR,tab:id})},[tabName(id,see.tab===id),ui2.box({w:"full",h:3,
fill:see.tab===id?"accent":"bg-base"})]))),ui2.box({w:"full",h:1,fill:"border-weak"})]),tryOn=(type,x)=>look({trying:see.trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),tryingOf=()=>p?.
foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&(x.price||x.sealed)):null,offer=x=>ui2.row({key:"offer",px:PAD,py:12,gap:8,align:"center",shrink:!1,fill:"\
surface-1",border:"border-weak"},[ui2.col({grow:1,minW:0},[say2(x.name,{weight:"semibold"}),dim(x.about)]),press("not-now",STOPS[see.trying.type]||"Take off",()=>look({trying:null}),
{fill:"surface-2",hover:"surface-3"}),x.sealed?press("letter",say("sealedGo"),()=>toSettings("about"),{variant:"primary"}):x.price>menu.coins?dim(`${x.price-menu.coins} ${x.price-menu.
coins===1?"coin":"coins"} short`):press("buy",`Buy for ${x.price} coins`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(PUTS[type],p.id,x.id),see.trying=null,
type!=="foods"?act("party"):onChange()},{variant:"primary",children:[say2("Buy",{color:"#ffffff",weight:"medium"}),coin(),say2(x.price,{color:"#ffffff",weight:"semibold"})]})]),HOWS=[
30,60,"tomorrow",!0],quiet=()=>ui2.box({key:"quiet",px:PAD,pt:10,w:"full",shrink:!1},[answers("hush",HOWS.map(x=>[x,say(`hush_${x===!0?"on":x}`)]),null,x=>(ask("hush",x),look({hush:!1})))]),
undone=()=>ui2.row({key:"undo",pl:PAD,pr:8,py:6,gap:8,align:"center",w:"full",shrink:!1,fill:"accent-subtle"},[say2(menu.undo,{grow:1,minW:0}),press("undo",say("undo"),()=>ask("und\
o"),{h:28,fill:"surface-2"})]),part=(list,most)=>{let n=Math.ceil(list.length/most),at=Math.min(see.page,n-1);return[list.slice(at*most,(at+1)*most),n>1&&kinds("page",Array.from({length:n},
(_,i)=>[i,`${i*most+1} to ${Math.min(list.length,(i+1)*most)}`]),at,i=>look({page:i}))]},some=l=>`${l.slice(0,2).join(", ")}${l.length>2?`, ${l.length-2} more`:""}`,care=()=>{let list=KINDS.
filter(k=>menu.scenes.some(s=>s[2]===k)),kind=list.includes(see.kind)?see.kind:list[0],there=p.foods.filter(f=>!f.price&&f.left),foods=see.every?p.foods:there,plays=[["fetch","Brin\
g me something",()=>show(null,"fetch",p.id)],["trick","Show a trick",()=>show(["moment"],"trick",p.id)],...p.acts.map(([id,name,play])=>[`act-${id}`,name,()=>show([play],"act",p.id,
id)]),["ball",say(menu.ball?"ballAway":"playBall"),()=>show(menu.ball?null:["kick"],"ball",p.id)]],folds=[["with","care",`With ${p.name}`,some(plays.map(x=>x[1])),()=>[row(plays.map(
x=>press(...x)),{wrap:!0}),dim(p.mood)]],list.length>0&&["all","friends","All together",list.map(k=>NAMES2[k]).join(", "),()=>[kinds("kind",list.map(k=>[k,NAMES2[k]]),kind,k=>look(
{kind:k})),row([...menu.scenes.filter(s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show(null,"scene",id,p.id))),press("any","Surprise me",()=>show(null,"scene",menu.
scenes[Math.floor(Math.random()*menu.scenes.length)][0],p.id))],{wrap:!0})]],menu.book&&["book","book",say("book"),some([say("book_open"),say("keepNow")]),()=>[row([press("book-ope\
n",say("book_open"),()=>toBook("open")),press("keep",say("keepNow"),()=>toBook("keep"))],{wrap:!0})]]].filter(Boolean);return[col([row([heading("Snacks"),menu.pets.length>1&&press(
"feed-all",say("feedAll"),()=>show(null,"feedAll"),{variant:"link",h:24})],{justify:"between",w:"full"}),foods.length&&cards(foods.map(f=>wide=>card(`food-${f.id}`,f.price?`${f.name}\
, ${f.price} coins`:`${f.name}, ${f.left} left`,()=>{if(f.price)return tryOn("foods",f);f.left&&show(f.play,"feed",p.id,f.id)},[pic(`thing ${p.id} ${f.id}`,40,48,0,"center"),small(
f.name),f.price?price(f.price):ui2.box({key:"left",pin:{right:8,top:6}},[dim(f.left)])],{wide,h:106,rare:f.rare,on:see.trying?.id===f.id})),4),row([dim(there.length?"Finished answe\
rs earn more":say("snacksOut"),{grow:1,minW:0}),p.foods.length>there.length&&press("every",see.every?say("snacksFew"):say("snacksAll",{n:p.foods.length}),()=>look({every:!see.every,
trying:null}),{variant:"link",h:24})],{justify:"between",w:"full"})]),lined(folds.map(([id,icon2,name,sub,inside])=>{let open2=see.fold===id;return ui2.col({key:`fold ${id}`,w:"ful\
l",shrink:!1},[way(`fold-${id}`,icon2,name,sub,()=>look({fold:open2?"":id}),open2),...open2?[col(inside(),{pb:12,gap:10})]:[]])}),0)]},views=list=>cards(list.map(x=>wide=>card(`bac\
ks-${x.id}`,x.price||x.sealed?`${say("backLook",{name:x.name})}, ${costs(x)}`:x.name,()=>{if(x.price||x.sealed)return tryOn("backs",x);ask("back",p.id,x.id),look({trying:null})},[ui2.
box({key:"view",pin:{left:0,right:0,top:0},h:76,clip:!0,align:"center"},[pic(`land ${x.scene} ${VIEW} 76 light`,VIEW,76,1)]),ui2.row({key:"name",h:20,gap:7,align:"center"},[small(x.
name),x.sealed?tip():x.price&&price(x.price)].filter(Boolean)),x.sealed&&seal({left:Math.round(wide/2)-15,top:42})],{wide,h:108,rare:x.rare,on:see.trying?see.trying.id===x.id:!!x.on})),
3),beside=(key,name,help,right)=>ui2.row({key,justify:"between",align:"center",gap:12,w:"full",shrink:!1},[ui2.col({grow:1,minW:0,gap:2},[say2(name,{weight:"medium"}),...help?[dim(
help)]:[]]),right]),mine=()=>{let daily=p.id in menu.settings.daily;return[dim(say("looksHelp")),row([p.mine.some(x=>x.on)?dim(say("looksKept")):press("look-keep",say("looksKeep"),
()=>ask("keepLook",p.id),{variant:"primary"}),press("look-deal",say("surprise"),()=>(ask("dealLook",p.id),act("tap")))],{wrap:!0}),p.mine.length&&cards(p.mine.map((x,n)=>wide=>card(
`look-${n}`,x.name,()=>x.gone||(ask("putLook",p.id,n),act("tap")),[x.scene&&ui2.box({key:"view",pin:{left:0,right:0,top:0},h:96,clip:!0,align:"center"},[pic(`land ${x.scene} ${VIEW}\
 96 light`,VIEW,96,1)]),pic(`wear ${p.id} ${x.wear} ${x.colour}`,wide-24,80),small(x.name),cross(`look-drop-${n}`,say("looksDrop",{name:x.name}),()=>ask("dropLook",p.id,n,x.name),{
pin:{right:4,top:4},w:24,h:24,fill:"bg-base"})],{wide,h:136,on:x.on})),3),beside("daily",say("looksDaily"),say("looksDailyHelp"),ui2.switch({checked:daily,label:say("looksDaily"),onChange:()=>ask(
"daily",p.id,!daily)}))]},looks=()=>{let racks=RACKS.filter(k2=>k2==="mine"||p[k2]?.length||p.wear.some(x=>x.rack===k2)),rack=racks.includes(see.rack)?see.rack:"head",tabs2=kinds("\
rack",racks.map(r=>[r,r==="mine"?say("looksMine"):p.racks[r]||say(r)]),rack,r=>look({rack:r,trying:null,page:0}));if(rack==="mine")return[tabs2,...mine()];let type=p[rack]?rack:"we\
ar",[list,more]=part(p[rack]||p.wear.filter(x=>x.rack===rack),16),nameOf2=x=>type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,k=Math.min(...list.
map(x=>fitOf(nameOf2(x),88,76)));return[tabs2,dim(rack==="backs"?say("backHelp"):menu.settings.unlocked?"A hat, a scarf and more can go together.":"Click something to try it on. Yo\
u pay only to keep it."),rack==="backs"?views(list):cards(list.map(x=>wide=>card(`${type}-${x.id}`,x.price||x.sealed?`Try on ${x.name}, ${costs(x)}`:x.name,()=>{if(x.price||x.sealed)
return tryOn(type,x);ask(PUTS[type],p.id,x.id),look({trying:null})},[pic(nameOf2(x),88,82,Number.isFinite(k)?k:0,"center"),small(x.name),x.sealed?tip():x.price?price(x.price):dim(x.
on?"Wears it":"Yours"),x.sealed&&seal()],{wide,h:146,rare:x.rare,on:see.trying?see.trying.id===x.id:!!x.on})),4),more]},friends=()=>{let{board}=menu,who2=board.who.find(x=>x.id===(see.
friend?.[0]===p.id&&see.friend[1]))||board.who.find(x=>x.id===p.id)||board.who[0],k=1.5,[w,h]=board.size.map(v=>v*k);return[dim(board.help,{w:"full"}),ui2.col({key:"board",w:"full",
align:"center",shrink:!1},[ui2.box({w,h,shrink:!1},[pic(board.name+who2.id,w,h,k),...board.photos.map(q=>ui2.box({key:`friend-${q.id}`,role:"button",label:board.who.find(x=>x.id===
q.id).name,pin:{left:q.x*k,top:q.y*k},w:board.photo[0]*k,h:board.photo[1]*k,cursor:"pointer",onPress:()=>look({friend:[p.id,q.id]})}))])]),say2(who2.name,{size:16,weight:"semibold"}),
...who2.notes.length?[]:[dim(who2.alone,{w:"full"})],...who2.notes.map(n=>ui2.row({key:`note-${n.id}`,w:"full",gap:0,shrink:!1},[ui2.box({w:4,fill:n.ink}),ui2.col({grow:1,minW:0,gap:2,
px:12,py:8,fill:"surface-1"},[say2(`${n.name}: ${n.word}`,{weight:"semibold"}),...n.why.map(x=>dim(x))])]))]},finds=()=>{let found=p.secrets.filter(x=>x.found).length,got=p.badges.
filter(x=>x.got).length,kind=see.finds==="board"&&!menu.board?"secrets":see.finds,[have,all]=kind==="secrets"?[found,p.secrets.length]:[got,p.badges.length],item=(key,left,name,more2,right)=>col(
[ui2.row({gap:12,align:"center",w:"full",py:8},[left,ui2.col({grow:1,minW:0,gap:2},[say2(name,{weight:"semibold"}),...more2]),...right?[right]:[]]),ui2.box({w:"full",h:1,fill:"bord\
er-weak"})],{key,gap:0}),[list,more]=part(kind==="secrets"?[...p.secrets].sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/
b.of-a.n/a.of),12),unknown=()=>ui2.box({w:48,h:44,align:"center",justify:"center",fill:"surface-1",radius:4,shrink:!1},[pixels("?",1.5,"#8a8a8a")]),tabs2=kinds("finds",[["secrets",
`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.badges.length}`],...menu.board?[["board",menu.board.title]]:[]],kind,k=>look({finds:k,page:0}));return kind===
"board"?[tabs2,...friends()]:[tabs2,row([bar(have/all,across-2*PAD-84),dim(have<all?`${all-have} to go`:"All found")],{gap:12}),dim(kind==="secrets"?"They happen by themselves, or \
when you do something clever. The switch says whether one may play by itself.":"Every one is a medal. Most start in bronze and go on to silver and gold.",{w:"full"}),col(kind==="se\
crets"?list.map(x=>x.found?item(x.id,pic(x.drawn?`play ${p.id} ${x.id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,48,48),x.name,[dim(x.hint)],ui2.col({align:"end",gap:4,shrink:!1},
[...x.always?[]:[press("play","Play",()=>show(x.drawn?[x.id,{wear:x.wear}]:null,"secret",p.id,x.id),{variant:"link",h:20})],row([dim("By itself"),ui2.switch({checked:!x.off,label:`${x.
name} by itself`,onChange:()=>ask("mute",p.id,x.id,!x.off)})])])):item(x.id,unknown(),x.hint,[dim(x.level?`Not found yet, from level ${x.level}`:"Not found yet")])):list.map(a=>item(
a.id,pic(`badge ${p.id} ${a.id} ${a.metal||"none"}`,60,60),a.name,[dim(a.how),...!a.done&&a.of>1?[bar(a.n/a.of,160)]:[]],dim(a.done?a.done:a.of>1?`${a.n} of ${a.of}`:""))),{gap:0}),
more]},settings=()=>{let v=menu.settings,set=(k,x)=>ask("set",{[k]:x}),line=(name,help,draw)=>({name,help,text:`${name} ${help||""}`.toLowerCase(),draw}),rare=x=>({...x,rare:!0}),asked=(name,help)=>ui2.
col({grow:1,minW:0,gap:2},[ui2.row({align:"center",gap:4,minH:24},[say2(name,{weight:"medium"}),...help?[press(`help ${name}`,"?",()=>look({help:see.help===name?"":name}),{w:24,h:24,
px:0,variant:"bare",label:say("helpOf",{name})})]:[]]),...help&&see.help===name?[dim(help)]:[]]),aside=(key,name,help,right)=>line(name,help,()=>ui2.row({key,justify:"between",align:"\
center",gap:12,w:"full",shrink:!1},[asked(name,help),right()])),choice=(k,name,wordOf=x=>say(`${k}_${x}`),help)=>line(name,help,()=>{let list=menu.choices[k].map(x=>[x,wordOf(x)]),
open2=see.list===k,bar2=()=>answers(k,list,v[k],x=>(set(k,x),look({list:""})));return list.length<4?col([asked(name,help),bar2()],{key:k}):col([ui2.row({justify:"between",align:"ce\
nter",gap:12,w:"full"},[asked(name,help),press(`list ${k}`,wordOf(v[k]),()=>look({list:open2?"":k}),{label:`${name}: ${wordOf(v[k])}`,children:[say2(wordOf(v[k]),{noWrap:!0}),sign(
"down",14)]})]),open2&&bar2()],{key:k})}),minutes=x=>x?say("min",{n:x}):say("never"),slide=(k,name,help)=>{let now2=pulled?.k===k?pulled.n:v[k];return aside(k,name,help,()=>ui2.row(
{align:"center",gap:12,shrink:!1},[ui2.slider({w:140,value:now2,min:0,max:menu.most[k],step:1,help:name,onChange:e=>{let n=Math.round(e.numberValue);pulled={k,n,held:!e.committed},
e.committed&&set(k,n),onChange()}}),say2(now2,{w:18,textAlign:"end"})]))},loudness=()=>{let now2=sliding??(v.sound?v.volume:0);return aside("volume",say("sound"),"How loud all of t\
hem are. All the way down is off, and in quiet mode they make no sound.",()=>ui2.row({align:"center",gap:12,shrink:!1},[ui2.slider({w:140,value:now2,min:0,max:10,step:1,help:say("s\
ound"),onChange:e=>{let n=Math.round(e.numberValue);sliding=n,dragged=!e.committed,e.committed&&ask("set",n?{volume:n,sound:!0}:{sound:!1}),onChange()}}),say2(now2,{w:18,textAlign:"\
end"})]))},tick=(k,name,help)=>aside(k,name,help,()=>ui2.switch({checked:!!v[k],label:name,onChange:()=>set(k,!v[k])})),place=(id,name)=>{let on=v.places.includes(id),l=on?v.places.
filter(x=>x!==id):[...v.places,id];return ui2.row({key:`at-${id}`,justify:"between",align:"center",w:"full",h:28},[say2(name),ui2.switch({checked:on,label:name,disabled:!l.length,...l.
length?{}:{help:say("lastPlace")},onChange:()=>l.length&&set("places",l)})])},free=x=>menu.pets.includes(x)||x.met||v.unlocked,everybody=()=>cards(menu.all.map(id=>wide=>{let here=menu.
pets.find(x2=>x2.id===id),x=here||menu.others.find(q=>q.id===id);return card(`who-${id}`,here?`${x.name} is here`:`Let ${x.name} in`,()=>{free(x)?here?menu.pets.length<2?set("on",!1):
set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.pets,id]):ask("choose",id)},[pic(looksOf(x),72,60),small(x.name),here?dim("Here"):free(x)?dim("Out"):menu.roomPrice?price(menu.
roomPrice):dim("Can move in")],{wide,h:118,on:!!here})}),4),out=l=>l.length===v.pets.length&&l.every(id=>v.pets.includes(id)),all=v.groups.map(g=>({...g,pets:g.pets.filter(id=>menu.
met.includes(id))})).filter(g=>g.pets.length),now=all.find(g=>out(g.pets)),keepGroup=()=>{let name=fields.group.Text().trim().slice(0,20);name&&ask("group",name),fields.group.SetText(
""),look({naming:!1})},groupsOf=()=>menu.met.length>1&&col([row([...[{name:say("groupAll"),pets:menu.met},...all].map((g,n)=>press(`group-${n}`,g.name,()=>set("pets",[...v.pets.filter(
id=>g.pets.includes(id)),...g.pets.filter(id=>!v.pets.includes(id))]),out(g.pets)?{fill:"accent-subtle",border:"accent"}:{})),now?press("group-drop",say("groupDrop",{name:now.name}),
()=>ask("dropGroup",now.name),{variant:"bare"}):!out(menu.met)&&all.length<8&&press("group-keep",say("groupKeep"),()=>look({naming:!see.naming}),{variant:"bare"})],{wrap:!0}),see.naming&&
ui2.field({key:"group-name",editor:fields.group,placeholder:say("groupName"),label:say("groupName"),w:"full",h:32,onSubmit:keepGroup})]),sizes2=()=>cards(menu.choices.size.map(x=>wide=>card(
`size-${x}`,say(`size_${x}`),()=>set("size",x),[pic(looksOf(p),wide-10,76,GROWS[x]/2*Math.min(3,fitOf(looksOf(p),wide-10,76))),small(say(`size_${x}`))],{wide,h:116,on:v.size===x})),
5),again=()=>{if(!see.sure)return row([...menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.others.find(x=>x.id===id&&x.met)).filter(Boolean).map(x=>press(`over-${x.id}`,x.name,()=>look(
{sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))],{wrap:!0});let{name}=[...menu.pets,...menu.others].find(x=>x.id===see.sure)||{};return col([say2(name?say("\
againSure",{name}):say("againSureAll"),{weight:"medium"}),row([press("yes",say("againYes"),()=>(ask("restart",name?see.sure:void 0),look({sure:"",tab:"care",page:0})),{variant:"pri\
mary"}),press("no",say("againNo"),()=>look({sure:""}))],{wrap:!0})])};if(!v.on)return[beside("on",say("on"),AWAY,ui2.switch({checked:!1,label:say("on"),onChange:()=>set("on",!0)}))];
let pages={who:()=>[tick("on",say("on"),say("onHelp")),line(say("sWho"),say("whoHelp"),()=>col([asked(say("sWho"),say("whoHelp")),groupsOf(),everybody()],{key:"who"})),line(say("si\
ze"),"",()=>col([asked(say("size")),sizes2()],{key:"size"})),tick("season",say("season"))],where:()=>[line(say("places"),PLACES.map(x=>x[1]).join(" "),()=>col([asked(say("places")),
col(PLACES.map(([id,name])=>place(id,name)),{gap:2})],{key:"places"})),choice("wander",say("wander")),rare(choice("side",say("side"),void 0,say("sideHelp"))),rare(aside("home",say(
"forget"),say("forgetHelp"),()=>press("home",say("forgetDo"),()=>ask("home"))))],does:()=>[choice("surprises",say("surprisesOften")),slide("things",say("things"),say("thingsHelp")),
choice("tidy",say("tidy"),minutes),choice("sleep",say("sleep"),minutes),tick("hunger",say("hunger")),tick("wishes",say("wishes")),tick("bubbles",say("bubbles")),menu.book&&tick("ph\
otos",say("photos"),say("photosHelp")),menu.book&&v.photos&&choice("keeping",say("keeping"),void 0,say(`keepingHelp_${v.keeping}`)),rare(tick("eyes",say("eyes"))),rare(tick("compan\
y",say("company"))),rare(slide("helpers",say("helpers")))],sound:()=>[loudness(),choice("quiet",say("quiet"))],progress:()=>[line(say("snail"),menu.snail,()=>beside("snail",say("sn\
ail"),menu.snail,ui2.switch({checked:!!v.snail,label:say("snail"),onChange:()=>set("snail",!v.snail)}))),tick("unlocked",say("unlocked"),say("unlockedHelp")),tick("snacks",say("ear\
n")),line(say("sAgain"),say("againHelp"),()=>col([col([say2(say("sAgain"),{weight:"medium"}),dim(say("againHelp"))],{gap:2}),again()],{key:"again"}))],app:()=>[...menu.looks?[tick(
"updates",say("updates"),LOOKS)]:[],aside("quick","Button in the title bar","The paw for snacks and tricks",()=>ui2.switch({checked:quick.get(),label:"Button in the title bar",onChange:()=>(quick.
set(!quick.get()),onChange())})),line(say("reset"),say("resetHelp"),()=>beside("reset",say("reset"),say("resetHelp"),press("reset",say("resetDo"),()=>ask("reset"))))]},titleOf=k=>k===
"about"?say("about"):say(`group_${k}`);if(see.group==="about")return about();if(see.group){let l=pages[see.group]().filter(Boolean),less=l.filter(x=>x.rare);return[lined([...l.filter(
x=>!x.rare).map(x=>x.draw()),less.length>0&&way("more-about","",say("moreAbout",{name:titleOf(see.group)}),say(`more_${see.group}`),()=>look({more:!see.more}),see.more),...see.more?
less.map(x=>x.draw()):[]],12)]}let want=see.want.trim().toLowerCase(),hits=want?Object.keys(pages).flatMap(k=>{let l=pages[k]().filter(x=>x&&x.text.includes(want));return l.length?
[heading(titleOf(k)),lined(l.map(x=>x.draw()),12)]:[]}):[];return[ui2.field({key:"search",editor:fields.want,placeholder:say("search"),label:say("search"),w:"full",h:32}),...want?hits.
length?hits:[dim(say("searchNone"))]:[lined(GROUPS.map(k=>way(`row-${k}`,k,titleOf(k),say(`sub_${k}`),()=>look({...CLEAR,group:k}))),0)]]},top=()=>ui2.row({key:"top",px:8,pt:10,pb:2,
gap:4,align:"center",w:"full",shrink:!1},[press("settings-back","Back",()=>see.group?toList():look({...CLEAR,tab:"care"}),{w:32,px:0,variant:"bare",children:[sign("back",14)]}),ui2.
box({grow:1,minW:0},[heading(see.group?see.group==="about"?say("about"):say(`group_${see.group}`):say("settings"))]),cross("close","Close",shut,{w:32,h:32})]),toList=()=>look({...CLEAR}),
PAPER={fill:"#fff6e0",edge:"#d9c3a4",ink:"#33202c"},paper=()=>{let wide=across-2*PAD-32,each=Math.floor(wide/4),stamp=Math.floor((wide-16)/3),lines=[];for(let i=0;i<menu.crew.length;i+=
4)lines.push(menu.crew.slice(i,i+4));return ui2.col({key:"letter",w:"full",pad:16,gap:10,fill:PAPER.fill,border:PAPER.edge,radius:4,shrink:!1},[pixels(say("letterTo"),1.5,PAPER.ink),
say2(say("letter"),{color:PAPER.ink,lineHeight:20}),...lines.map((l,i)=>ui2.row({key:`crew ${i}`},l.map(x=>ui2.col({key:x.id,w:each,gap:3,align:"center"},[pic(looksOf(x),each-6,48,
1),pixels(x.name,1,PAPER.ink)])))),ui2.row({gap:8},TIPS.map(x=>ui2.col({key:`tip-${x.id}`,role:"link",label:`${say("sTips")}: ${x.name}`,help:x.name,cursor:"pointer",w:stamp,py:10,
gap:6,align:"center",fill:"#ffffff",hover:"#fffaf0",border:PAPER.edge,radius:2,onPress:()=>visit(x.url)},[stamped(x.id,3),pixels(x.short,1,PAPER.ink)]))),row([ui2.col({grow:1,minW:0},
[say2(say(menu.tipped?"tipThanks":"tipAsk"),{color:PAPER.ink,lineHeight:20})]),!menu.tipped&&press("left-a-tip",say("tipped"),()=>show(null,"thank"),{fill:"#b3243c",hover:"#c42f49",
press:"#7a1428",children:[pixels(say("tipped"),1,"#ffffff")]})],{key:"tipped",w:"full",gap:12,justify:"between"})])},about=()=>[paper(),runs&&ui2.row({key:"version",justify:"betwee\
n",align:"center",gap:12,w:"full"},[ui2.col({grow:1,minW:0,gap:2},[say2(say("version",{v:runs.version}),{weight:"medium"}),dim([runs.at&&`From ${runs.at}.`,runs.newer?"A newer one \
is already on this computer: restart OpenCode to use it.":menu.newer&&`${say("newerNew")}. ${UPDATES}`].filter(Boolean).join(" "))]),...menu.newer&&!runs.newer?[press("update",say(
"update"),toUpdate,{variant:"primary"})]:[]]),col([heading(say("sCredits")),dim("Salty is a fan-made mascot based on Basalt, Moby on the DeepSeek whale, Brick on Claude, Nimbo on C\
hatGPT, Nook on the OpenCode logo, Mop on Llama and Ollama, and Noodle on ComfyUI. Not affiliated with any of them.")],{key:"credits",gap:6}),ui2.row({key:"links",gap:16,wrap:!0},LINKS.
map(([k,url])=>link(k,say(k),()=>visit(url))))],first=()=>[dim("Pick one. The others follow later, once you know each other better.",{size:13}),cards(menu.others.map(x=>wide=>card(
`in-${x.id}`,`${x.name}. ${x.about||""}`,()=>ask("choose",x.id),[pic(looksOf(x),112,92),heading(x.name),ui2.box({h:48,w:"full",px:6},[dim(x.about||" ",{textAlign:"center",maxLines:3,
w:"full"})])],{wide,h:192})),2)],ready=()=>{drawn(landOf()[0],CELL);for(let x of menu?.pets||[])pic(looksOf(x),44,42),pixels(x.name,2,"#ffffff",INK),x.level&&pixels(`Level ${x.level}`,
1.25,"#ffffff",INK);for(let id of TABS)for(let on of[!0,!1])tabName(id,on);for(let text of["Snacks",say("settings")])heading(text)},paged=()=>see.tab==="settings"&&!!p?.foods&&menu.
settings.on;return{get open(){return open},toggle(tab,pet){open=tab?!0:!open,album.leave(),open&&tray.close(),Object.assign(see,CLEAR,{list:""}),tab?see.tab=TABS.includes(tab)?tab:
"care":see.tab==="settings"&&(see.tab="care"),pet&&(see.pet=pet),["settings","about"].includes(tab)&&toSettings(tab==="about"?tab:""),onChange()},book(){album.open||(this.toggle("c\
are"),menu?.book&&toBook("open"))},actor(){let x=menu?.pets.find(q=>q.id===see.pet)||menu?.pets[0];if(!x)return{pet:""};let trying=tryingOf();return wear=[trying&&see.trying.type===
"wear"?trying.worn:x.looks[0],trying&&see.trying.type==="colours"?trying.id:x.looks[1]],album.open||paged()?{pet:x.id,quick:!0}:{pet:x.id,wear:wear[0],colour:wear[1],...see.cue?{cue:see.
cue}:{}}},wants(){for(let x of missing)(sizes.has(x)||none.has(x)||shelf.has(x))&&missing.delete(x);return[...missing].slice(0,40)},hear(x){x.fresh&&(none.clear(),album.lost()),"pa\
ge"in x&&album.hear(x.page),x.menu&&(menu=x.menu),x.about&&(runs=x.about),x.menu&&!dragged&&(sliding=null),x.menu&&!pulled?.held&&(pulled=null),x.actor&&(onStage=x.actor);for(let name in x.
named||{}){let p2=x.named[name];p2?p2[2]?shelf.take({[name]:p2}):sizes.set(name,p2):none.add(name)}x.open&&this.toggle(x.open[1],x.open[0])},get who(){return see.pet||menu?.pets[0]?.
id||""},quick(at){dark=at.dark;let q=menu?.pets.find(x=>x.foods);if(!q)return null;if(!menu.settings.on)return ui2.row({key:"mascots away",w:"full",align:"center",gap:6,px:8,py:10},
[say2("All of them are away",{grow:1,noWrap:!0}),press("back",say("on"),()=>ask("set",{on:!0}),{h:28,px:10,fill:"surface-2"})]);ready();let has2=q.foods.filter(f=>!f.price&&f.left),
best=[...has2].sort((a,b)=>b.left-a.left).slice(0,4),next=menu.pets[(menu.pets.indexOf(q)+1)%menu.pets.length],fill2="surface-2",low={h:28,px:10,fill:fill2};return ui2.col({key:"ma\
scot care",w:"full",px:8,py:10,gap:8},[ui2.row({w:"full",align:"center",gap:6},[portrait("card",looksOf(q),32,28),say2(q.name,{weight:"semibold",grow:1,noWrap:!0}),...menu.pets.length>
1?[press("next","Next",()=>look({pet:next.id,trying:null,page:0}),low)]:[],press("open","Open panel",()=>this.toggle("care",q.id),low)]),ui2.row({w:"full",wrap:!0,gap:6,align:"cent\
er"},best.length?has2.filter(f=>best.includes(f)).map((f,i)=>press(`feed-${f.id}`,`Feed ${q.name}: ${f.name}, ${f.left} left`,()=>ask("feed",q.id,f.id),{h:32,px:8,fill:fill2,help:f.
name,helpSide:"top",children:[portrait(`snack ${i}`,`thing ${q.id} ${f.id}`,22,22,.5),say2(`×${f.left}`,{size:12,lineHeight:16})]})):[dim("No snacks left. Finished answers earn mo\
re.")]),ui2.row({w:"full",wrap:!0,gap:6},[press("fetch","Bring me something",()=>ask("fetch",q.id),low),press("trick","Show a trick",()=>ask("trick",q.id),low)])])},button(at){return dark=
at.dark,ready(),press("mascot-button","Look after the mascots",()=>(open&&shut(),tray.toggle()),{w:32,h:28,px:0,help:"Snacks and tricks",variant:"bare",children:[ui2.box({w:18,h:16,
shrink:!1},dots(PAW,"text-base"))]})},render(at){dark=at.dark,broad=at.window.w,across=Math.max(340,Math.min(440,Math.round(at.window.w*.017)*20)),high=Math.min(album.open?860:760,
at.window.h-64),p=menu&&(menu.pets.find(x=>x.id===see.pet)||menu.pets[0])||null,ready();let off=menu&&!menu.settings.on,trying=off?null:tryingOf(),body=menu?p?p.foods?{care,looks,finds,
settings}[off?"settings":see.tab]():[]:first():[dim("One moment")],card2=ui2.col({key:album.open?"moments":"card",role:"dialog",label:album.open?say("book"):"Pixel mascots",w:across,
h:high,fill:"bg-base",border:"border-base",radius:6,shadow:"overlay",clip:!0,onPress:()=>{},cursor:"default"},album.open?[album.render({ui:ui2,press,dim,w:across-2*PAD,h:high-2*PAD})]:
[...paged()?[top()]:[stage()],...p&&menu.newer&&!menu.newer.hid?[fresh()]:[],...p&&!off&&!paged()?[...see.hush?[quiet()]:[],...menu.hushTill?[ui2.box({key:"till",px:PAD,pt:8,shrink:!1},
[dim(menu.hushTill)])]:[],who(),tabs()]:[],ui2.col({key:`body ${see.tab} ${see.tab==="settings"&&see.group} ${see.pet}`,grow:1,minH:0,w:"full",scrollY:!0},[ui2.col({pad:PAD,gap:see.
tab==="settings"?14:20,...see.tab==="care"||!p?{}:{pt:see.tab==="settings"?12:6},w:"full",shrink:!1},body.filter(Boolean))]),...menu?.undo?[undone()]:[],...trying?[offer(trying)]:[]]);
return ui2.frame({key:"mascot panel",pin:{right:12,top:52},keys:["Escape"],onKey:()=>album.open?album.leave():shut()},[card2])}}}var NOTES="https://github.com/DumiFlex/pixel-mascots/releases";function ownEntry(list){for(let q of list||[]){let s=q.source?.type?q.source:{...q,type:q.source};if(s.type==="packag\
e"&&/(^|\/)opencode-pixel-mascots(@|$)/.test(s.target||""))return{version:s.version||"",outdated:!!s.outdated&&!s.updating,target:s.target}}return null}var plugin=require("@opencode/plugin"),ui=require("@opencode/ui"),ID="pixel-mascots",HEAD=92,RIM=8,SOLE=3,BOX=724,EDGE=12,ROWS=[90,21,240],LETTER=7.4,HINT=309,TURN=700,BRINK=60,NEAR=40,
LEAST2=70,DPR=2,BEAT=.028,FRAME=.016,READS=20,LOOK=500,REST=.07,IDLE=.5;module.exports=plugin.defineWindow(ctx=>{let service=n=>ctx.GetService(n),Composer=service("Composer"),Server=service(
"Server"),Sessions=service("Sessions"),Audio=service("Audio"),App=service("App"),Layout=service("Layout"),Store=service("Store"),Popover=service("Popover"),System=service("System"),
changed=ctx.CreateSignal(),slots=createSlots(),shelf=createShelf(service("Images")),glide=createGlide(),slide=createSlide(),dock=createSlide(),sidebar=createSidebar(),kept={save:Store.
Value("save",null),settings:Store.Value("settings",null)},greeted=Store.Value("greeted",!1),quick=Store.Value("quick",!0),me=`${Date.now().toString(36)}-${Math.random().toString(36).
slice(2)}`,gone=!1,focused=!0,things=[],hits=[],box={w:0,h:300,low:0,page:0},window={w:1200,h:800},turned=0,drawnAt=0,shown=!0,wide={},draft=!1,held=null,hand=[0,0],carry=null,dark=!0,
barAnew=()=>{let line=ctx.AddSlot({id:"line",at:"window.top",render:()=>ui.box({w:"full",h:1})});task.delay(.2,()=>line.Withdraw())},draw=()=>{slots.news(),drawnAt=Date.now(),changed.
Fire()},moments=[],signals=createSignals({current:()=>Sessions.Routed()?.id||null,parentOf:id=>Sessions.Get(id)?.parentId||null,waiting:()=>Sessions.List().filter(s=>/^waiting/.test(
s.status||"")).map(s=>s.id),onMoment:kind=>moments.push(kind)});Server.OnEvent("session.").Connect(e=>signals.hear(e.type,e.data)),ctx.FocusChanged?.Connect(on=>{focused=on,on&&here(),
on||Popover.Close()}),App.VisibilityChanged?.Connect(on=>{shown=on,on&&draw()});let clips=new Map,play=({k,volume,wav,stop})=>{if(stop)return Audio.Stop();wav&&clips.set(k,Uint8Array.
fromBase64(wav));let x=clips.get(k);x&&Audio.PlayBytesAsync(x,"audio/wav",{volume}).catch(()=>{})},tray={toggle:()=>Popover.Toggle({id:"care",x:window.w-12,y:38,side:"bottom",align:"\
end",gap:6}),close:()=>Popover.Close(),isOpen:()=>Popover.IsOpen("care")};ctx.AddPopover({id:"care",width:288,render:view=>{changed.Version();let inside=panel.quick({dark:view.dark});
return inside&&ui.col({role:"dialog",label:"Snacks and tricks",w:288,px:4,py:2,fill:"bg-base",border:"border-base",radius:6,shadow:"overlay"},[inside])}});let asks=[],panel=createPanel(
{ui,shelf,ask:(...a)=>asks.push(a),onChange:draw,quick:{get:()=>quick.Get()!==!1,set:v=>(quick.Set(v),barAnew())},menu:tray,update:()=>Layout.OpenSettings(),notes:()=>System.OpenExternal(
NOTES),open:url=>System.OpenExternal(url),fields:{note:ctx.CreateEditor(),name:ctx.CreateEditor(),want:ctx.CreateEditor(),group:ctx.CreateEditor()},soon:(s,fn)=>task.delay(s,fn)}),
events=[],fresh=!0,lively=0,told="",news=null,newsTold="",onBox=()=>slots.has("box"),narrow=()=>!!Layout.Narrow?.(),heard=null,found=()=>{let bar=heard;return heard=null,bar},aside=()=>{
if(narrow())return 0;let wide2=sidebar({window:window.w,side:Layout.SideWidth(),drawn:slots.has("side"),like:Sessions.Routed()?.id,bar:found()});return wide2||onBox()?wide2+RIM:0},
deep=across2=>{let text=Composer.Text()||"",row=Math.max(20,Math.floor((across2-32)/LETTER)),lines=text?text.split(`
`).reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/row)),0):Math.ceil(HINT/Math.max(1,across2-32));return Math.min(ROWS[0]+ROWS[1]*(lines-1),ROWS[2])},panelled=()=>Layout.RegionOpen()&&
!narrow()?Layout.SideWidth()+RIM:0,across=(side=panelled(),start=aside())=>{let room=window.w-start,small=narrow(),w=Math.max(240,Math.min(small?room:wide[draft]||(draft?880:BOX),room-
side-2*EDGE)),page=Math.max(w,room-side-(small?0:RIM));return{room,w,page,left:(page-w)/2,start}},size=()=>{let h=Math.max(120,window.h-HEAD-ROWS[0]-EDGE-RIM),{room,w,page,left}=across();
if(!onBox())return{w:room,h,low:0,page:room};let low=draft?Math.round(window.h*.6):deep(w)+EDGE,all2=draft?page:Math.max(page,room-RIM),sides=[[0,left,h+low],[left+w,all2,h+low]],roomy=q=>!draft&&
q[1]-q[0]>=LEAST2;return{w:all2,h:h+low,low,page,land:{box:[left,left+w,h],beside:sides.filter(roomy),gaps:sides.filter(q=>!roomy(q)),...draft?{}:{top:[0,page,Math.max(0,low-EDGE-ROWS[0])]}}}},
mine={};for(let k of["save","settings"])kept[k].Changed.Connect(v=>{JSON.stringify(v)!==mine[k]&&asks.push(["receive",k,v])});let used=Date.now(),called=!0,here=()=>{used=Date.now(),
called=!0},typed=!1;Composer.TextChanged?.Connect(()=>typed=!0);for(let s of[Composer.TextChanged,Composer.Submitted,Composer.FocusChanged,App.RouteChanged])s?.Connect(here);let typing=()=>{
let is=typed;return typed=!1,is},awake=()=>{let is=called||focused&&Date.now()-used<READS*6e4;return called=!1,is},along=i=>carry&&i>=carry.from&&i<carry.to?[hand[0]-carry.at[0],hand[1]-
carry.at[1]]:null,beat=async()=>{let{low,land,page,...to}=size(),state=signals.read(),s=JSON.stringify(state),wants=panel.wants(),isNews=JSON.stringify(news),input={window:me,...to,
...land?{land}:{},...awake()?{awake:!0}:{},...typing()?{typed:!0}:{},dpr:DPR,still:App.ReducedMotion(),focused,events:events.splice(0),asks:asks.splice(0),moments:moments.splice(0),
...s===told?{}:{state},...news&&(fresh||isNews!==newsTold)?{news}:{},...panel.open?{panel:panel.actor(),wants}:quick.Get()!==!1?{panel:{pet:panel.who,quick:!0},wants}:{},...fresh?{
forget:!0,state,kept:{save:kept.save.Get()||void 0,settings:kept.settings.Get()||void 0}}:{}},at=hand,r=await Server.RpcAsync(ID,"beat",input,{server:"local",timeout:10});if(gone)return;
let x=r?.ok?r.json?.data??r.json?.output??r.json:null;if(!x||x.lost){fresh=!0,x||(things=hits=[],draw(),await task.wait(3));return}fresh&&!greeted.Get()&&!kept.settings.Get()?.pets?.
length&&(greeted.Set(!0),panel.toggle("care")),fresh=!1,told=s,newsTold=isNews,x.error&&console.error(x.error),x.fresh&&shelf.forget(),x.pictures&&shelf.take(x.pictures),x.gone&&shelf.
lose(x.gone),x.sound&&play(x.sound);for(let k in x.kept||{})mine[k]=JSON.stringify(x.kept[k]),kept[k].Set(x.kept[k]);lively=x.things||input.events.length?12:lively-1,x.things&&(things=
x.things);let dropped=carry&&!x.carry;box.page!==page&&glide.stay(),glide.news(things.flatMap((q,i)=>q[0]==="p"&&!(i>=x.carry?.[0]&&i<x.carry[1])?[[q[1],q[3],q[4]]]:[])),carry=x.carry?
{from:x.carry[0],to:x.carry[1],at}:null,x.hits&&(hits=x.hits);let moved=box.w!==to.w||box.h!==to.h||box.low!==low||box.page!==page;box.page!==page&&(turned=Date.now()),box={...to,low,
page,left:land?land.box[0]:null,right:land?.box[1]},panel.hear(x),(x.things||x.hits||dropped||moved||x.menu||x.named||x.actor||x.open||"page"in x||shelf.waits()||Date.now()-drawnAt>
LOOK)&&draw(),shelf.tidy()},away=()=>kept.settings.Get()?.on===!1&&!panel.open&&!things.length;task.spawn(async()=>{for(;!gone;){let t0=Date.now();try{await beat()}catch(e){console.
error(e?.stack||String(e)),await task.wait(2)}await task.wait(Math.max(.004,(!shown||away()?IDLE:lively>0?BEAT:REST)-(Date.now()-t0)/1e3))}}),task.spawn(async()=>{for(;!gone;)await task.
wait(FRAME),shown&&(glide.moving||slides())&&Date.now()-drawnAt>=FRAME*700&&draw()}),ctx.Disposing?.Connect(()=>{gone=!0,Server.RpcAsync(ID,"leave",{window:me},{server:"local"}).catch(
()=>{}),shelf.clear()});let half=n=>Math.round(n*DPR)/DPR,slides=()=>slide.on||dock.on,apart=()=>slides()||!sidebar.sure(),now=()=>{let rest={page:box.page,start:aside(),by:()=>0,on:x=>[
.5,x-box.page/2]};if(!onBox()||box.left==null)return rest;let like=`${window.w} ${narrow()} ${draft} ${Sessions.Routed()?.id}`,still=App.ReducedMotion(),{page,w,left,start}=across(
slide.to(panelled(),like,still),dock.to(aside(),like,still));if(!slides()&&page===box.page&&left===box.left)return rest;let on=(x,wide2)=>ride(box,{left,right:left+w,w:Math.max(page,
window.w-start-RIM)},x,wide2);return{page,start,by(x,wide2){let[share,off]=on(x,wide2);return left+share*w+off-x},on}},put=(q,i,far=0,to=null)=>{let[kind,...v]=q,by=along(i),lag=kind===
"p"&&!by?glide.behind(v[0]):[0,0],n=kind==="p"?2:0;v[n]+=far;let shift=to?to[1]-v[n]:0;if(by?(v[n]+=by[0],v[n+1]+=by[1]):kind==="p"&&(v[2]=half(v[2]+lag[0]),v[3]=half(v[3]+lag[1])),
kind==="p"){let[n2,id,...place]=v,l=shelf.show(n2,id,place,!!by||!!far||slides()||Date.now()-turned<TURN).map(([image,[left,top,w,h,opacity,cut],seen])=>{let look={image,w,h,fit:"f\
ill",opacity:opacity*seen,...AT_ONCE},key2=nameOf(image,seen);return cut?ui.box({key:key2,...AT_ONCE,pin:{left:left+shift+cut[0],top:top+cut[1]},w:cut[2]-cut[0],h:cut[3]-cut[1],clip:!0},
[ui.image({...look,pin:{left:-cut[0],top:-cut[1]}})]):ui.image({...look,key:key2,pin:{left:left+shift,top}})}),key=`who${n2}`;return to?from(key,to[0],l):ui.box({key:`${key} ${Math.
round(far)}`,...AT_ONCE,w:0,h:0,pin:{left:0,top:0}},l)}if(kind==="b")return ui.box({...AT_ONCE,pin:{left:v[0],top:v[1]},w:v[2],h:v[3],fill:v[4],opacity:v[5]});if(kind==="s")return ui.
box({...AT_ONCE,pin:{left:v[0],top:v[1]-3},w:v[2],h:v[3]+6,fill:"#fffaf0",border:"#2a2145",radius:4,opacity:v[6]},[ui.col({w:"full",h:"full",align:"center",justify:"center"},v[4].map(
l=>ui.text(l,{size:12,lineHeight:17,color:"#2a2145",weight:v[5]?"semibold":"medium",noWrap:!0})))]);if(kind==="w")return ui.text(v[2],{...AT_ONCE,pin:{left:v[0],top:v[1]},size:13,weight:"\
semibold",color:v[3],opacity:v[4],noWrap:!0});if(kind==="d"){let n2=2*Math.round(v[2]/2),at=[Math.round(v[0]),Math.round(v[1])],dot=i2=>ui.box({key:`dot${i2}`,pin:{left:at[0]+n2/2-
1+5*(i2-1),top:at[1]+n2/2-1},w:2,h:2,fill:"#2a2145"});return ui.box({...AT_ONCE,w:0,h:0,pin:{left:0,top:0}},[ui.box({key:"round",pin:{left:at[0],top:at[1]},w:n2,h:n2,fill:"#fffaf0",
border:"#2a2145",radius:n2/2}),...[0,1,2].map(dot)])}return null},from=(key,share,l)=>share>0&&share<1?ui.row({key:`${key} ${share}`,...AT_ONCE,h:0,pin:{left:0,right:0,top:0}},[ui.
box({...AT_ONCE,w:`${share*100}%`,h:0}),ui.box({...AT_ONCE,w:0,h:0},l)]):ui.box({key:`${key} ${share}`,...AT_ONCE,w:0,h:0,pin:{top:0,...share?{right:0}:{left:0}}},l),grips=(is,now2,shift=0)=>(held&&
!hits.some(q=>q[0]===held[0])?[...hits,held]:hits).flatMap(q=>{let r=held?.[0]===q[0]?held:q,[n,at,y,w,h]=r,x=at+now2.by(at,w);if(!is(x,x+w))return[];let to=type=>e=>{type==="down"&&
(held=r),held&&(hand=[x+e.x,y+e.y]);let last=events[events.length-1],it=[type,x+e.x,y+e.y,e.button==="right"?2:e.button==="middle"?1:0];type==="move"&&last?.[0]==="move"?events[events.
length-1]=it:events.push(it),type==="up"&&(held=null),carry&&type==="move"&&draw()},out=e=>{e.entered===!1&&!held&&events.push(["out"])};return ui.box({key:`grip ${n}`,pin:{left:x-
shift,top:y},w,h,onHover:out},[ui.surface({w,h,cursor:"pointer",onPointerDown:to("down"),onPointerMove:to("move"),onPointerUp:to("up")})])}),beyond=at=>onBox()&&!draft&&window.w-RIM-
at.start>at.page,all=(now2,start=-1/0,end=1/0,onto=!1)=>{let is=(a,b)=>b>start&&a<end,line=apart()&&beyond(now2)?now2.page-BRINK:null,middle=now2.page/2,seen=[],loose=null;return things.
forEach((q,i)=>{let[x,,w=0]=q.slice(q[0]==="p"?3:1),wide2=w>0?w:0,far=now2.by(x,wide2),at=x+far+(along(i)?.[0]||0);if(!(line==null?!is(at-NEAR,at+wide2+NEAR):at+wide2>line===onto)){
if(!onto)return seen.push(put(q,i,far));if(q[0]==="p")return loose=null,seen.push(put(q,i,far,now2.on(x,wide2)));loose||seen.push(loose=[]),loose.push(put(q,i,far-middle))}}),onto?
[...seen.map((q,i)=>Array.isArray(q)?from(`loose${i} ${now2.page}`,.5,q):q),from("grips",.5,grips(is,now2,middle))]:[...seen,...grips(is,now2)]};ctx.AddSlot({id:"over",at:"window.o\
verlay",render:(view,p)=>{changed.Version(),dark=view.dark,slots.all(),window={w:p.width||window.w,h:p.height||window.h};let l=[];!onBox()&&!box.low&&box.w===window.w-aside()&&l.push(
ui.box({key:"stage",pin:{left:aside(),bottom:0},w:box.w,h:box.h,clip:!0},all(now())));let at=now();if(beyond(at)){let cut=apart()?0:at.page;l.push(ui.box({key:`aside ${at.start+at.
page} ${cut}`,...AT_ONCE,pin:{left:at.start+cut,bottom:RIM},w:window.w-RIM-at.start-cut,h:box.h+SOLE,clip:!0},[ui.box({...AT_ONCE,pin:{left:-cut,top:0},w:box.w,h:box.h},all(at,at.page))]))}
return panel.open&&l.push(panel.render({dark,window})),ui.box({...AT_ONCE,w:"full",h:"full"},l)}}),ctx.AddSlot({id:"box",at:"composer.before",render:(view,p)=>{changed.Version(),draft=
!!p.draft,slots.drew("box");let gap=draft?12:4,at=now();return ui.row({w:"full",h:0,mb:-8,justify:"center"},[ui.surface({key:"ruler",pin:{left:0,right:0,bottom:-gap},h:10,onPointerMove:e=>{
if(e.width<=200||(wide[draft]=e.width,draft||!Layout.RegionOpen()||narrow()||slides()))return;let rest=window.w-3*RIM-Layout.SideWidth()-e.width-2*EDGE;e.width<BOX-6?heard=rest:rest<
(aside()-RIM||240)&&(heard=0)}}),ui.box({key:"them",...AT_ONCE,pin:{left:0,right:0,bottom:-gap-box.low},h:box.h},onBox()&&(box.low||box.w<window.w-aside())?all(at,-1/0,at.page,!0):
[])])}}),ctx.AddSlot({id:"side",at:"sidebar.footer",render:()=>(changed.Version(),slots.drew("side"),null)}),ctx.AddSlot({id:"button",at:"titlebar.end",render:view=>(changed.Version(),
quick.Get()!==!1&&panel.button({dark:view.dark})||null)}),task.delay(1,barAnew),task.spawn(async()=>{for(await task.wait(15);!gone;)news=ownEntry(await service("Plugins").ListAsync()),
await task.wait(news?1800:60)}),ctx.AddCommand({id:"feed",title:"Feed the mascots",description:"Everybody who is here gets a snack",keywords:"mascot pet snack",slash:{name:"feed"},
run:()=>asks.push(["feedAll"])}),ctx.AddCommand({id:"panel",title:"Pixel mascots",description:"Feed them, dress them up, and their settings",keywords:"mascot pet cobble rollo bruno\
 gus moby brick nimbo nook dunk mop lump noodle",slash:{name:"mascots"},run:()=>panel.toggle()}),ctx.AddCommand({id:"moments",title:"Book of moments",description:"The pictures the \
mascots took of each other",keywords:"mascot album photo picture gallery",run:()=>panel.book()})});
