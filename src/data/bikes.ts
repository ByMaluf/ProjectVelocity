import { getMaster, getMasters, type AssetImage, type BikeSlug } from "@/lib/assets";

export type { BikeSlug };
export type CategorySlug = "road" | "mountain" | "urban" | "electric";
export type Material = "carbon" | "aluminum";

export interface Feature {
  id: string;
  /** Short label used in navigation and captions. */
  label: string;
  title: string;
  body: string;
  /** One nominal fact from the Vehicle Bible. */
  fact: string;
  image: AssetImage;
}

export interface SpecGroup {
  title: string;
  rows: { label: string; value: string }[];
}

export interface Bike {
  slug: BikeSlug;
  /** Product line, e.g. "Aero". */
  line: string;
  /** Model name, e.g. "Vector". */
  model: string;
  /** Full official name. */
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  tagline: string;
  description: string;
  material: Material;
  materialLabel: string;
  finish: { name: string; swatch: string };
  /** The one detail that identifies this bike at a glance. */
  signature: { value: string; label: string };
  highlights: string[];
  features: Feature[];
  specs: SpecGroup[];
  images: {
    side: AssetImage;
    front: AssetImage;
    rear: AssetImage;
    gallery: AssetImage[];
  };
}

/**
 * Source: docs/content-v1.md and docs/vehicle-bibles/*. Figures are nominal concept
 * specifications. Price, weight, range and sizes are undefined on purpose: do not add them.
 */
