export async function CourseProgress({ value }: { value: number }) {
  const t = translator(await getLearnLanguage());
  const percent = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2 text-[13px]">
        <span className="text-learn-muted">{t("Your progress")}</span>
        <span className="font-semibold tabular-nums text-learn-text">
          {percent}%
        </span>
      </div>
      <progress
        aria-label={t("Course progress")}
        value={percent}
        max={100}
        className="block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-learn-border [&::-moz-progress-bar]:bg-learn-accent [&::-webkit-progress-bar]:bg-learn-border [&::-webkit-progress-value]:bg-learn-accent"
      />
    </div>
  );
}
import { translator } from "@/sites/learn/lib/language";
import { getLearnLanguage } from "@/sites/learn/lib/languageServer";
