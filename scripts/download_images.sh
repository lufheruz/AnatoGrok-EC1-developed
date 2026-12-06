#!/bin/bash
# Descarga las 60 imágenes del Drive a public/images/anato/
DEST="public/images/anato"
mkdir -p "$DEST"
COUNT=0
FAIL=0
while IFS=$'\t' read -r fid name; do
  [ -z "$fid" ] && continue
  OUT="$DEST/$name"
  if [ -f "$OUT" ] && [ -s "$OUT" ]; then
    COUNT=$((COUNT+1))
    continue
  fi
  curl -sL "https://drive.usercontent.google.com/download?id=${fid}&export=download&confirm=t" -o "$OUT" --max-time 60 2>/dev/null
  if [ -s "$OUT" ]; then
    SIZE=$(stat -c%s "$OUT" 2>/dev/null || echo 0)
    if [ "$SIZE" -gt 1000 ]; then
      COUNT=$((COUNT+1))
      echo "OK [$COUNT] $name (${SIZE} bytes)"
    else
      FAIL=$((FAIL+1))
      echo "FAIL (too small) $name"
      rm -f "$OUT"
    fi
  else
    FAIL=$((FAIL+1))
    echo "FAIL (empty) $name"
  fi
done < /tmp/drive_files.txt
echo "---"
echo "Descargadas: $COUNT / 60, Fallos: $FAIL"
