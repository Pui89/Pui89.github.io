#!/usr/bin/env python3
"""Dependency-free guard for the PUI89 six-product / twelve-topic website inventory."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INVENTORY = ROOT / "WEBSITE_CONTENT_PRESERVATION.md"

PRODUCTS = {
    "Coconut Harvest AI": ("coconut.html", "coconut-th.html"),
    "PUI89 Sentinel": ("sentinel.html", "sentinel-th.html"),
    "AI HOME": ("home.html", "home-th.html"),
    "AI NOMAD": ("nomad.html", "nomad-th.html"),
    "PUI89 AI Global SUV": ("ai-global-suv.html", "ai-global-suv-th.html"),
    "PUI89 AI Step-Through Scooter": (
        "ai-robot-motorcycle.html", "ai-robot-motorcycle-th.html"
    ),
}
TOPICS = [f"P{i:02d}" for i in range(1, 13)]
REQUIRED_SUPPORT_PAGES = (
    "technical-visual-standard.html",
    "technical-visual-standard-th.html",
    "work-intelligence.html",
    "work-intelligence-th.html",
    "global-engineering.html",
    "global-engineering-th.html",
)


def main() -> int:
    errors: list[str] = []
    if not INVENTORY.is_file():
        errors.append("Missing WEBSITE_CONTENT_PRESERVATION.md")
        inventory_text = ""
    else:
        inventory_text = INVENTORY.read_text(encoding="utf-8")

    for product, pages in PRODUCTS.items():
        for page in pages:
            if not (ROOT / page).is_file():
                errors.append(f"{product}: required page missing: {page}")
        for topic in re.findall(r"P\d{2}", inventory_text):
            if topic not in TOPICS:
                errors.append(f"Unexpected research identifier in inventory: {topic}")

    for topic in TOPICS:
        if topic not in inventory_text:
            errors.append(f"Research topic {topic} is not accounted for in inventory")

    for page in REQUIRED_SUPPORT_PAGES:
        if not (ROOT / page).is_file():
            errors.append(f"Required engineering/support page missing: {page}")

    for home in ("index.html", "th.html"):
        path = ROOT / home
        if not path.is_file():
            errors.append(f"Missing homepage: {home}")
            continue
        html = path.read_text(encoding="utf-8")
        for product, pages in PRODUCTS.items():
            # Both language homepages must link to the matching language product page.
            target = pages[0] if home == "index.html" else pages[1]
            if not re.search(r'href=["\\\'](?:\\./)?' + re.escape(target) + r'["\\\']', html):
                errors.append(f"{home}: missing visible/navigation link to {product} ({target})")

    if errors:
        print("PUI89 website preservation: FAIL")
        for error in errors:
            print(f"- {error}")
        return 1

    print("PUI89 website preservation: PASS")
    print(f"- {len(PRODUCTS)} active products and {len(PRODUCTS) * 2} bilingual product pages")
    print(f"- {len(TOPICS)} research topic identifiers accounted for")
    print(f"- {len(REQUIRED_SUPPORT_PAGES)} engineering/support pages retained")
    print("- English and Thai homepages link to all six products")
    return 0


if __name__ == "__main__":
    sys.exit(main())
