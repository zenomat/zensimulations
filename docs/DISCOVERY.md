# Discovery report — Hydroelectric Power Plant Simulator

Date of inspection: 2026-12-22. Application inspected live at `http://localhost:6982/` (Chrome, 1920×1080, headless, observer session — no commands were issued). Source inspected **read-only** (README, `docs/*.md`, project files, folder structure, `Program.cs`, route attributes, test counts). Nothing in the simulator project was modified.

Status of the inspected plant: restored from an autosave, **simulation paused**, G1 and G2 generating (280.4 MW each, ≈ 560.7 MW), G3 stopped, 8 active alarms (e.g. lubrication oil refill). Because the session was an observer and the simulation was paused, nothing was started, resumed or changed.

## 1. Verified implemented functionality

Verified in the running UI **and** in source/docs.

| Area | What exists |
|---|---|
| Interface selection | `/` — Classic Operator Interface, Advanced Digital Twin, 3D Digital Twin, Maintenance & Failure, Realism Level (Easy/Medium), Configure Help, Plant State Manager |
| Classic SCADA screens | Plant Overview, Water System, Turbine, Generator, Synchronization, Electrical Grid, Thermal & Cooling, Solar Power Plant, Market & Performance, Electricity Market, Grid & Consumers, Alarms & Events, Trends, Realism Level |
| Plant topology | Reservoir → 3 intakes (I1 985 m, I2 975 m, I3 955 m) → common manifold → main penstock → 3 Francis turbines T1/T2/T3 → generators G1 (300 MW), G2 (300 MW), G3 (100 MW) → breakers 52G1–52G3 → 15.75 kV common bus → main transformer T1 (820 MVA, 15.75/420 kV) → 420 kV external grid |
| Operator commands | Intake gates, turbine start/stop/emergency stop/reset trip, excitation, synchronisation, breaker close/open, auxiliaries (hydraulic power unit, cooling water, lube oil), speed/load/AVR setpoints, plant production target, alarm acknowledgement; single controlling session (Observer / Take control) |
| Simulation engine | Deterministic fixed 100 ms step, UI-independent; pause and speed multipliers (1×–30×, 1–2 min/s) |
| Hydraulics | Reservoir mass balance, intake submergence/availability, gate model (5 %/s), penstock capacity, manifold flow split, head loss reported as diagnostic |
| Generator / electrical | Governor (PI speed mode; feed-forward + integral power mode), exciter/AVR first-order, synchronisation with ANSI 25 check, synchroscope and waveform scope |
| Thermal & cooling | Lumped heat-balance model for stator, bearings, oil, air; cooling pumps (lead/lag/standby), heat exchanger, warning/high-high/trip limits, latched trips, training faults |
| Transformer | T1 thermal model, two fan banks (AUTO/MANUAL/TEST), oil and winding limits, latched trip opening T1; failure scenarios calibrated in tests (`TransformerScenarioTests`) |
| Alarms | Condition-driven; acknowledgement does not clear the fault; alarm banner, events list |
| Maintenance & reliability | Overview, plans, schedule, failure catalogue, failure simulator, reliability settings, per-equipment pages |
| Realism levels | Easy / Medium (Medium adds generator jacking-oil system, mechanical interlocks, extra failures and maintenance) |
| Market & economics | Simulated NO1-style day-ahead prices (synthetic, fictional), energy settlement, consumer supply accounting, grid-consumer scenarios (290/430/600/800 MW) |
| Solar plant | PV blocks, inverters, 22 kV bus, weather model, connect/disconnect sequence, trips, anti-islanding; own 3D twin page |
| Digital twins | (a) Advanced 2D twin: rendered cutaway image with equipment hotspots, SCADA side panels, simulated CCTV, pan/zoom. (b) Three.js 3D twin: Live/Demo modes, views (Overview, Reservoir, Dam, Intakes, Powerhouse, Tailrace, Top), visualisation modes (Exterior, Cutaway, Hydraulic, Powerhouse, Electrical), equipment rendering (Solid/Transparent/Sectioned), live measurements, alarm markers, read-only. (c) 3D solar twin |
| CCTV | Wall of simulated camera feeds (video/images configured via `cctv.json`) |
| Persistence | Plant State Manager: autosave, named snapshots, JSON export/import, last-session recovery; SQLite snapshot repository |
| OPC UA | Embedded server (OPC Foundation .NET Standard stack), endpoint `opc.tcp://localhost:4840/PowerPlant`, read-only telemetry, user-name-authenticated command nodes, 250 ms publishing, tests with the OPC Foundation client |
| Themes | Light and dark, runtime toggle in header and on the 3D twin |
| Tests | xUnit/bUnit: 539 (engine/application) + 273 (web components) + 17 (OPC UA integration) test attributes ≈ 829 (theories count once) |

