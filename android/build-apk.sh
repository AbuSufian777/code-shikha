#!/bin/bash
# Builds a real installable CodeShikha APK (debug-signed, free, no Play Store).
# Same lightweight pattern as LinkShield BD: aapt2 + javac + d8 + apksigner,
# no Gradle and no AndroidX, so the APK stays tiny.
# Needs JDK 17 + Android SDK build-tools 34 + platform android-34.
# Env: JAVA_HOME, ANDROID_HOME (or ANDROID_SDK_ROOT)
# Optional env: VERSION_NAME (default 1.0.0), VERSION_CODE (default 100)
set -e
cd "$(dirname "$0")"
SDK="${ANDROID_HOME:-$ANDROID_SDK_ROOT}"
if [ -z "$SDK" ]; then echo "Set ANDROID_HOME to your Android SDK path"; exit 1; fi
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
export PATH="$JAVA_HOME/bin:$PATH"
VERSION_NAME="${VERSION_NAME:-1.0.0}"
VERSION_CODE="${VERSION_CODE:-100}"

# Always bundle the current web app so the APK works fully offline.
./sync-assets.sh

OUT=build; rm -rf "$OUT"; mkdir -p "$OUT/classes" "$OUT/dex" "$OUT/res"
"$BT/aapt2" compile --dir app/src/main/res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/unsigned.apk" -I "$ANDROID_JAR" \
  --manifest app/src/main/AndroidManifest.xml \
  -A app/src/main/assets \
  --min-sdk-version 24 --target-sdk-version 34 \
  --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" \
  "$OUT/res.zip"
"$JAVA_HOME/bin/javac" -encoding UTF-8 -source 17 -target 17 -cp "$ANDROID_JAR" \
  -d "$OUT/classes" $(find app/src/main/java -name '*.java')
"$BT/d8" --release --lib "$ANDROID_JAR" --output "$OUT/dex" \
  $(find "$OUT/classes" -name '*.class')
cd "$OUT" && zip -q -j unsigned.apk dex/classes.dex && cd ..
"$BT/zipalign" -f 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
if [ ! -f debug.keystore ]; then
  "$JAVA_HOME/bin/keytool" -genkeypair -keystore debug.keystore -storetype PKCS12 \
    -storepass android -keypass android \
    -alias codeshikha -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=CodeShikha, O=Abu Sufian, C=BD"
fi
"$BT/apksigner" sign --ks debug.keystore --ks-type PKCS12 \
  --ks-pass pass:android --key-pass pass:android \
  --out CodeShikha.apk "$OUT/aligned.apk"
"$BT/apksigner" verify --print-certs CodeShikha.apk
ls -lh CodeShikha.apk
