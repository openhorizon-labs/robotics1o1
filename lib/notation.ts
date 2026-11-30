/**
 * Maths notation, explained for someone meeting it for the first time.
 *
 * Two jobs, both checked at build time so nothing slips through:
 * 1. Worked examples are written in TeX. `explainWorked` lists every symbol a
 *    derivation uses, how to say it and what it means, and throws if a letter
 *    appears that the example does not define.
 * 2. Ordinary lesson text and checks are plain Unicode. `explainText` finds
 *    the symbols in them, and `assertExplained` throws on any maths character
 *    the dictionary does not cover.
 *
 * Pure data and string handling only: safe to import from client components.
 */

import type { SymbolRow } from "@/lib/types";

export type Notation = {
  id: string;
  /** What the symbol looks like, as TeX, for the keys under worked examples. */
  tex: string;
  /** The same in Unicode, for hints beside plain text. */
  text: string;
  /** How to say it out loud. */
  say: string;
  /** What it means, in a sentence or two. May hold inline $TeX$. */
  means: string;
  /** Two to four words, for the compact hints under check questions. */
  short: string;
};

/** In display order: letters first, then reading conventions, then operations. */
export const notation: Notation[] = [
  {
    id: "theta",
    tex: "\\theta",
    text: "θ",
    say: "theta",
    means: "A Greek letter. In robotics it almost always names an angle, usually a joint angle.",
    short: "an angle",
  },
  {
    id: "tau",
    tex: "\\tau",
    text: "τ",
    say: "tau",
    means: "Torque: the twisting effort a motor puts on a joint, in newton-metres.",
    short: "torque",
  },
  {
    id: "pi",
    tex: "\\pi",
    text: "π",
    say: "pi",
    means: "The number 3.14159…. An angle of π radians is half a turn, the same as 180°.",
    short: "half a turn, 3.14…",
  },
  {
    id: "degrees",
    tex: "30^\\circ",
    text: "°",
    say: "degrees",
    means: "Size of an angle. A full turn is 360°, a right angle is 90°.",
    short: "size of an angle",
  },
  {
    id: "subscript",
    tex: "a_1",
    text: "a₁",
    say: "a one",
    means: "A small number or letter low on the right is a label, not maths. $a_1$ and $a_2$ are two different things, like the first and second link.",
    short: "a label",
  },
  {
    id: "multiply",
    tex: "a\\,b",
    text: "ab",
    say: "a b",
    means: "Letters written side by side are multiplied: $ab$ means $a \\times b$. A number or bracket in front works the same way, so $2a$ means $2 \\times a$.",
    short: "multiplied",
  },
  {
    id: "function",
    tex: "f(x)",
    text: "f(x)",
    say: "f of x",
    means: "A letter right before brackets can name something that depends on, or is about, what is inside: $f(x)$ is $f$ worked out for that $x$. It does not mean $f$ times $x$.",
    short: "depends on",
  },
  {
    id: "matrix",
    tex: "\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}",
    text: "[ ]",
    say: "matrix",
    means: "A grid of numbers in rows and columns, handled as one object.",
    short: "grid of numbers",
  },
  {
    id: "by",
    tex: "3 \\times 3",
    text: "3×3",
    say: "three by three",
    means: "The size of a grid of numbers: rows by columns. A 4×4 matrix has 4 rows and 4 columns.",
    short: "rows by columns",
  },
  {
    id: "times",
    tex: "a \\times b,\\ a \\cdot b",
    text: "×",
    say: "times",
    means: "Multiply.",
    short: "times",
  },
  {
    id: "fraction",
    tex: "\\frac{a}{b}",
    text: "a/b",
    say: "a over b",
    means: "$a$ divided by $b$.",
    short: "divided by",
  },
  {
    id: "squared",
    tex: "x^2",
    text: "x²",
    say: "x squared",
    means: "$x$ multiplied by itself.",
    short: "times itself",
  },
  {
    id: "power",
    tex: "a^n",
    text: "aⁿ",
    say: "a to the power n",
    means: "$a$ multiplied by itself $n$ times. $0.95^{20}$ is twenty 0.95s multiplied together.",
    short: "repeated multiplying",
  },
  {
    id: "sqrt",
    tex: "\\sqrt{x}",
    text: "√x",
    say: "square root of x",
    means: "The number that gives $x$ when multiplied by itself. $\\sqrt{9} = 3$.",
    short: "square root",
  },
  {
    id: "approx",
    tex: "\\approx",
    text: "≈",
    say: "is about",
    means: "Approximately equal: close to, but rounded or estimated.",
    short: "about equal",
  },
  {
    id: "pm",
    tex: "\\pm",
    text: "±",
    say: "plus or minus",
    means: "Two values at once. $\\pm\\theta_2$ means the answer is $+\\theta_2$ or $-\\theta_2$: two separate solutions. $0.70 \\pm 0.20$ means anywhere from 0.50 to 0.90.",
    short: "plus or minus",
  },
  {
    id: "gt",
    tex: ">",
    text: ">",
    say: "is greater than",
    means: "$Z > 0$ means $Z$ is more than zero.",
    short: "more than",
  },
  {
    id: "interval",
    tex: "[a,\\ b]",
    text: "[a, b]",
    say: "from a to b",
    means: "Every value between $a$ and $b$, including both ends.",
    short: "a range",
  },
  {
    id: "arrow",
    tex: "\\to",
    text: "→",
    say: "gives",
    means: "Leads to, or becomes.",
    short: "gives",
  },
  {
    id: "delta",
    tex: "\\Delta x",
    text: "Δx",
    say: "delta x",
    means: "A small change in whatever follows. $\\Delta x$ is a small change in $x$.",
    short: "small change in",
  },
  {
    id: "sincos",
    tex: "\\sin\\theta,\\ \\cos\\theta",
    text: "sin θ, cos θ",
    say: "sine theta, cosine theta",
    means: "Turn an angle into a point on a circle of radius 1: $\\cos\\theta$ is how far across, $\\sin\\theta$ how far up. Both stay between −1 and 1.",
    short: "angle to across and up",
  },
  {
    id: "arccos",
    tex: "\\arccos",
    text: "arccos",
    say: "arc-cosine",
    means: "Cosine run backwards: give it a number between −1 and 1 and it returns the angle with that cosine.",
    short: "angle from a cosine",
  },
  {
    id: "atan2",
    tex: "\\operatorname{atan2}(y,\\ x)",
    text: "atan2(y, x)",
    say: "a-tan-two of y and x",
    means: "The angle from the x-axis to the point $(x, y)$. Unlike plain arctan it gets every quarter of the circle right.",
    short: "angle of a point",
  },
  {
    id: "det",
    tex: "\\det J",
    text: "det J",
    say: "determinant of J",
    means: "One number worked out from a square matrix. When it is zero, the matrix cannot be run backwards.",
    short: "one number from a matrix",
  },
  {
    id: "derivative",
    tex: "\\frac{dy}{dx}",
    text: "dy/dx",
    say: "d y by d x",
    means: "How much $y$ changes for a tiny change in $x$. $\\frac{d}{dt}$ means how fast something changes over time $t$.",
    short: "rate of change",
  },
  {
    id: "partial",
    tex: "\\frac{\\partial y}{\\partial x}",
    text: "∂y/∂x",
    say: "partial y by partial x",
    means: "How much $y$ changes when $x$ moves a tiny bit while every other input stays put.",
    short: "change from one input",
  },
  {
    id: "dot",
    tex: "\\dot\\theta",
    text: "θ̇",
    say: "theta dot",
    means: "A dot over a letter is its speed: how fast it is changing.",
    short: "speed",
  },
  {
    id: "ddot",
    tex: "\\ddot\\theta",
    text: "θ̈",
    say: "theta double-dot",
    means: "Two dots is acceleration: how fast that speed is changing.",
    short: "acceleration",
  },
  {
    id: "hat",
    tex: "\\hat x",
    text: "x̂",
    say: "x hat",
    means: "A hat marks an estimate worked out from data, not the true value.",
    short: "an estimate",
  },
];

