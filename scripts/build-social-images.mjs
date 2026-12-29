/**
 * Derives link-preview images and the Apple touch icon from the official assets.
 * Sources are only read. Run with `node scripts/build-social-images.mjs` after an asset changes.
 */
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const path = (relative) => `${root}${relative}`;
const WIDTH = 1200;
const HEIGHT = 630;
const BLACK = "#0a0a0a";
const jpeg = { quality: 84, mozjpeg: true };

const manifest = JSON.parse(await readFile(path("docs/asset-manifest.json"), "utf8"));
await mkdir(path("public/og"), { recursive: true });

// One preview per bike. The frame close-up survives the wide crop; full-bike views would lose saddle and tires.
await Promise.all(
  Object.entries(manifest.models).map(([slug, masters]) => {
    const frame = masters.find(({ id }) => id.startsWith("frame-"));
    return sharp(path(frame.source)).resize(WIDTH, HEIGHT, { fit: "cover" }).jpeg(jpeg).toFile(path(`public/og/${slug}.jpg`));
  }),
);

// Site preview: the same stage, cutout and logo as the home hero.
const stage = sharp(path("assets/campaigns/home/web/home-aero-stage.webp")).resize(WIDTH, HEIGHT, { fit: "cover" });
const bike = await sharp(path("assets/campaigns/home/web/home-aero-cutout.webp")).trim().resize({ height: 590 }).toBuffer({ resolveWithObject: true });
const logo = await sharp(path("assets/brand/velocity-logo.svg"), { density: 300 }).resize({ width: 330 }).toBuffer({ resolveWithObject: true });
await stage
  .composite([
    { input: bike.data, left: WIDTH - bike.info.width - 20, top: 25 },
    { input: logo.data, left: 60, top: HEIGHT - logo.info.height - 60 },
  ])
  .jpeg(jpeg)
  .toFile(path("src/app/opengraph-image.jpg"));

await sharp(path("assets/brand/velocity-icon-dark.svg"), { density: 600 })
  .resize(180, 180, { fit: "contain", background: BLACK })
  .flatten({ background: BLACK })
  .png()
  .toFile(path("src/app/apple-icon.png"));
