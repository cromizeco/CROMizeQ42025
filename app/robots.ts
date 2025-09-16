import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/checkout/", "/revisions/", "/redirect-manager/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/", "/api/", "/checkout/", "/revisions/", "/redirect-manager/"],
      },
    ],
    sitemap: "https://cromize.com/sitemap.xml",
    host: "https://cromize.com",
  }
}
