import type { BikeSlug } from "@/lib/assets";

export type Terrain = "road" | "trail" | "city";
export type Energy = "human" | "assist";
export type Priority = "speed" | "control" | "daily" | "assist";

export interface Answers {
  terrain: Terrain;
  energy: Energy;
  priority: Priority;
}

export interface Recommendation {
  slug: BikeSlug;
  reasons: string[];
}

const BY_TERRAIN: Record<Terrain, BikeSlug> = { road: "aero-vector", trail: "trail-rift", city: "urban-flow" };

const TERRAIN_REASON: Record<Terrain, string> = {
  road: "You ride mostly on the road, which is what the Aero line is drawn for.",
  trail: "You ride trails, and the Rift is the only full-suspension bike in the range.",
  city: "You ride in the city, where the Flow’s belt drive and simple cockpit fit best.",
};

const ASSIST_TERRAIN_REASON: Record<Terrain, string> = {
  road: "It is comfortable on paved roads, with a more relaxed position than the Vector.",
  trail: "It suits city and all-road riding. For technical trails, look at the Rift, which has no motor.",
  city: "It is made for longer city journeys and uneven pavement.",
};

const PRIORITY_REASON: Record<BikeSlug, Record<Priority, string>> = {
  "aero-vector": {
    speed: "You put speed first: low front, 55 mm rims and a 2×12 road drivetrain.",
    control: "For control, it pairs a one-piece cockpit with hydraulic disc brakes.",
    daily: "For daily use it is a focused choice. If comfort matters more, compare it with the Flow.",
    assist: "",
  },
  "trail-rift": {
    speed: "For speed off-road, its suspension and wide tires help you carry it over rough ground.",
    control: "You put control first: 150/140 mm of nominal suspension, a wide bar and large rotors.",
    daily: "For frequent rides, the dropper post and wide gear range cover varied trails.",
    assist: "",
  },
  "urban-flow": {
    speed: "For brisk city riding, it keeps a slim frame and semi-slick tires.",
    control: "For control in traffic, the bar sits near saddle height and the brakes are hydraulic discs.",
    daily: "You put daily riding first: a belt instead of a chain, and gears sealed inside the hub.",
    assist: "",
  },
  "e-line-pulse": {
    speed: "Assistance helps you get up to pace, though the Vector is the bike drawn for speed.",
    control: "For control, it has a short-travel fork, wide tires and 180 mm rotors.",
    daily: "For daily riding, the display, lights and battery are already part of the bike.",
    assist: "You put assistance first: a 250 W nominal mid-drive and a battery inside the frame.",
  },
};

/** "Assistance" is only a meaningful priority once the rider has asked for a motor. */
export function prioritiesFor(energy: Energy | undefined): Priority[] {
  return energy === "assist" ? ["assist", "daily", "control", "speed"] : ["speed", "control", "daily"];
}

/** Deterministic: energy decides first, then terrain. Priority explains the match. */
export function recommend({ terrain, energy, priority }: Answers): Recommendation {
  const slug = energy === "assist" ? "e-line-pulse" : BY_TERRAIN[terrain];
  const reasons =
    energy === "assist"
      ? ["You asked for assistance, and the Pulse is the electric bike in the range.", ASSIST_TERRAIN_REASON[terrain]]
      : [TERRAIN_REASON[terrain]];
  const why = PRIORITY_REASON[slug][priority];
  return { slug, reasons: why ? [...reasons, why] : reasons };
}
