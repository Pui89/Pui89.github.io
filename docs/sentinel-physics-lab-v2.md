# PUI89 Sentinel Physics Lab — VRL 2.0
**Status:** IMPLEMENTED — experimental browser physics demonstrator; NOT YET VERIFIED in browser  
**Date:** 2026-12-19  
**Branch:** feat/virtual-robotics-laboratory-20261219  
**PR:** #871 (draft)

## Implementation
- Added a separate Sentinel physics experiment page (English and Thai).
- Uses Rapier 3D compat 0.17.3 for rigid-body dynamics and Three.js 0.170.0 for rendering, both loaded from pinned jsDelivr ESM URLs.
- Fixed simulation timestep of 1/60 s, gravity, dynamic torso and articulated upper/lower leg bodies, box colliders, revolute joints and position motor commands.
- Environment presets: flat ground, inclined ramp and static block obstacles.
- Motor modes: posture hold and alternating periodic joint-position targets.
- Displays torso height, torso tilt and simulation time.
- Exports JSON telemetry with an explicit SIMULATED_NOT_PHYSICAL evidence label and limitations.

## Pages
- English: https://pui89.github.io/sentinel-physics-lab.html
- Thai: https://pui89.github.io/sentinel-physics-lab-th.html

## Critical model limitations
- Geometry and masses are illustrative, not derived from approved Sentinel CAD or a verified bill of materials.
- Motor position control is a simplified joint target, not a measured actuator torque-speed/current model.
- Foot-ground contact uses simple rigid colliders; no validated compliant foot, soil deformation, terrain friction map or contact calibration.
- No IMU, LiDAR, camera, battery, thermal, vibration or sensor-fusion simulation is connected.
- No ROS 2, Gazebo, MuJoCo or Webots bridge is connected.
- The gait command is an open-loop periodic position target, not a learned or validated gait controller.
- A fall or unexpected motion is a simulation observation, not proof of real-world behaviour.
- Browser execution and CDN loading have NOT YET BEEN VERIFIED; internet is required.

## Evidence and validation policy
All exported records are labelled SIMULATED_NOT_PHYSICAL. Do not label the robot TESTED or VALIDATED from this page. Before a meaningful engineering simulation claim:
1. Replace the illustrative model with versioned CAD and traceable masses, inertias, joint axes and limits.
2. Obtain documented actuator torque-speed, control bandwidth and thermal limits.
3. Define foot geometry, contact compliance, friction and terrain material parameters with sources.
4. Validate the model against analytical checks and independent reference cases.
5. Add deterministic test scenarios, thresholds, run metadata and reproducible reports.
6. Keep synthetic, simulated, bench and physical evidence separate.

## Free-first constraints
No paid API, cloud/GPU, commercial service or hardware purchase is required for the code. The browser pages currently load pinned Three.js and Rapier packages from jsDelivr, so runtime internet is required. Before adoption beyond this demonstrator, review exact package licences, dependency provenance and offline bundling options. No GitHub Actions workflow was added or triggered.
