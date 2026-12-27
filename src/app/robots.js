import { siteConfig } from "@/data/siteConfig";

export default function robots() {
  const base = siteConfig.url.replace(/\/$/, "");
  if (siteConfig.isDemo) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/"] }, sitemap: `${base}/sitemap.xml` };
}
