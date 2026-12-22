# Screenshot inventory

Captured 2026-12-22 from `http://localhost:6982/` with Chrome (Playwright), 1920x1080, one observer session, simulation paused, plant restored from an autosave. No command was issued. Script: `tools/capture/capture.mjs`. Originals: `assets/screenshots/original/` (30 files). Published: 29 WebP files with thumbnails.

## Published (29)

| Brief priority | Screen | File | Theme |
|---|---|---|---|
| A1 | Main plant overview | plant-overview | light, dark |
| A2 | Hydraulic process overview | water-system | light |
| A3 | Generator room | generator-room | light |
| A4 | Electrical synchronisation | synchronization | light, dark |
| A5 | Interactive 3D twin | twin-3d-overview, twin-3d-powerhouse, twin-3d-hydraulic, twin-3d-electrical | light; overview also dark |
| A6 | 2D digital twin | twin-advanced | light, dark |
| A7 | Electrical grid overview | electrical-grid | light, dark |
| B8 | Turbine controls | turbine-control | light |
| B9 | Intake gate controls | water-system (per-intake controls) | light |
| B10 | Cooling systems | thermal-cooling | light, dark |
| B11 | Transformer monitoring | electrical-grid (T1 cooling panel) | light, dark |
| B12 | Maintenance | maintenance-overview, reliability | light |
| B13 | Alarm management | alarms-events | light |
| B14 | Failure scenarios | failure-simulator (injection and preview only) | light |
| B15 | Electricity market | electricity-market, market-performance, grid-consumers | light |
| B16 | Solar integration | solar-plant, twin-3d-solar | light |
| B18 | CCTV | cctv-wall | dark |
| C | Start screen | interface-selection | light |

## Not captured, and why

- **Industrial communication / OPC UA interface (B17):** the simulator has no OPC UA screen. The website shows a diagram based on `docs/OPCUA.md` instead.
- **Equipment failure stages (B14), connected solar plant, trends (C22):** would need the simulation running and operator control, which changes plant state. Trends are empty while paused. Recommended as a follow-up capture session once you approve taking control.
- **Settings (C21):** realism, help configuration (shows local file paths) and plant-state screens were captured but deliberately not published.

## Publication review

Checked for credentials, addresses, employer material and local paths. The published screens show only fictional plant data (Norddal Hydro, fictional prices). Rendered illustrations (generator hall, advanced twin background, 3D terrain) are the application's own assets, and captions say so. Confirm you have the right to publish those images (see open question 3 in `DISCOVERY.md`).


---

# ATC simulator screenshots

Captured 2026-12-22 from `http://localhost:9875/` with Chrome (Playwright), 1920x1080, in a fresh headless session (the simulation runs in the browser). Traffic was spawned and controller commands were issued by `tools/capture/atc-run4.mjs` to `atc-run8.mjs`. Originals: `assets/screenshots/atc-original/` (16 files). All 16 are published as WebP in `public/images/atc/`.

| Category | Screens |
|---|---|
| Ground control | ground overview, piers and stands (light and dark) |
| Departures and tower | pushback request, taxi route suggestion, holding short, tower line-up, cleared for takeoff |
| Arrivals and radar | arrival control, arrivals awaiting landing clearance, near miss alert, ground handover, radar window |
| Radio and training | radio panel, ATC trainer |
| Operations and tools | operations tab |

Redacted: the radio panel capture has its four channel frequencies blurred (`scripts/redact-atc-radio.mjs`); the unredacted original stays local. Not published: control panel (loopback addresses and process IDs), layout editor and viewer (not captured), voice test and settings dialogs. The near-miss capture arose because two arrivals were left without clearance during the scripted run; the caption says so.

Map data in these screenshots: © OpenStreetMap contributors, ODbL (shown in the page and footer).
