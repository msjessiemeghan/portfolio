import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllWork, getWork } from "@/lib/work";
import { mdxComponents } from "@/components/mdx";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllWork()
    .filter((w) => !w.external)
    .map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  return w ? { title: w.title, description: w.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w || w.external) notFound();

  const internal = getAllWork().filter((x) => !x.external);
  const next = internal[(internal.findIndex((x) => x.slug === slug) + 1) % internal.length];

  return (
    <article className="case">
      <header className="case-head">
        <h1 className="display case-title">{w.title}</h1>
        <p className="case-summary">{w.summary}</p>
        <dl className="case-facts">
          <div>
            <dt>Role</dt>
            <dd>{w.role}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{w.status}</dd>
          </div>
          {w.year && (
            <div>
              <dt>When</dt>
              <dd>{w.year}</dd>
            </div>
          )}
          <div>
            <dt>Areas</dt>
            <dd>{w.tags.join(", ")}</dd>
          </div>
        </dl>
      </header>
      <div className="prose">
        {/* Case studies are first-party files, so JS expressions (e.g. arrays of screenshots) are allowed; dangerous JS stays blocked. */}
        <MDXRemote source={w.body} components={mdxComponents} options={{ blockJS: false, blockDangerousJS: true, mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        {next && next.slug !== slug && (
          <p className="next-case">
            Next: <Link href={`/work/${next.slug}/`}>{next.title}</Link>
          </p>
        )}
      </div>
    </article>
  );
}
