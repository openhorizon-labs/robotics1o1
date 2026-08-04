/** Shared parsing for the [[term]] and [[key|shown text]] lesson markup. */

/** Built fresh per call — a shared global regex carries `lastIndex` between calls. */
export const mark = () => /\[\[([^\]]+)\]\]/g;

export function split(inner: string): [lookup: string, shown: string] {
  const i = inner.indexOf("|");
  return i === -1 ? [inner, inner] : [inner.slice(0, i), inner.slice(i + 1)];
}

/** Strips markers, leaving readable text for search, metadata and snippets. */
export function plain(text: string) {
  return text.replace(mark(), (_, inner: string) => split(inner)[1]);
}
