import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://rifqi-dev.vercel.app/sitemap.xml",
    host: "https://rifqi-dev.vercel.app",
  };
}
