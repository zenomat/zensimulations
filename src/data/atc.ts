import { register, type Shot as BaseShot } from './media';

export const atcCategories = [
  'Ground control',
  'Departures and tower',
  'Arrivals and radar',
  'Radio and training',
  'Operations and tools',
] as const;
export type AtcCategory = (typeof atcCategories)[number];

type Entry = Omit<BaseShot, 'folder' | 'category'> & { category: AtcCategory };

// Real captures from the running simulator (1920 x 1080). The simulation runs in the browser, so these come from a fresh
// session with simulated traffic and operator commands issued during capture. Map data: OpenStreetMap contributors (ODbL).
const entries: Entry[] = [
  { id: 'atc-ground-overview', category: 'Ground control', theme: 'light', title: 'Ground control overview',
    caption: 'Oslo Gardermoen (ENGM) with six departures waiting for pushback clearance. The strip list is on the right; simulation speed, stress meter and shift counters are in the bars.',
    alt: 'Airport map of ENGM with two parallel runways and a taxiway network, six aircraft at the gates and a list of six departures awaiting pushback clearance.' },
  { id: 'atc-gates-zoom', category: 'Ground control', theme: 'light', title: 'Piers and stands',
    caption: 'Zoomed to the terminal piers: stands, taxiway labels and aircraft callsigns on the OpenStreetMap-derived layout.',
    alt: 'Zoomed map of the terminal area with pier stands, labelled taxiways and six aircraft at their gates.' },
  { id: 'atc-gates-zoom-dark', category: 'Ground control', theme: 'dark', title: 'Piers and stands, dark theme',
    caption: 'The same area in the dark theme, paused.',
    alt: 'Dark themed map of the terminal piers with aircraft at the gates and a departures list.' },
  { id: 'atc-pushback-request', category: 'Departures and tower', theme: 'light', title: 'Pushback request',
    caption: 'A pilot asks for pushback ("Ground, WIF845, stand 185, request pushback."). The controller approves or rejects.',
    alt: 'Strip list where one departure is highlighted with a pilot request and the buttons Approve pushback and Reject.' },
  { id: 'atc-taxi-route', category: 'Departures and tower', theme: 'light', title: 'Taxi route suggestion',
    caption: 'The route planner proposes a path to a holding point of the chosen runway. Holding points are drawn on the map; Next route cycles alternatives and the controller approves the taxi.',
    alt: 'Map with a green taxi route from a gate to a runway holding point and the route controls in the strip panel.' },
  { id: 'atc-hold-short', category: 'Departures and tower', theme: 'light', title: 'Holding short of the runway',
    caption: 'The aircraft holds short of runway 19L. Ground hands it over to Tower.',
    alt: 'Strip showing Holding Short Of Runway with the button Hand over to Tower.' },
  { id: 'atc-line-up', category: 'Departures and tower', theme: 'light', title: 'Tower: line up',
    caption: 'On the Tower frequency the pilot reports ready for departure. The strip shows the queue position and the line-up clearance.',
    alt: 'Strip with the pilot call holding short runway 19L ready for departure and the button Clear line up.' },
  { id: 'atc-takeoff', category: 'Departures and tower', theme: 'light', title: 'Cleared for takeoff',
    caption: 'The aircraft is lined up on the runway. The last controller step is the takeoff clearance.',
    alt: 'Strip showing Lined Up and the button Cleared for takeoff, with the aircraft on the runway.' },
  { id: 'atc-arrival-control', category: 'Arrivals and radar', theme: 'light', title: 'Arrival control',
    caption: 'Spawn arrivals on a chosen runway and distance, or automatically with a seed. Landing order, arrival statistics and stand occupancy are listed.',
    alt: 'Dialog with arrival spawn controls, traffic handling options, landing order, statistics and a list of stands.' },
  { id: 'atc-arrivals-awaiting', category: 'Arrivals and radar', theme: 'light', title: 'Arrivals awaiting landing clearance',
    caption: 'Three arrivals on approach to runways 01L and 01R. The controller can clear to land, continue the approach or order a go-around.',
    alt: 'Arrivals tab with three aircraft and the buttons Cleared to land, Continue approach and Go around.' },
  { id: 'atc-near-miss', category: 'Arrivals and radar', theme: 'light', title: 'Near miss alert',
    caption: 'Two arrivals that were left without landing clearance went around repeatedly and came within 1.2 NM and 200 ft. The simulator raises an alert and adds stress.',
    alt: 'Alert reading near miss between two aircraft 1.2 nautical miles and 200 feet apart, above the arrivals list.' },
  { id: 'atc-ground-handover', category: 'Arrivals and radar', theme: 'light', title: 'After landing: contact Ground',
    caption: 'An arrival has vacated runway 01L via exit A5 and waits for the handover from Tower to Ground.',
    alt: 'Arrivals list with an aircraft awaiting ground handover and the button Contact Ground, and the aircraft near the runway exit on the map.' },
  { id: 'atc-radar', category: 'Arrivals and radar', theme: 'light', title: 'Approach and departure radar',
    caption: 'Radar window with range rings, the synthetic arrival and departure waypoints used by the simulator, the runways and a list of arrivals. The waypoints are not published procedures.',
    alt: 'Circular radar display with range rings to 40 nautical miles, waypoint markers, two runways in the centre, a near miss alert and an aircraft list.' },
  { id: 'atc-radio', category: 'Radio and training', theme: 'light', title: 'Radio communications',
    caption: 'Channels, the transmission in progress, the queue and the history of pilot requests. Voices come from a local speech server or from the browser. Channel frequencies are blurred.',
    alt: 'Radio panel with volume and effects controls, four radio channels, a transmitting message and a list of queued pilot requests.' },
  { id: 'atc-trainer', category: 'Radio and training', theme: 'dark', title: 'ATC trainer',
    caption: 'A pop-out guide shows, for every aircraft that needs an action, what to say, the same in pilot alphabet, and the readback to expect. The phraseology is simplified and not certified.',
    alt: 'Dark page with cards for three aircraft showing the controller phrase to say, its phonetic version and a button to hear it.' },
  { id: 'atc-operations', category: 'Operations and tools', theme: 'light', title: 'Operations tab',
    caption: 'Runway configuration, traffic loading and scenario saving, the generated traffic count and the communications log.',
    alt: 'Operations panel with runway controls, buttons for loading traffic and saving scenarios and a communications log.' },
];

export const atcShots = register(entries.map((e) => ({ ...e, folder: 'atc' })));
