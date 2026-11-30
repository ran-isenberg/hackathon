# FireStarter APK
- Rebuild: `cd hackathon/pts-firetv-apk && ./build.sh` (re-copies ../pts-firetv-web/* into assets/www)
- Install: `./install.sh <fire-tv-ip>` (adb connect :5555, install -r, monkey launch via LEANBACK_LAUNCHER)
- Output: `build/firestarter.apk` (13K with the placeholder index.html; grows with web assets, limit 150MB)
- Debug keystore: `debug.keystore` (pass `android`), gitignored.
- Verified: `apksigner verify` OK (v2, v3; v1 is skipped by apksigner automatically since minSdk 25 >= 24). `aapt2 dump badging`: package com.hackathon.firestarter, minSdk 25, launchable-activity and leanback-launchable-activity, touchscreen/leanback not required.
- Not verified: emulator run (AVDs exist: Pixel_6_Pro_API_33, S25U_like_API36, skipped for time); no real device test. 
- Note: pts-firetv-web did not exist, so a placeholder index.html was created there; the other agent should overwrite it.
