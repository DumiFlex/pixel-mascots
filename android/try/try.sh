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
settings() { adb shell am force-stop com.android.settings; adb shell am start -W -a android.settings.SETTINGS > /dev/null; sleep 3; }
adb wait-for-device
adb shell settings put global window_animation_scale 1
adb shell settings put global stay_on_while_plugged_in 7
adb install -r -g out/try.apk
adb shell appops set $A SYSTEM_ALERT_WINDOW allow
adb shell setprop log.tag.mascots-at DEBUG
adb logcat -c
adb shell wm size; adb shell wm density
adb shell dumpsys package com.google.android.webview | grep -m1 versionName
home; sleep 3; shot 1-app
home --ez out true
settings
sleep 9; shot 2-over
adb shell screenrecord --time-limit 14 --bit-rate 6000000 /sdcard/a.mp4 && adb pull /sdcard/a.mp4 $O/over.mp4 > /dev/null
echo "windows of ours: $(adb shell dumpsys window windows | grep -c 'Window{.*Pixel Mascots')"
adb shell dumpsys input | grep -A3 "Pixel Mascots" | grep -E "name=|frame=" | head -40 > $O/windows.txt
SIZE=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SIZE%x*} HI=${SIZE#*x}
echo "touch beside them:"; B=$(front); adb shell input tap $((W/2)) $((HI*45/100)); sleep 2; echo "  $B -> $(front)"
settings
home --es own '{"solid":false}' --ez out true; settings; sleep 3; shot 3-see-through
echo "touch through the see-through one:"; B=$(front); adb shell input tap $((W/2)) $((HI*45/100)); sleep 2; echo "  $B -> $(front)"
home --es own '{"solid":true}'
echo "keyboard:"; adb shell am start -W -a android.settings.APP_SEARCH_SETTINGS > /dev/null; sleep 4; shot 4-keyboard; adb logcat -d -s mascots | grep around | tail -4
adb shell input keyevent BACK; adb shell input keyevent HOME; sleep 5; shot 5-home
echo "drag:"; L=$(adb logcat -d -s mascots-at | tail -1 | sed 's/.*: //' | cut -d';' -f1); echo "  $L"
IFS=, read -r x y w h <<< "$L"
adb shell "screenrecord --time-limit 7 --bit-rate 6000000 /sdcard/b.mp4" & sleep 1
adb shell input draganddrop $((x+w/2)) $((y+h-40)) $((W/2)) $((HI/3)) 1500; wait
adb pull /sdcard/b.mp4 $O/drag.mp4 > /dev/null
echo "party:"; home --es run "store.world.together.play('party',store.world.pets[0],true)"; adb shell input keyevent HOME; sleep 5; shot 6-party
echo "load, nobody asked for anything:"; sleep 5; adb shell top -b -n 2 -d 5 | grep -E "mascots|surfaceflinger|webview|sandboxed" | tail -6
adb shell dumpsys meminfo $A | grep -E "TOTAL PSS|TOTAL RSS" | head -2
echo "wallpaper:"; home --ez out false; home --ez paper true; sleep 7; shot 7-preview
adb shell uiautomator dump /sdcard/u.xml > /dev/null; adb pull /sdcard/u.xml $O/u.xml > /dev/null
press() { local b; b=$(python3 -c "
import re,sys
t=open('$O/u.xml').read()
for m in re.finditer(r'<node[^>]*>',t):
  s=m.group(0)
  if re.search(sys.argv[1],s,re.I):
    b=list(map(int,re.findall(r'\d+',re.search(r'bounds=\"([^\"]*)',s).group(1))));print((b[0]+b[2])//2,(b[1]+b[3])//2);break
" "$1"); echo "  press $1 at $b"; [ -n "$b" ] && adb shell input tap $b; sleep 3; adb shell uiautomator dump /sdcard/u.xml > /dev/null; adb pull /sdcard/u.xml $O/u.xml > /dev/null; }
press 'text="Set wallpaper"'; shot 8-set; press 'text="Home (and lock )?screens?"|text="Home screen"'
adb shell input keyevent HOME; sleep 10; shot 9-wallpaper
adb shell screenrecord --time-limit 8 --bit-rate 6000000 /sdcard/c.mp4 && adb pull /sdcard/c.mp4 $O/wallpaper.mp4 > /dev/null
adb logcat -d | grep -E "mascots|AndroidRuntime|untrusted|Untrusted" | grep -v mascots-at | tail -60 > $O/log.txt
adb logcat -d -s mascots-at | tail -30 > $O/at.txt
grep -E "FATAL|ERR|Error|Untrusted|untrusted" $O/log.txt | head -20
exit 0
