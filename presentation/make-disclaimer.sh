#!/usr/bin/env bash
# Records the closing disclaimer with Amazon Polly, read fast like a drug commercial.
# The deck plays assets/disclaimer.mp3 if it exists, otherwise it uses the browser voice.
# Needs AWS credentials. Usage: ./make-disclaimer.sh [voice-id]
set -euo pipefail
cd "$(dirname "$0")"

VOICE="${1:-Matthew}"
TEXT="Not official therapist advice. Side effects may include sleeping on the couch, separate Prime Video profiles, and finally knowing whether Die Hard is a Christmas movie. Ask your partner if FireStarter is right for you."

mkdir -p assets
aws polly synthesize-speech \
  --engine neural \
  --voice-id "$VOICE" \
  --output-format mp3 \
  --text-type ssml \
  --text "<speak><prosody rate=\"150%\">${TEXT}</prosody></speak>" \
  assets/disclaimer.mp3

echo "Wrote assets/disclaimer.mp3"
