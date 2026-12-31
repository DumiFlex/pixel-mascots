package dev.dumiflex.mascots;

import android.content.Context;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.function.Consumer;

/** What was chosen in the app, as one piece of JSON, and everybody who wants to hear when it changes. */
final class Kept {
  private static final Set<Consumer<String>> EARS = new LinkedHashSet<>();

  static String read(Context c) {
    return c.getSharedPreferences("kept", 0).getString("own", "{}");
  }

  static void write(Context c, String own) {
    c.getSharedPreferences("kept", 0).edit().putString("own", own).apply();
    tell(own);
  }

  static void tell(String own) {
    for (Consumer<String> e : EARS.toArray(new Consumer[0])) e.accept(own);
  }

  static void hear(Consumer<String> e) {
    EARS.add(e);
  }

  static void leave(Consumer<String> e) {
    EARS.remove(e);
  }
}
