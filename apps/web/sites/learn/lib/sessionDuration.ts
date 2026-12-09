import type { SessionType } from "@repo/db";
import type { LearnLanguage } from "./language";

export const maxEstimatedMinutes = 1440;

export function sessionDuration(
  session: {
    type: SessionType;
    content?: string | null;
    estimatedMinutes: number | null;
    learnExercise?: { seconds: number } | null;
  },
  language: LearnLanguage,
) {
  const limit =
    session.type === "EXERCISE_QUIZ" || session.type === "EXERCISE_ESSAY"
      ? session.learnExercise?.seconds
      : undefined;
  const words = session.content?.match(/\S+/g)?.length ?? 0;
  const reading = Math.ceil(words / 120);
  const defaults: Record<SessionType, number> = {
    LESSON_INTRODUCTION: Math.max(3, reading + 1),
    LESSON_EXPLORATION: Math.max(5, reading + 3),
    LESSON_TEXT: Math.max(
      3,
      reading + (session.content?.includes("```") ? 2 : 1),
    ),
    LESSON_DOCUMENT: Math.max(8, reading + 5),
    LESSON_INTERACTIVE: Math.max(12, reading + 8),
    LESSON_WORKSHOP: Math.max(14, reading + 8),
    PROJECT: 180,
    LESSON_VIDEO: 15 + reading,
    LESSON_AUDIO: 12 + reading,
    EXERCISE_CODING: 10 + reading,
    EXERCISE_QUIZ: 12,
    EXERCISE_ESSAY: 15,
  };
  const seconds =
    limit || (session.estimatedMinutes ?? defaults[session.type]) * 60;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const parts = [
    hours ? `${hours} ${language === "vi" ? "giờ" : "h"}` : "",
    minutes ? `${minutes} ${language === "vi" ? "phút" : "min"}` : "",
    seconds % 60 ? `${seconds % 60} ${language === "vi" ? "giây" : "sec"}` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return {
    seconds,
    dateTime: `PT${seconds}S`,
    label:
      language === "vi"
        ? limit
          ? `Giới hạn ${parts}`
          : `Khoảng ${parts}`
        : limit
          ? `${parts} limit`
          : `About ${parts}`,
  };
}
