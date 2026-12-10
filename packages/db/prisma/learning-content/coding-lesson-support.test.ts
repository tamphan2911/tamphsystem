import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../../../../apps/web/sites/learn/lib/readingBlocks";
import { withCodingLessonSupport } from "./coding-lesson-support";
import { pythonKernelBody } from "./uel/python-kernel-lesson";
import {
  pythonPractice,
  pythonPracticeBody,
  pythonPracticeCode,
} from "./uel/python-finance-practice";

const publicRoot = new URL("../../../../apps/web/public/", import.meta.url);
const urls = (body: string) =>
  Array.from(body.matchAll(/\]\((\/course-materials\/[^)]+)\)/g), (m) => m[1]!);

test("stock Python workshops link to the matching starter and a collapsed localized solution", () => {
  const course = "financial-software-python";
  for (const [section, items] of Object.entries(pythonPractice)) {
    for (const item of items) {
      const moduleId = `${course}-${section}`;
      const id = `${moduleId}-${item.topic}-practice`;
      for (const lang of [0, 1] as const) {
        const starter = pythonPracticeCode(item).initialCode;
        const body = pythonPracticeBody(item, lang);
        const localized = withCodingLessonSupport(
          course,
          moduleId,
          id,
          starter,
          body,
          lang,
        );
        const blocks = readingBlocks(localized);
        const task = urls(
          blocks.find((block) => block.kind === "text")!.content,
        );
        const answer = urls(
          blocks.find((block) => block.kind === "answer")!.content,
        );
        assert.equal(task.length, 1, id);
        assert.equal(answer.length, 1, id);
        assert.match(
          answer[0]!,
          lang ? /-solution-vi\.ipynb$/ : /-solution-en\.ipynb$/,
        );
        for (const path of [...task, ...answer]) {
          const file = JSON.parse(
            readFileSync(new URL(`.${path}`, publicRoot), "utf8"),
          );
          assert.equal(file.nbformat, 4, path);
        }
        assert.equal(
          withCodingLessonSupport(
            course,
            moduleId,
            id,
            "instructor code",
            body,
            lang,
          ),
          body,
        );
      }
    }
  }
});

test("kernel exercise supplies exact code, an explicit task, and a separate explanation", () => {
  for (const lang of [0, 1] as const) {
    const blocks = readingBlocks(pythonKernelBody(lang));
    assert.equal(blocks.length, 2);
    assert.match(blocks[0]!.content, /sys\.executable/);
    assert.match(blocks[0]!.content, /finance\/python\.exe/);
    assert.match(blocks[1]!.content, /Anaconda Navigator/);
    const [path] = urls(blocks[0]!.content);
    assert.match(path!, lang ? /diagnose-kernel-vi/ : /diagnose-kernel-en/);
    assert.ok(readFileSync(new URL(`.${path}`, publicRoot)).length > 100);
  }
});
