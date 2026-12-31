package dev.dumiflex.mascots;

import android.annotation.SuppressLint;
import android.app.Presentation;
import android.content.Context;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.ColorDrawable;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.util.Log;
import android.view.MotionEvent;
import android.view.Surface;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import java.util.function.Consumer;
import org.json.JSONObject;

/** The page with the mascots, drawn onto any surface: a web page has to be in a window, so it gets one on a display of its own. */
final class Stage {
  private final Context context;
  private final VirtualDisplay display;
  private final Presentation window;
  final WebView web;
  private final Consumer<String> ear = own -> run("window.own&&own(" + JSONObject.quote(own) + ")");

  /** says: what the page can call, as `phone`. query: how the page starts. */
  @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
  Stage(Context context, Surface surface, int w, int h, int dpi, String query, Object says) {
    this.context = context;
    display =
        context
            .getSystemService(DisplayManager.class)
            .createVirtualDisplay("mascots", w, h, dpi, surface, DisplayManager.VIRTUAL_DISPLAY_FLAG_OWN_CONTENT_ONLY | DisplayManager.VIRTUAL_DISPLAY_FLAG_PRESENTATION);
    window = new Presentation(context, display.getDisplay(), android.R.style.Theme_Translucent_NoTitleBar_Fullscreen);
    window.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
    window.getWindow().setFormat(PixelFormat.TRANSLUCENT);
    window.getWindow().addFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
    window.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_DIM_BEHIND);
    web = new WebView(window.getContext());
    setUp(web);
    web.addJavascriptInterface(says, "phone");
    window.setContentView(web);
    window.show();
    web.loadUrl("file:///android_asset/stage.html?" + query);
    Kept.hear(ear);
  }

  @SuppressLint("SetJavaScriptEnabled")
  static void setUp(WebView web) {
    web.setBackgroundColor(Color.TRANSPARENT);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setTextZoom(100);
    web.setWebChromeClient(
        new WebChromeClient() {
          @Override
          public boolean onConsoleMessage(ConsoleMessage m) {
            Log.i("mascots", m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
            return true;
          }
        });
  }

  void run(String script) {
    web.post(() -> web.evaluateJavascript("try{" + script + "}catch(e){console.log(String(e.stack||e))}", null));
  }

  /** A finger, in pixels of the stage. */
  void touch(MotionEvent e) {
    web.dispatchTouchEvent(e);
  }

  /** Nobody can see them: nothing is drawn, and nothing runs. */
  void rest(boolean on) {
    if (on) web.onPause();
    else web.onResume();
  }

  void end() {
    Kept.leave(ear);
    window.dismiss();
    web.destroy();
    display.release();
  }
}
