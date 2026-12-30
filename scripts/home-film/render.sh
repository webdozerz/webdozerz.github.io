#!/usr/bin/env bash
# Рендерит фильм главной (components/home/Film.vue): экраны → 129 кадров в Blender → webp в public/home/film.
# ./scripts/home-film/render.sh [папка для промежуточных файлов]. Чистовик на M1 — около 20 минут.
# Черновик опорных кадров: Blender -b -P film.py -- 0,32,64,96,128 20 480 <папка>
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
WORK="${1:-$(mktemp -d)}"
mkdir -p "$WORK/tex" "$WORK/out"
WORK="$(cd "$WORK" && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
BLENDER="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"

shot() {
  "$CHROME" --headless=new --user-data-dir="$WORK/chrome" --hide-scrollbars --window-size="$2" \
    --screenshot="$WORK/tex/$1.png" "file://$HERE/$1.html" 2>/dev/null
}
shot term 1600,1000
shot phone 750,1550

python3 - "$ROOT/public/cases" "$WORK/tex" <<'PY'
import sys
from PIL import Image
src, dst = sys.argv[1:]
for slug, name in (('olimpfish', 'site1'), ('22bee', 'site2')):
    Image.open(f'{src}/{slug}/after-home-d.webp').convert('RGB').save(f'{dst}/{name}.png')
im = Image.open(f'{src}/olimpfish/after-home-m.webp').convert('RGB')
im.crop((0, 0, im.width, min(im.height, im.width * 1550 // 750))).save(f'{dst}/mob.png')
PY

"$BLENDER" -b -P "$HERE/film.py" -- 0,32,64,96,128 40 1280 "$WORK"
"$BLENDER" -b -P "$HERE/film.py" -- 1-31,33-63,65-95,97-127 24 1120 "$WORK"
cd "$WORK" && python3 "$HERE/webp.py" "$ROOT/public/home/film"
