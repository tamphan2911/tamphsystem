import { Search } from "lucide-react";

export function HeroSearchBox({
  query,
  compact = false,
  view,
}: {
  query?: string;
  compact?: boolean;
  view?: "mine";
}) {
  return (
    <form action="/courses" role="search" className="relative w-full">
      {view && <input type="hidden" name="view" value={view} />}
      <input
        name="q"
        type="search"
        defaultValue={query}
        aria-label="Search courses by title or topic"
        placeholder="Search courses or topics"
        className={`learn-input block w-full rounded-lg pl-4 pr-16 text-[16px] ${compact ? "h-12" : "h-16 shadow-[var(--learn-shadow)] sm:h-[72px] sm:pl-6 sm:text-[20px]"}`}
      />
      <button
        type="submit"
        aria-label="Search courses"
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
