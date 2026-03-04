import type { NextConfig } from "next";

// Fix Node.js 25+ Web Storage SSR compatibility.
// Removing globals on the server restores pre-25 behaviour where
// typeof localStorage === "undefined" and SSR guard checks work correctly.
if (typeof globalThis !== "undefined" && typeof window === "undefined") {
  delete globalThis.localStorage;
  delete globalThis.sessionStorage;
}

const nextConfig: NextConfig = {
  devIndicators: false,
};

export default nextConfig;
