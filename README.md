# jessiemlacey.com

Portfolio, resume and application tooling for Jessie Lacey.

## Where things live

| What | File |
|---|---|
| Every fact about my work history | `content/facts.yaml` |
| Case studies (one file each) | `content/work/*.mdx` |
| Colors, themes, display type | `src/tokens/tokens.ts` |
| Tailored applications (local only) | `applications/` (git-ignored) |

## Common tasks

**Add a case study:** copy `content/work/rootlab.mdx`, change the front matter, write. Set `external:` to link out instead, or `draft: true` to hide it.

**Fix a fact:** edit `content/facts.yaml`. Remove a `verify:` line once it's confirmed, and the bullet starts appearing on the resume page and in tailored documents.

**Tailor an application:** in Claude Code, run `/tailor` and paste the job posting.

**Run locally:** `npm install`, then `npm run dev`, then open http://localhost:3000.

Pushing to `main` deploys to GitHub Pages.
