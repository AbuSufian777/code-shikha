#!/bin/bash
# Copy the current web app into the Android assets folder so the APK
# always bundles the latest lessons. Run after changing any web file;
# build-apk.sh calls this automatically.
set -e
cd "$(dirname "$0")"
ROOT=..
ASSETS=app/src/main/assets
mkdir -p "$ASSETS"
for f in index.html app.js style.css manifest.webmanifest icon.svg icon-192.png icon-512.png; do
  cp "$ROOT/$f" "$ASSETS/$f"
done
echo "Synced web assets -> android/$ASSETS"
ls -lh "$ASSETS"
