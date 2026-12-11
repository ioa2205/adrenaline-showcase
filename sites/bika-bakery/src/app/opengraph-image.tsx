import { ImageResponse } from "next/og";

export const alt = "Bika Bakery — авторские торты и выпечка в Ташкенте";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PINK = "#F3C5CF";
const CLARET = "#5C0B22";
const COCOA = "#24120E";

// Ganache drips hanging from the top band: [left, width, length]
const DRIPS: [number, number, number][] = [
  [40, 34, 70],
  [118, 52, 150],
  [236, 28, 64],
  [318, 44, 118],
  [470, 60, 196],
  [600, 30, 82],
  [690, 46, 132],
  [828, 36, 76],
  [930, 56, 170],
  [1060, 32, 96],
  [1130, 48, 140],
];

/** Fetch a TTF subset of a Google font (Satori can't read woff2). */
async function loadFont(family: string, axes: string, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}:${axes}&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const line = "Авторские торты и выпечка";
  const [display, text] = await Promise.all([
    loadFont("Noto+Serif+Display", "wght@400", "Bika"),
    loadFont("Ysabeau+Office", "wght@400", `${line}Ташкент · t.me/bika_bakery`),
  ]);
  const fonts = [
    display && { name: "Display", data: display, weight: 400 as const, style: "normal" as const },
    text && { name: "Text", data: text, weight: 400 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 400; style: "normal" }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: PINK,
          fontFamily: "Text",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 78,
            backgroundColor: COCOA,
            display: "flex",
          }}
        />
        {DRIPS.map(([left, w, len]) => (
          <div
            key={left}
            style={{
              position: "absolute",
              left,
              top: 60,
              width: w,
              height: len,
              backgroundColor: COCOA,
              borderBottomLeftRadius: w / 2,
              borderBottomRightRadius: w / 2,
              display: "flex",
            }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 10,
            fontFamily: "Display",
            fontSize: 350,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: CLARET,
            display: "flex",
          }}
        >
          Bika
        </div>

        <div
          style={{
            position: "absolute",
            right: 64,
            bottom: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 8,
            color: CLARET,
          }}
        >
          <span style={{ fontSize: 30 }}>{line}</span>
          <span style={{ fontSize: 24, opacity: 0.7 }}>Ташкент · t.me/bika_bakery</span>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
