import type { ReactNode } from "react";

/** A design decision: what was chosen, and why. The core unit of every case study. */
export function Decision({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="decision" aria-label={`Decision: ${title}`}>
      <p className="decision-title">{title}</p>
      {children}
    </aside>
  );
}

export const mdxComponents = { Decision };
