# PUI89 Coconut CC0 — Verified Source Evidence v0.2.0

**Public evidence status:** two real Wikimedia Commons image records have been opened and their file pages explicitly state CC0 1.0. Their original files and image previews are viewable at the source links below. This GitHub commit records provenance; it does **not** claim the original binary files have been downloaded into this repository.

## Real image previews

### 1. Coconut palm photograph — Cocos Nucifera.jpg

![Cocos Nucifera — Wikimedia Commons preview](https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Cocos_Nucifera.jpg/500px-Cocos_Nucifera.jpg)

- Creator: Aldrina A Manashe
- Original: https://upload.wikimedia.org/wikipedia/commons/0/0d/Cocos_Nucifera.jpg
- Source/license page: https://commons.wikimedia.org/wiki/File:Cocos_Nucifera.jpg
- License: CC0 1.0; page states commercial copying, modification and distribution are permitted.
- Source metadata: 3,024 × 4,032 pixels; 2,764,090 bytes.
- Source-provided checksum: SHA-1 `70fe3805b2f6fdfbc66e467741497b835791d36` (not SHA-256, and not independently computed here).

### 2. Coconut orchard photograph — Coconut Trees w.jpg

![Coconut Trees w — Wikimedia Commons preview](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Coconut_Trees_w.jpg/500px-Coconut_Trees_w.jpg)

- Creator: VAISHNU
- Original: https://upload.wikimedia.org/wikipedia/commons/5/5f/Coconut_Trees_w.jpg
- Source/license page: https://commons.wikimedia.org/wiki/File:Coconut_Trees_w.jpg
- License: CC0 1.0; page states commercial copying, modification and distribution are permitted.
- Source metadata: 2,268 × 4,032 pixels; 2.02 MB.

## Machine-readable provenance

See [manifest.json](../../data/datasets/coconut-cc0-source-evidence-v0.2/manifest.json).

## Evidence ledger

| Evidence item | Verified result |
|---|---:|
| Real source file pages inspected | 2 |
| CC0 1.0 file pages | 2 |
| Remote previews opened | 2 |
| Original binary files committed to this repository | 0 |
| Locally computed SHA-256 values | 0 |
| Expert-verified coconut maturity labels | 0 |
| Training-ready maturity assets | 0 |
| Training runs / checkpoints / metrics | 0 |

## Research boundary

These are genuine coconut/palm photographs suitable for visual inspection and early pipeline smoke tests after binary acquisition. They do not provide verified labels for PUI89's four maturity stages: Young Green, Mature Green, Yellow, and Brown. Do not train or report maturity-classification performance using unverified labels.

## Next reproducible step

Download the exact original URLs in a network-enabled environment, verify file type and byte count, compute local SHA-256, compare any source-provided checksum using its stated algorithm, and update the manifest. Only after the files are present locally should the dataset status advance to `DOWNLOADED_SHA256_VERIFIED`.
