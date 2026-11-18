import type { NextConfig } from "next";

/**
 * NEXT_OUTPUT=export → полностью статический экспорт в out/
 * (GitHub Pages, IPFS, любой статический хостинг — без Node-сервера).
 * По умолчанию — standalone-сервер (bun run start).
 *
 * NEXT_PUBLIC_BASE_PATH → basePath для деплоя на подпути
 * (GitHub Pages: /<repo>/ → basePath: "/walt-p2p-terminal").
 * Остается пустым для корневого деплоя.
 */
const isExport = process.env.NEXT_OUTPUT === "export";
// NEXT_PUBLIC_BASE_PATH допускает варианты "", "/repo", "/repo/";
// некорректное значение (например, "/") трактуется как «без basePath».
const rawPath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();
const basePath =
  rawPath.startsWith("/") && rawPath !== "/" ? rawPath.replace(/\/+$/, "") : "";

const nextConfig: NextConfig = {
  output: isExport ? "export" : "standalone",
  basePath,
  images: { unoptimized: true },
  // проверка типов при сборке включена: ошибки типов должны ломать билд,
  // а не попадать в артефакт (см. npm run build)
  reactStrictMode: false,
};

export default nextConfig;
