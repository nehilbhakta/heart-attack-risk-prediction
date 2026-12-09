import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", variable: "--font-display", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://nehilbhakta-heartrisk.vercel.app"),
  title: "HeartRisk — Heart Attack Risk Prediction",
  description:
    "XGBoost model on the UCI Cleveland dataset (test ROC-AUC 0.957) served by FastAPI, with a dashboard for 20 simulated patients and live high-risk alerts. Demo / educational — simulated data, not a medical device.",
  openGraph: {
    title: "HeartRisk — Heart Attack Risk Prediction",
    description:
      "XGBoost model on the UCI Cleveland dataset (test ROC-AUC 0.957) served by FastAPI, with a dashboard for 20 simulated patients and live high-risk alerts. Demo / educational — simulated data, not a medical device.",
    url: "https://nehilbhakta-heartrisk.vercel.app",
    siteName: "HeartRisk",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "HeartRisk — test ROC-AUC 0.957, 20 simulated patients, 7 high-risk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HeartRisk — Heart Attack Risk Prediction",
    description:
      "XGBoost on the UCI Cleveland dataset, test ROC-AUC 0.957 — dashboard for 20 simulated patients with live high-risk alerts.",
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="disclaimer">
          <p className="foot-label">About this demo</p>
          <p>
            Demo / educational project with simulated patients. The model is trained
            on the UCI Cleveland heart disease dataset (303 rows). This is not a
            medical device and must not be used for clinical decisions — always
            consult a qualified clinician.
          </p>
        </footer>
      </body>
    </html>
  );
}
