import type { ReactNode } from "react";

/** Standard opening for inner pages: one H1, one lead, optional extras. */
export function PageIntro({ title, lead, children }: { title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="shell pt-[calc(var(--header)+clamp(2.5rem,7vw,6rem))] pb-10 lg:pb-14">
      {/* The mask is taller than the line, so tight leading never cuts a letter. */}
      <h1 className="display -my-[0.14em] overflow-y-clip py-[0.14em] text-display">
        <span className="block animate-title [animation-delay:120ms]">{title}</span>
      </h1>
      {lead && <p className="mt-5 max-w-[38rem] animate-settle text-lead text-steel [animation-delay:300ms]">{lead}</p>}
      {children}
    </header>
  );
}
