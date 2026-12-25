#!/bin/bash
# tts.sh ep002 ...  -> build/<ep>/voice.wav + lip.json ($TTS_PY python with sherpa-onnx, $TTS_MODEL model dir)
cd "$(dirname "$0")"
for e in "$@";do node shot.js events $e && $TTS_PY voice.py build/$e/lines.json build/$e/voice.wav build/$e/lip.json || exit 1;done
