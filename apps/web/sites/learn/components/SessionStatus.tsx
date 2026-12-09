import { CheckCircle2, Circle, CircleDashed } from "lucide-react";
import type { LearnCompletionMethod } from "@repo/db";

const states = {
  new: { label: "Not started", icon: Circle, color: "text-learn-muted" },
  active: {
    label: "In progress",
    icon: CircleDashed,
    color: "text-learn-accent",
  },
  complete: {
    label: "Completed",
    icon: CheckCircle2,
    color: "text-emerald-700 dark:text-emerald-400",
  },
};

export const completionMethods: Record<LearnCompletionMethod, string> = {
  GRADED_PROJECT: "Project passed",
  LEGACY: "Previously completed",
  READING_CHECK: "Reading self-check",
  READING_TIME: "Active study time",
  TRANSCRIPT_CHECK: "Transcript self-check",
  PLAYBACK: "Playback completed",
  CODING_TESTS: "Coding tests passed",
  TIMED_EXERCISE: "Timed exercise passed",
};

export function SessionStatus({
  started,
  completed,
  t,
}: {
  started: boolean;
  completed: boolean;
  t: (text: string) => string;
}) {
  const {
    label,
    icon: Icon,
    color,
  } = states[completed ? "complete" : started ? "active" : "new"];
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 ${color}`}>
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {t(label)}
    </span>
  );
}
