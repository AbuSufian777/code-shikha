# CodeShikha — Android APK 📱

Real installable Android app: one tap on the home screen, no browser,
works **fully offline** (the app asks for no internet permission at all).

- **One-click download:**
  https://github.com/AbuSufian777/code-shikha/releases/latest/download/CodeShikha.apk
- **Install:** tap the downloaded `CodeShikha.apk` → Android asks
  "Allow install from this source?" once → Install. That permission is
  only for installing this file.
- **What is inside:** a tiny WebView shell (no AndroidX, no Gradle)
  bundling the current web app from the repo root — 40 lessons in
  C, Python, Java, C++ and JavaScript, line by line, English + বাংলা,
  with quizzes and saved progress.
- **Signing:** debug-signed (free, same pattern as LinkShield BD). It is
  not a Play Store release build; Android may show an "unknown app"
  notice — that is normal for direct APKs. The debug keystore is kept in
  this folder so every release is signed with the same key and updates
  install over the old version.
- **iPhone/iPad:** Apple does not allow APKs. On iOS use Safari →
  Share → Add to Home Screen (the PWA install) on
  https://abusufian777.github.io/code-shikha/

## Build it yourself

Needs JDK 17 + Android SDK build-tools 34 + platform android-34:

```bash
export JAVA_HOME=/path/to/jdk17 ANDROID_HOME=/path/to/android-sdk
cd android
./build-apk.sh   # syncs web assets, then produces CodeShikha.apk
```

`sync-assets.sh` copies `index.html`, `app.js`, `style.css`,
`manifest.webmanifest` and the icons from the repo root into
`app/src/main/assets/`. GitHub Actions (`.github/workflows/build-apk.yml`)
does the same on every push to `main` and publishes the APK to the
`v1.0.0` GitHub Release.
