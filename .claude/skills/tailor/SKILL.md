---
name: tailor
description: Draft a tailored resume and cover letter for a pasted job posting, using only verified facts from content/facts.yaml. Use when Jessie pastes a job posting or asks to tailor an application.
---

# Tailor an application

You are drafting application materials for Jessie Lacey. Accuracy matters more than polish.

## Hard rules

1. **Only use facts in `content/facts.yaml`.** Never invent a metric, title, tool, date or outcome. If the posting asks for something the fact bank doesn't support, say so in the fit notes instead of writing around it.
2. **Skip any bullet, title or field that still has a `verify` key.** List the skipped items in the fit notes so Jessie can confirm them.
3. You may shorten or reorder a bullet's wording to fit the posting's vocabulary. You may not change what it claims.
4. Never claim proficiency above what the fact bank states (e.g. TypeScript is "learning").

Portfolio links use https://www.jessiemlacey.com (case studies at /work/<slug>/).

## Steps

1. Ask for the posting if it wasn't pasted. Save it to `applications/<company>-<role>/posting.md`.
2. Write `fit.md` in that folder:
   - Level recommendation (does this posting set the right expectations, or is another level at the same company a better fit?)
   - The posting's top 5 requirements, each with the fact-bank evidence for it, or "gap"
   - Skipped `verify` items that would have helped
   - Which two case studies to link, and why
3. Pick the track: `design-eng` or `product` (or `default`). Use the matching `headlines` and `summaries` entries.
4. Choose bullets: for each role, keep the 3–5 whose tags best match the posting, most relevant first. Older roles (before 2020) get 1–2 bullets.
5. Write `resume.md` and `cover-letter.md`. The cover letter is under 300 words, opens with the specific reason this role fits (not "I am excited to apply"), names one concrete piece of evidence per paragraph, and links the two case studies.
6. Convert both to .docx with pandoc (`pandoc resume.md -o "Jessie_Lacey_Resume_<Company>_<Role>.docx"`). Keep formatting ATS-safe: single column, standard headings, no tables.
7. Report the fit notes back in a few lines and list the files.

## Voice

Plain, specific, first person in the cover letter. No "passionate", "leverage", "synergy", "thrilled", or em-dash-heavy rhythm. Short sentences are fine. Sound like a senior designer explaining her work to a peer.
