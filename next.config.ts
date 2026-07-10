import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prevent Next.js from bundling firebase-admin and its ESM-only dependencies
  // (jose, jwks-rsa). They must be treated as native Node.js externals at runtime.
  serverExternalPackages: [
    "firebase-admin",
    "firebase-admin/app",
    "firebase-admin/auth",
    "firebase-admin/firestore",
  ],
};

export default nextConfig;
