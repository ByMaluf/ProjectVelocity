import { getCampaign, getMaster, type AssetImage, type BikeSlug } from "@/lib/assets";

export type StorySlug = "precision-in-motion" | "beyond-the-road";

export interface StorySection {
  heading: string;
  body: string;
  image?: AssetImage;
}

export interface Story {
  slug: StorySlug;
  title: string;
  topic: string;
  excerpt: string;
  lead: string;
  cover: AssetImage;
  /** Keeps the subject in frame when the cover is cropped, both to a wide banner and to a phone. */
  coverPosition: string;
  /** Image used in listings, where the crop differs from the article cover. */
  teaser: AssetImage;
  sections: StorySection[];
  bike: BikeSlug;
}

export const STORIES: readonly Story[] = [
  {
    slug: "precision-in-motion",
    title: "Precision in motion",
    topic: "Engineering",
    excerpt: "How four ideas come together in one silhouette.",
    lead: "The Vector brings four ideas into one design: a carbon monocoque silhouette, an integrated cockpit, deep-section wheels and an electronic drivetrain.",
    cover: getMaster("aero-vector", "rear-3-4"),
    coverPosition: "50% 8%",
    teaser: getMaster("aero-vector", "front-view"),
    sections: [
      {
        heading: "Before the ride begins",
        body: "The project explores how these forms can communicate precision before a ride begins. The low front, the near-horizontal top tube and the dropped seat stays all point in one direction, even when the bike is standing still.",
      },
      {
        heading: "One line, one direction",
        body: "A single lime line starts along the top tube, turns at the head tube and ends a short way down. It traces the path the structure already takes.",
        image: getMaster("aero-vector", "frame-detail"),
      },
      {
        heading: "Seen in parts",
        body: "Each photograph reveals one part of that design language: the bar and stem formed as one piece, the depth of the rim, the compact electronics of the drivetrain.",
        image: getMaster("aero-vector", "cockpit-detail"),
      },
    ],
    bike: "aero-vector",
  },
  {
    slug: "beyond-the-road",
    title: "Beyond the road",
    topic: "Terrain",
    excerpt: "A different expression of movement, shaped by rock and root.",
    lead: "The Rift is a different expression of movement. Wide trail tires, a full-suspension architecture and a wide-range drivetrain define a bicycle intended for changing terrain.",
    cover: getCampaign("trail-landscape"),
    coverPosition: "96% 60%",
    teaser: getMaster("trail-rift", "front-view"),
    sections: [
      {
        heading: "Mineral, not polished",
        body: "The campaign contrasts mineral landscapes with the controlled technical studio, connecting product design with the experience of riding outdoors. The finish follows that idea: a carbon tone close to stone, with very little shine.",
        image: getCampaign("trail-action"),
      },
      {
        heading: "Movement within movement",
        body: "Two wheels follow the ground while the rider stays composed above them. The air shock sits under the top tube, so the working part of the bike is also the part you notice first.",
        image: getMaster("trail-rift", "frame-suspension-detail"),
      },
      {
        heading: "A break in the line",
        body: "Two short lime marks cross the upper down tube, slightly offset from each other. They stand for the rift that gives the bike its name.",
        image: getMaster("trail-rift", "cockpit-detail"),
      },
    ],
    bike: "trail-rift",
  },
];

export function findStory(slug: string): Story | undefined {
  return STORIES.find((story) => story.slug === slug);
}
