import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/pay"],
      },
    ],
    sitemap: "https://susmitadey.vercel.app/sitemap.xml",
  };
}
