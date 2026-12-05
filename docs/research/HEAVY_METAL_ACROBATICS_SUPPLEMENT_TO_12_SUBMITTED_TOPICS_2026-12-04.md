# PUI89 Supplementary Research Note — Heavy Metal Acrobatics
**Date:** 2026-12-04  
**Status:** Internal research reference only — proposed, not validated  
**Relationship to lecturer-submitted research:** Separate supplement. This note does not amend, replace, or add to the 12 research topics already submitted to the lecturer.

## 1. Governance boundary

PUI89 has already submitted 12 Q1 research topics, grouped as two topics for each of its six products:

- Coconut Harvest AI — 2 topics
- Sentinel Robot — 2 topics
- AI HOME Robot — 2 topics
- AI NOMAD Robot — 2 topics
- PUI89 AI Global SUV — 2 topics
- AI Step-Through Scooter — 2 topics

Preserve the submitted titles and scope unchanged. Reinforcement Learning (RL) is **not** to be inserted into that submitted list. Do not send an additional topic or paper to the lecturer unless the founder separately decides to do so after receiving feedback.

The exact 12 submitted titles are not reproduced in this note because they are not available in the current source record. Therefore, this is a product-level relevance map, not a claim that the paper matches or changes any particular submitted title.

## 2. Reference paper

**Heavy Metal Acrobatics: Learning Dynamic Control for Skid-Steer Loaders**  
*Science Robotics*, 11 November 2026  
DOI: https://doi.org/10.1126/scirobotics.aef0894  
Preprint: https://arxiv.org/abs/2611.18365  
Project/video page: https://sites.google.com/leggedrobotics.com/heavy-metal-acrobatics  
Supporting-data record: https://doi.org/10.5061/dryad.d7wm37qhh

The work is a technical reference for learning dynamic control in a heavy skid-steer machine, including simulation-based learning and sim-to-real transfer. Its machine architecture and high-risk demonstrations are not PUI89 product requirements.

## 3. Transferable research ideas — hypotheses only

Potentially reusable ideas, subject to independent evaluation:

1. **System identification:** characterize actuator response and delays from measured command/response data.
2. **History-aware actuator modelling:** test whether recent command and motion history improves simulation fidelity.
3. **Simulation-to-hardware discrepancy measurement:** compare simulated predictions with independently collected real-system traces.
4. **Robustness evaluation:** define bounded, repeatable tests for disturbances, terrain variation, uncertainty and recovery.
5. **Evidence-first learning pipeline:** preserve data provenance, calibration, training configuration, baselines, evaluation traces and failure reports.

These are candidate methods to study, not evidence that PUI89 has implemented, trained, tested or validated them. RL is only one method used by the referenced paper; this note does not recommend adding RL to the 12 submitted topics.

## 4. Six-product relevance map

| PUI89 product | Potentially relevant idea | Boundary |
|---|---|---|
| Coconut Harvest AI | Arm/actuator characterization; motion-response modelling | Keep the crane-like arm architecture; no tree climbing |
| Sentinel | Dynamics identification, terrain robustness and recovery metrics | Retain the four-legged robot-dog architecture; do not turn it into a skid-steer or morphobot |
| AI HOME Robot | Mobile-base dynamics and obstacle-navigation evaluation | Condo common areas; privacy-preserving perception; no face identification or enforcement |
| AI NOMAD | Wheel–terrain interaction and motion prediction | Retain the compact four-wheel mobile-assistant design |
| Global SUV | Temporal state estimation and simulation-versus-measurement evaluation | AI remains advisory; no autonomous steering, throttle or braking |
| AI Step-Through Scooter | Dynamics prediction, actuator-delay awareness and rider-assistance evaluation | Mild-hybrid petrol-primary concept; no high-risk RL control on a rider-operated scooter |

This map is conceptual. It does not establish technical compatibility, product performance or research novelty.

## 5. Safe next research step

Prioritize **offline actuator/dynamics-model evaluation** before considering learned control:

- use a documented simulator and a transparent baseline;
- identify the system only from lawfully obtained, appropriately consented data;
- compare predictions against held-out measurements;
- report uncertainty, failure cases and sim-to-real error;
- require a safety review and explicit founder approval before any physical experiment.

Do not reproduce acrobatic manoeuvres or attempt hazardous heavy-machine tests.

## 6. Data, software and reuse rights gate

The existence of a paper, project video or Dryad record does not automatically grant PUI89 commercial reuse rights for every associated asset.

The Dryad record and its downloadable archive, README, contents and any separate software licence must be inspected individually before reuse. Until that inspection is complete:

- supporting data and scripts: **HOLD — licence and contents not fully verified**;
- paper figures, PDF and project video: **NOT APPROVED for commercial dataset/training reuse**;
- pretrained weights: **not identified / not approved**;
- downloads for training: **not approved**.

PUI89's commercial-use-only rule remains in force. Do not use or merge any asset with non-commercial, research-only, personal-use or unclear rights. No paid services, purchases, China-origin resources or unapproved infrastructure are authorized by this note.

## 7. Evidence status

| Item | Status |
|---|---|
| Paper reviewed as a research reference | DOCUMENTED |
| Potential cross-product relevance | PROPOSED |
| Dataset/archive licence and contents fully verified | NOT YET VERIFIED |
| PUI89 implementation based on this paper | NOT IMPLEMENTED |
| PUI89 model training or evaluation from this paper | NOT TESTED |
| PUI89 product validation | NOT VALIDATED |

**Decision:** Keep this paper as a separate internal technical reference. Preserve the 12 lecturer-submitted topics unchanged. No merge, deployment, spending, data acquisition, training or physical test is authorized by this document.
