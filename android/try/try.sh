#!/usr/bin/env bash
# Tries the app on an emulator that runs already: over another app, touches beside and behind them, the keyboard, full screen,
# and the wallpaper. Pictures and films go into out/try.
set -uo pipefail
cd "$(dirname "$0")/.."
O=out/try A=dev.dumiflex.mascots.tryout H=dev.dumiflex.mascots.Home
mkdir -p $O
shot() { adb exec-out screencap -p > "$O/$1.png"; echo "shot $1"; }
front() { adb shell dumpsys activity activities | grep -m1 -o 'ResumedActivity.*' | grep -oE '[a-zA-Z0-9_.]+/[a-zA-Z0-9_.$]+' | head -1; }
home() { adb shell am start -W -n $A/$H "$@" > /dev/null; sleep 2; }
look() { adb shell uiautomator dump /sdcard/u.xml > /dev/null; adb pull /sdcard/u.xml $O/u.xml > /dev/null; }
press() { local b; b=$(python3 -c "
import re,sys
t=open('$O/u.xml').read()
for m in re.finditer(r'<node[^>]*>',t):
  s=m.group(0)
  if re.search(sys.argv[1],s,re.I):
    b=list(map(int,re.findall(r'\d+',re.search(r'bounds=\"([^\"]*)',s).group(1))));print((b[0]+b[2])//2,(b[1]+b[3])//2);break
" "$1"); echo "  press $1 at $b"; [ -n "$b" ] && adb shell input tap $b; sleep 3; adb shell uiautomator dump /sdcard/u.xml > /dev/null; adb pull /sdcard/u.xml $O/u.xml > /dev/null; }
adb wait-for-device
adb shell settings put global window_animation_scale 1; adb shell settings put global transition_animation_scale 1; adb shell settings put global animator_duration_scale 1
adb shell settings put secure show_ime_with_hard_keyboard 1
adb shell settings put global stay_on_while_plugged_in 7
adb install -r -g out/try.apk
adb shell appops set $A SYSTEM_ALERT_WINDOW allow
adb shell setprop log.tag.mascots-at DEBUG
adb logcat -c
adb shell wm size; adb shell wm density
adb shell dumpsys package com.google.android.webview | grep -m1 versionName
SIZE=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SIZE%x*} HI=${SIZE#*x}
# the launcher of a fresh emulator often hangs at first
for i in $(seq 1 20); do
  adb shell uiautomator dump /sdcard/u.xml > /dev/null 2>&1; adb pull /sdcard/u.xml $O/u.xml > /dev/null 2>&1
  if grep -q "responding" $O/u.xml; then press 'text="Wait"'; elif grep -q 'text="Chrome"' $O/u.xml; then break; else adb shell input keyevent HOME; fi
  sleep 3
done
own() { adb shell "am start -W -n $A/$H --es own '$1'" > /dev/null; sleep 1; }
run() { adb shell "am start -W -n $A/$H --es run \"$1\"" > /dev/null; sleep 1; }
go() { adb shell input keyevent HOME; sleep 3; }
load() { echo "load, $1:"; adb shell top -b -n 2 -d 8 | tac | grep -m3 -E "mascots.tryout|surfaceflinger|sandboxed" ; }
film() { adb shell screenrecord --time-limit $2 --bit-rate 8000000 /sdcard/f.mp4; adb pull /sdcard/f.mp4 $O/$1.mp4 > /dev/null; }
home; sleep 4; shot 1-app
home --ez out true
go; sleep 6; shot 2-home
load "standing about"
F="{let n=0,t=performance.now();const g=()=>{n++;const d=performance.now()-t;d<5000?requestAnimationFrame(g):console.log('frames '+Math.round(n*1000/d)+' a second, WHO')};g()}"
speed() { local n="$1"; shift; home --ez out false "$@"; home --ez out true; sleep 3; run "store.set({wander:'lots'});store.world.together.start('race',store.world.pets[0])"; go; sleep 3; adb shell "am start -W -n $A/$H --es run \"${F/WHO/$n}\"" > /dev/null; adb shell input keyevent HOME; sleep 7; }
calm() { for i in $(seq 1 20); do l=$(adb shell cat /proc/loadavg | cut -d. -f1); [ "$l" -lt 4 ] && break; sleep 5; done; echo "load $(adb shell cat /proc/loadavg)"; }
here() { adb shell "am start -W -n $A/$H --es here \"${F/WHO/$1}\"" > /dev/null; sleep 7; }
race="store.set({wander:'lots'});store.world.together.start('race',store.world.pets[0])"
home --ez out false; calm; here "own page, plain"
home --es url "stage.html?over"; sleep 5; adb shell "am start -W -n $A/$H --es here \"$race\"" > /dev/null; sleep 2; here "the mascots in an ordinary app window"; shot v-window
adb shell top -b -n 1 -d 3 | head -14 | cut -c1-120
home --es url "home.html"; sleep 2; calm
speed "small squares"; calm
speed "drawn but not shown" --ez hidden true
run "store.set({pets:[]});document.body.append(Object.assign(document.createElement('div'),{id:'z',style:'position:fixed;width:80px;height:80px;background:red'}));setInterval(()=>z.style.left=performance.now()/20%300+'px',16)"; go; sleep 3
run "${F/WHO/hidden screen, one plain square moving}"; go; sleep 5
adb shell top -b -n 1 -d 3 | head -14 | cut -c1-120
own '{"solid":true}'; home --ez out false --ef scale 1 --ei square 56; home --ez out true; sleep 3
adb logcat -d -s mascots | grep -E "frames|pictures"; adb shell uptime; uptime; nproc
[ -n "${ONLY_SPEED:-1}" ] && exit 0
adb shell am start -W -a android.intent.action.SHOW_ALARMS > /dev/null; sleep 4; shot 3-clock
echo "a tap beside them, on Chrome:"; go; look; press 'text="Phone"|text="Photos"'; echo "  now in front: $(front)"
run "store.world.pets[1].say('Nobody cuts off what I say here',()=>{},9000)"; go; shot 3b-bubble
adb logcat -d -s mascots-at mascots-sq | tail -25
sleep 3; shot 3c-bubble
own '{"solid":false}'; go; shot 4-see-through; look; echo "a tap through the see-through one:"; press 'text="Photos"|text="Phone"'; echo "  now in front: $(front)"
own '{"solid":true}'; go
run "store.set({wander:'lots'});console.log('scene '+store.world.together.start('race',store.world.pets[0]))"; go & sleep 1; film over 14; wait
echo "windows of ours: $(adb shell dumpsys window windows | grep -c 'Window{.*Pixel Mascots')"
adb logcat -d -s mascots | grep scene
echo "keyboard:"; home --ez keys true; sleep 3; adb shell input tap 200 165; for i in 1 2 3; do sleep 4; shot 5-keyboard-$i; done; adb logcat -d -s mascots | grep around | tail -12; adb shell dumpsys input_method | grep -m3 -E "mInputShown|mImeWindowVis|inputShown"; adb shell input keyevent BACK; sleep 5; shot 5b-keyboard-gone; go
echo "full screen:"; home --ez full true; sleep 5; shot 6-full; home --ez full false; sleep 2; shot 7-back; adb logcat -d -s mascots | grep around | tail -12
go; sleep 4
L=$(adb logcat -d -s mascots-at | tail -1 | sed 's/.*: //' | cut -d';' -f1); echo "drag from $L"
IFS=, read -r x y w h <<< "$L"
film drag 6 & sleep 1; adb shell input draganddrop $((x+w/2)) $((y+h-50)) $((W/2)) $((HI/3)) 1500; wait
run "console.log('scene '+store.world.together.start('party',store.world.pets[0]))"; go & sleep 1; film party 12 & load "a party"; wait; shot 8-party
adb shell dumpsys meminfo $A | grep -E "TOTAL PSS|TOTAL RSS" | head -2
adb shell input keyevent SLEEP; sleep 2; load "screen off"; adb shell input keyevent WAKEUP; adb shell wm dismiss-keyguard; sleep 3; shot 9-awake
echo "wallpaper:"; home --ez out false; home --ez paper true; sleep 7; shot w1-preview
adb shell uiautomator dump /sdcard/u.xml > /dev/null; adb pull /sdcard/u.xml $O/u.xml > /dev/null
press 'text="Set wallpaper"'; press 'text="Home (and lock )?screens?"|text="Home screen"'
adb shell input keyevent HOME; sleep 10; shot w2-wallpaper
adb shell screenrecord --time-limit 8 --bit-rate 6000000 /sdcard/c.mp4 && adb pull /sdcard/c.mp4 $O/wallpaper.mp4 > /dev/null
adb logcat -d | grep -E "mascots|AndroidRuntime|untrusted|Untrusted" | grep -v mascots-at | tail -60 > $O/log.txt
adb logcat -d -s mascots-at | tail -30 > $O/at.txt
grep -E "FATAL|ERR|Error|Untrusted|untrusted" $O/log.txt | head -20
exit 0
