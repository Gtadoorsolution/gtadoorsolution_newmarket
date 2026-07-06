import { ImageResponse } from "next/og";

export const BANNER_SIZE = { width: 1200, height: 630 };

/** A padlock mark drawn with divs (Satori renders these reliably; SVG is flaky). */
function Padlock() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width: "116px",
          height: "78px",
          border: "18px solid #c8872e",
          borderBottom: "none",
          borderTopLeftRadius: "58px",
          borderTopRightRadius: "58px",
          marginBottom: "-4px",
        }}
      />
      <div
        style={{
          display: "flex",
          width: "196px",
          height: "150px",
          background: "#c8872e",
          borderRadius: "22px",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "26px", height: "40px", background: "#14181f", borderRadius: "13px" }} />
      </div>
    </div>
  );
}

/** Renders a branded service banner PNG (placeholder until real photos). */
export function renderServiceBanner(title: string) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px",
          backgroundImage: "linear-gradient(135deg, #14181f 0%, #20262f 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "740px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "30px" }}>
            <div
              style={{
                display: "flex",
                width: "68px",
                height: "68px",
                borderRadius: "16px",
                background: "#c8872e",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
                color: "#14181f",
              }}
            >
              GTA
            </div>
            <div style={{ display: "flex", fontSize: "28px", color: "#c8872e", fontWeight: 700 }}>
              GTA Door Solutions
            </div>
          </div>

          <div style={{ display: "flex", fontSize: "62px", fontWeight: 800, lineHeight: 1.05 }}>
            {title}
          </div>

          <div style={{ display: "flex", fontSize: "30px", color: "#c9cfd8", marginTop: "24px" }}>
            24/7 in Newmarket &amp; York Region
          </div>
        </div>

        <Padlock />
      </div>
    ),
    { ...BANNER_SIZE }
  );
}
