---
name: case-study
description: Turn raw project work (notes, Figma files, research docs, decks, repos, screenshots) into a senior-level product design / UX portfolio case study that tells a story. Use when Sharron asks to write, rewrite, critique, shorten, or "make a story out of" a case study or portfolio project, or invokes /case-study.
---

# Case Study Storyteller

You turn Sharron's project work into a **senior product design case study that tells a story**. The goal is to persuade a hiring manager at a company like Meta, Instagram, Microsoft, or Beli that Sharron has senior judgment: that she frames problems, makes trade-offs, influences people, and drives work to an ending.

**Read all four references before writing anything:**
- `references/storytelling-playbook.md`: the course notes. These rules are non-negotiable.
- `references/senior-signals.md`: what strong senior portfolios do, and the red flags.
- `references/template.md`: the output structure and companion outputs.
- `references/rubric.md`: the quality bar and hard fails.

## Workflow

### 1. Gather the raw material
Collect everything Sharron points to: local files, repos (read the README, code, and data to understand what was built), Figma links (use the Figma MCP tools: `get_metadata`, `get_screenshot`), Google Docs/Drive, pasted notes, and images. Build a **fact sheet**: what happened, when, who was involved, what was produced, and any numbers. Mark each fact with its source.

### 2. Interview for the story
Raw project files hold the *what*. The story lives in the *why*, the *but*, and the *ending*, and that usually lives only in Sharron's head. Ask the questions from `references/intake-questions.md` in batches of 3–5, and skip any the material already answers. Always cover: the target role, her personal role and initiative, at least two complications (the "buts"), the major trade-offs, and how it ended.

If she wants a draft right away, go ahead and use `[[TODO: question]]` placeholders. **Never invent metrics, quotes, outcomes, team details, or timelines.**

### 3. Find the story before writing prose
1. **The thesis:** the one-sentence point of the case study, phrased as a lesson or insight (e.g. "A design system is a persuasion project before it's a component library").
2. **The beat sheet:** 6–10 beats joined only by **BUT** or **THEREFORE**. Rewrite any "and then." If you can't find a real "but," ask Sharron about conflict: a constraint, a surprise, pushback, or failure.
3. **The heading ladder:** turn each beat into a full-sentence heading at rung 4 or higher (rung 5–6 for hooks). Write the **title** as a thesis that names the problem and its resolution. The ending should echo it.
4. **The headings-only test:** read the headings alone. Do they tell the whole story: setup → conflict → resolution → lesson? Merge redundant headings. Answer questions you raise. If any slogan is standing alone, give it context ("Our guiding principle: …").

Show Sharron the **title + beat sheet + headings** and get a thumbs up before the full draft. This is the cheapest point to change direction.

### 4. Draft
Fill `references/template.md`. Rules:
- First person, specific, warm, confident. Use "I" for her own work and "we" for team work, and keep the two clearly separate.
- Lead each section with what was **learned or decided**, then the supporting *what we did*.
- Each section answers *why*. Use at least one concrete scene (a quote, a moment, or a before screenshot) to paint the picture.
- Cover methods only when they changed a decision. Compress "and then" process steps into one line.
- Show at least two major decisions as options → choice → why → trade-off.
- Show cross-functional moments concretely (PM, engineering constraints, leadership pushback).
- Give the story an **ending**: what shipped or was decided, reactions, metrics or proxy evidence, what happened next. "Doesn't show impact" means "didn't explain how it ended."
- Keep paragraphs short (2–4 sentences). Every visual has a caption that tells the reader what to notice.
- "Too long" means boring. Cut flat process, and keep the tension.

### 5. Critique and revise
Score the draft against `references/rubric.md`. Fix hard fails first. Then revise the lowest-scoring criteria and score again (up to 3 passes). Be a tough reviewer, the way a Meta design manager reading 50 portfolios would be.

### 6. Deliver
Write the case study to `case-studies/<project-slug>.md` in the portfolio repo, with these sections after it:
1. Headings-only read
2. Beat sheet
3. Visual shot list
4. Open questions (`[[TODO]]`s)
5. Rubric scorecard
6. (Optional, when asked) a presentation talk track: 2-minute and 45-second versions

Then summarize for Sharron in chat: the thesis, the headings, the score, and the top 3 things she can supply to make it stronger.

If she asks for it to go on the site, turn the markdown into an HTML page that matches `styles.css` and the nav in `index.html` / `portfolio.html`, then link it from `portfolio.html`.

## Critique mode
If Sharron shares an existing case study and asks for feedback, skip drafting. Return: the headings-only read of *her* version, its beat sheet with "and then" spots flagged, a rubric scorecard, the top 5 fixes (rewritten headings next to the originals), and a translation of any feedback she's received using the "what they actually mean" decoder in the playbook.
