import SubPage, { PageIntro } from "@/components/SubPage";
import StoryExplorer from "@/components/StoryExplorer";
import { story } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("My story", story.intro, "/my-story");

export default function MyStory() {
  return (
    <SubPage current="/my-story">
      <PageIntro eyebrow={story.eyebrow} title={story.title} intro={story.intro} />
      <div className="flex flex-col gap-4">
        {story.about.map((text) => (
          <p key={text} className="m-0 text-[17px] leading-[1.55] text-body md:max-w-[640px] md:text-xl">
            {text}
          </p>
        ))}
      </div>
      <StoryExplorer />
    </SubPage>
  );
}
