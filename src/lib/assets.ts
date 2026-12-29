import type { StaticImageData } from "next/image";
import manifest from "@docs/asset-manifest.json";

import aeroVectorSideProfile from "@assets/bikes/aero/vector/master/aero-vector-side-profile-master.png";
import aeroVectorFront34 from "@assets/bikes/aero/vector/master/aero-vector-front-3-4-master.png";
import aeroVectorRear34 from "@assets/bikes/aero/vector/master/aero-vector-rear-3-4-master.png";
import aeroVectorFrontView from "@assets/bikes/aero/vector/master/aero-vector-front-view-master.png";
import aeroVectorFrameDetail from "@assets/bikes/aero/vector/master/aero-vector-frame-detail-master.png";
import aeroVectorCockpitDetail from "@assets/bikes/aero/vector/master/aero-vector-cockpit-detail-master.png";
import aeroVectorWheelBrakeDetail from "@assets/bikes/aero/vector/master/aero-vector-wheel-brake-detail-master.png";
import aeroVectorDrivetrainDetail from "@assets/bikes/aero/vector/master/aero-vector-drivetrain-detail-master.png";

import trailRiftSideProfile from "@assets/bikes/trail/rift/master/trail-rift-side-profile-master.png";
import trailRiftFront34 from "@assets/bikes/trail/rift/master/trail-rift-front-3-4-master.png";
import trailRiftRear34 from "@assets/bikes/trail/rift/master/trail-rift-rear-3-4-master.png";
import trailRiftFrontView from "@assets/bikes/trail/rift/master/trail-rift-front-view-master.png";
import trailRiftFrameSuspensionDetail from "@assets/bikes/trail/rift/master/trail-rift-frame-suspension-detail-master.png";
import trailRiftCockpitDetail from "@assets/bikes/trail/rift/master/trail-rift-cockpit-detail-master.png";
import trailRiftWheelBrakeDetail from "@assets/bikes/trail/rift/master/trail-rift-wheel-brake-detail-master.png";
import trailRiftDrivetrainDetail from "@assets/bikes/trail/rift/master/trail-rift-drivetrain-detail-master.png";

import urbanFlowSideProfile from "@assets/bikes/urban/flow/master/urban-flow-side-profile-master.png";
import urbanFlowFront34 from "@assets/bikes/urban/flow/master/urban-flow-front-3-4-master.png";
import urbanFlowRear34 from "@assets/bikes/urban/flow/master/urban-flow-rear-3-4-master.png";
import urbanFlowFrontView from "@assets/bikes/urban/flow/master/urban-flow-front-view-master.png";
import urbanFlowFrameDetail from "@assets/bikes/urban/flow/master/urban-flow-frame-detail-master.png";
import urbanFlowCockpitDetail from "@assets/bikes/urban/flow/master/urban-flow-cockpit-detail-master.png";
import urbanFlowWheelBrakeDetail from "@assets/bikes/urban/flow/master/urban-flow-wheel-brake-detail-master.png";
import urbanFlowDrivetrainDetail from "@assets/bikes/urban/flow/master/urban-flow-drivetrain-detail-master.png";

import eLinePulseSideProfile from "@assets/bikes/e-line/pulse/master/e-line-pulse-side-profile-master.png";
import eLinePulseFront34 from "@assets/bikes/e-line/pulse/master/e-line-pulse-front-3-4-master.png";
import eLinePulseRear34 from "@assets/bikes/e-line/pulse/master/e-line-pulse-rear-3-4-master.png";
import eLinePulseFrontView from "@assets/bikes/e-line/pulse/master/e-line-pulse-front-view-master.png";
import eLinePulseFrameMotorBatteryDetail from "@assets/bikes/e-line/pulse/master/e-line-pulse-frame-motor-battery-detail-master.png";
import eLinePulseCockpitDetail from "@assets/bikes/e-line/pulse/master/e-line-pulse-cockpit-detail-master.png";
import eLinePulseWheelBrakeDetail from "@assets/bikes/e-line/pulse/master/e-line-pulse-wheel-brake-detail-master.png";
import eLinePulseDrivetrainDetail from "@assets/bikes/e-line/pulse/master/e-line-pulse-drivetrain-detail-master.png";

import homeAeroCutout from "@assets/campaigns/home/web/home-aero-cutout.webp";
import homeAeroStage from "@assets/campaigns/home/web/home-aero-stage.webp";
import trailAction from "@assets/campaigns/home/web/trail-action.webp";
import trailLandscape from "@assets/campaigns/home/web/trail-landscape.webp";
import trailRiftFpvPoster from "@assets/campaigns/home/web/trail-rift-fpv-poster.webp";

