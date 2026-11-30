# Robotics 1O1

A free course and roadmap for robotics and physical AI: 126 short lessons in
27 parts, from the maths you need to vision-language-action models on real
robots. Every lesson links to the university course or paper it came from.
Ten pathways run routes through the same lessons toward one capability each,
such as building an actuator or making a robot walk.

It is also a small learning platform that needs no accounts or server. Each
learner's record stays in their own browser.

## What a learner gets

| Feature | Where |
| --- | --- |
| Lessons with glossary tooltips, worked derivations, figures, and sources | `/lessons/[slug]` |
| A three-question knowledge check per lesson. Getting every answer right passes it and completes the lesson. The first-try score is kept. | bottom of each lesson |
| Save for later, private notes, and a soft prerequisites notice | each lesson |
| Dashboard: resume, completion, checks passed, first-try accuracy, streak, activity, review queue, pathways, saved lessons, notes | `/learn` |
| Printable learning record. It is self-reported and labelled as such. | `/learn/record` |
| Export and import of the record as JSON, for moving devices | `/learn` |
| Pathways with hand-checked build steps | `/paths` |
| Command-palette search (⌘K) | everywhere |

The record lives in `localStorage` under `robotics1o1:learner`. It holds
completions, check attempts, notes, bookmarks and daily activity. Readers who
used the older `robotics1o1:completed` array are migrated on first read, and
that key is never deleted. See `lib/progress.ts`.

## Run it

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # also validates all content; a bad edit fails the build
bun run lint
```

## Content layout

```
content/NN-module.ts         lessons for one part (prose, key ideas, practice, sources)
content/checks/NN-module.ts  knowledge checks for that part, keyed by lesson slug
content/paths/*.ts           pathways: stages → learn/build steps → lesson slugs
content/refs.ts              shared primary sources
lib/glossary.ts              every [[term]] used in lesson text
lib/notation.ts              every maths symbol: how to say it, what it means
```

The build checks the content as each module loads:

- `lib/course.ts` checks module order and prerequisites, duplicate slugs,
  sources, figures, and that every `[[term]]` is defined. It also fails on
  any maths symbol in lesson text, checks or the glossary that
  `lib/notation.ts` does not explain, and on any letter in a worked example
  that the example's `symbols` list leaves out.
- `lib/paths.ts` checks that pathway steps point at real lessons.
- `lib/checks.ts` checks that every lesson has exactly 3 questions with 3–4
  distinct options, that the answer index is valid, and that the text is
  plain with no markup.

### Adding a lesson

1. Add it to its module in `content/NN-module.ts`. Display numbers come from
   position, so don't number it by hand.
2. Define any new `[[term]]` in `lib/glossary.ts`.
3. Add three questions under its slug in `content/checks/NN-module.ts`. Each
   must be answerable from the lesson's own text.
4. Run `bun run build`.

### Writing maths

Readers may not know the notation, so every symbol is explained on the page.

- **Worked examples are written in TeX** and typeset with KaTeX at build time.
  Use ``math: String.raw`x_1 = L_1 \cos\theta_1` `` for an equation line, and
  `$\theta_1$` for maths inside a note, goal or result.
- **Each worked example lists its letters** in `symbols`: the TeX, how to say
  it, and what it stands for here. The page adds the general conventions
  (dots, fractions, letters side by side) on its own.
- **Lesson text and checks stay plain Unicode** (θ₁, ≈, √). If you use a
  symbol `lib/notation.ts` has no entry for, add one.
- **The build names what is missing**, for example
  `"q" is used but never explained. Add a row to worked.symbols.`

Symbols IBM Plex lacks come from `public/fonts/noto-sans-math-subset.woff2`,
a 27 KB cut of Noto Sans Math (SIL OFL, licence beside it). A character
outside that cut falls back to a system font. To add one, cut a new file
from the full font (Google Fonts, Noto Sans Math) with fonttools and brotli
installed, adding the new code point to the list:

```sh
pyftsubset NotoSansMath-Regular.ttf \
  --unicodes="U+0020-007E,U+00B0-00B7,U+00D7,U+00F7,U+0302,U+0307,U+0308,U+0391-03A9,U+03B1-03C9,U+2190-2199,U+21B5,U+2200-22FF,U+2318,U+2713" \
  --flavor=woff2 --layout-features='*' --name-IDs='*' \
  --output-file=public/fonts/noto-sans-math-subset.woff2
```

Then update the `unicode-range` on its `@font-face` in `app/globals.css` to
match the code points the new file holds.

## Stack

Next.js 16 (App Router, fully static), React 19, Tailwind CSS 4, and KaTeX
for maths (rendered at build time, so no maths engine ships to the browser).
Vercel Analytics is the only third-party script.

## Licence

MIT. Corrections and additions are welcome.
