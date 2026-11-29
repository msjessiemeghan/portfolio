import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";

export interface Bullet {
  text: string;
  tags: string[];
  /** Present while a fact is unconfirmed. Unconfirmed bullets are never published. */
  verify?: string;
}

export interface Role {
  id: string;
  company: string;
  title: string;
  /** Printed beside the official title to show real scope. */
  scope?: string;
  start: string | number;
  end: string | number;
  context?: string;
  note?: string;
  clients?: string[];
  bullets: Bullet[];
}

export interface Project {
  id: string;
  name: string;
  role: string;
  status: string;
  users?: string;
  stack?: string[];
  bullets: Bullet[];
}

export interface Facts {
  person: {
    name: string;
    location: string;
    email: string;
    phone: string;
    links: Record<string, string>;
    years_experience: number;
  };
  headlines: Record<string, string>;
  summaries: Record<string, string>;
  experience: Role[];
  independent: Project[];
  skills: Record<string, string[]>;
  education: { school: string; degree: string; years: string; note?: string }[];
}

let cache: Facts | null = null;

export function getFacts(): Facts {
  if (cache) return cache;
  const file = path.join(process.cwd(), "content", "facts.yaml");
  cache = load(fs.readFileSync(file, "utf8")) as Facts;
  return cache;
}

/** Only bullets that have been confirmed. */
export function confirmed(bullets: Bullet[], tag?: string): Bullet[] {
  return bullets.filter((b) => !b.verify && (!tag || b.tags.includes(tag)));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(value: string | number): string {
  const s = String(value);
  if (s === "present") return "present";
  const [y, m] = s.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}
