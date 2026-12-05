import Link from "next/link";
import type { ReactNode } from "react";
import { Menu, Star, Workflow } from "lucide-react";
import { LearnMenuDropdown } from "./LearnMenuDropdown";
import { LearnStickyHeader } from "./LearnStickyHeader";
import { LearnThemeToggle } from "./LearnThemeToggle";
import { learnMenus } from "../lib/navigation";

function MenuLinks({ items }: { items: (typeof learnMenus)[number]["items"] }) {
  return items.map(({ title, slug, icon: Icon, description }) => (
    <li key={slug}>
      <Link
        href={`/coming-soon/${slug}`}
        className="learn-action learn-menu-item flex min-h-[44px] items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left text-learn-text hover:border-learn-border"
      >
        <Icon
          aria-hidden="true"
          className="size-4 shrink-0 text-learn-accent"
        />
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
  ));
}

export function LearnHeader({ accountMenu }: { accountMenu?: ReactNode }) {
  return (
    <LearnStickyHeader>
      <nav
        aria-label="Learning Hub"
        className="learn-header-nav relative mx-auto flex h-[58px] w-full max-w-[1360px] items-center justify-between gap-2 rounded-2xl border border-learn-border px-3 text-[15px] leading-5 sm:gap-3 sm:px-4"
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
          {learnMenus.map(({ label, wide, items }) => (
            <LearnMenuDropdown key={label} label={label} wide={wide}>
              <MenuLinks items={items} />
            </LearnMenuDropdown>
          ))}
          <Link
            href="/courses"
            className="learn-action hover:text-learn-accent"
          >
            Courses
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <LearnMenuDropdown
            label="Open site menu"
            placement="mobile"
            trigger={<Menu aria-hidden="true" className="size-4" />}
          >
            <li>
              <Link
                href="/courses"
                className="learn-action flex min-h-10 items-center rounded-lg px-3 py-2 font-medium hover:bg-learn-hover"
              >
                Courses
              </Link>
            </li>
            {learnMenus.map(({ label, items }) => (
              <li key={label}>
                <details className="group">
                  <summary className="learn-action block list-none rounded-lg px-3 py-2 font-medium hover:bg-learn-hover">
                    {label}
                    <span
                      aria-hidden="true"
                      className="float-right text-learn-muted group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ul className="ml-2 border-l border-learn-border pl-1">
                    <MenuLinks items={items} />
                  </ul>
                </details>
              </li>
            ))}
            {!accountMenu && (
              <li>
                <Link href="/login" className="learn-action flex min-h-10 items-center rounded-lg px-3 py-2 font-medium hover:bg-learn-hover">
                  Sign in
                </Link>
              </li>
            )}
          </LearnMenuDropdown>
          <Link
            href="/courses"
            aria-label="Course catalog"
            className="learn-action hidden h-8 items-center gap-2 rounded-lg border border-learn-border bg-learn-raised px-3 font-medium hover:bg-learn-hover hover:text-learn-accent sm:inline-flex"
          >
            <Star aria-hidden="true" className="h-4 w-4" />
            Catalog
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
                href="/register"
                className="learn-action learn-primary inline-flex h-8 items-center whitespace-nowrap rounded-lg px-2.5 text-[13px] font-semibold sm:px-4 sm:text-[15px]"
              >
                <span className="sm:hidden">Register</span>
                <span className="hidden sm:inline">Get Started</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </LearnStickyHeader>
  );
}
