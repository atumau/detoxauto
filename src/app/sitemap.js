import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";

export default function sitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticRoutes = ["", "/about", "/services", "/our-work", "/before-after", "/gallery", "/process", "/contact", "/book-appointment", "/privacy-policy", "/terms", "/refund-policy"];
  const now = new Date();
  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, lastModified: now, changeFrequency: r === "" ? "weekly" : "monthly", priority: r === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 })),
  ];
}
