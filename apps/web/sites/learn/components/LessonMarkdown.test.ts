import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readingLink } from "@repo/db/prisma/learning-content/reading-guides";
import { LessonMarkdown } from "./LessonMarkdown";

test("both session languages keep the PDF, source link and plain-text attribution", () => {
  for (const [language, locale] of [
    ["en", 0],
    ["vi", 1],
  ] as const) {
    const html = renderToStaticMarkup(
      createElement(LessonMarkdown, {
        language,
        children: readingLink("micro-choices", locale),
      }),
    );
    assert.match(
      html,
      /href="\/course-materials\/further-reading\/micro-choices\.pdf" download=""/,
    );
    assert.match(html, /<a href="[^"]+" lang="en">Source<\/a>, CC BY 4\.0/);
    assert.doesNotMatch(html, /Nguồn gốc|creativecommons\.org/);
  }
});

test("unrelated citation titles and links are left alone", () => {
  const html = renderToStaticMarkup(
    createElement(LessonMarkdown, {
      language: "vi",
      children:
        "[Nguồn gốc dữ liệu](https://example.com/data) · [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/)",
    }),
  );
  assert.match(
    html,
    /href="https:\/\/example\.com\/data">Nguồn gốc dữ liệu<\/a>/,
  );
  assert.match(
    html,
    /href="https:\/\/creativecommons\.org\/licenses\/by-sa\/4\.0\/">CC BY-SA<\/a>/,
  );
});
