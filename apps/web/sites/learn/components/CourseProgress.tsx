import React from "react";
import { enrollmentDays, learnTimeZone } from "../lib/courseEnrollmentTime";
import { translator, type LearnLanguage } from "../lib/language";

export function CourseProgress({
  value,
  finishedAt,
  timeline,
  language,
}: {
  value: number;
  finishedAt: Date | null;
  timeline?: { enrolledAt: Date; now: Date };
  language: LearnLanguage;
}) {
  const t = translator(language);
  const percent = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className="min-w-0 space-y-3">
      <div>
        <div className="mb-2 flex items-center justify-between gap-2 text-[13px]">
          <span className="text-learn-muted">{t("Session progress")}</span>
          <span className="font-semibold tabular-nums text-learn-text">
            {percent}%
          </span>
        </div>
        <progress
          aria-label={t("Session progress")}
          value={percent}
          max={100}
          className="block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-learn-border [&::-moz-progress-bar]:bg-learn-accent [&::-webkit-progress-bar]:bg-learn-border [&::-webkit-progress-value]:bg-learn-accent"
        />
      </div>
      <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 text-[13px] leading-snug">
        <dt className="text-learn-muted">{t("Course status")}</dt>
        <dd className="text-right font-semibold">
          {t(finishedAt ? "Completed" : "Course in progress")}
        </dd>
        {timeline && (
          <EnrollmentTimeline
            {...timeline}
            finishedAt={finishedAt}
            language={language}
          />
        )}
      </dl>
    </div>
  );
}

function EnrollmentTimeline({
  enrolledAt,
  now,
  finishedAt,
  language,
}: {
  enrolledAt: Date;
  now: Date;
  finishedAt: Date | null;
  language: LearnLanguage;
}) {
  const t = translator(language);
  const locale = language === "vi" ? "vi-VN" : "en-GB";
  const date = new Intl.DateTimeFormat(locale, {
    timeZone: learnTimeZone,
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const duration = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "day",
    unitDisplay: "long",
  }).format(enrollmentDays(enrolledAt, finishedAt, now));

  return (
    <>
      <dt className="text-learn-muted">{t("Enrolled on")}</dt>
      <dd className="text-right font-medium">
        <time dateTime={enrolledAt.toISOString()}>
          {date.format(enrolledAt)}
        </time>
      </dd>
      <dt className="text-learn-muted">
        {t(finishedAt ? "Time to finish" : "Time since enrollment")}
      </dt>
      <dd className="text-right font-medium tabular-nums">{duration}</dd>
      {finishedAt && (
        <>
          <dt className="text-learn-muted">{t("Finished on")}</dt>
          <dd className="text-right font-medium">
            <time dateTime={finishedAt.toISOString()}>
              {date.format(finishedAt)}
            </time>
          </dd>
        </>
      )}
    </>
  );
}
