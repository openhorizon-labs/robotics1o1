import type { LessonDoc, PathDoc, SearchIndex, TermDoc } from "@/lib/search";

export type Hit =
  | { kind: "lesson"; score: number; doc: LessonDoc; snippet: string }
  | { kind: "term"; score: number; doc: TermDoc }
  | { kind: "path"; score: number; doc: PathDoc };

const MAX_RESULTS = 12;

/**
 * A definition answers the question in one line, so when a term and a lesson
 * score near-identically the term is the more useful thing to show first.
 */
const TERM_BONUS = 80;

/** Dropped so questions like "how do robots walk" still match content. */
const STOPWORDS = new Set([
  "how", "what", "why", "when", "where", "which", "who",
  "do", "does", "did", "is", "are", "was", "were", "be",
  "the", "a", "an", "of", "to", "and", "or", "i", "my", "me",
]);

export function tokenize(q: string) {
  const all = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const meaningful = all.filter((t) => !STOPWORDS.has(t));
  // Never strip the query down to nothing.
  return meaningful.length ? meaningful : all;
}

/** Pull a readable window of text around the first match. */
function snippetAround(text: string, token: string) {
  const at = text.toLowerCase().indexOf(token);
  if (at === -1) return text.slice(0, 140);
  const start = Math.max(0, at - 60);
  const end = Math.min(text.length, at + 100);
  return (
    (start > 0 ? "…" : "") +
    text.slice(start, end).trim() +
    (end < text.length ? "…" : "")
  );
}

/** Split text so matched runs can be wrapped, without using innerHTML. */
export function highlight(text: string, tokens: string[]) {
  if (!tokens.length) return [text];
  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`, "ig"));
}

/**
 * Lessons and terms are scored on one scale and ranked together, so an exact
 * term match outranks a lesson that merely happens to mention the word. The
 * weights are chosen so that: exact name beats prefix, prefix beats substring,
 * and anything in a name beats anything in body text.
 */
function score(query: string, tokens: string[], hay: {
  name: string;
  summary?: string;
  body?: string;
  code?: string;
}) {
  const name = hay.name.toLowerCase();
  const summary = (hay.summary ?? "").toLowerCase();
  const body = (hay.body ?? "").toLowerCase();
  const code = (hay.code ?? "").toLowerCase();

  // Whole-query matches against the name are the strongest possible signal.
  let total = 0;
  if (name === query) total += 1000;
  else if (name.startsWith(query)) total += 420;
  else if (name.includes(query)) total += 260;

  for (const t of tokens) {
    if (name === t) total += 300;
    else if (name.startsWith(t)) total += 140;
    else if (new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(name))
      total += 100;
    else if (name.includes(t)) total += 55;

    if (code && code.includes(t)) total += 120;
    if (summary.includes(t)) total += 45;
    if (body.includes(t)) total += 12;
  }

  return total;
}

export function search(index: SearchIndex, raw: string): Hit[] {
  const tokens = tokenize(raw);
  const query = tokens.join(" ");
  if (!tokens.length) return [];

  const hits: Hit[] = [];

  // Older cached indexes predate pathways; treat a missing section as empty.
  for (const doc of index.paths ?? []) {
    const title = doc.title.toLowerCase();
    const job = doc.job.toLowerCase();
    const text = doc.text.toLowerCase();
    if (!tokens.every((t) => title.includes(t) || job.includes(t) || text.includes(t)))
      continue;
    const s = score(query, tokens, {
      name: doc.title,
      summary: doc.job,
      body: doc.text,
    });
    // A route is the best answer to a "how do I get into X" query, so a name
    // or job match ranks with terms; a body-only match stays modest.
    hits.push({ kind: "path", score: s + TERM_BONUS / 2, doc });
  }

  for (const doc of index.terms) {
    const term = doc.term.toLowerCase();
    const def = doc.definition.toLowerCase();
    if (!tokens.every((t) => term.includes(t) || def.includes(t))) continue;
    // A term only matched through its definition is weak evidence.
    const s = score(query, tokens, { name: doc.term, body: doc.definition });
    hits.push({ kind: "term", score: s + TERM_BONUS, doc });
  }

  for (const doc of index.lessons) {
    const title = doc.title.toLowerCase();
    const summary = doc.summary.toLowerCase();
    const text = doc.text.toLowerCase();
    const code = doc.code.toLowerCase();

    // Every token must appear somewhere, so multi-word queries narrow down.
    if (
      !tokens.every(
        (t) =>
          title.includes(t) ||
          summary.includes(t) ||
          text.includes(t) ||
          code.includes(t),
      )
    ) {
      continue;
    }

    const s = score(query, tokens, {
      name: doc.title,
      summary: doc.summary,
      body: doc.text,
      code: doc.code,
    });

    const first =
      tokens.find((t) => summary.includes(t)) ??
      tokens.find((t) => text.includes(t)) ??
      tokens[0];
    const source = summary.includes(first) ? doc.summary : doc.text;
    hits.push({ kind: "lesson", score: s, doc, snippet: snippetAround(source, first) });
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS);
}

