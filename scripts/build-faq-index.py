#!/usr/bin/env python3
"""把 faq/verified/*.yaml 收成网页免费体验用的 public/faq-index.js。"""

import json
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "faq" / "verified"
DEST = ROOT / "public" / "faq-index.js"


def main() -> None:
    items = []
    for path in sorted(SRC.glob("*.yaml")):
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
        if data.get("status") != "verified":
            continue
        aliases = data.get("aliases") or {}
        if not isinstance(aliases, dict):
            aliases = {}
        sources = []
        for src in data.get("sources") or []:
            url = src.get("url")
            if not url:
                continue
            sources.append({"title": src.get("title") or url, "url": url})
        items.append(
            {
                "id": data["id"],
                "question": data.get("question") or "",
                "conclusion": data.get("conclusion") or "",
                "answer": data.get("answer") or "",
                "keywords": list(data.get("keywords") or []),
                "questionPatterns": list(data.get("question_patterns") or []),
                "aliasKeys": [str(k) for k in aliases.keys()],
                "aliasValues": [str(v) for v in aliases.values()],
                "scope": data.get("scope") or "doc_question",
                "product": data.get("product") or "",
                "sources": sources,
            }
        )
    payload = json.dumps(items, ensure_ascii=False, indent=2)
    DEST.write_text(
        "// 由 scripts/build-faq-index.py 从 faq/verified 生成，不要手改。\n"
        "window.FAQ_INDEX = "
        + payload
        + ";\n",
        encoding="utf-8",
    )
    print(f"wrote {len(items)} items -> {DEST}")


if __name__ == "__main__":
    main()
