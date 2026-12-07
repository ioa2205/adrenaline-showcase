import { ImageResponse } from "next/og";

export const alt =
  "Bika Bakery — Кондитерское ателье · Authentic Old School Recipes · Ташкент";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FBF7F4",
          color: "#211514",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-90px",
            top: "-70px",
            width: "540px",
            height: "540px",
            borderRadius: "9999px",
            backgroundColor: "#F6E5E8",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "40px",
            top: "140px",
            width: "320px",
            height: "320px",
            borderRadius: "9999px",
            backgroundColor: "#E87EA1",
            opacity: 0.28,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#E87EA1",
              }}
            />
            <span
              style={{
                fontSize: 20,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: "#6E182B",
              }}
            >
              TASHKENT · DUBAI · 8 LOCATIONS
            </span>
          </div>
          <span style={{ fontSize: 18, color: "#6F5A57" }}>
            @bika_bakery · +998 91 001 61 11
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontStyle: "italic",
              color: "#6E182B",
              fontFamily: "Georgia, serif",
            }}
          >
            Кондитерское ателье · Authentic old school recipes
          </span>
          <div
            style={{
              fontSize: 96,
              fontFamily: "Georgia, serif",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 0.96,
              color: "#231412",
            }}
          >
            BIKA BAKERY
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#6F5A57",
              maxWidth: "780px",
              lineHeight: 1.35,
            }}
          >
            Авторская рецептура Диоры Усмановой · D-Cake, Наполеон, Бабки и
            доставка по Ташкенту 11:30–22:30
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(110, 24, 43, 0.16)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#6F5A57",
          }}
        >
          <span>Доставка 11:30 – 22:30 · 8 филиалов в Ташкенте</span>
          <span style={{ color: "#6E182B", fontWeight: 600 }}>
            t.me/bika_bakery
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
