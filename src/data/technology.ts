import { getBike, type BikeSlug } from "./bikes";
import type { AssetImage } from "@/lib/assets";

export interface TechnologyEntry {
  bike: BikeSlug;
  model: string;
  title: string;
  body: string;
  image: AssetImage;
}

export interface TechnologySystem {
  id: string;
  title: string;
  body: string;
  entries: TechnologyEntry[];
}

const entry = (slug: BikeSlug, featureId: string, title: string, body: string): TechnologyEntry => {
  const bike = getBike(slug);
  const feature = bike.features.find(({ id }) => id === featureId);
  if (!feature) throw new Error(`Unknown feature "${slug}/${featureId}"`);
  return { bike: slug, model: bike.model, title, body, image: feature.image };
};

export const TECHNOLOGY: readonly TechnologySystem[] = [
  {
    id: "frame-design",
    title: "Frame design",
    body: "Two carbon frames, two different jobs. One is drawn around air, the other around movement.",
    entries: [
      entry("aero-vector", "frame", "Continuous carbon", "A monocoque with a deep down tube, dropped seat stays and fully internal cables."),
      entry("trail-rift", "suspension", "Carbon that moves", "The front triangle leaves room for an air shock. A compact linkage connects it to the rear triangle."),
    ],
  },
  {
    id: "control",
    title: "Control",
    body: "Where the rider meets the machine. Bar shape and width follow the ground each bike is made for.",
    entries: [
      entry("aero-vector", "cockpit", "One piece", "Drop bar and stem are formed together and sit low at the front."),
      entry("trail-rift", "cockpit", "780 mm wide", "A riser bar and a short stem give leverage on loose, technical trails."),
      entry("urban-flow", "cockpit", "Nearly straight", "A 620 mm bar close to saddle height, with short cable runs."),
    ],
  },
  {
    id: "braking",
    title: "Braking",
    body: "Every Velocity stops with hydraulic discs. Rotor size and caliper change with speed and terrain.",
    entries: [
      entry("aero-vector", "wheels", "Discreet on the road", "Slim rotors and dark calipers, framed by a 55 mm carbon rim."),
      entry("trail-rift", "wheels", "Four pistons for the trail", "A 200 mm rotor at the front and 180 mm at the rear."),
      entry("e-line-pulse", "wheels", "180 mm at both ends", "Larger rotors than the Flow, matched to an assisted bike."),
    ],
  },
  {
    id: "transmission",
    title: "Transmission",
    body: "Four bikes, four ways to turn effort into motion.",
    entries: [
      entry("aero-vector", "drivetrain", "Electronic 2×12", "Two chainrings and a close-ratio cassette for the road."),
      entry("trail-rift", "drivetrain", "Wireless 1×12", "One chainring and a wide-range cassette. No shift cable at the rear."),
      entry("urban-flow", "drivetrain", "Belt and internal hub", "A toothed belt drives eight gears sealed inside the rear hub."),
      entry("e-line-pulse", "drivetrain", "Mechanical 1×10", "An external chain drivetrain that works with the mid-drive motor."),
    ],
  },
  {
    id: "integrated-assist",
    title: "Integrated assist",
    body: "On the Pulse, motor and battery are part of the frame rather than something added to it.",
    entries: [
      entry("e-line-pulse", "motor", "Mid-drive, 250 W nominal", "The motor wraps the crank. A 500 Wh battery sits inside the down tube, behind a slim cover."),
    ],
  },
];
