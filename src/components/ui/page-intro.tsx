import type { ReactNode } from "react";

/** Standard opening for inner pages: one H1, one lead, optional extras. */
export function PageIntro({ title, lead, children }: { title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="shell pt-[calc(var(--header)+clamp(2.5rem,7vw,6rem))] pb-10 lg:pb-14">
      <h1 className="display text-display">{title}</h1>
      {lead && <p className="mt-5 max-w-[38rem] text-lead text-steel">{lead}</p>}
      {children}
    </header>
  );
}
