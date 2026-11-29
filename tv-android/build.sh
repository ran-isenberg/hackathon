#!/bin/sh
# Builds build/firestarter.apk without Gradle. Run from anywhere.
set -eu
cd "$(dirname "$0")"

SDK="${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}"
BT="$SDK/build-tools/36.0.0"
JAR="$SDK/platforms/android-36/android.jar"
export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/opt/openjdk@17}"
export PATH="$JAVA_HOME/bin:$PATH"

rm -rf build/classes build/*.apk build/classes.dex
mkdir -p build/classes

"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/unaligned.apk --manifest AndroidManifest.xml -I "$JAR" build/res.zip
javac -source 8 -target 8 -Xlint:-options -classpath "$JAR" -d build/classes src/com/firestarter/tv/*.java
"$BT/d8" --lib "$JAR" --min-api 22 --output build $(find build/classes -name '*.class')
(cd build && zip -q -j unaligned.apk classes.dex)
"$BT/zipalign" -f 4 build/unaligned.apk build/firestarter.apk

[ -f build/debug.keystore ] || keytool -genkeypair -keystore build/debug.keystore -storepass android -keypass android \
  -alias debug -keyalg RSA -keysize 2048 -validity 365 -dname "CN=FireStarter Debug"
"$BT/apksigner" sign --ks build/debug.keystore --ks-pass pass:android --key-pass pass:android build/firestarter.apk
"$BT/apksigner" verify build/firestarter.apk
echo "built $(pwd)/build/firestarter.apk"
