# Global coconut image acquisition — CC0-only pilot

This is an executable acquisition pipeline, not a manually assembled image upload. It queries Wikimedia Commons' file metadata API, checks each individual file's license is CC0 1.0, downloads the original, validates the image response, and computes a local SHA-256 digest.

## Source records screened

| File | Creator | License | Dimensions | Source size | Intended use |
|---|---|---|---:|---:|---|
| [Coconutsfruits.jpg](https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg) | Judgefloro | CC0 1.0 | 685 × 367 | 91,928 bytes | Fruit visual inspection |
| [Coconut trees picture.jpg](https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg) | Mohanraj55 | CC0 1.0 | 4,000 × 1,844 | 1,416,725 bytes | Tree/orchard context |
| [Coconut trees images.jpg](https://commons.wikimedia.org/wiki/File:Coconut_trees_images.jpg) | Renukarenu1861 | CC0 1.0 | 1,156 × 520 | 104,765 bytes | Tree/orchard context |

Each file page states CC0 1.0 and explicitly permits commercial reuse. See the linked source pages for the creator's declaration. This is a source-rights screen, not a guarantee concerning third-party rights, privacy, or scientific suitability.

## Execute

From the repository root:

```bash
python3 tools/acquire_coconut_commons_cc0.py
```

No third-party Python packages, paid API, GPU, Kaggle, or GitHub Actions are required. The script creates the original image files and a measured manifest under `data/datasets/coconut-commons-cc0-v0.1/`.

## Evidence boundary

At commit time, the files are source-screened candidates. Do not claim they are already downloaded, SHA-256 verified, maturity-labelled, or training-ready. The script changes each asset's status only after it has successfully fetched and hashed the original binary. These three sources are not sufficient to validate a four-stage maturity classifier.
