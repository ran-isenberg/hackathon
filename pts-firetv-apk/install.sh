#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
IP=${1:?usage: install.sh <fire-tv-ip>}
ADB=${ADB:-/Users/geoseong/Library/Android/sdk/platform-tools/adb}
$ADB connect $IP:5555
$ADB -s $IP:5555 install -r build/firestarter.apk
$ADB -s $IP:5555 shell monkey -p com.hackathon.firestarter -c android.intent.category.LEANBACK_LAUNCHER 1
