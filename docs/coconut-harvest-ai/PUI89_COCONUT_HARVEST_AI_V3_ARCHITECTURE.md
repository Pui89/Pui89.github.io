# PUI89 Coconut Harvest AI v3 — Product & AI Architecture

**Status:** Proposed / specified only. No implementation or validation is implied.
**Design:** Evidence-Grounded Harvest Intelligence.
**Mechanism direction:** Ground-based platform with a crane-like robotic arm; no tree climbing.

## 1. Product mission
Support orchard operators in identifying fruits and bunches, understanding maturity composition, assessing harvest suitability against expert-defined agronomic criteria, and reviewing reachable harvest opportunities. AI is advisory. Colour alone cannot establish maturity or harvest readiness, and AI must not issue direct cutter or actuator commands.

## 2. Layered architecture
1. **Sensing:** timestamped RGB; depth/stereo only when justified; camera calibration, image quality and orchard context.
2. **Perception:** fruit/bunch detection, instance segmentation, counting, fruit-to-bunch association, four-stage maturity, occlusion and image-quality assessment.
3. **Scene understanding:** persistent observation IDs, bunch composition, position and uncertainty; preserve unknown/occluded states rather than inventing counts.
4. **Agronomic decision support:** separate maturity classification from harvest-readiness assessment. Readiness criteria require expert review and intended-use definition.
5. **Spatial intelligence:** bunch position/height and calibrated coordinate frame; crane-arm reachability and obstacle assessment as planning information only.
6. **Harvest planning:** operator-configured priority using suitability, reachability, risk and evidence quality.
7. **Operator console:** source image, per-fruit labels, composition, confidence, uncertainty, abstention reasons, recommendation and human approval record.
8. **Orchard records:** offline-first where hardware permits; palm/bunch map and harvest history with access and retention controls.

## 3. Selection semantics
- **Single Stage:** one selected class.
- **Multi-Stage:** multiple classes with explicit ANY (at least one selected class observed) or ALL (every selected class observed) matching.
- **Mixed Bunch:** at least two distinct maturity classes observed within the same bunch. This is not the same as selecting multiple filters.
- **Bunch Composition:** per-stage observed counts plus unknown/occluded count or interval when exact counting is unsupported.
- **Harvest Priority:** ranked suggestions for human review, never an automatic cut command.
Four classes: Young Green, Mature Green, Yellow, Brown. Require an expert-reviewed labelling guide; colour alone is insufficient.

## 4. AI capability and failure policy
| Capability | Output | Failure policy |
|---|---|---|
| Fruit/bunch detection | boxes/masks and IDs | review missed or duplicate detections |
| Instance segmentation | per-fruit masks | flag overlap and partial visibility |
| Counting | count and coverage | unknown/interval under occlusion |
| Fruit-to-bunch association | bunch membership | abstain when ambiguous |
| Maturity | four classes and confidence | low confidence -> human review |
| Temporal tracking | observation continuity | flag stale/re-identification uncertainty |
| 3D localisation | position, frame and uncertainty | unavailable if calibration/depth fails |
| Harvest readiness | criteria-based assessment | not assessed if agronomic evidence is missing |
| Reachability | reachable/conditional/unreachable | no motion command |
| Image quality | usable/degraded/reject | flag blur, glare, exposure and obstruction |

Use a staged model-selection process: rights-cleared baseline, fair benchmark on a locked protocol, then choose the smallest model meeting measured target-hardware requirements. No model is pre-approved by this document.

## 5. Safety and authority
- AI is advisory; the human operator authorizes harvesting.
- No LLM/VLM/VLA direct control of motors, joints, grippers or cutters.
- Future machinery requires independent deterministic safety controls, guarded cutting zone, physical E-stop, interlocks, safe-stop behaviour and reviewed risk assessment.
- Stale sensing, uncertain identity, obstruction, sensor failure or conflicting evidence -> hold/review/abstain.
- UI previews must not resemble a live machine-control interface without clear labelling.

## 6. Commercial-use and provenance gates
Every image, video, dataset, model, weight, package and external resource requires exact-version commercial-use rights, upstream provenance, licence and attribution review, non-China-origin/control screening, privacy/consent and orchard-owner permission, source revision and SHA-256 where acquired. Reject non-commercial, research-only, personal-use, unclear, mixed or incompatible terms. Listing a resource here does not approve it. No Kaggle, paid APIs, subscriptions, cloud GPUs, purchases or deployment without separate approval.

## 7. Evaluation
Report per-class precision/recall/F1/confusion matrix; detection mAP at declared IoU; segmentation metrics; counting MAE/exact-count rate; fruit-to-bunch association accuracy; calibration and uncertainty quality; abstention/coverage; readiness agreement with expert adjudication; localisation error with coordinate frame; latency, memory and power on target hardware.
Split by orchard, palm and capture session to prevent leakage. Include distance, lighting, weather, viewpoint, occlusion, bunch density and operator variation. Report sample counts, exclusions, confidence intervals and failure cases. Keep simulation results separate from real-image and field results.

## 8. Validation gates
- **G0 Requirements:** user task, intended coconut use, agronomic criteria and risk review.
- **G1 Rights & data:** commercial rights, origin, privacy, provenance and expert labels verified.
- **G2 Offline benchmark:** reproducible baseline, locked test split and failure analysis.
- **G3 Spatial assessment:** calibrated localisation and reachability compared with ground truth.
- **G4 Simulation:** scenarios and safety logic reviewed; simulation is not physical validation.
- **G5 Bench prototype:** separately approved hardware, guarded setup and independent safety review.
- **G6 Orchard trial:** controlled supervised trial, operator approval and incident logging.
- **G7 Product validation:** reliability, maintainability, usability, serviceability and customer evidence.
All gates remain NOT STARTED until evidence is recorded and reviewed.

## 9. Research candidates
1. Grounded uncertainty-aware four-stage maturity assessment.
2. Multi-instance fruit detection/counting under orchard occlusion.
3. Hierarchical fruit-to-bunch understanding and composition estimation.
4. Evidence-grounded harvest-readiness estimation with expert adjudication.
5. Uncertainty-aware 3D bunch localisation for crane-arm reachability.
These are candidates, not novelty or publication claims; literature review, baselines and licence checks come first.

## 10. Simplification
**Keep:** four stages, fruit/bunch hierarchy, uncertainty, separate readiness task, human review, evidence logs, reachability and rights gates.
**Defer:** multi-camera fusion, advanced tracking, orchard-wide digital twin, autonomous route optimisation and online learning until justified by measured need and available data/hardware.
**Remove from current scope:** colour-only decisions, unverified autonomous-harvesting claims, direct AI-to-actuator control, complete-count claims under occlusion, and redundant model proliferation.

## 11. Evidence status
This is a proposed architecture only. It does not establish that datasets, models, sensors, integrations, simulation, prototypes, field trials, certification or customer validation exist or have passed. Use Proposed / Specified / Implemented / Tested / Validated with evidence for every status beyond Proposed/Specified.
