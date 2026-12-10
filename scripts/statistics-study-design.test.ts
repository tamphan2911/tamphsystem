import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import {
  drawQuestions,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  bookingCohortCsv,
  studyDesign,
} from "../packages/db/prisma/learning-content/statistics/study-design";
import { studyDesignReview } from "../packages/db/prisma/learning-content/statistics/study-design-review";
import {
  serviceTimesCsv,
  summarizingData,
} from "../packages/db/prisma/learning-content/statistics/summarizing-data";
import { summarizingDataReview } from "../packages/db/prisma/learning-content/statistics/summarizing-review";

test("statistics opening orders six bilingual foundations before the workshop and ungraded practice", () => {
  const { lessons } = studyDesign;
  assert.deepEqual(
    lessons.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  const keys = lessons.map(({ key }) => key);
  assert.equal(new Set(keys).size, keys.length);
  assert.equal(lessons[1]!.key, "textbook-observational-unit-and-grain-v1");
  assert.equal(lessons[6]!.key, "textbook-assignment-blocking-and-scope-v1");
  for (const field of ["content", "contentVi"] as const) {
    for (const lesson of lessons.slice(1, 7)) {
      assert.match(
        lesson[field],
        /www\.openintro\.org\/go\/\?id=os4_for_screen_reader_orig#page=\d+/,
      );
      assert.doesNotMatch(
        lesson[field],
        /::reading-answer|workshop-booking-cohort\.csv/,
      );
    }
    assert.equal(
      lessons.filter((row) => row[field].includes(bookingCohortCsv)).length,
      1,
    );
    assert.equal(
      readingBlocks(lessons[7]![field]).filter(({ kind }) => kind === "answer")
        .length,
      1,
    );
    assert.equal(
      readingBlocks(lessons[8]![field]).filter(({ kind }) => kind === "answer")
        .length,
      6,
    );
  }
  assert.ok(isLessonPracticeFile(bookingCohortCsv));
});

test("the booking worksheet reproduces waits, rate denominators and missing-outcome bounds", () => {
  const [header, ...lines] = readFileSync(
    new URL(
      "../packages/db/prisma/learning-content/statistics/fixtures/workshop-booking-cohort.csv",
      import.meta.url,
    ),
    "utf8",
  )
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "booking_id,line_number,channel,wait_minutes,closed_within_48h",
  );
  const bookings = new Map<
    string,
    { channel: string; wait: number | null; outcome: string }
  >();
  const serviceIds = new Set<string>();
  for (const row of lines) {
    const columns = row.split(",");
    assert.equal(columns.length, 5);
    const [booking, line, channel, minutes, outcome] = columns as [
      string,
      string,
      string,
      string,
      string,
    ];
    assert.ok(!serviceIds.has(`${booking}/${line}`));
    serviceIds.add(`${booking}/${line}`);
    assert.ok(["", "yes", "no"].includes(outcome));
    const current = {
      channel,
      wait: minutes === "" ? null : Number(minutes),
      outcome,
    };
    assert.ok(current.wait === null || Number.isFinite(current.wait));
    if (bookings.has(booking)) assert.deepEqual(bookings.get(booking), current);
    bookings.set(booking, current);
  }
  assert.equal(lines.length, 14);
  assert.equal(bookings.size, 9);
  assert.equal(bookings.get("A01")?.wait, 0);
  const observed = (channel: string) => {
    const rows = [...bookings.values()].filter(
      (row) => row.channel === channel,
    );
    const wait = rows.flatMap(({ wait }) => (wait === null ? [] : [wait]));
    const yes = rows.filter(({ outcome }) => outcome === "yes").length;
    const unknown = rows.filter(({ outcome }) => outcome === "").length;
    return {
      eligible: rows.length,
      measured: wait.length,
      mean: wait.reduce((sum, value) => sum + value, 0) / wait.length,
      known: rows.length - unknown,
      yes,
      bounds: [yes / rows.length, (yes + unknown) / rows.length],
    };
  };
  assert.deepEqual(observed("online"), {
    eligible: 4,
    measured: 3,
    mean: 11 / 3,
    known: 4,
    yes: 3,
    bounds: [0.75, 0.75],
  });
  assert.deepEqual(observed("desk"), {
    eligible: 5,
    measured: 4,
    mean: 5,
    known: 4,
    yes: 2,
    bounds: [0.4, 0.6],
  });
  assert.match(
    studyDesign.lessons[7]!.content,
    /\| Online \| 4 \| 3 \| 3\.67 \| 4 \| 3\/4 = 75%/,
  );
  assert.match(
    studyDesign.lessons[7]!.contentVi,
    /\| Tại quầy \| 5 \| 4 \| 5,00 \| 4 \| 2\/4 = 50%/,
  );
});

