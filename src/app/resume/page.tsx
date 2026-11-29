import type { Metadata } from "next";
import { getFacts, confirmed, formatDate } from "@/lib/facts";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = { title: "Resume" };

export default function Resume() {
  const f = getFacts();
  const p = f.person;

  return (
    <article className="resume">
      <h1 className="display">{p.name}</h1>
      <p className="resume-contact">
        {p.location} / <a href={`mailto:${p.email}`}>{p.email}</a> /{" "}
        <a href={p.links.linkedin}>LinkedIn</a> / <a href={p.links.github}>GitHub</a>
      </p>
      <p className="resume-summary">{f.summaries["design-eng"]}</p>
      <PrintButton />

      <h2>Built and shipped on my own</h2>
      {f.independent.map((proj) => {
        const bullets = confirmed(proj.bullets);
        if (!bullets.length) return null;
        return (
          <section key={proj.id} className="resume-role">
            <h3>
              {proj.name}, {proj.role.toLowerCase()}
            </h3>
            <p className="when">{proj.status}</p>
            <ul>
              {bullets.map((b) => (
                <li key={b.text}>{b.text}</li>
              ))}
            </ul>
          </section>
        );
      })}

      <h2>Experience</h2>
      {f.experience.map((r) => {
        const bullets = confirmed(r.bullets);
        return (
          <section key={r.id} className="resume-role">
            <h3>
              {r.title}, {r.company}
            </h3>
            {r.scope && <p className="when">{r.scope}</p>}
            <p className="when">
              {formatDate(r.start)} to {formatDate(r.end)}
              {r.clients && ` / Clients included ${r.clients.join(", ")}`}
            </p>
            <ul>
              {bullets.map((b) => (
                <li key={b.text}>{b.text}</li>
              ))}
            </ul>
          </section>
        );
      })}

      <h2>Skills</h2>
      {Object.entries(f.skills).map(([group, items]) => (
        <p key={group}>
          <strong>{group[0].toUpperCase() + group.slice(1)}:</strong> {items.join(", ")}
        </p>
      ))}

      <h2>Education</h2>
      {f.education.map((e) => (
        <p key={e.school}>
          <strong>{e.degree}</strong>, {e.school}, {e.years}. {e.note}
        </p>
      ))}
    </article>
  );
}
