// Product photos are pre-rendered at 480 / 800 / 1200 px by scripts/process_images.py.
// next/image asks for a width; serve the nearest variant at or above it.
const VARIANTS = [480, 800, 1200];

export default function loader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/p/")) return src;
  const w = VARIANTS.find((v) => v >= width) ?? VARIANTS[VARIANTS.length - 1];
  return src.replace(/\.webp$/, `-${w}.webp`);
}
