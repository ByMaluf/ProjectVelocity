import Link from "next/link";
import { LitText } from "@/components/motion/lit-text";
import { Reveal } from "@/components/motion/reveal";

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-title" className="shell pt-(--section) pb-[calc(var(--section)*0.8)]">
      <h2 id="manifesto-title" className="display text-[clamp(4rem,1rem+13.5vw,17rem)] leading-[0.8]">
        <LitText>Motion is in our nature.</LitText>
      </h2>
      <Reveal className="mt-10 lg:page-grid">
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-lead">Different roads, different riders, one commitment to purposeful design.</p>
          <Link href="/about" className="link-line mt-6 inline-block font-medium">
            About Velocity
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
