import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import ApplyBand from "./ApplyBand";
import Newsletter from "./Newsletter";
import SiteFooter from "./SiteFooter";

// Header, page content, apply band, newsletter and footer, shared by the
// homepage, the story page and the blog.
export default function Shell({
  children,
  variant,
}: {
  children: ReactNode;
  variant: "home" | "story" | "blog";
}) {
  return (
    <div className="fw flex min-h-screen flex-col bg-paper text-coal">
      <SiteHeader />
      <main id="top" className="mx-auto flex w-full max-w-[1040px] flex-col px-4 md:px-6">
        {children}
      </main>
      <ApplyBand variant={variant === "home" ? "home" : "story"} />
      <Newsletter />
      <SiteFooter firstLink={variant === "home" ? "story" : "home"} />
    </div>
  );
}