export const BIKES: readonly Bike[] = [
  {
    slug: "aero-vector",
    line: "Aero",
    model: "Vector",
    name: "Velocity Aero Vector",
    category: "road",
    categoryLabel: "Road / Performance",
    tagline: "Built to move with purpose.",
    description: "A refined aero silhouette, integrated controls and a road-focused drivetrain.",
    material: "carbon",
    materialLabel: "Carbon monocoque",
    finish: { name: "Carbon Graphite", swatch: "#2e3033" },
    signature: { value: "55 mm", label: "carbon rims" },
    highlights: ["Carbon monocoque", "Electronic 2×12", "55 mm carbon rims"],
    features: [
      {
        id: "frame",
        label: "Frame",
        title: "Shaped for speed.",
        body: "A carbon monocoque frame with integrated aero geometry and a clean silhouette.",
        fact: "Carbon monocoque",
        image: getMaster("aero-vector", "frame-detail"),
      },
      {
        id: "cockpit",
        label: "Cockpit",
        title: "Control, integrated.",
        body: "An integrated cockpit creates a clean, purposeful connection between rider and machine.",
        fact: "One-piece bar and stem",
        image: getMaster("aero-vector", "cockpit-detail"),
      },
      {
        id: "wheels",
        label: "Wheels",
        title: "Precision at every turn.",
        body: "Deep-section carbon wheels and hydraulic disc brakes bring the road-oriented design together.",
        fact: "55 mm carbon rims",
        image: getMaster("aero-vector", "wheel-brake-detail"),
      },
      {
        id: "drivetrain",
        label: "Drivetrain",
        title: "Every shift counts.",
        body: "A 2×12 electronic drivetrain defines the Vector’s performance-focused configuration.",
        fact: "Electronic 2×12",
        image: getMaster("aero-vector", "drivetrain-detail"),
      },
    ],
    specs: [
      {
        title: "Frame",
        rows: [
          { label: "Frame", value: "Carbon monocoque" },
          { label: "Fork", value: "Aero carbon" },
          { label: "Seatpost", value: "Integrated aero profile" },
          { label: "Cable routing", value: "Fully internal" },
          { label: "Finish", value: "Carbon Graphite, matte with gloss details" },
        ],
      },
      {
        title: "Wheels",
        rows: [
          { label: "Size", value: "700c" },
          { label: "Rims", value: "Carbon, 55 mm deep" },
          { label: "Tires", value: "Road slick" },
        ],
      },
      {
        title: "Drivetrain",
        rows: [
          { label: "Configuration", value: "2×12" },
          { label: "Shifting", value: "Electronic" },
          { label: "Pedals", value: "Road clipless" },
        ],
      },
      {
        title: "Control",
        rows: [
          { label: "Cockpit", value: "One-piece aero drop bar" },
          { label: "Brakes", value: "Hydraulic disc" },
          { label: "Saddle", value: "Narrow performance profile" },
        ],
      },
    ],
    images: {
      side: getMaster("aero-vector", "side-profile"),
      front: getMaster("aero-vector", "front-3-4"),
      rear: getMaster("aero-vector", "rear-3-4"),
      gallery: getMasters("aero-vector"),
    },
  },
  {
    slug: "trail-rift",
    line: "Trail",
    model: "Rift",
    name: "Velocity Trail Rift",
    category: "mountain",
    categoryLabel: "MTB / Trail",
    tagline: "Find control beyond the road.",
    description: "A full-suspension design for changing terrain and technical trails.",
    material: "carbon",
    materialLabel: "Carbon frame and rear triangle",
    finish: { name: "Obsidian Carbon", swatch: "#1f2123" },
    signature: { value: "150/140 mm", label: "nominal suspension" },
    highlights: ["Full suspension", "Wireless 1×12", "29-inch wheels"],
    features: [
      {
        id: "suspension",
        label: "Suspension",
        title: "Built around the shock.",
        body: "An air shock sits under the top tube, joined to a compact linkage and a carbon rear triangle.",
        fact: "150 mm front / 140 mm rear",
        image: getMaster("trail-rift", "frame-suspension-detail"),
      },
      {
        id: "cockpit",
        label: "Cockpit",
        title: "Wide stance, short reach.",
        body: "A wide riser bar and a short stem keep steering direct when the trail tightens.",
        fact: "780 mm riser bar",
        image: getMaster("trail-rift", "cockpit-detail"),
      },
      {
        id: "wheels",
        label: "Wheels",
        title: "Tread for broken ground.",
        body: "High-volume trail tires on low-profile carbon rims, with a large front rotor and four-piston calipers.",
        fact: "29-inch wheels",
        image: getMaster("trail-rift", "wheel-brake-detail"),
      },
      {
        id: "drivetrain",
        label: "Drivetrain",
        title: "One ring. Wide range.",
        body: "A single chainring and a wide-range cassette, shifted wirelessly. No front derailleur.",
        fact: "Wireless 1×12",
        image: getMaster("trail-rift", "drivetrain-detail"),
      },
    ],
    specs: [
      {
        title: "Frame",
        rows: [
          { label: "Frame", value: "Carbon, full suspension" },
          { label: "Rear triangle", value: "Carbon" },
          { label: "Seatpost", value: "Dropper" },
          { label: "Protection", value: "Down tube and chainstay" },
          { label: "Finish", value: "Obsidian Carbon, matte and satin" },
        ],
      },
      {
        title: "Suspension",
        rows: [
          { label: "Fork", value: "150 mm, single crown" },
          { label: "Rear", value: "140 mm, air shock" },
          { label: "Layout", value: "Four-bar linkage" },
        ],
      },
      {
        title: "Wheels",
        rows: [
          { label: "Size", value: "29 in, front and rear" },
          { label: "Rims", value: "Carbon trail, low profile" },
          { label: "Tires", value: "2.4 to 2.5 in" },
        ],
      },
      {
        title: "Drivetrain and control",
        rows: [
          { label: "Configuration", value: "1×12, wide range" },
          { label: "Shifting", value: "Wireless electronic" },
          { label: "Brakes", value: "Hydraulic disc, four-piston, 200/180 mm" },
          { label: "Bar", value: "780 mm riser" },
          { label: "Pedals", value: "Flat platform" },
        ],
      },
    ],
    images: {
      side: getMaster("trail-rift", "side-profile"),
      front: getMaster("trail-rift", "front-3-4"),
      rear: getMaster("trail-rift", "rear-3-4"),
      gallery: getMasters("trail-rift"),
    },
  },
  {
    slug: "urban-flow",
    line: "Urban",
    model: "Flow",
    name: "Velocity Urban Flow",
    category: "urban",
    categoryLabel: "Urban",
    tagline: "A cleaner way through the city.",
    description: "A metallic frame, minimalist cockpit and belt-driven urban design.",
    material: "aluminum",
    materialLabel: "6061 aluminum",
    finish: { name: "Satin Silver", swatch: "#b5aca4" },
    signature: { value: "Belt drive", label: "eight-speed internal hub" },
    highlights: ["6061 aluminum", "Belt drive", "700 × 38 tires"],
    features: [
      {
        id: "frame",
        label: "Frame",
        title: "Open lines, quiet metal.",
        body: "A slim diamond frame in satin aluminum. Dropped seat stays leave the rear triangle low and compact.",
        fact: "6061 aluminum",
        image: getMaster("urban-flow", "frame-detail"),
      },
      {
        id: "cockpit",
        label: "Cockpit",
        title: "Eyes on the street.",
        body: "A nearly straight bar sits close to saddle height, with ergonomic grips and short cable runs.",
        fact: "620 mm bar",
        image: getMaster("urban-flow", "cockpit-detail"),
      },
      {
        id: "wheels",
        label: "Wheels",
        title: "Smooth in the middle, grooved at the edge.",
        body: "Low black rims carry 38 mm tires with a slick center and shallow shoulder grooves. Compact discs at both ends.",
        fact: "700 × 38 tires",
        image: getMaster("urban-flow", "wheel-brake-detail"),
      },
      {
        id: "drivetrain",
        label: "Drivetrain",
        title: "A belt instead of a chain.",
        body: "A toothed belt runs straight to an internal-gear hub. No cassette and no external derailleur.",
        fact: "Eight-speed internal hub",
        image: getMaster("urban-flow", "drivetrain-detail"),
      },
    ],
    specs: [
      {
        title: "Frame",
        rows: [
          { label: "Frame", value: "6061 aluminum, diamond" },
          { label: "Fork", value: "Rigid, matched to frame" },
          { label: "Seatpost", value: "Fixed, 27.2 mm" },
          { label: "Finish", value: "Satin Silver" },
        ],
      },
      {
        title: "Wheels",
        rows: [
          { label: "Size", value: "700c" },
          { label: "Rims", value: "Low profile, black" },
          { label: "Tires", value: "700 × 38, semi-slick" },
        ],
      },
      {
        title: "Drivetrain",
        rows: [
          { label: "Drive", value: "Toothed belt" },
          { label: "Gears", value: "Eight-speed internal hub" },
          { label: "Pedals", value: "Rubber platform" },
        ],
      },
      {
        title: "Control",
        rows: [
          { label: "Bar", value: "620 mm, slight backsweep" },
          { label: "Stem", value: "70 mm" },
          { label: "Brakes", value: "Hydraulic disc, 160 mm" },
        ],
      },
    ],
    images: {
      side: getMaster("urban-flow", "side-profile"),
      front: getMaster("urban-flow", "front-3-4"),
      rear: getMaster("urban-flow", "rear-3-4"),
      gallery: getMasters("urban-flow"),
    },
  },
  {
    slug: "e-line-pulse",
    line: "E-Line",
    model: "Pulse",
    name: "Velocity E-Line Pulse",
    category: "electric",
    categoryLabel: "Electric",
    tagline: "Integrated energy for the everyday journey.",
    description: "A compact mid-drive and integrated battery, made for city and all-road riding.",
    material: "aluminum",
    materialLabel: "6061 aluminum",
    finish: { name: "Ion Blue", swatch: "#537785" },
    signature: { value: "250 W / 500 Wh", label: "nominal mid-drive and battery" },
    highlights: ["250 W mid-drive", "500 Wh battery", "27.5-inch wheels"],
    features: [
      {
        id: "motor",
        label: "Motor and battery",
        title: "Energy, inside the frame.",
        body: "The battery sits within the down tube and the motor wraps the crank. Assistance responds to pedaling.",
        fact: "250 W motor, 500 Wh battery",
        image: getMaster("e-line-pulse", "frame-motor-battery-detail"),
      },
      {
        id: "cockpit",
        label: "Cockpit",
        title: "Only what you need to see.",
        body: "A small central display, an assist control on the left and a shift lever on the right.",
        fact: "Compact central display",
        image: getMaster("e-line-pulse", "cockpit-detail"),
      },
      {
        id: "wheels",
        label: "Wheels",
        title: "Room for rougher streets.",
        body: "Wider all-road tires, a short-travel fork and hydraulic discs suit uneven pavement.",
        fact: "27.5-inch wheels, 55-584 tires",
        image: getMaster("e-line-pulse", "wheel-brake-detail"),
      },
      {
        id: "drivetrain",
        label: "Drivetrain",
        title: "Simple gears, assisted.",
        body: "One chainring and a ten-speed cassette work alongside the mid-drive motor.",
        fact: "Mechanical 1×10",
        image: getMaster("e-line-pulse", "drivetrain-detail"),
      },
    ],
    specs: [
      {
        title: "Assist",
        rows: [
          { label: "Motor", value: "Mid-drive, 250 W" },
          { label: "Battery", value: "500 Wh, integrated in down tube" },
          { label: "Type", value: "Pedal assist" },
          { label: "Display", value: "Compact, central" },
        ],
      },
      {
        title: "Frame",
        rows: [
          { label: "Frame", value: "6061 aluminum" },
          { label: "Fork", value: "Short travel, 60 mm" },
          { label: "Seatpost", value: "Fixed" },
          { label: "Finish", value: "Ion Blue, satin metallic" },
        ],
      },
      {
        title: "Wheels",
        rows: [
          { label: "Size", value: "27.5 in" },
          { label: "Tires", value: "55-584, city and all-road" },
          { label: "Light", value: "Integrated front light" },
        ],
      },
      {
        title: "Drivetrain and control",
        rows: [
          { label: "Configuration", value: "1×10" },
          { label: "Shifting", value: "Mechanical" },
          { label: "Brakes", value: "Hydraulic disc, 180 mm" },
          { label: "Pedals", value: "Flat platform" },
        ],
      },
    ],
    images: {
      side: getMaster("e-line-pulse", "side-profile"),
      front: getMaster("e-line-pulse", "front-3-4"),
      rear: getMaster("e-line-pulse", "rear-3-4"),
      gallery: getMasters("e-line-pulse"),
    },
  },
];

export const BIKE_SLUGS = BIKES.map(({ slug }) => slug);

export function findBike(slug: string): Bike | undefined {
  return BIKES.find((bike) => bike.slug === slug);
}

export function getBike(slug: BikeSlug): Bike {
  const bike = findBike(slug);
  if (!bike) throw new Error(`Unknown bike "${slug}"`);
  return bike;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  title: string;
  description: string;
}

export const CATEGORIES: readonly Category[] = [
  {
    slug: "road",
    label: "Road",
    title: "Road bikes",
    description: "Low, long and integrated. The Aero line is drawn for speed on tarmac.",
  },
  {
    slug: "mountain",
    label: "Mountain",
    title: "Mountain bikes",
    description: "Suspension, volume and control. The Trail line is made for broken ground.",
  },
  {
    slug: "urban",
    label: "Urban",
    title: "Urban bikes",
    description: "Clean, quiet and direct. The Urban line keeps the daily ride simple.",
  },
  {
    slug: "electric",
    label: "Electric",
    title: "Electric bikes",
    description: "Assistance built into the frame. The E-Line covers city and all-road journeys.",
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}
