import Link from "next/link";
import {
  BookOpen,
  Bot,
  Boxes,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  FileText,
  GraduationCap,
  LibraryBig,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { LearnMenuDropdown } from "./LearnMenuDropdown";

const menus: {
  label: string;
  wide?: boolean;
  items: {
    title: string;
    icon: LucideIcon;
    description?: string;
    href?: string;
  }[];
}[] = [
  {
    label: "Product",
    items: [
      {
        title: "Course overview",
        icon: Boxes,
        description: "Browse learning paths without signing in",
      },
      {
        title: "Catalog",
        icon: LibraryBig,
        description: "Search practical courses and inspect modules",
      },
      {
        title: "Practice sessions",
        icon: Workflow,
        description: "Lessons, coding exercises, and quizzes",
      },
      {
        title: "AI learning",
        icon: Sparkles,
        description: "Guided academic and technical workflows",
        href: "/courses?q=AI",
      },
    ],
  },
  {
    label: "Use cases",
    wide: true,
    items: [
      {
        title: "Data analysis",
        icon: Database,
        href: "/courses?q=Data%20analysis",
      },
      {
        title: "Research writing",
        icon: FileText,
        href: "/courses?q=Research",
      },
      { title: "Python practice", icon: Code2, href: "/courses?q=Python" },
      { title: "Academic AI", icon: Bot, href: "/courses?q=AI" },
      { title: "Finance modeling", icon: Braces, href: "/courses?q=Finance" },
      { title: "Course previews", icon: Search },
      { title: "Progress tracking", icon: CheckCircle2, href: "/profile" },
      { title: "Learner support", icon: ShieldCheck },
    ],
  },
  {
    label: "Docs",
    items: [
      { title: "How Learn works", icon: BookOpen },
      { title: "Course guide", icon: GraduationCap },
      { title: "Release notes", icon: Zap },
      { title: "Support", icon: MessageSquareText },
    ],
  },
];

export function LearnHeader({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <header className="sticky top-0 z-50 px-4 pt-[9px] sm:px-6 lg:px-10">
      <nav
        aria-label="Learn"
        className="mx-auto flex h-[58px] w-full max-w-[1360px] items-center justify-between gap-2 rounded-2xl border border-[#3a3345] bg-[#111019]/90 px-3 text-[15px] leading-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:gap-3 sm:px-4"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg border border-[#51495d] bg-[#1f1a2a] text-[#ff8a3d]">
            <Workflow aria-hidden="true" className="h-4 w-4" />
          </span>
          <span className="font-semibold">Tamph Learn</span>
        </Link>

        <div className="hidden items-center gap-6 text-[#c7c0cf] lg:flex">
          {menus.map(({ label, wide, items }) => (
            <LearnMenuDropdown key={label} label={label} wide={wide}>
              {items.map(({ title, icon: Icon, description, href }) => (
                <li key={title}>
                  <Link
                    href={href ?? "/courses"}
                    className="group/item flex min-h-[44px] items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left transition duration-200 hover:border-[#5a4050] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,70,76,0.16))] hover:text-white focus-visible:text-white"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 flex-none text-[#d8d2df] group-hover/item:text-white"
                    />
                    <span>
                      <span className="block">{title}</span>
                      {description && (
                        <span className="mt-0.5 block text-[12px] leading-4 text-[#aaa4b5]">
                          {description}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </LearnMenuDropdown>
          ))}
          <Link href="/courses" className="hover:text-white">
            Courses
          </Link>
          <Link href="/profile" className="hover:text-white">
            Profile
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/courses"
            aria-label="Course catalog"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-[#575063] bg-[#312c3b] px-2 font-medium text-white hover:bg-[#40394d] sm:px-3"
          >
            <Star aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Catalog</span>
          </Link>
          {!signedIn && (
            <Link
              href="/login"
              className="hidden font-medium text-[#d7d1df] hover:text-white sm:block"
            >
              Sign in
            </Link>
          )}
          <Link
            href={signedIn ? "/profile" : "/login"}
            className="inline-flex h-8 items-center whitespace-nowrap rounded-lg bg-linear-to-r from-[#ff8a3d] to-[#ff3f2e] px-2.5 text-[13px] font-semibold text-white shadow-lg shadow-[#ff8a3d]/20 hover:-translate-y-0.5 sm:px-4 sm:text-[15px]"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
