/** A block of markdown that reads as a normal text paragraph (not a heading, list, image...) */
function isParagraph(block: string) {
  const text = block.trim();
  if (!text) return false;
  // A line that is only a link (a call to action) is not counted, so an ad never sits under it
  if (/^\S{0,3}\s*\[[^\]]+\]\([^)]+\)\s*$/.test(text)) return false;
  return !/^(#|>|[-*+]\s|\d+\.\s|\||!\[|<|```|~~~|---|\*\*\*)/.test(text);
}

/**
 * Splits markdown after its Nth text paragraph, at a blank line outside code fences.
 * Returns [source, null] when the text is too short to leave at least `minAfter`
 * paragraphs after the cut, so the inline ad never ends up next to the closing one.
 */
export function splitAfterParagraph(
  source: string,
  paragraphs: number,
  minAfter = 2,
): [string, string | null] {
  const lines = source.split(/\r?\n/);
  const blocks: string[] = [];
  let current: string[] = [];
  let inFence = false;

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (!inFence && line.trim() === "") {
      if (current.length) blocks.push(current.join("\n"));
      current = [];
    } else {
      current.push(line);
    }
  }
  if (current.length) blocks.push(current.join("\n"));

  let seen = 0;
  for (let i = 0; i < blocks.length; i++) {
    if (!isParagraph(blocks[i])) continue;
    seen++;
    // A paragraph ending in ":" introduces what follows; cut after the next one instead
    // An image right after the paragraph belongs to it; do not separate them either
    const nextIsImage = (blocks[i + 1] ?? "").trim().startsWith("![");
    if (seen >= paragraphs && !blocks[i].trim().endsWith(":") && !nextIsImage) {
      const after = blocks.slice(i + 1);
      if (after.filter(isParagraph).length < minAfter) break;
      return [blocks.slice(0, i + 1).join("\n\n"), after.join("\n\n")];
    }
  }
  return [source, null];
}
