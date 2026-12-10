import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { copyFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import {
  drawQuestions,
  hasRotationCapacity,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  designSection,
  internetSection,
} from "../packages/db/prisma/learning-content/web-design-and-security/draft";
import { localDirectoryLab } from "../packages/db/prisma/learning-content/web-design-and-security/internet-lab";
import { internetReview } from "../packages/db/prisma/learning-content/web-design-and-security/internet-review";

const folder = new URL(
  "../apps/web/public/course-materials/practice/web-design-and-security/",
  import.meta.url,
);

test("the Internet review supports ten fresh bilingual attempts", () => {
  const { blueprint, questions } = internetReview();
  assert.ok(hasRotationCapacity(blueprint, questions));
  const seen: string[] = [];
  for (let i = 0; i < 10; i++) {
    const attempt = drawQuestions(
      blueprint,
      questions,
      new Set(seen),
      (items) => items,
    );
    assert.equal(attempt.length, 10);
    for (const item of attempt) {
      assert.ok(item.vi?.prompt && !seen.includes(item.id));
      seen.push(item.id);
    }
  }
  assert.equal(new Set(seen).size, 100);
});

test("Internet foundations teach before examples and link localized source downloads", async () => {
  assert.equal(internetSection.lessons.length, 13);
  assert.equal(internetSection.lessons.at(-1)?.key, localDirectoryLab.key);
  assert.equal(new Set(internetSection.lessons.map((row) => row.key)).size, 13);
  for (const lesson of [...internetSection.lessons, ...designSection.lessons]) {
    const check = readCompletionCheck(lesson.completionCheck);
    assert.ok(check?.explanation && check.explanationVi, lesson.key);
    for (const [language, body] of [
      lesson.content,
      lesson.contentVi,
    ].entries()) {
      const words = language
        ? [
            "## Khái niệm",
            "## Cơ chế",
            "## Giới hạn",
            "## Đọc đối chiếu",
            "## Ví dụ có lời giải",
          ]
        : [
            "## Concept",
            "## How it works",
            "## Limits",
            "## Read alongside",
            "## Worked example",
          ];
      const positions = words.map((word) => body.indexOf(word));
      assert.ok(
        positions.every((n, index) => n > (positions[index - 1] ?? -1)),
        lesson.key,
      );
      assert.equal(
        readingBlocks(body).filter((block) => block.kind === "answer").length,
        1,
      );
    }
  }
  for (const [locale, body] of [
    ["en", localDirectoryLab.content],
    ["vi", localDirectoryLab.contentVi],
  ] as const) {
    const paths = [
      ...body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
    ].map((match) => match[1]!);
    const localized = locale === "vi" ? "-vi" : "";
    assert.deepEqual(
      paths.map((path) => path.split("/").at(-1)),
      [
        `local-index${localized}.html.txt`,
        `local-hours${localized}.html.txt`,
        "local-site.css.txt",
      ],
    );
    for (const path of paths) {
      assert.ok(isLessonPracticeFile(path));
      assert.ok(
        (await readFile(new URL(path.split("/").at(-1)!, folder))).length > 0,
      );
    }
    assert.match(body, /python -m http.server 8765 --bind 127\.0\.0\.1/);
  }
  for (const body of [
    internetSection.practice.content,
    internetSection.practice.contentVi,
  ])
    assert.equal(
      readingBlocks(body).filter((part) => part.kind === "answer").length,
      3,
    );
});

const playwrightPath = process.env.WEB_COURSE_PLAYWRIGHT;
const browserPath = process.env.WEB_COURSE_BROWSER;
test(
  "real local workshop: load both languages, test the 404 boundary, edit HTML and verify the repair",
  { skip: !playwrightPath || !browserPath },
  async () => {
    const require = createRequire(import.meta.url);
    const { chromium } = require(playwrightPath!);
    const browser = await chromium.launch({
      executablePath: browserPath,
      headless: true,
    });
    try {
      for (const lang of ["en", "vi"] as const) {
        const dir = await mkdtemp(join(tmpdir(), "learn-web-directory-"));
        const suffix = lang === "vi" ? "-vi" : "";
        await copyFile(
          fileURLToPath(new URL(`local-index${suffix}.html.txt`, folder)),
          join(dir, "index.html"),
        );
        await copyFile(
          fileURLToPath(new URL(`local-hours${suffix}.html.txt`, folder)),
          join(dir, "hours.html"),
        );
        await copyFile(
          fileURLToPath(new URL("local-site.css.txt", folder)),
          join(dir, "site.css"),
        );
        const child = spawn(
          process.env.WEB_COURSE_PYTHON || "python",
          ["-u", "-m", "http.server", "0", "--bind", "127.0.0.1"],
          { cwd: dir, stdio: ["ignore", "pipe", "pipe"] },
        );
        try {
          const [log] = await once(child.stdout, "data");
          const port = String(log).match(/port (\d+)/)?.[1];
          assert.ok(port, String(log));
          const base = `http://127.0.0.1:${port}`;
          const page = await browser.newPage({
            viewport: { width: lang === "vi" ? 375 : 1280, height: 800 },
          });
          try {
            const css = page.waitForResponse(
              (r: { url(): string }) => r.url() === base + "/site.css",
            );
            assert.equal((await page.goto(base + "/index.html")).status(), 200);
            assert.equal((await css).status(), 200);
            assert.equal(await page.locator("html").getAttribute("lang"), lang);
            assert.equal(
              await page
                .locator("main")
                .evaluate(
                  (element: Element) =>
                    window.getComputedStyle(element).borderTopWidth,
                ),
              "2px",
            );
            assert.equal(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= window.innerWidth,
              ),
              true,
            );
            await page.keyboard.press("Tab");
            assert.equal(
              await page.locator("a:focus").getAttribute("href"),
              "hours.html",
            );
            await page.keyboard.press("Enter");
            await page.waitForURL(base + "/hours.html");
            assert.match(
              await page.locator("main").textContent(),
              /08:00.*17:00/,
            );
            await page.locator('a[href="index.html"]').click();

            const index = join(dir, "index.html");
            const title =
              lang === "vi"
                ? "Giờ làm việc của quầy hỗ trợ"
                : "Service Desk Hours";
            const source = await readFile(index, "utf8");
            await writeFile(
              index,
              source.replace(
                "</main>",
                `<p><a href="desk.html">${title}</a></p></main>`,
              ),
            );
            await page.reload();
            const link = page.getByRole("link", { name: title });
            const observed = () =>
              page.waitForResponse(
                (r: { url(): string }) => r.url() === base + "/desk.html",
              );
            const first = observed();
            await link.click();
            assert.equal((await first).status(), 404);
            const hours = await readFile(join(dir, "hours.html"), "utf8");
            await writeFile(
              join(dir, "desk.html"),
              hours
                .replace(/<title>[^<]+<\/title>/, `<title>${title}</title>`)
                .replace(/<h1>[^<]+<\/h1>/, `<h1>${title}</h1>`)
                .replace("08:00", "09:00")
                .replace("17:00", "16:00"),
            );
            await page.goto(base + "/index.html");
            const second = observed();
            await link.click();
            assert.equal((await second).status(), 200);
            assert.equal(
              await page.getByRole("heading", { level: 1 }).textContent(),
              title,
            );
            assert.match(
              await page.locator("main").textContent(),
              /09:00.*16:00/,
            );
          } finally {
            await page.close();
          }
        } finally {
          if (child.exitCode === null && child.signalCode === null) {
            const exited = once(child, "close");
            child.kill();
            await exited;
          }
          await rm(dir, { recursive: true, force: true });
        }
      }
    } finally {
      await browser.close();
    }
  },
);
