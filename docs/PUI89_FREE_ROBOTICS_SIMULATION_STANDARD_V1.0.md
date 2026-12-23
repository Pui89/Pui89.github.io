# PUI89 Free Robotics Simulation Standard v1.0

**Status:** DOCUMENTED / IMPLEMENTATION STANDARD  
**Date:** 2026-12-23  
**Cost policy:** Free and open-source software first; no paid APIs, paid cloud GPUs, paid simulator licences, procurement, or Kaggle.  
**Evidence rule:** A simulation result is simulation evidence only. It is not physical-hardware validation, safety certification, or proof of product readiness.

## 1. Decision

Adopt three complementary, free/open-source simulators as the PUI89 baseline:

| Tool | Primary role | PUI89 use |
|---|---|---|
| Gazebo Sim | Integrated robot, world, sensor and ROS 2 simulation | Primary integration environment for ROS 2-capable mobile and legged robots |
| Webots | Rapid robot, sensor and environment prototyping | Secondary environment for mobile robots, cameras, LiDAR and comparative scenarios |
| MuJoCo | Articulated-body dynamics, contact, control and optimisation | Physics/control research, especially legged locomotion and manipulation |

The software projects are available under permissive open-source licences (verify the exact release and included assets before use): Gazebo Sim and MuJoCo use Apache-2.0; Webots source code uses Apache-2.0. Third-party models, worlds, textures, plugins and datasets may have separate terms.

## 2. Tools not selected as baseline

- **CoppeliaSim:** do not make the Edu edition a commercial-product dependency. Its educational terms are not a general-purpose free commercial licence. Reassess only if a separately suitable licence is confirmed.
- **NVIDIA Isaac Sim:** optional research tool, not a baseline dependency. Hardware requirements, especially a suitable NVIDIA RTX GPU, make it unsuitable as a zero-cost universal requirement. Check the applicable software and asset terms before any use.
- No tool is mandatory where its hardware, operating-system, licensing or maintenance burden is unsuitable.

## 3. PUI89 simulation architecture

Use a simulator-neutral experiment contract. Product-specific adapters may connect to Gazebo, Webots or MuJoCo; do not couple the Shared AI Core to one simulator's proprietary/internal API.

Every experiment must record:

1. Experiment ID, product/workstream, objective and requirement IDs.
2. Simulator name, exact version, physics engine and relevant plugin versions.
3. Model/world asset identifiers, source, provenance, licence and SHA-256 hashes.
4. Robot geometry, mass/inertia, joint limits, actuator assumptions, friction and contact parameters; unknown values remain UNKNOWN/TBD.
5. Sensor configuration, coordinate frames, calibration assumptions, noise model, update rate and timestamp policy.
6. Scenario, initial conditions, environment, random seed and deterministic/reproducibility settings.
7. Software commit, configuration, command or launch entry point, runtime environment and resource profile.
8. Raw outputs, metrics, warnings, failures, limitations and evidence reviewer.
9. Evidence class: SYNTHETIC, SIMULATION, BENCH, or PHYSICAL. Never merge these classes.

A simulation run is not complete until the configuration and evidence bundle can be reproduced from the recorded inputs.

## 4. Initial implementation sequence

### Stage A — Sentinel quadruped (first)

- Use MuJoCo for articulated-body/contact and controller experiments.
- Use Gazebo Sim for ROS 2 integration, sensor streams, terrain/world interaction and system-level tests.
- Use Webots for independent scenario prototyping or cross-checks where useful.
- Begin with simplified geometry only when it is explicitly marked illustrative. Do not claim it is a calibrated Sentinel digital twin.
- Initial scenarios: flat-ground posture, static slope, uneven terrain, obstacle contact, joint-limit handling, actuator saturation, sensor dropout and emergency-stop interface behaviour.
- Open-loop gait animation or commands are not evidence of stable walking. Stability claims require defined metrics, controlled trials and independent review.

### Stage B — Expand by product need

