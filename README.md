# Punk FPV · FlightLab

v0.3.18 — laboratorio experimental de interfaz React/TypeScript, anteriormente llamado SimDron FlightLab. No es todavía un simulador de vuelo ni una controladora real. Contiene herramientas de diagnóstico de entradas reales del navegador, perfiles y experimentos independientes. No contiene código productivo ni configuraciones privadas.

`npm install` y `npm run dev` para ejecutar localmente. `npm run build` para compilar. GitHub Pages mediante Actions.

Los parámetros son inventario de UI, no ajustes calibrados. Los perfiles se guardan localmente en el navegador.
Real Environment includes a bounded keyboard-only model manipulation preview. It is not an aircraft simulation, has no flight modes, is not connected to rates/PID or physical telemetry, and does not use legacy code.

v0.3.18 corrects the reported reversed visual keyboard axes and shares the same pose initialization/reset path. No physical floor collision or flight controller is present.

v0.3.18 keeps the close exterior inspection camera centered on the visual preview, including after reset; no changes to flight physics or UI layout.
