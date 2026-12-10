import { enrollmentDays, learnTimeZone } from "../lib/courseEnrollmentTime";
import { translator, type LearnLanguage } from "../lib/language";

export function CourseEnrollmentTime({
  enrolledAt,
  finishedAt,
  now,
  language,
}: {
  enrolledAt: Date;
  finishedAt: Date | null;
  now: Date;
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
  const days = enrollmentDays(enrolledAt, finishedAt, now);

  return (
    <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 text-[13px] leading-snug">
      <dt className="text-learn-muted">{t("Enrolled on")}</dt>
      <dd className="text-right font-medium">
        <time dateTime={enrolledAt.toISOString()}>
          {date.format(enrolledAt)}
        </time>
      </dd>
      <dt className="text-learn-muted">
        {t(finishedAt ? "Days to finish" : "Days elapsed")}
      </dt>
      <dd className="text-right font-medium tabular-nums">
        {new Intl.NumberFormat(locale).format(days)}
      </dd>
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
    </dl>
  );
}
