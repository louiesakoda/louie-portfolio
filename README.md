# louiesakoda.com

The portfolio of Louie Sakoda, Founding Product Designer & AI Systems Lead at
[Offboard](https://www.offboard.co). Live at **[louiesakoda.com](https://louiesakoda.com)**.

You can read the case studies like any portfolio, or ask **Ask Louie**, an
assistant that answers questions about the work and links to the page
section each answer comes from.

## What is worth a look

- **Answers come from evidence, not from the model.** Ask Louie has one
  source of facts: the evidence index in `content/evidence/evidence.ts`,
  reached through a server-side `search_portfolio` tool. Every entry points
  at a route and an anchor on the site, and `pnpm build` fails if one of
  them does not resolve (`pnpm validate:evidence`). When the index has no
  evidence for a question, the assistant is instructed to say so rather
  than guess.
- **The job-description check cannot claim a match it cannot back.** Paste
  a job description, and the site compares it with the evidence index.
  `verifyMatches` checks each cited entry, and a match with no valid
  citation moves to the gaps list. Match percentages are removed before
  display. The pasted text is used for one model call, and the code never
  logs or stores it.
- **The site works without AI.** With no API key, every page still renders
  and every test still passes. Only the assistant reports that it is
  unavailable.
- **Tested in two browser engines.** Playwright runs each suite in Chromium
  at 1440×900 and in WebKit on an iPhone 13 profile, against a production
  build.
- **Built with AI coding agents, from a written spec.**
  `LOUIE_PORTFOLIO_V2_IMPLEMENTATION_SPEC.md` is the brief, `plans/` holds
  the phased implementation plans, and [`AGENTS.md`](AGENTS.md) holds the
  rules the agents follow. Content rule: no invented metrics, dates, or
  outcomes. A fact that is not supplied gets a `TODO(content)` marker.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
shadcn/ui on Base UI · Vercel AI SDK with an OpenAI model · motion · zod ·
Vitest · Playwright · pnpm. Hosted on Vercel. There is no database, CMS, or
vector store.

## Run it

```bash
pnpm install
cp .env.example .env.local   # OPENAI_API_KEY and OPENAI_MODEL, for Ask Louie only
pnpm dev                     # http://localhost:3000
```

| Command                  | What it does                                        |
|--------------------------|-----------------------------------------------------|
| `pnpm dev`               | Dev server                                          |
| `pnpm build`             | Production build (runs `validate:evidence` first)   |
| `pnpm typecheck`         | `next typegen` + `tsc --noEmit`                     |
| `pnpm lint`              | ESLint                                              |
| `pnpm test`              | Unit tests (Vitest, `lib/**/*.test.ts`)             |
| `pnpm test:e2e`          | Playwright against a production build on port 3100 |
| `pnpm validate:evidence` | Checks every evidence entry's route and anchor      |
| `pnpm lane:check`        | The full check run on a Mac, before every merge     |

Every pull request merges only after `pnpm lane:check` passes on a Mac:
typecheck, lint, unit tests, build, both Playwright projects, and a secret
scan. See [`scripts/lane/README.md`](scripts/lane/README.md).

## Project structure

```
app/          routes (App Router) and /api/chat
components/   ui (upstream shadcn) · system · portfolio · stacked · app-shell · ai
content/      profile, resume, case studies (MDX), evidence index
lib/          AI adapter, routes allowlist, analytics, utils
plans/        phased implementation plans
docs/         build log
```

## Build log

[`docs/build-log.md`](docs/build-log.md) records each deviation from the
spec and each revision after launch, with its date and reason.

## Work-first homepage, menu, and case study labels, November 30, 2026

Louie's choices, from mock-ups on the local site.

- **Homepage.** The work is the first thing in the right column. The intro
  is one sentence in the left column, under the role, with "More about me".
  The role is set in Inter and breaks before the ampersand. The Offboard
  link under the role is removed. Ask Louie sits beside the menu on the
  homepage; other pages keep it under the name. Each project row has a
  small picture under its name where the row does not show its screenshot
  inline.
- **Menu.** Inter, not the serif. Pages are words. LinkedIn and GitHub are
  marks with no visible label, after a thin line. Book a Call is words.
- **Case studies.** A section's label ("Decision 03") is an eyebrow above
  its title, not a label in a right-hand column. Prose and section titles
  use a 40rem measure (was 34rem). The brief keeps its two columns.
- **Intro wording.** Louie's first intro sentence now ends "and be able to
  act on them." (homepage and About).

## Ask Louie beside the menu on every page, November 30, 2026

Louie's choice, after the homepage change. Ask Louie sits beside the menu
at the top right of every page, not under the name. On a case study it
reads "Ask about this project". On a narrow canvas a case study shows
"Ask", because the full label does not fit beside the menu; the button
keeps its full accessible name.

## Brief headings, a calmer Ask panel, and the thinking ring, December 1, 2026

Louie's requests.

- **Case study brief.** Problem, What I did, and Result are headings over
  their text (Inter, `text-heading-md`), not small labels in a side
  column. The rows use the 40rem measure of the sections below.
- **Ask Louie panel.** The "Paste a job description" card is now one small
  link under the starter questions. It stays because it is the only way
  into the job comparison (spec §22). The starter questions are pills,
  not full-width rows.
- **Thinking ring.** The arc is drawn inside the avatar's box and the photo
  steps in to 80%. Outside the box, the thread's scroll area cut it off.

## Homepage type polish, December 1, 2026

From a type audit of the homepage; Louie approved the mock.

- **Ask Louie.** The pill label is Inter medium, the same as the menu
  beside it.
- **Last lines.** The intro and the project paragraphs use
  `text-wrap: pretty`, so a paragraph does not end on one stray word.
  "More about me" does not break across lines. A browser without
  `text-wrap: pretty` keeps the old line breaks.
- **Section titles.** "Work I'm proud of", "Other projects", and "Where
  I've worked" are small Inter capitals (`text-label`), the same as a
  case study eyebrow.
- **One body size.** The intro is `text-body-lg`, the same as the project
  paragraphs.

## Type polish on the other pages, December 1, 2026

Louie's request: the homepage type polish, on the rest of the site.

- **Labels.** `SectionLabel` is small Inter capitals (`text-label`), the
  same as a case study eyebrow. This covers the page labels, the Resume
  section labels, diagram titles, and the labels in the Ask Louie panel.
  "How I work", "Where I've worked", and the link group titles on About
  use the same style.
- **Last lines.** Page intros and case study prose use
  `text-wrap: pretty`.
- **About body size.** All running text on About is `text-body-lg`. The
  Resume stays at `text-body`; it is a dense page.

## All-American wording, December 1, 2026

A fact check of the About page found one claim out of date. "The only
unanimous Consensus All-American in program history" was true in 2008.
Utah has had four more since (2015, 2016, 2022, 2025). About, the Resume
page, the resume PDF, and the Ask Louie evidence entry now say "the
program's first". Louie approved the change.
