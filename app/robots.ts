import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://umbra-digital-studio.lucascarvalhoo237485.chatgpt.site/sitemap.xml" };
}
