import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { getRealPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/my-story", "/blog", "/free-stuff", "/how-i-work"].map((p) => ({
    url: `${siteUrl}${p}`,
  }));
  // The placeholder post is left out; real posts are added automatically.
  const posts = getRealPosts().map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: p.date,
  }));
  return [...pages, ...posts];
}
