# PUI89 Virtual Robotics Laboratory (VRL)
**Status:** IMPLEMENTED — browser-based visual demonstrator only  
**Date:** 2026-12-19  
**Repository:** Pui89/Pui89.github.io  
**Branch:** feat/virtual-robotics-laboratory-20261219

## Purpose
Provide a zero-purchase, browser-accessible starting point for exploring robotics scenarios before any hardware acquisition. The first implementation is a Three.js kinematic visual demonstrator for a quadruped robot and illustrative terrain presets.

## Entry points
- English: https://pui89.github.io/virtual-robotics-lab.html
- Thai: https://pui89.github.io/virtual-robotics-lab-th.html

## Implemented in this branch
- Interactive 3D quadruped visual model.
- Start/pause and reset controls.
- Terrain presets: flat concrete, uneven rocks, inclined surface, and soft-ground visual proxy.
- Adjustable animation speed and obstacle density.
- Live scenario/mode/cycle readouts.
- Responsive layout and reduced-motion accessibility preference.
- Explicit warning that this is a visual/kinematic demonstration, not physics validation.

## Product experiment tracks
1. **PUI89 Sentinel:** gait timing, terrain geometry, obstacle clearance, body attitude and future contact modelling.
2. **Coconut Harvest AI:** arm workspace, reach envelope, joint limits and collision clearance.
3. **AI NOMAD:** handling-event sequences, synthetic inertial signals, timestamp alignment and sensor-fusion research.

## Technical boundaries
- Three.js is loaded from jsDelivr at runtime; internet access is required for the 3D engine in this first web demo.
- The current quadruped motion is a hand-authored animation, not a dynamics solver.
- Terrain and obstacles are illustrative geometry; no measured friction, compliance, mass, actuator torque, contact force or stability is calculated.
- No ROS 2, Gazebo, MuJoCo, Webots, robot hardware, sensors or external control interface is connected.
- No safety, mobility, endurance, perception or field-performance claim is made.
- Failure to load the external 3D module leaves the page without the interactive scene; a later offline bundle/local simulator path is required for offline use.

## Evidence policy
A visual animation is **not** a simulation test result. Future experiment records must include:
- experiment ID, date, source commit and simulator/model version;
- model and environment configuration, initial state and deterministic seed where applicable;
- defined test objective, metrics, expected limits and pass/fail criteria;
- raw output/logs, failure cases and reproducibility instructions;
- separate labels for synthetic, simulated, bench-tested and physical evidence;
- reviewer and decision.

Never promote a scenario to TESTED or VALIDATED merely because it renders or animates.

## Next engineering gates
1. Select and document a physics engine and exact version/terms (evaluate Webots, MuJoCo or Gazebo; do not assume adoption).
2. Define robot geometry, mass/inertia, joint limits, actuator limits and contact parameters from documented specifications.
3. Add sensor models and timestamped observation contracts.
4. Create deterministic tests, fault injection, metrics and machine-readable run reports.
5. Validate simulation assumptions before any supervised hardware/bench work.

## Resource policy
Use free/open-source resources only; no paid API, paid cloud/GPU, paid service, purchase, or unapproved GitHub Actions workflow. Check exact licences, commercial-use terms, model/data provenance, country-of-origin restrictions and offline behaviour before adopting dependencies.


## VRL 2.0 physics experiment
- Sentinel rigid-body physics experiment (English): https://pui89.github.io/sentinel-physics-lab.html
- Sentinel rigid-body physics experiment (Thai): https://pui89.github.io/sentinel-physics-lab-th.html
- Detailed implementation and limitations: `docs/sentinel-physics-lab-v2.md`
