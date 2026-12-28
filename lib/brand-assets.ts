import fs from "node:fs";
import path from "node:path";

import { siteConfig } from "@/lib/config";

export type BrandAssets = {
  logoUrl: string | null;
  officeImageUrl: string | null;
};

function publicFileExists(publicPath: string) {
  const relativePath = publicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", relativePath));
}

/**
 * Checks whether the optional brand drop-ins exist in /public/brand so the
 * site can show designed fallbacks without ever requesting a missing file.
 *
 * Brand representation rule (intentional): NORA is based in Nairobi, Kenya and
 * serves Kenyan households with locally vetted domestic professionals. Use
 * local /public/brand assets or the
 * built-in emerald/gold fallback panels for imagery. Do NOT use default
 * Caucasian/Western stock photos as stand-ins.
 */
export function getBrandAssets(): BrandAssets {
  return {
    logoUrl: publicFileExists(siteConfig.brand.logo)
      ? siteConfig.brand.logo
      : null,
    officeImageUrl: publicFileExists(siteConfig.brand.office)
      ? siteConfig.brand.office
      : null,
  };
}
