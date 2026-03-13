#!/bin/bash
# New Tab Changer 확장 프로그램 패키징 스크립트

VERSION=$(grep -o '"version": "[^"]*"' manifest.json | cut -d'"' -f4)
OUTPUT="newtabchanger-v${VERSION}.zip"

rm -f "$OUTPUT"
powershell -Command "Compress-Archive -Path manifest.json, newtab.html, newtab.js, options.html, options.js -DestinationPath '$OUTPUT' -Force"

echo "패키징 완료: $OUTPUT"
