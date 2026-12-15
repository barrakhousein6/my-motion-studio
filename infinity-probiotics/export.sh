#!/bin/bash
set -eo pipefail
cd "$(dirname "$0")"
node render.cjs | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 60 -i - -i voice.mp3 -c:v libx264 -threads 2 -preset veryfast -crf 16 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "${1:-Infinity.mp4}"
