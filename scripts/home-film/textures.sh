#!/usr/bin/env bash
# Картинки экранов для 3D-сцены главной (lib/home-film) → public/home/film/tex.
# ./scripts/home-film/textures.sh, затем node scripts/home-film/posters.mjs
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
mkdir -p "$ROOT/public/home/film/tex"

shot() {
  "$CHROME" --headless=new --user-data-dir="$WORK/chrome" --hide-scrollbars --window-size="$2" \
    --screenshot="$WORK/$1.png" "file://$HERE/$1.html" 2>/dev/null
}
shot term 1600,1000
shot phone 750,1550

python3 - "$ROOT/public" "$WORK" <<'PY'
import sys
from PIL import Image
public, work = sys.argv[1:]
def save(im, name, width, quality):
    im = im.convert('RGB').resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(f'{public}/home/film/tex/{name}.webp', quality=quality, method=6)
save(Image.open(f'{work}/term.png'), 'term', 1280, 88)
save(Image.open(f'{work}/phone.png'), 'phone', 640, 88)
save(Image.open(f'{public}/cases/olimpfish/after-home-d.webp'), 'site1', 1152, 82)
save(Image.open(f'{public}/cases/22bee/after-home-d.webp'), 'site2', 1152, 80)
im = Image.open(f'{public}/cases/olimpfish/after-home-m.webp')
save(im.crop((0, 0, im.width, min(im.height, im.width * 1550 // 750))), 'mob', 640, 82)
PY
