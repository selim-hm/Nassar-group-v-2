import type { NextConfig } from "next";

// These six programs used to exist twice (/courses/* and /programs/*).
// /programs/* is canonical; old links keep working through permanent redirects.
const movedPrograms = ["pmp", "capm", "shrm-cp", "shrm-scp", "asis-cpp", "asis-psp"];

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return movedPrograms.map((slug) => ({
      source: `/courses/${slug}`,
      destination: `/programs/${slug}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