| Product | Candidate simulation use | Status |
|---|---|---|
| Coconut Harvest AI | Arm/gripper kinematics, reachability, contact and collision scenarios | Proposed; product-specific geometry and parameters required |
| PUI89 Sentinel | Quadruped dynamics, terrain contact, ROS 2 and sensor integration | First implementation priority |
| AI HOME | Indoor mobile robot navigation, occupancy and sensor scenarios | Proposed; robot configuration required |
| AI NOMAD | Suitcase mobility, wheel/contact and obstacle scenarios | Proposed; no autonomous following claim |
| PUI89 AI Global SUV | Vehicle dynamics and road-scene simulation only when suitable models and qualified methods exist | Proposed; no roadworthiness or vehicle-safety claim |
| AI Step-Through Scooter | Vehicle dynamics and rider/road scenario research only when suitable models exist | Proposed; no roadworthiness or safety claim |

The simulator selection does not create new products or research topics. Shared AI Core remains common infrastructure, not another product.

## 5. Ground truth and data policy

- No human annotation, manual label correction or AI pseudo-labels.
- Generate synthetic ground truth only from deterministic simulator state, geometry, physics, direct sensor measurements and traceable metadata.
- AI predictions must never be promoted to ground truth.
- If a value cannot be derived or independently measured, record UNKNOWN and abstain.
- Keep synthetic and physical ground truth separate. Validate physical plausibility, label consistency, distribution coverage and train/evaluation separation.
- Do not imply that simulator-generated data represents real-world performance without an independent transfer/validation study.

## 6. Free-first operating constraints

- Prefer local/offline execution and existing hardware. Do not assume free cloud GPU availability.
- No paid cloud, hosted simulator, API, licence, dataset or hardware purchase without separate explicit approval.
- Do not add a simulator as a runtime dependency of the public website or Shared AI Core merely to display experiment records.
- Pin versions only after checking compatibility with the chosen operating system, ROS 2 distribution and hardware.
- Keep downloads optional and verify software, model, plugin and asset licences and provenance separately.
- Avoid unnecessary CI workflows or Actions consumption; do not add or trigger workflows as part of this standard.

## 7. Evidence and release gates

| Gate | Required evidence | Status at adoption |
|---|---|---|
| G0 — Tool screening | Licence, OS/hardware fit, maintenance and dependency review | DOCUMENTED; release-specific review still required |
| G1 — Model definition | Geometry, mass/inertia, joints, actuator and sensor assumptions | NOT YET VERIFIED |
| G2 — Experiment implementation | Reproducible scenario, configuration and deterministic ground truth | NOT YET IMPLEMENTED for new native simulator integrations |
| G3 — Execution | Run logs, raw outputs, resource use and repeatability | NOT YET TESTED |
| G4 — Independent review | Metrics, limitations, failure analysis and reproducibility review | NOT YET VALIDATED |
| G5 — Physical validation | Controlled physical tests on an actual prototype with appropriate instrumentation and safety controls | NOT AVAILABLE / NOT TESTED |

Use PASS, FAIL, BLOCKED and NOT TESTED only against a named requirement and test revision. Simulation cannot establish physical safety, certification, reliability, environmental resistance or production readiness.

## 8. Official references

- Gazebo Sim: https://gazebosim.org/ and https://gazebosim.org/docs
- Gazebo Sim source and Apache-2.0 licence: https://github.com/gazebosim/gz-sim
- Webots: https://cyberbotics.com/ and https://www.cyberbotics.com/doc/guide/webots-license-agreement
- Webots source: https://github.com/cyberbotics/webots
- MuJoCo: https://mujoco.org/ and https://mujoco.readthedocs.io/
- MuJoCo source and Apache-2.0 licence: https://github.com/google-deepmind/mujoco

**Implementation truth:** This document establishes the PUI89 tool-selection and evidence standard. It does not mean Gazebo, Webots or MuJoCo have been installed, integrated, executed or validated in the PUI89 environment. Those states must be reported separately with verifiable evidence.
