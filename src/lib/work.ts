import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface WorkMeta {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year?: string;
  status: string;
  order: number;
  tags: string[];
  /** If set, the row links out instead of to a page on this site. */
  external?: string;
  draft?: boolean;
}

export interface Work extends WorkMeta {
  body: string;
}

const dir = path.join(process.cwd(), "content", "work");

function read(file: string): Work {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  return { ...(data as Omit<WorkMeta, "slug">), slug: file.replace(/\.mdx$/, ""), body: content };
}

export function getAllWork(): Work[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map(read)
    .filter((w) => !w.draft)
    .sort((a, b) => a.order - b.order);
}

export function getWork(slug: string): Work | undefined {
  return getAllWork().find((w) => w.slug === slug);
}
