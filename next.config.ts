import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Há um package-lock.json no diretório home do usuário; fixar a raiz evita
  // que o Turbopack infira a raiz errada do workspace.
  turbopack: { root: projectRoot },
  images: {
    remotePatterns: [
      // Placeholders industriais/logística enquanto não há fotos reais da MV3.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