## 2. Partially implemented / limited

- **Ignition SCADA**: the OPC UA server has a documented connection recipe for Ignition 8.3 (user name/password, command node writes) and ships a local-only sample user. There is **no Ignition project in the repository** and no verification of a running Ignition integration was possible. Wording on the site: *"OPC UA interface designed for SCADA clients such as Ignition; connection documented"*. Not presented as a completed integration.
- **OPC UA** has no methods, no Alarms & Conditions, no historical access (documented limitation). Anonymous = read-only.
- **Trends** screen is empty while the simulation is paused (history is sampled per simulated second).
- **Solar plant** is disconnected in the inspected state; the solar interface was captured as found.
- **Water hammer, surge pressure transients** and detailed protection relays are **not modelled** (`MODEL.md`).
- Several advanced-twin values are displayed as "N/A / not configured" where the model has no data.

## 3. Planned functionality

No explicit public roadmap file was found. `docs/PHASE2_PLAN.md` (investigation) and the `surge-tank` folder document earlier plans; the site's roadmap therefore lists only items evidenced by the docs and avoids dates/percentages.

## 4. Verified technologies

- C# / .NET 10 (`net10.0`), ASP.NET Core, **Blazor Web App — Interactive Server** (`AddInteractiveServerComponents`)
- OPCFoundation.NetStandard.Opc.Ua.Server/Configuration 1.5.374.126
- Microsoft.Data.Sqlite (snapshot persistence)
- Three.js (vendored in `wwwroot/lib/three`) for the 3D twin; vanilla JavaScript modules for pan/zoom and instrument views
- SVG + CSS (theme variables `--sx-*`) for SCADA diagrams
- xUnit, bUnit; OPC Foundation client in OPC UA tests
- Solution layout: Domain · Simulation · Application · OpcUa · Web (+ 3 test projects)

Not found / not claimed: Kafka, Kubernetes, Terraform, cloud deployment, CI/CD, microservices, a database server.

## 5. Architectural observations

- Strict layering by project reference: `Domain` (enums, config, immutable snapshots) ← `Simulation` (pure engine, no UI/DI) ← `Application` (PlantSession, command service, persistence, market, solar service, trends) ← `OpcUa` and `Web`.
- One singleton `PlantSession` publishes an **immutable `PlantSnapshot`**; classic UI, both digital twins and the OPC UA server read the same snapshots. Digital twin UI state only holds selection/zoom/theme.
- All commands go through one command path (`PlantCommandService` / `PlantCommandGateway`), so UI buttons and OPC UA writes execute the same engine methods with the same interlocks.
- A read-only `StepCompleted` event feeds the market and solar services without changing the engine.
- Extension sections in the persisted snapshot (`Extensions["thermal"]`, `transformerCooling`, `norddal.solar`) with schema versions.
- Documented design rules: no randomness in the engine, determinism by step count, values not modelled shown as N/A, never invented.
- Model status is "engineering-inspired training simulation"; all constants are labelled demonstration/calibration values, not manufacturer data.

## 6. Screenshots captured

See `docs/SCREENSHOT_INVENTORY.md`. Originals: `assets/screenshots/original/`.

## 7. Open questions for the author

