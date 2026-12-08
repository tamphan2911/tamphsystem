import {
  BookOpen,
  CheckSquare,
  Code,
  Compass,
  FileEdit,
  FileText,
  Lightbulb,
  PencilRuler,
  ClipboardCheck,
  Headphones,
  PlayCircle,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import type { SessionType } from "@repo/db";

export const sessionTypes = {
  LESSON_INTRODUCTION: { label: "Section introduction", icon: Compass },
  LESSON_EXPLORATION: { label: "Explore further", icon: Lightbulb },
  LESSON_TEXT: { label: "Reading", icon: BookOpen },
  LESSON_VIDEO: { label: "Video", icon: PlayCircle },
  LESSON_AUDIO: { label: "Audio", icon: Headphones },
  LESSON_DOCUMENT: { label: "Supporting document", icon: FileText },
  LESSON_INTERACTIVE: { label: "Interactive lab", icon: SlidersHorizontal },
  LESSON_WORKSHOP: { label: "Guided practice", icon: PencilRuler },
  EXERCISE_CODING: { label: "Coding practice", icon: Code },
  EXERCISE_QUIZ: { label: "Timed exercise", icon: CheckSquare },
  EXERCISE_ESSAY: { label: "Essay", icon: FileEdit },
  PROJECT: { label: "Final project", icon: ClipboardCheck },
} satisfies Record<SessionType, { label: string; icon: LucideIcon }>;
