import type { ReactNode } from "react";

// The dashed red "route" line that runs down the page, with a dot at each stop.
export function RouteLine({ children }: { children: ReactNode }) {
  return (
    <div className="relative pb-6 pl-10 pt-12 md:pl-[72px] md:pt-[72px]">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[11px] top-0 border-l-2 border-dashed border-red opacity-55 md:left-[19px]"
      />
      {children}
    </div>
  );
}

export function Tag({ children, tone = "red" }: { children: ReactNode; tone?: "red" | "stone" }) {
  return (
    <p
      className={`m-0 text-[13px] font-medium tracking-[0.14em] ${tone === "red" ? "text-red" : "text-stone"}`}
    >
      {children}
    </p>
  );
}

export function RouteStop({
  label,
  tag,
  title,
  children,
  id,
  last = false,
  filledDot = false,
  titleSize = "lg",
  gap = "lg",
}: {
  label: string;
  tag: string;
  title: string;
  children: ReactNode;
  id?: string;
  last?: boolean;
  filledDot?: boolean;
  titleSize?: "lg" | "md";
  gap?: "lg" | "md";
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative flex flex-col ${gap === "lg" ? "gap-[22px]" : "gap-5"} ${
        last ? "pb-6" : "pb-16 md:pb-[88px]"
      } scroll-mt-20`}
    >
      <span
        aria-hidden="true"
        className={`absolute -left-[38px] top-[6px] h-5 w-5 rounded-full border-2 border-red md:-left-[65px] md:h-[26px] md:w-[26px] ${
          filledDot ? "bg-red" : "bg-paper"
        }`}
      />
      <Tag>{tag}</Tag>
      <h2
        className={`m-0 max-w-[680px] font-serif font-normal leading-[1.05] tracking-[-0.015em] ${
          titleSize === "lg" ? "text-[38px] md:text-[52px]" : "text-[36px] md:text-[48px]"
        }`}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-[600px] flex-col gap-[18px] text-[17px] leading-[1.7] text-copy md:text-lg">
      {children}
    </div>
  );
}

export function Pull({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`m-0 font-serif text-2xl leading-[1.3] text-coal md:text-[28px] ${className}`}>
      {children}
    </p>
  );
}
