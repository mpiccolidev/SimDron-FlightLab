# Rigid-body engine evaluation

Scope: generic passive sphere/floor experiments; no aircraft controller, propulsion or Unity code port. Existing application and production UI remain unchanged.

Baseline: FlightLab 0.3.14 (1d679b5). React and Three.js are already separate from the standalone ball experiment. Raw HID comes from SharedInput, with profile metadata in Blackbox. Spatial Reference currently displays an illustrative trajectory; Real Environment displays a static model.

## Candidates
- Rapier: Rust/WASM, compatibility package with embedded WASM; asynchronous initialization. Supports rigid-body worlds and configurable fixed timestep.
- Cannon-es: JavaScript implementation, fixed stepping and simpler package integration.
- Unity PhysX: native reference, not a browser dependency; Unity recommends FixedUpdate for rigid-body work.
- Three.js: renderer, not a solver.

## Evaluation
Pin package versions for this experiment (not a claim of latest versions). Run npm run test:physics-research. Six checks cover passive falling sphere accuracy, resting floor contact and same-process repeatability for each engine. Tests do not prove cross-platform determinism or browser performance. Compare browser initialization cost, memory and frame timing separately before adopting a dependency.

## Integration boundary
Keep renderers and diagnostic panels read-only consumers of measured data. Preserve existing raw recordings and profile metadata. Experiments must identify their source and units; absent data stays absent. The existing Physics Lab is unchanged; no experimental code runs in the public UI. Main remains on the prior release until results are reviewed.

## References
- https://rapier.rs/docs/user_guides/javascript/getting_started_js/
- https://rapier.rs/docs/user_guides/javascript/integration_parameters/
- https://rapier.rs/docs/user_guides/javascript/determinism/
- https://pmndrs.github.io/cannon-es/docs/index.html
- https://docs.unity.cn/Documentation/Manual/fixed-updates.html

## Decision after the first CI run
Both candidates passed all six baseline checks in run 49169243454. Select Rapier provisionally for passive experiments; this is not a performance ranking. The next step adds a measured passive laboratory with solver contact events and JSON trajectories, comparing two sphere masses and two restitution values. No flight controller, rates/PID response, or production integration is included. Main and UI remain untouched. The report is downloadable as a CI artifact after a successful run.

## Presentation cadence experiment
Compare physics frequencies 30/60/72/120/144 Hz and synthetic nominal presentation rates 30/60/72/90/120 FPS under constant, variable and temporary 30 FPS schedules. All 75 cases use the same passive sphere and elapsed time. Run `npm run report:cadence` or select one case using `npm run report:cadence -- 72 72 drop`. Report includes synthetic frame duration, steps executed and elapsed physics time. It does not measure GPU, CPU load, actual browser FPS, Unity performance, or aircraft response. No UI or production simulation changes.
