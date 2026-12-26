#!/bin/bash
# up.sh <file> <signed url> : resumable upload to the user's vidIQ library
N=$(stat -c %s "$1")
X=$(curl -q -sS -g -m 60 -o /dev/null -D - -X POST -H "x-goog-resumable: start" -H "x-upload-content-type: video/mp4" -H "x-upload-content-length: $N" -H "Content-Length: 0" "$2" | tr -d '\r' | sed -n 's/^[Ll]ocation: *//p' | tail -1)
[ -n "$X" ] || { echo "$1 no session"; exit 1; }
echo "$1 $(curl -q -sS -g -o /dev/null -w '%{http_code}' -T "$1" "$X")"
