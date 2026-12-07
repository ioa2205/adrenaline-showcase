/**
 * Font size for an uppercase Unbounded title inside an `@container`, sized by its longest word
 * (caps run ~0.9em per glyph) so a single long word never clips its card.
 */
export function fitTitle(text: string, maxRem: number, fill = 104) {
  const longest = Math.max(6, ...text.split(/[\s\-–]+/).map((w) => w.length));
  return `min(${maxRem}rem, ${(fill / longest).toFixed(2)}cqw)`;
}
