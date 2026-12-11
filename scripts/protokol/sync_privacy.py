#!/usr/bin/env python3
"""Переносит политику конфиденциальности «Протокола» на страницу сайта.

Источник — docs/privacy-policy.html в репозитории приложения: его собирает
`scripts/app_store.py privacy` из каталога строк, и текст совпадает с экраном в приложении.
Скрипт берёт из источника содержимое <body> (переключатель языков и разделы ru/kk)
без изменений и вставляет его между маркерами в public/protokol/privacy/index.html.
Всё вокруг маркеров (шапка, стили сайта, подвал) остаётся как есть.

Запуск из корня сайта:
    python3 scripts/protokol/sync_privacy.py [путь к privacy-policy.html]
    python3 scripts/protokol/sync_privacy.py --check   # только сверить, код 1 при расхождении
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PAGE = ROOT / "public/protokol/privacy/index.html"
DEFAULT_SOURCE = ROOT.parent / "protokol-ios/docs/privacy-policy.html"
START = "<!-- privacy:start (вставлено scripts/protokol/sync_privacy.py, не править руками) -->"
END = "<!-- privacy:end -->"


def policy_body(source: Path) -> str:
    html = source.read_text(encoding="utf-8")
    match = re.search(r"<body>\n?(.*?)\n?</body>", html, re.S)
    if not match:
        sys.exit(f"В {source} не найден <body>")
    return match.group(1).strip("\n")


def main() -> None:
    args = [a for a in sys.argv[1:] if a != "--check"]
    check = "--check" in sys.argv[1:]
    source = Path(args[0]) if args else DEFAULT_SOURCE
    if not source.exists():
        sys.exit(f"Нет файла {source}. Соберите его в репозитории приложения: scripts/app_store.py privacy")

    page = PAGE.read_text(encoding="utf-8")
    head, rest = page.split(START, 1)
    current, tail = rest.split(END, 1)
    body = policy_body(source)

    if check:
        if current.strip("\n") == body:
            print("Политика на сайте совпадает с приложением.")
            return
        print("Политика на сайте отличается от приложения: запустите скрипт без --check.")
        sys.exit(1)

    PAGE.write_text(f"{head}{START}\n{body}\n{END}{tail}", encoding="utf-8")
    print(f"Обновлено: {PAGE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
