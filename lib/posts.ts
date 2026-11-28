import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const dir = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  description: string;
  placeholder: boolean;
};

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

function readPost(file: string) {
  const slug = file.replace(/\.mdx?$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    date: toDateString(data.date),
    description: String(data.description ?? ""),
    placeholder: data.placeholder === true,
  };
  return { meta, content };
}

function postFiles(): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f) && f.toLowerCase() !== "readme.md");
}

// All posts, newest first, including the placeholder.
export function getPosts(): PostMeta[] {
  return postFiles()
    .map((f) => readPost(f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Only real posts. Used for the "Writing" menu link and the sitemap.
export function getRealPosts(): PostMeta[] {
  return getPosts().filter((p) => !p.placeholder);
}

export function getPost(slug: string) {
  const file = postFiles().find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!file) return null;
  const { meta, content } = readPost(file);
  return { meta, html: marked.parse(content, { async: false }) as string };
}
