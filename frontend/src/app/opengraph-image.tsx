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
          backgroundColor: "#fdf7f7",
          color: "#1c1214",
          fontFamily: "system-ui, sans-serif",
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
              borderRadius: "14px",
              backgroundColor: "#dc2626",
              color: "#ffffff",
              fontSize: "32px",
              fontWeight: 800,
            }}
          >
            ♥
          </div>
          <div style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.02em" }}>
            HeartRisk
          </div>
          <div style={{ marginLeft: "auto", fontSize: "24px", color: "#6b5a5e" }}>
            XGBoost · FastAPI · Next.js
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Heart attack risk, at a glance
          </div>
          <div style={{ fontSize: "28px", color: "#6b5a5e", lineHeight: 1.4 }}>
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
              borderRadius: "16px",
              backgroundColor: "#dc2626",
              color: "#ffffff",
            }}
          >
            <div style={{ fontSize: "22px", opacity: 0.85 }}>Test ROC-AUC</div>
            <div style={{ fontSize: "52px", fontWeight: 800 }}>0.957</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "24px 28px",
              borderRadius: "16px",
              backgroundColor: "#ffffff",
              border: "2px solid #ecd9da",
            }}
          >
            <div style={{ fontSize: "22px", color: "#6b5a5e" }}>Simulated patients</div>
            <div style={{ fontSize: "52px", fontWeight: 800 }}>20</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              padding: "24px 28px",
              borderRadius: "16px",
              backgroundColor: "#ffffff",
              border: "2px solid #ecd9da",
            }}
          >
            <div style={{ fontSize: "22px", color: "#6b5a5e" }}>High-risk patients</div>
            <div style={{ fontSize: "52px", fontWeight: 800 }}>7</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
