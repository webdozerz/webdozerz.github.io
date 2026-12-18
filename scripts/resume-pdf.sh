#!/usr/bin/env bash
# Собирает public/resume.pdf и public/resume-en.pdf из страниц /resume и /resume/en через headless Chrome.
# Перед запуском поднимите dev-сервер (npm run dev) или передайте адрес сайта первым аргументом.
set -euo pipefail

BASE="${1:-http://localhost:3000}"
BASE="${BASE%/}"
BASE="${BASE%/resume}"
DIR="$(cd "$(dirname "$0")/.." && pwd)/public"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

print() {
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --virtual-time-budget=5000 --print-to-pdf="$DIR/$2" "$BASE$1" 2>/dev/null
  echo "Готово: $DIR/$2"
}

print /resume resume.pdf
print /resume/en resume-en.pdf
