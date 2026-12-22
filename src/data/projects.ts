// Project registry. To add a simulator: add an entry here and either
//  - set `detail: 'case-study'` and add a page component in ProjectPage.tsx, or
//  - leave `detail: 'placeholder'` to use the generic "under preparation" page.
// See README.md, "Adding a project".
export type ProjectStatus = 'active' | 'preparing';

export interface Project {
  slug: string;
  title: string;
  short: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  statusLabel: string;
  stack: string[];
  stackNote?: string;
  cover?: string; // file name in public/images/<folder>/
  coverAlt?: string;
  folder?: string;
  detail: 'case-study' | 'placeholder';
  metaDescription: string;
}

export const projects: Project[] = [
  {
    slug: 'hydroelectric-power-plant-simulator',
    title: 'Hydroelectric Power Plant Simulator',
    short: 'Hydropower simulator',
    summary:
      'An interactive engineering simulation exploring hydroelectric generation, industrial process control, electrical systems, digital twins and operational decision-making.',
    category: 'Energy systems simulation',
    status: 'active',
    statusLabel: 'Independent project, in active development',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor Server', 'OPC UA', 'Three.js', 'JavaScript', 'SVG'],
    cover: 'plant-overview',
    coverAlt:
      'Plant overview screen of the hydroelectric power plant simulator showing reservoir, three intakes, penstock, three turbine-generator units, common bus, transformer and external grid.',
    folder: 'hydropower',
    detail: 'case-study',
    metaDescription:
      'Engineering case study of an independent hydroelectric power plant simulator: Francis turbines, electrical synchronisation, 2D and 3D digital twins, thermal models and an OPC UA interface, built with C#, .NET and Blazor.',
  },
  {
    slug: 'air-traffic-control-simulator',
    title: 'Air Traffic Control Simulator',
    short: 'ATC simulator',
    summary:
      'An independent aviation simulation project exploring airport operations, aircraft movements, traffic coordination and air traffic control procedures.',
    category: 'Aviation systems simulation',
    status: 'active',
    statusLabel: 'Independent project, in active development',
    stack: ['C#', '.NET 8', 'Blazor WebAssembly', 'ASP.NET Core', 'SVG', 'JavaScript', 'OpenStreetMap data', 'Windows speech', 'Whisper.net', 'NUnit'],
    cover: 'atc-ground-overview',
    coverAlt: 'Map of Oslo Gardermoen airport with two runways, taxiways and six aircraft at the gates, next to a list of departures awaiting pushback clearance.',
    folder: 'atc',
    detail: 'case-study',
    metaDescription:
      'Engineering case study of an independent air traffic control simulator for Oslo Gardermoen: ground, tower and radar positions, taxi routing on OpenStreetMap data, radio phraseology, optional voice recognition, built with C#, .NET and Blazor WebAssembly.',
  },
];

export const projectPath = (p: Project) => `/projects/${p.slug}`;
export const findProject = (slug?: string) => projects.find((p) => p.slug === slug);
