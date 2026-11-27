import Link from "next/link";
import Logo from "@/components/Logo";
import { nav, site } from "@/content/site";
import { getRealPosts } from "@/lib/posts";
import ApplyLink from "./ApplyLink";

export default function SiteHeader() {
  // "Writing" only shows once at least one real (non-placeholder) post exists.
  const writing = nav.find((item) => item.href === "/blog");
  const showWriting = writing && getRealPosts().length > 0;
  return (
    <header className="sticky top-0 z-10 border-b border-hair bg-paper/[0.92] backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-4 py-[14px] md:px-6">
        <Link href="/" aria-label={`${site.name}, home`} className="block leading-none text-coal">
          <Logo width={54} />
        </Link>
        <div className="flex items-center gap-5">
          {showWriting && (
            <Link href={writing.href} className="text-sm font-medium text-coal no-underline">
              {writing.label}
            </Link>
          )}
          <ApplyLink size="header" />
        </div>
      </div>
    </header>
  );
}
