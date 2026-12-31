package dev.dumiflex.mascots;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Insets;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Rect;
import android.graphics.drawable.Icon;
import android.hardware.HardwareBuffer;
import android.hardware.input.InputManager;
import android.media.Image;
import android.media.ImageReader;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.os.Looper;
import android.provider.Settings;
import android.util.Log;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import org.json.JSONObject;

/**
 * The mascots over other apps.
 *
 * <p>Android lets no touch through a window over other apps, unless it can be seen through by a fifth. So the page is drawn where
 * nobody sees it, and shown in small windows: the screen is a grid, and a square of it has a window while something of theirs is
 * in there. The squares never move, so nothing jumps while somebody walks. What is too big for that, a flood for example, is
 * shown in one window over everything, a little see-through, and touches go through it.
 */
public final class Over extends Service {
  static Over now;
  static int square = 56; // dp
  static float scale = 1; // how large they are drawn, against the screen
  static boolean hidden; // for measuring: drawn, but not shown
  private static final int SPARE = 6; // windows kept for the next square
  private final Handler main = new Handler(Looper.getMainLooper());
  private final Map<Integer, Square> squares = new HashMap<>();
  private final ArrayDeque<Square> spare = new ArrayDeque<>();
  private final ArrayDeque<Image> images = new ArrayDeque<>();
  private final Rect from = new Rect(), to = new Rect();
  private final Paint paint = new Paint();
  private WindowManager windows;
  private Stage stage;
  private ImageReader reader;
  private HandlerThread drawer;
  private Bitmap picture;
  private Everything everything;
  private View probe;
  private int side, w, h, across;
  private boolean solid = true, wide, off, full;

  @Override
  public IBinder onBind(Intent i) {
    return null;
  }

  static boolean allowed(Context c) {
    return Settings.canDrawOverlays(c);
  }

