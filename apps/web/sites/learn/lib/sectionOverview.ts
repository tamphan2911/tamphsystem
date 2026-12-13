export type OutlineSession = {
  id: string;
  title: string;
  titleVi: string | null;
  type: string;
  assessmentKind: string | null;
};

type Stage = "foundations" | "practice" | "review";

function stage(item: OutlineSession): Stage {
  if (
    item.assessmentKind ||
    /^EXERCISE_(QUIZ|ESSAY)$/.test(item.type) ||
    item.id.endsWith("-chapter-practice-v1")
  )
    return "review";
  if (
    [
      "EXERCISE_CODING",
      "LESSON_WORKSHOP",
      "LESSON_INTERACTIVE",
      "PROJECT",
    ].includes(item.type) ||
    /(?:^|[ -])(worked|workshop|practice|application|capstone|checkpoint)(?:[ :.-]|$)/i.test(
      item.title,
    )
  )
    return "practice";
  return "foundations";
}

export function sectionOverview(
  items: readonly OutlineSession[],
  currentId: string,
) {
  const first = items.find(
    (item) =>
      !item.assessmentKind && !/^EXERCISE_(QUIZ|ESSAY)$/.test(item.type),
  );
  const introduction = items.find(({ type }) => type === "LESSON_INTRODUCTION");
  if (
    !first ||
    items.length < 2 ||
    (first.id !== currentId && introduction?.id !== currentId)
  )
    return null;
  const available = items.filter(
    (item) =>
      item.id !== currentId &&
      item.type !== "LESSON_INTRODUCTION" &&
      item.assessmentKind !== "MIDTERM" &&
      item.assessmentKind !== "FINAL",
  );
  return {
    introduction: introduction?.id === currentId ? undefined : introduction,
    foundations: available.filter(
      (item) =>
        stage(item) === "foundations" && item.type !== "LESSON_EXPLORATION",
    ),
    practice: available.filter((item) => stage(item) === "practice"),
    review: available.filter((item) => stage(item) === "review"),
    optional: available.filter(
      (item) =>
        stage(item) === "foundations" && item.type === "LESSON_EXPLORATION",
    ),
  };
}

// Pull only a short authored orientation forward; keep the teaching body verbatim.
export function openingOrientation(markdown: string | null | undefined) {
  const items: {
    heading: string;
    text: string;
    at: number;
    end: number;
    kind: "outcomes" | "preparation" | "reading" | "scope";
  }[] = [];
  const outcomes =
    /^## (Learning objectives?|What you will be able to do|Study sequence and outcomes|Mục tiêu học tập|Sau phần này, bạn có thể|Trình tự học và kết quả cần đạt|Kết quả cần đạt)\s*$/i;
  const preparations =
    /^## (Before you start|Prerequisites|Trước khi bắt đầu|Kiến thức cần có)\s*$/i;
  const readings =
    /^## (Read offline|Reading downloads|Tải phần đọc về máy|Tải tài liệu đọc)\s*$/i;
  const scope =
    /^## (Scope|Topics covered|Phạm vi|Nội dung chính|Nội dung của phần)\s*$/i;
  const inlinePreparation =
    /^\*\*(Prerequisites?|Kiến thức cần có|Kiến thức cần nắm|Điều kiện tiên quyết):\*\*\s+(.+)$/i;
  let fence: string | undefined;
  let answer = false;
  let active: (typeof items)[number] | undefined;
  const lines = markdown?.split(/\r?\n/) ?? [];
  for (const [i, line] of lines.entries()) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (
        marker &&
        marker[1]![0] === fence[0] &&
        marker[1]!.length >= fence.length &&
        !marker[2]!.trim()
      )
        fence = undefined;
      continue;
    }
    if (marker) {
      fence = marker[1];
      // If a section contains code, keep the complete section in the lesson.
      if (active) items.pop();
      active = undefined;
      continue;
    }
    if (line.startsWith("::")) {
      active = undefined;
      if (line === "::reading-answer") answer = true;
      if (line === "::end-reading-answer") answer = false;
      continue;
    }
    if (answer) continue;
    const prerequisite = inlinePreparation.exec(line);
    if (prerequisite) {
      active = undefined;
      items.push({
        heading: prerequisite[1]!,
        text: prerequisite[2]!,
        at: i,
        end: i + 1,
        kind: "preparation",
      });
    } else if (/^#{1,3} /.test(line)) {
      const learning = outcomes.exec(line);
      const preparation = preparations.exec(line);
      const reading = readings.exec(line);
      const purpose = scope.exec(line);
      const found = learning ?? preparation ?? reading ?? purpose;
      active = found
        ? {
            heading: found[1]!,
            text: "",
            at: i,
            end: i + 1,
            kind: learning
              ? "outcomes"
              : preparation
                ? "preparation"
                : reading
                  ? "reading"
                  : "scope",
          }
        : undefined;
      if (active) items.push(active);
    } else if (active) {
      active.text += line + "\n";
      active.end = i + 1;
    }
  }
  const candidates = items.filter(
    ({ text }) => text.trim() && text.length <= 1100,
  );
  const selected = [
    candidates.find(({ kind }) => kind === "outcomes") ??
      candidates.find(({ kind }) => kind === "scope"),
    candidates.find(({ kind }) => kind === "preparation"),
    candidates.find(({ kind }) => kind === "reading"),
  ].filter((item) => item !== undefined);
  return {
    highlights: selected.map(({ heading, text }) => ({
      heading,
      text: text.trim(),
    })),
    body: selected.length
      ? lines
          .filter((_, i) => !selected.some(({ at, end }) => at <= i && i < end))
          .join("\n")
          .trim()
      : markdown,
  };
}
