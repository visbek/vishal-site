import Shell from "@/components/fw/Shell";
import Photo, { Gallery } from "@/components/fw/Photo";
import { RouteLine, RouteStop, Prose, Pull, Tag } from "@/components/fw/Route";
import { myStory } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(myStory.metaTitle, myStory.metaDescription, "/my-story");

export default function MyStory() {
  const { hero, sections } = myStory;
  return (
    <Shell variant="story">
      <section
        aria-label="Intro"
        className="flex flex-wrap items-center gap-12 border-b border-coal pb-12 pt-12 md:pb-16 md:pt-[72px]"
      >
        <div className="flex flex-[1_1_480px] flex-col gap-6">
          <Tag tone="stone">{hero.tag}</Tag>
          <h1 className="m-0 font-serif text-[52px] font-normal leading-none tracking-[-0.02em] sm:text-[68px] lg:text-[84px]">
            {hero.titleStart}
            <em className="italic text-red">{hero.titleEm}</em>
          </h1>
          <p className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-copy md:text-[19px]">{hero.sub}</p>
        </div>
        <div className="mx-auto w-full max-w-[340px] flex-[0_1_340px]">
          <Photo photo={hero.photo} rowWidth={340} preload />
        </div>
        <Photo photo={{ ...hero.wide, flex: "1 1 100%" }} rowWidth={992} />
      </section>

      <RouteLine>
        {sections.map((s) => (
          <RouteStop
            key={s.label}
            label={s.label}
            tag={s.tag}
            title={s.title}
            titleSize="md"
            gap="md"
            last={s.last}
            filledDot={s.last}
          >
            {s.paragraphs.length > 0 && (
              <Prose>
                {s.paragraphs.map((p, i) =>
                  typeof p === "string" ? (
                    <p key={i} className="m-0">
                      {p}
                    </p>
                  ) : (
                    <p key={i} className="m-0">
                      {p.before}
                      <a
                        href={p.link.href}
                        rel="noopener"
                        className="text-coal underline decoration-red underline-offset-4"
                      >
                        {p.link.text}
                      </a>
                      {p.after}
                    </p>
                  ),
                )}
                {s.pull && <Pull>{s.pull}</Pull>}
              </Prose>
            )}

            {s.failures && (
              <ul className="m-0 mt-[6px] flex max-w-[640px] list-none flex-col p-0">
                {s.failures.map((f, i) => (
                  <li
                    key={f.name}
                    className={`flex flex-col gap-[6px] border-t py-[22px] ${
                      i === 0 ? "border-coal" : "border-hair"
                    } ${i === s.failures!.length - 1 ? "border-b border-b-hair" : ""}`}
                  >
                    <span className="font-serif text-[28px] leading-[1.1] md:text-[30px]">{f.name}</span>
                    <span className="text-[17px] leading-[1.6] text-copy">{f.text}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.afterList && <Pull className="max-w-[600px]">{s.afterList}</Pull>}

            {s.galleries?.map((g, i) => (
              <Gallery
                key={i}
                photos={g.photos}
                maxWidth={g.maxWidth}
                gap={s.label === "Jivit" ? "gap-x-3 gap-y-4" : "gap-3"}
              />
            ))}
          </RouteStop>
        ))}
      </RouteLine>
    </Shell>
  );
}
