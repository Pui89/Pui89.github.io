#!/usr/bin/env python3
"""Fail-closed CC0-only Commons acquisition pilot.

Default mode is a metadata-only dry run. Binary downloads require the explicit
--execute flag after separate Founder approval. Downloaded files remain in
quarantine and are never marked training-ready.
"""
import argparse
import hashlib
import json
import os
import re
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "data" / "datasets" / "coconut-commons-cc0-v0.1"
IMAGES = OUT / "quarantine" / "images"
API = "https://commons.wikimedia.org/w/api.php"
ALLOWED_HOSTS = {"commons.wikimedia.org", "upload.wikimedia.org"}
DEFAULT_MAX_BYTES = 20 * 1024 * 1024
FILES = [
    {"title": "File:Coconutsfruits.jpg", "role": "coconut fruit", "page": "https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg"},
    {"title": "File:Coconut trees picture.jpg", "role": "coconut palm/orchard", "page": "https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg"},
    {"title": "File:Coconut trees images.jpg", "role": "coconut palm/orchard", "page": "https://commons.wikimedia.org/wiki/File:Coconut_trees_images.jpg"},
]

def allowed_https_url(url):
    parsed = urllib.parse.urlparse((url or "").strip())
    return parsed.scheme == "https" and (parsed.hostname or "").lower() in ALLOWED_HOSTS

def image_signature(header):
    if header.startswith(b"\\xff\\xd8\\xff"):
        return "image/jpeg"
    if header.startswith(b"\\x89PNG\\r\\n\\x1a\\n"):
        return "image/png"
    if header.startswith((b"RIFF",)) and header[8:12] == b"WEBP":
        return "image/webp"
    return None

class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not allowed_https_url(newurl):
            raise RuntimeError("Redirect target is not HTTPS on an explicitly allowed Wikimedia host")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

OPENER = urllib.request.build_opener(SafeRedirect())

def open_url(url, timeout):
    if not allowed_https_url(url):
        raise RuntimeError("URL is not HTTPS on an explicitly allowed Wikimedia host")
    request = urllib.request.Request(url, headers={"User-Agent": "PUI89-Research/1.1 (CC0 acquisition pilot)"})
    return OPENER.open(request, timeout=timeout)

def get_json(url):
    with open_url(url, 45) as response:
        raw = response.read(2 * 1024 * 1024 + 1)
        if len(raw) > 2 * 1024 * 1024:
            raise RuntimeError("Commons metadata response exceeded 2 MiB")
        return json.loads(raw.decode("utf-8"))

def clean_metadata(value):
    return re.sub(r"<[^>]+>", "", str(value or "")).strip()

