"use client";

import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-(--header)">
      <h1 className="display text-display">Something stopped.</h1>
      <p className="mt-6 text-lead text-steel">This page could not be shown. Try loading it again.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