/**
 * Typed map over docs/asset-manifest.json. Imports are literal so Next reads the
 * real dimensions; alt text comes from the manifest. The official master PNGs are
 * only ever delivered through the image optimizer.
 */
const MASTERS = {
  "aero-vector": {
    "side-profile": aeroVectorSideProfile,
    "front-3-4": aeroVectorFront34,
    "rear-3-4": aeroVectorRear34,
    "front-view": aeroVectorFrontView,
    "frame-detail": aeroVectorFrameDetail,
    "cockpit-detail": aeroVectorCockpitDetail,
    "wheel-brake-detail": aeroVectorWheelBrakeDetail,
    "drivetrain-detail": aeroVectorDrivetrainDetail,
  },
  "trail-rift": {
    "side-profile": trailRiftSideProfile,
    "front-3-4": trailRiftFront34,
    "rear-3-4": trailRiftRear34,
    "front-view": trailRiftFrontView,
    "frame-suspension-detail": trailRiftFrameSuspensionDetail,
    "cockpit-detail": trailRiftCockpitDetail,
    "wheel-brake-detail": trailRiftWheelBrakeDetail,
    "drivetrain-detail": trailRiftDrivetrainDetail,
  },
  "urban-flow": {
    "side-profile": urbanFlowSideProfile,
    "front-3-4": urbanFlowFront34,
    "rear-3-4": urbanFlowRear34,
    "front-view": urbanFlowFrontView,
    "frame-detail": urbanFlowFrameDetail,
    "cockpit-detail": urbanFlowCockpitDetail,
    "wheel-brake-detail": urbanFlowWheelBrakeDetail,
    "drivetrain-detail": urbanFlowDrivetrainDetail,
  },
  "e-line-pulse": {
    "side-profile": eLinePulseSideProfile,
    "front-3-4": eLinePulseFront34,
    "rear-3-4": eLinePulseRear34,
    "front-view": eLinePulseFrontView,
    "frame-motor-battery-detail": eLinePulseFrameMotorBatteryDetail,
    "cockpit-detail": eLinePulseCockpitDetail,
    "wheel-brake-detail": eLinePulseWheelBrakeDetail,
    "drivetrain-detail": eLinePulseDrivetrainDetail,
  },
} as const satisfies Record<string, Record<string, StaticImageData>>;

export type BikeSlug = keyof typeof MASTERS;
export type ViewId = { [S in BikeSlug]: keyof (typeof MASTERS)[S] }[BikeSlug];

export interface AssetImage {
  id: string;
  src: StaticImageData;
  alt: string;
}

/** The eight official views of a bike, in manifest order. */
export function getMasters(slug: BikeSlug): AssetImage[] {
  const sources: Record<string, StaticImageData> = MASTERS[slug];
  return manifest.models[slug].map(({ id, alt }) => {
    const src = sources[id];
    if (!src) throw new Error(`Missing import for master "${slug}/${id}"`);
    return { id, src, alt };
  });
}

export function getMaster<S extends BikeSlug>(slug: S, view: keyof (typeof MASTERS)[S] & string): AssetImage {
  const image = getMasters(slug).find(({ id }) => id === view);
  if (!image) throw new Error(`Unknown master "${slug}/${view}"`);
  return image;
}

const COMPLEMENTARY = {
  "home-aero-stage": homeAeroStage,
  "home-aero-cutout": homeAeroCutout,
  "trail-landscape": trailLandscape,
  "trail-action": trailAction,
} as const;

export type CampaignId = keyof typeof COMPLEMENTARY;

export function getCampaign(id: CampaignId): AssetImage {
  const entry = manifest.complementaryAssets.find((asset) => asset.id === id);
  if (!entry) throw new Error(`Unknown campaign asset "${id}"`);
  return { id, src: COMPLEMENTARY[id], alt: entry.alt };
}

export interface AssetFilm {
  id: string;
  /** Public address of the file. */
  src: string;
  /** First frame of the film, so one can take the place of the other. */
  poster: StaticImageData;
  alt: string;
}

const POSTERS = { "trail-rift-fpv": trailRiftFpvPoster } as const;

export function getFilm(id: keyof typeof POSTERS): AssetFilm {
  const entry = manifest.films.find((film) => film.id === id);
  if (!entry) throw new Error(`Unknown film "${id}"`);
  return { id, src: entry.url, poster: POSTERS[id], alt: entry.alt };
}
