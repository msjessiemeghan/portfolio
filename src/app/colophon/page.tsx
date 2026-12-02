import type { Metadata } from "next";
import { primitives, themes, themeNames, resolve, type SemanticRole } from "@/tokens/tokens";

export const metadata: Metadata = { title: "How it’s built" };

const roles: { role: SemanticRole; use: string }[] = [
  { role: "ground", use: "Page background" },
  { role: "ink", use: "Text and heavy rules" },
  { role: "muted", use: "Secondary text" },
  { role: "accent", use: "Links, surname, hover" },
  { role: "bloom", use: "The one decorative stroke" },
  { role: "rule", use: "Hairlines" },
  { role: "focus", use: "Keyboard focus ring" },
  { role: "mark", use: "The circle in the JL logo (Greenery)" },
];

export default function Colophon() {
  const resolved = Object.fromEntries(themeNames.map((n) => [n, resolve(n)]));

  return (
    <article className="case">
      <header className="case-head">
        <h1 className="display case-title">How this site is built</h1>
        <p className="case-summary">
          The site is a small design system with a portfolio on top, built the same way I build
          systems at work.
        </p>
      </header>
      <div className="prose">
        <h2>One token file</h2>
        <p>
          Every color and display setting lives in <code>src/tokens/tokens.ts</code>. It has two
          tiers: {Object.keys(primitives).length} primitives (raw hex values) and{" "}
          {themeNames.length} themes that map semantic roles onto them. Components only use the
          semantic names, which is why the switch on the home page can re-theme everything without
          any component knowing about it. The table below is generated from that same file, so it
          can’t drift from what you’re looking at.
        </p>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="token-table">
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Used for</th>
              {themeNames.map((n) => (
                <th key={n} scope="col">
                  {themes[n].label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map(({ role, use }) => (
              <tr key={role}>
                <th scope="row">{role}</th>
                <td>{use}</td>
                {themeNames.map((n) => (
                  <td key={n}>
                    <span className="swatch" style={{ background: resolved[n][role] }} />
                    {resolved[n][role]}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">display</th>
              <td>Alfa Slab One tracking</td>
              {themeNames.map((n) => (
                <td key={n}>
                  {themes[n].display.tracking}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="prose">
        <h2>Type</h2>
        <p>
          Headings are set in Alfa Slab One, the slab face from my earlier portfolio, carried into this design system as its one display face. It has a single weight, so each theme adjusts its tracking instead: tighter for Print, looser for Night. Body text is Atkinson Hyperlegible, designed by the Braille
          Institute for low-vision readers.
        </p>
        <h2>One fact file</h2>
        <p>
          My work history lives in <code>content/facts.yaml</code>. The resume page reads it
          directly, and the tailoring tool that drafts resumes and cover letters can only use
          bullets from it. Any line still marked as unconfirmed is left out everywhere. A
          correction made once shows up in every document.
        </p>
        <h2>Case studies</h2>
        <p>
          Each project is one MDX file with the same front matter: role, status, year, areas.
          Adding a project means adding a file.
        </p>
        <h2>Stack</h2>
        <p>
          Next.js and TypeScript, exported as a static site and deployed to GitHub Pages on every
          push. No analytics and no cookies.
        </p>
      </div>
    </article>
  );
}
