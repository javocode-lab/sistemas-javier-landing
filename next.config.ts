import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: la landing se puede alojar en cualquier hosting (Vercel, Netlify, etc.).
  // Si más adelante agregás un Route Handler para el formulario, quitá `output: "export"`.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
