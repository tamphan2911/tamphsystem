import Link from "next/link";
import type { ReactNode } from "react";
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
import { LearnThemeToggle } from "./LearnThemeToggle";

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

export function LearnHeader({ accountMenu }: { accountMenu?: ReactNode }) {
  return (
    <header className="sticky top-0 z-50 px-4 pt-[9px] sm:px-6 lg:px-10">
      <nav
        aria-label="Learning Hub"
        className="mx-auto flex h-[58px] w-full max-w-[1360px] items-center justify-between gap-2 rounded-2xl border border-learn-border bg-learn-panel/95 px-3 text-[15px] leading-5 shadow-[var(--learn-shadow)] backdrop-blur-xl sm:gap-3 sm:px-4"
      >
        <Link
          href="/"
          className="learn-action flex min-w-0 items-center gap-2 hover:text-learn-accent"
        >
          <span className="flex size-7 flex-none items-center justify-center rounded-lg border border-learn-border bg-learn-raised text-learn-accent">
            <Workflow aria-hidden="true" className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-semibold sm:text-[15px]">
            Learning Hub
          </span>
        </Link>

        <div className="hidden items-center gap-6 text-learn-muted lg:flex">
          {menus.map(({ label, wide, items }) => (
            <LearnMenuDropdown key={label} label={label} wide={wide}>
              {items.map(({ title, icon: Icon, description, href }) => (
                <li key={title}>
                  <Link
                    href={href ?? "/courses"}
                    className="learn-action learn-menu-item flex min-h-[44px] items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left hover:border-learn-border hover:text-learn-text"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 flex-none" />
                    <span>
                      <span className="block">{title}</span>
                      {description && (
                        <span className="mt-0.5 block text-[12px] leading-4 text-learn-muted">
                          {description}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </LearnMenuDropdown>
          ))}
          <Link
            href="/courses"
            className="learn-action hover:text-learn-accent"
          >
            Courses
          </Link>
          <Link
            href="/profile"
            className="learn-action hover:text-learn-accent"
          >
            Profile
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/courses"
            aria-label="Course catalog"
            className="learn-action inline-flex h-8 items-center gap-2 rounded-lg border border-learn-border bg-learn-raised px-2 font-medium hover:bg-learn-hover hover:text-learn-accent sm:px-3"
          >
            <Star aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Catalog</span>
          </Link>
          <LearnThemeToggle />
          {accountMenu ?? (
            <>
              <Link
                href="/login"
                className="learn-action hidden font-medium text-learn-muted hover:text-learn-accent sm:block"
              >
                Sign in
              </Link>
              <Link
                href="/login"
                className="learn-action learn-primary inline-flex h-8 items-center whitespace-nowrap rounded-lg px-2.5 text-[13px] font-semibold sm:px-4 sm:text-[15px]"
              >
                <span className="sm:hidden">Sign in</span>
                <span className="hidden sm:inline">Get Started</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
