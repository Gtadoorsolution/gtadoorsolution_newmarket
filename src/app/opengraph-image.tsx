import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${business.name} — 24/7 Locksmith in Newmarket, ON`;

// Static branded Open Graph image (auto-applied as og:image & twitter:image).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundImage: "linear-gradient(135deg, #14181f 0%, #20262f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div
            style={{
              display: "flex",
              width: "104px",
              height: "104px",
              borderRadius: "22px",
              background: "#c8872e",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "46px",
              fontWeight: 800,
              color: "#14181f",
            }}
          >
            GTA
          </div>
          <div style={{ display: "flex", fontSize: "40px", color: "#c8872e", fontWeight: 700 }}>
            {business.name}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: "76px", fontWeight: 800, marginTop: "44px", lineHeight: 1.05 }}>
          24/7 Locksmith in Newmarket, ON
        </div>

        <div style={{ display: "flex", fontSize: "34px", color: "#c9cfd8", marginTop: "26px" }}>
          Lockouts • Rekeying • Auto & Commercial • 20–40 min response
        </div>

        <div style={{ display: "flex", marginTop: "40px", fontSize: "32px", color: "#ffffff" }}>
          Serving Newmarket & York Region
        </div>
      </div>
    ),
    { ...size }
  );
}
