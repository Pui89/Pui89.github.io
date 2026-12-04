# Heavy Metal Acrobatics — PUI89 Technical and Reuse Audit

**Audit date:** 2026-12-04  
**Paper:** Pierre-Jean Lorentz et al., “Heavy Metal Acrobatics: Learning Dynamic Control for Skid-Steer Loaders,” *Science Robotics* 11(120), 11 November 2026. DOI: 10.1126/scirobotics.aef0894.  
**Preprint:** https://arxiv.org/abs/2611.18365  
**Supporting dataset:** https://doi.org/10.5061/dryad.d7wm37qhh  
**Video / project page:** https://sites.google.com/leggedrobotics.com/heavy-metal-acrobatics

## Executive decision

**Use as a research reference: YES.**  
**Reuse supporting data in a commercial PUI89 product or model: HOLD pending exact record-level licence and archive inspection.**  
**Reuse paper PDF, figures, videos, or scripts: NOT APPROVED pending their individual rights and provenance checks.**  
**Download, train, or deploy: NOT DONE.**

This work demonstrates simulation-trained reinforcement-learning policies transferred to a real 5-tonne John Deere 332G skid-steer loader. The demonstrations include swing-up to a two-wheel balance, velocity/trajectory tracking, rough-terrain traversal while balancing, spinning, bucket/arm movement, and return to four wheels.

## What the method contributes

1. **System identification before policy training.** The authors collected real-machine command and wheel-speed sequences to learn actuator dynamics, including hydraulic delay and nonlinear response.
2. **History-aware actuator model.** The described model maps a history of commands and wheel speeds to a short-horizon wheel-speed prediction. The paper describes 1.8 seconds of history represented by 30 data points at a 50 Hz measurement rate with stride 3.
3. **Simulation with learned actuation.** The simulation combines rigid-body dynamics with the learned actuator model rather than assuming ideal instantaneous actuators.
4. **PPO policy learning.** The paper reports Proximal Policy Optimization with generalized advantage estimation, using CPU simulation and GPU policy updates.
5. **Observation design.** Inputs include IMU pitch and pitch rate, average wheel speed from encoders, previous policy action, and target linear/angular velocity commands for tracking tasks. Observation histories and simulated measurement noise are used.
6. **Sim-to-real evaluation.** The authors compare real hardware traces with simulation and an MPC baseline for selected tasks, and report tests involving rough terrain and bucket/arm movement.

These are transferable research patterns, not a ready-made PUI89 controller or a safety certification.

## Supporting Dryad dataset — what it contains

The Dryad landing-page record describes a 1.23 MB archive named `figures_scripts_and_data.zip` plus a 7.49 KB README. The described archive contains plotted/processed data in Python pickle files, including:

- Figure 3: real-versus-simulation traces for swing-up, soft landing, in-place balance and velocity tracking; selected comparisons with MPC.
- Figure 4: traces for arm movement, spinning and rough-terrain balancing.
- Figure 5: actuator response under different loads and actuator-model predictions.
- Figure 6: simulation training distributions, reward functions, learning curves and final-performance summaries.
- Supplementary Figure S2: preliminary velocity-tracking and actuator-model results on another platform.

**Important limitation:** this is a small supporting analysis/figure dataset, not a raw video/image corpus, not a general-purpose robot dataset, not the complete actuator training corpus, and not pretrained RL weights. It may support reproduction of selected plots and understanding of reported experiments, but it is not sufficient by itself to train a PUI89 product controller.

## Rights and provenance gate

Dryad's general policy states that data deposited in Dryad are released under CC0, and Dryad requires deposited data to be compatible with CC0. However, this audit has not independently inspected the exact dataset's downloadable README, archive contents, metadata licence field, or any separately licensed software components.

Therefore:
- Treat the **dataset files as HOLD** until the exact DOI record's licence field and README are verified and the archive is inspected.
- Treat **scripts/software separately** from data; Dryad notes that associated software may be hosted separately with its own licence.
- Do not redistribute the paper PDF or its figures based on the arXiv personal-use notice.
- Do not assume the research video is licensed for commercial reuse merely because it is publicly viewable.
- Preserve DOI, creator, version, retrieval date, file-level SHA-256, licence evidence, and any upstream provenance before staging any file.
- The paper explicitly says the work was performed for research purposes and is not an endorsement to attempt these heavy-machine operations outside the specific experimental framework. This is a safety disclaimer, not evidence that a commercial-use licence has been granted for every associated artefact.

## PUI89 relevance

| PUI89 area | Transferable concept | Boundary |
|---|---|---|
| Sentinel quadruped | History-aware dynamics model; sim-to-real gap handling; robustness evaluation; recovery-state measurement | Do not copy skid-steer action/state spaces. Sentinel remains a four-legged robot dog. |
| AI Global SUV | System identification; temporal state estimation; uncertainty-aware simulation; hardware-versus-simulation evaluation | No autonomous steering, throttle or braking authority is implied for the PUI89 SUV. |
| AI Step-Through Scooter | Dynamics prediction; actuator delay modelling; state-history features; safe rider-assistance evaluation | Research reference only; no direct high-risk RL control on a rider-operated scooter. |
| Shared AI Core | Reproducible simulation-to-real evidence gates, actuator-model interfaces, failure reporting and test traceability | Shared AI Core is infrastructure, not a seventh product. |

## Recommended PUI89 adaptation

Use the paper to inform a **safe, low-risk research workflow**:

1. Build a physics-based simulation from a documented, commercially usable model of the target PUI89 platform.
2. Identify actuator dynamics from safe, bounded, repeatable tests; retain raw command and sensor logs.
3. Compare a learned dynamics model against measured holdout traces.
4. Train policies in simulation only; include bounded actions, domain randomization, uncertainty monitoring and explicit termination conditions.
5. Evaluate against simple baselines before any physical trial.
6. Permit physical trials only with a separately reviewed test plan, physical emergency stop, restricted test area, operator oversight and explicit approval.
7. Publish reproducible evidence: dataset manifest, split definition, model/config hashes, evaluation metrics, failure cases and hardware-test records.

For the PUI89 portfolio, the first useful experiment is **offline actuator/dynamics-model evaluation**, not acrobatic manoeuvres.

## Current acquisition status

| Item | Status |
|---|---|
| Paper metadata and abstract reviewed | REVIEWED |
| Methods and selected technical details reviewed | REVIEWED |
| Dryad landing-page description reviewed | REVIEWED |
| Exact dataset licence field inspected | NOT_VERIFIED |
| Downloadable README and archive inspected | NOT_DOWNLOADED |
| File hashes recorded | NOT_DONE |
| Paper source code independently located and licence checked | NOT_VERIFIED |
| Video reuse rights verified | NOT_VERIFIED |
| Dataset approved for commercial PUI89 training | NOT_APPROVED |
| Model weights acquired | NONE |
| Physical tests performed by PUI89 | NONE |

## Sources

- Lorentz et al., *Science Robotics* (2026), DOI: https://doi.org/10.1126/scirobotics.aef0894
- arXiv author version: https://arxiv.org/abs/2611.18365
- Dryad dataset DOI: https://doi.org/10.5061/dryad.d7wm37qhh
- Dryad general data practices: https://datadryad.org/help/guides/best_practices
- Dryad file requirements: https://dev.datadryad.org/help/requirements/files

**Evidence status:** DOCUMENTED research audit only. No PUI89 implementation, training, physical validation, or product capability is claimed.
