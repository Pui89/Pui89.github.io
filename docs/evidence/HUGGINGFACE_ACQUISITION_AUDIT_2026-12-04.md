# Hugging Face Acquisition Audit — 2026-12-04

**Purpose:** screen Hugging Face candidates for the six active PUI89 products. This is a discovery/audit record, not an approval to train or redistribute. No dataset binaries or model weights have been downloaded in this pass.

## PUI89 hard gates

1. Explicit commercial-use permission for the exact files and all upstream components.
2. Verifiable creator, collection location, source lineage and applicable third-party rights.
3. No China-origin/control models, tools, datasets, cloud, hardware or suppliers under PUI89 policy. If origin/control is not established, hold.
4. Privacy, consent, personal-data and redistribution review where people, homes, vehicles or number plates appear.
5. Record exact revision, file list, licence text, access conditions, size and SHA-256 before acquisition.
6. Never infer that a Hugging Face repository's top-level licence clears every upstream image, video, annotation or model.

## Candidate register

| Product | Hugging Face candidate | What it may contribute | Published licence / access | Current decision |
|---|---|---|---|---|
| Coconut Harvest AI | [Project-AgML/date_fruit_maturity_detection](https://huggingface.co/datasets/Project-AgML/date_fruit_maturity_detection) | Date-fruit detection and maturity-classification transfer baseline only; not coconut data and not a substitute for four coconut maturity classes | CC BY 4.0 shown; 9,010 images; source cites Zenodo | **HOLD** — verify upstream image rights, source lineage and origin; domain mismatch. Do not merge as coconut evidence. |
| Coconut Harvest AI | [sirunchained/fruit-dataset-annotation](https://huggingface.co/datasets/sirunchained/fruit-dataset-annotation) | Generic fruit detection pipeline smoke-test only; no coconut class listed in the card excerpt | CC BY 4.0 shown; 29.7 MB | **HOLD** — verify upstream rights and whether relevant classes/files exist; not coconut maturity evidence. |
| Sentinel | [kanishqgandharv/olsd-v0.1](https://huggingface.co/datasets/kanishqgandharv/olsd-v0.1) | Simulated locomotion trajectories for Ant/Walker2d/Hopper/HalfCheetah; potentially useful for testing trajectory ingestion and evaluation code, not Sentinel sensor perception | Apache-2.0 shown; about 2.7M steps | **HOLD** — author/source origin and all dependency/data provenance not yet screened against PUI89 origin policy. Simulation only. |
| Sentinel | [rigby-robotics/rigby-kinematic](https://huggingface.co/datasets/rigby-robotics/rigby-kinematic) | Quadruped and other morphology kinematic motion clips | CC BY-NC 4.0 | **REJECT** — non-commercial licence conflicts with PUI89 commercial-use-only rule. |
| AI HOME | [BitRobot/HIW-500](https://huggingface.co/datasets/BitRobot/HIW-500) | Real-home robot demonstrations and household task annotations | CC BY 4.0 shown; very large (~8.94 TB); records use Unitree G1 | **REJECT** — Unitree is a China-origin robot manufacturer and the dataset explicitly records Unitree G1. Also impractically large for initial acquisition. |
| AI HOME | [cortexdatalabs/MCAP-Housing](https://huggingface.co/datasets/cortexdatalabs/MCAP-Housing) | RGB-D, IMU and point-cloud household activity sample | Licence not confirmed in inspected card excerpt; ~30 GB | **HOLD** — no acquisition until explicit commercial licence, collection/consent and source origin are verified. |
| AI NOMAD | [apairo-robotics/tartandrive_offroad](https://huggingface.co/datasets/apairo-robotics/tartandrive_offroad) | Off-road robot driving episodes; candidate for terrain/traversability pipeline experiments | CC BY 4.0 shown; card says 55 episodes/~124k frames derived from TartanDrive 2.0 ROS bags | **HOLD** — this is a derived pipeline/demo dataset; independently verify upstream TartanDrive rights, labels' derivation, creator origin and exact release files before use. |
| AI NOMAD | [vla-model/construction-multimodel-dataset](https://huggingface.co/datasets/vla-model/construction-multimodel-dataset) | RGB segmentation and RGB-LiDAR terrain perception | CC BY-NC 4.0 | **REJECT** — non-commercial licence. |
| AI NOMAD | [PhysicalSI/2D_Navigation_Sim](https://huggingface.co/datasets/PhysicalSI/2D_Navigation_Sim) | Indoor navigation maps/tasks for simulator testing | Mixed licence | **REJECT/HOLD** — mixed licensing is not acceptable without per-file commercial clearance. |
| AI Global SUV | [CARD-Data](https://huggingface.co/CARD-Data) | Road topography, potholes, speed bumps, off-road conditions, synchronized camera/depth and labels | Index lists Germany batches under CC BY 4.0; Italy batch is CC BY-NC 4.0 | **HOLD** — consider only Germany CC BY 4.0 batches after file-level provenance, source and origin checks; exclude Italy/non-commercial batch. |
| AI Global SUV | [vehiclesdb/vehiclesdb](https://huggingface.co/datasets/vehiclesdb/vehiclesdb) | Small vehicle taxonomy/reference table; not visual perception or vehicle dynamics data | CC BY 4.0 shown; manifest ~12.6 kB and parquet ~258 kB | **HOLD** — verify data sources, field-level provenance and origin; potentially low-cost metadata-only candidate. |
| AI Global SUV | [solsticestudioai/hyperion-drive-pack](https://huggingface.co/datasets/solsticestudioai/hyperion-drive-pack) | Synthetic ADAS event-chain and safety telemetry sample | CC BY 4.0 shown; synthetic sample | **HOLD** — synthetic provenance, generator/tool origin and commercial rights for all included elements need independent verification. |
| AI Step-Through Scooter | [visaitech/vehicle-mixed-traffic-detection](https://huggingface.co/datasets/visaitech/vehicle-mixed-traffic-detection) | Mixed-traffic vehicle detection frames; could support road-scene perception, not scooter-specific dynamics | CC BY 4.0 stated by publisher; privacy redaction described | **HOLD** — verify source collection location, underlying image rights, creator origin, redaction process and exact release revision. |
| AI Step-Through Scooter | [arissassina/kaggle-workspace](https://huggingface.co/datasets/arissassina/kaggle-workspace) | Motorcycle POV road footage sample with road-condition notes | CC BY 4.0 shown; 3 rows / ~3.84 GB | **HOLD** — tiny metadata sample but large video payload; original footage rights, uploader authority, source origin and privacy need verification. |
| AI Step-Through Scooter | [TamAko783/Unified_Road_Defect_Dataset](https://huggingface.co/datasets/TamAko783/Unified_Road_Defect_Dataset) | Pothole/crack detection and road-surface defect examples | Mixed-source-attribution; ~7.14 GB; source table includes China-origin collections | **REJECT** — mixed upstream rights and explicit China-origin subsets conflict with PUI89 rules. |

## Product coverage assessment

- **Coconut:** no verified coconut-specific commercial dataset identified in this discovery pass. Date-fruit/generic fruit datasets are transfer-only candidates, not evidence for coconut maturity.
- **Sentinel:** no verified real-world, non-China, commercial-use quadruped perception dataset approved. Simulation candidates may help test software only after origin review.
- **AI HOME:** no approved real-home RGB-D dataset identified. The large HIW-500 candidate is excluded because it uses Unitree G1.
- **AI NOMAD:** off-road/mobile-robot candidates exist, but upstream rights and origin remain unresolved; construction data with CC BY-NC is excluded.
- **SUV:** Germany CARD batches and vehicle taxonomy are promising candidates, but remain on hold pending file-level review.
- **Scooter:** potentially useful mixed-traffic and motorcycle-POV candidates remain on hold; no scooter-specific real-world dataset is approved.

## Acquisition status

- Binary files downloaded: **0**
- Models/weights downloaded: **0**
- Training datasets approved: **0**
- Candidate repositories recorded: **16**
- Rejected for known licence/origin conflicts: see decisions above
- Remaining candidates: **HOLD**, not approved

## Next acquisition gate

For each HOLD candidate, inspect the complete dataset card, LICENSE, README, file tree, commit revision, upstream source links, gated terms, creator/collection origin, privacy terms and per-file SHA-256. Only after those checks pass should a small, non-sensitive sample be downloaded to an isolated staging area and hashed. Do not put raw datasets or weights into the public website repository.
