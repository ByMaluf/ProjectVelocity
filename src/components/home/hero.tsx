import { ButtonLink } from "@/components/ui/button";
import { getBike } from "@/data/bikes";
import { getCampaign } from "@/lib/assets";
import { HeroScene } from "./hero-scene";
import styles from "./hero.module.css";

const TITLE = ["Built", "for", "Motion."];

export function Hero() {
  const vector = getBike("aero-vector");

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <h1 id="hero-title" className={styles.title}>
          {TITLE.map((word) => (
            <span key={word} className={styles.line}>
              <span>{word}</span>{" "}
            </span>
          ))}
        </h1>
        <div className={styles.details}>
          <p className="max-w-[26rem] text-lead text-white/85">
            Precision in every line. Performance in every ride. Meet the Aero Vector.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/bikes">Explore bikes</ButtonLink>
            <ButtonLink href="/bikes/aero-vector" variant="secondary">
              Discover Vector
            </ButtonLink>
          </div>
        </div>
      </div>

      <HeroScene stage={getCampaign("home-aero-stage")} bike={getCampaign("home-aero-cutout")} />

      <ul className={styles.specs} aria-label="Aero Vector highlights">
        {vector.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
