/* What plays, as far as they need to know: 'music', 'video' or false. Browsers call everything music, a film as well, so it goes by
   the program it comes out of: a browser or a video player is most often something to watch. What plays in it isn't asked for. */
const WATCHES = [
    /chrom(e|ium)|edge|firefox|mozilla|librewolf|waterfox|floorp|brave|opera|vivaldi|thorium|browser|epiphany|falkon|konqueror/i,
    /(^|[^a-z])(zen|arc)([^a-z]|$)/i,
    /^[0-9a-f]{16}$/i, // what Firefox and its relatives are called on Windows
    /vlc|mpv|mpc-(hc|be)|potplayer|smplayer|haruna|celluloid|totem|kodi|plex|jellyfin|netflix|disney|primevideo|zunevideo|twitch/i,
  ],
  kindOf = id => (WATCHES.some(r => r.test(id)) ? 'video' : 'music');

/* Everything that could play, by what it is called. tell hears what plays now, when that changes */
export function plays(tell) {
  const on = new Map();
  let last = null;
  const say = () => {
    const l = [...on.values()],
      is = l.includes('music') ? 'music' : l.includes('video') && 'video';
    if (is !== last) tell((last = is));
  };
  return {
    say,
    /* video: it says itself that it is one */
    set(key, playing, { id = key, video = false } = {}) {
      on.set(key, playing && (video ? 'video' : kindOf(id)));
      say();
    },
    gone(key) {
      on.delete(key);
      say();
    },
  };
}
