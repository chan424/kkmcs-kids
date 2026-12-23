#!/bin/sh
# Builds the signed APK and the Play Store bundle. Needs JAVA_HOME, ANDROID_HOME and GRADLE (path to gradle).
# Usage: tools/build-android.sh <short work folder> [gradle tasks]
set -e; W="$1"; shift; mkdir -p "$W/android" "$W/web"; cp -ru web/. "$W/web/"; rm -rf "$W/android/app/src"; cp -r android/. "$W/android/"
cd "$W/android"; "$GRADLE" --console=plain -q ${@:-:app:assembleRelease :app:bundleRelease :app:lintRelease}
