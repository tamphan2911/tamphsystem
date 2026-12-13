import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  ListChecks,
} from "lucide-react";
import { LessonMarkdown } from "./LessonMarkdown";
import { openingOrientation, sectionOverview } from "../lib/sectionOverview";
import type { LearnLanguage } from "../lib/language";

export function SectionOverview({
  overview,
  title,
  base,
  language,
  orientation,
}: {
  overview: NonNullable<ReturnType<typeof sectionOverview>>;
  title: string;
  base: string;
  language: LearnLanguage;
  orientation: ReturnType<typeof openingOrientation>["highlights"];
}) {
  const vi = language === "vi";
  const groups = [
    [
      BookOpen,
      vi ? "Kiến thức trọng tâm" : "Core topics",
      overview.foundations,
      5,
    ],
    [FlaskConical, vi ? "Vận dụng" : "Application", overview.practice, 2],
    [
      ClipboardCheck,
      vi ? "Tự kiểm tra và ôn tập" : "Practice and review",
      overview.review,
      2,
    ],
    [
      ListChecks,
      vi ? "Đọc và khám phá thêm" : "Optional lessons",
      overview.optional,
      2,
    ],
  ] as const;

  return (
    <section
      aria-labelledby="section-overview"
      className="min-w-0 rounded-lg border border-learn-border bg-learn-panel"
    >
      <div className="border-b border-learn-border px-4 py-4 sm:px-5">
        <h2 id="section-overview" className="text-[18px] font-semibold">
          {vi ? "Tổng quan phần học" : "Section overview"}
        </h2>
        <p className="mt-1 text-[14px] text-learn-muted">{title}</p>
      </div>
      {orientation.length > 0 && (
        <div className="grid gap-x-5 gap-y-3 border-b border-learn-border px-4 py-4 sm:px-5 md:grid-cols-2">
          {orientation.map(({ heading, text }, i) => (
            <div
              key={heading}
              className={
                orientation.length % 2 === 1 && i === orientation.length - 1
                  ? "min-w-0 md:col-span-2"
                  : "min-w-0"
              }
            >
              <h3 className="mb-1 text-[14px] font-semibold">{heading}</h3>
              <div className="learn-reading text-[14px] [overflow-wrap:anywhere]">
                <LessonMarkdown language={language}>{text}</LessonMarkdown>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="grid min-w-0 divide-y divide-learn-border md:grid-cols-2 md:divide-y-0">
        {groups.map(([Icon, name, items, limit]) => {
          if (!items.length) return null;
          const render = (links: typeof items) =>
            links.map((item) => (
              <li key={item.id} className="min-w-0">
                <Link
                  href={base + "/" + item.id}
                  className="learn-action block min-w-0 rounded-sm py-1 text-[14px] leading-5 text-learn-muted hover:text-learn-accent hover:underline [overflow-wrap:anywhere]"
                >
                  {vi ? item.titleVi || item.title : item.title}
                </Link>
              </li>
            ));
          return (
            <div
              key={name}
              className="min-w-0 px-4 py-3 sm:px-5 md:border-b md:border-learn-border"
            >
              <h3 className="flex items-center gap-2 text-[14px] font-semibold">
                <Icon
                  size={16}
                  className="shrink-0 text-learn-accent"
                  aria-hidden="true"
                />
                {name}
              </h3>
              <ul className="mt-1 pl-6">{render(items.slice(0, limit))}</ul>
              {items.length > limit && (
                <details className="group ml-6">
                  <summary className="learn-action flex w-fit cursor-pointer list-none items-center gap-1 py-1 text-[13px] text-learn-accent [&::-webkit-details-marker]:hidden">
                    {vi
                      ? `Xem thêm ${items.length - limit} bài`
                      : `Show ${items.length - limit} more`}
                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                      className="group-open:rotate-180"
                    />
                  </summary>
                  <ul>{render(items.slice(limit))}</ul>
                </details>
              )}
            </div>
          );
        })}
      </div>
      {overview.introduction && (
        <Link
          href={base + "/" + overview.introduction.id}
          className="learn-action block w-fit px-4 py-3 text-[14px] font-medium text-learn-accent hover:underline sm:px-5"
        >
          {vi
            ? "Đọc bài giới thiệu của phần này"
            : "Read the section introduction"}
        </Link>
      )}
    </section>
  );
}
