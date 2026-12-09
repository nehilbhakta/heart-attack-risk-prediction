import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "HeartRisk — test ROC-AUC 0.957, 20 simulated patients, 7 high-risk";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          backgroundColor: "#faf9f6",
          color: "#17201e",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              backgroundColor: "#0b3f3a",
              color: "#ffffff",
              fontSize: "32px",
              fontWeight: 800,
            }}
          >
            ♥
          </div>
          <div style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            HeartRisk
          </div>
          <div style={{ marginLeft: "auto", fontSize: "24px", color: "#5c6b66", fontFamily: "system-ui, sans-serif" }}>
            XGBoost · FastAPI · Next.js
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Heart attack risk, at a glance
          </div>
          <div style={{ fontSize: "28px", color: "#5c6b66", lineHeight: 1.4, fontFamily: "system-ui, sans-serif" }}>
            XGBoost on the UCI Cleveland dataset, served by FastAPI — with a
            patient dashboard and live high-risk alerts.
          </div>
        </div>

        <div style={{ display: "flex", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "24px 28px",
              borderRadius: "12px",
              backgroundColor: "#0b3f3a",
              color: "#ffffff",
            }}
          >
            <div style={{ fontSize: "22px", opacity: 0.85, fontFamily: "system-ui, sans-serif" }}>Test ROC-AUC</div>
            <div style={{ fontSize: "52px", fontWeight: 700 }}>0.957</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "24px 28px",
              borderRadius: "12px",
              backgroundColor: "#ffffff",
              border: "1px solid #e4e3db",
            }}
          >
            <div style={{ fontSize: "22px", color: "#5c6b66", fontFamily: "system-ui, sans-serif" }}>Simulated patients</div>
            <div style={{ fontSize: "52px", fontWeight: 700 }}>20</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "24px 28px",
              borderRadius: "12px",
              backgroundColor: "#ffffff",
              border: "1px solid #e4e3db",
            }}
          >
            <div style={{ fontSize: "22px", color: "#5c6b66", fontFamily: "system-ui, sans-serif" }}>High-risk patients</div>
            <div style={{ fontSize: "52px", fontWeight: 700 }}>7</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
