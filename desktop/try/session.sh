#!/bin/bash
# A Linux desktop in a window nobody sees, and the try-out in it:
#   desktop/try/session.sh xfce|gnome|kde desktop/dist/linux-unpacked/pixel-mascots desktop/dist/try
# xfce is an X server with everything the app can do there. gnome and kde run under Wayland, in a window of that X server.
# Needs xvfb, xdotool, imagemagick and dbus, and xfwm4, mutter (up to 48) or kwin-wayland (Plasma 6) with waybar.
set -u
which=$1 app=$(realpath "$2") out=$3
here=$(dirname "$(realpath "$0")")
export XDG_RUNTIME_DIR=$(mktemp -d) LANG=C.UTF-8 NO_AT_BRIDGE=1
chmod 700 "$XDG_RUNTIME_DIR"
export TRY_HOST=:$((RANDOM % 400 + 100))
Xvfb "$TRY_HOST" -screen 0 1280x800x24 > /dev/null 2>&1 &
sleep 1
export DISPLAY=$TRY_HOST
{
  echo '#!/bin/bash'
  [ "$which" = xfce ] || echo 'export XDG_SESSION_TYPE=wayland'
  # KDE only makes room for panels that are Wayland's own
  [ "$which" = kde ] && echo "export TRY_BAR=own; waybar -c '$XDG_RUNTIME_DIR/bar.json' > /dev/null 2>&1 & sleep 2"
  echo "code=0; for t in ${TRY:-try over moments parcel drag frame stream back quick}; do node '$here/'\$t.mjs '$app' '$out' --keys || code=1; done"
  echo "echo \$code > '$XDG_RUNTIME_DIR/code'"
} > "$XDG_RUNTIME_DIR/in.sh"
chmod +x "$XDG_RUNTIME_DIR/in.sh"
echo '{"layer":"top","position":"bottom","height":40,"modules-left":["clock"]}' > "$XDG_RUNTIME_DIR/bar.json"
case $which in
  xfce)
    export XDG_SESSION_TYPE=x11 XDG_CURRENT_DESKTOP=XFCE
    dbus-run-session -- bash -c "xfwm4 --compositor=on > /dev/null 2>&1 & sleep 3; exec '$XDG_RUNTIME_DIR/in.sh'"
    ;;
  gnome)
    export XDG_CURRENT_DESKTOP=GNOME MUTTER_DEBUG_DUMMY_MODE_SPECS=1280x800
    dbus-run-session -- mutter --wayland --nested -- "$XDG_RUNTIME_DIR/in.sh"
    ;;
  kde)
    export XDG_CURRENT_DESKTOP=KDE
    dbus-run-session -- kwin_wayland --x11-display "$TRY_HOST" --width 1280 --height 800 --xwayland --no-lockscreen \
      --exit-with-session "$XDG_RUNTIME_DIR/in.sh"
    ;;
esac
kill %1
exit "$(cat "$XDG_RUNTIME_DIR/code" 2> /dev/null || echo 1)"
