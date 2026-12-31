#!/usr/bin/env bash
# Makes out/pixel-mascots.apk, and out/try.apk for try/try.sh, with nothing but Google's own tools: ANDROID_HOME, with build-tools and a platform.
set -euo pipefail
cd "$(dirname "$0")"
T=$(ls -d "$ANDROID_HOME"/build-tools/3[5-9]* | sort -V | tail -1)
P=$(ls -d "$ANDROID_HOME"/platforms/android-3[5-9]* | sort -V | tail -1)/android.jar
rm -rf out && mkdir -p out/classes out/dex out/gen
node build.mjs
"$T/aapt2" compile --dir res -o out/res.zip
link() { "$T/aapt2" link -I "$P" --manifest AndroidManifest.xml -A assets --java out/gen --custom-package dev.dumiflex.mascots "$@" out/res.zip; }
link -o out/pixel-mascots.bare
link --debug-mode -o out/try.bare
javac -nowarn --release 17 -cp "$P" -d out/classes $(find java out/gen -name '*.java')
"$T/d8" --lib "$P" --min-api 30 --output out/dex $(find out/classes -name '*.class')
# Only for trying out: the same key each time, so a newer one can be put over it. It is worth nothing to anybody else.
[ -f tryout.keystore ] || keytool -genkeypair -keystore tryout.keystore -storepass tryout -keypass tryout -alias tryout -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Pixel Mascots try-out" 2>/dev/null
for n in pixel-mascots try; do
  (cd out/dex && zip -q "../$n.bare" classes.dex)
  "$T/zipalign" -f 4 "out/$n.bare" "out/$n.even"
  "$T/apksigner" sign --ks tryout.keystore --ks-pass pass:tryout --out "out/$n.apk" "out/$n.even"
done
ls -l out/*.apk
