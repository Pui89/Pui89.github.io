# Global coconut image acquisition — CC0-only pilot

This is a standard-library acquisition utility. It checks each individual Wikimedia Commons file's license metadata and exact HTTPS host before any binary transfer.

## Source records screened

| File | Creator | License | Dimensions | Source size | Intended use |
|---|---|---|---:|---:|---|
| [Coconutsfruits.jpg](https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg) | Judgefloro | CC0 1.0 | 685 × 367 | 91,928 bytes | Fruit visual inspection |
| [Coconut trees picture.jpg](https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg) | Mohanraj55 | CC0 1.0 | 4,000 × 1,844 | 1,416,725 bytes | Tree/orchard context |
| [Coconut trees images.jpg](https://commons.wikimedia.org/wiki/File:Coconut_trees_images.jpg) | Renukarenu1861 | CC0 1.0 | 1,156 × 520 | 104,765 bytes | Tree/orchard context |

Each file page is a candidate source-rights record. The utility rechecks the current per-file CC0 metadata at execution time. CC0 is not a privacy, publicity, trademark, consent, or scientific-suitability clearance.

## Safe operation

From the repository root:

```bash
# Metadata-only dry run; does not download image binaries.
python3 tools/acquire_coconut_commons_cc0.py

# Only after separate Founder approval for binary acquisition:
python3 tools/acquire_coconut_commons_cc0.py --execute
```

The runner uses Python's standard library only. It permits HTTPS requests and redirects only to the exact Wikimedia hosts `commons.wikimedia.org` and `upload.wikimedia.org`; limits each file to 20 MiB; checks the HTTP content type, file signature, publisher byte count and SHA-1; computes a local SHA-256; refuses to overwrite existing files; and writes acquired binaries to a quarantine directory.

No paid API, GPU, Kaggle, third-party Python package, or GitHub Actions is required. The default mode is dry-run. Do not add `--execute` without separate Founder approval.

## Evidence boundary

A successful acquisition means only that an exact source binary was downloaded to quarantine and its integrity checks passed. It does not establish privacy clearance, product relevance, maturity-stage labels, training eligibility, or model performance. No human annotation, pseudo-labels, or model-generated ground truth are permitted. The manifest always reports `training_ready: 0` until independent downstream gates are completed.
