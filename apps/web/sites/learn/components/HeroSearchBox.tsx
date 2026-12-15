import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import { Search } from "lucide-react";
import type { CourseLevel } from "@repo/db";

export async function HeroSearchBox({
  query,
  compact = false,
  view,
  level,
  layout, program, sort,
}: {
  query?: string;
  compact?: boolean;
  view?: "mine";
  level?: CourseLevel;
  layout?: "list";
  program?: string;
  sort?: string;
}) {
  const t = translator(await getLearnLanguage());
  return (
    <form action="/courses" role="search" className="relative w-full">
      {view && <input type="hidden" name="view" value={view} />}
      {level && <input type="hidden" name="level" value={level} />}
      {layout && <input type="hidden" name="layout" value={layout} />}
      {program && <input type="hidden" name="program" value={program} />}
      {sort && <input type="hidden" name="sort" value={sort} />}
      <input
        name="q"
        type="search"
        defaultValue={query}
        aria-label={t("Search courses by title, topic or program")}
        placeholder={t("Search courses or programs")}
        className={`learn-input block w-full rounded-lg pl-4 pr-16 text-[16px] ${compact ? "h-12" : "h-16 shadow-[var(--learn-shadow)] sm:h-[72px] sm:pl-6 sm:text-[20px]"}`}
      />
      <button
        type="submit"
        aria-label={t("Search courses")}
        className={`learn-action absolute inset-y-1 right-1 flex items-center justify-center rounded-md text-learn-muted hover:bg-learn-hover hover:text-learn-accent ${compact ? "w-10" : "w-12 sm:w-14"}`}
      >
        <Search
          aria-hidden="true"
          className={compact ? "size-5" : "size-6 sm:size-7"}
        />
      </button>
    </form>
  );
}
