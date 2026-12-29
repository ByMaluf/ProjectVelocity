import { getMasters, type BikeSlug } from "./assets";

/** Link-preview image for a bike. The files come from scripts/build-social-images.mjs. */
export function socialImage(slug: BikeSlug) {
  const frame = getMasters(slug).find(({ id }) => id.startsWith("frame-"));
  return { url: `/og/${slug}.jpg`, width: 1200, height: 630, alt: frame?.alt ?? "" };
}