test("the service times fixture verifies summary reversals, plotted counts, and conditional denominators", () => {
  const [header, ...rows] = readFileSync(
    new URL(
      "../packages/db/prisma/learning-content/statistics/fixtures/workshop-service-times.csv",
      import.meta.url,
    ),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(header, "case_id,channel,wait_minutes");
  const values = { online: [] as number[], desk: [] as number[] };
  const ids = new Set<string>();
  for (const row of rows) {
    const [id, channel, raw] = row.split(",");
    assert.ok(
      id && !ids.has(id) && (channel === "online" || channel === "desk") && raw,
    );
    ids.add(id);
    values[channel].push(Number(raw));
  }
  for (const numbers of Object.values(values)) numbers.sort((a, b) => a - b);
  const summary = (v: number[]) => ({
    mean: v.reduce((sum, value) => sum + value, 0) / v.length,
    median: (v[2]! + v[3]!) / 2,
    iqr: v[4]! - v[1]!,
    atMostEight: v.filter((x) => x <= 8).length,
    bins: Array.from(
      { length: 7 },
      (_, i) => v.filter((n) => n >= 4 + 4 * i && n < 8 + 4 * i).length,
    ),
  });
  assert.deepEqual(summary(values.online), {
    mean: 55 / 6,
    median: 5.5,
    iqr: 2,
    atMostEight: 5,
    bins: [5, 0, 0, 0, 0, 0, 1],
  });
  assert.deepEqual(summary(values.desk), {
    mean: 47 / 6,
    median: 7.5,
    iqr: 2,
    atMostEight: 4,
    bins: [3, 3, 0, 0, 0, 0, 0],
  });
  assert.equal(values.online[4]! + 1.5 * summary(values.online).iqr, 10);
  const { lessons } = summarizingData;
  assert.deepEqual(
    lessons.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
    ],
  );
  for (const field of ["content", "contentVi"] as const) {
    assert.equal(
      lessons.filter((row) => row[field].includes(serviceTimesCsv)).length,
      1,
    );
    const answer = readingBlocks(lessons[7]![field]).find(
      ({ kind }) => kind === "answer",
    );
    assert.match(answer?.content ?? "", /5\/6[\s\S]+4\/6[\s\S]+5\/9/);
    assert.equal(
      readingBlocks(lessons[8]![field]).filter(({ kind }) => kind === "answer")
        .length,
      6,
    );
  }
});

for (const [chapter, assessment, count] of [
  [studyDesign, studyDesignReview, 151],
  [summarizingData, summarizingDataReview, 115],
] as const) {
  test(`${chapter.key} review uses separate bilingual evidence and supports ten disjoint draws`, () => {
    const { blueprint, questions, seconds } = assessment();
    assert.equal(questions.length, count);
    assert.equal(seconds, 32 * 60);
    const practice = chapter.section.review.flatMap(([title]) => title);
    const seen = new Set<string>();
    for (const q of questions) {
      assert.ok(q.promptVi && q.definitionVi);
      assert.ok(!practice.includes(q.prompt) && !practice.includes(q.promptVi));
      assert.doesNotMatch(q.prompt, /booking export|A01|O06/);
      if (q.definition.pairs) {
        assert.equal(
          new Set(q.definition.pairs.map(({ left }) => left)).size,
          3,
        );
        assert.equal(
          new Set(q.definitionVi.pairs?.map(({ right }) => right)).size,
          3,
        );
      } else {
        assert.equal(new Set(q.definition.options).size, 4);
        assert.equal(new Set(q.definitionVi.options).size, 4);
        assert.deepEqual(q.definitionVi.correct, q.definition.correct);
      }
    }
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(blueprint, questions, seen, (items) =>
        items.reverse(),
      );
      assert.equal(draw.length, 10);
      const answers: Answers = {};
      for (const q of draw) {
        assert.ok(q.vi?.prompt && !seen.has(q.id));
        seen.add(q.id);
        answers[q.id] =
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((id, index) => [String(index), id]),
              )
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(draw, answers, new Map()), 10);
      assert.equal(scoreAttempt(draw, {}, new Map()), 0);
      assert.ok(
        publicQuestions(draw).every(
          (q) => !("definition" in q) && !("matchIds" in q),
        ),
      );
    }
  });
}
