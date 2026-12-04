import { Search } from "lucide-react";

export function HeroSearchBox() {
  return (
    <form action="/courses" role="search" className="relative w-full">
      <input
        name="q"
        type="search"
        aria-label="Search courses by title or topic"
        placeholder="Search courses or topics"
        className="block h-16 w-full rounded-lg border border-[#5a4050] bg-[#4a2d3f]/85 pl-4 pr-16 text-[16px] text-white shadow-2xl shadow-black/25 outline-none transition duration-200 placeholder:text-[#b5a9b4] focus:border-[#d39278] focus:ring-4 focus:ring-[#ff8a3d]/15 sm:h-[72px] sm:pl-6 sm:text-[20px]"
      />
      <button
        type="submit"
        aria-label="Search courses"
        className="absolute inset-y-0 right-0 flex w-14 cursor-pointer items-center justify-center rounded-r-lg text-[#c9bec8] transition hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d39278] sm:w-16"
      >
        <Search aria-hidden="true" className="h-6 w-6 sm:h-7 sm:w-7" />
      </button>
    </form>
  );
}
