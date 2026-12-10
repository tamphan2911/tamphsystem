import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CourseProgress } from "./CourseProgress";

const enrolledAt = new Date("2026-12-31T17:15:00Z");
const now = new Date("2027-02-05T05:00:00Z");

test("shows the enrollment date and running day count with session progress", () => {
  const html = renderToStaticMarkup(
    createElement(CourseProgress, {
      language: "en",
      enrolledAt,
      finishedAt: null,
      now,
      value: 100,
    }),
  );
  assert.match(html, /<progress aria-label="Session progress" value="100"/);
  assert.match(html, /Course status<\/dt><dd[^>]*>Course in progress<\/dd>/);
  assert.match(
    html,
    /Enrolled on<\/dt>.*<time dateTime="2026-12-31T17:15:00.000Z">1 Jan 2027<\/time>/,
  );
  assert.match(html, /Time since enrollment<\/dt>.*>35 days<\/dd>/);
  assert.doesNotMatch(html, /Finished on|Time to finish/);
});

test("shows the frozen day count and finish date in Vietnamese even with sessions left", () => {
  const html = renderToStaticMarkup(
    createElement(CourseProgress, {
      language: "vi",
      enrolledAt,
      finishedAt: new Date("2027-01-02T17:05:00Z"),
      now,
      value: 92,
    }),
  );
  assert.match(html, /<progress aria-label="Tiến độ các buổi học" value="92"/);
  assert.match(html, /Trạng thái khóa học<\/dt><dd[^>]*>Đã hoàn thành<\/dd>/);
  assert.match(html, /Thời gian hoàn thành<\/dt>.*>2 ngày<\/dd>/);
  assert.match(
    html,
    /Ngày hoàn thành<\/dt>.*<time dateTime="2027-01-02T17:05:00.000Z">/,
  );
  assert.doesNotMatch(html, /Thời gian từ khi đăng ký/);
});
