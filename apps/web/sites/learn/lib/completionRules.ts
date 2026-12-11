import type { LearnCompletionMethod, SessionType } from "@repo/db";

export const playbackThreshold = 0.9;
export const maxPlaybackRanges = 512;
export const maxTestCases = 5;
export const maxTestOutput = 8000;

export type PlayedRange = [number, number];
export type PlaybackUpdate = {
  duration: number;
  position: number;
  ranges: PlayedRange[];
};
export type SavedPlayback = PlaybackUpdate & { source: string };
export type CompletionCheck = {
  prompt: string;
  options: string[];
  correct: number;
  promptVi?: string;
  optionsVi?: string[];
  explanation?: string;
  explanationVi?: string;
  source?: "lesson-notes";
};
export type CodingTest = { input: string; expectedOutput: string };
export type CompletionRecord = {
  completedAt: string;
  method: LearnCompletionMethod;
};

export type ProgressCommand =
  | { action: "start" }
  | { action: "check"; answer: number }
  | { action: "reading-open" }
  | {
      action: "reading-ready" | "reading-next";
      ticket?: string;
      seconds?: number;
    }
  | ({ action: "playback" } & SavedPlayback)
  | { action: "coding"; outputs: (string | null)[] };
export type ProgressResponse = {
  started: boolean;
  completedNow: boolean;
  completion: CompletionRecord | null;
  playback?: SavedPlayback;
  passed?: boolean;
  selfCheck?: SelfCheckFeedback;
  readingTicket?: string;
};

export type SelfCheckFeedback = {
  answer: number;
  passed: boolean;
  correct: number;
  explanation?: string;
  explanationVi?: string;
};

export function selfCheckFeedback(
  check: CompletionCheck,
  answer: number | null | undefined,
): SelfCheckFeedback | undefined {
  if (
    answer == null ||
    !Number.isInteger(answer) ||
    answer < 0 ||
    answer >= check.options.length
  )
    return;
  return {
    answer,
    passed: answer === check.correct,
    correct: check.correct,
    explanation: check.explanation,
    explanationVi: check.explanationVi,
  };
}

export function isMedia(type: SessionType) {
  return type === "LESSON_VIDEO" || type === "LESSON_AUDIO";
}

export function isAcknowledgment(type: SessionType) {
  return type === "LESSON_INTRODUCTION" || type === "LESSON_EXPLORATION";
}

export function isReading(type: SessionType) {
  return (
    isAcknowledgment(type) ||
    type === "LESSON_TEXT" ||
    type === "LESSON_DOCUMENT" ||
    type === "LESSON_INTERACTIVE" ||
    type === "LESSON_WORKSHOP"
  );
}

export function nextRequirement({
  type,
  hasCheck,
  hasCodingTests,
  hasMedia,
  hasTranscript,
  hasLessonNotes = false,
}: {
  type: SessionType;
  hasCheck: boolean;
  hasCodingTests: boolean;
  hasMedia: boolean;
  hasTranscript: boolean;
  hasLessonNotes?: boolean;
}): "check" | "timer" | "assessment" | "coding" | "media" {
  if (
    type === "PROJECT" ||
    type === "EXERCISE_QUIZ" ||
    type === "EXERCISE_ESSAY"
  )
    return "assessment";
  if (hasCodingTests || type === "EXERCISE_CODING") return "coding";
  if (isMedia(type)) {
    if ((hasTranscript || hasLessonNotes) && hasCheck) return "check";
    return !hasMedia && hasTranscript ? "timer" : "media";
  }
  return hasCheck ? "check" : "timer";
}

export function hasMediaLessonNotes(
  {
    type,
    content,
    contentVi,
  }: {
    type: SessionType;
    content: string | null;
    contentVi: string | null;
  },
  check: CompletionCheck | null,
) {
  return (
    isMedia(type) &&
    check?.source === "lesson-notes" &&
    !!(content?.trim() || contentVi?.trim())
  );
}

export function requiredReadingSeconds(estimatedSeconds: number) {
  return Math.max(1, Math.ceil(estimatedSeconds / 2));
}

export function permitsPlaybackCompletion(
  type: SessionType,
  requirement: ReturnType<typeof nextRequirement>,
) {
  return isMedia(type) && (requirement === "media" || requirement === "check");
}