const byId = new Map(notation.map((n) => [n.id, n]));
const ordered = (ids: Set<string>) => notation.filter((n) => ids.has(n.id));

/* ───────────────────────────── Plain text ───────────────────────────── */

/** Each pattern marks one notation as present in a piece of Unicode text. */
const TEXT_RULES: [id: string, pattern: RegExp][] = [
  ["theta", /θ/],
  ["tau", /τ/],
  // π followed by a digit is a model name (π0, π0.5), not the number.
  ["pi", /π(?![\d.])/],
  ["degrees", /°/],
  ["subscript", /[₀-₉ₓ]|\b[A-Za-z]_[A-Za-z0-9]\b/],
  ["function", /(?<![A-Za-z])[A-Za-z]\((?:q|x|task)\b/],
  // 3×3 written tight is a size, rows by columns; spaced or next to a letter
  // it is multiplication.
  ["by", /\d×\d/],
  ["times", /\s×\s|×[A-Za-z(]|[A-Za-z)]×/],
  ["fraction", /÷|½/],
  ["squared", /²(?![⁰-⁹])/],
  ["power", /[⁰¹³⁴⁵⁶⁷⁸⁹ⁿ]|\^/],
  ["sqrt", /√/],
  ["approx", /≈/],
  ["pm", /±/],
  ["arrow", /→/],
  ["delta", /Δ/],
  ["sincos", /\b(?:sin|cos)\b/],
  ["arccos", /\barccos\b/],
  ["atan2", /\batan2\b/],
  ["det", /\bdet\b/],
  ["derivative", /\bd[A-Za-z]?\/d[A-Za-z]\b/],
  ["partial", /∂/],
  ["dot", /̇/],
  ["ddot", /̈/],
  ["hat", /̂/],
];

/**
 * Non-ASCII characters that need no explanation: punctuation, an accented
 * name, the minus sign. Anything else outside ASCII must match a rule above.
 */
const PLAIN = /[—–‘’“”…é−·─]/g;

/** The notation used in a piece of plain text, in display order. */
export function explainText(text: string): Notation[] {
  const ids = new Set<string>();
  for (const [id, pattern] of TEXT_RULES) if (pattern.test(text)) ids.add(id);
  return ordered(ids);
}

const COVERED = /[θτπ°₀₁₂₃₄₅₆₇₈₉ₓ×÷½²⁰¹³⁴⁵⁶⁷⁸⁹ⁿ√≈±→Δ∂\u0302\u0307\u0308]/g;

/**
 * Each maths character, and the entries that can explain it. A character
 * present with none of them detected would show on the page with no hint.
 */
const EXPLAINERS: [char: RegExp, ids: string[]][] = [
  [/θ/, ["theta"]],
  [/τ/, ["tau"]],
  [/π(?![\d.])/, ["pi"]],
  [/°/, ["degrees"]],
  [/[₀₁₂₃₄₅₆₇₈₉ₓ]/, ["subscript"]],
  [/×/, ["by", "times"]],
  [/[÷½]/, ["fraction"]],
  [/²/, ["squared", "power"]],
  [/[⁰¹³⁴⁵⁶⁷⁸⁹ⁿ]/, ["power"]],
  [/√/, ["sqrt"]],
  [/≈/, ["approx"]],
  [/±/, ["pm"]],
  [/→/, ["arrow"]],
  [/Δ/, ["delta"]],
  [/∂/, ["partial"]],
  [/\u0302/, ["hat"]],
  [/\u0307/, ["dot"]],
  [/\u0308/, ["ddot"]],
];

/**
 * Throws if text holds a maths character the dictionary cannot explain, or
 * one written in a form the hint patterns do not recognise.
 */
export function assertExplained(where: string, text: string) {
  const found = new Set(explainText(text).map((n) => n.id));
  for (const [char, ids] of EXPLAINERS) {
    const m = text.match(char);
    if (m && !ids.some((id) => found.has(id))) {
      throw new Error(
        `${where}: "${m[0]}" appears in a form lib/notation.ts does not recognise, so no hint would explain it. Rewrite it or add a pattern.`,
      );
    }
  }
  const left = text.replace(PLAIN, "").replace(COVERED, "");
  const odd = [...left].filter((c) => c.codePointAt(0)! > 127);
  if (odd.length) {
    const list = [...new Set(odd)]
      .map((c) => `"${c}" (U+${c.codePointAt(0)!.toString(16).toUpperCase()})`)
      .join(", ");
    throw new Error(
      `${where}: ${list} has no entry in lib/notation.ts. Add one so readers can learn what it means, or write it as $TeX$ in a worked example.`,
    );
  }
}

/* ──────────────────────────────── TeX ──────────────────────────────── */

type Token = { t: string; kind: "cmd" | "char" };

function tokenize(tex: string): Token[] {
  const out: Token[] = [];
  const re = /\\[a-zA-Z]+|\\[^a-zA-Z]|\s+|./gu;
  for (const m of tex.matchAll(re)) {
    if (/^\s+$/.test(m[0])) continue;
    out.push({ t: m[0], kind: m[0].startsWith("\\") ? "cmd" : "char" });
  }
  return out;
}

/** Spacing and sizing that carry no meaning. */
const SILENT = new Set(["\\,", "\\;", "\\:", "\\!", "\\ ", "\\left", "\\right", "\\%"]);
/** Breaks between separate expressions: what follows is not multiplied. */
const BREAKS = new Set(["\\quad", "\\qquad", "\\\\"]);
/** Letters that are variables, so each example must say what they stand for. */
const GREEK = new Set(["\\theta", "\\tau", "\\omega", "\\alpha", "\\beta", "\\phi", "\\lambda", "\\mu", "\\sigma"]);
/** Commands that apply to what follows rather than being multiplied by it. */
const PREFIX: Record<string, string> = {
  "\\sin": "sincos",
  "\\cos": "sincos",
  "\\arccos": "arccos",
  "\\det": "det",
  "\\Delta": "delta",
};
const OPERATORS: Record<string, string | null> = {
  "\\times": "times",
  "\\cdot": "times",
  "\\approx": "approx",
  "\\pm": "pm",
  "\\to": "arrow",
  ">": "gt",
  "/": "fraction",
  "+": null,
  "-": null,
  "=": null,
  ",": null,
  "&": null,
};

export type TexScan = { notation: Set<string>; idents: Set<string> };

/**
 * Walk TeX and record (a) which conventions it relies on and (b) every
 * variable it names, as normalized identifiers like `L_1` or `\theta_1`.
 * `functions` lists letters that are written as functions, like M in M(q),
 * so brackets after them are not read as multiplication.
 */
export function scanTex(tex: string, functions: Set<string> = new Set()): TexScan {
  const notationSeen = new Set<string>();
  const idents = new Set<string>();
  walk(tokenize(tex), { notation: notationSeen, idents }, functions);
  return { notation: notationSeen, idents };
}

function walk(tokens: Token[], scan: TexScan, functions: Set<string>) {
  let i = 0;
  /** What the previous meaningful piece was, to spot implied multiplication. */
  let last: "value" | "op" | "prefix" = "op";
  /** The identifier just read, so a subscript can attach to it. */
  let lastIdent: string | null = null;

  const group = (): Token[] => {
    // One argument: a {braced group} or a single token.
    const tok = tokens[i];
    if (!tok) throw new Error(`TeX ends where an argument was expected`);
    if (tok.t !== "{") {
      i++;
      return [tok];
    }
    let depth = 0;
    const start = ++i;
    for (; i < tokens.length; i++) {
      if (tokens[i].t === "{") depth++;
      else if (tokens[i].t === "}") {
        if (depth === 0) break;
        depth--;
      }
    }
    if (i >= tokens.length) throw new Error(`Unclosed { in TeX`);
    return tokens.slice(start, i++);
  };
  const text = (toks: Token[]) => toks.map((x) => x.t).join("");
  const sub = (toks: Token[]) => {
    const inner: TexScan = { notation: scan.notation, idents: new Set() };
    walk(toks, inner, functions);
    for (const id of inner.idents) scan.idents.add(id);
  };
  const ident = (name: string) => {
    if (last === "value") scan.notation.add("multiply");
    scan.idents.add(name);
    lastIdent = name;
    last = "value";
  };

  while (i < tokens.length) {
    const tok = tokens[i++];
    const { t } = tok;

    if (SILENT.has(t)) continue;
    if (BREAKS.has(t)) {
      last = "op";
      lastIdent = null;
      continue;
    }

    if (t in OPERATORS) {
      const id = OPERATORS[t];
      if (id) scan.notation.add(id);
      last = "op";
      lastIdent = null;
      continue;
    }

    if (t === "(") {
      if (last === "value" && !(lastIdent && functions.has(lastIdent))) {
        scan.notation.add("multiply");
      }
      if (lastIdent && functions.has(lastIdent)) scan.notation.add("function");
      last = "op";
      lastIdent = null;
      continue;
    }
    if (t === ")" || t === "]") {
      last = "value";
      lastIdent = null;
      continue;
    }
    if (t === "[") {
      scan.notation.add("interval");
      last = "op";
      lastIdent = null;
      continue;
    }

    if (t === "_") {
      const label = text(group()).replace(/\s+/g, "");
      scan.notation.add("subscript");
      if (lastIdent) {
        scan.idents.delete(lastIdent);
        lastIdent = `${lastIdent}_${label}`;
        scan.idents.add(lastIdent);
      }
      continue;
    }
    if (t === "^") {
      const power = group();
      const p = text(power);
      if (p === "2") scan.notation.add("squared");
      else if (p === "\\circ") scan.notation.add("degrees");
      else {
        scan.notation.add("power");
        sub(power);
      }
      last = "value";
      lastIdent = null;
      continue;
    }

    if (/^[0-9.]$/.test(t)) {
      // Digits never mark multiplication: 14\,000 is one number.
      last = "value";
      lastIdent = null;
      continue;
    }
    if (/^[A-Za-z]$/.test(t)) {
      ident(t);
      continue;
    }

    if (tok.kind === "cmd") {
      if (GREEK.has(t)) {
        ident(t);
        continue;
      }
      if (t === "\\pi") {
        scan.notation.add("pi");
        if (last === "value") scan.notation.add("multiply");
        last = "value";
        lastIdent = null;
        continue;
      }
      if (t in PREFIX) {
        if (last === "value") scan.notation.add("multiply");
        scan.notation.add(PREFIX[t]);
        last = "prefix";
        lastIdent = null;
        continue;
      }
      if (t === "\\operatorname") {
        const name = text(group());
        if (name !== "atan2") throw new Error(`Unexplained function \\operatorname{${name}}`);
        if (last === "value") scan.notation.add("multiply");
        scan.notation.add("atan2");
        last = "prefix";
        lastIdent = null;
        continue;
      }
      if (t === "\\text") {
        group();
        // Words stand alone: never multiplied by what sits next to them.
        last = "op";
        lastIdent = null;
        continue;
      }
      if (t === "\\mathcal" || t === "\\mathrm") {
        const inner = text(group());
        ident(t === "\\mathcal" ? `\\mathcal{${inner}}` : inner);
        continue;
      }
      if (t === "\\dot" || t === "\\ddot" || t === "\\hat") {
        scan.notation.add(t.slice(1));
        const before = last;
        last = "op";
        sub(group());
        if (before === "value") scan.notation.add("multiply");
        last = "value";
        lastIdent = null;
        continue;
      }
      if (t === "\\sqrt") {
        scan.notation.add("sqrt");
        if (last === "value") scan.notation.add("multiply");
        sub(group());
        last = "value";
        lastIdent = null;
        continue;
      }
      if (t === "\\frac" || t === "\\tfrac" || t === "\\dfrac") {
        if (last === "value") scan.notation.add("multiply");
        const top = group();
        const bottom = group();
        const isD = (g: Token[]) => g[0]?.t === "d";
        const isPartial = (g: Token[]) => g[0]?.t === "\\partial";
        if (isD(top) && isD(bottom) && bottom.length === 2) {
          scan.notation.add("derivative");
          sub(top.slice(1));
          // d/dt: t is time, covered by the derivative entry itself.
          if (bottom[1].t !== "t") sub(bottom.slice(1));
          last = top.length === 1 ? "prefix" : "value";
        } else if (isPartial(top) && isPartial(bottom)) {
          scan.notation.add("partial");
          sub(top.slice(1));
          sub(bottom.slice(1));
          last = "value";
        } else {
          scan.notation.add("fraction");
          sub(top);
          sub(bottom);
          last = "value";
        }
        lastIdent = null;
        continue;
      }
      if (t === "\\begin" || t === "\\end") {
        const env = text(group());
        if (env === "bmatrix") scan.notation.add("matrix");
        else if (env !== "aligned") throw new Error(`Unexplained TeX environment ${env}`);
        last = "op";
        lastIdent = null;
        continue;
      }
      if (t === "\\circ") {
        scan.notation.add("degrees");
        continue;
      }
      throw new Error(`TeX command ${t} has no entry in lib/notation.ts`);
    }

    if (t === "{" || t === "}") continue;
    throw new Error(`TeX character "${t}" has no entry in lib/notation.ts`);
  }
}

/* ─────────────────────────── Worked examples ─────────────────────────── */

/** Splits text on $…$ into plain runs and inline TeX runs. */
export function splitMath(text: string): { math: boolean; value: string }[] {
  const parts: { math: boolean; value: string }[] = [];
  const re = /\$([^$]+)\$/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push({ math: false, value: text.slice(last, m.index) });
    parts.push({ math: true, value: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ math: false, value: text.slice(last) });
  return parts;
}

export type { SymbolRow };

type WorkedLike = {
  title: string;
  goal: string;
  steps: { note?: string; math?: string }[];
  result?: string;
  symbols: SymbolRow[];
};

/**
 * The full reading key for one worked example: its own letters, and every
 * convention the maths leans on. Throws if any letter is undefined, or
 * if a row explains something the example never uses.
 */
export function explainWorked(
  where: string,
  worked: WorkedLike,
): { own: SymbolRow[]; notation: SymbolRow[] } {
  const functions = new Set<string>();
  for (const row of worked.symbols) {
    for (const m of row.tex.matchAll(/(?<![A-Za-z\\])([A-Za-z])\s*\(/g)) functions.add(m[1]);
  }

  const used: TexScan = { notation: new Set(), idents: new Set() };
  const take = (tex: string) => {
    let s: TexScan;
    try {
      s = scanTex(tex, functions);
    } catch (e) {
      throw new Error(`${where}: ${(e as Error).message}, in: ${tex}`);
    }
    s.notation.forEach((n) => used.notation.add(n));
    s.idents.forEach((n) => used.idents.add(n));
  };

  const prose = [
    worked.title,
    worked.goal,
    worked.result ?? "",
    ...worked.steps.map((s) => s.note ?? ""),
  ];
  for (const text of prose) {
    for (const part of splitMath(text)) {
      if (part.math) take(part.value);
      else assertExplained(where, part.value);
    }
  }
  for (const step of worked.steps) if (step.math) take(step.math);

  const covered = new Set<string>();
  for (const row of worked.symbols) {
    const own = scanTex(row.tex, functions).idents;
    for (const id of own) {
      if (!used.idents.has(id)) {
        throw new Error(`${where}: the symbol list explains ${id}, but the example never uses it.`);
      }
      covered.add(id);
    }
  }
  const missing = [...used.idents].filter((id) => !covered.has(id));
  if (missing.length) {
    throw new Error(
      `${where}: ${missing.join(", ")} ${missing.length === 1 ? "is" : "are"} used but never explained. Add a row to worked.symbols.`,
    );
  }

  if (functions.size) used.notation.add("function");

  return {
    own: worked.symbols,
    notation: ordered(used.notation).map(({ tex, say, means }) => ({ tex, say, means })),
  };
}

export function getNotation(id: string) {
  return byId.get(id);
}
