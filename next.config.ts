import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Esto genera archivos estaticos
  images: {
    unoptimized: true, // Requerido para export estatico
  },
};

export default nextConfig;
