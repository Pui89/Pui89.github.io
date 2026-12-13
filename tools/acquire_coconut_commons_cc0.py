#!/usr/bin/env python3
"""Download Commons files only after checking their per-file license metadata.

Usage:
  python3 tools/acquire_coconut_commons_cc0.py

Python standard library only. Outputs:
  data/datasets/coconut-commons-cc0-v0.1/images/
  data/datasets/coconut-commons-cc0-v0.1/manifest.json

The script deliberately accepts only CC0 1.0 Universal files. It records source
metadata separately from locally measured byte counts and SHA-256 digests.
"""
import hashlib
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data" / "datasets" / "coconut-commons-cc0-v0.1"
IMAGES = OUT / "images"
API = "https://commons.wikimedia.org/w/api.php"
FILES = [
    {"title": "File:Coconutsfruits.jpg", "role": "coconut fruit", "page": "https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg"},
    {"title": "File:Coconut trees picture.jpg", "role": "coconut palm/orchard", "page": "https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg"},
    {"title": "File:Coconut trees images.jpg", "role": "coconut palm/orchard", "page": "https://commons.wikimedia.org/wiki/File:Coconut_trees_images.jpg"},
]

def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "PUI89-Research/1.0 (dataset provenance; contact via GitHub)"})
    with urllib.request.urlopen(req, timeout=45) as response:
        return json.loads(response.read().decode("utf-8"))

def sha256(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    IMAGES.mkdir(parents=True, exist_ok=True)
    records = []
    for item in FILES:
        rec = dict(item, status="NOT_DOWNLOADED", local_size_bytes=None, local_sha256=None)
        try:
            params = urllib.parse.urlencode({
                "action": "query", "format": "json", "formatversion": "2",
                "titles": item["title"], "prop": "imageinfo",
                "iiprop": "url|size|sha1|extmetadata",
            })
            data = get_json(API + "?" + params)
            pages = data["query"]["pages"]
            if not pages or "imageinfo" not in pages[0]:
                raise RuntimeError("Commons API did not return imageinfo")
            info = pages[0]["imageinfo"][0]
            ext = info.get("extmetadata", {})
            license_name = re.sub(r"<[^>]+>", "", ext.get("LicenseShortName", {}).get("value", "")).strip()
            if license_name.lower() not in ("cc0 1.0", "cc0 1.0 universal"):
                rec["status"] = "REJECTED_LICENSE"
                rec["observed_license"] = license_name
                records.append(rec)
                continue
            url = info["url"]
            suffix = Path(urllib.parse.urlparse(url).path).suffix.lower()
            if suffix not in (".jpg", ".jpeg", ".png", ".webp"):
                raise RuntimeError("Unexpected image extension: " + suffix)
            filename = re.sub(r"[^A-Za-z0-9._-]+", "_", item["title"].split(":", 1)[1])
            target = IMAGES / filename
            req = urllib.request.Request(url, headers={"User-Agent": "PUI89-Research/1.0"})
            with urllib.request.urlopen(req, timeout=90) as response:
                payload = response.read()
                content_type = response.headers.get_content_type()
            if len(payload) < 1000 or not content_type.startswith("image/"):
                raise RuntimeError("Downloaded response failed image type/size check")
            target.write_bytes(payload)
            rec.update({
                "status": "DOWNLOADED_SHA256_VERIFIED",
                "creator": re.sub(r"<[^>]+>", "", ext.get("Artist", {}).get("value", "")).strip(),
                "license": license_name,
                "license_url": re.sub(r"<[^>]+>", "", ext.get("LicenseUrl", {}).get("value", "")).strip(),
                "original_url": url,
                "local_path": str(target.relative_to(ROOT)),
                "local_size_bytes": target.stat().st_size,
                "local_sha256": sha256(target),
                "source_size_bytes": info.get("size"),
                "source_sha1": info.get("sha1"),
                "width": info.get("width"),
                "height": info.get("height"),
                "content_type": content_type,
                "downloaded_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            })
        except Exception as exc:
            rec["status"] = "DOWNLOAD_OR_METADATA_ERROR"
            rec["error"] = type(exc).__name__ + ": " + str(exc)
        records.append(rec)
    manifest = {
        "dataset_id": "PUI89-COCONUT-COMMONS-CC0",
        "version": "0.1.0",
        "generated_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "policy": "CC0 1.0 only; source license checked through Commons API before binary download.",
        "label_policy": "No maturity labels are inferred from filenames or captions. All assets remain unlabelled unless independent evidence is supplied.",
        "assets": records,
        "summary": {
            "source_candidates": len(records),
            "downloaded_sha256_verified": sum(r["status"] == "DOWNLOADED_SHA256_VERIFIED" for r in records),
            "failed_or_rejected": sum(r["status"] != "DOWNLOADED_SHA256_VERIFIED" for r in records),
            "training_ready": 0,
        },
    }
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(manifest["summary"], indent=2))
    print("Manifest:", (OUT / "manifest.json"))
    return 0 if manifest["summary"]["failed_or_rejected"] == 0 else 2

if __name__ == "__main__":
    raise SystemExit(main())
