import { newsletter } from "@/content/site";
import NewsletterForm from "./NewsletterForm";

export default function Newsletter() {
  return (
    <section
      aria-label={newsletter.label}
      className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-x-12 gap-y-6 px-4 pb-6 pt-16 md:px-6 md:pt-[72px]"
    >
      <div className="flex flex-[1_1_380px] flex-col gap-[10px]">
        <h2 className="m-0 font-serif text-[32px] font-normal leading-[1.1] md:text-[40px]">
          {newsletter.title}
        </h2>
        <p className="m-0 max-w-[460px] text-[17px] leading-[1.6] text-copy">{newsletter.sub}</p>
      </div>
      <NewsletterForm
        text={{
          placeholder: newsletter.placeholder,
          inputLabel: newsletter.inputLabel,
          button: newsletter.button,
          success: newsletter.success,
          error: newsletter.error,
        }}
      />
    </section>
  );
}
