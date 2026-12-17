import assert from "node:assert/strict";
import { test } from "node:test";
import { coreMock } from "./core";
import { listeningMock, listeningPractice } from "./listening";
import { readingMock, readingPractice } from "./reading";
import { speakingMock, speakingPractice } from "./speaking";
import type { Block, Paper } from "./types";
import { writingMock, writingPractice } from "./writing";

const mock = [coreMock, listeningMock, readingMock, writingMock, speakingMock];
const drills = [listeningPractice, readingPractice, writingPractice, speakingPractice];
const blocks = (papers: Paper[]) => papers.flatMap((paper) => paper.blocks);

function questions(block: Block) {
  assert.ok(block.questions?.length, block.title);
  return block.questions;
}

function responses(block: Block) {
  assert.ok(block.responses?.length, block.title);
  return block.responses;
}

function unique(values: string[], label: string) {
  const normalised = values.map((value) => value.trim().replace(/\s+/g, " ").toLowerCase());
  assert.ok(normalised.length && normalised.every(Boolean), label);
  assert.equal(new Set(normalised).size, values.length, label);
}

test("Every practice session and mock has a stable ID, bilingual title, timer and complete feedback", () => {
  assert.deepEqual(mock.map((paper) => paper.minutes), [25, 30, 60, 45, 12]);
  for (const course of [...drills, mock]) {
    unique(course.map((paper) => paper.id), "Session IDs within a course");
    for (const paper of course) {
      assert.match(paper.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(paper.title.trim() && paper.titleVi.trim() && paper.blocks.length, paper.id);
      assert.ok(Number.isInteger(paper.minutes) && paper.minutes > 0, paper.id);
      for (const block of paper.blocks) {
        assert.ok(block.title.trim(), paper.id);
        if (block.questions) {
          for (const item of questions(block)) {
            assert.ok(item.prompt.trim() && item.explanation.trim(), block.title);
            unique(item.options, item.prompt);
            assert.ok(Number.isInteger(item.correct) && item.options[item.correct], item.prompt);
          }
        } else {
          for (const task of responses(block)) {
            assert.ok(task.prompt.trim() && task.model.trim() && task.review.trim(), block.title);
          }
        }
      }
    }
  }
});

test("The mock uses fresh passages, scripts, scenarios and model answers", () => {
  const reading = blocks([...readingPractice, readingMock]);
  const listening = blocks([...listeningPractice, listeningMock]);
  const writing = blocks([...writingPractice, writingMock]);
  const speaking = blocks([...speakingPractice, speakingMock]);
  unique(reading.map((block) => block.text ?? ""), "Reading passages");
  unique(listening.map((block) => block.audio?.lines.map((line) => line.text).join(" ") ?? ""), "Listening scripts");
  unique(writing.map((block) => block.text ?? ""), "Writing scenarios");
  unique(speaking.map((block) => block.text ?? responses(block)[0]!.prompt), "Speaking prompts");
  unique([...writing, ...speaking].flatMap(responses).map((task) => task.model), "Model answers");
});

test("Core covers 25 grammar items and five vocabulary sets with five spare choices each", () => {
  const grammar = coreMock.blocks.slice(0, 5).flatMap(questions);
  const vocabulary = coreMock.blocks.slice(5);
  assert.equal(grammar.length, 25);
  for (const item of grammar) assert.equal(item.options.length, 3, item.prompt);
  assert.equal(vocabulary.length, 5);
  for (const block of vocabulary) {
    const items = questions(block);
    assert.equal(items.length, 5);
    assert.equal(new Set(items.map((item) => item.correct)).size, 5);
    for (const item of items) {
      assert.equal(item.options.length, 10);
      assert.deepEqual(item.options, items[0]!.options);
    }
  }
});

test("Reading covers opinion matching, heading matching and both gap formats", () => {
  for (const form of [blocks(readingPractice), readingMock.blocks]) {
    assert.deepEqual(form.map((block) => questions(block).length), [7, 7, 5, 6]);
    form.forEach((block, i) => {
      const items = questions(block);
      const words = block.text!.split("\n\n").slice(1).join(" ").split(/\s+/).length;
      if (i === 1) assert.ok(words >= 700 && words <= 800, block.title);
      if (i === 2) assert.ok(words >= 270 && words <= 330, block.title);
      for (const item of items) assert.equal(item.options.length, [4, 8, 3, 3][i], block.title);
      if (i < 2) {
        for (const item of items) assert.deepEqual(item.options, items[0]!.options);
        assert.equal(new Set(items.map((item) => item.correct)).size, i === 0 ? 4 : 7);
      } else {
        assert.deepEqual(block.text?.match(/\[\d+\]/g), items.map((_, j) => `[${j + 1}]`), block.title);
      }
    });
  }
});

test("Listening gives two plays for parts 1–2, then one play for the discussion and stories", () => {
  for (const form of [blocks(listeningPractice), listeningMock.blocks]) {
    assert.deepEqual(form.map((block) => questions(block).length), [1, 1, 1, 1, 1, 2, 2, 2, 6, 4, 4]);
    form.forEach((block, i) => {
      const audio = block.audio;
      assert.ok(audio?.lines.length, block.title);
      assert.equal(audio.plays, i < 8 ? 2 : 1, block.title);
      assert.equal(audio.prepSeconds ?? 0, i === 8 ? 20 : 0, block.title);
      for (const item of questions(block)) assert.equal(item.options.length, i < 5 ? 4 : 3);
      for (const line of audio.lines) assert.ok(line.text.trim(), block.title);
      const voices = new Set(audio.lines.map((line) => line.voice));
      if (i >= 5) assert.equal(voices.size, i === 8 ? 2 : 1, block.title);
    });
  }
});

test("Writing models stay within the assigned word limits for all three formats", () => {
  const replies = [[30, 40], [30, 40], [30, 40]];
  const email = [[120, 150]];
  const article = [[180, 220]];
  const limits = (block: Block) => responses(block).map((task) => task.words);
  assert.deepEqual(writingMock.blocks.map(limits), [replies, email, article]);
  assert.deepEqual(blocks(writingPractice).map(limits), [replies, replies, email, email, article, article]);
  for (const task of blocks([...writingPractice, writingMock]).flatMap(responses)) {
    const count = task.model.trim().split(/\s+/).length;
    const [min, max] = task.words!;
    assert.ok(count >= min && count <= max, `${task.prompt} (${count} words)`);
  }
});

test("Speaking schedules each turn separately and gives no preparation for the follow-up", () => {
  const comparison = [[0, 45], [0, 45], [0, 45]];
  const longTurn = [[60, 120]];
  const presentation = [[60, 90], [0, 45]];
  function timings(paper: Paper) {
    const times = paper.blocks.map((block) => {
      const tasks = responses(block);
      assert.equal(tasks.length, 1, block.title);
      return [tasks[0]!.prepSeconds ?? 0, tasks[0]!.speakSeconds!];
    });
    assert.ok(times.flat().reduce((sum, time) => sum + time, 0) <= paper.minutes * 60, paper.id);
    return times;
  }
  assert.deepEqual(timings(speakingMock), [...comparison, ...longTurn, ...presentation]);
  assert.deepEqual(speakingPractice.map(timings), [
    comparison, comparison, longTurn, longTurn, presentation, presentation,
  ]);
});
