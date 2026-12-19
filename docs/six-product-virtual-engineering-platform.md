# PUI89 Six-Product Virtual Engineering Platform

**Version:** 1.0  
**Date:** 2026-12-19  
**Status:** IMPLEMENTED AS A SPECIFICATION, MANIFEST BUILDER AND SIX DETERMINISTIC SYNTHETIC PROXY RUNNERS; CALIBRATED PRODUCT SIMULATORS NOT IMPLEMENTED.

## Purpose

Provide one shared experiment framework while keeping six product simulation tracks independent. The platform must not change canonical research topic names or imply that a product has been physically built or validated.

## Delivered in this change

- `six-product-simulation.html`: browser-based product-track selector, scenario specification, required-input checklist and JSON manifest export.
- `config/six-product-simulation-config.json`: machine-readable six-product track configuration.
- `assets/js/pui89-six-track-runner.js`: six isolated deterministic mathematical proxy generators with fixed-step output records.
- The browser page runs a 10-second synthetic proxy scenario and exports complete run records as CSV or JSON.
- The page includes deterministic software self-tests for track coverage, record count/time boundaries, repeatability, seed sensitivity, finite numeric output and invalid-input rejection; these tests still require browser execution.
- An in-browser self-test checks all six tracks, record count and time boundaries, deterministic repeatability, seed sensitivity, finite numeric outputs and invalid-input rejection.
- Shared evidence, ground-truth and resource rules.

## Six independent tracks

1. **Coconut Harvest AI:** articulated ground-based orchard harvesting, workspace, reach, collision and interaction.
2. **PUI89 Sentinel:** quadruped rigid-body physics and terrain interaction. The existing VRL 2.0 physics prototype is separate and remains NOT YET VERIFIED.
3. **AI HOME:** indoor environment, occupancy, sensor events, anomalies and privacy-mode state.
4. **AI NOMAD:** luggage handling events, wheel motion, thermal management and sensor timing.
5. **PUI89 AI Global SUV:** vehicle dynamics, suspension, traction, braking and water-crossing boundary conditions.
6. **PUI89 AI Step-Through Scooter:** two-wheel dynamics, braking, traction, stability and wet-road scenarios.

## Shared architecture

- **Experiment orchestration:** product ID, scenario, initial conditions, software/model version, random seed and run metadata.
- **Product models:** isolated geometry, mass/inertia, joints, actuators, sensors and environmental assumptions.
- **Physics/environment engines:** selected per product after licensing, suitability, runtime and validation review. Do not force all tracks into one engine.
- **Sensor/synthetic data:** only generated when a simulator or deterministic generator actually provides it.
- **Ground truth:** derive only from synthetic scene geometry, simulator state, physics calculations, sensor measurements, deterministic rules or verified metadata.
- **Evaluation/evidence:** record baselines, ablations, robustness, uncertainty, failures, limitations and evidence class.

## Mandatory ground-truth rules

- No human annotation.
- No pseudo-labels.
- AI predictions are not ground truth.
- Insufficient independent evidence is `UNKNOWN`.
- Keep SIMULATED, SYNTHETIC, BENCH and PHYSICAL evidence separate.

## Data and resource governance

- Verify provenance, file-level rights for commercial use and AI training, privacy and SHA-256 before training.
- Free-first; no paid APIs, paid cloud GPUs or Kaggle.
- No unapproved GitHub Actions, merges or deployments.
- Preserve the user's existing data-origin restrictions for hardware, models, compute, infrastructure and platform dependencies.

## Validation and maturity

| Deliverable | Status |
|---|---|
| Six-product track configuration | IMPLEMENTED |
| Browser manifest builder | IMPLEMENTED; browser runtime NOT YET VERIFIED |
| Six deterministic scenario proxy functions | IMPLEMENTED IN SOURCE; runtime NOT YET VERIFIED |
| Synthetic proxy record generation and CSV/JSON export | IMPLEMENTED IN SOURCE; runtime NOT YET VERIFIED |
| In-browser deterministic self-test | IMPLEMENTED IN SOURCE; NOT YET EXECUTED IN A BROWSER |
| JSON configuration | IMPLEMENTED |
| Sentinel physics prototype | EXISTS SEPARATELY; NOT YET VERIFIED |
| Other five physics environments | NOT IMPLEMENTED |
| Calibrated product CAD / mass properties | NOT YET AVAILABLE |
| Common sensor simulation | NOT IMPLEMENTED |
| Synthetic dataset generation | NOT IMPLEMENTED |
| AI training and evaluation | NOT IMPLEMENTED |
| Physical product validation | NOT YET AVAILABLE |

## Important boundary

The scenario runner executes deterministic mathematical proxies and generates synthetic records. Its self-test checks software-level invariants only and does not establish model correctness or physical validity; it does not execute calibrated rigid-body or vehicle physics, validated sensor models, train AI or validate product performance. Its outputs are synthetic software-pipeline test data, not physical or measured sensor evidence. A generated manifest is a proposed experiment specification, not an experiment result.

This platform is engineering infrastructure. It is not a seventh product and does not rename, replace or approve any canonical research topic.
