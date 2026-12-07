import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "M·A·G Flowers — the flower magazine, Issue 12, December 2026";

export default async function OpenGraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/images/mag-winter-peonies.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", backgroundColor: "#F6F1EA", color: "#0E1A2E" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720, padding: "56px 64px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, letterSpacing: "0.18em", color: "#4A5468" }}>
            <span>ISSUE 12 · DECEMBER 2026</span>
            <span>TASHKENT</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 190, lineHeight: 0.85, letterSpacing: "-0.04em", fontFamily: "serif" }}>M·A·G</div>
            <div style={{ marginTop: 28, fontSize: 40, fontStyle: "italic", fontFamily: "serif", color: "#B3305A" }}>
              Peonies in December
            </div>
            <div style={{ marginTop: 14, fontSize: 24, color: "#4A5468" }}>
              The flower magazine of a premium boutique · open until midnight
            </div>
          </div>
          <div style={{ display: "flex", height: 6, width: 120, backgroundColor: "#EAC6C3" }} />
        </div>
        <div style={{ display: "flex", flex: 1, position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" width={480} height={630} style={{ width: 480, height: 630, objectFit: "cover" }} />
        </div>
      </div>
    ),
    size
  );
}
