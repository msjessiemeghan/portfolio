import type { ReactNode } from "react";
import { LoopVideo } from "./LoopVideo";

/** Prefix a public asset path with the site's base path (GitHub Pages subfolder). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** A design decision: what was chosen, and why. The core unit of every case study. */
export function Decision({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="decision" aria-label={`Decision: ${title}`}>
      <p className="decision-title">{title}</p>
      {children}
    </aside>
  );
}

/** A labeled side note: context, an insight, a principle. Not a decision. */
export function Aside({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="decision aside" aria-label={title}>
      <p className="decision-title">{title}</p>
      {children}
    </aside>
  );
}

/**
 * One image with a caption.
 * size: "narrow" for portrait product screenshots, "wide" to run past the text column.
 * zoom: link the image to its full-size file, for dense diagrams.
 */
export function Figure({
  src,
  alt,
  caption,
  wide = false,
  size,
  zoom = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  size?: "narrow" | "column" | "wide";
  zoom?: boolean;
}) {
  const s = size ?? (wide ? "wide" : "column");
  const cls = s === "wide" ? "figure figure-wide" : s === "narrow" ? "figure figure-narrow" : "figure";
  const img = <img src={asset(src)} alt={alt} loading="lazy" decoding="async" />;
  return (
    <figure className={cls}>
      {zoom ? (
        <a className="zoom" href={asset(src)} target="_blank" rel="noopener">
          {img}
          <span className="zoom-hint">Open full size</span>
        </a>
      ) : (
        img
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

interface Shot {
  src: string;
  alt: string;
  label?: string;
}

/** A row of phone screenshots, each with a short label. Scrolls sideways on small screens. */
export function Phones({ shots, caption }: { shots: Shot[]; caption?: string }) {
  return (
    <figure className="figure figure-wide phones">
      <div className="phones-row">
        {shots.map((s) => (
          <div key={s.src} className="phone">
            <img src={asset(s.src)} alt={s.alt} loading="lazy" decoding="async" />
            {s.label && <span className="phone-label">{s.label}</span>}
          </div>
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Two images side by side (stacked on small screens), e.g. before and after. */
export function Pair({
  left,
  right,
  caption,
}: {
  left: Shot;
  right: Shot;
  caption?: string;
}) {
  return (
    <figure className="figure figure-wide pair">
      <div className="pair-row">
        {[left, right].map((s) => (
          <div key={s.src}>
            <img src={asset(s.src)} alt={s.alt} loading="lazy" decoding="async" />
            {s.label && <span className="phone-label">{s.label}</span>}
          </div>
        ))}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A short silent loop, e.g. a loading animation. */
export function Loop(props: { src: string; poster: string; caption?: string; alt: string }) {
  return (
    <figure className="figure loop">
      <LoopVideo src={asset(props.src)} poster={asset(props.poster)} alt={props.alt} />
      {props.caption && <figcaption>{props.caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = { Decision, Aside, Figure, Phones, Pair, Loop };
