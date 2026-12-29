import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-(--header)">
      <h1 className="display text-[clamp(4.5rem,2rem+11vw,14rem)] leading-[0.8]">Off the map.</h1>
      <p className="mt-6 text-lead text-steel">This page does not exist, or it has moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/bikes">Explore bikes</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
