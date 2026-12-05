import {
  BookOpen,
  CheckSquare,
  Code,
  FileEdit,
  FileText,
  Headphones,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";
import type { SessionType } from "@repo/db";

export const sessionTypes = {
  LESSON_TEXT: { label: "Reading", icon: BookOpen },
  LESSON_VIDEO: { label: "Video", icon: PlayCircle },
  LESSON_AUDIO: { label: "Audio", icon: Headphones },
  LESSON_DOCUMENT: { label: "Supporting document", icon: FileText },
  EXERCISE_CODING: { label: "Coding practice", icon: Code },
  EXERCISE_QUIZ: { label: "Timed exercise", icon: CheckSquare },
  EXERCISE_ESSAY: { label: "Essay", icon: FileEdit },
} satisfies Record<SessionType, { label: string; icon: LucideIcon }>;
