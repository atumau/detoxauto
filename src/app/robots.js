import { siteConfig } from "@/data/siteConfig";

export default function robots() {
  const base = siteConfig.url.replace(/\/$/, "");
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/"] }, sitemap: `${base}/sitemap.xml` };
}
