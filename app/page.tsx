import Link from "next/link";
import Shell from "@/components/fw/Shell";
import ApplyLink from "@/components/fw/ApplyLink";
import Photo, { Gallery } from "@/components/fw/Photo";
import { RouteLine, RouteStop, Prose, Pull, Tag } from "@/components/fw/Route";
import { walks } from "@/content/site";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata;

// Borders between the four numbers: stacked on phones, 2×2 on tablets, one row on desktop.
const statBorders = [
  "lg:pr-6",
  "border-t border-hair sm:border-t-0 sm:border-l sm:pl-6 lg:px-6",
  "border-t border-hair lg:border-t-0 lg:border-l lg:px-6",
  "border-t border-hair sm:border-l sm:pl-6 lg:border-t-0 lg:pl-6",
];

export default function Home() {
  const { hero, problem, who, behind, how, plan, price, forWho } = walks;
  return (
    <Shell variant="home">
      <section aria-label="Intro" className="flex flex-wrap items-center gap-12 pb-12 pt-12 md:pb-16 md:pt-[72px]">
        <div className="flex flex-[1_1_480px] flex-col gap-[26px]">
          <Tag tone="stone">{hero.tag}</Tag>
          <h1 className="m-0 font-serif text-[48px] font-normal leading-none tracking-[-0.02em] sm:text-[60px] lg:text-[76px]">
            {hero.titleStart}
            <em className="italic text-red">{hero.titleEm}</em>
            {hero.titleEnd}
          </h1>
          <p className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-copy md:text-[19px]">{hero.sub}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-[14px]">
            <ApplyLink size="hero" />
            <span className="max-w-[260px] text-sm leading-[1.5] text-stone">{hero.note}</span>
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[380px] flex-[0_1_380px] flex-col gap-[10px]">
          <Photo photo={hero.photo} rowWidth={380} preload />
          <span className="text-[13px] text-stone">{hero.photoCaption}</span>
        </div>
      </section>

      <section
        aria-label={walks.statsLabel}
        className="grid grid-cols-1 border-b border-t border-b-hair border-t-coal sm:grid-cols-2 lg:grid-cols-4"
      >
        {walks.stats.map((s, i) => (
          <div key={s.value} className={`flex flex-col gap-2 py-6 md:py-7 ${statBorders[i]}`}>
            <span className="font-serif text-[38px] leading-none md:text-[44px]">{s.value}</span>
            <span className="text-sm leading-[1.5] text-copy">{s.label}</span>
          </div>
        ))}
      </section>

      <RouteLine>
        <RouteStop label={problem.label} tag={problem.tag} title={problem.title}>
          <Prose>
            {problem.paragraphs.map((p) => (
              <p key={p} className="m-0">
                {p}
              </p>
            ))}
            <Pull>{problem.pull}</Pull>
          </Prose>
        </RouteStop>

        <RouteStop label={who.label} tag={who.tag} title={who.title}>
          <Prose>
            {who.paragraphs.map((p) => (
              <p key={p} className="m-0">
                {p}
              </p>
            ))}
          </Prose>
          <figure className="m-0 flex w-full max-w-[340px] flex-col gap-[10px]">
            <video
              controls
              playsInline
              preload="none"
              poster={who.video.poster}
              src={who.video.src}
              width={720}
              height={1280}
              className="block aspect-[9/16] h-auto w-full rounded-[6px] bg-coal object-cover"
            />
            <figcaption className="text-sm leading-[1.5] text-stone">{who.video.caption}</figcaption>
          </figure>
          {who.quotes.map((q) => (
            <figure key={q.by} className="m-0 flex max-w-[600px] flex-col gap-[10px] border-l-[3px] border-coal pl-5">
              <blockquote
                className={`m-0 font-serif ${
                  q.size === "large"
                    ? "text-2xl leading-[1.3] md:text-[28px]"
                    : "text-[22px] leading-[1.35] md:text-2xl"
                }`}
              >
                {q.text}
              </blockquote>
              <figcaption className="text-sm text-stone">{q.by}</figcaption>
            </figure>
          ))}
          <div className="flex max-w-[640px] flex-col gap-3">
            <Tag tone="stone">{who.clientsTag}</Tag>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[17px] font-medium">
              {who.clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <Link
            href="/my-story"
            className="self-start text-base font-semibold text-coal underline decoration-red underline-offset-4"
          >
            {who.storyLink}
          </Link>
        </RouteStop>

        <RouteStop label={behind.label} tag={behind.tag} title={behind.title}>
          <p className="m-0 max-w-[600px] text-[17px] leading-[1.7] text-copy md:text-lg">{behind.intro}</p>
          <Gallery photos={behind.photos} maxWidth={760} />
        </RouteStop>

        <RouteStop id="how" label={how.label} tag={how.tag} title={how.title}>
          <p className="m-0 max-w-[600px] text-[17px] leading-[1.7] text-copy md:text-lg">{how.intro}</p>
          <ol className="m-0 mt-[10px] flex max-w-[640px] list-none flex-col p-0">
            {how.steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex gap-5 border-t border-hair py-[22px] ${i === how.steps.length - 1 ? "border-b" : ""}`}
              >
                <span aria-hidden="true" className="flex-[0_0_28px] font-serif text-[34px] leading-none text-red">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-[6px]">
                  <span className="text-lg font-semibold">{s.title}</span>
                  <span className="text-[17px] leading-[1.6] text-copy">{s.text}</span>
                </div>
              </li>
            ))}
          </ol>
        </RouteStop>

        <RouteStop label={plan.label} tag={plan.tag} title={plan.title}>
          <p className="m-0 max-w-[600px] text-[17px] leading-[1.7] text-copy md:text-lg">{plan.intro}</p>
          <ul className="m-0 mt-[6px] flex max-w-[560px] list-none flex-col p-0 text-[17px] md:text-lg">
            {plan.items.map((item, i) => (
              <li
                key={item}
                className={`flex gap-[14px] border-t border-hair py-[14px] ${i === plan.items.length - 1 ? "border-b" : ""}`}
              >
                <span aria-hidden="true" className="text-red">
                  —
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Pull>{plan.pull}</Pull>
        </RouteStop>

        <RouteStop label={price.label} tag={price.tag} title={price.title}>
          <div className="flex max-w-[560px] flex-col rounded-lg border border-coal bg-white">
            <div className="flex flex-col gap-3 px-5 py-[22px] text-base md:px-[26px] md:text-[17px]">
              {price.rows.map((r) => (
                <div key={r.item} className="flex justify-between gap-4">
                  <span>{r.item}</span>
                  <span className="text-right text-stone">{r.detail}</span>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-dashed border-sand px-5 py-5 md:px-[26px]">
              <span className="text-[15px] font-semibold tracking-[0.08em]">{price.totalLabel}</span>
              <span className="font-serif text-[40px] leading-none md:text-[44px]">{price.amount}</span>
            </div>
            <div className="rounded-b-[6px] bg-coal px-5 py-[14px] text-[15px] text-paper md:px-[26px]">
              {price.refund}
            </div>
          </div>
          <Prose>
            {price.paragraphs.map((p) => (
              <p key={p} className="m-0">
                {p}
              </p>
            ))}
          </Prose>
        </RouteStop>

        <RouteStop label={forWho.label} tag={forWho.tag} title={forWho.title} last>
          <Prose>
            {forWho.paragraphs.map((p) => (
              <p key={p} className="m-0">
                {p}
              </p>
            ))}
          </Prose>
        </RouteStop>
      </RouteLine>
    </Shell>
  );
}
