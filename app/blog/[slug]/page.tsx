import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/fw/Shell";
import { blog } from "@/content/site";
import { getPost, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata(post.meta.title, post.meta.description, `/blog/${slug}`);
  // The placeholder post stays out of search results.
  return post.meta.placeholder ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <Shell variant="blog">
      <article className="mb-16 flex max-w-[680px] flex-col gap-6 pt-12 md:mb-24 md:pt-[72px]">
        <Link href="/blog" className="text-sm font-medium text-coal no-underline">
          {blog.back}
        </Link>
        <header className="flex flex-col gap-4 border-b border-coal pb-8">
          <time dateTime={post.meta.date} className="text-sm text-stone">
            {formatDate(post.meta.date)}
          </time>
          <h1 className="m-0 font-serif text-[44px] font-normal leading-none tracking-[-0.02em] md:text-[64px]">
            {post.meta.title}
          </h1>
          {post.meta.description && (
            <p className="m-0 text-[17px] leading-[1.6] text-copy md:text-[19px]">{post.meta.description}</p>
          )}
        </header>
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </Shell>
  );
}
