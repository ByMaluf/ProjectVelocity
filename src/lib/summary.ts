import type { Bike } from "@/data/bikes";

/** Serializable slice of a bike for client components, so the full image map stays on the server. */
export type BikeSummary = Pick<
  Bike,
  | "slug"
  | "line"
  | "model"
  | "name"
  | "category"
  | "categoryLabel"
  | "tagline"
  | "description"
  | "material"
  | "materialLabel"
  | "finish"
  | "signature"
> & { images: Pick<Bike["images"], "side" | "front"> };

export function toSummary(bike: Bike): BikeSummary {
  const { slug, line, model, name, category, categoryLabel, tagline, description } = bike;
  const { material, materialLabel, finish, signature, images } = bike;
  return {
    slug,
    line,
    model,
    name,
    category,
    categoryLabel,
    tagline,
    description,
    material,
    materialLabel,
    finish,
    signature,
    images: { side: images.side, front: images.front },
  };
}
