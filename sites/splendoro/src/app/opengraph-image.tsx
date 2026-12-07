import { ImageResponse } from "next/og";

export const alt = "SPLENDØRO — Премиальные подарочные десерты в Ташкенте";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F6F1E6",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 76px",
          position: "relative",
          color: "#1C1917",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "15px",
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            color: "#9E7B3B",
          }}
        >
          <span>TASHKENT · EST. 18 DEC 2025</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              fontStyle: "italic",
              color: "#665E56",
              letterSpacing: "0.06em",
              display: "flex",
            }}
          >
            Every bite holds a universe of flavor
          </div>

          <div
            style={{
              backgroundColor: "#C5A059",
              padding: "16px 52px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: "76px",
                letterSpacing: "0.26em",
                fontWeight: 600,
                color: "#1C1917",
                lineHeight: 1,
                display: "flex",
              }}
            >
              SPLENDØRO
            </div>
          </div>

          <div
            style={{
              fontSize: "14px",
              letterSpacing: "0.38em",
              color: "#9E7B3B",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            * GIFT DESSERT *
          </div>

          <div
            style={{
              fontSize: "25px",
              color: "#665E56",
              letterSpacing: "0.04em",
              textAlign: "center",
              marginTop: "6px",
              display: "flex",
            }}
          >
            Премиальные подарочные десерты в металлических баночках
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(197, 160, 89, 0.35)",
            paddingTop: "20px",
            fontSize: "17px",
            letterSpacing: "0.14em",
            color: "#665E56",
          }}
        >
          <span>GRAND 1 000 000 UZS · PETITE 500 000 UZS</span>
          <span style={{ color: "#9E7B3B" }}>@SPLENDORO.UZ · @SPLENDORO_UZ</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
