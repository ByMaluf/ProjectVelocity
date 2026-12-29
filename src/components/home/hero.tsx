import { getImageProps } from "next/image";
import { getBike } from "@/data/bikes";
import { getCampaign } from "@/lib/assets";
import { HeroScene } from "./hero-scene";

export function Hero() {
  const bike = getCampaign("home-aero-cutout");
  // A small copy of the cutout is enough to keep the light inside the bike's outline.
  const { props: mask } = getImageProps({ src: bike.src, alt: "", width: 640, quality: 82 });

  return <HeroScene stage={getCampaign("home-aero-stage")} bike={bike} mask={mask.src} specs={getBike("aero-vector").highlights} />;
}
