"""Glue for the browser page."""
import json
from dataclasses import asdict

from .read import parse
from .solve import analyse


def run(document: str) -> str:
    updates = parse(document)
    return json.dumps({"updates": [asdict(u) for u in updates], **asdict(analyse(updates))}, ensure_ascii=False)