  @Override
  public void onCreate() {
    super.onCreate();
    now = this;
    NotificationManager n = getSystemService(NotificationManager.class);
    n.createNotificationChannel(new NotificationChannel("out", "Out and about", NotificationManager.IMPORTANCE_LOW));
    PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, Home.class), PendingIntent.FLAG_IMMUTABLE),
        home = PendingIntent.getService(this, 1, new Intent(this, Over.class).setAction("home"), PendingIntent.FLAG_IMMUTABLE);
    Notification note =
        new Notification.Builder(this, "out")
            .setSmallIcon(R.mipmap.icon)
            .setContentTitle("Your mascots are out")
            .setContentText("They walk over your other apps.")
            .setContentIntent(open)
            .addAction(new Notification.Action.Builder(Icon.createWithResource(this, R.mipmap.icon), "Send them home", home).build())
            .setOngoing(true)
            .build();
    if (Build.VERSION.SDK_INT >= 34) startForeground(1, note, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
    else startForeground(1, note);
    IntentFilter f = new IntentFilter(Intent.ACTION_SCREEN_OFF);
    f.addAction(Intent.ACTION_SCREEN_ON);
    registerReceiver(screen, f);
    if (allowed(this)) begin();
    else stopSelf();
  }

  @Override
  public int onStartCommand(Intent i, int flags, int id) {
    if (i != null && "home".equals(i.getAction())) stopSelf();
    return START_NOT_STICKY;
  }

  /** They run a race, and the pictures that get onto the screen are counted: the most there were in one second. */
  void measure(java.util.function.IntConsumer say) {
    run("store.world.together.start('race',store.world.pets[0])");
    int[] most = {0}, left = {8};
    main.postDelayed(
        new Runnable() {
          @Override
          public void run() {
            if (left[0] < 8) most[0] = Math.max(most[0], shown);
            shown = 0;
            if (left[0]-- > 0 && stage != null) main.postDelayed(this, 1000);
            else say.accept(most[0]);
          }
        },
        1000);
  }

  void run(String script) {
    if (stage != null) stage.run(script);
  }

  private final BroadcastReceiver screen =
      new BroadcastReceiver() {
        @Override
        public void onReceive(Context c, Intent i) {
          off = Intent.ACTION_SCREEN_OFF.equals(i.getAction());
          rest();
        }
      };

  private void rest() {
    if (stage == null) return;
    stage.rest(off || full);
    if (off || full) {
      for (Square s : squares.values()) put(s, false);
      squares.clear();
      wide = false;
      see();
    } else stage.run("window.again&&again()");
  }

  private void begin() {
    Context c = createDisplayContext(getSystemService(android.hardware.display.DisplayManager.class).getDisplay(0)).createWindowContext(WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, null);
    windows = c.getSystemService(WindowManager.class);
    Rect b = windows.getMaximumWindowMetrics().getBounds();
    w = b.width();
    h = b.height();
    int dpi = getResources().getConfiguration().densityDpi;
    side = Math.round(square * dpi / 160f);
    across = w / side + 1;
    solid = solidIn(Kept.read(this));
    reader = ImageReader.newInstance(Math.round(w * scale), Math.round(h * scale), PixelFormat.RGBA_8888, 6, HardwareBuffer.USAGE_GPU_SAMPLED_IMAGE | HardwareBuffer.USAGE_GPU_COLOR_OUTPUT);
    drawer = new HandlerThread("pictures");
    drawer.start();
    reader.setOnImageAvailableListener(this::take, new Handler(drawer.getLooper()));
    everything = new Everything(c);
    WindowManager.LayoutParams p = where(0, 0, w, h);
    p.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
    p.alpha = Build.VERSION.SDK_INT >= 31 ? getSystemService(InputManager.class).getMaximumObscuringOpacityForTouch() : 1;
    everything.setVisibility(View.GONE);
    windows.addView(everything, p);
    look(c);
    stage = new Stage(this, reader.getSurface(), Math.round(w * scale), Math.round(h * scale), Math.round(dpi * scale), "over", new Says());
    Kept.hear(ear);
    main.postDelayed(ask, 500);
  }

  private void finish() {
    if (stage == null) return;
    Kept.leave(ear);
    main.removeCallbacks(ask);
    heard.clear();
    reader.setOnImageAvailableListener(null, null);
    drawer.quitSafely();
    stage.end();
    stage = null;
    for (Square s : squares.values()) windows.removeViewImmediate(s);
    for (Square s : spare) windows.removeViewImmediate(s);
    squares.clear();
    spare.clear();
    windows.removeViewImmediate(everything);
    windows.removeViewImmediate(probe);
    picture = null;
    while (!images.isEmpty()) images.poll().close();
    reader.close();
  }

  private final java.util.function.Consumer<String> ear =
      own -> {
        solid = solidIn(own);
        for (Square s : squares.values()) s.invalidate();
        see();
      };

  private static boolean solidIn(String own) {
    try {
      return new JSONObject(own).optBoolean("solid", true);
    } catch (Exception e) {
      return true;
    }
  }

  @Override
  public void onConfigurationChanged(Configuration c) {
    super.onConfigurationChanged(c);
    if (windows == null) return;
    Rect b = windows.getMaximumWindowMetrics().getBounds();
    if (b.width() == w && b.height() == h) return;
    finish();
    begin();
  }

  @Override
  public void onDestroy() {
    unregisterReceiver(screen);
    finish();
    now = null;
    Kept.tell(Kept.read(this));
    super.onDestroy();
  }

  /* ---- what the system does around them ---- */

  /** A window nobody sees or touches, which hears of the bars and the keyboard. */
  private void look(Context c) {
    probe = new View(c);
    WindowManager.LayoutParams p = new WindowManager.LayoutParams(1, WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_ALT_FOCUSABLE_IM | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS, PixelFormat.TRANSPARENT);
    p.gravity = Gravity.TOP | Gravity.LEFT;
    p.softInputMode = WindowManager.LayoutParams.SOFT_INPUT_ADJUST_NOTHING;
    p.setFitInsetsTypes(0);
    p.alpha = 0;
    p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
    probe.setOnApplyWindowInsetsListener(
        (v, i) -> {
          around("probe", i);
          return i;
        });
    windows.addView(probe, p);
  }

  private int bottom = -1, top = -1, shown;
  private final Map<String, String> heard = new HashMap<>();

  /**
   * The system doesn't tell every window each time. So several are listened to, and it is asked twice a second as well: whoever
   * has something new to say is right.
   */
  private void around(String who, WindowInsets i) {
    if (i == null) return;
    Insets bars = i.getInsetsIgnoringVisibility(WindowInsets.Type.systemBars()), keys = i.getInsets(WindowInsets.Type.ime());
    boolean f = !i.isVisible(WindowInsets.Type.statusBars());
    int b = Math.max(bars.bottom, keys.bottom);
    String now = bars.top + "," + bars.bottom + "," + keys.bottom + "," + f;
    if (now.equals(heard.put(who, now))) return;
    Log.i("mascots", "around, " + who + ": bottom " + bars.bottom + ", keyboard " + keys.bottom + ", full " + f);
    if (b != bottom || bars.top != top) {
      bottom = b;
      top = bars.top;
      if (stage != null) stage.run("window.edges&&edges(" + top * scale + "," + bottom * scale + ")");
    }
    if (f != full) {
      full = f;
      rest();
    }
  }

  private final Runnable ask =
      new Runnable() {
        @Override
        public void run() {
          if (stage == null) return;
          if (!off) around("asked", windows.getCurrentWindowMetrics().getWindowInsets());
          main.postDelayed(this, 500);
        }
      };

  /** What the page says. */
  final class Says {
    @JavascriptInterface
    public String own() {
      return Kept.read(Over.this);
    }

    @JavascriptInterface
    public String edges() {
      return "[" + Math.max(0, top) * scale + "," + Math.max(0, bottom) * scale + "]";
    }

    /** Where they are: `x,y,w,h;…` in pixels, and whether there is something too big for squares. */
    @JavascriptInterface
    public void at(String boxes, boolean big) {
      main.post(() -> place(boxes, big));
    }

    @JavascriptInterface
    public void open() {
      main.post(() -> startActivity(new Intent(Over.this, Home.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)));
    }
  }

  /* ---- the windows ---- */

  private void place(String boxes, boolean big) {
    if (stage == null || off || full) return;
    Set<Integer> want = new HashSet<>();
    if (hidden) boxes = "";
    for (String s : boxes.split(";")) {
      if (s.isEmpty()) continue;
      String[] a = s.split(",");
      int ax = Math.round(Integer.parseInt(a[0]) / scale), ay = Math.round(Integer.parseInt(a[1]) / scale), x0 = Math.max(0, ax), y0 = Math.max(0, ay), x1 = Math.min(w, ax + Math.round(Integer.parseInt(a[2]) / scale)), y1 = Math.min(h, ay + Math.round(Integer.parseInt(a[3]) / scale));
      if (x1 <= x0 || y1 <= y0) continue;
      /* counted from the bottom, where they mostly are: then somebody standing there is in one row */
      for (int r = (h - y1) / side; r <= (h - y0 - 1) / side; r++) for (int q = x0 / side; q <= (x1 - 1) / side; q++) want.add(r * across + q);
    }
    for (Integer k : squares.keySet().toArray(new Integer[0]))
      if (!want.contains(k)) put(squares.remove(k), false);
    for (Integer k : want)
      if (!squares.containsKey(k)) {
        Square s = spare.isEmpty() ? new Square(this) : spare.poll();
        s.x = (k % across) * side;
        s.y = h - (k / across + 1) * side;
        squares.put(k, s);
        put(s, true);
      }
    if (Log.isLoggable("mascots-at", Log.DEBUG)) Log.d("mascots-at", squares.size() + " squares, big " + big + ": " + boxes);
    if (big != wide) {
      wide = big;
      see();
    }
    if (wide) everything.invalidate();
  }

  private void see() {
    if (everything != null) everything.setVisibility((wide || !solid) && !hidden && !off && !full ? View.VISIBLE : View.GONE);
  }

  private WindowManager.LayoutParams where(int x, int y, int w, int h) {
    WindowManager.LayoutParams p = new WindowManager.LayoutParams(w, h, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED, PixelFormat.TRANSLUCENT);
    p.gravity = Gravity.TOP | Gravity.LEFT;
    p.x = x;
    p.y = y;
    p.setFitInsetsTypes(0);
    p.windowAnimations = 0;
    p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
    p.setTitle("Pixel Mascots");
    return p;
  }

  private void put(Square s, boolean on) {
    if (on) {
      s.setVisibility(View.VISIBLE);
      if (s.isAttachedToWindow() || s.there) windows.updateViewLayout(s, where(s.x, s.y, side, side));
      else windows.addView(s, where(s.x, s.y, side, side));
      s.there = true;
      s.drawn = s.seen = false;
      s.invalidate();
    } else if (spare.size() < SPARE) {
      s.setVisibility(View.GONE);
      spare.add(s);
    } else windows.removeViewImmediate(s);
  }

  /** The next picture of the page is there. Waiting until it is finished happens beside the main thread. */
  private void take(ImageReader r) {
    Image i;
    try {
      i = r.acquireLatestImage();
      if (i == null) return;
      if (Build.VERSION.SDK_INT >= 33) i.getFence().awaitForever();
    } catch (Exception e) {
      Log.w("mascots", e);
      return;
    }
    main.post(() -> show(r, i));
  }

  /** The one before is kept until nobody can be drawing it any more. */
  private void show(ImageReader r, Image i) {
    if (r != reader || stage == null) {
      i.close();
      return;
    }
    try (HardwareBuffer b = i.getHardwareBuffer()) {
      picture = Bitmap.wrapHardwareBuffer(b, null);
    }
    images.add(i);
    shown++;
    while (images.size() > 2) images.poll().close();
    for (Square s : squares.values()) s.invalidate();
    if (everything.getVisibility() == View.VISIBLE) everything.invalidate();
  }

  private final class Square extends View {
    int x, y;
    boolean there, drawn, seen;

    Square(Context c) {
      super(c);
    }

    @Override
    protected void onDraw(Canvas c) {
      if (!drawn) {
        drawn = true;
        main.postDelayed(
            () -> {
              seen = drawn;
              if (wide) everything.invalidate();
            },
            100);
      }
      if (picture == null || !solid) return;
      to.set(0, Math.max(0, -y), Math.min(w, x + side) - x, side);
      from.set(Math.round(x * scale), Math.round((y + to.top) * scale), Math.round((x + to.right) * scale), Math.round((y + side) * scale));
      c.drawBitmap(picture, from, to, paint);
    }

    @Override
    public boolean onTouchEvent(MotionEvent e) {
      MotionEvent m = MotionEvent.obtain(e);
      m.offsetLocation(x, y);
      if (scale != 1) m.setLocation(m.getX() * scale, m.getY() * scale);
      if (stage != null) stage.touch(m);
      m.recycle();
      return true;
    }
  }

  /** Lies under the squares, and leaves them out once they are on the screen. */
  private final class Everything extends View {
    Everything(Context c) {
      super(c);
    }

    @Override
    protected void onDraw(Canvas c) {
      if (picture == null) return;
      if (solid) for (Square s : squares.values()) if (s.seen) c.clipOutRect(s.x, s.y, s.x + side, s.y + side);
      to.set(0, 0, w, h);
      c.drawBitmap(picture, null, to, paint);
    }
  }
}
