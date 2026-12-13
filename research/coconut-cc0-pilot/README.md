# PUI89 Coconut CC0 Visual Pilot — v0.1.0

**Status: source-screened; binary acquisition pending.** This record is intentionally not presented as a completed dataset download.

## Scope

A four-file exploratory coconut imagery intake for Coconut Harvest AI. The sources below were checked at their Wikimedia Commons file pages; each page explicitly states CC0 1.0. CC0 permits commercial reuse and adaptation to the extent of rights waived by the dedicator. The files are not labelled against PUI89's four maturity stages and are **not training-ready**.

| File | Creator | Source | License | Source-page size |
|---|---|---|---|---:|
| immature_coconut_fruit.jpg | Obsidian Soul | [Commons](https://commons.wikimedia.org/wiki/File:Immature_coconut_fruit.jpg) | CC0 1.0 | 2.28 MB |
| coconut_in_ground.jpg | Iswaryadhamodharan2001 | [Commons](https://commons.wikimedia.org/wiki/File:Coconut_in_ground.jpg) | CC0 1.0 | 1.99 MB |
| coconut_trees_picture.jpg | Mohanraj55 | [Commons](https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg) | CC0 1.0 | 1.35 MB |
| coconutsfruits.jpg | Judgefloro | [Commons](https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg) | CC0 1.0 | 90 KB |

The sizes above are source-page metadata, not downloaded-file measurements. SHA-256 values must be generated locally after download and are therefore absent until the acquisition script succeeds.

## Reproducible acquisition

From the repository root:

```bash
python3 tools/acquire_coconut_cc0_pilot.py
```

The dependency-free script downloads only the exact original-file URLs, checks JPEG content, records byte counts and SHA-256, and writes `data/datasets/coconut-cc0-pilot-v0.1/manifest.json`.

## Evidence boundary

- Source candidates: 4
- Downloaded files: 0 at the time this record was authored
- SHA-256-verified files: 0
- Original videos: 0
- Extracted frames: 0
- Expert-annotated maturity assets: 0
- Training-ready assets: 0
- Model checkpoints / training runs / metrics: 0

This pilot can support intake and visual inspection after download. It cannot support a four-stage maturity classifier until adequate orchard images and expert-verified labels are acquired. The first product labels remain Young Green, Mature Green, Yellow, and Brown; visual colour alone must not be treated as validated ground truth.

## Rights and attribution

The CC0 source pages:
- https://commons.wikimedia.org/wiki/File:Immature_coconut_fruit.jpg
- https://commons.wikimedia.org/wiki/File:Coconut_in_ground.jpg
- https://commons.wikimedia.org/wiki/File:Coconut_trees_picture.jpg
- https://commons.wikimedia.org/wiki/File:Coconutsfruits.jpg

No endorsement is implied. Preserve source metadata and re-check file-page status before downstream release.
