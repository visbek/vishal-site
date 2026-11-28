import Link from "next/link";
import Shell from "@/components/fw/Shell";
import { blog } from "@/content/site";
import { getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(blog.metaTitle, blog.metaDescription, "/blog");

export default function Blog() {
  const posts = getPosts();
  return (
    <Shell variant="blog">
      <section aria-label={blog.title} className="flex flex-col gap-6 border-b border-coal pb-10 pt-12 md:pb-12 md:pt-[72px]">
        <h1 className="m-0 max-w-[760px] font-serif text-[52px] font-normal leading-none tracking-[-0.02em] md:text-[84px]">
          {blog.title}
        </h1>
      </section>
      <ul className="m-0 mb-16 flex max-w-[720px] list-none flex-col p-0 md:mb-24">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-hair">
            <Link href={`/blog/${p.slug}`} className="flex flex-col gap-2 py-7 no-underline">
              <time dateTime={p.date} className="text-sm text-stone">
                {formatDate(p.date)}
              </time>
              <span className="font-serif text-[30px] leading-[1.1] text-coal">{p.title}</span>
              {p.description && (
                <span className="text-[17px] leading-[1.6] text-copy">{p.description}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
