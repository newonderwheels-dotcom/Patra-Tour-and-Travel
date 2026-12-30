import type { MetadataRoute } from "next";

const BASE_URL = "https://patratourtravels.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/vehicles", "/services", "/booking", "/gallery", "/about", "/contact"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/vehicles" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/vehicles" || route === "/booking" ? 0.9 : 0.75,
  }));
}