def acquire_one(item, execute):
    rec = dict(item, status="NOT_DOWNLOADED", local_size_bytes=None, local_sha256=None)
    params = urllib.parse.urlencode({
        "action": "query", "format": "json", "formatversion": "2",
        "titles": item["title"], "prop": "imageinfo",
        "iiprop": "url|size|sha1|extmetadata",
    })
    data = get_json(API + "?" + params)
    pages = data.get("query", {}).get("pages", [])
    if not pages or "imageinfo" not in pages[0] or not pages[0]["imageinfo"]:
        raise RuntimeError("Commons API did not return imageinfo")
    info = pages[0]["imageinfo"][0]
    ext = info.get("extmetadata", {})
    license_name = clean_metadata(ext.get("LicenseShortName", {}).get("value", ""))
    if license_name.lower() not in ("cc0 1.0", "cc0 1.0 universal"):
        rec.update(status="REJECTED_LICENSE", observed_license=license_name)
        return rec
    url = info.get("url", "")
    if not allowed_https_url(url):
        raise RuntimeError("Original file URL is not on the exact Wikimedia HTTPS allowlist")
    size = int(info.get("size") or 0)
    if size <= 0 or size > DEFAULT_MAX_BYTES:
        raise RuntimeError("Publisher-reported file size is missing or exceeds the 20 MiB limit")
    source_sha1 = str(info.get("sha1") or "").lower()
    if not re.fullmatch(r"[0-9a-f]{40}", source_sha1):
        raise RuntimeError("Commons did not provide a valid SHA-1 checksum")
    suffix = Path(urllib.parse.urlparse(url).path).suffix.lower()
    suffix_to_type = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}
    if suffix not in suffix_to_type:
        raise RuntimeError("Unexpected image extension: " + suffix)
    filename = re.sub(r"[^A-Za-z0-9._-]+", "_", item["title"].split(":", 1)[1])
    target = IMAGES / filename
    rec.update({
        "creator": clean_metadata(ext.get("Artist", {}).get("value", "")),
        "license": license_name,
        "license_url": clean_metadata(ext.get("LicenseUrl", {}).get("value", "")),
        "original_url": url,
        "source_size_bytes": size,
        "source_sha1": source_sha1,
        "width": info.get("width"),
        "height": info.get("height"),
        "content_type_expected": suffix_to_type[suffix],
        "downloaded_to_quarantine": False,
    })
    if not execute:
        rec["status"] = "READY_FOR_APPROVED_QUARANTINE_DOWNLOAD"
        return rec
    if target.exists():
        raise RuntimeError("Refusing to overwrite an existing quarantine file")
    IMAGES.mkdir(parents=True, exist_ok=True)
    fd, temp_name = tempfile.mkstemp(prefix=filename + ".", suffix=".part", dir=str(IMAGES))
    os.close(fd)
    temp = Path(temp_name)
    sha256 = hashlib.sha256()
    sha1 = hashlib.sha1()
    total = 0
    try:
        with open_url(url, 90) as response, temp.open("wb") as output:
            content_type = response.headers.get_content_type()
            if content_type != suffix_to_type[suffix]:
                raise RuntimeError("HTTP content type does not match the image extension")
            while True:
                chunk = response.read(1024 * 1024)
                if not chunk:
                    break
                total += len(chunk)
                if total > DEFAULT_MAX_BYTES or total > size:
                    raise RuntimeError("Download exceeded the publisher size or 20 MiB limit")
                if total <= 32:
                    header = (getattr(acquire_one, "_header", b"") + chunk)[:32]
                    acquire_one._header = header
                sha256.update(chunk)
                sha1.update(chunk)
                output.write(chunk)
        header = getattr(acquire_one, "_header", b"")
        acquire_one._header = b""
        if total != size:
            raise RuntimeError("Downloaded byte count does not match Commons metadata")
        detected = image_signature(header)
        if detected != suffix_to_type[suffix]:
            raise RuntimeError("Downloaded bytes do not match a supported image signature")
        if sha1.hexdigest().lower() != source_sha1:
            raise RuntimeError("Publisher SHA-1 checksum mismatch")
        temp.replace(target)
        rec.update({
            "status": "DOWNLOADED_TO_QUARANTINE",
            "downloaded_to_quarantine": True,
            "local_path": str(target.relative_to(ROOT)),
            "local_size_bytes": total,
            "local_sha256": sha256.hexdigest(),
            "verified_source_sha1": sha1.hexdigest(),
            "content_type": content_type,
            "downloaded_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        })
        return rec
    finally:
        if temp.exists():
            temp.unlink()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--execute", action="store_true",
                        help="Download exact CC0 binaries to quarantine; requires separate Founder approval")
    args = parser.parse_args()
    records = []
    for item in FILES:
        try:
            records.append(acquire_one(item, args.execute))
        except Exception as exc:
            records.append(dict(item, status="HOLD_ERROR", error=type(exc).__name__ + ": " + str(exc),
                                local_size_bytes=None, local_sha256=None))
    manifest = {
        "dataset_id": "PUI89-COCONUT-COMMONS-CC0",
        "version": "0.1.1",
        "generated_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "execution_mode": "DOWNLOAD_TO_QUARANTINE" if args.execute else "METADATA_DRY_RUN",
        "policy": "CC0 1.0 per-file gate; exact HTTPS Wikimedia hosts; 20 MiB per-file cap; publisher SHA-1 and local SHA-256; no overwrite.",
        "label_policy": "No maturity labels are inferred from filenames or captions. Human annotation and pseudo-labels are prohibited. Assets remain unlabelled.",
        "privacy_boundary": "CC0 is a copyright dedication, not a privacy, publicity, trademark, consent, or scientific-suitability clearance.",
        "assets": records,
        "summary": {
            "source_candidates": len(records),
            "downloaded_to_quarantine": sum(r["status"] == "DOWNLOADED_TO_QUARANTINE" for r in records),
            "ready_but_not_downloaded": sum(r["status"] == "READY_FOR_APPROVED_QUARANTINE_DOWNLOAD" for r in records),
            "held_or_rejected": sum(r["status"] not in ("DOWNLOADED_TO_QUARANTINE", "READY_FOR_APPROVED_QUARANTINE_DOWNLOAD") for r in records),
            "training_ready": 0,
        },
    }
    OUT.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\\n", encoding="utf-8")
    print(json.dumps(manifest["summary"], indent=2))
    print("Manifest:", manifest_path)
    print("No asset is training-ready; training requires separate rights, privacy, relevance and evidence gates.")
    return 0 if manifest["summary"]["held_or_rejected"] == 0 else 2

if __name__ == "__main__":
    raise SystemExit(main())
