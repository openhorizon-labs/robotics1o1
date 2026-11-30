/**
 * Plain text with Unicode subscripts and superscripts (L₁, 0.95²⁰) set as
 * real <sub> and <sup>. IBM Plex has no glyphs for most of them, so left as
 * characters they would be drawn by whatever system font is around, at the
 * wrong size and weight. As markup they use the site's own digits.
 *
 * No hooks and no browser APIs, so it renders on the server and the client.
 */

const SUB: Record<string, string> = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
  "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "ₓ": "x",
};
const SUP: Record<string, string> = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "ⁿ": "n",
};

const RUN = /([₀₁₂₃₄₅₆₇₈₉ₓ]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+)/g;

export function Typeset({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;

  for (const m of text.matchAll(RUN)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const run = [...m[0]];
    parts.push(
      m[1] ? (
        <sub key={m.index}>{run.map((c) => SUB[c]).join("")}</sub>
      ) : (
        <sup key={m.index}>{run.map((c) => SUP[c]).join("")}</sup>
      ),
    );
    last = m.index + m[0].length;
  }

  if (last === 0) return text;
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
