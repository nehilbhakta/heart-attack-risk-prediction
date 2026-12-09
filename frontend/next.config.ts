import type { NextConfig } from "next";

// Proxy /api/* to the FastAPI backend so the browser always calls the
// frontend's own origin. The backend's CORS allow-list only includes the
// production frontend origin, so browser calls from any other origin
// (notably Vercel preview deployments) would otherwise be blocked.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "https://nehilbhakta-heartrisk.onrender.com";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;
