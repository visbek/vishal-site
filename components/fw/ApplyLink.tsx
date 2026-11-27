import { walks } from "@/content/site";

// Every "Tell me what's stuck" button goes to the Google Form in walks.applyUrl.
const sizes = {
  header: "min-h-10 px-5 text-sm bg-coal text-paper hover:text-paper",
  hero: "min-h-14 px-8 text-base bg-red text-white hover:text-white",
  band: "min-h-[58px] px-9 text-[17px] bg-red text-white hover:text-white",
};

export default function ApplyLink({ size }: { size: keyof typeof sizes }) {
  return (
    <a
      href={walks.applyUrl}
      target="_blank"
      rel="noopener"
      className={`flex shrink-0 items-center rounded-full font-semibold no-underline transition-transform hover:-translate-y-px ${sizes[size]}`}
    >
      {walks.applyButton}
    </a>
  );
}
