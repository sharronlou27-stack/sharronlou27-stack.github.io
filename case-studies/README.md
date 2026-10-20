# Case Studies

Drafts written by the case study storyteller agent end up here, as `<project-slug>.md`.

## How to use

In Claude Code, from this repo:

- **Interactive (recommended):** `/case-study` then point it at your project. For example: "turn my Groupr card sort (the `cardsort` repo + this Figma link) into a case study for Senior Product Designer roles at Meta." It interviews you for the story, shows you the title, beats, and headings for approval, then drafts, scores itself against the rubric, and revises.
- **Hands-off draft:** "Use the case-study-storyteller agent on <files/links>." You get a full draft with `[[TODO]]` questions wherever only you know the answer.
- **Critique:** `/case-study critique` and paste an existing case study or the feedback you got.

The rules it follows are in `.claude/skills/case-study/references/`.
