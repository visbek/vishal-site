import { applyBand } from "@/content/site";
import ApplyLink from "./ApplyLink";

// The black "Tell me what's stuck" band. The homepage version has a red dot and a bigger heading.
export default function ApplyBand({ variant = "home" }: { variant?: "home" | "story" }) {
  const home = variant === "home";
  return (
    <section id="apply" aria-label={applyBand.label} className="bg-coal text-paper">
      <div
        className={`mx-auto flex max-w-[1040px] flex-col items-start gap-6 px-4 md:px-6 ${
          home ? "py-16 md:py-24" : "py-16 md:py-[88px]"
        }`}
      >
        {home && <span aria-hidden="true" className="h-[26px] w-[26px] rounded-full bg-red" />}
        <h2
          className={`m-0 max-w-[760px] font-serif font-normal leading-none tracking-[-0.02em] ${
            home ? "text-[52px] md:text-[84px]" : "text-[48px] md:text-[72px]"
          }`}
        >
          {applyBand.title}
        </h2>
        <p className="m-0 max-w-[520px] text-[17px] leading-[1.6] text-sand md:text-[19px]">
          {applyBand.sub}
        </p>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-[14px]">
          <ApplyLink size="band" />
          <span className="max-w-[300px] text-sm leading-[1.5] text-dust">{applyBand.note}</span>
        </div>
      </div>
    </section>
  );
}
