import Link from "next/link";
import { footer, links } from "@/content/site";

// The first link points to the other main page: "My story" on the homepage, "Home" elsewhere.
export default function SiteFooter({ firstLink }: { firstLink: "story" | "home" }) {
  const item = "font-medium text-coal no-underline";
  return (
    <footer className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-6 text-sm text-stone md:px-6">
      <span>{footer.copyright}</span>
      <span className="flex flex-wrap gap-x-6 gap-y-2">
        {firstLink === "story" ? (
          <Link href="/my-story" className={item}>
            {footer.storyLink}
          </Link>
        ) : (
          <Link href="/" className={item}>
            {footer.homeLink}
          </Link>
        )}
        <a href={links.linkedin} target="_blank" rel="noopener" className={item}>
          {footer.linkedin}
        </a>
        <a href={links.instagram} target="_blank" rel="noopener" className={item}>
          {footer.instagram}
        </a>
        <a href={links.email} className={item}>
          {footer.email}
        </a>
      </span>
    </footer>
  );
}
