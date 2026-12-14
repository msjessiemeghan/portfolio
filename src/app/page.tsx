import Link from "next/link";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { getAllWork } from "@/lib/work";

export default function Home() {
  const work = getAllWork();

  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <h1 id="hero-name" className="display hero-name">
          <span>Jessie</span>
          <span className="surname">Lacey</span>
        </h1>
        <div className="hero-body">
          <div>
            <p className="hero-lede">Design systems for complicated places.</p>
            <p className="hero-intro">
              I’m a product designer who builds. I design the product, set up the system under it,
              and write enough of the code to ship it. Twenty years in: a regulated smart-inhaler
              app across three countries, a university’s student portals as their only designer,
              and a gardening app I designed, coded and shipped myself to 250+ users.
            </p>
          </div>
          <ThemeSwitch />
        </div>
      </section>

      <section className="section" id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="display section-title">
          Work
        </h2>
        <ul className="work-list">
          {work.map((w) => {
            const content = (
              <>
                <h3 className="work-title">{w.title}</h3>
                <p className="work-summary">
                  {w.summary}
                  {w.external && <span className="offsite"> (opens the full case study)</span>}
                </p>
                <p className="work-meta">
                  <span>{w.role}</span>
                  <span>{w.status}</span>
                  {w.year && <span>{w.year}</span>}
                </p>
              </>
            );
            return (
              <li key={w.slug} className="work-row">
                {w.external ? (
                  <a className="work-link" href={w.external}>
                    {content}
                  </a>
                ) : (
                  <Link className="work-link" href={`/work/${w.slug}/`}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
