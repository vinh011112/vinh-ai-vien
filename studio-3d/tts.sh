#!/bin/bash
# tts.sh ep002 ...  -> build/<ep>/voice.wav + lip.json ($TTS_PY python with sherpa-onnx, $TTS_MODEL model dir)
cd "$(dirname "$0")"
for e in "$@";do rm -f "build/$e/dur.json"; node shot.js events $e >/dev/null; if grep -q '"key"' build/$e/lines.json;then $TTS_PY voice.py build/$e/lines.json build/$e/dur.json --do || exit 1;fi; node shot.js events $e && $TTS_PY voice.py build/$e/lines.json build/$e/voice.wav build/$e/lip.json || exit 1;done
