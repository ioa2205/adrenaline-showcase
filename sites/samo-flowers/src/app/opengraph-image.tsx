import { ImageResponse } from "next/og";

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
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF7F2",
          color: "#171314",
          padding: "76px",
          borderBottom: "8px solid #171314",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#8C5E3E",
          }}
        >
          <span>BOUTIQUE · SINCE 2021 · TASHKENT</span>
          <span>NURAFSHON · BOGKUCHA 8 · 09:00–01:00</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 102,
              fontFamily: "serif",
              fontWeight: 400,
              letterSpacing: "0.06em",
              lineHeight: 0.94,
              color: "#171314",
            }}
          >
            SAMO FLOWERS
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#665C5E",
              fontWeight: 400,
            }}
          >
            An exquisite expression of love · Daily delivery until 01:00
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(23,19,20,0.14)",
            paddingTop: 22,
            fontSize: 20,
            color: "#171314",
          }}
        >
          <span>RU · UZ · EN</span>
          <span>@samoflowersuz · @samoflowers</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
