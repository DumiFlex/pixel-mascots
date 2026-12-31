package dev.dumiflex.mascots;

import android.content.Intent;
import android.graphics.Insets;
import android.service.wallpaper.WallpaperService;
import android.view.MotionEvent;
import android.view.SurfaceHolder;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.os.Handler;
import android.os.Looper;

/** The mascots behind the icons of the home screen. */
public final class Paper extends WallpaperService {
  @Override
  public Engine onCreateEngine() {
    return new Den();
  }

  private final class Den extends Engine {
    private Stage stage;
    private int top, bottom;

    @Override
    public void onCreate(SurfaceHolder h) {
      super.onCreate(h);
      setTouchEventsEnabled(true);
    }

    @Override
    public void onSurfaceChanged(SurfaceHolder h, int format, int w, int hi) {
      if (stage != null) stage.end();
      stage = new Stage(Paper.this, h.getSurface(), w, hi, getResources().getConfiguration().densityDpi, isPreview() ? "paper&preview" : "paper", new Says());
      stage.rest(!isVisible());
    }

    @Override
    public void onSurfaceDestroyed(SurfaceHolder h) {
      if (stage != null) stage.end();
      stage = null;
    }

    @Override
    public void onVisibilityChanged(boolean on) {
      if (stage != null) stage.rest(!on);
    }

    @Override
    public void onTouchEvent(MotionEvent e) {
      if (stage != null) stage.touch(e);
    }

    @Override
    public void onApplyWindowInsets(WindowInsets i) {
      Insets b = i.getInsetsIgnoringVisibility(WindowInsets.Type.systemBars());
      top = b.top;
      bottom = b.bottom;
      if (stage != null) stage.run("window.edges&&edges(" + top + "," + bottom + ",false)");
    }

    final class Says {
      @JavascriptInterface
      public String own() {
        return Kept.read(Paper.this);
      }

      @JavascriptInterface
      public String edges() {
        return "[" + top + "," + bottom + "]";
      }

      @JavascriptInterface
      public boolean out() {
        return Over.now != null;
      }

      @JavascriptInterface
      public void at(String boxes, boolean big) {}

      @JavascriptInterface
      public void open() {
        new Handler(Looper.getMainLooper()).post(() -> startActivity(new Intent(Paper.this, Home.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)));
      }
    }
  }
}
