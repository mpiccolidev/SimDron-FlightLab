# Punk FPV · FlightLab

v0.4.0 — laboratorio experimental de interfaz React/TypeScript, anteriormente llamado SimDron FlightLab. No es todavía un simulador de vuelo ni una controladora real. Contiene herramientas de diagnóstico de entradas reales del navegador, perfiles y experimentos independientes. No contiene código productivo ni configuraciones privadas.

`npm install` y `npm run dev` para ejecutar localmente. `npm run build` para compilar. GitHub Pages mediante Actions.

Los parámetros son inventario de UI, no ajustes calibrados. Los perfiles se guardan localmente en el navegador.
Real Environment includes a bounded keyboard-only model manipulation preview. It is not an aircraft simulation, has no flight modes, is not connected to rates/PID or physical telemetry, and does not use legacy code.

v0.3.18 corrects the reported reversed visual keyboard axes and shares the same pose initialization/reset path. No physical floor collision or flight controller is present.

v0.3.18 keeps the close exterior inspection camera centered on the visual preview, including after reset; no changes to flight physics or UI layout.

v0.3.20 adds a manual mesh transform inspector, visible scene coordinates, optional local axes, and keyboard focus/visibility handling. Manual orientation is independent of translation; no flight dynamics or calibrated telemetry.

v0.3.20 exposes passive ball experiment physics frequency (30/60/72/120/144 Hz, UI defaults to 72), vertical velocity and step metadata in JSON. Browser render rate is not limited. No aircraft motion, controller linkage or flight dynamics are added.


v0.3.21 adds bounded standard-gamepad object manipulation to the existing 3D inspection view. Requires viewer focus; no flight dynamics or non-standard transmitter mapping.


v0.3.22 adds cosmetic hover bob and directional mesh lean above the visual floor limit, separate from the inspected transform. Release holds the visual coordinates; Q/E or standard gamepad still control height. This is a decorative preview, not gravity, thrust, PID or collision simulation.


v0.3.23 improves visual presentation with display-only mesh lean interpolation, a decorative ground marker, and a wider FOLLOW inspection lens. No change to object translation, input mapping, physics, profiles or telemetry.


v0.3.24 fixes the model inspection camera tracking, expands bounded geometric movement to X/Z ±12 and Y 0.35–10, corrects decorative pitch direction, assigns horizontal translation to the right standard-gamepad stick and height to the left vertical axis. Spatial Reference can show the last displayed model coordinates across tab changes; Filters isolates a raw channel. No yaw stick control, calibrated throttle, vehicle dynamics, or controller filters are implemented.


v0.3.25 aligns the visual inspection volume and reference grid with a nominal 50 × 50 × 15 m space, preserves manual orientation when switching tabs, adds independent exterior model rotation via standard gamepad left horizontal axis and an upper-half percentage readout. These are geometric inspection controls only; no dynamics, throttle coupling, controller tuning or background flight simulation.


v0.3.26 introduces local light/dark workstation themes, flatter panels, a corrected Rates two-column layout and a static mode terminology reference. No solver or control behavior changes.


v0.3.27 replaces the static Modes diagram with an independent orbitable 3D asset already used by Real Environment, with mode terminology and scene axes. No flight behavior or input mapping changes.


v0.3.28 adds playback, step selection, loop, speed and conceptual vector direction diagrams to the static Modes viewer. No dynamics or flight telemetry.


v0.3.29 adds an orbitable battery reference from the Frame GLB, chemistry colors and capacity in Ah alongside existing nominal voltage and energy calculations. No flight or runtime prediction.


v0.3.30 adds fixed elevated and offset presentation poses to the educational Modes slideshow; no simulated flight, trajectories or control changes.


v0.4.0 redesigns the workstation shell, Overview, navigation, typography and Modes layout with responsive themes. Existing simulation and profile logic unchanged. Backup branch: backup/pre-ui-v0.4.
