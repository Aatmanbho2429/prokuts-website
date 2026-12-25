import type { NextConfig } from "next";

/*
 * GitHub Pages can only serve files. .github/workflows/pages.yml sets PAGES_PATH, and the site is then
 * built as plain files for that sub-folder, with a booking form that checks answers but saves nothing.
 */
const pagesPath = process.env.PAGES_PATH;

const nextConfig: NextConfig = pagesPath
  ? {
      output: "export",
      basePath: pagesPath,
      turbopack: { resolveAlias: { "@/app/contact/actions": "./src/app/contact/preview.ts" } },
    }
  : {};

export default nextConfig;
