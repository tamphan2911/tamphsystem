import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Menu, Star, Workflow } from "lucide-react";
import { LearnMenuDropdown } from "./LearnMenuDropdown";
import { LearnStickyHeader } from "./LearnStickyHeader";
import { LearnThemeToggle } from "./LearnThemeToggle";
import { LearnLanguageToggle } from "./LearnLanguageToggle";
import { learnMenus } from "../lib/navigation";

function MenuLinks({
  items,
  t,
}: {
  items: (typeof learnMenus)[number]["items"];
  t: ReturnType<typeof translator>;
}) {
  return items.map(({ title, slug, href, icon: Icon, description }) => (
    <li key={slug}>
      <Link
        href={href ?? `/coming-soon/${slug}`}
        className="learn-action learn-menu-item flex min-h-[44px] items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-left text-learn-text hover:border-learn-border"
      >
        <Icon
          aria-hidden="true"
          className="size-4 shrink-0 text-learn-accent"
        />
        <span>
          <span className="block">{t(title)}</span>
          {description && (
            <span className="mt-0.5 block text-[12px] leading-4 text-learn-muted">
              {t(description)}
            </span>
          )}
        </span>
      </Link>
    </li>
  ));
}

function MenuIndexLink({ href, label }: { href: string; label: string }) {
  return (
    <li className="col-span-full border-t border-learn-border pt-1.5">
      <Link
        href={href}
        className="learn-action flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-2 text-learn-accent hover:bg-learn-hover"
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
      </Link>
    </li>
  );
}

export async function LearnHeader({
  accountMenu,
}: {
  accountMenu?: ReactNode;
}) {
  const language = await getLearnLanguage();
  const t = translator(language);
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
          {learnMenus.map(({ label, wide, items, indexHref }) => (
            <LearnMenuDropdown key={label} label={t(label)} wide={wide}>
              <MenuLinks items={items} t={t} />
              {indexHref && (
                <MenuIndexLink href={indexHref} label={t("All use cases")} />
              )}
            </LearnMenuDropdown>
          ))}
          <Link
            href="/courses"
            className="learn-action hover:text-learn-accent"
          >
            {t("Courses") + " "}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <LearnMenuDropdown
            label={t("Open site menu")}
            placement="mobile"
            trigger={<Menu aria-hidden="true" className="size-4" />}
          >
            <li>
              <Link
                href="/courses"
                className="learn-action flex min-h-10 items-center rounded-lg px-3 py-2 font-medium hover:bg-learn-hover"
              >
                {t("Courses") + " "}
              </Link>
            </li>
            {learnMenus.map(({ label, items, indexHref }) => (
              <li key={label}>
                <details className="group">
                  <summary className="learn-action block list-none rounded-lg px-3 py-2 font-medium hover:bg-learn-hover">
                    {t(label)}
                    <span
                      aria-hidden="true"
                      className="float-right text-learn-muted group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ul className="ml-2 border-l border-learn-border pl-1">
                    <MenuLinks items={items} t={t} />
                    {indexHref && (
                      <MenuIndexLink
                        href={indexHref}
                        label={t("All use cases")}
                      />
                    )}
                  </ul>
                </details>
              </li>
            ))}
            {!accountMenu && (
              <li>
                <Link
                  href="/login"
                  className="learn-action flex min-h-10 items-center rounded-lg px-3 py-2 font-medium hover:bg-learn-hover"
                >
                  {t("Sign in") + " "}
                </Link>
              </li>
            )}
          </LearnMenuDropdown>
          <Link
            href="/courses"
            aria-label={t("Course catalog")}
            className="learn-action hidden h-8 items-center gap-2 rounded-lg border border-learn-border bg-learn-raised px-3 font-medium hover:bg-learn-hover hover:text-learn-accent sm:inline-flex"
          >
            <Star aria-hidden="true" className="h-4 w-4" />
            {t("Catalog") + " "}
          </Link>
          <LearnThemeToggle />
          <LearnLanguageToggle language={language} />
          {accountMenu ?? (
            <>
              <Link
                href="/login"
                className="learn-action hidden font-medium text-learn-muted hover:text-learn-accent sm:block"
              >
                {t("Sign in") + " "}
              </Link>
              <Link
                href="/register"
                className="learn-action learn-primary inline-flex h-8 items-center whitespace-nowrap rounded-lg px-2.5 text-[13px] font-semibold sm:px-4 sm:text-[15px]"
              >
                <span className="sm:hidden">{t("Register")}</span>
                <span className="hidden sm:inline">{t("Get Started")}</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </LearnStickyHeader>
  );
}