function finite(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

export function readPlayback(value: unknown): SavedPlayback | null {
  if (!value || typeof value !== "object") return null;
  const { source, position, duration, ranges } =
    value as Partial<SavedPlayback>;
  if (
    typeof source !== "string" ||
    source.length > 4000 ||
    !finite(duration) ||
    duration <= 0 ||
    duration > 86400 ||
    !finite(position) ||
    position < 0 ||
    !Array.isArray(ranges) ||
    ranges.length > maxPlaybackRanges ||
    !ranges.every(
      (range) =>
        Array.isArray(range) &&
        range.length === 2 &&
        finite(range[0]) &&
        finite(range[1]) &&
        range[0] >= 0 &&
        range[1] >= range[0],
    )
  )
    return null;
  return { source, duration, position: Math.min(position, duration), ranges };
}

export function mergePlayedRanges(
  ranges: PlayedRange[],
  duration: number,
): PlayedRange[] {
  const sorted = ranges
    .map(([start, end]): PlayedRange => [
      Math.min(start, duration),
      Math.min(end, duration),
    ])
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0]);
  const merged: PlayedRange[] = [];
  for (const [start, end] of sorted) {
    const last = merged.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(end, last[1]);
    else merged.push([start, end]);
  }
  return merged.slice(0, maxPlaybackRanges);
}

export function playbackFraction({ ranges, duration }: PlaybackUpdate) {
  return (
    mergePlayedRanges(ranges, duration).reduce(
      (sum, [a, b]) => sum + b - a,
      0,
    ) / duration
  );
}

export function continuousPlayedRange(
  previousPosition: number,
  position: number,
  elapsedSeconds: number,
  rate: number,
): PlayedRange | null {
  const distance = position - previousPosition;
  // Embedded players without a played-ranges API only earn credit for continuous playback samples.
  return elapsedSeconds > 0 &&
    elapsedSeconds < 4 &&
    distance > 0 &&
    distance <= elapsedSeconds * rate + 0.25
    ? [previousPosition, position]
    : null;
}

const validOptions = (value: unknown): value is string[] =>
  Array.isArray(value) &&
  value.length >= 2 &&
  value.length <= 6 &&
  value.every(
    (option) =>
      typeof option === "string" && !!option.trim() && option.length <= 600,
  );

export function readCompletionCheck(value: unknown): CompletionCheck | null {
  if (!value || typeof value !== "object") return null;
  const {
    prompt,
    options,
    correct,
    promptVi,
    optionsVi,
    explanation,
    explanationVi,
    source,
  } = value as Partial<CompletionCheck>;
  if (
    typeof prompt !== "string" ||
    !prompt.trim() ||
    prompt.length > 1200 ||
    !validOptions(options) ||
    typeof correct !== "number" ||
    !Number.isInteger(correct) ||
    correct < 0 ||
    correct >= options.length
  )
    return null;
  return {
    prompt,
    options,
    correct,
    ...(source === "lesson-notes" && { source }),
    ...(typeof promptVi === "string" &&
      promptVi.trim() &&
      promptVi.length <= 1200 && { promptVi }),
    ...(validOptions(optionsVi) &&
      optionsVi.length === options.length && { optionsVi }),
    ...(typeof explanation === "string" &&
      explanation.trim() &&
      explanation.length <= 1200 && { explanation }),
    ...(typeof explanationVi === "string" &&
      explanationVi.trim() &&
      explanationVi.length <= 1200 && { explanationVi }),
  };
}

export function parseCodingTests(value: unknown): CodingTest[] {
  if (!Array.isArray(value) || value.length > maxTestCases) return [];
  return value.every(
    (item) =>
      item &&
      typeof item.input === "string" &&
      item.input.length <= 3000 &&
      typeof item.expectedOutput === "string" &&
      item.expectedOutput.length <= maxTestOutput,
  )
    ? value
    : [];
}

export function readCodingTests(
  value: unknown,
  expectedOutput: string | null,
): CodingTest[] {
  const tests = parseCodingTests(value);
  return tests.length
    ? tests
    : expectedOutput?.trim()
      ? [{ input: "", expectedOutput }]
      : [];
}

export function sessionCodingTests({
  type,
  completionTests,
  expectedOutput,
}: {
  type: SessionType;
  completionTests: unknown;
  expectedOutput: string | null;
}) {
  if (type === "EXERCISE_CODING")
    return readCodingTests(completionTests, expectedOutput);
  if ((isReading(type) && !isAcknowledgment(type)) || isMedia(type))
    return parseCodingTests(completionTests);
  return [];
}

export function passesCodingTests(
  tests: CodingTest[],
  outputs: (string | null)[],
) {
  const normalize = (text: string) => text.replace(/\r\n/g, "\n").trimEnd();
  return (
    tests.length > 0 &&
    tests.length === outputs.length &&
    tests.every((test, index) => {
      const output = outputs[index];
      return (
        typeof output === "string" &&
        normalize(test.expectedOutput) === normalize(output)
      );
    })
  );
}
