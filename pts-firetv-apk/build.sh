#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME=/Library/Java/JavaVirtualMachines/jdk-17.jdk/Contents/Home
export PATH="$JAVA_HOME/bin:$PATH"
SDK=/Users/geoseong/Library/Android/sdk
BT=$SDK/build-tools/34.0.0
AJ=$SDK/platforms/android-30/android.jar
rm -rf build/tmp build/firestarter.apk; mkdir -p build/tmp/classes build/tmp/assets/www
cp -R ../pts-firetv-web/. build/tmp/assets/www/
$BT/aapt2 compile --dir res -o build/tmp/res.zip
javac -source 8 -target 8 -Xlint:-options -cp "$AJ" -d build/tmp/classes src/com/hackathon/firestarter/*.java
$BT/d8 --min-api 25 --lib "$AJ" --output build/tmp $(find build/tmp/classes -name '*.class')
$BT/aapt2 link -o build/tmp/base.apk -I "$AJ" --manifest AndroidManifest.xml \
  --min-sdk-version 25 --target-sdk-version 30 -A build/tmp/assets build/tmp/res.zip
(cd build/tmp && zip -q -u base.apk classes.dex 2>/dev/null || zip -q base.apk classes.dex)
$BT/zipalign -f -p 4 build/tmp/base.apk build/tmp/aligned.apk
KS=debug.keystore
[ -f $KS ] || keytool -genkeypair -keystore $KS -storepass android -keypass android -alias debug \
  -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
$BT/apksigner sign --ks $KS --ks-pass pass:android --key-pass pass:android \
  --v1-signing-enabled true --v2-signing-enabled true --out build/firestarter.apk build/tmp/aligned.apk
rm -rf build/tmp
ls -lh build/firestarter.apk
