#!/usr/bin/env python3
"""Acquire a small, CC0 coconut imagery pilot and write SHA-256 provenance.

No third-party packages are required. Run:
  python3 tools/acquire_coconut_cc0_pilot.py
The script downloads only the exact Wikimedia Commons original-file URLs below.
It does not assign maturity labels or claim the images are training-ready.
"""
from __future__ import annotations

import hashlib
import json
import mimetypes
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "datasets" / "coconut-cc0-pilot-v0.1"
IMAGE_DIR = DATA / "images"
MANIFEST = DATA / "manifest.json"

SOURCES = [
    {
        "filename": "immature_coconut_fruit.jpg",
        "source_page": "https://commons.wikimedia.org/wiki/File:Immature_coconut_fruit.jpg",
        "download_url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Immature_coconut_fruit.jpg",
        "creator": "Obsidian Soul",
        "license": "CC0-1.0",
        "description": "Immature coconut fruit; source page explicitly states CC0 1.0.",
        "label_status": "source-description-only; not expert-verified maturity annotation",
    },
    {
        "filename": "coconut_in_ground.jpg",
        "source_page": "https://commons.wikimedia.org/wiki/File:Coconut_in_ground.jpg",
        "download_url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Coconut_in_ground.jpg",
        "creator": "Iswaryadhamodharan2001",
        "license": "CC0-1.0",
        "description": "Coconut fruit on the tree/ground; source page explicitly states CC0 1.0.",
        "label_status": "unlabelled",
    },
    {
        "filename": "coconut_trees_picture.jpg",
        "source_page": "https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg",
        "download_url": "https://upload.wikimedia.org/wikipedia/commons/5/53/Coconut_trees_picture.jpg",
        "creator": "Mohanraj55",
        "license": "CC0-1.0",
        "description": "Coconut tree/orchard scene; source page explicitly states CC0 1.0.",
        "label_status": "unlabelled",
    },
    {
        "filename": "coconutsfruits.jpg",
        "source_page": "https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg",
        "download_url": "https://upload.wikimedia.org/wikipedia/commons/4/49/Coconutsfruits.jpg",
        "creator": "Judgefloro",
        "license": "CC0-1.0",
        "description": "Coconut fruit in the Philippines; source page explicitly states CC0 1.0.",
        "label_status": "unlabelled",
    },
]


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def main() -> int:
    IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    records = []
    errors = []
    for source in SOURCES:
        target = IMAGE_DIR / source["filename"]
        record = dict(source)
        record.update({
            "download_status": "NOT_DOWNLOADED",
            "file_size_bytes": None,
            "sha256": None,
            "content_type": None,
            "downloaded_at_utc": None,
        })
        try:
            request = urllib.request.Request(
                source["download_url"],
                headers={"User-Agent": "PUI89-Research-Dataset-Acquisition/1.0"},
            )
            with urllib.request.urlopen(request, timeout=45) as response:
                content_type = response.headers.get_content_type()
                if content_type != "image/jpeg":
                    raise ValueError(f"Expected image/jpeg, received {content_type}")
                payload = response.read()
            if len(payload) < 1024 or not payload.startswith(bytes.fromhex("ffd8ff")):
                raise ValueError("Response is not a valid JPEG payload")
            target.write_bytes(payload)
            record.update({
                "download_status": "DOWNLOADED",
                "file_size_bytes": target.stat().st_size,
                "sha256": sha256_file(target),
                "content_type": content_type,
                "downloaded_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                "local_path": str(target.relative_to(ROOT)),
            })
        except Exception as exc:
            record["download_status"] = "FAILED"
            record["error"] = f"{type(exc).__name__}: {exc}"
            errors.append(record["filename"])
        records.append(record)

    manifest = {
        "dataset_id": "PUI89-COCONUT-CC0-PILOT",
        "version": "0.1.0",
        "created_by": "PUI89",
        "purpose": "Exploratory coconut imagery intake; not a validated maturity dataset.",
        "license_policy": "Only source files whose Commons file pages explicitly state CC0-1.0 are listed.",
        "commercial_use": "CC0 permits commercial use to the extent of rights waived by the dedicator; check non-copyright rights separately.",
        "ai_training_rights": "CC0 copyright waiver supports reuse for AI training; this is not a claim about model quality or annotation validity.",
        "assets": records,
        "summary": {
            "source_assets": len(records),
            "downloaded_files": sum(r["download_status"] == "DOWNLOADED" for r in records),
            "failed_downloads": len(errors),
            "training_ready_assets": 0,
            "original_videos": 0,
            "extracted_frames": 0,
            "rights_review": "CC0 source-page evidence captured; asset-level non-copyright checks still required.",
            "annotation_status": "No expert maturity labels; not training-ready for the four-stage coconut maturity task.",
        },
    }
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(manifest["summary"], indent=2))
    print(f"Manifest: {MANIFEST}")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
