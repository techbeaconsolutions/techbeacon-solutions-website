
import type { MetadataRoute } from "next";
import { blogs } from "./lib/blogs";

const BASE_URL = "https://techbeaconsolutions.com";

const routes = [
  { path: "/", priority: 1.0 },
  { path: "/services", priority: 0.9 },
  { path: "/website-development", priority: 0.9 },
  { path: "/software-development", priority: 0.8 },
  { path: "/digital-marketing", priority: 0.8 },
  { path: "/seo-services", priority: 0.9 },
  { path: "/ai-automation", priority: 0.8 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/blog", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
  }));

  const posts: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${BASE_URL}/blog/${blog.slug}`,
    lastModified: new Date(blog.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
