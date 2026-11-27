import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import { site, walks } from "@/content/site";
import { homeMetadata } from "@/lib/seo";

export const metadata = homeMetadata;

const filled = (v?: string) => typeof v === "string" && v.trim() !== "";
const isExternal = (href: string) => /^https?:\/\//.test(href);

// Goes to the booking link when one is set, otherwise to the contact block on this page.
function BookButton() {
  const href = filled(walks.bookingUrl) ? walks.bookingUrl.trim() : "#contact";
  const external = isExternal(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex min-h-[52px] items-center justify-center self-stretch rounded-[14px] bg-accent px-7 text-base font-bold text-white no-underline hover:text-white md:self-start"
    >
      {walks.bookButton}
    </a>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] md:text-[28px]">
      {children}
    </h2>
  );
}

export default function HomePage() {
  const proof = walks.proof.filter((p) => p.show);
  const showProof = proof.length > 0 || filled(walks.video);
  const showPrice = filled(walks.price) || filled(walks.guarantee);
  const hasPhoto = filled(walks.photo);

  return (
    <>
      <Header current="/" />
      <main className="mx-auto flex max-w-[1120px] flex-col gap-12 px-[18px] pb-8 pt-8 md:gap-16 md:px-5 md:pb-12 md:pt-16">
        {/* 1. Hero */}
        <section
          aria-label="Intro"
          className="flex flex-col gap-8 md:flex-row md:flex-wrap md:items-center md:gap-12"
        >
          <div className="flex flex-col gap-[18px] md:flex-[1_1_540px] md:gap-6">
            <span className="flex items-center gap-2 self-start rounded-full border border-line px-3 py-[6px] text-[11px] font-semibold tracking-[0.04em] text-muted md:text-xs md:font-medium">
              <span className="h-[7px] w-[7px] flex-none rounded-full bg-accent" />
              {walks.tag}
            </span>
            <h1 className="m-0 max-w-[760px] text-[38px] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[64px] md:leading-[0.98]">
              {walks.title}
            </h1>
            <p className="m-0 text-[17px] leading-[1.55] text-body md:max-w-[620px] md:text-xl">{walks.sub}</p>
            <div className="flex flex-col gap-3">
              <BookButton />
              <p className="m-0 text-sm text-muted">{walks.note}</p>
            </div>
          </div>
          {hasPhoto && (
            <div className="relative h-[360px] w-full overflow-hidden rounded-3xl bg-soft md:h-[380px] md:w-[320px] md:flex-[0_1_320px] md:rounded-[28px]">
              <Image
                src={walks.photo}
                alt={walks.photoAlt}
                fill
                priority
                sizes="(min-width: 768px) 320px, 100vw"
                className="object-cover object-center"
              />
            </div>
          )}
        </section>

        {/* 2. Proof strip */}
        <section aria-label={walks.statsLabel}>
          <ul className="m-0 grid list-none grid-cols-2 gap-[10px] p-0 md:grid-cols-4 md:gap-[14px]">
            {walks.stats.map((s) => (
              <li
                key={s.label}
                className="flex flex-col gap-1 rounded-[18px] border border-line bg-soft px-4 py-4 md:rounded-[22px] md:px-5 md:py-5"
              >
                <span className="text-[22px] font-extrabold leading-[1.1] tracking-[-0.02em] text-accent md:text-[28px]">
                  {s.value}
                </span>
                <span className="text-sm leading-[1.4] text-body">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Topics */}
        <section aria-label={walks.topicsHeading} className="flex flex-col gap-4">
          <SectionHeading>{walks.topicsHeading}</SectionHeading>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {walks.topics.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-[14px] py-[9px] text-sm font-medium md:px-4 md:py-[10px] md:text-[15px]"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Steps */}
        <section aria-label={walks.stepsHeading} className="flex flex-col gap-4">
          <SectionHeading>{walks.stepsHeading}</SectionHeading>
          <ol className="m-0 grid list-none gap-[10px] p-0 md:grid-cols-4 md:gap-[14px]">
            {walks.steps.map((step, i) => (
              <li
                key={step}
                className="flex flex-col gap-3 rounded-[22px] border border-line bg-white p-5 md:p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[15px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-base font-semibold leading-[1.45] md:text-[17px]">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 4b. What you get after (hidden if empty) */}
        {walks.roadmap.length > 0 && (
          <section
            aria-label={walks.roadmapHeading}
            className="flex flex-col gap-4 rounded-[22px] border border-line bg-soft px-5 py-6 md:rounded-[28px] md:px-8 md:py-8"
          >
            <SectionHeading>{walks.roadmapHeading}</SectionHeading>
            <ul className="m-0 flex list-none flex-col gap-3 p-0 md:grid md:grid-cols-2 md:gap-x-8">
              {walks.roadmap.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] leading-[1.5] md:text-base">
                  <span
                    aria-hidden="true"
                    className="mt-[1px] flex h-6 w-6 flex-none items-center justify-center rounded-full bg-good-bg text-[13px] font-bold text-good-fg"
                  >
                    ✓
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            {filled(walks.roadmapNote) && (
              <p className="m-0 text-[15px] leading-[1.55] text-body md:max-w-[760px] md:text-base">
                {walks.roadmapNote}
              </p>
            )}
          </section>
        )}

        {/* 5. What I won't do */}
        <section
          aria-label={walks.wontHeading}
          className="flex flex-col gap-3 rounded-[22px] border border-line bg-soft px-5 py-6 md:rounded-[28px] md:px-8 md:py-8"
        >
          <SectionHeading>{walks.wontHeading}</SectionHeading>
          <p className="m-0 text-[17px] leading-[1.55] text-body md:max-w-[760px] md:text-lg">{walks.wont}</p>
        </section>

        {/* 6. Who this is for / not for */}
        <section aria-label={walks.forHeading} className="grid gap-[10px] md:grid-cols-2 md:gap-[14px]">
          {[
            { heading: walks.forHeading, items: walks.forList, good: true },
            { heading: walks.notForHeading, items: walks.notForList, good: false },
          ].map((col) => (
            <div
              key={col.heading}
              className="flex flex-col gap-4 rounded-[22px] border border-line bg-white p-5 md:rounded-[28px] md:p-7"
            >
              <h2 className="m-0 text-xl font-extrabold tracking-[-0.02em] md:text-[24px]">{col.heading}</h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {col.items.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] leading-[1.5] md:text-base">
                    <span
                      aria-hidden="true"
                      className={`mt-[1px] flex h-6 w-6 flex-none items-center justify-center rounded-full text-[13px] font-bold ${
                        col.good ? "bg-good-bg text-good-fg" : "bg-bad-bg text-bad-fg"
                      }`}
                    >
                      {col.good ? "✓" : "×"}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* 7. What I've built */}
        <section aria-label={walks.builtHeading} className="flex flex-col gap-4">
          <SectionHeading>{walks.builtHeading}</SectionHeading>
          <ul className="m-0 grid list-none gap-[10px] p-0 md:grid-cols-2 md:gap-[14px]">
            {walks.built.map((b) => (
              <li key={b.name}>
                <Link
                  href="/my-story"
                  className="door flex h-full flex-col gap-1 rounded-[22px] border border-line bg-soft px-5 py-[18px] no-underline md:px-6 md:py-5"
                >
                  <span className="text-lg font-bold tracking-[-0.01em] md:text-xl">{b.name}</span>
                  <span className="text-[15px] leading-[1.5] text-body">{b.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/my-story" className="flex min-h-11 items-center self-start font-semibold text-accent">
            {walks.builtLink}
          </Link>
        </section>

        {/* 8. Work and proof (hidden until there is something to show) */}
        {showProof && (
          <section aria-label={walks.proofHeading} className="flex flex-col gap-4">
            <SectionHeading>{walks.proofHeading}</SectionHeading>
            {proof.length > 0 && (
              <ul className="m-0 grid list-none gap-[10px] p-0 md:grid-cols-2 md:gap-[14px]">
                {proof.map((p) => {
                  const body = (
                    <>
                      {filled(p.image) && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-soft">
                          <Image src={p.image!} alt={p.title} fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
                        </div>
                      )}
                      <span className="text-lg font-bold md:text-xl">{p.title}</span>
                      <span className="text-[15px] leading-[1.5] text-body">{p.line}</span>
                      {filled(p.quote) && (
                        <blockquote className="m-0 border-l-[3px] border-accent pl-3 text-[15px] italic leading-[1.5] text-body">
                          {p.quote}
                        </blockquote>
                      )}
                    </>
                  );
                  const card = "flex h-full flex-col gap-3 rounded-[22px] border border-line bg-white p-5 md:p-6";
                  return (
                    <li key={p.title}>
                      {filled(p.link) ? (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className={`res ${card} no-underline`}>
                          {body}
                        </a>
                      ) : (
                        <div className={card}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
            {filled(walks.video) && (
              <a
                href={walks.video}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center self-start font-semibold text-accent"
              >
                {walks.videoLabel}
              </a>
            )}
          </section>
        )}

        {/* 9. Safety and practical */}
        <section aria-label={walks.practicalHeading} className="flex flex-col gap-3">
          <SectionHeading>{walks.practicalHeading}</SectionHeading>
          <p className="m-0 text-[17px] leading-[1.55] text-body md:max-w-[760px] md:text-lg">{walks.practical}</p>
        </section>

        {/* 9b. Booking and cancellation (hidden if empty) */}
        {walks.policy.length > 0 && (
          <section aria-label={walks.policyHeading} className="flex flex-col gap-4">
            <SectionHeading>{walks.policyHeading}</SectionHeading>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {walks.policy.map((t) => (
                <li
                  key={t}
                  className="rounded-[14px] border border-line bg-white px-4 py-[14px] text-[15px] leading-[1.5] md:rounded-2xl md:px-[18px] md:py-4 md:text-base"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 10. Price and guarantee (hidden until filled in) */}
        {showPrice && (
          <section aria-label={walks.priceHeading} className="grid gap-[10px] md:grid-cols-2 md:gap-[14px]">
            {filled(walks.price) && (
              <div className="flex flex-col gap-2 rounded-[22px] border border-line bg-soft p-5 md:p-7">
                <h2 className="m-0 text-xl font-extrabold tracking-[-0.02em] md:text-[24px]">{walks.priceHeading}</h2>
                <p className="m-0 text-[17px] leading-[1.55] text-body">{walks.price}</p>
              </div>
            )}
            {filled(walks.guarantee) && (
              <div className="flex flex-col gap-2 rounded-[22px] border border-line bg-soft p-5 md:p-7">
                <h2 className="m-0 text-xl font-extrabold tracking-[-0.02em] md:text-[24px]">
                  {walks.guaranteeHeading}
                </h2>
                <p className="m-0 text-[17px] leading-[1.55] text-body">{walks.guarantee}</p>
              </div>
            )}
          </section>
        )}

        {/* 11. FAQ */}
        <section aria-label={walks.faqHeading} className="flex flex-col gap-4">
          <SectionHeading>{walks.faqHeading}</SectionHeading>
          <dl className="m-0 flex flex-col border-t border-line">
            {walks.faq.map((f) => (
              <div key={f.q} className="flex flex-col gap-1 border-b border-line py-4 md:flex-row md:gap-6 md:py-5">
                <dt className="text-base font-bold md:w-[280px] md:flex-none md:text-[17px]">{f.q}</dt>
                <dd className="m-0 text-[15px] leading-[1.5] text-body md:text-base">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 12. Final button */}
        <section aria-label={walks.bookButton} className="flex flex-col gap-3">
          <BookButton />
          <p className="m-0 text-sm text-muted">{walks.note}</p>
        </section>

        <div>
          <Contact variant="home" />
          <p className="m-0 mt-7 text-xs text-muted md:mt-6">{site.footer}</p>
        </div>
      </main>
    </>
  );
}
