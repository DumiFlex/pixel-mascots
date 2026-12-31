package dev.dumiflex.mascots;

import android.Manifest;
import android.app.Activity;
import android.app.WallpaperManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.WindowInsets;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.FrameLayout;

/** Where you choose who comes, and let them out. */
public final class Home extends Activity {
  private WebView web;
  private boolean asked;

  @Override
  protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    Stage.setUp(web);
    web.setBackgroundColor(0xfffdf6e3);
    web.addJavascriptInterface(new Says(), "phone");
    FrameLayout f = new FrameLayout(this);
    f.setBackgroundColor(0xfffdf6e3);
    f.addView(web);
    f.setOnApplyWindowInsetsListener(
        (v, i) -> {
          Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
          v.setPadding(s.left, s.top, s.right, s.bottom);
          return WindowInsets.CONSUMED;
        });
    setContentView(f);
    getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
    web.loadUrl("file:///android_asset/home.html");
    if (Build.VERSION.SDK_INT >= 33) requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, 1);
    web.postDelayed(() -> told(getIntent()), 1500);
  }

  @Override
  protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    told(i);
  }

  /** Only in the version for try/try.sh, which can be debugged: what is chosen, and whether they are out. */
  private void told(Intent i) {
    if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) == 0) return;
    if (i.hasExtra("url")) web.loadUrl("file:///android_asset/" + i.getStringExtra("url"));
    if (i.hasExtra("square")) Over.square = i.getIntExtra("square", 56);
    if (i.hasExtra("scale")) Over.scale = i.getFloatExtra("scale", 1);
    if (i.hasExtra("hidden")) Over.hidden = i.getBooleanExtra("hidden", false);
    if (i.hasExtra("own")) Kept.write(this, i.getStringExtra("own"));
    if (i.hasExtra("out")) out(i.getBooleanExtra("out", false));
    if (i.hasExtra("paper")) new Says().paper();
    if (i.hasExtra("full")) {
      if (i.getBooleanExtra("full", false)) getWindow().getInsetsController().hide(WindowInsets.Type.systemBars());
      else getWindow().getInsetsController().show(WindowInsets.Type.systemBars());
    }
    if (i.hasExtra("keys")) web.postDelayed(() -> { web.requestFocus(); web.evaluateJavascript("{const i=document.createElement('input');document.body.prepend(i);i.focus()}", null); getSystemService(InputMethodManager.class).showSoftInput(web, 0); }, 500);
    if (i.hasExtra("here")) web.evaluateJavascript(i.getStringExtra("here"), null);
    if (i.hasExtra("measure")) web.evaluateJavascript("document.getElementById('measure').click()", null);
    if (i.hasExtra("run") && Over.now != null) Over.now.run(i.getStringExtra("run"));
  }

  @Override
  protected void onResume() {
    super.onResume();
    if (asked && Over.allowed(this)) out(true);
    asked = false;
    tell();
  }

  private void tell() {
    web.postDelayed(() -> web.evaluateJavascript("window.fresh&&fresh()", null), 150);
  }

  private void out(boolean on) {
    if (!on) stopService(new Intent(this, Over.class));
    else if (Over.allowed(this)) startForegroundService(new Intent(this, Over.class));
    else {
      asked = true;
      startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName())));
    }
    tell();
    web.postDelayed(() -> Kept.tell(Kept.read(this)), 300);
  }

  final class Says {
    @JavascriptInterface
    public String own() {
      return Kept.read(Home.this);
    }

    @JavascriptInterface
    public void keep(String own) {
      runOnUiThread(() -> Kept.write(Home.this, own));
    }

    @JavascriptInterface
    public boolean out() {
      return Over.now != null;
    }

    @JavascriptInterface
    public void out(boolean on) {
      runOnUiThread(() -> Home.this.out(on));
    }

    @JavascriptInterface
    public void measure() {
      runOnUiThread(
          () -> {
            if (Over.now != null) Over.now.measure(n -> web.evaluateJavascript("window.measured&&measured(" + n + ")", null));
          });
    }

    @JavascriptInterface
    public void paper() {
      runOnUiThread(() -> startActivity(new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT, new ComponentName(Home.this, Paper.class))));
    }
  }
}