1. Confirm that an Ignition project exists and is working before any "SCADA integration" wording beyond "documented connection".
2. Whether to capture a running state (resume simulation) for Trends, scenario sequences (transformer fan-bank failure) and the connected solar plant. Not done: requires taking control and changing the plant.
3. The advanced-twin background and equipment images appear to be rendered/illustrative; confirm provenance and permission to publish them.
4. Public name for the plant ("Norddal Hydro" is fictional in the app) and the GitHub repository name/user for the Pages URL.
5. ATC simulator: no details were inspected, per brief.

---

# Discovery report: Air Traffic Control Simulator

Inspected 2026-12-22. Running app at `http://localhost:9875/` (Chrome, 1920x1080) and source at `E:\Source\ATC Simulator\ATCSimulator` read-only (README, `docs/*.md`, project files, folder structure, test attribute counts). Nothing in that project was modified. The simulation runs in the browser (Blazor WebAssembly), so operating a headless session did not touch the user's own open instance.

## Verified implemented functionality

| Area | Evidence |
|---|---|
| Airport | ENGM (Oslo Gardermoen), OpenStreetMap-derived layout, runways 01L/19R and 01R/19L, taxiways, stands, holding points; light and dark themes, pan and zoom |
| Departures | Pushback request, pushback, taxi request with suggested/alternative routes and holding point, taxiing (change route, hold, cancel), hold short, Ground to Tower handover, line-up, takeoff clearance. Walked through end to end in the running app |
| Arrivals | Arrival control dialog (spawn at distance, auto arrivals, seed, stand assignment), landing clearance, continue approach, go-around, vacate via exit, Contact Ground. Observed in the running app |
| Radar | Separate Approach and Departure radar window: range rings to 80 NM, synthetic arrival/departure waypoints, arrivals list, near-miss alert |
| Safety and scoring | Stress meter, shift status bar (handled, errors, crashes, ground, penalty), near-miss alert observed; ground incident classes and default penalties from `docs/GROUND_INCIDENTS.md` |
| Radio | Channels, transmission queue and history in the UI; deterministic phraseology; local speech server with Windows voices, radio effects, browser speech fallback |
| Voice recognition | Optional, off by default, offline Whisper through the local speech server, push-to-talk, deterministic command interpreter (documented; not exercised) |
| Advanced communications | Optional, off by default, difficulty presets (documented; not exercised) |
| Trainer | Pop-out "ATC Trainer" with what to say and readback (observed) |
| Traffic and scenarios | Load Traffic snapshot (OpenSky default, adsb.fi optional, through a local proxy), save and load scenario files (documented; the UI controls observed) |
| Layout editor | Corrections stored apart from imported data (documented) |
| Tests | NUnit; about 867 tests reported in the Phase 6 report, 1,100+ test attributes counted including test cases |

## Verified technologies

C#, .NET 8 (`net8.0`), Blazor WebAssembly, ASP.NET Core (Atc.Host), SVG, JavaScript modules, NUnit, System.Speech (Windows), Whisper.net, OpenStreetMap data (ODbL, attribution shown in the app), a Python tool for airport import. Not found: databases, cloud deployment, CI/CD configuration.

## Architectural observations

Solution of eleven projects: `Atc.Core`, `AirportOperations.Core`, `.Simulation`, `.Infrastructure`, `.Communications`, `.Traffic`, `Atc.Web`, `Atc.Host`, `Atc.SpeechServer`, `Atc.TrafficProxy`, tests. Airport-specific data lives in data files. Buttons and voice share one validated command service. Reference direction was read from the project files (Infrastructure does not reference Simulation).

## Limitations stated in the project documents

Single controller (no enforced position ownership), imported airborne traffic flies its own intercept, one-way taxi data and live occupancy not yet routing constraints, combined spoken instructions refused, synthetic arrival waypoints and generic missed approach are simulation-only, phraseology simplified and not certified, radar policy values need review.

## Open questions

1. Resolved: status wording "in active development" confirmed by the owner.
2. Attribution to OpenStreetMap contributors is shown on the page and in the footer (ODbL).
3. Resolved: the radio panel frequencies are blurred in the published screenshot (owner declined publishing them).
4. A control-panel screenshot (shows loopback addresses and process IDs) was captured but not published.
