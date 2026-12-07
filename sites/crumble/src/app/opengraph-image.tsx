import { ImageResponse } from "next/og";
import { COOKIES } from "@/data/catalog";

export const alt = "Crumble pastry — cookies, tiramisu and art desserts in Tashkent";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(160deg, #a3172a 0%, #8e1421 50%, #5c0a13 100%)",
          color: "#FBF7F1",
          padding: "64px 72px 0",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-160px",
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background: "radial-gradient(circle, rgba(255,110,110,0.35), rgba(255,110,110,0) 70%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 6 }}>
          <span>TASHKENT</span>
          <span>COOKIES · TIRAMISU · ART DESSERTS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 210, fontWeight: 800, letterSpacing: -10, lineHeight: 0.9 }}>Crumble</div>
          <div style={{ fontSize: 40, marginTop: 18, opacity: 0.85 }}>Not what it seems.</div>
        </div>
        <div style={{ display: "flex", width: "100%", height: "120px", marginTop: 40 }}>
          {COOKIES.map((c) => (
            <div
              key={c.id}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                background: c.swatch,
                color: c.ink,
                padding: "0 12px 14px",
                fontSize: 14,
                letterSpacing: 1,
              }}
            >
              {`№ ${c.no}`}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
