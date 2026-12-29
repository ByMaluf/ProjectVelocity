import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import manifest from "@docs/asset-manifest.json";
import { getFilm, getMasters, type BikeSlug } from "@/lib/assets";

const root = fileURLToPath(new URL("../../", import.meta.url));
const models = Object.entries(manifest.models) as [BikeSlug, (typeof manifest.models)["aero-vector"]][];
const masters = models.flatMap(([, list]) => list);

const gitBlobSha = (content: Buffer) => createHash("sha1").update(`blob ${content.length}\0`).update(content).digest("hex");

describe("official assets", () => {
  it("lists 32 masters, eight per bike", () => {
    expect(masters).toHaveLength(manifest.officialMasterCount);
    for (const [, list] of models) expect(list).toHaveLength(8);
  });

  it.each(masters.map((master) => [master.source, master]))("%s is byte-identical to the approved file", (source, master) => {
    const content = readFileSync(root + source);
    expect(content.length).toBe(master.bytes);
    expect(gitBlobSha(content)).toBe(master.sha);
  });

  it.each(models)("%s serves its own masters, in manifest order", (slug, list) => {
    const served = getMasters(slug);
    expect(served.map(({ id }) => id)).toEqual(list.map(({ id }) => id));
    // Outside Next, an image import resolves to its path.
    served.forEach((image, index) => expect(String(image.src)).toContain(list[index]?.source));
    for (const { alt } of served) expect(alt.length).toBeGreaterThan(10);
  });

  it("the campaign film and its first frame are the approved files", () => {
    const [film] = manifest.films;
    const { src, poster } = getFilm("trail-rift-fpv");
    // The poster is taken from the film: if one changes, the other must follow.
    for (const [path, bytes, sha] of [
      [`public${src}`, film!.sourceBytes, film!.sourceSha],
      [film!.poster, film!.posterBytes, film!.posterSha],
    ] as const) {
      const content = readFileSync(root + path);
      expect(content.length).toBe(bytes);
      expect(gitBlobSha(content)).toBe(sha);
    }
    expect(String(poster)).toContain(film!.poster);
  });

  it.each(models)("%s has a link-preview image", (slug) => {
    expect(existsSync(`${root}public/og/${slug}.jpg`)).toBe(true);
  });
});
