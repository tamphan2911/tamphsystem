"use client";

import { BookOpen, ClipboardCheck, UsersRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLearnTranslator } from "./LearnLanguageToggle";

const links = [
  { href: "/manage", label: "Courses", icon: BookOpen },
  { href: "/manage/students", label: "Students", icon: UsersRound },
  { href: "/manage/grading", label: "Grading queue", icon: ClipboardCheck },
] as const;

export function AdminNav() {
  const t = useLearnTranslator();
  const path = usePathname().replace(/^\/learn(?=\/manage)/, "");
  const active = path.startsWith("/manage/grading")
    ? "/manage/grading"
    : path.startsWith("/manage/students")
      ? "/manage/students"
      : "/manage";
  return (
    <nav aria-label={t("Administration")} className="lg:sticky lg:top-24">
      <p className="mb-3 border-b border-learn-border pb-3 text-sm font-semibold">
        {t("Administration")}
      </p>
      <ul className="flex flex-wrap gap-1.5 lg:grid">
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href} className="min-w-0">
            <Link
              href={href}
              aria-current={active === href ? "page" : undefined}
              className={`learn-action flex min-h-10 items-center gap-2.5 rounded-md border px-2.5 py-1.5 text-sm transition-colors ${active === href ? "border-learn-border bg-learn-raised font-semibold text-learn-text" : "border-transparent text-learn-muted hover:bg-learn-hover hover:text-learn-text"}`}
            >
              <Icon
                className={`size-4 shrink-0 ${active === href ? "text-learn-accent" : ""}`}
                aria-hidden="true"
              />
              <span>{t(label)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
